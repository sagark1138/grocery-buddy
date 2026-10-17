import type { Observable } from '@legendapp/state'
import { z } from 'zod'

import { getSyncTargets, type SyncRow, type SyncTarget } from './sync-registry'

const FORMAT_VERSION = 1

const payloadSchema = z.object({
  version: z.literal(FORMAT_VERSION),
  exportedAt: z.string(),
  data: z.record(z.string(), z.array(z.unknown())),
})

export type ImportSet = { target: SyncTarget; rows: SyncRow[] }[]
export type ConflictResolution = 'skip' | 'overwrite'

type RowStore$ = Observable<Record<string, SyncRow>>

// The store type is erased in the registry; every target stores rows keyed by id.
function rowStore$(target: SyncTarget): RowStore$ {
  return target.getStore$() as unknown as RowStore$
}

export function buildExportPayload(): string {
  const data: Record<string, SyncRow[]> = {}
  for (const target of getSyncTargets()) {
    // Account ids don't belong in a file that leaves the device; import reassigns them.
    data[target.table] = Object.values(rowStore$(target).peek() ?? {}).map(
      (row) => ({ ...row, user_id: null }),
    )
  }

  return JSON.stringify({
    version: FORMAT_VERSION,
    exportedAt: new Date().toISOString(),
    data,
  })
}

/** Returns null when the file is not a valid export for this app. */
export function parseImportPayload(json: string): ImportSet | null {
  let raw: unknown
  try {
    raw = JSON.parse(json)
  } catch {
    return null
  }

  const payload = payloadSchema.safeParse(raw)
  if (!payload.success) return null

  const set: ImportSet = []
  for (const target of getSyncTargets()) {
    const rawRows = payload.data.data[target.table]
    if (rawRows === undefined) continue

    const rows: SyncRow[] = []
    for (const rawRow of rawRows) {
      const row = target.rowSchema.safeParse(rawRow)
      if (!row.success) return null
      rows.push(row.data)
    }
    set.push({ target, rows })
  }

  return set.length > 0 ? set : null
}

export function countConflicts(set: ImportSet): number {
  let count = 0
  for (const { target, rows } of set) {
    const current = rowStore$(target).peek() ?? {}
    count += rows.filter((row) => row.id in current).length
  }
  return count
}

/** Writes rows into the active stores and returns how many were written. */
export function applyImport(
  set: ImportSet,
  resolution: ConflictResolution,
  userId: string | null,
): number {
  const now = new Date().toISOString()
  // Null timestamps make the sync plugin send a CREATE so the server trigger sets them.
  const nullTs = null as unknown as string
  let written = 0

  for (const { target, rows } of set) {
    const store$ = rowStore$(target)
    const current = store$.peek() ?? {}

    for (const row of rows) {
      const existing = current[row.id]
      if (existing && resolution === 'skip') continue

      const createdAt = existing
        ? existing.created_at
        : userId
          ? nullTs
          : (row.created_at ?? now)

      store$[row.id].set({
        ...row,
        // The file's user_id is never trusted; rows belong to the active account.
        user_id: userId,
        created_at: createdAt,
        updated_at: userId && !existing ? nullTs : now,
      })
      written++
    }
  }

  return written
}
