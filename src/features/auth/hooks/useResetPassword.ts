import { useNativeState } from '@expo/ui/swift-ui'
import { router, useLocalSearchParams } from 'expo-router'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useIsOnline } from '@/core/hooks/useIsOnline'
import { supabase } from '@/core/supabase/client'
import {
  validateConfirmPassword,
  validatePassword,
} from '@/core/utils/input-validation'
import { toUserMessage } from '@/core/utils/user-error'
import { useAuth } from './useAuth'

export function useResetPassword() {
  const { code } = useLocalSearchParams<{ code?: string }>()
  const password = useNativeState('')
  const confirmPassword = useNativeState('')
  const [showPassword, setShowPassword] = useState(false)
  const [sessionReady, setSessionReady] = useState(false)

  const { isLoading, updatePassword } = useAuth()
  const { t } = useTranslation()
  const isOnline = useIsOnline()
  // The recovery code is single-use, so it must never be exchanged twice.
  const exchangeStarted = useRef(false)

  useEffect(() => {
    async function exchangeCode() {
      if (!code) {
        // No code param — user might already have a recovery session
        setSessionReady(true)
        return
      }

      if (!isOnline || exchangeStarted.current) return
      exchangeStarted.current = true

      const { error } = await supabase.auth.exchangeCodeForSession(code)
      if (error) {
        alert(toUserMessage(error, t('errors.linkExpired')))
        router.replace('/(auth)/login')
        return
      }

      setSessionReady(true)
    }

    exchangeCode()
  }, [code, isOnline, t])

  function validateForm(): string | null {
    const _password = password.value.trim()

    const passwordError = validatePassword(_password, true)
    if (passwordError) return passwordError
    return validateConfirmPassword(_password, confirmPassword.value.trim())
  }

  async function submit() {
    try {
      await updatePassword(password.value.trim())
      router.dismissAll()
      router.replace('/(app)/(tabs)/settings')
    } catch (err) {
      alert(toUserMessage(err, t('auth.passwordUpdateFailed')))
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
    sessionReady,
    isOnline,
    isLoading,
    handleSubmitAction,
  }
}
