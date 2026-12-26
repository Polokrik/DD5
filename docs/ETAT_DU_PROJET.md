# État du projet

Document de référence sur ce que fait le jeu **aujourd'hui**. À tenir à jour à chaque changement
de fonctionnalité ou de règle. Les instructions de travail sont dans [AGENTS.md](../AGENTS.md).

## Contenu

- **Cinq actes jouables** de l'attaque de Verdure à l'invitation à Thay (fin de la campagne réelle),
  68 scènes plus la mission de sauvetage. Chronique intégrée de 18 chapitres
  ([CHRONIQUE_CAMPAGNE.md](CHRONIQUE_CAMPAGNE.md)).
- **Choix « Chronique »** (ce qui a été joué) et **choix « Et si… »** (parcours alternatif assumé),
  plus des **provocations** humoristiques sans gravité (effet léger, jouables une fois par scène).
- **Diderius et la Mer de Glace** (chapitres 11 à 13) se jouent en neuf scènes, au lieu de trois : statues, mosaïque et golem,
  bassin, repaire des Yuan-ti, navire, village, ventre de l'iceberg, révolte, promesses (`43b-diderius-et-mer-de-glace.js`).
  Source : journal *Rise of Tiamat*, lignes 18 à 157. Les anciennes sauvegardes restent valables : ne jamais supprimer
  l'identifiant d'une observation existante.
- **La Forêt Brumeuse** (chapitres 15 à 17) se joue en neuf scènes, au lieu de quatre : bivouac, Altorn, bois aux toiles,
  temple sous la cascade, dortoir, chambre de Neronvein, tanière, arbre qui revit, retour à Waterdeep
  (`43c-foret-brumeuse.js`). Source : journal *Rise of Tiamat*, lignes 183 à 274. Le comportement de Kairon envers
  Galin reste suggéré.
- **49 scènes étoffées** avec 98 observations facultatives (lecture sans dé ni coût).
- **Bataille finale hypothétique** (acte V) présente dans le code mais masquée aux joueurs :
  `index.html?whatif=1` pour la tester.

## Présentation

- **Livre ouvert** : l'image entière et le récit à gauche, les décisions à droite, toujours visibles.
  Sur téléphone, un bouton collé en bas d'écran mène aux choix.
- **Tout tient dans la fenêtre** (ordinateur) : la page est calée sur la hauteur visible, l'image se réduit sur un portable
  (référence : 13 pouces, 1280 × 710 à 100 %), et seule une colonne trop longue défile. Le dé et les conséquences
  s'affichent dans la colonne des choix, l'action se joue dans l'image (`placeResultPanels`, test `ecran-browser.cjs`).
- **Cartes** : un titre, une phrase d'intention (`src/scripts/46-textes-des-cartes.js`), puis les chances
  de réussite et les conséquences. Aucun vocabulaire de méthode (« checkpoint », « variante ») à l'écran.
- **Décors** : 52 décors, tous passés par la même finition (`79-finition-des-decors.js` : dégradés tramés,
  une source de lumière, bords assombris, grain léger). Scènes ajoutées ou refaites dans
  `78-scenes-manquantes.js` : rue de Verdure, arène d'Elturel, porte des ogres, chambre des runes, assaut de
  Cumulus, tanière du dragon vert, appartements de Mondath, Waterdeep, invitation de Thay, conseil des dragons.
- **Police** : Alegreya et Alegreya Sans, embarquées (licence OFL, `docs/licences/`).

## Règles de jeu

- **Épreuves D20** : personnage, caractéristique, maîtrise, niveau et DD affichés avant le clic;
  un seul tirage conservé. 20 et 1 naturels ne décident que des attaques. Niveaux selon les jalons
  de l'aventure officielle, distincts des valeurs des fiches ([STATISTIQUES_DD5.md](STATISTIQUES_DD5.md)).
- **Un décor par lieu** (`src/scripts/77-decors-par-lieu.js`) : cour de la forteresse (nuit et matin du départ), camp
  évacué, jardin de champignons, antre du tentaculeur, soulèvement de Naerytar, intérieur du pavillon, trésor de
  Glazael. Diderius et la Mer de Glace ont les leurs dans `77b-decors-du-nord.js`, la Forêt Brumeuse dans `77c-decors-de-la-foret.js`. `ART_AFTER` change l'image d'une salle quand l'histoire y avance.
