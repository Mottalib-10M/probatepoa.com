import { defineGuide } from '../../lib/guide-types';
import { cur, J, poa } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'enduring-power-of-attorney-australia', group: 'poa', order: 28, tool: 'poa-fee', defaults: { jur: idx('nsw'), docs: 1 },
  related: ['probate-australia', 'probate-nsw', 'probate-victoria', 'probate-queensland'],
  sources: ['nswLrs', 'vicPoa', 'qldPoa', 'nswSuccession'],
  en: {
    slug: 'enduring-power-of-attorney-australia', nav: 'Enduring power of attorney in Australia', card: 'Witness rules by state, land registration in NSW.',
    title: 'Enduring power of attorney Australia 2026: rules by state',
    description: 'Enduring power of attorney in Australia for 2026: who can witness in NSW, Victoria, Queensland and WA, when to register it for land, and the NSW land fee.',
    h1: 'Enduring power of attorney in Australia: witnesses and registration, state by state',
    intro: (h) => `Enduring power of attorney rules in Australia vary by state. No state charges to make an EPA. NSW charges ${cur(h, 'nsw', poa(h, 'nsw').register)} before GST to register one for land dealings.`,
    resume: (h) => `Each Australian state and territory has its own enduring power of attorney, with its own form and witnessing rules, and there is no national register. In New South Wales, the principal signs before a prescribed witness, such as a lawyer, a Local Court registrar or a licensed conveyancer who has done the approved course; the power must be registered with NSW Land Registry Services before the attorney can deal with land, for ${cur(h, 'nsw', poa(h, 'nsw').register)} before GST (${cur(h, 'nsw', poa(h, 'nsw').registerGst as number)} with GST) in 2026-27. Victoria requires two adult witnesses, one of them authorised to witness affidavits or a medical practitioner. Queensland needs a single eligible witness: a justice of the peace, commissioner for declarations, notary public or lawyer. Western Australia requires two witnesses, at least one authorised to take declarations. Outside land transactions, none of these states charges a fee. A power made in one state is generally recognised in the others, but banks may still ask questions.`,
    faqs: (h) => [
      { q: 'Is a NSW enduring power of attorney valid in Queensland?', a: 'Each state’s legislation recognises interstate enduring powers to the extent they could have been validly made in that state. In practice, a person who moves permanently is often advised to make a new power in their new state, using its form and witness rules, so that banks and land registries accept it without question.' },
      { q: 'Do I have to register an enduring power of attorney in Victoria?', a: 'There is no general register. Registration is only needed with the land registry when the attorney deals with land, and then its fee applies. Banks will ask to see a certified copy, which a lawyer or other authorised person can certify.' },
      { q: 'Can an enduring power of attorney make medical decisions in Australia?', a: `In some states, yes: Queensland and Victoria include personal or health matters in the EPA. In NSW the enduring power covers financial matters, and health decisions need a separate appointment of enduring guardian. The registration fee of ${cur(h, 'nsw', poa(h, 'nsw').register)} in NSW concerns land only.` },
    ],
    body: (h) => {
      const rows = [['New South Wales', 'one prescribed witness (lawyer, Local Court registrar, approved conveyancer and others)', `land only: ${cur(h, 'nsw', poa(h, 'nsw').register)} + GST`], ['Victoria', 'two adults, one authorised to witness affidavits or a medical practitioner', 'land only'], ['Queensland', 'one eligible witness (JP, commissioner for declarations, notary, lawyer)', 'land only'], ['Western Australia', 'two witnesses, at least one authorised to take declarations', 'land only']];
      return `
<h2>Enduring power of attorney in Australia: rules by state</h2>
${h.table(['State', 'Witnessing', 'Registration'], rows, 'Enduring powers of attorney in the four largest states')}
<p>Sources: ${h.src('nswLrs', 'NSW Land Registry Services fees 2026-27')}, ${h.src('vicPoa', 'Powers of Attorney Act 2014 (Vic)')}, ${h.src('qldPoa', 'Powers of Attorney Act 1998 (Qld)')}.</p>

<h2>Making one</h2>
<ol>
<li>Use the current official form of your state.</li>
<li>Choose attorneys, how they act together, and when the power starts.</li>
<li>Sign before the required witness or witnesses, who certify your understanding.</li>
<li>Each attorney signs an acceptance.</li>
<li>Register with the land registry only if the attorney will deal with land.</li>
</ol>

<h2>Health and lifestyle decisions</h2>
<p>New South Wales keeps them separate, under an appointment of enduring guardian. Victoria and Queensland let the enduring power cover personal and health matters. Advance care directives sit alongside these documents.</p>

<h2>After death</h2>
<p>The power ends. The executor applies for probate in the state where the person lived: see ${h.a('probate-australia', 'probate fees in every state')}.</p>
`;
    },
  },
});
