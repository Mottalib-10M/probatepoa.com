import { defineGuide } from '../../lib/guide-types';
import { poa } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'enduring-power-of-attorney-nz', group: 'poa', order: 27, tool: 'poa-fee', defaults: { jur: idx('nz'), docs: 2 }, locked: ['jur'],
  related: ['probate-new-zealand', 'power-of-attorney', 'applying-for-power-of-attorney'],
  sources: ['nzEpa', 'nzPppr'],
  en: {
    slug: 'enduring-power-of-attorney-nz', nav: 'Enduring power of attorney in New Zealand', card: 'Property and personal care EPAs, the independent witness.',
    title: 'Enduring power of attorney NZ 2026: types, witness and cost',
    description: 'Enduring power of attorney in New Zealand for 2026: property and personal care EPAs, the independent lawyer as witness, who can act, and what it costs.',
    h1: 'Enduring power of attorney in New Zealand: two kinds and an independent witness',
    intro: 'Enduring power of attorney in NZ: New Zealand has no government registration fee for an EPA. The cost is the witness’s time.',
    resume: (h) => `New Zealand has two kinds of enduring power of attorney under Part 9 of the Protection of Personal and Property Rights Act 1988: one for property and one for personal care and welfare. There is no register and no government fee. The donor signs in front of a witness who must be independent of the attorney: a lawyer, an authorised officer of a trustee corporation such as the Public Trust, or a qualified legal executive, who certifies that the donor understood the document and was not pressured. That witness charges for their time, which is the main cost. The attorney must be at least ${h.num(poa(h, 'nz').attorneyMinAge!)}, not bankrupt and not subject to a court order about their own affairs. Only one person can be the personal care and welfare attorney, while a trustee corporation can act for property only. A property EPA can start straight away or on incapacity; a welfare EPA only on incapacity. Signing must be in person: the remote witnessing allowed during the pandemic has ended.`,
    faqs: (h) => [
      { q: 'How much does an EPA cost in New Zealand?', a: 'There is no government fee. Lawyers and trustee companies charge for advising and witnessing; prices vary, and some offer a reduced rate for both EPAs together. Going to the Family Court about an EPA is free. Ask for the full price before booking, including any fee for holding the original.' },
      { q: 'Can my partner witness my EPA in New Zealand?', a: 'No. The witness must be independent of the attorney and one of the listed professionals: a lawyer, an authorised trustee corporation officer or a qualified legal executive. Family members cannot witness, even if they are not being appointed, and the witness must explain the effect of the EPA to the donor before signing.' },
      { q: 'Who can be an attorney under a New Zealand EPA?', a: `An individual aged at least ${h.num(poa(h, 'nz').attorneyMinAge!)}, not bankrupt and not under a personal or property order themselves. A trustee corporation can be the property attorney. For personal care and welfare, only one individual can be named at a time, though a successor can be named.` },
    ],
    body: (h) => `
<h2>The two kinds of enduring power of attorney in NZ</h2>
${h.table(['', 'Property', 'Personal care and welfare'], [['Covers', 'money, assets, bills, house', 'health, accommodation, daily care'], ['Starts', 'now or on incapacity', 'only on incapacity'], ['Attorneys', 'one or more, or a trustee corporation', 'one individual'], ['Government fee', 'none', 'none']], 'Enduring powers of attorney under the PPPR Act 1988')}
<p>Source: ${h.src('nzEpa', 'Office for Seniors')} and the ${h.src('nzPppr', 'Protection of Personal and Property Rights Act 1988')}.</p>

<h2>Making one</h2>
<ol>
<li>Choose attorneys and decide when the property EPA starts.</li>
<li>Book an independent lawyer, trustee corporation officer or legal executive.</li>
<li>Sign in person before them; they sign the certificate.</li>
<li>Each attorney signs their acceptance in front of a separate witness.</li>
</ol>

<h2>Using it</h2>
<p>For a welfare EPA, and a property EPA that starts on incapacity, a medical certificate of incapacity is needed. The attorney must consult the donor as far as practicable and keep records. The Family Court can review an attorney’s decisions.</p>

<h2>After death</h2>
<p>The EPA ends and the executor applies for ${h.a('probate-new-zealand', 'probate')}.</p>
`,
  },
});
