import { useTranslation } from 'react-i18next'

import {
  useSyncIndicator,
  type SyncIndicatorState,
} from '@/core/hooks/useSyncIndicator'
import { useTheme } from '@/core/theme/hooks/useTheme'

const ICONS = {
  offline: 'icloud.slash',
  saving: 'arrow.triangle.2.circlepath.icloud',
  saved: 'checkmark.icloud',
} as const satisfies Record<SyncIndicatorState, string>

export interface SyncStatusDisplay {
  state: SyncIndicatorState
  icon: (typeof ICONS)[SyncIndicatorState]
  label: string
  color: string
}

export function useSyncStatusDisplay(): SyncStatusDisplay | null {
  const state = useSyncIndicator()
  const { t } = useTranslation()
  const { colors } = useTheme()

  if (!state) return null

  const color = {
    offline: colors.warning,
    saving: colors.textSecondary,
    saved: colors.success,
  }[state]

  return { state, icon: ICONS[state], label: t(`sync.${state}`), color }
}
