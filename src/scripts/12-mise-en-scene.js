    const SCENE_DIRECTIONS = {
  "scenes": {
    "verdure": {
      "fires": [
        [
          141,
          102
        ],
        [
          203,
          115
        ],
        [
          224,
          95
        ],
        [
          294,
          111
        ],
        [
          180,
          125
        ]
      ],
      "dragon": true
    },
    "street": {
      "fires": [
        [
          31,
          95
        ],
        [
          284,
          95
        ],
        [
          66,
          113
        ]
      ]
    },
    "keep": {
      "fires": []
    },
    "wall": {
      "fires": [],
      "dragon": true
    },
    "tunnel": {
      "fires": [
        [
          178,
          105
        ]
      ]
    },
    "temple": {
      "fires": [
        [
          283,
          145
        ]
      ]
    },
    "mill": {
      "fires": [
        [
          166,
          144
        ]
      ]
    },
    "duel": {
      "fires": []
    },
    "cave_duel": {
      "fires": [
        [
          150,
          122
        ],
        [
          282,
          124
        ]
      ]
    }
  },
  "actions": {
    "charge-civils": {
      "kind": "advance",
      "actor": "bjolnir",
      "caption": "Le Clan rejoint les civils."
    },
    "approche-riviere": {
      "kind": "advance",
      "actor": "ellyjobell",
      "caption": "Le passage par la rivière."
    },
    "swift-diplomatie": {
      "kind": "hammer",
      "actor": "bjolnir",
      "caption": "Bjolnir obtient la reddition des survivants."
    },
    "swift-magie": {
      "kind": "magic",
      "actor": "darrin",
      "caption": "Darrin disperse les assaillants."
    },
    "swift-force": {
      "kind": "clash",
      "actor": "drekthar",
      "caption": "Drek’Thar ouvre le passage."
    },
    "tunnel-temple": {
      "kind": "door",
      "actor": "darrin",
      "caption": "Le chemin vers la rivière est dégagé."
    },
    "temple-evacuation": {
      "kind": "fog",
      "actor": "ellyjobell",
      "caption": "Le brouillard couvre la sortie des habitants."
    },
    "sanctuaire-tunnel": {
      "kind": "advance",
      "actor": "sislay",
      "caption": "Un passage est ouvert pour les occupants."
    },
    "sanctuaire-assaut": {
      "kind": "clash",
      "actor": "bjolnir",
      "caption": "La diversion éloigne les assaillants."
    },
    "moulin-furtif": {
      "kind": "advance",
      "actor": "ellyjobell",
      "caption": "Les guetteurs du moulin sont surpris."
    },
    "moulin-assaut": {
      "kind": "clash",
      "actor": "drekthar",
      "caption": "Le moulin est dégagé."
    },
    "dragon-defendre": {
      "kind": "dragon",
      "actor": "bjolnir",
      "caption": "Les défenseurs repoussent le dragon."
    },
    "duel-campagne": {
      "kind": "duel",
      "actor": "drekthar",
      "caption": "Les compagnons récupèrent Drek’Thar vivant.",
      "fallen": "hero"
    },
    "duel-accept": {
      "kind": "duel",
      "actor": "drekthar",
      "caption": "Le duel décide du sort des otages.",
      "fallen": "enemy"
    },
    "duel-refus": {
      "kind": "retreat",
      "caption": "Le Clan renonce au duel."
    },
    "revanche-drekthar": {
      "kind": "duel",
      "actor": "drekthar",
      "caption": "Drek’Thar a remporté sa revanche. Le Clan peut poursuivre.",
      "fallen": "enemy"
    }
  }
};

    const ACTION_NARRATION = {
  "swift-diplomatie": {
    "successTitle": "Les kobolds déposent leurs armes",
    "success": [
      "Les premiers coups sont déjà partis quand Bjolnir s’avance entre les lances et la famille. Il abat son marteau sur le pavé, si fort que la rue entière sursaute : « Assez ! Déposez vos armes. » Et comme on l’écoute, il continue, plus bas, et leur explique qu’ils peuvent encore rentrer chez eux vivants.",
      "Les kobolds se regardent. Une lance tombe, puis une autre, puis toutes. Bjolnir les laisse filer et tend la main à Linan. Au milieu d’une ville en flammes, personne n’est mort dans cette rue, et le Clan reprend sa course vers la forteresse avec une famille de plus."
    ],
    "failureTitle": "La reddition n’est pas obtenue",
    "failure": [
      "Bjolnir parle, mais l’incendie rugit plus fort que lui, et les kobolds n’entendent qu’un ennemi qui s’approche. Une lance le touche. Ses compagnons se jettent dans la mêlée et arrachent Linan et les siens au cercle.",
      "La famille atteint la forteresse, saine et sauve. Bjolnir y arrive en se tenant le flanc, avec ses belles paroles restées dans la gorge."
    ]
  },
  "charge-civils": {
    "successTitle": "Le Clan rejoint les premiers habitants",
    "success": [
      "Bjolnir et Drek’Thar déboulent dans la rue comme deux rochers lâchés du haut de la pente, et les pillards s’écartent ou tombent. Dans la trouée, des habitants se relèvent et courent se mettre à l’abri derrière eux.",
      "Le répit ne dure pas. Un peu plus loin, des kobolds encerclent toute une famille contre une porte. Le Clan ne discute même pas : il y va."
    ],
    "failureTitle": "L’entrée dans la ville se paie de blessures",
    "failure": [
      "Les pillards les ont entendus venir. À l’angle de la première maison, les coups pleuvent, et Bjolnir en encaisse plus que sa part avant que ses compagnons n’ouvrent enfin le passage.",
      "Les habitants fuient derrière eux, et c’est ce qui compte. Mais on crie encore, tout près : une famille est prise au piège, et la forteresse est loin."
    ]
  },
  "temple-evacuation": {
    "successTitle": "Les occupants du temple atteignent le tunnel",
    "success": [
      "Près de la porte sud, les incendiaires tournent la tête : ils viennent de voir quelque chose qui n’existe pas. Bjolnir se glisse dans le temple et trouve les mots pour décider un prêtre terrifié et des paysans qui le sont plus encore. Alors Ellyjobell lève les mains, et un brouillard épais avale la cour, les murs et les torches.",
      "Les familles s’échappent là-dedans, main dans la main, sous le nez des pillards. Quand la brume se dissipe, le temple est vide. À la forteresse, on compte les rescapés : ils sont tous là. Mais un garde accourt déjà, et il parle du moulin."
    ]
  },
  "moulin-assaut": {
    "successTitle": "Les pillards sont repoussés du moulin",
    "success": [
      "Drek’Thar n’attend pas la fin du plan. Il charge, et les pillards embusqués, qui comptaient surprendre quelqu’un, se retrouvent avec un guerrier au milieu d’eux. Le reste du Clan arrive juste derrière. En quelques instants, l’embuscade a changé de camp.",
      "Les torches s’éteignent dans la poussière. Verdure aura du pain. Les compagnons reprennent le chemin de la forteresse, fourbus, sans savoir que le ciel n’en a pas fini avec eux."
    ],
    "failureTitle": "L’assaut ne suffit pas à sécuriser le moulin",
    "failure": [
      "Ils sont plus nombreux que prévu, et Drek’Thar est déjà trop loin devant. Les lames se referment sur lui. Ses compagnons doivent se frayer un chemin jusqu’à lui, et le ramener avant que le piège ne se referme tout à fait.",
      "On panse ses plaies à la forteresse. Par la meurtrière, on voit le moulin, et les torches qui tournent autour. Il faudra y retourner."
    ]
  },
  "duel-campagne": {
    "successTitle": "Drek’Thar survit au duel",
    "success": [
      "Drek’Thar descend seul. Sous les yeux des otages et de toute une ville, il croise le fer avec le demi-dragon, encaisse, riposte, se relève, encaisse encore. Il tient bien plus longtemps qu’on n’osait l’espérer. Puis un dernier coup le couche dans la poussière, et il n’en bouge plus.",
      "Cyanwrath regarde ce corps étendu, et ordonne qu’on libère les prisonniers. Il a tenu parole. Les compagnons se précipitent : Drek’Thar respire. Il a sauvé tous ceux pour qui il était descendu, mais il laisse là son honneur, et il compte bien venir le rechercher."
    ]
  },
  "revanche-drekthar": {
    "successTitle": "Cyanwrath tombe dans la grotte",
    "success": [
      "Drek’Thar réclame sa revanche pendant que le reste du groupe affronte les deux berserkers. Bjolnir est assommé au cours du combat; le guerrier poursuit son duel et finit par décapiter Langdedrosa Cyanwrath.",
      "Il se retourne aussitôt pour aider ses compagnons à venir à bout des berserkers. Le passage est dégagé et le Clan peut poursuivre son exploration vers les gardiens des œufs."
    ]
  },
  "approche-riviere": {
    "successTitle": "La rivière permet de gagner les rues",
    "success": [
      "Ellyjobell ouvre la marche le long de la berge, là où les roseaux cachent un homme jusqu’aux épaules. Des torches passent au-dessus d’eux. Personne ne respire. Puis les torches s’éloignent.",
      "Le Clan se glisse entre les premières maisons sans qu’une seule lame ait quitté son fourreau. C’est alors qu’un cri s’élève : des kobolds tiennent une famille, et ils ne la lâcheront pas de bon gré."
    ],
    "failureTitle": "Les pillards repèrent le passage",
    "failure": [
      "Une torche s’abaisse vers l’eau au plus mauvais moment. On hurle, on accourt, et Ellyjobell est touchée avant que ses compagnons ne la tirent hors de portée.",
      "Le Clan entre tout de même dans Verdure, trempé et poursuivi. Les pillards savent maintenant qu’il est là. Et plus loin, une famille encerclée appelle à l’aide."
    ]
  },
  "swift-magie": {
    "successTitle": "Darrin ouvre une brèche dans l’encerclement",
    "success": [
      "Bjolnir et Drek’Thar tiennent les lances à distance, le temps que Darrin rassemble ce qui crépite au bout de ses doigts. La décharge part, balaie la rue, et les kobolds roulent les uns sur les autres.",
      "Linan et les siens s’engouffrent dans la brèche. Le Clan les entoure et court avec eux jusqu’aux portes de la forteresse, pendant que la magie grésille encore sur les pavés."
    ],
    "failureTitle": "Le sort complique l’évacuation",
    "failure": [
      "La rue est trop étroite, et la magie de Darrin n’aime pas les murs. Elle rebondit, éclate au mauvais endroit, et c’est lui qu’elle jette à terre. Les kobolds en profitent pour resserrer le cercle.",
      "Il faut toute la hargne de ses compagnons pour dégager la famille. Linan et les siens gagnent la forteresse, Darrin aussi, brûlé et vexé. Quant au vacarme, tout Verdure l’a entendu."
    ]
  },
  "swift-force": {
    "successTitle": "Drek’Thar dégage le passage",
    "success": [
      "Drek’Thar se plante devant la famille et fait tourner sa lame. Le premier kobold recule, le deuxième aussi, et ceux qui ne reculent pas le regrettent. Derrière lui, le Clan relève Linan et forme un cercle autour des siens.",
      "Le guerrier ferme la marche jusqu’à la forteresse, en se retournant de temps à autre. Personne n’a envie de les suivre."
    ],
    "failureTitle": "Drek’Thar couvre un repli difficile",
    "failure": [
      "Ils sont petits, mais ils sont huit, et Drek’Thar ne peut pas regarder partout. Une lance trouve le défaut de son armure. Ses compagnons plongent dans la mêlée avant que les autres ne suivent.",
      "Linan et les siens sont tirés de là et courent jusqu’à la forteresse. Drek’Thar y arrive le dernier, en laissant des gouttes rouges sur les pavés."
    ]
  },
  "sanctuaire-tunnel": {
    "successTitle": "Une sortie discrète est ouverte",
    "success": [
      "Sislay longe le mur, attend qu’une patrouille tourne le coin, et se glisse jusqu’à une petite porte que personne ne surveille. La serrure cède avec un petit déclic, tandis que devant l’entrée principale, les pillards continuent de rire.",
      "Le prêtre et les paysans sortent un à un, sans un mot, et suivent le Clan jusqu’à la forteresse. Les incendiaires brûleront peut-être ce temple, mais il n’y aura plus personne dedans."
    ],
    "failureTitle": "La sortie ne peut pas être dégagée",
    "failure": [
      "La main de Sislay est déjà sur le loquet quand une voix l’interpelle. Une lame siffle, elle roule sur le côté, blessée, et n’a plus d’autre choix que de courir.",
      "Le Clan se replie vers la forteresse. Derrière eux, dans le temple, le prêtre et les paysans attendent toujours, et les fagots s’entassent devant la porte."
    ]
  },
  "sanctuaire-assaut": {
    "successTitle": "La diversion éloigne les assaillants",
    "success": [
      "Bjolnir charge droit sur la porte en faisant autant de bruit que possible, ce pour quoi il est très doué. Tous les pillards se tournent vers lui. Pendant ce temps, ses compagnons entrent par-derrière.",
      "Le prêtre rassemble les siens, le Clan les encadre, et tous courent vers les remparts. Quand les pillards comprennent, le temple est vide."
    ],
    "failureTitle": "Les pillards conservent leurs positions",
    "failure": [
      "Bjolnir charge, mais la ligne des pillards plie sans rompre, puis se referme sur lui. Il faut l’arracher de là, couvert de coups, sans avoir pu approcher de la porte.",
      "La forteresse se referme sur le Clan, et sur son échec. Dans le temple, des gens attendent encore. Il faudra trouver autre chose, et vite."
    ]
  },
  "moulin-furtif": {
    "successTitle": "L’embuscade est déjouée",
    "success": [
      "Ellyjobell rampe dans l’herbe et compte. Un guetteur derrière le muret, deux sous la charrette, un autre là-haut. Elle revient comme elle est partie, et le Clan sait désormais où dorment les pièges.",
      "Ceux qui attendaient une proie la voient surgir dans leur dos. Le combat est rapide. Le moulin est sauf, le grain aussi, et l’on rentre à la forteresse presque en riant, jusqu’à ce qu’une grande ombre passe sur la lune."
    ],
    "failureTitle": "Les guetteurs prennent l’avantage",
    "failure": [
      "Une branche craque. Le guetteur le plus proche se retourne, donne l’alerte, et Ellyjobell est blessée avant d’avoir pu rejoindre les siens.",
      "Le Clan la ramène derrière les remparts. Le moulin est toujours debout, mais les pillards aussi, et ils savent maintenant qu’on viendra."
    ]
  },
  "camp-liberation": {
    "successTitle": "Leosin et les captifs quittent le camp",
    "success": [
      "La diversion occupe les gardes pendant que Darrin et Drek’Thar progressent parmi les tentes. Ellyjobell avance à couvert dans les buissons pour soutenir leur intervention. Le groupe rejoint les captifs et leur ouvre un chemin de fuite.",
      "Leosin et les autres prisonniers sont ramenés vers Verdure. Le moine explique qu’il s’était laissé capturer pour enquêter sur le Culte; sa libération met fin à cette observation, mais lui permet de transmettre ce qu’il a appris."
    ]
  },
  "dragon-defendre": {
    "successTitle": "Le dragon abandonne son assaut",
    "success": [
      "Le dragon plonge, et les remparts tremblent. Personne ne lâche. Les gardes tirent, Bjolnir tient la ligne, et chaque compagnon frappe quand la bête passe à sa portée, encore, et encore, jusqu’à ce qu’elle doute.",
      "Alors elle vire, bat lourdement des ailes et s’enfonce dans la fumée. Le silence dure un instant, puis une clameur monte de la cour, et des inconnus se tombent dans les bras. On soigne les blessés, on ferme les yeux une heure. À l’aube, quelqu’un frappera à la porte."
    ]
  },
  "plan-sabotage": {
    "successTitle": "Le groupe se dirige vers les composants du rituel",
    "success": [
      "Les aventuriers choisissent de frapper les moyens qui alimentent l’invocation. Ils devront reconnaître les composants essentiels dans les lignes de ravitaillement, puis franchir leurs protections pour atteindre le relais.",
      "Le sabotage affaiblit le dispositif ennemi avant l’affrontement final. Des erreurs pendant l’approche laisseront cependant le rituel progresser."
    ]
  },
  "plan-decapitation": {
    "successTitle": "La troupe cherche le commandement du Culte",
    "success": [
      "Le Clan rassemble ses appuis pour percer jusqu’à la tente de commandement. Neutraliser le lieutenant doit désorganiser les troupes qui protègent le rituel et faciliter l’avance des alliés.",
      "Le groupe s’engage dans une confrontation directe. Les combattants s’exposent aux coups, et personne n’a le temps d’évacuer les civils."
    ]
  },
  "plan-evacuation": {
    "successTitle": "Le Clan donne la priorité aux réfugiés",
    "success": [
      "Le groupe se porte vers les civils pour dégager un passage hors des rues menacées. Les alliés affectés à cette protection devront tenir les assaillants à distance pendant que les réfugiés se rassemblent.",
      "Ce choix diminue leur exposition immédiate, mais mobilise des forces qui manqueront devant le cercle. Le rituel continuera de progresser pendant l’évacuation."
    ]
  },
  "evacuation-save-more": {
    "successTitle": "Les alliés prolongent l’évacuation",
    "success": [
      "Les aventuriers maintiennent le passage ouvert pour laisser sortir d’autres réfugiés. Une partie des combattants reste avec eux afin de protéger les derniers groupes contre les assaillants.",
      "Davantage de civils sont mis à l’abri, tandis que l’assaut contre le cercle perd des renforts et du temps. Le Clan doit maintenant rejoindre le rituel, dont la progression s’est accélérée."
    ]
  },
  "evacuation-secure-objective": {
    "successTitle": "Le groupe se reporte sur le cercle",
    "success": [
      "Le Clan quitte le passage des réfugiés pour concentrer ses forces sur le rituel. Les combattants rejoignent l’assaut et gênent les cultistes avant qu’ils puissent mener leurs préparatifs à leur terme.",
      "Cette intervention ralentit le cercle, mais les civils encore dans les rues disposent de moins de protection. Le danger qui pèse sur eux augmentera dans le bilan de cette variante."
    ]
  },
  "voler-oeufs": {
    "successTitle": "Le Clan emporte les deux œufs noirs",
    "success": [
      "Les gardiens vaincus, les aventuriers s’approchent des œufs de dragon noir et en récupèrent deux. Ils les protègent pour pouvoir les transporter hors de la grotte, en veillant à ne pas briser les coquilles.",
      "Le groupe doit encore examiner les appartements de Frulam Mondath avant de rentrer à Verdure. Les œufs seront ensuite chargés sur des chariots pour le voyage; leur naissance fera de Bjolnir le parent adoptif de Boule et Bill, comme dans le récit de la campagne."
    ]
  },
  "tunnel-temple": {
    "successTitle": "Le passage vers la rivière est dégagé",
    "success": [
      "Ellyjobell s’accroupit au bord de cette marée grise et se met à lui parler. Une illusion danse un peu plus loin et appuie ses propos. Les rats lèvent le museau, hésitent, puis s’ouvrent en deux comme un rideau. Le Clan passe, sur la pointe des pieds.",
      "Au bout, la porte est si rouillée qu’elle ne se souvient plus d’avoir été ouverte. Darrin s’acharne, elle gémit, elle cède, et l’air frais de la rivière leur saute au visage. Le temple est tout près, et les pillards aussi."
    ],
    "source": "JDR DD5 2023.xlsx — Tyranny of dragons!A24:A26"
  },
  "duel-accept": {
    "successTitle": "Drek’Thar abat Cyanwrath",
    "success": [
      "Dès le premier échange, quelque chose cloche dans le duel de Cyanwrath : son adversaire ne recule pas. Drek’Thar laisse passer les coups, attend, et frappe à chaque ouverture. Le demi-dragon met un genou à terre. Il ne se relèvera pas.",
      "Les otages courent vers la forteresse, et le guerrier revient à pas lents, au milieu des cris de joie. Nul ne l’en croyait capable, et lui-même a du mal à y croire. Cyanwrath est mort à Verdure ; aucune grotte ne le rendra."
    ],
    "failureTitle": "Drek’Thar tombe sous les coups de Cyanwrath",
    "failure": [
      "Drek’Thar ouvre bien le combat, mais Cyanwrath le lui reprend. Un coup le déséquilibre, un autre le jette à terre. Sur les remparts, ses compagnons serrent les poings : ils ont promis de ne pas intervenir.",
      "Le demi-dragon tient sa parole et relâche les otages. On ramène Drek’Thar vivant, au milieu de ceux qu’il vient de sauver, et il faudra du temps avant qu’il puisse reprendre les armes."
    ],
    "failureByState": {
      "dead": {
        "title": "Drek’Thar ne survit pas au duel",
        "paragraphs": [
          "Déjà blessé, Drek’Thar s’avance néanmoins contre Cyanwrath. Le guerrier tente de lui tenir tête, mais les coups du demi-dragon aggravent ses blessures jusqu’à l’abattre. Lorsque ses compagnons peuvent enfin le rejoindre, il est mort.",
          "Cyanwrath ordonne la libération des otages, que le Clan reconduit à la forteresse. Le duel a coûté la vie à Drek’Thar. Le Clan devra continuer sans lui. "
        ]
      }
    },
    "source": "What If du jeu, non attesté: respecter le résultat effectif des états, duelDone et cyanwrathDead. Ne sélectionner death que si characters.drekthar.state === 'dead'."
  }
};

