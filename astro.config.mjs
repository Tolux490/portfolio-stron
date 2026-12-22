import { defineConfig } from 'astro/config';

export default defineConfig({
  // Własna domena (GitHub Pages/Cloudflare + CNAME) — potrzebne do sitemap i tagów OG
  site: 'https://vervostudio.com',
  // base zostaje domyślne ('/') — domena apex, strona w katalogu głównym.
  // Sitemap: ręczny plik public/sitemap.xml (tylko strona główna; dema są noindex).
  // Angielski jest pod '/', polski pod '/pl/'. Stary adres '/en/' przekierowuje na '/'.
  redirects: {
    '/en': '/',
    // wygasłe oferty i usunięte strony prowadzą do bezpłatnego podglądu
    '/free-website': '/pricing/',
    '/pl/darmowa-strona': '/pl/pricing/',
    '/nl/gratis-website': '/nl/pricing/',
    '/calc': '/pricing/',
    '/about': '/',
    '/pl/about': '/pl/',
    '/nl/about': '/nl/',
    // dema: usunięte podstrony z przykładowymi opiniami i wymyślonym zespołem
    '/restauracja/opinie': '/restauracja/',
    '/restauracja/en/opinie': '/restauracja/en/',
    '/oktan/o-nas': '/oktan/',
    '/oktan/en/o-nas': '/oktan/en/',
  },
});
