import { defineGuide } from '../../lib/guide-types';
import { cur, J, poa } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'enduring-power-of-attorney', group: 'poa', order: 23, tool: 'poa-fee', defaults: { jur: idx('ni'), docs: 1 },
  related: ['enduring-power-of-attorney-ireland', 'enduring-power-of-attorney-australia', 'enduring-power-of-attorney-nz', 'probate-northern-ireland'],
  sources: ['niCourt', 'ieDss', 'nzEpa', 'opgFees'],
  en: {
    slug: 'enduring-power-of-attorney', nav: 'Enduring power of attorney (NI and elsewhere)', card: 'Where EPAs are still made, Northern Ireland fees to 2028.',
    title: 'Enduring power of attorney 2026: NI fees and other countries',
    description: 'Enduring power of attorney in 2026: where EPAs are still made, the Northern Ireland fee for 2026, 2027 and 2028, and how Ireland and other places compare.',
    h1: 'Enduring power of attorney: where it is still used and what registration costs',
    intro: (h) => `Enduring power of attorney: in Northern Ireland, registering an EPA costs ${cur(h, 'ni', poa(h, 'ni').register)}. Pick another jurisdiction to compare.`,
    resume: (h) => {
      const ni = J(h, 'ni').poa!, n1 = ni[1], n2 = ni[2];
      return `An enduring power of attorney (EPA) is a power that continues after the donor loses mental capacity. England and Wales replaced it with the lasting power of attorney in 2007, but EPAs signed there before October 2007 can still be registered, for the same ${cur(h, 'ew', poa(h, 'ew').register)} fee as an LPA. Northern Ireland still uses the EPA: once the attorney believes the donor is losing capacity, the attorney must apply to register it with the Office of Care and Protection of the High Court. The fee is ${cur(h, 'ni', poa(h, 'ni').register)} from ${h.date(poa(h, 'ni').from)}, rising to ${cur(h, 'ni', n1.register)} on ${h.date(n1.from)} and ${cur(h, 'ni', n2.register)} on ${h.date(n2.from)}, under the Court of Judicature Fees (Amendment) Order (Northern Ireland) 2026. Ireland modernised its EPA in 2023: registration with the Decision Support Service costs ${cur(h, 'ie', poa(h, 'ie').register)} and notification on loss of capacity ${cur(h, 'ie', poa(h, 'ie').notify!)}. Australian states and New Zealand also call their documents enduring powers, but have no general registration fee.`;
    },
    faqs: (h) => [
      { q: 'Is an old English EPA still valid?', a: `Yes, if it was signed before 1 October 2007. It can be used for financial decisions while the donor has capacity, but must be registered with the Office of the Public Guardian, for ${cur(h, 'ew', poa(h, 'ew').register)}, as soon as the attorney believes the donor is becoming mentally incapable.` },
      { q: 'When must a Northern Ireland EPA be registered?', a: 'When the attorney has reason to believe the donor is, or is becoming, mentally incapable. The attorney gives notice to the donor and certain relatives, then applies to the Office of Care and Protection. Until registration, the attorney’s powers are suspended once capacity is lost, except to protect the donor’s property.' },
      { q: 'Does Northern Ireland plan to introduce lasting powers of attorney?', a: 'The Mental Capacity Act (Northern Ireland) 2016 provides for lasting powers of attorney, but that part has not been brought into force. Until it is, the enduring power under the 1987 Order remains the document to make, and existing EPAs stay valid.' },
    ],
    body: (h) => {
      const ni = J(h, 'ni').poa!;
      const rows = ni.map((p) => [h.date(p.from), cur(h, 'ni', p.register)]);
      return `
<h2>Enduring power of attorney fees in Northern Ireland</h2>
${h.table(['From', 'Application to register an EPA'], rows, 'Office of Care and Protection fee, Court of Judicature Fees Order', ['l', 'r'])}
<p>The fee is item 44 of the ${h.src('niCourt', '2026 fees order')}, which also prices an application made on the court’s direction and a search of the register.</p>

<h2>Making an EPA in Northern Ireland</h2>
<ol>
<li>Use the prescribed form; the donor signs before a witness, and each attorney signs too.</li>
<li>The attorney may use it for money matters straight away if the donor agrees.</li>
<li>When capacity starts to fail, the attorney notifies the donor and relatives on the prescribed list.</li>
<li>The attorney applies to register with the Office of Care and Protection and pays the fee.</li>
</ol>
<p>An EPA in Northern Ireland covers property and financial affairs only, not health or welfare decisions.</p>

<h2>Comparison</h2>
<ul>
<li><strong>Ireland</strong>: the 2023 EPA covers property and personal welfare, registered with the ${h.src('ieDss', 'Decision Support Service')} while the donor still has capacity. See ${h.a('enduring-power-of-attorney-ireland', 'EPA in Ireland')}.</li>
<li><strong>Australia</strong>: each state has its own form and witnessing rules; see ${h.a('enduring-power-of-attorney-australia', 'EPA in Australia')}.</li>
<li><strong>New Zealand</strong>: property and personal care EPAs, witnessed by an independent lawyer, with no register; see ${h.a('enduring-power-of-attorney-nz', 'EPA in New Zealand')}.</li>
</ul>
`;
    },
  },
});
