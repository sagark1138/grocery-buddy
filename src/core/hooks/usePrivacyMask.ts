import * as ScreenCapture from 'expo-screen-capture'
import { useEffect } from 'react'
import { Platform } from 'react-native'

const PRIVACY_MASK_KEY = 'privacy-mask'
const SWITCHER_BLUR_INTENSITY = 0.9

/** Hides app content in the OS app switcher / recents preview while mounted. */
export function usePrivacyMask(): void {
  useEffect(() => {
    if (Platform.OS === 'ios') {
      void ScreenCapture.enableAppSwitcherProtectionAsync(
        SWITCHER_BLUR_INTENSITY,
      )
      return () => {
        void ScreenCapture.disableAppSwitcherProtectionAsync()
      }
    }

    if (Platform.OS === 'android') {
      // FLAG_SECURE also blocks screenshots; it is the only way to blank the recents preview.
      void ScreenCapture.preventScreenCaptureAsync(PRIVACY_MASK_KEY)
      return () => {
        void ScreenCapture.allowScreenCaptureAsync(PRIVACY_MASK_KEY)
      }
    }
  }, [])
}
