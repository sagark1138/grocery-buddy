import {
  blossomTheme,
  duneTheme,
  emberTheme,
  forestTheme,
  oceanTheme,
} from './themes'

import ThemeDefinition from './types/ThemeDefinition'

export const themes: Record<string, ThemeDefinition> = {
  ocean: oceanTheme,
  ember: emberTheme,
  dune: duneTheme,
  forest: forestTheme,
  blossom: blossomTheme,
} as const

export type ThemeKey = keyof typeof themes

export const THEME_KEYS = Object.keys(themes) as ThemeKey[]

export const DEFAULT_THEME_KEY: ThemeKey = 'ocean'
