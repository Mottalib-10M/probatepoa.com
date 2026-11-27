/** Outil de l'accueil : la démarche entière pour une juridiction (frais, délai, héritiers, délai de recours). */
import type { MiniSpec } from '../mini-types';
import { probateFee, intestacy, jur, waitWeeks, hasIntestacy } from '../engine/index';
import { lieu, EX_VALUE, jurOf, m, d, yesNo, valueHelp, basisRow, feeNote, claimLabel, demander } from './_kit';
/** Page guide de chaque juridiction (les petits États australiens partagent la page Australie). */
const GUIDE: Record<string, string> = { ew: 'grant-of-probate', sc: 'confirmation-scotland', ni: 'probate-northern-ireland', ie: 'probate-ireland', nz: 'probate-new-zealand', on: 'probate-fees-ontario', bc: 'probate-fees-bc', ab: 'probate-fees-alberta', nsw: 'probate-nsw', vic: 'probate-victoria', qld: 'probate-queensland' };
export default (): MiniSpec => ({
  title: 'Fee, wait and heirs for one estate',
  cta: 'Next step: the full guide for this place',
  inputs: [
    lieu('Start here: country or state where the person lived'),
    { id: 'value', label: 'Value of what they owned', def: EX_VALUE, max: 50000000, help: valueHelp },
    // Testeurs tour 5 (2/3) : pas de « Yes » réglé d'avance, et « Not sure » ; 1 = Yes (lien de la page exécuteur), 2 = No, 3 = Not sure.
    { id: 'will', label: 'Is there a valid will?', def: 0, options: [{ value: '1', label: 'Yes' }, { value: '2', label: 'No' }, { value: '3', label: 'Not sure' }], choisir: 'Choose Yes, No or Not sure', rapides: ['1', '2', '3'] },
    { id: 'spouse', label: 'Married or civil partner at death?', def: 1, options: yesNo(), showIf: (v) => v.will > 1 },
    // Testeurs tour 08 (2/3) : la part de chaque enfant. Nombre tapé ; le moteur ne distingue que 0, 1 et « deux ou plus ».
    { id: 'children', label: 'Number of children', def: 2, max: 20, showIf: (v) => v.will > 1 },
  ],
  exemple: (v) => `Example for an estate of ${m(v.value, jurOf(v))} in ${jur(jurOf(v)).name}`,
  ensuite: { texte: 'Apply to the court for the grant.' },
  run: (v) => {
    const id = jurOf(v), j = jur(id), f = probateFee(id, v.value), w = waitWeeks(id);
    const sansTestament = id === 'sc' ? 'confirmation (executor-dative)' : 'letters of administration';
    const doc = v.will === 1 ? j.grant : v.will === 3 ? `${j.grant} if a valid will turns up, otherwise ${sansTestament}` : sansTestament;
    const si = (x: string) => (v.will === 3 ? `If there is no will, ${x.toLowerCase()}` : x);
    // Trame 2026-11-27 (D5) : l'argent d'abord (frais, parts), puis le document, le délai, le recours.
    const rows: Array<[string, string]> = [];
    if (f.next) rows.push([`Fee from ${d(f.next.from)}`, m(f.next.fee, id)]);
    const n = Math.round(v.children);
    if (v.will > 1 && !hasIntestacy(id)) rows.push([si('Who inherits'), 'not covered yet for this place']);
    if (v.will > 1 && hasIntestacy(id)) { const h = intestacy(id, v.value, { spouse: v.spouse === 1, children: Math.min(n, 2), parents: false }); if (v.spouse === 1) rows.push([si('Spouse inherits'), m(h.spouse, id)]); if (h.children) rows.push(n > 1 ? [si(`Each of the ${n} children (equal shares)`), m(Math.round(h.children / n), id)] : [si('The child'), m(h.children, id)]); }
    rows.push(['Document needed', `${doc}: the court paper that lets you deal with what they owned`]);
    // Testeurs tour 08 (2/3) : « Usual wait » lu comme la durée de toute la succession ; c'est le délai publié du grant.
    rows.push(['Court’s usual time to issue the grant, after you apply', w ? (w[0] === w[1] ? `about ${w[0]} weeks` : `${w[0]} to ${w[1]} weeks`) : 'not published']);
    const c = j.contest;
    const de = c?.from === 'death' ? 'the death' : 'the grant';
    // Testeurs tour 06 : Irlande (Succession Act 1965, s. 117 : « child of a testator ») et Colombie-Britannique (WESA s. 60 :
    // « will-maker ») : ce recours ne vise qu'un testament ; sans testament, la loi fixe les parts. Irlande : le cohabitant
    // qualifié garde son recours même sans testament (Civil Partnership and Cohabitants Act 2010, s. 194(1), 6 mois).
    const surTestament = ['ie', 'bc'].includes(id);
    const delai = c ? (c.months ? `${c.months} months from ${de}` : `${c.days} days from ${de}`) : '';
    // Testeurs tour 07 (2/3) : « … a bigger share within » suivi de « does not apply » se lisait mal : question à part.
    if (surTestament && v.will === 2) rows.push(['Can a relative ask a court for a bigger share?', `No: without a will, the law fixes the shares${id === 'ie' ? ` (only a qualified unmarried partner can still claim, within ${delai})` : ''}`]);
    else rows.push([claimLabel, !c ? (id === 'sc' ? 'none (legal rights instead)' : 'not covered yet') : surTestament && v.will === 3 ? `${delai}, only if there is a will` : delai]);
    const page = GUIDE[id] ?? 'probate-australia';
    // Testeurs tour 06 (Irlande) : le frais d'une demande faite soi-même (sans solicitor) est dit aussi, pas seulement celui du solicitor.
    // Irlande : le double (S.I. 80/2021, Sch. 1 Part 8 item 5) ; Irlande du Nord : un supplément, pas le double.
    const seul = probateFee(id, v.value, { personal: true }).fee;
    rows.push(...basisRow(id));
    if (seul !== f.fee) rows.unshift([id === 'ie' ? 'If you apply yourself, without a solicitor (the court charges double)' : 'If you apply yourself, without a solicitor', seul === 0 ? 'No fee' : m(seul, id)]);
    return { head: [seul !== f.fee ? 'Official fee through a solicitor' : 'Official fee', f.fee === 0 ? 'No fee' : m(f.fee, id)], rows, note: j.country === 'ca' ? feeNote.replace('A solicitor', 'A lawyer') : feeNote, ensuite: demander(id, v.will === 1 ? j.grant : v.will === 2 ? sansTestament : `${j.grant} (or ${sansTestament} if there is no valid will)`), go: [`Next step: how to apply in ${j.name} →`, `/en/${page}/`] };
  },
});
