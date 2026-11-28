import { motion, useReducedMotion } from 'framer-motion'
import { business } from '../config/business'
import { InstagramIcon } from './icons'

const photos = [
  { src: '/images/gallery/cinnamon-rolls.jpg', alt: 'Rollos de canela glaseados recién horneados' },
  { src: '/images/gallery/coffee-and-donuts.jpg', alt: 'Café Supreme Donuts junto a donas glaseadas' },
  { src: '/images/gallery/easter-donuts.jpg', alt: 'Donas glaseadas azules con confites de colores' },
  { src: '/images/display-case.jpg', alt: 'Vitrina con variedad de donas de Supreme Donuts' },
  { src: '/images/gallery/donut-box.jpg', alt: 'Caja de donas surtidas de Supreme Donuts' },
  { src: '/images/gallery/soft-serve-cup.jpg', alt: 'Vaso de helado suave con la marca Supreme Donuts' },
]

export default function Gallery() {
  const reduce = useReducedMotion()
  return (
    <section id="galeria" aria-labelledby="galeria-titulo" className="bg-chocolate py-24 text-cream">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cream/70">Galería</p>
            <h2 id="galeria-titulo" className="mt-3 font-serif text-4xl font-bold text-white sm:text-5xl">
              Así se ven nuestras donas
            </h2>
          </div>
          <a
            href={business.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-chocolate"
          >
            <InstagramIcon /> Ver más en Instagram
          </a>
        </div>

        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {photos.map((p, i) => (
            <motion.li
              key={p.src}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`group overflow-hidden rounded-2xl ${i === 0 ? 'col-span-2 row-span-2 md:col-span-2' : ''}`}
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="h-full w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
