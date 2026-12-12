import { useNativeState } from '@expo/ui/swift-ui'
import { router, useLocalSearchParams, useNavigation } from 'expo-router'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { MIN_EXPORT_PASSPHRASE_LENGTH } from '@/core/config/constants'
import {
  settlePassphrase,
  type PassphraseMode,
} from '@/core/utils/passphrase-prompt'

export function usePassphrase() {
  const { mode } = useLocalSearchParams<{ mode?: PassphraseMode }>()
  const isExport = mode !== 'import'
  const passphrase = useNativeState('')
  const confirmation = useNativeState('')
  const navigation = useNavigation()
  const { t } = useTranslation()

  // Dismissing the sheet any other way (swipe, close button) must still unblock the caller.
  useEffect(() => {
    const unsubscribe = navigation.addListener('removed', () =>
      settlePassphrase(null),
    )
    // Expo Router 58 emits `removed` after unmounting; keep the listener alive
    // through that event before cleaning it up.
    return () => queueMicrotask(unsubscribe)
  }, [navigation])

  function validate(): string | null {
    const value = passphrase.value
    if (!isExport) return value ? null : t('passphrase.empty')
    if (value.length < MIN_EXPORT_PASSPHRASE_LENGTH) {
      return t('passphrase.tooShort', { count: MIN_EXPORT_PASSPHRASE_LENGTH })
    }
    return value === confirmation.value ? null : t('passphrase.mismatch')
  }

  function handleSubmit() {
    const error = validate()
    if (error) {
      alert(error)
      return
    }
    settlePassphrase(passphrase.value)
    router.dismiss()
  }

  return {
    isExport,
    passphrase,
    confirmation,
    handleSubmit,
    handleClose: () => router.dismiss(),
  }
}
