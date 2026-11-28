import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { scrollToSection } from '../lib/scrollTo'

const headlineLine1 = ['Freshly', 'Made.']
const headlineLine2 = ['Beautifully', 'Delicious.']
const EASE = [0.22, 1, 0.36, 1] as const

/** Decorative donut rings and sugar sprinkles that drift slowly in the background. */
const floaters = [
  { kind: 'ring', top: '14%', left: '6%', size: 84, duration: 9, delay: 1.6, drift: 14 },
  { kind: 'sprinkle', top: '22%', left: '46%', size: 14, duration: 7, delay: 1.9, drift: 10 },
  { kind: 'ring', top: '70%', left: '82%', size: 64, duration: 10, delay: 2.1, drift: 12 },
  { kind: 'sprinkle', top: '60%', left: '62%', size: 12, duration: 8, delay: 2.3, drift: 9 },
  { kind: 'sprinkle', top: '34%', left: '90%', size: 10, duration: 6.5, delay: 2.5, drift: 8 },
  { kind: 'ring', top: '82%', left: '18%', size: 48, duration: 8.5, delay: 2.4, drift: 10 },
] as const

function Ring({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
      <circle cx="50" cy="50" r="38" fill="none" stroke="#FFF7ED" strokeOpacity="0.5" strokeWidth="14" />
      <circle cx="50" cy="50" r="38" fill="none" stroke="#C81019" strokeOpacity="0.35" strokeWidth="2" />
    </svg>
  )
}

function Sprinkle({ size }: { size: number }) {
  return (
    <span
      aria-hidden
      className="block rounded-full bg-cream/60"
      style={{ width: size * 0.35, height: size, transform: 'rotate(35deg)' }}
    />
  )
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0px', reduce ? '0px' : '-60px'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.2])

  const up = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  })

  return (
    <section id="inicio" ref={ref} className="relative min-h-[100svh] overflow-hidden bg-chocolate text-white">
      {/* Photograph with slow cinematic zoom and scroll parallax */}
      <motion.div style={{ y: imageY }} className="absolute inset-0">
        <motion.img
          src="/images/hero-cinnamon-rolls.jpg"
          alt="Rollos de canela glaseados recién horneados de Supreme Donuts"
          className="h-full w-full object-cover will-change-transform"
          fetchPriority="high"
          initial={reduce ? false : { scale: 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 7, ease: [0.16, 1, 0.3, 1] }}
        />
      </motion.div>

      {/* Dark-to-image opening curtain */}
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-chocolate"
        initial={reduce ? false : { opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.4, delay: 0.1, ease: 'easeOut' }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-chocolate/92 via-chocolate/60 to-chocolate/15" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream to-transparent" aria-hidden />

      {/* Floating decorative donuts and sprinkles */}
      {!reduce &&
        floaters.map((f, i) => (
          <motion.div
            key={i}
            aria-hidden
            className="pointer-events-none absolute hidden opacity-70 sm:block"
            style={{ top: f.top, left: f.left }}
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: [0, 0.7, 0.7], y: [0, -f.drift, 0] }}
            transition={{
              opacity: { duration: 2, delay: f.delay },
              y: { duration: f.duration, repeat: Infinity, ease: 'easeInOut', delay: f.delay },
            }}
          >
            {f.kind === 'ring' ? <Ring size={f.size} /> : <Sprinkle size={f.size} />}
          </motion.div>
        ))}

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-5 pt-28 pb-28"
      >
        {/* Logo medallion entrance */}
        <motion.img
          src="/images/logo.jpg"
          alt=""
          width={96}
          height={96}
          className="mb-6 h-20 w-20 rounded-full object-cover shadow-xl ring-2 ring-white/80 sm:h-24 sm:w-24"
          initial={reduce ? false : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.35, ease: EASE }}
        />

        <motion.p {...up(0.5)} className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-cream/85 sm:text-sm">
          Moca · Quebradillas, Puerto Rico
        </motion.p>

        <h1 className="max-w-3xl font-serif text-[2.9rem] leading-[1.02] font-bold sm:text-6xl lg:text-7xl">
          <span className="block">
            {headlineLine1.map((w, i) => (
              <motion.span
                key={w}
                className="mr-[0.25em] inline-block"
                initial={reduce ? false : { opacity: 0, y: '0.6em', filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, delay: 0.6 + i * 0.12, ease: EASE }}
              >
                {w}
              </motion.span>
            ))}
          </span>
          <span className="block italic text-cream">
            {headlineLine2.map((w, i) => (
              <motion.span
                key={w}
                className="mr-[0.25em] inline-block"
                initial={reduce ? false : { opacity: 0, y: '0.6em', filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, delay: 0.95 + i * 0.12, ease: EASE }}
              >
                {w}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p {...up(1.5)} className="mt-6 max-w-xl text-base leading-relaxed text-cream/90 sm:text-lg">
          Donas y repostería recién hechas, con sabores para cada antojo.
        </motion.p>

        <div className="mt-10 flex flex-wrap gap-4">
          <motion.a
            {...up(1.75)}
            href="#menu"
            onClick={(e) => scrollToSection(e, '#menu')}
            className="inline-flex items-center rounded-full bg-supreme px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-supreme-dark active:translate-y-0"
          >
            Explorar menú
          </motion.a>
          <motion.a
            {...up(1.9)}
            href="#ubicaciones"
            onClick={(e) => scrollToSection(e, '#ubicaciones')}
            className="inline-flex items-center rounded-full border border-white/70 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-[2px] transition-colors duration-300 hover:bg-white hover:text-chocolate"
          >
            Encuéntranos
          </motion.a>
        </div>
      </motion.div>

      {/* Scroll-down indicator */}
      <motion.a
        href="#destacados"
        onClick={(e) => scrollToSection(e, '#destacados')}
        aria-label="Desplazarse a los productos destacados"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.4 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-cream/80 hover:text-white"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Desliza</span>
        <span className="relative block h-12 w-px overflow-hidden bg-white/25">
          {!reduce && (
            <motion.span
              className="absolute inset-x-0 top-0 block h-4 bg-white"
              animate={{ y: ['-100%', '300%'] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </span>
      </motion.a>
    </section>
  )
}
