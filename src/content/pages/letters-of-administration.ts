import { defineGuide } from '../../lib/guide-types';
import { cur, J, frac, fee } from '../_t';
import type { JurId } from '../../lib/engine/index';

export default defineGuide({
  id: 'letters-of-administration', group: 'probate', order: 6, tool: 'intestacy', defaults: {},
  related: ['grant-of-probate', 'apply-for-probate', 'how-to-make-a-will', 'probate'],
  sources: ['ewNetSum', 'ewAea46', 'niSpouse', 'ieSuccession', 'onShare', 'bcWesa', 'scPrior', 'nzSmall'],
  en: {
    slug: 'letters-of-administration', nav: 'Who inherits without a will (letters of administration)', card: 'Who inherits without a will, and who applies.',
    title: 'Letters of administration 2026: who inherits with no will',
    description: 'Letters of administration in 2026: who can apply when there is no will, and how the estate is shared between spouse, children and parents in each jurisdiction.',
    h1: 'Letters of administration: who applies and who inherits when there is no will',
    intro: 'If there was no will, the law decides who inherits, and a close relative applies for letters of administration. Choose where the person lived and describe the family: the tool shows who gets what.',
    resume: (h) => `Letters of administration are the grant issued when someone dies without a valid will. They give the administrator, usually the closest relative, the same powers an executor would have, and the court fee is the same as for probate: ${fee(h, 'ew', 300000)} in England and Wales above the no-fee limit. What changes is who inherits, because the law writes the will instead. In England and Wales a surviving spouse or civil partner takes the personal belongings, the first ${cur(h, 'ew', J(h, 'ew').intestacy.legacy![0]!)} and half of the rest, and the children share the other half; with no children, the spouse takes everything. Ireland gives the spouse two thirds when there are children, Ontario a preferential share of ${cur(h, 'on', J(h, 'on').intestacy.legacy![0]!)} plus a half or a third, and New Zealand ${cur(h, 'nz', J(h, 'nz').intestacy.legacy![0]!)} plus a third. Unmarried partners have no automatic share in the UK, Ireland or Ontario.`,
    faqs: (h) => [
      { q: 'Who has the right to apply for letters of administration?', a: 'The surviving spouse or civil partner comes first, then the children (grandchildren if a child has died), then parents, then brothers and sisters, and so on down the family. Someone lower in the order can apply only if everyone above them has died or formally given up the right.' },
      { q: 'Does an unmarried partner inherit anything without a will?', a: 'Not under the intestacy rules of England and Wales, Northern Ireland, Ireland or Ontario, however long the relationship lasted. The partner can ask the court for reasonable provision as a dependant or cohabitant, within the same time limit as other family claims. British Columbia and Alberta do treat long-term partners as spouses.' },
      { q: 'What happens if nobody in the family can be found?', a: `The statute runs through the wider family: grandparents, uncles, aunts and cousins. If there is truly nobody, the estate passes to the Crown or State, as bona vacantia in England and Wales. Heir hunters trace distant relatives for a commission, so check the official unclaimed estates lists before signing anything.` },
    ],
    body: (h) => {
      const L = (h.M.JURS as JurId[]).filter((id) => J(h, id).intestacy.model === 'share');
      const rows = L.map((id) => { const I = J(h, id).intestacy, l = I.legacy!, s = I.share!; return [J(h, id).name, l[0] === null ? 'everything, if all children are also theirs*' : l[0] === 0 ? 'none' : cur(h, id, l[0]), l[0] === null ? 'otherwise half*' : s[0] === s[1] ? frac(s[0]) : `${frac(s[0])} / ${frac(s[1])}`, l[1] === null ? 'everything' : `${cur(h, id, l[1])} + ${frac(s[2])}`]; });
      const sc = J(h, 'sc').intestacy;
      return `
<h2>The shares, jurisdiction by jurisdiction</h2>
${h.table(['Jurisdiction', 'Spouse’s fixed sum (with children)', 'Spouse’s share of the rest (one child / more)', 'Spouse with no children but parents alive'], rows, 'Surviving spouse’s entitlement under each intestacy statute')}
<p>* New South Wales and Victoria give the whole estate to the spouse when every child is also theirs; otherwise a fixed sum and half the rest. Alberta gives the whole estate to the spouse or adult interdependent partner when every child is also theirs; otherwise the greater of ${cur(h, 'ab', J(h, 'ab').intestacy.legacyOther!)} and half. British Columbia’s fixed sum is ${cur(h, 'bc', J(h, 'bc').intestacy.legacy![0]!)} when all children are shared, ${cur(h, 'bc', J(h, 'bc').intestacy.legacyOther!)} otherwise. Sources: ${h.src('ewNetSum', 'the 2023 fixed net sum order')}, ${h.src('niSpouse', 'the Northern Ireland 2007 order')}, ${h.src('ieSuccession', 'the Irish Succession Act')}, ${h.src('onShare', 'Ontario’s preferential share regulation')}.</p>

<h2>Scotland: prior rights and legal rights</h2>
<p>A surviving spouse in Scotland first takes prior rights: the deceased’s interest in the home up to ${cur(h, 'sc', sc.house!)}, furniture up to ${cur(h, 'sc', sc.furniture!)}, and cash of ${cur(h, 'sc', sc.cash![0])} if there are children or ${cur(h, 'sc', sc.cash![1])} if not, under the ${h.src('scPrior', '2011 prior rights order')}. Then come legal rights over the moveable estate: ${frac(sc.legalRights![0])} to the spouse and ${frac(sc.legalRights![0])} to the children together when there are children. What is left goes first to children, then to parents, brothers and sisters, and only then to the spouse. Choose Scotland in the tool and enter the home’s value to see the result.</p>

<h2>Applying as administrator</h2>
<p>The application is made on the same system as probate: online or form PA1A in England and Wales, the Probate Office in Belfast or Dublin, the sheriff court in Scotland (where the result is called confirmation as executor-dative), or the High Court in New Zealand. The fee is the same as with a will. In some places a bond or guarantee may be required when the administrator is not the main beneficiary or when a beneficiary is a child.</p>

<h2>When a child inherits</h2>
<p>A child under eighteen cannot receive their share outright. It is held on statutory trust until they reach adulthood (or marry earlier, in some jurisdictions), and the administrators must invest it in the meantime. That is one reason two administrators are needed in England and Wales when a minor inherits.</p>

<h2>A will avoids this</h2>
<p>Intestacy rules suit some families and badly fail others: blended families, unmarried couples and people who want to leave something to friends or charity. The ${h.a('how-to-make-a-will', 'will checker')} shows what makes a will valid where you live.</p>
`;
    },
  },
});
