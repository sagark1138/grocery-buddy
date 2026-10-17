import { useSharedHeaderOptions } from '@/core/theme/hooks/useSharedHeaderOptions'
import { Stack } from 'expo-router'

export default function SettingsLayout() {
  const sharedOptions = useSharedHeaderOptions()

  return <Stack screenOptions={sharedOptions} />
}
