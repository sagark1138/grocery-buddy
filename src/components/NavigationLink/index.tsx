import { useTheme } from '@/core/theme/hooks/useTheme'
import {
  Button,
  HStack,
  Image,
  ProgressView,
  Spacer,
  Text,
} from '@expo/ui/swift-ui'
import {
  disabled,
  font,
  foregroundStyle,
  tint,
} from '@expo/ui/swift-ui/modifiers'
import { SFSymbol } from 'expo-symbols'
import { PlatformColor } from 'react-native'

type NavigationLinkProps = {
  label: string
  onPress?: () => void
  systemImage?: SFSymbol
  type?: 'action' | 'navigation'
  isDestructive?: boolean
  isLoading?: boolean
  loadingTitle?: string
  isDisabled?: boolean
}

const NavigationLink = ({
  label,
  systemImage,
  onPress,
  type = 'navigation',
  isDestructive = false,
  isLoading = false,
  loadingTitle,
  isDisabled = false,
}: NavigationLinkProps) => {
  const {
    colors: { accent },
  } = useTheme()
  const red = PlatformColor('systemRed')
  return (
    <Button onPress={onPress} modifiers={[disabled(isLoading || isDisabled)]}>
      <HStack spacing={12}>
        {isLoading ? (
          <ProgressView modifiers={[tint('secondary')]} />
        ) : (
          <Image
            systemName={systemImage}
            modifiers={[
              font({ textStyle: 'title2' }),
              foregroundStyle(
                isLoading || isDisabled
                  ? 'secondary'
                  : isDestructive
                    ? red
                    : accent,
              ),
            ]}
          />
        )}
        <Text
          modifiers={[
            foregroundStyle(
              isLoading || isDisabled
                ? 'secondary'
                : isDestructive
                  ? red
                  : 'primary',
            ),
          ]}
        >
          {isLoading ? (loadingTitle ?? label) : label}
        </Text>
        <Spacer />
        {type === 'navigation' && (
          <Image
            systemName='chevron.forward'
            modifiers={[
              foregroundStyle('secondary'),
              font({ textStyle: 'footnote', weight: 'semibold' }),
            ]}
          />
        )}
      </HStack>
    </Button>
  )
}

export default NavigationLink
