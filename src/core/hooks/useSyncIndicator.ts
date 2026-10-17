import { syncState } from '@legendapp/state'
import { useValue } from '@legendapp/state/react'

import { trackActiveStores } from '@/core/hooks/useSyncStatus'
import { network$ } from '@/core/store/network.store'
import { isGuest } from '@/core/sync/manual-sync'
import { getSyncTargets } from '@/core/sync/sync-registry'

export type SyncIndicatorState = 'offline' | 'saving' | 'saved'

/** Guests have no remote to sync, so they get `null` (no indicator). */
export function useSyncIndicator(): SyncIndicatorState | null {
  return useValue(() => {
    trackActiveStores()
    const remote = getSyncTargets().filter((target) => !isGuest(target))
    if (remote.length === 0) return null

    if (network$.isInitialized.get() && !network$.isConnected.get()) {
      return 'offline'
    }

    const isSaving = remote.some((target) => {
      const state$ = syncState(target.getStore$())
      return state$.isSetting.get() || (state$.numPendingSets.get() ?? 0) > 0
    })
    return isSaving ? 'saving' : 'saved'
  })
}
