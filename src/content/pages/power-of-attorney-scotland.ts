import { defineGuide } from '../../lib/guide-types';
import { cur, poa } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'power-of-attorney-scotland', group: 'poa', order: 24, tool: 'poa-fee', defaults: { jur: idx('sc'), docs: 2 }, locked: ['jur'],
  related: ['confirmation-scotland', 'lasting-power-of-attorney', 'applying-for-power-of-attorney', 'power-of-attorney'],
  sources: ['scPoa'],
  en: {
    slug: 'power-of-attorney-scotland', nav: 'Power of attorney in Scotland', card: 'Continuing and welfare powers, the OPG fee now and in 2027.',
    title: 'Power of attorney Scotland 2026: OPG fee and the 2027 rise',
    description: 'Power of attorney in Scotland for 2026: continuing and welfare powers, the Public Guardian fee now and from 1 April 2027, and the certificate it needs.',
    h1: 'Power of attorney in Scotland: continuing, welfare, and the registration fee',
    intro: (h) => `Power of attorney in Scotland: one combined document covers money and welfare. Registration costs ${cur(h, 'sc', poa(h, 'sc').register)} today.`,
    resume: (h) => {
      const p = poa(h, 'sc'), n = h.M.poaNext('sc')!;
      return `Scotland has its own powers of attorney under the Adults with Incapacity (Scotland) Act 2000. A continuing power of attorney covers money and property; a welfare power of attorney covers personal and health decisions; many people combine both in a single document. Before it can be used, the power must be registered with the Office of the Public Guardian (Scotland) in Falkirk. From ${h.date(p.from)} the fee for submitting a continuing, welfare or combined power is ${cur(h, 'sc', p.register)}, up from the previous ${cur(h, 'sc', h.M.jur('sc').poaPrevious as number)}, under the 2026 Public Guardian fee regulations, which also set ${cur(h, 'sc', n.register)} from ${h.date(n.from)}. Because one combined deed covers both kinds of decision, a Scottish family usually pays one fee where an English one pays two. The document must carry a certificate from a solicitor, a practising advocate or a registered medical practitioner, who interviews the granter and confirms they understand it and are not under undue influence. A welfare power can only be used once the granter lacks capacity.`;
    },
    faqs: (h) => [
      { q: 'Who signs the certificate on a Scottish power of attorney?', a: 'A solicitor, a practising member of the Faculty of Advocates or a registered medical practitioner. They must interview the granter immediately before the granter signs, and confirm the granter understands the nature and extent of the power and is not acting under undue influence. Solicitors usually charge for preparing the deed and the certificate together.' },
      { q: 'What happens if I submit my power of attorney in March 2027?', a: `It pays the fee in force on the day it is submitted: ${cur(h, 'sc', poa(h, 'sc').register)} until 31 March 2027, then ${cur(h, 'sc', h.M.poaNext('sc')!.register)}. The regulations also raise the fees for a deed of amendment and duplicate certificates, so a family planning to register next spring saves by sending the papers before April.` },
      { q: 'Is an English LPA valid in Scotland?', a: 'Scottish courts and the Public Guardian generally recognise powers granted elsewhere in the UK, but banks and care providers in Scotland may ask for a Scottish document. Someone who moves to Scotland permanently is usually advised to grant a new Scottish power.' },
    ],
    body: (h) => {
      const p = poa(h, 'sc'), n = h.M.poaNext('sc')!;
      return `
<h2>Fees</h2>
${h.table(['Fee', `From ${h.date(p.from)}`, `From ${h.date(n.from)}`], [['Submission of a continuing, welfare or combined power', cur(h, 'sc', p.register), cur(h, 'sc', n.register)]], 'Office of the Public Guardian (Scotland) fees', ['l', 'r', 'r'])}
<p>Source: ${h.src('scPoa', 'Adults with Incapacity (Public Guardian’s Fees) (Scotland) Amendment Regulations 2026')}. The Public Guardian can waive or reduce fees for granters on certain benefits or a low income.</p>

<h2>The three kinds</h2>
<ul>
<li><strong>Continuing</strong>: money, property, bills, investments. Can start straight away or only on incapacity, as the granter chooses.</li>
<li><strong>Welfare</strong>: where to live, care, medical treatment. Only usable once the granter cannot make the decision.</li>
<li><strong>Combined</strong>: both in one document, one fee.</li>
</ul>

<h2>Making and registering</h2>
<ol>
<li>Prepare the document stating the powers, the attorneys and any conditions.</li>
<li>The certifier interviews the granter and signs the certificate.</li>
<li>The granter signs.</li>
<li>Submit to the Public Guardian with the fee, usually online.</li>
<li>The registered power is returned with a certificate of registration, and the attorney can start.</li>
</ol>

<h2>Without a power of attorney</h2>
<p>If someone loses capacity first, the family must apply to the sheriff court for an intervention order or a guardianship order, slower and more expensive. ${h.a('applying-for-power-of-attorney', 'Applying for power of attorney')} compares the routes across countries.</p>

<h2>After death</h2>
<p>The power ends on death. The executor then applies for ${h.a('confirmation-scotland', 'confirmation')}.</p>
`;
    },
  },
});
