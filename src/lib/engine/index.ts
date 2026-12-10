/**
 * Moteur du site : frais officiels de probate / confirmation / certificat, frais d'enregistrement des procurations,
 * dévolution sans testament, délais de contestation et contrôle de forme d'un testament, par juridiction.
 * Toutes les valeurs viennent de params-2026.json ; un barème par date d'entrée en vigueur (`from`).
 */
import { P } from './params';
import { BUILD_TODAY } from '../today';
import type { Devise } from '../format';

type Raw = typeof P.jur;
export type JurId = keyof Raw;
export const JURS = Object.keys(P.jur) as JurId[];
export interface Sched { from: string; src: string; strict?: boolean; bands: Array<[number | null, number]>; tiers?: Array<[number, number | null, number, number]>; add?: { over: number; add: number }; personalMult?: number; personalAdd?: { over: number; add: number } }
export interface Poa { from: string; name: string; register: number; src: string; notify?: number; weeks?: number[]; lowIncome?: number; witnesses?: number; minAge?: number; objectionWeeks?: number; registerWithinMonths?: number; attorneyMinAge?: number; registerGst?: number }
export interface Jur { id: JurId; name: string; country: string; cur: Devise; grant: string; probate: Sched[]; poa: Poa[] | null; wait: null | { weeks?: number[]; workingDays?: number; src: string; appointmentWeeks?: number[]; postWeeks?: number; portalWeeks?: number[]; loaWeeks?: number[]; published?: number[] };
  intestacy: { model: string; legacy?: Array<number | null>; share?: number[]; house?: number; furniture?: number; cash?: number[]; legalRights?: number[]; legacyOther?: number; src: string };
  contest: null | { months?: number; days?: number; from: 'grant' | 'death' | string; src: string };
  will: null | { age: number | null; witnesses: number; together: boolean; witnessGiftVoid: boolean; holograph?: boolean; src: string };
  smallEstate?: number; basis?: string; previousFee?: number | number[]; copies?: Record<string, number>; caveat?: number; [k: string]: unknown }

export const jur = (id: JurId): Jur => ({ id, ...(P.jur[id] as object) }) as Jur;
export const today = () => BUILD_TODAY.slice(0, 10);

/** Barème en vigueur à une date : le dernier dont `from` ≤ date (le premier si la date le précède). */
export function enVigueur<T extends { from: string }>(list: T[], date = today()): T {
  const ok = list.filter((s) => s.from <= date);
  return ok.length ? ok[ok.length - 1] : list[0];
}
/** Barème suivant déjà publié (2027…), ou null. */
export function suivant<T extends { from: string }>(list: T[], date = today()): T | null {
  return list.find((s) => s.from > date) ?? null;
}

export function feeFrom(s: Sched, value: number, personal = false): number {
  const v = Math.max(0, value);
  const band = s.bands.find(([up]) => up === null || (s.strict ? v < up : v <= up))!;
  let fee = band[1];
  for (const [over, to, per, amount] of s.tiers ?? []) {
    if (v > over) fee += Math.ceil((Math.min(v, to ?? Infinity) - over) / per) * amount;
  }
  if (s.add && v > s.add.over) fee += s.add.add;
  if (personal && s.personalMult) fee *= s.personalMult;
  if (personal && s.personalAdd && v > s.personalAdd.over) fee += s.personalAdd.add;
  return fee;
}

export interface FeeOut { fee: number; cur: Devise; from: string; src: string; next: null | { fee: number; from: string } }
export function probateFee(id: JurId, value: number, opts: { personal?: boolean; date?: string } = {}): FeeOut {
  const j = jur(id), d = opts.date ?? today();
  const s = enVigueur(j.probate, d), n = suivant(j.probate, d);
  return { fee: feeFrom(s, value, opts.personal), cur: j.cur, from: s.from, src: s.src, next: n ? { fee: feeFrom(n, value, opts.personal), from: n.from } : null };
}
export const hasPoa = (id: JurId) => !!jur(id).poa;
export const poaNow = (id: JurId, date = today()) => enVigueur(jur(id).poa!, date);
export const poaNext = (id: JurId, date = today()) => suivant(jur(id).poa!, date);
export const hasIntestacy = (id: JurId) => jur(id).intestacy.model !== 'none';
export const hasWill = (id: JurId) => !!jur(id).will;

