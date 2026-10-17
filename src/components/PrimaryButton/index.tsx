import { useTheme } from '@/core/theme/hooks/useTheme'
import { Button, Overlay, ProgressView, Text } from '@expo/ui/swift-ui'
import {
  disabled,
  font,
  foregroundStyle,
  frame,
  listRowBackground,
} from '@expo/ui/swift-ui/modifiers'
import { PlatformColor } from 'react-native'

type PrimaryButtonProps = {
  title: string
  onPress?: () => void
  isLoading?: boolean
  isDisabled?: boolean
}

export default function PrimaryButton({
  title,
  onPress,
  isLoading,
  isDisabled,
}: PrimaryButtonProps) {
  const { colors } = useTheme()
  const isInactive = !!isLoading || !!isDisabled
  return (
    <Button
      modifiers={[
        listRowBackground(
          isInactive ? PlatformColor('systemGray') : colors.accent,
        ),
        disabled(isInactive),
      ]}
      onPress={onPress}
    >
      <Overlay alignment='trailing'>
        <Text
          modifiers={[
            frame({ maxWidth: Infinity }),
            foregroundStyle(colors.accentForeground),
            font({ weight: 'bold' }),
          ]}
        >
          {title}
        </Text>
        <Overlay.Content>{isLoading && <ProgressView />}</Overlay.Content>
      </Overlay>
    </Button>
  )
}
