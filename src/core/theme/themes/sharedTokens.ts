import ThemeDefinition from '../types/ThemeDefinition'

const typography = {
  fontFamily: 'System',
  display: { fontSize: 34, fontWeight: 700, lineHeight: 40, lineSpacing: 0.2 },
  heading1: { fontSize: 28, fontWeight: 700, lineHeight: 34, lineSpacing: 0.2 },
  heading2: {
    fontSize: 24,
    fontWeight: 600,
    lineHeight: 30,
    lineSpacing: 0.15,
  },
  heading3: { fontSize: 20, fontWeight: 600, lineHeight: 26, lineSpacing: 0.1 },
  body: { fontSize: 16, fontWeight: 400, lineHeight: 24, lineSpacing: 0 },
  bodyMedium: { fontSize: 15, fontWeight: 500, lineHeight: 22, lineSpacing: 0 },
  bodySmall: { fontSize: 14, fontWeight: 400, lineHeight: 20, lineSpacing: 0 },
  label: { fontSize: 13, fontWeight: 600, lineHeight: 18, lineSpacing: 0.1 },
  caption: { fontSize: 12, fontWeight: 500, lineHeight: 16, lineSpacing: 0.1 },
} satisfies ThemeDefinition['typography']

const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
} satisfies ThemeDefinition['spacing']

const radius = {
  none: 0,
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
} satisfies ThemeDefinition['radius']

const border = {
  thin: 1,
  medium: 1.5,
  thick: 2,
} satisfies ThemeDefinition['border']

const sharedTokens = {
  typography,
  spacing,
  border,
  radius,
}

export default sharedTokens
