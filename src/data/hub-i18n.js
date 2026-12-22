// Teksty i dane strony Vervo Studio (studio stron internetowych) w trzech językach.
// Angielski pod /, polski pod /pl/, niderlandzki pod /nl/.

export const LANGS = ['en', 'pl', 'nl'];
export const DEFAULT_LANG = 'en';

// Ceny w euro (netto). Zmieniasz tutaj, a strona wszędzie przelicza się sama.
// Oferta na start (pierwszych 3 klientów w każdym kraju) i formularz podglądu: src/data/offer.js.
export const PRICES = { packages: [900, 1800, 3000] };

// Kontakt. Puste = przycisk się nie pokazuje.
// WHATSAPP: numer w formacie międzynarodowym bez plusa i spacji, np. '31612345678'.
// KVK: numer z Kamer van Koophandel, po rejestracji musi być widoczny na stronie.
export const WHATSAPP = '';
export const KVK = '';
export const FORM_ID = '';
export const EMAIL_PARTS = ['anthony', 'vervostudio', 'com'];
export const GITHUB_URL = 'https://github.com/Tolux490';
// Profile na platformach: celowo nie pokazujemy ich na stronie studia (niższe ceny niż w pakietach).
export const FIVERR_URL = 'https://www.fiverr.com/anthony_antc';
export const UPWORK_URL = 'https://www.upwork.com/freelancers/~01eb955b99956e8023';

export const SKILLS = ['HTML · CSS · JS', 'Astro', 'Web design', 'SEO', 'Excel', 'Google Sheets', 'SQL', 'Python'];

export const CASE_MEDIA = [
  {
    video: 'video/kettle-cleanup.mp4', vw: 1280, vh: 632, poster: 'video/kettle-cleanup.webp', download: 'files/little-kettle-shop-orders.xlsx',
    shots: [
      { src: 'img/work/kettle-before-after.webp', w: 1600, h: 663 },
      { src: 'img/work/kettle-summary.webp', w: 1500, h: 436 },
      { src: 'img/work/kettle-log.webp', w: 905, h: 484 },
    ],
  },
  {
    video: 'video/bakery-tracker.mp4', vw: 1280, vh: 648, poster: 'video/bakery-tracker.webp',
    shots: [
      { src: 'img/work/bakery-form.webp', w: 840, h: 822 },
      { src: 'img/work/bakery-summary.webp', w: 1446, h: 450 },
      { src: 'img/work/bakery-orders.webp', w: 1600, h: 461 },
      { src: 'img/work/bakery-calendar.webp', w: 1600, h: 751 },
    ],
  },
];
// Strony demo: nowe (NL / EN / PL, NL pod adresem głównym) i starsze (PL / EN, PL pod adresem głównym).
export const SITES = [
  { slug: 'kapsalon', name: 'Kruin', langs: ['nl', 'en', 'pl'], base: 'nl', neu: true, cat: 'beauty' },
  { slug: 'trainer', name: 'Kern', langs: ['nl', 'en', 'pl'], base: 'nl', neu: true, cat: 'fitness' },
  { slug: 'bloemist', name: 'Mos', langs: ['nl', 'en', 'pl'], base: 'nl', neu: true, cat: 'food' },
  { slug: 'barbier', name: 'Scheermes', langs: ['nl', 'en', 'pl'], base: 'nl', neu: true, cat: 'beauty' },
  { slug: 'schilder', name: 'Kwast & Kleur', langs: ['nl', 'en', 'pl'], base: 'nl', neu: true, cat: 'trades' },
  { slug: 'restauracja', name: 'Ogrodowa 3', langs: ['pl', 'en'], base: 'pl', cat: 'food' },
  { slug: 'nagelstudio', name: 'Studio Glans', langs: ['nl', 'en', 'pl'], base: 'nl', neu: true, cat: 'beauty' },
  { slug: 'installateur', name: 'Bron', langs: ['nl', 'en', 'pl'], base: 'nl', neu: true, cat: 'trades' },
  { slug: 'trimsalon', name: 'Pluis', langs: ['nl', 'en', 'pl'], base: 'nl', neu: true, cat: 'beauty' },
  { slug: 'kawiarnia', name: 'Prolog', langs: ['pl', 'en'], base: 'pl', cat: 'food' },
  { slug: 'yoga', name: 'Studio Adem', langs: ['nl', 'en', 'pl'], base: 'nl', neu: true, cat: 'fitness' },
  { slug: 'oktan', name: 'OKTAN', langs: ['pl', 'en'], base: 'pl', cat: 'trades' },
  { slug: 'nieruchomosci', name: 'Kontur', langs: ['pl', 'en'], base: 'pl', cat: 'property' },
  { slug: 'mechanik', name: 'Serwis Kołodziej', langs: ['pl', 'en'], base: 'pl', cat: 'trades' },
];
// home page showcase: a mix of trades, in this order
export const SHOWCASE_SLUGS = ['kapsalon', 'bloemist', 'installateur', 'barbier', 'yoga', 'restauracja'];
export const SITE_CATS = ['beauty', 'food', 'fitness', 'trades', 'property'];
const siteLang = (s, lang) => (s.langs.includes(lang) ? lang : 'en');
export const siteHref = (s, lang) => { const l = siteLang(s, lang); return l === s.base ? `/${s.slug}/` : `/${s.slug}/${l}/`; };
// phones show the phone version of each site, so the headline is readable on the card
export const sitePhone = (s, lang) => `img/sites/phone/${s.slug}-${siteLang(s, lang)}.webp`;
export const siteThumb = (s, lang) => { const l = siteLang(s, lang); return s.neu ? `img/sites/${s.slug}-${l}.webp` : `img/sites/${s.slug}${l === 'pl' ? '' : '-en'}.webp`; };

export const FICHES_URL = 'https://tolux490.github.io/Fiches/';
export const LAB = [
  { href: '/lab/sales-dashboard/', img: 'img/lab/sales-dashboard.webp' },
  { href: '/lab/sql/', img: 'img/lab/sql.webp' },
  { href: '/lab/csv-cleaner/', img: 'img/lab/csv-cleaner.webp' },
  { href: '/lab/cohorts/', img: 'img/lab/cohorts.webp' },
  { href: '/lab/invoice/', img: 'img/lab/invoice.webp' },
];
export const CERTS = [
  { t: 'SQL (Intermediate)', org: 'HackerRank', date: '2026-10-23', img: 'img/certs/hackerrank-sql-intermediate.webp', w: 1200, h: 914, verify: 'https://www.hackerrank.com/certificates/2e0af8f9bf52' },
  { t: 'Python', org: 'Kaggle', date: '2026-10-23', img: 'img/certs/kaggle-python.webp', w: 1200, h: 740 },
];

