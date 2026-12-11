// ============================================================================
// Dungeon of Sword & Magic Audio Engine (Web Audio API + file:// Audio Fallback)
// ============================================================================

class SoundEngine {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.masterGain = null;
    this.bgmBus = null;
    this.sfxBus = null;
    this.foleyBus = null;

    this.isFileProtocol = typeof window !== 'undefined' && window.location && window.location.protocol === 'file:';
    this.useHtmlFallback = this.isFileProtocol;
    this.assetVersion = '1.1.0';

    this.bgmTracks = {
      town:    { path: 'assets/audio/music/bgm_town.mp3',    vol: 0.88 },
      dungeon: { path: 'assets/audio/music/bgm_dungeon.mp3', vol: 0.92 },
      battle:  { path: 'assets/audio/music/bgm_battle.mp3',  vol: 0.86 },
      boss:    { path: 'assets/audio/music/bgm_boss.mp3',    vol: 0.90 },
      ending:  { path: 'assets/audio/music/bgm_ending.mp3',  vol: 0.90 }
    };

    this.cueDefs = {
      // Foley
      step_1:   { path: 'assets/audio/foley/foley_step_1.mp3',   bus: 'foley', vol: 0.48, jitter: 0.035 },
      step_2:   { path: 'assets/audio/foley/foley_step_2.mp3',   bus: 'foley', vol: 0.48, jitter: 0.035 },
      bump:     { path: 'assets/audio/foley/foley_bump.mp3',     bus: 'foley', vol: 0.88, jitter: 0.03 },
      door:     { path: 'assets/audio/foley/foley_door.mp3',     bus: 'foley', vol: 0.90, jitter: 0.03 },
      chest:    { path: 'assets/audio/foley/foley_chest.mp3',    bus: 'foley', vol: 0.92, jitter: 0.02 },
      trap:     { path: 'assets/audio/foley/foley_trap.mp3',     bus: 'foley', vol: 0.95, jitter: 0.02 },
      stairs:   { path: 'assets/audio/foley/foley_stairs.mp3',   bus: 'foley', vol: 0.90, jitter: 0.03 },
      fountain: { path: 'assets/audio/foley/foley_fountain.mp3', bus: 'foley', vol: 0.92, jitter: 0.02 },
      coin:     { path: 'assets/audio/foley/foley_coin.mp3',     bus: 'foley', vol: 0.92, jitter: 0.04 },

      // SFX
      slash:    { path: 'assets/audio/sfx/sfx_slash.mp3',        bus: 'sfx',   vol: 0.92, jitter: 0.04 },
      crit:     { path: 'assets/audio/sfx/sfx_crit.mp3',         bus: 'sfx',   vol: 1.00, jitter: 0.03 },
      hit:      { path: 'assets/audio/sfx/sfx_hit.mp3',          bus: 'sfx',   vol: 0.90, jitter: 0.05 },
      fire:     { path: 'assets/audio/sfx/sfx_fire.mp3',         bus: 'sfx',   vol: 0.92, jitter: 0.03 },
      heal:     { path: 'assets/audio/sfx/sfx_heal.mp3',         bus: 'sfx',   vol: 0.90, jitter: 0.02 },
      secret:   { path: 'assets/audio/sfx/sfx_secret.mp3',       bus: 'sfx',   vol: 0.92, jitter: 0.00 },
      levelup:  { path: 'assets/audio/sfx/sfx_levelup.mp3',      bus: 'sfx',   vol: 0.96, jitter: 0.00, duck: 1.4 },
      victory:  { path: 'assets/audio/sfx/sfx_victory.mp3',      bus: 'sfx',   vol: 0.98, jitter: 0.00, duck: 2.5 },
      click:    { path: 'assets/audio/sfx/sfx_click.mp3',        bus: 'sfx',   vol: 0.68, jitter: 0.03 }
    };

    this.buffers = new Map();       // path -> { buffer, trimStart, trimEnd }
    this.loadingPromises = new Map();
    this.htmlPools = new Map();     // path -> { idx, voices: HTMLAudioElement[] }
    this.htmlBgmEls = new Map();    // mode -> HTMLAudioElement

    this.bgmMode = null;
    this.desiredBgmMode = 'town';
    this.bgmReqId = 0;
    this.activeBgmNode = null;      // { mode, src, gain }
    this.activeHtmlBgm = null;      // { mode, el }
    this.htmlFadeTimers = new Set();
    this.duckTimer = null;

