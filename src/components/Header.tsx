import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/useLanguage'
import { scrollToHref, scrollToSection } from '../lib/scrollTo'
import LanguageSwitch from './LanguageSwitch'

const hrefs = ['#inicio', '#menu', '#galeria', '#ubicaciones', '#donut-bar', '#nosotros', '#contacto'] as const

export default function Header() {
  const { t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()

  const links = [
    { href: hrefs[0], label: t.nav.home },
    { href: hrefs[1], label: t.nav.menu },
    { href: hrefs[2], label: t.nav.gallery },
    { href: hrefs[3], label: t.nav.locations },
    { href: hrefs[4], label: t.nav.donutBar },
    { href: hrefs[5], label: t.nav.about },
    { href: hrefs[6], label: t.nav.contact },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Over the photographic hero (top of page, menu closed) the header uses light text on a dark fade.
  const overHero = !scrolled && !open
  const ink = overHero ? 'text-white' : 'text-chocolate'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'bg-cream/95 shadow-sm backdrop-blur' : 'bg-gradient-to-b from-chocolate/70 to-transparent'
      }`}
    >
      <nav aria-label={t.nav.main} className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <a href="#inicio" onClick={(e) => scrollToSection(e, '#inicio')} className="flex items-center gap-3" aria-label={t.nav.brandAria}>
          <img src="/images/logo.jpg" alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover ring-2 ring-white" />
          <span className={`font-serif text-lg font-semibold transition-colors duration-300 ${ink}`}>Supreme Donuts</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={(e) => scrollToSection(e, l.href)} className={`group relative text-sm font-medium transition-colors duration-300 ${ink}`}>
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-supreme transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
          <LanguageSwitch tone={overHero ? 'light' : 'dark'} />
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? t.nav.close : t.nav.open}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/20 md:hidden ${ink}`}
        >
          {open ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movil"
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: reduce ? 0 : 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-chocolate/10 bg-cream md:hidden"
          >
            <ul className="flex flex-col px-5 py-4">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      // Close first, then scroll once the collapse animation has finished;
                      // scrolling while the menu is collapsing was cancelled on mobile.
                      e.preventDefault()
                      setOpen(false)
                      window.setTimeout(() => scrollToHref(l.href), reduce ? 0 : 280)
                    }}
                    className="block py-3 font-serif text-xl text-chocolate"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="border-t border-chocolate/10 px-5 py-4">
              <LanguageSwitch tone="dark" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
