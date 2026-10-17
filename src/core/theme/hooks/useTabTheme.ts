import { NativeTabsProps } from 'expo-router/unstable-native-tabs'
import { useTheme } from './useTheme'

export default function useTabTheme() {
  const { colors } = useTheme()

  const tabTheme: NativeTabsProps = {
    backgroundColor: colors.surface,
    iconColor: {
      selected: colors.accent,
    },
    labelStyle: { selected: { color: colors.accent } },
  }

  return { tabTheme }
}
