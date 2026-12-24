    // ───────────────────────── Reprises ─────────────────────────
    // Quand le Clan revient dans une scène après une épreuve, le conteur ne raconte pas l'arrivée une seconde fois :
    // il dit ce qui vient d'être fait, puis ce qui reste à faire, puis où mène la route.
    // Format : épreuve: [une fois passée, tant qu'elle reste à faire]. La phrase doit rester vraie, que le dé ait été bon ou mauvais.
    const REPRISES = {
      elturel_road: {
        'ex-ogres-peage': ['Les ogres ont eu leur péage, et les chariots roulent de nouveau.', 'Deux ogres barrent toujours la route et tendent la main.'],
        'ex-dragonnets': ['Boule et Bill dorment enfin, le ventre plein.', 'Dans leur caisse, Boule et Bill réclament qu’on s’occupe d’eux.'],
        suite: 'Au bout de la plaine, ce second soleil brille sur Elturel, et Leosin y attend le Clan.'
      },
      elturel_tournament: {
        'ex-gideon': ['Bjolnir a battu Gideon, et l’on répète son nom jusque dans les ruelles.', 'Gideon, le champion, fait craquer ses épaules et cherche Bjolnir du regard.'],
        'ex-epreuve-magie': ['Darrin a remporté l’épreuve de magie, et le favori n’en revient pas.', 'L’épreuve de magie va s’ouvrir, et Darrin s’échauffe les doigts, ce qui inquiète ses voisins.'],
        'ex-paris': ['Drek’Thar s’est laissé tomber en demi-finale, et recompte ses pièces à l’écart.', 'Drek’Thar, lui, étudie de près le tableau des paris.'],
        'ex-archerie': ['Sislay a tiré ses flèches, puis s’en est allée sans attendre les juges.', null],
        suite: 'Dans les gradins, Leosin et Ontharr Frume n’ont rien manqué. Leur mission est prête : une caravane du Culte quittera bientôt Baldur’s Gate.'
      },
      northern_road: {
        'ex-chevaux': ['Les chevaux ne craignent plus le fouet, et leur maître évite Ellyjobell.', 'Un peu plus loin, un noble fouette ses chevaux, et Ellyjobell serre les poings.'],
        'ex-perytons': ['Les pérytons sont repartis vers les nuages, moins nombreux qu’à l’aller.', 'Des ombres à bois de cerf tournent au-dessus des chariots, de plus en plus bas.'],
        suite: 'Le convoi reprend sa route vers le nord. Le trésor du Culte roule à quelques pas, et mieux vaut ne pas le regarder trop longtemps.'
      },
      carnath_roadhouse: {
        'ex-querelle': ['Dans la salle, les bancs sont revenus à leur place, et chacun boit en surveillant l’autre.', 'Dans la salle, un cultiste provoque encore Drek’Thar, et les mains descendent vers les armes.'],
        'ex-sous-sol': ['On sait maintenant qui travaillait sous le plancher : des hommes-lézards, qui emportent l’or par un tunnel.', 'Sous le plancher, on déplace quelque chose de lourd, avec des pas mouillés.'],
        'ex-interrogatoire': ['Les prisonniers ont parlé, et le trésor a désormais une adresse : Naerytar.', 'Quatre prisonniers savent où part le trésor, et se demandent ce que le Clan va faire d’eux.'],
        suite: 'Au fond de la réserve, le tunnel souffle une odeur de marécage. Il n’y a pas d’autre route vers l’or.'
      },
      naerytar_swamp: {
        'ex-marais': ['Le marais est derrière eux, et les longues-maisons ont ouvert leurs portes. Sous les nattes, les armes prises aux brutaciens attendent des mains.', null],
        suite: 'Les hommes-lézards ne parlent plus de leurs morts, ils parlent du château. Il faut y entrer avant que toute la garnison ne soit debout, et quelqu’un propose des caisses.'
      },
      portal_chamber: {
        'ex-deux-sorts': ['Darrin est revenu de la chambre piégée avec ses deux sorts, et refuse de dire combien de fois il a eu peur.', null],
        suite: 'Le cercle attend dans la pierre humide. Le mot est sur le papier, et le trésor est de l’autre côté. On peut s’élancer, recopier les signes, ou veiller à ce que nul ne suive.'
      },
      hunting_lodge: {
        'ex-gargouilles': ['Les gargouilles ne tourneront plus jamais la tête : il n’en reste que des éclats dans la neige, et la porte est ouverte.', 'Dehors, sur le toit, des gargouilles guettent encore ceux qui voudront ressortir.'],
        'ex-talis': ['Talis a choisi, et trahi le Culte. Le Clan emporte une bannière à cinq bandes, deux mots de passe, et des noms que l’on ne prononce pas à voix haute.', 'Dans les cuisines, des cultistes bavardent, et l’un d’eux prononce un nom : Talis. Ellyjobell s’arrête net. Ce nom, elle le cherche depuis Verdure.'],
        suite: 'Kairon, l’occultiste, a pris son bâton : il part avec la compagnie. Drek’Thar et Sislay, eux, regardent déjà un autre chemin, et chacun repousse le moment de se dire adieu.'
      },
      skyreach_castle: {
        'ex-marchand': ['Le marchand de la taverne a dit à Kairon tout ce qu’il savait du château, de ses gardes et de son pont-levis.', null],
        suite: 'À bord, le sol tremble encore, et la terre a disparu sous les nuages. Dans un recoin où personne ne vient, Malar, voleur de son état, attend que l’on se décide à lui parler.'
      },
      skyreach_chronicle: {
        'ex-ogres-porte': ['Les ogres ont poussé, la grande porte a cédé, et un souffle froid descend de l’escalier.', null],
        suite: 'Là-haut attend celle que Blagothkus croit avoir perdue. Si elle peut encore se faire entendre, elle dira peut-être à son mari ce qu’aucun de ces petits êtres n’oserait lui dire.'
      },
      skyreach_cultists: {
        'ex-kobolds-cumulus': ['Les kobolds ont quitté les couloirs. Ils ne mourront pas pour un maître qui ne les a jamais regardés.', 'Des kobolds courent toujours dans les couloirs, les bras chargés, sans savoir ce qui se prépare.'],
        'ex-boules-de-feu': ['Le feu a parlé le premier, et la fumée roule encore sous les voûtes.', 'En bas, les mages rouges n’ont encore rien entendu.'],
        suite: 'Et derrière eux, Rezmir attend. Il n’y a plus de détour possible.'
      },
      diderius_chronicle: {
        'ex-trolls': ['Les trolls ont laissé passer la compagnie, et la crypte est ouverte.', 'À l’entrée, les trolls barrent toujours le chemin.'],
        'ex-spectres': ['Les spectres du passage secret se sont tus.', 'Bjolnir a délogé une brique, et derrière, des spectres murmurent parmi les runes.'],
        'ex-yuan-ti': ['Des gardes Yuan-ti ont posé leurs lames. D’autres se sont enfoncés dans le noir.', 'Plus bas, des Yuan-ti sifflent dans les couloirs et comptent les intrus.'],
        suite: 'Quelque part sous ces pierres, une prêtresse tient Varam, et elle n’a pas l’intention de le rendre.'
      },
      ice_sea_chronicle: {
        'ex-pieuvres': ['Les pieuvres ont lâché le navire, et Lerustah a retrouvé son cap.', 'Sous la coque, deux ombres immenses remontent encore vers la lumière.'],
        'ex-coeur-dorc': ['Bjolnir a perdu contre Cœur-d’Orc, mais il s’est relevé, et le village ne le regarde plus de la même façon.', 'Au village, Cœur-d’Orc attend Bjolnir, les bras croisés, et tout le monde veut voir cela.'],
        'ex-tentes': ['Kairon, lui, a fouillé les tentes. Sous la plus grande, un air glacé monte du sol.', 'Pendant ce temps, personne ne garde les tentes, et Kairon l’a remarqué.'],
        suite: 'Reste Maccath. Si elle vit encore, c’est sous la glace qu’il faut la chercher, et le capitaine n’attendra qu’une semaine.'
      },
      iceberg_rebellion: {
        'ex-kobolds-glace': ['Malar a trouvé les mots, et les kobolds sont prêts à se soulever.', 'Les kobolds baissent toujours les yeux. Bjolnir a parlé, et c’est au tour de Malar.'],
        'ex-mendneth': ['Mend’Neth est rentré chez les siens, et les chasseurs de glace ont décroché leurs harpons.', 'Mend’Neth, un chasseur du village, est blessé. Si quelqu’un le ramenait vivant, les siens écouteraient peut-être.'],
        suite: 'Plus bas règne Arauthator, sur tout ce qu’il a pris aux autres. Le Clan compte ses amis, et se demande s’il en a assez.'
      },
      second_council: {
        'ex-taern': ['Taern Hornblade a eu sa réponse. Certains, autour de la table, préféreraient ne pas l’avoir entendue.', null],
        suite: 'Elia n’a pas élevé la voix de toute la séance. Sous ses traits se cache une envoyée des dragons métalliques, et les siens tiennent conseil. Ils veulent entendre le Clan.'
      },
      misty_forest_chronicle: {
        'ex-corbeau': ['Le corbeau a parlé : Galin, son maître, a rencontré le dragon.', 'Le corbeau de Galin ne quitte toujours pas Ellyjobell des yeux.'],
        'ex-galin': ['Galin a tout avoué. Pour sauver son village, il en a livré d’autres.', 'Et Galin ignore encore ce que son oiseau vient de raconter.'],
        'ex-vieille-femme': ['La vieille femme de la forêt est sortie de sous son arbre, et ses amulettes pendent maintenant au cou de chacun.', 'Plus loin sous les arbres, une voix appelle au secours.'],
        suite: 'La piste, elle, s’enfonce sous les arbres, là où l’air verdit et où les oiseaux se taisent.'
      },
      neronvein_chronicle: {
        'ex-sentinelles': ['Les sentinelles ne gardent plus la cascade.', 'Derrière la cascade, des sentinelles montent toujours la garde.'],
        'ex-eldath': ['Au milieu du lac, Eldath a retrouvé un visage, et Bjolnir marche plus droit.', 'Au milieu du lac, la statue d’Eldath attend sous sa crasse que quelqu’un se souvienne d’elle.'],
        'ex-ettins': ['Les trois ettins se disputent encore, et ont oublié pourquoi.', 'Au sud-ouest, trois ettins se partagent six têtes et bien peu de patience.'],
        'ex-souris': ['Dans le dortoir, un cultiste s’est recouché en maudissant les souris.', 'Dans le dortoir, un cultiste a le sommeil léger, et l’équipement des elfes est tout près.'],
        suite: 'Plus loin, des elfes attendent derrière leurs barreaux, et un passage secret mène chez Neronvein.'
      }
    };

    function sceneReprise(roomId) {
      const scene = REPRISES[roomId];
      if (!scene || gameState.lastReport) return null;
      const done = id => gameState.resolvedOptions?.includes(`${roomId}:${id}`), { suite, ...tries } = scene;
      const passed = Object.keys(tries).filter(done);
      if (!passed.length) return null;
      // On ne parle que de ce qui est encore possible : l'option existe, et ce qu'elle exige est réuni.
      const open = new Set(computeAvailableOptions(roomId).map(option => option.id));
      const left = Object.keys(tries).filter(id => !done(id) && open.has(id)).map(id => tries[id][1]).filter(Boolean);
      return [passed.map(id => tries[id][0]).join(' '), left.join(' '), suite].filter(Boolean);
    }
