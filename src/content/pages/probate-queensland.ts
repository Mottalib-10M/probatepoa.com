import { defineGuide } from '../../lib/guide-types';
import { fee, cur, J, contestText } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'probate-queensland', group: 'probate', order: 19, tool: 'contest', defaults: { jur: idx('qld'), weeks: 20 }, locked: ['jur'],
  related: ['probate-australia', 'probate-nsw', 'enduring-power-of-attorney-australia', 'contentious-probate'],
  sources: ['qldFees', 'qldApply', 'qldSuccession', 'qldPoa'],
  en: {
    slug: 'probate-queensland', nav: 'Probate in Queensland', card: 'One flat Supreme Court fee, advertising, nine-month claims.',
    title: 'Probate Queensland 2026-27: flat fee and claim time limit',
    description: 'Probate in Queensland for 2026-27: the flat Supreme Court fee, advertising in the Queensland Law Reporter, the nine-month claim limit and shares with no will.',
    h1: 'Probate in Queensland: one flat fee, compulsory advertising and a nine-month clock',
    intro: (h) => `Queensland charges ${fee(h, 'qld', 500000)} for every estate. The tool counts the weeks left for a family provision claim, which runs from the death.`,
    resume: (h) => {
      const q = J(h, 'qld');
      return `Queensland charges a single Supreme Court fee of ${fee(h, 'qld', 500000)} for an application for probate or letters of administration in 2026-27, whatever the value of the estate; the courts raised it by 3.4 per cent on 1 July 2026 in line with government indexation. Before filing, the applicant must advertise the intended application in the Queensland Law Reporter, send a copy of the notice to the Public Trustee and wait seven days, then allow fourteen days after publication for objections. Queensland is also unusual on family provision: a spouse, child or dependant must start proceedings within ${contestText(h, 'qld')} of the death, and an executor who distributes after six months without notice of a claim is protected. Without a will, a spouse with children takes the household chattels, ${cur(h, 'qld', q.intestacy.legacy![0]!)}, and half the rest with one child or a third with more; with no children, everything.`;
    },
    faqs: (h) => [
      { q: 'When can a Queensland executor safely distribute the estate?', a: `From six months after the death, if no one has given written notice of a family provision claim. If notice arrives within that time, the executor should hold the estate until ${contestText(h, 'qld')} after the death, when an unfiled claim can no longer be brought without the court’s leave.` },
      { q: 'Who can witness a Queensland enduring power of attorney?', a: 'One eligible witness: a justice of the peace, commissioner for declarations, notary public or lawyer, under the Powers of Attorney Act 1998. The witness signs a certificate that the principal appeared to understand the document. Registration with Titles Queensland is needed only before the attorney deals with land.' },
      { q: 'Does Queensland have a small estate procedure?', a: 'There is no statutory small estate certificate. Banks and other holders decide for themselves whether to release funds without a grant, and the Public Trustee of Queensland can administer small estates. Land in the deceased’s sole name needs a grant whatever its value.' },
    ],
    body: (h) => {
      const q = J(h, 'qld');
      return `
<h2>Probate in Queensland: the fee</h2>
<p>The ${h.src('qldFees', 'Supreme Court fees page')} lists ${fee(h, 'qld', 500000)} for filing an application for probate or letters of administration from 1 July 2026; the same fee applies to resealing. An estate of ${cur(h, 'qld', 200000)} and one of ${cur(h, 'qld', 5000000)} pay the same.</p>

<h2>Applying, step by step</h2>
<ol>
<li>Publish a notice of intended application in the Queensland Law Reporter.</li>
<li>Send a copy to the Public Trustee and wait seven days.</li>
<li>Wait fourteen days after publication for objections.</li>
<li>File the application, the affidavit of the executor and the original will with the Supreme Court registry and pay the fee.</li>
</ol>
<p>The ${h.src('qldApply', 'Queensland Courts guide')} lists the forms.</p>

<h2>Claims against the estate</h2>
<p>Under section 41 of the ${h.src('qldSuccession', 'Succession Act 1981')}, family provision proceedings must be instituted within ${contestText(h, 'qld')} after the death, and written notice of the intention to claim must reach the executor within six months. The tool above counts down from the death date you give.</p>

<h2>No will</h2>
<p>Schedule 2 of the Succession Act: a spouse with issue takes ${cur(h, 'qld', q.intestacy.legacy![0]!)} and the household chattels, plus half the rest with one child or one third with more children; the children share the remainder. Without issue, the spouse takes everything. Use the ${h.a('letters-of-administration', 'intestacy calculator')}.</p>

<h2>Wills</h2>
<p>A Queensland will is signed by an adult in the presence of two witnesses present at the same time, both of whom attest and sign. A will made by a minor is not valid unless an exception applies, such as marriage or a court order.</p>
`;
    },
  },
});
