/* Data definitions: Cards, Enemy Archetypes, SVG Art, and 5 Escalating Levels */

const BOARD_SIZE = 6;

const CARD_DEFS = {
  shove: {
    id: 'shove',
    name: 'SHOVE',
    cat: 'attack',
    rangeLabel: 'RANGE 1',
    desc: 'Deal <strong>1 DMG</strong> & push an adjacent enemy <strong>1 tile</strong> away.',
    shortDesc: 'Adjacent 1 DMG + Push 1',
    icon: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 7v10" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/></svg>`,
  },
  rail: {
    id: 'rail',
    name: 'RAIL PUSH',
    cat: 'attack',
    rangeLabel: 'LINE 1–4',
    desc: 'Fire a kinetic beam down a row/col: <strong>1 DMG</strong> & <strong>push 1</strong>.',
    shortDesc: 'Line shot 1 DMG + Push 1',
    icon: `<svg viewBox="0 0 24 24" fill="none"><path d="M2 12h19M17 7l5 5-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="12" r="2.2" fill="currentColor"/></svg>`,
  },
  pull: {
    id: 'pull',
    name: 'GRAPPLE',
    cat: 'attack',
    rangeLabel: 'LINE 2–5',
    desc: 'Pull a visible enemy up to <strong>2 tiles</strong> toward you. Slams on impact!',
    shortDesc: 'Pull enemy 2 tiles closer',
    icon: `<svg viewBox="0 0 24 24" fill="none"><path d="M20 12H6M11 6l-6 6 6 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="19" cy="12" r="2.2" stroke="currentColor" stroke-width="2"/></svg>`,
  },
  repulse: {
    id: 'repulse',
    name: 'SHOCKWAVE',
    cat: 'attack',
    rangeLabel: 'SELF · AOE',
    desc: 'Deal <strong>1 DMG</strong> & push <strong>all adjacent</strong> enemies 1 tile away.',
    shortDesc: 'Push all adjacent foes',
    icon: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  },
  snipe: {
    id: 'snipe',
    name: 'ARC BOLT',
    cat: 'attack',
    rangeLabel: 'PIERCE 1–5',
    desc: 'Fire a piercing beam down a row/col: <strong>2 DMG</strong> to <strong>all enemies</strong> in line.',
    shortDesc: 'Piercing line beam (2 DMG)',
    icon: `<svg viewBox="0 0 24 24" fill="none"><path d="M13 2L4.5 13H11l-1 9 9.5-11H13l0-9z" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.2" stroke-linejoin="round"/></svg>`,
  },
  quake: {
    id: 'quake',
    name: 'TREMOR',
    cat: 'attack',
    rangeLabel: 'RANGE 3 · AOE',
    desc: 'Hit a tile for <strong>1 DMG</strong> & <strong>push adjacent foes</strong> away from the blast.',
    shortDesc: '1 DMG + radial push 1',
    icon: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3.2" fill="currentColor"/><circle cx="12" cy="12" r="7.5" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 3"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  },
  lance: {
    id: 'lance',
    name: 'RAM CHARGE',
    cat: 'attack',
    rangeLabel: 'LINE 1–3',
    desc: 'Dash straight into a foe: <strong>2 DMG</strong> & <strong>push 1 tile</strong> away.',
    shortDesc: 'Charge in: 2 DMG + Push 1',
    icon: `<svg viewBox="0 0 24 24" fill="none"><path d="M3 12h14M13 5l8 7-8 7M6 8l-3 4 3 4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  mortar: {
    id: 'mortar',
    name: 'AIRSTRIKE',
    cat: 'attack',
    rangeLabel: 'LOB · ANY',
    desc: 'Call a shell anywhere: <strong>2 DMG</strong> on target & <strong>1 splash DMG</strong> adjacent.',
    shortDesc: 'Lob 2 DMG + 1 splash anywhere',
    icon: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="7" stroke="currentColor" stroke-width="2"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/></svg>`,
  },
  meteor: {
    id: 'meteor',
    name: 'ORBITAL',
    cat: 'attack',
    rangeLabel: 'RANGE 5 · +',
    desc: 'Drop plasma: <strong>2 DMG</strong> center, <strong>1 DMG & push</strong> adjacent.',
    shortDesc: '2 DMG center + radial 1 DMG push',
    icon: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 2l2.4 5.2L20 9l-4.2 3.8L17 18l-5-2.8L7 18l1.2-5.2L4 9l5.6-1.8L12 2z" stroke="currentColor" stroke-width="1.9" fill="currentColor" fill-opacity="0.22" stroke-linejoin="round"/></svg>`,
  },
  volley: {
    id: 'volley',
    name: 'BARRAGE',
    cat: 'attack',
    rangeLabel: 'RANGE 4 · 2x',
    desc: 'Fire twin missiles: <strong>2 DMG</strong> on target & <strong>1 DMG</strong> to nearest other foe.',
    shortDesc: '2 DMG + 1 DMG ricochet foe',
    icon: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 17l7-7M9 5l10 1-1 10" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 18l5-5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" opacity="0.7"/></svg>`,
  },
  dash: {
    id: 'dash',
    name: 'DASH',
    cat: 'move',
    rangeLabel: 'LINE 1–3',
    desc: 'Jet up to <strong>3 tiles</strong> in a straight line across empty floor.',
    shortDesc: 'Move 1–3 tiles straight',
    icon: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 17l7-7M11 10h6v6" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 11l3-3M9 20l3-3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" opacity="0.55"/></svg>`,
  },
  vault: {
    id: 'vault',
    name: 'VAULT',
    cat: 'move',
    rangeLabel: 'JUMP 2',
    desc: 'Leap over pits, rocks, or foes to any empty tile within <strong>2 steps</strong>.',
    shortDesc: 'Jump obstacles within range 2',
    icon: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 17c2-9 11-11 15-3" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/><path d="M15 14l4.5.5-.5-4.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="4" cy="17" r="2" fill="currentColor" opacity="0.5"/></svg>`,
  },
  swap: {
    id: 'swap',
    name: 'SWAP',
    cat: 'trick',
    rangeLabel: 'RANGE 4',
    desc: 'Teleport-swap places with any unit within <strong>4 tiles</strong>.',
    shortDesc: 'Swap positions with a unit',
    icon: `<svg viewBox="0 0 24 24" fill="none"><path d="M7 8h11l-3-3M17 16H6l3 3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  blink: {
    id: 'blink',
    name: 'BLINK',
    cat: 'move',
    rangeLabel: 'TELEPORT 4',
    desc: 'Phase-teleport to <strong>any empty tile</strong> within 4 steps (ignores hazards along the path).',
    shortDesc: 'Teleport to empty tile (4)',
    icon: `<svg viewBox="0 0 24 24" fill="none"><circle cx="6.5" cy="17.5" r="2.5" stroke="currentColor" stroke-width="2" opacity="0.5"/><circle cx="17.5" cy="6.5" r="3" fill="currentColor"/><path d="M9 15l6-6" stroke="currentColor" stroke-width="2" stroke-dasharray="2.5 2.5" stroke-linecap="round"/></svg>`,
  },
  beacon: {
    id: 'beacon',
    name: 'RALLY',
    cat: 'trick',
    rangeLabel: 'ALLY · 5',
    desc: 'Teleport a living <strong>ally</strong> within 5 tiles onto an empty tile next to you.',
    shortDesc: 'Pull ally adjacent to you',
    icon: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3a9 9 0 0 1 9 9M12 21a9 9 0 0 1-9-9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 6.5a5.5 5.5 0 0 1 5.5 5.5M12 17.5A5.5 5.5 0 0 1 6.5 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/></svg>`,
  },
  shield: {
    id: 'shield',
    name: 'AEGIS',
    cat: 'defense',
    rangeLabel: 'SELF',
    desc: 'Gain <strong>+2 SHIELD</strong> until next turn to block enemy fire & mines.',
    shortDesc: '+2 Block until next turn',
    icon: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3L4.5 6.3v5.7c0 4.8 3.2 8.5 7.5 9.8 4.3-1.3 7.5-5 7.5-9.8V6.3L12 3z" stroke="currentColor" stroke-width="2.2" fill="currentColor" fill-opacity="0.18"/><path d="M12 8v8M8.5 12h7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  },
  fortify: {
    id: 'fortify',
    name: 'BASTION',
    cat: 'defense',
    rangeLabel: 'SELF · PUSH',
    desc: 'Gain <strong>+3 SHIELD</strong> & <strong>push all adjacent</strong> enemies 1 tile away.',
    shortDesc: '+3 Block + push adjacent foes',
    icon: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 2.5L4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6l-8-3.5z" stroke="currentColor" stroke-width="2.1" fill="currentColor" fill-opacity="0.2"/><path d="M8.5 12h7M13.5 9.5L16 12l-2.5 2.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  repair: {
    id: 'repair',
    name: 'NANOREPAIR',
    cat: 'defense',
    rangeLabel: 'SELF · HEAL',
    desc: 'Restore <strong>+2 HULL</strong> (up to max) and gain <strong>+1 SHIELD</strong>.',
    shortDesc: 'Heal +2 HP & +1 Block',
    icon: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.15"/><path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  },
  reflect: {
    id: 'reflect',
    name: 'COUNTER',
    cat: 'defense',
    rangeLabel: 'SELF · THORNS',
    desc: 'Gain <strong>+1 SHIELD</strong>. Attackers who hit you take <strong>2 DMG</strong> back!',
    shortDesc: '+1 Block & reflect 2 DMG',
    icon: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3L4.5 6.3v5.7c0 4.8 3.2 8.5 7.5 9.8 4.3-1.3 7.5-5 7.5-9.8V6.3L12 3z" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.15"/><path d="M13 7l-4 5.5h3.5l-1.5 4.5 4-5.5h-3.5L13 7z" fill="currentColor"/></svg>`,
  },
  aegis_all: {
    id: 'aegis_all',
    name: 'DOME FIELD',
    cat: 'defense',
    rangeLabel: 'SQUAD · +2',
    desc: 'Grant <strong>+2 SHIELD</strong> to <strong>all living allies</strong> on your squad until next turn.',
    shortDesc: '+2 Block to entire squad',
    icon: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 17a8 8 0 0 1 16 0" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="currentColor" fill-opacity="0.18"/><path d="M7.5 17a4.5 4.5 0 0 1 9 0" stroke="currentColor" stroke-width="1.8" opacity="0.65"/><path d="M2 17h20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  },
  overcharge: {
    id: 'overcharge',
    name: 'OVERCLOCK',
    cat: 'defense',
    rangeLabel: 'ALLY · BUFF',
    desc: 'Buff any ally (or self): <strong>+1 HP</strong>, <strong>+1 SHIELD</strong>, and <strong>+1 COUNTER</strong>.',
    shortDesc: 'Heal 1, +1 Shield & Counter',
    icon: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.14"/><path d="M13 6.5L8.5 13H12l-1 4.5 4.5-6.5H12l1-4.5z" fill="currentColor"/></svg>`,
  },
};

