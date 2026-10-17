import AsyncStorage from '@react-native-async-storage/async-storage'
import { Directory, Paths } from 'expo-file-system'

export interface StorageFootprint {
  /** Logical size of everything persisted in AsyncStorage. */
  database: number
  /** App cache directory, which includes expo-image's disk cache. */
  cache: number
  deviceFree: number
  deviceTotal: number
}

function utf8Bytes(text: string): number {
  let bytes = 0
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i)
    if (code < 0x80) bytes += 1
    else if (code < 0x800) bytes += 2
    else if (code >= 0xd800 && code <= 0xdbff) {
      bytes += 4
      i++
    } else bytes += 3
  }
  return bytes
}

async function databaseBytes(): Promise<number> {
  const keys = await AsyncStorage.getAllKeys()
  const entries = await AsyncStorage.multiGet(keys)
  return entries.reduce(
    (total, [key, value]) => total + utf8Bytes(key) + utf8Bytes(value ?? ''),
    0,
  )
}

function cacheBytes(): number {
  try {
    return new Directory(Paths.cache).size ?? 0
  } catch {
    return 0
  }
}

export async function getStorageFootprint(): Promise<StorageFootprint> {
  return {
    database: await databaseBytes(),
    cache: cacheBytes(),
    deviceFree: Paths.availableDiskSpace,
    deviceTotal: Paths.totalDiskSpace,
  }
}
