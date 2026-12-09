<!-- Rempli par le skill design-research. Synthèse par écran : plusieurs façons de le résoudre, pas une réponse unique. -->

# Synthèse de recherche — par écran

28 références (22 retenues comme patron, 5 marketing/ton, 1 contre-exemple daté), 19 apps d'origine, 8 photos réelles de récitateurs déjà enregistrées (`design/assets/`). `getdesign research` : recherche suffisante.

## Accueil (grille de récitateurs)

Trois façons vues de résoudre "présenter une liste de personnes/contenus à choisir" :

1. **Recherche + reprise dominent, la grille vient après** (Quran.com `mxfd7gfzwves`, Apple Podcasts `mxfd6dfzrac1`, Audible `mxfcyywythwb`) — barre de recherche immense ou carte "Continue"/"Up Next" en pleine largeur tout en haut, la découverte/grille n'arrive qu'en dessous. C'est la seule famille qui traite vraiment "reprendre où on en était" comme la priorité n°1.
2. **Rangée d'avatars circulaires + liste, pas une grille** (Minimal Music Player `mxfa9tn3ri2y`, Muslim Pro `mxfd1vmmjzwn`) — les récitateurs/artistes défilent en rangée horizontale de cercles au-dessus d'un contenu différent (liste de sourates ou mini-lecteur docké), plutôt qu'en grille 2 colonnes figée.
3. **Grille de vignettes classique** (ce qu'on a déjà esquissé en direction A/B/C) — fonctionne mais doit éviter les 3 contre-exemples ci-dessous.

**Contre-exemples nets** : Spotify `mxfa54kby13g` (grille façon pochettes + bannières promo + CTA permanents), GrooveStream `mxfaa3v10ohj` (cadre néon, photos stylées pochette), Quran Mazid `mxfa6ejv15ih` (dégradé vert saturé, mockups inclinés, badges arrondis). Quran Companion `mxfd71pq30y0` montre aussi qu'un concurrent direct peut être fonctionnellement complet mais visuellement daté (chrome iOS skeuomorphique) — la sobriété reste un avantage, pas un détail.

**Tension à trancher** : grille 2 colonnes (notre esquisse actuelle) vs rangée horizontale d'avatars + bloc "Reprendre" dominant (patron le plus récurrent chez les références qui gèrent bien la reprise d'écoute).

## Écran récitateur (bandeau + liste de sourates)

Cinq bandeaux différents pour "photo/titre + liste de pistes à durée variable" :

1. **Bandeau compact + liste dense immédiate** (Pocket Casts `mxfd8wqamby0`) : pochette 72px + titre + méta factuelle ("79 episodes · 48h 15m") + un seul bouton plein "Play all" + un bouton secondaire, puis la liste commence tout de suite en dessous (pochette 44px + titre + date + durée + bouton rond).
2. **Bandeau riche avec sélecteur et actions multiples** (Quran.com `mxfd7xpiok2l`) : nom arabe calligraphié + titre + résumé d'une phrase + 3 boutons (Écouter/Info/Traducteur-récitateur), verset par verset avec icône lecture individuelle. Plus riche en information, pertinent si on veut un jour la lecture verset par verset.
3. **Catégories en tuiles illustrées** (Oak `mxfd1ke3lfkj`) : grille 3 colonnes de tuiles avec illustration douce + titre, regroupées sous un en-tête de catégorie — utile pour des sourates sans photo dédiée, pas pour remplacer les photos de récitateurs qui existent déjà.
4. **Liste groupée par Juz avec anneau de progression** (capture utilisateur `mxfgpzzyrsop`) : sections "PART 1 — JUZ AL-FATIHA — 2 SURAHS", chaque ligne a un anneau circulaire numéroté (progression de lecture/mémorisation), nom latin ET arabe accolés sur la même ligne de titre plutôt qu'en colonne séparée, sous-ligne factuelle, favori, chevron. Regrouper 114 sourates en sections par Juz les rend beaucoup plus digestes qu'une liste plate.
5. **Bandeau plein écran + téléchargement explicite + mini-lecteur docké** (capture utilisateur `mxfgrrj7avt1`, app en arabe) : grand portrait, nom, pays, 3 actions (favori/lecture/aléatoire), bio d'une phrase, compteur "114 sourates enregistrées" avec téléchargement groupé, liste RTL avec icône de téléchargement par ligne, mini-lecteur docké visible en permanence.

