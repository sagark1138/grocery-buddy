import { router } from 'expo-router'

export type PassphraseMode = 'export' | 'import'

let resolver: ((passphrase: string | null) => void) | null = null

/** Opens the passphrase sheet; resolves null if the user dismisses it. */
export function requestPassphrase(
  mode: PassphraseMode,
): Promise<string | null> {
  resolver?.(null)
  return new Promise((resolve) => {
    resolver = resolve
    router.navigate({ pathname: '/passphrase', params: { mode } })
  })
}

/** Called by the sheet with the entered value, or null when it closes without one. */
export function settlePassphrase(passphrase: string | null): void {
  resolver?.(passphrase)
  resolver = null
}
