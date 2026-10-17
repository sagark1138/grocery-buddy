import { useNativeState } from '@expo/ui/swift-ui'
import { router, useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Alert } from 'react-native'

import { useItems } from './useItems'

const NEW_ITEM_ID = '0'

export function useEditItem() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const isEditing = id !== NEW_ITEM_ID
  const { addItem, updateItem, fetchItem } = useItems()
  const { t } = useTranslation()

  // Snapshot once so later store updates don't rewrite what the user is typing.
  const [existing] = useState(() => (isEditing ? fetchItem(id) : undefined))
  const titleField = useNativeState(existing?.title ?? '')

  function handleSubmit() {
    const title = titleField.value.trim()
    if (!title) {
      Alert.alert(t('items.enterTitle'))
      return
    }

    if (isEditing) {
      updateItem(id, { title })
    } else {
      addItem({ title })
    }
    router.dismiss()
  }

  return {
    isEditing,
    existing,
    titleField,
    handleSubmit,
    handleClose: () => router.dismiss(),
  }
}
