import { router } from 'expo-router'
import { useTranslation } from 'react-i18next'

import { useSyncLoader } from '@/core/hooks/useSyncLoader'
import type { Item } from '../types'
import { useItems } from './useItems'

export function useItemsScreen() {
  const { items, deleteItem, isLoaded, forceSync } = useItems()
  const { t } = useTranslation()

  const { isSpinnerVisible, emptyDescription, onRetry } = useSyncLoader(
    isLoaded,
    forceSync,
    t('sync.slow'),
  )

  return {
    items,
    isSpinnerVisible,
    emptyDescription,
    onRetry,
    handleAdd: () => router.navigate('/edit/0'),
    handleOpen: (item: Item) => router.navigate(`/edit/${item.id}`),
    handleDelete: (indices: number[]) =>
      indices.forEach((i) => {
        const item = items[i]
        if (item) deleteItem(item.id)
      }),
  }
}
