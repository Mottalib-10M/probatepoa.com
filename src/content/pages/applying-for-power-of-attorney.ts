import { defineGuide } from '../../lib/guide-types';
import { cur, poa } from '../_t';

export default defineGuide({
  id: 'applying-for-power-of-attorney', group: 'poa', order: 22, tool: 'poa-fee', defaults: { docs: 1 },
  related: ['lasting-power-of-attorney', 'power-of-attorney', 'enduring-power-of-attorney-ireland', 'power-of-attorney-ontario'],
  sources: ['opgRegister', 'opgFees', 'scPoa', 'ieEpa'],
  en: {
    slug: 'applying-for-power-of-attorney', nav: 'Applying for power of attorney for a parent', card: 'While they can still sign, and what to do if they cannot.',
    title: 'Applying for power of attorney 2026: help a parent sign',
    description: 'Applying for power of attorney in 2026 for a parent: what they must sign while they still have capacity, the fee, and the court route if it is already too late.',
    h1: 'Applying for power of attorney for a parent or partner',
    intro: 'Applying for power of attorney starts with the person themselves. The person must make the power themselves while they still understand it. Check the official fee where they live.',
    resume: (h) => `You cannot apply for power of attorney over someone else: the person must grant it, while they still have the mental capacity to understand what they are signing. What families call applying for power of attorney is helping a parent or partner make the document, then registering it. In England and Wales that means a lasting power of attorney, ${cur(h, 'ew', poa(h, 'ew').register)} per document to register; in Scotland a continuing or welfare power, ${cur(h, 'sc', poa(h, 'sc').register)}; in Ireland an enduring power with the Decision Support Service, ${cur(h, 'ie', poa(h, 'ie').register)}. If the person has already lost capacity, it is too late for a power of attorney. The family must then ask a court or tribunal to appoint someone: a deputy through the Court of Protection in England and Wales, a guardian under the Adults with Incapacity Act in Scotland, a decision-making representative in Ireland. That route takes months and costs more, which is why acting early matters, especially after a diagnosis of dementia.`,
    faqs: () => [
      { q: 'How do I know if my parent still has capacity to make a power of attorney?', a: 'Capacity is judged for the specific decision at the time: can they understand what the power does, who they are choosing, and the risks, and communicate their choice? A diagnosis of dementia does not by itself remove capacity. If in doubt, ask their doctor to assess and record it, which also protects the document from challenge.' },
      { q: 'Can I sign the power of attorney on my parent’s behalf?', a: 'Only in narrow cases: someone may sign at the donor’s direction and in their presence if they physically cannot sign, with extra witnesses. The decision must still be the donor’s own. An attorney can never sign the document that appoints them on the donor’s behalf.' },
      { q: 'What does a court deputyship cost compared with an LPA?', a: 'Far more. In England and Wales there is a Court of Protection application fee, often a medical assessment fee, a security bond, and an annual supervision fee to the Public Guardian, plus legal costs if a solicitor applies. An LPA costs only its registration fee if the family completes it.' },
    ],
    body: (h) => `
<h2>Applying for power of attorney, step 1: talk early</h2>
<p>The conversation is easier before a crisis. Explain that a power of attorney keeps control with them: they choose who acts, what for, and with what limits, and they can revoke it while they have capacity.</p>

<h2>Step 2: choose the right document</h2>
<p>Use the document of the place where they live: ${h.a('lasting-power-of-attorney', 'LPA in England and Wales')}, ${h.a('power-of-attorney-scotland', 'continuing and welfare powers in Scotland')}, ${h.a('enduring-power-of-attorney', 'enduring power in Northern Ireland')}, ${h.a('enduring-power-of-attorney-ireland', 'enduring power in Ireland')}, ${h.a('power-of-attorney-ontario', 'continuing power and personal care power in Ontario')}, and so on. The tool above gives the official fee.</p>

<h2>Step 3: the independent check</h2>
<p>Every system requires someone independent to confirm the donor understands and is not being pressured: a certificate provider, a doctor, a solicitor. Book this person early; a doctor may charge for the certificate.</p>

<h2>Step 4: sign and register</h2>
<p>Signatures must be in the right order and properly witnessed. In England and Wales, Scotland, Northern Ireland and Ireland the document must then be registered: with the ${h.src('opgRegister', 'Office of the Public Guardian')} in England and Wales, the Public Guardian in Falkirk, the Office of Care and Protection in Belfast, or the Decision Support Service in Dublin. Registration fees are on each page.</p>

<h2>If capacity has already gone</h2>
<ul>
<li><strong>England and Wales</strong>: apply to the Court of Protection to be appointed deputy for property and affairs, and less often for health and welfare.</li>
<li><strong>Scotland</strong>: apply to the sheriff court for an intervention order or a guardianship order under the Adults with Incapacity (Scotland) Act 2000.</li>
<li><strong>Ireland</strong>: apply to the Circuit Court for a decision-making representation order under the 2015 Act.</li>
<li><strong>Canada, Australia, New Zealand</strong>: a guardianship or trusteeship application to the provincial or state tribunal or court.</li>
</ul>
<p>The appointment comes with supervision and annual reporting that an attorney does not face.</p>

<h2>Banks while you wait</h2>
<p>Banks have third-party mandates that let someone manage an account while the holder still has capacity; they end when capacity is lost. They are a stop-gap, not a substitute for a power of attorney.</p>
`,
  },
});
