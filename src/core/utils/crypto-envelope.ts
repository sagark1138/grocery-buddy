import { gcm } from '@noble/ciphers/aes.js'
import { scryptAsync } from '@noble/hashes/scrypt.js'
import { randomBytes } from '@noble/hashes/utils.js'
import { z } from 'zod'

const FORMAT = 'offline-first-export'
const VERSION = 1

// ~32 MB and a few seconds of pure-JS work; stored in the file so it can be raised later.
const DEFAULT_KDF = { N: 2 ** 15, r: 8, p: 1 } as const

const envelopeSchema = z.object({
  format: z.literal(FORMAT),
  v: z.literal(VERSION),
  kdf: z.object({
    name: z.literal('scrypt'),
    // The file is untrusted input: bound the cost so a crafted file can't exhaust memory.
    N: z
      .number()
      .int()
      .min(2 ** 10)
      .max(2 ** 16)
      .refine((n) => (n & (n - 1)) === 0, 'N must be a power of two'),
    r: z.number().int().min(1).max(8),
    p: z.number().int().min(1).max(4),
    salt: z.string(),
  }),
  cipher: z.literal('aes-256-gcm'),
  iv: z.string(),
  ciphertext: z.string(),
})

type Envelope = z.infer<typeof envelopeSchema>

export type ExportCryptoErrorCode = 'invalid-file' | 'wrong-passphrase'

export class ExportCryptoError extends Error {
  constructor(public readonly code: ExportCryptoErrorCode) {
    super(code)
    this.name = 'ExportCryptoError'
  }
}

const encoder = new TextEncoder()
const decoder = new TextDecoder()

function toBase64(bytes: Uint8Array): string {
  let binary = ''
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  }
  return btoa(binary)
}

function fromBase64(value: string): Uint8Array {
  const binary = atob(value)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return bytes
}

// Binds the header to the ciphertext so tampering with KDF parameters fails authentication.
function associatedData(
  kdf: Pick<Envelope['kdf'], 'N' | 'r' | 'p'>,
): Uint8Array {
  return encoder.encode(`${FORMAT}|${VERSION}|${kdf.N}|${kdf.r}|${kdf.p}`)
}

function deriveKey(
  passphrase: string,
  kdf: Pick<Envelope['kdf'], 'N' | 'r' | 'p'>,
  salt: Uint8Array,
): Promise<Uint8Array> {
  // NFKC so the same passphrase typed on different keyboards derives the same key.
  return scryptAsync(encoder.encode(passphrase.normalize('NFKC')), salt, {
    ...kdf,
    dkLen: 32,
  })
}

/** Returns the envelope, or null when the text is not an encrypted export. */
export function parseEnvelope(fileText: string): Envelope | null {
  try {
    const parsed = envelopeSchema.safeParse(JSON.parse(fileText))
    return parsed.success ? parsed.data : null
  } catch {
    return null
  }
}

export async function encryptExport(
  plaintext: string,
  passphrase: string,
): Promise<string> {
  const salt = randomBytes(16)
  const iv = randomBytes(12)
  const key = await deriveKey(passphrase, DEFAULT_KDF, salt)
  const ciphertext = gcm(key, iv, associatedData(DEFAULT_KDF)).encrypt(
    encoder.encode(plaintext),
  )

  const envelope: Envelope = {
    format: FORMAT,
    v: VERSION,
    kdf: { name: 'scrypt', ...DEFAULT_KDF, salt: toBase64(salt) },
    cipher: 'aes-256-gcm',
    iv: toBase64(iv),
    ciphertext: toBase64(ciphertext),
  }
  return JSON.stringify(envelope)
}

export async function decryptExport(
  envelope: Envelope,
  passphrase: string,
): Promise<string> {
  let salt: Uint8Array
  let iv: Uint8Array
  let ciphertext: Uint8Array
  try {
    salt = fromBase64(envelope.kdf.salt)
    iv = fromBase64(envelope.iv)
    ciphertext = fromBase64(envelope.ciphertext)
  } catch {
    throw new ExportCryptoError('invalid-file')
  }
  if (iv.length !== 12) throw new ExportCryptoError('invalid-file')

  const key = await deriveKey(passphrase, envelope.kdf, salt)
  try {
    const plaintext = gcm(key, iv, associatedData(envelope.kdf)).decrypt(
      ciphertext,
    )
    return decoder.decode(plaintext)
  } catch {
    // GCM can't tell a wrong passphrase from a modified file.
    throw new ExportCryptoError('wrong-passphrase')
  }
}
