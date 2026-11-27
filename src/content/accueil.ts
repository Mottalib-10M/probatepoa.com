/** Page pilier (accueil) : la démarche entière, toutes juridictions. Chiffres tirés des paramètres et du moteur. */
import type { Helpers, FAQ } from '../lib/guide-types';
import type { JurId } from '../lib/engine/index';
import { fee, feeNext, cur, nilBand, nilText, poa, contestText, contestFrom, frac, J } from './_t';

const EX = 350000;
const ids = (h: Helpers) => h.M.JURS as JurId[];

export const HOME = {
  en: {
    title: 'Probate fees 2026 by country: court cost, wait and heirs',
    description: 'Probate fees 2026 in the UK, Ireland, Canada, Australia and New Zealand: the official court fee, the waiting time, who inherits without a will, and POA costs.',
    h1: 'Probate, power of attorney and wills: official fees and timing by country or state',
    intro: (h: Helpers) => {
      const go = (id: string, text: string) => h.a(id, text).replace('<a ', '<a class="font-semibold text-white underline" ');
      return `Someone has died? Choose where they lived: you see the official fee, the usual wait and who inherits.<br>${go('role-of-executor', 'Executor? What to do, in order')}`;
    },
    resume: (h: Helpers) => `Getting the legal right to deal with someone’s estate (everything they owned) costs a fixed court fee in most places, not a percentage. <!--ex-->In England and Wales the probate fee is ${fee(h, 'ew', EX)} for any estate over ${cur(h, 'ew', nilBand(h, 'ew')!)}, and HMCTS says to expect the grant within about ${h.num(h.M.waitWeeks('ew')![0])} weeks. Scotland charges ${fee(h, 'sc', EX)} for confirmation of an estate this size, rising to ${feeNext(h, 'sc', EX)} on ${h.date(h.M.suivant(J(h, 'sc').probate)!.from)}. Ireland uses bands on the net estate and doubles the fee when you apply without a solicitor. Ontario is the exception: its estate administration tax grows with the estate, ${fee(h, 'on', EX)} on ${cur(h, 'on', EX)}. Registering a lasting power of attorney in England and Wales costs ${cur(h, 'ew', poa(h, 'ew').register)} per document. Where there is no will, a statute decides the shares: a surviving spouse in England and Wales keeps the first ${cur(h, 'ew', J(h, 'ew').intestacy.legacy![0]!)} and half of the rest when there are children. Family members who were left out usually have ${contestText(h, 'ew')} from the grant to go to court.`,
    faqs: (h: Helpers): FAQ[] => [
      { q: 'Is probate a percentage of the estate?', open: true, a: `Usually not. Most courts charge a fixed fee, or a fee that rises in a few steps: ${fee(h, 'ew', EX)} in England and Wales whether the estate is worth ${cur(h, 'ew', EX)} or ten times that. Some Canadian provinces charge more as the estate grows: the tool above shows the figure for your place. A solicitor who quotes a percentage is quoting their own fee, not a court fee.` },
      { q: 'Who pays the probate fee, the executor or the estate?', a: 'The executor pays it when applying, then takes it back from the estate before anything is shared out. Banks will often release money from the dead person’s account straight to the court or HMRC for the fee and any tax due, so nobody needs to fund it from their own savings for long.' },
      { q: 'Can I apply for the grant myself without a solicitor?', a: `Yes in every jurisdiction on this site. England and Wales has an online service, New Zealand a postal one, and Ireland a personal applications office in Dublin with an appointment. Ireland charges personal applicants double, so an estate fee of ${fee(h, 'ie', 200000)} through a solicitor becomes ${fee(h, 'ie', 200000, true)} when you go yourself.` },
      { q: 'Do I always need probate after a death?', a: `No. If everything was owned jointly, or the bank and pension accounts are small, the holders may pay out on a death certificate alone. Thresholds belong to each bank, not to the law, except where a statute sets a figure, as New Zealand does at ${cur(h, 'nz', J(h, 'nz').smallEstate as number)} per institution. Land or a house in the sole name of the person who died nearly always needs a grant.` },
      { q: 'What is the difference between an executor and an administrator?', a: 'An executor is named in the will and applies for probate. When there is no will, or nobody named can act, the closest relative applies to become administrator and receives letters of administration (in Scotland an executor-dative is appointed). The fee is the same; the forms and who has priority differ.' },
      { q: 'Does a power of attorney still work after the death?', a: 'No. Every power of attorney ends the moment the donor dies, even if the attorney has been paying the bills for years. From then on only the executor or administrator can deal with the money, and usually only once the grant arrives, so attorneys should stop using the account and tell the bank.' },
      { q: 'How current are the fees on this site?', a: `Each fee carries the date its order took effect and the date we last read it, here ${h.date(h.P.retrieved_at)}. Where an instrument already fixes the next year, as Scotland and Northern Ireland do, the calculator shows both amounts and switches on the right day.` },
    ],
    body: (h: Helpers) => {
      const L = ids(h);
      const feeRows = L.map((id) => {
        const j = J(h, id), nb = nilBand(h, id), nx = feeNext(h, id, EX);
        return [j.name, j.grant, ['ie', 'ni'].includes(id) ? `${fee(h, id, EX)} via a solicitor, ${fee(h, id, EX, true)} yourself` : fee(h, id, EX), nb !== null ? nilText(h, id) : 'none', nx ? `${nx} from ${h.date(h.M.suivant(j.probate)!.from)}` : 'none announced'];
      });
      const heirRows = L.filter((id) => J(h, id).intestacy.model === 'share').map((id) => {
        const I = J(h, id).intestacy, [l0] = I.legacy!, [s1, s2] = I.share!;
        return [J(h, id).name, l0 === null ? 'everything, if all children are also the spouse’s' : l0 === 0 ? 'no fixed sum' : cur(h, id, l0), l0 === null ? 'otherwise personal effects, a fixed sum and half' : s1 === s2 ? frac(s1) : `${frac(s1)} (one child), ${frac(s2)} (more)`];
      });
      const poaRows = L.filter((id) => h.M.hasPoa(id)).map((id) => { const p = poa(h, id), n = h.M.poaNext(id); return [J(h, id).name, p.name, p.register === 0 ? 'no registration fee' : cur(h, id, p.register), n ? `${cur(h, id, n.register)} from ${h.date(n.from)}` : '']; });
      const timeRows = L.map((id) => { const w = h.M.waitWeeks(id), c = contestText(h, id); return [J(h, id).name, w ? (w[0] === w[1] ? `about ${h.num(w[0])} weeks` : `${h.num(w[0])} to ${h.num(w[1])} weeks`) : 'not published', c ? `${c} ${contestFrom(h, id)}` : id === 'sc' ? 'no family provision claim' : 'not covered yet']; });
      const ew = J(h, 'ew'), sc = J(h, 'sc'), ni = J(h, 'ni'), ie = J(h, 'ie'), nz = J(h, 'nz');
      return `
<h2>What the calculator gives you</h2>
<p>The tool above answers the four questions that come up in the first weeks after a death: which document the family needs before banks and land registries will release anything, what the court or the tax office will charge for it, how long the registry says it takes, and, if no valid will was left, how the law divides what remains. It works from the fee orders and statutes of each jurisdiction, read and dated, never from a law firm’s summary. Every page of the site applies the same engine to one procedure or one place: the ${h.a('grant-of-probate', 'grant of probate in England and Wales')}, ${h.a('confirmation-scotland', 'confirmation in Scotland')}, ${h.a('probate-ireland', 'the Irish Probate Office')}, ${h.a('probate-fees-ontario', 'Ontario’s estate administration tax')} and the others listed in the menu.</p>
<p>The site does not estimate what a solicitor will charge. Those fees are set by each firm, by the hour, as a fixed price or as a share of the estate, and no statute caps them. What it gives is the part nobody can negotiate: the official cost, which the court sets and which you will pay whether you use a lawyer or not.</p>

<h2>Official fee for an estate of ${h.num(EX)} in local currency</h2>
<p>To compare like with like, the table applies each schedule to an estate of ${h.num(EX)} pounds, euros or dollars. Each row gives the fee today, then the value below which nothing is charged (“none” when every estate pays); and any rise already written into law.</p>
<details class="my-4 rounded-lg border border-navy-200 px-3 py-2"><summary class="cursor-pointer font-medium text-navy-900">Show the table for every country and state</summary>
${h.table(['Country or state', 'Document', 'Fee', 'Free below', 'Fee change already announced'], feeRows, `Court or tax fee for an estate of ${h.num(EX)} in local currency, schedules in force on ${h.date(h.P.retrieved_at)}`)}
</details>
<p>Two patterns stand out. The UK, Ireland, Alberta and New Zealand charge a flat or banded court fee that stops growing at some point, so a large estate pays little in proportion. Ontario and British Columbia levy a charge per thousand dollars with no ceiling, which is why a house in Toronto can cost several thousand dollars to pass through probate when the same house in Manchester costs ${fee(h, 'ew', EX)}.</p>

<h2>Probate, confirmation, certificate: one job, several names</h2>
<p>Whatever it is called, the document does one thing: it proves to banks, pension funds, share registrars and land registries that a named person may collect and distribute the estate. England and Wales, Northern Ireland, Ireland and most of Canada and New Zealand call it a grant of probate when there is a will and letters of administration when there is not. Scotland calls it confirmation, issued by the sheriff court. Ontario calls it a certificate of appointment of estate trustee, with or without a will. The ${h.a('probate', 'probate guide')} walks through the vocabulary, and the ${h.a('letters-of-administration', 'page on letters of administration')} covers estates with no will.</p>

<details class="my-4 rounded-lg border border-navy-200 px-3 py-2"><summary class="cursor-pointer font-medium text-navy-900">Read the rules country by country</summary>
<h2>England and Wales</h2>
<p>Applications go to HM Courts and Tribunals Service, online through MyHMCTS for solicitors and the public service for everyone else, or on paper form PA1P (with a will) or PA1A (without). The fee is ${fee(h, 'ew', EX)} for any estate above ${cur(h, 'ew', nilBand(h, 'ew')!)}, in force since ${h.date(h.M.enVigueur(ew.probate).from)}; it was ${cur(h, 'ew', ew.previousFee as number)} before. Extra sealed copies cost ${cur(h, 'ew', ew.copies!.withApplication)} each when ordered with the application and ${cur(h, 'ew', ew.copies!.later)} later. If inheritance tax is due, HMRC must first confirm the account, which adds weeks. Detail on the ${h.a('apply-for-probate', 'application steps')}, the ${h.a('pa1p', 'PA1P form')} and ${h.a('probate-how-long', 'how long probate takes')}.</p>

<h2>Scotland</h2>
<p>An executor lodges an inventory of the estate (form C1) with the sheriff court where the person lived. The fee depends on the gross value: nothing up to ${cur(h, 'sc', sc.probate[0].bands[0][0]!)}, ${fee(h, 'sc', 100000)} up to ${cur(h, 'sc', sc.probate[0].bands[1][0]!)}, ${fee(h, 'sc', EX)} above, with new amounts from ${h.date(h.M.suivant(sc.probate)!.from)}. Below ${cur(h, 'sc', sc.smallEstate as number)} the sheriff clerk will help prepare a small estate application. More on the ${h.a('confirmation-scotland', 'confirmation page')}.</p>

<h2>Northern Ireland</h2>
<p>The Probate Office in Belfast charges ${fee(h, 'ni', EX)} on estates above ${cur(h, 'ni', nilBand(h, 'ni')!)}, plus ${cur(h, 'ni', h.M.enVigueur(ni.probate).personalAdd!.add)} when a family member applies personally rather than through a solicitor; both rise each April under the 2026 order. See ${h.a('probate-northern-ireland', 'probate in Northern Ireland')}.</p>

<h2>Ireland</h2>
<p>Fees are set by bands on the net Irish estate, from ${fee(h, 'ie', 50000)} for a small estate through a solicitor, and they double for a personal application. The Courts Service publishes how far behind the Dublin office is: personal applicants currently wait about ${h.num(ie.wait!.appointmentWeeks![0])} to ${h.num(ie.wait!.appointmentWeeks![1])} weeks for an appointment, then about ${h.num(ie.wait!.postWeeks!)} more for the grant, so ${h.num(h.M.waitWeeks('ie')![0])} to ${h.num(h.M.waitWeeks('ie')![1])} weeks in all. See ${h.a('probate-ireland', 'probate in Ireland')}.</p>

<h2>Canada</h2>
<p>Each province sets its own charge. Ontario’s estate administration tax is nothing on the first ${cur(h, 'on', h.M.enVigueur(J(h, 'on').probate).tiers![0][0])} and then a fixed amount per thousand dollars; British Columbia adds a court filing fee to its per-thousand probate fee; Alberta has a short ladder of flat fees with a low ceiling. The ${h.a('probate-fees-ontario', 'Ontario')}, ${h.a('probate-fees-bc', 'British Columbia')} and ${h.a('probate-fees-alberta', 'Alberta')} pages give the full scales.</p>

<h2>New Zealand</h2>
<p>The High Court charges a single fee of ${fee(h, 'nz', EX)} for probate or letters of administration, whatever the value, and the Ministry of Justice says a typical application takes ${h.num(nz.wait!.workingDays!)} working days. Banks may pay out up to ${cur(h, 'nz', nz.smallEstate as number)} per institution without a grant. See ${h.a('probate-new-zealand', 'probate in New Zealand')}.</p>

<h2>Australia</h2>
<p>Each state and territory revises its Supreme Court fee on 1 July. Western Australia (${fee(h, 'wa', EX)}) and Queensland (${fee(h, 'qld', EX)}) charge one flat fee; New South Wales and Victoria use bands on the gross estate, with nothing to pay ${nilText(h, 'nsw')} in New South Wales and ${nilText(h, 'vic')} in Victoria. Family provision claims run from the death in New South Wales and Queensland, but from the grant elsewhere. See ${h.a('probate-australia', 'all eight scales')}, then ${h.a('probate-nsw', 'New South Wales')}, ${h.a('probate-victoria', 'Victoria')} and ${h.a('probate-queensland', 'Queensland')}.</p>

</details>

<h2>When there is no will</h2>
<p>When there is no will, a law (the intestacy rules) decides who inherits. In most places the surviving husband, wife or civil partner takes a fixed sum first, then a share of what is left, and the children share the rest; in Ireland there is no fixed sum, and the spouse takes two thirds when there are children. Unmarried partners get nothing under these rules in the UK and Ireland, however long they lived together, and must go to court instead.</p>
<details class="my-4 rounded-lg border border-navy-200 px-3 py-2"><summary class="cursor-pointer font-medium text-navy-900">Show the table for every country and state</summary>
${h.table(['Jurisdiction', 'Spouse takes first', 'Share of the rest with children'], heirRows, 'Statutory shares on intestacy where the person left a spouse and children')}
</details>
<p>Scotland works differently: the spouse first takes prior rights in the home, its furniture and a cash sum, then legal rights in the moveable estate, and the children share what remains. The ${h.a('letters-of-administration', 'intestacy calculator')} handles all of these.</p>

<h2>Powers of attorney</h2>
<p>A power of attorney lets someone act for you while you are alive; it ends on death, which is when the executor takes over. Registration costs and rules differ more than probate fees do:</p>
<details class="my-4 rounded-lg border border-navy-200 px-3 py-2"><summary class="cursor-pointer font-medium text-navy-900">Show the table for every country and state</summary>
${h.table(['Jurisdiction', 'Document', 'Fee to register', 'Next fee'], poaRows, 'Official fee to register one power of attorney')}
</details>
<p>Ontario, British Columbia, Alberta and New Zealand have no public register and no fee; the document takes effect once properly signed and witnessed. Start with the ${h.a('power-of-attorney', 'power of attorney guide')} or go straight to the ${h.a('lasting-power-of-attorney', 'lasting power of attorney')}.</p>

<h2>How long it takes, and how long a claim can wait</h2>
<details class="my-4 rounded-lg border border-navy-200 px-3 py-2"><summary class="cursor-pointer font-medium text-navy-900">Show the table for every country and state</summary>
${h.table(['Jurisdiction', 'Published wait for the grant', 'Time limit for a family claim'], timeRows, 'Registry waiting times and statutory time limits for claims against the estate')}
</details>
<p>Executors are wise not to pay out the whole estate before the claim period ends: a spouse, child or dependant who was left without reasonable provision can ask the court for more, and an executor who has already distributed may be personally exposed. The ${h.a('contentious-probate', 'contentious probate page')} counts down the time left.</p>

<h2>What the official fee leaves out</h2>
<ul>
<li>Professional fees: solicitor, accountant, valuer, estate agent.</li>
<li>Inheritance tax or its equivalent, which is a separate bill with its own rules and deadlines.</li>
<li>Notices to creditors in the official gazette or newspapers, which protect the executor.</li>
<li>Extra sealed copies of the grant, priced on each page.</li>
<li>Bond or surety in some Canadian provinces when the administrator is not the main heir.</li>
</ul>

<h2>Making the will that avoids most of this</h2>
<p>A valid will does not avoid probate, but it decides who is executor and who inherits, and it spares the family the intestacy rules. Each jurisdiction sets its own signing formalities: two witnesses present together in most, one witness in Scotland, and handwritten wills without witnesses in Ontario. The ${h.a('how-to-make-a-will', 'will checker')} tests a signed will against them, and the ${h.a('role-of-executor', 'executor’s guide')} lists what the person you name will have to do.</p>
`;
    },
  },
};
