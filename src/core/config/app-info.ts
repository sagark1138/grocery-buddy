import Constants from 'expo-constants'
import { Platform } from 'react-native'

const config = Constants.expoConfig

export const APP_NAME = config?.name ?? ''
export const APP_VERSION = config?.version ?? '0.0.0'
export const APP_BUILD =
  Platform.OS === 'ios'
    ? config?.ios?.buildNumber
    : config?.android?.versionCode?.toString()
