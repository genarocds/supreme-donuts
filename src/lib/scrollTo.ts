import type { MouseEvent } from 'react'

/**
 * Smooth-scrolls to an on-page section by id. Works inside sandboxed frames
 * where plain hash links may not move the page.
 */
export function scrollToSection(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href.startsWith('#')) return
  const id = href.slice(1)
  const target = document.getElementById(id)
  if (!target) return
  event.preventDefault()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  if (window.history && window.location.protocol !== 'blob:') {
    try {
      window.history.replaceState(null, '', href)
    } catch {
      /* ignore: some hosts block history changes */
    }
  }
}
