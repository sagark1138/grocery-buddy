import {
  Circle,
  Host,
  HStack,
  List,
  Overlay,
  Rectangle,
  Section,
  Text,
  VStack,
  ZStack,
} from '@expo/ui/swift-ui'
import {
  background,
  foregroundStyle,
  frame,
  listRowInsets,
  padding,
  tag,
} from '@expo/ui/swift-ui/modifiers'
import { Stack } from 'expo-router'
import { useTranslation } from 'react-i18next'

import { ThemeKey, themes } from '@/core/theme/app-themes'
import { FixedColorScheme } from '@/core/theme/types'
import { useThemePreview } from '../../hooks/useThemePreview'

export default function ThemePreviewScreen() {
  const {
    themeKeys,
    cachedPalette,
    selectedTheme,
    setSelectedTheme,
    colorScheme,
    colors,
    handleApply,
  } = useThemePreview()
  const { t } = useTranslation()

  return (
    <>
      <Stack.Toolbar placement='right'>
        <Stack.Toolbar.Button onPress={handleApply}>
          {t('common.apply')}
        </Stack.Toolbar.Button>
      </Stack.Toolbar>
      <Host style={{ flex: 1 }}>
        <List
          selection={[selectedTheme]}
          onSelectionChange={(selected) => {
            const newPalette = selected[0] as string
            setSelectedTheme(newPalette)
          }}
          modifiers={[background(colors.background)]}
        >
          <Section title={t('settings.themesPreview')}>
            <PreviewCard
              key={`${selectedTheme}-${colorScheme}`}
              themeKey={selectedTheme}
              colorScheme={colorScheme}
            />
          </Section>
          <Section title={t('settings.themes')}>
            <List.ForEach>
              {themeKeys.map((key) => (
                <HStack key={key} spacing={8} modifiers={[tag(key)]}>
                  <Text>{cachedPalette[key].metadata.icon}</Text>
                  <Text>{cachedPalette[key].metadata.name}</Text>
                </HStack>
              ))}
            </List.ForEach>
          </Section>
        </List>
      </Host>
    </>
  )
}

function PreviewCard({
  themeKey,
  colorScheme,
}: {
  themeKey: ThemeKey
  colorScheme: FixedColorScheme
}) {
  const definition = themes[themeKey]
  const colors = definition.colors[colorScheme]
  const metadata = definition.metadata

  return (
    <ZStack modifiers={[listRowInsets({ top: 0 })]}>
      <Overlay alignment='topTrailing'>
        <Overlay.Content>
          <Circle
            modifiers={[
              foregroundStyle(colors.accent),
              frame({ width: 28, height: 28 }),
              padding({ all: 12 }),
            ]}
          />
        </Overlay.Content>
        <Rectangle modifiers={[foregroundStyle(colors.surfaceSecondary)]} />
      </Overlay>

      <VStack
        alignment='leading'
        spacing={8}
        modifiers={[
          frame({ maxWidth: Infinity, alignment: 'leading' }),
          padding(),
        ]}
      >
        <Text modifiers={[foregroundStyle(colors.textPrimary)]}>
          {metadata.name}
        </Text>
        <Text modifiers={[foregroundStyle(colors.textSecondary)]}>
          {metadata.description}
        </Text>
      </VStack>
    </ZStack>
  )
}
