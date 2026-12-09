## Propositions

> **Avertissement sur les captures.** Les deux rendus sont décalés d'environ 60 à 75 px vers la droite et rognés du même côté. On le voit au bouton lecture coupé, aux cœurs invisibles, à « Hor… », « Favo… », « 2 SOURA… » chez Gemini et à « 22 h 57 », الكهف, « −11… », « Favori… » chez Claude. Le défaut touche les deux propositions de la même façon, donc il vient très probablement du rendu et non des maquettes. Pour la colonne de droite (cœurs, boutons lecture), je juge sur le code.

### Gemini : « Index de voix recueilli »

**Lecture.** Un en-tête compact à la Pocket Casts, un signet de reprise réduit, une recherche collante et un index des 114 sourates groupé par Juz.

**Ce qu'elle fait mieux.** Elle va le plus vite à une sourate précise.
- La liste commence vers 340 px et on voit 5 lignes à l'ouverture.
- Le champ « Sourate ou n° » est visible et accepte nom ou numéro. Il est collant sous la barre haute.
- La bascule « Toutes / Favoris 4 » sert directement le parcours 2.
- Le nom arabe est accolé au latin sur la même ligne de base (« Al-Fatihah الفاتحة »). C'est la recommandation de la référence « app de mémorisation » et cela libère la colonne de droite.
- C'est la seule à traiter les états vides : favoris vides et recherche sans résultat, avec une copie factuelle façon Dropbox.

**Défauts.**
- **Le signet ne domine pas.** Le bloc fait environ 115 px, soit à peine deux lignes de liste.
  - الكهف passe à 36 px par un écart déclaré, alors que la direction fixe 56 px comme « le seul mot composé en grand dans l'app ».
  - Le bouton fait 44 px. Le « pupitre ~248px qui domine par la taille » de la direction devient un simple bandeau.
- **L'accent sert trois fois.** `--color-accent` colore le bouton, le filet du signet (`.resume-progress-fill`) et le filet de la ligne 18 (`.surah-row-progress-fill`). La règle dit « une seule action par écran » ; les filets devraient être en `fg`.
- **Le regroupement par Juz est faux et coûteux en haut de liste.**
  - Les sourates sont rangées par Juz de départ, donc JUZ 2 et JUZ 5 n'existent pas, alors qu'Al-Baqarah couvre les Juz 1 à 3.
  - Les quatre premiers en-têtes (« JUZ 3 · 1 SOURATE », « JUZ 4 · 1 SOURATE »…) coûtent une ligne de titre par sourate. La structure n'aide que vers la fin, au Juz 30.
- **Le rail de Juz est inégal.** Les graduations 1 / 11 / 15 / 21 / 26 / 30 ne sont pas régulières. Le rail de 22 px fixé à droite se superpose à la zone des cœurs, ce qui explique les 22 px de marge droite des lignes en compensation.
- **L'information hors ligne est dite deux fois :** « ✓ Hors ligne » dans la barre haute et « 114 sourates disponibles hors ligne » sous le nom.
- **Beaucoup de valeurs en dur**, contre la règle des tokens : `22px`, `28px`, `10px`, `5px`, `33px/34px`, `68px`, `6px`, `scroll-margin-top: 112px`.
- **L'impulsion du favori** (scale 0.92 → 1.06) introduit un rebond que la direction réserve au morph lecture/pause.
- **Il manque la navigation basse et un mini-lecteur.** Une fois le signet sorti du champ, la reprise disparaît.

**Note : 6/10.** La meilleure ergonomie de liste, mais elle trahit le pupitre et la discipline de l'accent.

### Claude : « Frontispice et sommaire »

**Lecture.** Une page de titre asymétrique, un grand pupitre, puis un sommaire de livre repéré par un titre courant collant (« 1 — 3 · Juz 1 — 4 »).

