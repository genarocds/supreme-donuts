import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { scrollToHref, scrollToSection } from '../lib/scrollTo'

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#menu', label: 'Menú' },
  { href: '#galeria', label: 'Galería' },
  { href: '#ubicaciones', label: 'Ubicaciones' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  // Over the photographic hero (top of page, menu closed) the header uses light text on a dark fade.
  const overHero = !scrolled && !open
  const ink = overHero ? 'text-white' : 'text-chocolate'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'bg-cream/95 shadow-sm backdrop-blur' : 'bg-gradient-to-b from-chocolate/70 to-transparent'
      }`}
    >
      <nav aria-label="Principal" className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <a href="#inicio" onClick={(e) => scrollToSection(e, '#inicio')} className="flex items-center gap-3" aria-label="Supreme Donuts, inicio">
          <img src="/images/logo.jpg" alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover ring-2 ring-white" />
          <span className={`font-serif text-lg font-semibold transition-colors duration-300 ${ink}`}>Supreme Donuts</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={(e) => scrollToSection(e, l.href)} className={`group relative text-sm font-medium transition-colors duration-300 ${ink}`}>
                {l.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-supreme transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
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
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
