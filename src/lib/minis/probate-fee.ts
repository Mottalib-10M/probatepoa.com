/** Frais officiels de la demande (probate, confirmation, certificat, EAT) + barème suivant + délai publié. */
import type { MiniSpec } from '../mini-types';
import { probateFee, jur, waitWeeks } from '../engine/index';
import { jurOpts, jurOf, m, d, yesNo, valueHelp, basisRow, feeNote, official } from './_kit';
export default (): MiniSpec => ({
  title: 'Official fee to get the grant',
  cta: 'Fees, timings and heirs in every country',
  inputs: [
    { id: 'jur', label: 'Where the person lived', def: -1, options: jurOpts() },
    { id: 'value', label: 'Estate value', def: 350000, max: 50000000, help: valueHelp },
    { id: 'personal', label: 'Applying yourself, without a solicitor?', def: 1, options: yesNo(), showIf: (v) => ['ie', 'ni'].includes(jurOf(v)) },
  ],
  exemple: (v) => `Example for an estate of ${m(v.value, jurOf(v))} in ${jur(jurOf(v)).name}`,
  run: (v) => {
    const id = jurOf(v), j = jur(id), f = probateFee(id, v.value, { personal: v.personal === 1 }), w = waitWeeks(id);
    const rows: Array<[string, string]> = [...basisRow(id), ['Fee schedule in force since', d(f.from)]];
    if (f.next) rows.push([`From ${d(f.next.from)}`, m(f.next.fee, id)]);
    if (id === 'nsw') rows.push(['Before applying', `publish a notice online (${m((j as unknown as { notice: number }).notice, id)}), then wait 14 days`]);
    rows.push(['Usual wait after applying', w ? (w[0] === w[1] ? `about ${w[0]} weeks` : `${w[0]} to ${w[1]} weeks`) : 'no official figure published']);
    return { head: [`${j.grant[0].toUpperCase()}${j.grant.slice(1)} fee`, f.fee === 0 ? 'No fee' : m(f.fee, id)], rows,
      note: feeNote, official: official(id) };
  },
});