**Contre-exemple instructif** (pas juste à éviter) : Muslim Pro `mxfd1vmmjzwn` est noté "à éviter" pour sa densité générale, mais sa structure précise — rangée de récitateurs + mini-lecteur docké + liste de sourates sur le MÊME écran — est exactement notre problème business. À emprunter malgré le verdict global négatif sur l'app.

**Tensions à trancher** :
- Fusionner "choix du récitateur" et "liste des sourates" sur un seul écran (comme Muslim Pro) vs les garder séparés comme actuellement (écran récitateur dédié après l'accueil).
- Liste plate (114 lignes, existant) vs groupée par Juz (`mxfgpzzyrsop`) — le regroupement structure mieux mais ajoute une hiérarchie supplémentaire à gérer.
- Nom arabe en colonne séparée à droite (existant, `.surah-name-ar`) vs accolé au nom latin sur la même ligne (`mxfgpzzyrsop`) — plus compact mais texte RTL/LTR mélangé sur une ligne à soigner.
- Téléchargement hors ligne explicite par sourate (`mxfgrrj7avt1`) vs mise en cache automatique et invisible (déjà le cas via le service worker actuel) — une vraie fonctionnalité à part entière, pas juste une question visuelle ; à considérer pour une itération dédiée plutôt qu'à injecter dans la passe visuelle de cet écran.

## Lecteur plein écran

Quatre traitements de la progression longue durée, côté concurrents :

1. **Photo + titre + barre fine, rien d'autre** (Minimal Music Player `mxfa9tn3ri2y`) : portrait circulaire ~260px, scrubber 2px sans poignée au repos, 5 icônes simples en bas.
2. **Fond sombre + barre sous le titre, pas de carte** (Music player app dark `mxfa9zzx3m3q`) : la piste en cours se distingue uniquement par une fine barre de progression sous son titre.
3. **Cadre ornemental localisé au titre, jamais au fond** (Tarteel `mxfd1rc5gcc0`) : le seul exemple direct-concurrent de calligraphie digne — cartouche fin doré/bordeaux autour du nom de sourate uniquement, écran sinon épuré. Référence clé pour "comment faire un clin d'œil arabe sans tomber dans le kitsch".
4. **Transcription synchronisée** (Apple Podcasts `mxfd6dfzrac1`) : piste bonus — afficher le texte (verset arabe en cours) pendant la lecture, comme des paroles synchronisées.

**Hors catégorie, pour le moment signature** (cf. `concept.md` — "le lecteur qui s'éteint pour qu'on écoute") :
- **Un seul cercle de lecture au centre du noir** (Endel, `mxg9l3n...` via banque `endel-io`) : fond quasi noir, un seul bouton plein blanc ~56px, tout le reste au trait gris — "on sait immédiatement quoi toucher".
- **Un seul objet porté au centre** (Stripe Press) : le sujet (ici : le nom de la sourate + le portrait) seul au centre, ~88% de la largeur, aucune carte ni ombre autour — le vide fait la présentation.
- **Révélation lente des titres** (ECM Records) : le titre monte depuis un masque (`overflow:hidden`), `transform 1200ms cubic-bezier(0.3, 0.005, 0.02, 1)` puis `opacity 2000ms ease` — mesure exacte à reprendre pour l'entrée du nom de sourate.
- **Révélation par rideau clip-path** (Stripe Press) : `clip-path inset(50%) → inset(0)`, `380ms cubic-bezier(0.22, 1, 0.36, 1)` — pour l'apparition du cartouche arabe.
- **Calligraphie arabe monumentale sur noir pur** (portfolio Kristyan Sarkis, domaine) : un mot arabe seul, ~500px de haut, blanc sur `#020202`, aucune ornementation de fond — directement transposable au nom de la sourate en arabe pendant le moment signature.
- **Montée lente et paysage qui dérive** (Oak) : `rise-in 1000-1200ms ease` sur le texte, dérive de fond `36000ms ease-in-out` en boucle — vocabulaire pour une respiration de fond très lente, si on en garde une.
- **Fond noir neutre, texte gris clair, aucun accent** (Are.na, principe) : trois niveaux de gris suffisent à toute la hiérarchie, une seule surface claire réservée à l'action principale — confirme la discipline déjà actée dans `rules.md`.
- **Arabe et latin empilés à taille égale** (29LT, domaine) : les deux écritures sur le même axe, même couleur, aucune ne domine — alternative à la ligne de base partagée déjà utilisée au pupitre.

**Mouvement** : transition play/pause par morph de tracé SVG plutôt que crossfade (`mxfd9jetwxp0`), 180-220ms ease-out avec léger overshoot. S'y ajoute, pour le moment signature, un retrait de chrome (nav, méta, actions) en fondu ~600ms après quelques secondes d'inactivité tactile, un seul tap ramenant tout instantanément.

**Tension à trancher** : waveform/visualisation du son (aucune référence ne le fait bien pour du contenu parlé long) vs simple trait de progression (patron dominant, à garder) — le concept tranche déjà pour le trait seul, sans visualisation.

## Navigation basse → onglet Favoris

Trois approches de "liste d'éléments sauvegardés" :

1. **État vide factuel, sans culpabiliser** (Dropbox `mxfaa7oh6co3`) : titre court, une icône neutre, une phrase en 2 lignes expliquant ce qui apparaîtra.
2. **File d'attente comme liste normale avec un en-tête d'action** (Pocket Casts `mxfcyw4a89ua`, Castro `mxfd33bdagsc`) : même composant de ligne que partout ailleurs, juste un bouton "Clear"/"Select" ou des onglets Queue/Shows en en-tête — pas de design spécial pour "favoris".
3. **Favoris comme une ligne d'un écran Bibliothèque plus large** (Apple Podcasts `mxfd6dfzrac1`, écran Library avec Shows/Categories/Saved/Downloaded) — option si on fusionnait un jour Favoris dans un écran "Bibliothèque" plus large plutôt qu'un onglet dédié.

**Tension à trancher** : garder Favoris en onglet dédié (actuel) vs le réduire à une ligne dans un futur écran Bibliothèque — pas urgent, mais à noter.

## Onglet Recherche

Trois réponses à "recherche instantanée sur un petit catalogue connu" :

1. **Champ seul, résultats en direct** (notre esquisse actuelle) — fonctionne mais l'écran vide reste à soigner.
2. **Recherche jamais vide : contenu déjà proposé** (Overcast `mxfd36d4n3z0`) : barre de recherche + onglets, puis "Podcasts You May Like"/"Most Started" même avant toute saisie.
3. **Filtres à puces au lieu du texte** (Calm `mxfcz1h5gcg6`, Libby `mxfcz5pb2vrg`) : puces de catégorie (All/Sleep/Anxiety) ou de type de contenu + historique "Recent Searches" — pertinent vu que notre catalogue (114 sourates, 8 récitateurs) est assez petit pour être filtré sans texte.

**Tension à trancher** : recherche texte pure vs recherche texte + puces de filtre (par récitateur déjà écouté, par longueur de sourate) + historique — la 2ᵉ option a plus de soutien dans les références et correspond à un petit catalogue fermé.

## Thèmes transverses

**Mouvement** : un seul pattern extrait pour l'instant (morph play/pause). Manque : transition d'entrée du mini-lecteur, retour au toggle favori, changement de piste. À chercher si `/design-compare` ou l'implémentation réclame plus de détail.

**Typographie** : Amiri (`mxfdadwy2cig`) confirmé comme choix pertinent — c'est un revival de la typographie coranique classique, pas une police générique, à réserver aux noms de sourates/citations arabes.

**Couleur** : cf. tensions déjà posées lors du premier passage moodboard (noir chaud actuel vs noir neutre vs bleu nuit) — toujours ouvertes, non tranchées par cette recherche.

**Images de contenu** : 8 photos réelles de récitateurs déjà enregistrées dans `design/assets/` avec crédits Wikimedia Commons — les propositions futures doivent les utiliser, jamais dessiner des visages ou des initiales en SVG (cf. l'incident GPT lors du premier `/design-compare`).

## Suite

`/design-compare` sur l'écran le plus important — **Accueil** ou **Écran récitateur** — en citant explicitement les références ci-dessus par id pour forcer une vraie divergence structurelle entre modèles, plutôt qu'une divergence de couleur seulement.
