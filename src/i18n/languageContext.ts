import { createContext } from 'react'
import type { Content, Lang } from '../content'

export interface LanguageContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Content
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
