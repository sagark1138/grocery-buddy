import { Host, Spacer } from '@expo/ui'
import {
  Button,
  ContentUnavailableView,
  ContextMenu,
  List,
  SwipeActions,
  Text,
  VStack,
} from '@expo/ui/swift-ui'
import {
  buttonStyle,
  font,
  foregroundStyle,
  listRowBackground,
  tint,
} from '@expo/ui/swift-ui/modifiers'
import { useTranslation } from 'react-i18next'
import { ActivityIndicator, PlatformColor } from 'react-native'

import { useTheme } from '@/core/theme/hooks/useTheme'
import type { Item } from '../../types'
import ItemRow from '../ItemRow'

export interface ItemListProps {
  data: Item[]
  isLoading?: boolean
  emptyDescription?: string
  headerText?: string
  retryLabel?: string
  onRetry?: (() => void) | undefined
  onPress?: ((item: Item) => void) | undefined
  onEdit?: ((item: Item) => void) | undefined
  onDelete?: ((indices: number[]) => void) | undefined
}

export default function ItemList({
  data,
  isLoading = false,
  emptyDescription,
  headerText,
  retryLabel,
  onRetry,
  onPress,
  onEdit,
  onDelete,
}: ItemListProps) {
  const { t } = useTranslation()
  const { colors } = useTheme()

  const resolvedEmptyDescription = emptyDescription ?? t('items.empty')
  const resolvedRetryLabel = retryLabel ?? t('sync.retry')

  return (
    <Host style={{ flex: 1 }}>
      {isLoading && (
        <VStack>
          <Spacer />
          <ActivityIndicator />
          <Spacer />
        </VStack>
      )}
      {!isLoading && data.length === 0 && (
        <VStack>
          <Spacer />
          <ContentUnavailableView description={resolvedEmptyDescription} />
          {onRetry ? (
            <Button
              label={resolvedRetryLabel}
              onPress={onRetry}
              modifiers={[
                buttonStyle('borderedProminent'),
                tint(colors.accent),
                foregroundStyle(colors.accentForeground),
              ]}
            />
          ) : undefined}
          <Spacer />
        </VStack>
      )}

      {!isLoading && data.length > 0 && (
        <List>
          {headerText && (
            <Text
              modifiers={[
                listRowBackground('clear'),
                font({ textStyle: 'callout' }),
                foregroundStyle('secondary'),
              ]}
            >
              {headerText}
            </Text>
          )}
          <List.ForEach onDelete={onDelete}>
            {data.map((item, index) => (
              // Keyed on the title so the native SwiftUI row remounts and
              // re-renders when the title is edited.
              <ContextMenu key={`${item.id}:${item.title}`}>
                <ContextMenu.Trigger>
                  <SwipeActions>
                    <Button onPress={() => onPress?.(item)}>
                      <ItemRow item={item} />
                    </Button>

                    <SwipeActions.Actions>
                      <Button
                        label={t('common.delete')}
                        systemImage='trash'
                        role='default'
                        modifiers={[tint(PlatformColor('systemRed'))]}
                        onPress={() => onDelete?.([index])}
                      />
                      {onEdit ? (
                        <Button
                          label={t('common.edit')}
                          systemImage='pencil'
                          modifiers={[tint(colors.accentForeground)]}
                          onPress={() => onEdit(item)}
                        />
                      ) : undefined}
                    </SwipeActions.Actions>
                  </SwipeActions>
                </ContextMenu.Trigger>
                <ContextMenu.Items>
                  {onEdit ? (
                    <Button
                      label={t('common.edit')}
                      systemImage='pencil'
                      onPress={() => onEdit(item)}
                    />
                  ) : undefined}
                  <Button
                    label={t('common.delete')}
                    systemImage='trash'
                    role='destructive'
                    onPress={() => onDelete?.([index])}
                  />
                </ContextMenu.Items>
              </ContextMenu>
            ))}
          </List.ForEach>
        </List>
      )}
    </Host>
  )
}