- **Reprises** (`src/scripts/48-reprises.js`) : après une épreuve, la scène dit ce qui est fait et ce qui reste à faire,
  au lieu de raconter l'arrivée une seconde fois. Toute nouvelle épreuve a besoin de sa phrase (test `reprises`).
- **Exploits de la chronique** (`src/scripts/47-exploits-de-la-chronique.js`) : 72 épreuves aux actes III
  et IV, tirées des gestes attribués aux compagnons. L'issue reste celle de la campagne, le dé change la
  manière et le prix. Un exploit réussi aide l'épreuve finale de la scène (+2, +4 au plus). Les combats
  finaux (prêtresse, Arauthator, bivouac, dortoir, dragon vert) blessent en cas d'échec. Bilan par compagnon à la dernière scène.
- **Réactions** (`react` dans une épreuve) : après le geste de l'un, une phrase du conteur dit ce qu'en pense ou ce que
  fait un autre compagnon. C'est de la mise en scène, jamais une citation. Elle disparaît si le compagnon nommé n'est plus là.
- **Surnoms** (`EPITHETS`) : un geste marquant donne un surnom à son auteur, que le dé soit bon ou mauvais; le dernier compte.
  Lisible dans le compte rendu, l'onglet Personnages et le bilan final. Déduit des décisions : rien de plus à sauvegarder.
- **Autres chemins** (`DETOURS`) : quatre « Et si… » du Nord qui mènent à la même suite (ténèbres regardées en face, sommet de
  l'iceberg, livres rendus à Maccath ou laissés à Marfulb).
- **Effets chiffrés** : moral ±10 % par point, alerte ±17 % (alerte du château ±20 %), confiance et
  factions ±5 %. Pastilles vertes ou rouges sur les cartes (réussite / échec), dans le compte rendu et
  dans la barre d'état.
- **Approches** : plusieurs compagnons possibles par scène de décision; une approche ratée est
  épuisée dans la scène; les sorties (« Continuer vers le nord ») sont des choix numérotés.
- **Santé** : actif, blessé, à terre, mort (barre sous les portraits). **Repos** un par chapitre :
  soigne les blessés, jets de mort pour ceux à terre (3 échecs = mort, 3 réussites = stabilisé,
  20 = debout, 1 = deux échecs), puis un événement au D20 (attaque, alerte, nuit calme, aide).
- **Capture et sauvetage** : tant qu'un compagnon est capturé, chaque scène propose de partir à sa
  rescousse (discrétion, force, parlementer); réussite = retour blessé et retour à la scène quittée.
- **Pertes** : pas de remplaçant obligatoire. S'il ne reste que deux compagnons debout, un ancien
  compagnon parti du groupe revient (le plus proche en caractéristiques, pondéré par la classe).
- **Game over** seulement si tous les compagnons présents sont morts; il ramène au dernier choix.
- **Décisions du Clan** : bandeau des trois derniers choix et onglet du journal par chapitre.
- **Ordre et couleur des choix** : le choix joué dans la campagne (`STORY_CHOICES`, ordre du journal) est
  toujours le n° 1, en bleu; puis la sortie qui fait avancer (bleue aussi), les autres approches, les
  « Et si… », les choix farfelus (non signalés comme tels), le repos, et en dernier les retours.
- **Personnages** (onglet du journal) : la compagnie, puis les personnages rencontrés (`NPC_SHEETS`, faits de
  la chronique uniquement), débloqués au chapitre où ils entrent dans l'histoire. Noms, lieux et éléments
  clés en gras dans le récit (`HIGHLIGHT_TERMS`, première occurrence par paragraphe).
- **Voix du conteur** : le texte des scènes, les suites de tous les choix (réussite et échec), les instructions de Nighthill
  et les variantes sont réécrits dans le ton du prologue vidéo. Restent dans l'ancien ton : la bataille finale masquée.

## Rendu

- Livre illustré : décors pixel art 320×200, kit d'ambiance commun (`SCENE_LIFE`), compagnie
  visible au premier plan (désactivable dans Ambiance), sept protagonistes d'après la
  [bible des sprites](references/bible-des-sprites.html), Langdedrosa d'après
  [la référence du MJ](references/langdedrosa-pixel.png), duels avec anticipation, frappe, impact
  et récupération. Verdure en flammes : feu orange contre foudre bleue de Lennithon.
- Animation au temps réel (même vitesse sur tous les écrans), mouvement réduit respecté.
- Son facultatif, coupé par défaut : cinq boucles orchestrales originales (Verdure, route, souterrains,
  Cumulus, Conseil) sur un thème commun, plus le vent, l'eau et les bruitages générés par le navigateur.
  Volume général et volume de la musique séparés. Chaque lieu a sa boucle (`musicFor`, `90-son.js`).
  Partitions et intégration : [tools/musique](../tools/musique/LISEZMOI.md).

## Vidéo du prologue

« Le Clan d'Estain », 2:57, vingt-trois plans en papier découpé, de Verdure à l'invitation à Thay :
[docs/video/rendu](video/rendu/) (version complète, version nue et muette, voix seule, sous-titres `.srt`, images clés). Entièrement
dessinée et animée par code dans [tools/video](../tools/video/LISEZMOI.md). Chaque héros a son coup d'éclat, Kairon
et Malar ont chacun leur arrivée. Une voix de vieux conteur dit la [narration](video/NARRATION.md)
(synthèse locale, Qwen3-TTS, Apache 2.0), sous-titrée en français. La musique est provisoire : le MJ mettra la
sienne au montage. Règles : [brief](video/BRIEF_VIDEO_RESUME.md). Le genre de Talis et de
Rezmir n'est ni montré ni dit (point non tranché).

## Précisions du MJ (canon confirmé)

À respecter dans tout texte. Détails et interviews : [ATELIER_MJ.md](ATELIER_MJ.md),
[campaign-reference.json](campaign-reference.json).

- Groupe de départ : Bjolnir, Ellyjobell, Darrin, Drek'Thar, Sislay. Au pavillon de Talis (journal
  ligne 203), Kairon arrive, Drek'Thar et Sislay partent (« Lunaaz » dans le journal = Sislay).
  Malar (= Malaar) arrive à Cumulus (ligne 226).
