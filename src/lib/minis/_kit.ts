/** Outils communs aux mini-simulateurs (préfixe « _ » : ignoré par le registre). */
import { JURS, jur, type JurId } from '../engine/index';
import { moneyCite, displayDate } from '../format';
export type L = 'en';
export const yesNo = () => [{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }];
/** Liste des juridictions ; `filtre` restreint (ex. pays). La valeur est l'index dans JURS, stable pour les URL. */
export const jurOpts = (filtre?: (id: JurId) => boolean) => JURS.map((id, i) => ({ id, value: String(i), label: jur(id).name })).filter((o) => !filtre || filtre(o.id)).map(({ value, label }) => ({ value, label }));
export const jurOf = (v: Record<string, number>) => JURS[v.jur] ?? JURS[0];
export const idx = (id: JurId) => JURS.indexOf(id);
export const m = (n: number, id: JurId) => moneyCite(n, jur(id).cur);
export const d = (iso: string) => displayDate(iso, 'en-GB');
export const childOpts = () => [{ value: '0', label: 'None' }, { value: '1', label: 'One' }, { value: '2', label: 'Two or more' }];
/** Aide commune du champ valeur, et ligne « valeur comptée » quand le barème dépend de la valeur (testeurs 2026-11-25). */
export const valueHelp = 'What they owned in their name alone: home, savings, shares. Jointly owned things pass to the co-owner and stay out. The result says whether debts come off.';
export const basisRow = (id: JurId): Array<[string, string]> => (jur(id).basis ? [['Value counted', jur(id).basis as string]] : []);
export const feeNote = 'Court fee only: the part everyone pays. Solicitor fees come on top and vary by firm; you can apply without one.';
export const claimLabel = 'Family can ask a court for a bigger share within';
