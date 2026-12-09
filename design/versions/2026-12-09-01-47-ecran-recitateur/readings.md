# Lectures

## Gemini · Index de voix recueilli

```json
{
  "nom": "Index de voix recueilli",
  "famille": "minimal",
  "these": "Un pratiquant qui connaît déjà Mishary Alafasy doit pouvoir reprendre Al-Kahf en un geste ou fendre l'index des 114 sourates sans bruit visuel, dans le calme d'un feuillet typographique sombre où la hiérarchie tient par l'échelle et l'alignement.",
  "ancrages": [
    {
      "reference": "Pocket Casts: Podcast Player App - App Store",
      "ce_que_j_en_prends": "Bandeau de tête compact (portrait 64px + nom + méta factuelle sur une ligne) qui laisse la liste commencer au-dessus de la ligne de flottaison, avec un seul CTA primaire de lecture/reprise."
    },
    {
      "reference": "pbs.twimg.com (App de mémorisation (capture utilisateur, non identifiée))",
      "ce_que_j_en_prends": "Découpage des 114 sourates par sections de Juz (en-têtes 12px discrets) et composition du nom latin et du nom arabe sur une même ligne de titre au-dessus de la méta factuelle (« 7 versets · Mecquoise »), tout en supprimant les anneaux dorés contraires aux règles du projet."
    },
    {
      "reference": "dribbble.com (Music player app dark mode (concept Dribbble, Samuel Allotey))",
      "ce_que_j_en_prends": "Signalement de la sourate en cours (Al-Kahf) par un filet de progression horizontal de 2px (52 % correspondant à 12:40 / 24:18) plutôt que par une carte colorée ou un badge lumineux."
    },
    {
      "reference": "pbs.twimg.com (App de récitation en arabe (capture utilisateur, non identifiée))",
      "ce_que_j_en_prends": "Mise au premier plan du statut hors ligne (« 114 sourates hors ligne ») comme attribut factuel rassurant dès l'en-tête, sans reprendre le portrait plein écran qui contredirait la sobriété et la règle des portraits circulaires."
    }
  ],
  "structure": {
    "archetype": "En-tête compact + signet de reprise + index structuré par Juz",
    "de_haut_en_bas": [
      "Barre de navigation minimale (44px, alignée à gauche) : bouton retour « Accueil » avec chevron fin (cible 44×44px) et compteur discret de statut hors ligne (« Hors ligne » avec icône de coche fine) à droite",
      "En-tête récitateur (compact, ~80px, aligné à gauche) : portrait circulaire 64px de Mishary Alafasy à gauche, nom « Mishary Alafasy » (28px) et sous-ligne factuelle « 114 sourates disponibles hors ligne » (13px muted) à droite",
      "Signet de reprise (bloc surface #17181A plein cadre sans ombre, ~112px) : label « EN COURS » (12px), nom arabe « الكهف » (Amiri 36px — seul grand mot arabe de l'écran) partageant la ligne de base avec « 18 · Al-Kahf », temps tabulaires « 12:40 / 24:18 », unique bouton primaire circulaire 44px (--color-accent #F2EEE6) à droite, et filet de progression de 2px au ras inférieur",
      "Barre de filtrage discrète (sticky au scroll, 40px) : champ de recherche rapide dans les 114 sourates (nom ou numéro) + bascule sobre « Toutes (114) / Favoris » pour atteindre une sourate en deux gestes",
      "Liste complète des 114 sourates groupée par Juz (sections « JUZ 1 » à « JUZ 30 » en 12px capitales) : chaque ligne (min 64px, séparateur 1px --color-border) affiche le numéro en largeur fixe tabulaire à gauche, le nom latin (17px) et le nom arabe en Amiri (20px) sur une même ligne de base, la sous-ligne méta (« 110 versets · Mecquoise » en 13px muted), et le bouton favori (cœur fin, cible 44×44px) à droite ; la ligne 18 Al-Kahf porte en plus un discret filet de progression de 2px",
      "Index rapide vertical ou barre d'accès par Juz ultra-discrète sur le bord droit (optionnel au toucher, sans charger la lecture) permettant de sauter d'un Juz à l'autre dans les 114 sourates"
    ],
    "point_focal": "Le signet de reprise d'Al-Kahf (« الكهف » + bouton plein lumière #F2EEE6), qui ancre l'action immédiate sans repousser la liste des 114 sourates hors de l'écran."
  },
  "palette": {
    "--color-bg": "#0E0F10 — fond principal anthracite neutre, calme et non saturé",
    "--color-surface": "#17181A — fond du signet de reprise et du champ de filtrage, profondeur par contraste sans ombre",
    "--color-surface-2": "#212225 — piste vide du filet de progression, état pressé des lignes de sourates et pilule active du filtre",
    "--color-fg": "#ECEAE6 — nom du récitateur, noms de sourates (latin et arabe), cœur favori actif et temps courant",
    "--color-muted": "#8E8C88 — numéros de sourates, sous-lignes (versets, mecquoise/médinoise), en-têtes de Juz, durée totale et icônes au repos",
    "--color-border": "#26272A — filets séparateurs 1px entre lignes de sourates et séparation de la barre sticky",
    "--color-accent": "#F2EEE6 — réservé exclusivement au bouton de reprise lecture/pause et à la portion parcourue du filet de progression",
    "--color-accent-fg": "#0E0F10 — icône play/pause à l'intérieur du bouton primaire",
    "--color-focus": "#B9C7D3 — anneau de focus clavier accessible (2px) sur tous les contrôles"
  },
  "typographie": {
    "titres": "Pile système (-apple-system, SF Pro Text) : nom du récitateur en 28px semi-bold (-0.02em, interligne 1.1) ; titres de sourates en 17px medium (-0.01em)",
    "corps": "Pile système : métadonnées de sourates (« 7 versets · Mecquoise ») et statut hors ligne en 13px regular (--color-muted, interligne 1.35)",
    "details": "Amiri 400 exclusivement pour les noms arabes de sourates (36px pour « الكهف » dans le signet de reprise, 20px dans les lignes de liste, alignés sur la ligne de base latine via dir='rtl') ; chiffres (numéros 1–114, versets, 12:40 / 24:18) en font-variant-numeric: tabular-nums ; en-têtes de Juz en 12px uppercase tracking 0.06em"
  },
  "images": "Portrait réel de Mishary Alafasy (/design/assets/photo-recitateur-mishary-alafasy.jpg) affiché en cercle pur de 64×64px sans bordure ni ombre, recadré sur le visage (object-fit: cover; object-position: 50% 22%). Aucune vignette carrée ni illustration décorative sur les lignes de sourates.",
  "mouvement": [
    "Tap sur le bouton lecture/pause du signet de reprise → morph fluide du tracé SVG triangle vers deux barres (200ms, cubic-bezier(0.34, 1.4, 0.5, 1))",
    "Tap sur le cœur favori d'une sourate → passage du contour 1.5px au plein --color-fg avec micro-impulsion scale(0.92 → 1.06 → 1) (160ms, cubic-bezier(0.2, 0.8, 0.2, 1))",
    "Tap sur une ligne de sourate → flash tactile de fond vers --color-surface-2 (120ms, ease-out) et mise à jour fluide du filet de progression et du signet en cours",
    "Scroll vers le bas dans les 114 sourates → la barre de navigation supérieure adopte un séparateur 1px --color-border et fait apparaître le nom « Mishary Alafasy » en compact (150ms, ease-out)"
  ],
  "signature": "La cohabitation sur une même ligne de base du nom latin en SF Pro et de la calligraphie coranique Amiri sur chaque ligne de l'index, reliée au signet de reprise d'Al-Kahf par le même fil de progression de 2px — zéro chrome superflu, toute la révérence passe par la typographie.",
  "risque": "Sur une largeur mobile de 390px, associer nom latin et nom arabe sur une même ligne peut créer des collisions ou des retours à la ligne disgracieux pour les noms longs (ex. « Ash-Shu'ara · الشعراء » ou « Al-Mumtahanah · الممتحنة ») ; il faudra garantir un espace minimal souple, une troncature maîtrisée ou une taille arabe calibrée (20px) pour préserver l'équilibre optique."
}
```

