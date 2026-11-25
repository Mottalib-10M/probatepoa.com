import { defineGuide } from '../../lib/guide-types';
import { fee, cur, J, nilText } from '../_t';
import type { JurId } from '../../lib/engine/index';

export default defineGuide({
  id: 'probate', group: 'probate', order: 1, tool: 'probate-fee', defaults: { value: 200000 },
  related: ['grant-of-probate', 'confirmation-scotland', 'probate-ireland', 'probate-fees-ontario', 'probate-new-zealand', 'probate-court'],
  sources: ['ewFees', 'scConfirm', 'niProbate', 'ieFees', 'nzFees', 'onEat'],
  en: {
    slug: 'probate', nav: 'Probate: how it works everywhere', card: 'What probate is, when you need it, and the fee in each place.',
    title: 'Probate explained 2026: when you need it and what it costs',
    description: 'Probate in 2026 explained for the UK, Ireland, Canada, Australia and New Zealand: what the grant is, when banks ask for it, who applies, and the official fee.',
    h1: 'Probate: what it is, when you need it and what the court charges',
    intro: 'Choose the jurisdiction and the estate value to see the official fee. The guide below explains the process step by step.',
    resume: (h) => `Probate is the court process that gives an executor legal authority over a dead person’s estate, and the grant is the document that proves it. Banks, pension funds and land registries ask for it before releasing anything held in the deceased’s sole name above their own limits. The process is broadly the same in every common-law country: value the estate, deal with any tax return, apply to the court with the will, wait for the grant, then collect, pay debts and distribute. The official cost is low compared with professional fees: ${fee(h, 'ew', 200000)} in England and Wales, ${fee(h, 'sc', 200000)} for confirmation in Scotland and ${fee(h, 'nz', 200000)} in New Zealand for an estate of ${h.num(200000)} in local currency. Ireland charges by bands of net value, and two Canadian provinces charge per thousand dollars, so ${fee(h, 'on', 200000)} in Ontario for the same figure.`,
    faqs: (h) => [
      { q: 'What does probate actually mean?', a: 'The word comes from the Latin for “proved”: the court accepts that the will is valid and that the executor may act. In everyday use it covers the whole job of winding up an estate, from finding the assets to handing over the last inheritance, which usually takes far longer than the court part.' },
      { q: 'Which assets never need probate?', a: 'Property owned as joint tenants, joint bank accounts, life insurance written in trust and pensions with a nominated beneficiary pass directly to the survivor or the beneficiary. They still count when valuing the estate for tax, but no grant is needed to release them.' },
      { q: 'Where do I apply if the person lived in one country and owned property in another?', a: `Apply first where they were domiciled, then have the grant recognised elsewhere. A UK grant can be resealed in many Commonwealth courts, and New Zealand charges a separate resealing fee of ${cur(h, 'nz', J(h, 'nz').copies!.sealed)} for a foreign grant. Land in a second country may also need its own application.` },
    ],
    body: (h) => {
      const L = h.M.JURS as JurId[];
      const rows = L.map((id) => [J(h, id).name, J(h, id).grant, nilText(h, id) || 'none', fee(h, id, 200000), fee(h, id, 1000000)]);
      return `
<h2>When a grant is needed</h2>
<p>Nobody is obliged to apply for probate as such. The grant becomes necessary because the institutions holding the assets ask for it. Each bank or insurer sets its own limit below which it will pay out on a death certificate and an indemnity, and that limit varies widely. Land and houses registered in the dead person’s sole name are the clearest case: the land registry will not transfer them without a grant. If everything was jointly owned or below each holder’s limit, the family may finish the estate with no court application at all.</p>

<h2>The six stages</h2>
<ol>
<li><strong>Find the will</strong> and the executors named in it. If there is none, the intestacy rules say who may apply.</li>
<li><strong>Value the estate</strong> at the date of death: house, accounts, investments, belongings, minus debts and funeral costs.</li>
<li><strong>Deal with tax</strong>: an inheritance tax account in the UK, the SA.2 form with Revenue in Ireland, the estate information return in Ontario.</li>
<li><strong>Apply</strong> to the probate registry or court, with the original will and the fee.</li>
<li><strong>Collect and pay</strong>: close accounts, sell or transfer property, pay debts, keep records.</li>
<li><strong>Distribute</strong> once the claim period is past, with accounts signed off by the beneficiaries.</li>
</ol>

<h2>The fee, side by side</h2>
${h.table(['Jurisdiction', 'Grant', 'No fee', `Estate of ${h.num(200000)}`, `Estate of ${h.num(1000000)}`], rows, 'Official fee in local currency for two estate values')}
<p>The column for a one-million estate shows how differently the schedules treat large estates. The UK courts stop at a ceiling; Ontario and British Columbia keep climbing. Each place has its page with the full scale: ${h.a('grant-of-probate', 'England and Wales')}, ${h.a('confirmation-scotland', 'Scotland')}, ${h.a('probate-northern-ireland', 'Northern Ireland')}, ${h.a('probate-ireland', 'Ireland')}, ${h.a('probate-fees-ontario', 'Ontario')}, ${h.a('probate-fees-bc', 'British Columbia')}, ${h.a('probate-fees-alberta', 'Alberta')} and ${h.a('probate-new-zealand', 'New Zealand')}.</p>

<h2>Who can apply</h2>
<p>With a will, the executors apply, or some of them while the others step back or have power reserved to join later. Without a will, the order of priority is set by statute or court rules: typically the surviving spouse or civil partner, then children, then parents, brothers and sisters. A professional executor, a solicitor or a trust company, can apply if named in the will, and charges for doing so.</p>

<h2>Doing it yourself</h2>
<p>A straightforward estate, with a clear will, a house and a handful of accounts and no tax to pay, is well within reach of a family executor. The courts run lay services for exactly this: an online form in England and Wales, a postal form to the Wellington probate unit in New Zealand, an appointment at the personal applications office in Ireland. A solicitor earns their fee where the will is unclear, the family disagrees, a business or foreign property is involved, or inheritance tax is significant.</p>

<h2>Where probate goes wrong</h2>
<p>The most common delays come from the will itself: an original that cannot be found, staple marks suggesting a page was removed, an unwitnessed amendment. Next come valuations that are too low for tax purposes, and executors who distribute before the claim period ends, then face a claim from a child or a partner who was left out. ${h.a('contentious-probate', 'Contentious probate')} covers those disputes and their time limits.</p>
`;
    },
  },
});
