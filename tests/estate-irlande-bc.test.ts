/**
 * Testeurs tour 06 : Irlande, frais d'une demande faite soi-même (S.I. 80/2021, Part 8 item 5 : le double) ; recours
 * d'un proche (s. 117 Succession Act 1965 ; WESA s. 60) seulement avec un testament.
 */
import { describe, expect, it } from 'vitest';
import estate from '../src/lib/minis/estate';
import { claimLabel, idx } from '../src/lib/minis/_kit';

const run = (j: Parameters<typeof idx>[0], will: number) => estate().run({ jur: idx(j), value: 350000, will, spouse: 1, children: 2 } as never) as { head: string[]; rows: string[][] };
const recours = (r: { rows: string[][] }) => r.rows.find((x) => x[0] === claimLabel || x[0].startsWith('Can a relative'))?.[1];

describe('outil de l’accueil : Irlande et Colombie-Britannique', () => {
  it('Irlande, 350,000 : €350 via solicitor, €700 soi-même', () => {
    const r = run('ie', 1);
    expect(r.head[1]).toContain('350');
    expect(r.rows[0]).toEqual([expect.stringContaining('the court charges double'), expect.stringContaining('700')]);
  });
  it('recours : avec testament, sans, pas sûr', () => {
    expect(recours(run('ie', 1))).toBe('6 months from the grant');
    expect(recours(run('ie', 2))).toMatch(/^No: without a will.*unmarried partner.*6 months from the grant/);
    expect(recours(run('bc', 2))).toBe('No: without a will, the law fixes the shares');
    expect(recours(run('bc', 3))).toBe('180 days from the grant, only if there is a will');
    expect(recours(run('ew', 2))).not.toMatch(/^No:/);
  });
});
