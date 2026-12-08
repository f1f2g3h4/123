/**
 * 1930s Rubber-Hose Canvas 2D Renderer for Cuphead 1:1 Campaign
 * Renders Title, Story Cutscenes, Elder Kettle, 4 Overworld Maps, Shop,
 * Equip & 19-Boss Checklist, Dice Board, Ground/Plane/Mausoleum Battles,
 * HUD, FightText, Death Card, and Sunburst Win Screen using extracted Cuphead assets.
 */

import {
  WORLD_W,
  WORLD_H,
  GROUND_Y,
  WEAPONS,
  PLANE_WEAPONS,
  SUPERS,
  CHARMS,
  PLAYER_CONST,
  clamp,
  formatTime,
  getWeaponDef,
  getCharmDef,
  getSuperDef,
} from './constants.js';
import { MAPS, ISLE_ORDER, ISLE_BOSS_IDS, getIsleContractStats } from './mapData.js';
import { BOSS_DEFS, KING_DICE_MINI_LIST } from './bossRoster.js';
import {
  INTRO_PAGES,
  ELDER_KETTLE_LINES,
  BAD_ENDING_PAGES,
  OUTRO_PAGES,
} from './storyData.js';
import {
  BOSS_FORM_ANIM_MAP,
  BOSS_MUGSHOT_MAP,
  BOSS_STAGE_CONFIG,
  BOSS_TITLECARD_MAP,
  drawSprite,
  drawSpriteLayer,
  getBulletAnimMeta,
  getEnemyBulletAnimMeta,
  resolveAnimKey,
} from './spriteSystem.js';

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

export function createRenderer(ctx, state, actions) {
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
