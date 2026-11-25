import { defineGuide } from '../../lib/guide-types';
import { cur, poa } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'enduring-power-of-attorney-ireland', group: 'poa', order: 25, tool: 'poa-fee', defaults: { jur: idx('ie'), docs: 1 }, locked: ['jur'],
  related: ['probate-ireland', 'enduring-power-of-attorney', 'applying-for-power-of-attorney'],
  sources: ['ieDss', 'ieEpa'],
  en: {
    slug: 'enduring-power-of-attorney-ireland', nav: 'Enduring power of attorney in Ireland', card: 'DSS registration and notification fees, statements needed.',
    title: 'Enduring power of attorney Ireland 2026: DSS fees and steps',
    description: 'Enduring power of attorney in Ireland for 2026: Decision Support Service fees to register and to activate, the statements needed and the objection period.',
    h1: 'Enduring power of attorney in Ireland: Decision Support Service fees and steps',
    intro: (h) => `Enduring power of attorney in Ireland has two fees: ${cur(h, 'ie', poa(h, 'ie').register)} to register now, ${cur(h, 'ie', poa(h, 'ie').notify!)} to activate later.`,
    resume: (h) => {
      const p = poa(h, 'ie');
      return `Since 26 April 2023, enduring powers of attorney in Ireland are made under the Assisted Decision-Making (Capacity) Act 2015 and registered with the Decision Support Service (DSS). The donor chooses attorneys for property and affairs, personal welfare, or both. The EPA must be registered with the DSS within ${h.num(p.registerWithinMonths!)} months of being made, for a fee of ${cur(h, 'ie', p.register)}; at that point it is not yet in force. When the donor loses capacity, the attorney notifies the DSS, with statements from two doctors or healthcare professionals, and pays ${cur(h, 'ie', p.notify!)}; only then can the attorney act. Each stage opens a ${h.num(p.objectionWeeks!)}-week period in which notice parties can object. The EPA needs statements from the donor, a doctor or healthcare professional, a solicitor or barrister, and each attorney, plus two witnesses. Fees can be waived for donors with low income. EPAs made under the old 1996 Act before April 2023 remain valid and are registered with the Wards of Court office.`;
    },
    faqs: (h) => [
      { q: 'Can a nursing home owner be my attorney in Ireland?', a: 'Not if you live in their nursing home, unless they are a close relative. The 2015 Act also excludes people under eighteen and anyone convicted of an offence against you. Bankrupts and people convicted of fraud can act only for personal welfare, not for property and affairs.' },
      { q: 'Does it cost anything to revoke an Irish EPA?', a: `No. Revoking is free, while a variation costs ${cur(h, 'ie', poa(h, 'ie').register)}, the same as registration. A search of the register and certified copies are charged separately. To revoke, the donor notifies the DSS while they still have capacity, and the attorneys are told.` },
      { q: 'What can a notice party do if they disagree with the EPA?', a: `They have ${h.num(poa(h, 'ie').objectionWeeks!)} weeks from the date notice was given, at registration and again at notification, to lodge an objection with the DSS, for example that the donor was pressured or that the attorney is unsuitable. Late objections are not accepted.` },
    ],
    body: (h) => {
      const p = poa(h, 'ie');
      return `
<h2>Enduring power of attorney fees in Ireland</h2>
${h.table(['Step', 'Fee'], [['Register the EPA', cur(h, 'ie', p.register)], ['Notify loss of capacity (activation)', cur(h, 'ie', p.notify!)], ['Vary a registered EPA', cur(h, 'ie', p.register)], ['Revoke', 'free']], 'Decision Support Service fees', ['l', 'r'])}
<p>Source: ${h.src('ieDss', 'Decision Support Service fees')}. A waiver applies below an income threshold set by the 2023 fees regulations.</p>

<h2>Steps</h2>
<ol>
<li>Draft the EPA on the DSS online system, naming attorneys and the decisions they may take.</li>
<li>Collect the statements: donor, doctor or healthcare professional, solicitor or barrister (no undue influence), each attorney.</li>
<li>Sign before two witnesses.</li>
<li>Register with the DSS within the time limit and pay the fee; notice parties are told.</li>
<li>Later, when capacity is lost: notify with two medical statements and pay the activation fee.</li>
</ol>
<p>${h.src('ieEpa', 'Citizens Information')} sets out the statements in detail.</p>

<h2>Old EPAs</h2>
<p>An EPA made under the 1996 Act before 26 April 2023 is still valid. It is registered with the Registrar of Wards of Court, not the DSS, though complaints about it now go to the DSS.</p>

<h2>After death</h2>
<p>The EPA ends on death, and the executor applies for ${h.a('probate-ireland', 'probate')}.</p>
`;
    },
  },
});
