import { observable } from '@legendapp/state'
import { getItem, setItem } from 'expo-secure-store'
import { UnistylesRuntime, UnistylesThemes } from 'react-native-unistyles'

import {
  DEFAULT_THEME_KEY,
  THEME_KEYS,
  themes,
  type ThemeKey,
} from './app-themes'
import { AppTheme, FixedColorScheme } from './types'
import ThemeDefinition from './types/ThemeDefinition'

const SELECTED_THEME_KEY = 'selected-theme-key'

export function selectedThemeKey(): ThemeKey {
  const stored = getItem(SELECTED_THEME_KEY)
  if (stored && THEME_KEYS.includes(stored as ThemeKey)) {
    return stored as ThemeKey
  }
  return DEFAULT_THEME_KEY
}

export function switchTheme(key: ThemeKey) {
  setItem(SELECTED_THEME_KEY, key)
  const { light, dark } = buildThemePair(key)
  UnistylesRuntime.updateTheme('light', () => light)
  UnistylesRuntime.updateTheme('dark', () => dark)
  theme$.set(key)
}

export function fetchThemePair(): UnistylesThemes {
  return buildThemePair(selectedThemeKey())
}

function buildThemePair(key: ThemeKey): UnistylesThemes {
  const definition = themes[key]
  return {
    light: buildTheme(definition, 'light'),
    dark: buildTheme(definition, 'dark'),
  }
}

function buildTheme(
  definition: ThemeDefinition,
  scheme: FixedColorScheme,
): AppTheme {
  return {
    colors: definition.colors[scheme],
    typography: definition.typography,
    spacing: definition.spacing,
    radius: definition.radius,
    border: definition.border,
    metadata: definition.metadata,
  }
}

export const theme$ = observable<ThemeKey>(selectedThemeKey())
