# Rapport de construction — probatepoa.com (2026-11-25)

Idée n° 1 de `reports/niches-2026-11-25/SYNTHESE-IDEES.md` : succession, procurations, testaments, anglais, 5 pays
(Royaume-Uni, Irlande, Canada, Australie, Nouvelle-Zélande). 34 pages indexables.
Domaines : `reports/DOMAINES.md` (préféré probatepoa.com, puis probatefeecheck.com, probatesums.com ; libres, aucun achat).

## État exact (pause demandée par le coordinateur, refonte de la trame à porter ensuite)
- **Non validé.** Dernier tour testé : tour 4 (commit 8522011) : Sandra 7/7/7 · Josh 7/7/8 · Bridget 5/6/7,
  moyennes Clarté 6,3 · Facilité 6,7 · Utilité 7,3. Le senior (Clarté 5) reste le point bloquant.
- Progression : tour 1 5,7/6,0/6,0 · tour 2 6,0/6,0/6,3 · tour 3 5,7/5,7/7,0 · tour 4 6,3/6,7/7,3.
- Corrections du tour 4 faites et commitées, **non testées** (voir `test-naif-2026-11-25-tour04/synthese.md`).
  `npm run check` : à 0 sur 8522011. Sur le dernier commit : build, snippets et tous les contrôles sans navigateur à 0 ;
  les contrôles Playwright (layout, premier écran, contraste, saisie, nombres, sources) non relancés, verrou occupé par d'autres agents
  (2 essais, `lockf` 10 min) : à relancer avec `_trame/avec-verrou-playwright.sh npm run check`.
- Dépôt git LOCAL du site (`git init`, jamais de remote). Dossiers de tours renommés pour le tri naturel :
  `test-naif-2026-11-25-tour01` … `-tour04` (le prochain : `-tour05`).
- Pas de nouveau tour lancé (consigne de pause). Serveur de prévisualisation arrêté.

## 2026-11-26 : trame 2026-11-25 portée, jargon expliqué (tour 5)
- Trame portée (REPORT-SITES.md) : mini-etat (lieu vide `def: 0` + `choisir`, `rapides` England and Wales / Ireland /
  Ontario / NSW, mémoire `probatepoa-lieu` avec « Forget it »), pages de pays en `locked` (« Showing X on this page. Change »),
  mention d'exemple de la trame (dans le résultat), Sources repliées, nombres selon la langue, menu par situation
  (« Someone has died », « No will, or a family dispute », « Planning ahead », chacun avec `sub`) + choix « Your country ».
  Valeur du lieu = rang dans JURS + 1 (0 = vide) : `idx()` et `jurOf()` dans `lib/minis/_kit.ts`.
