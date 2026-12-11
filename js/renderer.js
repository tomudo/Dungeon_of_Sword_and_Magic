// ============================================================================
// DUNGEON OF SWORD & MAGIC RPG - High-Detail 2.5D Raycasting, Lighting & Props
// Ornate Animated Wall Candelabras, Gothic Alcoves, Banners, Chains & Auras
// ============================================================================

(function () {
  const TEX_SIZE = 256;
  const CANDLE_FRAMES = 8;
  const ALCOVE_FRAMES = 4;

  const FLOOR_THEMES = {
    1: {
      accent: '#f0c469',
      flameOuter: '#ff8c24',
      flameMid: '#ffc857',
      flameCore: '#fff9e2',
      glowRgb: [255, 174, 76],
      waxTop: '#fff3d6',
      waxMid: '#e6d0a3',
      waxShade: '#9e8256',
      bannerBg1: '#1d3354',
      bannerBg2: '#101d33',
      bannerTrim: '#e8c167',
      moteRgb: [255, 216, 142],
      emberRgb: [255, 160, 64]
    },
    2: {
      accent: '#62e3be',
      flameOuter: '#1dd1a1',
      flameMid: '#7bed9f',
      flameCore: '#eafff8',
      glowRgb: [82, 235, 190],
      waxTop: '#e3f9f3',
      waxMid: '#b8d8d2',
      waxShade: '#698a89',
      bannerBg1: '#231b42',
      bannerBg2: '#120d26',
      bannerTrim: '#62e3be',
      moteRgb: [120, 245, 212],
      emberRgb: [94, 214, 255]
    },
    3: {
      accent: '#ff9f43',
      flameOuter: '#ff5216',
      flameMid: '#ffae33',
      flameCore: '#fff5cc',
      glowRgb: [255, 132, 46],
      waxTop: '#ffe9c7',
      waxMid: '#d9b384',
      waxShade: '#8a5d3b',
      bannerBg1: '#4d2318',
      bannerBg2: '#29100a',
      bannerTrim: '#ffaf40',
      moteRgb: [255, 178, 92],
      emberRgb: [255, 102, 36]
    },
    4: {
      accent: '#ff6b81',
      flameOuter: '#e82c5a',
      flameMid: '#ff7a9a',
      flameCore: '#ffeef3',
      glowRgb: [255, 92, 132],
      waxTop: '#fbe0e6',
      waxMid: '#cfa3ae',
      waxShade: '#7d4b59',
      bannerBg1: '#4a1228',
      bannerBg2: '#240713',
      bannerTrim: '#f5b8c8',
      moteRgb: [255, 148, 176],
      emberRgb: [255, 77, 109]
    },
    5: {
      accent: '#ffe066',
      flameOuter: '#a55eea',
      flameMid: '#ffd452',
      flameCore: '#fffbe8',
      glowRgb: [255, 206, 96],
      waxTop: '#fff4d9',
      waxMid: '#d8c39c',
      waxShade: '#7d684c',
      bannerBg1: '#24153d',
      bannerBg2: '#0f081d',
      bannerTrim: '#ffe066',
      moteRgb: [255, 224, 122],
      emberRgb: [196, 132, 255]
    },
    6: {
      accent: '#d6a2ff',
      flameOuter: '#8e44ad',
      flameMid: '#d6a2ff',
      flameCore: '#faf2ff',
      glowRgb: [198, 136, 255],
      waxTop: '#f5ebff',
      waxMid: '#cbb7e2',
      waxShade: '#6e568a',
      bannerBg1: '#1a1033',
      bannerBg2: '#090516',
      bannerTrim: '#d6a2ff',
      moteRgb: [216, 174, 255],
      emberRgb: [130, 212, 255]
    }
  };

  class DungeonRenderer {
    constructor(viewCanvas, mapCanvas) {
      this.canvas = typeof viewCanvas === 'string' ? document.getElementById(viewCanvas) : viewCanvas;
      this.ctx = this.canvas.getContext('2d');
      this.mapCanvas = typeof mapCanvas === 'string' ? document.getElementById(mapCanvas) : mapCanvas;
      this.mapCtx = this.mapCanvas ? this.mapCanvas.getContext('2d') : null;

      this.vfxCanvas = document.getElementById('vfx-canvas');
      this.vfxCtx = this.vfxCanvas ? this.vfxCanvas.getContext('2d') : null;

      this.curAngle = 0;
      this.targetAngle = 0;
      this.curX = 1.5;
      this.curY = 1.5;
      this.lastFloor = null;
      this.lastDir = null;
      this.bobPhase = 0;
      this.bobImpulse = 0;
      this.lastTime = performance.now();

      this.textures = {};
      this.sprites = {};
      this.spriteFootprints = {};
      this.spriteShadows = {};
      this.vfxList = [];
      this.ambientMotes = [];
      this.zBuffer = new Float32Array(640);
      this.archClipY = new Float32Array(640);
      this.archClipDist = new Float32Array(640);
      this.doorAnim = {};
      this.floorDoorsCache = {};

      this.syncCanvasSize(true);
      window.addEventListener('resize', () => this.syncCanvasSize(true));
      this.initAmbientMotes();
      this.buildAllTextures();
      this.loadSprites();
    }

    initAmbientMotes() {
      this.ambientMotes = [];
      for (let i = 0; i < 8; i++) {
        this.ambientMotes.push({
          az: Math.random() * Math.PI * 2,
          yNorm: (Math.random() - 0.5) * 0.80,
          depth: 0.24 + Math.random() * 0.72,
          size: 0.75 + Math.random() * 1.05,
          driftX: (Math.random() - 0.5) * 0.05,
          driftY: -(0.015 + Math.random() * 0.035),
          phase: Math.random() * Math.PI * 2,
          speed: 0.9 + Math.random() * 1.3,
          isEmber: false
        });
      }
    }

    syncCanvasSize(force = false) {
      if (!this.canvas) return;
      const parent = this.canvas.parentElement;
      const rectW = parent ? parent.clientWidth : 760;
      const rectH = parent ? parent.clientHeight : 460;
      const targetW = Math.max(480, Math.min(960, Math.floor(rectW)));
      const targetH = Math.max(300, Math.min(640, Math.floor(rectH)));
      if (force || this.canvas.width !== targetW || this.canvas.height !== targetH) {
        this.canvas.width = targetW;
        this.canvas.height = targetH;
        this.zBuffer = new Float32Array(targetW);
        this.archClipY = new Float32Array(targetW);
        this.archClipDist = new Float32Array(targetW);
      }
      if (this.vfxCanvas && (force || this.vfxCanvas.width !== rectW || this.vfxCanvas.height !== rectH)) {
        this.vfxCanvas.width = Math.max(320, rectW);
        this.vfxCanvas.height = Math.max(240, rectH);
      }
    }

    loadSprites() {
      const list = {
        slime: 'assets/monsters/slime.png',
        goblin: 'assets/monsters/goblin.png',
        wraith: 'assets/monsters/wraith.png',
        minotaur: 'assets/monsters/minotaur.png',
        mimic: 'assets/monsters/mimic.png',
        boss_knight: 'assets/monsters/boss_knight.png',
        boss_lich: 'assets/monsters/boss_lich.png',
        boss_forge: 'assets/monsters/boss_forge.png',
        boss_eclipse: 'assets/monsters/boss_eclipse.png',
        boss_dragon: 'assets/monsters/boss_dragon.png',
        boss_abyss_archon: 'assets/monsters/boss_abyss_archon.png',
        puzzle_altar: 'assets/npcs/puzzle_altar.png',
        npc_vanguard: 'assets/npcs/npc_vanguard.png',
        npc_scholar: 'assets/npcs/npc_scholar.png',
        npc_smith: 'assets/npcs/npc_smith.png',
        npc_oracle: 'assets/npcs/npc_oracle.png',
        npc_spirit: 'assets/npcs/npc_spirit.png',
        prop_chest: 'assets/props/chest.png',
        prop_fountain: 'assets/props/fountain.png',
        prop_stairs_up: 'assets/props/stairs_up.png',
        prop_stairs_down: 'assets/props/stairs_down.png',
        prop_stele: 'assets/props/stele.png',
        prop_portal: 'assets/props/boss_portal.png'
      };
      for (const [k, src] of Object.entries(list)) {
        const img = new Image();
        img.onload = () => this.prepareSpriteGrounding(k, img);
        img.src = src;
        this.sprites[k] = img;
        if (img.complete && img.naturalWidth > 0) {
          this.prepareSpriteGrounding(k, img);
        }
      }
    }

    prepareSpriteGrounding(key, img) {
      if (!img || !img.naturalWidth || !img.naturalHeight) return;

      // 1. Auto-Footprint Analysis (scans real alpha pixels to eliminate floating gap)
      try {
        const scanSize = 160;
        const scanCanvas = document.createElement('canvas');
        scanCanvas.width = scanSize;
        scanCanvas.height = scanSize;
        const sctx = scanCanvas.getContext('2d', { willReadFrequently: true });
        if (sctx) {
          sctx.clearRect(0, 0, scanSize, scanSize);
          sctx.drawImage(img, 0, 0, scanSize, scanSize);
          const data = sctx.getImageData(0, 0, scanSize, scanSize).data;
          let topY = scanSize;
          let botY = -1;
          for (let y = 0; y < scanSize; y++) {
            const rowOff = y * scanSize * 4;
            for (let x = 0; x < scanSize; x++) {
              if (data[rowOff + x * 4 + 3] >= 48) {
                if (y < topY) topY = y;
                if (y > botY) botY = y;
              }
            }
          }
          if (botY >= 0) {
            const objH = Math.max(1, botY - topY + 1);
            const bandH = Math.max(4, Math.round(objH * 0.14));
            let minX = scanSize;
            let maxX = -1;
            for (let y = Math.max(0, botY - bandH); y <= botY; y++) {
              const rowOff = y * scanSize * 4;
              for (let x = 0; x < scanSize; x++) {
                if (data[rowOff + x * 4 + 3] >= 48) {
                  if (x < minX) minX = x;
                  if (x > maxX) maxX = x;
                }
              }
            }
            if (maxX >= minX) {
              this.spriteFootprints[key] = {
                botPad: (scanSize - 1 - botY) / scanSize,
                cx: ((minX + maxX) * 0.5) / scanSize,
                fw: (maxX - minX + 1) / scanSize
              };
            }
          }
        }
      } catch (_) {
        // Fallback to pre-measured SPRITE_META if canvas readback is blocked (e.g. file:// CORS)
      }

      // 2. Pre-bake Soft Silhouette Shadow Canvas (matches exact shape & perspective angle)
      try {
        const baseSize = 160;
        const pad = 16;
        const fullSize = baseSize + pad * 2;

        const silCanvas = document.createElement('canvas');
        silCanvas.width = fullSize;
        silCanvas.height = fullSize;
        const silCtx = silCanvas.getContext('2d');
        if (!silCtx) return;
        silCtx.drawImage(img, pad, pad, baseSize, baseSize);
        silCtx.globalCompositeOperation = 'source-in';
        silCtx.fillStyle = '#000000';
        silCtx.fillRect(0, 0, fullSize, fullSize);
        silCtx.globalCompositeOperation = 'source-over';

        const blurCanvas = document.createElement('canvas');
        blurCanvas.width = fullSize;
        blurCanvas.height = fullSize;
        const bctx = blurCanvas.getContext('2d');
        if (!bctx) return;
        if ('filter' in bctx) {
          bctx.filter = 'blur(4.5px)';
          bctx.drawImage(silCanvas, 0, 0);
          bctx.filter = 'none';
        } else {
          bctx.globalAlpha = 0.28;
          for (const [ox, oy] of [[-3,0],[3,0],[0,-3],[0,3],[-2,-2],[2,2],[-2,2],[2,-2]]) {
            bctx.drawImage(silCanvas, ox, oy);
          }
          bctx.globalAlpha = 0.65;
          bctx.drawImage(silCanvas, 0, 0);
        }

        this.spriteShadows[key] = {
          canvas: blurCanvas,
          padRatio: pad / baseSize
        };
      } catch (_) {
        // Ignore if offscreen canvas creation fails
      }
    }

    triggerStepBob() {
      // Disabled vertical camera shake to keep dungeon movement & idle view rock-steady
      this.bobImpulse = 0;
    }

    spawnVFX(type = 'slash', colorOrOpts = null) {
      if (!this.vfxCanvas) return;
      const W = this.vfxCanvas.width;
      const H = this.vfxCanvas.height;
      const now = performance.now();
      const opts = (colorOrOpts && typeof colorOrOpts === 'object') ? colorOrOpts : { color: colorOrOpts };
      const tx = typeof opts.x === 'number' ? opts.x : (typeof opts.normX === 'number' ? W * opts.normX : W * 0.50);
      const ty = typeof opts.y === 'number' ? opts.y : (typeof opts.normY === 'number' ? H * opts.normY : H * 0.45);
      const sc = Math.max(0.65, Math.min(1.65, opts.scale || 1.0));
      const isCrit = !!opts.isCrit;

      let kind = type || 'slash';
      if (kind === 'fire') kind = 'fireball';

      const sparks = [];
      const extra = [];
      let dur = 420;
      let color = opts.color || '#ffeaa7';

      if (kind === 'slash' || kind === 'heavy_slash' || kind === 'twin_slash') {
        dur = kind === 'heavy_slash' ? 430 : (kind === 'twin_slash' ? 390 : 350);
        color = opts.color || (kind === 'heavy_slash' ? '#ff9f43' : (kind === 'twin_slash' ? '#d6a2e8' : '#ffeaa7'));
        const count = kind === 'heavy_slash' ? 24 : 18;
        for (let i = 0; i < count; i++) {
          const t = i / Math.max(1, count - 1);
          const ang = -0.75 + (Math.random() - 0.5) * 1.6;
          const spd = (95 + Math.random() * 220) * sc;
          sparks.push({
            x: tx + (t - 0.5) * 110 * sc + (Math.random() - 0.5) * 16,
            y: ty + (t - 0.5) * 96 * sc + (Math.random() - 0.5) * 16,
            vx: Math.cos(ang) * spd * (Math.random() < 0.5 ? 1 : -1),
            vy: Math.sin(ang) * spd - 20,
            r: (2.2 + Math.random() * 3.6) * (isCrit ? 1.25 : 1.0)
          });
        }
      } else if (kind === 'pierce') {
        dur = 360;
        color = opts.color || '#a8e6ff';
        for (let i = 0; i < 20; i++) {
          const spread = (Math.random() - 0.5) * 0.68;
          const baseAng = -Math.PI * 0.38 + spread;
          const spd = (140 + Math.random() * 260) * sc;
          sparks.push({
            x: tx + (Math.random() - 0.5) * 14,
            y: ty + (Math.random() - 0.5) * 14,
            vx: Math.cos(baseAng) * spd,
            vy: Math.sin(baseAng) * spd,
            r: 2 + Math.random() * 3.4
          });
        }
      } else if (kind === 'blunt') {
        dur = 410;
        color = opts.color || '#ffd166';
        for (let i = 0; i < 22; i++) {
          const ang = (i / 22) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
          const spd = (80 + Math.random() * 210) * sc;
          sparks.push({
            x: tx,
            y: ty,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            r: 2.8 + Math.random() * 4.2
          });
        }
      } else if (kind === 'arrow' || kind === 'chakram') {
        dur = kind === 'chakram' ? 450 : 370;
        color = opts.color || (kind === 'chakram' ? '#c56cf0' : '#7bed9f');
        for (let i = 0; i < 18; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = (70 + Math.random() * 190) * sc;
          sparks.push({
            x: tx,
            y: ty,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            r: 2 + Math.random() * 3.2
          });
        }
      } else if (kind === 'fireball' || kind === 'pyra' || kind === 'inferno') {
        dur = kind === 'inferno' ? 620 : (kind === 'pyra' ? 520 : 440);
        color = opts.color || (kind === 'inferno' ? '#ff3838' : (kind === 'pyra' ? '#ff6348' : '#ff7f50'));
        const pCount = kind === 'inferno' ? 38 : (kind === 'pyra' ? 30 : 24);
        const spanX = kind === 'inferno' ? 150 * sc : (kind === 'pyra' ? 125 * sc : 32 * sc);
        for (let i = 0; i < pCount; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = (55 + Math.random() * 210) * sc;
          sparks.push({
            x: tx + (Math.random() - 0.5) * spanX,
            y: ty + (Math.random() - 0.5) * 34 * sc,
            vx: Math.cos(ang) * spd * 0.7,
            vy: -Math.abs(Math.sin(ang) * spd) - (45 + Math.random() * 90),
            r: (3.2 + Math.random() * 5.5) * sc
          });
        }
      } else if (kind === 'glacies') {
        dur = 540;
        color = opts.color || '#74c7ff';
        for (let i = 0; i < 26; i++) {
          sparks.push({
            x: tx + (Math.random() - 0.5) * 145 * sc,
            y: ty - (70 + Math.random() * 90) * sc,
            vx: (45 + Math.random() * 75) * sc,
            vy: (190 + Math.random() * 180) * sc,
            r: (3 + Math.random() * 4.5) * sc
          });
        }
      } else if (kind === 'fulgur') {
        dur = 480;
        color = opts.color || '#68d8ff';
        for (let b = 0; b < 3; b++) {
          const pts = [];
          const bx = tx + (b - 1) * 34 * sc + (Math.random() - 0.5) * 16;
          const steps = 8;
          for (let s = 0; s <= steps; s++) {
            const f = s / steps;
            pts.push({
              x: bx + (s === 0 || s === steps ? 0 : (Math.random() - 0.5) * 44 * sc),
              y: f * (ty + 18 * sc)
            });
          }
          extra.push(pts);
        }
        for (let i = 0; i < 20; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 90 + Math.random() * 230;
          sparks.push({ x: tx, y: ty, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, r: 2.2 + Math.random() * 3.5 });
        }
      } else if (kind === 'solaris') {
        dur = 520;
        color = opts.color || '#ffe066';
        for (let i = 0; i < 24; i++) {
          const ang = (i / 24) * Math.PI * 2;
          const spd = (65 + Math.random() * 170) * sc;
          sparks.push({
            x: tx + (Math.random() - 0.5) * 28,
            y: ty + (Math.random() - 0.5) * 28,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 35,
            r: 2.6 + Math.random() * 3.8
          });
        }
      } else if (kind === 'astralis' || kind === 'aoe') {
        dur = kind === 'astralis' ? 680 : 540;
        color = opts.color || (kind === 'astralis' ? '#d980fa' : '#a569bd');
        for (let i = 0; i < 38; i++) {
          const ang = (i / 38) * Math.PI * 2 + Math.random() * 0.2;
          const spd = 95 + Math.random() * 300;
          sparks.push({
            x: W * 0.5 + (Math.random() - 0.5) * 60,
            y: H * 0.45 + (Math.random() - 0.5) * 40,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd * 0.68,
            r: 3 + Math.random() * 5.2
          });
        }
      } else if (kind === 'sopor' || kind === 'umbra') {
        dur = 580;
        color = opts.color || (kind === 'sopor' ? '#9b8cff' : '#8e44ad');
        for (let i = 0; i < 20; i++) {
          const ang = (i / 20) * Math.PI * 2;
          sparks.push({
            x: tx + Math.cos(ang) * (18 + Math.random() * 56) * sc,
            y: ty + Math.sin(ang) * (12 + Math.random() * 36) * sc,
            vx: kind === 'umbra' ? -Math.cos(ang) * 52 : (Math.random() - 0.5) * 32,
            vy: kind === 'umbra' ? -Math.sin(ang) * 38 : -(28 + Math.random() * 48),
            r: (6 + Math.random() * 12) * sc
          });
        }
      } else if (kind === 'arcane_bolt') {
        dur = 420;
        color = opts.color || '#63cdda';
        for (let i = 0; i < 20; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 75 + Math.random() * 190;
          sparks.push({ x: tx, y: ty, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, r: 2.5 + Math.random() * 3.8 });
        }
      } else if (kind === 'heal' || kind === 'chorus' || kind === 'shield_buff' || kind === 'revive') {
        dur = kind === 'revive' ? 680 : (kind === 'chorus' ? 620 : 540);
        color = opts.color || (kind === 'shield_buff' ? '#74b9ff' : (kind === 'revive' ? '#ffeaa7' : '#58d68d'));
        const count = kind === 'chorus' ? 32 : 24;
        for (let i = 0; i < count; i++) {
          sparks.push({
            x: W * (0.14 + Math.random() * 0.72),
            y: H * (kind === 'chorus' ? (0.15 + Math.random() * 0.55) : (0.62 + Math.random() * 0.30)),
            vx: (Math.random() - 0.5) * 28,
            vy: kind === 'chorus' ? (60 + Math.random() * 90) : -(80 + Math.random() * 115),
            r: 2.8 + Math.random() * 4.2
          });
        }
      }

      this.vfxList.push({ type: kind, color, start: now, dur, tx, ty, sc, isCrit, sparks, extra });
    }

    renderVFX(now, dt) {
      if (!this.vfxCtx || !this.vfxCanvas) return;
      const ctx = this.vfxCtx;
      const W = this.vfxCanvas.width;
      const H = this.vfxCanvas.height;
      ctx.clearRect(0, 0, W, H);
      if (this.vfxList.length === 0) return;

      const drawStar4 = (cx, cy, r) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy - r);
        ctx.quadraticCurveTo(cx, cy, cx + r, cy);
        ctx.quadraticCurveTo(cx, cy, cx, cy + r);
        ctx.quadraticCurveTo(cx, cy, cx - r, cy);
        ctx.quadraticCurveTo(cx, cy, cx, cy - r);
        ctx.closePath();
        ctx.fill();
      };

      const keep = [];
      for (const fx of this.vfxList) {
        const p = (now - fx.start) / fx.dur;
        if (p >= 1) continue;
        keep.push(fx);
        const alpha = Math.max(0, 1 - p);
        const tx = fx.tx;
        const ty = fx.ty;
        const sc = fx.sc || 1.0;

        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (fx.type === 'slash' || fx.type === 'heavy_slash' || fx.type === 'twin_slash') {
          const reach = (fx.type === 'heavy_slash' ? 96 : 78) * sc;
          const sweep = Math.min(1, p * 2.4);
          const drawArcSlash = (ax0, ay0, cx0, cy0, ax1, ay1, mainCol, wMul = 1) => {
            const ex = ax0 + (ax1 - ax0) * sweep;
            const ey = ay0 + (ay1 - ay0) * sweep;
            ctx.globalAlpha = alpha;
            ctx.shadowColor = mainCol;
            ctx.shadowBlur = 18;
            ctx.strokeStyle = mainCol;
            ctx.lineWidth = Math.max(2.5, (1 - p) * 14 * sc * wMul);
            ctx.beginPath();
            ctx.moveTo(ax0, ay0);
            ctx.quadraticCurveTo(cx0, cy0, ex, ey);
            ctx.stroke();
            ctx.shadowBlur = 0;
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = Math.max(1.2, (1 - p) * 5.2 * sc * wMul);
            ctx.beginPath();
            ctx.moveTo(ax0, ay0);
            ctx.quadraticCurveTo(cx0, cy0, ex, ey);
            ctx.stroke();
          };

          if (fx.type === 'slash') {
            drawArcSlash(tx - reach * 0.88, ty - reach * 0.78, tx + reach * 0.16, ty - reach * 0.12, tx + reach * 0.86, ty + reach * 0.78, fx.color, 1.0);
          } else if (fx.type === 'heavy_slash') {
            drawArcSlash(tx - reach * 0.95, ty - reach * 0.92, tx + reach * 0.25, ty - reach * 0.08, tx + reach * 0.92, ty + reach * 0.86, fx.color, 1.38);
            ctx.globalAlpha = alpha * 0.85;
            ctx.strokeStyle = '#ffd166';
            ctx.lineWidth = Math.max(2, (1 - p) * 6);
            ctx.beginPath();
            ctx.ellipse(tx, ty + reach * 0.56, (26 + p * 95) * sc, (8 + p * 26) * sc, 0, 0, Math.PI * 2);
            ctx.stroke();
          } else {
            drawArcSlash(tx - reach * 0.86, ty - reach * 0.75, tx, ty - reach * 0.14, tx + reach * 0.86, ty + reach * 0.75, fx.color, 0.92);
            if (p > 0.12) {
              drawArcSlash(tx + reach * 0.86, ty - reach * 0.72, tx, ty - reach * 0.10, tx - reach * 0.86, ty + reach * 0.76, '#74c7ff', 0.92);
            }
          }

          ctx.globalAlpha = alpha * 0.9;
          ctx.fillStyle = '#ffffff';
          drawStar4(tx, ty, (18 + (fx.isCrit ? 12 : 0)) * (1 - p * 0.6) * sc);
          for (const sp of fx.sparks) {
            sp.x += sp.vx * dt;
            sp.y += sp.vy * dt;
            ctx.fillStyle = Math.random() < 0.45 ? '#ffffff' : fx.color;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, Math.max(0.8, sp.r * alpha), 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (fx.type === 'pierce') {
          const ang = -Math.PI * 0.36;
          const ux = Math.cos(ang);
          const uy = Math.sin(ang);
          const tipDist = (-45 + Math.min(1, p * 2.5) * 135) * sc;
          const tailDist = tipDist - 125 * sc;
          ctx.globalAlpha = alpha;
          ctx.shadowColor = fx.color;
          ctx.shadowBlur = 18;
          ctx.strokeStyle = fx.color;
          ctx.lineWidth = Math.max(2.5, (1 - p) * 11 * sc);
          ctx.beginPath();
          ctx.moveTo(tx + ux * tailDist, ty + uy * tailDist);
          ctx.lineTo(tx + ux * tipDist, ty + uy * tipDist);
          ctx.stroke();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = Math.max(1.2, (1 - p) * 4.5 * sc);
          ctx.stroke();

          for (let rIdx = 0; rIdx < 2; rIdx++) {
            const rp = Math.max(0, p - rIdx * 0.14);
            if (rp <= 0) continue;
            ctx.globalAlpha = Math.max(0, (1 - rp) * 0.82);
            ctx.strokeStyle = rIdx === 0 ? '#ffffff' : fx.color;
            ctx.lineWidth = Math.max(1.5, (1 - rp) * 4);
            ctx.beginPath();
            ctx.ellipse(tx, ty, (14 + rp * 64) * sc, (8 + rp * 34) * sc, ang + Math.PI * 0.5, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.fillStyle = '#ffffff';
          drawStar4(tx, ty, 22 * alpha * sc);
          for (const sp of fx.sparks) {
            sp.x += sp.vx * dt;
            sp.y += sp.vy * dt;
            ctx.globalAlpha = alpha;
            ctx.fillStyle = fx.color;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, Math.max(0.8, sp.r * alpha), 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (fx.type === 'blunt') {
          const rad = (20 + p * 86) * sc;
          const grad = ctx.createRadialGradient(tx, ty, 2, tx, ty, rad);
          grad.addColorStop(0, 'rgba(255,255,255,0.95)');
          grad.addColorStop(0.38, fx.color);
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.globalAlpha = alpha * 0.85;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(tx, ty, rad, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = alpha;
          ctx.strokeStyle = '#fff5cc';
          ctx.lineWidth = Math.max(2, (1 - p) * 7 * sc);
          ctx.beginPath();
          ctx.arc(tx, ty, (16 + p * 68) * sc, 0, Math.PI * 2);
          ctx.stroke();

          const spikes = 8;
          ctx.strokeStyle = fx.color;
          ctx.lineWidth = Math.max(1.8, (1 - p) * 5 * sc);
          for (let i = 0; i < spikes; i++) {
            const a = (i / spikes) * Math.PI * 2 + 0.2;
            ctx.beginPath();
            ctx.moveTo(tx + Math.cos(a) * 10 * sc, ty + Math.sin(a) * 10 * sc);
            ctx.lineTo(tx + Math.cos(a) * (28 + p * 58) * sc, ty + Math.sin(a) * (28 + p * 58) * sc);
            ctx.stroke();
          }
          for (const sp of fx.sparks) {
            sp.x += sp.vx * dt;
            sp.y += sp.vy * dt;
            ctx.fillStyle = '#fff3c4';
            ctx.fillRect(sp.x - sp.r * 0.5, sp.y - sp.r * 0.5, sp.r * alpha * 1.4, sp.r * alpha * 1.4);
          }
        } else if (fx.type === 'arrow' || fx.type === 'chakram') {
          const startX = W * 0.5 + (tx - W * 0.5) * 0.25;
          const startY = H * 0.92;
          const flyP = Math.min(1, p * 2.8);
          const cx = startX + (tx - startX) * flyP;
          const cy = startY + (ty - startY) * flyP;
          ctx.globalAlpha = alpha;
          ctx.shadowColor = fx.color;
          ctx.shadowBlur = 14;
          if (fx.type === 'arrow') {
            const ang = Math.atan2(ty - startY, tx - startX);
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 3.2 * sc;
            ctx.beginPath();
            ctx.moveTo(cx - Math.cos(ang) * 52 * sc, cy - Math.sin(ang) * 52 * sc);
            ctx.lineTo(cx, cy);
            ctx.stroke();
            if (p >= 0.30) {
              const imp = (p - 0.30) / 0.70;
              ctx.strokeStyle = fx.color;
              ctx.lineWidth = Math.max(1.6, (1 - imp) * 5);
              ctx.beginPath();
              ctx.arc(tx, ty, (12 + imp * 52) * sc, 0, Math.PI * 2);
              ctx.stroke();
              ctx.fillStyle = '#ffffff';
              drawStar4(tx, ty, 20 * (1 - imp) * sc);
            }
          } else {
            const spin = p * Math.PI * 7;
            const r = 24 * sc;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(spin);
            ctx.strokeStyle = fx.color;
            ctx.lineWidth = 4 * sc;
            ctx.beginPath();
            ctx.arc(0, 0, r, 0, Math.PI * 2);
            ctx.stroke();
            for (let k = 0; k < 4; k++) {
              const ka = (k / 4) * Math.PI * 2;
              ctx.beginPath();
              ctx.moveTo(Math.cos(ka) * r * 0.6, Math.sin(ka) * r * 0.6);
              ctx.lineTo(Math.cos(ka + 0.45) * r * 1.45, Math.sin(ka + 0.45) * r * 1.45);
              ctx.stroke();
            }
            ctx.restore();
          }
          for (const sp of fx.sparks) {
            if (p < 0.25) continue;
            sp.x += sp.vx * dt;
            sp.y += sp.vy * dt;
            ctx.fillStyle = fx.color;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, Math.max(0.8, sp.r * alpha), 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (fx.type === 'fireball' || fx.type === 'pyra' || fx.type === 'inferno') {
          const maxR = (fx.type === 'inferno' ? 145 : (fx.type === 'pyra' ? 115 : 85)) * sc;
          const rad = 18 + p * maxR;
          if (fx.type === 'inferno') {
            ctx.globalAlpha = alpha * 0.22;
            ctx.fillStyle = '#ff2e00';
            ctx.fillRect(0, 0, W, H);
          }
          const cols = fx.type === 'inferno' ? [-68, 0, 68] : (fx.type === 'pyra' ? [-46, 46] : [0]);
          for (const ox of cols) {
            const px = tx + ox * sc;
            const grad = ctx.createRadialGradient(px, ty, 4, px, ty, rad * (ox === 0 ? 1 : 0.78));
            grad.addColorStop(0, '#fffbe6');
            grad.addColorStop(0.32, '#ffbe3b');
            grad.addColorStop(0.65, fx.color);
            grad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.globalAlpha = alpha * 0.86;
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(px, ty - p * (fx.type === 'fireball' ? 10 : 34), rad * 0.85, rad * (fx.type === 'fireball' ? 0.85 : 1.25), 0, 0, Math.PI * 2);
            ctx.fill();
          }
          for (const pt of fx.sparks) {
            pt.x += pt.vx * dt;
            pt.y += pt.vy * dt;
            ctx.globalAlpha = alpha * 0.92;
            ctx.fillStyle = Math.random() < 0.35 ? '#fff3b0' : fx.color;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, Math.max(0.9, pt.r * alpha), 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (fx.type === 'glacies') {
          ctx.globalAlpha = alpha * 0.18;
          ctx.fillStyle = '#74c7ff';
          ctx.fillRect(0, 0, W, H);

          ctx.globalAlpha = alpha * 0.9;
          ctx.strokeStyle = '#d6f5ff';
          ctx.shadowColor = '#48dbfb';
          ctx.shadowBlur = 16;
          ctx.lineWidth = Math.max(1.8, (1 - p) * 4.5 * sc);
          const hexR = (24 + p * 78) * sc;
          for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + p * 0.5;
            ctx.beginPath();
            ctx.moveTo(tx, ty);
            ctx.lineTo(tx + Math.cos(a) * hexR, ty + Math.sin(a) * hexR * 0.75);
            ctx.stroke();
          }
          for (const pt of fx.sparks) {
            pt.x += pt.vx * dt;
            pt.y += pt.vy * dt;
            ctx.fillStyle = '#e8fbff';
            ctx.beginPath();
            ctx.moveTo(pt.x, pt.y - pt.r * 1.8);
            ctx.lineTo(pt.x + pt.r * 0.8, pt.y);
            ctx.lineTo(pt.x, pt.y + pt.r * 1.8);
            ctx.lineTo(pt.x - pt.r * 0.8, pt.y);
            ctx.closePath();
            ctx.fill();
          }
        } else if (fx.type === 'fulgur') {
          if (p < 0.28) {
            ctx.globalAlpha = (1 - p / 0.28) * 0.26;
            ctx.fillStyle = '#dff9fb';
            ctx.fillRect(0, 0, W, H);
          }
          ctx.globalAlpha = alpha;
          ctx.shadowColor = '#48dbfb';
          ctx.shadowBlur = 20;
          for (const bolt of fx.extra) {
            ctx.strokeStyle = fx.color;
            ctx.lineWidth = Math.max(2.5, (1 - p) * 9 * sc);
            ctx.beginPath();
            bolt.forEach((pt, idx) => {
              const jx = pt.x + (idx === 0 || idx === bolt.length - 1 ? 0 : (Math.random() - 0.5) * 10);
              if (idx === 0) ctx.moveTo(jx, pt.y);
              else ctx.lineTo(jx, pt.y);
            });
            ctx.stroke();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = Math.max(1.2, (1 - p) * 3.5 * sc);
            ctx.stroke();
          }
          ctx.fillStyle = '#ffffff';
          drawStar4(tx, ty, 30 * alpha * sc);
          for (const sp of fx.sparks) {
            sp.x += sp.vx * dt;
            sp.y += sp.vy * dt;
            ctx.fillStyle = '#a8f0ff';
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, Math.max(0.8, sp.r * alpha), 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (fx.type === 'solaris') {
          const bw = (38 + (1 - p) * 36) * sc;
          const beam = ctx.createLinearGradient(tx - bw, 0, tx + bw, 0);
          beam.addColorStop(0, 'rgba(255, 224, 102, 0)');
          beam.addColorStop(0.5, `rgba(255, 248, 205, ${(alpha * 0.88).toFixed(3)})`);
          beam.addColorStop(1, 'rgba(255, 224, 102, 0)');
          ctx.fillStyle = beam;
          ctx.fillRect(tx - bw, 0, bw * 2, ty + 36 * sc);

          ctx.globalAlpha = alpha;
          ctx.strokeStyle = '#ffe066';
          ctx.shadowColor = '#ffd43b';
          ctx.shadowBlur = 18;
          ctx.lineWidth = Math.max(2, (1 - p) * 5 * sc);
          ctx.beginPath();
          ctx.ellipse(tx, ty + 16 * sc, (26 + p * 68) * sc, (9 + p * 22) * sc, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = '#fffbe8';
          drawStar4(tx, ty, 34 * alpha * sc);
          for (const sp of fx.sparks) {
            sp.x += sp.vx * dt;
            sp.y += sp.vy * dt;
            ctx.fillStyle = '#ffeaa7';
            drawStar4(sp.x, sp.y, Math.max(1.5, sp.r * alpha * 1.5));
          }
        } else if (fx.type === 'astralis' || fx.type === 'aoe') {
          ctx.globalAlpha = alpha * 0.28;
          ctx.fillStyle = fx.color;
          ctx.fillRect(0, 0, W, H);

          const cx = W * 0.5;
          const cy = H * 0.46;
          ctx.globalAlpha = alpha * 0.92;
          ctx.strokeStyle = fx.color;
          ctx.shadowColor = fx.color;
          ctx.shadowBlur = 20;
          ctx.lineWidth = Math.max(2, (1 - p) * 6);
          ctx.beginPath();
          ctx.ellipse(cx, cy + 28, 45 + p * W * 0.42, 18 + p * H * 0.16, 0, 0, Math.PI * 2);
          ctx.stroke();

          if (fx.type === 'astralis') {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(p * Math.PI * 1.4);
            ctx.strokeStyle = '#f8e8ff';
            ctx.lineWidth = Math.max(1.5, (1 - p) * 3.8);
            const rOut = 36 + p * 165;
            for (let k = 0; k < 2; k++) {
              ctx.beginPath();
              for (let v = 0; v < 4; v++) {
                const a = (v / 4) * Math.PI * 2 + k * (Math.PI / 4);
                const vx = Math.cos(a) * rOut;
                const vy = Math.sin(a) * rOut * 0.68;
                if (v === 0) ctx.moveTo(vx, vy);
                else ctx.lineTo(vx, vy);
              }
              ctx.closePath();
              ctx.stroke();
            }
            ctx.restore();
          }
          for (const m of fx.sparks) {
            m.x += m.vx * dt;
            m.y += m.vy * dt;
            ctx.fillStyle = Math.random() < 0.5 ? '#ffffff' : fx.color;
            drawStar4(m.x, m.y, Math.max(1.5, m.r * alpha * 1.4));
          }
        } else if (fx.type === 'sopor' || fx.type === 'umbra') {
          const isDark = fx.type === 'umbra';
          for (const m of fx.sparks) {
            m.x += m.vx * dt;
            m.y += m.vy * dt;
            const g = ctx.createRadialGradient(m.x, m.y, 1, m.x, m.y, m.r * 2.2);
            g.addColorStop(0, isDark ? `rgba(26, 8, 42, ${(alpha * 0.85).toFixed(3)})` : `rgba(182, 168, 255, ${(alpha * 0.62).toFixed(3)})`);
            g.addColorStop(0.6, isDark ? `rgba(142, 68, 173, ${(alpha * 0.45).toFixed(3)})` : `rgba(116, 185, 255, ${(alpha * 0.25).toFixed(3)})`);
            g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.r * 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = alpha * 0.85;
          ctx.strokeStyle = isDark ? '#c56cf0' : '#d6ccff';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.ellipse(tx, ty, (isDark ? (78 - p * 48) : (26 + p * 64)) * sc, (isDark ? (46 - p * 26) : (14 + p * 32)) * sc, 0, 0, Math.PI * 2);
          ctx.stroke();
        } else if (fx.type === 'arcane_bolt') {
          const sx = W * 0.5;
          const sy = H * 0.88;
          const fp = Math.min(1, p * 2.5);
          const bx = sx + (tx - sx) * fp;
          const by = sy + (ty - sy) * fp;
          ctx.globalAlpha = alpha;
          ctx.shadowColor = fx.color;
          ctx.shadowBlur = 16;
          ctx.strokeStyle = fx.color;
          ctx.lineWidth = 6 * sc;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.quadraticCurveTo((sx + tx) * 0.5 - 32, (sy + ty) * 0.5, bx, by);
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          drawStar4(bx, by, 22 * sc);
          for (const sp of fx.sparks) {
            if (p < 0.25) continue;
            sp.x += sp.vx * dt;
            sp.y += sp.vy * dt;
            ctx.fillStyle = fx.color;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, Math.max(0.8, sp.r * alpha), 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (fx.type === 'heal' || fx.type === 'chorus' || fx.type === 'shield_buff' || fx.type === 'revive') {
          ctx.globalAlpha = alpha * 0.24;
          const g = ctx.createLinearGradient(0, fx.type === 'chorus' ? 0 : H, 0, fx.type === 'chorus' ? H : H * 0.22);
          g.addColorStop(0, fx.color);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, W, H);

          if (fx.type === 'shield_buff') {
            ctx.globalAlpha = alpha * 0.86;
            ctx.strokeStyle = fx.color;
            ctx.shadowColor = fx.color;
            ctx.shadowBlur = 18;
            ctx.lineWidth = Math.max(2.5, (1 - p) * 6);
            ctx.beginPath();
            ctx.arc(W * 0.5, H * 0.92, Math.min(W, H) * (0.42 + p * 0.18), Math.PI * 1.12, Math.PI * 1.88);
            ctx.stroke();
          } else if (fx.type === 'revive') {
            const rw = 52 * (1 - p * 0.4);
            const rg = ctx.createLinearGradient(W * 0.5 - rw, 0, W * 0.5 + rw, 0);
            rg.addColorStop(0, 'rgba(255,234,167,0)');
            rg.addColorStop(0.5, `rgba(255,250,220,${(alpha * 0.85).toFixed(3)})`);
            rg.addColorStop(1, 'rgba(255,234,167,0)');
            ctx.fillStyle = rg;
            ctx.fillRect(W * 0.5 - rw, 0, rw * 2, H);
          }

          ctx.globalAlpha = alpha * 0.95;
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = fx.color;
          ctx.shadowBlur = 12;
          for (const m of fx.sparks) {
            m.x += m.vx * dt;
            m.y += m.vy * dt;
            drawStar4(m.x, m.y, Math.max(1.8, m.r * alpha * 1.5));
          }
        }
        ctx.restore();
      }
      this.vfxList = keep;
    }

    createTexCanvas() {
      const c = document.createElement('canvas');
      c.width = TEX_SIZE;
      c.height = TEX_SIZE;
      return c;
    }

    hash(x, y, seed = 1) {
      const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
      return n - Math.floor(n);
    }

    // ==========================================================================
    // HIGH-DETAIL FLOOR-SPECIFIC WALLS (Crypt Stone, Archive, Excavated Mine,
    // Gothic Cathedral, Obsidian Fortress, Cosmic Abyss) - 256x256
    // ==========================================================================
    buildStoneWall(baseR, baseG, baseB, accentType = 'crypt') {
      const c = this.createTexCanvas();
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(TEX_SIZE, TEX_SIZE);
      const d = img.data;
      const S = TEX_SIZE / 64; // 4.0

      // ---- B3F: EXCAVATED ROCK-CUT MINE & DEEPFORGE CAVERN WALL ----
      if (accentType === 'mine') {
        for (let y = 0; y < TEX_SIZE; y++) {
          const dampAO = y > 52 * S ? (y - 52 * S) / (12 * S) : (y < 8 * S ? (8 * S - y) / (12 * S) * 0.65 : 0);
          for (let x = 0; x < TEX_SIZE; x++) {
            // Layered jagged strata (angled geological rock bands)
            const wave1 = Math.sin(x * 0.045 + y * 0.015) * 14 + Math.cos(x * 0.11 - y * 0.03) * 6;
            const strataY = y + wave1;
            const bandIdx = Math.floor(strataY / 26);
            const bandFrac = ((strataY % 26) + 26) % 26;
            const seam = bandFrac < 2.2 || bandFrac > 24.4;
            const bandTint = (this.hash(bandIdx, 11, 7) - 0.5) * 30;

            // Rough fractured rock facets (chunky chiseled rock face)
            const cx = Math.floor((x + Math.sin(y * 0.08) * 7) / 22);
            const cy = Math.floor((y + Math.cos(x * 0.07) * 5) / 18);
            const facetTint = (this.hash(cx, cy, 19) - 0.5) * 26;
            const facetEdgeX = ((x + Math.round(Math.sin(y * 0.08) * 7)) % 22 + 22) % 22;
            const facetLight = facetEdgeX < 3 ? 18 : (facetEdgeX > 18 ? -18 : 0);

            // Diagonal pickaxe chisel scars
            const chisel = Math.sin((x * 0.65 + y * 0.35) * 0.45 + this.hash(cx, cy, 29) * 6.28);
            const chiselMark = (chisel > 0.92 && this.hash(Math.floor(x / 3), Math.floor(y / 3), 31) > 0.55) ? -22 : 0;

            // Fine basalt grit
            const grit = (this.hash(x, y, 13) - 0.5) * 20;

            let r = baseR + bandTint + facetTint + facetLight + chiselMark + grit;
            let g = baseG + bandTint * 0.9 + facetTint * 0.85 + facetLight * 0.85 + chiselMark + grit;
            let b = baseB + bandTint * 0.75 + facetTint * 0.75 + facetLight * 0.7 + chiselMark + grit;

            if (seam) {
              r *= 0.36; g *= 0.34; b *= 0.34;
            }

            // Natural metallic copper/iron mineral flecks & subtle deep-fissure heat near floor
            if (this.hash(Math.floor(x / 3), Math.floor(y / 3), 43) > 0.962 && !seam) {
              r = Math.min(255, r + 72); g = Math.min(255, g + 48); b = Math.min(255, b + 18);
            } else if (seam && y > 180 && this.hash(Math.floor(x / 4), bandIdx, 47) > 0.72) {
              r = Math.min(255, r + 62); g = Math.min(255, g + 24); b += 4;
            }

            // Rough rubble plinth at base
            if (y > 232) {
              const rubble = (this.hash(Math.floor(x / 5), Math.floor(y / 4), 51) - 0.5) * 26;
              r = r * 0.72 + rubble; g = g * 0.70 + rubble; b = b * 0.68 + rubble;
            }

            if (dampAO > 0) {
              const ao = 1 - dampAO * 0.42;
              r *= ao; g *= ao; b *= ao;
            }

            const idx = (y * TEX_SIZE + x) * 4;
            d[idx] = Math.max(0, Math.min(255, r));
            d[idx + 1] = Math.max(0, Math.min(255, g));
            d[idx + 2] = Math.max(0, Math.min(255, b));
            d[idx + 3] = 255;
          }
        }
        ctx.putImageData(img, 0, 0);
        return c;
      }

      // ---- B1F, B2F, B4F, B5F, B6F: ARCHITECTURAL MASONRY / MONOLITH WALLS ----
      const rowStarts = accentType === 'crypt'
        ? [0, 12 * S, 26 * S, 42 * S, 56 * S, 64 * S]
        : (accentType === 'obsidian' || accentType === 'abyss'
          ? [0, 16 * S, 32 * S, 48 * S, 64 * S]
          : [0, 14 * S, 30 * S, 48 * S, 64 * S]);
      const numRows = rowStarts.length - 1;

      for (let y = 0; y < TEX_SIZE; y++) {
        let rowIdx = 0;
        for (let ri = 0; ri < numRows; ri++) {
          if (y >= rowStarts[ri] && y < rowStarts[ri + 1]) { rowIdx = ri; break; }
        }
        const rowTop = rowStarts[rowIdx];
        const rowBot = rowStarts[rowIdx + 1] - 1;
        const blockW = accentType === 'crypt'
          ? (rowIdx % 2 === 0 ? 28 : 22) * S
          : (accentType === 'obsidian' ? 32 * S : (rowIdx % 2 === 0 ? 32 : 26) * S);
        const offset = Math.floor((rowIdx * 17 + 5) * S);

        const isCornice = y < 3.6 * S;
        const isCorniceLip = y >= 3.6 * S && y < 5.2 * S;
        const isPlinth = y >= 59.2 * S;
        const isPlinthBevel = y >= 58.0 * S && y < 59.2 * S;
        const dampAO = y > 49 * S ? (y - 49 * S) / (15 * S) : (y < 9 * S ? (9 * S - y) / (14 * S) * 0.55 : 0);

        for (let x = 0; x < TEX_SIZE; x++) {
          const jitterScale = accentType === 'crypt' ? 2.8 : (accentType === 'obsidian' ? 0.4 : 1.6);
          const jitter = Math.round((this.hash(Math.floor(y / 3), rowIdx, 5) - 0.5) * jitterScale);
          const bw = Math.round(blockW);
          const bx = (x + offset + jitter + TEX_SIZE) % bw;
          const mThick = accentType === 'crypt' ? 2 : 1;
          const mortarH = (y <= rowTop + mThick || y >= rowBot - mThick);
          const mortarV = (!isCornice && !isPlinth) && (bx <= mThick || bx >= bw - mThick - 1);
          const mortar = mortarH || mortarV;

          // Crisp 3D block beveling (extra deep for B1F Crypt stone blocks)
          const bevW = accentType === 'crypt' ? 6 : 4;
          const bevelTop = !mortar && (y <= rowTop + bevW || bx <= bevW);
          const bevelBot = !mortar && (y >= rowBot - bevW || bx >= bw - bevW - 1);

          const blockId = rowIdx * 14 + Math.floor(((x + offset) % TEX_SIZE) / blockW);
          const tintAmp = accentType === 'crypt' ? 30 : 22;
          const blockTint = (this.hash(blockId, rowIdx, 3) - 0.5) * tintAmp;
          const coarseWave = Math.sin(x * 0.085 + blockId) * Math.cos(y * 0.105 - rowIdx) * (accentType === 'obsidian' ? 4.0 : 7.5);
          const grainAmp = accentType === 'crypt' ? 18 : (accentType === 'obsidian' ? 8 : 13);
          const grain = (this.hash(x, y, 9) - 0.5) * grainAmp + coarseWave;
          const fineCrack = Math.abs(Math.sin((x / S) * 0.27 + Math.cos((y / S) * 0.34) * 2.35)) < (accentType === 'crypt' ? 0.036 : 0.025);

          let r = baseR + blockTint + grain;
          let g = baseG + blockTint + grain;
          let b = baseB + blockTint + grain;

          if (accentType === 'cathedral' && !mortar) {
            const vein = Math.sin(x * 0.06 + Math.sin(y * 0.05) * 3.1);
            if (vein > 0.84) { r += 26; g -= 6; b += 4; }
          }
          if (accentType === 'obsidian' && !mortar) {
            const sheen = Math.sin((x + y) * 0.04 + blockId) * 0.5 + 0.5;
            r += sheen * 10; g += sheen * 8; b += sheen * 16;
          }

          if (isCornice) {
            r = baseR * 1.15 + grain * 0.45;
            g = baseG * 1.13 + grain * 0.45;
            b = baseB * 1.10 + grain * 0.45;
            if (y < 1.3 * S) { r += 24; g += 22; b += 18; }
            if (accentType === 'obsidian' && y > 2.2 * S && y < 3.1 * S) { r = 212; g = 172; b = 68; }
            if (accentType === 'archive' && y > 2.1 * S && y < 3.0 * S) { r = 64; g = 185; b = 158; }
          } else if (isCorniceLip) {
            r *= 0.34; g *= 0.34; b *= 0.38;
          } else if (isPlinthBevel) {
            r += 26; g += 24; b += 20;
            if (accentType === 'obsidian') { r = 190; g = 152; b = 58; }
          } else if (isPlinth) {
            r = baseR * 0.74 + grain * 0.4;
            g = baseG * 0.74 + grain * 0.4;
            b = baseB * 0.78 + grain * 0.4;
          } else if (mortar) {
            r *= 0.24; g *= 0.24; b *= 0.29;
          } else if (bevelTop) {
            const lift = accentType === 'crypt' ? 28 : 20;
            r += lift; g += lift - 2; b += lift - 3;
          } else if (bevelBot) {
            const drop = accentType === 'crypt' ? 24 : 18;
            r -= drop; g -= drop; b -= drop - 2;
          }

          if (fineCrack && !mortar && this.hash(Math.floor(x / 2), Math.floor(y / 2), 21) > 0.46) {
            r *= 0.50; g *= 0.50; b *= 0.54;
          }

          if (accentType === 'crypt') {
            const mossMask = (y > 42 * S && this.hash(Math.floor(x / 2), Math.floor(y / 2), 33) > 0.62)
              || (mortarH && y > 24 * S && this.hash(Math.floor(x / 3), rowIdx, 37) > 0.52);
            if (mossMask) {
              r = r * 0.48 + 16;
              g = g * 0.66 + 50;
              b = b * 0.48 + 18;
            }
          } else if (accentType === 'archive' && mortar && ((x + y) % 14 <= 1)) {
            r += 18; g += 96; b += 86;
          } else if (accentType === 'cathedral' && ((mortar && (x + y) % 15 <= 1) || (y > 46 * S && this.hash(x, y, 41) > 0.80))) {
            r = Math.min(255, r + 108); g = g * 0.48 + 8; b = b * 0.58 + 22;
          } else if (accentType === 'obsidian' && mortarH && (x % 16 < 12)) {
            r = Math.min(255, r + 132); g = Math.min(255, g + 102); b = Math.min(255, b + 32);
          } else if (accentType === 'abyss' && mortar && ((x + y * 2) % 15 <= 1)) {
            r = Math.min(255, r + 68); g = Math.min(255, g + 46); b = Math.min(255, b + 124);
          }

          if (dampAO > 0) {
            const ao = 1 - dampAO * 0.38;
            r *= ao; g *= ao; b *= ao;
          }

          const idx = (y * TEX_SIZE + x) * 4;
          d[idx]     = Math.max(0, Math.min(255, r));
          d[idx + 1] = Math.max(0, Math.min(255, g));
          d[idx + 2] = Math.max(0, Math.min(255, b));
          d[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      return c;
    }

    // ==========================================================================
    // FLOOR-SPECIFIC ARCHITECTURAL RELIEF WALLS (256x256, Realistic Stone/Timber)
    // B1F: Crypt Stone Blind Arch | B2F: Fluted Archive Pilaster | B3F: Mine Timber Frame
    // B4F: Gothic Ribbed Stone Arch | B5F: Obsidian Monolith Pillar | B6F: Basalt Monolith
    // ==========================================================================
    buildThemeFeatureWall(baseWall, floorId) {
      const c = this.createTexCanvas();
      const ctx = c.getContext('2d');
      ctx.drawImage(baseWall, 0, 0);

      // Helper: draw realistic weathered stone/marble pilaster column with pixel-noise grain
      const drawStonePilaster = (x, y, w, h, rgbLight, rgbMid, rgbDark, flutes = 2) => {
        // Cast drop shadow onto wall
        ctx.fillStyle = 'rgba(4, 5, 10, 0.52)';
        ctx.fillRect(x + 4, y + 2, w + 2, h);

        const g = ctx.createLinearGradient(x, 0, x + w, 0);
        g.addColorStop(0.0, rgbLight);
        g.addColorStop(0.28, rgbMid);
        g.addColorStop(0.75, rgbDark);
        g.addColorStop(1.0, 'rgba(8, 9, 14, 0.95)');
        ctx.fillStyle = g;
        ctx.fillRect(x, y, w, h);

        // Carved vertical fluting grooves
        if (flutes > 0) {
          const step = w / (flutes + 1);
          for (let fi = 1; fi <= flutes; fi++) {
            const fx = Math.round(x + step * fi);
            ctx.fillStyle = 'rgba(4, 5, 10, 0.44)';
            ctx.fillRect(fx - 1, y + 14, 2, h - 28);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.10)';
            ctx.fillRect(fx + 1, y + 14, 1, h - 28);
          }
        }

        // Subtle stone block seams & weathering grain on column
        for (let sy = y + 36; sy < y + h - 20; sy += 42) {
          ctx.fillStyle = 'rgba(4, 5, 10, 0.42)';
          ctx.fillRect(x, sy, w, 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
          ctx.fillRect(x, sy + 2, w, 1);
        }

        // Capital (top) & Plinth (bottom) stone blocks
        ctx.fillStyle = rgbLight;
        ctx.fillRect(x - 3, y, w + 6, 10);
        ctx.fillStyle = 'rgba(4, 5, 10, 0.50)';
        ctx.fillRect(x - 3, y + 10, w + 6, 3);
        ctx.fillStyle = rgbDark;
        ctx.fillRect(x - 3, y + h - 12, w + 6, 12);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.fillRect(x - 3, y + h - 12, w + 6, 2);
      };

      if (floorId === 1) {
        // --- B1F: SOLID CRYPT STONE PILASTERS & CARVED DADO MOLDING (NO DOOR-LIKE ARCH) ---
        // Subtle carved stone dado rail & top cornice band so the wall stays unmistakably solid
        ctx.fillStyle = 'rgba(18, 22, 30, 0.34)';
        ctx.fillRect(42, 166, 172, 7);
        ctx.fillStyle = 'rgba(185, 195, 212, 0.15)';
        ctx.fillRect(42, 164, 172, 2);
        ctx.fillStyle = 'rgba(18, 22, 30, 0.30)';
        ctx.fillRect(42, 46, 172, 6);
        ctx.fillStyle = 'rgba(185, 195, 212, 0.13)';
        ctx.fillRect(42, 44, 172, 2);

        // Flanking rough stone crypt buttress pilasters
        drawStonePilaster(14, 18, 28, 224, '#5a6275', '#424959', '#282d3a', 1);
        drawStonePilaster(214, 18, 28, 224, '#5a6275', '#424959', '#282d3a', 1);
        return c;
      }

      if (floorId === 2) {
        // --- B2F: CLASSICAL ARCHIVE FLUTED STONE PILASTERS & LIGHT STONE PANEL ---
        ctx.fillStyle = 'rgba(8, 14, 16, 0.18)';
        ctx.fillRect(50, 38, 156, 184);
        ctx.strokeStyle = 'rgba(120, 185, 175, 0.16)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(52, 40, 152, 180);

        ctx.fillStyle = 'rgba(14, 22, 24, 0.42)';
        ctx.fillRect(52, 168, 152, 6);
        ctx.fillStyle = 'rgba(130, 195, 185, 0.14)';
        ctx.fillRect(52, 166, 152, 2);

        drawStonePilaster(16, 16, 28, 226, '#486063', '#34474a', '#1e2b2e', 2);
        drawStonePilaster(212, 16, 28, 226, '#486063', '#34474a', '#1e2b2e', 2);
        return c;
      }

      if (floorId === 3) {
        // --- B3F: EXCAVATED MINE TIMBER SUPPORT FRAME ---
        const drawMineTimber = (x, y, w, h, vert) => {
          ctx.fillStyle = 'rgba(5, 4, 3, 0.62)';
          ctx.fillRect(x + (vert ? 5 : 0), y + (vert ? 0 : 6), w, h);

          const grad = vert
            ? ctx.createLinearGradient(x, y, x + w, y)
            : ctx.createLinearGradient(x, y, x, y + h);
          grad.addColorStop(0.0, '#593b25');
          grad.addColorStop(0.35, '#422918');
          grad.addColorStop(0.80, '#2b1a0f');
          grad.addColorStop(1.0, '#170d07');
          ctx.fillStyle = grad;
          ctx.fillRect(x, y, w, h);

          for (let i = 2; i < (vert ? w : h); i += 3) {
            const dark = this.hash(i, x + y, 71) > 0.45;
            ctx.strokeStyle = dark ? 'rgba(12, 6, 3, 0.42)' : 'rgba(140, 96, 62, 0.14)';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            if (vert) {
              ctx.moveTo(x + i, y);
              ctx.lineTo(x + i + (this.hash(i, 3, 73) - 0.5) * 2, y + h);
            } else {
              ctx.moveTo(x, y + i);
              ctx.lineTo(x + w, y + i + (this.hash(i, 5, 73) - 0.5) * 2);
            }
            ctx.stroke();
          }
          ctx.fillStyle = 'rgba(180, 128, 86, 0.14)';
          if (vert) ctx.fillRect(x, y, 2, h); else ctx.fillRect(x, y, w, 2);
        };

        drawMineTimber(16, 24, 28, 232, true);
        drawMineTimber(212, 24, 28, 232, true);
        drawMineTimber(0, 10, 256, 26, false);

        ctx.save();
        ctx.strokeStyle = 'rgba(5, 4, 3, 0.55)';
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.moveTo(42, 86); ctx.lineTo(90, 34);
        ctx.moveTo(214, 86); ctx.lineTo(166, 34);
        ctx.stroke();
        ctx.strokeStyle = '#3a2415';
        ctx.lineWidth = 13;
        ctx.beginPath();
        ctx.moveTo(40, 82); ctx.lineTo(88, 32);
        ctx.moveTo(216, 82); ctx.lineTo(168, 32);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#24272f';
        ctx.fillRect(14, 36, 32, 10);
        ctx.fillRect(210, 36, 32, 10);
        ctx.fillRect(14, 212, 32, 10);
        ctx.fillRect(210, 212, 32, 10);
        ctx.fillStyle = '#737b8c';
        for (const ry of [41, 217]) {
          for (const rx of [21, 39, 217, 235]) {
            ctx.beginPath(); ctx.arc(rx, ry, 2.2, 0, Math.PI * 2); ctx.fill();
          }
        }
        return c;
      }

      if (floorId === 4) {
        // --- B4F: GOTHIC RIBBED PILASTERS & CARVED STONE MOLDING (NO DOOR-LIKE ARCH) ---
        ctx.fillStyle = 'rgba(18, 6, 12, 0.22)';
        ctx.fillRect(44, 46, 168, 120);
        ctx.strokeStyle = 'rgba(195, 110, 128, 0.20)';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(48, 50, 160, 112);
        ctx.fillStyle = 'rgba(20, 7, 13, 0.45)';
        ctx.fillRect(42, 168, 172, 7);
        ctx.fillStyle = 'rgba(205, 125, 142, 0.18)';
        ctx.fillRect(42, 166, 172, 2);

        drawStonePilaster(14, 16, 26, 226, '#5c2c3a', '#421d28', '#240d15', 2);
        drawStonePilaster(216, 16, 26, 226, '#5c2c3a', '#421d28', '#240d15', 2);
        return c;
      }

      if (floorId === 5) {
        // --- B5F: OBSIDIAN MONOLITH PILASTERS WITH ANTIQUE-GOLD BANDING ---
        ctx.fillStyle = 'rgba(5, 4, 10, 0.20)';
        ctx.fillRect(48, 32, 160, 196);
        ctx.strokeStyle = 'rgba(204, 164, 66, 0.26)';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(52, 36, 152, 188);

        drawStonePilaster(16, 16, 28, 226, '#3c3157', '#261e3b', '#130e21', 2);
        drawStonePilaster(212, 16, 28, 226, '#3c3157', '#261e3b', '#130e21', 2);

        ctx.fillStyle = 'rgba(210, 170, 68, 0.58)';
        for (const px of [14, 210]) {
          ctx.fillRect(px, 28, 32, 4);
          ctx.fillRect(px, 224, 32, 4);
        }
        return c;
      }

      // --- B6F: FRACTURED BASALT MONOLITH RIBS WITH SUBTLE DEEP-SEAM LUMINESCENCE ---
      ctx.fillStyle = 'rgba(4, 3, 12, 0.22)';
      ctx.fillRect(54, 28, 148, 202);
      for (const gx of [54, 202]) {
        const lg = ctx.createLinearGradient(gx - 10, 0, gx + 10, 0);
        lg.addColorStop(0, 'rgba(150, 95, 235, 0)');
        lg.addColorStop(0.5, 'rgba(165, 110, 255, 0.24)');
        lg.addColorStop(1, 'rgba(150, 95, 235, 0)');
        ctx.fillStyle = lg;
        ctx.fillRect(gx - 10, 24, 20, 210);
      }
      drawStonePilaster(16, 16, 28, 226, '#332854', '#21193b', '#100b21', 1);
      drawStonePilaster(212, 16, 28, 226, '#332854', '#21193b', '#100b21', 1);
      return c;
    }

    // ==========================================================================
    // REUSABLE CANDLE & FLAME PAINTER (Beeswax Body, Drips, Wick & Multi-Layer Flame)
    // ==========================================================================
    drawSingleCandle(ctx, cx, topY, botY, radius, theme, flameScale, leanX, stretchY, sparkSeed = 0) {
      const h = Math.max(8, botY - topY);
      const [gr, gg, gb] = theme.glowRgb;

      // 1. Candle cast shadow on wall behind it
      ctx.fillStyle = 'rgba(6, 7, 12, 0.45)';
      ctx.beginPath();
      ctx.roundRect(cx - radius + 2.5, topY + 2, radius * 2, h, 2);
      ctx.fill();

      // 2. Cylindrical beeswax body with 3D lighting
      const bodyGrad = ctx.createLinearGradient(cx - radius, topY, cx + radius, topY);
      bodyGrad.addColorStop(0.0, theme.waxShade);
      bodyGrad.addColorStop(0.28, theme.waxTop);
      bodyGrad.addColorStop(0.58, theme.waxMid);
      bodyGrad.addColorStop(1.0, theme.waxShade);
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.roundRect(cx - radius, topY, radius * 2, h, [2, 2, 1, 1]);
      ctx.fill();

      // 3. Subsurface translucent warm wax scattering near top rim!
      const sssH = Math.min(h * 0.62, radius * 2.8);
      const sssGrad = ctx.createLinearGradient(cx, topY - 1, cx, topY + sssH);
      sssGrad.addColorStop(0.0, `rgba(${gr}, ${gg}, ${gb}, 0.82)`);
      sssGrad.addColorStop(0.45, `rgba(${gr}, ${Math.max(0, gg - 25)}, ${Math.max(0, gb - 35)}, 0.34)`);
      sssGrad.addColorStop(1.0, `rgba(${gr}, ${gg}, ${gb}, 0)`);
      ctx.fillStyle = sssGrad;
      ctx.fillRect(cx - radius + 0.5, topY, radius * 2 - 1, sssH);

      // 4. Concave melted wax pool ellipse on top
      ctx.fillStyle = theme.waxTop;
      ctx.beginPath();
      ctx.ellipse(cx, topY + 1.2, radius, Math.max(2.0, radius * 0.34), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgba(${gr}, ${gg}, ${gb}, 0.55)`;
      ctx.beginPath();
      ctx.ellipse(cx, topY + 1.4, radius * 0.72, Math.max(1.2, radius * 0.22), 0, 0, Math.PI * 2);
      ctx.fill();

      // 5. Organic solidified wax drips & hanging wax icicles
      const drips = [
        { dx: -radius * 0.62, w: 2.4, len: h * 0.52 + ((sparkSeed * 5) % 9) },
        { dx:  radius * 0.18, w: 2.8, len: h * 0.78 + ((sparkSeed * 7) % 11) },
        { dx:  radius * 0.68, w: 2.1, len: h * 0.42 + ((sparkSeed * 3) % 8) }
      ];
      for (const dr of drips) {
        const dx = cx + dr.dx;
        const dLen = Math.min(h + 12, dr.len);
        ctx.fillStyle = 'rgba(15, 12, 10, 0.28)';
        ctx.beginPath();
        ctx.roundRect(dx - dr.w * 0.4 + 1, topY + 2, dr.w, dLen, dr.w * 0.5);
        ctx.fill();

        ctx.fillStyle = theme.waxTop;
        ctx.beginPath();
        ctx.roundRect(dx - dr.w * 0.5, topY + 1.5, dr.w, dLen, dr.w * 0.5);
        ctx.fill();

        // Teardrop bead at end of wax drip
        ctx.beginPath();
        ctx.arc(dx, topY + 1.5 + dLen, dr.w * 0.66, 0, Math.PI * 2);
        ctx.fill();
      }

      // 6. Charred braided wick + glowing ember tip
      const wickH = Math.max(4.5, radius * 0.68);
      const wickTopX = cx + leanX * 0.22;
      const wickTopY = topY - wickH + 1.5;
      ctx.strokeStyle = '#1b1412';
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, topY + 1.5);
      ctx.quadraticCurveTo(cx, topY - wickH * 0.5, wickTopX, wickTopY);
      ctx.stroke();

      ctx.fillStyle = '#ff6b2b';
      ctx.beginPath();
      ctx.arc(wickTopX, wickTopY + 0.5, 1.5, 0, Math.PI * 2);
      ctx.fill();

      // 7. Multi-layered animated teardrop flame
      const fBaseY = wickTopY + 1.5;
      const fH = (22 * flameScale) * stretchY;
      const fW = (7.4 * flameScale) * (1.0 / Math.sqrt(stretchY));
      const tipX = wickTopX + leanX;
      const tipY = fBaseY - fH;

      // Soft individual flame aura
      const haloR = fH * 1.45;
      const halo = ctx.createRadialGradient(wickTopX + leanX * 0.35, fBaseY - fH * 0.42, 1, wickTopX + leanX * 0.35, fBaseY - fH * 0.42, haloR);
      halo.addColorStop(0.0, `rgba(${gr}, ${gg}, ${gb}, 0.56)`);
      halo.addColorStop(0.45, `rgba(${gr}, ${gg}, ${gb}, 0.18)`);
      halo.addColorStop(1.0, `rgba(${gr}, ${gg}, ${gb}, 0)`);
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(wickTopX + leanX * 0.35, fBaseY - fH * 0.42, haloR, 0, Math.PI * 2);
      ctx.fill();

      // Blue oxygen collar at base of flame
      ctx.fillStyle = 'rgba(82, 152, 255, 0.52)';
      ctx.beginPath();
      ctx.ellipse(wickTopX, fBaseY - 1.5, fW * 0.58, fW * 0.45, 0, 0, Math.PI * 2);
      ctx.fill();

      // Helper for organic teardrop flame path
      const fillTeardrop = (scaleW, scaleH, yOff, fillStyle) => {
        const rw = fW * scaleW;
        const rh = fH * scaleH;
        const by = fBaseY + yOff;
        const tx = wickTopX + leanX * scaleH;
        const ty = by - rh;
        ctx.fillStyle = fillStyle;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.bezierCurveTo(wickTopX + rw * 1.25 + leanX * 0.45, by - rh * 0.52, wickTopX + rw * 1.05, by + rw * 0.22, wickTopX, by + rw * 0.26);
        ctx.bezierCurveTo(wickTopX - rw * 1.05, by + rw * 0.22, wickTopX - rw * 1.25 + leanX * 0.45, by - rh * 0.52, tx, ty);
        ctx.closePath();
        ctx.fill();
      };

      fillTeardrop(1.00, 1.00, 0, theme.flameOuter);
      fillTeardrop(0.70, 0.78, -0.8, theme.flameMid);
      fillTeardrop(0.38, 0.48, -1.5, theme.flameCore);
    }

    // ==========================================================================
    // ORNATE 3-CANDLE GOTHIC WROUGHT-IRON WALL CANDELABRA (8 Animated Frames)
    // ==========================================================================
    buildCandelabraFrame(baseWall, floorId, frameIdx) {
      const c = this.createTexCanvas();
      const ctx = c.getContext('2d');
      const theme = FLOOR_THEMES[floorId] || FLOOR_THEMES[1];
      const [gr, gg, gb] = theme.glowRgb;
      ctx.drawImage(baseWall, 0, 0);

      const midX = TEX_SIZE * 0.5; // 128
      const t = (frameIdx / CANDLE_FRAMES) * Math.PI * 2;
      const pulse = 0.95 + Math.sin(t) * 0.05;

      // 1. Subtle soot trace above single wall sconce
      const soot = ctx.createRadialGradient(midX, 68, 3, midX, 68, 26);
      soot.addColorStop(0, 'rgba(6, 6, 10, 0.30)');
      soot.addColorStop(1, 'rgba(6, 6, 10, 0)');
      ctx.fillStyle = soot;
      ctx.fillRect(midX - 28, 36, 56, 56);

      // 2. Soft, understated candlelight wash on surrounding stone
      const glowY = 94;
      const outerGlow = ctx.createRadialGradient(midX, glowY, 4, midX, glowY, 68 * pulse);
      outerGlow.addColorStop(0.0, `rgba(255, 244, 210, ${(0.30 * pulse).toFixed(3)})`);
      outerGlow.addColorStop(0.32, `rgba(${gr}, ${gg}, ${gb}, ${(0.20 * pulse).toFixed(3)})`);
      outerGlow.addColorStop(0.68, `rgba(${gr}, ${Math.max(0, gg - 28)}, ${Math.max(0, gb - 35)}, ${(0.07 * pulse).toFixed(3)})`);
      outerGlow.addColorStop(1.0, `rgba(${gr}, ${gg}, ${gb}, 0)`);
      ctx.fillStyle = outerGlow;
      ctx.fillRect(0, 0, TEX_SIZE, TEX_SIZE);

      // 3. Compact wrought-iron wall backplate shadow & plate
      ctx.fillStyle = 'rgba(5, 6, 10, 0.55)';
      ctx.beginPath();
      ctx.moveTo(midX + 2, 114);
      ctx.lineTo(midX + 13, 126);
      ctx.lineTo(midX + 11, 166);
      ctx.lineTo(midX + 2, 179);
      ctx.lineTo(midX - 7, 166);
      ctx.lineTo(midX - 9, 126);
      ctx.closePath();
      ctx.fill();

      const plateGrad = ctx.createLinearGradient(midX - 11, 112, midX + 11, 176);
      plateGrad.addColorStop(0, '#363d4f');
      plateGrad.addColorStop(0.5, '#1d222d');
      plateGrad.addColorStop(1, '#10131a');
      ctx.fillStyle = plateGrad;
      ctx.beginPath();
      ctx.moveTo(midX, 112);
      ctx.lineTo(midX + 11, 124);
      ctx.lineTo(midX + 9, 164);
      ctx.lineTo(midX, 176);
      ctx.lineTo(midX - 9, 164);
      ctx.lineTo(midX - 11, 124);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 224, 165, 0.28)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Forged iron mounting rivets & socket collar (actual bracket arm & candle render in true 3D!)
      ctx.fillStyle = '#cfa048';
      for (const ry of [120, 166]) {
        ctx.beginPath();
        ctx.arc(midX, ry, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#141821';
      ctx.strokeStyle = 'rgba(225, 185, 110, 0.42)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(midX, 142, 4.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Small forged iron ring at base
      ctx.strokeStyle = '#b98d3b';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(midX, 179, 4.2, 0, Math.PI * 2);
      ctx.stroke();

      return c;
    }

    // ==========================================================================
    // GOTHIC VOTIVE NICHE / RELIC ALCOVE (4 Animated Frames)
    // ==========================================================================
    buildAlcoveFrame(baseWall, floorId, frameIdx) {
      const c = this.createTexCanvas();
      const ctx = c.getContext('2d');
      const theme = FLOOR_THEMES[floorId] || FLOOR_THEMES[1];
      const [gr, gg, gb] = theme.glowRgb;
      ctx.drawImage(baseWall, 0, 0);

      const midX = TEX_SIZE * 0.5;
      const nW = 92;
      const topY = 58;
      const archShoulderY = 104;
      const botY = 190;
      const t = (frameIdx / ALCOVE_FRAMES) * Math.PI * 2;

      // Outer carved stone arch surround
      ctx.save();
      ctx.strokeStyle = 'rgba(10, 11, 16, 0.78)';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(midX - nW / 2 - 4, botY + 4);
      ctx.lineTo(midX - nW / 2 - 4, archShoulderY);
      ctx.quadraticCurveTo(midX - nW / 2 - 4, topY + 6, midX, topY - 6);
      ctx.quadraticCurveTo(midX + nW / 2 + 4, topY + 6, midX + nW / 2 + 4, archShoulderY);
      ctx.lineTo(midX + nW / 2 + 4, botY + 4);
      ctx.closePath();
      ctx.stroke();

      ctx.strokeStyle = 'rgba(235, 222, 195, 0.24)';
      ctx.lineWidth = 5;
      ctx.stroke();

      // Deep recessed gothic alcove interior
      ctx.beginPath();
      ctx.moveTo(midX - nW / 2, botY);
      ctx.lineTo(midX - nW / 2, archShoulderY);
      ctx.quadraticCurveTo(midX - nW / 2, topY + 10, midX, topY);
      ctx.quadraticCurveTo(midX + nW / 2, topY + 10, midX + nW / 2, archShoulderY);
      ctx.lineTo(midX + nW / 2, botY);
      ctx.closePath();
      ctx.clip();

      const cavGrad = ctx.createLinearGradient(midX, topY, midX, botY);
      cavGrad.addColorStop(0, '#07080e');
      cavGrad.addColorStop(0.55, '#121521');
      cavGrad.addColorStop(1, '#1c2030');
      ctx.fillStyle = cavGrad;
      ctx.fillRect(midX - nW / 2, topY, nW, botY - topY);

      // Warm inner votive glow inside niche
      const inGlow = ctx.createRadialGradient(midX, botY - 26, 4, midX, botY - 26, 62);
      inGlow.addColorStop(0, `rgba(${gr}, ${gg}, ${gb}, 0.44)`);
      inGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = inGlow;
      ctx.fillRect(midX - nW / 2, topY, nW, botY - topY);

      // Floor-specific relic inside the niche
      if (floorId === 1) {
        // Ancient Crypt Skull & Dawn Cross
        ctx.fillStyle = '#d5cab4';
        ctx.beginPath();
        ctx.arc(midX, 152, 14, Math.PI * 1.1, Math.PI * -0.1, false);
        ctx.lineTo(midX + 11, 168);
        ctx.lineTo(midX + 7, 178);
        ctx.lineTo(midX - 7, 178);
        ctx.lineTo(midX - 11, 168);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#14161f';
        ctx.beginPath();
        ctx.ellipse(midX - 5.2, 159, 3.6, 4.2, -0.15, 0, Math.PI * 2);
        ctx.ellipse(midX + 5.2, 159, 3.6, 4.2, 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(midX, 163);
        ctx.lineTo(midX + 2.3, 169);
        ctx.lineTo(midX - 2.3, 169);
        ctx.closePath();
        ctx.fill();
      } else if (floorId === 2) {
        // Floating Arcane Crystal & Grimoire
        ctx.fillStyle = '#3b2848';
        ctx.fillRect(midX - 18, 168, 36, 12);
        ctx.fillStyle = '#e8dec8';
        ctx.fillRect(midX - 15, 170, 30, 8);
        const cy = 136 + Math.sin(t) * 2.5;
        ctx.fillStyle = '#62e3be';
        ctx.beginPath();
        ctx.moveTo(midX, cy - 18);
        ctx.lineTo(midX + 11, cy);
        ctx.lineTo(midX, cy + 18);
        ctx.lineTo(midX - 11, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#eafff8';
        ctx.beginPath();
        ctx.moveTo(midX, cy - 12);
        ctx.lineTo(midX + 5, cy);
        ctx.lineTo(midX, cy + 10);
        ctx.closePath();
        ctx.fill();
      } else if (floorId === 3) {
        // Glowing Magma Furnace Grate
        const lavaG = ctx.createLinearGradient(midX, topY + 20, midX, botY);
        lavaG.addColorStop(0, '#421208');
        lavaG.addColorStop(0.6, '#d9480f');
        lavaG.addColorStop(1, '#ffc048');
        ctx.fillStyle = lavaG;
        ctx.fillRect(midX - 38, topY + 24, 76, botY - topY - 24);
        ctx.fillStyle = '#1b1e26';
        for (let gx = midX - 32; gx <= midX + 32; gx += 13) {
          ctx.fillRect(gx - 2, topY + 10, 4.5, botY - topY);
        }
        for (let gy = 96; gy <= 168; gy += 24) {
          ctx.fillRect(midX - 44, gy, 88, 4.5);
        }
      } else if (floorId === 4) {
        // Crimson Sanctum Chalice & Rose Halo
        ctx.strokeStyle = 'rgba(255, 107, 129, 0.42)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(midX, 116, 20, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#d4af37';
        ctx.beginPath();
        ctx.moveTo(midX - 12, 146);
        ctx.quadraticCurveTo(midX, 168, midX + 12, 146);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(midX - 2.5, 160, 5, 16);
        ctx.fillRect(midX - 10, 175, 20, 4);
        ctx.fillStyle = '#ff3860';
        ctx.beginPath();
        ctx.ellipse(midX, 146, 11, 3.2, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Sovereign Dragon Eye Reliquary
        ctx.strokeStyle = '#ffe066';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(midX, 144, 16, 0, Math.PI * 2);
        ctx.stroke();
        const orbG = ctx.createRadialGradient(midX, 144, 2, midX, 144, 15);
        orbG.addColorStop(0, '#fff7cc');
        orbG.addColorStop(0.5, '#f5b041');
        orbG.addColorStop(1, '#6c3483');
        ctx.fillStyle = orbG;
        ctx.fill();
        // Slit dragon pupil
        ctx.fillStyle = '#12081c';
        ctx.beginPath();
        ctx.ellipse(midX, 144, 2.6, 11, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Twin small votive stub candles on the stone niche sill
      this.drawSingleCandle(ctx, midX - 28, 166, 186, 5.2, theme, 0.68, Math.sin(t) * 2.0, 0.96, 4);
      this.drawSingleCandle(ctx, midX + 28, 170, 186, 4.8, theme, 0.64, Math.cos(t) * 2.0, 0.96, 5);
      ctx.restore();

      // Carved stone sill ledge beneath niche
      ctx.fillStyle = 'rgba(8, 9, 14, 0.72)';
      ctx.fillRect(midX - nW / 2 - 8, botY + 8, nW + 16, 6);
      ctx.fillStyle = '#4e5468';
      ctx.fillRect(midX - nW / 2 - 10, botY - 2, nW + 20, 10);
      ctx.fillStyle = 'rgba(255, 240, 200, 0.34)';
      ctx.fillRect(midX - nW / 2 - 10, botY - 2, nW + 20, 2);

      // Soft outer glow spilling onto stone sill
      const outG = ctx.createRadialGradient(midX, botY - 18, 4, midX, botY - 18, 56);
      outG.addColorStop(0, `rgba(${gr}, ${gg}, ${gb}, 0.24)`);
      outG.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = outG;
      ctx.fillRect(midX - 64, botY - 70, 128, 90);

      return c;
    }

    // ==========================================================================
    // TATTERED HERALDIC WALL BANNER / TAPESTRY
    // ==========================================================================
    buildBannerWall(baseWall, floorId) {
      const c = this.createTexCanvas();
      const ctx = c.getContext('2d');
      const theme = FLOOR_THEMES[floorId] || FLOOR_THEMES[1];
      ctx.drawImage(baseWall, 0, 0);

      const midX = TEX_SIZE * 0.5;
      const bW = 86;
      const topY = 38;
      const botY = 204;

      // Drop shadow behind banner
      ctx.fillStyle = 'rgba(6, 7, 12, 0.58)';
      ctx.beginPath();
      ctx.moveTo(midX - bW / 2 + 4, topY + 4);
      ctx.lineTo(midX + bW / 2 + 5, topY + 4);
      ctx.lineTo(midX + bW / 2 + 4, botY - 18);
      ctx.lineTo(midX + 4, botY + 8);
      ctx.lineTo(midX - bW / 2 + 4, botY - 18);
      ctx.closePath();
      ctx.fill();

      // Wrought-iron crossbar & brass spear finials
      ctx.fillStyle = '#242936';
      ctx.fillRect(midX - bW / 2 - 14, topY - 4, bW + 28, 5);
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fillRect(midX - bW / 2 - 14, topY - 4, bW + 28, 1.3);
      for (const sx of [midX - bW / 2 - 15, midX + bW / 2 + 15]) {
        ctx.fillStyle = theme.bannerTrim;
        ctx.beginPath();
        ctx.moveTo(sx, topY - 9);
        ctx.lineTo(sx + 6, topY - 1.5);
        ctx.lineTo(sx, topY + 6);
        ctx.lineTo(sx - 6, topY - 1.5);
        ctx.closePath();
        ctx.fill();
      }

      // Tattered swallowtail banner cloth path
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(midX - bW / 2, topY);
      ctx.lineTo(midX + bW / 2, topY);
      ctx.lineTo(midX + bW / 2 - 2, botY - 22);
      ctx.lineTo(midX + 20, botY - 4);
      ctx.lineTo(midX + 12, botY - 26);
      ctx.lineTo(midX, botY + 2);
      ctx.lineTo(midX - 14, botY - 24);
      ctx.lineTo(midX - 24, botY - 6);
      ctx.lineTo(midX - bW / 2 + 2, botY - 22);
      ctx.closePath();
      ctx.clip();

      const clothGrad = ctx.createLinearGradient(midX, topY, midX, botY);
      clothGrad.addColorStop(0, theme.bannerBg1);
      clothGrad.addColorStop(1, theme.bannerBg2);
      ctx.fillStyle = clothGrad;
      ctx.fillRect(midX - bW / 2, topY, bW, botY - topY + 10);

      // Vertical cloth drape folds
      for (let fx = midX - bW / 2; fx < midX + bW / 2; fx += 2) {
        const fold = Math.sin((fx - midX) * 0.16) * 0.16;
        ctx.fillStyle = fold > 0 ? `rgba(255,255,255,${fold.toFixed(3)})` : `rgba(0,0,0,${(-fold * 1.4).toFixed(3)})`;
        ctx.fillRect(fx, topY, 2, botY - topY + 6);
      }

      // Gold embroidered inner border
      ctx.strokeStyle = theme.bannerTrim;
      ctx.globalAlpha = 0.78;
      ctx.lineWidth = 2.2;
      ctx.strokeRect(midX - bW / 2 + 7, topY + 7, bW - 14, botY - topY - 22);

      // Heraldic emblem in center of banner
      const cy = 108;
      ctx.fillStyle = theme.bannerTrim;
      ctx.strokeStyle = theme.bannerTrim;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(midX, cy, 20, 0, Math.PI * 2);
      ctx.stroke();
      // Vertical sword / diamond crest
      ctx.beginPath();
      ctx.moveTo(midX, cy - 28);
      ctx.lineTo(midX + 5, cy + 16);
      ctx.lineTo(midX, cy + 26);
      ctx.lineTo(midX - 5, cy + 16);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(midX - 14, cy - 8, 28, 4);
      ctx.restore();

      return c;
    }

    // ==========================================================================
    // HEAVY HANGING IRON CHAINS & DUNGEON WALL RINGS
    // ==========================================================================
    buildChainsWall(baseWall, floorId) {
      const c = this.createTexCanvas();
      const ctx = c.getContext('2d');
      const theme = FLOOR_THEMES[floorId] || FLOOR_THEMES[1];
      ctx.drawImage(baseWall, 0, 0);

      const drawChainColumn = (cx, topY, links, hasCuff) => {
        // Forged iron anchor plate
        ctx.fillStyle = 'rgba(6, 7, 11, 0.65)';
        ctx.beginPath();
        ctx.arc(cx + 2, topY + 2, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#262b38';
        ctx.beginPath();
        ctx.arc(cx, topY, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(210, 222, 245, 0.35)';
        ctx.lineWidth = 1.3;
        ctx.stroke();

        let ly = topY + 6;
        for (let i = 0; i < links; i++) {
          const sway = Math.sin(i * 0.7 + cx) * 1.6;
          ctx.strokeStyle = 'rgba(5, 6, 10, 0.62)';
          ctx.lineWidth = 3.6;
          ctx.beginPath();
          ctx.ellipse(cx + sway + 2, ly + 6, i % 2 === 0 ? 4.4 : 2.2, 6.2, 0, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = i % 2 === 0 ? '#5c667d' : '#434b5e';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.ellipse(cx + sway, ly + 4.5, i % 2 === 0 ? 4.4 : 2.2, 6.2, 0, 0, Math.PI * 2);
          ctx.stroke();
          ly += 9.2;
        }

        if (hasCuff) {
          ctx.strokeStyle = 'rgba(5, 6, 10, 0.65)';
          ctx.lineWidth = 4.2;
          ctx.beginPath();
          ctx.arc(cx + 2, ly + 8, 8.5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = '#68738c';
          ctx.lineWidth = 3.4;
          ctx.beginPath();
          ctx.arc(cx, ly + 6.5, 8.5, 0.25 * Math.PI, 0.75 * Math.PI, true);
          ctx.stroke();
        }
      };

      drawChainColumn(84, 52, 11, true);
      drawChainColumn(172, 60, 9, true);

      // Pure forged iron chains on stone (no pasted rune icons)

      return c;
    }

    getDoorArchFrac(u) {
      if (u <= 0.14 || u >= 0.86) return 1.0;
      const au = (u - 0.5) / 0.36;
      return 0.135 + 0.125 * au * au;
    }

    buildDoorFrameTexture(baseWall, accentColor = '#c99846') {
      const c = this.createTexCanvas();
      const ctx = c.getContext('2d');
      const S = TEX_SIZE / 128;
      ctx.drawImage(baseWall, 0, 0);

      const pillarW = Math.round(TEX_SIZE * 0.14);
      const rightStart = TEX_SIZE - pillarW;

      const drawPillar = (px, w, isLeft) => {
        ctx.fillStyle = 'rgba(18, 20, 28, 0.38)';
        ctx.fillRect(px, 0, w, TEX_SIZE);
        const courseH = Math.round(TEX_SIZE / 5);
        for (let cy = 0; cy < TEX_SIZE; cy += courseH) {
          ctx.fillStyle = 'rgba(255, 245, 220, 0.18)';
          ctx.fillRect(px + 2, cy + 2, w - 4, 3);
          ctx.fillStyle = 'rgba(8, 9, 14, 0.65)';
          ctx.fillRect(px, cy, w, 2);
        }
        const innerX = isLeft ? (px + w - 7) : px;
        ctx.fillStyle = 'rgba(255, 238, 198, 0.24)';
        ctx.fillRect(isLeft ? innerX : innerX + 3, 0, 3, TEX_SIZE);
        ctx.fillStyle = 'rgba(8, 8, 12, 0.82)';
        ctx.fillRect(isLeft ? (px + w - 3) : px, 0, 3, TEX_SIZE);
      };
      drawPillar(0, pillarW, true);
      drawPillar(rightStart, pillarW, false);

      for (let x = pillarW; x < rightStart; x++) {
        const u = (x + 0.5) / TEX_SIZE;
        const archPx = Math.ceil(this.getDoorArchFrac(u) * TEX_SIZE);
        ctx.clearRect(x, archPx, 1, TEX_SIZE - archPx);

        const rimTop = Math.max(4, archPx - Math.round(13 * S));
        const isKeystone = Math.abs(x - TEX_SIZE / 2) <= 6 * S;
        const voussoirJoint = !isKeystone && ((x - pillarW) % Math.round(11 * S) <= 1);

        if (voussoirJoint) {
          ctx.fillStyle = 'rgba(10, 11, 16, 0.75)';
          ctx.fillRect(x, rimTop, 1, archPx - rimTop);
        } else {
          ctx.fillStyle = isKeystone ? 'rgba(235, 212, 165, 0.28)' : 'rgba(215, 210, 200, 0.16)';
          ctx.fillRect(x, rimTop, 1, archPx - rimTop - 3);
          ctx.fillStyle = 'rgba(12, 12, 18, 0.88)';
          ctx.fillRect(x, archPx - 3, 1, 3);
        }
      }

      const mid = TEX_SIZE / 2;
      const keyBot = Math.ceil(this.getDoorArchFrac(0.5) * TEX_SIZE);
      ctx.strokeStyle = accentColor;
      ctx.globalAlpha = 0.72;
      ctx.lineWidth = 2.2;
      ctx.strokeRect(mid - 8, Math.max(6, keyBot - 22), 16, 14);
      ctx.globalAlpha = 1.0;

      return c;
    }

    buildDoorLeafTexture(kind = 'wood', accentColor = '#c99846') {
      const c = this.createTexCanvas();
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(TEX_SIZE, TEX_SIZE);
      const d = img.data;
      const S = TEX_SIZE / 128;
      const isIron = (kind === 'iron_locked' || kind === 'iron_open');
      const plankW = Math.round(12 * S);

      for (let y = 0; y < TEX_SIZE; y++) {
        const vShade = 1.0 - Math.pow((y / TEX_SIZE) - 0.48, 2) * 0.42;
        for (let x = 0; x < TEX_SIZE; x++) {
          const plankIdx = Math.floor(x / plankW);
          const px = x % plankW;
          const seam = (px <= 1 || px >= plankW - 1);
          const bevelL = (px === 2 || px === 3);
          const bevelR = (px === plankW - 2 || px === plankW - 3);
          const plankVar = (this.hash(plankIdx, 7, 19) - 0.5) * 18;
          const fiber = Math.sin((y / S) * 0.26 + Math.sin(((x / S) + plankIdx * 5) * 0.55) * 2.1) * 9;
          const noise = (this.hash(x, y, 31) - 0.5) * 12;

          let r, g, b;
          if (isIron) {
            r = 56 + plankVar * 0.6 + fiber * 0.35 + noise * 0.6;
            g = 62 + plankVar * 0.6 + fiber * 0.35 + noise * 0.6;
            b = 76 + plankVar * 0.7 + fiber * 0.40 + noise * 0.7;
            if (seam) { r *= 0.42; g *= 0.42; b *= 0.46; }
            else if (bevelL) { r += 18; g += 20; b += 24; }
            else if (bevelR) { r -= 12; g -= 12; b -= 14; }
          } else {
            r = 126 + plankVar + fiber + noise;
            g = 80 + plankVar * 0.72 + fiber * 0.68 + noise * 0.7;
            b = 45 + plankVar * 0.45 + fiber * 0.42 + noise * 0.5;
            if (seam) { r = 30; g = 17; b = 10; }
            else if (bevelL) { r += 18; g += 13; b += 7; }
            else if (bevelR) { r -= 16; g -= 11; b -= 6; }
          }

          const idx = (y * TEX_SIZE + x) * 4;
          d[idx]     = Math.max(0, Math.min(255, r * vShade));
          d[idx + 1] = Math.max(0, Math.min(255, g * vShade));
          d[idx + 2] = Math.max(0, Math.min(255, b * vShade));
          d[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);

      const strapYs = [40 * S, 76 * S, 108 * S];
      for (const sy of strapYs) {
        ctx.fillStyle = 'rgba(8, 6, 5, 0.55)';
        ctx.fillRect(0, sy + 7 * S, TEX_SIZE, 3 * S);
        ctx.fillStyle = isIron ? '#232834' : '#2e3442';
        ctx.fillRect(0, sy, TEX_SIZE, 7 * S);
        ctx.fillStyle = 'rgba(180, 196, 222, 0.38)';
        ctx.fillRect(0, sy, TEX_SIZE, 1.5 * S);

        for (let rx = 22 * S; rx <= TEX_SIZE - 22 * S; rx += 12 * S) {
          if (Math.abs(rx - TEX_SIZE / 2) < 4 * S) continue;
          ctx.fillStyle = '#12151c';
          ctx.fillRect(rx - S, sy + 2 * S, 4 * S, 4 * S);
          ctx.fillStyle = isIron ? '#d9b566' : '#c6d0e2';
          ctx.fillRect(rx - S, sy + S, 3 * S, 3 * S);
        }
      }

      const mid = TEX_SIZE / 2;
      ctx.fillStyle = '#242934';
      ctx.fillRect(mid - 3 * S, 0, 6 * S, TEX_SIZE);
      ctx.fillStyle = 'rgba(190, 204, 226, 0.28)';
      ctx.fillRect(mid - 3 * S, 0, S, TEX_SIZE);
      ctx.fillRect(mid + 2 * S, 0, S, TEX_SIZE);
      ctx.fillStyle = '#090708';
      ctx.fillRect(mid - S, 0, 2 * S, TEX_SIZE);

      const drawRingHandle = (hx, hy) => {
        ctx.fillStyle = '#1c2029';
        ctx.beginPath();
        ctx.arc(hx, hy - 3 * S, 5.5 * S, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 232, 168, 0.35)';
        ctx.lineWidth = S;
        ctx.stroke();

        ctx.strokeStyle = 'rgba(10, 7, 5, 0.65)';
        ctx.lineWidth = 3 * S;
        ctx.beginPath();
        ctx.arc(hx, hy + 4 * S, 6.2 * S, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#e0ae44';
        ctx.lineWidth = 2.6 * S;
        ctx.beginPath();
        ctx.arc(hx, hy + 2.5 * S, 6.2 * S, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#fff3b8';
        ctx.lineWidth = S;
        ctx.beginPath();
        ctx.arc(hx, hy + 2.5 * S, 6.2 * S, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      };
      drawRingHandle(mid - 12 * S, 61 * S);
      drawRingHandle(mid + 12 * S, 61 * S);

      if (isIron) {
        ctx.strokeStyle = accentColor;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 1.6 * S;
        ctx.strokeRect(24 * S, 49 * S, mid - 30 * S, 24 * S);
        ctx.strokeRect(mid + 6 * S, 49 * S, mid - 30 * S, 24 * S);
        ctx.globalAlpha = 1.0;
      }

      if (kind === 'iron_locked') {
        ctx.strokeStyle = '#151821';
        ctx.lineWidth = 5 * S;
        ctx.beginPath();
        ctx.moveTo(mid - 24 * S, 52 * S);
        ctx.lineTo(mid + 24 * S, 74 * S);
        ctx.moveTo(mid + 24 * S, 52 * S);
        ctx.lineTo(mid - 24 * S, 74 * S);
        ctx.stroke();

        ctx.strokeStyle = '#7e889c';
        ctx.lineWidth = 2.5 * S;
        ctx.setLineDash([4 * S, 3 * S]);
        ctx.beginPath();
        ctx.moveTo(mid - 24 * S, 52 * S);
        ctx.lineTo(mid + 24 * S, 74 * S);
        ctx.moveTo(mid + 24 * S, 52 * S);
        ctx.lineTo(mid - 24 * S, 74 * S);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#ffe48f';
        ctx.lineWidth = 3.2 * S;
        ctx.beginPath();
        ctx.arc(mid, 58 * S, 6.5 * S, Math.PI, 0, false);
        ctx.stroke();

        ctx.fillStyle = '#0d0c12';
        ctx.fillRect(mid - 10 * S, 59 * S, 20 * S, 20 * S);
        ctx.fillStyle = '#d9a438';
        ctx.fillRect(mid - 9 * S, 58 * S, 18 * S, 19 * S);
        ctx.fillStyle = '#ffe799';
        ctx.fillRect(mid - 9 * S, 58 * S, 18 * S, 2.5 * S);
        ctx.fillStyle = '#171219';
        ctx.beginPath();
        ctx.arc(mid, 65.5 * S, 2.4 * S, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(mid - 1.3 * S, 66 * S, 2.6 * S, 6.5 * S);
      }

      return c;
    }

    // Realistic concealed stone arch seam for Secret Doors ('S')
    buildSecretWall(baseWall, accentColor = '#f0c469') {
      const c = this.createTexCanvas();
      const ctx = c.getContext('2d');
      ctx.drawImage(baseWall, 0, 0);
      const mid = TEX_SIZE * 0.5;

      // Recessed dark stone doorway hairline crack
      ctx.strokeStyle = 'rgba(6, 7, 12, 0.82)';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(58, TEX_SIZE - 16);
      ctx.lineTo(58, 92);
      ctx.quadraticCurveTo(58, 40, mid, 36);
      ctx.quadraticCurveTo(198, 40, 198, 92);
      ctx.lineTo(198, TEX_SIZE - 16);
      ctx.stroke();

      // Faint mysterious draft-light glint along seam
      ctx.strokeStyle = accentColor;
      ctx.globalAlpha = 0.42;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([12, 8, 4, 10]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1.0;

      // Disguised protruding stone catch block & subtle rune mark
      ctx.fillStyle = 'rgba(12, 14, 20, 0.65)';
      ctx.fillRect(174, 126, 16, 12);
      ctx.fillStyle = 'rgba(235, 210, 155, 0.32)';
      ctx.fillRect(173, 125, 15, 10);
      ctx.strokeStyle = accentColor;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1.3;
      ctx.strokeRect(176, 127, 9, 6);
      ctx.globalAlpha = 1.0;

      return c;
    }

    buildAllTextures() {
      const w1 = this.buildStoneWall(76, 82, 96, 'crypt');
      const w2 = this.buildStoneWall(48, 66, 68, 'archive');
      const w3 = this.buildStoneWall(84, 58, 44, 'mine');
      const w4 = this.buildStoneWall(78, 34, 46, 'cathedral');
      const w5 = this.buildStoneWall(42, 34, 64, 'obsidian');
      const w6 = this.buildStoneWall(34, 28, 62, 'abyss');

      const accents = ['#f0c469', '#62e3be', '#ff9f43', '#ff6b81', '#ffe066', '#d6a2ff'];
      const walls = [w1, w2, w3, w4, w5, w6];

      this.textures = {};
      for (let i = 0; i < 6; i++) {
        const f = i + 1;
        this.textures[`wall_${f}`] = walls[i];
        this.textures[`secret_${f}`] = this.buildSecretWall(walls[i], accents[i]);
        this.textures[`feature_${f}`] = this.buildThemeFeatureWall(walls[i], f);
        this.textures[`banner_${f}`] = this.buildBannerWall(walls[i], f);
        this.textures[`chains_${f}`] = this.buildChainsWall(walls[i], f);

        for (let fr = 0; fr < CANDLE_FRAMES; fr++) {
          this.textures[`torch_${f}_${fr}`] = this.buildCandelabraFrame(walls[i], f, fr);
        }

        this.textures[`doorFrame_${f}`] = this.buildDoorFrameTexture(walls[i], accents[i]);
        this.textures[`doorLeaf_${f}`] = this.buildDoorLeafTexture('wood', accents[i]);
        this.textures[`gateLeaf_${f}`] = this.buildDoorLeafTexture('iron_open', accents[i]);
        this.textures[`lockedLeaf_${f}`] = this.buildDoorLeafTexture('iron_locked', accents[i]);
      }
    }

    snapToState(state) {
      const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
      this.curAngle = angles[state.dir] ?? 0;
      this.targetAngle = this.curAngle;
      this.curX = state.x + 0.5;
      this.curY = state.y + 0.5;
      if (this.lastFloor !== state.floor) {
        this.doorAnim = {};
      }
      this.lastFloor = state.floor;
      this.lastDir = state.dir;
    }

    syncTarget(state) {
      const desired = (-Math.PI / 2) + state.dir * (Math.PI / 2);
      let diff = desired - this.targetAngle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.targetAngle += diff;
    }

    getFloorDoors(floorId, floor) {
      if (!this.floorDoorsCache[floorId]) {
        const list = [];
        for (let y = 0; y < floor.grid.length; y++) {
          for (let x = 0; x < floor.grid[y].length; x++) {
            const ch = floor.grid[y][x];
            if (ch === 'D' || ch === 'L' || ch === 'S') {
              list.push({ x, y, ch });
            }
          }
        }
        this.floorDoorsCache[floorId] = list;
      }
      return this.floorDoorsCache[floorId];
    }

    getDoorTargetOpen(floorId, x, y, ch, state) {
      const key = `${floorId}:${x},${y}`;
      if (ch === 'S') return state.discoveredSecrets?.[key] ? 1 : 0;
      if (ch === 'L') {
        if (!state.unlockedDoors?.[key]) return 0;
        if (state.x === x && state.y === y) return 1;
        return state.openDoors?.[key] === false ? 0 : 1;
      }
      if (ch === 'D') {
        if (state.x === x && state.y === y) return 1;
        return state.openDoors?.[key] ? 1 : 0;
      }
      return 0;
    }

    updateDoorAnimations(state, floor, dt) {
      const fId = state.floor;
      const doors = this.getFloorDoors(fId, floor);
      for (let i = 0; i < doors.length; i++) {
        const d = doors[i];
        const key = `${fId}:${d.x},${d.y}`;
        const target = this.getDoorTargetOpen(fId, d.x, d.y, d.ch, state);
        if (!(key in this.doorAnim)) {
          this.doorAnim[key] = target;
          continue;
        }
        const cur = this.doorAnim[key];
        if (Math.abs(target - cur) < 0.002) {
          this.doorAnim[key] = target;
        } else {
          const speed = (state.x === d.x && state.y === d.y) ? 6.8 : 3.6;
          const step = speed * dt;
          this.doorAnim[key] = target > cur ? Math.min(target, cur + step) : Math.max(target, cur - step);
        }
      }
    }

    getDoorAxis(floor, mapX, mapY, entrySide) {
      const g = floor.grid;
      const wallN = g[mapY - 1]?.[mapX] === '#';
      const wallS = g[mapY + 1]?.[mapX] === '#';
      const wallW = g[mapY]?.[mapX - 1] === '#';
      const wallE = g[mapY]?.[mapX + 1] === '#';
      const nsWalls = (wallN ? 1 : 0) + (wallS ? 1 : 0);
      const ewWalls = (wallW ? 1 : 0) + (wallE ? 1 : 0);
      if (nsWalls > ewWalls) return 0;
      if (ewWalls > nsWalls) return 1;
      return entrySide;
    }

    isSolidOuterWall(ch, x, y, floorId, state) {
      if (ch === '#') return true;
      if (ch === 'S') return !state.discoveredSecrets?.[`${floorId}:${x},${y}`];
      return false;
    }

    // Deterministic corridor decoration picker per wall face (mapX, mapY, side)
    pickWallDecor(ch, mapX, mapY, side, floorId, state, isJamb, now) {
      const f = Math.min(6, Math.max(1, floorId));
      if (ch === 'S' && !state.discoveredSecrets?.[`${floorId}:${mapX},${mapY}`]) {
        return { tex: this.textures[`secret_${f}`], kind: 'secret', emissive: 0 };
      }
      if (isJamb) {
        return { tex: this.textures[`wall_${f}`], kind: 'wall', emissive: 0 };
      }

      const phase = this.hash(mapX * 3 + side, mapY * 5 + floorId, 77);

      // Sparse, natural single-candle wall sconces (~7% of walls; never on opposite or adjacent faces)
      if (side === 0 && ((Math.floor(mapX / 2) + mapY) % 4 === 0)) {
        const h = this.hash(mapX * 7 + 3, mapY * 11 + 5, floorId * 17 + 1);
        if (h < 0.28) {
          const fr = Math.floor(phase * CANDLE_FRAMES) % CANDLE_FRAMES;
          return { tex: this.textures[`torch_${f}_${fr}`], kind: 'torch', emissive: 0.68, phase };
        }
      } else if (side === 1 && ((Math.floor(mapY / 2) + mapX) % 4 === 2)) {
        const h = this.hash(mapX * 13 + 7, mapY * 5 + 9, floorId * 23 + 2);
        if (h < 0.28) {
          const fr = Math.floor(phase * CANDLE_FRAMES) % CANDLE_FRAMES;
          return { tex: this.textures[`torch_${f}_${fr}`], kind: 'torch', emissive: 0.68, phase };
        }
      }

      // Deterministic floor-specific architectural features (stone arches, pilasters, mine timbers)
      const dh = this.hash(mapX * 19 + side * 7, mapY * 23 + floorId * 13, 91);
      const featureRate = (f === 3) ? 0.26 : 0.18;
      if (dh < featureRate) {
        const featureGlow = (f === 6) ? 0.18 : 0;
        return { tex: this.textures[`feature_${f}`], kind: 'feature', emissive: featureGlow };
      }
      if (dh < featureRate + 0.06 && (f === 1 || f === 4 || f === 5)) {
        return { tex: this.textures[`banner_${f}`], kind: 'banner', emissive: 0 };
      }
      if (dh < featureRate + 0.11 && (f === 1 || f === 3)) {
        return { tex: this.textures[`chains_${f}`], kind: 'chains', emissive: 0 };
      }
      return { tex: this.textures[`wall_${f}`], kind: 'wall', emissive: 0 };
    }

    renderFloorAndCeiling(ctx, W, H, horizon, state, inDarkZone, now) {
      const fIdx = Math.min(6, Math.max(1, state.floor));
      const theme = FLOOR_THEMES[fIdx] || FLOOR_THEMES[1];
      const [gr, gg, gb] = theme.glowRgb;

      const ceilPalettes  = ['#090a10', '#181e2e', '#17132b', '#2b1912', '#2b111c', '#1c102e', '#140c28'];
      const floorPalettes = ['#0a0b0f', '#282d3d', '#262138', '#3a251b', '#341723', '#27193c', '#201538'];
      const ceilTone  = ceilPalettes[state.floor]  || '#181e2e';
      const floorTone = floorPalettes[state.floor] || '#282d3d';

      const ceilGrad = ctx.createLinearGradient(0, 0, 0, Math.max(1, horizon));
      ceilGrad.addColorStop(0, inDarkZone ? '#08090e' : ceilTone);
      ceilGrad.addColorStop(0.68, '#090b12');
      ceilGrad.addColorStop(1, '#040509');
      ctx.fillStyle = ceilGrad;
      ctx.fillRect(0, 0, W, Math.max(0, horizon));

      const floorGrad = ctx.createLinearGradient(0, Math.max(0, horizon), 0, H);
      floorGrad.addColorStop(0, '#040509');
      floorGrad.addColorStop(0.30, '#0d1018');
      floorGrad.addColorStop(1, inDarkZone ? '#090a10' : floorTone);
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, Math.max(0, horizon), W, Math.max(0, H - horizon));

      if (!inDarkZone) {
        // Subtle player-lantern reflection sheen on damp stone flagstones
        const sheen = ctx.createRadialGradient(W * 0.5, H * 0.96, 12, W * 0.5, H * 0.88, W * 0.40);
        sheen.addColorStop(0.0, `rgba(${gr}, ${gg}, ${gb}, 0.055)`);
        sheen.addColorStop(0.55, `rgba(${gr}, ${gg}, ${gb}, 0.018)`);
        sheen.addColorStop(1.0, 'rgba(0,0,0,0)');
        ctx.fillStyle = sheen;
        ctx.fillRect(0, Math.max(0, horizon), W, Math.max(0, H - horizon));
      }

      // Floor-specific ceiling architecture
      if (fIdx === 6 && !inDarkZone) {
        // B6F: Starry cosmic void ceiling
        for (let si = 0; si < 34; si++) {
          const sx = ((this.hash(si, 7, 101) * 1.4 - (this.curAngle / (Math.PI * 2))) % 1 + 1) % 1 * W;
          const sy = this.hash(si, 13, 103) * Math.max(10, horizon - 14);
          const tw = 0.35 + 0.65 * Math.abs(Math.sin(now * 0.002 + si * 1.7));
          ctx.fillStyle = si % 3 === 0 ? `rgba(180, 220, 255, ${(0.55 * tw).toFixed(2)})` : `rgba(220, 185, 255, ${(0.48 * tw).toFixed(2)})`;
          ctx.fillRect(sx, sy, si % 4 === 0 ? 2 : 1.3, si % 4 === 0 ? 2 : 1.3);
        }
      } else if (fIdx === 3) {
        // B3F: Heavy wooden mine ceiling timber beams
        for (let py = horizon - 14; py > 0; py -= Math.max(10, Math.floor((horizon - py) * 0.32))) {
          const t = Math.min(1, (horizon - py) / Math.max(1, horizon));
          const beamH = Math.max(2, Math.floor(6 * t));
          ctx.fillStyle = `rgba(42, 24, 14, ${(0.68 * t).toFixed(3)})`;
          ctx.fillRect(0, py - beamH, W, beamH);
          ctx.fillStyle = `rgba(0, 0, 0, ${(0.45 * t).toFixed(3)})`;
          ctx.fillRect(0, py, W, 1.5);
        }
      } else {
        // Vaulted stone / gothic / obsidian ceiling ribs
        ctx.lineWidth = 1;
        for (let py = horizon - 12; py > 0; py -= Math.max(7, Math.floor((horizon - py) * 0.25))) {
          const t = Math.min(1, (horizon - py) / Math.max(1, horizon));
          ctx.strokeStyle = fIdx === 5
            ? `rgba(212, 169, 66, ${(0.10 * t).toFixed(3)})`
            : `rgba(0, 0, 0, ${(0.24 * t).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(0, py);
          ctx.lineTo(W, py);
          ctx.stroke();
        }
      }

      // B4F: Crimson cathedral center carpet runner
      if (fIdx === 4 && !inDarkZone) {
        ctx.fillStyle = 'rgba(116, 16, 38, 0.34)';
        ctx.beginPath();
        ctx.moveTo(W * 0.46, horizon + 4);
        ctx.lineTo(W * 0.54, horizon + 4);
        ctx.lineTo(W * 0.70, H);
        ctx.lineTo(W * 0.30, H);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(232, 184, 118, 0.28)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // Perspective flagstone / mine / astral floor courses
      for (let py = horizon + 10; py < H; py += Math.max(7, Math.floor((py - horizon) * 0.22))) {
        const t = Math.min(1, (py - horizon) / Math.max(1, H - horizon));
        ctx.strokeStyle = fIdx === 6 && !inDarkZone
          ? `rgba(175, 130, 255, ${(0.18 * t).toFixed(3)})`
          : `rgba(8, 9, 14, ${(0.36 * t).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(W, py);
        ctx.stroke();
        ctx.strokeStyle = fIdx === 3 && !inDarkZone
          ? `rgba(255, 136, 48, ${(0.075 * t).toFixed(3)})`
          : `rgba(255, 245, 220, ${(0.048 * t).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(0, py + 1);
        ctx.lineTo(W, py + 1);
        ctx.stroke();
      }

      const panShift = ((this.curAngle / (Math.PI * 0.5)) % 1 + 1) % 1;
      ctx.strokeStyle = fIdx === 6 && !inDarkZone ? 'rgba(160, 120, 255, 0.16)' : 'rgba(10, 12, 18, 0.26)';
      for (let i = -5; i <= 5; i++) {
        const botX = W * 0.5 + (i + (panShift - 0.5)) * (W * 0.24);
        const topX = W * 0.5 + (i + (panShift - 0.5)) * (W * 0.02);
        ctx.beginPath();
        ctx.moveTo(topX, horizon + 6);
        ctx.lineTo(botX, H);
        ctx.stroke();
      }
    }

    renderAmbientMotes(ctx, W, H, horizon, state, dt, now, inDarkZone) {
      if (inDarkZone) return;
      const fIdx = Math.min(6, Math.max(1, state.floor));
      const theme = FLOOR_THEMES[fIdx] || FLOOR_THEMES[1];
      const [mr, mg, mb] = theme.moteRgb;
      const [er, eg, eb] = theme.emberRgb;

      ctx.save();
      for (const m of this.ambientMotes) {
        m.az += m.driftX * dt;
        m.yNorm += m.driftY * dt * (m.isEmber ? 1.45 : 0.75);
        m.phase += m.speed * dt;
        if (m.yNorm < -0.46) {
          m.yNorm = 0.46;
          m.az = this.curAngle + (Math.random() - 0.5) * 1.4;
          m.depth = 0.2 + Math.random() * 0.8;
        }

        let relAng = m.az - this.curAngle;
        while (relAng > Math.PI) relAng -= Math.PI * 2;
        while (relAng < -Math.PI) relAng += Math.PI * 2;
        if (Math.abs(relAng) > 0.65) continue;

        const dist = 0.8 + m.depth * 5.2;
        const sx = Math.floor(W * 0.5 + (relAng / 0.58) * (W * 0.5));
        if (sx < 4 || sx >= W - 4) continue;
        if (dist >= this.zBuffer[sx]) continue;

        const scale = Math.min(2.2, 1.5 / dist);
        const sy = horizon + m.yNorm * (H * 0.68) * scale + Math.sin(m.phase) * 3;
        if (sy < 4 || sy > H - 4) continue;

        const twinkle = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(m.phase));
        const alpha = Math.min(0.32, (1 - m.depth * 0.75) * twinkle * 0.34);
        const r = Math.max(0.8, m.size * scale);

        ctx.fillStyle = `rgba(${mr}, ${mg}, ${mb}, ${(alpha * 0.48).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    render(state) {
      if (!state) return;
      this.syncCanvasSize(false);

      const now = performance.now();
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;

      const goalX = state.x + 0.5;
      const goalY = state.y + 0.5;
      if (this.lastFloor !== state.floor || Math.hypot(goalX - this.curX, goalY - this.curY) > 2.2) {
        this.snapToState(state);
      } else if (this.lastDir !== state.dir) {
        this.syncTarget(state);
        this.lastDir = state.dir;
      }

      const lerp = 1 - Math.pow(0.00025, dt);
      if (Math.abs(this.targetAngle - this.curAngle) < 0.002) {
        this.curAngle = this.targetAngle;
      } else {
        this.curAngle += (this.targetAngle - this.curAngle) * lerp;
      }
      if (Math.hypot(goalX - this.curX, goalY - this.curY) < 0.0025) {
        this.curX = goalX;
        this.curY = goalY;
      } else {
        this.curX += (goalX - this.curX) * lerp;
        this.curY += (goalY - this.curY) * lerp;
      }
      this.bobImpulse = 0;

      const floor = window.GAME_DATA.floors[state.floor];
      if (!floor) return;

      const W = this.canvas.width;
      const H = this.canvas.height;
      const ctx = this.ctx;
      ctx.imageSmoothingEnabled = true;
      if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'medium';

      const horizon = Math.floor(H / 2);

      const torchMode = state.torchMode || 'steady';
      const inDarkZone = floor.grid[state.y]?.[state.x] === 'K' && state.lightSteps <= 0 && torchMode !== 'blazing';
      const baseTorchDist = state.lightSteps > 0 ? 12.2 : (torchMode === 'blazing' ? 11.4 : (torchMode === 'stealth' ? 4.8 : 8.6));
      const darkTorchDist = torchMode === 'stealth' ? 1.45 : (torchMode === 'blazing' ? 5.2 : 1.9);
      const maxTorchDist = inDarkZone ? darkTorchDist : baseTorchDist;

      this.renderFloorAndCeiling(ctx, W, H, horizon, state, inDarkZone, now);
      this.updateDoorAnimations(state, floor, dt);
      this.archClipY.fill(0);
      this.archClipDist.fill(1e30);

      const fIdx = Math.min(6, Math.max(1, state.floor));
      const theme = FLOOR_THEMES[fIdx] || FLOOR_THEMES[1];
      const [gr, gg, gb] = theme.glowRgb;
      const frameTex = this.textures[`doorFrame_${fIdx}`];
      const woodLeafTex = this.textures[`doorLeaf_${fIdx}`];
      const gateLeafTex = this.textures[`gateLeaf_${fIdx}`];
      const lockedLeafTex = this.textures[`lockedLeaf_${fIdx}`];

      const dirX = Math.cos(this.curAngle);
      const dirY = Math.sin(this.curAngle);
      const fov = 0.68;
      const planeX = -dirY * fov;
      const planeY = dirX * fov;
      const flicker = 1.0;
      const strip = 2;
      const candleLights = new Map();

      const testDoorPlane = (cellX, cellY, ch, tEntry, tExit, entrySide, rayDirX, rayDirY, passOverlays) => {
        const key = `${state.floor}:${cellX},${cellY}`;
        if (ch === 'S' && !state.discoveredSecrets?.[key]) return null;
        if (ch !== 'D' && ch !== 'L' && ch !== 'S') return null;

        const doorAxis = this.getDoorAxis(floor, cellX, cellY, entrySide);
        let tDoor = -1;
        if (doorAxis === 0) {
          if (Math.abs(rayDirX) > 1e-9) tDoor = (cellX + 0.5 - this.curX) / rayDirX;
        } else {
          if (Math.abs(rayDirY) > 1e-9) tDoor = (cellY + 0.5 - this.curY) / rayDirY;
        }

        if (tDoor <= 0.15 || tDoor < tEntry - 1e-6 || tDoor > tExit + 1e-6) return null;

        let hitPos = doorAxis === 0
          ? (this.curY + tDoor * rayDirY)
          : (this.curX + tDoor * rayDirX);
        let u = hitPos - Math.floor(hitPos);
        if ((doorAxis === 0 && rayDirX < 0) || (doorAxis === 1 && rayDirY > 0)) {
          u = 1 - u;
        }

        if (ch === 'S') {
          if (u <= 0.15 || u >= 0.85) {
            return { kind: 'frame', dist: tDoor, side: doorAxis, u };
          }
          passOverlays.push({ dist: tDoor, side: doorAxis, u, archFrac: this.getDoorArchFrac(u) });
          return null;
        }

        const openProg = this.doorAnim[key] ?? this.getDoorTargetOpen(state.floor, cellX, cellY, ch, state);
        const shift = openProg * 0.25;

        if (u <= 0.14 || u >= 0.86) {
          return { kind: 'frame', dist: tDoor, side: doorAxis, u };
        }

        if (shift <= 0.001 || u <= 0.50 - shift || u >= 0.50 + shift) {
          const leafU = u < 0.50 ? (u + shift) : (u - shift);
          const isLockedClosed = (ch === 'L' && !state.unlockedDoors?.[key]);
          const leafKind = ch === 'L' ? (isLockedClosed ? 'locked' : 'gate') : 'wood';
          return { kind: 'leaf', leafKind, dist: tDoor, side: doorAxis, u, leafU };
        }

        passOverlays.push({ dist: tDoor, side: doorAxis, u, archFrac: this.getDoorArchFrac(u) });
        return null;
      };

      for (let x = 0; x < W; x += strip) {
        const cameraX = (2 * x) / W - 1;
        const rayDirX = dirX + planeX * cameraX;
        const rayDirY = dirY + planeY * cameraX;

        let mapX = Math.floor(this.curX);
        let mapY = Math.floor(this.curY);

        const deltaDistX = rayDirX === 0 ? 1e30 : Math.abs(1 / rayDirX);
        const deltaDistY = rayDirY === 0 ? 1e30 : Math.abs(1 / rayDirY);

        let stepX, sideDistX, stepY, sideDistY;
        if (rayDirX < 0) {
          stepX = -1;
          sideDistX = (this.curX - mapX) * deltaDistX;
        } else {
          stepX = 1;
          sideDistX = (mapX + 1.0 - this.curX) * deltaDistX;
        }
        if (rayDirY < 0) {
          stepY = -1;
          sideDistY = (this.curY - mapY) * deltaDistY;
        } else {
          stepY = 1;
          sideDistY = (mapY + 1.0 - this.curY) * deltaDistY;
        }

        let hit = false;
        let side = 0;
        let hitChar = '#';
        let doorHit = null;
        let isJamb = false;
        let prevWasDoor = false;
        const passOverlays = [];
        let guard = 0;

        if (mapY >= 0 && mapY < floor.grid.length && mapX >= 0 && mapX < floor.grid[0].length) {
          const startCh = floor.grid[mapY][mapX];
          if (startCh === 'D' || startCh === 'L' || startCh === 'S') {
            prevWasDoor = true;
            const startExit = Math.min(sideDistX, sideDistY);
            doorHit = testDoorPlane(mapX, mapY, startCh, 0, startExit, 0, rayDirX, rayDirY, passOverlays);
            if (doorHit) {
              hit = true;
              side = doorHit.side;
            }
          }
        }

        while (!hit && guard++ < 64) {
          if (sideDistX < sideDistY) {
            sideDistX += deltaDistX;
            mapX += stepX;
            side = 0;
          } else {
            sideDistY += deltaDistY;
            mapY += stepY;
            side = 1;
          }

          if (mapX < 0 || mapY < 0 || mapY >= floor.grid.length || mapX >= floor.grid[0].length) {
            hit = true;
            hitChar = '#';
            break;
          }

          const ch = floor.grid[mapY][mapX];
          if (this.isSolidOuterWall(ch, mapX, mapY, state.floor, state)) {
            hit = true;
            hitChar = ch;
            isJamb = prevWasDoor;
          } else {
            const isDoorLike = (ch === 'D' || ch === 'L' || ch === 'S');
            if (isDoorLike) {
              const tEntry = side === 0 ? (sideDistX - deltaDistX) : (sideDistY - deltaDistY);
              const tExit = Math.min(sideDistX, sideDistY);
              doorHit = testDoorPlane(mapX, mapY, ch, tEntry, tExit, side, rayDirX, rayDirY, passOverlays);
              if (doorHit) {
                hit = true;
                side = doorHit.side;
                break;
              }
            }
            prevWasDoor = isDoorLike;
          }
        }

        const perpWallDist = Math.max(0.12, doorHit
          ? doorHit.dist
          : (side === 0 ? (sideDistX - deltaDistX) : (sideDistY - deltaDistY)));

        for (let sx = x; sx < Math.min(W, x + strip); sx++) {
          this.zBuffer[sx] = perpWallDist;
        }

        const lineHeight = Math.floor(H / perpWallDist);
        const drawStart = Math.floor(-lineHeight / 2 + horizon);

        if (doorHit) {
          const frameTexX = Math.min(TEX_SIZE - 1, Math.max(0, Math.floor(doorHit.u * TEX_SIZE)));
          if (doorHit.kind === 'frame') {
            ctx.drawImage(frameTex, frameTexX, 0, 1, TEX_SIZE, x, drawStart, strip, lineHeight);
          } else {
            const leafTex = doorHit.leafKind === 'locked'
              ? lockedLeafTex
              : (doorHit.leafKind === 'gate' ? gateLeafTex : woodLeafTex);
            const leafTexX = Math.min(TEX_SIZE - 1, Math.max(0, Math.floor(doorHit.leafU * TEX_SIZE)));
            ctx.drawImage(leafTex, leafTexX, 0, 1, TEX_SIZE, x, drawStart, strip, lineHeight);

            const archFrac = this.getDoorArchFrac(doorHit.u);
            const archSrcH = Math.max(1, Math.ceil(archFrac * TEX_SIZE));
            const archDstH = Math.max(1, Math.ceil(archFrac * lineHeight));
            ctx.drawImage(frameTex, frameTexX, 0, 1, archSrcH, x, drawStart, strip, archDstH);

            ctx.fillStyle = 'rgba(6, 5, 10, 0.50)';
            ctx.fillRect(x, drawStart + archDstH, strip, Math.max(2, Math.floor(lineHeight * 0.032)));
          }

          const doorShade = side === 1 ? 0.14 : 0.04;
          const doorFog = Math.min(0.94, (perpWallDist / (maxTorchDist * flicker)) + doorShade);
          if (doorFog > 0.03) {
            ctx.fillStyle = `rgba(5, 6, 11, ${doorFog.toFixed(3)})`;
            ctx.fillRect(x, drawStart, strip, lineHeight);
          }
        } else {
          let wallX = side === 0
            ? this.curY + perpWallDist * rayDirY
            : this.curX + perpWallDist * rayDirX;
          wallX -= Math.floor(wallX);

          let u = wallX;
          if ((side === 0 && rayDirX > 0) || (side === 1 && rayDirY < 0)) {
            u = 1 - u;
          }
          const texX = Math.min(TEX_SIZE - 1, Math.max(0, Math.floor(u * TEX_SIZE)));

          const decor = this.pickWallDecor(hitChar, mapX, mapY, side, state.floor, state, isJamb, now);
          ctx.drawImage(decor.tex, texX, 0, 1, TEX_SIZE, x, drawStart, strip, lineHeight);

          const sideShade = (side === 1 ? 0.20 : 0) + (isJamb ? 0.10 : 0);
          let distFog = Math.min(0.95, (perpWallDist / (maxTorchDist * flicker)) + sideShade);

          // Self-luminous candlelight pierce & 3D wall sconce anchor registration
          if (decor.emissive > 0 && !inDarkZone && perpWallDist < maxTorchDist * 1.28) {
            const du = Math.abs(u - 0.5);
            if (du < 0.36) {
              const uBell = Math.cos((du / 0.36) * (Math.PI * 0.5));
              const localLift = decor.emissive * uBell * uBell * 0.62;
              distFog = Math.max(0.02, distFog * (1 - localLift));
            }
            if (decor.kind === 'torch' && perpWallDist < maxTorchDist * 1.15) {
              const nx = side === 0 ? (rayDirX > 0 ? -1 : 1) : 0;
              const ny = side === 1 ? (rayDirY > 0 ? -1 : 1) : 0;
              const wallWx = side === 0 ? (rayDirX > 0 ? mapX : mapX + 1.0) : (mapX + 0.5);
              const wallWy = side === 1 ? (rayDirY > 0 ? mapY : mapY + 1.0) : (mapY + 0.5);
              const lKey = `${mapX},${mapY},${side},${nx},${ny}`;
              if (!candleLights.has(lKey)) {
                candleLights.set(lKey, {
                  wallWx,
                  wallWy,
                  nx,
                  ny,
                  strength: decor.emissive,
                  phase: decor.phase || 0
                });
              }
            }
          }

          if (distFog > 0.04) {
            ctx.fillStyle = `rgba(5, 6, 11, ${distFog.toFixed(3)})`;
            ctx.fillRect(x, drawStart, strip, lineHeight);
          }
        }

        // Render overhead stone archways for any open doorways the ray passed through
        for (let oi = passOverlays.length - 1; oi >= 0; oi--) {
          const ov = passOverlays[oi];
          if (ov.dist >= perpWallDist) continue;
          const dH = Math.floor(H / ov.dist);
          const dStart = Math.floor(-dH / 2 + horizon);
          const archSrcH = Math.max(1, Math.ceil(ov.archFrac * TEX_SIZE));
          const archDstH = Math.max(1, Math.ceil(ov.archFrac * dH));
          const archBottom = dStart + archDstH;
          if (archBottom <= 0) continue;

          const ovTexX = Math.min(TEX_SIZE - 1, Math.max(0, Math.floor(ov.u * TEX_SIZE)));
          ctx.drawImage(frameTex, ovTexX, 0, 1, archSrcH, x, dStart, strip, archDstH);

          const ovShade = ov.side === 1 ? 0.16 : 0.04;
          const ovFog = Math.min(0.95, (ov.dist / (maxTorchDist * flicker)) + ovShade);
          if (ovFog > 0.04) {
            ctx.fillStyle = `rgba(5, 6, 11, ${ovFog.toFixed(3)})`;
            ctx.fillRect(x, dStart, strip, archDstH);
          }

          const clampedBot = Math.min(H, archBottom);
          for (let sx = x; sx < Math.min(W, x + strip); sx++) {
            if (clampedBot > this.archClipY[sx]) {
              this.archClipY[sx] = clampedBot;
              this.archClipDist[sx] = ov.dist;
            }
          }
        }
      }

      // Render true 3D protruding wrought-iron wall sconces, beeswax candles, flames & floor pools
      if (candleLights.size > 0 && !inDarkZone) {
        this.draw3DWallCandles(ctx, W, H, horizon, dirX, dirY, planeX, planeY, candleLights, maxTorchDist, fIdx, now);
      }

      if (state.mode === 'dungeon') {
        this.renderProps(state, floor, dirX, dirY, planeX, planeY, horizon, maxTorchDist, now);
      }

      if (state.mode === 'dungeon' && inDarkZone) {
        ctx.fillStyle = 'rgba(4, 4, 10, 0.58)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#c89bff';
        ctx.font = '600 15px Cinzel, Sarabun, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🌑 เขตม่านมืดอาถรรพ์ — ร่าย LUMEN หรือใช้น้ำมันตะเกียงเวทส่องทาง', W / 2, 54);
      }

      this.renderVFX(now, dt);
      this.renderMinimap(state, floor);
    }

    getActiveQuestSpotMap(state, floorId) {
      const spotMap = new Map();
      const quests = window.GAME_DATA?.sideQuests || [];
      const qMap = state?.quests || {};
      const inv = Array.isArray(state?.inventory) ? state.inventory : [];
      for (const q of quests) {
        const qState = qMap[q.id];
        if (!qState || qState.status !== 'active') continue;
        for (const obj of (q.objectives || [])) {
          if (obj.type === 'explore_spot' && obj.floor === floorId) {
            const itemCnt = obj.itemId ? inv.filter(i => i.id === obj.itemId).length : 0;
            const done = !!(qState.explored && qState.explored[obj.id]) || (obj.itemId && itemCnt >= (obj.target || 1));
            if (!done) {
              spotMap.set(`${obj.x},${obj.y}`, {
                ambush: !!(obj.ambush && obj.ambush.length),
                title: q.title
              });
            }
          }
        }
      }
      return spotMap;
    }

    isNpcClearedInState(state, floor, ev) {
      if (!ev || ev.type !== 'npc' || !ev.npcId) return false;
      if (!state.npcRewarded || !state.npcRewarded[ev.npcId]) return false;
      const completed = state.completedEvents || {};
      const puzzleEvents = Object.values(floor.events || {}).filter(e => e && e.type === 'puzzle' && e.id);
      if (puzzleEvents.length > 0 && !puzzleEvents.every(p => !!completed[p.id])) {
        return false;
      }
      return true;
    }

    draw3DWallCandles(ctx, W, H, horizon, dirX, dirY, planeX, planeY, candleLights, maxTorchDist, floorId, now) {
      const theme = FLOOR_THEMES[floorId] || FLOOR_THEMES[1];
      const [gr, gg, gb] = theme.glowRgb;
      const invDet = 1.0 / (planeX * dirY - dirX * planeY);
      const NEAR_Y = 0.14;
      const list = [];

      for (const cl of candleLights.values()) {
        const cWx = cl.wallWx + cl.nx * 0.125;
        const cWy = cl.wallWy + cl.ny * 0.125;
        const dx = cWx - this.curX;
        const dy = cWy - this.curY;
        const tx = invDet * (dirY * dx - dirX * dy);
        const ty = invDet * (-planeY * dx + planeX * dy);
        if (ty <= NEAR_Y || ty > maxTorchDist * 1.15) continue;
        list.push({ ...cl, cWx, cWy, tx, ty });
      }
      if (list.length === 0) return;
      list.sort((a, b) => b.ty - a.ty);

      for (const sc of list) {
        const falloff = Math.max(0, 1 - sc.ty / (maxTorchDist * 1.12));
        if (falloff <= 0.02) continue;

        // Tangent right-vector along the wall face
        const ux = -sc.ny;
        const uy = sc.nx;
        const proj = (u, outD, wz) => {
          const wx = sc.wallWx + ux * u + sc.nx * outD;
          const wy = sc.wallWy + uy * u + sc.ny * outD;
          const dx = wx - this.curX;
          const dy = wy - this.curY;
          const tx = invDet * (dirY * dx - dirX * dy);
          const ty = invDet * (-planeY * dx + planeX * dy);
          if (ty <= NEAR_Y) return null;
          return {
            sx: (W * 0.5) * (1 + tx / ty),
            sy: horizon - wz * (H / ty),
            ty
          };
        };

        const pCenter = proj(0, 0.125, 0.04);
        if (!pCenter) continue;
        const scalePx = H / pCenter.ty;
        const halfSpan = Math.max(10, Math.ceil(scalePx * 0.24));
        const cLeft = Math.max(0, Math.floor(pCenter.sx - halfSpan));
        const cRight = Math.min(W - 1, Math.ceil(pCenter.sx + halfSpan));
        if (cLeft > cRight) continue;

        // Per-column depth clip against zBuffer & doorway archClipY
        const depthTest = sc.ty - 0.02;
        const spans = [];
        let sStart = -1;
        let sTop = 0;
        for (let col = cLeft; col <= cRight; col++) {
          if (depthTest < this.zBuffer[col]) {
            const colTop = depthTest > this.archClipDist[col] ? this.archClipY[col] : 0;
            if (sStart === -1) {
              sStart = col;
              sTop = colTop;
            } else if (colTop !== sTop) {
              spans.push([sStart, col - sStart, sTop]);
              sStart = col;
              sTop = colTop;
            }
          } else if (sStart !== -1) {
            spans.push([sStart, col - sStart, sTop]);
            sStart = -1;
          }
        }
        if (sStart !== -1) spans.push([sStart, cRight - sStart + 1, sTop]);
        if (spans.length === 0) continue;

        const fillPoly3D = (pts3, fillStyle, strokeStyle = null, lw = 1) => {
          const camPts = pts3.map(([u, d, z]) => {
            const wx = sc.wallWx + ux * u + sc.nx * d;
            const wy = sc.wallWy + uy * u + sc.ny * d;
            const dx = wx - this.curX;
            const dy = wy - this.curY;
            return {
              tx: invDet * (dirY * dx - dirX * dy),
              ty: invDet * (-planeY * dx + planeX * dy),
              wz: z
            };
          });
          const clipped = [];
          for (let i = 0; i < camPts.length; i++) {
            const a = camPts[i];
            const b = camPts[(i + 1) % camPts.length];
            const aIn = a.ty >= NEAR_Y;
            const bIn = b.ty >= NEAR_Y;
            if (aIn) clipped.push(a);
            if (aIn !== bIn) {
              const t = (NEAR_Y - a.ty) / (b.ty - a.ty);
              clipped.push({
                tx: a.tx + (b.tx - a.tx) * t,
                ty: NEAR_Y,
                wz: a.wz + (b.wz - a.wz) * t
              });
            }
          }
          if (clipped.length < 3) return;
          ctx.beginPath();
          for (let i = 0; i < clipped.length; i++) {
            const p = clipped[i];
            const sx = (W * 0.5) * (1 + p.tx / p.ty);
            const sy = horizon - p.wz * (H / p.ty);
            if (i === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          }
          ctx.closePath();
          ctx.fillStyle = fillStyle;
          ctx.fill();
          if (strokeStyle) {
            ctx.strokeStyle = strokeStyle;
            ctx.lineWidth = lw;
            ctx.stroke();
          }
        };

        ctx.save();
        ctx.beginPath();
        for (let i = 0; i < spans.length; i++) {
          const sy = spans[i][2];
          if (sy < H) ctx.rect(spans[i][0], sy, spans[i][1], H - sy);
        }
        ctx.clip();

        const shadeMul = Math.max(0.26, Math.min(1.0, 0.35 + falloff * 0.72));
        const animT = now * 0.0042 + sc.phase * Math.PI * 2;
        const swayU = Math.sin(animT) * 0.0065 + Math.cos(animT * 1.9) * 0.0025;
        const pulse = 0.94 + Math.sin(animT * 1.4) * 0.06;

        // 1. Cast shadow of protruding iron arm onto stone wall
        fillPoly3D(
          [[-0.016, 0.003, -0.040], [0.020, 0.003, -0.040], [0.016, 0.003, -0.145], [-0.012, 0.003, -0.145]],
          `rgba(4, 5, 10, ${(0.42 * falloff).toFixed(3)})`
        );

        // 2. 3D Wrought-iron diagonal scroll brace & horizontal bracket arm
        const armW = 0.011;
        // Diagonal brace from wall socket (-0.125) up to under-cup (outD=0.108, wz=-0.032)
        fillPoly3D(
          [[-armW, 0.005, -0.125], [armW, 0.005, -0.125], [armW * 0.85, 0.110, -0.032], [-armW * 0.85, 0.110, -0.032]],
          '#181c26', 'rgba(205, 175, 115, 0.22)', 0.8
        );
        // Side profile of diagonal brace (visible when viewing wall obliquely!)
        const camLocalU = (this.curX - sc.wallWx) * ux + (this.curY - sc.wallWy) * uy;
        const sideU = camLocalU >= 0 ? armW : -armW;
        fillPoly3D(
          [[sideU, 0.005, -0.125], [sideU, 0.005, -0.108], [sideU * 0.85, 0.110, -0.022], [sideU * 0.85, 0.110, -0.035]],
          '#293042'
        );
        // Horizontal main iron bar from wall (outD=0.004) out to candle base (outD=0.132)
        fillPoly3D(
          [[-armW, 0.004, -0.020], [armW, 0.004, -0.020], [armW, 0.132, -0.020], [-armW, 0.132, -0.020]],
          '#353d52', 'rgba(255, 224, 165, 0.26)', 0.8
        );
        fillPoly3D(
          [[sideU, 0.004, -0.032], [sideU, 0.132, -0.032], [sideU, 0.132, -0.020], [sideU, 0.004, -0.020]],
          '#1d222e'
        );

        // 3. 3D Octagonal Brass Drip Cup (Bobeche) at outD = 0.125
        const cupOut = 0.125;
        const rTop = 0.044;
        const rBot = 0.025;
        const zCupTop = -0.012;
        const zCupBot = -0.030;
        const cupSegs = 8;
        // View angle around candle vertical axis so we draw front-facing facets cleanly
        const camOut = (this.curX - sc.wallWx) * sc.nx + (this.curY - sc.wallWy) * sc.ny - cupOut;
        const viewAng = Math.atan2(camOut, camLocalU);

        // Cup interior dark wax basin
        const topRing = [];
        for (let k = 0; k < cupSegs; k++) {
          const a = (k / cupSegs) * Math.PI * 2;
          topRing.push([Math.cos(a) * rTop, cupOut + Math.sin(a) * rTop, zCupTop]);
        }
        fillPoly3D(topRing, '#2b2015', 'rgba(255, 222, 148, 0.38)', 0.8);

        // Front-facing brass cup facets
        for (let k = 0; k < cupSegs; k++) {
          const a0 = (k / cupSegs) * Math.PI * 2;
          const a1 = ((k + 1) / cupSegs) * Math.PI * 2;
          const aMid = (a0 + a1) * 0.5;
          const facing = Math.cos(aMid - viewAng);
          if (facing < -0.15) continue;
          const spec = Math.max(0, Math.cos(aMid - (viewAng + 0.45)));
          const br = Math.round((95 + spec * 145) * shadeMul);
          const bg = Math.round((68 + spec * 118) * shadeMul);
          const bb = Math.round((26 + spec * 64) * shadeMul);
          fillPoly3D([
            [Math.cos(a0) * rBot, cupOut + Math.sin(a0) * rBot, zCupBot],
            [Math.cos(a1) * rBot, cupOut + Math.sin(a1) * rBot, zCupBot],
            [Math.cos(a1) * rTop, cupOut + Math.sin(a1) * rTop, zCupTop],
            [Math.cos(a0) * rTop, cupOut + Math.sin(a0) * rTop, zCupTop]
          ], `rgb(${br}, ${bg}, ${bb})`);
        }

        // 4. 3D Cylindrical Beeswax Candle Body (wz: -0.013 -> +0.114)
        const rWax = 0.021;
        const zWaxBot = -0.013;
        const zWaxTop = 0.114;
        const waxSegs = 8;
        for (let k = 0; k < waxSegs; k++) {
          const a0 = (k / waxSegs) * Math.PI * 2;
          const a1 = ((k + 1) / waxSegs) * Math.PI * 2;
          const aMid = (a0 + a1) * 0.5;
          const facing = Math.cos(aMid - viewAng);
          if (facing < -0.10) continue;
          const lit = 0.55 + 0.45 * Math.max(0, facing);
          const colHex = lit > 0.86 ? theme.waxTop : (lit > 0.68 ? theme.waxMid : theme.waxShade);
          fillPoly3D([
            [Math.cos(a0) * rWax, cupOut + Math.sin(a0) * rWax, zWaxBot],
            [Math.cos(a1) * rWax, cupOut + Math.sin(a1) * rWax, zWaxBot],
            [Math.cos(a1) * (rWax * 0.94), cupOut + Math.sin(a1) * (rWax * 0.94), zWaxTop],
            [Math.cos(a0) * (rWax * 0.94), cupOut + Math.sin(a0) * (rWax * 0.94), zWaxTop]
          ], colHex);
        }

        // 3D Melted wax drip ridge down the front-side of the candle
        const dripAng = viewAng - 0.35;
        const du0 = Math.cos(dripAng) * (rWax * 1.06);
        const dd0 = cupOut + Math.sin(dripAng) * (rWax * 1.06);
        const du1 = Math.cos(dripAng + 0.28) * (rWax * 1.04);
        const dd1 = cupOut + Math.sin(dripAng + 0.28) * (rWax * 1.04);
        fillPoly3D([
          [du0, dd0, zWaxTop - 0.002],
          [du1, dd1, zWaxTop - 0.002],
          [(du0 + du1) * 0.5, (dd0 + dd1) * 0.5, zWaxTop - 0.058]
        ], theme.waxTop);

        // Glowing translucent top wax rim
        const waxTopRing = [];
        for (let k = 0; k < waxSegs; k++) {
          const a = (k / waxSegs) * Math.PI * 2;
          waxTopRing.push([Math.cos(a) * (rWax * 0.94), cupOut + Math.sin(a) * (rWax * 0.94), zWaxTop]);
        }
        fillPoly3D(waxTopRing, theme.waxTop);

        // 5. 3D Charred Wick & Multi-Layered Swaying Flame
        const pWickBase = proj(0, cupOut, zWaxTop);
        const pWickTip  = proj(swayU * 0.28, cupOut, zWaxTop + 0.018);
        const pFlameTop = proj(swayU, cupOut, zWaxTop + 0.082 * pulse);
        const pFlameMid = proj(swayU * 0.55, cupOut, zWaxTop + 0.044 * pulse);

        if (pWickBase && pWickTip && pFlameTop && pFlameMid) {
          ctx.strokeStyle = '#1c1512';
          ctx.lineWidth = Math.max(1.1, scalePx * 0.0045);
          ctx.beginPath();
          ctx.moveTo(pWickBase.sx, pWickBase.sy);
          ctx.lineTo(pWickTip.sx, pWickTip.sy);
          ctx.stroke();

          const fw = Math.max(2.2, scalePx * 0.017 * pulse);
          // Soft additive halo right around 3D flame
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          const bloomR = Math.max(9, scalePx * 0.16);
          const alpha = falloff * sc.strength;
          const bloom = ctx.createRadialGradient(pFlameMid.sx, pFlameMid.sy, 1, pFlameMid.sx, pFlameMid.sy, bloomR);
          bloom.addColorStop(0.0, `rgba(255, 246, 214, ${(0.24 * alpha).toFixed(3)})`);
          bloom.addColorStop(0.45, `rgba(${gr}, ${gg}, ${gb}, ${(0.12 * alpha).toFixed(3)})`);
          bloom.addColorStop(1.0, 'rgba(0,0,0,0)');
          ctx.fillStyle = bloom;
          ctx.beginPath();
          ctx.arc(pFlameMid.sx, pFlameMid.sy, bloomR, 0, Math.PI * 2);
          ctx.fill();

          // Floor bounce light pool directly beneath 3D candle
          const pFloor = proj(0, 0.18, -0.495);
          if (pFloor && pFloor.sy > horizon && pFloor.sy < H + 40) {
            const poolRx = Math.max(12, scalePx * 0.26);
            const poolRy = Math.max(4.5, poolRx * 0.26);
            ctx.save();
            ctx.translate(pFloor.sx, Math.min(H - 2, pFloor.sy));
            ctx.scale(1, poolRy / poolRx);
            const fPool = ctx.createRadialGradient(0, 0, 1, 0, 0, poolRx);
            fPool.addColorStop(0, `rgba(${gr}, ${gg}, ${gb}, ${(0.13 * alpha).toFixed(3)})`);
            fPool.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = fPool;
            ctx.beginPath();
            ctx.arc(0, 0, poolRx, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          ctx.restore();

          // Outer teardrop flame
          const drawTeardrop = (baseX, baseY, tipX, tipY, rad, color) => {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(tipX, tipY);
            ctx.quadraticCurveTo(baseX + rad, (baseY + tipY) * 0.54, baseX, baseY);
            ctx.quadraticCurveTo(baseX - rad, (baseY + tipY) * 0.54, tipX, tipY);
            ctx.closePath();
            ctx.fill();
          };
          drawTeardrop(pWickTip.sx, pWickTip.sy + fw * 0.25, pFlameTop.sx, pFlameTop.sy, fw * 1.15, theme.flameOuter);
          drawTeardrop(pWickTip.sx, pWickTip.sy + fw * 0.15, (pWickTip.sx * 0.22 + pFlameTop.sx * 0.78), (pWickTip.sy * 0.22 + pFlameTop.sy * 0.78), fw * 0.76, theme.flameMid);
          drawTeardrop(pWickTip.sx, pWickTip.sy + fw * 0.08, pFlameMid.sx, pFlameMid.sy, fw * 0.42, theme.flameCore);
        }

        ctx.restore();
      }
    }

    getStairFrontVec(floor, tx, ty) {
      const dirs = [
        { fx: 0, fy: 1 },
        { fx: 1, fy: 0 },
        { fx: 0, fy: -1 },
        { fx: -1, fy: 0 }
      ];
      for (const d of dirs) {
        const ch = floor.grid[ty + d.fy]?.[tx + d.fx];
        if (ch && ch !== '#' && ch !== 'S') return d;
      }
      for (const d of dirs) {
        const ch = floor.grid[ty + d.fy]?.[tx + d.fx];
        if (ch && ch !== '#') return d;
      }
      return { fx: 1, fy: 0 };
    }

    draw3DStairs(ctx, W, H, horizon, dirX, dirY, planeX, planeY, invDet, cx, cy, frontVec, isUp, lightRatio) {
      const fx = frontVec.fx;
      const fy = frontVec.fy;
      const rx = -fy;
      const ry = fx;
      const NEAR_Y = 0.11;

      // Camera coordinates in orthonormal stair-local space (u = right, v = front, wz = vertical)
      const relCamX = this.curX - cx;
      const relCamY = this.curY - cy;
      const camU = relCamX * rx + relCamY * ry;
      const camV = relCamX * fx + relCamY * fy;

      const toCam = (u, v, wz) => {
        const wx = cx + fx * v + rx * u;
        const wy = cy + fy * v + ry * u;
        const dx = wx - this.curX;
        const dy = wy - this.curY;
        return {
          tx: invDet * (dirY * dx - dirX * dy),
          ty: invDet * (-planeY * dx + planeX * dy),
          wz
        };
      };

      const clipPoly3D = (pts) => {
        const camPts = pts.map(pt => toCam(pt[0], pt[1], pt[2]));
        const clipped = [];
        for (let i = 0; i < camPts.length; i++) {
          const a = camPts[i];
          const b = camPts[(i + 1) % camPts.length];
          const aIn = a.ty >= NEAR_Y;
          const bIn = b.ty >= NEAR_Y;
          if (aIn) clipped.push(a);
          if (aIn !== bIn) {
            const t = (NEAR_Y - a.ty) / (b.ty - a.ty);
            clipped.push({
              tx: a.tx + (b.tx - a.tx) * t,
              ty: NEAR_Y,
              wz: a.wz + (b.wz - a.wz) * t
            });
          }
        }
        if (clipped.length < 3) return null;
        return clipped.map(p => ({
          sx: (W * 0.5) * (1 + p.tx / p.ty),
          sy: horizon - p.wz * (H / p.ty)
        }));
      };

      const fillQuad3D = (pts, color, strokeColor = null, lineW = 1) => {
        const scr = clipPoly3D(pts);
        if (!scr) return;
        ctx.beginPath();
        for (let i = 0; i < scr.length; i++) {
          if (i === 0) ctx.moveTo(scr[i].sx, scr[i].sy);
          else ctx.lineTo(scr[i].sx, scr[i].sy);
        }
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        if (strokeColor) {
          ctx.strokeStyle = strokeColor;
          ctx.lineWidth = lineW;
          ctx.stroke();
        }
      };

      const strokeLine3D = (p0, p1, color, lineW = 1) => {
        const a = toCam(p0[0], p0[1], p0[2]);
        const b = toCam(p1[0], p1[1], p1[2]);
        if (a.ty < NEAR_Y && b.ty < NEAR_Y) return;
        let ca = a;
        let cb = b;
        if (ca.ty < NEAR_Y) {
          const t = (NEAR_Y - ca.ty) / (cb.ty - ca.ty);
          ca = { tx: ca.tx + (cb.tx - ca.tx) * t, ty: NEAR_Y, wz: ca.wz + (cb.wz - ca.wz) * t };
        } else if (cb.ty < NEAR_Y) {
          const t = (NEAR_Y - cb.ty) / (ca.ty - cb.ty);
          cb = { tx: cb.tx + (ca.tx - cb.tx) * t, ty: NEAR_Y, wz: cb.wz + (ca.wz - cb.wz) * t };
        }
        ctx.beginPath();
        ctx.moveTo((W * 0.5) * (1 + ca.tx / ca.ty), horizon - ca.wz * (H / ca.ty));
        ctx.lineTo((W * 0.5) * (1 + cb.tx / cb.ty), horizon - cb.wz * (H / cb.ty));
        ctx.strokeStyle = color;
        ctx.lineWidth = lineW;
        ctx.stroke();
      };

      const shade = (r, g, b, mul, a = 1) => {
        const m = Math.max(0.10, Math.min(1.30, mul * lightRatio));
        return a < 1
          ? `rgba(${Math.round(r * m)}, ${Math.round(g * m)}, ${Math.round(b * m)}, ${a.toFixed(3)})`
          : `rgb(${Math.round(r * m)}, ${Math.round(g * m)}, ${Math.round(b * m)})`;
      };

      // Watertight 6-face solid stone block with exact half-space visibility culling
      const drawSolidBox3D = (u0, u1, v0, v1, z0, z1, colors, strokeCol = null) => {
        if (camU < u0 && colors.left) {
          fillQuad3D([[u0, v0, z0], [u0, v1, z0], [u0, v1, z1], [u0, v0, z1]], colors.left, strokeCol, 0.9);
        }
        if (camU > u1 && colors.right) {
          fillQuad3D([[u1, v1, z0], [u1, v0, z0], [u1, v0, z1], [u1, v1, z1]], colors.right, strokeCol, 0.9);
        }
        if (camV < v0 && colors.back) {
          fillQuad3D([[u1, v0, z0], [u0, v0, z0], [u0, v0, z1], [u1, v0, z1]], colors.back, strokeCol, 0.9);
        }
        if (camV > v1 && colors.front) {
          fillQuad3D([[u0, v1, z0], [u1, v1, z0], [u1, v1, z1], [u0, v1, z1]], colors.front, strokeCol, 0.9);
        }
        if (z0 > 0 && colors.bottom) {
          fillQuad3D([[u0, v1, z0], [u1, v1, z0], [u1, v0, z0], [u0, v0, z0]], colors.bottom, strokeCol, 0.9);
        }
        if (z1 < 0 && colors.top) {
          fillQuad3D([[u0, v0, z1], [u1, v0, z1], [u1, v1, z1], [u0, v1, z1]], colors.top, strokeCol, 0.9);
        }
      };

      // Exact BSP back-to-front ordering helper for disjoint intervals along an axis
      const sortIntervalsBSP = (items, camPos) => {
        const before = items.filter(it => it.max <= camPos).sort((a, b) => a.min - b.min);
        const after  = items.filter(it => it.min >= camPos).sort((a, b) => b.max - a.max);
        const inside = items.filter(it => it.min < camPos && it.max > camPos);
        return [...before, ...after, ...inside];
      };

      if (isUp) {
        // ======================================================================
        // WATERTIGHT SOLID 3D STAIRCASE UP (Fills Alcove [-0.50, 0.50] Completely)
        // ======================================================================
        const hw = 0.38;
        const vFront = 0.46;
        const vBack = -0.48;
        const steps = 8;
        const stepDepth = (vFront - vBack) / steps;
        const stepRise = 1.00 / steps;
        const mortar = shade(20, 22, 32, 0.92);

        // Opaque back wall bulkhead & warm upper stairwell portal at ceiling
        fillQuad3D([[-0.50, -0.495, -0.50], [0.50, -0.495, -0.50], [0.50, -0.495, 0.50], [-0.50, -0.495, 0.50]], shade(36, 40, 54, 0.72));
        fillQuad3D([[-hw, vBack, 0.495], [hw, vBack, 0.495], [hw, 0.08, 0.495], [-hw, 0.08, 0.495]], shade(255, 222, 148, 0.78));

        const renderCenterStepsUp = () => {
          const rawSteps = [];
          for (let s = 0; s < steps; s++) {
            const vf = vFront - s * stepDepth;
            const vb = vf - stepDepth;
            const zt = -0.50 + (s + 1) * stepRise;
            rawSteps.push({ s, min: vb, max: vf, vb, vf, zt });
          }
          const orderedSteps = sortIntervalsBSP(rawSteps, camV);
          for (const stp of orderedSteps) {
            const warm = 0.94 + (stp.s / steps) * 0.30;
            // Solid stone block from floor (-0.50) all the way to zt -> ZERO hollow gaps!
            drawSolidBox3D(-hw, hw, stp.vb, stp.vf, -0.50, stp.zt, {
              top:    shade(134, 136, 152, 1.00 * warm),
              bottom: shade(54, 58, 72, 0.80 * warm),
              front:  shade(82, 86, 104, 0.90 * warm),
              back:   shade(48, 52, 66, 0.75),
              left:   shade(62, 66, 82, 0.84 * warm),
              right:  shade(62, 66, 82, 0.84 * warm)
            }, mortar);

            // Stone slab joint seams, front nosing highlight & subtle fracture mark
            const zPrev = stp.zt - stepRise;
            if (camV > stp.vf) {
              // Ambient shadow crease at base of riser
              fillQuad3D([[-hw, stp.vf + 0.001, zPrev], [hw, stp.vf + 0.001, zPrev], [hw, stp.vf + 0.001, zPrev + 0.024], [-hw, stp.vf + 0.001, zPrev + 0.024]], shade(14, 16, 24, 0.85));
              // Beveled stone lip highlight along step nosing
              strokeLine3D([-hw + 0.01, stp.vf + 0.001, stp.zt - 0.004], [hw - 0.01, stp.vf + 0.001, stp.zt - 0.004], shade(216, 206, 182, 0.72 * warm), 1.2);
              // Alternating stone block vertical mortar joint on riser
              const jU = (stp.s % 2 === 0) ? -0.12 : 0.14;
              strokeLine3D([jU, stp.vf + 0.002, zPrev], [jU, stp.vf + 0.002, stp.zt], mortar, 1.0);
            }
            if (stp.zt < 0) {
              const jU = (stp.s % 2 === 0) ? -0.12 : 0.14;
              strokeLine3D([jU, stp.vb + 0.005, stp.zt + 0.001], [jU, stp.vf - 0.005, stp.zt + 0.001], mortar, 1.0);
              if (stp.s % 3 === 1) {
                strokeLine3D([0.18, stp.vf - 0.01, stp.zt + 0.001], [0.23, stp.vf - 0.055, stp.zt + 0.001], shade(28, 30, 42, 0.85), 0.9);
              }
            }
          }
        };

        const renderCheekWall = (u0, u1) => {
          // Stepped/solid masonry cheek stringer flush with alcove side wall (±0.50)
          const segs = 4;
          const segD = (vFront - vBack) / segs;
          const rawSegs = [];
          for (let k = 0; k < segs; k++) {
            const vf = vFront - k * segD;
            const vb = vf - segD;
            const zTop = Math.min(0.50, -0.34 + (k + 1) * 0.22);
            rawSegs.push({ min: vb, max: vf, vb, vf, zTop });
          }
          for (const sg of sortIntervalsBSP(rawSegs, camV)) {
            drawSolidBox3D(u0, u1, sg.vb, sg.vf, -0.50, sg.zTop, {
              top:    shade(108, 112, 128, 0.94),
              bottom: shade(48, 52, 66, 0.78),
              front:  shade(74, 78, 96, 0.88),
              back:   shade(48, 52, 66, 0.74),
              left:   shade(64, 68, 84, 0.84),
              right:  shade(64, 68, 84, 0.84)
            }, mortar);
          }
        };

        // Partition along u: left cheek [-0.50, -hw], center steps [-hw, hw], right cheek [hw, 0.50]
        const uSlices = sortIntervalsBSP([
          { min: -0.50, max: -hw, draw: () => renderCheekWall(-0.50, -hw) },
          { min: -hw,   max:  hw, draw: renderCenterStepsUp },
          { min:  hw,   max: 0.50, draw: () => renderCheekWall(hw, 0.50) }
        ], camU);
        for (const sl of uSlices) sl.draw();

        // Subtle warm golden light shaft descending onto upper steps
        fillQuad3D(
          [[-hw * 0.74, vBack * 0.86, 0.49], [hw * 0.74, vBack * 0.86, 0.49], [hw * 0.88, vFront * 0.55, -0.46], [-hw * 0.88, vFront * 0.55, -0.46]],
          `rgba(255, 224, 148, ${(0.12 * lightRatio).toFixed(3)})`
        );
      } else {
        // ======================================================================
        // WATERTIGHT SUNKEN 3D STAIRWELL DOWN (Floor-Clipped + Solid 3D Blocks)
        // ======================================================================
        const hw = 0.36;
        const vFront = 0.44;
        const vBack = -0.40;
        const zFloor = -0.50;
        const zDeep = -1.22;
        const zRim = -0.425;
        const curbW = 0.085;
        const mortar = shade(18, 20, 30, 0.92);

        // 1. Stone floor threshold slab at front of opening so tile floor looks anchored
        fillQuad3D(
          [[-hw - curbW, vFront, zFloor], [hw + curbW, vFront, zFloor], [hw + curbW, 0.50, zFloor], [-hw - curbW, 0.50, zFloor]],
          shade(96, 100, 118, 0.92), mortar, 0.9
        );

        // 2. Clip the ENTIRE sunken shaft & steps strictly to the 2D screen polygon of the
        //    floor opening [-hw, hw] x [vBack, vFront] at wz = -0.50 -> ZERO X-ray / see-through!
        const holePoly = clipPoly3D([
          [-hw, vBack, zFloor],
          [hw,  vBack, zFloor],
          [hw,  vFront, zFloor],
          [-hw, vFront, zFloor]
        ]);
        if (holePoly) {
          ctx.save();
          ctx.beginPath();
          for (let i = 0; i < holePoly.length; i++) {
            if (i === 0) ctx.moveTo(holePoly[i].sx, holePoly[i].sy);
            else ctx.lineTo(holePoly[i].sx, holePoly[i].sy);
          }
          ctx.closePath();
          ctx.fillStyle = 'rgb(4, 5, 9)';
          ctx.fill();
          ctx.clip();

          // Watertight interior masonry walls of the sunken stairwell shaft
          if (camV > vBack) {
            // Far back shaft wall facing the entrance
            fillQuad3D([[-hw, vBack, zDeep], [hw, vBack, zDeep], [hw, vBack, zFloor], [-hw, vBack, zFloor]], shade(26, 30, 42, 0.58), mortar, 0.9);
            // Horizontal masonry courses on back shaft wall
            for (let kz = 1; kz <= 3; kz++) {
              const zz = zFloor - kz * ((zFloor - zDeep) / 4);
              strokeLine3D([-hw, vBack + 0.002, zz], [hw, vBack + 0.002, zz], shade(12, 14, 22, 0.85), 1.0);
            }
          }
          if (camV < vFront) {
            fillQuad3D([[hw, vFront, zDeep], [-hw, vFront, zDeep], [-hw, vFront, zFloor], [hw, vFront, zFloor]], shade(24, 28, 40, 0.54));
          }
          // Left shaft inner wall (x = -hw, visible when camU > -hw)
          if (camU > -hw) {
            fillQuad3D([[-hw, vFront, zDeep], [-hw, vBack, zDeep], [-hw, vBack, zFloor], [-hw, vFront, zFloor]], shade(38, 42, 58, 0.72), mortar, 0.9);
            for (let kz = 1; kz <= 3; kz++) {
              const zz = zFloor - kz * ((zFloor - zDeep) / 4);
              strokeLine3D([-hw + 0.002, vFront, zz], [-hw + 0.002, vBack, zz], shade(14, 16, 24, 0.85), 0.9);
            }
          }
          // Right shaft inner wall (x = +hw, visible when camU < +hw)
          if (camU < hw) {
            fillQuad3D([[hw, vBack, zDeep], [hw, vFront, zDeep], [hw, vFront, zFloor], [hw, vBack, zFloor]], shade(38, 42, 58, 0.72), mortar, 0.9);
            for (let kz = 1; kz <= 3; kz++) {
              const zz = zFloor - kz * ((zFloor - zDeep) / 4);
              strokeLine3D([hw - 0.002, vBack, zz], [hw - 0.002, vFront, zz], shade(14, 16, 24, 0.85), 0.9);
            }
          }

          // Solid 3D descending stone steps sorted by exact BSP camera order along v
          const steps = 6;
          const stepDepth = (vFront - vBack) / steps;
          const stepDrop = (zFloor - zDeep) / (steps + 0.6);
          const rawSteps = [];
          for (let s = 0; s < steps; s++) {
            const vf = vFront - s * stepDepth;
            const vb = vf - stepDepth;
            const zTop = zFloor - (s + 0.45) * stepDrop;
            rawSteps.push({ s, min: vb, max: vf, vb, vf, zTop });
          }
          const orderedSteps = sortIntervalsBSP(rawSteps, camV);
          for (const stp of orderedSteps) {
            const dim = Math.max(0.18, 1.0 - stp.s * 0.145);
            drawSolidBox3D(-hw, hw, stp.vb, stp.vf, zDeep, stp.zTop, {
              top:   shade(120, 126, 146, dim),
              front: shade(60, 66, 84, dim * 0.86),
              back:  shade(44, 48, 64, dim * 0.78),
              left:  shade(50, 54, 70, dim * 0.80),
              right: shade(50, 54, 70, dim * 0.80)
            }, shade(16, 18, 28, 0.92));

            // Step nosing highlight & slab joint seam
            const nosingV = camV >= stp.vb ? stp.vb : stp.vf;
            strokeLine3D([-hw + 0.01, nosingV, stp.zTop + 0.002], [hw - 0.01, nosingV, stp.zTop + 0.002], shade(196, 204, 225, 0.58 * dim), 1.1);
            const jU = (stp.s % 2 === 0) ? -0.11 : 0.12;
            strokeLine3D([jU, stp.vb + 0.005, stp.zTop + 0.002], [jU, stp.vf - 0.005, stp.zTop + 0.002], shade(20, 22, 32, 0.90), 0.9);
          }

          // Deep abyssal shadow fade at bottom of stairwell
          fillQuad3D(
            [[-hw, vBack, zFloor - 0.01], [hw, vBack, zFloor - 0.01], [hw, vBack + stepDepth * 1.4, zFloor - 0.01], [-hw, vBack + stepDepth * 1.4, zFloor - 0.01]],
            'rgba(4, 5, 10, 0.42)'
          );
          ctx.restore();
        }

        // 3. Solid 3D raised stone parapet curbs around Back, Left, and Right edges of opening
        const curbColors = {
          top:   shade(122, 126, 144, 0.96),
          front: shade(82, 86, 104, 0.90),
          back:  shade(66, 70, 88, 0.84),
          left:  shade(74, 78, 96, 0.88),
          right: shade(74, 78, 96, 0.88)
        };
        const drawBackCurb = () => {
          drawSolidBox3D(-hw - curbW, hw + curbW, -0.50, vBack, zFloor, zRim, curbColors, mortar);
        };
        if (camV > vBack) drawBackCurb();

        const curbSlices = sortIntervalsBSP([
          { min: -0.50, max: -hw, draw: () => drawSolidBox3D(-hw - curbW, -hw, vBack, vFront, zFloor, zRim, curbColors, mortar) },
          { min:  hw,   max: 0.50, draw: () => drawSolidBox3D(hw, hw + curbW, vBack, vFront, zFloor, zRim, curbColors, mortar) }
        ], camU);
        for (const cs of curbSlices) cs.draw();
        if (camV <= vBack) drawBackCurb();
      }
    }

    renderProps(state, floor, dirX, dirY, planeX, planeY, horizon, maxTorchDist, now) {
      const props = [];
      const completed = state.completedEvents || {};
      const questSpots = this.getActiveQuestSpotMap(state, state.floor);

      for (let y = 0; y < floor.grid.length; y++) {
        for (let x = 0; x < floor.grid[y].length; x++) {
          const ch = floor.grid[y][x];
          const ev = floor.events[`${x},${y}`];
          if (ch === 'C') {
            const opened = ev && completed[ev.id];
            if (!opened) props.push({ x: x + 0.5, y: y + 0.5, type: 'chest' });
          } else if (ch === 'F') {
            props.push({ x: x + 0.5, y: y + 0.5, type: 'fountain' });
          } else if (ch === 'U') {
            props.push({ x: x + 0.5, y: y + 0.5, tx: x, ty: y, type: 'stairsUp' });
          } else if (ch === 'X') {
            props.push({ x: x + 0.5, y: y + 0.5, tx: x, ty: y, type: 'stairsDown' });
          } else if (ch === 'R') {
            props.push({ x: x + 0.5, y: y + 0.5, type: 'rune' });
          } else if (ch === 'P') {
            const isSw = ev?.type === 'wall_switch';
            const solved = isSw ? !!(state.activatedSwitches?.[ev.id] || completed[ev.id]) : !!(ev && completed[ev.id]);
            props.push({ x: x + 0.5, y: y + 0.5, type: isSw ? 'wallSwitch' : 'puzzle', solved });
          } else if (ch === 'N') {
            if (!this.isNpcClearedInState(state, floor, ev)) {
              props.push({ x: x + 0.5, y: y + 0.5, type: 'npc', npcId: ev?.npcId || 'npc_vanguard' });
            }
          } else if (ch === 'B') {
            if (ev && !completed[ev.id]) {
              props.push({ x: x + 0.5, y: y + 0.5, type: 'boss', bossId: ev.bossId });
            } else if (ev && completed[ev.id]) {
              const rmRec = state.bossRematchState?.[ev.id];
              const isCooling = !!(rmRec && rmRec.cooldownSteps > 0);
              props.push({ x: x + 0.5, y: y + 0.5, type: 'bossShadow', bossId: ev.bossId, isCooling });
            }
          } else if (ch === 'Z') {
            props.push({ x: x + 0.5, y: y + 0.5, type: 'spinner' });
          } else if (ch === 'T' || ev?.type === 'teleporter') {
            props.push({ x: x + 0.5, y: y + 0.5, type: 'teleporter' });
          } else if (ch === 'K') {
            props.push({ x: x + 0.5, y: y + 0.5, type: 'darkMist' });
          }
          if (ev?.type === 'trap_tile') {
            props.push({ x: x + 0.5, y: y + 0.5, type: 'trapTile', disarmed: !!completed[ev.id] });
          } else if (ev?.type === 'hidden_cache' && !completed[ev.id] && (!ev.reqClue || state.discoveredClues?.[ev.reqClue])) {
            props.push({ x: x + 0.5, y: y + 0.5, type: 'hiddenCache' });
          }
        }
      }

      for (const [coord, info] of questSpots.entries()) {
        const [qx, qy] = coord.split(',').map(Number);
        props.push({ x: qx + 0.5, y: qy + 0.5, type: 'questSpot', ambush: info.ambush });
      }

      if (state.corpseMarker && state.corpseMarker.floor === state.floor) {
        props.push({ x: state.corpseMarker.x + 0.5, y: state.corpseMarker.y + 0.5, type: 'corpseEcho' });
      }

      const W = this.canvas.width;
      const H = this.canvas.height;
      const ctx = this.ctx;
      const invDet = 1.0 / (planeX * dirY - dirX * planeY);
      const hoverY = 0;
      const pulse = 1.0;

      const SPRITE_META = {
        prop_chest:       { botPad: 0.172, cx: 0.569, fw: 0.344 },
        prop_fountain:    { botPad: 0.090, cx: 0.499, fw: 0.531 },
        prop_stairs_up:   { botPad: 0.127, cx: 0.461, fw: 0.557 },
        prop_stairs_down: { botPad: 0.051, cx: 0.492, fw: 0.420 },
        prop_stele:       { botPad: 0.068, cx: 0.502, fw: 0.467 },
        prop_portal:      { botPad: 0.080, cx: 0.519, fw: 0.641 },
        puzzle_altar:     { botPad: 0.035, cx: 0.499, fw: 0.480 },
        npc_vanguard:     { botPad: 0.029, cx: 0.509, fw: 0.516 },
        npc_scholar:      { botPad: 0.027, cx: 0.493, fw: 0.316 },
        npc_smith:        { botPad: 0.043, cx: 0.488, fw: 0.424 },
        npc_oracle:       { botPad: 0.027, cx: 0.519, fw: 0.512 },
        npc_spirit:       { botPad: 0.023, cx: 0.509, fw: 0.160 },
        boss_knight:      { botPad: 0.049, cx: 0.458, fw: 0.711 },
        boss_lich:        { botPad: 0.021, cx: 0.530, fw: 0.727 },
        boss_forge:       { botPad: 0.027, cx: 0.538, fw: 0.492 },
        boss_eclipse:     { botPad: 0.025, cx: 0.433, fw: 0.617 },
        boss_dragon:       { botPad: 0.027, cx: 0.535, fw: 0.600 },
        boss_abyss_archon: { botPad: 0.041, cx: 0.392, fw: 0.656 }
      };

      for (const p of props) {
        const sx = p.x - this.curX;
        const sy = p.y - this.curY;
        p.dist = Math.hypot(sx, sy);
        p.transformX = invDet * (dirY * sx - dirX * sy);
        p.transformY = invDet * (-planeY * sx + planeX * sy);
      }
      props.sort((a, b) => b.transformY - a.transformY);

      const drawGroundShadow = (cx, cy, rx, ry, strength = 1.0) => {
        if (rx < 2 || ry < 1.2) return;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, ry / rx);

        const outer = ctx.createRadialGradient(0, 0, rx * 0.06, 0, 0, rx * 1.15);
        outer.addColorStop(0, `rgba(0, 0, 0, ${(0.68 * strength).toFixed(3)})`);
        outer.addColorStop(0.50, `rgba(0, 0, 0, ${(0.34 * strength).toFixed(3)})`);
        outer.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = outer;
        ctx.beginPath();
        ctx.arc(0, 0, rx * 1.15, 0, Math.PI * 2);
        ctx.fill();

        const coreR = rx * 0.62;
        const inner = ctx.createRadialGradient(0, 0, 0, 0, 0, coreR);
        inner.addColorStop(0, `rgba(0, 0, 0, ${(0.88 * strength).toFixed(3)})`);
        inner.addColorStop(0.7, `rgba(0, 0, 0, ${(0.48 * strength).toFixed(3)})`);
        inner.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = inner;
        ctx.beginPath();
        ctx.arc(0, 0, coreR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };

      const drawFloorMagicDisc = (cx, cy, rx, ry, r, g, b, alpha, spin = 0) => {
        if (rx < 3 || ry < 1.2) return;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, ry / rx);
        const glow = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx * 1.2);
        glow.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.42).toFixed(3)})`);
        glow.addColorStop(0.6, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.20).toFixed(3)})`);
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, rx * 1.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.rotate(spin);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.82).toFixed(3)})`;
        ctx.lineWidth = Math.max(1.2, rx * 0.045);
        ctx.beginPath();
        ctx.arc(0, 0, rx * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([Math.max(3, rx * 0.18), Math.max(2, rx * 0.12)]);
        ctx.beginPath();
        ctx.arc(0, 0, rx * 0.56, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      };

      const drawStarSparkle = (sx, sy, rad, color, alpha) => {
        if (rad < 1.2 || alpha <= 0.04) return;
        ctx.save();
        ctx.globalAlpha *= alpha;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(sx, sy - rad);
        ctx.quadraticCurveTo(sx, sy, sx + rad, sy);
        ctx.quadraticCurveTo(sx, sy, sx, sy + rad);
        ctx.quadraticCurveTo(sx, sy, sx - rad, sy);
        ctx.quadraticCurveTo(sx, sy, sx, sy - rad);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      for (const p of props) {
        const isStair3D = (p.type === 'stairsUp' || p.type === 'stairsDown');
        const isFloorMark = (p.type === 'spinner' || p.type === 'teleporter' || p.type === 'darkMist' || p.type === 'trapTile' || p.type === 'hiddenCache');
        const minDist = isStair3D ? 0.01 : (isFloorMark ? 0.16 : 0.25);
        if (p.dist < minDist || p.dist > maxTorchDist + 1.5) continue;
        const transformX = p.transformX;
        const transformY = p.transformY;
        if (transformY <= (isStair3D ? -0.48 : 0.2)) continue;

        const effTy = Math.max(0.22, transformY);
        const screenX = Math.floor((W / 2) * (1 + transformX / effTy));
        const spriteH = Math.abs(Math.floor(H / effTy));
        const spriteW = spriteH;

        const halfSpan = isStair3D ? (p.dist < 1.1 ? W : spriteW * 1.35) : spriteW * 0.66;
        const clipLeft = Math.max(0, Math.floor(screenX - halfSpan));
        const clipRight = Math.min(W - 1, Math.ceil(screenX + halfSpan));
        if (clipRight < 0 || clipLeft >= W || clipLeft > clipRight) continue;

        const depthCheck = transformY - 0.015;
        const visibleSpans = [];
        let spanStart = -1;
        let spanTop = 0;
        for (let col = clipLeft; col <= clipRight; col++) {
          let colVis = false;
          let colDepth = depthCheck;
          if (isStair3D) {
            const camX = (2 * col) / W - 1;
            const rdx = dirX + planeX * camX;
            const rdy = dirY + planeY * camX;
            let tx0 = -1e30, tx1 = 1e30;
            if (Math.abs(rdx) > 1e-9) {
              const a = (p.tx - this.curX) / rdx;
              const b = (p.tx + 1 - this.curX) / rdx;
              tx0 = Math.min(a, b);
              tx1 = Math.max(a, b);
            } else if (this.curX < p.tx || this.curX > p.tx + 1) {
              tx0 = 1e30;
              tx1 = -1e30;
            }
            let ty0 = -1e30, ty1 = 1e30;
            if (Math.abs(rdy) > 1e-9) {
              const a = (p.ty - this.curY) / rdy;
              const b = (p.ty + 1 - this.curY) / rdy;
              ty0 = Math.min(a, b);
              ty1 = Math.max(a, b);
            } else if (this.curY < p.ty || this.curY > p.ty + 1) {
              ty0 = 1e30;
              ty1 = -1e30;
            }
            const tEnter = Math.max(0, tx0, ty0);
            const tExit = Math.min(tx1, ty1);
            if (tEnter <= tExit && tExit > 0.02 && tEnter < this.zBuffer[col] - 0.004) {
              colVis = true;
              colDepth = Math.max(0.05, tEnter);
            }
          } else {
            colVis = depthCheck < this.zBuffer[col];
          }
          if (colVis) {
            const colTop = colDepth > this.archClipDist[col] ? this.archClipY[col] : 0;
            if (spanStart === -1) {
              spanStart = col;
              spanTop = colTop;
            } else if (colTop !== spanTop) {
              visibleSpans.push([spanStart, col - spanStart, spanTop]);
              spanStart = col;
              spanTop = colTop;
            }
          } else if (spanStart !== -1) {
            visibleSpans.push([spanStart, col - spanStart, spanTop]);
            spanStart = -1;
          }
        }
        if (spanStart !== -1) {
          visibleSpans.push([spanStart, clipRight - spanStart + 1, spanTop]);
        }
        if (visibleSpans.length === 0) continue;

        const lightRatio = Math.max(0.18, Math.min(1.0, 1.08 - (Math.max(0, transformY) / (maxTorchDist + 1.4))));
        const edgeFade = transformY > maxTorchDist
          ? Math.max(0, 1 - (transformY - maxTorchDist) / 1.5)
          : 1.0;
        if (edgeFade <= 0.02) continue;

        ctx.save();
        ctx.beginPath();
        for (let i = 0; i < visibleSpans.length; i++) {
          const sy = visibleSpans[i][2];
          if (sy < H) ctx.rect(visibleSpans[i][0], sy, visibleSpans[i][1], H - sy);
        }
        ctx.clip();

        ctx.globalAlpha = edgeFade;
        ctx.imageSmoothingEnabled = true;

        const groundY = Math.floor(horizon + spriteH * 0.50);
        const spriteNoShadowFilter = `brightness(${lightRatio.toFixed(2)})`;

        const drawGroundedProp = (imgKey, wRatio, hRatio, floatY, shadowStrength, fallbackFn) => {
          const img = this.sprites[imgKey];
          if (img && img.complete && img.naturalWidth > 0 && !this.spriteShadows[imgKey]) {
            this.prepareSpriteGrounding(imgKey, img);
          }
          const meta = this.spriteFootprints[imgKey] || SPRITE_META[imgKey] || { botPad: 0.02, cx: 0.5, fw: 0.56 };
          const dw = Math.max(20, spriteW * wRatio);
          const dh = Math.max(20, spriteH * hRatio);
          const padSink = dh * meta.botPad;

          if (shadowStrength > 0) {
            const effStrength = shadowStrength * lightRatio;
            const shObj = this.spriteShadows[imgKey];
            if (shObj && shObj.canvas) {
              const padX = dw * shObj.padRatio;
              const padY = dh * shObj.padRatio;
              const fullW = dw + padX * 2;
              const fullH = dh + padY * 2;
              // Local coordinates relative to ground contact line (y = 0 at real sprite bottom)
              const drawLocalX = -dw / 2 - padX;
              const drawLocalY = -dh + padSink - padY;

              // Layer 1: Projected Silhouette Shadow (matches exact object shape & perspective angle)
              ctx.save();
              ctx.translate(screenX, groundY + Math.max(1.2, dh * 0.024));
              ctx.transform(1.04, 0, -0.10, 0.28, 0, 0);
              ctx.globalAlpha = Math.min(0.68, 0.50 * effStrength);
              ctx.drawImage(shObj.canvas, drawLocalX, drawLocalY, fullW, fullH);
              ctx.restore();

              // Layer 2: Tight Contact Rim directly hugging the base edge (prevents floating gap)
              ctx.save();
              ctx.translate(screenX, groundY + Math.max(0.8, dh * 0.012));
              ctx.transform(1.02, 0, 0, 0.14, 0, 0);
              ctx.globalAlpha = Math.min(0.82, 0.62 * effStrength);
              ctx.drawImage(shObj.canvas, drawLocalX, drawLocalY, fullW, fullH);
              ctx.restore();
            } else {
              const shadowCx = screenX + (meta.cx - 0.5) * dw;
              const shadowRx = Math.max(7, dw * meta.fw * 0.62);
              const shadowRy = Math.max(2.6, shadowRx * 0.25);
              drawGroundShadow(shadowCx, groundY, shadowRx, shadowRy, effStrength);
            }
          }

          ctx.save();
          if ('filter' in ctx) {
            ctx.filter = spriteNoShadowFilter;
          }
          if (img && img.complete && img.naturalWidth > 0) {
            ctx.drawImage(img, screenX - dw / 2, groundY - dh + padSink + floatY, dw, dh);
          } else if (fallbackFn) {
            fallbackFn(dw, dh);
          }
          ctx.restore();
          return { dw, dh };
        };

        if (p.type === 'chest') {
          drawGroundedProp('prop_chest', 0.52, 0.52, 0, 1.05, (cw, ch) => {
            ctx.fillStyle = '#5c3818';
            ctx.fillRect(screenX - cw / 2, groundY - ch * 0.65, cw, ch * 0.65);
          });
        } else if (p.type === 'fountain') {
          drawGroundedProp('prop_fountain', 0.72, 0.72, 0, 1.08, (fw, fh) => {
            ctx.fillStyle = '#53d3ff';
            ctx.fillRect(screenX - fw * 0.4, groundY - fh * 0.5, fw * 0.8, fh * 0.5);
          });
        } else if (p.type === 'stairsUp') {
          const fv = this.getStairFrontVec(floor, p.tx, p.ty);
          this.draw3DStairs(ctx, W, H, horizon, dirX, dirY, planeX, planeY, invDet, p.x, p.y, fv, true, lightRatio);
        } else if (p.type === 'stairsDown') {
          const fv = this.getStairFrontVec(floor, p.tx, p.ty);
          this.draw3DStairs(ctx, W, H, horizon, dirX, dirY, planeX, planeY, invDet, p.x, p.y, fv, false, lightRatio);
        } else if (p.type === 'rune') {
          drawGroundedProp('prop_stele', 0.62, 0.72, 0, 1.06);
        } else if (p.type === 'puzzle') {
          drawGroundedProp('puzzle_altar', 0.72, 0.76, 0, 1.06);
        } else if (p.type === 'wallSwitch') {
          drawGroundedProp('puzzle_altar', 0.56, 0.62, 0, 0.95);
          const orbR = Math.max(4, spriteW * 0.065);
          const orbY = groundY - spriteH * 0.44;
          const [sr, sg, sb] = p.solved ? [88, 214, 141] : [255, 177, 66];
          const swGlow = ctx.createRadialGradient(screenX, orbY, 1, screenX, orbY, orbR * 2.4);
          swGlow.addColorStop(0, `rgba(${sr}, ${sg}, ${sb}, ${(0.72 * lightRatio).toFixed(3)})`);
          swGlow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = swGlow;
          ctx.beginPath();
          ctx.arc(screenX, orbY, orbR * 2.4, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === 'trapTile') {
          const rx = Math.max(6, spriteW * 0.28);
          const ry = Math.max(2.4, rx * 0.26);
          if (p.disarmed) {
            drawFloorMagicDisc(screenX, groundY, rx, ry, 110, 122, 140, 0.30 * lightRatio, 0);
          } else {
            const spin = now * 0.0012;
            drawFloorMagicDisc(screenX, groundY, rx, ry, 235, 77, 95, 0.78 * lightRatio, spin);
          }
        } else if (p.type === 'hiddenCache') {
          const rx = Math.max(5, spriteW * 0.22);
          const ry = Math.max(2.2, rx * 0.26);
          drawFloorMagicDisc(screenX, groundY, rx, ry, 255, 214, 102, 0.72 * lightRatio, -now * 0.0015);
          drawStarSparkle(screenX, groundY - spriteH * 0.08, Math.max(3.5, spriteW * 0.055), '#ffeaa7', 0.85 * lightRatio);
        } else if (p.type === 'npc') {
          drawGroundedProp(p.npcId, 0.80, 0.84, 0, 1.05);
        } else if (p.type === 'boss') {
          const portalImg = this.sprites.prop_portal;
          if (portalImg && portalImg.complete && portalImg.naturalWidth > 0) {
            const pw = Math.max(28, spriteW * 0.94);
            const ph = Math.max(28, spriteH * 0.94);
            ctx.save();
            ctx.globalAlpha *= 0.62 * pulse;
            ctx.drawImage(portalImg, screenX - pw / 2, groundY - ph * 0.95, pw, ph);
            ctx.restore();
          }
          const bKey = this.sprites[p.bossId] ? p.bossId : 'boss_dragon';
          drawGroundedProp(bKey, 0.92, 0.94, 0, 1.15);
        } else if (p.type === 'bossShadow') {
          // Faint spectral wisp glow only (boss spirit sprite hidden until awakened)
          const t = performance.now();
          const pulse = 0.82 + 0.18 * Math.sin(t * 0.0026);
          const dim = p.isCooling ? 0.52 : 1.0;
          const wispY = groundY - spriteH * (0.28 + 0.025 * Math.sin(t * 0.0021));
          const auraR = Math.max(14, spriteW * 0.34 * pulse);
          const aura = ctx.createRadialGradient(screenX, wispY, 1, screenX, wispY, auraR);
          aura.addColorStop(0, `rgba(218, 198, 255, ${(0.32 * dim * lightRatio).toFixed(3)})`);
          aura.addColorStop(0.42, `rgba(148, 108, 232, ${(0.18 * dim * lightRatio).toFixed(3)})`);
          aura.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = aura;
          ctx.beginPath();
          ctx.arc(screenX, wispY, auraR, 0, Math.PI * 2);
          ctx.fill();
          const coreR = Math.max(2.5, spriteW * 0.045 * pulse);
          ctx.fillStyle = `rgba(238, 228, 255, ${(0.55 * dim * lightRatio).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(screenX, wispY, coreR, 0, Math.PI * 2);
          ctx.fill();
          for (let wi = 0; wi < 2; wi++) {
            const ang = t * 0.0014 + wi * Math.PI;
            const mx = screenX + Math.cos(ang) * auraR * 0.36;
            const my = wispY + Math.sin(ang * 1.3) * auraR * 0.24 - spriteH * 0.03;
            ctx.fillStyle = `rgba(196, 172, 255, ${(0.34 * dim * lightRatio).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(mx, my, Math.max(1.5, coreR * 0.42), 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (p.type === 'corpseEcho') {
          const ew = Math.max(18, spriteW * 0.44);
          const eh = Math.max(26, spriteH * 0.78);
          const beamG = ctx.createLinearGradient(screenX, groundY - eh, screenX, groundY);
          beamG.addColorStop(0, 'rgba(255, 232, 130, 0)');
          beamG.addColorStop(0.55, `rgba(255, 215, 95, ${(0.32 * lightRatio).toFixed(3)})`);
          beamG.addColorStop(1, `rgba(255, 190, 55, ${(0.52 * lightRatio).toFixed(3)})`);
          ctx.fillStyle = beamG;
          ctx.fillRect(screenX - ew * 0.24, groundY - eh, ew * 0.48, eh);
          const orbY = groundY - eh * 0.48;
          const orbR = Math.max(5.5, ew * 0.19);
          ctx.fillStyle = '#ffe57f';
          ctx.strokeStyle = '#fff9db';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(screenX, orbY - orbR * 1.4);
          ctx.lineTo(screenX + orbR * 0.85, orbY);
          ctx.lineTo(screenX, orbY + orbR * 1.4);
          ctx.lineTo(screenX - orbR * 0.85, orbY);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (p.type === 'spinner') {
          // Subtle worn floor plate mark without glowing magic rings
          const rx = Math.max(5, spriteW * 0.22);
          const ry = Math.max(2, rx * 0.26);
          ctx.save();
          ctx.translate(screenX, groundY);
          ctx.scale(1, ry / rx);
          ctx.strokeStyle = `rgba(18, 20, 28, ${(0.42 * lightRatio).toFixed(3)})`;
          ctx.lineWidth = Math.max(1, rx * 0.06);
          ctx.beginPath();
          ctx.arc(0, 0, rx, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        } else if (p.type === 'teleporter') {
          const rx = Math.max(6, spriteW * 0.30);
          const ry = Math.max(2.5, rx * 0.27);
          ctx.save();
          ctx.translate(screenX, groundY);
          ctx.scale(1, ry / rx);
          const tpGlow = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
          tpGlow.addColorStop(0, `rgba(125, 205, 255, ${(0.38 * pulse * lightRatio).toFixed(3)})`);
          tpGlow.addColorStop(0.65, `rgba(72, 145, 220, ${(0.16 * pulse * lightRatio).toFixed(3)})`);
          tpGlow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = tpGlow;
          ctx.beginPath();
          ctx.arc(0, 0, rx, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.type === 'darkMist') {
          const mr = Math.max(16, spriteW * 0.44);
          const mist = ctx.createRadialGradient(screenX, groundY - spriteH * 0.15, 2, screenX, groundY - spriteH * 0.15, mr);
          mist.addColorStop(0, `rgba(36, 12, 58, ${(0.46 * pulse).toFixed(3)})`);
          mist.addColorStop(0.6, `rgba(18, 6, 32, ${(0.24 * pulse).toFixed(3)})`);
          mist.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = mist;
          ctx.beginPath();
          ctx.arc(screenX, groundY - spriteH * 0.15, mr, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === 'questSpot') {
          const qw = Math.max(18, spriteW * 0.46);
          const qh = Math.max(20, spriteH * 0.58);
          const qPulse = 1.0;
          const [qr, qg, qb] = p.ambush ? [235, 162, 68] : [110, 218, 172];

          drawGroundShadow(screenX, groundY, qw * 0.34, qw * 0.09, 0.65 * lightRatio);

          const softPool = ctx.createRadialGradient(screenX, groundY, 1, screenX, groundY, qw * 0.38);
          softPool.addColorStop(0, `rgba(${qr}, ${qg}, ${qb}, ${(0.24 * qPulse).toFixed(3)})`);
          softPool.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = softPool;
          ctx.beginPath();
          ctx.ellipse(screenX, groundY, qw * 0.38, Math.max(2.5, qw * 0.10), 0, 0, Math.PI * 2);
          ctx.fill();

          const cy = groundY - qh * 0.44;
          const r = Math.max(5.5, qw * 0.18);
          const facetX = 0;
          ctx.fillStyle = p.ambush ? '#e8aa64' : '#7adcb8';
          ctx.strokeStyle = 'rgba(255, 248, 220, 0.82)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(screenX, cy - r * 1.3);
          ctx.lineTo(screenX + r * 0.82, cy);
          ctx.lineTo(screenX, cy + r * 1.3);
          ctx.lineTo(screenX - r * 0.82, cy);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(screenX, cy - r * 1.3);
          ctx.lineTo(screenX + facetX, cy);
          ctx.lineTo(screenX, cy + r * 1.3);
          ctx.stroke();
        }

        ctx.restore();
      }
    }

    renderMinimap(state, floor) {
      const c = this.mapCanvas;
      if (!c) return;
      const ctx = this.mapCtx;
      const size = c.width;
      const gridH = floor.grid.length;
      const gridW = floor.grid[0].length;
      const zoomMode = !!state.minimapZoom;
      const viewSpan = zoomMode ? Math.min(13, gridW) : Math.max(gridW, gridH);
      const cell = Math.max(4, Math.floor((size - 8) / viewSpan));
      const padX = Math.floor((size - cell * viewSpan) / 2);
      const padY = Math.floor((size - cell * viewSpan) / 2);

      let startX = 0;
      let startY = 0;
      if (zoomMode) {
        const half = Math.floor(viewSpan / 2);
        startX = Math.max(0, Math.min(gridW - viewSpan, state.x - half));
        startY = Math.max(0, Math.min(gridH - viewSpan, state.y - half));
      }
      const endX = Math.min(gridW, startX + viewSpan);
      const endY = Math.min(gridH, startY + viewSpan);

      ctx.fillStyle = '#090b11';
      ctx.fillRect(0, 0, size, size);

      const explored = state.explored || {};
      const secrets = state.discoveredSecrets || {};
      const unlocked = state.unlockedDoors || {};
      const completed = state.completedEvents || {};
      const fId = state.floor;
      const questSpots = this.getActiveQuestSpotMap(state, fId);
      const corpse = (state.corpseMarker && state.corpseMarker.floor === fId) ? state.corpseMarker : null;
      const qPulse = 0.65 + 0.35 * Math.sin(performance.now() * 0.006);
      const gap = cell >= 7 ? 1 : 0;

      for (let y = startY; y < endY; y++) {
        for (let x = startX; x < endX; x++) {
          const tKey = `${fId}:${x},${y}`;
          const seen = !!explored[tKey];
          const px = padX + (x - startX) * cell;
          const py = padY + (y - startY) * cell;
          const qSpot = questSpots.get(`${x},${y}`);

          if (!seen) {
            ctx.fillStyle = '#0f121b';
            ctx.fillRect(px, py, cell - gap, cell - gap);
            if (qSpot) {
              const mx = px + (cell - gap) / 2;
              const my = py + (cell - gap) / 2;
              const mr = Math.max(2, cell * 0.28 * qPulse);
              ctx.strokeStyle = qSpot.ambush ? 'rgba(255, 177, 66, 0.78)' : 'rgba(105, 240, 174, 0.78)';
              ctx.lineWidth = 1.3;
              ctx.beginPath();
              ctx.arc(mx, my, mr, 0, Math.PI * 2);
              ctx.stroke();
            }
            if (corpse && corpse.x === x && corpse.y === y) {
              ctx.fillStyle = '#ffe57f';
              ctx.beginPath();
              ctx.arc(px + cell / 2, py + cell / 2, Math.max(2.2, cell * 0.32 * qPulse), 0, Math.PI * 2);
              ctx.fill();
            }
            continue;
          }

          const ch = floor.grid[y][x];
          if (ch === '#') {
            ctx.fillStyle = '#32394f';
          } else if (ch === 'S' && !secrets[tKey]) {
            ctx.fillStyle = '#3b3e52';
          } else if (ch === 'K') {
            ctx.fillStyle = '#1b132a';
          } else {
            ctx.fillStyle = '#171c28';
          }
          ctx.fillRect(px, py, cell - gap, cell - gap);

          const inset = cell >= 9 ? 2 : 1;
          const inner = Math.max(2, cell - gap - inset * 2);
          const ev = floor.events[`${x},${y}`];
          if (ch === 'D' || (ch === 'S' && secrets[tKey])) {
            ctx.fillStyle = ch === 'S' ? '#58d68d' : '#c89648';
            ctx.fillRect(px + inset, py + inset, inner, inner);
          } else if (ch === 'L') {
            ctx.fillStyle = unlocked[tKey] ? '#68c97a' : '#e05656';
            ctx.fillRect(px + inset, py + inset, inner, inner);
          } else if (ch === 'U') {
            ctx.fillStyle = '#ffd56b';
            ctx.fillRect(px + inset, py + inset, inner, inner);
          } else if (ch === 'X') {
            ctx.fillStyle = '#6db7ff';
            ctx.fillRect(px + inset, py + inset, inner, inner);
          } else if (ch === 'F') {
            ctx.fillStyle = '#4be3d6';
            ctx.beginPath();
            ctx.arc(px + cell / 2, py + cell / 2, Math.max(1.8, cell * 0.28), 0, Math.PI * 2);
            ctx.fill();
          } else if (ch === 'R') {
            ctx.fillStyle = '#85c1e9';
            const rIn = Math.max(2, inner - 2);
            ctx.fillRect(px + Math.floor((cell - gap - rIn) / 2), py + Math.floor((cell - gap - rIn) / 2), rIn, rIn);
          } else if (ch === 'C') {
            const opened = ev && completed[ev.id];
            if (!opened) {
              ctx.fillStyle = '#f5b942';
              ctx.fillRect(px + inset, py + inset, inner, inner);
            }
          } else if (ch === 'N') {
            if (!this.isNpcClearedInState(state, floor, ev)) {
              ctx.fillStyle = '#45e3ff';
              ctx.beginPath();
              ctx.arc(px + cell / 2, py + cell / 2, Math.max(2, cell * 0.34), 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (ch === 'P') {
            const isSw = ev?.type === 'wall_switch';
            const solved = isSw ? !!(state.activatedSwitches?.[ev.id] || completed[ev.id]) : !!(ev && completed[ev.id]);
            ctx.fillStyle = solved ? '#58d68d' : (isSw ? '#ffb142' : '#e082ff');
            ctx.fillRect(px + inset, py + inset, inner, inner);
          } else if (ch === 'B') {
            if (ev && !completed[ev.id]) {
              ctx.fillStyle = '#ff4961';
              ctx.beginPath();
              ctx.arc(px + cell / 2, py + cell / 2, Math.max(2, cell * 0.34), 0, Math.PI * 2);
              ctx.fill();
            } else if (ev && completed[ev.id]) {
              ctx.strokeStyle = '#b388ff';
              ctx.lineWidth = 1.3;
              ctx.beginPath();
              ctx.arc(px + cell / 2, py + cell / 2, Math.max(1.8, cell * 0.28), 0, Math.PI * 2);
              ctx.stroke();
            }
          }

          if (ev?.type === 'trap_tile' && !completed[ev.id]) {
            ctx.fillStyle = 'rgba(235, 77, 95, 0.82)';
            ctx.beginPath();
            ctx.arc(px + (cell - gap) / 2, py + (cell - gap) / 2, Math.max(1.6, cell * 0.22), 0, Math.PI * 2);
            ctx.fill();
          } else if (ev?.type === 'hidden_cache' && !completed[ev.id] && (!ev.reqClue || state.discoveredClues?.[ev.reqClue])) {
            ctx.fillStyle = '#ffe066';
            ctx.beginPath();
            ctx.arc(px + (cell - gap) / 2, py + (cell - gap) / 2, Math.max(1.8, cell * 0.25 * qPulse), 0, Math.PI * 2);
            ctx.fill();
          }

          if (qSpot) {
            const mx = px + (cell - gap) / 2;
            const my = py + (cell - gap) / 2;
            const mr = Math.max(2.2, cell * 0.34 * qPulse);
            ctx.fillStyle = qSpot.ambush ? '#ffb142' : '#69f0ae';
            ctx.beginPath();
            ctx.arc(mx, my, mr, 0, Math.PI * 2);
            ctx.fill();
          }

          if (corpse && corpse.x === x && corpse.y === y) {
            const mx = px + (cell - gap) / 2;
            const my = py + (cell - gap) / 2;
            ctx.fillStyle = '#ffe57f';
            ctx.strokeStyle = '#10141f';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(mx, my, Math.max(2.4, cell * 0.36 * qPulse), 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        }
      }

      // Draw Party Arrow
      const cx = padX + (state.x - startX + 0.5) * cell;
      const cy = padY + (state.y - startY + 0.5) * cell;
      const ang = (-Math.PI / 2) + state.dir * (Math.PI / 2);
      const r = Math.max(3.6, cell * 0.44);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ang);
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#10141f';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(r, 0);
      ctx.lineTo(-r * 0.72, -r * 0.62);
      ctx.lineTo(-r * 0.38, 0);
      ctx.lineTo(-r * 0.72, r * 0.62);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  window.DungeonRenderer = DungeonRenderer;
})();
