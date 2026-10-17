import { useNativeState } from '@expo/ui/swift-ui'
import { router } from 'expo-router'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useIsOnline } from '@/core/hooks/useIsOnline'
import { validateEmail, validatePassword } from '@/core/utils/input-validation'
import { toUserMessage } from '@/core/utils/user-error'
import { useAuth } from './useAuth'

export function useLogin() {
  const email = useNativeState('')
  const password = useNativeState('')
  const [showPassword, setShowPassword] = useState(false)

  const { isLoading, signInWithEmail } = useAuth()
  const { t } = useTranslation()
  const isOnline = useIsOnline()

  function validateForm(): string | null {
    const emailError = validateEmail(email.value.trim())
    if (emailError) return emailError
    return validatePassword(password.value.trim())
  }

  async function submit() {
    try {
      await signInWithEmail(email.value, password.value)
      router.dismissTo('/(app)/(tabs)/settings')
    } catch (err) {
      alert(toUserMessage(err, t('auth.signInFailed')))
    }
  }

  function handleLoginAction() {
    const error = validateForm()
    if (error) {
      alert(error)
    } else {
      submit()
    }
  }

  function handleSkip() {
    if (router.canGoBack()) {
      router.dismissTo('/(app)/(tabs)/settings')
    }
  }

  return {
    email,
    password,
    showPassword,
    setShowPassword,
    isLoading,
    isOnline,
    handleLoginAction,
    handleSkip,
    goToSignUp: () => router.navigate('/signup'),
    goToForgotPassword: () => router.navigate('/forgot-password'),
  }
}
