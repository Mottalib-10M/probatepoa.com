import { defineGuide } from '../../lib/guide-types';
import { fee, feeNext, cur, J } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'confirmation-scotland', group: 'probate', order: 9, tool: 'probate-fee', defaults: { jur: idx('sc'), value: 180000 }, locked: ['jur'],
  related: ['power-of-attorney-scotland', 'letters-of-administration', 'contentious-probate', 'probate-court'],
  sources: ['scConfirm', 'scSmall', 'scPrior', 'scWitness', 'scAge'],
  en: {
    slug: 'confirmation-scotland', nav: 'Confirmation in Scotland', card: 'Sheriff court fees for 2026 and April 2027, small estates.',
    title: 'Confirmation Scotland 2026: sheriff court fee and 2027 rise',
    description: 'Confirmation in Scotland for 2026: the sheriff court fee by estate value, the new amounts from 1 April 2027, the small estate route, and heirs without a will.',
    h1: 'Confirmation in Scotland: the sheriff court fee, now and from April 2027',
    intro: (h) => `Scotland’s equivalent of probate. Enter the gross estate value: the fee is ${fee(h, 'sc', 180000)} for a middle-band estate today.`,
    resume: (h) => {
      const s = J(h, 'sc'), b = h.M.enVigueur(s.probate).bands, n = h.M.suivant(s.probate)!;
      return `Confirmation is the Scottish court document that gives an executor authority to collect and distribute the estate; it does the job that probate does in England. The executor lodges an inventory of the estate, form C1, with the sheriff court for the area where the person was domiciled, and pays a fee based on the gross value under the Sheriff Court Fees Order 2026. There is no fee up to ${cur(h, 'sc', b[0][0]!)}; above that it is ${cur(h, 'sc', b[1][1])} up to ${cur(h, 'sc', b[1][0]!)} and ${cur(h, 'sc', b[2][1])} above, amounts in force since ${h.date(h.M.enVigueur(s.probate).from)}. The same order already fixes the fees from ${h.date(n.from)}: ${cur(h, 'sc', n.bands[1][1])} and ${cur(h, 'sc', n.bands[2][1])}. Estates up to ${cur(h, 'sc', s.smallEstate as number)} qualify as small estates, for which the sheriff clerk’s office helps prepare the forms. Without a will, a surviving spouse’s prior rights come first.`;
    },
    faqs: (h) => [
      { q: 'Is confirmation the same as probate?', a: 'In effect, yes: both are court documents that let the executor deal with the estate, and English banks accept Scottish confirmation. The procedure differs. Scotland requires a full inventory of the estate lodged with the sheriff court, and the court fee depends on its gross value rather than being a single flat amount.' },
      { q: 'What changes for confirmation fees on 1 April 2027?', a: `The Sheriff Court Fees Order 2026 sets a second table from that date: the middle band goes to ${feeNext(h, 'sc', 180000)} and the top band to ${feeNext(h, 'sc', 400000)}. Inventories lodged before 1 April pay the current amounts, so an executor ready to lodge in March saves the difference.` },
      { q: 'Can a 12-year-old make a will in Scotland?', a: 'Yes. The Age of Legal Capacity (Scotland) Act 1991 gives testamentary capacity at twelve, against eighteen in the rest of the UK. A Scottish will needs only one witness, who signs on each page or at the end, under the Requirements of Writing (Scotland) Act 1995.' },
    ],
    body: (h) => {
      const s = J(h, 'sc'), b = h.M.enVigueur(s.probate).bands, n = h.M.suivant(s.probate)!;
      const rows = [[`Up to ${cur(h, 'sc', b[0][0]!)}`, 'No fee', 'No fee'], [`Up to ${cur(h, 'sc', b[1][0]!)}`, cur(h, 'sc', b[1][1]), cur(h, 'sc', n.bands[1][1])], [`Above ${cur(h, 'sc', b[1][0]!)}`, cur(h, 'sc', b[2][1]), cur(h, 'sc', n.bands[2][1])]];
      const prev = s.previousFee as number[];
      return `
<h2>The fee table</h2>
${h.table(['Gross estate', `From ${h.date(h.M.enVigueur(s.probate).from)}`, `From ${h.date(n.from)}`], rows, 'Sheriff court fee for receiving and examining an inventory of estate', ['l', 'r', 'r'])}
<p>Before April 2026 the two paying bands were ${cur(h, 'sc', prev[0])} and ${cur(h, 'sc', prev[1])}. An additional or corrective inventory, lodged when more assets are found later, pays on the same scale. Where the inventory is lodged only to record that confirmation is not needed, half the fee is payable, the other half if confirmation is later required. The table is in Schedule 1 of the ${h.src('scConfirm', 'Sheriff Court Fees Order 2026')}.</p>

<h2>How to obtain confirmation</h2>
<ol>
<li>List every asset and debt at the date of death; Scotland requires the full inventory, item by item.</li>
<li>Complete form C1, and form C5 for inheritance tax where needed.</li>
<li>If there is a will, send the original with the inventory; if not, petition first to be appointed executor-dative.</li>
<li>Lodge with the sheriff court of the domicile, or Edinburgh if the person lived abroad, and pay the fee.</li>
<li>Receive confirmation, with certificates for each asset if you ask for them.</li>
</ol>

<h2>Small estates</h2>
<p>An estate of ${cur(h, 'sc', s.smallEstate as number)} or less, a figure fixed by the ${h.src('scSmall', '2011 small estates order')}, can use the small estate procedure: the sheriff clerk’s staff help fill in the inventory, and if there is no will no separate petition or caution is needed. The fee is the same as on the table above.</p>

<h2>No will: prior rights and legal rights</h2>
<p>The surviving spouse or civil partner takes the home up to ${cur(h, 'sc', s.intestacy.house!)}, furniture up to ${cur(h, 'sc', s.intestacy.furniture!)} and ${cur(h, 'sc', s.intestacy.cash![0])} in cash if there are children (${cur(h, 'sc', s.intestacy.cash![1])} if not), then a share of the moveable estate. Children have their own legal rights. ${h.a('letters-of-administration', 'The intestacy calculator')} applies these rules when you pick Scotland.</p>

<h2>Wills in Scotland</h2>
<p>A Scottish will is valid if the testator is at least twelve, signs on every page or at the end, and has one witness of sixteen or over sign too. A witness who inherits does not lose the gift as they would in England. Cohabitants who were left nothing can ask the court for provision within six months of the death.</p>

<h2>Powers of attorney</h2>
<p>Scotland has its own continuing and welfare powers of attorney, registered with the Office of the Public Guardian in Falkirk: see ${h.a('power-of-attorney-scotland', 'power of attorney in Scotland')}.</p>
`;
    },
  },
});
