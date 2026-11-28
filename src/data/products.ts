/**
 * DEMONSTRATION CONTENT. Names come from the owner's display case, menu board and coffee photo.
 * Descriptions, prices and availability are placeholders until the owner confirms them.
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
  price: number | null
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
  item('cinnamon-roll', 'Rollo de canela', 'cinnamon', {
    featured: true,
    image: '/images/hero-cinnamon-rolls.jpg',
    imageAlt: 'Rollos de canela glaseados',
  }),
  item('old-fashion', 'Old Fashion', 'classic', { featured: true }),
  item('cinnamon-sugar', 'Cinnamon Sugar', 'classic'),
  item('azucar', 'Azúcar', 'classic'),
  item('limon', 'Limón', 'specialty'),
  item('strawberry', 'Strawberry', 'specialty'),
  item('fresa', 'Fresa', 'specialty'),
  item('pina', 'Piña', 'specialty'),
  item('sprinkles', 'Sprinkles', 'specialty'),
  item('trenzita', 'Trenzita', 'specialty'),
  item('almendra', 'Almendra', 'specialty'),
  item('mani', 'Maní', 'specialty'),
  item('nutella', 'Nutella', 'chocolate', { featured: true }),
  item('choco-sprinkles', 'Choco Sprinkles', 'chocolate'),
  item('chips', 'Chips de chocolate', 'chocolate'),
  item('boston-cream', 'Boston Cream', 'filled', { featured: true }),
  item('boston-cheese', 'Boston Cheese', 'filled'),
  item('guayaba', 'Guayaba', 'filled'),
  item('queso-guayaba', 'Queso Guayaba', 'filled'),
  item('bolidonas-surtidas', 'Bolidonas surtidas', 'bolidonas'),
  item('mini-pastelillos', 'Mini pastelillos de guayaba', 'bolidonas'),
  item('mini-quesitos', 'Mini quesitos', 'bolidonas'),
  item('cini-minis', 'Cini-minis', 'bolidonas'),
  item('piezas-surtidas', 'Piezas surtidas', 'bolidonas'),
  item('cortado', 'Cortado', 'coffee'),
  item('americano', 'Americano', 'coffee'),
  item('latte', 'Latte', 'coffee'),
  item('capuccino', 'Capuccino', 'coffee'),
  item('macchiato', 'Macchiato', 'coffee'),
  item('mocha', 'Mocha', 'coffee'),
  item('chocolate-caliente', 'Chocolate caliente', 'coffee'),
  item('iced-coffee', 'Ice coffee', 'cold'),
  item('iced-latte', 'Iced latte', 'cold'),
  item('frozen-matcha', 'Frozen matcha', 'cold'),
  item('frozen-chai', 'Frozen chai', 'cold'),
]
