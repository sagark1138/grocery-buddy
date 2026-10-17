import { getLocales } from 'expo-localization'
// i18next's default export is the singleton; its named exports are the same
// methods, but a bare `use` import trips the rules-of-hooks lint.
/* eslint-disable import/no-named-as-default-member */
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from './locales/en'

// To add a language: create locales/<code>.ts typed as `Translation`, import
// it here, then add it to SUPPORTED_LANGUAGES and `resources`.
export const SUPPORTED_LANGUAGES = ['en'] as const

export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number]

export const DEFAULT_LANGUAGE: SupportedLanguage = 'en'

/** Locales that render right-to-left. */
export const RTL_LANGUAGES: readonly SupportedLanguage[] = []

const resources = {
  en: { translation: en },
} satisfies Record<SupportedLanguage, { translation: typeof en }>

function isSupported(value: string): value is SupportedLanguage {
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(value)
}

/**
 * Resolves the best matching supported language from the device / per-app
 * locale settings, falling back to {@link DEFAULT_LANGUAGE}.
 */
export function detectLanguage(): SupportedLanguage {
  for (const locale of getLocales()) {
    const languageCode = locale.languageCode ?? ''
    if (isSupported(languageCode)) return languageCode
  }

  return DEFAULT_LANGUAGE
}

let isInitialized = false

/**
 * Initialises i18next with the detected (or overridden) language.
 * Safe to call once during app bootstrap.
 */
export async function initI18n(overrideLanguage?: string): Promise<void> {
  const language =
    overrideLanguage && isSupported(overrideLanguage)
      ? overrideLanguage
      : detectLanguage()

  if (isInitialized) {
    await i18n.changeLanguage(language)
    return
  }

  await i18n.use(initReactI18next).init({
    resources,
    lng: language,
    fallbackLng: DEFAULT_LANGUAGE,
    interpolation: {
      escapeValue: false,
    },
    compatibilityJSON: 'v4',
  })

  isInitialized = true
}

export default i18n