- Gardé du site : symbole de monnaie dans les champs, lien « Official site », contraste navy-700, mention d'exemple qui
  reste tant que seul le lieu est choisi (le lieu n'est pas « votre chiffre »).
- Jargon (reproche n° 1 du senior) : texte de fond replié sous le résultat (« Read the full rules, step by step (legal
  words explained in plain English) ») et `lib/mots-simples.ts` : à la première apparition de chaque terme (PA1P, PA1A,
  caveat, grant, intestacy, sealed copies, HMCTS, HMRC, codicil, affidavit, prior/legal rights, section 117…), sa définition
  en mots simples entre parenthèses ; jamais dans un titre, un tableau, ni si la page l'explique déjà. Test : tests/mots-simples.test.ts.
  « Document needed » de l'outil d'accueil : « …: the court paper that lets you deal with what they owned ».
- **Tour 5** (commit 05015c1, `npm run check` à 0) : Karen 6/6/7 · Liam 6/5/6 · Maureen 5/5/7 → 5,7 / 5,3 / 6,7 (recul).
  Cause n° 1 (3/3) : le bouton « Back to England and Wales » de la trame (un appui sur un raccourci retenu comme choix).
  Corrigé dans 48f1c7a (voir `test-naif-2026-11-26-tour05/synthese.md`) ; build, vitest (93) et contrôles sans navigateur à 0 sur 48f1c7a.
- **Tour 6 : NON FAIT** (2026-11-26, 06:35). Le verrou Playwright a été refusé à 7 essais par `_trame/avec-verrou-playwright.sh` (attente plafonnée à 10 min, 19 agents en file avec des attentes de 4 à 12 h, qui passent toujours avant).
  `npm run check` (navigateur) n'a donc pas été relancé sur 48f1c7a. À reprendre : `_trame/avec-verrou-playwright.sh bash reports/tour06-lancer.sh` (check, puis captures dans `test-naif-2026-11-26-tour06`), puis decoupe.py, 3 testeurs neufs, synthèse et check-test-naif.
- Contrôles sans navigateur : à 0. `avec-verrou-playwright.sh` a échoué une fois en code 75 (file d'attente de ~15 agents
  sur le verrou, plafond 10 min) : relancé sous le même verrou avec `lockf -t 3600`.

## 2026-11-26 (après-midi) : arrêt demandé par l'éditeur, tour 6 NON fait
- Arrêt du coordinateur : la factory va être corrigée à la source (résultat d'exemple, libellés « au-dessus », pages longues,
  captures du menu) ; tours actuels faussés. Aucun tour lancé ni fini, aucun testeur passé, serveur 4397 arrêté.
- Commits : 6a0972e, 57b2351, 12a8214 (dernier, non vérifié en navigateur).
- Page de pays = toujours son pays : vérifié. Code : `reprendre()` dans `lib/mini-etat.ts` (aucun choix retenu sur un champ
  donné par la page). Test vitest `tests/page-pays-son-pays.test.ts` (Angleterre retenue puis page NZ, et chaque page de pays).
  Test navigateur `reports/test-main-nz.mjs` (appelé par `tour06-lancer.sh`) : raccourci England and Wales sur l'accueil, puis
  `/en/probate-new-zealand/` → « Showing New Zealand », NZ$275, aucun « England » : **OK** (deux fois, sous le verrou).
- « Is there a valid will? » : vide par défaut, Yes / No / Not sure (boutons dans le résultat) ; Not sure → « grant if a valid
  will turns up, otherwise letters of administration » et héritiers « If there is no will, … ». Page exécuteur : garde Yes (valeur de la page).
- Raccourcis : Nouvelle-Zélande ajoutée (5). FAQ de l'accueil « Is probate a percentage » sans Ontario ni BC.
- `npm run check` sous verrou : 1er passage (6a0972e) KO premier écran `/en/letters-of-administration/` (489 px > 461,
  chapeau du tour 5) → raccourci ; 2e passage (57b2351) KO contraste : les définitions de `mots-simples` en navy-700 sur le
  bandeau sombre (9 pages, régression de 48f1c7a) → couleur héritée ; chapeau refait avec le terme-clé (check-motcle).
  Sur 12a8214 : build, vitest (120), contrôles sans navigateur à 0 ; contrôles navigateur (premier écran, contraste, saisie) non relancés.
- À reprendre quand la factory sera corrigée : `_trame/avec-verrou-playwright.sh bash reports/tour06-lancer.sh`, puis decoupe,
  3 testeurs neufs, synthèse, check-test-naif `--moyenne-min=7`. Capture de l'accueil : deux appuis (lieu puis « valid will? »).
- Reste signalé par les testeurs du tour 5, non traité : « CA$5,550 in Ontario » dans la page exécuteur.

## Déjà en place (tours 3 et 4)
- Lieu vide par défaut (« Choose the country or state »), seul champ visible tant qu'il n'est pas choisi ; choix retenu
  de page en page (localStorage, repli sans lui) ; page d'un pays → l'outil part de ce pays, modifiable.
- Mention d'exemple sous le choix du lieu, au-dessus des autres champs : « … — type your own details below to see your result »
  (tests de trame copiés adaptés dans le site, commentés). Symbole de la monnaie du lieu dans les champs de montant.
- Lien direct « Official site: … → » sous chaque résultat de frais (5 sources ajoutées : scApply, onApply, bcApply, abApply, vicApply).
- Menu court (3 rubriques, 14 liens), toutes les pages au pied de page ; intro de l'accueil en une phrase ; raccourcis pays
  sous l'outil ; encart « Husband, wife or partner died? » (biens communs, réserve écossaise) ; tableaux et sections par pays repliés.
- Libellé unique « Value of what they owned » ; ligne « Value counted » (Angleterre : net, assessed value, NCPFO 2004 —
  à reporter dans `audit/AUDIT-PARAMETRES.md`) ; NSW : avis de 14 jours et délai total ; Irlande/Irlande du Nord : coût via solicitor.

## Ce que les testeurs reprochent encore (tour 4)
- Jargon et sigles dans le texte de fond (PA1P, caveat, sealed copies, grant, intestacy) : le senior décroche.
- Accueil encore long sous l'outil ; la refonte de trame (texte de fond et sources repliés sous le résultat) y répond.
- Nom « Probate POA » (POA non expliqué) ; inheritance tax absente (non retenu : autre site du portefeuille) ;
  vérificateur de testament peu visible ; étapes de l'exécuteur sans le « comment ».

## Reste avant la mise en ligne
- Porter la refonte de trame, puis tour 5 de trois nouveaux testeurs jusqu'à `check-test-naif.py --moyenne-min=7` à 0.
- SERP à refaire dans Chrome géolocalisé ; volume page par page (§2.0.2) non mesuré.
- Icône à copier dans `_trame/icones-propres/` : `public/favicon.svg` du site (non copiée).
- Script de captures du tour : `captures.mjs` avec chemins explicites (le sitemap pointe vers probatepoa.com, pas en ligne :
  sans chemins, seuls l'accueil et --aussi sont capturés) + un passage « lieu choisi » (Playwright, sous verrou).

## Défaut de trame noté (pour l'éditeur)
- `check-test-naif.py` trie naturellement : « test-naif-2026-11-25b » passe après « …-25-tour03 » (« -t » < « b ») ;
  d'où le renommage des anciens dossiers en tour01/tour02.
- `captures.mjs` sans chemin lit le sitemap sur le domaine de production : en local, aucun page du sitemap n'est prise.

## 2026-11-26 (soir) : factory 2026-11-26 portée (BRIEF-PORTAGE-26), tour 06
- Fusion trois voies (base banc-A c78775f) : copiés libelles-trame, MiniSimAutonome, MentionExemple, Clamp, Sources,
  LegalIdentity, Fond (nouveau), tests 11-25, 11-26 (nouveau), testeurs-naifs, check-trame, check-simulateurs,
  check-cookies, gen-flag-icon, check-layout ; fusionnés à la main : mini-etat (`depart` de la trame : la page d'un pays
  garde son pays ; test page-pays-son-pays passé de `reprendre` à `depart`), MiniSim (verdict, boutons ≤ 5 options,
  repli en bouton ; PAS de bouton « Show your choice » sur une page de pays, choix du site au tour 5 ; navy-700 pour le
  contraste), kit (rappel + mention posée par Shell, carte vide sans résultat), NumberField (placeholder + groupe),
  PageLayout (sources en <details> de la trame, dates du site gardées), BaseLayout (charte bleue du site,
  `data-nav-liens text-white`, liens directs sans couleur en dur), test 11-14 (signe selon la locale).
- params-2026.json `exemple` (350,000) lu par estate, intestacy, probate-fee (`EX_VALUE` de minis/_kit.ts).
- check-simulateurs (5 doublons) : pa1p → lien vers grant-of-probate ; power-of-attorney → applying-for-power-of-attorney
  ?docs=2 ; probate-court → /en/probate/ ; role-of-executor → accueil ?will=1 (PageDef `lienOutil`, ContentPage) ;
  probate-australia passe à l'outil « estate » (frais, délai, héritiers). mini-etat lit la valeur du lien dans l'adresse
  (jamais un champ que la page donne). Pages à lien : date en haut (check-trame). Aucune citation de loi dans les résultats.
- will-check : verdict tu pendant l'exemple (`verdict: true`, plus de « Change the answers above »).
- Menu : « No will, or a dispute » (en-tête). package.json : check:statique / check:navigateur, preview --host.
- Reproche du tour 5 traité : page exécuteur, Ontario sur 350,000 (CA$4,500 : 15 $ par 1 000 $ au-delà de 50 000 $,
  Estate Administration Tax Act) au lieu de 420,000 (CA$5,550).
- Commit 06bed75. 1er passage de check-puis-captures : check:statique 0, check-premier-ecran KO sur les 4 pages à lien
  (« résultat introuvable ») → la carte du lien porte `data-resultat` (5c9e5e2) ; 2e passage (navigateur + captures,
  sous le verrou, statique déjà à 0) : rc 0, 0 erreur JS.
- **Tour 06 (commit 5c9e5e2) : Helen 7/7/7 · Josh 8/8/8 · Bernadette 7/7/7 → 7,3 / 7,3 / 7,3. check-test-naif : 0 défaut
  → VALIDÉ.** Avant / après : tour 05 5,7 / 5,3 / 6,7 → tour 06 7,3 / 7,3 / 7,3.
- Correctif juridique APRÈS validation, sur la branche locale `correctif-tour06` (non fusionnée, non testée) : outil de
  l'accueil, Irlande et Irlande du Nord : frais d'une demande faite soi-même affiché (€700 contre €350 via solicitor) ;
  recours « A relative left out… » : « does not apply without a will » pour l'Irlande (s. 117 Succession Act 1965) et la
  Colombie-Britannique (WESA s. 60). Le fusionner demande un tour de trois nouveaux testeurs (check-test-naif, point 5).
- Défauts de factory vus : captures.mjs, l'écran « -1 » d'un cas tapé part défilé (FAQ) ; check-premier-ecran prend la
  case du repli (`input.clamp-toggle`) pour un simulateur sur une page sans outil et exige alors `data-resultat` ;
  check-trame demande une date en haut à une page dont l'outil est remplacé par un lien (règle §9.3 de check-simulateurs).