**Ce qu'elle fait mieux.** Elle est la plus fidèle à la direction et aux règles.
- **Le pupitre domine.** Il fait environ 232 px, avec Al-Kahf en 28 px, الكهف en Amiri 56 px (token `arabic-display`) et un bouton de 56 px.
- **L'accent est utilisé une seule fois.** Le scrubber et la barre de la ligne en cours sont en `fg`, et le bouton du mini-lecteur aussi.
- **Les tokens sont respectés.** Toutes les dimensions sont dérivées de l'échelle `space` par `calc()`, sans aucune valeur libre.
- **Le mini-lecteur est bien pensé.** Il n'apparaît que lorsque le pupitre est sorti par le haut, si bien qu'on ne voit jamais deux reprises à la fois.
- **Le scrubber est utilisable.** Il est cliquable, piloté au clavier et sans poignée au repos.
- **La copie est la plus spécifique :**
  - « Mis en pause hier à 22:47 » reprend le signet temporel de la fusion ;
  - « Sourate 18 · 110 versets · mecquoise » ;
  - « −11:38 » ;
  - le colophon « 114 sourates, 6 236 versets ».
- **Les détails sont soignés.** Les filets démarrent après la colonne des numéros, les numéros sont alignés à droite en tabulaires, et le cœur se remplit sans rebond.

**Défauts.**
- **La liste arrive trop bas.** Le frontispice (portrait de 112 px et nom de 36 px sur deux lignes) puis le pupitre poussent la première ligne vers 590 px. Il ne reste que 3,5 lignes visibles au-dessus de la barre de navigation. C'est exactement le risque que la proposition avoue elle-même, et il contredit le patron Pocket Casts, celui de la liste dense qui suit immédiatement.
- **Trop de niveaux de taille en haut d'écran.** Le haut empile 36 px (nom), 28 px (sourate) et 56 px (arabe). Les règles visent 3 niveaux, et la note Raycast parle de 2 tailles de titre au maximum. Le nom du récitant concurrence le pupitre.
- **La recherche est cachée et ne prend que des numéros.** Le champ « Aller à la sourate n° » est derrière un tap sur le titre courant, avec le mot « N° » à droite comme seul indice. Il ne permet pas de taper « Mulk » ou « Ya-Sin ». Lancer une sourate lointaine demande alors 3 gestes ou plus.
- **Il n'y a pas de filtre Favoris dans la liste,** seulement des puces dans le panneau « Aller à ».
- **La durée totale est présentée comme un fait alors qu'elle est estimée.** « 22 h 57 » est calculé avec versets × 13,25 s, l'estimation étant signalée dans le code. En plus, « 22 h 57 » à côté de « hier à 22:47 » se lit comme une heure.
- **La casse est incohérente :** « mecquoise » dans le pupitre, « Mecquoise » dans les lignes.
- **Les sections de Juz suggérées par le moodboard sont abandonnées.** Le choix est assumé, mais le titre courant porte seul toute la structure.

**Note : 7,5/10.** C'est la plus juste sur la direction, mais elle sacrifie l'accès à la liste.

## Axe par axe

| Axe | Plus forte | Pourquoi |
|---|---|---|
| Structure | **Gemini**, de peu | La liste est visible à 340 px au lieu de 590 px, et la recherche nom/numéro est exposée. Cela sert mieux « lancer une sourate précise ». Il faut toutefois reprendre son pupitre sous-dimensionné et son regroupement par Juz. |
| Palette | **Claude** | Les tokens sont identiques ; la différence est dans l'usage. L'accent n'est que sur le bouton Reprendre, la progression est en `fg`. Gemini met l'accent sur 3 éléments. |
| Typographie | **Claude** | Il respecte le 56 px de الكهف et une graisse 400 façon Linear, avec les tokens `xl`/`md`/`sm` sans écart. Il faut toutefois réduire le nom de 36 px. Gemini casse la signature en passant à 36 px. |
| Images | **Claude** | Portrait de 112 px recadré au visage, et rappel à 32 px dans le mini-lecteur. Gemini se limite à 64 px, ce qui est correct mais effacé. |
| Mouvement | **Claude** | Le cœur se remplit sans rebond, le mini-lecteur monte en 200 ms, le titre courant défile en 120 ms et le morph utilise `ease-spring` seulement sur lecture/pause. Gemini ajoute un rebond sur le favori. |
| Copy | **Claude** | « Mis en pause hier à 22:47 », « −11:38 », « Sourate 18 · 110 versets ». Il faut retirer « 22 h 57 », qui est estimé. Gemini est correct mais redondant sur « hors ligne ». |

