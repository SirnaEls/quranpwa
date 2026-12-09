# Vision & direction artistique

> Rempli avec `/design-brief` puis `/design-direction`.

## Trois mots
Sobre, épuré, recueilli.

## Ce que ça doit évoquer / ce que ça ne doit surtout pas évoquer
- Oui : sobriété épurée façon Apple Music, sérénité, calme, recueillement.
- Non : streaming musical profane (Spotify/Deezer), kitsch "mosquée touristique" (dorures, vert criard, motifs orientalistes clichés), doré/ambre en accent (trop proche de la dorure).

## Direction retenue
**« Pupitre et index des voix »** — tranchée le 2026-12-09 via `/design-compare` sur l'écran Accueil (Claude, GPT, Gemini + critique comparative), fusion du pupitre/palette de Claude avec la recherche et le signet temporel de GPT. Dossier : `design/versions/2026-12-09-00-08-accueil/` (`fusion.html`, `fusion.png`, `readings.md`, `judge.md`).

- **Couleur** : anthracite neutre `#0E0F10`, ni noir pur, ni vert, ni violet — rompt avec le vert-mosquée de l'ancien `#0a1612`. Un seul accent `#F2EEE6`, une lumière plutôt qu'une teinte, réservé à une seule action par écran (bouton de lecture). Jamais de doré/ambre en accent : trop proche du kitsch identifié dans le moodboard (cf. `Apple Podcasts`, `GrooveStream`, direction "Console de veillée" de Gemini, toutes écartées pour cette raison).
- **Typo** : pile système (`-apple-system`, `SF Pro Text`) pour tout le texte latin — c'est la voix d'Apple Music et le rendu natif d'une PWA iOS. Amiri réservé exclusivement au nom de sourate arabe (الكهف, 56px), jamais pour l'UI générale. Les deux écritures partagent une même ligne de base (signature typographique de la direction).
- **Densité** : 3 niveaux de hiérarchie maximum par écran. Le "pupitre de reprise" (lecteur réduit, ~248px) domine par la taille, pas par la couleur.
- **Forme** : aucune ombre portée décorative — la profondeur vient du contraste `surface`/`bg`. Portraits toujours circulaires, recadrés visage, jamais de cadre ni de vignette carrée façon pochette.
- **Mouvement** : transitions discrètes (120-200ms, ease-out) ; exception assumée sur le morph play/pause (triangle → deux barres par interpolation de tracé SVG, léger dépassement).
- **Ton de copy** : factuel et spécifique ("Sourate 18 · 110 versets", "Dernière : Al-Mulk"), jamais de superlatif marketing.

## Tensions résolues
- **Vert sombre vs noir neutre vs bleu nuit** (posée dans le premier moodboard) : tranchée en faveur du noir neutre très légèrement chaud (`#0E0F10`), à l'opposé du vert et du bleu nuit+doré de Gemini (jugé trop proche du kitsch).
- **Écran récitateur séparé vs fusionné dans l'Accueil** : tranchée en faveur d'écrans séparés (option Gemini "Console de veillée" écartée pour sa densité et sa palette, pas pour le principe de fusion — à reconsidérer plus tard si besoin).

## Références clés
- Apple Music / Apple : épure, matière, typographie soignée, hiérarchie claire.
- Linear / Raycast : minimalisme moderne, précision, un accent unique sans teinte.
- Audible, Apple Podcasts, Pocket Casts, Overcast, Quran.com, Tarteel : patrons concrets par écran — voir `design/moodboard/analysis.md` et `design/research/plan.md`.
