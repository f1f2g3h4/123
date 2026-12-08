/**
 * Cuphead 1:1 Constants, Weapons, Plane Weapons, Charms, Supers & Grading
 * Extracted from Assembly-CSharp.dll (LevelPlayerMotor, PlanePlayerMotor,
 * WeaponProperties, LevelScoringData, PlayerStatsManager).
 */

export const WORLD_W = 1280;
export const WORLD_H = 720;
export const GROUND_Y = 615;
export const ARENA_MIN_X = 95;
export const ARENA_MAX_X = 1190;
export const FIXED_DT = 1 / 60;

export const PLAYER_CONST = {
  MOVE_SPEED: 490,
  MAX_SPEED_Y: 1620,
  GRAVITY_NORM_RATE: 1620 / (7.3 * 60),
  JUMP_POWER: -0.755,
  JUMP_HOLD_MIN: 0.01,
  JUMP_HOLD_MAX: 0.16,
  INPUT_BUFFER_TIME: 0.134,
  DASH_SPEED: 1100,
  DASH_TIME: 0.3,
  DASH_COOLDOWN: 0.1,
  PARRY_DURATION: 0.2,
  PARRY_POWER: -1.0,
  PARRY_HITSTOP: 0.08,
  HIT_STUN: 0.3,
  HIT_JUMP_POWER: -0.6,
  HIT_KNOCKBACK: 300,
  INVULN_TIME: 2.0,
  EX_KNOCKBACK: 230,
  SUPER_KNOCKUP: -0.6,
  SUPER_INVINCIBLE_KNOCKUP: -1.2,
  SUPER_MAX: 50,
  EX_COST: 10,
  SUPER_ON_PARRY: 10,
  SUPER_ON_DEAL_DAMAGE: 0.0625,
  HITBOX: {
    STAND: { w: 62, h: 122, centerOffsetY: -68 },
    AIR: { w: 58, h: 58, centerOffsetY: -58 },
    DUCK: { w: 72, h: 48, centerOffsetY: -32 },
  },
};

export const PLANE_CONST = {
  SPEED: 520,
  SHRUNK_SPEED: 720,
  DIAG_FALLOFF: 0.75,
  LERP_RATE: 15,
  HIT_STUN: 0.15,
  PADDING: { left: 70, right: 30, top: 65, bottom: 35 },
  HITBOX_FULL: { w: 74, h: 54 },
  HITBOX_SHRUNK: { w: 26, h: 20 },
};

export const MAP_CONST = {
  SPEED: 320,
  LERP_RATE: 22,
};

export const WEAPONS = [
  {
    id: 'peashot',
    name: 'PEASHOOTER',
    short: 'PEA',
    price: 0,
    color: '#5ed3ff',
    exName: 'MEGA BLAST',
    desc: 'Standard long-range rapid fire. Balanced damage & speed.',
    damage: 4,
    speed: 2250,
    fireRate: 0.11,
  },
  {
    id: 'spread',
    name: 'SPREAD',
    short: 'SPR',
    price: 4,
    color: '#ff4e6a',
    exName: 'EIGHT WAY',
    desc: 'Short-range 5-way fan (0°, ±15°, ±30°). Massive close DPS.',
    damage: 1.24,
    speed: 2250,
    fireRate: 0.13,
  },
  {
    id: 'homing',
    name: 'CHASER',
    short: 'CHS',
    price: 4,
    color: '#6eff7a',
    exName: 'CHAOS ORBIT',
    desc: 'Auto-homing green bolts. Lower DPS, lets you focus on dodging.',
    damage: 2.85,
    speed: 1000,
    fireRate: 0.167,
  },
  {
    id: 'bouncer',
    name: 'LOBBER',
    short: 'LOB',
    price: 4,
    color: '#cc74ff',
    exName: 'KABLOOEY',
    desc: 'Heavy arcing purple orbs that bounce twice. High single-hit damage.',
    damage: 11.6,
    launchSpeed: 1200,
    gravity: 3600,
    fireRate: 0.33,
    bounces: 2,
  },
  {
    id: 'charge',
    name: 'CHARGE',
    short: 'CHG',
    price: 4,
    color: '#ffae38',
    exName: 'RADIAL BURST',
    desc: 'Hold fire for 1.0s to unleash a 46-damage mega blast!',
    baseDamage: 6,
    fullDamage: 46,
    chargeTime: 1.0,
    speed: 1050,
    fullSpeed: 1300,
    fireRate: 0.25,
  },
  {
    id: 'boomerang',
    name: 'ROUNDABOUT',
    short: 'RND',
    price: 4,
    color: '#4de6d4',
    exName: 'JUMBO REBOUND',
    desc: 'Fires forward then boomerangs back across the entire screen.',
    damage: 8.5,
    speed: 1400,
    fireRate: 0.25,
    turnDist: 400,
  },
];

export const PLANE_WEAPONS = [
  {
    id: 'plane_peashot',
    name: 'PEASHOOTER',
    short: 'PEA',
    color: '#5ed3ff',
    exName: 'TORPEDO',
    damage: 4,
    speed: 1800,
    fireRate: 0.10,
  },
  {
    id: 'plane_bomb',
    name: 'MINI-BOMB',
    short: 'BMB',
    color: '#ff9642',
    exName: 'MAGNETS',
    damage: 11.5,
    speed: 1200,
    gravity: 4500,
    fireRate: 0.6,
  },
];

