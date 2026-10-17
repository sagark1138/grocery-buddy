import { EMAIL_REGEX, PASSWORD_REGEX } from '@/core/config/constants'
import { i18n } from '@/core/i18n'

export function validateEmail(email: string): string | null {
  if (email.length === 0) {
    return i18n.t('validation.emailEmpty')
  }
  if (!EMAIL_REGEX.test(email)) {
    return i18n.t('validation.emailInvalid')
  }
  return null
}

export function validatePassword(
  password: string,
  checkPasswordStrength: boolean = false,
): string | null {
  if (password.length === 0) {
    return i18n.t('validation.passwordEmpty')
  }
  if (checkPasswordStrength && !PASSWORD_REGEX.test(password)) {
    return i18n.t('validation.passwordWeak')
  }
  return null
}

export function validateConfirmPassword(
  password: string,
  confirmPassword: string,
): string | null {
  if (confirmPassword !== password) {
    return i18n.t('validation.passwordMismatch')
  }
  return null
}
