/**
 * Central business configuration.
 * Only confirmed information belongs here. Fields set to `null` are placeholders
 * the owner must supply; the UI shows them as "pendiente" instead of inventing values.
 */
export const business = {
  name: 'Supreme Donuts',
  phone: '787-877-0477',
  /** International format for wa.me links. Activate only after WhatsApp is confirmed. */
  whatsappNumber: '17878770477',
  whatsappEnabled: false,
  instagram: 'https://www.instagram.com/supreme_donutss/',
  facebook: 'https://www.facebook.com/share/19x8SWwEe2/',
  /** Reference link supplied by the owner. Not assumed to belong to either location. */
  mapsReferenceUrl: 'https://maps.app.goo.gl/799B1jNGokKNvYT28?g_st=ac',
  locations: [
    {
      id: 'moca',
      name: 'Moca',
      address: null as string | null,
      hours: null as string | null,
      directionsUrl: null as string | null,
      phone: '787-877-0477',
    },
    {
      id: 'camuy',
      name: 'Camuy',
      address: null as string | null,
      hours: null as string | null,
      directionsUrl: null as string | null,
      phone: '787-877-0477',
    },
  ],
} as const
