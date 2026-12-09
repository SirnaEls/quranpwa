Les trois captures sont rognées à droite : le bouton lecture, la fin des noms et le 3ᵉ onglet sont coupés. Gemini et Claude centrent un conteneur de 390px dans une fenêtre plus large, et GPT occupe toute la largeur. Ce rognage n'est pas compté comme un défaut. Seul ce que le code confirme est jugé.

## Propositions

### Gemini : « Console de veillée »
**Lecture :** fusionner sur un seul écran le choix du récitateur et la liste des sourates (le patron Muslim Pro), sur fond bleu nuit avec un accent ambre.

**Ce qu'elle fait mieux que les autres :**
- C'est la seule qui tranche la tension notée dans la synthèse : « fusionner choix du récitateur et liste des sourates ». On lance une sourate en 2 gestes (tap sur un portrait, puis tap sur une sourate) sans changer d'écran.
- La grille 4×2 en portraits de 56px montre les 8 visages sans défilement. C'est le meilleur « choix visuel rapide » du parcours 1.
- Les noms courts (« Alafasy », « As-Sudais ») règlent proprement le problème de largeur.
- Les portraits inactifs sont atténués (`opacity: 0.78`, `saturate(0.85)`), ce qui donne un vrai état sélectionné.
- « Hors ligne prêt » est la seule copy qui rend visible la promesse hors ligne.

**Défauts :**
- **Palette.** L'accent `#D8B06A` (ambre ou laiton) sur un bleu nuit `#0B0E14` est la teinte la plus proche de la « dorure » interdite par le brief. Le « mat » ne suffit pas à la sortir du registre doré-mosquée.
- **Règle « accent rare ».** L'accent apparaît à 6 endroits : bouton Play, anneau du portrait actif, filet du bandeau, filet de la ligne Al-Kahf, médaillon « 18 » et indicateur de la navigation. S'y ajoute un vert `#5FA884` sur le point hors ligne, soit une deuxième teinte.
- **Hiérarchie.** Le bandeau Reprendre fait environ 76px, moins que le bloc récitateurs. Les références Audible et Apple Podcasts disent que la reprise domine par la taille, et ce n'est pas le cas ici.
- **Recherche.** Aucune entrée de recherche sur l'accueil, alors que la référence Quran.com la fait dominer avec la reprise.
- **Densité.** Bandeau, grille de 8 et liste de sourates font trois blocs d'information. On s'approche de la densité Muslim Pro que la fiche de référence demande justement d'éviter, et on s'éloigne de la « densité faible » de la vision.
- **Données incohérentes.** L'en-tête annonce « 114 sourates » mais la liste en contient 10, choisies arbitrairement.
- **Redondance.** Al-Kahf apparaît deux fois au-dessus de la ligne de flottaison (bandeau et ligne 18 avec son filet).
- **Titre.** L'écran s'appelle « Écoute » alors que l'onglet actif dit « Accueil ».

**Note : 6/10.** La structure est la plus audacieuse et la plus utile, mais la palette contredit le brief.

### Claude : « Pupitre et index des voix »
**Lecture :** la reprise est un lecteur réduit qui occupe le haut, puis les voix forment un index vertical d'une colonne.

**Ce qu'elle fait mieux que les autres :**
- **Palette.** C'est la seule qui règle complètement le « ni Spotify ni doré ». L'accent `#F2EEE6` est une lumière, pas une teinte, et il n'est utilisé qu'une fois (bouton lecture de 64px). Le fond `#0E0F10` est neutre et la progression est en `fg`, pas en accent.
- **Hiérarchie par la taille.** Le pupitre fait environ 248px, comme le recommande la référence Audible.
- **Une vraie signature typographique.** « Al-Kahf » en 28px et الكهف en Amiri 56px partagent la même ligne de base. Un repli empilé est prévu si les deux noms se chevauchent.
- **Reprise en 1 geste depuis l'accueil.** Avec le −10 s et le scrubber manipulable, c'est un mini-lecteur complet.
- **Copy la plus spécifique.** « Sourate 18 · 110 versets », « Dernière : Al-Mulk », « Al-Kahf · en cours », « −11:38 ».

