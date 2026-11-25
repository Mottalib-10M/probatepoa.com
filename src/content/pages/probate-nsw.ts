import { defineGuide } from '../../lib/guide-types';
import { fee, cur, J, nilText, contestText } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'probate-nsw', group: 'probate', order: 17, tool: 'probate-fee', defaults: { jur: idx('nsw'), value: 1200000 }, locked: ['jur'],
  related: ['probate-australia', 'probate-victoria', 'enduring-power-of-attorney-australia', 'letters-of-administration'],
  sources: ['nswFees', 'nswTimes', 'nswSuccession', 'nswIntestacy'],
  en: {
    slug: 'probate-nsw', nav: 'Probate in New South Wales', card: 'Seven fee bands for 2026-27, notices and current processing.',
    title: 'Probate NSW 2026-27: Supreme Court fee bands and timing',
    description: 'Probate in NSW for 2026-27: Supreme Court filing fee by estate value from 1 July 2026, last year’s fees, the notice, processing dates and the claim limit.',
    h1: 'Probate in New South Wales: the 2026-27 fee bands and how long it takes',
    intro: (h) => `Probate in NSW: seven bands on the gross value: nothing ${nilText(h, 'nsw')}, up to ${fee(h, 'nsw', 6000000)}. Enter the value to see your band.`,
    resume: (h) => {
      const n = J(h, 'nsw'), b = h.M.enVigueur(n.probate).bands, w = n.wait!;
      return `The Supreme Court of New South Wales charges a filing fee for probate, letters of administration and resealing that rises with the sworn gross value of the estate (everything in the deceased’s name, before debts). From 1 July 2026 there is no fee ${nilText(h, 'nsw')}; the fee is then ${cur(h, 'nsw', b[1][1])} under ${cur(h, 'nsw', b[1][0]!)}, ${cur(h, 'nsw', b[2][1])} under ${cur(h, 'nsw', b[2][0]!)}, ${cur(h, 'nsw', b[3][1])} under ${cur(h, 'nsw', b[3][0]!)}, and so on to ${cur(h, 'nsw', b[6][1])} for estates of ${cur(h, 'nsw', b[5][0]!)} or more. Before applying, the executor publishes an online notice of intended application, costing ${cur(h, 'nsw', n.notice as number)}, at least fourteen days before filing. The registry publishes its progress weekly: in late November 2026 it was working on probate applications filed about ${h.num(w.weeks![0])} to ${h.num(w.weeks![1])} weeks earlier, and on letters of administration filed ${h.num(w.loaWeeks![0])} to ${h.num(w.loaWeeks![1])} weeks earlier. A family provision claim must be brought within ${contestText(h, 'nsw')} of the death, not the grant.`;
    },
    faqs: (h) => [
      { q: 'How much did NSW probate cost before July 2026?', a: `The 2025-26 bands were ${(J(h, 'nsw').previousBands as number[]).slice(0, 3).map((x) => cur(h, 'nsw', x)).join(', ')} and so on, up to ${cur(h, 'nsw', (J(h, 'nsw').previousBands as number[])[5])} at the top. Fees are indexed every 1 July, so an application filed in June pays the old amount. Estates under the nil threshold paid nothing then too.` },
      { q: 'Who inherits in NSW if there is no will and the children are from an earlier relationship?', a: `The spouse takes the personal effects, a statutory legacy indexed to inflation and half of the rest; the children share the other half. The NSW Government gave the legacy as ${cur(h, 'nsw', J(h, 'nsw').intestacy.legacyOther!)} in May 2025. If every child is also the spouse’s, the spouse takes everything.` },
      { q: 'Does an NSW enduring power of attorney have to be registered?', a: `Only before the attorney deals with land. Registration in the General Register of Deeds with NSW Land Registry Services then costs ${cur(h, 'nsw', h.M.poaNow('nsw').register)} before GST for 2026-27. For bank accounts and other matters, an unregistered power properly witnessed is valid, though banks will want to see the original or a certified copy.` },
    ],
    body: (h) => {
      const n = J(h, 'nsw'), b = h.M.enVigueur(n.probate).bands, prev = n.previousBands as number[];
      const rows = b.map(([up, f], i) => [up === null ? `${cur(h, 'nsw', b[i - 1][0]!)} or more` : i === 0 ? `Under ${cur(h, 'nsw', up)}` : `${cur(h, 'nsw', b[i - 1][0]!)} to under ${cur(h, 'nsw', up)}`, f === 0 ? 'Nil' : cur(h, 'nsw', f), i === 0 ? 'Nil' : cur(h, 'nsw', prev[i - 1])]);
      return `
<h2>The fee bands</h2>
${h.table(['Gross estate', 'From 1 July 2026', '2025-26'], rows, 'NSW Supreme Court filing fee for probate, administration and reseal', ['l', 'r', 'r'])}
<p>The scale is in the court’s ${h.src('nswFees', 'filing fees schedule')}; corporate applicants pay more. The value is the gross value sworn in the inventory of property, which includes the home in the deceased’s sole name but not jointly owned property or superannuation paid directly to dependants.</p>

<h2>Applying</h2>
<ol>
<li>Publish the online notice of intended application and wait fourteen days.</li>
<li>File the summons (the application form), the executor’s affidavit (a statement sworn before a witness), the inventory of property and the original will, online or at the registry.</li>
<li>Answer any requisitions, the registrar’s questions, promptly.</li>
<li>Receive the grant.</li>
</ol>

<h2>Current processing</h2>
<p>The court publishes weekly ${h.src('nswTimes', 'processing dates')} by type of application. Letters of administration take longer than probate because the registrar must check who is entitled under the intestacy rules.</p>

<h2>No will in NSW</h2>
<p>Under the ${h.src('nswSuccession', 'Succession Act 2006')}, a spouse or de facto partner takes everything when every child is also theirs. When there are children from another relationship, the spouse takes the personal effects, the statutory legacy and half the rest, as explained on ${h.src('nswIntestacy', 'the NSW Government page')}. The legacy is indexed by formula; the latest official figure is from May 2025, and this site will update it when the next is published.</p>

<h2>Wills and claims</h2>
<p>A will must be signed by an adult before two witnesses present at the same time. An eligible person, including a spouse, de facto partner, child or dependant, can claim further provision within ${contestText(h, 'nsw')} of the death. The court can also bring certain property outside the estate back in to meet a claim, a rule found nowhere else in Australia.</p>
`;
    },
  },
});
