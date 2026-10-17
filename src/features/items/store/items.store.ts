import type { Observable } from '@legendapp/state'
import {
  computed,
  observable,
  observe,
  syncState,
  when,
} from '@legendapp/state'
import { observablePersistAsyncStorage } from '@legendapp/state/persist-plugins/async-storage'
import { syncObservable } from '@legendapp/state/sync'
import { syncedSupabase } from '@legendapp/state/sync-plugins/supabase'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { v4 as uuidv4 } from 'uuid'
import { z } from 'zod'

import { supabase } from '@/core/supabase/client'
import { registerSyncTarget, syncRowSchema } from '@/core/sync/sync-registry'
import { auth$ } from '@/features/auth/store/auth.store'
import type { Item, ItemsMap, NewItem, UpdateItem } from '../types'

const LOCAL_PERSIST_KEY = 'local-items'
// Records which account is uploading the guest items, so an interrupted
// upload is never repeated into a different account.
const MIGRATION_CLAIM_KEY = 'local-items-claimed-by'
const syncedPersistKey = (userId: string) => `items-${userId}`

// ─── 1. GUEST STORE (unauthenticated) ────────────────────────────────────────
// Initialize as undefined so we can distinguish "not yet loaded from AsyncStorage"
// from "loaded (possibly empty)". isPersistLoaded fires too early when the
// observable has a non-undefined initial value.
export const localItems$ = observable<ItemsMap | undefined>(undefined)

syncObservable(localItems$, {
  persist: {
    name: LOCAL_PERSIST_KEY,
    plugin: observablePersistAsyncStorage({ AsyncStorage }),
  },
})

// ─── 2. SYNCED STORE FACTORY ─────────────────────────────────────────────────
function createSyncedStore(userId: string): Observable<ItemsMap> {
  return observable<ItemsMap>(
    syncedSupabase({
      supabase,
      collection: 'items',
      // RLS scopes all queries to the current user; no explicit select needed.
      // Soft-deleted rows (deleted: true) are kept as normal observable entries
      // so the "Recently Deleted" screen can display them on all devices.
      // fieldDeleted is intentionally omitted: that option removes deleted rows
      // from the observable, which would break the Recently Deleted view on
      // any device that didn't originate the delete.
      actions: ['read', 'create', 'update', 'delete'],
      realtime: {
        schema: 'public',
        filter: `user_id=eq.${userId}`,
      },
      persist: {
        name: syncedPersistKey(userId),
        plugin: observablePersistAsyncStorage({ AsyncStorage }),
        retrySync: true,
      },
      fieldUpdatedAt: 'updated_at',
      fieldCreatedAt: 'created_at',
      // changesSince: 'all' — always fetches the full row set from Supabase.
      // This removes the Legend-State requirement for fieldDeleted, which we
      // intentionally omit (see above). With 'all', permanently deleted rows
      // simply disappear on the next sync response; no extra mechanism needed.
      // The cost is negligible because recreateSyncedStore already does a full
      // SELECT * on every manual sync and on launch.
      changesSince: 'all',
      generateId: () => uuidv4(),
    }),
  )
}

// ─── 3. ACTIVE STORE REFS ────────────────────────────────────────────────────
let _syncedItems$: Observable<ItemsMap> | null = null
let _currentUserId: string | null = null
let _generation = 0
let _deleteChannel: ReturnType<typeof supabase.channel> | null = null

// Tracks active-store switches so reactive selectors can re-bind when
// auth initializes from a restored session.
export const itemsStoreMeta$ = observable({
  activeStoreVersion: 0,
})

function bumpActiveStoreVersion() {
  itemsStoreMeta$.activeStoreVersion.set((n) => n + 1)
}

