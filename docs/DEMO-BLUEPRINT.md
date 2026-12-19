# Demo site blueprint

How a Vervo niche demo is put together. It is taken from the demos that sell best in person
(Scheermes, Kwast & Kleur, Studio Glans, Kern). Follow the structure; change everything you can see.

## The rule that matters most

A business owner should open the demo on their phone and think "that's my kind of shop",
not "that's a template". So every demo gets its own:

- **Typeface pair** that nobody else on the site uses (see the table below).
- **Hero composition**: split, full-bleed photo, photo in a shape, centred over a photo, etc.
- **Headline in one style.** No "normal line + italic line" pairs, no two-tone half sentences,
  and not every headline as two short sentences with full stops. Write it the way the owner would say it.
- **One tool that only makes sense for that trade** (the reason the demo exists).

## Sections, in this order

1. **Header**: logo as text (no image needed), 3–5 anchors, one action button. Sticky.
2. **Hero**: what they do + where, one sentence of proof, primary action (book / call / quote),
   secondary action (prices / the tool). Live open status or response time where it fits.
3. **Trust strip**: 3–4 short facts the owner can back up: guarantee, call-out fee, response time,
   qualifications, brands used. No star ratings, review counts, "since 20xx" or customer totals
   in a concept: those read as invented. Counts that come from the page's own data (classes per
   week, listings) are computed from that data, not typed in.
4. **The niche tool**, early on the page:
   - booking flow with real steps (barber, nails, yoga),
   - price calculator with sliders or choices (painter, groomer, installer),
   - picker or builder with a live preview (nail colours, bouquets),
   - short quiz that recommends a product (trainer).
   The tool's result always ends in the contact form, pre-filled.
5. **Prices**: plain list or cards, real-looking numbers, what's included. Use the locale's format
   (`€ 45`, `45 zł`). Any total the tool shows is rendered server-side too, so it is there before JS.
6. **Work**: horizontal photo strip with captions (place, time taken, result).
7. **Reviews**: 2–3, first name + area, specific details (a day early, no paint on the floor).
   No stars. Each block carries the `rNote` line ("Sample review: this is a concept site")
   until the client has real reviews; then delete the note and paste the real ones.
8. **Practical**: opening hours with today highlighted, address, map loaded on click.
9. **Contact form**: name, phone, one question about the job. Demo box after sending.
   Bookings are worded as a *request* ("we confirm by phone"), never as confirmed. Validate the
   date against opening hours: no past dates, no closed days, last slot before closing, minimum notice.
   State the cancellation policy next to the button. `demoForm` already checks phone length
   (9+ digits) and required checkboxes.
10. **Footer**: address, hours, "concept website by Vervo Studio" link. No KvK/BTW/NIP placeholders:
   render them only when the field is filled (`{biz.nip && <> · NIP {biz.nip}</>}`).
11. **Mobile bar**: call + main action, fixed at the bottom, with `env(safe-area-inset-bottom)` padding.
   It is the only CTA pair on phones: hide the header button below 1000 px (`.hd__cta{display:none}`).
   Icons are inline SVG, never emoji (☎ renders differently on every phone). Icon-only links get an `aria-label`.

## Languages

- NL first for Dutch businesses, EN and PL next to it. Pages live at `/slug/`, `/slug/en/`, `/slug/pl/`.
- Write each language on its own. Don't translate word for word; say it the way a local shop would.
- Polish: avoid forms that assume the visitor's gender.

## Code

- One file per demo in `src/demos/Name.astro` with a `T` dictionary (`nl`, `en`, `pl`).
- Pages: `src/pages/slug/index.astro`, `src/pages/slug/en/index.astro`, `src/pages/slug/pl/index.astro`.
- Shared helpers in `src/scripts/demo-kit.js`: `reveal`, `openStatus`, `markToday`, `mapOnClick`,
  `demoForm`, `euro`, `readCfg`. Pass data to the script as JSON in `<script type="application/json" id="cfg">`.
- `<DemoLang links={…} />` at the top of `<body>`. It is the concept ribbon: one line saying the business,
  prices and reviews are made up, plus the NL/EN/PL switch. It sets `--cb-off` on `<html>`; give fixed
  headers `data-cb` and `top: var(--cb-off, 0)` so they sit under it. No `<Curtain />` on demos.
- Motion: animate `transform` and `opacity` only, keep final text in the HTML, and honour
  `prefers-reduced-motion`. No 3D canvas over text on phones.
- Health, fitness and beauty copy: no cure or result claims ("pain-free", "-10 kg"). Add the
  "not medical advice, check with your GP" line where people might expect it.
- `noindex` on every demo. Photos go in `public/img/slug/` as WebP (max 1800 px wide, 1000×1500 for portraits).
- Register the demo in `SITES` (`src/data/hub-i18n.js`, with its `cat`), its texts in `T.*.sites.items`,
  the label in `Curtain.astro` (`DEMOS`), the thumbnails in `public/img/sites/slug-{nl,en,pl}.webp`
  (960×600) and the URLs in `public/sitemap.xml` if wanted.

## Typefaces in use

| Demo | Display | Body |
| --- | --- | --- |
| Ogrodowa 3 (restaurant) | Manrope | Manrope |
| OKTAN (car service) | Barlow Condensed | Barlow |
| Kontur (real estate) | Schibsted Grotesk | JetBrains Mono |
| Prolog (café) | Young Serif | Hanken Grotesk |
| Kołodziej (workshop) | Familjen Grotesk | IBM Plex Sans / Mono |
| Scheermes (barber) | Big Shoulders Display | Inter Tight |
| Kruin (hair salon) | Bodoni Moda | Instrument Sans |
| Studio Glans (nails) | Gloock | DM Sans |
| Kern (personal trainer) | Archivo (expanded) | Archivo |
| Kwast & Kleur (painters) | Sora | Figtree |
| Bron (installer) | Overpass | Overpass / Overpass Mono |
| Mos (florist) | Gilda Display | Karla |
| Pluis (dog groomer) | Fredoka | Nunito Sans |
| Adem (yoga) | Tenor Sans | Mulish |

## Before it goes live

- No horizontal scroll at 320, 375, 768 and 1440 px; no console errors.
- Every interactive step works in all three languages.
- The tool's result reaches the form.
- Thumbnails regenerated after any change to the first screen (capture with the ribbon hidden).
- No em dashes in copy. No phone numbers or emails that could belong to a real person.
- Seasonal copy (Mother's Day, Christmas opening) either has an end date in code or is left out.
