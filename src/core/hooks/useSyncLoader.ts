import { useEffect, useMemo, useState } from 'react'
import { Alert } from 'react-native'

import { i18n } from '@/core/i18n'
import { toUserMessage } from '@/core/utils/user-error'
import { useIsOnline } from './useIsOnline'

const LOAD_TIMEOUT_MS = 8_000

export interface UseSyncLoaderResult {
  isSpinnerVisible: boolean
  emptyDescription: string
  onRetry: (() => void) | undefined
}

/**
 * Encapsulates loading-timeout and retry logic for screens that display
 * synced lists. Prevents the spinner from blocking the UI indefinitely
 * when the initial remote load is slow or fails.
 *
 * @param isLoaded   - `isLoaded` from `useItems()`
 * @param sync       - `forceSync` from `useItems()`
 * @param timedOutMessage - Description shown in the empty state after timeout
 */
export function useSyncLoader(
  isLoaded: boolean,
  sync: () => Promise<void>,
  timedOutMessage = i18n.t('sync.slow'),
): UseSyncLoaderResult {
  const [timedOut, setTimedOut] = useState(false)
  const isOnline = useIsOnline()
  const isTimedOut = timedOut && !isLoaded

  useEffect(() => {
    if (isLoaded) return
    const timerId = setTimeout(() => setTimedOut(true), LOAD_TIMEOUT_MS)
    return () => {
      clearTimeout(timerId)
      setTimedOut(false)
    }
  }, [isLoaded])

  const onRetry = useMemo<(() => void) | undefined>(() => {
    if (!isTimedOut || !isOnline) return undefined
    return () => {
      setTimedOut(false)
      sync().catch((err: unknown) => {
        Alert.alert(
          i18n.t('sync.failed'),
          toUserMessage(err, i18n.t('errors.generic')),
        )
        setTimedOut(true)
      })
    }
  }, [isTimedOut, isOnline, sync])

  const timedOutDescription = isOnline
    ? timedOutMessage
    : i18n.t('errors.offlineEmpty')

  return {
    isSpinnerVisible: !isLoaded && !isTimedOut,
    emptyDescription: isTimedOut ? timedOutDescription : i18n.t('items.empty'),
    onRetry,
  }
}
