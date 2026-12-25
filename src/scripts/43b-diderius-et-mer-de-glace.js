    // ───────────────────────── Diderius et la Mer de Glace, salle par salle ─────────────────────────
    // Les chapitres 11 à 13 tenaient en trois résumés. Six scènes de plus, tirées du journal (Rise of Tiamat, lignes 18 à 157).
    // Même forme que CUMULUS_ROOMS et BOOK_EXPANSION : la salle et ses choix ici, ses épreuves dans 47, ses reprises dans 48.
    const NORTH_ROOMS = {
      diderius_halls: { title: 'Sous le regard de Diderius', chapter: 11,
        options: [{ id: 'diderius-descendre', label: 'Descendre l’escalier vers le bassin', onSuccess: { gotoRoom: 'diderius_basin' },
          intent: 'Par le passage secret, l’escalier descend vers le bassin; des diables barbus le gardent.' }] },
      diderius_basin: { title: 'Le bassin de divination', chapter: 11,
        options: [{ id: 'diderius-porte', label: 'Passer la porte cachée derrière le tombeau', repeatable: true, onSuccess: { gotoRoom: 'yuan_ti_lair' },
          intent: 'Le golem indique où les Yuan-ti ont emmené Varam et ouvre la porte.' }] },
      yuan_ti_lair: { title: 'Le repaire des Yuan-ti', chapter: 11,
        options: [{ id: 'diderius-retour', label: 'Affronter la prêtresse, puis rapporter au Conseil le sort de Varam', onSuccess: { gotoRoom: 'ice_sea_chronicle' } }] },
      oyaviggaton_village: { title: 'Le village d’Oyaviggaton', chapter: 12,
        options: [{ id: 'glace-explorer', label: 'Descendre dans l’iceberg pour chercher Maccath', onSuccess: { gotoRoom: 'iceberg_galleries' } }] },
      iceberg_galleries: { title: 'Dans le ventre de l’iceberg', chapter: 13,
        options: [{ id: 'galeries-marfulb', label: 'Trouver Marfulb, qui transmet les ordres du dragon', repeatable: true, onSuccess: { gotoRoom: 'iceberg_rebellion' },
          intent: 'Le chef des crapauds des glaces connaît les lieux et sait où se trouve Maccath.' }] },
      iceberg_promises: { title: 'Après le dragon, les promesses', chapter: 13,
        options: [{ id: 'promesses-confrerie', label: 'Proposer à Marfulb de rejoindre la confrérie de Maccath', onSuccess: { gotoRoom: 'second_council' },
          intent: 'Les archives et le crapaud partent ensemble à Waterdeep. Retour au Conseil.' }] }
    };
    Object.entries(NORTH_ROOMS).forEach(([id, room]) => { rooms[id] = { id, objects: [], exits: {}, ...room }; });

    const riseOfTiamat = lines => `JDR DD5 2023.xlsx — Rise of Tiamat!${lines}`;
    Object.assign(BOOK_EXPANSION.rooms, {
      diderius_halls: {
        paragraphs: [
          'La salle a trois issues, et un sol magnifique : un chevalier de mosaïque y combat une chimère, et les petites pierres brillent comme si on venait de les poser. Malar ne regarde pas le sol. Il a vu une porte au nord, et il y court déjà.',
          'À droite, un tunnel descend, bien trop propre pour être honnête. Plus bas, l’encens flotte entre de vieilles tapisseries qui recommandent l’humilité. Au milieu d’une bibliothèque oubliée, une femme transparente lève les yeux. C’est Ilda, l’élève de Diderius. Elle voudrait qu’on chasse les pillards du tombeau, et qu’on lui rapporte un livre de son maître.',
          'Dans la salle du trône, un golem réclame un tribut, et Darrin réclame le golem, pour l’examiner. Et quelque part derrière un mur, des morts remuent.'
        ],
        observations: [
          { id: 'tapisseries-mystril', title: 'Regarder les tapisseries', source: riseOfTiamat('45:48'),
            paragraphs: ['Les personnages tissés ressemblent aux statues de l’entrée. Une phrase court d’un panneau à l’autre : l’humilité, à la manière de Mystril, protégera ceux qui ouvrent la voie pour chercher la connaissance. Le Clan en prend bonne note, et baisse la tête avant de franchir les portes du bas.'] },
          { id: 'demande-ilda', title: 'Écouter Ilda', source: riseOfTiamat('48:59'),
            paragraphs: ['L’élève de Diderius veille encore sur les livres de son maître. Elle parle des Yuan-ti qui ont envahi le tombeau, mais le nom de Varam ne lui dit rien. Le livre écrit par Diderius lui manque, et le Clan promet de le lui rapporter s’il le trouve.'] }
        ],
        source: riseOfTiamat('38:62')
      },
      diderius_basin: {
        paragraphs: [
          'Voici donc ce que Varam est venu chercher : le grand bassin où Diderius lisait l’avenir. Il n’y a plus d’eau dedans. Il n’y a plus de sang non plus, et l’on comprend, à y regarder de près, qu’il y en a eu.',
          'Un cultiste gît au bord, tué de face, par quelqu’un qu’il n’avait pas songé à craindre. Autour de lui traînent des flèches marquées d’un cobra dressé. Les Yuan-ti sont passés par ici, et ils n’étaient pas les premiers.',
          'Kairon regarde le bassin vide, puis la paume de sa main. Dans la pièce voisine, sous des dieux dont plus personne ne sait le nom, Diderius dort dans un grand sarcophage.'
        ],
        observations: [
          { id: 'sarcophage-diderius', title: 'S’approcher du sarcophage', source: riseOfTiamat('68:69'),
            paragraphs: ['D’anciens dieux défilent sur les bas-reliefs, si usés qu’on ne reconnaît plus leurs visages. Au milieu d’eux repose celui que tout le monde cherche depuis Boareskyr. C’est bien le tombeau de Diderius, et pour une fois, le Clan ne touche à rien.'] },
          { id: 'fleches-cobra', title: 'Ramasser une flèche', source: riseOfTiamat('64:65'),
            paragraphs: ['Un cobra dressé orne chaque flèche. Il y en a beaucoup, tirées de tous côtés, et le cultiste n’est pas mort de l’une d’elles. On s’est donc battu deux fois dans cette salle, et pas forcément entre ennemis.'] }
        ],
        source: riseOfTiamat('63:70')
      },
      yuan_ti_lair: {
        paragraphs: [
          'De l’autre côté de la porte, une troupe de Yuan-ti, moitié hommes, moitié serpents, regarde entrer le Clan. Bjolnir y voit une occasion de discuter. Kairon y voit un public.',
          'Plus loin commence leur royaume, où les murs et le plafond bougent quand on ne les regarde pas. Un pont couvert de mousse y mène, et derrière lui, les couloirs se divisent. L’un d’eux descend vers la nursery, où dorment leurs petits, un autre vers le temple, et rien n’indique lequel.',
          'Tout au fond, une prêtresse tient Varam le Blanc. Il est vivant. Il n’y a plus qu’à ne rien gâcher.'
        ],
        observations: [
          { id: 'prison-vide', title: 'Jeter un œil à la prison', source: riseOfTiamat('83:84'),
            paragraphs: ['On y gardait ceux que l’on destinait au sacrifice. Elle est vide. En bas des marches, une autre pièce grouille de serpents, et deux armures y montent la garde, avec des rubis à la place des yeux. Le Clan estime qu’il en a assez vu, et referme.'] },
          { id: 'aveu-lezards', title: 'Questionner les hommes-lézards vaincus', source: riseOfTiamat('82:85'),
            paragraphs: ['Ils ne savent pas grand-chose, mais ils savent l’essentiel : la prêtresse et le nain sont ensemble, dans la pièce suivante. Le nain, c’est Varam. Il ne reste qu’une porte.'] }
        ],
        source: riseOfTiamat('71:92')
      },
      oyaviggaton_village: {
        paragraphs: [
          'Les chasseurs de glace vivent entre leurs ancêtres et leurs bêtes sacrées, et se méfient de ce que la mer apporte. Leurs vieux ont accepté de parler. C’est déjà beaucoup, et il suffirait maintenant de ne pas leur faire peur.',
          'Kairon réfléchit, et porte la main à sa capuche. Ellyjobell a repéré les enfants. L’un des chasseurs, Cœur-d’Orc, toise Bjolnir et veut se mesurer à lui. Tout le village ira voir le duel, et pendant ce temps, personne ne gardera les tentes.',
          'Quant à Maccath, on ne tire rien de personne. Reste à savoir si ces gens ignorent où elle est, ou s’ils craignent de le dire.'
        ],
        observations: [
          { id: 'croyances-village', title: 'Écouter les vieux du village', source: riseOfTiamat('112:121'),
            paragraphs: ['Un marin du Frostskimmr traduit ce qu’il peut. Les chasseurs ont leur langue, leurs usages et leur foi, où les ancêtres côtoient des animaux divins. On ne leur a pas demandé leur avis sur les dieux du Sud, et ils n’ont pas l’air pressés de le donner.'] },
          { id: 'mur-des-morts', title: 'Examiner le mur de glace', source: riseOfTiamat('113:116'),
            paragraphs: ['Une dizaine de corps sont pris dans la glace, tout près des premières tentes. Plus bas, les os de baleine portent tous la même morsure, et l’on préfère ne pas imaginer la mâchoire. Les chasseurs passent devant sans tourner la tête, ce qui en dit long.'] }
        ],
        source: riseOfTiamat('112:132')
      },
      iceberg_galleries: {
        paragraphs: [
          'Le Clan avance, crampons aux pieds, dans des couloirs taillés à même la glace. Il y a des kobolds partout. Ils portent, ils frottent, ils courent, et ils ont tant à faire que quelques étrangers de plus ne les arrêtent pas.',
          'Au détour d’un tunnel s’ouvre une salle immense, et au milieu trône un navire. Un vrai, entier, enfermé dans la montagne. Autour, de grandes créatures vont et viennent, et l’on préfère ne pas savoir ce qu’elles gardent. Kairon contemple le bateau, la tête penchée.',
          'Plus au nord gisent dix géants du givre, lacérés par plus grand qu’eux. Des kobolds les nettoient pour leur maître, le dragon blanc Arauthator. Bjolnir les regarde travailler, et ses compagnons voient venir le moment où il voudra encore aider quelqu’un.'
        ],
        observations: [
          { id: 'glace-taillee', title: 'Toucher les parois', source: riseOfTiamat('129:133'),
            paragraphs: ['Des outils ont creusé ces couloirs, et l’on sent encore leurs dents sous le gant. Depuis le bateau, déjà, l’iceberg paraissait trop régulier pour être né tout seul. Quelqu’un s’est donné beaucoup de mal pour vivre ici.'] },
          { id: 'ordres-kobolds', title: 'Suivre les kobolds du regard', source: riseOfTiamat('139:141'),
            paragraphs: ['Les ordres descendent du dragon aux crapauds des glaces, et des crapauds aux kobolds, qui n’ont plus personne à qui les transmettre. Le chef des crapauds s’appelle Marfulb. Tout passe par lui, et le Clan se dit qu’une révolte pourrait suivre le même chemin.'] }
        ],
        source: riseOfTiamat('133:143')
      },
      iceberg_promises: {
        paragraphs: [
          'Le dragon est mort, et l’iceberg n’a plus de maître. Autour de lui campe la plus étrange armée du Nord : des kobolds, des crapauds, des chasseurs de glace et quelques aventuriers, qui se félicitent sans se comprendre.',
          'Viennent ensuite les comptes. Les kobolds partiront volontiers, et sans histoires, mais ils veulent un bateau. Maccath réclame tout le savoir volé à sa confrérie. Marfulb, lui, veut tout garder, jusqu’à la dernière page.',
          'Et tous se tournent vers le Clan, qui avait seulement prévu de tuer un dragon.'
        ],
        observations: [
          { id: 'compte-kobolds', title: 'Écouter les kobolds', source: riseOfTiamat('153:154'),
            paragraphs: ['Ils ne demandent ni or ni vengeance. Un bateau, et ils s’en iront gentiment. Pour un peuple qui vient de renverser un dragon, ce n’est vraiment pas cher.'] },
          { id: 'dispute-archives', title: 'Écouter Maccath et Marfulb', source: riseOfTiamat('155:156'),
            paragraphs: ['La magicienne veut emporter les connaissances à Waterdeep, le crapaud veut les conserver ici. Ils ont tous deux aidé le Clan, et ils ont tous deux une promesse à faire valoir. Aucun ne songe à céder, et les livres, eux, ne se coupent pas en deux.'] }
        ],
        source: riseOfTiamat('153:157')
      }
    });

    Object.assign(BOOK_EXPANSION.actions, {
      'diderius-entrer': { successTitle: 'Le Clan passe sans regarder', success: [
        'Chacun se cache le visage, qui d’une main, qui d’un pan de cape, et l’on avance en se tenant par l’épaule. Les ténèbres sont là, tout près, et l’on sent bien qu’elles vérifient. Personne ne triche.',
        'De l’autre côté, les torches éclairent de nouveau. On rouvre les yeux sur une grande salle, et sur un sol où un chevalier de mosaïque combat une chimère.'] },
      'diderius-descendre': { successTitle: 'La vérité, puis les coups', success: [
        'Un bouton caché, une pierre qui descend, une porte que Bjolnir défonce : le Clan arrive au bas de l’escalier, où l’attendent des diables barbus. On les a chargés de s’occuper des fantômes, et ils prennent la chose au sérieux. Bjolnir leur annonce, bien honnêtement, qu’il n’y a plus de fantômes. C’est vrai, et c’est la seule chose à ne pas dire.',
        'Les diables se jettent sur lui comme des brutes. Le marteau répond, le feu suit, et la querelle ne dure pas. Au bout du couloir, l’air change, et une grande salle s’ouvre autour d’un bassin.'] },
      'diderius-porte': { successTitle: 'Une porte, et des visages surpris', success: [
        'Le golem n’a pas menti : les Yuan-ti ont emmené Varam dans leur repaire. Et comme on l’a payé, il montre même le chemin. Derrière le tombeau, là où il n’y avait qu’un mur, une porte apparaît.',
        'Elle s’ouvre. De l’autre côté, toute une troupe de Yuan-ti tourne la tête vers le Clan, et l’on ne saurait dire lequel des deux groupes est le plus surpris.'] },
      'glace-debarquer': { successTitle: 'Le Clan pose le pied sur la glace', success: [
        'La plage est un cimetière. Des os de baleine s’y dressent de tous côtés, et chacun porte la marque des mêmes dents, bien trop grandes. Plus haut, un mur de glace retient une dizaine de morts. On a connu des accueils plus chaleureux.',
        'Un marin de l’équipage vient pour traduire, et des vieux du village s’avancent à leur rencontre. On montre ses mains vides, on s’incline, on fait signe de paix. Tout se passe à merveille. C’est à ce moment que Kairon a une idée.'] },
      'galeries-marfulb': { successTitle: 'Un royaume tenu par un crapaud', success: [
        'Marfulb règne au milieu de ses crapauds des glaces, qui courent, comptent, rapportent et repartent. Rien ne traîne, personne n’attend. On a traversé des royaumes moins bien tenus que cette galerie.',
        'Il ne sait pas se battre, et il ne s’en cache pas. Mais il connaît chaque couloir, chaque kobold et chaque humeur du dragon. Et quand on lui parle d’un iceberg où Arauthator ne donnerait plus d’ordres, il s’arrête de compter.'] },
      'promesses-confrerie': { successTitle: 'Un crapaud entre à la Confrérie de l’Arcane', success: [
        'Le Clan se gratte la tête, puis il trouve : que Marfulb s’engage chez Maccath ! Les livres iront à Waterdeep, le crapaud ira avec les livres, et tout restera au même endroit. On attend des cris. Il n’y en a pas. Chacun repart avec ce qu’il aime, et l’on se demande pourquoi personne n’y avait pensé plus tôt.',
        'Le retour se fait sur une mer enfin calme. Derrière eux, il n’y a plus de maître sous la glace. À Waterdeep, on aura du mal à les croire.'] }
    });
