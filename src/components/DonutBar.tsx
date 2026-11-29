import { useState, type FormEvent } from 'react'
import { useReducedMotion } from 'framer-motion'
import { business } from '../config/business'
import { useLanguage } from '../i18n/useLanguage'
import { formatPickupDate, localNow, normalizePhone, whatsappUrl } from '../cart/order'
import type { Lang } from '../i18n/language'

const TOPPING_IDS = [
  'almonds', 'oreo', 'peanuts', 'coconut', 'sprinkles', 'chocolateChips',
  'mms', 'brownies', 'cookies', 'snickers', 'twix',
] as const
type ToppingId = (typeof TOPPING_IDS)[number]
const MAX_TOPPINGS = 6

interface Values {
  name: string
  phone: string
  date: string
  place: string
  guests: string
  theme: string
  notes: string
  toppings: ToppingId[]
}

type Translations = ReturnType<typeof useLanguage>['t']

const emptyValues: Values = { name: '', phone: '', date: '', place: '', guests: '', theme: '', notes: '', toppings: [] }

function buildRequestMessage(v: Values, lang: Lang, t: Translations): string {
  const m = t.donutBar.msg
  const toppings = v.toppings.map((id) => t.donutBar.toppings[id]).join(', ')
  const lines = [
    m.greeting,
    '',
    `${m.name}: ${v.name.trim()}`,
    `${m.phone}: ${normalizePhone(v.phone) ?? v.phone.trim()}`,
    `${m.date}: ${formatPickupDate(lang, v.date)}`,
    `${m.place}: ${v.place.trim()}`,
    `${m.guests}: ${v.guests.trim()}`,
    `${m.theme}: ${v.theme.trim()}`,
    `${m.toppings}: ${toppings}`,
  ]
  if (v.notes.trim()) lines.push(`${m.notes}: ${v.notes.trim()}`)
  lines.push('', m.footer)
  return lines.join('\n')
}

