# Vidéo du prologue

« Le Clan d'Estain », 1 min 28, en papier découpé. Tout est dessiné par code, sans image extérieure.

- `papier.js` : le moteur (papier, ombres, bords déchirés), les sept héros articulés, le dragon, les décors communs.
- `plans.js` : les treize plans, leurs temps (`CUTS`) et le texte (`TEXTS`).
- `ambiances.py` : la couche sonore discrète (feu, tonnerre, vent, lames, glace) posée sur la musique.
- `rendre.cjs` : le rendu et l'assemblage. `page.html` ouvre les mêmes dessins dans un navigateur.

Refaire la vidéo (environ 7 minutes, ffmpeg et Playwright requis) :

```bash
python tools/video/ambiances.py MUSIQUE.wav bande-son.wav
NODE_PATH=$(npm root -g) node tools/video/rendre.cjs docs/video/rendu bande-son.wav
```

La musique est le morceau `prologue` de [tools/musique](../musique/LISEZMOI.md). Pour changer un texte ou un
plan : modifier `plans.js` et relancer. Pour ajouter la voix : partir de la version sans texte et du `.srt`.
