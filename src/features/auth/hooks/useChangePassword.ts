import { useNativeState } from '@expo/ui/swift-ui'
import { router } from 'expo-router'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Alert } from 'react-native'

import { useIsOnline } from '@/core/hooks/useIsOnline'
import {
  validateConfirmPassword,
  validatePassword,
} from '@/core/utils/input-validation'
import { toUserMessage } from '@/core/utils/user-error'
import { useAuth } from './useAuth'

export function useChangePassword() {
  const password = useNativeState('')
  const confirmPassword = useNativeState('')
  const [showPassword, setShowPassword] = useState(false)

  const { isLoading, updatePassword } = useAuth()
  const { t } = useTranslation()
  const isOnline = useIsOnline()

  function validateForm(): string | null {
    const _password = password.value.trim()

    const passwordError = validatePassword(_password, true)
    if (passwordError) return passwordError
    return validateConfirmPassword(_password, confirmPassword.value.trim())
  }

  async function submit() {
    try {
      await updatePassword(password.value.trim())
      Alert.alert(t('common.success'), t('auth.changeSuccess'), [
        { text: t('common.ok'), onPress: () => router.back() },
      ])
    } catch (err) {
      Alert.alert(
        t('common.error'),
        toUserMessage(err, t('auth.passwordUpdateFailed')),
      )
    }
  }

  function handleSubmitAction() {
    const error = validateForm()
    if (error) {
      alert(error)
    } else {
      submit()
    }
  }

  return {
    password,
    confirmPassword,
    showPassword,
    setShowPassword,
    isLoading,
    isOnline,
    handleSubmitAction,
  }
}
