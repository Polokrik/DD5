    function writeContext(text) {
      const line = document.createElement('div');
      line.textContent = text;
      const log = document.getElementById('eventLog');
      log.appendChild(line);
      uiState.log.push(String(text));
      if (uiState.log.length > 200) { uiState.log.shift(); log.firstElementChild?.remove(); }
      if (!String(text).startsWith('>') && !String(text).startsWith('[DEBUG]')) {
        uiState.feedback = text;
        renderFeedback();
      }
    }

    function updateStatusStrip() {
      const moralPct = Math.round((variables.moraleGroupe + 5) * 10), alertPct = Math.round(Math.max(0, Math.min(6, variables.chaos)) / 6 * 100);
      statusEl.textContent = gameState.roomId === 'title_screen' ? '' : `Niveau ${getAdventureLevel()} · Moral ${moralPct} % · Alerte ${alertPct} %`;
      document.getElementById('undoButton').disabled = !findDecisionCheckpoint();
    }

    function renderFeedback() {
      const feedback = document.getElementById('feedback');
      feedback.textContent = uiState.feedback;
      feedback.hidden = !uiState.feedback || Boolean(gameState.lastReport);
      feedback.classList.toggle('failure', /GAME OVER|impossible|refusé|corrompu|Aucun checkpoint/.test(uiState.feedback));
    }

    function portraitImage(id) {
      const img = document.createElement('img');
      img.src = getPortrait(id); img.alt = ''; img.className = 'portrait'; img.width = 32; img.height = 48;
      return img;
    }

    const FEMALE_COMPANIONS = new Set(['ellyjobell', 'sislay']);
    const agree = (id, masculine, feminine) => FEMALE_COMPANIONS.has(id) ? feminine : masculine;
    const stateLabel = (id, state) => FEMALE_COMPANIONS.has(id)
      ? { injured: 'Blessée', captured: 'Capturée', dead: 'Décédée', retired: 'Retirée' }[state] ?? PRESENTATION.states[state]
      : PRESENTATION.states[state];
    const HEALTH_POINTS = { active: 3, injured: 2, down: 1, dead: 0 };

    function renderParty() {
      const list = document.getElementById('partyList');
      list.replaceChildren();
      const present = Object.entries(characters).filter(([, c]) => ['active', 'injured', 'down'].includes(c.state));
      document.getElementById('partyCount').textContent = `${present.length} compagnons`;
      present.forEach(([id, c]) => {
        const button = document.createElement('button'); button.className = 'party-person'; button.dataset.state = c.state;
        button.setAttribute('aria-label', `${c.name}, ${stateLabel(id, c.state)}. Voir la compagnie`);
        const text = document.createElement('span'), name = document.createElement('strong'), state = document.createElement('small');
        name.textContent = PRESENTATION.people[id]?.short ?? c.name; state.textContent = stateLabel(id, c.state);
        const health = HEALTH_POINTS[c.state] ?? 0, bar = document.createElement('span'), stack = document.createElement('span');
        bar.className = 'health'; bar.dataset.health = String(health); bar.setAttribute('role', 'img');
        const saves = c.state === 'down' ? ` Jets de mort : ${c.deathSaves?.s ?? 0} réussite(s), ${c.deathSaves?.f ?? 0} échec(s).` : '';
        bar.setAttribute('aria-label', `Santé ${health} sur 3.${saves}`); bar.title = `Santé ${health}/3.${saves}`;
        for (let i = 0; i < 3; i++) bar.appendChild(document.createElement('i'));
        stack.className = 'portrait-stack'; stack.append(portraitImage(id), bar);
        text.append(name, state); button.append(stack, text);
        button.addEventListener('click', () => openCompany(id)); list.appendChild(button);
      });
    }

    // Les marques de méthode (« What If », « Chronique ») deviennent un repère discret plutôt qu'un préfixe du titre.
    const CHOICE_TAG = /^(Option absurde|What If|Chronique)\s*[–—-]\s*/;
    const CHOICE_BADGES = { 'What If': 'Et si…' };
    const EXIT_LABELS = { nord: 'Continuer vers le nord', sud: 'Revenir vers le sud', est: 'Aller vers l’est', ouest: 'Aller vers l’ouest' };

    function choiceGroup(choice) {
      const option = choice.option, id = option.id;
      if (choice.direction) return choice.forward ? 1 : 6;
      if (STORY_CHOICES.has(id)) return 0;
      if (/^navigation-/.test(id)) return 7;
      if (/^(repos-|point-)/.test(id)) return 5;
      if (String(option.onSelect).startsWith('silly_')) return 4;
      if (/^rescue-start-/.test(id)) return 3;
      return 2;
    }

    // Une sortie avance si elle mène à une scène plus loin dans l'ordre de la campagne.
    let roomOrderCache = null;
    function isForwardRoom(from, to) {
      if (!roomOrderCache) {
        const order = ['ACT_I', 'ACT_II', 'ACT_III', 'ACT_IV', 'ACT_V'].flatMap(act => DATA.actRooms[act] ?? []);
        roomOrderCache = new Map(order.map((id, index) => [id, index]));
      }
      return (roomOrderCache.get(to) ?? -1) > (roomOrderCache.get(from) ?? Infinity);
    }

    function getPresentedChoices() {
      if (gameState.lastReport) {
        const pending = getD20AnimationPending(), back = findDecisionCheckpoint(), restart = !back && gameState.roomId === 'title_screen';
        return [
          { option: { id: pending ? 'dice-skip' : 'report-continue', label: pending ? 'Afficher le résultat maintenant' : gameState.lastReport.rolledBack ? 'Reprendre avant cette décision' : `Poursuivre : ${getCurrentRoom().title}` }, continuation: !pending, skipDice: pending, shortcut: 1 },
          { option: { id: back ? 'report-back' : restart ? 'report-restart' : 'report-home', label: back ? 'Revenir avant une décision' : restart ? 'Commencer une nouvelle partie' : 'Revenir à l’accueil', intent: back ? 'Le conteur reprend son récit juste avant ce choix.' : restart ? 'Repartir à Verdure avec tous les compagnons du début.' : 'Conserver la sauvegarde et quitter la scène.' }, decisionBack: Boolean(back), restart, home: !back && !restart, shortcut: 2 }
        ];
      }
      const options = getAvailableOptions(gameState.roomId);
      if (gameState.roomId !== 'title_screen') {
        const choices = options.map((option,index) => ({ option,index }));
        const canTravel = Object.values(characters).some(c => ['active', 'injured'].includes(c.state));
        Object.entries(canTravel ? getCurrentRoom()?.exits ?? {} : {}).forEach(([direction, destination]) => {
          const forward = isForwardRoom(gameState.roomId, destination);
          choices.push({ direction, forward, index: -2,
            option: { id: `exit-${direction}`, label: `${forward ? 'Avancer' : 'Revenir'} : ${rooms[destination]?.title ?? EXIT_LABELS[direction]}`,
              intent: forward ? 'Le Clan reprend la route, sans chercher d’autre épreuve.' : 'Le Clan revient sur ses pas. Rien n’est perdu.' } });
        });
        // Le choix joué dans la campagne d'abord, puis la sortie qui fait avancer, puis les autres approches.
        return choices.map((choice, position) => ({ choice, position, group: choiceGroup(choice) }))
          .sort((a, b) => a.group - b.group || a.position - b.position)
          .map(({ choice, group }, slot) => ({ ...choice, story: group <= 1, shortcut: slot + 1 }));
      }
      return [
        { option: { id:'title-new',label:'Commencer l’aventure' },index:options.findIndex(o=>o.id==='title-new'),shortcut:1 },
        { option: { id:'title-continue',label:'Reprendre ma partie' },index:options.findIndex(o=>o.id==='title-continue'),shortcut:2 },
        { option: { id:'read-chronicle',label:'Lire la chronique' },journal:true,shortcut:3 }
      ];
    }

    function executePresentedChoice(shortcut) {
      const choice = getPresentedChoices().find(c => c.shortcut === Number(shortcut));
      if (!choice || choice.index === -1) return;
      if (choice.skipDice) { finishD20Animation(); return; }
      if (choice.direction) { handleCommand(`go ${choice.direction}`); return; }
      if (choice.restart) { handleSpecialSelection('restart_campaign'); refreshInterface(); focusNarrative(); return; }
      if (choice.decisionBack) { restoreDecisionCheckpoint(); saveGame(); refreshInterface(); focusNarrative(); return; }
      if (choice.home) { handleSpecialSelection('return_title'); refreshInterface(); focusNarrative(); return; }
      if (choice.continuation) {
        gameState.lastReport = null; uiState.effect = null; uiState.diceAnimation = null; uiState.feedback = '';
        refreshInterface(); if (gameState.roomId !== 'title_screen') saveGame(); focusNarrative(); return;
      }
      if (choice.journal) { openJournal('chronicle'); return; }
      chooseOption(String(choice.index+1));
    }

    // Effets chiffrés : chaque point de jauge est converti en pourcentage pour que le joueur voie ce qui change.
    const FX_POINTS = { moraleGroupe: { label: 'Moral', pct: 10, good: 1 }, chaos: { label: 'Alerte', pct: 17, good: -1 },
      castleAlertLevel: { label: 'Alerte du château', pct: 20, good: -1 }, publicTrust: { label: 'Confiance publique', pct: 5, good: 1 } };
    const FACTION_LABELS = { harpers: 'Ménestrels', zhentarim: 'Zhentarim', cult: 'Culte', gauntlet: 'Gantelet', enclave: 'Enclave d’Émeraude', lords: 'Alliance des Seigneurs' };
    const signedPct = value => `${value > 0 ? '+' : '−'}${Math.abs(value)} %`;

    function chipsFromDeltas(delta) {
      const chips = [];
      Object.entries(FX_POINTS).forEach(([key, unit]) => {
        const points = Number(delta[key]) || 0;
        if (points) chips.push({ label: unit.label, text: signedPct(points * unit.pct), tone: points * unit.good > 0 ? 'good' : 'bad' });
      });
      Object.entries(delta.factions ?? {}).forEach(([faction, points]) => {
        if (points) chips.push({ label: FACTION_LABELS[faction] ?? faction, text: signedPct(points * 5), tone: points > 0 ? 'good' : 'bad' });
      });
      return chips;
    }

    // Lit les variations annoncées par une option (effets immédiats, branche de réussite ou d'échec).
    function collectDeltas(...sources) {
      const total = { factions: {} };
      sources.filter(Boolean).forEach(source => {
        const delta = source.variableDelta ?? {};
        ['moraleGroupe', 'chaos', 'publicTrust', 'castleAlertLevel'].forEach(key => {
          total[key] = (total[key] ?? 0) + (Number(source[key]) || 0) + (Number(delta[key]) || 0);
        });
        [source.councilReputation, delta.councilReputation, source.factionTrust, delta.factionTrust].forEach(group => {
          Object.entries(group ?? {}).forEach(([faction, points]) => { total.factions[faction] = (total.factions[faction] ?? 0) + (Number(points) || 0); });
        });
      });
      return total;
    }

    function effectChips(option) {
      const chaotic = CHAOTIC_CHOICES[option.onSelect];
      if (chaotic) return { always: chipsFromDeltas(collectDeltas(chaotic)), success: [], failure: [] };
      if (!option.resolution) return { always: chipsFromDeltas(collectDeltas(option.effects, option.onSuccess)), success: [], failure: [] };
      return { always: [], success: chipsFromDeltas(collectDeltas(option.effects, option.onSuccess)), failure: chipsFromDeltas(collectDeltas(option.onFailure)) };
    }

    function chipElement(chip) {
      const element = document.createElement('span'); element.className = `fx ${chip.tone}`;
      if (chip.label) { const label = document.createElement('small'); label.textContent = chip.label; element.append(label); }
      element.append(document.createTextNode ? document.createTextNode(chip.text) : chip.text);
      return element;
    }

    function effectsDiff(before) {
      const factions = {};
      ['councilReputation', 'factionTrust'].forEach(key => Object.entries(variables[key] ?? {}).forEach(([faction, value]) => {
        const previous = (key === 'councilReputation' ? before.reputation : before.trust)?.[faction] ?? 0;
        if (value !== previous) factions[faction] = (factions[faction] ?? 0) + value - previous;
      }));
      return chipsFromDeltas({ moraleGroupe: variables.moraleGroupe - before.morale, chaos: variables.chaos - before.chaos,
        castleAlertLevel: (variables.castleAlertLevel ?? 0) - (before.castleAlert ?? 0), publicTrust: variables.publicTrust - (before.publicTrust ?? variables.publicTrust), factions });
    }

    // Les descriptions écrites en points deviennent des pourcentages à l'affichage.
    function pointsToPercent(text) {
      const unit = { moral: 10, alerte: 17, chaos: 17, confiance: 5 };
      return text
        .replace(/\b(moral|alerte|chaos)(\s+)([+−-])(\d+)(?![\d%])/gi, (m, word, gap, sign, n) => `${word.toLowerCase() === 'chaos' ? 'alerte' : word}${gap}${sign}${Number(n) * unit[word.toLowerCase()]} %`)
        .replace(/\b(Ménestrels|Gantelet|Enclave|Seigneurs|Zhentarim|Culte|confiance(?: publique| générale)?)(\s+)([+−-])(\d+)(?![\d%])/g, (m, word, gap, sign, n) => `${word}${gap}${sign}${Number(n) * 5} %`);
    }

    // Les descriptions de choix sont écrites pour l'équipe; le joueur lit une version sans référence au journal ni au jeu.
    function inWorldText(text) {
      if (typeof text !== 'string') return text;
      return pointsToPercent(text)
        .replace(/^(?:What If|Chronique)\s*[—–-]\s*/, '')
        .replace(/^(?:Variante|Suivre le journal|Suivre le récit|Suivre la route du journal|Suivre l’accès rapporté au journal|Suivre le déroulé attesté|Suivre le duel rapporté dans la chronique|Suivre la rencontre du journal dans le château volant|Lire la libération attestée des elfes|Recueillir les exigences attestées)\s*:\s*/, '')
        .replace(/\b(rapport[ée]e?s?|décrit|présent[ée]) (?:dans|par) (?:le journal|la chronique)/g, 'vécu dans la campagne')
        .replace(/\bdu journal(?! de Neronvein)/g, 'de la campagne').replace(/\ble journal(?! de Neronvein)/g, 'la campagne')
        .replace(/\bdans la chronique\b/g, 'dans la campagne')
        .replace(/\battest(ées|és|ée|é)(?![a-zà-ÿ])/g, (m, e) => ({ 'é': 'réel', 'ée': 'réelle', 'és': 'réels', 'ées': 'réelles' })[e])
        .replace(/ dans l’adaptation/g, '').replace(/Pas de montant d’or inventé : /g, '')
        .replace(/\bvariantes collectives?\b/g, m => m.endsWith('s') ? 'approches collectives' : 'approche collective')
        .replace(/\bcette variante\b/g, 'cette approche').replace(/\bles variantes\b/g, 'les approches').replace(/\bune variante\b/g, 'une approche')
        .replace(/^(.)/, c => c.toUpperCase());
    }


    // Chance de réussite affichée : faces du D20 qui suffisent, avec 1 et 20 naturels décisifs pour une attaque.
    function checkChance(preview) {
      let wins = 0;
      for (let face = 1; face <= 20; face++) {
        if (preview.kind === 'attack' ? face === 20 || (face !== 1 && face + preview.bonus >= preview.dc) : face + preview.bonus >= preview.dc) wins++;
      }
      return wins * 5;
    }

    // Une épreuve porte son nom de compétence sur la carte; l'intitulé complet reste dans le résultat du dé.
    function checkLabel(preview) {
      if (preview.kind === 'attack') return 'Attaque';
      return SKILL_LABELS[preview.skillKey] ?? preview.label;
    }
    const SKILL_LABELS = { acrobatics: 'Acrobaties', animalHandling: 'Dressage', arcana: 'Arcanes', athletics: 'Athlétisme', deception: 'Tromperie', history: 'Histoire', insight: 'Perspicacité', intimidation: 'Intimidation', investigation: 'Investigation', medicine: 'Médecine', nature: 'Nature', perception: 'Perception', performance: 'Représentation', persuasion: 'Persuasion', religion: 'Religion', sleightOfHand: 'Escamotage', stealth: 'Discrétion', survival: 'Survie' };

    function renderChoices() {
      renderDecisionStrip();
      const list = document.getElementById('choiceList'); list.replaceChildren();
      getPresentedChoices().forEach((choice, slot) => {
        const { option } = choice;
        const card = document.createElement('button'); card.type = 'button'; card.className = `choice-card${slot === 0 && (gameState.roomId === 'title_screen' || gameState.lastReport) ? ' primary' : ''}${choice.story ? ' story' : ''}`;
        card.dataset.choice = option.id; card.dataset.shortcut = choice.shortcut; card.disabled = choice.index === -1;
        if (choice.direction) card.dataset.direction = choice.direction;
        const number = document.createElement('span'); number.className = 'choice-number'; number.textContent = String(choice.shortcut);
        const content = document.createElement('span'), title = document.createElement('span'), detail = document.createElement('span');
        content.className = 'choice-content'; title.className = 'choice-label'; detail.className = 'choice-detail';
        const written = cardText(option), rawTitle = PRESENTATION.choices[option.id]?.title ?? option.label, tag = (option.label ?? '').match(CHOICE_TAG) ?? rawTitle.match(CHOICE_TAG);
        title.textContent = written.title ?? rawTitle.replace(CHOICE_TAG, '').replace(/^(Option|Mission|Décision|Scène \d+)\s*[–—-]\s*/, '');
        let badge = null;
        if (tag && !choice.story && CHOICE_BADGES[tag[1]]) { badge = document.createElement('span'); badge.className = 'choice-tag'; badge.textContent = CHOICE_BADGES[tag[1]]; }
        detail.textContent = written.detail ?? inWorldText(option.intent) ?? PRESENTATION.choices[option.id]?.detail
          ?? { 'title-new': 'Cinq compagnons approchent de Verdure. Une fumée monte à l’horizon.', 'title-continue': choice.index === -1 ? 'Aucune partie enregistrée.' : 'Revenir là où le Clan s’est arrêté.', 'read-chronicle': 'Les dix-huit chapitres, de Verdure à l’invitation de Thay.' }[option.id] ?? '';
        content.append(...(badge ? [badge] : []), title, detail); card.append(number, content);
        if (option.characterId) card.appendChild(portraitImage(option.characterId));
        const row = document.createElement('span'); row.className = 'choice-fx';
        if (option.resolution && option.characterId) {
          const preview = getCheckPreview(option,option.characterId), hint = document.createElement('span');
          hint.className = 'check-preview';
          hint.textContent = `${checkLabel(preview)} ${checkChance(preview)} %`;
          hint.title = `D20 ${preview.bonus < 0 ? '−' : '+'}${Math.abs(preview.bonus)} contre ${preview.kind === 'attack' ? 'CA' : 'DD'} ${preview.dc}`;
          row.appendChild(hint);
        }
        const support = supportBonus(option), helps = supportedFinal(option.id);
        const fxGroups = effectChips(option), risk = option.failForward && option.resolution?.risk === 'cost' ? null : RISK_TEXT[option.resolution?.risk];
        const failure = [...fxGroups.failure, ...(risk ? [{ label: '', text: risk, tone: 'bad' }] : [])];
        if (support) fxGroups.always.push({ label: 'Appuis', text: `+${support}`, tone: 'good' });
        if (helps) fxGroups.success.push({ label: 'Appui', text: '+2 pour la suite', tone: 'good' });
        [['', fxGroups.always], ['Réussite :', fxGroups.success], ['Échec :', failure]].forEach(([title, chips]) => {
          if (!chips.length) return;
          const group = document.createElement('span'); group.className = 'choice-fx-group';
          if (title) { const tag = document.createElement('span'); tag.className = 'choice-fx-label'; tag.textContent = title; group.appendChild(tag); }
          chips.forEach(chip => group.appendChild(chipElement(chip))); row.appendChild(group);
        });
        if (row.children.length) content.appendChild(row);
        card.addEventListener('click', () => dispatchCommand(String(choice.shortcut))); list.appendChild(card);
      });
    }

    function focusNarrative() {
      const heading = document.getElementById('sceneTitle');
      heading.setAttribute('tabindex', '-1');
      heading.focus?.({ preventScroll: true });
      document.getElementById('gameCanvas').scrollIntoView?.({ block: 'nearest', behavior: 'auto' });
      ['decisions', 'context'].forEach(id => { const column = document.getElementById(id); if (column) column.scrollTop = 0; });
    }

    // Sur ordinateur, le dé et les conséquences s'affichent dans la colonne des choix, là où l'on vient de cliquer,
    // et l'action se joue dans l'image. Sur téléphone, tout reste dans le récit, sous l'image.
    function placeResultPanels(wide) {
      const [check, action, effects, changes] = ['checkPanel', 'actionScene', 'reportEffects', 'reportChanges'].map(id => document.getElementById(id));
      if (wide) { document.getElementById('decisionTitle').after(check, effects, changes); document.getElementById('gameCanvas').after(action); }
      else { document.getElementById('sceneTitle').after(check, action); document.getElementById('observationPanel').after(effects, changes); }
    }

    function getSceneObservations(roomId = gameState.roomId) {
      if (roomId === 'act2_confrontation' && flags.WHAT_IF_CYANWRATH_DEAD) return [];
      return (rooms[roomId]?.observations ?? []).filter(observation =>
        (!observation.requiresFlag || flags[observation.requiresFlag])
        && (roomId !== 'northern_road' || flags.eggsStolen || !/Boule|Bill|dragonnet/i.test(observation.paragraphs.join(' '))));
    }

    function observeScene(observationId) {
      if (gameState.lastReport || !getSceneObservations().some(entry => entry.id === observationId)) return false;
      const key = `${gameState.roomId}:${observationId}`;
      if (!gameState.observations.includes(key)) {
        gameState.observations.push(key);
        saveGame();
      }
      return true;
    }

    function renderObservations() {
      const panel = document.getElementById('observationPanel');
      panel.replaceChildren();
      const entries = gameState.lastReport ? [] : getSceneObservations();
      const roomId = gameState.roomId;
      panel.hidden = !entries.length;
      if (!entries.length) return;
      const heading = document.createElement('h3'); heading.textContent = 'Observer les lieux';
      const hint = document.createElement('p'); hint.textContent = 'Prenez le temps de regarder ce qui peut éclairer votre décision.';
      panel.append(heading,hint);
      entries.forEach(entry => {
        const details = document.createElement('details'), summary = document.createElement('summary');
        details.className = 'scene-observation'; details.dataset.observation = entry.id;
        details.dataset.read = String(gameState.observations.includes(`${gameState.roomId}:${entry.id}`));
        summary.textContent = entry.title; details.appendChild(summary);
        entry.paragraphs.forEach(paragraph => {
          details.appendChild(richParagraph(paragraph));
        });
        details.addEventListener('toggle',() => {
          if (details.open && gameState.roomId === roomId && observeScene(entry.id)) details.dataset.read = 'true';
        });
        panel.appendChild(details);
      });
    }

    function getSceneMemories(roomId = gameState.roomId) {
      const memories = (typeof SCENE_MEMORIES === 'undefined' ? [] : SCENE_MEMORIES).filter(rule =>
        rule.rooms.includes(roomId) && Object.entries(rule.flags).every(([key,value]) => Boolean(flags[key]) === value));
      return memories.map(rule => ({id:rule.id,paragraphs:rule.paragraphs}));
    }

    function renderSceneMemories() {
      const panel = document.getElementById('sceneMemories');
      panel.replaceChildren();
      const entries = gameState.lastReport ? [] : getSceneMemories();
      panel.hidden = !entries.length;
      entries.forEach(entry => entry.paragraphs.forEach(paragraph => {
        panel.appendChild(richParagraph(paragraph));
      }));
    }

    function getScenePresentation(room) {
      const view = PRESENTATION.scenes[room.id], reprise = sceneReprise(room.id);
      if (reprise) return { ...view, paragraphs: reprise };
      if (room.id === 'northern_road' && !flags.eggsStolen) return {...view,paragraphs:view.paragraphs.map(paragraph => /Boule|Bill|dragonnet/i.test(paragraph)
        ? 'Il n’y a pas de dragonnets à confier à la guilde, et Bjolnir prend la route avec les autres. Chacun trouve à se faire embaucher comme garde, et le Clan suit les chariots du Culte vers le nord.' : paragraph)};
      if (room.id === 'act2_confrontation' && flags.WHAT_IF_CYANWRATH_DEAD) return { ...view, hero: 'Le passage\nvers les œufs', heading: 'Le passage gardé dans la grotte', paragraphs: ['Quelqu’un aurait dû les attendre ici, la lame à la main. Mais Cyanwrath est mort lors du duel de Verdure, et la salle a perdu son maître. Le Clan la traverse sans s’attarder. Plus bas, dans la tiédeur de la grotte, il y a des œufs.'], chapterNumber: 4 };
      if (room.id === 'elturel_road' && !flags.eggsStolen) return { heading: room.title, paragraphs: ['Verdure s’éloigne derrière les chariots. Le Clan a tout raconté de la grotte, et un message de Leosin est arrivé : c’est à Elturel que le moine les attend, en compagnie d’un certain Ontharr Frume.', flags.eggsDestroyed ? 'Des œufs, il ne reste que des éclats de coquille au fond d’une grotte. Aucun dragonnet ne naîtra sur cette route, et l’on évite d’en parler.' : 'Les œufs, eux, sont restés dans la tiédeur de leur nid. On voyage donc sans les dragonnets Boule et Bill, et sans savoir ce que l’on manque.'], chapterNumber: 5 };
      if (room.id === 'campaign_frontier') {
        const legends = companionLegends();
        if (legends.length) return { ...view, paragraphs: [...(view?.paragraphs ?? room.paragraphs ?? [room.description]), 'Autour du feu, on compte déjà les exploits de chacun.', ...legends] };
      }
      if (room.id === 'campaign_end') {
        const conclusions = {
          simulated_victory: ['Autour du cercle, les alliés tiennent. Ils tiennent encore, et ce peu de temps suffit : le Clan atteint les cultistes, les voix se taisent l’une après l’autre, et le portail se referme avant que Tiamat ne l’ait franchi.', 'La bataille est gagnée. Elle l’a été ici, devant ce cercle, mais aussi bien avant, chaque fois que l’on a tendu la main à un allié ou refusé d’abandonner quelqu’un.'],
          partial_victory: ['Il est trop tard pour empêcher la reine des dragons de passer la tête dans ce monde. Alors on se bat contre elle. On se bat longtemps, on recule, on revient, et à la fin, c’est elle qui cède et retourne d’où elle vient.', 'On a gagné, puisque le monde est encore là. Mais les rangs des alliés sont clairsemés, et ce soir, personne ne chante.'],
          failure: ['La dernière voix se tait, et le cercle tient toujours. Le ciel se déchire. Tiamat franchit le portail, et il n’y a plus personne pour lui barrer la route.', 'Ainsi finit cette histoire-là. Mais un conteur en connaît toujours une autre : revenez avant la dernière décision, ou plus loin encore, et changez le cours de la bataille.'],
          what_if: ['Le rituel vacille, saboté par le Clan, à l’instant même où les alliés atteignent le cercle. De grandes ombres passent alors au-dessus d’eux : les dragons métalliques plongent, et scellent le portail au nez de Tiamat.', 'Voilà du moins comment on aimerait la raconter. Cette alliance reste à gagner, et cette fin n’est encore qu’un rêve au coin du feu.']
        };
        return { heading: 'L’issue de votre bataille', paragraphs: conclusions[flags.finalBattleEnding] ?? ['La bataille est terminée.'], chapterNumber: null };
      }
      if (room.id !== 'greenest_keep') return view;
      const briefings = [
        { until: 'sanctuaireDone', heading: 'Le temple doit être évacué', paragraphs: ['Les portes de la forteresse se referment derrière la famille, et l’on souffle un peu. Le gouverneur Nighthill s’avance, blessé lui aussi. Il a encore des gens dehors. Escobert, lui, se souvient d’un vieux tunnel qui file jusqu’à la rivière.', 'Dans le temple, un prêtre et des paysans sont pris au piège, et des pillards essaient déjà de mettre le feu à la porte sud. Il faut les sortir de là, et les ramener vivants derrière ces murs. Tous les regards se tournent vers le Clan.'] },
        { until: 'moulinDone', heading: 'Les pillards menacent le moulin', paragraphs: ['On serre la main du prêtre, on distribue des couvertures. C’est alors qu’un garde traverse la cour en courant : les pillards vont brûler le moulin. Or, sans moulin, plus de farine, et Verdure mourrait de faim après avoir survécu aux flammes.', 'Il faut ressortir. Cela sent le piège à plein nez, et qui s’approchera sans ouvrir l’œil prendra les premiers coups.'] },
        { until: 'dragonRepelled', heading: 'Les défenseurs appellent le Clan sur les remparts', paragraphs: ['Le moulin est sauvé. Mais un battement d’ailes fait trembler les vitres, et la cour entière lève les yeux : le dragon est revenu, et cette fois, c’est la forteresse qu’il veut. Sur les remparts, les gardes appellent à l’aide.', 'Derrière ces murs, il y a tous ceux que l’on vient de sauver. Le Clan grimpe l’escalier quatre à quatre.'] },
        { until: 'duelDone', heading: 'Cyanwrath exige un adversaire', paragraphs: ['Le dragon est parti, et l’on a presque dormi. Au petit matin, un demi-dragon s’avance devant les remparts, des otages à ses pieds. Il se nomme Langdedrosa Cyanwrath, et il veut un adversaire. Drek’Thar fait un pas en avant.', 'Un duel contre des vies, voilà le marché. Reste à savoir ce que vaut la parole d’un tel adversaire, et combien de coups il faudra encaisser pour l’apprendre.'] },
        { until: 'actICompleted', heading: 'Retrouver le camp des pillards', paragraphs: ['Les pillards s’en vont, les chariots lourds de tout ce que possédait Verdure. Nighthill voudrait savoir où, et pourquoi. Il demande au Clan de les suivre.', 'Un jeune homme s’approche à son tour. Son maître, le moine Leosin Erlanthar, a disparu, et il craint qu’on ne l’ait emmené. Au bout de la piste, il y a donc un camp, un trésor, et des prisonniers.'] }
      ];
      return { ...view, ...(briefings.find(b => !flags[b.until]) ?? {heading:'Les instructions sont prises',paragraphs:['Les sacs sont prêts, les habitants sont à l’abri, et la piste des pillards s’éloigne vers le sud. Quelque part au bout, Leosin attend.']}) };
    }

    // Un sous-titre qui répète le titre de la scène n'est pas affiché deux fois.
    function sameTitle(a, b) {
      const words = value => new Set(String(value).toLowerCase().normalize('NFD').replace(/[^a-z ]/g, ' ').split(' ').filter(word => word.length > 3));
      const first = words(a), second = words(b), shared = [...first].filter(word => second.has(word)).length;
      return shared > 0 && shared >= Math.min(first.size, second.size);
    }

    function refreshInterface() {
      const room = getCurrentRoom(); if (!room) return;
      const pending = getD20AnimationPending();
      const report = gameState.lastReport, shownRoom = report ? rooms[report.roomId] : room;
      const view = getScenePresentation(shownRoom);
      const text = (id, value) => { document.getElementById(id).textContent = value; };
      const heroTitle = (view?.hero ?? shownRoom.title).replace(/\s+/g, ' ');
      text('heroTitle', heroTitle);
      const sceneAct = Object.keys(DATA.actRooms).find(a => DATA.actRooms[a].includes(shownRoom.id)) ?? acts.current;
      text('heroEyebrow', shownRoom.id === 'title_screen' ? 'Une chronique de la Côte des Épées' : sceneAct === 'ACT_V' ? 'Et si… · Une bataille imaginée' : `Acte ${sceneAct.slice(4)}`);
      text('heroTagline', view?.tagline ?? '');
      document.getElementById('heroTagline').hidden = !view?.tagline;
      text('sceneCoordinate', view?.location ?? shownRoom.title);
      const heading = pending ? 'Le groupe passe à l’action' : report?.title ?? view?.heading ?? room.title;
      text('sceneTitle', heading);
      document.getElementById('sceneTitle').hidden = !report && !pending && sameTitle(heading, heroTitle);
      const chapter = view?.chapterNumber ?? shownRoom.chapter;
      text('chapterLabel', chapter ? `Chapitre ${CHRONICLE_CHAPTERS[chapter - 1].title}` : 'La bataille finale');
      text('pageNumber', chapter ? String(chapter).padStart(2,'0') : '◇');
      text('decisionTitle', pending ? 'Le D20 roule…' : report ? 'La suite' : room.id === 'title_screen' ? 'Ouvrir le récit' : 'Que faites-vous ?');
      const narrative = document.getElementById('sceneNarrative'); narrative.replaceChildren();
      (pending ? [`${characters[report.check.actorId]?.name ?? 'Le compagnon'} tente cette épreuve. Le résultat et ses conséquences apparaîtront dès que le dé sera arrêté.`] : report?.paragraphs ?? view?.paragraphs ?? room.paragraphs ?? [room.description]).forEach(paragraph => narrative.appendChild(richParagraph(paragraph)));
      const effectsBox = document.getElementById('reportEffects'); effectsBox.replaceChildren();
      (report?.effects ?? []).forEach(chip => effectsBox.appendChild(chipElement(chip)));
      effectsBox.hidden = !report || pending || !(report.effects ?? []).length;
      const changes = document.getElementById('reportChanges'); changes.replaceChildren(); changes.hidden = !report || pending || !(report.changes ?? []).length;
      changes.classList.toggle('failure', Boolean(report?.failed));
      (report?.changes ?? []).forEach(change => { const li = document.createElement('li'); li.textContent = change; changes.appendChild(li); });
      document.getElementById('undoButton').hidden = ['title_screen', 'credits'].includes(room.id);
      canvas.setAttribute('aria-label', view?.location ? `Illustration en pixel art: ${view.location}` : `Illustration d’ambiance: ${shownRoom.title}`);
      canvas.dataset.scene = sceneArtKey(shownRoom.id);
      const direction = getActionDirection();
      document.getElementById('actionScene').hidden = pending || !direction || !uiState.preferences.effects;
      text('actionCaption', pending ? '' : direction?.caption ?? '');
      document.getElementById('actionCanvas').setAttribute('aria-label', direction?.caption ?? 'Illustration du résultat de votre action');
      soundscape.setScene((view?.art === 'wall' ? 'verdure' : view?.art) ?? 'keep', musicFor(shownRoom.id, PRESENTATION.scenes[shownRoom.id]?.art));
      renderChoices(); renderParty(); renderFeedback(); updateStatusStrip(); render();
      renderObservations(); renderSceneMemories();
    }

    function showDialog(id) { const dialog = document.getElementById(id); if (!dialog.open) dialog.showModal(); }

    function openJournal(tab = 'history') {
      const chronicle = tab === 'chronicle', decisions = tab === 'decisions', cast = tab === 'cast';
      document.getElementById('chroniclePanel').hidden = !chronicle;
      document.getElementById('decisionsPanel').hidden = !decisions;
      document.getElementById('castPanel').hidden = !cast;
      document.getElementById('eventLog').hidden = chronicle || decisions || cast;
      document.getElementById('chronicleTab').setAttribute('aria-pressed', String(chronicle));
      document.getElementById('decisionsTab').setAttribute('aria-pressed', String(decisions));
      document.getElementById('castTab').setAttribute('aria-pressed', String(cast));
      document.getElementById('historyTab').setAttribute('aria-pressed', String(!chronicle && !decisions && !cast));
      if (chronicle) renderChapter(uiState.chapter);
      if (decisions) renderDecisions();
      if (cast) renderCast();
      showDialog('journalDialog');
    }

    // Onglet « Personnages » : la compagnie, puis les personnages déjà rencontrés (aucune fiche au-delà du chapitre atteint).
    function renderCast() {
      const panel = document.getElementById('castPanel'); panel.replaceChildren();
      const card = (title, role, text, portrait, note) => {
        const article = document.createElement('article'); article.className = 'cast-card';
        if (portrait) article.appendChild(portrait);
        const body = document.createElement('div'), name = document.createElement('h4'), meta = document.createElement('p');
        name.textContent = title; meta.className = 'cast-role'; meta.textContent = role;
        body.append(name, meta, richParagraph(text));
        if (note) { const small = document.createElement('p'); small.className = 'cast-note'; small.textContent = note; body.appendChild(small); }
        article.appendChild(body); return article;
      };
      const heading = text => { const h = document.createElement('h3'); h.textContent = text; panel.appendChild(h); };
      heading('La compagnie');
      Object.entries(characters).filter(([, c]) => c.state !== 'absent' || c.departed).forEach(([id, c]) => {
        const person = PRESENTATION.people[id];
        const left = c.departed && c.state === 'absent';
        panel.appendChild(card(person?.name ?? c.name, `${person?.race ?? ''} · ${person?.role ?? ''}${left ? '' : ` · ${stateLabel(id, c.state)}`}`, person?.personality ?? '', portraitImage(id),
          [currentEpithet(id) && `Son surnom : « ${currentEpithet(id)} ».`, left && 'A quitté le Clan.'].filter(Boolean).join(' ')));
      });
      const reached = reachedChapter(), met = NPC_SHEETS.map(sheet => ({ ...sheet, chapter: npcChapter(sheet) })).filter(sheet => sheet.chapter <= reached).sort((a, b) => a.chapter - b.chapter);
      heading('Rencontres');
      if (!met.length) { const p = document.createElement('p'); p.className = 'cast-note'; p.textContent = 'Les personnages rencontrés apparaîtront ici au fil de l’aventure.'; panel.appendChild(p); }
      met.forEach(sheet => panel.appendChild(card(sheet.name, sheet.role, sheet.text, null, `Rencontré au chapitre ${CHRONICLE_CHAPTERS[sheet.chapter - 1]?.title ?? sheet.chapter}`)));
    }

    function renderChapter(index) {
      uiState.chapter = index;
      const list = document.getElementById('chapterList'); list.replaceChildren();
      CHRONICLE_CHAPTERS.forEach((chapter, i) => {
        const button = document.createElement('button'); button.textContent = chapter.title;
        button.setAttribute('aria-current', String(i === index)); button.addEventListener('click', () => renderChapter(i)); list.appendChild(button);
      });
      const reader = document.getElementById('chapterReader'); reader.replaceChildren();
      const heading = document.createElement('h3'); heading.textContent = CHRONICLE_CHAPTERS[index].title; reader.appendChild(heading);
      CHRONICLE_CHAPTERS[index].paragraphs.forEach(text => reader.appendChild(richParagraph(text)));
      reader.scrollTop = 0;
    }

    function openCompany(selected = 'bjolnir') {
      if (typeof selected !== 'string' || !PRESENTATION.people[selected]) selected = 'bjolnir';
      const roster = document.getElementById('companyRoster'); roster.replaceChildren();
      Object.entries(characters).forEach(([id, c]) => {
        const button = document.createElement('button'); button.dataset.character = id; button.setAttribute('aria-current', String(id === selected));
        const name = document.createElement('span'); name.textContent = PRESENTATION.people[id].short;
        button.append(portraitImage(id), name); button.addEventListener('click', () => openCompany(id)); roster.appendChild(button);
      });
      const person = PRESENTATION.people[selected], list = document.getElementById('companyDetails'); list.replaceChildren();
      const heading = document.createElement('div'); heading.className = 'profile-heading';
      const name = document.createElement('h3'); name.textContent = person.name ?? characters[selected].name;
      const meta = document.createElement('div'); meta.className = 'profile-meta'; meta.textContent = `${person.race} · ${person.role} · ${stateLabel(selected, characters[selected].state)}`;
      const identity = document.createElement('div'); identity.append(name, meta); heading.append(portraitImage(selected), identity); list.appendChild(heading);
      const prose = document.createElement('div'); prose.className = 'profile-prose';
      [person.personality,...(person.biography??[])].forEach(text => {const p = document.createElement('p');p.textContent=text;prose.appendChild(p);}); list.appendChild(prose);
      const equipment = document.createElement('div'); equipment.className = 'profile-equipment';
      const title = document.createElement('h4'); title.textContent = 'Équipement'; equipment.appendChild(title);
      const items = document.createElement('p'); items.textContent = (person.equipment??[]).join(', '); equipment.appendChild(items);
      if (person.laterEquipment?.length) {const later=document.createElement('p');later.textContent=`Objets portés plus tard dans la campagne : ${person.laterEquipment.join(', ')}.`;equipment.appendChild(later);}
      const note=document.createElement('p');note.textContent='Tout cela n’est pas en leur possession dès l’arrivée à Verdure : certains objets ne viendront que plus tard.';equipment.appendChild(note);list.appendChild(equipment);
      renderCharacterStats(list,selected);
      const sources=document.createElement('details');sources.className='profile-sources';const sourcesTitle=document.createElement('summary');sourcesTitle.textContent='Sources de la chronique (hors récit)';const sourcesText=document.createElement('p');sourcesText.textContent=(person.sources??[]).join(' · ');sources.append(sourcesTitle,sourcesText);list.appendChild(sources);
      list.scrollTop=0;
      showDialog('companyDialog');
    }

