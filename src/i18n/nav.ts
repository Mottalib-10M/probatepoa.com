import { route, type Locale } from './routes';
import { PAGES, pageById, GROUPS } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<string, string> = { home: 'All jurisdictions', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' };
const GROUP_LABEL: Record<Group, string> = { probate: 'Probate', poa: 'Power of attorney', wills: 'Wills' };
export const label = (id: string, _lang: Locale) => CORE[id] ?? pageById(id)?.en.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
const inGroup = (g: Group, lang: Locale) => PAGES.filter((p) => p.group === g).sort((a, b) => a.order - b.order).map((p) => link(p.id, lang));
// Menu court (leçon des testeurs du 2026-11-25) : trois rubriques de quelques liens ; toutes les pages restent au pied de page.
const MENU: Array<[string, string[]]> = [
  ['Someone has died', ['role-of-executor', 'probate', 'letters-of-administration', 'probate-how-long']],
  ['By country', ['grant-of-probate', 'confirmation-scotland', 'probate-northern-ireland', 'probate-ireland', 'probate-fees-ontario', 'probate-australia', 'probate-new-zealand']],
  ['Power of attorney and wills', ['power-of-attorney', 'lasting-power-of-attorney', 'how-to-make-a-will']],
];
const MENU_LABEL: Record<string, string> = { 'grant-of-probate': 'England and Wales', 'confirmation-scotland': 'Scotland', 'probate-northern-ireland': 'Northern Ireland', 'probate-ireland': 'Ireland', 'probate-fees-ontario': 'Canada (Ontario, BC, Alberta)', 'probate-australia': 'Australia (NSW, Victoria, Queensland…)', 'probate-new-zealand': 'New Zealand' };
export const navCategories = (lang: Locale): NavCategory[] => MENU.map(([l, ids]) => ({ label: l, links: ids.filter((id) => pageById(id)).map((id) => ({ ...link(id, lang), label: MENU_LABEL[id] ?? label(id, lang) })) }));
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...GROUPS.map((g) => ({ label: GROUP_LABEL[g], links: inGroup(g, lang) })).filter((c) => c.links.length), { label: 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
