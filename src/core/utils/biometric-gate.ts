import * as LocalAuthentication from 'expo-local-authentication'

export type BiometricResult = 'ok' | 'cancelled' | 'unavailable'

/**
 * Prompts for Face ID / Touch ID, falling back to the device passcode.
 * Returns 'unavailable' when the device has no screen lock at all.
 */
export async function requireBiometrics(
  reason: string,
): Promise<BiometricResult> {
  const level = await LocalAuthentication.getEnrolledLevelAsync()
  if (level === LocalAuthentication.SecurityLevel.NONE) return 'unavailable'

  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: reason,
  })
  return result.success ? 'ok' : 'cancelled'
}