**Défauts :**
- **Parcours 1.** Le brief demande une « grille, choix visuel rapide ». L'index d'une colonne, avec des portraits de 44px et des lignes de 64px, ressemble à un carnet de contacts, comme Claude le reconnaît lui-même.
- **Le 8ᵉ récitateur est caché.** Yasser Al-Dossari passe sous la navigation dans la capture : il faut faire défiler pour voir les 8.
- **Recherche.** Aucune entrée sur l'accueil, contrairement à la référence Quran.com.
- **Pas de titre d'écran visible.** Le `h1` est en `sr-only` et l'écran commence par un label de 12px.
- **Copy répétitive.** « 114 sourates » est répété 5 fois dans les sous-lignes : c'est du bruit.
- **Niveaux typographiques.** Avec Amiri 56, titre 28, noms 17, méta 13 et labels 12, on dépasse les « 3 niveaux » de la règle. L'arabe à 56px frôle aussi le « titre de sourate en très gros » du contre-exemple Quran Mazid, mais il reste sauvé par le fond neutre.

**Note : 8/10.** C'est la proposition la plus fidèle à la direction artistique. Sa faiblesse est le choix du récitateur.

### GPT : « Le signet d'écoute »
**Lecture :** une carte de reprise, puis une entrée de recherche, puis un répertoire en 2 colonnes. C'est la lecture la plus littérale des références de l'accueil.

**Ce qu'elle fait mieux que les autres :**
- C'est la seule qui respecte les deux consignes de référence à la fois : **Reprendre puis Recherche** dominent avant les récitateurs (Quran.com et Apple Podcasts).
- Les 8 voix sont visibles avec leur nom complet, sans ellipse.
- **Le signet** « 12:40 » est posé sous le trait, à 52 %, avec un repère vertical. C'est une idée juste pour de l'audio parlé long.
- Le cadrage est réglé portrait par portrait (`--crop`).
- C'est le prototype le plus fonctionnel : audio réel, `localStorage`, `mediaSession`, état d'erreur hors ligne.

**Défauts :**
- **Bug probable sur iOS.** Le morph play/pause passe par la propriété CSS `d: path()`, que Safari ne semble pas animer (à vérifier). Sur une PWA iPhone, l'icône risque donc de rester un triangle pendant la lecture, alors que Gemini et Claude animent en JavaScript.
- **Hiérarchie affaiblie.** Le texte secondaire `#B0B4B5` est trop proche du texte principal `#F1F0EB`. La part restante du trait utilise `--color-border` `#777D80`, un gris lourd.
- **Noms mal coupés.** En colonnes de 171px, on lit « Mahmoud Khalil Al- / Husary » : la coupure tombe sur le trait d'union.
- **Décor superflu.** Une icône signet sur « Reprendre » et des écouteurs en haut à droite sont de petites icônes décoratives.
- **Repère inutile.** « 00:00 » à gauche du trait n'apporte rien.
- **Pas de parti pris visuel fort.** C'est propre et conforme, mais générique : c'est la proposition qu'on oublierait le plus vite.
- **Recherche en double** avec l'onglet de la navigation, ce que Gemini a justement évité.

**Note : 7/10.** C'est la plus juste sur l'ordre des blocs et la plus aboutie techniquement, mais la plus pauvre en identité.

## Axe par axe

