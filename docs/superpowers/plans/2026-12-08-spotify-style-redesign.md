# Refonte Spotify-style Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transformer l'app Quran PWA (page unique à `<select>` + liste plate) en une navigation à deux écrans façon Spotify — grille de récitateurs en accueil, écran "playlist" par récitateur — avec barre de navigation basse (Accueil/Recherche/Favoris/Lecture en cours) et mini-lecteur extensible en plein écran.

**Architecture:** Toujours un seul HTML + un seul CSS + un seul JS (pas de build step, pas de framework), cohérent avec l'existant. Un state machine léger (`state.screen`) bascule la visibilité de 4 `<section>` ; la liste de sourates existante est factorisée en une fonction de rendu réutilisée par l'écran récitateur, l'écran recherche et l'écran favoris. Le footer `#player` existant devient un mini-bar collapsed + une version plein écran (`.expanded`) du même markup.

**Tech Stack:** HTML/CSS/vanilla JS (ES2017+, IIFE), Web Share API, localStorage, Service Worker (cache-first same-origin déjà en place).

**Spec:** `docs/superpowers/specs/2026-12-08-spotify-style-redesign-design.md`

## Global Constraints

- Fichier unique HTML/CSS/JS, pas de framework ni de build step.
- Les 8 récitateurs et URLs mp3 existants dans `RECITERS` (app.js) gardent leurs `id`/`base` actuels (localStorage `quranpwa:state:v1` stocke `reciter` par id).
- Compatible iOS Safari PWA (safe-area insets, apple-touch-icon, service worker déjà configurés — ne pas régresser).
- Pas de compte utilisateur, pas d'icône chat/messages dans la nav basse.
- Le service worker doit voir sa `VERSION` bumpée pour invalider le cache static existant quand le HTML/CSS/JS changent (le catch-all same-origin cache déjà tout nouvel asset statique, pas besoin de lister les photos individuellement).
- Pas de suite de tests automatisés dans ce projet (vanilla JS sans framework de test) : chaque tâche se vérifie manuellement dans le navigateur (serveur statique local), pas via une commande de test.

## Review Focus

1. Changer de récitateur en cours de lecture (écran récitateur → "Précédent/Suivant" ou retour accueil puis un autre récitateur) ne doit pas perdre le `currentTime` ni planter l'audio en cours — comportement déjà géré par `playSurah(surah, {startTime})`, à préserver.
2. Au rechargement de l'app avec un état sauvegardé (`loadState().currentNumber`), l'app doit rouvrir directement sur l'écran du récitateur en cours, pas rester bloquée sur l'accueil avec le mini-player orphelin.
3. Recherche avec requête ne correspondant à rien doit afficher "Aucune sourate trouvée" (comme avant) sur l'écran recherche, sans écran blanc ni exception JS.
4. Ouvrir l'onglet Favoris ou Recherche avant d'avoir jamais choisi un récitateur (premier lancement) doit utiliser le récitateur par défaut (`alafasy`) pour la lecture, sans `TypeError` sur un `state.reciter` ou une image de vignette manquante.
5. `navigator.share` absent (desktop Chrome/Firefox) : le bouton Partager doit fallback sur une copie du lien dans le presse-papiers sans lever d'exception non interceptée, et donner un retour visuel (ex: `setStatus`) que le lien est copié.

---

### Task 1: Photos des récitateurs

**Files:**
- Create: `assets/reciters/alafasy.jpg`, `sudais.jpg`, `husary.jpg`, `minshawi.jpg`, `maher.jpg`, `basit.jpg`, `ajamy.jpg`, `yasser.jpg` (ou `.webp`, voir Step 1)
- Create: `assets/reciters/CREDITS.md` (source + licence de chaque photo, ou mention "avatar calligraphique" pour un fallback)
- Modify: `app.js:4-13` (tableau `RECITERS`, ajoute un champ `photo`)

**Interfaces:**
- Produces: `RECITERS[i].photo` → chemin relatif (`assets/reciters/<id>.jpg`) consommé par Task 4 (grille accueil) et Task 4/5 (bandeau + vignettes de piste).

- [ ] **Step 1: Rechercher une photo officielle/libre de droits par récitateur**

