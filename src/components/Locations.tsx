import { motion, useReducedMotion } from 'framer-motion'
import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { business } from '../config/business'
import { formatRange } from '../i18n/format'
import { useLanguage } from '../i18n/useLanguage'

export default function Locations() {
  const { lang, t } = useLanguage()
  const reduce = useReducedMotion()
  return (
    <section id="ubicaciones" aria-labelledby="ubicaciones-titulo" className="mx-auto max-w-6xl px-5 py-24">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12 max-w-2xl"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-supreme">{t.locations.eyebrow}</p>
        <h2 id="ubicaciones-titulo" className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
          {t.locations.title}
        </h2>
      </motion.div>

      <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {business.locations.map((loc, i) => (
          <motion.li
            key={loc.id}
            initial={reduce ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col rounded-3xl bg-white p-8 shadow-sm ring-1 ring-chocolate/5"
          >
            {loc.photo && (
              <img
                src={loc.photo}
                alt={`${t.locations.storefront} ${loc.name}`}
                loading="lazy"
                className="-mx-2 -mt-2 mb-6 aspect-[4/3] w-[calc(100%+1rem)] rounded-2xl object-cover"
              />
            )}
            <h3 className="font-serif text-3xl font-bold">{loc.name}</h3>

            <dl className="mt-6 flex flex-1 flex-col gap-5 text-sm">
              <div className="flex gap-3">
                <MapPin size={20} aria-hidden className="mt-0.5 flex-none text-supreme" />
                <div>
                  <dt className="font-semibold">{t.locations.address}</dt>
                  <dd className="mt-1 text-chocolate/75">{loc.address ?? t.locations.addressSoon}</dd>
                </div>
              </div>

              <div className="flex gap-3">
                <Clock size={20} aria-hidden className="mt-0.5 flex-none text-supreme" />
                <div>
                  <dt className="font-semibold">{t.locations.hours}</dt>
                  <dd className="mt-1 text-chocolate/75">
                    {loc.hours
                      ? `${t.locations.weekdays} ${formatRange(lang, loc.hours.weekdays)} · ${t.locations.sunday} ${formatRange(lang, loc.hours.sunday)}`
                      : t.locations.hoursSoon}
                  </dd>
                </div>
              </div>

              {loc.phone && (
                <div className="flex gap-3">
                  <Phone size={20} aria-hidden className="mt-0.5 flex-none text-supreme" />
                  <div>
                    <dt className="font-semibold">{t.locations.phone}</dt>
                    <dd className="mt-1">
                      <a href={`tel:+1${loc.phone.replace(/\D/g, '')}`} className="text-chocolate underline-offset-4 hover:underline">
                        {loc.phone}
                      </a>
                    </dd>
                  </div>
                </div>
              )}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              {loc.directionsUrl ? (
                <a
                  href={loc.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-chocolate px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-supreme"
                >
                  <Navigation size={18} aria-hidden /> {t.locations.directions}
                  <span className="sr-only"> — {loc.name}</span>
                </a>
              ) : (
                <span className="inline-flex items-center rounded-full bg-cream px-6 py-3 text-sm text-chocolate/60">{t.locations.mapSoon}</span>
              )}
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
