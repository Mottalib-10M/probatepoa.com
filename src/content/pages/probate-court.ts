import { defineGuide } from '../../lib/guide-types';
import { fee, J } from '../_t';

export default defineGuide({
  id: 'probate-court', group: 'probate', order: 7, tool: 'probate-fee', defaults: {},
  lienOutil: { cible: 'probate', q: 'value=350000', texte: 'Choose the place to see the court fee for your estate' },
  related: ['probate', 'contentious-probate', 'confirmation-scotland', 'probate-northern-ireland'],
  sources: ['ewApply', 'scConfirm', 'niApply', 'ieApply', 'nzProbate'],
  en: {
    slug: 'probate-court', nav: 'Which probate court handles it', card: 'The registry or court for each jurisdiction, and its fee.',
    title: 'Probate court 2026: which registry handles your application',
    description: 'Probate court in 2026: which registry or court deals with the grant in the UK, Ireland, Canada, Australia and New Zealand, and the official fee it charges.',
    h1: 'The probate court: which office deals with the application, and what it charges',
    intro: 'The office depends on where the person lived. The court fee depends on the same place.',
    resume: (h) => `There is no single “probate court”. In England and Wales applications go to the Probate Service of HM Courts and Tribunals Service, a national registry that deals with almost everything by post and online; disputes go to the Chancery Division of the High Court. Scotland uses the sheriff court of the area where the person lived, through its commissary department. Northern Ireland has the Probate Office of the High Court in Belfast, Ireland the Probate Office in Dublin and district registries, New Zealand a single probate unit at the Wellington High Court, and each Canadian province its superior court. For an estate of ${h.num(400000)} the official fee ranges from ${fee(h, 'ab', 400000)} in Alberta to ${fee(h, 'on', 400000)} in Ontario; it is ${fee(h, 'ew', 400000)} in England and Wales and ${fee(h, 'nz', 400000)} in New Zealand. Uncontested applications are handled on paper: hardly anyone goes to a courtroom.`,
    faqs: () => [
      { q: 'Do I have to attend a court hearing for probate?', a: 'Almost never. Uncontested applications are dealt with on the papers by registry staff. Ireland is the exception for personal applicants, who attend an appointment at the Probate Office to swear the papers. A hearing only happens when someone contests the will or the court must decide who should act.' },
      { q: 'Can I choose which registry handles my application?', a: 'Rarely. England and Wales routes everything centrally whatever your address. In Scotland it is the sheriff court for the area where the person was domiciled, and in Ireland personal applicants use the Dublin office or the district registry for the county where the person lived.' },
      { q: 'Which court deals with a dispute over a will?', a: 'In England and Wales, the Chancery Division of the High Court, or the County Court for smaller estates. In Ireland and Northern Ireland, the High Court. In Scotland, the Court of Session or sheriff court. Starting by entering a caveat at the probate registry stops a grant being issued while the dispute is prepared.' },
    ],
    body: (h) => `
<h2>England and Wales: the Probate Service</h2>
<p>HMCTS runs probate as a national service. Online applications are processed centrally; paper forms go to the address on the form. Contested matters (a challenge to a will, removal of an executor) go to the High Court’s Chancery Division or, below its financial limits, the County Court. The fee for the grant is ${fee(h, 'ew', 400000)} above the no-fee limit.</p>

<h2>Scotland: the sheriff court</h2>
<p>An executor applies to the sheriff court for the sheriffdom where the person was domiciled; if they lived abroad, Edinburgh. The fee is set by the ${h.src('scConfirm', 'Sheriff Court Fees Order 2026')}: ${fee(h, 'sc', 400000)} for an estate over the middle band. See ${h.a('confirmation-scotland', 'confirmation in Scotland')}.</p>

<h2>Northern Ireland: the Probate Office, Belfast</h2>
<p>The Probate and Matrimonial Office of the High Court in Belfast handles all grants. ${h.src('niApply', 'nidirect')} explains the personal application route. See ${h.a('probate-northern-ireland', 'probate in Northern Ireland')}.</p>

<h2>Ireland: Probate Office and district registries</h2>
<p>The Probate Office in Dublin deals with solicitor and personal applications; district probate registries serve some counties. Personal applicants attend an appointment. Fees are set by statutory instrument and double for personal applications; ${h.a('probate-ireland', 'probate in Ireland')} gives the bands.</p>

<h2>Canada: the provincial superior courts</h2>
<p>Ontario’s Superior Court of Justice issues certificates of appointment; British Columbia’s Supreme Court issues grants through its probate registries; Alberta’s Court of King’s Bench handles surrogate matters. The charges are a provincial tax or fee, set out on the ${h.a('probate-fees-ontario', 'Ontario')}, ${h.a('probate-fees-bc', 'British Columbia')} and ${h.a('probate-fees-alberta', 'Alberta')} pages.</p>

<h2>New Zealand: the High Court</h2>
<p>All applications for probate and letters of administration go to the ${h.src('nzProbate', 'High Court probate unit')}, whatever the registry named on the form. The fee is ${fee(h, 'nz', 400000)}; ${h.a('probate-new-zealand', 'probate in New Zealand')} covers the rest.</p>

<h2>Small estates</h2>
<p>Several jurisdictions offer a lighter route below a set value: the sheriff clerk prepares the papers for small estates in Scotland, Ontario has a small estate certificate up to ${h.m(J(h, 'on').smallEstate as number, 'CAD')}, and in New Zealand holders may pay out without a grant up to ${h.m(J(h, 'nz').smallEstate as number, 'NZD')} per institution.</p>
`,
  },
});
