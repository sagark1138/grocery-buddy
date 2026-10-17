import NetInfo, { useNetInfo } from '@react-native-community/netinfo'
import { useFocusEffect } from 'expo-router'
import { useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useSyncStatus } from '@/core/hooks/useSyncStatus'
import {
  getStorageFootprint,
  type StorageFootprint,
} from '@/core/storage/storage-footprint'
import { getPendingChangeList } from '@/core/sync/manual-sync'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { formatLastSync } from '@/features/settings/utils/buildSyncFooter'

const CONNECTION_KEYS = {
  none: 'diagnostics.connectionType.none',
  unknown: 'diagnostics.connectionType.unknown',
  cellular: 'diagnostics.connectionType.cellular',
  wifi: 'diagnostics.connectionType.wifi',
  bluetooth: 'diagnostics.connectionType.bluetooth',
  ethernet: 'diagnostics.connectionType.ethernet',
  wimax: 'diagnostics.connectionType.wimax',
  vpn: 'diagnostics.connectionType.vpn',
  other: 'diagnostics.connectionType.other',
} as const

const MAX_LISTED_CHANGES = 20

export function useDiagnostics() {
  const { t } = useTranslation()
  const { isAuthenticated } = useAuth()
  const { lastSync, pendingCount } = useSyncStatus()
  const net = useNetInfo()
  const [footprint, setFootprint] = useState<StorageFootprint | null>(null)

  const refreshStorage = useCallback(async () => {
    setFootprint(await getStorageFootprint())
  }, [])

  useFocusEffect(
    useCallback(() => {
      void refreshStorage()
    }, [refreshStorage]),
  )

  const connectionKey =
    CONNECTION_KEYS[net.type as keyof typeof CONNECTION_KEYS] ??
    CONNECTION_KEYS.unknown
  const connection =
    net.isConnected === null ? t('diagnostics.checking') : t(connectionKey)

  let internet = t('diagnostics.checking')
  if (net.isInternetReachable === true) internet = t('diagnostics.reachable')
  else if (net.isInternetReachable === false || net.isConnected === false) {
    internet = t('diagnostics.unreachable')
  }

  const pendingChanges = pendingCount > 0 ? getPendingChangeList() : []

  return {
    isAuthenticated,
    lastSyncText: isAuthenticated ? formatLastSync(t, lastSync) : '\u2014',
    connection,
    internet,
    isInternetReachable: net.isInternetReachable === true,
    pendingCount,
    pendingChanges: pendingChanges.slice(0, MAX_LISTED_CHANGES),
    hiddenPendingCount: Math.max(0, pendingChanges.length - MAX_LISTED_CHANGES),
    footprint,
    refresh: () => {
      void NetInfo.refresh()
      void refreshStorage()
    },
  }
}
