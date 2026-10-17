import { useValue } from '@legendapp/state/react'

import { network$ } from '@/core/store/network.store'

/** True until NetInfo reports otherwise, so controls aren't disabled during startup. */
export function useIsOnline(): boolean {
  return useValue(
    () => !network$.isInitialized.get() || network$.isConnected.get(),
  )
}
