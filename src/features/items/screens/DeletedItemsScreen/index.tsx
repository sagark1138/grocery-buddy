import { Stack } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { PlatformColor } from 'react-native'

import ItemList from '../../components/ItemList'
import { useDeletedItems } from '../../hooks/useDeletedItems'

export default function DeletedItemsScreen() {
  const {
    deletedItems,
    isSpinnerVisible,
    emptyDescription,
    onRetry,
    canDeleteForever,
    confirmDeleteRows,
    confirmClearAll,
    confirmRestore,
  } = useDeletedItems()

  const { t } = useTranslation()

  return (
    <>
      <Stack.Screen
        options={{
          title: t('deleted.title'),
          headerLargeTitleEnabled: true,
          headerBackTitle: t('auth.settingsBackTitle'),
        }}
      />
      <Stack.Toolbar placement='right'>
        <Stack.Toolbar.Button
          tintColor={PlatformColor('systemRed')}
          onPress={confirmClearAll}
          disabled={deletedItems.length === 0 || !canDeleteForever}
        >
          {t('deleted.empty')}
        </Stack.Toolbar.Button>
      </Stack.Toolbar>

      <ItemList
        data={deletedItems}
        isLoading={isSpinnerVisible}
        emptyDescription={emptyDescription}
        headerText={
          canDeleteForever
            ? t('deleted.retentionNotice')
            : `${t('deleted.retentionNotice')}\n${t('errors.connectToDeleteForever')}`
        }
        onRetry={onRetry}
        onDelete={confirmDeleteRows}
        onPress={confirmRestore}
      />
    </>
  )
}
