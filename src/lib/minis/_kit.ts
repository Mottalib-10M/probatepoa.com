/** Outils communs aux mini-simulateurs (préfixe « _ » : ignoré par le registre). */
import { JURS, jur, type JurId } from '../engine/index';
import { P, type SourceKey } from '../engine/params';
import { moneyCite, displayDate } from '../format';
import type { MiniOut, Ensuite } from '../mini-types';
export type L = 'en';
export const yesNo = () => [{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }];
/** Liste des juridictions ; `filtre` restreint (ex. pays). La valeur est l'index dans JURS, stable pour les URL. */
// Trame 2026-11-25 : valeur = rang dans JURS + 1 ; 0 = vide (« Choose the country or state », option ajoutée par mini-etat).
export const jurOpts = (filtre?: (id: JurId) => boolean) => JURS.map((id, i) => ({ id, value: String(i + 1), label: jur(id).name })).filter((o) => !filtre || filtre(o.id)).map(({ value, label }) => ({ value, label }));
export const jurOf = (v: Record<string, number>) => JURS[v.jur - 1] ?? JURS[0];
/** Champ du lieu, commun à tous les outils : vide par défaut, retenu de page en page, cinq raccourcis (testeurs tour 5 : la Nouvelle-Zélande).
 *  Même liste partout (2026-11-27, trame 27c : une clé `remember` = un seul sens) ; un lieu sans données répond `nonCouvert`. */
export const lieu = (label: string) => {
  const options = jurOpts();
  const rapides = (['ew', 'ie', 'on', 'nsw', 'nz'] as JurId[]).map((id) => String(JURS.indexOf(id) + 1)).filter((x) => options.some((o) => o.value === x));
  return { id: 'jur', label, def: 0, options, choisir: 'Choose the country or state', rapides, remember: 'probatepoa-lieu' };
};
/** Site officiel où l'on dépose la demande (ou, à défaut, le barème officiel) : lien direct sous chaque résultat. */
const APPLY: Record<string, SourceKey> = { ew: 'ewApply', sc: 'scApply', ni: 'niApply', ie: 'ieApply', nz: 'nzProbate', on: 'onApply', bc: 'bcApply', ab: 'abApply', nsw: 'nswTimes', vic: 'vicApply', qld: 'qldApply', wa: 'waFees', sa: 'saFees', tas: 'tasFees', act: 'actFees', nt: 'ntFees' };
export const official = (id: JurId): [string, string] => { const s = P.sources[APPLY[id]]; return [`Official site: ${s.label.en.split(',')[0]} →`, s.url]; };
/** Étape suivante d'une demande de grant (trame 2026-11-27) : la page officielle du lieu (APPLY, sources lues). */
export const demander = (id: JurId, doc: string): Ensuite => ({ texte: `Apply to the court for the ${doc}.`, lien: official(id) });
/** Lieu que cet outil ne couvre pas encore : on le dit, avec la page officielle. */
export const nonCouvert = (id: JurId, titre: string): MiniOut => ({ head: [titre, 'Not covered on this site yet'], rows: [], ensuite: { texte: `Check the rules for ${jur(id).name} on the official site.`, lien: official(id) } });
/** Valeur du personnage d'exemple unique du site (params.exemple, trame 2026-11-26). */
export const EX_VALUE = P.exemple.valeurs.value;
export const idx = (id: JurId) => JURS.indexOf(id) + 1;
export const m = (n: number, id: JurId) => moneyCite(n, jur(id).cur);
export const d = (iso: string) => displayDate(iso, 'en-GB');
export const childOpts = () => [{ value: '0', label: 'None' }, { value: '1', label: 'One' }, { value: '2', label: 'Two or more' }];
/** Aide commune du champ valeur, et ligne « valeur comptée » quand le barème dépend de la valeur (testeurs 2026-11-25). */
export const valueHelp = 'Everything in their name alone: home, savings, shares. Things in joint names (a joint account, a home in both names) usually pass straight to the co-owner (not always in Scotland): leave them out. If everything was joint, you may not need probate at all.';
export const basisRow = (id: JurId): Array<[string, string]> => (jur(id).basis ? [['Value counted', jur(id).basis as string]] : []);
export const feeNote = 'Court fee only. A solicitor, if you use one, charges on top, and fees vary by firm: ask two for a fixed-price quote. You can also apply yourself.';
export const claimLabel = 'A relative left out can ask a court for a bigger share within';
