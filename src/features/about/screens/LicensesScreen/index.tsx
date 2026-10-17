import { Host } from '@expo/ui'
import {
  Button,
  ContentUnavailableView,
  HStack,
  List,
  Section,
  Spacer,
  Text,
} from '@expo/ui/swift-ui'
import { foregroundStyle } from '@expo/ui/swift-ui/modifiers'
import { Stack } from 'expo-router'
import { useTranslation } from 'react-i18next'

import { licensePackages, packageId } from '@/core/legal/licenses'
import { useAboutNavigation } from '../../hooks/useAboutNavigation'

export default function LicensesScreen() {
  const { openLicense } = useAboutNavigation()
  const { t } = useTranslation()

  return (
    <>
      <Stack.Screen options={{ title: t('about.licensesTitle') }} />
      <Host style={{ flex: 1 }}>
        {licensePackages.length === 0 ? (
          <ContentUnavailableView description={t('about.emptyLicenses')} />
        ) : (
          <List>
            <Section footer={<Text>{t('about.licensesFooter')}</Text>}>
              {licensePackages.map((pkg) => (
                <Button key={packageId(pkg)} onPress={() => openLicense(pkg)}>
                  <HStack>
                    <Text>{pkg.name}</Text>
                    <Spacer />
                    <Text modifiers={[foregroundStyle('secondary')]}>
                      {`${pkg.version} \u00b7 ${pkg.license}`}
                    </Text>
                  </HStack>
                </Button>
              ))}
            </Section>
          </List>
        )}
      </Host>
    </>
  )
}
