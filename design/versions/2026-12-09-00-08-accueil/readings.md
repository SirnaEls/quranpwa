# Lectures

## GPT · Le signet d’écoute

```json
{
  "nom": "Le signet d’écoute",
  "these": "L’accueil doit donner la sensation de retrouver sa place : un trait marque l’instant où reprendre Al-Kahf, puis un répertoire de portraits permet de choisir une autre voix sans détour.",
  "ancrages": [
    {
      "reference": "Audible - App Screenshots & Icon",
      "ce_que_j_en_prends": "Une seule carte pleine largeur pour la dernière écoute, avec un trait de progression de 2 px. Elle domine par sa taille et sa position, sans aplat de couleur vive."
    },
    {
      "reference": "Apple Podcasts - App Screenshots & Icon",
      "ce_que_j_en_prends": "La reprise est le premier contenu actionnable. Les 8 récitateurs viennent après ; je remplace la rangée horizontale de pochettes par 2 colonnes pour que le huitième nom ne dépende pas d’un balayage latéral."
    },
    {
      "reference": "Quran.com: Lisez, écoutez et étudiez le Noble Coran. Français",
      "ce_que_j_en_prends": "Dans la carte, le nom arabe et le nom translittéré désignent la même sourate, avec une seule commande à droite. L’accès à la recherche occupe ensuite toute la largeur, avant le répertoire."
    },
    {
      "reference": "Amiri - Google Fonts",
      "ce_que_j_en_prends": "Un seul emploi d’Amiri sur l’accueil : الكهف, en graisse 400, en texte RTL vivant. Aucun bouton ni label français en calligraphie."
    }
  ],
  "structure": {
    "archetype": "Carte de reprise suivie d’un répertoire de voix à deux colonnes",
    "de_haut_en_bas": [
      "En-tête : « Accueil », aligné à gauche sur une marge de 16 px. Pas de logo ni de phrase de bienvenue entre le titre et l’écoute.",
      "Reprise : carte de 358 px de large à 390 px d’écran, avec 16 px de retrait intérieur. Sous « Reprendre », portrait de Mishary à gauche, الكهف puis « Al-Kahf » et « Mishary Alafasy » au milieu, commande lecture de 48 px à droite. Le bas de la carte porte la progression : 12:40 sur 24:18. Toute la carte reprend le son à cet instant, sans imposer l’ouverture du lecteur.",
      "Recherche : entrée de 48 px de haut, loupe et libellé « Rechercher une sourate », alignés à gauche. Un appui ouvre l’onglet Recherche avec le champ déjà actif.",
      "Récitateurs : 2 colonnes de 171 px séparées par 16 px, sans cartes individuelles. Chaque entrée associe un portrait à gauche et un nom à droite. Par rangée : Mishary Alafasy / Abdur-Rahmaan As-Sudais ; Mahmoud Khalil Al-Husary / Mohamed Siddiq al-Minshawi ; Maher Al Muaiqly / Abdul Basit ; Ahmed Al Ajamy / Yasser Al-Dossari. Un appui ouvre la liste du récitateur, le suivant lance la sourate.",
      "Navigation basse fixe : Accueil, Recherche, Favoris sur 3 largeurs égales, 64 px de haut hors zone de sécurité. Accueil se distingue par son icône pleine et son libellé clair ; le répertoire défile avec assez de marge pour dégager sa dernière rangée."
    ],
    "point_focal": "Le nom الكهف et la commande de reprise se lisent ensemble. Le portrait identifie la voix ; le temps sous le trait confirme qu’on ne repartira pas du début."
  },
  "palette": {
    "--color-bg": "#121415",
    "--color-surface": "#202325",
    "--color-surface-2": "#2B2E30",
    "--color-fg": "#F1F0EB",
    "--color-muted": "#B0B4B5",
    "--color-border": "#777D80",
    "--color-accent": "#C1D3DA",
    "--color-accent-fg": "#182125",
    "--color-focus": "#E6F1F5",
    "roles": {
      "--color-bg": "Anthracite de page, visible entre les portraits.",
      "--color-surface": "Fond de la reprise et de la navigation, sans ombre.",
      "--color-surface-2": "Champ de recherche et retour d’appui neutre.",
      "--color-fg": "Noms, onglet actif et portion déjà écoutée du trait.",
      "--color-muted": "Labels, durées et onglets inactifs.",
      "--color-border": "Portion restante du trait de progression, sans bordure autour des portraits.",
      "--color-accent": "Bleu pierre réservé au disque de la commande de reprise.",
      "--color-accent-fg": "Pictogramme sombre de lecture ou de pause sur le disque.",
      "--color-focus": "Contour de focus visible au clavier."
    }
  },
  "typographie": {
    "titres": "Sans-serif système pour retrouver la lisibilité des commandes natives : « Accueil » en 28 px, graisse 600, interlettrage −0,02 em. « Récitateurs » reste au palier du corps, distingué par la graisse 600 et l’espace qui le précède.",
    "corps": "Même famille système, 16 px, graisses 400 et 500, interlettrage normal. Les noms reviennent à la ligne sans ellipse ; les deux entrées d’une rangée prennent la hauteur du nom le plus long.",
    "details": "Labels et temps en 14 px, chiffres tabulaires pour garder la position de lecture stable. Amiri 32 px pour le nom arabe, sans resserrement, avec une hauteur de ligne de 1,5 pour préserver les signes."
  },
  "images": "Utiliser les 8 photographies fournies dans /design/assets/, en couleur naturelle, sans filtre ni cadre. Portraits circulaires de 48 px dans le répertoire, de 64 px dans la reprise. Régler le recadrage sur chaque visage plutôt que sur le centre du fichier. Pour Mishary, conserver exactement la même prise de vue et le même cadrage relatif aux deux endroits : /design/assets/photo-recitateur-mishary-alafasy.jpg.",
  "mouvement": [
    "Lecture effectivement démarrée → le triangle devient deux barres par interpolation de tracé, 200 ms, ease-out ; aucune pause affichée tant que le son n’a pas démarré.",
    "Appui sur un récitateur → sa ligne prend le fond d’appui en 120 ms, ease-out ; son portrait et son nom occupent le bandeau de la liste suivante, sans zoom ni délai avant la sélection d’une sourate.",
    "Activation de la recherche → le focus passe immédiatement au champ et le libellé Recherche devient actif en 120 ms, ease-out. En mouvement réduit, tous les changements d’état sont instantanés."
  ],
  "signature": "Le temps écoulé sert de signet : « 12:40 » est posé juste sous l’extrémité du trait clair, à 52,1 % de sa longueur, tandis que « 24:18 » reste à droite. Ce repère indique une position réelle, pas une forme d’onde décorative.",
  "risque": "À 390 px, le signet peut rejoindre la durée totale en fin de sourate, et les noms longs peuvent tasser le répertoire. Si les deux temps se touchent, les placer aux extrémités du trait ; si le texte est fortement agrandi, passer le répertoire à une colonne plutôt que couper un nom."
}
```

