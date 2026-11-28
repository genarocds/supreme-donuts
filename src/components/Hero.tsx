import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { scrollToSection } from '../lib/scrollTo'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '12%'])

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section id="inicio" ref={ref} className="relative min-h-[92vh] overflow-hidden bg-chocolate text-white">
      <motion.div style={{ y: imageY }} className="absolute inset-0">
        <img
          src="/images/hero-cinnamon-rolls.jpg"
          alt="Rollos de canela glaseados recién horneados de Supreme Donuts"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-chocolate/90 via-chocolate/60 to-chocolate/10" aria-hidden />

      <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-center px-5 pt-24 pb-16">
        <motion.p {...fade(0.1)} className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cream/90">
          Moca · Camuy, Puerto Rico
        </motion.p>
        <motion.h1 {...fade(0.2)} className="max-w-2xl font-serif text-5xl leading-[1.05] font-bold sm:text-6xl lg:text-7xl">
          Freshly Made.
          <span className="block italic text-cream">Beautifully Delicious.</span>
        </motion.h1>
        <motion.p {...fade(0.35)} className="mt-6 max-w-xl text-lg leading-relaxed text-cream/90">
          Donas y repostería recién hechas, con sabores para cada antojo.
        </motion.p>
        <motion.div {...fade(0.5)} className="mt-10 flex flex-wrap gap-4">
          <a
            href="#menu"
            onClick={(e) => scrollToSection(e, '#menu')}
            className="inline-flex items-center rounded-full bg-supreme px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-supreme-dark active:translate-y-0"
          >
            Explorar menú
          </a>
          <a
            href="#contacto"
            onClick={(e) => scrollToSection(e, '#contacto')}
            className="inline-flex items-center rounded-full border border-white/70 px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-chocolate"
          >
            Encuéntranos
          </a>
        </motion.div>
      </div>
    </section>
  )
}
