import {
  isAuthApiError,
  isAuthRetryableFetchError,
} from '@supabase/supabase-js'

import { i18n } from '@/core/i18n'
import { OfflineError } from './offline-guard'

const AUTH_CODE_MESSAGES = {
  invalid_credentials: 'errors.invalidCredentials',
  over_request_rate_limit: 'errors.rateLimited',
  over_email_send_rate_limit: 'errors.rateLimited',
  same_password: 'errors.samePassword',
  weak_password: 'errors.weakPassword',
  session_expired: 'errors.sessionExpired',
  session_not_found: 'errors.sessionExpired',
  refresh_token_not_found: 'errors.sessionExpired',
  otp_expired: 'errors.linkExpired',
} as const

const NETWORK_MESSAGE =
  /network request failed|failed to fetch|network error|timed? ?out/i

function messageOf(error: unknown): string {
  if (error instanceof Error) return error.message
  if (typeof error === 'object' && error !== null && 'message' in error) {
    return String((error as { message: unknown }).message)
  }
  return ''
}

function isNetworkError(error: unknown): boolean {
  return (
    error instanceof OfflineError ||
    isAuthRetryableFetchError(error) ||
    NETWORK_MESSAGE.test(messageOf(error))
  )
}

/**
 * Maps any thrown error to text that is safe to show. Raw backend messages are
 * never returned; `fallback` is the already-translated generic message.
 */
export function toUserMessage(error: unknown, fallback: string): string {
  if (__DEV__) console.warn('[error]', error)

  if (isNetworkError(error)) return i18n.t('errors.network')

  if (isAuthApiError(error) && error.code) {
    const key =
      AUTH_CODE_MESSAGES[error.code as keyof typeof AUTH_CODE_MESSAGES]
    if (key) return i18n.t(key)
  }

  return fallback
}
