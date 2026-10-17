import { Host } from '@expo/ui'
import {
  Form,
  Group,
  Label,
  LabeledContent,
  Section,
  Text,
} from '@expo/ui/swift-ui'
import { lineLimit, tint, truncationMode } from '@expo/ui/swift-ui/modifiers'
import { Stack } from 'expo-router'
import { useTranslation } from 'react-i18next'

import NavigationLink from '@/components/NavigationLink'
import SyncStatus from '@/components/SyncStatus'
import { useTheme } from '@/core/theme/hooks/useTheme'
import { useSettings } from '../../hooks/useSettings'

export default function SettingsScreen() {
  const {
    isAuthenticated,
    isOnline,
    email,
    syncFooter,
    syncingOp,
    dataOp,
    anySync,
    anyDataOp,
    handleSyncNowAction,
    handleFullResyncAction,
    handleGlobalSignOutAction,
    handleLogoutAction,
    handleExportAction,
    handleImportAction,
    handleClearAllDataAction,
    handleDeleteAccountAction,
    goToChangePassword,
    goToLogin,
    goToThemePreview,
    goToDeleted,
    goToDiagnostics,
    goToAbout,
  } = useSettings()

  const { colors } = useTheme()
  const { t } = useTranslation()
  const needsConnection = isAuthenticated && !isOnline

  return (
    <>
      <Stack.Screen
        options={{
          title: t('settings.title'),
          headerLargeTitleEnabled: true,
        }}
      />
      <Host style={{ flex: 1 }}>
        <Form modifiers={[tint(colors.accent)]}>
          <Section
            title={t('settings.accountSection')}
            footer={
              needsConnection ? (
                <Text>{t('errors.accountActionsOffline')}</Text>
              ) : undefined
            }
          >
            {isAuthenticated ? (
              <Group>
                <LabeledContent
                  label={
                    <Label systemImage='envelope' title={t('settings.email')} />
                  }
                >
                  <Text modifiers={[truncationMode('tail'), lineLimit(1)]}>
                    {email}
                  </Text>
                </LabeledContent>
                <NavigationLink
                  label={t('settings.changePassword')}
                  systemImage='lock.rotation'
                  onPress={goToChangePassword}
                  isDisabled={!isOnline}
                />
                <NavigationLink
                  label={t('settings.signOutAllDevices')}
                  systemImage='rectangle.portrait.and.arrow.right'
                  onPress={handleGlobalSignOutAction}
                  type='action'
                  isDisabled={!isOnline}
                />
                <NavigationLink
                  label={t('settings.logout')}
                  systemImage='rectangle.portrait.and.arrow.forward'
                  onPress={handleLogoutAction}
                  type='action'
                  isDisabled={!isOnline}
                />
              </Group>
            ) : (
              <NavigationLink
                label={t('settings.loginAction')}
                systemImage='person'
                onPress={goToLogin}
              />
            )}
          </Section>

          <Section
            header={<Text>{t('settings.syncSection')}</Text>}
            footer={<Text>{syncFooter}</Text>}
          >
            <SyncStatus />
            <NavigationLink
              label={t('settings.syncNow')}
              type='action'
              systemImage='arrow.clockwise'
              onPress={handleSyncNowAction}
              isLoading={syncingOp === 'sync'}
              loadingTitle={t('settings.syncing')}
              isDisabled={!isOnline || anySync || !isAuthenticated}
            />

            <NavigationLink
              label={t('settings.resyncFromServer')}
              type='action'
              isDestructive
              systemImage='arrow.triangle.2.circlepath'
              onPress={handleFullResyncAction}
              isLoading={syncingOp === 'resync'}
              loadingTitle={t('settings.resyncing')}
              isDisabled={!isOnline || anySync || !isAuthenticated}
            />
          </Section>

          <Section
            header={<Text>{t('settings.dataSection')}</Text>}
            footer={
              <Text>
                {needsConnection
                  ? `${t('settings.dataSectionFooter')}\n${t('errors.clearDataOffline')}`
                  : t('settings.dataSectionFooter')}
              </Text>
            }
          >
            <NavigationLink
              label={t('settings.exportData')}
              type='action'
              systemImage='square.and.arrow.up'
              onPress={handleExportAction}
              isLoading={dataOp === 'export'}
              loadingTitle={t('settings.exporting')}
              isDisabled={anyDataOp}
            />
            <NavigationLink
              label={t('settings.importData')}
              type='action'
              systemImage='square.and.arrow.down'
              onPress={handleImportAction}
              isLoading={dataOp === 'import'}
              loadingTitle={t('settings.importing')}
              isDisabled={anyDataOp}
            />
            <NavigationLink
              label={t('settings.clearAllData')}
              type='action'
              isDestructive
              systemImage='xmark.bin'
              onPress={handleClearAllDataAction}
              isDisabled={anyDataOp || needsConnection}
              isLoading={dataOp === 'clear'}
              loadingTitle={t('settings.clearingAllData')}
            />
          </Section>

          <Section>
            <NavigationLink
              label={t('settings.themes')}
              systemImage='paintpalette'
              onPress={goToThemePreview}
            />

            <NavigationLink
              label={t('settings.recentlyDeleted')}
              systemImage='trash'
              onPress={goToDeleted}
            />
          </Section>

          <Section title={t('settings.aboutSection')}>
            <NavigationLink
              label={t('settings.diagnostics')}
              systemImage='stethoscope'
              onPress={goToDiagnostics}
            />
            <NavigationLink
              label={t('settings.about')}
              systemImage='info.circle'
              onPress={goToAbout}
            />
          </Section>

          {isAuthenticated && (
            <Section
              header={<Text>{t('settings.dangerZoneSection')}</Text>}
              footer={
                needsConnection ? (
                  <Text>{t('errors.accountActionsOffline')}</Text>
                ) : undefined
              }
            >
              <NavigationLink
                label={t('settings.deleteAccount')}
                systemImage='person.crop.circle.badge.minus'
                onPress={handleDeleteAccountAction}
                isDestructive={true}
                isLoading={dataOp === 'delete'}
                loadingTitle={t('settings.deletingAccount')}
                isDisabled={anyDataOp || !isOnline}
                type='action'
              />
            </Section>
          )}
        </Form>
      </Host>
    </>
  )
}