export default function DonutBar() {
  const { t, lang } = useLanguage()
  const reduce = useReducedMotion()
  const [values, setValues] = useState<Values>(emptyValues)
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({})
  const minDate = localNow().date
  const canSend = business.whatsappEnabled

  function set<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((prev) => ({ ...prev, [key]: value }))
  }

  function toggleTopping(id: ToppingId) {
    setValues((prev) => {
      if (prev.toppings.includes(id)) return { ...prev, toppings: prev.toppings.filter((x) => x !== id) }
      if (prev.toppings.length >= MAX_TOPPINGS) return prev
      return { ...prev, toppings: [...prev.toppings, id] }
    })
  }

  function validate(): Partial<Record<keyof Values, string>> {
    const e: Partial<Record<keyof Values, string>> = {}
    if (!values.name.trim()) e.name = t.donutBar.errors.required
    if (!normalizePhone(values.phone)) e.phone = t.donutBar.errors.phone
    if (!values.date) e.date = t.donutBar.errors.required
    else if (values.date < minDate) e.date = t.donutBar.errors.date
    if (!values.place.trim()) e.place = t.donutBar.errors.required
    if (!values.guests.trim()) e.guests = t.donutBar.errors.required
    if (!values.theme.trim()) e.theme = t.donutBar.errors.required
    if (values.toppings.length !== MAX_TOPPINGS) e.toppings = t.donutBar.errors.toppings
    return e
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0 || !canSend) return
    window.open(whatsappUrl(buildRequestMessage(values, lang, t)), '_blank', 'noopener,noreferrer')
  }

  const field =
    'mt-2 w-full rounded-xl border border-chocolate/20 bg-white px-4 py-3 text-chocolate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-supreme'
  const label = 'text-sm font-semibold text-chocolate'
  const err = 'mt-1 text-sm text-supreme'

  return (
    <section id="donut-bar" aria-labelledby="donut-bar-titulo" className="bg-cream py-24 text-chocolate">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 md:grid-cols-2 md:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-supreme">{t.donutBar.eyebrow}</p>
            <h2 id="donut-bar-titulo" className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
              {t.donutBar.title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-chocolate/80">{t.donutBar.body}</p>

            <h3 className="mt-8 font-semibold">{t.donutBar.includesTitle}</h3>
            <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-chocolate/80">
              {t.donutBar.includes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>

            <img
              src="/images/products/donut-bar.jpg"
              alt={t.donutBar.title}
              loading="lazy"
              className="mt-8 aspect-[4/3] w-full rounded-3xl object-cover"
            />
          </div>

          <form onSubmit={onSubmit} noValidate className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-chocolate/5 sm:p-8">
            <fieldset>
              <legend className="font-serif text-xl font-bold">{t.donutBar.toppingsTitle}</legend>
              <p className="mt-1 text-sm text-chocolate/70">
                {t.donutBar.toppingsCount}: {values.toppings.length}/{MAX_TOPPINGS}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {TOPPING_IDS.map((id) => {
                  const checked = values.toppings.includes(id)
                  const full = !checked && values.toppings.length >= MAX_TOPPINGS
                  return (
                    <label
                      key={id}
                      className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm transition-colors focus-within:ring-2 focus-within:ring-supreme ${
                        checked ? 'border-supreme bg-supreme/10' : 'border-chocolate/15'
                      } ${full ? 'opacity-50' : ''}`}
                    >
                      <input
                        type="checkbox"
                        className="h-4 w-4 accent-supreme"
                        checked={checked}
                        disabled={full}
                        onChange={() => toggleTopping(id)}
                      />
                      {t.donutBar.toppings[id]}
                    </label>
                  )
                })}
              </div>
              {errors.toppings && <p className={err}>{errors.toppings}</p>}
            </fieldset>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="db-name" className={label}>{t.donutBar.name}</label>
                <input id="db-name" className={field} value={values.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!errors.name} />
                {errors.name && <p className={err}>{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="db-phone" className={label}>{t.donutBar.phone}</label>
                <input id="db-phone" type="tel" className={field} value={values.phone} onChange={(e) => set('phone', e.target.value)} aria-invalid={!!errors.phone} />
                {errors.phone && <p className={err}>{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="db-date" className={label}>{t.donutBar.date}</label>
                <input id="db-date" type="date" min={minDate} className={field} value={values.date} onChange={(e) => set('date', e.target.value)} aria-invalid={!!errors.date} />
                {errors.date && <p className={err}>{errors.date}</p>}
              </div>
              <div>
                <label htmlFor="db-guests" className={label}>{t.donutBar.guests}</label>
                <input id="db-guests" className={field} value={values.guests} onChange={(e) => set('guests', e.target.value)} aria-invalid={!!errors.guests} />
                {errors.guests && <p className={err}>{errors.guests}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="db-place" className={label}>{t.donutBar.place}</label>
                <input id="db-place" className={field} value={values.place} onChange={(e) => set('place', e.target.value)} aria-invalid={!!errors.place} />
                {errors.place && <p className={err}>{errors.place}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="db-theme" className={label}>{t.donutBar.theme}</label>
                <input id="db-theme" className={field} value={values.theme} onChange={(e) => set('theme', e.target.value)} aria-invalid={!!errors.theme} />
                {errors.theme && <p className={err}>{errors.theme}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="db-notes" className={label}>{t.donutBar.notes}</label>
                <textarea id="db-notes" rows={3} className={field} value={values.notes} onChange={(e) => set('notes', e.target.value)} />
              </div>
            </div>

            <button
              type="submit"
              disabled={!canSend}
              className={`mt-8 w-full rounded-full px-6 py-3.5 text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-supreme ${
                canSend ? 'bg-supreme hover:bg-supreme-dark' : 'cursor-not-allowed bg-chocolate/30'
              } ${reduce ? '' : 'active:scale-[0.99]'}`}
            >
              {t.donutBar.submit}
            </button>
            <p className="mt-3 text-xs text-chocolate/70">{t.donutBar.disclaimer}</p>
          </form>
        </div>
      </div>
    </section>
  )
}
