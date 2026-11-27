/** Délai pour contester / demander une provision familiale, compté depuis le grant. */
import type { MiniSpec } from '../mini-types';
import { jur } from '../engine/index';
import { lieu, jurOf } from './_kit';
export default (): MiniSpec => ({
  title: 'Time left to make a claim against the estate',
  cta: 'Probate fees and timings',
  inputs: [
    lieu('Where the person lived'),
    { id: 'weeks', label: 'Weeks since the grant (or since the death, where the limit runs from the death)', def: 10, max: 520, unit: 'weeks' },
  ],
  exemple: (v) => `Example for a grant issued ${v.weeks} weeks ago in ${jur(jurOf(v)).name}`,
  // La loi de chaque lieu (sources du site) : la demande se fait au tribunal, dans le délai.
  ensuite: { texte: 'A claim is an application to the court, made before the time limit ends.' },
  run: (v) => {
    const id = jurOf(v), c = jur(id).contest;
    if (!c) return { head: ['Court time limit', 'None of this kind'], rows: [], note: id === 'sc' ? 'Scotland has no family provision claim: a spouse or child claims legal rights instead, which do not depend on the will.' : 'This place’s time limit is not covered on this site yet: check the statute or ask a lawyer.' };
    const total = c.months ? (c.months * 52) / 12 : (c.days ?? 0) / 7;
    const left = Math.round(total - v.weeks);
    const limit = c.months ? `${c.months} months` : `${c.days} days`;
    const from = c.from === 'death' ? 'the death' : 'the grant';
    return { head: ['Weeks left', left > 0 ? String(left) : 'Time limit passed'], rows: [['Time limit', `${limit} from ${from}`]],
      alert: left <= 0 ? 'Late claims need the court’s permission and can only reach what is not yet paid out.' : left < 6 ? 'Under six weeks left: see a lawyer now.' : undefined,
      note: c.from === 'death' ? 'Here the time runs from the date of death, not from the grant.' : 'A claim can be made before the grant. Counting starts from the date on the grant, not the death.' };
  },
});
