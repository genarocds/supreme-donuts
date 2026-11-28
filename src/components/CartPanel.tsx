import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { business } from '../config/business'
import { useCart } from '../cart/useCart'
import { formatUsd, itemCount, resolvedLines, subtotalCents, MAX_QTY, unitCents, type LocationId } from '../cart/model'
import { buildOrderMessage, emptyDetails, localNow, validateDetails, whatsappUrl, type CustomerDetails, type DetailField } from '../cart/order'
import { useLanguage } from '../i18n/useLanguage'
import LanguageSwitch from './LanguageSwitch'

export default function CartPanel() {
  const { lang, t } = useLanguage()
  const { state, setQty, setLocation, clear } = useCart()
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [details, setDetails] = useState<CustomerDetails>(emptyDetails)
  const [attempted, setAttempted] = useState(false)
  const [reviewing, setReviewing] = useState(false)
  const [copyState, setCopyState] = useState<'idle' | 'ok' | 'fail'>('idle')
  const dialogTitleRef = useRef<HTMLHeadingElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)
  const idBase = useId()

  const lines = resolvedLines(state)
  const count = itemCount(state)
  const subtotal = subtotalCents(state)
  const now = localNow()
  const errors = validateDetails(details, now)
  const hasErrors = Object.keys(errors).length > 0
  const message = buildOrderMessage(state, details, lang)

  // Focus management: move into the dialog on open, keep Tab inside it, Escape closes,
  // and return focus to the button that opened it.
  useEffect(() => {
    if (open) {
      wasOpen.current = true
      dialogTitleRef.current?.focus()
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setOpen(false)
        if (e.key !== 'Tab' || !dialogRef.current) return
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>('button, input, textarea, select, a[href], [tabindex]:not([tabindex="-1"])'),
        ).filter((el) => !el.hasAttribute('disabled') && el.getAttribute('aria-disabled') !== 'true' && el.offsetParent !== null)
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
      window.addEventListener('keydown', onKey)
      return () => window.removeEventListener('keydown', onKey)
    }
    if (wasOpen.current) {
      wasOpen.current = false
      openerRef.current?.focus()
    }
  }, [open])

  const setField = (field: DetailField, value: string) => {
    setDetails((d) => ({ ...d, [field]: value }))
    setReviewing(false)
  }

  const review = () => {
    setAttempted(true)
    if (lines.length === 0) return
    if (!state.location) return
    if (hasErrors) return
    setReviewing(true)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopyState('ok')
    } catch {
      setCopyState('fail')
    }
    window.setTimeout(() => setCopyState('idle'), 2500)
  }

  const fieldError = (field: DetailField) => {
    const key = errors[field]
    return attempted && key ? t.cart.errors[key] : null
  }

  const inputClass = 'mt-1 w-full rounded-xl border border-chocolate/20 bg-white px-3 py-2.5 text-sm focus:border-supreme focus:outline-none focus:ring-2 focus:ring-supreme/30'

  return (
    <>
      <button
        ref={openerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${t.cart.openAria}, ${count}`}
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-chocolate px-5 py-3.5 text-sm font-semibold text-white shadow-xl shadow-black/30 transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <ShoppingBag size={18} aria-hidden />
        {t.cart.open}
        <span className="rounded-full bg-supreme px-2 py-0.5 text-xs" aria-hidden>
          {count}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex justify-end bg-chocolate/50"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`${idBase}-title`}
              className="flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
              initial={reduce ? false : { x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { x: 40, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-chocolate/10 px-6 py-4">
                <h2 id={`${idBase}-title`} ref={dialogTitleRef} tabIndex={-1} className="font-serif text-2xl font-bold outline-none">
                  {t.cart.title}
                </h2>
                <div className="flex items-center gap-3">
                  <LanguageSwitch tone="dark" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t.cart.close}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-chocolate/10"
                >
                  <X size={20} aria-hidden />
                </button>
                </div>
              </div>

              <div className="flex-1 space-y-7 overflow-y-auto px-6 py-6">
                {lines.length === 0 ? (
                  <p className="text-sm text-chocolate/70">{t.cart.empty}</p>
                ) : (
                  <ul className="space-y-3">
                    {lines.map((l) => (
                      <li key={l.productId} className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-chocolate/5">
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-serif text-base font-semibold">{l.product.name}</p>
                          <p className="text-xs text-chocolate/60">
                            {formatUsd(unitCents(l.product))} · {formatUsd(unitCents(l.product) * l.qty)}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            aria-label={`${t.cart.decrease} ${l.product.name}`}
                            onClick={() => setQty(l.productId, l.qty - 1)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full ring-1 ring-chocolate/20 hover:ring-supreme"
                          >
                            <Minus size={14} aria-hidden />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold" aria-live="polite">
                            {l.qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`${t.cart.increase} ${l.product.name}`}
                            disabled={l.qty >= MAX_QTY}
                            onClick={() => setQty(l.productId, l.qty + 1)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full ring-1 ring-chocolate/20 hover:ring-supreme disabled:opacity-40"
                          >
                            <Plus size={14} aria-hidden />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => setQty(l.productId, 0)}
                          className="text-xs font-medium text-supreme underline-offset-4 hover:underline"
                        >
                          {t.cart.remove}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex items-baseline justify-between border-t border-chocolate/10 pt-4">
                  <div>
                    <p className="font-semibold">{t.cart.subtotal}</p>
                    <p className="text-xs text-chocolate/60">{t.cart.subtotalNote}</p>
                  </div>
                  <p className="font-serif text-2xl font-bold" aria-live="polite">{formatUsd(subtotal)}</p>
                </div>

                <fieldset>
                  <legend className="font-semibold">{t.cart.store}</legend>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {business.locations.map((loc) => {
                      const active = state.location === loc.id
                      return (
                        <label
                          key={loc.id}
                          className={`cursor-pointer rounded-2xl border px-4 py-3 text-sm transition-colors focus-within:ring-2 focus-within:ring-supreme/50 ${
                            active ? 'border-supreme bg-white font-semibold' : 'border-chocolate/15 bg-white/60'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`${idBase}-store`}
                            value={loc.id}
                            checked={active}
                            onChange={() => setLocation(loc.id as LocationId)}
                            className="sr-only"
                          />
                          {loc.name}
                        </label>
                      )
                    })}
                  </div>
                  {attempted && !state.location && <p className="mt-2 text-xs text-supreme">{t.cart.needStore}</p>}
                </fieldset>

                <section aria-labelledby={`${idBase}-details`} className="space-y-4">
                  <h3 id={`${idBase}-details`} className="font-semibold">{t.cart.details}</h3>
                  <div>
                    <label htmlFor={`${idBase}-name`} className="text-sm font-medium">{t.cart.name}</label>
                    <input id={`${idBase}-name`} className={inputClass} autoComplete="name" value={details.name} onChange={(e) => setField('name', e.target.value)} aria-invalid={!!fieldError('name')} aria-describedby={`${idBase}-name-err`} />
                    {fieldError('name') && <p id={`${idBase}-name-err`} className="mt-1 text-xs text-supreme">{fieldError('name')}</p>}
                  </div>
                  <div>
                    <label htmlFor={`${idBase}-phone`} className="text-sm font-medium">{t.cart.phone}</label>
                    <input id={`${idBase}-phone`} type="tel" className={inputClass} autoComplete="tel" value={details.phone} onChange={(e) => setField('phone', e.target.value)} aria-invalid={!!fieldError('phone')} aria-describedby={`${idBase}-phone-err`} />
                    {fieldError('phone') && <p id={`${idBase}-phone-err`} className="mt-1 text-xs text-supreme">{fieldError('phone')}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor={`${idBase}-date`} className="text-sm font-medium">{t.cart.date}</label>
                      <input id={`${idBase}-date`} type="date" min={now.date} className={inputClass} value={details.date} onChange={(e) => setField('date', e.target.value)} aria-invalid={!!fieldError('date')} aria-describedby={`${idBase}-date-err`} />
                      {fieldError('date') && <p id={`${idBase}-date-err`} className="mt-1 text-xs text-supreme">{fieldError('date')}</p>}
                    </div>
                    <div>
                      <label htmlFor={`${idBase}-time`} className="text-sm font-medium">{t.cart.time}</label>
                      <input id={`${idBase}-time`} type="time" className={inputClass} value={details.time} onChange={(e) => setField('time', e.target.value)} aria-invalid={!!fieldError('time')} aria-describedby={`${idBase}-time-err`} />
                      {fieldError('time') && <p id={`${idBase}-time-err`} className="mt-1 text-xs text-supreme">{fieldError('time')}</p>}
                    </div>
                  </div>
                  <div>
                    <label htmlFor={`${idBase}-notes`} className="text-sm font-medium">{t.cart.notes}</label>
                    <textarea id={`${idBase}-notes`} rows={2} className={inputClass} value={details.notes} onChange={(e) => setField('notes', e.target.value)} />
                  </div>
                  {attempted && hasErrors && <p className="text-xs text-supreme">{t.cart.needDetails}</p>}
                  {attempted && lines.length === 0 && <p className="text-xs text-supreme">{t.cart.needItems}</p>}
                </section>

                {!reviewing ? (
                  <button
                    type="button"
                    onClick={review}
                    disabled={lines.length === 0}
                    className="w-full rounded-full bg-chocolate px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-supreme disabled:opacity-40"
                  >
                    {t.cart.review}
                  </button>
                ) : (
                  <section aria-labelledby={`${idBase}-msg`} className="space-y-4">
                    <h3 id={`${idBase}-msg`} className="font-semibold">{t.cart.messageTitle}</h3>
                    <textarea readOnly rows={9} value={message} className="w-full rounded-xl border border-chocolate/20 bg-white p-3 font-mono text-xs leading-relaxed" />
                    <p className="text-xs text-chocolate/70">{t.cart.notConfirmed}</p>
                    <div className="flex flex-col gap-3">
                      <button type="button" onClick={copy} className="w-full rounded-full border border-chocolate px-6 py-3 text-sm font-semibold text-chocolate hover:bg-chocolate hover:text-white">
                        {copyState === 'ok' ? t.cart.copied : t.cart.copy}
                      </button>
                      {copyState === 'fail' && <p className="text-xs text-supreme">{t.cart.copyFailed}</p>}
                      {business.whatsappEnabled ? (
                        <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="w-full rounded-full bg-supreme px-6 py-3 text-center text-sm font-semibold text-white hover:bg-supreme-dark">
                          {t.cart.whatsapp}
                        </a>
                      ) : (
                        <span aria-disabled="true" className="w-full cursor-not-allowed rounded-full bg-chocolate/15 px-6 py-3 text-center text-sm font-semibold text-chocolate/60">
                          {t.cart.whatsappSoon}
                        </span>
                      )}
                      <span aria-disabled="true" className="w-full cursor-not-allowed rounded-full bg-chocolate/15 px-6 py-3 text-center text-sm font-semibold text-chocolate/60">
                        {t.cart.onlineSoon}
                      </span>
                    </div>
                  </section>
                )}
              </div>

              {state.lines.length > 0 && (
                <div className="border-t border-chocolate/10 px-6 py-3 text-right">
                  <button type="button" onClick={clear} className="text-xs font-medium text-chocolate/60 underline-offset-4 hover:underline">
                    {t.cart.clear}
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
