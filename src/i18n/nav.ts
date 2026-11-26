import { route, type Locale } from './routes';
import { PAGES, pageById, GROUPS } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; sub?: string; links: NavLink[] }
const CORE: Record<string, string> = { home: 'All jurisdictions', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' };
const GROUP_LABEL: Record<Group, string> = { probate: 'Probate', poa: 'Power of attorney', wills: 'Wills' };
export const label = (id: string, _lang: Locale) => CORE[id] ?? pageById(id)?.en.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
const inGroup = (g: Group, lang: Locale) => PAGES.filter((p) => p.group === g).sort((a, b) => a.order - b.order).map((p) => link(p.id, lang));
// Menu court par situation (trame 2026-11-25) : rubriques nommées d'après la situation du lecteur, une ligne `sub` chacune ;
// les pays ne sont plus une rubrique mais un seul choix « Your country » (navChoix). Toutes les pages restent au pied de page.
const MENU: Array<[string, string, string[]]> = [
  ['Someone has died', 'What to do first, the official fee, how long it takes', ['role-of-executor', 'probate', 'apply-for-probate', 'probate-how-long']],
  ['No will, or a family dispute', 'Who inherits, and how to challenge a will', ['letters-of-administration', 'contentious-probate']],
  ['Planning ahead', 'Power of attorney and making a will', ['power-of-attorney', 'lasting-power-of-attorney', 'how-to-make-a-will', 'online-will-kit']],
];
const PAYS: Array<[string, string]> = [['grant-of-probate', 'England and Wales'], ['confirmation-scotland', 'Scotland'], ['probate-northern-ireland', 'Northern Ireland'], ['probate-ireland', 'Ireland'], ['probate-fees-ontario', 'Canada: Ontario'], ['probate-fees-bc', 'Canada: British Columbia'], ['probate-fees-alberta', 'Canada: Alberta'], ['probate-nsw', 'Australia: New South Wales'], ['probate-australia', 'Australia: other states'], ['probate-new-zealand', 'New Zealand']];
export const navCategories = (lang: Locale): NavCategory[] => MENU.map(([l, sub, ids]) => ({ label: l, sub, links: ids.filter((id) => pageById(id)).map((id) => link(id, lang)) }));
export const navChoix = (lang: Locale) => ({ label: 'Your country', choisir: 'Your country', options: PAYS.filter(([id]) => pageById(id)).map(([id, l]) => ({ href: route(id, lang), label: l })) });
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...GROUPS.map((g) => ({ label: GROUP_LABEL[g], links: inGroup(g, lang) })).filter((c) => c.links.length), { label: 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