const ENEMY_TYPES = {
  rammer: {
    id: 'rammer',
    name: 'Rammer',
    hp: 2,
    dmg: 2,
    moveRange: 1,
    intentLabel: 'MELEE',
    desc: 'Charges adjacent tiles and swings for 2 DMG. Push it off-angle to dodge or trigger friendly fire!',
  },
  sniper: {
    id: 'sniper',
    name: 'Sniper',
    hp: 2,
    dmg: 2,
    moveRange: 1,
    intentLabel: 'LASER',
    desc: 'Locks a straight laser beam for 2 DMG. Hits the first rock or unit in its path—block it with another enemy!',
  },
  mortar: {
    id: 'mortar',
    name: 'Mortar',
    hp: 3,
    dmg: 2,
    moveRange: 1,
    intentLabel: 'LOB',
    desc: 'Artillery unit targeting a tile for 2 DMG. Pushing the Mortar shifts its landing zone by the same distance!',
  },
  brute: {
    id: 'brute',
    name: 'Brute',
    hp: 4,
    dmg: 2,
    moveRange: 1,
    intentLabel: 'CLEAVE',
    desc: 'Heavy tank that telegraphs a 3-tile wide sweep for 2 DMG. Dunk it into a pit for an instant takedown!',
  },
  warden: {
    id: 'warden',
    name: 'Rift Warden',
    hp: 6,
    dmg: 2,
    moveRange: 1,
    intentLabel: 'CROSS',
    isBoss: true,
    desc: 'Sector Boss. Alternates Cross Blasts and Twin Beams for 2 DMG. Can be slammed into hazards—or even a pit!',
  },
};

