import { observe, when } from '@legendapp/state'

import { isOffline } from '@/core/store/network.store'
import { isGuest, isTargetLoaded } from './manual-sync'
import { getSyncTargets } from './sync-registry'

const RETENTION_DAYS = 30

export function initializeAutoDelete(): () => void {
  const stops = getSyncTargets().map((target) => {
    let lastVersion = -1

    return observe(() => {
      const version = target.meta$.activeStoreVersion.get()
      if (version === lastVersion) return
      lastVersion = version

      when(() => isTargetLoaded(target)).then(() => {
        // Remote deletes aren't queued; purging offline would resurrect rows on the next sync.
        if (!isGuest(target) && isOffline()) return
        target.purgeExpired(RETENTION_DAYS)
      })
    })
  })

  return () => stops.forEach((stop) => stop())
}
