/**
 * Cuphead 1:1 Campaign Recreation (Mobile-Compatible ES Module)
 * Entrypoint exporting mount(containerEl), unmount(), and default { mount, unmount }.
 */

import {
  WORLD_W,
  WORLD_H,
  FIXED_DT,
  MAP_CONST,
  PLAYER_CONST,
  GRADES,
  WEAPONS,
  SUPERS,
  CHARMS,
  clamp,
  lerp,
} from './cuphead/constants.js';
import {
  INTRO_PAGES,
  ELDER_KETTLE_LINES,
  KING_DICE_MISSING_CONTRACTS,
  KING_DICE_ALL_CONTRACTS,
  BAD_ENDING_PAGES,
  OUTRO_PAGES,
  SHOP_ITEM_POOL,
  DEFAULT_SHOP_SLOTS,
  createDefaultSave,
  loadSave,
  writeSave,
  loadSaveSlots,
  getActiveSlotIndex,
  setActiveSlotIndex,
  deleteSaveSlot,
  exportSaveJson,
  parseImportedSaveJson,
} from './cuphead/storyData.js';
import {
  MAPS,
  getIsleContractStats,
  hasAllWorldContracts,
  isMapPointWalkable,
  resolveMapMove,
} from './cuphead/mapData.js';
import { BOSS_DEFS } from './cuphead/bossRoster.js';
import { createSfxEngine } from './cuphead/sfx.js';
import { createCombatHelpers } from './cuphead/combatEngine.js';
import { createRenderer } from './cuphead/renderer.js';
import {
  createAssetPackManager,
  createSpriteAnimators,
  getPacksForState,
  stepAllAnimators,
} from './cuphead/spriteSystem.js';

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

export function mount(containerEl, options = {}) {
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

export function unmount() {
  if (activeInstance) activeInstance.unmount();
}

export default { mount, unmount };
