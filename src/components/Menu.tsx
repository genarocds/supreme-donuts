import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { useCart } from '../cart/useCart'
import { getQty, isOrderable, MAX_QTY } from '../cart/model'
import { Minus, Plus } from 'lucide-react'
import { type Category, priceLabel, productAlt, products } from '../data/products'
import { useLanguage } from '../i18n/useLanguage'

const ALL = 'todos' as const
type Filter = typeof ALL | Category

const categoryOrder: Category[] = ['classic', 'specialty', 'chocolate', 'filled', 'cinnamon', 'bolidonas', 'coffee', 'cold', 'desserts']

export default function Menu() {
  const { lang, t } = useLanguage()
  const { state, setQty } = useCart()
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState<Filter>(ALL)

  const categories = useMemo(() => categoryOrder.filter((c) => products.some((p) => p.category === c)), [])
  const visible = useMemo(() => products.filter((p) => filter === ALL || p.category === filter), [filter])

  const tabs: { key: Filter; label: string }[] = [{ key: ALL, label: t.menu.all }, ...categories.map((c) => ({ key: c, label: t.categories[c] }))]

  return (
    <section id="menu" aria-labelledby="menu-titulo" className="mx-auto max-w-6xl px-5 py-24">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-supreme">{t.menu.eyebrow}</p>
        <h2 id="menu-titulo" className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
          {t.menu.title}
        </h2>
        <p className="mt-4 inline-block rounded-full bg-white px-3 py-1 text-xs font-medium text-chocolate/70 ring-1 ring-chocolate/10">
          {t.menu.note}
        </p>
      </div>

      <div role="group" aria-label={t.menu.filter} className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none]">
        {tabs.map((tab) => {
          const active = filter === tab.key
          return (
            <button
              key={tab.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(tab.key)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                active ? 'bg-chocolate text-white' : 'bg-white text-chocolate ring-1 ring-chocolate/15 hover:ring-supreme'
              }`}
            >
              {tab.label}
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
                  <img src={p.image} alt={productAlt(p, lang)} loading="lazy" className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-white to-cream" aria-hidden />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-supreme">{t.categories[p.category]}</p>
                <h3 className="font-serif text-lg font-semibold leading-snug">{p.name}</h3>
                <p className="mt-2 text-sm font-medium text-chocolate/60">
                  {priceLabel(p, t)}
                  {!p.available && <span className="ml-2 text-supreme">· {t.menu.unavailable}</span>}
                </p>
                {isOrderable(p) && (
                  <div className="mt-3 flex items-center gap-2">
                    {getQty(state, p.id) === 0 ? (
                      <button
                        type="button"
                        onClick={() => setQty(p.id, 1)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-chocolate px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-supreme"
                      >
                        <Plus size={14} aria-hidden /> {t.cart.add}
                        <span className="sr-only"> {p.name}</span>
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          aria-label={`${t.cart.decrease} ${p.name}`}
                          onClick={() => setQty(p.id, getQty(state, p.id) - 1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full ring-1 ring-chocolate/20 hover:ring-supreme"
                        >
                          <Minus size={14} aria-hidden />
                        </button>
                        <span className="w-6 text-center text-sm font-semibold" aria-live="polite">{getQty(state, p.id)}</span>
                        <button
                          type="button"
                          aria-label={`${t.cart.increase} ${p.name}`}
                          disabled={getQty(state, p.id) >= MAX_QTY}
                          onClick={() => setQty(p.id, getQty(state, p.id) + 1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full ring-1 ring-chocolate/20 hover:ring-supreme disabled:opacity-40"
                        >
                          <Plus size={14} aria-hidden />
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  )
}
