import { business } from '../config/business'
import { products, type Product } from '../data/products'

/**
 * Pure cart logic. Money is kept in whole cents to avoid floating-point drift.
 * Only products with a confirmed numeric price can be ordered; anything else is "consult in store".
 */
export type LocationId = (typeof business.locations)[number]['id']

export interface CartLine {
  productId: string
  qty: number
}

export interface CartState {
  lines: CartLine[]
  location: LocationId | null
}

export const MAX_QTY = 50

export const emptyCart: CartState = { lines: [], location: null }

export function isOrderable(p: Product): boolean {
  return typeof p.price === 'number' && p.available && !p.priceNote && !p.priceText
}

export function unitCents(p: Product): number {
  return Math.round((p.price ?? 0) * 100)
}

export function formatUsd(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`
}

export function findProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

/** Lines that still point at orderable products, with product data attached. */
export function resolvedLines(state: CartState) {
  return state.lines.flatMap((line) => {
    const product = findProduct(line.productId)
    return product && isOrderable(product) ? [{ ...line, product }] : []
  })
}

export function subtotalCents(state: CartState): number {
  return resolvedLines(state).reduce((sum, l) => sum + unitCents(l.product) * l.qty, 0)
}

export function itemCount(state: CartState): number {
  return resolvedLines(state).reduce((sum, l) => sum + l.qty, 0)
}

export function setLineQty(state: CartState, productId: string, qty: number): CartState {
  const clamped = Math.max(0, Math.min(MAX_QTY, Math.floor(qty)))
  const others = state.lines.filter((l) => l.productId !== productId)
  return { ...state, lines: clamped === 0 ? others : [...others, { productId, qty: clamped }] }
}

export function getQty(state: CartState, productId: string): number {
  return state.lines.find((l) => l.productId === productId)?.qty ?? 0
}

const STORAGE_KEY = 'supreme-donuts-cart'

/** Restores a saved cart, dropping anything that no longer matches the product list. */
export function loadCart(): CartState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyCart
    const parsed = JSON.parse(raw) as Partial<CartState>
    const lines = Array.isArray(parsed.lines)
      ? parsed.lines.filter((l): l is CartLine => {
          const product = typeof l?.productId === 'string' ? findProduct(l.productId) : undefined
          return !!product && isOrderable(product) && Number.isInteger(l.qty) && l.qty > 0 && l.qty <= MAX_QTY
        })
      : []
    const location = business.locations.some((l) => l.id === parsed.location) ? (parsed.location as LocationId) : null
    return { lines, location }
  } catch {
    return emptyCart
  }
}

export function saveCart(state: CartState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Storage may be unavailable; the cart still works for this visit.
  }
}