| Axe | Plus forte | Pourquoi |
|---|---|---|
| Structure | **GPT** (ex aequo d'audace : Gemini) | GPT est la seule à suivre « Reprendre puis Recherche, puis la grille » avec les 8 voix visibles. Gemini est plus inventive (fusion) mais trop dense et sa reprise est sous-dimensionnée. |
| Palette | **Claude** | Accent sans teinte utilisé une seule fois, fond neutre. Gemini fait de l'ambre sur bleu nuit, ce qui frôle la dorure. GPT a une palette correcte mais un texte secondaire trop clair. |
| Typographie | **Claude** | La double ligne de base Al-Kahf / الكهف est la seule vraie signature. Amiri y est réservé à un seul mot, comme le recommande la référence. |
| Images | **Gemini** | Grille 4×2 en 56px, les 8 visages d'un coup d'œil, un état actif lisible grâce à l'atténuation des autres. GPT suit de près grâce au recadrage portrait par portrait. |
| Mouvement | **Claude** | Le scrubber passe de 2px à 4px avec une poignée seulement au geste, et la transition vers l'écran récitateur garde le portrait à sa place. Le morph de GPT risque de ne pas tourner sur iOS. |
| Copy | **Claude** | « Dernière : Al-Mulk », « Sourate 18 · 110 versets », « −11:38 ». Mention pour « Hors ligne prêt » de Gemini. |

## Sont-elles vraiment différentes ?

**Claude et GPT se ressemblent plus qu'il n'y paraît :**
- **Même archétype.** Une grande carte de reprise en haut (patron Audible et Apple Podcasts), puis un répertoire de voix qui renvoie vers un écran récitateur séparé.
- **Même famille visuelle.** Pile système, fond anthracite neutre (`#0E0F10` contre `#121415`), accent désaturé et non doré (crème contre bleu pierre), progression en `fg`.
- **Ce qui les distingue** : une colonne contre deux, l'entrée de recherche chez GPT, et l'échelle de l'arabe (56px contre 32px).

**Gemini est la seule vraie divergence**, sur la structure (fusion de la liste des sourates dans l'accueil), sur la palette (bleu nuit et ambre) et sur la police (IBM Plex Sans). Le vrai choix porte donc sur deux questions :
- l'architecture : écran fusionné ou écrans séparés ;
- l'identité : celle de Claude ou celle de GPT.

## Combinaisons

**Celles qui tiennent :**

1. **Pupitre et palette de Claude, avec la grille 4×2 de Gemini à la place de l'index.** Le pupitre (environ 248px) plus la grille (environ 200px) tiennent au-dessus de la navigation : les 8 visages deviennent visibles et on corrige l'effet « carnet de contacts ». Condition : l'anneau du portrait actif passe en `fg` au lieu de l'ambre, et la liste de sourates de Gemini n'est pas reprise.

2. **Proposition de Claude, plus l'entrée de recherche et le signet temporel de GPT.** On garde le pupitre, sa ligne de base et sa palette. On insère la barre « Rechercher une sourate » de 48px entre le pupitre et les récitateurs, et on remplace « 12:40 / −11:38 » par le « 12:40 » posé sous le trait. C'est la combinaison la plus fidèle aux références, sans perdre l'identité de Claude. Il faut alors réduire légèrement le pupitre pour que la grille reste visible.

3. **Structure fusionnée de Gemini, avec la palette et la discipline d'accent de Claude.** Cette option n'a de sens que si l'on veut vraiment supprimer l'écran récitateur. Elle demande d'agrandir le bandeau de reprise et de retirer le doublon Al-Kahf dans la liste.

**Celles qui ne tiennent pas :**

- **Palette de Gemini avec l'Amiri à 56px de Claude.** Un accent ambre combiné à une calligraphie géante, c'est exactement la pente « mosquée touristique » décrite par le contre-exemple Quran Mazid.
- **Structure fusionnée de Gemini avec le pupitre de 248px de Claude.** Avec la grille en plus, la liste des sourates commence sous la ligne de flottaison et la fusion perd sa raison d'être. On retrouve aussi la densité de Muslim Pro.
- **Grille 2 colonnes de GPT avec les lignes de Claude (nom complet + sous-ligne).** À 171px de large, « Mohamed Siddiq al-Minshawi / Dernière : Maryam » prend 3 à 4 lignes : la grille devient illisible.
