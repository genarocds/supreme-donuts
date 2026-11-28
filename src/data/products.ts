/**
 * DEMONSTRATION CONTENT. Names are taken from the owner's display-case photo,
 * but descriptions, prices and availability are placeholders until the owner confirms them.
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
}

export const categoryLabels: Record<Category, string> = {
  classic: 'Donas clásicas',
  specialty: 'Especialidades',
  chocolate: 'Chocolate',
  filled: 'Rellenas',
  cinnamon: 'Rollos de canela',
  bolidonas: 'Bolidonas y pastelitos',
  coffee: 'Café',
  cold: 'Bebidas frías',
  desserts: 'Postres',
}

export const products: Product[] = [
  { id: 'cinnamon-roll', name: 'Rollo de canela', category: 'cinnamon', description: 'Descripción pendiente de confirmar.', price: null, available: true, featured: true, image: '/images/hero-cinnamon-rolls.jpg' },
  { id: 'boston-cream', name: 'Boston Cream', category: 'filled', description: 'Descripción pendiente de confirmar.', price: null, available: true, featured: true },
  { id: 'nutella', name: 'Nutella', category: 'chocolate', description: 'Descripción pendiente de confirmar.', price: null, available: true, featured: true },
  { id: 'old-fashion', name: 'Old Fashion', category: 'classic', description: 'Descripción pendiente de confirmar.', price: null, available: true, featured: true },
  { id: 'guayaba', name: 'Guayaba', category: 'filled', description: 'Descripción pendiente de confirmar.', price: null, available: true, featured: false },
  { id: 'cinnamon-sugar', name: 'Cinnamon Sugar', category: 'classic', description: 'Descripción pendiente de confirmar.', price: null, available: true, featured: false },
  { id: 'sprinkles', name: 'Sprinkles', category: 'specialty', description: 'Descripción pendiente de confirmar.', price: null, available: true, featured: false },
  { id: 'bolidonas-surtidas', name: 'Bolidonas surtidas', category: 'bolidonas', description: 'Descripción pendiente de confirmar.', price: null, available: true, featured: false },
]
