# Brief

> Rempli avec le skill `/design-brief`. Court, concret, sans jargon.

## Le produit en une phrase
Une PWA d'écoute du Coran : choisir un récitateur, lancer une sourate, écouter hors ligne.

## Pour qui
- Cible principale : le pratiquant régulier, qui connaît déjà les récitateurs et écoute en routine.
- Contexte d'usage : mobile en priorité (PWA installable), écoute souvent en fond — trajet, avant de dormir, en travaillant. Les mains sont occupées : l'app doit se piloter vite, sans réflexion.

## Le problème et la promesse
- Problème : les apps d'écoute du Coran copient soit les codes du streaming musical profane (Spotify/Deezer), soit tombent dans le kitsch orientaliste — ni l'un ni l'autre ne respecte le contenu.
- Promesse : une écoute sobre et apaisante, sans décor inutile, qui met le récitateur et la sourate au centre.

## Ce qui rend le produit différent
- Pas un clone de Spotify/Deezer (choix assumé, déjà acté dans le code : "distinct from the Spotify clone").
- Pas de kitsch "mosquée touristique" : dorures, vert criard, motifs orientalistes clichés — écartés.
- Sobriété et sérénité comme partis pris visuels voulus, pas comme contrainte budget par défaut.

## Contraintes
- Plateformes / stack : PWA (HTML/CSS/JS), installable, lecture audio hors ligne via service worker, déployée sur Vercel.
- Accessibilité, langues, marque existante : interface en français ; noms de sourates en arabe (RTL) ; pas de marque préexistante à respecter.

## Succès
- À quoi on reconnaît que le design est réussi : _À confirmer._ Piste proposée — en ouvrant l'app, on sent immédiatement que ce n'est "ni du Spotify, ni du doré-mosquée" ; lancer une sourate prend 2 gestes, sans avoir à réfléchir.
