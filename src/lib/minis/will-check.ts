/** Contrôle de forme d'un testament. */
import type { MiniSpec } from '../mini-types';
import { willCheck, jur, hasWill } from '../engine/index';
import { lieu, jurOf, yesNo } from './_kit';
export default (): MiniSpec => ({
  title: 'Check a will was signed correctly (yours or a relative’s)',
  cta: 'What happens when there is no valid will',
  inputs: [
    lieu('Where the will-maker lives or lived', hasWill),
    { id: 'age', label: 'Age of the will-maker', def: 45, max: 120, unit: 'years' },
    { id: 'witnesses', label: 'Witnesses who signed', def: 2, max: 5 },
    { id: 'together', label: 'Were the witnesses in the room together when the will was signed?', def: 1, options: yesNo() },
    { id: 'benefits', label: 'Does a witness (or their spouse) inherit under the will?', def: 0, options: yesNo() },
    { id: 'hand', label: 'Entirely handwritten and signed by the will-maker?', def: 0, options: yesNo(), showIf: (v) => jurOf(v) === 'on' },
  ],
  exemple: (v) => `Example for a will signed in ${jur(jurOf(v)).name}`,
  run: (v) => {
    const id = jurOf(v), r = willCheck(id, { age: v.age, written: true, signed: true, witnesses: v.witnesses, together: v.together === 1, witnessBenefits: v.benefits === 1, handwritten: v.hand === 1 });
    const w = jur(id).will;
    // Trame 2026-11-26 : verdict tu tant que les réponses sont celles de l'exemple (MiniSim : « Enter your own details… »).
    return { head: ['Formal check', r.ok ? 'Validly signed' : 'Not valid as signed'], verdict: true, rows: [['Witnesses required', String(w.witnesses)], ['Minimum age', w.age === null ? 'see the statute' : `${w.age}`], ...r.problems.map((p) => ['Problem', p] as [string, string]), ...r.warnings.map((p) => ['Watch out', p] as [string, string])],
      note: 'Checks the signing formalities only, not mental capacity or the wording.' };
  },
});
