import type { Lang } from './language'

/** Formats a 24-hour time such as [8, 0] as "8:00 a. m." (Spanish) or "8:00 AM" (English). */
export function formatTime(lang: Lang, [hour, minute]: readonly [number, number]): string {
  const date = new Date(2000, 0, 1, hour, minute)
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-PR' : 'en-US', { hour: 'numeric', minute: '2-digit' }).format(date)
}

/** Formats an opening range such as ["08:00", "20:00"] for the given language. */
export function formatRange(lang: Lang, [open, close]: readonly [readonly [number, number], readonly [number, number]]): string {
  return `${formatTime(lang, open)} – ${formatTime(lang, close)}`
}