## Claude · Frontispice et sommaire

```json
{
  "nom": "Frontispice et sommaire",
  "famille": "editorial",
  "these": "L'écran doit donner l'impression d'ouvrir un recueil imprimé consacré à une voix. Une page de titre asymétrique présente le récitant, un pupitre de reprise en grand corps arabe suit, puis un sommaire de 114 entrées guidé par un titre courant qui indique toujours où l'on se trouve. Le recueillement passe par la mise en page, pas par la décoration.",
  "ancrages": [
    {
      "reference": "Sourate Al-Fatiha — Sourate complète, lire, écouter et étudier - Quran.com",
      "ce_que_j_en_prends": "Deux choses. D'abord la barre de repérage « 1. Al-Fatiha · Page 1 · Juz 1 / Hizb 1 », transposée en titre courant collant de 36px : « 18 — 27 · Juz 15 – 17 », recalculé au défilement. Ensuite le cartouche de sourate (nom arabe calligraphié à côté du titre latin et d'une méta d'une ligne), qui devient le pupitre de reprise d'Al-Kahf."
    },
    {
      "reference": "Linear – The system for product development",
      "ce_que_j_en_prends": "Le titre géant en deux lignes, en graisse régulière (400) et non grasse : « Mishary / Alafasy » en 36px, interlettrage -0.02em, interligne 1.1. Un seul message par zone et deux paliers de contraste seulement (fg et muted), aucun élément décoratif autour du texte."
    },
    {
      "reference": "dribbble.com (Minimal Music Player (concept Dribbble, Daniel))",
      "ce_que_j_en_prends": "Le portrait circulaire, sans cadre, dominant face à son titre, ramené à 112px et décalé à gauche pour créer l'asymétrie d'une page de titre. Le scrubber de 2px sans poignée au repos dans le pupitre (12:40 / 24:18)."
    },
    {
      "reference": "Apple Music Web Player",
      "ce_que_j_en_prends": "Aucune ombre sur les cartes : la profondeur vient seulement de surface #17181A contre bg #0E0F10. Le mini-lecteur docké discret en bas, qui ne surgit que lorsque le pupitre sort de l'écran. L'accent unique est réservé à un seul élément."
    }
  ],
  "structure": {
    "archetype": "page de titre + sommaire de livre à titre courant",
    "de_haut_en_bas": [
      "Barre de navigation, 44px : « ‹ Accueil » en 15px muted à gauche, rien au centre ni à droite. Pas de titre répété.",
      "Frontispice, environ 168px, aligné à gauche (asymétrique) : portrait circulaire de 112px collé à la marge de 20px. À sa droite, « Mishary / Alafasy » en 36px sur deux lignes, aligné sur le bas du cercle. Sous l'ensemble, une ligne muted de 13px en tabular-nums : « Koweït · Murattal · 114 sourates hors ligne · 81 h 04 ».",
      "Pupitre de reprise, plus grand bloc de l'écran, environ 232px, surface avec radius lg et 16px de marge latérale. En haut à droite, الكهف en Amiri 56px, le seul grand mot arabe de l'écran. À gauche, « Al-Kahf » en 28px avec « Sourate 18 · 110 versets · mecquoise » en 13px muted. Puis le scrubber de 2px pleine largeur et les temps tabulaires « 12:40 » et « −11:38 ». En bas à droite, bouton rond de 56px couleur accent, triangle seul, libellé accessible « Reprendre Al-Kahf ».",
      "Titre courant collant, 36px, fond bg avec filet border dessous. À gauche, « 18 — 27 » en 12px capitales, tracking wide, tabular. À droite, « Juz 15 – 17 » en muted. Il se fige en haut de l'écran dès que le pupitre est dépassé. Un tap ouvre un champ « Aller à la sourate n° ».",
      "Sommaire des 114 sourates, sans regroupement visuel en sections (la structure est portée par le titre courant), lignes de 64px séparées par un filet border. Marge gauche de 32px avec le numéro en 13px muted, tabular, aligné à droite. Puis le nom latin en 17px fg avec dessous « 110 versets · Mecquoise » en 13px muted. Puis le nom arabe en Amiri 22px, aligné à droite, RTL. Enfin un cœur en trait de 20px dans une cible de 44px. Un tap sur la ligne lance la lecture.",
      "Mini-lecteur docké de 56px au-dessus de la navigation basse, visible seulement quand le pupitre est hors champ. Il montre « Al-Kahf · 12:40 » et un bouton lecture/pause."
    ],
    "point_focal": "Le pupitre de reprise. الكهف en 56px et le seul disque clair de l'écran (le bouton Reprendre) forment un couple en diagonale (arabe en haut à droite, action en bas à droite), lisible avant même le nom du récitant."
  },
  "palette": {
    "--color-bg": "#0E0F10 — fond de page, frontispice, titre courant",
    "--color-surface": "#17181A — pupitre de reprise et mini-lecteur docké, seule matière en relief",
    "--color-surface-2": "#212225 — ligne pressée, piste vide du scrubber, champ « Aller à n° »",
    "--color-fg": "#ECEAE6 — nom du récitant, noms latins et arabes, partie écoulée du scrubber",
    "--color-muted": "#8E8C88 — numéros de marge, méta versets/type, temps, titre courant, retour",
    "--color-border": "#26272A — filets entre entrées du sommaire et sous le titre courant",
    "--color-accent": "#F2EEE6 — uniquement le bouton Reprendre (un seul élément accent dans l'écran)",
    "--color-accent-fg": "#0E0F10 — triangle et barres de pause dans le bouton accent",
    "--color-focus": "#B9C7D3 — anneau de focus clavier de 2px sur les lignes et les cœurs"
  },
  "typographie": {
    "titres": "Pile système (-apple-system, SF Pro Text) en 400, jamais en gras. Nom du récitant en 36px (--text-3xl), interligne 1.1, tracking -0.02em, sur deux lignes forcées. Nom de la sourate en cours en 28px (--text-2xl), même réglage.",
    "corps": "Système 17px (--text-md), graisse 500 pour le nom latin des entrées, interligne 1.3. Méta en 13px (--text-sm) muted, interligne 1.3. Trois niveaux tenus : 36/28 pour le titre, 17 pour l'entrée, 13 pour la méta.",
    "details": "Tous les chiffres (numéros de marge, versets, temps, compteur 114, durée totale) en tabular-nums. Titre courant en 12px (--text-xs) capitales, tracking 0.06em. Arabe en Amiri 400, à 22px dans le sommaire et à 56px pour الكهف seulement. Dans le pupitre, l'arabe et le latin partagent la ligne de base du titre ; dans le sommaire, l'arabe est aligné sur la ligne de base du nom latin."
  },
  "images": "Une seule image de contenu : /design/assets/photo-recitateur-mishary-alafasy.jpg, en cercle de 112px, object-fit cover et object-position 50% 30% pour centrer le visage. Pas de bordure, pas de filtre, pas d'ombre. Aucune vignette dans le sommaire : toutes les sourates sont de la même voix, répéter le portrait ou fabriquer des pochettes serait du bruit (c'est la logique de pochettes de Spotify, refusée).",
  "mouvement": [
    "Défilement du sommaire → le titre courant remplace sa plage (« 18 — 27 » devient « 28 — 37 ») par un glissement vertical de 6px avec fondu, 120ms, var(--ease-out). Les chiffres tabulaires ne tremblent pas.",
    "Pupitre sorti du champ → le mini-lecteur docké monte de 56px avec fondu, 200ms, var(--ease-out). Il redescend quand on remonte au pupitre, pour qu'il n'y ait jamais deux reprises visibles à la fois.",
    "Tap sur Reprendre ou sur une entrée → morph SVG du triangle vers deux barres, 200ms, var(--ease-spring) avec léger dépassement. Le numéro de marge de l'entrée en lecture passe de muted à fg.",
    "Tap sur le cœur → le trait se remplit de fg, 120ms, var(--ease-out), sans rebond ni particules."
  ],
  "signature": "Le titre courant de livre « 18 — 27 · Juz 15 – 17 », collant sous la page de titre et recalculé au défilement. Il structure les 114 entrées sans ajouter de sections, et un tap dessus permet de sauter directement à un numéro. C'est ainsi qu'un pratiquant qui pense en numéros de sourate se repère dans un mushaf.",
  "risque": "La page de titre (36px sur deux lignes et portrait de 112px) plus le pupitre de 232px repoussent la première entrée du sommaire vers 470px. Sur un écran court, on ne voit que deux ou trois sourates sans défiler, ce qui peut ralentir celui qui veut une sourate précise et non la reprise. Le titre courant peut aussi passer pour un simple label s'il n'est pas clairement tapable. Il faut aussi soigner l'alignement entre l'arabe RTL et le latin LTR sur une même ligne.",
  "_exploration": true
}
```
