import { motion, useReducedMotion } from 'framer-motion'
import { categoryLabels, products } from '../data/products'

const EASE = [0.22, 1, 0.36, 1] as const

export default function FeaturedProducts() {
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
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-supreme">La selección de la casa</p>
          <h2 id="destacados-titulo" className="mt-4 font-serif text-4xl leading-tight font-bold sm:text-5xl">
            Favoritos que
            <span className="block italic text-supreme">siempre vuelven</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-chocolate/70">
          Una pequeña muestra de lo que sale de nuestra cocina cada día. Precios y disponibilidad en el menú.
        </p>
      </motion.header>

      <ul className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-12">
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
                    alt={p.imageAlt ?? p.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                  />
                ) : (
                  // No confirmed photo yet: neutral card, never a stand-in product image.
                  <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-white to-cream px-6 text-center">
                    <span className="font-serif text-2xl font-semibold text-chocolate/80">{p.name}</span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-chocolate/50">Foto pendiente</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate/70 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" aria-hidden />
              </div>

              <div className="mt-6 flex items-start justify-between gap-4 px-1">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-supreme">{categoryLabels[p.category]}</p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold transition-colors duration-300 group-hover:text-supreme">
                    {p.name}
                  </h3>
                </div>
                <p className="mt-1 whitespace-nowrap text-sm font-medium text-chocolate/65">
                  {p.priceText ?? (p.price === null ? 'Precio pendiente' : `$${p.price.toFixed(2)}`)}
                </p>
              </div>
            </motion.li>
          )
        })}
      </ul>
    </section>
  )
}
