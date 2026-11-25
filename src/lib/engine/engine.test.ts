import { describe, it, expect } from 'vitest';
import { probateFee, intestacy, contestDeadline, poaNow, poaNext, willCheck, addMonths } from './index';

describe('frais officiels (exemples des textes)', () => {
  it('Angleterre et pays de Galles : nul jusqu’à £5,000, £526 au-delà (gov.uk)', () => {
    expect(probateFee('ew', 5000, { date: '2026-11-25' }).fee).toBe(0);
    expect(probateFee('ew', 5001, { date: '2026-11-25' }).fee).toBe(526);
  });
  it('Ontario : 240 000 $ → 2 850 $ (exemple du ministère des Finances)', () => {
    expect(probateFee('on', 240000).fee).toBe(2850);
    expect(probateFee('on', 239250).fee).toBe(2850);
    expect(probateFee('on', 50000).fee).toBe(0);
  });
  it('Écosse : £351 en 2026, £362 à partir du 1er avril 2027', () => {
    const f = probateFee('sc', 100000, { date: '2026-11-25' });
    expect(f.fee).toBe(351);
    expect(f.next).toEqual({ fee: 362, from: '2027-04-01' });
    expect(probateFee('sc', 300000, { date: '2027-05-01' }).fee).toBe(726);
  });
  it('Irlande : demande personnelle doublée, +€400 par tranche de €500,000 au-delà de €1M', () => {
    expect(probateFee('ie', 1200000).fee).toBe(1050);
    expect(probateFee('ie', 1200000, { personal: true }).fee).toBe(2100);
    expect(probateFee('ie', 90000, { personal: true }).fee).toBe(200);
  });
  it('Irlande du Nord : £326 + £81 en demande personnelle', () => {
    expect(probateFee('ni', 200000, { personal: true, date: '2026-11-25' }).fee).toBe(407);
    expect(probateFee('ni', 9000, { personal: true, date: '2026-11-25' }).fee).toBe(0);
  });
  it('Colombie-Britannique : 100 000 $ → 150 + 700 + 200', () => { expect(probateFee('bc', 100000).fee).toBe(1050); });
  it('Alberta : plafond 525 $', () => { expect(probateFee('ab', 2e6).fee).toBe(525); });
  it('Nouvelle-Zélande : 275 $ fixe', () => { expect(probateFee('nz', 800000).fee).toBe(275); });
});

describe('procurations', () => {
  it('LPA £92 ; Écosse £99 puis £102', () => {
    expect(poaNow('ew', '2026-11-25').register).toBe(92);
    expect(poaNow('sc', '2026-11-25').register).toBe(99);
    expect(poaNext('sc', '2026-11-25')?.register).toBe(102);
  });
});

describe('dévolution sans testament', () => {
  it('Angleterre : £500,000, conjoint et enfants → £322,000 + moitié du reste', () => {
    const h = intestacy('ew', 500000, { spouse: true, children: 2, parents: true });
    expect(h.spouse).toBe(411000); expect(h.children).toBe(89000);
  });
  it('Angleterre : conjoint sans enfant → tout, même avec des parents', () => {
    expect(intestacy('ew', 900000, { spouse: true, children: 0, parents: true }).spouse).toBe(900000);
  });
  it('Irlande : deux tiers au conjoint', () => {
    expect(intestacy('ie', 300000, { spouse: true, children: 1, parents: false }).spouse).toBeCloseTo(200000, 0);
  });
  it('Ontario : 350 000 $ + un tiers avec plusieurs enfants', () => {
    expect(intestacy('on', 650000, { spouse: true, children: 2, parents: false }).spouse).toBeCloseTo(450000, 0);
  });
  it('Irlande du Nord : sans enfant, avec parents → £450,000 + moitié', () => {
    expect(intestacy('ni', 650000, { spouse: true, children: 0, parents: true }).spouse).toBe(550000);
  });
  it('Écosse : logement £300,000 + £50,000 + un tiers des biens mobiliers restants', () => {
    const h = intestacy('sc', 500000, { spouse: true, children: 1, parents: false, home: 300000 });
    expect(h.spouse).toBeCloseTo(400000, 0); expect(h.children).toBeCloseTo(100000, 0);
  });
  it('pas de conjoint : tout aux enfants', () => {
    expect(intestacy('nz', 400000, { spouse: false, children: 2, parents: true }).children).toBe(400000);
  });
});

describe('délais et testament', () => {
  it('6 mois après le grant (fin de mois respectée)', () => {
    expect(contestDeadline('ew', '2026-08-31')).toBe('2027-02-28');
    expect(contestDeadline('bc', '2026-01-01')).toBe('2026-06-30');
    expect(contestDeadline('sc', '2026-01-01')).toBeNull();
    expect(addMonths('2026-01-15', 12)).toBe('2027-01-15');
  });
  it('Écosse : un témoin suffit à 12 ans ; Angleterre : deux témoins présents ensemble', () => {
    expect(willCheck('sc', { age: 12, written: true, signed: true, witnesses: 1, together: false, witnessBenefits: false }).ok).toBe(true);
    expect(willCheck('ew', { age: 30, written: true, signed: true, witnesses: 2, together: false, witnessBenefits: false }).ok).toBe(false);
    expect(willCheck('on', { age: 30, written: true, signed: true, witnesses: 0, together: false, witnessBenefits: false, handwritten: true }).ok).toBe(true);
  });
});

describe('Australie', () => {
  it('NSW : tranche « moins de » stricte (100 000 $ → 960 $)', () => {
    expect(probateFee('nsw', 99999).fee).toBe(0);
    expect(probateFee('nsw', 100000).fee).toBe(960);
    expect(probateFee('nsw', 5000000).fee).toBe(7399);
  });
  it('VIC : 2 538,70 $ entre 1 et 2 M$', () => { expect(probateFee('vic', 1500000).fee).toBe(2538.7); });
  it('SA : « 200 000 $ ou moins » inclusif', () => { expect(probateFee('sa', 200000).fee).toBe(1020); });
  it('QLD : 150 000 $ + un tiers avec deux enfants', () => {
    expect(intestacy('qld', 450000, { spouse: true, children: 2, parents: false }).spouse).toBeCloseTo(250000, 0);
  });
  it('NSW : délai compté depuis le décès', () => { expect(contestDeadline('nsw', '2026-03-31')).toBe('2027-03-31'); });
});
