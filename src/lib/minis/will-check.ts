/** Contrôle de forme d'un testament. */
import type { MiniSpec } from '../mini-types';
import { willCheck, jur, hasWill } from '../engine/index';
import { lieu, jurOf, yesNo, nonCouvert } from './_kit';
export default (): MiniSpec => ({
  title: 'Check a will was signed correctly (yours or a relative’s)',
  cta: 'What happens when there is no valid will',
  inputs: [
    lieu('Where the will-maker lives or lived'),
    { id: 'age', label: 'Age of the will-maker', def: 45, max: 120, unit: 'years', demi: true },
    { id: 'witnesses', label: 'Witnesses who signed', def: 2, max: 5, demi: true },
    { id: 'together', label: 'Were the witnesses in the room together when the will was signed?', def: 1, options: yesNo(), demi: true },
    { id: 'benefits', label: 'Does a witness (or their spouse) inherit under the will?', def: 0, options: yesNo(), demi: true },
    { id: 'hand', label: 'Entirely handwritten and signed by the will-maker?', def: 0, options: yesNo(), showIf: (v) => jurOf(v) === 'on' },
  ],
  exemple: (v) => `Example for a will signed in ${jur(jurOf(v)).name}`,
  ensuite: { texte: 'Tell the executor where the original will is kept.' },
  run: (v) => {
    const id = jurOf(v);
    if (!hasWill(id)) return nonCouvert(id, 'Formal check');
    const r = willCheck(id, { age: v.age, written: true, signed: true, witnesses: v.witnesses, together: v.together === 1, witnessBenefits: v.benefits === 1, handwritten: v.hand === 1 });
    const w = jur(id).will!;
    // Trame 2026-11-26 : verdict tu tant que les réponses sont celles de l'exemple (MiniSim : « Enter your own details… »).
    // Trame 2026-11-27 : le verdict en gros (`reponse`), le seuil en ligne secondaire, le barème dans « Details ».
    return { reponse: r.ok ? 'Yes: validly signed' : 'No: not valid as signed', head: ['Witnesses required', String(w.witnesses)], verdict: true, rows: [...r.problems.map((p) => ['Problem', p] as [string, string]), ...r.warnings.map((p) => ['Watch out', p] as [string, string])],
      details: [['Minimum age', w.age === null ? 'see the statute' : `${w.age}`]],
      ensuite: r.ok ? { texte: 'Tell the executor where the original will is kept.' } : { texte: 'Do not rely on it as signed: have it signed again, following the rules for this place.' },
      note: 'Checks the signing formalities only, not mental capacity or the wording.' };
  },
});
