import { defineGuide } from '../../lib/guide-types';
import { fee, cur, J } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'probate-fees-alberta', group: 'probate', order: 14, tool: 'probate-fee', defaults: { jur: idx('ab'), value: 400000 }, locked: ['jur'],
  related: ['probate-fees-ontario', 'probate-fees-bc', 'letters-of-administration', 'power-of-attorney'],
  sources: ['abFees', 'abWsa', 'abPoa'],
  en: {
    slug: 'probate-fees-alberta', nav: 'Probate fees in Alberta', card: 'Five flat surrogate fees, capped low.',
    title: 'Probate fees Alberta 2026: court fee by estate value',
    description: 'Probate fees in Alberta for 2026: the five flat court fees by net value of property in Alberta, the cap, who inherits without a will, and the POA witness.',
    h1: 'Probate fees in Alberta: five flat fees and a low ceiling',
    intro: (h) => `Alberta’s fee stops at ${fee(h, 'ab', 5000000)}, however large the estate. Enter the net value of property in Alberta.`,
    resume: (h) => {
      const b = h.M.enVigueur(J(h, 'ab').probate).bands;
      return `Alberta charges one of the lowest probate fees in Canada. The Court of King’s Bench fee for issuing a grant of probate or administration, or resealing a grant from elsewhere, depends on the net value of property in Alberta: ${cur(h, 'ab', b[0][1])} up to ${cur(h, 'ab', b[0][0]!)}, ${cur(h, 'ab', b[1][1])} up to ${cur(h, 'ab', b[1][0]!)}, ${cur(h, 'ab', b[2][1])} up to ${cur(h, 'ab', b[2][0]!)}, ${cur(h, 'ab', b[3][1])} up to ${cur(h, 'ab', b[3][0]!)}, and ${cur(h, 'ab', b[4][1])} above. An estate of ${cur(h, 'ab', 2000000)} pays the same ${fee(h, 'ab', 2000000)} as one a tenth of its size, where Ontario would charge ${fee(h, 'on', 2000000)}. Because the fee is so low, Albertans rarely restructure assets to avoid probate. The fee is paid once, when the personal representative files the application with the Court of King’s Bench, and the same scale applies to resealing a grant made in another province. Without a will, a surviving spouse or adult interdependent partner takes the whole estate when every child is also theirs, and otherwise the greater of ${cur(h, 'ab', J(h, 'ab').intestacy.legacyOther!)} and half.`;
    },
    faqs: (h) => [
      { q: 'Does property outside Alberta count towards the Alberta probate fee?', a: 'No. The fee is based on the net value of property in Alberta. Land in another province needs its own grant or a resealing there, with that province’s fee. Debts are deducted, which is why a heavily mortgaged house may land in a lower band.' },
      { q: 'What is an adult interdependent partner?', a: 'Alberta’s term for a partner who is not married to the deceased but lived with them in a relationship of interdependence for at least three years, or for less with a child together, or under a written agreement. For intestacy they are treated exactly like a spouse.' },
      { q: 'How many witnesses does an Alberta enduring power of attorney need?', a: `One, under section 2 of the Powers of Attorney Act, and neither the attorney nor their spouse or partner may act as witness. There is no register and no government fee: the document takes effect once properly signed, either immediately or on incapacity as it states.` },
    ],
    body: (h) => {
      const b = h.M.enVigueur(J(h, 'ab').probate).bands;
      const rows = b.map(([up, f], i) => [up === null ? `Over ${cur(h, 'ab', b[i - 1][0]!)}` : `Up to ${cur(h, 'ab', up)}`, cur(h, 'ab', f)]);
      return `
<h2>Probate fees in Alberta: the table</h2>
${h.table(['Net value of property in Alberta', 'Court fee'], rows, 'Alberta surrogate fee for issuing or resealing a grant', ['l', 'r'])}
<p>The scale is on the ${h.src('abFees', 'Alberta court fees page')}. There is no per-thousand element, no surcharge and no separate tax.</p>

<h2>Applying</h2>
<p>The personal representative files the surrogate forms with the Court of King’s Bench, including an inventory of property and debts, and pays the fee. Lawyers handle most applications, but individuals may apply themselves using the court’s forms. Notice must be served on beneficiaries and, in some cases, the spouse or partner, who has rights in the family home.</p>

<h2>No will in Alberta</h2>
<p>Under the ${h.src('abWsa', 'Wills and Succession Act')}, a spouse or adult interdependent partner takes everything if every descendant of the deceased is also their descendant. If not, the partner takes the greater of ${cur(h, 'ab', J(h, 'ab').intestacy.legacyOther!)} and half the net estate, and the descendants share the rest. The prescribed ${cur(h, 'ab', J(h, 'ab').intestacy.legacyOther!)} comes from a regulation that expires at the end of 2031 unless renewed. Our ${h.a('letters-of-administration', 'intestacy calculator')} assumes all children are shared and says so.</p>

<h2>Comparing provinces</h2>
<p>For the same estate, ${h.a('probate-fees-ontario', 'Ontario')} and ${h.a('probate-fees-bc', 'British Columbia')} charge many times more because their rate applies per thousand dollars without a cap.</p>

<h2>Wills</h2>
<p>An Alberta will must be signed in the presence of two witnesses present at the same time, or be entirely handwritten by the will-maker. The court can validate a will with a formal defect when the evidence shows what the deceased intended.</p>
`;
    },
  },
});