const SVGS = {
  player: `
    <svg viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="55" rx="19" ry="5.5" fill="rgba(0,0,0,0.52)"/>
      <ellipse cx="32" cy="55" rx="13" ry="3.5" fill="rgba(56,189,248,0.28)"/>
      <!-- Heavy armored legs -->
      <path d="M17 40h10v11l-2 3h-6l-2-3V40z" fill="#0c4a6e" stroke="#090c12" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M37 40h10v11l-2 3h-6l-2-3V40z" fill="#0c4a6e" stroke="#090c12" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="19" y="42" width="5" height="6" rx="1" fill="#38bdf8"/>
      <rect x="39" y="42" width="5" height="6" rx="1" fill="#38bdf8"/>
      <!-- Dorsal antenna fin -->
      <path d="M25 14l3-7h8l3 7H25z" fill="#0284c7" stroke="#090c12" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="29" y="9" width="6" height="3" rx="1" fill="#bae6fd"/>
      <!-- Left & right shield pauldrons -->
      <path d="M6 21l7-4v20l-5 2-2-4V21z" fill="#0284c7" stroke="#090c12" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M8 22l4-2v12l-4 1V22z" fill="#7dd3fc" opacity="0.65"/>
      <path d="M58 21l-7-4v20l5 2 2-4V21z" fill="#0369a1" stroke="#090c12" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="52" y="21" width="4" height="12" rx="1" fill="#38bdf8"/>
      <!-- Core chassis -->
      <path d="M14 19l6-5h24l6 5v18l-6 6H20l-6-6V19z" fill="#0284c7" stroke="#090c12" stroke-width="2.6" stroke-linejoin="round"/>
      <!-- Top sunlit armor plane -->
      <path d="M16 20l5-4h22l5 4-4 4H20l-4-4z" fill="#38bdf8"/>
      <path d="M20 35h24l-2 5H22l-2-5z" fill="#075985"/>
      <!-- Visor -->
      <path d="M19 23h26l-2 8H21l-2-8z" fill="#081421" stroke="#090c12" stroke-width="1.8"/>
      <path d="M22 25h20l-1 4H23l-1-4z" fill="#7dd3fc"/>
      <rect x="24" y="25.5" width="7" height="1.6" rx="0.8" fill="#ffffff" opacity="0.85"/>
      <!-- Chest hazard badge -->
      <rect x="27" y="34.5" width="10" height="4" rx="1" fill="#f59e0b" stroke="#090c12" stroke-width="1.2"/>
    </svg>`,

  player2: `
    <svg viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="55" rx="18" ry="5.2" fill="rgba(0,0,0,0.5)"/>
      <ellipse cx="32" cy="55" rx="12" ry="3.2" fill="rgba(45,212,191,0.3)"/>
      <!-- Swept thruster wings -->
      <path d="M4 17l13 7-3 12-10-4 3-7-3-8z" fill="#0f766e" stroke="#090c12" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M60 17l-13 7 3 12 10-4-3-7 3-8z" fill="#115e59" stroke="#090c12" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="8" y1="22" x2="14" y2="25" stroke="#5eead4" stroke-width="1.8" stroke-linecap="round"/>
      <line x1="56" y1="22" x2="50" y2="25" stroke="#2dd4bf" stroke-width="1.8" stroke-linecap="round"/>
      <!-- Sleek articulated legs -->
      <path d="M19 41h8l-1 12h-6l-1-12z" fill="#115e59" stroke="#090c12" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M37 41h8l-1 12h-6l-1-12z" fill="#115e59" stroke="#090c12" stroke-width="2.3" stroke-linejoin="round"/>
      <rect x="20" y="43" width="4" height="5" rx="1" fill="#5eead4"/>
      <rect x="38" y="43" width="4" height="5" rx="1" fill="#5eead4"/>
      <!-- Crest blade -->
      <path d="M32 5l6 10H26l6-10z" fill="#2dd4bf" stroke="#090c12" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Angular interceptor torso -->
      <path d="M16 22l9-9h14l9 9-3 17-7 5H26l-7-5-3-17z" fill="#0d9488" stroke="#090c12" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M18 22l8-7h12l8 7-5 3H23l-5-3z" fill="#5eead4"/>
      <!-- V-visor & dual optics -->
      <path d="M20 24h24l-4 9H24l-4-9z" fill="#042422" stroke="#090c12" stroke-width="1.8"/>
      <path d="M23 26h7l-1.5 4H25l-2-4z" fill="#99f6e4"/>
      <path d="M34 26h7l-2 4h-3.5L34 26z" fill="#99f6e4"/>
      <path d="M28 36h8l-2 4h-4l-2-4z" fill="#fbbf24" stroke="#090c12" stroke-width="1.2"/>
    </svg>`,

  red_mech: `
    <svg viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="55" rx="19" ry="5.5" fill="rgba(0,0,0,0.52)"/>
      <ellipse cx="32" cy="55" rx="13" ry="3.5" fill="rgba(244,63,94,0.32)"/>
      <!-- Legs -->
      <path d="M17 40h10v11l-2 3h-6l-2-3V40z" fill="#881337" stroke="#090c12" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M37 40h10v11l-2 3h-6l-2-3V40z" fill="#881337" stroke="#090c12" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="19" y="42" width="5" height="6" rx="1" fill="#fb7185"/>
      <rect x="39" y="42" width="5" height="6" rx="1" fill="#fb7185"/>
      <!-- Horned crest -->
      <path d="M18 16l4-9 8 7h4l8-7 4 9H18z" fill="#e11d48" stroke="#090c12" stroke-width="2.3" stroke-linejoin="round"/>
      <!-- Shoulder weapon pods -->
      <path d="M6 19l8-2v20l-6 2-2-4V19z" fill="#be123c" stroke="#090c12" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M58 19l-8-2v20l6 2 2-4V19z" fill="#9f1239" stroke="#090c12" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="8" y="21" width="4" height="10" rx="1" fill="#fda4af" opacity="0.7"/>
      <rect x="52" y="21" width="4" height="10" rx="1" fill="#fb7185" opacity="0.7"/>
      <!-- Core torso -->
      <path d="M14 19l6-5h24l6 5v18l-6 6H20l-6-6V19z" fill="#e11d48" stroke="#090c12" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M16 20l5-4h22l5 4-4 4H20l-4-4z" fill="#fb7185"/>
      <path d="M20 35h24l-2 5H22l-2-5z" fill="#881337"/>
      <!-- Visor -->
      <path d="M19 23h26l-2 8H21l-2-8z" fill="#23070f" stroke="#090c12" stroke-width="1.8"/>
      <path d="M22 25.5l10 2 10-2-1.5 3.8H23.5L22 25.5z" fill="#fde047"/>
      <rect x="27" y="34.5" width="10" height="4" rx="1" fill="#f97316" stroke="#090c12" stroke-width="1.2"/>
    </svg>`,

  rammer: `
    <svg viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="54" rx="19" ry="5.5" fill="rgba(0,0,0,0.5)"/>
      <ellipse cx="32" cy="54" rx="13" ry="3.2" fill="rgba(239,68,68,0.28)"/>
      <!-- Scythe legs -->
      <path d="M15 37l-8 11 5 2 8-9M49 37l8 11-5 2-8-9" fill="#9f1239" stroke="#090c12" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M13 27l-8 3 2 5 8-2M51 27l8 3-2 5-8-2" fill="#be123c" stroke="#090c12" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Serrated pincers -->
      <path d="M18 19l-7-11 11 4 4 6-8 1z" fill="#f43f5e" stroke="#090c12" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M46 19l7-11-11 4-4 6 8 1z" fill="#e11d48" stroke="#090c12" stroke-width="2.3" stroke-linejoin="round"/>
      <!-- Carapace -->
      <path d="M14 27c0-9 7.5-15 18-15s18 6 18 15v10c0 7-6 12-18 12s-18-5-18-12V27z" fill="#dc2626" stroke="#090c12" stroke-width="2.6"/>
      <path d="M18 24c3-7 8-10 14-10s11 3 14 10H18z" fill="#fb7185"/>
      <!-- Visor & blazing eyes -->
      <rect x="18" y="26" width="28" height="9" rx="4" fill="#1c080c" stroke="#090c12" stroke-width="1.8"/>
      <circle cx="25.5" cy="30.5" r="3.4" fill="#fde047"/>
      <circle cx="38.5" cy="30.5" r="3.4" fill="#fde047"/>
      <circle cx="25.5" cy="30.5" r="1.4" fill="#fff"/>
      <circle cx="38.5" cy="30.5" r="1.4" fill="#fff"/>
      <!-- Grill jaw -->
      <path d="M23 41h18M27 38v6M32 38v6M37 38v6" stroke="#450a0a" stroke-width="2" stroke-linecap="round"/>
    </svg>`,

  sniper: `
    <svg viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="54" rx="17" ry="5" fill="rgba(0,0,0,0.48)"/>
      <ellipse cx="32" cy="54" rx="11" ry="3" fill="rgba(249,115,22,0.28)"/>
      <!-- Tripod turret legs -->
      <path d="M24 38L13 52h7l7-11M40 38l11 14h-7l-7-11M28 40h8v12h-8V40z" fill="#7c2d12" stroke="#090c12" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Tall rail-head diamond -->
      <path d="M32 6l18 22-18 18-18-18L32 6z" fill="#ea580c" stroke="#090c12" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M32 9l13 16-13 4-13-4L32 9z" fill="#fb923c"/>
      <!-- Side rangefinder fins -->
      <rect x="8" y="25" width="7" height="6" rx="1.5" fill="#475569" stroke="#090c12" stroke-width="2"/>
      <rect x="49" y="25" width="7" height="6" rx="1.5" fill="#475569" stroke="#090c12" stroke-width="2"/>
      <!-- Targeting eye lens -->
      <circle cx="32" cy="27" r="9" fill="#0f172a" stroke="#090c12" stroke-width="2"/>
      <circle cx="32" cy="27" r="6.8" fill="#1e293b" stroke="#fde047" stroke-width="1.6"/>
      <circle cx="32" cy="27" r="3.6" fill="#f43f5e"/>
      <circle cx="30.5" cy="25.5" r="1.4" fill="#fff"/>
      <path d="M32 15v5M32 34v5M19 27h5M40 27h5" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
    </svg>`,

  mortar: `
    <svg viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="55" rx="20" ry="5.5" fill="rgba(0,0,0,0.5)"/>
      <ellipse cx="32" cy="55" rx="14" ry="3.2" fill="rgba(245,158,11,0.24)"/>
      <!-- Heavy artillery barrel -->
      <g transform="rotate(-14 32 25)">
        <rect x="21" y="10" width="21" height="27" rx="4" fill="#d97706" stroke="#090c12" stroke-width="2.6"/>
        <rect x="23" y="12" width="7" height="22" rx="2" fill="#fbbf24" opacity="0.7"/>
        <rect x="21" y="26" width="21" height="4" fill="#1e293b"/>
        <ellipse cx="31.5" cy="10.5" rx="10" ry="4" fill="#0f172a" stroke="#fde047" stroke-width="2"/>
      </g>
      <!-- Armored tracked hull -->
      <path d="M10 35l5-5h34l5 5v10l-5 6H15l-5-6V35z" fill="#92400e" stroke="#090c12" stroke-width="2.6" stroke-linejoin="round"/>
      <rect x="14" y="32" width="36" height="4.5" rx="1" fill="#fbbf24"/>
      <rect x="13" y="39" width="38" height="10" rx="5" fill="#1e293b" stroke="#090c12" stroke-width="2"/>
      <circle cx="20" cy="44" r="3.6" fill="#475569" stroke="#fde047" stroke-width="1.6"/>
      <circle cx="32" cy="44" r="3.6" fill="#475569" stroke="#fde047" stroke-width="1.6"/>
      <circle cx="44" cy="44" r="3.6" fill="#475569" stroke="#fde047" stroke-width="1.6"/>
    </svg>`,

  brute: `
    <svg viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="56" rx="23" ry="6" fill="rgba(0,0,0,0.55)"/>
      <ellipse cx="32" cy="56" rx="16" ry="3.8" fill="rgba(225,29,72,0.34)"/>
      <!-- Heavy boulder fists -->
      <path d="M5 20l8-3 4 21-6 7-6-4V20z" fill="#9f1239" stroke="#090c12" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M59 20l-8-3-4 21 6 7 6-4V20z" fill="#881337" stroke="#090c12" stroke-width="2.6" stroke-linejoin="round"/>
      <rect x="7" y="21" width="5" height="9" rx="1" fill="#fb7185" opacity="0.65"/>
      <rect x="52" y="21" width="5" height="9" rx="1" fill="#f43f5e" opacity="0.65"/>
      <!-- Massive chassis -->
      <path d="M15 15l8-6h18l8 6v28l-8 10H23l-8-10V15z" fill="#be123c" stroke="#090c12" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M18 16l6-4h16l6 4-5 5H23l-5-5z" fill="#f43f5e"/>
      <!-- Slit visor -->
      <rect x="20" y="22" width="24" height="9" rx="2.5" fill="#18070d" stroke="#090c12" stroke-width="2"/>
      <path d="M23 26.5h18" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
      <path d="M26 26.5h12" stroke="#fef9c3" stroke-width="1.6" stroke-linecap="round"/>
      <!-- Glowing reactor furnace chest -->
      <path d="M22 36h20l-3 10H25l-3-10z" fill="#1e1b2e" stroke="#090c12" stroke-width="2"/>
      <path d="M26 39h12M27 43h10" stroke="#fb923c" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,

  warden: `
    <svg viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="56" rx="24" ry="6.2" fill="rgba(0,0,0,0.6)"/>
      <ellipse cx="32" cy="56" rx="17" ry="4" fill="rgba(168,85,247,0.42)"/>
      <!-- Orbiting crown shards -->
      <path d="M32 4l6 9-6 3-6-3 6-9z" fill="#c084fc" stroke="#090c12" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M56 17l-3 11-7-3 2-8 8 0z" fill="#9333ea" stroke="#090c12" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M8 17l8 0 2 8-7 3-3-11z" fill="#9333ea" stroke="#090c12" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M55 46l-10 3-1-8 7-4 4 9z" fill="#7e22ce" stroke="#090c12" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M9 46l4-9 7 4-1 8-10-3z" fill="#7e22ce" stroke="#090c12" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Armored void shell -->
      <polygon points="32,14 48,23 48,41 32,50 16,41 16,23" fill="#581c87" stroke="#090c12" stroke-width="2.8" stroke-linejoin="round"/>
      <polygon points="32,17 44,24 32,31 20,24" fill="#a855f7"/>
      <polygon points="20,24 32,31 32,46 20,39" fill="#6b21a8"/>
      <polygon points="44,24 44,39 32,46 32,31" fill="#3b0764"/>
      <!-- Rift Iris Core -->
      <circle cx="32" cy="32" r="9.5" fill="#0d051a" stroke="#e9d5ff" stroke-width="2"/>
      <circle cx="32" cy="32" r="6.5" fill="#f59e0b"/>
      <circle cx="32" cy="32" r="3.6" fill="#e11d48"/>
      <circle cx="30" cy="30" r="1.4" fill="#fff"/>
    </svg>`,

  rock: `
    <svg class="rock-svg" viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="53" rx="22" ry="6" fill="rgba(0,0,0,0.48)"/>
      <path d="M9 44l6-25 17-10 18 7 6 26-10 11H21L9 44z" fill="#334155" stroke="#090c12" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M15 19l17-10 18 7-12 12-16-2-7-7z" fill="#64748b"/>
      <path d="M9 44l6-25 7 7-3 24-10-6z" fill="#475569"/>
      <path d="M38 28l12-12 6 26-10 11-8-25z" fill="#1e293b"/>
      <path d="M22 26l16 2 8 25H21l-2-3 3-24z" fill="#334155"/>
      <!-- Highlight ridges & amber edge wear -->
      <path d="M17 19l15-8 16 6" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
      <path d="M22 26l16 2M38 28l8 25" stroke="#0f172a" stroke-width="2" opacity="0.7"/>
      <path d="M27 36l4 4-2 6" stroke="#f59e0b" stroke-width="1.6" stroke-linecap="round" opacity="0.45"/>
    </svg>`,

  mine: `
    <svg class="mine-icon" viewBox="0 0 40 40" fill="none">
      <polygon points="20,4 34,12 34,28 20,36 6,28 6,12" fill="#1f242e" stroke="#090c12" stroke-width="2.2"/>
      <polygon points="20,7 31,13.5 31,26.5 20,33 9,26.5 9,13.5" fill="#2d1a0b" stroke="#f59e0b" stroke-width="1.6"/>
      <circle cx="20" cy="20" r="6.5" fill="#ea580c" stroke="#090c12" stroke-width="1.6"/>
      <circle cx="20" cy="20" r="3.4" fill="#fde047"/>
      <circle cx="19" cy="19" r="1.2" fill="#fff"/>
      <circle cx="20" cy="8.5" r="1.4" fill="#fb923c"/>
      <circle cx="20" cy="31.5" r="1.4" fill="#fb923c"/>
      <circle cx="9.8" cy="14" r="1.4" fill="#fb923c"/>
      <circle cx="30.2" cy="26" r="1.4" fill="#fb923c"/>
    </svg>`,

  relay: `
    <svg class="relay-icon" viewBox="0 0 40 40" fill="none">
      <polygon points="20,3 35,11.5 35,28.5 20,37 5,28.5 5,11.5" fill="rgba(14,165,233,0.16)" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <path d="M20 8l-9 4v6.8c0 5.6 3.8 10 9 11.6 5.2-1.6 9-6 9-11.6V12l-9-4z" fill="rgba(56,189,248,0.28)" stroke="#bae6fd" stroke-width="2" stroke-linejoin="round"/>
      <path d="M20 13.5v9M15.5 18h9" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
};

