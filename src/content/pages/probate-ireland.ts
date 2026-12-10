import { defineGuide } from '../../lib/guide-types';
import { fee, cur, J } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'probate-ireland', group: 'probate', order: 11, tool: 'probate-fee', defaults: { jur: idx('ie'), personal: 1 },
  related: ['enduring-power-of-attorney-ireland', 'letters-of-administration', 'probate-how-long', 'contentious-probate'],
  sources: ['ieFees', 'ieCopies', 'ieTimes', 'ieApply', 'ieSuccession'],
  en: {
    slug: 'probate-ireland', nav: 'Probate in Ireland', card: 'Probate Office bands, the personal application double fee, waits.',
    title: 'Probate Ireland 2026: Probate Office fees and current waits',
    description: 'Probate in Ireland for 2026: Probate Office fee bands on the net estate, double fees for personal applications, current waits, and shares without a will.',
    h1: 'Probate in Ireland: the fee bands, personal applications and waiting times',
    intro: (h) => `For probate in Ireland, the court fee doubles when you apply yourself (${fee(h, 'ie', 350000, true)} instead of ${fee(h, 'ie', 350000)} in this example), and a solicitor bills their own fee on top of the lower court fee. Say how you apply.`,
    resume: (h) => {
      const ie = J(h, 'ie');
      return `In Ireland the grant comes from the Probate Office of the High Court, in Dublin or a district registry. The fee depends on the net value of the Irish estate, under S.I. No. 80 of 2021: ${fee(h, 'ie', 100000)} up to ${cur(h, 'ie', 100000)}, rising by bands to ${fee(h, 'ie', 1000000)} at one million euros, then ${cur(h, 'ie', h.M.enVigueur(ie.probate).tiers![0][3])} more for every further half-million or part of it. Those are solicitor fees; a family member applying in person pays double, so ${fee(h, 'ie', 350000, true)} instead of ${fee(h, 'ie', 350000)} on an estate of ${cur(h, 'ie', 320000)}. The Courts Service publishes how far behind each office is: personal applicants currently wait about ${h.num(ie.wait!.appointmentWeeks![0])} to ${h.num(ie.wait!.appointmentWeeks![1])} weeks for an appointment, and the grant usually follows within ${h.num(ie.wait!.postWeeks!)} weeks. Before applying, the SA.2 form (a statement of what the person owned and owed) must be filed with Revenue, the tax office. Without a will, a spouse with children takes two thirds.`;
    },
    faqs: (h) => [
      { q: 'What is the SA.2 form and when is it filed?', a: 'The SA.2 is the statement of affairs that tells Revenue what the deceased owned and owed. It is filed online through myAccount or ROS before the probate application, and Revenue’s notice of acknowledgement goes in with the papers. It is not a tax return: capital acquisitions tax is dealt with by each beneficiary separately.' },
      { q: 'Can I leave my spouse out of my will in Ireland?', a: 'Not entirely. A surviving spouse or civil partner has a legal right share whatever the will says: half the estate if there are no children, one third if there are. They can choose it instead of what the will leaves them, and the executor must tell them of that right.' },
      { q: 'When must a solicitor handle an Irish probate application?', a: `The Courts Service lists cases it will not take as personal applications: for example a lost will, a dispute, an applicant under eighteen, or a beneficiary abroad receiving ${cur(h, 'ie', 20000)} or more. In those cases a solicitor must apply, and the solicitor scale of fees, half the personal rate, then applies to the grant.` },
    ],
    body: (h) => {
      const ie = J(h, 'ie');
      const rows = [50000, 200000, 400000, 600000, 900000, 1400000].map((v) => [cur(h, 'ie', v), fee(h, 'ie', v), fee(h, 'ie', v, true)]);
      return `
<h2>The fee bands</h2>
${h.table(['Net estate', 'Through a solicitor', 'Personal application'], rows, 'Probate Office fee by net value of the Irish estate', ['l', 'r', 'r'])}
<p>The scale is item 3 of Part 8 in the ${h.src('ieFees', 'Fees Order of 2021')}; the doubling for personal applications is written into the same order. Other charges: official copies ${cur(h, 'ie', ie.copies!.official)}, a sealed and certified copy of the will or of the grant ${cur(h, 'ie', ie.copies!.certified)} each (item 13 of the order; the ${h.src('ieCopies', 'Courts Service')} lists ${cur(h, 'ie', ie.copies!.certified * 2)} for the will and the grant together), a caveat ${cur(h, 'ie', ie.caveat as number)}. Net value means after debts and funeral expenses, and only the Irish estate counts.</p>

<h2>Applying in person</h2>
<ol>
<li>File the SA.2 (statement of what the person owned and owed) with Revenue and keep the notice of acknowledgement.</li>
<li>Send the personal application form, the Revenue notice, the original death certificate and a photocopy of the will to the Probate Office (keep the original for the appointment).</li>
<li>Wait for an appointment, at which you swear the papers and pay the fee.</li>
<li>The grant arrives by post.</li>
</ol>
<p>The ${h.src('ieApply', 'Courts Service guide')} lists the cases that must go through a solicitor. The online portal is open to solicitors only, which is partly why their applications move faster: about ${h.num(ie.wait!.portalWeeks![0])} to ${h.num(ie.wait!.portalWeeks![1])} weeks from lodgement (${h.src('ieTimes', 'Courts Service')}), against months for personal applicants.</p>

<h2>Current waiting times</h2>
<p>The ${h.src('ieTimes', 'processing times page')} gives the date of application each office is now working on, separately for solicitor and personal applications, and the appointment wait. Check it before chasing.</p>

<h2>No will: the Succession Act shares</h2>
<p>Under the ${h.src('ieSuccession', 'Succession Act 1965')}, a spouse or civil partner with no children takes everything; with children, two thirds, and the children share one third. With no spouse, children take all; then parents, then brothers and sisters. ${h.a('letters-of-administration', 'The intestacy calculator')} applies these shares.</p>

<h2>Children’s claims and the six-month limit</h2>
<p>A child who believes a parent failed in their moral duty to provide for them can apply under section 117. The time limit is six months from the first grant and is strict. ${h.a('contentious-probate', 'Contentious probate')} compares it with the other jurisdictions.</p>

<h2>Wills in Ireland</h2>
<p>A will must be in writing, signed at the end by someone aged eighteen or over (or married), with two witnesses present at the same time. A gift to a witness or their spouse is void, though the will stands.</p>
`;
    },
  },
});
