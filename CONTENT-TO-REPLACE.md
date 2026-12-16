# Replace before sending to a real salon owner

This is a **generic pitch/demo site** for any men's grooming salon or barbershop — brand name "menSALON" is a placeholder shell, not any real business. Use it as a reusable structure to show prospective clients, then swap in each client's real identity before presenting it as "their" site.

## Identity
- [ ] Brand name "menSALON" → real salon/barbershop name
- [ ] Area/city (currently generic "[Area], [City]") → real location
- [ ] Logo mark (currently a simple SVG monogram) → real logo if they have one
- [ ] Address in Visit section → real address
- [ ] Phone/WhatsApp number `+91 98765 43210` (appears in index.html hero, membership CTA, floating button, visit section, and `WHATSAPP_NUMBER` in script.js) → real salon number
- [ ] Map embed (currently a generic city search) → real pinned location

## Fabricated stats (hero + about) — replace with real numbers or remove
- [ ] "8+ yrs in the neighborhood"
- [ ] "10,000+ regulars"
- [ ] "12 expert barbers"
- [ ] "4.8★ Google rating"

## Images
All photos are stock images from Unsplash (hotlinked), used only to show how the layout looks with real photography. Replace every image with the salon's own:
- Hero background, About photo
- Gallery grid (8 photos)
Ideally: real interior shots and real barber/work photos (with client consent for any face shots).

## Services & pricing (script.js → SERVICE_CATEGORIES)
All service names, durations and "starting at ₹" prices are realistic placeholders based on market research (not copied from any specific real brand's menu or pricing). Confirm real services and prices with each client before publishing.

## Signature packages (script.js → SIGNATURE_PACKAGES)
"The Executive / The Groom / The Regular" are placeholder named-package bundles (a service combo sold at one flat price, inspired by the industry pattern of themed packages like Tommy Gun's "Tommy Shelby Package"). Replace names, included services, prices and photos with the client's real most-booked combos, or remove the section if they'd rather keep a flat service menu only.

## Membership plans (script.js → MEMBERSHIP_PLANS)
"Essential / Signature / All-Access" are placeholder tier names and prices. Replace with the client's real membership structure, or remove the section entirely if they don't offer memberships.

## Barber names (index.html, "Preferred barber" dropdown in full booking)
Rahul, Imran, Vikram, Sandeep are placeholder names. Replace with real staff names, or remove the dropdown if the salon doesn't want clients picking a barber online.

## Reviews
All three testimonials are clearly placeholder (and labelled as such on the card). Replace with real reviews/screenshots once available — never invent fake ones for a real business.

## Booking behavior (by design, no backend)
Both booking flows (Quick Request and Full Appointment Booking) end by opening a pre-filled WhatsApp message to the salon's number — there is no live calendar, no real slot-blocking, and no database. This matches how most local barbershop chains actually operate: a lead form plus a human callback/WhatsApp confirmation, not live booking. If a client later wants true real-time slot booking with staff calendars, that's a separate, bigger build (e.g. integrating a booking engine or building one with n8n + a calendar).

## Originality note
All service names/prices, membership tiers, barber names and reviews on this site are original — written for this generic template, not copied from Boardroom Salon, Floyd's 99, Tommy Gun's or any other real brand's site, menu, pricing or testimonials. Prices are realistic-but-invented, deliberately spread from low (₹99 line-up) to high-end (₹1,299 highlights / ₹2,999 membership) so the price list reads like a real salon's, not a flat placeholder list. The layout/structure pattern (hero → about → services → membership push → gallery → reviews → booking → visit) mirrors common conventions seen across the men's grooming category, which is standard industry practice, not brand copying.
