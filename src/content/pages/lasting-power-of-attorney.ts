import { defineGuide } from '../../lib/guide-types';
import { cur, poa } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'lasting-power-of-attorney', group: 'poa', order: 21, tool: 'poa-fee', defaults: { jur: idx('ew'), docs: 2 }, locked: ['jur'],
  related: ['applying-for-power-of-attorney', 'power-of-attorney', 'power-of-attorney-scotland', 'role-of-executor'],
  sources: ['opgFees', 'opgRegister'],
  en: {
    slug: 'lasting-power-of-attorney', nav: 'Lasting power of attorney (England and Wales)', card: 'The OPG fee per LPA, reductions and registration time.',
    title: 'Lasting power of attorney cost 2026: OPG fee and timing',
    description: 'Lasting power of attorney cost in 2026: the Office of the Public Guardian fee per LPA, the half fee and exemption, repeat applications and registration time.',
    h1: 'Lasting power of attorney: the registration fee and how long it takes',
    intro: (h) => `Lasting power of attorney cost: each LPA costs ${cur(h, 'ew', poa(h, 'ew').register)} to register. Choose one or both types. A power of attorney ends at death: after that, the executor uses the will and probate.`,
    resume: (h) => {
      const p = poa(h, 'ew');
      return `A lasting power of attorney (LPA) is the legal document that lets people you trust make decisions for you in England and Wales if you can no longer make them yourself. There are two types, one for property and financial affairs and one for health and welfare, and each must be registered with the Office of the Public Guardian before it can be used. Registration costs ${cur(h, 'ew', p.register)} per LPA, so ${cur(h, 'ew', p.register * 2)} for both, a fee in force since ${h.date(p.from)}. The fee is halved if the donor’s income is below ${cur(h, 'ew', p.lowIncome!)} a year, and waived for people on certain means-tested benefits. If an application is rejected and resubmitted within three months, the repeat fee is half. GOV.UK says it takes ${h.num(p.weeks![0])} to ${h.num(p.weeks![1])} weeks to register an LPA when there are no mistakes. An LPA made with a solicitor costs more, but the official fee is the same.`;
    },
    faqs: (h) => [
      { q: 'Do I need both types of LPA?', a: `Most people make both, because a bank cannot rely on a health and welfare LPA and a doctor cannot rely on a property and financial affairs one. Each costs ${cur(h, 'ew', poa(h, 'ew').register)} to register. Some people start with the financial LPA, which can be used straight away with their consent.` },
      { q: 'Who can be a certificate provider for an LPA?', a: 'Someone who has known the donor well for at least two years, or a professional such as a doctor or solicitor. They confirm the donor understands the LPA and is not being pressured. Family members of the donor or the attorneys, and the attorneys themselves, cannot act as certificate provider.' },
      { q: 'Can an LPA be used before it is registered?', a: 'No. An unregistered LPA has no legal effect, even if fully signed. Registration can be started while the donor still has capacity, which is the sensible time, so the document is ready when needed. A registered LPA remains valid until the donor dies or revokes it.' },
    ],
    body: (h) => {
      const p = poa(h, 'ew');
      return `
<h2>Lasting power of attorney cost and reductions</h2>
<ul>
<li>Standard fee: ${cur(h, 'ew', p.register)} per LPA (${cur(h, 'ew', p.register * 2)} for one of each type).</li>
<li>Half fee: ${cur(h, 'ew', p.register / 2)} if the donor’s gross annual income is below ${cur(h, 'ew', p.lowIncome!)}.</li>
<li>No fee: if the donor receives certain means-tested benefits. Universal Credit is assessed only for the remission, not as an automatic exemption.</li>
<li>Repeat application within three months of a rejected one: ${cur(h, 'ew', p.register / 2)}.</li>
</ul>
<p>The figures are those of the ${h.src('opgFees', 'Office of the Public Guardian fee notice')}, updated in 2026. The same fee applies to registering an old enduring power of attorney.</p>

<h2>Making the LPA</h2>
<ol>
<li>Choose attorneys, and whether they act jointly or separately, and replacements.</li>
<li>Choose a certificate provider and, if you wish, people to notify.</li>
<li>Complete the forms online or on paper.</li>
<li>Sign in the right order: donor, certificate provider, then attorneys, each signature witnessed.</li>
<li>Send it for registration and pay the fee.</li>
</ol>

<h2>Registration</h2>
<p>The OPG checks the forms and allows a period for objections before registering. ${h.src('opgRegister', 'GOV.UK')} says it takes ${h.num(p.weeks![0])} to ${h.num(p.weeks![1])} weeks if there are no mistakes; errors mean returning the forms, sometimes from scratch. The tool above shows the fee for one or two documents.</p>

<h2>Health and welfare decisions</h2>
<p>A health and welfare LPA can only be used once the donor lacks capacity to make the decision. The donor can choose whether the attorneys may refuse life-sustaining treatment; that choice must be made explicitly on the form.</p>

<h2>When there is no LPA</h2>
<p>If someone loses capacity without one, the family must apply to the Court of Protection to be appointed deputy, a slower and costlier process with annual supervision fees. ${h.a('applying-for-power-of-attorney', 'Applying for power of attorney')} explains the routes.</p>

<h2>Elsewhere in the UK</h2>
<p>Scotland and Northern Ireland have their own documents and fees: see ${h.a('power-of-attorney-scotland', 'Scotland')} and ${h.a('enduring-power-of-attorney', 'enduring power of attorney')}.</p>
`;
    },
  },
});
