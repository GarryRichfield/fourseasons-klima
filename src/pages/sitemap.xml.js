// Oldaltérkép a keresőknek. Új oldal felvételekor ide is be kell írni az útvonalát.
import { business } from '../data/site.js';

const pages = ['/', '/futes-klimaval/', '/adatkezeles/'];

export function GET() {
  const body = '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + pages.map((p) => `  <url><loc>${business.url}${p}</loc></url>`).join('\n')
    + '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
