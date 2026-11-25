import { defineGuide } from '../../lib/guide-types';
import { fee, cur, J } from '../_t';
import { idx } from '../../lib/minis/_kit';

export default defineGuide({
  id: 'probate-fees-ontario', group: 'probate', order: 12, tool: 'probate-fee', defaults: { jur: idx('on'), value: 750000 }, locked: ['jur'],
  related: ['power-of-attorney-ontario', 'probate-fees-bc', 'probate-fees-alberta', 'letters-of-administration'],
  sources: ['onEat', 'onSmall', 'onSlra', 'onShare'],
  en: {
    slug: 'probate-fees-ontario', nav: 'Probate fees in Ontario (EAT)', card: 'Estate administration tax, the small estate route and the 180-day return.',
    title: 'Probate fees Ontario 2026: estate administration tax',
    description: 'Probate fees in Ontario for 2026: estate administration tax above $50,000, the official worked example, the small estate certificate and the 180-day return.',
    h1: 'Probate fees in Ontario: the estate administration tax, worked out',
    intro: (h) => `Ontario charges a tax, not a court fee: ${fee(h, 'on', 750000)} on an estate of ${cur(h, 'on', 750000)}. Enter the value of the estate that passes under the certificate.`,
    resume: (h) => {
      const t = h.M.enVigueur(J(h, 'on').probate).tiers![0];
      return `What Ontarians call probate fees is the estate administration tax, payable when the estate trustee applies for a certificate of appointment. Under the Estate Administration Tax Act, 1998 there is no tax on the first ${cur(h, 'on', t[0])}; above that it is ${cur(h, 'on', t[3])} for every ${cur(h, 'on', t[2])}, or part of ${cur(h, 'on', t[2])}, of value. The Ministry of Finance rounds the value up to the next thousand and gives the example of a ${cur(h, 'on', 240000)} estate paying ${fee(h, 'on', 240000)}; ${cur(h, 'on', 750000)} pays ${fee(h, 'on', 750000)}, and there is no ceiling. The tax is paid as a deposit with the application to the Superior Court of Justice, which charges no separate filing fee for the certificate. Within 180 days of the certificate, the trustee must file an estate information return with the Ministry. Estates up to ${cur(h, 'on', J(h, 'on').smallEstate as number)} can use the simpler small estate certificate, which carries the same tax.`;
    },
    faqs: (h) => [
      { q: 'Which assets are counted for Ontario estate administration tax?', a: 'Only assets that pass under the certificate: property in the deceased’s sole name, including real estate in Ontario. Joint accounts and homes held as joint tenants with right of survivorship, and RRSPs, TFSAs and insurance with a named beneficiary, pass outside the estate and are not taxed. Mortgages on Ontario real estate are deducted; other debts are not.' },
      { q: 'What is the estate information return and what if it is late?', a: 'It is a form listing the assets valued for the tax, due within 180 days of the certificate, or 60 days of discovering an error. Filing late or falsely is an offence with fines starting at $1,000. The Ministry can reassess the tax for four years.' },
      { q: 'Can I avoid probate fees in Ontario legally?', a: `Many people reduce them by holding property jointly, naming beneficiaries on registered accounts and insurance, or using a second will for assets such as private company shares that do not need a certificate. Each choice has tax and family consequences worth discussing with a lawyer. The first ${cur(h, 'on', 50000)} is always tax-free.` },
    ],
    body: (h) => {
      const rows = [50000, 150000, 240000, 500000, 1000000, 2000000].map((v) => [cur(h, 'on', v), fee(h, 'on', v)]);
      const on = J(h, 'on');
      return `
<h2>Probate fees in Ontario at a glance</h2>
${h.table(['Estate value', 'Estate administration tax'], rows, 'Ontario estate administration tax, value rounded up to the next thousand', ['l', 'r'])}
<p>The rate and the rounding come from the ${h.src('onEat', 'Ministry of Finance page')}, updated in 2026, which applies the rate in force since 1 January 2020. Before 2020 the first ${cur(h, 'on', 50000)} was taxed at a lower rate rather than exempt.</p>

<h2>How the trustee pays</h2>
<p>The estate trustee estimates the value, pays the tax by certified cheque or bank draft with the application to the Superior Court of Justice, and receives the certificate of appointment of estate trustee (with or without a will). If the value turns out higher, extra tax is due; if lower, a refund can be claimed. Banks will usually release funds from the deceased’s account to pay the tax directly.</p>

<h2>Small estates</h2>
<p>For estates worth up to ${cur(h, 'on', on.smallEstate as number)}, set by ${h.src('onSmall', 'Ontario Regulation 110/21')}, a small estate certificate is available with simpler forms and no bond in most cases. The tax is the same as on the main scale.</p>

<h2>No will in Ontario</h2>
<p>Under the ${h.src('onSlra', 'Succession Law Reform Act')}, a married spouse takes the preferential share of ${cur(h, 'on', on.intestacy.legacy![0]!)} (for deaths since 1 March 2021, under ${h.src('onShare', 'Regulation 54/95')}), then half the rest with one child or a third with more. Common-law partners are not spouses for this purpose, though they can claim support as dependants within six months of the certificate. Use ${h.a('letters-of-administration', 'the intestacy calculator')}.</p>

<h2>Wills in Ontario</h2>
<p>A will is valid if signed by a person of eighteen or over in front of two witnesses present at the same time, or if it is entirely in the will-maker’s own handwriting and signed, with no witness needed. Remote witnessing is permitted where one witness is a lawyer or paralegal licensee.</p>

<h2>Other provinces</h2>
<p>Compare with ${h.a('probate-fees-bc', 'British Columbia')}, which has a court filing fee on top of a per-thousand fee, and ${h.a('probate-fees-alberta', 'Alberta')}, which caps its fee at a few hundred dollars.</p>
`;
    },
  },
});
