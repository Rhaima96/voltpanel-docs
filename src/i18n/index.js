import { ref, computed } from 'vue'

// Available languages
export const languages = [
  { code: 'en', name: 'English', dir: 'ltr', flag: '🇺🇸' },
  { code: 'fr', name: 'Français', dir: 'ltr', flag: '🇫🇷' },
  { code: 'ar', name: 'العربية', dir: 'rtl', flag: '🇸🇦' },
]

// Current language (reactive)
export const currentLang = ref(localStorage.getItem('docs-lang') || 'en')

// Translations
import en from './locales/en.js'
import fr from './locales/fr.js'
import ar from './locales/ar.js'

const translations = { en, fr, ar }

// Get current language object
export const currentLanguage = computed(() => {
  return languages.find(l => l.code === currentLang.value) || languages[0]
})

// Get translation value (helper function)
function getTranslation(lang, key, params = {}) {
  const keys = key.split('.')
  let value = translations[lang]

  for (const k of keys) {
    value = value?.[k]
  }

  // Fallback to English
  if (value === undefined && lang !== 'en') {
    value = translations.en
    for (const k of keys) {
      value = value?.[k]
    }
  }

  // Replace params
  if (typeof value === 'string') {
    Object.keys(params).forEach(param => {
      value = value.replace(`{${param}}`, params[param])
    })
  }

  return value || key
}

// Reactive translation function - accesses currentLang.value to ensure reactivity
export function t(key, params = {}) {
  // Access currentLang.value to make this reactive when used in computed
  return getTranslation(currentLang.value, key, params)
}

// Set language
export function setLanguage(lang) {
  currentLang.value = lang
  localStorage.setItem('docs-lang', lang)

  // Update document direction
  const langObj = languages.find(l => l.code === lang)
  document.documentElement.dir = langObj?.dir || 'ltr'
  document.documentElement.lang = lang
}

// Initialize
export function initI18n() {
  const lang = localStorage.getItem('docs-lang') || 'en'
  setLanguage(lang)
}

// Composable
export function useI18n() {
  // Return a reactive t function that triggers updates
  const translate = (key, params = {}) => {
    // This will be reactive because it's used inside a computed
    return getTranslation(currentLang.value, key, params)
  }

  return {
    t: translate,
    currentLang,
    currentLanguage,
    languages,
    setLanguage,
  }
}
