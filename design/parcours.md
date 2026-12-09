# Parcours utilisateurs

> Un parcours = un objectif utilisateur, ses étapes, et l'écran de chaque étape.

## Parcours 1 : Choisir un récitateur et lancer une sourate
- Objectif : écouter une récitation précise le plus vite possible.
- Étapes :
  1. Accueil (`screen-home`) : grille de récitateurs, choix visuel rapide.
  2. Écran récitateur (`screen-reciter`) : bandeau photo/nom, liste des sourates.
  3. Lecteur (`player`) : lecture lancée, contrôles (play/pause, ±10s, précédent/suivant, répétition).
- Moment clé : le temps entre l'ouverture de l'app et le premier son — doit être quasi immédiat, sans écran intermédiaire inutile.

## Parcours 2 : Reprendre l'écoute via les favoris _(secondaire — fonctionnalité déjà existante, priorité non confirmée explicitement)_
- Objectif : retrouver en un geste une sourate déjà marquée en favori.
- Étapes :
  1. Navigation basse → onglet Favoris (`screen-favoris`).
  2. Liste des sourates favorites, ou état vide si aucune.
  3. Reprise de la lecture.
- Moment clé : l'état vide ne doit pas décourager — il doit inviter à ajouter un premier favori.

## Parcours 3 : Rechercher une sourate précise _(secondaire — fonctionnalité déjà existante, priorité non confirmée explicitement)_
- Objectif : retrouver une sourate par nom ou numéro, sans passer par un récitateur.
- Étapes :
  1. Onglet Recherche (`screen-search`).
  2. Saisie, résultats filtrés en direct.
  3. Lancement de la lecture depuis le résultat.
- Moment clé : la recherche doit répondre sans latence perceptible.
