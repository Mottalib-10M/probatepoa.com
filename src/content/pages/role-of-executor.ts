import { defineGuide } from '../../lib/guide-types';
import { fee, contestText, J } from '../_t';

export default defineGuide({
  id: 'role-of-executor', group: 'probate', order: 0, tool: 'estate', defaults: { will: 1 },
  lienOutil: { cible: 'home', q: 'will=1', texte: 'See the fee, the wait and the deadline for claims where the person lived' },
  etapes: [
    'Register the death and ask for several copies of the death certificate.',
    'Find the original will and keep it safe.',
    'List what the person owned and what they owed.',
    'Tell the banks, pension providers and insurers about the death.',
    'Apply for the court document that lets you act (the link at the start of this page gives the fee and the wait).',
    'Pay the debts and any tax, keep a record, then share out what is left as the will says.',
  ],
  related: ['apply-for-probate', 'probate-how-long', 'contentious-probate', 'grant-of-probate'],
  sources: ['ewApply', 'ewIa4', 'onEat', 'nzProbate'],
  en: {
    slug: 'role-of-executor', nav: 'Executor? Start here: what to do, in order', card: 'Duties, order of tasks, costs and personal risks.',
    title: 'Role of executor 2026: duties, order of tasks and the risks',
    description: 'Role of an executor in 2026: what the person named in a will must do, in what order, which costs the estate pays, the personal risks, and how to step down.',
    h1: 'The role of an executor: duties, order of tasks and personal risks',
    intro: 'The role of an executor starts here. Below: what to do, in order.',
    resume: (h) => `An executor is the person named in a will to carry out its instructions: collect what the person owned, pay what they owed, and hand the rest to the beneficiaries. The role is unpaid unless the will says otherwise, but every reasonable expense comes out of the estate, including the court fee for the grant (${fee(h, 'ew', 350000)} in England and Wales, ${fee(h, 'on', 350000)} in estate administration tax on the same value in Ontario). The order matters: secure the assets, find out what there is, deal with tax, apply for the grant, collect, pay debts in the legal order of priority, then distribute. Executors who pay beneficiaries too early can be personally liable if a debt or a family claim appears later: in England and Wales such a claim can be made for ${contestText(h, 'ew')} after the grant. Keeping full accounts protects the executor. Anyone named who does not want the job can renounce it before taking any step in the estate, leaving the others, or the next person entitled, to act.`,
    faqs: (h) => [
      { q: 'Can an executor also be a beneficiary?', a: 'Yes, and it is common: a spouse or adult child is often both. The executor must still treat all beneficiaries fairly and keep accounts. A beneficiary should not witness the will, though, because in most places that costs them their gift, but being named as executor is no problem.' },
      { q: 'Can an executor be paid for their work?', a: 'A lay executor is entitled to expenses, not a fee, unless the will authorises payment. Professional executors such as solicitors and trust companies charge under a charging clause in the will. Some Canadian provinces allow executors to claim compensation set by statute or the court, often a percentage of the estate.' },
      { q: 'What if the estate cannot pay all its debts?', a: `Then it is insolvent, and debts must be paid in the statutory order, starting with funeral and administration costs, before any ordinary creditor and long before beneficiaries. The executor should take advice before paying anyone. The court fee, ${fee(h, 'ew', 350000)} in England and Wales, ranks as an administration cost.` },
    ],
    body: (h) => `
<h2>The tasks, in order</h2>
<ol>
<li><strong>First days</strong>: register the death, arrange the funeral (or check the person’s wishes), secure the home and valuables, find the original will.</li>
<li><strong>First weeks</strong>: notify banks, pension providers, insurers, the tax authority and benefit offices; redirect post; check insurance on an empty house.</li>
<li><strong>Value the estate</strong>: every asset and debt at the date of death.</li>
<li><strong>Tax</strong>: inheritance tax account (UK), SA.2 (Ireland), or the equivalent; income tax up to the date of death.</li>
<li><strong>Apply for the grant</strong>: see ${h.a('apply-for-probate', 'apply for probate')}.</li>
<li><strong>Collect</strong>: close accounts, sell or transfer property.</li>
<li><strong>Pay debts</strong>, after advertising for creditors.</li>
<li><strong>Wait for the claim period</strong>, then distribute and get receipts.</li>
<li><strong>Final accounts</strong> to the beneficiaries.</li>
</ol>

<h2>Costs the estate pays</h2>
<p>Court fees, valuation fees, legal and accounting fees, the cost of insuring and maintaining property, advertising for creditors, and the executor’s own out-of-pocket expenses. Keep every receipt. In Ontario the estate trustee must also file the estate information return within ${h.num(J(h, 'on').returnDays as number)} days of the certificate (${h.src('onEat', 'Ministry of Finance')}).</p>

<h2>Personal risks</h2>
<ul>
<li>Distributing before debts and tax are settled.</li>
<li>Distributing before the claim period ends, ${contestText(h, 'ew')} from the grant in England and Wales under the ${h.src('ewIa4', '1975 Act')}.</li>
<li>Letting assets fall in value through neglect, such as an uninsured empty house.</li>
<li>Mixing estate money with your own: open an estate account.</li>
</ul>

<h2>Stepping down</h2>
<p>An executor who has not yet dealt with the estate can renounce. Once they have started dealing with the estate (paying bills, selling things: lawyers call it intermeddling), renouncing needs the court. An executor can also keep the right to apply later while others act.</p>

<h2>When there is no executor</h2>
<p>If none can act, the person entitled under the will or the intestacy rules applies as administrator. ${h.a('letters-of-administration', 'Letters of administration')} explains the order.</p>
`,
  },
});
