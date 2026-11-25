/** Contrôle de forme d'un testament. */
import type { MiniSpec } from '../mini-types';
import { willCheck, jur, hasWill } from '../engine/index';
import { jurOpts, jurOf, yesNo } from './_kit';
export default (): MiniSpec => ({
  title: 'Check a will was signed correctly (yours or a relative’s)',
  cta: 'What happens when there is no valid will',
  inputs: [
    { id: 'jur', label: 'Where the will-maker lives or lived', def: -1, options: jurOpts(hasWill) },
    { id: 'age', label: 'Age of the will-maker', def: 45, max: 120, unit: 'years' },
    { id: 'witnesses', label: 'Witnesses who signed', def: 2, max: 5 },
    { id: 'together', label: 'Were the witnesses in the room together when the will was signed?', def: 1, options: yesNo() },
    { id: 'benefits', label: 'Does a witness (or their spouse) inherit under the will?', def: 0, options: yesNo() },
    { id: 'hand', label: 'Entirely handwritten and signed by the will-maker?', def: 0, options: yesNo(), showIf: (v) => jurOf(v) === 'on' },
  ],
  exemple: (v) => `Example for a will signed in ${jur(jurOf(v)).name}`,
  run: (v, touched) => {
    const id = jurOf(v), r = willCheck(id, { age: v.age, written: true, signed: true, witnesses: v.witnesses, together: v.together === 1, witnessBenefits: v.benefits === 1, handwritten: v.hand === 1 });
    const w = jur(id).will;
    const ex = !(touched && Object.keys(touched).length);
    return { head: [ex ? 'Change the answers above to check a will' : 'Formal check', ex ? (r.ok ? 'Example: would be valid' : 'Example: not valid') : r.ok ? 'Validly signed' : 'Not valid as signed'], rows: [['Witnesses required', String(w.witnesses)], ['Minimum age', w.age === null ? 'see the statute' : `${w.age}`], ...r.problems.map((p) => ['Problem', p] as [string, string]), ...r.warnings.map((p) => ['Watch out', p] as [string, string])],
      note: 'Checks the signing formalities only, not mental capacity or the wording.' };
  },
});
