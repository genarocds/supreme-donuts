/**
 * Central business configuration.
 * Only confirmed information belongs here. `null` marks a value the owner still has to supply;
 * the UI shows a customer-friendly "coming soon" message instead of inventing it.
 */

const mapsSearch = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

/** Opening times from the owner's flyer, as [hour, minute] in 24-hour format. Labels are translated in the UI. */
const flyerHours = {
  weekdays: [[8, 0], [20, 0]],
  sunday: [[9, 0], [20, 0]],
} as const

export const business = {
  name: 'Supreme Donuts',
  phone: '787-877-0477',
  /** International format for wa.me links. WhatsApp confirmed active by the owner. */
  whatsappNumber: '17878770477',
  whatsappEnabled: true,
  instagram: 'https://www.instagram.com/supreme_donutss/',
  facebook: 'https://www.facebook.com/share/19x8SWwEe2/',
  /** Reference link supplied by the owner. Not assumed to belong to either location. */
  mapsReferenceUrl: 'https://maps.app.goo.gl/799B1jNGokKNvYT28?g_st=ac',
  locations: [
    {
      id: 'moca',
      name: 'Moca',
      address: 'Carr. 111 Km 3.5, Bo. Pueblo, Moca, PR 00676',
      plusCode: '9VWJ+X75, PR-111, Moca, 00676' as string | null,
      directionsUrl: mapsSearch('Carr. 111 Km 3.5, Bo. Pueblo, Moca, PR 00676'),
      /** Hours from the owner's flyer, which covers both locations. */
      hours: flyerHours as typeof flyerHours | null,
      phone: '787-877-0477' as string | null,
      /** Storefront photo supplied by the owner. */
      photo: '/images/locations-moca-storefront.jpg' as string | null,
    },
    {
      // Owner-confirmed address for the Quebradillas store. Quebradillas phone supplied by the owner.
      id: 'quebradillas',
      name: 'Quebradillas',
      address: 'Carr. #2 Km 100.0 (PR-2 E), Bo. Coco, Quebradillas, PR 00678',
      plusCode: 'F37C+GXG, Quebradillas, 00678' as string | null,
      directionsUrl: 'https://maps.app.goo.gl/VXWk4LptTGzYj2xv8',
      hours: flyerHours as typeof flyerHours | null,
      phone: '787-895-5500' as string | null,
      /** Storefront photo supplied by the owner. */
      photo: '/images/locations-quebradillas-storefront.jpg' as string | null,
    },
  ],
} as const
