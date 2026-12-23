# Demo pass: real-life detail (22 December 2026)

**Problem.** The demos looked clean and interchangeable: opening, three cards, reviews with stars, questions, closing button. The copy could belong to any firm.

**Rules from now on**

1. The first screen states facts: street, price, hours, or how you pay.
2. Every demo says something a business would normally hide: a waiting time, a refusal, a drawback.
3. No invented reviews on demo home pages. On a client's site the slot holds their own Google rating with a link.
4. One tool per trade that would make no sense on another site.
5. Fewer sections, in an order that fits the trade. No shared closing banner.

| Demo | On the first screen | Only here | Friction stated |
| --- | --- | --- | --- |
| Scheermes, barber | €32, walk-ins until closing minus 30 min, card only, car park | Note taped to the door | No cash, house rules |
| Kruin, hair | Address, closed days, prices by length | Team list with waiting times and what each stylist refuses | Black to blonde takes two or three visits |
| Studio Glans, nails | €40, second floor, card or Tikkie | House facts and directions | 38 steps, no lift, late cancellation costs half |
| Kern, trainer | €65 an hour, parking, 24-hour rule | "Not for you if" list | Closed on Sunday, no supplements |
| Kwast & Kleur, painter | Two people, one van, first free week | Projects with cost and what went wrong | No jobs under a day, no wallpaper |
| Bron, plumber | Call-out and hourly price | Four sample receipts, labelled as examples | Evening rate, jobs you can do yourself |
| Mos, florist | Street, auction days, why Monday starts at noon | Month-by-month flower chart | No peonies in December |
| Pluis, groomer | Price, four or five dogs a day | Regulars with handling notes | Late means no slot |
| Adem, yoga | €18, twelve mats | Door locks when class starts | Cold floor, no shower |
| OKTAN, garage | Gate, price, waiting time | Repair board and number plate | Parking, storage fee, deposit after two missed visits |
| Kołodziej, garage | 150 zł diagnosis, about a week's wait | Question, one-word answer table | No bodywork, no DPF removal |
| Kontur, estate agent | Commission, who pays | A drawback on every listing | Office without a lift |
| Prolog, café | Street, price, buns gone before ten | Chart of what runs out when, with the current time | Laptops until noon |
| Ogrodowa 3, restaurant | Days, main course price, phone hours | Floor plan: pick a table and read what is wrong with it | Steps at the door, corkage, no children's menu |

**What still needs a real client.** Photos of the actual team and shop, the real Google score, the real address and licence numbers. The demos use licensed stock photos; the bar at the top says the business and its details are made up.

**Offer.** One founding offer everywhere: free preview, nothing upfront, first 3 clients per country. Netherlands €500 + €50 a month, UK £500 + £50, Poland 1000 zł + 99 zł. The monthly fee covers hosting, updates, security and small changes, runs for at least 6 months and starts on the 1st of the month after the free trial weeks. The client pays the domain. Polish pages show only zł, Dutch pages only euro, English pages £ with a switch to €. The regular packages, the care plan and the half-and-half payment are gone. Prices live in `src/data/offer.js`.

**Removed pages.** `/free-website/`, `/pl/darmowa-strona/`, `/nl/gratis-website/` and `/calc/` redirect to the pricing page. The About pages redirect home until there is a real portrait. The restaurant's sample reviews and OKTAN's invented team page redirect to their home pages.

## Portfolio cards, seen as a client

**Main finding.** On a phone, each card showed a whole computer screen squeezed to phone width. The headline was unreadable, so there was no reason to tap.

**Now.** Phones show the phone version of each site (`public/img/sites/phone/`), at a size where headline and price can be read. Computers show a smaller screen, so the text is larger. Trades are mixed, so two dark or two beauty sites no longer sit side by side.

| Card | Why an owner would scroll past | Change on the site itself |
| --- | --- | --- |
| Scheermes | Dark, and a shave under a haircut headline | Barber cutting hair in a warm, busy shop |
| Ogrodowa 3 | Stern chef, no food | Chef finishing a plate, food visible next to the headline |
| Kontur | Dark flat, people from behind | Bright living room |
| Pluis | Dog hidden under the buttons on phones | Dog in a towel first, right under the headline |
| Kołodziej | No picture on phones, thin line drawing | Painted car, moved up under the headline |
| Studio Adem | Pale, washed-out frame | Stronger colour and contrast, no cut-off heads |
| Bron | White haze over the photo, headline cut off on the card | Clearer photo, shorter on phones |
| Kruin, Prolog | Headline below the fold of the card | Shorter photo on phones |
| Kern, Mos, Studio Glans, Kwast & Kleur, OKTAN | Works | New card image only |
