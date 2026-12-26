// Checks that need no browser:  node tools/test.mjs
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import test from 'node:test';

const root = new URL('../', import.meta.url),
  text = f => readFileSync(new URL(f, root), 'utf8');
globalThis.window = { adhan: createRequire(import.meta.url)('../lib/adhan.umd.min.js') };
const { PRAYERS, timesOn, next } = await import('../js/prayer.js');
const { CITIES } = await import('../js/cities.js');
const at = (city, loc) => ({ city, loc, method: 'auto', asr: 'standard' });

test('every city has five prayer times in order, all through the year', () => {
  for (const c of CITIES)
    for (let m = 0; m < 12; m++) {
      const x = timesOn(at(c.id), new Date(2026, m, 21)),
        T = PRAYERS.map(k => +x[k]);
      assert.ok(
        T.every((v, i) => v > 0 && (!i || v > T[i - 1])),
        `${c.id}, month ${m + 1}`,
      );
    }
});
test('places without sunrise or sunset still have times', () => {
  const S = at('loc', { lat: 69.65, lon: 18.96, tz: 'Europe/Oslo' });
  for (const m of [5, 11]) for (const v of Object.values(timesOn(S, new Date(2026, m, 21)))) assert.ok(+v > 0);
});
test('an Isha after midnight is still the next prayer when the day changes', () => {
  const S = at('loc', { lat: 47.2184, lon: -1.5536, tz: 'Europe/Paris' });
  assert.equal(next(S, new Date('2026-06-21T22:05:00Z')).key, 'isha');
});
test('every word of the interface is there in four languages', () => {
  const rows = [...text('js/i18n.js').matchAll(/(\w+):\[((?:'[^']*',?)+)\]/g)];
  assert.ok(rows.length > 100);
  for (const [, k, v] of rows) if (k !== 'ORDER' && k !== 'ownTr') assert.equal(v.match(/'[^']+'/g)?.length, 4, k); // Arabic needs no ownTr
});
test('every script is kept for use without a connection and loaded early', () => {
  const files = [
      ...readdirSync(new URL('js/', root)),
      ...readdirSync(new URL('js/pages/', root)).map(f => 'pages/' + f),
    ],
    sw = text('sw.js'),
    html = text('index.html');
  for (const f of files.filter(f => f.endsWith('.js'))) {
    assert.ok(sw.includes(`'${f.slice(0, -3)}'`), `sw.js: ${f}`);
    assert.ok(html.includes(`href="js/${f}"`), `index.html: ${f}`);
  }
});
