# Supreme Donuts — Website Build Plan

## Project goal
Create a polished, elegant, animated, mobile-first website that helps customers discover Supreme Donuts, browse its menu, choose a location, and place order requests.

## Confirmed business details
- Telephone: 787-877-0477
- Locations: Moca and Camuy, Puerto Rico
- Instagram: https://www.instagram.com/supreme_donutss/
- Facebook: https://www.facebook.com/share/19x8SWwEe2/
- Supplied Google Maps reference: https://maps.app.goo.gl/799B1jNGokKNvYT28?g_st=ac
- Ordering: WhatsApp and online order requests

## Design
- Primary red #C81019
- Warm cream #FFF7ED
- Chocolate brown #4A241C
- White #FFFFFF
- Elegant serif headings, clean sans-serif body font
- Premium artisan bakery feeling; subtle Framer Motion animations
- Use the original logo and real Supreme Donuts photos
- Crumbl Cookies is inspiration for clarity and product experience only; do not copy its branding or assets.

## Site map
1. Home / hero
2. Featured products
3. Menu and categories
4. About Supreme Donuts
5. Photo gallery
6. Locations: separate Moca and Camuy cards
7. Order / cart
8. Contact and footer

## Ordering requirements
- Customer chooses Moca or Camuy.
- Menu supports product photo, name, description, price, category, availability.
- Cart supports add, remove, quantity changes, and accurate subtotal.
- Collect name, phone, location, pickup date/time, and notes.
- WhatsApp action creates a prefilled, URL-encoded order message for 787-877-0477 (international format 17878770477), only after owner confirms WhatsApp is enabled.
- Online order request must use a real backend/database before claiming an order has been submitted.
- No card payments until a payment provider is selected and configured.

## Location data still required
Do not invent or assume:
- Exact street address for Moca
- Exact street address for Camuy
- Separate map directions URL for each location
- Opening hours for each location

## Menu data still required
The owner must provide the real product list, descriptions, prices, and availability. Demo products/prices must be visibly labeled as examples.

## Suggested technology
React + Vite + TypeScript + Tailwind CSS + Framer Motion + Lucide React. Supabase can be added for persistent online orders and future admin management. Keep all secrets server-side/environment-only.

## Phased roadmap
### Phase 1 — Visual foundation
Design tokens, responsive navigation, hero, homepage layout, typography, and animations.

### Phase 2 — Menu and gallery
Product categories, editable product data, real supplied photos, featured products, About section, and gallery.

### Phase 3 — Locations
Separate Moca and Camuy cards, each with its own verified address, hours, map link, and order action.

### Phase 4 — Ordering
Shopping cart, location selection, WhatsApp message generation, and online order-request backend integration.

### Phase 5 — Admin and launch readiness
Plan authenticated product/order/location management; test mobile/desktop, accessibility, SEO, performance, links, and all order flows.

## Launch checklist
- Confirm both addresses and business hours.
- Confirm WhatsApp activation for 787-877-0477.
- Supply final menu and prices.
- Confirm whether pickup only or other fulfillment options are offered.
- Configure backend credentials if real online order requests are enabled.
- Test all links and order flows before publishing.
