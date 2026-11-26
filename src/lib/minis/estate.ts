/** Outil de l'accueil : la démarche entière pour une juridiction (frais, délai, héritiers, délai de recours). */
import type { MiniSpec } from '../mini-types';
import { probateFee, intestacy, jur, waitWeeks, hasIntestacy } from '../engine/index';
import { lieu, jurOf, m, d, yesNo, childOpts, valueHelp, basisRow, feeNote, claimLabel, official } from './_kit';
/** Page guide de chaque juridiction (les petits États australiens partagent la page Australie). */
const GUIDE: Record<string, string> = { ew: 'grant-of-probate', sc: 'confirmation-scotland', ni: 'probate-northern-ireland', ie: 'probate-ireland', nz: 'probate-new-zealand', on: 'probate-fees-ontario', bc: 'probate-fees-bc', ab: 'probate-fees-alberta', nsw: 'probate-nsw', vic: 'probate-victoria', qld: 'probate-queensland' };
export default (): MiniSpec => ({
  title: 'Fee, wait and heirs for one estate',
  cta: 'Next step: the full guide for this place',
  inputs: [
    lieu('Start here: country or state where the person lived'),
    { id: 'value', label: 'Value of what they owned', def: 350000, max: 50000000, help: valueHelp },
    { id: 'will', label: 'Is there a valid will?', def: 1, options: yesNo() },
    { id: 'spouse', label: 'Married or civil partner at death?', def: 1, options: yesNo(), showIf: (v) => v.will === 0 },
    { id: 'children', label: 'Children', def: 2, options: childOpts(), showIf: (v) => v.will === 0 },
  ],
  exemple: (v) => `Example for an estate of ${m(v.value, jurOf(v))} in ${jur(jurOf(v)).name}`,
  run: (v) => {
    const id = jurOf(v), j = jur(id), f = probateFee(id, v.value), w = waitWeeks(id);
    const rows: Array<[string, string]> = [...basisRow(id), ['Document needed', `${v.will === 1 ? j.grant : id === 'sc' ? 'confirmation (executor-dative)' : 'letters of administration'}: the court paper that lets you deal with what they owned`]];
    if (f.next) rows.push([`Fee from ${d(f.next.from)}`, m(f.next.fee, id)]);
    rows.push(['Usual wait', w ? (w[0] === w[1] ? `about ${w[0]} weeks` : `${w[0]} to ${w[1]} weeks`) : 'not published']);
    if (v.will === 0 && !hasIntestacy(id)) rows.push(['Who inherits', 'not covered yet for this place']);
    if (v.will === 0 && hasIntestacy(id)) { const h = intestacy(id, v.value, { spouse: v.spouse === 1, children: v.children, parents: false }); if (v.spouse === 1) rows.push(['Spouse inherits', m(h.spouse, id)]); if (h.children) rows.push(['Children, all together', m(h.children, id)]); }
    const c = j.contest;
    const de = c?.from === 'death' ? 'the death' : 'the grant';
    rows.push([claimLabel, c ? (c.months ? `${c.months} months from ${de}` : `${c.days} days from ${de}`) : id === 'sc' ? 'none (legal rights instead)' : 'not covered yet']);
    const page = GUIDE[id] ?? 'probate-australia';
    return { head: ['Official fee', f.fee === 0 ? 'No fee' : m(f.fee, id)], rows, note: feeNote, official: official(id), go: [`Next step: how to apply in ${j.name} →`, `/en/${page}/`] };
  },
});
