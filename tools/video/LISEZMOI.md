# Vidéo du prologue

« Le Clan d'Estain », 2:55, en papier découpé. Tout est dessiné par code, sans image extérieure.

- `papier.js` : le moteur (papier, ombres, bords déchirés), les sept héros articulés, le dragon, les petits rôles.
- `plans.js` : les vingt-trois plans, dans l'ordre, et leurs durées (`LENGTHS`), calées sur la voix. `PACE` règle le rythme
  à l'intérieur d'un plan.
- `titres.js` : les titres à l'écran (`TITLES`), la narration (`NARRATION`) et le dessin des sous-titres.
- `voix.py` : dit les phrases (`dire`), puis les mesure et les découpe en sous-titres (`caler`). Tout se passe en local.
- `voix.js` : durées et sous-titres mesurés par `voix.py`. `voix/` : le timbre de référence, les prises brutes et finies.
- `rendre.cjs` : le rendu et l'assemblage. `page.html` ouvre les mêmes dessins dans un navigateur.

Refaire la vidéo (environ 10 minutes, ffmpeg et Playwright requis; la musique est facultative) :

```bash
NODE_PATH=$(npm root -g) node tools/video/rendre.cjs docs/video/rendu MUSIQUE.wav
```

La musique provisoire est le morceau `prologue` de [tools/musique](../musique/LISEZMOI.md), joué deux fois avec un fondu et
ralenti de 4 % pour tenir jusqu'au titre final. Pour changer un titre
ou un plan : modifier le fichier concerné et relancer. Pour changer une phrase : la modifier dans `titres.js`, lancer
`python tools/video/voix.py dire PLAN`, puis `python tools/video/voix.py caler`, ajuster `LENGTHS` si la durée a bougé,
et reporter le texte dans [NARRATION.md](../../docs/video/NARRATION.md).
