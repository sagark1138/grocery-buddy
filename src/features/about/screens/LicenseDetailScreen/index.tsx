import { Host } from '@expo/ui'
import { Form, Section, Text } from '@expo/ui/swift-ui'
import { Stack, useLocalSearchParams } from 'expo-router'
import { useTranslation } from 'react-i18next'

import { findLicensePackage, licenseTextFor } from '@/core/legal/licenses'

export default function LicenseDetailScreen() {
  const { name } = useLocalSearchParams<{ name: string }>()
  const { t } = useTranslation()
  const pkg = findLicensePackage(name)

  if (!pkg) {
    return (
      <>
        <Stack.Screen options={{ title: t('about.licensesTitle') }} />
        <Host style={{ flex: 1 }}>
          <Form>
            <Section>
              <Text>{t('about.notFound')}</Text>
            </Section>
          </Form>
        </Host>
      </>
    )
  }

  const text = licenseTextFor(pkg)

  return (
    <>
      <Stack.Screen options={{ title: pkg.name }} />
      <Host style={{ flex: 1 }}>
        <Form>
          <Section
            title={`${pkg.version} \u00b7 ${pkg.license}`}
            footer={pkg.repository ? <Text>{pkg.repository}</Text> : undefined}
          >
            <Text>{text ?? t('about.noLicenseText')}</Text>
          </Section>
        </Form>
      </Host>
    </>
  )
}
