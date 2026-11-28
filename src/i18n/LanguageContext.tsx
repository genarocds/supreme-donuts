import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { LanguageContext, type Lang, type LanguageValue, STORAGE_KEY, dictionaries } from './language'

function readStoredLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'es' || stored === 'en') return stored
  } catch {
    // Storage can be blocked (private mode, embedded frames); Spanish is the default.
  }
  return 'es'
}

/** Keeps the whole site in one language: state, <html lang>, page title and description. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStoredLang)

  useEffect(() => {
    const dict = dictionaries[lang]
    document.documentElement.lang = lang
    document.title = dict.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', dict.meta.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', dict.meta.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', dict.meta.description)
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Without storage the choice still applies for this visit.
    }
  }, [])

  const value = useMemo<LanguageValue>(() => ({ lang, setLang, t: dictionaries[lang] }), [lang, setLang])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
