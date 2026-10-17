import { Stack } from 'expo-router'
import { useTranslation } from 'react-i18next'

import { useSharedHeaderOptions } from '@/core/theme/hooks/useSharedHeaderOptions'

export default function AppLayout() {
  const sharedOptions = useSharedHeaderOptions()
  const { t } = useTranslation()

  return (
    <Stack screenOptions={sharedOptions}>
      <Stack.Screen name='(tabs)' options={{ headerShown: false }} />
      <Stack.Screen name='edit/[id]' options={{ presentation: 'formSheet' }} />
      <Stack.Screen name='passphrase' options={{ presentation: 'formSheet' }} />
      <Stack.Screen
        name='deleted'
        options={{ title: t('settings.recentlyDeleted') }}
      />
      <Stack.Screen
        name='change-password'
        options={{ title: t('auth.changeTitle') }}
      />
      <Stack.Screen
        name='theme/preview'
        options={{
          headerBackButtonDisplayMode: 'minimal',
          title: t('settings.themesPreview'),
        }}
      />
    </Stack>
  )
}