## Claude · Pupitre et index des voix

```json
{
  "nom": "Pupitre et index des voix",
  "these": "L'accueil doit donner l'impression d'un pupitre déjà prêt : la sourate interrompue occupe le haut comme un lecteur en attente, avec son nom arabe et son nom français posés sur une même ligne de base, puis les huit voix forment un index calme, nommé et lisible d'un pouce, sans grille de vignettes.",
  "ancrages": [
    {
      "reference": "Audible - App Screenshots & Icon",
      "ce_que_j_en_prends": "La reprise prime par la taille, pas par la couleur. Le bloc Reprendre mesure environ 248px de haut en pleine largeur, soit à peu près 3,5 fois la hauteur d'une ligne de récitateur. Il n'a aucun fond coloré : seulement surface contre bg."
    },
    {
      "reference": "Minimal Music Player",
      "ce_que_j_en_prends": "Je prends le vocabulaire du lecteur, transposé à l'accueil : un portrait circulaire, un scrubber de 2px sans poignée au repos et un seul bouton rond. Le bloc de reprise est un lecteur réduit, pas une carte de contenu. On relance donc en 1 geste depuis l'ouverture, ce qui tient l'objectif « 2 gestes max » du brief."
    },
    {
      "reference": "Pocket Casts: Podcast Player App - App Store",
      "ce_que_j_en_prends": "La ligne dense de liste : visuel de 44px, titre et méta factuelle courte, liste qui commence sans section intermédiaire. Je l'applique aux récitateurs en une colonne de 8 lignes de 64px avec un séparateur de 1px en retrait à 76px. Pas de grille à 2 colonnes."
    },
    {
      "reference": "Amiri - Google Fonts",
      "ce_que_j_en_prends": "Amiri 700 est réservé au seul nom de sourate الكهف, à 56px. Aucun label, nom de récitateur ou bouton n'est composé en Amiri. C'est le seul élément « arabe » de l'écran, localisé comme le cartouche de Tarteel mais sans aucun ornement."
    }
  ],
  "structure": {
    "archetype": "Pupitre de reprise surplombant un index vertical à une colonne",
    "de_haut_en_bas": [
      "En-tête (44px) : label « Reprendre » en 12px capitales espacées, couleur muted, aligné à gauche avec une marge de 20px. Pas de logo ni de titre d'écran géant.",
      "Pupitre (environ 248px, fond surface, rayon 14px, marges 16px) : en haut, le portrait circulaire de Mishary Alafasy en 40px et son nom en 15px muted. En dessous, une ligne de base partagée : « Al-Kahf » en 28px à gauche, الكهف en Amiri 56px à droite. Puis « Sourate 18 · 110 versets » en 13px muted. Puis le scrubber 2px pleine largeur, rempli à 52 %. Puis « 12:40 » à gauche et « −11:38 » à droite en chiffres tabulaires 13px. Le bouton lecture de 64px, plein, est aligné à droite sur la ligne des temps, avec « −10 s » en 13px muted à sa gauche.",
      "Respiration de 32px.",
      "Label de section : « Récitateurs » en 12px capitales muted à gauche, « 8 » en tabulaire muted à droite.",
      "Index (8 lignes de 64px, pleine largeur, padding de 20px) : portrait circulaire 44px à gauche, nom en 17px/500, sous-ligne en 13px muted. La sous-ligne donne la dernière sourate écoutée avec cette voix si elle existe (« Al-Kahf · en cours » pour Alafasy), sinon « 114 sourates ». Chevron 16px muted à droite. Séparateur 1px border en retrait à 76px.",
      "Navigation basse (56px + safe-area, fond bg, filet supérieur 1px border) : 3 onglets Accueil / Recherche / Favoris, icônes au trait 24px et labels 11px. L'onglet actif est en fg, les inactifs en muted, sans aucun accent coloré."
    ],
    "point_focal": "Le mot الكهف en Amiri 56px à droite du pupitre, sur la même ligne de base que « Al-Kahf ». L'œil le trouve en premier, puis glisse vers le seul bouton plein de l'écran, juste en dessous à droite, sous le pouce."
  },
  "palette": {
    "--color-bg": "#0E0F10 : fond d'écran anthracite presque neutre, ni noir pur ni vert (Apple Music, Raycast). Il écarte le vert « mosquée » de l'ancien #0a1612.",
    "--color-surface": "#17181A : fond du pupitre de reprise, seule zone en relief, sans ombre ni bordure (règle Apple Music : surface contre bg).",
    "--color-surface-2": "#212225 : état pressé d'une ligne de l'index et piste vide du scrubber.",
    "--color-fg": "#ECEAE6 : textes principaux et partie écoulée du scrubber, en blanc légèrement chaud pour éviter la froideur clinique.",
    "--color-muted": "#8E8C88 : labels, méta, temps et onglets inactifs (environ 5,9:1 sur bg, conforme AA).",
    "--color-border": "#26272A : séparateurs en retrait de l'index et filet de la navigation.",
    "--color-accent": "#F2EEE6 : bouton lecture plein, seule action principale de l'écran. L'accent est une lumière, pas une teinte, comme le bouton blanc unique de Raycast. Aucun doré ni vert.",
    "--color-accent-fg": "#0E0F10 : icône play/pause sur le bouton plein.",
    "--color-focus": "#B9C7D3 : anneau de focus visible de 2px, décalé de 2px, en gris bleuté froid pour rester distinct de l'accent clair."
  },
  "typographie": {
    "titres": "Pile système (-apple-system, « SF Pro Text », system-ui), choisie consciemment : c'est la voix d'Apple Music, la référence principale de la vision, et le rendu natif d'une PWA sur iOS. « Al-Kahf » en 28px/600, letter-spacing -0.02em, line-height 1.1. C'est le seul titre de l'écran.",
    "corps": "Même pile système. Noms de récitateurs en 17px/500, line-height 1.3. Sous-lignes et méta en 13px/400 muted, line-height 1.3. Trois niveaux au maximum (titre, nom d'item, méta), conformément à rules.md et à la discipline Raycast/Linear.",
    "details": "Temps en chiffres tabulaires (font-variant-numeric: tabular-nums) pour que « 12:40 » ne tremble pas pendant la lecture. Labels de section en 12px/500, capitales, letter-spacing 0.06em. Arabe : Amiri 700 uniquement pour الكهف, 56px, line-height 1, dir=\"rtl\", aligné à droite et calé optiquement sur la ligne de base de « Al-Kahf ». Deux familles au total."
  },
  "images": "Les 8 photos réelles de design/assets/ sont toutes en portraits circulaires : 40px dans le pupitre, 44px dans l'index. Cadrage object-fit: cover avec object-position: 50% 25 % pour centrer le visage, et un léger saturate(0.85) qui harmonise des sources Wikimedia hétérogènes sans les styliser. Aucune vignette carrée façon pochette (contre-exemple Spotify), aucun cadre ni ombre, aucune initiale de remplacement.",
  "mouvement": [
    "Tap sur le bouton lecture du pupitre → morph du tracé SVG du triangle vers deux barres, 200ms, cubic-bezier(0.34, 1.4, 0.5, 1) pour un léger dépassement (référence Play-to-Pause). Le remplissage du scrubber se met ensuite à avancer linéairement en temps réel.",
    "Appui long ou glissé sur le scrubber → la piste passe de 2px à 4px et une poignée de 12px apparaît, 120ms ease-out. Au relâchement, retour à 2px en 200ms. La précision n'apparaît que lorsqu'on en a besoin.",
    "Tap sur une ligne de l'index → fond surface-2 en 120ms, puis poussée latérale vers l'écran récitateur sur 200ms ease-out. Le portrait reste en place visuellement pour assurer la continuité.",
    "Retour du lecteur vers l'accueil → le pupitre met à jour son temps et son remplissage par un fondu de 200ms sur les seuls chiffres, sans rejouer d'animation d'entrée pour tout le bloc."
  ],
  "signature": "La ligne de base partagée : « Al-Kahf » (gauche, système 28px) et الكهف (droite, Amiri 56px) sont posés sur un même fil invisible, chacun partant de son propre sens de lecture vers le centre. Les deux écritures se font face sans cadre ni dorure, et ce dispositif typographique seul tient lieu d'identité.",
  "risque": "L'index à une colonne peut évoquer un carnet de contacts ou un écran de réglages plutôt qu'un choix de voix. Avec des portraits de 44px, on perd la reconnaissance visuelle immédiate que promettait la « grille de récitateurs » du parcours 1. Il faut aussi que la double ligne de base reste lisible si un nom de sourate long (« Al-Mumtahanah », المُمْتَحَنَة) fait se chevaucher les deux écritures à 390px : prévoir un repli où l'arabe passe au-dessus, aligné à droite."
}
```

