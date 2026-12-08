/**
 * Sprite Animation & Streaming Pack System backed by assets/rebuilt-game/packs/*.json
 * (falling back to manifest.json if packs/ is unavailable).
 * Drives character, boss, stage, map, story, FX, and UI animations via delta-time
 * accumulators while leaving physics hitboxes untouched.
 */

export const BOSS_FORM_ANIM_SETS = {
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

export const BOSS_FORM_ANIM_MAP = Object.fromEntries(
  Object.entries(BOSS_FORM_ANIM_SETS).map(([k, v]) => [k, v.idle])
);

export const BOSS_MUGSHOT_MAP = {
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

export const BOSS_TITLECARD_MAP = {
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

export const BOSS_STAGE_CONFIG = {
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

export function getBossPackId(bossDef) {
  if (!bossDef) return 'boss_veggies';
  if (bossDef.mode === 'run_and_gun') return 'run_and_gun_isle1';
  if (bossDef.mode === 'tutorial' || bossDef.id === 'tutorial') return 'tutorial';
  if (bossDef.mode === 'mausoleum' || String(bossDef.id).startsWith('mausoleum')) return 'boss_mausoleum';
  if (bossDef.mode === 'diceboard' || String(bossDef.id).startsWith('kd_') || bossDef.id === 'kingdice') return 'boss_kingdice';
  return `boss_${bossDef.id}`;
}

export function getPacksForState(state, screenOverride = null, bossDefOverride = null) {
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

export function resolveAnimKey(spriteBank, preferredKey, fallbackKey) {
  const anims = spriteBank?.animations;
  if (!anims) return preferredKey;
  if (anims[preferredKey]?.frames?.length) return preferredKey;
  if (fallbackKey && anims[fallbackKey]?.frames?.length) return fallbackKey;
  return preferredKey;
}

export function getBulletAnimMeta(b, spriteBank) {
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

export function getEnemyBulletAnimMeta(eb, spriteBank) {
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

export function createAssetPackManager(baseUrl, spriteBank, isDestroyed = () => false) {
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

export function createSpriteAnimator(initialAnimKey, opts = {}) {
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

export function createSpriteAnimators() {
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

export function stepAllAnimators(dt, state) {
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

export function drawSprite(ctx, spriteBank, animKey, frameIdx, worldX, worldY, opts = {}) {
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

export function drawSpriteLayer(ctx, spriteBank, animKey, frameIdx, x, y, w, h, opts = {}) {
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