Pour chacun des 8 id (`alafasy`, `sudais`, `husary`, `minshawi`, `maher`, `basit`, `ajamy`, `yasser`), chercher une photo diffusée officiellement (chaîne YouTube officielle, site personnel, Wikipedia/Wikimedia Commons sous licence libre). Noter la source et la licence dans `assets/reciters/CREDITS.md`. Télécharger et recadrer en carré (min. 400×400) dans `assets/reciters/<id>.jpg`.

- [ ] **Step 2: Fallback calligraphique pour toute photo non trouvée/douteuse**

Pour tout `id` sans photo convenable, générer un SVG/PNG simple dans le thème actuel (fond `--surface-2`, bordure `--border-strong`, initiale du nom en `--accent`, police Amiri) et l'enregistrer au même chemin `assets/reciters/<id>.jpg` (ou `.svg` si plus simple — adapter l'extension dans `RECITERS[i].photo`).

- [ ] **Step 3: Ajouter le champ `photo` dans `RECITERS`**

Dans `app.js:4-13`, chaque entrée devient `{ id, name, base, photo: 'assets/reciters/<id>.jpg' }`.

- [ ] **Step 4: Vérification manuelle**

Ouvrir chaque fichier image dans un navigateur ou Finder : les 8 fichiers existent, sont carrés, < 150 Ko chacun (optimiser avec `sips`/`cwebp` si besoin pour rester léger sur mobile).

- [ ] **Step 5: Commit**

```bash
git add assets/reciters app.js
git commit -m "feat: ajoute les photos des récitateurs"
```

---

### Task 2: Scaffold HTML des écrans et de la nav basse

**Files:**
- Modify: `index.html` (restructuration complète du `<body>`)

**Interfaces:**
- Produces: 4 conteneurs `<section id="screen-home">`, `#screen-reciter`, `#screen-search`, `#screen-favoris` (un seul visible à la fois via classe `.screen--active`, gérée par Task 4) ; `<nav id="bottom-nav">` avec 4 `<button data-screen="home|search|favoris|player">` ; `#player` conserve son markup actuel (progress/controls/extras) mais passe sous `#bottom-nav` dans l'ordre DOM et reçoit un bouton `#player-expand-toggle` pour bascule plein écran (Task 6 branchera le JS).
- Consumes: aucun (pure structure HTML, le JS de Task 4/5/6 s'y accroche par id).

- [ ] **Step 1: Remplacer le header + `<main>` actuels par les 4 écrans**

- `#screen-home` : header "Quran" existant (brand) + `<div id="reciter-grid" class="reciter-grid"></div>` (remplace `.reciter-wrap`/`#reciter`).
- `#screen-reciter` : bouton retour (`#btn-reciter-back`), bandeau (`#reciter-banner-photo`, `#reciter-banner-name`, `#reciter-banner-count`), ligne d'actions (`#btn-shuffle`, `#btn-share-reciter`), `<ul id="surah-list" class="surah-list">` (réutilise l'id/classe existants).
- `#screen-search` : reprend `.search-wrap`/`#search` actuel + `<ul id="search-results" class="surah-list"></ul>`.
- `#screen-favoris` : `<ul id="favoris-list" class="surah-list"></ul>` + état vide (`<p class="status">Aucun favori pour l'instant</p>`, affiché/masqué en JS).
- `#status` reste disponible (déplacé dans `#screen-reciter`, réutilisé pour les messages de chargement/erreur de cette liste).

- [ ] **Step 2: Ajouter la nav basse**

```html
<nav id="bottom-nav" class="bottom-nav" aria-label="Navigation principale">
  <button data-screen="home" class="nav-btn" aria-label="Accueil">…</button>
  <button data-screen="search" class="nav-btn" aria-label="Recherche">…</button>
  <button data-screen="favoris" class="nav-btn" aria-label="Favoris">…</button>
  <button data-screen="player" class="nav-btn" aria-label="Lecture en cours">…</button>
</nav>
```

(icônes SVG inline, même style que les boutons du player actuel)

- [ ] **Step 3: Repositionner `#player` et ajouter le bouton d'expansion**

