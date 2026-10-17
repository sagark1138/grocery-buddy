import { useNativeState } from '@expo/ui/swift-ui'
import { router } from 'expo-router'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useIsOnline } from '@/core/hooks/useIsOnline'
import {
  validateConfirmPassword,
  validateEmail,
  validatePassword,
} from '@/core/utils/input-validation'
import { toUserMessage } from '@/core/utils/user-error'
import { useAuth } from './useAuth'

export function useSignUp() {
  const email = useNativeState('')
  const password = useNativeState('')
  const confirmPassword = useNativeState('')
  const [showPassword, setShowPassword] = useState(false)

  const { isLoading, signUpWithEmail } = useAuth()
  const { t } = useTranslation()
  const isOnline = useIsOnline()

  function validateForm(): string | null {
    const _password = password.value.trim()

    const emailError = validateEmail(email.value.trim())
    if (emailError) return emailError
    const passwordError = validatePassword(_password, true)
    if (passwordError) return passwordError
    return validateConfirmPassword(_password, confirmPassword.value.trim())
  }

  async function submit() {
    try {
      await signUpWithEmail(email.value, password.value)
      router.dismissTo('/(app)/(tabs)/settings')
    } catch (err) {
      alert(toUserMessage(err, t('auth.signUpFailed')))
    }
  }

  function handleRegisterAction() {
    const error = validateForm()
    if (error) {
      alert(error)
    } else {
      submit()
    }
  }

  return {
    email,
    password,
    confirmPassword,
    showPassword,
    setShowPassword,
    isLoading,
    isOnline,
    handleRegisterAction,
    goToLogin: () => router.dismissTo('/login'),
  }
}
