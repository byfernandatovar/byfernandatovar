import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import test from 'node:test';

const asModule = code => `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`;
const messagesUrl = asModule(stripTypeScriptTypes(readFileSync(new URL('../app/lib/messages.ts', import.meta.url), 'utf8')));
const source = stripTypeScriptTypes(readFileSync(new URL('../app/lib/locale.ts', import.meta.url), 'utf8'));
const { localeFromPath, localizedPath, translate } = await import(asModule(source.replace('"./messages"', JSON.stringify(messagesUrl))));

test('Spanish is the default; only the complete /en segment selects English', () => {
  for (const path of ['/', '/about', '/pricing', '/enquiry', '/portfolio/en']) assert.equal(localeFromPath(path), 'es');
  for (const path of ['/en', '/en/', '/en/contact', '/en/precios/leon']) assert.equal(localeFromPath(path), 'en');
});

test('language switching preserves the page, search parameters and anchor', () => {
  assert.equal(localizedPath('/contact?from=pricing#form', 'en'), '/en/contact?from=pricing#form');
  assert.equal(localizedPath('/en/contact?from=pricing#form', 'es'), '/contact?from=pricing#form');
  assert.equal(localizedPath('/', 'en'), '/en');
  assert.equal(localizedPath('/en', 'es'), '/');
  assert.equal(localizedPath('/en?source=nav', 'es'), '/?source=nav');
  assert.equal(localizedPath('/en/precios/leon', 'en'), '/en/precios/leon');
});

test('downloads, external destinations, endpoints and anchors are not prefixed', () => {
  for (const path of ['/api/contact', '/brochures/brochure-leon.pdf', '#paquetes', 'https://instagram.com/byfernandatovar/', '//example.com', 'mailto:hello@example.com']) {
    assert.equal(localizedPath(path, 'en'), path);
  }
});

test('both languages have their own navigation and booking terms', () => {
  assert.equal(translate('Home', 'es'), 'Inicio');
  assert.equal(translate('Pricing', 'es'), 'Precios');
  assert.equal(translate('Pricing', 'en'), 'Pricing');
  assert.match(translate('Para reservar la fecha, se requiere un anticipo del 35% del monto total.', 'en'), /35%/);
  assert.match(translate('Los viáticos están incluidos para cualquier destino dentro de la República Mexicana.', 'en'), /within Mexico/);
  assert.equal(translate('Descargar brochure', 'en'), 'Download brochure');
  assert.equal(translate('The Signature', 'es'), 'The Signature');
});
