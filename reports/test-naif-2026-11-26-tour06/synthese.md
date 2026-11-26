# Synthèse, tour 06 (commit 5c9e5e2, factory 2026-11-26 portée) : Helen 7/7/7 · Josh 8/8/8 · Bernadette 7/7/7 — moyennes 7,3 / 7,3 / 7,3, validé

Cas tapés (téléphone neuf) : 08 Angleterre 240,000 avec testament (Helen) ; 09 page Nouvelle-Zélande 600,000 (Josh) ;
10 Irlande 300,000 sans testament (Bernadette).

| Difficulté | Décision |
|---|---|
| Irlande, outil de l'accueil : « Official fee €350 » + « You can also apply yourself », alors que la demande faite soi-même coûte €700 (3/3) | **corrigé** hors de la version testée (branche locale `correctif-tour06`, non fusionnée) : ligne « If you apply yourself, without a solicitor » et chiffre « Official fee through a solicitor » ; à faire tester avant fusion |
| « A relative left out can ask a court… 6 months » affiché sans testament (2/3) | **corrigé** dans la même branche pour l'Irlande (Succession Act 1965, s. 117 : enfant d'un testateur) et la Colombie-Britannique (WESA s. 60 : will-maker) : « does not apply without a will » ; ailleurs le recours vaut aussi sans testament (Angleterre 1975 Act, etc.) : gardé |
| Aucune ligne sur l'impôt sur les successions (1/3) | **non retenu** : autre site du portefeuille ; aucun seuil ajouté sans relecture sur HMRC |
| Délai « about 12 weeks / 3 weeks » lu comme la durée totale (2/3) | **non retenu** ce tour : la ligne du délai de réclamation est dans la carte ; une durée totale chiffrée n'a pas de source officielle |
| Valeur pré-remplie 350,000 sans devise avant le choix du pays (2/3) | **non retenu** : personnage d'exemple unique de la trame (mention d'exemple) ; la devise s'affiche dès le choix du pays |
| Pays demandé deux fois (liste + boutons rapides) (3/3) | **non retenu** : raccourcis de la trame (mini-etat `rapides`) |
| « (not always in Scotland) » dans l'aide sur les autres pays (3/3) | **non retenu** : réserve gardée par rigueur (biens joints en Écosse) |
| « net (after debts) » dans le résultat, pas dans le libellé du champ (2/3) | **non retenu** ce tour : l'aide du champ et la ligne « Value counted » le disent ; libellé à revoir avec la trame |
| Sealed copy NZ$69 et seuil NZ$40,000 seulement dans le texte (1/3) | **non retenu** : présents dans le texte de la page NZ |
| « grant » non expliqué dans le titre de la carte (1/3) | **non retenu** : expliqué dans le chapeau et le texte (mots-simples) |
| Lien « Executor? What to do, in order » qui semble exclure le cas sans testament (1/3) ; le résultat ne renvoie pas aux étapes (1/3) | **non retenu** ce tour (version validée gardée) |
| Logo « POA » non expliqué ; DSS, EPA dans les cartes de pages liées (2/3) | **non retenu** : marque du site ; sigles expliqués dans leurs pages |
| Parts « €200,000.00 » au centime, pas de part par enfant (2/3) | **non retenu** ce tour (format du moteur) |
| Texte général multi-pays après le résultat (2/3) | **non retenu** : texte de fond déjà replié (trame) |
