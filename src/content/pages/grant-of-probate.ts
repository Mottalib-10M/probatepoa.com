import { defineGuide } from '../../lib/guide-types';
import { fee, cur, nilBand, J } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'grant-of-probate', group: 'probate', order: 2, tool: 'probate-fee', defaults: { jur: idx('ew'), value: 325000 },
  related: ['apply-for-probate', 'pa1p', 'probate-how-long', 'letters-of-administration', 'probate'],
  sources: ['ewFees', 'ewFeesNews', 'ewApply', 'ewAfter'],
  en: {
    slug: 'grant-of-probate', nav: 'Grant of probate (England and Wales)', card: 'The HMCTS fee, copies and what the grant lets you do.',
    title: 'Grant of probate fee 2026: cost in England and Wales',
    description: 'Grant of probate fee in 2026 for England and Wales: the HMCTS charge since 13 July 2026, the no-fee limit, copies, and what the grant lets an executor do.',
    h1: 'Grant of probate in England and Wales: the fee and what it buys',
    intro: (h) => `Grant of probate fee: HM Courts and Tribunals Service (HMCTS) charges ${fee(h, 'ew', 300000)} for any estate above ${cur(h, 'ew', nilBand(h, 'ew')!)}. Type the estate value to see the fee and the usual wait.`,
    resume: (h) => {
      const ew = J(h, 'ew');
      return `A grant of probate is the court order that confirms the executor named in a will may collect the estate and pay it out. In England and Wales it is issued by the Probate Service of HM Courts and Tribunals Service, and the application fee is ${fee(h, 'ew', 300000)} for estates worth more than ${cur(h, 'ew', nilBand(h, 'ew')!)}, a flat amount whatever the size of the estate. That fee applies to applications made from ${h.date(h.M.enVigueur(ew.probate).from)}, replacing the ${cur(h, 'ew', ew.previousFee as number)} charged before, under the Court and Tribunal Fees (Miscellaneous Amendments) Order 2026. Extra official copies cost ${cur(h, 'ew', ew.copies!.withApplication)} each if ordered with the application and ${cur(h, 'ew', ew.copies!.later)} each afterwards. HMCTS says most applicants receive the grant within ${h.num(h.M.waitWeeks('ew')![0])} weeks of submitting, longer if it asks for more information or if inheritance tax has to be settled first.`;
    },
    faqs: (h) => [
      { q: 'Is the £5,000 limit for the probate fee based on the whole estate?', a: `It is based on the estate that passes under the grant, after debts are deducted, so jointly owned property that goes automatically to the other owner is left out. If that figure is ${cur(h, 'ew', nilBand(h, 'ew')!)} or less there is no fee, though you may still need the grant if a bank or the Land Registry asks for it.` },
      { q: 'How many sealed copies of the grant should I order?', a: `One for each organisation that wants to see an original at the same time: banks, building societies, share registrars, pension funds. Ordered with the application they cost ${cur(h, 'ew', J(h, 'ew').copies!.withApplication)} each; ordered later the price jumps to ${cur(h, 'ew', J(h, 'ew').copies!.later)}, so it pays to count accounts first.` },
      { q: 'Can I get help paying the probate fee?', a: 'Help with Fees, the HMCTS remission scheme, can reduce or waive court fees for applicants on a low income, with little savings or on certain benefits. Check eligibility on GOV.UK and quote the Help with Fees reference in the application instead of paying. Many executors never need it, because the bank releases the fee from the estate.' },
      { q: 'What can an executor do before the grant arrives?', a: 'Register the death, secure the house, find the will, list assets and debts, value them, and settle the inheritance tax account with HMRC. Banks may release funds for the funeral and the tax. What the executor cannot do is sell a house in the sole name of the person who died or close most accounts.' },
    ],
    body: (h) => {
      const ew = J(h, 'ew');
      const rows = [100000, 325000, 1000000, 3000000].map((v) => [cur(h, 'ew', v), fee(h, 'ew', v)]);
      return `
<h2>The grant of probate fee: nothing up to ${cur(h, 'ew', nilBand(h, 'ew')!)}, then one flat amount</h2>
<p>Unlike Ontario or British Columbia, England and Wales does not tie the probate fee to the value of the estate. Once the estate is above ${cur(h, 'ew', nilBand(h, 'ew')!)}, everyone pays the same amount:</p>
${h.table(['Estate value', 'Probate fee'], rows, 'HMCTS probate application fee by estate value', ['l', 'r'])}
<p>The fee is paid once per estate, by card for online applications or by cheque with paper ones. It is the same whether the application comes from a solicitor through MyHMCTS or from a family member through the public online service. The rise to ${fee(h, 'ew', 300000)} was announced by the Ministry of Justice in its ${h.src('ewFeesNews', 'July 2026 court fees update')}; the old ${cur(h, 'ew', ew.previousFee as number)} fee still applies to any application submitted before the change date.</p>

<h2>What the grant lets the executor do</h2>
<p>The grant is a sealed court document naming the executors. With it, they can close bank accounts, cash in shares and insurance policies, sell or transfer the house and pay debts before sharing out the rest according to the will. Without it, most institutions will freeze the assets indefinitely. Organisations accept a sealed copy as if it were the original, which is why ordering enough copies saves weeks: each one can be sent out in parallel.</p>
<p>The grant does not decide who inherits; the will does. Nor does it settle tax. If inheritance tax is due, at least part of it must usually be paid before the application, which is why the application form asks for the HMRC code or the confirmation that no tax is owed.</p>

<h2>Probate or letters of administration?</h2>
<p>If there is a valid will naming an executor who can act, the result is a grant of probate. If there is no will, or the named executors have died or refuse, the result is letters of administration, issued to the nearest relative under the intestacy rules or to a person named in the will as beneficiary. The fee and the form system are the same; only the person entitled to apply changes. ${h.a('letters-of-administration', 'Letters of administration')} explains who has priority and how the estate is then shared.</p>

<h2>Applying online or on paper</h2>
<p>HMCTS asks applicants to ${h.src('ewApply', 'apply online if they can')}: online applications are checked faster and give a reference immediately. Paper applications use ${h.a('pa1p', 'form PA1P')} when there is a will and PA1A when there is not. In both cases the original will and any codicils must be posted to the probate service. The step-by-step version is on ${h.a('apply-for-probate', 'apply for probate')}.</p>

<h2>Then the waiting</h2>
<p>The clock starts when HMCTS receives everything: the online submission and the original will in the post. HMCTS publishes ${h.src('ewAfter', 'what happens after you apply')} and gives about ${h.num(h.M.waitWeeks('ew')![0])} weeks as the usual time. Where the registry has questions about the will, such as staples removed, pages missing or an unclear signature, it will ask for affidavits and the wait grows. ${h.a('probate-how-long', 'How long probate takes')} tracks the stages.</p>

<h2>Costs that come on top</h2>
<p>The court fee is the only cost fixed by law. Solicitors’ fees vary from a fixed price for a simple estate to a percentage of a complex one; valuations of property, notices in The Gazette and local newspapers to flush out creditors, and accountants for the estate’s income tax are extra. Executors may pay all of these from the estate, and must keep accounts showing what was spent.</p>
`;
    },
  },
});
