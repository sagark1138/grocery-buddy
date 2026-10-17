import { DarkTheme, DefaultTheme } from 'expo-router'
import { useColorScheme } from 'react-native'
import { useTheme } from './useTheme'

export default function useNavTheme() {
  const { colors } = useTheme()
  const colorScheme = useColorScheme() ?? 'light'

  const navColors = {
    primary: colors.accent,
    background: colors.background,
    card: colors.surface,
    text: colors.textPrimary,
    border: colors.border,
  }

  const lightNavTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      ...navColors,
    },
  }

  const darkNavTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      ...navColors,
    },
  }

  const navTheme = colorScheme === 'dark' ? darkNavTheme : lightNavTheme

  return { navTheme }
}
