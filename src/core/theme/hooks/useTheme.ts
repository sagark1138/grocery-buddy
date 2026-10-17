import { useValue } from '@legendapp/state/react'
import { useColorScheme } from 'react-native'
import { themes } from '../app-themes'
import { theme$ } from '../theme-manager'
import { FixedColorScheme } from '../types'

export const useTheme = () => {
  const key = useValue(theme$)
  const colorScheme = useColorScheme() as FixedColorScheme
  const theme = themes[key]
  const colors = theme.colors[colorScheme]
  return {
    theme,
    colors,
  }
}
