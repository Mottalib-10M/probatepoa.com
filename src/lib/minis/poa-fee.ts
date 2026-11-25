/** Coût d'enregistrement d'une procuration (LPA, continuing POA, EPA). */
import type { MiniSpec } from '../mini-types';
import { poaNow, poaNext, jur, hasPoa } from '../engine/index';
import { jurOpts, jurOf, m, d } from './_kit';
export default (): MiniSpec => ({
  title: 'Cost to register a power of attorney',
  cta: 'Every country’s power of attorney',
  inputs: [
    { id: 'jur', label: 'Where the donor lives', def: -1, options: jurOpts(hasPoa) },
    { id: 'docs', label: 'How many documents', def: 2, options: [{ value: '1', label: 'One (money or health)' }, { value: '2', label: 'Two (money and health)' }] },
  ],
  exemple: (v) => `Example for ${v.docs === 2 ? 'two documents' : 'one document'} in ${jur(jurOf(v)).name}`,
  run: (v) => {
    const id = jurOf(v), p = poaNow(id), n = poaNext(id);
    // Écosse : un seul acte combiné couvre les deux ; ailleurs un enregistrement par document.
    const nb = id === 'sc' ? 1 : v.docs;
    const total = p.register * nb + (p.notify ?? 0) * nb;
    const rows: Array<[string, string]> = [['Document', p.name], ['Per document', p.register === 0 ? 'no registration fee' : m(p.register, id)]];
    if (p.notify) rows.push(['Later, when capacity is lost (notification)', m(p.notify, id)]);
    if (n) rows.push([`From ${d(n.from)}`, `${m(n.register, id)} per document`]);
    if (p.weeks) rows.push(['Registration time', `${p.weeks[0]} to ${p.weeks[1]} weeks`]);
    return { head: [nb === 1 && id === 'sc' ? 'One combined document' : 'Official fees', total === 0 ? 'No fee' : m(total, id)], rows,
      note: id === 'nsw' ? 'Registration with NSW Land Registry Services is needed only before the attorney deals with land; amount shown before GST.' : p.register === 0 ? 'No public register fee here; a lawyer or witness may charge for their time.' : 'Fee paid to the registering body only; legal help is extra.' };
  },
});
