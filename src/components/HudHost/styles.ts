import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create((theme, rt) => ({
  host: {
    position: 'absolute',
    top: rt.insets.top + theme.spacing.xs,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    zIndex: 1000,
    // Only the pill is touchable; the screen underneath stays usable.
    pointerEvents: 'box-none',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.pill,
    borderWidth: theme.border.thin,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
  },
  message: {
    flexShrink: 1,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.label.fontSize,
    lineHeight: theme.typography.label.lineHeight,
    fontWeight: theme.typography.label.fontWeight,
  },
}))
