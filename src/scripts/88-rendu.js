    function render() {
      renderD20();
      const key = PRESENTATION.scenes[gameState.lastReport?.roomId ?? gameState.roomId]?.art ?? 'keep';
      const direction=getActionDirection(), progress=effectProgress();
      ctx.imageSmoothingEnabled=false;
      paint(ctx, ART.soil, 0, 0, 320, 200);
      const lightning = key === 'verdure' && !uiState.reducedMotion ? lightningLevel(gameState.tick) : 0;
      ctx.drawImage(lightning ? getLitScene(key, lightning) : getSceneArt(key),0,0);
      const shownRoom = gameState.lastReport?.roomId ?? gameState.roomId;
      if (shownRoom === 'egg_chamber' && !flags.eggsStolen && !flags.eggsDestroyed) drawHatcheryEggs(ctx, uiState.reducedMotion ? 0 : gameState.tick);
      if (key === 'caravan' && flags.dragonetsHatched && !uiState.reducedMotion) drawWyrmlingPeek(ctx, gameState.tick);
      if (key === 'portal' && flags.portalDamaged) drawPortalDamage(ctx);
      if (key !== 'verdure') drawSceneLife(ctx, key, uiState.reducedMotion ? 0 : gameState.tick);
      if (uiState.preferences.party && !['duel', 'cave_duel'].includes(key) && !direction && !['title_screen', 'credits'].includes(shownRoom)) drawPartyPresence(ctx, uiState.reducedMotion ? 0 : gameState.tick);
      if (key === 'verdure') drawVerdureLife(ctx, uiState.reducedMotion ? 0 : gameState.tick);
      else if (SCENE_DIRECTIONS.scenes[key]?.dragon) {
        if (direction?.kind === 'dragon') {
          const layer=getSceneArt('dragon-flight'), g=layer.getContext('2d');
          g.clearRect(0,0,320,200); drawLennithon(g, uiState.reducedMotion ? 0 : gameState.tick, false); ctx.drawImage(layer,Math.round(progress*155),-Math.round(progress*20));
        } else drawLennithon(ctx, uiState.reducedMotion ? 0 : gameState.tick, false);
      }
      if (key !== 'verdure') (SCENE_DIRECTIONS.scenes[key]?.fires ?? []).forEach(([x,y],i)=>{
        const t = uiState.reducedMotion ? 0 : gameState.tick;
        drawFlame(ctx,x,y,t,i,.8);
      });
      if (key==='duel') drawDuelBackdrop(ctx, uiState.reducedMotion ? 0 : gameState.tick);
      if (key==='duel' || (key==='cave_duel' && (!flags.cyanwrathDead || direction?.kind==='duel'))) {
        drawDuelActors(ctx,direction,progress,key==='cave_duel');
        if (key==='duel') drawDuelForeground(ctx, uiState.reducedMotion ? 0 : gameState.tick);
        if(key==='cave_duel') [148,294].forEach((x,i)=>drawBerserker(ctx,x,175,uiState.reducedMotion ? 0 : gameState.tick,direction?.kind==='duel' && progress>.55,i ? -1 : 1));
      }
      if (key==='temple' && (!gameState.lastReport || gameState.lastReport.failed)) for(let i=0;i<3;i++) {
        drawVillager(ctx,240+i*7,147+i%2,uiState.reducedMotion ? 0 : gameState.tick,i,.2);
      }
      if (!direction || !uiState.preferences.effects) return;
      if (!uiState.actionFrame) { uiState.actionFrame=document.createElement('canvas'); uiState.actionFrame.width=320;uiState.actionFrame.height=200; }
      const frame=uiState.actionFrame,g=frame.getContext('2d');g.imageSmoothingEnabled=false;
      g.drawImage(canvas,0,0);drawSceneAction(g,direction,progress);
      const action=document.getElementById('actionCanvas').getContext('2d');action.imageSmoothingEnabled=false;
      const shake=!uiState.reducedMotion && progress<.22 && ['hammer','clash','duel','dragon'].includes(direction.kind) ? [0,1,0,-1,0,1,0,-1][Math.floor(progress*132/3)%8] : 0;
      action.drawImage(frame,127+shake,68,192,120,0,0,320,200);
    }

    function scheduleAnimation() {
      if (uiState.framePending || uiState.reducedMotion) return;
      uiState.framePending=true;requestAnimationFrame(animationLoop);
    }

    // L'animation suit le temps réel : 60 crans par seconde quel que soit l'écran (60, 120 ou 144 Hz), au lieu d'un cran par image.
    const TICK_MS = 1000 / 60;
    function animationLoop(now) {
      uiState.framePending=false;
      if (uiState.reducedMotion) { render(); return; }
      let steps = 1;
      if (typeof now === 'number') {
        const last = uiState.lastFrameTime ?? now;
        uiState.lastFrameTime = now;
        // Après un onglet en veille, on ne rattrape qu'un dixième de seconde.
        uiState.frameDebt = Math.min(100, (uiState.frameDebt ?? 0) + Math.max(0, now - last));
        steps = Math.floor(uiState.frameDebt / TICK_MS);
        uiState.frameDebt -= steps * TICK_MS;
      }
      if (steps > 0) {
        const before = gameState.tick; gameState.tick += steps;
        if (Math.floor(before / 3) !== Math.floor(gameState.tick / 3)) render();
      }
      scheduleAnimation();
    }

    function dispatchCommand(command) {
      uiState.feedback = '';
      handleCommand(command); callSceneTurn();
      if (gameState.roomId === 'title_screen') configureTitleOptions();
      refreshInterface();
    }

    function syncAmbianceControls() {
      document.getElementById('diceSetting').checked=uiState.preferences.diceAnimation;
      document.getElementById('effectsSetting').checked=uiState.preferences.effects;
      document.getElementById('partySetting').checked=uiState.preferences.party;
      document.getElementById('motionSetting').value=uiState.preferences.motion;
      document.getElementById('soundSetting').checked=uiState.preferences.sound;
      const volume=document.getElementById('volumeSetting');volume.value=Math.round(uiState.preferences.volume*100);
      volume.setAttribute('aria-valuetext',`${volume.value} %`);
      const music=document.getElementById('musicSetting');music.value=Math.round(uiState.preferences.music*100);
      music.setAttribute('aria-valuetext',music.value==='0'?'Musique coupée':`${music.value} %`);
      document.getElementById('motionNotice').textContent=uiState.systemReducedMotion ? 'Votre appareil demande des mouvements réduits: les illustrations restent fixes.' : 'Les secousses restent limitées à l’illustration. Le texte et les commandes restent immobiles.';
      if(uiState.preferences.sound && !uiState.audioReady) document.getElementById('soundNotice').textContent='Le son reprendra à votre prochaine action.';
    }

    function storePreferences() {
      try { localStorage.setItem(PREFERENCES_KEY,JSON.stringify(uiState.preferences)); }
      catch { document.getElementById('soundNotice').textContent='Ces réglages sont appliqués pour cette session.'; }
    }

    async function activateSound() {
      const request=(uiState.soundRequest ?? 0)+1;uiState.soundRequest=request;
      const wanted=uiState.preferences.sound;
      soundscape.setMusicVolume(uiState.preferences.music);
      const enabled=await soundscape.enable(wanted,uiState.preferences.volume);
      if(request!==uiState.soundRequest) return false;
      uiState.audioReady=wanted && enabled;
      if(wanted && !enabled) { uiState.preferences.sound=false;storePreferences();syncAmbianceControls(); }
      document.getElementById('soundNotice').textContent=wanted && !enabled ? 'Le navigateur n’a pas pu activer le son. La lecture reste disponible.' : uiState.audioReady ? 'Musique et ambiance activées. Vous pouvez couper le son à tout moment.' : 'Le son est désactivé. Le récit reste entièrement compréhensible sans lui.';
      return uiState.audioReady;
    }

    function applyAmbiancePreferences() {
      uiState.reducedMotion=uiState.systemReducedMotion || uiState.preferences.motion==='reduced';
      uiState.effect=null;storePreferences();syncAmbianceControls();refreshInterface();scheduleAnimation();
    }

