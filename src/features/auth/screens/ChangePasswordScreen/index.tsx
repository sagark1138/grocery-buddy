import { Host } from '@expo/ui'
import {
  Form,
  Section,
  SecureField,
  Text,
  TextField,
  Toggle,
} from '@expo/ui/swift-ui'
import {
  autocorrectionDisabled,
  scrollDismissesKeyboard,
  textContentType,
  textInputAutocapitalization,
} from '@expo/ui/swift-ui/modifiers'
import { Stack } from 'expo-router'
import { useTranslation } from 'react-i18next'

import PrimaryButton from '@/components/PrimaryButton'
import { PASSWORD_REQUIREMENT } from '@/core/config/constants'
import { useTheme } from '@/core/theme/hooks/useTheme'
import { useChangePassword } from '../../hooks/useChangePassword'

export default function ChangePasswordScreen() {
  const {
    password,
    confirmPassword,
    showPassword,
    setShowPassword,
    isLoading,
    isOnline,
    handleSubmitAction,
  } = useChangePassword()

  const { colors } = useTheme()
  const { t } = useTranslation()

  return (
    <>
      <Stack.Screen
        options={{
          title: t('auth.changeTitle'),
          headerBackTitle: t('auth.settingsBackTitle'),
          headerLargeTitleEnabled: true,
        }}
      />
      <Host style={{ flex: 1 }} seedColor={colors.accent}>
        <Form modifiers={[scrollDismissesKeyboard('immediately')]}>
          <Section
            title={t('auth.newPasswordSection')}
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
              <TextField
                placeholder={t('auth.newPasswordPlaceholder')}
                text={password}
              />
            ) : (
              <SecureField
                placeholder={t('auth.newPasswordPlaceholder')}
                text={password}
              />
            )}

            {showPassword ? (
              <TextField
                placeholder={t('auth.confirmNewPasswordPlaceholder')}
                text={confirmPassword}
              />
            ) : (
              <SecureField
                placeholder={t('auth.confirmNewPasswordPlaceholder')}
                text={confirmPassword}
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
              title={t('auth.changePasswordButton')}
              isLoading={isLoading}
              isDisabled={!isOnline}
              onPress={handleSubmitAction}
            />
          </Section>
        </Form>
      </Host>
    </>
  )
}
