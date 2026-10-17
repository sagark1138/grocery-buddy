import {
  Form,
  Host,
  Section,
  Text,
  TextField,
  useNativeState,
  VStack,
} from '@expo/ui/swift-ui'
import {
  autocorrectionDisabled,
  lineLimit,
  scrollDismissesKeyboard,
  tint,
} from '@expo/ui/swift-ui/modifiers'
import { useTranslation } from 'react-i18next'

import { useTheme } from '@/core/theme/hooks/useTheme'

function formatTimestamp(value: string | null | undefined): string {
  if (!value) return '—'
  const d = new Date(value)
  if (isNaN(d.getTime())) return '—'
  return (
    d.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }) +
    ' · ' +
    d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })
  )
}

interface ItemFormProps {
  // Owned by the screen so the toolbar Save button can read the current value.
  title: ReturnType<typeof useNativeState<string>>
  createdAt?: string | null
  updatedAt?: string | null
}

export default function ItemForm({
  title,
  createdAt,
  updatedAt,
}: ItemFormProps) {
  const { colors } = useTheme()
  const { t } = useTranslation()
  const showTimestamps = !!createdAt || !!updatedAt

  return (
    <Host style={{ flex: 1 }}>
      <Form modifiers={[scrollDismissesKeyboard('immediately')]}>
        <Section
          modifiers={[tint(colors.accent)]}
          footer={
            showTimestamps ? (
              <VStack>
                <Text>
                  {t('items.createdAt', { date: formatTimestamp(createdAt) })}
                </Text>
                <Text>
                  {t('items.updatedAt', { date: formatTimestamp(updatedAt) })}
                </Text>
              </VStack>
            ) : null
          }
        >
          <TextField
            text={title}
            placeholder={t('items.titlePlaceholder')}
            axis='vertical'
            maxLength={200}
            modifiers={[autocorrectionDisabled(true), lineLimit(6)]}
          />
        </Section>
      </Form>
    </Host>
  )
}
