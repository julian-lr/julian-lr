import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { content, type Lang } from '../content'
import { LanguageContext } from './languageContext'

const STORAGE_KEY = 'lang'

function detectLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'es') return saved
  } catch {
    // storage unavailable, fall back to the browser language
  }
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language]
  return languages.some(l => l?.toLowerCase().startsWith('es')) ? 'es' : 'en'
}

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang)
  const t = content[lang]

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore storage errors
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [lang, t])

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
