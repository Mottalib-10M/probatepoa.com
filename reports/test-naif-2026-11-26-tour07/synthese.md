# Synthèse, tour 07 (commit 55fc17b, correctif-tour06 fusionné) : Siobhán 8/6/7 · Tyler 7/7/8 · Declan 7/6/7 — moyennes 7,3 / 6,3 / 7,3, NON validé (Facilité < 7)

Cas tapés (téléphone neuf) : 04 Irlande 420,000 sans testament (Siobhán) ; 05 Colombie-Britannique 500,000 sans
testament (Tyler) ; 06 Irlande 300,000 avec testament, demande faite soi-même (Declan).
Correctif du tour 06 relu par les trois : €700 « If you apply yourself » vu (3/3) ; « does not apply without a will » vu (2/2).

| Difficulté | Décision |
|---|---|
| Après « No » / « Yes », l'écran montre le texte sous l'outil (£526, 12 weeks), pas le résultat (3/3) | **corrigé** : `overflow-anchor: none` (global.css) ; l'ancrage du défilement de Chrome gardait à l'écran le texte sous l'outil quand la carte apparaissait au-dessus |
| Ligne « A relative left out … within » + « does not apply without a will » mal construite (2/3) | **corrigé** : sans testament (IE, BC) la ligne devient « Can a relative ask a court for a bigger share? » → « No: without a will, the law fixes the shares (only a qualified unmarried partner can still claim, within 6 months from the grant) » (IE, s. 194 du 2010 Act) |
| €700 soi-même plus cher que €350 via solicitor : doublement non expliqué (2/3) | **corrigé** : « If you apply yourself, without a solicitor (the court charges double) » (S.I. 80/2021, item 5) ; pas de comparaison avec les honoraires d'un solicitor (aucune source officielle) |
| « solicitor » pour la Colombie-Britannique (1/3) | **corrigé** : « A lawyer » pour les provinces canadiennes |
| Pas de part par enfant, « Children, all together » (2/3) ; montants « .00 » (1/3) | **non retenu** : le choix « Two or more » ne donne pas le nombre d'enfants ; format du moteur |
| « Married » et « Children » remplis d'office (1/3) | **non retenu** : valeurs d'exemple de la trame, affichées et modifiables |
| « Usual wait 13 to 15 weeks » lu comme la durée totale (2/3) | **non retenu** : délai du grant publié par le Courts Service ; une durée totale n'a pas de source officielle |
| Texte général (Angleterre, £526) sous le résultat après le choix d'un autre pays (3/3) | **non retenu** : réponse d'accueil de la trame, commune à tous les pays ; le résultat porte le pays choisi |
| « Value counted: net » après saisie d'une valeur brute (1/3) | **non retenu** ce tour : l'aide du champ le dit ; libellé de la trame |
| Coût total (autres frais, impôt) absent (1/3) | **non retenu** : hors du sujet du site (frais officiels) ; aucun chiffre sans source |
| Nature du frais BC (barème qui croît avec la valeur) non dite (1/3) | **non retenu** : expliqué sur la page BC (Probate Fee Act) |
| BC absent des raccourcis, « country or state » (1/3) | **non retenu** : raccourcis de la trame ; BC est dans la liste |
| Page exécuteur centrée sur le testament ; pas de lien « No will? » (2/3) | **non retenu** : le menu a « No will, or a dispute » ; page exécuteur gardée (validée au tour 06) |
| Sigles : « POA » du logo, « HMCTS », « SA.2 » (1/3) | **non retenu** : marque du site ; HMCTS expliqué dans le texte ; SA.2 expliqué sur la page Irlande |