    this.stepToggle = 0;
    this.lastPlayedAt = new Map();
    this.unlocked = false;
    this.preloaded = false;

    const unlockHandler = () => {
      if (!this.enabled) return;
      this.init();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().then(() => this.onUnlocked()).catch(() => {});
      } else {
        this.onUnlocked();
      }
    };

    ['pointerdown', 'keydown', 'touchstart', 'click'].forEach((ev) => {
      window.addEventListener(ev, unlockHandler, { passive: true });
    });

    // Kick off non-blocking preload right away
    if (typeof window !== 'undefined') {
      if (document.readyState === 'loading') {
        window.addEventListener('DOMContentLoaded', () => this.preloadAssets(), { once: true });
      } else {
        setTimeout(() => this.preloadAssets(), 0);
      }
    }
  }

  resolveUrl(path) {
    if (this.isFileProtocol) return path;
    return `${path}?v=${this.assetVersion}`;
  }

  init() {
    if (!this.useHtmlFallback && !this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.knee.value = 12;
        comp.ratio.value = 4;
        comp.attack.value = 0.005;
        comp.release.value = 0.18;

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.92;

        this.bgmBus = this.ctx.createGain();
        this.bgmBus.gain.value = 0.48;

        this.sfxBus = this.ctx.createGain();
        this.sfxBus.gain.value = 0.90;

        this.foleyBus = this.ctx.createGain();
        this.foleyBus.gain.value = 0.86;

        this.bgmBus.connect(this.masterGain);
        this.sfxBus.connect(this.masterGain);
        this.foleyBus.connect(this.masterGain);
        this.masterGain.connect(comp);
        comp.connect(this.ctx.destination);
      } else {
        this.useHtmlFallback = true;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  onUnlocked() {
    if (!this.enabled) return;
    this.unlocked = true;
    this.preloadAssets();

    const target = this.desiredBgmMode;
    if (target) {
      const isPlayingWeb = !this.useHtmlFallback && this.activeBgmNode && this.activeBgmNode.mode === target && this.ctx && this.ctx.state === 'running';
      const isPlayingHtml = this.useHtmlFallback && this.activeHtmlBgm && this.activeHtmlBgm.mode === target && !this.activeHtmlBgm.el.paused;
      if (!isPlayingWeb && !isPlayingHtml) {
        this.bgmMode = null;
        this.playBGM(target);
      }
    }
  }

  preloadAssets() {
    if (this.preloaded) return;
    this.preloaded = true;

    const priorityPaths = [
      this.cueDefs.click.path,
      this.cueDefs.step_1.path,
      this.cueDefs.step_2.path,
      this.cueDefs.bump.path,
      this.cueDefs.door.path,
      this.cueDefs.slash.path,
      this.cueDefs.hit.path,
      this.cueDefs.coin.path,
      this.bgmTracks[this.desiredBgmMode || 'town'].path
    ];

    if (this.useHtmlFallback) {
      priorityPaths.forEach((p) => this.ensureHtmlPool(p, p.includes('/music/') ? 1 : 4));
      setTimeout(() => {
        Object.values(this.cueDefs).forEach((d) => this.ensureHtmlPool(d.path, 4));
        Object.entries(this.bgmTracks).forEach(([m, t]) => this.ensureHtmlBgm(m, t.path));
      }, 250);
      return;
    }

    this.init();
    priorityPaths.forEach((p) => {
      const isMusic = p.includes('/music/');
      this.loadBuffer(p, isMusic).catch(() => {});
    });

    setTimeout(() => {
      if (this.useHtmlFallback) return;
      Object.values(this.cueDefs).forEach((d) => this.loadBuffer(d.path, false).catch(() => {}));
      Object.values(this.bgmTracks).forEach((t) => this.loadBuffer(t.path, true).catch(() => {}));
    }, 300);
  }

  computeTrimBounds(audioBuffer, isMusic) {
    const sr = audioBuffer.sampleRate;
    const len = audioBuffer.length;
    if (len === 0) return { trimStart: 0, trimEnd: 0 };

    const ch0 = audioBuffer.getChannelData(0);
    const ch1 = audioBuffer.numberOfChannels > 1 ? audioBuffer.getChannelData(1) : ch0;
    const threshold = isMusic ? 0.0012 : 0.0015;

    let first = 0;
    const maxScanStart = Math.min(len - 1, Math.floor(sr * (isMusic ? 0.15 : 0.25)));
    for (let i = 0; i <= maxScanStart; i++) {
      if (Math.abs(ch0[i]) > threshold || Math.abs(ch1[i]) > threshold) {
        first = Math.max(0, i - Math.floor(sr * 0.001));
        break;
      }
    }

    let last = len - 1;
    const minScanEnd = Math.max(first + 1, len - Math.floor(sr * 0.15));
    for (let i = len - 1; i >= minScanEnd; i--) {
      if (Math.abs(ch0[i]) > threshold || Math.abs(ch1[i]) > threshold) {
        last = Math.min(len - 1, i + Math.floor(sr * 0.001));
        break;
      }
    }

    const trimStart = first / sr;
    const trimEnd = Math.max(trimStart + 0.05, last / sr);
    return { trimStart, trimEnd };
  }

  loadBuffer(path, isMusic = false) {
    if (this.buffers.has(path)) {
      return Promise.resolve(this.buffers.get(path));
    }
    if (this.loadingPromises.has(path)) {
      return this.loadingPromises.get(path);
    }

    this.init();
    if (this.useHtmlFallback || !this.ctx) {
      return Promise.reject(new Error('HTML fallback active'));
    }

    const url = this.resolveUrl(path);
    const promise = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
        return res.arrayBuffer();
      })
      .then((arr) => this.ctx.decodeAudioData(arr))
      .then((buffer) => {
        const bounds = this.computeTrimBounds(buffer, isMusic);
        const entry = { buffer, trimStart: bounds.trimStart, trimEnd: bounds.trimEnd };
        this.buffers.set(path, entry);
        this.loadingPromises.delete(path);
        return entry;
      })
      .catch((err) => {
        this.loadingPromises.delete(path);
        // Automatic graceful fallback if fetch is blocked by CORS / local file security
        if (!this.buffers.size) {
          this.switchToHtmlFallback();
        }
        throw err;
      });

    this.loadingPromises.set(path, promise);
    return promise;
  }

  switchToHtmlFallback() {
    if (this.useHtmlFallback) return;
    this.useHtmlFallback = true;
    if (this.desiredBgmMode && this.enabled) {
      const mode = this.desiredBgmMode;
      this.bgmMode = null;
      this.playBGM(mode);
    }
  }

  ensureHtmlPool(path, size = 4) {
    let pool = this.htmlPools.get(path);
    if (!pool) {
      const voices = [];
      for (let i = 0; i < size; i++) {
        const a = new Audio(this.resolveUrl(path));
        a.preload = 'auto';
        voices.push(a);
      }
      pool = { idx: 0, voices };
      this.htmlPools.set(path, pool);
    }
    return pool;
  }

  ensureHtmlBgm(mode, path) {
    let el = this.htmlBgmEls.get(mode);
    if (!el) {
      el = new Audio(this.resolveUrl(path));
      el.loop = true;
      el.preload = 'auto';
      this.htmlBgmEls.set(mode, el);
    }
    return el;
  }

  playHtmlCue(def, rate = 1.0) {
    const pool = this.ensureHtmlPool(def.path, 4);
    const voice = pool.voices[pool.idx % pool.voices.length];
    pool.idx = (pool.idx + 1) % pool.voices.length;
    try {
      voice.pause();
      voice.currentTime = 0;
    } catch (_) {}
    const busScale = def.bus === 'foley' ? 0.80 : 0.85;
    voice.volume = Math.max(0, Math.min(1, def.vol * busScale));
    if (rate !== 1.0) {
      if ('preservesPitch' in voice) voice.preservesPitch = false;
      else if ('webkitPreservesPitch' in voice) voice.webkitPreservesPitch = false;
      voice.playbackRate = rate;
    } else {
      voice.playbackRate = 1.0;
    }
    voice.play().catch(() => {});
  }

  duckBGM(durationSec = 1.6) {
    if (this.duckTimer) {
      clearTimeout(this.duckTimer);
      this.duckTimer = null;
    }
    if (!this.useHtmlFallback && this.ctx && this.bgmBus) {
      const now = this.ctx.currentTime;
      this.bgmBus.gain.cancelScheduledValues(now);
      this.bgmBus.gain.setValueAtTime(this.bgmBus.gain.value, now);
      this.bgmBus.gain.linearRampToValueAtTime(0.16, now + 0.08);
      this.bgmBus.gain.linearRampToValueAtTime(0.48, now + durationSec + 0.45);
    } else if (this.useHtmlFallback && this.activeHtmlBgm) {
      const { mode, el } = this.activeHtmlBgm;
      const baseVol = (this.bgmTracks[mode]?.vol || 0.85) * 0.44;
      el.volume = Math.max(0, baseVol * 0.35);
      this.duckTimer = setTimeout(() => {
        if (this.activeHtmlBgm && this.activeHtmlBgm.el === el && this.enabled) {
          el.volume = Math.min(1, baseVol);
        }
      }, durationSec * 1000);
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (!this.enabled) {
      const resumeTarget = this.desiredBgmMode || this.bgmMode || 'town';
      this.stopBGM(true);
      this.desiredBgmMode = resumeTarget;
    } else {
      this.init();
      const mode = this.desiredBgmMode || this.bgmMode || 'town';
      this.bgmMode = null;
      this.sfx('click');
      this.playBGM(mode);
    }
    return this.enabled;
  }

  sfx(name) {
    if (!this.enabled) return;
    this.init();

    let cueKey = name;
    if (name === 'step') {
      cueKey = this.stepToggle === 0 ? 'step_1' : 'step_2';
      this.stepToggle ^= 1;
    }

    const def = this.cueDefs[cueKey] || this.cueDefs.click;
    if (!def) return;

    // Prevent exact same cue from double-firing within 28ms
    const nowMs = performance.now();
    const prevMs = this.lastPlayedAt.get(name) || 0;
    if (nowMs - prevMs < 28) return;
    this.lastPlayedAt.set(name, nowMs);

    const baseRate = def.pitchBase || 1.0;
    const rate = def.jitter > 0
      ? baseRate + (Math.random() * 2 - 1) * def.jitter
      : baseRate;

    if (def.duck) {
      this.duckBGM(def.duck);
    }

    if (this.useHtmlFallback) {
      this.playHtmlCue(def, rate);
      return;
    }

    const cached = this.buffers.get(def.path);
    if (cached && this.ctx && this.ctx.state === 'running') {
      this.playBufferCue(cached, def, rate);
      return;
    }

    // If context is still unlocking or buffer is mid-flight, trigger load & play immediately when ready (within 250ms)
    const reqTime = performance.now();
    this.loadBuffer(def.path, false)
      .then((entry) => {
        if (!this.enabled || performance.now() - reqTime > 300) return;
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().then(() => this.playBufferCue(entry, def, rate)).catch(() => {});
        } else if (this.ctx && this.ctx.state === 'running') {
          this.playBufferCue(entry, def, rate);
        }
      })
      .catch(() => {
        if (this.useHtmlFallback && this.enabled) {
          this.playHtmlCue(def, rate);
        }
      });
  }

  playBufferCue(entry, def, rate) {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = entry.buffer;
    src.playbackRate.setValueAtTime(rate, now);

    const gain = this.ctx.createGain();
    if (def.softAttack) {
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(def.vol, now + def.softAttack);
    } else {
      gain.gain.setValueAtTime(def.vol, now);
    }

    const targetBus = def.bus === 'foley' ? this.foleyBus : this.sfxBus;
    if (def.lowpass) {
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(def.lowpass, now);
      lp.Q.setValueAtTime(0.5, now);
      src.connect(lp);
      lp.connect(gain);
    } else {
      src.connect(gain);
    }
    gain.connect(targetBus || this.masterGain || this.ctx.destination);

    const offset = Math.min(entry.trimStart || 0, Math.max(0, entry.buffer.duration - 0.02));
    src.start(now, offset);
  }

  clearHtmlFadeTimers() {
    for (const id of this.htmlFadeTimers) {
      clearInterval(id);
    }
    this.htmlFadeTimers.clear();
  }

  stopBGM(preserveDesired = false) {
    this.bgmReqId++;
    if (!preserveDesired) {
      this.desiredBgmMode = null;
    }
    this.bgmMode = null;

    if (this.activeBgmNode && this.ctx) {
      const old = this.activeBgmNode;
      this.activeBgmNode = null;
      const now = this.ctx.currentTime;
      try {
        old.gain.gain.cancelScheduledValues(now);
        old.gain.gain.setValueAtTime(Math.max(0.0001, old.gain.gain.value), now);
        old.gain.gain.linearRampToValueAtTime(0.0001, now + 0.25);
        old.src.stop(now + 0.28);
      } catch (_) {}
    }

    this.clearHtmlFadeTimers();
    if (this.activeHtmlBgm) {
      try {
        this.activeHtmlBgm.el.pause();
      } catch (_) {}
      this.activeHtmlBgm = null;
    }
  }

  playBGM(mode) {
    const resolvedMode = this.bgmTracks[mode] ? mode : 'town';
    this.desiredBgmMode = resolvedMode;
    if (!this.enabled) return;

    this.init();

    if (!this.useHtmlFallback) {
      if (this.bgmMode === resolvedMode && this.activeBgmNode && this.activeBgmNode.mode === resolvedMode) {
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        return;
      }
      this.bgmMode = resolvedMode;
      const reqId = ++this.bgmReqId;
      const track = this.bgmTracks[resolvedMode];

      this.loadBuffer(track.path, true)
        .then((entry) => {
          if (!this.enabled || reqId !== this.bgmReqId) return;
          if (!this.ctx) return;
          if (this.ctx.state === 'suspended') {
            // Will auto-start via onUnlocked() on first user gesture
            return;
          }
          this.startWebAudioBGM(resolvedMode, entry, track.vol);
        })
        .catch(() => {
          if (this.useHtmlFallback && this.enabled && reqId === this.bgmReqId) {
            this.bgmMode = null;
            this.playHtmlBGM(resolvedMode);
          }
        });
    } else {
      this.playHtmlBGM(resolvedMode);
    }
  }

  startWebAudioBGM(mode, entry, targetVol) {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const fadeSec = 0.65;

    if (this.activeBgmNode) {
      const prev = this.activeBgmNode;
      this.activeBgmNode = null;
      try {
        prev.gain.gain.cancelScheduledValues(now);
        prev.gain.gain.setValueAtTime(Math.max(0.0001, prev.gain.gain.value), now);
        prev.gain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
        prev.src.stop(now + fadeSec + 0.05);
      } catch (_) {}
    }

    const src = this.ctx.createBufferSource();
    src.buffer = entry.buffer;
    src.loop = true;
    if (entry.trimEnd > entry.trimStart + 1.0) {
      src.loopStart = entry.trimStart;
      src.loopEnd = entry.trimEnd;
    }

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(targetVol, now + fadeSec);

    src.connect(gain);
    gain.connect(this.bgmBus || this.masterGain || this.ctx.destination);

    const startOffset = entry.trimStart || 0;
    src.start(now, startOffset);
    this.activeBgmNode = { mode, src, gain };
    this.bgmMode = mode;
  }

  playHtmlBGM(mode) {
    if (this.bgmMode === mode && this.activeHtmlBgm && this.activeHtmlBgm.mode === mode && !this.activeHtmlBgm.el.paused) {
      return;
    }
    this.bgmMode = mode;
    this.clearHtmlFadeTimers();

    const track = this.bgmTracks[mode] || this.bgmTracks.town;
    const targetVol = Math.min(1, track.vol * 0.44);
    const nextEl = this.ensureHtmlBgm(mode, track.path);

    if (this.activeHtmlBgm && this.activeHtmlBgm.el !== nextEl) {
      const oldEl = this.activeHtmlBgm.el;
      let step = 0;
      const startVol = oldEl.volume;
      const fadeOutId = setInterval(() => {
        step++;
        oldEl.volume = Math.max(0, startVol * (1 - step / 10));
        if (step >= 10) {
          clearInterval(fadeOutId);
          this.htmlFadeTimers.delete(fadeOutId);
          try { oldEl.pause(); } catch (_) {}
        }
      }, 50);
      this.htmlFadeTimers.add(fadeOutId);
    }

    this.activeHtmlBgm = { mode, el: nextEl };
    nextEl.volume = 0.02;
    const playPromise = nextEl.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(() => {
        let step = 0;
        const fadeInId = setInterval(() => {
          step++;
          if (!this.enabled || !this.activeHtmlBgm || this.activeHtmlBgm.el !== nextEl) {
            clearInterval(fadeInId);
            this.htmlFadeTimers.delete(fadeInId);
            return;
          }
          nextEl.volume = Math.min(targetVol, targetVol * (step / 12));
          if (step >= 12) {
            clearInterval(fadeInId);
            this.htmlFadeTimers.delete(fadeInId);
          }
        }, 50);
        this.htmlFadeTimers.add(fadeInId);
      }).catch(() => {
        // Autoplay blocked until first user gesture; onUnlocked() will retry
      });
    }
  }
}

window.AudioSys = new SoundEngine();
