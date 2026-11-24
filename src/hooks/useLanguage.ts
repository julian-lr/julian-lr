import { useContext } from 'react'
import { LanguageContext } from '../i18n/languageContext'

export default function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider')
  return ctx
}
