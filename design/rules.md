# Règles du design system

Ce fichier est lu par Claude avant tout travail d'interface. Les règles du projet passent avant les règles génériques.

## Règles du projet
_Ajoutées au fil des itérations (ex : "jamais plus d'un bouton primaire par écran", "les montants sont toujours en mono")._

- **Jamais de doré/ambre comme accent.** Trop proche du kitsch "mosquée touristique" identifié dans le moodboard — écarté explicitement lors du choix de direction du 2026-12-09 (la proposition Gemini "Console de veillée" avait un accent ambre sur bleu nuit, jugée 6/10 à cause de ça). L'accent est une lumière neutre (quasi-`fg`), jamais une teinte chaude saturée.
- **Amiri réservé aux noms de sourates/citations arabes, jamais à l'UI générale** (labels, boutons, navigation). Un seul mot arabe en grand par écran maximum (ex. le nom de la sourate en cours).
- **Aucune ombre portée décorative sur les cartes de contenu** (pupitre de reprise, lignes de liste, portraits de récitateurs). La profondeur vient uniquement du contraste `surface` vs `bg` (`shadow.none`). Les tokens `shadow.sm`/`shadow.md` restent disponibles pour des éléments réellement flottants (modales, menus), pas pour les cartes de contenu.
- **Portraits toujours circulaires**, recadrés sur le visage (`object-position` ajusté par photo, pas centré par défaut), jamais de cadre, de bordure épaisse ou de vignette carrée façon pochette d'album.
- **La reprise d'écoute ("pupitre") domine toujours par la taille**, jamais par la couleur — elle doit être le bloc le plus grand de l'écran d'accueil, avant toute grille ou liste de découverte.
- **Chiffres en `tabular-nums`** sur la police système — pas de famille mono dédiée dans ce projet (contrairement au token `font.mono` scaffold générique, qui alias désormais `font.display`).
- **Jamais une estimation présentée comme un fait.** Repéré lors de l'écran récitateur (2026-12-09) : une durée totale calculée (versets × durée moyenne) affichée comme "22 h 57" sans aucun indice que c'est une estimation. Si une donnée est calculée/approximative, le dire explicitement (ex. "≈ 22 h" ou "durée estimée"), ou ne pas l'afficher du tout plutôt que de l'habiller en fait.
- **Un état "atténué" doit toujours être plus discret que l'état de repos, jamais l'inverse.** Repéré sur l'écran Lecteur (2026-12-09) : le trait de progression partait d'une opacité de repos de 0.12, et la règle de mise en veille le faisait passer à 0.3 — une augmentation, pas une atténuation. Vérifier numériquement (pas juste visuellement) que chaque valeur "dim" est inférieure à la valeur "repos" correspondante.
- **Un seul système de repérage à la fois dans une longue liste.** Jamais deux mécanismes concurrents pour la même tâche (ex. un titre courant collant par Juz *et* une barre de recherche — choisir l'un ou l'autre selon ce qui sert le mieux le parcours, pas les deux).

## Tokens
- Aucune valeur en dur : couleurs, polices, tailles, espacements, rayons et ombres viennent de `design/tokens.json` (variables CSS de `design/build/tokens.css` ou classes Tailwind générées).
- Un besoin non couvert ? On ajoute un token dans `tokens.json`, on ne contourne pas.
- Espacements sur l'échelle `space` uniquement. Rythme vertical régulier.

## Typographie
- Une hiérarchie lisible en 3 niveaux maximum par écran (titre, sous-titre/label, corps).
- Titres serrés (`letterSpacing.tight`, `lineHeight.tight`), corps confortable (`lineHeight.normal`), 60 à 75 caractères par ligne.
- Chiffres tabulaires pour les tableaux et montants.

## Couleur
- L'accent est rare : une action principale par écran. Le reste de l'UI vit dans les neutres.
- Contraste WCAG AA minimum (4.5:1 texte, 3:1 éléments d'interface).

## Composants et états
- Chaque composant interactif a ses états : défaut, hover, focus visible, actif, désactivé, chargement, erreur.
- Chaque écran a ses états : vide, chargement, erreur, rempli, beaucoup de données.

## Anti-slop : interdit sauf demande explicite
- Dégradés violet/bleu génériques, blobs flous en fond, glassmorphism décoratif.
- Emojis comme icônes, icônes dans des carrés arrondis colorés au-dessus de chaque carte.
- Grilles de 3 cartes identiques "Feature / Feature / Feature" par réflexe.
- Tout centré, tout en `rounded-2xl`, ombres partout, bordures + ombres + fond sur le même élément.
- Copy générique : "Unlock the power of", "Seamless", "Revolutionize", "Elevate", "Supercharge", lorem ipsum.
- Textes en dégradé, badges "✨ New" partout, hero avec mockup flottant incliné par défaut.
- Inter/Roboto par défaut sans choix conscient ; plus de 2 familles de polices.
- Animations décoratives qui ne servent pas la compréhension.

## Ce qu'on vise à la place
- Un parti pris clair issu de la vision, visible dès le premier écran.
- De la vraie donnée et de la vraie copy, spécifiques au produit.
- Des détails soignés : alignements optiques, tailles d'icônes cohérentes, micro-interactions utiles.
- Asymétrie et contraste d'échelle quand ça sert la hiérarchie.
