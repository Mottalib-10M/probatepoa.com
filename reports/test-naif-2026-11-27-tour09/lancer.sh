#!/bin/bash
# Tour 09 : contrôles navigateur + captures sous un seul passage du verrou.
S=$HOME/Documents/GitHub/a-publier/Mottalib-10M/probatepoa.com
bash $HOME/Documents/GitHub/_trame/test-naif/check-puis-captures.sh --sans-statique $S auto $S/reports/test-naif-2026-11-27-tour09/captures \
  '/' '/en/role-of-executor/' '/en/how-to-make-a-will/' \
  --neuf '/en/|choisir=#home-estate-jur=4|taper=#home-estate-value=420000|cliquer=[data-boutons]:has-text("valid will") [data-choix="2"]|cliquer=[data-boutons]:has-text("Married") [data-choix="1"]|taper=#home-estate-children=3' \
  --neuf '/en/|choisir=#home-estate-jur=7|taper=#home-estate-value=500000|cliquer=[data-boutons]:has-text("valid will") [data-choix="2"]|cliquer=[data-boutons]:has-text("Married") [data-choix="0"]|taper=#home-estate-children=2' \
  --neuf '/en/|choisir=#home-estate-jur=5|taper=#home-estate-value=300000|cliquer=[data-boutons]:has-text("valid will") [data-choix="1"]' \
  --langue=en-GB --site=probatepoa
