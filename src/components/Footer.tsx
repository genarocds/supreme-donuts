import { Phone } from 'lucide-react'
import { business } from '../config/business'
import { useLanguage } from '../i18n/useLanguage'
import { FacebookIcon, InstagramIcon } from './icons'

const currentYear = new Date().getFullYear()

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer id="contacto" className="bg-chocolate text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl font-semibold text-white">Supreme Donuts</p>
          <p className="mt-3 max-w-xs text-sm text-cream/75">{t.footer.tagline}</p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white">{t.footer.contact}</p>
          <a href={`tel:+${business.whatsappNumber}`} className="mt-3 inline-flex items-center gap-2 text-cream hover:text-white">
            <Phone size={18} aria-hidden /> {business.phone}
          </a>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white">{t.footer.payments}</p>
          <img
            src="/images/payments/ath-movil.png"
            alt={t.footer.athAlt}
            width={300}
            height={80}
            loading="lazy"
            className="mt-3 h-auto w-64 max-w-full"
          />
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white">{t.footer.follow}</p>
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
        © {currentYear} Supreme Donuts. {t.footer.rights}
      </div>
    </footer>
  )
}
