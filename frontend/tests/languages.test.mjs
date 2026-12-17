import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import test from 'node:test';
import { createRequestHandler } from 'react-router';

const server = readdirSync(new URL('../build/server/', import.meta.url)).find(name => name.startsWith('nodejs_'));
if (!server) throw new Error('Run npm run build before running the language rendering tests.');
const build = await import(new URL(`../build/server/${server}/index.js`, import.meta.url));
const handle = createRequestHandler(build, 'production');
const visible = html => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '').replace(/<style\b[^>]*>[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ');
const pages = ['', '/about', '/contact', '/pricing', '/precios/leon', '/precios/destino', '/portfolio', '/portfolio/weddings', '/portfolio/portraits', '/portfolio/moments', '/portfolio/couples'];
for (const locale of ['es', 'en']) {
  for (const page of pages) {
    const path = locale === 'en' ? `/en${page}` : page || '/';
    test(`${path} renders ${locale} on the server with localized navigation`, async () => {
      const response = await handle(new Request(`http://localhost${path}`));
      assert.equal(response.status, 200);
      const html = await response.text();
      assert.match(html, new RegExp(`<html lang="${locale}"`));
      const text = visible(html);
      const prefix = locale === 'en' ? '/en' : '';
      for (const target of ['/about', '/contact', '/portfolio']) assert.ok(html.includes(`href="${prefix}${target}"`), `${target} keeps ${locale}`);
      const isPricingPage = page === '/pricing' || page.startsWith('/precios/');
      const noindex = /<meta name="robots" content="noindex"\s*\/?\s*>/;
      if (isPricingPage) {
        assert.match(html, noindex);
      } else {
        assert.doesNotMatch(html, noindex);
        assert.doesNotMatch(html, /href="(?:\/en)?\/(?:pricing|precios\/(?:leon|destino))"/);
      }
      assert.ok(html.includes('hrefLang="es"') || html.includes('hrefLang="en"') || html.includes('hreflang="es"'));
      if (locale === 'es') {
        assert.ok(text.includes('Sobre mí'));
        assert.ok(!/\b(Home|Contact|Inquire|Sending|Welcome)\b/.test(text), text.slice(0, 300));
      } else {
        assert.ok(text.includes('About'));
        assert.ok(!/\b(Bienvenidos|Paquetes|Términos|Sígueme|Inicio)\b/.test(text), text.slice(0, 300));
      }
      if (page === '/contact') assert.ok(text.includes(locale === 'es' ? 'Fecha de la boda' : 'Wedding date'));
      if (page === '/precios/leon') assert.ok(text.includes('$100,000') && text.includes('$115,000'));
      if (page === '/precios/destino') assert.ok(text.includes('$110,000') && text.includes('$130,000'));
      if (page.startsWith('/precios/')) {
        assert.ok(!/href="[^"]*\.pdf(?:[?#][^"]*)?"/i.test(html), 'Pricing pages do not offer PDF downloads');
      }
    });
  }
}

test('unsupported language prefixes stay 404', async () => {
  const response = await handle(new Request('http://localhost/fr/pricing'));
  assert.equal(response.status, 404);
});
