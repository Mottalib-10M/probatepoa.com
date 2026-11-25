import { defineGuide } from '../../lib/guide-types';
import { fee, feeNext, cur, J, nilBand } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'probate-northern-ireland', group: 'probate', order: 10, tool: 'probate-fee', defaults: { jur: idx('ni'), value: 220000, personal: 1 }, locked: ['jur'],
  related: ['enduring-power-of-attorney', 'letters-of-administration', 'probate-court', 'probate-ireland'],
  sources: ['niProbate', 'niApply', 'niSpouse', 'niAe7', 'niIp6', 'niWills'],
  en: {
    slug: 'probate-northern-ireland', nav: 'Probate in Northern Ireland', card: 'Belfast Probate Office fees 2026 to 2028, and intestacy.',
    title: 'Probate Northern Ireland 2026: fees to 2028 and who inherits',
    description: 'Probate in Northern Ireland for 2026: the Probate Office fee, the personal application charge, the rises set for 2027 and 2028, and the intestacy shares.',
    h1: 'Probate in Northern Ireland: Probate Office fees and the intestacy rules',
    intro: 'Probate in Northern Ireland: choose whether a family member applies or a solicitor does: personal applications pay an extra charge.',
    resume: (h) => {
      const n = J(h, 'ni'), s = h.M.enVigueur(n.probate), nx = h.M.suivant(n.probate)!;
      return `In Northern Ireland grants of probate and letters of administration come from the Probate Office of the High Court in Belfast. The Court of Judicature (Non-Contentious Probate) Fees (Amendment) Order (Northern Ireland) 2026 sets the fees for three years at once. From ${h.date(s.from)} an application on an estate above ${cur(h, 'ni', nilBand(h, 'ni')!)} costs ${cur(h, 'ni', s.bands[1][1])}, and a personal applicant (someone applying without a solicitor) pays ${cur(h, 'ni', s.personalAdd!.add)} on top. From ${h.date(nx.from)} these become ${cur(h, 'ni', nx.bands[1][1])} and ${cur(h, 'ni', nx.personalAdd!.add)}. Estates of ${cur(h, 'ni', nilBand(h, 'ni')!)} or less pay nothing. nidirect says a grant is almost always needed where the deceased held around ${cur(h, 'ni', n.smallEstate as number)} or more in one account, shares, or land in their own name. Without a will, the spouse takes the first ${cur(h, 'ni', n.intestacy.legacy![0]!)} when there are children, and ${cur(h, 'ni', n.intestacy.legacy![1]!)} when there are none but parents or siblings survive.`;
    },
    faqs: (h) => [
      { q: 'Why does a personal probate application cost more in Northern Ireland?', a: `Because Probate Office staff do work a solicitor would otherwise do: preparing the papers and the oath from the information you give. The extra ${cur(h, 'ni', h.M.enVigueur(J(h, 'ni').probate).personalAdd!.add)} covers that. It is still far below typical solicitors’ fees for a simple estate, and it is paid only once, with the application.` },
      { q: 'How much does a caveat cost in Northern Ireland?', a: `Entering a caveat to stop a grant being issued costs ${cur(h, 'ni', J(h, 'ni').caveat as number)} under the 2026 order, with a separate charge to extend it or to issue a warning. It is the first step for anyone with doubts about a will before a grant is made.` },
      { q: 'How does the share of a Northern Ireland spouse change with the number of children?', a: `After the fixed sum of ${cur(h, 'ni', J(h, 'ni').intestacy.legacy![0]!)}, the spouse takes half of what is left when there is one child and one third when there are two or more, under section 7 of the 1955 Act. The children share the remainder equally.` },
    ],
    body: (h) => {
      const n = J(h, 'ni');
      const rows = n.probate.map((s) => [h.date(s.from), cur(h, 'ni', s.bands[1][1]), cur(h, 'ni', s.personalAdd!.add), cur(h, 'ni', s.bands[1][1] + s.personalAdd!.add)]);
      return `
<h2>Fees for 2026, 2027 and 2028</h2>
${h.table(['From', 'Application fee', 'Personal applicant surcharge', 'Total, personal'], rows, `Probate Office fees for estates above ${cur(h, 'ni', nilBand(h, 'ni')!)}`, ['l', 'r', 'r', 'r'])}
<p>Applications on estates assessed at ${cur(h, 'ni', nilBand(h, 'ni')!)} or less pay no fee. The schedule is in the ${h.src('niProbate', '2026 fees order')}, which also prices caveats, searches and depositing a will for safe keeping. The surcharge for personal applicants is why the calculator asks who is applying.</p>

<h2>Applying</h2>
<p>${h.src('niApply', 'nidirect')} sets out the route. You can apply online or on paper; the Probate Office will contact every executor or administrator to sign a statement of truth, so have their email addresses and mobile numbers ready. You need the original will if there is one, the death certificate and figures for the estate. Payment is by card online, or by cheque payable to the Northern Ireland Courts and Tribunals Service with paper forms.</p>

<h2>When no grant is needed</h2>
<p>If the deceased left less than about ${cur(h, 'ni', n.smallEstate as number)}, or owned everything jointly with someone who inherits it automatically, banks and building societies may release the money without a grant. That is their choice, not a rule: ask each institution.</p>

<h2>Intestacy in Northern Ireland</h2>
<p>Northern Ireland has its own figures, unchanged since the ${h.src('niSpouse', '2007 order')}, which are lower than in England. A spouse with children takes personal chattels, ${cur(h, 'ni', n.intestacy.legacy![0]!)} and half or a third of the rest; with no children but a parent, brother or sister alive, ${cur(h, 'ni', n.intestacy.legacy![1]!)} and half of the rest; otherwise everything. The ${h.a('letters-of-administration', 'intestacy calculator')} does the arithmetic.</p>

<h2>Wills and claims</h2>
<p>A will must be made at eighteen or over (younger if married), signed in the presence of two witnesses present at the same time, under the ${h.src('niWills', 'Wills and Administration Proceedings Order 1994')}; a gift to a witness or their spouse fails. A family member left without reasonable provision has six months from the grant to claim, under ${h.src('niIp6', 'article 6 of the 1979 Order')}.</p>

<h2>Enduring powers of attorney</h2>
<p>Northern Ireland still uses enduring powers of attorney, registered with the Office of Care and Protection: see ${h.a('enduring-power-of-attorney', 'enduring power of attorney')} for the fee.</p>
`;
    },
  },
});
