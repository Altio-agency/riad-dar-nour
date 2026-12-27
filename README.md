# The Courtyard — boutique riad website template

A reusable website for riads, guesthouses and small boutique hotels (5–30 rooms). It ships with a fictional property, **Riad Dar Nour** in Marrakech, written in a warm, high-end voice and translated into English, French, Spanish and Arabic (full RTL).

The concept, _The Courtyard_, is the experience of walking into a riad: you come in from a quiet indigo street, through an arch, into light. Arched frames, zellige line patterns, lime-plaster grain and slow mashrabiya light carry that idea through the site.

**Stack:** Next.js 16 (App Router), React 19, TypeScript, SCSS Modules, next-intl 4, Express 5, Prisma 7. There are no UI kits or icon libraries; every component is custom. Needs Node.js 22.18 or newer.

```bash
npm install
npm run dev                              # http://localhost:3000
npm run setup -- your@email.com          # optional: turns on the admin at /admin
npm run check                            # types, rules, translations, tests
npm run build && npm start
```

**More:** [Use the admin](docs/ADMIN.md) · [Put it online](docs/DEPLOY.md) · [Security](docs/SECURITY.md) · [Testing](docs/TESTING.md) · [Decisions](docs/decisions.md) · [Photo credits](CREDITS.md)

---

## Rebrand for a new property

For a new property you change three places: **`config/`, `data/` and your photos**. You never need to touch components or pages.

### 1. `config/site.config.ts`: identity and behaviour

