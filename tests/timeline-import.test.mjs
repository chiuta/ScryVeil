// Import cronologie: îmbină fără dubluri, respinge fișiere invalide; textele există în toate cele 8 limbi.
// Rulare: PW_ROOT=/opt/npm-tools/package.json node tests/timeline-import.test.mjs
import {createRequire} from 'node:module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
const KEY = 'scryveil.timeline';
const b = await chromium.launch({args: ['--no-sandbox']});
const ctx = await b.newContext(); await ctx.route(/^https?:/, r => r.abort());
const page = await ctx.newPage(); let fail = 0;
const chk = (n, c, x) => { console.log((c ? 'ok  ' : 'FAIL ') + n + (c ? '' : ' ' + JSON.stringify(x))); if (!c) fail = 1; };
const rec = (d, t, n) => ({d, t, score: {n, max: 100}, dns: {A: ['203.0.113.1']}});
await page.goto(FILE);
const imp = async (obj, raw) => { await page.setInputFiles('#tlFile', {name: 'x.json', mimeType: 'application/json', buffer: Buffer.from(raw !== undefined ? raw : JSON.stringify(obj))}); await page.waitForTimeout(300); };
const stored = () => page.evaluate((k) => { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; }, KEY);
const msg = () => page.textContent('#tlMsg');
await imp({app: 'scryveil', kind: 'timeline', records: [rec('example.com', '2026-10-01T10:00:00Z', 80), rec('example.com', '2026-10-02T10:00:00Z', 70), rec('<img src=x onerror=alert(1)>', '2026-10-02T10:00:00Z', 1), {d: 'bad.example', t: 'nu-e-data', score: {n: 1}}]});
let s = await stored();
chk('2 înregistrări valide importate, cele invalide ignorate', s && s.list.length === 2, s);
chk('mesaj de succes', /imported/i.test(await msg()), await msg());
await imp({app: 'scryveil', kind: 'timeline', records: [rec('example.com', '2026-10-01T10:00:00Z', 80), rec('example.com', '2026-10-03T10:00:00Z', 60)]});
s = await stored();
chk('fără dubluri, una nouă adăugată', s.list.length === 3, s.list.length);
await imp(null, '{"app":"altceva"}');
chk('fișier străin respins', /invalid/i.test(await msg()) && (await stored()).list.length === 3, await msg());
await imp(null, 'nu e json');
chk('JSON stricat respins', /invalid/i.test(await msg()), await msg());
await imp({app: 'scryveil', kind: 'timeline', records: [rec('example.com', '2026-10-01T10:00:00Z', 80)]});
chk('nimic nou', /no new/i.test(await msg()), await msg());
const EXP = {ro: 'Importă JSON', fr: 'Importer JSON', de: 'JSON importieren', hu: 'JSON importálása'};
for (const l of Object.keys(EXP)) {
  const r = await page.evaluate(async (l) => { const sel = document.querySelector('#lang, select[id*=ang]'); sel.value = l; sel.dispatchEvent(new Event('change', {bubbles: true})); await new Promise(r => setTimeout(r, 100)); return document.getElementById('tlImport').textContent; }, l);
  chk('buton tradus ' + l, r === EXP[l], r);
}
await b.close(); process.exit(fail);
