import { Host } from '@expo/ui'
import { Form, Section } from '@expo/ui/swift-ui'
import { tint } from '@expo/ui/swift-ui/modifiers'
import { Stack } from 'expo-router'
import { useTranslation } from 'react-i18next'

import NavigationLink from '@/components/NavigationLink'
import { APP_BUILD, APP_NAME, APP_VERSION } from '@/core/config/app-info'
import { useTheme } from '@/core/theme/hooks/useTheme'
import DiagnosticRow from '../../components/DiagnosticRow'
import { useAboutNavigation } from '../../hooks/useAboutNavigation'

export default function AboutScreen() {
  const { goToPrivacy, goToLicenses } = useAboutNavigation()
  const { colors } = useTheme()
  const { t } = useTranslation()

  return (
    <>
      <Stack.Screen
        options={{
          title: t('about.title'),
          headerBackButtonDisplayMode: 'minimal',
        }}
      />
      <Host style={{ flex: 1 }}>
        <Form modifiers={[tint(colors.accent)]}>
          <Section title={t('about.appSection')}>
            <DiagnosticRow icon='app' title={APP_NAME} value={APP_VERSION} />
            {APP_BUILD && (
              <DiagnosticRow
                icon='hammer'
                title={t('about.build')}
                value={APP_BUILD}
              />
            )}
          </Section>

          <Section title={t('about.legalSection')}>
            <NavigationLink
              label={t('about.privacyPolicy')}
              systemImage='hand.raised'
              onPress={goToPrivacy}
            />
            <NavigationLink
              label={t('about.licenses')}
              systemImage='doc.text'
              onPress={goToLicenses}
            />
          </Section>
        </Form>
      </Host>
    </>
  )
}
