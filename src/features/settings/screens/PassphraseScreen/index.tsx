import { Host } from '@expo/ui'
import { Form, Section, SecureField, Text } from '@expo/ui/swift-ui'
import {
  autocorrectionDisabled,
  scrollDismissesKeyboard,
  textInputAutocapitalization,
} from '@expo/ui/swift-ui/modifiers'
import { Stack } from 'expo-router'
import { useTranslation } from 'react-i18next'

import PrimaryButton from '@/components/PrimaryButton'
import { useTheme } from '@/core/theme/hooks/useTheme'
import { usePassphrase } from '../../hooks/usePassphrase'

export default function PassphraseScreen() {
  const { isExport, passphrase, confirmation, handleSubmit, handleClose } =
    usePassphrase()
  const { colors } = useTheme()
  const { t } = useTranslation()

  return (
    <>
      <Stack.Screen
        options={{
          title: isExport
            ? t('passphrase.exportTitle')
            : t('passphrase.importTitle'),
        }}
      />
      <Stack.Toolbar placement='left'>
        <Stack.Toolbar.Button icon='xmark' onPress={handleClose} />
      </Stack.Toolbar>

      <Host style={{ flex: 1 }} seedColor={colors.accent}>
        <Form modifiers={[scrollDismissesKeyboard('immediately')]}>
          <Section
            footer={
              <Text>
                {isExport
                  ? t('passphrase.exportFooter')
                  : t('passphrase.importFooter')}
              </Text>
            }
            modifiers={[
              autocorrectionDisabled(true),
              textInputAutocapitalization('never'),
            ]}
          >
            <SecureField
              placeholder={t('passphrase.placeholder')}
              text={passphrase}
            />
            {isExport ? (
              <SecureField
                placeholder={t('passphrase.confirmPlaceholder')}
                text={confirmation}
              />
            ) : null}
          </Section>

          <Section>
            <PrimaryButton
              title={t('passphrase.confirm')}
              onPress={handleSubmit}
            />
          </Section>
        </Form>
      </Host>
    </>
  )
}
