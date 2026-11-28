import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { type Category, categoryLabels, products } from '../data/products'

const ALL = 'todos' as const
type Filter = typeof ALL | Category

export default function Menu() {
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState<Filter>(ALL)

  const categories = useMemo(
    () => (Object.keys(categoryLabels) as Category[]).filter((c) => products.some((p) => p.category === c)),
    [],
  )
  const visible = useMemo(
    () => products.filter((p) => filter === ALL || p.category === filter),
    [filter],
  )

  const tabs: { key: Filter; label: string }[] = [{ key: ALL, label: 'Todos' }, ...categories.map((c) => ({ key: c, label: categoryLabels[c] }))]

  return (
    <section id="menu" aria-labelledby="menu-titulo" className="mx-auto max-w-6xl px-5 py-24">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-supreme">Nuestro menú</p>
        <h2 id="menu-titulo" className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
          Elige tu antojo
        </h2>
        <p className="mt-4 inline-block rounded-full bg-white px-3 py-1 text-xs font-medium text-chocolate/70 ring-1 ring-chocolate/10">
          Precios del tablero del local, confirmados por el dueño. Descripciones pendientes
        </p>
      </div>

      <div role="group" aria-label="Filtrar por categoría" className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none]">
        {tabs.map((t) => {
          const active = filter === t.key
          return (
            <button
              key={t.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(t.key)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                active ? 'bg-chocolate text-white' : 'bg-white text-chocolate ring-1 ring-chocolate/15 hover:ring-supreme'
              }`}
            >
              {t.label}
            </button>
          )
        })}
      </div>

      <motion.ul layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.li
              key={p.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-chocolate/5 transition-shadow duration-300 hover:shadow-md"
            >
              <div className="h-24 w-24 flex-none overflow-hidden rounded-xl bg-cream">
                {p.image ? (
                  <img src={p.image} alt={p.imageAlt ?? p.name} loading="lazy" className="h-full w-full object-cover" />
                ) : (
                  <span className="flex h-full items-center justify-center px-1 text-center text-[11px] text-chocolate/45" aria-hidden>
                    Foto pendiente
                  </span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-supreme">{categoryLabels[p.category]}</p>
                <h3 className="font-serif text-lg font-semibold leading-snug">{p.name}</h3>
                <p className="mt-1 text-sm text-chocolate/70">{p.description}</p>
                <p className="mt-2 text-sm font-medium text-chocolate/60">
                  {p.priceText ?? (p.price === null ? 'Precio pendiente' : `$${p.price.toFixed(2)}`)}
                  {!p.available && <span className="ml-2 text-supreme">· No disponible</span>}
                </p>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  )
}