`#player` passe juste avant `#bottom-nav` dans le DOM, garde tout son markup interne actuel, ajoute un bouton `#player-expand-toggle` dans `.player-top` à côté de `#btn-close`.

- [ ] **Step 4: Vérification manuelle**

Servir le dossier (`npx serve .` ou `python3 -m http.server`), ouvrir dans le navigateur : les 4 sections existent dans le DOM (inspecteur), la nav basse est visible en bas, aucune erreur console liée à des ids manquants (le JS existant va échouer sur `reciterSel`/`.reciter-wrap` disparus — normal, corrigé en Task 4).

- [ ] **Step 5: Commit**

```bash
git add index.html
git commit -m "feat: scaffold HTML des écrans et de la nav basse"
```

---

### Task 3: CSS des nouveaux écrans

**Files:**
- Modify: `style.css` (ajouts en fin de fichier, section par section)

**Interfaces:**
- Consumes: les ids/classes posés en Task 2 (`.reciter-grid`, `.reciter-card`, `#screen-reciter` banner ids, `.bottom-nav`, `.nav-btn`, `.player.expanded`).
- Produces: classes `.screen`, `.screen--active`, `.reciter-grid`, `.reciter-card`, `.reciter-banner`, `.track-thumb` consommées par Task 4/5.

- [ ] **Step 1: Règles de base des écrans**

`.screen { display: none; }` / `.screen--active { display: block; }`, `body` garde son `padding-bottom` mais augmenté pour la hauteur combinée mini-player + nav basse (`calc(64px + 180px + var(--safe-bottom))`).

- [ ] **Step 2: Grille de récitateurs (`.reciter-grid`, `.reciter-card`)**

Grid responsive (`grid-template-columns: repeat(2, 1fr)` sur mobile, `repeat(3, 1fr)` ≥ 480px), carte = image carrée (`border-radius: var(--radius)`, `object-fit: cover`) + nom en dessous, reprend les couleurs `--surface`/`--border` existantes.

- [ ] **Step 3: Bandeau récitateur (`.reciter-banner`)**

Photo pleine largeur en haut (max-height ~240px, `object-fit: cover`, dégradé vers `--bg` en bas pour lisibilité du nom superposé), nom + compteur en overlay, ligne de boutons d'action en dessous (réutilise `.icon-btn` existant).

- [ ] **Step 4: Vignettes de piste (`.track-thumb`)**

Ajoute `.track-thumb` (32×32, `border-radius: 8px`, `object-fit: cover`) dans `.surah-item`, insérée entre `.surah-num` et `.surah-meta` (CSS seulement ; le `<img>` est ajouté par Task 4 dans `renderTrackList`).

- [ ] **Step 5: Barre de navigation basse (`.bottom-nav`)**

`position: fixed; bottom: 0;`, hauteur ~64px + `padding-bottom: var(--safe-bottom)`, fond `--surface`, 4 boutons flex égaux, état actif (`.nav-btn.active`) en `--accent`.

- [ ] **Step 6: Mini-player vs plein écran (`.player`, `.player.expanded`)**

`.player` par défaut : barre compacte au-dessus de `.bottom-nav` (`position: fixed; bottom: 64px;`, hauteur réduite, juste titre + mini progress). `.player.expanded` : `position: fixed; inset: 0; z-index: 10;` reprend tout le markup existant (gros numéro, progress bar complète, contrôles) en plein écran par-dessus tout, fond `--bg-grad`.

- [ ] **Step 7: Vérification manuelle**

Recharger dans le navigateur (desktop + simulateur mobile 375px) : grille de cartes lisible, bandeau récitateur sans débordement, nav basse fixe ne chevauche pas le contenu scrollable, aucun scroll horizontal.

- [ ] **Step 8: Commit**

```bash
git add style.css
git commit -m "feat: styles des écrans récitateur/grille/nav basse"
```

---

### Task 4: Navigation et rendu des écrans (JS)

**Files:**
- Modify: `app.js` (ajouts + adaptation de `renderList`/`applyFilter`/bindings existants)

