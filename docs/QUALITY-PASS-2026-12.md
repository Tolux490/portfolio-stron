# Quality pass, December 2026

This was a quality refactor of vervostudio.com and its concept demos, done mobile first. Nothing was redesigned.
It follows the review "Vervo Studio review and Claude Code prompt" (19 Dec 2026), in the order P0, then P1, then P2 where there was time.
Branch: `claude/beautiful-goodall-9kpwnu`.

## P0: across the whole site

| Item | Status | What changed |
| --- | --- | --- |
| Loader at most once | Done | Hub preloader removed. `Curtain` no longer runs on demos. |
| Counters show the true value | Done | The HTML holds the real number and animation starts from 70% of it. The `/websites` count is computed from `SITES.length`. |
| Motion and 3D | Done | No 3D `.phead` stages at 899 px wide or less. Bottle3D removed from Ogrodowa 3. All final text is in the HTML. `prefers-reduced-motion` is respected. |
| Floating language pill and stacked sticky bars | Done | `DemoLang` is now a concept ribbon at the top with NL/EN/PL in it. Fixed headers sit under it (`data-cb`). Phones get one CTA pair (the header button is hidden below 1000 px) with safe-area padding. |
| Empty heroes | Done | New hero photos for Scheermes, Kern, Kwast & Kleur, Bron, Mos, Adem and Kołodziej. Overlays lightened on Ogrodowa 3 and OKTAN. Kontur gets buyer and seller CTAs plus a photo. |
| Invented trust signals | Done | Every star rating, review count, `aggregateRating`, "since 20xx" and "120+ clients" is removed. KvK/BTW placeholders are removed. NIP renders only when filled in. |
| Concept ribbon on every demo | Done | One line ("business, prices and reviews are made up") with a link back to Vervo. |
| Booking validation | Done | Blocks past dates, closed days, the last slot before closing and the notice period (restaurant, OKTAN). Forms say "request, not confirmed", show the cancellation policy, and pass on the chosen plan or estimate. `demoForm` checks phones have 9+ digits and required boxes are ticked, and sets `aria-invalid`. |
| Medical wording (Kern, Adem) | Done | No "pain-free" or kg claims. Coach and teacher qualifications added. Each page has a "not medical treatment, see your GP or physio" line. Kern's intake form has a health field and a disclaimer. |
| Reviews | Done | Every review block is labelled as a sample (`rNote` / "Sample review") and has no stars. |
| Em dashes in copy | Done | 132 lines cleaned. |

## P1: per site

| Site | Done |
| --- | --- |
| Hub | Preloader removed. Real counters. Facts card replaces the JSON gimmick. Phone proof row with real phone screenshots. 3-field contact form. Fiches labelled "App". All 39 thumbnails regenerated without the ribbon. |
| Scheermes (barber) | New hero. One CTA pair. Booking wording and validation. |
| Kruin (hair salon) | "Since 2014" and the rating line removed. Patch-test message in their place. |
| Studio Glans (nails) | Rating removed. Booking request wording. |
| Kern (trainer) | Honest stats (1 on 1, 30 min intake, 4 weeks). Results rewritten without numbers. Credentials, BLS, liability insurance. Quiz plan carried into the intake form. Health field. Phone validation. |
| Kwast & Kleur (painters) | New hero. "Sikkens and Sigma, start in 3 to 6 weeks" replaces the rating. SVG icons. |
| Bron (installer) | Proof row is now 24/7, €65 call-out fee and 12-month guarantee. Clear emergency vs online booking line. Photo upload. New hero. |
| Mos (florist) | Hand-tied bouquet hero. Bouquet preview changes with mood and size. Time slot for "tomorrow". Same-day cut-off. Substitution note. Total rendered server-side. The Mother's Day item is now evergreen. |
| Pluis (groomer) | Groomer identity instead of a rating. Policies (matting, nervous dogs, puppies, fleas, vaccinations). Current coat state, photo upload and a required vaccination box. Request wording. |
| Adem (yoga) | Class count computed from the timetable (18). Teacher qualifications. Light, readable hero. Disclaimer. Softer back-pain review. |
| Ogrodowa 3 (restaurant) | Fraunces serif, less tight tracking. Lighter veil. Bottle3D removed. Prices in `zł`. Score panels removed. Allergens and VAT note. Reservation policy (deposit, 24 h cancellation, request wording) and date validation. |
| Prolog (café) | Greeting follows the time of day. Bake time tied to opening hours. Bean origins and allergens. Sample review notes. |
| OKTAN (car service) | Trust strip is 24 months, free estimate, 24–48 h and courtesy car. Polish "przegląd" naming. Plate field. Date and time validation. Estimate approval note. |
| Kołodziej (workshop) | Dark-on-dark palette replaced by warm light grey. New hero. "Since 2011" removed. Concrete facts (150 zł diagnosis credited, 12 months, HV). Estimator shows a server-side default. |
| Kontur (real estate) | Buyer and seller CTAs with a hero photo. "41 days median" removed. Valuation request section. |
| Fiches | Separate repository, so only the hub card label was in scope. |
| Lab | "What this shows" box with a contact link on all 5 pages. Sticky first table column on phones. Charts have `role="img"` and labels. |

## Deliberately left alone

These were kept as they are:

- Price transparency, every niche tool, and live open and today logic.
- Trilingual routes, local copy and the sticky call/book bars on trades and beauty demos.
- The OKTAN about page story ("opened in 2007"). It is narrative rather than a trust badge, and the ribbon labels the site as a concept.
- Every typeface pair except Ogrodowa 3's serif. Overall layouts too, since this was not a redesign.
- `.example` email domains. `.example` is reserved (RFC 2606) and can never reach a real inbox, which makes it safer than a realistic-looking address.