| Key                                                  | What to change                                                                                                                                              |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`, `shortName`, `url`, `tagline`, `description` | Property name, production domain, SEO description (localised).                                                                                              |
| `logo`                                               | `wordmark` and `sub` for the drawn arch logo, or `src: '/logo.svg'` for an image logo.                                                                      |
| `contact`                                            | Email, phone, **WhatsApp number (digits only, international)**, address, GPS coordinates.                                                                   |
| `social`                                             | Instagram, Facebook, Pinterest, TikTok, YouTube, Tripadvisor links.                                                                                         |
| `map`                                                | Google Maps embed URL (_Share → Embed a map_) and directions link.                                                                                          |
| `hotel`                                              | Star rating, room count, check-in/out times and price range (used in schema.org).                                                                           |
| `booking.mode`                                       | `'enquiry'` uses the built-in form (email + WhatsApp). `'widget'` embeds your booking engine.                                                               |
| `booking.widget.url`                                 | Beds24, Cloudbeds or Lodgify URL with `{checkIn}` `{checkOut}` `{adults}` `{children}` placeholders (examples in the file).                                 |
| `booking.enquiryEndpoint`                            | Your own form service. Empty: enquiries go to the admin when a database is set, otherwise the guest gets WhatsApp and email buttons with the message ready. |
| `demo`                                               | `true` while contact details are examples: shows a notice. Set it to `false` for a real property.                                                           |
| `currency`                                           | Base currency of your prices, the currencies offered in the switcher, and exchange rates.                                                                   |
| `offerPopup`                                         | `enabled: true/false`, which offer it shows, the delay, and how many days it stays hidden after a guest dismisses it.                                       |
| `newsletter.endpoint`                                | POST endpoint for the footer newsletter (Mailchimp or Brevo form action, or your own API).                                                                  |
| `navigation`                                         | Which pages appear in the navbar, the full-screen menu and the footer.                                                                                      |

### 2. `config/theme.config.ts`: colours, fonts, shape

- **Colours** come in two palettes: `light` (daylight) and `evening` (dark mode). Components only use the **semantic tokens** (`canvas`, `surface`, `ink`, `accent`, `accent-text`, `line`, `glow`…), so changing a hex value restyles the whole site. Keep `ink-soft` and `accent-text` at WCAG AA contrast against `canvas`.
- **Fonts:** change the names here _and_ the imports in `lib/fonts.ts` (next/font needs static imports).
- **Radius, max width, texture:** `texture.grain` controls the plaster grain; `texture.pattern` sets the default zellige opacity.

Tokens become CSS variables (`lib/theme.ts`). Styles read them with helpers such as `color(canvas)` or `color(accent-text, 0.8)` from `styles/abstracts`, so they switch automatically between the two modes.

### 3. `data/`: content

| File                                                  | Contains                                                                                                                                                           |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `images.ts`                                           | The photo library. Put your own photos in `assets-src/photos`, then make the web sizes with `npm run images`.                                                      |
| `rooms.ts`                                            | Rooms: slug, name, story, photos, view, bed, capacity, size, **direct price**, **OTA price** (for the comparison), amenities, highlights.                          |
| `experiences.ts`, `offers.ts`, `faq.ts`, `gallery.ts` | Exactly what they say.                                                                                                                                             |
| `reviews.ts`                                          | Sample reviews, labelled as samples. Replace them with real ones, then set `reviewsAreSamples` to `false`. Add platform ratings only with the real score and link. |
| `content.ts`                                          | All page copy: metadata, hero, story, restoration, dining menu, book-direct perks, walking directions, CTA, footer line.                                           |

Every property-specific string is a `LocalizedText`:

```ts
{ en: 'Rooftop', fr: 'Terrasse', es: 'Azotea', ar: 'السطح' }
```

Only `en` is required. A missing translation falls back to English, so you can launch in one language and translate later.

### 4. `messages/*.json`: interface labels (optional)

These are generic UI strings ("Book now", "Check-in", amenity names…) that rarely change between properties. The component label types come from `en.json`, so TypeScript flags any missing key.

---

## Adding or removing a language

1. Add the code to `locales` in `types/index.ts` and a name in `i18n/routing.ts` → `localeNames`.
2. Create `messages/<code>.json` (copy `en.json`).
3. Add `<code>: '…'` to the `LocalizedText` values you want translated. Untranslated ones fall back to English.
4. For a right-to-left language, extend `isRtl()` in `lib/utils.ts`.

URLs use the `as-needed` prefix: English at `/rooms`, French at `/fr/rooms`. Change `defaultLocale` in `i18n/routing.ts` to make another language the unprefixed one.

---

## Project structure

```
app/
  [locale]/
    layout.tsx            Navbar · Footer · WhatsAppButton · StickyMobileBookingBar · BookingPanel · OfferPopup
    page.tsx              Home
    rooms/page.tsx        rooms/[slug]/page.tsx
    experiences/  dining/  about/  gallery/  location/  offers/  contact/  faq/
    not-found.tsx         [...rest]/page.tsx (localised 404)
  sitemap.ts  robots.ts  icon.svg  globals.scss
  admin/                  The admin (English, not indexed)
components/
  layout/     Navbar, MobileMenu, Footer (+NewsletterForm), LanguageSwitcher, CurrencySwitcher, ThemeToggle
  sections/   HeroSection, PageHeader, StorySection, RoomsPreview, ExperiencesSection, DiningSection,
              ReviewsSection, LocationSection, GallerySection, OffersSection, BookDirectSection,
              CtaSection, FaqSection, ContactSection, WalkingDirections
  booking/    BookingBar, StickyMobileBookingBar, BookingPanel, AvailabilityForm, PriceComparison, BookButton
  rooms/      RoomCard, RoomGrid, RoomFilters, RoomsExplorer, RoomGallery, AmenitiesList, SimilarRooms, RoomOverview
  ui/         Button, ArchFrame (+ArchDivider), SectionTitle, Container, Badge, Modal, Lightbox, Accordion,
              DatePicker (+Calendar), GuestSelector, ZelligePattern, ImageReveal, Reveal, Rating, Price, Icon
  admin/      Screens of the admin
  shared/     WhatsAppButton, OfferPopup, MapEmbed, SocialLinks, Logo, JsonLd
  providers/  ThemeProvider, CurrencyProvider, BookingProvider
config/       site.config.ts, theme.config.ts
data/         rooms, experiences, reviews, offers, faq, gallery, images, content
i18n/         routing, navigation, request
lib/          seo, currency, utils, theme, fonts, hooks, labels, i18n, routes
messages/     en, fr, es, ar
types/        index.ts (domain types), labels.ts (UI label types)
server/       API: sign-in, enquiries, prices, limits, mail (Express)
pages/api/    Hands every /api address to server/
prisma/       Database tables for SQLite and MySQL
styles/       SCSS helpers and reset
tests/        unit, api, e2e
scripts/      setup, checks, images, package
proxy.ts      next-intl locale routing (Next 16 "proxy", formerly middleware)
```

### Component conventions

- Each component lives in its own folder (`Component.tsx` + `index.ts`) and exports its props interface.
- All content arrives through typed props. UI strings come in through a required `labels` prop.
- Pages only assemble components: they resolve localised data with `resolve(data, locale)`, then pass plain strings down.
- Layout uses logical properties (`margin-inline-start`, `inset-inline-end`), so the right-to-left version works by itself. Directional icons mirror automatically.
- Animations are CSS only. All of them switch off when the visitor asks for less motion.

---

## Booking flow

Every **Book now** / **Check availability** button opens the same `BookingPanel` through `BookingProvider`. Dates, guests and the room choice are shared between `BookingBar` (hero, tablet and up), `StickyMobileBookingBar` (phones), `AvailabilityForm` and the panel.

- **Enquiry mode:** the enquiry goes to your form service or to the admin. Success is shown only after the server confirms it. Without either, the guest gets WhatsApp and email buttons with the message already written.
- **Widget mode:** the panel embeds your booking engine in an iframe, with the guest's dates and party already in the URL.

`PriceComparison` and `BookDirectSection` compare each room's `price` and `otaPrice` and list the book-direct perks from `data/content.ts`.

---

## SEO, performance and accessibility

- `generateMetadata` on every page (`pageMetadata()` helper) gives a canonical URL, hreflang alternates for every language plus `x-default`, Open Graph and Twitter cards.
- schema.org JSON-LD: `Hotel`, `HotelRoom` + `Offer` on room pages, an `Offer` list, `FAQPage` and `BreadcrumbList`.
- `sitemap.xml` (with language alternates) and `robots.txt` are generated.
- All public pages are pre-rendered and refreshed after 5 minutes. next/image serves AVIF/WebP with `sizes` tuned per slot. The Google Map is click-to-load, so it costs nothing until a guest asks for it.
- Accessibility: skip link, visible focus rings, focus-trapped dialogs that close with Escape, a keyboard-navigable calendar (arrow keys mirror in RTL), ARIA on the accordion, carousel and filters, alt text on every image, and colour tokens chosen for WCAG AA.

---

## Design notes

- **HeroSection:** a sticky, full-height courtyard image (or a muted MP4 via `hero.video`) seen through an arch `clip-path` that widens into a full-bleed view as you scroll.
- **ArchFrame:** `round`, `pointed` and `horseshoe` arches (SVG `clipPath` in bounding-box units), with an optional brass outline. Also used for buttons (`shape="arch"`) and dividers (`ArchDivider`).
- **ZelligePattern:** an eight-point-star interlace drawn in SVG; keep it at 3–8% opacity.
- **Textures:** `.plaster` (warm wash + SVG grain) and `.mashrabiya-light` (lamp glow masked through a star lattice, drifting slowly) as mixins in `styles/abstracts/_textures.scss`.
- **Evening mode:** an indigo base, brass accents and flickering lamp glows. It follows the OS setting until the guest chooses.

Demo photos come from Unsplash and are listed in [CREDITS.md](CREDITS.md). Replace them with the property's own photos before launch.
