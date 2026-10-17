import { useSharedHeaderOptions } from '@/core/theme/hooks/useSharedHeaderOptions'
import { Stack } from 'expo-router'
import { useTranslation } from 'react-i18next'

export default function AuthLayout() {
  const sharedOptions = useSharedHeaderOptions()
  const { t } = useTranslation()
  return (
    <Stack screenOptions={{ headerLargeTitleEnabled: true, ...sharedOptions }}>
      <Stack.Screen name='login' options={{ title: t('auth.login') }} />
      <Stack.Screen name='signup' options={{ title: t('auth.signupTitle') }} />
      <Stack.Screen
        name='forgot-password'
        options={{ title: t('auth.forgotTitle') }}
      />
    </Stack>
  )
}