// ─── 4. AUTH LIFECYCLE OBSERVER ──────────────────────────────────────────────
observe(async () => {
  const user = auth$.user.get()
  const userId = user?.id ?? null

  // Guard: only act on actual user-identity changes.
  // Do NOT increment _generation before this check — Supabase fires
  // TOKEN_REFRESHED (and other events) with the same userId, and bumping
  // _generation would cause any in-flight observe run to bail at the
  // gen !== _generation check, silently abandoning the store init.
  if (userId === _currentUserId) return

  const gen = ++_generation
  _currentUserId = userId

  // Tear down previous realtime broadcast channel.
  if (_deleteChannel) {
    supabase.removeChannel(_deleteChannel)
    _deleteChannel = null
  }

  if (userId) {
    _syncedItems$ = createSyncedStore(userId)
    bumpActiveStoreVersion()

    // Use Broadcast (not postgres_changes) to propagate permanent deletes
    // to other devices. postgres_changes DELETE events require REPLICA
    // IDENTITY FULL to include non-PK columns; without it, filters on
    // user_id silently drop all DELETE events. Broadcast is peer-to-peer
    // and works immediately for all connected devices.
    _deleteChannel = supabase
      .channel(`items-trash-${userId}`)
      .on('broadcast', { event: 'permanent-delete' }, (payload) => {
        const ids = (payload.payload as { ids?: string[] })?.ids
        if (!ids || !_syncedItems$) return
        for (const id of ids) {
          if (_syncedItems$[id]?.peek()) {
            _syncedItems$[id].delete()
          }
        }
      })
      .subscribe()

    // Wait for the cached (AsyncStorage) data to appear so the UI shows
    // something immediately while the server fetch is in-flight.
    await when(syncState(_syncedItems$).isPersistLoaded)
    if (gen !== _generation) return

    // Idempotent no-op for returning users.
    const migrated = await migrateLocalToSupabase(userId)
    if (gen !== _generation) return

    // Auto-sync on every launch: recreate the store to perform a full
    // server fetch (SELECT *) and guarantee the user sees up-to-date data
    // without any manual action.
    //
    // Exception: if migration just queued pending writes, skip the
    // recreate — wiping persist now would discard those unsynced creates.
    // Fall back to the initial isLoaded signal in that case.
    const pendingAfterMigration =
      syncState(_syncedItems$!).numPendingSets.peek() ?? 0
    if (!migrated && pendingAfterMigration === 0) {
      await recreateSyncedStore()
    } else {
      await when(syncState(_syncedItems$!).isLoaded)
    }
  } else {
    _syncedItems$ = null
    bumpActiveStoreVersion()
  }
})

// ─── 5. GUEST → AUTH MIGRATION ───────────────────────────────────────────────
// Returns true when guest items were queued for upload.
async function migrateLocalToSupabase(userId: string): Promise<boolean> {
  await when(syncState(localItems$).isPersistLoaded)

  const localEntries = Object.values(localItems$.peek() ?? {})
  if (localEntries.length === 0) return false

  const syncedStore = _syncedItems$
  if (!syncedStore) return false

  for (const item of localEntries) {
    if (syncedStore[item.id].peek()) continue
    // Null timestamps make the plugin send a CREATE; the server trigger fills them in.
    syncedStore[item.id].set({
      ...item,
      user_id: userId,
      created_at: null as unknown as string,
      updated_at: null as unknown as string,
    })
  }

  // Keep the guest copy until the creates have reached the server.
  await when(() => (syncState(syncedStore).numPendingSets.get() ?? 0) === 0)
  localItems$.set({})
  return true
}

// ─── 6. PUBLIC STORE ACCESSOR ────────────────────────────────────────────────
export function getItems$(): Observable<ItemsMap> {
  // localItems$ is Observable<ItemsMap | undefined>; cast is safe because
  // consumers always use `?? {}` or guard against undefined.
  return (_syncedItems$ ?? localItems$) as unknown as Observable<ItemsMap>
}

// Stable computed observable that the UI subscribes to.
// Converts child-level changes inside _syncedItems$ (or localItems$) into
// root-level changes on this observable, which useSelector reliably detects.
export const activeItemsMap$ = computed<ItemsMap>(() => {
  auth$.user.get() // re-evaluate when auth changes (switches active store)
  itemsStoreMeta$.activeStoreVersion.get()
  if (_syncedItems$) {
    return _syncedItems$.get() ?? {}
  }
  return localItems$.get() ?? {}
})

/**
 * Clears the current user's persisted cache, replaces _syncedItems$ with a
 * fresh store instance, and waits for the initial load to complete.
 *
 * Why recreate instead of clearPersist + sync on the same store:
 * clearPersist() invalidates Legend-State's internal sync-state observables
 * (including lastSync). Any `when` watching those stale references never fires,
 * causing the spinner to hang forever. A new store starts with isLoaded=false
 * and reliably transitions to true once the fresh Supabase fetch lands.
 */
export async function recreateSyncedStore(): Promise<void> {
  if (!_currentUserId || !_syncedItems$) return

  // Wipe the persisted cache so syncedSupabase has no lastSync constraint
  // and performs a full SELECT * on the next fetch.
  await syncState(_syncedItems$).clearPersist()

  _syncedItems$ = createSyncedStore(_currentUserId)
  bumpActiveStoreVersion()

  // isLoaded starts false on the new store; becomes true when Supabase
  // responds — a guaranteed, non-stale completion signal.
  await when(syncState(_syncedItems$).isLoaded)
}

/**
 * Rebuilds the synced store from its persisted cache, keeping unsynced writes.
 * A failed offline write is never retried by the live store (Legend-State only
 * re-applies persisted pending changes when a store is created), so this is
 * how queued changes get pushed after reconnecting.
 */
async function resumePendingSync(): Promise<void> {
  if (!_currentUserId || !_syncedItems$) return

  _syncedItems$ = createSyncedStore(_currentUserId)
  bumpActiveStoreVersion()

  await when(syncState(_syncedItems$).isLoaded)
}