## Sont-elles vraiment différentes ?

Elles se ressemblent sur trois points :
- **Le squelette :** retour, identité, bloc de reprise, liste avec cœur à droite.
- **La palette :** imposée par les tokens, donc identique au pixel près pour le fond, la surface et le texte.
- **La police :** pile système et Amiri.

Elles divergent vraiment sur trois autres :
1. **Le poids relatif du haut d'écran.** Gemini fait un bandeau compact où la liste prime. Claude fait un frontispice et un pupitre où la reprise prime.
2. **La façon de se repérer dans les 114 sourates.** Gemini combine sections de Juz, recherche visible et rail. Claude utilise un titre courant et un saut par numéro caché.
3. **La place de l'arabe.** Gemini l'accole au latin. Claude le met dans une colonne alignée à droite.

Ce sont deux arbitrages réels sur la même tension (reprendre ou trouver), pas deux habillages d'une même maquette.

## Combinaisons

**Celles qui tiennent :**

1. **Haut de Claude compacté, pupitre de Claude, barre de filtre de Gemini.**
   - Ramener le portrait à 72–80 px et le nom à 28 px sur une ligne.
   - Garder le pupitre de Claude tel quel (56 px, accent unique, statut « Mis en pause hier à 22:47 »).
   - Remplacer son titre courant par la barre collante de Gemini (« Sourate ou n° » + « Toutes / Favoris »).
   - La liste remonte vers 450 px, le pupitre domine toujours, et la recherche par nom existe.
   - C'est la combinaison que je recommande.

2. **Claude intégral, avec le champ de Gemini dans le titre courant.**
   - Garder le titre courant « 18 — 27 · Juz 15 – 17 » comme signature.
   - Rendre la partie droite explicitement tapable, avec une loupe au lieu de « N° ».
   - Ouvrir un champ qui accepte nom ou numéro, plus la bascule Favoris.
   - On conserve l'identité éditoriale, mais la liste reste basse au premier écran.

3. **Liste de Gemini (arabe accolé), lignes et discipline de tokens de Claude, mini-lecteur de Claude.**
   - Garder les lignes de Gemini avec l'arabe accolé, sans les sections de Juz.
   - Appliquer le soin de Claude : filets décalés, numéros alignés à droite, progression en `fg`.
   - Ajouter le mini-lecteur de Claude pour que la reprise survive au défilement.

**Celles qui ne tiennent pas :**

- **Titre courant de Claude + sections de Juz de Gemini.** Cela fait deux systèmes de repérage pour la même information, et une hiérarchie supplémentaire au-delà des 3 niveaux. Les en-têtes « JUZ 3 · 1 SOURATE » contredisent en plus la plage affichée en haut.
- **Frontispice de Claude à taille réelle + pupitre de Claude + barre de filtre de Gemini.** Chaque morceau est bon, mais la première sourate tomberait vers 650 px, sous la ligne de flottaison sur la plupart des téléphones.
- **Rail de Juz de Gemini + lignes de Claude.** Le rail de 22 px fixé à droite se superpose aux cœurs de 44 px, puisque Claude ne réserve que 8 px à droite. Il faudrait sacrifier la colonne arabe ou les favoris.
- **Signet de Gemini (36 px, accent sur les filets) dans la mise en page de Claude.** On perd à la fois la domination par la taille et l'accent unique, c'est-à-dire les deux points où Claude est en avance.
