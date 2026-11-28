import { createContext } from 'react'
import type { CartState, LocationId } from './model'

export interface CartValue {
  state: CartState
  setQty: (productId: string, qty: number) => void
  qtyOf: (productId: string) => number
  setLocation: (location: LocationId | null) => void
  clear: () => void
}

export const CartContext = createContext<CartValue | null>(null)