/*
  Grid legend:
  '.' floor
  'P' pit (instant kill for pushed/pulled enemies)
  'R' rock / pillar (blocks movement; +1 collision DMG on slam)
  'M' mine (2 DMG explosion on step/push, then cleared)
  'S' shield relay (grants +1 SHIELD when the player steps/lands on it, once per turn)
*/
const LEVELS = [
  {
    name: 'First Contact',
    objective: 'Command both mechs to clear all 3 hostiles. Knock enemies into Rift Pits for instant KOs!',
    map: [
      '..P...',
      '..R...',
      '.....P',
      '.P....',
      '...R..',
      '......',
    ],
    player: { x: 1, y: 4 },
    player2: { x: 2, y: 5 },
    enemies: [
      { type: 'rammer', x: 2, y: 3 },
      { type: 'rammer', x: 4, y: 2 },
      { type: 'sniper', x: 4, y: 4 },
    ],
    openingHand: ['shove', 'fortify', 'snipe', 'aegis_all'],
  },
  {
    name: 'Crossfire',
    objective: 'Split your 2-mech squad across the canyon, grab the Shield Relay, and trigger friendly fire.',
    map: [
      '......',
      '..PR..',
      '..P..P',
      'P..P..',
      '..R.S.',
      '......',
    ],
    player: { x: 1, y: 5 },
    player2: { x: 3, y: 5 },
    enemies: [
      { type: 'sniper', x: 0, y: 2 },
      { type: 'sniper', x: 5, y: 1 },
      { type: 'rammer', x: 3, y: 2 },
      { type: 'rammer', x: 4, y: 4 },
    ],
    openingHand: ['snipe', 'swap', 'reflect', 'beacon'],
  },
  {
    name: 'Minefield',
    objective: 'Blast Mines detonate for 2 DMG on impact. Use Overclock & Shield Relay to protect both mechs!',
    map: [
      'P....P',
      '.R.M..',
      '..M..R',
      '...M..',
      'R..S.P',
      '......',
    ],
    player: { x: 1, y: 4 },
    player2: { x: 2, y: 5 },
    enemies: [
      { type: 'brute', x: 3, y: 2 },
      { type: 'rammer', x: 1, y: 2 },
      { type: 'rammer', x: 4, y: 3 },
      { type: 'mortar', x: 4, y: 0 },
    ],
    openingHand: ['quake', 'blink', 'overcharge', 'volley'],
  },
  {
    name: 'Chokepoint',
    objective: 'Coordinate flanks across narrow bridges against dual Snipers, a Mortar, and a Brute.',
    map: [
      'P.R..P',
      '..M...',
      'RP..PR',
      '..M...',
      'P..R..',
      '.S..P.',
    ],
    player: { x: 2, y: 4 },
    player2: { x: 2, y: 5 },
    enemies: [
      { type: 'sniper', x: 3, y: 0 },
      { type: 'sniper', x: 5, y: 3 },
      { type: 'brute', x: 2, y: 2 },
      { type: 'rammer', x: 3, y: 3 },
      { type: 'mortar', x: 1, y: 0 },
    ],
    openingHand: ['lance', 'meteor', 'aegis_all', 'fortify'],
  },
  {
    name: 'The Rift Core',
    objective: 'Combine both mechs to defeat the Rift Warden and its escort! Use every card and hazard.',
    map: [
      'P.M..P',
      '.R..R.',
      'M.S..M',
      '......',
      '.R..R.',
      'P..M.P',
    ],
    player: { x: 1, y: 5 },
    player2: { x: 4, y: 5 },
    enemies: [
      { type: 'warden', x: 3, y: 2 },
      { type: 'sniper', x: 0, y: 3 },
      { type: 'rammer', x: 4, y: 3 },
      { type: 'mortar', x: 5, y: 1 },
    ],
    openingHand: ['meteor', 'overcharge', 'pull', 'volley'],
  },
];

