import { useTranslation } from 'react-i18next'
import { Alert } from 'react-native'

import { useIsOnline } from '@/core/hooks/useIsOnline'
import { useSyncLoader } from '@/core/hooks/useSyncLoader'
import { useAuth } from '@/features/auth/hooks/useAuth'
import type { Item } from '../types'
import { useItems } from './useItems'

export function useDeletedItems() {
  const {
    deletedItems,
    permanentlyDeleteItem,
    restoreItem,
    clearTrash,
    isLoaded,
    forceSync,
  } = useItems()

  const { t } = useTranslation()
  const { isAuthenticated } = useAuth()
  const isOnline = useIsOnline()
  // Remote deletes are not queued, so a signed-in user must be online for them to stick.
  const canDeleteForever = !isAuthenticated || isOnline

  const { isSpinnerVisible, emptyDescription, onRetry } = useSyncLoader(
    isLoaded,
    forceSync,
    t('deleted.syncSlow'),
  )

  const explainOffline = () =>
    Alert.alert(
      t('deleted.permanentlyDeleteTitle'),
      t('errors.connectToDeleteForever'),
    )

  const confirmDeleteRows = (indices: number[]) => {
    if (!canDeleteForever) {
      explainOffline()
      return
    }
    Alert.alert(
      t('deleted.permanentlyDeleteTitle'),
      t('deleted.cannotBeUndone'),
      [
        { style: 'cancel', text: t('common.cancel') },
        {
          style: 'destructive',
          text: t('deleted.deleteForever'),
          onPress: () => {
            indices.forEach((i) => {
              const item = deletedItems[i]
              if (item) permanentlyDeleteItem(item.id)
            })
          },
        },
      ],
    )
  }

  const confirmClearAll = () => {
    if (!canDeleteForever) {
      explainOffline()
      return
    }
    Alert.alert(
      t('deleted.permanentlyDeleteAllTitle'),
      t('deleted.cannotBeUndone'),
      [
        { style: 'cancel', text: t('common.cancel') },
        {
          style: 'destructive',
          text: t('deleted.deleteForever'),
          onPress: clearTrash,
        },
      ],
    )
  }

  const confirmRestore = (item: Item) => {
    Alert.alert(t('deleted.recoverTitle'), t('deleted.recoverMessage'), [
      { style: 'cancel', text: t('common.cancel') },
      { text: t('common.recover'), onPress: () => restoreItem(item.id) },
    ])
  }

  return {
    deletedItems,
    isSpinnerVisible,
    emptyDescription,
    onRetry,
    canDeleteForever,
    confirmDeleteRows,
    confirmClearAll,
    confirmRestore,
  }
}
