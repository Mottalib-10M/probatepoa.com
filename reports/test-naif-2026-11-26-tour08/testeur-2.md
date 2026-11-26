# Test naïf — Jordan, 24 ans, Victoria

Contexte : grand-père mort sans testament en Colombie-Britannique, grand-mère vivante, deux enfants (dont ma mère). Ce qu'il avait à son seul nom : environ 500 000 CA$. Ma mère veut savoir : combien ça coûte, qui hérite, et est-ce que l'un de nous peut demander plus.
Avant le site, j'ai vu seulement : « Probate fees 2026 by country: court cost, wait and heirs ».

## 1. Concept

**Après 5 s** (`01-accueil-1`) : « Probate, power of attorney and wills: official fees and timing by country or state » + « Someone has died? Choose where they lived: you see the official fee, the usual wait and who inherits. » Ça colle exactement au résultat Google et aux trois questions de ma mère. Je comprends : je choisis l'endroit, j'ai le coût, le délai, qui hérite. Le bloc « Fee, wait and heirs for one estate » + « Start here » me dit où taper. Clair.

**Après 2 min** : c'est un calculateur indépendant (« Independent site, not a court or government service ») pour plusieurs pays, avec des guides derrière. Pour : la famille de quelqu'un qui vient de mourir, ou un exécuteur. Bénéfice concret dans mon cas : un montant de frais (CA$6,650), la part de ma grand-mère (CA$400,000), celle des enfants (CA$100,000) et un « No » net à « est-ce qu'on peut demander plus ». J'ai de quoi répondre à ma mère en un message.

Petits bruits : le logo « Probate POA » (POA = ? je ne sais pas) et « power of attorney and wills » dans le titre, qui ne me concernent pas. Ça ne me fait pas fuir.

## 2. « Tout le monde peut-il comprendre ? »

Oui pour l'essentiel : les mots juridiques sont expliqués entre parenthèses (« letters of administration: the court paper that lets you deal with what they owned », « grant (the court document… ) »). Ça décroche à trois endroits :
- le chiffre CA$6,650 arrive sans explication, alors que la page martèle « a fixed court fee in most places, not a percentage » et « £526 » : je crois d'abord à une erreur ;
- « Usual wait: not published » : la promesse « the usual wait » n'est pas tenue pour moi ;
- tout le texte sous le résultat parle d'Angleterre, d'Écosse, de livres sterling, de HMCTS : rien pour la Colombie-Britannique.

## 3. Parcours écran par écran

- `01-accueil-1` — **Compris.** Titre, promesse, formulaire. Je vois déjà « 350,000 » dans la case valeur : je me demande si c'est un exemple ou une valeur déjà calculée. Je l'efface et tape 500000.
- `01-accueil-suite1` — **Coince un peu.** Les boutons rapides sont « England and Wales · Ireland · Ontario · New South Wales · New Zealand » : pas de British Columbia. Une seconde de doute (« ils ne font pas la C.-B. ? »), puis « Canada » dans la ligne « Or go straight to the guide for » me rassure, et la liste déroulante (`01-accueil-replis-1`) contient bien « British Columbia ». Le texte sous la valeur (« Everything in their name alone… Things in joint names… leave them out ») est très utile : la maison est peut-être aux deux noms, je comprends que je ne la compte pas.
- `01-accueil-suite2` à `suite5` — Texte long sur l'Angleterre et l'Écosse, FAQ, sources. Je survole. « Some Canadian provinces charge more as the estate grows » (FAQ ouverte) est la seule phrase qui m'explique mon futur chiffre, mais elle est loin et je ne l'aurai pas lue avant le résultat.
- `01-accueil-replis-*` — La liste des endroits est claire. Le repli « Read how it works » ajoute Ontario (CA$4,500 sur CA$350,000) et la règle anglaise du conjoint (£322,000) : pas mon cas, ça brouille.
- `02-menu-*` — **Compris.** « No will, or a dispute — Who inherits without a will (letters of administration) » : exactement mon sujet, rassurant. « Your country » en haut : bien.
- `03-en-role-of-executor-*` — **Compris** mais pas pour moi : « An executor is the person named in a will » — il n'y a pas de testament. Les exemples de frais sont £526 et Ontario. Rien sur l'administrateur sans testament à cet endroit.
- `05-…-suite1` (ce que je vois après « No ») — **Compris.** « No » est foncé, deux questions apparaissent : « Married or civil partner at death? » = Yes, « Children » = Two or more. C'est déjà ma situation, je n'ai rien à changer… mais je ne sais pas si le site les a mises par défaut ou s'il a deviné : si mon grand-père avait eu un seul enfant, j'aurais pu ne pas voir qu'il fallait changer. Ensuite « Official fee CA$6,650 » en gros. Réaction : « wow, 6 650 ? Plus haut ils disaient que c'était un forfait. » Rien ne dit que ça monte avec la valeur. « gross (before debts) » : je comprends que les dettes ne baissent pas le frais.
- `05-…-suite2` — **Compris, presque tout.** « Usual wait: not published » → déçu. « Spouse inherits CA$400,000 » / « Children, all together CA$100,000 » → je calcule seul : ma mère = 50 000. Je ne sais pas pourquoi 400 000 (aucune règle affichée) et je remarque que 400 000 + 100 000 = 500 000 : où passent les 6 650 de frais ? « Can a relative ask a court for a bigger share? No: without a will, the law fixes the shares » → réponse nette à la 3e question. « Court fee only. A lawyer, if you use one, charges on top… ask two for a fixed-price quote. You can also apply yourself. » → bien. Liens « Official site: Government of British Columbia » et « Next step: how to apply in British Columbia » → je sais où aller ensuite.
- `05-…-suite3` à `suite6` — **Coince.** Juste sous mon résultat, le texte repart sur « In England and Wales the probate fee is £526… HMCTS… ». La FAQ parle de « solicitor » alors que mon résultat disait « lawyer ». Ça casse l'impression « c'est fait pour moi ».
- `05-…-replis-*` — Rien de neuf pour moi ; les listes déroulantes Married/Children montrent bien les choix (No/Yes, None/One/Two or more).
- `04-…` et `06-…` (Irlande) — Je vois que pour d'autres cas, le résultat donne un délai (« 13 to 15 weeks ») et un double prix avec/sans avocat ; avec testament (06), la ligne devient « A relative left out can ask a court for a bigger share within 6 months ». Cohérent, et ça confirme que chez moi le délai manque vraiment.

