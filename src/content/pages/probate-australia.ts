import { defineGuide } from '../../lib/guide-types';
import { fee, cur, J, nilText, contestText, contestFrom } from '../_t';
import type { JurId } from '../../lib/engine/index';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'probate-australia', group: 'probate', order: 16, tool: 'probate-fee', defaults: { jur: idx('nsw'), value: 900000 },
  related: ['probate-nsw', 'probate-victoria', 'probate-queensland', 'enduring-power-of-attorney-australia'],
  sources: ['nswFees', 'vicFees', 'qldFees', 'waFees', 'saFees', 'tasFees', 'actFees', 'ntFees'],
  en: {
    slug: 'probate-australia', nav: 'Probate fees in every Australian state', card: 'Eight Supreme Court fee scales from 1 July 2026.',
    title: 'Probate fees Australia 2026-27: every state and territory',
    description: 'Probate fees in Australia for 2026-27: the Supreme Court fee in NSW, Victoria, Queensland, WA, SA, Tasmania, the ACT and NT, with family claim limits.',
    h1: 'Probate fees in Australia: the eight Supreme Court scales for 2026-27',
    intro: 'Probate fees in Australia differ by state. Each state and territory sets its own fee from 1 July. Pick one and enter the gross value of the estate.',
    resume: (h) => `Every Australian state and territory charges its own Supreme Court fee for a grant of probate or letters of administration, revised each 1 July. For 2026-27 the range is wide. Western Australia charges a flat ${fee(h, 'wa', 900000)} and Queensland a flat ${fee(h, 'qld', 900000)}, whatever the estate is worth. New South Wales, Victoria, South Australia, Tasmania and the ACT use bands on the value of the estate, so a ${cur(h, 'nsw', 900000)} estate pays ${fee(h, 'nsw', 900000)} in New South Wales, ${fee(h, 'vic', 900000)} in Victoria and ${fee(h, 'sa', 900000)} in South Australia. The Northern Territory charges ${fee(h, 'nt', 900000)} in total. Some states charge nothing below a threshold: New South Wales ${nilText(h, 'nsw')}, Victoria ${nilText(h, 'vic')}. Claims by family members left out of a will run on different clocks too: ${contestText(h, 'nsw')} from the death in New South Wales, ${contestText(h, 'qld')} from the death in Queensland, ${contestText(h, 'vic')} from the grant in Victoria.`,
    faqs: (h) => [
      { q: 'Which state’s probate fee applies if the person owned property in two states?', a: 'Apply in the state where the person lived, and pay its fee. For land or assets in another state, the grant is resealed by that state’s Supreme Court, which charges its own resealing fee, often the same as its probate fee. Some executors apply where most of the property is, but that needs advice.' },
      { q: 'Is the Australian probate fee based on the gross or net estate?', a: `Most states use the gross value of the assets that need the grant, as sworn in the inventory, before debts. That is why a ${cur(h, 'nsw', 900000)} house with a large mortgage still falls in the high band in New South Wales. Assets held jointly or with a nominated beneficiary, such as most superannuation, are not counted.` },
      { q: 'Does superannuation go through probate in Australia?', a: 'Not usually. The super fund trustee pays the death benefit according to a binding nomination, or at its discretion to dependants, outside the will. Only if the fund pays it to the estate does it become part of the probate assets and count towards the fee band.' },
    ],
    body: (h) => {
      const L = (h.M.JURS as JurId[]).filter((id) => J(h, id).country === 'au');
      const rows = L.map((id) => [J(h, id).name, fee(h, id, 400000), fee(h, id, 900000), fee(h, id, 3000000), J(h, id).contest ? `${contestText(h, id)} ${contestFrom(h, id)}` : 'see the statute']);
      return `
<h2>Probate fees in Australia: all eight scales side by side</h2>
${h.table(['State or territory', `Estate of ${cur(h, 'nsw', 400000)}`, `Estate of ${cur(h, 'nsw', 900000)}`, `Estate of ${cur(h, 'nsw', 3000000)}`, 'Family provision claim'], rows, 'Supreme Court probate filing fee from 1 July 2026, and the time limit for family provision claims')}
<p>Sources: ${h.src('nswFees', 'NSW')}, ${h.src('vicFees', 'Victoria')}, ${h.src('qldFees', 'Queensland')}, ${h.src('waFees', 'Western Australia')}, ${h.src('saFees', 'South Australia')}, ${h.src('tasFees', 'Tasmania')}, ${h.src('actFees', 'ACT')}, ${h.src('ntFees', 'Northern Territory')}. Tasmania adds a provisional assessment of ${cur(h, 'tas', J(h, 'tas').provisional as number)}; the Northern Territory figure includes a search fee. Corporate applicants such as trustee companies pay higher rates in some states; the figures here are the individual rates.</p>

<h2>Notice before applying</h2>
<p>Most states require the executor to publish a notice of intended application before filing. New South Wales uses an online notice on the court’s site (${cur(h, 'nsw', J(h, 'nsw').notice as number)}) and requires at least fourteen days before filing; Victoria uses RedCrest (${cur(h, 'vic', J(h, 'vic').notice as number)}); Queensland requires advertising in the Queensland Law Reporter, a copy to the Public Trustee, and fourteen days for objections.</p>

<h2>Pages for the three largest states</h2>
<p>${h.a('probate-nsw', 'New South Wales')} gives the full band table and current processing dates; ${h.a('probate-victoria', 'Victoria')} covers the small estates service and the indexed statutory legacy; ${h.a('probate-queensland', 'Queensland')} covers the flat fee, advertising, and the nine-month claim limit.</p>

<h2>Family provision claims</h2>
<p>Every state allows a spouse, partner, child and certain dependants to ask the court for more from an estate. The time limits differ, and some run from the death rather than the grant, which matters because a grant can take months. Executors who distribute before the limit risk having to answer for it; the limits are in the last column above.</p>

<h2>Enduring powers of attorney</h2>
<p>Each state has its own enduring power of attorney with different witnessing rules; there is no national form. ${h.a('enduring-power-of-attorney-australia', 'Enduring power of attorney in Australia')} compares them.</p>
`;
    },
  },
});
