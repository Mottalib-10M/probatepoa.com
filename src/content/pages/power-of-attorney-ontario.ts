import { defineGuide } from '../../lib/guide-types';
import { poa } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'power-of-attorney-ontario', group: 'poa', order: 26, tool: 'will-check', defaults: { jur: idx('on'), witnesses: 2, age: 70 }, locked: ['jur'],
  related: ['probate-fees-ontario', 'power-of-attorney', 'applying-for-power-of-attorney'],
  sources: ['onPoa', 'onSlra'],
  en: {
    slug: 'power-of-attorney-ontario', nav: 'Power of attorney in Ontario', card: 'Property and personal care, free kit, two witnesses.',
    title: 'Power of attorney Ontario 2026: free forms and witness rules',
    description: 'Power of attorney in Ontario for 2026: property and personal care powers, ages, the free government kit, the two witnesses, and signing a valid will too.',
    h1: 'Power of attorney in Ontario: property, personal care and the witness rules',
    intro: 'Ontario charges nothing to make or register a power of attorney. The tool checks the will you sign alongside it.',
    resume: (h) => {
      const p = poa(h, 'on');
      return `Ontario has two powers of attorney under the Substitute Decisions Act, 1992: a continuing power of attorney for property, which covers money and assets and can keep working after you lose capacity, and a power of attorney for personal care, which covers health, housing and daily life once you cannot decide for yourself. You must be at least ${h.num(p.minAge!)} to make one for property and sixteen for personal care. There is no government fee and no register: the Ontario government publishes a free kit, and the document is valid once signed in the presence of ${h.num(p.witnesses!)} witnesses. Witnesses cannot be the attorney, the attorney’s spouse or partner, your own spouse, partner or child, or anyone under eighteen. Many people make the powers at the same time as their will, which must also be witnessed by two people present together, unless it is entirely handwritten. A power of attorney ends on death; the estate trustee named in the will then takes over and pays the estate administration tax.`;
    },
    faqs: () => [
      { q: 'Does an Ontario power of attorney need a lawyer?', a: 'No. The government kit can be completed and signed by anyone with capacity, and it is legally valid. A lawyer helps where assets are complex, where family conflict is likely, or where you want detailed instructions, and a lawyer’s involvement makes a later challenge to your capacity harder.' },
      { q: 'What happens in Ontario if there is no power of attorney for property?', a: 'The Office of the Public Guardian and Trustee may become your statutory guardian of property after a capacity assessment, unless a family member applies to replace it. For personal care, health practitioners turn to the substitute decision-maker hierarchy in the Health Care Consent Act, starting with a spouse or partner.' },
      { q: 'Does the land registry accept any Ontario power of attorney?', a: 'Land transactions under a power of attorney go through Ontario’s electronic land registration system, which has its own requirements. The registry also rejects documents that contain personal information such as identity card copies or bank statements, so keep those out of the power itself.' },
    ],
    body: (h) => `
<h2>Power of attorney in Ontario: the two documents</h2>
<ul>
<li><strong>Continuing power of attorney for property</strong>: banking, bills, investments, real estate. Usable immediately unless the document says it starts only on incapacity.</li>
<li><strong>Power of attorney for personal care</strong>: medical treatment, where you live, nutrition, safety. Usable only when you are incapable of the decision.</li>
</ul>
<p>The ${h.src('onPoa', 'Ontario government page')} offers both forms free of charge, with an online tool.</p>

<h2>Signing</h2>
<ol>
<li>Name one or more attorneys and say whether they act jointly or separately.</li>
<li>Add any conditions, such as a requirement to account to a family member.</li>
<li>Sign in front of two eligible witnesses, who sign too.</li>
<li>Give copies to your attorneys and your bank; keep the original safe.</li>
</ol>

<h2>Ages and capacity</h2>
<p>For property, you must understand what property you have and its value, the duty of the attorney to act for you, and that you can revoke the power. For personal care, you must understand whether the attorney has a genuine concern for your welfare.</p>

<h2>Your will at the same time</h2>
<p>An Ontario will under the ${h.src('onSlra', 'Succession Law Reform Act')} is valid if signed before two witnesses present together, or entirely handwritten and signed. The tool above checks those formal rules. The estate trustee you name will pay the ${h.a('probate-fees-ontario', 'estate administration tax')}.</p>
`,
  },
});
