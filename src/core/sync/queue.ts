import { network$ } from '@/core/store/network.store'
import { forceSync, hasPendingChanges } from './manual-sync'

export function initializeOfflineQueue(): () => void {
  // onChange (not observe) so only connectivity triggers this; observe would
  // also track the pending counter and re-run on every ordinary write.
  return network$.isConnected.onChange(({ value }) => {
    if (value && hasPendingChanges()) {
      forceSync().catch((err) =>
        console.error('[queue] reconnect flush failed:', err),
      )
    }
  })
}
