import { defineGuide } from '../../lib/guide-types';
import { cur, J, poa } from '../_t';
import type { JurId } from '../../lib/engine/index';

export default defineGuide({
  id: 'power-of-attorney', group: 'poa', order: 20, tool: 'poa-fee', defaults: { docs: 2 },
  lienOutil: { cible: 'applying-for-power-of-attorney', q: 'docs=2', texte: 'Find the document and the registration cost where they live' },
  related: ['lasting-power-of-attorney', 'power-of-attorney-scotland', 'enduring-power-of-attorney', 'power-of-attorney-ontario', 'applying-for-power-of-attorney'],
  sources: ['opgFees', 'scPoa', 'niCourt', 'ieDss', 'onPoa', 'nzEpa'],
  en: {
    slug: 'power-of-attorney', nav: 'Power of attorney: which one you need', card: 'LPA, continuing POA, EPA: the right document and its cost.',
    title: 'Power of attorney 2026: the right document and fee by place',
    description: 'Power of attorney in 2026 for the UK, Ireland, Canada, Australia and New Zealand: which document each place uses, how it is witnessed, and the official fee.',
    h1: 'Power of attorney: which document applies where you live, and what it costs',
    intro: 'The document and the official registration cost depend on where the person giving the power lives.',
    resume: (h) => `A power of attorney lets someone you choose make decisions for you, and the kind that matters most is the one that keeps working after you lose mental capacity. Every country on this site has one, under a different name and with different rules. England and Wales uses the lasting power of attorney, registered with the Office of the Public Guardian for ${cur(h, 'ew', poa(h, 'ew').register)} per document, with separate documents for money and for health. Scotland has continuing and welfare powers, which can be combined in one deed registered for ${cur(h, 'sc', poa(h, 'sc').register)}. Northern Ireland and Ireland still use the enduring power of attorney; in Ireland registration with the Decision Support Service costs ${cur(h, 'ie', poa(h, 'ie').register)}, plus ${cur(h, 'ie', poa(h, 'ie').notify!)} to activate it later. Ontario, British Columbia, Alberta and New Zealand have no public register and no fee: the document works once signed and witnessed properly. All of them end on death, when the executor takes over.`,
    faqs: () => [
      { q: 'What is the difference between an ordinary and a lasting or enduring power of attorney?', a: 'An ordinary (general) power of attorney stops the moment the donor loses mental capacity, which is exactly when families need it. A lasting, enduring or continuing power is designed to survive that loss. For planning ahead, only the second kind is useful; the first suits a short absence abroad.' },
      { q: 'Can a power of attorney made in one country be used in another?', a: 'Often not without extra steps. A bank in England may refuse an Ontario power, and an Irish enduring power is not registrable with the English Public Guardian. People who own property in two countries are usually advised to make a power in each, following each place’s rules.' },
      { q: 'Can I name more than one attorney?', a: 'Yes, almost everywhere. You choose whether they must act together on every decision (jointly) or can each act alone (jointly and severally), and you can name replacements. Acting jointly protects against one bad decision but stalls if one attorney becomes unavailable.' },
    ],
    body: (h) => {
      const L = (h.M.JURS as JurId[]).filter((id) => h.M.hasPoa(id));
      const rows = L.map((id) => { const p = poa(h, id); return [J(h, id).name, p.name, p.register === 0 ? 'no fee' : cur(h, id, p.register), p.witnesses ? String(p.witnesses) : 'see page']; });
      return `
<h2>Power of attorney: the document in each jurisdiction</h2>
${h.table(['Jurisdiction', 'Document', 'Fee to register', 'Witnesses'], rows, 'Powers of attorney that survive loss of capacity, and the official fee')}
<p>Fees come from the ${h.src('opgFees', 'Office of the Public Guardian (England and Wales)')}, the ${h.src('scPoa', 'Public Guardian (Scotland) fee regulations')}, the ${h.src('niCourt', 'Northern Ireland court fees order')} and the ${h.src('ieDss', 'Decision Support Service')}.</p>

<h2>Money, health, or both</h2>
<p>Most systems separate decisions about property and finances from decisions about personal welfare and health. England and Wales has two separate lasting powers; Scotland lets you combine continuing (money) and welfare powers in a single document; Ontario has a continuing power of attorney for property and a power of attorney for personal care; New Zealand separates property from personal care and welfare. Health decisions can only be used once you lack capacity to make them yourself.</p>

<h2>When it starts</h2>
<p>A financial power can usually be used straight away, with your consent, which helps if you simply want a child to manage paperwork. A welfare or health power, and an Irish enduring power, only becomes active once you have lost capacity, and in Ireland that requires a formal notification with medical statements.</p>

<h2>Safeguards</h2>
<p>Each system adds a check that the donor understood and was not pressured: a certificate provider in England and Wales, a solicitor or doctor’s certificate in Scotland, statements by a doctor and a lawyer in Ireland, an independent lawyer as witness in New Zealand. Registration opens a period in which relatives can object.</p>

<h2>Next steps</h2>
<p>Read the page for your jurisdiction: ${h.a('lasting-power-of-attorney', 'lasting power of attorney')} (England and Wales), ${h.a('power-of-attorney-scotland', 'Scotland')}, ${h.a('enduring-power-of-attorney', 'enduring powers')} in Northern Ireland and elsewhere, ${h.a('enduring-power-of-attorney-ireland', 'Ireland')}, ${h.a('power-of-attorney-ontario', 'Ontario')}, ${h.a('enduring-power-of-attorney-australia', 'Australia')} and ${h.a('enduring-power-of-attorney-nz', 'New Zealand')}. ${h.a('applying-for-power-of-attorney', 'Applying for power of attorney')} covers the situation where the person has already lost capacity.</p>
`;
    },
  },
});
