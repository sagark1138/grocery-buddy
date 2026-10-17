export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
/**
 * min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
 */
export const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{} ':"\\|,.<>\/?]).{8,}$/
export const PASSWORD_REQUIREMENT =
  'min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char'

// Offline brute force is the only attack on an export file, so require a longer passphrase.
export const MIN_EXPORT_PASSPHRASE_LENGTH = 10
