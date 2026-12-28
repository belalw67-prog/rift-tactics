/* Rift Tactics v3.0 — 2-Mech Solo Campaign & Online WebRTC PvP (1v1–5v5) */
(() => {
  'use strict';

  const DIRS = [
    { x: 0, y: -1 },
    { x: 1, y: 0 },
    { x: 0, y: 1 },
    { x: -1, y: 0 },
  ];

  const MAX_HP_VANGUARD = 5;
  const MAX_HP_STRIKER = 4;
  const PVP_MECH_HP = 5;
  const LEVEL_HEAL = 2;
  const PEER_PREFIX = 'rift-tactics-v3-';

  const STORAGE_CURRENT_EMAIL = 'rift_tactics_v1_current_email';
  const STORAGE_EMAIL_INDEX = 'rift_tactics_v1_emails';
  const STORAGE_PROFILE_PREFIX = 'rift_tactics_v1_profile_';
  const STORAGE_MUTED = 'rift_tactics_v1_muted';
  const STORAGE_CALLSIGN = 'rift_tactics_v3_callsign';

  // DOM refs
  const els = {
    boardFrame: document.getElementById('board-frame'),
    boardContainer: document.getElementById('board-container'),
    board: document.getElementById('board'),
    coordTop: document.getElementById('coord-top'),
    coordLeft: document.getElementById('coord-left'),
    overlaySvg: document.getElementById('overlay-svg'),
    fxCanvas: document.getElementById('fx-canvas'),
    floatingLayer: document.getElementById('floating-layer'),

    levelSubtitle: document.getElementById('level-subtitle'),
    levelName: document.getElementById('level-name'),
    levelObjective: document.getElementById('level-objective'),
    levelDots: document.getElementById('level-dots'),

    squadHud: document.getElementById('squad-hud'),
    turnCounter: document.getElementById('turn-counter'),
    enemiesLeftLabel: document.getElementById('enemies-left-label'),
    enemiesLeft: document.getElementById('enemies-left'),

    phaseBadge: document.getElementById('phase-badge'),
    phaseText: document.getElementById('phase-text'),
    hintText: document.getElementById('hint-text'),
    freeStepBadge: document.getElementById('free-step-badge'),
    freeStepText: document.getElementById('free-step-text'),

    inspectorContent: document.getElementById('inspector-content'),
    cardsRow: document.getElementById('cards-row'),
    cardsRemaining: document.getElementById('cards-remaining'),

    btnUndo: document.getElementById('btn-undo'),
    undoCount: document.getElementById('undo-count'),
    btnEndTurn: document.getElementById('btn-end-turn'),
    pingBar: document.getElementById('ping-bar'),
    btnCopyRoomHud: document.getElementById('btn-copy-room-hud'),

    btnLegend: document.getElementById('btn-legend'),
    btnInstallApp: document.getElementById('btn-install-app'),
    startInstallRow: document.getElementById('start-install-row'),
    btnStartInstall: document.getElementById('btn-start-install'),
    installModal: document.getElementById('install-modal'),
    btnCloseInstall: document.getElementById('btn-close-install'),
    btnInstallGotIt: document.getElementById('btn-install-got-it'),
    installSteps: document.getElementById('install-steps'),
    btnCloseLegend: document.getElementById('btn-close-legend'),
    btnGotIt: document.getElementById('btn-got-it'),
    legendModal: document.getElementById('legend-modal'),
    tabRules: document.getElementById('tab-rules'),
    tabCards: document.getElementById('tab-cards'),
    legendRulesPane: document.getElementById('legend-rules-pane'),
    legendCardsPane: document.getElementById('legend-cards-pane'),

    dangerVignette: document.getElementById('danger-vignette'),
    phaseBanner: document.getElementById('phase-banner'),

    btnMute: document.getElementById('btn-mute'),
    iconSoundOn: document.getElementById('icon-sound-on'),
    iconSoundOff: document.getElementById('icon-sound-off'),
    btnRestartLevel: document.getElementById('btn-restart-level'),
    btnSave: document.getElementById('btn-save'),
    btnLoad: document.getElementById('btn-load'),
    loadSaveDot: document.getElementById('load-save-dot'),
    btnAuth: document.getElementById('btn-auth'),
    authBtnLabel: document.getElementById('auth-btn-label'),

    startScreen: document.getElementById('start-screen'),
    modeBtnSolo: document.getElementById('mode-btn-solo'),
    modeBtnOnline: document.getElementById('mode-btn-online'),
    soloSetupPane: document.getElementById('solo-setup-pane'),
    onlineSetupPane: document.getElementById('online-setup-pane'),
    btnStartGame: document.getElementById('btn-start-game'),
    btnContinueSave: document.getElementById('btn-continue-save'),
    startAuthStatus: document.getElementById('start-auth-status'),
    btnStartSignin: document.getElementById('btn-start-signin'),
    btnDiffStandard: document.getElementById('btn-diff-standard'),
    btnDiffHardcore: document.getElementById('btn-diff-hardcore'),
    startSectorPicker: document.getElementById('start-sector-picker'),

    onlineNameInput: document.getElementById('online-name-input'),
    onlineGridLabel: document.getElementById('online-grid-label'),
    onlineSizePicker: document.getElementById('online-size-picker'),
    btnCreateRoom: document.getElementById('btn-create-room'),
    joinCodeInput: document.getElementById('join-code-input'),
    btnJoinRoom: document.getElementById('btn-join-room'),
    onlineStatusNote: document.getElementById('online-status-note'),

    lobbyModal: document.getElementById('lobby-modal'),
    btnLeaveLobby: document.getElementById('btn-leave-lobby'),
    btnLobbyBack: document.getElementById('btn-lobby-back'),
    lobbyModeLabel: document.getElementById('lobby-mode-label'),
    lobbyRoomCode: document.getElementById('lobby-room-code'),
    btnCopyCode: document.getElementById('btn-copy-code'),
    btnCopyLink: document.getElementById('btn-copy-link'),
    btnSwapSides: document.getElementById('btn-swap-sides'),
    lobbyStatus: document.getElementById('lobby-status'),
    lobbyBlueHead: document.getElementById('lobby-blue-head'),
    lobbyRedHead: document.getElementById('lobby-red-head'),
    lobbyBlueList: document.getElementById('lobby-blue-list'),
    lobbyRedList: document.getElementById('lobby-red-list'),
    btnSwitchBlue: document.getElementById('btn-switch-blue'),
    btnSwitchRed: document.getElementById('btn-switch-red'),
    btnLobbyStart: document.getElementById('btn-lobby-start'),

    authModal: document.getElementById('auth-modal'),
    authModalTitle: document.getElementById('auth-modal-title'),
    btnCloseAuth: document.getElementById('btn-close-auth'),
    authSigninView: document.getElementById('auth-signin-view'),
    authPromptText: document.getElementById('auth-prompt-text'),
    authForm: document.getElementById('auth-form'),
    authEmailInput: document.getElementById('auth-email-input'),
    recentAccounts: document.getElementById('recent-accounts'),
    recentAccountsList: document.getElementById('recent-accounts-list'),
    authProfileView: document.getElementById('auth-profile-view'),
    profileAvatar: document.getElementById('profile-avatar'),
    profileEmail: document.getElementById('profile-email'),
    profileSaveInfo: document.getElementById('profile-save-info'),
    profileStats: document.getElementById('profile-stats'),
    btnModalSave: document.getElementById('btn-modal-save'),
    btnModalLoad: document.getElementById('btn-modal-load'),
    btnDeleteSave: document.getElementById('btn-delete-save'),
    btnSignOut: document.getElementById('btn-sign-out'),

    toast: document.getElementById('toast'),
    endOverlay: document.getElementById('end-overlay'),
    resultBadge: document.getElementById('result-badge'),
    resultTitle: document.getElementById('result-title'),
    resultDesc: document.getElementById('result-desc'),
    resultStats: document.getElementById('result-stats'),
    resultActions: document.getElementById('result-actions'),
  };

  // Runtime state
  let state = null;
  let undoStack = [];
  let selectedCardIndex = null;
  let hoverTile = null;
  let busy = false;
  let nextUnitId = 1;
  let runStats = { totalTurns: 0, pitKOs: 0, collisions: 0, friendlyFire: 0, dmgTaken: 0 };
  let levelStats = { turns: 0, pitKOs: 0, collisions: 0, friendlyFire: 0, dmgTaken: 0 };
  let carriedHps = [MAX_HP_VANGUARD, MAX_HP_STRIKER];
  let sectorStartHps = [MAX_HP_VANGUARD, MAX_HP_STRIKER];
  let shouldAnimateDeal = false;
  let difficulty = 'standard';
  let selectedStartSector = 0;
  let onlineBlueSize = 1;
  let onlineRedSize = 1;
  let bannerTimer = null;
  let toastTimer = null;
  let actionHitCount = 0;
  let actionKillCount = 0;
  let currentUserEmail = null;
  let pendingAuthAction = null;
  let fxQueue = []; // Recorded FX events to sync over WebRTC in Online PvP

  // Online WebRTC Multiplayer (PeerJS)
  const net = {
    active: false,
    isHost: false,
    peer: null,
    roomCode: '',
    hostConn: null,       // guest -> host DataConnection
    conns: new Map(),     // host: peerId -> DataConnection
    players: [],          // [{ id, name, team: 'blue'|'red', isHost }]
    myId: null,
    myTeam: 'blue',
    blueSize: 1,
    redSize: 1,
  };

  function getMatchupLabel(b = net.blueSize, r = net.redSize) {
    return `${b}v${r}`;
  }

  function getPvpGridSize(b = net.blueSize, r = net.redSize) {
    return Math.max(b, r) >= 3 ? 8 : 6;
  }

  function parseMatchup(raw) {
    if (typeof raw === 'string') {
      const m = raw.trim().toLowerCase().match(/^([1-5])v([1-5])$/);
      if (m) return { blue: Number(m[1]), red: Number(m[2]) };
    }
    const n = Math.max(1, Math.min(5, Number(raw) || 1));
    return { blue: n, red: n };
  }

  // Particle Canvas FX
  const fx = {
    ctx: els.fxCanvas.getContext('2d'),
    particles: [],
    rafId: null,
    w: 0,
    h: 0,
  };

  function getGridSize(s = state) {
    return (s && s.gridSize) ? s.gridSize : (s && Array.isArray(s.grid) ? s.grid.length : 6);
  }

  function resizeFxCanvas() {
    const rect = els.boardContainer.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    fx.w = rect.width;
    fx.h = rect.height;
    els.fxCanvas.width = Math.max(1, Math.round(rect.width * dpr));
    els.fxCanvas.height = Math.max(1, Math.round(rect.height * dpr));
    fx.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function tileCenterPx(x, y) {
    const n = getGridSize();
    return { cx: ((x + 0.5) / n) * fx.w, cy: ((y + 0.5) / n) * fx.h };
  }

  function tileCenterSvg(x, y) {
    return { cx: (x + 0.5) * 100, cy: (y + 0.5) * 100 };
  }

  function emitFx(ev) {
    if (net.active && net.isHost) fxQueue.push(ev);
    playFxEvent(ev);
  }

  function playFxEvent(ev) {
    if (!ev) return;
    if (ev.t === 'sfx') {
      if (typeof AudioFX[ev.name] === 'function') AudioFX[ev.name]();
    } else if (ev.t === 'shake') {
      shakeBoard(Boolean(ev.heavy));
    } else if (ev.t === 'float') {
      spawnFloatText(ev.x, ev.y, ev.text, ev.kind);
    } else if (ev.t === 'particles') {
      spawnParticles(ev.x, ev.y, ev.opts || {});
    } else if (ev.t === 'beam') {
      drawFlashBeam(ev.x1, ev.y1, ev.x2, ev.y2, ev.color);
    } else if (ev.t === 'flash') {
      flashUnitAt(ev.x, ev.y);
    } else if (ev.t === 'fall') {
      spawnFallingGhost(ev.x, ev.y, ev.sprite);
    } else if (ev.t === 'banner') {
      showPhaseBanner(ev.text, ev.kind, ev.duration);
    }
  }

  function spawnParticles(x, y, { count = 14, color = '#fbbf24', speed = 130, size = 4, life = 0.45, gravity = 80 } = {}) {
    if (!fx.w) resizeFxCanvas();
    const { cx, cy } = tileCenterPx(x, y);
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = speed * (0.4 + Math.random() * 0.8);
      fx.particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: size * (0.55 + Math.random() * 0.7),
        color,
        life: life * (0.7 + Math.random() * 0.5),
        maxLife: life,
        gravity,
      });
    }
    if (!fx.rafId) {
      lastFxTime = performance.now();
      fx.rafId = requestAnimationFrame(tickFx);
    }
  }

  let lastFxTime = 0;
  function tickFx(now) {
    const dt = Math.min(0.05, (now - lastFxTime) / 1000);
    lastFxTime = now;
    const c = fx.ctx;
    c.clearRect(0, 0, fx.w, fx.h);
    fx.particles = fx.particles.filter(p => {
      p.life -= dt;
      if (p.life <= 0) return false;
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.94;
      p.vy *= 0.94;
      const a = Math.max(0, p.life / p.maxLife);
      c.globalAlpha = a;
      c.fillStyle = p.color;
      c.beginPath();
      c.arc(p.x, p.y, Math.max(0.8, p.size * a), 0, Math.PI * 2);
      c.fill();
      return true;
    });
    c.globalAlpha = 1;
    if (fx.particles.length > 0) fx.rafId = requestAnimationFrame(tickFx);
    else fx.rafId = null;
  }

  function shakeBoard(heavy = false) {
    els.boardFrame.classList.remove('shake-sm', 'shake-lg');
    void els.boardFrame.offsetWidth;
    els.boardFrame.classList.add(heavy ? 'shake-lg' : 'shake-sm');
  }

  function spawnFloatText(x, y, text, kind = 'dmg') {
    const n = getGridSize();
    const el = document.createElement('div');
    el.className = `float-text ${kind}`;
    el.textContent = text;
    el.style.left = `${((x + 0.5) / n) * 100}%`;
    el.style.top = `${((y + 0.35) / n) * 100}%`;
    els.floatingLayer.appendChild(el);
    setTimeout(() => el.remove(), 980);
  }

  function flashUnitAt(x, y) {
    const tile = getTileEl(x, y);
    if (!tile) return;
    const unit = tile.querySelector('.unit');
    if (unit) {
      unit.classList.remove('hit-flash');
      void unit.offsetWidth;
      unit.classList.add('hit-flash');
    }
  }

  function spawnFallingGhost(x, y, spriteKey) {
    const n = getGridSize();
    const el = document.createElement('div');
    el.className = 'unit enemy-unit falling';
    el.style.position = 'absolute';
    el.style.width = `${100 / n}%`;
    el.style.height = `${100 / n}%`;
    el.style.left = `${(x / n) * 100}%`;
    el.style.top = `${(y / n) * 100}%`;
    el.innerHTML = SVGS[spriteKey] || SVGS.rammer;
    els.floatingLayer.appendChild(el);
    setTimeout(() => el.remove(), 480);
  }

  function drawFlashBeam(x1, y1, x2, y2, color) {
    const a = tileCenterSvg(x1, y1);
    const b = tileCenterSvg(x2, y2);
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', a.cx);
    line.setAttribute('y1', a.cy);
    line.setAttribute('x2', b.cx);
    line.setAttribute('y2', b.cy);
    line.setAttribute('stroke', color);
    line.setAttribute('stroke-width', '14');
    line.setAttribute('stroke-linecap', 'round');
    line.setAttribute('opacity', '0.95');
    els.overlaySvg.appendChild(line);
    line.animate([{ strokeWidth: 16, opacity: 1 }, { strokeWidth: 2, opacity: 0 }], { duration: 300, easing: 'ease-out' }).onfinish = () => line.remove();
  }

  function wait(ms) { return new Promise(res => setTimeout(res, ms)); }

  function showPhaseBanner(text, kind = 'turn', duration = 900) {
    if (!els.phaseBanner) return;
    els.phaseBanner.textContent = text;
    els.phaseBanner.className = `phase-banner ${kind}`;
    void els.phaseBanner.offsetWidth;
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => els.phaseBanner.classList.add('hidden'), duration);
  }

  function showToast(msg, kind = 'ok') {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.className = `toast ${kind}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.add('hidden'), 2600);
  }

  function resetActionCombo() {
    actionHitCount = 0;
    actionKillCount = 0;
  }

  function triggerActionComboFeedback(anchorX, anchorY) {
    if (actionKillCount >= 2) {
      emitFx({ t: 'sfx', name: 'combo' });
      const txt = `MULTI-KO ×${actionKillCount}!`;
      emitFx({ t: 'float', x: anchorX, y: anchorY, text: txt, kind: 'combo' });
      emitFx({ t: 'banner', text: txt, kind: 'combo', duration: 950 });
    } else if (actionHitCount >= 2) {
      emitFx({ t: 'sfx', name: 'combo' });
      emitFx({ t: 'float', x: anchorX, y: anchorY, text: `COMBO ×${actionHitCount}!`, kind: 'combo' });
    }
  }

  // Helpers
  function cloneState(s) { return JSON.parse(JSON.stringify(s)); }
  function inBounds(x, y, s = state) { const n = getGridSize(s); return x >= 0 && y >= 0 && x < n && y < n; }
  function manhattan(a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }
  function sign(n) { return n === 0 ? 0 : n > 0 ? 1 : -1; }
  function getTerrain(x, y, s = state) { return inBounds(x, y, s) ? s.grid[y][x] : 'edge'; }
  function getTileEl(x, y) { return els.board.querySelector(`.tile[data-x="${x}"][data-y="${y}"]`); }

  function isPvP(s = state) { return Boolean(s && s.mode === 'pvp'); }
  function getActiveTeam(s = state) {
    if (!s) return 'blue';
    if (isPvP(s)) return s.phase === 'red' ? 'red' : 'blue';
    return 'blue';
  }
  function isEnemyTeam(teamA, teamB) { return teamA !== teamB; }

  function isMyTurn() {
    if (!state || busy) return false;
    if (isPvP()) {
      if (state.phase === 'won' || state.phase === 'lost' || state.phase === 'draw') return false;
      return state.phase === net.myTeam;
    }
    return state.phase === 'player';
  }

  function getAllUnits(s = state) { return (s && Array.isArray(s.units)) ? s.units.filter(u => u.hp > 0) : []; }
  function getUnitsByTeam(team, s = state) { return getAllUnits(s).filter(u => u.team === team); }
  function getUnitById(id, s = state) { return (s && Array.isArray(s.units)) ? (s.units.find(u => u.id === id && u.hp > 0) || null) : null; }
  function getUnitAt(x, y, s = state) { return getAllUnits(s).find(u => u.x === x && u.y === y) || null; }
  function getEnemyUnitAt(x, y, team, s = state) {
    const u = getUnitAt(x, y, s);
    return (u && u.team !== team) ? u : null;
  }
  function getAllyUnitAt(x, y, team, s = state) {
    const u = getUnitAt(x, y, s);
    return (u && u.team === team) ? u : null;
  }
  function isWalkableEmpty(x, y, s = state) {
    if (!inBounds(x, y, s)) return false;
    const t = s.grid[y][x];
    if (t === 'P' || t === 'R') return false;
    return !getUnitAt(x, y, s);
  }

  function getActiveUnit(s = state) {
    const team = getActiveTeam(s);
    const living = getUnitsByTeam(team, s);
    if (!living.length) return null;
    const chosen = living.find(u => u.id === s.activeUnitId);
    if (chosen) return chosen;
    s.activeUnitId = living[0].id;
    return living[0];
  }

  function isRelayUsed(x, y, s = state) {
    return Array.isArray(s.usedRelays) && s.usedRelays.includes(`${x},${y}`);
  }

  function checkShieldRelay(unit) {
    if (!unit || unit.hp <= 0) return false;
    if (state.grid[unit.y][unit.x] !== 'S') return false;
    if (!Array.isArray(state.usedRelays)) state.usedRelays = [];
    const key = `${unit.x},${unit.y}`;
    if (state.usedRelays.includes(key)) return false;
    state.usedRelays.push(key);
    unit.shield += 1;
    emitFx({ t: 'sfx', name: 'relay' });
    emitFx({ t: 'float', x: unit.x, y: unit.y, text: '+1 RELAY SHD', kind: 'relay' });
    emitFx({ t: 'particles', x: unit.x, y: unit.y, opts: { count: 16, color: '#7dd3fc', speed: 120, size: 3.5, life: 0.45, gravity: -20 } });
    return true;
  }

  function handSizeForSquad(teamCount) {
    if (teamCount <= 1) return 3;
    if (teamCount <= 3) return 4;
    return 5;
  }

  // Smart Hand Dealer across all 21 cards (10 attack, 6 defense/support, 5 move/utility)
  function dealHand(s, team = 'blue') {
    const allies = getUnitsByTeam(team, s);
    const foes = getAllUnits(s).filter(u => u.team !== team);
    const hasAdj = allies.some(a => foes.some(f => manhattan(a, f) === 1));
    const hasLine = allies.some(a => foes.some(f => a.x === f.x || a.y === f.y));
    const lowHp = allies.some(a => a.hp <= Math.max(2, a.maxHp - 2));
    const multiAlly = allies.length >= 2;
    const count = handSizeForSquad(allies.length);

    const attackPool = hasAdj
      ? ['shove', 'repulse', 'lance', 'quake', 'meteor', 'snipe', 'mortar', 'volley', 'rail', 'pull']
      : hasLine
        ? ['snipe', 'snipe', 'rail', 'volley', 'meteor', 'pull', 'lance', 'quake', 'mortar', 'shove']
        : ['mortar', 'meteor', 'volley', 'quake', 'snipe', 'rail', 'pull', 'lance', 'repulse', 'shove'];

    const defensePool = multiAlly
      ? (lowHp ? ['repair', 'aegis_all', 'overcharge', 'overcharge', 'fortify', 'reflect'] : ['aegis_all', 'overcharge', 'fortify', 'reflect', 'shield', 'repair'])
      : (lowHp ? ['repair', 'repair', 'fortify', 'reflect', 'overcharge', 'shield'] : ['fortify', 'reflect', 'shield', 'overcharge', 'repair']);

    const movePool = multiAlly
      ? ['dash', 'vault', 'blink', 'swap', 'beacon']
      : ['dash', 'vault', 'blink', 'swap'];

    const pickFrom = (pool, exclude) => {
      const avail = pool.filter(c => !exclude.includes(c));
      if (!avail.length) return 'shield';
      return avail[Math.floor(Math.random() * avail.length)];
    };

    const chosen = [];
    // Guarantee strong opening mix
    chosen.push(pickFrom(attackPool, chosen));
    chosen.push(pickFrom(defensePool, chosen));
    if (count >= 3) chosen.push(pickFrom(Math.random() < 0.55 ? attackPool : movePool, chosen));
    if (count >= 4) chosen.push(pickFrom(Math.random() < 0.5 ? movePool : attackPool, chosen));
    if (count >= 5) chosen.push(pickFrom(Math.random() < 0.5 ? defensePool : attackPool, chosen));

    return chosen.map(id => ({ id, used: false }));
  }

  // Solo AI Enemy Telegraph Logic (targets nearest living Blue mech!)
  function nearestTargetFor(enemy, s) {
    const foes = getUnitsByTeam('blue', s);
    if (!foes.length) return { x: 0, y: 0 };
    return foes.reduce((best, f) => manhattan(enemy, f) < manhattan(enemy, best) ? f : best, foes[0]);
  }

  function chooseEnemyIntent(enemy, s) {
    const tgt = nearestTargetFor(enemy, s);
    const dx = tgt.x - enemy.x;
    const dy = tgt.y - enemy.y;

    if (enemy.type === 'rammer') {
      const dir = Math.abs(dx) >= Math.abs(dy) ? { x: sign(dx) || 1, y: 0 } : { x: 0, y: sign(dy) || 1 };
      return { kind: 'melee', dir, dmg: ENEMY_TYPES.rammer.dmg };
    }
    if (enemy.type === 'sniper') {
      let dir = Math.abs(dx) < Math.abs(dy) ? { x: 0, y: sign(dy) || 1 } : { x: sign(dx) || 1, y: 0 };
      if (dx === 0 && dy !== 0) dir = { x: 0, y: sign(dy) };
      if (dy === 0 && dx !== 0) dir = { x: sign(dx), y: 0 };
      return { kind: 'laser', dir, dmg: ENEMY_TYPES.sniper.dmg };
    }
    if (enemy.type === 'mortar') {
      return { kind: 'lob', offset: { x: dx || 1, y: dy }, dmg: ENEMY_TYPES.mortar.dmg };
    }
    if (enemy.type === 'brute') {
      const dir = Math.abs(dx) >= Math.abs(dy) ? { x: sign(dx) || 1, y: 0 } : { x: 0, y: sign(dy) || 1 };
      return { kind: 'cleave', dir, dmg: ENEMY_TYPES.brute.dmg };
    }
    if (enemy.type === 'warden') {
      return { kind: s.turn % 2 === 1 ? 'cross' : 'twin', dmg: ENEMY_TYPES.warden.dmg };
    }
    return { kind: 'melee', dir: { x: 1, y: 0 }, dmg: 2 };
  }

  function computeIntentImpact(enemy, s = state) {
    const intent = enemy.intent;
    if (!intent) return { tiles: [], lines: [] };
    const tiles = [];
    const lines = [];

    if (intent.kind === 'melee') {
      const tx = enemy.x + intent.dir.x;
      const ty = enemy.y + intent.dir.y;
      if (inBounds(tx, ty, s)) {
        tiles.push({ x: tx, y: ty, dmg: intent.dmg });
        lines.push({ x1: enemy.x, y1: enemy.y, x2: tx, y2: ty, type: 'melee' });
      }
    } else if (intent.kind === 'laser') {
      let cx = enemy.x + intent.dir.x;
      let cy = enemy.y + intent.dir.y;
      let lx = enemy.x;
      let ly = enemy.y;
      while (inBounds(cx, cy, s)) {
        lx = cx;
        ly = cy;
        if (getTerrain(cx, cy, s) === 'R') break;
        tiles.push({ x: cx, y: cy, dmg: intent.dmg });
        if (getUnitAt(cx, cy, s)) break;
        cx += intent.dir.x;
        cy += intent.dir.y;
      }
      if (lx !== enemy.x || ly !== enemy.y) lines.push({ x1: enemy.x, y1: enemy.y, x2: lx, y2: ly, type: 'laser' });
    } else if (intent.kind === 'lob') {
      const tx = enemy.x + intent.offset.x;
      const ty = enemy.y + intent.offset.y;
      if (inBounds(tx, ty, s)) {
        tiles.push({ x: tx, y: ty, dmg: intent.dmg });
        lines.push({ x1: enemy.x, y1: enemy.y, x2: tx, y2: ty, type: 'lob' });
      }
    } else if (intent.kind === 'cleave') {
      const { x: dx, y: dy } = intent.dir;
      const perp = { x: -dy, y: dx };
      const fx = enemy.x + dx;
      const fy = enemy.y + dy;
      for (const c of [{ x: fx, y: fy }, { x: fx + perp.x, y: fy + perp.y }, { x: fx - perp.x, y: fy - perp.y }]) {
        if (inBounds(c.x, c.y, s) && getTerrain(c.x, c.y, s) !== 'R') {
          tiles.push({ x: c.x, y: c.y, dmg: intent.dmg });
          lines.push({ x1: enemy.x, y1: enemy.y, x2: c.x, y2: c.y, type: 'cleave' });
        }
      }
    } else if (intent.kind === 'cross') {
      for (const d of DIRS) {
        for (let step = 1; step <= 2; step++) {
          const tx = enemy.x + d.x * step;
          const ty = enemy.y + d.y * step;
          if (!inBounds(tx, ty, s) || getTerrain(tx, ty, s) === 'R') break;
          tiles.push({ x: tx, y: ty, dmg: intent.dmg });
          lines.push({ x1: enemy.x, y1: enemy.y, x2: tx, y2: ty, type: 'boss' });
          if (getUnitAt(tx, ty, s)) break;
        }
      }
    } else if (intent.kind === 'twin') {
      for (const d of DIRS) {
        let cx = enemy.x + d.x;
        let cy = enemy.y + d.y;
        let lx = enemy.x;
        let ly = enemy.y;
        while (inBounds(cx, cy, s)) {
          lx = cx;
          ly = cy;
          if (getTerrain(cx, cy, s) === 'R') break;
          tiles.push({ x: cx, y: cy, dmg: intent.dmg });
          if (getUnitAt(cx, cy, s)) break;
          cx += d.x;
          cy += d.y;
        }
        if (lx !== enemy.x || ly !== enemy.y) lines.push({ x1: enemy.x, y1: enemy.y, x2: lx, y2: ly, type: 'laser' });
      }
    }
    return { tiles, lines };
  }

  function moveEnemySmart(enemy, s) {
    const tgt = nearestTargetFor(enemy, s);
    const px = tgt.x;
    const py = tgt.y;
    const options = [{ x: enemy.x, y: enemy.y }];
    for (const d of DIRS) {
      const nx = enemy.x + d.x;
      const ny = enemy.y + d.y;
      if (isWalkableEmpty(nx, ny, s) && getTerrain(nx, ny, s) !== 'M') options.push({ x: nx, y: ny });
    }
    let best = options[0];
    let bestScore = -Infinity;
    for (const opt of options) {
      const dist = Math.abs(opt.x - px) + Math.abs(opt.y - py);
      let score = 0;
      if (enemy.type === 'rammer' || enemy.type === 'brute') {
        score = -dist * 10 + (dist === 1 ? 25 : 0);
      } else if (enemy.type === 'sniper') {
        if (opt.x === px || opt.y === py) {
          let blocked = false;
          const dx = sign(px - opt.x);
          const dy = sign(py - opt.y);
          let cx = opt.x + dx;
          let cy = opt.y + dy;
          while (cx !== px || cy !== py) {
            const occ = getUnitAt(cx, cy, s);
            if (getTerrain(cx, cy, s) === 'R' || (occ && occ.team === 'red')) { blocked = true; break; }
            cx += dx;
            cy += dy;
          }
          score += (blocked ? 8 : 40) + Math.min(dist, 4) * 2;
        } else {
          score -= Math.min(Math.abs(opt.x - px), Math.abs(opt.y - py)) * 8;
        }
      } else if (enemy.type === 'mortar') {
        score = dist === 0 ? -50 : (dist >= 3 && dist <= 5 ? 20 : 10 - Math.abs(dist - 4) * 5);
      } else if (enemy.type === 'warden') {
        const mid = (getGridSize(s) - 1) / 2;
        score = -(Math.abs(opt.x - mid) + Math.abs(opt.y - mid)) * 4 - Math.abs(dist - 2.2) * 3;
      }
      for (const d of DIRS) if (getTerrain(opt.x + d.x, opt.y + d.y, s) === 'P') score -= 1.2;
      if (opt.x !== enemy.x || opt.y !== enemy.y) score += 0.3;
      if (score > bestScore) { bestScore = score; best = opt; }
    }
    enemy.x = best.x;
    enemy.y = best.y;
  }

  // Push / Pull simulation (shared by live execution & hover previews)
  function simulatePush(unitObj, dx, dy, steps, s = state) {
    const mineTiles = [];
    let cx = unitObj.x;
    let cy = unitObj.y;
    let fellInPit = false;
    let hitMine = false;
    let collidedWith = null;
    let otherUnit = null;

    for (let i = 0; i < steps; i++) {
      const nx = cx + dx;
      const ny = cy + dy;
      if (!inBounds(nx, ny, s)) break;
      const terr = s.grid[ny][nx];
      if (terr === 'R') {
        collidedWith = 'rock';
        break;
      }
      const occupant = getUnitAt(nx, ny, s);
      if (occupant && occupant.id !== unitObj.id) {
        collidedWith = 'unit';
        otherUnit = occupant;
        break;
      }
      cx = nx;
      cy = ny;
      if (terr === 'P') { fellInPit = true; break; }
      if (terr === 'M') { hitMine = true; mineTiles.push({ x: cx, y: cy }); }
    }
    return { destX: cx, destY: cy, fellInPit, hitMine, mineTiles, collidedWith, otherUnit };
  }

  function applyDamage(unit, amount, label = '', colorKind = 'dmg', isFriendlyFire = false) {
    if (!unit || unit.hp <= 0) return false;
    const isPlayerOwned = !isPvP() && unit.team === 'blue';
    let dmg = amount;

    if (unit.shield > 0) {
      const blocked = Math.min(unit.shield, dmg);
      unit.shield -= blocked;
      dmg -= blocked;
      emitFx({ t: 'float', x: unit.x, y: unit.y, text: `BLOCKED ${blocked}`, kind: 'shield' });
      emitFx({ t: 'sfx', name: 'blocked' });
      emitFx({ t: 'particles', x: unit.x, y: unit.y, opts: { count: 10, color: '#38bdf8', speed: 110, life: 0.35, gravity: 30 } });
    }
    if (dmg <= 0) return false;

    unit.hp = Math.max(0, unit.hp - dmg);
    if (isPlayerOwned) {
      levelStats.dmgTaken += dmg;
      runStats.dmgTaken += dmg;
      emitFx({ t: 'sfx', name: 'enemyHit' });
    } else {
      actionHitCount += 1;
      if (isFriendlyFire) { levelStats.friendlyFire += 1; runStats.friendlyFire += 1; }
    }
    emitFx({ t: 'float', x: unit.x, y: unit.y, text: label ? `-${dmg} ${label}` : `-${dmg}`, kind: colorKind });
    emitFx({ t: 'flash', x: unit.x, y: unit.y });
    emitFx({ t: 'particles', x: unit.x, y: unit.y, opts: { count: 14, color: colorKind === 'slam' ? '#fde047' : colorKind === 'friendly' ? '#fb923c' : '#fb7185', speed: 140, life: 0.42 } });

    if (unit.hp <= 0) {
      if (!isPlayerOwned) actionKillCount += 1;
      emitFx({ t: 'shake', heavy: true });
      emitFx({ t: 'particles', x: unit.x, y: unit.y, opts: { count: 24, color: '#f97316', speed: 190, size: 5, life: 0.55 } });
      return true;
    }
    if (isPlayerOwned && dmg >= 2) emitFx({ t: 'shake', heavy: true });
    return false;
  }

  function executeDisplacement(unit, dx, dy, steps) {
    const sim = simulatePush(unit, dx, dy, steps, state);
    unit.x = sim.destX;
    unit.y = sim.destY;

    for (const mt of sim.mineTiles) {
      if (state.grid[mt.y][mt.x] === 'M') {
        state.grid[mt.y][mt.x] = '.';
        emitFx({ t: 'sfx', name: 'explosion' });
        emitFx({ t: 'shake', heavy: true });
        emitFx({ t: 'particles', x: mt.x, y: mt.y, opts: { count: 30, color: '#fb923c', speed: 220, size: 5.5, life: 0.6 } });
        if (unit.hp > 0) applyDamage(unit, 2, 'BOOM!', 'mine');
      }
    }

    if (sim.fellInPit && unit.hp > 0) {
      emitFx({ t: 'sfx', name: 'pitFall' });
      emitFx({ t: 'shake', heavy: true });
      emitFx({ t: 'fall', x: sim.destX, y: sim.destY, sprite: unit.sprite });
      unit.hp = 0;
      if (isPvP() || unit.team !== 'blue') {
        actionHitCount += 1;
        actionKillCount += 1;
        levelStats.pitKOs += 1;
        runStats.pitKOs += 1;
      }
      emitFx({ t: 'float', x: sim.destX, y: sim.destY, text: 'RIFT KILL!', kind: 'pit' });
      emitFx({ t: 'particles', x: sim.destX, y: sim.destY, opts: { count: 22, color: '#f43f5e', speed: 160, size: 4, life: 0.55, gravity: 180 } });
      return;
    }

    if (unit.hp <= 0) return;

    if (sim.collidedWith === 'rock') {
      emitFx({ t: 'sfx', name: 'slam' });
      emitFx({ t: 'shake', heavy: false });
      levelStats.collisions += 1;
      runStats.collisions += 1;
      applyDamage(unit, 1, 'SLAM!', 'slam');
    } else if (sim.collidedWith === 'unit' && sim.otherUnit) {
      emitFx({ t: 'sfx', name: 'slam' });
      emitFx({ t: 'shake', heavy: true });
      levelStats.collisions += 1;
      runStats.collisions += 1;
      applyDamage(unit, 1, 'SLAM!', 'slam');
      applyDamage(sim.otherUnit, 1, 'BUMP!', 'slam');
    }
  }

  function cleanupDeadUnits() {
    state.units = state.units.filter(u => u.hp > 0);
    // Keep activeUnitId pointing at a living unit if possible
    const activeTeam = getActiveTeam();
    const living = getUnitsByTeam(activeTeam);
    if (living.length && !living.some(u => u.id === state.activeUnitId)) {
      state.activeUnitId = living[0].id;
    }
  }

  function nearestEmptyAdjacent(targetX, targetY, s = state) {
    for (const d of DIRS) {
      const nx = targetX + d.x;
      const ny = targetY + d.y;
      if (isWalkableEmpty(nx, ny, s)) return { x: nx, y: ny };
    }
    return null;
  }

  function nearestOtherEnemy(fromX, fromY, excludeId, team, s = state) {
    const foes = getAllUnits(s).filter(u => u.team !== team && u.id !== excludeId);
    if (!foes.length) return null;
    return foes.reduce((best, f) => {
      const df = Math.abs(f.x - fromX) + Math.abs(f.y - fromY);
      const db = Math.abs(best.x - fromX) + Math.abs(best.y - fromY);
      return df < db ? f : best;
    }, foes[0]);
  }

  // Card Valid Targets (using currently selected active unit)
  function getValidTargets(cardId, s = state) {
    const actor = getActiveUnit(s);
    if (!actor) return [];
    const px = actor.x;
    const py = actor.y;
    const team = actor.team;
    const n = getGridSize(s);
    const targets = [];

    if (cardId === 'shove') {
      for (const d of DIRS) if (getEnemyUnitAt(px + d.x, py + d.y, team, s)) targets.push({ x: px + d.x, y: py + d.y, kind: 'attack' });
    } else if (cardId === 'rail') {
      for (const d of DIRS) {
        for (let step = 1; step <= 4; step++) {
          const tx = px + d.x * step;
          const ty = py + d.y * step;
          if (!inBounds(tx, ty, s) || getTerrain(tx, ty, s) === 'R') break;
          if (getEnemyUnitAt(tx, ty, team, s)) { targets.push({ x: tx, y: ty, kind: 'attack' }); break; }
          if (getAllyUnitAt(tx, ty, team, s)) break;
        }
      }
    } else if (cardId === 'pull') {
      for (const d of DIRS) {
        for (let step = 2; step <= 5; step++) {
          const tx = px + d.x * step;
          const ty = py + d.y * step;
          if (!inBounds(tx, ty, s) || getTerrain(tx, ty, s) === 'R') break;
          if (getUnitAt(tx, ty, s)) {
            if (getEnemyUnitAt(tx, ty, team, s)) targets.push({ x: tx, y: ty, kind: 'attack' });
            break;
          }
        }
      }
    } else if (cardId === 'repulse') {
      targets.push({ x: px, y: py, kind: 'attack' });
    } else if (cardId === 'shield' || cardId === 'fortify' || cardId === 'repair' || cardId === 'reflect' || cardId === 'aegis_all') {
      targets.push({ x: px, y: py, kind: 'defense' });
    } else if (cardId === 'overcharge') {
      getUnitsByTeam(team, s).forEach(u => targets.push({ x: u.x, y: u.y, kind: 'ally' }));
    } else if (cardId === 'beacon') {
      if (nearestEmptyAdjacent(px, py, s)) {
        getUnitsByTeam(team, s).forEach(u => {
          if (u.id !== actor.id && manhattan(u, actor) <= 5) targets.push({ x: u.x, y: u.y, kind: 'ally' });
        });
      }
    } else if (cardId === 'snipe') {
      for (const d of DIRS) {
        let hitAny = false;
        for (let step = 1; step <= 6; step++) {
          const tx = px + d.x * step;
          const ty = py + d.y * step;
          if (!inBounds(tx, ty, s) || getTerrain(tx, ty, s) === 'R') break;
          if (getEnemyUnitAt(tx, ty, team, s)) hitAny = true;
          if (hitAny) targets.push({ x: tx, y: ty, kind: 'attack' });
        }
      }
    } else if (cardId === 'quake') {
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const dist = Math.abs(x - px) + Math.abs(y - py);
        if (dist >= 1 && dist <= 3 && getTerrain(x, y, s) !== 'R') targets.push({ x, y, kind: 'attack' });
      }
    } else if (cardId === 'meteor') {
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const dist = Math.abs(x - px) + Math.abs(y - py);
        if (dist >= 1 && dist <= 5 && getTerrain(x, y, s) !== 'R') targets.push({ x, y, kind: 'attack' });
      }
    } else if (cardId === 'volley') {
      for (const u of getAllUnits(s)) {
        if (u.team !== team && manhattan(u, actor) <= 4) targets.push({ x: u.x, y: u.y, kind: 'attack' });
      }
    } else if (cardId === 'lance') {
      for (const d of DIRS) {
        for (let step = 1; step <= 3; step++) {
          const tx = px + d.x * step;
          const ty = py + d.y * step;
          if (!inBounds(tx, ty, s)) break;
          const terr = getTerrain(tx, ty, s);
          if (terr === 'R' || terr === 'P') break;
          if (getAllyUnitAt(tx, ty, team, s)) break;
          if (getEnemyUnitAt(tx, ty, team, s)) { targets.push({ x: tx, y: ty, kind: 'attack' }); break; }
        }
      }
    } else if (cardId === 'mortar') {
      for (const u of getAllUnits(s)) {
        if (u.team !== team) targets.push({ x: u.x, y: u.y, kind: 'attack' });
      }
    } else if (cardId === 'dash') {
      for (const d of DIRS) {
        for (let step = 1; step <= 3; step++) {
          const tx = px + d.x * step;
          const ty = py + d.y * step;
          if (!isWalkableEmpty(tx, ty, s)) break;
          targets.push({ x: tx, y: ty, kind: 'move' });
        }
      }
    } else if (cardId === 'vault') {
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const dist = Math.abs(x - px) + Math.abs(y - py);
        if (dist >= 1 && dist <= 2 && isWalkableEmpty(x, y, s)) targets.push({ x, y, kind: 'move' });
      }
    } else if (cardId === 'blink') {
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const dist = Math.abs(x - px) + Math.abs(y - py);
        if (dist >= 1 && dist <= 4 && isWalkableEmpty(x, y, s)) targets.push({ x, y, kind: 'move' });
      }
    } else if (cardId === 'swap') {
      for (const u of getAllUnits(s)) {
        if (u.id !== actor.id && manhattan(u, actor) <= 4) targets.push({ x: u.x, y: u.y, kind: 'trick' });
      }
    }
    return targets;
  }

  function getFreeStepTargets(s = state) {
    const actor = getActiveUnit(s);
    if (!actor || actor.freeStepUsed) return [];
    const res = [];
    for (const d of DIRS) {
      const tx = actor.x + d.x;
      const ty = actor.y + d.y;
      if (isWalkableEmpty(tx, ty, s)) res.push({ x: tx, y: ty });
    }
    return res;
  }

  // Undo snapshot
  function pushUndo() {
    undoStack.push({
      state: cloneState(state),
      levelStats: { ...levelStats },
      runStats: { ...runStats },
    });
  }

  function performUndoInternal() {
    if (undoStack.length === 0) return false;
    const snap = undoStack.pop();
    state = snap.state;
    levelStats = snap.levelStats;
    runStats = snap.runStats;
    selectedCardIndex = null;
    hoverTile = null;
    emitFx({ t: 'sfx', name: 'undo' });
    return true;
  }

  function handleSelectUnit(unitId) {
    const u = getUnitById(unitId);
    if (!u || u.team !== getActiveTeam()) return;
    if (net.active && !net.isHost) {
      sendToHost({ type: 'ACTION', action: 'select_unit', unitId });
      return;
    }
    state.activeUnitId = unitId;
    selectedCardIndex = null;
    emitFx({ t: 'sfx', name: 'click' });
    render();
    if (net.active && net.isHost) broadcastSync();
  }

  function cycleActiveUnit() {
    if (!isMyTurn()) return;
    const living = getUnitsByTeam(getActiveTeam());
    if (living.length < 2) return;
    const idx = living.findIndex(u => u.id === state.activeUnitId);
    const next = living[(idx + 1) % living.length];
    handleSelectUnit(next.id);
  }

  // Core Action Executors (run locally in Solo, or on Host in Online PvP)
  function executeFreeStep(tx, ty) {
    const actor = getActiveUnit();
    if (!actor || actor.freeStepUsed) return false;
    if (!getFreeStepTargets().some(t => t.x === tx && t.y === ty)) return false;

    pushUndo();
    actor.x = tx;
    actor.y = ty;
    actor.freeStepUsed = true;
    emitFx({ t: 'sfx', name: 'step' });
    emitFx({ t: 'particles', x: tx, y: ty, opts: { count: 8, color: '#34d399', speed: 75, size: 3, life: 0.3, gravity: 20 } });

    if (state.grid[ty][tx] === 'M') {
      state.grid[ty][tx] = '.';
      emitFx({ t: 'sfx', name: 'explosion' });
      emitFx({ t: 'shake', heavy: true });
      emitFx({ t: 'particles', x: tx, y: ty, opts: { count: 26, color: '#fb923c', speed: 200, size: 5, life: 0.55 } });
      applyDamage(actor, 2, 'MINE!', 'mine');
    } else {
      checkShieldRelay(actor);
    }

    cleanupDeadUnits();
    return true;
  }

  function executeCardPlay(index, tx, ty) {
    const cardObj = state.hand[index];
    const actor = getActiveUnit();
    if (!cardObj || cardObj.used || !actor) return false;
    if (!getValidTargets(cardObj.id).some(t => t.x === tx && t.y === ty)) return false;

    const id = cardObj.id;
    const team = actor.team;
    const px = actor.x;
    const py = actor.y;

    pushUndo();
    resetActionCombo();
    cardObj.used = true;
    selectedCardIndex = null;
    hoverTile = null;

    if (id === 'shove') {
      const target = getEnemyUnitAt(tx, ty, team);
      if (target) {
        emitFx({ t: 'sfx', name: 'push' });
        applyDamage(target, 1);
        if (target.hp > 0) executeDisplacement(target, sign(tx - px), sign(ty - py), 1);
      }
    } else if (id === 'rail') {
      const target = getEnemyUnitAt(tx, ty, team);
      if (target) {
        emitFx({ t: 'sfx', name: 'rail' });
        emitFx({ t: 'beam', x1: px, y1: py, x2: tx, y2: ty, color: '#38bdf8' });
        applyDamage(target, 1);
        if (target.hp > 0) executeDisplacement(target, sign(tx - px), sign(ty - py), 1);
      }
    } else if (id === 'pull') {
      const target = getEnemyUnitAt(tx, ty, team);
      if (target) {
        emitFx({ t: 'sfx', name: 'pull' });
        emitFx({ t: 'beam', x1: px, y1: py, x2: tx, y2: ty, color: '#fbbf24' });
        executeDisplacement(target, sign(px - tx), sign(py - ty), 2);
      }
    } else if (id === 'repulse') {
      emitFx({ t: 'sfx', name: 'rail' });
      emitFx({ t: 'shake', heavy: true });
      emitFx({ t: 'particles', x: px, y: py, opts: { count: 24, color: '#fbbf24', speed: 190, size: 4.5, life: 0.48, gravity: 0 } });
      for (const { target, d } of DIRS.map(d => ({ target: getEnemyUnitAt(px + d.x, py + d.y, team), d })).filter(a => a.target)) {
        if (target.hp <= 0) continue;
        applyDamage(target, 1);
        if (target.hp > 0) executeDisplacement(target, d.x, d.y, 1);
      }
    } else if (id === 'dash') {
      emitFx({ t: 'sfx', name: 'dash' });
      emitFx({ t: 'particles', x: px, y: py, opts: { count: 12, color: '#34d399', speed: 95, life: 0.35, gravity: 10 } });
      const dx = sign(tx - px);
      const dy = sign(ty - py);
      let cx = px;
      let cy = py;
      while (cx !== tx || cy !== ty) {
        cx += dx; cy += dy;
        actor.x = cx; actor.y = cy;
        if (state.grid[cy][cx] === 'M') {
          state.grid[cy][cx] = '.';
          emitFx({ t: 'sfx', name: 'explosion' });
          emitFx({ t: 'shake', heavy: true });
          emitFx({ t: 'particles', x: cx, y: cy, opts: { count: 26, color: '#fb923c', speed: 200, size: 5, life: 0.55 } });
          applyDamage(actor, 2, 'MINE!', 'mine');
          if (actor.hp <= 0) break;
        } else {
          checkShieldRelay(actor);
        }
      }
      if (actor.hp > 0) emitFx({ t: 'particles', x: actor.x, y: actor.y, opts: { count: 12, color: '#34d399', speed: 95, life: 0.35, gravity: 10 } });
    } else if (id === 'vault' || id === 'blink') {
      emitFx({ t: 'sfx', name: id === 'blink' ? 'swap' : 'dash' });
      emitFx({ t: 'particles', x: px, y: py, opts: { count: 12, color: id === 'blink' ? '#a78bfa' : '#7dd3fc', speed: 100, life: 0.35, gravity: 0 } });
      actor.x = tx; actor.y = ty;
      emitFx({ t: 'particles', x: tx, y: ty, opts: { count: 16, color: id === 'blink' ? '#a78bfa' : '#34d399', speed: 115, life: 0.38, gravity: 0 } });
      if (state.grid[ty][tx] === 'M') {
        state.grid[ty][tx] = '.';
        emitFx({ t: 'sfx', name: 'explosion' });
        emitFx({ t: 'shake', heavy: true });
        emitFx({ t: 'particles', x: tx, y: ty, opts: { count: 26, color: '#fb923c', speed: 200, size: 5, life: 0.55 } });
        applyDamage(actor, 2, 'MINE!', 'mine');
      } else {
        checkShieldRelay(actor);
      }
    } else if (id === 'swap') {
      const target = getUnitAt(tx, ty);
      if (target && target.id !== actor.id) {
        emitFx({ t: 'sfx', name: 'swap' });
        emitFx({ t: 'particles', x: px, y: py, opts: { count: 16, color: '#a78bfa', speed: 130, life: 0.42, gravity: 0 } });
        emitFx({ t: 'particles', x: tx, y: ty, opts: { count: 16, color: '#a78bfa', speed: 130, life: 0.42, gravity: 0 } });
        const ox = target.x; const oy = target.y;
        target.x = px; target.y = py;
        actor.x = ox; actor.y = oy;
        emitFx({ t: 'float', x: ox, y: oy, text: 'SWAP', kind: 'info' });
        emitFx({ t: 'float', x: px, y: py, text: 'SWAP', kind: 'info' });
        checkShieldRelay(actor);
      }
    } else if (id === 'beacon') {
      const ally = getAllyUnitAt(tx, ty, team);
      const dest = nearestEmptyAdjacent(px, py);
      if (ally && ally.id !== actor.id && dest) {
        emitFx({ t: 'sfx', name: 'swap' });
        emitFx({ t: 'beam', x1: ally.x, y1: ally.y, x2: dest.x, y2: dest.y, color: '#34d399' });
        ally.x = dest.x; ally.y = dest.y;
        emitFx({ t: 'float', x: dest.x, y: dest.y, text: 'RALLIED!', kind: 'heal' });
        if (state.grid[dest.y][dest.x] === 'M') {
          state.grid[dest.y][dest.x] = '.';
          emitFx({ t: 'sfx', name: 'explosion' });
          applyDamage(ally, 2, 'MINE!', 'mine');
        } else {
          checkShieldRelay(ally);
        }
      }
    } else if (id === 'snipe') {
      const dx = sign(tx - px); const dy = sign(ty - py);
      emitFx({ t: 'sfx', name: 'rail' });
      emitFx({ t: 'shake', heavy: false });
      let cx = px + dx; let cy = py + dy; let lx = px; let ly = py;
      while (inBounds(cx, cy) && getTerrain(cx, cy) !== 'R') {
        lx = cx; ly = cy;
        const foe = getEnemyUnitAt(cx, cy, team);
        if (foe) applyDamage(foe, 2, 'ZAP!', 'slam');
        cx += dx; cy += dy;
      }
      emitFx({ t: 'beam', x1: px, y1: py, x2: lx, y2: ly, color: '#fde047' });
    } else if (id === 'quake') {
      emitFx({ t: 'sfx', name: 'explosion' });
      emitFx({ t: 'shake', heavy: true });
      emitFx({ t: 'particles', x: tx, y: ty, opts: { count: 28, color: '#fbbf24', speed: 210, size: 5, life: 0.55 } });
      const centerFoe = getEnemyUnitAt(tx, ty, team);
      if (centerFoe) applyDamage(centerFoe, 1, 'QUAKE!', 'slam');
      for (const { target, d } of DIRS.map(d => ({ target: getEnemyUnitAt(tx + d.x, ty + d.y, team), d })).filter(a => a.target)) {
        if (target.hp > 0) executeDisplacement(target, d.x, d.y, 1);
      }
    } else if (id === 'meteor') {
      emitFx({ t: 'sfx', name: 'explosion' });
      emitFx({ t: 'shake', heavy: true });
      emitFx({ t: 'beam', x1: px, y1: py, x2: tx, y2: ty, color: '#fde047' });
      emitFx({ t: 'particles', x: tx, y: ty, opts: { count: 38, color: '#fb923c', speed: 250, size: 5.5, life: 0.65 } });
      const centerUnit = getUnitAt(tx, ty);
      if (centerUnit) applyDamage(centerUnit, 2, 'ORBITAL!', 'mine');
      for (const { target, d } of DIRS.map(d => ({ target: getUnitAt(tx + d.x, ty + d.y), d })).filter(a => a.target)) {
        if (target.hp <= 0) continue;
        applyDamage(target, 1, 'BLAST!', 'friendly');
        if (target.hp > 0) executeDisplacement(target, d.x, d.y, 1);
      }
    } else if (id === 'volley') {
      const target = getEnemyUnitAt(tx, ty, team);
      if (target) {
        emitFx({ t: 'sfx', name: 'rail' });
        emitFx({ t: 'beam', x1: px, y1: py, x2: tx, y2: ty, color: '#fbbf24' });
        applyDamage(target, 2, 'BARRAGE!', 'slam');
        const second = nearestOtherEnemy(tx, ty, target.id, team);
        if (second) {
          emitFx({ t: 'beam', x1: tx, y1: ty, x2: second.x, y2: second.y, color: '#fb923c' });
          applyDamage(second, 1, 'RICOCHET!', 'friendly');
        }
      }
    } else if (id === 'lance') {
      const target = getEnemyUnitAt(tx, ty, team);
      if (target) {
        const dx = sign(tx - px); const dy = sign(ty - py);
        const stopX = tx - dx; const stopY = ty - dy;
        emitFx({ t: 'sfx', name: 'charge' });
        emitFx({ t: 'shake', heavy: true });
        if (stopX !== px || stopY !== py) {
          emitFx({ t: 'particles', x: px, y: py, opts: { count: 10, color: '#34d399', speed: 95, life: 0.3 } });
          let cx = px; let cy = py;
          while (cx !== stopX || cy !== stopY) {
            cx += dx; cy += dy;
            actor.x = cx; actor.y = cy;
            if (state.grid[cy][cx] === 'M') {
              state.grid[cy][cx] = '.';
              emitFx({ t: 'sfx', name: 'explosion' });
              emitFx({ t: 'particles', x: cx, y: cy, opts: { count: 24, color: '#fb923c', speed: 190, size: 5, life: 0.5 } });
              applyDamage(actor, 2, 'MINE!', 'mine');
              if (actor.hp <= 0) break;
            } else {
              checkShieldRelay(actor);
            }
          }
        }
        if (actor.hp > 0) {
          applyDamage(target, 2, 'CHARGE!', 'slam');
          if (target.hp > 0) executeDisplacement(target, dx, dy, 1);
        }
      }
    } else if (id === 'mortar') {
      emitFx({ t: 'sfx', name: 'explosion' });
      emitFx({ t: 'shake', heavy: true });
      emitFx({ t: 'beam', x1: px, y1: py, x2: tx, y2: ty, color: '#fb923c' });
      emitFx({ t: 'particles', x: tx, y: ty, opts: { count: 32, color: '#fb923c', speed: 230, size: 5.5, life: 0.6 } });
      const centerFoe = getEnemyUnitAt(tx, ty, team);
      if (centerFoe) applyDamage(centerFoe, 2, 'STRIKE!', 'mine');
      for (const d of DIRS) {
        const sf = getEnemyUnitAt(tx + d.x, ty + d.y, team);
        if (sf && sf.hp > 0) applyDamage(sf, 1, 'SPLASH!', 'friendly');
      }
    } else if (id === 'shield') {
      emitFx({ t: 'sfx', name: 'shield' });
      actor.shield += 2;
      emitFx({ t: 'float', x: px, y: py, text: '+2 SHIELD', kind: 'shield' });
      emitFx({ t: 'particles', x: px, y: py, opts: { count: 18, color: '#38bdf8', speed: 120, life: 0.48, gravity: -20 } });
    } else if (id === 'aegis_all') {
      emitFx({ t: 'sfx', name: 'shield' });
      for (const ally of getUnitsByTeam(team)) {
        ally.shield += 2;
        emitFx({ t: 'float', x: ally.x, y: ally.y, text: '+2 DOME', kind: 'shield' });
        emitFx({ t: 'particles', x: ally.x, y: ally.y, opts: { count: 14, color: '#38bdf8', speed: 110, life: 0.45, gravity: -20 } });
      }
    } else if (id === 'fortify') {
      emitFx({ t: 'sfx', name: 'shield' });
      emitFx({ t: 'shake', heavy: false });
      actor.shield += 3;
      emitFx({ t: 'float', x: px, y: py, text: '+3 SHIELD', kind: 'shield' });
      emitFx({ t: 'particles', x: px, y: py, opts: { count: 24, color: '#38bdf8', speed: 150, life: 0.5, gravity: -10 } });
      for (const { target, d } of DIRS.map(d => ({ target: getEnemyUnitAt(px + d.x, py + d.y, team), d })).filter(a => a.target)) {
        if (target.hp > 0) executeDisplacement(target, d.x, d.y, 1);
      }
    } else if (id === 'repair') {
      emitFx({ t: 'sfx', name: 'heal' });
      const before = actor.hp;
      actor.hp = Math.min(actor.maxHp, actor.hp + 2);
      const healed = actor.hp - before;
      actor.shield += 1;
      emitFx({ t: 'float', x: px, y: py, text: healed > 0 ? `+${healed} HP · +1 SHD` : '+1 SHIELD', kind: 'heal' });
      emitFx({ t: 'particles', x: px, y: py, opts: { count: 22, color: '#4ade80', speed: 120, life: 0.52, gravity: -30 } });
    } else if (id === 'reflect') {
      emitFx({ t: 'sfx', name: 'shield' });
      actor.shield += 1;
      actor.counter += 2;
      emitFx({ t: 'float', x: px, y: py, text: 'COUNTER READY', kind: 'counter' });
      emitFx({ t: 'particles', x: px, y: py, opts: { count: 20, color: '#fde047', speed: 135, life: 0.48, gravity: -15 } });
    } else if (id === 'overcharge') {
      const ally = getAllyUnitAt(tx, ty, team) || actor;
      emitFx({ t: 'sfx', name: 'heal' });
      const before = ally.hp;
      ally.hp = Math.min(ally.maxHp, ally.hp + 1);
      ally.shield += 1;
      ally.counter += 1;
      const healed = ally.hp - before;
      emitFx({ t: 'float', x: ally.x, y: ally.y, text: healed ? '+1 HP/SHD/⚡' : '+1 SHD/+1 ⚡', kind: 'counter' });
      emitFx({ t: 'particles', x: ally.x, y: ally.y, opts: { count: 20, color: '#fde047', speed: 130, life: 0.48, gravity: -20 } });
    }

    triggerActionComboFeedback(tx, ty);
    cleanupDeadUnits();
    return true;
  }

  function isTouchDevice() {
    return !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  }

  function handleTileClick(x, y) {
    if (!isMyTurn()) {
      renderInspectorForTile(x, y);
      return;
    }
    AudioFX.unlock();

    // If a card is armed, check valid targets first
    if (selectedCardIndex !== null) {
      const cardObj = state.hand[selectedCardIndex];
      if (!cardObj || cardObj.used) { selectedCardIndex = null; render(); return; }
      if (getValidTargets(cardObj.id).some(t => t.x === x && t.y === y)) {
        const selfCastIds = ['shield', 'repulse', 'fortify', 'repair', 'reflect', 'aegis_all'];
        if (isTouchDevice() && !selfCastIds.includes(cardObj.id)) {
          if (!hoverTile || hoverTile.x !== x || hoverTile.y !== y) {
            hoverTile = { x, y };
            AudioFX.click();
            renderInspectorForTile(x, y);
            renderOverlaySvg();
            updatePreviewClasses();
            setHint(`Tap again to confirm ${CARD_DEFS[cardObj.id].name} at ${String.fromCharCode(65 + x)}${y + 1}!`);
            return;
          }
        }
        if (net.active && !net.isHost) {
          sendToHost({ type: 'ACTION', action: 'card', index: selectedCardIndex, tx: x, ty: y });
          selectedCardIndex = null;
          hoverTile = null;
          return;
        }
        fxQueue = [];
        if (executeCardPlay(selectedCardIndex, x, y)) {
          render();
          checkOutcome();
          if (net.active && net.isHost) broadcastSync();
          else updateTurnHint();
        }
        return;
      }
      selectedCardIndex = null;
      hoverTile = null;
      AudioFX.cardCancel();
      updateTurnHint('Selection cancelled. ');
      render();
      return;
    }

    // Clicking another friendly living mech selects it!
    const clickedAlly = getAllyUnitAt(x, y, getActiveTeam());
    if (clickedAlly && clickedAlly.id !== state.activeUnitId) {
      handleSelectUnit(clickedAlly.id);
      return;
    }

    // Free step for currently selected mech
    if (getFreeStepTargets().some(t => t.x === x && t.y === y)) {
      if (net.active && !net.isHost) {
        sendToHost({ type: 'ACTION', action: 'step', tx: x, ty: y });
        return;
      }
      fxQueue = [];
      if (executeFreeStep(x, y)) {
        render();
        checkOutcome();
        if (net.active && net.isHost) broadcastSync();
        else updateTurnHint();
      }
      return;
    }

    renderInspectorForTile(x, y);
  }

  function updateTurnHint(prefix = '') {
    if (!state) return;
    if (isPvP()) {
      const mine = isMyTurn();
      const teamLabel = state.phase === 'blue' ? 'BLUE' : 'RED';
      if (mine) {
        const left = state.hand.filter(c => !c.used).length;
        setHint(`${prefix}Your turn (${teamLabel}) — ${left} card${left === 1 ? '' : 's'} ready. Click any friendly mech or press Tab to switch.`);
      } else {
        setHint(`Waiting for ${teamLabel} Team to finish their turn...`);
      }
      return;
    }
    const left = state.hand.filter(c => !c.used).length;
    const readySteps = getUnitsByTeam('blue').filter(u => !u.freeStepUsed).length;
    if (left === 0 && readySteps === 0) {
      setHint(`${prefix}All cards & steps used! Press END TURN (E) to resolve enemy attacks.`);
    } else {
      setHint(`${prefix}${left} card${left === 1 ? '' : 's'} · ${readySteps} step${readySteps === 1 ? '' : 's'} ready. Tab switches mech.`);
    }
  }

  // End Turn (Solo AI vs Online PvP)
  async function endTurn() {
    if (!isMyTurn()) return;
    if (net.active && !net.isHost) {
      sendToHost({ type: 'ACTION', action: 'end_turn' });
      return;
    }
    AudioFX.unlock();

    if (isPvP()) {
      fxQueue = [];
      emitFx({ t: 'sfx', name: 'endTurn' });
      undoStack = [];
      selectedCardIndex = null;
      hoverTile = null;
      const nextTeam = state.phase === 'blue' ? 'red' : 'blue';
      state.phase = nextTeam;
      if (nextTeam === 'blue') state.turn += 1;
      state.usedRelays = [];
      getUnitsByTeam(nextTeam).forEach(u => {
        u.shield = 0;
        u.counter = 0;
        u.freeStepUsed = false;
      });
      const nextLiving = getUnitsByTeam(nextTeam);
      state.activeUnitId = nextLiving.length ? nextLiving[0].id : null;
      state.hand = dealHand(state, nextTeam);
      emitFx({ t: 'sfx', name: 'playerTurn' });
      emitFx({ t: 'banner', text: `${nextTeam.toUpperCase()} TURN · T${state.turn}`, kind: nextTeam === 'blue' ? 'turn' : 'enemy', duration: 850 });
      shouldAnimateDeal = true;
      render();
      shouldAnimateDeal = false;
      if (net.active && net.isHost) broadcastSync();
      updateTurnHint();
      return;
    }

    // Solo Enemy Turn
    AudioFX.endTurn();
    busy = true;
    selectedCardIndex = null;
    hoverTile = null;
    undoStack = [];
    state.phase = 'enemy';
    resetActionCombo();
    showPhaseBanner('ENEMY TURN', 'enemy', 820);
    render();
    setHint('Resolving telegraphed enemy attacks in order...');

    await wait(320);

    const order = [...getUnitsByTeam('red')].sort((a, b) => a.order - b.order);
    for (const enemy of order) {
      if (enemy.hp <= 0 || getUnitsByTeam('blue').length === 0) continue;
      const impact = computeIntentImpact(enemy, state);
      if (!impact.tiles.length) continue;

      if (enemy.intent.kind === 'laser' || enemy.intent.kind === 'twin') {
        AudioFX.laser();
        impact.lines.forEach(ln => drawFlashBeam(ln.x1, ln.y1, ln.x2, ln.y2, '#fb7185'));
      } else if (enemy.intent.kind === 'lob') {
        AudioFX.explosion();
      } else {
        AudioFX.push();
      }

      flashUnitAt(enemy.x, enemy.y);

      for (const t of impact.tiles) {
        spawnParticles(t.x, t.y, { count: 14, color: enemy.intent.kind === 'lob' ? '#fb923c' : '#fb7185', speed: 130, life: 0.4 });
        const occ = getUnitAt(t.x, t.y);
        if (occ) {
          if (occ.team === 'blue') {
            applyDamage(occ, t.dmg, ENEMY_TYPES[enemy.type].name.toUpperCase(), 'dmg');
            if (occ.counter > 0 && enemy.hp > 0) {
              AudioFX.counter();
              drawFlashBeam(occ.x, occ.y, enemy.x, enemy.y, '#fde047');
              applyDamage(enemy, occ.counter, 'COUNTER!', 'counter');
              shakeBoard(false);
            }
          } else if (occ.id !== enemy.id && occ.hp > 0) {
            applyDamage(occ, t.dmg, 'FRIENDLY FIRE!', 'friendly', true);
            shakeBoard(false);
          }
        }
      }

      cleanupDeadUnits();
      render();
      await wait(420);

      if (getUnitsByTeam('blue').length === 0 || getUnitsByTeam('red').length === 0) break;
    }

    if (actionKillCount >= 2 || actionHitCount >= 2) {
      const anchor = getActiveUnit() || { x: 2, y: 2 };
      triggerActionComboFeedback(anchor.x, anchor.y);
    }

    if (checkOutcome()) { busy = false; return; }

    state.turn += 1;
    levelStats.turns += 1;
    runStats.totalTurns += 1;
    state.usedRelays = [];
    getUnitsByTeam('blue').forEach(u => {
      u.shield = 0;
      u.counter = 0;
      u.freeStepUsed = false;
    });

    setHint('Hostiles repositioning and locking targets...');
    await wait(240);
    for (const e of getUnitsByTeam('red')) moveEnemySmart(e, state);
    getUnitsByTeam('red').forEach((e, idx) => {
      e.order = idx + 1;
      e.intent = chooseEnemyIntent(e, state);
    });

    state.hand = dealHand(state, 'blue');
    shouldAnimateDeal = true;
    state.phase = 'player';
    busy = false;
    AudioFX.playerTurn();
    showPhaseBanner(`TURN ${state.turn}`, 'turn', 760);
    render();
    shouldAnimateDeal = false;
    updateTurnHint();
  }

  function checkOutcome() {
    const blues = getUnitsByTeam('blue').length;
    const reds = getUnitsByTeam('red').length;
    if (isPvP()) {
      if (blues === 0 && reds === 0) {
        state.phase = 'draw';
        emitFx({ t: 'sfx', name: 'victory' });
        showPvpEnd('draw');
        return true;
      }
      if (reds === 0) {
        state.phase = 'won';
        emitFx({ t: 'sfx', name: 'victory' });
        showPvpEnd('blue');
        return true;
      }
      if (blues === 0) {
        state.phase = 'won';
        emitFx({ t: 'sfx', name: 'victory' });
        showPvpEnd('red');
        return true;
      }
      return false;
    }
    if (blues === 0) {
      state.phase = 'lost';
      AudioFX.defeat();
      showDefeat();
      return true;
    }
    if (reds === 0) {
      state.phase = 'won';
      AudioFX.victory();
      showLevelVictory();
      return true;
    }
    return false;
  }

  // Level & PvP Setup
  function loadLevel(index, resetRun = false) {
    net.active = false;
    if (resetRun) {
      carriedHps = [MAX_HP_VANGUARD, MAX_HP_STRIKER];
      runStats = { totalTurns: 0, pitKOs: 0, collisions: 0, friendlyFire: 0, dmgTaken: 0 };
    }
    sectorStartHps = [...carriedHps];
    const def = LEVELS[index];
    nextUnitId = 1;
    undoStack = [];
    selectedCardIndex = null;
    hoverTile = null;
    busy = false;

    levelStats = { turns: 1, pitKOs: 0, collisions: 0, friendlyFire: 0, dmgTaken: 0 };
    if (resetRun || index === 0) runStats.totalTurns = 1;
    else runStats.totalTurns += 1;

    const grid = def.map.map(row => row.split(''));
    const hpBonus = difficulty === 'hardcore' ? 1 : 0;

    const vanguard = {
      id: nextUnitId++, team: 'blue', role: 'ally', name: 'Vanguard', short: 'VANG',
      sprite: 'player', x: def.player.x, y: def.player.y,
      hp: carriedHps[0], maxHp: MAX_HP_VANGUARD, shield: 0, counter: 0, freeStepUsed: false,
    };
    const striker = {
      id: nextUnitId++, team: 'blue', role: 'ally', name: 'Striker', short: 'STRK',
      sprite: 'player2', x: def.player2.x, y: def.player2.y,
      hp: carriedHps[1], maxHp: MAX_HP_STRIKER, shield: 0, counter: 0, freeStepUsed: false,
    };
    const enemies = def.enemies.map((e, i) => {
      const baseHp = ENEMY_TYPES[e.type].hp;
      const maxHp = baseHp + (ENEMY_TYPES[e.type].isBoss ? hpBonus * 2 : hpBonus);
      return {
        id: nextUnitId++, team: 'red', role: 'enemy', type: e.type, name: ENEMY_TYPES[e.type].name,
        sprite: e.type, x: e.x, y: e.y, hp: maxHp, maxHp, order: i + 1, intent: null,
        shield: 0, counter: 0, freeStepUsed: false,
      };
    });

    state = {
      mode: 'solo',
      levelIndex: index,
      gridSize: BOARD_SIZE,
      difficulty,
      turn: 1,
      phase: 'player',
      activeUnitId: vanguard.id,
      grid,
      units: [vanguard, striker, ...enemies],
      usedRelays: [],
      hand: def.openingHand.map(id => ({ id, used: false })),
    };

    getUnitsByTeam('red').forEach(e => { e.intent = chooseEnemyIntent(e, state); });

    els.endOverlay.classList.add('hidden');
    els.pingBar.classList.add('hidden');
    shouldAnimateDeal = true;
    render();
    shouldAnimateDeal = false;
    resizeFxCanvas();
    updateTurnHint();
  }

  function createPvPState(blueSize, redSize = blueSize) {
    const gridSize = getPvpGridSize(blueSize, redSize);
    const arena = PVP_ARENAS[gridSize];
    nextUnitId = 1;
    undoStack = [];
    selectedCardIndex = null;
    hoverTile = null;
    busy = false;
    levelStats = { turns: 1, pitKOs: 0, collisions: 0, friendlyFire: 0, dmgTaken: 0 };

    const grid = arena.map.map(row => row.split(''));
    const units = [];
    for (let i = 0; i < blueSize; i++) {
      const bs = arena.blueSpawns[i];
      units.push({
        id: nextUnitId++, team: 'blue', role: 'pvp', name: `Blue-${i + 1}`, short: `B${i + 1}`,
        sprite: i % 2 === 0 ? 'player' : 'player2', x: bs.x, y: bs.y,
        hp: PVP_MECH_HP, maxHp: PVP_MECH_HP, shield: 0, counter: 0, freeStepUsed: false,
      });
    }
    for (let i = 0; i < redSize; i++) {
      const rs = arena.redSpawns[i];
      units.push({
        id: nextUnitId++, team: 'red', role: 'pvp', name: `Red-${i + 1}`, short: `R${i + 1}`,
        sprite: 'red_mech', x: rs.x, y: rs.y,
        hp: PVP_MECH_HP, maxHp: PVP_MECH_HP, shield: 0, counter: 0, freeStepUsed: false,
      });
    }

    const s = {
      mode: 'pvp',
      blueSize,
      redSize,
      gridSize,
      arenaName: arena.name,
      roomCode: net.roomCode,
      turn: 1,
      phase: 'blue',
      activeUnitId: units[0].id,
      grid,
      units,
      usedRelays: [],
      hand: [],
    };
    s.hand = dealHand(s, 'blue');
    return s;
  }

  // Overlays for Victory / Defeat / PvP End
  function showPvpEnd(winner) {
    const isDraw = winner === 'draw';
    const iWon = !isDraw && winner === net.myTeam;
    const matchup = getMatchupLabel(state.blueSize, state.redSize);
    els.resultBadge.textContent = isDraw ? 'MATCH DRAW' : `${winner.toUpperCase()} TEAM WINS`;
    els.resultBadge.className = `result-badge ${iWon || isDraw ? 'victory' : 'defeat'}`;
    els.resultTitle.textContent = isDraw ? 'Stalemate!' : (iWon ? 'Victory!' : 'Defeated');
    els.resultDesc.textContent = `${matchup} on ${state.arenaName} finished in ${state.turn} turn${state.turn === 1 ? '' : 's'}.`;
    els.resultStats.innerHTML = `
      <div class="result-stat"><div class="result-stat-label">TURNS</div><div class="result-stat-value">${state.turn}</div></div>
      <div class="result-stat"><div class="result-stat-label">PIT KOs</div><div class="result-stat-value" style="color:#fb7185">${levelStats.pitKOs}</div></div>
      <div class="result-stat"><div class="result-stat-label">COLLISIONS</div><div class="result-stat-value" style="color:#fde047">${levelStats.collisions}</div></div>
      <div class="result-stat"><div class="result-stat-label">SURVIVORS</div><div class="result-stat-value" style="color:#4ade80">${getAllUnits().length}</div></div>
    `;
    if (net.isHost) {
      els.resultActions.innerHTML = `
        <button class="secondary-btn" id="btn-pvp-leave">LEAVE ROOM</button>
        <button class="primary-btn" id="btn-pvp-rematch">REMATCH</button>
      `;
      document.getElementById('btn-pvp-rematch').addEventListener('click', () => {
        AudioFX.click();
        startOnlineMatchAsHost();
      });
    } else {
      els.resultActions.innerHTML = `<button class="secondary-btn" id="btn-pvp-leave">LEAVE ROOM</button>`;
    }
    document.getElementById('btn-pvp-leave').addEventListener('click', () => { AudioFX.click(); leaveOnlineRoom(); });
    els.endOverlay.classList.remove('hidden');
  }

  function showLevelVictory() {
    const isFinal = state.levelIndex >= LEVELS.length - 1;
    const def = LEVELS[state.levelIndex];
    const van = state.units.find(u => u.team === 'blue' && u.short === 'VANG');
    const strk = state.units.find(u => u.team === 'blue' && u.short === 'STRK');

    if (isFinal) {
      const hcBonus = state.difficulty === 'hardcore' ? 4 : 0;
      const score = runStats.pitKOs * 3 + runStats.friendlyFire * 3 + runStats.collisions * 2 - runStats.dmgTaken * 2 + hcBonus;
      const rank = score >= 16 ? 'S' : score >= 10 ? 'A' : score >= 4 ? 'B' : 'C';
      recordCareerProgress({ sectorCleared: LEVELS.length, wonCampaign: true, rank, pitKOsAdded: levelStats.pitKOs });
      els.resultBadge.textContent = `CAMPAIGN COMPLETE${state.difficulty === 'hardcore' ? ' · HARDCORE' : ''} · RANK ${rank}`;
      els.resultBadge.className = 'result-badge victory';
      els.resultTitle.textContent = 'Victory!';
      els.resultDesc.textContent = 'Your 2-mech squad cleared all 5 sectors and shattered the Rift Core.';
      els.resultStats.innerHTML = `
        <div class="result-stat"><div class="result-stat-label">TOTAL TURNS</div><div class="result-stat-value">${runStats.totalTurns}</div></div>
        <div class="result-stat"><div class="result-stat-label">PIT KOs</div><div class="result-stat-value" style="color:#fb7185">${runStats.pitKOs}</div></div>
        <div class="result-stat"><div class="result-stat-label">COLLISIONS</div><div class="result-stat-value" style="color:#fde047">${runStats.collisions}</div></div>
        <div class="result-stat"><div class="result-stat-label">FRIENDLY FIRE</div><div class="result-stat-value" style="color:#fb923c">${runStats.friendlyFire}</div></div>
      `;
      els.resultActions.innerHTML = `<button class="primary-btn" id="btn-play-again">PLAY AGAIN</button>`;
      document.getElementById('btn-play-again').addEventListener('click', () => { AudioFX.click(); loadLevel(0, true); });
    } else {
      carriedHps = [
        van ? Math.min(MAX_HP_VANGUARD, van.hp + LEVEL_HEAL) : 2,
        strk ? Math.min(MAX_HP_STRIKER, strk.hp + LEVEL_HEAL) : 2,
      ];
      recordCareerProgress({ sectorCleared: state.levelIndex + 2, pitKOsAdded: levelStats.pitKOs });
      els.resultBadge.textContent = `SECTOR ${state.levelIndex + 1} CLEARED`;
      els.resultBadge.className = 'result-badge victory';
      els.resultTitle.textContent = def.name;
      els.resultDesc.textContent = `Squad repaired for next sector: Vanguard ${carriedHps[0]}/${MAX_HP_VANGUARD} HP · Striker ${carriedHps[1]}/${MAX_HP_STRIKER} HP.`;
      els.resultStats.innerHTML = `
        <div class="result-stat"><div class="result-stat-label">TURNS</div><div class="result-stat-value">${levelStats.turns}</div></div>
        <div class="result-stat"><div class="result-stat-label">PIT KOs</div><div class="result-stat-value" style="color:#fb7185">${levelStats.pitKOs}</div></div>
        <div class="result-stat"><div class="result-stat-label">COLLISIONS</div><div class="result-stat-value" style="color:#fde047">${levelStats.collisions}</div></div>
        <div class="result-stat"><div class="result-stat-label">FRIENDLY FIRE</div><div class="result-stat-value" style="color:#fb923c">${levelStats.friendlyFire}</div></div>
      `;
      els.resultActions.innerHTML = `
        <button class="secondary-btn" id="btn-retry-win">REPLAY</button>
        <button class="primary-btn" id="btn-next-level">NEXT SECTOR →</button>
      `;
      document.getElementById('btn-retry-win').addEventListener('click', () => { AudioFX.click(); carriedHps = [...sectorStartHps]; loadLevel(state.levelIndex, false); });
      document.getElementById('btn-next-level').addEventListener('click', () => { AudioFX.click(); loadLevel(state.levelIndex + 1, false); });
    }
    els.endOverlay.classList.remove('hidden');
  }

  function showDefeat() {
    els.resultBadge.textContent = `SECTOR ${state.levelIndex + 1} FAILED`;
    els.resultBadge.className = 'result-badge defeat';
    els.resultTitle.textContent = 'Squad Down';
    els.resultDesc.textContent = 'Both mechs were destroyed. Retry this sector at full hull or restart the campaign.';
    els.resultStats.innerHTML = `
      <div class="result-stat"><div class="result-stat-label">TURNS</div><div class="result-stat-value">${levelStats.turns}</div></div>
      <div class="result-stat"><div class="result-stat-label">HOSTILES LEFT</div><div class="result-stat-value" style="color:#fb7185">${getUnitsByTeam('red').length}</div></div>
      <div class="result-stat"><div class="result-stat-label">PIT KOs</div><div class="result-stat-value">${levelStats.pitKOs}</div></div>
      <div class="result-stat"><div class="result-stat-label">COLLISIONS</div><div class="result-stat-value">${levelStats.collisions}</div></div>
    `;
    els.resultActions.innerHTML = `
      <button class="secondary-btn" id="btn-new-run">RESTART RUN</button>
      <button class="primary-btn" id="btn-retry-level">RETRY SECTOR</button>
    `;
    document.getElementById('btn-new-run').addEventListener('click', () => { AudioFX.click(); loadLevel(0, true); });
    document.getElementById('btn-retry-level').addEventListener('click', () => { AudioFX.click(); carriedHps = [MAX_HP_VANGUARD, MAX_HP_STRIKER]; loadLevel(state.levelIndex, false); });
    els.endOverlay.classList.remove('hidden');
  }

  // Rendering
  function setHint(text) { els.hintText.textContent = text; }

  function renderCoords(n) {
    els.boardFrame.classList.toggle('grid-8', n === 8);
    els.boardFrame.classList.toggle('grid-6', n !== 8);
    els.boardFrame.style.setProperty('--grid-size', String(n));
    els.overlaySvg.setAttribute('viewBox', `0 0 ${n * 100} ${n * 100}`);
    els.coordTop.innerHTML = Array.from({ length: n }, (_, i) => `<span>${String.fromCharCode(65 + i)}</span>`).join('');
    els.coordLeft.innerHTML = Array.from({ length: n }, (_, i) => `<span>${i + 1}</span>`).join('');
  }

  function renderSquadHud() {
    els.squadHud.innerHTML = '';
    if (isPvP()) {
      const blues = getUnitsByTeam('blue').length;
      const reds = getUnitsByTeam('red').length;
      const bp = document.createElement('div');
      bp.className = `mech-pill ${state.phase === 'blue' ? 'active' : ''}`;
      bp.innerHTML = `<span class="mech-dot"></span><span>BLUE ${blues}/${state.blueSize}</span>`;
      const rp = document.createElement('div');
      rp.className = `mech-pill team-red ${state.phase === 'red' ? 'active' : ''}`;
      rp.innerHTML = `<span class="mech-dot red"></span><span>RED ${reds}/${state.redSize}</span>`;
      els.squadHud.appendChild(bp);
      els.squadHud.appendChild(rp);
      return;
    }

    const activeUnit = getActiveUnit();
    // Show both Solo blue mechs (including downed indicator)
    const slots = [
      { short: 'VANG', dot: '', fallbackMax: MAX_HP_VANGUARD },
      { short: 'STRK', dot: 'p2', fallbackMax: MAX_HP_STRIKER },
    ];
    slots.forEach(sl => {
      const u = state.units.find(x => x.team === 'blue' && x.short === sl.short);
      const btn = document.createElement('button');
      btn.type = 'button';
      if (!u || u.hp <= 0) {
        btn.className = 'mech-pill down';
        btn.disabled = true;
        btn.innerHTML = `<span class="mech-dot ${sl.dot}"></span><span>${sl.short} 0/${sl.fallbackMax}</span>`;
      } else {
        btn.className = 'mech-pill' + (activeUnit && activeUnit.id === u.id ? ' active' : '');
        btn.innerHTML = `<span class="mech-dot ${sl.dot}"></span><span>${u.short} ${u.hp}/${u.maxHp}</span>`
          + (u.shield > 0 ? `<span class="shd-mini">🛡${u.shield}</span>` : '')
          + (u.counter > 0 ? `<span class="ctr-mini">⚡${u.counter}</span>` : '');
        btn.title = `Select ${u.name} (${u.freeStepUsed ? 'step used' : 'free step ready'})`;
        btn.addEventListener('click', () => handleSelectUnit(u.id));
      }
      els.squadHud.appendChild(btn);
    });
  }

  function render() {
    if (!state) return;
    const n = getGridSize();
    renderCoords(n);
    renderSquadHud();

    if (isPvP()) {
      els.levelSubtitle.textContent = `ONLINE ${getMatchupLabel(state.blueSize, state.redSize)} · ${state.roomCode || ''}`;
      els.levelName.textContent = state.arenaName;
      els.levelObjective.textContent = `You are ${net.myTeam.toUpperCase()} Team. Eliminate all opposing mechs!`;
      els.levelDots.innerHTML = '';
      els.enemiesLeftLabel.textContent = 'YOU';
      els.enemiesLeft.textContent = net.myTeam.toUpperCase();
      els.pingBar.classList.remove('hidden');
      els.btnSave.disabled = true;
      els.btnLoad.disabled = true;
      els.btnRestartLevel.disabled = true;
    } else {
      const def = LEVELS[state.levelIndex];
      els.levelSubtitle.textContent = `SECTOR ${state.levelIndex + 1} / ${LEVELS.length}${state.difficulty === 'hardcore' ? ' · HC' : ''}`;
      els.levelName.textContent = def.name;
      els.levelObjective.textContent = def.objective;
      els.levelDots.innerHTML = LEVELS.map((_, i) => `<span class="level-dot ${i < state.levelIndex ? 'done' : i === state.levelIndex ? 'current' : ''}"></span>`).join('');
      els.enemiesLeftLabel.textContent = 'HOSTILES';
      els.enemiesLeft.textContent = String(getUnitsByTeam('red').length);
      els.pingBar.classList.add('hidden');
      els.btnSave.disabled = false;
      els.btnLoad.disabled = false;
      els.btnRestartLevel.disabled = false;
    }

    els.turnCounter.textContent = String(state.turn);

    // Danger vignette if any of your living mechs is at <= 2 HP
    if (els.dangerVignette) {
      const inGame = els.startScreen.classList.contains('hidden');
      const myTeam = isPvP() ? net.myTeam : 'blue';
      const anyLow = getUnitsByTeam(myTeam).some(u => u.hp <= 2);
      els.dangerVignette.classList.toggle('hidden', !(inGame && anyLow && state.phase !== 'won' && state.phase !== 'draw'));
    }

    // Phase & Free Step
    if (isPvP()) {
      els.phaseBadge.classList.toggle('enemy-phase', state.phase === 'red');
      els.phaseBadge.classList.toggle('blue-phase', state.phase === 'blue');
      els.phaseText.textContent = `${state.phase.toUpperCase()} TURN`;
    } else {
      els.phaseBadge.classList.remove('blue-phase');
      els.phaseBadge.classList.toggle('enemy-phase', state.phase === 'enemy');
      els.phaseText.textContent = state.phase === 'enemy' ? 'ENEMY TURN' : 'PLAYER TURN';
    }

    const active = getActiveUnit();
    const stepUsed = !active || active.freeStepUsed || !isMyTurn();
    els.freeStepBadge.classList.toggle('used', stepUsed);
    els.freeStepText.textContent = active ? `${active.short} ${active.freeStepUsed ? 'STEP USED' : 'STEP READY'}` : 'NO MECH';

    // Controls
    const mine = isMyTurn();
    els.btnUndo.disabled = !mine || (net.active && !net.isHost ? false : undoStack.length === 0);
    if (net.active && !net.isHost) els.undoCount.textContent = '↺';
    else els.undoCount.textContent = String(undoStack.length);

    const cardsLeft = state.hand.filter(c => !c.used).length;
    els.btnEndTurn.disabled = !mine;
    els.btnEndTurn.classList.toggle('ready-glow', mine && cardsLeft === 0);

    renderBoard();
    renderCards();
    renderOverlaySvg();

    if (selectedCardIndex === null && hoverTile) renderInspectorForTile(hoverTile.x, hoverTile.y);
    else if (selectedCardIndex === null && !hoverTile) {
      els.inspectorContent.innerHTML = `<p class="muted">Hover a unit, tile, or card to inspect effects. Click any friendly mech (or press <strong>Tab</strong>) to switch active mech.</p>`;
    }
  }

  function computeAllThreats() {
    const map = new Map();
    if (isPvP()) return map;
    for (const e of getUnitsByTeam('red')) {
      for (const t of computeIntentImpact(e, state).tiles) {
        const key = `${t.x},${t.y}`;
        map.set(key, (map.get(key) || 0) + t.dmg);
      }
    }
    return map;
  }

  function renderBoard() {
    const n = getGridSize();
    const threats = computeAllThreats();
    const mine = isMyTurn();
    const activeUnit = getActiveUnit();
    const activeTeam = getActiveTeam();
    const activeCard = selectedCardIndex !== null ? state.hand[selectedCardIndex] : null;
    const cardTargets = (activeCard && !activeCard.used && mine) ? getValidTargets(activeCard.id) : [];
    const freeSteps = (!activeCard && mine) ? getFreeStepTargets() : [];
    const preview = computeHoverPreview();

    els.board.innerHTML = '';
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const terr = state.grid[y][x];
        const tile = document.createElement('div');
        const key = `${x},${y}`;
        let cls = 'tile';
        if ((x + y) % 2 === 1) cls += ' alt';
        if (terr === 'P') cls += ' pit';
        if (terr === 'R') cls += ' rock';
        if (terr === 'S') cls += ' relay';

        const threatDmg = threats.get(key) || 0;
        if (threatDmg > 0 && terr !== 'R') cls += ' threatened';

        const unit = getUnitAt(x, y);
        if (activeUnit && unit && unit.id === activeUnit.id && (isPvP() ? true : unit.team === 'blue')) {
          cls += ' active-unit' + (unit.team === 'red' ? ' red-active' : '');
        } else if (mine && unit && unit.team === activeTeam && !activeCard) {
          cls += ' friendly-selectable';
        }

        const ct = cardTargets.find(t => t.x === x && t.y === y);
        if (ct) {
          cls += ' target-card';
          if (ct.kind === 'attack') cls += ' target-attack';
          else if (ct.kind === 'ally') cls += ' target-ally';
        } else if (freeSteps.some(t => t.x === x && t.y === y)) {
          cls += ' target-move';
        }

        if (preview) {
          if (preview.destTiles.some(p => p.x === x && p.y === y)) cls += ' preview-dest';
          if (preview.pitTiles.some(p => p.x === x && p.y === y)) cls += ' preview-pit';
          if (preview.koTiles && preview.koTiles.some(p => p.x === x && p.y === y)) cls += ' preview-ko';
        }

        tile.className = cls;
        tile.dataset.x = x;
        tile.dataset.y = y;

        // Terrain
        if (terr === 'P') tile.innerHTML = `<span class="pit-glyph">PIT</span>`;
        else if (terr === 'R') tile.innerHTML = SVGS.rock;
        else if (terr === 'M') {
          const hot = DIRS.some(d => Boolean(getUnitAt(x + d.x, y + d.y)));
          tile.innerHTML = hot ? SVGS.mine.replace('mine-icon', 'mine-icon armed-hot') : SVGS.mine;
        } else if (terr === 'S') {
          tile.innerHTML = isRelayUsed(x, y) ? SVGS.relay.replace('relay-icon', 'relay-icon used') : SVGS.relay;
        }

        // Unit rendering
        if (unit) {
          const isAiEnemy = !isPvP() && unit.team === 'red';
          const u = document.createElement('div');
          u.className = 'unit ' + (isAiEnemy ? 'enemy-unit' : 'player-unit')
            + (unit.shield > 0 ? ' shielded' : '')
            + (isAiEnemy && ENEMY_TYPES[unit.type].isBoss ? ' boss-unit' : '');
          u.innerHTML = SVGS[unit.sprite] || SVGS.player;
          tile.appendChild(u);

          if (isAiEnemy) {
            const ord = document.createElement('span');
            ord.className = 'unit-order-badge';
            ord.textContent = String(unit.order);
            tile.appendChild(ord);

            const intBadge = document.createElement('span');
            intBadge.className = 'unit-intent-icon';
            intBadge.textContent = intentSymbol(unit.intent);
            tile.appendChild(intBadge);
          } else {
            const tag = document.createElement('span');
            tag.className = `unit-tag-chip ${unit.team === 'red' ? 'red' : ''} ${!unit.freeStepUsed && unit.team === activeTeam ? 'step-ready' : ''}`;
            tag.textContent = unit.short;
            tile.appendChild(tag);

            if (unit.shield > 0) {
              const sh = document.createElement('span');
              sh.className = 'unit-shield-chip';
              sh.textContent = `🛡${unit.shield}`;
              tile.appendChild(sh);
            }
            if (unit.counter > 0) {
              const ctr = document.createElement('span');
              ctr.className = 'unit-counter-chip';
              ctr.textContent = `⚡${unit.counter}`;
              tile.appendChild(ctr);
            }
          }

          const bar = document.createElement('div');
          bar.className = 'unit-hp-bar';
          const segClass = isAiEnemy
            ? (ENEMY_TYPES[unit.type].isBoss ? ' on boss' : ' on')
            : (unit.team === 'red' ? ' on red-unit' : ' on player');
          for (let i = 0; i < unit.maxHp; i++) {
            const seg = document.createElement('span');
            seg.className = 'unit-hp-seg' + (i < unit.hp ? segClass : '');
            bar.appendChild(seg);
          }
          tile.appendChild(bar);
        }

        if (threatDmg > 0 && terr !== 'R') {
          const badge = document.createElement('span');
          badge.className = 'threat-badge';
          badge.textContent = `−${threatDmg}`;
          tile.appendChild(badge);
        }

        tile.addEventListener('click', () => handleTileClick(x, y));
        tile.addEventListener('mouseenter', () => {
          hoverTile = { x, y };
          renderInspectorForTile(x, y);
          if (selectedCardIndex !== null) {
            renderOverlaySvg();
            updatePreviewClasses();
          }
        });
        els.board.appendChild(tile);
      }
    }
  }

  function updatePreviewClasses() {
    const preview = computeHoverPreview();
    const touchArm = isTouchDevice() && selectedCardIndex !== null && hoverTile;
    els.board.querySelectorAll('.tile').forEach(t => {
      t.classList.remove('preview-dest', 'preview-pit', 'preview-ko', 'touch-armed');
      const x = Number(t.dataset.x);
      const y = Number(t.dataset.y);
      if (touchArm && hoverTile.x === x && hoverTile.y === y) t.classList.add('touch-armed');
      if (!preview) return;
      if (preview.destTiles.some(p => p.x === x && p.y === y)) t.classList.add('preview-dest');
      if (preview.pitTiles.some(p => p.x === x && p.y === y)) t.classList.add('preview-pit');
      if (preview.koTiles && preview.koTiles.some(p => p.x === x && p.y === y)) t.classList.add('preview-ko');
    });
  }

  function intentSymbol(intent) {
    if (!intent) return '';
    if (intent.kind === 'melee') return '⚔2';
    if (intent.kind === 'laser') return '⌖2';
    if (intent.kind === 'lob') return '◎2';
    if (intent.kind === 'cleave') return '⫸2';
    if (intent.kind === 'cross') return '✚2';
    if (intent.kind === 'twin') return '✦2';
    return '!';
  }

  function computeHoverPreview() {
    if (!hoverTile || selectedCardIndex === null || !isMyTurn()) return null;
    const actor = getActiveUnit();
    if (!actor) return null;
    const cardObj = state.hand[selectedCardIndex];
    if (!cardObj || cardObj.used) return null;
    if (!getValidTargets(cardObj.id).some(t => t.x === hoverTile.x && t.y === hoverTile.y)) return null;

    const px = actor.x; const py = actor.y;
    const tx = hoverTile.x; const ty = hoverTile.y;
    const team = actor.team;
    const arrows = []; const ghostLines = []; const destTiles = []; const pitTiles = []; const koTiles = []; const labels = [];
    const dmgMap = new Map();
    const addDmg = (u, amt) => { if (u) dmgMap.set(u.id, (dmgMap.get(u.id) || 0) + amt); };
    const markKo = (u, x, y) => {
      if (!u) return;
      if ((dmgMap.get(u.id) || 0) >= u.hp + u.shield) {
        koTiles.push({ x, y });
        labels.push({ x, y, text: 'KO!', color: '#fb7185' });
      }
    };

    const pushPreview = (target, dx, dy, steps, baseDmg = 0, labelPrefix = '') => {
      if (!target) return;
      if (baseDmg > 0) addDmg(target, baseDmg);
      const sim = simulatePush(target, dx, dy, steps, state);
      if (sim.destX !== target.x || sim.destY !== target.y) {
        arrows.push({ x1: target.x, y1: target.y, x2: sim.destX, y2: sim.destY, color: sim.fellInPit ? '#fb7185' : '#fde047' });
      }
      if (sim.fellInPit) {
        pitTiles.push({ x: sim.destX, y: sim.destY });
        koTiles.push({ x: sim.destX, y: sim.destY });
        labels.push({ x: sim.destX, y: sim.destY, text: 'PIT KO!', color: '#fb7185' });
      } else {
        destTiles.push({ x: sim.destX, y: sim.destY });
        if (sim.collidedWith === 'rock') {
          addDmg(target, 1); labels.push({ x: target.x, y: target.y, text: 'SLAM +1', color: '#fde047' });
        } else if (sim.collidedWith === 'unit' && sim.otherUnit) {
          addDmg(target, 1); labels.push({ x: target.x, y: target.y, text: 'SLAM +1', color: '#fde047' });
          addDmg(sim.otherUnit, 1); labels.push({ x: sim.otherUnit.x, y: sim.otherUnit.y, text: 'BUMP -1', color: '#fde047' });
          markKo(sim.otherUnit, sim.otherUnit.x, sim.otherUnit.y);
        } else if (labelPrefix && (dmgMap.get(target.id) || 0) < target.hp + target.shield) {
          labels.push({ x: target.x, y: target.y, text: labelPrefix, color: '#fde047' });
        }
        if (sim.hitMine) sim.mineTiles.forEach(mt => { addDmg(target, 2); labels.push({ x: mt.x, y: mt.y, text: 'MINE -2', color: '#fb923c' }); });
        markKo(target, sim.destX, sim.destY);
      }
    };

    const previewPath = (sx, sy, ex, ey) => {
      const dx = sign(ex - sx); const dy = sign(ey - sy); let cx = sx; let cy = sy;
      while (cx !== ex || cy !== ey) {
        cx += dx; cy += dy;
        if (state.grid[cy][cx] === 'M') labels.push({ x: cx, y: cy, text: 'MINE -2!', color: '#fb923c' });
        else if (state.grid[cy][cx] === 'S' && !isRelayUsed(cx, cy)) labels.push({ x: cx, y: cy, text: '+1 SHD', color: '#7dd3fc' });
      }
    };

    const id = cardObj.id;
    if (id === 'shove' || id === 'rail') {
      const tgt = getEnemyUnitAt(tx, ty, team);
      if (tgt) {
        if (id === 'rail') arrows.push({ x1: px, y1: py, x2: tx, y2: ty, color: '#38bdf8', dashed: true });
        pushPreview(tgt, sign(tx - px), sign(ty - py), 1, 1, '-1 DMG');
      }
    } else if (id === 'pull') {
      const tgt = getEnemyUnitAt(tx, ty, team);
      if (tgt) pushPreview(tgt, sign(px - tx), sign(py - ty), 2, 0);
    } else if (id === 'repulse') {
      DIRS.forEach(d => { const t = getEnemyUnitAt(px + d.x, py + d.y, team); if (t) pushPreview(t, d.x, d.y, 1, 1, '-1 DMG'); });
    } else if (id === 'dash' || id === 'vault' || id === 'blink') {
      arrows.push({ x1: px, y1: py, x2: tx, y2: ty, color: id === 'blink' ? '#a78bfa' : '#34d399', dashed: id !== 'dash' });
      destTiles.push({ x: tx, y: ty });
      if (id === 'dash') previewPath(px, py, tx, ty);
      else if (state.grid[ty][tx] === 'M') labels.push({ x: tx, y: ty, text: 'MINE -2!', color: '#fb923c' });
      else if (state.grid[ty][tx] === 'S' && !isRelayUsed(tx, ty)) labels.push({ x: tx, y: ty, text: '+1 SHD', color: '#7dd3fc' });
    } else if (id === 'swap') {
      arrows.push({ x1: px, y1: py, x2: tx, y2: ty, color: '#a78bfa' });
      arrows.push({ x1: tx, y1: ty, x2: px, y2: py, color: '#c4b5fd', dashed: true });
      destTiles.push({ x: tx, y: ty }, { x: px, y: py });
      labels.push({ x: tx, y: ty, text: state.grid[ty][tx] === 'S' && !isRelayUsed(tx, ty) ? 'SWAP +1 SHD' : 'SWAP', color: '#ddd6fe' });
    } else if (id === 'beacon') {
      const dest = nearestEmptyAdjacent(px, py);
      if (dest) {
        arrows.push({ x1: tx, y1: ty, x2: dest.x, y2: dest.y, color: '#34d399', dashed: true });
        destTiles.push(dest);
        labels.push({ x: dest.x, y: dest.y, text: state.grid[dest.y][dest.x] === 'S' && !isRelayUsed(dest.x, dest.y) ? 'RALLY +1 SHD' : 'RALLY HERE', color: '#4ade80' });
      }
    } else if (id === 'snipe') {
      const dx = sign(tx - px); const dy = sign(ty - py);
      let cx = px + dx; let cy = py + dy; let lx = px; let ly = py;
      while (inBounds(cx, cy) && getTerrain(cx, cy) !== 'R') {
        lx = cx; ly = cy; destTiles.push({ x: cx, y: cy });
        const foe = getEnemyUnitAt(cx, cy, team);
        if (foe) { addDmg(foe, 2); markKo(foe, cx, cy); if ((dmgMap.get(foe.id) || 0) < foe.hp + foe.shield) labels.push({ x: cx, y: cy, text: 'ZAP -2', color: '#fde047' }); }
        cx += dx; cy += dy;
      }
      arrows.push({ x1: px, y1: py, x2: lx, y2: ly, color: '#fde047' });
    } else if (id === 'quake') {
      destTiles.push({ x: tx, y: ty });
      const cf = getEnemyUnitAt(tx, ty, team);
      if (cf) { addDmg(cf, 1); markKo(cf, tx, ty); if ((dmgMap.get(cf.id) || 0) < cf.hp + cf.shield) labels.push({ x: tx, y: ty, text: 'QUAKE -1', color: '#fde047' }); }
      DIRS.forEach(d => { const t = getEnemyUnitAt(tx + d.x, ty + d.y, team); if (t) pushPreview(t, d.x, d.y, 1, 0); });
    } else if (id === 'meteor') {
      arrows.push({ x1: px, y1: py, x2: tx, y2: ty, color: '#fb923c', dashed: true });
      destTiles.push({ x: tx, y: ty });
      const cu = getUnitAt(tx, ty);
      if (cu) { addDmg(cu, 2); markKo(cu, tx, ty); if ((dmgMap.get(cu.id) || 0) < cu.hp + cu.shield) labels.push({ x: tx, y: ty, text: 'ORBITAL -2', color: '#fb923c' }); }
      else labels.push({ x: tx, y: ty, text: 'ORBITAL -2', color: '#fb923c' });
      DIRS.forEach(d => { const t = getUnitAt(tx + d.x, ty + d.y); if (t) pushPreview(t, d.x, d.y, 1, 1, 'BLAST -1'); else if (inBounds(tx + d.x, ty + d.y)) destTiles.push({ x: tx + d.x, y: ty + d.y }); });
    } else if (id === 'volley') {
      const tgt = getEnemyUnitAt(tx, ty, team);
      if (tgt) {
        arrows.push({ x1: px, y1: py, x2: tx, y2: ty, color: '#fbbf24', dashed: true });
        addDmg(tgt, 2); markKo(tgt, tx, ty); if ((dmgMap.get(tgt.id) || 0) < tgt.hp + tgt.shield) labels.push({ x: tx, y: ty, text: 'BARRAGE -2', color: '#fde047' });
        const sec = nearestOtherEnemy(tx, ty, tgt.id, team);
        if (sec) {
          arrows.push({ x1: tx, y1: ty, x2: sec.x, y2: sec.y, color: '#fb923c', dashed: true });
          addDmg(sec, 1); markKo(sec, sec.x, sec.y); if ((dmgMap.get(sec.id) || 0) < sec.hp + sec.shield) labels.push({ x: sec.x, y: sec.y, text: 'RICOCHET -1', color: '#fb923c' });
        }
      }
    } else if (id === 'lance') {
      const tgt = getEnemyUnitAt(tx, ty, team);
      if (tgt) {
        const dx = sign(tx - px); const dy = sign(ty - py);
        const stopX = tx - dx; const stopY = ty - dy;
        if (stopX !== px || stopY !== py) { arrows.push({ x1: px, y1: py, x2: stopX, y2: stopY, color: '#34d399' }); previewPath(px, py, stopX, stopY); }
        pushPreview(tgt, dx, dy, 1, 2, 'CHARGE -2');
      }
    } else if (id === 'mortar') {
      arrows.push({ x1: px, y1: py, x2: tx, y2: ty, color: '#fbbf24', dashed: true });
      destTiles.push({ x: tx, y: ty });
      const cf = getEnemyUnitAt(tx, ty, team);
      if (cf) { addDmg(cf, 2); markKo(cf, tx, ty); if ((dmgMap.get(cf.id) || 0) < cf.hp + cf.shield) labels.push({ x: tx, y: ty, text: 'STRIKE -2', color: '#fb923c' }); }
      else labels.push({ x: tx, y: ty, text: 'STRIKE -2', color: '#fb923c' });
      DIRS.forEach(d => {
        const sx = tx + d.x; const sy = ty + d.y;
        if (!inBounds(sx, sy)) return;
        destTiles.push({ x: sx, y: sy });
        const sf = getEnemyUnitAt(sx, sy, team);
        if (sf) { addDmg(sf, 1); markKo(sf, sx, sy); if ((dmgMap.get(sf.id) || 0) < sf.hp + sf.shield) labels.push({ x: sx, y: sy, text: 'SPLASH -1', color: '#fde047' }); }
      });
    } else if (id === 'shield') {
      destTiles.push({ x: px, y: py }); labels.push({ x: px, y: py, text: '+2 SHIELD', color: '#7dd3fc' });
    } else if (id === 'aegis_all') {
      getUnitsByTeam(team).forEach(u => { destTiles.push({ x: u.x, y: u.y }); labels.push({ x: u.x, y: u.y, text: '+2 DOME', color: '#7dd3fc' }); });
    } else if (id === 'fortify') {
      destTiles.push({ x: px, y: py }); labels.push({ x: px, y: py, text: '+3 SHIELD', color: '#7dd3fc' });
      DIRS.forEach(d => { const t = getEnemyUnitAt(px + d.x, py + d.y, team); if (t) pushPreview(t, d.x, d.y, 1, 0); });
    } else if (id === 'repair') {
      const healAmt = Math.min(2, actor.maxHp - actor.hp);
      destTiles.push({ x: px, y: py }); labels.push({ x: px, y: py, text: healAmt > 0 ? `+${healAmt} HP · +1 SHD` : '+1 SHIELD', color: '#4ade80' });
    } else if (id === 'reflect') {
      destTiles.push({ x: px, y: py }); labels.push({ x: px, y: py, text: '+1 SHD · COUNTER', color: '#fde047' });
    } else if (id === 'overcharge') {
      const ally = getAllyUnitAt(tx, ty, team) || actor;
      destTiles.push({ x: ally.x, y: ally.y }); labels.push({ x: ally.x, y: ally.y, text: '+1 HP/SHD/⚡', color: '#fde047' });
    }

    // Redirected telegraph ghost preview in Solo mode
    if (!isPvP() && ['shove', 'rail', 'pull', 'repulse', 'quake', 'meteor', 'lance', 'fortify', 'swap'].includes(id)) {
      const simState = cloneState(state);
      const simActor = getUnitById(actor.id, simState);
      if (simActor) {
        const simPush = (se, dx, dy, steps) => {
          if (!se || se.hp <= 0) return;
          const sim = simulatePush(se, dx, dy, steps, simState);
          se.x = sim.destX; se.y = sim.destY;
          if (sim.fellInPit) se.hp = 0;
          else {
            if (sim.hitMine) se.hp = Math.max(0, se.hp - 2 * sim.mineTiles.length);
            if (sim.collidedWith === 'rock') se.hp = Math.max(0, se.hp - 1);
            if (sim.collidedWith === 'unit' && sim.otherUnit) { se.hp = Math.max(0, se.hp - 1); sim.otherUnit.hp = Math.max(0, sim.otherUnit.hp - 1); }
          }
        };
        if (id === 'shove' || id === 'rail') {
          const se = getEnemyUnitAt(tx, ty, team, simState);
          if (se) { se.hp = Math.max(0, se.hp - 1); if (se.hp > 0) simPush(se, sign(tx - simActor.x), sign(ty - simActor.y), 1); }
        } else if (id === 'pull') {
          const se = getEnemyUnitAt(tx, ty, team, simState);
          if (se) simPush(se, sign(simActor.x - tx), sign(simActor.y - ty), 2);
        } else if (id === 'repulse' || id === 'fortify') {
          DIRS.map(d => ({ se: getEnemyUnitAt(simActor.x + d.x, simActor.y + d.y, team, simState), d })).filter(a => a.se).forEach(({ se, d }) => {
            if (id === 'repulse') se.hp = Math.max(0, se.hp - 1);
            if (se.hp > 0) simPush(se, d.x, d.y, 1);
          });
        } else if (id === 'quake' || id === 'meteor') {
          const cf = id === 'meteor' ? getUnitAt(tx, ty, simState) : getEnemyUnitAt(tx, ty, team, simState);
          if (cf) cf.hp = Math.max(0, cf.hp - (id === 'meteor' ? 2 : 1));
          DIRS.map(d => ({ se: id === 'meteor' ? getUnitAt(tx + d.x, ty + d.y, simState) : getEnemyUnitAt(tx + d.x, ty + d.y, team, simState), d })).filter(a => a.se).forEach(({ se, d }) => {
            if (id === 'meteor') se.hp = Math.max(0, se.hp - 1);
            if (se.hp > 0) simPush(se, d.x, d.y, 1);
          });
        } else if (id === 'lance') {
          const se = getEnemyUnitAt(tx, ty, team, simState);
          if (se) {
            const dx = sign(tx - simActor.x); const dy = sign(ty - simActor.y);
            simActor.x = tx - dx; simActor.y = ty - dy;
            se.hp = Math.max(0, se.hp - 2);
            if (se.hp > 0) simPush(se, dx, dy, 1);
          }
        } else if (id === 'swap') {
          const se = getUnitAt(tx, ty, simState);
          if (se && se.id !== simActor.id) {
            const ox = se.x; const oy = se.y;
            se.x = simActor.x; se.y = simActor.y;
            simActor.x = ox; simActor.y = oy;
          }
        }

        const ffMarked = new Set();
        const savedAllies = new Set();
        for (const se of simState.units.filter(u => u.team === 'red')) {
          const orig = state.units.find(e => e.id === se.id);
          if (!orig) continue;
          const beforeImp = computeIntentImpact(orig, state);
          const hitBlueBefore = getUnitsByTeam('blue', state).filter(b => beforeImp.tiles.some(t => t.x === b.x && t.y === b.y));
          if (se.hp <= 0) { hitBlueBefore.forEach(b => savedAllies.add(b.id)); continue; }
          const afterImp = computeIntentImpact(se, simState);
          const moved = se.x !== orig.x || se.y !== orig.y;
          const shifted = JSON.stringify(beforeImp.tiles.map(t => [t.x, t.y])) !== JSON.stringify(afterImp.tiles.map(t => [t.x, t.y]));
          if (moved || shifted) {
            afterImp.lines.forEach(ln => ghostLines.push({ ...ln, enemyId: se.id }));
            hitBlueBefore.forEach(b => {
              const sb = getUnitById(b.id, simState);
              if (sb && !afterImp.tiles.some(t => t.x === sb.x && t.y === sb.y)) savedAllies.add(b.id);
            });
            for (const t of afterImp.tiles) {
              const victim = getUnitAt(t.x, t.y, simState);
              if (victim && victim.team === 'red' && victim.id !== se.id && !ffMarked.has(`${t.x},${t.y}`)) {
                ffMarked.add(`${t.x},${t.y}`);
                labels.push({ x: t.x, y: t.y, text: 'FRIENDLY FIRE!', color: '#fb923c' });
              }
            }
          }
        }
        savedAllies.forEach(aid => {
          const sa = getUnitById(aid, simState);
          if (sa) labels.push({ x: sa.x, y: sa.y, text: 'SAVED!', color: '#4ade80' });
        });
      }
    }

    return { arrows, ghostLines, destTiles, pitTiles, koTiles, labels };
  }

  function renderOverlaySvg() {
    const ns = 'http://www.w3.org/2000/svg';
    const maxCoord = getGridSize() * 100;
    els.overlaySvg.innerHTML = '';

    const defs = document.createElementNS(ns, 'defs');
    const mkMarker = (id, color) => {
      const m = document.createElementNS(ns, 'marker');
      m.setAttribute('id', id); m.setAttribute('markerWidth', '7'); m.setAttribute('markerHeight', '7');
      m.setAttribute('refX', '5'); m.setAttribute('refY', '3.5'); m.setAttribute('orient', 'auto');
      const p = document.createElementNS(ns, 'path'); p.setAttribute('d', 'M0,0 L7,3.5 L0,7 z'); p.setAttribute('fill', color);
      m.appendChild(p); return m;
    };
    defs.appendChild(mkMarker('arr-red', '#fb7185'));
    defs.appendChild(mkMarker('arr-amber', '#fde047'));
    defs.appendChild(mkMarker('arr-cyan', '#38bdf8'));
    defs.appendChild(mkMarker('arr-green', '#34d399'));
    defs.appendChild(mkMarker('arr-purple', '#a78bfa'));
    els.overlaySvg.appendChild(defs);

    const markerFor = c => c === '#fde047' ? 'url(#arr-amber)' : c === '#38bdf8' ? 'url(#arr-cyan)' : c === '#34d399' ? 'url(#arr-green)' : (c === '#a78bfa' || c === '#c4b5fd') ? 'url(#arr-purple)' : 'url(#arr-red)';

    if (!isPvP()) {
      for (const e of getUnitsByTeam('red')) {
        for (const ln of computeIntentImpact(e, state).lines) {
          const a = tileCenterSvg(ln.x1, ln.y1); const b = tileCenterSvg(ln.x2, ln.y2);
          if (ln.type === 'lob') {
            const path = document.createElementNS(ns, 'path');
            const mx = (a.cx + b.cx) / 2; const my = Math.max(14, Math.min(a.cy, b.cy) - 55);
            path.setAttribute('d', `M ${a.cx} ${a.cy} Q ${mx} ${my} ${b.cx} ${b.cy}`);
            path.setAttribute('fill', 'none'); path.setAttribute('stroke', 'rgba(251,191,36,0.75)');
            path.setAttribute('stroke-width', '3'); path.setAttribute('stroke-dasharray', '6 6'); path.setAttribute('marker-end', 'url(#arr-amber)');
            els.overlaySvg.appendChild(path);
            const ring = document.createElementNS(ns, 'circle');
            ring.setAttribute('cx', b.cx); ring.setAttribute('cy', b.cy); ring.setAttribute('r', '26');
            ring.setAttribute('fill', 'none'); ring.setAttribute('stroke', 'rgba(244,63,94,0.85)'); ring.setAttribute('stroke-width', '2.5'); ring.setAttribute('stroke-dasharray', '5 4');
            els.overlaySvg.appendChild(ring);
          } else if (ln.type === 'laser') {
            const line = document.createElementNS(ns, 'line');
            line.setAttribute('x1', a.cx); line.setAttribute('y1', a.cy); line.setAttribute('x2', b.cx); line.setAttribute('y2', b.cy);
            line.setAttribute('stroke', 'rgba(244,63,94,0.72)'); line.setAttribute('stroke-width', '4.5'); line.setAttribute('stroke-dasharray', '9 5');
            els.overlaySvg.appendChild(line);
            const dot = document.createElementNS(ns, 'circle');
            dot.setAttribute('cx', b.cx); dot.setAttribute('cy', b.cy); dot.setAttribute('r', '7'); dot.setAttribute('fill', '#f43f5e'); dot.setAttribute('opacity', '0.9');
            els.overlaySvg.appendChild(dot);
          } else {
            const dx = b.cx - a.cx; const dy = b.cy - a.cy; const len = Math.hypot(dx, dy) || 1;
            const line = document.createElementNS(ns, 'line');
            line.setAttribute('x1', a.cx + (dx / len) * 20); line.setAttribute('y1', a.cy + (dy / len) * 20);
            line.setAttribute('x2', b.cx - (dx / len) * 14); line.setAttribute('y2', b.cy - (dy / len) * 14);
            line.setAttribute('stroke', ln.type === 'boss' ? 'rgba(192,132,252,0.85)' : 'rgba(251,113,133,0.82)');
            line.setAttribute('stroke-width', '4'); line.setAttribute('marker-end', 'url(#arr-red)');
            els.overlaySvg.appendChild(line);
          }
        }
      }
    }

    const preview = computeHoverPreview();
    if (!preview) return;

    if (preview.ghostLines) {
      for (const ln of preview.ghostLines) {
        const a = tileCenterSvg(ln.x1, ln.y1); const b = tileCenterSvg(ln.x2, ln.y2);
        if (ln.type === 'lob') {
          const path = document.createElementNS(ns, 'path');
          path.setAttribute('d', `M ${a.cx} ${a.cy} Q ${(a.cx + b.cx) / 2} ${Math.max(14, Math.min(a.cy, b.cy) - 52)} ${b.cx} ${b.cy}`);
          path.setAttribute('fill', 'none'); path.setAttribute('stroke', 'rgba(251,146,60,0.88)'); path.setAttribute('stroke-width', '3.5'); path.setAttribute('stroke-dasharray', '4 5'); path.setAttribute('marker-end', 'url(#arr-amber)');
          els.overlaySvg.appendChild(path);
        } else {
          const line = document.createElementNS(ns, 'line');
          line.setAttribute('x1', a.cx); line.setAttribute('y1', a.cy); line.setAttribute('x2', b.cx); line.setAttribute('y2', b.cy);
          line.setAttribute('stroke', 'rgba(251,146,60,0.92)'); line.setAttribute('stroke-width', '4'); line.setAttribute('stroke-dasharray', '5 5'); line.setAttribute('marker-end', 'url(#arr-amber)');
          els.overlaySvg.appendChild(line);
        }
        const ring = document.createElementNS(ns, 'circle');
        ring.setAttribute('cx', b.cx); ring.setAttribute('cy', b.cy); ring.setAttribute('r', '18');
        ring.setAttribute('fill', 'rgba(251,146,60,0.14)'); ring.setAttribute('stroke', 'rgba(251,146,60,0.92)'); ring.setAttribute('stroke-width', '2.5'); ring.setAttribute('stroke-dasharray', '4 3');
        els.overlaySvg.appendChild(ring);
      }
    }

    for (const ar of preview.arrows) {
      const a = tileCenterSvg(ar.x1, ar.y1); const b = tileCenterSvg(ar.x2, ar.y2);
      const line = document.createElementNS(ns, 'line');
      line.setAttribute('x1', a.cx); line.setAttribute('y1', a.cy); line.setAttribute('x2', b.cx); line.setAttribute('y2', b.cy);
      line.setAttribute('stroke', ar.color); line.setAttribute('stroke-width', '6'); line.setAttribute('stroke-linecap', 'round');
      if (ar.dashed) line.setAttribute('stroke-dasharray', '10 7');
      line.setAttribute('marker-end', markerFor(ar.color));
      els.overlaySvg.appendChild(line);
    }

    const seen = new Set(); const stack = new Map();
    for (const lb of preview.labels) {
      const dk = `${lb.x},${lb.y},${lb.text}`;
      if (seen.has(dk)) continue;
      seen.add(dk);
      const pk = `${lb.x},${lb.y}`;
      const si = stack.get(pk) || 0;
      stack.set(pk, si + 1);
      const c = tileCenterSvg(lb.x, lb.y);
      const w = Math.max(58, lb.text.length * 8.2 + 14);
      const rx = Math.max(2, Math.min(maxCoord - w - 2, c.cx - w / 2));
      const ry = Math.max(2, c.cy - 44 - si * 24);
      const bg = document.createElementNS(ns, 'rect');
      bg.setAttribute('x', rx); bg.setAttribute('y', ry); bg.setAttribute('width', w); bg.setAttribute('height', 22); bg.setAttribute('rx', '6');
      bg.setAttribute('fill', 'rgba(7,13,25,0.95)'); bg.setAttribute('stroke', lb.color); bg.setAttribute('stroke-width', '2');
      els.overlaySvg.appendChild(bg);
      const t = document.createElementNS(ns, 'text');
      t.setAttribute('x', rx + w / 2); t.setAttribute('y', ry + 15); t.setAttribute('text-anchor', 'middle');
      t.setAttribute('fill', lb.color); t.setAttribute('font-size', '12'); t.setAttribute('font-weight', '800'); t.setAttribute('font-family', 'system-ui, sans-serif');
      t.textContent = lb.text;
      els.overlaySvg.appendChild(t);
    }
  }

  function renderCards() {
    const total = state.hand.length;
    const left = state.hand.filter(c => !c.used).length;
    els.cardsRemaining.textContent = `${left} / ${total} READY`;
    els.cardsRow.style.setProperty('--hand-count', String(Math.min(5, Math.max(3, total))));
    els.cardsRow.classList.toggle('compact-hand', total >= 4);
    els.cardsRow.innerHTML = '';

    const mine = isMyTurn();
    state.hand.forEach((cardObj, idx) => {
      const def = CARD_DEFS[cardObj.id];
      if (!def) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'action-card';
      if (selectedCardIndex === idx) btn.classList.add('selected');
      if (cardObj.used) btn.classList.add('used');
      if (shouldAnimateDeal) { btn.classList.add('deal-in'); btn.style.animationDelay = `${idx * 55}ms`; }
      btn.dataset.cat = def.cat;
      btn.disabled = !mine || cardObj.used;
      btn.innerHTML = `
        <div class="card-top">
          <div class="card-icon-wrap">${def.icon}</div>
          <div class="card-title-group">
            <div class="card-name">${def.name}</div>
            <div class="card-range">${def.rangeLabel}</div>
          </div>
          <span class="card-hotkey">${idx + 1}</span>
        </div>
        <div class="card-desc">${def.desc}</div>
        ${cardObj.used ? '<span class="card-used-stamp">USED</span>' : ''}
      `;
      btn.addEventListener('click', () => selectCard(idx));
      btn.addEventListener('mouseenter', () => { if (!cardObj.used) renderInspectorForCard(def); });
      els.cardsRow.appendChild(btn);
    });
  }

  function selectCard(idx) {
    if (!isMyTurn()) return;
    AudioFX.unlock();
    const cardObj = state.hand[idx];
    if (!cardObj || cardObj.used) return;
    const actor = getActiveUnit();
    if (!actor) return;

    const selfCastIds = ['shield', 'repulse', 'fortify', 'repair', 'reflect', 'aegis_all'];
    if (selectedCardIndex === idx) {
      if (selfCastIds.includes(cardObj.id)) {
        if (net.active && !net.isHost) {
          sendToHost({ type: 'ACTION', action: 'card', index: idx, tx: actor.x, ty: actor.y });
          selectedCardIndex = null;
          return;
        }
        fxQueue = [];
        if (executeCardPlay(idx, actor.x, actor.y)) {
          render(); checkOutcome();
          if (net.active && net.isHost) broadcastSync();
          else updateTurnHint();
        }
        return;
      }
      selectedCardIndex = null;
      AudioFX.cardCancel();
      updateTurnHint('Selection cancelled. ');
      render();
      return;
    }

    selectedCardIndex = idx;
    hoverTile = null;
    AudioFX.cardSelect();
    const targets = getValidTargets(cardObj.id);
    const def = CARD_DEFS[cardObj.id];
    renderInspectorForCard(def);
    if (selfCastIds.includes(cardObj.id)) setHint(`Tap ${actor.name} (or press ${def.name} again) to activate!`);
    else if (targets.length === 0) setHint(`No valid targets for ${def.name} from ${actor.name}. Switch mech (Tab) or step!`);
    else setHint(isTouchDevice() ? `${def.name} armed — tap a tile to preview, tap again to fire!` : `${def.name} armed from ${actor.name} — hover a highlighted tile to preview!`);
    render();
  }

  function renderInspectorForCard(def) {
    const validCount = getValidTargets(def.id).length;
    const isSelf = ['shield', 'repulse', 'fortify', 'repair', 'reflect', 'aegis_all'].includes(def.id);
    els.inspectorContent.innerHTML = `
      <div class="insp-title"><span>${def.name}</span><span class="insp-tag player-tag">${def.rangeLabel}</span></div>
      <div>${def.desc}</div>
      <div class="insp-stats"><span>Targets: <strong>${validCount}</strong></span>${isSelf ? '<span><strong>Tip:</strong> Press twice to cast</span>' : ''}</div>
    `;
  }

  function renderInspectorForTile(x, y) {
    const col = String.fromCharCode(65 + x);
    const row = y + 1;
    const u = getUnitAt(x, y);
    if (u) {
      const isAiEnemy = !isPvP() && u.team === 'red';
      if (isAiEnemy) {
        const def = ENEMY_TYPES[u.type];
        els.inspectorContent.innerHTML = `
          <div class="insp-title"><span>${def.name}</span><span class="insp-tag">#${u.order} · ${def.intentLabel}</span></div>
          <div class="insp-stats"><span>HP: <strong>${u.hp}/${u.maxHp}</strong></span><span>Attack: <strong>${u.intent ? u.intent.dmg : def.dmg} DMG</strong></span><span>Pos: <strong>${col}${row}</strong></span></div>
          <div class="muted">${def.desc}</div>
        `;
      } else {
        els.inspectorContent.innerHTML = `
          <div class="insp-title"><span>${u.name}</span><span class="insp-tag ${u.team === 'red' ? '' : 'player-tag'}">${u.team.toUpperCase()} · ${col}${row}</span></div>
          <div class="insp-stats"><span>HP: <strong>${u.hp}/${u.maxHp}</strong></span><span>Shield: <strong>${u.shield}</strong></span>${u.counter > 0 ? `<span>Counter: <strong>⚡${u.counter}</strong></span>` : ''}<span>Step: <strong>${u.freeStepUsed ? 'Used' : 'Ready'}</strong></span></div>
          <div class="muted">${u.team === getActiveTeam() ? 'Click this mech (or press Tab) to command it with cards & steps.' : 'Opposing team mech. Push it into hazards or off-angle!'}</div>
        `;
      }
      return;
    }
    const terr = state.grid[y][x];
    if (terr === 'P') els.inspectorContent.innerHTML = `<div class="insp-title"><span>Rift Pit</span><span class="insp-tag terrain-tag">${col}${row}</span></div><div class="muted">Bottomless chasm. Pushing or pulling any mech inside eliminates it instantly!</div>`;
    else if (terr === 'R') els.inspectorContent.innerHTML = `<div class="insp-title"><span>Basalt Pillar</span><span class="insp-tag terrain-tag">${col}${row}</span></div><div class="muted">Blocks lasers and movement. Slamming a unit into it deals <strong>+1 bonus DMG</strong>.</div>`;
    else if (terr === 'M') els.inspectorContent.innerHTML = `<div class="insp-title"><span>Blast Mine</span><span class="insp-tag terrain-tag">${col}${row}</span></div><div class="muted">Detonates for <strong>2 DMG</strong> when any unit moves or is pushed onto it.</div>`;
    else if (terr === 'S') {
      const used = isRelayUsed(x, y);
      els.inspectorContent.innerHTML = `<div class="insp-title"><span>Shield Relay</span><span class="insp-tag player-tag">${used ? 'DEPLETED' : 'READY · ' + col + row}</span></div><div class="muted">${used ? 'Already claimed this turn. Recharges next turn.' : 'Stepping, dashing, or landing here grants <strong>+1 SHIELD</strong> (once per turn).'}</div>`;
    } else {
      els.inspectorContent.innerHTML = `<div class="insp-title"><span>Open Floor</span><span class="insp-tag terrain-tag">${col}${row}</span></div><div class="muted">Standard tactical ground.</div>`;
    }
  }

  // ===== Online WebRTC (PeerJS) Multiplayer =====
  function generateRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = '';
    for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  function getCallsign() {
    const raw = (els.onlineNameInput.value || '').trim();
    if (raw) {
      try { localStorage.setItem(STORAGE_CALLSIGN, raw); } catch {}
      return raw;
    }
    return currentUserEmail ? currentUserEmail.split('@')[0].slice(0, 14) : (net.isHost ? 'Host' : 'Player');
  }

  function sendToHost(msg) {
    if (net.hostConn && net.hostConn.open) net.hostConn.send(msg);
  }

  function broadcastAll(msg) {
    net.conns.forEach(conn => { if (conn && conn.open) conn.send(msg); });
  }

  function broadcastLobby() {
    const msg = {
      type: 'LOBBY',
      blueSize: net.blueSize,
      redSize: net.redSize,
      teamSize: net.blueSize,
      gridSize: getPvpGridSize(net.blueSize, net.redSize),
      players: net.players,
    };
    broadcastAll(msg);
    renderLobby();
  }

  function broadcastSync() {
    const events = fxQueue;
    fxQueue = [];
    broadcastAll({ type: 'SYNC', state, fxEvents: events });
  }

  function renderLobby() {
    const matchup = getMatchupLabel(net.blueSize, net.redSize);
    const g = getPvpGridSize(net.blueSize, net.redSize);
    const asym = net.blueSize !== net.redSize;
    els.lobbyModeLabel.textContent = `${matchup} · ${g}×${g} ARENA${asym ? ' · ASYMMETRIC' : ''}`;
    els.lobbyRoomCode.textContent = net.roomCode || '------';
    els.lobbyBlueHead.textContent = `BLUE TEAM (${net.blueSize} ${net.blueSize === 1 ? 'MECH' : 'MECHS'})`;
    els.lobbyRedHead.textContent = `RED TEAM (${net.redSize} ${net.redSize === 1 ? 'MECH' : 'MECHS'})`;
    els.btnSwapSides.classList.toggle('hidden', !(net.isHost && asym));

    const blues = net.players.filter(p => p.team === 'blue');
    const reds = net.players.filter(p => p.team === 'red');
    els.lobbyBlueList.innerHTML = blues.length
      ? blues.map(p => `<div class="lobby-player"><span>${escapeHtml(p.name)}</span><small>${p.isHost ? 'HOST' : 'ALLY'}</small></div>`).join('')
      : `<div class="muted" style="font-size:11px">No players yet</div>`;
    els.lobbyRedList.innerHTML = reds.length
      ? reds.map(p => `<div class="lobby-player"><span>${escapeHtml(p.name)}</span><small>${p.isHost ? 'HOST' : 'RIVAL'}</small></div>`).join('')
      : `<div class="muted" style="font-size:11px">Share code or link!</div>`;

    const ready = blues.length > 0 && reds.length > 0;
    if (net.isHost) {
      els.btnLobbyStart.disabled = !ready;
      els.btnLobbyStart.textContent = ready ? `START ${matchup} MATCH` : 'WAITING FOR OPPONENT...';
    } else {
      els.btnLobbyStart.disabled = true;
      els.btnLobbyStart.textContent = ready ? 'WAITING FOR HOST TO START...' : 'NEED 1 PLAYER PER TEAM';
    }
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function setLobbyStatus(msg, isWarn = false) {
    els.lobbyStatus.textContent = msg;
    els.lobbyStatus.classList.toggle('warn', isWarn);
  }

  function cleanupPeer() {
    if (net.hostConn) { try { net.hostConn.close(); } catch {} net.hostConn = null; }
    net.conns.forEach(c => { try { c.close(); } catch {} });
    net.conns.clear();
    if (net.peer) { try { net.peer.destroy(); } catch {} net.peer = null; }
    net.active = false;
    net.isHost = false;
    net.players = [];
  }

  function leaveOnlineRoom() {
    cleanupPeer();
    els.lobbyModal.classList.add('hidden');
    els.endOverlay.classList.add('hidden');
    els.startScreen.classList.remove('hidden');
    els.startScreen.classList.remove('modal-obscured');
    loadLevel(selectedStartSector, true);
  }

  function createOnlineRoom() {
    if (typeof Peer === 'undefined') {
      showToast('PeerJS failed to load — check your internet connection.', 'warn');
      return;
    }
    AudioFX.unlock();
    AudioFX.click();
    cleanupPeer();
    const code = generateRoomCode();
    const name = getCallsign();
    net.active = true;
    net.isHost = true;
    net.roomCode = code;
    net.blueSize = onlineBlueSize;
    net.redSize = onlineRedSize;
    net.myTeam = 'blue';

    els.startScreen.classList.add('modal-obscured');
    els.lobbyModal.classList.remove('hidden');
    setLobbyStatus('Creating room on free PeerJS network...');
    renderLobby();

    const peer = new Peer(PEER_PREFIX + code);
    net.peer = peer;

    peer.on('open', (id) => {
      net.myId = id;
      net.players = [{ id, name, team: 'blue', isHost: true }];
      setLobbyStatus('Room ready! Share the code or invite link with your friend.');
      broadcastLobby();
    });

    peer.on('connection', (conn) => {
      net.conns.set(conn.peer, conn);
      conn.on('data', (msg) => handleHostReceive(conn, msg));
      conn.on('close', () => {
        net.conns.delete(conn.peer);
        net.players = net.players.filter(p => p.id !== conn.peer);
        if (els.lobbyModal.classList.contains('hidden')) {
          showToast('A player disconnected from the room.', 'warn');
        } else {
          broadcastLobby();
        }
      });
    });

    peer.on('error', (err) => {
      setLobbyStatus(`Connection error: ${err.type || err.message}`, true);
      showToast('Could not create room (PeerJS error). Try again.', 'warn');
    });
  }

  function joinOnlineRoom(rawCode) {
    if (typeof Peer === 'undefined') {
      showToast('PeerJS failed to load — check your internet connection.', 'warn');
      return;
    }
    const code = String(rawCode || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length !== 6) {
      showToast('Enter a valid 6-character room code.', 'warn');
      return;
    }
    AudioFX.unlock();
    AudioFX.click();
    cleanupPeer();
    const name = getCallsign();
    net.active = true;
    net.isHost = false;
    net.roomCode = code;
    net.myTeam = 'red';

    els.startScreen.classList.add('modal-obscured');
    els.lobbyModal.classList.remove('hidden');
    setLobbyStatus(`Connecting to room ${code}...`);
    renderLobby();

    const peer = new Peer();
    net.peer = peer;

    peer.on('open', (id) => {
      net.myId = id;
      const conn = peer.connect(PEER_PREFIX + code, { reliable: true });
      net.hostConn = conn;
      conn.on('open', () => {
        setLobbyStatus(`Connected to room ${code}!`);
        conn.send({ type: 'HELLO', name });
      });
      conn.on('data', (msg) => handleGuestReceive(msg));
      conn.on('close', () => {
        showToast('Disconnected from host.', 'warn');
        leaveOnlineRoom();
      });
      conn.on('error', () => {
        setLobbyStatus('Could not reach host. Check the room code.', true);
      });
    });

    peer.on('error', (err) => {
      setLobbyStatus(`Room error: ${err.type === 'peer-unavailable' ? 'Room not found!' : (err.type || err.message)}`, true);
    });
  }

  function handleHostReceive(conn, msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'HELLO') {
      const exists = net.players.find(p => p.id === conn.peer);
      if (!exists) {
        const reds = net.players.filter(p => p.team === 'red').length;
        const blues = net.players.filter(p => p.team === 'blue').length;
        const assignedTeam = reds <= blues ? 'red' : 'blue';
        net.players.push({ id: conn.peer, name: String(msg.name || 'Friend').slice(0, 16), team: assignedTeam, isHost: false });
        AudioFX.playerTurn();
        showToast(`${String(msg.name || 'Friend').slice(0, 16)} joined ${assignedTeam.toUpperCase()}!`, 'ok');
      }
      broadcastLobby();
    } else if (msg.type === 'SWITCH_TEAM') {
      const p = net.players.find(x => x.id === conn.peer);
      if (p && (msg.team === 'blue' || msg.team === 'red')) {
        p.team = msg.team;
        broadcastLobby();
      }
    } else if (msg.type === 'PING') {
      const p = net.players.find(x => x.id === conn.peer);
      const label = `${p ? p.name : 'Friend'}: ${String(msg.text || '').slice(0, 12)}`;
      showToast(label, 'ok');
      broadcastAll({ type: 'PING_SHOW', text: label });
    } else if (msg.type === 'ACTION' && state && state.mode === 'pvp') {
      const p = net.players.find(x => x.id === conn.peer);
      if (!p || p.team !== state.phase) return; // Reject out-of-turn actions
      fxQueue = [];
      if (msg.action === 'select_unit') {
        const u = getUnitById(msg.unitId);
        if (u && u.team === p.team) { state.activeUnitId = u.id; emitFx({ t: 'sfx', name: 'click' }); render(); broadcastSync(); }
      } else if (msg.action === 'step') {
        if (executeFreeStep(msg.tx, msg.ty)) { render(); checkOutcome(); broadcastSync(); }
      } else if (msg.action === 'card') {
        if (executeCardPlay(msg.index, msg.tx, msg.ty)) { render(); checkOutcome(); broadcastSync(); }
      } else if (msg.action === 'undo') {
        if (performUndoInternal()) { render(); broadcastSync(); }
      } else if (msg.action === 'end_turn') {
        // Trigger turn swap directly as host for the guest's team
        const nextTeam = state.phase === 'blue' ? 'red' : 'blue';
        emitFx({ t: 'sfx', name: 'endTurn' });
        undoStack = [];
        selectedCardIndex = null;
        hoverTile = null;
        state.phase = nextTeam;
        if (nextTeam === 'blue') state.turn += 1;
        state.usedRelays = [];
        getUnitsByTeam(nextTeam).forEach(u => { u.shield = 0; u.counter = 0; u.freeStepUsed = false; });
        const nl = getUnitsByTeam(nextTeam);
        state.activeUnitId = nl.length ? nl[0].id : null;
        state.hand = dealHand(state, nextTeam);
        emitFx({ t: 'sfx', name: 'playerTurn' });
        emitFx({ t: 'banner', text: `${nextTeam.toUpperCase()} TURN · T${state.turn}`, kind: nextTeam === 'blue' ? 'turn' : 'enemy', duration: 850 });
        shouldAnimateDeal = true; render(); shouldAnimateDeal = false;
        broadcastSync();
        updateTurnHint();
      }
    }
  }

  function handleGuestReceive(msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'LOBBY') {
      if (msg.blueSize && msg.redSize) {
        net.blueSize = msg.blueSize;
        net.redSize = msg.redSize;
      } else {
        const legacy = Number(msg.teamSize) || 1;
        net.blueSize = legacy;
        net.redSize = legacy;
      }
      net.players = msg.players || [];
      const me = net.players.find(p => p.id === net.myId);
      if (me) net.myTeam = me.team;
      renderLobby();
    } else if (msg.type === 'START' || msg.type === 'SYNC') {
      const prevPhase = state ? state.phase : null;
      state = msg.state;
      if (Array.isArray(msg.fxEvents)) msg.fxEvents.forEach(playFxEvent);
      els.lobbyModal.classList.add('hidden');
      els.startScreen.classList.add('hidden');
      els.startScreen.classList.remove('modal-obscured');
      els.endOverlay.classList.add('hidden');
      if (msg.type === 'START' || prevPhase !== state.phase) shouldAnimateDeal = true;
      render();
      shouldAnimateDeal = false;
      resizeFxCanvas();
      if (state.phase === 'won' || state.phase === 'draw') {
        const blues = getUnitsByTeam('blue').length;
        const reds = getUnitsByTeam('red').length;
        showPvpEnd(blues === 0 && reds === 0 ? 'draw' : (reds === 0 ? 'blue' : 'red'));
      } else {
        updateTurnHint();
      }
    } else if (msg.type === 'PING_SHOW') {
      showToast(String(msg.text || ''), 'ok');
    }
  }

  function startOnlineMatchAsHost() {
    if (!net.isHost) return;
    const matchup = getMatchupLabel(net.blueSize, net.redSize);
    state = createPvPState(net.blueSize, net.redSize);
    fxQueue = [];
    els.lobbyModal.classList.add('hidden');
    els.startScreen.classList.add('hidden');
    els.startScreen.classList.remove('modal-obscured');
    els.endOverlay.classList.add('hidden');
    AudioFX.playerTurn();
    shouldAnimateDeal = true;
    render();
    shouldAnimateDeal = false;
    resizeFxCanvas();
    showPhaseBanner(`BLUE TURN · ${matchup}`, 'turn', 950);
    updateTurnHint();
    broadcastAll({ type: 'START', state, fxEvents: [{ t: 'banner', text: `BLUE TURN · ${matchup}`, kind: 'turn', duration: 950 }] });
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(`${label} copied!`, 'ok')).catch(() => showToast(text, 'ok'));
    } else {
      showToast(`${label}: ${text}`, 'ok');
    }
  }

  // ===== Account / Save / Load (Solo) =====
  function normalizeEmail(raw) { return String(raw || '').trim().toLowerCase(); }
  function isValidEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
  function loadEmailIndex() { try { const l = JSON.parse(localStorage.getItem(STORAGE_EMAIL_INDEX) || '[]'); return Array.isArray(l) ? l : []; } catch { return []; } }
  function saveEmailIndex(list) { try { localStorage.setItem(STORAGE_EMAIL_INDEX, JSON.stringify(list.slice(0, 8))); } catch {} }
  function defaultProfile(email) { return { email, stats: { highestSector: 1, wins: 0, bestRank: null, totalPitKOs: 0 }, save: null }; }
  function getProfile(email) {
    if (!email) return null;
    try {
      const raw = localStorage.getItem(STORAGE_PROFILE_PREFIX + email);
      if (!raw) return defaultProfile(email);
      const p = JSON.parse(raw);
      return { email, stats: { highestSector: 1, wins: 0, bestRank: null, totalPitKOs: 0, ...(p.stats || {}) }, save: p.save || null };
    } catch { return defaultProfile(email); }
  }
  function writeProfile(profile) {
    if (!profile || !profile.email) return false;
    try {
      localStorage.setItem(STORAGE_PROFILE_PREFIX + profile.email, JSON.stringify(profile));
      const idx = loadEmailIndex().filter(e => e !== profile.email);
      idx.unshift(profile.email);
      saveEmailIndex(idx);
      return true;
    } catch { return false; }
  }
  function formatSaveTime(ts) {
    if (!ts) return '';
    try { return new Date(ts).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }); } catch { return ''; }
  }
  function shortEmail(email) {
    if (!email) return 'SIGN IN';
    const [name] = email.split('@');
    return name.length > 12 ? name.slice(0, 11) + '…' : name;
  }

  function updateAccountUI() {
    const profile = currentUserEmail ? getProfile(currentUserEmail) : null;
    const hasSave = Boolean(profile && profile.save);
    els.authBtnLabel.textContent = currentUserEmail ? shortEmail(currentUserEmail) : 'SIGN IN';
    els.btnAuth.classList.toggle('signed-in', Boolean(currentUserEmail));
    els.loadSaveDot.classList.toggle('hidden', !hasSave);
    if (currentUserEmail && profile) {
      const sn = hasSave ? `Saved: S${profile.save.state.levelIndex + 1}, T${profile.save.state.turn}` : `Best: S${profile.stats.highestSector}/5`;
      els.startAuthStatus.innerHTML = `Signed in as <strong>${escapeHtml(currentUserEmail)}</strong> · ${sn}`;
      els.btnStartSignin.textContent = 'Account';
      els.btnContinueSave.classList.toggle('hidden', !hasSave);
    } else {
      els.startAuthStatus.textContent = 'Playing as Guest — sign in with email to save runs.';
      els.btnStartSignin.textContent = 'Sign in with Email';
      els.btnContinueSave.classList.add('hidden');
    }
    renderSectorPicker();
    renderDifficultyButtons();
  }

  function renderAuthModal() {
    if (currentUserEmail) {
      const profile = getProfile(currentUserEmail);
      const hasSave = Boolean(profile && profile.save);
      els.authModalTitle.textContent = 'Pilot Profile';
      els.authSigninView.classList.add('hidden');
      els.authProfileView.classList.remove('hidden');
      els.profileAvatar.textContent = currentUserEmail[0].toUpperCase();
      els.profileEmail.textContent = currentUserEmail;
      els.profileSaveInfo.textContent = hasSave
        ? `Saved: Sector ${profile.save.state.levelIndex + 1} · Turn ${profile.save.state.turn} · ${formatSaveTime(profile.save.savedAt)}`
        : 'No saved run yet — press SAVE during a solo mission.';
      els.profileStats.innerHTML = `
        <div class="result-stat"><div class="result-stat-label">HIGHEST SECTOR</div><div class="result-stat-value">${profile.stats.highestSector} / ${LEVELS.length}</div></div>
        <div class="result-stat"><div class="result-stat-label">CAMPAIGN WINS</div><div class="result-stat-value" style="color:#4ade80">${profile.stats.wins}</div></div>
        <div class="result-stat"><div class="result-stat-label">BEST RANK</div><div class="result-stat-value" style="color:#fde047">${profile.stats.bestRank || '—'}</div></div>
        <div class="result-stat"><div class="result-stat-label">TOTAL PIT KOs</div><div class="result-stat-value" style="color:#fb7185">${profile.stats.totalPitKOs}</div></div>
      `;
      els.btnModalLoad.disabled = !hasSave;
      els.btnDeleteSave.classList.toggle('hidden', !hasSave);
    } else {
      els.authModalTitle.textContent = 'Sign In with Email';
      els.authProfileView.classList.add('hidden');
      els.authSigninView.classList.remove('hidden');
      els.authPromptText.textContent = pendingAuthAction === 'save' ? 'Enter your email to save your solo run.' : pendingAuthAction === 'load' ? 'Enter your email to load your saved run.' : 'Sign in with your email to save runs and track career stats.';
      els.authEmailInput.value = '';
      const emails = loadEmailIndex();
      els.recentAccounts.classList.toggle('hidden', emails.length === 0);
      els.recentAccountsList.innerHTML = '';
      emails.forEach(em => {
        const prof = getProfile(em);
        const chip = document.createElement('button');
        chip.type = 'button'; chip.className = 'recent-chip';
        chip.innerHTML = `<span>${escapeHtml(em)}</span><small>${prof && prof.save ? `S${prof.save.state.levelIndex + 1} · T${prof.save.state.turn}` : `Best S${prof ? prof.stats.highestSector : 1}`}</small>`;
        chip.addEventListener('click', () => signInWithEmail(em));
        els.recentAccountsList.appendChild(chip);
      });
      setTimeout(() => els.authEmailInput.focus(), 40);
    }
  }

  function openAuthModal(action = null) { pendingAuthAction = action; AudioFX.click(); renderAuthModal(); els.startScreen.classList.add('modal-obscured'); els.authModal.classList.remove('hidden'); }
  function closeAuthModal() { pendingAuthAction = null; els.authModal.classList.add('hidden'); els.startScreen.classList.remove('modal-obscured'); }
  function signInWithEmail(rawEmail) {
    const email = normalizeEmail(rawEmail);
    if (!isValidEmail(email)) { showToast('Please enter a valid email address.', 'warn'); return; }
    currentUserEmail = email;
    try { localStorage.setItem(STORAGE_CURRENT_EMAIL, email); } catch {}
    writeProfile(getProfile(email));
    const action = pendingAuthAction; pendingAuthAction = null;
    els.authModal.classList.add('hidden'); els.startScreen.classList.remove('modal-obscured');
    AudioFX.playerTurn(); updateAccountUI();
    if (action === 'save') saveCurrentGame();
    else if (action === 'load') loadSavedGame();
    else showToast(`Signed in as ${email}`, 'ok');
  }
  function signOut() { currentUserEmail = null; try { localStorage.removeItem(STORAGE_CURRENT_EMAIL); } catch {} AudioFX.click(); updateAccountUI(); renderAuthModal(); showToast('Signed out.', 'ok'); }
  function recordCareerProgress({ sectorCleared = null, wonCampaign = false, rank = null, pitKOsAdded = 0 } = {}) {
    if (!currentUserEmail) return;
    const p = getProfile(currentUserEmail);
    if (sectorCleared !== null) p.stats.highestSector = Math.max(p.stats.highestSector, Math.min(LEVELS.length, sectorCleared));
    if (wonCampaign) {
      p.stats.wins += 1;
      const ord = { S: 4, A: 3, B: 2, C: 1 };
      if (rank && (!p.stats.bestRank || ord[rank] > ord[p.stats.bestRank])) p.stats.bestRank = rank;
    }
    if (pitKOsAdded > 0) p.stats.totalPitKOs += pitKOsAdded;
    writeProfile(p); updateAccountUI();
  }

  function saveCurrentGame() {
    if (busy || !state || isPvP()) { if (isPvP()) showToast('Saving is only for Solo Campaign.', 'warn'); return; }
    AudioFX.unlock();
    if (!els.startScreen.classList.contains('hidden')) { showToast('Deploy into a sector first.', 'warn'); return; }
    if (!currentUserEmail) { openAuthModal('save'); return; }
    if (state.phase !== 'player') { showToast('Save only during your Player Turn.', 'warn'); return; }
    const p = getProfile(currentUserEmail);
    p.stats.highestSector = Math.max(p.stats.highestSector, state.levelIndex + 1);
    p.save = { savedAt: Date.now(), state: cloneState(state), levelStats: { ...levelStats }, runStats: { ...runStats }, carriedHps: [...carriedHps], sectorStartHps: [...sectorStartHps] };
    if (writeProfile(p)) {
      AudioFX.shield(); updateAccountUI();
      if (!els.authModal.classList.contains('hidden')) renderAuthModal();
      showToast(`Saved Sector ${state.levelIndex + 1} · Turn ${state.turn}`, 'ok');
    } else showToast('Storage unavailable.', 'warn');
  }

  function loadSavedGame() {
    if (busy) return;
    AudioFX.unlock();
    if (!currentUserEmail) { openAuthModal('load'); return; }
    const p = getProfile(currentUserEmail);
    if (!p || !p.save || !p.save.state) { showToast('No saved run found.', 'warn'); return; }
    const saved = p.save;
    const s = cloneState(saved.state);
    if (!s || !Array.isArray(s.grid) || !Array.isArray(s.hand)) { showToast('Save data corrupted.', 'warn'); deleteSavedGame(); return; }
    // Migrate pre-v3.0 single-mech saves cleanly into 2-mech format
    if (!Array.isArray(s.units)) {
      const def = LEVELS[s.levelIndex || 0] || LEVELS[0];
      const units = [];
      if (s.player) units.push({ id: 1, team: 'blue', role: 'ally', name: 'Vanguard', short: 'VANG', sprite: 'player', ...s.player, freeStepUsed: Boolean(s.freeStepUsed) });
      if (Array.isArray(s.enemies)) s.enemies.forEach((e, i) => units.push({ ...e, id: i + 10, team: 'red', role: 'enemy', name: ENEMY_TYPES[e.type].name, sprite: e.type, shield: 0, counter: 0, freeStepUsed: false }));
      s.units = units; s.activeUnitId = 1; s.gridSize = s.grid.length; s.mode = 'solo';
      if (def.player2 && !getUnitAt(def.player2.x, def.player2.y, s)) {
        s.units.push({ id: 2, team: 'blue', role: 'ally', name: 'Striker', short: 'STRK', sprite: 'player2', x: def.player2.x, y: def.player2.y, hp: MAX_HP_STRIKER, maxHp: MAX_HP_STRIKER, shield: 0, counter: 0, freeStepUsed: false });
      }
    }
    s.hand = s.hand.filter(c => c && CARD_DEFS[c.id]);
    if (!Array.isArray(s.usedRelays)) s.usedRelays = [];
    if (s.difficulty !== 'hardcore') s.difficulty = 'standard';
    difficulty = s.difficulty; s.phase = 'player';
    net.active = false;
    state = s;
    levelStats = { turns: 1, pitKOs: 0, collisions: 0, friendlyFire: 0, dmgTaken: 0, ...(saved.levelStats || {}) };
    runStats = { totalTurns: 1, pitKOs: 0, collisions: 0, friendlyFire: 0, dmgTaken: 0, ...(saved.runStats || {}) };
    carriedHps = Array.isArray(saved.carriedHps) ? saved.carriedHps : [MAX_HP_VANGUARD, MAX_HP_STRIKER];
    sectorStartHps = Array.isArray(saved.sectorStartHps) ? saved.sectorStartHps : [...carriedHps];
    nextUnitId = Math.max(1, ...state.units.map(u => (u.id || 0) + 1));
    undoStack = []; selectedCardIndex = null; hoverTile = null; busy = false;
    els.startScreen.classList.add('hidden'); els.startScreen.classList.remove('modal-obscured');
    els.endOverlay.classList.add('hidden'); els.authModal.classList.add('hidden');
    AudioFX.playerTurn(); render(); resizeFxCanvas(); updateTurnHint();
    showToast(`Loaded Sector ${state.levelIndex + 1} · Turn ${state.turn}`, 'ok');
  }

  function deleteSavedGame() {
    if (!currentUserEmail) return;
    const p = getProfile(currentUserEmail); p.save = null; writeProfile(p);
    AudioFX.cardCancel(); updateAccountUI(); renderAuthModal(); showToast('Saved run deleted.', 'warn');
  }

  // Start Screen Pickers & Glossary
  function renderDifficultyButtons() {
    els.btnDiffStandard.classList.toggle('active', difficulty === 'standard');
    els.btnDiffHardcore.classList.toggle('active', difficulty === 'hardcore');
  }

  function renderSectorPicker() {
    const profile = currentUserEmail ? getProfile(currentUserEmail) : null;
    const highest = profile && profile.stats ? profile.stats.highestSector : 1;
    els.startSectorPicker.innerHTML = '';
    LEVELS.forEach((lvl, idx) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      const cleared = idx + 1 < highest || (profile && profile.stats && profile.stats.wins > 0);
      chip.className = 'sector-chip' + (selectedStartSector === idx ? ' active' : '') + (cleared ? ' cleared' : '');
      chip.innerHTML = `<span>S${idx + 1}</span><small>${cleared ? 'CLEAR' : (idx === 4 ? 'BOSS' : lvl.name.split(' ')[0])}</small>`;
      chip.addEventListener('click', () => { AudioFX.click(); selectedStartSector = idx; renderSectorPicker(); });
      els.startSectorPicker.appendChild(chip);
    });
  }

  function setStartMode(mode) {
    const isOnline = mode === 'online';
    els.modeBtnSolo.classList.toggle('active', !isOnline);
    els.modeBtnOnline.classList.toggle('active', isOnline);
    els.soloSetupPane.classList.toggle('hidden', isOnline);
    els.onlineSetupPane.classList.toggle('hidden', !isOnline);
  }

  function buildCardsGlossary() {
    const groups = [
      { key: 'attack', title: 'Attack Cards (10)', cats: ['attack'] },
      { key: 'defense', title: 'Defense & Support Cards (6)', cats: ['defense'] },
      { key: 'move', title: 'Mobility & Utility Cards (5)', cats: ['move', 'trick'] },
    ];
    els.legendCardsPane.innerHTML = groups.map(g => {
      const items = Object.values(CARD_DEFS).filter(c => g.cats.includes(c.cat)).map(c => `
        <div class="glossary-card" data-cat="${c.cat}">
          <div class="glossary-icon">${c.icon}</div>
          <div><div class="glossary-card-head"><strong>${c.name}</strong><span class="glossary-range">${c.rangeLabel}</span></div><div>${c.desc}</div></div>
        </div>
      `).join('');
      return `<div><div class="glossary-section-title ${g.key}">${g.title}</div><div class="glossary-grid">${items}</div></div>`;
    }).join('');
  }

  function setLegendTab(tab) {
    const isCards = tab === 'cards';
    els.tabRules.classList.toggle('active', !isCards);
    els.tabCards.classList.toggle('active', isCards);
    els.tabRules.setAttribute('aria-selected', String(!isCards));
    els.tabCards.setAttribute('aria-selected', String(isCards));
    els.legendRulesPane.classList.toggle('hidden', isCards);
    els.legendCardsPane.classList.toggle('hidden', !isCards);
  }

  function syncMuteIcon(muted) {
    els.iconSoundOn.classList.toggle('hidden', muted);
    els.iconSoundOff.classList.toggle('hidden', !muted);
  }

  // Event Wiring
  els.modeBtnSolo.addEventListener('click', () => { AudioFX.click(); setStartMode('solo'); });
  els.modeBtnOnline.addEventListener('click', () => { AudioFX.click(); setStartMode('online'); });

  els.onlineSizePicker.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      AudioFX.click();
      const parsed = parseMatchup(btn.dataset.matchup || btn.dataset.size);
      onlineBlueSize = parsed.blue;
      onlineRedSize = parsed.red;
      const g = getPvpGridSize(onlineBlueSize, onlineRedSize);
      const label = getMatchupLabel(onlineBlueSize, onlineRedSize);
      els.onlineSizePicker.querySelectorAll('.size-btn').forEach(b => b.classList.toggle('active', b === btn));
      els.onlineGridLabel.textContent = `${label} · ${g}×${g} ARENA${onlineBlueSize !== onlineRedSize ? ' (ASYM)' : ''}`;
    });
  });

  els.btnCreateRoom.addEventListener('click', () => createOnlineRoom());
  els.btnJoinRoom.addEventListener('click', () => joinOnlineRoom(els.joinCodeInput.value));
  els.joinCodeInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') joinOnlineRoom(els.joinCodeInput.value); });

  els.btnLeaveLobby.addEventListener('click', () => { AudioFX.click(); leaveOnlineRoom(); });
  els.btnLobbyBack.addEventListener('click', () => { AudioFX.click(); leaveOnlineRoom(); });
  els.btnCopyCode.addEventListener('click', () => copyText(net.roomCode, 'Room code'));
  els.btnCopyLink.addEventListener('click', () => copyText(`${location.origin}${location.pathname}?room=${net.roomCode}`, 'Invite link'));
  els.btnCopyRoomHud.addEventListener('click', () => copyText(`${location.origin}${location.pathname}?room=${net.roomCode}`, 'Invite link'));
  els.btnSwapSides.addEventListener('click', () => {
    if (!net.isHost || net.blueSize === net.redSize) return;
    AudioFX.click();
    const tmp = net.blueSize;
    net.blueSize = net.redSize;
    net.redSize = tmp;
    broadcastLobby();
  });

  els.btnSwitchBlue.addEventListener('click', () => {
    if (net.isHost) { const me = net.players.find(p => p.isHost); if (me) { me.team = 'blue'; net.myTeam = 'blue'; broadcastLobby(); } }
    else sendToHost({ type: 'SWITCH_TEAM', team: 'blue' });
  });
  els.btnSwitchRed.addEventListener('click', () => {
    if (net.isHost) { const me = net.players.find(p => p.isHost); if (me) { me.team = 'red'; net.myTeam = 'red'; broadcastLobby(); } }
    else sendToHost({ type: 'SWITCH_TEAM', team: 'red' });
  });
  els.btnLobbyStart.addEventListener('click', () => { if (net.isHost) startOnlineMatchAsHost(); });

  els.pingBar.querySelectorAll('.ping-btn[data-ping]').forEach(btn => {
    btn.addEventListener('click', () => {
      const txt = btn.dataset.ping;
      if (net.isHost) {
        const label = `${getCallsign()}: ${txt}`;
        showToast(label, 'ok');
        broadcastAll({ type: 'PING_SHOW', text: label });
      } else {
        sendToHost({ type: 'PING', text: txt });
      }
    });
  });

  els.btnStartGame.addEventListener('click', () => {
    AudioFX.unlock(); AudioFX.click();
    els.startScreen.classList.add('hidden'); els.startScreen.classList.remove('modal-obscured');
    loadLevel(selectedStartSector, true);
    showPhaseBanner(`SECTOR ${selectedStartSector + 1} · ${LEVELS[selectedStartSector].name.toUpperCase()}`, 'turn', 950);
  });

  [els.btnDiffStandard, els.btnDiffHardcore].forEach(btn => {
    btn.addEventListener('click', () => { AudioFX.click(); difficulty = btn.dataset.diff === 'hardcore' ? 'hardcore' : 'standard'; renderDifficultyButtons(); });
  });

  els.btnContinueSave.addEventListener('click', () => loadSavedGame());
  els.btnStartSignin.addEventListener('click', () => openAuthModal(null));
  els.btnAuth.addEventListener('click', () => openAuthModal(null));
  els.btnSave.addEventListener('click', () => saveCurrentGame());
  els.btnLoad.addEventListener('click', () => loadSavedGame());
  els.btnCloseAuth.addEventListener('click', () => { AudioFX.click(); closeAuthModal(); });
  els.authModal.addEventListener('click', (e) => { if (e.target === els.authModal) closeAuthModal(); });
  els.authForm.addEventListener('submit', (e) => { e.preventDefault(); signInWithEmail(els.authEmailInput.value); });
  els.btnModalSave.addEventListener('click', () => saveCurrentGame());
  els.btnModalLoad.addEventListener('click', () => loadSavedGame());
  els.btnDeleteSave.addEventListener('click', () => deleteSavedGame());
  els.btnSignOut.addEventListener('click', () => signOut());

  els.btnUndo.addEventListener('click', () => {
    if (!isMyTurn()) return;
    if (net.active && !net.isHost) { sendToHost({ type: 'ACTION', action: 'undo' }); return; }
    fxQueue = [];
    if (performUndoInternal()) { render(); if (net.active && net.isHost) broadcastSync(); else updateTurnHint('Action undone. '); }
  });
  els.btnEndTurn.addEventListener('click', () => endTurn());
  els.btnRestartLevel.addEventListener('click', () => {
    if (!state || busy || isPvP()) return;
    AudioFX.click(); carriedHps = [MAX_HP_VANGUARD, MAX_HP_STRIKER]; loadLevel(state.levelIndex, false);
  });

  els.btnMute.addEventListener('click', () => {
    const muted = AudioFX.toggleMute();
    try { localStorage.setItem(STORAGE_MUTED, muted ? '1' : '0'); } catch {}
    syncMuteIcon(muted);
  });

  const openLegend = () => { AudioFX.click(); els.startScreen.classList.add('modal-obscured'); els.legendModal.classList.remove('hidden'); };
  const closeLegend = () => { AudioFX.click(); els.legendModal.classList.add('hidden'); if (els.lobbyModal.classList.contains('hidden')) els.startScreen.classList.remove('modal-obscured'); };
  els.tabRules.addEventListener('click', () => { AudioFX.click(); setLegendTab('rules'); });
  els.tabCards.addEventListener('click', () => { AudioFX.click(); setLegendTab('cards'); });
  els.btnLegend.addEventListener('click', openLegend);
  els.btnCloseLegend.addEventListener('click', closeLegend);
  els.btnGotIt.addEventListener('click', closeLegend);
  els.legendModal.addEventListener('click', (e) => { if (e.target === els.legendModal) closeLegend(); });

  els.boardContainer.addEventListener('contextmenu', (e) => {
    if (selectedCardIndex !== null) {
      e.preventDefault(); selectedCardIndex = null; AudioFX.cardCancel(); updateTurnHint('Selection cancelled. '); render();
    }
  });
  els.boardContainer.addEventListener('mouseleave', () => {
    hoverTile = null;
    if (selectedCardIndex !== null) { renderOverlaySvg(); updatePreviewClasses(); }
  });

  window.addEventListener('keydown', (e) => {
    const typing = document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA');
    if (e.key === 'Escape') {
      if (!els.installModal.classList.contains('hidden')) { closeInstallModal(); return; }
      if (!els.authModal.classList.contains('hidden')) { closeAuthModal(); return; }
      if (!els.legendModal.classList.contains('hidden')) { closeLegend(); return; }
      if (selectedCardIndex !== null) { selectedCardIndex = null; AudioFX.cardCancel(); updateTurnHint('Selection cancelled. '); render(); }
      return;
    }
    if (typing || !els.authModal.classList.contains('hidden') || !els.installModal.classList.contains('hidden')) return;
    if (e.key === '?' || (e.key === '/' && e.shiftKey)) {
      e.preventDefault();
      if (els.legendModal.classList.contains('hidden')) openLegend(); else closeLegend();
      return;
    }
    if (!els.legendModal.classList.contains('hidden') || !els.lobbyModal.classList.contains('hidden')) return;
    if ((e.key === 'm' || e.key === 'M') && !e.ctrlKey && !e.metaKey && !e.altKey) { els.btnMute.click(); return; }
    if ((e.key === 's' || e.key === 'S') && (e.ctrlKey || e.metaKey)) { e.preventDefault(); saveCurrentGame(); return; }
    if (!els.startScreen.classList.contains('hidden')) {
      if ((e.key === 'Enter' || e.key === ' ') && !els.soloSetupPane.classList.contains('hidden')) { e.preventDefault(); els.btnStartGame.click(); }
      return;
    }
    if (!isMyTurn()) return;
    if (e.key === 'Tab') { e.preventDefault(); cycleActiveUnit(); }
    else if (e.key >= '1' && e.key <= '5') { const i = Number(e.key) - 1; if (i < state.hand.length) selectCard(i); }
    else if (e.key === 'z' || e.key === 'Z') { if (e.ctrlKey || e.metaKey) e.preventDefault(); els.btnUndo.click(); }
    else if (e.key === 'e' || e.key === 'E' || e.key === ' ') { e.preventDefault(); endTurn(); }
    else if ((e.key === 'r' || e.key === 'R') && !e.ctrlKey && !e.metaKey && !e.altKey && !isPvP()) {
      carriedHps = [MAX_HP_VANGUARD, MAX_HP_STRIKER]; loadLevel(state.levelIndex, false);
    }
  });

  window.addEventListener('resize', resizeFxCanvas);
  window.addEventListener('orientationchange', () => setTimeout(resizeFxCanvas, 180));

  // Init
  try {
    if (localStorage.getItem(STORAGE_MUTED) === '1') { AudioFX.setMuted(true); syncMuteIcon(true); }
    const savedCall = localStorage.getItem(STORAGE_CALLSIGN);
    if (savedCall) els.onlineNameInput.value = savedCall;
  } catch {}
  try {
    const savedEmail = normalizeEmail(localStorage.getItem(STORAGE_CURRENT_EMAIL));
    if (isValidEmail(savedEmail)) currentUserEmail = savedEmail;
  } catch {}

  buildCardsGlossary();
  updateAccountUI();
  loadLevel(0, true);

  // ===== Progressive Web App (Install & Offline Service Worker) =====
  let deferredInstallPrompt = null;

  function isStandaloneApp() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches)
      || window.navigator.standalone === true;
  }

  function isIosDevice() {
    const ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function updateInstallUI() {
    const hide = isStandaloneApp();
    if (els.btnInstallApp) els.btnInstallApp.classList.toggle('hidden', hide);
    if (els.startInstallRow) els.startInstallRow.classList.toggle('hidden', hide);
  }

  function renderInstallSteps() {
    if (!els.installSteps) return;
    if (isIosDevice()) {
      els.installSteps.innerHTML = `
        <div class="install-step"><span class="install-step-num">1</span><div>Open this page in <strong>Safari</strong> and tap the <strong>Share</strong> button (square with an up arrow).</div></div>
        <div class="install-step"><span class="install-step-num">2</span><div>Scroll down and tap <strong>Add to Home Screen</strong>.</div></div>
        <div class="install-step"><span class="install-step-num">3</span><div>Tap <strong>Add</strong> — Rift Tactics launches full-screen like a native app and works offline for Solo!</div></div>
      `;
    } else if (/Android/i.test(navigator.userAgent || '')) {
      els.installSteps.innerHTML = `
        <div class="install-step"><span class="install-step-num">1</span><div>Tap your browser menu (<strong>⋮</strong> in Chrome or Edge).</div></div>
        <div class="install-step"><span class="install-step-num">2</span><div>Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.</div></div>
        <div class="install-step"><span class="install-step-num">3</span><div>Launch from your home screen — full-screen with offline Solo Campaign!</div></div>
      `;
    } else {
      els.installSteps.innerHTML = `
        <div class="install-step"><span class="install-step-num">1</span><div>In <strong>Chrome</strong> or <strong>Edge</strong>, click the <strong>Install</strong> icon inside the address bar (or menu <strong>→ Save and share → Install</strong>).</div></div>
        <div class="install-step"><span class="install-step-num">2</span><div>On <strong>macOS Safari</strong>, choose <strong>File → Add to Dock</strong>.</div></div>
        <div class="install-step"><span class="install-step-num">3</span><div>Rift Tactics runs in its own standalone window with offline Solo play.</div></div>
      `;
    }
  }

  function openInstallModal() {
    AudioFX.click();
    renderInstallSteps();
    els.startScreen.classList.add('modal-obscured');
    els.installModal.classList.remove('hidden');
  }

  function closeInstallModal() {
    AudioFX.click();
    els.installModal.classList.add('hidden');
    if (els.lobbyModal.classList.contains('hidden') && els.authModal.classList.contains('hidden') && els.legendModal.classList.contains('hidden')) {
      els.startScreen.classList.remove('modal-obscured');
    }
  }

  async function triggerInstallApp() {
    if (deferredInstallPrompt) {
      AudioFX.click();
      deferredInstallPrompt.prompt();
      try {
        const choice = await deferredInstallPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          showToast('Installing Rift Tactics…', 'ok');
        }
      } catch {}
      deferredInstallPrompt = null;
      return;
    }
    openInstallModal();
  }

  if (els.btnInstallApp) els.btnInstallApp.addEventListener('click', triggerInstallApp);
  if (els.btnStartInstall) els.btnStartInstall.addEventListener('click', triggerInstallApp);
  if (els.btnCloseInstall) els.btnCloseInstall.addEventListener('click', closeInstallModal);
  if (els.btnInstallGotIt) els.btnInstallGotIt.addEventListener('click', closeInstallModal);
  if (els.installModal) els.installModal.addEventListener('click', (e) => { if (e.target === els.installModal) closeInstallModal(); });

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    updateInstallUI();
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    updateInstallUI();
    closeInstallModal();
    showToast('Rift Tactics installed as an app!', 'ok');
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  updateInstallUI();

  // Auto-open Online Join panel if ?room=CODE or ?mode=online is in the URL
  const params = new URLSearchParams(location.search);
  const roomParam = params.get('room');
  const modeParam = params.get('mode');
  if (roomParam) {
    setStartMode('online');
    els.joinCodeInput.value = roomParam.toUpperCase().slice(0, 6);
    showToast(`Room ${els.joinCodeInput.value} ready — enter callsign & click JOIN!`, 'ok');
  } else if (modeParam === 'online') {
    setStartMode('online');
  } else if (modeParam === 'solo') {
    setStartMode('solo');
  }
})();
