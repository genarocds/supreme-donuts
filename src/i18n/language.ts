import { createContext } from 'react'
import { en } from './en'
import { es, type Dict } from './es'

export type Lang = 'es' | 'en'

export const STORAGE_KEY = 'supreme-donuts-lang'
export const dictionaries: Record<Lang, Dict> = { es, en }

export interface LanguageValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Dict
}

export const LanguageContext = createContext<LanguageValue | null>(null)
