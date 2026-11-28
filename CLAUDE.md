# Supreme Donuts — Claude Code Project Instructions

> This file is the project-wide instruction guide. Claude Code should read and follow it whenever working in this repository.

## Your role
Act as a senior software architect, UI/UX designer, and React developer. Build a complete, responsive, elegant website for Supreme Donuts, a bakery business in Puerto Rico. This is a real project, not just a static mockup.

## Confirmed business information
- Business: Supreme Donuts
- Telephone: 787-877-0477
- Instagram: https://www.instagram.com/supreme_donutss/
- Facebook: https://www.facebook.com/share/19x8SWwEe2/
- Google Maps reference supplied by owner: https://maps.app.goo.gl/799B1jNGokKNvYT28?g_st=ac
- Locations to display: Moca, Puerto Rico and Camuy, Puerto Rico
- Ordering methods requested: WhatsApp and online order requests

Do not invent addresses, hours, prices, product availability, founding dates, ingredients, or business claims. Use clearly labeled editable placeholders until confirmed. Do not assume the supplied Maps link applies to both locations. Each location needs its own confirmed address and directions link. Confirm that 787-877-0477 is WhatsApp-enabled before activating WhatsApp ordering.

## Design direction
Use https://crumblcookies.com/stores/pr only as inspiration for navigation clarity, product presentation, and customer experience. Do not copy Crumbl branding, wording, assets, or distinctive design. Preserve Supreme Donuts' original logo and identity.

Palette:
- Supreme red: #C81019
- Warm cream: #FFF7ED
- Chocolate brown: #4A241C
- White: #FFFFFF

Use elegant serif headings and clean sans-serif body typography. The overall feel should be premium, warm, appetizing, simple, and welcoming. Use the actual Supreme Donuts photographs supplied by the owner whenever suitable; do not substitute generic stock photos unnecessarily.

## Website sections
1. Responsive navigation: logo, Home, Menu, About, Gallery, Locations, Order.
2. Hero: appetizing photography, concise headline, Explore Menu / Order Now / Find Us actions. Suggested headline: “Freshly Made. Beautifully Delicious.”
3. Featured products.
4. Menu organized by categories.
5. About Supreme Donuts.
6. Photo gallery.
7. Separate Moca and Camuy location cards.
8. Contact/footer with telephone and social links.

## Menu and products
Prepare editable categories such as classic donuts, specialty donuts, chocolate donuts, filled donuts, cinnamon rolls, bolidon​as and pastries, coffee, cold beverages, and desserts.

Each product supports name, photo, description, price, category, availability, and featured status. Keep product data separate from presentation code (for example, src/data/). Sample data must be clearly labeled as demonstration content. Never show invented prices as real prices.

## Ordering experience
Build a usable cart:
- Customer selects Moca or Camuy.
- Browse products and choose quantities.
- Add/remove items and update quantities.
- Calculate subtotal accurately.
- Review order before submission.
- Collect customer name, telephone, location, pickup date/time, and special instructions.

### WhatsApp order
Prepare a URL-encoded message containing customer details, selected location, products, quantities, subtotal, and notes. Proposed destination, only after owner confirms WhatsApp activation: https://wa.me/17878770477.

Opening WhatsApp is not proof that an order was submitted or confirmed. The customer must send the message and the business must confirm availability.

### Online order request
Build an online order-request flow using a backend and persistent database (Supabase is one option) for real submissions. If credentials are unavailable, provide clearly labeled demo mode and do not pretend an order was saved or sent. Do not implement card payments until the owner selects and configures a payment provider.

## Locations
Create independent Moca and Camuy location cards. Each needs confirmed address, its own Google Maps directions link, confirmed opening hours, telephone, and order action. Keep details in a central editable configuration file. Never reuse one location's address or map link for the other.

## Social media
Instagram: https://www.instagram.com/supreme_donutss/
Facebook: https://www.facebook.com/share/19x8SWwEe2/

Add clear social links. Do not scrape Instagram or Facebook. If an official Instagram feed integration is not configured, show the supplied business-photo gallery and a link to Instagram.

## Motion and interaction
Use Framer Motion for restrained, polished motion: hero entrance, scroll reveals, subtle image movement, product hover effects, smooth navigation, cart transitions, mobile-menu animation, and button feedback. Avoid excessive bouncing, flashing, or distracting motion. Respect prefers-reduced-motion.

## Suggested stack
- React
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

Use a backend such as Supabase only when needed for persistent orders and administration. Keep secrets in environment variables; never expose private service keys in frontend code.

## Future administration
Prepare the architecture for an authenticated admin dashboard to manage products, photos, categories, prices, availability, orders/statuses, both locations/hours, and promotional banners. Do not expose admin tools publicly or create fake controls that appear to save changes when they do not.

## Quality, accessibility, and SEO
- Mobile-first, responsive on Android, iPhone, tablet, and desktop.
- Accessible labels, keyboard navigation, and sufficient contrast.
- Optimized images, lazy loading, and fast loading.
- SEO title, description, Open Graph metadata, and local-business structured data using only confirmed information.
- No broken links, dead buttons, fake checkout success, or console errors.

## Claude Code workflow
Before changing files:
1. Inspect the repository and existing code.
2. Inspect supplied images and identify the original logo.
3. Report the current project structure and whether the app runs.
4. Present a short implementation plan.
5. Preserve working code and avoid destructive rewrites.

Implement in small, testable phases:
1. Design system and responsive homepage.
2. Menu and product data.
3. Gallery and About section.
4. Moca and Camuy location sections.
5. Cart and WhatsApp order preparation.
6. Online order-request backend, only when credentials/configuration are available.
7. Responsive, accessibility, and functional testing.

After each phase, run the project and relevant tests, fix errors, summarize files/features changed, and list remaining owner inputs.

## First task
Inspect this repository before coding. Do not overwrite existing files. Report:
- What is already present
- What is missing
- Whether the app currently runs
- Which supplied images are available
- The next safe implementation steps

Then begin Phase 1 after presenting the plan. Do not stop at a homepage mockup; implement working features possible with the available information and clearly identify anything blocked by missing details or credentials.
