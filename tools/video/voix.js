// Mesuré sur les prises par voix.py, ne pas modifier à la main. length : durée dite ; cues : [début, sous-titre].
const VOICE = {
  colline: {"length": 8.73, "cues": [[0, "Approchez, et écoutez l’aventure du Clan d’Estain."], [3.79, "Ils escortaient un marchand vers Verdure,"], [5.63, "lorsque soudain retentit le rugissement d’un dragon."]]},
  kobolds: {"length": 11.35, "cues": [[0, "Dans les rues en flammes, des kobolds encerclent une famille."], [4.51, "Bjolnir s’interpose, refuse de tuer, et leur parle si bien que,"], [8.82, "l’un après l’autre, ils jettent leurs lances."]]},
  brume: {"length": 8.7, "cues": [[0, "Au temple, Ellyjobell lève un brouillard si épais que les réfugiés s’échappent"], [4.93, "sous le nez des pillards, et le Clan court aux remparts repousser la bête."]]},
  duel: {"length": 10.81, "cues": [[0, "À l’aube, Langdedrosa réclame un duel contre la vie de ses otages."], [4.03, "Drek’Thar s’avance, se bat jusqu’à s’écrouler,"], [6.89, "et sauve les prisonniers, mais il laisse son honneur dans la poussière."]]},
  camp: {"length": 8.74, "cues": [[0, "La nuit venue, sur une idée de Sislay,"], [2.88, "Darrin se glisse déguisé dans le camp ennemi,"], [5.42, "et les prisonniers s’enfuient entre les tentes en feu."]]},
  revanche: {"length": 4.89, "cues": [[0, "Et quand Drek’Thar retrouve son vainqueur sous la montagne,"], [3.45, "il lui reprend son honneur."]]},
  route: {"length": 7.59, "cues": [[0, "L’or volé, lui, roule vers le nord."], [3.43, "Le Clan se glisse dans la caravane du Culte et la suit jusqu’au fond des marais."]]},
  marais: {"length": 16.2, "cues": [[0, "Là, un peuple d’hommes-lézards partage son repas avec les voyageurs,"], [4.06, "et raconte ses morts :"], [5.98, "les brutaciens le massacrent, et ses maîtres dragons l’ont abandonné."], [10.08, "Le Clan écoute, puis souffle sur sa colère comme on souffle sur des braises,"], [14.29, "jusqu’à ce que chacun prenne les armes."]]},
  naerytar: {"length": 9.27, "cues": [[0, "Cachés dans les caisses du trésor, nos héros passent les portes du château."], [4.81, "Les couvercles sautent, et derrière eux,"], [7.22, "c’est tout un peuple qui se soulève."]]},
  talis: {"length": 16.09, "cues": [[0, "Plus loin, dans la neige, Ellyjobell retrouve enfin Talis,"], [3.83, "qu’elle cherchait depuis Verdure, et qui trahit le Culte."], [7.28, "Drek’Thar et Sislay font leurs adieux,"], [9.87, "Kairon l’occultiste se joint au Clan, et dans un château volant,"], [14.31, "Malar le voleur surgit de l’ombre."]]},
  runes: {"length": 10.62, "cues": [[0, "C’est l’âme d’une morte qui porte ce château au-dessus des nuages."], [4.36, "Bjolnir la reconnaît dans les runes, lui parle,"], [6.72, "et convainc le géant, son époux, de se retourner contre le Culte."]]},
  cor: {"length": 2.49, "cues": [[0, "Alors résonne le cor qui appelle les dragons."]]},
  bassin: {"length": 6.06, "cues": [[0, "Kairon descend dans une crypte, verse son sang dans un bassin vide,"], [4.4, "et le monde se dévoile à ses yeux."]]},
  iceberg: {"length": 13.19, "cues": [[0, "Sous les glaces du Nord, d’autres kobolds servent un dragon blanc."], [4.29, "Bjolnir leur parle, comme à Verdure."], [6.95, "Les premiers avaient jeté leurs lances,"], [9.02, "ceux-ci les lèvent, et le dragon tombe sous les coups de ses propres esclaves."]]},
  sentinelles: {"length": 6.02, "cues": [[0, "Puis vient une forêt empoisonnée, où Malar bondit sur les sentinelles"], [4.42, "avant qu’elles n’aient levé le petit doigt."]]},
  caverne: {"length": 7.51, "cues": [[0, "Le dragon vert s’enfuit, Darrin l’abat,"], [3.37, "la caverne s’écroule, et voilà qu’un vieil arbre reprend vie pour les abriter."]]},
  thay: {"length": 4.31, "cues": [[0, "Et maintenant, les mages rouges de Thay les invitent. Iront-ils ?"]]}
};
