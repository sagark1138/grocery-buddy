import { router } from 'expo-router'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Alert } from 'react-native'

import { useIsOnline } from '@/core/hooks/useIsOnline'
import { useSyncStatus } from '@/core/hooks/useSyncStatus'
import { exportUserData, importUserData } from '@/core/sync/data-transfer-io'
import {
  clearAllData,
  flushPendingChanges,
  getPendingCount,
} from '@/core/sync/manual-sync'
import { toUserMessage } from '@/core/utils/user-error'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { buildSyncFooter } from '../utils/buildSyncFooter'

export function useSettings() {
  const isOnline = useIsOnline()
  const { t } = useTranslation()

  const { isAuthenticated, user, signOut, globalSignOut, deleteAccount } =
    useAuth()
  const { forceSync, fullResync, lastSync, pendingCount } = useSyncStatus()
  const [syncingOp, setSyncingOp] = useState<'sync' | 'resync' | null>(null)
  const [dataOp, setDataOp] = useState<
    'export' | 'import' | 'clear' | 'delete' | null
  >(null)

  async function handleSyncNowAction() {
    try {
      setSyncingOp('sync')
      await forceSync()
    } catch (error) {
      Alert.alert(t('sync.failed'), toUserMessage(error, t('errors.generic')))
    } finally {
      setSyncingOp(null)
    }
  }

  function handleFullResyncAction() {
    Alert.alert(t('settings.resyncTitle'), t('settings.resyncMessage'), [
      { style: 'cancel', text: t('common.cancel') },
      {
        style: 'destructive',
        text: t('settings.resyncConfirm'),
        onPress: async () => {
          try {
            setSyncingOp('resync')
            await fullResync()
          } catch (error) {
            Alert.alert(
              t('sync.failed'),
              toUserMessage(error, t('errors.generic')),
            )
          } finally {
            setSyncingOp(null)
          }
        },
      },
    ])
  }

  async function runSignOut(action: () => Promise<void>) {
    try {
      await action()
    } catch (error) {
      Alert.alert(
        t('common.error'),
        toUserMessage(error, t('settings.signOutFailed')),
      )
    }
  }

  // Signing out wipes this account's local cache, so unsynced changes are
  // flushed first and only discarded with explicit consent.
  async function guardedSignOut(action: () => Promise<void>) {
    if (await flushPendingChanges()) {
      await runSignOut(action)
      return
    }
    Alert.alert(
      t('settings.unsyncedLogoutTitle'),
      t('settings.unsyncedLogoutMessage', { count: getPendingCount() }),
      [
        { style: 'cancel', text: t('common.cancel') },
        {
          style: 'destructive',
          text: t('settings.unsyncedLogoutConfirm'),
          onPress: () => runSignOut(action),
        },
      ],
    )
  }

  function handleGlobalSignOutAction() {
    Alert.alert(
      t('settings.globalSignOutTitle'),
      t('settings.globalSignOutMessage'),
      [
        { style: 'cancel', text: t('common.cancel') },
        {
          style: 'destructive',
          text: t('settings.globalSignOutConfirm'),
          onPress: () => guardedSignOut(globalSignOut),
        },
      ],
    )
  }

  function handleLogoutAction() {
    Alert.alert(t('settings.logoutTitle'), t('settings.logoutMessage'), [
      { style: 'cancel', text: t('common.cancel') },
      {
        style: 'destructive',
        text: t('settings.logoutConfirm'),
        onPress: () => guardedSignOut(signOut),
      },
    ])
  }

  async function handleExportAction() {
    try {
      setDataOp('export')
      await exportUserData()
    } catch (error) {
      Alert.alert(
        t('settings.exportFailed'),
        toUserMessage(error, t('settings.exportFailedMessage')),
      )
    } finally {
      setDataOp(null)
    }
  }

  async function handleImportAction() {
    try {
      setDataOp('import')
      await importUserData(user?.id ?? null)
    } catch (error) {
      Alert.alert(
        t('importData.importFailed'),
        toUserMessage(error, t('settings.importFailedMessage')),
      )
    } finally {
      setDataOp(null)
    }
  }

  function handleClearAllDataAction() {
    Alert.alert(t('settings.clearDataTitle'), t('settings.clearDataMessage'), [
      { style: 'cancel', text: t('common.cancel') },
      {
        style: 'destructive',
        text: t('settings.clearAllData'),
        onPress: async () => {
          try {
            setDataOp('clear')
            await clearAllData(user?.id)
          } catch (error) {
            Alert.alert(
              t('common.error'),
              toUserMessage(error, t('settings.clearDataFailed')),
            )
          } finally {
            setDataOp(null)
          }
        },
      },
    ])
  }

  function handleDeleteAccountAction() {
    Alert.alert(
      t('settings.deleteAccountTitle'),
      t('settings.deleteAccountMessage'),
      [
        { style: 'cancel', text: t('common.cancel') },
        {
          style: 'destructive',
          text: t('settings.deleteAccountConfirm'),
          onPress: () => {
            Alert.alert(
              t('settings.deleteAccountFinalTitle'),
              t('settings.deleteAccountFinalMessage'),
              [
                { style: 'cancel', text: t('common.cancel') },
                {
                  style: 'destructive',
                  text: t('settings.deleteAccountFinalConfirm'),
                  onPress: async () => {
                    try {
                      setDataOp('delete')
                      await deleteAccount()
                    } catch (error) {
                      setDataOp(null)
                      Alert.alert(
                        t('common.error'),
                        toUserMessage(error, t('settings.deleteAccountFailed')),
                      )
                    }
                  },
                },
              ],
            )
          },
        },
      ],
    )
  }

  return {
    isAuthenticated,
    isOnline,
    email: user?.email ?? '',
    syncFooter: buildSyncFooter(t, isAuthenticated, lastSync, pendingCount),
    syncingOp,
    dataOp,
    anySync: syncingOp !== null,
    anyDataOp: dataOp !== null,
    handleSyncNowAction,
    handleFullResyncAction,
    handleGlobalSignOutAction,
    handleLogoutAction,
    handleExportAction,
    handleImportAction,
    handleClearAllDataAction,
    handleDeleteAccountAction,
    goToChangePassword: () => router.navigate('/(app)/change-password'),
    goToLogin: () => router.navigate('/(auth)/login'),
    goToThemePreview: () => router.navigate('/theme/preview'),
    goToDeleted: () => router.navigate('/deleted'),
    goToDiagnostics: () => router.navigate('/diagnostics'),
    goToAbout: () => router.navigate('/about'),
  }
}
