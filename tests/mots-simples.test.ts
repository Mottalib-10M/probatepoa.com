import { describe, expect, it } from 'vitest';
import { expliquer } from '../src/lib/mots-simples';

describe('mots de la loi en mots simples', () => {
  it('explique la première apparition seulement, hors titres et tableaux', () => {
    const h = expliquer('<h2>The caveat</h2><p>A caveat stops it. Another caveat.</p><table><td>caveat</td></table>');
    expect(h.match(/data-mot-simple/g)).toHaveLength(1);
    expect(h).toContain('<p>A caveat <span data-mot-simple');
    expect(h).toContain('<h2>The caveat</h2>');
  });
  it('après un lien, jamais dedans ; rien si la page explique déjà le terme', () => {
    expect(expliquer('<p>Use <a href="/x">form PA1P</a> now.</p>')).toMatch(/form PA1P<\/a> <span data-mot-simple[^>]*>\(the form to apply for probate when there is a will\)<\/span> now/);
    expect(expliquer('<p>HMRC (the tax office) and HMRC.</p>')).not.toContain('data-mot-simple');
    expect(expliquer('<p>See <a href="/x">PA1A</a> (the form).</p>')).not.toContain('data-mot-simple');
  });
  it('une définition insérée n’est pas expliquée à son tour', () => {
    const h = expliquer('<p>Enter a caveat, then wait for the grant.</p>');
    expect(h.match(/data-mot-simple/g)).toHaveLength(2);
  });
});
