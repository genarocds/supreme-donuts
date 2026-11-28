import { motion, useReducedMotion } from 'framer-motion'

export default function About() {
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
          <img
            src="/images/display-case.jpg"
            alt="Vitrina con variedad de donas de Supreme Donuts"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </motion.div>
        <motion.div
          initial={reduce ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-supreme">Nosotros</p>
          <h2 id="nosotros-titulo" className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
            Hecho con dedicación en Puerto Rico
          </h2>
          <p className="mt-6 leading-relaxed text-chocolate/80">
            Supreme Donuts prepara donas y repostería con sabor local, con tiendas en Moca y Quebradillas.
          </p>
          <p className="mt-4 text-sm italic text-chocolate/60">
            Texto de ejemplo: la historia de la marca, el año de fundación y los ingredientes deben confirmarse con el dueño.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
