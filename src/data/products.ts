/**
 * Product names and prices come from the owner's donut menu board (photo taken about two weeks before 2026-11-28,
 * prices confirmed by the owner). Descriptions and availability are placeholders until the owner confirms them.
 * Display-case flavors without a board price keep `price: null` and show "Precio pendiente".
 * `price: null` means "precio pendiente" and is never displayed as a real price.
 */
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
  description: string
  /** Numeric price when the owner's board gives one. */
  price: number | null
  /** Exact price text from the owner's board, shown as written when the amount is not a simple unit price. */
  priceText?: string
  available: boolean
  featured: boolean
  image?: string
  imageAlt?: string
}

export const categoryLabels: Record<Category, string> = {
  classic: 'Donas clásicas',
  specialty: 'Especialidades',
  chocolate: 'Chocolate',
  filled: 'Rellenas',
  cinnamon: 'Rollos de canela',
  bolidonas: 'Bolidonas y pastelitos',
  coffee: 'Café caliente',
  cold: 'Bebidas frías',
  desserts: 'Postres',
}

const PENDING = 'Descripción pendiente de confirmar.'

const item = (
  id: string,
  name: string,
  category: Category,
  extra: Partial<Product> = {},
): Product => ({ id, name, category, description: PENDING, price: null, available: true, featured: false, ...extra })

export const products: Product[] = [
  // Donas (menu board)
  // TEMPORAL: foto provisional, reemplazar por la foto correcta del dueño
  item('donas-individuales', 'Donas individuales', 'classic', { price: 1.99, featured: true, image: '/images/products/glazed-donuts-video.jpg', imageAlt: 'Donas glaseadas blancas de Supreme Donuts' }),
  item('queso-glaseadas', 'Queso glaseadas', 'classic', { price: 3.15 }),
  item('media-docena', 'Media docena', 'classic', { price: 8.75 }),
  // TEMPORAL: foto provisional, reemplazar por la foto correcta del dueño
  item('docena-glaseada', 'Docena glaseada', 'classic', { price: 13.99, featured: true, image: '/images/products/glazed-donuts-video.jpg', imageAlt: 'Docena glaseada de Supreme Donuts' }),
  item('docena-surtida', 'Docena surtida', 'classic', { priceText: 'Precio por confirmar' }),
  item('docena-canela', 'Docena canela', 'cinnamon', { price: 16.99 }),
  item('docena-trensitas', 'Docena trensitas', 'specialty', { price: 16.99 }),
  item('docena-apple-fritter', 'Docena apple fritter', 'specialty', { price: 16.99 }),
  // Bolidonas y pastelitos (menu board; prices shown exactly as written on the board)
  item('bolidonas', 'Bolidonas', 'bolidonas', { priceText: '12 × $2.89' }),
  item('mini-quesitos', 'Mini quesitos', 'bolidonas', { priceText: '6 × $2.89', image: '/images/products/mini-quesitos.jpg', imageAlt: 'Mini quesitos con azúcar' }),
  item('mini-pastelillos', 'Mini pastelillos de guayaba', 'bolidonas', { priceText: '6 × $2.89', image: '/images/products/pastelillos-guayaba.jpg', imageAlt: 'Mini pastelillos de guayaba con azúcar glass' }),
  item('cini-minis', 'Cini-minis', 'bolidonas', { priceText: '6 × $2.89', image: '/images/products/cini-minis.jpg', imageAlt: 'Cini-minis con canela y azúcar' }),
  item('brownies', 'Brownies', 'desserts', { price: 3.25, image: '/images/products/brownie.jpg', imageAlt: 'Brownie con Nutella' }),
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
  item('latte', 'Latte', 'coffee', { image: '/images/products/latte.jpg', imageAlt: 'Latte con taza de Supreme Donuts' }),
  // Sabores de la vitrina: sin precio en el tablero, se muestran como pendientes
  item('cinnamon-roll', 'Rollo de canela', 'cinnamon', {
    image: '/images/hero-cinnamon-rolls.jpg',
    imageAlt: 'Rollos de canela glaseados',
  }),
  // TEMPORAL: foto provisional, reemplazar por la foto correcta del dueño
  item('nutella', 'Nutella', 'chocolate', { featured: true, image: '/images/gallery/coffee-and-donuts.jpg', imageAlt: 'Dona con cobertura de Nutella de Supreme Donuts' }),
  item('boston-cream', 'Boston Cream', 'filled', { featured: true, image: '/images/products/boston-cream.jpg', imageAlt: 'Boston Cream con cobertura de chocolate' }),
  item('old-fashion', 'Old Fashion', 'classic', { image: '/images/products/old-fashion.jpg', imageAlt: 'Donas glaseadas clásicas' }),
  item('sprinkles', 'Sprinkles', 'specialty', { image: '/images/products/sprinkles.jpg', imageAlt: 'Dona con glaseado blanco y confites de colores' }),
  item('choco-sprinkles', 'Choco Sprinkles', 'chocolate'),
  item('chips', 'Chips de chocolate', 'chocolate', { image: '/images/products/chips.jpg', imageAlt: 'Dona glaseada de chocolate con chispas de chocolate' }),
  item('boston-cheese', 'Boston Cheese', 'filled'),
  item('guayaba', 'Guayaba', 'filled'),
  item('queso-guayaba', 'Queso Guayaba', 'filled'),
  item('limon', 'Limón', 'specialty'),
  item('strawberry', 'Strawberry', 'specialty'),
  item('fresa', 'Fresa', 'specialty'),
  item('pina', 'Piña', 'specialty'),
  item('trenzita', 'Trenzita', 'specialty', { image: '/images/products/trenzita.jpg', imageAlt: 'Dona alargada glaseada' }),
  item('almendra', 'Almendra', 'specialty'),
  item('mani', 'Maní', 'specialty', { image: '/images/products/mani.jpg', imageAlt: 'Dona glaseada con maní picado' }),
  item('cinnamon-sugar', 'Cinnamon Sugar', 'classic'),
  item('azucar', 'Azúcar', 'classic'),
]
