import type { Observable } from '@legendapp/state'
import { z } from 'zod'

import type { Database } from '@/core/supabase/database.types'

type EntityMap = Record<string, object>

// Columns every synced table shares; entity schemas extend this.
export const syncRowSchema = z.object({
  id: z.uuid(),
  user_id: z.string().nullable(),
  created_at: z.string().nullable(),
  updated_at: z.string().nullable(),
  deleted: z.boolean(),
})

export type SyncRow = z.infer<typeof syncRowSchema>

type Tables = Database['public']['Tables']
type SyncTable = {
  [Name in keyof Tables]: Tables[Name]['Row'] extends SyncRow ? Name : never
}[keyof Tables]

/**
 * Describes one offline-first entity store to the generic sync layer.
 * Features register themselves; core never imports from features.
 */
export interface SyncTarget {
  table: SyncTable
  /** Validates a row from an import file; must accept the base sync columns. */
  rowSchema: z.ZodType<SyncRow>
  /** AsyncStorage key used by the guest (signed-out) store. */
  localPersistKey: string
  /** AsyncStorage key used by the per-user synced store. */
  syncedPersistKey: (userId: string) => string
  /** Guest store; `undefined` until AsyncStorage has hydrated. */
  localStore$: Observable<EntityMap | undefined>
  /** The store currently in use: synced when signed in, guest otherwise. */
  getStore$: () => Observable<EntityMap | undefined>
  /** Wipes the synced cache and refetches everything from Supabase. */
  recreate: () => Promise<void>
  /** Rebuilds the store from cache so unsynced writes are pushed again. */
  resumePending: () => Promise<void>
  /** Drops the persisted cache (including unsynced writes) for one user. */
  discardCache: (userId: string) => Promise<void>
  resetLocal: () => void
  purgeExpired: (retentionDays: number) => void
  /** Bumps whenever the active store is swapped (login, logout, recreate). */
  meta$: Observable<{ activeStoreVersion: number }>
}

const targets: SyncTarget[] = []

export function registerSyncTarget(target: SyncTarget): void {
  if (targets.some((t) => t.table === target.table)) return
  targets.push(target)
}

export function getSyncTargets(): readonly SyncTarget[] {
  return targets
}
