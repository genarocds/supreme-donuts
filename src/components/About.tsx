import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../i18n/useLanguage'

export default function About() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  return (
    <section id="nosotros" aria-labelledby="nosotros-titulo" className="bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 lg:grid-cols-2">
        <motion.div
          initial={reduce ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-3xl shadow-xl"
        >
          <img src="/images/display-case.jpg" alt={t.about.imageAlt} loading="lazy" className="h-full w-full object-cover" />
        </motion.div>
        <motion.div
          initial={reduce ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-supreme">{t.about.eyebrow}</p>
          <h2 id="nosotros-titulo" className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
            {t.about.title}
          </h2>
          <p className="mt-6 leading-relaxed text-chocolate/80">{t.about.body}</p>
        </motion.div>
      </div>
    </section>
  )
}
