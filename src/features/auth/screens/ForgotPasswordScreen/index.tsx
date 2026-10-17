import { Host } from '@expo/ui'
import { Form, Section, Text, TextField } from '@expo/ui/swift-ui'
import {
  autocorrectionDisabled,
  keyboardType,
  scrollDismissesKeyboard,
  textContentType,
  textInputAutocapitalization,
} from '@expo/ui/swift-ui/modifiers'
import { Stack } from 'expo-router'
import { useTranslation } from 'react-i18next'

import PrimaryButton from '@/components/PrimaryButton'
import { useTheme } from '@/core/theme/hooks/useTheme'
import { useForgotPassword } from '../../hooks/useForgotPassword'

export default function ForgotPasswordScreen() {
  const { email, emailSent, isLoading, isOnline, handleSubmitAction } =
    useForgotPassword()

  const { colors } = useTheme()
  const { t } = useTranslation()

  return (
    <>
      <Stack.Screen options={{ title: t('auth.forgotTitle') }} />
      <Host style={{ flex: 1 }} seedColor={colors.accent}>
        <Form modifiers={[scrollDismissesKeyboard('immediately')]}>
          {emailSent ? (
            <Section
              title={t('auth.emailSentSection')}
              footer={<Text>{t('auth.emailSentFooter')}</Text>}
            >
              <Text>{t('auth.checkInbox')}</Text>
            </Section>
          ) : (
            <>
              <Section
                title={t('auth.emailSection')}
                footer={<Text>{t('auth.forgotEmailFooter')}</Text>}
              >
                <TextField
                  placeholder={t('auth.emailPlaceholder')}
                  text={email}
                  modifiers={[
                    textContentType('emailAddress'),
                    keyboardType('email-address'),
                    autocorrectionDisabled(true),
                    textInputAutocapitalization('never'),
                  ]}
                />
              </Section>

              <Section
                footer={
                  isOnline ? undefined : (
                    <Text>{t('errors.connectToContinue')}</Text>
                  )
                }
              >
                <PrimaryButton
                  title={t('auth.sendResetLink')}
                  isLoading={isLoading}
                  isDisabled={!isOnline}
                  onPress={handleSubmitAction}
                />
              </Section>
            </>
          )}
        </Form>
      </Host>
    </>
  )
}
