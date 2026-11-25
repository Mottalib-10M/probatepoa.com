import { defineGuide } from '../../lib/guide-types';
import { J, contestText, contestFrom } from '../_t';
import type { JurId } from '../../lib/engine/index';

export default defineGuide({
  id: 'contentious-probate', group: 'probate', order: 8, tool: 'contest', defaults: { weeks: 10 },
  related: ['probate-court', 'probate-how-long', 'how-to-make-a-will', 'role-of-executor'],
  sources: ['ewIa4', 'niIp6', 'ieSuccession', 'nzChallenge', 'onSlra', 'bcWesa'],
  en: {
    slug: 'contentious-probate', nav: 'Contentious probate and time limits', card: 'Challenging a will or claiming provision, with the deadline.',
    title: 'Contentious probate 2026: time limits to challenge a will',
    description: 'Contentious probate in 2026: the time limit for family claims in each jurisdiction, grounds for challenging a will, caveats, and what executors should do.',
    h1: 'Contentious probate: challenging a will and the time limits that apply',
    intro: 'Contentious probate has deadlines. Enter the weeks since the grant: the tool counts down the statutory time limit for a family claim.',
    resume: (h) => `Contentious probate covers every dispute about an estate: whether the will is valid, who should act as executor, and whether a family member was left without reasonable provision. Challenges to validity (lack of capacity, undue influence, forgery, a will not properly signed) have no short statutory deadline, but they are much harder once the estate has been distributed. Claims for provision do have one: ${contestText(h, 'ew')} from the grant in England and Wales under the Inheritance (Provision for Family and Dependants) Act 1975, the same in Northern Ireland and Ireland, ${contestText(h, 'nz')} in New Zealand, ${contestText(h, 'bc')} in British Columbia for a wills variation claim. A court can allow a late claim, but rarely does, and only against what is left. A caveat at the probate registry stops a grant being issued while concerns are raised, for a fee and a limited period. Scotland has no provision claim at all: children and spouses claim legal rights instead.`,
    faqs: () => [
      { q: 'Who can bring a claim for reasonable provision?', a: 'In England and Wales: a spouse or civil partner, a former spouse who has not remarried, a cohabitant of at least two years, a child, someone treated as a child of the family, and anyone being maintained by the deceased. Other jurisdictions have similar but not identical lists, usually set out in the same statute as the time limit.' },
      { q: 'What does a caveat do and how long does it last?', a: 'A caveat is a notice lodged with the probate registry that stops a grant being issued without the caveator being told. It buys time to investigate the will. It lasts for a limited period and can be renewed, and the executor can challenge it with a warning that forces the caveator to state their interest.' },
      { q: 'Can an executor be removed by the court?', a: 'Yes, where they are not acting properly: refusing to collect the estate, favouring themselves, failing to keep accounts or delaying without reason. A beneficiary applies to the court, which can appoint a substitute or a professional administrator. Costs often fall on the executor who caused the problem.' },
    ],
    body: (h) => {
      const L = h.M.JURS as JurId[];
      const rows = L.map((id) => { const c = J(h, id).contest; return [J(h, id).name, c ? `${contestText(h, id)} ${contestFrom(h, id)}` : id === 'sc' ? 'none of this kind' : 'not covered yet', c ? h.src(c.src as never, 'statute') : '']; });
      return `
<h2>Contentious probate time limits by jurisdiction</h2>
${h.table(['Jurisdiction', 'Family provision or variation claim', 'Source'], rows, 'Statutory time limit for a claim against the estate')}
<p>The limit runs from the date on the grant, not from the death. A claim can be issued before any grant exists, and in England and Wales the ${h.src('ewIa4', 'Act was amended in 2014')} to say so expressly. In Ireland the six-month limit for a child’s claim under section 117 is strict and cannot be extended.</p>

<h2>Challenging the validity of the will</h2>
<ul>
<li><strong>Formal validity</strong>: was the will signed and witnessed as the statute requires? The ${h.a('how-to-make-a-will', 'will checker')} tests the signing formalities.</li>
<li><strong>Capacity</strong>: did the will-maker understand what they were doing, what they owned and who might expect to inherit?</li>
<li><strong>Knowledge and approval</strong>: did they know and approve the contents, particularly if someone else prepared the will?</li>
<li><strong>Undue influence</strong>: was the will-maker coerced, not merely persuaded?</li>
<li><strong>Fraud or forgery</strong>.</li>
</ul>
<p>If the will fails, the previous valid will applies, or the intestacy rules if there is none. Shares under intestacy are on ${h.a('letters-of-administration', 'letters of administration')}.</p>

<h2>What an executor should do when a claim is threatened</h2>
<p>Keep the estate intact until the time limit has passed or the claim is resolved. Pay debts and funeral costs, but hold back distributions. Write down what was said and by whom. An executor who distributes after being warned of a claim may have to make good the shortfall personally.</p>

<h2>Mediation first</h2>
<p>Courts expect the parties to try mediation before trial, and most inheritance disputes settle. Legal costs in a contested estate can consume a large part of a modest estate, and the court decides who pays them; a reasonable offer refused can shift costs onto the party who refused it.</p>

<h2>Scotland is different</h2>
<p>Scots law does not allow a will to be rewritten for fairness. Instead, a surviving spouse or civil partner and children may claim legal rights in the moveable estate whatever the will says, and must choose between those rights and what the will leaves them. Cohabitants have a separate claim with a six-month time limit from the death.</p>
`;
    },
  },
});
