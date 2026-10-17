import { useValue } from '@legendapp/state/react'

import {
  forceSync,
  fullResync,
  getLastSync,
  getPendingCount,
  hasPendingChanges,
  isStoreLoaded,
} from '@/core/sync/manual-sync'
import { getSyncTargets } from '@/core/sync/sync-registry'

// Re-evaluates whenever any registered store is swapped (login, logout,
// recreate); the sync helpers themselves are plain functions, not observables.
export function trackActiveStores(): void {
  for (const target of getSyncTargets()) {
    target.meta$.activeStoreVersion.get()
  }
}

export function useSyncStatus() {
  const isLoaded = useValue(() => {
    trackActiveStores()
    return isStoreLoaded()
  })
  const isSynced = useValue(() => {
    trackActiveStores()
    return !hasPendingChanges()
  })
  const pendingCount = useValue(() => {
    trackActiveStores()
    return getPendingCount()
  })
  const lastSync = useValue(() => {
    trackActiveStores()
    return getLastSync()
  })

  return { isLoaded, isSynced, pendingCount, lastSync, forceSync, fullResync }
}
