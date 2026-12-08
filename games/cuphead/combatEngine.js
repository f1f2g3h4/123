/**
 * Unified 60Hz Fixed-Timestep Simulation Engine:
 * - Ground Boss Mode (LevelPlayerMotor + 6 weapons + 3 Super Arts + 6 Charms + Platforms)
 * - Plane Shmup Mode (PlanePlayerMotor + Peashot/Bomb + Shrink + Giant Bomb)
 * - Mausoleum Parry-Only Mode (Ghost waves defending the Chalice Urn)
 * - King Dice Casino Board + 9 Mini-Bosses + King Dice Card Parade
 */

import {
  WORLD_W,
  WORLD_H,
  GROUND_Y,
  ARENA_MIN_X,
  ARENA_MAX_X,
  FIXED_DT,
  PLAYER_CONST,
  PLANE_CONST,
  WEAPONS,
  PLANE_WEAPONS,
  calculateGrade,
  clamp,
  lerp,
  randRange,
  randInt,
  getWeaponDef,
  getCharmDef,
} from './constants.js';
import { BOSS_DEFS, KING_DICE_MINI_LIST } from './bossRoster.js';
import { writeSave } from './storyData.js';
import {
  initIsle1BossState,
  onIsle1BossPhaseChange,
  isIsle1BossInvulnerable,
  tryParryIsle1Special,
  updateIsle1Boss,
} from './isle1Bosses.js';

export function rectOverlap(ax, ay, aw, ah, bx, by, bw, bh) {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}

export function circleRectOverlap(cx, cy, cr, rx, ry, rw, rh) {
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

export function createCombatHelpers(state, sfx, onBattleFinished) {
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