- Bjolnir refuse de tuer; il obtient la reddition des kobolds à Verdure et persuade ceux de Cumulus
  de ne pas combattre. À Cumulus, il lit les runes naines, parle à Eskarotha et convainc Blagothkus
  (orgueil des géants, prétention à dominer les dragons, opposition probable d'Eskarotha); il défend
  Glazael et refuse le partage du trésor, que les autres tentent de prendre.
- Révolte des kobolds de l'iceberg : dans la vidéo, Bjolnir la mène, Malar à ses côtés. Dans le jeu, Bjolnir
  tente et Malar obtient leur adhésion, comme au journal (*Rise of Tiamat*, lignes 142-143). Différence
  voulue par le MJ : ne pas aligner l'un sur l'autre.
- Force 17 de Bjolnir et Kairon avant les gantelets : reconstruction validée par le MJ.
- À Naerytar, les aventuriers ont provoqué le soulèvement des hommes-lézards.
- Sislay a eu l'idée d'infiltrer le camp des pillards pour libérer Leosin;
  c'est Darrin qui y est entré, déguisé. Elle se distingue au combat par des flèches bien placées.
- Boule et Bill, dragonnets noirs adoptés par Bjolnir, sont une blague : Easter egg discret
  (deux têtes dans le chariot sur la route), pas un élément mis en avant.
- Biographies : Bjolnir et Ellyjobell d'après les textes des joueurs; celle de Drek'Thar est en
  réécriture par son joueur; Sislay n'a pas de biographie.

## Suite

- Pixel art : rien en attente. L'apparence des sept protagonistes convient au MJ, ne pas les redessiner sans demande.
- D'autres embranchements du type « sauvetage » (au-delà de la capture), selon les retours du MJ.
- Relire avec les joueurs les réactions et les surnoms : ils sont de la main du conteur, pas du journal.
- Actes III et IV : le découpage est fini. Avant d'en ajouter, faire jouer un joueur et noter où il décroche.
- Vidéo : voix choisie par le MJ (la troisième, solennelle); prononciation des noms à valider à l'écoute; musique définitive ajoutée par lui au montage.
- Musique du jeu : à écouter et valider par le MJ.
- Continuer les interviews du MJ par petites scènes; rien après l'invitation à Thay comme joué.

## Limites connues

- Plusieurs scènes de chronique restent linéaires (un choix principal plus repos et « faire le point »).
- Les sprites des protagonistes ont reçu une passe de détail (`SPRITE_DETAILS` : casque et barbe tressée de
  Bjolnir, épaulières et défenses de Drek'Thar, carquois de Sislay, queue de Kairon, liserés de Malar, coins
  de contour adoucis) mais restent moins fins que Langdedrosa.
- Les lanceurs Windows et Mac ne sont pas testés automatiquement : à vérifier sur chaque système.
