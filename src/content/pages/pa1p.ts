import { defineGuide } from '../../lib/guide-types';
import { fee, cur, nilBand, J } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'pa1p', group: 'probate', order: 5, tool: 'probate-fee', defaults: { jur: idx('ew') },
  lienOutil: { cible: 'grant-of-probate', q: `jur=${idx('ew')}`, texte: 'Work out the fee to enclose for your estate' },
  related: ['apply-for-probate', 'grant-of-probate', 'letters-of-administration'],
  sources: ['ewApply', 'ewFees'],
  en: {
    slug: 'pa1p', nav: 'Form PA1P: the paper probate form', card: 'What each part of PA1P asks and the fee to enclose.',
    title: 'PA1P form 2026: the paper probate application explained',
    description: 'PA1P form for 2026: who uses the paper probate application in England and Wales, what each section asks, the fee to enclose, and when PA1A is the right form.',
    h1: 'Form PA1P: applying for probate on paper',
    intro: (h) => `PA1P is the paper application when there is a will. Check the fee to enclose for your estate: ${fee(h, 'ew', 180000)} above ${cur(h, 'ew', nilBand(h, 'ew')!)}.`,
    resume: (h) => `PA1P is the HMCTS paper form for applying for a grant of probate in England and Wales when the person who died left a will. It is the alternative to the online service, which HMCTS recommends because it is quicker; PA1P remains for people who cannot or prefer not to apply online, and for some cases the online service does not accept. The form asks for the deceased’s details, the will and codicils, the executors and who will apply, the estate values for inheritance tax, and the applicants’ statement of truth. It goes in the post with the original will and the fee, which is ${fee(h, 'ew', 180000)} for any estate above ${cur(h, 'ew', nilBand(h, 'ew')!)}. Where there is no will, the matching form is PA1A, which asks instead how the applicant is related to the deceased. Extra copies of the grant cost ${cur(h, 'ew', J(h, 'ew').copies!.withApplication)} each if ordered on the form.`,
    faqs: () => [
      { q: 'Where do I get the PA1P form?', a: 'Download it from GOV.UK, where it sits with its guidance notes and the address to send it to. Print it single-sided, fill it in black ink and keep a copy. A form printed from an old download may be out of date, so fetch a fresh one before starting.' },
      { q: 'Is a paper application slower than applying online?', a: 'Usually, yes. HMCTS asks people to apply online if they can because the forms are checked as you go and errors are caught before submission. Paper forms with a missing answer or signature are sent back, and the wait starts again from the corrected version.' },
      { q: 'Does PA1P need a solicitor’s signature?', a: 'No. PA1P is designed for executors applying in person. Each applying executor signs the statement of truth, and nobody else needs to witness or certify it. Solicitors applying for clients use the professional online service instead of the paper form.' },
    ],
    body: (h) => `
<h2>PA1P or PA1A?</h2>
<p>Pick by one question: is there a valid will? If yes, PA1P, and the result is a grant of probate (or letters of administration with the will annexed if no executor can act). If no, PA1A, and the result is ${h.a('letters-of-administration', 'letters of administration')}. Using the wrong form means it comes back.</p>

<h2>What each part asks</h2>
<ol>
<li><strong>Applicant details</strong>: name, address and contact details of each executor applying.</li>
<li><strong>The deceased</strong>: full name and any other names used (on bank accounts, for example), dates of birth and death, last address, and domicile.</li>
<li><strong>The will</strong>: its date, any codicils, and whether it has been changed or damaged since signing.</li>
<li><strong>Executors</strong>: every executor named in the will, and for those not applying, whether they have died, are giving up the role or are keeping the right to apply later.</li>
<li><strong>Inheritance tax</strong>: whether an account was sent to HMRC and the gross and net values.</li>
<li><strong>Copies and fee</strong>: how many extra copies you want and the payment.</li>
<li><strong>Statement of truth</strong>: signed by each applicant.</li>
</ol>

<h2>The fee to enclose</h2>
<p>For an estate over ${cur(h, 'ew', nilBand(h, 'ew')!)} the fee is ${fee(h, 'ew', 180000)}, plus ${cur(h, 'ew', J(h, 'ew').copies!.withApplication)} for each extra copy. The PA1P guidance notes say how to pay. Below the threshold, enclose nothing for the application, only for any copies. The ${h.src('ewFees', 'GOV.UK fee page')} is the reference.</p>

<h2>What to send with it</h2>
<ul>
<li>The original will and any codicils, never unstapled.</li>
<li>The photocopies of the will the guidance notes ask for.</li>
<li>The death certificate or an interim certificate from a coroner.</li>
<li>Any inheritance tax form or HMRC letter the guidance asks for.</li>
</ul>

<h2>Common reasons a PA1P comes back</h2>
<ul>
<li>A name on the form that does not match the will or the death certificate, with no explanation of the difference.</li>
<li>An executor named in the will with no answer about why they are not applying.</li>
<li>Estate values that do not match the inheritance tax figures.</li>
<li>A missing signature on the statement of truth.</li>
</ul>
<p>If the form comes back, correct and return it quickly. ${h.a('probate-how-long', 'How long probate takes')} shows what the usual wait is once the registry accepts the file.</p>
`,
  },
});
