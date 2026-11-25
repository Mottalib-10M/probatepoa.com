import { defineGuide } from '../../lib/guide-types';
import { cur, J } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'online-will-kit', group: 'wills', order: 31, tool: 'will-check', defaults: { jur: idx('ew'), witnesses: 1, together: 0 },
  related: ['how-to-make-a-will', 'role-of-executor', 'contentious-probate'],
  sources: ['ewWills9', 'ewWills15', 'nzWills', 'onSlra'],
  en: {
    slug: 'online-will-kit', nav: 'Online will kits: what they cannot do', card: 'Where DIY wills fail, and the signing step no website can do.',
    title: 'Online will kit 2026: where DIY wills work and where fail',
    description: 'Online will kit or DIY will in 2026: what a kit can do, the signing step no website replaces, the estates it does not suit, and a check of how yours was signed.',
    h1: 'Online will kits: what they do well and where they fail',
    intro: 'Online will kit or not, Most DIY wills that fail are badly signed, not badly worded. Check how yours was signed.',
    resume: () => `An online will kit or will-writing website produces the text of a will from your answers, often for a fraction of a solicitor’s price, and for a simple estate (a home, savings, everything to a partner then the children) the result can be perfectly good. What no website can do is sign it for you. The will only becomes valid when you print it and sign it in front of the witnesses your jurisdiction requires: two adults present at the same time in England and Wales, Ireland, Northern Ireland, New Zealand and most of Canada and Australia, one in Scotland. Kits fail most often at that step: one witness instead of two, witnesses signing on different days, or a partner who inherits acting as witness and losing the gift. They also suit some situations badly: blended families, a business, property abroad, a beneficiary with a disability, or a wish to leave someone out. The checker above tests the signing; for anything complicated, the money saved on a kit is small next to the cost of a dispute.`,
    faqs: () => [
      { q: 'Is a will made with an online kit legally binding?', a: 'Yes, if it is signed and witnessed correctly. The law does not care who drafted the text: a solicitor, a website or the will-maker. It cares about the writing, the signature, the age and capacity of the will-maker and the witnesses. A kit that was never signed properly is not a will at all.' },
      { q: 'Can I sign a will by video or electronically?', a: 'It depends where you live. England and Wales allowed video witnessing temporarily, and that measure has ended. British Columbia accepts electronic wills, and Ontario allows remote witnessing with a lawyer or paralegal. New Zealand’s pandemic permission has ended. Elsewhere, sign on paper with witnesses physically present.' },
      { q: 'Should I store my DIY will at home?', a: 'You can, but tell the executor exactly where. A will that cannot be found is treated as if it never existed, and a copy is much harder to prove. Probate registries and some courts offer a deposit service for a small fee, and solicitors store wills free of charge in many cases.' },
    ],
    body: (h) => `
<h2>What an online will kit does well</h2>
<ul>
<li>Names executors and guardians for children.</li>
<li>Leaves everything to a partner, then to children in equal shares.</li>
<li>Adds specific gifts and a charity legacy.</li>
<li>Produces clear wording that registries see every day.</li>
</ul>

<h2>Where it often goes wrong</h2>
<ul>
<li><strong>Signing</strong>: the most common fault. The ${h.src('ewWills9', 'Wills Act 1837')} demands two witnesses present together in England and Wales, and the ${h.src('ewWills15', 'section 15')} rule takes away a witness’s gift.</li>
<li><strong>Blended families</strong>: leaving everything to a new spouse can disinherit children of a first relationship.</li>
<li><strong>Property abroad</strong>: another country may apply its own succession rules to land there.</li>
<li><strong>Disinheriting someone</strong>: invites a family provision claim; see ${h.a('contentious-probate', 'contentious probate')}.</li>
<li><strong>Disabled beneficiaries</strong>: an outright gift can stop means-tested benefits; a trust may be needed.</li>
<li><strong>Business assets and farms</strong>: tax reliefs depend on the wording.</li>
</ul>

<h2>The signing checklist</h2>
<ol>
<li>Print the final version and read every page.</li>
<li>Choose two adult witnesses who inherit nothing, nor do their spouses.</li>
<li>Sign at the end with both watching.</li>
<li>Both witnesses sign in your presence.</li>
<li>Do not attach anything afterwards.</li>
</ol>
<p>Run the checker above with what actually happened. In Ontario, a will entirely in your own handwriting is valid without witnesses under the ${h.src('onSlra', 'Succession Law Reform Act')}; a printed kit is not handwritten.</p>

<h2>Courts that rescue defective wills</h2>
<p>New Zealand, under the ${h.src('nzWills', 'Wills Act 2007')}, and several Canadian provinces and Australian states let a court accept a will with a formal defect. England, Wales, Northern Ireland and Ireland do not. More on ${h.a('how-to-make-a-will', 'how to make a valid will')}.</p>

<h2>After death</h2>
<p>The executor you named will apply for the grant; ${h.a('role-of-executor', 'the executor’s role')} explains what they will face.</p>
`,
  },
});
