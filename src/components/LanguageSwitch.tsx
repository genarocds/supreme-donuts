import { useLanguage } from '../i18n/useLanguage'
import type { Lang } from '../i18n/language'

const options: { code: Lang; label: string; name: string }[] = [
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'en', label: 'EN', name: 'English' },
]

/** Compact ES | EN switch. The active language is shown in bold with an underline. */
export default function LanguageSwitch({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const { lang, setLang, t } = useLanguage()
  const base = tone === 'light' ? 'text-white' : 'text-chocolate'
  return (
    <div role="group" aria-label={t.nav.language} className={`flex items-center gap-1 text-xs tracking-[0.15em] ${base}`}>
      {options.map((o, i) => {
        const active = lang === o.code
        return (
          <span key={o.code} className="flex items-center">
            {i > 0 && <span aria-hidden className="mx-1.5 opacity-50">|</span>}
            <button
              type="button"
              lang={o.code}
              aria-pressed={active}
              aria-label={o.name}
              onClick={() => setLang(o.code)}
              className={`rounded px-1.5 py-1 font-semibold transition-opacity duration-300 hover:opacity-100 ${
                active ? 'underline underline-offset-4 opacity-100' : 'opacity-60'
              }`}
            >
              {o.label}
            </button>
          </span>
        )
      })}
    </div>
  )
}
