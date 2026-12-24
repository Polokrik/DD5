# Vidéo du prologue

« Le Clan d'Estain », 1 min 30, en papier découpé. Tout est dessiné par code, sans image extérieure.

- `papier.js` : le moteur (papier, ombres, bords déchirés), les sept héros articulés, le dragon, les petits rôles.
- `plans.js` : les dix-neuf plans, dans l'ordre, et leurs durées (`LENGTHS`), calées sur la voix.
- `titres.js` : les titres à l'écran (`TITLES`) et la narration minutée (`NARRATION`).
- `rendre.cjs` : le rendu et l'assemblage. `page.html` ouvre les mêmes dessins dans un navigateur.

Refaire la vidéo (environ 6 minutes, ffmpeg et Playwright requis; la musique est facultative) :

```bash
NODE_PATH=$(npm root -g) node tools/video/rendre.cjs docs/video/rendu MUSIQUE.wav
```

La musique provisoire est le morceau `prologue` de [tools/musique](../musique/LISEZMOI.md). Pour changer un titre, une
phrase ou un plan : modifier le fichier concerné et relancer. Si une phrase change, reporter aussi le texte dans
[NARRATION.md](../../docs/video/NARRATION.md).
