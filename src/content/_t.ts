/** Raccourcis d'écriture partagés par les pages : montants et dates tirés des paramètres, jamais tapés à la main. */
import type { Helpers } from '../lib/guide-types';
import type { JurId } from '../lib/engine/index';
export const J = (h: Helpers, id: JurId) => h.M.jur(id);
/** Frais en vigueur pour une valeur, dans la devise de la juridiction. */
export const fee = (h: Helpers, id: JurId, v: number, personal = false) => h.mc(h.M.probateFee(id, v, { personal }).fee, h.M.jur(id).cur);
export const feeNext = (h: Helpers, id: JurId, v: number, personal = false) => { const n = h.M.probateFee(id, v, { personal }).next; return n ? h.mc(n.fee, h.M.jur(id).cur) : ''; };
export const cur = (h: Helpers, id: JurId, n: number) => h.mc(n, h.M.jur(id).cur);
/** Seuil sous lequel le barème ne demande rien (première tranche à 0), ou null. */
export const nilBand = (h: Helpers, id: JurId) => { const b = h.M.enVigueur(h.M.jur(id).probate).bands[0]; return b[1] === 0 && b[0] !== null ? b[0] : null; };
export const poa = (h: Helpers, id: JurId) => h.M.poaNow(id);
export const contestText = (h: Helpers, id: JurId) => { const c = h.M.jur(id).contest; return c ? (c.months ? `${h.num(c.months)} months` : `${h.num(c.days ?? 0)} days`) : ''; };
export const frac = (x: number) => (Math.abs(x - 0.5) < 1e-6 ? 'one half' : Math.abs(x - 1 / 3) < 1e-6 ? 'one third' : Math.abs(x - 2 / 3) < 1e-6 ? 'two thirds' : Math.abs(x - 1) < 1e-6 ? 'all' : `${Math.round(x * 100)}%`);
/** « up to £5,000 » ou « under A$100,000 » selon que la tranche nulle est inclusive ou non. */
export const nilText = (h: Helpers, id: JurId) => { const nb = nilBand(h, id); return nb === null ? '' : `${h.M.enVigueur(h.M.jur(id).probate).strict ? 'under' : 'up to'} ${cur(h, id, nb)}`; };
/** « from the grant » ou « from the death ». */
export const contestFrom = (h: Helpers, id: JurId) => (h.M.jur(id).contest?.from === 'death' ? 'from the death' : 'from the grant');
