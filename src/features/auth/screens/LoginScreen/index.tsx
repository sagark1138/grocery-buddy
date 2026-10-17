import { Host } from '@expo/ui'
import {
  Button,
  Form,
  Section,
  SecureField,
  Text,
  TextField,
  Toggle,
} from '@expo/ui/swift-ui'
import {
  autocorrectionDisabled,
  frame,
  keyboardType,
  scrollDismissesKeyboard,
  textContentType,
  textInputAutocapitalization,
} from '@expo/ui/swift-ui/modifiers'
import { Stack } from 'expo-router'
import { useTranslation } from 'react-i18next'

import PrimaryButton from '@/components/PrimaryButton'
import { useTheme } from '@/core/theme/hooks/useTheme'
import { useLogin } from '../../hooks/useLogin'

export default function LoginScreen() {
  const {
    email,
    password,
    showPassword,
    setShowPassword,
    isLoading,
    isOnline,
    handleLoginAction,
    handleSkip,
    goToSignUp,
    goToForgotPassword,
  } = useLogin()

  const { colors } = useTheme()
  const { t } = useTranslation()

  return (
    <>
      <Stack.Toolbar placement='right'>
        <Stack.Toolbar.Button onPress={handleSkip}>
          {t('auth.skip')}
        </Stack.Toolbar.Button>
      </Stack.Toolbar>
      <Host style={{ flex: 1 }} seedColor={colors.accent}>
        <Form modifiers={[scrollDismissesKeyboard('immediately')]}>
          <Section title={t('auth.emailSection')}>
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
            title={t('auth.passwordSection')}
            modifiers={[
              textContentType('password'),
              autocorrectionDisabled(true),
              textInputAutocapitalization('never'),
            ]}
          >
            {showPassword ? (
              <TextField
                placeholder={t('auth.passwordPlaceholder')}
                text={password}
              />
            ) : (
              <SecureField
                placeholder={t('auth.passwordPlaceholder')}
                text={password}
              />
            )}

            <Toggle
              label={t('auth.showPassword')}
              isOn={showPassword}
              onIsOnChange={setShowPassword}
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
              title={t('auth.login')}
              isLoading={isLoading}
              isDisabled={!isOnline}
              onPress={handleLoginAction}
            />
          </Section>

          <Section title={t('auth.noAccountSection')}>
            <Button onPress={goToSignUp}>
              <Text modifiers={[frame({ maxWidth: Infinity })]}>
                {t('auth.createNewAccount')}
              </Text>
            </Button>
          </Section>

          <Section title={t('auth.forgotPasswordSection')}>
            <Button onPress={goToForgotPassword}>
              <Text modifiers={[frame({ maxWidth: Infinity })]}>
                {t('auth.resetPassword')}
              </Text>
            </Button>
          </Section>
        </Form>
      </Host>
    </>
  )
}
