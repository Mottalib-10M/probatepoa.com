# Rapport de construction — probatepoa.com (2026-11-25)

Idée n° 1 de `reports/niches-2026-11-25/SYNTHESE-IDEES.md` : succession, procurations, testaments, anglais, 5 pays
(Royaume-Uni, Irlande, Canada, Australie, Nouvelle-Zélande). Domaines : `reports/DOMAINES.md` (préféré probatepoa.com,
puis probatefeecheck.com, probatesums.com ; vérifiés libres, aucun achat).

## État (repris par un second agent, le premier ayant manqué de contexte)
- Dépôt git LOCAL du site (`git init`, jamais de remote). Commit de reprise 4972d3a ; tour 3 testé sur 5db25e9.
- `npm run check` : 0 (34 pages indexables ; check-sources 85 sources, 0 morte, 5 bloquées aux robots à vérifier à la main).
- Dossiers de tours renommés pour le tri naturel : `test-naif-2026-11-25-tour01`, `-tour02`, puis `-tour03`…
- Tour 1 : 5/6/6 · 7/6/6 · 5/6/6. Tour 2 : 6/7/6 · 7/6/7 · 5/5/6.

## Tour 3 (corrections testées)
- Lieu vide par défaut (« Choose the country or state »), seul champ affiché tant qu'il n'est pas choisi ; choix retenu
  de page en page (localStorage, repli sans lui) ; page d'un pays → l'outil part de ce pays, modifiable (plus de « Set by this page »).
- Mention d'exemple en clair : « put in your own details above to see your result » (test de trame adapté dans le site, commenté).
- Lien direct « Official site: … » sous le résultat (service officiel où déposer la demande, ou barème officiel).
- Menu court (3 rubriques, 14 liens), toutes les pages au pied de page ; intro de l'accueil en une phrase.

## Tour 3 → tour 4
- Tour 3 (5db25e9) : Karen 5/5/7 · Liam 7/6/7 · Maureen 5/6/7 (moyennes 5,7 / 5,7 / 7,0). Corrections dans `test-naif-2026-11-25-tour03/synthese.md`, commit 8522011, check à 0.
- Tour 4 lancé sur 8522011 (testeurs écrivent eux-mêmes `testeur-N.md`). Captures : `scratchpad/tour.sh NN` (captures.mjs + choix d'un lieu sur l'accueil).

## Reste avant la mise en ligne (étapes 4+ du §15.3, éditeur)
- SERP à refaire dans Chrome géolocalisé ; volume page par page (§2.0.2) non mesuré.
- Icône à copier dans `_trame/icones-propres/` : `public/favicon.svg` du site (non copiée, écriture dans _trame réservée).
