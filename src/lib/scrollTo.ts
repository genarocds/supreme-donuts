import type { MouseEvent } from 'react'

/** Smoothly scrolls to the element whose id matches an in-page "#id" href. */
export function scrollToHref(href: string) {
  if (!href.startsWith('#')) return
  const target = document.getElementById(href.slice(1))
  if (!target) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

/** Click handler for in-page links: prevents the hash jump and scrolls smoothly. */
export function scrollToSection(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href.startsWith('#')) return
  if (!document.getElementById(href.slice(1))) return
  event.preventDefault()
  scrollToHref(href)
}