export const T = {
  en: {
    ui: {
      menu: 'Menu', close: 'Close', skip: 'Skip to content',
      heroLines: ['Websites', 'that bring in', 'customers.'],
      scroll: 'Scroll',
      localTime: 'Local time',
      manifesto: 'Most customers find you on their phone. If your site is slow, hard to read or won’t let them book, they pick the next business on Google. We build sites that make choosing you the easy option.',
      chapter: 'Ch',
      sideways: 'Scroll sideways',
      cursor: { view: 'View', play: 'Play', open: 'Open', drag: 'Drag', copy: 'Copy' },
      elsewhere: 'Elsewhere',
      copyEmail: 'Copy email', copied: 'Copied!', emailMe: 'Email us', whatsapp: 'WhatsApp',
      backTop: 'Back to top',
      theme: 'Theme', themes: { paper: 'Light', mono: 'Dark' },
      sections: ['Intro', 'Work', 'Pricing', 'About', 'Contact'],
      pages: { home: 'Home', websites: 'Work', pricing: 'Pricing', about: 'About', work: 'Data projects', lab: 'Lab', free: 'Free website', contact: 'Contact' },
      pageMeta: {
        websites: { title: 'Work: concept websites for local businesses | Vervo Studio', description: 'Working demo websites for a barbershop, a hair salon, a nail studio, a dog groomer, a florist, a yoga studio, a personal trainer, painters, a plumber, restaurants, a café, car services and a real estate agency. Try them on your phone.' },
        pricing: { title: 'Website prices: founding offer from €500 | Vervo Studio', description: 'Free preview first, pay only if you want it live. Founding price for the first 3 clients per country: €500, £500 or 1000 zł, plus a small monthly fee. Regular packages from {PRICE0}.' },
        about: { title: 'About Vervo Studio, a web design studio in Maastricht', description: 'A small studio that designs and codes every website by hand. Websites in Dutch, English and Polish for local businesses.' },
        work: { title: 'Data projects: from messy file to clean report | Vervo Studio', description: 'Two data projects from start to finish: an Excel clean-up of 300 webshop orders and a Google Sheets order system for a bakery.' },
        lab: { title: 'Lab: interactive data and web concepts | Vervo Studio', description: 'Five self-initiated projects that run live in your browser: a sales dashboard, an SQL playground, a CSV cleaner, a cohort analysis and an invoice generator.' },
      },
      next: 'Next', talk: 'Let’s talk', backHome: 'Back to Vervo', opening: 'Opening',
      cube: { hint: 'Drag to spin · tap a face to enter', enter: 'Enter', pongTop: 'Bored?', pongSub: 'Play Pong', contactSub: 'Let’s talk' },
      bored: { q: 'Bored?', p: 'Take a short break: old-school Pong against the computer. First to 5 wins.', play: 'Play Pong', you: 'You', cpu: 'CPU', win: 'You win!', lose: 'The computer wins.', again: 'Play again', hint: 'Move with your mouse, finger or the ↑ ↓ keys', sound: 'Sound', start: 'Tap or press space to serve' },
      handmade: 'Designed & built by hand. No templates.',
    },
    meta: {
      ogLocale: 'en_US',
      title: 'Vervo Studio | Websites for local businesses, Maastricht',
      description: 'Custom websites for restaurants, salons, trainers and tradespeople in Dutch, English and Polish. Free preview first, pay only if you want it live.',
      ogTitle: 'Vervo Studio | Websites that bring in customers',
      ogDescription: 'Fast, custom websites for local businesses. See the demo sites and the prices.',
    },
    schemaDesc: 'Web design studio in Maastricht: fast, custom websites for local businesses.',
    jobTitle: 'Web design studio',
    navLabels: ['Work', 'Pricing', 'About', 'Contact'],
    cta: { seeWork: 'See the work', prices: 'See pricing', allSites: 'All 14 sites', github: 'GitHub' },
    hero: {
      available: 'Taking on new projects',
      lede: 'We design and build websites for restaurants, salons, trainers and tradespeople. In Dutch, English and Polish, made for your business and tested on a phone.',
    },
    show: {
      label: 'Work', h2: 'Built for your kind of business',
      lede: 'Working demo sites we made to show what we can do in your niche. Open one on your phone and try the booking.',
      concept: 'Concept project',
    },
    pricing: {
      label: 'Pricing', h2: 'Clear packages, fixed prices',
      popular: 'Most chosen', from: 'from', ex: 'one-time',
      packages: [
        { n: 'Start', d: 'A strong one-page site for a new or simple business.', f: ['Custom design, phone first', 'Up to 5 sections on one page', 'Contact form or WhatsApp button', 'Google Business profile set up', '1 language', '2 rounds of changes'] },
        { n: 'Business', d: 'The full site most local businesses need.', f: ['Everything in Start', 'Up to 6 pages', 'Online booking or quote form', 'Prices, menu, gallery and reviews', '2 languages', '3 rounds of changes'] },
        { n: 'Premium', d: 'Custom features that set you apart.', f: ['Everything in Business', 'Custom tools: price calculator, colour picker, quiz', 'Prices or menu editable via Google Sheet', '3 languages', 'Texts written with you', 'Priority support'] },
      ],
      care: { per: 'per month', h: 'We look after your site', f: ['Hosting, SSL and backups', 'Small changes up to 30 min a month', 'Monthly check of speed and forms', 'Help by email or WhatsApp'] },
      note: 'Prices excl. VAT. Domain name about €10–15 a year, paid by you and in your name.',
      more: 'Full pricing and FAQ',
    },
    faq: {
      label: 'FAQ',
      h2: 'Common questions',
    },
    about: {
      label: 'About',
      h2: 'A small studio that builds by hand',
      p: [
        'Vervo Studio is a web design studio from Maastricht. We design and code every website ourselves, for local businesses in the Netherlands and Poland.',
        'Behind the studio is {OWNER}, a Business Analytics student who cares about the numbers behind a website: how many visitors call, book or ask for a quote. That’s what we design for, not just for looks.',
        'You talk to the person who builds your site, and you get a reply within 24 hours. Dutch texts are checked by a native speaker before anything goes live.',
      ],
      facts: [{ k: 'Studio', v: 'Maastricht, NL' }, { k: 'Websites in', v: 'Dutch, English, Polish' }, { k: 'Works with', v: 'Local businesses' }],
      why: [
        { b: 'No templates', s: 'Every site is designed from scratch for your business.' },
        { b: 'Fixed price', s: 'Scope and price agreed before we start.' },
        { b: 'See it first', s: 'You get a free preview before you pay anything.' },
        { b: 'Yours to keep', s: 'Domain, code and content belong to you.' },
      ],
    },
    certs: {
      label: 'Certificates',
      h2: 'Verified skills',
      lede: 'Tested by HackerRank and Kaggle, so you don’t have to take my word for it.',
      view: 'View', verify: 'Verify ↗', earned: 'Earned',
    },
    work: {
      label: 'Work',
      h2: 'Featured projects',
      lede: 'Two data projects from start to finish: the problem, the fix and the result. Each one comes with a short video.',
      problem: 'The problem', did: 'What I did', result: 'The result',
      sample: 'Sample project with made-up data', video: 'Video walkthrough', download: 'Download the workbook (.xlsx)', zoom: 'Click to enlarge',
      cases: [
        {
          kicker: 'Excel · Data cleaning',
          title: 'Little Kettle Shop: from a messy export to a clean sales report',
          intro: 'A small webshop selling coffee and kitchen goods in four countries exported 300 orders. Countries, product names, dates and prices were typed in every possible way, so nobody could answer a simple question like “how much did we sell in Germany?”',
          stats: [{ b: '300', t: 'orders cleaned' }, { b: '17 → 4', t: 'country spellings' }, { b: '28 → 8', t: 'product names' }, { b: '18', t: 'duplicates removed' }],
          did: [
            'Fixed dates stored as text in five different formats',
            'Standardised countries, products and payment methods, and turned text prices like “EUR 24.95” into real numbers',
            'Removed duplicate orders and flagged the 10 rows that need a human check instead of guessing',
            'Built a summary tab with revenue by month, country and product that updates by itself',
            'Added dropdowns and checks so new data stays clean, plus a log of every change',
          ],
          result: 'One workbook the owner can trust: €14,306 revenue across 300 orders, broken down by month, country and product, with every fix documented.',
          caps: ['Before and after: the raw export next to the clean table', 'Summary tab: key numbers, revenue by country and product', 'Cleaning log: every problem found and what was done about it'],
        },
        {
          kicker: 'Google Forms · Sheets · Calendar',
          title: 'Sweet Crumb Bakery: an order system that runs itself',
          intro: 'A bakery taking pickup orders by phone and chat kept losing track of who ordered what and for when. I built a free system on Google tools: customers order through a form and everything else happens automatically.',
          stats: [{ b: '60+', t: 'sample orders tracked' }, { b: '5', t: 'order statuses' }, { b: '3', t: 'automatic flags' }, { b: '€0', t: 'monthly software cost' }],
          did: [
            'An order form with the product list, pickup date and time, and notes',
            'An order sheet where every order gets an ID, price and total automatically',
            'Statuses from New to Collected, with rows that flag themselves: Pickup today, Overdue, Needs confirmation',
            'A summary dashboard: pickups today, open orders, revenue for the last 7 and 30 days, and top products',
            'Every pickup lands in Google Calendar, so the day plan is always on the phone',
          ],
          result: 'The bakery sees today’s pickups, overdue orders and revenue at a glance, without paying for any software.',
          caps: ['The order form customers fill in', 'Summary dashboard that updates itself', 'Order sheet with statuses and automatic flags', 'Pickups in Google Calendar'],
        },
      ],
    },
    lab: {
      label: 'Lab',
      h2: 'Concept work',
      lede: 'Self-initiated projects that show how I work with data and code, end to end. Each one runs live in your browser on generated sample data.',
      tag: 'Concept · sample data',
      open: 'Open live ↗',
      items: [
        { t: 'Sales dashboard', k: 'Dashboard · JavaScript · SVG', o: 'A full year of orders for a fictional coffee roaster, turned into an interactive dashboard: revenue trend, channel and region split, product performance and a weekday by hour heatmap. Every chart responds to the filters.', tags: ['KPIs with deltas', 'Filters', 'Heatmap'] },
        { t: 'SQL playground', k: 'SQL · SQLite in the browser', o: 'A bike-share database you can query yourself. Eight analysis questions come with the SQL that answers them and a short finding; edit any query and run it against the real tables.', tags: ['Live SQL', 'Joins & window functions', 'Auto charts'] },
        { t: 'CSV cleaner', k: 'Tool · JavaScript', o: 'The cleaning steps I use on client exports, as a small tool: dates, prices, countries, casing and duplicates fixed in one pass, with every change highlighted. Files never leave your computer.', tags: ['Upload your own', 'Change tracking', 'Download clean CSV'] },
        { t: 'Cohort retention', k: 'Analysis · Cohorts', o: 'Twelve monthly cohorts of a meal-kit subscription: who keeps paying and who leaves, the effect of a discount offer and of a better onboarding, written up as findings.', tags: ['Cohort heatmap', 'Retention curves', 'Findings'] },
        { t: 'Invoice generator', k: 'Web app · Print CSS', o: 'A small app for freelancers and shops: line items, VAT and discount calculated live, invoice numbering, and a clean A4 page ready to print or save as PDF.', tags: ['Live A4 preview', 'Saves locally', 'Print to PDF'] },
      ],
    },
    sites: {
      label: 'Work',
      h2: 'Concept projects',
      note: 'Working demo sites we built for real niches. Every one works on your phone, in several languages. Open one and try it.',
      goLive: 'Open the site ↗',
      cats: { all: 'All', beauty: 'Beauty and grooming', food: 'Food and shops', fitness: 'Fitness and wellbeing', trades: 'Trades and cars', property: 'Property' }, catsLabel: 'Filter by industry',
      items: {
        barbier: { bran: 'Barbershop', opis: 'Black, white and barber red, with large type. A live chair board, a menu that shows each cut, and booking that ends on a stamped appointment card.', tagi: ['Live chair board', 'Online booking', 'Menu with photos'] },
        kapsalon: { bran: 'Hair salon', opis: 'Calm, editorial design with a price calculator by hair length, treatment and stylist, and a booking form that takes the result along.', tagi: ['Price calculator', 'Team', 'Booking request'] },
        nagelstudio: { bran: 'Nail studio', opis: 'Soft, calm design with a colour studio: try colour, shape and finish before you book.', tagi: ['Colour picker', 'Booking request', 'Gift card'] },
        trainer: { bran: 'Personal trainer', opis: 'Calm graphite studio look. An interactive 12-week progress chart, a price toggle and a quiz that fills in the intake form.', tagi: ['12-week chart', 'Programme quiz', 'Free intake'] },
        schilder: { bran: 'Painters', opis: 'A price calculator, finished rooms with what they cost and what went wrong, and a list of what the painters need from you.', tagi: ['Price calculator', 'Quote form', 'Projects'] },
        restauracja: { bran: 'Restaurant', opis: 'A multi-page restaurant site. Guests pick a table on the floor plan, honest notes included, and it goes along with the booking.', tagi: ['Multiple pages', 'Booking', '3D model'] },
        oktan: { bran: 'Car service', opis: 'A bold, carbon-styled service site with a price list, online booking, a gallery and a live open-now status.', tagi: ['Price list', 'Online booking'] },
        nieruchomosci: { bran: 'Real estate agency', opis: 'Six listings that also say what is wrong with them, with filters and a calculator for the full cost of buying.', tagi: ['Listing filters', 'Mortgage calculator'] },
        kawiarnia: { bran: 'Café', opis: 'A menu with filters, a chart of what sells out at what time, and a stamp card on the guest’s phone.', tagi: ['Filtered menu', 'Stamp card'] },
        installateur: { bran: 'Plumber and heating', opis: 'A “what’s wrong?” picker with the price and arrival time, four sample bills and a postcode check.', tagi: ['Problem picker', 'Postcode check', '24/7 line'] },
        bloemist: { bran: 'Florist', opis: 'A bouquet builder with a card preview, a countdown to same-day delivery, and a month-by-month list of what is in season.', tagi: ['Bouquet builder', 'Delivery countdown', 'Subscriptions'] },
        trimsalon: { bran: 'Dog groomer', opis: 'Playful and warm, with a price calculator by size, coat and treatment, and a booking form that takes the result along.', tagi: ['Price calculator', 'Booking request', 'Regulars'] },
        yoga: { bran: 'Yoga studio', opis: 'Calm and light, with a weekly timetable you can filter by day and level, places left and booking in two taps.', tagi: ['Timetable', 'Class booking', 'Pricing'] },
        mechanik: { bran: 'Car workshop', opis: 'Point at the drawing where the car makes a noise and see what it may cost. Plus straight answers to the usual phone questions.', tagi: ['Labour pricing', 'Bay availability'] },
      },
    },
    kontakt: {
      label: 'Contact',
      h2: 'Tell us about your business',
      p: 'A few sentences are enough. We reply within 24 hours with ideas, a price and a date. Prefer to talk? Plan a free 20-minute call.',
    },
    footer: { tx: 'Vervo Studio designs and builds websites for local businesses, from Maastricht. In Dutch, English and Polish.', data: 'We also do data work:', kvk: 'KvK' },
    formMsgs: {
      subject: 'New message from vervostudio.com',
      incomplete: 'Please fill in what you do and how we can reach you.',
      sending: 'Sending…',
      ok: 'Thanks! Your message is on its way. We usually reply within 24 hours.',
      fail: 'Could not send. Please try again in a moment, or email us directly.',
    },
  },
  pl: {
    ui: {
      menu: 'Menu', close: 'Zamknij', skip: 'Przejdź do treści',
      heroLines: ['Strony,', 'które przynoszą', 'klientów.'],
      scroll: 'Przewiń',
      localTime: 'Czas lokalny',
      manifesto: 'Większość klientów szuka Cię w telefonie. Jeśli strona wolno się ładuje, jest nieczytelna albo nie da się na niej umówić, wybierają kolejną firmę z Google. Budujemy strony, dzięki którym wybór Ciebie jest najprostszy.',
      chapter: 'Rozdz.',
      sideways: 'Przewiń w bok',
      cursor: { view: 'Zobacz', play: 'Odtwórz', open: 'Otwórz', drag: 'Przeciągnij', copy: 'Kopiuj' },
      elsewhere: 'Znajdziesz nas też',
      copyEmail: 'Kopiuj adres e-mail', copied: 'Skopiowano!', emailMe: 'Napisz do nas', whatsapp: 'WhatsApp',
      backTop: 'Na górę',
      theme: 'Motyw', themes: { paper: 'Jasny', mono: 'Ciemny' },
      sections: ['Start', 'Realizacje', 'Cennik', 'O nas', 'Kontakt'],
      pages: { home: 'Start', websites: 'Realizacje', pricing: 'Cennik', about: 'O nas', work: 'Projekty z danymi', lab: 'Lab', free: 'Darmowa strona', contact: 'Kontakt' },
      pageMeta: {
        websites: { title: 'Realizacje: strony koncepcyjne dla lokalnych firm | Vervo Studio', description: 'Działające strony demonstracyjne dla barbera, salonu fryzjerskiego, studia paznokci, salonu dla psów, kwiaciarni, studia jogi, trenera personalnego, firmy malarskiej, hydraulika, restauracji, kawiarni, warsztatów i biura nieruchomości. Sprawdź je w telefonie.' },
        pricing: { title: 'Cennik: strona dla firmy za 1000 zł na start | Vervo Studio', description: 'Najpierw bezpłatny podgląd, płacisz tylko, jeśli chcesz opublikować stronę. Cena na start dla pierwszych 3 klientów: 1000 zł i 99 zł miesięcznie.' },
        about: { title: 'O Vervo Studio, studiu stron internetowych z Maastricht', description: 'Małe studio, które samo projektuje i koduje każdą stronę. Strony po niderlandzku, angielsku i polsku dla lokalnych firm.' },
        work: { title: 'Projekty z danymi: od chaotycznego pliku do przejrzystego raportu | Vervo Studio', description: 'Dwa projekty od początku do końca: uporządkowanie 300 zamówień sklepu internetowego w Excelu i system zamówień dla piekarni w Arkuszach Google.' },
        lab: { title: 'Lab: interaktywne projekty z danymi | Vervo Studio', description: 'Pięć własnych projektów, które działają na żywo w przeglądarce: dashboard sprzedaży, edytor SQL, narzędzie do porządkowania plików CSV, analiza kohortowa i generator faktur.' },
      },
      next: 'Dalej', talk: 'Porozmawiajmy', backHome: 'Wróć do Vervo', opening: 'Otwieram',
      cube: { hint: 'Przeciągnij, by obrócić · dotknij ścianki, by przejść dalej', enter: 'Wejdź', pongTop: 'Nudzisz się?', pongSub: 'Zagraj w Ponga', contactSub: 'Porozmawiajmy' },
      bored: { q: 'Nudzisz się?', p: 'Chwila przerwy? Zagraj z komputerem w klasycznego Ponga. Wygrywa ten, kto pierwszy zdobędzie 5 punktów.', play: 'Zagraj w Ponga', you: 'Ty', cpu: 'Komputer', win: 'Wygrywasz!', lose: 'Tym razem wygrywa komputer.', again: 'Zagraj jeszcze raz', hint: 'Steruj myszą, palcem lub strzałkami ↑ ↓', sound: 'Dźwięk', start: 'Dotknij ekranu lub naciśnij spację, aby zaserwować' },
      handmade: 'Projekt i kod od zera. Bez szablonów.',
    },
    meta: {
      ogLocale: 'pl_PL',
      title: 'Vervo Studio | Strony internetowe dla lokalnych firm',
      description: 'Strony na miarę dla restauracji, salonów, trenerów i fachowców, po polsku, angielsku i niderlandzku. Najpierw bezpłatny podgląd, płacisz tylko, jeśli chcesz ją opublikować.',
      ogTitle: 'Vervo Studio | Strony, które przynoszą klientów',
      ogDescription: 'Szybkie strony na miarę dla lokalnych firm. Zobacz strony demonstracyjne i cennik.',
    },
    schemaDesc: 'Studio stron internetowych w Maastricht: szybkie strony na miarę dla lokalnych firm.',
    jobTitle: 'Studio stron internetowych',
    navLabels: ['Realizacje', 'Cennik', 'O nas', 'Kontakt'],
    cta: { seeWork: 'Zobacz realizacje', prices: 'Zobacz cennik', allSites: 'Wszystkie 14 stron', github: 'GitHub' },
    hero: {
      available: 'Przyjmujemy nowe projekty',
      lede: 'Projektujemy i budujemy strony dla restauracji, salonów, trenerów i fachowców. Po polsku, angielsku i niderlandzku, zrobione pod Twoją firmę i sprawdzone na telefonie.',
    },
    show: {
      label: 'Realizacje', h2: 'Zrobione pod Twoją branżę',
      lede: 'Działające strony demonstracyjne, które pokazują, co możemy zrobić w Twojej branży. Otwórz którąś w telefonie i wypróbuj rezerwację.',
      concept: 'Projekt koncepcyjny',
    },
    pricing: {
      label: 'Cennik', h2: 'Jasne pakiety, stałe ceny',
      popular: 'Najczęściej wybierany', from: 'od', ex: 'jednorazowo',
      packages: [
        { n: 'Start', d: 'Mocna strona typu one-page dla nowej lub prostej działalności.', f: ['Projekt na miarę, najpierw na telefon', 'Do 5 sekcji na jednej stronie', 'Formularz kontaktowy lub przycisk WhatsApp', 'Konfiguracja wizytówki Google', '1 język', '2 rundy poprawek'] },
        { n: 'Business', d: 'Pełna strona, jakiej potrzebuje większość lokalnych firm.', f: ['Wszystko z pakietu Start', 'Do 6 podstron', 'Rezerwacje online lub formularz wyceny', 'Cennik, menu, galeria i opinie', '2 języki', '3 rundy poprawek'] },
        { n: 'Premium', d: 'Funkcje na miarę, którymi się wyróżnisz.', f: ['Wszystko z pakietu Business', 'Własne narzędzia: kalkulator ceny, wybór koloru, quiz', 'Ceny lub menu edytowane w Arkuszu Google', '3 języki', 'Teksty pisane razem z Tobą', 'Pierwszeństwo w obsłudze'] },
      ],
      care: { per: 'miesięcznie', h: 'Dbamy o Twoją stronę', f: ['Hosting, SSL i kopie zapasowe', 'Drobne zmiany do 30 min w miesiącu', 'Comiesięczna kontrola szybkości i formularzy', 'Pomoc mailowo lub na WhatsAppie'] },
      note: 'Ceny netto (bez VAT). Domena kosztuje ok. 10–15 € rocznie i jest zarejestrowana na Ciebie.',
      more: 'Pełny cennik i pytania',
    },
    faq: {
      label: 'FAQ',
      h2: 'Najczęstsze pytania',
    },
    about: {
      label: 'O nas',
      h2: 'Małe studio, które wszystko buduje samo',
      p: [
        'Vervo Studio to studio stron internetowych z Maastricht. Każdą stronę projektujemy i kodujemy sami, dla lokalnych firm w Holandii i w Polsce.',
        'Za studiem stoi {OWNER}, student Business Analytics, który patrzy na liczby stojące za stroną: ilu odwiedzających dzwoni, rezerwuje albo prosi o wycenę. To pod to projektujemy, a nie tylko pod ładny wygląd.',
        'Rozmawiasz z osobą, która buduje Twoją stronę, i dostajesz odpowiedź w ciągu 24 godzin. Teksty po niderlandzku przed publikacją sprawdza native speaker.',
      ],
      facts: [{ k: 'Studio', v: 'Maastricht, NL' }, { k: 'Strony po', v: 'niderlandzku, angielsku, polsku' }, { k: 'Dla', v: 'lokalnych firm' }],
      why: [
        { b: 'Bez szablonów', s: 'Każda strona powstaje od zera dla Twojej firmy.' },
        { b: 'Stała cena', s: 'Zakres i cenę ustalamy, zanim zaczniemy.' },
        { b: 'Najpierw podgląd', s: 'Bezpłatny podgląd, zanim cokolwiek zapłacisz.' },
        { b: 'Na własność', s: 'Domena, kod i treści należą do Ciebie.' },
      ],
    },
    certs: {
      label: 'Certyfikaty',
      h2: 'Potwierdzone umiejętności',
      lede: 'Potwierdzone testami HackerRank i Kaggle, więc nie musisz wierzyć mi na słowo.',
      view: 'Zobacz', verify: 'Zweryfikuj ↗', earned: 'Uzyskany',
    },
    work: {
      label: 'Projekty',
      h2: 'Wybrane projekty',
      lede: 'Dwa projekty od początku do końca: problem, rozwiązanie i efekt. Do każdego dołączyłem krótkie nagranie.',
      problem: 'Problem', did: 'Co zrobiłem', result: 'Efekt',
      sample: 'Przykładowy projekt na fikcyjnych danych', video: 'Nagranie z omówieniem', download: 'Pobierz plik Excel (.xlsx)', zoom: 'Kliknij, aby powiększyć',
      cases: [
        {
          kicker: 'Excel · Porządkowanie danych',
          title: 'Little Kettle Shop: od chaotycznego eksportu do przejrzystego raportu sprzedaży',
          intro: 'Mały sklep internetowy z kawą i akcesoriami kuchennymi, który sprzedaje do czterech krajów, wyeksportował 300 zamówień. Kraje, nazwy produktów, daty i ceny zapisano na wszelkie możliwe sposoby, więc nikt nie potrafił odpowiedzieć nawet na proste pytanie: ile sprzedaliśmy w Niemczech?',
          stats: [{ b: '300', t: 'uporządkowanych zamówień' }, { b: '17 → 4', t: 'warianty nazw krajów' }, { b: '28 → 8', t: 'warianty nazw produktów' }, { b: '18', t: 'usuniętych duplikatów' }],
          did: [
            'Zamieniłem daty zapisane jako tekst w pięciu różnych formatach na prawdziwe daty',
            'Ujednoliciłem nazwy krajów, produktów i metod płatności, a ceny typu „EUR 24.95” zamieniłem na liczby',
            'Usunąłem zdublowane zamówienia, a 10 wierszy, których nie dało się poprawić z pewnością, oznaczyłem do ręcznego sprawdzenia',
            'Zbudowałem zakładkę z podsumowaniem, która sama się aktualizuje: przychód według miesięcy, krajów i produktów',
            'Dodałem listy rozwijane i reguły sprawdzania danych, żeby nowe wpisy od razu były poprawne, oraz rejestr wszystkich zmian',
          ],
          result: 'Jeden plik, na którym właściciel może polegać: 14 306 € przychodu z 300 zamówień w podziale na miesiące, kraje i produkty, a każda poprawka jest opisana.',
          caps: ['Przed i po: surowy eksport obok uporządkowanej tabeli', 'Podsumowanie: najważniejsze liczby, przychód według krajów i produktów', 'Rejestr zmian: każdy znaleziony problem i sposób jego rozwiązania'],
        },
        {
          kicker: 'Formularze · Arkusze · Kalendarz Google',
          title: 'Sweet Crumb Bakery: system zamówień, który działa sam',
          intro: 'Piekarnia przyjmowała zamówienia na odbiór telefonicznie i na czacie, przez co ciągle gubiła się w tym, kto co zamówił i na kiedy. Zbudowałem darmowy system na narzędziach Google: klient składa zamówienie przez formularz, a cała reszta dzieje się automatycznie.',
          stats: [{ b: '60+', t: 'przykładowych zamówień w systemie' }, { b: '5', t: 'statusów zamówienia' }, { b: '3', t: 'automatyczne oznaczenia' }, { b: '0 zł', t: 'miesięcznie za oprogramowanie' }],
          did: [
            'Formularz zamówienia z listą produktów, datą i godziną odbioru oraz polem na uwagi',
            'Arkusz zamówień, w którym każde zamówienie automatycznie dostaje numer, cenę i sumę',
            'Statusy od „Nowe” do „Odebrane” i wiersze, które same się oznaczają: odbiór dziś, po terminie, do potwierdzenia',
            'Dashboard: dzisiejsze odbiory, otwarte zamówienia, przychód z ostatnich 7 i 30 dni oraz najlepiej sprzedające się produkty',
            'Każdy odbiór trafia do Kalendarza Google, więc plan dnia jest zawsze pod ręką w telefonie',
          ],
          result: 'Piekarnia od razu widzi dzisiejsze odbiory, zaległe zamówienia i przychód, nie płacąc za żadne oprogramowanie.',
          caps: ['Formularz, który wypełnia klient', 'Dashboard, który sam się aktualizuje', 'Arkusz zamówień ze statusami i automatycznymi oznaczeniami', 'Odbiory w Kalendarzu Google'],
        },
      ],
    },
    lab: {
      label: 'Lab',
      h2: 'Projekty koncepcyjne',
      lede: 'Własne projekty, które pokazują cały mój sposób pracy z danymi i kodem. Każdy działa na żywo w przeglądarce, na wygenerowanych danych przykładowych.',
      tag: 'Koncept · dane przykładowe',
      open: 'Otwórz na żywo ↗',
      items: [
        { t: 'Dashboard sprzedaży', k: 'Dashboard · JavaScript · SVG', o: 'Roczna sprzedaż fikcyjnej palarni kawy w formie interaktywnego dashboardu: trend przychodów, podział na kanały i regiony, wyniki produktów oraz mapa cieplna według dni tygodnia i godzin. Każdy wykres reaguje na filtry.', tags: ['KPI z porównaniem r/r', 'Filtry', 'Mapa cieplna'] },
        { t: 'Edytor SQL', k: 'SQL · SQLite w przeglądarce', o: 'Baza wypożyczeń rowerów miejskich, którą możesz samodzielnie odpytywać. Osiem pytań analitycznych, a do każdego zapytanie SQL z wynikiem i krótki wniosek. Każde zapytanie możesz zmienić i uruchomić na prawdziwych tabelach.', tags: ['SQL na żywo', 'JOIN-y i funkcje okna', 'Wykresy z wyników'] },
        { t: 'Porządkowanie CSV', k: 'Narzędzie · JavaScript', o: 'Kroki, którymi porządkuję eksporty klientów, zamknięte w małym narzędziu: daty, ceny, kraje, wielkość liter i duplikaty poprawione za jednym razem, a każda zmiana podświetlona. Plik nie opuszcza Twojego komputera.', tags: ['Wgraj własny plik', 'Podgląd zmian', 'Pobierz czysty CSV'] },
        { t: 'Analiza kohortowa', k: 'Analiza · Kohorty', o: 'Dwanaście miesięcznych kohort subskrypcji zestawów posiłków: kto zostaje, kto rezygnuje i jak wpłynęły na to zniżka na start oraz lepszy onboarding. Wnioski opisane prostym językiem.', tags: ['Mapa kohort', 'Krzywe retencji', 'Wnioski'] },
        { t: 'Generator faktur', k: 'Aplikacja · Print CSS', o: 'Mała aplikacja dla freelancerów i sklepów: pozycje, VAT i rabat liczone na bieżąco, numeracja faktur i schludna strona A4 gotowa do druku albo zapisu w PDF.', tags: ['Podgląd A4 na żywo', 'Zapis w przeglądarce', 'Zapis do PDF'] },
      ],
    },
    sites: {
      label: 'Realizacje',
      h2: 'Projekty koncepcyjne',
      note: 'Działające strony demonstracyjne, zrobione pod prawdziwe branże. Każda działa w telefonie i w kilku językach. Otwórz i wypróbuj.',
      goLive: 'Otwórz stronę ↗',
      cats: { all: 'Wszystkie', beauty: 'Uroda i pielęgnacja', food: 'Gastronomia i sklepy', fitness: 'Sport i zdrowie', trades: 'Usługi i motoryzacja', property: 'Nieruchomości' }, catsLabel: 'Filtruj według branży',
      items: {
        barbier: { bran: 'Barbershop', opis: 'Czerń, biel i barberska czerwień, duża typografia. Tablica wolnych foteli na żywo, menu ze zdjęciem każdego cięcia i rezerwacja zakończona pieczątką na karcie wizyty.', tagi: ['Tablica foteli', 'Rezerwacja online', 'Menu ze zdjęciami'] },
        kapsalon: { bran: 'Salon fryzjerski', opis: 'Spokojny projekt w stylu magazynu, z kalkulatorem ceny według długości włosów, zabiegu i stylistki oraz formularzem, który przenosi wynik.', tagi: ['Kalkulator ceny', 'Zespół', 'Prośba o termin'] },
        nagelstudio: { bran: 'Studio paznokci', opis: 'Delikatny, spokojny projekt ze studiem kolorów: przymierz kolor, kształt i wykończenie przed wizytą.', tagi: ['Wybór koloru', 'Prośba o termin', 'Bon podarunkowy'] },
        trainer: { bran: 'Trener personalny', opis: 'Spokojny, grafitowy styl studia. Interaktywny wykres 12 tygodni postępów, przełącznik cen i quiz, który wypełnia formularz konsultacji.', tagi: ['Wykres 12 tygodni', 'Quiz', 'Bezpłatna konsultacja'] },
        schilder: { bran: 'Firma malarska', opis: 'Kalkulator ceny, gotowe pokoje z kosztem i tym, co poszło nie tak, oraz lista rzeczy, których malarze potrzebują od klienta.', tagi: ['Kalkulator ceny', 'Formularz wyceny', 'Realizacje'] },
        restauracja: { bran: 'Restauracja', opis: 'Restauracja z wieloma podstronami. Gość wybiera stolik na planie sali, ze szczerym opisem, a wybór trafia do rezerwacji.', tagi: ['Wiele podstron', 'Rezerwacje', 'Model 3D'] },
        oktan: { bran: 'Serwis samochodowy', opis: 'Wyrazista strona serwisu w stylistyce carbonu: cennik, umawianie wizyt online, galeria i informacja na żywo, czy serwis jest otwarty.', tagi: ['Cennik', 'Wizyty online'] },
        nieruchomosci: { bran: 'Biuro nieruchomości', opis: 'Sześć ofert, przy których jest też wada, z filtrami i kalkulatorem pełnych kosztów zakupu.', tagi: ['Filtrowanie ofert', 'Kalkulator raty'] },
        kawiarnia: { bran: 'Kawiarnia', opis: 'Menu z filtrami, wykres tego, co o której się kończy, i karta pieczątek w telefonie.', tagi: ['Menu z filtrami', 'Karta pieczątek'] },
        installateur: { bran: 'Hydraulik i ogrzewanie', opis: 'Wybór awarii z ceną i czasem dojazdu, cztery przykładowe rachunki i sprawdzanie kodu pocztowego.', tagi: ['Wybór awarii', 'Sprawdzanie kodu', 'Pogotowie 24/7'] },
        bloemist: { bran: 'Kwiaciarnia', opis: 'Kreator bukietu z podglądem bileciku, odliczanie do dostawy tego samego dnia i lista kwiatów na każdy miesiąc.', tagi: ['Kreator bukietu', 'Odliczanie do dostawy', 'Abonament'] },
        trimsalon: { bran: 'Salon dla psów', opis: 'Radosna i ciepła strona z kalkulatorem ceny według wielkości psa, sierści i zabiegu oraz formularzem, który przenosi wynik.', tagi: ['Kalkulator ceny', 'Prośba o termin', 'Stali klienci'] },
        yoga: { bran: 'Studio jogi', opis: 'Spokojna i jasna strona z tygodniowym grafikiem filtrowanym po dniu i poziomie, liczbą wolnych miejsc i zapisem w dwóch kliknięciach.', tagi: ['Grafik zajęć', 'Zapisy', 'Cennik'] },
        mechanik: { bran: 'Warsztat samochodowy', opis: 'Wskazujesz na rysunku, gdzie stuka, i widzisz orientacyjny koszt. Do tego krótkie odpowiedzi na pytania z telefonu.', tagi: ['Cennik robocizny', 'Dostępność stanowisk'] },
      },
    },
    kontakt: {
      label: 'Kontakt',
      h2: 'Opowiedz nam o swojej firmie',
      p: 'Wystarczy kilka zdań. W ciągu 24 godzin odpiszemy z pomysłami, ceną i terminem. Wolisz porozmawiać? Umów bezpłatną, 20-minutową rozmowę.',
    },
    footer: { tx: 'Vervo Studio projektuje i buduje strony internetowe dla lokalnych firm, z Maastricht. Po niderlandzku, angielsku i polsku.', data: 'Zajmujemy się też danymi:', kvk: 'KvK' },
    formMsgs: {
      subject: 'Nowa wiadomość ze strony vervostudio.com',
      incomplete: 'Napisz, czym się zajmujesz i jak się z Tobą skontaktować.',
      sending: 'Wysyłanie…',
      ok: 'Dziękujemy! Wiadomość została wysłana. Zwykle odpowiadamy w ciągu 24 godzin.',
      fail: 'Nie udało się wysłać wiadomości. Spróbuj ponownie za chwilę albo napisz do nas bezpośrednio.',
    },
  },
  nl: {
    ui: {
      menu: 'Menu', close: 'Sluiten', skip: 'Naar de inhoud',
      heroLines: ['Websites', 'die klanten', 'opleveren.'],
      scroll: 'Scroll',
      localTime: 'Lokale tijd',
      manifesto: 'De meeste klanten zoeken je op hun telefoon. Is je site traag, onduidelijk of kunnen ze niet boeken, dan kiezen ze de volgende zaak in Google. Wij bouwen sites waarmee kiezen voor jou de makkelijkste keuze wordt.',
      chapter: 'Hfst.',
      sideways: 'Scroll zijwaarts',
      cursor: { view: 'Bekijk', play: 'Afspelen', open: 'Open', drag: 'Sleep', copy: 'Kopieer' },
      elsewhere: 'Ook te vinden op',
      copyEmail: 'Kopieer e-mailadres', copied: 'Gekopieerd!', emailMe: 'Mail ons', whatsapp: 'WhatsApp',
      backTop: 'Terug naar boven',
      theme: 'Thema', themes: { paper: 'Licht', mono: 'Donker' },
      sections: ['Intro', 'Werk', 'Prijzen', 'Over ons', 'Contact'],
      pages: { home: 'Home', websites: 'Werk', pricing: 'Prijzen', about: 'Over ons', work: 'Datawerk', lab: 'Lab', free: 'Gratis website', contact: 'Contact' },
      pageMeta: {
        websites: { title: 'Werk: conceptwebsites voor lokale ondernemers | Vervo Studio', description: 'Werkende demowebsites voor een barbershop, kapsalon, nagelstudio, trimsalon, bloemist, yogastudio, personal trainer, schilders, installateur, restaurants, een café, autogarages en een makelaar. Probeer ze op je telefoon.' },
        pricing: { title: 'Prijzen: website voor je zaak vanaf €500 | Vervo Studio', description: 'Eerst een gratis voorbeeld, je betaalt alleen als je het live wilt. Startersprijs voor de eerste 3 klanten: €500 en €50 per maand. Gewone pakketten vanaf {PRICE0}.' },
        about: { title: 'Over Vervo Studio, webdesign uit Maastricht', description: 'Een kleine studio die elke website zelf ontwerpt en codeert. Websites in het Nederlands, Engels en Pools voor lokale ondernemers.' },
        work: { title: 'Dataprojecten: van rommelig bestand tot helder rapport | Vervo Studio', description: 'Twee dataprojecten van begin tot eind: een Excel-opschoning van 300 webshopbestellingen en een bestelsysteem in Google Sheets voor een bakkerij.' },
        lab: { title: 'Lab: interactieve data- en webprojecten | Vervo Studio', description: 'Vijf eigen projecten die live in je browser draaien: een verkoopdashboard, een SQL-playground, een CSV-opschoner, een cohortanalyse en een factuurgenerator.' },
      },
      next: 'Volgende', talk: 'Neem contact op', backHome: 'Terug naar Vervo', opening: 'Openen',
      cube: { hint: 'Sleep om te draaien · tik op een zijde om te openen', enter: 'Open', pongTop: 'Verveeld?', pongSub: 'Speel Pong', contactSub: 'Neem contact op' },
      bored: { q: 'Verveeld?', p: 'Even pauze? Speel een potje ouderwetse Pong tegen de computer. Wie het eerst 5 punten haalt, wint.', play: 'Speel Pong', you: 'Jij', cpu: 'Computer', win: 'Je wint!', lose: 'De computer wint deze keer.', again: 'Nog een potje', hint: 'Beweeg met je muis, je vinger of de pijltjestoetsen ↑ ↓', sound: 'Geluid', start: 'Tik of druk op de spatiebalk om te serveren' },
      handmade: 'Zelf ontworpen en gebouwd. Geen templates.',
    },
    meta: {
      ogLocale: 'nl_NL',
      title: 'Vervo Studio | Websites voor lokale ondernemers, Maastricht',
      description: 'Websites op maat voor restaurants, salons, trainers en vakmensen, in het Nederlands, Engels en Pools. Eerst een gratis voorbeeld, je betaalt alleen als je het live wilt.',
      ogTitle: 'Vervo Studio | Websites die klanten opleveren',
      ogDescription: 'Snelle websites op maat voor lokale ondernemers. Bekijk de demosites en de prijzen.',
    },
    schemaDesc: 'Webdesignstudio in Maastricht: snelle websites op maat voor lokale ondernemers.',
    jobTitle: 'Webdesignstudio',
    navLabels: ['Werk', 'Prijzen', 'Over ons', 'Contact'],
    cta: { seeWork: 'Bekijk ons werk', prices: 'Bekijk de prijzen', allSites: 'Alle 14 sites', github: 'GitHub' },
    hero: {
      available: 'Nieuwe projecten welkom',
      lede: 'We ontwerpen en bouwen websites voor restaurants, salons, trainers en vakmensen. In het Nederlands, Engels en Pools, gemaakt voor jouw zaak en getest op een telefoon.',
    },
    show: {
      label: 'Werk', h2: 'Gemaakt voor jouw soort zaak',
      lede: 'Werkende demosites die we maakten om te laten zien wat we in jouw branche kunnen. Open er een op je telefoon en probeer het boeken.',
      concept: 'Conceptproject',
    },
    pricing: {
      label: 'Prijzen', h2: 'Duidelijke pakketten, vaste prijzen',
      popular: 'Meest gekozen', from: 'vanaf', ex: 'eenmalig',
      packages: [
        { n: 'Start', d: 'Een sterke onepager voor een nieuwe of eenvoudige zaak.', f: ['Ontwerp op maat, eerst voor mobiel', 'Tot 5 onderdelen op één pagina', 'Contactformulier of WhatsApp-knop', 'Google Bedrijfsprofiel ingericht', '1 taal', '2 correctierondes'] },
        { n: 'Business', d: 'De complete site die de meeste ondernemers nodig hebben.', f: ['Alles uit Start', 'Tot 6 pagina’s', 'Online boeken of offerteformulier', 'Prijzen, menukaart, foto’s en reviews', '2 talen', '3 correctierondes'] },
        { n: 'Premium', d: 'Functies op maat waarmee je opvalt.', f: ['Alles uit Business', 'Eigen tools: prijscalculator, kleurkiezer, quiz', 'Prijzen of menu zelf aanpassen via Google Sheet', '3 talen', 'Teksten samen met jou geschreven', 'Voorrang bij vragen'] },
      ],
      care: { per: 'per maand', h: 'Wij houden je site bij', f: ['Hosting, SSL en back-ups', 'Kleine wijzigingen tot 30 min per maand', 'Maandelijkse check van snelheid en formulieren', 'Hulp via e-mail of WhatsApp'] },
      note: 'Prijzen excl. btw. Een domeinnaam kost ongeveer €10–15 per jaar en staat op jouw naam.',
      more: 'Alle prijzen en vragen',
    },
    faq: {
      label: 'FAQ',
      h2: 'Veelgestelde vragen',
    },
    about: {
      label: 'Over ons',
      h2: 'Een kleine studio die alles zelf bouwt',
      p: [
        'Vervo Studio is een webdesignstudio uit Maastricht. We ontwerpen en coderen elke website zelf, voor lokale ondernemers in Nederland en Polen.',
        'Achter de studio zit {OWNER}, student Business Analytics, die kijkt naar de cijfers achter een website: hoeveel bezoekers bellen, boeken of een offerte aanvragen. Daar ontwerpen we voor, niet alleen voor het plaatje.',
        'Je praat met degene die je site bouwt en krijgt binnen 24 uur antwoord. Nederlandse teksten worden nagekeken door een native speaker voordat er iets live gaat.',
      ],
      facts: [{ k: 'Studio', v: 'Maastricht, NL' }, { k: 'Websites in', v: 'Nederlands, Engels, Pools' }, { k: 'Voor', v: 'Lokale ondernemers' }],
      why: [
        { b: 'Geen templates', s: 'Elke site wordt vanaf nul voor jouw zaak ontworpen.' },
        { b: 'Vaste prijs', s: 'Afspraken en prijs liggen vast voordat we beginnen.' },
        { b: 'Eerst zien', s: 'Een gratis voorbeeld voordat je iets betaalt.' },
        { b: 'Helemaal van jou', s: 'Domein, code en inhoud zijn van jou.' },
      ],
    },
    certs: {
      label: 'Certificaten',
      h2: 'Bewezen vaardigheden',
      lede: 'Getest door HackerRank en Kaggle, dus je hoeft me niet op mijn woord te geloven.',
      view: 'Bekijk', verify: 'Verifieer ↗', earned: 'Behaald',
    },
    work: {
      label: 'Werk',
      h2: 'Uitgelichte projecten',
      lede: 'Twee dataprojecten van begin tot eind: het probleem, de aanpak en het resultaat. Bij elk project hoort een korte video.',
      problem: 'Het probleem', did: 'Wat ik deed', result: 'Het resultaat',
      sample: 'Voorbeeldproject met fictieve data', video: 'Video-uitleg', download: 'Download de werkmap (.xlsx)', zoom: 'Klik om te vergroten',
      cases: [
        {
          kicker: 'Excel · Data opschonen',
          title: 'Little Kettle Shop: van een rommelige export naar een helder verkooprapport',
          intro: 'Een kleine webshop in koffie- en keukenspullen die in vier landen verkoopt, exporteerde 300 bestellingen. Landen, productnamen, datums en prijzen waren op alle mogelijke manieren ingevoerd, dus zelfs een simpele vraag als “hoeveel hebben we in Duitsland verkocht?” kon niemand beantwoorden.',
          stats: [{ b: '300', t: 'bestellingen opgeschoond' }, { b: '17 → 4', t: 'schrijfwijzen van landen' }, { b: '28 → 8', t: 'productnamen' }, { b: '18', t: 'dubbele bestellingen verwijderd' }],
          did: [
            'Datums die als tekst in vijf verschillende notaties stonden, omgezet naar echte datums',
            'Landen, producten en betaalmethoden gelijkgetrokken, en tekstprijzen als “EUR 24.95” omgezet naar echte getallen',
            'Dubbele bestellingen verwijderd en de 10 rijen die een handmatige controle nodig hebben gemarkeerd, in plaats van te gokken',
            'Een overzichtstabblad gebouwd dat zichzelf bijwerkt, met omzet per maand, land en product',
            'Keuzelijsten en controles toegevoegd zodat nieuwe data schoon blijft, plus een logboek van elke wijziging',
          ],
          result: 'Eén werkmap waar de eigenaar op kan bouwen: € 14.306 omzet uit 300 bestellingen, per maand, land en product, met elke correctie vastgelegd.',
          caps: ['Voor en na: de ruwe export naast de schone tabel', 'Overzicht: kerncijfers, omzet per land en product', 'Logboek: elk gevonden probleem en hoe het is opgelost'],
        },
        {
          kicker: 'Google Forms · Sheets · Agenda',
          title: 'Sweet Crumb Bakery: een bestelsysteem dat vanzelf loopt',
          intro: 'Een bakkerij nam afhaalbestellingen aan via telefoon en chat en verloor steeds het overzicht: wie had wat besteld, en voor wanneer? Ik bouwde een gratis systeem met Google-tools: klanten bestellen via een formulier en de rest gaat automatisch.',
          stats: [{ b: '60+', t: 'voorbeeldbestellingen in het systeem' }, { b: '5', t: 'bestelstatussen' }, { b: '3', t: 'automatische markeringen' }, { b: '€ 0', t: 'per maand aan software' }],
          did: [
            'Een bestelformulier met de productlijst, afhaaldatum en -tijd en ruimte voor opmerkingen',
            'Een bestelsheet waarin elke bestelling automatisch een nummer, prijs en totaal krijgt',
            'Statussen van Nieuw tot Opgehaald, met rijen die zichzelf markeren: vandaag ophalen, te laat, nog te bevestigen',
            'Een dashboard met de afhalingen van vandaag, openstaande bestellingen, de omzet van de laatste 7 en 30 dagen en de best verkochte producten',
            'Elke afhaling komt in Google Agenda, dus je hebt de dagplanning altijd op je telefoon',
          ],
          result: 'De bakkerij ziet in één oogopslag de afhalingen van vandaag, achterstallige bestellingen en de omzet, zonder te betalen voor software.',
          caps: ['Het formulier dat klanten invullen', 'Dashboard dat zichzelf bijwerkt', 'Bestelsheet met statussen en automatische markeringen', 'Afhalingen in Google Agenda'],
        },
      ],
    },
    lab: {
      label: 'Lab',
      h2: 'Conceptwerk',
      lede: 'Eigen projecten die laten zien hoe ik van begin tot eind met data en code werk. Elk project draait live in je browser, op gegenereerde voorbeelddata.',
      tag: 'Concept · voorbeelddata',
      open: 'Open live ↗',
      items: [
        { t: 'Verkoopdashboard', k: 'Dashboard · JavaScript · SVG', o: 'Een jaar aan bestellingen van een fictieve koffiebranderij, omgezet in een interactief dashboard: omzetontwikkeling, verdeling per kanaal en regio, productresultaten en een heatmap per weekdag en uur. Elke grafiek reageert op de filters.', tags: ['KPI’s met vergelijking', 'Filters', 'Heatmap'] },
        { t: 'SQL-playground', k: 'SQL · SQLite in de browser', o: 'Een database met ritten van deelfietsen die je zelf kunt doorzoeken. Acht analysevragen, elk met de SQL die het antwoord geeft en een korte conclusie. Pas elke query aan en voer hem uit op de echte tabellen.', tags: ['Live SQL', 'Joins en windowfuncties', 'Automatische grafieken'] },
        { t: 'CSV-opschoner', k: 'Tool · JavaScript', o: 'De opschoonstappen die ik op exports van klanten toepas, gebundeld in een kleine tool: datums, prijzen, landen, hoofdletters en dubbele rijen in één keer gecorrigeerd, met elke wijziging gemarkeerd. Je bestand verlaat je computer niet.', tags: ['Eigen bestand', 'Wijzigingen zichtbaar', 'Download schone CSV'] },
        { t: 'Cohortanalyse', k: 'Analyse · Cohorten', o: 'Twaalf maandcohorten van een maaltijdbox-abonnement: wie blijft betalen, wie haakt af, en wat een kortingsactie en een betere onboarding opleveren. Uitgewerkt in heldere conclusies.', tags: ['Cohort-heatmap', 'Retentiecurves', 'Conclusies'] },
        { t: 'Factuurgenerator', k: 'Web-app · Print CSS', o: 'Een kleine app voor freelancers en winkels: regels, btw en korting worden direct berekend, met factuurnummering en een nette A4-pagina om te printen of als pdf op te slaan.', tags: ['Live A4-voorbeeld', 'Lokaal opgeslagen', 'Opslaan als pdf'] },
      ],
    },
    sites: {
      label: 'Werk',
      h2: 'Ons werk',
      note: 'Werkende demosites die we maakten voor echte branches. Ze werken allemaal op je telefoon, in meerdere talen. Open er een en probeer het.',
      goLive: 'Open de site ↗',
      cats: { all: 'Alles', beauty: 'Beauty en verzorging', food: 'Eten en winkels', fitness: 'Sport en welzijn', trades: 'Vakmensen en auto', property: 'Vastgoed' }, catsLabel: 'Filter op branche',
      items: {
        barbier: { bran: 'Barbershop', opis: 'Zwart, wit en barbersrood, met grote letters. Een live stoelenbord, een menu dat elke snit laat zien en boeken dat eindigt met een gestempelde afsprakenkaart.', tagi: ['Live stoelenbord', 'Online boeken', 'Menu met foto’s'] },
        kapsalon: { bran: 'Kapsalon', opis: 'Rustig ontwerp in tijdschriftstijl, met een prijscalculator op haarlengte, behandeling en stylist, en een afspraakformulier dat de uitkomst meeneemt.', tagi: ['Prijscalculator', 'Team', 'Afspraakaanvraag'] },
        nagelstudio: { bran: 'Nagelstudio', opis: 'Zacht, rustig ontwerp met een kleurstudio: probeer kleur, vorm en afwerking voordat je boekt.', tagi: ['Kleurkiezer', 'Afspraakaanvraag', 'Cadeaubon'] },
        trainer: { bran: 'Personal trainer', opis: 'Rustige grafietlook van een privéstudio. Een interactieve grafiek van 12 weken, een prijsschakelaar en een quiz die het intakeformulier invult.', tagi: ['Grafiek van 12 weken', 'Trajectquiz', 'Gratis intake'] },
        schilder: { bran: 'Schildersbedrijf', opis: 'Een prijscalculator, kamers met wat ze kostten en wat er misging, en een lijst met wat de schilders van je nodig hebben.', tagi: ['Prijscalculator', 'Offerteformulier', 'Projecten'] },
        restauracja: { bran: 'Restaurant', opis: 'Een restaurantsite met meerdere pagina’s. Gasten kiezen een tafel op de plattegrond, met eerlijke notities, en die gaat mee met de reservering.', tagi: ['Meerdere pagina’s', 'Reserveren', '3D-model'] },
        oktan: { bran: 'Autogarage', opis: 'Een stoere site in carbonstijl met prijslijst, online afspraak maken, een galerij en live te zien of de garage open is.', tagi: ['Prijslijst', 'Online afspraken'] },
        nieruchomosci: { bran: 'Makelaar', opis: 'Zes woningen waarbij ook het minpunt staat, met filters en een calculator voor de volledige aankoopkosten.', tagi: ['Aanbod filteren', 'Hypotheekcalculator'] },
        kawiarnia: { bran: 'Café', opis: 'Een menukaart met filters, een overzicht van wat wanneer op is, en een stempelkaart op je telefoon.', tagi: ['Menu met filters', 'Stempelkaart'] },
        installateur: { bran: 'Installateur', opis: 'Een storingskiezer met prijs en aankomsttijd, vier voorbeeldbonnetjes en een postcodecheck.', tagi: ['Storingskiezer', 'Postcodecheck', '24/7 storingsdienst'] },
        bloemist: { bran: 'Bloemist', opis: 'Een boeketsamensteller met kaartje, een aftelklok voor bezorging vandaag en per maand wat er in het seizoen is.', tagi: ['Boeket samenstellen', 'Aftelklok bezorging', 'Abonnementen'] },
        trimsalon: { bran: 'Trimsalon', opis: 'Vrolijk en warm, met een prijscalculator op formaat, vacht en behandeling, en een afspraakformulier dat de uitkomst meeneemt.', tagi: ['Prijscalculator', 'Afspraakaanvraag', 'Vaste klanten'] },
        yoga: { bran: 'Yogastudio', opis: 'Rustig en licht, met een weekrooster dat je filtert op dag en niveau, vrije plekken en reserveren in twee tikken.', tagi: ['Lesrooster', 'Les reserveren', 'Prijzen'] },
        mechanik: { bran: 'Autowerkplaats', opis: 'Wijs op de tekening aan waar het geluid zit en zie wat het kan kosten. Plus korte antwoorden op de vragen die iedereen stelt.', tagi: ['Arbeidsprijzen', 'Vrije bruggen'] },
      },
    },
    kontakt: {
      label: 'Contact',
      h2: 'Vertel ons over je zaak',
      p: 'Een paar zinnen is genoeg. Binnen 24 uur krijg je van ons ideeën, een prijs en een datum. Liever bellen? Plan een gratis gesprek van 20 minuten.',
    },
    footer: { tx: 'Vervo Studio ontwerpt en bouwt websites voor lokale ondernemers, vanuit Maastricht. In het Nederlands, Engels en Pools.', data: 'We doen ook datawerk:', kvk: 'KvK' },
    formMsgs: {
      subject: 'Nieuw bericht via vervostudio.com',
      incomplete: 'Vul in wat je doet en hoe we je kunnen bereiken.',
      sending: 'Versturen…',
      ok: 'Bedankt! Je bericht is verstuurd. We reageren meestal binnen 24 uur.',
      fail: 'Versturen is niet gelukt. Probeer het zo nog eens, of mail ons rechtstreeks.',
    },
  },
};
