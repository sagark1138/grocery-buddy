import { Stack } from 'expo-router'
import { useTranslation } from 'react-i18next'

import { useTheme } from '@/core/theme/hooks/useTheme'
import ItemForm from '../../components/ItemForm'
import { useEditItem } from '../../hooks/useEditItem'

export default function EditItemScreen() {
  const { isEditing, existing, titleField, handleSubmit, handleClose } =
    useEditItem()
  const { colors } = useTheme()
  const { t } = useTranslation()

  return (
    <>
      <Stack.Screen
        options={{
          title: isEditing ? t('items.editTitle') : t('items.newTitle'),
        }}
      />
      <Stack.Toolbar placement='left'>
        <Stack.Toolbar.Button icon='xmark' onPress={handleClose} />
      </Stack.Toolbar>
      <Stack.Toolbar placement='right'>
        <Stack.Toolbar.Button
          icon='checkmark'
          variant='prominent'
          onPress={handleSubmit}
          tintColor={colors.accent}
        />
      </Stack.Toolbar>

      <ItemForm
        title={titleField}
        createdAt={existing?.created_at}
        updatedAt={existing?.updated_at}
      />
    </>
  )
}
