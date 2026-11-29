import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../i18n/useLanguage'

const photos = ['1', '2', '3', '4', '5'] as const

// Photos from real donut bar events. Alt text names the activity, not a specific product.
export default function DonutBarGallery() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  return (
    <div className="mx-auto mt-20 max-w-6xl px-5">
      <h3 className="font-serif text-3xl font-bold text-chocolate">{t.donutBar.galleryTitle}</h3>
      <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {photos.map((n, i) => (
          <motion.li
            key={n}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group overflow-hidden rounded-2xl"
          >
            <img
              src={`/images/donut-bar/${n}.jpg`}
              alt={`${t.donutBar.galleryAlt} ${i + 1}`}
              loading="lazy"
              className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
