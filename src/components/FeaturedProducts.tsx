import { motion, useReducedMotion } from 'framer-motion'
import { priceLabel, productAlt, products } from '../data/products'
import { useLanguage } from '../i18n/useLanguage'

const EASE = [0.22, 1, 0.36, 1] as const

export default function FeaturedProducts() {
  const { lang, t } = useLanguage()
  const reduce = useReducedMotion()
  const featured = products.filter((p) => p.featured)

  return (
    <section id="destacados" aria-labelledby="destacados-titulo" className="relative mx-auto max-w-6xl px-5 pt-28 pb-24">
      <motion.header
        initial={reduce ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.9, ease: EASE }}
        className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
      >
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-supreme">{t.featured.eyebrow}</p>
          <h2 id="destacados-titulo" className="mt-4 font-serif text-4xl leading-tight font-bold sm:text-5xl">
            {t.featured.titleA}
            <span className="block italic text-supreme">{t.featured.titleB}</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-chocolate/70">{t.featured.intro}</p>
      </motion.header>

      <ul aria-label={t.featured.label} className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-12">
        {featured.map((p, i) => {
          // Editorial rhythm: first card large, the rest in a staggered two-column rhythm on desktop.
          const span = i === 0 ? 'lg:col-span-7' : i === 1 ? 'lg:col-span-5 lg:mt-24' : 'lg:col-span-4'
          return (
            <motion.li
              key={p.id}
              className={`group relative ${span}`}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: EASE }}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-cream shadow-[0_30px_60px_-30px_rgba(74,36,28,0.5)]">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={productAlt(p, lang)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-white to-cream" aria-hidden />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate/70 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" aria-hidden />
              </div>

              <div className="mt-6 flex items-start justify-between gap-4 px-1">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-supreme">{t.categories[p.category]}</p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold transition-colors duration-300 group-hover:text-supreme">
                    {p.name}
                  </h3>
                </div>
                <p className="mt-1 whitespace-nowrap text-sm font-medium text-chocolate/65">{priceLabel(p, t)}</p>
              </div>
            </motion.li>
          )
        })}
      </ul>
    </section>
  )
}
