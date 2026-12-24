    // Approches supplémentaires confiées à d'autres compagnons : une blessure ou une capture ne doit pas
    // laisser une seule porte ouverte. Ce sont des variantes de jeu; elles n'ajoutent aucun fait à la chronique.
    const EXTRA_APPROACHES = [
      { roomId: 'cult_trail', option: {
        id: 'piste-betes', label: 'Option – Ellyjobell: Interroger les bêtes du sentier sur la colonne',
        characterId: 'ellyjobell', skill: 'nature',
        resolution: { difficulty: 2, skill: 'nature', risk: 'cost', deathType: 'replaceable' },
        onFailure: { variableDelta: { chaos: 1 }, message: 'Ellyjobell s’approche, et tout ce qui a des ailes s’envole d’un coup. Au loin, un pillard lève la tête et se demande ce qui a bien pu effrayer ces oiseaux.' },
        effects: { chaos: -1, message: 'Un écureuil, deux corneilles, un vieux blaireau de mauvaise humeur : tous ont vu passer la colonne. Ellyjobell les remercie, se relève, et montre du doigt par où la suivre sans croiser une seule sentinelle.' },
        intent: 'Ellyjobell se fie aux oiseaux et aux renards du sentier pour reconstituer le trajet de la colonne. Réussite: la piste se précise sans alerter le Culte. Échec: les bêtes s’enfuient et l’alerte monte, sans blessure.',
        riskText: 'Approche prudente : un échec augmente seulement l’alerte.',
        source: 'Variante de jeu proposée; événement non attesté dans la campagne jouée.' } },
      { roomId: 'cult_trail', option: {
        id: 'suivre-a-distance', label: 'Option – Sislay: Suivre la piste à distance',
        characterId: 'sislay', skill: 'tracking',
        resolution: { difficulty: 3, skill: 'tracking', risk: 'cost', deathType: 'replaceable' },
        effects: { chaos: -1, message: 'Sislay garde la colonne au bord du regard, ni plus près, ni plus loin. Vers le sud, des fumées montent. Elle les note, revient sur ses pas, et ramène le Clan sans avoir quitté l’ombre des arbres.' },
        onFailure: { variableDelta: { chaos: 1 }, message: 'La trace s’efface, reparaît, s’efface encore. Quand Sislay la retrouve, il faut courir pour rattraper le retard, et une troupe qui court s’entend. Devant, des pillards se retournent.' },
        intent: 'Sislay suit les traces sans se montrer, loin derrière la colonne. Réussite: le groupe approche du camp sans éveiller de soupçon. Échec: la piste est perdue un moment et l’alerte monte, sans que personne soit blessé ni capturé.',
        riskText: 'Approche prudente : un échec augmente seulement l’alerte.',
        source: 'Variante de jeu proposée; le survivant interrogé (Tyranny of dragons!42:43) situe le camp au sud, près des falaises.' } },
      { roomId: 'cult_trail', option: {
        id: 'observer-crete', label: 'Option – Bjolnir: Observer la colonne depuis une crête',
        characterId: 'bjolnir', skill: 'strategy',
        resolution: { difficulty: 3, skill: 'strategy', risk: 'cost', deathType: 'replaceable' },
        effects: { moraleGroupe: 1, message: 'Couché sur la crête, Bjolnir compte les hommes, les chariots, et retient qui marche devant. Puis il redescend, juste avant que le soleil ne vienne lui chatouiller le casque.' },
        onFailure: { variableDelta: { chaos: 1 }, message: 'Un instant, un seul, la silhouette d’un nain se découpe sur le ciel. Personne ne crie. Mais en bas, la colonne presse soudain le pas.' },
        intent: 'Bjolnir étudie la colonne depuis les hauteurs, puis rejoint ses compagnons. Réussite: le Clan sait à quoi s’attendre et son moral se renforce. Échec: il est aperçu et l’alerte monte, sans blessure.',
        riskText: 'Approche prudente : un échec augmente seulement l’alerte.',
        source: 'Variante de jeu proposée; événement non attesté dans la campagne jouée.' } },
      { roomId: 'cult_camp_exterior', option: {
        id: 'glisser-entre-rondes', label: 'Option – Sislay: Se glisser entre deux rondes',
        characterId: 'sislay', skill: 'stealth',
        resolution: { difficulty: 5, skill: 'stealth', risk: 'capture', deathType: 'replaceable' },
        effects: { chaos: -2, message: 'Un garde passe, un autre tarde. Entre les deux, il y a un morceau de nuit que personne ne surveille, et Sislay y fait entrer tout le Clan.' },
        intent: 'Sislay attend le changement de garde pour trouver la brèche. Réussite: le groupe approche sans bruit et l’alerte baisse nettement. Échec: elle peut être capturée par les sentinelles. Épreuve plus difficile que les autres approches.',
        riskText: 'Un échec peut entraîner sa capture.',
        source: 'Variante de jeu proposée; événement non attesté dans la campagne jouée.' } },
      { roomId: 'cult_camp_exterior', option: {
        id: 'couvert-vegetal', label: 'Option – Ellyjobell: Mener le groupe par le couvert des pins',
        characterId: 'ellyjobell', skill: 'nature',
        resolution: { difficulty: 4, skill: 'nature', risk: 'injury', deathType: 'replaceable' },
        effects: { chaos: -1, message: 'Ellyjobell avance de fossé en taillis, là où la lueur des feux ne va jamais, et les autres suivent en se griffant aux branches. Pas une sentinelle ne tourne la tête.' },
        intent: 'Ellyjobell choisit un chemin sous les branches, loin des feux. Réussite: le groupe se rapproche du camp à couvert. Échec: elle se blesse dans l’obscurité et fait du bruit.',
        riskText: 'Un échec peut blesser l’intervenante.',
        source: 'Variante de jeu proposée; événement non attesté dans la campagne jouée.' } },
      { roomId: 'hatchery_entry', option: {
        id: 'entree-magie', label: 'Option – Darrin: Faire sauter le verrou d’un trait de magie',
        characterId: 'darrin', skill: 'wild_magic',
        resolution: { difficulty: 6, skill: 'wild_magic', risk: 'injury', deathType: 'replaceable' },
        effects: { chaos: 1, message: 'Darrin tend un doigt, et le verrou saute dans une gerbe d’étincelles. La voie est ouverte. L’éclat, lui, descend déjà de galerie en galerie annoncer leur arrivée.' },
        intent: 'Darrin libère l’entrée par la magie sauvage. Réussite: la porte s’ouvre, au prix d’un vacarme qui accroît l’alerte. Échec: le sort lui échappe et le blesse.',
        riskText: 'Un échec peut blesser l’intervenant.',
        source: 'Variante de jeu proposée; événement non attesté dans la campagne jouée.' } },
      { roomId: 'hatchery_entry', option: {
        id: 'entree-epaule', label: 'Option – Drek’Thar: Enfoncer l’entrée à l’épaule',
        characterId: 'drekthar', skill: 'might',
        resolution: { difficulty: 4, skill: 'might', risk: 'injury', deathType: 'replaceable' },
        effects: { chaos: 1, message: 'Drek’Thar recule de trois pas, puis d’un quatrième, et la porte cède. Le fracas roule longtemps dans les profondeurs. On ne pourra pas dire qu’ils n’ont pas frappé.' },
        intent: 'Drek’Thar force le passage sans attendre. Réussite: la voie est ouverte, mais l’alerte monte. Épreuve plus facile que les autres approches. Échec: il se blesse contre le battant.',
        riskText: 'Un échec peut blesser l’intervenant.',
        source: 'Variante de jeu proposée; événement non attesté dans la campagne jouée.' } },
      { roomId: 'fungal_chamber', option: {
        id: 'fonges-reconnaitre', label: 'Option – Ellyjobell: Reconnaître les nappes dangereuses',
        characterId: 'ellyjobell', skill: 'nature',
        resolution: { difficulty: 4, skill: 'nature', risk: 'injury', deathType: 'replaceable' },
        effects: { chaos: -1, message: 'Celui-ci est bon à manger, celui-là pique un peu, et cet autre, là, vous tuerait un bœuf. Ellyjobell montre où poser le pied, et l’on obéit très exactement.' },
        intent: 'Ellyjobell se fie à sa connaissance des plantes et des champignons pour tracer un passage. Réussite: le groupe traverse sans réveiller la salle. Échec: elle inhale des spores et se blesse.',
        riskText: 'Un échec peut blesser l’intervenante.',
        source: 'Variante de jeu proposée; événement non attesté dans la campagne jouée.' } },
      { roomId: 'fungal_chamber', option: {
        id: 'fonges-eclaireur', label: 'Option – Sislay: Ouvrir la marche entre les spores',
        characterId: 'sislay', skill: 'tracking',
        resolution: { difficulty: 6, skill: 'tracking', risk: 'injury', deathType: 'replaceable' },
        effects: { moraleGroupe: 1, message: 'Sislay s’avance seule, éprouve la pierre du bout de la botte, puis fait un pas. Les autres la suivent, empreinte après empreinte, et pas un grain de spore ne s’envole.' },
        intent: 'Sislay éclaire la route en testant le sol avant chaque pas. Réussite: le groupe passe en silence et prend confiance. Échec: elle dérange les spores et se blesse.',
        riskText: 'Un échec peut blesser l’intervenante.',
        source: 'Variante de jeu proposée; événement non attesté dans la campagne jouée.' } },
      { roomId: 'egg_chamber', option: {
        id: 'detruire-oeufs-drekthar', label: 'What If — Drek’Thar: Détruire les œufs',
        forbiddenFlag: 'eggsDecided', characterId: 'drekthar', skill: 'might',
        resolution: { difficulty: 7, skill: 'might', risk: 'injury', deathType: 'replaceable' },
        effects: { moraleGroupe: 1, chaos: 1, message: 'Drek’Thar ne pose pas de question. L’épée se lève, retombe, et les coquilles éclatent. Un cri monte alors des profondeurs, qui n’a rien d’humain, et tout le repaire le reprend.' },
        onSuccess: { setFlags: { eggsDecided: true, eggsDestroyed: true, eggsStolen: false, eggsLeft: false }, gotoRoom: 'mondath_chamber' },
        riskText: 'Un échec peut blesser l’intervenant.',
        intent: 'Variante: Drek’Thar brise les œufs pour empêcher leur éclosion. Boule et Bill ne rejoindront pas le groupe dans ce parcours.',
        source: 'Variante de jeu proposée; événement non attesté dans la campagne jouée.' } },
      { roomId: 'egg_chamber', option: {
        id: 'laisser-oeufs-ellyjobell', label: 'What If — Ellyjobell: Laisser les œufs',
        forbiddenFlag: 'eggsDecided', characterId: 'ellyjobell', skill: 'nature',
        resolution: { difficulty: 6, skill: 'nature', risk: 'injury', deathType: 'replaceable' },
        effects: { chaos: -1, message: 'Ellyjobell remet chaque brindille à sa place, comme si personne n’était jamais venu. Puis elle recule, et ramène ses compagnons sans laisser une trace.' },
        onSuccess: { setFlags: { eggsDecided: true, eggsLeft: true, eggsStolen: false, eggsDestroyed: false }, gotoRoom: 'mondath_chamber' },
        riskText: 'Un échec peut blesser l’intervenante.',
        intent: 'Variante: poursuivre sans emporter les œufs. Boule et Bill ne rejoindront pas le groupe dans ce parcours.',
        source: 'Variante de jeu proposée; événement non attesté dans la campagne jouée.' } },
      { roomId: 'naerytar_swamp', option: {
        id: 'naerytar-piste', label: 'Option – Sislay: Repérer le sentier des relèves',
        characterId: 'sislay', skill: 'tracking',
        resolution: { difficulty: 3, skill: 'tracking', risk: 'injury', deathType: 'replaceable' },
        effects: { message: 'La vase garde tout. Sislay y lit les pas des gardes, ceux du matin, ceux du soir, et finit par savoir l’heure des relèves mieux que les gardes eux-mêmes.' },
        onSuccess: { variableDelta: { castleAlertLevel: -1 }, checkpoint: 'Repérage de Naerytar' },
        onFailure: { variableDelta: { castleAlertLevel: 1 }, message: 'Une branche casse sous sa botte. Sislay se fige. Là-haut, une lanterne se lève, balaie les roseaux, et ne s’éteint plus.' },
        onFailurePost: { checkpoint: 'Repérage de Naerytar' },
        intent: 'Sislay étudie les empreintes pour comprendre les rondes. Réussite: l’alerte du château diminue. Échec: elle est repérée, elle se blesse et l’alerte monte.',
        riskText: 'Un échec peut blesser l’intervenante.',
        source: 'Variante de jeu proposée; événement non attesté dans la campagne jouée.' } }
      ,{ roomId: 'old_tunnel', option: {
        id: 'tunnel-epaule', label: 'What If — Drek’Thar: Forcer la porte rouillée et chasser les rats',
        characterId: 'drekthar', skill: 'might', failForward: true, repeatable: true,
        resolution: { difficulty: 4, skill: 'might', risk: 'cost', dc: 12 },
        check: { ability: 'str', skillKey: 'athletics', kind: 'ability', label: 'Athlétisme', dc: 12 },
        intent: 'Sans attendre qu’Ellyjobell et Darrin soient prêts, Drek’Thar avance en tête, repousse les rats et enfonce la porte. Réussite: le passage s’ouvre sans bruit inutile. Échec: le vacarme porte jusqu’aux pillards et l’alerte monte, mais le Clan atteint tout de même la rivière.',
        riskText: 'Le Clan avance dans les deux cas. Le D20 fixe seulement le coût annoncé.',
        onSuccess: { gotoRoom: 'sanctuary_approach', message: 'Drek’Thar tape du pied, et les rats se le tiennent pour dit. Puis il s’occupe de la porte. L’air frais de la rivière entre d’un seul coup dans le tunnel.' },
        onFailure: { gotoRoom: 'sanctuary_approach', variableDelta: { chaos: 1 }, message: 'La porte cède, mais dans un tel fracas que toute la forteresse a dû trembler. Le Clan se retrouve au bord de la rivière. Les pillards ne sont pas sourds, et l’on s’attend à en voir surgir un.' },
        source: 'Variante de jeu proposée; le journal (Tyranny of dragons!24:25) rapporte une autre méthode.' } }
      ,{ roomId: 'old_tunnel', option: {
        id: 'tunnel-crochetage', label: 'What If — Sislay: Crocheter la porte rouillée',
        characterId: 'sislay', skill: 'stealth', failForward: true, repeatable: true,
        resolution: { difficulty: 4, skill: 'stealth', risk: 'cost', dc: 12 },
        check: { ability: 'dex', skillKey: null, kind: 'ability', label: 'Outils de voleur', dc: 12 },
        intent: 'Sislay prend ses outils de voleur et s’attaque à la serrure pendant que les autres tiennent les rats à distance. Réussite: la porte s’ouvre sans un bruit. Échec: la serrure cède après de longs essais et le groupe perd du temps.',
        riskText: 'Le Clan avance dans les deux cas. Le D20 fixe seulement le coût annoncé.',
        onSuccess: { gotoRoom: 'sanctuary_approach', message: 'Sislay souffle sur la rouille, glisse un outil dans la serrure et l’écoute, jusqu’au petit déclic. La rivière est là, juste derrière.' },
        onFailure: { gotoRoom: 'sanctuary_approach', variableDelta: { chaos: 1 }, message: 'La rouille tient bon. Sislay s’acharne, change d’outil, recommence, et le temps passe. Quand la porte s’ouvre enfin, les pillards ont resserré leurs lignes autour du temple.' },
        source: 'Variante de jeu proposée; le journal (Tyranny of dragons!24:25) rapporte une autre méthode.' } }
      ,{ roomId: 'dragon_assault', option: {
        id: 'dragon-brouillard', label: 'What If — Ellyjobell: Voiler les remparts pour désorienter le dragon',
        characterId: 'ellyjobell', skill: 'arcana', failForward: true,
        resolution: { difficulty: 4, skill: 'arcana', risk: 'cost', dc: 12 },
        check: { ability: 'int', skillKey: 'arcana', kind: 'ability', label: 'Arcanes', dc: 12 },
        intent: 'Ellyjobell étend un brouillard sur les remparts pendant que les gardes tirent à couvert. Réussite: le dragon perd ses cibles et s’éloigne. Échec: le brouillard gêne aussi les défenseurs; le dragon est chassé, mais le moral du groupe en souffre.',
        riskText: 'Le dragon est repoussé dans les deux cas, comme dans le journal. Le D20 fixe seulement le coût annoncé.',
        onSuccess: { gotoRoom: 'greenest_keep', setFlags: { dragonRepelled: true }, message: 'Un brouillard monte des remparts et engloutit la forteresse. Là-haut, le dragon tourne, cherche, et n’attaque plus que des ombres. Les flèches, elles, savent où il est. Il finit par s’éloigner.' },
        onFailure: { gotoRoom: 'greenest_keep', setFlags: { dragonRepelled: true }, variableDelta: { moraleGroupe: -1 }, message: 'Le brouillard monte, et plus personne n’y voit rien, ni le dragon, ni les archers. On se bat à l’aveugle, on se bouscule, on crie. La bête s’en va, mais nul ne saurait dire comment, et l’on en tremble encore.' },
        source: 'Variante de jeu proposée; le journal (Tyranny of dragons!32) ne détaille pas la méthode.' } }
      ,{ roomId: 'dragon_assault', option: {
        id: 'dragon-magie', label: 'What If — Darrin: Frapper le dragon de magie sauvage depuis les remparts',
        characterId: 'darrin', skill: 'wild_magic', failForward: true,
        resolution: { difficulty: 4, skill: 'wild_magic', risk: 'cost', dc: 14 },
        check: { ability: 'cha', skillKey: null, kind: 'attack', label: 'Attaque de sort', dc: 14 },
        intent: 'Darrin concentre ses sorts sur le dragon pendant que les gardes tirent. Réussite: l’assaut contraint la créature à s’éloigner. Échec: la magie sauvage dévie sur les remparts; le dragon est tout de même chassé, mais l’alerte monte.',
        riskText: 'Le dragon est repoussé dans les deux cas, comme dans le journal. Le D20 fixe seulement le coût annoncé.',
        onSuccess: { gotoRoom: 'greenest_keep', setFlags: { dragonRepelled: true }, message: 'Darrin lève les deux mains, et le ciel lui répond. Un éclair, un autre, une gerbe de feu froid, et le dragon décide que cette proie-là ne vaut pas tant de peine.' },
        onFailure: { gotoRoom: 'greenest_keep', setFlags: { dragonRepelled: true }, variableDelta: { chaos: 1 }, message: 'L’un des sorts n’en fait qu’à sa tête et frappe les remparts. Des pierres volent, des gardes se couchent. Le dragon s’en va pourtant, et chacun regarde Darrin, puis le trou dans le mur, puis Darrin.' },
        source: 'Variante de jeu proposée; le journal (Tyranny of dragons!32) ne détaille pas la méthode.' } },
      { roomId: 'cult_camp_exterior', option: { id: 'chaos-mot-de-passe', label: 'Option absurde — Bjolnir: Réclamer poliment le mot de passe', onSelect: 'silly_cult_password',
        intent: 'Aborder les sentinelles comme si l’on était attendu.', riskText: 'Choix chaotique : sans gravité, mais il peut attirer l’attention.' } },
      { roomId: 'hatchery_entry', option: { id: 'chaos-frapper', label: 'Option absurde — Drek’Thar: Frapper à la porte et attendre', onSelect: 'silly_knock_door',
        intent: 'Respecter les usages, même ici.', riskText: 'Choix chaotique : sans gravité, mais il peut attirer l’attention.' } },
      { roomId: 'fungal_chamber', option: { id: 'chaos-champignon', label: 'Option absurde — Darrin: Goûter un champignon luminescent', onSelect: 'silly_taste_mushroom',
        intent: 'La curiosité l’emporte sur la prudence.', riskText: 'Choix chaotique : sans gravité, mais il peut attirer l’attention.' } },
      { roomId: 'roper_lair', option: { id: 'chaos-nommer', label: 'Option absurde — Ellyjobell: Donner un nom à la créature', onSelect: 'silly_name_roper',
        intent: 'Parler d’abord, combattre ensuite.', riskText: 'Choix chaotique : sans gravité, mais il peut attirer l’attention.' } },
      { roomId: 'egg_chamber', option: { id: 'chaos-berceuse', label: 'Option absurde — Ellyjobell: Chanter une berceuse aux œufs', onSelect: 'silly_egg_lullaby',
        intent: 'Un instant de douceur au milieu de la grotte.', riskText: 'Choix chaotique : sans gravité, mais il peut attirer l’attention.' } },
      { roomId: 'portal_chamber', option: { id: 'chaos-portail', label: 'Option absurde — Darrin: Demander poliment au portail de s’ouvrir', onSelect: 'silly_knock_portal',
        intent: 'On ne sait jamais.', riskText: 'Choix chaotique : sans gravité, mais il peut attirer l’attention.' } },
      { roomId: 'mill_approach', option: { id: 'chaos-farine', label: 'Option absurde — Drek’Thar: Charger en criant « Pour la farine ! »', onSelect: 'silly_flour_charge',
        intent: 'Un cri de guerre inattendu.', riskText: 'Choix chaotique : sans gravité, mais il peut attirer l’attention.' } },
      { roomId: 'old_tunnel', option: { id: 'chaos-rat', label: 'Option absurde — Ellyjobell: Nommer un rat éclaireur officiel', onSelect: 'silly_rat_scout',
        intent: 'Les rats méritent des égards.', riskText: 'Choix chaotique : sans gravité, mais il peut attirer l’attention.' } },
      {
        "roomId": "cult_trail",
        "option": {
          "id": "piste-faux-feu",
          "label": "What If — Darrin: Faire naître un faux feu de camp à l’écart de la piste",
          "characterId": "darrin",
          "skill": "arcana",
          "resolution": {
            "difficulty": 3,
            "skill": "arcana",
            "risk": "cost",
            "deathType": "replaceable"
          },
          "effects": {
            "chaos": -1,
            "moraleGroupe": 1,
            "message": "Un feu de camp s’allume dans la nuit, là où il n’y a jamais eu de feu de camp. Deux traînards s’y précipitent pour se chauffer les mains. Pendant qu’ils cherchent la braise, le Clan est déjà loin."
          },
          "onFailure": {
            "variableDelta": {
              "chaos": 1
            },
            "message": "Darrin voulait un petit feu discret. Le sien crépite comme une forêt entière. Une sentinelle se retourne, fronce les sourcils, puis hausse les épaules ; mais elle garde désormais la main sur son arme."
          },
          "intent": "Darrin crée l’illusion d’un feu de camp loin de la piste. Réussite: les traînards s’y précipitent et le Clan passe sans bruit. Échec: l’illusion crépite trop fort et attire l’attention.",
          "riskText": "Approche prudente : un échec augmente seulement l’alerte.",
          "source": "Variante de jeu proposée; événement non attesté dans la campagne jouée."
        }
      },
      {
        "roomId": "cult_trail",
        "option": {
          "id": "piste-eau-blesse",
          "label": "What If — Bjolnir: Offrir de l’eau à un pillard blessé laissé en arrière",
          "characterId": "bjolnir",
          "skill": "diplomacy",
          "resolution": {
            "difficulty": 3,
            "skill": "diplomacy",
            "risk": "cost",
            "deathType": "replaceable"
          },
          "effects": {
            "chaos": -1,
            "moraleGroupe": 1,
            "message": "Le pillard attendait un coup de grâce, et c’est une gourde qu’on lui tend. Il boit, regarde Bjolnir sans comprendre, et murmure que le camp est au sud, près des falaises. Puis il s’endort. Le Clan repart, le cœur un peu plus léger."
          },
          "onFailure": {
            "variableDelta": {
              "chaos": 1
            },
            "message": "Bjolnir s’approche, sa gourde à la main. L’homme voit surtout le marteau, et hurle de toutes ses forces. Le cri court de colline en colline."
          },
          "intent": "Bjolnir refuse de laisser un blessé sans soin et lui tend sa gourde. Réussite: le pillard confirme le camp au sud, près des falaises, et le Clan reprend confiance. Échec: le blessé appelle à l’aide.",
          "riskText": "Approche prudente : un échec augmente seulement l’alerte.",
          "source": "Variante de jeu proposée; événement non attesté dans la campagne jouée."
        }
      },
      {
        "roomId": "cult_camp_exterior",
        "option": {
          "id": "camp-mirage-releve",
          "label": "What If — Darrin: Projeter l’image d’une relève qui s’éloigne",
          "characterId": "darrin",
          "skill": "arcana",
          "resolution": {
            "difficulty": 4,
            "skill": "arcana",
            "risk": "cost",
            "deathType": "replaceable"
          },
          "effects": {
            "chaos": -1,
            "message": "Au fond du chemin, une relève s’éloigne d’un pas tranquille. Elle n’existe pas, mais les sentinelles l’ignorent, et vont voir de plus près. Le Clan prend leur place dans l’ombre."
          },
          "onFailure": {
            "variableDelta": {
              "chaos": 1
            },
            "message": "La relève marche fort bien, jusqu’au moment où elle se déchire en deux au milieu du chemin. Les sentinelles se regardent, se rapprochent, et appellent les autres."
          },
          "intent": "Darrin projette une relève fantôme au fond du chemin. Réussite: les sentinelles quittent leur poste pour l’inspecter. Échec: l’image vacille et les rend méfiantes.",
          "riskText": "Approche prudente : un échec augmente seulement l’alerte.",
          "source": "Variante de jeu proposée; événement non attesté dans la campagne jouée."
        }
      },
      {
        "roomId": "cult_camp_exterior",
        "option": {
          "id": "camp-bras-de-fer",
          "label": "What If — Drek’Thar: Défier une sentinelle à un bras de fer silencieux",
          "characterId": "drekthar",
          "skill": "might",
          "resolution": {
            "difficulty": 4,
            "skill": "might",
            "risk": "injury",
            "deathType": "replaceable"
          },
          "effects": {
            "moraleGroupe": 1,
            "chaos": 1,
            "message": "Drek’Thar pose le coude sur un tronc couché et attend. La sentinelle hésite, sourit, s’assoit, et la lutte commence sans un mot. Puis son bras touche le bois, elle s’incline, belle joueuse, et regarde ailleurs pendant que les compagnons retiennent un fou rire."
          },
          "onFailure": {
            "variableDelta": {
              "chaos": 1
            },
            "message": "Le tronc craque, le bras aussi, ou presque, et Drek’Thar se relève en se tenant l’épaule. La sentinelle rit. Elle rit même beaucoup trop fort."
          },
          "intent": "Drek’Thar défie une sentinelle à un bras de fer, sans un mot. Réussite: il l’emporte et le Clan reprend confiance, au prix d’un peu de bruit. Échec: il se blesse.",
          "riskText": "Un échec peut blesser l’intervenant.",
          "source": "Variante de jeu proposée; événement non attesté dans la campagne jouée."
        }
      },
      {
        "roomId": "hatchery_entry",
        "option": {
          "id": "entree-chauves-souris",
          "label": "What If — Ellyjobell: Demander aux chauves-souris du seuil de les guider",
          "characterId": "ellyjobell",
          "skill": "nature",
          "resolution": {
            "difficulty": 4,
            "skill": "nature",
            "risk": "cost",
            "deathType": "replaceable"
          },
          "effects": {
            "chaos": -1,
            "message": "Ellyjobell siffle tout bas. Des centaines d’ailes se décrochent de la voûte et tournoient devant l’ouverture, si serrées que l’on n’y voit plus rien. Le Clan entre dans leur ombre."
          },
          "onFailure": {
            "variableDelta": {
              "chaos": 1
            },
            "message": "Ellyjobell siffle, et les chauves-souris le prennent mal. Elles s’enfuient en criant, toutes ensemble, et dans la grotte, quelqu’un lève les yeux."
          },
          "intent": "Ellyjobell siffle aux chauves-souris du seuil. Réussite: elles s’envolent en spirale et masquent l’entrée du Clan. Échec: elles s’égaillent en criant.",
          "riskText": "Approche prudente : un échec augmente seulement l’alerte.",
          "source": "Variante de jeu proposée; événement non attesté dans la campagne jouée."
        }
      },
      {
        "roomId": "hatchery_entry",
        "option": {
          "id": "entree-priere",
          "label": "What If — Bjolnir: Prier Eldath avant de descendre",
          "characterId": "bjolnir",
          "skill": "redemption",
          "resolution": {
            "difficulty": 4,
            "skill": "redemption",
            "risk": "cost",
            "deathType": "replaceable"
          },
          "effects": {
            "moraleGroupe": 1,
            "message": "Bjolnir s’agenouille devant ce trou noir et prie Eldath, qui aime l’eau calme et les cœurs en paix. Quand il se relève, chacun respire un peu mieux, et l’on descend."
          },
          "onFailure": {
            "variableDelta": {
              "moraleGroupe": -1
            },
            "message": "La prière de Bjolnir s’enfonce dans la grotte, rebondit, et revient plus grave qu’elle n’était partie. On se regarde. Qui d’autre l’a entendue ?"
          },
          "intent": "Bjolnir s’agenouille devant l’entrée et prie Eldath pour que la paix accompagne ceux qui descendent. Réussite: le moral du Clan se renforce. Échec: la prière résonne trop fort dans la grotte.",
          "riskText": "Approche prudente : un échec n’affecte que le moral.",
          "source": "Variante de jeu proposée; événement non attesté dans la campagne jouée."
        }
      },
      {
        "roomId": "fungal_chamber",
        "option": {
          "id": "fonges-epee",
          "label": "What If — Drek’Thar: Tailler la voie à grands coups d’épée dans les fonges",
          "characterId": "drekthar",
          "skill": "might",
          "resolution": {
            "difficulty": 5,
            "skill": "might",
            "risk": "injury",
            "deathType": "replaceable"
          },
          "effects": {
            "moraleGroupe": 1,
            "chaos": 1,
            "message": "Drek’Thar moissonne. Les chapeaux tombent, un nuage violet monte, et quand il retombe, il y a un couloir là où il y avait un jardin. Le Clan s’y engage en toussant."
          },
          "onFailure": {
            "variableDelta": {
              "chaos": 1
            },
            "message": "Le premier coup d’épée libère un nuage, et Drek’Thar est dedans. Il titube, il éternue, et sa quinte de toux fait le tour de la caverne."
          },
          "intent": "Drek’Thar tranche les fonges à grands coups d’épée. Réussite: un couloir s’ouvre et le Clan reprend confiance, mais les spores donnent l’alerte. Échec: il se blesse dans le nuage.",
          "riskText": "Un échec peut blesser l’intervenant.",
          "source": "Variante de jeu proposée; événement non attesté dans la campagne jouée."
        }
      },
      {
        "roomId": "fungal_chamber",
        "option": {
          "id": "fonges-lueur",
          "label": "What If — Darrin: Allumer une lueur froide qui fait reculer les spores",
          "characterId": "darrin",
          "skill": "arcana",
          "resolution": {
            "difficulty": 4,
            "skill": "arcana",
            "risk": "cost",
            "deathType": "replaceable"
          },
          "effects": {
            "chaos": -1,
            "message": "Une lumière froide naît dans la main de Darrin. Les spores reculent devant elle, comme la brume devant le matin, et le passage se dégage sans un bruit."
          },
          "onFailure": {
            "variableDelta": {
              "chaos": 1
            },
            "message": "Les champignons adorent la lumière, voilà ce que Darrin vient d’apprendre. Ils se gonflent, se redressent, et un grondement sourd court sous la voûte."
          },
          "intent": "Darrin allume une lueur froide au bout de son focalisateur. Réussite: les nappes de spores reculent et le passage se dégage sans bruit. Échec: la lueur attire les champignons.",
          "riskText": "Approche prudente : un échec augmente seulement l’alerte.",
          "source": "Variante de jeu proposée; événement non attesté dans la campagne jouée."
        }
      },
      {
        "roomId": "naerytar_swamp",
        "option": {
          "id": "naerytar-heron",
          "label": "What If — Ellyjobell: Charmer un héron pour qu’il guette les rondes",
          "characterId": "ellyjobell",
          "skill": "nature",
          "resolution": {
            "difficulty": 3,
            "skill": "nature",
            "risk": "cost",
            "deathType": "replaceable"
          },
          "effects": {
            "castleAlertLevel": -1,
            "message": "Un héron vient se percher sur une souche et prend son rôle très au sérieux. À chaque patrouille, il bat des ailes. Ellyjobell n’a plus qu’à regarder l’oiseau."
          },
          "onFailure": {
            "variableDelta": {
              "castleAlertLevel": 1
            },
            "message": "Le héron n’aime pas qu’on lui donne des ordres. Il s’envole en criant, et une lanterne se tourne lentement vers les roseaux."
          },
          "intent": "Ellyjobell charme un héron pour qu’il guette les rondes. Réussite: il bat des ailes dès qu’une patrouille approche, l’alerte du château baisse. Échec: il s’envole en criant.",
          "riskText": "Approche prudente : un échec augmente seulement l’alerte du château.",
          "source": "Variante de jeu proposée; événement non attesté dans la campagne jouée."
        }
      },
      {
        "roomId": "castle_naerytar",
        "option": {
          "id": "naerytar-pelerins",
          "label": "What If — Bjolnir: Faire passer le Clan pour des pèlerins d’Eldath égarés",
          "characterId": "bjolnir",
          "skill": "diplomacy",
          "resolution": {
            "difficulty": 5,
            "skill": "diplomacy",
            "risk": "cost",
            "deathType": "replaceable"
          },
          "effects": {
            "castleAlertLevel": -1,
            "message": "Bjolnir bénit les gardes d’un geste large, les remercie de leur accueil, et leur demande s’ils ont bien prié ce matin. Les gardes regardent leurs bottes. Le Clan passe."
          },
          "onFailure": {
            "variableDelta": {
              "castleAlertLevel": 2,
              "moraleGroupe": -1
            },
            "message": "Une bénédiction, dans cette cour de brutes ? On ricane, puis on ne ricane plus, et le cercle se resserre. Le paladin ravale son sermon, et le Clan sa fierté."
          },
          "intent": "Bjolnir présente le Clan comme des pèlerins égarés de la déesse de la paix. Réussite: les gardes détournent le regard et l’alerte baisse. Échec: personne n’est dupe, l’alerte monte et le moral souffre.",
          "riskText": "Le Clan avance dans les deux cas; un échec coûte de l’alerte et du moral.",
          "source": "Variante de jeu proposée; événement non attesté dans la campagne jouée."
        }
      },
      {
        "roomId": "castle_naerytar",
        "option": {
          "id": "naerytar-betes",
          "label": "What If — Ellyjobell: Libérer les bêtes de somme pour semer le désordre",
          "characterId": "ellyjobell",
          "skill": "nature",
          "resolution": {
            "difficulty": 5,
            "skill": "nature",
            "risk": "cost",
            "deathType": "replaceable"
          },
          "effects": {
            "castleAlertLevel": 1,
            "moraleGroupe": 1,
            "message": "Ellyjobell ouvre l’enclos et chuchote quelques mots. L’instant d’après, la cour n’est plus que cris, poussière et bêtes affolées. Le Clan la traverse en souriant."
          },
          "onFailure": {
            "variableDelta": {
              "castleAlertLevel": 2
            },
            "message": "Les bêtes s’enfuient, comme prévu, mais droit sur le Clan. On plonge, on roule, on s’étale dans la boue, et les gardes accourent voir ce qui se passe."
          },
          "intent": "Ellyjobell ouvre les enclos des bêtes de somme. Réussite: la cour se remplit de cris et de poussière, le Clan rit sous cape, mais l’alerte monte un peu. Échec: les bêtes se ruent vers le Clan.",
          "riskText": "Désordre assumé : même en cas de succès, l’alerte du château monte.",
          "source": "Variante de jeu proposée; événement non attesté dans la campagne jouée."
        }
      },
      {
        "roomId": "northern_road",
        "option": {
          "id": "caravane-spectacle",
          "label": "What If — Darrin: Offrir un spectacle d’étincelles aux marchands",
          "characterId": "darrin",
          "skill": "arcana",
          "resolution": {
            "difficulty": 3,
            "skill": "arcana",
            "risk": "cost",
            "deathType": "replaceable"
          },
          "effects": {
            "moraleGroupe": 1,
            "chaos": -1,
            "message": "Des gerbes rouges, bleues, dorées jaillissent des doigts de Darrin, et toute la caravane fait cercle. On applaudit, on boit, on parle trop. Le Clan, assis au milieu, n’a plus qu’à écouter."
          },
          "onFailure": {
            "variableDelta": {
              "chaos": 1
            },
            "message": "Le final était splendide, jusqu’à ce qu’une bâche prenne feu. On l’éteint à grands cris. Darrin salue, mais dans la foule, certains ne regardent plus les étincelles : ils le regardent, lui."
          },
          "intent": "Darrin amuse les marchands d’étincelles colorées pendant que les autres écoutent. Réussite: on parle volontiers et la route paraît plus légère. Échec: une étincelle met le feu à une bâche.",
          "riskText": "Approche prudente : un échec augmente seulement l’alerte.",
          "source": "Variante de jeu proposée; événement non attesté dans la campagne jouée."
        }
      }
    ];
    EXTRA_APPROACHES.forEach(({roomId,option}) => rooms[roomId].options.push(option));

