import 'react-native-get-random-values'

import { Stack, ThemeProvider } from 'expo-router'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ActivityIndicator, View } from 'react-native'

import HudHost from '@/components/HudHost'
import { usePrivacyMask } from '@/core/hooks/usePrivacyMask'
import { initI18n } from '@/core/i18n'
import { useLocaleSync } from '@/core/i18n/useLocaleSync'
import { initializeNetworkMonitor } from '@/core/store/network.store'
import { initializeAutoDelete } from '@/core/sync/auto-delete'
import { initializeSyncTimestamp } from '@/core/sync/manual-sync'
import { initializeOfflineHud } from '@/core/sync/offline-hud'
import { initializeOfflineQueue } from '@/core/sync/queue'
import useNavTheme from '@/core/theme/hooks/useNavTheme'
import { useSharedHeaderOptions } from '@/core/theme/hooks/useSharedHeaderOptions'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { initializeAuth } from '@/features/auth/store/auth.store'
// Side-effect: registers the items sync target and starts its auth observer
// before any screen renders.
import '@/features/items/store/items.store'

export default function RootLayout() {
  const { navTheme } = useNavTheme()
  const { isInitialized } = useAuth()
  const sharedOptions = useSharedHeaderOptions()
  const { t } = useTranslation()
  const [isI18nReady, setIsI18nReady] = useState(false)

  useLocaleSync()
  usePrivacyMask()

  useEffect(() => {
    initI18n().finally(() => setIsI18nReady(true))
  }, [])

  useEffect(() => {
    initializeAuth()
    const stopNetwork = initializeNetworkMonitor()
    const stopQueue = initializeOfflineQueue()
    const stopSyncTimestamp = initializeSyncTimestamp()
    const stopOfflineHud = initializeOfflineHud()
    const stopAutoDelete = initializeAutoDelete()
    return () => {
      stopNetwork()
      stopQueue()
      stopSyncTimestamp()
      stopOfflineHud()
      stopAutoDelete()
    }
  }, [])

  if (!isInitialized || !isI18nReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator />
      </View>
    )
  }

  return (
    <ThemeProvider value={navTheme}>
      <Stack screenOptions={sharedOptions}>
        <Stack.Screen name='(app)' options={{ headerShown: false }} />
        <Stack.Screen name='(auth)' options={{ headerShown: false }} />
        <Stack.Screen
          name='reset-password'
          options={{ title: t('auth.resetTitle'), gestureEnabled: false }}
        />
      </Stack>
      <HudHost />
    </ThemeProvider>
  )
}
