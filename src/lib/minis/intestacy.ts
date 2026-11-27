/** Qui hérite sans testament (letters of administration). */
import type { MiniSpec } from '../mini-types';
import { intestacy, jur, hasIntestacy } from '../engine/index';
import { lieu, EX_VALUE, jurOf, m, yesNo, childOpts, nonCouvert, official } from './_kit';
export default (): MiniSpec => ({
  title: 'Who inherits if there is no will',
  cta: 'Fee and timing for letters of administration',
  inputs: [
    lieu('Where the person lived'),
    { id: 'value', label: 'Value of what they owned, after debts and funeral costs', def: EX_VALUE, max: 50000000 },
    { id: 'spouse', label: 'Married or in a civil partnership at death?', def: 1, options: yesNo() },
    { id: 'children', label: 'Children or grandchildren', def: 2, options: childOpts() },
    { id: 'parents', label: 'A parent, brother or sister still alive?', def: 0, options: yesNo() },
    { id: 'home', label: 'Value of the family home', def: 250000, max: 50000000, showIf: (v) => jurOf(v) === 'sc' && v.spouse === 1 },
  ],
  exemple: (v) => `Example for an estate of ${m(v.value, jurOf(v))} in ${jur(jurOf(v)).name}`,
  ensuite: { texte: 'Apply to the court for letters of administration (in Scotland, confirmation as executor-dative).' },
  run: (v) => {
    const id = jurOf(v);
    if (!hasIntestacy(id)) return nonCouvert(id, 'Who inherits');
    const h = intestacy(id, v.value, { spouse: v.spouse === 1, children: v.children, parents: v.parents === 1, home: v.home });
    const rows: Array<[string, string]> = [];
    if (h.children) rows.push([v.children > 1 ? 'Children, all together (shared equally)' : 'The child', m(h.children, id)]);
    if (h.parents) rows.push(['Parents, then brothers and sisters', m(h.parents, id)]);
    if (h.others) rows.push(['Wider family, by the order set in the statute', m(h.others, id)]);
    const head: [string, string] = v.spouse === 1 ? ['Spouse or civil partner receives', m(h.spouse, id)] : h.children ? ['Children receive', m(h.children, id)] : ['Passes to relatives', m(h.parents || h.others, id)];
    const ensuite = { texte: `Apply to the court for ${id === 'sc' ? 'confirmation as executor-dative' : 'letters of administration'}.`, lien: official(id) };
    return { head, rows, ensuite, note: v.spouse === 1 ? 'Unmarried partners inherit nothing on intestacy in most of these places; joint accounts and pensions pass outside the estate.' : undefined,
      alert: id === 'sc' ? 'Scotland: assumes the rest of the estate is moveable (money, shares); land outside the home changes the legal rights.' : ['ab', 'nsw', 'vic'].includes(id) ? `${jur(id).name}: assumes every child is also the spouse’s child; otherwise the spouse takes a fixed sum and half.` : undefined };
  },
});