export const SUPERS = [
  {
    id: 'super_beam',
    name: 'ENERGY BEAM',
    short: 'I',
    mausoleum: 'mausoleum_1',
    desc: 'Super Art I: Massive horizontal milk-beam (1.25s, 14.5 dmg/tick).',
    color: '#82f0ff',
  },
  {
    id: 'super_invincible',
    name: 'INVINCIBILITY',
    short: 'II',
    mausoleum: 'mausoleum_2',
    desc: 'Super Art II: Complete invulnerability for 4.85 seconds.',
    color: '#ffe066',
  },
  {
    id: 'super_ghost',
    name: 'GIANT GHOST',
    short: 'III',
    mausoleum: 'mausoleum_3',
    desc: 'Super Art III: Summon a spinning Cuphead spirit dealing 5.1 dmg/tick.',
    color: '#b89eff',
  },
];

export const CHARMS = [
  {
    id: 'none',
    name: 'NO CHARM',
    price: 0,
    color: '#d9cbb0',
    desc: 'Classic Cuphead rules with no charm modifiers.',
  },
  {
    id: 'heart',
    name: 'HEART',
    price: 3,
    color: '#ff6978',
    desc: '+1 Max HP (4 HP total), -5% weapon damage.',
    hpBonus: 1,
    dmgMult: 0.95,
  },
  {
    id: 'twin_heart',
    name: 'TWIN HEART',
    price: 5,
    color: '#ff3b5c',
    desc: '+2 Max HP (5 HP total), -10% weapon damage.',
    hpBonus: 2,
    dmgMult: 0.9,
  },
  {
    id: 'smoke',
    name: 'SMOKE BOMB',
    price: 3,
    color: '#cabde8',
    desc: 'Dash turns you invisible and invulnerable to attacks.',
    hpBonus: 0,
    dmgMult: 1,
  },
  {
    id: 'coffee',
    name: 'COFFEE',
    price: 3,
    color: '#b87b4b',
    desc: 'Continuously fills Super Meter (+0.4/s) automatically.',
    hpBonus: 0,
    dmgMult: 1,
  },
  {
    id: 'psugar',
    name: 'P. SUGAR',
    price: 3,
    color: '#ff70d9',
    desc: 'Automatically performs a Parry on your first jump.',
    hpBonus: 0,
    dmgMult: 1,
  },
  {
    id: 'whetstone',
    name: 'WHETSTONE',
    price: 3,
    color: '#c2cdd6',
    desc: 'First air parry becomes a 16-damage axe strike on enemies.',
    hpBonus: 0,
    dmgMult: 1,
  },
];

export const GRADES = [
  'D-', 'D', 'D+',
  'C-', 'C', 'C+',
  'B-', 'B', 'B+',
  'A-', 'A', 'A+',
  'S',
];

export const SCORING_CURVE = [
  { grade: 'D-', upper: 15 },
  { grade: 'D', upper: 24 },
  { grade: 'D+', upper: 33 },
  { grade: 'C-', upper: 42 },
  { grade: 'C', upper: 51 },
  { grade: 'C+', upper: 60 },
  { grade: 'B-', upper: 69 },
  { grade: 'B', upper: 77 },
  { grade: 'B+', upper: 84 },
  { grade: 'A-', upper: 90 },
  { grade: 'A', upper: 95 },
  { grade: 'A+', upper: 100 },
];

export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function randRange(a, b) {
  return a + Math.random() * (b - a);
}

export function randInt(a, b) {
  return Math.floor(a + Math.random() * (b - a + 1));
}

export function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r < 10 ? '0' : ''}${r}`;
}

export function calculateGrade({ time, goalTime = 120, finalHP, numParries, superMeterUsed, difficultyKey }) {
  const hpClamped = Math.min(3, Math.max(0, finalHP));
  const timeScore = clamp(100 - (100 * (time - goalTime)) / (goalTime * 1.0), 0, 100);
  const hitsScore = clamp(100 - 100 * ((3 - hpClamped) / 3), 0, 100);
  const parriesScore = (100 * Math.min(numParries, 4)) / 3;
  const superScore = (100 * Math.min(superMeterUsed, 7)) / 6;

  const weighted = timeScore * 0.25 + hitsScore * 0.25 + parriesScore * 0.25 + superScore * 0.25;

  let grade = 'D-';
  for (const entry of SCORING_CURVE) {
    grade = entry.grade;
    if (weighted < entry.upper) break;
  }

  if (difficultyKey === 'SIMPLE' && GRADES.indexOf(grade) > GRADES.indexOf('B+')) {
    grade = 'B+';
  } else if (
    difficultyKey === 'EXPERT' &&
    time <= goalTime &&
    hpClamped >= 3 &&
    numParries >= 3 &&
    superMeterUsed >= 6
  ) {
    grade = 'S';
  }

  return { grade, scorePct: Math.round(weighted) };
}

export function getWeaponDef(id) {
  return WEAPONS.find((w) => w.id === id) || WEAPONS[0];
}

export function getCharmDef(id) {
  return CHARMS.find((c) => c.id === id) || CHARMS[0];
}

export function getSuperDef(id) {
  if (!id || id === 'none') {
    return {
      id: 'none',
      name: 'NONE (LOCKED)',
      short: '-',
      desc: 'Complete a Mausoleum to unlock a Super Art.',
      color: '#b5a88f',
    };
  }
  return SUPERS.find((s) => s.id === id) || SUPERS[0];
}
