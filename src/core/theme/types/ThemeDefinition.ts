import type { TextStyle } from 'react-native'

export interface ThemeMetadata {
  id: string
  name: string
  description: string
  icon?: string
}

export interface ThemeColors {
  background: string
  surface: string
  surfaceSecondary: string
  surfaceTertiary: string
  textPrimary: string
  textSecondary: string
  textTertiary: string
  textDisabled: string
  accent: string
  accentForeground: string
  border: string
  separator: string
  selection: string
  disabled: string
  success: string
  successForeground: string
  warning: string
  warningForeground: string
  destructive: string
  destructiveForeground: string
  info: string
  infoForeground: string
  overlay: string
}

interface TypographyToken {
  fontSize: number
  fontWeight: Extract<TextStyle['fontWeight'], number>
  lineHeight: number
  lineSpacing: number
}

export interface ThemeTypography {
  fontFamily: string
  display: TypographyToken
  heading1: TypographyToken
  heading2: TypographyToken
  heading3: TypographyToken
  body: TypographyToken
  bodyMedium: TypographyToken
  bodySmall: TypographyToken
  label: TypographyToken
  caption: TypographyToken
}

export interface SpacingTokens {
  xxs: number
  xs: number
  sm: number
  md: number
  lg: number
  xl: number
  xxl: number
}

export interface RadiusTokens {
  none: number
  xs: number
  sm: number
  md: number
  lg: number
  xl: number
  pill: number
}

export interface BorderTokens {
  thin: number
  medium: number
  thick: number
}

interface ThemeDefinition {
  metadata: ThemeMetadata
  colors: {
    light: ThemeColors
    dark: ThemeColors
  }
  typography: ThemeTypography
  spacing: SpacingTokens
  radius: RadiusTokens
  border: BorderTokens
}

export default ThemeDefinition
