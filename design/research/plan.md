# Plan de recherche

> Rempli par le skill `/design-research`. Des écrans d'apps, pas des pages d'accueil.

## Concurrents directs bien faits
- **Tarteel** — app de récitation/mémorisation assistée par IA, très soignée, référence actuelle du secteur pour le soin visuel.
- **Quran.com** (app + web officielle du projet Quran Foundation) — sobre, dense, beaucoup de données (sourate/verset/traduction) bien hiérarchisées.
- **Quran Companion** — app de mémorisation, UI moderne.
- **Muslim Pro** — très populaire, UI plus chargée (utile comme contre-exemple de densité/publicité).

## Apps d'un usage voisin
- **Pocket Casts** — lecteur de podcasts, référence pour la liste d'épisodes et le lecteur plein écran.
- **Overcast** — lecteur de podcasts minimaliste (déjà en partie dans le moodboard via sa page d'accueil marketing — à remplacer par de vrais écrans d'app).
- **Libby** — prêt de livres audio, bonne gestion des "en cours" / bibliothèque.
- **Audible** — livres audio, lecteur plein écran avec gestion de chapitres longs (pertinent pour des sourates de 40+ minutes).
- **Endel / Oak** — sons génératifs / méditation guidée, référence pour le calme visuel et le lecteur minimal.
- **Calm** — contenu audio long (histoires du soir, méditations guidées), pertinent pour l'écran lecteur sur longue durée.

## Écrans du parcours et question de design de chacun
- **Accueil (grille de récitateurs)** : comment présenter une liste de personnes (visages) sans tomber dans la grille "artiste de streaming" ni dans le clinique ? Comment faire remonter "reprendre l'écoute" sans dupliquer la logique favoris ?
- **Écran récitateur (bandeau + liste de sourates)** : un bandeau photo + une liste de pistes à durée très variable (1 à 60 minutes) — comment rester scannable sans tableau austère ?
- **Lecteur plein écran** : comment montrer la progression d'une récitation de 30-60 minutes sans ressembler à un lecteur de musique pop (3 minutes) ? Faut-il un waveform, un simple trait, des repères de versets ?
- **Favoris (onglet, liste mixte tous récitateurs)** : état vide qui invite sans culpabiliser ; liste mixte lisible quand elle grossit.
- **Recherche** : recherche instantanée sur un nom de sourate (arabe + translittéré + numéro) — clavier, résultats, état vide "aucun résultat".

## Thèmes transverses
- **Mouvement et micro-interactions** : transition play/pause, changement de piste, apparition du mini-lecteur, retour haptique au moment où bascule un favori.
- **Typographie** : couplage arabe (Amiri ou équivalent) / latin, hiérarchie nom de sourate arabe vs translittéré, chiffres tabulaires pour les durées.
- **Couleur** : cf. `design/moodboard/analysis.md` — tensions déjà identifiées (noir chaud vs noir neutre vs bleu nuit).
- **Images de contenu** : vraies photos des récitateurs (déjà présentes et créditées dans `assets/reciters/`, à enregistrer dans `design/assets/`) — jamais d'initiales ou de visages dessinés en SVG.
