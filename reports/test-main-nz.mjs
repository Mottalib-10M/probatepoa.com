// Test à la main, rejoué en navigateur (tour 6) : Angleterre choisie sur l'accueil, puis page Nouvelle-Zélande.
// La page NZ doit montrer « Showing New Zealand » et un calcul en NZ$, jamais celui de l'Angleterre.
import { createRequire } from 'module';
const { chromium } = createRequire('/opt/homebrew/lib/node_modules/')('playwright');
const base = process.argv[2];
const b = await chromium.launch(); const p = await (await b.newContext({ locale: 'en-GB' })).newPage();
await p.goto(`${base}/en/`, { waitUntil: 'networkidle' });
await p.locator('[data-rapide]', { hasText: 'England and Wales' }).first().click();
await p.waitForTimeout(500);
const memo = await p.evaluate(() => localStorage.getItem('probatepoa-lieu'));
await p.goto(`${base}/en/probate-new-zealand/`, { waitUntil: 'networkidle' });
await p.waitForTimeout(1000);
const outil = await p.locator('[data-outil]').innerText();
await b.close();
const ok = memo && outil.includes('Showing New Zealand') && outil.includes('NZ$') && !outil.includes('England');
console.log(`mémoire=${memo}\n${outil}\n${ok ? 'OK' : 'ÉCHEC'}`); process.exit(ok ? 0 : 1);