## Gemini · Console de veillée

```json
{
  "nom": "Console de veillée",
  "these": "L'accueil doit donner la sensation d'un poste d'écoute nocturne où l'on reprend sa sourate ou change de voix en deux gestes sans quitter l'écran, grâce à une architecture unifiée sur bleu nuit mat qui relie directement les huit portraits aux sourates.",
  "ancrages": [
    {
      "reference": "Quran.com: Lisez, écoutez et étudiez le Noble Coran. Français",
      "ce_que_j_en_prends": "Bandeau de reprise pleine largeur tout en haut combinant calligraphie arabe discrète, nom traduit et bouton d'action unique à droite, ainsi que la discipline d'un seul accent ambre mat (#D8B06A) réservé aux repères d'action."
    },
    {
      "reference": "Overcast - App Screenshots & Icon",
      "ce_que_j_en_prends": "Matrice compacte de médaillons circulaires (56px) avec label court dessous placée directement au-dessus d'une liste dense de pistes à durée tabulaire, afin que les 8 récitateurs soient tous visibles sans scroller et servent de sélecteur immédiat."
    },
    {
      "reference": "dribbble.com (Music player app dark mode, Samuel Allotey)",
      "ce_que_j_en_prends": "Fond bleu nuit profond plutôt que noir pur, et repérage de la sourate en cours dans la liste uniquement par un filet de progression de 2px sous son titre, sans carte ni aplat coloré."
    },
    {
      "reference": "Tarteel al-Quran App - App Store",
      "ce_que_j_en_prends": "Numérotation des sourates dans un médaillon circulaire discret de 28px à filet fin (1px) et teinte parchemin douce (#EFECE6) pour le texte, offrant un ancrage coranique digne sans aucun ornement de fond."
    }
  ],
  "structure": {
    "archetype": "Console unifiée : bandeau de reprise + clavier 4×2 de médaillons vocaux + liste directe de sourates",
    "de_haut_en_bas": [
      "En-tête minimal (hauteur 44px, aligné gauche/droite) : titre sobre « Écoute » à gauche et mention discrète du mode hors ligne disponible (point discret + texte 12px) à droite, sans barre de recherche redondante avec la navigation basse.",
      "Bandeau « Reprendre » pleine largeur (surface #131822, rayon 14px, padding 16px) : portrait circulaire 44px de Mishary Alafasy à gauche, titre « Al-Kahf » accompagné de « الكهف » en Amiri + méta « Mishary Alafasy · 12:40 / 24:18 » au centre, bouton circulaire plein 44px Play (accent #D8B06A) à droite, et filet de progression de 2px (52,1 %) collé sur le bord inférieur interne du bandeau.",
      "Clavier des 8 récitateurs (matrice 4 colonnes × 2 rangées, largeur totale 358px, écart 12px) : titre de section discret « Récitateurs » (12px majuscules espacées), puis les 8 portraits circulaires 56px centrés avec nom usuel court dessous ; Mishary Alafasy est actif par défaut (anneau 1,5px #D8B06A séparé par un interstice de 2px). Un tap sur un médaillon change la voix active sans changer d'écran.",
      "Liste immédiate des sourates du récitateur sélectionné (pleine largeur, lignes de 60px séparées par un filet 1px #1F2736) : en-tête contextuel avec le nom complet du récitateur actif (« Mishary Alafasy ») et le compteur « 114 sourates », suivi des sourates directement jouables (Al-Fatiha, Al-Baqara, Al-Kahf en cours soulignée de son filet 2px à 52,1 %, Ya-Sin, Al-Mulk…). Chaque ligne porte le numéro en médaillon circulaire 28px à gauche, le nom translittéré + nom arabe en Amiri au centre, et la durée tabulaire à droite.",
      "Navigation basse fixe (hauteur 64px + safe-area, fond #0B0E14, bordure supérieure 1px #1F2736) : 3 onglets équilibrés (Accueil actif en #EFECE6 avec indicateur discret, Recherche et Favoris en #8C95A6), icônes 22px en trait fin 1,5px et labels 11px."
    ],
    "point_focal": "Le bandeau « Reprendre » en tête d'écran avec son unique bouton circulaire ambre mat, suivi par l'anneau lumineux autour du portrait actif dans le clavier des 8 voix."
  },
  "palette": {
    "--color-bg": "#0B0E14 — fond bleu nuit d'encre mat, pensé pour l'écoute du soir et le recueillement",
    "--color-surface": "#131822 — bandeau de reprise et fonds de médaillons sans ombre portée",
    "--color-surface-2": "#1B2230 — état pressé/hover des lignes de sourates et médaillons",
    "--color-fg": "#EFECE6 — blanc parchemin doux pour les titres et noms de sourates (contraste 16,5:1)",
    "--color-muted": "#8C95A6 — gris ardoise pour durées, noms inactifs et labels secondaires (contraste 6,2:1)",
    "--color-border": "#1F2736 — filets séparateurs 1px entre sourates et contour des médaillons numériques",
    "--color-accent": "#D8B06A — ambre/laiton mat unique pour le bouton Play de reprise, l'anneau du récitateur actif et le filet de progression 2px",
    "--color-accent-fg": "#0B0E14 — icône Play à l'intérieur du bouton d'accent (contraste 9,6:1)",
    "--color-success": "#5FA884 — discret indicateur d'écoute hors ligne prête"
  },
  "typographie": {
    "titres": "IBM Plex Sans, 20px (titre d'écran) et 18px (Al-Kahf dans Reprendre), graisse 500–600, interlettrage -0.02em, interligne 1.2",
    "corps": "IBM Plex Sans, 15px (noms de sourates en liste) et 12px (labels sous médaillons 4×2 et sous-titres), graisse 400–500, interligne 1.35",
    "details": "Amiri (400/700, RTL) réservée exclusivement aux noms arabes des sourates (20px dans Reprendre, 17px alignés à droite ou accolés en liste) ; chiffres tabulaires (IBM Plex Sans avec font-variant-numeric: tabular-nums) en 12px pour « 12:40 / 24:18 », les numéros de sourates et les durées"
  },
  "images": "Les 8 vraies photographies de /design/assets/ sont recadrées en cercles parfaits (border-radius: 999px, object-fit: cover, object-position: center 20% pour préserver les visages). Format 56px dans le clavier 4×2 et 44px dans le bandeau Reprendre. Traitement sobre : les 7 récitateurs non sélectionnés reçoivent une légère atténuation (opacity: 0.78, filtre saturate(0.85)) afin que le portrait actif ressorte en pleine clarté dans son anneau ambre de 1,5px sans bordure épaisse ni badge.",
  "mouvement": [
    "Tap sur le bouton Play du bandeau Reprendre → morphing du tracé SVG triangle vers deux barres pause (et inversement), 200ms, cubic-bezier(0.2, 0.8, 0.2, 1) avec léger rebond, inspiré de Richie Roberts.",
    "Tap sur l'un des 8 médaillons récitateur → déplacement visuel de l'anneau ambre et passage de l'opacité du portrait à 100 % en 160ms ease-out, accompagné d'un fondu vertical subtil (translateY 4px → 0, 180ms) de la liste des sourates qui s'actualise pour cette voix.",
    "Tap sur une ligne de sourate → flash de fond #1B2230 (120ms) et apparition/glissement du filet de progression 2px sous le titre de la nouvelle sourate lancée, tout en mettant à jour le bandeau Reprendre en haut."
  ],
  "signature": "Le clavier vocal 4×2 couplé en direct à la liste des sourates : sur un seul écran de 390px, les huit portraits circulaires tiennent tous sans défilement et agissent comme un sélecteur de voix immédiat, tandis que la sourate en cours (Al-Kahf) se signale sans carte ni fond coloré par un unique filet ambre de 2px arrêté à 52,1 % sous son titre.",
  "risque": "En 4 colonnes sur 390px (84px par cellule), les noms complets de récitateurs comme « Abdur-Rahmaan As-Sudais » ou « Mahmoud Khalil Al-Husary » ne tiennent pas intégralement sous les médaillons : il faut afficher un nom usuel court et clair sous chaque portrait (ex. « Alafasy », « As-Sudais », « Al-Husary », « Al-Minshawi ») et restituer le nom complet dans l'en-tête juste au-dessus de la liste des sourates, sous peine de troncatures peu lisibles."
}
```