## Tests run

- `npm run build` passes: 91 pages, only the known sql.js warnings.
- Screenshots of 22 routes at 390×844 and 1440×900:
  - no page errors,
  - no horizontal scroll.
- Flow tests, with a fake clock set to Tue 15 Dec 2026 11:20:
  - **Kern:** the quiz goal reaches the form, a short phone number is blocked, and a valid submit works.
  - **Mos:** server-side €45, the preview swaps image and scale, the "tomorrow" slot line appears, and the total updates to €65.
  - **Pluis:** the estimate is carried over, submit is blocked without the vaccination box, and goes through with it.
  - **Kruin and Glans:** booking steps work.
  - **Prolog:** greeting at 01:44, 09:10, 15:00 and 20:00.
- Before and after contact sheets for mobile and desktop are kept outside the repo and were sent with the hand-off.

## Known gaps

- **No portrait of Anthony on the hub.** This is on purpose, under the no-face brand rule. The about section stays text only.
- **No new licensed photography.** Only images already in the repo were reused. The Kontur house does not look Polish. The Kern coach is a stock photo. Neither Kontur nor Bron has team portraits.
- **Placeholder phone numbers remain.** Examples: `043 000 00 00` and similar zero-filled numbers in the NL demos, and `+48 123 456 789` in the PL data. Swapping in realistic numbers could reach real people, so they stay until a real client supplies theirs.
- **Addresses have no house numbers.** They name a street and area only.
- **No real testimonials yet.** All reviews are labelled as samples.
- **P2 not done:**
  - Kwast room-tint swatch preview.
  - Studio Glans macro nail preview.
  - Full review of the Kołodziej gallery.
- **Fiches** is out of scope because it lives in another repo.

## Turning a demo into a real client site

1. **Business data**
   - Polish sites: `src/data/firmy.js`. Fill in `name`, `phone`, `email`, `address`, `hours` and `nip`. The NIP line appears on its own once `nip` is set.
   - Dutch demos: the data sits at the top of each `src/demos/Name.astro`.
   - Add KvK/BTW to the footer only when the client gives real numbers.
2. **Copy:** edit the `T` dictionary (`nl`, `en`, `pl`) in the demo file. Keep each language written natively and avoid gendered Polish forms.
3. **Photos:**
   - Replace the files in `public/img/<slug>/` and keep the file names. Use WebP, 1800 px wide at most, 1000×1500 for portraits.
   - Use the client's own work, hands and premises in the right country.
   - Update the `alt` text.
4. **Remove concept markers:**
   - Delete `<DemoLang />` and keep a plain language switch.
   - Remove the `noindex` meta.
   - Delete every `rNote` key, `.rnote` paragraph and "Sample review" label once real reviews are pasted in.
   - For Google reviews, fill in `GoogleReviews.astro` with real quotes. Add a rating only if it comes live from Google.
5. **Trust facts:** replace the guarantee, fee and response time with numbers the client confirms in writing. Do not add star ratings or "since" years unless they are real.
6. **Forms:**
   - Set the client's form endpoint (`formKey` in `firmy.js`, or the form action).
   - Check the booking rules (opening hours, closed days, notice period, deposit) match the client's real policy.
7. **Contact:** put the real phone into the `tel:` links and the mobile bar.
8. **Final checks:**
   - Rebuild the hub thumbnails (`public/img/sites/<slug>-{nl,en,pl}.webp`, 960×600).
   - Run `npm run build`.
   - Check at 320, 375, 768 and 1440 px.

## Design pass (December 2026, second round)

Goal: demos that look hand made, not built from one template. Each site now has its own identity and one signature detail tied to its trade.

| Demo | What changed | Signature detail |
| --- | --- | --- |
| Scheermes (barber) | Full redesign: ink and bone palette, Newsreader serif, editorial layout | Split-flap board with each barber's next free time; paper appointment card that gets stamped on booking |
| Kern (trainer) | Full redesign: chalk and graphite, Archivo wide | Example 12-week squat chart that draws itself, with a week slider |
| Kontur (real estate) | Honest claims (seller pays commission, no "41 days" median), team monograms, drawn office map | Purchase cost calculator: PCC, maximum notary fee + VAT, court fees, copies |
| Kołodziej (mechanic) | Dark hero with the photo visible | "Where is the noise?" technical drawing; each spot adds the job to the estimate |
| Adem (yoga) | Own studio photo for the first lesson, distinct teacher names | Breathe-along guide (4 in, 4 hold, 6 out) |
| Bron (plumber) | One palette instead of neon orange, royal blue and navy: warm paper, slate ink, copper accent (copper like the pipes); bottom call bar icon fixed | Problem picker that says what to do now, rough cost and how fast |
| OKTAN (garage) | Services as a numbered index instead of an icon grid; reviews without avatar cards | Pit-wall board with repair status per bay (marked as an example) |

Shared, all demos (via `DemoLang` and `DemoPrivacy`):
- Privacy dialog (`src/components/DemoPrivacy.astro`) on every demo with a contact form; a consent line is added automatically to forms that ask for name, phone or email.
- Form errors shake the form and focus the first bad field (`demoForm` in `src/scripts/demo-kit.js`).
- Safety net: visible focus ring where a demo sets none, `[hidden]` always hides, no sideways page scroll.
- `twitter:card` on every demo.

Checks: build OK; flow tests barb, kern, kruin, glans, mos, pluis pass; all demos at 390 px have no horizontal scroll and no page errors.
Known gap: photos are still the repo stock set. Searching for new photos was blocked in this session.
