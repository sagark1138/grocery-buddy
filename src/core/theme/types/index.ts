import type {
  BorderTokens,
  RadiusTokens,
  SpacingTokens,
  ThemeColors,
  ThemeMetadata,
  ThemeTypography,
} from './ThemeDefinition'

export type AppThemes = {
  light: AppTheme
  dark: AppTheme
}

declare module 'react-native-unistyles' {
  // Module augmentation requires an interface that only extends.
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface UnistylesThemes extends AppThemes {}
}

export type FixedColorScheme = 'light' | 'dark'

export interface AppTheme {
  colors: ThemeColors
  typography: ThemeTypography
  spacing: SpacingTokens
  radius: RadiusTokens
  border: BorderTokens
  metadata: ThemeMetadata
}
