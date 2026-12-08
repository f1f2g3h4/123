/**
 * Cuphead Story Cutscenes, NPC Dialogues, Devil Choice, and Persistent Campaign Save
 * Matches IntroCutscene (11 pages), HouseElderKettle, KingDiceCutscene,
 * DevilCutscene (Join/Refuse), and OutroCutscene (6 pages).
 */

export const SAVE_STORAGE_KEY = 'cuphead_rebuilt_campaign_v1';
export const SAVE_SLOTS_KEY = 'cuphead_rebuilt_slots_v2';
export const SHOP_ITEM_POOL = [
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
export const DEFAULT_SHOP_SLOTS = ['spread', 'homing', 'heart', 'smoke'];

export const INTRO_PAGES = [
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

export const ELDER_KETTLE_LINES = [
  'Elder Kettle: "So you boys made a wager with Old Scratch himself... Oh dear, oh my!"',
  'Elder Kettle: "Take this mystic potion — it grants you finger-gun blasts and dash magic! Visit the Tutorial and Isle I Run \'n\' Gun stages for Coins!"',
  'Elder Kettle: "Remember: defeat every debtor on REGULAR difficulty to claim their Soul Contract. Good luck, my boys!"',
];

export const KING_DICE_MISSING_CONTRACTS = [
  'King Dice: "Whoa there, fellas! Counting is clearly not your strong suit."',
  'King Dice: "The Devil said ALL Soul Contracts — on REGULAR difficulty! Go back and finish the list!"',
  'King Dice: "No full stack of contracts, no entry to my Casino floor. Scram!"',
];

export const KING_DICE_ALL_CONTRACTS = [
  'King Dice: "Well, well... looks like you actually bagged every single Soul Contract across all three Isles!"',
  'King Dice: "Still, nobody walks off with the pot while I\'m House Manager. Step up to my Roulette Board — let\'s play!"',
];

export const DEVIL_INTRO_LINE =
  'The Devil: "So, you little mugs actually brought me all the Soul Contracts AND whipped King Dice! Hand them over, join my team, and share the power!"';

export const BAD_ENDING_PAGES = [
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

export const OUTRO_PAGES = [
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

export function createDefaultSave() {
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

export function normalizeShopSlots(rawSlots, ownedWeapons, ownedCharms) {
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

export function normalizeSave(parsed) {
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

export function loadSaveSlots() {
  return readSlotStore();
}

export function getActiveSlotIndex() {
  return readSlotStore().activeSlot;
}

export function setActiveSlotIndex(slotIdx) {
  const idx = [0, 1, 2].includes(slotIdx) ? slotIdx : 0;
  const data = readSlotStore();
  data.activeSlot = idx;
  writeSlotStore(data);
  return idx;
}

export function loadSave(slotIdx = null) {
  const data = readSlotStore();
  const idx = [0, 1, 2].includes(slotIdx) ? slotIdx : data.activeSlot;
  return data.slots[idx] ? normalizeSave(data.slots[idx]) : createDefaultSave();
}

export function writeSave(save, slotIdx = null) {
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

export function deleteSaveSlot(slotIdx) {
  const idx = [0, 1, 2].includes(slotIdx) ? slotIdx : 0;
  const data = readSlotStore();
  data.slots[idx] = null;
  writeSlotStore(data);
  return data;
}

export function exportSaveJson(save, slotIdx = 0) {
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

export function parseImportedSaveJson(jsonText) {
  const parsed = JSON.parse(String(jsonText || ''));
  const rawSave = parsed && typeof parsed === 'object' && parsed.save && typeof parsed.save === 'object'
    ? parsed.save
    : parsed;
  if (!rawSave || typeof rawSave !== 'object') {
    throw new Error('Invalid Cuphead save JSON file.');
  }
  return normalizeSave(rawSave);
}
