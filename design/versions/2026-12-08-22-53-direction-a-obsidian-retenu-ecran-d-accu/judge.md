## Analyse

### Version Claude : 7,5/10

| Critère | Note | Commentaire |
|---|---|---|
| Fidélité vision / moodboard | 8 | Avatars circulaires sans cadre, liste aérée, aucune carte autour des récitateurs. C'est le patron « Minimal Music Player » du moodboard. Le ton « recueilli » est bien rendu. |
| Tokens et règles | 7 | Le thème Obsidian est isolé dans un bloc `data-theme`, ce qui est propre. En revanche, on trouve des valeurs en dur (`72%`, `3.5rem`, `1.375rem`, `2px`, `13ch`), et `--color-border` vaut `surface-2`, si bien que le hover du bouton play ne change rien. Surtout, **Geist Mono est une 4ᵉ famille** de police, au-delà de Literata, Manrope et Amiri. |
| Hiérarchie et typo | 8 | « Quran » en Literata 4xl regular et serré, h2 en 2xl, noms en Manrope 600. On a trois niveaux nets. |
| Originalité sans slop | 8 | Le bloc « Reprendre » donne un vrai parti pris : une seule action principale, et l'accent n'apparaît que sur l'icône play, sans fond plein ni halo. La barre de progression en `fg` reprend la référence « Music player app ». |
| Copy | 8 | « Reprendre », « Al-Kahf · الكهف », « 12:40 / 24:18 » : c'est factuel et réel. Les noms arabes des récitateurs sont justes. |
| Accessibilité | 7 | `lang`/`dir` sur l'arabe, focus en `fg`, `aria-current`, label explicite sur play, reduced-motion : tout cela est en place. Mais les initiales « MM » sont en doublon (Minshawi et Muaiqly), le hover n'est pas protégé par `(hover:hover)`, et la photo demandée est absente. |

### Version GPT : 5,5/10

| Critère | Note | Commentaire |
|---|---|---|
| Fidélité vision / moodboard | 4 | **Les portraits « gravés » générés en SVG** (barbes, keffiehs à carreaux, calottes « Égypte ») caricaturent des récitateurs réels par des marqueurs ethniques. C'est exactement le kitsch orientaliste à bannir, en plus d'être culturellement risqué. S'y ajoutent des cartes à fond plein avec numéro d'index et flèche de coin, une icône livre dans l'en-tête, et une mise en page desktop-first alors que la demande est en 390 px. |
| Tokens et règles | 6 | Bon point : seulement 3 familles de police. Mais les tokens sont redéclarés en « socle de secours », les opacités sont en dur et les tailles calculées sont parfois cryptiques. L'accent sur l'icône d'onglet actif est conforme, sans être le meilleur usage possible. |
| Hiérarchie et typo | 5 | Marque, signature, eyebrow avec filet, h1, description, compteur, index, nom, arabe : plus de 3 niveaux sur un seul écran. |
| Originalité sans slop | 4 | Eyebrow avec trait, flèche ↗ de coin et index « 01 » relèvent du réflexe de portfolio, pas du recueillement. |
| Copy | 8 | « Choisissez une voix pour accéder aux sourates. », de vrais états vides (« Touchez le cœur à côté d'une sourate… ») et des erreurs audio actionnables. |
| Accessibilité | 8 | Gestion du focus au changement de route, `role="status"`, `aria-pressed`, `@media (hover:hover)`, `touch-action`, tap-highlight teinté. C'est le point le plus solide de la version. |

Une remarque transversale : GPT livre une SPA complète (recherche, favoris, lecteur `<audio>` natif). Le périmètre dépasse la demande, et le lecteur natif casse la direction visuelle.

### Ce qu'on garde

- **De Claude**
  - La structure d'écran : en-tête Literata, bloc « Reprendre », grille 2 colonnes d'avatars circulaires sans carte, tab bar.
  - L'usage unique de l'accent sur l'icône play.
  - La barre de progression en `fg`.
  - Les noms arabes en Amiri.
  - Le thème isolé dans `data-theme="obsidian"`.
- **De GPT**
  - L'usage strict de 3 familles de police : on supprime Geist Mono et on passe les chiffres en `tabular-nums` dans Manrope.
  - Le hover sous `@media (hover:hover)` et l'état `:active` explicite pour le tactile.
  - `touch-action: manipulation` et le tap-highlight en `surface-2`.
  - Le `.sr-only` en `clip-path`.
  - L'arabe « القرآن » en contrepoint de l'en-tête.

### Ce qu'on corrige dans la fusion

1. **Photos réelles.** Une balise `<img>` désaturée (niveaux de gris, pour éviter l'effet « pochette ») est posée sur des initiales distinctes. Ces initiales servent d'état de chargement et d'erreur : si l'image manque, elles restent visibles.
2. **Aucune valeur en dur.** Les tailles d'avatar, du bouton play, des icônes et de la nav sont dérivées de l'échelle `space`. Les nouveaux besoins (`radius-xl` 20, `radius-2xl` 24, `border-hairline`, `layout-app-width`) sont déclarés comme tokens à reporter dans `tokens.json`.
3. **Hover du bouton play visible.** Il passe en `bg`, un creux sur la surface, au lieu de rester identique.
4. **Initiales uniques.** Minshawi devient « MS ».
5. **Les noms se répartissent sur deux lignes équilibrées** (`text-wrap: balance`) au lieu d'un `13ch` arbitraire.
6. **Polices chargées via `<link>`** plutôt que par un `@import` dans le `<style>`.

## Version fusionnée

_(version fusionnée : fusion.html)_