// clearPersist on the live store also drops its pending-write metadata, so the
// retry loop cannot re-persist stale writes after the key is removed.
async function discardSyncedCache(userId: string): Promise<void> {
  if (_currentUserId === userId && _syncedItems$) {
    await syncState(_syncedItems$).clearPersist()
  }
  await AsyncStorage.removeItem(syncedPersistKey(userId))
}

// ─── 7. CRUD OPERATIONS ──────────────────────────────────────────────────────
const ts = () => new Date().toISOString()

export function addItem(data: NewItem): void {
  const items$ = getItems$()
  const id = uuidv4()

  // created_at/updated_at must be null for the syncedSupabase plugin so it
  // detects this as a CREATE (not an UPDATE) and lets the server trigger set
  // both fields. For guest (unauthenticated) items there is no server trigger,
  // so we store real timestamps locally instead.
  const now = ts()
  const newItem: Item = {
    id,
    title: data.title,
    user_id: _currentUserId,
    created_at: _currentUserId ? (null as unknown as string) : now,
    updated_at: _currentUserId ? (null as unknown as string) : now,
    deleted: false,
  }

  items$[id].set(newItem)
}

export function updateItem(id: string, patch: UpdateItem): void {
  const items$ = getItems$()
  const existing = items$[id].peek()
  if (!existing) return

  items$[id].assign({ ...patch, updated_at: ts() })
}

export function deleteItem(id: string): void {
  const items$ = getItems$()
  const existing = items$[id].peek()
  if (!existing) return

  items$[id].assign({ deleted: true, updated_at: ts() })
}

export function restoreItem(id: string): void {
  const items$ = getItems$()
  const existing = items$[id].peek()
  if (!existing) return

  items$[id].assign({ deleted: false, updated_at: ts() })
}

export function permanentlyDeleteItem(id: string): void {
  const items$ = getItems$()
  const existing = items$[id].peek()
  if (!existing) return

  items$[id].delete()

  if (_currentUserId) {
    supabase
      .from('items')
      .delete()
      .eq('id', id)
      .then(({ error }) => {
        if (error) console.error('[items] permanent delete failed:', error)
      })

    // Notify other devices via Broadcast so they remove the item immediately.
    _deleteChannel?.send({
      type: 'broadcast',
      event: 'permanent-delete',
      payload: { ids: [id] },
    })
  }
}

export function clearTrash(): void {
  const items$ = getItems$()
  const entries = Object.entries(items$.peek() ?? {})
  const idsToDelete: string[] = []
  for (const [id, item] of entries) {
    if (item.deleted) {
      idsToDelete.push(id)
      items$[id].delete()
    }
  }

  if (_currentUserId && idsToDelete.length > 0) {
    supabase
      .from('items')
      .delete()
      .in('id', idsToDelete)
      .then(({ error }) => {
        if (error) console.error('[items] clear trash failed:', error)
      })

    _deleteChannel?.send({
      type: 'broadcast',
      event: 'permanent-delete',
      payload: { ids: idsToDelete },
    })
  }
}

export function purgeExpiredTrash(retentionDays: number): void {
  const items$ = getItems$()
  const entries = Object.entries(items$.peek() ?? {})
  const cutoff = Date.now() - retentionDays * 24 * 60 * 60 * 1000
  const idsToDelete: string[] = []

  for (const [id, item] of entries) {
    if (item.deleted && new Date(item.updated_at).getTime() < cutoff) {
      idsToDelete.push(id)
      items$[id].delete()
    }
  }

  if (idsToDelete.length === 0) return

  if (_currentUserId) {
    supabase
      .from('items')
      .delete()
      .in('id', idsToDelete)
      .then(({ error }) => {
        if (error)
          console.error('[items] auto-delete expired trash failed:', error)
      })

    _deleteChannel?.send({
      type: 'broadcast',
      event: 'permanent-delete',
      payload: { ids: idsToDelete },
    })
  }
}

export function fetchItem(id: string): Item | undefined {
  return getItems$()[id].peek()
}

// ─── 8. SYNC LAYER REGISTRATION ──────────────────────────────────────────────
registerSyncTarget({
  table: 'items',
  rowSchema: syncRowSchema.extend({ title: z.string().min(1).max(200) }),
  localPersistKey: LOCAL_PERSIST_KEY,
  syncedPersistKey,
  localStore$: localItems$,
  getStore$: getItems$,
  recreate: recreateSyncedStore,
  resumePending: resumePendingSync,
  discardCache: discardSyncedCache,
  resetLocal: () => {
    localItems$.set({})
    void AsyncStorage.removeItem(MIGRATION_CLAIM_KEY)
  },
  purgeExpired: purgeExpiredTrash,
  meta$: itemsStoreMeta$,
})
