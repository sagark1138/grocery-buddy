import { observe } from '@legendapp/state'

import { i18n } from '@/core/i18n'
import { dismissHud, showHud } from '@/core/store/hud.store'
import { network$ } from '@/core/store/network.store'

export const OFFLINE_HUD_KEY = 'offline'

export function initializeOfflineHud(): () => void {
  // Runs only when connectivity changes, so a HUD the user dismissed stays
  // hidden until the next offline period.
  const stop = observe(() => {
    if (!network$.isInitialized.get()) return

    if (network$.isConnected.get()) {
      dismissHud(OFFLINE_HUD_KEY)
      return
    }

    showHud({
      key: OFFLINE_HUD_KEY,
      message: i18n.t('hud.offline'),
      icon: 'wifi.slash',
    })
  })

  return () => {
    stop()
    dismissHud(OFFLINE_HUD_KEY)
  }
}