**Interfaces:**
- Consumes: `RECITERS[i].photo` (Task 1), ids/classes de Task 2/3.
- Produces: `setScreen(name: 'home'|'reciter'|'search'|'favoris'|'player')`, `openReciter(reciterId: string)`, `renderTrackList(container: HTMLElement, items: Surah[], opts?: {emptyMessage?: string}) → void` (remplace l'usage direct de `renderList` pour les 3 listes), consommés par Task 5 et Task 6.

- [ ] **Step 1: État d'écran**

Ajoute `state.screen = 'home'` à l'objet `state`. Fonction `setScreen(name)` : retire `.screen--active` de toutes les `.screen`, l'ajoute à `#screen-${name}` (sauf `'player'` qui bascule `.expanded` sur `#player` au lieu de changer d'écran), met à jour `.nav-btn.active` en fonction de `name`.

- [ ] **Step 2: Grille de récitateurs**

`renderReciterGrid()` : remplace `renderReciters()`, génère les cartes dans `#reciter-grid` avec `<img src="${r.photo}">` + nom, `data-reciter="${r.id}"`. Listener délégué sur `#reciter-grid` → `openReciter(e.target.closest('.reciter-card').dataset.reciter)`.

- [ ] **Step 3: Factoriser `renderTrackList`**

Remplace `renderList(items)` par `renderTrackList(container, items, opts)` générique (même markup `.surah-item` qu'avant + `<img class="track-thumb" src="${currentReciterPhoto}">`). Les 3 appelants (`#surah-list` dans l'écran récitateur, `#search-results`, `#favoris-list`) l'utilisent chacun avec leur propre conteneur et leur propre `items` filtré. `applyFilter()` devient `applySearch()` et cible `#search-results`.

- [ ] **Step 4: `openReciter(reciterId)`**

Fixe `state.reciter = reciterId`, remplit `#reciter-banner-photo/name/count`, appelle `renderTrackList($('#surah-list'), state.surahs)`, `setScreen('reciter')`. Appelé par Task 2's cartes et par la restauration d'état (Step 5).

- [ ] **Step 5: Adapter `init()`**

Au chargement, si un état sauvegardé a `currentNumber`, appeler `openReciter(saved.reciter)` avant de restaurer `audio.src` (corrige Review Focus #2). Sinon `setScreen('home')`.

- [ ] **Step 6: Brancher la nav basse**

`bottom-nav` listener délégué : `data-screen="player"` → `setScreen('player')` (affiche le lecteur plein écran, même si rien ne joue — afficher un état vide "Aucune lecture en cours" si `!state.current`) ; les 3 autres → `setScreen(value)` directement (le remplissage de `#search-results`/`#favoris-list` se fait dans les Tasks 5/6 au moment d'ouvrir l'écran, pas au clic nav, pour rester à jour).

- [ ] **Step 7: Vérification manuelle**

Dans le navigateur : cliquer une carte récitateur → écran récitateur avec sa photo et ses 114 sourates ; bouton retour → accueil ; recharger la page pendant une lecture en cours → l'app rouvre directement sur l'écran du récitateur en cours (pas l'accueil).

- [ ] **Step 8: Commit**

```bash
git add app.js
git commit -m "feat: navigation entre écrans et grille de récitateurs"
```

---

### Task 5: Favoris

**Files:**
- Modify: `app.js` (nouvel état + fonctions)
- Modify: `index.html` (bouton cœur par ligne, déjà prévu par `.surah-item` — ajouté ici dans le template de `renderTrackList`)
- Modify: `style.css` (`.fav-btn`, état actif cœur plein)

**Interfaces:**
- Consumes: `renderTrackList` (Task 4), `setScreen` (Task 4).
- Produces: `toggleFavorite(surahNumber: number) → void`, `isFavorite(surahNumber: number) → boolean`, localStorage key `quranpwa:favorites:v1` (array de numéros de sourate).

- [ ] **Step 1: État et persistance**

`state.favorites = new Set(JSON.parse(localStorage.getItem('quranpwa:favorites:v1') || '[]'))`. `toggleFavorite(n)` ajoute/retire de `state.favorites`, sauvegarde (`JSON.stringify([...state.favorites])`), re-render la liste courante.

- [ ] **Step 2: Bouton cœur dans `renderTrackList`**

Ajoute `<button class="fav-btn${isFavorite(s.number) ? ' active' : ''}" data-fav="${s.number}" aria-label="Favori">♥</button>` dans le template `.surah-item` (Task 4, Step 3) ; listener délégué par conteneur : `e.target.closest('[data-fav]')` → `e.stopPropagation()` (ne pas déclencher la lecture) + `toggleFavorite(num)`.

- [ ] **Step 3: Écran Favoris**

Quand `setScreen('favoris')` est déclenché (Task 4, Step 6), appeler aussi `renderTrackList($('#favoris-list'), state.surahs.filter(s => state.favorites.has(s.number)), {emptyMessage: 'Aucun favori pour l'instant'})`. Lecture d'un favori utilise `state.reciter` courant (ou `'alafasy'` par défaut si jamais défini — Review Focus #4).

- [ ] **Step 4: Vérification manuelle**

Marquer 2-3 sourates en favori depuis l'écran récitateur, aller sur l'onglet Favoris → elles apparaissent ; recharger la page → elles sont toujours là ; retirer un favori → disparaît de la liste.

- [ ] **Step 5: Commit**

```bash
git add app.js index.html style.css
git commit -m "feat: favoris de sourates persistés en local"
```

---

### Task 6: Mini-player plein écran, lecture aléatoire, partage

**Files:**
- Modify: `app.js`

**Interfaces:**
- Consumes: `setScreen` (Task 4), `state.reciter`/`state.surahs`/`playSurah` (existants).
- Produces: `shuffleReciter() → void`, `shareReciter() → Promise<void>`.

- [ ] **Step 1: Bascule plein écran du lecteur**

`#player-expand-toggle` et le bouton nav `data-screen="player"` appellent `setScreen('player')` ; un bouton retour dans le player plein écran (réutilise `#btn-close` ou un nouveau `#btn-player-collapse`) appelle `setScreen(state.previousScreen || 'home')` sans arrêter la lecture (contrairement à `btn-close` actuel qui stoppe — garder `btn-close` pour "arrêter", ajouter un bouton distinct pour "réduire").

- [ ] **Step 2: Lecture aléatoire**

`shuffleReciter()` : choisit un index aléatoire dans `state.surahs` (différent du `state.current` si possible), appelle `playSurah(state.surahs[idx])`. Branché sur `#btn-shuffle` dans l'écran récitateur.

- [ ] **Step 3: Partage**

`shareReciter()` : si `navigator.share` existe, `navigator.share({ title: reciter.name, text: 'Écoute le Coran récité par ' + reciter.name, url: location.href })`. Sinon, `navigator.clipboard.writeText(location.href)` + `setStatus('Lien copié')` (Review Focus #5 — catch toute exception des deux chemins, ne jamais laisser une `Promise` rejetée non gérée).

- [ ] **Step 4: Vérification manuelle**

Cliquer lecture aléatoire → une sourate différente démarre ; cliquer partager sur desktop (pas de `navigator.share`) → message "Lien copié" sans erreur console ; sur mobile/Safari avec `navigator.share` → la feuille de partage native s'ouvre.

- [ ] **Step 5: Commit**

```bash
git add app.js
git commit -m "feat: lecture aléatoire, partage et plein écran du lecteur"
```

---

### Task 7: Service worker et QA finale

**Files:**
- Modify: `service-worker.js` (bump `VERSION`)

**Interfaces:**
- Consumes: rien de nouveau (le catch-all same-origin cache-first existant couvre `assets/reciters/*`).

- [ ] **Step 1: Bump de version**

`VERSION = 'quranpwa-v8'` dans `service-worker.js:1` pour invalider les caches `v7` lors du prochain déploiement.

- [ ] **Step 2: QA manuelle multi-écran**

Parcours complet dans le navigateur (desktop + largeur 375px) : accueil → récitateur → lecture → favoris → recherche → plein écran lecteur → retour ; rechargement de page à chaque étape pour vérifier la persistance ; vérifier l'absence de scroll horizontal et d'erreurs console sur l'ensemble du parcours (Review Focus #1-5 inclus).

- [ ] **Step 3: Commit**

```bash
git add service-worker.js
git commit -m "chore: bump cache version pour la refonte"
```
