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
        'ex-marchand': ['Le marchand de la taverne a dit à Kairon tout ce qu’il savait du château, de ses gardes et de son pont-levis.', 'À la taverne, un marchand brûle toujours de dire du mal du Culte.'],
        'ex-expertise': ['Après mûre réflexion, Darrin a établi que le château volant était magique.', 'Darrin, l’oreille contre un mur de glace, demande toujours un peu de silence.'],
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
        'ex-statues': ['Les statues ont écouté tous les compliments de Kairon, et n’ont rien dit.', 'Les statues, la main levée, attendent qu’on leur adresse la parole. Kairon s’éclaircit la voix.'],
        suite: 'Derrière elles s’étendent ces ténèbres qu’il ne faut pas regarder. Le tombeau commence de l’autre côté.'
      },
      diderius_halls: {
        'ex-mosaique': ['La chimère n’est plus qu’un tas de petits cailloux au milieu de la salle.', 'Malar regarde encore la porte du nord, et personne ne regarde assez le sol.'],
        'ex-boule': ['Le tunnel est sûr, à présent, et sa boule de pierre repose en morceaux tout en bas.', 'Le tunnel attend toujours son premier visiteur.'],
        'ex-golem': ['Sur son trône, le golem a eu son tribut, et Darrin a eu son golem.', 'Sur son trône, le golem réclame encore son tribut, et Darrin tourne autour de l’idée.'],
        'ex-spectres': ['Les spectres du passage secret se sont tus.', 'Derrière un bouton caché, quatre spectres murmurent parmi les runes.'],
        suite: 'Un escalier descend vers le bassin de Diderius. Des voix en montent, avec un bruit de barbes que l’on gratte.'
      },
      diderius_basin: {
        'ex-cultiste': ['Le cultiste a livré son secret : c’est un des siens qui l’a frappé.', 'Le cultiste gît toujours au bord du bassin, avec sa blessure et son air étonné.'],
        'ex-bassin': ['Le bassin a goûté le sang de Kairon, et il a répondu.', 'Le bassin est vide, et Kairon retrousse déjà sa manche.'],
        suite: 'De Varam, pas une trace. Mais le golem connaît le chemin que les Yuan-ti ont pris, et il commence derrière le tombeau.'
      },
      yuan_ti_lair: {
        'ex-yuan-ti': ['Des gardes Yuan-ti ont posé leurs lames. D’autres se sont enfoncés dans le noir.', 'Les Yuan-ti de l’entrée n’ont pas encore choisi entre la main de Bjolnir et l’ombre de Kairon.'],
        'ex-pont': ['Le pont est franchi, et l’on ne glisse plus que par souvenir.', 'Le pont luit sous sa mousse, et le vide attend dessous.'],
        'ex-nursery': ['La nursery est refermée, et son gardien ne poursuivra plus personne.', 'Quelque part, à une intersection, une porte mène à la nursery. Mieux vaudrait ne pas la pousser.'],
        'ex-plaque': ['Kairon a ouvert toutes les portes, y compris celle du local à poubelles.', 'Il reste des portes fermées, et Kairon ne le supporte pas.'],
        suite: 'Tout au fond, la prêtresse tient Varam le Blanc. Il est vivant. Il n’y a plus qu’à ne rien gâcher.'
      },
      ice_sea_chronicle: {
        'ex-mal-de-mer': ['Bjolnir et Darrin ont fait connaissance avec la mer, et ne la saluent plus.', 'Bjolnir et Darrin, penchés sur le bastingage, n’écoutent déjà plus personne.'],
        'ex-pieuvres': ['Les pieuvres ont lâché le navire, et Lerustah a retrouvé son cap.', 'Sous la coque, deux ombres immenses remontent encore vers la lumière.'],
        suite: 'Oyaviggaton grandit à l’horizon, blanche et bien trop régulière. Si Maccath vit encore, c’est là qu’il faut la chercher.'
      },
      oyaviggaton_village: {
        'ex-capuche': ['Le village a vu les cornes de Kairon, et s’en souviendra.', 'Kairon a toujours la main sur sa capuche. Personne n’a pensé à l’arrêter.'],
        'ex-enfants': ['Les enfants sont sous les tentes, et Ellyjobell les cherche encore des yeux.', 'Entre deux tentes, des enfants observent Ellyjobell, qui les observe aussi.'],
        'ex-coeur-dorc': ['Bjolnir a perdu contre Cœur-d’Orc, mais il s’est relevé, et le village ne le regarde plus de la même façon.', 'Cœur-d’Orc attend Bjolnir, les bras croisés, et tout le monde veut voir cela.'],
        'ex-tentes': ['Kairon, lui, a fouillé les tentes, et n’y a trouvé que du poisson.', 'Pendant ce temps, personne ne garde les tentes, et Kairon l’a remarqué.'],
        'ex-brique': ['Quant à la brique magique, on a décidé de ne plus en parler.', 'Sous la grande tente, on attend que Kairon explique où il était passé.'],
        suite: 'Au matin, le chef du village mettra gentiment tout le monde à la porte. Mais cet iceberg cache quelque chose, et le capitaine n’attendra qu’une semaine.'
      },
      iceberg_galleries: {
        'ex-navire': ['Le navire garde sa place au milieu de la glace, et Kairon garde son explication.', 'Le navire trône toujours au milieu de la salle, et Kairon en fait le tour des yeux.'],
        'ex-trolls-glace': ['Les trolls de glace ne sortiront plus des murs, et l’on a même dormi un peu.', 'Derrière les parois, on entend des trolls qui bougent.'],
        'ex-geants': ['Dix géants ont appris au Clan ce que valent les griffes du dragon.', 'Les dix géants du givre attendent qu’on ose les regarder de près.'],
        'ex-kobolds-glace': ['Malar a trouvé les mots, et les kobolds sont prêts à se soulever.', 'Les kobolds baissent toujours les yeux. Bjolnir a parlé, et c’est au tour de Malar.'],
        suite: 'Reste celui par qui passent tous les ordres. On l’appelle Marfulb, et c’est un crapaud.'
      },
      iceberg_rebellion: {
        'ex-marfulb': ['Marfulb est du complot, et il en tient déjà la liste.', 'Marfulb réfléchit toujours, la tête penchée, et ne dit pas non.'],
        'ex-mendneth': ['Mend’Neth est rentré chez les siens, et les chasseurs de glace ont décroché leurs harpons.', 'Mend’Neth, un chasseur du village, est blessé. Si quelqu’un le ramenait vivant, les siens écouteraient peut-être.'],
        suite: 'Plus bas règne Arauthator, sur tout ce qu’il a pris aux autres. Le Clan compte ses amis, et se demande s’il en a assez.'
      },
      iceberg_promises: {
        'ex-bateau': ['Les kobolds ont pris la mer, et l’iceberg paraît soudain bien vide.', null],
        suite: 'Maccath et Marfulb, eux, n’ont pas bougé. Les livres sont entre eux, et chacun a posé la main dessus.'
      },
      second_council: {
        'ex-taern': ['Taern Hornblade a eu sa réponse. Certains, autour de la table, préféreraient ne pas l’avoir entendue.', null],
        suite: 'Elia n’a pas élevé la voix de toute la séance. Sous ses traits se cache une envoyée des dragons métalliques, et les siens tiennent conseil. Ils veulent entendre le Clan.'
      },
      forest_bivouac: {
        'ex-palissade': ['Le camp a trouvé sa forme, avec une tente, une palissade, et des avis partagés.', 'La moitié du Clan tient toujours à sa palissade, et l’autre moitié à ses étoiles.'],
        'ex-embuscade': ['Les premiers cultistes ont été reçus avec du feu et de la foudre.', 'Dans l’herbe, les cultistes rampent encore, et ne se doutent de rien.'],
        suite: 'Mais il en vient d’autres, et le jeune dragon bleu prend son élan. Cette fois, il va falloir tenir.'
      },
      misty_forest_chronicle: {
        'ex-ruines': ['On a fait le tour des ruines : rien n’a été volé, et le dragon savait où frapper.', 'Personne n’a encore cherché ce que le dragon était venu faire.'],
        'ex-corbeau': ['Le corbeau a parlé : Galin, son maître, a rencontré le dragon.', 'Le corbeau de Galin ne quitte toujours pas Ellyjobell des yeux.'],
        'ex-galin': ['Galin a tout avoué. Pour sauver son village, il en a livré d’autres.', 'Et Galin ignore encore ce que son oiseau vient de raconter.'],
        suite: 'La piste, elle, s’enfonce sous les arbres, là où l’air verdit et où les oiseaux se taisent.'
      },
      tangled_woods: {
        'ex-vieille-femme': ['La vieille druide est sortie de sous son arbre, et ses amulettes pendent maintenant au cou de chacun.', 'Entre les troncs, la vieille femme appelle toujours au secours.'],
        'ex-ames': ['On ne discute plus de l’âme des bêtes : elles en ont une.', 'Quelqu’un prétend encore que les bêtes n’ont pas d’âme, et Ellyjobell s’est retournée.'],
        'ex-toiles': ['Les toiles sont derrière, et l’on entend gronder une cascade.', 'Devant, les toiles barrent toujours le chemin, et leurs fils n’attendent qu’un faux pas.'],
        suite: 'Tous ces fils mènent quelque part, et l’air qui en vient sent la vase et le dragon.'
      },
      neronvein_chronicle: {
        'ex-sentinelles': ['Les sentinelles ne gardent plus l’entrée.', 'À l’entrée du temple, des sentinelles montent toujours la garde.'],
        'ex-botaniste': ['Le botaniste est parti sous les arbres, avec sa peur et ses plantes.', 'Le prisonnier de Malar attend que l’on décide de son sort.'],
        'ex-eldath': ['Au milieu du lac, Eldath a retrouvé un visage, et Bjolnir marche plus droit.', 'Au milieu du lac, la statue d’Eldath attend sous sa crasse que quelqu’un se souvienne d’elle.'],
        'ex-communion': ['Darrin sait ce que la statue a scellé, et regarde l’eau autrement.', 'Darrin tourne autour de la statue, une main déjà levée.'],
        'ex-ettins': ['Les trois ettins se disputent encore, et ont oublié pourquoi.', 'Au sud-ouest, trois ettins se partagent six têtes et bien peu de patience.'],
        suite: 'Plus loin, une porte est ouverte. Derrière, des elfes attendent, et n’osent pas la franchir.'
      },
      cult_dormitory: {
        'ex-souris': ['Le cultiste s’est recouché en maudissant les souris.', 'Le cultiste cherche toujours des yeux ce qui l’a réveillé.'],
        'ex-materiel': ['Les elfes ont retrouvé leurs armes, et la plupart sont déjà loin. Un mage et un chevalier sont restés.', 'Au bout du couloir, le matériel des elfes attend que l’on vienne le chercher.'],
        'ex-imposture': ['On a voulu passer pour des cultistes, et les cultistes ne l’ont pas cru.', 'Il reste une salle à traverser, et quelqu’un propose de se déguiser.'],
        suite: 'La cheffe a posé la main sur sa longue épée. Il est sans doute trop tard pour s’excuser.'
      },
      neronvein_chamber: {
        'ex-journal': ['Le journal a livré son secret : le masque est parti chez Severin.', 'Le journal est resté ouvert sur la table, et Ellyjobell le voit d’ici.'],
        'ex-coffre': ['Le coffre est ouvert. Il y manque déjà quelque chose, et l’on évite de demander quoi à Malar.', 'Le coffre est fermé, et cela rend Malar très malheureux.'],
        'ex-obsidienne': ['La pierre d’obsidienne est emballée, et l’on parle bas à côté d’elle.', 'La pierre noire porte des signes que l’on n’aime pas beaucoup.'],
        suite: 'Un filet d’air passe sous l’un des murs. Le passage secret est là, et tout en bas, quelque chose respire.'
      },
      neronvein_battle: {
        'ex-serviteurs': ['Les serviteurs ont reculé, et gardent leurs distances.', 'Des deux côtés, les serviteurs se rapprochent.'],
        'ex-prince': ['On a nommé Melandrach devant son fils, et quelque chose a bougé dans son regard.', null],
        suite: 'Il reste Neronvein, qui lève son épée, et derrière lui le dragon vert, qui lève la tête.'
      },
      reborn_tree: {
        'ex-pillage': ['Les sacs sont pleins, et l’on n’en est pas très fier. On n’en est pas très malheureux non plus.', 'Le trésor du dragon brille toujours entre les pierres.'],
        'ex-epee': ['L’épée de Neronvein est roulée dans une cape, et la cape change souvent d’épaule.', 'L’épée de Neronvein attend que quelqu’un ose la ramasser.'],
        suite: 'Plus haut, les elfes n’ont entendu qu’un grand fracas. Ils ne savent pas encore qui a gagné.'
      },
      thay_invitation: {
        'ex-melandrach': ['Melandrach s’inclinera, si le roi des nains s’incline aussi, et l’épée de son fils est restée chez lui.', 'Melandrach n’a encore rien dit des excuses que réclament les dragons.'],
        'ex-islabus': ['Islabus a parlé, et Darrin ne quitte plus sa robe rouge des yeux.', 'Islabus Gloomward attend dans sa robe rouge, et cherche le regard de son ancien élève.'],
        suite: 'L’invitation de Thay est toujours sur la table. Personne ne veut la toucher le premier.'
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