/** Délai habituel en semaines [min, max] ; null si l'autorité n'en publie pas. */
export function waitWeeks(id: JurId): [number, number] | null {
  const w = jur(id).wait;
  if (!w) return null;
  if (w.weeks) return [w.weeks[0], w.weeks[1]];
  if (w.workingDays) { const s = Math.ceil(w.workingDays / 5); return [s, s]; }
  return null;
}

export function addMonths(iso: string, m: number): string {
  const [y, mo, d] = iso.split('-').map(Number);
  const t = new Date(Date.UTC(y, mo - 1 + m, 1));
  const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
  t.setUTCDate(Math.min(d, last));
  return t.toISOString().slice(0, 10);
}
export const addDays = (iso: string, n: number) => new Date(Date.parse(`${iso}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
/** Dernier jour pour une demande de « family provision » / contestation, à partir de la date du grant. */
export function contestDeadline(id: JurId, grantIso: string): string | null {
  const c = jur(id).contest;
  if (!c) return null;
  return c.months ? addMonths(grantIso, c.months) : addDays(grantIso, c.days ?? 0);
}

export interface Heirs { spouse: number; children: number; parents: number; others: number; note?: string }
/**
 * Qui hérite sans testament. `children` : 0, 1 ou 2 (= deux ou plus) ; `parents` : parent, frère ou sœur vivant ;
 * `home` : valeur du logement (Écosse seulement, prior rights). Montants nets après dettes et frais.
 */
export function intestacy(id: JurId, estate: number, f: { spouse: boolean; children: number; parents: boolean; home?: number }): Heirs {
  const E = Math.max(0, estate), I = jur(id).intestacy;
  if (I.model === 'none') throw new Error(`${id} : règles ab intestat non saisies`);
  const out: Heirs = { spouse: 0, children: 0, parents: 0, others: 0 };
  if (!f.spouse) {
    if (f.children > 0) out.children = E; else if (f.parents) out.parents = E; else out.others = E;
    return out;
  }
  if (I.model === 'scotland') {
    const issue = f.children > 0;
    const home = Math.min(f.home ?? 0, I.house!, E);
    const cash = Math.min(I.cash![issue ? 0 : 1], E - home);
    const rest = E - home - cash;
    const lr = rest * I.legalRights![issue ? 0 : 1];
    out.spouse = home + cash + lr;
    if (issue) out.children = rest - lr;
    else if (f.parents) out.parents = rest - lr;
    else out.spouse += rest - lr;
    return out;
  }
  const [L0, L1] = I.legacy!, [s1, s2, s0] = I.share!;
  if (f.children > 0) {
    if (L0 === null) { out.spouse = E; return out; }
    const leg = Math.min(E, L0), sh = f.children === 1 ? s1 : s2;
    out.spouse = leg + (E - leg) * sh; out.children = E - out.spouse;
  } else if (f.parents && L1 !== null) {
    const leg = Math.min(E, L1);
    out.spouse = leg + (E - leg) * s0; out.parents = E - out.spouse;
  } else out.spouse = E;
  return out;
}

export interface WillAnswers { age: number; written: boolean; signed: boolean; witnesses: number; together: boolean; witnessBenefits: boolean; handwritten?: boolean }
/** Contrôle de forme (pas de fond : capacité, influence, sens des clauses). */
export function willCheck(id: JurId, a: WillAnswers): { ok: boolean; problems: string[]; warnings: string[] } {
  const w = jur(id).will!, problems: string[] = [], warnings: string[] = [];
  if (!a.written) problems.push('A will must be in writing.');
  if (!a.signed) problems.push('The will-maker must sign it.');
  if (w.age !== null && a.age < w.age) problems.push(`The minimum age is ${w.age} in ${jur(id).name}.`);
  const holo = w.holograph && a.handwritten;
  if (!holo && a.witnesses < w.witnesses) problems.push(`${jur(id).name} needs ${w.witnesses === 1 ? 'one witness' : `${w.witnesses} witnesses`}, you have ${a.witnesses}.`);
  if (!holo && w.together && w.witnesses > 1 && a.witnesses >= w.witnesses && !a.together) problems.push('The witnesses must both be present when the will-maker signs.');
  if (a.witnessBenefits) (w.witnessGiftVoid ? warnings.push('A gift to a witness (or their spouse or partner) is void, though the will itself stands.') : warnings.push('A witness who benefits does not void the gift here, but it invites a challenge.'));
  return { ok: problems.length === 0, problems, warnings };
}
