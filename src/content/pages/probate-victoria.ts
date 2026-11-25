import { defineGuide } from '../../lib/guide-types';
import { fee, cur, J, nilText, contestText } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'probate-victoria', group: 'probate', order: 18, tool: 'probate-fee', defaults: { jur: idx('vic'), value: 800000 }, locked: ['jur'],
  related: ['probate-australia', 'probate-nsw', 'enduring-power-of-attorney-australia', 'letters-of-administration'],
  sources: ['vicFees', 'vicSmall', 'vicFaq', 'vicApa'],
  en: {
    slug: 'probate-victoria', nav: 'Probate in Victoria', card: 'Probate Office fees 2026-27, the small estates service.',
    title: 'Probate Victoria 2026-27: Probate Office fees, small estates',
    description: 'Probate in Victoria for 2026-27: Probate Office fees by estate value, the small estates service and its limit, current processing, and the statutory legacy.',
    h1: 'Probate in Victoria: Probate Office fees, small estates and processing',
    intro: (h) => `No fee ${nilText(h, 'vic')}. Enter the gross value of the Victorian assets to see the 2026-27 fee.`,
    resume: (h) => {
      const v = J(h, 'vic'), b = h.M.enVigueur(v.probate).bands;
      return `In Victoria the Probate Office of the Supreme Court charges nothing for estates with Victorian assets ${nilText(h, 'vic')}. Above that, the 2026-27 fees effective from 1 July 2026 are ${cur(h, 'vic', b[1][1])} under ${cur(h, 'vic', b[1][0]!)}, ${cur(h, 'vic', b[2][1])} under ${cur(h, 'vic', b[2][0]!)}, ${cur(h, 'vic', b[3][1])} under ${cur(h, 'vic', b[3][0]!)}, rising to ${cur(h, 'vic', b[7][1])} for estates of ${cur(h, 'vic', b[6][0]!)} or more. Notice of the application is published on RedCrest for ${cur(h, 'vic', v.notice as number)}. For small estates, below ${cur(h, 'vic', v.smallEstate as number)} for deaths between 1 July 2026 and 30 June 2027, the Probate Office can prepare the application for the family, for a fee of ${cur(h, 'vic', v.smallEstateFee as number)}. The Office publishes a target of ${h.num(v.wait!.published![0])} to ${h.num(v.wait!.published![1])} working days, but in late November 2026 it was reviewing applications received about ${h.num(v.wait!.weeks![0])} weeks earlier. Family provision claims must be filed within ${contestText(h, 'vic')} of the grant.`;
    },
    faqs: (h) => [
      { q: 'What is Victoria’s small estates service?', a: `For estates below ${cur(h, 'vic', J(h, 'vic').smallEstate as number)}, the Probate Office prepares the application from the information the family provides, so no lawyer is needed. The limit is indexed each 1 July; for deaths in 2025-26 it was ${cur(h, 'vic', J(h, 'vic').smallEstatePrev as number)}. The service has its own fee on top of any probate fee.` },
      { q: 'What is the statutory legacy in Victoria for 2026-27?', a: `For deaths from 1 July 2026 to 30 June 2027 it is ${cur(h, 'vic', J(h, 'vic').intestacy.legacyOther!)}. It applies only when the deceased had children who are not also the surviving partner’s: the partner takes the personal chattels, the legacy with interest, and half of the rest. Otherwise the partner takes everything.` },
      { q: 'How many witnesses does a Victorian enduring power of attorney need?', a: 'Two adult witnesses, one of whom must be authorised to witness affidavits (such as a lawyer or a Justice of the Peace) or be a medical practitioner, under section 35 of the Powers of Attorney Act 2014. Neither witness may be a relative of the principal or the attorney.' },
    ],
    body: (h) => {
      const v = J(h, 'vic'), b = h.M.enVigueur(v.probate).bands, prev = v.previousBands as number[];
      const rows = b.map(([up, f], i) => [up === null ? `${cur(h, 'vic', b[i - 1][0]!)} or more` : i === 0 ? `Under ${cur(h, 'vic', up)}` : `Under ${cur(h, 'vic', up)}`, f === 0 ? 'Nil' : cur(h, 'vic', f), prev[i] === 0 ? 'Nil' : cur(h, 'vic', prev[i])]);
      return `
<h2>The fee scale</h2>
${h.table(['Gross Victorian assets', 'From 1 July 2026', '2025-26'], rows, 'Supreme Court of Victoria Probate Office fee', ['l', 'r', 'r'])}
<p>Source: ${h.src('vicFees', 'Supreme Court fees effective 1 July 2026')}. The fee is based on the value of assets in Victoria; assets interstate are dealt with by resealing in that state.</p>

<h2>Applying</h2>
<ol>
<li>Advertise the intended application on RedCrest, the court’s online system, and wait at least fourteen days.</li>
<li>File the application on RedCrest with the original will, the affidavit and the inventory of assets and liabilities.</li>
<li>Answer requisitions from the Probate Office.</li>
<li>Receive the grant.</li>
</ol>
<p>The ${h.src('vicFaq', 'Probate FAQs')} publish the week of applications currently being reviewed.</p>

<h2>Small estates</h2>
<p>The ${h.src('vicSmall', 'small estates page')} explains eligibility: the estate must be below the indexed limit and the application is made by a family member. The Office prepares the papers and the applicant signs them.</p>

<h2>No will in Victoria</h2>
<p>Under the ${h.src('vicApa', 'Administration and Probate Act 1958')}, a partner takes the whole estate when every child is also theirs. Where there are children of another relationship, the partner takes chattels, the statutory legacy of ${cur(h, 'vic', v.intestacy.legacyOther!)} and half the rest. The ${h.a('letters-of-administration', 'intestacy calculator')} assumes shared children and says so.</p>

<h2>Family provision</h2>
<p>An eligible person must file within ${contestText(h, 'vic')} of the grant; the court can extend the time. Since 2015, adult children must show they were dependent on the deceased or had a moral claim the will ignored, a narrower test than in New South Wales.</p>
`;
    },
  },
});
