import { useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { CartContext, type CartValue } from './context'
import { emptyCart, findProduct, getQty, isOrderable, loadCart, saveCart, setLineQty, type CartState, type LocationId } from './model'

type Action =
  | { type: 'qty'; productId: string; qty: number }
  | { type: 'location'; location: LocationId | null }
  | { type: 'clear' }

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case 'qty': {
      // Only products with a confirmed numeric price can enter the cart.
      const product = findProduct(action.productId)
      if (action.qty > 0 && (!product || !isOrderable(product))) return state
      return setLineQty(state, action.productId, action.qty)
    }
    case 'location':
      return { ...state, location: action.location }
    case 'clear':
      return { ...emptyCart, location: state.location }
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadCart)

  useEffect(() => saveCart(state), [state])

  const value = useMemo<CartValue>(
    () => ({
      state,
      setQty: (productId, qty) => dispatch({ type: 'qty', productId, qty }),
      qtyOf: (productId) => getQty(state, productId),
      setLocation: (location) => dispatch({ type: 'location', location }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [state],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
