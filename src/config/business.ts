/**
 * Central business configuration.
 * Only confirmed information belongs here. `null` marks a value the owner still has to supply;
 * the UI shows it as "pendiente" instead of inventing it.
 */

const mapsSearch = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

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
  /** Hours from the owner's flyer, which covers both locations. */
  hoursSummary: {
    weekdays: 'Lunes a sábado: 8:00 a. m. – 8:00 p. m.',
    sunday: 'Domingo: 9:00 a. m. – 8:00 p. m.',
  },
  locations: [
    {
      id: 'moca',
      name: 'Moca',
      address: 'Carr. 111 Km 3.5, Bo. Pueblo, Moca, PR 00676',
      plusCode: '9VWJ+X75, PR-111, Moca, 00676',
      directionsUrl: mapsSearch('Carr. 111 Km 3.5, Bo. Pueblo, Moca, PR 00676'),
      hours: 'Lunes a sábado 8:00 a. m. – 8:00 p. m. · Domingo 9:00 a. m. – 8:00 p. m.' as string | null,
      phone: '787-877-0477',
    },
    {
      // Owner-confirmed address (new location). Camuy closed its doors after 23 years; the
      // owner announced the move to Quebradillas. Quebradillas phone supplied by the owner.
      id: 'quebradillas',
      name: 'Quebradillas',
      address: 'Carr. #2 Km 100.0 (PR-2 E), Bo. Coco, Quebradillas, PR 00678',
      plusCode: 'F37C+GXG, Quebradillas, 00678' as string | null,
      directionsUrl: mapsSearch('Carr. #2 Km 100.0 (PR-2 E), Bo. Coco, Quebradillas, PR 00678'),
      hours: 'Lunes a sábado 8:00 a. m. – 8:00 p. m. · Domingo 9:00 a. m. – 8:00 p. m.' as string | null,
      phone: '787-895-5500' as string | null,
    },
  ],
} as const
