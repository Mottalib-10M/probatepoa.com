import { defineGuide } from '../../lib/guide-types';
import { J } from '../_t';
import type { JurId } from '../../lib/engine/index';

export default defineGuide({
  id: 'how-to-make-a-will', group: 'wills', order: 30, tool: 'will-check', defaults: { age: 45, witnesses: 2 },
  related: ['online-will-kit', 'role-of-executor', 'letters-of-administration', 'contentious-probate'],
  sources: ['ewWills9', 'ewWills15', 'ewWills7', 'scWitness', 'scAge', 'ieSuccession', 'onSlra', 'nzWills'],
  en: {
    slug: 'how-to-make-a-will', nav: 'How to make a valid will', card: 'Signing rules, ages and witnesses, checked by jurisdiction.',
    title: 'Will signing rules 2026: how to make a will that is valid',
    description: 'Will signing rules in 2026 for the UK, Ireland, Canada, Australia and New Zealand: minimum age, number of witnesses, who must not witness, and a checker.',
    h1: 'Will signing rules: how to make a will that is valid where you live',
    intro: 'Making a will, or holding a relative’s? Describe how it was signed: the checker applies the signing rules of the place you choose.',
    resume: () => `A will is valid if it meets the formal rules of the place where it is made, and those rules are short but strict. In England and Wales, under section 9 of the Wills Act 1837, the will must be in writing, signed by a person aged eighteen or over, and the signature must be made or acknowledged in front of two witnesses present at the same time, who then sign. Ireland, Northern Ireland, New Zealand, Ontario, New South Wales and Queensland follow the same pattern of two witnesses present together. Scotland needs only one witness, and a twelve-year-old can make a will there. British Columbia allows wills from sixteen. Ontario and Alberta also accept a will written entirely in the will-maker’s own hand and signed, with no witness at all. In England and Wales, Northern Ireland, Ireland and New Zealand a gift to a witness or to the witness’s spouse fails, though the rest of the will stands. The checker above tests a signed will against these rules; it does not judge mental capacity or the wording.`,
    faqs: () => [
      { q: 'Can a beneficiary witness a will?', a: 'They can, but in England and Wales, Northern Ireland, Ireland and New Zealand they lose their gift, and so does a gift to their spouse or civil partner, while the will remains valid. Scotland lets a beneficiary witness without losing the gift. The safe rule everywhere is to use two independent adults.' },
      { q: 'Does a will need to be registered or stamped?', a: 'No. A will is valid once properly signed and witnessed, without registration. Some jurisdictions offer optional deposit for safe keeping at the probate registry or court, for a small fee, which guarantees the original will be found. Telling the executor where it is matters most.' },
      { q: 'Does getting married cancel a will?', a: 'In England and Wales, Northern Ireland and New Zealand, marriage or civil partnership revokes an existing will unless it was made in contemplation of that marriage. Ontario and British Columbia abolished that rule. Divorce usually cancels gifts to the former spouse rather than the whole will. Review a will after any change in family.' },
    ],
    body: (h) => {
      const L = (h.M.JURS as JurId[]).filter((id) => h.M.hasWill(id));
      const rows = L.map((id) => { const w = J(h, id).will!; return [J(h, id).name, w.age === null ? 'see statute' : String(w.age), String(w.witnesses), w.together && w.witnesses > 1 ? 'yes' : 'no', w.holograph ? 'yes' : 'no']; });
      return `
<h2>Will signing rules at a glance</h2>
${h.table(['Jurisdiction', 'Minimum age', 'Witnesses', 'Present together', 'Handwritten without witnesses'], rows, 'Formal requirements for a valid will')}
<p>Sources include the ${h.src('ewWills9', 'Wills Act 1837')}, the ${h.src('scWitness', 'Requirements of Writing (Scotland) Act 1995')}, the ${h.src('ieSuccession', 'Succession Act 1965')}, Ontario’s ${h.src('onSlra', 'Succession Law Reform Act')} and New Zealand’s ${h.src('nzWills', 'Wills Act 2007')}. Many places let a younger person who is or has been married make a will.</p>

<h2>Signing, in practice</h2>
<ol>
<li>Print the will; do not staple, unstaple or attach anything later.</li>
<li>Gather two adult witnesses who inherit nothing and are not married to anyone who does.</li>
<li>Sign at the end, with both witnesses watching at the same time.</li>
<li>Each witness signs in front of the will-maker, and ideally in front of each other.</li>
<li>Date it. Keep the original safe and tell the executor where it is.</li>
</ol>

<h2>What makes a will fail</h2>
<ul>
<li>One witness, or two who were not present at the same time.</li>
<li>Changes written on after signing, without being signed and witnessed.</li>
<li>A gift to a witness: the gift is lost in most places (not in Scotland), but the rest of the will stands.</li>
<li>Lack of capacity or undue influence, which the checker cannot test; see ${h.a('contentious-probate', 'contentious probate')}.</li>
</ul>

<h2>Courts that can save a defective will</h2>
<p>New Zealand, British Columbia, Alberta, the Australian states and, since 2022, Ontario let the court treat a document as a valid will despite a formal defect when it clearly records the deceased’s intentions. England and Wales, Northern Ireland and Ireland have no such power, so the signing rules there are unforgiving.</p>

<h2>Without a will</h2>
<p>The intestacy rules decide. ${h.a('letters-of-administration', 'Letters of administration')} shows who would inherit.</p>
`;
    },
  },
});
