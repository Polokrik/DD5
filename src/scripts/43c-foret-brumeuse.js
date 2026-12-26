    // ───────────────────────── La Forêt Brumeuse, salle par salle ─────────────────────────
    // Les chapitres 15 à 17 tenaient en trois résumés. Cinq scènes de plus, tirées du journal (Rise of Tiamat, lignes 183 à 262).
    // Même forme que 43b : la salle et ses choix ici, ses épreuves dans 47, ses reprises dans 48, ses décors dans 77c.
    const FOREST_ROOMS = {
      forest_bivouac: { title: 'La route de la forêt', chapter: 15,
        options: [{ id: 'bivouac-tenir', label: 'Tenir le camp contre les cultistes et le jeune dragon bleu', onSuccess: { gotoRoom: 'misty_forest_chronicle' } }] },
      tangled_woods: { title: 'La forêt qui rétrécit', chapter: 15,
        options: [{ id: 'foret-temple', label: 'Entrer dans le temple derrière la cascade', repeatable: true, onSuccess: { gotoRoom: 'neronvein_chronicle' },
          intent: 'La piste traverse les toiles et mène à une cascade; un temple se cache derrière.' }] },
      cult_dormitory: { title: 'Le dortoir des cultistes', chapter: 16,
        options: [{ id: 'dortoir-bagarre', label: 'Traverser le groupe de cultistes avec les deux elfes', onSuccess: { gotoRoom: 'neronvein_chamber' } }] },
      neronvein_chamber: { title: 'La chambre de Neronvein', chapter: 16,
        options: [{ id: 'foret-affrontement', label: 'Prendre le passage secret vers la tanière du dragon', repeatable: true, onSuccess: { gotoRoom: 'neronvein_battle' },
          intent: 'Le passage part de la chambre et débouche dans la caverne où attend Neronvein.' }] },
      reborn_tree: { title: 'L’arbre qui revit', chapter: 17,
        options: [{ id: 'arbre-altorn', label: 'Annoncer la mort du dragon au village elfe, puis rentrer à Waterdeep', repeatable: true, onSuccess: { gotoRoom: 'thay_invitation' },
          intent: 'Le village apprend qu’il est sauvé. Retour à Waterdeep, où attend Melandrach.' }] }
    };
    Object.entries(FOREST_ROOMS).forEach(([id, room]) => { rooms[id] = { id, objects: [], exits: {}, ...room }; });

    Object.assign(BOOK_EXPANSION.rooms, {
      forest_bivouac: {
        paragraphs: [
          'Le roi Melandrach ne veut plus que l’on enquête dans la Forêt Brumeuse. Son fils Alagardas, lui, est venu le demander. Allez jusqu’au village d’Altorn, dit-il au Clan, et trouvez Galin, qui en est le gardien.',
          'La nuit tombe avant que l’on voie les arbres. Une moitié du Clan plante une tente et s’allonge dans l’herbe pour regarder les étoiles. L’autre moitié dresse une palissade et une tour de guet. Chacune trouve que l’autre exagère.',
          'Du haut de la tour, on voit alors bouger l’herbe. Des cultistes rampent vers le camp, et derrière eux avance un jeune dragon bleu, encore petit, et déjà de mauvaise humeur. Ils se croient très discrets. Il reste donc un instant, un seul, pour les attaquer avant qu’ils n’attaquent.'
        ],
        observations: [
          { id: 'bivouac-camp', title: 'Faire le tour du camp', source: riseOfTiamat('184'),
            paragraphs: ['D’un côté, la tente penche, et quelqu’un a déjà retiré ses bottes. De l’autre, on a taillé des pieux, creusé un fossé et réparti les tours de garde. On dirait que deux armées campent ici, dont une en vacances. C’est pourtant le même Clan.'] },
          { id: 'bivouac-alagardas', title: 'Repenser à la demande d’Alagardas', source: riseOfTiamat('172, 183 et 189'),
            paragraphs: ['Le roi des elfes a envoyé des troupes garder ses terres, et il voudrait que l’on n’en parle plus. Son propre fils passe derrière son dos pour chercher de l’aide. Quand un prince préfère s’adresser à des inconnus plutôt qu’à son père, c’est que la forêt va très mal.'] }
        ],
        source: riseOfTiamat('183:186')
      },
      misty_forest_chronicle: {
        paragraphs: [
          'Le paysage se ternit à chaque pas. Puis vient Altorn, bâti sur deux étages dans les grands arbres, avec son temple et ses passerelles, et l’on voit de loin qu’il est arrivé malheur. Un dragon vert est passé.',
          'Il a tué le prêtre, il a tué la femme de Galin, le gardien du village, et tant d’autres avec eux. Il n’a rien volé. Les villages d’alentour ont connu le même sort, et les villes, pas une égratignure.',
          'Galin répond à peine aux questions, et regarde ailleurs. Son corbeau, lui, ne quitte pas Ellyjobell des yeux, comme s’il attendait qu’elle l’interroge.'
        ],
        observations: [
          { id: 'altorn-degats', title: 'Observer ce que l’attaque a laissé derrière elle', source: riseOfTiamat('187:190'),
            paragraphs: ['On a tout brisé, et rien emporté. Un dragon qui vole de l’or, le Clan connaît, et cela se comprend. Un dragon qui passe devant sans le regarder, voilà qui empêche de dormir : il était venu pour autre chose.'] },
          { id: 'galin-corbeau', title: 'Remarquer le corbeau de Galin', source: riseOfTiamat('191'),
            paragraphs: ['L’oiseau ouvre le bec, le referme, et regarde son maître avant de regarder Ellyjobell. Un corbeau ne sait pas mentir. Il ne sait pas non plus se taire bien longtemps, pour peu que l’on parle sa langue.'] }
        ],
        source: riseOfTiamat('187:195')
      },
      tangled_woods: {
        paragraphs: [
          'La forêt est malade. Les feuilles pendent, la sève sent mauvais, et l’on marche longtemps sans entendre un oiseau. Puis un cri monte entre les troncs : une vieille femme appelle à l’aide. Bjolnir court déjà.',
          'On marche encore des heures, on monte le camp, et il ne se passe rien, ce qui ne rassure personne. Au matin, les arbres semblent s’être rapprochés. On jurerait que la forêt rétrécit autour du Clan, et qu’elle pourrit en même temps.',
          'Viennent alors les toiles d’araignées. Elles pendent de branche en branche, l’air colle à la peau, et certains fils filent si droit vers le cœur des bois qu’on devine qu’une oreille est posée à l’autre bout. Pour se donner du courage, on se dispute : les animaux ont-ils une âme ?'
        ],
        observations: [
          { id: 'bois-nuit', title: 'Écouter la nuit', source: riseOfTiamat('201:203'),
            paragraphs: ['Rien ne bouge, rien ne crie, et c’est bien ce qui tient tout le monde éveillé. À chaque relève, celui qui se couche jure que les arbres étaient plus loin tout à l’heure. Au matin, on compte les compagnons. Ils y sont tous. On n’ose pas compter les arbres.'] },
          { id: 'bois-fils', title: 'Suivre un fil du regard', source: riseOfTiamat('204:206'),
            paragraphs: ['Presque toutes ces toiles servent à prendre, et celles-là collent. Mais quelques fils sont tendus autrement : ils vibrent au moindre souffle, et ils vont tous vers le centre. Quelqu’un a accroché une sonnette à travers la forêt, et il attend qu’on la tire.'] }
        ],
        source: riseOfTiamat('197:207')
      },
      neronvein_chronicle: {
        paragraphs: [
          'En contrebas, des sentinelles gardent l’entrée du temple, et l’une d’elles est un noble elfe. On voudrait savoir ce qu’il fait là. Malar, lui, ne se pose pas de questions. Il mesure la distance.',
          'Plus loin s’étend un lac, d’où semble s’échapper une masse sombre. Au milieu se dresse une statue couverte de crasse. Bjolnir s’arrête net : c’est Eldath, sa déesse, et personne n’a pris soin d’elle depuis bien longtemps.',
          'Au sud-ouest, Malar a senti la présence de trois géants. Et quelque part au bout du temple, des elfes sont enfermés, au milieu des cultistes. Il faudra passer sous le nez des uns, trouver les autres, et surtout les faire sortir.'
        ],
        observations: [
          { id: 'temple-statut', title: 'Regarder la statue au milieu du lac', source: riseOfTiamat('216:220'),
            paragraphs: ['La crasse a mangé les traits, mais Bjolnir n’a pas besoin de les voir. Autour du socle, l’eau remue, et il n’y a pas de vent. On dirait que la statue ne décore pas ce lac : elle le surveille.'] },
          { id: 'temple-geants', title: 'Écouter les trois géants', source: riseOfTiamat('217, 221 et 222'),
            paragraphs: ['Ils sont trois, et ils se disputent pour six. Quand l’un d’eux se tait, sa voix continue, et l’on finit par comprendre : chacun a deux têtes, et aucune n’est du même avis que sa voisine. Ce sont des ettins. Avec un peu d’aide, cela pourrait durer.'] }
        ],
        source: riseOfTiamat('208:222')
      },
      cult_dormitory: {
        paragraphs: [
          'Au nord-est, deux grandes salles sont pleines de cultistes. La moitié dort. L’autre moitié ne dort pas, et c’est elle qui pose problème, car le matériel des elfes se trouve au bout du couloir, derrière tout ce monde.',
          'On réfléchit longtemps, puis l’on devient invisible, ou bien l’on devient autre chose : Ellyjobell choisit la souris. Tout le monde se glisse entre les lits en retenant son souffle. Tout le monde, sauf le marteau de Bjolnir, qui heurte un montant et sonne comme une cloche.',
          'Un cultiste ouvre un œil.'
        ],
        observations: [
          { id: 'dortoir-dormeurs', title: 'Compter les dormeurs', source: riseOfTiamat('226'),
            paragraphs: ['On compte les bottes au pied des lits, ce qui est plus sûr que de compter les têtes. Il y en a beaucoup trop. Endormis, ces gens ont l’air de n’importe qui, et l’un d’eux serre son oreiller. Il vaudrait mieux qu’il continue.'] },
          { id: 'dortoir-cheffe', title: 'Regarder l’épée de la cheffe', source: riseOfTiamat('234'),
            paragraphs: ['La cheffe des cultistes porte une longue épée, et cette épée n’est pas vide. Quand on l’observe assez longtemps, on voit remuer quelque chose dans la lame. Ce sont des âmes, et il y en a plusieurs. Chacun se promet de ne pas aller leur tenir compagnie.'] }
        ],
        source: riseOfTiamat('225:240')
      },
      neronvein_chamber: {
        paragraphs: [
          'Le couloir du sud mène à une chambre, et c’est sans doute celle de Neronvein. Il y a là un journal, un coffre, une amulette et une pierre noire gravée. Personne ne monte la garde, ce qui n’est jamais bon signe.',
          'Ellyjobell va droit vers le journal. Malar va droit vers le coffre. Kairon regarde la pierre, et l’on jurerait que la pierre lui rend son regard.',
          'Derrière l’un de ces murs, un passage descend vers le dragon. Il n’y a plus qu’à le trouver, et à se retenir de toucher à tout. Le Clan n’a jamais su se retenir.'
        ],
        observations: [
          { id: 'chambre-amulette', title: 'Examiner l’amulette', source: riseOfTiamat('247'),
            paragraphs: ['Elle porte les symboles de Khyber, un ancien clan de druides. Ces gens-là soignaient les forêts. On se demande ce que leur amulette fait chez un elfe qui empoisonne la sienne, et l’on ne trouve aucune réponse qui fasse plaisir.'] },
          { id: 'chambre-mur', title: 'Sonder les murs', source: riseOfTiamat('238 et 249'),
            paragraphs: ['On frappe le mur, une pierre après l’autre. Le premier sonne plein, le deuxième aussi. Le troisième répond, et un filet d’air passe au ras du sol. Il est tiède, et il sent le dragon.'] }
        ],
        source: riseOfTiamat('241:249')
      },
      neronvein_battle: {
        paragraphs: [
          'Neronvein accueille le Clan avec tout le mépris qu’un prince peut réunir. Il a un mot pour chacun, et aucun n’est aimable. On le croyait seul devant son trésor, et il prend grand plaisir à les laisser croire.',
          'Alors l’obscurité remue au fond de la caverne, et le dragon vert déplie ses ailes. Des serviteurs surgissent des deux côtés. Le Clan a cherché cette bête de village en village; la voilà enfin, et elle est immense.',
          'Dehors, des elfes courent vers les leurs. S’ils doivent rester libres, il faut que le dragon ne quitte jamais cette caverne. Les compagnons se serrent les uns contre les autres, et chacun cherche ce qu’il lui reste de force.'
        ],
        observations: [
          { id: 'caverne-masque', title: 'Se rappeler ce que révélait le journal de Neronvein', source: riseOfTiamat('236, 243 et 244'),
            paragraphs: ['Le masque n’est plus ici : il voyage vers Severin, s’il n’est pas déjà arrivé. On ne se bat donc pas pour un trésor, ni pour un masque. On se bat pour une forêt, et cela change la façon de tenir une épée.'] },
          { id: 'caverne-autel', title: 'Regarder par où l’on est entré', source: riseOfTiamat('249:250'),
            paragraphs: ['Derrière le Clan, il y a le petit autel de Fenmarel Mestarine, puis le passage, puis la chambre. C’est le seul chemin que l’on connaisse pour ressortir. Il est étroit, il est loin, et tout le monde vient d’y penser en même temps.'] }
        ],
        source: riseOfTiamat('249:252')
      },
      reborn_tree: {
        paragraphs: [
          'Le vieil arbre se redresse, étend ses branches au-dessus des compagnons et retient la montagne. Les pierres pleuvent tout autour, et pas une ne passe. Quand la poussière retombe, le bois mort est redevenu vivant, et le Clan aussi, à peu de chose près.',
          'Le dragon vert gît sous les décombres, et son trésor brille un peu partout. Il faudrait se recueillir, penser à la forêt, remercier l’arbre. On le fera, c’est promis, dès que les sacs seront pleins.',
          'Parmi les pierres repose l’épée de Neronvein, et elle a gardé quelque chose du dragon. Plus haut, un village attend de savoir s’il peut de nouveau dormir.'
        ],
        observations: [
          { id: 'arbre-ecorce', title: 'Poser la main sur l’écorce', source: riseOfTiamat('255'),
            paragraphs: ['Elle est tiède. Tout à l’heure, on la croyait morte, comme le reste de la forêt. Quelque chose remonte lentement sous le bois, des racines vers les branches, et l’on comprend que ce n’est pas seulement un arbre qui se réveille.'] },
          { id: 'arbre-tresor', title: 'Regarder le trésor du dragon', source: riseOfTiamat('250 et 256'),
            paragraphs: ['L’or a coulé entre les pierres, et il y en a jusque dans les racines. Le dragon l’avait rangé avec soin, en un seul tas, au fond de la salle. Il ne reconnaîtrait plus rien, et dans un moment, il n’y aura plus grand-chose à reconnaître.'] }
        ],
        source: riseOfTiamat('254:257')
      },
      thay_invitation: {
        paragraphs: [
          'La forêt respire de nouveau, et Waterdeep a des nouvelles. Talis a rendu les armes et attend son jugement. Le roi Melandrach reçoit le Clan et le remercie : ses troupes n’ont plus de dragon à guetter, et pourront marcher ailleurs. Reste ce que demandent les dragons métalliques, et ce n’est pas une petite chose. Un roi doit s’incliner.',
          'On croit pouvoir souffler, mais Leosin vient chercher les compagnons. Le Conseil a reçu une lettre de Thay, le pays des mages rouges. Une de leurs factions, menée par Rath Modar, combat pour le Culte, et voici que Nyh Ilmichh, au nom de Szass Tam, propose une rencontre sur le plateau de Thay. Lady Silverhand voudrait que le Clan parle pour le Conseil, ou du moins qu’il escorte ceux qui parleront.',
          'Personne ne se bouscule pour accepter. Mais sous l’une des robes rouges, Darrin a reconnu un visage : Islabus Gloomward d’Athkatla, qui fut son maître. Iront-ils ? Leur réponse et leur voyage restent à écrire.'
        ],
        observations: [
          { id: 'thay-demandes', title: 'Peser ce que demande Lady Silverhand', source: `${riseOfTiamat('266:272')}; confirmation du MJ : campagne arrêtée à cette invitation`,
            paragraphs: ['Elle propose deux rôles, et les deux font frémir. Parler pour le Conseil, c’est répondre de chaque mot devant une liche. Escorter ceux qui parlent, c’est répondre de leur vie. Elle attend, les mains croisées. Dans le Clan, on regarde beaucoup ses bottes.'] },
          { id: 'thay-factions', title: 'Comprendre qui commande à Thay', source: riseOfTiamat('268:274'),
            paragraphs: ['Les mages rouges ne sont pas d’accord entre eux. Rath Modar et les siens ont rejoint le Culte, et Szass Tam, la liche qui règne sur Thay, voudrait négocier. Il n’est pas devenu gentil. Il a peur, ce qui est très différent, et peut-être plus solide.'] }
        ],
        source: `${riseOfTiamat('259:274')}; confirmation du MJ dans cette conversation`
      }
    });

    Object.assign(BOOK_EXPANSION.actions, {
      'bivouac-tenir': { successTitle: 'Ellyjobell est encore debout', success: [
        'La foudre tombe, le feu roule, les explosifs sautent, et la belle palissade ne sert bientôt plus à rien. Le jeune dragon bleu crache au milieu de tout cela. L’un après l’autre, les compagnons s’écroulent. Quand la fumée se lève, une seule silhouette tient encore debout au milieu du camp, et elle n’est pas bien grande.',
        'C’est Ellyjobell. Elle regarde à gauche, elle regarde à droite, et il n’y a plus un ennemi nulle part. Alors elle va de l’un à l’autre, relève ceux qui veulent bien se relever, et gronde ceux qui ne veulent pas. On a gagné, dit quelqu’un, allongé sur le dos. Au matin, le Clan reprend la route d’Altorn, en boitant.'] },
      'altorn-bois': { successTitle: 'Altorn sait, et la forêt se referme', success: [
        'Il faut dire la vérité au prince, et elle est cruelle : pour sauver Altorn, Galin a livré les autres villages au dragon. Un homme masqué accompagnait la bête, et il devait venir des marais, vers le sud-est. Le village entend tout. Personne ne crie, et c’est pire.',
        'Le Clan ne reste pas pour voir la suite. Il ramasse ses affaires et s’enfonce sous les arbres, et la forêt se referme derrière lui comme une porte que l’on pousse doucement.'] },
      'foret-temple': { successTitle: 'Le Clan passe derrière la cascade', success: [
        'On écarte la dernière toile, et voici une cascade, qui tombe dans un bassin dont personne ne voit le fond. Derrière le rideau d’eau, un temple respire une brume verte. Il a dû être beau, autrefois.',
        'Sur les poitrines, les amulettes de la vieille femme se mettent à frémir. Elles étaient là pour cacher le Clan aux bêtes du dragon, et si elles se réveillent, c’est que les bêtes ne sont pas loin. On baisse la tête, on passe sous l’eau, et l’on retient son souffle.'] },
      'temple-prisonniers': { successTitle: 'Les elfes relèvent la tête', success: [
        'La porte est ouverte. Derrière, des elfes sont assis le long des murs, et pas un n’a essayé de sortir. Bjolnir entre, pose son marteau, et parle. Il parle de leur forêt, de ce dragon que l’on peut vaincre, et de cette porte qui est juste là. Il parle comme on tend la main.',
        'Quand il se tait, un elfe se lève, puis un autre. Ils veulent bien s’enfuir, et même surveiller la sortie. Mais ils n’iront pas loin les mains vides, et leurs armes sont au nord, chez les cultistes. Le Clan repart les chercher, et contourne une seconde fois les ettins, qui n’ont toujours pas fini.'] },
      'dortoir-bagarre': { successTitle: 'Deux prisonniers, et beaucoup de réponses', success: [
        'Évidemment, cela finit en bagarre. Les lits volent, la cheffe tire sa longue épée, et le mage et le chevalier elfes règlent leurs comptes en même temps que le Clan. Quand le calme revient, il ne reste que deux cultistes pour répondre aux questions. Ils répondent très vite.',
        'Neronvein est un prince elfe, le propre fils du roi Melandrach, et il méprise son père. Il garde des esclaves par plaisir, il veut ruiner les terres des siens, et depuis quelque temps, il semble se détourner de Tiamat. Son masque a quitté les lieux. Mais un passage secret part de sa chambre et descend jusqu’à la tanière du dragon. On laisse les deux bavards sous la garde des elfes, et l’on prend le couloir du sud.'] },
      'foret-affrontement': { successTitle: 'Le passage descend vers le dragon', success: [
        'Un pan de mur s’efface. On descend, on se tait, et l’on débouche dans une petite salle où se dresse un autel. Il est dédié à Fenmarel Mestarine, qui veille sur les elfes bannis. On se demande combien de fois un prince s’est agenouillé ici.',
        'La salle suivante est immense. Un elfe y attend, seul, devant un tas d’or. Il regarde entrer le Clan, et il n’a pas l’air surpris.'] },
      'foret-retour': { successTitle: 'Le dragon vert s’abat, et la caverne avec lui', success: [
        'La caverne s’emplit de brume et de cris. Neronvein tombe, frappé par le sort de son propre dragon. Alors la bête comprend que la partie est perdue, et déploie ses ailes pour fuir. Darrin ne l’entend pas ainsi. Il lance un sort, puis un autre, puis tout ce qui lui reste, et le grand dragon vert s’abat dans un fracas de fin du monde.',
        'La voûte se fend. Des blocs entiers se détachent, et l’on n’a plus le temps de courir. On se couche, on ferme les yeux, on attend. Et derrière les compagnons, dans le noir, un vieil arbre que l’on croyait mort remue ses racines.'] },
      'arbre-altorn': { successTitle: 'Un village qui peut dormir', success: [
        'Le Clan remonte vers le village elfe, blanc de poussière, les sacs très lourds. On voudrait lui demander d’où vient ce bruit de pièces, et l’on n’ose pas. Le dragon est mort, annonce-t-il. Il faut le répéter trois fois avant que quelqu’un se permette de sourire.',
        'La forêt mettra longtemps à guérir, mais elle peut enfin commencer. Quelque part sous les arbres, un botaniste sait ce qu’il lui reste à faire. Le Clan, lui, repart pour Waterdeep, où un roi l’attend. Il faudra lui parler de dragons, d’excuses, et de son fils.'] },
      'thay-conseil': { successTitle: 'L’invitation de Thay', success: [
        'Un roi qui s’inclinera si un autre roi s’incline, une lettre de Thay, une demande de Lady Silverhand, et la peur de Szass Tam. Le Clan pose tout cela sur la table et se tait.',
        'Avant de répondre, il est bon de regarder autour de soi, et de compter ses amis. La suite tient sur des pages que personne n’a encore écrites.'] }
    });
