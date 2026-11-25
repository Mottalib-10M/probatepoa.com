import { defineGuide } from '../../lib/guide-types';
import { fee, cur, nilBand, J } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'apply-for-probate', group: 'probate', order: 4, tool: 'probate-time', defaults: { jur: idx('ew'), since: 3 }, locked: ['jur'],
  related: ['grant-of-probate', 'pa1p', 'probate-how-long', 'role-of-executor'],
  sources: ['ewApply', 'ewAfter', 'ewFees'],
  en: {
    slug: 'apply-for-probate', nav: 'Apply for probate, step by step', card: 'The HMCTS route online or on paper, in order.',
    title: 'Apply for probate in 2026: steps, documents and timing',
    description: 'Apply for probate in England and Wales in 2026: what to gather, online or paper forms, the HMRC code, sending the will, the fee and how long the grant takes.',
    h1: 'How to apply for probate in England and Wales, step by step',
    intro: 'Already applied? Enter the weeks since you sent the application to see how much of the usual wait is left.',
    resume: (h) => `To apply for probate in England and Wales you need the original will, the death certificate details, a value for the estate and, if inheritance tax applies, confirmation from HMRC. Most people apply online through GOV.UK, which HMCTS processes faster than paper; the paper route uses form PA1P where there is a will and PA1A where there is not. The fee is ${fee(h, 'ew', 300000)} if the estate is worth more than ${cur(h, 'ew', nilBand(h, 'ew')!)}, paid when you submit. After applying online you must post the original will to the probate service; the clock does not start until it arrives. HMCTS says to expect the grant within about ${h.num(h.M.waitWeeks('ew')![0])} weeks, and every executor named in the application must confirm the statement of truth before it is examined. The steps below follow the order the online service asks for them, so you can gather everything before you start.`,
    faqs: () => [
      { q: 'Do all the executors have to apply together?', a: 'Every executor who wants to act is named in the application and confirms the statement of truth by email when applying online. An executor who does not want to act can give up the role permanently or keep the right to apply later; either choice is declared in the application.' },
      { q: 'What happens to the original will after I send it?', a: 'The probate registry keeps it. Once the grant is issued the will becomes a public document, and anyone can order a copy from GOV.UK. Keep a good photocopy for the family before posting the original, and never unstaple or remove anything attached to it.' },
      { q: 'Can I apply before the inheritance tax is paid?', a: 'Only once HMRC has the account. Where tax is due, you submit the inheritance tax account and pay at least part of the tax, then wait for HMRC to process it before applying. When no tax is due, you state the estate values in the application and can apply straight away.' },
    ],
    body: (h) => `
<h2>Before you start</h2>
<ul>
<li>The <strong>original will</strong> and any codicils, unaltered and unstapled.</li>
<li>The <strong>death certificate</strong> or the registration details.</li>
<li>A <strong>list of assets and debts</strong> with values at the date of death: bank statements, a house valuation, pension and insurance letters.</li>
<li>The <strong>inheritance tax position</strong>: either the figures showing no tax is due, or HMRC’s confirmation that it has the account.</li>
<li>Contact details of every <strong>executor who will act</strong>.</li>
</ul>

<h2>Step 1: check whether you need a grant at all</h2>
<p>Write to each bank, building society and pension provider with the death certificate and ask whether they need a grant. If everything was jointly owned or below their limits, you may not. Property in the sole name of the person who died will need one.</p>

<h2>Step 2: value the estate and settle the tax position</h2>
<p>Add up assets and debts. If the estate is clearly below the inheritance tax threshold and the reliefs apply, you report the values in the probate application itself. If tax may be due, the inheritance tax account goes to HMRC first; the GOV.UK guidance explains ${h.src('ewApply', 'when you need to wait for HMRC')} before applying.</p>

<h2>Step 3: apply online or by post</h2>
<p>The online service asks for the deceased’s details, the will, the executors, the estate values and the fee. The paper alternative is ${h.a('pa1p', 'form PA1P')} (with a will) or PA1A (without), posted with the will, two copies and a cheque. The fee is the same either way: ${fee(h, 'ew', 300000)} above ${cur(h, 'ew', nilBand(h, 'ew')!)}. Order extra copies of the grant at this point; they cost ${cur(h, 'ew', J(h, 'ew').copies!.withApplication)} each now and ${cur(h, 'ew', J(h, 'ew').copies!.later)} later.</p>

<h2>Step 4: send the original will</h2>
<p>After submitting online you receive a cover sheet. Post it with the original will and any other documents requested, by tracked post. Until they arrive, nothing is examined.</p>

<h2>Step 5: wait, and answer questions quickly</h2>
<p>HMCTS describes the stages ${h.src('ewAfter', 'after you have applied')}. If the examiner has a question about the will (a missing page, a strange mark, an unclear date), a letter asks for an affidavit or more evidence, and the wait restarts from your answer. The tool above shows how much of the usual time is left.</p>

<h2>Step 6: receive the grant and start the administration</h2>
<p>The grant and any copies arrive by post. From then on the executors can close accounts, sell or transfer the house and pay debts. Keep a record of every receipt and payment; the beneficiaries are entitled to see estate accounts before final distribution. Wait for the family claim period before paying out everything: ${h.a('contentious-probate', 'contentious probate')} gives the time limit.</p>

<h2>If there is no will</h2>
<p>The application is for letters of administration instead, and the person entitled to apply is set by the intestacy rules: normally the surviving spouse or civil partner, otherwise the children. The calculator on ${h.a('letters-of-administration', 'letters of administration')} shows who inherits what.</p>
`,
  },
});
