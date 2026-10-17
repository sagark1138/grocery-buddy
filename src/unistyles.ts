import { StyleSheet } from 'react-native-unistyles'
import { fetchThemePair } from './core/theme/theme-manager'

StyleSheet.configure({
  themes: fetchThemePair(),
  settings: {
    adaptiveThemes: true,
  },
})
