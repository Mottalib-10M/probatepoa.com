import { defineGuide } from '../../lib/guide-types';
import { J, contestText, contestFrom } from '../_t';
import type { JurId } from '../../lib/engine/index';

export default defineGuide({
  id: 'probate-how-long', group: 'probate', order: 3, tool: 'probate-time', defaults: { since: 6 },
  related: ['apply-for-probate', 'grant-of-probate', 'probate-ireland', 'contentious-probate'],
  sources: ['ewAfter', 'ieTimes', 'nzGuide', 'ewIa4'],
  en: {
    slug: 'probate-how-long', nav: 'How long probate takes', card: 'Published waiting times and the stages before and after.',
    title: 'Probate: how long does it take in 2026, stage by stage',
    description: 'Probate: how long it takes in 2026. The waits published by HMCTS, the Irish Probate Office and NZ High Court, plus the stages before and after the grant.',
    h1: 'How long does probate take? The published waits and the real timeline',
    intro: 'Probate takes weeks at the registry and months overall. Enter the weeks since you applied: the tool compares them with the wait the registry itself publishes.',
    resume: (h) => {
      const w = h.M.waitWeeks('ew')!, ie = J(h, 'ie').wait!, nz = J(h, 'nz').wait!;
      return `The court part of probate is usually the shortest. HMCTS says most applicants in England and Wales receive the grant within about ${h.num(w[0])} weeks of submitting a complete application. In Ireland the Courts Service publishes how far behind each office is: personal applicants wait roughly ${h.num(ie.appointmentWeeks![0])} to ${h.num(ie.appointmentWeeks![1])} weeks for an appointment, then about ${h.num(ie.postWeeks!)} more for the grant to arrive. New Zealand’s Ministry of Justice gives ${h.num(nz.workingDays!)} working days as typical. Scotland, Northern Ireland and the Canadian provinces publish no target. The whole estate takes much longer: the months before applying go on valuing and on tax, and after the grant executors usually wait out the ${contestText(h, 'ew')} family claim period before paying out everything. Nine to twelve months from death to final distribution is a common outcome for a simple estate.`;
    },
    faqs: (h) => [
      { q: 'Why is my probate application taking longer than the published time?', a: 'The published time assumes nothing is missing. A query about the will, a mismatch between the estate figures and the tax account, or an executor who has not confirmed the statement of truth all pause the file. Check your email and post for a request before chasing the registry.' },
      { q: 'Can I speed up probate if a house sale is waiting?', a: 'You can put the house on the market before the grant, but completion must wait for it. Applying online, sending the original will the same week and answering any query at once are the only levers. Registries rarely expedite a file except in hardship cases such as an imminent repossession.' },
      { q: 'When can beneficiaries expect their inheritance?', a: `Rarely before the family claim period after the grant has passed, ${contestText(h, 'ew')} in England and Wales. Executors may pay modest legacies earlier if the estate is clearly solvent, but holding the residue protects them from a late claim. Selling a house adds its own months.` },
    ],
    body: (h) => {
      const L = h.M.JURS as JurId[];
      const rows = L.map((id) => { const w = h.M.waitWeeks(id), c = contestText(h, id); return [J(h, id).name, w ? (w[0] === w[1] ? `about ${h.num(w[0])} weeks` : `${h.num(w[0])} to ${h.num(w[1])} weeks`) : 'no target published', c ? `${c} ${contestFrom(h, id)}` : 'see the jurisdiction page']; });
      return `
<h2>The four phases of probate</h2>
<ol>
<li><strong>Before applying (one to six months).</strong> Finding the will, writing to banks, valuing the house and investments, and, in the UK, sending the inheritance tax account when tax is due.</li>
<li><strong>The registry (a few weeks to a few months).</strong> From a complete application to the grant in the post.</li>
<li><strong>Collecting the estate (one to six months).</strong> Closing accounts, selling or transferring property, paying debts and tax.</li>
<li><strong>Distribution.</strong> After the claim period, with estate accounts approved by the beneficiaries.</li>
</ol>

<h2>Published waiting times</h2>
${h.table(['Jurisdiction', 'Registry wait', 'Claim period'], rows, 'What each registry publishes, and the statutory time limit for family claims')}
<p>Only three registries publish a figure. HMCTS gives its target ${h.src('ewAfter', 'after you have applied')}; the Irish Courts Service updates a ${h.src('ieTimes', 'processing times page')} with the date each office is working on; New Zealand’s ${h.src('nzGuide', 'practical guide')} gives a typical figure for the Wellington probate unit. Elsewhere, ask the registry what date of application it is currently processing.</p>

<h2>What makes the registry slower</h2>
<ul>
<li>The original will not arriving, or arriving with marks that suggest something was attached and removed.</li>
<li>A will signed with witnesses whose presence is unclear, leading to a request for an affidavit of due execution.</li>
<li>Names that differ between the will, the death certificate and the accounts.</li>
<li>Tax figures not yet accepted by the tax authority.</li>
</ul>

<h2>What makes the whole estate slower</h2>
<p>A house sale is the usual bottleneck: finding a buyer, then conveyancing, often adds three to six months. Shares held in old paper certificates, a business, foreign assets or an unknown relative under the intestacy rules add more. A dispute, covered on ${h.a('contentious-probate', 'contentious probate')}, can add years.</p>

<h2>Practical sequence for a simple estate in England and Wales</h2>
<p>Weeks one to six: register the death, find the will, notify banks and pensions, value the house. Weeks six to ten: tax figures and ${h.a('apply-for-probate', 'the application')}. Then the registry wait. After the grant: close accounts, list the house, pay debts. Then hold the residue until the claim period has run, finalise accounts and distribute.</p>
`;
    },
  },
});
