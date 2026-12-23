# Musique du Clan

Tout est composé pour le projet : cinq boucles de jeu et le prologue de la vidéo, sur un même thème.

- `clan.py` : les partitions, note par note. `python clan.py DOSSIER [morceau…]` écrit `<morceau>/song.json`.
  Demande la skill `music-production` (`MUSIC_SKILL` et `MCFG` dans l'environnement) pour l'écriture et le rendu.
- `integrer.py` : encode les boucles rendues et génère `src/scripts/06-musique.js`. Demande ffmpeg.
- `mots.json` : les mots tirés pour chaque morceau et ce qu'ils ont donné.

Après un changement : rendre, `python3 tools/musique/integrer.py DOSSIER RENDU`, `node tools/build.cjs`,
puis les tests (`tests/musique.test.cjs`, `tests/musique-browser.cjs`).

**Droits** : les banques de sons utilisées sont en CC0 ou MIT. La musique rendue ne demande aucun crédit.
