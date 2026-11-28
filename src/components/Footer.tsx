import { Phone } from 'lucide-react'
import { business } from '../config/business'

function InstagramIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width={18} height={18} fill="currentColor">
      <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.6 1.6-1.6h1.7V4.3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3V14h2.8v8h3.4z" />
    </svg>
  )
}

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer id="contacto" className="bg-chocolate text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl font-semibold text-white">Supreme Donuts</p>
          <p className="mt-3 max-w-xs text-sm text-cream/75">Donas y repostería recién hechas en Puerto Rico.</p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white">Contacto</p>
          <a href={`tel:+${business.whatsappNumber}`} className="mt-3 inline-flex items-center gap-2 text-cream hover:text-white">
            <Phone size={18} aria-hidden /> {business.phone}
          </a>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white">Síguenos</p>
          <ul className="mt-3 flex flex-col gap-3">
            <li>
              <a href={business.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                <InstagramIcon /> Instagram
              </a>
            </li>
            <li>
              <a href={business.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                <FacebookIcon /> Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-cream/60">
        © {currentYear} Supreme Donuts. Todos los derechos reservados.
      </div>
    </footer>
  )
}
