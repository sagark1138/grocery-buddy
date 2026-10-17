import { observable, observe, syncState } from '@legendapp/state'
import AsyncStorage from '@react-native-async-storage/async-storage'

import { network$ } from '@/core/store/network.store'
import { supabase } from '@/core/supabase/client'
import { delay } from '@/core/utils/delay'
import { getSyncTargets, type SyncTarget } from './sync-registry'

export function isGuest(target: SyncTarget): boolean {
  return target.getStore$() === target.localStore$
}

export async function forceSync(): Promise<void> {
  const remote = getSyncTargets().filter((t) => !isGuest(t))
  if (remote.length === 0) return // guests have no remote to sync
  await delay(1)
  // Writes that failed offline are not retried by the live store, so stores
  // holding them are rebuilt from cache; the rest do an incremental sync.
  await Promise.all(
    remote.map((t) => {
      const state$ = syncState(t.getStore$())
      if ((state$.numPendingSets.peek() ?? 0) > 0) return t.resumePending()
      return state$.sync()
    }),
  )
}

export function hasPendingChanges(): boolean {
  return getPendingCount() > 0
}

const FLUSH_TIMEOUT_MS = 8000

/** Tries to push pending writes before sign-out; resolves true when none remain. */
export async function flushPendingChanges(): Promise<boolean> {
  if (!hasPendingChanges()) return true
  if (!network$.isConnected.peek()) return false

  const timeout = new Promise<void>((resolve) =>
    setTimeout(resolve, FLUSH_TIMEOUT_MS),
  )
  try {
    await Promise.race([forceSync(), timeout])
  } catch {
    return false
  }
  return !hasPendingChanges()
}

export function isTargetLoaded(target: SyncTarget): boolean {
  if (isGuest(target)) {
    // isPersistLoaded fires prematurely when the observable has a non-undefined
    // initial value, so the value itself is the primary hydration signal.
    if (target.localStore$.get() !== undefined) return true
    return syncState(target.localStore$).isPersistLoaded.get()
  }
  return syncState(target.getStore$()).isLoaded.get()
}

export function isStoreLoaded(): boolean {
  return getSyncTargets().every(isTargetLoaded)
}

/** Timestamp (ms) of the last completed sync; undefined for guests or never synced. */
export function getLastSync(): number | undefined {
  return lastSyncedAt$.get()
}

// Legend-State's own lastSync follows the newest row's updated_at, so it stays
// put when a sync finds nothing new; this stamps the wall-clock time instead.
const lastSyncedAt$ = observable<number | undefined>(undefined)

export function initializeSyncTimestamp(): () => void {
  return observe(() => {
    for (const target of getSyncTargets()) {
      target.meta$.activeStoreVersion.get()
    }
    const remote = getSyncTargets().filter((t) => !isGuest(t))
    if (remote.length === 0) {
      lastSyncedAt$.set(undefined)
      return
    }
    if (network$.isInitialized.get() && !network$.isConnected.get()) return

    const settled = remote.every((t) => {
      const state$ = syncState(t.getStore$())
      return (
        state$.isLoaded.get() &&
        !state$.isGetting.get() &&
        !state$.isSetting.get() &&
        (state$.numPendingSets.get() ?? 0) === 0
      )
    })
    if (settled) lastSyncedAt$.set(Date.now())
  })
}

/** Number of local writes not yet pushed to Supabase. */
export function getPendingCount(): number {
  let total = 0
  for (const target of getSyncTargets()) {
    if (isGuest(target)) continue
    total += syncState(target.getStore$()).numPendingSets.get() ?? 0
  }
  return total
}

export type PendingChangeKind = 'create' | 'update' | 'delete'

export interface PendingChange {
  table: string
  id: string
  kind: PendingChangeKind
}

const KIND_RANK: Record<PendingChangeKind, number> = {
  create: 0,
  delete: 1,
  update: 2,
}

/** One entry per row with unsynced writes, for diagnostics display. */
export function getPendingChangeList(): PendingChange[] {
  const byRow = new Map<string, PendingChange>()

  for (const target of getSyncTargets()) {
    if (isGuest(target)) continue
    const pending = (syncState(target.getStore$()).getPendingChanges() ??
      {}) as Record<string, { p?: unknown; v?: unknown }>

    for (const [path, change] of Object.entries(pending)) {
      // Keys are the changed path joined with '/'; the first segment is the row id.
      const [id = path, ...field] = path.split('/')
      let kind: PendingChangeKind = 'update'
      if (field.length === 0) {
        if (change.v === undefined || change.v === null) kind = 'delete'
        else if (change.p === undefined || change.p === null) kind = 'create'
      }

      const key = `${target.table}:${id}`
      const existing = byRow.get(key)
      if (!existing || KIND_RANK[kind] < KIND_RANK[existing.kind]) {
        byRow.set(key, { table: target.table, id, kind })
      }
    }
  }

  return [...byRow.values()]
}

/**
 * Full resync from scratch. Use after a long offline period, when realtime
 * DELETE events may have been missed.
 */
export async function fullResync(): Promise<void> {
  // Recreate rather than clearPersist + sync on the existing store:
  // clearPersist() invalidates Legend-State's internal sync-state observables,
  // whereas a fresh store has a clean isLoaded signal that reliably fires.
  await Promise.all(
    getSyncTargets()
      .filter((t) => !isGuest(t))
      .map((t) => t.recreate()),
  )
}

/**
 * Deletes all of the user's data on the server and in the local cache, then
 * rebuilds the stores. The user stays signed in. Guests (no `userId`) only
 * lose local data.
 */
export async function clearAllData(userId?: string): Promise<void> {
  const targets = getSyncTargets()

  if (userId) {
    // RLS limits the delete to the current user's rows.
    const results = await Promise.all(
      targets.map((t) => supabase.from(t.table).delete().eq('user_id', userId)),
    )
    for (const { error } of results) {
      if (error) throw error
    }

    await AsyncStorage.multiRemove(
      targets.map((t) => t.syncedPersistKey(userId)),
    )
    await Promise.all(targets.map((t) => t.recreate()))
  } else {
    await AsyncStorage.multiRemove(targets.map((t) => t.localPersistKey))
    targets.forEach((t) => t.resetLocal())
  }
}
