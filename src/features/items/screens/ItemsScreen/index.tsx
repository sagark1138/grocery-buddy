import { Stack } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { Alert } from 'react-native'

import { useSyncStatusDisplay } from '@/components/SyncStatus/useSyncStatusDisplay'
import { useTheme } from '@/core/theme/hooks/useTheme'
import ItemList from '../../components/ItemList'
import { useItemsScreen } from '../../hooks/useItemsScreen'

export default function ItemsScreen() {
  const {
    items,
    isSpinnerVisible,
    emptyDescription,
    onRetry,
    handleAdd,
    handleOpen,
    handleDelete,
  } = useItemsScreen()
  const { colors } = useTheme()
  const { t } = useTranslation()
  const syncStatus = useSyncStatusDisplay()

  return (
    <>
      <Stack.Screen
        options={{ title: t('tabs.items'), headerLargeTitleEnabled: true }}
      />
      {syncStatus && (
        <Stack.Toolbar placement='left'>
          <Stack.Toolbar.Button
            icon={syncStatus.icon}
            tintColor={syncStatus.color}
            accessibilityLabel={syncStatus.label}
            onPress={() => Alert.alert(syncStatus.label)}
          />
        </Stack.Toolbar>
      )}
      <Stack.Toolbar placement='right'>
        <Stack.Toolbar.Button
          icon='plus'
          variant='prominent'
          onPress={handleAdd}
          tintColor={colors.accent}
        />
      </Stack.Toolbar>

      <ItemList
        data={items}
        isLoading={isSpinnerVisible}
        emptyDescription={emptyDescription}
        onRetry={onRetry}
        onEdit={handleOpen}
        onPress={handleOpen}
        onDelete={handleDelete}
      />
    </>
  )
}
