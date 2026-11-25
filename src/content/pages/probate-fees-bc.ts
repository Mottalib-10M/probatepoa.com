import { defineGuide } from '../../lib/guide-types';
import { fee, cur, J } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'probate-fees-bc', group: 'probate', order: 13, tool: 'probate-fee', defaults: { jur: idx('bc'), value: 900000 }, locked: ['jur'],
  related: ['probate-fees-ontario', 'probate-fees-alberta', 'contentious-probate', 'how-to-make-a-will'],
  sources: ['bcFee', 'bcRules', 'bcWesa', 'bcPoa'],
  en: {
    slug: 'probate-fees-bc', nav: 'Probate fees in British Columbia', card: 'Probate Fee Act scale plus the court filing fee.',
    title: 'Probate fees BC 2026: Probate Fee Act and filing fee',
    description: 'Probate fees in British Columbia for 2026: the Probate Fee Act rate per $1,000, the $200 court filing fee, what value counts, and spouse shares under WESA.',
    h1: 'Probate fees in British Columbia: the per-thousand fee and the filing fee',
    intro: (h) => `Two charges add up: the probate fee and the court filing fee. On ${cur(h, 'bc', 900000)} the total is ${fee(h, 'bc', 900000)}.`,
    resume: (h) => {
      const s = h.M.enVigueur(J(h, 'bc').probate), [t1, t2] = s.tiers!;
      return `British Columbia charges two things when an executor applies for a grant of probate or administration. The probate fee, under section 2 of the Probate Fee Act, is nil for an estate of ${cur(h, 'bc', t1[0])} or less, then ${cur(h, 'bc', t1[3])} for every ${cur(h, 'bc', 1000)} or part of ${cur(h, 'bc', 1000)} between ${cur(h, 'bc', t1[0])} and ${cur(h, 'bc', t1[1]!)}, and ${cur(h, 'bc', t2[3])} for every ${cur(h, 'bc', 1000)} or part above that. The Supreme Court then charges a filing fee of ${cur(h, 'bc', s.add!.add)} for estates over ${cur(h, 'bc', s.add!.over)}. An estate of ${cur(h, 'bc', 900000)} therefore pays ${fee(h, 'bc', 900000)} in all, with no upper limit. The value is the gross value of property in BC plus, for a BC resident, intangible property anywhere. Without a will, a spouse takes the household furnishings, ${cur(h, 'bc', J(h, 'bc').intestacy.legacy![0]!)} where all the children are shared and half the rest. Children or a spouse left out of a will can apply to vary it within 180 days of the grant.`;
    },
    faqs: (h) => [
      { q: 'Is the BC probate fee calculated on the net or gross estate?', a: 'On the gross value: debts other than registered charges on BC land are not deducted. Real and tangible property situated in BC counts, and for someone who lived in BC so does intangible property such as bank accounts and shares wherever held. Assets with a named beneficiary or held jointly pass outside the estate.' },
      { q: 'Who counts as a spouse for BC intestacy?', a: `A married spouse, or someone who lived with the deceased in a marriage-like relationship for at least two years. The spouse’s fixed share is ${cur(h, 'bc', J(h, 'bc').intestacy.legacy![0]!)} when every descendant is also theirs, and ${cur(h, 'bc', J(h, 'bc').intestacy.legacyOther!)} when the deceased had children from another relationship.` },
      { q: 'Can a 16-year-old make a will in British Columbia?', a: 'Yes. WESA lowered the age to sixteen. The will must be signed in front of two witnesses present at the same time, and since 2021 an electronic will can be valid. A court can also cure a will that does not meet the formalities if it reflects the deceased’s intentions.' },
    ],
    body: (h) => {
      const rows = [25000, 50000, 150000, 500000, 900000, 2000000].map((v) => [cur(h, 'bc', v), fee(h, 'bc', v)]);
      const s = h.M.enVigueur(J(h, 'bc').probate);
      return `
<h2>Probate fees in BC by estate value</h2>
${h.table(['Gross estate', 'Probate fee plus filing fee'], rows, 'British Columbia probate fee and court filing fee combined', ['l', 'r'])}
<p>The per-thousand rates are in the ${h.src('bcFee', 'Probate Fee Act')}; the ${cur(h, 'bc', s.add!.add)} filing fee is item 1 of Schedule 1 in Appendix C of the ${h.src('bcRules', 'Supreme Court Civil Rules')}, which waives it for estates of ${cur(h, 'bc', s.add!.over)} or less.</p>

<h2>Paying</h2>
<p>The fee is paid when the grant is issued, based on the statement of assets, liabilities and distribution filed with the application. If more assets are found later, a supplementary statement is filed and more fee paid. Banks will usually release money from the deceased’s accounts to pay it.</p>

<h2>No will: WESA section 21</h2>
<p>The ${h.src('bcWesa', 'Wills, Estates and Succession Act')} gives the spouse the household furnishings, a preferential share and half the residue; the descendants share the other half. With no descendants, the spouse takes everything. Use ${h.a('letters-of-administration', 'the intestacy calculator')}.</p>

<h2>Wills variation</h2>
<p>A spouse or child who believes the will does not make adequate, just and equitable provision can sue to vary it within 180 days of the grant, and must serve the executor within 30 days after that. This claim is broader than in most jurisdictions: adult independent children can succeed. ${h.a('contentious-probate', 'Contentious probate')} compares time limits.</p>

<h2>Powers of attorney in BC</h2>
<p>An enduring power of attorney under the ${h.src('bcPoa', 'Power of Attorney Act')} needs two witnesses, or one if the witness is a lawyer or notary; there is no register and no fee. To be used at the land title office it must also meet the Land Title Act formalities.</p>
`;
    },
  },
});
