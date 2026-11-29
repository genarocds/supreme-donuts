/**
 * Product names and prices come from the owner's donut menu board (photo taken about two weeks before 2026-11-28,
 * prices confirmed by the owner). Product and brand names are kept as written in both languages.
 * Category names and interface text live in src/i18n. Descriptions are not shown until the owner supplies them.
 * `price: null` means "consult in store" and is never displayed as a real price.
 */
import type { Dict } from '../i18n/es'
import type { Lang } from '../i18n/language'

export type Category =
  | 'classic'
  | 'specialty'
  | 'chocolate'
  | 'filled'
  | 'cinnamon'
  | 'bolidonas'
  | 'coffee'
  | 'cold'
  | 'desserts'

export interface Product {
  id: string
  name: string
  category: Category
  /** Numeric price when the owner's board gives one. */
  price: number | null
  /** Price wording that is translated in the UI (for example "to be confirmed"). */
  priceNote?: 'toConfirm'
  /** Exact price text from the owner's board, shown as written when the amount is not a simple unit price. */
  priceText?: string
  available: boolean
  featured: boolean
  image?: string
  imageAlt?: { es: string; en: string }
}

/** Accessible image description for the current language, falling back to the product name. */
export const productAlt = (p: Product, lang: Lang): string => p.imageAlt?.[lang] ?? p.name

const item = (
  id: string,
  name: string,
  category: Category,
  extra: Partial<Product> = {},
): Product => ({ id, name, category, price: null, available: true, featured: false, ...extra })

