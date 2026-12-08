/**
 * Procedural 1930s Cartoon Web Audio SFX Engine
 * Safe against autoplay blocks, muteable, and cleanly disposed on unmount().
 */

export function createSfxEngine() {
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
