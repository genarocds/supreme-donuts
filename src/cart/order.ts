import { business } from '../config/business'
import { formatTime } from '../i18n/format'
import { dictionaries, type Lang } from '../i18n/language'
import { formatUsd, resolvedLines, subtotalCents, type CartState, type LocationId, unitCents } from './model'

export interface CustomerDetails {
  name: string
  phone: string
  date: string
  time: string
  notes: string
}

export type DetailField = keyof CustomerDetails
export type FieldError = 'required' | 'phone' | 'date' | 'pastTime'

export const emptyDetails: CustomerDetails = { name: '', phone: '', date: '', time: '', notes: '' }

/** Formatting characters allowed in a phone number. Anything else (letters, "+", extra symbols) is invalid. */
const PHONE_FORMATTING = /[\s\-().]/g

/** Exactly 10 digits once formatting characters are removed. */
export function normalizePhone(raw: string): string | null {
  const stripped = raw.replace(PHONE_FORMATTING, '')
  return /^\d{10}$/.test(stripped) ? stripped : null
}

/** Local date and time as "YYYY-MM-DD" and "HH:MM", used to reject past pickups. */
export function localNow(now: Date = new Date()): { date: string; time: string } {
  const pad = (n: number) => String(n).padStart(2, '0')
  return {
    date: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`,
    time: `${pad(now.getHours())}:${pad(now.getMinutes())}`,
  }
}

export function validateDetails(d: CustomerDetails, now = localNow()): Partial<Record<DetailField, FieldError>> {
  const errors: Partial<Record<DetailField, FieldError>> = {}
  if (!d.name.trim()) errors.name = 'required'
  if (!d.phone.trim()) errors.phone = 'required'
  else if (normalizePhone(d.phone) === null) errors.phone = 'phone'
  if (!d.date) errors.date = 'required'
  else if (d.date < now.date) errors.date = 'date'
  if (!d.time) errors.time = 'required'
  else if (d.date === now.date && d.time < now.time) errors.time = 'pastTime'
  return errors
}

export function locationName(id: LocationId): string {
  return business.locations.find((l) => l.id === id)?.name ?? id
}

/** "2027-01-15" in the visitor's language, e.g. "15 de enero de 2027" or "January 15, 2027". */
export function formatPickupDate(lang: Lang, iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-PR' : 'en-US', { dateStyle: 'long' }).format(new Date(y, m - 1, d))
}

/** Order message in the visitor's language. It is only a draft: the store must confirm the order. */
export function buildOrderMessage(state: CartState, d: CustomerDetails, lang: Lang): string {
  const m = dictionaries[lang].cart.msg
  const lines = resolvedLines(state)
  const [h, min] = d.time.split(':').map(Number)
  const rows = lines.map((l) => {
    const unit = formatUsd(unitCents(l.product))
    return `- ${l.qty} × ${l.product.name} (${unit} ${m.each}) = ${formatUsd(unitCents(l.product) * l.qty)}`
  })
  const parts = [
    m.greeting,
    '',
    `${m.store}: ${state.location ? locationName(state.location) : '—'}`,
    `${m.name}: ${d.name.trim()}`,
    `${m.phone}: ${d.phone.trim()}`,
    `${m.pickupDate}: ${formatPickupDate(lang, d.date)}`,
    `${m.pickupTime}: ${Number.isFinite(h) && Number.isFinite(min) ? formatTime(lang, [h, min]) : d.time}`,
    '',
    `${m.products}:`,
    ...rows,
    '',
    `${m.subtotal}: ${formatUsd(subtotalCents(state))}`,
  ]
  if (d.notes.trim()) parts.push('', `${m.instructions}: ${d.notes.trim()}`)
  parts.push('', m.disclaimer)
  return parts.join('\n')
}

/** wa.me link for the store's number. Only used when WhatsApp ordering is switched on. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`
}