export const products: Product[] = [
  // Donas (menu board)
  // TEMPORAL: foto provisional, reemplazar por la foto correcta del dueño
  item('donas-individuales', 'Donas individuales', 'classic', { price: 1.99, featured: true, image: '/images/products/glazed-donuts-video.jpg', imageAlt: { es: 'Donas glaseadas blancas de Supreme Donuts', en: 'White glazed donuts from Supreme Donuts' } }),
  item('queso-glaseadas', 'Queso glaseadas', 'classic', { price: 3.15, image: '/images/products/queso-glaseadas.jpg', imageAlt: { es: 'Dona de queso glaseada de Supreme Donuts', en: 'Glazed cheese donut from Supreme Donuts' } }),
  item('media-docena', 'Media docena', 'classic', { price: 8.75 }),
  // TEMPORAL: foto provisional, reemplazar por la foto correcta del dueño
  item('docena-glaseada', 'Docena glaseada', 'classic', { price: 13.99, featured: true, image: '/images/products/glazed-donuts-video.jpg', imageAlt: { es: 'Docena glaseada de Supreme Donuts', en: 'Glazed dozen from Supreme Donuts' } }),
  item('docena-surtida', 'Docena surtida', 'classic', { price: 14.50 }),
  item('docena-canela', 'Docena canela', 'cinnamon', { price: 16.99 }),
  item('docena-trensitas', 'Docena trensitas', 'specialty', { price: 16.99 }),
  item('docena-apple-fritter', 'Docena apple fritter', 'specialty', { price: 16.99 }),
  // Bolidonas y pastelitos (menu board; prices shown exactly as written on the board)
  item('bolidonas', 'Bolidonas', 'bolidonas', { price: 2.89 }),
  item('mini-quesitos', 'Mini quesitos', 'bolidonas', { priceText: '6 × $2.89', available: false, image: '/images/products/mini-quesitos.jpg', imageAlt: { es: 'Mini quesitos con azúcar', en: 'Mini cheese pastries with sugar' } }),
  item('mini-pastelillos', 'Mini pastelillos de guayaba', 'bolidonas', { priceText: '6 × $2.89', available: false, image: '/images/products/pastelillos-guayaba.jpg', imageAlt: { es: 'Mini pastelillos de guayaba con azúcar glass', en: 'Mini guava pastries with powdered sugar' } }),
  item('cini-minis', 'Cini-minis', 'bolidonas', { priceText: '6 × $2.89', available: false, image: '/images/products/cini-minis.jpg', imageAlt: { es: 'Cini-minis con canela y azúcar', en: 'Cini-minis with cinnamon and sugar' } }),
  item('brownies', 'Brownies', 'desserts', { price: 3.25, image: '/images/products/brownie.jpg', imageAlt: { es: 'Brownie con Nutella', en: 'Brownie with Nutella' } }),
  item('muffins', 'Muffins', 'desserts', { price: 2.5 }),
  // Bebidas frías (menu board)
  item('icee-8oz', 'Icee 8 oz', 'cold', { price: 2.25 }),
  item('icee-12oz', 'Icee 12 oz', 'cold', { price: 3.0 }),
  item('agua', 'Agua', 'cold', { price: 1.0 }),
  item('refresco-lata', 'Refresco en lata', 'cold', { price: 2.25 }),
  item('powerade', 'Powerade', 'cold', { price: 2.75 }),
  item('arizona', 'Arizona', 'cold', { price: 2.15 }),
  item('malta-grande', 'Malta grande', 'cold', { price: 2.5 }),
  item('malta-lata', 'Malta de lata', 'cold', { price: 1.0 }),
  item('minute-maid', 'Minute Maid', 'cold', { price: 2.6 }),
  item('latte', 'Latte', 'coffee', { image: '/images/products/latte.jpg', imageAlt: { es: 'Latte con taza de Supreme Donuts', en: 'Latte in a Supreme Donuts cup' } }),
  // Sabores de la vitrina: sin precio en el tablero, se muestran como pendientes
  item('cinnamon-roll', 'Rollo de canela', 'cinnamon', {
    image: '/images/hero-cinnamon-rolls.jpg',
    imageAlt: { es: 'Rollos de canela glaseados', en: 'Glazed cinnamon rolls' },
  }),
  // TEMPORAL: foto provisional, reemplazar por la foto correcta del dueño
  item('nutella', 'Nutella', 'chocolate', { featured: true, image: '/images/gallery/coffee-and-donuts.jpg', imageAlt: { es: 'Dona con cobertura de Nutella de Supreme Donuts', en: 'Donut with Nutella topping from Supreme Donuts' } }),
  item('boston-cream', 'Boston Cream', 'filled', { featured: true, image: '/images/products/boston-cream.jpg', imageAlt: { es: 'Boston Cream con cobertura de chocolate', en: 'Boston Cream with chocolate topping' } }),
  item('old-fashion', 'Old Fashion', 'classic', { image: '/images/products/old-fashion.jpg', imageAlt: { es: 'Donas glaseadas clásicas', en: 'Classic glazed donuts' } }),
  item('sprinkles', 'Sprinkles', 'specialty', { image: '/images/products/sprinkles.jpg', imageAlt: { es: 'Dona con glaseado blanco y confites de colores', en: 'Donut with white glaze and colorful sprinkles' } }),
  item('choco-sprinkles', 'Choco Sprinkles', 'chocolate'),
  item('chips', 'Chips de chocolate', 'chocolate', { image: '/images/products/chips.jpg', imageAlt: { es: 'Dona glaseada de chocolate con chispas de chocolate', en: 'Chocolate glazed donut with chocolate chips' } }),
  item('boston-cheese', 'Boston Cheese', 'filled'),
  item('guayaba', 'Guayaba', 'filled'),
  item('queso-guayaba', 'Queso Guayaba', 'filled'),
  item('limon', 'Limón', 'specialty'),
  item('strawberry', 'Strawberry', 'specialty'),
  item('fresa', 'Fresa', 'specialty'),
  item('pina', 'Piña', 'specialty'),
  item('trenzita', 'Trenzita', 'specialty', { image: '/images/products/trenzita.jpg', imageAlt: { es: 'Dona alargada glaseada', en: 'Elongated glazed donut' } }),
  item('almendra', 'Almendra', 'specialty'),
  item('mani', 'Maní', 'specialty', { image: '/images/products/mani.jpg', imageAlt: { es: 'Dona glaseada con maní picado', en: 'Glazed donut with chopped peanuts' } }),
  item('cinnamon-sugar', 'Cinnamon Sugar', 'classic'),
  item('azucar', 'Azúcar', 'classic'),
]

/** Price shown on a card. Never shows an invented amount: unknown prices say "consult in store". */
export function priceLabel(p: Product, t: Dict): string {
  if (p.priceNote === 'toConfirm') return t.menu.toConfirm
  if (p.priceText) return p.priceText
  if (p.price === null) return t.menu.askInStore
  return `$${p.price.toFixed(2)}`
}