/* Symmetrical PvP Arenas: 6x6 for 1v1, 1v2 & 2v2; 8x8 for 2v3 & 3v3 - 5v5 */
const PVP_ARENAS = {
  6: {
    name: 'Cross Rift (6×6)',
    size: 6,
    map: [
      '......',
      '.P..R.',
      '..SM..',
      '..MS..',
      '.R..P.',
      '......',
    ],
    blueSpawns: [
      { x: 2, y: 5 },
      { x: 3, y: 5 },
      { x: 1, y: 5 },
      { x: 4, y: 5 },
      { x: 0, y: 5 },
    ],
    redSpawns: [
      { x: 3, y: 0 },
      { x: 2, y: 0 },
      { x: 4, y: 0 },
      { x: 1, y: 0 },
      { x: 5, y: 0 },
    ],
  },
  8: {
    name: 'Grand Arena (8×8)',
    size: 8,
    map: [
      '........',
      '.P.R.R..',
      '..S..M..',
      '.R.PP.R.',
      '.R.PP.R.',
      '..M..S..',
      '..R.R.P.',
      '........',
    ],
    blueSpawns: [
      { x: 3, y: 7 },
      { x: 4, y: 7 },
      { x: 2, y: 7 },
      { x: 5, y: 7 },
      { x: 1, y: 7 },
    ],
    redSpawns: [
      { x: 4, y: 0 },
      { x: 3, y: 0 },
      { x: 5, y: 0 },
      { x: 2, y: 0 },
      { x: 6, y: 0 },
    ],
  },
};
