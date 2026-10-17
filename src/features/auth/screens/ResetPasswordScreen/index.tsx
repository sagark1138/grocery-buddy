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
import { ActivityIndicator, Text as RNText, View } from 'react-native'

import PrimaryButton from '@/components/PrimaryButton'
import { PASSWORD_REQUIREMENT } from '@/core/config/constants'
import { useTheme } from '@/core/theme/hooks/useTheme'
import { useResetPassword } from '../../hooks/useResetPassword'

export default function ResetPasswordScreen() {
  const {
    password,
    confirmPassword,
    showPassword,
    setShowPassword,
    sessionReady,
    isOnline,
    isLoading,
    handleSubmitAction,
  } = useResetPassword()

  const { colors } = useTheme()
  const { t } = useTranslation()

  if (!sessionReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        {isOnline ? (
          <ActivityIndicator />
        ) : (
          <RNText style={{ color: colors.textSecondary }}>
            {t('errors.connectToContinue')}
          </RNText>
        )}
      </View>
    )
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: t('auth.resetTitle'),
          headerBackButtonDisplayMode: 'minimal',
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
              title={t('auth.resetPasswordButton')}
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
