import Header from './components/Header'
import Hero from './components/Hero'
import FeaturedProducts from './components/FeaturedProducts'
import About from './components/About'
import Menu from './components/Menu'
import Gallery from './components/Gallery'
import VideoShowcase from './components/VideoShowcase'
import DonutBar from './components/DonutBar'
import DonutBarGallery from './components/DonutBarGallery'
import Locations from './components/Locations'
import Footer from './components/Footer'
import CartPanel from './components/CartPanel'
import { useLanguage } from './i18n/useLanguage'

export default function App() {
  const { t } = useLanguage()
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-chocolate focus:shadow-lg"
      >
        {t.nav.skip}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <FeaturedProducts />
        <Menu />
        <About />
        <Gallery />
        <VideoShowcase />
        <Locations />
        <DonutBar />
        <DonutBarGallery />
      </main>
      <Footer />
      <CartPanel />
    </>
  )
}
