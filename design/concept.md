# Concept

> Rempli par `/design-concept`, après le brief et avant toute recherche visuelle. C'est ce qui sépare une interface qu'on retient d'une interface correcte : une idée, pas une liste d'écrans.

## L'idée en une phrase
Une app qui s'efface pendant qu'on écoute — tout le soin visuel sert à disparaître au bon moment, pas à se faire remarquer.

## Le territoire
Trois pistes explorées :

1. **Le pupitre du réciteur** (l'objet physique qui tient le mushaf pendant la récitation) — ce qu'il raconte : la fonction prime sur le décor, un objet fait pour qu'on regarde autre chose que lui. Donnerait : des surfaces nues, une seule chose posée à la fois, jamais d'ornement sur le support lui-même.
2. **La veillée nocturne** (écouter seul, tard, avant de dormir ou avant l'aube) — ce qu'elle raconte : le silence, une seule source de lumière, le monde qui se réduit à une voix. Donnerait : un noir qui n'est jamais froid, un unique point lumineux (le bouton de lecture), une interface qui se tait progressivement une fois la lecture lancée.
3. **Le tournage de page d'un volume relié** — ce qu'il raconte : un geste lent, physique, qui a du poids. Donnerait : des transitions qui tournent plutôt que glissent, une typographie traitée comme de la composition imprimée.

**Retenu : la veillée nocturne**, avec un peu du pupitre (la retenue fonctionnelle) en toile de fond. C'est le plus juste pour la cible — un pratiquant régulier qui écoute dans des moments précis (avant de dormir, en trajet, en travaillant), pas un visiteur qui découvre — et le seul des trois qui donne un vrai principe d'interaction (l'interface qui s'efface), pas seulement une ambiance. Le tournage de page était le plus spectaculaire mais resterait décoratif : on ne tourne pas vraiment de page, on écoute.

## Le moment signature
**Le lecteur qui s'éteint pour qu'on écoute.** Quelques secondes après avoir lancé la lecture en plein écran, sans qu'on touche plus l'écran : la navigation, les actions secondaires et les métadonnées s'effacent en fondu (environ 600 ms), jusqu'à ne laisser que le nom de la sourate en très petit en haut et un filet de progression presque invisible qui continue d'avancer. Un seul tap n'importe où ramène tout. Ce n'est pas une veille d'écran neutre : c'est le geste de fermer les yeux pour écouter, rendu dans l'interface — et ça tranche avec tout lecteur de musique, qui garde ses contrôles bien en évidence en permanence.

## La version à battre
Ce qu'un prompt « fais-moi une app d'écoute du Coran soignée » produirait : fond sombre générique avec un dégradé violet ou vert en fond, grille de cartes arrondies identiques pour les récitateurs (photo + nom + ombre portée), un accent doré ou turquoise réutilisé partout, une icône croissant de lune dans le logo, une bordure décorative façon arabesque autour des titres, une typographie sans-serif par défaut (Inter), une barre de progression épaisse avec un gros bouton play coloré, un bouton favori en forme de cœur qui "pop" avec une micro-animation de confettis, un bottom nav à 4-5 icônes génériques, et probablement un disque qui tourne ou une fausse onde sonore animée sur l'écran de lecture pour "faire app de musique". Tout ce qui ressemble à ça est à refuser.

## Qualités à chercher dans les références
- Typographie monumentale pour un titre, qui respire (beaucoup de vide autour, pas de remplissage).
- Un seul point de lumière dans une composition sombre, le reste dans les tons proches du noir.
- Calligraphie ou écriture traitée comme un objet posé, jamais comme un motif de fond.
- Défilement lent qui révèle le contenu progressivement, pas un rendu d'un bloc.
- Matière mate, papier ou encre plutôt que verre/plastique numérique — aucune transparence décorative.
- Interface qui se retire pendant une action continue (lecture, visionnage, lecture longue) plutôt que de rester présente par défaut.
- Transitions qui ont du poids et de la direction (un tournant, un dépliement) plutôt qu'un fondu ou un slide générique.
- Contraste d'échelle franc entre un élément dominant et tout le reste — pas de hiérarchie timide à trois tailles proches.
- Rythme vertical régulier, respiration généreuse entre les blocs, jamais tassé.
- Geste tactile qui a du poids : une pression qui s'enfonce, un relâchement qui rebondit légèrement, pas un clic binaire.
- Noirs toujours légèrement chauds, jamais un noir pur et froid.
- Silence visuel pendant une tâche longue : rien ne clignote ni n'attire l'œil sauf l'indicateur essentiel.

## Ce qu'on s'interdit
- Tous les clichés déjà listés dans `rules.md` (dégradé violet/vert, cartes identiques en grille, glassmorphism décoratif, emoji en icônes, doré en accent, vert mosquée, glow coloré).
- Spécifiquement pour le lecteur : disque vinyle qui tourne, fausse onde sonore/equalizer animée, barre de progression épaisse façon Spotify, bouton favori qui "pop" avec confettis ou particules, bordure arabesque décorative autour du nom de sourate.
- Toute animation qui tourne l'attention vers l'interface plutôt que vers l'écoute — le moment signature est un retrait, jamais un spectacle.
