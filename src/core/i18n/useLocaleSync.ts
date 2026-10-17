import { useEffect } from 'react'
import { AppState, type AppStateStatus } from 'react-native'

import { detectLanguage, i18n } from '@/core/i18n'

/**
 * Re-reads the device / per-app locale whenever the app returns to the
 * foreground. This applies a language change made in the OS settings (via the
 * Settings → Language action) without requiring a manual restart when the OS
 * keeps the process alive.
 */
export function useLocaleSync(): void {
  useEffect(() => {
    function handleAppStateChange(state: AppStateStatus): void {
      if (state !== 'active') return
      const nextLanguage = detectLanguage()
      if (nextLanguage !== i18n.language) {
        i18n.changeLanguage(nextLanguage)
      }
    }

    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    )
    return () => subscription.remove()
  }, [])
}
