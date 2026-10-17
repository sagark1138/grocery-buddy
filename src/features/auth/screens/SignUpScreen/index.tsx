import { Host } from '@expo/ui'
import {
  Button,
  Form,
  Group,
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
import { useTranslation } from 'react-i18next'

import PrimaryButton from '@/components/PrimaryButton'
import { PASSWORD_REQUIREMENT } from '@/core/config/constants'
import { useTheme } from '@/core/theme/hooks/useTheme'
import { useSignUp } from '../../hooks/useSignUp'

export default function SignUpScreen() {
  const {
    email,
    password,
    confirmPassword,
    showPassword,
    setShowPassword,
    isLoading,
    isOnline,
    handleRegisterAction,
    goToLogin,
  } = useSignUp()

  const { colors } = useTheme()
  const { t } = useTranslation()

  return (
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
          footer={
            <Text>
              {t('auth.passwordRequirement', {
                requirement: PASSWORD_REQUIREMENT,
              })}
            </Text>
          }
          modifiers={[
            textContentType('newPassword'),
            autocorrectionDisabled(true),
            textInputAutocapitalization('never'),
          ]}
        >
          {showPassword ? (
            <Group>
              <TextField
                placeholder={t('auth.passwordPlaceholder')}
                text={password}
              />
              <TextField
                placeholder={t('auth.confirmPasswordPlaceholder')}
                text={confirmPassword}
              />
            </Group>
          ) : (
            <Group>
              <SecureField
                placeholder={t('auth.passwordPlaceholder')}
                text={password}
              />
              <SecureField
                placeholder={t('auth.confirmPasswordPlaceholder')}
                text={confirmPassword}
              />
            </Group>
          )}

          <Toggle
            label={t('auth.showPassword')}
            isOn={showPassword}
            onIsOnChange={setShowPassword}
          />
        </Section>

        <Section
          footer={
            isOnline ? undefined : <Text>{t('errors.connectToContinue')}</Text>
          }
        >
          <PrimaryButton
            title={t('auth.register')}
            isLoading={isLoading}
            isDisabled={!isOnline}
            onPress={handleRegisterAction}
          />
        </Section>

        <Section title={t('auth.haveAccountSection')}>
          <Button onPress={goToLogin}>
            <Text modifiers={[frame({ maxWidth: Infinity })]}>
              {t('auth.login')}
            </Text>
          </Button>
        </Section>
      </Form>
    </Host>
  )
}
