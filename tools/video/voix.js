// Mesuré sur les prises par voix.py, ne pas modifier à la main. length : durée dite ; cues : [début, sous-titre].
const VOICE = {
  colline: {"length": 8.47, "cues": [[0, "Approchez, et écoutez l’aventure du Clan d’Estain."], [3.59, "Ils escortaient un marchand vers Verdure,"], [5.55, "lorsque soudain retentit le rugissement d’un dragon."]]},
  kobolds: {"length": 11.46, "cues": [[0, "Dans les rues en flammes, des kobolds encerclent une famille."], [4.48, "Bjolnir s’interpose, refuse de tuer, et leur parle si bien que,"], [8.96, "l’un après l’autre, ils jettent leurs lances."]]},
  brume: {"length": 8.77, "cues": [[0, "Au temple, Ellyjobell lève un brouillard si épais que les réfugiés s’échappent"], [4.86, "sous le nez des pillards, et le Clan court aux remparts repousser la bête."]]},
  duel: {"length": 11.26, "cues": [[0, "À l’aube, Langdedrosa réclame un duel contre la vie de ses otages."], [4.31, "Drek’Thar s’avance, se bat jusqu’à s’écrouler,"], [7.85, "et sauve les prisonniers, mais il laisse son honneur dans la poussière."]]},
  camp: {"length": 8.54, "cues": [[0, "La nuit venue, sur une idée de Sislay,"], [3.01, "Darrin se glisse déguisé dans le camp ennemi,"], [5.36, "et les prisonniers s’enfuient entre les tentes en feu."]]},
  revanche: {"length": 4.83, "cues": [[0, "Et quand Drek’Thar retrouve son vainqueur sous la montagne,"], [3.36, "il lui reprend son honneur."]]},
  route: {"length": 7.83, "cues": [[0, "L’or volé, lui, roule vers le nord."], [3.77, "Le Clan se glisse dans la caravane du Culte et la suit jusqu’au fond des marais."]]},
  marais: {"length": 15.9, "cues": [[0, "Là, un peuple d’hommes-lézards partage son repas avec les voyageurs,"], [3.91, "et raconte ses morts :"], [5.77, "les brutaciens le massacrent, et ses maîtres dragons l’ont abandonné."], [9.83, "Le Clan écoute, puis souffle sur sa colère comme on souffle sur des braises,"], [13.76, "jusqu’à ce que chacun prenne les armes."]]},
  naerytar: {"length": 8.94, "cues": [[0, "Cachés dans les caisses du trésor, nos héros passent les portes du château."], [4.46, "Les couvercles sautent, et derrière eux,"], [6.79, "c’est tout un peuple qui se soulève."]]},
  talis: {"length": 15.61, "cues": [[0, "Plus loin, dans la neige, Ellyjobell retrouve enfin Talis,"], [3.92, "qu’elle cherchait depuis Verdure, et qui trahit le Culte."], [7.39, "Drek’Thar et Sislay font leurs adieux,"], [9.71, "Kairon l’occultiste se joint au Clan, et dans un château volant,"], [13.59, "Malar le voleur surgit de l’ombre."]]},
  runes: {"length": 11.07, "cues": [[0, "C’est l’âme d’une morte qui porte ce château au-dessus des nuages."], [3.88, "Bjolnir la reconnaît dans les runes, lui parle,"], [6.52, "et convainc le géant, son époux, de se retourner contre le Culte."]]},
  cor: {"length": 2.46, "cues": [[0, "Alors résonne le cor qui appelle les dragons."]]},
  bassin: {"length": 6.02, "cues": [[0, "Kairon descend dans une crypte, verse son sang dans un bassin vide,"], [4.24, "et le monde se dévoile à ses yeux."]]},
  iceberg: {"length": 14.15, "cues": [[0, "Sous les glaces du Nord, d’autres kobolds servent un dragon blanc."], [4.65, "Bjolnir leur parle, comme à Verdure."], [7.97, "Les premiers avaient jeté leurs lances,"], [10.03, "ceux-ci les lèvent, et le dragon tombe sous les coups de ses propres esclaves."]]},
  sentinelles: {"length": 6.5, "cues": [[0, "Puis vient une forêt empoisonnée, où Malar bondit sur les sentinelles"], [4.34, "avant qu’elles n’aient levé le petit doigt."]]},
  caverne: {"length": 7.61, "cues": [[0, "Le dragon vert s’enfuit, Darrin l’abat,"], [3.33, "la caverne s’écroule, et voilà qu’un vieil arbre reprend vie pour les abriter."]]},
  thay: {"length": 4.0, "cues": [[0, "Et maintenant, les mages rouges de Thay les invitent. Iront-ils ?"]]}
};