## 4. Fonctions

| Fonction | Trouvée | Comprise | Utile | Évidence /5 |
|---|---|---|---|---|
| Choix du lieu (liste) | Oui | Oui | Oui | 4 (C.-B. absente des boutons rapides) |
| Valeur du patrimoine + aide « name alone » | Oui | Oui | Très | 4 (le 350,000 pré-rempli trouble) |
| Testament Yes / No / Not sure | Oui | Oui | Oui | 5 |
| Marié / Enfants (après « No ») | Oui | Oui | Oui | 3 (déjà remplis : on peut ne pas les vérifier) |
| Résultat : frais | Oui | À moitié | Oui | 3 (pas expliqué, contredit « fixed fee ») |
| Résultat : délai | Oui | Oui | Non (« not published ») | 2 |
| Résultat : qui hérite | Oui | Oui | Très | 4 (pas de part par enfant, pas de règle) |
| Résultat : demander plus ? | Oui | Oui | Très | 5 |
| Liens site officiel / next step C.-B. | Oui | Oui | Oui | 5 |
| « This device remembers… Forget it » | Oui | Oui | Moyen | 4 |
| Menu | Oui | Oui | Oui | 4 |
| FAQ / « Read how it works » | Oui | Oui | Faible pour moi (UK) | 3 |
| Page exécuteur | Oui | Oui | Faible (suppose un testament) | 3 |

## 5. Enchaînement et navigation

Le chemin principal est court et logique : lieu → valeur → testament → (marié, enfants) → résultat → « Next step: how to apply in British Columbia ». Après « No », l'écran reste sur les boutons et le résultat apparaît dessous : bien. La rupture vient après le résultat : le contenu général (Angleterre, Écosse, Ontario, livres sterling) ne s'adapte pas au lieu choisi, donc en descendant je sors de « mon » cas. La page exécuteur renvoie vers le calculateur (« See the fee, the wait and the deadline for claims where the person lived → ») : bonne boucle.

## 6. Difficultés classées

1. **`05-…-suite1` — CA$6,650 sans explication, contredit la page.** Vécu : « erreur ? Ils disaient forfait. » Reco : une ligne sous le chiffre. Texte : « In British Columbia the probate fee grows with the estate: CA$200 plus about 1.4% above CA$50,000. Paid from the estate, not by you. »
2. **`05-…-suite2` — « Usual wait: not published ».** Vécu : une des trois promesses non tenue. Reco : donner une fourchette indicative avec sa source, ou au moins une phrase d'attente. Texte : « No official figure. Families usually wait several months: see the BC court registry → »
3. **`05-…-suite2` — « Children, all together CA$100,000 ».** Vécu : je dois diviser moi-même et je ne sais pas d'où vient 400 000. Reco : ajouter la part par enfant et la règle en une ligne. Texte : « Each child: CA$50,000. Rule: the spouse takes the first CA$300,000, then half of the rest; the children share the other half. »
4. **`05-…-suite1` — Married = Yes et Children = Two or more déjà choisis.** Vécu : chez moi ça tombe juste, mais je ne l'ai pas vérifié ; un autre aurait un résultat faux sans le voir. Reco : laisser vide ou ajouter « Check these: » au-dessus.
5. **`05-…-suite3` et suivants — texte UK sous un résultat canadien.** Vécu : « ce n'est plus pour moi ». Reco : adapter le paragraphe et la FAQ au lieu choisi, ou les masquer tant qu'un lieu est sélectionné ; utiliser « lawyer » partout pour le Canada.
6. **`01-accueil-suite1` — British Columbia absent des boutons rapides.** Vécu : une seconde de « ils ne font pas mon pays ? ». Reco : ajouter British Columbia (et Alberta) aux puces, ou une puce « More places ▾ ».
7. **`01-accueil-1` — « 350,000 » pré-rempli.** Vécu : valeur réelle ou exemple ? Reco : en faire un placeholder grisé. Texte : « e.g. 350,000 ».
8. **`05-…-suite2` — parts qui totalisent 500 000 alors que le frais sort de la succession.** Vécu : « on paie 6 650 avec quoi ? » Reco : une note. Texte : « Shares shown before the fee, debts and costs, which come out of the estate first. »

## 7. À garder

- La promesse d'accueil « you see the official fee, the usual wait and who inherits », parfaitement alignée sur Google.
- L'aide sous la valeur : « Everything in their name alone… Things in joint names… leave them out. »
- Les questions Married/Children qui n'apparaissent qu'avec « No ».
- La ligne « Can a relative ask a court for a bigger share? No: without a will, the law fixes the shares » : réponse directe, sans jargon.
- « Court fee only. A lawyer, if you use one, charges on top… ask two for a fixed-price quote. You can also apply yourself. »
- Les liens « Official site: Government of British Columbia » et « Next step: how to apply in British Columbia ».
- Les mots juridiques expliqués entre parenthèses.

## 8. Notes

Clarté : 8/10
Facilité : 7/10
Utilité : 8/10
