/**
 * Testeurs tour 5 (3/3) : après un choix « England and Wales » sur l'accueil, la page Nouvelle-Zélande montrait le calcul
 * de l'Angleterre. Une page de pays montre TOUJOURS son pays, quel que soit le choix retenu ailleurs.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { PAGES, pageById } from '../src/lib/guides';
import { depart } from '../src/lib/mini-etat';
import { getSpec } from '../src/lib/mini-specs';
import { idx, jurOf } from '../src/lib/minis/_kit';
import { jur } from '../src/lib/engine/index';
import MiniSim from '../src/components/calc/MiniSim';

const verrou = (p: (typeof PAGES)[number]) => p.locked ?? (p.defaults?.jur ? ['jur'] : []);
const pays = PAGES.filter((p) => p.defaults?.jur);

describe('page de pays : son propre pays, quel que soit le choix retenu', () => {
  it('Angleterre choisie sur l’accueil, puis page Nouvelle-Zélande', () => {
    const nz = pageById('probate-new-zealand')!;
    expect(depart(getSpec(nz.tool, 'en').inputs, { jur: idx('ew') }, nz.defaults!, verrou(nz))).toEqual({});
    const spec = getSpec(nz.tool, 'en');
    const v = Object.fromEntries(spec.inputs.map((i) => [i.id, nz.defaults![i.id] ?? i.def]));
    expect(jurOf(v)).toBe('nz');
    const html = renderToStaticMarkup(createElement(MiniSim, { kind: nz.tool, defaults: nz.defaults, locked: verrou(nz) }));
    expect(html).toContain('Showing New Zealand');
    expect(html).not.toContain('England');
    expect(html).not.toContain('data-retour');
  });
  it.each(pays.map((p) => [p.id, p] as const))('%s : aucun choix retenu ne remplace le pays de la page', (_id, p) => {
    for (const autre of [idx('ew'), idx('nz'), idx('on'), idx('nsw')]) expect(depart(getSpec(p.tool, 'en').inputs, { jur: autre }, p.defaults!, verrou(p))).toEqual({});
    expect(renderToStaticMarkup(createElement(MiniSim, { kind: p.tool, defaults: p.defaults, locked: verrou(p) }))).toContain(jur(jurOf(p.defaults!)).name);
  });
  it('page sans pays (accueil, guides généraux) : le choix retenu est repris', () => {
    expect(depart(getSpec('estate', 'en').inputs, { jur: idx('ew') }, {}, [])).toEqual({ jur: idx('ew') });
  });
});

describe('accueil : « valid will? » sans réponse réglée d’avance, avec « Not sure » (testeurs tour 5)', () => {
  const spec = getSpec('estate', 'en');
  const will = spec.inputs.find((i) => i.id === 'will')!;
  it('vide par défaut, trois réponses', () => {
    expect(will.def).toBe(0);
    expect(will.options!.map((o) => o.label)).toEqual(['Yes', 'No', 'Not sure']);
  });
  it('Not sure : les deux documents, et les héritiers « if there is no will »', () => {
    const out = spec.run({ jur: idx('ew'), value: 350000, will: 3, spouse: 1, children: 2 }, {});
    const rows = Object.fromEntries(out.rows);
    expect(rows['Document needed']).toMatch(/grant of probate if a valid will turns up, otherwise letters of administration/);
    expect(rows['If there is no will, spouse inherits']).toBeDefined();
    expect(Object.keys(rows).some((k) => k.startsWith('Spouse'))).toBe(false);
  });
  it('rendu de l’accueil, lieu retenu : pas de résultat tant que « valid will? » est vide', () => {
    const html = renderToStaticMarkup(createElement(MiniSim, { kind: 'estate', defaults: { jur: idx('ew') } }));
    expect(html).toContain('Choose Yes, No or Not sure');
  });
});
