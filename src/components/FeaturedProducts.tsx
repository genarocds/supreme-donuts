import { motion, useReducedMotion } from 'framer-motion'
import { categoryLabels, products } from '../data/products'

export default function FeaturedProducts() {
  const reduce = useReducedMotion()
  const featured = products.filter((p) => p.featured)

  return (
    <section id="destacados" aria-labelledby="destacados-titulo" className="mx-auto max-w-6xl px-5 py-24">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12 max-w-2xl"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-supreme">Favoritos</p>
        <h2 id="destacados-titulo" className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
          Productos destacados
        </h2>
        <p className="mt-4 text-chocolate/75">
          Estos son los productos destacados de la vitrina. Los precios se confirmarán con el dueño antes de publicarlos.
        </p>
        <p className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-xs font-medium text-chocolate/70 ring-1 ring-chocolate/10">
          Contenido de demostración: descripciones y precios pendientes
        </p>
      </motion.div>

      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((p, i) => (
          <motion.li
            key={p.id}
            initial={reduce ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduce ? undefined : { y: -6 }}
            className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-chocolate/5 transition-shadow duration-300 hover:shadow-xl"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-cream">
              {p.image ? (
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center font-serif text-xl text-chocolate/40" aria-hidden>
                  Foto pendiente
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-supreme">{categoryLabels[p.category]}</p>
              <h3 className="mt-1 font-serif text-xl font-semibold">{p.name}</h3>
              <p className="mt-2 flex-1 text-sm text-chocolate/70">{p.description}</p>
              <p className="mt-4 text-sm font-medium text-chocolate/60">
                {p.priceText ?? (p.price === null ? 'Precio pendiente' : `$${p.price.toFixed(2)}`)}
              </p>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
