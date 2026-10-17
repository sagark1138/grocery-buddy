import { Host } from '@expo/ui'
import { Form, Section, Text } from '@expo/ui/swift-ui'
import { Stack } from 'expo-router'
import { useTranslation } from 'react-i18next'

import { PRIVACY_POLICY } from '@/core/legal/privacy-policy'

export default function PrivacyPolicyScreen() {
  const { t } = useTranslation()

  return (
    <>
      <Stack.Screen options={{ title: t('about.privacyPolicy') }} />
      <Host style={{ flex: 1 }}>
        <Form>
          <Section
            footer={
              <Text>
                {t('about.effectiveDate', {
                  date: PRIVACY_POLICY.effectiveDate,
                })}
              </Text>
            }
          >
            <Text>{PRIVACY_POLICY.sections[0].body}</Text>
          </Section>
          {PRIVACY_POLICY.sections.slice(1).map((section) => (
            <Section key={section.title} title={section.title}>
              <Text>{section.body}</Text>
            </Section>
          ))}
        </Form>
      </Host>
    </>
  )
}
