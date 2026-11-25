import { defineGuide } from '../../lib/guide-types';
import { fee, cur, J, contestText } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'probate-new-zealand', group: 'probate', order: 15, tool: 'probate-fee', defaults: { jur: idx('nz'), value: 650000 }, locked: ['jur'],
  related: ['enduring-power-of-attorney-nz', 'letters-of-administration', 'contentious-probate', 'probate-court'],
  sources: ['nzFees', 'nzProbate', 'nzGuide', 'nzSmall', 'nzChallenge', 'nzWills'],
  en: {
    slug: 'probate-new-zealand', nav: 'Probate in New Zealand', card: 'The High Court fee, 15 working days, small estates.',
    title: 'Probate NZ 2026: High Court fee, timing and small estates',
    description: 'Probate in New Zealand for 2026: the High Court fee since 1 July 2026, typical processing time, the small estate limit for banks, and heirs with no will.',
    h1: 'Probate in New Zealand: the High Court fee and how long it takes',
    intro: (h) => `Probate in NZ (New Zealand) costs one flat fee for every estate: ${fee(h, 'nz', 650000)}. The tool confirms it and shows the usual processing time.`,
    resume: (h) => {
      const nz = J(h, 'nz');
      return `In New Zealand, probate and letters of administration are granted by the High Court, through a single probate unit in Wellington that processes applications from every registry. The fee is a flat ${fee(h, 'nz', 650000)} whatever the value of the estate, under item 35 of the High Court Fees Regulations 2013 as amended from ${h.date(h.M.enVigueur(nz.probate).from)}; it was ${cur(h, 'nz', nz.previousFee as number)} before. A sealed copy costs ${cur(h, 'nz', nz.copies!.sealed)}. The Ministry of Justice says a typical application takes ${h.num(nz.wait!.workingDays!)} working days unless more information is needed. Many estates need no grant at all: since ${h.date(nz.smallEstateFrom as string)} a bank or other holder may pay out up to ${cur(h, 'nz', nz.smallEstate as number)} per institution without one (the limit was ${cur(h, 'nz', nz.smallEstateBefore as number)} before). Without a will, a spouse or partner with children takes the chattels, ${cur(h, 'nz', nz.intestacy.legacy![0]!)} and a third of the rest. Claims against the estate must be made within ${contestText(h, 'nz')} of the grant.`;
    },
    faqs: (h) => [
      { q: 'Do I need a lawyer to apply for probate in New Zealand?', a: 'No. The Ministry of Justice publishes a practical guide and the forms for applying yourself, and the fee is the same. In practice many families use a lawyer or the Public Trust because the affidavits must be sworn before an authorised person and the forms must follow the High Court Rules exactly.' },
      { q: 'What changed for small estates in New Zealand in 2025?', a: `The amount a bank, insurer or other holder may pay out without a grant rose to ${cur(h, 'nz', J(h, 'nz').smallEstate as number)} per institution on ${h.date(J(h, 'nz').smallEstateFrom as string)}. It is a permission, not an obligation: each holder decides whether to pay on a death certificate and an indemnity.` },
      { q: 'Does a de facto partner inherit without a will in New Zealand?', a: 'Yes. The Administration Act treats a de facto partner of at least three years like a spouse or civil union partner. The surviving partner can also choose instead to divide relationship property under the Property (Relationships) Act, within six months of the grant.' },
    ],
    body: (h) => {
      const nz = J(h, 'nz');
      return `
<h2>The probate fee in NZ</h2>
<p>The ${h.src('nzFees', 'High Court Fees Regulations')} charge ${fee(h, 'nz', 650000)} for an application in common form for probate or letters of administration, from ${h.date(h.M.enVigueur(nz.probate).from)}. The same fee covers an estate of ${cur(h, 'nz', 50000)} or ${cur(h, 'nz', 5000000)}. Extra sealed copies cost ${cur(h, 'nz', nz.copies!.sealed)}; resealing a grant made overseas costs the same. The Ministry of Justice’s ${h.src('nzProbate', 'probate page')} confirms there is no other filing fee for a common-form application.</p>

<h2>Applying</h2>
<ol>
<li>Prepare the application on the High Court forms, with an affidavit by the executor and the original will.</li>
<li>Swear the affidavit before a lawyer, a Justice of the Peace or a court registrar.</li>
<li>File it with any High Court registry and pay the fee; it is sent to the Wellington probate unit.</li>
<li>The grant is sealed and returned, typically within ${h.num(nz.wait!.workingDays!)} working days.</li>
</ol>
<p>The Ministry’s ${h.src('nzGuide', 'practical guide')} walks through each form.</p>

<h2>When no grant is needed</h2>
<p>Under the Administration Act and the ${h.src('nzSmall', 'Prescribed Amounts Regulations')}, holders of money may pay out up to ${cur(h, 'nz', nz.smallEstate as number)} per institution without a grant, to the spouse, children or other entitled people. Government and local authority stock has a lower limit. Land always needs a grant unless it was jointly owned.</p>

<h2>No will</h2>
<p>Section 77 of the Administration Act: a spouse, civil union or de facto partner takes personal chattels, ${cur(h, 'nz', nz.intestacy.legacy![0]!)} with interest and one third of the rest when there are children (the children share two thirds); with no children but a parent alive, the chattels, the same sum and two thirds of the rest. ${h.a('letters-of-administration', 'The intestacy calculator')} applies it.</p>

<h2>Challenging a will</h2>
<p>Claims under the Family Protection Act and the Law Reform (Testamentary Promises) Act must be filed within ${contestText(h, 'nz')} of the grant; the Ministry notes ${h.src('nzChallenge', 'it is free to apply')}. The court can extend the time before the estate is fully distributed.</p>

<h2>Wills</h2>
<p>Under the ${h.src('nzWills', 'Wills Act 2007')}, a will-maker must be eighteen (or younger if married or in a partnership), sign in the presence of two witnesses who are together, and a gift to a witness is void unless the other beneficiaries consent. The High Court can validate a will that does not meet the formalities if it is satisfied it expresses the deceased’s intentions.</p>
`;
    },
  },
});
