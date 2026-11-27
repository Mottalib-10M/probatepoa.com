/** Délai restant avant le grant, d'après le délai publié par l'autorité. */
import type { MiniSpec } from '../mini-types';
import { jur, waitWeeks } from '../engine/index';
import { lieu, jurOf, official } from './_kit';
export default (): MiniSpec => ({
  title: 'How much longer until the grant',
  cta: 'Fees and who inherits, country by country',
  inputs: [
    lieu('Where you applied'),
    { id: 'since', label: 'Weeks since you sent the application', def: 4, max: 104, unit: 'weeks' },
  ],
  exemple: (v) => `Example for an application sent ${v.since} weeks ago in ${jur(jurOf(v)).name}`,
  ensuite: { texte: 'Wait for the grant; contact the registry once the usual time has passed.' },
  run: (v) => {
    const id = jurOf(v), w = waitWeeks(id);
    if (!w) return { head: ['Published waiting time', 'None published'], rows: [], note: `The ${jur(id).name} registry does not publish a target time; ask it for the date it is working on.` };
    const left = w[1] - v.since;
    return { head: ['Expected wait left', left > 0 ? `about ${left} week${left > 1 ? 's' : ''}` : 'Past the usual time'], rows: [['Usual time from application', w[0] === w[1] ? `${w[0]} weeks` : `${w[0]} to ${w[1]} weeks`]],
      alert: left <= 0 ? 'Past the published time: check for a request for more information before chasing.' : undefined,
      ensuite: left > 0 ? { texte: 'Wait for the grant; contact the registry once the usual time has passed.' } : { texte: 'Contact the registry, after checking your post and email for a request for more information.', lien: official(id) },
      note: 'Applications with missing documents or tax still to settle take longer.' };
  },
});
