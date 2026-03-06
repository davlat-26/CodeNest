import en from '@/locales/en.json'
import ru from '@/locales/ru.json'
import uz from '@/locales/uz.json'

export type Language = 'en' | 'ru' | 'uz'

const translations = {
  en,
  ru,
  uz,
}

export const defaultLanguage: Language = 'uz'

export const getTranslation = (key: string, lang: Language): string => {
  const keys = key.split('.')
  let value: any = translations[lang]

  for (const k of keys) {
    if (value && typeof value === 'object') {
      value = value[k]
    } else {
      return key
    }
  }

  return typeof value === 'string' ? value : key
}

export const useTranslation = (lang: Language) => {
  return (key: string): string => getTranslation(key, lang)
}

export const getLanguageFromLocalStorage = (): Language => {
  if (typeof window === 'undefined') return defaultLanguage
  
  const stored = localStorage.getItem('preferred-language') as Language | null
  return stored && ['en', 'ru', 'uz'].includes(stored) ? stored : defaultLanguage
}

export const setLanguageInLocalStorage = (lang: Language): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('preferred-language', lang)
  }
}
