/**
 * Mots de la loi expliqués en mots simples (testeurs naïfs, tours 1 à 4 : la lectrice senior décroche sur PA1P, caveat,
 * grant, intestacy…). À la PREMIÈRE apparition d'un terme dans le texte courant d'une page, on ajoute sa définition entre
 * parenthèses. Jamais dans un titre, un lien, un résumé de repli ni un tableau ; jamais si la page l'explique déjà
 * (terme suivi d'une parenthèse quelque part). Définitions volontairement générales : chaque fait chiffré reste dans le texte.
 */
const MOTS: Array<[RegExp, string]> = [
  [/\bgrant of probate\b(?! fees?\b)/i, 'the court document that lets the executor collect and share out what the person owned'],
  [/\bletters of administration\b/i, 'the court document given when there is no valid will, so a close relative can deal with the estate'],
  [/\bgrant\b(?! of probate)(?!ed)/i, 'the court document that gives someone the right to deal with the estate'],
  [/\bintestacy rules\b/i, 'the law that decides who inherits when there is no will'],
  [/\bintestacy\b(?! rules)/i, 'dying without a valid will'],
  [/\bprobate registry\b/i, 'the court office that issues probate documents'],
  [/\bPA1P\b/, 'the form to apply for probate when there is a will'],
  [/\bPA1A\b/, 'the form to apply when there is no will'],
  [/\bMyHMCTS\b/, 'the online account solicitors use to apply'],
  [/\bHMCTS\b/, 'HM Courts and Tribunals Service, which runs the courts in England and Wales'],
  [/\bHMRC\b/, 'the UK tax office'],
  [/\bcaveats?\b/i, 'a notice to the court that stops the grant being issued for a while, used by someone who wants to object'],
  [/\bsealed copy\b/i, 'an official copy stamped by the court, which banks ask to see'],
  [/\bsealed copies\b/i, 'official copies stamped by the court, which banks ask to see'],
  [/\bexecutor-dative\b/i, 'in Scotland, the person the court appoints to deal with the estate when no executor is named'],
  [/\bintermeddl\w*/i, 'acting as executor, for example selling things or paying bills, before you have the right to'],
  [/\brequisitions?\b/i, 'a letter from the court office asking you to correct or add something'],
  [/\bcodicils?\b/i, 'a later, separately signed change to a will'],
  [/\baffidavits?\b/i, 'a written statement sworn as true before a lawyer or other authorised person'],
  [/\bprior rights\b/i, 'in Scotland, what a widow or widower takes first when there is no will: the home, its furniture and a sum of money'],
  [/\blegal rights\b/i, 'in Scotland, the share a spouse and children can claim even if the will leaves them out'],
  [/\bmoveable\b/i, 'everything except land and buildings: money, shares, a car, furniture'],
  [/\bde facto partner\b/i, 'a partner you lived with as a couple without being married'],
  [/\bsuperannuation\b/i, 'Australian retirement savings; the fund usually decides who gets it, not the will'],
  [/\bsection 117\b/i, 'the Irish rule that lets a child ask a court for a share when a parent with a will failed to provide for them'],
  [/\b1975 Act\b/, 'the English law that lets close family and dependants ask a court for money from the estate'],
  [/\breasonable provision\b/i, 'a fair amount from the estate, as the court sees it'],
  [/\bstatutory legacy\b/i, 'the fixed sum the law gives a spouse first when there is no will'],
  [/\bsheriff court\b/i, 'the local court in Scotland'],
  [/\bform C1\b/, 'the Scottish form that lists everything the person owned'],
  [/\bThe Gazette\b/, 'the UK’s official public notice paper'],
  [/\bbeneficiar(?:y|ies)\b/i, 'someone who receives something from the estate'],
  [/\bresidue\b/i, 'what is left after debts, costs and specific gifts'],
  [/\btestator\b/i, 'the person who made the will'],
  [/\bdonor\b/i, 'the person who gives the power of attorney'],
  [/\bLPAs?\b/, 'lasting power of attorney'],
  [/\bEPAs?\b/, 'enduring power of attorney'],
  [/\bOPG\b/, 'the Office of the Public Guardian, which registers powers of attorney'],
  [/\bNSW\b/, 'New South Wales'],
  [/\blodgement\b/i, 'sending in the application'],
  [/\bswear(?:ing)? the papers\b/i, 'signing a sworn statement in front of an authorised official'],
  [/\bsworn gross value\b/i, 'the value before debts, as declared on oath'],
  [/\bresealing\b/i, 'getting a grant from another country recognised here'],
  [/\bS\.I\. No\. \d+ of \d{4}\b/, 'the official order that sets the fees'],
  [/\bdistrict registry\b/i, 'a local court office'],
  [/\bcontentious probate\b/i, 'a court dispute about a will or an estate'],
  [/\bbanded fee\b/i, 'a fee that goes up in steps with the value'],
  [/\bpersonal representative\b/i, 'the executor or administrator: the person who deals with the estate'],
];
/** Balises dont le texte ne reçoit jamais d'explication (titres, liens, replis, tableaux, code). */
const SAUTE = /^(?:a|h[1-6]|summary|th|td|caption|script|style|code|button|label|option|select)$/i;

export function expliquer(html: string): string {
  const texte = html.replace(/<[^>]*>/g, ' ');
  // Déjà expliqué sur la page : « terme (…) » ou « … (terme) ».
  const restants = MOTS.filter(([re]) => !new RegExp(`${re.source}\\s*\\(|\\(${re.source}\\)`, re.flags).test(texte));
  const morceaux = html.split(/(<[^>]*>)/);
  const pile: string[] = [];
  let apresLien = '';
  for (let k = 0; k < morceaux.length; k++) {
    const m = morceaux[k];
    if (m.startsWith('<')) {
      const t = /^<\s*(\/)?\s*([a-zA-Z0-9]+)/.exec(m);
      if (t && SAUTE.test(t[2]) && !m.endsWith('/>')) { if (t[1]) pile.pop(); else pile.push(t[2]); }
      // Terme dans le texte d'un lien (« form PA1P ») : son explication suit le lien, hors du lien.
      if (t?.[1] && t[2].toLowerCase() === 'a' && apresLien) { if (!/^\s*\(/.test(morceaux[k + 1] ?? '')) morceaux[k] = m + apresLien; apresLien = ''; }
      continue;
    }
    const dansLien = pile.length === 1 && pile[0].toLowerCase() === 'a';
    if ((pile.length && !dansLien) || !m.trim()) continue;
    // Positions lues sur le texte d'origine : une définition insérée n'est jamais elle-même expliquée.
    const ajouts: Array<[number, string]> = [];
    for (let n = 0; n < restants.length; n++) {
      const [re, def] = restants[n];
      const r = re.exec(m);
      if (!r) continue;
      const fin = r.index + r[0].length;
      restants.splice(n--, 1);
      const x = ` <span data-mot-simple class="text-navy-700">(${def})</span>`;
      if (dansLien) apresLien += x; else if (!/^\s*\(/.test(m.slice(fin))) ajouts.push([fin, x]);
    }
    if (dansLien) continue;
    morceaux[k] = ajouts.sort((a, b) => b[0] - a[0]).reduce((s, [i, x]) => s.slice(0, i) + x + s.slice(i), m);
  }
  return morceaux.join('');
}

/** Texte brut (résumé replié, sans HTML) : mêmes explications, sans balise. */
export const expliquerTexte = (t: string) => expliquer(t).replace(/<\/?span[^>]*>/g, '');
