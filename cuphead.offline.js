/* Auto-generated standalone offline Cuphead bundle (do not edit directly; run node scripts/buildOfflineCuphead.mjs) */
(function(global) {
  "use strict";
  const __mods = Object.create(null);

  // ===== MODULE: constants =====
  __mods['constants'] = (function() {
/**
 * Cuphead 1:1 Constants, Weapons, Plane Weapons, Charms, Supers & Grading
 * Extracted from Assembly-CSharp.dll (LevelPlayerMotor, PlanePlayerMotor,
 * WeaponProperties, LevelScoringData, PlayerStatsManager).
 */

const WORLD_W = 1280;
const WORLD_H = 720;
const GROUND_Y = 615;
const ARENA_MIN_X = 95;
const ARENA_MAX_X = 1190;
const FIXED_DT = 1 / 60;

const PLAYER_CONST = {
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

const PLANE_CONST = {
  SPEED: 520,
  SHRUNK_SPEED: 720,
  DIAG_FALLOFF: 0.75,
  LERP_RATE: 15,
  HIT_STUN: 0.15,
  PADDING: { left: 70, right: 30, top: 65, bottom: 35 },
  HITBOX_FULL: { w: 74, h: 54 },
  HITBOX_SHRUNK: { w: 26, h: 20 },
};

const MAP_CONST = {
  SPEED: 320,
  LERP_RATE: 22,
};

const WEAPONS = [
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

const PLANE_WEAPONS = [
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

const SUPERS = [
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

const CHARMS = [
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

const GRADES = [
  'D-', 'D', 'D+',
  'C-', 'C', 'C+',
  'B-', 'B', 'B+',
  'A-', 'A', 'A+',
  'S',
];

const SCORING_CURVE = [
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

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function randRange(a, b) {
  return a + Math.random() * (b - a);
}

function randInt(a, b) {
  return Math.floor(a + Math.random() * (b - a + 1));
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r < 10 ? '0' : ''}${r}`;
}

function calculateGrade({ time, goalTime = 120, finalHP, numParries, superMeterUsed, difficultyKey }) {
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

function getWeaponDef(id) {
  return WEAPONS.find((w) => w.id === id) || WEAPONS[0];
}

function getCharmDef(id) {
  return CHARMS.find((c) => c.id === id) || CHARMS[0];
}

function getSuperDef(id) {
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

    return { WORLD_W, WORLD_H, GROUND_Y, ARENA_MIN_X, ARENA_MAX_X, FIXED_DT, PLAYER_CONST, PLANE_CONST, MAP_CONST, WEAPONS, PLANE_WEAPONS, SUPERS, CHARMS, GRADES, SCORING_CURVE, clamp, lerp, randRange, randInt, formatTime, calculateGrade, getWeaponDef, getCharmDef, getSuperDef };
  })();

  // ===== MODULE: storyData =====
  __mods['storyData'] = (function() {
/**
 * Cuphead Story Cutscenes, NPC Dialogues, Devil Choice, and Persistent Campaign Save
 * Matches IntroCutscene (11 pages), HouseElderKettle, KingDiceCutscene,
 * DevilCutscene (Join/Refuse), and OutroCutscene (6 pages).
 */

const SAVE_STORAGE_KEY = 'cuphead_rebuilt_campaign_v1';
const SAVE_SLOTS_KEY = 'cuphead_rebuilt_slots_v2';
const SHOP_ITEM_POOL = [
  'spread',
  'homing',
  'bouncer',
  'charge',
  'boomerang',
  'heart',
  'smoke',
  'coffee',
  'psugar',
  'twin_heart',
  'whetstone',
];
const DEFAULT_SHOP_SLOTS = ['spread', 'homing', 'heart', 'smoke'];

const INTRO_PAGES = [
  {
    title: 'ONCE UPON A TIME...',
    caption: 'In a magical place called the Inkwell Isles, there were two brothers named Cuphead and Mugman.',
    scene: 'cottage',
    sfx: null,
  },
  {
    title: 'CAREFREE & CURIOUS',
    caption: 'They lived under the watchful eye of old Elder Kettle — until one day they wandered far from home.',
    scene: 'woods',
    sfx: null,
  },
  {
    title: "THE DEVIL'S CASINO",
    caption: "Before they knew it, the boys found themselves on the wrong side of the tracks... inside the Devil's Casino!",
    scene: 'casino_door',
    sfx: 'devil_laugh',
  },
  {
    title: 'A WINNING STREAK',
    caption: 'Soon Cuphead and Mugman were on a hot roll at the Craps table, winning every throw!',
    scene: 'craps',
    sfx: null,
  },
  {
    title: 'ENTER THE PROPRIETOR',
    caption: '"Nice run, boys," chuckled King Dice. Then the Devil himself stepped up to raise the stakes...',
    scene: 'dice_roll',
    sfx: 'dice_roll',
  },
  {
    title: 'ALL OR NOTHING!',
    caption: '"Win one more roll and all the loot is yours! Lose... and your souls belong to ME!"',
    scene: 'devil_slam',
    sfx: 'devil_slam',
  },
  {
    title: 'SNAKE EYES!',
    caption: 'Blinded by easy riches, Cuphead threw the dice... SNAKE EYES! The table went ice cold.',
    scene: 'snake_eyes',
    sfx: null,
  },
  {
    title: 'BEGGING FOR MERCY',
    caption: 'The brothers trembled and pleaded for any other way to pay off their terrible debt.',
    scene: 'begging',
    sfx: null,
  },
  {
    title: 'THE DEBTORS LIST',
    caption: '"Collect the Soul Contracts of my runaway debtors by midnight tomorrow... OR ELSE!"',
    scene: 'devil_kick',
    sfx: 'devil_kick',
  },
  {
    title: 'KICKED TO THE CURB',
    caption: 'The Devil booted them straight out the door into the Inkwell night.',
    scene: 'kicked_out',
    sfx: null,
  },
  {
    title: 'THE QUEST BEGINS',
    caption: 'With no time to waste, Cuphead and Mugman raced home to ask wise Elder Kettle for help.',
    scene: 'run_home',
    sfx: null,
  },
];

const ELDER_KETTLE_LINES = [
  'Elder Kettle: "So you boys made a wager with Old Scratch himself... Oh dear, oh my!"',
  'Elder Kettle: "Take this mystic potion — it grants you finger-gun blasts and dash magic! Visit the Tutorial and Isle I Run \'n\' Gun stages for Coins!"',
  'Elder Kettle: "Remember: defeat every debtor on REGULAR difficulty to claim their Soul Contract. Good luck, my boys!"',
];

const KING_DICE_MISSING_CONTRACTS = [
  'King Dice: "Whoa there, fellas! Counting is clearly not your strong suit."',
  'King Dice: "The Devil said ALL Soul Contracts — on REGULAR difficulty! Go back and finish the list!"',
  'King Dice: "No full stack of contracts, no entry to my Casino floor. Scram!"',
];

const KING_DICE_ALL_CONTRACTS = [
  'King Dice: "Well, well... looks like you actually bagged every single Soul Contract across all three Isles!"',
  'King Dice: "Still, nobody walks off with the pot while I\'m House Manager. Step up to my Roulette Board — let\'s play!"',
];

const DEVIL_INTRO_LINE =
  'The Devil: "So, you little mugs actually brought me all the Soul Contracts AND whipped King Dice! Hand them over, join my team, and share the power!"';

const BAD_ENDING_PAGES = [
  {
    title: 'A WICKED PACT',
    caption: 'Cuphead handed over the Soul Contracts. "Attaboy!" laughed the Devil in delight.',
    scene: 'evil_pact',
  },
  {
    title: 'UNDER NEW MANAGEMENT',
    caption: 'Transformed into loyal minions of Inkwell Hell, Cuphead and Mugman spent eternity enforcing the Devil\'s debts...',
    scene: 'evil_cuphead',
  },
];

const OUTRO_PAGES = [
  {
    title: 'THE DEVIL DEFEATED!',
    caption: 'Battered and bruised, the Devil waved the white flag and surrendered the terrible debt!',
    scene: 'devil_defeated',
    sfx: null,
  },
  {
    title: 'INTO THE FIRE',
    caption: 'Cuphead and Mugman tossed every last Soul Contract straight into the roaring flames!',
    scene: 'burn_contracts',
    sfx: 'fire_whoosh',
  },
  {
    title: 'FREEDOM FOR ALL!',
    caption: 'Across Inkwell Isles I, II, and III, every former debtor cheered as their contracts turned to ash.',
    scene: 'isle_cheers',
    sfx: null,
  },
  {
    title: 'HOMEWARD BOUND',
    caption: 'Elder Kettle beamed with pride as the brothers returned home as true heroes.',
    scene: 'kettle_proud',
    sfx: null,
  },
  {
    title: 'HIP HIP HOORAY!',
    caption: 'Never again would Cuphead and Mugman gamble with trouble... well, mostly never!',
    scene: 'celebration',
    sfx: 'cheering',
  },
  {
    title: 'THANK YOU FOR PLAYING!',
    caption: 'All 19 Bosses, 9 Casino Mini-Bosses, and 4 Inkwell Worlds cleared in 1:1 Cuphead style!',
    scene: 'the_end',
    sfx: null,
  },
];

function createDefaultSave() {
  return {
    version: 2,
    mapCoordVersion: 3,
    seenIntro: false,
    visitedKettle: false,
    coins: 0, // Coins come ONLY from Run 'n' Gun levels (5 each), Mac the Apple (3), and Tutorial (1)
    collectedMapCoins: [],
    collectedLevelCoins: [],
    npcGiftsClaimed: [],
    ownedWeapons: ['peashot'],
    ownedCharms: ['none'],
    unlockedSupers: [],
    planeBombUnlocked: false,
    shopSlots: [...DEFAULT_SHOP_SLOTS],
    equipped: {
      primary: 'peashot',
      secondary: 'peashot',
      superArt: 'none',
      charm: 'none',
    },
    completedLevels: {}, // { [bossId]: { bestMode, bestGrade, contract } }
    mausoleumsDone: [],
    currentIsle: 'isle1',
    playerPos: { x: 790.5, y: 884 },
    freeExplore: false,
    devilEnding: null, // 'good' | 'bad' | null
    updatedAt: null,
  };
}

function normalizeShopSlots(rawSlots, ownedWeapons, ownedCharms) {
  const ownedSet = new Set([...(ownedWeapons || []), ...(ownedCharms || [])]);
  const base = Array.isArray(rawSlots) && rawSlots.length === 4 ? [...rawSlots] : [...DEFAULT_SHOP_SLOTS];
  const used = new Set();
  const out = [null, null, null, null];
  for (let i = 0; i < 4; i++) {
    const id = base[i];
    if (id && SHOP_ITEM_POOL.includes(id) && !ownedSet.has(id) && !used.has(id)) {
      out[i] = id;
      used.add(id);
    } else if (id === null) {
      out[i] = null;
    } else {
      const next = SHOP_ITEM_POOL.find((cand) => !ownedSet.has(cand) && !used.has(cand)) || null;
      out[i] = next;
      if (next) used.add(next);
    }
  }
  return out;
}

function normalizeSave(parsed) {
  const def = createDefaultSave();
  if (!parsed || typeof parsed !== 'object') return def;
  const unlockedSupers = Array.isArray(parsed.unlockedSupers) ? parsed.unlockedSupers : [];
  const mergedEquipped = { ...def.equipped, ...(parsed.equipped || {}) };
  if (mergedEquipped.superArt !== 'none' && !unlockedSupers.includes(mergedEquipped.superArt)) {
    mergedEquipped.superArt = unlockedSupers[0] || 'none';
  }
  const ownedWeapons = Array.isArray(parsed.ownedWeapons) && parsed.ownedWeapons.length ? parsed.ownedWeapons : ['peashot'];
  const ownedCharms = Array.isArray(parsed.ownedCharms) && parsed.ownedCharms.length ? parsed.ownedCharms : ['none'];
  const collectedMapCoins = Array.isArray(parsed.collectedMapCoins) ? parsed.collectedMapCoins : [];
  const collectedLevelCoins = Array.isArray(parsed.collectedLevelCoins) ? parsed.collectedLevelCoins : [];
  if (collectedMapCoins.includes('tutorial_coin') && !collectedLevelCoins.includes('tutorial_coin')) {
    collectedLevelCoins.push('tutorial_coin');
  }
  return {
    ...def,
    ...parsed,
    version: 2,
    coins: Number.isFinite(Number(parsed.coins)) ? Math.max(0, Math.floor(Number(parsed.coins))) : 0,
    equipped: mergedEquipped,
    completedLevels: { ...(parsed.completedLevels || {}) },
    ownedWeapons,
    ownedCharms,
    unlockedSupers,
    shopSlots: normalizeShopSlots(parsed.shopSlots, ownedWeapons, ownedCharms),
    collectedMapCoins,
    collectedLevelCoins,
    npcGiftsClaimed: Array.isArray(parsed.npcGiftsClaimed) ? parsed.npcGiftsClaimed : [],
    mausoleumsDone: Array.isArray(parsed.mausoleumsDone) ? parsed.mausoleumsDone : [],
    mapCoordVersion: 3,
    playerPos: parsed.mapCoordVersion === 3 && parsed.playerPos && typeof parsed.playerPos.x === 'number'
      ? parsed.playerPos
      : null,
  };
}

function getStorage() {
  try {
    return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null;
  } catch (_) {
    return null;
  }
}

function readSlotStore() {
  const store = getStorage();
  if (!store) return { activeSlot: 0, slots: [null, null, null] };
  try {
    const raw = store.getItem(SAVE_SLOTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const slots = [0, 1, 2].map((i) => (parsed.slots && parsed.slots[i] ? normalizeSave(parsed.slots[i]) : null));
      const activeSlot = [0, 1, 2].includes(parsed.activeSlot) ? parsed.activeSlot : 0;
      return { activeSlot, slots };
    }
    const legacy = store.getItem(SAVE_STORAGE_KEY);
    if (legacy) {
      const migrated = { activeSlot: 0, slots: [normalizeSave(JSON.parse(legacy)), null, null] };
      store.setItem(SAVE_SLOTS_KEY, JSON.stringify(migrated));
      return migrated;
    }
  } catch (_) {}
  return { activeSlot: 0, slots: [null, null, null] };
}

function writeSlotStore(data) {
  const store = getStorage();
  if (!store) return;
  try {
    store.setItem(SAVE_SLOTS_KEY, JSON.stringify(data));
  } catch (_) {}
}

function loadSaveSlots() {
  return readSlotStore();
}

function getActiveSlotIndex() {
  return readSlotStore().activeSlot;
}

function setActiveSlotIndex(slotIdx) {
  const idx = [0, 1, 2].includes(slotIdx) ? slotIdx : 0;
  const data = readSlotStore();
  data.activeSlot = idx;
  writeSlotStore(data);
  return idx;
}

function loadSave(slotIdx = null) {
  const data = readSlotStore();
  const idx = [0, 1, 2].includes(slotIdx) ? slotIdx : data.activeSlot;
  return data.slots[idx] ? normalizeSave(data.slots[idx]) : createDefaultSave();
}

function writeSave(save, slotIdx = null) {
  const data = readSlotStore();
  const idx = [0, 1, 2].includes(slotIdx) ? slotIdx : data.activeSlot;
  const normalized = normalizeSave(save);
  normalized.updatedAt = new Date().toISOString();
  data.activeSlot = idx;
  data.slots[idx] = normalized;
  writeSlotStore(data);
  const store = getStorage();
  if (store) {
    try {
      store.setItem(SAVE_STORAGE_KEY, JSON.stringify(normalized));
    } catch (_) {}
  }
  return normalized;
}

function deleteSaveSlot(slotIdx) {
  const idx = [0, 1, 2].includes(slotIdx) ? slotIdx : 0;
  const data = readSlotStore();
  data.slots[idx] = null;
  writeSlotStore(data);
  return data;
}

function exportSaveJson(save, slotIdx = 0) {
  const normalized = normalizeSave(save);
  normalized.updatedAt = new Date().toISOString();
  return JSON.stringify(
    {
      format: 'cuphead_offline_save_v2',
      slot: (slotIdx || 0) + 1,
      exportedAt: normalized.updatedAt,
      save: normalized,
    },
    null,
    2
  );
}

function parseImportedSaveJson(jsonText) {
  const parsed = JSON.parse(String(jsonText || ''));
  const rawSave = parsed && typeof parsed === 'object' && parsed.save && typeof parsed.save === 'object'
    ? parsed.save
    : parsed;
  if (!rawSave || typeof rawSave !== 'object') {
    throw new Error('Invalid Cuphead save JSON file.');
  }
  return normalizeSave(rawSave);
}

    return { SAVE_STORAGE_KEY, SAVE_SLOTS_KEY, SHOP_ITEM_POOL, DEFAULT_SHOP_SLOTS, INTRO_PAGES, ELDER_KETTLE_LINES, KING_DICE_MISSING_CONTRACTS, KING_DICE_ALL_CONTRACTS, DEVIL_INTRO_LINE, BAD_ENDING_PAGES, OUTRO_PAGES, createDefaultSave, normalizeShopSlots, normalizeSave, loadSaveSlots, getActiveSlotIndex, setActiveSlotIndex, loadSave, writeSave, deleteSaveSlot, exportSaveJson, parseImportedSaveJson };
  })();

  // ===== MODULE: mapData =====
  __mods['mapData'] = (function() {
/**
 * 4-World Overworld Maps: Inkwell Isle I, Isle II, Isle III, and Inkwell Hell
 * 1:1 Unity coordinates, tile transforms, and EdgeCollider2D wall polylines
 * parsed directly from C:\GOG Games\Cuphead\Cuphead_Data\level3..level6.
 */

const ISLE_ORDER = ['isle1', 'isle2', 'isle3', 'hell'];

const ISLE_BOSS_IDS = {
  isle1: ['veggies', 'slime', 'blimp', 'flower', 'frogs'],
  isle2: ['baroness', 'clown', 'genie', 'dragon', 'bird'],
  isle3: ['bee', 'pirate', 'sally', 'mouse', 'robot', 'mermaid', 'train'],
  hell: ['kingdice', 'devil'],
};

const ALL_CONTRACT_BOSS_IDS = [
  ...ISLE_BOSS_IDS.isle1,
  ...ISLE_BOSS_IDS.isle2,
  ...ISLE_BOSS_IDS.isle3,
];

const MAPS = {"isle1":{"id":"isle1","name":"INKWELL ISLE I","subtitle":"Green Meadows & Elder Kettle","waterColor":"#5ea7b8","landColor":"#7eb356","roadColor":"#e2c58e","worldW":3612,"worldH":1887,"iconScale":0.663,"spawn":{"x":790.5,"y":884.0},"returnSpawn":{"x":3272.5,"y":1113.5},"landBounds":{"x":160,"y":140,"w":3292,"h":1607},"bgTiles":[{"key":"world_1.world1_ocean","frame":0,"x":940.1,"y":1009.8,"scaleX":1.003,"scaleY":0.918,"alpha":0.88},{"key":"world_1.world1_ocean","frame":1,"x":2676.7,"y":1009.8,"scaleX":1.003,"scaleY":0.918,"alpha":0.88},{"key":"world_1.world1_ocean","frame":0,"x":940.1,"y":-726.8,"scaleX":1.003,"scaleY":-0.918,"alpha":0.88},{"key":"world_1.world1_ocean","frame":1,"x":2676.7,"y":-726.8,"scaleX":1.003,"scaleY":-0.918,"alpha":0.88},{"key":"world_1.world1_small_island_main","frame":0,"x":883.2,"y":867.0,"scaleX":0.85,"scaleY":0.85},{"key":"world_1.world1_large_island_main_left","frame":0,"x":1892.1,"y":924.8,"scaleX":0.85,"scaleY":0.85},{"key":"world_1_common.world1_large_island_main","frame":0,"x":2945.2,"y":924.8,"scaleX":0.85,"scaleY":0.85},{"key":"world_1.world1_tree_island","frame":0,"x":2151.3,"y":1726.4,"scaleX":0.85,"scaleY":0.85},{"key":"world_1.world1_bridge_main","frame":0,"x":1441.6,"y":945.2,"scaleX":0.85,"scaleY":0.85},{"key":"world_1.world1_bridge_level_1_1","frame":0,"x":2091.8,"y":820.2,"scaleX":0.85,"scaleY":0.85},{"key":"world_1.world1_bridge_frogs","frame":0,"x":2406.3,"y":1276.7,"scaleX":0.85,"scaleY":0.85},{"key":"world_1.world1_bridge_plane_tutorial","frame":0,"x":2607.8,"y":317.1,"scaleX":0.85,"scaleY":0.85},{"key":"world_1.world1_dock","frame":0,"x":544.0,"y":1168.8,"scaleX":0.85,"scaleY":0.85},{"key":"world_1.world1_boat","frame":0,"x":446.2,"y":1177.2,"scaleX":0.85,"scaleY":0.85,"bob":3.5},{"key":"world_1.world1_buoy","frame":0,"x":188.7,"y":772.6,"scaleX":0.85,"scaleY":0.85,"bob":3.0},{"key":"world_1.world1_lighthouse","frame":0,"x":338.3,"y":544.0,"scaleX":0.85,"scaleY":0.85}],"fgTiles":[{"key":"world_1.world1_top_level_pieces","frame":0,"x":1123.7,"y":924.8,"scaleX":0.85,"scaleY":0.85},{"key":"world_1.world1_top_level_pieces","frame":1,"x":2679.2,"y":924.8,"scaleX":0.85,"scaleY":0.85},{"key":"world_1.world1_bride_main_front_top","frame":0,"x":1441.6,"y":945.2,"scaleX":0.85,"scaleY":0.85},{"key":"world_1.world1_bridge_level_1_1_front_top","frame":0,"x":2091.8,"y":820.2,"scaleX":0.85,"scaleY":0.85},{"key":"world_1.world1_bridge_frogs_front_top","frame":0,"x":2406.3,"y":1276.7,"scaleX":0.85,"scaleY":0.85},{"key":"world_1.world1_bridge_plane_tutorial_front_top","frame":0,"x":2607.8,"y":317.1,"scaleX":0.85,"scaleY":0.85}],"wallEdges":[[[1481.5,811.0],[1384.1,897.4],[1516.7,910.3],[1614.2,906.8],[1649.1,916.6],[1688.9,902.5],[1699.6,881.2],[1690.7,854.3],[1662.9,841.5],[1629.0,819.2],[1649.7,783.4],[1641.6,717.3],[1597.0,667.7],[1547.5,657.1],[1533.4,640.6],[1526.1,607.8],[1497.0,586.1],[1506.7,556.9],[1533.8,561.9],[1557.6,594.6],[1593.2,598.0],[1597.7,630.1],[1626.7,635.8],[1662.9,613.9],[1691.8,586.6],[1731.5,557.0],[1764.9,543.0],[1768.6,479.0],[1752.8,477.1],[1733.9,448.1],[1767.5,431.5],[1769.3,385.8],[1835.7,354.5],[1872.8,350.2],[1905.0,361.2],[1947.4,353.8],[2013.4,323.2],[2043.7,321.5],[2074.5,302.0],[2122.4,287.7],[2145.5,294.0],[2214.9,288.6],[2225.0,268.2],[2319.8,281.5],[2363.3,267.0],[2458.4,265.4],[2538.1,280.4],[2694.1,284.3],[2724.2,266.8],[2752.6,268.7],[2752.7,286.4],[2772.4,295.3],[2787.2,276.4],[2811.4,277.9],[2816.1,299.4],[2853.3,302.1],[2883.5,291.5],[2910.7,293.0],[2935.6,300.3],[2979.5,290.0],[2982.2,263.7],[3004.0,288.1],[3005.8,307.9],[3036.4,319.6],[3056.9,347.3],[3029.4,356.2],[3019.5,386.1],[3039.9,403.2],[3088.4,405.8],[3102.5,415.5],[3050.6,443.6],[2977.0,451.3],[2931.6,452.8],[2918.1,461.0],[2915.2,474.4],[2923.6,520.5],[2949.6,529.0],[3076.8,500.7],[3135.9,444.6],[3150.6,413.6],[3152.8,394.1],[3180.9,395.4],[3194.6,415.2],[3183.6,434.9],[3128.6,501.7],[3080.1,538.6],[2965.5,570.0],[2911.9,621.9],[2732.2,779.0],[2717.1,803.0],[2718.5,828.9],[2750.8,835.5],[2767.8,860.0],[2810.1,844.9],[2810.9,873.8],[2858.4,916.9],[2889.4,913.2],[2910.4,879.9],[2955.6,858.5],[2977.2,813.0],[3003.0,782.5],[3029.0,769.2],[3036.4,749.1],[3044.4,712.1],[3068.2,695.9],[3087.3,688.8],[3141.0,684.2],[3168.3,686.5],[3189.0,679.2],[3266.6,685.2],[3321.1,679.8],[3354.3,683.8],[3364.9,710.2],[3365.8,727.5],[3352.5,740.0],[3351.4,761.3],[3344.9,785.8],[3331.8,802.7],[3308.4,822.3],[3269.7,848.6],[3205.9,861.7],[3187.0,862.1],[3155.9,871.1],[3132.5,867.4],[3123.8,881.2],[3106.7,890.2],[3091.8,889.5],[3080.5,894.9],[3064.8,898.3],[3047.0,894.5],[3014.4,923.9],[3043.3,962.7],[3085.2,962.6],[3112.8,949.5],[3138.2,940.8],[3161.7,937.4],[3196.4,945.4],[3201.2,968.2],[3233.1,985.1],[3266.1,984.5],[3288.1,976.1],[3317.1,978.4],[3344.2,969.2],[3361.8,973.8],[3347.7,992.1],[3345.9,1006.4],[3361.2,1024.8],[3355.3,1039.3],[3347.9,1090.6],[3365.1,1111.9],[3379.9,1112.5],[3406.0,1134.2],[3420.9,1150.2],[3433.4,1186.4],[3446.7,1198.9],[3454.9,1218.3],[3441.9,1245.8],[3425.3,1259.6],[3378.7,1284.5],[3340.3,1277.1],[3303.0,1286.6],[3284.4,1275.3],[3257.6,1266.2],[3234.1,1265.0],[3188.0,1239.8],[3094.7,1242.3],[2967.6,1268.5],[2916.1,1292.8],[2904.5,1309.1],[2946.9,1321.2],[2993.1,1323.6],[2997.7,1341.6],[2954.7,1355.5],[2956.8,1377.3],[2933.7,1397.7],[2886.2,1398.3],[2845.6,1408.6],[2838.3,1436.0],[2853.0,1458.9],[2912.7,1478.8],[2903.8,1528.9],[2890.8,1570.0],[2925.0,1588.6],[2962.2,1592.2],[2949.0,1609.1],[2917.1,1626.6],[2876.2,1630.9],[2831.0,1625.5],[2767.0,1656.5],[2686.2,1657.4],[2641.8,1648.4],[2578.1,1629.8],[2522.1,1599.6],[2504.4,1584.8],[2500.0,1561.4],[2472.8,1532.9],[2468.0,1507.9],[2468.0,1491.2],[2457.7,1468.9],[2470.5,1452.7],[2465.3,1432.6],[2469.9,1420.9],[2493.8,1413.3],[2543.9,1426.9],[2560.6,1428.8],[2611.7,1411.6],[2628.6,1392.7],[2640.2,1373.9],[2638.8,1346.4],[2616.8,1313.5],[2552.5,1256.8],[2513.7,1231.0],[2486.0,1221.9],[2376.8,1336.3],[2409.8,1351.5],[2411.9,1372.4],[2370.7,1405.4],[2362.0,1439.3],[2324.5,1457.2],[2290.0,1470.0],[2257.7,1455.7],[2165.9,1460.8],[2097.8,1484.6],[2075.8,1487.8],[2052.4,1514.6],[2058.9,1539.3],[2111.1,1547.3],[2127.0,1556.1],[2155.5,1565.5],[2193.8,1570.5],[2227.5,1582.4],[2293.1,1583.9],[2318.3,1574.1],[2331.3,1560.8],[2374.0,1563.4],[2358.1,1584.7],[2332.7,1592.9],[2315.6,1605.3],[2292.5,1613.5],[2278.7,1622.7],[2251.4,1622.0],[2237.3,1629.3],[2205.3,1630.0],[2175.2,1616.4],[2147.8,1618.1],[2120.0,1608.4],[2090.1,1611.7],[2063.9,1608.6],[2039.4,1623.0],[2010.8,1621.6],[1991.4,1610.2],[1962.2,1607.2],[1874.2,1618.6],[1852.0,1613.4],[1793.1,1578.8],[1762.7,1576.8],[1736.7,1582.3],[1701.3,1557.5],[1738.5,1546.7],[1850.5,1537.4],[1895.2,1512.5],[1908.9,1484.4],[1915.8,1459.5],[1888.4,1440.3],[1868.6,1457.0],[1836.4,1401.7],[1800.1,1446.1],[1758.3,1473.6],[1711.8,1484.4],[1683.3,1482.1],[1656.2,1471.6],[1676.1,1464.3],[1694.3,1444.6],[1702.0,1419.9],[1659.3,1422.9],[1607.5,1441.9],[1564.2,1400.8],[1530.6,1351.2],[1523.3,1311.5],[1550.5,1275.9],[1575.7,1260.7],[1629.5,1242.9],[1660.2,1207.5],[1685.4,1191.2],[1734.7,1171.3],[1748.9,1161.0],[1750.9,1156.8],[1740.1,1125.9],[1730.5,1113.5],[1710.3,1102.7],[1548.4,1061.6],[1536.0,1018.6],[1597.2,1014.8],[1607.4,1008.3],[1600.3,1003.8],[1569.6,1003.0],[1556.3,999.2],[1414.1,1006.1],[1478.7,1093.5]],[[3102.6,1324.4],[2942.8,1320.6],[2799.2,1427.6],[2716.9,1501.8],[2623.6,1505.6],[2597.9,1486.6],[2599.2,1464.0],[2671.5,1427.6],[2697.6,1400.5],[2736.6,1298.1],[2771.1,1265.9],[2811.0,1277.8],[2840.3,1267.4],[2816.2,1149.4],[2776.4,1028.6],[2606.4,1097.0],[2520.6,1080.3],[2475.3,1031.8],[2502.7,969.4],[2489.4,934.1],[2511.8,908.6],[2493.6,876.3],[2491.3,835.8],[2435.7,783.6],[2440.3,754.0],[2467.8,763.1],[2491.8,776.6],[2521.1,782.3],[2552.8,811.4],[2605.9,821.3],[2627.9,835.0],[2673.2,842.4],[2677.1,853.7],[2662.7,873.2],[2747.5,919.6],[2739.2,934.6],[2836.5,972.7],[2937.8,981.8],[2960.4,977.1],[2973.0,993.8],[2996.8,1011.3],[3008.2,1037.5],[3070.6,1077.2],[3060.2,1185.6],[3100.9,1261.6]],[[561.0,750.0],[687.9,729.5],[697.7,716.0],[733.7,721.1],[783.0,713.2],[797.6,696.7],[879.2,689.3]],[[3379.4,1051.3],[3297.7,1120.6],[3298.6,1178.9],[3389.0,1218.8],[3406.2,1218.0],[3457.4,1166.1]],[[3033.5,925.7],[3014.3,916.7],[3007.9,922.8],[3023.4,933.4],[3066.8,995.9],[3081.8,988.0],[3081.2,947.3]],[[2918.6,1004.2],[2949.3,991.1],[2949.9,976.1],[2973.2,983.5],[3002.3,1041.7]],[[1414.7,827.4],[1545.0,905.4],[1334.7,907.6],[1284.2,899.1],[1284.2,892.5],[1347.1,892.2],[1351.2,882.5],[1334.2,861.7],[1298.3,858.8],[1254.5,830.7],[1179.5,796.5],[1180.3,827.3],[1143.3,868.9],[1140.5,919.6],[1174.7,968.9],[1171.2,1005.8],[1086.3,1056.3],[1002.7,1062.2],[905.4,1050.0],[893.8,1031.0],[907.7,1006.4],[935.1,979.3],[976.6,927.2],[890.6,811.8],[886.2,755.1],[820.2,734.3],[793.7,709.3],[762.5,691.1],[680.1,712.0],[679.0,727.3],[711.1,747.7],[709.9,756.6],[685.8,772.1],[632.8,798.7],[627.5,821.2],[692.0,865.9],[752.2,918.8],[755.6,995.8],[764.5,1064.2],[841.9,1111.6],[930.2,1139.1],[991.5,1151.3],[1040.4,1177.2],[1051.5,1174.6],[1067.6,1177.1],[1101.2,1170.3],[1120.7,1156.7],[1147.2,1157.2],[1199.9,1143.2],[1209.4,1133.0],[1244.3,1121.8],[1251.2,1093.9],[1279.0,1076.9],[1294.7,1071.3],[1362.2,1025.4],[1343.3,1010.1],[1280.8,1006.9],[1320.9,1002.1],[1431.0,1003.8],[1394.7,1076.3]],[[2302.2,426.3],[2315.7,449.1],[2304.8,485.3],[2306.9,494.8],[2324.3,517.2],[2303.2,572.0],[2260.9,593.4],[2261.5,614.7],[2245.9,620.3],[2239.7,626.8],[2189.0,632.1],[2172.6,638.9],[2147.7,654.1],[2127.7,659.3],[2111.0,681.6],[2091.2,700.7],[2066.8,759.6],[2033.0,783.3],[2138.3,784.6],[2167.7,759.0],[2176.5,764.6],[2194.0,762.6],[2214.3,748.8],[2230.7,743.1],[2250.6,730.2],[2247.1,710.2],[2275.0,699.9],[2324.6,694.5],[2340.0,712.7],[2353.1,708.1],[2378.6,728.6],[2400.1,700.0],[2341.6,649.2],[2333.4,628.1],[2346.2,624.8],[2382.7,625.4],[2441.5,615.7],[2503.3,599.4],[2503.0,584.5],[2469.2,574.3],[2404.0,546.7],[2391.5,535.0],[2393.3,516.4],[2391.6,490.3],[2372.2,476.0],[2385.9,452.9],[2381.6,438.7],[2392.0,434.1],[2396.5,413.7],[2380.3,399.9],[2338.4,397.8],[2300.2,404.7],[2289.9,414.3],[2296.4,425.5],[2311.7,440.7]],[[2049.1,873.9],[2026.8,888.6],[2052.4,933.8],[2083.2,945.3],[2095.0,974.6],[2099.7,1020.5],[2083.9,1080.8],[2042.6,1141.9],[1966.0,1144.4],[1863.6,1229.5],[1800.7,1275.9],[1797.7,1310.4],[1876.1,1341.9],[1899.9,1339.9],[1924.1,1362.9],[1935.0,1366.5],[1958.2,1355.9],[1984.9,1364.3],[2026.4,1357.0],[2043.7,1339.7],[2073.8,1328.8],[2089.5,1337.6],[2150.7,1325.2],[2246.5,1245.8],[2273.8,1234.9],[2306.6,1256.4],[2319.1,1270.9],[2401.1,1197.1],[2386.0,1188.0],[2380.3,1169.4],[2374.4,1091.3],[2364.3,1086.9],[2357.5,1073.4],[2347.7,1066.2],[2347.7,1057.6],[2337.7,1044.2],[2320.9,1046.1],[2302.7,1021.5],[2276.6,1011.0],[2278.2,1005.9],[2265.8,982.3],[2248.7,976.6],[2249.8,964.8],[2225.8,950.0],[2234.1,937.5],[2223.9,921.7],[2219.4,904.8],[2159.0,890.0],[2145.3,870.7],[2041.7,872.2],[2031.1,888.5]],[[2779.4,227.5],[2811.3,304.1],[2851.2,325.3],[2899.6,322.3],[2921.4,352.0],[2964.8,366.6],[3018.8,356.2],[3064.3,335.6],[3097.5,272.9]],[[2243.7,1232.6],[2260.9,1240.2],[2271.4,1282.0],[2289.8,1283.6],[2408.0,1172.8],[2408.7,1166.0],[2394.5,1165.4],[2374.8,1173.3]],[[2417.2,1342.1],[2386.6,1364.9],[2369.5,1366.5],[2371.2,1358.0],[2468.0,1244.8],[2483.2,1235.6],[2493.5,1237.5],[2493.6,1257.7]],[[2469.2,806.4],[2416.2,808.9],[2407.5,800.5],[2427.8,792.4],[2457.4,742.4],[2472.5,755.2],[2460.7,770.9]],[[2359.3,697.8],[2346.2,743.7],[2360.8,749.0],[2370.6,743.0],[2413.9,693.8],[2400.7,684.4],[2385.5,692.9],[2365.3,676.5]],[[1936.6,574.4],[1897.5,647.5],[1915.6,686.7],[1956.1,706.9],[2008.2,688.8],[2066.7,571.3]],[[2142.3,984.8],[2053.9,986.8],[2007.7,946.6],[1951.7,955.7],[1902.6,996.5],[1903.6,1033.6],[1927.8,1075.7],[1969.6,1102.6],[1991.0,1086.9],[2034.5,1131.4],[2207.3,1100.7]],[[2759.2,1391.0],[2740.9,1451.8],[2736.7,1487.7],[2862.6,1563.7],[2911.8,1557.6],[3012.1,1420.4]],[[1860.8,468.9],[1838.8,468.9],[1839.1,528.7],[1845.6,546.5],[1881.1,546.1]],[[1725.8,471.8],[1765.3,469.5],[1761.2,538.8],[1734.5,549.0]],[[1859.6,509.1],[1857.5,535.5],[1885.8,557.0],[1902.8,580.2],[1888.9,616.8],[1892.6,648.4],[1914.7,648.5],[1925.9,680.5],[1977.0,678.0],[2034.0,670.8],[2051.9,640.9],[2066.2,627.3],[2102.8,615.9],[2146.9,592.5],[2155.2,567.3],[2189.3,575.7],[2245.4,547.9],[2263.6,542.6],[2258.0,519.4],[2263.6,427.1],[2258.3,403.0],[2264.0,390.3],[2287.5,378.3],[2327.4,368.7],[2379.4,368.0],[2409.8,379.1],[2419.3,393.8],[2444.9,465.9],[2463.2,508.3],[2475.5,526.8],[2494.2,542.6],[2531.0,540.3],[2554.6,527.7],[2570.4,515.0],[2578.4,497.3],[2594.5,501.1],[2602.8,523.7],[2596.6,544.7],[2607.1,566.5],[2624.6,587.4],[2647.8,595.6],[2686.8,585.4],[2723.1,569.1],[2740.3,551.5],[2759.0,536.9],[2829.6,512.0],[2836.6,462.9],[2816.2,464.1],[2793.2,458.6],[2776.7,459.9],[2760.0,470.3],[2731.1,460.7],[2706.4,441.4],[2685.2,419.9],[2681.7,400.9],[2658.0,387.9],[2648.9,363.8],[2591.1,364.5],[2610.3,399.6],[2604.7,427.0],[2554.5,446.7],[2517.4,446.2],[2499.1,438.0],[2475.2,423.0],[2423.0,381.8],[2380.4,368.2],[2327.5,368.1],[2285.1,377.1],[2257.1,386.3],[2178.2,391.5],[2145.3,383.4],[2084.7,382.2],[2013.1,389.8],[1897.1,411.6],[1864.9,432.8],[1846.5,467.2],[1860.5,535.5]],[[1496.8,1205.8],[1582.6,1260.7],[1734.8,1330.9],[1751.4,1358.8],[1622.3,1451.5],[1557.4,1536.0]],[[2955.3,464.4],[2934.3,447.4],[2916.2,445.1],[2918.9,536.9],[2931.9,541.8],[2950.1,518.5]],[[2804.9,457.3],[2828.8,447.9],[2844.2,446.9],[2837.9,545.2],[2825.0,544.3],[2800.2,515.6]],[[1834.6,1404.5],[1839.9,1391.5],[1865.4,1396.5],[1895.9,1456.5],[1865.0,1460.3]],[[1879.6,1304.8],[1897.4,1344.1],[1908.6,1345.0],[1944.4,1392.2],[1963.1,1394.5],[1967.0,1348.7]]],"solidZones":[{"x":2506.7,"y":1605.8,"r":38.2},{"x":2813.7,"y":869.6,"r":38.2},{"x":2056.1,"y":1315.3,"r":46.8},{"x":2301.5,"y":267.3,"r":32.3},{"x":2905.2,"y":1630.3,"r":60.3}],"nodes":[{"id":"house","kind":"house","label":"ELDER KETTLE'S HOUSE","x":728.0,"y":742.0,"spriteX":726.8,"spriteY":665.5,"r":56,"color":"#d97c4a"},{"id":"veggies","kind":"boss","label":"BOTANIC PANIC!","x":1652.0,"y":1274.0,"spriteX":1616.7,"spriteY":1355.8,"bossId":"veggies","sub":"The Root Pack","r":56,"color":"#e88d3a"},{"id":"slime","kind":"boss","label":"RUSE OF AN OOZE","x":1890.0,"y":672.0,"spriteX":1961.0,"spriteY":629.0,"bossId":"slime","sub":"Goopy Le Grande","r":56,"color":"#59a6ff"},{"id":"shop_1","kind":"shop","label":"PORKRIND'S EMPORIUM","x":2058.0,"y":966.0,"spriteX":2015.4,"spriteY":998.8,"r":56,"color":"#b55645"},{"id":"frogs","kind":"boss","label":"CLIP JOINT CALAMITY","x":1946.0,"y":1596.0,"spriteX":1944.8,"spriteY":1694.9,"bossId":"frogs","sub":"Ribby & Croaks","r":56,"color":"#58bd62"},{"id":"mausoleum_1","kind":"mausoleum","label":"MAUSOLEUM I","x":2772.0,"y":1526.0,"spriteX":2862.0,"spriteY":1421.2,"bossId":"mausoleum_1","sub":"Super Art I","r":58,"color":"#8f9fb5"},{"id":"blimp","kind":"boss","label":"THREATIN' ZEPPELIN","x":2898.0,"y":350.0,"spriteX":2918.9,"spriteY":268.6,"bossId":"blimp","sub":"Hilda Berg (Plane)","r":56,"color":"#a86ee8"},{"id":"flower","kind":"boss","label":"FLORAL FURY","x":3192.0,"y":756.0,"spriteX":3188.3,"spriteY":759.9,"bossId":"flower","sub":"Cagney Carnation","r":56,"color":"#f5b82e"},{"id":"diehouse_1","kind":"diehouse","label":"DIE HOUSE -> ISLE II","x":3332.0,"y":1064.0,"spriteX":3387.2,"spriteY":1122.9,"targetIsle":"isle2","reqIsle":"isle1","r":56,"color":"#7d4cb8"},{"id":"npc_apple","kind":"npc","label":"MAC THE APPLE","x":1554.0,"y":924.0,"spriteX":1549.5,"spriteY":855.1,"npcId":"apple","r":40,"color":"#e04f4f","giftCoins":3,"line":"Mac: \"Here are 3 spare coins for your travels \u2014 spend 'em wise at Porkrind's!\""},{"id":"npc_canteen","kind":"npc","label":"CANTEEN HUGHES","x":2324.0,"y":308.0,"spriteX":2308.6,"spriteY":253.3,"npcId":"canteen","r":44,"color":"#74a8c4","unlockPlaneBomb":true,"line":"Canteen Hughes: \"Pilot! I fitted your biplane with MINI-BOMBS! Swap shots in plane battles!\""},{"id":"forest_follies","kind":"run_and_gun","label":"FOREST FOLLIES","x":1840.0,"y":855.0,"spriteX":1840.3,"spriteY":820.3,"bossId":"forest_follies","sub":"Run 'n' Gun \u2022 5 Coins","r":56,"color":"#6dbf4b"},{"id":"treetop_trouble","kind":"run_and_gun","label":"TREETOP TROUBLE","x":2488.0,"y":724.0,"spriteX":2488.0,"spriteY":690.2,"bossId":"treetop_trouble","sub":"Run 'n' Gun \u2022 5 Coins","r":56,"color":"#4ea854"}]},"isle2":{"id":"isle2","name":"INKWELL ISLE II","subtitle":"Sugarland & Funfair Carnival","waterColor":"#569bc4","landColor":"#d9b56e","roadColor":"#f2e0ba","worldW":2422,"worldH":2329,"iconScale":0.68,"spawn":{"x":365.5,"y":1904.0},"returnSpawn":{"x":2014.5,"y":1368.5},"landBounds":{"x":160,"y":140,"w":2102,"h":2049},"bgTiles":[{"key":"world_2.world2_water","frame":0,"x":601.8,"y":585.6,"scaleX":0.85,"scaleY":0.85,"alpha":0.88},{"key":"world_2.world2_water","frame":1,"x":1812.2,"y":585.6,"scaleX":0.85,"scaleY":0.85,"alpha":0.88},{"key":"world_2.world2_water","frame":2,"x":601.8,"y":1749.3,"scaleX":0.85,"scaleY":0.85,"alpha":0.88},{"key":"world_2.world2_water","frame":3,"x":1812.2,"y":1749.3,"scaleX":0.85,"scaleY":0.85,"alpha":0.88},{"key":"world_2_common.world2_main-island","frame":0,"x":606.9,"y":582.2,"scaleX":0.85,"scaleY":0.85},{"key":"world_2_common2.world2_main-island","frame":0,"x":1817.3,"y":582.2,"scaleX":0.85,"scaleY":0.85},{"key":"world_2_common.world2_main-island","frame":1,"x":606.9,"y":1745.9,"scaleX":0.85,"scaleY":0.85},{"key":"world_2_common2.world2_main-island","frame":1,"x":1817.3,"y":1745.9,"scaleX":0.85,"scaleY":0.85},{"key":"world_2.world2_mausoleum_bridge","frame":0,"x":1184.0,"y":722.5,"scaleX":0.85,"scaleY":0.85},{"key":"world_2.world2_birdhouse_rainbow_bridge","frame":0,"x":628.1,"y":772.6,"scaleX":0.85,"scaleY":0.85},{"key":"world_2.world2_boat2","frame":0,"x":1727.2,"y":1105.8,"scaleX":0.85,"scaleY":0.85,"bob":3.0},{"key":"world_2.world2_boat3","frame":0,"x":1697.4,"y":1275.0,"scaleX":0.85,"scaleY":0.85,"bob":2.5}],"fgTiles":[{"key":"world_2.world2_top_pieces","frame":0,"x":602.6,"y":582.2,"scaleX":0.85,"scaleY":0.85},{"key":"world_2.world2_top_pieces","frame":1,"x":1813.0,"y":582.2,"scaleX":0.85,"scaleY":0.85},{"key":"world_2_common.world2_top-pieces","frame":0,"x":602.6,"y":1745.9,"scaleX":0.85,"scaleY":0.85},{"key":"world_2.world2_top_pieces","frame":2,"x":1813.0,"y":1745.9,"scaleX":0.85,"scaleY":0.85}],"wallEdges":[[[1364.6,749.0],[1250.5,697.3],[1243.2,665.0],[1223.2,664.2],[1227.2,817.7],[1315.5,837.9],[1344.4,847.8],[1338.8,886.2],[1308.1,908.6],[1328.5,952.1],[1459.4,973.8],[1439.6,1011.2],[1459.4,1032.5],[1464.5,1134.1],[1437.4,1165.0],[1458.0,1183.6],[1482.3,1165.8],[1516.5,1172.4],[1526.4,1196.0],[1604.5,1176.4],[1667.1,1122.8],[1666.6,1164.9],[1644.7,1198.5],[1605.7,1221.2],[1604.5,1285.1],[1576.1,1302.1],[1684.6,1388.1],[1722.6,1371.2],[1787.0,1288.7],[1810.6,1252.1],[1824.7,1141.0],[1816.8,1109.6],[1781.3,1039.8],[1737.2,986.0],[1724.1,951.1],[1777.8,966.2],[1824.6,960.2],[1866.7,976.3],[1876.0,957.1],[1824.1,889.3],[1789.2,889.1],[1744.5,878.0],[1693.1,837.4],[1681.0,813.7],[1700.5,776.7],[1677.9,740.5],[1617.8,693.5],[1582.4,677.4],[1360.0,719.4],[1272.7,712.8]],[[992.7,1519.9],[873.1,1434.8],[959.3,1337.3],[986.8,1322.0],[1172.1,1393.7],[1431.1,1338.2],[1501.6,1346.7],[1507.3,1347.9],[1618.8,1436.7],[1618.8,1441.9],[1564.6,1521.1],[1522.0,1545.5],[1436.8,1552.7],[1388.0,1574.5],[1452.1,1621.8],[1318.3,1685.7],[1256.1,1641.9],[1253.4,1610.3],[1174.9,1569.1],[984.2,1535.4],[914.5,1433.8]],[[577.1,1211.7],[586.2,1194.9],[592.3,1142.6],[599.8,1118.5],[614.2,1092.6],[757.0,1094.4],[768.2,1110.4],[796.8,1129.6],[840.1,1117.7],[968.7,1186.8],[976.1,1203.0],[977.2,1224.8],[891.6,1312.3],[867.9,1306.0],[813.7,1356.3],[789.4,1371.4],[736.6,1344.0],[699.5,1357.9],[669.1,1331.9],[668.8,1277.4],[657.6,1278.2],[606.2,1300.0],[518.8,1214.3],[620.3,1162.3]],[[587.9,922.0],[522.3,915.4],[475.8,906.1],[432.2,907.1],[431.6,981.7],[451.9,1002.0],[477.6,981.6],[545.3,999.8],[583.2,1019.5],[759.3,1027.1],[819.2,1052.6],[927.0,988.5],[985.7,939.9],[945.6,877.9],[1018.4,845.4],[1052.0,876.2],[1074.5,882.3],[1113.7,879.1],[1145.5,837.9],[1141.5,663.8],[1114.0,664.7],[1113.2,713.2],[1043.2,741.1],[1018.4,768.5],[925.1,791.3],[807.3,790.1],[763.2,793.4],[681.5,757.7],[613.2,817.4],[631.3,842.1],[629.3,880.2],[616.2,907.1],[570.0,915.2],[496.3,916.2]],[[259.1,1954.7],[333.6,1865.5],[345.0,1868.6],[355.6,1858.7],[351.4,1843.4],[329.6,1824.1],[319.1,1790.1],[328.5,1756.5],[364.6,1717.9],[402.7,1702.2],[468.1,1696.4],[526.8,1703.0],[573.4,1712.1],[581.7,1728.0],[610.3,1736.2],[636.0,1732.6],[641.8,1719.3],[623.9,1695.7],[569.3,1693.7],[485.3,1677.6],[447.7,1649.2],[458.8,1627.6],[449.0,1594.1],[421.1,1583.6],[370.2,1573.6],[336.4,1554.6],[327.4,1528.1],[477.1,1454.9],[505.3,1424.9],[517.0,1398.2],[518.1,1346.7],[524.5,1339.4],[451.0,1254.9],[364.9,1209.5],[315.1,1217.5],[287.6,1176.2],[272.5,1170.6],[256.2,1178.9],[244.7,1197.7],[237.8,1226.9],[221.7,1236.6],[202.6,1232.6],[203.4,1209.0],[176.6,1197.7],[165.5,1176.5],[130.3,1157.7],[183.3,1122.4],[213.2,1126.7],[266.3,1101.9],[284.2,1063.8],[274.5,1035.9],[251.3,1024.5],[195.5,1037.0],[142.5,1070.7],[118.7,1051.5],[193.8,1005.5],[282.9,986.0],[313.7,983.9],[326.6,996.8],[345.9,997.1],[357.9,977.2],[358.9,903.9],[330.6,897.9],[234.9,799.3],[191.8,785.7],[200.9,716.0],[298.1,676.6],[346.7,652.5],[486.4,606.0],[837.5,495.3],[950.2,465.7],[1180.4,432.2],[1336.9,419.9],[1519.6,413.1],[1696.3,428.9],[1803.6,452.4],[1872.1,471.2],[1980.2,506.1],[2052.8,551.6],[2082.9,574.6],[2076.0,617.2],[2012.1,706.8],[1994.0,718.4],[1989.1,726.0],[1997.0,747.2],[2017.9,757.4],[2071.7,771.3],[2048.8,795.1],[1991.2,811.7],[1937.7,813.5],[1869.8,810.4],[1865.8,831.6],[1890.7,852.2],[1925.2,901.9],[1943.8,907.3],[1950.2,887.9],[1948.9,870.4],[1981.7,874.1],[2017.5,888.5],[2044.8,913.8],[2065.6,969.4],[2056.0,1012.4],[2029.5,1061.3],[2018.0,1104.8],[2019.8,1142.5],[2025.1,1174.4],[1979.6,1196.3],[1956.8,1223.3],[1953.5,1231.0],[1972.0,1252.0],[1999.0,1266.8],[2020.2,1290.6],[2071.4,1310.1],[2145.0,1309.5],[2165.4,1342.6],[2174.5,1383.6],[2168.2,1430.0],[2148.5,1484.2],[2109.8,1470.6],[2080.3,1471.9],[2062.3,1479.2],[2062.7,1512.8],[2028.9,1542.7],[1869.3,1573.4],[1865.5,1585.7],[1817.0,1610.7],[1777.0,1591.5],[1706.2,1651.0],[1595.5,1704.2],[1541.3,1704.8],[1507.5,1676.7],[1398.4,1757.3],[1395.2,1767.6],[1425.3,1800.1],[1392.9,1836.6],[1387.5,1881.8],[1382.7,1891.6],[1353.2,1890.4],[1315.5,1903.5],[1376.2,1968.9],[1417.6,1958.7],[1512.7,2038.1],[1516.4,2064.1],[1571.1,2098.4],[1615.3,2081.4],[1673.4,2090.5],[1720.8,2113.8],[1778.9,2123.8],[1834.7,2103.2],[1856.5,2064.9],[2010.4,2069.8],[2095.5,2087.3],[2086.4,2012.2],[1985.8,2012.5],[1940.0,1976.1],[1900.2,1925.8],[1900.3,1912.1],[1936.6,1911.7],[1963.7,1882.0],[1980.8,1911.7],[2055.0,1942.8],[2143.0,1950.0],[2206.6,1938.3],[2285.6,1891.4],[2309.8,1893.4],[2318.4,1909.4],[2354.9,1915.7],[2362.9,1945.0],[2344.6,1976.4],[2310.5,1993.8],[2266.8,2006.8],[2277.0,2090.5],[2307.1,2111.3],[2303.1,2130.4],[2275.4,2154.6],[2180.7,2207.1],[2137.7,2204.1],[2085.6,2206.9],[1922.9,2190.2],[1872.9,2175.6],[1857.8,2152.0],[1816.4,2191.3],[1746.2,2213.0],[1674.7,2193.4],[1649.4,2172.7],[1582.6,2199.6],[1489.9,2206.7],[1378.5,2185.9],[1273.2,2140.2],[1199.4,2066.5],[1173.6,2025.7],[1141.2,2015.6],[1115.7,2023.0],[1059.7,2076.2],[1041.8,2084.0],[1026.5,2074.7],[1007.8,2075.5],[992.1,2068.8],[976.4,2045.7],[1020.6,1995.8],[845.7,1912.2],[816.1,1948.0],[781.7,1955.6],[774.8,1943.3],[766.9,1893.0],[760.8,1872.6],[713.9,1855.1],[727.9,1789.9],[692.3,1749.0],[668.1,1761.0],[691.3,1830.2],[673.2,1869.5],[624.2,1900.2],[547.8,1911.7],[478.8,1904.1],[435.9,1878.9],[328.7,1997.4],[243.4,1931.7],[170.8,1956.1],[95.8,1949.1]],[[451.9,797.3],[498.7,806.0],[524.8,786.9],[553.4,744.8],[598.7,714.9],[640.5,703.3],[639.8,680.3],[703.4,662.9],[720.0,670.7],[790.1,672.9],[831.3,660.9],[865.5,631.5],[892.7,648.8],[940.3,632.8],[995.9,601.4],[1084.2,601.5],[1124.6,577.4],[1151.2,579.1],[1240.9,568.8],[1264.4,574.0],[1336.2,564.3],[1371.6,562.5],[1385.8,575.4],[1407.9,580.2],[1451.5,574.9],[1471.3,585.9],[1617.8,605.0],[1656.6,623.3],[1695.3,633.5],[1679.2,647.4],[1743.0,678.6],[1782.0,722.5],[1811.8,718.2],[1942.3,720.7],[1964.9,699.9],[1964.3,659.9],[1998.2,624.2],[2033.5,607.3],[2040.4,589.0],[1861.7,512.2],[1690.0,471.9],[1439.7,465.4],[1186.9,479.9],[913.2,523.3],[667.8,604.0],[336.8,701.2],[344.2,751.1],[351.6,762.3],[386.6,793.1],[436.0,813.6],[475.5,815.5],[500.0,803.8]],[[1586.8,1293.0],[1704.6,1389.5]],[[1492.3,1336.1],[1608.2,1444.9]],[[1809.2,696.4],[1815.2,720.5],[1833.3,738.6],[1891.2,735.9],[1910.9,720.8],[1917.7,698.0]],[[604.9,842.5],[621.5,816.5],[660.7,779.3],[691.2,763.0],[726.1,751.0]],[[1354.8,890.8],[1339.1,950.4],[1362.0,992.5],[1451.0,1018.8],[1510.7,978.2]],[[2018.8,1229.0],[2027.4,1291.7],[2115.5,1333.4],[2175.0,1277.0]],[[1215.2,1073.5],[1243.7,1083.9],[1251.9,1119.5],[1244.3,1136.1],[1223.9,1153.0],[1191.0,1167.5],[1146.5,1169.4],[1104.7,1148.4],[1091.7,1121.3],[1092.2,1099.5],[1114.7,1078.0],[1149.5,1060.5],[1199.0,1058.4],[1240.4,1080.3],[1243.1,1098.3]],[[909.8,983.2],[926.6,965.7],[942.6,960.6],[977.4,935.1],[998.2,946.2],[1032.8,918.8],[1051.5,869.6],[1046.9,814.4]],[[918.5,1454.8],[916.1,1479.9],[926.6,1499.1],[952.1,1502.5],[1004.8,1480.1]],[[582.9,1149.7],[573.8,1116.9],[578.4,1094.6],[771.1,1093.1],[773.1,1110.1]],[[577.3,1003.9],[585.6,1029.9],[768.1,1030.1],[793.3,1017.4]],[[1248.3,710.9],[1241.3,668.7],[1226.6,667.9],[1221.7,683.2],[1217.3,792.5],[1224.6,841.0],[1236.2,850.0],[1249.2,842.5],[1252.3,818.8]],[[1112.1,852.0],[1135.0,854.0],[1152.7,834.9],[1156.0,756.1],[1143.6,673.5],[1130.5,664.7],[1119.6,673.5],[1115.8,726.2]],[[286.5,1468.3],[332.0,1504.4],[410.7,1511.1],[472.0,1469.1],[497.8,1400.3]]],"solidZones":[{"x":1307.3,"y":1116.9,"r":34.0},{"x":645.1,"y":1476.8,"r":28.1},{"x":89.0,"y":1048.4,"r":34.0},{"x":2250.0,"y":2128.8,"r":34.0},{"x":814.8,"y":1473.7,"r":28.1},{"x":293.4,"y":755.5,"r":12.0},{"x":1199.9,"y":1647.9,"r":34.0},{"x":533.6,"y":976.1,"r":30.6},{"x":1163.8,"y":1619.2,"r":34.0},{"x":750.5,"y":1799.2,"r":28.1},{"x":717.0,"y":1580.7,"r":28.1},{"x":857.6,"y":1609.7,"r":28.1},{"x":1278.7,"y":555.8,"r":34.0},{"x":542.8,"y":1551.7,"r":28.1},{"x":2124.2,"y":1829.2,"r":34.0},{"x":2013.2,"y":895.5,"r":34.0},{"x":761.3,"y":1589.8,"r":28.1},{"x":645.4,"y":1288.4,"r":30.6},{"x":1127.7,"y":1590.4,"r":34.0},{"x":474.9,"y":1606.7,"r":28.1},{"x":587.1,"y":1600.5,"r":28.1}],"nodes":[{"id":"bridge_back_1","kind":"bridge","label":"<- BACK TO ISLE I","x":294.0,"y":1946.0,"spriteX":246.5,"spriteY":1989.8,"targetIsle":"isle1","r":54,"color":"#c48d56"},{"id":"baroness","kind":"boss","label":"SUGARLAND SHIMMY","x":476.0,"y":1484.0,"spriteX":397.8,"spriteY":1396.5,"bossId":"baroness","sub":"Baroness Von Bon Bon","r":56,"color":"#ff70a8"},{"id":"bird","kind":"boss","label":"AVIARY ACTION","x":294.0,"y":784.0,"spriteX":293.2,"spriteY":768.4,"bossId":"bird","sub":"Wally Warbles (Plane)","r":56,"color":"#e87846"},{"id":"genie","kind":"boss","label":"PYRAMID PERIL","x":1050.0,"y":1330.0,"spriteX":1028.5,"spriteY":1418.6,"bossId":"genie","sub":"Djimmi The Great (Plane)","r":56,"color":"#4db8ff"},{"id":"clown","kind":"boss","label":"CARNIVAL KERFUFFLE","x":1442.0,"y":2002.0,"spriteX":1495.2,"spriteY":1936.3,"bossId":"clown","sub":"Beppi The Clown","r":56,"color":"#ff5247"},{"id":"shop_2","kind":"shop","label":"PORKRIND'S EMPORIUM","x":1064.0,"y":896.0,"spriteX":979.2,"spriteY":864.5,"r":56,"color":"#b55645"},{"id":"mausoleum_2","kind":"mausoleum","label":"MAUSOLEUM II","x":882.0,"y":518.0,"spriteX":912.1,"spriteY":548.2,"bossId":"mausoleum_2","sub":"Super Art II","r":56,"color":"#8f9fb5"},{"id":"dragon","kind":"boss","label":"FIERY FROLIC","x":1862.0,"y":756.0,"spriteX":1860.7,"spriteY":709.8,"bossId":"dragon","sub":"Grim Matchstick","r":56,"color":"#78cf59"},{"id":"diehouse_2","kind":"diehouse","label":"DIE HOUSE -> ISLE III","x":2142.0,"y":1330.0,"spriteX":2108.8,"spriteY":1242.7,"targetIsle":"isle3","reqIsle":"isle2","r":56,"color":"#7d4cb8"},{"id":"npc_juggler","kind":"npc","label":"JUGGLER","x":1974.0,"y":924.0,"spriteX":2013.6,"spriteY":879.8,"npcId":"juggler","r":44,"color":"#f5b82e","giftCoins":2,"line":"Juggler: \"Four parries in a row? Smooth! Have 2 shiny coins!\""},{"id":"npc_barber","kind":"npc","label":"BARBERSHOP QUARTET","x":1092.0,"y":1624.0,"spriteX":1103.3,"spriteY":1609.0,"npcId":"barber","r":44,"color":"#f2e0ba","giftCoins":2,"line":"Quartet: \"Harmonic perfection! Take 2 coins for a song!\""},{"id":"coin_2_1","kind":"coin","label":"HIDDEN COIN","x":1974.0,"y":1540.0,"spriteX":1974.0,"spriteY":1540.0,"coinId":"c_2_1","r":24},{"id":"coin_2_2","kind":"coin","label":"HIDDEN COIN","x":1302.0,"y":700.0,"spriteX":1302.0,"spriteY":700.0,"coinId":"c_2_2","r":24},{"id":"coin_2_3","kind":"coin","label":"HIDDEN COIN","x":1624.0,"y":1358.0,"spriteX":1624.0,"spriteY":1358.0,"coinId":"c_2_3","r":24}]},"isle3":{"id":"isle3","name":"INKWELL ISLE III","subtitle":"Bustling City, Harbor & Casino Island","waterColor":"#487ea3","landColor":"#8d9b87","roadColor":"#d4cab4","worldW":3362,"worldH":2599,"iconScale":0.541,"spawn":{"x":377.2,"y":1886.0},"returnSpawn":{"x":2468.2,"y":524.8},"landBounds":{"x":140,"y":140,"w":3082,"h":2319},"bgTiles":[{"key":"world_3.world3_water","frame":0,"x":558.4,"y":660.1,"scaleX":0.656,"scaleY":0.656,"alpha":0.88},{"key":"world_3.world3_water","frame":1,"x":1681.0,"y":660.1,"scaleX":0.656,"scaleY":0.656,"alpha":0.88},{"key":"world_3.world3_water","frame":2,"x":2804.4,"y":660.1,"scaleX":0.656,"scaleY":0.656,"alpha":0.88},{"key":"world_3.world3_water","frame":3,"x":558.4,"y":1997.5,"scaleX":0.656,"scaleY":0.656,"alpha":0.88},{"key":"world_3.world3_water","frame":4,"x":1681.0,"y":1997.5,"scaleX":0.656,"scaleY":0.656,"alpha":0.88},{"key":"world_3.world3_water","frame":5,"x":2804.4,"y":1997.5,"scaleX":0.656,"scaleY":0.656,"alpha":0.88},{"key":"world_3.world3_casino_island","frame":0,"x":1870.4,"y":672.4,"scaleX":0.656,"scaleY":0.656},{"key":"world_3.world3_casino_island","frame":1,"x":2861.8,"y":672.4,"scaleX":0.656,"scaleY":0.656},{"key":"world_3_common.world3_mainland","frame":0,"x":706.0,"y":1121.8,"scaleX":0.656,"scaleY":0.656},{"key":"world_3.world3_mainland","frame":0,"x":2036.1,"y":1121.8,"scaleX":0.656,"scaleY":0.656},{"key":"world_3_common.world3_mainland","frame":1,"x":706.0,"y":2090.2,"scaleX":0.656,"scaleY":0.656},{"key":"world_3.world3_mainland","frame":1,"x":2036.1,"y":2090.2,"scaleX":0.656,"scaleY":0.656},{"key":"world_3.world3_mainland_dinghy","frame":0,"x":2451.8,"y":2086.1,"scaleX":0.656,"scaleY":0.656,"bob":2.5},{"key":"world_3.world3_mainland_bridge_lowered","frame":0,"x":2193.5,"y":2013.9,"scaleX":0.656,"scaleY":0.656}],"fgTiles":[{"key":"world_3.world3_mainland_top","frame":0,"x":825.7,"y":1175.9,"scaleX":0.656,"scaleY":0.656},{"key":"world_3.world3_mainland_top","frame":1,"x":1988.5,"y":1175.9,"scaleX":0.656,"scaleY":0.656},{"key":"world_3.world3_mainland_top","frame":2,"x":825.7,"y":2088.5,"scaleX":0.656,"scaleY":0.656},{"key":"world_3.world3_mainland_top","frame":3,"x":1988.5,"y":2088.5,"scaleX":0.656,"scaleY":0.656},{"key":"world_3.world3_casino_island_tops","frame":0,"x":2361.6,"y":628.1,"scaleX":0.656,"scaleY":0.656},{"key":"world_3.world3_casino_island_railroad_fence","frame":0,"x":2357.5,"y":687.2,"scaleX":0.656,"scaleY":0.656}],"wallEdges":[[[1014.9,2176.0],[1058.4,2223.8],[1080.1,2221.5],[1079.6,2208.6],[1038.4,2152.1],[1016.6,2159.2],[1015.2,2176.9]],[[1662.8,2437.8],[1654.1,2450.0],[1663.2,2454.8],[1674.5,2449.8],[1675.4,2436.4],[1664.2,2430.6],[1652.5,2436.1],[1653.6,2449.8],[1663.6,2440.1]],[[1499.8,2481.9],[1494.5,2490.0],[1543.8,2498.3],[1552.3,2515.5],[1582.3,2521.1],[1601.5,2503.0],[1598.6,2482.0],[1575.0,2477.7],[1568.2,2469.8],[1567.4,2455.5],[1513.2,2447.2],[1489.8,2478.1],[1495.5,2490.2]],[[628.0,2004.4],[606.1,2026.0],[608.8,2036.2],[807.0,2131.3],[877.4,2159.9],[907.9,2157.3],[911.8,2166.4],[921.3,2171.0],[934.7,2168.7],[940.2,2162.1],[936.6,2152.2],[946.3,2150.5],[1000.6,2083.0],[996.1,2058.9],[965.0,2038.1],[963.4,2000.5],[964.5,1936.3],[979.0,1901.7],[968.6,1894.3],[978.3,1874.7],[1002.2,1849.9],[1002.1,1778.3],[996.1,1770.8],[886.6,1724.0],[850.3,1732.7],[779.0,1789.8],[702.6,1816.3],[636.3,1886.6],[556.4,1961.5],[554.2,1980.0],[635.3,2010.8]],[[212.1,1905.5],[205.8,1898.2],[161.5,1873.3],[193.5,1847.0],[251.5,1811.4],[355.0,1806.4],[378.4,1841.6],[393.5,1882.7],[482.7,1939.5],[527.8,1914.0],[529.2,1858.9],[574.5,1792.2],[616.1,1764.3],[685.0,1705.3],[698.1,1662.7],[866.0,1555.7],[867.3,1525.0],[856.7,1518.5],[832.6,1525.8],[805.4,1506.5],[740.9,1496.0],[746.9,1473.2],[798.1,1443.8],[839.1,1398.0],[911.8,1349.3],[979.5,1259.8],[977.0,1241.5],[963.4,1227.7],[854.4,1292.7],[844.8,1278.4],[767.9,1322.4],[680.0,1267.3],[719.1,1243.1],[696.0,1228.6],[650.9,1251.2],[536.7,1177.5],[413.3,1080.4],[437.0,1065.8],[460.8,1070.0],[491.9,1069.1],[493.8,1085.6],[518.6,1105.0],[539.9,1094.6],[553.8,1103.4],[629.4,1062.6],[645.3,1034.3],[930.4,892.7],[1020.6,950.7],[1138.3,998.3],[1208.1,997.3],[1216.8,939.8],[1274.0,894.5],[1403.3,821.0],[1460.0,831.6],[1463.0,861.6],[1436.9,882.5],[1437.7,894.9],[1475.6,916.8],[1451.3,933.9],[1452.1,944.6],[1466.2,949.2],[1487.4,939.6],[1541.5,968.0],[1546.4,1004.1],[1612.6,1051.0],[1665.3,1019.9],[1749.3,1062.2],[1826.5,1004.3],[1857.2,1020.7],[2070.7,831.6],[2048.1,798.3],[1976.4,771.5],[1972.8,757.8],[1997.4,738.6],[1994.4,686.6],[1899.9,640.9],[1848.1,658.6],[1788.3,636.8],[1792.2,620.2],[1925.8,580.6],[1993.9,648.3],[2143.2,705.9],[2204.2,628.2],[2186.0,597.0],[2180.3,563.9],[2161.4,548.5],[2111.6,537.4],[2124.1,523.7],[2123.1,498.5],[2141.4,452.1],[2196.6,444.4],[2195.9,473.0],[2208.9,485.6],[2215.4,515.8],[2270.3,516.8],[2275.3,514.3],[2311.9,463.1],[2338.0,470.8],[2462.4,445.4],[2468.8,428.3],[2494.1,411.1],[2591.2,400.6],[2608.7,434.9],[2574.7,456.7],[2577.9,475.8],[2600.9,494.3],[2608.2,609.8],[2629.0,618.9],[2663.7,608.8],[2691.2,631.6],[2654.2,652.8],[2645.7,673.2],[2670.9,696.2],[2708.8,696.6],[2778.4,675.5],[2819.3,677.6],[2861.8,635.3],[2903.7,650.2],[2915.9,669.0],[2935.4,674.6],[2923.7,700.2],[2801.1,720.9],[2715.4,772.4],[2697.4,795.2],[2673.2,900.1],[2563.6,889.9],[2452.1,849.8],[2367.2,796.7],[2360.9,774.1],[2326.3,758.2],[2305.3,771.7],[2295.5,800.7],[2299.4,812.1],[2337.4,825.9],[2349.1,820.4],[2387.1,846.7],[2445.7,877.3],[2499.0,899.5],[2481.2,939.8],[2321.1,901.9],[2280.3,911.5],[2253.9,907.7],[2146.3,866.2],[1867.3,1144.1],[1781.0,1182.2],[1724.3,1190.9],[1713.9,1201.1],[1737.4,1299.0],[1745.3,1316.2],[1799.3,1375.9],[1813.6,1365.0],[1930.9,1366.6],[2028.8,1384.7],[2094.0,1413.3],[2094.7,1431.7],[2114.1,1433.8],[2138.3,1469.1],[2140.2,1566.0],[2151.6,1571.1],[2163.0,1560.5],[2292.5,1654.8],[2406.4,1584.6],[2458.5,1634.9],[2337.0,1709.3],[2365.5,1769.8],[2521.3,1737.9],[2543.4,1810.6],[2384.1,1836.4],[2374.1,1906.1],[2491.3,1914.5],[2576.9,1915.2],[2579.1,1954.1],[2555.4,1958.9],[2529.7,1940.8],[2498.6,1939.7],[2470.6,1944.1],[2453.5,1953.0],[2457.6,1972.3],[2471.6,1980.3],[2468.9,1991.0],[2369.9,1984.2],[2324.1,1974.9],[2281.6,2017.7],[2251.3,2067.8],[2236.3,2068.6],[2149.6,2143.6],[2146.0,2158.3],[2155.7,2168.6],[2160.5,2199.3],[2142.2,2221.9],[2010.6,2311.3],[1989.4,2310.6],[1972.2,2315.0],[1971.0,2327.1],[2136.3,2473.4],[2048.7,2521.1],[1913.5,2365.9],[1897.8,2362.7],[1886.0,2368.7],[1883.4,2393.5],[1937.1,2465.2],[1931.4,2483.5],[1888.0,2518.8],[1670.3,2560.3],[1588.7,2546.1],[1519.4,2557.0],[1443.4,2540.5],[1388.8,2535.1],[1355.9,2512.1],[1305.8,2511.7],[1265.8,2502.2],[1224.4,2481.2],[1220.2,2458.0],[1173.0,2433.3],[1097.8,2418.3],[965.7,2411.2],[902.4,2391.4],[895.3,2378.1],[909.9,2359.5],[908.8,2320.9],[922.3,2315.8],[930.0,2298.4],[907.3,2241.5],[889.3,2239.0],[869.7,2253.9],[832.6,2251.3],[764.6,2253.0],[684.9,2272.4],[651.5,2237.0],[613.0,2223.0],[561.0,2235.6],[545.1,2226.9],[523.2,2222.6],[516.4,2176.6],[489.9,2114.3],[430.4,2066.2],[417.2,2015.8],[390.1,1992.2],[382.6,1960.3],[332.6,1946.7],[313.1,1959.2],[221.9,1905.8],[199.2,1895.8],[187.1,1897.6]],[[1207.0,2353.3],[1200.6,2363.5],[1180.1,2354.4],[1164.4,2342.5],[1164.4,2329.5],[1194.5,2323.2],[1228.5,2326.2],[1238.3,2334.3],[1236.8,2353.2],[1222.5,2362.2],[1201.5,2363.2],[1203.7,2349.7]],[[1272.4,2358.8],[1275.9,2379.6],[1307.2,2391.0],[1350.6,2383.7],[1368.7,2384.6],[1378.7,2399.3],[1492.2,2427.5],[1513.1,2421.3],[1517.2,2403.9],[1510.4,2392.9],[1405.4,2367.1],[1398.8,2340.9],[1378.9,2323.5],[1343.7,2312.3],[1301.2,2320.5],[1272.4,2359.6]],[[2105.7,2037.7],[2094.9,2014.5],[2098.5,1994.1],[2121.9,1972.2],[2065.8,1903.3],[2012.7,1880.2],[1920.6,1853.9],[1750.0,1829.2],[1679.2,1793.4],[1619.3,1749.7],[1494.0,1699.0],[1442.0,1694.5],[1400.9,1695.6],[1390.9,1685.2],[1367.2,1684.0],[1355.8,1696.1],[1362.2,1711.5],[1315.0,1741.1],[1271.6,1784.2],[1252.2,1807.0],[1210.3,1826.7],[1175.1,1876.9],[1161.5,1919.0],[1125.5,1934.7],[1118.4,1952.7],[1125.7,1967.5],[1147.8,1973.8],[1166.7,1967.9],[1187.7,1985.4],[1177.8,2007.0],[1209.5,2040.1],[1226.4,2040.4],[1254.7,2064.2],[1271.5,2087.5],[1268.6,2108.5],[1253.1,2121.3],[1235.7,2116.3],[1199.6,2117.5],[1154.7,2106.1],[1143.0,2113.2],[1143.5,2123.9],[1193.4,2160.9],[1291.4,2161.8],[1331.5,2147.7],[1376.5,2171.5],[1453.5,2198.1],[1451.1,2209.0],[1493.0,2218.2],[1503.4,2210.4],[1566.5,2219.9],[1571.7,2229.0],[1588.1,2232.9],[1603.0,2229.4],[1611.5,2222.4],[1682.7,2218.4],[1768.9,2201.5],[1804.9,2202.0],[1810.6,2192.1],[1902.6,2161.5],[1917.0,2172.4],[1960.9,2150.7],[1944.7,2134.9],[1989.6,2110.0],[2067.8,2140.9],[2166.5,2048.8],[2148.4,2036.8],[2126.3,2038.5],[2095.2,2028.1]],[[1545.9,1148.1],[1540.3,1158.4],[1543.4,1221.8],[1491.0,1315.5],[1468.8,1345.1],[1368.3,1410.9],[1353.6,1443.0],[1344.0,1444.3],[1343.2,1469.9],[1368.0,1496.2],[1393.3,1521.8],[1409.7,1520.6],[1435.2,1527.8],[1444.5,1553.8],[1477.7,1565.5],[1492.0,1540.9],[1560.7,1567.8],[1566.2,1593.0],[1590.9,1601.3],[1604.8,1581.5],[1721.3,1628.8],[1721.4,1653.6],[1702.1,1675.1],[1703.2,1695.0],[1734.2,1729.7],[1740.7,1743.9],[1771.9,1750.8],[1776.6,1761.4],[1826.1,1783.3],[1847.8,1768.1],[1867.1,1776.4],[1868.4,1800.7],[1894.5,1809.8],[1932.9,1807.4],[1963.8,1798.5],[1975.2,1784.2],[1990.4,1792.2],[2007.2,1819.5],[2045.0,1833.4],[2077.5,1829.9],[2106.7,1813.7],[2113.4,1793.8],[2123.0,1790.6],[2122.7,1823.4],[2100.6,1855.1],[2102.4,1877.1],[2156.7,1932.3],[2178.8,1929.7],[2199.7,1922.3],[2215.2,1932.8],[2270.9,1916.2],[2276.5,1899.4],[2257.7,1834.8],[2209.1,1724.5],[2134.5,1633.9],[2074.6,1603.8],[2045.3,1576.6],[2060.4,1569.7],[2061.0,1493.4],[2064.4,1475.3],[2050.6,1473.9],[2039.3,1485.1],[2032.0,1513.1],[2005.7,1539.5],[1948.7,1561.9],[1862.6,1550.5],[1880.6,1513.5],[1875.2,1496.7],[1827.4,1465.3],[1781.5,1469.8],[1746.8,1480.3],[1742.6,1504.7],[1746.3,1518.6],[1740.0,1528.8],[1725.4,1529.1],[1548.0,1457.0],[1609.3,1402.7],[1606.5,1393.8],[1543.5,1371.4],[1508.9,1376.7],[1564.4,1291.9],[1599.2,1301.3],[1656.6,1306.4],[1668.8,1248.5],[1663.3,1202.0],[1651.9,1185.3],[1596.9,1170.0],[1566.9,1165.9],[1545.9,1148.1]],[[1212.9,1106.8],[1179.0,1122.8],[1129.1,1173.3],[1126.8,1216.6],[1141.9,1246.6],[1144.8,1268.6],[1123.5,1293.3],[1050.3,1331.9],[1014.4,1340.9],[979.7,1370.1],[969.6,1398.2],[985.5,1417.4],[1010.1,1427.2],[1039.6,1425.9],[1050.3,1440.5],[1088.5,1455.3],[1122.8,1434.1],[1142.5,1443.0],[1124.0,1465.3],[1128.1,1476.4],[1164.6,1498.1],[967.0,1654.0],[952.4,1649.1],[937.2,1651.4],[924.3,1662.3],[924.5,1681.4],[1035.3,1743.7],[1084.8,1786.2],[1103.7,1782.8],[1324.6,1573.2],[1337.3,1574.1],[1357.6,1554.6],[1333.1,1516.8],[1317.8,1504.1],[1205.4,1427.0],[1130.6,1382.4],[1161.2,1362.4],[1254.8,1320.1],[1344.1,1296.0],[1419.6,1260.9],[1446.6,1217.8],[1447.3,1171.7],[1424.7,1149.2],[1398.2,1133.0],[1263.3,1106.0],[1210.9,1107.1]],[[961.0,1130.9],[999.8,1108.8],[1015.3,1117.7],[1034.6,1116.2],[1067.6,1141.9],[1087.2,1129.2],[1084.3,1088.6],[1138.2,1050.7],[933.2,927.8],[595.6,1109.4],[596.2,1137.6],[744.4,1225.3],[867.2,1164.5],[898.4,1180.4],[921.7,1180.9],[966.1,1156.5],[970.1,1113.2]],[[130.6,1888.2],[131.4,1933.1],[213.0,1971.7],[246.7,1936.5]],[[1572.8,1419.0],[1443.5,1503.7],[1436.9,1550.1],[1482.9,1564.1],[1479.4,1576.3],[1523.1,1590.7],[1537.8,1575.5],[1577.7,1597.0],[1694.4,1580.3]],[[1642.6,1267.3],[1664.2,1323.7],[1710.8,1344.6],[1749.2,1426.2],[1743.2,1438.9],[1725.4,1436.3],[1671.9,1404.2],[1635.8,1358.8],[1627.2,1271.7]],[[969.9,1858.0],[1047.2,1842.8],[1050.7,1816.0],[1008.6,1765.2],[946.9,1762.3]],[[1033.7,1723.3],[1034.7,1720.9],[1039.8,1745.8],[1089.9,1797.5],[1103.8,1785.9],[1095.8,1752.3]]],"solidZones":[{"x":2501.1,"y":1776.3,"r":32.8},{"x":1230.0,"y":930.6,"r":36.9},{"x":1428.4,"y":2415.1,"r":32.8},{"x":1240.8,"y":1653.5,"r":36.9},{"x":2394.9,"y":1663.5,"r":32.8},{"x":893.8,"y":1531.4,"r":32.8}],"nodes":[{"id":"bridge_back_2","kind":"bridge","label":"<- BACK TO ISLE II","x":210.0,"y":1876.0,"spriteX":206.6,"spriteY":1887.6,"targetIsle":"isle2","r":54,"color":"#c48d56"},{"id":"bee","kind":"boss","label":"HONEYCOMB HERALD","x":728.0,"y":1792.0,"spriteX":787.2,"spriteY":1928.6,"bossId":"bee","sub":"Rumor Honeybottoms","r":58,"color":"#f5bf38"},{"id":"mouse","kind":"boss","label":"MURINE CORPS","x":1218.0,"y":2058.0,"spriteX":1298.1,"spriteY":1938.5,"bossId":"mouse","sub":"Werner Werman","r":58,"color":"#9e8d77"},{"id":"pirate","kind":"boss","label":"SHOOTIN N' LOOTIN","x":2100.0,"y":2464.0,"spriteX":2214.8,"spriteY":2429.7,"bossId":"pirate","sub":"Capt. Brineybeard","r":56,"color":"#c95642"},{"id":"robot","kind":"boss","label":"JUNKYARD JIVE","x":980.0,"y":1148.0,"spriteX":938.9,"spriteY":1120.9,"bossId":"robot","sub":"Dr. Kahl's Robot (Plane)","r":56,"color":"#7898b5"},{"id":"sally","kind":"boss","label":"DRAMATIC FANATIC","x":1526.0,"y":980.0,"spriteX":1560.5,"spriteY":913.5,"bossId":"sally","sub":"Sally Stageplay","r":56,"color":"#ff87b8"},{"id":"shop_3","kind":"shop","label":"PORKRIND'S EMPORIUM","x":1582.0,"y":1456.0,"spriteX":1546.5,"spriteY":1501.4,"r":56,"color":"#b55645"},{"id":"mausoleum_3","kind":"mausoleum","label":"MAUSOLEUM III","x":1890.0,"y":1540.0,"spriteX":1854.0,"spriteY":1647.4,"bossId":"mausoleum_3","sub":"Super Art III","r":54,"color":"#8f9fb5"},{"id":"mermaid","kind":"boss","label":"HIGH SEAS HI-JINX!","x":2058.0,"y":1414.0,"spriteX":2142.7,"spriteY":1283.3,"bossId":"mermaid","sub":"Cala Maria (Plane)","r":58,"color":"#5bd4d4"},{"id":"train","kind":"boss","label":"RAILROAD WRATH","x":2142.0,"y":518.0,"spriteX":2063.9,"spriteY":532.2,"bossId":"train","sub":"Phantom Express","r":56,"color":"#8f69cc"},{"id":"diehouse_3","kind":"diehouse","label":"TO INKWELL HELL ->","x":2576.0,"y":420.0,"spriteX":2574.8,"spriteY":392.0,"targetIsle":"hell","reqIsle":"isle3","r":58,"color":"#d43a2f"},{"id":"npc_radio","kind":"npc","label":"LUCIEN (RADIOHEAD)","x":1246.0,"y":980.0,"spriteX":1230.0,"spriteY":930.7,"npcId":"radio","r":42,"color":"#e3c598","giftCoins":2,"line":"Lucien: \"Two spare coins from backstage \u2014 break a mug!\""},{"id":"coin_3_1","kind":"coin","label":"HIDDEN COIN","x":1540.0,"y":1358.0,"spriteX":1540.0,"spriteY":1358.0,"coinId":"c_3_1","r":24},{"id":"coin_3_2","kind":"coin","label":"HIDDEN COIN","x":798.0,"y":1722.0,"spriteX":798.0,"spriteY":1722.0,"coinId":"c_3_2","r":24},{"id":"coin_3_3","kind":"coin","label":"HIDDEN COIN","x":2170.0,"y":2072.0,"spriteX":2170.0,"spriteY":2072.0,"coinId":"c_3_3","r":24},{"id":"coin_3_4","kind":"coin","label":"HIDDEN COIN","x":2324.0,"y":840.0,"spriteX":2324.0,"spriteY":840.0,"coinId":"c_3_4","r":24}]},"hell":{"id":"hell","name":"INKWELL HELL","subtitle":"The Devil's Casino & Throne","waterColor":"#691c15","landColor":"#452b27","roadColor":"#8c3b32","worldW":1971,"worldH":1521,"iconScale":0.81,"spawn":{"x":409.5,"y":1246.5},"returnSpawn":{"x":967.5,"y":760.5},"landBounds":{"x":120,"y":120,"w":1731,"h":1281},"bgTiles":[{"key":"world_4.world4_sky","frame":0,"x":1200.6,"y":281.7,"scaleX":0.9,"scaleY":0.9},{"key":"world_4.world4_volcano_edge","frame":0,"x":1233.0,"y":1067.4,"scaleX":0.9,"scaleY":0.9},{"key":"world_4.world4_main","frame":0,"x":495.0,"y":814.5,"scaleX":0.9018,"scaleY":0.9},{"key":"world_4.world4_main","frame":1,"x":1476.0,"y":814.5,"scaleX":0.9018,"scaleY":0.9},{"key":"world_4.world4_floor_lights","frame":0,"x":1033.2,"y":750.6,"scaleX":0.9,"scaleY":0.9,"alpha":0.52,"compositeOp":"lighter"}],"fgTiles":[{"key":"world_4.world4_top","frame":0,"x":1139.4,"y":622.8,"scaleX":0.9,"scaleY":0.9}],"wallEdges":[[[313.9,1379.9],[283.9,1253.3],[315.1,1150.7],[353.1,1069.8],[497.8,1009.8],[560.1,888.6],[569.5,635.0],[603.2,556.0],[638.2,650.8],[677.4,699.3],[713.2,725.8],[767.1,750.1],[686.7,803.7],[686.0,845.8],[760.9,884.1],[776.1,877.8],[924.1,763.7],[979.2,791.3],[1026.5,703.2],[1060.2,668.2],[1109.0,689.9],[1081.3,725.0],[1027.2,805.4],[1027.8,824.5],[1045.2,840.3],[933.6,925.2],[937.0,972.6],[1008.9,1010.2],[1023.5,1002.0],[1109.4,926.7],[1144.7,947.0],[1144.5,962.8],[1150.8,986.2],[1172.9,999.8],[1210.4,1002.9],[1232.2,987.8],[1242.9,915.8],[1326.8,829.4],[1374.8,849.7],[1285.3,977.7],[1275.8,1034.6],[1301.5,1056.5],[1336.9,1061.4],[1330.7,1080.6],[1103.4,1241.2],[789.7,1318.2],[623.2,1335.2],[581.8,1366.3],[253.0,1366.0]]],"solidZones":[],"nodes":[{"id":"bridge_back_3","kind":"bridge","label":"<- BACK TO ISLE III","x":350.0,"y":1316.0,"spriteX":346.5,"spriteY":1318.5,"targetIsle":"isle3","r":52,"color":"#a86752"},{"id":"kingdice","kind":"boss","label":"ALL BETS ARE OFF!","x":1064.0,"y":686.0,"spriteX":1078.2,"spriteY":653.4,"bossId":"kingdice","sub":"King Dice Roulette & 9 Bosses","r":58,"color":"#8f4cd9"},{"id":"devil","kind":"boss","label":"ONE HELL OF A TIME","x":1344.0,"y":854.0,"spriteX":1350.0,"spriteY":819.9,"bossId":"devil","sub":"The Devil (Final Boss)","r":58,"color":"#e63226"},{"id":"coin_4_1","kind":"coin","label":"HIDDEN COIN","x":728.0,"y":756.0,"spriteX":728.0,"spriteY":756.0,"coinId":"c_4_1","r":24}]}};
function closestPointOnSegment(px, py, ax, ay, bx, by) {
  const vx = bx - ax;
  const vy = by - ay;
  const len2 = vx * vx + vy * vy;
  const t = len2 > 1e-8 ? Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / len2)) : 0;
  return { x: ax + t * vx, y: ay + t * vy, t };
}

function segmentsIntersect(ax, ay, bx, by, cx, cy, dx, dy) {
  const ccw = (p1x, p1y, p2x, p2y, p3x, p3y) =>
    (p3y - p1y) * (p2x - p1x) > (p2y - p1y) * (p3x - p1x);
  return (
    ccw(ax, ay, cx, cy, dx, dy) !== ccw(bx, by, cx, cy, dx, dy) &&
    ccw(ax, ay, bx, by, cx, cy) !== ccw(ax, ay, bx, by, dx, dy)
  );
}

function isMapPointWalkable(map, x, y, radius = 14) {
  if (!map) return true;
  if (x < 24 || x > (map.worldW || 1280) - 24 || y < 24 || y > (map.worldH || 720) - 24) {
    return false;
  }
  if (map.solidZones) {
    for (const s of map.solidZones) {
      const lim = (s.r || 12) + radius;
      if ((x - s.x) ** 2 + (y - s.y) ** 2 < lim * lim) return false;
    }
  }
  if (map.wallEdges && map.wallEdges.length > 0) {
    const r2 = radius * radius;
    for (const poly of map.wallEdges) {
      for (let i = 0; i < poly.length - 1; i++) {
        const a = poly[i];
        const b = poly[i + 1];
        const cp = closestPointOnSegment(x, y, a[0], a[1], b[0], b[1]);
        if ((x - cp.x) ** 2 + (y - cp.y) ** 2 < r2) return false;
      }
    }
    return true;
  }
  const lb = map.landBounds;
  return x >= lb.x + 32 && x <= lb.x + lb.w - 32 && y >= lb.y + 32 && y <= lb.y + lb.h - 32;
}

function resolveMapMove(map, prevX, prevY, targetX, targetY, radius = 15) {
  if (!map) return { x: targetX, y: targetY };
  const minX = 24;
  const maxX = (map.worldW || 1280) - 24;
  const minY = 24;
  const maxY = (map.worldH || 720) - 24;

  const dx = targetX - prevX;
  const dy = targetY - prevY;
  const dist = Math.hypot(dx, dy);
  const steps = Math.max(1, Math.ceil(dist / Math.max(3, radius * 0.4)));
  let cx = prevX;
  let cy = prevY;

  for (let s = 1; s <= steps; s++) {
    let nx = Math.max(minX, Math.min(maxX, cx + dx / steps));
    let ny = Math.max(minY, Math.min(maxY, cy + dy / steps));

    // Check segment-crossing against every wall edge first
    if (map.wallEdges) {
      let crossed = false;
      for (const poly of map.wallEdges) {
        for (let i = 0; i < poly.length - 1; i++) {
          const a = poly[i];
          const b = poly[i + 1];
          if (segmentsIntersect(cx, cy, nx, ny, a[0], a[1], b[0], b[1])) {
            crossed = true;
            break;
          }
        }
        if (crossed) break;
      }
      if (crossed) {
        nx = cx;
        ny = cy;
      }

      // 3-pass push-out from solid EdgeCollider2D polylines for smooth wall sliding
      for (let pass = 0; pass < 3; pass++) {
        for (const poly of map.wallEdges) {
          for (let i = 0; i < poly.length - 1; i++) {
            const a = poly[i];
            const b = poly[i + 1];
            const cp = closestPointOnSegment(nx, ny, a[0], a[1], b[0], b[1]);
            const vx = nx - cp.x;
            const vy = ny - cp.y;
            const d = Math.hypot(vx, vy);
            if (d < radius) {
              if (d > 1e-5) {
                const push = radius - d;
                nx += (vx / d) * push;
                ny += (vy / d) * push;
              } else {
                const ex = b[0] - a[0];
                const ey = b[1] - a[1];
                const el = Math.hypot(ex, ey) || 1;
                nx += (-ey / el) * radius;
                ny += (ex / el) * radius;
              }
            }
          }
        }
      }
    }

    if (map.solidZones) {
      for (const sz of map.solidZones) {
        const minD = (sz.r || 12) + radius;
        const vx = nx - sz.x;
        const vy = ny - sz.y;
        const d = Math.hypot(vx, vy);
        if (d < minD) {
          if (d > 1e-5) {
            nx = sz.x + (vx / d) * minD;
            ny = sz.y + (vy / d) * minD;
          } else {
            nx = cx;
            ny = cy;
          }
        }
      }
    }

    nx = Math.max(minX, Math.min(maxX, nx));
    ny = Math.max(minY, Math.min(maxY, ny));
    if (!isMapPointWalkable(map, nx, ny, radius - 0.35)) {
      // Wedged into an acute corner between two segments: try pure X or pure Y slide, else hold previous valid pos
      if (isMapPointWalkable(map, nx, cy, radius - 0.35)) ny = cy;
      else if (isMapPointWalkable(map, cx, ny, radius - 0.35)) nx = cx;
      else { nx = cx; ny = cy; break; }
    }
    cx = nx;
    cy = ny;
  }

  return { x: cx, y: cy };
}

function clampToWalkable(map, x, y) {
  if (isMapPointWalkable(map, x, y, 12)) return { x, y };
  return { x: map.spawn.x, y: map.spawn.y };
}

function getIsleContractStats(save, isleId) {
  const list = ISLE_BOSS_IDS[isleId] || [];
  let contracts = 0;
  let cleared = 0;
  for (const id of list) {
    const rec = save.completedLevels[id];
    if (rec) {
      cleared += 1;
      if (rec.contract) contracts += 1;
    }
  }
  return { cleared, contracts, total: list.length };
}

function hasAllWorldContracts(save) {
  return ALL_CONTRACT_BOSS_IDS.every((id) => save.completedLevels[id]?.contract);
}

    return { ISLE_ORDER, ISLE_BOSS_IDS, ALL_CONTRACT_BOSS_IDS, MAPS, isMapPointWalkable, resolveMapMove, clampToWalkable, getIsleContractStats, hasAllWorldContracts };
  })();

  // ===== MODULE: bossRoster =====
  __mods['bossRoster'] = (function() {
/**
 * Complete Cuphead Base Campaign Boss Roster:
 * - All 19 Main Bosses across Inkwell Isles I, II, III, and Inkwell Hell
 * - All 9 King Dice Casino Mini-Bosses
 * - All 3 Mausoleum Super Art Challenges
 * Exact Normal-mode HP totals and phase thresholds from Assembly-CSharp.dll.
 */

const BOSS_DEFS = {
  // ==================== INKWELL ISLE I ====================
  veggies: {
    id: 'veggies',
    isle: 'isle1',
    name: 'THE ROOT PACK',
    levelTitle: 'BOTANIC PANIC!',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 900, REGULAR: 1235, EXPERT: 1300 },
    theme: { skyTop: '#85b9c4', skyBot: '#f2cca0', hill: '#6c8d56', floorTop: '#725033', floorBot: '#362214', prop: 'farm' },
    platforms: [],
    phases: [
      { threshold: 1.0, thresholdByMode: { SIMPLE: 1.0, REGULAR: 1.0, EXPERT: 1.0 }, name: 'SAL SPUDDER', form: 'potato', color: '#be854c', pos: [1010, 615], size: [240, 360], quote: '"You\'re just a little tater tot compared to me!"', attack: 'potato_spit' },
      { threshold: 0.7085, thresholdByMode: { SIMPLE: 0.50, REGULAR: 0.7085, EXPERT: 0.6923 }, name: 'OLLIE BULB', form: 'onion', color: '#ebd9c2', pos: [640, 615], size: [260, 310], quote: '"No use crying over spilled milk!"', attack: 'onion_tears', skipOnSimple: true },
      { threshold: 0.3846, thresholdByMode: { SIMPLE: 0.50, REGULAR: 0.3846, EXPERT: 0.3654 }, name: 'CHAUNCEY CHANTENAY', form: 'carrot', color: '#f27c22', pos: [640, 565], size: [240, 360], quote: '"I foresaw your defeat with my mind\'s eye!"', attack: 'carrot_psychic' },
    ],
  },

  slime: {
    id: 'slime',
    isle: 'isle1',
    name: 'GOOPY LE GRANDE',
    levelTitle: 'RUSE OF AN OOZE',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 1000, REGULAR: 1200, EXPERT: 1400 },
    theme: { skyTop: '#72b8a8', skyBot: '#d9ecc9', hill: '#4f8c5a', floorTop: '#5b8242', floorBot: '#2f4520', prop: 'forest' },
    platforms: [],
    phases: [
      { threshold: 1.0, thresholdByMode: { SIMPLE: 1.0, REGULAR: 1.0, EXPERT: 1.0 }, name: 'LITTLE SLIME', form: 'slime_small', color: '#4794ff', pos: [935, 615], size: [145, 145], quote: '"A little slime goes a long, painful way!"', attack: 'slime_bounce', speed: 420, punchRate: 2.8 },
      { threshold: 0.76, thresholdByMode: { SIMPLE: 0.56, REGULAR: 0.76, EXPERT: 0.76 }, name: 'BIG GOOPY', form: 'slime_big', color: '#2b70e8', pos: [900, 615], size: [235, 245], quote: '"Look at the size of my punch!"', attack: 'slime_bounce', speed: 500, punchRate: 2.2 },
      { threshold: 0.31, thresholdByMode: { SIMPLE: 0.0, REGULAR: 0.31, EXPERT: 0.36 }, name: 'TOMBSTONE', form: 'tombstone', color: '#8f96a3', pos: [640, 440], size: [220, 400], quote: '"Rest in pieces, little cup!"', attack: 'tombstone_slam', skipOnSimple: true },
    ],
  },

  blimp: {
    id: 'blimp',
    isle: 'isle1',
    name: 'HILDA BERG',
    levelTitle: "THREATIN' ZEPPELIN",
    mode: 'plane',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 2200, REGULAR: 2600, EXPERT: 3000 },
    theme: { skyTop: '#3e3d75', skyBot: '#e8966b', hill: '#4a4566', floorTop: '#2a2645', floorBot: '#181429', prop: 'clouds' },
    platforms: [],
    phases: [
      { threshold: 1.0, thresholdByMode: { SIMPLE: 1.0, REGULAR: 1.0, EXPERT: 1.0 }, name: 'ZEPPELIN HILDA', form: 'blimp_lady', color: '#c46ae8', pos: [965, 355], size: [240, 240], quote: '"You\'re out of your depth in the clouds!"', attack: 'blimp_p1' },
      { threshold: 0.95, thresholdByMode: { SIMPLE: 0.90, REGULAR: 0.95, EXPERT: 0.95 }, name: 'TAURUS', form: 'taurus', color: '#d9534f', pos: [980, 355], size: [275, 330], quote: '"Feel the fury of the starry bull!"', attack: 'blimp_taurus' },
      { threshold: 0.77, thresholdByMode: { SIMPLE: 0.65, REGULAR: 0.77, EXPERT: 0.80 }, name: 'HILDA STORM', form: 'blimp_lady', color: '#c46ae8', pos: [965, 355], size: [240, 240], quote: '"Can you outfly my twister?!"', attack: 'blimp_tornado' },
      { threshold: 0.64, thresholdByMode: { SIMPLE: 0.45, REGULAR: 0.64, EXPERT: 0.67 }, name: 'CONSTELLATION II', form: 'sagittarius', color: '#8f5fe8', pos: [965, 350], size: [275, 330], quote: '"Written in the stars — and sealed in doom!"', attack: 'blimp_constellation_2' },
      { threshold: 0.46, thresholdByMode: { SIMPLE: 0.20, REGULAR: 0.46, EXPERT: 0.51 }, name: 'TORNADO SQUALL', form: 'blimp_lady', color: '#c46ae8', pos: [965, 355], size: [240, 240], quote: '"The wind turns fierce at high altitude!"', attack: 'blimp_tornado' },
      { threshold: 0.34, thresholdByMode: { SIMPLE: 0.0, REGULAR: 0.34, EXPERT: 0.39 }, name: 'CRESCENT MOON', form: 'moon', color: '#e6d891', pos: [855, 368], size: [420, 620], quote: '"It\'s lights out under the crescent moon!"', attack: 'blimp_moon', skipOnSimple: true },
    ],
  },

  flower: {
    id: 'flower',
    isle: 'isle1',
    name: 'CAGNEY CARNATION',
    levelTitle: 'FLORAL FURY',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 1000, REGULAR: 1300, EXPERT: 1500 },
    theme: { skyTop: '#8cc7db', skyBot: '#f5e2a8', hill: '#66994d', floorTop: '#608c3e', floorBot: '#334d1e', prop: 'meadow' },
    platforms: [
      { x: 205, y: 455, w: 145 },
      { x: 435, y: 455, w: 145 },
      { x: 665, y: 455, w: 145 },
    ],
    phases: [
      { threshold: 1.0, thresholdByMode: { SIMPLE: 1.0, REGULAR: 1.0, EXPERT: 1.0 }, name: 'BLOOMING CAGNEY', form: 'flower_1', color: '#f5b82e', pos: [1035, 625], size: [290, 500], quote: '"Extreme pollination and total domination!"', attack: 'flower_seeds' },
      { threshold: 0.46, thresholdByMode: { SIMPLE: 0.0, REGULAR: 0.46, EXPERT: 0.46 }, name: 'THORNED TERROR', form: 'flower_2', color: '#e67822', pos: [1035, 625], size: [300, 520], quote: '"Watch out for my thorny vines & pollen!"', attack: 'flower_pollen', skipOnSimple: true },
    ],
  },

  frogs: {
    id: 'frogs',
    isle: 'isle1',
    name: 'RIBBY & CROAKS',
    levelTitle: 'CLIP JOINT CALAMITY',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 1400, REGULAR: 1700, EXPERT: 1900 },
    theme: { skyTop: '#312b4d', skyBot: '#8f5d6b', hill: '#453545', floorTop: '#6e4930', floorBot: '#3b2416', prop: 'boat' },
    platforms: [],
    phases: [
      { threshold: 1.0, thresholdByMode: { SIMPLE: 1.0, REGULAR: 1.0, EXPERT: 1.0 }, name: 'TAG-TEAM BOXERS', form: 'frogs_1', color: '#58bd62', pos: [1265, 615], size: [260, 320], quote: '"Float like a lily, sting like a punch!"', attack: 'frogs_gloves' },
      { threshold: 0.76, thresholdByMode: { SIMPLE: 0.61, REGULAR: 0.76, EXPERT: 0.74 }, name: 'FAN & ROLL', form: 'frogs_2', color: '#449e52', pos: [1255, 615], size: [260, 320], quote: '"Blown away by our hurricane gale!"', attack: 'frogs_fan_bounce' },
      { threshold: 0.34, thresholdByMode: { SIMPLE: 0.0, REGULAR: 0.34, EXPERT: 0.35 }, name: 'SLOT MACHINE', form: 'frogs_slot', color: '#d44c3d', pos: [1165, 623], size: [290, 520], quote: '"Pull the lever and pray for a miracle!"', attack: 'frogs_slots', skipOnSimple: true },
    ],
  },

  // ==================== INKWELL ISLE II ====================
  baroness: {
    id: 'baroness',
    isle: 'isle2',
    name: 'BARONESS VON BON BON',
    levelTitle: 'SUGARLAND SHIMMY',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 855, REGULAR: 1125, EXPERT: 1375 },
    theme: { skyTop: '#f5b5d0', skyBot: '#ffe6c7', hill: '#e887ae', floorTop: '#d67898', floorBot: '#8c415c', prop: 'candy' },
    platforms: [{ x: 410, y: 420, w: 185, moveAmp: 120, moveSpeed: 1.4 }],
    phases: [
      { threshold: 1.0, name: 'SUGAR MINIONS', form: 'candy_castle', color: '#ff8fb8', pos: [1030, 615], size: [220, 320], quote: '"My sweet subjects will crush you flat!"', attack: 'candy_minions' },
      { threshold: 0.382, name: 'WALKING WHIPTORIA', form: 'baroness_head', color: '#ff5296', pos: [1020, 615], size: [215, 320], quote: '"Off with your porcelain lid!"', attack: 'baroness_heads', skipOnSimple: true },
    ],
  },

  clown: {
    id: 'clown',
    isle: 'isle2',
    name: 'BEPPI THE CLOWN',
    levelTitle: 'CARNIVAL KERFUFFLE',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 1200, REGULAR: 1550, EXPERT: 1850 },
    theme: { skyTop: '#262b59', skyBot: '#d97268', hill: '#7d3448', floorTop: '#7a523e', floorBot: '#3d2419', prop: 'carnival' },
    platforms: [
      { x: 260, y: 425, w: 150 },
      { x: 640, y: 425, w: 150 },
    ],
    phases: [
      { threshold: 1.0, name: 'BUMPER CAR BEPPI', form: 'clown_car', color: '#ff5247', pos: [980, 615], size: [185, 190], quote: '"Honk-honk! Step right up to a wreck!"', attack: 'clown_charge' },
      { threshold: 0.83, name: 'HELIUM TANK', form: 'clown_helium', color: '#f5b82e', pos: [640, 615], size: [200, 260], quote: '"Have a balloon doggy, kiddo!"', attack: 'clown_balloons' },
      { threshold: 0.63, name: 'CAROUSEL HORSE', form: 'clown_horse', color: '#78b8ff', pos: [970, 365], size: [210, 240], quote: '"Hold onto your horseshoes!"', attack: 'clown_horseshoes' },
      { threshold: 0.45, name: 'SWING CAROUSEL', form: 'clown_swing', color: '#e6497a', pos: [640, 340], size: [250, 280], quote: '"Last ride of the night — penguins away!"', attack: 'clown_penguins', skipOnSimple: true },
    ],
  },

  genie: {
    id: 'genie',
    isle: 'isle2',
    name: 'DJIMMI THE GREAT',
    levelTitle: 'PYRAMID PERIL',
    mode: 'plane',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 2200, REGULAR: 2600, EXPERT: 3000 },
    theme: { skyTop: '#4a3573', skyBot: '#f5b864', hill: '#c98842', floorTop: '#a6682e', floorBot: '#593312', prop: 'desert' },
    platforms: [],
    phases: [
      { threshold: 1.0, name: 'TREASURE CHEST', form: 'genie_1', color: '#4db8ff', pos: [1010, 360], size: [210, 240], quote: '"Three wishes? You\'ll wish you stayed home!"', attack: 'plane_swords_gems' },
      { threshold: 0.85, name: 'OBELISK PILLARS', form: 'genie_pillars', color: '#d4a353', pos: [1040, 360], size: [190, 290], quote: '"Slide through the ancient pillars!"', attack: 'plane_pillars' },
      { threshold: 0.60, name: 'PUPPET CUPHEAD', form: 'genie_puppet', color: '#8b68cc', pos: [1010, 355], size: [210, 250], quote: '"Dance on my strings, little marionette!"', attack: 'plane_homing_stars' },
      { threshold: 0.25, name: 'GIANT DJIMMI', form: 'genie_giant', color: '#3898e6', pos: [1045, 360], size: [240, 340], quote: '"Feel the wrath of a giant pyramid!"', attack: 'plane_pyramid_rings', skipOnSimple: true },
    ],
  },

  dragon: {
    id: 'dragon',
    isle: 'isle2',
    name: 'GRIM MATCHSTICK',
    levelTitle: 'FIERY FROLIC',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 1200, REGULAR: 1700, EXPERT: 1900 },
    theme: { skyTop: '#333b69', skyBot: '#c48372', hill: '#4f4a6b', floorTop: '#4c577d', floorBot: '#292e4a', prop: 'tower' },
    platforms: [
      { x: 180, y: 470, w: 165, moveAmp: 120, moveSpeed: 1.1 },
      { x: 490, y: 360, w: 165, moveAmp: 140, moveSpeed: -1.2 },
      { x: 760, y: 490, w: 165, moveAmp: 110, moveSpeed: 1.3 },
    ],
    phases: [
      { threshold: 1.0, name: 'SKY GUARDIAN', form: 'dragon_1', color: '#78cf59', pos: [1035, 520], size: [220, 320], quote: '"N-n-no hard feelings, pal!"', attack: 'dragon_rings' },
      { threshold: 0.63, name: 'FIRE MARCHERS', form: 'dragon_2', color: '#61b846', pos: [210, 560], size: [195, 290], quote: '"Watch out for my jumping flame babies!"', attack: 'dragon_marchers' },
      { threshold: 0.33, name: 'THREE-HEADED HYDRA', form: 'dragon_3', color: '#4c9933', pos: [1025, 530], size: [245, 330], quote: '"Triple the heads, triple the heat!"', attack: 'dragon_split_fire', skipOnSimple: true },
    ],
  },

  bird: {
    id: 'bird',
    isle: 'isle2',
    name: 'WALLY WARBLES',
    levelTitle: 'AVIARY ACTION',
    mode: 'plane',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 2000, REGULAR: 2400, EXPERT: 2800 },
    theme: { skyTop: '#5ca9d6', skyBot: '#f5e1b8', hill: '#709c5a', floorTop: '#4c753d', floorBot: '#29451e', prop: 'clouds' },
    platforms: [],
    phases: [
      { threshold: 1.0, name: 'CUCKOO HOUSE', form: 'bird_house', color: '#e87846', pos: [1010, 360], size: [215, 240], quote: '"Cuckoo! Time to scramble your eggs!"', attack: 'plane_eggs_feathers' },
      { threshold: 0.75, name: 'WILLY WARBLES', form: 'bird_son', color: '#f5a942', pos: [950, 360], size: [175, 175], quote: '"Junior\'s spiky eggs are spinning!"', attack: 'plane_orbit_eggs' },
      { threshold: 0.52, name: 'STRETCHER WALLY', form: 'bird_stretcher', color: '#c95338', pos: [880, 520], size: [260, 170], quote: '"Nurses! Throw everything in the pantry!"', attack: 'plane_stretcher_toss', skipOnSimple: true },
    ],
  },

  // ==================== INKWELL ISLE III ====================
  bee: {
    id: 'bee',
    isle: 'isle3',
    name: 'RUMOR HONEYBOTTOMS',
    levelTitle: 'HONEYCOMB HERALD',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 1000, REGULAR: 1200, EXPERT: 1400 },
    theme: { skyTop: '#6e451e', skyBot: '#f5be42', hill: '#b87b22', floorTop: '#d4962a', floorBot: '#73480b', prop: 'hive' },
    platforms: [
      { x: 220, y: 455, w: 160, moveAmp: 90, moveSpeed: 1.1 },
      { x: 540, y: 345, w: 165, moveAmp: 110, moveSpeed: -1.1 },
      { x: 840, y: 455, w: 160, moveAmp: 90, moveSpeed: 1.2 },
    ],
    phases: [
      { threshold: 1.0, name: 'SECURITY BEE', form: 'bee_cop', color: '#f5bf38', pos: [1005, 500], size: [185, 220], quote: '"Halt! Unlicensed mug in the hive!"', attack: 'bee_bombs' },
      { threshold: 0.78, name: 'QUEEN RUMOR', form: 'bee_queen', color: '#ffae24', pos: [640, 290], size: [215, 240], quote: '"Bow before the Queen\'s magic shapes!"', attack: 'bee_magic' },
      { threshold: 0.42, name: 'AIRPLANE BEE', form: 'bee_plane', color: '#e6781e', pos: [640, 520], size: [240, 200], quote: '"Fists and buzzsaws at full throttle!"', attack: 'bee_saws', skipOnSimple: true },
    ],
  },

  pirate: {
    id: 'pirate',
    isle: 'isle3',
    name: 'CAPT. BRINEYBEARD',
    levelTitle: "SHOOTIN N' LOOTIN",
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 1000, REGULAR: 1200, EXPERT: 1400 },
    theme: { skyTop: '#4c8cb8', skyBot: '#f2c994', hill: '#2c5c82', floorTop: '#9c6c3e', floorBot: '#4d3017', prop: 'dock' },
    platforms: [],
    phases: [
      { threshold: 1.0, name: 'CAPTAIN & CREW', form: 'pirate_1', color: '#c95642', pos: [1025, 615], size: [210, 270], quote: '"Avast! Meet me shark, squid, and dogfish!"', attack: 'pirate_crew' },
      { threshold: 0.22, name: 'SS BRINEYBEARD', form: 'pirate_ship', color: '#7a482c', pos: [1030, 615], size: [245, 340], quote: '"Me ship itself will swallow ya whole!"', attack: 'pirate_laser', skipOnSimple: true },
    ],
  },

  sally: {
    id: 'sally',
    isle: 'isle3',
    name: 'SALLY STAGEPLAY',
    levelTitle: 'DRAMATIC FANATIC',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 1100, REGULAR: 1400, EXPERT: 1700 },
    theme: { skyTop: '#521b2b', skyBot: '#b8425c', hill: '#3b111c', floorTop: '#8f5232', floorBot: '#422211', prop: 'stage' },
    platforms: [],
    phases: [
      { threshold: 1.0, name: 'ACT I — DIVA', form: 'sally_1', color: '#ff87b8', pos: [995, 615], size: [175, 240], quote: '"My dramatic fan and flying kicks steal the show!"', attack: 'sally_acrobat' },
      { threshold: 0.72, name: 'ACT II — NURSERY', form: 'sally_2', color: '#ffa3c8', pos: [995, 615], size: [185, 250], quote: '"Cue the falling baby bottles!"', attack: 'sally_bottles' },
      { threshold: 0.43, name: 'ACT III — ANGEL', form: 'sally_angel', color: '#ffd978', pos: [640, 285], size: [210, 240], quote: '"Lightning and meteors from heaven above!"', attack: 'sally_meteors' },
      { threshold: 0.14, name: 'FINALE — ROSES', form: 'sally_finale', color: '#ff528e', pos: [990, 465], size: [210, 270], quote: '"Take a final bow under a rain of roses!"', attack: 'sally_roses', skipOnSimple: true },
    ],
  },

  mouse: {
    id: 'mouse',
    isle: 'isle3',
    name: 'WERNER WERMAN',
    levelTitle: 'MURINE CORPS',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 1500, REGULAR: 2000, EXPERT: 2100 },
    theme: { skyTop: '#4a453b', skyBot: '#998971', hill: '#665b4a', floorTop: '#755c42', floorBot: '#382a1c', prop: 'basement' },
    platforms: [],
    phases: [
      { threshold: 1.0, name: 'TIN CAN TANK', form: 'mouse_can', color: '#9e8d77', pos: [1000, 615], size: [200, 230], quote: '"Jawohl! Taste my cherry-bomb catapult!"', attack: 'mouse_tank' },
      { threshold: 0.73, name: 'FLAME SAW', form: 'mouse_broken', color: '#b56e45', pos: [640, 560], size: [215, 230], quote: '"Flamethrowers and spinning bottlecaps!"', attack: 'mouse_flames' },
      { threshold: 0.37, name: 'KATZENWAGEN', form: 'mouse_cat', color: '#5c546e', pos: [640, 390], size: [260, 320], quote: '"Meow! Beware the giant robotic cat!"', attack: 'mouse_cat_claws', skipOnSimple: true },
    ],
  },

  robot: {
    id: 'robot',
    isle: 'isle3',
    name: "DR. KAHL'S ROBOT",
    levelTitle: 'JUNKYARD JIVE',
    mode: 'plane',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 1000, REGULAR: 1400, EXPERT: 1800 },
    theme: { skyTop: '#2e3b47', skyBot: '#7d8a78', hill: '#445059', floorTop: '#333b42', floorBot: '#1c2024', prop: 'junkyard' },
    platforms: [],
    phases: [
      { threshold: 1.0, name: 'ANTENNA / CHEST / BELLY', form: 'robot_1', color: '#7898b5', pos: [1035, 360], size: [220, 340], quote: '"Target antenna, chest, and abdomen systems!"', attack: 'plane_robot_parts' },
      { threshold: 0.90, name: 'FLYING HEAD', form: 'robot_head', color: '#95b2cc', pos: [980, 360], size: [195, 195], quote: '"Detaching cranial unit — dodge the bombs!"', attack: 'plane_homing_bombs' },
      { threshold: 0.80, name: 'MAD INVENTOR GEM', form: 'robot_gem', color: '#e6556c', pos: [1015, 360], size: [220, 260], quote: '"Behold my jewel-powered bullet hell!"', attack: 'plane_gem_spiral', skipOnSimple: true },
    ],
  },

  mermaid: {
    id: 'mermaid',
    isle: 'isle3',
    name: 'CALA MARIA',
    levelTitle: 'HIGH SEAS HI-JINX!',
    mode: 'plane',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 1900, REGULAR: 2500, EXPERT: 3000 },
    theme: { skyTop: '#387ca6', skyBot: '#99e2db', hill: '#296b85', floorTop: '#235e78', floorBot: '#113445', prop: 'ocean' },
    platforms: [],
    phases: [
      { threshold: 1.0, name: 'SEA QUEEN', form: 'mermaid_1', color: '#5bd4d4', pos: [1020, 380], size: [225, 330], quote: '"Pufferfish and pirate ghosts, attack!"', attack: 'plane_sea_critters' },
      { threshold: 0.55, name: 'MEDUSA GORGON', form: 'mermaid_2', color: '#42b89c', pos: [1020, 380], size: [225, 330], quote: '"One look at my gaze turns you to stone!"', attack: 'plane_gorgon_gaze' },
      { threshold: 0.30, name: 'FLOATING SKULL', form: 'mermaid_3', color: '#7ee6ca', pos: [1005, 360], size: [220, 260], quote: '"Swim through the coral cavern alive!"', attack: 'plane_skull_bubbles', skipOnSimple: true },
    ],
  },

  train: {
    id: 'train',
    isle: 'isle3',
    name: 'PHANTOM EXPRESS',
    levelTitle: 'RAILROAD WRATH',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 1130, REGULAR: 1150, EXPERT: 1150 },
    theme: { skyTop: '#1b1838', skyBot: '#5c4b8a', hill: '#2e2652', floorTop: '#403854', floorBot: '#1c1829', prop: 'rails' },
    platforms: [{ x: 240, y: 545, w: 190, handcar: true }],
    phases: [
      { threshold: 1.0, name: 'BLIND SPECTER', form: 'train_specter', color: '#8f69cc', pos: [1030, 560], size: [215, 320], quote: '"All aboard the ghost train!"', attack: 'train_eyes' },
      { threshold: 0.63, name: 'CONDUCTOR SKELETON', form: 'train_skeleton', color: '#d4ccb8', pos: [640, 380], size: [215, 260], quote: '"Mind the skeleton hands on the tracks!"', attack: 'train_hands' },
      { threshold: 0.348, name: 'LOLLIPOP GHOULS', form: 'train_ghouls', color: '#61d9c4', pos: [980, 355], size: [230, 220], quote: '"Double trouble from twin caboose ghouls!"', attack: 'train_ghouls' },
      { threshold: 0.174, name: 'HEAD OF THE TRAIN', form: 'train_engine', color: '#e65a3e', pos: [1010, 535], size: [240, 340], quote: '"Parry my tail-light to expose the boiler!"', attack: 'train_engine' },
    ],
  },

  // ==================== INKWELL HELL ====================
  kingdice: {
    id: 'kingdice',
    isle: 'hell',
    name: 'KING DICE',
    levelTitle: 'ALL BETS ARE OFF!',
    mode: 'diceboard',
    rewardCoins: 0,
    goalTime: 180,
    hpByMode: { SIMPLE: 600, REGULAR: 600, EXPERT: 750 },
    theme: { skyTop: '#3b1540', skyBot: '#8f306b', hill: '#591c48', floorTop: '#6e2845', floorBot: '#330e1e', prop: 'casino' },
    platforms: [],
    phases: [
      { threshold: 1.0, name: 'KING DICE', form: 'king_dice', color: '#9e5ce6', pos: [640, 440], size: [230, 300], quote: '"You\'re playing with the big boss now — dodge my Card Parade!"', attack: 'king_dice_cards' },
    ],
  },

  devil: {
    id: 'devil',
    isle: 'hell',
    name: 'THE DEVIL',
    levelTitle: 'ONE HELL OF A TIME',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 150,
    hpByMode: { SIMPLE: 1250, REGULAR: 1900, EXPERT: 2100 },
    theme: { skyTop: '#240b09', skyBot: '#942318', hill: '#4f120d', floorTop: '#591914', floorBot: '#210604', prop: 'hell' },
    platforms: [],
    phases: [
      { threshold: 1.0, name: 'DEVIL ON HIS THRONE', form: 'devil_1', color: '#d93829', pos: [995, 565], size: [230, 340], quote: '"Anyone foolish enough to cross me ends up in hot water!"', attack: 'devil_throne' },
      { threshold: 0.65, name: 'GIANT UNDERWORLD HEAD', form: 'devil_2', color: '#b52218', pos: [640, 420], size: [260, 340], quote: '"Leap across the abyss — dodge my axes & bombs!"', attack: 'devil_pit_eyes', skipOnSimple: true },
      { threshold: 0.35, name: 'DEMONIC HANDS & HENCHMEN', form: 'devil_3', color: '#8f170f', pos: [640, 380], size: [255, 320], quote: '"My minions will drag you down!"', attack: 'devil_hands', skipOnSimple: true },
      { threshold: 0.10, name: 'FINAL TEARDOWN', form: 'devil_4', color: '#73100a', pos: [640, 360], size: [230, 290], quote: '"No more tricks — face my burning tears!"', attack: 'devil_tears', skipOnSimple: true },
    ],
  },

  // ==================== KING DICE'S 9 CASINO MINI-BOSSES ====================
  kd_booze: {
    id: 'kd_booze',
    isle: 'hell',
    name: 'THE TIPSY TROOP',
    levelTitle: 'CASINO SPACE 1',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 60,
    hpByMode: { SIMPLE: 500, REGULAR: 500, EXPERT: 500 },
    theme: { skyTop: '#331236', skyBot: '#822d60', hill: '#4a1b47', floorTop: '#632645', floorBot: '#2e0e1e', prop: 'casino' },
    platforms: [],
    phases: [{ threshold: 1.0, name: 'BOOZE TRIO', form: 'kd_booze', color: '#d49a4a', pos: [1015, 615], size: [215, 250], quote: '"Have a nightcap on the house!"', attack: 'kd_booze' }],
  },
  kd_chips: {
    id: 'kd_chips',
    isle: 'hell',
    name: 'CHIPS BETTIGAN',
    levelTitle: 'CASINO SPACE 2',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 60,
    hpByMode: { SIMPLE: 450, REGULAR: 450, EXPERT: 575 },
    theme: { skyTop: '#331236', skyBot: '#822d60', hill: '#4a1b47', floorTop: '#632645', floorBot: '#2e0e1e', prop: 'casino' },
    platforms: [],
    phases: [{ threshold: 1.0, name: 'STACKED CHIPS', form: 'kd_chips', color: '#e04f4f', pos: [1020, 615], size: [175, 290], quote: '"Cash in your chips, chump!"', attack: 'kd_chips' }],
  },
  kd_cigar: {
    id: 'kd_cigar',
    isle: 'hell',
    name: 'MR. WHEEZY',
    levelTitle: 'CASINO SPACE 3',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 60,
    hpByMode: { SIMPLE: 700, REGULAR: 700, EXPERT: 850 },
    theme: { skyTop: '#331236', skyBot: '#822d60', hill: '#4a1b47', floorTop: '#632645', floorBot: '#2e0e1e', prop: 'casino' },
    platforms: [],
    phases: [{ threshold: 1.0, name: 'MR. WHEEZY', form: 'kd_cigar', color: '#a86b3a', pos: [1025, 615], size: [190, 270], quote: '"Smoke rings and flying ash!"', attack: 'kd_cigar' }],
  },
  kd_domino: {
    id: 'kd_domino',
    isle: 'hell',
    name: 'PIP AND DOT',
    levelTitle: 'CASINO SPACE 4',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 60,
    hpByMode: { SIMPLE: 600, REGULAR: 600, EXPERT: 750 },
    theme: { skyTop: '#331236', skyBot: '#822d60', hill: '#4a1b47', floorTop: '#632645', floorBot: '#2e0e1e', prop: 'casino' },
    platforms: [],
    phases: [{ threshold: 1.0, name: 'PIP & DOT', form: 'kd_domino', color: '#f2ead8', pos: [1010, 615], size: [185, 250], quote: '"Double-six means double trouble!"', attack: 'kd_domino' }],
  },
  kd_rabbit: {
    id: 'kd_rabbit',
    isle: 'hell',
    name: 'HOPUS POCUS',
    levelTitle: 'CASINO SPACE 5',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 60,
    hpByMode: { SIMPLE: 700, REGULAR: 700, EXPERT: 850 },
    theme: { skyTop: '#331236', skyBot: '#822d60', hill: '#4a1b47', floorTop: '#632645', floorBot: '#2e0e1e', prop: 'casino' },
    platforms: [],
    phases: [{ threshold: 1.0, name: 'HOPUS POCUS', form: 'kd_rabbit', color: '#ded5ec', pos: [1010, 540], size: [195, 270], quote: '"Abracadabra — dodge my magic skull rings!"', attack: 'kd_rabbit' }],
  },
  kd_horse: {
    id: 'kd_horse',
    isle: 'hell',
    name: 'PHEAR LAP',
    levelTitle: 'CASINO SPACE 6',
    mode: 'plane',
    rewardCoins: 0,
    goalTime: 60,
    hpByMode: { SIMPLE: 1000, REGULAR: 1000, EXPERT: 1200 },
    theme: { skyTop: '#241438', skyBot: '#6b326e', hill: '#3b1847', floorTop: '#4a1f4d', floorBot: '#210a24', prop: 'casino' },
    platforms: [],
    phases: [{ threshold: 1.0, name: 'PHEAR LAP', form: 'kd_horse', color: '#c4b8d9', pos: [1000, 360], size: [215, 250], quote: '"First past the finish post — dead or alive!"', attack: 'plane_horse_gifts' }],
  },
  kd_roulette: {
    id: 'kd_roulette',
    isle: 'hell',
    name: 'PIROULETTA',
    levelTitle: 'CASINO SPACE 7',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 60,
    hpByMode: { SIMPLE: 650, REGULAR: 650, EXPERT: 800 },
    theme: { skyTop: '#331236', skyBot: '#822d60', hill: '#4a1b47', floorTop: '#632645', floorBot: '#2e0e1e', prop: 'casino' },
    platforms: [{ x: 380, y: 450, w: 170 }, { x: 750, y: 450, w: 170 }],
    phases: [{ threshold: 1.0, name: 'PIROULETTA', form: 'kd_roulette', color: '#d94c5a', pos: [995, 615], size: [195, 260], quote: '"Red or black — spin into my marbles!"', attack: 'kd_roulette' }],
  },
  kd_eightball: {
    id: 'kd_eightball',
    isle: 'hell',
    name: 'MANGOSTAN',
    levelTitle: 'CASINO SPACE 8',
    mode: 'ground',
    rewardCoins: 0,
    goalTime: 60,
    hpByMode: { SIMPLE: 600, REGULAR: 600, EXPERT: 750 },
    theme: { skyTop: '#331236', skyBot: '#822d60', hill: '#4a1b47', floorTop: '#632645', floorBot: '#2e0e1e', prop: 'casino' },
    platforms: [],
    phases: [{ threshold: 1.0, name: 'MANGOSTAN', form: 'kd_eightball', color: '#292930', pos: [990, 440], size: [210, 210], quote: '"Corner pocket — chalk up your defeat!"', attack: 'kd_eightball' }],
  },
  kd_memory: {
    id: 'kd_memory',
    isle: 'hell',
    name: 'MR. CHIMES',
    levelTitle: 'CASINO SPACE 9',
    mode: 'plane',
    rewardCoins: 0,
    goalTime: 60,
    hpByMode: { SIMPLE: 800, REGULAR: 800, EXPERT: 1000 },
    theme: { skyTop: '#241438', skyBot: '#6b326e', hill: '#3b1847', floorTop: '#4a1f4d', floorBot: '#210a24', prop: 'casino' },
    platforms: [],
    phases: [{ threshold: 1.0, name: 'MR. CHIMES', form: 'kd_memory', color: '#d99e4c', pos: [1000, 360], size: [210, 240], quote: '"Clang-clang! Match the cards if you dare!"', attack: 'plane_chimes' }],
  },

  // ==================== TUTORIAL ====================
  tutorial: {
    id: 'tutorial',
    isle: 'isle1',
    name: 'TUTORIAL',
    levelTitle: "ELDER KETTLE'S STUDIO",
    mode: 'tutorial',
    rewardCoins: 0,
    goalTime: 90,
    hpByMode: { SIMPLE: 100, REGULAR: 100, EXPERT: 100 },
    theme: { skyTop: '#e8e0cf', skyBot: '#d6ccb8', hill: '#b8ae99', floorTop: '#9c927d', floorBot: '#6b6252', prop: 'tutorial' },
    platforms: [],
    phases: [{ threshold: 1.0, name: 'STUDIO COURSE', form: 'tutorial_target', color: '#d98a3c', pos: [2040, 615], size: [140, 140], quote: '"Practice jumping, dashing, and parrying!"', attack: 'tutorial' }],
  },

  // ==================== MAUSOLEUMS (PARRY CHALLENGES) ====================
  mausoleum_1: {
    id: 'mausoleum_1',
    isle: 'isle1',
    name: 'MAUSOLEUM I',
    levelTitle: 'LEGENDARY CHALICE — SUPER ART I',
    mode: 'mausoleum',
    unlockSuper: 'super_beam',
    targetGhosts: 16,
    rewardCoins: 0,
    goalTime: 90,
    hpByMode: { SIMPLE: 16, REGULAR: 16, EXPERT: 16 },
    theme: { skyTop: '#1c243b', skyBot: '#405078', hill: '#293452', floorTop: '#566480', floorBot: '#262f40', prop: 'mausoleum' },
    platforms: [],
    phases: [{ threshold: 1.0, name: 'SPECTER WAVE I', form: 'urn', color: '#7ee6ff', pos: [640, 615], size: [110, 140], quote: '"A ghost reached the Legendary Chalice\'s Urn!"', attack: 'mausoleum_wave_1' }],
  },
  mausoleum_2: {
    id: 'mausoleum_2',
    isle: 'isle2',
    name: 'MAUSOLEUM II',
    levelTitle: 'LEGENDARY CHALICE — SUPER ART II',
    mode: 'mausoleum',
    unlockSuper: 'super_invincible',
    targetGhosts: 20,
    rewardCoins: 0,
    goalTime: 90,
    hpByMode: { SIMPLE: 20, REGULAR: 20, EXPERT: 20 },
    theme: { skyTop: '#261e3d', skyBot: '#5e4382', hill: '#382a54', floorTop: '#63537d', floorBot: '#2d233d', prop: 'mausoleum' },
    platforms: [],
    phases: [{ threshold: 1.0, name: 'SPECTER WAVE II', form: 'urn', color: '#ffe066', pos: [640, 615], size: [110, 140], quote: '"A ghost reached the Legendary Chalice\'s Urn!"', attack: 'mausoleum_wave_2' }],
  },
  mausoleum_3: {
    id: 'mausoleum_3',
    isle: 'isle3',
    name: 'MAUSOLEUM III',
    levelTitle: 'LEGENDARY CHALICE — SUPER ART III',
    mode: 'mausoleum',
    unlockSuper: 'super_ghost',
    targetGhosts: 24,
    rewardCoins: 0,
    goalTime: 90,
    hpByMode: { SIMPLE: 24, REGULAR: 24, EXPERT: 24 },
    theme: { skyTop: '#162b33', skyBot: '#387570', hill: '#22474a', floorTop: '#4d7375', floorBot: '#1f3638', prop: 'mausoleum' },
    platforms: [],
    phases: [{ threshold: 1.0, name: 'SPECTER WAVE III', form: 'urn', color: '#b89eff', pos: [640, 615], size: [110, 140], quote: '"A ghost reached the Legendary Chalice\'s Urn!"', attack: 'mausoleum_wave_3' }],
  },

  // ==================== INKWELL ISLE I RUN 'N' GUN ====================
  forest_follies: {
    id: 'forest_follies',
    isle: 'isle1',
    name: 'FOREST FOLLIES',
    levelTitle: 'FOREST FOLLIES',
    mode: 'run_and_gun',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 100, REGULAR: 100, EXPERT: 100 },
    theme: { skyTop: '#8cc7db', skyBot: '#f5e2a8', hill: '#4b7d42', floorTop: '#5b8242', floorBot: '#2f4520', prop: 'forest' },
    platforms: [],
    phases: [{ threshold: 1.0, name: 'ACORN MAKER', form: 'rng_acorn_maker', color: '#6dbf4b', pos: [5450, 340], size: [180, 220], quote: '"Lost in the woods, little mug?!"', attack: 'none' }],
  },
  treetop_trouble: {
    id: 'treetop_trouble',
    isle: 'isle1',
    name: 'TREETOP TROUBLE',
    levelTitle: 'TREETOP TROUBLE',
    mode: 'run_and_gun',
    rewardCoins: 0,
    goalTime: 120,
    hpByMode: { SIMPLE: 100, REGULAR: 100, EXPERT: 100 },
    theme: { skyTop: '#568c72', skyBot: '#d9ecc9', hill: '#3b6647', floorTop: '#6e4e32', floorBot: '#382515', prop: 'forest' },
    platforms: [],
    phases: [{ threshold: 1.0, name: 'GIANT DRAGONFLY', form: 'rng_dragonfly', color: '#4ea854', pos: [5500, 320], size: [210, 190], quote: '"Buzz off my treetops!"', attack: 'none' }],
  },
};

const KING_DICE_MINI_LIST = [
  'kd_booze',
  'kd_chips',
  'kd_cigar',
  'kd_domino',
  'kd_rabbit',
  'kd_horse',
  'kd_roulette',
  'kd_eightball',
  'kd_memory',
];

    return { BOSS_DEFS, KING_DICE_MINI_LIST };
  })();

  // ===== MODULE: sfx =====
  __mods['sfx'] = (function() {
/**
 * Procedural 1930s Cartoon Web Audio SFX Engine
 * Safe against autoplay blocks, muteable, and cleanly disposed on unmount().
 */

function createSfxEngine() {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, endFreq, dur, type = 'square', gainVal = 0.08, delay = 0) {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(25, endFreq), now + dur);
    }
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainVal, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  return {
    unlock() {
      ensureCtx();
    },
    setMuted(m) {
      muted = !!m;
    },
    isMuted() {
      return muted;
    },
    shoot(weaponId) {
      if (weaponId === 'spread') tone(480, 260, 0.045, 'triangle', 0.05);
      else if (weaponId === 'homing') tone(660, 880, 0.05, 'sine', 0.045);
      else if (weaponId === 'bouncer') tone(220, 140, 0.08, 'triangle', 0.07);
      else if (weaponId === 'charge') tone(740, 240, 0.12, 'sawtooth', 0.09);
      else if (weaponId === 'boomerang') tone(520, 680, 0.06, 'triangle', 0.055);
      else if (weaponId === 'plane_bomb') tone(190, 95, 0.09, 'triangle', 0.07);
      else tone(560, 320, 0.04, 'square', 0.035);
    },
    jump() {
      tone(240, 560, 0.11, 'sine', 0.08);
    },
    dash() {
      tone(420, 130, 0.14, 'sawtooth', 0.06);
    },
    shrink() {
      tone(680, 920, 0.06, 'sine', 0.05);
    },
    parry() {
      tone(660, 1320, 0.09, 'triangle', 0.11);
      tone(990, 1760, 0.12, 'sine', 0.09, 0.04);
    },
    ex() {
      tone(220, 880, 0.22, 'sawtooth', 0.09);
      tone(440, 1180, 0.2, 'triangle', 0.07, 0.05);
    },
    superBeam() {
      tone(130, 620, 0.45, 'sawtooth', 0.11);
      tone(260, 920, 0.5, 'square', 0.07, 0.08);
    },
    hit() {
      tone(190, 75, 0.22, 'sawtooth', 0.12);
    },
    bossPop() {
      tone(320, 90, 0.16, 'triangle', 0.09);
    },
    swap() {
      tone(520, 780, 0.07, 'sine', 0.06);
    },
    coin() {
      tone(987, 1318, 0.08, 'sine', 0.09);
      tone(1318, 1760, 0.12, 'sine', 0.08, 0.07);
    },
    buy() {
      tone(440, 660, 0.08, 'triangle', 0.09);
      tone(660, 880, 0.12, 'triangle', 0.09, 0.08);
    },
    pageTurn() {
      tone(320, 520, 0.06, 'sine', 0.05);
    },
    diceRoll() {
      tone(260, 440, 0.06, 'square', 0.05);
      tone(380, 560, 0.06, 'square', 0.05, 0.07);
    },
    devilLaugh() {
      tone(280, 180, 0.14, 'sawtooth', 0.08, 0);
      tone(250, 150, 0.14, 'sawtooth', 0.08, 0.16);
      tone(220, 120, 0.2, 'sawtooth', 0.09, 0.32);
    },
    devilSlam() {
      tone(140, 45, 0.25, 'sawtooth', 0.12);
    },
    fireWhoosh() {
      tone(200, 480, 0.3, 'triangle', 0.08);
    },
    cheering() {
      tone(523, 784, 0.15, 'triangle', 0.08, 0);
      tone(659, 988, 0.2, 'triangle', 0.08, 0.1);
    },
    knockout() {
      tone(523.25, 523.25, 0.12, 'triangle', 0.11, 0);
      tone(659.25, 659.25, 0.12, 'triangle', 0.11, 0.1);
      tone(783.99, 783.99, 0.14, 'triangle', 0.11, 0.2);
      tone(1046.5, 1046.5, 0.35, 'triangle', 0.12, 0.32);
    },
    close() {
      if (ctx) {
        const c = ctx;
        ctx = null;
        c.close().catch(() => {});
      }
    },
  };
}

    return { createSfxEngine };
  })();

  // ===== MODULE: isle1Bosses =====
  __mods['isle1Bosses'] = (function() {
/**
 * 1:1 Inkwell Isle I Boss Controllers (Botanic Panic!, Ruse of an Ooze,
 * Threatenin' Zeppelin, Floral Fury, Clip Joint Calamity).
 * Driven at fixed 60Hz by combatEngine.js; rendered via custom fields by renderer.js.
 */

const { WORLD_W, WORLD_H, GROUND_Y, FIXED_DT, clamp, lerp, randRange, randInt, } = __mods['constants'];
function rectsOverlap(ax, ay, aw, ah, bx, by, bw, bh) {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}

function circleRectOverlap(cx, cy, cr, rx, ry, rw, rh) {
  const nx = clamp(cx, rx, rx + rw);
  const ny = clamp(cy, ry, ry + rh);
  const dx = cx - nx;
  const dy = cy - ny;
  return dx * dx + dy * dy <= cr * cr;
}

function distToSegSq(px, py, ax, ay, bx, by) {
  const vx = bx - ax;
  const vy = by - ay;
  const l2 = vx * vx + vy * vy;
  const t = l2 > 1e-6 ? clamp(((px - ax) * vx + (py - ay) * vy) / l2, 0, 1) : 0;
  const qx = ax + t * vx;
  const qy = ay + t * vy;
  return (px - qx) ** 2 + (py - qy) ** 2;
}

function pickNextAbility(c, bagKey, pool) {
  if (!Array.isArray(c[bagKey]) || c[bagKey].length === 0) {
    const arr = pool.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = randInt(0, i);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (c[`${bagKey}_last`] && arr.length > 1 && arr[0] === c[`${bagKey}_last`]) {
      [arr[0], arr[arr.length - 1]] = [arr[arr.length - 1], arr[0]];
    }
    c[bagKey] = arr;
  }
  const choice = c[bagKey].shift();
  c[`${bagKey}_last`] = choice;
  return choice;
}

function initIsle1BossState(b) {
  if (!b || b.def.isle !== 'isle1') return;
  const id = b.def.id;
  b.custom = {
    id,
    animOverride: null,
    animSpeed: 1.0,
    animPingPong: false,
    formOverride: null,
    faceDir: -1, // -1 left, +1 right
    actors: [],
    hazards: [],
    slotPlatforms: [],
    effects: [],
  };

  if (id === 'veggies') {
    b.custom.carrotPattern = 0; // alternates homing bombs & third-eye rings
    b.custom.carrotEyeActive = 0;
    b.custom.carrotBeamQueue = [];
    b.custom.crying = false;
    b.custom.onionPauseTimer = 0;
  } else if (id === 'slime') {
    b.custom.slimePhase = 'idle';
    b.custom.jumpIdx = 0;
    b.custom.jumpsRemaining = 4;
    b.custom.groundWait = 0.25;
    b.custom.morphTimer = 0;
    b.custom.questionMarks = [];
    b.custom.tombDir = -1;
    b.custom.tombTimer = 2.6;
    b.custom.tombSmashState = 'intro_drop'; // intro_drop | slide | telegraph | slam | hold
    b.custom.tombStateTimer = 0;
    b.custom.tombGroundFx = 0;
  } else if (id === 'blimp') {
    b.custom.constellationChoice =
      b.diffKey === 'EXPERT'
        ? 'sagittarius'
        : b.diffKey === 'SIMPLE'
          ? 'gemini'
          : (Math.random() < 0.5 ? 'sagittarius' : 'gemini');
    b.custom.activeAttackOverride = null;
    b.custom.haCount = 0;
    b.custom.blimpPhaseTimer = 0.8;
    b.custom.enemySpawnTimer = 1.4;
    b.custom.taurusState = 'idle'; // idle | windup | charge
    b.custom.taurusAttacking = false;
    b.custom.taurusFrameIdx = 0;
    b.custom.taurusTimer = 1.8;
    b.custom.tornadoCooldown = 1.6;
    b.custom.geminiOrb = null;
    b.custom.geminiIncantTimer = 0;
    b.custom.saggTimer = 1.4;
    b.custom.moonState = 'idle'; // idle | anticipation | extended | retract
    b.custom.moonStateTimer = 1.7;
    b.custom.moonFrameIdx = 0;
    b.custom.moonUfoTimer = 0.35;
    b.custom.moonStarTimer = 1.1;
    b.custom.moonAttackTimer = 0;
    b.custom.ufoCounter = 0;
    b.custom.starCounter = 0;
  } else if (id === 'flower') {
    b.custom.p1Step = 0;
    b.custom.p1Timer = 0.9;
    b.custom.laserPattern = ['T', 'B', 'B', 'T', 'B', 'B'];
    b.custom.laserIdx = 0;
    b.custom.lungeState = null; // { row: 'top'|'bottom', state: 'charge'|'active'|'retract', timer, dur }
    b.custom.lungeFrameIdx = 0;
    b.custom.seedQueue = [];
    b.custom.boomerangFired = false;
    b.custom.p2FloorTelegraph = 1.1; // gives player ~1.1s warning to hop onto platforms
    b.custom.p2VineTimer = 1.8;
    b.custom.p2PollenTimer = 1.4;
    b.custom.p2PollenPink = false;
    b.custom.vineHands = []; // { x, y, w, h, state: 'grow'|'active'|'retract', timer, dur, progress }
  } else if (id === 'frogs') {
    b.custom.ribby = { x: 1095, y: GROUND_Y, dir: -1, anim: 'frogs.shortfrog_idle', timer: 0.9, frameIdx: null, hidden: false };
    b.custom.croaks = { x: 1265, y: GROUND_Y, dir: -1, anim: 'frogs.tallfrog_idle', timer: 1.5 };
    b.custom.waiter = { active: false, x: 1380, speed: 155, cooldown: randRange(1.2, 3.8) };
    b.custom.ribbyShotQueue = [];
    b.custom.croaksFireflyQueue = [];
    b.custom.p1Turn = 'ribby';
    b.custom.p2SetupDone = false;
    b.custom.rollProgress = 0;
    b.custom.rollState = 'charge';
    b.custom.rollTimer = 0.50;
    b.custom.rollElapsed = 0;
    b.custom.rollDone = false;
    b.custom.fanWindTimer = 0;
    b.custom.clapSide = 1;
    b.custom.slot = {
      state: 'coin_spit', // morphing | coin_spit | arm_lowering | waiting_lever | spinning | active
      timer: randRange(2.6, 3.2),
      dur: 2.9,
      coinTimer: 0.8,
      mode: 'tiger', // tiger | snake | bull
      reels: ['?', '?', '?'],
      spawnTimer: 0.4,
      spawnCount: 0,
      leverY: 623 - 273,
      hatchOpen: false,
    };
  }
}

function onIsle1BossPhaseChange(b) {
  if (!b || b.def.isle !== 'isle1' || !b.custom) return;
  const c = b.custom;
  c.animOverride = null;
  c.formOverride = null;
  c.hazards = [];
  c.slotPlatforms = [];

  if (b.def.id === 'veggies') {
    c.crying = false;
    c.carrotBeamQueue = [];
  } else if (b.def.id === 'slime') {
    c.actors = [];
    c.questionMarks = [];
    if (b.currentPhase.form === 'slime_big') {
      c.slimePhase = 'idle';
      c.morphTimer = 1.65;
      c.animOverride = 'slime.morph';
      c.questionMarks = [
        { ox: -78, oy: -215, key: 'slime.a_slime_question_mark', parried: false },
        { ox: 0, oy: -255, key: 'slime.b_slime_question_mark', parried: false },
        { ox: 78, oy: -215, key: 'slime.c_slime_question_mark', parried: false },
      ];
      c.jumpsRemaining = 3;
      c.groundWait = 0.45;
      b.vx = 0;
      b.vy = 0;
      b.y = GROUND_Y;
    } else if (b.currentPhase.form === 'tombstone') {
      c.morphTimer = 0;
      c.tombSmashState = 'intro_drop';
      c.tombStateTimer = 0.24;
      c.tombMinSlide = 1.4;
      c.tombFrameIdx = undefined;
      c.tombSmashTriggered = false;
      c.tombDir = -1;
      b.x = 640;
      b.y = -120;
      b.vx = 0;
      b.vy = 0;
    }
  } else if (b.def.id === 'blimp') {
    c.geminiOrb = null;
    c.geminiIncantTimer = 0;
    c.taurusAttacking = false;
    c.taurusState = 'idle';
    c.taurusFrameIdx = 0;
    c.taurusTimer = 1.35;
    c.moonAttackTimer = 0;
    c.moonState = 'idle';
    c.moonStateTimer = 1.5;
    c.moonFrameIdx = 0;
    c.activeAttackOverride = null;
    if (b.currentPhase.attack === 'blimp_taurus') {
      if (b.diffKey === 'EXPERT') {
        // Official Cuphead rule: Taurus form is NOT used in Expert mode
        c.formOverride = 'gemini';
        c.activeAttackOverride = 'blimp_gemini';
        b.currentPhase.name = 'GEMINI TWINS';
        b.currentPhase.quote = '"Two faces see double — and strike in 360 degrees!"';
      } else {
        // Regular/Simple: always Taurus for first transformation
        c.formOverride = 'taurus';
      }
    } else if (b.currentPhase.attack === 'blimp_constellation_2') {
      const form = b.diffKey === 'EXPERT'
        ? 'sagittarius'
        : b.diffKey === 'SIMPLE'
          ? 'gemini'
          : (c.constellationChoice || 'sagittarius');
      c.formOverride = form;
      c.activeAttackOverride = form === 'gemini' ? 'blimp_gemini' : 'blimp_sagittarius';
      b.currentPhase.name = form === 'gemini' ? 'GEMINI TWINS' : 'SAGITTARIUS';
      b.currentPhase.quote = form === 'gemini'
        ? '"Two faces see double — and strike in 360 degrees!"'
        : '"My constellation arrows never miss!"';
    }
    if (b.currentPhase.form === 'moon') {
      c.actors = [];
      c.moonState = 'idle';
      c.moonStateTimer = 1.6;
      c.moonUfoTimer = 0.25;
      c.moonStarTimer = 1.0;
    }
  } else if (b.def.id === 'flower') {
    c.actors = [];
    c.seedQueue = [];
    c.lungeState = null;
    c.lungeFrameIdx = 0;
    c.vineHands = [];
    c.p2FloorTelegraph = 1.15;
    c.p2VineTimer = 1.8;
    c.p2PollenTimer = 1.2;
  } else if (b.def.id === 'frogs') {
    c.actors = [];
    c.ribbyShotQueue = [];
    c.croaksFireflyQueue = [];
    if (b.currentPhase.form === 'frogs_2') {
      c.p2SetupDone = false;
      c.rollDone = false;
      c.rollProgress = 0;
      c.rollState = 'charge';
      c.rollTimer = 0.50;
      c.rollElapsed = 0;
      c.ribby.x = 1095;
      c.ribby.dir = -1;
      c.ribby.hidden = false;
      c.ribby.frameIdx = 0;
      c.croaks.x = 1265;
      c.ribby.anim = 'frogs.shortfrog_roll';
      c.croaks.anim = 'frogs.tallfrog_idle';
    } else if (b.currentPhase.form === 'frogs_slot') {
      b.x = 1165;
      b.y = 623;
      b.vx = 0;
      b.vy = 0;
      c.ribby.x = 205;
      c.ribby.hidden = false;
      c.ribby.frameIdx = null;
      c.croaks.x = 1255;
      c.slot = {
        state: 'morphing',
        timer: 1.2,
        dur: 1.2,
        coinTimer: 0.7,
        mode: 'tiger',
        reels: ['?', '?', '?'],
        spawnTimer: 0.35,
        spawnCount: 0,
        leverY: b.y - 273,
        hatchOpen: false,
      };
    }
  }
}

function isIsle1BossInvulnerable(b) {
  if (!b || b.def.id !== 'frogs' || !b.custom?.slot) return false;
  if (b.currentPhase.form !== 'frogs_slot') return false;
  const st = b.custom.slot.state;
  return st === 'morphing' || st === 'coin_spit' || st === 'arm_lowering' || st === 'waiting_lever' || st === 'spinning';
}

function tryParryIsle1Special(ctx, b, p, hb) {
  if (!b || b.def.isle !== 'isle1' || !b.custom) return null;
  if (b.def.id === 'slime' && b.custom.morphTimer > 0 && Array.isArray(b.custom.questionMarks)) {
    for (const qm of b.custom.questionMarks) {
      if (qm.parried) continue;
      const qx = b.x + qm.ox;
      const qy = GROUND_Y + qm.oy;
      if (circleRectOverlap(qx, qy, 46, hb.x - 16, hb.y - 16, hb.w + 32, hb.h + 32)) {
        qm.parried = true;
        ctx.spawnParticles(qx, qy, '#ff59cc', 14, 320, 8, 0.32);
        return { parried: true, countForScore: true };
      }
    }
  }
  if (b.def.id === 'frogs' && b.currentPhase.form === 'frogs_slot') {
    const sl = b.custom.slot;
    if (sl && sl.state === 'waiting_lever') {
      // Exact measured pink boxing-glove crank center on tallfrog_slotman_arm_loop_01: (-555.6, -272.7) from pivot
      const lx = b.x - 556;
      const ly = b.y - 273;
      if (circleRectOverlap(lx, ly, 86, hb.x - 20, hb.y - 20, hb.w + 40, hb.h + 40)) {
        sl.state = 'spinning';
        sl.timer = 1.15;
        sl.dur = 1.15;
        sl.hatchOpen = false;
        sl.mode = pickNextAbility(b.custom, 'slotModeBag', ['tiger', 'snake', 'bull']);
        const label = sl.mode === 'bull' ? 'BISON' : sl.mode.toUpperCase();
        sl.reels = [label, label, label];
        b.custom.animOverride = 'frogs.tallfrog_slotman_attack_transition';
        ctx.spawnParticles(lx, ly, '#ff59cc', 16, 360, 8, 0.35);
        ctx.spawnFloatText(lx, ly - 36, `${label} SLOTS!`, '#ffe066');
        // Official Cuphead rule: triggering the Slot Machine lever does NOT add to parry score!
        return { parried: true, countForScore: false };
      }
    }
  }
  return null;
}

function stepActorsAndHazards(ctx, b, p, phb) {
  const c = b.custom;
  if (!c) return;

  // Step custom destructible actors (Zeppelings, Stars, Fireflies, Flower Seed Plants)
  for (let i = c.actors.length - 1; i >= 0; i--) {
    const a = c.actors[i];
    a.age = (a.age || 0) + FIXED_DT;
    if (a.hurtFlash > 0) a.hurtFlash = Math.max(0, a.hurtFlash - FIXED_DT);

    if (typeof a.update === 'function') {
      const keep = a.update(a, ctx, b, p);
      if (keep === false) {
        c.actors.splice(i, 1);
        continue;
      }
    } else {
      a.x += (a.vx || 0) * FIXED_DT;
      a.y += (a.vy || 0) * FIXED_DT;
    }

    if (a.x < -160 || a.x > WORLD_W + 160 || a.y < -160 || a.y > WORLD_H + 140) {
      c.actors.splice(i, 1);
      continue;
    }

    if (a.damagesPlayer !== false && circleRectOverlap(a.x, a.y, (a.r || 20) - 4, phb.x, phb.y, phb.w, phb.h)) {
      ctx.damagePlayer(b.currentPhase.quote);
      if (a.destroyOnPlayerHit) {
        ctx.spawnParticles(a.x, a.y, '#c8ff8c', 8, 220, 6, 0.28);
        c.actors.splice(i, 1);
        continue;
      }
    }
  }

  // Check active transient/periodic hazards
  for (let i = c.hazards.length - 1; i >= 0; i--) {
    const h = c.hazards[i];
    if (h.life !== undefined) {
      h.life -= FIXED_DT;
      if (h.life <= 0) {
        c.hazards.splice(i, 1);
        continue;
      }
    }
    if (h.active === false) continue;
    let hit = false;
    if (h.kind === 'rect') {
      hit = rectsOverlap(h.x, h.y, h.w, h.h, phb.x, phb.y, phb.w, phb.h);
    } else if (h.kind === 'circle') {
      hit = circleRectOverlap(h.x, h.y, h.r, phb.x, phb.y, phb.w, phb.h);
    } else if (h.kind === 'line') {
      const cx = phb.cx;
      const cy = phb.cy;
      const rad = (Math.min(phb.w, phb.h) * 0.45) + (h.r || 10);
      hit = distToSegSq(cx, cy, h.x1, h.y1, h.x2, h.y2) <= rad * rad;
    }
    if (hit) {
      ctx.damagePlayer(b.currentPhase.quote);
    }
  }
}

// ==================== 1. BOTANIC PANIC! (VEGGIES) ====================
function updateVeggies(ctx, b, p) {
  const c = b.custom;
  const form = b.currentPhase.form;
  const isSimple = b.diffKey === 'SIMPLE';
  const isExpert = b.diffKey === 'EXPERT';
  const spdMult = isSimple ? 0.85 : isExpert ? 1.25 : 1.0;

  if (form === 'potato') {
    c.animOverride = null;
    // Potato's body itself hurts if touched, while leaving x > 1098 safe behind him
    c.hazards = [{ kind: 'rect', x: b.x - 74, y: b.y - 210, w: 148, h: 205 }];
    if (b.attackSync) return;
    b.attackTimer -= FIXED_DT;
    if (b.attackTimer > 0) return;

    b.burstShots += 1;
    const maxShots = isSimple ? 3 : 4;
    const isWorm = b.burstShots === maxShots;
    const baseDur = isSimple ? 1.15 : isExpert ? 0.72 : 0.92;
    const shotDur = Math.max(0.66, baseDur - b.burstLeft * 0.08);
    ctx.scheduleSyncedAttack(b, shotDur, 0.50, () => {
      ctx.spawnEB({
        kind: isWorm ? 'worm' : 'dirt',
        x: b.x - 108,
        y: GROUND_Y - 46,
        vx: (isSimple ? -600 : isExpert ? -1000 : -700),
        vy: 0,
        r: 26,
        parryable: isWorm,
        color: isWorm ? '#ff6ee0' : '#a86a38',
      });
      if (ctx.trails) {
        ctx.trails.push({ kind: 'potatoSpitFx', x: b.x - 118, y: GROUND_Y - 56, life: 0.42, maxLife: 0.42 });
      }
    });
    if (b.burstShots >= maxShots) {
      b.burstShots = 0;
      b.burstLeft += 1;
      b.attackTimer = b.burstLeft >= 3
        ? (b.burstLeft = 0, isSimple ? randRange(1.3, 1.7) : isExpert ? randRange(0.55, 0.80) : randRange(0.95, 1.25))
        : randRange(0.58, 0.82);
    } else {
      b.attackTimer = 0.08;
    }
  } else if (form === 'onion') {
    c.hazards = [{ kind: 'rect', x: b.x - 78, y: b.y - 215, w: 156, h: 210 }];
    if (!b.onionTriggered) {
      b.continuousAttack = false;
      c.crying = false;
      b.onionHappyTimer += FIXED_DT;
      c.animOverride = b.onionHappyTimer >= 4.2 ? 'veggies.veggie_onion_bashful' : 'veggies.veggie_onion_idle';
      if (b.onionHappyTimer >= 6.0) {
        ctx.triggerSecretRadish();
        ctx.dealBossDamage(b.hp * 0.45, false, false);
      }
      return;
    }
    if (c.onionPauseTimer > 0) {
      c.onionPauseTimer -= FIXED_DT;
      b.continuousAttack = false;
      c.crying = false;
      c.animOverride = 'veggies.veggie_onion_idle';
      return;
    }
    b.continuousAttack = true;
    c.crying = true;
    c.animOverride = 'veggies.veggie_onion_cry';
    b.burstLeft += FIXED_DT;
    b.attackTimer -= FIXED_DT;
    if (b.attackTimer <= 0) {
      b.burstShots += 1;
      // Alternating left and right sides so player can always weave
      const onLeft = b.burstShots % 2 === 1;
      const lane = onLeft ? randRange(75, b.x - 135) : randRange(b.x + 135, WORLD_W - 75);
      const isPink = b.burstShots % 4 === 0;
      ctx.spawnEB({
        kind: 'tear',
        x: lane,
        y: -24,
        vx: 0,
        vy: (isExpert ? 700 : 580) * spdMult,
        r: 18,
        parryable: isPink,
        color: isPink ? '#ff64d8' : '#7ae2ff',
      });
      b.attackTimer = isExpert ? randRange(0.26, 0.34) : randRange(0.36, 0.48);
      if (b.burstLeft >= 3.2) {
        b.burstLeft = 0;
        c.crying = false;
        c.onionPauseTimer = randRange(1.2, 1.7);
      }
    }
  } else if (form === 'carrot') {
    c.hazards = [];
    c.crying = false;
    if (c.carrotEyeActive > 0) c.carrotEyeActive = Math.max(0, c.carrotEyeActive - FIXED_DT);

    // Step sequential 5-ring third-eye beam queue (VeggiesLevelCarrot.cs rings_cr)
    if (c.carrotBeamQueue.length > 0) {
      const q = c.carrotBeamQueue[0];
      q.timer -= FIXED_DT;
      if (q.timer <= 0) {
        ctx.spawnEB({
          kind: 'ring',
          x: b.x,
          y: b.y - 325,
          vx: Math.cos(q.ang) * 760 * spdMult,
          vy: Math.sin(q.ang) * 760 * spdMult,
          r: 20,
          parryable: false,
          color: '#d970ff',
        });
        q.count -= 1;
        q.timer = 0.10;
        if (q.count <= 0) c.carrotBeamQueue.shift();
      }
    }

    if (c.carrotEyeActive > 0 || c.carrotBeamQueue.length > 0) {
      c.animOverride = 'veggies.veggie_carrot_shoot_body';
    } else if (!b.attackSync) {
      c.animOverride = 'veggies.veggie_carrot_idle';
    }

    if (b.attackSync) return;
    b.attackTimer -= FIXED_DT;
    if (b.attackTimer > 0) return;

    const carrotChoice = pickNextAbility(c, 'carrotBag', ['homing', 'beam']);
    if (carrotChoice === 'homing') {
      // Homing mini-carrots salvo (shootable mini carrots dropping from sky)
      c.animOverride = 'veggies.veggie_carrot_idle';
      ctx.scheduleSyncedAttack(b, 0.85, 0.45, () => {
        for (let k = 0; k < (isExpert ? 4 : 3); k++) {
          ctx.spawnHomingMinion(randRange(140, 1140), -30 - k * 45, 240 * spdMult, 4, '#f27c22');
        }
      }, { animKeyOverride: 'veggies.veggie_carrot_idle' });
      b.attackTimer = isExpert ? randRange(1.55, 1.95) : randRange(2.0, 2.5);
    } else {
      // Psychic third-eye 5-ring straight laser stream along locked aim angle
      c.carrotEyeActive = 1.35;
      ctx.scheduleSyncedAttack(b, 0.92, 0.48, () => {
        const curAng = Math.atan2((p.y - 52) - (b.y - 382), p.x - b.x);
        c.carrotBeamQueue.push({ ang: curAng, count: 5, timer: 0 });
      }, { animKeyOverride: 'veggies.veggie_carrot_shoot_body' });
      b.attackTimer = isExpert ? randRange(1.35, 1.75) : randRange(1.8, 2.25);
    }
  }
}

// ==================== 2. RUSE OF AN OOZE (SLIME) ====================
function updateSlime(ctx, b, p) {
  const c = b.custom;
  const form = b.currentPhase.form;
  const isSimple = b.diffKey === 'SIMPLE';
  const isExpert = b.diffKey === 'EXPERT';
  const spdMult = isExpert ? 1.18 : isSimple ? 0.86 : 1.0;

  if (form === 'slime_small' || form === 'slime_big') {
    const isBig = form === 'slime_big';
    const pref = isBig ? 'slime.lg_slime_' : 'slime.';
    const punchAnim = isBig ? 'slime.lg_slime_punch' : 'slime.punch';
    const bodyW = isBig ? 235 : 140;
    const bodyH = isBig ? 265 : 140;
    c.hazards = [{ kind: 'rect', x: b.x - bodyW / 2, y: b.y - bodyH, w: bodyW, h: bodyH }];

    if (isBig && c.morphTimer > 0) {
      c.morphTimer = Math.max(0, c.morphTimer - FIXED_DT);
      b.vx = 0;
      b.vy = 0;
      b.y = GROUND_Y;
      c.animOverride = 'slime.morph';
      if (c.morphTimer <= 0) {
        c.questionMarks = [];
        c.animOverride = null;
      }
      return;
    }

    if (b.attackSync) {
      // Exact visual sync: pullback windup in first frames, giant boxing glove extends ONLY on peak punch frames!
      const totalF = isBig ? 19 : 16;
      const fIdx = Math.min(totalF - 1, Math.floor((b.attackSync.elapsed / Math.max(0.01, b.attackSync.duration)) * totalF));
      c.punchFrameIdx = fIdx;
      const isExtended = isBig ? (fIdx >= 14 && fIdx <= 17) : (fIdx >= 9 && fIdx <= 11);
      if (isExtended) {
        const reach = isBig ? 305 : 225;
        const punchX = c.faceDir > 0 ? b.x : b.x - reach;
        // Ground-to-head gap: glove sits at standing head height so crouching Cuphead ducks cleanly underneath!
        c.hazards.push({
          kind: 'rect',
          x: punchX,
          y: GROUND_Y - (isBig ? 178 : 134),
          w: reach,
          h: isBig ? 114 : 72,
        });
      }
      b.vx = 0;
      b.y = GROUND_Y;
      return;
    }
    c.punchFrameIdx = 0;

    if (b.y < GROUND_Y || b.vy < 0) {
      // Expert falls faster & jumps with higher vertical acceleration than Regular; Simple uses consistent single arc
      const baseGrav = c.curJumpGrav || (isBig ? 2350 : 2150);
      const effGrav = isExpert ? (b.vy < 0 ? baseGrav * 1.24 : baseGrav * 1.52) : baseGrav;
      b.vy += effGrav * FIXED_DT;
      b.x += b.vx * FIXED_DT;
      if (b.x <= 125) {
        b.x = 125;
        // Hit edge while ascending -> bounce off in opposite direction; while descending -> drop straight down!
        if (b.vy < 0) {
          b.vx = Math.abs(b.vx);
          c.faceDir = 1;
        } else {
          b.vx = 0;
        }
      } else if (b.x >= WORLD_W - 125) {
        b.x = WORLD_W - 125;
        if (b.vy < 0) {
          b.vx = -Math.abs(b.vx);
          c.faceDir = -1;
        } else {
          b.vx = 0;
        }
      }
      b.y += b.vy * FIXED_DT;
      c.animOverride = b.vy < 0 ? `${pref}air_up` : `${pref}air_down`;
      c.animSpeed = 0.65;
      if (b.y >= GROUND_Y) {
        b.y = GROUND_Y;
        b.vy = 0;
        b.vx = 0;
        const baseDelay = isSimple ? (isBig ? 0.50 : 0.42) : isExpert ? 0.04 : (isBig ? 0.30 : 0.22);
        const mixupExtra = !isSimple && Math.random() < 0.22 ? (isExpert ? 0.22 : 0.42) : 0;
        c.groundWait = baseDelay + mixupExtra;
        ctx.spawnParticles(b.x, GROUND_Y, '#d7ecf7', isBig ? 10 : 6, 220, 7, 0.28);
        c.jumpsRemaining -= 1;
      }
    } else {
      b.vx = 0;
      c.groundWait -= FIXED_DT;
      c.animOverride = isBig ? 'slime.lg_slime_idle' : 'slime.jump';
      c.animPingPong = isBig;
      if (c.groundWait <= 0) {
        const distToPlayer = Math.abs(p.x - b.x);
        if (c.jumpsRemaining <= 0 && distToPlayer < (isBig ? 365 : 295)) {
          c.faceDir = p.x >= b.x ? 1 : -1;
          c.jumpsRemaining = randInt(3, 5);
          const punchDur = isBig ? (isExpert ? 0.86 : 0.98) : (isExpert ? 0.78 : 0.88);
          ctx.scheduleSyncedAttack(b, punchDur, 0.72, () => {
            ctx.spawnParticles(b.x + c.faceDir * 115, GROUND_Y - 100, '#6ec2ff', 8, 220, 7, 0.25);
          }, { animKeyOverride: punchAnim });
          return;
        }
        if (c.jumpsRemaining < 0) c.jumpsRemaining = 0;
        if (b.x < 220) c.faceDir = 1;
        else if (b.x > WORLD_W - 220) c.faceDir = -1;
        else if (Math.random() < 0.48) c.faceDir = p.x >= b.x ? 1 : -1;

        if (isSimple) {
          // Simple mode: single consistent jump pattern
          c.curJumpGrav = 2050;
          b.vy = isBig ? -1020 : -970;
          b.vx = c.faceDir * 375;
        } else {
          // Two distinct jumps: randomized low bounce vs high bounce
          const highJump = Math.random() < 0.5;
          c.curJumpGrav = isBig ? 2350 : 2150;
          const rawVy = highJump ? (isBig ? -1210 : -1140) : (isBig ? -960 : -900);
          b.vy = rawVy * (isExpert ? 1.12 : 1.0);
          b.vx = c.faceDir * (highJump ? 455 : 435) * spdMult;
        }
      }
    }
  } else if (form === 'tombstone') {
    // Official SlimeLevelTombstone.cs: onGroundY = 440 (reaches top of screen!), moveSpeed = 950 Reg / 1050 Exp!
    const TOMB_Y = 440;
    c.animPingPong = false;
    c.hazards = [];
    if (c.tombGroundFx > 0) c.tombGroundFx = Math.max(0, c.tombGroundFx - FIXED_DT);

    if (c.tombSmashState === 'intro_drop') {
      b.vx = 0;
      c.animOverride = 'slime.tomb_fall';
      c.tombFrameIdx = undefined;
      b.y = Math.min(TOMB_Y, b.y + 3200 * FIXED_DT);
      if (b.y >= TOMB_Y) {
        b.y = TOMB_Y;
        ctx.addShake(11, 0.35);
        ctx.spawnParticles(b.x, GROUND_Y, '#c9c4b8', 18, 340, 10, 0.45);
        c.tombGroundFx = 0.5;
        c.tombSmashState = 'slide';
        c.tombStateTimer = isExpert ? randRange(1.5, 2.8) : randRange(2.0, 3.4);
        c.tombMinSlide = 1.4;
        c.tombDir = p.x >= b.x ? 1 : -1;
      }
    } else if (c.tombSmashState === 'slide') {
      b.y = TOMB_Y;
      const slideSpd = isExpert ? 1050 : 950;
      b.vx = c.tombDir * slideSpd;
      b.x += b.vx * FIXED_DT;
      if (b.x <= 195) { b.x = 195; c.tombDir = 1; }
      else if (b.x >= WORLD_W - 195) { b.x = WORLD_W - 195; c.tombDir = -1; }
      c.animOverride = c.tombDir < 0 ? 'slime.tomb_lt_move' : 'slime.tomb_rt_move';
      c.tombFrameIdx = undefined;
      c.tombStateTimer -= FIXED_DT;
      c.tombMinSlide = Math.max(0, (c.tombMinSlide || 0) - FIXED_DT);
      if (c.tombStateTimer <= 0 || (c.tombMinSlide <= 0 && Math.abs(b.x - p.x) < 110)) {
        c.tombSmashState = 'windup';
        c.tombStateTimer = 0.17;
        c.tombStateDur = 0.17;
        c.tombSmashTriggered = false;
        b.vx = 0;
      }
    } else if (c.tombSmashState === 'windup') {
      b.vx = 0;
      b.y = TOMB_Y;
      c.animOverride = 'slime.tomb_smash';
      const frac = clamp(1 - c.tombStateTimer / Math.max(0.01, c.tombStateDur || 0.17), 0, 0.999);
      c.tombFrameIdx = Math.min(3, Math.floor(frac * 4));
      c.tombStateTimer -= FIXED_DT;
      if (c.tombStateTimer <= 0) {
        c.tombSmashState = 'pre_hold';
        c.tombStateDur = 0.35;
        c.tombStateTimer = 0.35;
      }
    } else if (c.tombSmashState === 'pre_hold') {
      b.vx = 0;
      b.y = TOMB_Y;
      c.animOverride = 'slime.tomb_smash';
      const frac = clamp(1 - c.tombStateTimer / Math.max(0.01, c.tombStateDur || 0.35), 0, 0.999);
      c.tombFrameIdx = 4 + Math.min(3, Math.floor(frac * 4));
      c.tombStateTimer -= FIXED_DT;
      if (c.tombStateTimer <= 0) {
        c.tombSmashState = 'smash';
        c.tombStateDur = 0.22;
        c.tombStateTimer = 0.22;
        c.tombSmashTriggered = false;
      }
    } else if (c.tombSmashState === 'smash') {
      b.vx = 0;
      b.y = TOMB_Y;
      c.animOverride = 'slime.tomb_smash';
      const frac = clamp(1 - c.tombStateTimer / Math.max(0.01, c.tombStateDur || 0.22), 0, 0.999);
      c.tombFrameIdx = 8 + Math.min(3, Math.floor(frac * 4));
      if (!c.tombSmashTriggered) {
        c.tombSmashTriggered = true;
        ctx.addShake(11, 0.28);
        ctx.spawnParticles(b.x, GROUND_Y, '#c9c4b8', 20, 360, 10, 0.42);
        c.tombGroundFx = 0.45;
      }
      c.hazards = [{ kind: 'rect', x: b.x - 210, y: GROUND_Y - 220, w: 420, h: 225 }];
      c.tombStateTimer -= FIXED_DT;
      if (c.tombStateTimer <= 0) {
        c.tombSmashState = 'recover';
        c.tombStateDur = 0.18;
        c.tombStateTimer = 0.18;
      }
    } else if (c.tombSmashState === 'recover') {
      b.vx = 0;
      b.y = TOMB_Y;
      c.animOverride = 'slime.tomb_smash';
      const frac = clamp(1 - c.tombStateTimer / Math.max(0.01, c.tombStateDur || 0.18), 0, 0.999);
      c.tombFrameIdx = 12 + Math.min(2, Math.floor(frac * 3));
      c.tombStateTimer -= FIXED_DT;
      if (c.tombStateTimer <= 0) {
        c.tombSmashState = 'slide';
        c.tombFrameIdx = undefined;
        c.tombStateTimer = isExpert ? randRange(1.5, 2.8) : randRange(2.0, 3.4);
        c.tombMinSlide = 1.4;
        c.tombDir = p.x >= b.x ? 1 : -1;
      }
    }
  }
}

// ==================== 3. THREATIN' ZEPPELIN (BLIMP) ====================
function spawnZeppeling(ctx, b, isGreen, spdMult) {
  const startY = randRange(125, 565);
  const stopX = randRange(880, 1080);
  const c = b.custom;
  const pref = isGreen ? 'b' : 'a';
  c.actors.push({
    kind: isGreen ? 'zeppeling_green' : 'zeppeling_purple',
    animKey: `flyingblimp.${pref}_blimp_enemy_idle`,
    x: WORLD_W + 70,
    y: startY,
    vx: -(isGreen ? 700 : 805),
    vy: 0,
    r: 36,
    hp: 10,
    stopX,
    zState: 'enter', // enter | shoot | turn | exit
    zTimer: 0,
    fired: false,
    onKilled(a) {
      const pieces = ['a', 'b', 'c', 'd', 'e'];
      for (const pLetter of pieces) {
        c.actors.push({
          kind: 'zepp_piece',
          animKey: `flyingblimp.${pref}_blimp_enemy_piece_${pLetter}`,
          x: a.x + randRange(-18, 18),
          y: a.y + randRange(-18, 18),
          vx: randRange(-180, 180),
          vy: randRange(-320, -90),
          rot: randRange(0, Math.PI * 2),
          vRot: randRange(-8, 8),
          r: 12,
          hp: 1,
          indestructible: true,
          damagesPlayer: false,
          update(pc) {
            pc.vy += 1350 * FIXED_DT;
            pc.x += pc.vx * FIXED_DT;
            pc.y += pc.vy * FIXED_DT;
            pc.rot += pc.vRot * FIXED_DT;
            return pc.y < WORLD_H + 110;
          },
        });
      }
    },
    update(a, helper, boss, player) {
      if (a.zState === 'enter') {
        a.x += a.vx * FIXED_DT;
        a.y += Math.sin(a.age * 4.2) * 32 * FIXED_DT;
        if (a.x <= a.stopX) {
          a.x = a.stopX;
          a.vx = 0;
          a.zState = 'shoot';
          a.zTimer = 0.50;
          a.animKey = `flyingblimp.${pref}_blimp_enemy_attack`;
        }
      } else if (a.zState === 'shoot') {
        a.zTimer -= FIXED_DT;
        if (!a.fired && a.zTimer <= 0.25) {
          a.fired = true;
          if (isGreen) {
            // Green Zeppeling: 3 Simple / 4 Regular / 5 Expert bullets, ALWAYS BLACK (never pink!)
            const angles = boss.diffKey === 'SIMPLE'
              ? [-150, 180, 150]
              : boss.diffKey === 'EXPERT'
                ? [-140, -160, 180, 160, 140]
                : [-145, -170, 170, 145];
            for (const deg of angles) {
              const rad = (deg * Math.PI) / 180;
              helper.spawnEB({
                kind: 'blimp_bullet',
                x: a.x - 28,
                y: a.y,
                vx: Math.cos(rad) * 430 * spdMult,
                vy: Math.sin(rad) * 430 * spdMult,
                r: 14,
                parryable: false,
              });
            }
          } else {
            // Purple Zeppeling: 1 aimed bullet at player, either black or pink parryable
            const ang = Math.atan2(player.y - a.y, player.x - a.x);
            helper.spawnEB({
              kind: 'blimp_bullet',
              x: a.x - 28,
              y: a.y,
              vx: Math.cos(ang) * 490 * spdMult,
              vy: Math.sin(ang) * 490 * spdMult,
              r: 15,
              parryable: Math.random() < 0.38,
            });
          }
        }
        if (a.zTimer <= 0) {
          a.zState = 'turn';
          a.zTimer = 0.24;
          a.animKey = `flyingblimp.${pref}_blimp_enemy_turn`;
        }
      } else if (a.zState === 'turn') {
        a.zTimer -= FIXED_DT;
        if (a.zTimer <= 0) {
          a.zState = 'exit';
          a.vx = 820;
          a.animKey = `flyingblimp.${pref}_blimp_enemy_idle`;
        }
      } else if (a.zState === 'exit') {
        a.x += a.vx * FIXED_DT;
        return a.x < WORLD_W + 130;
      }
      return true;
    },
  });
}

function updateBlimp(ctx, b, p) {
  const c = b.custom;
  const atk = c.activeAttackOverride || b.currentPhase.attack;
  const isExpert = b.diffKey === 'EXPERT';
  const isSimple = b.diffKey === 'SIMPLE';
  const spdMult = isExpert ? 1.2 : isSimple ? 0.85 : 1.0;

  b.vx = 0;
  c.hazards = [];
  if (atk !== 'blimp_taurus' && atk !== 'blimp_moon') {
    // Authentic LevelProperties.FlyingBlimp.Move.pathSpeed (4.2 Simple / 5.0 Regular / 5.1 Expert, loopSize 82)
    const pathSpeed = isExpert ? 5.1 : isSimple ? 4.2 : 5.0;
    b.y = b.baseY + Math.sin(b.animTimer * pathSpeed) * 145;
    b.x = b.baseX + Math.cos(b.animTimer * (pathSpeed * 0.52)) * 82;
  }

  // Zeppelings spawn across lady phases + constellation phases
  if (atk === 'blimp_p1' || atk === 'blimp_tornado' || atk === 'blimp_constellation_2' || atk === 'blimp_gemini' || atk === 'blimp_sagittarius') {
    c.enemySpawnTimer -= FIXED_DT;
    if (c.enemySpawnTimer <= 0) {
      c.enemySpawnTimer = isExpert ? 2.4 : 3.2;
      spawnZeppeling(ctx, b, Math.random() < 0.45, spdMult);
    }
  }

  if (atk === 'blimp_p1' || atk === 'blimp_tornado') {
    c.animOverride = null;
    if (b.attackSync) return;
    c.blimpPhaseTimer -= FIXED_DT;
    if (c.blimpPhaseTimer <= 0) {
      const stormChoice = atk === 'blimp_tornado' ? pickNextAbility(c, 'stormBag', ['ha', 'ha', 'tornado']) : 'ha';
      if (stormChoice === 'tornado') {
        ctx.scheduleSyncedAttack(b, 0.90, 0.48, () => {
          c.actors.push({
            kind: 'tornado',
            animKey: 'flyingblimp.tornado_attack',
            x: b.x - 115,
            y: b.y,
            vx: -310 * spdMult,
            vy: 0,
            r: 74,
            hp: 999,
            indestructible: true,
            update(a, _h, _b, player) {
              a.x += a.vx * FIXED_DT;
              a.vy = clamp((player.y - a.y) * 2.2, -240, 240);
              a.y += a.vy * FIXED_DT;
              return a.x > -120;
            },
          });
        }, { animKeyOverride: 'flyingblimp.blimp_tornado' });
        c.blimpPhaseTimer = isExpert ? randRange(1.25, 1.65) : randRange(1.5, 2.0);
        return;
      }
      c.haCount += 1;
      const isPink = c.haCount % 3 === 0;
      ctx.scheduleSyncedAttack(b, 0.80, 0.44, () => {
        const ang = Math.atan2(p.y - b.y, p.x - b.x);
        ctx.spawnEB({
          kind: 'ha',
          x: b.x - 90,
          y: b.y - 10,
          vx: Math.cos(ang) * 530 * spdMult,
          vy: Math.sin(ang) * 530 * spdMult,
          r: 18,
          parryable: isPink,
          color: isPink ? '#ff64d8' : '#a86ee8',
        });
      }, { animKeyOverride: 'flyingblimp.blimp_shoot' });
      c.blimpPhaseTimer = isExpert ? randRange(1.15, 1.55) : randRange(1.5, 2.0);
    }
  } else if (atk === 'blimp_taurus') {
    c.animOverride = null;
    c.taurusTimer -= FIXED_DT;
    if (c.taurusState === 'idle') {
      c.taurusAttacking = false;
      c.taurusFrameIdx = 0;
      b.x = b.baseX;
      b.y = lerp(b.y, clamp(p.y, 130, 580), FIXED_DT * 2.4);
      c.hazards.push({ kind: 'rect', x: b.x - 105, y: b.y - 120, w: 220, h: 240 });
      if (c.taurusTimer <= 0) {
        // Taurus stops moving for a brief moment before fast jab
        c.taurusState = 'windup';
        c.taurusTimer = 0.32;
        ctx.spawnParticles(b.x - 115, b.y + 12, '#fff5cc', 6, 180, 7, 0.25);
      }
    } else if (c.taurusState === 'windup') {
      c.taurusAttacking = false;
      c.taurusFrameIdx = 0;
      c.animOverride = 'flyingblimp.taurus_idle';
      c.hazards.push({ kind: 'rect', x: b.x - 105, y: b.y - 120, w: 220, h: 240 });
      if (c.taurusTimer <= 0) {
        c.taurusState = 'charge';
        const dur = 0.88; // 21 frames @ 24 FPS authentic fast jab
        ctx.scheduleSyncedAttack(b, dur, 0.45, () => {}, { animKeyOverride: 'flyingblimp.taurus_attack' });
        c.taurusTimer = dur;
      }
    } else if (c.taurusState === 'charge') {
      c.taurusAttacking = true;
      const dur = b.attackSync ? b.attackSync.duration : 0.88;
      const elapsed = b.attackSync ? b.attackSync.elapsed : 0;
      const fIdx = Math.min(20, Math.floor((elapsed / Math.max(0.01, dur)) * 21));
      c.taurusFrameIdx = fIdx;
      const reachByFrame = [
        105, 105, 105, 105, 105, 105, 105, // frames 0..6: windup (body only!)
        350, 620, 820, 960, 1055, 1055, 1019, 955, // frames 7..14: fast full-screen jab!
        105, 105, 105, 105, 105, 105, // frames 15..20: retract (safe)
      ];
      const visReach = (reachByFrame[fIdx] || 105) * 1.0;
      if (fIdx >= 7 && fIdx <= 14) {
        const hx = Math.max(4, b.x - visReach);
        c.hazards.push({
          kind: 'rect',
          x: hx,
          y: b.y - 72,
          w: (b.x + 65) - hx,
          h: 144,
        });
      } else {
        c.hazards.push({ kind: 'rect', x: b.x - 105, y: b.y - 120, w: 220, h: 240 });
      }
      if (c.taurusTimer <= 0) {
        c.taurusState = 'idle';
        c.taurusAttacking = false;
        c.taurusFrameIdx = 0;
        c.taurusTimer = isSimple ? randRange(3.2, 4.4) : randRange(2.6, 3.6);
      }
    }
  } else if (atk === 'blimp_constellation_2' || atk === 'blimp_gemini' || atk === 'blimp_sagittarius') {
    const form = atk === 'blimp_gemini' ? 'gemini' : atk === 'blimp_sagittarius' ? 'sagittarius' : (c.formOverride || 'sagittarius');
    if (form === 'gemini') {
      c.animOverride = c.geminiIncantTimer > 0 ? 'flyingblimp.gemini_a_attack' : 'flyingblimp.gemini_idle';
      if (c.geminiIncantTimer > 0) {
        c.geminiIncantTimer -= FIXED_DT;
        if (c.geminiIncantTimer <= 0) {
          // Spawn swirling vortex on the PLAYER'S side of the screen
          const rotDur = isExpert ? 3.1 : isSimple ? 4.8 : 4.1;
          c.geminiOrb = {
            x: clamp(p.x + randRange(-75, 75), 210, 560),
            y: clamp(p.y + randRange(-65, 65), 175, 535),
            angle: Math.random() * Math.PI * 2,
            dir: Math.random() < 0.5 ? 1 : -1,
            age: 0,
            warmup: 0.72,
            rotDur,
            rotProgress: 0,
            shotAccum: 0,
          };
        }
      } else if (!c.geminiOrb && !b.attackSync) {
        c.saggTimer -= FIXED_DT;
        if (c.saggTimer <= 0) {
          c.geminiIncantTimer = 0.85;
          c.saggTimer = isExpert ? 1.6 : 2.3;
        }
      }
      if (c.geminiOrb) {
        const go = c.geminiOrb;
        go.age += FIXED_DT;
        if (go.age >= go.warmup && go.rotProgress < Math.PI * 2) {
          const dAng = ((Math.PI * 2) / go.rotDur) * FIXED_DT;
          go.angle += go.dir * dAng;
          go.rotProgress += dAng;
          go.shotAccum += FIXED_DT;
          if (go.shotAccum >= 0.068) {
            go.shotAccum -= 0.068;
            ctx.spawnEB({
              kind: 'gemini_bullet',
              x: go.x + Math.cos(go.angle) * 42,
              y: go.y + Math.sin(go.angle) * 42,
              vx: Math.cos(go.angle) * 440 * spdMult,
              vy: Math.sin(go.angle) * 440 * spdMult,
              r: 14,
              parryable: false,
              color: '#ff94ea',
            });
          }
        }
        // Disappears right after making 1 complete 360-degree rotation
        if (go.rotProgress >= Math.PI * 2) {
          c.geminiOrb = null;
        }
      }
    } else {
      // Sagittarius: giant arrow + trio of shootable homing blue stars (HP = 8/10/10; longer homing on Expert)
      if (b.attackSync) return;
      c.saggTimer -= FIXED_DT;
      if (c.saggTimer <= 0) {
        const starHp = isSimple ? 8 : 10;
        const starLife = isExpert ? 10.5 : 6.4;
        const turnRate = isExpert ? 2.85 : 2.15;
        ctx.scheduleSyncedAttack(b, 0.95, 0.55, () => {
          ctx.spawnEB({
            kind: 'sagg_arrow',
            x: b.x - 105,
            y: b.y,
            vx: -880 * spdMult,
            vy: 0,
            r: 20,
            parryable: false,
            color: '#9ee8ff',
          });
          for (let k = -1; k <= 1; k++) {
            c.actors.push({
              kind: 'sagg_star',
              animKey: 'flyingblimp.sagg_star',
              x: b.x - 120,
              y: b.y + k * 75,
              vx: -260 * spdMult,
              vy: k * 95,
              r: 22,
              hp: starHp,
              update(a, _h, _b, player) {
                const ang = Math.atan2(player.y - a.y, player.x - a.x);
                a.vx = lerp(a.vx, Math.cos(ang) * 285 * spdMult, FIXED_DT * turnRate);
                a.vy = lerp(a.vy, Math.sin(ang) * 285 * spdMult, FIXED_DT * turnRate);
                a.x += a.vx * FIXED_DT;
                a.y += a.vy * FIXED_DT;
                return a.age < starLife;
              },
            });
          }
        }, { animKeyOverride: 'flyingblimp.sagg_attack' });
        c.saggTimer = isExpert ? 1.9 : 2.5;
      }
    }
  } else if (atk === 'blimp_moon') {
    // Crescent Moon: fills right ~55% of screen (b.x=855, b.y=368); nose SAFE to touch; shorter UFO warn; more stars!
    b.x = 855;
    b.y = 368;
    c.moonStateTimer -= FIXED_DT;
    if (c.moonState === 'idle') {
      c.animOverride = 'flyingblimp.blimp_moon_idle';
      c.moonFrameIdx = 0;
      c.hazards.push({ kind: 'rect', x: 830, y: 95, w: 390, h: 530 });
      if (c.moonStateTimer <= 0) {
        c.moonState = 'anticipation';
        c.moonStateTimer = 0.50;
      }
    } else if (c.moonState === 'anticipation') {
      c.animOverride = 'flyingblimp.blimp_moon_attack';
      const pFrac = clamp(1 - c.moonStateTimer / 0.50, 0, 0.999);
      c.moonFrameIdx = Math.min(10, Math.floor(pFrac * 11));
      c.hazards.push({ kind: 'rect', x: 830, y: 95, w: 390, h: 530 });
      if (c.moonStateTimer <= 0) {
        c.moonState = 'extended';
        c.moonStateTimer = isExpert ? 7.8 : 6.8;
      }
    } else if (c.moonState === 'extended') {
      c.animOverride = 'flyingblimp.blimp_moon_attack';
      c.moonFrameIdx = 12 + (Math.floor(stateBgOrTimer(b) * 14) % 8);
      // Extended psychotic face/chin hurts ONLY here (pointed nose tip stays OUTSIDE hitbox!)
      c.hazards.push({ kind: 'rect', x: 495, y: 245, w: 295, h: 245 });
      c.hazards.push({ kind: 'rect', x: 830, y: 95, w: 390, h: 530 });

      c.moonUfoTimer -= FIXED_DT;
      if (c.moonUfoTimer <= 0) {
        c.ufoCounter += 1;
        const isGold = pickNextAbility(c, 'ufoColorBag', ['red', 'gold']) === 'gold';
        c.moonUfoTimer = isExpert ? randRange(1.35, 1.70) : randRange(1.75, 2.20);
        c.actors.push({
          kind: isGold ? 'ufo_gold' : 'ufo_red',
          animKey: isGold ? 'flyingblimp.bronze_blimp_moon_ufo' : 'flyingblimp.blimp_moon_ufo',
          x: b.x - 120,
          y: 360,
          vx: -140 * spdMult,
          vy: -720,
          r: 32,
          hp: 9999,
          indestructible: false, // Shootable for Super cards; 9999 HP cannot be killed normally!
          damagesPlayer: false, // Laser handles beam damage
          phase: 'rise', // rise | glide
          beamState: 'idle', // idle | warn | fire | done
          beamTimer: 0,
          update(a, helper, _b, player) {
            if (a.phase === 'rise') {
              a.x += -120 * spdMult * FIXED_DT;
              a.y = Math.max(88, a.y - 720 * FIXED_DT);
              if (a.y <= 88) {
                a.y = 88;
                a.phase = 'glide';
                a.vx = -375 * spdMult;
                a.vy = 0;
              }
            } else {
              a.x += a.vx * FIXED_DT;
              // Red UFO waits until player is directly underneath; Gold UFO fires just in front of player!
              const shouldTrigger = isGold
                ? (a.x - player.x >= 95 && a.x - player.x <= 265)
                : (Math.abs(a.x - player.x) <= 78);
              if (a.beamState === 'idle' && shouldTrigger) {
                a.beamState = 'warn';
                a.beamTimer = 0.10;
              } else if (a.beamState === 'warn') {
                a.beamTimer -= FIXED_DT;
                if (a.beamTimer <= 0) {
                  a.beamState = 'fire';
                  a.beamTimer = isExpert ? 1.25 : 0.78;
                }
              } else if (a.beamState === 'fire') {
                a.beamTimer -= FIXED_DT;
                helper.boss.custom.hazards.push({ kind: 'rect', x: a.x - 24, y: a.y + 18, w: 48, h: WORLD_H - a.y });
                if (a.beamTimer <= 0) a.beamState = 'done';
              }
            }
            return a.x > -100;
          },
        });
      }
      if (c.moonStateTimer <= 0) {
        c.moonState = 'retract';
        c.moonStateTimer = 0.45;
      }
    } else if (c.moonState === 'retract') {
      c.animOverride = 'flyingblimp.blimp_moon_attack';
      const pFrac = clamp(c.moonStateTimer / 0.45, 0, 0.999);
      c.moonFrameIdx = Math.min(10, Math.floor(pFrac * 11));
      c.hazards.push({ kind: 'rect', x: 830, y: 95, w: 390, h: 530 });
      if (c.moonStateTimer <= 0) {
        c.moonState = 'idle';
        c.moonStateTimer = isExpert ? randRange(1.35, 1.75) : randRange(1.85, 2.35);
      }
    }

    // Shooting stars replace toy zeppelins, flying right-to-left at fluctuating speeds
    for (const eb of ctx.enemyBullets) {
      if (eb.kind === 'moon_star') {
        if (eb.baseVx === undefined) eb.baseVx = eb.vx || -(isExpert ? 560 : 380);
        if (eb.starPhase === undefined) eb.starPhase = Math.random() * Math.PI * 2;
        eb.vx = eb.baseVx - Math.sin(eb.age * 5.2 + eb.starPhase) * (isExpert ? 210 : 165);
      }
    }
    c.moonStarTimer -= FIXED_DT;
    if (c.moonStarTimer <= 0) {
      c.starCounter += 1;
      c.moonStarTimer = isExpert ? randRange(0.68, 0.92) : randRange(0.90, 1.18);
      const pink = c.starCounter % 4 === 0;
      const baseSpd = isExpert ? 560 : 380;
      ctx.spawnEB({
        kind: 'moon_star',
        x: WORLD_W + 40,
        y: randRange(130, 620),
        vx: -baseSpd,
        vy: randRange(-35, 35),
        r: 18,
        parryable: pink,
        color: pink ? '#ff64d8' : '#78e685',
      });
      if (Math.random() < 0.25) {
        ctx.spawnEB({
          kind: 'moon_star',
          x: WORLD_W + 145,
          y: randRange(140, 610),
          vx: -baseSpd * randRange(0.9, 1.12),
          vy: randRange(-30, 30),
          r: 18,
          parryable: false,
          color: '#78e685',
        });
      }
    }
  }
}

// ==================== 4. FLORAL FURY (CAGNEY CARNATION) ====================
function spawnFlowerSeedPod(ctx, b, seedKind, xTarget, spdMult) {
  const c = b.custom;
  const spawnVineThenEnemy = (kind, sx) => {
    const isPink = kind === 'seed_pink';
    const hasPink = c.actors.some((a) => a.kind === 'mini_flower' || (a.kind === 'vine_sprout' && a.seedType === 'pink'));
    const effectiveKind = isPink && hasPink ? 'seed_blue' : kind;

    c.actors.push({
      kind: 'vine_sprout',
      seedType: effectiveKind === 'seed_pink' ? 'pink' : 'blue',
      animKey: effectiveKind === 'seed_pink' ? 'flower.vine_c' : 'flower.vine_a',
      x: sx,
      y: GROUND_Y,
      vx: 0,
      vy: 0,
      r: 18,
      hp: 999,
      indestructible: true,
      damagesPlayer: false,
      dur: 1.05,
      update(a) {
        if (a.age < 0.32) {
          a.animKey = 'flower.vine_groundburst';
        } else {
          a.animKey = a.seedType === 'pink' ? 'flower.vine_c' : 'flower.vine_a';
        }
        if (a.age >= a.dur) {
          if (a.seedType === 'pink') {
            c.actors.push({
              kind: 'mini_flower',
              animKey: 'flower.mini_intro',
              x: a.x,
              y: GROUND_Y - 145,
              vx: 0,
              vy: 0,
              r: 22,
              hp: 10,
              aiState: 'intro', // intro | fly | attack
              stateTimer: 0.45,
              invulnerable: true, // Invulnerable until attacking animation!
              shotFired: false,
              update(mf, helper, _boss, player) {
                mf.stateTimer -= FIXED_DT;
                if (mf.aiState === 'intro') {
                  mf.animKey = 'flower.mini_intro';
                  mf.invulnerable = true;
                  mf.y = lerp(mf.y, 165, FIXED_DT * 3.5);
                  if (mf.stateTimer <= 0) {
                    mf.aiState = 'fly';
                    mf.stateTimer = 2.1;
                  }
                } else if (mf.aiState === 'fly') {
                  mf.animKey = 'flower.mini_fly';
                  mf.invulnerable = true;
                  mf.y = lerp(mf.y, 155, FIXED_DT * 2.5);
                  mf.x = clamp(mf.x + Math.sin(mf.age * 2.2) * 50 * FIXED_DT, 130, 820);
                  if (mf.stateTimer <= 0) {
                    mf.aiState = 'attack';
                    mf.stateTimer = 1.25;
                    mf.shotFired = false;
                  }
                } else if (mf.aiState === 'attack') {
                  mf.animKey = 'flower.mini_shoot';
                  mf.invulnerable = false; // Now open and damageable!
                  if (!mf.shotFired && mf.stateTimer <= 0.70) {
                    mf.shotFired = true;
                    const ang = Math.atan2((player.y - 45) - mf.y, player.x - mf.x);
                    helper.spawnEB({
                      kind: 'mini_petal',
                      x: mf.x,
                      y: mf.y,
                      vx: Math.cos(ang) * 355 * spdMult,
                      vy: Math.sin(ang) * 355 * spdMult,
                      r: 15,
                      parryable: true,
                      color: '#ff64d8',
                    });
                  }
                  if (mf.stateTimer <= 0) {
                    mf.aiState = 'fly';
                    mf.stateTimer = 2.3;
                    mf.invulnerable = true;
                  }
                }
                return mf.age < 18;
              },
            });
          } else {
            // Smaller, slower Toothy Terror chasing from blue seed vine
            c.actors.push({
              kind: 'venus',
              animKey: 'flower.venus_a_chomp',
              x: a.x,
              y: GROUND_Y - 125,
              vx: 0,
              vy: 0,
              r: 16,
              hp: 5,
              update(v, _h, _boss, player) {
                const ang = Math.atan2((player.y - 45) - v.y, player.x - v.x);
                v.vx = lerp(v.vx, Math.cos(ang) * 135 * spdMult, FIXED_DT * 2.0);
                v.vy = lerp(v.vy, Math.sin(ang) * 135 * spdMult, FIXED_DT * 2.0);
                v.x += v.vx * FIXED_DT;
                v.y += v.vy * FIXED_DT;
                return v.age < 10.5;
              },
            });
          }
          return false;
        }
        return true;
      },
    });
  };

  ctx.spawnEB({
    kind: seedKind, // seed_blue | seed_purple | seed_pink
    x: clamp(xTarget, 150, 820),
    y: -25,
    vx: 0,
    vy: 155 * spdMult,
    r: 17,
    parryable: seedKind === 'seed_pink',
    color: seedKind === 'seed_pink' ? '#ff64d8' : seedKind === 'seed_purple' ? '#b86cff' : '#58a6ff',
    onGroundHit(eb) {
      if (seedKind === 'seed_purple') {
        c.actors.push({
          kind: 'chomper',
          animKey: 'flower.chomper',
          x: eb.x,
          y: GROUND_Y,
          vx: 0,
          vy: 0,
          r: 22,
          hp: 8,
          update(a) {
            return a.age < 10.0;
          },
        });
      } else {
        spawnVineThenEnemy(seedKind, eb.x);
      }
    },
  });
}

function updateFlower(ctx, b, p) {
  const c = b.custom;
  const atk = b.currentPhase.attack;
  const isExpert = b.diffKey === 'EXPERT';
  const spdMult = isExpert ? 1.2 : b.diffKey === 'SIMPLE' ? 0.85 : 1.0;

  b.vx = 0;
  c.hazards = [{ kind: 'rect', x: b.x - 85, y: b.y - 350, w: 170, h: 345 }];

  // Step staggered Gatling seed drops (seeds fall in random order with delay!)
  if (Array.isArray(c.seedQueue) && c.seedQueue.length > 0) {
    const nextSeed = c.seedQueue[0];
    nextSeed.delay -= FIXED_DT;
    if (nextSeed.delay <= 0) {
      c.seedQueue.shift();
      spawnFlowerSeedPod(ctx, b, nextSeed.type, nextSeed.x, spdMult);
    }
  }

  // Boomerang off-screen pause & low return + Pollen sine wave modulation
  for (const eb of ctx.enemyBullets) {
    if (eb.kind === 'boomerang') {
      if (eb.baseVx === undefined) eb.baseVx = Math.abs(eb.vx);
      if (!eb.returned && eb.x < -65) {
        if (eb.offPause === undefined) eb.offPause = 0.38;
        eb.vx = 0;
        eb.offPause -= FIXED_DT;
        if (eb.offPause <= 0) {
          eb.returned = true;
          eb.vx = eb.baseVx;
          eb.y = GROUND_Y - 78;
        }
      }
    } else if (eb.kind === 'pollen') {
      if (eb.waveInitY === undefined) {
        eb.waveInitY = eb.y;
        eb.waveAmp = 58;
      }
      eb.y = eb.waveInitY + Math.sin(eb.age * 6) * eb.waveAmp * clamp(eb.age * 2, 0, 1);
    }
  }

  if (atk === 'flower_seeds') {
    // Phase 1: Randomized ability order + authentic fast Lunging Lurk snap jab (0.18s)
    if (c.lungeState) {
      const ls = c.lungeState;
      ls.timer -= FIXED_DT;
      const baseAnim = ls.row === 'top' ? 'flower.phase_one_laser_top' : 'flower.phase_one_laser_bottom';
      c.animOverride = baseAnim;
      const elapsed = Math.max(0, ls.dur - ls.timer);
      const prog = clamp(elapsed / Math.max(0.01, ls.dur), 0, 0.999);
      if (ls.state === 'windup') {
        c.lungeFrameIdx = Math.min(2, Math.floor(prog * 3));
        if (ls.timer <= 0) {
          ls.state = 'charge_hold';
          ls.dur = b.diffKey === 'SIMPLE' ? 1.20 : 0.95;
          ls.timer = ls.dur;
        }
      } else if (ls.state === 'charge_hold') {
        // Coiled charge-up warning frames 3..5 (safe!)
        c.lungeFrameIdx = 3 + (Math.floor(elapsed * 20) % 3);
        if (ls.timer <= 0) {
          ls.state = 'jab_snap';
          ls.dur = 0.18;
          ls.timer = 0.18;
        }
      } else if (ls.state === 'jab_snap') {
        // Fast snap jab across screen (frames 6..10 in 0.18s!)
        c.lungeFrameIdx = 6 + Math.min(4, Math.floor(prog * 5));
        const hy = ls.row === 'top' ? 245 : 460;
        const hh = ls.row === 'top' ? 185 : 155;
        c.hazards.push({ kind: 'rect', x: 55, y: hy, w: Math.max(120, b.x - 110), h: hh });
        if (ls.timer <= 0) {
          ls.state = 'jab_hold';
          ls.dur = isExpert ? 1.15 : b.diffKey === 'SIMPLE' ? 0.85 : 1.0;
          ls.timer = ls.dur;
        }
      } else if (ls.state === 'jab_hold') {
        // Full-screen hold frames 11..13
        c.lungeFrameIdx = 11 + (Math.floor(elapsed * 18) % 3);
        const hy = ls.row === 'top' ? 245 : 460;
        const hh = ls.row === 'top' ? 185 : 155;
        c.hazards.push({ kind: 'rect', x: 55, y: hy, w: Math.max(120, b.x - 110), h: hh });
        if (ls.timer <= 0) {
          ls.state = 'retract';
          ls.dur = 0.18;
          ls.timer = 0.18;
        }
      } else {
        c.lungeFrameIdx = 14 + Math.min(4, Math.floor(prog * 5));
        if (ls.timer <= 0) {
          c.lungeState = null;
          c.lungeFrameIdx = 0;
          c.animOverride = null;
          c.p1Timer = isExpert ? randRange(0.85, 1.15) : randRange(1.15, 1.55);
        }
      }
      return;
    }

    if (b.attackSync) return;
    c.p1Timer -= FIXED_DT;
    if (c.p1Timer > 0) return;

    const ability = pickNextAbility(c, 'flowerP1Bag', ['lunge_top', 'lunge_bottom', 'gatling_seeds', 'magic_hands']);
    if (ability === 'lunge_top' || ability === 'lunge_bottom') {
      c.lungeState = { row: ability === 'lunge_top' ? 'top' : 'bottom', state: 'windup', timer: 0.16, dur: 0.16 };
      c.lungeFrameIdx = 0;
    } else if (ability === 'magic_hands') {
      // Pod Hands: alternating staggered hovering Acorns (3 Regular / 4 Expert) vs Boomerang
      c.boomerangFired = !c.boomerangFired;
      if (!c.boomerangFired) {
        ctx.scheduleSyncedAttack(b, 0.92, 0.45, () => {
          const acornCount = isExpert ? 4 : 3;
          for (let k = 0; k < acornCount; k++) {
            c.actors.push({
              kind: 'acorn_hover',
              animKey: 'flower.acorn_spin',
              x: b.x - 135,
              y: 255 + k * 64,
              vx: 0,
              vy: 0,
              r: 18,
              hp: 999,
              indestructible: true,
              fireDelay: 0.42 + k * 0.34,
              update(a, helper, _b, player) {
                a.fireDelay -= FIXED_DT;
                if (a.fireDelay <= 0) {
                  const ang = Math.atan2((player.y - 45) - a.y, player.x - a.x);
                  helper.spawnEB({
                    kind: 'acorn',
                    x: a.x,
                    y: a.y,
                    vx: Math.cos(ang) * 560 * spdMult,
                    vy: Math.sin(ang) * 560 * spdMult,
                    r: 17,
                    parryable: false,
                  });
                  return false;
                }
                return true;
              },
            });
          }
        }, { animKeyOverride: 'flower.phase_one_hands' });
      } else {
        ctx.scheduleSyncedAttack(b, 0.90, 0.48, () => {
          const spd = 620 * spdMult;
          ctx.spawnEB({
            kind: 'boomerang',
            x: b.x - 100,
            y: 390,
            vx: -spd,
            baseVx: spd,
            vy: 0,
            r: 24,
            parryable: false,
            returned: false,
          });
        }, { animKeyOverride: 'flower.phase_one_hands' });
      }
      c.p1Timer = isExpert ? randRange(0.95, 1.3) : randRange(1.2, 1.6);
    } else {
      // Seed Gatling: 3 varied seeds fall one after another in random order with delay
      ctx.scheduleSyncedAttack(b, 0.95, 0.52, () => {
        const types = isExpert ? ['seed_blue', 'seed_blue', 'seed_pink'] : ['seed_blue', 'seed_purple', 'seed_pink'];
        const lanes = [210, 460, 710];
        for (let k = types.length - 1; k > 0; k--) {
          const j = randInt(0, k);
          [types[k], types[j]] = [types[j], types[k]];
        }
        for (let k = lanes.length - 1; k > 0; k--) {
          const j = randInt(0, k);
          [lanes[k], lanes[j]] = [lanes[j], lanes[k]];
        }
        const gap = isExpert ? 0.42 : b.diffKey === 'SIMPLE' ? 0.68 : 0.55;
        for (let k = 0; k < 3; k++) {
          c.seedQueue.push({
            type: types[k],
            x: lanes[k] + randRange(-35, 35),
            delay: k === 0 ? 0.12 : gap,
          });
        }
      }, { animKeyOverride: 'flower.phase_one_gatling' });
      c.p1Timer = isExpert ? randRange(1.35, 1.75) : randRange(1.85, 2.35);
    }
  } else {
    // Phase 2: Thorny floor vines + 1-2 platform vines grow below before shooting upward
    c.animOverride = null;
    if (c.p2FloorTelegraph > 0) {
      c.p2FloorTelegraph = Math.max(0, c.p2FloorTelegraph - FIXED_DT);
    } else {
      c.hazards.push({ kind: 'rect', x: 0, y: GROUND_Y - 14, w: WORLD_W, h: 48 });
    }

    // Update active platform vine grabs (grow [safe] -> shoot [dmg only once frame >= 14] -> hold [dmg] -> retract [safe once frame < 14])
    for (let i = c.vineHands.length - 1; i >= 0; i--) {
      const vh = c.vineHands[i];
      vh.timer -= FIXED_DT;
      const elapsed = Math.max(0, vh.dur - Math.max(0, vh.timer));
      const frac = clamp(elapsed / Math.max(0.01, vh.dur), 0, 0.9999);
      if (vh.state === 'grow') {
        vh.progress = frac;
        vh.frameIdx = Math.min(17, Math.floor(frac * 18));
        if (vh.timer <= 0) {
          vh.state = 'shoot';
          vh.dur = 0.48;
          vh.timer = 0.48;
          vh.frameIdx = 0;
        }
      } else if (vh.state === 'shoot') {
        vh.frameIdx = Math.min(20, Math.floor(frac * 21));
        if (vh.frameIdx >= 14) {
          c.hazards.push({ kind: 'rect', x: vh.x - vh.w / 2 + 8, y: vh.y - 84, w: vh.w - 16, h: 94 });
        }
        if (vh.timer <= 0) {
          vh.state = 'hold';
          vh.dur = 1.25;
          vh.timer = 1.25;
          vh.frameIdx = 18;
        }
      } else if (vh.state === 'hold') {
        vh.frameIdx = 17 + (Math.floor(elapsed * 12) % 4);
        c.hazards.push({ kind: 'rect', x: vh.x - vh.w / 2 + 8, y: vh.y - 84, w: vh.w - 16, h: 94 });
        if (vh.timer <= 0) {
          vh.state = 'retract';
          vh.dur = 0.42;
          vh.timer = 0.42;
          vh.frameIdx = 20;
        }
      } else if (vh.state === 'retract') {
        vh.progress = clamp(vh.timer / Math.max(0.01, vh.dur), 0, 1);
        vh.frameIdx = Math.max(0, Math.min(20, Math.floor(vh.progress * 21)));
        if (vh.frameIdx >= 14) {
          c.hazards.push({ kind: 'rect', x: vh.x - vh.w / 2 + 8, y: vh.y - 84, w: vh.w - 16, h: 94 });
        }
        if (vh.timer <= 0) c.vineHands.splice(i, 1);
      }
    }

    c.p2VineTimer -= FIXED_DT;
    if (c.p2VineTimer <= 0 && c.vineHands.length === 0 && ctx.platforms.length > 0) {
      c.p2VineTimer = isExpert ? 2.6 : 3.5;
      // Pick 1 or 2 platforms at random; clamp minimum grow time so vines NEVER grow too quickly!
      const indices = ctx.platforms.map((_, idx) => idx);
      for (let k = indices.length - 1; k > 0; k--) {
        const j = randInt(0, k);
        [indices[k], indices[j]] = [indices[j], indices[k]];
      }
      const numTarget = randInt(1, Math.min(2, indices.length));
      const minGrow = isExpert ? 1.0 : 1.25;
      const maxGrow = isExpert ? 1.45 : 1.85;
      for (let k = 0; k < numTarget; k++) {
        const pl = ctx.platforms[indices[k]];
        const growDur = Math.max(minGrow, randRange(minGrow, maxGrow));
        c.vineHands.push({ x: pl.x, y: pl.y, w: pl.w, h: 86, state: 'grow', timer: growDur, dur: growDur, progress: 0, frameIdx: 0 });
      }
    }

    if (b.attackSync) return;
    c.p2PollenTimer -= FIXED_DT;
    if (c.p2PollenTimer <= 0) {
      c.p2PollenPink = !c.p2PollenPink;
      const pink = c.p2PollenPink;
      const startY = randRange(315, 445);
      ctx.scheduleSyncedAttack(b, 0.88, 0.50, () => {
        ctx.spawnEB({
          kind: 'pollen',
          x: b.x - 105,
          y: startY,
          waveInitY: startY,
          waveAmp: 58,
          vx: -420 * spdMult,
          vy: 0,
          r: 18,
          parryable: pink,
          color: pink ? '#ff64d8' : '#fff8e0',
        });
      }, { animKeyOverride: 'flower.phase2_spit' });
      c.p2PollenTimer = isExpert ? 1.15 : 1.55;
    }
  }
}

// ==================== 5. CLIP JOINT CALAMITY (FROGS) ====================
function updateFrogs(ctx, b, p) {
  const c = b.custom;
  const form = b.currentPhase.form;
  const isSimple = b.diffKey === 'SIMPLE';
  const isExpert = b.diffKey === 'EXPERT';
  const spdMult = isExpert ? 1.2 : isSimple ? 0.85 : 1.0;

  const enqueueRibbyFists = () => {
    // Exact LevelProperties.Frogs.ShortRage: bigger & less dense energy waves
    const count = isSimple ? 5 : isExpert ? 6 : 9;
    const fistSpeed = isSimple ? -800 : isExpert ? -980 : -900;
    const shotDelay = isSimple ? randRange(0.76, 0.84) : isExpert ? randRange(0.47, 0.54) : randRange(0.61, 0.69);
    c.ribbyShotQueue.push({
      remaining: count,
      index: 0,
      laneIdx: randInt(0, 2),
      laneDir: Math.random() < 0.5 ? 1 : -1,
      fistSpeed,
      shotDelay,
      timer: 0,
    });
  };

  const enqueueCroaksFireflies = () => {
    const bursts = isSimple ? [2, 1] : [2, 2, 2];
    bursts.forEach((cnt, idx) => {
      c.croaksFireflyQueue.push({
        count: cnt,
        timer: idx * 0.82,
      });
    });
  };

  const spawnFireflyActor = (slotIdx) => {
    // Croaks spits fireflies at 1000 px/s to a random spot on LEFT HALF of screen above Ribby's height!
    const sx = c.croaks.x - 125;
    const sy = GROUND_Y - 360 - slotIdx * 24;
    const tx = randRange(145, 600);
    const ty = randRange(95, 235);
    const dist = Math.max(1, Math.hypot(tx - sx, ty - sy));
    const spitSpd = 1000;
    c.actors.push({
      kind: 'firefly',
      animKey: 'frogs.tallfrog_firefly_idle',
      x: sx,
      y: sy,
      targetX: tx,
      targetY: ty,
      vx: ((tx - sx) / dist) * spitSpd,
      vy: ((ty - sy) / dist) * spitSpd,
      r: 22,
      hp: 4,
      destroyOnPlayerHit: true,
      state: 'spit', // spit | idle | follow
      stateTimer: dist / spitSpd,
      update(a, _h, _b, player) {
        a.stateTimer -= FIXED_DT;
        if (a.state === 'spit') {
          a.x += a.vx * FIXED_DT;
          a.y += a.vy * FIXED_DT;
          if (a.stateTimer <= 0) {
            a.x = a.targetX;
            a.y = a.targetY;
            a.vx = 0;
            a.vy = 0;
            a.state = 'idle';
            a.stateTimer = isSimple ? 0.50 : 0.42;
          }
        } else if (a.state === 'idle') {
          a.x += Math.sin(a.age * 3.5) * 16 * FIXED_DT;
          a.y += Math.cos(a.age * 3.5) * 16 * FIXED_DT;
          if (a.stateTimer <= 0) {
            a.state = 'follow';
            a.stateTimer = isSimple ? 1.5 : isExpert ? 1.0 : 1.3;
            const ang = Math.atan2((player.y - 55) - a.y, player.x - a.x);
            const followDist = isSimple ? 180 : isExpert ? 180 : 210;
            const fSpd = followDist / a.stateTimer;
            a.vx = Math.cos(ang) * fSpd;
            a.vy = Math.sin(ang) * fSpd;
          }
        } else if (a.state === 'follow') {
          a.x += a.vx * FIXED_DT;
          a.y += a.vy * FIXED_DT;
          if (a.stateTimer <= 0) {
            a.state = 'idle';
            a.stateTimer = isSimple ? 0.50 : 0.42;
          }
        }
        return a.age < 14.0;
      },
    });
  };

  // Ambient Jazz Lounge Waiter walking right-to-left at random intervals (FrogsLevelWaiter.cs)
  if (!c.waiter) c.waiter = { active: false, x: 1380, speed: 155, cooldown: randRange(1.5, 4.5) };
  if (c.waiter.active) {
    c.waiter.x -= c.waiter.speed * FIXED_DT;
    if (c.waiter.x < -100) {
      c.waiter.active = false;
      c.waiter.x = 1380;
      c.waiter.cooldown = randRange(2.0, 6.5);
    }
  } else {
    c.waiter.cooldown -= FIXED_DT;
    if (c.waiter.cooldown <= 0) {
      c.waiter.active = true;
      c.waiter.x = 1380;
      c.waiter.speed = randRange(135, 185);
    }
  }

  if (form === 'frogs_1') {
    // Phase 1: Overlapping Frogs on Right (Croaks 1265 half-foot offscreen, Ribby 1095 in front) — UNISON on Expert!
    b.vx = 0;
    c.hazards = [{ kind: 'rect', x: c.ribby.x - 85, y: GROUND_Y - 245, w: 320, h: 245 }];

    if (c.ribbyShotQueue.length > 0) {
      const rq = c.ribbyShotQueue[0];
      rq.timer -= FIXED_DT;
      if (rq.timer <= 0) {
        const lanes = [GROUND_Y - 235, GROUND_Y - 145, GROUND_Y - 58]; // High, Mid, Low (bigger fists!)
        const yPos = lanes[rq.laneIdx];
        if (rq.laneIdx <= 0) rq.laneDir = 1;
        else if (rq.laneIdx >= 2) rq.laneDir = -1;
        rq.laneIdx += rq.laneDir;

        rq.index += 1;
        const isPink = rq.index % 3 === 0;
        ctx.spawnEB({
          kind: 'frog_fist',
          x: c.ribby.x - 95,
          y: yPos,
          vx: rq.fistSpeed,
          vy: 0,
          r: 46,
          parryable: isPink,
          color: isPink ? '#ff64d8' : '#8aff70',
        });
        rq.remaining -= 1;
        rq.timer = rq.shotDelay;
        if (rq.remaining <= 0) {
          c.ribbyShotQueue.shift();
          c.ribby.anim = 'frogs.shortfrog_idle';
        }
      }
    }

    if (c.croaksFireflyQueue.length > 0) {
      const fq = c.croaksFireflyQueue[0];
      fq.timer -= FIXED_DT;
      if (fq.timer <= 0) {
        c.croaks.anim = 'frogs.tallfrog_spit';
        for (let k = 0; k < fq.count; k++) {
          spawnFireflyActor(k);
        }
        c.croaksFireflyQueue.shift();
        if (c.croaksFireflyQueue.length === 0) {
          c.croaks.anim = 'frogs.tallfrog_idle';
        }
      }
    }

    if (b.attackSync) return;
    b.attackTimer -= FIXED_DT;
    if (b.attackTimer > 0) return;

    if (isExpert) {
      // Official Cuphead Expert rule: both Ribby and Croaks attack in unison!
      c.ribby.anim = 'frogs.shortfrog_rage';
      c.croaks.anim = 'frogs.tallfrog_spit';
      ctx.scheduleSyncedAttack(b, 0.78, 0.38, () => {
        enqueueRibbyFists();
        enqueueCroaksFireflies();
      }, { animKeyOverride: 'frogs.shortfrog_rage' });
      b.attackTimer = randRange(3.2, 3.8);
      return;
    }

    c.p1Turn = pickNextAbility(c, 'frogsP1Bag', ['ribby', 'croaks']);
    if (c.p1Turn === 'ribby') {
      c.ribby.anim = 'frogs.shortfrog_rage';
      c.croaks.anim = 'frogs.tallfrog_idle';
      const count = isSimple ? 5 : 9;
      const delay = isSimple ? 0.80 : 0.65;
      ctx.scheduleSyncedAttack(b, 0.78, 0.38, () => {
        enqueueRibbyFists();
      }, { animKeyOverride: 'frogs.shortfrog_rage' });
      b.attackTimer = count * delay + randRange(1.0, 1.4);
    } else {
      c.ribby.anim = 'frogs.shortfrog_idle';
      c.croaks.anim = 'frogs.tallfrog_spit';
      ctx.scheduleSyncedAttack(b, 0.90, 0.44, () => {
        enqueueCroaksFireflies();
      }, { animKeyOverride: 'frogs.tallfrog_spit' });
      b.attackTimer = randRange(2.5, 3.0);
    }
  } else if (form === 'frogs_2') {
    // Phase 2: Ribby curls up, spins in place, accelerates to max speed at midpoint, crashes off-screen, returns on left!
    b.vx = 0;
    c.hazards = [];

    for (const eb of ctx.enemyBullets) {
      if (eb.kind === 'frog_clap') {
        if (eb.baseVy === undefined) eb.baseVy = Math.abs(eb.vy) || 265 * spdMult;
        const mag = eb.baseVy;
        if (eb.y <= 65) {
          eb.y = 65;
          eb.vy = mag;
        } else if (eb.y + eb.r >= GROUND_Y) {
          eb.y = GROUND_Y - eb.r;
          eb.vy = -mag;
        }
      }
    }

    if (!c.rollDone) {
      c.ribby.anim = 'frogs.shortfrog_roll';
      c.croaks.anim = 'frogs.tallfrog_idle';
      c.rollElapsed = (c.rollElapsed || 0) + FIXED_DT;
      c.rollTimer -= FIXED_DT;
      const rollDur = isSimple ? 2.0 : isExpert ? 1.45 : 1.7;

      if (c.rollState === 'charge') {
        c.ribby.x = 1095;
        c.ribby.dir = -1;
        c.ribby.hidden = false;
        const frac = clamp(1 - c.rollTimer / 0.50, 0, 0.999);
        c.ribby.frameIdx = Math.min(13, Math.floor(frac * 14));
        if (c.rollTimer <= 0) {
          c.rollState = 'spin_in_place';
          c.rollTimer = 0.80;
          c.rollElapsed = 0;
        }
      } else if (c.rollState === 'spin_in_place') {
        c.ribby.x = 1095;
        c.ribby.frameIdx = 14 + (Math.floor(c.rollElapsed * 24) % 8);
        if (Math.random() < 0.35) {
          ctx.spawnParticles(c.ribby.x + 24, GROUND_Y - 10, '#e8dec5', 2, 140, 6, 0.24);
        }
        if (c.rollTimer <= 0) {
          c.rollState = 'roll_left';
          c.rollTimer = rollDur;
          c.rollElapsed = 0;
        }
      } else if (c.rollState === 'roll_left') {
        // Accelerates linearly over first half [0, 0.5*dur] to vMax, then holds vMax into off-screen crash!
        const t = c.rollElapsed;
        const half = 0.5 * rollDur;
        const vMax = 1245 / (0.75 * rollDur);
        const curV = t < half ? vMax * (t / half) : vMax;
        c.ribby.x -= curV * FIXED_DT;
        c.ribby.frameIdx = 14 + (Math.floor(c.rollElapsed * 24) % 8);
        c.hazards.push({ kind: 'circle', x: c.ribby.x, y: GROUND_Y - 76, r: 78 });
        if (c.ribby.x <= -140 || c.rollTimer <= 0) {
          ctx.addShake(12, 0.35);
          ctx.spawnParticles(15, GROUND_Y - 50, '#f2e6cf', 14, 340, 9, 0.4);
          c.ribby.hidden = true;
          c.rollState = 'return_pause';
          c.rollTimer = 0.80;
          c.rollElapsed = 0;
        }
      } else if (c.rollState === 'return_pause') {
        c.ribby.hidden = true;
        if (c.rollTimer <= 0) {
          c.rollState = 'return_enter';
          c.rollTimer = 0.65;
          c.rollElapsed = 0;
          c.ribby.hidden = false;
          c.ribby.dir = 1;
          c.ribby.x = -80;
        }
      } else if (c.rollState === 'return_enter') {
        const frac = clamp(1 - c.rollTimer / 0.65, 0, 0.999);
        c.ribby.x = lerp(-80, 205, frac);
        c.ribby.dir = 1;
        c.ribby.frameIdx = 22 + Math.min(15, Math.floor(frac * 16));
        if (c.rollTimer <= 0) {
          c.rollDone = true;
          c.ribby.x = 205;
          c.ribby.dir = 1;
          c.ribby.frameIdx = null;
          c.ribby.anim = 'frogs.shortfrog_clap';
          b.attackTimer = 0.65;
        }
      }
      return;
    }

    // Active Fan wind pushes Cuphead steadily LEFT toward Ribby!
    c.croaks.anim = 'frogs.tallfrog_fan';
    p.x = clamp(p.x - (isExpert ? 235 : 185) * FIXED_DT, 95, WORLD_W - 120);
    c.hazards.push({ kind: 'rect', x: c.croaks.x - 95, y: GROUND_Y - 265, w: 190, h: 265 });
    c.hazards.push({ kind: 'rect', x: c.ribby.x - 85, y: GROUND_Y - 205, w: 170, h: 205 });

    if (b.attackSync) return;
    b.attackTimer -= FIXED_DT;
    if (b.attackTimer <= 0) {
      c.clapSide = -c.clapSide;
      const highStart = Math.random() < 0.5;
      const vyMag = randRange(230, 295) * spdMult;
      const spawnY = randRange(155, GROUND_Y - 95);
      ctx.scheduleSyncedAttack(b, 0.88, 0.48, () => {
        ctx.spawnEB({
          kind: 'frog_clap',
          x: c.ribby.x + 95,
          y: spawnY,
          vx: 325 * spdMult,
          vy: highStart ? -vyMag : vyMag,
          baseVy: vyMag,
          gravity: 0,
          bounce: false,
          r: 24,
          parryable: Math.random() < 0.25,
          color: '#7bf08c',
        });
      }, { animKeyOverride: 'frogs.tallfrog_fan' });
      b.attackTimer = isExpert ? randRange(1.0, 1.3) : randRange(1.35, 1.75);
    }
  } else if (form === 'frogs_slot') {
    // Phase 3: Morph roll -> Coin spit (invulnerable) -> Arm down -> Parry Crank (0 score) -> Reels -> Vulnerable + Bottom Hatch Spiky Platforms!
    const sl = c.slot;
    b.vx = 0;

    if (sl.state === 'morphing') {
      c.hazards = [];
      sl.timer -= FIXED_DT;
      const frac = clamp(1 - sl.timer / 1.2, 0, 1);
      c.ribby.x = lerp(205, 960, frac);
      c.ribby.dir = 1;
      c.ribby.anim = 'frogs.shortfrog_roll';
      c.croaks.anim = 'frogs.tallfrog_morph_loop';
      c.hazards.push({ kind: 'circle', x: c.ribby.x, y: GROUND_Y - 68, r: 64 });
      if (sl.timer <= 0) {
        sl.state = 'coin_spit';
        sl.dur = randRange(2.6, 3.2);
        sl.timer = sl.dur;
        sl.coinTimer = 0.65;
      }
      return;
    }

    c.hazards = [{ kind: 'rect', x: b.x - 110, y: GROUND_Y - 410, w: 220, h: 410 }];

    // Step active moving spiky chip platforms + deterministic 1.0s Tiger bouncing ball / Bull flames
    for (let i = c.slotPlatforms.length - 1; i >= 0; i--) {
      const sp = c.slotPlatforms[i];
      sp.age += FIXED_DT;
      sp.x += sp.vx * FIXED_DT;
      // Spiky side bumpers deal contact damage whenever player is not safely standing above the top deck!
      if (p.y > sp.y + 10) {
        c.hazards.push({ kind: 'rect', x: sp.x - sp.w / 2 - 14, y: sp.y + 8, w: 22, h: 38 });
        c.hazards.push({ kind: 'rect', x: sp.x + sp.w / 2 - 8, y: sp.y + 8, w: 22, h: 38 });
      }

      if (sp.mode === 'tiger') {
        sp.ballPhase = (sp.ballPhase || 0) + FIXED_DT * 1.34;
        const u = sp.ballPhase % 1.0; // Fixed ~0.75s bounce period regardless of faster chip spawns!
        const h = u < 0.5
          ? Math.sin((u / 0.5) * Math.PI * 0.5) * 465
          : Math.cos(((u - 0.5) / 0.5) * Math.PI * 0.5) * 465;
        sp.tigerBallY = sp.y - 24 - h;
        c.hazards.push({ kind: 'circle', x: sp.x, y: sp.tigerBallY, r: 24 });
      } else if (sp.mode === 'bull') {
        if (!sp.pilotActive && sp.age >= 0.12) {
          sp.pilotActive = true;
        }
        if (!sp.flameTriggered && sp.x - p.x <= 250) {
          sp.flameTriggered = true;
          sp.flameActive = true;
        }
        if (sp.flameActive) {
          const fy = sp.flameDir === 'up' ? 30 : sp.y + 28;
          const fh = sp.flameDir === 'up' ? (sp.y - 30) : (GROUND_Y - sp.y);
          c.hazards.push({ kind: 'rect', x: sp.x - 24, y: fy, w: 48, h: Math.max(20, fh) });
        }
      }

      if (sp.x < -220) {
        c.slotPlatforms.splice(i, 1);
      }
    }

    const spitCoin = (cadence) => {
      sl.coinTimer -= FIXED_DT;
      if (sl.coinTimer <= 0) {
        sl.coinTimer = cadence;
        const ang = Math.atan2((p.y - 55) - (GROUND_Y - 240), p.x - (b.x - 135));
        const coinSpd = isExpert ? randRange(800, 1000) : randRange(700, 950);
        ctx.spawnEB({
          kind: 'slot_coin',
          x: b.x - 135,
          y: GROUND_Y - 240,
          vx: Math.cos(ang) * coinSpd,
          vy: Math.sin(ang) * coinSpd,
          r: 18,
          parryable: false,
          color: '#ffd95e',
        });
      }
    };

    if (sl.state === 'coin_spit') {
      c.animOverride = 'frogs.tallfrog_slotman_idle';
      spitCoin(isExpert ? 0.65 : 0.90);
      sl.timer -= FIXED_DT;
      if (sl.timer <= 0) {
        sl.state = 'arm_lowering';
        sl.dur = 0.46;
        sl.timer = 0.46;
      }
    } else if (sl.state === 'arm_lowering') {
      c.animOverride = 'frogs.tallfrog_slotman_arm_move';
      spitCoin(isExpert ? 0.85 : 1.10);
      sl.timer -= FIXED_DT;
      if (sl.timer <= 0) {
        sl.state = 'waiting_lever';
        sl.leverY = b.y - 273;
      }
    } else if (sl.state === 'waiting_lever') {
      c.animOverride = 'frogs.tallfrog_slotman_arm_loop';
      spitCoin(isExpert ? 0.95 : 1.25);
    } else if (sl.state === 'spinning') {
      c.animOverride = 'frogs.tallfrog_slotman_attack_transition';
      sl.timer -= FIXED_DT;
      const syms = ['TIGER', 'SNAKE', 'BISON'];
      if (sl.timer > 0.42) {
        const tick = Math.floor(sl.timer * 18);
        sl.reels = [syms[tick % 3], syms[(tick + 1) % 3], syms[(tick + 2) % 3]];
      } else {
        const lbl = sl.mode === 'bull' ? 'BISON' : sl.mode.toUpperCase();
        sl.reels = [lbl, lbl, lbl];
      }
      if (sl.timer <= 0) {
        sl.state = 'active';
        sl.hatchOpen = true;
        sl.dur = isExpert ? 6.5 : 5.5;
        sl.timer = sl.dur;
        sl.spawnTimer = 0.18;
        sl.spawnCount = 0;
      }
    } else if (sl.state === 'active') {
      c.animOverride = 'frogs.tallfrog_slotman_attack';
      sl.timer -= FIXED_DT;
      sl.spawnTimer -= FIXED_DT;
      const prog = clamp(1 - sl.timer / Math.max(0.01, sl.dur || 5.5), 0, 1);
      if (sl.spawnTimer <= 0 && sl.timer > 0.35) {
        sl.spawnCount += 1;
        const mode = sl.mode;
        if (mode === 'snake') {
          sl.spawnTimer = lerp(isExpert ? 0.70 : 0.62, 0.32, prog);
          const spd = lerp(isExpert ? 700 : 620, isExpert ? 1150 : 920, prog);
          c.slotPlatforms.push({
            mode: 'snake',
            x: b.x - 150,
            y: GROUND_Y - 56,
            w: 156,
            vx: -spd,
            age: 0,
          });
        } else if (mode === 'tiger') {
          sl.spawnTimer = lerp(isExpert ? 1.20 : 1.28, isExpert ? 0.70 : 0.78, prog);
          const spd = isExpert ? 488 : 478;
          c.slotPlatforms.push({
            mode: 'tiger',
            x: b.x - 150,
            y: GROUND_Y - 56,
            w: 156,
            vx: -spd,
            age: 0,
            ballPhase: 0,
            tigerBallY: GROUND_Y - 80,
          });
        } else {
          sl.spawnTimer = lerp(isExpert ? 1.00 : 1.20, isExpert ? 0.65 : 0.78, prog);
          const spd = lerp(isExpert ? 600 : 520, isExpert ? 920 : 740, prog);
          const upJet = sl.spawnCount % 2 === 1;
          c.slotPlatforms.push({
            mode: 'bull',
            x: b.x - 150,
            y: 420,
            w: 156,
            vx: -spd,
            age: 0,
            flameDir: upJet ? 'up' : 'down',
            pilotActive: false,
            flameTriggered: false,
            flameActive: false,
          });
        }
      }
      if (sl.timer <= 0 && c.slotPlatforms.length === 0) {
        sl.state = 'coin_spit';
        sl.hatchOpen = false;
        sl.dur = randRange(2.4, 3.0);
        sl.timer = sl.dur;
        sl.coinTimer = 0.75;
        sl.reels = ['?', '?', '?'];
      }
    }
  }
}

function stateBgOrTimer(b) {
  return b.animTimer || 0;
}

function updateIsle1Boss(ctx, b, p) {
  if (!b || b.def.isle !== 'isle1' || !b.custom) return false;
  const phb = ctx.getPlayerHitbox(p);

  if (b.def.id === 'veggies') updateVeggies(ctx, b, p);
  else if (b.def.id === 'slime') updateSlime(ctx, b, p);
  else if (b.def.id === 'blimp') updateBlimp(ctx, b, p);
  else if (b.def.id === 'flower') updateFlower(ctx, b, p);
  else if (b.def.id === 'frogs') updateFrogs(ctx, b, p);

  stepActorsAndHazards(ctx, b, p, phb);
  return true;
}

    return { initIsle1BossState, onIsle1BossPhaseChange, isIsle1BossInvulnerable, tryParryIsle1Special, updateIsle1Boss };
  })();

  // ===== MODULE: spriteSystem =====
  __mods['spriteSystem'] = (function() {
/**
 * Sprite Animation & Streaming Pack System backed by assets/rebuilt-game/packs/*.json
 * (falling back to manifest.json if packs/ is unavailable).
 * Drives character, boss, stage, map, story, FX, and UI animations via delta-time
 * accumulators while leaving physics hitboxes untouched.
 */

const BOSS_FORM_ANIM_SETS = {
  // Isle I
  potato: { intro: 'veggies.veggie_potato_intro', idle: 'veggies.veggie_potato_idle', attack: 'veggies.veggie_potato_shoot', death: 'veggies.veggie_potato_death' },
  onion: { intro: 'veggies.veggie_onion_intro', idle: 'veggies.veggie_onion_idle', attack: 'veggies.veggie_onion_cry', death: 'veggies.veggie_onion_death' },
  carrot: { intro: 'veggies.veggie_carrot_intro', idle: 'veggies.veggie_carrot_idle', attack: 'veggies.veggie_carrot_shoot_eyes', death: 'veggies.veggie_carrot_death' },
  slime_small: { intro: 'slime.intro', idle: 'slime.jump', attack: 'slime.punch', death: 'slime.lg_slime_death' },
  slime_big: { idle: 'slime.lg_slime_idle', attack: 'slime.lg_slime_punch', death: 'slime.lg_slime_falling_death' },
  tombstone: { intro: 'slime.tomb_trans', idle: 'slime.tomb_lt_move', attack: 'slime.tomb_smash', death: 'slime.tomb_death' },
  blimp_lady: { intro: 'flyingblimp.blimp_intro', idle: 'flyingblimp.blimp_idle', attack: 'flyingblimp.blimp_shoot', death: 'flyingblimp.blimp_morph' },
  taurus: { idle: 'flyingblimp.taurus_idle', attack: 'flyingblimp.taurus_attack', death: 'flyingblimp.blimp_dash_fx_explode' },
  gemini: { idle: 'flyingblimp.gemini_idle', attack: 'flyingblimp.gemini_a_attack', death: 'flyingblimp.blimp_dash_fx_explode' },
  sagittarius: { idle: 'flyingblimp.sagg_idle', attack: 'flyingblimp.sagg_attack', death: 'flyingblimp.blimp_dash_fx_explode' },
  moon: { idle: 'flyingblimp.blimp_moon_idle', attack: 'flyingblimp.blimp_moon_attack', death: 'flyingblimp.blimp_moon_death' },
  flower_1: { intro: 'flower.intro', idle: 'flower.idle', attack: 'flower.phase_one_hands', death: 'flower.phase2_trans' },
  flower_2: { idle: 'flower.phase2_idle', attack: 'flower.phase2_spit', death: 'flower.phase2_death' },
  frogs_1: { intro: 'frogs.shortfrog_intro', idle: 'frogs.shortfrog_idle', attack: 'frogs.shortfrog_fist', death: 'frogs.shortfrog_death' },
  frogs_2: { idle: 'frogs.tallfrog_idle', attack: 'frogs.tallfrog_fan', death: 'frogs.tallfrog_death' },
  frogs_slot: { idle: 'frogs.tallfrog_slotman_idle', attack: 'frogs.tallfrog_slotman_attack', death: 'frogs.tallfrog_slotman_death' },

  // Isle II
  candy_castle: { idle: 'baroness.castle_idle', attack: 'baroness.castle_open', death: 'baroness.castle_death' },
  baroness_head: { idle: 'baroness.castle_phase2', attack: 'baroness.head_toss', death: 'baroness.castle_death' },
  clown_car: { idle: 'clown.bumper_move', attack: 'clown.bumper_dash', death: 'clown.bumper_death' },
  clown_helium: { idle: 'clown.helium_idle', attack: 'clown.balloon_dog_intro', death: 'clown.head_death' },
  clown_horse: { idle: 'clown.g_clown_horse_body', attack: 'clown.g_clown_horse_spit', death: 'clown.g_clown_horse_death' },
  clown_swing: { idle: 'clown.helium_idle', attack: 'clown.umbrella_fr_open', death: 'clown.bumper_death_fall' },
  genie_1: { idle: 'flyinggenielevel_hq.genie_ph1_idle', attack: 'flyinggenielevel_hq.genie_chest_skull_attack_body', death: 'flyinggenielevel_nobg.genie_ph1_goop_death' },
  genie_pillars: { idle: 'flyinggenielevel_nobg.genie_ph1_chest_treasure_idle', attack: 'flyinggenielevel_nobg.genie_ph1_scimitar_attack', death: 'flyinggenielevel_nobg.genie_ph1_pillar_face_explode' },
  genie_puppet: { idle: 'flyinggenielevel_nobg.genie_ph2_marionette_idle', attack: 'flyinggenielevel_nobg.genie_marionette_shoot', death: 'flyinggenielevel_nobg.genie_ph2_marionette_death' },
  genie_giant: { idle: 'flyinggenielevel_nobg.genie_ph3_idle', attack: 'flyinggenielevel_nobg.genie_ph3_face_attack', death: 'flyinggenielevel_nobg.genie_ph3_death' },
  dragon_1: { idle: 'dragonlevel_nobg.dragon_idle', attack: 'dragonlevel_nobg.dragon_peashot_idle', death: 'dragonlevel_nobg.dragon_phase2' },
  dragon_2: { idle: 'dragonlevel_nobg.dragon_phase2', attack: 'dragonlevel_nobg.dragon_firemarcher_a', death: 'dragonlevel_nobg.dragon_phase2_death' },
  dragon_3: { idle: 'dragonlevel_nobg.dragon_phase3_idle_body', attack: 'dragonlevel_nobg.dragon_blow_torch', death: 'dragonlevel_nobg.dragon_ph3_death_loop' },
  bird_house: { idle: 'flyingbird.bird_idle_house', attack: 'flyingbird.birdhouse_cannon', death: 'flyingbird.bird_large_death' },
  bird_son: { idle: 'flyingbird.bird_b_idle', attack: 'flyingbird.egghead_shoot', death: 'flyingbird.egghead_death' },
  bird_stretcher: { idle: 'flyingbird.stretcher_idle', attack: 'flyingbird.stretcher_regurgitate', death: 'flyingbird.stretcher_death' },

  // Isle III
  bee_cop: { idle: 'bee.grunt_flying', attack: 'bee.security_bee_attack', death: 'bee.grunt_death' },
  bee_queen: { idle: 'bee.queen_bee_intro', attack: 'bee.queen_bee_spell_cast', death: 'bee.ph3_plane_morph' },
  bee_plane: { idle: 'bee.ph3_idle', attack: 'bee.ph3_saw_arm_attack', death: 'bee.ph3_death' },
  pirate_1: { idle: 'pirate.idle', attack: 'pirate.peashot', death: 'pirate.death' },
  pirate_ship: { idle: 'pirate.boat_idle', attack: 'pirate.boat_cannon', death: 'pirate.knockout' },
  sally_1: { idle: 'sallystageplay.sally_idle', attack: 'sallystageplay.sally_divekick', death: 'sallystageplay.sally_death_bird' },
  sally_2: { idle: 'sallystageplay.sally_idle', attack: 'sallystageplay.sally_ph1_2_fan_toss_spin', death: 'sallystageplay.sally_ph2_death' },
  sally_angel: { idle: 'sallystageplay.sally_ph1_priest', attack: 'sallystageplay.sally_ph2_nun_attack_top', death: 'sallystageplay.sally_death_bird' },
  sally_finale: { idle: 'sallystageplay.sally_idle', attack: 'sallystageplay.sally_ph1_2_fan_toss_spin', death: 'sallystageplay.sally_death_bird' },
  mouse_can: { idle: 'mouse.can_idle_down', attack: 'mouse.cannon_shoot', death: 'mouse.can_explode' },
  mouse_broken: { idle: 'mouse.can_phase2_boil', attack: 'mouse.can_phase2_cannon_shoot', death: 'mouse.can_explode_trans' },
  mouse_cat: { idle: 'mouse.cat_idle_body', attack: 'mouse.cat_paw_main', death: 'mouse.cat_death_body' },
  robot_1: { idle: 'robotlevel_hq.robot_head_idle', attack: 'robotlevel_hq.robot_head_shoot', death: 'robotlevel_hq.robot_death_fall' },
  robot_head: { idle: 'robotlevel_hq.robot_helihead_spin', attack: 'robotlevel_hq.robot_head_angry', death: 'robotlevel_hq.robot_head_death_trans' },
  robot_gem: { idle: 'robotlevel_hq.inventor_idle', attack: 'robotlevel_hq.inventor_gem_attack', death: 'robotlevel_hq.inventor_death' },
  mermaid_1: { idle: 'flyingmermaidlevel_hq.mermaid_idle', attack: 'flyingmermaidlevel_hq.mermaid_summon', death: 'flyingmermaidlevel_hq.mermaid_transform' },
  mermaid_2: { idle: 'flyingmermaidlevel_hq.merdusa_idle', attack: 'flyingmermaidlevel_hq.merdusa_lightning_attack', death: 'flyingmermaidlevel_hq.merdusa_death_body' },
  mermaid_3: { idle: 'flyingmermaidlevel_hq.merdusa_head_idle', attack: 'flyingmermaidlevel_hq.merdusa_head_eyewave_attack', death: 'flyingmermaidlevel_hq.merdusa_head_death' },
  train_specter: { idle: 'train.ghost_intro', attack: 'train.ghost_attack', death: 'train.ghost_death' },
  train_skeleton: { idle: 'train.skeleton_idle', attack: 'train.cannon_shoot', death: 'train.brick_death' },
  train_ghouls: { idle: 'train.lollipop_idle', attack: 'train.lollipop_attack', death: 'train.lollipop_death' },
  train_engine: { idle: 'train.furnace_fire_large', attack: 'train.phantom_run_attack', death: 'train.phantom_death' },

  // Inkwell Hell & King Dice Mini-Bosses
  king_dice: { idle: 'dicekingmain.kd_idle', attack: 'dicekingmain.kd_attack_arms', death: 'dicekingmain.kd_death' },
  devil_1: { idle: 'devillevelp1.devil_idle', attack: 'devillevelp1.devil_ph1_trident_spin_attack', death: 'devillevelp1.devil_ph1_death_hole_jump' },
  devil_2: { idle: 'devillevelp3.devil_ph3_idle', attack: 'devillevelp3.devil_ph3_spiral_attack', death: 'devillevelp3.devil_ph3_death' },
  devil_3: { idle: 'devillevelp3.devil_ph3_idle', attack: 'devillevelp3.devil_ph3_attack_bomb_bat', death: 'devillevelp3.devil_ph3_death' },
  devil_4: { idle: 'devillevelp3.devil_ph3_cry', attack: 'devillevelp3.devil_ph3_fat_demon_attack', death: 'devillevelp3.devil_ph3_death' },
  kd_booze: { idle: 'dicebooze.decanter_idle', attack: 'dicebooze.decanter_attack', death: 'dicebooze.decanter_death' },
  kd_chips: { idle: 'dicechips.kingdice_chips_idle', attack: 'dicechips.kingdice_chips_face_spin', death: 'dicechips.kingdice_chips_death_headcrash' },
  kd_cigar: { idle: 'dicecigar.kd_cigar_ash_body_main', attack: 'dicecigar.kd_cigar_attack', death: 'dicecigar.kd_cigar_death' },
  kd_domino: { idle: 'dicedomino.kd_domino_idle', attack: 'dicedomino.kd_domino_attack', death: 'dicedomino.kd_domino_death' },
  kd_rabbit: { idle: 'dicerabbit.kingdice_rabbit_idle', attack: 'dicerabbit.kingdice_rabbit_attack', death: 'dicerabbit.kingdice_rabbit_death' },
  kd_horse: { idle: 'diceflyinghorse.kd_horse_idle', attack: 'diceflyinghorse.kd_horse_attack', death: 'diceflyinghorse.kd_horse_death' },
  kd_roulette: { idle: 'diceroulette.roulette_travel', attack: 'diceroulette.roulette_attack', death: 'diceroulette.roulette_death' },
  kd_eightball: { idle: 'diceeightball.8ball_idle_middle', attack: 'diceeightball.8ball_shoot', death: 'diceeightball.8ball_death' },
  kd_memory: { idle: 'diceflyingmemory.monkey_idle_open', attack: 'diceflyingmemory.monkey_attack', death: 'diceflyingmemory.monkey_death' },
  urn: { idle: 'mausoleum.mg_w1_urn_no_glow', attack: 'mausoleum.mg_w1_urn_no_glow', death: 'mausoleum.chalice_appear' },
  tutorial_target: { idle: 'level_tutorial.target', attack: 'level_tutorial.target', death: 'level_tutorial.target' },
  rng_acorn_maker: { idle: 'platformingforest.acorn_fly', attack: 'platformingforest.acorn_drop', death: 'platformingexplosions.generic_lg_explosion_a' },
  rng_dragonfly: { idle: 'platformingtree.lv1_2_dragonfly_idle', attack: 'platformingtree.lv1_2_dragonfly_attack', death: 'platformingtree.lv1_2_dragonfly_death' },
};

const BOSS_FORM_ANIM_MAP = Object.fromEntries(
  Object.entries(BOSS_FORM_ANIM_SETS).map(([k, v]) => [k, v.idle])
);

const BOSS_MUGSHOT_MAP = {
  potato: 'mugshots.death_card_mugshot_potato',
  onion: 'mugshots.death_card_mugshot_onion',
  carrot: 'mugshots.death_card_mugshot_carrot',
  slime_small: 'mugshots.death_card_mugshot_slime',
  slime_big: 'mugshots.death_card_mugshot_slime2',
  tombstone: 'mugshots.death_card_mugshot_slime3grave',
  blimp_lady: 'mugshots.death_card_mugshot_blimp',
  taurus: 'mugshots.death_card_mugshot_blimp1',
  gemini: 'mugshots.death_card_mugshot_blimp1',
  sagittarius: 'mugshots.death_card_mugshot_blimp1',
  moon: 'mugshots.death_card_mugshot_moon',
  flower_1: 'mugshots.death_card_mugshot_flower',
  flower_2: 'mugshots.death_card_mugshot_superflower',
  frogs_1: 'mugshots.death_card_mugshot_frogs1',
  frogs_2: 'mugshots.death_card_mugshot_frogs2',
  frogs_slot: 'mugshots.death_card_mugshot_frogs3slotmachine',
  candy_castle: 'mugshots.death_card_mugshot_gumball',
  baroness_head: 'mugshots.death_card_mugshot_baronesshead',
  clown_car: 'mugshots.death_card_mugshot_clown',
  clown_helium: 'mugshots.death_card_mugshot_clown_balloon',
  clown_horse: 'mugshots.death_card_mugshot_clown_horse',
  clown_swing: 'mugshots.death_card_mugshot_clown_carousel',
  genie_1: 'mugshots.death_card_mugshot_genie1',
  genie_pillars: 'mugshots.death_card_mugshot_geniepillar',
  genie_puppet: 'mugshots.death_card_mugshot_marionette',
  genie_giant: 'mugshots.death_card_mugshot_genie3',
  dragon_1: 'mugshots.death_card_mugshot_dragon1',
  dragon_2: 'mugshots.death_card_mugshot_dragon2flame',
  dragon_3: 'mugshots.death_card_mugshot_dragon3hydra',
  bird_house: 'mugshots.death_card_mugshot_bird_house',
  bird_son: 'mugshots.death_card_mugshot_bird_baby',
  bird_stretcher: 'mugshots.death_card_mugshot_bird_stretcher',
  bee_cop: 'mugshots.death_card_mugshot_beecop',
  bee_queen: 'mugshots.death_card_mugshot_queenbee',
  bee_plane: 'mugshots.death_card_mugshot_beeplane',
  pirate_1: 'mugshots.death_card_mugshot_pirate',
  pirate_ship: 'mugshots.death_card_mugshot_pirateboat',
  sally_1: 'mugshots.death_card_mugshot_sally_ph1',
  sally_2: 'mugshots.death_card_mugshot_sally2',
  sally_angel: 'mugshots.death_card_mugshot_sally_angel',
  sally_finale: 'mugshots.wide_death_card_mugshot_sally_god_form',
  mouse_can: 'mugshots.death_card_mugshot_mouse1',
  mouse_broken: 'mugshots.death_card_mugshot_mouse2',
  mouse_cat: 'mugshots.death_card_mugshot_cat',
  robot_1: 'mugshots.death_card_mugshot_robot1',
  robot_head: 'mugshots.death_card_mugshot_robot2',
  robot_gem: 'mugshots.death_card_mugshot_robot3scientist',
  mermaid_1: 'mugshots.death_card_mugshot_mermaid1',
  mermaid_2: 'mugshots.death_card_mugshot_merdusa2',
  mermaid_3: 'mugshots.death_card_mugshot_merdusa2',
  train_specter: 'mugshots.death_card_mugshot_eyeballghost',
  train_skeleton: 'mugshots.death_card_mugshot_skeleton',
  train_ghouls: 'mugshots.death_card_mugshot_lollipopghost',
  train_engine: 'mugshots.death_card_mugshot_ghosttrain',
  king_dice: 'mugshots.death_card_mugshot_kingdice_justface',
  devil_1: 'mugshots.death_card_mugshot_devil_ph1',
  devil_2: 'mugshots.death_card_mugshot_devil_ph3',
  devil_3: 'mugshots.death_card_mugshot_devil_ph3',
  devil_4: 'mugshots.death_card_mugshot_devil_ph3',
  kd_booze: 'mugshots.death_card_mugshot_alcohol',
  kd_chips: 'mugshots.death_card_mugshot_chipstack',
  kd_cigar: 'mugshots.death_card_mugshot_cigar',
  kd_domino: 'mugshots.death_card_mugshot_domino',
  kd_rabbit: 'mugshots.death_card_mugshot_rabbit',
  kd_horse: 'mugshots.death_card_mugshot_skeletonhorse',
  kd_roulette: 'mugshots.death_card_mugshot_roulette',
  kd_eightball: 'mugshots.death_card_mugshot_8ball',
  kd_memory: 'mugshots.death_card_mugshot_monkey',
  urn: 'mugshots.death_card_mugshot_mausoleum_ghosts1',
};

const BOSS_TITLECARD_MAP = {
  veggies: 'titlecards.title_card_veggie',
  slime: 'titlecards.title_card_slime',
  blimp: 'titlecards.title_card_blimp',
  flower: 'titlecards.title_card_flower',
  frogs: 'titlecards.title_card_frogs',
  baroness: 'titlecards.title_card_baroness',
  clown: 'titlecards.title_card_clown',
  genie: 'titlecards.title_card_genie',
  dragon: 'titlecards.title_card_dragon',
  bird: 'titlecards.title_card_bird',
  bee: 'titlecards.title_card_bee',
  pirate: 'titlecards.title_card_pirate',
  sally: 'titlecards.title_card_sally',
  mouse: 'titlecards.title_card_mouse',
  robot: 'titlecards.title_card_robot',
  mermaid: 'titlecards.title_card_mermaid',
  train: 'titlecards.title_card_train',
  kingdice: 'titlecards.title_card_king_dice',
  devil: 'titlecards.title_card_devil',
  mausoleum1: 'titlecards.title_card_stage_1',
  mausoleum2: 'titlecards.title_card_stage_2',
  mausoleum3: 'titlecards.title_card_stage_3',
  forest_follies: 'titlecards.title_card_stage_1',
  treetop_trouble: 'titlecards.title_card_stage_2',
};

const BOSS_STAGE_CONFIG = {
  veggies: {
    type: 'layered',
    key: 'veggies_bg.veggie_bg',
    // veggie_bg_0012 (idx 11) is furthest sky/pasture descending to 0003 (idx 2); [1, 0] render in foreground
    indices: [11, 10, 9, 8, 7, 6, 5, 4, 3, 2],
    fgIndices: [1, 0],
    clouds: 'veggies_bg.veggie_bg_clouds',
    extraAnim: { key: 'veggies_bg.veggie_tireswing', x: 362, y: 236, h: 165 },
  },
  slime: {
    type: 'slime_forest',
    bgLayers: ['slime.lg_clouds', 'slime.sm_clouds', 'slime.back_planea', 'slime.back_planeb', 'slime.main_plane_3', 'slime.main_plane_2', 'slime.main_plane_1', 'slime.lightrays_front'],
  },
  blimp: {
    type: 'plane_layers',
    sky: 'flyingblimp.blimp_sky',
    skyNight: 'flyingblimp.blimp_sky_night',
    clouds: 'flyingblimp.blimp_clouds',
    cloudsNight: 'flyingblimp.blimp_clouds_night',
    farHills: 'flyingblimp.blimp_light_hills',
    farHillsNight: 'flyingblimp.blimp_light_hills_night',
    nearHills: 'flyingblimp.blimp_dark_hills',
    nearHillsNight: 'flyingblimp.blimp_dark_hills_night',
    smallForest: 'flyingblimp.blimp_small_forest_a',
    smallForestNight: 'flyingblimp.blimp_small_forest_a_night',
    medForest: 'flyingblimp.blimp_medium_forest',
    medForestNight: 'flyingblimp.blimp_medium_forest_night',
    largeForest: 'flyingblimp.blimp_large_forest',
    largeForestNight: 'flyingblimp.blimp_large_forest_night',
    ground: 'flyingblimp.blimp_main_ground',
    groundNight: 'flyingblimp.blimp_main_ground_night',
    starsNight: 'flyingblimp.blimp_stars_night',
    twinkleNight: 'flyingblimp.blimp_twinkle_night',
  },
  flower: {
    type: 'flower_meadow',
    skyKey: 'flower_bg.sky',
    sunKey: 'flower_bg.sun',
    seaKey: 'flower_bg.sea',
    waterTwinkleKey: 'flower_bg.water_twinkle',
    hillsKey: 'flower_bg.hills',
    mainKey: 'flower_bg.main',
    fgKey: 'flower_bg.fg',
    fgBushKey: 'flower_bg.fg_bush',
    bgLayers: ['flower.bg_clouds_a', 'flower.bg_clouds_b'],
    platformKey: 'flower.flowerplatforma',
    platformPropKey: 'flower.flowerplatheli',
    platformShadowKey: 'flower.flowerplatsha',
  },
  frogs: {
    type: 'frogs_lounge',
    bgLayers: ['frogs.jazzbar_e_booths', 'frogs.jazzbar_d_stage', 'frogs.jazzbar_c_mid', 'frogs.jazzbar_b_tables', 'frogs.jazzbar_a_plants'],
    crowdLayers: [
      { key: 'frogs.jazz_crowdb', x: 640, y: 392, h: 162 },
      { key: 'frogs.jazz_girls', x: 425, y: 382, h: 112 },
      { key: 'frogs.jazz_waiter', x: 185, y: 468, h: 185 },
      { key: 'frogs.jazz_crowda', x: 525, y: 472, h: 240 },
    ],
  },
  tutorial: {
    type: 'tutorial_room',
  },
  forest_follies: {
    type: 'rng_forest',
  },
  treetop_trouble: {
    type: 'rng_tree',
  },
  baroness: {
    type: 'layers',
    bgLayers: ['baroness.sky_loop', 'baroness.cloud'],
    fenceKey: 'baroness.fence_loop',
    floorKey: 'baroness.ground_loop',
    platformKey: 'baroness.candy_platform',
  },
  clown: {
    type: 'layers',
    bgLayers: ['clown.bg_top_clouds', 'clown.bg_cloud', 'clown.bg_low_cloud', 'clown.bg_ferris_light', 'clown.bg_main_tent_light', 'clown.bg_main_booth_light', 'clown.bg_main_fence_light'],
  },
  genie: {
    type: 'layers',
    bgLayers: ['genie_bg.genie_bg_sky_loop', 'genie_bg.genie_bg_mountains_sunny', 'genie_bg.genie_bg_forest_sunny', 'genie_bg.genie_bg_pillars_bricks_btm_sunny', 'genie_bg.genie_bg_pillars_base_a_sunny'],
  },
  dragon: {
    type: 'layers',
    bgLayers: ['dragon_bg.dragon_background_sky', 'dragon_bg.dragon_background_clouds', 'dragon_bg.dragon_foreground_clouds'],
    spireKey: 'dragon_bg.dragon_spire',
    platformKey: 'dragonlevel_nobg.cloud_a_boil',
    rainKey: 'dragonlevel_rain.dragon_ph3_rain_big_white',
  },
  bird: {
    type: 'layers',
    bgLayers: ['flyingblimp.blimp_sky', 'flyingblimp.blimp_clouds'],
    // fallback reuse if no bird sky; let's prefer bird stage cloud/house props
    useSkyGradient: true,
    propKey: 'flyingbird.bird_feather_house',
  },
  bee: {
    type: 'bee_hive',
    floorKey: 'bee.honey_lava_a',
    platformKey: null,
  },
  pirate: {
    type: 'layers',
    bgLayers: ['pirate.clouds_a', 'pirate.clouds_b', 'pirate.clouds_c', 'pirate.watera', 'pirate.waterb'],
    floorKey: 'pirate.piratedocka',
    shipKey: 'pirate.boat_idle',
  },
  sally: {
    type: 'layers',
    bgLayers: ['sally_bg.sally_bg_church_sky', 'sally_bg.sally_bg_church_backdrop', 'sally_bg.sally_bg_church_pews', 'sally_bg.sally_bg_church_banner', 'sally_bg.sally_bg_church_side_curtains', 'sally_bg.sally_bg_church_chandelier', 'sally_bg.sally_bg_fg_mid_floor'],
  },
  mouse: {
    type: 'layers',
    bgLayers: ['elderkettle.ek_bg_main'],
    useWarmWall: true,
    propKey: 'mouse.cat_paw_main',
  },
  robot: {
    type: 'layers',
    bgLayers: ['robot.bg_clouds', 'robot.junkyard_mid_piles'],
  },
  mermaid: {
    type: 'layers',
    bgLayers: ['flyingmermaid.mermaid_bg_clouds', 'flyingmermaid.mm_back_water_d', 'flyingmermaid.mm_back_water_b', 'flyingmermaid.mm_front_water'],
  },
  train: {
    type: 'train_bg',
    trackBack: 'train.phantom_train_tracks_back',
    trackFront: 'train.phantom_train_tracks_front',
    platformKey: 'train.hand_car_top',
  },
  kingdice: {
    type: 'layers',
    bgLayers: ['dicehouse.die_house_bg', 'dicehouse.die_house_clouds_a', 'dicehouse.die_house_fg'],
  },
  devil: {
    type: 'layers',
    bgLayers: ['devil_bg.devil_bg_volcanos', 'devil_bg.devil_bg_ph_1_pillars', 'devil_bg.devil_bg_ph_1_chair_big'],
    platformKey: 'devillevelp3.ph3_devil_platforms_a',
  },
  mausoleum: {
    type: 'mausoleum_hall',
    bgLayers: ['mausoleum.window_light_rays'],
    useDarkHall: true,
  },
};

function getBossPackId(bossDef) {
  if (!bossDef) return 'boss_veggies';
  if (bossDef.mode === 'run_and_gun') return 'run_and_gun_isle1';
  if (bossDef.mode === 'tutorial' || bossDef.id === 'tutorial') return 'tutorial';
  if (bossDef.mode === 'mausoleum' || String(bossDef.id).startsWith('mausoleum')) return 'boss_mausoleum';
  if (bossDef.mode === 'diceboard' || String(bossDef.id).startsWith('kd_') || bossDef.id === 'kingdice') return 'boss_kingdice';
  return `boss_${bossDef.id}`;
}

function getPacksForState(state, screenOverride = null, bossDefOverride = null) {
  const scr = screenOverride || state.screen;
  const packs = ['core'];
  if (scr === 'story_intro' || scr === 'story_bad' || scr === 'story_outro') packs.push('story');
  else if (scr === 'house') packs.push('elderkettle', 'tutorial');
  else if (scr === 'shop') packs.push('shop');
  else if (scr === 'map') packs.push(`map_${state.save?.currentIsle || 'isle1'}`, 'dicehouse');
  else if (scr === 'diceboard') packs.push('boss_kingdice', 'dicehouse');
  else if (scr === 'devil_choice') packs.push('story', 'boss_devil');
  else if (scr === 'win') packs.push('win', getBossPackId(bossDefOverride || state.boss?.def));
  else if (scr === 'difficulty' || scr === 'intro' || scr === 'playing' || scr === 'paused' || scr === 'knockout' || scr === 'gameover') {
    packs.push('supers');
    const bDef = bossDefOverride || state.boss?.def;
    if (bDef) {
      const bPack = getBossPackId(bDef);
      packs.push(bPack);
      if (bDef.id === 'flower') packs.push('boss_veggies');
      if (bDef.id === 'mouse') packs.push('elderkettle');
    }
  }
  return Array.from(new Set(packs));
}

function resolveAnimKey(spriteBank, preferredKey, fallbackKey) {
  const anims = spriteBank?.animations;
  if (!anims) return preferredKey;
  if (anims[preferredKey]?.frames?.length) return preferredKey;
  if (fallbackKey && anims[fallbackKey]?.frames?.length) return fallbackKey;
  return preferredKey;
}

function getBulletAnimMeta(b, spriteBank) {
  const targetHeight = b.isEx
    ? 84
    : (b.r || 0) >= 16
      ? 64
      : Math.max(36, Math.min(64, Math.round((b.r || 10) * 4.0)));

  if (b.isPlaneBomb) {
    return {
      animKey: resolveAnimKey(spriteBank, 'playerplane.ch_schmup_bomb_bullet', 'player.weapon_peashot_main'),
      isDirectional: true,
      targetHeight,
    };
  }
  const color = (b.color || '').toLowerCase();
  if (b.isEx) {
    if (b.planeMagnet) {
      return { animKey: resolveAnimKey(spriteBank, 'playerplane.ch_shmup_ex_magnet', 'player.weapon_homing_ex'), isDirectional: true, targetHeight: 68 };
    }
    if (b.isPlane || b.planeEx) {
      return { animKey: resolveAnimKey(spriteBank, 'playerplane.ch_shmup_ex_bullet', 'player.weapon_peashot_ex_loop'), isDirectional: true, targetHeight: 88 };
    }
    if (color.includes('ff5') || color.includes('e03')) {
      return { animKey: resolveAnimKey(spriteBank, 'player.spread_ex_idle', 'player.weapon_peashot_ex_loop'), isDirectional: true, targetHeight };
    }
    if (color.includes('7aff') || color.includes('55ff')) {
      return { animKey: resolveAnimKey(spriteBank, 'player.weapon_homing_ex', 'player.weapon_peashot_ex_loop'), isDirectional: false, targetHeight };
    }
    if (color.includes('a96')) {
      return { animKey: resolveAnimKey(spriteBank, 'player.weapon_lobber_ex_loop', 'player.weapon_peashot_ex_loop'), isDirectional: false, targetHeight };
    }
    if (color.includes('6ef') || color.includes('0ff')) {
      return { animKey: resolveAnimKey(spriteBank, 'player.weapon_roundabout_ex_loop', 'player.weapon_peashot_ex_loop'), isDirectional: false, targetHeight };
    }
    if (color.includes('ffe')) {
      return { animKey: resolveAnimKey(spriteBank, 'player.weapon_charge_large_loop', 'player.weapon_peashot_ex_loop'), isDirectional: true, targetHeight };
    }
    return { animKey: resolveAnimKey(spriteBank, 'player.weapon_peashot_ex_loop', 'player.weapon_peashot_main'), isDirectional: true, targetHeight };
  }

  if (b.homing) {
    return { animKey: resolveAnimKey(spriteBank, 'player.weapon_homing', 'player.weapon_peashot_main'), isDirectional: true, targetHeight };
  }
  if (b.gravity > 0 && b.bounces > 0) {
    return { animKey: resolveAnimKey(spriteBank, 'player.weapon_lobber_loop', 'player.weapon_peashot_main'), isDirectional: false, targetHeight };
  }
  if (b.boomerang) {
    return { animKey: resolveAnimKey(spriteBank, 'player.roundabout_loopa', 'player.weapon_peashot_main'), isDirectional: false, targetHeight };
  }
  if ((b.r || 0) >= 16) {
    return { animKey: resolveAnimKey(spriteBank, 'player.weapon_charge_level1', 'player.weapon_peashot_main'), isDirectional: true, targetHeight };
  }
  if (color.includes('ff5') || color.includes('e03')) {
    return { animKey: resolveAnimKey(spriteBank, 'player.spread_small_idle', 'player.weapon_peashot_main'), isDirectional: true, targetHeight };
  }
  if (b.planeShot) {
    const variants = [
      'playerplane.schmup_peashot_bullet_a',
      'playerplane.schmup_peashot_bullet_b',
      'playerplane.schmup_peashot_bullet_c',
    ];
    const vKey = variants[(b.planeVariant || 0) % 3];
    return {
      animKey: resolveAnimKey(spriteBank, vKey, 'player.weapon_peashot_main'),
      isDirectional: true,
      targetHeight: (b.r || 9) <= 6 ? 24 : 38,
    };
  }
  return { animKey: resolveAnimKey(spriteBank, 'player.weapon_peashot_main', 'player.weapon_peashot_main'), isDirectional: true, targetHeight };
}

function getEnemyBulletAnimMeta(eb, spriteBank) {
  if (eb.spriteKey) {
    return {
      animKey: resolveAnimKey(spriteBank, eb.spriteKey, 'playerfx.cuphead_parryeffecta'),
      isDirectional: Boolean(eb.directional),
    };
  }
  const form = eb.form || '';
  const pink = Boolean(eb.parryable);
  let key = null;
  let directional = false;

  if (eb.kind === 'card') {
    key = pink ? 'dicekingmain.kingdice_card_heart_walk' : 'dicekingmain.kingdice_card_spade_walk';
  } else if (eb.kind === 'ha') {
    key = 'flyingblimp.blimp_ha';
    directional = false;
  } else if (eb.kind === 'blimp_bullet') {
    key = pink ? 'blimpenemybullet.blimp_enemy_bullet_pinka' : 'blimpenemybullet.blimp_enemy_bullet_a';
    directional = true;
  } else if (eb.kind === 'gemini_bullet') {
    key = 'blimpenemybullet.blimp_enemy_bullet_b';
    directional = true;
  } else if (eb.kind === 'sagg_arrow') {
    key = 'flyingblimp.sagg_arrow_fx';
    directional = true;
  } else if (eb.kind === 'moon_star') {
    key = pink ? 'flyingblimp.pink_blimp_star_c' : 'flyingblimp.blimp_star_a';
  } else if (eb.kind === 'boomerang') {
    key = 'flower.boomerang';
  } else if (eb.kind === 'acorn') {
    key = 'flower.acorn_spin';
    directional = true;
  } else if (eb.kind === 'seed_blue') {
    key = 'flower.a_pod_one';
  } else if (eb.kind === 'seed_purple') {
    key = 'flower.b_pod_one';
  } else if (eb.kind === 'seed_pink') {
    key = 'flower.c_pod_one';
  } else if (eb.kind === 'pollen') {
    key = pink ? 'flower.pink_flower_puffball' : 'flower.puffball';
  } else if (eb.kind === 'mini_petal') {
    key = 'flower.mini_pink_bullet';
  } else if (eb.kind === 'frog_fist') {
    key = pink ? 'frogs.shortfrog_fist_p' : 'frogs.shortfrog_fist';
  } else if (eb.kind === 'frog_clap') {
    key = 'frogs.shorfrog_clap_ball';
  } else if (eb.kind === 'slot_coin') {
    key = 'frogs.tallfrog_slotman_coin';
  } else if (form === 'potato') {
    key = pink ? 'veggies.veggie_potato_shot_pink' : 'veggies.veggie_potato_shot';
  } else if (form === 'onion') {
    key = pink ? 'veggies.veggie_onion_tear_drop_pink' : 'veggies.veggie_onion_tear_drop_a';
  } else if (form === 'carrot') {
    key = 'veggies.carrot_hypno_ring';
  } else if (form.startsWith('slime')) {
    key = 'slime.lg_slime_dust_a';
  } else if (form === 'blimp_lady' || form === 'taurus' || form === 'sagittarius' || form === 'moon') {
    key = pink ? 'blimpenemybullet.blimp_enemy_bullet_pinka' : 'flyingblimp.blimp_star_a';
    directional = pink;
  } else if (form.startsWith('flower')) {
    key = pink ? 'flower.mini_pink_bullet' : 'flower.acorn_spin';
  } else if (form.startsWith('frogs')) {
    key = pink ? 'frogs.shortfrog_fist_p' : 'frogs.tallfrog_firefly_idle';
  } else if (form.startsWith('candy') || form.startsWith('baroness')) {
    key = 'baroness.candycorn_mini_chomp';
  } else if (form.startsWith('clown')) {
    key = pink ? 'clown.green_clown_horse_horseshoe_sparkle_a' : 'clown.duck_spark';
  } else if (form.startsWith('genie')) {
    key = pink ? 'flyinggenielevel_nobg.genie_ph1_scimitar_spin_pink' : 'flyinggenielevel_nobg.genie_ph1_scimitar_spin';
  } else if (form.startsWith('dragon')) {
    key = pink ? 'dragonlevel_nobg.dragon_bullet_pink' : 'dragonlevel_nobg.dragon_bullet_orange';
    directional = true;
  } else if (form.startsWith('bird')) {
    key = pink ? 'flyingbird.birdhouse_ph3_nurse_bird_pill_whole_pink' : 'flyingbird.egg_spin_a';
  } else if (form.startsWith('bee')) {
    key = pink ? 'bee.bomb_stinger_pink_a' : 'bee.bullet_bee';
  } else if (form.startsWith('pirate')) {
    key = pink ? 'pirate.peabullet_a' : 'pirate.boatcannonball';
  } else if (form.startsWith('sally')) {
    key = pink ? 'sallystageplay.sally_ph2_ruler_spin_pink' : 'sallystageplay.sally_ph1_2_fan_toss_spin';
  } else if (form.startsWith('mouse')) {
    key = 'mouse.bottlecap_a';
  } else if (form.startsWith('robot')) {
    key = pink ? 'robot.inventor_gem_pink_bullets' : 'robot.inventor_gem_blue_bullets';
  } else if (form.startsWith('mermaid')) {
    key = pink ? 'flyingmermaid.tall_eel_bullet_pink' : 'flyingmermaid.tall_eel_bullet';
  } else if (form.startsWith('train')) {
    key = 'train.bone_spiral_horizontal';
  } else if (form === 'kd_rabbit') {
    key = pink ? 'dicerabbit.kd_bunny_bubble_pink' : 'dicerabbit.kd_bunny_skull_blue';
  } else if (form === 'kd_horse') {
    key = pink ? 'diceflyinghorse.kd_horse_horseshoe_pink_a' : 'diceflyinghorse.kd_horse_horseshoe_gold_a';
  } else if (form.startsWith('devil')) {
    key = pink ? 'devillevelp1.devil_ph1_fire_orb_pink_a' : 'devillevelp1.devil_ph1_fire_orb_a';
  }

  return {
    animKey: resolveAnimKey(
      spriteBank,
      key || (pink ? 'playerfx.cuphead_parryeffecta' : 'explosion_small.xs_explosion_light'),
      'playerfx.cuphead_parryeffecta'
    ),
    isDirectional: directional,
  };
}

function createAssetPackManager(baseUrl, spriteBank, isDestroyed = () => false) {
  const ASSET_REV = '20261205e';
  const loadedPacks = new Set();
  const inFlight = new Map();
  let packIndex = null;

  const SHOP_ESSENTIAL_KEYS = new Set([
    'shop.draped_fabric',
    'shop.table',
    'shop.table_chalkboard',
    'shop.pig_idle',
    'shop.chalk_coin',
    'shop.weapon_spread',
    'shop.weapon_homing',
    'shop.weapon_bounce',
    'shop.weapon_charge',
    'shop.weapon_boomerang',
    'shop.charm_hp_one',
    'shop.item_hp2',
    'shop.charm_smoke_dash',
    'shop.charm_coffee',
    'shop.item_sugarcube',
    'shop.item_whetstone',
  ]);

  const isFileProto = typeof window !== 'undefined' && window.location?.protocol === 'file:';

  function withRev(relPath) {
    const u = new URL(relPath, baseUrl);
    if (!isFileProto) u.searchParams.set('v', ASSET_REV);
    return u.href;
  }

  function loadScriptOnce(urlStr) {
    return new Promise((resolve, reject) => {
      if (typeof document === 'undefined') {
        reject(new Error('No DOM document for offline script pack load.'));
        return;
      }
      const s = document.createElement('script');
      s.src = urlStr;
      s.async = true;
      s.onload = () => {
        s.remove();
        resolve();
      };
      s.onerror = () => {
        s.remove();
        reject(new Error(`Failed loading offline pack script: ${urlStr}`));
      };
      document.head.appendChild(s);
    });
  }

  async function loadPackData(packId) {
    if (typeof window !== 'undefined' && window.__CUPHEAD_PACKS__ && window.__CUPHEAD_PACKS__[packId]) {
      return window.__CUPHEAD_PACKS__[packId];
    }
    if (!isFileProto) {
      try {
        const res = await fetch(withRev(`packs/${packId}.json`));
        if (res.ok) return await res.json();
      } catch (_) {}
    }
    await loadScriptOnce(withRev(`packs/${packId}.pack.js`));
    if (typeof window !== 'undefined' && window.__CUPHEAD_PACKS__ && window.__CUPHEAD_PACKS__[packId]) {
      return window.__CUPHEAD_PACKS__[packId];
    }
    throw new Error(`Missing sprite pack ${packId}`);
  }

  function loadImage(urlStr) {
    return new Promise((resolve) => {
      const img = new Image();
      let settled = false;
      const done = (val) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(val);
      };
      const timer = setTimeout(() => done(null), 6000);
      img.decoding = 'async';
      img.onload = () => done(img);
      img.onerror = () => done(null); // Do not brick gameplay if a secondary frame fails
      img.src = urlStr;
    });
  }

  async function runWithConcurrency(jobs, limit = 12) {
    let cursor = 0;
    const workers = [];
    const count = Math.min(limit, jobs.length);
    for (let w = 0; w < count; w++) {
      workers.push((async () => {
        while (cursor < jobs.length) {
          if (isDestroyed()) return;
          const idx = cursor++;
          await jobs[idx]();
        }
      })());
    }
    await Promise.all(workers);
  }

  async function ensureIndex() {
    if (packIndex) return packIndex;
    if (typeof window !== 'undefined' && window.__CUPHEAD_PACK_INDEX__) {
      packIndex = window.__CUPHEAD_PACK_INDEX__;
      return packIndex;
    }
    if (!isFileProto) {
      try {
        const res = await fetch(withRev('packs/index.json'));
        if (res.ok) {
          packIndex = await res.json();
          return packIndex;
        }
      } catch (_) {}
    }
    try {
      await loadScriptOnce(withRev('packs/index.pack.js'));
      if (typeof window !== 'undefined' && window.__CUPHEAD_PACK_INDEX__) {
        packIndex = window.__CUPHEAD_PACK_INDEX__;
      }
    } catch (_) {}
    return packIndex;
  }

  async function ensurePack(packId, onProgress) {
    if (loadedPacks.has(packId)) return;
    if (inFlight.has(packId)) return inFlight.get(packId);

    const job = (async () => {
      await ensureIndex();
      const packData = await loadPackData(packId);
      let entries = Object.entries(packData.animations || {});
      if (packId === 'shop') {
        entries = entries.filter(([animKey]) => SHOP_ESSENTIAL_KEYS.has(animKey));
      }

      const frameJobs = [];
      let done = 0;
      let totalFrames = 0;
      const newAnims = {};

      for (const [animKey, anim] of entries) {
        if (spriteBank.animations[animKey]?.frames?.every((fr) => fr.image)) continue;
        const clonedFrames = [];
        for (const fr of anim.frames || []) {
          const cf = { ...fr, image: null };
          clonedFrames.push(cf);
          totalFrames += 1;
          const urlStr = withRev(fr.path);
          frameJobs.push(async () => {
            const img = await loadImage(urlStr);
            cf.image = img;
            done += 1;
            if (!isDestroyed() && onProgress && (done % 10 === 0 || done === totalFrames)) {
              onProgress(done, totalFrames, packId);
            }
          });
        }
        newAnims[animKey] = { ...anim, frames: clonedFrames };
      }

      if (onProgress && !isDestroyed()) onProgress(0, totalFrames, packId);
      await runWithConcurrency(frameJobs, 12);
      if (isDestroyed()) return;

      Object.assign(spriteBank.animations, newAnims);
      loadedPacks.add(packId);
    })();

    inFlight.set(packId, job);
    try {
      await job;
    } finally {
      inFlight.delete(packId);
    }
  }

  async function ensurePacks(packIds, onProgress) {
    const missing = packIds.filter((id) => !loadedPacks.has(id));
    if (missing.length === 0) return;
    for (const id of missing) {
      if (isDestroyed()) return;
      await ensurePack(id, onProgress);
    }
  }

  return {
    loadedPacks,
    ensurePack,
    ensurePacks,
    hasPack: (id) => loadedPacks.has(id),
  };
}

function createSpriteAnimator(initialAnimKey, opts = {}) {
  const animator = {
    animKey: initialAnimKey,
    accum: 0,
    frameIdx: 0,
    speed: opts.speed ?? 1,
    loop: opts.loop ?? true,
    pingPong: Boolean(opts.pingPong),
    dir: 1,
    setAnim(nextKey, reset = false, nextSpeed = null, nextPingPong = null) {
      if (nextSpeed !== null && nextSpeed !== undefined) {
        animator.speed = nextSpeed;
      }
      if (nextPingPong !== null && nextPingPong !== undefined) {
        animator.pingPong = Boolean(nextPingPong);
      }
      if (nextKey !== animator.animKey || reset) {
        animator.animKey = nextKey;
        animator.accum = 0;
        animator.frameIdx = 0;
        animator.dir = 1;
      }
    },
    step(dt, spriteBank) {
      const anim = spriteBank?.animations?.[animator.animKey];
      if (!anim || !anim.frames || anim.frames.length <= 1) return;
      const len = anim.frames.length;
      const frameDuration = 1 / Math.max(1, anim.fps || 24);
      animator.accum += Math.max(0, dt) * animator.speed;
      while (animator.accum >= frameDuration) {
        animator.accum -= frameDuration;
        if (animator.loop) {
          if (animator.pingPong && len > 2) {
            if (animator.frameIdx >= len - 1) animator.dir = -1;
            else if (animator.frameIdx <= 0) animator.dir = 1;
            animator.frameIdx = Math.max(0, Math.min(len - 1, animator.frameIdx + animator.dir));
          } else {
            animator.frameIdx = (animator.frameIdx + 1) % len;
          }
        } else {
          animator.frameIdx = Math.min(animator.frameIdx + 1, len - 1);
        }
      }
    },
    getFrame(spriteBank) {
      const anim = spriteBank?.animations?.[animator.animKey];
      if (!anim || !anim.frames || anim.frames.length === 0) return null;
      const frame = anim.frames[animator.frameIdx % anim.frames.length];
      return { anim, frame, image: frame?.image || null };
    },
  };
  return animator;
}

function createSpriteAnimators() {
  return {
    titleLogo: createSpriteAnimator('title.cuphead_title_screen', { speed: 0.85 }),
    hourglass: createSpriteAnimator('scene_loader.hourglass_new', { speed: 1.0 }),
    player: createSpriteAnimator('player.cuphead_idle', { speed: 0.85, pingPong: true }),
    boss: createSpriteAnimator('veggies.veggie_potato_idle', { speed: 1.0, pingPong: true }),
    mapPlayer: createSpriteAnimator('map_player.cuphead_world_map_down_idle', { speed: 0.85, pingPong: true }),
    coin: createSpriteAnimator('level_coin.level_coin', { speed: 1.0 }),
    parryFx: createSpriteAnimator('playerfx.cuphead_parryeffecta', { speed: 1.0 }),
    explosion: createSpriteAnimator('explosion_small.xs_explosion_light', { speed: 1.0 }),
    bossExplosion: createSpriteAnimator('explosion_boss_death.boss_explosion', { speed: 1.0 }),
    shopPig: createSpriteAnimator('shop.pig_idle', { speed: 0.85 }),
    elderKettle: createSpriteAnimator('elderkettle.elder_kettle_idle', { speed: 0.85 }),
    kettleBottle: createSpriteAnimator('elderkettle.ek_bottle_boil', { speed: 0.85 }),
    dieHouseKd: createSpriteAnimator('dicehouse.kingdice_house_idle', { speed: 0.85 }),
    winCircle: createSpriteAnimator('win_screen.winscreen_circle', { speed: 0.85 }),
    winCuphead: createSpriteAnimator('win_screen.winscreen_ch', { speed: 0.85 }),
    winBanner: createSpriteAnimator('win_screen.results_banner_golly', { loop: false, speed: 0.9 }),
    winStars: createSpriteAnimator('win_screen.results_fx_stars', { speed: 0.9 }),
    winStarAppear: createSpriteAnimator('win_screen.winscreen_star_appear', { loop: false, speed: 0.9 }),
    cutsceneDevil: createSpriteAnimator('cutscene_devil.devil_cinema_sit_idle', { speed: 0.85 }),
    cutsceneFire: createSpriteAnimator('cutscene_devil.devil_cinema_fire_a', { speed: 0.9 }),
    badEndChMm: createSpriteAnimator('bad_ending.cutscene_ending_bad_ch+mm', { speed: 0.85 }),
    fightReady: createSpriteAnimator('ui_shared.fight_ready', { speed: 1.0 }),
    fightWallop: createSpriteAnimator('ui_shared.fight_wallop', { speed: 1.0 }),
    fightKnockout: createSpriteAnimator('ui_shared.fight_knockout', { speed: 1.0 }),
    fightYouDied: createSpriteAnimator('ui_shared.fight_youdied', { speed: 1.0 }),
    flameA: createSpriteAnimator('flame_a.burn', { speed: 0.9 }),
    flameB: createSpriteAnimator('flame_b.burn', { speed: 0.9 }),
    titleLeft: createSpriteAnimator('player.cuphead_idle', { speed: 0.85, pingPong: true }),
    titleRight: createSpriteAnimator('devillevelp1.devil_idle', { speed: 0.9 }),
  };
}

function stepEntityList(list, dt, fps = 24) {
  if (!list || list.length === 0) return;
  const frameDuration = 1 / Math.max(1, fps);
  for (let i = 0; i < list.length; i++) {
    const ent = list[i];
    if (ent.animAccum === undefined) {
      ent.animAccum = 0;
      ent.animFrame = 0;
    }
    ent.animAccum += dt;
    while (ent.animAccum >= frameDuration) {
      ent.animAccum -= frameDuration;
      ent.animFrame += 1;
    }
  }
}

function stepAllAnimators(dt, state) {
  const sprites = state.sprites;
  if (!sprites || !sprites.ready) return;

  const animators = sprites.animators;
  const p = state.player;
  let lockPlayerFrameToSync = false;
  if (p) {
    const firing = p.fireCooldown > 0 || p.chargeHold > 0.1 || p.superBeamTimer > 0;
    if (p.isPlane) {
      if (p.planeExTimer > 0) {
        const exKey = p.vy < -35
          ? 'playerplane.cuphead_plane_ex_up'
          : p.vy > 35
            ? 'playerplane.cuphead_plane_ex_down'
            : 'playerplane.cuphead_plane_ex';
        const resolved = resolveAnimKey(sprites, exKey, 'playerplane.cuphead_plane_idle_straight');
        const fc = sprites.animations[resolved]?.frames?.length || 1;
        const prog = Math.max(0, Math.min(0.9999, 1 - p.planeExTimer / Math.max(0.01, p.planeExMaxTimer || 0.52)));
        animators.player.animKey = resolved;
        animators.player.accum = 0;
        animators.player.dir = 1;
        animators.player.frameIdx = Math.min(fc - 1, Math.floor(prog * fc));
        lockPlayerFrameToSync = true;
      } else if (p.parryState === 'parrying') animators.player.setAnim('playerplane.cuphead_plane_parry', false, 1.0, false);
      else if (p.vy < -35) animators.player.setAnim('playerplane.cuphead_plane_idle_up', false, 0.9, true);
      else if (p.vy > 35) animators.player.setAnim('playerplane.cuphead_plane_idle_down', false, 0.9, true);
      else animators.player.setAnim('playerplane.cuphead_plane_idle_straight', false, 0.9, true);
    } else if (p.exTimer > 0) {
      let dirStr = 'straight';
      if (p.exAimY < -0.5) dirStr = Math.abs(p.exAimX) > 0.35 ? 'diagonal_up' : 'up';
      else if (p.exAimY > 0.5) dirStr = Math.abs(p.exAimX) > 0.35 ? 'diagonal_down' : 'down';
      const exKey = `player.cuphead_ex_${dirStr}${p.exAir ? '_air' : ''}`;
      const resolved = resolveAnimKey(sprites, exKey, 'player.cuphead_ex_straight');
      const fc = sprites.animations[resolved]?.frames?.length || 1;
      const prog = Math.max(0, Math.min(0.9999, 1 - p.exTimer / Math.max(0.01, p.exMaxTimer || 0.42)));
      animators.player.animKey = resolved;
      animators.player.accum = 0;
      animators.player.dir = 1;
      animators.player.frameIdx = Math.min(fc - 1, Math.floor(prog * fc));
      lockPlayerFrameToSync = true;
    } else if (p.hitStunTimer > 0) {
      animators.player.setAnim('player.cuphead_death_body', false, 1.0, false);
    } else if (p.dashState === 'dashing') {
      animators.player.setAnim(p.grounded ? 'player.cuphead_dash' : 'player.cuphead_dash_air', false, 1.0, false);
    } else if (p.parryState === 'parrying') {
      animators.player.setAnim('player.cuphead_parry', false, 1.0, false);
    } else if (p.ducking) {
      if (firing) animators.player.setAnim('player.cuphead_duck_shoot', false, 1.0, false);
      else animators.player.setAnim('player.cuphead_duck_idle', false, 0.8, true);
    } else if (!p.grounded) {
      animators.player.setAnim('player.cuphead_jump', false, 1.0, false);
    } else if (Math.abs(p.vx) > 20) {
      animators.player.setAnim(firing ? 'player.cuphead_run_shoot' : 'player.cuphead_run', false, 1.0, false);
    } else if (firing) {
      let aimAnim = 'player.cuphead_aim_straight';
      if (p.aimY < -0.5) aimAnim = Math.abs(p.aimX) > 0.35 ? 'player.cuphead_aim_diagonal_up' : 'player.cuphead_aim_up';
      else if (p.aimY > 0.5) aimAnim = Math.abs(p.aimX) > 0.35 ? 'player.cuphead_aim_diagonal_down' : 'player.cuphead_aim_down';
      animators.player.setAnim(aimAnim, false, 0.85, true);
    } else {
      animators.player.setAnim('player.cuphead_idle', false, 0.85, true);
    }
  } else {
    animators.player.setAnim('player.cuphead_idle', false, 0.85, true);
  }

  const b = state.boss;
  let lockBossFrameToSync = false;
  if (b) {
    const form = b.custom?.formOverride || b.currentPhase?.form;
    const set = BOSS_FORM_ANIM_SETS[form] || BOSS_FORM_ANIM_SETS.potato;
    if (state.screen === 'knockout' && set.death) {
      const resolvedKey = resolveAnimKey(sprites, set.death, set.idle);
      animators.boss.setAnim(resolvedKey, false, 1.0, false);
    } else if (state.screen === 'intro' && set.intro) {
      const resolvedKey = resolveAnimKey(sprites, set.intro, set.idle);
      const frameCount = sprites.animations[resolvedKey]?.frames?.length || 1;
      const totalDur = Math.max(0.5, state.introDuration || 1.65);
      const prog = Math.max(0, Math.min(0.9999, (totalDur - (state.introTimer || 0)) / totalDur));
      animators.boss.animKey = resolvedKey;
      animators.boss.accum = 0;
      animators.boss.dir = 1;
      animators.boss.frameIdx = Math.min(frameCount - 1, Math.floor(prog * frameCount));
      lockBossFrameToSync = true;
    } else if (b.phaseTransition && b.phaseTransition.animKey) {
      const resolvedKey = resolveAnimKey(sprites, b.phaseTransition.animKey, set.idle);
      const frameCount = sprites.animations[resolvedKey]?.frames?.length || 1;
      const prog = Math.max(0, Math.min(0.9999, b.phaseTransition.elapsed / Math.max(0.01, b.phaseTransition.dur)));
      animators.boss.animKey = resolvedKey;
      animators.boss.accum = 0;
      animators.boss.dir = 1;
      animators.boss.frameIdx = Number.isFinite(b.phaseTransition.frameIdx)
        ? ((b.phaseTransition.frameIdx % frameCount) + frameCount) % frameCount
        : Math.min(frameCount - 1, Math.floor(prog * frameCount));
      lockBossFrameToSync = true;
    } else if (b.attackSync) {
      const targetKey = b.attackSync.animKeyOverride || set.attack || set.idle;
      const resolvedKey = resolveAnimKey(sprites, targetKey, set.idle);
      const frameCount = sprites.animations[resolvedKey]?.frames?.length || 1;
      const prog = Math.max(0, Math.min(0.9999, b.attackSync.elapsed / Math.max(0.01, b.attackSync.duration)));
      animators.boss.animKey = resolvedKey;
      animators.boss.accum = 0;
      animators.boss.dir = 1;
      animators.boss.frameIdx = Math.min(frameCount - 1, Math.floor(prog * frameCount));
      lockBossFrameToSync = true;
    } else if (b.custom?.animOverride) {
      const resolvedKey = resolveAnimKey(sprites, b.custom.animOverride, set.idle);
      animators.boss.setAnim(resolvedKey, false, b.custom.animSpeed || 1.0, !!b.custom.animPingPong);
    } else if (b.continuousAttack && set.attack) {
      const resolvedKey = resolveAnimKey(sprites, set.attack, set.idle);
      animators.boss.setAnim(resolvedKey, false, 1.0, false);
    } else {
      const resolvedKey = resolveAnimKey(sprites, set.idle, set.idle);
      const frameCount = sprites.animations[resolvedKey]?.frames?.length || 1;
      if (frameCount <= 6) {
        animators.boss.setAnim(resolvedKey, false, 0.75, true);
      } else {
        animators.boss.setAnim(resolvedKey, false, 1.0, false);
      }
    }
  }

  if (state.mapPlayer) {
    const mp = state.mapPlayer;
    if (mp.moving) {
      const avx = Math.abs(mp.vx);
      const avy = Math.abs(mp.vy);
      const maxC = Math.max(avx, avy, 1);
      let dirName = 'side';
      if (avy > 0.35 * maxC && avx > 0.35 * maxC) {
        dirName = mp.vy < 0 ? 'diag_up' : 'diag_down';
      } else if (avy > avx * 1.15) {
        dirName = mp.vy < 0 ? 'up' : 'down';
      } else {
        dirName = 'side';
      }
      mp.dirName = dirName;
      const walkKey = resolveAnimKey(
        sprites,
        `map_player.cuphead_world_map_${dirName}_walk`,
        'map_player.cuphead_world_map_side_walk'
      );
      animators.mapPlayer.setAnim(walkKey, false, 0.62, false);
    } else {
      const dirName = mp.dirName || 'down';
      const idleKey = resolveAnimKey(
        sprites,
        `map_player.cuphead_world_map_${dirName}_idle`,
        'map_player.cuphead_world_map_down_idle'
      );
      animators.mapPlayer.setAnim(idleKey, false, 0.46, true);
    }
  }

  const keys = Object.keys(animators);
  for (let i = 0; i < keys.length; i++) {
    if (keys[i] === 'boss' && lockBossFrameToSync) continue;
    if (keys[i] === 'player' && lockPlayerFrameToSync) continue;
    animators[keys[i]].step(dt, sprites);
  }

  stepEntityList(state.bullets, dt, 24);
  stepEntityList(state.enemyBullets, dt, 24);
  stepEntityList(state.homingMinions, dt, 24);
  stepEntityList(state.ghosts, dt, 20);
  stepEntityList(state.particles, dt, 24);
}

function drawSprite(ctx, spriteBank, animKey, frameIdx, worldX, worldY, opts = {}) {
  const anim = spriteBank?.animations?.[animKey];
  if (!anim || !anim.frames || anim.frames.length === 0) return false;
  const idx = ((frameIdx || 0) % anim.frames.length + anim.frames.length) % anim.frames.length;
  const frame = anim.frames[idx];
  const img = frame?.image;
  if (!img || !img.complete || img.naturalWidth === 0) return false;

  const refW = Math.max(1, anim.frameWidth || frame.width);
  const refH = Math.max(1, anim.frameHeight || frame.height);
  const baseScale =
    opts.scale !== undefined
      ? opts.scale
      : opts.targetHeight !== undefined
        ? opts.targetHeight / refH
        : opts.targetWidth !== undefined
          ? opts.targetWidth / refW
          : 1;

  const sx = baseScale * (opts.scaleX ?? 1);
  const sy = baseScale * (opts.scaleY ?? 1);

  const anchor = opts.anchor || 'bottom-center';
  let ax = frame.width / 2;
  let ay = frame.height / 2;
  if (opts.customAnchorX !== undefined || opts.customAnchorY !== undefined) {
    ax = opts.customAnchorX ?? frame.width / 2;
    ay = opts.customAnchorY ?? frame.height;
  } else if (anchor === 'bottom-center-geo') {
    ax = frame.width / 2;
    ay = frame.height;
  } else if (anchor === 'bottom-center') {
    ax = frame.pivot?.x ?? frame.width / 2;
    ay = frame.height;
  } else if (anchor === 'pivot') {
    ax = frame.pivot?.x ?? frame.width / 2;
    ay = frame.pivot?.y ?? frame.height / 2;
  }

  const shouldFlipX = Boolean(opts.flipX) !== Boolean(opts.nativeFacesLeft);

  ctx.save();
  ctx.translate(worldX, worldY);
  if (opts.rotation) ctx.rotate(opts.rotation);
  ctx.scale(shouldFlipX ? -sx : sx, sy);
  if (opts.alpha !== undefined) ctx.globalAlpha *= opts.alpha;
  if (opts.compositeOp) ctx.globalCompositeOperation = opts.compositeOp;
  ctx.drawImage(img, -ax, -ay, frame.width, frame.height);
  if (opts.flash) {
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha *= 0.38;
    ctx.drawImage(img, -ax, -ay, frame.width, frame.height);
  }
  ctx.restore();
  return true;
}

function drawSpriteLayer(ctx, spriteBank, animKey, frameIdx, x, y, w, h, opts = {}) {
  const anim = spriteBank?.animations?.[animKey];
  if (!anim || !anim.frames || anim.frames.length === 0) return false;
  const idx = ((frameIdx || 0) % anim.frames.length + anim.frames.length) % anim.frames.length;
  const frame = anim.frames[idx];
  const img = frame?.image;
  if (!img || !img.complete || img.naturalWidth === 0) return false;

  ctx.save();
  if (opts.alpha !== undefined) ctx.globalAlpha *= opts.alpha;
  if (opts.compositeOp) ctx.globalCompositeOperation = opts.compositeOp;
  if (opts.flipX) {
    ctx.translate(x + w, y);
    ctx.scale(-1, 1);
    ctx.drawImage(img, 0, 0, w, h);
  } else {
    ctx.drawImage(img, x, y, w, h);
  }
  ctx.restore();
  return true;
}

    return { BOSS_FORM_ANIM_SETS, BOSS_FORM_ANIM_MAP, BOSS_MUGSHOT_MAP, BOSS_TITLECARD_MAP, BOSS_STAGE_CONFIG, getBossPackId, getPacksForState, resolveAnimKey, getBulletAnimMeta, getEnemyBulletAnimMeta, createAssetPackManager, createSpriteAnimator, createSpriteAnimators, stepAllAnimators, drawSprite, drawSpriteLayer };
  })();

  // ===== MODULE: combatEngine =====
  __mods['combatEngine'] = (function() {
/**
 * Unified 60Hz Fixed-Timestep Simulation Engine:
 * - Ground Boss Mode (LevelPlayerMotor + 6 weapons + 3 Super Arts + 6 Charms + Platforms)
 * - Plane Shmup Mode (PlanePlayerMotor + Peashot/Bomb + Shrink + Giant Bomb)
 * - Mausoleum Parry-Only Mode (Ghost waves defending the Chalice Urn)
 * - King Dice Casino Board + 9 Mini-Bosses + King Dice Card Parade
 */

const { WORLD_W, WORLD_H, GROUND_Y, ARENA_MIN_X, ARENA_MAX_X, FIXED_DT, PLAYER_CONST, PLANE_CONST, WEAPONS, PLANE_WEAPONS, calculateGrade, clamp, lerp, randRange, randInt, getWeaponDef, getCharmDef, } = __mods['constants'];
const { BOSS_DEFS, KING_DICE_MINI_LIST } = __mods['bossRoster'];
const { writeSave } = __mods['storyData'];
const { initIsle1BossState, onIsle1BossPhaseChange, isIsle1BossInvulnerable, tryParryIsle1Special, updateIsle1Boss, } = __mods['isle1Bosses'];
function rectOverlap(ax, ay, aw, ah, bx, by, bw, bh) {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}

function circleRectOverlap(cx, cy, cr, rx, ry, rw, rh) {
  const nx = clamp(cx, rx, rx + rw);
  const ny = clamp(cy, ry, ry + rh);
  const dx = cx - nx;
  const dy = cy - ny;
  return dx * dx + dy * dy <= cr * cr;
}

function distToSegSq(px, py, ax, ay, bx, by) {
  const vx = bx - ax;
  const vy = by - ay;
  const l2 = vx * vx + vy * vy;
  const t = l2 > 1e-6 ? clamp(((px - ax) * vx + (py - ay) * vy) / l2, 0, 1) : 0;
  const qx = ax + t * vx;
  const qy = ay + t * vy;
  return (px - qx) ** 2 + (py - qy) ** 2;
}

function createCombatHelpers(state, sfx, onBattleFinished) {
  function addShake(amp, time) {
    state.shakeAmp = Math.max(state.shakeAmp, amp);
    state.shakeTime = Math.max(state.shakeTime, time);
  }

  function spawnParticles(x, y, color, count = 8, speed = 260, size = 6, life = 0.35) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = randRange(speed * 0.35, speed);
      state.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - randRange(15, 70),
        r: randRange(size * 0.6, size * 1.25),
        color,
        life,
        maxLife: life,
        gravity: 340,
      });
    }
  }

  function spawnFloatText(x, y, text, color = '#ffe56e') {
    state.floatingTexts.push({ x, y, text, color, life: 0.78, maxLife: 0.78 });
  }

  function getActiveEquip() {
    const eq = state.save.equipped;
    const charm = getCharmDef(eq.charm);
    const primary = getWeaponDef(eq.primary);
    const secondary = getWeaponDef(eq.secondary);
    const unlocked = Array.isArray(state.save.unlockedSupers) ? state.save.unlockedSupers : [];
    const superArt = eq.superArt && eq.superArt !== 'none' && unlocked.includes(eq.superArt) ? eq.superArt : 'none';
    return {
      charm,
      weapons: [primary, secondary.id !== primary.id ? secondary : null].filter(Boolean),
      superArt,
    };
  }

  function createPlayer(bossDef, carryHP = null, carrySuper = null) {
    const equip = getActiveEquip();
    const maxHp = 3 + (equip.charm.hpBonus || 0);
    const isPlane = bossDef.mode === 'plane';
    return {
      isPlane,
      x: isPlane ? 210 : 240,
      y: isPlane ? 360 : GROUND_Y,
      targetX: isPlane ? 210 : 240,
      targetY: isPlane ? 360 : GROUND_Y,
      vyNorm: 0,
      vx: 0,
      vy: 0,
      lookX: 1,
      lookY: 0,
      aimX: 1,
      aimY: 0,
      grounded: !isPlane,
      ducking: false,
      locked: false,
      shrunk: false,
      hp: carryHP !== null ? clamp(carryHP, 1, maxHp) : maxHp,
      maxHp,
      invulnTimer: 0,
      stoneTimer: 0,
      superMeter: carrySuper !== null ? clamp(carrySuper, 0, PLAYER_CONST.SUPER_MAX) : 0,
      weaponSlot: 0,
      planeWeaponSlot: 0,
      fireCooldown: 0,
      chargeHold: 0,
      jumpState: 'ready',
      jumpTimer: 0,
      crouchJump: false,
      downJumpTimer: 1,
      dashState: 'ready',
      dashTimer: 0,
      dashDir: 1,
      dashGroundCooldown: 0.1,
      groundDashUsed: false,
      parryState: 'ready',
      parryTimer: 0,
      parriedThisAir: false,
      whetstoneUsed: false,
      hitStunTimer: 0,
      hitDir: -1,
      superBeamTimer: 0,
      superBeamTickTimer: 0,
      superBeamDir: 1,
      superBeamScored: false,
      superInvincTimer: 0,
      superGhost: null,
      planeSuperBombTimer: 0,
      planeSuperTickTimer: 0,
      planeSuperExploded: false,
      planeSuperExplodeTimer: 0,
      exTimer: 0,
      exMaxTimer: 0.42,
      exFireDelay: 0,
      exPending: null,
      exAimX: 1,
      exAimY: 0,
      exAir: false,
      exAirUsed: false,
      planeExTimer: 0,
      planeExMaxTimer: 0.52,
      planeExFireDelay: 0,
      planeExPending: null,
      orbitShields: [],
      bufferType: null,
      bufferTimer: 99,
      walkPhase: 0,
    };
  }

  function createPlatforms(bossDef) {
    if (bossDef?.mode === 'tutorial') {
      return [
        { baseX: 760, x: 760, y: 505, w: 165, moveAmp: 0, moveSpeed: 0 },
        { baseX: 1120, x: 1120, y: 455, w: 195, moveAmp: 0, moveSpeed: 0 },
        { baseX: 1475, x: 1475, y: 465, w: 175, moveAmp: 0, moveSpeed: 0 },
        { baseX: 1840, x: 1840, y: 475, w: 155, moveAmp: 0, moveSpeed: 0 },
      ];
    }
    if (bossDef?.mode === 'mausoleum') {
      return [
        {
          baseX: WORLD_W / 2,
          x: WORLD_W / 2,
          y: GROUND_Y - 108,
          w: 176,
          moveAmp: 0,
          moveSpeed: 0,
          altar: true,
        },
      ];
    }
    return (bossDef.platforms || []).map((pl) => ({
      baseX: pl.x,
      x: pl.x,
      y: pl.y,
      w: pl.w,
      moveAmp: pl.moveAmp || 0,
      moveSpeed: pl.moveSpeed || 0,
      handcar: !!pl.handcar,
      handcarTargetX: pl.x,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function createBossRuntime(bossDef, diffKey) {
    const totalHP = bossDef.hpByMode[diffKey] || bossDef.hpByMode.REGULAR;
    const activePhases = bossDef.phases.filter(
      (ph) => !(diffKey === 'SIMPLE' && ph.skipOnSimple)
    );
    const p0 = activePhases[0];
    return {
      def: bossDef,
      diffKey,
      phases: activePhases,
      phaseIdx: 0,
      currentPhase: p0,
      hp: totalHP,
      maxHp: totalHP,
      x: p0.pos[0],
      y: p0.pos[1],
      baseX: p0.pos[0],
      baseY: p0.pos[1],
      vx: 0,
      vy: 0,
      w: p0.size[0],
      h: p0.size[1],
      animTimer: 0,
      attackTimer: 0.9,
      attackSync: null,
      phaseTransition: null,
      continuousAttack: false,
      subTimer: 0,
      burstLeft: 0,
      burstShots: 0,
      hurtFlash: 0,
      phaseBannerTimer: 0,
      // Special per-boss state
      onionTriggered: false,
      onionHappyTimer: 0,
      radish: null,
      trainEngineOpenTimer: 0,
      devilPitOpen: false,
      slimeDir: -1,
      slimeJumps: 0,
      slimeBounceTimer: 0.7,
      clownChargeTimer: 2.0,
      clownCharging: false,
      mausoleumSpawned: 0,
      mausoleumCleared: 0,
      mausoleumTarget: bossDef.targetGhosts || 16,
      mausoleumWaveIdx: 0,
      mausoleumWaveTimer: 0.75,
      mausoleumWaveSchedule: bossDef.mode === 'mausoleum' ? buildMausoleumWaves(bossDef.id) : [],
      kdExposedTimer: 0,
      dieValue: 1,
      dieSpinTimer: 0,
    };
  }

  function initEncounter(bossId, options = {}) {
    const bossDef = BOSS_DEFS[bossId] || BOSS_DEFS.veggies;
    const diffKey = options.difficultyKey || state.difficultyKey || 'REGULAR';
    state.difficultyKey = diffKey;
    state.currentBossId = bossId;
    state.boss = createBossRuntime(bossDef, diffKey);
    initIsle1BossState(state.boss);
    state.platforms = createPlatforms(bossDef);
    state.player = createPlayer(bossDef, options.carryHP ?? null, options.carrySuper ?? null);
    state.bullets = [];
    state.enemyBullets = [];
    state.homingMinions = [];
    state.ghosts = [];
    state.particles = [];
    state.floatingTexts = [];
    state.hitstop = 0;
    state.shakeTime = 0;
    state.radishPending = false;
    state.radishSpawned = false;

    state.scoring = {
      time: 0,
      goalTime: bossDef.goalTime || 120,
      numTimesHit: 0,
      numParries: 0,
      superMeterUsed: 0,
      totalBossHP: state.boss.maxHp,
      totalDamageDealt: 0,
    };

    const equip = getActiveEquip();
    const activeW = bossDef.mode === 'plane' ? PLANE_WEAPONS[0] : equip.weapons[0];
    state.hud = {
      hpPulseTimer: 0,
      cardFillVisual: [0, 0, 0, 0, 0],
      weaponPopupTimer: 2.0,
      weaponPopupY: -10,
      weaponPopupName: activeW.name,
    };

    if (bossDef.mode === 'diceboard') {
      if (!options.keepBoard) {
        const hearts = new Set();
        while (hearts.size < 3) hearts.add(randInt(1, 9));
        state.diceBoard = {
          space: 0, // 0=START, 1..9=minibosses, 10=START_OVER, 11=FIN
          clearedSpaces: [],
          heartSpaces: Array.from(hearts),
          moving: false,
          moveRemaining: 0,
          moveStepTimer: 0,
          dieValue: 1,
          dieSpinTimer: 0,
          inKingDiceFight: false,
        };
      }
      state.screen = 'diceboard';
      return;
    }

    if (bossDef.mode === 'tutorial') {
      state.tutorial = {
        camX: 0,
        worldW: 3200,
        lowCeiling: { x: 430, y: GROUND_Y - 126, w: 150, h: 70 },
        targetX: 2040,
        targetY: GROUND_Y - 115,
        targetHp: 35,
        targetDestroyed: false,
        coinCollected: (Array.isArray(state.save.collectedLevelCoins) && state.save.collectedLevelCoins.includes('tutorial_coin'))
          || (Array.isArray(state.save.collectedMapCoins) && state.save.collectedMapCoins.includes('tutorial_coin')),
        coinDrop: ((Array.isArray(state.save.collectedLevelCoins) && state.save.collectedLevelCoins.includes('tutorial_coin'))
          || (Array.isArray(state.save.collectedMapCoins) && state.save.collectedMapCoins.includes('tutorial_coin')))
          ? null
          : { x: 2825, y: 430, r: 26 },
        parrySpheres: [
          { x: 2360, y: 410, r: 30, lit: false },
          { x: 2515, y: 365, r: 30, lit: false },
          { x: 2670, y: 320, r: 30, lit: false },
        ],
        exitX: 2990,
        completed: false,
      };
    } else {
      state.tutorial = null;
    }

    if (bossDef.mode === 'run_and_gun') {
      const isTree = bossDef.id === 'treetop_trouble';
      const savedCoins = Array.isArray(state.save.collectedLevelCoins) ? state.save.collectedLevelCoins : [];
      const pits = isTree
        ? [{ x: 1320, w: 195 }, { x: 2480, w: 210 }, { x: 3680, w: 205 }, { x: 4720, w: 220 }]
        : [{ x: 1380, w: 185 }, { x: 2560, w: 200 }, { x: 3720, w: 195 }, { x: 4780, w: 210 }];
      const platSpecs = isTree
        ? [
          { x: 960, y: 485, w: 165 },
          { x: 1418, y: 480, w: 150 },
          { x: 1960, y: 440, w: 175 },
          { x: 2585, y: 475, w: 155 },
          { x: 3060, y: 430, w: 170 },
          { x: 3782, y: 470, w: 155 },
          { x: 4160, y: 425, w: 175 },
          { x: 4830, y: 465, w: 160 },
          { x: 5160, y: 455, w: 170 },
        ]
        : [
          { x: 950, y: 495, w: 160 },
          { x: 1472, y: 485, w: 150 },
          { x: 1950, y: 445, w: 175 },
          { x: 2660, y: 480, w: 155 },
          { x: 3050, y: 450, w: 170 },
          { x: 3818, y: 475, w: 155 },
          { x: 4150, y: 430, w: 170 },
          { x: 4885, y: 470, w: 160 },
          { x: 5150, y: 460, w: 170 },
        ];
      state.platforms = platSpecs.map((pl) => ({ ...pl, baseX: pl.x, moveAmp: 0, moveSpeed: 0, handcar: false, phase: 0 }));
      const coinCoords = [
        [950, 415],
        [1950, 365],
        [3050, 370],
        [4150, 350],
        [5150, 380],
      ];
      const coins = coinCoords.map(([cx, cy], idx) => {
        const cid = `${bossDef.id}_${idx}`;
        return { id: cid, x: cx, y: cy, r: 24, collected: savedCoins.includes(cid) };
      });
      const enemies = isTree
        ? [
          { id: 'e1', kind: 'ladybug', animKey: 'platformingtree.lv1_2_ladybug_fast', x: 760, y: GROUND_Y - 34, homeX: 760, vx: -165, vy: 0, r: 28, hp: 16, parryable: false, shootTimer: 99 },
          { id: 'e2', kind: 'beetle', animKey: 'platformingtree.lv1_2_flying_beetle_idle', x: 1220, y: 420, homeX: 1220, vx: -135, vy: 0, r: 28, hp: 18, parryable: false, shootTimer: 99 },
          { id: 'e3', kind: 'ladybug_pink', animKey: 'platformingtree.lv1_2_ladybug_slow_bounce_pink', x: 1780, y: GROUND_Y - 34, homeX: 1780, vx: -120, vy: 0, r: 28, hp: 14, parryable: true, shootTimer: 99 },
          { id: 'e4', kind: 'logstacker', animKey: 'platformingtree.lv1_2_logstacker_a_idle', x: 2260, y: GROUND_Y - 68, homeX: 2260, vx: 0, vy: 0, r: 44, hp: 36, parryable: false, shootTimer: 1.4 },
          { id: 'e5', kind: 'beetle', animKey: 'platformingtree.lv1_2_flying_beetle_idle', x: 2880, y: 390, homeX: 2880, vx: -145, vy: 0, r: 28, hp: 18, parryable: false, shootTimer: 99 },
          { id: 'e6', kind: 'ladybug', animKey: 'platformingtree.lv1_2_ladybug_fast', x: 3420, y: GROUND_Y - 34, homeX: 3420, vx: -180, vy: 0, r: 28, hp: 16, parryable: false, shootTimer: 99 },
          { id: 'e7', kind: 'logstacker', animKey: 'platformingtree.lv1_2_logstacker_b_idle', x: 4420, y: GROUND_Y - 68, homeX: 4420, vx: 0, vy: 0, r: 44, hp: 40, parryable: false, shootTimer: 1.3 },
          { id: 'e8', kind: 'dragonfly_boss', animKey: 'platformingtree.lv1_2_dragonfly_idle', x: 5480, y: 330, homeX: 5480, vx: 0, vy: 0, r: 78, hp: 160, parryable: false, shootTimer: 1.2, isMiniBoss: true },
        ]
        : [
          { id: 'e1', kind: 'flowergrunt', animKey: 'platformingforest.flowergrunt_run', x: 780, y: GROUND_Y - 46, homeX: 780, vx: -175, vy: 0, r: 30, hp: 14, parryable: false, shootTimer: 99 },
          { id: 'e2', kind: 'blob', animKey: 'platformingforest.blob_run', x: 1180, y: GROUND_Y - 34, homeX: 1180, vx: -135, vy: 0, r: 28, hp: 16, parryable: false, shootTimer: 99 },
          { id: 'e3', kind: 'lobber', animKey: 'platformingforest.lobber_idle', x: 1820, y: GROUND_Y - 54, homeX: 1820, vx: 0, vy: 0, r: 36, hp: 28, parryable: false, shootTimer: 1.5 },
          { id: 'e4', kind: 'flowergrunt', animKey: 'platformingforest.flowergrunt_run', x: 2320, y: GROUND_Y - 46, homeX: 2320, vx: -195, vy: 0, r: 30, hp: 14, parryable: false, shootTimer: 99 },
          { id: 'e5', kind: 'spiker_pink', animKey: 'forest_common.pink_spiker', x: 2920, y: 410, homeX: 2920, vx: 0, vy: 0, r: 30, hp: 18, parryable: true, shootTimer: 99 },
          { id: 'e6', kind: 'blob', animKey: 'platformingforest.blob_run', x: 3440, y: GROUND_Y - 34, homeX: 3440, vx: -155, vy: 0, r: 28, hp: 16, parryable: false, shootTimer: 99 },
          { id: 'e7', kind: 'lobber', animKey: 'platformingforest.lobber_idle', x: 4380, y: GROUND_Y - 54, homeX: 4380, vx: 0, vy: 0, r: 36, hp: 32, parryable: false, shootTimer: 1.4 },
          { id: 'e8', kind: 'acorn_maker', animKey: 'platformingforest.acorn_fly', x: 5450, y: 310, homeX: 5450, vx: 0, vy: 0, r: 74, hp: 140, parryable: false, shootTimer: 1.15, isMiniBoss: true },
        ];
      state.runAndGun = {
        id: bossDef.id,
        worldW: 6000,
        camX: 0,
        exitX: 5820,
        pits,
        coins,
        enemies,
        totalKills: 0,
        coinsCollectedRun: 0,
        completed: false,
      };
    } else {
      state.runAndGun = null;
    }

    state.screen = bossDef.mode === 'tutorial' ? 'playing' : 'intro';
    state.introDuration = 1.65;
    state.introTimer = state.screen === 'intro' ? 1.65 : 0;
  }

  function getPlayerHitbox(p) {
    if (p.isPlane) {
      const hb = p.shrunk ? PLANE_CONST.HITBOX_SHRUNK : PLANE_CONST.HITBOX_FULL;
      return {
        x: p.x - hb.w / 2,
        y: p.y - hb.h / 2,
        w: hb.w,
        h: hb.h,
        cx: p.x,
        cy: p.y,
      };
    }
    let hb = PLAYER_CONST.HITBOX.STAND;
    if (p.dashState === 'dashing' || p.ducking) hb = PLAYER_CONST.HITBOX.DUCK;
    else if (!p.grounded) hb = PLAYER_CONST.HITBOX.AIR;
    return {
      x: p.x - hb.w / 2,
      y: p.y + hb.centerOffsetY - hb.h / 2,
      w: hb.w,
      h: hb.h,
      cx: p.x,
      cy: p.y + hb.centerOffsetY,
    };
  }

  function buildMausoleumWaves(id) {
    if (id === 'mausoleum_2') {
      return [
        { delay: 0.7, ghosts: [{ side: 'L', y: 310, speed: 120, kind: 'regular' }, { side: 'R', y: 310, speed: 120, kind: 'regular' }] },
        { delay: 2.3, ghosts: [{ side: 'UL', y: 155, speed: 130, kind: 'hat' }, { side: 'R', y: 410, speed: 135, kind: 'regular' }] },
        { delay: 2.2, ghosts: [{ side: 'L', y: 260, speed: 105, kind: 'big', splits: true }] },
        { delay: 2.4, ghosts: [{ side: 'UR', y: 165, speed: 145, kind: 'regular' }, { side: 'L', y: 430, speed: 145, kind: 'hat' }, { side: 'R', y: 240, speed: 145, kind: 'regular' }] },
        { delay: 2.4, ghosts: [{ side: 'R', y: 265, speed: 105, kind: 'big', splits: true }, { side: 'L', y: 185, speed: 140, kind: 'regular' }] },
        { delay: 2.6, ghosts: [{ side: 'UL', y: 140, speed: 155, kind: 'hat' }, { side: 'UR', y: 140, speed: 155, kind: 'hat' }, { side: 'L', y: 390, speed: 145, kind: 'regular' }, { side: 'R', y: 390, speed: 145, kind: 'regular' }] },
        { delay: 2.4, ghosts: [{ side: 'L', y: 220, speed: 155, kind: 'regular' }, { side: 'R', y: 220, speed: 155, kind: 'regular' }, { side: 'UL', y: 125, speed: 160, kind: 'hat' }, { side: 'UR', y: 125, speed: 160, kind: 'hat' }, { side: 'L', y: 440, speed: 150, kind: 'regular' }] },
      ];
    }
    if (id === 'mausoleum_3') {
      return [
        { delay: 0.7, ghosts: [{ side: 'L', y: 300, speed: 135, kind: 'sine' }, { side: 'R', y: 300, speed: 135, kind: 'sine' }] },
        { delay: 2.2, ghosts: [{ side: 'UL', y: 145, speed: 150, kind: 'hat' }, { side: 'UR', y: 145, speed: 150, kind: 'hat' }, { side: 'L', y: 420, speed: 150, kind: 'regular' }] },
        { delay: 2.4, ghosts: [{ side: 'R', y: 250, speed: 115, kind: 'big', splits: true }, { side: 'L', y: 200, speed: 155, kind: 'sine' }, { side: 'R', y: 430, speed: 155, kind: 'regular' }] },
        { delay: 2.4, ghosts: [{ side: 'L', y: 165, speed: 165, kind: 'sine' }, { side: 'R', y: 165, speed: 165, kind: 'sine' }, { side: 'UL', y: 120, speed: 160, kind: 'hat' }, { side: 'UR', y: 120, speed: 160, kind: 'hat' }] },
        { delay: 2.4, ghosts: [{ side: 'L', y: 320, speed: 115, kind: 'big', splits: true }, { side: 'UR', y: 180, speed: 165, kind: 'sine' }, { side: 'R', y: 435, speed: 165, kind: 'hat' }, { side: 'L', y: 170, speed: 165, kind: 'regular' }] },
        { delay: 2.4, ghosts: [{ side: 'UL', y: 125, speed: 175, kind: 'hat' }, { side: 'UR', y: 125, speed: 175, kind: 'hat' }, { side: 'L', y: 295, speed: 175, kind: 'sine' }, { side: 'R', y: 295, speed: 175, kind: 'sine' }, { side: 'L', y: 455, speed: 165, kind: 'regular' }, { side: 'R', y: 455, speed: 165, kind: 'regular' }, { side: 'UL', y: 210, speed: 170, kind: 'regular' }, { side: 'UR', y: 210, speed: 170, kind: 'regular' }] },
      ];
    }
    // Mausoleum I (16 ghosts across 6 waves; fixed ghost types, faster Old Ghost, slightly slower spawns)
    return [
      { delay: 1.0, ghosts: [{ side: 'L', y: 320, speed: 98, kind: 'regular', spriteKey: 'mausoleum.ghost_b' }] },
      { delay: 2.5, ghosts: [{ side: 'R', y: 300, speed: 102, kind: 'regular', spriteKey: 'mausoleum.ghost_c' }, { side: 'L', y: 420, speed: 104, kind: 'regular', spriteKey: 'mausoleum.ghost_b' }] },
      { delay: 2.8, ghosts: [{ side: 'UL', y: 150, speed: 168, kind: 'hat', spriteKey: 'mausoleum.ghost_e' }, { side: 'R', y: 215, speed: 108, kind: 'regular', spriteKey: 'mausoleum.ghost_c' }] },
      { delay: 2.9, ghosts: [{ side: 'UR', y: 145, speed: 174, kind: 'hat', spriteKey: 'mausoleum.ghost_e' }, { side: 'L', y: 275, speed: 112, kind: 'regular', spriteKey: 'mausoleum.ghost_b' }, { side: 'R', y: 430, speed: 110, kind: 'regular', spriteKey: 'mausoleum.ghost_c' }] },
      { delay: 3.0, ghosts: [{ side: 'L', y: 185, speed: 180, kind: 'hat', spriteKey: 'mausoleum.ghost_e' }, { side: 'R', y: 185, speed: 180, kind: 'hat', spriteKey: 'mausoleum.ghost_e' }, { side: 'L', y: 440, speed: 115, kind: 'regular', spriteKey: 'mausoleum.ghost_b' }] },
      { delay: 3.1, ghosts: [{ side: 'UL', y: 130, speed: 186, kind: 'hat', spriteKey: 'mausoleum.ghost_e' }, { side: 'UR', y: 130, speed: 186, kind: 'hat', spriteKey: 'mausoleum.ghost_e' }, { side: 'L', y: 340, speed: 116, kind: 'regular', spriteKey: 'mausoleum.ghost_c' }, { side: 'R', y: 340, speed: 116, kind: 'regular', spriteKey: 'mausoleum.ghost_b' }, { side: 'L', y: 220, speed: 118, kind: 'regular', spriteKey: 'mausoleum.ghost_c' }] },
    ];
  }

  function getBossHurtbox(b) {
    if (!b || b.def.mode === 'mausoleum' || b.def.mode === 'tutorial' || b.def.mode === 'run_and_gun') return null;
    if (b.def.mode === 'diceboard' && state.diceBoard && !state.diceBoard.inKingDiceFight) return null;
    if (b.currentPhase.form === 'train_engine' && b.trainEngineOpenTimer <= 0) {
      // Boiler only vulnerable after parrying tail-light!
      return null;
    }
    const form = b.custom?.formOverride || b.currentPhase?.form;
    if (form === 'slime_small') {
      return { x: b.x - 74, y: b.y - 148, w: 148, h: 148, cx: b.x, cy: b.y - 74 };
    }
    if (form === 'slime_big') {
      return { x: b.x - 125, y: b.y - 285, w: 250, h: 285, cx: b.x, cy: b.y - 142 };
    }
    if (form === 'tombstone') {
      return { x: b.x - 105, y: b.y - 285, w: 210, h: 280, cx: b.x, cy: b.y - 145 };
    }
    if (form === 'moon') {
      return { x: 760, y: 80, w: 460, h: 560, cx: 990, cy: 360 };
    }
    if (form === 'carrot') {
      return { x: b.x - 115, y: b.y - 510, w: 230, h: 355, cx: b.x, cy: b.y - 332 };
    }
    if (form === 'frogs_slot') {
      return { x: b.x - 165, y: GROUND_Y - 490, w: 290, h: 490, cx: b.x - 20, cy: GROUND_Y - 245 };
    }
    return {
      x: b.x - b.w / 2,
      y: b.y - (b.def.mode === 'plane' || b.currentPhase.pos[1] < GROUND_Y ? b.h / 2 : b.h),
      w: b.w,
      h: b.h,
      cx: b.x,
      cy: b.def.mode === 'plane' || b.currentPhase.pos[1] < GROUND_Y ? b.y : b.y - b.h / 2,
    };
  }

  function swapWeapon(nextSlot = null) {
    const p = state.player;
    if (!p) return;
    if (p.isPlane) {
      if (!state.save.planeBombUnlocked && !state.save.freeExplore) return;
      p.planeWeaponSlot = nextSlot !== null ? nextSlot % PLANE_WEAPONS.length : (p.planeWeaponSlot + 1) % PLANE_WEAPONS.length;
      state.hud.weaponPopupTimer = 2.0;
      state.hud.weaponPopupName = PLANE_WEAPONS[p.planeWeaponSlot].name;
      sfx.swap();
      return;
    }
    const equip = getActiveEquip();
    if (equip.weapons.length < 2 && nextSlot === null) return;
    p.weaponSlot = nextSlot !== null ? clamp(nextSlot, 0, equip.weapons.length - 1) : (p.weaponSlot + 1) % equip.weapons.length;
    p.chargeHold = 0;
    state.hud.weaponPopupTimer = 2.0;
    state.hud.weaponPopupName = equip.weapons[p.weaponSlot].name;
    sfx.swap();
  }

  function triggerKnockout() {
    state.screen = 'knockout';
    state.knockoutTimer = 1.9;
    state.enemyBullets = [];
    state.homingMinions = [];
    state.ghosts = [];
    if (state.boss) {
      state.boss.radish = null;
      state.boss.attackSync = null;
      state.boss.continuousAttack = false;
    }
    sfx.knockout();
    addShake(12, 0.5);
  }

  function triggerGameOver(killerQuote) {
    const b = state.boss;
    const ticks = [];
    for (let i = 1; i < b.phases.length; i++) {
      const th = b.phases[i].thresholdByMode?.[b.diffKey] ?? b.phases[i].threshold;
      ticks.push({ label: b.phases[i - 1].name.split(' ')[0], pct: 1 - th });
    }
    const progress = clamp(state.scoring.totalDamageDealt / Math.max(1, b.maxHp), 0, 0.98);
    state.gameOver = {
      bossName: b.def.name,
      bossColor: b.currentPhase.color,
      quote: killerQuote || b.currentPhase.quote || '"Better luck next time!"',
      progress,
      animT: 0,
      phaseTicks: ticks,
    };
    state.screen = 'gameover';
  }

  function getIsle1Ctx() {
    return {
      boss: state.boss,
      player: state.player,
      platforms: state.platforms,
      enemyBullets: state.enemyBullets,
      trails: state.ui?.trails,
      getPlayerHitbox,
      spawnEB,
      spawnHomingMinion,
      spawnParticles,
      spawnFloatText,
      scheduleSyncedAttack,
      damagePlayer,
      dealBossDamage,
      addShake,
      triggerSecretRadish: () => { state.radishPending = true; },
    };
  }

  function getPhaseTransitionSpec(b, fromForm, toForm) {
    const bossId = b?.def?.id;
    if (bossId === 'veggies') {
      if (fromForm === 'potato' && toForm === 'onion') {
        return { exitAnim: 'veggies.veggie_potato_death', exitDur: 0.80, introAnim: 'veggies.veggie_onion_intro', introDur: 0.68, clearEB: true };
      }
      if (fromForm === 'onion' && toForm === 'carrot') {
        const exitAnim = b && !b.onionTriggered ? 'veggies.veggie_onion_bashful_leave' : 'veggies.veggie_onion_death';
        return { exitAnim, exitDur: 0.80, introAnim: 'veggies.veggie_carrot_intro', introDur: 0.72, clearEB: true };
      }
      if (fromForm === 'potato' && toForm === 'carrot') {
        return { exitAnim: 'veggies.veggie_potato_death', exitDur: 0.80, introAnim: 'veggies.veggie_carrot_intro', introDur: 0.72, clearEB: true };
      }
    }
    if (bossId === 'slime') {
      if (fromForm === 'slime_small' && toForm === 'slime_big') {
        return null; // isle1Bosses morphTimer handles slime.morph + 3 '?' parries
      }
      if (fromForm === 'slime_big' && toForm === 'tombstone') {
        return { exitAnim: 'slime.lg_slime_death', exitDur: 0.82, introAnim: 'slime.tomb_trans', introDur: 0.62, clearEB: true };
      }
    }
    if (bossId === 'blimp') {
      if (toForm === 'moon') {
        return { exitAnim: 'flyingblimp.blimp_morph', exitDur: 1.75, introAnim: null, introDur: 0.25, keepPos: true, cloudFx: true, clearEB: true, morphNight: true };
      }
      if (fromForm === 'blimp_lady') {
        let starOverlay = 'flyingblimp.taurus_stars';
        if (toForm === 'taurus') {
          starOverlay = b.diffKey === 'EXPERT' ? 'flyingblimp.gemini_stars' : 'flyingblimp.taurus_stars';
        } else if (b.diffKey === 'EXPERT') {
          starOverlay = 'flyingblimp.sagg_stars';
        } else if (b.diffKey === 'SIMPLE') {
          starOverlay = 'flyingblimp.gemini_stars';
        } else {
          starOverlay = b.custom?.constellationChoice === 'gemini' ? 'flyingblimp.gemini_stars' : 'flyingblimp.sagg_stars';
        }
        return { blimpDashSummon: true, exitAnim: 'flyingblimp.blimp_dash', exitDur: 2.45, introAnim: null, introDur: 0.25, keepPos: false, cloudFx: true, clearEB: false, starOverlay };
      }
      return { exitAnim: 'flyingblimp.blimp_dash_fx_explode', exitDur: 0.55, introAnim: null, introDur: 0.22, keepPos: true, cloudFx: true, clearEB: false };
    }
    if (bossId === 'flower' && fromForm === 'flower_1' && toForm === 'flower_2') {
      return { exitAnim: 'flower.phase2_trans', exitDur: 1.0, introAnim: null, introDur: 0.22, keepPos: true, clearEB: true };
    }
    if (bossId === 'frogs') {
      return null;
    }
    if (bossId === 'baroness') {
      return { exitAnim: 'baroness.castle_death', exitDur: 0.85, introAnim: 'baroness.castle_phase2', introDur: 0.55, clearEB: true };
    }
    if (bossId === 'clown') {
      if (fromForm === 'clown_car' && toForm === 'clown_helium') {
        return { exitAnim: 'clown.bumper_death', exitDur: 0.78, introAnim: 'clown.helium_intro', introDur: 0.65, clearEB: true };
      }
      if (fromForm === 'clown_helium' && toForm === 'clown_horse') {
        return { exitAnim: 'clown.head_death', exitDur: 0.75, introAnim: null, introDur: 0.35, clearEB: true };
      }
      if (fromForm === 'clown_horse' && toForm === 'clown_swing') {
        return { exitAnim: 'clown.g_clown_horse_death', exitDur: 0.78, introAnim: null, introDur: 0.35, clearEB: true };
      }
    }
    if (bossId === 'genie') {
      if (fromForm === 'genie_1' && toForm === 'genie_pillars') {
        return { exitAnim: 'flyinggenielevel_hq.genie_ph1_chest_intro', exitDur: 0.72, introAnim: null, introDur: 0.25, keepPos: true, clearEB: true };
      }
      if (fromForm === 'genie_pillars' && toForm === 'genie_puppet') {
        return { exitAnim: 'flyinggenielevel_hq.genie_ph2_aha_morph', exitDur: 0.85, introAnim: 'flyinggenielevel_hq.genie_ph2_marionette_hand_intro', introDur: 0.62, clearEB: true };
      }
      if (fromForm === 'genie_puppet' && toForm === 'genie_giant') {
        return { exitAnim: 'flyinggenielevel_hq.genie_ph2_head_trans', exitDur: 0.85, introAnim: null, introDur: 0.30, clearEB: true };
      }
    }
    if (bossId === 'dragon') {
      if (fromForm === 'dragon_1' && toForm === 'dragon_2') {
        return { exitAnim: 'dragonlevel_nobg.dragon_phase2', exitDur: 0.80, introAnim: null, introDur: 0.30, clearEB: true };
      }
      if (fromForm === 'dragon_2' && toForm === 'dragon_3') {
        return { exitAnim: 'dragonlevel_nobg.dragon_phase2_death', exitDur: 0.85, introAnim: null, introDur: 0.35, clearEB: true };
      }
    }
    if (bossId === 'bird') {
      if (fromForm === 'bird_house' && toForm === 'bird_son') {
        return { exitAnim: 'flyingbird.bird_large_death', exitDur: 0.82, introAnim: 'flyingbird.bird_head_intro', introDur: 0.60, clearEB: true };
      }
      if (fromForm === 'bird_son' && toForm === 'bird_stretcher') {
        return { exitAnim: 'flyingbird.egghead_death', exitDur: 0.78, introAnim: null, introDur: 0.35, clearEB: true };
      }
    }
    if (bossId === 'bee') {
      if (fromForm === 'bee_cop' && toForm === 'bee_queen') {
        return { exitAnim: 'bee.security_bee_death_fx', exitDur: 0.72, introAnim: 'bee.queen_bee_intro', introDur: 0.75, clearEB: true };
      }
      if (fromForm === 'bee_queen' && toForm === 'bee_plane') {
        return { exitAnim: 'bee.ph3_plane_morph', exitDur: 0.92, introAnim: null, introDur: 0.30, clearEB: true };
      }
    }
    if (bossId === 'pirate') {
      return { exitAnim: 'pirate.boat_transition', exitDur: 0.90, introAnim: null, introDur: 0.25, keepPos: true, clearEB: true };
    }
    if (bossId === 'sally') {
      if (fromForm === 'sally_2' && toForm === 'sally_angel') {
        return { exitAnim: 'sallystageplay.sally_ph2_death', exitDur: 0.80, introAnim: null, introDur: 0.35, clearEB: true };
      }
      return { exitAnim: null, exitDur: 0.55, introAnim: null, introDur: 0.30, clearEB: true };
    }
    if (bossId === 'mouse') {
      if (fromForm === 'mouse_can' && toForm === 'mouse_broken') {
        return { exitAnim: 'mouse.phase2_trans', exitDur: 0.85, introAnim: null, introDur: 0.25, keepPos: true, clearEB: true };
      }
      if (fromForm === 'mouse_broken' && toForm === 'mouse_cat') {
        return { exitAnim: 'mouse.can_explode_trans', exitDur: 0.85, introAnim: 'mouse.cat_intro', introDur: 0.75, clearEB: true };
      }
    }
    if (bossId === 'robot') {
      if (fromForm === 'robot_1' && toForm === 'robot_head') {
        return { exitAnim: 'robotlevel_hq.robot_head_trans', exitDur: 0.82, introAnim: null, introDur: 0.25, keepPos: true, clearEB: true };
      }
      if (fromForm === 'robot_head' && toForm === 'robot_gem') {
        return { exitAnim: 'robotlevel_hq.robot_head_death_trans', exitDur: 0.82, introAnim: 'robotlevel_hq.inventor_intro', introDur: 0.68, clearEB: true };
      }
    }
    if (bossId === 'mermaid') {
      if (fromForm === 'mermaid_1' && toForm === 'mermaid_2') {
        return { exitAnim: 'flyingmermaidlevel_hq.mermaid_transform', exitDur: 0.95, introAnim: null, introDur: 0.25, keepPos: true, clearEB: true };
      }
      if (fromForm === 'mermaid_2' && toForm === 'mermaid_3') {
        return { exitAnim: 'flyingmermaidlevel_hq.merdusa_death_body', exitDur: 0.85, introAnim: null, introDur: 0.30, clearEB: true };
      }
    }
    if (bossId === 'train') {
      if (fromForm === 'train_specter' && toForm === 'train_skeleton') {
        return { exitAnim: 'train.ghost_death', exitDur: 0.78, introAnim: null, introDur: 0.35, clearEB: true };
      }
      if (fromForm === 'train_skeleton' && toForm === 'train_ghouls') {
        return { exitAnim: 'train.brick_death', exitDur: 0.78, introAnim: 'train.lollipop_intro', introDur: 0.65, clearEB: true };
      }
      if (fromForm === 'train_ghouls' && toForm === 'train_engine') {
        return { exitAnim: 'train.lollipop_death', exitDur: 0.80, introAnim: 'train.furnace_fire_large_intro', introDur: 0.65, clearEB: true };
      }
    }
    if (bossId === 'devil') {
      if (fromForm === 'devil_1' && toForm === 'devil_2') {
        return { exitAnim: 'devillevelp1.devil_ph1_death_hole_jump', exitDur: 1.05, introAnim: null, introDur: 0.35, clearEB: true };
      }
      return { exitAnim: null, exitDur: 0.55, introAnim: null, introDur: 0.30, clearEB: true };
    }
    return { exitAnim: null, exitDur: 0.42, introAnim: null, introDur: 0.30, clearEB: false };
  }

  function applyPhaseSwap(b, nextIdx, opts = {}) {
    const p = state.player;
    b.phaseIdx = nextIdx;
    const nextPh = b.phases[nextIdx];
    b.currentPhase = nextPh;
    if (!opts.keepPos) {
      b.x = nextPh.pos[0];
      b.y = nextPh.pos[1];
    }
    b.baseX = nextPh.pos[0];
    b.baseY = nextPh.pos[1];
    b.w = nextPh.size[0];
    b.h = nextPh.size[1];
    b.attackTimer = 0.85;
    b.attackSync = null;
    b.continuousAttack = false;
    b.burstLeft = 0;
    b.burstShots = 0;
    b.phaseBannerTimer = 1.6;
    onIsle1BossPhaseChange(b);
    sfx.bossPop();
    addShake(8, 0.28);
    spawnParticles(b.x, b.y - b.h * 0.4, nextPh.color, 20, 380, 10, 0.5);
    spawnFloatText(b.x, b.y - b.h * 0.7, nextPh.name, '#ffe56e');

    if (nextPh.form === 'devil_2') {
      state.platforms = [
        { baseX: 160, x: 160, y: 490, w: 120, moveAmp: 0, moveSpeed: 0 },
        { baseX: 390, x: 390, y: 450, w: 120, moveAmp: 0, moveSpeed: 0 },
        { baseX: 640, x: 640, y: 410, w: 140, moveAmp: 0, moveSpeed: 0 },
        { baseX: 890, x: 890, y: 450, w: 120, moveAmp: 0, moveSpeed: 0 },
        { baseX: 1120, x: 1120, y: 490, w: 120, moveAmp: 0, moveSpeed: 0 },
      ];
      b.devilPitOpen = true;
    } else if (nextPh.form === 'devil_3') {
      state.platforms = [
        { baseX: 210, x: 210, y: 475, w: 125, moveAmp: 0, moveSpeed: 0 },
        { baseX: 640, x: 640, y: 420, w: 145, moveAmp: 0, moveSpeed: 0 },
        { baseX: 1070, x: 1070, y: 475, w: 125, moveAmp: 0, moveSpeed: 0 },
      ];
      b.devilPitOpen = true;
    } else if (nextPh.form === 'devil_4') {
      state.platforms = [
        { baseX: 640, x: 640, y: 440, w: 155, moveAmp: 0, moveSpeed: 0 },
      ];
      b.devilPitOpen = true;
    }

    if (nextPh.form === 'carrot' && state.radishPending && !state.radishSpawned && p) {
      state.radishSpawned = true;
      b.radish = {
        x: p.x > 640 ? 95 : 1185,
        y: GROUND_Y - 38,
        vx: p.x > 640 ? 220 : -220,
        hp: 230,
        r: 36,
        hurtFlash: 0,
      };
    }
  }

  function dealBossDamage(rawDmg, fromBasicAttack = true, scoreMeterGain = true) {
    const b = state.boss;
    const p = state.player;
    if (!b || !p) return;

    if (b.phaseTransition) {
      spawnParticles(b.x - 40, b.y - b.h * 0.45, '#e8e0d0', 2, 110, 4, 0.14);
      return;
    }

    if (isIsle1BossInvulnerable(b)) {
      spawnParticles(b.x - 95, GROUND_Y - 190, '#c8d2de', 3, 140, 4, 0.16);
      return;
    }

    if (b.currentPhase.form === 'onion' && !b.onionTriggered) {
      b.onionTriggered = true;
      b.attackTimer = 0.25;
      spawnFloatText(b.x, b.y - 255, 'WAHHH!', '#7be2ff');
    }

    const charm = getCharmDef(state.save.equipped.charm);
    const dmg = fromBasicAttack ? rawDmg * (charm.dmgMult || 1) : rawDmg;
    const applied = Math.min(dmg, b.hp);
    b.hp = Math.max(0, b.hp - dmg);
    b.hurtFlash = 0.08;
    state.scoring.totalDamageDealt += Math.max(0, applied);

    if (fromBasicAttack && scoreMeterGain && p.superBeamTimer <= 0 && p.planeSuperBombTimer <= 0) {
      p.superMeter = Math.min(
        PLAYER_CONST.SUPER_MAX,
        p.superMeter + applied * PLAYER_CONST.SUPER_ON_DEAL_DAMAGE
      );
    }

    if (b.hp <= 0) {
      sfx.bossPop();
      addShake(10, 0.4);
      spawnParticles(b.x, b.y - 110, '#ffe066', 26, 440, 12, 0.6);
      triggerKnockout();
      return;
    }

    // Check phase transition
    const ratio = b.hp / b.maxHp;
    const nextPhDef = b.phases[b.phaseIdx + 1];
    const nextThresh = nextPhDef ? (nextPhDef.thresholdByMode?.[b.diffKey] ?? nextPhDef.threshold) : -1;
    if (b.phaseIdx + 1 < b.phases.length && ratio <= nextThresh) {
      const nextIdx = b.phaseIdx + 1;
      const nextPh = b.phases[nextIdx];
      const spec = getPhaseTransitionSpec(b, b.currentPhase.form, nextPh.form);
      if (spec) {
        b.phaseTransition = {
          stage: 'exit',
          elapsed: 0,
          dur: spec.exitDur,
          animKey: spec.exitAnim,
          nextIdx,
          spec,
        };
        b.attackSync = null;
        b.continuousAttack = false;
        b.burstLeft = 0;
        b.burstShots = 0;
        if (spec.clearEB) {
          state.enemyBullets = [];
          state.homingMinions = [];
        }
        sfx.bossPop();
        addShake(7, 0.25);
        spawnParticles(b.x, b.y - b.h * 0.45, b.currentPhase.color || '#ffffff', 18, 340, 10, 0.45);
      } else {
        applyPhaseSwap(b, nextIdx);
      }
    }
  }

  function damagePlayer(quoteOverride = null) {
    if (state.testInvincible) return;
    const p = state.player;
    if (!p || p.invulnTimer > 0 || p.superBeamTimer > 0 || p.superInvincTimer > 0 || p.planeSuperBombTimer > 0) return;
    const charm = getCharmDef(state.save.equipped.charm);
    if (!p.isPlane && p.dashState === 'dashing' && charm.id === 'smoke') return;

    p.hp -= 1;
    state.hud.hpPulseTimer = 0.3;
    if (p.hp < 3) state.scoring.numTimesHit += 1;
    sfx.hit();
    addShake(10, 0.3);
    spawnParticles(p.x, p.y - (p.isPlane ? 0 : 48), '#ff5252', 14, 300, 7, 0.4);

    if (p.hp <= 0) {
      p.hp = 0;
      triggerGameOver(quoteOverride);
      return;
    }

    p.invulnTimer = PLAYER_CONST.INVULN_TIME;
    p.hitStunTimer = p.isPlane ? PLANE_CONST.HIT_STUN : PLAYER_CONST.HIT_STUN;
    if (!p.isPlane) {
      p.hitDir = -p.lookX;
      p.dashState = 'ready';
      p.dashTimer = 0;
      p.grounded = false;
      p.jumpState = 'used';
      p.vyNorm = PLAYER_CONST.HIT_JUMP_POWER;
    }
  }

  function fireGroundWeapon(p, fullChargeRelease = false) {
    const equip = getActiveEquip();
    const w = equip.weapons[p.weaponSlot] || equip.weapons[0];
    const dirX = p.aimX;
    const dirY = p.aimY;
    const baseAngle = Math.atan2(dirY, dirX);
    const muzzleX = p.x + dirX * 36;
    const muzzleY = p.ducking ? p.y - 26 : p.y - 62 + dirY * 26;

    sfx.shoot(w.id);

    if (w.id === 'peashot') {
      state.bullets.push({
        kind: 'peashot', x: muzzleX, y: muzzleY,
        vx: Math.cos(baseAngle) * w.speed, vy: Math.sin(baseAngle) * w.speed,
        r: 9, dmg: w.damage, dist: 0, maxDist: 1600, color: w.color, isEx: false,
      });
    } else if (w.id === 'spread') {
      const shots = [
        { deg: 0, speedMult: 1.0, maxDist: 375, r: 9 },
        { deg: 15, speedMult: 0.5, maxDist: 355, r: 7 },
        { deg: -15, speedMult: 0.5, maxDist: 355, r: 7 },
        { deg: 30, speedMult: 0.75, maxDist: 335, r: 10 },
        { deg: -30, speedMult: 0.75, maxDist: 335, r: 10 },
      ];
      for (const s of shots) {
        const ang = baseAngle + (s.deg * Math.PI) / 180;
        const spd = w.speed * s.speedMult;
        state.bullets.push({
          kind: 'spread', x: muzzleX, y: muzzleY,
          vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
          r: s.r, dmg: w.damage, dist: 0, maxDist: s.maxDist, color: w.color, isEx: false,
        });
      }
    } else if (w.id === 'homing') {
      const spreadAng = baseAngle + ((Math.random() * 10 - 5) * Math.PI) / 180;
      const spd = w.speed + (Math.random() * 200 - 100);
      state.bullets.push({
        kind: 'homing', x: muzzleX, y: muzzleY,
        vx: Math.cos(spreadAng) * spd, vy: Math.sin(spreadAng) * spd,
        speed: spd, angle: spreadAng, age: 0,
        r: 8, dmg: w.damage, dist: 0, maxDist: 2400, color: w.color, isEx: false,
      });
    } else if (w.id === 'bouncer') {
      const degOffset = dirY === 0 ? -22.5 : dirY > 0 ? -10 : 0;
      const ang = baseAngle + (dirX >= 0 ? degOffset : -degOffset) * (Math.PI / 180);
      state.bullets.push({
        kind: 'bouncer', x: muzzleX, y: muzzleY,
        vx: Math.cos(ang) * w.launchSpeed, vy: Math.sin(ang) * w.launchSpeed,
        gravity: w.gravity, bouncesLeft: w.bounces,
        r: 12, dmg: w.damage, dist: 0, maxDist: 2200, color: w.color, isEx: false,
      });
    } else if (w.id === 'charge') {
      const isFull = fullChargeRelease || p.chargeHold >= w.chargeTime;
      const spd = isFull ? w.fullSpeed : w.speed;
      const dmg = isFull ? w.fullDamage : w.baseDamage;
      state.bullets.push({
        kind: 'charge', x: muzzleX, y: muzzleY,
        vx: Math.cos(baseAngle) * spd, vy: Math.sin(baseAngle) * spd,
        r: isFull ? 22 : 9, dmg, dist: 0, maxDist: 1700, color: isFull ? '#ffd052' : w.color, isEx: false,
      });
    } else if (w.id === 'boomerang') {
      state.bullets.push({
        kind: 'boomerang', x: muzzleX, y: muzzleY,
        vx: Math.cos(baseAngle) * w.speed, vy: Math.sin(baseAngle) * w.speed,
        baseVx: Math.cos(baseAngle) * w.speed, baseVy: Math.sin(baseAngle) * w.speed,
        turned: false, turnDist: w.turnDist,
        r: 13, dmg: w.damage, dist: 0, maxDist: 2400, color: w.color, isEx: false,
      });
    }
  }

  function firePlaneWeapon(p) {
    const pw = PLANE_WEAPONS[p.planeWeaponSlot] || PLANE_WEAPONS[0];
    sfx.shoot(pw.id);
    if (pw.id === 'plane_peashot') {
      p.planeShotAlt = !p.planeShotAlt;
      const dy = p.shrunk ? (p.planeShotAlt ? 9 : -9) : (p.planeShotAlt ? 18 : -18);
      state.bullets.push({
        kind: 'peashot',
        planeShot: true,
        planeVariant: (p.planeShotIdx = ((p.planeShotIdx || 0) + 1) % 3),
        x: p.x + (p.shrunk ? 28 : 44),
        y: p.y + dy,
        vx: pw.speed,
        vy: 0,
        r: p.shrunk ? 6 : 9,
        dmg: p.shrunk ? pw.damage * 0.5 : pw.damage,
        dist: 0,
        maxDist: p.shrunk ? randRange(200, 350) : 1500,
        color: pw.color,
        isEx: false,
      });
    } else {
      const ang = (45 * Math.PI) / 180;
      state.bullets.push({
        kind: 'bouncer', x: p.x + 28, y: p.y + 8,
        vx: Math.cos(ang) * pw.speed * 0.72, vy: -Math.sin(ang) * pw.speed * 0.45,
        gravity: pw.gravity, bouncesLeft: 0, r: 12, dmg: pw.damage,
        dist: 0, maxDist: 1600, color: pw.color, isEx: false,
      });
    }
  }

  function executePlaneEx(p, pending) {
    if (!pending) return;
    sfx.ex();
    addShake(7, 0.18);
    if (pending.weaponId === 'plane_peashot') {
      state.bullets.push({
        kind: 'peashot_ex',
        planeEx: true,
        x: p.x + 50,
        y: p.y,
        vx: 1500,
        vy: 0,
        r: 26,
        dmg: 15,
        totalExDmg: 0,
        maxExDmg: 45,
        distSinceTick: 100,
        dist: 0,
        maxDist: 1700,
        color: '#88eeff',
        isEx: true,
        exScored: false,
      });
    } else {
      for (let i = 0; i < 6; i++) {
        const ang = -0.6 + i * 0.24;
        state.bullets.push({
          kind: 'homing',
          planeMagnet: true,
          x: p.x + 34,
          y: p.y,
          vx: Math.cos(ang) * 700,
          vy: Math.sin(ang) * 700,
          speed: 700,
          angle: ang,
          age: 0,
          r: 14,
          dmg: 6,
          dist: 0,
          maxDist: 1800,
          color: '#ff9642',
          isEx: true,
          exScored: false,
        });
      }
    }
  }

  function executeGroundEx(p, pending) {
    if (!pending) return;
    const { weaponId, dirX, dirY } = pending;
    const baseAngle = Math.atan2(dirY, dirX);
    const muzzleX = p.x + dirX * 48;
    const muzzleY = p.y - 68 + dirY * 26;
    sfx.ex();
    addShake(7, 0.18);
    if (dirY === 0) {
      p.x = clamp(p.x - p.lookX * 18, ARENA_MIN_X, ARENA_MAX_X);
    }
    if (state.ui?.trails) {
      state.ui.trails.push({ kind: 'exDust', x: muzzleX, y: muzzleY, dirX, dirY, life: 0.34, maxLife: 0.34 });
    }
    spawnParticles(muzzleX, muzzleY, '#9beeff', 10, 260, 7, 0.28);

    if (weaponId === 'peashot') {
      state.bullets.push({
        kind: 'peashot_ex', x: muzzleX, y: muzzleY,
        vx: Math.cos(baseAngle) * 1500, vy: Math.sin(baseAngle) * 1500,
        r: 26, dmg: 8.334, totalExDmg: 0, maxExDmg: 25, distSinceTick: 80,
        dist: 0, maxDist: 1700, color: '#88eeff', isEx: true, exScored: false,
      });
    } else if (weaponId === 'spread') {
      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI * 2) / 8;
        state.bullets.push({
          kind: 'spread_ex', x: p.x, y: p.y - 64,
          vx: Math.cos(ang) * 500, vy: Math.sin(ang) * 500,
          r: 15, dmg: 4.3, dist: 0, maxDist: 1400, color: '#ff6699', isEx: true, exScored: false,
        });
      }
    } else if (weaponId === 'homing') {
      for (let i = 0; i < 4; i++) {
        p.orbitShields.push({ angle: (i * Math.PI) / 2, radius: 108, dmg: 7, life: 10, exScored: false });
      }
    } else if (weaponId === 'bouncer') {
      const ang = Math.atan2(dirY === 0 ? -0.42 : dirY, dirX);
      state.bullets.push({
        kind: 'bouncer_ex', x: muzzleX, y: muzzleY,
        vx: Math.cos(ang) * 1600, vy: Math.sin(ang) * 1600,
        gravity: 2750, r: 24, dmg: 28, dist: 0, maxDist: 1700, color: '#e288ff', isEx: true, exScored: false,
      });
    } else if (weaponId === 'charge') {
      spawnParticles(p.x, p.y - 60, '#ffae38', 24, 480, 12, 0.4);
      const hurt = getBossHurtbox(state.boss);
      if (hurt && circleRectOverlap(p.x, p.y - 60, 300, hurt.x, hurt.y, hurt.w, hurt.h)) {
        dealBossDamage(26, false, false);
        state.scoring.superMeterUsed += 1;
      }
    } else if (weaponId === 'boomerang') {
      state.bullets.push({
        kind: 'boomerang_ex', x: muzzleX, y: muzzleY,
        vx: Math.cos(baseAngle) * 1000, vy: Math.sin(baseAngle) * 1000,
        baseVx: Math.cos(baseAngle) * 1000, baseVy: Math.sin(baseAngle) * 1000,
        turned: false, turnDist: 400, totalExDmg: 0, maxExDmg: 35, distSinceTick: 100,
        r: 24, dmg: 7, dist: 0, maxDist: 2200, color: '#4de6d4', isEx: true, exScored: false,
      });
    }
  }

  function fireExOrSuper(p) {
    const equip = getActiveEquip();
    const hasUnlockedGroundSuper = !p.isPlane && equip.superArt && equip.superArt !== 'none';
    if (p.superMeter >= PLAYER_CONST.SUPER_MAX && (p.isPlane || hasUnlockedGroundSuper)) {
      p.superMeter = 0;
      if (p.isPlane) {
        p.planeSuperBombTimer = 2.5;
        p.planeSuperTickTimer = 0.01;
        p.planeSuperExploded = false;
        p.planeSuperExplodeTimer = 0;
        p.superBeamScored = false;
        sfx.superBeam();
        addShake(11, 0.8);
        spawnFloatText(p.x, p.y - 52, 'SUPER BOMB!', '#ffe35c');
        return;
      }
      if (equip.superArt === 'super_invincible') {
        p.superInvincTimer = 4.85;
        state.scoring.superMeterUsed += 5;
        sfx.superBeam();
        spawnFloatText(p.x, p.y - 125, 'INVINCIBLE!', '#ffe35c');
        return;
      }
      if (equip.superArt === 'super_ghost') {
        p.superGhost = { x: p.x + p.lookX * 40, y: p.y - 60, vx: p.lookX * 420, vy: -80, life: 3.8, tick: 0.01, scored: false };
        sfx.superBeam();
        spawnFloatText(p.x, p.y - 125, 'GIANT GHOST!', '#cfa8ff');
        return;
      }
      // Super Art I: Energy Beam (0.28s intro windup + 1.12s beam)
      p.superBeamTimer = 1.40;
      p.superBeamTickTimer = 0.01;
      p.superBeamDir = p.lookX;
      p.superBeamScored = false;
      p.vyNorm = 0;
      p.dashState = 'ready';
      sfx.superBeam();
      addShake(11, 0.9);
      spawnFloatText(p.x, p.y - 125, 'ENERGY BEAM!', '#ffe35c');
      return;
    }

    if (p.superMeter < PLAYER_CONST.EX_COST) return;

    if (p.isPlane) {
      if (p.planeExTimer > 0 || p.shrunk || p.parryState === 'parrying') return;
      p.superMeter -= PLAYER_CONST.EX_COST;
      const pw = PLANE_WEAPONS[p.planeWeaponSlot] || PLANE_WEAPONS[0];
      p.planeExTimer = 0.52;
      p.planeExMaxTimer = 0.52;
      p.planeExFireDelay = 0.34;
      p.planeExPending = { weaponId: pw.id };
      spawnParticles(p.x + 28, p.y, '#9beeff', 8, 180, 6, 0.25);
      return;
    }

    if (p.exTimer > 0) return;
    if (!p.grounded && p.exAirUsed) return;
    p.superMeter -= PLAYER_CONST.EX_COST;
    const w = equip.weapons[p.weaponSlot] || equip.weapons[0];
    p.exTimer = 0.42;
    p.exMaxTimer = 0.42;
    p.exFireDelay = 0.20;
    p.exAimX = p.aimX;
    p.exAimY = p.aimY;
    p.exAir = !p.grounded;
    if (!p.grounded) p.exAirUsed = true;
    p.vx = 0;
    p.vyNorm = 0;
    p.dashState = 'ready';
    p.dashTimer = 0;
    p.exPending = { weaponId: w.id, dirX: p.aimX, dirY: p.aimY };
    spawnParticles(p.x + p.aimX * 18, p.y - 68, '#9beeff', 10, 190, 6, 0.26);
  }

  function tryExecuteParry(p) {
    const hb = getPlayerHitbox(p);
    let parried = false;
    let countForScore = true;

    const isle1Parry = tryParryIsle1Special(getIsle1Ctx(), state.boss, p, hb);
    if (isle1Parry?.parried) {
      parried = true;
      countForScore = isle1Parry.countForScore !== false;
    }

    // Parry pink enemy projectiles
    if (!parried) {
      for (let i = state.enemyBullets.length - 1; i >= 0; i--) {
        const eb = state.enemyBullets[i];
        if (!eb.parryable) continue;
        if (circleRectOverlap(eb.x, eb.y, eb.r + 22, hb.x - 14, hb.y - 14, hb.w + 28, hb.h + 28)) {
          state.enemyBullets.splice(i, 1);
          parried = true;
          spawnParticles(eb.x, eb.y, '#ff59cc', 16, 360, 8, 0.35);
          spawnFloatText(eb.x, eb.y - 24, 'PARRY!', '#ff68d6');
          if (eb.kind === 'train_tail' && state.boss) {
            state.boss.trainEngineOpenTimer = 5.5;
            spawnFloatText(state.boss.x, state.boss.y - 260, 'BOILER OPEN!', '#ffe35c');
          }
          break;
        }
      }
    }

    // Parry Tutorial pink spheres
    if (!parried && state.tutorial?.parrySpheres?.length) {
      for (const spSphere of state.tutorial.parrySpheres) {
        if (circleRectOverlap(spSphere.x, spSphere.y, spSphere.r + 22, hb.x - 14, hb.y - 14, hb.w + 28, hb.h + 28)) {
          spSphere.lit = true;
          parried = true;
          spawnParticles(spSphere.x, spSphere.y, '#ff59cc', 14, 340, 8, 0.35);
          spawnFloatText(spSphere.x, spSphere.y - 24, 'PARRY!', '#ff68d6');
          break;
        }
      }
    }

    // Parry Mausoleum ghosts
    if (!parried && state.ghosts.length) {
      for (let i = state.ghosts.length - 1; i >= 0; i--) {
        const g = state.ghosts[i];
        if (circleRectOverlap(g.x, g.y, g.r + 24, hb.x - 14, hb.y - 14, hb.w + 28, hb.h + 28)) {
          state.ghosts.splice(i, 1);
          parried = true;
          spawnParticles(g.x, g.y, '#ff59cc', 14, 340, 8, 0.35);
          spawnFloatText(g.x, g.y - 20, 'BANISHED!', '#ff7ae0');
          if (g.splits) {
            for (const [kIdx, dy] of [-55, 55].entries()) {
              state.ghosts.push({
                x: g.x + randRange(-25, 25), y: clamp(g.y + dy, 90, 540),
                speed: 145, r: 22, kind: 'regular', spriteKey: kIdx === 0 ? 'mausoleum.ghost_b' : 'mausoleum.ghost_c', splits: false, age: 0,
              });
            }
            if (state.boss) state.boss.mausoleumTarget += 2;
          }
          if (state.boss) {
            state.boss.mausoleumCleared += 1;
            state.boss.hp = Math.max(0, state.boss.mausoleumTarget - state.boss.mausoleumCleared);
            state.scoring.totalDamageDealt = state.boss.mausoleumCleared;
            if (state.boss.mausoleumCleared >= state.boss.mausoleumTarget) {
              triggerKnockout();
            }
          }
          break;
        }
      }
    }

    // Whetstone charm: deal 16 damage to boss hurtbox if parried near boss
    const charm = getCharmDef(state.save.equipped.charm);
    if (!parried && charm.id === 'whetstone' && !p.whetstoneUsed) {
      const hurt = getBossHurtbox(state.boss);
      if (hurt && rectOverlap(hb.x - 18, hb.y - 18, hb.w + 36, hb.h + 36, hurt.x, hurt.y, hurt.w, hurt.h)) {
        p.whetstoneUsed = true;
        parried = true;
        dealBossDamage(16, false, false);
        spawnParticles(hb.cx, hb.cy, '#ffe880', 14, 320, 7, 0.3);
        spawnFloatText(hb.cx, hb.cy - 26, 'WHETSTONE!', '#ffe880');
      }
    }

    if (parried) {
      p.parryState = 'ready';
      p.parryTimer = 0;
      p.parriedThisAir = true;
      p.exAirUsed = false;
      p.dashState = 'ready';
      if (!p.isPlane) {
        p.vyNorm = PLAYER_CONST.PARRY_POWER;
        p.jumpState = 'used';
      }
      p.superMeter = Math.min(PLAYER_CONST.SUPER_MAX, p.superMeter + PLAYER_CONST.SUPER_ON_PARRY);
      if (countForScore) state.scoring.numParries += 1;
      state.hitstop = PLAYER_CONST.PARRY_HITSTOP;
      sfx.parry();
      addShake(5, 0.12);
    }
  }

  function updatePlanePlayer(p, input) {
    if (p.planeSuperExplodeTimer > 0) {
      p.planeSuperExplodeTimer = Math.max(0, p.planeSuperExplodeTimer - FIXED_DT);
    }
    if (p.planeSuperBombTimer > 0) {
      p.planeSuperBombTimer -= FIXED_DT;
      const hurt = getBossHurtbox(state.boss);
      const hitBoss = hurt && circleRectOverlap(p.x, p.y, 118, hurt.x, hurt.y, hurt.w, hurt.h);
      if (!p.planeSuperExploded && (hitBoss || p.planeSuperBombTimer <= 0.35)) {
        p.planeSuperExploded = true;
        p.planeSuperExplodeTimer = 0.75;
        p.planeSuperBombTimer = 0;
        p.invulnTimer = Math.max(p.invulnTimer, 1.25);
        addShake(14, 0.45);
        if (hurt) {
          dealBossDamage(155, false, false);
        }
        if (!p.superBeamScored) {
          p.superBeamScored = true;
          state.scoring.superMeterUsed += 5;
        }
        state.enemyBullets = state.enemyBullets.filter((eb) => Math.hypot(eb.x - p.x, eb.y - p.y) > 220);
        spawnParticles(p.x, p.y, '#ffe066', 24, 460, 12, 0.45);
      }
    }

    if (input.swapDown) swapWeapon();

    if (p.planeExTimer > 0) {
      p.planeExTimer = Math.max(0, p.planeExTimer - FIXED_DT);
      if (p.planeExPending) {
        p.planeExFireDelay -= FIXED_DT;
        if (p.planeExFireDelay <= 0) {
          const pend = p.planeExPending;
          p.planeExPending = null;
          executePlaneEx(p, pend);
        }
      }
    }

    const prevShrunk = p.shrunk;
    p.shrunk = p.planeExTimer <= 0 && input.dashHeld;
    if (p.shrunk && !prevShrunk) sfx.shrink();

    let mx = input.ax;
    let my = input.ay;
    if (p.hitStunTimer > 0) {
      p.hitStunTimer -= FIXED_DT;
      mx = -1;
      my = 0;
    }

    let spd = p.shrunk ? PLANE_CONST.SHRUNK_SPEED : PLANE_CONST.SPEED;
    if (p.planeExTimer > 0) spd *= 0.45;
    if (mx !== 0 && my !== 0) spd *= PLANE_CONST.DIAG_FALLOFF;

    p.targetX = clamp(p.targetX + mx * spd * FIXED_DT, PLANE_CONST.PADDING.left, WORLD_W - PLANE_CONST.PADDING.right);
    p.targetY = clamp(p.targetY + my * spd * FIXED_DT, PLANE_CONST.PADDING.top, WORLD_H - PLANE_CONST.PADDING.bottom);
    p.x = lerp(p.x, p.targetX, Math.min(1, PLANE_CONST.LERP_RATE * FIXED_DT));
    p.y = lerp(p.y, p.targetY, Math.min(1, PLANE_CONST.LERP_RATE * FIXED_DT));

    if ((input.exDown || p.bufferType === 'ex') && p.superMeter >= PLAYER_CONST.EX_COST && !p.shrunk && p.planeExTimer <= 0) {
      p.bufferType = null;
      fireExOrSuper(p);
    }

    if (input.jumpDown && p.planeExTimer <= 0) {
      p.parryState = 'parrying';
      p.parryTimer = 0;
    }
    if (p.parryState === 'parrying') {
      p.parryTimer += FIXED_DT;
      tryExecuteParry(p);
      if (p.parryTimer >= PLAYER_CONST.PARRY_DURATION) p.parryState = 'ready';
    }

    if (p.fireCooldown > 0) p.fireCooldown -= FIXED_DT;
    if (input.shootHeld && p.planeSuperBombTimer <= 0 && p.planeExTimer <= 0 && p.fireCooldown <= 0) {
      firePlaneWeapon(p);
      p.fireCooldown = PLANE_WEAPONS[p.planeWeaponSlot].fireRate;
    }
  }

  function updateGroundPlayer(p, input) {
    const equip = getActiveEquip();
    const charm = equip.charm;
    if (charm.id === 'coffee' && p.superMeter < PLAYER_CONST.SUPER_MAX) {
      p.superMeter = Math.min(PLAYER_CONST.SUPER_MAX, p.superMeter + 0.4 * FIXED_DT);
    }
    if (p.superInvincTimer > 0) p.superInvincTimer = Math.max(0, p.superInvincTimer - FIXED_DT);

    if (p.superGhost) {
      const sg = p.superGhost;
      sg.life -= FIXED_DT;
      sg.x += sg.vx * FIXED_DT;
      sg.y += Math.sin((3.8 - sg.life) * 4.5) * 140 * FIXED_DT;
      if (sg.x < 100 || sg.x > WORLD_W - 100) sg.vx *= -1;
      sg.tick -= FIXED_DT;
      if (sg.tick <= 0) {
        sg.tick += 0.22;
        const hurt = getBossHurtbox(state.boss);
        if (hurt && circleRectOverlap(sg.x, sg.y, 68, hurt.x, hurt.y, hurt.w, hurt.h)) {
          dealBossDamage(5.1, false, false);
          if (!sg.scored) {
            sg.scored = true;
            state.scoring.superMeterUsed += 5;
          }
          spawnParticles(sg.x, sg.y, '#cba6ff', 7, 220, 6, 0.22);
        }
      }
      if (sg.life <= 0) {
        if (state.ui?.trails) {
          state.ui.trails.push({ kind: 'superGhostExplode', x: sg.x, y: sg.y, life: 0.55, maxLife: 0.55 });
        }
        p.superGhost = null;
      }
    }

    p.bufferTimer += FIXED_DT;
    if (input.jumpDown) { p.bufferType = 'jump'; p.bufferTimer = 0; }
    else if (input.dashDown) { p.bufferType = 'dash'; p.bufferTimer = 0; }
    else if (input.exDown) { p.bufferType = 'ex'; p.bufferTimer = 0; }

    const hasBuffered = (type) => p.bufferType === type && p.bufferTimer < PLAYER_CONST.INPUT_BUFFER_TIME;
    const clearBuffer = () => { p.bufferTimer = 99; p.bufferType = null; };

    if (input.swapDown) swapWeapon();

    // Super Beam freezes gravity for 1.40s (0.28s intro + 1.12s active beam)
    if (p.superBeamTimer > 0) {
      p.superBeamTimer -= FIXED_DT;
      if (p.superBeamTimer <= 1.12) {
        p.superBeamTickTimer -= FIXED_DT;
        if (p.superBeamTickTimer <= 0) {
          p.superBeamTickTimer += 0.22;
          const beamX = p.superBeamDir > 0 ? p.x : 0;
          const beamW = p.superBeamDir > 0 ? WORLD_W - p.x : p.x;
          const beamY = p.y - 108;
          const beamH = 100;
          const hurt = getBossHurtbox(state.boss);
          if (hurt && rectOverlap(beamX, beamY, beamW, beamH, hurt.x, hurt.y, hurt.w, hurt.h)) {
            dealBossDamage(14.5, false, false);
            if (!p.superBeamScored) {
              p.superBeamScored = true;
              state.scoring.superMeterUsed += 5;
            }
            spawnParticles(hurt.cx, clamp(p.y - 55, hurt.y, hurt.y + hurt.h), '#9bf5ff', 10, 340, 8, 0.28);
          }
          for (let i = state.homingMinions.length - 1; i >= 0; i--) {
            const m = state.homingMinions[i];
            if (circleRectOverlap(m.x, m.y, m.r, beamX, beamY, beamW, beamH)) {
              m.hp -= 14.5;
              if (m.hp <= 0) state.homingMinions.splice(i, 1);
            }
          }
        }
      }
      if (p.superBeamTimer <= 0) {
        p.superBeamTimer = 0;
        if (!p.grounded) {
          p.vyNorm = PLAYER_CONST.SUPER_KNOCKUP;
          p.jumpState = 'used';
        }
      }
      return;
    }

    // Ground/Air EX shoot windup + recoil freeze (authentic Cuphead EX delay & animation)
    if (p.exTimer > 0) {
      p.exTimer = Math.max(0, p.exTimer - FIXED_DT);
      p.vx = 0;
      p.vyNorm = 0;
      if (p.exPending) {
        p.exFireDelay -= FIXED_DT;
        if (p.exFireDelay <= 0) {
          const pend = p.exPending;
          p.exPending = null;
          executeGroundEx(p, pend);
        }
      } else if (p.exTimer > 0 && p.exAimY === 0) {
        const isTutEx = state.boss?.def?.mode === 'tutorial';
        const maxExX = isTutEx ? (state.tutorial?.worldW || 3200) - 90 : ARENA_MAX_X;
        p.x = clamp(p.x - p.exAimX * PLAYER_CONST.EX_KNOCKBACK * 0.42 * FIXED_DT, ARENA_MIN_X, maxExX);
      }
      return;
    }

    if (input.ax !== 0) p.lookX = input.ax > 0 ? 1 : -1;
    p.lookY = input.ay;
    p.locked = p.grounded && input.lockHeld;
    p.ducking = p.grounded && !p.locked && input.ay > 0 && p.dashState !== 'dashing';

    if (p.ducking) {
      p.aimX = p.lookX;
      p.aimY = 0;
    } else if (input.ax !== 0 || input.ay !== 0) {
      p.aimX = input.ax !== 0 ? (input.ax > 0 ? 1 : -1) : (p.locked || input.ay === 0 ? p.lookX : 0);
      p.aimY = input.ay;
      if (p.aimX === 0 && p.aimY === 0) p.aimX = p.lookX;
    } else {
      p.aimX = p.lookX;
      p.aimY = 0;
    }

    p.downJumpTimer += FIXED_DT;

    if (p.hitStunTimer > 0) {
      p.hitStunTimer -= FIXED_DT;
      const frac = 1 - p.hitStunTimer / PLAYER_CONST.HIT_STUN;
      p.vx = lerp(PLAYER_CONST.HIT_KNOCKBACK, 0, clamp(frac, 0, 1)) * p.hitDir;
    } else {
      p.dashGroundCooldown += FIXED_DT;
      const canDash = p.dashState === 'ready' && (!p.grounded || p.dashGroundCooldown >= PLAYER_CONST.DASH_COOLDOWN);
      if (canDash && (input.dashDown || hasBuffered('dash'))) {
        clearBuffer();
        p.dashState = 'dashing';
        p.dashTimer = 0;
        p.dashDir = p.lookX;
        p.groundDashUsed = p.grounded;
        p.vyNorm = 0;
        if (p.jumpState === 'hold') p.jumpState = 'used';
        sfx.dash();
        spawnParticles(p.x, p.y - 36, charm.id === 'smoke' ? '#d8d2ea' : '#f2e4c9', charm.id === 'smoke' ? 10 : 5, 180, 9, 0.3);
      }

      if (p.dashState === 'dashing') {
        p.vx = PLAYER_CONST.DASH_SPEED * p.dashDir;
        p.vyNorm = 0;
        p.dashTimer += FIXED_DT;
        if (p.dashTimer >= PLAYER_CONST.DASH_TIME) {
          p.dashState = 'end';
          p.dashTimer = 0;
          if (p.grounded) { p.dashState = 'ready'; p.dashGroundCooldown = 0; }
        }
      } else {
        if (p.dashState === 'end' && p.grounded) {
          p.dashState = 'ready';
          if (p.groundDashUsed) p.dashGroundCooldown = 0;
        }

        if ((input.exDown || hasBuffered('ex')) && p.superMeter >= PLAYER_CONST.EX_COST) {
          clearBuffer();
          fireExOrSuper(p);
          if (p.superBeamTimer > 0 || p.exTimer > 0) return;
        }

        // Parry
        if (!p.grounded && p.jumpState !== 'ready' && p.parryState === 'ready' && (input.jumpDown || hasBuffered('jump') || charm.id === 'psugar')) {
          if (input.jumpDown || hasBuffered('jump')) clearBuffer();
          p.parryState = 'parrying';
          p.parryTimer = 0;
        }
        if (p.parryState === 'parrying') {
          p.parryTimer += FIXED_DT;
          tryExecuteParry(p);
          if (p.parryTimer >= PLAYER_CONST.PARRY_DURATION) p.parryState = 'used';
        }

        // Jump or fall-through platform (crouching jump on ground rises only ~1x Cuphead height)
        if (p.jumpState === 'ready' && (input.jumpDown || hasBuffered('jump'))) {
          clearBuffer();
          if (input.ay > 0 && p.grounded && p.y < GROUND_Y - 10) {
            p.downJumpTimer = 0;
            p.grounded = false;
            p.crouchJump = false;
            p.jumpState = 'used';
          } else {
            const isCrouchJump = !!p.ducking;
            p.grounded = false;
            p.crouchJump = isCrouchJump;
            p.jumpState = 'hold';
            p.jumpTimer = FIXED_DT;
            p.vyNorm = isCrouchJump ? PLAYER_CONST.JUMP_POWER * 0.89 : PLAYER_CONST.JUMP_POWER;
            p.parryState = 'ready';
            sfx.jump();
            spawnParticles(p.x, p.y, '#d7be93', 6, 150, 5, 0.25);
          }
        }

        if (p.jumpState === 'hold') {
          const maxHold = p.crouchJump ? 0.068 : PLAYER_CONST.JUMP_HOLD_MAX;
          if ((p.jumpTimer >= PLAYER_CONST.JUMP_HOLD_MIN && !input.jumpHeld) || p.jumpTimer >= maxHold) {
            p.jumpState = 'used';
            p.jumpTimer = 0;
          } else {
            p.vyNorm = p.crouchJump ? PLAYER_CONST.JUMP_POWER * 0.89 : PLAYER_CONST.JUMP_POWER;
            p.jumpTimer += FIXED_DT;
          }
        }

        if (!p.ducking && !p.locked) {
          p.vx = input.ax * PLAYER_CONST.MOVE_SPEED;
          if (input.ax !== 0 && p.grounded) p.walkPhase += FIXED_DT * 14;
        } else {
          p.vx = 0;
        }
      }
    }

    if (!p.grounded && p.dashState !== 'dashing') {
      p.vyNorm = clamp(p.vyNorm + PLAYER_CONST.GRAVITY_NORM_RATE * FIXED_DT, -10, 1);
    }

    const isTut = state.boss?.def?.mode === 'tutorial';
    const isRng = state.boss?.def?.mode === 'run_and_gun';
    const maxArenaX = isTut
      ? (state.tutorial?.worldW || 3200) - 90
      : isRng
        ? (state.runAndGun?.worldW || 6000) - 80
        : ARENA_MAX_X;
    const prevY = p.y;
    const prevX = p.x;
    const vyPx = -p.vyNorm * PLAYER_CONST.MAX_SPEED_Y;
    p.x = clamp(p.x + p.vx * FIXED_DT, ARENA_MIN_X, maxArenaX);
    p.y -= vyPx * FIXED_DT;

    // Tutorial low ceiling obstacle: only passable by ducking or air-dashing low beneath it!
    if (isTut && state.tutorial?.lowCeiling && !p.ducking && p.dashState !== 'dashing') {
      const lc = state.tutorial.lowCeiling;
      if (p.y >= lc.y + lc.h && p.x > lc.x - 22 && p.x < lc.x + lc.w + 22) {
        p.x = prevX <= lc.x + lc.w / 2 ? lc.x - 22 : lc.x + lc.w + 22;
      }
    }

    // Platform & floor landing (including Slot Machine moving platforms)
    const allPlats = state.boss?.custom?.slotPlatforms?.length
      ? [...state.platforms, ...state.boss.custom.slotPlatforms]
      : state.platforms;
    let landed = false;
    let landedPlat = null;
    if (vyPx <= 0 && p.downJumpTimer > 0.14) {
      for (const pl of allPlats) {
        if (p.x >= pl.x - pl.w / 2 - 12 && p.x <= pl.x + pl.w / 2 + 12 && prevY <= pl.y + 10 && p.y >= pl.y) {
          p.y = pl.y;
          p.vyNorm = 0;
          landed = true;
          landedPlat = pl;
          break;
        }
      }
    }
    if (!landed && p.y >= GROUND_Y) {
      const overRngPit = isRng && state.runAndGun?.pits?.some((pt) => p.x > pt.x + 14 && p.x < pt.x + pt.w - 14);
      if ((state.boss && state.boss.devilPitOpen) || overRngPit) {
        // Pit hazard in Devil Phase 2+ or Run 'n' Gun gaps
        damagePlayer(state.boss.currentPhase.quote);
        p.y = 320;
        p.vyNorm = PLAYER_CONST.HIT_JUMP_POWER;
      } else {
        p.y = GROUND_Y;
        p.vyNorm = 0;
        landed = true;
      }
    }

    if (landed) {
      if (landedPlat && landedPlat.vx) {
        p.x = clamp(p.x + landedPlat.vx * FIXED_DT, ARENA_MIN_X, maxArenaX);
      }
      if (!p.grounded) {
        p.grounded = true;
        p.jumpState = 'ready';
        p.crouchJump = false;
        p.exAirUsed = false;
        p.parryState = 'ready';
        p.parriedThisAir = false;
        p.whetstoneUsed = false;
        if (p.dashState === 'end') {
          p.dashState = 'ready';
          p.dashGroundCooldown = 0.1;
        }
      }
    } else if (p.grounded) {
      // Walked off platform edge (or carried slightly by moving slot platform)
      let stillOnPlat = p.y >= GROUND_Y;
      for (const pl of allPlats) {
        if (Math.abs(p.y - pl.y) < 5 && p.x >= pl.x - pl.w / 2 - 12 && p.x <= pl.x + pl.w / 2 + 12) {
          stillOnPlat = true;
          if (pl.vx) p.x = clamp(p.x + pl.vx * FIXED_DT, ARENA_MIN_X, ARENA_MAX_X);
          break;
        }
      }
      if (!stillOnPlat) p.grounded = false;
    }

    // Shooting (supports Charge hold-to-fire)
    if (state.boss && state.boss.def.mode !== 'mausoleum') {
      const curW = equip.weapons[p.weaponSlot] || equip.weapons[0];
      if (p.fireCooldown > 0) p.fireCooldown -= FIXED_DT;
      if (curW.id === 'charge') {
        if (input.shootHeld && p.dashState !== 'dashing' && p.hitStunTimer <= 0) {
          p.chargeHold = Math.min(curW.chargeTime + 0.1, p.chargeHold + FIXED_DT);
        } else if (p.chargeHold > 0 && p.fireCooldown <= 0) {
          fireGroundWeapon(p, p.chargeHold >= curW.chargeTime);
          p.chargeHold = 0;
          p.fireCooldown = curW.fireRate;
        } else {
          p.chargeHold = 0;
        }
      } else if (input.shootHeld && p.dashState !== 'dashing' && p.hitStunTimer <= 0 && p.fireCooldown <= 0) {
        fireGroundWeapon(p);
        p.fireCooldown = curW.fireRate;
      }
    }

    // Orbit shields
    for (let i = p.orbitShields.length - 1; i >= 0; i--) {
      const sh = p.orbitShields[i];
      sh.angle += 4.8 * FIXED_DT;
      sh.life -= FIXED_DT;
      const sx = p.x + Math.cos(sh.angle) * sh.radius;
      const sy = p.y - 54 + Math.sin(sh.angle) * sh.radius;
      let hit = false;
      const hurt = getBossHurtbox(state.boss);
      if (hurt && circleRectOverlap(sx, sy, 14, hurt.x, hurt.y, hurt.w, hurt.h)) {
        dealBossDamage(sh.dmg, true, false);
        hit = true;
      }
      if (hit || sh.life <= 0) {
        if (hit && !sh.exScored) {
          sh.exScored = true;
          state.scoring.superMeterUsed += 1;
        }
        spawnParticles(sx, sy, '#7aff95', 7, 200, 6, 0.25);
        p.orbitShields.splice(i, 1);
      }
    }
  }

  function updateBullets() {
    const hurt = getBossHurtbox(state.boss);
    const isTut = state.boss?.def?.mode === 'tutorial';
    const isRng = state.boss?.def?.mode === 'run_and_gun';
    const tutCamX = isTut ? (state.tutorial?.camX || 0) : isRng ? (state.runAndGun?.camX || 0) : 0;
    const maxBulletX = isTut
      ? (state.tutorial?.worldW || 3200) + 120
      : isRng
        ? ((state.runAndGun?.camX || 0) + WORLD_W + 180)
        : WORLD_W + 100;
    for (let i = state.bullets.length - 1; i >= 0; i--) {
      const b = state.bullets[i];
      if (b.kind === 'homing') {
        b.age += FIXED_DT;
        let tx = hurt ? hurt.cx : 960;
        let ty = hurt ? hurt.cy : 380;
        let bestD2 = Infinity;
        for (const m of state.homingMinions) {
          const d2 = (m.x - b.x) ** 2 + (m.y - b.y) ** 2;
          if (d2 < bestD2) { bestD2 = d2; tx = m.x; ty = m.y; }
        }
        if (bestD2 === Infinity) {
          const customActors = state.boss?.custom?.actors || [];
          for (const a of customActors) {
            if (a.indestructible || a.invulnerable) continue;
            const d2 = (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
            if (d2 < bestD2) { bestD2 = d2; tx = a.x; ty = a.y; }
          }
        }
        const desired = Math.atan2(ty - b.y, tx - b.x);
        let diff = desired - b.angle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        const rotRate = ((500 * clamp(b.age / 0.4, 0.15, 1)) * Math.PI) / 180;
        b.angle += clamp(diff, -rotRate * FIXED_DT, rotRate * FIXED_DT);
        b.vx = Math.cos(b.angle) * b.speed;
        b.vy = Math.sin(b.angle) * b.speed;
      } else if (b.kind === 'bouncer' || b.kind === 'bouncer_ex') {
        b.vy += b.gravity * FIXED_DT;
      } else if ((b.kind === 'boomerang' || b.kind === 'boomerang_ex') && !b.turned && b.dist >= b.turnDist) {
        b.turned = true;
        b.vx = -b.baseVx;
        b.vy = -b.baseVy;
      }

      const prevX = b.x;
      const prevY = b.y;
      const stepX = b.vx * FIXED_DT;
      const stepY = b.vy * FIXED_DT;
      b.x += stepX;
      b.y += stepY;
      const stepDist = Math.hypot(stepX, stepY);
      b.dist += stepDist;

      if (b.kind === 'bouncer' && b.y + b.r >= GROUND_Y) {
        if (b.bouncesLeft > 0) {
          b.y = GROUND_Y - b.r;
          b.vy = -Math.min(1050, Math.abs(b.vy) * 0.92 + 240);
          b.vx *= 0.88;
          b.bouncesLeft -= 1;
          spawnParticles(b.x, GROUND_Y, '#cc74ff', 4, 140, 4, 0.2);
        } else {
          state.bullets.splice(i, 1);
          continue;
        }
      }

      if (b.kind === 'bouncer_ex' && b.y + b.r >= GROUND_Y) {
        if (hurt && circleRectOverlap(b.x, b.y, 110, hurt.x, hurt.y, hurt.w, hurt.h)) {
          dealBossDamage(b.dmg, false, false);
          if (!b.exScored) { b.exScored = true; state.scoring.superMeterUsed += 1; }
        }
        spawnParticles(b.x, GROUND_Y - 12, '#e288ff', 16, 360, 10, 0.4);
        state.bullets.splice(i, 1);
        continue;
      }

      if (b.dist > b.maxDist || b.x < tutCamX - 100 || b.x > maxBulletX || b.y < -120 || b.y > WORLD_H + 90) {
        state.bullets.splice(i, 1);
        continue;
      }

      if (isRng && state.runAndGun) {
        const rng = state.runAndGun;
        let hitRng = false;
        for (let ei = rng.enemies.length - 1; ei >= 0; ei--) {
          const en = rng.enemies[ei];
          if (distToSegSq(en.x, en.y, prevX, prevY, b.x, b.y) <= (b.r + en.r) ** 2) {
            en.hp -= b.dmg;
            en.hurtFlash = 0.08;
            if (!b.isEx && state.player && state.player.superBeamTimer <= 0) {
              state.player.superMeter = Math.min(PLAYER_CONST.SUPER_MAX, state.player.superMeter + b.dmg * PLAYER_CONST.SUPER_ON_DEAL_DAMAGE);
            }
            spawnParticles(b.x, b.y, b.color, 4, 160, 4, 0.18);
            if (en.hp <= 0) {
              rng.totalKills += 1;
              sfx.bossPop();
              spawnParticles(en.x, en.y, '#ffae42', 14, 280, 9, 0.35);
              rng.enemies.splice(ei, 1);
            }
            if (b.kind !== 'peashot_ex' && b.kind !== 'boomerang_ex') hitRng = true;
            break;
          }
        }
        if (hitRng) {
          state.bullets.splice(i, 1);
          continue;
        }
      }

      if (isTut && state.tutorial && !state.tutorial.targetDestroyed) {
        const tut = state.tutorial;
        if (distToSegSq(tut.targetX, tut.targetY, prevX, prevY, b.x, b.y) <= (b.r + 48) ** 2) {
          tut.targetHp -= b.dmg;
          spawnParticles(b.x, b.y, b.color, 5, 180, 5, 0.2);
          state.bullets.splice(i, 1);
          if (tut.targetHp <= 0) {
            tut.targetDestroyed = true;
            sfx.bossPop();
            spawnParticles(tut.targetX, tut.targetY, '#ffe066', 18, 320, 9, 0.45);
            spawnFloatText(tut.targetX, tut.targetY - 60, 'TARGET DESTROYED!', '#ffe066');
            if (!tut.coinCollected) {
              tut.coinDrop = { x: tut.targetX, y: tut.targetY - 65, r: 24 };
            }
          }
          continue;
        }
      }

      let consumed = false;
      for (let mIdx = state.homingMinions.length - 1; mIdx >= 0; mIdx--) {
        const m = state.homingMinions[mIdx];
        if (distToSegSq(m.x, m.y, prevX, prevY, b.x, b.y) <= (b.r + m.r) ** 2) {
          m.hp -= b.dmg;
          spawnParticles(b.x, b.y, b.color, 4, 160, 4, 0.18);
          if (m.hp <= 0) {
            spawnParticles(m.x, m.y, '#ff9138', 10, 260, 7, 0.3);
            state.homingMinions.splice(mIdx, 1);
          }
          if (b.kind !== 'peashot_ex' && b.kind !== 'boomerang_ex') consumed = true;
          break;
        }
      }
      if (consumed) { state.bullets.splice(i, 1); continue; }

      const customActors = state.boss?.custom?.actors;
      if (customActors && customActors.length) {
        for (let aIdx = customActors.length - 1; aIdx >= 0; aIdx--) {
          const a = customActors[aIdx];
          if (a.indestructible || a.invulnerable) continue;
          if (distToSegSq(a.x, a.y, prevX, prevY, b.x, b.y) <= (b.r + (a.r || 24)) ** 2) {
            a.hp -= b.dmg;
            a.hurtFlash = 0.08;
            if (!b.isEx && state.player && state.player.superBeamTimer <= 0 && state.player.planeSuperBombTimer <= 0) {
              state.player.superMeter = Math.min(
                PLAYER_CONST.SUPER_MAX,
                state.player.superMeter + b.dmg * PLAYER_CONST.SUPER_ON_DEAL_DAMAGE
              );
            }
            spawnParticles(b.x, b.y, b.color, 4, 160, 4, 0.18);
            if (a.hp <= 0) {
              spawnParticles(a.x, a.y, '#ffae42', 12, 260, 8, 0.3);
              if (typeof a.onKilled === 'function') {
                a.onKilled(a, getIsle1Ctx());
              }
              customActors.splice(aIdx, 1);
            }
            if (b.kind !== 'peashot_ex' && b.kind !== 'boomerang_ex') consumed = true;
            break;
          }
        }
      }
      if (consumed) { state.bullets.splice(i, 1); continue; }

      if (state.boss && state.boss.radish) {
        const rad = state.boss.radish;
        if ((b.x - rad.x) ** 2 + (b.y - rad.y) ** 2 <= (b.r + rad.r) ** 2) {
          rad.hp -= b.dmg;
          rad.hurtFlash = 0.08;
          if (rad.hp <= 0) state.boss.radish = null;
          if (b.kind !== 'peashot_ex') { state.bullets.splice(i, 1); continue; }
        }
      }

      if (hurt && circleRectOverlap(b.x, b.y, b.r, hurt.x, hurt.y, hurt.w, hurt.h)) {
        if (b.kind === 'peashot_ex' || b.kind === 'boomerang_ex') {
          b.distSinceTick += stepDist;
          if (b.distSinceTick >= 80 && b.totalExDmg < b.maxExDmg) {
            b.distSinceTick = 0;
            const d = Math.min(b.dmg, b.maxExDmg - b.totalExDmg);
            b.totalExDmg += d;
            dealBossDamage(d, false, false);
            if (!b.exScored) { b.exScored = true; state.scoring.superMeterUsed += 1; }
            spawnParticles(b.x, b.y, '#99f3ff', 7, 250, 7, 0.25);
          }
        } else {
          dealBossDamage(b.dmg, !b.isEx, true);
          if (b.isEx && !b.exScored) { b.exScored = true; state.scoring.superMeterUsed += 1; }
          spawnParticles(b.x, b.y, b.color, 5, 190, 5, 0.22);
          state.bullets.splice(i, 1);
        }
      }
    }
  }

  function spawnEB(opts) {
    state.enemyBullets.push({
      kind: opts.kind || 'orb',
      form: state.boss?.currentPhase?.form || '',
      bossId: state.boss?.def?.id || '',
      x: opts.x,
      y: opts.y,
      vx: opts.vx || 0,
      vy: opts.vy || 0,
      gravity: opts.gravity || 0,
      bounce: !!opts.bounce,
      r: opts.r || 17,
      parryable: !!opts.parryable,
      color: opts.color || (opts.parryable ? '#ff5ed5' : '#ffaa44'),
      onGroundHit: opts.onGroundHit || null,
      returned: !!opts.returned,
      age: 0,
    });
  }

  function spawnHomingMinion(x, y, speed = 240, hp = 4, color = '#ff8c3a') {
    state.homingMinions.push({
      x,
      y,
      angle: Math.atan2((state.player.y - 40) - y, state.player.x - x),
      speed,
      rotSpeed: 2.3,
      hp,
      r: 30,
      color,
    });
  }

  function scheduleSyncedAttack(b, duration, fireRatio, onFire, opts = {}) {
    const dur = Math.max(0.25, duration);
    const ratio = clamp(fireRatio ?? 0.48, 0, 0.95);
    b.attackSync = {
      elapsed: 0,
      duration: dur,
      fireAt: ratio * dur,
      fired: false,
      onFire,
      animKeyOverride: opts.animKeyOverride || null,
    };
  }

  function runBossAttacks(b, p) {
    if (b.phaseTransition) {
      const pt = b.phaseTransition;
      pt.elapsed += FIXED_DT;
      if (pt.spec?.blimpDashSummon && pt.stage === 'exit') {
        const t = pt.elapsed;
        if (t < 0.62) {
          pt.animKey = 'flyingblimp.blimp_dash';
          pt.frameIdx = Math.min(14, Math.floor((t / 0.62) * 15));
          pt.faceRight = true;
          pt.starAlpha = 0;
          b.x = lerp(b.x, b.baseX, FIXED_DT * 6);
          b.y = lerp(b.y, 355, FIXED_DT * 6);
        } else if (t < 0.85) {
          pt.animKey = 'flyingblimp.blimp_dash';
          pt.frameIdx = 11 + (Math.floor((t - 0.62) * 24) % 4);
          pt.faceRight = true;
          pt.starAlpha = 0;
        } else if (t < 1.06) {
          pt.animKey = 'flyingblimp.blimp_dash';
          pt.frameIdx = 15 + Math.min(4, Math.floor(((t - 0.85) / 0.21) * 5));
          pt.faceRight = true;
          pt.starAlpha = 0.25;
        } else if (t < 1.50) {
          pt.animKey = 'flyingblimp.blimp_dash';
          pt.frameIdx = 20 + (Math.floor((t - 1.06) * 24) % 4);
          pt.faceRight = true;
          b.x -= 2700 * FIXED_DT;
          b.y = 355;
          pt.starAlpha = clamp((t - 1.06) / 0.38, 0.25, 1);
        } else {
          const retFrac = clamp((t - 1.50) / 0.95, 0, 1);
          pt.animKey = 'flyingblimp.blimp_summon';
          pt.frameIdx = Math.floor(retFrac * 21) % 21;
          pt.faceRight = false;
          b.x = lerp(-180, 980, retFrac);
          b.y = 355;
          pt.starAlpha = clamp(1 - Math.max(0, (t - 2.15) / 0.30), 0, 1);
        }
      } else if (b.def.mode === 'plane') {
        b.y = b.baseY + Math.sin(b.animTimer * 1.9) * 145;
        b.x = b.baseX + Math.cos(b.animTimer * 1.2) * 40;
      }
      if (pt.elapsed >= pt.dur) {
        if (pt.stage === 'exit') {
          applyPhaseSwap(b, pt.nextIdx, { keepPos: !!pt.spec.keepPos });
          if (pt.spec.cloudFx) {
            spawnParticles(b.x, b.y, '#e8e2f5', 22, 320, 14, 0.5);
          }
          if (pt.spec.introDur > 0) {
            pt.stage = 'intro';
            pt.elapsed = 0;
            pt.dur = pt.spec.introDur;
            pt.animKey = pt.spec.introAnim;
          } else {
            b.phaseTransition = null;
          }
        } else {
          b.phaseTransition = null;
        }
      }
      return;
    }

    if (b.attackSync) {
      b.attackSync.elapsed += FIXED_DT;
      if (!b.attackSync.fired && b.attackSync.elapsed >= b.attackSync.fireAt) {
        b.attackSync.fired = true;
        if (typeof b.attackSync.onFire === 'function') b.attackSync.onFire();
      }
      if (b.attackSync.elapsed >= b.attackSync.duration) {
        b.attackSync = null;
      }
    }

    if (b.def.isle === 'isle1' && b.custom) {
      updateIsle1Boss(getIsle1Ctx(), b, p);
      return;
    }

    const atk = b.currentPhase.attack;
    const isSimple = b.diffKey === 'SIMPLE';
    const isExpert = b.diffKey === 'EXPERT';
    const spdMult = isSimple ? 0.8 : isExpert ? 1.25 : 1.0;

    // Gentle floating/oscillation for plane & floating phases
    if (b.def.mode === 'plane') {
      b.y = b.baseY + Math.sin(b.animTimer * 1.9) * 145;
      b.x = b.baseX + Math.cos(b.animTimer * 1.2) * 40;
    } else if (atk === 'slime_bounce') {
      b.continuousAttack = false;
      if (b.y >= GROUND_Y) {
        b.slimeBounceTimer -= FIXED_DT;
        if (b.slimeBounceTimer <= 0 && !b.attackSync) {
          b.vy = -randRange(760, 960);
          if (b.x < 180) b.slimeDir = 1;
          else if (b.x > 1100) b.slimeDir = -1;
          else if (Math.random() < 0.35) b.slimeDir = p.x > b.x ? 1 : -1;
          b.vx = b.slimeDir * (b.currentPhase.speed || 440) * spdMult;
          b.slimeBounceTimer = isExpert ? 0.2 : 0.35;
          b.slimeJumps += 1;
          if (b.slimeJumps % 3 === 0) {
            scheduleSyncedAttack(b, 0.72, 0.48, () => {
              const dir = p.x > b.x ? 1 : -1;
              spawnEB({ kind: 'punch', x: b.x + dir * 75, y: GROUND_Y - 70, vx: dir * 520 * spdMult, vy: 0, r: 22, parryable: Math.random() < 0.3, color: '#63a4ff' });
            });
          }
        }
      } else {
        b.vy += 2200 * FIXED_DT;
      }
      b.x = clamp(b.x + b.vx * FIXED_DT, 120, WORLD_W - 120);
      b.y = Math.min(GROUND_Y, b.y + b.vy * FIXED_DT);
      if (b.y >= GROUND_Y) b.vx = 0;
    } else if (atk === 'tombstone_slam') {
      b.continuousAttack = false;
      b.x = lerp(b.x, clamp(p.x, 150, WORLD_W - 150), FIXED_DT * 2.4 * spdMult);
      b.attackTimer -= FIXED_DT;
      if (b.attackTimer <= 0 && !b.attackSync) {
        b.attackTimer = isExpert ? 1.8 : 2.3;
        scheduleSyncedAttack(b, 0.78, 0.35, () => {
          b.y = GROUND_Y - 12;
          spawnParticles(b.x, GROUND_Y, '#b5bcc9', 14, 300, 9, 0.35);
          addShake(7, 0.2);
          spawnEB({ kind: 'orb', x: b.x - 45, y: GROUND_Y - 26, vx: -560 * spdMult, vy: 0, r: 16, parryable: true, color: '#ff6ce0' });
          spawnEB({ kind: 'orb', x: b.x + 45, y: GROUND_Y - 26, vx: 560 * spdMult, vy: 0, r: 16, parryable: false, color: '#aeb8c7' });
        });
      } else if (!b.attackSync) {
        b.y = lerp(b.y, 240, FIXED_DT * 4.5);
      }
      return;
    } else if (atk === 'clown_charge') {
      if (b.clownCharging) {
        b.continuousAttack = true;
        b.x += b.vx * FIXED_DT;
        if (b.x < 130 || b.x > WORLD_W - 130) {
          b.clownCharging = false;
          b.continuousAttack = false;
          b.vx = 0;
          b.clownChargeTimer = isExpert ? 1.1 : 1.6;
        }
      } else if (!b.attackSync) {
        b.continuousAttack = false;
        b.clownChargeTimer -= FIXED_DT;
        if (b.clownChargeTimer <= 0) {
          scheduleSyncedAttack(b, 0.55, 0.72, () => {
            b.clownCharging = true;
            b.continuousAttack = true;
            b.vx = (p.x < b.x ? -1 : 1) * 760 * spdMult;
            if (Math.random() < 0.5) {
              spawnEB({ kind: 'orb', x: b.x, y: GROUND_Y - 110, vx: (p.x < b.x ? -1 : 1) * 420, vy: -240, gravity: 550, r: 17, parryable: true });
            }
          });
        }
      }
      return;
    }

    if (b.attackSync) return;

    // Periodic attack firing for all boss archetypes
    b.attackTimer -= FIXED_DT;
    if (b.attackTimer > 0) return;

    const aimAng = Math.atan2((p.y - (p.isPlane ? 0 : 52)) - (b.y - b.h * 0.4), p.x - b.x);
    const pink = Math.random() < 0.28;
    b.continuousAttack = false;

    switch (atk) {
      case 'potato_spit': {
        b.burstShots += 1;
        const maxShots = isSimple ? 3 : 4;
        const isWorm = b.burstShots === maxShots;
        const baseDur = isSimple ? 1.15 : isExpert ? 0.72 : 0.92;
        const shotDur = Math.max(0.66, baseDur - b.burstLeft * 0.08);
        scheduleSyncedAttack(b, shotDur, 0.50, () => {
          spawnEB({ kind: isWorm ? 'worm' : 'dirt', x: b.x - 108, y: GROUND_Y - 34, vx: (isSimple ? -600 : isExpert ? -1000 : -700), vy: 0, r: 20, parryable: isWorm, color: isWorm ? '#ff6ee0' : '#a86a38' });
          if (state.ui?.trails) {
            state.ui.trails.push({ kind: 'potatoSpitFx', x: b.x - 118, y: GROUND_Y - 56, life: 0.42, maxLife: 0.42 });
          }
        });
        if (b.burstShots >= maxShots) {
          b.burstShots = 0;
          b.burstLeft += 1;
          b.attackTimer = b.burstLeft >= 3 ? (b.burstLeft = 0, isExpert ? 1.6 : 2.1) : 0.75;
        } else {
          b.attackTimer = 0.08;
        }
        break;
      }
      case 'onion_tears': {
        if (!b.onionTriggered) {
          b.continuousAttack = false;
          b.onionHappyTimer += 0.2;
          b.attackTimer = 0.2;
          if (b.onionHappyTimer >= 6.0) {
            state.radishPending = true;
            dealBossDamage(b.hp * 0.45, false, false);
          }
        } else {
          b.continuousAttack = true;
          const lane = randRange(120, WORLD_W - 120);
          spawnEB({ kind: 'tear', x: lane, y: -20, vx: 0, vy: 650 * spdMult, r: 18, parryable: Math.random() < 0.24 });
          b.attackTimer = isExpert ? 0.36 : 0.52;
        }
        break;
      }
      case 'carrot_psychic': {
        if (Math.random() < 0.45) {
          scheduleSyncedAttack(b, 0.76, 0.45, () => {
            spawnHomingMinion(randRange(160, 1120), -20, 250 * spdMult, 4);
          });
          b.attackTimer = isExpert ? 0.45 : 0.75;
        } else {
          scheduleSyncedAttack(b, 0.85, 0.45, () => {
            const curAng = Math.atan2((p.y - 52) - (b.y - b.h * 0.4), p.x - b.x);
            for (let k = -1; k <= 1; k++) {
              const a = curAng + k * 0.14;
              spawnEB({ kind: 'ring', x: b.x, y: 195, vx: Math.cos(a) * 760 * spdMult, vy: Math.sin(a) * 760 * spdMult, r: 19, parryable: false, color: '#d970ff' });
            }
          });
          b.attackTimer = isExpert ? 0.55 : 0.85;
        }
        break;
      }
      case 'flower_seeds':
      case 'flower_pollen': {
        scheduleSyncedAttack(b, 0.88, 0.48, () => {
          if (atk === 'flower_seeds' && Math.random() < 0.45) {
            spawnHomingMinion(randRange(200, 760), -25, 220 * spdMult, 4, '#6ad156');
          } else {
            for (let k = -1; k <= 1; k++) {
              const yPos = k === 0 ? 445 : k < 0 ? 310 : 570;
              spawnEB({ kind: 'orb', x: b.x - 95, y: yPos, vx: -580 * spdMult, vy: 0, r: 18, parryable: k === 0 || pink, color: k === 0 ? '#ff64d8' : '#ffd24d' });
            }
          }
        });
        b.attackTimer = isExpert ? 0.45 : 0.75;
        break;
      }
      case 'frogs_gloves':
      case 'frogs_fan_bounce':
      case 'frogs_slots': {
        scheduleSyncedAttack(b, 0.82, 0.48, () => {
          if (atk === 'frogs_gloves') {
            spawnEB({ kind: 'orb', x: b.x - 90, y: randRange(410, 585), vx: -640 * spdMult, vy: 0, r: 19, parryable: pink, color: pink ? '#ff64d8' : '#ff5a42' });
            if (Math.random() < 0.35) spawnHomingMinion(b.x - 60, 420, 200, 2, '#b8ff6e');
          } else if (atk === 'frogs_fan_bounce') {
            spawnEB({ kind: 'orb', x: b.x - 95, y: 380, vx: -540 * spdMult, vy: -320, gravity: 1100, bounce: true, r: 20, parryable: pink, color: '#70e075' });
          } else {
            for (let k = 0; k < 3; k++) {
              spawnEB({ kind: 'orb', x: b.x - 95, y: GROUND_Y - 40 - k * 95, vx: -680 * spdMult, vy: 0, r: 18, parryable: k === 1, color: k === 1 ? '#ff64d8' : '#ffe066' });
            }
          }
        });
        b.attackTimer = isExpert ? 0.42 : 0.68;
        break;
      }
      case 'candy_minions':
      case 'baroness_heads': {
        b.burstShots = (b.burstShots || 0) + 1;
        scheduleSyncedAttack(b, 0.92, 0.52, () => {
          if (atk === 'baroness_heads') {
            // Whippet Castle chases slowly; Baroness tosses swirling head + peppermint wheel along ground
            spawnHomingMinion(b.x - 100, GROUND_Y - 180, 210 * spdMult, 6, '#ff85b3');
            if (b.burstShots % 2 === 0) {
              spawnEB({ kind: 'orb', x: b.x - 105, y: GROUND_Y - 38, vx: -540 * spdMult, vy: 0, r: 24, parryable: false, color: '#ff4e6a' });
            }
          } else {
            // Hatch opens: jellybean runner on ground or mini candy minion
            if (b.burstShots % 2 === 1) {
              spawnEB({ kind: 'orb', x: b.x - 95, y: GROUND_Y - 34, vx: -470 * spdMult, vy: 0, r: 17, parryable: b.burstShots % 4 === 3, color: b.burstShots % 4 === 3 ? '#ff64d8' : '#7ae884' });
            } else {
              spawnHomingMinion(b.x - 95, GROUND_Y - 120, 225 * spdMult, 6, '#ff9ec4');
            }
          }
        });
        b.attackTimer = isSimple ? 1.55 : isExpert ? 0.92 : 1.25;
        break;
      }
      case 'clown_balloons':
      case 'clown_horseshoes':
      case 'clown_penguins': {
        b.burstShots = (b.burstShots || 0) + 1;
        scheduleSyncedAttack(b, 0.90, 0.50, () => {
          if (atk === 'clown_balloons') {
            spawnHomingMinion(randRange(260, 1000), 140, 215 * spdMult, 4, pink ? '#ff64d8' : '#6ec2ff');
          } else if (atk === 'clown_horseshoes') {
            // Alternating yellow & pink horseshoe fans
            for (let k = -1; k <= 1; k++) {
              spawnEB({ kind: 'orb', x: b.x - 75, y: 245 + k * 90, vx: -520 * spdMult, vy: 90, r: 19, parryable: k === 0 && b.burstShots % 2 === 0, color: k === 0 && b.burstShots % 2 === 0 ? '#ff64d8' : '#ffd95e' });
            }
          } else {
            // Swing phase: baseballs / green & pink lights
            const count = isExpert ? 4 : 3;
            for (let k = 0; k < count; k++) {
              const bx = 220 + k * 270 + randRange(-40, 40);
              spawnEB({ kind: 'orb', x: bx, y: 210, vx: (p.x - bx) * 0.45, vy: 430 * spdMult, r: 18, parryable: k === 1 && pink, color: k === 1 && pink ? '#ff64d8' : '#78b8ff' });
            }
          }
        });
        b.attackTimer = isSimple ? 1.55 : isExpert ? 0.90 : 1.25;
        break;
      }
      case 'dragon_rings':
      case 'dragon_marchers':
      case 'dragon_split_fire': {
        b.burstShots = (b.burstShots || 0) + 1;
        scheduleSyncedAttack(b, 0.96, 0.52, () => {
          if (atk === 'dragon_marchers') {
            // Tongue bridge fire marchers hopping along lower tail
            spawnEB({ kind: 'orb', x: b.x - 140, y: GROUND_Y - 35, vx: -390 * spdMult, vy: -520, gravity: 1350, bounce: true, r: 19, parryable: pink, color: '#ff7038' });
          } else if (atk === 'dragon_split_fire') {
            // Hydra phase: high/mid fireballs + brief blowtorch sweep risk
            for (let k = -1; k <= 1; k += 2) {
              const a = aimAng + k * 0.16;
              spawnEB({ kind: 'orb', x: b.x - 110, y: 310 + k * 60, vx: Math.cos(a) * 510 * spdMult, vy: Math.sin(a) * 510 * spdMult, r: 21, parryable: false, color: '#ff8f36' });
            }
          } else {
            // Phase 1 Eye Rings (with pink ring every 3rd) & Meteor
            const isPinkRing = b.burstShots % 3 === 0;
            spawnEB({ kind: 'ring', x: b.x - 105, y: 265, vx: Math.cos(aimAng) * 520 * spdMult, vy: Math.sin(aimAng) * 520 * spdMult, r: 20, parryable: isPinkRing, color: isPinkRing ? '#ff64d8' : '#ff7b3b' });
            if (b.burstShots % 2 === 0) {
              spawnEB({ kind: 'orb', x: b.x - 110, y: 365, vx: -460 * spdMult, vy: 120, r: 19, parryable: false, color: '#ffa836' });
            }
          }
        });
        b.attackTimer = isSimple ? 1.65 : isExpert ? 0.95 : 1.32;
        break;
      }
      case 'bee_bombs':
      case 'bee_magic':
      case 'bee_saws': {
        b.burstShots = (b.burstShots || 0) + 1;
        scheduleSyncedAttack(b, 0.94, 0.52, () => {
          if (atk === 'bee_bombs') {
            spawnEB({ kind: 'orb', x: randRange(220, 1060), y: -20, vx: 0, vy: 410 * spdMult, r: 20, parryable: pink, color: pink ? '#ff64d8' : '#f5b82e' });
          } else if (atk === 'bee_magic') {
            const count = b.burstShots % 2 === 0 ? 4 : 3;
            for (let k = 0; k < count; k++) {
              const a = (k / count) * Math.PI * 2 + state.bgTime;
              spawnEB({ kind: 'orb', x: b.x, y: b.y - 105, vx: Math.cos(a) * 440 * spdMult, vy: Math.sin(a) * 440 * spdMult, r: 17, parryable: k === 0, color: k === 0 ? '#ff64d8' : '#ffcf42' });
            }
          } else {
            // Airplane bottom saw arm sweep left/right
            const sx = p.x < 640 ? 220 : 1060;
            spawnEB({ kind: 'orb', x: sx, y: GROUND_Y - 125, vx: (p.x - sx) * 0.9, vy: -320, gravity: 780, bounce: true, r: 22, parryable: pink, color: '#ffad3b' });
          }
        });
        b.attackTimer = isSimple ? 1.55 : isExpert ? 0.92 : 1.25;
        break;
      }
      case 'pirate_crew':
      case 'pirate_laser': {
        b.burstShots = (b.burstShots || 0) + 1;
        scheduleSyncedAttack(b, 0.90, 0.50, () => {
          if (atk === 'pirate_laser') {
            // Boat beams & bubble shots across pier
            for (let k = 0; k < 2; k++) {
              spawnEB({ kind: 'orb', x: b.x - 120, y: GROUND_Y - 58 - k * 90, vx: -600 * spdMult, vy: 0, r: 22, parryable: k === 1 && pink, color: k === 1 && pink ? '#ff64d8' : '#ffe066' });
            }
          } else {
            // Barrel drop OR cannonball + shark/dogfish lane
            const isPinkPea = b.burstShots % 3 === 0;
            spawnEB({ kind: 'orb', x: b.x - 110, y: GROUND_Y - 72 - (b.burstShots % 2) * 85, vx: -620 * spdMult, vy: 0, r: 20, parryable: isPinkPea, color: isPinkPea ? '#ff64d8' : '#d9e3f0' });
            if (b.burstShots % 2 === 0) {
              spawnEB({ kind: 'orb', x: randRange(240, 820), y: -25, vx: 0, vy: 460 * spdMult, r: 22, parryable: false, color: '#8f5e3b' });
            }
          }
        });
        b.attackTimer = isSimple ? 1.50 : isExpert ? 0.88 : 1.20;
        break;
      }
      case 'sally_acrobat':
      case 'sally_bottles':
      case 'sally_meteors':
      case 'sally_roses': {
        b.burstShots = (b.burstShots || 0) + 1;
        scheduleSyncedAttack(b, 0.88, 0.50, () => {
          if (atk === 'sally_bottles' || atk === 'sally_meteors') {
            for (let k = 0; k < (isExpert ? 3 : 2); k++) {
              spawnEB({ kind: 'orb', x: 240 + k * 360 + randRange(-80, 80), y: -25, vx: randRange(-60, 60), vy: 490 * spdMult, r: 19, parryable: k === 0 && pink, color: k === 0 && pink ? '#ff64d8' : '#ffe380' });
            }
          } else if (atk === 'sally_roses') {
            for (let k = -1; k <= 1; k++) {
              spawnEB({ kind: 'orb', x: 300 + (k + 1) * 320, y: 120, vx: 0, vy: 420 * spdMult, r: 18, parryable: k === 0, color: k === 0 ? '#ff64d8' : '#e84a76' });
            }
          } else {
            spawnEB({ kind: 'orb', x: b.x - 75, y: randRange(380, 575), vx: Math.cos(aimAng) * 580 * spdMult, vy: Math.sin(aimAng) * 580 * spdMult, r: 17, parryable: pink, color: '#ff87b8' });
          }
        });
        b.attackTimer = isSimple ? 1.45 : isExpert ? 0.85 : 1.15;
        break;
      }
      case 'mouse_tank':
      case 'mouse_flames':
      case 'mouse_cat_claws': {
        b.burstShots = (b.burstShots || 0) + 1;
        scheduleSyncedAttack(b, 0.94, 0.52, () => {
          if (atk === 'mouse_tank') {
            // Cherry bomb catapult arc + spring dash shot
            const isPinkBolt = b.burstShots % 3 === 0;
            spawnEB({ kind: 'orb', x: b.x - 85, y: 495, vx: -480 * spdMult, vy: -460, gravity: 1300, bounce: true, r: 19, parryable: isPinkBolt, color: isPinkBolt ? '#ff64d8' : '#ff5247' });
          } else if (atk === 'mouse_flames') {
            spawnEB({ kind: 'orb', x: b.x - 95, y: GROUND_Y - 95, vx: -590 * spdMult, vy: 0, r: 22, parryable: false, color: '#ff7f32' });
            spawnEB({ kind: 'orb', x: b.x - 95, y: GROUND_Y - 210, vx: -550 * spdMult, vy: 0, r: 18, parryable: pink, color: pink ? '#ff64d8' : '#ffb84d' });
          } else {
            // Katzenwagen: swipe + ghost mouse blue/pink split balls
            for (let k = -1; k <= 1; k += 2) {
              spawnEB({ kind: 'orb', x: b.x + k * 220, y: 360, vx: k * 210 * spdMult, vy: 430 * spdMult, r: 18, parryable: k === -1 && pink, color: k === -1 && pink ? '#ff64d8' : '#5ed3ff' });
            }
          }
        });
        b.attackTimer = isSimple ? 1.55 : isExpert ? 0.92 : 1.25;
        break;
      }
      case 'train_eyes':
      case 'train_hands':
      case 'train_ghouls':
      case 'train_engine': {
        b.burstShots = (b.burstShots || 0) + 1;
        scheduleSyncedAttack(b, 0.92, 0.50, () => {
          if (atk === 'train_engine') {
            spawnEB({ kind: 'train_tail', x: b.x - 120, y: 395, vx: -360, vy: 0, r: 22, parryable: true, color: '#ff52d4' });
            spawnEB({ kind: 'ring', x: b.x - 110, y: 540, vx: -560 * spdMult, vy: -120, r: 18, parryable: false, color: '#ff8a3d' });
          } else if (atk === 'train_ghouls') {
            spawnEB({ kind: 'orb', x: 240, y: 240, vx: (p.x - 240) * 0.75, vy: 430 * spdMult, r: 18, parryable: false, color: '#a8ffcf' });
            spawnEB({ kind: 'orb', x: 1020, y: 240, vx: (p.x - 1020) * 0.75, vy: 430 * spdMult, r: 18, parryable: pink, color: pink ? '#ff64d8' : '#a8ffcf' });
          } else {
            spawnEB({ kind: 'orb', x: b.x - 105, y: randRange(360, 565), vx: -530 * spdMult, vy: 0, r: 18, parryable: b.burstShots % 3 === 0, color: b.burstShots % 3 === 0 ? '#ff64d8' : '#96f2d7' });
          }
        });
        b.attackTimer = isSimple ? 1.50 : isExpert ? 0.88 : 1.20;
        break;
      }
      case 'king_dice_cards': {
        scheduleSyncedAttack(b, 1.05, 0.52, () => {
          const fromRight = Math.random() < 0.55;
          const count = isExpert ? 5 : 4;
          for (let k = 0; k < count; k++) {
            const isPinkCard = k % 2 === 1;
            spawnEB({
              kind: 'card',
              x: fromRight ? WORLD_W + 40 + k * 96 : -40 - k * 96,
              y: GROUND_Y - 58,
              vx: (fromRight ? -460 : 460) * spdMult,
              vy: 0,
              r: 22,
              parryable: isPinkCard,
              color: isPinkCard ? '#ff64d8' : '#f7f1e1',
            });
          }
        });
        b.attackTimer = isSimple ? 1.85 : isExpert ? 1.15 : 1.55;
        break;
      }
      case 'devil_throne':
      case 'devil_pit_eyes':
      case 'devil_hands':
      case 'devil_tears': {
        b.burstShots = (b.burstShots || 0) + 1;
        scheduleSyncedAttack(b, 0.94, 0.50, () => {
          if (atk === 'devil_throne') {
            for (let k = -1; k <= 1; k++) {
              const a = aimAng + k * 0.24;
              spawnEB({ kind: 'ring', x: b.x - 80, y: 320, vx: Math.cos(a) * 540 * spdMult, vy: Math.sin(a) * 540 * spdMult, r: 18, parryable: k === 0 && pink, color: k === 0 && pink ? '#ff64d8' : '#ff4738' });
            }
            if (b.burstShots % 2 === 0) spawnHomingMinion(randRange(180, 900), 560, 210, 3, '#c43127');
          } else {
            spawnEB({ kind: 'orb', x: randRange(160, 1120), y: -25, vx: 0, vy: 510 * spdMult, r: 20, parryable: b.burstShots % 2 === 0, color: b.burstShots % 2 === 0 ? '#ff64d8' : '#ff6640' });
            spawnEB({ kind: 'orb', x: p.x < 640 ? WORLD_W + 25 : -25, y: 380, vx: (p.x < 640 ? -1 : 1) * 520 * spdMult, vy: 0, r: 19, parryable: false, color: '#ffcf4d' });
          }
        });
        b.attackTimer = isSimple ? 1.45 : isExpert ? 0.85 : 1.15;
        break;
      }
      case 'plane_laugh_stars':
      case 'plane_charge_wave':
      case 'plane_homing_stars':
      case 'plane_ufo_beams':
      case 'plane_swords_gems':
      case 'plane_pillars':
      case 'plane_pyramid_rings':
      case 'plane_eggs_feathers':
      case 'plane_orbit_eggs':
      case 'plane_stretcher_toss':
      case 'plane_robot_parts':
      case 'plane_homing_bombs':
      case 'plane_gem_spiral':
      case 'plane_sea_critters':
      case 'plane_gorgon_gaze':
      case 'plane_skull_bubbles':
      case 'plane_horse_gifts':
      case 'plane_chimes': {
        b.burstShots = (b.burstShots || 0) + 1;
        scheduleSyncedAttack(b, 0.90, 0.50, () => {
          const count = atk === 'plane_gem_spiral' || atk === 'plane_eggs_feathers' ? 5 : 3;
          for (let k = 0; k < count; k++) {
            const spread = (k - (count - 1) / 2) * 0.24;
            const a = aimAng + spread;
            const isParry = k === 1 && pink;
            spawnEB({
              kind: 'ring',
              x: b.x - 95,
              y: b.y + randRange(-50, 50),
              vx: Math.cos(a) * 490 * spdMult,
              vy: Math.sin(a) * 490 * spdMult,
              r: 17,
              parryable: isParry,
              color: isParry ? '#ff64d8' : '#ffe066',
            });
          }
          if (b.burstShots % 3 === 0) spawnHomingMinion(b.x - 90, randRange(150, 570), 215 * spdMult, 3, '#ff7340');
        });
        b.attackTimer = isSimple ? 1.50 : isExpert ? 0.88 : 1.18;
        break;
      }
      default: {
        scheduleSyncedAttack(b, 0.90, 0.50, () => {
          for (let k = -1; k <= 1; k++) {
            const a = aimAng + k * 0.2;
            spawnEB({
              kind: 'orb',
              x: b.x - 80,
              y: randRange(390, 575),
              vx: Math.cos(a) * 530 * spdMult,
              vy: Math.sin(a) * 530 * spdMult,
              r: 18,
              parryable: k === 0 && pink,
              color: k === 0 && pink ? '#ff64d8' : '#ffd166',
            });
          }
        });
        b.attackTimer = isSimple ? 1.50 : isExpert ? 0.88 : 1.18;
        break;
      }
    }
  }

  function updateMausoleum(b, p) {
    const waves = b.mausoleumWaveSchedule || [];
    if (b.mausoleumWaveIdx < waves.length) {
      b.mausoleumWaveTimer -= FIXED_DT;
      if (b.mausoleumWaveTimer <= 0) {
        const wave = waves[b.mausoleumWaveIdx++];
        for (let gi = 0; gi < wave.ghosts.length; gi++) {
          const gs = wave.ghosts[gi];
          const x = gs.side === 'L' ? -35 : gs.side === 'R' ? WORLD_W + 35 : gs.side === 'UL' ? 140 : WORLD_W - 140;
          const y = gs.side === 'UL' || gs.side === 'UR' ? -30 : gs.y;
          const defaultKey = gs.kind === 'big'
            ? 'mausoleum.ghost_a'
            : gs.kind === 'hat'
              ? 'mausoleum.ghost_e'
              : gs.kind === 'sine'
                ? 'mausoleum.ghost_d'
                : (gi % 2 === 0 ? 'mausoleum.ghost_b' : 'mausoleum.ghost_c');
          state.ghosts.push({
            x,
            y,
            speed: gs.speed || 130,
            r: gs.kind === 'big' ? 32 : 24,
            kind: gs.kind || 'regular',
            spriteKey: gs.spriteKey || defaultKey,
            splits: !!gs.splits,
            age: 0,
          });
          b.mausoleumSpawned += 1;
        }
        const nextWave = waves[b.mausoleumWaveIdx];
        b.mausoleumWaveTimer = nextWave ? nextWave.delay : 999;
      }
    }

    const urnX = 640;
    const urnY = GROUND_Y - 165;
    for (let i = state.ghosts.length - 1; i >= 0; i--) {
      const g = state.ghosts[i];
      g.age += FIXED_DT;
      const ang = Math.atan2(urnY - g.y, urnX - g.x);
      g.vx = Math.cos(ang) * g.speed;
      g.vy = Math.sin(ang) * g.speed;
      g.x += g.vx * FIXED_DT;
      g.y += g.vy * FIXED_DT + (g.kind === 'sine' ? Math.sin(g.age * 5) * 85 * FIXED_DT : 0);

      // Official Cuphead rule: any ghost touching the Chalice Urn ends the Mausoleum immediately (unless testInvincible is ON)!
      if (Math.hypot(g.x - urnX, g.y - urnY) < 54) {
        state.ghosts.splice(i, 1);
        if (state.testInvincible) {
          spawnParticles(urnX, urnY, '#7be2ff', 14, 280, 8, 0.35);
          spawnFloatText(urnX, urnY - 40, 'URN SHIELDED!', '#7be2ff');
          continue;
        }
        sfx.hit();
        addShake(12, 0.35);
        spawnParticles(urnX, urnY, '#ff5252', 20, 340, 9, 0.45);
        triggerGameOver(b.currentPhase.quote);
        return;
      }
    }
  }

  function updateDiceBoard(input) {
    const db = state.diceBoard;
    const p = state.player;
    if (!db || !p) return;

    // Spin 1-2-3 die until player jumps/parries it
    if (!db.moving) {
      db.dieSpinTimer += FIXED_DT;
      if (db.dieSpinTimer >= 0.14) {
        db.dieSpinTimer = 0;
        db.dieValue = (db.dieValue % 3) + 1;
      }
      if (input.jumpDown || input.exDown) {
        sfx.diceRoll();
        db.moving = true;
        db.moveRemaining = db.dieValue;
        db.moveStepTimer = 0.28;
        spawnFloatText(640, 260, `ROLLED ${db.dieValue}!`, '#ffe066');
      }
      return;
    }

    db.moveStepTimer -= FIXED_DT;
    if (db.moveStepTimer <= 0) {
      db.moveStepTimer = 0.28;
      db.space = Math.min(11, db.space + 1);
      db.moveRemaining -= 1;
      if (db.moveRemaining <= 0) {
        db.moving = false;
        if (db.heartSpaces.includes(db.space)) {
          p.hp = Math.min(p.maxHp + 1, p.hp + 1);
          db.heartSpaces = db.heartSpaces.filter((s) => s !== db.space);
          sfx.parry();
          spawnFloatText(640, 320, '+1 HP HEART!', '#ff70a8');
        }
        if (db.space === 10) {
          // START OVER trap space!
          db.space = 0;
          sfx.devilLaugh();
          spawnFloatText(640, 300, 'START OVER!', '#ff5247');
          return;
        }
        if (db.space >= 11) {
          // Reached FIN: fight King Dice himself!
          db.inKingDiceFight = true;
          state.screen = 'intro';
          state.introTimer = 1.1;
          return;
        }
        if (db.clearedSpaces.includes(db.space)) {
          spawnFloatText(640, 300, 'SAFE SPACE!', '#78f58a');
          return;
        }
        // Enter mini-boss 1..9 preserving HP & Super
        const miniId = KING_DICE_MINI_LIST[db.space - 1];
        db.clearedSpaces.push(db.space);
        state.returnToDiceBoard = { carryHP: p.hp, carrySuper: p.superMeter };
        initEncounter(miniId, {
          difficultyKey: state.difficultyKey,
          carryHP: p.hp,
          carrySuper: p.superMeter,
          keepBoard: true,
        });
      }
    }
  }

  function updateBattle(input) {
    const b = state.boss;
    const p = state.player;
    if (!b || !p) return;

    state.scoring.time += FIXED_DT;
    b.animTimer += FIXED_DT;
    if (b.hurtFlash > 0) b.hurtFlash = Math.max(0, b.hurtFlash - FIXED_DT);
    if (b.phaseBannerTimer > 0) b.phaseBannerTimer = Math.max(0, b.phaseBannerTimer - FIXED_DT);
    if (b.trainEngineOpenTimer > 0) b.trainEngineOpenTimer = Math.max(0, b.trainEngineOpenTimer - FIXED_DT);

    // Update moving platforms
    for (const pl of state.platforms) {
      if (pl.handcar) {
        pl.x = clamp(p.x, 150, 760);
      } else if (pl.moveAmp) {
        pl.x = pl.baseX + Math.sin(b.animTimer * pl.moveSpeed + pl.phase) * pl.moveAmp;
      }
    }

    if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - FIXED_DT);
    if (state.hud.hpPulseTimer > 0) state.hud.hpPulseTimer = Math.max(0, state.hud.hpPulseTimer - FIXED_DT);

    if (p.isPlane) updatePlanePlayer(p, input);
    else updateGroundPlayer(p, input);

    updateBullets();

    if (b.def.mode === 'mausoleum') {
      updateMausoleum(b, p);
      return;
    }

    if (b.def.mode === 'tutorial' && state.tutorial) {
      const tut = state.tutorial;
      const targetCamX = clamp(p.x - WORLD_W * 0.38, 0, Math.max(0, tut.worldW - WORLD_W));
      tut.camX = lerp(tut.camX, targetCamX, Math.min(1, FIXED_DT * 8));
      if (tut.coinDrop && Math.hypot(p.x - tut.coinDrop.x, (p.y - 45) - tut.coinDrop.y) < 58) {
        tut.coinDrop = null;
        tut.coinCollected = true;
        if (!Array.isArray(state.save.collectedLevelCoins)) state.save.collectedLevelCoins = [];
        if (!Array.isArray(state.save.collectedMapCoins)) state.save.collectedMapCoins = [];
        if (!state.save.collectedLevelCoins.includes('tutorial_coin') && !state.save.collectedMapCoins.includes('tutorial_coin')) {
          state.save.collectedLevelCoins.push('tutorial_coin');
          state.save.collectedMapCoins.push('tutorial_coin');
          state.save.coins = (state.save.coins || 0) + 1;
          writeSave(state.save);
        }
        sfx.coin();
        spawnFloatText(p.x, p.y - 110, '+1 TUTORIAL COIN!', '#ffe066');
      }
      if (!tut.completed && Math.abs(p.x - tut.exitX) < 62 && input.jumpDown) {
        tut.completed = true;
        state.save.visitedKettle = true;
        state.save.currentIsle = 'isle1';
        writeSave(state.save);
        sfx.parry();
        state.screen = 'map';
      }
      return;
    }

    if (b.def.mode === 'run_and_gun' && state.runAndGun) {
      const rng = state.runAndGun;
      const targetCamX = clamp(p.x - WORLD_W * 0.36, 0, Math.max(0, rng.worldW - WORLD_W));
      rng.camX = lerp(rng.camX, targetCamX, Math.min(1, FIXED_DT * 8));
      const phb = getPlayerHitbox(p);

      // Step 5 persistent Gold Coins
      for (const coin of rng.coins) {
        if (coin.collected) continue;
        if (Math.hypot(p.x - coin.x, (p.y - 48) - coin.y) < 56) {
          coin.collected = true;
          rng.coinsCollectedRun += 1;
          if (!Array.isArray(state.save.collectedLevelCoins)) state.save.collectedLevelCoins = [];
          if (!state.save.collectedLevelCoins.includes(coin.id)) {
            state.save.collectedLevelCoins.push(coin.id);
            state.save.coins = (state.save.coins || 0) + 1;
            writeSave(state.save);
          }
          sfx.coin();
          spawnFloatText(coin.x, coin.y - 36, '+1 COIN!', '#ffe066');
        }
      }

      // Step animated Run 'n' Gun enemies + mini-boss
      for (let ei = rng.enemies.length - 1; ei >= 0; ei--) {
        const en = rng.enemies[ei];
        en.age = (en.age || 0) + FIXED_DT;
        if (en.hurtFlash > 0) en.hurtFlash = Math.max(0, en.hurtFlash - FIXED_DT);
        if (Math.abs(en.x - p.x) > 1250) continue;

        if (en.kind === 'flowergrunt' || en.kind === 'blob' || en.kind === 'ladybug' || en.kind === 'ladybug_pink') {
          en.x += en.vx * FIXED_DT;
          if (Math.abs(en.x - en.homeX) > 220) en.vx = -en.vx;
        } else if (en.kind === 'beetle') {
          en.x += en.vx * FIXED_DT;
          en.y = 390 + Math.sin(en.age * 3.4) * 75;
          if (Math.abs(en.x - en.homeX) > 250) en.vx = -en.vx;
        } else if (en.kind === 'spiker_pink') {
          en.y = 390 + Math.sin(en.age * 3.2) * 55;
        } else if (en.kind === 'lobber' || en.kind === 'logstacker') {
          en.shootTimer -= FIXED_DT;
          if (en.shootTimer <= 0 && Math.abs(en.x - p.x) < 760) {
            en.shootTimer = 2.0;
            const dir = p.x < en.x ? -1 : 1;
            spawnEB({
              kind: 'orb',
              x: en.x + dir * 24,
              y: en.y - 24,
              vx: dir * 320,
              vy: -360,
              gravity: 900,
              r: 15,
              parryable: Math.random() < 0.35,
              color: '#ff9642',
            });
          }
        } else if (en.kind === 'acorn_maker' || en.kind === 'dragonfly_boss') {
          en.y = 310 + Math.sin(en.age * 2.4) * 70;
          en.shootTimer -= FIXED_DT;
          if (en.shootTimer <= 0 && Math.abs(en.x - p.x) < 860) {
            en.shootTimer = 1.35;
            const ang = Math.atan2((p.y - 50) - en.y, p.x - en.x);
            spawnEB({
              kind: 'acorn',
              x: en.x - 42,
              y: en.y + 10,
              vx: Math.cos(ang) * 420,
              vy: Math.sin(ang) * 420,
              r: 16,
              parryable: Math.random() < 0.3,
              color: '#ffca57',
            });
          }
        }

        if (circleRectOverlap(en.x, en.y, en.r - 4, phb.x, phb.y, phb.w, phb.h)) {
          damagePlayer(b.currentPhase.quote);
        }
      }

      // Step Run 'n' Gun enemy bullets
      for (let i = state.enemyBullets.length - 1; i >= 0; i--) {
        const eb = state.enemyBullets[i];
        eb.age += FIXED_DT;
        if (eb.gravity) eb.vy += eb.gravity * FIXED_DT;
        eb.x += eb.vx * FIXED_DT;
        eb.y += eb.vy * FIXED_DT;
        if (circleRectOverlap(eb.x, eb.y, eb.r - 4, phb.x, phb.y, phb.w, phb.h)) {
          state.enemyBullets.splice(i, 1);
          damagePlayer(b.currentPhase.quote);
          continue;
        }
        if (eb.x < rng.camX - 180 || eb.x > rng.camX + WORLD_W + 180 || eb.y > GROUND_Y + 90) {
          state.enemyBullets.splice(i, 1);
        }
      }

      // Check Exit Sign -> BRAVO!
      if (!rng.completed && p.x >= rng.exitX - 42) {
        rng.completed = true;
        spawnFloatText(rng.exitX, GROUND_Y - 190, 'BRAVO!', '#ffe066');
        triggerKnockout();
      }
      return;
    }

    runBossAttacks(b, p);

    // Radish minion update
    if (b.radish) {
      const r = b.radish;
      const dir = p.x > r.x ? 1 : -1;
      r.vx = clamp(r.vx + dir * 850 * FIXED_DT, -750, 750);
      r.x = clamp(r.x + r.vx * FIXED_DT, 65, WORLD_W - 65);
      r.y = GROUND_Y - 38 - Math.abs(Math.sin(b.animTimer * 7.5)) * 15;
      const phb = getPlayerHitbox(p);
      if (circleRectOverlap(r.x, r.y, r.r - 4, phb.x, phb.y, phb.w, phb.h)) {
        damagePlayer('"Watch where you step — I roll hard!"');
      }
    }

    // Homing minions
    const phb = getPlayerHitbox(p);
    for (let i = state.homingMinions.length - 1; i >= 0; i--) {
      const m = state.homingMinions[i];
      const tgt = Math.atan2((p.y - (p.isPlane ? 0 : 45)) - m.y, p.x - m.x);
      let diff = tgt - m.angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      m.angle += clamp(diff, -m.rotSpeed * FIXED_DT, m.rotSpeed * FIXED_DT);
      m.x += Math.cos(m.angle) * m.speed * FIXED_DT;
      m.y += Math.sin(m.angle) * m.speed * FIXED_DT;
      if (circleRectOverlap(m.x, m.y, m.r - 4, phb.x, phb.y, phb.w, phb.h)) {
        state.homingMinions.splice(i, 1);
        damagePlayer();
        continue;
      }
      if (!p.isPlane && m.y + m.r * 0.55 >= GROUND_Y) {
        spawnParticles(m.x, GROUND_Y - 10, '#f27c22', 10, 240, 7, 0.3);
        state.homingMinions.splice(i, 1);
        continue;
      }
      if (m.y > WORLD_H + 50 || m.x < -90 || m.x > WORLD_W + 90) {
        state.homingMinions.splice(i, 1);
      }
    }

    // Enemy projectiles
    for (let i = state.enemyBullets.length - 1; i >= 0; i--) {
      const eb = state.enemyBullets[i];
      eb.age += FIXED_DT;
      if (eb.gravity) eb.vy += eb.gravity * FIXED_DT;
      eb.x += eb.vx * FIXED_DT;
      eb.y += eb.vy * FIXED_DT;
      if (eb.bounce && eb.y + eb.r >= GROUND_Y) {
        eb.y = GROUND_Y - eb.r;
        eb.vy = -Math.abs(eb.vy) * 0.85;
      } else if (eb.onGroundHit && eb.y + eb.r >= GROUND_Y) {
        const cb = eb.onGroundHit;
        state.enemyBullets.splice(i, 1);
        cb(eb);
        continue;
      }
      if (circleRectOverlap(eb.x, eb.y, eb.r - 4, phb.x, phb.y, phb.w, phb.h)) {
        state.enemyBullets.splice(i, 1);
        damagePlayer();
        continue;
      }
      if (eb.x < -140 || eb.x > WORLD_W + 140 || eb.y < -120 || eb.y > GROUND_Y + 90) {
        state.enemyBullets.splice(i, 1);
      }
    }
  }

  function updateEffects() {
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.life -= FIXED_DT;
      pt.vy += pt.gravity * FIXED_DT;
      pt.x += pt.vx * FIXED_DT;
      pt.y += pt.vy * FIXED_DT;
      if (pt.life <= 0) state.particles.splice(i, 1);
    }
    for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
      const ft = state.floatingTexts[i];
      ft.life -= FIXED_DT;
      ft.y -= 45 * FIXED_DT;
      if (ft.life <= 0) state.floatingTexts.splice(i, 1);
    }
    const p = state.player;
    if (p) {
      for (let i = 0; i < 5; i++) {
        const tgt = clamp((p.superMeter - i * 10) / 10, 0, 1);
        state.hud.cardFillVisual[i] = lerp(state.hud.cardFillVisual[i], tgt, Math.min(1, FIXED_DT * 10));
      }
      if (state.hud.weaponPopupTimer > 0) {
        state.hud.weaponPopupTimer = Math.max(0, state.hud.weaponPopupTimer - FIXED_DT);
        state.hud.weaponPopupY = lerp(state.hud.weaponPopupY, -10, Math.min(1, FIXED_DT * 15));
      } else {
        state.hud.weaponPopupY = lerp(state.hud.weaponPopupY, -80, Math.min(1, FIXED_DT * 18));
      }
    }
  }

  function finalizeVictory() {
    const b = state.boss;
    const p = state.player;

    // Returning from a King Dice casino mini-boss back to the Roulette Board!
    if (state.returnToDiceBoard && b.def.id.startsWith('kd_')) {
      const carry = state.returnToDiceBoard;
      state.returnToDiceBoard = null;
      initEncounter('kingdice', {
        difficultyKey: state.difficultyKey,
        carryHP: p.hp,
        carrySuper: p.superMeter,
        keepBoard: true,
      });
      return;
    }

    const { grade, scorePct } = calculateGrade({
      time: state.scoring.time,
      goalTime: state.scoring.goalTime,
      finalHP: p.hp,
      numParries: state.scoring.numParries,
      superMeterUsed: state.scoring.superMeterUsed,
      difficultyKey: state.difficultyKey,
    });

    state.winScreen = {
      elapsed: 0,
      grade,
      scorePct,
      timeScore: state.scoring.time,
      hpBonus: Math.min(3, p.hp),
      parries: Math.min(3, state.scoring.numParries),
      superUsed: Math.min(6, state.scoring.superMeterUsed),
      stars: state.difficultyKey === 'SIMPLE' ? 1 : state.difficultyKey === 'REGULAR' ? 2 : 3,
      bgAngle: 0,
      bgFrameAccum: 0,
      bgSpeed: 50,
    };

    if (onBattleFinished) onBattleFinished(b.def, state.difficultyKey, grade);
    state.screen = 'win';
  }

  return {
    initEncounter,
    getBossHurtbox,
    getPlayerHitbox,
    getActiveEquip,
    swapWeapon,
    fireExOrSuper,
    updateDiceBoard,
    updateBattle,
    updateEffects,
    finalizeVictory,
    addShake,
    spawnParticles,
    spawnFloatText,
  };
}

    return { rectOverlap, circleRectOverlap, createCombatHelpers };
  })();

  // ===== MODULE: renderer =====
  __mods['renderer'] = (function() {
/**
 * 1930s Rubber-Hose Canvas 2D Renderer for Cuphead 1:1 Campaign
 * Renders Title, Story Cutscenes, Elder Kettle, 4 Overworld Maps, Shop,
 * Equip & 19-Boss Checklist, Dice Board, Ground/Plane/Mausoleum Battles,
 * HUD, FightText, Death Card, and Sunburst Win Screen using extracted Cuphead assets.
 */

const { WORLD_W, WORLD_H, GROUND_Y, WEAPONS, PLANE_WEAPONS, SUPERS, CHARMS, PLAYER_CONST, clamp, formatTime, getWeaponDef, getCharmDef, getSuperDef, } = __mods['constants'];
const { MAPS, ISLE_ORDER, ISLE_BOSS_IDS, getIsleContractStats } = __mods['mapData'];
const { BOSS_DEFS, KING_DICE_MINI_LIST } = __mods['bossRoster'];
const { INTRO_PAGES, ELDER_KETTLE_LINES, BAD_ENDING_PAGES, OUTRO_PAGES, } = __mods['storyData'];
const { BOSS_FORM_ANIM_MAP, BOSS_MUGSHOT_MAP, BOSS_STAGE_CONFIG, BOSS_TITLECARD_MAP, drawSprite, drawSpriteLayer, getBulletAnimMeta, getEnemyBulletAnimMeta, resolveAnimKey, } = __mods['spriteSystem'];
const MAP_NODE_ICON_MAP = {
  house: 'world_1.world1_icon_tutorial',
  veggies: 'world_1.world1_icon_veggie',
  slime: 'world_1.world1_icon_slime',
  blimp: 'world_1.world1_icon_blimp',
  flower: 'world_1_common.world1_icon_flower',
  frogs: 'world_1.world1_icon_frogs',
  shop_1: 'world_1.world1_icon_shop',
  mausoleum_1: 'world_1.world1_icon_mausoleum',
  forest_follies: 'map_common.world_platforming_icon',
  treetop_trouble: 'map_common.world_platforming_icon',
  npc_apple: 'world_1.w1_npc_apple_traveller_idle',
  npc_canteen: 'world_1.w1_npc_canteen',
  diehouse_1: 'map_common.world1_icon_die_house',

  bridge_back_1: 'world_2.world2_boat1',
  baroness: 'world_2_common.world2_icon_baroness',
  clown: 'world_2.world2_icon_clown',
  shop_2: 'world_2.world2_icon_shop',
  genie: 'world_2.world2_icon_pyramid',
  mausoleum_2: 'world_2.world2_icon_mausoleum',
  dragon: 'world_2.world2_icon_dragon',
  bird: 'world_2.world2_icon_birdhouse',
  npc_juggler: 'world_2.w2_npc_juggler_a',
  npc_barber: 'world_2.w2_npc_barbershop_sing_main',
  diehouse_2: 'map_common.world1_icon_die_house',

  bridge_back_2: 'world_3.world3_mainland_dinghy',
  bee: 'world_3.world3_icon_bee',
  pirate: 'world_3.world3_icon_pirate',
  sally: 'world_3.world3_icon_sally',
  shop_3: 'world_3.world3_icon_shop',
  mouse: 'world_3.world3_icon_mouse',
  robot: 'world_3.world3_icon_robot',
  mermaid: 'world_3.world3_icon_mermaid',
  train: 'world_3.world3_icon_train',
  mausoleum_3: 'world_3.world3_icon_mausoleum',
  npc_radio: 'world_3.w3_npc_radiohead_idle',
  diehouse_3: 'map_common.world1_icon_die_house',

  bridge_back_3: 'world_4.world4_door_locked',
  kingdice: 'world_4.world_map_4_icon_casino',
  devil: 'world_4.world_map_4_icon_devil',
};

const EQUIP_ICON_MAP = {
  peashot: 'equip_icons.equip_icon_weapon_peashot',
  spread: 'equip_icons.equip_icon_weapon_spread',
  homing: 'equip_icons.equip_icon_weapon_homing',
  bouncer: 'equip_icons.equip_icon_weapon_bouncer',
  charge: 'equip_icons.equip_icon_weapon_charge',
  boomerang: 'equip_icons.equip_icon_weapon_boomerang',
  plane_peashot: 'equip_icons.shmup_icon_bullet',
  plane_bomb: 'equip_icons.shmup_icon_bomb',
  super_beam: 'equip_icons.equip_icon_super_beam',
  super_invincible: 'equip_icons.equip_icon_super_invincible',
  super_ghost: 'equip_icons.equip_icon_super_ghost',
  none: 'equip_icons.equip_icon_empty',
  heart: 'equip_icons.equip_icon_charm_hp1',
  twin_heart: 'equip_icons.equip_icon_charm_hp2',
  smoke: 'equip_icons.equip_icon_charm_smoke-dash',
  coffee: 'equip_icons.equip_icon_charm_coffee',
  psugar: 'equip_icons.equip_icon_charm_parry_slapper',
  whetstone: 'equip_icons.equip_icon_charm_parry_attack',
};

const SHOP_ITEM_ICON_MAP = {
  spread: 'shop.weapon_spread',
  homing: 'shop.weapon_homing',
  bouncer: 'shop.weapon_bounce',
  charge: 'shop.weapon_charge',
  boomerang: 'shop.weapon_boomerang',
  heart: 'shop.charm_hp_one',
  twin_heart: 'shop.item_hp2',
  smoke: 'shop.charm_smoke_dash',
  coffee: 'shop.charm_coffee',
  psugar: 'shop.item_sugarcube',
  whetstone: 'shop.item_whetstone',
};

const OUTRO_SPRITE_PAGES = [
  'bookoutro.book_p12_0000',
  'bookoutro.book_p12_turn_0023',
  'bookoutro.book_p12b_turn_0023',
  'bookoutro.book_p13_turn_0023',
  'bookoutro.book_p14_turn_0023',
  'bookoutro.book_p15_turn_0023',
  'bookoutro.book_outro_0001',
];

function createRenderer(ctx, state, actions) {
  let uiHitboxes = [];

  function addHitbox(id, x, y, w, h, onClick) {
    uiHitboxes.push({ id, x, y, w, h, onClick });
  }

  function drawInkCircle(x, y, r, fill, stroke = '#1b1410', lw = 4) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    if (lw > 0) {
      ctx.lineWidth = lw;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  }

  function drawButton(id, x, y, w, h, label, bg, fg = '#1b1410', onClick, active = false, fontSize = 20) {
    addHitbox(id, x, y, w, h, onClick);
    ctx.save();
    ctx.fillStyle = active ? '#ffce54' : bg;
    ctx.strokeStyle = '#1b1410';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = fg;
    ctx.font = `900 ${fontSize}px Impact, "Arial Black", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + w / 2, y + h / 2 + 1);
    ctx.restore();
  }

  function drawBottomRightLegend(leftLabel, leftKey, onLeft, rightLabel, rightKey, onRight) {
    const baseY = WORLD_H - 28;
    let curX = WORLD_W - 32;
    ctx.save();
    ctx.textBaseline = 'middle';
    if (rightLabel && rightKey) {
      const boxW = Math.max(24, rightKey.length * 9 + 12);
      const pillX = curX - boxW;
      ctx.fillStyle = '#e4e4e2';
      ctx.strokeStyle = '#1b1410';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(pillX, baseY - 11, boxW, 22, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1b1410';
      ctx.font = '900 11px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(rightKey, pillX + boxW / 2, baseY + 1);
      ctx.font = '900 15px Impact, sans-serif';
      ctx.textAlign = 'right';
      const tw = ctx.measureText(rightLabel).width;
      ctx.fillStyle = '#fff8ea';
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 3;
      ctx.strokeText(rightLabel, pillX - 7, baseY + 1);
      ctx.fillText(rightLabel, pillX - 7, baseY + 1);
      if (onRight) addHitbox(`leg_${rightLabel}`, pillX - 12 - tw, baseY - 16, tw + boxW + 18, 32, onRight);
      curX = pillX - tw - 26;
    }
    if (leftLabel && leftKey) {
      const r = 11;
      const cx = curX - r;
      ctx.fillStyle = '#e4e4e2';
      ctx.strokeStyle = '#1b1410';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, baseY, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1b1410';
      ctx.font = '900 12px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(leftKey, cx, baseY + 1);
      ctx.font = '900 15px Impact, sans-serif';
      ctx.textAlign = 'right';
      const tw = ctx.measureText(leftLabel).width;
      ctx.fillStyle = '#fff8ea';
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 3;
      ctx.strokeText(leftLabel, cx - r - 7, baseY + 1);
      ctx.fillText(leftLabel, cx - r - 7, baseY + 1);
      if (onLeft) addHitbox(`leg_${leftLabel}`, cx - r - 12 - tw, baseY - 16, tw + r * 2 + 18, 32, onLeft);
    }
    ctx.restore();
  }

  function drawCupheadCharacter(x, y, scale = 1, lookX = 1, _lookY = 0, bob = 0, animKeyOverride = null) {
    const sp = state.sprites;
    if (!sp || !sp.ready) return;
    const animators = sp.animators;
    const preferredKey = animKeyOverride || animators.player.animKey;
    const animKey = resolveAnimKey(sp, preferredKey, 'player.cuphead_idle');
    const frameIdx =
      animKey === animators.player.animKey
        ? animators.player.frameIdx
        : animKey.startsWith('devillevelp1.') || animKey.startsWith('dicekingmain.')
          ? animators.titleRight.frameIdx
          : animators.titleLeft.frameIdx;
    const nativeFacesLeft = animKey.startsWith('devillevelp1.') || animKey.startsWith('dicekingmain.');
    drawSprite(ctx, sp, animKey, frameIdx, x, y + bob, {
      targetHeight: 112 * scale,
      anchor: 'bottom-center',
      flipX: lookX < 0,
      nativeFacesLeft,
    });
  }

  // ==================== BATTLE BACKGROUNDS ====================
  function drawBattleBackground(theme) {
    const sp = state.sprites;
    const isPlane = state.boss && state.boss.def.mode === 'plane';
    const bossId = state.boss?.def?.id || 'veggies';
    const stageKey = state.boss?.def?.mode === 'mausoleum'
      ? 'mausoleum'
      : state.boss?.def?.mode === 'diceboard' || String(bossId).startsWith('kd_')
        ? 'kingdice'
        : bossId;
    const stageCfg = BOSS_STAGE_CONFIG[stageKey] || BOSS_STAGE_CONFIG.veggies;

    // Base atmospheric gradient underneath layered sprites so transparent skies are always richly colored
    const sky = ctx.createLinearGradient(0, 0, 0, isPlane ? WORLD_H : GROUND_Y);
    sky.addColorStop(0, theme.skyTop);
    sky.addColorStop(1, theme.skyBot);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    if (sp && sp.ready) {
      if (stageCfg.type === 'layered') {
        // Soft painted meadow floor backing beneath layers so transparent margins never show flat cuts
        ctx.fillStyle = '#a8a56f';
        ctx.fillRect(0, GROUND_Y - 14, WORLD_W, WORLD_H - GROUND_Y + 14);
        // Draw drifting clouds in upper sky
        if (stageCfg.clouds && sp.animations[stageCfg.clouds]) {
          const drift = (state.bgTime * 14) % WORLD_W;
          drawSpriteLayer(ctx, sp, stageCfg.clouds, 0, -drift, 14, WORLD_W, 180, { alpha: 0.9 });
          drawSpriteLayer(ctx, sp, stageCfg.clouds, 0, WORLD_W - drift, 14, WORLD_W, 180, { alpha: 0.9 });
        }
        // Draw depth stack back-to-front with slight overscan so watercolor paper edges bleed cleanly off-screen
        const carrotBehindFence = stageKey === 'veggies' && state.boss?.currentPhase?.form === 'carrot';
        const bgIndices = carrotBehindFence
          ? stageCfg.indices.filter((idx) => idx >= 5)
          : stageCfg.indices;
        for (const frameIdx of bgIndices) {
          drawSpriteLayer(ctx, sp, stageCfg.key, frameIdx, -44, -22, WORLD_W + 88, WORLD_H + 44);
        }
        if (stageCfg.extraAnim && sp.animations[stageCfg.extraAnim.key]) {
          drawSprite(ctx, sp, stageCfg.extraAnim.key, Math.floor(state.bgTime * 6), stageCfg.extraAnim.x, stageCfg.extraAnim.y, {
            targetHeight: stageCfg.extraAnim.h,
            anchor: 'center',
          });
        }
      } else if (stageCfg.type === 'plane_layers') {
        const isNight = state.boss?.currentPhase?.form === 'moon';
        const pickLayer = (dayKey, nightKey) => (isNight && nightKey && sp.animations[nightKey] ? nightKey : dayKey);
        drawSpriteLayer(ctx, sp, pickLayer(stageCfg.sky, stageCfg.skyNight), 0, 0, 0, WORLD_W, WORLD_H);
        if (isNight && stageCfg.starsNight && sp.animations[stageCfg.starsNight]) {
          drawSpriteLayer(ctx, sp, stageCfg.starsNight, Math.floor(state.bgTime * 4), 0, 0, WORLD_W, 320, { alpha: 0.9 });
        }
        if (isNight && stageCfg.twinkleNight && sp.animations[stageCfg.twinkleNight]) {
          drawSpriteLayer(ctx, sp, stageCfg.twinkleNight, Math.floor(state.bgTime * 7), 0, 0, WORLD_W, 360, { alpha: 0.85 });
        }
        const cloudDrift = (state.bgTime * 35) % WORLD_W;
        const cloudsKey = pickLayer(stageCfg.clouds, stageCfg.cloudsNight);
        drawSpriteLayer(ctx, sp, cloudsKey, 0, -cloudDrift, 45, WORLD_W, 240, { alpha: 0.85 });
        drawSpriteLayer(ctx, sp, cloudsKey, 0, WORLD_W - cloudDrift, 45, WORLD_W, 240, { alpha: 0.85 });
        const farDrift = (state.bgTime * 55) % WORLD_W;
        const farKey = pickLayer(stageCfg.farHills, stageCfg.farHillsNight);
        drawSpriteLayer(ctx, sp, farKey, 0, -farDrift, 290, WORLD_W, 270);
        drawSpriteLayer(ctx, sp, farKey, 0, WORLD_W - farDrift, 290, WORLD_W, 270);
        const nearDrift = (state.bgTime * 95) % WORLD_W;
        const nearKey = pickLayer(stageCfg.nearHills, stageCfg.nearHillsNight);
        drawSpriteLayer(ctx, sp, nearKey, 0, -nearDrift, 390, WORLD_W, 260);
        drawSpriteLayer(ctx, sp, nearKey, 0, WORLD_W - nearDrift, 390, WORLD_W, 260);
        const smallForestKey = pickLayer(stageCfg.smallForest, stageCfg.smallForestNight);
        if (smallForestKey && sp.animations[smallForestKey]) {
          const sfDrift = (state.bgTime * 108) % WORLD_W;
          drawSpriteLayer(ctx, sp, smallForestKey, 0, -sfDrift, 415, WORLD_W, 215);
          drawSpriteLayer(ctx, sp, smallForestKey, 0, WORLD_W - sfDrift, 415, WORLD_W, 215);
        }
        const forestKey = pickLayer(stageCfg.largeForest, stageCfg.largeForestNight);
        if (forestKey && sp.animations[forestKey]) {
          const forestDrift = (state.bgTime * 130) % WORLD_W;
          drawSpriteLayer(ctx, sp, forestKey, 0, -forestDrift, 435, WORLD_W, 210);
          drawSpriteLayer(ctx, sp, forestKey, 0, WORLD_W - forestDrift, 435, WORLD_W, 210);
        }
        drawSpriteLayer(ctx, sp, pickLayer(stageCfg.ground, stageCfg.groundNight), 0, 0, WORLD_H - 130, WORLD_W, 130);
        if (!isNight && state.boss?.phaseTransition?.spec?.morphNight && sp.animations[stageCfg.skyNight]) {
          const nFrac = clamp(state.boss.phaseTransition.elapsed / Math.max(0.01, state.boss.phaseTransition.dur), 0, 1);
          drawSpriteLayer(ctx, sp, stageCfg.skyNight, 0, 0, 0, WORLD_W, WORLD_H, { alpha: nFrac * 0.85 });
        }
      } else if (stageCfg.type === 'slime_forest') {
        // Ruse of an Ooze: authentic sunlit forest clearing (sky opening -> waterfall -> bushes -> main_plane_1 sandy clearing -> lightrays)
        const sGrad = ctx.createLinearGradient(0, 0, 0, 420);
        sGrad.addColorStop(0, '#9bd2cf');
        sGrad.addColorStop(1, '#e1eed0');
        ctx.fillStyle = sGrad;
        ctx.fillRect(0, 0, WORLD_W, WORLD_H);

        const cloudX = (state.bgTime * 14) % WORLD_W;
        if (sp.animations['slime.lg_clouds']) {
          drawSpriteLayer(ctx, sp, 'slime.lg_clouds', 0, -cloudX, 12, WORLD_W, 155, { alpha: 0.88 });
          drawSpriteLayer(ctx, sp, 'slime.lg_clouds', 0, WORLD_W - cloudX, 12, WORLD_W, 155, { alpha: 0.88 });
        }
        if (sp.animations['slime.sm_clouds']) {
          const scx = (state.bgTime * 22) % WORLD_W;
          drawSpriteLayer(ctx, sp, 'slime.sm_clouds', 0, -scx, 65, WORLD_W, 90, { alpha: 0.8 });
          drawSpriteLayer(ctx, sp, 'slime.sm_clouds', 0, WORLD_W - scx, 65, WORLD_W, 90, { alpha: 0.8 });
        }
        if (sp.animations['slime.back_planeb']) drawSpriteLayer(ctx, sp, 'slime.back_planeb', 0, 260, 50, 760, 440);
        if (sp.animations['slime.back_planea']) drawSpriteLayer(ctx, sp, 'slime.back_planea', 0, 280, 65, 720, 420);
        if (sp.animations['slime.main_plane_3']) drawSpriteLayer(ctx, sp, 'slime.main_plane_3', 0, 405, 195, 470, 275);
        if (sp.animations['slime.main_plane_2']) drawSpriteLayer(ctx, sp, 'slime.main_plane_2', 0, 175, 140, 930, 405);
        if (sp.animations['slime.main_plane_1']) drawSpriteLayer(ctx, sp, 'slime.main_plane_1', 0, -24, -18, WORLD_W + 48, WORLD_H + 36);
        if (sp.animations['slime.lightrays_front']) {
          drawSpriteLayer(ctx, sp, 'slime.lightrays_front', 0, 120, -20, 1020, 620, { alpha: 0.42, compositeOp: 'lighter' });
        }
      } else if (stageCfg.type === 'frogs_lounge') {
        // Clip Joint Calamity: authentic Fly Trap Jazz Lounge layers with dining tables & walking waiter!
        ctx.fillStyle = '#1b1413';
        ctx.fillRect(0, 0, WORLD_W, WORLD_H);
        if (sp.animations['frogs.jazzbar_e_booths']) drawSpriteLayer(ctx, sp, 'frogs.jazzbar_e_booths', 0, 0, 145, WORLD_W, 270);
        if (sp.animations['frogs.jazzbar_d_stage']) drawSpriteLayer(ctx, sp, 'frogs.jazzbar_d_stage', 0, 45, 78, WORLD_W - 90, 395);
        if (sp.animations['frogs.jazz_girls']) drawSprite(ctx, sp, 'frogs.jazz_girls', Math.floor(state.bgTime * 12), 655, 296, { targetHeight: 112, anchor: 'center' });
        if (sp.animations['frogs.jazz_crowdb']) drawSprite(ctx, sp, 'frogs.jazz_crowdb', Math.floor(state.bgTime * 12), 640, 390, { targetHeight: 162, anchor: 'center' });
        if (sp.animations['frogs.jazzbar_c_mid']) drawSpriteLayer(ctx, sp, 'frogs.jazzbar_c_mid', 0, -15, -6, WORLD_W + 30, WORLD_H + 12);
        const wtr = state.boss?.custom?.waiter;
        if (wtr && wtr.active && sp.animations['frogs.jazz_waiter']) {
          drawSprite(ctx, sp, 'frogs.jazz_waiter', Math.floor(state.bgTime * 16), wtr.x, 388, {
            targetHeight: 185,
            anchor: 'center',
            flipX: false,
            nativeFacesLeft: true,
          });
        }
        if (sp.animations['frogs.jazz_crowda']) drawSprite(ctx, sp, 'frogs.jazz_crowda', Math.floor(state.bgTime * 12), 610, 446, { scale: 1.05, anchor: 'center' });
      } else if (stageCfg.type === 'rng_forest' || stageCfg.type === 'rng_tree') {
        const isTree = stageCfg.type === 'rng_tree';
        const rng = state.runAndGun;
        const camX = rng?.camX || 0;
        const skyKey = isTree ? 'platforming_isle1.tree_bg_sky' : 'platforming_isle1.forest_bg_sky';
        const farKey = isTree ? 'platforming_isle1.tree_bg_far' : 'platforming_isle1.forest_bg_far';
        const midKey = isTree ? 'platforming_isle1.tree_bg_forest' : 'platforming_isle1.forest_bg_trees';
        const extraKey = isTree ? 'platforming_isle1.tree_bg_evergreen' : 'platforming_isle1.forest_bg_sun';

        if (sp.animations[skyKey]) {
          drawSpriteLayer(ctx, sp, skyKey, 0, 0, 0, WORLD_W, WORLD_H);
        } else {
          ctx.fillStyle = isTree ? '#568c72' : '#8cc7db';
          ctx.fillRect(0, 0, WORLD_W, WORLD_H);
        }
        if (!isTree && sp.animations[extraKey]) {
          drawSprite(ctx, sp, extraKey, 0, 1020 - (camX * 0.03) % 400, 125, { targetHeight: 135, anchor: 'center' });
        }
        if (sp.animations[farKey]) {
          const fx = -(camX * 0.22) % WORLD_W;
          drawSpriteLayer(ctx, sp, farKey, 0, fx, 140, WORLD_W, 470);
          drawSpriteLayer(ctx, sp, farKey, 0, fx + WORLD_W, 140, WORLD_W, 470);
        }
        if (sp.animations[midKey]) {
          const mx = -(camX * 0.45) % WORLD_W;
          drawSpriteLayer(ctx, sp, midKey, 0, mx, 110, WORLD_W, 540);
          drawSpriteLayer(ctx, sp, midKey, 0, mx + WORLD_W, 110, WORLD_W, 540);
        }
        if (isTree && sp.animations[extraKey]) {
          const ex = -(camX * 0.62) % WORLD_W;
          drawSpriteLayer(ctx, sp, extraKey, 0, ex, 240, WORLD_W, 420);
          drawSpriteLayer(ctx, sp, extraKey, 0, ex + WORLD_W, 240, WORLD_W, 420);
        }

        // World-space Run 'n' Gun ground (with pits), coins, enemies, and Exit Sign!
        ctx.save();
        ctx.translate(-Math.round(camX), 0);
        const worldW = rng?.worldW || 6000;
        const pits = rng?.pits || [];
        let segStart = 0;
        const drawFloorSeg = (sx, ex) => {
          if (ex <= sx) return;
          const gGrad = ctx.createLinearGradient(0, GROUND_Y - 8, 0, WORLD_H);
          gGrad.addColorStop(0, isTree ? '#6e4e32' : '#5b8242');
          gGrad.addColorStop(1, isTree ? '#382515' : '#2f4520');
          ctx.fillStyle = gGrad;
          ctx.fillRect(sx, GROUND_Y - 6, ex - sx, WORLD_H - GROUND_Y + 6);
          ctx.fillStyle = isTree ? '#8f6743' : '#7eb356';
          ctx.fillRect(sx, GROUND_Y - 12, ex - sx, 12);
          ctx.strokeStyle = '#1b1410';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(sx, GROUND_Y - 12);
          ctx.lineTo(ex, GROUND_Y - 12);
          ctx.stroke();
        };
        for (const pt of pits) {
          drawFloorSeg(segStart, pt.x);
          segStart = pt.x + pt.w;
        }
        drawFloorSeg(segStart, worldW);

        // Elevated wooden platforms
        for (const pl of state.platforms || []) {
          ctx.fillStyle = '#7a4f2b';
          ctx.strokeStyle = '#1b1410';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.roundRect(pl.x - pl.w / 2, pl.y, pl.w, 24, 8);
          ctx.fill();
          ctx.stroke();
        }

        // 5 Gold Coins (translucent if already collected previously)
        if (rng) {
          for (const coin of rng.coins) {
            const cy = coin.y + Math.sin(state.bgTime * 4 + coin.x * 0.01) * 6;
            ctx.save();
            if (coin.collected) ctx.globalAlpha = 0.28;
            if (sp.animations['level_coin.level_coin']) {
              drawSprite(ctx, sp, 'level_coin.level_coin', Math.floor(state.bgTime * 10), coin.x, cy, { targetHeight: 52, anchor: 'center' });
            } else {
              drawInkCircle(coin.x, cy, 20, '#ffd94a', '#1b1410', 3);
            }
            ctx.restore();
          }

          // Animated Enemies & Mini-Boss
          for (const en of rng.enemies) {
            if (en.x < camX - 180 || en.x > camX + WORLD_W + 180) continue;
            const eKey = en.animKey && sp.animations[en.animKey] ? en.animKey : null;
            const eH = en.isMiniBoss ? 220 : en.kind === 'logstacker' ? 145 : 96;
            if (eKey) {
              drawSprite(ctx, sp, eKey, Math.floor(state.bgTime * 16), en.x, en.y, {
                targetHeight: eH,
                anchor: 'center',
                flipX: (en.vx || -1) > 0,
                nativeFacesLeft: true,
                flash: en.hurtFlash > 0,
              });
            } else {
              drawInkCircle(en.x, en.y, en.r, en.parryable ? '#ff64d8' : '#7be06b', '#1b1410', 3);
            }
          }

          // Official Inkwell Isle I Exit Sign!
          if (sp.animations['platforming_isle1.exit_sign']) {
            drawSprite(ctx, sp, 'platforming_isle1.exit_sign', 0, rng.exitX, GROUND_Y - 6, {
              targetHeight: 165,
              anchor: 'bottom-center',
            });
          } else {
            ctx.fillStyle = '#cf3c2e';
            ctx.fillRect(rng.exitX - 40, GROUND_Y - 120, 80, 44);
          }
        }
        ctx.restore();
      } else if (stageCfg.type === 'tutorial_room') {
        const camX = state.tutorial?.camX || 0;
        ctx.fillStyle = '#e7dfd0';
        ctx.fillRect(0, 0, WORLD_W, WORLD_H);
        if (sp.animations['level_tutorial.room_back_layer']) {
          const tileX = -(camX * 0.4) % WORLD_W;
          drawSpriteLayer(ctx, sp, 'level_tutorial.room_back_layer', 0, tileX, 0, WORLD_W, WORLD_H);
          drawSpriteLayer(ctx, sp, 'level_tutorial.room_back_layer', 0, tileX + WORLD_W, 0, WORLD_W, WORLD_H);
        }
        ctx.save();
        ctx.translate(-Math.round(camX), 0);
        // Studio floor & baseboard line
        ctx.fillStyle = '#b9ae97';
        ctx.fillRect(0, GROUND_Y - 6, 3300, WORLD_H - GROUND_Y + 6);
        ctx.strokeStyle = '#1b1410';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(0, GROUND_Y - 6);
        ctx.lineTo(3300, GROUND_Y - 6);
        ctx.stroke();

        // Vintage wall instruction sketches along the studio room
        const signs = [
          { x: 430, y: 170, title: 'DUCK', sub: 'HOLD DOWN TO CROUCH' },
          { x: 760, y: 170, title: 'JUMP', sub: 'Z / SPACE — TAP SHORT, HOLD HIGH' },
          { x: 1120, y: 170, title: 'DASH', sub: 'SHIFT / C TO DASH ACROSS' },
          { x: 1620, y: 170, title: 'LOCK', sub: 'HOLD Q / ALT TO AIM WITHOUT MOVING' },
          { x: 2040, y: 170, title: 'SHOOT', sub: 'HOLD X / J TO DESTROY TARGET' },
          { x: 2515, y: 150, title: 'PARRY', sub: 'PRESS JUMP ON PINK SPHERES' },
          { x: 2990, y: 170, title: 'EXIT', sub: 'PRESS Z AT THE DOOR WHEN READY' },
        ];
        ctx.textAlign = 'center';
        for (const sg of signs) {
          ctx.fillStyle = '#24211e';
          ctx.font = '900 34px Georgia, Impact, sans-serif';
          ctx.fillText(sg.title, sg.x, sg.y);
          ctx.font = '800 13px "Trebuchet MS", sans-serif';
          ctx.fillText(sg.sub, sg.x, sg.y + 26);
        }

        // Studio props (cylinder ceiling, cube step, cylinder+platform, target pyramid, parry orbs, coin, exit door)
        const tut = state.tutorial;
        if (tut) {
          if (sp.animations['level_tutorial.cylinder']) {
            drawSprite(ctx, sp, 'level_tutorial.cylinder', 0, tut.lowCeiling.x + tut.lowCeiling.w / 2, tut.lowCeiling.y + tut.lowCeiling.h, {
              targetHeight: 240,
              anchor: 'bottom-center',
            });
          } else {
            ctx.fillStyle = '#999284';
            ctx.fillRect(tut.lowCeiling.x, 300, tut.lowCeiling.w, tut.lowCeiling.y + tut.lowCeiling.h - 300);
          }
          if (sp.animations['level_tutorial.cube']) {
            drawSprite(ctx, sp, 'level_tutorial.cube', 0, 760, GROUND_Y, { targetHeight: 115, anchor: 'bottom-center' });
            drawSprite(ctx, sp, 'level_tutorial.cube', 1, 1120, GROUND_Y, { targetHeight: 165, anchor: 'bottom-center' });
          }
          if (sp.animations['level_tutorial.cylinder_and_platform']) {
            drawSprite(ctx, sp, 'level_tutorial.cylinder_and_platform', 0, 1475, GROUND_Y, { targetHeight: 160, anchor: 'bottom-center' });
          }
          const plyKey = tut.targetDestroyed ? 'level_tutorial.plynth_after_pyramid_is_destroyed' : 'level_tutorial.plynth_before_pyramid_is_destroyed';
          if (sp.animations[plyKey]) {
            drawSprite(ctx, sp, plyKey, 0, tut.targetX, GROUND_Y, { targetHeight: 145, anchor: 'bottom-center' });
          }
          if (!tut.targetDestroyed) {
            if (sp.animations['level_tutorial.pyramid_topper']) {
              drawSprite(ctx, sp, 'level_tutorial.pyramid_topper', 0, tut.targetX, GROUND_Y - 125, { targetHeight: 105, anchor: 'bottom-center' });
            }
            if (sp.animations['level_tutorial.target']) {
              drawSprite(ctx, sp, 'level_tutorial.target', Math.floor(state.bgTime * 8), tut.targetX - 55, tut.targetY, { targetHeight: 88, anchor: 'center' });
            }
          }
          if (tut.coinDrop && sp.animations['level_coin.level_coin']) {
            drawSprite(ctx, sp, 'level_coin.level_coin', Math.floor(state.bgTime * 8), tut.coinDrop.x, tut.coinDrop.y, { targetHeight: 50, anchor: 'center' });
          }
          for (const ps of tut.parrySpheres) {
            const sk = ps.lit ? 'level_tutorial.pink_sphere' : 'level_tutorial.pink_sphere';
            if (sp.animations[sk]) {
              drawSprite(ctx, sp, sk, ps.lit ? 1 : 0, ps.x, ps.y, { targetHeight: 62, anchor: 'center' });
            } else {
              drawInkCircle(ps.x, ps.y, ps.r, '#ff66d9', '#1b1410', 3);
            }
            if (ps.lit) {
              drawInkCircle(ps.x, ps.y, 12, '#ffe066', '#1b1410', 2);
            }
          }
          if (sp.animations['level_tutorial.exit_door']) {
            drawSprite(ctx, sp, 'level_tutorial.exit_door', 0, tut.exitX, GROUND_Y, { targetHeight: 195, anchor: 'bottom-center' });
          }
        }
        ctx.restore();
      } else if (stageCfg.type === 'train_bg') {
        const anim = sp.animations['train_bg.train_bg'];
        if (anim && anim.frames?.length) {
          for (let i = anim.frames.length - 1; i >= 0; i--) {
            if (i === 5 || i === 6) continue; // silhouettes with side transparency wrap poorly; use continuous forest layers
            const speed = (anim.frames.length - i) * 32;
            const dx = (state.bgTime * speed) % WORLD_W;
            drawSpriteLayer(ctx, sp, 'train_bg.train_bg', i, -dx, 0, WORLD_W, GROUND_Y);
            drawSpriteLayer(ctx, sp, 'train_bg.train_bg', i, WORLD_W - dx, 0, WORLD_W, GROUND_Y);
          }
        }
        drawSpriteLayer(ctx, sp, stageCfg.trackBack, 0, 0, GROUND_Y - 12, WORLD_W, 50);
        drawSpriteLayer(ctx, sp, stageCfg.trackFront, 0, 0, GROUND_Y + 8, WORLD_W, WORLD_H - GROUND_Y);
        if (sp.animations['train.traincar']) {
          drawSprite(ctx, sp, 'train.traincar', 0, 990, GROUND_Y + 8, {
            targetHeight: 270,
            anchor: 'bottom-center',
          });
        }
      } else if (stageCfg.type === 'bee_hive') {
        const hiveBg = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
        hiveBg.addColorStop(0, '#784814');
        hiveBg.addColorStop(0.5, '#b8761c');
        hiveBg.addColorStop(1, '#5e360c');
        ctx.fillStyle = hiveBg;
        ctx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Hexagonal honeycomb interior grid
        ctx.save();
        const hexR = 64;
        const hexH = Math.sqrt(3) * hexR;
        const stepX = hexR * 1.5;
        for (let col = -1; col <= Math.ceil(WORLD_W / stepX) + 1; col++) {
          for (let row = -1; row <= Math.ceil(GROUND_Y / hexH) + 1; row++) {
            const cx = col * stepX;
            const cy = row * hexH + (col % 2 === 0 ? 0 : hexH / 2);
            ctx.beginPath();
            for (let k = 0; k < 6; k++) {
              const a = (k * Math.PI) / 3;
              const px = cx + Math.cos(a) * (hexR - 4);
              const py = cy + Math.sin(a) * (hexR - 4);
              if (k === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fillStyle = (col + row) % 3 === 0 ? '#9c6018' : (col + row) % 3 === 1 ? '#b87420' : '#854e10';
            ctx.fill();
            ctx.strokeStyle = '#4d2b07';
            ctx.lineWidth = 4;
            ctx.stroke();
          }
        }
        ctx.restore();
        if (sp.animations['bee.hivelight_a']) {
          drawSpriteLayer(ctx, sp, 'bee.hivelight_a', 0, 0, 0, WORLD_W, GROUND_Y, { alpha: 0.35 });
        }
        if (stageCfg.floorKey && sp.animations[stageCfg.floorKey]) {
          drawSpriteLayer(ctx, sp, stageCfg.floorKey, Math.floor(state.bgTime * 7), 0, GROUND_Y - 26, WORLD_W, WORLD_H - GROUND_Y + 26);
        }
      } else if (stageCfg.type === 'mausoleum_hall') {
        const bgGrad = ctx.createLinearGradient(0, 0, 0, WORLD_H);
        bgGrad.addColorStop(0, '#0d0a14');
        bgGrad.addColorStop(0.55, '#191326');
        bgGrad.addColorStop(1, '#120e1a');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, WORLD_W, WORLD_H);

        const moonGlow = ctx.createRadialGradient(WORLD_W / 2, 260, 20, WORLD_W / 2, 260, 340);
        moonGlow.addColorStop(0, 'rgba(130, 148, 210, 0.28)');
        moonGlow.addColorStop(0.6, 'rgba(65, 76, 125, 0.12)');
        moonGlow.addColorStop(1, 'rgba(13, 10, 20, 0)');
        ctx.fillStyle = moonGlow;
        ctx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Seamless vaulted gothic crypt arches across the full width (no boxed overlay)
        drawSpriteLayer(ctx, sp, 'hall.bg_wall', 0, -20, 0, WORLD_W + 40, GROUND_Y + 12, { alpha: 0.94 });
        drawSpriteLayer(ctx, sp, 'hall.bg_darkness', 0, 0, 0, WORLD_W, 130, { alpha: 0.72 });

        // Centered gothic doorway stone arch framing the Stone Altar Table
        ctx.save();
        const archW = 196;
        const archLeft = WORLD_W / 2 - archW / 2;
        const archBottom = GROUND_Y - 12;
        ctx.beginPath();
        ctx.moveTo(archLeft, archBottom);
        ctx.lineTo(archLeft, 290);
        ctx.quadraticCurveTo(archLeft, 175, WORLD_W / 2, 152);
        ctx.quadraticCurveTo(archLeft + archW, 175, archLeft + archW, 290);
        ctx.lineTo(archLeft + archW, archBottom);
        ctx.closePath();
        const archGrad = ctx.createLinearGradient(0, 152, 0, archBottom);
        archGrad.addColorStop(0, '#09070f');
        archGrad.addColorStop(1, '#1a1526');
        ctx.fillStyle = archGrad;
        ctx.fill();
        ctx.strokeStyle = '#3e3a4d';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#14101a';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.restore();

        // Gothic stained-glass window on right wall with Roman numeral (I / II / III)
        const mNum = Math.max(1, Math.min(3, Number(String(state.boss?.def?.id || '').replace(/\D/g, '') || 1)));
        const romanNum = mNum === 1 ? 'I' : mNum === 2 ? 'II' : 'III';
        ctx.save();
        ctx.translate(1098, 245);
        ctx.beginPath();
        ctx.moveTo(-66, 160);
        ctx.lineTo(-66, -40);
        ctx.quadraticCurveTo(-66, -135, 0, -165);
        ctx.quadraticCurveTo(66, -135, 66, -40);
        ctx.lineTo(66, 160);
        ctx.closePath();
        const winGrad = ctx.createLinearGradient(0, -160, 0, 160);
        winGrad.addColorStop(0, mNum === 2 ? '#e89ba8' : mNum === 3 ? '#9cd0f5' : '#bce0c0');
        winGrad.addColorStop(0.55, '#ede7cc');
        winGrad.addColorStop(1, '#9b9684');
        ctx.fillStyle = winGrad;
        ctx.globalAlpha = 0.72;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = '#1d1924';
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, -160);
        ctx.lineTo(0, 160);
        ctx.moveTo(-64, 10);
        ctx.lineTo(64, 10);
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = 'rgba(30, 24, 38, 0.78)';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(romanNum, 0, 126);
        ctx.restore();

        drawSpriteLayer(ctx, sp, 'mausoleum.window_light_rays', Math.floor(state.bgTime * 12), 0, 0, WORLD_W, GROUND_Y + 18, { alpha: 0.45 });

        const floorY = GROUND_Y - 12;
        const floorH = WORLD_H - floorY;
        const stoneGrad = ctx.createLinearGradient(0, floorY, 0, WORLD_H);
        stoneGrad.addColorStop(0, '#3b3648');
        stoneGrad.addColorStop(1, '#221e2b');
        ctx.fillStyle = stoneGrad;
        ctx.fillRect(0, floorY, WORLD_W, floorH);

        ctx.save();
        ctx.strokeStyle = 'rgba(20, 16, 28, 0.45)';
        ctx.lineWidth = 2;
        for (let sx = 80; sx < WORLD_W; sx += 112) {
          ctx.beginPath();
          ctx.moveTo(sx, floorY);
          ctx.lineTo(sx - 24, WORLD_H);
          ctx.stroke();
        }
        ctx.restore();

        ctx.strokeStyle = '#1b1410';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, floorY);
        ctx.lineTo(WORLD_W, floorY);
        ctx.stroke();

        // Tall central standable Stone Altar Table supporting the Chalice Urn
        const altarX = WORLD_W / 2 - 88;
        const altarY = GROUND_Y - 108;
        ctx.save();
        // Stone table legs
        ctx.fillStyle = '#625c6e';
        ctx.strokeStyle = '#1b1410';
        ctx.lineWidth = 3.5;
        ctx.fillRect(altarX + 20, altarY + 20, 28, 80);
        ctx.strokeRect(altarX + 20, altarY + 20, 28, 80);
        ctx.fillRect(altarX + 128, altarY + 20, 28, 80);
        ctx.strokeRect(altarX + 128, altarY + 20, 28, 80);
        // Base step
        ctx.fillStyle = '#504a5c';
        ctx.fillRect(altarX - 18, floorY - 10, 212, 18);
        ctx.strokeRect(altarX - 18, floorY - 10, 212, 18);
        // Altar top slab
        ctx.fillStyle = '#7e788a';
        ctx.fillRect(altarX, altarY, 176, 24);
        ctx.strokeRect(altarX, altarY, 176, 24);
        ctx.restore();
      } else if (stageCfg.type === 'flower_meadow') {
        // Original Cuphead Floral Fury watercolor background layers extracted from atlas_flowerlevel
        ctx.fillStyle = '#d8ece2';
        ctx.fillRect(0, 0, WORLD_W, WORLD_H);

        if (sp.animations['flower_bg.sky']) {
          drawSpriteLayer(ctx, sp, 'flower_bg.sky', 0, -67, 0, 1414, 481);
        }
        if (sp.animations['flower_bg.sun']) {
          drawSpriteLayer(ctx, sp, 'flower_bg.sun', 0, 185, 76, 79, 73);
        }

        const cloudDx = (state.bgTime * 18) % WORLD_W;
        if (sp.animations['flower.bg_clouds_a']) {
          drawSpriteLayer(ctx, sp, 'flower.bg_clouds_a', 0, -cloudDx, 6, WORLD_W, 240, { alpha: 0.92 });
          drawSpriteLayer(ctx, sp, 'flower.bg_clouds_a', 0, WORLD_W - cloudDx, 6, WORLD_W, 240, { alpha: 0.92 });
        }
        if (sp.animations['flower.bg_clouds_b']) {
          const cloudDx2 = (state.bgTime * 10) % WORLD_W;
          drawSpriteLayer(ctx, sp, 'flower.bg_clouds_b', 0, -cloudDx2, 62, WORLD_W, 210, { alpha: 0.85 });
          drawSpriteLayer(ctx, sp, 'flower.bg_clouds_b', 0, WORLD_W - cloudDx2, 62, WORLD_W, 210, { alpha: 0.85 });
        }

        if (sp.animations['flower_bg.sea']) {
          drawSpriteLayer(ctx, sp, 'flower_bg.sea', 0, 86, 330, 1110, 136);
        }
        if (sp.animations['flower_bg.water_twinkle']) {
          drawSpriteLayer(ctx, sp, 'flower_bg.water_twinkle', Math.floor(state.bgTime * 20), 112, 352, 1056, 65, { alpha: 0.88 });
        }
        if (sp.animations['flower_bg.hills']) {
          drawSpriteLayer(ctx, sp, 'flower_bg.hills', 0, -55, 195, 1390, 525);
        }
        if (sp.animations['flower_bg.main']) {
          drawSpriteLayer(ctx, sp, 'flower_bg.main', 0, -84, -58, 1448, 825);
        }
      } else if (stageCfg.bgLayers) {
        if (stageCfg.useDarkHall) {
          ctx.fillStyle = '#18101c';
          ctx.fillRect(0, 0, WORLD_W, WORLD_H);
        }
        for (const layerSpec of stageCfg.bgLayers) {
          const [key, idxStr] = layerSpec.split(':');
          const anim = sp.animations[key];
          if (!anim || !anim.frames?.length) continue;
          const idx = idxStr !== undefined ? Number(idxStr) : Math.floor(state.bgTime * Math.max(6, Math.round((anim.fps || 12) * 0.6))) % anim.frames.length;
          if (key.includes('clouds')) {
            const dx = (state.bgTime * 22) % WORLD_W;
            drawSpriteLayer(ctx, sp, key, idx, -dx, 10, WORLD_W, 250, { alpha: 0.9 });
            drawSpriteLayer(ctx, sp, key, idx, WORLD_W - dx, 10, WORLD_W, 250, { alpha: 0.9 });
          } else if (key.startsWith('pirate.') && key.includes('water')) {
            drawSpriteLayer(ctx, sp, key, idx, 0, 390, WORLD_W, GROUND_Y - 375);
          } else if (key === 'devil_bg.devil_bg_ph_1_chair_big') {
            drawSprite(ctx, sp, key, idx, 995, GROUND_Y + 12, { targetHeight: 495, anchor: 'bottom-center' });
          } else {
            drawSpriteLayer(ctx, sp, key, idx, 0, 0, WORLD_W, GROUND_Y + 42);
          }
        }
        if (stageCfg.spireKey && sp.animations[stageCfg.spireKey]) {
          drawSprite(ctx, sp, stageCfg.spireKey, 0, 560, GROUND_Y + 30, { targetHeight: 580, anchor: 'bottom-center' });
        }
        if (stageCfg.fenceKey && sp.animations[stageCfg.fenceKey]) {
          drawSpriteLayer(ctx, sp, stageCfg.fenceKey, 0, 0, GROUND_Y - 105, WORLD_W, 112);
        }
        if (stageCfg.shipKey && sp.animations[stageCfg.shipKey]) {
          drawSprite(ctx, sp, stageCfg.shipKey, Math.floor(state.bgTime * 6), 1140, GROUND_Y + 16, { targetHeight: 430, anchor: 'bottom-center' });
        }
        if (Array.isArray(stageCfg.crowdLayers)) {
          for (const cl of stageCfg.crowdLayers) {
            if (!sp.animations[cl.key]) continue;
            drawSprite(ctx, sp, cl.key, Math.floor(state.bgTime * 9), cl.x, cl.y, {
              targetHeight: cl.h,
              anchor: 'center',
            });
          }
        }
        if (stageCfg.rainKey && sp.animations[stageCfg.rainKey]) {
          drawSpriteLayer(ctx, sp, stageCfg.rainKey, Math.floor(state.bgTime * 12), 0, 0, WORLD_W, GROUND_Y, { alpha: 0.35 });
        }
      }

      // Ground strip & boss-specific floor
      if (state.boss && state.boss.devilPitOpen) {
        ctx.fillStyle = '#1a0605';
        ctx.fillRect(0, GROUND_Y - 6, WORLD_W, WORLD_H - GROUND_Y + 6);
        drawSpriteLayer(ctx, sp, 'devil_bg.devil_bg_lava_one', Math.floor(state.bgTime * 7), 0, GROUND_Y, WORLD_W, WORLD_H - GROUND_Y + 12);
      } else if (!isPlane && stageCfg.type !== 'layered' && stageCfg.type !== 'train_bg' && stageCfg.type !== 'mausoleum_hall' && stageCfg.type !== 'flower_meadow' && stageCfg.type !== 'bee_hive' && stageCfg.type !== 'slime_forest' && stageCfg.type !== 'frogs_lounge' && stageCfg.type !== 'tutorial_room') {
        if (stageCfg.floorKey && sp.animations[stageCfg.floorKey]) {
          drawSpriteLayer(ctx, sp, stageCfg.floorKey, Math.floor(state.bgTime * 7), 0, GROUND_Y - 12, WORLD_W, WORLD_H - GROUND_Y + 12);
        } else if (stageKey === 'frogs') {
          const fGrad = ctx.createLinearGradient(0, GROUND_Y - 22, 0, WORLD_H);
          fGrad.addColorStop(0, '#5e4633');
          fGrad.addColorStop(0.55, '#433022');
          fGrad.addColorStop(1, '#261a12');
          ctx.fillStyle = fGrad;
          ctx.fillRect(0, GROUND_Y - 22, WORLD_W, WORLD_H - GROUND_Y + 22);
          ctx.save();
          ctx.strokeStyle = 'rgba(20, 12, 6, 0.35)';
          ctx.lineWidth = 2;
          for (let px = 45; px < WORLD_W; px += 95) {
            ctx.beginPath();
            ctx.moveTo(px, GROUND_Y - 20);
            ctx.lineTo(px - 22, WORLD_H);
            ctx.stroke();
          }
          ctx.restore();
          ctx.fillStyle = '#2d1f15';
          ctx.fillRect(0, GROUND_Y - 24, WORLD_W, 8);
          ctx.strokeStyle = '#1b1410';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(0, GROUND_Y - 16);
          ctx.lineTo(WORLD_W, GROUND_Y - 16);
          ctx.stroke();
        } else {
          const floorGrad = ctx.createLinearGradient(0, GROUND_Y - 10, 0, WORLD_H);
          floorGrad.addColorStop(0, theme.floorTop);
          floorGrad.addColorStop(1, theme.floorBot);
          ctx.fillStyle = floorGrad;
          ctx.fillRect(0, GROUND_Y - 8, WORLD_W, WORLD_H - GROUND_Y + 8);
          ctx.strokeStyle = '#1b1410';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(0, GROUND_Y - 8);
          ctx.lineTo(WORLD_W, GROUND_Y - 8);
          ctx.stroke();
        }
      }

      // Platforms (with authentic stage platform sprites when available)
      const platCamX = stageCfg.type === 'tutorial_room' ? (state.tutorial?.camX || 0) : 0;
      ctx.save();
      if (platCamX) ctx.translate(-Math.round(platCamX), 0);
      state.platforms.forEach((pl, idx) => {
        if (pl.altar) return;
        const pKey = stageCfg.platformKey && sp.animations[stageCfg.platformKey] ? stageCfg.platformKey : null;
        if (pKey === 'flower.flowerplatforma') {
          if (stageCfg.platformShadowKey && sp.animations[stageCfg.platformShadowKey]) {
            drawSprite(ctx, sp, stageCfg.platformShadowKey, Math.floor(state.bgTime * 6), pl.x, GROUND_Y - 4, {
              targetHeight: 20,
              anchor: 'center',
              alpha: 0.65,
            });
          }
          if (stageCfg.platformPropKey && sp.animations[stageCfg.platformPropKey]) {
            drawSprite(ctx, sp, stageCfg.platformPropKey, Math.floor(state.bgTime * 16), pl.x, pl.y + 44, {
              targetHeight: 36,
              anchor: 'center',
            });
          }
          const flowerKeys = ['flower.flowerplatforma', 'flower.flowerplatformb', 'flower.flowerplatformc'];
          const fk = sp.animations[flowerKeys[idx % 3]] ? flowerKeys[idx % 3] : pKey;
          drawSprite(ctx, sp, fk, Math.floor(state.bgTime * 7), pl.x, pl.y + 22, {
            targetHeight: 82,
            anchor: 'center',
          });
        } else if (pKey) {
          drawSpriteLayer(ctx, sp, pKey, Math.floor(state.bgTime * 7), pl.x - pl.w / 2, pl.y - 6, pl.w, 34);
        } else {
          ctx.save();
          ctx.fillStyle = pl.handcar ? '#6e52a3' : stageKey === 'bee' ? '#e8ab32' : '#e6cf9c';
          ctx.strokeStyle = '#1b1410';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.roundRect(pl.x - pl.w / 2, pl.y, pl.w, 20, 8);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      });
      ctx.restore();
      return;
    }

    // Defensive fallback if sprites not yet ready
    if (isPlane) {
      ctx.fillStyle = theme.floorTop;
      ctx.fillRect(0, WORLD_H - 42, WORLD_W, 42);
    } else {
      ctx.fillStyle = theme.floorTop;
      ctx.fillRect(0, GROUND_Y - 8, WORLD_W, WORLD_H - GROUND_Y + 8);
    }
  }

  function drawVeggieMidgroundFence() {
    const sp = state.sprites;
    if (!sp || !sp.ready || state.screen === 'gameover') return;
    if (state.boss?.def?.id !== 'veggies' || state.boss?.currentPhase?.form !== 'carrot') return;
    const stageCfg = BOSS_STAGE_CONFIG.veggies;
    for (const frameIdx of [4, 3, 2]) {
      drawSpriteLayer(ctx, sp, stageCfg.key, frameIdx, -44, -22, WORLD_W + 88, WORLD_H + 44);
    }
  }

  function drawBattleForeground() {
    const sp = state.sprites;
    if (!sp || !sp.ready || state.screen === 'gameover') return;
    const bossId = state.boss?.def?.id || 'veggies';
    const stageKey = state.boss?.def?.mode === 'mausoleum'
      ? 'mausoleum'
      : state.boss?.def?.mode === 'diceboard' || String(bossId).startsWith('kd_')
        ? 'kingdice'
        : bossId;
    const stageCfg = BOSS_STAGE_CONFIG[stageKey];
    if (stageCfg?.type === 'layered' && Array.isArray(stageCfg.fgIndices)) {
      for (const frameIdx of stageCfg.fgIndices) {
        drawSpriteLayer(ctx, sp, stageCfg.key, frameIdx, -44, -22, WORLD_W + 88, WORLD_H + 44);
      }
    } else if (stageCfg?.type === 'mausoleum_hall') {
      // Compact foreground wrought-iron fence silhouettes ONLY on left & right sides (center below altar stays clear per video)
      ctx.save();
      ctx.fillStyle = '#0e0b13';
      ctx.fillRect(0, WORLD_H - 12, WORLD_W, 12);
      ctx.fillRect(0, WORLD_H - 34, 235, 5);
      ctx.fillRect(WORLD_W - 235, WORLD_H - 34, 235, 5);
      for (let fx = 28; fx < WORLD_W; fx += 58) {
        if (fx > 225 && fx < WORLD_W - 225) continue;
        ctx.fillRect(fx - 2.5, WORLD_H - 54, 5, 44);
        ctx.beginPath();
        ctx.moveTo(fx, WORLD_H - 68);
        ctx.lineTo(fx - 6, WORLD_H - 52);
        ctx.lineTo(fx + 6, WORLD_H - 52);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    } else if (stageKey === 'frogs') {
      if (sp.animations['frogs.jazzbar_b_tables']) {
        drawSpriteLayer(ctx, sp, 'frogs.jazzbar_b_tables', 0, -10, WORLD_H - 135, WORLD_W + 20, 145);
      }
      if (sp.animations['frogs.jazzbar_a_plants']) {
        drawSprite(ctx, sp, 'frogs.jazzbar_a_plants', 0, WORLD_W * 0.5, WORLD_H + 14, { targetHeight: 165, anchor: 'bottom-center' });
      }
    } else if (stageKey === 'flower') {
      if (sp.animations['flower_bg.fg']) {
        drawSpriteLayer(ctx, sp, 'flower_bg.fg', 0, -40, WORLD_H - 175, WORLD_W + 80, 190);
      }
      if (sp.animations['flower_bg.fg_bush']) {
        drawSprite(ctx, sp, 'flower_bg.fg_bush', 0, WORLD_W + 55, WORLD_H + 35, { targetHeight: 540, anchor: 'bottom-center' });
      }
    } else if (stageKey === 'tutorial') {
      if (sp.animations['level_tutorial.room_front_layer']) {
        drawSpriteLayer(ctx, sp, 'level_tutorial.room_front_layer', 0, 0, 0, WORLD_W, WORLD_H, { alpha: 0.45 });
      }
    }
  }

  // ==================== BOSS ARTWORK ====================
  function drawIsle1BossExtras(sp, b, hurt) {
    const c = b.custom;
    if (!c) return;
    const ph = b.currentPhase;

    // 1. Veggies extras: Onion dirt + wide overhead crying tears & Carrot forehead third eye
    if (b.def.id === 'veggies') {
      if (ph.form === 'onion') {
        if (sp.animations['veggies.veggie_onion_intro_dirt']) {
          drawSprite(ctx, sp, 'veggies.veggie_onion_intro_dirt', 0, b.x, b.y + 10, {
            targetHeight: 82,
            anchor: 'bottom-center',
          });
        }
        if (c.crying && sp.animations['veggies.veggie_onion_tears_loop']) {
          const tearFrame = Math.floor(state.bgTime * 20);
          drawSprite(ctx, sp, 'veggies.veggie_onion_tears_loop', tearFrame, b.x + 32, b.y - 210, {
            scale: 0.80,
            anchor: 'pivot',
            flipX: false,
          });
          drawSprite(ctx, sp, 'veggies.veggie_onion_tears_loop', tearFrame, b.x - 32, b.y - 210, {
            scale: 0.80,
            anchor: 'pivot',
            flipX: true,
          });
        }
      }
      if (ph.form === 'carrot' && (c.carrotEyeActive > 0 || (c.carrotBeamQueue && c.carrotBeamQueue.length > 0)) && sp.animations['veggies.veggie_carrot_shoot_eyes']) {
        drawSprite(ctx, sp, 'veggies.veggie_carrot_shoot_eyes', Math.floor(state.bgTime * 20), b.x, b.y - 382, {
          targetHeight: 88,
          anchor: 'center',
          nativeFacesLeft: false,
        });
      }
    }

    // 2. Slime morph parry '?' marks, airborne shadow & Tombstone dust/impact FX
    if (b.def.id === 'slime') {
      if ((ph.form === 'slime_small' || ph.form === 'slime_big') && b.y < GROUND_Y - 4) {
        const shKey = ph.form === 'slime_big' ? 'slime.lg_slime_shadow' : 'slime.shadow';
        if (sp.animations[shKey]) {
          drawSprite(ctx, sp, shKey, Math.floor(state.bgTime * 8), b.x, GROUND_Y + 4, {
            targetHeight: ph.form === 'slime_big' ? 30 : 18,
            anchor: 'center',
            alpha: 0.72,
          });
        }
      }
      if (c.morphTimer > 0 && Array.isArray(c.questionMarks)) {
        const qf = Math.floor(state.bgTime * 10);
        for (const qm of c.questionMarks) {
          if (qm.parried || !sp.animations[qm.key]) continue;
          const qx = b.x + qm.ox;
          const qy = GROUND_Y + qm.oy + Math.sin(state.bgTime * 7 + qm.ox) * 6;
          drawSprite(ctx, sp, qm.key, qf, qx, qy, {
            targetHeight: 74,
            anchor: 'center',
          });
        }
      }
      if (ph.form === 'tombstone' && c.tombSmashState === 'slide' && sp.animations['slime.tomb_dust']) {
        drawSprite(ctx, sp, 'slime.tomb_dust', Math.floor(state.bgTime * 12), b.x - c.tombDir * 68, GROUND_Y + 4, {
          targetHeight: 78,
          anchor: 'bottom-center',
          flipX: c.tombDir > 0,
        });
      }
      if (c.tombGroundFx > 0 && sp.animations['slime.tomb_groundfx']) {
        drawSprite(ctx, sp, 'slime.tomb_groundfx', Math.floor((0.5 - c.tombGroundFx) * 20), b.x, GROUND_Y + 6, {
          targetHeight: 135,
          anchor: 'bottom-center',
        });
      }
    }

    // 3. Blimp Gemini Rotating Orb (plays orb_intro then orb_attack_loop, disappears after 1 full rotation)
    if (c.geminiOrb) {
      const go = c.geminiOrb;
      const isWarmup = go.age < (go.warmup ?? 0.72);
      const orbKey = isWarmup
        ? resolveAnimKey(sp, 'flyingblimp.orb_intro', 'flyingblimp.orb_attack_loop')
        : resolveAnimKey(sp, 'flyingblimp.orb_attack_loop', 'flyingblimp.sagg_star');
      const orbFrame = isWarmup
        ? Math.min(7, Math.floor((go.age / Math.max(0.01, go.warmup || 0.72)) * 8))
        : Math.floor(state.bgTime * 14);
      drawSprite(ctx, sp, orbKey, orbFrame, go.x, go.y, {
        targetHeight: 122,
        anchor: 'center',
      });
    }

    // 4. Flower Phase 1 telegraph & Phase 2 vines/hands rising from thorny floor
    if (b.def.id === 'flower') {
      if (c.lungeState && c.lungeState.state === 'charge') {
        const ty = c.lungeState.row === 'top' ? 342 : 538;
        ctx.save();
        ctx.fillStyle = `rgba(255, 232, 110, ${0.14 + 0.12 * Math.sin(state.bgTime * 20)})`;
        ctx.fillRect(65, ty - 75, Math.max(120, b.x - 140), 150);
        ctx.restore();
      }
      if (ph.form === 'flower_2') {
        if (c.p2FloorTelegraph > 0) {
          ctx.save();
          ctx.fillStyle = `rgba(92, 185, 72, ${0.25 + 0.25 * Math.sin(state.bgTime * 22)})`;
          ctx.fillRect(0, GROUND_Y - 18, WORLD_W - 220, 26);
          ctx.restore();
        } else if (sp.animations['flower.phase2_ground_vine']) {
          const vf = Math.floor(state.bgTime * 10);
          for (let vx = 180; vx <= 820; vx += 320) {
            drawSprite(ctx, sp, 'flower.phase2_ground_vine', vf, vx, GROUND_Y + 18, {
              targetHeight: 135,
              anchor: 'bottom-center',
            });
          }
        }
        if (Array.isArray(c.vineHands)) {
          for (const vh of c.vineHands) {
            if (vh.state === 'grow') {
              const gf = vh.frameIdx ?? Math.min(17, Math.floor((vh.progress || 0) * 18));
              if (sp.animations['flower.phase_two_back_vinehand']) {
                drawSprite(ctx, sp, 'flower.phase_two_back_vinehand', gf, vh.x, GROUND_Y + 14, {
                  targetHeight: 175,
                  anchor: 'bottom-center',
                });
              }
            } else {
              const vf = vh.frameIdx ?? 18;
              if (sp.animations['flower.phase_two_front_vinehand']) {
                drawSprite(ctx, sp, 'flower.phase_two_front_vinehand', vf, vh.x, GROUND_Y + 14, {
                  targetHeight: 345,
                  anchor: 'bottom-center',
                });
              } else {
                drawInkCircle(vh.x, vh.y - 32, 42, '#57b846', '#1b1410', 3);
              }
            }
          }
        }
      }
    }

    // 5. Frogs Phase 2 Fan Wind & Phase 3 Slot Machine extras (lever + reels + platforms + flames/balls)
    if (b.def.id === 'frogs') {
      if (ph.form === 'frogs_2' && c.rollDone) {
        const fanKey = sp.animations['frogs.tallfrog_fan_wind'] ? 'frogs.tallfrog_fan_wind' : null;
        if (fanKey) {
          for (let i = 0; i < 3; i++) {
            const wx = 860 - (((state.bgTime * 420 + i * 260) % 720));
            drawSprite(ctx, sp, fanKey, Math.floor(state.bgTime * 12) + i, wx, GROUND_Y - 120, {
              targetHeight: 150,
              anchor: 'center',
              alpha: 0.72,
            });
          }
        }
      }
      if (ph.form === 'frogs_slot' && c.slot && c.slot.state !== 'morphing') {
        const sl = c.slot;
        if (sl.state === 'waiting_lever') {
          // Exact measured pink boxing-glove crank center: (-556, -273) from Slotman pivot
          const lx = b.x - 556;
          const ly = b.y - 273;
          ctx.save();
          ctx.strokeStyle = `rgba(255, 89, 204, ${0.55 + 0.35 * Math.sin(state.bgTime * 12)})`;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(lx, ly, 46, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = '#ff7be2';
          ctx.strokeStyle = '#1b1410';
          ctx.lineWidth = 3;
          ctx.font = '900 16px Impact, sans-serif';
          ctx.textAlign = 'center';
          ctx.strokeText('PARRY!', lx, ly - 54);
          ctx.fillText('PARRY!', lx, ly - 54);
          ctx.restore();
        }

        for (const spPlat of c.slotPlatforms || []) {
          const modeKey = spPlat.mode === 'tiger'
            ? 'frogs.tallfrog_slotman_platform_tiger'
            : spPlat.mode === 'snake'
              ? 'frogs.tallfrog_slotman_platform_snake'
              : 'frogs.tallfrog_slotman_platform_bison';
          if (sp.animations[modeKey]) {
            drawSprite(ctx, sp, modeKey, Math.floor(state.bgTime * 20), spPlat.x, spPlat.y + 18, {
              scale: 0.96,
              anchor: 'center',
            });
          } else {
            ctx.save();
            ctx.fillStyle = spPlat.mode === 'tiger' ? '#ef8432' : spPlat.mode === 'snake' ? '#4fb35e' : '#d63e38';
            ctx.strokeStyle = '#1b1410';
            ctx.lineWidth = 3;
            ctx.fillRect(spPlat.x - spPlat.w / 2, spPlat.y, spPlat.w, 34);
            ctx.strokeRect(spPlat.x - spPlat.w / 2, spPlat.y, spPlat.w, 34);
            ctx.restore();
          }
          // Spiky side bumpers visual cue
          ctx.save();
          ctx.fillStyle = '#d4d0c5';
          ctx.strokeStyle = '#1b1410';
          ctx.lineWidth = 2;
          for (const side of [-1, 1]) {
            const sx = spPlat.x + side * (spPlat.w / 2 + 2);
            ctx.beginPath();
            ctx.moveTo(sx, spPlat.y + 4);
            ctx.lineTo(sx + side * 16, spPlat.y + 18);
            ctx.lineTo(sx, spPlat.y + 32);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
          ctx.restore();

          if (spPlat.mode === 'tiger' && Number.isFinite(spPlat.tigerBallY)) {
            if (sp.animations['frogs.tallfrog_slotman_platform_tiger_bullet']) {
              drawSprite(ctx, sp, 'frogs.tallfrog_slotman_platform_tiger_bullet', Math.floor(state.bgTime * 22), spPlat.x, spPlat.tigerBallY, {
                targetHeight: 68,
                anchor: 'center',
              });
            } else {
              drawInkCircle(spPlat.x, spPlat.tigerBallY, 24, '#ff8e2b', '#1b1410', 3.5);
            }
          } else if (spPlat.mode === 'bull') {
            if (spPlat.flameActive) {
              const fy = spPlat.flameDir === 'up' ? 30 : spPlat.y + 28;
              const fh = spPlat.flameDir === 'up' ? Math.max(20, spPlat.y - 30) : Math.max(20, GROUND_Y - spPlat.y);
              if (sp.animations['frogs.tallfrog_slotman_platform_bison_flame_lg']) {
                for (let py = fy + 40; py < fy + fh; py += 76) {
                  drawSprite(ctx, sp, 'frogs.tallfrog_slotman_platform_bison_flame_lg', Math.floor(state.bgTime * 22), spPlat.x, py, {
                    targetHeight: 92,
                    anchor: 'center',
                    scaleY: spPlat.flameDir === 'down' ? -1 : 1,
                  });
                }
              } else {
                ctx.save();
                ctx.fillStyle = 'rgba(255, 92, 34, 0.85)';
                ctx.fillRect(spPlat.x - 20, fy, 40, fh);
                ctx.restore();
              }
            } else if (spPlat.pilotActive && sp.animations['frogs.tallfrog_slotman_platform_bison_flame_sm']) {
              drawSprite(ctx, sp, 'frogs.tallfrog_slotman_platform_bison_flame_sm', Math.floor(state.bgTime * 22), spPlat.x, spPlat.flameDir === 'up' ? spPlat.y - 16 : spPlat.y + 48, {
                targetHeight: 48,
                anchor: 'center',
                scaleY: spPlat.flameDir === 'down' ? -1 : 1,
              });
            } else {
              ctx.save();
              ctx.fillStyle = '#ffdf66';
              const ny = spPlat.flameDir === 'up' ? spPlat.y - 10 : spPlat.y + 42;
              ctx.beginPath();
              ctx.arc(spPlat.x, ny, 7, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          }
        }
      }
    }

    // 6. Custom Actors (Zeppelings, Tornados, Sagittarius Stars, UFOs + Beams, Seed Plants, Fireflies)
    if (Array.isArray(c.actors)) {
      const fBase = Math.floor(state.bgTime * 20);
      for (const act of c.actors) {
        if ((act.kind === 'ufo_red' || act.kind === 'ufo_brown' || act.kind === 'ufo_gold') && (act.beamState === 'warn' || act.beamState === 'fire')) {
          ctx.save();
          if (act.beamState === 'warn') {
            ctx.fillStyle = 'rgba(255, 220, 120, 0.25)';
            ctx.fillRect(act.x - 14, act.y + 16, 28, WORLD_H - act.y);
          } else {
            ctx.fillStyle = act.kind === 'ufo_red' ? 'rgba(255, 88, 120, 0.72)' : 'rgba(255, 210, 96, 0.72)';
            ctx.fillRect(act.x - 24, act.y + 18, 48, WORLD_H - act.y);
            ctx.fillStyle = 'rgba(255, 255, 245, 0.85)';
            ctx.fillRect(act.x - 9, act.y + 18, 18, WORLD_H - act.y);
          }
          ctx.restore();
        }
        if (act.kind === 'vine_sprout') {
          const aKey = act.animKey && sp.animations[act.animKey] ? act.animKey : null;
          const isBurst = aKey === 'flower.vine_groundburst';
          const vFrame = isBurst
            ? Math.min(6, Math.floor((act.age / 0.32) * 7))
            : Math.min(17, Math.floor(((act.age - 0.32) / Math.max(0.01, (act.dur || 1.05) - 0.32)) * 18));
          if (aKey) {
            drawSprite(ctx, sp, aKey, vFrame, act.x, act.y, {
              targetHeight: isBurst ? 78 : 190,
              anchor: 'bottom-center',
              nativeFacesLeft: false,
            });
          }
          continue;
        }
        if (act.kind === 'mini_flower' && act.invulnerable) {
          ctx.save();
          ctx.strokeStyle = 'rgba(180, 235, 255, 0.55)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(act.x, act.y, 34, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        const aKey = act.animKey && sp.animations[act.animKey] ? act.animKey : null;
        if (act.kind === 'tornado' && aKey) {
          drawSprite(ctx, sp, aKey, fBase, act.x, act.y, {
            scale: 0.95,
            anchor: 'center',
            flipX: false,
            nativeFacesLeft: true,
          });
          continue;
        }
        if (act.kind === 'zepp_piece' && aKey) {
          drawSprite(ctx, sp, aKey, fBase, act.x, act.y, {
            scale: 0.95,
            anchor: 'center',
            rotation: act.rot || 0,
          });
          continue;
        }
        const th = act.kind === 'venus'
          ? 66
          : act.kind === 'mini_flower' || act.kind === 'chomper'
            ? 96
            : act.kind?.startsWith('ufo')
              ? 102
              : act.kind === 'firefly'
                ? 92
                : 92;
        if (aKey) {
          drawSprite(ctx, sp, aKey, fBase, act.x, act.y, {
            targetHeight: th,
            anchor: act.kind === 'chomper' ? 'bottom-center' : 'center',
            flipX: (act.vx || -1) > 0,
            nativeFacesLeft: true,
            flash: act.hurtFlash > 0,
          });
        } else {
          drawInkCircle(act.x, act.y, act.r || 22, act.hurtFlash > 0 ? '#fff' : '#8ef08a', '#1b1410', 3);
        }
      }
    }
  }

  function drawBossSprite() {
    const b = state.boss;
    if (!b) return;
    if (b.def.mode === 'tutorial' || b.def.mode === 'run_and_gun') return;
    if (b.def.mode === 'diceboard' && state.diceBoard && !state.diceBoard.inKingDiceFight) return;

    const sp = state.sprites;
    const ph = b.currentPhase;
    const hurt = b.hurtFlash > 0;
    const isPlanted = ph.form === 'potato' || ph.form === 'onion';
    const bob = isPlanted ? 0 : Math.sin(b.animTimer * 2.1) * 3.5;

    if (sp && sp.ready) {
      const animators = sp.animators;
      const drawX = (b.def.mode === 'ground' && b.def.id !== 'frogs') ? clamp(b.x, 120, WORLD_W - 135) : b.x;

      if (b.def.id === 'frogs' && (ph.form === 'frogs_1' || ph.form === 'frogs_2' || (ph.form === 'frogs_slot' && b.custom?.slot?.state === 'morphing')) && b.custom?.ribby && b.custom?.croaks) {
        const cr = b.custom.croaks;
        const rb = b.custom.ribby;
        const inIntro = state.screen === 'intro' && ph.form === 'frogs_1';
        const introProg = inIntro ? clamp(((state.introDuration || 1.65) - (state.introTimer || 0)) / Math.max(0.5, state.introDuration || 1.65), 0, 0.999) : 0;
        const crKey = inIntro ? 'frogs.tallfrog_intro' : resolveAnimKey(sp, cr.anim, 'frogs.tallfrog_idle');
        const rbKey = inIntro ? 'frogs.shortfrog_intro' : resolveAnimKey(sp, rb.anim, 'frogs.shortfrog_idle');
        const crLen = sp.animations[crKey]?.frames?.length || 1;
        const rbLen = sp.animations[rbKey]?.frames?.length || 1;
        const crFrame = inIntro ? Math.min(crLen - 1, Math.floor(introProg * crLen)) : Math.floor(state.bgTime * 22);
        const rbFrame = inIntro
          ? Math.min(rbLen - 1, Math.floor(introProg * rbLen))
          : (rb.frameIdx !== undefined && rb.frameIdx !== null ? rb.frameIdx : Math.floor(state.bgTime * 22));
        if (inIntro && sp.animations['frogs.shortfrog_introfx']) {
          const fxLen = sp.animations['frogs.shortfrog_introfx'].frames.length || 1;
          drawSprite(ctx, sp, 'frogs.shortfrog_introfx', Math.min(fxLen - 1, Math.floor(introProg * fxLen)), rb.x, rb.y - 40, {
            scale: 1.0,
            anchor: 'bottom-center',
          });
        }
        drawSprite(ctx, sp, crKey, crFrame, cr.x, cr.y, {
          scale: 1.0,
          anchor: 'pivot',
          flipX: (cr.dir || -1) < 0,
          nativeFacesLeft: true,
          flash: hurt,
        });
        if (!rb.hidden) {
          drawSprite(ctx, sp, rbKey, rbFrame, rb.x, rb.y, {
            scale: 1.0,
            anchor: 'pivot',
            flipX: (rb.dir || -1) < 0,
            nativeFacesLeft: true,
            flash: hurt,
          });
        }
        drawIsle1BossExtras(sp, b, hurt);
        return;
      }

      ctx.save();
      ctx.translate(drawX, b.y);

      if (b.def.mode === 'mausoleum') {
        ctx.translate(0, -108);
        const urnIdx = Math.max(1, Math.min(3, Number(String(b.def.id).replace(/\D/g, '') || 1)));
        const urnKey = resolveAnimKey(sp, `mausoleum.mg_w${urnIdx}_urn_no_glow`, 'mausoleum.mg_w1_urn_no_glow');
        const lidKey = resolveAnimKey(sp, `mausoleum.mg_w${urnIdx}_urn_lid_no_glow`, 'mausoleum.mg_w1_urn_lid_no_glow');
        drawSprite(ctx, sp, urnKey, 0, 0, 0, {
          targetHeight: 148,
          anchor: 'bottom-center',
        });
        if (sp.animations['mausoleum.chalice_urn_sparkles']) {
          drawSprite(ctx, sp, 'mausoleum.chalice_urn_sparkles', Math.floor(state.bgTime * 10), 0, 0, {
            targetHeight: 195,
            anchor: 'bottom-center',
            alpha: 0.85,
          });
        }
        if (state.screen === 'knockout') {
          const koT = clamp((1.9 - (state.knockoutTimer || 0)) / 1.9, 0, 1);
          drawSprite(ctx, sp, lidKey, 0, koT * 42, -138 - koT * 58, {
            targetHeight: 42,
            anchor: 'center',
            rotation: koT * 0.45,
          });
          const chKey = koT < 0.45 ? 'mausoleum.chalice_appear' : 'mausoleum.legendary_ghost_idle';
          if (sp.animations[chKey]) {
            drawSprite(ctx, sp, chKey, Math.floor(state.bgTime * 12), 0, -125 - koT * 65, {
              targetHeight: 165,
              anchor: 'bottom-center',
            });
          }
        } else {
          if (sp.animations['mausoleum.chalice_help']) {
            drawSprite(ctx, sp, 'mausoleum.chalice_help', Math.floor(state.bgTime * 9), 0, -172 + Math.sin(state.bgTime * 4) * 5, {
              targetHeight: 74,
              anchor: 'center',
            });
          }
          const left = Math.max(0, b.mausoleumTarget - b.mausoleumCleared);
          ctx.fillStyle = '#fff8ea';
          ctx.strokeStyle = '#1b1410';
          ctx.lineWidth = 4;
          ctx.font = '900 18px Impact, sans-serif';
          ctx.textAlign = 'center';
          ctx.strokeText(`GHOSTS LEFT: ${left}`, 0, -56);
          ctx.fillText(`GHOSTS LEFT: ${left}`, 0, -56);
        }
        ctx.restore();
        return;
      }

      const effectiveForm = b.custom?.formOverride || ph.form;
      const isCenterY = b.def.mode === 'plane' || ph.pos[1] < GROUND_Y;
      const anchor = effectiveForm === 'carrot' ? 'bottom-center' : isCenterY ? 'center' : 'bottom-center';
      // Stationary bosses always face LEFT; only flip right if actively moving right or custom.faceDir says so.
      const bossLookX = b.custom?.faceDir || (b.vx > 10 ? 1 : -1);
      const bossKey = animators.boss.animKey;

      if (b.phaseTransition?.spec?.blimpDashSummon) {
        const pt = b.phaseTransition;
        if (pt.spec.starOverlay && sp.animations[pt.spec.starOverlay] && (pt.starAlpha || 0) > 0.01) {
          drawSprite(ctx, sp, pt.spec.starOverlay, Math.floor(state.bgTime * 10), 640 - drawX, 355 - b.y, {
            targetHeight: 420,
            anchor: 'center',
            alpha: clamp(pt.starAlpha || 0, 0, 1),
          });
        }
        const isDash = pt.animKey === 'flyingblimp.blimp_dash';
        drawSprite(ctx, sp, pt.animKey, animators.boss.frameIdx, 0, 0, {
          scale: 0.96,
          anchor: 'pivot',
          flipX: isDash ? false : false,
          nativeFacesLeft: !isDash,
          flash: hurt,
        });
        ctx.restore();
        drawIsle1BossExtras(sp, b, hurt);
        return;
      }

      if (b.phaseTransition?.spec?.starOverlay && sp.animations[b.phaseTransition.spec.starOverlay]) {
        const sProg = clamp(b.phaseTransition.elapsed / Math.max(0.01, b.phaseTransition.dur), 0, 1);
        drawSprite(ctx, sp, b.phaseTransition.spec.starOverlay, Math.floor(state.bgTime * 8), -110, 0, {
          targetHeight: 410,
          anchor: 'center',
          alpha: Math.sin(sProg * Math.PI),
        });
      }

      if (effectiveForm === 'sagittarius' && !b.phaseTransition && sp.animations['flyingblimp.sagg_cloud']) {
        drawSprite(ctx, sp, 'flyingblimp.sagg_cloud', Math.floor(state.bgTime * 10), 0, 62, {
          targetHeight: 165,
          anchor: 'center',
        });
      }

      // Per-form authentic scaling & offset rules for Isle I (1:1 native pixel scale)
      if (effectiveForm === 'slime_small') {
        const isPunch = bossKey === 'slime.punch';
        drawSprite(ctx, sp, bossKey, isPunch ? (b.custom?.punchFrameIdx ?? animators.boss.frameIdx) : animators.boss.frameIdx, 0, bob * 0.5, {
          scale: 0.96,
          ...(isPunch ? { customAnchorX: 596, customAnchorY: 404 } : { anchor: 'bottom-center-geo' }),
          flipX: bossLookX < 0,
          nativeFacesLeft: true,
          flash: hurt,
        });
      } else if (effectiveForm === 'slime_big') {
        const isPunch = bossKey === 'slime.lg_slime_punch';
        drawSprite(ctx, sp, bossKey, isPunch ? (b.custom?.punchFrameIdx ?? animators.boss.frameIdx) : animators.boss.frameIdx, 0, bob * 0.5, {
          scale: 0.96,
          ...(isPunch ? { customAnchorX: 680, customAnchorY: 414 } : { anchor: 'bottom-center-geo' }),
          flipX: bossLookX < 0,
          nativeFacesLeft: true,
          flash: hurt,
        });
      } else if (effectiveForm === 'tombstone') {
        drawSprite(ctx, sp, bossKey, b.custom?.tombFrameIdx ?? animators.boss.frameIdx, 0, 0, {
          scale: 1.08,
          anchor: 'pivot',
          flipX: false,
          flash: hurt,
        });
      } else if (effectiveForm === 'taurus' && bossKey === 'flyingblimp.taurus_attack') {
        drawSprite(ctx, sp, bossKey, b.custom?.taurusFrameIdx ?? animators.boss.frameIdx, 0, bob * 0.5, {
          scale: 1.0,
          anchor: 'pivot',
          flipX: bossLookX < 0,
          nativeFacesLeft: true,
          flash: hurt,
        });
      } else if (bossKey === 'flyingblimp.blimp_morph') {
        drawSprite(ctx, sp, bossKey, animators.boss.frameIdx, 0, 0, {
          scale: 0.96,
          anchor: 'center',
          flipX: true,
          nativeFacesLeft: true,
          flash: hurt,
        });
      } else if (effectiveForm === 'blimp_lady') {
        drawSprite(ctx, sp, bossKey, animators.boss.frameIdx, 0, bob * 0.5, {
          scale: 0.96,
          anchor: 'pivot',
          flipX: true,
          nativeFacesLeft: true,
          flash: hurt,
        });
      } else if (effectiveForm === 'gemini') {
        if (sp.animations['flyingblimp.orb_loop']) {
          drawSprite(ctx, sp, 'flyingblimp.orb_loop', Math.floor(state.bgTime * 16), 0, 0, {
            scale: 0.96,
            anchor: 'center',
          });
        }
        if ((b.custom?.geminiIncantTimer || 0) > 0) {
          const gFrame = Math.floor(state.bgTime * 20);
          drawSprite(ctx, sp, 'flyingblimp.gemini_b_attack', gFrame, 0, 0, {
            scale: 0.96,
            anchor: 'pivot',
            flipX: true,
            nativeFacesLeft: true,
            flash: hurt,
          });
          drawSprite(ctx, sp, 'flyingblimp.gemini_a_attack', gFrame, 0, 0, {
            scale: 0.96,
            anchor: 'pivot',
            flipX: true,
            nativeFacesLeft: true,
            flash: hurt,
          });
        } else {
          const gLen = sp.animations['flyingblimp.gemini_idle']?.frames?.length || 32;
          const twinA = animators.boss.frameIdx % gLen;
          const twinB = (twinA + Math.floor(gLen / 2)) % gLen;
          drawSprite(ctx, sp, 'flyingblimp.gemini_idle', twinB, 0, 0, {
            scale: 0.96,
            anchor: 'pivot',
            flipX: true,
            nativeFacesLeft: true,
            flash: hurt,
          });
          drawSprite(ctx, sp, 'flyingblimp.gemini_idle', twinA, 0, 0, {
            scale: 0.96,
            anchor: 'pivot',
            flipX: true,
            nativeFacesLeft: true,
            flash: hurt,
          });
        }
      } else if (effectiveForm === 'moon') {
        if (state.screen === 'knockout') {
          drawSprite(ctx, sp, 'flyingblimp.blimp_moon_death', animators.boss.frameIdx, 0, 0, {
            scale: 0.95,
            anchor: 'pivot',
            flipX: true,
            nativeFacesLeft: true,
            flash: hurt,
          });
        } else {
          const ms = b.custom?.moonState || 'idle';
          const isPoppedOut = ms === 'anticipation' || ms === 'extended' || ms === 'retract';
          if (isPoppedOut && sp.animations['flyingblimp.back_blimp_moon_attack']) {
            drawSprite(ctx, sp, 'flyingblimp.back_blimp_moon_attack', Math.floor(state.bgTime * 22), 0, 0, {
              scale: 0.95,
              anchor: 'pivot',
              flipX: true,
              nativeFacesLeft: true,
            });
          }
          const moonKey = isPoppedOut ? 'flyingblimp.blimp_moon_attack' : 'flyingblimp.blimp_moon_idle';
          const moonFrame = isPoppedOut ? (b.custom?.moonFrameIdx ?? 12) : animators.boss.frameIdx;
          drawSprite(ctx, sp, moonKey, moonFrame, 0, 0, {
            scale: 0.95,
            anchor: 'pivot',
            flipX: true,
            nativeFacesLeft: true,
            flash: hurt,
          });
        }
      } else if (effectiveForm === 'flower_1' && (bossKey === 'flower.phase_one_laser_top' || bossKey === 'flower.phase_one_laser_bottom')) {
        const lfIdx = b.custom?.lungeFrameIdx ?? animators.boss.frameIdx;
        drawSprite(ctx, sp, bossKey, lfIdx, 0, -24, {
          scale: 0.98,
          anchor: 'pivot',
          flipX: true,
          nativeFacesLeft: true,
          flash: hurt,
        });
      } else if (ph.form === 'frogs_slot' && b.custom?.slot && b.custom.slot.state !== 'morphing') {
        const sl = b.custom.slot;
        // Draw the 3 reel strips BEHIND the transparent oval cutouts on tallfrog_slotman_*!
        // Exact measured transparent oval centers relative to pivot: (-276, -303), (-223, -303), (-165, -301)
        const reelOffsets = [
          { x: -276, y: -303, w: 34, h: 68 },
          { x: -223, y: -303, w: 38, h: 70 },
          { x: -165, y: -301, w: 40, h: 74 },
        ];
        ctx.save();
        for (let r = 0; r < 3; r++) {
          const ro = reelOffsets[r];
          const sym = sl.reels?.[r] || '?';
          ctx.fillStyle = '#f8ecd0';
          ctx.fillRect(ro.x - ro.w / 2, ro.y - ro.h / 2, ro.w, ro.h);
          ctx.fillStyle = sym === 'TIGER' ? '#e87828' : sym === 'SNAKE' ? '#3ba84f' : (sym === 'BISON' || sym === 'BULL') ? '#cf2e2e' : '#1b1410';
          ctx.font = sym === '?' ? '900 32px Impact, sans-serif' : '900 12px Impact, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(sym === '?' ? '?' : sym.slice(0, 5), ro.x, ro.y + 2);
        }
        ctx.restore();

        let slotKey = 'frogs.tallfrog_slotman_idle';
        let slotFrame = animators.boss.frameIdx;
        if (sl.state === 'arm_lowering') {
          slotKey = 'frogs.tallfrog_slotman_arm_move';
          const elapsed = Math.max(0, (sl.dur || 0.46) - sl.timer);
          slotFrame = Math.min(10, Math.floor((elapsed / Math.max(0.01, sl.dur || 0.46)) * 11));
        } else if (sl.state === 'waiting_lever') {
          slotKey = 'frogs.tallfrog_slotman_arm_loop';
          slotFrame = Math.floor(state.bgTime * 22);
        } else if (sl.state === 'spinning') {
          slotKey = 'frogs.tallfrog_slotman_attack_transition';
        } else if (sl.state === 'active') {
          slotKey = 'frogs.tallfrog_slotman_attack';
        }
        drawSprite(ctx, sp, resolveAnimKey(sp, slotKey, 'frogs.tallfrog_slotman_idle'), slotFrame, 0, 0, {
          scale: 1.0,
          anchor: 'pivot',
          flipX: true,
          nativeFacesLeft: true,
          flash: hurt,
        });
      } else {
        const isleTargetMap = {
          potato: 455,
          onion: 470,
          carrot: 580,
          blimp_lady: 330,
          taurus: 410,
          gemini: 410,
          sagittarius: 410,
          moon: 740,
          flower_1: 590,
          flower_2: 600,
          frogs_slot: 625,
          candy_castle: 430,
          baroness_head: 430,
          genie_1: 375,
          genie_giant: 520,
          dragon_1: 420,
          dragon_3: 440,
          pirate_1: 325,
          robot_1: 520,
          devil_1: 440,
          devil_2: 470,
        };
        const targetHeight = isleTargetMap[ph.form] || clamp(b.h * 1.15, 220, 380);
        drawSprite(ctx, sp, bossKey, animators.boss.frameIdx, 0, bob * 0.5, {
          targetHeight,
          anchor,
          flipX: bossLookX < 0,
          nativeFacesLeft: true,
          flash: hurt,
        });
      }

      if (ph.form === 'potato' && sp.animations['veggies.veggie_potato_ground_burst_front_special']) {
        drawSprite(ctx, sp, 'veggies.veggie_potato_ground_burst_front_special', 0, 0, 12, {
          targetHeight: 82,
          anchor: 'bottom-center',
        });
      }

      if (ph.form === 'train_engine' && b.trainEngineOpenTimer <= 0) {
        const estH = clamp(b.h * 1.15, 220, 380);
        const cy = isCenterY ? -estH * 0.55 : -estH - 16;
        ctx.fillStyle = '#ffe066';
        ctx.font = '900 18px Impact, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PARRY PINK TAIL-LIGHT!', 0, cy);
      }

      ctx.restore();

      if (b.radish) {
        const r = b.radish;
        drawSprite(ctx, sp, resolveAnimKey(sp, 'veggies.radish_move', 'veggies.veggie_carrot_idle'), animators.player.frameIdx, r.x, r.y, {
          targetHeight: 88,
          anchor: 'center',
          flipX: (r.vx ?? -1) < 0,
          nativeFacesLeft: true,
          flash: r.hurtFlash > 0,
        });
      }

      drawIsle1BossExtras(sp, b, hurt);
      return;
    }

    ctx.save();
    ctx.translate(b.x, b.y);
    drawInkCircle(0, b.def.mode === 'plane' ? 0 : -b.h * 0.5, b.w * 0.45, hurt ? '#fff8e0' : ph.color, '#1b1410', 4);
    ctx.restore();
  }

  // ==================== PLAYER & PROJECTILES ====================
  function drawBattlePlayer() {
    const p = state.player;
    if (!p) return;
    if (p.invulnTimer > 0 && Math.floor(p.invulnTimer * 18) % 2 === 0) return;

    const tutCamX = state.boss?.def?.mode === 'tutorial'
      ? (state.tutorial?.camX || 0)
      : state.boss?.def?.mode === 'run_and_gun'
        ? (state.runAndGun?.camX || 0)
        : 0;
    ctx.save();
    if (tutCamX) ctx.translate(-Math.round(tutCamX), 0);

    const sp = state.sprites;
    if (sp && sp.ready) {
      const animators = sp.animators;

      if (p.superBeamTimer > 0) {
        const isIntro = p.superBeamTimer > 1.12;
        if (sp.animations['player.super_speed_lines']) {
          drawSpriteLayer(ctx, sp, 'player.super_speed_lines', Math.floor(state.bgTime * 18), 0, 0, WORLD_W, WORLD_H, {
            alpha: 0.32,
            compositeOp: 'lighter',
          });
        }
        if (isIntro && sp.animations['player.cuphead_super_intro_fx']) {
          const introFrame = Math.min(11, Math.floor(((1.40 - p.superBeamTimer) / 0.28) * 12));
          drawSprite(ctx, sp, 'player.cuphead_super_intro_fx', introFrame, p.x, p.y - 62, {
            scale: 0.65,
            anchor: 'center',
            flipX: p.superBeamDir < 0,
            nativeFacesLeft: false,
            compositeOp: 'lighter',
          });
        } else {
          const bx = p.superBeamDir > 0 ? p.x + 28 : 0;
          const bw = p.superBeamDir > 0 ? WORLD_W - bx : p.x - 28;
          const by = p.y - 72;
          ctx.save();
          const grad = ctx.createLinearGradient(0, by - 46, 0, by + 46);
          grad.addColorStop(0, 'rgba(90, 232, 255, 0.28)');
          grad.addColorStop(0.28, 'rgba(180, 248, 255, 0.85)');
          grad.addColorStop(0.5, '#ffffff');
          grad.addColorStop(0.72, 'rgba(180, 248, 255, 0.85)');
          grad.addColorStop(1, 'rgba(90, 232, 255, 0.28)');
          ctx.fillStyle = grad;
          ctx.fillRect(bx, by - 46, bw, 92);
          ctx.restore();
          const fxKey = resolveAnimKey(sp, 'player.cuphead_super_beam_fx_a', 'player.weapon_peashot_ex_loop');
          const segCount = Math.max(1, Math.ceil(bw / 180));
          for (let i = 0; i < segCount; i++) {
            const sx = bx + (i + 0.5) * (bw / segCount);
            drawSprite(ctx, sp, fxKey, Math.floor(state.bgTime * 20) + i, sx, by, {
              targetHeight: 165,
              anchor: 'center',
              flipX: p.superBeamDir < 0,
              nativeFacesLeft: false,
              compositeOp: 'lighter',
            });
          }
        }
        const poseKey = resolveAnimKey(sp, 'player.ch_powerup_super', 'player.cuphead_idle');
        drawSprite(ctx, sp, poseKey, Math.floor(state.bgTime * 16), p.x, p.y, {
          scale: 0.72,
          anchor: 'bottom-center',
          flipX: p.superBeamDir < 0,
          nativeFacesLeft: false,
        });
        ctx.restore();
        return;
      }

      if (p.superInvincTimer > 0) {
        if (p.superInvincTimer > 4.35 && sp.animations['player.superiii_fx']) {
          const iFrame = Math.min(14, Math.floor(((4.85 - p.superInvincTimer) / 0.50) * 15));
          drawSprite(ctx, sp, 'player.superiii_fx', iFrame, p.x, p.y - 60, {
            targetHeight: 420,
            anchor: 'center',
            compositeOp: 'lighter',
          });
        }
        ctx.save();
        ctx.strokeStyle = `rgba(255, 224, 92, ${0.55 + 0.35 * Math.sin(state.bgTime * 22)})`;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(p.x, p.y - 62, 62, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (p.superGhost) {
        const sg = p.superGhost;
        const isIntro = sg.life > 3.35;
        const ghostKey = isIntro
          ? resolveAnimKey(sp, 'player.ch_superii_ghost_intro', 'player.cuphead_ghost')
          : resolveAnimKey(sp, 'player.ch_superii_ghost_lariat', 'player.cuphead_ghost');
        drawSprite(ctx, sp, ghostKey, Math.floor(state.bgTime * 18), sg.x, sg.y, {
          targetHeight: 220,
          anchor: 'center',
          alpha: 0.92,
          flipX: (sg.vx ?? 1) < 0,
          nativeFacesLeft: false,
        });
      }

      if (p.isPlane) {
        ctx.save();
        ctx.translate(p.x, p.y);
        const targetH = p.shrunk ? 48 : 96;
        if (p.planeSuperExplodeTimer > 0) {
          const eKey = resolveAnimKey(sp, 'playerplane.shmup_super_explode', 'explosion_boss_death.boss_explosion');
          const eFrame = Math.min(26, Math.floor(((0.75 - p.planeSuperExplodeTimer) / 0.75) * 27));
          drawSprite(ctx, sp, eKey, eFrame, 0, 0, {
            targetHeight: 340,
            anchor: 'center',
            compositeOp: 'lighter',
          });
          if (sp.animations['playerplane.shmup_super_boom']) {
            drawSprite(ctx, sp, 'playerplane.shmup_super_boom', Math.min(10, Math.floor(eFrame / 2)), 0, 0, {
              targetHeight: 300,
              anchor: 'center',
            });
          }
        } else if (p.planeSuperBombTimer > 0) {
          const isBombIntro = p.planeSuperBombTimer > 2.15;
          const bKey = isBombIntro
            ? resolveAnimKey(sp, 'playerplane.ch_shmup_super_intro', 'playerplane.cuphead_plane_idle_straight')
            : p.vy < -35
              ? resolveAnimKey(sp, 'playerplane.ch_shmup_super_idle_up', 'playerplane.cuphead_plane_idle_up')
              : p.vy > 35
                ? resolveAnimKey(sp, 'playerplane.ch_shmup_super_idle_down', 'playerplane.cuphead_plane_idle_down')
                : resolveAnimKey(sp, 'playerplane.ch_shmup_super_idle_straight', 'playerplane.cuphead_plane_idle_straight');
          drawSprite(ctx, sp, bKey, Math.floor(state.bgTime * 16), 0, 0, {
            targetHeight: isBombIntro ? 135 : 112,
            anchor: 'center',
            flipX: p.lookX < 0,
            nativeFacesLeft: false,
          });
        } else {
          drawSprite(ctx, sp, animators.player.animKey, animators.player.frameIdx, 0, 0, {
            targetHeight: targetH,
            anchor: 'center',
            flipX: p.lookX < 0,
            nativeFacesLeft: false,
          });
        }
        ctx.restore();
        ctx.restore();
        return;
      }

      if (p.dashState === 'dashing' && state.save.equipped.charm === 'smoke') {
        drawSprite(ctx, sp, resolveAnimKey(sp, 'playerfx.dashbomb_smoke_a', 'jumpdust.cuphead_jump_dust_a'), animators.parryFx.frameIdx, p.x, p.y - 36, {
          targetHeight: 96,
          anchor: 'center',
          alpha: 0.88,
        });
        ctx.restore();
        return;
      }

      if (p.parryState === 'parrying') {
        drawSprite(ctx, sp, 'playerfx.cuphead_parryeffecta', animators.parryFx.frameIdx, p.x, p.y - 54, {
          targetHeight: 118,
          anchor: 'center',
          alpha: 0.9,
        });
      }

      if (p.exTimer > 0 && p.exPending && sp.animations['player.ex_charge_up']) {
        const cProg = clamp(1 - (p.exFireDelay || 0) / 0.20, 0, 0.999);
        const cLen = sp.animations['player.ex_charge_up'].frames.length || 1;
        drawSprite(ctx, sp, 'player.ex_charge_up', Math.min(cLen - 1, Math.floor(cProg * cLen)), p.x, p.y - 68, {
          targetHeight: 150,
          anchor: 'center',
          compositeOp: 'lighter',
        });
      }

      const ui = state.ui;
      const sx = ui ? ui.squashX : 1;
      const sy = ui ? ui.squashY : 1;
      const PLAYER_SCALE = 0.98;
      const dashStretchX = p.dashState === 'dashing' ? 1.10 : 1;
      const superGlow = p.superInvincTimer > 0;
      drawSprite(ctx, sp, animators.player.animKey, animators.player.frameIdx, p.x, p.y, {
        scaleX: PLAYER_SCALE * sx * dashStretchX,
        scaleY: PLAYER_SCALE * sy,
        anchor: 'bottom-center',
        flipX: p.lookX < 0,
        nativeFacesLeft: false,
        flash: superGlow,
      });
      ctx.restore();
      return;
    }

    drawInkCircle(p.x, p.y - 45, 28, '#de362c', '#1b1410', 3);
    ctx.restore();
  }

  function drawPresentationTrails() {
    const trails = state.ui?.trails;
    if (!trails || trails.length === 0) return;
    const sp = state.sprites;
    const tutCamX = state.boss?.def?.mode === 'tutorial'
      ? (state.tutorial?.camX || 0)
      : state.boss?.def?.mode === 'run_and_gun'
        ? (state.runAndGun?.camX || 0)
        : 0;
    ctx.save();
    if (tutCamX) ctx.translate(-Math.round(tutCamX), 0);
    for (const tr of trails) {
      const t = clamp(1 - tr.life / tr.maxLife, 0, 1);
      const alpha = 1 - t * t;
      ctx.save();
      ctx.globalAlpha = alpha;
      if (tr.kind === 'runDust') {
        const rad = 11 + t * 8;
        const ox = tr.x - tr.dir * (6 + t * 18);
        const oy = tr.y - t * 6;
        ctx.fillStyle = '#f2efe6';
        ctx.strokeStyle = '#202422';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(ox, oy, rad * 0.72, 0, Math.PI * 2);
        ctx.arc(ox - rad * 0.55, oy + 2, rad * 0.48, 0, Math.PI * 2);
        ctx.arc(ox + rad * 0.45, oy - 3, rad * 0.52, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (tr.kind === 'landDust') {
        const spread = 18 + t * 28;
        ctx.fillStyle = '#f2efe6';
        ctx.strokeStyle = '#202422';
        ctx.lineWidth = 1.8;
        for (const side of [-1, 1]) {
          for (let k = 0; k < 3; k++) {
            const px = tr.x + side * (spread * (0.45 + k * 0.32));
            const py = tr.y - 4 - Math.sin((1 - k / 3) * 1.4) * (10 + t * 8);
            const r = (5 - k * 0.9) * (1 - t * 0.4);
            ctx.beginPath();
            ctx.arc(px, py, Math.max(1.5, r), 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        }
      } else if (tr.kind === 'dashRing') {
        ctx.strokeStyle = '#202422';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(tr.x, tr.y, 16 + t * 6, 36 + t * 8, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#efeee8';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([7, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
      } else if (tr.kind === 'airDashPuff') {
        ctx.fillStyle = '#f8f6f0';
        ctx.strokeStyle = '#202422';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(tr.x, tr.y, 18 + t * 6, 0, Math.PI * 2);
        ctx.arc(tr.x - 10, tr.y - 12, 11, 0, Math.PI * 2);
        ctx.arc(tr.x + 8, tr.y + 12, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#202422';
        ctx.lineWidth = 2;
        for (let l = -1; l <= 1; l++) {
          ctx.beginPath();
          ctx.moveTo(tr.x + tr.dir * 12, tr.y + l * 10);
          ctx.lineTo(tr.x + tr.dir * 42, tr.y + l * 10);
          ctx.stroke();
        }
      } else if (tr.kind === 'muzzleFlash') {
        const drawn = sp && sp.ready && sp.animations['player.weapon_peashot_spark'] && drawSprite(
          ctx,
          sp,
          'player.weapon_peashot_spark',
          Math.floor(t * 4),
          tr.x,
          tr.y,
          { targetHeight: 42, anchor: 'center', rotation: tr.ang }
        );
        if (!drawn) {
          drawInkCircle(tr.x, tr.y, 15 * (1 - t), '#8ff0ff', '#fff', 2);
        }
      } else if (tr.kind === 'parrySpark') {
        const rr = 24 + t * 52;
        ctx.fillStyle = '#ff66d9';
        for (let s = 0; s < 10; s++) {
          const a = (s / 10) * Math.PI * 2 + t * 1.2;
          ctx.beginPath();
          ctx.arc(tr.x + Math.cos(a) * rr, tr.y + Math.sin(a) * rr, 3.2 * (1 - t * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (tr.kind === 'potatoSpitFx' && sp && sp.ready && sp.animations['veggies.veggie_potato_shoot_fx']) {
        drawSprite(ctx, sp, 'veggies.veggie_potato_shoot_fx', Math.min(13, Math.floor(t * 14)), tr.x, tr.y, {
          targetHeight: 118,
          anchor: 'center',
          nativeFacesLeft: true,
        });
      } else if (tr.kind === 'exDust' && sp && sp.ready && sp.animations['player.weapon_ex_dust_a']) {
        const dLen = sp.animations['player.weapon_ex_dust_a'].frames.length || 1;
        drawSprite(ctx, sp, 'player.weapon_ex_dust_a', Math.min(dLen - 1, Math.floor(t * dLen)), tr.x, tr.y, {
          targetHeight: 120,
          anchor: 'center',
          rotation: Math.atan2(tr.dirY || 0, tr.dirX || 1),
        });
      } else if (tr.kind === 'superGhostExplode' && sp && sp.ready && sp.animations['player.superii_ghost_explode']) {
        drawSprite(ctx, sp, 'player.superii_ghost_explode', Math.min(25, Math.floor(t * 26)), tr.x, tr.y, {
          targetHeight: 320,
          anchor: 'center',
          compositeOp: 'lighter',
        });
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function drawProjectilesAndEffects() {
    const sp = state.sprites;
    const tutCamX = state.boss?.def?.mode === 'tutorial'
      ? (state.tutorial?.camX || 0)
      : state.boss?.def?.mode === 'run_and_gun'
        ? (state.runAndGun?.camX || 0)
        : 0;
    ctx.save();
    if (tutCamX) ctx.translate(-Math.round(tutCamX), 0);
    if (sp && sp.ready) {
      for (const b of state.bullets) {
        const meta = getBulletAnimMeta(b, sp);
        const ang = meta.isDirectional ? Math.atan2(b.vy || 0, b.vx || 1) : 0;
        drawSprite(ctx, sp, meta.animKey, b.animFrame || 0, b.x, b.y, {
          targetHeight: meta.targetHeight,
          anchor: 'center',
          rotation: ang,
          flipX: false,
        });
      }
      for (const m of state.homingMinions) {
        const isCarrotBomb = state.boss?.currentPhase?.form === 'carrot';
        const minionKey = isCarrotBomb
          ? resolveAnimKey(sp, 'veggies.veggie_carrot_bomb_small', 'player.weapon_homing')
          : resolveAnimKey(sp, 'player.weapon_homing', 'player.weapon_peashot_main');
        drawSprite(ctx, sp, minionKey, m.animFrame || 0, m.x, m.y, {
          targetHeight: isCarrotBomb ? 68 : 62,
          anchor: 'center',
          rotation: isCarrotBomb ? (m.angle || 0) - Math.PI / 2 : 0,
          flipX: isCarrotBomb ? false : (m.vx ?? 1) < 0,
          nativeFacesLeft: false,
        });
      }
      for (const g of state.ghosts) {
        const gKey = g.spriteKey || (g.kind === 'big'
          ? 'mausoleum.ghost_a'
          : g.kind === 'hat'
            ? 'mausoleum.ghost_e'
            : g.kind === 'sine'
              ? 'mausoleum.ghost_d'
              : 'mausoleum.ghost_b');
        const ghostKey = resolveAnimKey(sp, gKey, 'player.cuphead_ghost');
        ctx.save();
        ctx.fillStyle = 'rgba(255, 102, 217, 0.22)';
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.kind === 'big' ? 42 : 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        drawSprite(ctx, sp, ghostKey, g.animFrame || 0, g.x, g.y, {
          targetHeight: g.kind === 'big' ? 142 : g.kind === 'sine' ? 102 : 98,
          anchor: 'center',
          flipX: g.x > WORLD_W / 2,
          nativeFacesLeft: true,
        });
      }
      for (const eb of state.enemyBullets) {
        const meta = getEnemyBulletAnimMeta(eb, sp);
        const isFist = eb.kind === 'frog_fist' || eb.kind === 'fist';
        const ebH = eb.kind === 'card'
          ? 84
          : eb.kind === 'dirt' || eb.kind === 'worm'
            ? 110
            : clamp((eb.r || 15) * 3.1, 44, 118);
        const ang = meta.isDirectional ? Math.atan2(eb.vy || 0, eb.vx || 1) : 0;
        if (eb.kind === 'ha' && eb.parryable) {
          ctx.save();
          ctx.fillStyle = 'rgba(255, 89, 204, 0.38)';
          ctx.strokeStyle = '#ff66d9';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(eb.x, eb.y, 28, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
        const noMirror = eb.kind === 'ha';
        drawSprite(ctx, sp, meta.animKey, eb.animFrame || 0, eb.x, eb.y, {
          ...(isFist ? { scale: 1.0 } : { targetHeight: ebH }),
          anchor: 'center',
          rotation: ang,
          flipX: noMirror ? false : (!meta.isDirectional && (eb.vx || 0) < 0),
          nativeFacesLeft: false,
        });
      }
      for (const pt of state.particles) {
        const lifeAlpha = clamp(pt.life / Math.max(0.01, pt.maxLife), 0, 1);
        drawSprite(ctx, sp, 'explosion_small.xs_explosion_light', pt.animFrame || 0, pt.x, pt.y, {
          targetHeight: clamp((pt.r || 6) * 3.8, 22, 62),
          anchor: 'center',
          alpha: lifeAlpha,
        });
      }
    } else {
      for (const b of state.bullets) drawInkCircle(b.x, b.y, b.r, b.color, '#1b1410', 2.5);
      for (const eb of state.enemyBullets) drawInkCircle(eb.x, eb.y, eb.r, eb.color, '#1b1410', 3.5);
    }

    ctx.font = '900 22px "Trebuchet MS", Impact, sans-serif';
    ctx.textAlign = 'center';
    for (const ft of state.floatingTexts) {
      ctx.globalAlpha = clamp(ft.life / ft.maxLife, 0, 1);
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#1b1410';
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  function drawBattleHUD(hudPadLeftWorld) {
    const p = state.player;
    if (!p) return;

    const sp = state.sprites;
    const baseX = Math.max(24, hudPadLeftWorld);
    const baseY = WORLD_H - 27.5;
    const primaryDef = getWeaponDef(state.save.equipped.primary);
    const secondaryDef = getWeaponDef(state.save.equipped.secondary);
    const activeWeaponId = p.isPlane
      ? PLANE_WEAPONS[p.planeWeaponSlot].id
      : (primaryDef.id === secondaryDef.id || p.weaponSlot === 0 ? primaryDef.id : secondaryDef.id);
    const activeName = p.isPlane
      ? PLANE_WEAPONS[p.planeWeaponSlot].name
      : (activeWeaponId === primaryDef.id ? primaryDef.name : secondaryDef.name);

    // Weapon swap popup above the HP.3 badge
    if (state.hud.weaponPopupY > -74) {
      const popAlpha = clamp((state.hud.weaponPopupY + 74) / 60, 0, 1);
      ctx.save();
      ctx.globalAlpha = popAlpha;
      const wy = baseY - 42 + state.hud.weaponPopupY * 0.35;
      ctx.fillStyle = '#f0e5cf';
      ctx.strokeStyle = '#1b1410';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(baseX, wy - 24, 152, 28, 6);
      ctx.fill();
      ctx.stroke();
      if (sp && sp.ready && EQUIP_ICON_MAP[activeWeaponId]) {
        drawSprite(ctx, sp, EQUIP_ICON_MAP[activeWeaponId], Math.floor(state.bgTime * 8), baseX + 16, wy - 10, {
          targetHeight: 20,
          anchor: 'center',
        });
      }
      ctx.fillStyle = '#1b1410';
      ctx.font = '900 11px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(state.hud.weaponPopupName || activeName, baseX + 30, wy - 6);
      ctx.restore();
    }

    // Compact 1:1 HP.3 Badge anchored at left: 1.86% (24px), bottom: 3.82% (27.5px)
    const pulseT = state.hud.hpPulseTimer / 0.3;
    const hpScale = 1 + pulseT * 0.32;
    const hpKey = p.hp <= 0 ? 'ui_shared.hp_dead' : p.hp === 1 ? 'ui_shared.hp_1_low' : `ui_shared.hp_${clamp(p.hp, 1, 8)}`;
    const hpDrawn = sp && sp.ready && drawSprite(
      ctx,
      sp,
      hpKey,
      Math.floor(state.bgTime * 6),
      baseX + 34,
      baseY - 10.5,
      { targetHeight: 21.5 * hpScale, scaleX: 1.14, anchor: 'center' }
    );
    if (!hpDrawn) {
      ctx.fillStyle = '#d2b73b';
      ctx.strokeStyle = '#265c4b';
      ctx.lineWidth = 2.5;
      ctx.fillRect(baseX, baseY - 21, 68, 21);
      ctx.strokeRect(baseX, baseY - 21, 68, 21);
      ctx.fillStyle = '#111111';
      ctx.font = '900 15px Impact, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(p.hp > 0 ? `HP.${p.hp}` : 'DEAD', baseX + 34, baseY - 5);
    }

    // 5 Super Cards beside HP.3: start ~8.66% (111px), 17px pitch, synchronous 417ms full spin
    const cardsFull = p.superMeter >= PLAYER_CONST.SUPER_MAX;
    const flipCos = cardsFull ? Math.cos((state.bgTime / 0.417) * Math.PI * 2) : 1;
    const flipScaleX = cardsFull ? Math.max(0.14, Math.abs(flipCos)) : 1;
    const showBack = cardsFull && flipCos < 0;

    ctx.save();
    ctx.beginPath();
    ctx.rect(baseX + 76, baseY - 40, 120, 42);
    ctx.clip();
    for (let i = 0; i < 5; i++) {
      const fill = state.hud.cardFillVisual[i];
      if (fill <= 0.01) continue;
      const rise = (1 - fill) * 24;
      const cx = baseX + 87 + i * 17;
      const cy = baseY - 11 + rise;
      const ready = fill >= 0.999;
      const cardKey = ready
        ? (cardsFull ? (showBack ? 'ui_shared.card_back_full' : 'ui_shared.card_diamond_full') : 'ui_shared.card_spade_full')
        : 'ui_shared.card_back_empty';
      const drawn = sp && sp.ready && drawSprite(ctx, sp, cardKey, 0, cx + 6, cy, {
        targetHeight: 24,
        scaleX: flipScaleX,
        anchor: 'center',
      });
      if (!drawn) {
        ctx.fillStyle = showBack ? '#d96f2e' : ready ? '#e8e5dd' : '#d2c3a4';
        ctx.fillRect(cx, cy - 12, Math.max(2, 12 * flipScaleX), 24);
      }
    }
    ctx.restore();
  }

  // ==================== CAMPAIGN SCREENS ====================
  function drawTitleScreen() {
    const sp = state.sprites;
    if (sp && sp.ready && sp.animations['title_assets.title_screen_background']) {
      drawSpriteLayer(ctx, sp, 'title_assets.title_screen_background', 0, 0, 0, WORLD_W, WORLD_H);
      drawSprite(
        ctx,
        sp,
        'title.cuphead_title_screen',
        sp.animators.titleLogo.frameIdx,
        WORLD_W / 2,
        WORLD_H - 185,
        { targetHeight: 445, anchor: 'bottom-center' }
      );
    } else {
      ctx.fillStyle = '#751313';
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
      ctx.fillStyle = '#f2c94c';
      ctx.font = '900 72px Impact, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('CUPHEAD', WORLD_W / 2, 160);
    }

    // Crisp bottom action dock over authentic title artwork
    ctx.fillStyle = 'rgba(22, 14, 10, 0.78)';
    ctx.strokeStyle = '#f6e7c4';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(WORLD_W / 2 - 430, WORLD_H - 188, 860, 166, 20);
    ctx.fill();
    ctx.stroke();

    const hasSave = state.save.seenIntro || Object.keys(state.save.completedLevels).length > 0;
    const contracts = Object.values(state.save.completedLevels).filter((c) => c.contract).length;

    if (hasSave) {
      drawButton('cont_btn', WORLD_W / 2 - 405, WORLD_H - 168, 395, 56, `CONTINUE (${contracts}/17 CONTRACTS • ${state.save.coins}c)`, '#de362c', '#fff8ea', () => actions.continueCampaign(), false, 18);
      drawButton('new_btn', WORLD_W / 2 + 10, WORLD_H - 168, 395, 56, 'NEW CAMPAIGN', '#f6e7c4', '#1b1410', () => actions.startNewCampaign(), false, 20);
    } else {
      drawButton('new_btn', WORLD_W / 2 - 405, WORLD_H - 168, 810, 56, 'START NEW CAMPAIGN', '#de362c', '#fff8ea', () => actions.startNewCampaign(), false, 24);
    }

    drawButton(
      'free_btn',
      WORLD_W / 2 - 405,
      WORLD_H - 102,
      260,
      46,
      `FREE EXPLORE: ${state.save.freeExplore ? 'ON' : 'OFF'}`,
      '#e8d5ac',
      '#1b1410',
      () => actions.toggleFreeExplore(),
      state.save.freeExplore,
      15
    );

    drawButton(
      'save_slots_btn',
      WORLD_W / 2 - 135,
      WORLD_H - 102,
      270,
      46,
      `SAVE SLOTS (SLOT ${(state.activeSlot || 0) + 1})`,
      '#ffe066',
      '#1b1410',
      () => actions.openSaveMenu(),
      false,
      16
    );

    drawButton('quick_veggies', WORLD_W / 2 + 145, WORLD_H - 102, 260, 46, 'BOSS SELECT (ISLE I)', '#73d6ff', '#1b1410', () => actions.openBossSelect(), false, 16);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#f6e7c4';
    ctx.font = '700 13px "Trebuchet MS", sans-serif';
    ctx.fillText('19 MAIN BOSSES • 9 KING DICE MINI-BOSSES • 4 INKWELL ISLES • PORKRIND SHOP • 3 MAUSOLEUMS • FULL STORY', WORLD_W / 2, WORLD_H - 34);
  }

  function drawStorybookCutscene(pages, pageIdx, onNext, onSkip, isBad = false) {
    const page = pages[pageIdx] || pages[0];
    const prevPage = pages[state.ui?.storyPrevIdx ?? pageIdx] || page;
    const fadeT = clamp(state.ui?.storyFadeT ?? 1, 0, 1);
    const easeFade = fadeT * fadeT * (3 - 2 * fadeT);
    const sp = state.sprites;

    // 1:1 Damask desk border (#384653) + Parchment page (#f0e5cf)
    ctx.fillStyle = isBad ? '#1a0808' : '#384653';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    const pageX = 48;
    const pageY = 18;
    const pageW = WORLD_W - 96;
    const pageH = WORLD_H - 36;
    ctx.fillStyle = isBad ? '#2c1111' : '#f0e5cf';
    ctx.fillRect(pageX, pageY, pageW, pageH);

    // Subtle book spine crease at left
    const spine = ctx.createLinearGradient(pageX, 0, pageX + 44, 0);
    spine.addColorStop(0, 'rgba(20, 18, 16, 0.35)');
    spine.addColorStop(1, 'rgba(20, 18, 16, 0)');
    ctx.fillStyle = spine;
    ctx.fillRect(pageX, pageY, 44, pageH);

    const drawPageArt = (idxVal, alphaVal) => {
      ctx.save();
      ctx.globalAlpha = alphaVal;
      let drawn = false;
      if (sp && sp.ready) {
        if (isBad) {
          drawSpriteLayer(ctx, sp, 'bad_ending.cutscene_ending_bad_bg_far_back', 0, pageX + 60, 42, pageW - 120, 450);
          drawSpriteLayer(ctx, sp, 'bad_ending.cutscene_ending_bad_flames_bg_a', Math.floor(state.bgTime * 10), pageX + 60, 42, pageW - 120, 450, { alpha: 0.78 });
          drawSprite(ctx, sp, 'bad_ending.cutscene_ending_bad_ch+mm', sp.animators.badEndChMm.frameIdx, WORLD_W / 2, 480, {
            targetHeight: 380,
            anchor: 'bottom-center',
          });
          drawn = true;
        } else if (pages === OUTRO_PAGES) {
          const key = OUTRO_SPRITE_PAGES[Math.min(OUTRO_SPRITE_PAGES.length - 1, idxVal)];
          if (sp.animations[key]) {
            drawSpriteLayer(ctx, sp, key, 0, pageX + 95, 42, pageW - 190, 455);
            drawn = true;
          }
        } else {
          const key = `bookintro.book_p${Math.min(11, idxVal + 1)}`;
          if (sp.animations[key]) {
            drawSpriteLayer(ctx, sp, key, 0, pageX + 95, 42, pageW - 190, 455);
            drawn = true;
          }
        }
      }
      if (!drawn) {
        ctx.fillStyle = isBad ? '#4a1b1b' : '#e6d7b8';
        ctx.fillRect(pageX + 95, 42, pageW - 190, 455);
      }
      ctx.strokeStyle = '#1b1410';
      ctx.lineWidth = 3;
      ctx.strokeRect(pageX + 95, 42, pageW - 190, 455);
      ctx.restore();
    };

    if (easeFade < 0.999) {
      drawPageArt(state.ui.storyPrevIdx, 1);
    }
    drawPageArt(pageIdx, easeFade);

    // Charcoal serif caption printed directly on parchment (no boxed banner)
    const activeCaption = easeFade < 0.45 ? prevPage.caption : page.caption;
    ctx.save();
    ctx.globalAlpha = easeFade < 0.45 ? 1 - easeFade * 2 : clamp((easeFade - 0.35) / 0.65, 0, 1);
    ctx.textAlign = 'left';
    ctx.fillStyle = isBad ? '#fff2e6' : '#31333b';
    ctx.font = '700 22px Georgia, "Times New Roman", serif';
    const words = activeCaption.split(' ');
    const lines = [];
    let cur = '';
    for (const w of words) {
      if ((cur + ' ' + w).length <= 64) cur += (cur ? ' ' : '') + w;
      else { lines.push(cur); cur = w; }
    }
    if (cur) lines.push(cur);
    lines.slice(0, 3).forEach((ln, idx) => {
      ctx.fillText(ln, pageX + 120, 544 + idx * 30);
    });
    ctx.restore();

    // Blinking next arrow at measured ~79.2% X, ~84.6% Y + clickable overlay
    const arrowBlink = Math.sin(state.bgTime * 7) > -0.2;
    if (arrowBlink) {
      ctx.save();
      ctx.fillStyle = isBad ? '#ffd978' : '#7a7b7f';
      ctx.font = '900 32px Impact, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('→', WORLD_W * 0.792, WORLD_H * 0.846);
      ctx.restore();
    }
    addHitbox('story_next_area', pageX + 90, 42, pageW - 180, pageH - 42, onNext);
    drawBottomRightLegend(pageIdx + 1 >= pages.length ? 'CONTINUE' : 'NEXT', 'Z', onNext, 'SKIP', 'ESC', onSkip);
  }

  function drawKettleHouse() {
    const sp = state.sprites;
    ctx.fillStyle = '#080707';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    if (sp && sp.ready && sp.animations['elderkettle.ek_bg_main']) {
      drawSpriteLayer(ctx, sp, 'elderkettle.ek_bg_main', 0, 0, 0, WORLD_W, WORLD_H);
      drawSprite(ctx, sp, 'elderkettle.ek_bg_fireplace_glow', 0, 865, 420, { targetHeight: 190, anchor: 'center', alpha: 0.75, compositeOp: 'lighter' });
      drawSprite(ctx, sp, 'elderkettle.ek_bg_chair', 0, 720, 540, { targetHeight: 225, anchor: 'bottom-center' });
      drawSprite(ctx, sp, 'elderkettle.ek_bg_couch', 0, 1080, 575, { targetHeight: 190, anchor: 'bottom-center' });
      drawSprite(ctx, sp, 'elderkettle.elder_kettle_idle', sp.animators.elderKettle.frameIdx, 1020, 545, {
        targetHeight: 230,
        anchor: 'bottom-center',
        nativeFacesLeft: false,
      });
      drawSprite(ctx, sp, 'elderkettle.ek_bottle_boil', sp.animators.kettleBottle.frameIdx, 600, 415, {
        targetHeight: 110,
        anchor: 'center',
      });
      drawCupheadCharacter(815, 540, 1.35, 1, 0, 0, 'player.cuphead_idle');
      drawSpriteLayer(ctx, sp, 'elderkettle.ek_bg_vignette', 0, 0, 0, WORLD_W, WORLD_H, { alpha: 0.65 });
    } else {
      ctx.fillStyle = '#f5e4bd';
      ctx.fillRect(120, 74, WORLD_W - 240, WORLD_H - 148);
    }

    // Arched vintage cottage vignette framing
    ctx.save();
    const archVig = ctx.createRadialGradient(WORLD_W * 0.5, WORLD_H * 0.52, WORLD_H * 0.36, WORLD_W * 0.5, WORLD_H * 0.52, WORLD_W * 0.62);
    archVig.addColorStop(0, 'rgba(0,0,0,0)');
    archVig.addColorStop(0.75, 'rgba(6,5,5,0.45)');
    archVig.addColorStop(1, 'rgba(4,4,4,0.92)');
    ctx.fillStyle = archVig;
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    ctx.restore();

    // Linear dialogue progression -> choices to Enter Tutorial or Step Outside onto Isle 1!
    const lineIdx = state.storyIdx || 0;
    const finishedDialogue = lineIdx >= ELDER_KETTLE_LINES.length;

    if (!finishedDialogue) {
      const line = ELDER_KETTLE_LINES[lineIdx];
      const bx = 562;
      const by = 186;
      const bw = 524;
      const bh = 128;
      ctx.save();
      ctx.fillStyle = '#e4e4e2';
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + bw, by);
      ctx.lineTo(bx + bw, by + bh);
      ctx.lineTo(1008, by + bh);
      ctx.lineTo(1018, by + bh + 34);
      ctx.lineTo(982, by + bh);
      ctx.lineTo(bx, by + bh);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#141414';
      ctx.font = '900 20px "Trebuchet MS", "Arial Black", sans-serif';
      const words = line.toUpperCase().split(' ');
      const kLines = [];
      let cur = '';
      for (const w of words) {
        if ((cur + ' ' + w).length <= 36) cur += (cur ? ' ' : '') + w;
        else { kLines.push(cur); cur = w; }
      }
      if (cur) kLines.push(cur);
      kLines.slice(0, 3).forEach((ln, idx) => {
        ctx.fillText(ln, bx + 22, by + 38 + idx * 30);
      });
      if (Math.sin(state.bgTime * 7) > -0.25) {
        ctx.font = '900 24px Impact, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('→', bx + bw - 18, by + bh - 16);
      }
      ctx.restore();
      addHitbox('kettle_bubble', bx, by, bw, bh, () => {
        actions.advanceKettleDialogue();
      });
    } else {
      ctx.save();
      ctx.fillStyle = 'rgba(240, 232, 214, 0.96)';
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(535, 178, 560, 146, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#141414';
      ctx.textAlign = 'center';
      ctx.font = '900 22px Impact, sans-serif';
      ctx.fillText('WARM UP IN THE STUDIO OR HEAD OUT TO ISLE I!', 815, 212);
      ctx.restore();
      drawButton('kettle_tut', 560, 240, 240, 56, 'ENTER TUTORIAL', '#ffe066', '#1b1410', () => actions.enterTutorial(), false, 19);
      drawButton('kettle_out', 825, 240, 245, 56, 'STEP OUTSIDE (ISLE I)', '#de362c', '#fff8ea', () => actions.exitHouseToIsle1(), false, 18);
    }

    // Bottom-left compact HP.3 badge (matching live screenshot)
    const hpX = 24;
    const hpY = WORLD_H - 27.5;
    if (!(sp && sp.ready && drawSprite(ctx, sp, 'ui_shared.hp_3', 0, hpX + 34, hpY - 10.5, { targetHeight: 21.5, scaleX: 1.14, anchor: 'center' }))) {
      ctx.fillStyle = '#d2b73b';
      ctx.fillRect(hpX, hpY - 21, 68, 21);
    }

    drawBottomRightLegend(
      finishedDialogue ? 'TUTORIAL' : 'NEXT LINE',
      'Z',
      () => actions.advanceKettleDialogue(),
      'STEP OUTSIDE',
      'ESC',
      () => actions.exitHouseToIsle1()
    );
  }

  function drawDevilChoice() {
    const sp = state.sprites;
    ctx.fillStyle = '#290909';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    if (sp && sp.ready) {
      drawSpriteLayer(ctx, sp, 'cutscene_devil.devil_cinema_background', 0, 0, 0, WORLD_W, WORLD_H);
      drawSprite(ctx, sp, 'cutscene_devil.devil_cinema_fire_a', sp.animators.cutsceneFire.frameIdx, WORLD_W / 2 - 260, 380, {
        targetHeight: 280,
        anchor: 'center',
        alpha: 0.72,
        compositeOp: 'lighter',
      });
      drawSprite(ctx, sp, 'cutscene_devil.devil_cinema_fire_a', sp.animators.cutsceneFire.frameIdx + 5, WORLD_W / 2 + 260, 380, {
        targetHeight: 280,
        anchor: 'center',
        alpha: 0.72,
        flipX: true,
        compositeOp: 'lighter',
      });
      drawSprite(ctx, sp, 'cutscene_devil.devil_cinema_sit_idle', sp.animators.cutsceneDevil.frameIdx, WORLD_W / 2, 340, {
        targetHeight: 330,
        anchor: 'center',
      });
    }

    ctx.fillStyle = 'rgba(247, 234, 208, 0.95)';
    ctx.strokeStyle = '#1b1410';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(160, 385, WORLD_W - 320, 126, 18);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#1b1410';
    ctx.font = '800 19px "Trebuchet MS", sans-serif';
    ctx.fillText('The Devil: "Hand over all the Soul Contracts and join my team!"', WORLD_W / 2, 434);
    ctx.fillText('What will Cuphead and Mugman do?', WORLD_W / 2, 470);

    drawButton('devil_yes', WORLD_W / 2 - 280, 535, 250, 68, 'YES — JOIN DEVIL', '#783434', '#ffd9d9', () => actions.chooseJoinDevil(), false, 20);
    drawButton('devil_no', WORLD_W / 2 + 30, 535, 250, 68, 'NO — REFUSE & FIGHT!', '#de362c', '#fff8ea', () => actions.chooseRefuseDevil(), false, 20);
  }

  function drawOverworldMap() {
    const map = MAPS[state.save.currentIsle] || MAPS.isle1;
    const sp = state.sprites;
    const worldW = map.worldW || WORLD_W;
    const worldH = map.worldH || WORLD_H;
    const MAP_ZOOM = 1.26;
    const viewW = WORLD_W / MAP_ZOOM;
    const viewH = WORLD_H / MAP_ZOOM;
    const camX = clamp(state.ui?.mapCamX ?? 0, 0, Math.max(0, worldW - viewW));
    const camY = clamp(state.ui?.mapCamY ?? 0, 0, Math.max(0, worldH - viewH));

    // Ocean / Lava backdrop
    ctx.fillStyle = map.waterColor;
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    // World-space camera transform for zoomed-in panoramic overworld
    ctx.save();
    ctx.scale(MAP_ZOOM, MAP_ZOOM);
    ctx.translate(-Math.round(camX), -Math.round(camY));

    let mapPainted = false;
    if (sp && sp.ready && Array.isArray(map.bgTiles) && map.bgTiles.length > 0) {
      const waveIdx = Math.floor(state.bgTime * 3) % 10 + 1;
      for (const t of map.bgTiles) {
        let fIdx = t.frame || 0;
        if (t.key === 'world_3.world3_water') fIdx = Math.floor(state.bgTime * 2) % 6;
        else if (t.key === 'world_4.world4_floor_lights') fIdx = Math.floor(state.bgTime * 9);
        const bobY = t.bob ? Math.sin(state.bgTime * 2.2) * t.bob : 0;
        drawSprite(ctx, sp, t.key, fIdx, t.x, t.y + bobY, {
          scaleX: t.scaleX ?? 1,
          scaleY: t.scaleY ?? 1,
          anchor: 'pivot',
          alpha: t.alpha,
          compositeOp: t.compositeOp,
        });
      }
      if (map.id === 'isle1') {
        const wavePts = [
          [540, 1520], [1340, 1180], [2180, 1280], [2620, 1580], [3380, 420],
        ];
        for (const [wx, wy] of wavePts) {
          drawSprite(ctx, sp, `map_common.world1_water_wave_${waveIdx}`, 0, wx, wy, {
            targetHeight: 46,
            anchor: 'center',
            alpha: 0.65,
          });
        }
      }
      mapPainted = true;
    }

    if (!mapPainted) {
      const lb = map.landBounds;
      ctx.fillStyle = map.landColor;
      ctx.strokeStyle = '#1b1410';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(lb.x, lb.y, lb.w, lb.h, 76);
      ctx.fill();
      ctx.stroke();
    }

    const mp = state.mapPlayer;
    let nearest = null;
    let nearestDist = Infinity;
    const renderItems = [];

    for (const n of map.nodes) {
      if (n.kind === 'coin' && state.save.collectedMapCoins.includes(n.coinId)) continue;

      const d = Math.hypot(mp.x - n.x, mp.y - n.y);
      if (d < n.r + 48 && d < nearestDist) {
        nearest = n;
        nearestDist = d;
      }
      renderItems.push({
        kind: 'node',
        node: n,
        sortY: n.kind === 'coin' ? n.y : (n.spriteY ?? n.y) + 30,
      });
    }

    state.nearbyNode = nearest;

    const onUpperArchLayer = map.id === 'isle1' && mp.y < 445;
    const isEastTopOverlay = (t) => t.key === 'world_1.world1_top_level_pieces' && t.frame === 1;

    // LayerChanger fix: draw Isle I east top-level grass arch behind Cuphead while he walks on the upper ridge path
    if (onUpperArchLayer && sp && sp.ready && Array.isArray(map.fgTiles)) {
      for (const t of map.fgTiles) {
        if (!isEastTopOverlay(t)) continue;
        drawSprite(ctx, sp, t.key, t.frame || 0, t.x, t.y, {
          scaleX: t.scaleX ?? 1,
          scaleY: t.scaleY ?? 1,
          anchor: 'pivot',
          alpha: t.alpha,
          compositeOp: t.compositeOp,
        });
      }
    }

    // Include Cuphead (+ heel dust behind Cuphead) in Y-sorted overworld draw list
    renderItems.push({
      kind: 'player',
      sortY: mp.y + 26,
    });
    renderItems.sort((a, b) => a.sortY - b.sortY);

    for (const item of renderItems) {
      if (item.kind === 'player') {
        const dustPuffs = state.ui?.mapDust || [];
        if (sp && sp.ready && dustPuffs.length > 0 && sp.animations['map_player.world_playerdusta']) {
          for (const puff of dustPuffs) {
            const frac = clamp(1 - puff.life / Math.max(0.01, puff.maxLife), 0, 1);
            const fIdx = Math.floor(frac * 18);
            drawSprite(ctx, sp, 'map_player.world_playerdusta', fIdx, puff.x, puff.y + 18, {
              targetHeight: 44,
              anchor: 'bottom-center',
              alpha: (1 - frac) * 0.9,
            });
          }
        }
        if (sp && sp.ready) {
          const ma = sp.animators.mapPlayer;
          drawSprite(ctx, sp, ma.animKey, ma.frameIdx, mp.x, mp.y + 26, {
            scale: 1.04,
            anchor: 'bottom-center',
            flipX: mp.lookX < 0,
            nativeFacesLeft: false,
          });
        } else {
          drawCupheadCharacter(mp.x, mp.y + 24, 0.95, mp.lookX, 0, 0);
        }
        continue;
      }

      const n = item.node;
      if (n.kind === 'coin') {
        const coinY = n.y + Math.sin(state.bgTime * 3.5) * 4;
        if (sp && sp.ready) {
          drawSprite(ctx, sp, 'level_coin.level_coin', Math.floor(state.bgTime * 7), n.x, coinY, {
            targetHeight: 44,
            anchor: 'center',
          });
        } else {
          drawInkCircle(n.x, coinY, 15, '#ffe04d', '#1b1410', 3);
        }
        continue;
      }

      const rec = n.bossId ? state.save.completedLevels[n.bossId] : null;
      const sx = n.spriteX ?? n.x;
      const sy = n.spriteY ?? n.y;
      const nodeScale = n.iconScale ?? map.iconScale ?? 0.72;
      const iconKey = MAP_NODE_ICON_MAP[n.id];
      const drawnIcon = sp && sp.ready && iconKey && sp.animations[iconKey] && drawSprite(
        ctx,
        sp,
        iconKey,
        Math.floor(state.bgTime * 4),
        sx,
        sy,
        { scale: nodeScale, anchor: 'pivot' }
      );

      if (!drawnIcon) {
        const nodeFill = rec?.contract ? '#ffd24d' : rec ? '#7be688' : (n.color || '#d9cbb0');
        drawInkCircle(sx, sy, n.r * 0.78, nodeFill, '#1b1410', 4);
      }

      if (rec && sp && sp.ready) {
        let flagKey = rec.bestGrade === 'S'
          ? 'map_common.boss_flag_s_expert'
          : rec.contract
            ? 'map_common.boss_flag_a_contract'
            : 'map_common.boss_flag_noa_nocontract';
        if (n.kind === 'run_and_gun') {
          const cList = state.save.collectedLevelCoins || [];
          const gotAll5 = [0, 1, 2, 3, 4].every((k) => cList.includes(`${n.bossId}_${k}`));
          flagKey = rec.bestGrade === 'P'
            ? 'map_common.level_flag_p'
            : gotAll5
              ? 'map_common.level_flag_a'
              : 'map_common.level_flag_noa';
        }
        drawSprite(ctx, sp, flagKey, Math.floor(state.bgTime * 8), sx + 42, sy + 24, {
          targetHeight: 74,
          anchor: 'bottom-center',
        });
      }
    }

    // Aligned Unity top-level canopy / foreground arches across all 4 maps
    if (sp && sp.ready && Array.isArray(map.fgTiles)) {
      for (const t of map.fgTiles) {
        if (onUpperArchLayer && isEastTopOverlay(t)) continue;
        drawSprite(ctx, sp, t.key, t.frame || 0, t.x, t.y, {
          scaleX: t.scaleX ?? 1,
          scaleY: t.scaleY ?? 1,
          anchor: 'pivot',
          alpha: t.alpha,
          compositeOp: t.compositeOp,
        });
      }
    }

    ctx.restore();

    // Screen-space Overworld HUD: Coin counter top-left
    if (sp && sp.ready && sp.animations['ui_shared.map_coin_icon']) {
      drawSprite(ctx, sp, 'ui_shared.map_coin_icon', 0, 44, 38, { targetHeight: 34, anchor: 'center' });
    }
    ctx.save();
    ctx.textAlign = 'left';
    ctx.font = '900 26px Impact, sans-serif';
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#111111';
    ctx.fillStyle = '#f2c464';
    ctx.strokeText(`×${state.save.coins}`, 66, 46);
    ctx.fillText(`×${state.save.coins}`, 66, 46);
    const cStats = getIsleContractStats(state.save, map.id);
    ctx.font = '900 14px "Trebuchet MS", sans-serif';
    ctx.fillStyle = '#fff8ea';
    ctx.strokeText(`${map.name}  •  CONTRACTS ${cStats.contracts}/${cStats.total}`, 32, 74);
    ctx.fillText(`${map.name}  •  CONTRACTS ${cStats.contracts}/${cStats.total}`, 32, 74);

    // Top-right clickable EQUIP [SHIFT] badge
    const eqLbl = 'EQUIP';
    const eqX = WORLD_W - 186;
    const eqY = 44;
    ctx.font = '900 18px Impact, sans-serif';
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#111111';
    ctx.fillStyle = '#fff8ea';
    ctx.strokeText(eqLbl, eqX, eqY);
    ctx.fillText(eqLbl, eqX, eqY);
    const shPillX = eqX + 64;
    ctx.fillStyle = '#e4e4e2';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(shPillX, eqY - 19, 64, 24, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#141414';
    ctx.font = '900 12px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SHIFT', shPillX + 32, eqY - 3);
    addHitbox('map_equip_badge', eqX - 10, eqY - 26, 146, 36, () => actions.openEquipScreen());
    ctx.restore();

    if (state.save.freeExplore) {
      ISLE_ORDER.forEach((isleId, idx) => {
        drawButton(
          `jump_${isleId}`,
          32 + idx * 102,
          86,
          94,
          28,
          isleId.toUpperCase(),
          '#e8d5ac',
          '#1b1410',
          () => actions.jumpToIsle(isleId),
          state.save.currentIsle === isleId,
          13
        );
      });
    }

    // Floating #1e1e20 interaction pill with white (Z) keycap above Cuphead's screen position
    if (nearest) {
      const scrX = (mp.x - camX) * MAP_ZOOM;
      const scrY = (mp.y - camY) * MAP_ZOOM;
      const promptLbl = nearest.label.toUpperCase();
      ctx.save();
      ctx.font = '900 17px Impact, sans-serif';
      const pillW = Math.max(150, ctx.measureText(promptLbl).width + 58);
      const pillH = 38;
      const px = clamp(scrX - pillW / 2, 24, WORLD_W - pillW - 24);
      const py = clamp(scrY - 134, 24, WORLD_H - 140);
      ctx.fillStyle = '#1e1e20';
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(px, py, pillW, pillH, 6);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(clamp(scrX - 8, px + 14, px + pillW - 22), py + pillH - 1);
      ctx.lineTo(clamp(scrX + 8, px + 30, px + pillW - 14), py + pillH - 1);
      ctx.lineTo(clamp(scrX, px + 22, px + pillW - 18), py + pillH + 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff8ea';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(promptLbl, px + 14, py + pillH / 2 + 1);
      const zx = px + pillW - 22;
      const zy = py + pillH / 2;
      drawInkCircle(zx, zy, 11, '#e4e4e2', '#111111', 2);
      ctx.fillStyle = '#141414';
      ctx.font = '900 13px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Z', zx, zy + 1);
      ctx.restore();
      addHitbox('map_interact_pill', px, py, pillW, pillH + 12, () => actions.interactMapNode(nearest));
    }

    if (state.mapDialogue) {
      ctx.fillStyle = 'rgba(18, 12, 9, 0.72)';
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
      ctx.fillStyle = '#f6e7c4';
      ctx.strokeStyle = '#1b1410';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(220, 220, WORLD_W - 440, 260, 20);
      ctx.fill();
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#1b1410';
      ctx.font = '800 19px "Trebuchet MS", sans-serif';
      const lines = Array.isArray(state.mapDialogue.lines) ? state.mapDialogue.lines : [state.mapDialogue.lines];
      const curLine = lines[state.mapDialogue.idx] || '';
      const words = curLine.split(' ');
      let l1 = '';
      let l2 = '';
      for (const w of words) {
        if ((l1 + ' ' + w).length < 56) l1 += (l1 ? ' ' : '') + w;
        else l2 += (l2 ? ' ' : '') + w;
      }
      ctx.fillText(l1, WORLD_W / 2, 315);
      if (l2) ctx.fillText(l2, WORLD_W / 2, 348);
      drawButton('dlg_ok', WORLD_W / 2 - 90, 400, 180, 50, state.mapDialogue.idx + 1 < lines.length ? 'NEXT' : 'OK', '#de362c', '#fff8ea', () => actions.advanceMapDialogue());
    }
  }

  function drawDifficultyModal() {
    drawOverworldMap();
    ctx.fillStyle = 'rgba(12, 10, 8, 0.48)';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    const bDef = BOSS_DEFS[state.pendingBossId] || BOSS_DEFS.veggies;
    const sp = state.sprites;
    const cardW = 740;
    const cardH = 505;
    const cardX = (WORLD_W - cardW) / 2;
    const cardY = (WORLD_H - cardH) / 2;

    if (sp && sp.ready && sp.animations['ui_shared.title_card_bg']) {
      drawSpriteLayer(ctx, sp, 'ui_shared.title_card_bg', 0, cardX, cardY, cardW, cardH);
    } else {
      ctx.fillStyle = '#202422';
      ctx.strokeStyle = '#dcd5c3';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, 12);
      ctx.fill();
      ctx.stroke();
    }

    const tcKey = BOSS_TITLECARD_MAP[bDef.id];
    const hasTitleArt = sp && sp.ready && tcKey && sp.animations[tcKey];
    if (hasTitleArt) {
      drawSprite(ctx, sp, tcKey, 0, WORLD_W / 2, cardY + 175, {
        targetHeight: 175,
        anchor: 'center',
      });
    } else {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fff8ea';
      ctx.font = '900 46px Impact, "Arial Black", sans-serif';
      ctx.fillText(`"${bDef.levelTitle.toUpperCase()}"`, WORLD_W / 2, cardY + 145);
      ctx.fillStyle = '#e8dfc9';
      ctx.font = '700 22px Georgia, serif';
      ctx.fillText(bDef.name, WORLD_W / 2, cardY + 86);
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#e8dfc9';
    ctx.font = '700 18px Georgia, serif';
    ctx.fillText('Difficulty Selection', WORLD_W / 2, cardY + 292);

    // Inline horizontal difficulty strip with #cf4127 active highlight bar
    const modes = (bDef.mode === 'mausoleum' || bDef.mode === 'run_and_gun') ? ['REGULAR'] : ['SIMPLE', 'REGULAR', 'EXPERT'];
    const rowY = cardY + 340;
    const colW = 152;
    const totalRowW = modes.length * colW;
    const startCenter = WORLD_W / 2 - totalRowW / 2 + colW / 2;
    modes.forEach((m, idx) => {
      const mx = startCenter + idx * colW;
      const active = state.difficultyKey === m;
      ctx.save();
      if (active) {
        ctx.fillStyle = '#cf4127';
        ctx.fillRect(mx - 64, rowY - 19, 128, 38);
      }
      ctx.fillStyle = active ? '#fff8ea' : '#7b807d';
      ctx.font = '900 22px Georgia, "Trebuchet MS", serif';
      ctx.textBaseline = 'middle';
      ctx.fillText(m, mx, rowY + 1);
      if (idx < modes.length - 1) {
        ctx.fillStyle = '#8b908d';
        ctx.font = '900 22px Georgia, serif';
        ctx.fillText('~', mx + colW / 2, rowY);
      }
      ctx.restore();
      addHitbox(`sel_mode_${m}`, mx - 68, rowY - 22, 136, 44, () => {
        if (state.difficultyKey === m) actions.launchBattle(bDef.id, state.difficultyKey);
        else state.difficultyKey = m;
      });
    });

    ctx.fillStyle = '#d5cdbc';
    ctx.font = 'italic 700 13px Georgia, serif';
    ctx.fillText('Copyright MCMXXX   By Studio MDHR Corp.', WORLD_W / 2, cardY + cardH - 58);

    drawBottomRightLegend(
      'CONFIRM',
      'Z',
      () => actions.launchBattle(bDef.id, state.difficultyKey),
      'BACK',
      'ESC',
      () => { state.screen = 'map'; }
    );
  }

  function drawShopScreen() {
    const sp = state.sprites;
    ctx.fillStyle = '#24140d';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    if (sp && sp.ready && sp.animations['shop.draped_fabric']) {
      drawSpriteLayer(ctx, sp, 'shop.draped_fabric', 0, 0, 0, WORLD_W, 240);
    }

    // Center Porkrind behind counter
    if (sp && sp.ready && sp.animations['shop.pig_idle']) {
      drawSprite(
        ctx,
        sp,
        'shop.pig_idle',
        sp.animators.shopPig.frameIdx,
        WORLD_W * 0.50,
        438,
        { targetHeight: 335, anchor: 'bottom-center', nativeFacesLeft: true }
      );
    }

    // Full-width wooden counter + inset chalkboard on left
    if (sp && sp.ready && sp.animations['shop.table']) {
      drawSpriteLayer(ctx, sp, 'shop.table', 0, 0, 392, WORLD_W, WORLD_H - 392);
    } else {
      ctx.fillStyle = '#5c3b28';
      ctx.fillRect(0, 410, WORLD_W, WORLD_H - 410);
    }
    if (sp && sp.ready && sp.animations['shop.table_chalkboard']) {
      drawSpriteLayer(ctx, sp, 'shop.table_chalkboard', 0, 86, 472, 495, 206);
    } else {
      ctx.fillStyle = '#1f2320';
      ctx.strokeStyle = '#3b2416';
      ctx.lineWidth = 6;
      ctx.fillRect(86, 472, 495, 206);
      ctx.strokeRect(86, 472, 495, 206);
    }

    // Top-left gold coin counter matching live 1:1 style
    if (sp && sp.ready && sp.animations['ui_shared.map_coin_icon']) {
      drawSprite(ctx, sp, 'ui_shared.map_coin_icon', 0, 44, 38, { targetHeight: 34, anchor: 'center' });
    }
    ctx.save();
    ctx.textAlign = 'left';
    ctx.font = '900 26px Impact, sans-serif';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 5;
    ctx.fillStyle = '#f2c464';
    ctx.strokeText(`×${state.save.coins}`, 66, 46);
    ctx.fillText(`×${state.save.coins}`, 66, 46);
    ctx.restore();

    const allCatalog = [
      ...WEAPONS.filter((w) => w.price > 0).map((w) => ({ ...w, itemType: 'weapon' })),
      ...CHARMS.filter((c) => c.price > 0).map((c) => ({ ...c, itemType: 'charm' })),
    ];
    const byId = Object.fromEntries(allCatalog.map((x) => [x.id, x]));
    const slotIds = Array.isArray(state.save.shopSlots) && state.save.shopSlots.length === 4
      ? state.save.shopSlots
      : ['spread', 'homing', 'heart', 'smoke'];
    const selIdx = clamp(state.ui?.shopIdx || 0, 0, 3);
    const selItem = slotIds[selIdx] ? byId[slotIds[selIdx]] || null : null;

    // Porkrind's counter sells EXACTLY 4 items at a time; buying slot k replaces ONLY slot k!
    const slotXs = [132, 260, 388, 516];
    slotIds.forEach((slotId, idx) => {
      const ix = slotXs[idx];
      const iy = 408;
      const it = slotId ? byId[slotId] || null : null;
      const isSelected = idx === selIdx;

      if (isSelected) {
        ctx.save();
        const glow = ctx.createRadialGradient(ix, iy - 46, 8, ix, iy - 46, 62);
        glow.addColorStop(0, 'rgba(255, 250, 224, 0.78)');
        glow.addColorStop(1, 'rgba(255, 250, 224, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(ix, iy - 46, 62, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (it) {
        const itemSprite = SHOP_ITEM_ICON_MAP[it.id] || EQUIP_ICON_MAP[it.id];
        ctx.save();
        if (sp && sp.ready && itemSprite && sp.animations[itemSprite]) {
          drawSprite(ctx, sp, itemSprite, Math.floor(state.bgTime * 4), ix, iy, {
            targetHeight: isSelected ? 116 : 96,
            anchor: 'bottom-center',
          });
        } else {
          drawInkCircle(ix, iy - 38, 22, it.color, '#1b1410', 3);
        }
        ctx.restore();
      } else {
        ctx.save();
        ctx.fillStyle = 'rgba(20, 14, 10, 0.65)';
        ctx.strokeStyle = '#6e523a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(ix - 42, iy - 56, 84, 34, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#d4c3a3';
        ctx.font = '900 13px Impact, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SOLD OUT', ix, iy - 35);
        ctx.restore();
      }
      addHitbox(`shop_slot_${idx}`, ix - 52, iy - 118, 104, 124, () => {
        if (state.ui.shopIdx === idx && it) actions.buyShopItem(it, idx);
        else state.ui.shopIdx = idx;
      });
    });

    // Inset chalkboard text for currently selected bottle/charm
    if (selItem) {
      const cx = 334;
      ctx.save();
      ctx.fillStyle = '#f2eee4';
      ctx.textAlign = 'center';
      ctx.font = '900 26px "Trebuchet MS", Impact, sans-serif';
      ctx.fillText(selItem.name, cx - 22, 514);
      ctx.fillStyle = '#f2c464';
      ctx.font = '900 24px Impact, sans-serif';
      ctx.fillText(`${selItem.price}`, 522, 514);
      if (sp && sp.ready && sp.animations['shop.chalk_coin']) {
        drawSprite(ctx, sp, 'shop.chalk_coin', 0, 548, 506, { targetHeight: 24, anchor: 'center' });
      }
      ctx.fillStyle = '#e5e0d5';
      ctx.font = '800 16px "Trebuchet MS", sans-serif';
      ctx.fillText(selItem.exName ? `EX: ${selItem.exName}` : 'CHARM PASSIVE', cx, 544);

      ctx.font = '700 15px Georgia, serif';
      const words = selItem.desc.split(' ');
      let l1 = '';
      let l2 = '';
      for (const w of words) {
        if ((l1 + ' ' + w).length < 44) l1 += (l1 ? ' ' : '') + w;
        else l2 += (l2 ? ' ' : '') + w;
      }
      ctx.fillText(l1, cx, 578);
      if (l2) ctx.fillText(l2, cx, 602);
      ctx.restore();

      drawButton(
        'shop_buy_btn',
        cx - 72,
        622,
        144,
        38,
        `BUY (${selItem.price}c)`,
        state.save.coins >= selItem.price ? '#ffe066' : '#8d8473',
        '#1b1410',
        () => actions.buyShopItem(selItem, selIdx),
        false,
        16
      );
    } else {
      ctx.save();
      ctx.fillStyle = '#d4c3a3';
      ctx.textAlign = 'center';
      ctx.font = '900 28px Impact, sans-serif';
      ctx.fillText('SOLD OUT', 334, 560);
      ctx.font = '700 16px Georgia, serif';
      ctx.fillText('No more stock left in this slot!', 334, 594);
      ctx.restore();
    }

    drawBottomRightLegend(
      'BUY ITEM',
      'Z',
      () => { if (selItem) actions.buyShopItem(selItem, selIdx); },
      'BACK',
      'ESC',
      () => actions.exitShop()
    );
  }

  function drawEquipScreen() {
    drawOverworldMap();
    const sp = state.sprites;
    ctx.fillStyle = 'rgba(12, 9, 7, 0.56)';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    const ui = state.ui;
    const view = ui.equipView || 'main';
    const cardW = 528;
    const cardH = 590;
    const cardCx = WORLD_W / 2;
    const cardCy = WORLD_H / 2 - 14;
    const cardX = cardCx - cardW / 2;
    const cardY = cardCy - cardH / 2;

    const eq = state.save.equipped;
    const slots = [
      { key: 'primary', itemId: eq.primary, label: 'Shot-A', hdr: 'SHOT-A', val: getWeaponDef(eq.primary).name, color: getWeaponDef(eq.primary).color },
      { key: 'secondary', itemId: eq.secondary, label: 'Shot-B', hdr: 'SHOT-B', val: getWeaponDef(eq.secondary).name, color: getWeaponDef(eq.secondary).color },
      { key: 'superArt', itemId: eq.superArt, label: 'Super', hdr: 'SUPER', val: getSuperDef(eq.superArt).name, color: getSuperDef(eq.superArt).color },
      { key: 'charm', itemId: eq.charm, label: 'Charm', hdr: 'CHARM', val: getCharmDef(eq.charm).name, color: getCharmDef(eq.charm).color },
      { key: 'list', itemId: 'checklist', label: 'List', hdr: 'CHECKLIST', val: 'CONTRACT LIST', color: '#4c7a52' },
    ];
    const activeSlotIdx = clamp(ui.equipSlotIdx ?? 0, 0, 4);
    const activeSlot = slots[activeSlotIdx];

    const pickerLists = {
      primary: WEAPONS,
      secondary: WEAPONS,
      superArt: SUPERS,
      charm: CHARMS.filter((c) => c.id !== 'none'),
    };
    const pickerList = pickerLists[activeSlot.key] || WEAPONS;
    const pickerIdx = clamp(ui.equipPickerIdx ?? 0, 0, Math.max(0, pickerList.length - 1));

    // Slightly tilted (-1.2 deg) centered vintage card
    ctx.save();
    ctx.translate(cardCx, cardCy);
    ctx.rotate(-0.021);
    ctx.translate(-cardCx, -cardCy);
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 8;

    const cardKey =
      view === 'checklist'
        ? 'ui_shared.equip_card_green'
        : view === 'picker'
          ? 'ui_shared.equip_card_plain'
          : 'ui_shared.equip_card_red';
    if (sp && sp.ready && sp.animations[cardKey]) {
      drawSpriteLayer(ctx, sp, cardKey, 0, cardX, cardY, cardW, cardH);
    } else {
      ctx.fillStyle = view === 'checklist' ? '#dce3cf' : '#ebe0c8';
      ctx.strokeStyle = '#1b1410';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, 14);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // Card interior (tilted identically for crisp alignment, while hitboxes align accurately)
    ctx.save();
    ctx.translate(cardCx, cardCy);
    ctx.rotate(-0.021);
    ctx.translate(-cardCx, -cardCy);

    if (view === 'main') {
      // Cuphead portrait inside upper oval frame
      ctx.save();
      ctx.fillStyle = '#d8e4db';
      ctx.strokeStyle = '#31333b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(cardCx, cardY + 195, 112, 134, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      drawCupheadCharacter(cardCx, cardY + 298, 1.85, 1, 0, 0, 'player.cuphead_idle');

      // Active slot title & item name
      ctx.textAlign = 'center';
      ctx.fillStyle = '#31333b';
      ctx.font = '900 18px Georgia, serif';
      ctx.fillText(activeSlot.hdr, cardCx, cardY + 370);
      ctx.fillStyle = '#18181c';
      ctx.font = '900 32px Georgia, Impact, serif';
      ctx.fillText(activeSlot.val.toUpperCase(), cardCx, cardY + 412);

      // 5 circular bottom slots: Shot-A | Shot-B | Super | Charm | List
      const slotY = cardY + 498;
      const spacing = 88;
      const startX = cardCx - spacing * 2;
      slots.forEach((s, idx) => {
        const sx = startX + idx * spacing;
        const selected = idx === activeSlotIdx;
        drawInkCircle(sx, slotY, 31, '#f3ebd8', selected ? '#cf4127' : '#31333b', selected ? 4.5 : 2.5);
        const iconKey = EQUIP_ICON_MAP[s.itemId];
        if (s.key === 'list') {
          ctx.fillStyle = '#4c7a52';
          ctx.font = '900 22px Georgia, serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('☰', sx, slotY);
        } else if (sp && sp.ready && iconKey && sp.animations[iconKey]) {
          drawSprite(ctx, sp, iconKey, Math.floor(state.bgTime * 4), sx, slotY, { targetHeight: 44, anchor: 'center' });
        } else {
          drawInkCircle(sx, slotY, 16, s.color, '#1b1410', 2);
        }
        ctx.fillStyle = selected ? '#b41f21' : '#31333b';
        ctx.font = '800 13px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(s.label, sx, slotY + 48);
        addHitbox(`eq_slot_${s.key}`, sx - 36, slotY - 36, 72, 92, () => {
          ui.equipSlotIdx = idx;
          if (s.key === 'list') {
            ui.equipView = 'checklist';
          } else {
            const list = pickerLists[s.key] || WEAPONS;
            ui.equipPickerIdx = Math.max(0, list.findIndex((it) => it.id === state.save.equipped[s.key]));
            ui.equipView = 'picker';
          }
          actions.playSwap();
        });
      });
    } else if (view === 'picker') {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#31333b';
      ctx.font = '900 32px Georgia, Impact, serif';
      ctx.fillText(activeSlot.hdr, cardCx, cardY + 86);

      const cols = Math.min(3, pickerList.length);
      const colGap = 112;
      const rowGap = 104;
      const gridTop = cardY + 185;
      pickerList.forEach((it, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const rowLen = Math.min(cols, pickerList.length - row * cols);
        const ix = cardCx - ((rowLen - 1) * colGap) / 2 + col * colGap;
        const iy = gridTop + row * rowGap;
        const owned =
          activeSlot.key === 'charm'
            ? state.save.ownedCharms.includes(it.id)
            : activeSlot.key === 'superArt'
              ? (state.save.unlockedSupers || []).includes(it.id)
              : state.save.ownedWeapons.includes(it.id);
        const equipped = state.save.equipped[activeSlot.key] === it.id;
        const selected = idx === pickerIdx;

        ctx.save();
        if (!owned) ctx.globalAlpha = 0.42;
        drawInkCircle(ix, iy, 38, equipped ? '#f7e5b4' : '#f3ebd8', selected ? '#cf4127' : '#31333b', selected ? 5 : 2.5);
        const iconKey = EQUIP_ICON_MAP[it.id];
        if (sp && sp.ready && iconKey && sp.animations[iconKey]) {
          drawSprite(ctx, sp, iconKey, Math.floor(state.bgTime * 4), ix, iy, { targetHeight: 54, anchor: 'center' });
        } else {
          drawInkCircle(ix, iy, 18, it.color || '#ccc', '#1b1410', 2);
        }
        ctx.restore();
        if (!owned) {
          ctx.fillStyle = '#31333b';
          ctx.font = '900 12px Georgia, serif';
          ctx.textAlign = 'center';
          ctx.fillText('LOCKED', ix, iy + 48);
        } else if (equipped) {
          ctx.fillStyle = '#b41f21';
          ctx.font = '900 12px Georgia, serif';
          ctx.textAlign = 'center';
          ctx.fillText('EQUIPPED', ix, iy + 48);
        }

        addHitbox(`eq_pick_${it.id}`, ix - 42, iy - 42, 84, 88, () => {
          ui.equipPickerIdx = idx;
          actions.equipSelectItem(activeSlot.key, it.id);
        });
      });

      const curItem = pickerList[pickerIdx];
      if (curItem) {
        ctx.fillStyle = '#1f2024';
        ctx.font = '900 28px Georgia, Impact, serif';
        ctx.textAlign = 'center';
        ctx.fillText(curItem.name, cardCx, cardY + 408);
        ctx.fillStyle = '#cf4127';
        ctx.font = '800 15px "Trebuchet MS", serif';
        ctx.fillText(curItem.exName ? `EX: ${curItem.exName}` : 'CHARM PASSIVE', cardCx, cardY + 436);
        ctx.fillStyle = '#31333b';
        ctx.font = '700 15px Georgia, serif';
        const words = curItem.desc.split(' ');
        let l1 = '';
        let l2 = '';
        for (const w of words) {
          if ((l1 + ' ' + w).length < 44) l1 += (l1 ? ' ' : '') + w;
          else l2 += (l2 ? ' ' : '') + w;
        }
        ctx.fillText(l1, cardCx, cardY + 474);
        if (l2) ctx.fillText(l2, cardCx, cardY + 498);
      }
      drawButton('eq_back_main', cardCx - 58, cardY + 510, 116, 30, '← BACK', '#e2d4b5', '#1b1410', () => { ui.equipView = 'main'; actions.playSwap(); }, false, 14);
    } else {
      // Tabular Contract Checklist with World 1..3 + Finale tabs
      const tabs = [
        { label: 'WORLD 1', ids: ISLE_BOSS_IDS.isle1 },
        { label: 'WORLD 2', ids: ISLE_BOSS_IDS.isle2 },
        { label: 'WORLD 3', ids: ISLE_BOSS_IDS.isle3 },
        { label: 'FINALE', ids: ISLE_BOSS_IDS.hell },
      ];
      const wIdx = clamp(ui.equipWorldTab ?? 0, 0, 3);
      const tabW = 104;
      const tabStart = cardCx - (tabs.length * tabW) / 2;
      tabs.forEach((tb, idx) => {
        const tx = tabStart + idx * tabW;
        const active = idx === wIdx;
        ctx.fillStyle = active ? '#cf4127' : 'rgba(49, 51, 59, 0.14)';
        ctx.fillRect(tx + 3, cardY + 52, tabW - 6, 30);
        ctx.fillStyle = active ? '#fff8ea' : '#31333b';
        ctx.font = '900 13px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(tb.label, tx + tabW / 2, cardY + 71);
        addHitbox(`eq_tab_${idx}`, tx + 3, cardY + 50, tabW - 6, 34, () => {
          ui.equipWorldTab = idx;
          actions.playSwap();
        });
      });

      ctx.strokeStyle = '#4c7a52';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cardX + 42, cardY + 96);
      ctx.lineTo(cardX + cardW - 42, cardY + 96);
      ctx.stroke();

      ctx.fillStyle = '#31333b';
      ctx.font = '900 13px Georgia, serif';
      ctx.textAlign = 'left';
      ctx.fillText('BOSS', cardX + 48, cardY + 118);
      ctx.textAlign = 'center';
      ctx.fillText('SOUL CONTRACT', cardX + cardW - 165, cardY + 118);
      ctx.fillText('GRADE', cardX + cardW - 72, cardY + 118);

      const listIds = tabs[wIdx].ids;
      listIds.forEach((id, rIdx) => {
        const b = BOSS_DEFS[id];
        const rec = state.save.completedLevels[id];
        const ry = cardY + 158 + rIdx * 48;
        ctx.fillStyle = rIdx % 2 === 0 ? 'rgba(76, 122, 82, 0.10)' : 'transparent';
        ctx.fillRect(cardX + 42, ry - 22, cardW - 84, 38);
        ctx.fillStyle = '#1f2024';
        ctx.font = '800 15px Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillText(b.name, cardX + 48, ry);
        ctx.textAlign = 'center';
        ctx.fillStyle = rec?.contract ? '#b41f21' : '#5f645e';
        ctx.fillText(rec?.contract ? '✔' : '—', cardX + cardW - 165, ry);
        ctx.fillStyle = '#1f2024';
        ctx.fillText(rec ? rec.bestGrade : '—', cardX + cardW - 72, ry);
      });

      drawButton('eq_back_list', cardCx - 58, cardY + 510, 116, 30, '← BACK', '#e2d4b5', '#1b1410', () => { ui.equipView = 'main'; actions.playSwap(); }, false, 14);
    }

    ctx.restore();

    if (view === 'picker' && (activeSlot.key === 'secondary' || activeSlot.key === 'charm')) {
      drawBottomRightLegend('UNEQUIP', 'SHIFT', () => actions.unequipSlot(activeSlot.key), 'BACK', 'ESC', () => { ui.equipView = 'main'; });
    } else {
      drawBottomRightLegend('CONFIRM', 'Z', () => {
        if (view === 'main') {
          if (activeSlotIdx === 4) ui.equipView = 'checklist';
          else {
            ui.equipPickerIdx = Math.max(0, (pickerLists[activeSlot.key] || WEAPONS).findIndex((it) => it.id === state.save.equipped[activeSlot.key]));
            ui.equipView = 'picker';
          }
        } else if (view === 'picker' && pickerList[pickerIdx]) {
          actions.equipSelectItem(activeSlot.key, pickerList[pickerIdx].id);
        } else {
          ui.equipView = 'main';
        }
      }, 'BACK', 'ESC', () => {
        if (view === 'main') { state.screen = 'map'; }
        else ui.equipView = 'main';
      });
    }
  }

  function drawDiceBoardScreen() {
    const sp = state.sprites;
    ctx.fillStyle = '#1a0a1f';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    if (sp && sp.ready && sp.animations['dicehouse.die_house_bg']) {
      drawSpriteLayer(ctx, sp, 'dicehouse.die_house_bg', 0, 0, 0, WORLD_W, WORLD_H);
      drawSpriteLayer(ctx, sp, 'dicehouse.die_house_clouds_a', 0, 0, 20, WORLD_W, 140, { alpha: 0.72 });
    } else {
      drawBattleBackground(BOSS_DEFS.kingdice.theme);
    }

    // Green checkered casino carpet floor
    const floorGrad = ctx.createLinearGradient(0, 470, 0, WORLD_H);
    floorGrad.addColorStop(0, '#1f4f38');
    floorGrad.addColorStop(1, '#112c20');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, 470, WORLD_W, WORLD_H - 470);

    // King Dice leaning behind the roulette table rail
    if (sp && sp.ready) {
      drawSprite(ctx, sp, resolveAnimKey(sp, 'dicekingmain.kd_idle', 'dicehouse.kingdice_house_idle'), sp.animators.titleRight.frameIdx, WORLD_W / 2, 345, {
        targetHeight: 330,
        anchor: 'center',
        nativeFacesLeft: true,
      });
    }

    // Arched green felt roulette table in midground
    ctx.save();
    ctx.fillStyle = '#1f5e3b';
    ctx.strokeStyle = '#6b3e1f';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.ellipse(WORLD_W / 2, 505, 595, 168, 0, Math.PI, Math.PI * 2, false);
    ctx.lineTo(WORLD_W / 2 + 595, 550);
    ctx.lineTo(WORLD_W / 2 - 595, 550);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#f2c464';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(WORLD_W / 2, 505, 578, 152, 0, Math.PI, Math.PI * 2, false);
    ctx.stroke();
    ctx.restore();

    const db = state.diceBoard;
    for (let s = 0; s <= 11; s++) {
      const frac = s / 11;
      const sx = 125 + frac * (WORLD_W - 250);
      const sy = 500 - Math.sin(frac * Math.PI) * 112;
      const isHeart = db.heartSpaces.includes(s);
      const isCleared = db.clearedSpaces.includes(s);

      if (sp && sp.ready) {
        const spaceKey = s === 10
          ? 'dicekingmain.kd_gb_space_start_over'
          : s === 11
            ? (isCleared ? 'dicekingmain.kd_gb_space_fin_complete' : 'dicekingmain.kd_gb_space_fin')
            : isCleared
              ? 'dicekingmain.kd_gb_cleared'
              : 'dicekingmain.kd_gb_space';
        drawSprite(ctx, sp, spaceKey, Math.floor(state.bgTime * 4), sx, sy, { targetHeight: 74, anchor: 'center' });
        if (isHeart) drawSprite(ctx, sp, 'dicekingmain.kd_gb_heart', Math.floor(state.bgTime * 4), sx + 22, sy - 22, { targetHeight: 28, anchor: 'center' });
        if (db.space === s && sp.animations['dicekingmain.kd_gb_marker']) {
          drawSprite(ctx, sp, 'dicekingmain.kd_gb_marker', Math.floor(state.bgTime * 6), sx, sy - 46, { targetHeight: 34, anchor: 'center' });
        }
      } else {
        ctx.fillStyle = '#f6e7c4';
        ctx.fillRect(sx - 34, sy - 34, 68, 68);
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = '#1b1410';
      ctx.font = '900 17px Impact, sans-serif';
      const lbl = s === 0 ? 'START' : s === 10 ? 'RESET' : s === 11 ? 'FIN' : `${s}`;
      ctx.fillText(lbl, sx, sy + 6);
    }

    // Cuphead standing in front on the casino carpet with clickable pink parryable Die
    drawCupheadCharacter(WORLD_W / 2, 675, 1.15, 1, 0, 0, 'player.cuphead_idle');
    drawButton('roll_die', WORLD_W / 2 - 58, 468, 116, 78, `DIE: ${db.dieValue}`, '#ff80df', '#1b1410', () => actions.triggerDiceRoll(), false, 24);

    if (sp && sp.ready && sp.animations['dicehouse.die_house_vignette']) {
      drawSpriteLayer(ctx, sp, 'dicehouse.die_house_vignette', 0, 0, 0, WORLD_W, WORLD_H, { alpha: 0.72 });
    }

    drawBottomRightLegend('ROLL / PARRY', 'Z', () => actions.triggerDiceRoll(), 'EXIT CASINO', 'ESC', () => { state.screen = 'map'; });
  }

  function drawIntroOverlay() {
    const sp = state.sprites;
    const t = state.introTimer;
    if (sp && sp.ready) {
      const isReady = t > 0.75;
      const key = isReady ? 'ui_shared.fight_ready' : 'ui_shared.fight_wallop';
      const anim = isReady ? sp.animators.fightReady : sp.animators.fightWallop;
      // 1:1 soft white bloom glow on READY? & ~90ms strobe flash on WALLOP!
      const wallopFlash = !isReady && (t > 0.57 || t < 0.20) && Math.floor(t / 0.09) % 2 === 0;
      ctx.save();
      if (isReady) {
        ctx.shadowColor = 'rgba(255, 255, 255, 0.72)';
        ctx.shadowBlur = 20;
      } else if (wallopFlash) {
        ctx.filter = 'brightness(3.2) contrast(1.4)';
      }
      const drawn = drawSprite(ctx, sp, key, anim.frameIdx, WORLD_W / 2, WORLD_H / 2 - 6, {
        targetHeight: isReady ? 285 : 270,
        anchor: 'center',
      });
      ctx.restore();
      if (drawn) return;
    }
    const msg = t > 0.75 ? 'Ready?' : 'WALLOP!';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff2c2';
    ctx.font = '900 72px Impact, sans-serif';
    ctx.fillText(msg, WORLD_W / 2, WORLD_H / 2);
  }

  function drawKnockoutOverlay() {
    const sp = state.sprites;
    drawSprite(ctx, sp, 'explosion_boss_death.boss_explosion', sp?.animators?.bossExplosion?.frameIdx || 0, WORLD_W / 2, WORLD_H / 2, {
      targetHeight: 420,
      anchor: 'center',
      alpha: 0.78,
    });
    if (sp && sp.ready && drawSprite(ctx, sp, 'ui_shared.fight_knockout', sp.animators.fightKnockout.frameIdx, WORLD_W / 2, WORLD_H / 2, { targetHeight: 270, anchor: 'center' })) {
      return;
    }
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffe552';
    ctx.font = '900 84px Impact, sans-serif';
    ctx.fillText('A KNOCKOUT!', WORLD_W / 2, WORLD_H / 2);
  }

  function drawGameOverScreen() {
    drawBattleBackground(state.boss.def.theme);
    const sp = state.sprites;
    ctx.fillStyle = 'rgba(18, 12, 9, 0.78)';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    // Authentic YOU DIED! banner cleanly above the card
    if (sp && sp.ready && sp.animations['ui_shared.fight_youdied']) {
      drawSprite(ctx, sp, 'ui_shared.fight_youdied', sp.animators.fightYouDied.frameIdx, WORLD_W / 2, 82, {
        targetHeight: 92,
        anchor: 'center',
      });
    } else {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#c82b24';
      ctx.font = '900 54px Impact, sans-serif';
      ctx.fillText('YOU DIED!', WORLD_W / 2, 90);
    }

    // Authentic MDHR Death Card frame
    const cardW = 500;
    const cardH = 515;
    const cardX = (WORLD_W - cardW) / 2;
    const cardY = 158;
    if (sp && sp.ready && sp.animations['ui_shared.death_card_main']) {
      drawSpriteLayer(ctx, sp, 'ui_shared.death_card_main', 0, cardX, cardY, cardW, cardH);
    } else {
      ctx.fillStyle = '#f5e4bd';
      ctx.strokeStyle = '#1b1410';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, 20);
      ctx.fill();
      ctx.stroke();
    }

    // Authentic Boss Phase Mugshot Portrait clipped inside a crisp circular ink frame
    const goForm = state.boss?.currentPhase?.form;
    const mugKey = (goForm && BOSS_MUGSHOT_MAP[goForm]) || 'mugshots.death_card_mugshot_potato';
    const mugCx = WORLD_W / 2;
    const mugCy = cardY + 132;
    const mugR = 70;
    ctx.save();
    ctx.beginPath();
    ctx.arc(mugCx, mugCy, mugR, 0, Math.PI * 2);
    ctx.fillStyle = '#e7d5ad';
    ctx.fill();
    ctx.clip();
    const mugDrawn = sp && sp.ready && drawSprite(
      ctx,
      sp,
      resolveAnimKey(sp, mugKey, BOSS_FORM_ANIM_MAP[goForm] || 'player.cuphead_idle'),
      0,
      mugCx,
      mugCy,
      { targetHeight: 150, anchor: 'center' }
    );
    if (!mugDrawn) {
      drawInkCircle(mugCx, mugCy, 52, state.gameOver.bossColor || '#be854c', '#1b1410', 5);
    }
    ctx.restore();
    ctx.strokeStyle = '#1b1410';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(mugCx, mugCy, mugR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#2d1e14';
    ctx.font = 'italic 800 17px "Trebuchet MS", sans-serif';
    ctx.fillText(state.gameOver.quote, WORLD_W / 2, cardY + 236);

    // Boss progress timeline overlaid on the MDHR death card bar
    const lineX = cardX + 64;
    const lineW = cardW - 128;
    const lineY = cardY + 306;
    ctx.strokeStyle = '#1b1410';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(lineX, lineY);
    ctx.lineTo(lineX + lineW, lineY);
    ctx.stroke();
    for (const tk of state.gameOver.phaseTicks) {
      const tx = lineX + lineW * tk.pct;
      ctx.beginPath();
      ctx.moveTo(tx, lineY - 12);
      ctx.lineTo(tx, lineY + 12);
      ctx.stroke();
    }
    const easeVal = 1 - Math.pow(1 - clamp(state.gameOver.animT / 1.5, 0, 1), 2);
    const runnerX = lineX + lineW * state.gameOver.progress * easeVal;
    if (sp && sp.ready) {
      drawSprite(ctx, sp, 'playerplane.cuphead_plane_idle_straight', sp.animators.player.frameIdx, runnerX, lineY, {
        targetHeight: 42,
        anchor: 'center',
        flipX: false,
        nativeFacesLeft: false,
      });
    } else {
      drawInkCircle(runnerX, lineY, 14, '#fff8ea', '#1b1410', 3);
    }

    drawButton('retry_go', WORLD_W / 2 - 204, cardY + 388, 190, 54, 'RETRY', '#de362c', '#fff8ea', () => actions.retryBattle());
    drawButton('map_go', WORLD_W / 2 + 14, cardY + 388, 190, 54, 'MAP', '#e8d5ac', '#1b1410', () => actions.returnToMap());
  }

  function drawWinScreen() {
    const ws = state.winScreen;
    const sp = state.sprites;
    ctx.fillStyle = '#2d589c';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    if (sp && sp.ready && sp.animations['win_screen.winscreen_bg']) {
      drawSprite(ctx, sp, 'win_screen.winscreen_bg', 0, WORLD_W / 2, WORLD_H / 2, {
        targetHeight: 1650,
        anchor: 'center',
        rotation: ((ws.bgAngle * 0.25) * Math.PI) / 180,
      });
    }

    // Golden THE RESULTS! banner at top center
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffd54f';
    ctx.strokeStyle = '#1b1410';
    ctx.lineWidth = 7;
    ctx.font = '900 58px Georgia, Impact, sans-serif';
    ctx.strokeText('THE RESULTS!', WORLD_W / 2, 78);
    ctx.fillText('THE RESULTS!', WORLD_W / 2, 78);
    ctx.restore();

    // Left: celebrating Cuphead + CUPHEAD caption
    if (sp && sp.ready && sp.animations['win_screen.winscreen_ch']) {
      drawSprite(ctx, sp, 'win_screen.winscreen_ch', sp.animators.winCuphead.frameIdx, 275, 560, {
        targetHeight: 390,
        anchor: 'bottom-center',
      });
      if (sp.animations['win_screen.winscreen_ch_title']) {
        drawSprite(ctx, sp, 'win_screen.winscreen_ch_title', 0, 275, 606, { targetHeight: 34, anchor: 'center' });
      }
    } else {
      drawCupheadCharacter(275, 560, 2.2, 1, 0, 0, 'player.cuphead_idle');
    }

    // Right: framed dark slate results board
    const bx = 505;
    const by = 138;
    const bw = 635;
    const bh = 468;
    if (sp && sp.ready && sp.animations['win_screen.winscreen_board']) {
      drawSpriteLayer(ctx, sp, 'win_screen.winscreen_board', 0, bx, by, bw, bh);
    } else {
      ctx.fillStyle = '#252a32';
      ctx.strokeStyle = '#d6c9a5';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 16);
      ctx.fill();
      ctx.stroke();
    }

    const rows = [
      { label: 'TIME', val: `${formatTime(ws.timeScore * clamp(ws.elapsed / 0.5, 0, 1))}` },
      { label: 'HP BONUS', val: `${Math.round(ws.hpBonus * clamp((ws.elapsed - 0.3) / 0.4, 0, 1))}/3` },
      { label: 'PARRY', val: `${Math.round(ws.parries * clamp((ws.elapsed - 0.6) / 0.4, 0, 1))}/3` },
      { label: 'SUPER METER', val: `${Math.round(ws.superUsed * clamp((ws.elapsed - 0.9) / 0.4, 0, 1))}/6` },
    ];
    const leftX = bx + 64;
    const rightX = bx + bw - 68;
    ctx.save();
    ctx.font = '900 24px Impact, "Trebuchet MS", sans-serif';
    rows.forEach((r, idx) => {
      const y = by + 76 + idx * 54;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#f5ebd1';
      ctx.fillText(r.label, leftX, y);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#f5ebd1';
      ctx.fillText(r.val, rightX, y);
      // Dotted leader between label and value
      const lw = ctx.measureText(r.label).width;
      const vw = ctx.measureText(r.val).width;
      const dotStart = leftX + lw + 12;
      const dotEnd = rightX - vw - 12;
      if (dotEnd > dotStart + 8) {
        ctx.fillStyle = 'rgba(245, 235, 209, 0.65)';
        for (let dx = dotStart; dx < dotEnd; dx += 11) {
          ctx.fillText('.', dx, y - 2);
        }
      }
    });

    // SKILL LEVEL row with 3 star icons
    const skillY = by + 76 + 4 * 54;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#f5ebd1';
    ctx.fillText('SKILL LEVEL', leftX, skillY);
    for (let i = 0; i < 3; i++) {
      const starKey = i < ws.stars ? 'win_screen.winscreen_main_star_a' : 'win_screen.winscreen_grey_star_a';
      const sx = rightX - 92 + i * 38;
      if (sp && sp.ready && sp.animations[starKey]) {
        drawSprite(ctx, sp, starKey, 0, sx, skillY - 7, { targetHeight: 32, anchor: 'center' });
      }
    }

    // Divider line + GRADE row
    if (sp && sp.ready && sp.animations['win_screen.winscreen_line']) {
      drawSpriteLayer(ctx, sp, 'win_screen.winscreen_line', 0, leftX, skillY + 26, bw - 132, 6);
    }
    const gradeY = skillY + 84;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#f5ebd1';
    ctx.font = '900 30px Impact, "Trebuchet MS", sans-serif';
    ctx.fillText('GRADE', leftX, gradeY);
    ctx.fillStyle = 'rgba(245, 235, 209, 0.65)';
    for (let dx = leftX + 106; dx < rightX - 96; dx += 12) {
      ctx.fillText('.', dx, gradeY - 2);
    }

    if (ws.elapsed > 1.25) {
      const gx = rightX - 36;
      const gy = gradeY - 8;
      if (sp && sp.ready && sp.animations['win_screen.results_fx_stars']) {
        drawSprite(ctx, sp, 'win_screen.results_fx_stars', sp.animators.winStars.frameIdx, gx, gy, { targetHeight: 150, anchor: 'center' });
      }
      ctx.fillStyle = '#ffd54f';
      ctx.strokeStyle = '#1b1410';
      ctx.lineWidth = 4;
      ctx.font = '900 46px Impact, "Arial Black", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeText(ws.grade, gx, gy + 2);
      ctx.fillText(ws.grade, gx, gy + 2);
      if (sp && sp.ready && sp.animations['win_screen.winscreen_circle']) {
        drawSprite(ctx, sp, 'win_screen.winscreen_circle', sp.animators.winCircle.frameIdx, gx, gy, { targetHeight: 84, anchor: 'center' });
      }
    }

    if (ws.elapsed > 1.45 && sp && sp.ready && sp.animations['win_screen.results_banner_new_record']) {
      ctx.save();
      ctx.translate(bx + bw - 95, by + bh + 6);
      ctx.rotate(-0.18);
      drawSprite(ctx, sp, 'win_screen.results_banner_new_record', sp.animators.winBanner.frameIdx, 0, 0, { targetHeight: 74, anchor: 'center' });
      ctx.restore();
    }
    ctx.restore();

    const noRetry =
      state.boss?.def?.mode === 'mausoleum' &&
      state.save.mausoleumsDone.includes(state.currentBossId);
    drawButton('win_cont', bx + (noRetry ? 95 : 20), by + bh + 22, 185, 50, 'CONTINUE (Z)', '#de362c', '#fff8ea', () => actions.afterVictoryContinue(), false, 18);
    if (!noRetry) {
      drawButton('win_retry', bx + 220, by + bh + 22, 145, 50, 'RETRY', '#e8d5ac', '#1b1410', () => actions.retryBattle(), false, 18);
    }
  }

  function drawPauseOverlay() {
    const sp = state.sprites;
    // Measured 1:1 dim opacity (~0.41) over frozen battle
    ctx.fillStyle = 'rgba(14, 10, 8, 0.42)';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    // Measured 39.06% x 39.93% (500 x 288 px) vintage card centered
    const pw = 500;
    const ph = 288;
    const px = (WORLD_W - pw) / 2;
    const py = (WORLD_H - ph) / 2 - 4;
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    if (sp && sp.ready && sp.animations['ui_shared.pause_menu']) {
      drawSpriteLayer(ctx, sp, 'ui_shared.pause_menu', 0, px, py, pw, ph);
    } else {
      ctx.fillStyle = '#d3bba3';
      ctx.strokeStyle = '#353b31';
      ctx.lineWidth = 4;
      ctx.fillRect(px, py, pw, ph);
      ctx.strokeRect(px + 8, py + 8, pw - 16, ph - 16);
    }
    ctx.restore();

    const noRetry =
      state.boss?.def?.mode === 'mausoleum' &&
      state.save.mausoleumsDone.includes(state.currentBossId);
    const pauseItems = [
      { label: 'RESUME', onClick: () => actions.resumeGame() },
      ...(!noRetry ? [{ label: 'RETRY', onClick: () => actions.retryBattle() }] : []),
      { label: 'EXIT TO MAP', onClick: () => actions.returnToMap() },
      { label: 'TITLE SCREEN', onClick: () => { state.screen = 'title'; } },
    ];
    const activeIdx = clamp(state.ui?.pauseIdx ?? 0, 0, pauseItems.length - 1);

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 30px "Trebuchet MS", Impact, sans-serif';
    pauseItems.forEach((item, idx) => {
      const iy = py + 62 + idx * 44;
      ctx.fillStyle = idx === activeIdx ? '#b41f21' : '#353b31';
      ctx.fillText(item.label, WORLD_W / 2, iy);
      addHitbox(`pause_item_${idx}`, px + 90, iy - 19, pw - 180, 38, () => {
        if (state.ui) state.ui.pauseIdx = idx;
        item.onClick();
      });
    });
    ctx.restore();

    drawBottomRightLegend(
      'CONFIRM',
      'Z',
      () => pauseItems[activeIdx].onClick(),
      'BACK',
      'ESC',
      () => actions.resumeGame()
    );
  }

  function drawPackLoadingOverlay() {
    const sp = state.sprites;
    ctx.fillStyle = 'rgba(12, 9, 7, 0.96)';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    if (sp && sp.ready && sp.animations['scene_loader.hourglass_new']) {
      drawSprite(ctx, sp, 'scene_loader.hourglass_new', sp.animators.hourglass.frameIdx, WORLD_W - 105, WORLD_H - 95, {
        targetHeight: 120,
        anchor: 'center',
      });
    }
    const done = state.packLoadDone || 0;
    const total = state.packLoadTotal || 0;
    const label = total > 0 ? `LOADING STAGE ASSETS... ${done}/${total}` : 'LOADING STAGE ASSETS...';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#f6e7c4';
    ctx.font = '900 22px Impact, sans-serif';
    ctx.fillText(label, WORLD_W - 175, WORLD_H - 86);
  }

  function drawIrisWipe() {
    const iris = state.ui?.iris;
    if (!iris || !iris.active) return;
    const rawT = clamp(iris.t / Math.max(0.01, iris.dur), 0, 1);
    const eased = rawT * rawT * (3 - 2 * rawT);
    const frac = iris.phase === 'closing' ? 1 - eased : eased;
    const maxR = Math.hypot(WORLD_W / 2, WORLD_H / 2) + 20;
    const r = Math.max(0, maxR * frac);
    ctx.save();
    ctx.fillStyle = '#030303';
    ctx.beginPath();
    ctx.rect(0, 0, WORLD_W, WORLD_H);
    if (r > 1) ctx.arc(WORLD_W / 2, WORLD_H / 2, r, 0, Math.PI * 2, true);
    ctx.fill();
    ctx.restore();
  }

  function drawFilmGrainAndVignette() {
    // 24 FPS subtle 1930s film dust specks & vertical scratch line + soft vignette
    const tick = Math.floor(state.bgTime * 24);
    ctx.save();
    for (let i = 0; i < 6; i++) {
      const sx = ((tick * 193 + i * 317) % (WORLD_W - 60)) + 30;
      const sy = ((tick * 419 + i * 521) % (WORLD_H - 40)) + 20;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 252, 240, 0.22)' : 'rgba(18, 14, 10, 0.18)';
      ctx.beginPath();
      ctx.arc(sx, sy, (i % 3) + 1, 0, Math.PI * 2);
      ctx.fill();
    }
    if (tick % 5 === 0) {
      const lx = (tick * 137) % WORLD_W;
      ctx.strokeStyle = 'rgba(240, 236, 224, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(lx, 0);
      ctx.lineTo(lx + ((tick % 3) - 1) * 4, WORLD_H);
      ctx.stroke();
    }
    const vig = ctx.createRadialGradient(WORLD_W / 2, WORLD_H / 2, WORLD_H * 0.36, WORLD_W / 2, WORLD_H / 2, WORLD_W * 0.66);
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(1, 'rgba(10, 6, 4, 0.28)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    ctx.restore();
  }

  function drawBossSelectModal() {
    ctx.fillStyle = '#1b1410';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    const sp = state.sprites;
    if (sp && sp.ready && sp.animations['title_assets.title_screen_background']) {
      drawSpriteLayer(ctx, sp, 'title_assets.title_screen_background', 0, 0, 0, WORLD_W, WORLD_H, { alpha: 0.25 });
    }

    const pw = 960;
    const ph = 610;
    const px = (WORLD_W - pw) / 2;
    const py = (WORLD_H - ph) / 2;
    ctx.save();
    ctx.fillStyle = '#f3e5c7';
    ctx.strokeStyle = '#1b1410';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 18);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#b41f21';
    ctx.font = '900 34px Impact, "Arial Black", sans-serif';
    ctx.fillText('INKWELL ISLE I — BOSS SELECT & TEST MODE', WORLD_W / 2, py + 44);

    // Invincibility Checkbox + Mode Selector Row
    const invX = px + 36;
    const invY = py + 66;
    ctx.fillStyle = state.testInvincible ? '#2b8a3e' : '#dcd0b4';
    ctx.strokeStyle = '#1b1410';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(invX, invY, 260, 42, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff8ea';
    ctx.fillRect(invX + 12, invY + 9, 24, 24);
    ctx.strokeRect(invX + 12, invY + 9, 24, 24);
    if (state.testInvincible) {
      ctx.fillStyle = '#1b1410';
      ctx.font = '900 20px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('✓', invX + 24, invY + 28);
    }
    ctx.fillStyle = state.testInvincible ? '#fff8ea' : '#1b1410';
    ctx.font = '900 17px Impact, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('INVINCIBLE (GOD MODE)', invX + 46, invY + 27);
    addHitbox('bs_invincible_cb', invX, invY, 260, 42, () => actions.toggleInvincible());

    drawButton('bs_unlock_gear', invX + 274, invY, 210, 42, 'UNLOCK ALL GEAR', '#e2c578', '#1b1410', () => actions.unlockAllGearForTest(), false, 15);

    const modes = ['SIMPLE', 'REGULAR', 'EXPERT'];
    modes.forEach((m, idx) => {
      const mx = px + pw - 420 + idx * 130;
      const active = state.difficultyKey === m;
      drawButton(`bs_mode_${m}`, mx, invY, 120, 42, m, active ? '#cf4127' : '#d7cab0', active ? '#fff8ea' : '#1b1410', () => {
        state.difficultyKey = m;
        actions.playSwap();
      }, false, 16);
    });

    const entries = [
      { id: 'veggies', kind: 'boss', title: 'BOTANIC PANIC!', sub: 'The Root Pack (Sal / Ollie / Chauncey)', tag: 'GROUND' },
      { id: 'slime', kind: 'boss', title: 'RUSE OF AN OOZE', sub: 'Goopy Le Grande (Small / Big / Tombstone)', tag: 'GROUND' },
      { id: 'frogs', kind: 'boss', title: 'CLIP JOINT CALAMITY', sub: 'Ribby & Croaks (Boxers / Fan / Slot Machine)', tag: 'GROUND' },
      { id: 'blimp', kind: 'boss', title: "THREATIN' ZEPPELIN", sub: 'Hilda Berg (Blimp / Constellations / Moon)', tag: 'PLANE' },
      { id: 'flower', kind: 'boss', title: 'FLORAL FURY', sub: 'Cagney Carnation (Seeds / Vine Platforms)', tag: 'GROUND' },
      { id: 'forest_follies', kind: 'boss', title: 'FOREST FOLLIES', sub: "Run 'n' Gun Stage 1-1 (5 Coins)", tag: 'RUN N GUN' },
      { id: 'treetop_trouble', kind: 'boss', title: 'TREETOP TROUBLE', sub: "Run 'n' Gun Stage 1-2 (5 Coins)", tag: 'RUN N GUN' },
      { id: 'mausoleum_1', kind: 'boss', title: 'MAUSOLEUM I', sub: 'Spectre Syndicate — Super Art I Challenge', tag: 'PARRY' },
      { id: 'tutorial', kind: 'boss', title: 'TUTORIAL STUDIO', sub: "Elder Kettle's Studio (1 Coin + Training)", tag: 'TRAINING' },
      { id: 'shop', kind: 'shop', title: "PORKRIND'S EMPORIUM", sub: '4-Slot Shop — Buy Weapons & Charms', tag: 'SHOP' },
    ];
    const selIdx = clamp(state.ui?.bossSelectIdx ?? 0, 0, entries.length - 1);

    entries.forEach((ent, idx) => {
      const rowY = py + 118 + idx * 45;
      const rowX = px + 36;
      const rowW = pw - 72;
      const selected = idx === selIdx;
      const bDef = BOSS_DEFS[ent.id];
      const hpVal = bDef && bDef.mode !== 'run_and_gun' ? (bDef.hpByMode?.[state.difficultyKey] ?? bDef.hpByMode?.REGULAR ?? '') : '';

      ctx.fillStyle = selected ? '#cf4127' : (idx % 2 === 0 ? 'rgba(27,20,16,0.08)' : 'rgba(27,20,16,0.03)');
      ctx.strokeStyle = selected ? '#1b1410' : 'rgba(27,20,16,0.22)';
      ctx.lineWidth = selected ? 3 : 1.5;
      ctx.beginPath();
      ctx.roundRect(rowX, rowY, rowW, 40, 9);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = selected ? '#fff8ea' : '#1b1410';
      ctx.font = '900 16px Impact, sans-serif';
      ctx.fillText(ent.title, rowX + 14, rowY + 18);
      ctx.fillStyle = selected ? '#ffe9c4' : '#4a3d31';
      ctx.font = '700 12px "Trebuchet MS", sans-serif';
      ctx.fillText(ent.sub, rowX + 14, rowY + 34);

      ctx.textAlign = 'right';
      ctx.fillStyle = selected ? '#fff8ea' : '#1b1410';
      ctx.font = '900 14px Impact, sans-serif';
      const rightInfo = hpVal ? `${ent.tag}  •  HP: ${hpVal}` : ent.tag;
      ctx.fillText(rightInfo, rowX + rowW - 122, rowY + 25);

      drawButton(`bs_go_${ent.id}`, rowX + rowW - 106, rowY + 5, 92, 30, ent.kind === 'shop' ? 'OPEN' : 'PLAY!', '#ffce54', '#1b1410', () => {
        if (state.ui) state.ui.bossSelectIdx = idx;
        if (ent.kind === 'shop') actions.openShopDirectly();
        else actions.launchBattle(ent.id, state.difficultyKey);
      }, false, 14);

      addHitbox(`bs_row_${ent.id}`, rowX, rowY, rowW - 115, 40, () => {
        if (state.ui && state.ui.bossSelectIdx === idx) {
          if (ent.kind === 'shop') actions.openShopDirectly();
          else actions.launchBattle(ent.id, state.difficultyKey);
        } else if (state.ui) {
          state.ui.bossSelectIdx = idx;
          actions.playSwap();
        }
      });
    });

    ctx.restore();
    drawBottomRightLegend('FIGHT / OPEN', 'Z', () => {
      const ent = entries[selIdx];
      if (ent.kind === 'shop') actions.openShopDirectly();
      else actions.launchBattle(ent.id, state.difficultyKey);
    }, 'BACK', 'ESC', () => actions.closeBossSelect());
  }

  function drawSaveMenuModal() {
    ctx.fillStyle = '#1b1410';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    const sp = state.sprites;
    if (sp && sp.ready && sp.animations['title_assets.title_screen_background']) {
      drawSpriteLayer(ctx, sp, 'title_assets.title_screen_background', 0, 0, 0, WORLD_W, WORLD_H, { alpha: 0.25 });
    }

    const pw = 960;
    const ph = 590;
    const px = (WORLD_W - pw) / 2;
    const py = (WORLD_H - ph) / 2;
    ctx.save();
    ctx.fillStyle = '#f3e5c7';
    ctx.strokeStyle = '#1b1410';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 18);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#b41f21';
    ctx.font = '900 34px Impact, "Arial Black", sans-serif';
    ctx.fillText('OFFLINE SAVE SLOTS & FILE BACKUP', WORLD_W / 2, py + 48);

    ctx.fillStyle = '#4a3d31';
    ctx.font = '700 15px "Trebuchet MS", sans-serif';
    ctx.fillText('Progress auto-saves locally to your browser and can be exported/imported as a .json file offline.', WORLD_W / 2, py + 76);

    const store = state.ui?.saveSlotsCache || { activeSlot: state.activeSlot || 0, slots: [state.save, null, null] };
    const activeSlot = state.activeSlot ?? store.activeSlot ?? 0;

    for (let i = 0; i < 3; i++) {
      const slotData = i === activeSlot ? state.save : (store.slots && store.slots[i]);
      const cardX = px + 36;
      const cardY = py + 104 + i * 116;
      const cardW = pw - 72;
      const cardH = 100;
      const isAct = i === activeSlot;

      ctx.fillStyle = isAct ? '#fff7df' : '#e6d6b5';
      ctx.strokeStyle = isAct ? '#cf4127' : '#1b1410';
      ctx.lineWidth = isAct ? 4 : 2.5;
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = isAct ? '#cf4127' : '#1b1410';
      ctx.font = '900 22px Impact, sans-serif';
      ctx.fillText(`SAVE SLOT ${i + 1}${isAct ? '  ★ ACTIVE' : ''}`, cardX + 20, cardY + 34);

      if (slotData && (slotData.seenIntro || Object.keys(slotData.completedLevels || {}).length > 0 || (slotData.coins || 0) > 0 || slotData.updatedAt)) {
        const contracts = Object.values(slotData.completedLevels || {}).filter((c) => c.contract).length;
        const weapons = (slotData.ownedWeapons || ['peashot']).length;
        const charms = Math.max(0, (slotData.ownedCharms || ['none']).length - 1);
        const isleLbl = String(slotData.currentIsle || 'isle1').toUpperCase();
        const tsLbl = slotData.updatedAt ? new Date(slotData.updatedAt).toLocaleString() : 'Unsaved';
        ctx.fillStyle = '#1b1410';
        ctx.font = '800 15px "Trebuchet MS", sans-serif';
        ctx.fillText(`CONTRACTS: ${contracts}/17   •   COINS: ${slotData.coins || 0}c   •   ISLE: ${isleLbl}   •   GEAR: ${weapons}W / ${charms}C`, cardX + 20, cardY + 62);
        ctx.fillStyle = '#5c4d3e';
        ctx.font = '700 12px "Trebuchet MS", sans-serif';
        ctx.fillText(`LAST SAVED: ${tsLbl}`, cardX + 20, cardY + 84);
      } else {
        ctx.fillStyle = '#6c5d4e';
        ctx.font = '700 16px "Trebuchet MS", sans-serif';
        ctx.fillText('EMPTY SAVE SLOT — Select to start or import a backup here.', cardX + 20, cardY + 64);
      }

      drawButton(
        `save_slot_load_${i}`,
        cardX + cardW - 230,
        cardY + 26,
        118,
        46,
        isAct ? 'ACTIVE' : 'LOAD SLOT',
        isAct ? '#73e67e' : '#ffce54',
        '#1b1410',
        () => actions.selectSaveSlot(i),
        false,
        15
      );
      drawButton(
        `save_slot_clear_${i}`,
        cardX + cardW - 102,
        cardY + 26,
        84,
        46,
        'CLEAR',
        '#d96c5b',
        '#fff8ea',
        () => actions.clearSaveSlot(i),
        false,
        14
      );
    }

    const actY = py + 474;
    drawButton('save_now_btn', px + 36, actY, 276, 56, `SAVE NOW (SLOT ${activeSlot + 1})`, '#2b8a3e', '#fff8ea', () => actions.quickSaveNow(), false, 18);
    drawButton('save_export_btn', px + 332, actY, 286, 56, 'EXPORT SAVE (.JSON)', '#3b73b9', '#fff8ea', () => actions.exportSaveFile(), false, 18);
    drawButton('save_import_btn', px + 638, actY, 286, 56, 'IMPORT SAVE (.JSON)', '#d9822b', '#fff8ea', () => actions.triggerImportSaveFile(), false, 18);

    ctx.restore();
    drawBottomRightLegend('SAVE NOW', 'Z', () => actions.quickSaveNow(), 'BACK', 'ESC', () => actions.closeSaveMenu());
  }

  function render(canvasScale, hudPadLeftWorld) {
    uiHitboxes = [];
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.save();
    ctx.scale(canvasScale, canvasScale);

    if (state.shakeTime > 0 && state.shakeAmp > 0) {
      ctx.translate((Math.random() * 2 - 1) * state.shakeAmp, (Math.random() * 2 - 1) * state.shakeAmp);
    }

    if (state.packLoading) {
      drawPackLoadingOverlay();
      drawFilmGrainAndVignette();
      ctx.restore();
      return;
    }

    switch (state.screen) {
      case 'title':
        drawTitleScreen();
        break;
      case 'boss_select':
        drawBossSelectModal();
        break;
      case 'save_menu':
        drawSaveMenuModal();
        break;
      case 'story_intro':
        drawStorybookCutscene(INTRO_PAGES, state.storyIdx, actions.nextIntroPage, actions.finishIntro, false);
        break;
      case 'house':
        drawKettleHouse();
        break;
      case 'map':
        drawOverworldMap();
        break;
      case 'difficulty':
        drawDifficultyModal();
        break;
      case 'shop':
        drawShopScreen();
        break;
      case 'equip':
        drawEquipScreen();
        break;
      case 'devil_choice':
        drawDevilChoice();
        break;
      case 'story_bad':
        drawStorybookCutscene(BAD_ENDING_PAGES, state.storyIdx, actions.nextBadPage, actions.finishEnding, true);
        break;
      case 'story_outro':
        drawStorybookCutscene(OUTRO_PAGES, state.storyIdx, actions.nextOutroPage, actions.finishEnding, false);
        break;
      case 'diceboard':
        drawDiceBoardScreen();
        break;
      case 'gameover':
        drawGameOverScreen();
        break;
      case 'win':
        drawWinScreen();
        break;
      default: {
        drawBattleBackground(state.boss.def.theme);
        drawBossSprite();
        drawVeggieMidgroundFence();
        drawBattlePlayer();
        drawPresentationTrails();
        drawProjectilesAndEffects();
        drawBattleForeground();
        drawBattleHUD(hudPadLeftWorld);
        if (state.screen === 'intro') drawIntroOverlay();
        if (state.screen === 'knockout') drawKnockoutOverlay();
        if (state.screen === 'paused') drawPauseOverlay();
        break;
      }
    }

    drawFilmGrainAndVignette();
    if (state.ui?.saveToastTimer > 0 && state.ui?.saveToastMsg) {
      ctx.save();
      ctx.globalAlpha = clamp(state.ui.saveToastTimer / 0.4, 0, 1);
      ctx.fillStyle = '#2b8a3e';
      ctx.strokeStyle = '#1b1410';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(WORLD_W / 2 - 175, 16, 350, 40, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff8ea';
      ctx.font = '900 18px Impact, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(state.ui.saveToastMsg, WORLD_W / 2, 37);
      ctx.restore();
    }

    drawIrisWipe();
    ctx.restore();
  }

  function hitTest(worldX, worldY) {
    if (state.packLoading) return false;
    for (let i = uiHitboxes.length - 1; i >= 0; i--) {
      const hb = uiHitboxes[i];
      if (worldX >= hb.x && worldX <= hb.x + hb.w && worldY >= hb.y && worldY <= hb.y + hb.h) {
        hb.onClick();
        return true;
      }
    }
    return false;
  }

  return { render, hitTest };
}

    return { createRenderer };
  })();

  // ===== MODULE: rebuiltGame =====
  __mods['rebuiltGame'] = (function() {
/**
 * Cuphead 1:1 Campaign Recreation (Mobile-Compatible ES Module)
 * Entrypoint exporting mount(containerEl), unmount(), and default { mount, unmount }.
 */

const { WORLD_W, WORLD_H, FIXED_DT, MAP_CONST, PLAYER_CONST, GRADES, WEAPONS, SUPERS, CHARMS, clamp, lerp, } = __mods['constants'];
const { INTRO_PAGES, ELDER_KETTLE_LINES, KING_DICE_MISSING_CONTRACTS, KING_DICE_ALL_CONTRACTS, BAD_ENDING_PAGES, OUTRO_PAGES, SHOP_ITEM_POOL, DEFAULT_SHOP_SLOTS, createDefaultSave, loadSave, writeSave, loadSaveSlots, getActiveSlotIndex, setActiveSlotIndex, deleteSaveSlot, exportSaveJson, parseImportedSaveJson, } = __mods['storyData'];
const { MAPS, getIsleContractStats, hasAllWorldContracts, isMapPointWalkable, resolveMapMove, } = __mods['mapData'];
const { BOSS_DEFS } = __mods['bossRoster'];
const { createSfxEngine } = __mods['sfx'];
const { createCombatHelpers } = __mods['combatEngine'];
const { createRenderer } = __mods['renderer'];
const { createAssetPackManager, createSpriteAnimators, getPacksForState, stepAllAnimators, } = __mods['spriteSystem'];
let activeInstance = null;

function buildStyles() {
  return `
    .ch-root {
      position: relative;
      width: 100%;
      height: 100%;
      min-height: 360px;
      background: #020202;
      overflow: hidden;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      -webkit-touch-callout: none;
      font-family: "Trebuchet MS", "Arial Black", Impact, sans-serif;
    }
    .ch-stage {
      position: relative;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #020202;
    }
    .ch-canvas {
      display: block;
      touch-action: none;
      box-shadow: 0 10px 36px rgba(0, 0, 0, 0.65);
      background: #000;
      outline: none;
    }
    .ch-topbar {
      position: absolute;
      top: 8px;
      right: 10px;
      display: flex;
      gap: 6px;
      z-index: 20;
      pointer-events: auto;
    }
    .ch-topbtn {
      appearance: none;
      border: 2px solid #1b1410;
      background: rgba(246, 232, 198, 0.92);
      color: #1b1410;
      font-family: inherit;
      font-weight: 800;
      font-size: 11px;
      letter-spacing: 0.6px;
      padding: 5px 9px;
      border-radius: 999px;
      cursor: pointer;
      box-shadow: 0 2px 0 #1b1410;
      touch-action: manipulation;
    }
    .ch-topbtn.is-active {
      background: #f5c342;
    }
    .ch-topbtn:active {
      transform: translateY(1px);
    }
    .ch-invinc-label {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      border: 2px solid #1b1410;
      background: rgba(246, 232, 198, 0.92);
      color: #1b1410;
      font-family: inherit;
      font-weight: 800;
      font-size: 11px;
      letter-spacing: 0.4px;
      padding: 4px 9px;
      border-radius: 999px;
      cursor: pointer;
      box-shadow: 0 2px 0 #1b1410;
      user-select: none;
    }
    .ch-invinc-label.is-active {
      background: #73e67e;
    }
    .ch-invinc-label input {
      margin: 0;
      cursor: pointer;
    }
    .ch-touch-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 15;
      display: none;
    }
    .ch-root.ch-touch-on .ch-touch-layer {
      display: block;
    }
    .ch-dpad-zone {
      position: absolute;
      left: max(12px, env(safe-area-inset-left));
      bottom: max(14px, env(safe-area-inset-bottom));
      width: 156px;
      height: 156px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-template-rows: repeat(3, 1fr);
      gap: 5px;
      pointer-events: auto;
      touch-action: none;
    }
    .ch-dpad-btn {
      appearance: none;
      border-radius: 12px;
      border: 3px solid #1b1410;
      background: #f5e6c4;
      color: #1b1410;
      font-family: inherit;
      font-weight: 900;
      font-size: 18px;
      line-height: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 3px 0 #1b1410, 0 5px 10px rgba(0, 0, 0, 0.45);
      opacity: 0.88;
      cursor: pointer;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      padding: 0;
    }
    .ch-dpad-btn.is-diag {
      background: #e2cda0;
      font-size: 16px;
    }
    .ch-dpad-btn.is-down {
      background: #ffb347;
      transform: translateY(2px) scale(0.95);
      opacity: 1;
      filter: brightness(1.06);
    }
    .ch-dpad-hub {
      border-radius: 50%;
      border: 2px dashed rgba(246, 232, 198, 0.32);
      background: rgba(27, 20, 16, 0.35);
      margin: 6px;
      pointer-events: none;
    }
    .ch-btn-pad {
      position: absolute;
      right: max(12px, env(safe-area-inset-right));
      bottom: max(14px, env(safe-area-inset-bottom));
      width: 214px;
      height: 208px;
      pointer-events: none;
    }
    .ch-tbtn {
      position: absolute;
      pointer-events: auto;
      touch-action: none;
      border-radius: 50%;
      border: 3px solid #1b1410;
      color: #1b1410;
      font-family: inherit;
      font-weight: 900;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      line-height: 1;
      box-shadow: 0 3px 0 #1b1410, 0 6px 12px rgba(0, 0, 0, 0.45);
      opacity: 0.85;
      cursor: pointer;
    }
    .ch-tbtn span {
      font-size: 9px;
      opacity: 0.78;
      margin-top: 2px;
    }
    .ch-tbtn.is-down {
      transform: translateY(2px) scale(0.95);
      opacity: 1;
      filter: brightness(1.08);
    }
    .ch-tbtn.is-hidden {
      display: none;
    }
    .ch-tbtn-jump {
      right: 68px;
      bottom: 6px;
      width: 68px;
      height: 68px;
      background: #f5d882;
      font-size: 13px;
    }
    .ch-tbtn-shoot {
      right: 0;
      bottom: 44px;
      width: 68px;
      height: 68px;
      background: #ff6b6b;
      color: #fff8eb;
      font-size: 12px;
    }
    .ch-tbtn-dash {
      right: 136px;
      bottom: 42px;
      width: 58px;
      height: 58px;
      background: #73d6ff;
      font-size: 11px;
    }
    .ch-tbtn-ex {
      right: 74px;
      bottom: 94px;
      width: 60px;
      height: 60px;
      background: #b8a99a;
      font-size: 12px;
    }
    .ch-tbtn-ex.is-ready {
      background: #7cd4ff;
    }
    .ch-tbtn-ex.is-super {
      background: linear-gradient(135deg, #ffe26b, #ff9933);
      animation: chPulse 0.7s infinite alternate;
    }
    .ch-tbtn-lock {
      right: 146px;
      bottom: 112px;
      width: 48px;
      height: 48px;
      background: #e5d8bd;
      font-size: 10px;
    }
    .ch-tbtn-lock.is-active {
      background: #ffb347;
    }
    .ch-tbtn-swap {
      right: 4px;
      bottom: 120px;
      width: 52px;
      height: 36px;
      border-radius: 14px;
      background: #f6e8c6;
      font-size: 10px;
    }
    .ch-tbtn-auto {
      right: 4px;
      bottom: 0;
      width: 56px;
      height: 30px;
      border-radius: 12px;
      background: #e0d3b6;
      font-size: 10px;
    }
    .ch-tbtn-auto.is-active {
      background: #73e67e;
    }
    .ch-tbtn-esc {
      right: 142px;
      bottom: 168px;
      width: 54px;
      height: 34px;
      border-radius: 12px;
      background: #f2c0b8;
      font-size: 11px;
    }
    @keyframes chPulse {
      from { transform: scale(1); }
      to { transform: scale(1.07); }
    }
    @media (max-width: 640px) {
      .ch-dpad-zone {
        width: 132px;
        height: 132px;
        gap: 4px;
      }
      .ch-dpad-btn {
        font-size: 15px;
      }
      .ch-dpad-btn.is-diag {
        font-size: 14px;
      }
      .ch-btn-pad {
        transform: scale(0.88);
        transform-origin: bottom right;
      }
    }
    @media (max-height: 460px) {
      .ch-dpad-zone {
        width: 112px;
        height: 112px;
        gap: 3px;
        left: max(6px, env(safe-area-inset-left));
        bottom: max(6px, env(safe-area-inset-bottom));
        opacity: 0.82;
      }
      .ch-dpad-btn {
        font-size: 13px;
        border-radius: 9px;
      }
      .ch-dpad-btn.is-diag {
        font-size: 12px;
      }
      .ch-btn-pad {
        right: max(6px, env(safe-area-inset-right));
        bottom: max(6px, env(safe-area-inset-bottom));
        transform: scale(0.76);
        transform-origin: bottom right;
      }
    }
  `;
}

function mount(containerEl, options = {}) {
  if (!containerEl || typeof containerEl.appendChild !== 'function') {
    throw new Error('rebuiltGame.mount(containerEl) requires a valid DOM container element.');
  }
  if (activeInstance) {
    unmount();
  }

  const cleanups = [];
  let destroyed = false;
  let rafId = 0;

  function listen(target, type, fn, opts) {
    target.addEventListener(type, fn, opts);
    cleanups.push(() => target.removeEventListener(type, fn, opts));
  }

  const root = document.createElement('div');
  root.className = 'ch-root';

  const styleEl = document.createElement('style');
  styleEl.setAttribute('data-ch-rebuilt', '1');
  styleEl.textContent = buildStyles();
  root.appendChild(styleEl);

  const stage = document.createElement('div');
  stage.className = 'ch-stage';
  root.appendChild(stage);

  const canvas = document.createElement('canvas');
  canvas.className = 'ch-canvas';
  canvas.tabIndex = 0;
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  const sfx = createSfxEngine();

  // Top-right compact utility bar
  const topbar = document.createElement('div');
  topbar.className = 'ch-topbar';
  const invincLabel = document.createElement('label');
  invincLabel.className = 'ch-invinc-label';
  const invincCheckbox = document.createElement('input');
  invincCheckbox.type = 'checkbox';
  invincCheckbox.setAttribute('data-ch-invincible', '1');
  invincLabel.appendChild(invincCheckbox);
  invincLabel.appendChild(document.createTextNode('INVINCIBLE'));
  const btnSave = document.createElement('button');
  btnSave.type = 'button';
  btnSave.className = 'ch-topbtn';
  btnSave.textContent = 'SAVE';
  const btnBosses = document.createElement('button');
  btnBosses.type = 'button';
  btnBosses.className = 'ch-topbtn';
  btnBosses.textContent = 'BOSSES';
  const btnEquip = document.createElement('button');
  btnEquip.type = 'button';
  btnEquip.className = 'ch-topbtn';
  btnEquip.textContent = 'EQUIP';
  const btnPad = document.createElement('button');
  btnPad.type = 'button';
  btnPad.className = 'ch-topbtn';
  btnPad.textContent = 'PAD';
  const btnSfx = document.createElement('button');
  btnSfx.type = 'button';
  btnSfx.className = 'ch-topbtn is-active';
  btnSfx.textContent = 'SFX ON';
  const btnPause = document.createElement('button');
  btnPause.type = 'button';
  btnPause.className = 'ch-topbtn';
  btnPause.textContent = 'PAUSE';
  const fileImportInput = document.createElement('input');
  fileImportInput.type = 'file';
  fileImportInput.accept = '.json,application/json';
  fileImportInput.style.display = 'none';
  root.appendChild(fileImportInput);

  topbar.appendChild(invincLabel);
  topbar.appendChild(btnSave);
  topbar.appendChild(btnBosses);
  topbar.appendChild(btnEquip);
  topbar.appendChild(btnPad);
  topbar.appendChild(btnSfx);
  topbar.appendChild(btnPause);
  root.appendChild(topbar);

  // Touch Controls Overlay (8-Direction Button Pad + Action Buttons + ESC)
  const touchLayer = document.createElement('div');
  touchLayer.className = 'ch-touch-layer';

  const dpadZone = document.createElement('div');
  dpadZone.className = 'ch-dpad-zone';
  const dpadBtns = [];
  const dpadSpecs = [
    { dir: 'nw', dx: -1, dy: -1, label: '↖', aria: 'Up-Left', diag: true },
    { dir: 'n',  dx:  0, dy: -1, label: '▲', aria: 'Up', diag: false },
    { dir: 'ne', dx:  1, dy: -1, label: '↗', aria: 'Up-Right', diag: true },
    { dir: 'w',  dx: -1, dy:  0, label: '◀', aria: 'Left', diag: false },
    { hub: true },
    { dir: 'e',  dx:  1, dy:  0, label: '▶', aria: 'Right', diag: false },
    { dir: 'sw', dx: -1, dy:  1, label: '↙', aria: 'Down-Left', diag: true },
    { dir: 's',  dx:  0, dy:  1, label: '▼', aria: 'Down', diag: false },
    { dir: 'se', dx:  1, dy:  1, label: '↘', aria: 'Down-Right', diag: true },
  ];
  for (const spec of dpadSpecs) {
    if (spec.hub) {
      const hub = document.createElement('div');
      hub.className = 'ch-dpad-hub';
      dpadZone.appendChild(hub);
    } else {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = spec.diag ? 'ch-dpad-btn is-diag' : 'ch-dpad-btn';
      btn.textContent = spec.label;
      btn.setAttribute('aria-label', spec.aria);
      btn.dataset.dpadDir = spec.dir;
      btn.dataset.dx = String(spec.dx);
      btn.dataset.dy = String(spec.dy);
      dpadZone.appendChild(btn);
      dpadBtns.push(btn);
    }
  }
  touchLayer.appendChild(dpadZone);

  const btnPadEl = document.createElement('div');
  btnPadEl.className = 'ch-btn-pad';
  function makeTouchBtn(cls, label, sub = '') {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ch-tbtn ${cls}`;
    b.innerHTML = sub ? `${label}<span>${sub}</span>` : label;
    btnPadEl.appendChild(b);
    return b;
  }
  const tJump = makeTouchBtn('ch-tbtn-jump', 'JUMP', 'PARRY');
  const tShoot = makeTouchBtn('ch-tbtn-shoot', 'SHOOT');
  const tDash = makeTouchBtn('ch-tbtn-dash', 'DASH');
  const tEx = makeTouchBtn('ch-tbtn-ex', 'EX');
  const tLock = makeTouchBtn('ch-tbtn-lock', 'LOCK');
  const tSwap = makeTouchBtn('ch-tbtn-swap', 'SWAP');
  const tAuto = makeTouchBtn('ch-tbtn-auto', 'AUTO');
  const tEsc = makeTouchBtn('ch-tbtn-esc', 'ESC');
  touchLayer.appendChild(btnPadEl);
  root.appendChild(touchLayer);
  containerEl.appendChild(root);

  const isTouchLike =
    (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches) ||
    'ontouchstart' in window ||
    window.innerWidth < 900;
  let touchVisible = !!isTouchLike;

  // Input state
  const keysDown = new Set();
  const pendingPress = { jump: false, dash: false, ex: false, swap: false, pause: false, navUp: false, navDown: false, navLeft: false, navRight: false };
  const touchState = {
    dpadX: 0,
    dpadY: 0,
    escDown: false,
    jumpDown: false,
    shootDown: false,
    dashDown: false,
    exDown: false,
    lockToggle: false,
    autoFire: touchVisible,
  };
  let mouseShootDown = false;
  let prevRawJump = false;
  let prevRawDash = false;
  let prevRawEx = false;
  let prevRawSwap = false;
  let prevRawPause = false;

  // Campaign & Game State
  const initialSave = loadSave();
  const state = {
    screen: 'title',
    activeSlot: getActiveSlotIndex(),
    save: initialSave,
    difficultyKey: 'REGULAR',
    testInvincible: false,
    storyIdx: 0,
    pendingBossId: 'veggies',
    currentBossId: 'veggies',
    mapDialogue: null,
    nearbyNode: null,
    mapPlayer: {
      x: initialSave.playerPos?.x ?? MAPS[initialSave.currentIsle || 'isle1'].spawn.x,
      y: initialSave.playerPos?.y ?? MAPS[initialSave.currentIsle || 'isle1'].spawn.y,
      vx: 0,
      vy: 0,
      lookX: 1,
      dirName: 'down',
      moving: false,
    },
    introTimer: 0,
    knockoutTimer: 0,
    hitstop: 0,
    shakeTime: 0,
    shakeAmp: 0,
    bgTime: 0,
    boss: null,
    platforms: [],
    player: null,
    bullets: [],
    enemyBullets: [],
    homingMinions: [],
    ghosts: [],
    particles: [],
    floatingTexts: [],
    radishPending: false,
    radishSpawned: false,
    diceBoard: null,
    returnToDiceBoard: null,
    scoring: { time: 0, goalTime: 120, numTimesHit: 0, numParries: 0, superMeterUsed: 0, totalBossHP: 1000, totalDamageDealt: 0 },
    hud: { hpPulseTimer: 0, cardFillVisual: [0, 0, 0, 0, 0], weaponPopupTimer: 0, weaponPopupY: -80, weaponPopupName: '' },
    gameOver: { bossName: '', bossColor: '#be854c', quote: '', progress: 0, animT: 0, phaseTicks: [] },
    winScreen: { elapsed: 0, grade: 'B+', scorePct: 0, timeScore: 0, hpBonus: 3, parries: 0, superUsed: 0, stars: 2, bgAngle: 0, bgFrameAccum: 0, bgSpeed: 50 },
    ui: {
      iris: { active: false, phase: 'idle', t: 0, dur: 0.45, onMid: null },
      pauseIdx: 0,
      shopIdx: 0,
      prevAx: 0,
      prevAy: 0,
      navHoldDirX: 0,
      navHoldDirY: 0,
      navHoldTimer: 0,
      storyPrevIdx: 0,
      storyFadeT: 1,
      squashX: 1,
      squashY: 1,
      squashT: 0,
      prevGrounded: true,
      prevDash: 'ready',
      prevFireCd: 0,
      prevParry: 'ready',
      runDustAccum: 0,
      trails: [],
      mapCamX: 0,
      mapCamY: 0,
      mapDustAccum: 0,
      mapDust: [],
      equipView: 'main',
      equipSlotIdx: 0,
      equipPickerIdx: 0,
      equipWorldTab: 0,
      bossSelectIdx: 0,
      prevScreen: 'title',
      saveToastTimer: 0,
      saveToastMsg: '',
      saveSlotsCache: loadSaveSlots(),
    },
    sprites: {
      ready: false,
      loaded: 0,
      total: 0,
      error: null,
      manifest: null,
      animations: {},
      animators: createSpriteAnimators(),
    },
    packLoading: false,
    packLoadingName: '',
    packLoadDone: 0,
    packLoadTotal: 0,
  };

  let packManager = null;
  let packSyncSeq = 0;

  function ensureActivePacks() {
    if (!packManager || !state.sprites.ready) return;
    const activeBossDef = state.screen === 'difficulty'
      ? (BOSS_DEFS[state.pendingBossId] || state.boss?.def)
      : (state.boss?.def || BOSS_DEFS[state.pendingBossId]);
    const needed = getPacksForState(state, state.screen, activeBossDef);
    const missing = needed.filter((id) => !packManager.hasPack(id));
    if (missing.length === 0) {
      state.packLoading = false;
      state.packLoadDone = 0;
      state.packLoadTotal = 0;
      return;
    }
    const seq = ++packSyncSeq;
    state.packLoading = true;
    state.packLoadingName = missing.join(', ');
    state.packLoadDone = 0;
    state.packLoadTotal = 0;
    packManager.ensurePacks(missing, (done, total, packId) => {
      if (!destroyed && seq === packSyncSeq) {
        state.packLoadDone = done;
        state.packLoadTotal = total;
        state.packLoadingName = packId || missing.join(', ');
      }
    })
      .then(() => {
        if (!destroyed && seq === packSyncSeq) {
          state.packLoading = false;
          state.packLoadingName = '';
        }
      })
      .catch((err) => {
        console.warn('[rebuiltGame] Scene pack load warning:', err);
        if (!destroyed && seq === packSyncSeq) {
          state.packLoading = false;
          state.packLoadingName = '';
        }
      });
  }

  let canvasScale = 1;
  let hudPadLeftWorld = 0;

  function updateHudTouchOffset() {
    if (!touchVisible || state.screen !== 'playing') {
      hudPadLeftWorld = 0;
      return;
    }
    const cr = canvas.getBoundingClientRect();
    const sr = dpadZone.getBoundingClientRect();
    if (cr.width > 0 && sr.width > 0 && sr.top < cr.bottom - 6 && sr.right > cr.left) {
      hudPadLeftWorld = Math.min(240, ((sr.right - cr.left) / cr.width) * WORLD_W + 14);
    } else {
      hudPadLeftWorld = 0;
    }
  }

  function syncUIState() {
    const showPad = touchVisible && state.screen !== 'title' && state.screen !== 'intro' && state.screen !== 'knockout';
    root.classList.toggle('ch-touch-on', showPad);
    btnPad.classList.toggle('is-active', touchVisible);
    btnPad.textContent = touchVisible ? 'PAD ON' : 'PAD OFF';
    invincCheckbox.checked = !!state.testInvincible;
    invincLabel.classList.toggle('is-active', !!state.testInvincible);
    btnSave.classList.toggle('is-active', state.screen === 'save_menu');
    btnBosses.classList.toggle('is-active', state.screen === 'boss_select');
    btnEquip.style.display = state.screen === 'map' || state.screen === 'equip' ? 'inline-block' : 'none';
    btnPause.style.display = state.screen === 'playing' || state.screen === 'paused' ? 'inline-block' : 'none';
    btnPause.textContent = state.screen === 'paused' ? 'RESUME' : 'PAUSE';

    const inBattle = state.screen === 'playing';
    const onMap = state.screen === 'map';
    const onDice = state.screen === 'diceboard';
    const isPlane = state.player && state.player.isPlane;
    tJump.innerHTML = inBattle
      ? 'JUMP<span>PARRY</span>'
      : onMap
        ? 'ENTER<span>ACTION</span>'
        : onDice
          ? 'ROLL<span>DIE</span>'
          : 'OK<span>SELECT</span>';
    tDash.innerHTML = isPlane ? 'SHRINK' : 'DASH';
    tShoot.classList.toggle('is-hidden', !inBattle);
    tDash.classList.toggle('is-hidden', !inBattle);
    tEx.classList.toggle('is-hidden', !inBattle);
    tLock.classList.toggle('is-hidden', !inBattle || isPlane);
    tSwap.classList.toggle('is-hidden', !inBattle);
    tAuto.classList.toggle('is-hidden', !inBattle);
    tEsc.classList.remove('is-hidden');

    updateHudTouchOffset();
    ensureActivePacks();
  }

  function layoutCanvas() {
    const rect = stage.getBoundingClientRect();
    const rawW = Math.max(320, rect.width || containerEl.clientWidth || window.innerWidth);
    const rawH = Math.max(200, rect.height || containerEl.clientHeight || window.innerHeight);
    const availW = rawW >= 1100 ? Math.min(rawW, 1366) : rawW;
    const availH = rawH >= 680 ? Math.min(rawH, 768) : rawH;
    let drawW = availW;
    let drawH = (availW * 9) / 16;
    if (drawH > availH) {
      drawH = availH;
      drawW = (availH * 16) / 9;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.style.width = `${Math.floor(drawW)}px`;
    canvas.style.height = `${Math.floor(drawH)}px`;
    canvas.width = Math.max(1, Math.round(drawW * dpr));
    canvas.height = Math.max(1, Math.round(drawH * dpr));
    canvasScale = canvas.width / WORLD_W;
    updateHudTouchOffset();
  }

  function onBattleFinished(bossDef, diffKey, grade) {
    const prev = state.save.completedLevels[bossDef.id];
    const effectiveGrade = bossDef.mode === 'run_and_gun' && state.runAndGun && state.runAndGun.totalKills === 0
      ? 'P'
      : grade;
    const isContract = bossDef.mode === 'run_and_gun'
      ? false
      : bossDef.mode === 'mausoleum'
        ? true
        : diffKey !== 'SIMPLE';
    const bestGrade = prev && (prev.bestGrade === 'P' || GRADES.indexOf(prev.bestGrade) > GRADES.indexOf(effectiveGrade))
      ? prev.bestGrade
      : effectiveGrade;

    if (!prev && bossDef.rewardCoins > 0) {
      state.save.coins += bossDef.rewardCoins;
    }
    state.save.completedLevels[bossDef.id] = {
      bestMode: diffKey,
      bestGrade,
      contract: !!(prev?.contract || isContract),
    };
    if (bossDef.mode === 'mausoleum' && bossDef.unlockSuper) {
      if (!state.save.unlockedSupers.includes(bossDef.unlockSuper)) {
        state.save.unlockedSupers.push(bossDef.unlockSuper);
        state.save.equipped.superArt = bossDef.unlockSuper;
      }
      if (!state.save.mausoleumsDone.includes(bossDef.id)) {
        state.save.mausoleumsDone.push(bossDef.id);
      }
    }
    writeSave(state.save);
  }

  const combat = createCombatHelpers(state, sfx, onBattleFinished);

  function triggerIris(onMid, dur = 0.45) {
    if (state.ui.iris.active) {
      if (onMid) onMid();
      return;
    }
    state.ui.iris = { active: true, phase: 'closing', t: 0, dur, onMid };
  }

  function snapMapCamera() {
    const map = MAPS[state.save.currentIsle] || MAPS.isle1;
    const mp = state.mapPlayer;
    if (!isMapPointWalkable(map, mp.x, mp.y)) {
      mp.x = map.spawn.x;
      mp.y = map.spawn.y;
    }
    const mapViewW = WORLD_W / 1.26;
    const mapViewH = WORLD_H / 1.26;
    state.ui.mapCamX = clamp(mp.x - mapViewW / 2, 0, Math.max(0, (map.worldW || WORLD_W) - mapViewW));
    state.ui.mapCamY = clamp(mp.y - mapViewH / 2, 0, Math.max(0, (map.worldH || WORLD_H) - mapViewH));
    state.ui.mapDust = [];
  }

  snapMapCamera();

  const actions = {
    startNewCampaign() {
      triggerIris(() => {
        const keepFree = state.save.freeExplore;
        state.save = createDefaultSave();
        state.save.freeExplore = keepFree;
        writeSave(state.save);
        state.storyIdx = 0;
        state.ui.storyPrevIdx = 0;
        state.ui.storyFadeT = 1;
        state.screen = 'story_intro';
        sfx.pageTurn();
        syncUIState();
      }, 0.36);
    },
    continueCampaign() {
      triggerIris(() => {
        if (!state.save.seenIntro) {
          state.storyIdx = 0;
          state.ui.storyPrevIdx = 0;
          state.ui.storyFadeT = 1;
          state.screen = 'story_intro';
        } else {
          state.mapPlayer.x = state.save.playerPos?.x ?? MAPS[state.save.currentIsle].spawn.x;
          state.mapPlayer.y = state.save.playerPos?.y ?? MAPS[state.save.currentIsle].spawn.y;
          snapMapCamera();
          state.screen = 'map';
        }
        syncUIState();
      }, 0.36);
    },
    toggleFreeExplore() {
      state.save.freeExplore = !state.save.freeExplore;
      writeSave(state.save);
      sfx.swap();
    },
    quickBattle(bossId) {
      triggerIris(() => {
        state.ui.trails = [];
        state.pendingBossId = bossId;
        combat.initEncounter(bossId, { difficultyKey: state.difficultyKey || 'REGULAR' });
        syncUIState();
      }, 0.28);
    },
    toggleInvincible(forceVal = null) {
      state.testInvincible = forceVal !== null ? !!forceVal : !state.testInvincible;
      invincCheckbox.checked = state.testInvincible;
      invincLabel.classList.toggle('is-active', state.testInvincible);
      sfx.swap();
    },
    unlockAllGearForTest() {
      state.save.coins = Math.max(state.save.coins, 50);
      state.save.ownedWeapons = WEAPONS.map((w) => w.id);
      state.save.ownedCharms = CHARMS.map((c) => c.id);
      state.save.unlockedSupers = ['super_beam', 'super_invincible', 'super_ghost'];
      state.save.planeBombUnlocked = true;
      writeSave(state.save);
      sfx.buy();
    },
    openSaveMenu() {
      if (state.screen !== 'save_menu') {
        state.ui.prevScreen = state.screen;
      }
      state.ui.saveSlotsCache = loadSaveSlots();
      state.screen = 'save_menu';
      sfx.swap();
      syncUIState();
    },
    closeSaveMenu() {
      const target = state.ui.prevScreen && state.ui.prevScreen !== 'save_menu' ? state.ui.prevScreen : 'title';
      state.screen = target;
      sfx.swap();
      syncUIState();
    },
    quickSaveNow() {
      if (state.mapPlayer) {
        state.save.playerPos = { x: state.mapPlayer.x, y: state.mapPlayer.y };
      }
      state.save = writeSave(state.save, state.activeSlot);
      state.ui.saveSlotsCache = loadSaveSlots();
      state.ui.saveToastMsg = `SAVED TO SLOT ${state.activeSlot + 1}!`;
      state.ui.saveToastTimer = 2.2;
      sfx.buy();
    },
    selectSaveSlot(slotIdx) {
      const idx = setActiveSlotIndex(slotIdx);
      state.activeSlot = idx;
      state.save = loadSave(idx);
      const map = MAPS[state.save.currentIsle] || MAPS.isle1;
      state.mapPlayer.x = state.save.playerPos?.x ?? map.spawn.x;
      state.mapPlayer.y = state.save.playerPos?.y ?? map.spawn.y;
      snapMapCamera();
      state.ui.saveSlotsCache = loadSaveSlots();
      state.ui.saveToastMsg = `LOADED SLOT ${idx + 1}!`;
      state.ui.saveToastTimer = 2.2;
      sfx.swap();
      syncUIState();
    },
    clearSaveSlot(slotIdx) {
      deleteSaveSlot(slotIdx);
      if (slotIdx === state.activeSlot) {
        state.save = createDefaultSave();
        const map = MAPS.isle1;
        state.mapPlayer.x = map.spawn.x;
        state.mapPlayer.y = map.spawn.y;
        snapMapCamera();
      }
      state.ui.saveSlotsCache = loadSaveSlots();
      state.ui.saveToastMsg = `CLEARED SLOT ${slotIdx + 1}`;
      state.ui.saveToastTimer = 2.0;
      sfx.hit();
      syncUIState();
    },
    exportSaveFile() {
      if (state.mapPlayer) {
        state.save.playerPos = { x: state.mapPlayer.x, y: state.mapPlayer.y };
      }
      state.save = writeSave(state.save, state.activeSlot);
      state.ui.saveSlotsCache = loadSaveSlots();
      const jsonStr = exportSaveJson(state.save, state.activeSlot);
      try {
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cuphead-save-slot-${state.activeSlot + 1}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } catch (_) {}
      state.ui.saveToastMsg = `EXPORTED SLOT ${state.activeSlot + 1} (.JSON)`;
      state.ui.saveToastTimer = 2.4;
      sfx.buy();
    },
    triggerImportSaveFile() {
      fileImportInput.value = '';
      fileImportInput.click();
    },
    openBossSelect() {
      if (state.screen !== 'boss_select') {
        state.ui.prevScreen = state.screen;
      }
      state.screen = 'boss_select';
      sfx.swap();
      syncUIState();
    },
    closeBossSelect() {
      const target = state.ui.prevScreen && state.ui.prevScreen !== 'boss_select' ? state.ui.prevScreen : 'title';
      state.screen = target;
      sfx.swap();
      syncUIState();
    },
    openShopDirectly() {
      triggerIris(() => {
        state.ui.shopIdx = 0;
        state.screen = 'shop';
        syncUIState();
      }, 0.30);
    },
    advanceKettleDialogue() {
      if (state.storyIdx < ELDER_KETTLE_LINES.length) {
        state.storyIdx += 1;
        sfx.pageTurn();
      } else {
        actions.enterTutorial();
      }
    },
    enterTutorial() {
      triggerIris(() => {
        state.save.visitedKettle = true;
        writeSave(state.save);
        state.ui.trails = [];
        state.pendingBossId = 'tutorial';
        combat.initEncounter('tutorial', { difficultyKey: 'REGULAR' });
        syncUIState();
      }, 0.34);
    },
    nextIntroPage() {
      if (state.storyIdx + 1 >= INTRO_PAGES.length) {
        actions.finishIntro();
        return;
      }
      state.ui.storyPrevIdx = state.storyIdx;
      state.ui.storyFadeT = 0;
      state.storyIdx += 1;
      const cue = INTRO_PAGES[state.storyIdx]?.sfx;
      if (cue === 'devil_laugh') sfx.devilLaugh();
      else if (cue === 'dice_roll') sfx.diceRoll();
      else if (cue === 'devil_slam' || cue === 'devil_kick') sfx.devilSlam();
      else sfx.pageTurn();
    },
    finishIntro() {
      triggerIris(() => {
        state.save.seenIntro = true;
        writeSave(state.save);
        state.storyIdx = 0;
        state.ui.storyFadeT = 1;
        state.screen = state.save.visitedKettle ? 'map' : 'house';
        syncUIState();
      }, 0.42);
    },
    exitHouseToIsle1() {
      triggerIris(() => {
        state.save.visitedKettle = true;
        state.save.currentIsle = 'isle1';
        state.mapPlayer.x = MAPS.isle1.spawn.x;
        state.mapPlayer.y = MAPS.isle1.spawn.y;
        state.save.playerPos = { x: state.mapPlayer.x, y: state.mapPlayer.y };
        writeSave(state.save);
        snapMapCamera();
        state.screen = 'map';
        syncUIState();
      }, 0.42);
    },
    jumpToIsle(isleId) {
      const m = MAPS[isleId] || MAPS.isle1;
      state.save.currentIsle = m.id;
      state.mapPlayer.x = m.spawn.x;
      state.mapPlayer.y = m.spawn.y;
      state.save.playerPos = { x: m.spawn.x, y: m.spawn.y };
      writeSave(state.save);
      snapMapCamera();
      sfx.swap();
      syncUIState();
    },
    interactMapNode(node) {
      if (!node) return;
      if (node.kind === 'house') {
        triggerIris(() => {
          state.storyIdx = 0;
          state.screen = 'house';
          syncUIState();
        }, 0.36);
      } else if (node.kind === 'shop') {
        triggerIris(() => {
          state.ui.shopIdx = 0;
          state.screen = 'shop';
          syncUIState();
        }, 0.36);
      } else if (node.kind === 'bridge') {
        actions.jumpToIsle(node.targetIsle);
      } else if (node.kind === 'npc') {
        if (!state.save.npcGiftsClaimed.includes(node.npcId)) {
          state.save.npcGiftsClaimed.push(node.npcId);
          if (node.giftCoins) {
            state.save.coins += node.giftCoins;
            sfx.coin();
          }
          if (node.unlockPlaneBomb) {
            state.save.planeBombUnlocked = true;
            sfx.buy();
          }
          writeSave(state.save);
        }
        state.mapDialogue = { lines: [node.line], idx: 0 };
      } else if (node.kind === 'diehouse') {
        const stats = getIsleContractStats(state.save, node.reqIsle);
        if (!state.save.freeExplore && stats.contracts < stats.total) {
          state.mapDialogue = {
            lines: [
              `King Dice: "Hold it! You only have ${stats.contracts}/${stats.total} Soul Contracts on this Isle!"`,
              'King Dice: "Defeat every boss here on REGULAR difficulty before crossing my Die House!"',
            ],
            idx: 0,
          };
          return;
        }
        actions.jumpToIsle(node.targetIsle);
      } else if (node.kind === 'boss' || node.kind === 'mausoleum' || node.kind === 'run_and_gun') {
        if (node.kind === 'mausoleum' && state.save.mausoleumsDone.includes(node.bossId)) {
          state.mapDialogue = {
            lines: [
              'Legendary Chalice: "Thank you again, brave Cuphead! This Mausoleum is already purified."',
              'You cannot retry a completed Mausoleum.',
            ],
            idx: 0,
          };
          sfx.swap();
          return;
        }
        if (node.bossId === 'kingdice' && !state.save.freeExplore && !hasAllWorldContracts(state.save)) {
          state.mapDialogue = { lines: KING_DICE_MISSING_CONTRACTS, idx: 0 };
          return;
        }
        if (node.bossId === 'devil') {
          if (!state.save.freeExplore && !state.save.completedLevels.kingdice) {
            state.mapDialogue = {
              lines: ['You must defeat King Dice in his Casino before challenging The Devil!'],
              idx: 0,
            };
            return;
          }
          state.screen = 'devil_choice';
          sfx.devilLaugh();
          syncUIState();
          return;
        }
        if (node.bossId === 'kingdice') {
          state.mapDialogue = {
            lines: KING_DICE_ALL_CONTRACTS,
            idx: 0,
            onDone: () => {
              state.pendingBossId = 'kingdice';
              state.difficultyKey = 'REGULAR';
              state.screen = 'difficulty';
              syncUIState();
            },
          };
          return;
        }
        state.pendingBossId = node.bossId;
        state.difficultyKey = 'REGULAR';
        state.screen = 'difficulty';
        syncUIState();
      }
    },
    advanceMapDialogue() {
      if (!state.mapDialogue) return;
      if (state.mapDialogue.idx + 1 < state.mapDialogue.lines.length) {
        state.mapDialogue.idx += 1;
      } else {
        const cb = state.mapDialogue.onDone;
        state.mapDialogue = null;
        if (cb) cb();
      }
    },
    launchBattle(bossId, diffKey) {
      triggerIris(() => {
        state.ui.trails = [];
        state.pendingBossId = bossId;
        combat.initEncounter(bossId, { difficultyKey: diffKey });
        syncUIState();
      }, 0.34);
    },
    retryBattle() {
      const curDef = BOSS_DEFS[state.currentBossId];
      if (curDef?.mode === 'mausoleum' && state.save.mausoleumsDone.includes(state.currentBossId)) {
        actions.returnToMap();
        return;
      }
      triggerIris(() => {
        state.ui.trails = [];
        state.pendingBossId = state.currentBossId;
        combat.initEncounter(state.currentBossId, { difficultyKey: state.difficultyKey });
        syncUIState();
      }, 0.28);
    },
    returnToMap() {
      triggerIris(() => {
        state.ui.trails = [];
        state.returnToDiceBoard = null;
        snapMapCamera();
        state.screen = 'map';
        syncUIState();
      }, 0.36);
    },
    resumeGame() {
      state.screen = 'playing';
      syncUIState();
    },
    afterVictoryContinue() {
      if (state.currentBossId === 'devil') {
        state.storyIdx = 0;
        state.ui.storyPrevIdx = 0;
        state.ui.storyFadeT = 1;
        state.screen = 'story_outro';
        sfx.cheering();
        syncUIState();
        return;
      }
      actions.returnToMap();
    },
    chooseJoinDevil() {
      state.save.devilEnding = 'bad';
      writeSave(state.save);
      state.storyIdx = 0;
      state.ui.storyPrevIdx = 0;
      state.ui.storyFadeT = 1;
      state.screen = 'story_bad';
      sfx.devilLaugh();
      syncUIState();
    },
    chooseRefuseDevil() {
      sfx.devilSlam();
      actions.launchBattle('devil', 'REGULAR');
    },
    nextBadPage() {
      if (state.storyIdx + 1 >= BAD_ENDING_PAGES.length) {
        actions.finishEnding();
        return;
      }
      state.ui.storyPrevIdx = state.storyIdx;
      state.ui.storyFadeT = 0;
      state.storyIdx += 1;
      sfx.pageTurn();
    },
    nextOutroPage() {
      if (state.storyIdx + 1 >= OUTRO_PAGES.length) {
        actions.finishEnding();
        return;
      }
      state.ui.storyPrevIdx = state.storyIdx;
      state.ui.storyFadeT = 0;
      state.storyIdx += 1;
      const cue = OUTRO_PAGES[state.storyIdx]?.sfx;
      if (cue === 'fire_whoosh') sfx.fireWhoosh();
      else if (cue === 'cheering') sfx.cheering();
      else sfx.pageTurn();
    },
    finishEnding() {
      state.save.devilEnding = state.screen === 'story_outro' ? 'good' : 'bad';
      writeSave(state.save);
      state.screen = 'map';
      syncUIState();
    },
    buyShopItem(it, slotIdx = null) {
      if (!it || state.save.coins < it.price) return;
      state.save.coins -= it.price;
      if (it.itemType === 'weapon') {
        if (!state.save.ownedWeapons.includes(it.id)) state.save.ownedWeapons.push(it.id);
        state.save.equipped.secondary = it.id;
      } else {
        if (!state.save.ownedCharms.includes(it.id)) state.save.ownedCharms.push(it.id);
        state.save.equipped.charm = it.id;
      }
      if (!Array.isArray(state.save.shopSlots) || state.save.shopSlots.length !== 4) {
        state.save.shopSlots = [...DEFAULT_SHOP_SLOTS];
      }
      const idx = slotIdx !== null && slotIdx >= 0 && slotIdx < 4
        ? slotIdx
        : state.save.shopSlots.indexOf(it.id);
      if (idx >= 0 && idx < 4) {
        const ownedSet = new Set([...state.save.ownedWeapons, ...state.save.ownedCharms]);
        const otherSlots = new Set(state.save.shopSlots.filter((id, i) => i !== idx && id));
        const replacement = SHOP_ITEM_POOL.find((cand) => !ownedSet.has(cand) && !otherSlots.has(cand)) || null;
        state.save.shopSlots[idx] = replacement;
      }
      writeSave(state.save);
      sfx.buy();
    },
    exitShop() {
      state.screen = 'map';
      sfx.swap();
      syncUIState();
    },
    cycleEquipSlot(slotKey) {
      const eq = state.save.equipped;
      if (slotKey === 'primary' || slotKey === 'secondary') {
        const list = state.save.ownedWeapons;
        const idx = list.indexOf(eq[slotKey]);
        eq[slotKey] = list[(idx + 1) % list.length];
      } else if (slotKey === 'superArt') {
        const list = state.save.unlockedSupers || [];
        if (!list.length) {
          eq.superArt = 'none';
          sfx.hit();
          return;
        }
        const idx = list.indexOf(eq.superArt);
        eq.superArt = list[(idx + 1) % list.length];
      } else if (slotKey === 'charm') {
        const list = state.save.ownedCharms;
        const idx = list.indexOf(eq.charm);
        eq.charm = list[(idx + 1) % list.length];
      }
      writeSave(state.save);
      sfx.swap();
    },
    openEquipScreen() {
      state.ui.equipView = 'main';
      state.ui.equipSlotIdx = 0;
      state.ui.equipPickerIdx = 0;
      state.screen = 'equip';
      sfx.swap();
      syncUIState();
    },
    equipSelectItem(slotKey, itemId) {
      const eq = state.save.equipped;
      let owned = false;
      if (slotKey === 'primary' || slotKey === 'secondary') {
        owned = state.save.ownedWeapons.includes(itemId);
        if (owned) eq[slotKey] = itemId;
      } else if (slotKey === 'superArt') {
        const unlocked = state.save.unlockedSupers || [];
        owned = unlocked.includes(itemId);
        if (owned) eq.superArt = itemId;
      } else if (slotKey === 'charm') {
        owned = itemId === 'none' || state.save.ownedCharms.includes(itemId);
        if (owned) eq.charm = itemId;
      }
      if (!owned) {
        sfx.hit();
        return false;
      }
      writeSave(state.save);
      sfx.swap();
      state.ui.equipView = 'main';
      return true;
    },
    unequipSlot(slotKey) {
      const eq = state.save.equipped;
      if (slotKey === 'charm') {
        eq.charm = 'none';
      } else if (slotKey === 'secondary') {
        eq.secondary = eq.primary;
      } else if (slotKey === 'superArt') {
        eq.superArt = 'none';
      } else {
        return;
      }
      writeSave(state.save);
      sfx.swap();
      state.ui.equipView = 'main';
    },
    triggerDiceRoll() {
      pendingPress.jump = true;
    },
    playSwap() {
      sfx.swap();
    },
  };

  const renderer = createRenderer(ctx, state, actions);

  function getInputSnapshot() {
    let ax = 0;
    let ay = 0;
    if (keysDown.has('ArrowLeft') || keysDown.has('KeyA')) ax -= 1;
    if (keysDown.has('ArrowRight') || keysDown.has('KeyD')) ax += 1;
    if (keysDown.has('ArrowUp') || keysDown.has('KeyW')) ay -= 1;
    if (keysDown.has('ArrowDown') || keysDown.has('KeyS')) ay += 1;

    if (touchState.dpadX !== 0) ax = touchState.dpadX;
    if (touchState.dpadY !== 0) ay = touchState.dpadY;

    const jumpHeld = keysDown.has('Space') || keysDown.has('KeyZ') || keysDown.has('KeyK') || touchState.jumpDown;
    const shootHeld = keysDown.has('KeyJ') || keysDown.has('KeyX') || mouseShootDown || touchState.shootDown || touchState.autoFire;
    const dashHeld = keysDown.has('ShiftLeft') || keysDown.has('ShiftRight') || keysDown.has('KeyC') || keysDown.has('KeyL') || touchState.dashDown;
    const exHeld = keysDown.has('KeyE') || keysDown.has('KeyV') || keysDown.has('KeyU') || touchState.exDown;
    const lockHeld = keysDown.has('KeyQ') || keysDown.has('AltLeft') || keysDown.has('ControlLeft') || keysDown.has('KeyF') || touchState.lockToggle;
    const swapHeld = keysDown.has('Tab') || keysDown.has('KeyR');
    const pauseHeld = keysDown.has('Escape') || keysDown.has('KeyP') || touchState.escDown;

    const jumpDown = (jumpHeld && !prevRawJump) || pendingPress.jump;
    const dashDown = (dashHeld && !prevRawDash) || pendingPress.dash;
    const exDown = (exHeld && !prevRawEx) || pendingPress.ex;
    const swapDown = (swapHeld && !prevRawSwap) || pendingPress.swap;
    const pauseDown = (pauseHeld && !prevRawPause) || pendingPress.pause;
    const navUpDown = pendingPress.navUp;
    const navDownDown = pendingPress.navDown;
    const navLeftDown = pendingPress.navLeft;
    const navRightDown = pendingPress.navRight;

    pendingPress.jump = false;
    pendingPress.dash = false;
    pendingPress.ex = false;
    pendingPress.swap = false;
    pendingPress.pause = false;
    pendingPress.navUp = false;
    pendingPress.navDown = false;
    pendingPress.navLeft = false;
    pendingPress.navRight = false;

    prevRawJump = jumpHeld;
    prevRawDash = dashHeld;
    prevRawEx = exHeld;
    prevRawSwap = swapHeld;
    prevRawPause = pauseHeld;

    return { ax, ay, jumpHeld, jumpDown, shootHeld, dashHeld, dashDown, exDown, lockHeld, swapDown, pauseDown, navUpDown, navDownDown, navLeftDown, navRightDown };
  }

  function updateOverworldMap(input) {
    if (state.mapDialogue) {
      if (input.jumpDown || input.pauseDown) actions.advanceMapDialogue();
      return;
    }

    const map = MAPS[state.save.currentIsle] || MAPS.isle1;
    const mp = state.mapPlayer;
    let mx = input.ax;
    let my = input.ay;
    const mag = Math.hypot(mx, my);
    if (mag > 0.01) {
      mx /= mag;
      my /= mag;
      mp.moving = true;
      if (mx !== 0) mp.lookX = mx > 0 ? 1 : -1;
    } else {
      mp.moving = false;
    }

    mp.vx = lerp(mp.vx, mx * MAP_CONST.SPEED, Math.min(1, FIXED_DT * MAP_CONST.LERP_RATE));
    mp.vy = lerp(mp.vy, my * MAP_CONST.SPEED, Math.min(1, FIXED_DT * MAP_CONST.LERP_RATE));

    if (!isMapPointWalkable(map, mp.x, mp.y, 12)) {
      mp.x = map.spawn.x;
      mp.y = map.spawn.y;
    }

    const stepX = mp.vx * FIXED_DT;
    const stepY = mp.vy * FIXED_DT;
    const moved = resolveMapMove(map, mp.x, mp.y, mp.x + stepX, mp.y + stepY, 15);
    mp.x = moved.x;
    mp.y = moved.y;
    state.save.playerPos = { x: Math.round(mp.x), y: Math.round(mp.y) };

    const mapViewW = WORLD_W / 1.26;
    const mapViewH = WORLD_H / 1.26;
    const targetCamX = clamp(mp.x - mapViewW / 2, 0, Math.max(0, (map.worldW || WORLD_W) - mapViewW));
    const targetCamY = clamp(mp.y - mapViewH / 2, 0, Math.max(0, (map.worldH || WORLD_H) - mapViewH));
    const camLerp = 1 - Math.exp(-FIXED_DT * 7.5);
    state.ui.mapCamX = lerp(state.ui.mapCamX, targetCamX, camLerp);
    state.ui.mapCamY = lerp(state.ui.mapCamY, targetCamY, camLerp);

    if (mp.moving) {
      state.ui.mapDustAccum += FIXED_DT;
      if (state.ui.mapDustAccum >= 0.24) {
        state.ui.mapDustAccum = 0;
        state.ui.mapDust.push({
          x: mp.x - mp.vx * 0.04,
          y: mp.y + 18,
          life: 0.45,
          maxLife: 0.45,
        });
      }
    } else {
      state.ui.mapDustAccum = 0.16;
    }

    // Auto-collect hidden overworld coins on walk-over
    for (const n of map.nodes) {
      if (n.kind === 'coin' && !state.save.collectedMapCoins.includes(n.coinId)) {
        if (Math.hypot(mp.x - n.x, mp.y - n.y) < n.r + 22) {
          state.save.collectedMapCoins.push(n.coinId);
          state.save.coins += 1;
          writeSave(state.save);
          sfx.coin();
        }
      }
    }

    if (input.dashDown) {
      actions.openEquipScreen();
      return;
    }

    if (input.pauseDown) {
      writeSave(state.save, state.activeSlot);
      state.screen = 'title';
      sfx.swap();
      syncUIState();
      return;
    }

    if (input.jumpDown && state.nearbyNode) {
      actions.interactMapNode(state.nearbyNode);
    }
  }

  function stepPresentationUI(input) {
    const ui = state.ui;
    if (ui.iris.active) {
      ui.iris.t += FIXED_DT;
      if (ui.iris.phase === 'closing' && ui.iris.t >= ui.iris.dur) {
        ui.iris.phase = 'opening';
        ui.iris.t = 0;
        const cb = ui.iris.onMid;
        ui.iris.onMid = null;
        if (cb) cb();
      } else if (ui.iris.phase === 'opening' && ui.iris.t >= ui.iris.dur) {
        ui.iris.active = false;
        ui.iris.phase = 'idle';
        ui.iris.t = 0;
      }
    }

    if (ui.storyFadeT < 1) {
      ui.storyFadeT = Math.min(1, ui.storyFadeT + FIXED_DT / 0.395);
    }

    if (ui.squashT > 0) {
      ui.squashT = Math.max(0, ui.squashT - FIXED_DT);
      const frac = ui.squashT / 0.11;
      ui.squashX = lerp(1, ui.squashX, frac);
      ui.squashY = lerp(1, ui.squashY, frac);
      if (ui.squashT === 0) {
        ui.squashX = 1;
        ui.squashY = 1;
      }
    }

    for (let i = ui.trails.length - 1; i >= 0; i--) {
      ui.trails[i].life -= FIXED_DT;
      if (ui.trails[i].life <= 0) ui.trails.splice(i, 1);
    }
    for (let i = ui.mapDust.length - 1; i >= 0; i--) {
      ui.mapDust[i].life -= FIXED_DT;
      if (ui.mapDust[i].life <= 0) ui.mapDust.splice(i, 1);
    }

    const p = state.player;
    if (p && !p.isPlane && (state.screen === 'playing' || state.screen === 'intro')) {
      if (!ui.prevGrounded && p.grounded) {
        ui.squashX = 1.12;
        ui.squashY = 0.88;
        ui.squashT = 0.11;
        ui.trails.push({ kind: 'landDust', x: p.x, y: p.y, life: 0.24, maxLife: 0.24 });
      } else if (ui.prevGrounded && !p.grounded && p.vy < 0) {
        ui.squashX = 0.90;
        ui.squashY = 1.10;
        ui.squashT = 0.11;
      }
      if (ui.prevDash !== 'dashing' && p.dashState === 'dashing') {
        ui.trails.push({
          kind: p.grounded ? 'dashRing' : 'airDashPuff',
          x: p.x - p.lookX * 16,
          y: p.y - (p.grounded ? 34 : 44),
          dir: p.lookX,
          life: 0.26,
          maxLife: 0.26,
        });
      }
      if (p.grounded && Math.abs(p.vx) > 60 && p.dashState !== 'dashing') {
        ui.runDustAccum += FIXED_DT;
        if (ui.runDustAccum >= 0.18) {
          ui.runDustAccum = 0;
          ui.trails.push({
            kind: 'runDust',
            x: p.x - p.lookX * 22,
            y: p.y - 12,
            dir: p.lookX,
            life: 0.22,
            maxLife: 0.22,
          });
        }
      } else {
        ui.runDustAccum = 0.12;
      }
      if (p.fireCooldown > ui.prevFireCd + 0.02) {
        ui.trails.push({
          kind: 'muzzleFlash',
          x: p.x + (p.aimX || p.lookX) * 44,
          y: p.y - (p.ducking ? 26 : 52) + (p.aimY || 0) * 30,
          ang: Math.atan2(p.aimY || 0, p.aimX || p.lookX),
          life: 0.065,
          maxLife: 0.065,
        });
      }
      if (ui.prevParry !== 'parrying' && p.parryState === 'parrying') {
        ui.trails.push({ kind: 'parrySpark', x: p.x, y: p.y - 48, life: 0.26, maxLife: 0.26 });
      }
      ui.prevGrounded = !!p.grounded;
      ui.prevDash = p.dashState;
      ui.prevFireCd = p.fireCooldown;
      ui.prevParry = p.parryState;
    }

    let navUp = (input.ay < 0 && ui.prevAy >= 0) || !!input.navUpDown;
    let navDown = (input.ay > 0 && ui.prevAy <= 0) || !!input.navDownDown;
    let navLeft = (input.ax < 0 && ui.prevAx >= 0) || !!input.navLeftDown;
    let navRight = (input.ax > 0 && ui.prevAx <= 0) || !!input.navRightDown;

    // Smooth hold-to-repeat on menu / ESC screens (never affects battle or overworld walking)
    if (state.screen !== 'playing' && state.screen !== 'map') {
      const hx = input.ax < 0 ? -1 : input.ax > 0 ? 1 : 0;
      const hy = input.ay < 0 ? -1 : input.ay > 0 ? 1 : 0;
      if (hx === 0 && hy === 0) {
        ui.navHoldDirX = 0;
        ui.navHoldDirY = 0;
        ui.navHoldTimer = 0;
      } else if (hx !== ui.navHoldDirX || hy !== ui.navHoldDirY) {
        ui.navHoldDirX = hx;
        ui.navHoldDirY = hy;
        ui.navHoldTimer = 0.34;
      } else {
        ui.navHoldTimer -= FIXED_DT;
        if (ui.navHoldTimer <= 0) {
          ui.navHoldTimer = 0.15;
          if (hy < 0) navUp = true;
          else if (hy > 0) navDown = true;
          if (hx < 0) navLeft = true;
          else if (hx > 0) navRight = true;
        }
      }
    }

    ui.prevAx = input.ax;
    ui.prevAy = input.ay;

    return { navUp, navDown, navLeft, navRight };
  }

  function stepSimulation() {
    state.bgTime += FIXED_DT;
    stepAllAnimators(FIXED_DT, state);
    if (state.shakeTime > 0) {
      state.shakeTime = Math.max(0, state.shakeTime - FIXED_DT);
      if (state.shakeTime === 0) state.shakeAmp = 0;
    }

    const input = getInputSnapshot();
    const { navUp, navDown, navLeft, navRight } = stepPresentationUI(input);

    if (state.ui.iris.active) {
      return;
    }

    if (state.screen === 'story_intro' || state.screen === 'story_bad' || state.screen === 'story_outro') {
      if (input.jumpDown) {
        if (state.screen === 'story_intro') actions.nextIntroPage();
        else if (state.screen === 'story_bad') actions.nextBadPage();
        else actions.nextOutroPage();
      } else if (input.pauseDown) {
        if (state.screen === 'story_intro') actions.finishIntro();
        else actions.finishEnding();
      }
      return;
    }

    if (state.screen === 'house') {
      if (input.jumpDown) {
        actions.advanceKettleDialogue();
      } else if (input.pauseDown) {
        actions.exitHouseToIsle1();
      }
      return;
    }

    if (state.ui.saveToastTimer > 0) {
      state.ui.saveToastTimer = Math.max(0, state.ui.saveToastTimer - FIXED_DT);
    }

    if (state.screen === 'save_menu') {
      if (navUp) {
        actions.selectSaveSlot(((state.activeSlot || 0) + 2) % 3);
      } else if (navDown) {
        actions.selectSaveSlot(((state.activeSlot || 0) + 1) % 3);
      } else if (input.jumpDown) {
        actions.quickSaveNow();
      } else if (input.pauseDown) {
        actions.closeSaveMenu();
      }
      return;
    }

    if (state.screen === 'boss_select') {
      const entries = [
        { id: 'veggies', kind: 'boss' },
        { id: 'slime', kind: 'boss' },
        { id: 'frogs', kind: 'boss' },
        { id: 'blimp', kind: 'boss' },
        { id: 'flower', kind: 'boss' },
        { id: 'forest_follies', kind: 'boss' },
        { id: 'treetop_trouble', kind: 'boss' },
        { id: 'mausoleum_1', kind: 'boss' },
        { id: 'tutorial', kind: 'boss' },
        { id: 'shop', kind: 'shop' },
      ];
      const len = entries.length;
      if (navUp) {
        state.ui.bossSelectIdx = (state.ui.bossSelectIdx + len - 1) % len;
        sfx.swap();
      } else if (navDown) {
        state.ui.bossSelectIdx = (state.ui.bossSelectIdx + 1) % len;
        sfx.swap();
      } else if (navLeft || navRight) {
        const modes = ['SIMPLE', 'REGULAR', 'EXPERT'];
        const cur = Math.max(0, modes.indexOf(state.difficultyKey));
        state.difficultyKey = modes[(cur + (navRight ? 1 : modes.length - 1)) % modes.length];
        sfx.swap();
      } else if (input.jumpDown) {
        const ent = entries[clamp(state.ui.bossSelectIdx, 0, len - 1)];
        if (ent.kind === 'shop') actions.openShopDirectly();
        else actions.launchBattle(ent.id, state.difficultyKey);
      } else if (input.pauseDown) {
        actions.closeBossSelect();
      }
      return;
    }

    if (state.screen === 'equip') {
      const slotKeys = ['primary', 'secondary', 'superArt', 'charm', 'list'];
      const curSlotKey = slotKeys[clamp(state.ui.equipSlotIdx, 0, 4)];
      const pickerLists = {
        primary: WEAPONS,
        secondary: WEAPONS,
        superArt: SUPERS,
        charm: CHARMS.filter((c) => c.id !== 'none'),
      };
      if (state.ui.equipView === 'main') {
        if (navLeft) {
          state.ui.equipSlotIdx = (state.ui.equipSlotIdx + 4) % 5;
          sfx.swap();
        } else if (navRight) {
          state.ui.equipSlotIdx = (state.ui.equipSlotIdx + 1) % 5;
          sfx.swap();
        } else if (input.jumpDown) {
          if (state.ui.equipSlotIdx === 4) {
            state.ui.equipView = 'checklist';
          } else {
            const list = pickerLists[curSlotKey] || WEAPONS;
            const eqVal = state.save.equipped[curSlotKey];
            const foundIdx = list.findIndex((it) => it.id === eqVal);
            state.ui.equipPickerIdx = Math.max(0, foundIdx);
            state.ui.equipView = 'picker';
          }
          sfx.swap();
        } else if (input.pauseDown || input.dashDown) {
          state.screen = 'map';
          syncUIState();
        }
      } else if (state.ui.equipView === 'picker') {
        const list = pickerLists[curSlotKey] || WEAPONS;
        const len = Math.max(1, list.length);
        if (navLeft) {
          state.ui.equipPickerIdx = (state.ui.equipPickerIdx + len - 1) % len;
          sfx.swap();
        } else if (navRight) {
          state.ui.equipPickerIdx = (state.ui.equipPickerIdx + 1) % len;
          sfx.swap();
        } else if (navUp || navDown) {
          state.ui.equipPickerIdx = (state.ui.equipPickerIdx + 3) % len;
          sfx.swap();
        } else if (input.jumpDown && list[state.ui.equipPickerIdx]) {
          actions.equipSelectItem(curSlotKey, list[state.ui.equipPickerIdx].id);
        } else if (input.dashDown) {
          actions.unequipSlot(curSlotKey);
        } else if (input.pauseDown) {
          state.ui.equipView = 'main';
          sfx.swap();
        }
      } else if (state.ui.equipView === 'checklist') {
        if (navLeft) {
          state.ui.equipWorldTab = (state.ui.equipWorldTab + 3) % 4;
          sfx.swap();
        } else if (navRight) {
          state.ui.equipWorldTab = (state.ui.equipWorldTab + 1) % 4;
          sfx.swap();
        } else if (input.pauseDown || input.jumpDown) {
          state.ui.equipView = 'main';
          sfx.swap();
        }
      }
      return;
    }

    if (state.screen === 'difficulty') {
      const bDef = BOSS_DEFS[state.pendingBossId] || BOSS_DEFS.veggies;
      const modes = bDef.mode === 'mausoleum' ? ['REGULAR'] : ['SIMPLE', 'REGULAR', 'EXPERT'];
      if (navLeft || navRight) {
        const cur = Math.max(0, modes.indexOf(state.difficultyKey));
        state.difficultyKey = modes[(cur + (navRight ? 1 : modes.length - 1)) % modes.length];
        sfx.swap();
      } else if (input.jumpDown) {
        actions.launchBattle(bDef.id, state.difficultyKey);
      } else if (input.pauseDown) {
        actions.exitShop();
      }
      return;
    }

    if (state.screen === 'shop') {
      const allCatalog = [
        ...WEAPONS.filter((w) => w.price > 0).map((w) => ({ ...w, itemType: 'weapon' })),
        ...CHARMS.filter((c) => c.price > 0).map((c) => ({ ...c, itemType: 'charm' })),
      ];
      const byId = Object.fromEntries(allCatalog.map((x) => [x.id, x]));
      const slots = Array.isArray(state.save.shopSlots) && state.save.shopSlots.length === 4
        ? state.save.shopSlots
        : DEFAULT_SHOP_SLOTS;
      if (navLeft || navRight) {
        state.ui.shopIdx = (state.ui.shopIdx + (navRight ? 1 : 3)) % 4;
        sfx.swap();
      } else if (input.jumpDown) {
        const slotId = slots[state.ui.shopIdx];
        if (slotId && byId[slotId]) actions.buyShopItem(byId[slotId], state.ui.shopIdx);
      } else if (input.pauseDown) {
        actions.exitShop();
      }
      return;
    }

    if (state.screen === 'map') {
      updateOverworldMap(input);
      return;
    }

    if (state.screen === 'diceboard') {
      combat.updateDiceBoard(input);
      combat.updateEffects();
      return;
    }

    if (state.screen === 'intro') {
      state.introTimer -= FIXED_DT;
      if (input.jumpDown || input.exDown) state.introTimer = 0;
      if (state.introTimer <= 0) {
        state.screen = 'playing';
        syncUIState();
      }
      return;
    }

    if (state.screen === 'paused') {
      const noRetry =
        BOSS_DEFS[state.currentBossId]?.mode === 'mausoleum' &&
        state.save.mausoleumsDone.includes(state.currentBossId);
      const count = noRetry ? 3 : 4;
      const moveUp = navUp || (navLeft && !navDown);
      const moveDown = navDown || (navRight && !navUp);
      if (moveUp) {
        state.ui.pauseIdx = (state.ui.pauseIdx + count - 1) % count;
        sfx.swap();
      } else if (moveDown) {
        state.ui.pauseIdx = (state.ui.pauseIdx + 1) % count;
        sfx.swap();
      } else if (input.jumpDown) {
        if (state.ui.pauseIdx === 0) actions.resumeGame();
        else if (!noRetry && state.ui.pauseIdx === 1) actions.retryBattle();
        else if ((noRetry && state.ui.pauseIdx === 1) || (!noRetry && state.ui.pauseIdx === 2)) actions.returnToMap();
        else { state.screen = 'title'; syncUIState(); }
      } else if (input.pauseDown) {
        actions.resumeGame();
      }
      return;
    }

    if (state.screen === 'playing') {
      if (input.pauseDown) {
        state.ui.pauseIdx = 0;
        state.screen = 'paused';
        syncUIState();
        return;
      }
      if (state.hitstop > 0) {
        state.hitstop = Math.max(0, state.hitstop - FIXED_DT);
        combat.updateEffects();
        return;
      }
      combat.updateBattle(input);
      combat.updateEffects();

      // Sync EX touch button visual state
      if (state.player) {
        tEx.classList.toggle('is-super', state.player.superMeter >= PLAYER_CONST.SUPER_MAX);
        tEx.classList.toggle('is-ready', state.player.superMeter >= PLAYER_CONST.EX_COST && state.player.superMeter < PLAYER_CONST.SUPER_MAX);
        tEx.textContent = state.player.superMeter >= PLAYER_CONST.SUPER_MAX ? 'SUPER' : 'EX';
      }
      return;
    }

    if (state.screen === 'knockout') {
      state.knockoutTimer -= FIXED_DT;
      combat.updateEffects();
      if (state.knockoutTimer <= 0) {
        combat.finalizeVictory();
        syncUIState();
      }
      return;
    }

    if (state.screen === 'gameover') {
      state.gameOver.animT = Math.min(2.0, state.gameOver.animT + FIXED_DT);
      if (input.jumpDown) actions.retryBattle();
      return;
    }

    if (state.screen === 'win') {
      const ws = state.winScreen;
      ws.elapsed += FIXED_DT;
      ws.bgFrameAccum += FIXED_DT;
      while (ws.bgFrameAccum >= 1 / 24) {
        ws.bgFrameAccum -= 1 / 24;
        ws.bgAngle += ws.bgSpeed * (1 / 24);
      }
      if (ws.elapsed > 2.2) ws.bgSpeed = lerp(50, 150, clamp((ws.elapsed - 2.2) / 0.5, 0, 1));
      if (ws.elapsed > 1.0 && input.jumpDown) actions.afterVictoryContinue();
    }
  }

  // ==================== EVENT LISTENERS ====================
  function canvasPointToWorld(clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((clientX - r.left) / Math.max(1, r.width)) * WORLD_W,
      y: ((clientY - r.top) / Math.max(1, r.height)) * WORLD_H,
    };
  }

  function handleCanvasTap(clientX, clientY) {
    sfx.unlock();
    const pt = canvasPointToWorld(clientX, clientY);
    const hit = renderer.hitTest(pt.x, pt.y);
    if (hit) syncUIState();
    return hit;
  }

  listen(window, 'keydown', (e) => {
    const targetOutsideControl =
      e.target instanceof Element &&
      !root.contains(e.target) &&
      e.target.closest('button, a, input, select, textarea');
    if (targetOutsideControl && (e.code === 'Enter' || e.target.closest('input, select, textarea'))) {
      return;
    }
    sfx.unlock();
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) {
      e.preventDefault();
    }
    if (!e.repeat) {
      if (e.code === 'Space' || e.code === 'KeyZ' || e.code === 'KeyK') pendingPress.jump = true;
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyC' || e.code === 'KeyL') pendingPress.dash = true;
      if (e.code === 'KeyE' || e.code === 'KeyV' || e.code === 'KeyU') pendingPress.ex = true;
      if (e.code === 'Tab' || e.code === 'KeyR') pendingPress.swap = true;
      if (e.code === 'Escape' || e.code === 'KeyP') pendingPress.pause = true;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') pendingPress.navUp = true;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') pendingPress.navDown = true;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') pendingPress.navLeft = true;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') pendingPress.navRight = true;
      if (e.code === 'Digit1') combat.swapWeapon(0);
      if (e.code === 'Digit2') combat.swapWeapon(1);
      if (e.code === 'Enter') {
        if (state.screen === 'title') actions.continueCampaign();
        else if (state.screen === 'map' && state.nearbyNode) actions.interactMapNode(state.nearbyNode);
        else if (state.screen === 'paused') pendingPress.jump = true;
        else if (state.screen === 'difficulty') pendingPress.jump = true;
        else if (state.screen === 'shop') pendingPress.jump = true;
        else if (state.screen === 'house') pendingPress.jump = true;
        else if (state.screen === 'boss_select') pendingPress.jump = true;
        else if (state.screen === 'gameover') actions.retryBattle();
        else if (state.screen === 'win') actions.afterVictoryContinue();
      }
    }
    keysDown.add(e.code);
  });

  listen(window, 'keyup', (e) => { keysDown.delete(e.code); });

  listen(window, 'blur', () => {
    keysDown.clear();
    dpadPointers.clear();
    touchState.dpadX = 0;
    touchState.dpadY = 0;
    touchState.escDown = false;
    mouseShootDown = false;
    touchState.jumpDown = false;
    touchState.shootDown = false;
    touchState.dashDown = false;
    touchState.exDown = false;
    touchState.stickX = 0;
    touchState.stickY = 0;
  });

  listen(window, 'resize', layoutCanvas);
  listen(canvas, 'contextmenu', (e) => e.preventDefault());

  let lastTouchTapTs = 0;
  listen(canvas, 'mousedown', (e) => {
    if (performance.now() - lastTouchTapTs < 450) return;
    if (e.button === 0) {
      const hitUi = handleCanvasTap(e.clientX, e.clientY);
      if (!hitUi && state.screen === 'playing') mouseShootDown = true;
    } else if (e.button === 2 && state.screen === 'playing' && state.player) {
      combat.fireExOrSuper(state.player);
    }
  });
  listen(window, 'mouseup', (e) => { if (e.button === 0) mouseShootDown = false; });
  listen(canvas, 'pointerdown', (e) => {
    if (e.pointerType === 'touch') {
      lastTouchTapTs = performance.now();
      handleCanvasTap(e.clientX, e.clientY);
    }
  });

  listen(invincCheckbox, 'change', () => {
    sfx.unlock();
    actions.toggleInvincible(invincCheckbox.checked);
  });
  listen(btnBosses, 'click', () => {
    sfx.unlock();
    if (state.screen === 'boss_select') actions.closeBossSelect();
    else actions.openBossSelect();
  });
  listen(btnEquip, 'click', () => {
    sfx.unlock();
    if (state.screen === 'equip') {
      state.screen = 'map';
      syncUIState();
    } else {
      actions.openEquipScreen();
    }
  });
  listen(btnSave, 'click', () => {
    sfx.unlock();
    if (state.screen === 'save_menu') {
      actions.closeSaveMenu();
    } else {
      actions.openSaveMenu();
    }
  });
  listen(fileImportInput, 'change', () => {
    const f = fileImportInput.files && fileImportInput.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = parseImportedSaveJson(String(reader.result || ''));
        state.save = writeSave(imported, state.activeSlot);
        const map = MAPS[state.save.currentIsle] || MAPS.isle1;
        state.mapPlayer.x = state.save.playerPos?.x ?? map.spawn.x;
        state.mapPlayer.y = state.save.playerPos?.y ?? map.spawn.y;
        snapMapCamera();
        state.ui.saveSlotsCache = loadSaveSlots();
        state.ui.saveToastMsg = `IMPORTED INTO SLOT ${state.activeSlot + 1}!`;
        state.ui.saveToastTimer = 2.5;
        sfx.buy();
        syncUIState();
      } catch (_) {
        state.ui.saveToastMsg = 'INVALID SAVE FILE!';
        state.ui.saveToastTimer = 2.5;
        sfx.hit();
      }
    };
    reader.readAsText(f);
  });
  listen(btnPad, 'click', () => {
    sfx.unlock();
    touchVisible = !touchVisible;
    syncUIState();
  });
  listen(btnSfx, 'click', () => {
    const nextMuted = !sfx.isMuted();
    sfx.setMuted(nextMuted);
    if (!nextMuted) sfx.unlock();
    btnSfx.classList.toggle('is-active', !nextMuted);
    btnSfx.textContent = nextMuted ? 'SFX OFF' : 'SFX ON';
  });
  listen(btnPause, 'click', () => {
    sfx.unlock();
    if (state.screen === 'playing') state.screen = 'paused';
    else if (state.screen === 'paused') state.screen = 'playing';
    syncUIState();
  });

  // 8-Direction Button D-Pad (supports direct clicks/taps, multi-touch, and thumb-slide across directions)
  const dpadPointers = new Map();

  function recomputeDpad() {
    const activeBtns = new Set(dpadPointers.values());
    let sumX = 0;
    let sumY = 0;
    for (const btn of dpadBtns) {
      const isDown = activeBtns.has(btn);
      btn.classList.toggle('is-down', isDown);
      if (isDown) {
        sumX += Number(btn.dataset.dx || 0);
        sumY += Number(btn.dataset.dy || 0);
      }
    }
    touchState.dpadX = clamp(sumX, -1, 1);
    touchState.dpadY = clamp(sumY, -1, 1);
  }

  listen(dpadZone, 'pointerdown', (e) => {
    const btn = e.target && typeof e.target.closest === 'function' ? e.target.closest('.ch-dpad-btn') : null;
    if (!btn) return;
    e.preventDefault();
    sfx.unlock();
    const dx = Number(btn.dataset.dx || 0);
    const dy = Number(btn.dataset.dy || 0);
    if (dy < 0) pendingPress.navUp = true;
    if (dy > 0) pendingPress.navDown = true;
    if (dx < 0) pendingPress.navLeft = true;
    if (dx > 0) pendingPress.navRight = true;
    dpadPointers.set(e.pointerId, btn);
    try { dpadZone.setPointerCapture(e.pointerId); } catch (_) {}
    recomputeDpad();
  });
  listen(dpadZone, 'pointermove', (e) => {
    if (!dpadPointers.has(e.pointerId)) return;
    e.preventDefault();
    const hit = typeof document.elementFromPoint === 'function'
      ? document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.ch-dpad-btn')
      : null;
    const prevBtn = dpadPointers.get(e.pointerId);
    if (hit && dpadZone.contains(hit) && hit !== prevBtn) {
      const prevDx = Number(prevBtn?.dataset?.dx || 0);
      const prevDy = Number(prevBtn?.dataset?.dy || 0);
      const nextDx = Number(hit.dataset.dx || 0);
      const nextDy = Number(hit.dataset.dy || 0);
      if (nextDy < 0 && prevDy >= 0) pendingPress.navUp = true;
      if (nextDy > 0 && prevDy <= 0) pendingPress.navDown = true;
      if (nextDx < 0 && prevDx >= 0) pendingPress.navLeft = true;
      if (nextDx > 0 && prevDx <= 0) pendingPress.navRight = true;
      dpadPointers.set(e.pointerId, hit);
      recomputeDpad();
    }
  });
  function releaseDpad(e) {
    if (dpadPointers.has(e.pointerId)) {
      dpadPointers.delete(e.pointerId);
      recomputeDpad();
    }
  }
  listen(dpadZone, 'pointerup', releaseDpad);
  listen(dpadZone, 'pointercancel', releaseDpad);
  listen(dpadZone, 'lostpointercapture', releaseDpad);

  function bindHoldButton(el, prop) {
    let activePtr = null;
    listen(el, 'pointerdown', (e) => {
      e.preventDefault();
      sfx.unlock();
      activePtr = e.pointerId;
      try { el.setPointerCapture(e.pointerId); } catch (_) {}
      touchState[prop] = true;
      el.classList.add('is-down');
    });
    function release(e) {
      if (activePtr === null || e.pointerId === activePtr) {
        activePtr = null;
        touchState[prop] = false;
        el.classList.remove('is-down');
      }
    }
    listen(el, 'pointerup', release);
    listen(el, 'pointercancel', release);
  }

  bindHoldButton(tJump, 'jumpDown');
  listen(tJump, 'pointerdown', () => { pendingPress.jump = true; });
  bindHoldButton(tShoot, 'shootDown');
  bindHoldButton(tDash, 'dashDown');
  listen(tDash, 'pointerdown', () => { pendingPress.dash = true; });
  bindHoldButton(tEx, 'exDown');
  listen(tEx, 'pointerdown', () => { pendingPress.ex = true; });
  bindHoldButton(tEsc, 'escDown');
  listen(tEsc, 'pointerdown', () => {
    pendingPress.pause = true;
  });

  listen(tLock, 'pointerdown', (e) => {
    e.preventDefault();
    sfx.unlock();
    touchState.lockToggle = !touchState.lockToggle;
    tLock.classList.toggle('is-active', touchState.lockToggle);
  });
  listen(tSwap, 'pointerdown', (e) => {
    e.preventDefault();
    sfx.unlock();
    combat.swapWeapon();
  });
  tAuto.classList.toggle('is-active', touchState.autoFire);
  listen(tAuto, 'pointerdown', (e) => {
    e.preventDefault();
    sfx.unlock();
    touchState.autoFire = !touchState.autoFire;
    tAuto.classList.toggle('is-active', touchState.autoFire);
  });

  if (typeof ResizeObserver === 'function') {
    const ro = new ResizeObserver(() => layoutCanvas());
    ro.observe(containerEl);
    cleanups.push(() => ro.disconnect());
  }

  function drawLoadingScreen() {
    const loaded = state.sprites.loaded;
    const total = state.sprites.total;
    ctx.save();
    ctx.scale(canvasScale, canvasScale);
    ctx.fillStyle = '#18110c';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    const boxW = 540;
    const boxH = 176;
    const bx = (WORLD_W - boxW) / 2;
    const by = (WORLD_H - boxH) / 2;
    ctx.fillStyle = '#f6e7c4';
    ctx.strokeStyle = '#1b1410';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(bx, by, boxW, boxH, 20);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#c82b24';
    ctx.font = '900 34px Impact, "Arial Black", sans-serif';
    ctx.fillText('LOADING CUPHEAD SPRITES...', WORLD_W / 2, by + 56);

    const barW = 420;
    const barH = 26;
    const barX = (WORLD_W - barW) / 2;
    const barY = by + 84;
    const pct = total > 0 ? clamp(loaded / total, 0, 1) : 0;
    ctx.fillStyle = '#d4c29a';
    ctx.fillRect(barX, barY, barW, barH);
    ctx.fillStyle = '#de362c';
    ctx.fillRect(barX, barY, Math.round(barW * pct), barH);
    ctx.lineWidth = 3.5;
    ctx.strokeRect(barX, barY, barW, barH);

    ctx.fillStyle = '#2d1e14';
    ctx.font = '800 16px "Trebuchet MS", sans-serif';
    ctx.fillText(total > 0 ? `${loaded} / ${total} IMAGES` : 'FETCHING MANIFEST...', WORLD_W / 2, by + 142);
    ctx.restore();
  }

  function ensureTrailingSlash(urlStr) {
    return urlStr.endsWith('/') ? urlStr : `${urlStr}/`;
  }

  function probePackIndexScript(baseUrl) {
    return new Promise((resolve) => {
      if (typeof window !== 'undefined' && window.__CUPHEAD_PACK_INDEX__) {
        resolve(true);
        return;
      }
      if (typeof document === 'undefined') {
        resolve(false);
        return;
      }
      const s = document.createElement('script');
      s.src = new URL('packs/index.pack.js', baseUrl).href;
      s.async = true;
      s.onload = () => {
        s.remove();
        resolve(Boolean(window.__CUPHEAD_PACK_INDEX__));
      };
      s.onerror = () => {
        s.remove();
        resolve(false);
      };
      document.head.appendChild(s);
    });
  }

  async function preloadManifestSprites() {
    const pageHref = typeof window !== 'undefined' && window.location ? window.location.href : 'http://localhost/';
    const isFileProto = typeof window !== 'undefined' && window.location?.protocol === 'file:';
    const candidates = Array.from(
      new Set(
        [
          options.assetBaseUrl,
          new URL('./assets/rebuilt-game/', pageHref).href,
          new URL('../assets/rebuilt-game/', pageHref).href,
          isFileProto ? null : '/assets/rebuilt-game/',
        ]
          .filter(Boolean)
          .map(ensureTrailingSlash)
      )
    );

    let resolvedBaseUrl = null;
    for (const baseUrl of candidates) {
      if (destroyed) return;
      if (!isFileProto) {
        try {
          const res = await fetch(new URL('packs/index.json', baseUrl).href);
          if (res.ok) {
            resolvedBaseUrl = baseUrl;
            break;
          }
        } catch (_) {}
      }
      const okScript = await probePackIndexScript(baseUrl);
      if (okScript) {
        resolvedBaseUrl = baseUrl;
        break;
      }
    }

    if (!resolvedBaseUrl) {
      throw new Error('Unable to locate assets/rebuilt-game/packs/index.json from candidate base URLs.');
    }

    packManager = createAssetPackManager(resolvedBaseUrl, state.sprites, () => destroyed);
    await packManager.ensurePack('core', (loaded, total) => {
      state.sprites.loaded = loaded;
      state.sprites.total = total;
      if (!destroyed && (loaded === 0 || loaded % 20 === 0 || loaded === total)) {
        drawLoadingScreen();
      }
    });
    if (destroyed) return;

    state.sprites.ready = true;
    ensureActivePacks();
  }

  layoutCanvas();
  syncUIState();
  drawLoadingScreen();

  let lastTs = performance.now();
  let accum = 0;

  function tick(ts) {
    if (destroyed) return;
    const frameDt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;
    if (state.packLoading) {
      state.sprites.animators.hourglass.step(frameDt, state.sprites);
      renderer.render(canvasScale, hudPadLeftWorld);
      rafId = window.requestAnimationFrame(tick);
      return;
    }
    accum += frameDt;
    while (accum >= FIXED_DT) {
      stepSimulation();
      accum -= FIXED_DT;
    }
    renderer.render(canvasScale, hudPadLeftWorld);
    rafId = window.requestAnimationFrame(tick);
  }

  const readyPromise = preloadManifestSprites()
    .then(() => {
      if (destroyed) return;
      lastTs = performance.now();
      accum = 0;
      rafId = window.requestAnimationFrame(tick);
    })
    .catch((err) => {
      console.warn('[rebuiltGame] Sprite preload warning:', err);
      state.sprites.error = String(err?.message || err);
      if (destroyed) return;
      lastTs = performance.now();
      accum = 0;
      rafId = window.requestAnimationFrame(tick);
    });

  function localUnmount() {
    if (destroyed) return;
    destroyed = true;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    keysDown.clear();
    dpadPointers.clear();
    touchState.dpadX = 0;
    touchState.dpadY = 0;
    touchState.escDown = false;
    mouseShootDown = false;
    pendingPress.jump = false;
    pendingPress.dash = false;
    pendingPress.ex = false;
    pendingPress.swap = false;
    pendingPress.pause = false;
    for (let i = cleanups.length - 1; i >= 0; i--) {
      try { cleanups[i](); } catch (_) {}
    }
    cleanups.length = 0;
    sfx.close();
    if (root.parentNode) {
      root.parentNode.removeChild(root);
    }
    if (activeInstance && activeInstance.unmount === localUnmount) {
      activeInstance = null;
    }
  }

  activeInstance = { unmount: localUnmount, root, readyPromise, state };
  return { unmount: localUnmount, readyPromise };
}

function unmount() {
  if (activeInstance) activeInstance.unmount();
}

const __default_export__ = { mount, unmount };
    return { mount, unmount, default: __default_export__ };
  })();

  const api = __mods['rebuiltGame'];
  global.CupheadOffline = { mount: api.mount, unmount: api.unmount };

  function autoMount() {
    const el = document.getElementById('cuphead-app');
    if (el && !el.dataset.mounted) {
      el.dataset.mounted = '1';
      api.mount(el);
    }
  }
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', autoMount);
    } else {
      autoMount();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
