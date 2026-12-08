/**
 * 1:1 Inkwell Isle I Boss Controllers (Botanic Panic!, Ruse of an Ooze,
 * Threatenin' Zeppelin, Floral Fury, Clip Joint Calamity).
 * Driven at fixed 60Hz by combatEngine.js; rendered via custom fields by renderer.js.
 */

import {
  WORLD_W,
  WORLD_H,
  GROUND_Y,
  FIXED_DT,
  clamp,
  lerp,
  randRange,
  randInt,
} from './constants.js';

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

export function initIsle1BossState(b) {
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

export function onIsle1BossPhaseChange(b) {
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

export function isIsle1BossInvulnerable(b) {
  if (!b || b.def.id !== 'frogs' || !b.custom?.slot) return false;
  if (b.currentPhase.form !== 'frogs_slot') return false;
  const st = b.custom.slot.state;
  return st === 'morphing' || st === 'coin_spit' || st === 'arm_lowering' || st === 'waiting_lever' || st === 'spinning';
}

export function tryParryIsle1Special(ctx, b, p, hb) {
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

export function updateIsle1Boss(ctx, b, p) {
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
