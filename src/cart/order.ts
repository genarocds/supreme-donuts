import { business } from '../config/business'
import { formatUsd, resolvedLines, subtotalCents, type CartState, type LocationId, unitCents } from './model'

export interface CustomerDetails {
  name: string
  phone: string
  date: string
  time: string
  notes: string
}

export type DetailField = keyof CustomerDetails

export const emptyDetails: CustomerDetails = { name: '', phone: '', date: '', time: '', notes: '' }

/** Returns the error key per field. An empty object means the details can be used. */
export function validateDetails(d: CustomerDetails, today: string): Partial<Record<DetailField, 'required' | 'phone' | 'date'>> {
  const errors: Partial<Record<DetailField, 'required' | 'phone' | 'date'>> = {}
  if (!d.name.trim()) errors.name = 'required'
  if (!d.phone.trim()) errors.phone = 'required'
  else if (d.phone.replace(/\D/g, '').length < 10) errors.phone = 'phone'
  if (!d.date) errors.date = 'required'
  else if (d.date < today) errors.date = 'date'
  if (!d.time) errors.time = 'required'
  return errors
}

export function locationName(id: LocationId): string {
  return business.locations.find((l) => l.id === id)?.name ?? id
}

/** Spanish message for the store. Shows the estimate and the pickup details. */
export function buildOrderMessage(state: CartState, d: CustomerDetails): string {
  const lines = resolvedLines(state)
  const rows = lines.map(
    (l) => `- ${l.qty} × ${l.product.name} (${formatUsd(unitCents(l.product))} c/u) = ${formatUsd(unitCents(l.product) * l.qty)}`,
  )
  const parts = [
    'Hola Supreme Donuts, quisiera hacer un pedido para recoger.',
    '',
    `Tienda: ${state.location ? locationName(state.location) : '—'}`,
    `Nombre: ${d.name.trim()}`,
    `Teléfono: ${d.phone.trim()}`,
    `Fecha de recogida: ${d.date}`,
    `Hora de recogida: ${d.time}`,
    '',
    'Productos:',
    ...rows,
    '',
    `Subtotal estimado: ${formatUsd(subtotalCents(state))}`,
  ]
  if (d.notes.trim()) parts.push('', `Instrucciones: ${d.notes.trim()}`)
  parts.push('', 'Entiendo que el pedido queda confirmado solo cuando la tienda lo confirme.')
  return parts.join('\n')
}

/** wa.me link for the store's number. Only used when WhatsApp ordering is switched on. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`
}
