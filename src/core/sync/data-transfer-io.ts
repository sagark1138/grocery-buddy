import * as DocumentPicker from 'expo-document-picker'
import { File, Paths } from 'expo-file-system'
import * as Sharing from 'expo-sharing'
import { Alert } from 'react-native'

import { i18n } from '@/core/i18n'
import { requireBiometrics } from '@/core/utils/biometric-gate'
import {
  decryptExport,
  encryptExport,
  ExportCryptoError,
  parseEnvelope,
} from '@/core/utils/crypto-envelope'
import { requestPassphrase } from '@/core/utils/passphrase-prompt'
import {
  applyImport,
  buildExportPayload,
  countConflicts,
  parseImportPayload,
  type ConflictResolution,
} from './data-transfer'

/** Returns true when the user may proceed; explains and returns false otherwise. */
async function passBiometricGate(reason: string): Promise<boolean> {
  const result = await requireBiometrics(reason)
  if (result === 'unavailable') {
    Alert.alert(
      i18n.t('biometric.unavailableTitle'),
      i18n.t('biometric.unavailableMessage'),
    )
  }
  return result === 'ok'
}

function promptConflictResolution(
  count: number,
): Promise<ConflictResolution | null> {
  return new Promise((resolve) => {
    Alert.alert(
      i18n.t('importData.conflictsTitle'),
      i18n.t('importData.conflictsMessage', { count }),
      [
        {
          text: i18n.t('common.cancel'),
          style: 'cancel',
          onPress: () => resolve(null),
        },
        {
          text: i18n.t('importData.skipDuplicates'),
          onPress: () => resolve('skip'),
        },
        {
          text: i18n.t('importData.overwriteAll'),
          style: 'destructive',
          onPress: () => resolve('overwrite'),
        },
      ],
      { onDismiss: () => resolve(null) },
    )
  })
}

function showInvalidFile(): void {
  Alert.alert(
    i18n.t('importData.importFailed'),
    i18n.t('importData.invalidFile'),
  )
}

export async function exportUserData(): Promise<void> {
  if (!(await passBiometricGate(i18n.t('biometric.exportReason')))) return

  const passphrase = await requestPassphrase('export')
  if (passphrase === null) return

  const encrypted = await encryptExport(buildExportPayload(), passphrase)

  const date = new Date().toISOString().slice(0, 10)
  const file = new File(Paths.cache, `offline-first-export-${date}.json`)
  file.write(encrypted)
  try {
    await Sharing.shareAsync(file.uri, {
      mimeType: 'application/json',
      dialogTitle: i18n.t('settings.exportDialogTitle'),
    })
  } finally {
    // Don't leave a copy behind in the app's cache once the share sheet closes.
    file.delete()
  }
}

/** `userId` is the signed-in account, or null for guests. */
export async function importUserData(userId: string | null): Promise<void> {
  if (!(await passBiometricGate(i18n.t('biometric.importReason')))) return

  const picked = await DocumentPicker.getDocumentAsync({
    type: 'application/json',
    copyToCacheDirectory: true,
  })
  if (picked.canceled) return

  const pickedFile = new File(picked.assets[0].uri)
  let fileText: string
  try {
    fileText = await pickedFile.text()
  } finally {
    pickedFile.delete()
  }

  // Plaintext exports are rejected on purpose; every export is encrypted.
  const envelope = parseEnvelope(fileText)
  if (!envelope) {
    showInvalidFile()
    return
  }

  const passphrase = await requestPassphrase('import')
  if (passphrase === null) return

  let plaintext: string
  try {
    plaintext = await decryptExport(envelope, passphrase)
  } catch (error) {
    if (
      error instanceof ExportCryptoError &&
      error.code === 'wrong-passphrase'
    ) {
      Alert.alert(
        i18n.t('importData.importFailed'),
        i18n.t('importData.wrongPassphrase'),
      )
      return
    }
    showInvalidFile()
    return
  }

  const set = parseImportPayload(plaintext)
  if (!set) {
    showInvalidFile()
    return
  }

  let resolution: ConflictResolution = 'skip'
  const conflicts = countConflicts(set)
  if (conflicts > 0) {
    const choice = await promptConflictResolution(conflicts)
    if (choice === null) return
    resolution = choice
  }

  const written = applyImport(set, resolution, userId)
  Alert.alert(
    i18n.t('importData.importComplete'),
    i18n.t('importData.importSummary', { count: written }),
  )
}
