# Refonte Spotify-style — Design

## Intention

L'app actuelle (`index.html` + `app.js` + `style.css`) est une page unique :
un `<select>` de récitateur, une liste plate de 114 sourates, un mini-player
en pied de page. L'utilisateur a vu des captures d'une app (vue sur YouTube
Shorts) qui parcourt des récitateurs comme des artistes dans une app de
musique façon Spotify : grille de récitateurs en accueil, puis un écran
dédié par récitateur listant ses sourates comme une playlist. Il veut
« exactement la même chose ».

## Objectifs

- Accueil = grille de cartes récitateurs (photo + nom), remplace le `<select>`.
- Écran récitateur = bandeau (photo, nom, « 114 sourates »), actions
  (lecture aléatoire, lire tout, partager), liste des 114 sourates.
- Barre de navigation basse persistante : Accueil · Recherche · Favoris ·
  Lecture en cours.
- Mini-lecteur visible au-dessus de la nav dès qu'une lecture est active,
  tap → plein écran (reprend l'UI actuelle : progression, temps,
  précédent/suivant, ±10s, répétition).
- Conserve le thème vert/or sombre existant (déjà proche de l'esthétique
  sombre des captures) — pas de retheme en noir/vert Spotify.

## Non-objectifs / anti-objectifs

- Pas de compte utilisateur, pas de vrai réseau social.
- Pas d'icône « chat »/messages dans la nav (sens absent dans ce contexte).
- Pas de téléchargement audio hors-ligne réel pour cette itération (le
  service worker continue de cacher l'app shell, pas les mp3).
- Ne pas casser la lecture audio existante, le repeat, le media session,
  la persistance localStorage de l'état (reciter/sourate/temps/repeat).

## Contraintes

- Toujours un seul fichier HTML/CSS/JS (pas de build step, pas de
  framework) — cohérent avec l'existant.
- Compatible iOS Safari PWA (le projet cible déjà `viewport-fit=cover`,
  `apple-touch-icon`, service worker).
- Les 8 récitateurs et leurs URLs mp3cloud/mp3quran.net existants dans
  `RECITERS` (app.js) sont conservés tels quels.

## Approche retenue

Une seule approche a été discutée et retenue : restructuration complète en
deux écrans + nav basse (pas de variante "garder la page unique en
l'habillant" — écartée explicitement par l'utilisateur : « je veux
exactement la même chose que les images »).

## Décisions déléguées à l'implémenteur (mes choix, validés en conversation)

- « Favoris » : nouvelle fonctionnalité locale (sourates marquées par
  l'utilisateur, stockées dans localStorage), il n'existait rien de tel
  avant.
- « Partager » : Web Share API native (`navigator.share`), fallback copie
  du lien si indisponible.
- Photos des récitateurs : recherche de photos officielles/libres de
  droits pour chacun des 8 récitateurs déjà configurés. Si aucune photo
  correcte trouvée pour l'un d'eux, avatar calligraphique doré (initiale +
  ornement, dans le thème actuel) en secours pour celui-là uniquement.
- Les miniatures de sourate dans la liste de l'écran récitateur réutilisent
  la photo du récitateur (comme dans les captures, où chaque piste affiche
  la pochette de l'artiste/playlist).

## Ce qui reste ouvert pour le plan

- Détail des fichiers à créer/modifier et des étapes de test manuel
  (pas de suite de tests automatisés existante — projet vanilla JS sans
  framework de test).
