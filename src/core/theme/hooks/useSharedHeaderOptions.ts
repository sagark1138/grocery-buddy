import { useTheme } from '@/core/theme/hooks/useTheme'
import { NativeStackNavigationOptions } from 'expo-router'
import { Platform } from 'react-native'

const iosVersion = parseFloat(Platform.Version as string)

export function useSharedHeaderOptions(): NativeStackNavigationOptions {
  const { colors } = useTheme()

  return {
    headerLargeStyle: { backgroundColor: 'transparent' },
    headerStyle:
      Platform.OS === 'ios' && iosVersion < 26
        ? { backgroundColor: colors.background }
        : undefined,
  }
}
