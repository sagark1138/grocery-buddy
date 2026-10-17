import { useNativeState } from '@expo/ui/swift-ui'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useIsOnline } from '@/core/hooks/useIsOnline'
import { validateEmail } from '@/core/utils/input-validation'
import { toUserMessage } from '@/core/utils/user-error'
import { useAuth } from './useAuth'

export function useForgotPassword() {
  const email = useNativeState('')
  const [emailSent, setEmailSent] = useState(false)

  const { isLoading, resetPasswordForEmail } = useAuth()
  const { t } = useTranslation()
  const isOnline = useIsOnline()

  async function submit() {
    try {
      await resetPasswordForEmail(email.value.trim())
      setEmailSent(true)
    } catch (err) {
      alert(toUserMessage(err, t('auth.resetRequestFailed')))
    }
  }

  function handleSubmitAction() {
    const emailError = validateEmail(email.value.trim())
    if (emailError) {
      alert(emailError)
    } else {
      submit()
    }
  }

  return { email, emailSent, isLoading, isOnline, handleSubmitAction }
}
