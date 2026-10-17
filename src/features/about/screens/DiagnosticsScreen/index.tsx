import { Host } from '@expo/ui'
import { Form, Section, Text } from '@expo/ui/swift-ui'
import { tint } from '@expo/ui/swift-ui/modifiers'
import { Stack } from 'expo-router'
import { useTranslation } from 'react-i18next'

import NavigationLink from '@/components/NavigationLink'
import { useTheme } from '@/core/theme/hooks/useTheme'
import { formatBytes } from '@/core/utils/format-bytes'
import DiagnosticRow from '../../components/DiagnosticRow'
import { useDiagnostics } from '../../hooks/useDiagnostics'

const KIND_ICONS = {
  create: 'plus.circle',
  update: 'pencil.circle',
  delete: 'minus.circle',
} as const

export default function DiagnosticsScreen() {
  const {
    isAuthenticated,
    lastSyncText,
    connection,
    internet,
    isInternetReachable,
    pendingCount,
    pendingChanges,
    hiddenPendingCount,
    footprint,
    refresh,
  } = useDiagnostics()
  const { colors } = useTheme()
  const { t } = useTranslation()

  const appTotal = footprint ? footprint.database + footprint.cache : 0

  return (
    <>
      <Stack.Screen
        options={{
          title: t('diagnostics.title'),
          headerBackButtonDisplayMode: 'minimal',
        }}
      />
      <Host style={{ flex: 1 }}>
        <Form modifiers={[tint(colors.accent)]}>
          <Section
            title={t('diagnostics.syncHealthSection')}
            footer={
              isAuthenticated ? undefined : (
                <Text>{t('diagnostics.guestSync')}</Text>
              )
            }
          >
            <DiagnosticRow
              icon='clock.arrow.circlepath'
              title={t('diagnostics.lastSync')}
              value={lastSyncText}
            />
          </Section>

          <Section title={t('diagnostics.networkSection')}>
            <DiagnosticRow
              icon='antenna.radiowaves.left.and.right'
              title={t('diagnostics.connection')}
              value={connection}
            />
            <DiagnosticRow
              icon='globe'
              title={t('diagnostics.internet')}
              value={internet}
              valueColor={isInternetReachable ? colors.success : colors.warning}
            />
            <NavigationLink
              label={t('diagnostics.refresh')}
              systemImage='arrow.clockwise'
              type='action'
              onPress={refresh}
            />
          </Section>

          {isAuthenticated && (
            <Section
              title={t('diagnostics.pendingSection')}
              footer={<Text>{t('diagnostics.pendingFooter')}</Text>}
            >
              <DiagnosticRow
                icon='arrow.up.circle'
                title={t('diagnostics.pendingCount')}
                value={
                  pendingCount > 0
                    ? String(pendingCount)
                    : t('diagnostics.pendingNone')
                }
                valueColor={pendingCount > 0 ? colors.warning : colors.success}
              />
              {pendingChanges.map((change) => (
                <DiagnosticRow
                  key={`${change.table}:${change.id}`}
                  icon={KIND_ICONS[change.kind]}
                  title={t(`diagnostics.kind.${change.kind}`)}
                  value={`${change.table} \u00b7 ${change.id.slice(0, 8)}`}
                />
              ))}
              {hiddenPendingCount > 0 && (
                <Text>
                  {t('diagnostics.pendingMore', { count: hiddenPendingCount })}
                </Text>
              )}
            </Section>
          )}

          {footprint && (
            <Section
              title={t('diagnostics.storageSection')}
              footer={<Text>{t('diagnostics.storageFooter')}</Text>}
            >
              <DiagnosticRow
                icon='externaldrive'
                title={t('diagnostics.database')}
                value={formatBytes(footprint.database)}
              />
              <DiagnosticRow
                icon='photo.stack'
                title={t('diagnostics.cache')}
                value={formatBytes(footprint.cache)}
              />
              <DiagnosticRow
                icon='sum'
                title={t('diagnostics.appTotal')}
                value={formatBytes(appTotal)}
              />
              <DiagnosticRow
                icon='internaldrive'
                title={t('diagnostics.deviceFree')}
                value={`${formatBytes(footprint.deviceFree)} / ${formatBytes(footprint.deviceTotal)}`}
              />
            </Section>
          )}
        </Form>
      </Host>
    </>
  )
}
