import { router } from 'expo-router'
import { useMemo, useState } from 'react'
import { useColorScheme } from 'react-native'

import { THEME_KEYS, ThemeKey, themes } from '@/core/theme/app-themes'
import { selectedThemeKey, switchTheme } from '@/core/theme/theme-manager'
import { FixedColorScheme } from '@/core/theme/types'

export function useThemePreview() {
  const [selectedTheme, setSelectedTheme] =
    useState<ThemeKey>(selectedThemeKey())
  const colorScheme = (useColorScheme() ?? 'light') as FixedColorScheme
  const cachedPalette = useMemo(() => themes, [])
  const colors = themes[selectedTheme].colors[colorScheme]

  function handleApply() {
    switchTheme(selectedTheme)
    router.back()
  }

  return {
    themeKeys: THEME_KEYS,
    cachedPalette,
    selectedTheme,
    setSelectedTheme,
    colorScheme,
    colors,
    handleApply,
  }
}
