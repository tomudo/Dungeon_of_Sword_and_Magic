// ============================================================================
// DUNGEON OF SWORD & MAGIC RPG - Core Gameplay, B1F-B6F, Sets, Skills & Combat
// ============================================================================

class GameEngine {
  constructor() {
    this.uidCounter = 1000;
    this.onUpdate = null;
    this.onAutoSave = null;
    this.onBagFull = null;
    this.onNotice = null;
    this.renderer = null;
    this.state = null;
    this.sessionActive = false;

    this.SAVE_KEY_LEGACY = 'dungeon_sword_magic_save_v1';
    this.SAVE_KEY_AUTO = 'dungeon_sword_magic_autosave_v2';
    this.SAVE_KEY_SLOTS = [
      'dungeon_sword_magic_slot_1',
      'dungeon_sword_magic_slot_2',
      'dungeon_sword_magic_slot_3'
    ];
    this.SAVE_KEY_LAST = 'dungeon_sword_magic_last_active_v2';

    this.initNewGame();
    this.migrateLegacySaveIfNeeded();
  }

  startNewAdventure(options = {}) {
    this.initNewGame(options);
    this.sessionActive = true;
    window.AudioSys.playBGM('town');
    if (this.state.ironman) {
      this.log('💀 เปิดโหมดผู้กล้าเหล็กกล้า (IRONMAN MODE): บันทึกทับอัตโนมัติช่องเดียว ห้ามโหลดซ้ำแยกสล็อต และหากปาร์ตี้พ่ายแพ้ยกทีมจะสูญเสียทองคำทั้งหมดพร้อมสิ้นสุดสถานะ Ironman!', 'log-dmg');
    }
    this.autoSave(this.state.ironman ? 'เริ่มการผจญภัยโหมด Ironman' : 'เริ่มการผจญภัยครั้งใหม่');
    this.notify();
  }

  nextUid() {
    this.uidCounter += 1;
    return 'itm_' + this.uidCounter + '_' + Math.floor(Math.random() * 9999);
  }

  rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  notify() {
    if (this.onUpdate) this.onUpdate(this.state);
  }

  log(text, cls = 'log-sys') {
    if (!this.state) return;
    this.state.logs.push({ text, cls });
    if (this.state.logs.length > 90) this.state.logs.shift();
    this.notify();
  }

  createDefaultStats() {
    return {
      monstersKilled: 0,
      bossesKilled: 0,
      itemsCollected: 0,
      itemsSoldCount: 0,
      goldFromSales: 0,
      goldEarnedTotal: 0,
      chestsOpened: 0,
      trapsDisarmed: 0,
      itemsIdentified: 0,
      secretsFound: 0,
      tilesExplored: 0,
      questsCompleted: 0,
      partsBroken: 0,
      itemsForged: 0,
      echoesRecovered: 0,
      secretBossCleared: 0,
      ironmanCleared: 0
    };
  }

  initNewGame(options = {}) {
    this.state = {
      mode: 'town',
      floor: 1,
      maxFloorReached: 1,
      x: 1,
      y: 1,
      dir: 1, // 0=N, 1=E, 2=S, 3=W
      gold: 250,
      ironman: !!(options && options.ironman),
      ironmanFailed: false,
      lightSteps: 0,
      torchMode: 'steady',
      corruption: 0,
      corpseMarker: null,
      minimapZoom: false,
      stepsSinceCombat: 4,
      victoryAchieved: false,
      gameCleared: false,
      secretBossDefeated: false,
      bonusBagSlots: 0,
      lastCouncilAutoReport: null,
      party: [],
      roster: [],
      inventory: [],
      explored: {},
      discoveredSecrets: {},
      unlockedDoors: {},
      openDoors: {},
      activatedSwitches: {},
      discoveredClues: {},
      discoveredCombos: {},
      completedEvents: {},
      bossRematchState: {},
      npcRewarded: {},
      claimedMilestones: {},
      quests: {},
      stats: this.createDefaultStats(),
      achievementsUnlocked: {},
      achievementsClaimed: {},
      seenMonsters: {},
      discoveredItems: {},
      logs: [],
      combat: null,
      chest: null
    };

    // Balanced 6-Hero Starter Party
    const p1 = this.createHero('อัลดริก (Aldric)', 'human', 'G', 'fighter', { str: 5, vit: 4, agi: 2, luk: 1 }, 'm', 'assets/portraits/fighter_m_1.png');
    const p2 = this.createHero('ธอร์การ์ (Thorgar)', 'dwarf', 'G', 'fighter', { str: 5, vit: 4, pie: 2, agi: 1 }, 'm', 'assets/portraits/fighter_m_2.png');
    const p3 = this.createHero('เร็นจิ (Renji)', 'human', 'N', 'samurai', { str: 6, int: 3, vit: 2, agi: 2 }, 'm', 'assets/portraits/samurai_m_1.png');
    const p4 = this.createHero('ไลร่า (Lyra)', 'halfling', 'N', 'thief', { agi: 5, luk: 4, str: 3, vit: 2 }, 'f', 'assets/portraits/thief_f_1.png');
    const p5 = this.createHero('เซราฟิน่า (Seraphina)', 'gnome', 'G', 'priest', { pie: 5, vit: 4, agi: 2, int: 1 }, 'f', 'assets/portraits/priest_f_3.png');
    const p6 = this.createHero('เซเลส (Celes)', 'elf', 'G', 'mage', { int: 6, agi: 3, vit: 3, luk: 1 }, 'f', 'assets/portraits/mage_f_1.png');

    // Starter Equipment
    this.giveHeroStarterGear(p1, ['long_sword', 'chain_mail', 'buckler']);
    this.giveHeroStarterGear(p2, ['short_sword', 'leather_armor', 'buckler']);
    this.giveHeroStarterGear(p3, ['short_sword', 'leather_armor']);
    this.giveHeroStarterGear(p4, ['hunter_bow', 'leather_armor', 'luck_charm']);
    this.giveHeroStarterGear(p5, ['mace_blessed', 'leather_armor', 'buckler']);
    this.giveHeroStarterGear(p6, ['oak_staff', 'cloth_robe', 'spell_tome']);

    this.state.party = [p1, p2, p3, p4, p5, p6];
    this.revealAround(1, 1, 1, 2);

    // Reserve Guild Heroes (starts empty; players recruit or train advanced classes)
    this.state.roster = [];

    // Starter Party Consumables
    ['potion_hp', 'potion_hp', 'potion_hp', 'antidote', 'torch_scroll', 'warp_scroll'].forEach(id => {
      this.addInventoryItem(id, true, { countCollect: false });
    });

    this.log('🏰 ยินดีต้อนรับสู่ ปราการอัลเดนการ์ด! แวะรับเสบียงที่ [🏛️ หอบัญชาการ] และรับคำร้องชาวเมืองที่ [📜 ภารกิจ & ความสำเร็จ] ก่อนก้าวลงสู่เขาวงกต!', 'log-lore');
  }

  giveHeroStarterGear(hero, itemIds) {
    for (const id of itemIds) {
      const tmpl = window.GAME_DATA.items[id];
      if (tmpl && tmpl.slot) {
        hero.equip[tmpl.slot] = { uid: this.nextUid(), id, identified: true };
        this.recordDiscoveredItem(id);
      }
    }
  }

  recordDiscoveredItem(itemId, stObj = this.state) {
    if (!stObj || !itemId || !window.GAME_DATA?.items?.[itemId]) return;
    if (!stObj.discoveredItems || typeof stObj.discoveredItems !== 'object') {
      stObj.discoveredItems = {};
    }
    stObj.discoveredItems[itemId] = true;
  }

  recordMonsterEncounter(monsterId, seenAdd = 0, killedAdd = 0, stObj = this.state) {
    if (!stObj || !monsterId || !window.GAME_DATA?.monsters?.[monsterId]) return;
    if (!stObj.seenMonsters || typeof stObj.seenMonsters !== 'object') {
      stObj.seenMonsters = {};
    }
    const cur = stObj.seenMonsters[monsterId] || { seen: 0, killed: 0 };
    const nextKilled = (cur.killed || 0) + killedAdd;
    const nextSeen = Math.max(nextKilled, (cur.seen || 0) + seenAdd);
    stObj.seenMonsters[monsterId] = { seen: nextSeen, killed: nextKilled };
  }

  isDungeonNpcCleared(floorId, ev, stObj = this.state) {
    if (!stObj || !ev || ev.type !== 'npc' || !ev.npcId) return false;
    if (!stObj.npcRewarded?.[ev.npcId]) return false;
    const floorObj = window.GAME_DATA?.floors?.[floorId];
    if (!floorObj) return false;
    const completed = stObj.completedEvents || {};
    const puzzles = Object.values(floorObj.events || {}).filter(e => e && e.type === 'puzzle' && e.id);
    if (puzzles.length > 0 && !puzzles.every(p => !!completed[p.id])) {
      return false;
    }
    return true;
  }

  findNpcFloorEvent(npcId) {
    const floors = window.GAME_DATA?.floors || {};
    for (const [fKey, fObj] of Object.entries(floors)) {
      const ev = Object.values(fObj.events || {}).find(e => e && e.type === 'npc' && e.npcId === npcId);
      if (ev) return { floorId: Number(fKey), ev };
    }
    return null;
  }

  emitDungeonBanner(title, subtitle = '', tone = 'lore', icon = '✨', persistent = true) {
    if (window.UI && typeof window.UI.showDungeonBanner === 'function') {
      window.UI.showDungeonBanner({ title, subtitle, tone, icon, persistent, duration: persistent ? 0 : 3200 });
    }
  }

  clearDungeonBanner() {
    if (window.UI && typeof window.UI.hideDungeonBanner === 'function') {
      window.UI.hideDungeonBanner();
    }
  }

  getHeroWeaponVfxSpec(hero) {
    const wId = hero?.equip?.weapon?.id || '';
    const map = {
      hunter_bow:          { type: 'arrow',       color: '#f8c291' },
      silver_longbow:      { type: 'arrow',       color: '#a3e4d7' },
      crimson_fang_bow:    { type: 'arrow',       color: '#ff6b81' },
      astral_wind_bow:     { type: 'arrow',       color: '#74c7ff' },
      shadow_kunai:        { type: 'chakram',     color: '#c39bd3' },
      nightfall_wakizashi: { type: 'twin_slash',  color: '#d2b4de' },
      dagger_keen:         { type: 'pierce',      color: '#58d68d' },
      iron_spear:          { type: 'pierce',      color: '#d5dbdb' },
      eclipse_halberd:     { type: 'pierce',      color: '#ec7063' },
      runeforge_axe:       { type: 'heavy_slash', color: '#ff793f' },
      starfall_claymore:   { type: 'heavy_slash', color: '#82ccdd' },
      dreadknight_cleaver:      { type: 'heavy_slash', color: '#ff5252' },
      valdor_master_greatsword: { type: 'heavy_slash', color: '#ff9f43' },
      malakor_abyss_blade:      { type: 'heavy_slash', color: '#e74c3c' },
      eternal_abyss_blade:      { type: 'heavy_slash', color: '#d6a2ff' },
      mace_blessed:        { type: 'blunt',       color: '#f9e79f' },
      oak_staff:           { type: 'blunt',       color: '#85c1e9' },
      holy_mace:           { type: 'blunt',       color: '#fff3b0' },
      archmage_staff:      { type: 'blunt',       color: '#bb8fce' },
      seraph_mace:         { type: 'blunt',       color: '#ffeaa7' },
      abyssal_scepter:     { type: 'blunt',       color: '#d2b4de' },
      morvath_soul_wand:   { type: 'blunt',       color: '#48c9b0' },
      short_sword:         { type: 'slash',       color: '#f5f6fa' },
      long_sword:          { type: 'slash',       color: '#ffeaa7' },
      katana_steel:        { type: 'slash',       color: '#dff9fb' },
      flame_blade:         { type: 'slash',       color: '#ff6b35' },
      excalibur_seal:      { type: 'slash',       color: '#ffd32a' },
      muramasa:            { type: 'slash',       color: '#ff4757' },
      cursed_blade:        { type: 'slash',       color: '#c0392b' }
    };
    if (map[wId]) return map[wId];
    if (wId.includes('bow')) return { type: 'arrow', color: '#f8c291' };
    if (wId.includes('kunai') || wId.includes('chakram')) return { type: 'chakram', color: '#c39bd3' };
    if (wId.includes('wakizashi') || wId.includes('twin')) return { type: 'twin_slash', color: '#d2b4de' };
    if (wId.includes('spear') || wId.includes('halberd') || wId.includes('dagger')) return { type: 'pierce', color: '#d5dbdb' };
    if (wId.includes('axe') || wId.includes('claymore') || wId.includes('cleaver')) return { type: 'heavy_slash', color: '#ff9f43' };
    if (wId.includes('mace') || wId.includes('staff') || wId.includes('scepter') || wId.includes('wand')) return { type: 'blunt', color: '#f9e79f' };
    return { type: 'slash', color: '#ffeaa7' };
  }

  triggerCombatVfx(type, opts = {}) {
    if (window.UI && typeof window.UI.triggerCombatVFX === 'function') {
      window.UI.triggerCombatVFX(type, opts);
    } else if (this.renderer) {
      this.renderer.spawnVFX(type, opts);
    }
  }

  buildPortraitPath(classId, gender = 'm', variant = 1) {
    const g = gender === 'f' ? 'f' : 'm';
    const v = Math.max(1, Math.min(5, parseInt(variant, 10) || 1));
    return `assets/portraits/${classId}_${g}_${v}.png`;
  }

  parsePortraitMeta(portraitPath, fallbackGender = 'm') {
    const m = typeof portraitPath === 'string' && portraitPath.match(/_([mf])_([1-5])\.png$/i);
    if (m) {
      return { gender: m[1].toLowerCase(), variant: parseInt(m[2], 10) };
    }
    return { gender: fallbackGender === 'f' ? 'f' : 'm', variant: 1 };
  }

  createHero(name, raceId, alignId, classId, bonus = {}, gender = 'm', portrait = null) {
    const race = window.GAME_DATA.races[raceId];
    const cls = window.GAME_DATA.classes[classId];
    const normGender = gender === 'f' ? 'f' : 'm';
    const heroPortrait = portrait || this.buildPortraitPath(classId, normGender, 1);
    const stats = {
      str: race.stats.str + (bonus.str || 0),
      int: race.stats.int + (bonus.int || 0),
      pie: race.stats.pie + (bonus.pie || 0),
      vit: race.stats.vit + (bonus.vit || 0),
      agi: race.stats.agi + (bonus.agi || 0),
      luk: race.stats.luk + (bonus.luk || 0)
    };
    const vitMod = Math.max(0, Math.floor((stats.vit - 9) / 2));
    const maxHp = cls.hpDie + 10 + vitMod * 2;
    const hero = {
      id: 'hero_' + this.nextUid(),
      name,
      gender: normGender,
      portrait: heroPortrait,
      race: raceId,
      align: alignId,
      classId,
      subClassId: null,
      level: 1,
      exp: 0,
      hp: maxHp,
      maxHp,
      baseMaxHp: maxHp,
      baseStats: stats,
      skillPoints: 1,
      subSkills: {},
      status: 'OK', // OK, POISON, SLEEP, PARA, SILENCE, DEAD, ASHES
      equip: { weapon: null, armor: null, shield: null, relic: null },
      spells: [],
      mp: { mage: [0, 0, 0, 0], priest: [0, 0, 0, 0] },
      maxMp: { mage: [0, 0, 0, 0], priest: [0, 0, 0, 0] },
      skillCd: 0,
      subSkillCd: 0,
      combatAcMod: 0,
      parrying: false,
      identifyCharges: 0
    };
    this.learnSpellsForHero(hero, true);
    this.ensureHeroIdentifyCharges(hero, true);
    this.syncHeroMaxHp(hero, true);
    return hero;
  }

  expForNextLevel(level) {
    // Balanced curve across B1F-B6F (Lv.1 -> Lv.15+ with Dual Class at Lv.8)
    return Math.floor(95 * level * level + 25 * level);
  }

  learnSpellsForHero(hero, refill = false) {
    const cls = window.GAME_DATA.classes[hero.classId];
    const subCls = hero.subClassId ? window.GAME_DATA.classes[hero.subClassId] : null;
    const lv = hero.level;

    const calcSlots = (effLv, statVal) => {
      if (effLv <= 0) return [0, 0, 0, 0];
      const bonus = Math.max(0, Math.floor((statVal - 11) / 3));
      return [
        Math.min(9, 2 + Math.floor(effLv * 0.8) + bonus),
        effLv >= 3 ? Math.min(9, 1 + Math.floor((effLv - 2) * 0.75) + Math.floor(bonus / 2)) : 0,
        effLv >= 5 ? Math.min(9, 1 + Math.floor((effLv - 4) * 0.7)) : 0,
        effLv >= 7 ? Math.min(9, 1 + Math.floor((effLv - 6) * 0.65)) : 0
      ];
    };

    const resolveSchoolLevels = (school, effClassLv) => {
      let mLv = 0;
      let pLv = 0;
      if (school === 'mage') mLv = effClassLv;
      else if (school === 'priest') pLv = effClassLv;
      else if (school === 'both') { mLv = Math.max(1, effClassLv - 1); pLv = Math.max(1, effClassLv - 1); }
      else if (school === 'mage_hybrid') mLv = effClassLv >= 2 ? effClassLv - 1 : 0;
      else if (school === 'priest_hybrid') pLv = effClassLv >= 2 ? effClassLv - 1 : 0;
      return { mLv, pLv };
    };

    const mainSch = resolveSchoolLevels(cls?.spellSchool, lv);
    let mageLv = mainSch.mLv;
    let priestLv = mainSch.pLv;
    if (subCls && subCls.spellSchool) {
      const subEffLv = Math.max(1, lv - 2);
      const subSch = resolveSchoolLevels(subCls.spellSchool, subEffLv);
      mageLv = Math.max(mageLv, subSch.mLv);
      priestLv = Math.max(priestLv, subSch.pLv);
    }

    const mSlots = calcSlots(mageLv, hero.baseStats.int);
    const pSlots = calcSlots(priestLv, hero.baseStats.pie);

    for (let t = 0; t < 4; t++) {
      hero.maxMp.mage[t] = Math.max(hero.maxMp.mage[t], mSlots[t]);
      hero.maxMp.priest[t] = Math.max(hero.maxMp.priest[t], pSlots[t]);
      if (refill) {
        hero.mp.mage[t] = hero.maxMp.mage[t];
        hero.mp.priest[t] = hero.maxMp.priest[t];
      }
    }

    const newlyLearned = [];
    for (const sp of Object.values(window.GAME_DATA.spells)) {
      if (hero.spells.includes(sp.id)) continue;
      if (sp.school === 'mage' && hero.maxMp.mage[sp.tier - 1] > 0) {
        hero.spells.push(sp.id);
        newlyLearned.push(sp.name);
      } else if (sp.school === 'priest' && hero.maxMp.priest[sp.tier - 1] > 0) {
        hero.spells.push(sp.id);
        newlyLearned.push(sp.name);
      }
    }
    return newlyLearned;
  }

  getHeroSubSkillRank(hero, skillId) {
    if (!hero || !hero.subSkills || typeof hero.subSkills !== 'object') return 0;
    const maxR = window.GAME_DATA?.subSkills?.[skillId]?.maxRank || 3;
    return Math.max(0, Math.min(maxR, Math.floor(hero.subSkills[skillId] || 0)));
  }

  getHeroActiveSets(hero) {
    if (!hero || !hero.equip) return [];
    const setsDb = window.GAME_DATA?.equipmentSets || {};
    const counts = {};
    const seenItemIds = new Set();
    for (const slot of ['weapon', 'armor', 'shield', 'relic']) {
      const eq = hero.equip[slot];
      if (!eq || eq.identified === false || seenItemIds.has(eq.id)) continue;
      const tmpl = window.GAME_DATA?.items?.[eq.id];
      if (tmpl && tmpl.setId && setsDb[tmpl.setId]) {
        seenItemIds.add(eq.id);
        counts[tmpl.setId] = (counts[tmpl.setId] || 0) + 1;
      }
    }
    const result = [];
    for (const [setId, count] of Object.entries(counts)) {
      const setDef = setsDb[setId];
      if (!setDef) continue;
      const tiers = [];
      if (count >= 2 && setDef.bonuses?.[2]) tiers.push({ req: 2, ...setDef.bonuses[2] });
      if (count >= 3 && setDef.bonuses?.[3]) tiers.push({ req: 3, ...setDef.bonuses[3] });
      result.push({ setId, name: setDef.name, count, tiers });
    }
    return result;
  }

  syncHeroMaxHp(hero, healDelta = false) {
    if (!hero) return 1;
    if (typeof hero.baseMaxHp !== 'number' || Number.isNaN(hero.baseMaxHp) || hero.baseMaxHp < 1) {
      hero.baseMaxHp = Math.max(10, hero.maxHp || 18);
    }
    let bonusHp = 0;
    const activeSets = this.getHeroActiveSets(hero);
    for (const st of activeSets) {
      for (const tierBonus of st.tiers) {
        if (tierBonus.maxHp) bonusHp += tierBonus.maxHp;
      }
    }
    const ironRank = this.getHeroSubSkillRank(hero, 'iron_constitution');
    if (ironRank > 0) bonusHp += ironRank * 10;
    const shieldRank = this.getHeroSubSkillRank(hero, 'shield_bastion');
    if (shieldRank > 0 && hero.equip?.shield) bonusHp += shieldRank * 8;

    const prevMax = hero.maxHp || hero.baseMaxHp;
    const nextMax = Math.max(1, hero.baseMaxHp + bonusHp);
    hero.maxHp = nextMax;
    if (hero.hp > 0) {
      if (healDelta && nextMax > prevMax) {
        hero.hp = Math.min(nextMax, hero.hp + (nextMax - prevMax));
      } else if (hero.hp > nextMax) {
        hero.hp = nextMax;
      }
    }
    return nextMax;
  }

  isTwoHandedWeapon(tmpl) {
    return !!(tmpl && (tmpl.twoHanded || tmpl.isBow));
  }

  getHeroWeaponCategory(hero) {
    const wId = hero?.equip?.weapon?.id;
    if (!wId) return 'unarmed';
    const tmpl = window.GAME_DATA?.items?.[wId];
    return tmpl?.weaponCat || 'sword';
  }

  checkHeroSkillWeapon(hero, classIdOverride = null) {
    const targetClassId = classIdOverride || hero?.classId;
    const cls = window.GAME_DATA?.classes?.[targetClassId];
    const sk = cls?.skill;
    const wCat = this.getHeroWeaponCategory(hero);
    if (!sk || !Array.isArray(sk.allowedWeapons) || sk.allowedWeapons.length === 0) {
      return { ok: true, weaponCat: wCat, reqLabel: '', skill: sk, cls };
    }
    const ok = sk.allowedWeapons.includes(wCat);
    return {
      ok,
      weaponCat: wCat,
      reqLabel: sk.weaponReqLabel || sk.allowedWeapons.join(' / '),
      skill: sk,
      cls
    };
  }

  getWeaponSlayerMultiplier(hero, monsterTmpl) {
    const wId = hero?.equip?.weapon?.id;
    if (!wId || !monsterTmpl) return 1.0;
    const wTmpl = window.GAME_DATA?.items?.[wId];
    if (!wTmpl) return 1.0;
    let mult = 1.0;
    const race = monsterTmpl.raceTag || '';
    if ((race === 'undead' || monsterTmpl.undead) && wTmpl.vsUndead) mult = Math.max(mult, wTmpl.vsUndead);
    if (race === 'beast' && wTmpl.vsBeast) mult = Math.max(mult, wTmpl.vsBeast);
    if (race === 'construct' && wTmpl.vsConstruct) mult = Math.max(mult, wTmpl.vsConstruct);
    if (race === 'demon' && wTmpl.vsDemon) mult = Math.max(mult, wTmpl.vsDemon);
    if (race === 'dragon' && wTmpl.vsDragon) mult = Math.max(mult, wTmpl.vsDragon);
    return mult;
  }

  canHeroEquipItem(hero, tmpl) {
    if (!hero || !tmpl) return false;
    if (!Array.isArray(tmpl.classes) || tmpl.classes.length === 0) return true;
    if (tmpl.classes.includes(hero.classId)) return true;
    if (hero.subClassId && tmpl.classes.includes(hero.subClassId)) return true;
    return false;
  }

  tryApplyStatusToHero(hero, statusId, baseChance = 1.0) {
    if (!this.isAlive(hero)) return false;
    const eff = this.getEffStats(hero);
    const resistMult = Math.max(0.15, 1 - (eff.statusResistPct || 0) / 100);
    if (Math.random() < baseChance * resistMult) {
      hero.status = statusId;
      return true;
    }
    return false;
  }

  getEffStats(hero) {
    this.syncHeroMaxHp(hero, false);
    const s = { ...hero.baseStats };
    let acBonus = 0;
    let equipAtk = 0;
    let equipHit = 0;
    let equipCrit = 0;
    let partBreakBonus = 0;
    let spellPowerPct = 0;
    let statusResistPct = 0;
    let range = 'short';
    let regen = 0;

    for (const slot of ['weapon', 'armor', 'shield', 'relic']) {
      const eq = hero.equip[slot];
      if (!eq) continue;
      const tmpl = window.GAME_DATA.items[eq.id];
      if (!tmpl) continue;
      if (tmpl.strBonus) s.str += tmpl.strBonus;
      if (tmpl.intBonus) s.int += tmpl.intBonus;
      if (tmpl.pieBonus) s.pie += tmpl.pieBonus;
      if (tmpl.vitBonus) s.vit += tmpl.vitBonus;
      if (tmpl.agiBonus) s.agi += tmpl.agiBonus;
      if (tmpl.lukBonus) s.luk += tmpl.lukBonus;
      if (tmpl.ac) acBonus += tmpl.ac;
      if (tmpl.atk) equipAtk += tmpl.atk;
      if (tmpl.hit) equipHit += tmpl.hit;
      if (tmpl.crit) equipCrit += tmpl.crit;
      if (tmpl.partBreakBonus) partBreakBonus += tmpl.partBreakBonus;
      if (tmpl.spellPowerPct) spellPowerPct += tmpl.spellPowerPct;
      if (tmpl.range === 'long') range = 'long';
      if (tmpl.regen) regen += tmpl.regen;
    }

    // Equipment Set Bonuses (2-piece & 3-piece)
    const activeSets = this.getHeroActiveSets(hero);
    for (const st of activeSets) {
      for (const b of st.tiers) {
        if (b.strBonus) s.str += b.strBonus;
        if (b.intBonus) s.int += b.intBonus;
        if (b.pieBonus) s.pie += b.pieBonus;
        if (b.vitBonus) s.vit += b.vitBonus;
        if (b.agiBonus) s.agi += b.agiBonus;
        if (b.lukBonus) s.luk += b.lukBonus;
        if (b.ac) acBonus += b.ac;
        if (b.atk) equipAtk += b.atk;
        if (b.hit) equipHit += b.hit;
        if (b.crit) equipCrit += b.crit;
        if (b.partBreakBonus) partBreakBonus += b.partBreakBonus;
        if (b.spellPowerPct) spellPowerPct += b.spellPowerPct;
        if (b.regen) regen += b.regen;
      }
    }

    // Sub-Skills Passive Masteries
    const bladeR = this.getHeroSubSkillRank(hero, 'blade_mastery');
    if (bladeR > 0) {
      equipAtk += bladeR * 2;
      equipHit += bladeR * 2;
    }
    const twoHandR = this.getHeroSubSkillRank(hero, 'two_hand_focus');
    const wepTmpl = hero.equip?.weapon ? window.GAME_DATA.items[hero.equip.weapon.id] : null;
    if (twoHandR > 0 && this.isTwoHandedWeapon(wepTmpl)) {
      equipAtk += twoHandR * 3;
      equipCrit += twoHandR * 3;
    }
    const shieldR = this.getHeroSubSkillRank(hero, 'shield_bastion');
    if (shieldR > 0 && hero.equip?.shield) {
      acBonus += shieldR;
    }
    const arcaneR = this.getHeroSubSkillRank(hero, 'arcane_channel');
    if (arcaneR > 0) spellPowerPct += arcaneR * 6;
    const ironR = this.getHeroSubSkillRank(hero, 'iron_constitution');
    if (ironR > 0) statusResistPct += ironR * 6;
    const breakerR = this.getHeroSubSkillRank(hero, 'part_breaker');
    if (breakerR > 0) partBreakBonus += breakerR * 12;

    // Ninja natural unarmored AC mastery (Main or Dual Class)
    if ((hero.classId === 'ninja' || hero.subClassId === 'ninja') && !hero.equip.armor) {
      const ninLv = hero.classId === 'ninja' ? hero.level : Math.max(1, hero.level - 2);
      acBonus += 2 + Math.floor(ninLv * 0.8);
    }

    const torch = this.getTorchProfile();
    const corr = this.getCorruptionEffects();
    const inExpedition = this.state && this.state.mode !== 'town';

    const baseAtk = Math.max(2, Math.floor(s.str * 0.65)) + equipAtk;
    const atk = inExpedition ? Math.max(2, Math.round(baseAtk * corr.atkMult)) : baseAtk;
    const hit = Math.floor(s.agi * 0.35) + Math.floor(hero.level * 0.7) + equipHit + (inExpedition ? torch.hitBonus : 0);
    const crit = Math.max(3, Math.floor(s.luk * 0.5)) + equipCrit + (inExpedition ? (torch.critBonus + corr.critBonus) : 0);
    const agiAc = Math.max(0, Math.floor((s.agi - 10) / 3));
    const partyBuff = this.state?.combat?.partyAcBuff || 0;
    const corrAcPen = inExpedition ? corr.acPenalty : 0;
    const ac = Math.max(-14, 10 - acBonus - agiAc + (hero.combatAcMod || 0) - partyBuff + corrAcPen);
    const martialClasses = ['fighter', 'samurai', 'lord', 'ninja'];
    let swings = 1;
    if (martialClasses.includes(hero.classId)) {
      swings = 1 + Math.floor(hero.level / 5);
    } else if (hero.subClassId && martialClasses.includes(hero.subClassId)) {
      swings = 1 + Math.floor(hero.level / 6);
    }

    return {
      ...s,
      ac,
      atk,
      hit,
      crit,
      range,
      regen,
      swings,
      partBreakBonus,
      spellPowerPct,
      statusResistPct,
      activeSets
    };
  }

  isAlive(hero) {
    return hero && hero.hp > 0 && hero.status !== 'DEAD' && hero.status !== 'ASHES';
  }

  canAct(hero) {
    return this.isAlive(hero) && hero.status !== 'SLEEP' && hero.status !== 'PARA';
  }

  getHeroEffectiveBishopLevel(hero) {
    if (!hero) return 0;
    const mainCan = !!window.GAME_DATA.classes[hero.classId]?.canIdentify;
    const subCan = !!(hero.subClassId && window.GAME_DATA.classes[hero.subClassId]?.canIdentify);
    if (!mainCan && !subCan) return 0;
    if (mainCan) return Math.max(1, hero.level || 1);
    return Math.max(1, Math.floor((hero.level || 1) * 0.75));
  }

  getBishopMaxIdentifies(hero) {
    const effLv = this.getHeroEffectiveBishopLevel(hero);
    if (effLv <= 0) return 0;
    const appR = this.getHeroSubSkillRank(hero, 'appraisal_eye');
    return Math.min(6, 2 + Math.floor((effLv - 1) / 3) + (appR >= 3 ? 1 : 0));
  }

  ensureHeroIdentifyCharges(hero, refill = false) {
    if (!hero) return 0;
    const maxC = this.getBishopMaxIdentifies(hero);
    if (maxC <= 0) {
      hero.identifyCharges = 0;
      return 0;
    }
    if (refill || typeof hero.identifyCharges !== 'number' || Number.isNaN(hero.identifyCharges)) {
      hero.identifyCharges = maxC;
    } else {
      hero.identifyCharges = Math.max(0, Math.min(maxC, Math.floor(hero.identifyCharges)));
    }
    return hero.identifyCharges;
  }

  getPartyIdentifyStatus() {
    const party = Array.isArray(this.state?.party) ? this.state.party : [];
    const roster = Array.isArray(this.state?.roster) ? this.state.roster : [];
    const partyBishops = party.filter(h => h && this.getHeroEffectiveBishopLevel(h) > 0);
    partyBishops.forEach(h => this.ensureHeroIdentifyCharges(h, false));
    const actableBishops = partyBishops.filter(h => this.canAct(h) && h.status !== 'SILENCE');
    const availableBishops = actableBishops.filter(h => (h.identifyCharges || 0) > 0);
    availableBishops.sort((a, b) => this.getHeroEffectiveBishopLevel(b) - this.getHeroEffectiveBishopLevel(a));
    const availableBishop = availableBishops[0] || null;
    const maxBishopLv = actableBishops.reduce((mx, h) => Math.max(mx, this.getHeroEffectiveBishopLevel(h)), 0);
    const totalRemaining = actableBishops.reduce((sum, h) => sum + (h.identifyCharges || 0), 0);
    const totalMax = actableBishops.reduce((sum, h) => sum + this.getBishopMaxIdentifies(h), 0);
    const rosterHasBishop = roster.some(h => h && this.getHeroEffectiveBishopLevel(h) > 0);
    return {
      partyBishops,
      actableBishops,
      availableBishops,
      availableBishop,
      maxBishopLv,
      totalRemaining,
      totalMax,
      rosterHasBishop
    };
  }

  getIdentifyInfoForEntry(entryOrItemId) {
    const itemId = typeof entryOrItemId === 'string' ? entryOrItemId : entryOrItemId?.id;
    const tmpl = window.GAME_DATA?.items?.[itemId];
    const tierNum = Math.max(1, Math.min(5, tmpl?.identifyTier || 1));
    const tierDef = window.GAME_DATA?.identifyTiers?.[tierNum] || {
      tier: tierNum,
      label: `ระดับ ${tierNum}`,
      shopCost: 60 * tierNum,
      bishopBaseChance: Math.max(35, 95 - (tierNum - 1) * 14),
      minBishopLv: Math.max(1, (tierNum - 1) * 2)
    };
    const party = Array.isArray(this.state?.party) ? this.state.party : [];
    const bestDiscountRank = party.reduce((mx, h) => this.isAlive(h) ? Math.max(mx, this.getHeroSubSkillRank(h, 'appraisal_eye')) : mx, 0);
    const discountPct = bestDiscountRank * 8;
    const shopCost = Math.max(10, Math.round(tierDef.shopCost * (1 - discountPct / 100)));

    const idStatus = this.getPartyIdentifyStatus();
    const eligibleBishops = (idStatus.availableBishops || []).filter(h => this.getHeroEffectiveBishopLevel(h) >= tierDef.minBishopLv);
    let bestBishop = null;
    let bishopChance = 0;
    for (const b of eligibleBishops) {
      const effLv = this.getHeroEffectiveBishopLevel(b);
      const eff = this.getEffStats(b);
      const appR = this.getHeroSubSkillRank(b, 'appraisal_eye');
      const ch = Math.min(
        98,
        Math.round(
          tierDef.bishopBaseChance +
          Math.max(0, effLv - tierDef.minBishopLv) * 5 +
          Math.max(0, eff.int - 13) * 1.5 +
          Math.max(0, eff.pie - 13) * 1.5 +
          appR * 10
        )
      );
      if (ch > bishopChance) {
        bishopChance = ch;
        bestBishop = b;
      }
    }

    return {
      tier: tierNum,
      label: tierDef.label,
      baseShopCost: tierDef.shopCost,
      shopCost,
      discountPct,
      minBishopLv: tierDef.minBishopLv,
      bestBishop,
      bishopChance,
      hasChargedBishop: !!idStatus.availableBishop,
      maxActableBishopLv: idStatus.maxBishopLv
    };
  }

  getMaxBagSlots(stObj = this.state) {
    const baseSlots = 40;
    if (!stObj) return baseSlots;
    let questBonus = 0;
    const sideQuests = window.GAME_DATA?.sideQuests || [];
    for (const q of sideQuests) {
      if (q.reward?.bagSlots && stObj.quests?.[q.id]?.status === 'completed') {
        questBonus += q.reward.bagSlots;
      }
    }
    stObj.bonusBagSlots = questBonus;
    return baseSlots + questBonus;
  }

  getBagCount() {
    if (!this.state || !Array.isArray(this.state.inventory)) return 0;
    return this.state.inventory.filter(e => {
      const t = window.GAME_DATA.items[e.id]?.type;
      return t !== 'key' && t !== 'quest';
    }).length;
  }

  countNormalRewardSlots(itemList = []) {
    if (!Array.isArray(itemList)) return 0;
    return itemList.filter(it => {
      const id = typeof it === 'string' ? it : (it?.itemId || it?.id);
      const t = window.GAME_DATA.items[id]?.type;
      return t && t !== 'key' && t !== 'quest';
    }).length;
  }

  getItemSellPrice(entryOrId) {
    const id = typeof entryOrId === 'string' ? entryOrId : (entryOrId?.id || entryOrId?.itemId);
    const tmpl = window.GAME_DATA.items[id];
    if (!tmpl || tmpl.type === 'key' || tmpl.type === 'quest') return 0;
    return Math.max(5, Math.floor((tmpl.price || 40) * 0.5));
  }

  dropInventoryItem(uid) {
    if (!this.state || !Array.isArray(this.state.inventory)) return false;
    const idx = this.state.inventory.findIndex(x => x.uid === uid);
    if (idx === -1) return false;
    const entry = this.state.inventory[idx];
    const tmpl = window.GAME_DATA.items[entry.id];
    if (!tmpl || tmpl.type === 'key' || tmpl.type === 'quest') return false;
    const name = this.getItemDisplayName(entry);
    this.state.inventory.splice(idx, 1);
    window.AudioSys.sfx('click');
    this.log(`🗑️ ทิ้ง [${name}] ออกจากกระเป๋าสัมภาระ`, 'log-sys');
    this.saveGame(true);
    this.notify();
    return true;
  }

  triggerBagFullForReward(opts = {}) {
    if (typeof this.onBagFull !== 'function') return false;
    const normalizedItems = (opts.rewardItems || []).map(it => (
      typeof it === 'string'
        ? { itemId: it, identified: true, countCollect: true }
        : { itemId: it.itemId || it.id, identified: it.identified !== false, countCollect: it.countCollect !== false }
    )).filter(it => !!it.itemId);
    const neededSlots = Math.max(1, opts.neededSlots || this.countNormalRewardSlots(normalizedItems) || 1);
    const actionMode = (this.state?.mode === 'town') ? 'sell' : 'drop';
    this.onBagFull({
      actionMode,
      sourceLabel: opts.sourceLabel || 'รางวัลไอเทม',
      rewardItems: normalizedItems,
      neededSlots,
      isOverflow: !!opts.isOverflow,
      onReady: opts.onReady || null
    });
    return true;
  }

  deliverPendingOverflowItems(items = [], sourceLabel = 'รางวัลไอเทม') {
    const list = (items || []).filter(it => it && (it.itemId || it.id));
    if (list.length === 0) return { ok: true };
    const needed = this.countNormalRewardSlots(list);
    const maxSlots = this.getMaxBagSlots();
    if (this.getBagCount() + needed > maxSlots) {
      this.log(`⚠️ กระเป๋าสัมภาระยังเต็มอยู่ (${this.getBagCount()}/${maxSlots})!`, 'log-dmg');
      return { ok: false, bagFull: true };
    }
    const names = [];
    for (const it of list) {
      const itemId = it.itemId || it.id;
      const added = this.addInventoryItem(itemId, it.identified !== false, { countCollect: it.countCollect !== false });
      if (added) names.push(this.getItemDisplayName(added));
    }
    window.AudioSys.sfx('coin');
    if (names.length > 0) {
      this.log(`🎁 รับ${sourceLabel}เข้ากระเป๋าเรียบร้อยแล้ว: [${names.join(', ')}]!`, 'log-loot');
    }
    this.checkAchievements();
    this.saveGame(true);
    this.notify();
    return { ok: true };
  }

  addInventoryItem(itemId, identified = true, opts = {}) {
    const tmpl = window.GAME_DATA.items[itemId];
    const isSpecial = tmpl && (tmpl.type === 'key' || tmpl.type === 'quest');
    const maxSlots = this.getMaxBagSlots();
    if (!isSpecial && this.getBagCount() >= maxSlots) {
      this.log(`⚠️ กระเป๋าสัมภาระเต็ม (${maxSlots}/${maxSlots})! ไม่สามารถเก็บไอเทมเพิ่มได้`, 'log-dmg');
      return null;
    }
    const entry = { uid: this.nextUid(), id: itemId, identified: isSpecial ? true : identified };
    this.state.inventory.push(entry);
    if (entry.identified) this.recordDiscoveredItem(itemId);
    if (opts.countCollect !== false && tmpl && tmpl.type !== 'quest') {
      if (!this.state.stats) this.state.stats = this.createDefaultStats();
      this.state.stats.itemsCollected = (this.state.stats.itemsCollected || 0) + 1;
      this.checkAchievements(true);
    }
    return entry;
  }

  countQuestItem(itemId) {
    if (!this.state || !Array.isArray(this.state.inventory)) return 0;
    return this.state.inventory.filter(i => i.id === itemId).length;
  }

  removeQuestItems(itemId, count = 1) {
    let left = count;
    for (let i = this.state.inventory.length - 1; i >= 0 && left > 0; i--) {
      if (this.state.inventory[i].id === itemId) {
        this.state.inventory.splice(i, 1);
        left--;
      }
    }
  }

  hasKeyItem(keyId) {
    return this.state.inventory.some(i => i.id === keyId);
  }

  getInventoryItemCategory(entry) {
    if (!entry) return 'other';
    if (entry.identified === false) return 'unid';
    const tmpl = window.GAME_DATA.items[entry.id];
    if (!tmpl) return 'other';
    if (tmpl.isMonsterPart) return 'part';
    if (tmpl.type === 'consumable') return 'consumable';
    if (tmpl.type === 'weapon') return 'weapon';
    if (tmpl.type === 'shield') return 'shield';
    if (tmpl.type === 'armor') return 'armor';
    if (tmpl.type === 'relic') return 'relic';
    if (tmpl.type === 'quest') return 'quest';
    if (tmpl.type === 'key') return 'key';
    return 'other';
  }

  sortInventory(mode = 'type') {
    if (!this.state || !Array.isArray(this.state.inventory) || this.state.inventory.length <= 1) return false;
    const catRank = {
      consumable: 1,
      weapon: 2,
      shield: 3,
      armor: 4,
      relic: 5,
      unid: 6,
      part: 7,
      quest: 8,
      key: 9,
      other: 10,
    };
    this.state.inventory.sort((a, b) => {
      const catA = this.getInventoryItemCategory(a);
      const catB = this.getInventoryItemCategory(b);
      const rankA = catRank[catA] || 99;
      const rankB = catRank[catB] || 99;
      const tmplA = window.GAME_DATA.items[a.id] || {};
      const tmplB = window.GAME_DATA.items[b.id] || {};
      const priceA = a.identified === false ? -1 : (tmplA.price || 0);
      const priceB = b.identified === false ? -1 : (tmplB.price || 0);
      const nameA = this.getItemDisplayName(a);
      const nameB = this.getItemDisplayName(b);

      if (mode === 'value') {
        if (priceB !== priceA) return priceB - priceA;
        if (rankA !== rankB) return rankA - rankB;
        return nameA.localeCompare(nameB, 'th');
      }
      if (mode === 'name') {
        const cmp = nameA.localeCompare(nameB, 'th');
        if (cmp !== 0) return cmp;
        return rankA - rankB;
      }
      // Default: 'type'
      if (rankA !== rankB) return rankA - rankB;
      if (priceB !== priceA) return priceB - priceA;
      return nameA.localeCompare(nameB, 'th');
    });
    this.saveGame(true);
    this.notify();
    return true;
  }

  getInventoryItemCategory(entry) {
    if (!entry) return 'other';
    if (entry.identified === false) return 'unid';
    const tmpl = window.GAME_DATA.items[entry.id];
    if (!tmpl) return 'other';
    if (tmpl.isMonsterPart) return 'part';
    if (tmpl.type === 'consumable') return 'consumable';
    if (tmpl.type === 'weapon') return 'weapon';
    if (tmpl.type === 'shield') return 'shield';
    if (tmpl.type === 'armor') return 'armor';
    if (tmpl.type === 'relic') return 'relic';
    if (tmpl.type === 'quest') return 'quest';
    if (tmpl.type === 'key') return 'key';
    return 'other';
  }

  sortInventory(mode = 'type') {
    if (!this.state || !Array.isArray(this.state.inventory) || this.state.inventory.length <= 1) return false;
    const catRank = {
      consumable: 1,
      weapon: 2,
      shield: 3,
      armor: 4,
      relic: 5,
      unid: 6,
      part: 7,
      quest: 8,
      key: 9,
      other: 10,
    };
    this.state.inventory.sort((a, b) => {
      const catA = this.getInventoryItemCategory(a);
      const catB = this.getInventoryItemCategory(b);
      const rankA = catRank[catA] || 99;
      const rankB = catRank[catB] || 99;
      const tmplA = window.GAME_DATA.items[a.id] || {};
      const tmplB = window.GAME_DATA.items[b.id] || {};
      const priceA = a.identified === false ? -1 : (tmplA.price || 0);
      const priceB = b.identified === false ? -1 : (tmplB.price || 0);
      const nameA = this.getItemDisplayName(a);
      const nameB = this.getItemDisplayName(b);

      if (mode === 'value') {
        if (priceB !== priceA) return priceB - priceA;
        if (rankA !== rankB) return rankA - rankB;
        return nameA.localeCompare(nameB, 'th');
      }
      if (mode === 'name') {
        const cmp = nameA.localeCompare(nameB, 'th');
        if (cmp !== 0) return cmp;
        return rankA - rankB;
      }
      // Default: 'type'
      if (rankA !== rankB) return rankA - rankB;
      if (priceB !== priceA) return priceB - priceA;
      return nameA.localeCompare(nameB, 'th');
    });
    this.saveGame(true);
    this.notify();
    return true;
  }

  getItemDisplayName(entry) {
    const tmpl = window.GAME_DATA.items[entry.id];
    if (!tmpl) return entry.id;
    if (!entry.identified && tmpl.unidName) return tmpl.unidName;
    return tmpl.name + (tmpl.cursed && entry.identified ? ' [ต้องสาป]' : '');
  }

  getAvailableShopStock() {
    const list = [...(window.GAME_DATA.shopStock || [])];
    const unlocks = window.GAME_DATA.shopUnlocksByFloor || {};
    const maxF = this.state?.maxFloorReached || 1;
    for (let f = 2; f <= maxF; f++) {
      for (const itemId of (unlocks[f] || [])) {
        if (!list.includes(itemId)) list.push(itemId);
      }
    }
    return list;
  }

  getUnclaimedCouncilCount() {
    const chapters = window.GAME_DATA.storyChapters || {};
    const maxF = this.state?.maxFloorReached || 1;
    const claimed = this.state?.claimedMilestones || {};
    let cnt = 0;
    for (let f = 1; f <= maxF; f++) {
      if (chapters[f] && !claimed[f]) cnt += 1;
    }
    return cnt;
  }

  claimCouncilMilestone(chapterId) {
    const ch = window.GAME_DATA.storyChapters?.[chapterId];
    if (!ch) return false;
    if (chapterId > this.state.maxFloorReached) return false;
    if (this.state.claimedMilestones[chapterId]) return false;

    const maxSlots = this.getMaxBagSlots();
    const needed = ch.supplyItem ? this.countNormalRewardSlots([ch.supplyItem]) : 0;
    if (needed > 0 && this.getBagCount() + needed > maxSlots) {
      this.log(`⚠️ กระเป๋าสัมภาระเต็ม (${this.getBagCount()}/${maxSlots})! กรุณาขายไอเทมเพื่อเปิดช่องว่างก่อนรับเสบียงสนับสนุน`, 'log-dmg');
      this.triggerBagFullForReward({
        sourceLabel: `เสบียงหอบัญชาการ: ${ch.supplyLabel}`,
        rewardItems: [{ itemId: ch.supplyItem, identified: true, countCollect: false }],
        neededSlots: needed,
        onReady: () => this.claimCouncilMilestone(chapterId)
      });
      return false;
    }

    this.state.gold += (ch.supplyGold || 0);
    this.recordGoldEarned(ch.supplyGold || 0, false);
    if (ch.supplyItem) this.addInventoryItem(ch.supplyItem, true, { countCollect: false });
    this.state.claimedMilestones[chapterId] = true;

    window.AudioSys.sfx('coin');
    this.log(`🏛️ รับมอบ [${ch.supplyLabel}] จากผู้บัญชาการกาเร็ธเรียบร้อยแล้ว!`, 'log-loot');
    this.checkAchievements();
    this.saveGame(true);
    this.notify();
    return true;
  }

  autoReportCouncilMilestones() {
    const chapters = window.GAME_DATA?.storyChapters || {};
    const maxF = this.state?.maxFloorReached || 1;
    if (!this.state.claimedMilestones) this.state.claimedMilestones = {};
    const claimedNow = [];
    let totalGold = 0;
    const itemNames = [];
    const maxSlots = this.getMaxBagSlots();

    for (let f = 1; f <= maxF; f++) {
      const ch = chapters[f];
      if (!ch || this.state.claimedMilestones[f]) continue;
      if (ch.supplyItem && this.getBagCount() >= maxSlots) {
        this.log(`🏛️ ผู้บัญชาการกาเร็ธเตรียม [${ch.supplyLabel}] ไว้ให้แล้ว — จัดช่องว่างกระเป๋าแล้วแวะรับที่หอบัญชาการ!`, 'log-lore');
        continue;
      }
      const g = ch.supplyGold || 0;
      this.state.gold += g;
      this.recordGoldEarned(g, false);
      totalGold += g;
      if (ch.supplyItem) {
        this.addInventoryItem(ch.supplyItem, true, { countCollect: false });
        itemNames.push(window.GAME_DATA.items[ch.supplyItem]?.name || ch.supplyItem);
      }
      this.state.claimedMilestones[f] = true;
      claimedNow.push({ floor: f, chapter: ch.chapter, supplyLabel: ch.supplyLabel, brief: ch.commanderBrief });
    }

    if (claimedNow.length > 0) {
      this.state.lastCouncilAutoReport = {
        at: Date.now(),
        chapters: claimedNow,
        totalGold,
        itemNames
      };
      window.AudioSys.sfx('coin');
      const titles = claimedNow.map(c => c.supplyLabel).join(' + ');
      this.log(`🏛️ รายงานภารกิจต่อผู้บัญชาการกาเร็ธอัตโนมัติ! รับงบสนับสนุน [${titles}] เข้าคลังปาร์ตี้ทันที!`, 'log-loot');
      this.checkAchievements(true);
    }
    return claimedNow;
  }

  claimNpcChoice(npcId, choiceId) {
    const npc = window.GAME_DATA.npcs?.[npcId];
    if (!npc) return { ok: false };
    if (!this.state.npcRewarded) this.state.npcRewarded = {};
    if (this.state.npcRewarded[npcId]) return { ok: false, already: true };

    const choice = (npc.choices || []).find(c => c.id === choiceId);
    if (!choice) return { ok: false };

    const rewards = choice.rewardItems || (choice.rewardItem ? [choice.rewardItem] : []);
    const nonKeyCount = rewards.filter(id => {
      const t = window.GAME_DATA.items[id]?.type;
      return t !== 'key' && t !== 'quest';
    }).length;
    const maxSlots = this.getMaxBagSlots();
    if (this.getBagCount() + nonKeyCount > maxSlots) {
      this.log(`⚠️ กระเป๋าไม่พอรับไอเทม (${this.getBagCount()}/${maxSlots}) กรุณาเคลียร์ช่องว่างก่อน!`, 'log-dmg');
      this.triggerBagFullForReward({
        sourceLabel: `ของรางวัลจาก ${npc.name}`,
        rewardItems: rewards.map(id => ({ itemId: id, identified: true })),
        neededSlots: nonKeyCount,
        onReady: () => this.claimNpcChoice(npcId, choiceId)
      });
      return { ok: false, bagFull: true };
    }

    const givenNames = [];
    for (const rId of rewards) {
      this.addInventoryItem(rId, true);
      givenNames.push(window.GAME_DATA.items[rId]?.name || rId);
    }

    if (choice.fullRestore) {
      this.state.party.forEach(h => {
        if (!this.isAlive(h)) return;
        h.hp = h.maxHp;
        if (['POISON', 'SLEEP', 'PARA', 'SILENCE'].includes(h.status)) h.status = 'OK';
        for (let t = 0; t < 4; t++) {
          h.mp.mage[t] = h.maxMp.mage[t];
          h.mp.priest[t] = h.maxMp.priest[t];
        }
      });
    } else {
      if (choice.healParty) {
        this.state.party.forEach(h => {
          if (this.isAlive(h)) h.hp = Math.min(h.maxHp, h.hp + choice.healParty);
        });
      }
      if (choice.refillMp) {
        this.state.party.forEach(h => {
          if (!this.isAlive(h)) return;
          for (let t = 0; t < 4; t++) {
            h.mp.mage[t] = h.maxMp.mage[t];
            h.mp.priest[t] = h.maxMp.priest[t];
          }
        });
      }
    }

    const npcLoc = this.findNpcFloorEvent(npcId);
    const wasCleared = npcLoc ? this.isDungeonNpcCleared(npcLoc.floorId, npcLoc.ev) : false;
    this.state.npcRewarded[npcId] = choiceId;
    this.state.stepsSinceCombat = 0;
    window.AudioSys.sfx('levelup');
    this.log(`🤝 [${npc.name}] มอบความช่วยเหลือแก่ปาร์ตี้: ${givenNames.map(n => '[' + n + ']').join(', ')}!`, 'log-loot');
    if (npcLoc && !wasCleared && this.isDungeonNpcCleared(npcLoc.floorId, npcLoc.ev)) {
      this.log(`🏰 [${npc.name}] เสร็จสิ้นภารกิจในชั้นนี้และออกเดินทางกลับสู่ปราการอัลเดนการ์ดแล้ว (เส้นทางเปิดโล่ง)`, 'log-sys');
      this.emitDungeonBanner(`${npc.name} เดินทางกลับปราการแล้ว`, 'รับของช่วยเหลือและปลดล็อกกลไกครบถ้วน เส้นทางเปิดโล่ง', 'heal', '🤝');
    }
    this.saveGame(true);
    this.notify();
    return { ok: true, reply: choice.reply };
  }

  completePuzzleEvent(ev) {
    if (!ev || this.state.completedEvents[ev.id]) return false;
    const fId = this.state.floor;
    const floorObj = window.GAME_DATA.floors?.[fId];
    const floorNpcEv = floorObj ? Object.values(floorObj.events || {}).find(e => e && e.type === 'npc' && e.npcId) : null;
    const wasNpcCleared = floorNpcEv ? this.isDungeonNpcCleared(fId, floorNpcEv) : false;

    this.state.completedEvents[ev.id] = true;
    this.state.stepsSinceCombat = 0;

    if (ev.rewardKey) this.addInventoryItem(ev.rewardKey, true);
    let puzzleOverflow = null;
    if (ev.bonusItem) {
      const bonusAdded = this.addInventoryItem(ev.bonusItem, true);
      if (!bonusAdded) {
        puzzleOverflow = [{ itemId: ev.bonusItem, identified: true, countCollect: true }];
      }
    }

    window.AudioSys.sfx('levelup');
    this.log(`✨ ${ev.successText}`, 'log-loot');
    this.emitDungeonBanner(`ปลดล็อกกลไกสำเร็จ: ${ev.title}`, ev.successText, 'gold', '🔮');

    if (floorNpcEv && !wasNpcCleared && this.isDungeonNpcCleared(fId, floorNpcEv)) {
      const npc = window.GAME_DATA.npcs?.[floorNpcEv.npcId];
      if (npc) {
        this.log(`🏰 [${npc.name}] เห็นว่ากลไกคลี่คลายแล้ว จึงออกเดินทางกลับปราการอัลเดนการ์ด (ทางเดินเปิดโล่ง)`, 'log-sys');
      }
    }
    this.checkAchievements();
    this.saveGame(true);
    this.notify();
    if (puzzleOverflow) {
      this.triggerBagFullForReward({
        sourceLabel: `รางวัลกลไก: ${ev.title}`,
        rewardItems: puzzleOverflow,
        neededSlots: this.countNormalRewardSlots(puzzleOverflow),
        isOverflow: true,
        onReady: () => this.deliverPendingOverflowItems(puzzleOverflow, `รางวัลกลไก: ${ev.title}`)
      });
    }
    return true;
  }

  // ==========================================================================
  // SIDE QUESTS & ACHIEVEMENTS ENGINE
  // ==========================================================================
  recordGoldEarned(amt, fromSale = false) {
    if (!amt || amt <= 0) return;
    if (!this.state.stats) this.state.stats = this.createDefaultStats();
    this.state.stats.goldEarnedTotal = (this.state.stats.goldEarnedTotal || 0) + amt;
    if (fromSale) {
      this.state.stats.goldFromSales = (this.state.stats.goldFromSales || 0) + amt;
      this.state.stats.itemsSoldCount = (this.state.stats.itemsSoldCount || 0) + 1;
    }
  }

  syncExplorationStats() {
    if (!this.state) return;
    if (!this.state.stats) this.state.stats = this.createDefaultStats();
    this.state.stats.tilesExplored = Object.keys(this.state.explored || {}).length;
    const cacheDone = Object.keys(this.state.completedEvents || {}).filter(k => k.includes('hidden_cache')).length;
    this.state.stats.secretsFound = Math.max(this.state.stats.secretsFound || 0, Object.keys(this.state.discoveredSecrets || {}).length + cacheDone);
    const bossFloorDone = [1, 2, 3, 4, 5].filter(f => this.state.completedEvents?.[`b${f}_boss`]).length;
    this.state.stats.bossesKilled = Math.max(this.state.stats.bossesKilled || 0, bossFloorDone);
    if (this.state.completedEvents?.b6_boss || this.state.secretBossDefeated) {
      this.state.stats.secretBossCleared = 1;
    }
    const qDone = Object.values(this.state.quests || {}).filter(q => q && q.status === 'completed').length;
    this.state.stats.questsCompleted = Math.max(this.state.stats.questsCompleted || 0, qDone);
    this.getMaxBagSlots(this.state);
  }

  isQuestUnlocked(quest) {
    if (!quest || !this.state) return false;
    const u = quest.unlock || {};
    if (u.minFloor && (this.state.maxFloorReached || 1) < u.minFloor) return false;
    if (u.reqQuest && this.state.quests?.[u.reqQuest]?.status !== 'completed') return false;
    if (u.reqBoss && !this.state.completedEvents?.[u.reqBoss]) return false;
    return true;
  }

  getQuestObjectiveProgress(questId, obj) {
    const qState = this.state?.quests?.[questId];
    if (!obj) return { current: 0, target: 1, done: false };
    if (qState?.status === 'completed') {
      return { current: obj.target, target: obj.target, done: true };
    }
    let current = 0;
    if (obj.type === 'kill') {
      current = Math.min(obj.target, qState?.kills?.[obj.id] || 0);
    } else if (obj.type === 'collect_drop') {
      current = Math.min(obj.target, this.countQuestItem(obj.itemId));
    } else if (obj.type === 'explore_spot') {
      const found = !!(qState?.explored?.[obj.id]) || this.countQuestItem(obj.itemId) >= obj.target;
      current = found ? obj.target : 0;
    }
    return { current, target: obj.target, done: current >= obj.target };
  }

  isQuestReadyToTurnIn(questId) {
    const quest = (window.GAME_DATA.sideQuests || []).find(q => q.id === questId);
    const qState = this.state?.quests?.[questId];
    if (!quest || !qState || qState.status !== 'active') return false;
    return quest.objectives.every(obj => this.getQuestObjectiveProgress(questId, obj).done);
  }

  getQuestStatus(questId) {
    const quest = (window.GAME_DATA.sideQuests || []).find(q => q.id === questId);
    if (!quest) return 'locked';
    const qState = this.state?.quests?.[questId];
    if (qState?.status === 'completed') return 'completed';
    if (qState?.status === 'active') {
      return this.isQuestReadyToTurnIn(questId) ? 'ready' : 'active';
    }
    return this.isQuestUnlocked(quest) ? 'available' : 'locked';
  }

  acceptSideQuest(questId) {
    const quest = (window.GAME_DATA.sideQuests || []).find(q => q.id === questId);
    if (!quest) return { ok: false };
    if (this.state.mode !== 'town') {
      this.log('⚠️ รับคำร้องภารกิจย่อยได้เฉพาะขณะอยู่ในปราการอัลเดนการ์ดเท่านั้น!', 'log-dmg');
      return { ok: false };
    }
    const st = this.getQuestStatus(questId);
    if (st !== 'available') return { ok: false };
    if (!this.state.quests) this.state.quests = {};
    this.state.quests[questId] = { status: 'active', kills: {}, explored: {} };
    window.AudioSys.sfx('secret');
    this.log(`📜 รับภารกิจย่อย: [${quest.title}] จาก ${quest.client} เรียบร้อยแล้ว!`, 'log-lore');
    this.saveGame(true);
    this.notify();
    return { ok: true };
  }

  completeSideQuest(questId) {
    const quest = (window.GAME_DATA.sideQuests || []).find(q => q.id === questId);
    if (!quest) return { ok: false };
    if (this.state.mode !== 'town') {
      this.log('⚠️ กรุณาเดินทางกลับปราการอัลเดนการ์ดเพื่อส่งมอบภารกิจและรับรางวัล!', 'log-dmg');
      return { ok: false };
    }
    if (!this.isQuestReadyToTurnIn(questId)) return { ok: false };

    const rewardItems = quest.reward?.items || [];
    const normalItemCount = rewardItems.filter(id => {
      const t = window.GAME_DATA.items[id]?.type;
      return t !== 'key' && t !== 'quest';
    }).length;
    const curMaxSlots = this.getMaxBagSlots();
    if (this.getBagCount() + normalItemCount > curMaxSlots) {
      this.log(`⚠️ กระเป๋าสัมภาระไม่พอรับรางวัล (${this.getBagCount()}/${curMaxSlots})! กรุณาขายไอเทมในกระเป๋าก่อนส่งเควสต์`, 'log-dmg');
      this.triggerBagFullForReward({
        sourceLabel: `ภารกิจ: ${quest.title}`,
        rewardItems: rewardItems.map(id => ({ itemId: id, identified: true })),
        neededSlots: normalItemCount,
        onReady: () => this.completeSideQuest(questId)
      });
      return { ok: false, bagFull: true };
    }

    for (const obj of quest.objectives) {
      if ((obj.type === 'collect_drop' || obj.type === 'explore_spot') && obj.itemId) {
        this.removeQuestItems(obj.itemId, obj.target || 1);
      }
    }

    const goldGain = quest.reward?.gold || 0;
    const expGain = quest.reward?.exp || 0;
    if (goldGain > 0) {
      this.state.gold += goldGain;
      this.recordGoldEarned(goldGain, false);
    }
    if (expGain > 0) {
      const survivors = this.state.party.filter(h => this.isAlive(h));
      survivors.forEach(h => { h.exp += expGain; });
    }
    const givenNames = [];
    for (const itemId of rewardItems) {
      this.addInventoryItem(itemId, true, { countCollect: true });
      givenNames.push(window.GAME_DATA.items[itemId]?.name || itemId);
    }

    this.state.quests[questId].status = 'completed';
    if (!this.state.stats) this.state.stats = this.createDefaultStats();
    this.state.stats.questsCompleted = Object.values(this.state.quests).filter(q => q && q.status === 'completed').length;
    const updatedMaxSlots = this.getMaxBagSlots();

    window.AudioSys.sfx('levelup');
    if (goldGain > 0) setTimeout(() => window.AudioSys.sfx('coin'), 180);
    const itemPart = givenNames.length ? ` และไอเทม [${givenNames.join(', ')}]` : '';
    const bagPart = quest.reward?.bagSlots ? ` • ขยายกระเป๋าถาวร +${quest.reward.bagSlots} ช่อง (สูงสุด ${updatedMaxSlots} ช่อง)` : '';
    this.log(`🎉 ส่งภารกิจ [${quest.title}] สำเร็จ! ได้รับ ${goldGain} G, สมาชิกได้รับคนละ +${expGain} EXP${itemPart}${bagPart}!`, 'log-loot');
    this.checkAchievements();
    this.saveGame(true);
    this.notify();
    return { ok: true, reply: quest.completionText, quest };
  }

  getActiveQuestSpotsForFloor(floorId) {
    const spots = [];
    const quests = window.GAME_DATA.sideQuests || [];
    for (const q of quests) {
      const qState = this.state?.quests?.[q.id];
      if (!qState || qState.status !== 'active') continue;
      for (const obj of q.objectives) {
        if (obj.type === 'explore_spot' && obj.floor === floorId) {
          const prog = this.getQuestObjectiveProgress(q.id, obj);
          if (!prog.done) {
            spots.push({ questId: q.id, questTitle: q.title, questIcon: q.icon || '✨', obj });
          }
        }
      }
    }
    return spots;
  }

  checkActiveQuestSpotAt(floorId, x, y) {
    const spots = this.getActiveQuestSpotsForFloor(floorId);
    const match = spots.find(s => s.obj.x === x && s.obj.y === y);
    if (!match) return false;

    const { questId, questTitle, obj } = match;
    const qState = this.state.quests[questId];
    if (obj.ambush && obj.ambush.length > 0) {
      this.state.stepsSinceCombat = 0;
      this.log(obj.ambushIntro || `⚔️ พบศัตรูเฝ้าเป้าหมายภารกิจ [${questTitle}]!`, 'log-dmg');
      this.startCombat(obj.ambush, {
        isBoss: false,
        questSpotReward: {
          questId,
          questTitle,
          objId: obj.id,
          itemId: obj.itemId,
          findText: obj.findText
        }
      });
      return true;
    }

    qState.explored[obj.id] = true;
    if (obj.itemId && this.countQuestItem(obj.itemId) < (obj.target || 1)) {
      this.addInventoryItem(obj.itemId, true);
    }
    this.state.stepsSinceCombat = 0;
    window.AudioSys.sfx('secret');
    this.log(obj.findText || `✨ ค้นพบไอเทมภารกิจสำหรับ [${questTitle}]!`, 'log-loot');
    this.emitDungeonBanner(`เป้าหมายภารกิจ: ${questTitle}`, obj.findText || 'ค้นพบไอเทมภารกิจสำเร็จ!', 'gold', '📜');
    if (this.isQuestReadyToTurnIn(questId)) {
      this.log(`📜 ภารกิจ [${questTitle}] บรรลุเป้าหมายครบถ้วนแล้ว! เดินทางกลับปราการอัลเดนการ์ดเพื่อส่งภารกิจและรับรางวัล!`, 'log-heal');
    }
    this.checkAchievements();
    this.saveGame(true);
    return true;
  }

  getAchievementProgress(ach) {
    if (!ach || !this.state) return { current: 0, target: 1, unlocked: false, claimed: false };
    this.syncExplorationStats();
    let current = 0;
    if (ach.statKey === 'unlockedOtherCount') {
      current = Object.keys(this.state.achievementsUnlocked || {}).filter(k => k !== ach.id).length;
    } else {
      current = this.state.stats?.[ach.statKey] || 0;
    }
    const unlocked = !!(this.state.achievementsUnlocked?.[ach.id]) || current >= ach.target;
    const claimed = !!(this.state.achievementsClaimed?.[ach.id]);
    return {
      current: Math.min(ach.target, current),
      rawCurrent: current,
      target: ach.target,
      unlocked,
      claimed
    };
  }

  checkAchievements(silent = false) {
    if (!this.state) return;
    if (!this.state.achievementsUnlocked) this.state.achievementsUnlocked = {};
    if (!this.state.achievementsClaimed) this.state.achievementsClaimed = {};
    this.syncExplorationStats();

    const list = window.GAME_DATA.achievements || [];
    let newlyUnlocked = false;
    for (let pass = 0; pass < 2; pass++) {
      for (const ach of list) {
        if (this.state.achievementsUnlocked[ach.id]) continue;
        const val = ach.statKey === 'unlockedOtherCount'
          ? Object.keys(this.state.achievementsUnlocked).filter(k => k !== ach.id).length
          : (this.state.stats?.[ach.statKey] || 0);
        if (val >= ach.target) {
          this.state.achievementsUnlocked[ach.id] = Date.now();
          newlyUnlocked = true;
          if (!silent) {
            const hasReward = !!(ach.reward && (ach.reward.gold || ach.reward.exp || (ach.reward.items && ach.reward.items.length)));
            this.log(`🏅 ปลดล็อกความสำเร็จ: [${ach.title}]! ${hasReward ? '(กดรับรางวัลได้ที่หน้าต่างภารกิจ & ความสำเร็จ!)' : `(${ach.badgeTitle || 'บันทึกเกียรติยศแล้ว'})`}`, 'log-loot');
          }
        }
      }
    }
    if (newlyUnlocked && !silent) {
      window.AudioSys.sfx('levelup');
    }
  }

  claimAchievementReward(achId) {
    const ach = (window.GAME_DATA.achievements || []).find(a => a.id === achId);
    if (!ach || !ach.reward) return false;
    this.checkAchievements(true);
    if (!this.state.achievementsUnlocked?.[achId]) return false;
    if (this.state.achievementsClaimed?.[achId]) return false;

    const rewardItems = ach.reward.items || [];
    const normalItemCount = this.countNormalRewardSlots(rewardItems);
    const maxSlots = this.getMaxBagSlots();
    if (this.getBagCount() + normalItemCount > maxSlots) {
      this.log(`⚠️ กระเป๋าเต็ม (${this.getBagCount()}/${maxSlots})! กรุณาจัดช่องว่างก่อนรับรางวัลความสำเร็จ`, 'log-dmg');
      this.triggerBagFullForReward({
        sourceLabel: `ความสำเร็จ: ${ach.title}`,
        rewardItems: rewardItems.map(id => ({ itemId: id, identified: true, countCollect: false })),
        neededSlots: normalItemCount,
        onReady: () => this.claimAchievementReward(achId)
      });
      return false;
    }

    const goldGain = ach.reward.gold || 0;
    const expGain = ach.reward.exp || 0;
    if (goldGain > 0) {
      this.state.gold += goldGain;
      this.recordGoldEarned(goldGain, false);
    }
    if (expGain > 0) {
      const survivors = this.state.party.filter(h => this.isAlive(h));
      survivors.forEach(h => { h.exp += expGain; });
    }
    const givenNames = [];
    for (const itemId of rewardItems) {
      this.addInventoryItem(itemId, true, { countCollect: false });
      givenNames.push(window.GAME_DATA.items[itemId]?.name || itemId);
    }

    this.state.achievementsClaimed[achId] = true;
    window.AudioSys.sfx('coin');
    const parts = [];
    if (goldGain > 0) parts.push(`${goldGain} G`);
    if (expGain > 0) parts.push(`+${expGain} EXP`);
    if (givenNames.length) parts.push(`[${givenNames.join(', ')}]`);
    this.log(`🏆 รับรางวัลความสำเร็จ [${ach.title}]: ได้รับ ${parts.join(' • ')}!`, 'log-loot');
    this.saveGame(true);
    this.notify();
    return true;
  }

  getPendingNotificationCounts() {
    const quests = window.GAME_DATA.sideQuests || [];
    let readyQuests = 0;
    let availableQuests = 0;
    let activeQuests = 0;
    for (const q of quests) {
      const st = this.getQuestStatus(q.id);
      if (st === 'ready') readyQuests++;
      else if (st === 'available') availableQuests++;
      else if (st === 'active') activeQuests++;
    }
    const achs = window.GAME_DATA.achievements || [];
    let claimableAchievements = 0;
    for (const a of achs) {
      if (!a.reward) continue;
      if (this.state?.achievementsUnlocked?.[a.id] && !this.state?.achievementsClaimed?.[a.id]) {
        claimableAchievements++;
      }
    }
    return {
      readyQuests,
      availableQuests,
      activeQuests,
      claimableAchievements,
      actionableRewards: readyQuests + claimableAchievements,
      totalAlerts: readyQuests + claimableAchievements + availableQuests
    };
  }

  sellInventoryItem(uid) {
    const idx = this.state.inventory.findIndex(x => x.uid === uid);
    if (idx === -1) return false;
    const entry = this.state.inventory[idx];
    const tmpl = window.GAME_DATA.items[entry.id];
    if (!tmpl || tmpl.type === 'key' || tmpl.type === 'quest') return false;
    const sellVal = Math.max(5, Math.floor((tmpl.price || 40) * 0.5));
    const name = this.getItemDisplayName(entry);
    this.state.inventory.splice(idx, 1);
    this.state.gold += sellVal;
    this.recordGoldEarned(sellVal, true);
    window.AudioSys.sfx('coin');
    this.log(`💰 ขาย [${name}] ได้รับ ${sellVal} G (ยอดขายสะสม: ${(this.state.stats?.goldFromSales || 0).toLocaleString()} G)`, 'log-loot');
    this.checkAchievements();
    this.saveGame(true);
    this.notify();
    return true;
  }

  identifyInventoryItem(uid, freeByBishop = false) {
    const entry = this.state.inventory.find(x => x.uid === uid);
    if (!entry || entry.identified) return false;
    const idInfo = this.getIdentifyInfoForEntry(entry);
    const unidLabel = this.getItemDisplayName(entry);

    if (freeByBishop) {
      const idStatus = this.getPartyIdentifyStatus();
      if (!idStatus.availableBishop) {
        if (idStatus.partyBishops.length === 0) {
          this.log('⚠️ ต้องมีสังฆราช (Bishop) ร่วมอยู่ในปาร์ตี้หลักเท่านั้นจึงจะส่องประเมินค่าได้!', 'log-dmg');
        } else if (idStatus.actableBishops.length === 0) {
          this.log('⚠️ สังฆราชในปาร์ตี้ไม่อยู่ในสภาพพร้อมร่ายเนตรปราชญ์!', 'log-dmg');
        } else {
          this.log('⚠️ สิทธิ์เนตรปราชญ์ประเมินค่าหมดแล้ว! ต้องเข้าพักห้องพักที่โรงแรมสายลมรุ่งอรุณเพื่อฟื้นฟู', 'log-dmg');
        }
        return false;
      }
      if (!idInfo.bestBishop) {
        window.AudioSys.sfx('bump');
        this.log(`⚠️ [${unidLabel}] เป็นวัตถุโบราณ [${idInfo.label}] ต้องใช้สังฆราช Lv.${idInfo.minBishopLv} ขึ้นไปในการส่องรูน! (หรือประเมินที่ร้านค้า ${idInfo.shopCost} G)`, 'log-dmg');
        return false;
      }
      const usedBishop = idInfo.bestBishop;
      usedBishop.identifyCharges = Math.max(0, (usedBishop.identifyCharges || 0) - 1);
      const maxC = this.getBishopMaxIdentifies(usedBishop);
      const roll = Math.random() * 100;
      if (roll >= idInfo.bishopChance) {
        window.AudioSys.sfx('trap');
        this.log(`💫 อักขระซับซ้อนเกินคาด! ${usedBishop.name.split(' ')[0]} ส่อง [${unidLabel}] (${idInfo.label}) ไม่สำเร็จในครั้งนี้ (โอกาส ${idInfo.bishopChance}% • เหลือสิทธิ์ส่อง ${usedBishop.identifyCharges}/${maxC})`, 'log-dmg');
        this.saveGame(true);
        this.notify();
        return false;
      }
      entry.identified = true;
      this.recordDiscoveredItem(entry.id);
      if (!this.state.stats) this.state.stats = this.createDefaultStats();
      this.state.stats.itemsIdentified = (this.state.stats.itemsIdentified || 0) + 1;
      window.AudioSys.sfx('secret');
      this.log(`🔮 เนตรปราชญ์ของ ${usedBishop.name.split(' ')[0]} วิเคราะห์ [${idInfo.label}] สำเร็จ (${idInfo.bishopChance}%): มันคือ [${this.getItemDisplayName(entry)}]! (เหลือสิทธิ์ส่อง ${usedBishop.identifyCharges}/${maxC})`, 'log-spell');
      this.checkAchievements();
      this.saveGame(true);
      this.notify();
      return true;
    }

    if (this.state.gold < idInfo.shopCost) {
      this.log(`⚠️ ทองคำไม่เพียงพอสำหรับค่าประเมินระดับ ${idInfo.tier} (ต้องการ ${idInfo.shopCost} G)!`, 'log-dmg');
      return false;
    }
    this.state.gold -= idInfo.shopCost;
    entry.identified = true;
    this.recordDiscoveredItem(entry.id);
    if (!this.state.stats) this.state.stats = this.createDefaultStats();
    this.state.stats.itemsIdentified = (this.state.stats.itemsIdentified || 0) + 1;
    window.AudioSys.sfx('coin');
    this.log(`🔍 ร้านค้าประเมิน [${idInfo.label}] สำเร็จ (-${idInfo.shopCost} G): มันคือ [${this.getItemDisplayName(entry)}]!`, 'log-loot');
    this.checkAchievements();
    this.saveGame(true);
    this.notify();
    return true;
  }

  // ==========================================================================
  // DUNGEON EXPLORATION
  // ==========================================================================
  findOpenDirAt(floorId, x, y, preferredDir = 2, stObj = this.state) {
    const floorObj = window.GAME_DATA?.floors?.[floorId];
    if (!floorObj || !floorObj.grid) return preferredDir;
    const vecs = [{ dx: 0, dy: -1 }, { dx: 1, dy: 0 }, { dx: 0, dy: 1 }, { dx: -1, dy: 0 }];
    const order = [preferredDir, 2, 1, 3, 0].filter((v, idx, arr) => arr.indexOf(v) === idx);
    for (const d of order) {
      const nx = x + vecs[d].dx;
      const ny = y + vecs[d].dy;
      if (ny < 0 || ny >= floorObj.grid.length || nx < 0 || nx >= floorObj.grid[0].length) continue;
      const ch = floorObj.grid[ny][nx];
      const key = `${floorId}:${nx},${ny}`;
      if (ch !== '#' && !(ch === 'S' && !stObj?.discoveredSecrets?.[key])) {
        return d;
      }
    }
    return preferredDir;
  }

  enterDungeon(floorId = 1) {
    if (this.state.ironman && this.state.ironmanFailed) {
      window.AudioSys.sfx('bump');
      this.log('💀 บันทึกโหมดผู้กล้าเหล็กกล้า (Ironman) นี้สิ้นสุดลงแล้ว กรุณาเริ่มการผจญภัยครั้งใหม่!', 'log-dmg');
      if (window.UI && window.UI.openIronmanGameOverModal) window.UI.openIronmanGameOverModal();
      return;
    }
    if (!this.state.party.some(h => this.isAlive(h))) {
      this.log('⚠️ ไม่มีสมาชิกที่พร้อมต่อสู้ กรุณาไปที่วิหารหรือโรงแรมก่อน!', 'log-dmg');
      return;
    }
    const targetFloor = Math.max(1, Math.min(floorId, this.state.maxFloorReached));
    const floorObj = window.GAME_DATA.floors[targetFloor];
    const startX = floorObj?.stairsUp?.x ?? 1;
    const startY = floorObj?.stairsUp?.y ?? 1;
    this.clearDungeonBanner();
    this.state.mode = 'dungeon';
    this.state.floor = targetFloor;
    this.state.x = startX;
    this.state.y = startY;
    this.state.dir = this.findOpenDirAt(targetFloor, startX, startY, 2);
    this.state.openDoors = {};
    this.state.stepsSinceCombat = 2;
    this.revealAround(targetFloor, startX, startY, 1);
    if (this.renderer && this.renderer.snapToState) this.renderer.snapToState(this.state);
    window.AudioSys.playBGM('dungeon');
    this.log(`🕯️ ก้าวเข้าสู่ ${floorObj.name}`, 'log-lore');
    this.autoSave(`เข้าสู่เขาวงกต B${targetFloor}F`);
    this.notify();
  }

  returnToTown(msg = '🏰 ปาร์ตี้เดินทางกลับสู่ปราการอัลเดนการ์ดอย่างปลอดภัย!') {
    this.clearDungeonBanner();
    this.state.mode = 'town';
    this.state.combat = null;
    this.state.chest = null;
    this.state.lightSteps = 0;
    this.state.party.forEach(h => {
      h.combatAcMod = 0;
      h.parrying = false;
      h.skillCd = 0;
      h.subSkillCd = 0;
      if (h.status === 'SLEEP') h.status = 'OK';
    });
    window.AudioSys.playBGM('town');
    this.log(msg, 'log-sys');
    this.autoReportCouncilMilestones();
    this.autoSave('กลับสู่ปราการอัลเดนการ์ด');
    this.notify();
  }

  revealAround(floorId, cx, cy, radius = 1, revealSecrets = false) {
    const floorObj = window.GAME_DATA.floors[floorId];
    if (!floorObj) return;
    let changed = false;
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        const nx = cx + dx;
        const ny = cy + dy;
        if (ny >= 0 && ny < floorObj.grid.length && nx >= 0 && nx < floorObj.grid[0].length) {
          const key = `${floorId}:${nx},${ny}`;
          if (!this.state.explored[key]) {
            this.state.explored[key] = true;
            changed = true;
          }
          if (revealSecrets && floorObj.grid[ny][nx] === 'S' && !this.state.discoveredSecrets[key]) {
            this.state.discoveredSecrets[key] = true;
            changed = true;
          }
        }
      }
    }
    if (changed && this.state.logs && this.state.logs.length > 0) {
      this.checkAchievements();
    }
  }

  getTorchProfile(modeOverride = null) {
    const mode = modeOverride || this.state?.torchMode || 'steady';
    const profiles = {
      blazing: {
        id: 'blazing',
        icon: '🔥',
        label: 'ไฟโหมสว่าง',
        shortLabel: 'โหมไฟ',
        encMult: 1.35,
        hitBonus: 5,
        critBonus: 0,
        torchDist: 11.4,
        darkDist: 5.2,
        desc: 'มองไกลทะลุหมอกมืด แม่นยำ +5 แต่ดึงดูดอสูร (+35%)'
      },
      steady: {
        id: 'steady',
        icon: '🕯️',
        label: 'คบเพลิงสมดุล',
        shortLabel: 'สมดุล',
        encMult: 1.0,
        hitBonus: 0,
        critBonus: 0,
        torchDist: 8.6,
        darkDist: 1.9,
        desc: 'ระยะแสงไฟและโอกาสปะทะศัตรูสมดุลมาตรฐาน'
      },
      stealth: {
        id: 'stealth',
        icon: '🌑',
        label: 'พรางเงามืด',
        shortLabel: 'พรางเงา',
        encMult: 0.58,
        hitBonus: 0,
        critBonus: 8,
        torchDist: 4.8,
        darkDist: 1.45,
        desc: 'ลดอัตราเจอศัตรูลง ~42% คริติคอล +8% แต่มองเห็นแคบลง'
      }
    };
    return profiles[mode] || profiles.steady;
  }

  cycleTorchMode(targetMode = null) {
    if (!this.state) return;
    const order = ['steady', 'blazing', 'stealth'];
    const cur = order.includes(this.state.torchMode) ? this.state.torchMode : 'steady';
    const next = (targetMode && order.includes(targetMode)) ? targetMode : order[(order.indexOf(cur) + 1) % order.length];
    this.state.torchMode = next;
    const prof = this.getTorchProfile(next);
    window.AudioSys.sfx('click');
    this.log(`${prof.icon} ปรับโหมดคบเพลิงเป็น [${prof.label}] — ${prof.desc}`, 'log-lore');
    this.notify();
  }

  toggleMinimapZoom() {
    if (!this.state) return;
    this.state.minimapZoom = !this.state.minimapZoom;
    window.AudioSys.sfx('click');
    this.notify();
  }

  getCorruptionEffects() {
    const raw = Math.max(0, Math.min(100, Number(this.state?.corruption) || 0));
    const level = Math.round(raw);
    if (level >= 85) {
      return { level, tier: 3, label: 'คลุ้มคลั่งอเวจี', atkMult: 1.28, critBonus: 15, acPenalty: 3, hesitateChance: 0.18 };
    }
    if (level >= 50) {
      return { level, tier: 2, label: 'สั่นพ้องเข้มข้น', atkMult: 1.18, critBonus: 9, acPenalty: 2, hesitateChance: 0 };
    }
    if (level >= 25) {
      return { level, tier: 1, label: 'สั่นพ้องอ่อน', atkMult: 1.08, critBonus: 4, acPenalty: 1, hesitateChance: 0 };
    }
    return { level, tier: 0, label: 'บริสุทธิ์', atkMult: 1.0, critBonus: 0, acPenalty: 0, hesitateChance: 0 };
  }

  addCorruption(amount, silent = true) {
    if (!this.state || amount <= 0) return;
    const prev = Number(this.state.corruption) || 0;
    const next = Math.max(0, Math.min(100, Math.round((prev + amount) * 10) / 10));
    this.state.corruption = next;
    if (prev < 50 && next >= 50) {
      this.log('🟣 ไอหมอกแห่งห้วงเหวสะสมเกิน 50%! พลังโจมตีและคริติคอลพุ่งสูงขึ้น แต่เกราะป้องกันเริ่มลดลง!', 'log-spell');
    } else if (prev < 85 && next >= 85) {
      this.log('⚠️ เตือนภัย! ไอหมอกอเวจีเกิน 85% (คลุ้มคลั่ง)! สมาชิกอาจชะงักในเทิร์นต่อสู้ ควรรีบดื่มน้ำพุหรือใช้เกลือชำระเงา!', 'log-dmg');
    } else if (!silent) {
      this.log(`🟣 ไอหมอกอเวจีเพิ่มขึ้นเป็น ${Math.round(next)}%`, 'log-spell');
    }
  }

  purifyCorruption(amount, customMsg = '') {
    if (!this.state || amount <= 0) return 0;
    const prev = Number(this.state.corruption) || 0;
    const next = Math.max(0, Math.round((prev - amount) * 10) / 10);
    const reduced = Math.round(prev - next);
    this.state.corruption = next;
    if (customMsg) {
      this.log(customMsg, 'log-heal');
    } else if (reduced > 0) {
      this.log(`✨ ชำระล้างไอหมอกแห่งห้วงเหวลง -${reduced}% (คงเหลือ ${Math.round(next)}%)`, 'log-heal');
    }
    return reduced;
  }

  checkCorpseRecoveryAt(floorId, x, y) {
    const cm = this.state?.corpseMarker;
    if (!cm || cm.floor !== floorId || cm.x !== x || cm.y !== y) return false;
    const goldBack = Math.max(0, cm.gold || 0);
    const expBonus = Math.max(30, cm.expBonus || 100);
    this.state.gold += goldBack;
    const survivors = this.state.party.filter(h => this.isAlive(h));
    survivors.forEach(h => { h.exp += expBonus; });
    this.state.corpseMarker = null;
    this.purifyCorruption(20);
    if (!this.state.stats) this.state.stats = this.createDefaultStats();
    this.state.stats.echoesRecovered = (this.state.stats.echoesRecovered || 0) + 1;
    window.AudioSys.sfx('levelup');
    setTimeout(() => window.AudioSys.sfx('coin'), 160);
    this.log(`🌟 กู้คืน [ดวงจิตผู้กล้า] สำเร็จ! ได้รับทองคำคืน ${goldBack} G และสมาชิกได้รับแรงใจคนละ +${expBonus} EXP!`, 'log-loot');
    this.emitDungeonBanner('กู้คืนดวงจิตผู้กล้าสำเร็จ!', `ได้รับทองคำคืน ${goldBack} G และ EXP พิเศษคนละ +${expBonus}`, 'gold', '🌟');
    return true;
  }

  getBossRematchMaxLevel() {
    return 10;
  }

  getBossRematchCooldownSteps() {
    return 25;
  }

  getBossRematchInfo(evOrId) {
    const evId = typeof evOrId === 'string' ? evOrId : evOrId?.id;
    if (!this.state) {
      return { level: 0, nextLevel: 1, maxLevel: 10, cooldownSteps: 0, ready: true, claimedLv5: false, claimedLv10: false };
    }
    if (!this.state.bossRematchState || typeof this.state.bossRematchState !== 'object') {
      this.state.bossRematchState = {};
    }
    const raw = (evId && this.state.bossRematchState[evId]) || {};
    const maxLevel = this.getBossRematchMaxLevel();
    const level = Math.max(0, Math.min(maxLevel, Number(raw.level) || 0));
    const nextLevel = Math.min(maxLevel, level + 1);
    const cooldownSteps = Math.max(0, Math.floor(Number(raw.cooldownSteps) || 0));
    return {
      level,
      nextLevel,
      maxLevel,
      cooldownSteps,
      ready: cooldownSteps <= 0,
      claimedLv5: !!raw.claimedLv5,
      claimedLv10: !!raw.claimedLv10
    };
  }

  setBossRematchCooldown(evId, steps = null) {
    if (!this.state || !evId) return;
    if (!this.state.bossRematchState || typeof this.state.bossRematchState !== 'object') {
      this.state.bossRematchState = {};
    }
    const cur = this.state.bossRematchState[evId] || { level: 0, cooldownSteps: 0, claimedLv5: false, claimedLv10: false };
    cur.cooldownSteps = Math.max(0, steps == null ? this.getBossRematchCooldownSteps() : steps);
    this.state.bossRematchState[evId] = cur;
  }

  tickBossRematchCooldowns() {
    if (!this.state || !this.state.bossRematchState) return;
    let anyReadyNow = false;
    for (const [evId, rec] of Object.entries(this.state.bossRematchState)) {
      if (rec && rec.cooldownSteps > 0) {
        rec.cooldownSteps = Math.max(0, rec.cooldownSteps - 1);
        if (rec.cooldownSteps === 0) anyReadyNow = true;
      }
    }
    if (anyReadyNow) {
      this.log('👻 ไอวิญญาณบอสในเขาวงกตก่อตัวขึ้นอีกครั้งแล้ว สามารถกลับไปท้าประลองซ้ำได้!', 'log-lore');
    }
  }

  getStandingBossRematchEvent() {
    if (!this.state || this.state.mode !== 'dungeon') return null;
    const floorObj = window.GAME_DATA.floors[this.state.floor];
    if (!floorObj) return null;
    const ev = floorObj.events[`${this.state.x},${this.state.y}`];
    if (ev && ev.type === 'boss' && this.state.completedEvents?.[ev.id]) {
      return ev;
    }
    return null;
  }

  startBossShadowRematch() {
    const ev = this.getStandingBossRematchEvent();
    if (!ev) return false;
    const info = this.getBossRematchInfo(ev.id);
    if (!info.ready) {
      this.log(`🕯️ วิญญาณบอสยังไม่ก่อตัวเต็มที่ ต้องเดินสำรวจเขาวงกตอีก ${info.cooldownSteps} ก้าวจึงจะท้าประลองซ้ำได้!`, 'log-sys');
      return false;
    }
    this.clearDungeonBanner();
    const bossTmpl = window.GAME_DATA.monsters[ev.bossId];
    this.log(`👻 ปลุกวิญญาณบอสระดับความท้าทาย Lv.${info.nextLevel}/${info.maxLevel}! ท้าประลองซ้ำกับ [${bossTmpl ? bossTmpl.name : ev.bossId}]!`, 'log-dmg');
    const groups = [[ev.bossId, 1, 1], ...(ev.guards || [])];
    this.startCombat(groups, {
      isBoss: true,
      isShadowRematch: true,
      rematchEventId: ev.id,
      rematchLevel: info.nextLevel,
      sourceEvent: null
    });
    return true;
  }

  getSwitchGroupProgress(floorId, groupId) {
    const floorObj = window.GAME_DATA?.floors?.[floorId];
    if (!floorObj || !groupId) return { activated: 0, total: 1, done: false };
    const switches = Object.values(floorObj.events || {}).filter(e => e && e.type === 'wall_switch' && e.groupId === groupId);
    const total = Math.max(1, switches[0]?.totalSwitches || switches.length || 1);
    const activated = switches.filter(s => this.state?.activatedSwitches?.[s.id] || this.state?.completedEvents?.[s.id]).length;
    return { activated, total, done: activated >= total };
  }

  activateWallSwitch(floorId, ev) {
    if (!ev || !this.state) return false;
    if (!this.state.activatedSwitches) this.state.activatedSwitches = {};
    if (!this.state.completedEvents) this.state.completedEvents = {};
    if (this.state.activatedSwitches[ev.id] || this.state.completedEvents[ev.id]) {
      const prog = this.getSwitchGroupProgress(floorId, ev.groupId);
      this.log(`⚙️ [${ev.title}] สวิตช์นี้ถูกสับทำงานแล้ว (${prog.activated}/${prog.total})`, 'log-sys');
      this.emitDungeonBanner(ev.title, `สวิตช์กลไกทำงานแล้ว (${prog.activated}/${prog.total})`, 'lore', '⚙️');
      return false;
    }
    this.state.activatedSwitches[ev.id] = true;
    this.state.completedEvents[ev.id] = true;
    this.state.stepsSinceCombat = 0;
    const prog = this.getSwitchGroupProgress(floorId, ev.groupId);
    window.AudioSys.sfx('secret');
    if (prog.done && ev.doorCoord) {
      const doorKey = `${floorId}:${ev.doorCoord}`;
      this.state.unlockedDoors[doorKey] = true;
      this.log(`🔓 [${ev.title}] ${ev.text} — สับสวิตช์ครบ (${prog.activated}/${prog.total}) ประตูกลไกที่พิกัด (${ev.doorCoord}) ปลดล็อกแล้ว!`, 'log-loot');
      this.emitDungeonBanner('ปลดล็อกประตูกลไกสำเร็จ!', `สวิตช์ครบ (${prog.activated}/${prog.total}) ประตูที่พิกัด (${ev.doorCoord}) เปิดออกแล้ว!`, 'gold', '🔓');
    } else {
      this.log(`⚙️ [${ev.title}] ${ev.text} (ความคืบหน้าสวิตช์ ${prog.activated}/${prog.total})`, 'log-lore');
      this.emitDungeonBanner(ev.title, `${ev.text} (${prog.activated}/${prog.total})`, 'magic', '⚙️');
    }
    this.autoSave(`สับสวิตช์กลไก B${floorId}F`);
    return true;
  }

  tryDisarmTrapTile(floorId, tx, ty, ev) {
    if (!ev || !this.state || this.state.completedEvents?.[ev.id]) return false;
    const candidates = this.state.party.filter(h => this.canAct(h));
    if (candidates.length === 0) return false;
    candidates.sort((a, b) => {
      const scoreA = (window.GAME_DATA.classes[a.classId]?.disarmBonus || 0) + this.getEffStats(a).agi * 2 + this.getHeroSubSkillRank(a, 'trap_sense') * 8;
      const scoreB = (window.GAME_DATA.classes[b.classId]?.disarmBonus || 0) + this.getEffStats(b).agi * 2 + this.getHeroSubSkillRank(b, 'trap_sense') * 8;
      return scoreB - scoreA;
    });
    const disarmer = candidates[0];
    const cls = window.GAME_DATA.classes[disarmer.classId];
    const subCls = disarmer.subClassId ? window.GAME_DATA.classes[disarmer.subClassId] : null;
    const disarmBase = Math.max(cls?.disarmBonus || 0, Math.floor((subCls?.disarmBonus || 0) * 0.75));
    const eff = this.getEffStats(disarmer);
    const trapSenseBonus = this.getHeroSubSkillRank(disarmer, 'trap_sense') * 8;
    const chance = Math.min(97, Math.max(35, 42 + disarmBase + eff.agi * 1.6 + eff.luk * 0.8 + trapSenseBonus - floorId * 6));

    this.state.completedEvents[ev.id] = true;
    this.state.explored[`${floorId}:${tx},${ty}`] = true;
    if (Math.random() * 100 < chance) {
      if (!this.state.stats) this.state.stats = this.createDefaultStats();
      this.state.stats.trapsDisarmed = (this.state.stats.trapsDisarmed || 0) + 1;
      window.AudioSys.sfx('chest');
      this.log(`🔓 ${disarmer.name} สลายอักขระ [${ev.title || 'กับดักพื้น'}] ที่พิกัด (${tx},${ty}) สำเร็จอย่างปลอดภัย! (โอกาส ${Math.round(chance)}%)`, 'log-heal');
      this.emitDungeonBanner('ปลดกลไกกับดักพื้นสำเร็จ!', `${disarmer.name} สลายอักขระได้อย่างปลอดภัย`, 'heal', '🔓');
      this.checkAchievements();
    } else {
      window.AudioSys.sfx('trap');
      const dmg = Math.max(4, Math.round((ev.damage || 12) * 0.65));
      this.damageHero(disarmer, dmg);
      this.log(`💥 อักขระสะท้อนกลับขณะปลดกลไก! ${disarmer.name} เสีย ${dmg} HP แต่ผนึกกับดักสลายตัวลงแล้ว`, 'log-dmg');
      this.emitDungeonBanner('อักขระสะท้อนกลับ!', `${disarmer.name} ได้รับบาดเจ็บ -${dmg} HP แต่กับดักถูกทำลายแล้ว`, 'danger', '💥');
      if (!this.state.party.some(p => this.isAlive(p))) {
        this.handleTotalPartyWipe();
        return true;
      }
    }
    this.autoSave('ปลดกับดักพื้น');
    return true;
  }

  turn(delta) {
    if (this.state.mode !== 'dungeon') return;
    this.clearDungeonBanner();
    this.state.dir = ((this.state.dir + delta) % 4 + 4) % 4;
    window.AudioSys.sfx('click');
    this.notify();
  }

  moveForward(stepSign = 1) {
    if (this.state.mode !== 'dungeon') return;
    const vecs = [{ dx: 0, dy: -1 }, { dx: 1, dy: 0 }, { dx: 0, dy: 1 }, { dx: -1, dy: 0 }];
    const v = vecs[this.state.dir];
    this.tryStepTo(this.state.x + v.dx * stepSign, this.state.y + v.dy * stepSign);
  }

  strafe(sideSign = 1) {
    if (this.state.mode !== 'dungeon') return;
    const dir = ((this.state.dir + (sideSign > 0 ? 1 : 3)) % 4);
    const vecs = [{ dx: 0, dy: -1 }, { dx: 1, dy: 0 }, { dx: 0, dy: 1 }, { dx: -1, dy: 0 }];
    this.tryStepTo(this.state.x + vecs[dir].dx, this.state.y + vecs[dir].dy);
  }

  tryStepTo(nx, ny) {
    const fId = this.state.floor;
    const floorObj = window.GAME_DATA.floors[fId];
    if (ny < 0 || ny >= floorObj.grid.length || nx < 0 || nx >= floorObj.grid[0].length) {
      window.AudioSys.sfx('bump');
      return;
    }
    const ch = floorObj.grid[ny][nx];
    const tileKey = `${fId}:${nx},${ny}`;
    this.state.explored[tileKey] = true;

    if (ch === '#' || (ch === 'S' && !this.state.discoveredSecrets[tileKey])) {
      window.AudioSys.sfx('bump');
      this.log('🧱 ชนกำแพงหินทึบ!' + (ch === 'S' ? ' (แต่รู้สึกเหมือนมีกระแสลมลอดผ่านรอยร้าว... ลองกด [F] สำรวจ!)' : ''), 'log-sys');
      return;
    }

    if (!this.state.openDoors) this.state.openDoors = {};

    if (ch === 'L' && !this.state.unlockedDoors[tileKey]) {
      const ev = floorObj.events[`${nx},${ny}`];
      if (ev && ev.switchGroup) {
        const swProg = this.getSwitchGroupProgress(fId, ev.switchGroup);
        if (swProg.done) {
          this.state.unlockedDoors[tileKey] = true;
          this.state.openDoors[tileKey] = true;
          window.AudioSys.sfx('secret');
          this.log(`🔓 กลไกสวิตช์ครบถ้วน (${swProg.activated}/${swProg.total})! ประตูเหล็กโบราณปลดล็อกเปิดออก!`, 'log-loot');
          this.emitDungeonBanner('ปลดล็อกประตูกลไก!', 'สลักสวิตช์ทำงานครบถ้วน เส้นทางเปิดออกแล้ว', 'gold', '🔓');
        } else {
          window.AudioSys.sfx('bump');
          this.log(`🔒 ประตูกลไกถูกล็อก! ต้องใช้ [${ev.keyName}] (สับสวิตช์แล้ว ${swProg.activated}/${swProg.total})`, 'log-dmg');
          this.emitDungeonBanner('ประตูกลไกถูกล็อก!', `สวิตช์ทำงานแล้ว ${swProg.activated}/${swProg.total} — ${ev.keyName}`, 'danger', '🔒');
          return;
        }
      } else if (ev && ev.keyId && this.hasKeyItem(ev.keyId)) {
        this.state.unlockedDoors[tileKey] = true;
        this.state.openDoors[tileKey] = true;
        window.AudioSys.sfx('secret');
        this.log(`🗝️ ใช้ [${ev.keyName}] ไขประตูเหล็กโบราณสำเร็จ!`, 'log-loot');
        this.emitDungeonBanner('ปลดล็อกประตูเหล็กโบราณ!', `ใช้ [${ev.keyName}] เปิดเส้นทางสำเร็จ`, 'gold', '🗝️');
      } else {
        window.AudioSys.sfx('bump');
        this.log(`🔒 ประตูเหล็กถูกล็อกแน่น! ต้องใช้ [${ev ? ev.keyName : 'กุญแจประจำชั้น'}] (ค้นหาเบาะแสจาก NPC และแท่นกลไกประจำชั้น)`, 'log-dmg');
        this.emitDungeonBanner('ประตูเหล็กถูกล็อกแน่น!', `ต้องใช้ [${ev ? ev.keyName : 'กุญแจประจำชั้น'}] เพื่อเปิดทาง`, 'danger', '🔒');
        return;
      }
    }

    if (ch === 'D' || ch === 'L') {
      if (!this.state.openDoors[tileKey]) {
        this.state.openDoors[tileKey] = true;
        window.AudioSys.sfx('door');
      } else {
        window.AudioSys.sfx('step');
      }
    } else if (ch === 'S') {
      window.AudioSys.sfx('door');
    } else {
      window.AudioSys.sfx('step');
    }

    this.clearDungeonBanner();
    this.state.x = nx;
    this.state.y = ny;
    if (this.renderer) this.renderer.triggerStepBob();
    this.revealAround(fId, nx, ny, 1);

    if (this.state.lightSteps > 0) {
      this.state.lightSteps -= 1;
      if (this.state.lightSteps === 0) this.log('🕯️ แสงตะเกียงเวทมนตร์ดับลงแล้ว', 'log-sys');
    }

    // Abyssal Miasma accumulation per step
    const floorMiasmaBase = [0, 0.22, 0.32, 0.44, 0.58, 0.76, 0.92][fId] || 0.3;
    const mistExtra = ch === 'K' ? (this.state.lightSteps > 0 ? 0.55 : 1.55) : 0;
    const torchMiasmaMult = this.state.torchMode === 'blazing' ? 0.78 : (this.state.torchMode === 'stealth' ? 1.15 : 1.0);
    this.addCorruption((floorMiasmaBase + mistExtra) * torchMiasmaMult, true);

    // Tick Boss Rematch Cooldowns per dungeon step
    this.tickBossRematchCooldowns();

    // Check Heroic Echo Recovery at current tile
    this.checkCorpseRecoveryAt(fId, nx, ny);

    // Poison & Regen per step
    for (const h of this.state.party) {
      if (!this.isAlive(h)) continue;
      const eff = this.getEffStats(h);
      if (eff.regen > 0 && h.hp < h.maxHp) {
        h.hp = Math.min(h.maxHp, h.hp + eff.regen);
      }
      if (h.status === 'POISON') {
        h.hp = Math.max(1, h.hp - 2);
      }
    }

    this.handleTileArrival(floorObj, nx, ny, ch);
    if (this.state.mode === 'dungeon') {
      this.autoSave(`สำรวจชั้น B${fId}F (${this.state.x},${this.state.y})`);
    }
    this.notify();
  }

  handleTileArrival(floorObj, x, y, ch) {
    const fId = this.state.floor;
    const ev = floorObj.events[`${x},${y}`];

    if (ch === 'U') {
      const toTown = floorObj.stairsUp && floorObj.stairsUp.toFloor === 0;
      this.log('🪜 พบบันไดหินมุ่งขึ้นด้านบน! กดปุ่ม [ขึ้นบันได / Enter] เพื่อเดินทาง', 'log-lore');
      this.emitDungeonBanner(toTown ? 'บันไดหินสู่ปราการอัลเดนการ์ด' : 'บันไดหินขึ้นสู่ชั้นบน', 'กด [Enter] หรือปุ่มขึ้นบันไดเพื่อเดินทาง', 'lore', '🪜');
      return;
    }
    if (ch === 'X') {
      const seal = this.getFloorBossSealStatus(this.state.floor);
      if (seal.sealed) {
        if (seal.isPostGame) {
          this.log('🔒 บันไดสู่ห้วงเหวอนันตกาล (B6F) ยังถูกผนึกไว้ด้วยไอพลังมังกรเงา! จงปราบมาลาคอร์ในชั้นนี้ก่อน!', 'log-dmg');
          this.emitDungeonBanner('ผนึกบันไดห้วงเหวอนันตกาล (B6F)', 'ต้องโค่นมังกรเงามาลาคอร์และกอบกู้ตราศักดิ์สิทธิ์ก่อนจึงจะลงไปได้', 'danger', '🔒');
        } else {
          this.log(`🔒 บันไดลงสู่ชั้น B${seal.nextFloor}F ยังถูกผนึกไว้ด้วยพลังผู้พิทักษ์! จงปราบ [${seal.bossName}] ประจำชั้น B${this.state.floor}F ให้สำเร็จก่อน!`, 'log-dmg');
          this.emitDungeonBanner(`ผนึกบันไดลงสู่ชั้น B${seal.nextFloor}F`, `ต้องปราบ [${seal.bossName}] ผู้พิทักษ์ชั้นนี้ก่อนจึงจะลงไปได้`, 'danger', '🔒');
        }
        return;
      }
      this.log('🪜 พบบันไดวนลงสู่ชั้นถัดไป! กดปุ่ม [ลงบันได / Enter] เพื่อลงสู่ชั้นลึก', 'log-lore');
      this.emitDungeonBanner('ปากปล่องบันไดหินลงชั้นลึก', 'กด [Enter] หรือปุ่มลงบันไดเพื่อมุ่งหน้าต่อ', 'lore', '🪜');
      return;
    }
    if (ch === 'Z') {
      this.state.dir = this.rand(0, 3);
      this.log('🌀 แผ่นหินกลไกหมุนคว้าง! ทิศทางของปาร์ตี้ถูกเปลี่ยนโดยไม่รู้ตัว!', 'log-spell');
      this.emitDungeonBanner('กับดักแผ่นหินหมุนทิศ!', 'ทิศทางของปาร์ตี้ถูกหมุนเปลี่ยน โปรดตรวจสอบเข็มทิศ', 'magic', '🌀');
    }

    if (ev) {
      if (ev.type === 'lore') {
        this.log(`📜 [${ev.title}]: ${ev.text}`, 'log-lore');
        this.emitDungeonBanner(ev.title, ev.text, 'lore', '📜');
        return;
      }
      if (ev.type === 'fountain') {
        window.AudioSys.sfx('fountain');
        this.state.party.forEach(h => {
          if (!this.isAlive(h)) return;
          h.hp = Math.min(h.maxHp, h.hp + ev.healHp);
          if (ev.curePoison && h.status === 'POISON') h.status = 'OK';
          if (ev.healMp) {
            for (let t = 0; t < 4; t++) {
              h.mp.mage[t] = h.maxMp.mage[t];
              h.mp.priest[t] = h.maxMp.priest[t];
            }
          }
        });
        if (ev.purifyCorruption) this.purifyCorruption(ev.purifyCorruption);
        this.log(`⛲ [${ev.title}] ${ev.text}`, 'log-heal');
        this.emitDungeonBanner(ev.title, ev.text, 'heal', '⛲');
        return;
      }
      if (ev.type === 'teleporter') {
        window.AudioSys.sfx('secret');
        this.state.x = ev.destX;
        this.state.y = ev.destY;
        this.state.stepsSinceCombat = 2;
        this.revealAround(fId, ev.destX, ev.destY, 1);
        if (this.renderer && this.renderer.snapToState) this.renderer.snapToState(this.state);
        this.log(`✨ ${ev.msg}`, 'log-spell');
        this.emitDungeonBanner('วงเวทเคลื่อนย้ายทำงาน!', ev.msg, 'magic', '✨');
        return;
      }
      if (ev.type === 'wall_switch') {
        this.activateWallSwitch(fId, ev);
        return;
      }
      if (ev.type === 'clue_note') {
        if (!this.state.discoveredClues) this.state.discoveredClues = {};
        const isNew = !this.state.discoveredClues[ev.clueId];
        this.state.discoveredClues[ev.clueId] = true;
        if (ev.id) this.state.completedEvents[ev.id] = true;
        if (isNew) window.AudioSys.sfx('secret');
        this.log(`📜 [${ev.title}]: ${ev.text}`, 'log-lore');
        this.emitDungeonBanner(ev.title, ev.text, 'lore', '📜');
        return;
      }
      if (ev.type === 'hidden_cache') {
        if (!this.state.completedEvents[ev.id] && (!ev.reqClue || this.state.discoveredClues?.[ev.reqClue])) {
          this.log('✨ สัมผัสได้ถึงช่องซ่อนสมบัติลับใต้แผ่นหิน! กดปุ่ม [สำรวจพื้นที่ / F] เพื่อเปิดกรุสมบัติ!', 'log-loot');
          this.emitDungeonBanner('พบจุดซ่อนสมบัติลับ!', 'กดปุ่ม [สำรวจพื้นที่ / F] เพื่อเปิดช่องลับตามเบาะแส', 'gold', '✨');
          return;
        }
      }
      if (ev.type === 'trap_tile' && !this.state.completedEvents[ev.id]) {
        window.AudioSys.sfx('trap');
        const trapDmg = ev.damage || (8 + fId * 5);
        const statusMap = { poison: 'POISON', paralyze: 'PARA', para: 'PARA', silence: 'SILENCE' };
        const mappedStatus = ev.status ? statusMap[ev.status] : null;
        this.state.party.forEach(h => {
          if (!this.isAlive(h)) return;
          this.damageHero(h, trapDmg);
          if (mappedStatus && this.isAlive(h)) {
            this.tryApplyStatusToHero(h, mappedStatus, 0.42);
          }
        });
        this.log(`💥 [${ev.title || 'กับดักพื้นทำงาน!'}] ${ev.text} (สมาชิกได้รับความเสียหาย -${trapDmg} HP!)`, 'log-dmg');
        this.emitDungeonBanner(ev.title || 'กับดักอักขระทำงาน!', `${ev.text} (-${trapDmg} HP)`, 'danger', '⚡');
        if (!this.state.party.some(p => this.isAlive(p))) {
          this.handleTotalPartyWipe();
        }
        return;
      }
      if (ev.type === 'npc') {
        if (this.isDungeonNpcCleared(fId, ev)) {
          return;
        }
        this.state.stepsSinceCombat = 0;
        const npc = window.GAME_DATA.npcs?.[ev.npcId];
        if (npc) {
          this.log(`💬 พบพันธมิตร: [${npc.name}] (${npc.role})`, 'log-lore');
          this.emitDungeonBanner(`พบพันธมิตร: ${npc.name}`, npc.role, 'lore', '💬');
        }
        if (window.UI && window.UI.openNpcModal) window.UI.openNpcModal(ev.npcId);
        return;
      }
      if (ev.type === 'puzzle') {
        this.state.stepsSinceCombat = 0;
        if (!this.state.completedEvents[ev.id]) {
          this.log(`🔮 พบกลไกโบราณ: [${ev.title}]`, 'log-lore');
          this.emitDungeonBanner(`กลไกโบราณ: ${ev.title}`, 'ตรวจสอบรหัสศิลาเพื่อปลดล็อกเส้นทาง', 'magic', '🔮');
          if (window.UI && window.UI.openPuzzleModal) window.UI.openPuzzleModal(ev);
        } else {
          this.log(`✅ [${ev.title}] กลไกนี้ถูกปลดล็อกเรียบร้อยแล้ว`, 'log-sys');
        }
        return;
      }
      if ((ev.type === 'chest_fixed' || ev.type === 'key_chest') && !this.state.completedEvents[ev.id]) {
        this.state.completedEvents[ev.id] = true;
        this.state.stepsSinceCombat = 0;
        if (ev.type === 'key_chest') {
          window.AudioSys.sfx('chest');
          this.addInventoryItem(ev.keyId, true);
          if (ev.bonusItem) this.addInventoryItem(ev.bonusItem, false);
          this.log(`🗝️ ${ev.text}`, 'log-loot');
          this.emitDungeonBanner('ค้นพบกุญแจสำคัญ!', ev.text, 'gold', '🗝️');
        } else {
          this.spawnChest(ev.tier || fId, { bonusItem: ev.bonusItem, title: ev.text });
        }
        return;
      }
      if (ev.type === 'riddle' && !this.state.completedEvents[ev.id]) {
        this.emitDungeonBanner('ศิลาปริศนาโบราณ', ev.title || 'ตอบคำถามศิลาเพื่อรับรางวัล', 'magic', '🗿');
        if (window.UI && window.UI.openRiddleModal) window.UI.openRiddleModal(ev);
        return;
      }
      if (ev.type === 'boss') {
        if (!this.state.completedEvents[ev.id]) {
          this.log(`🔥 ${ev.intro}`, 'log-dmg');
          this.emitDungeonBanner('ศึกตัดสินบอสประจำชั้น!', ev.intro, 'danger', '🔥');
          const groups = [[ev.bossId, 1, 1], ...(ev.guards || [])];
          this.startCombat(groups, { isBoss: true, sourceEvent: ev });
        } else {
          this.state.stepsSinceCombat = 0;
          const bossName = window.GAME_DATA.monsters[ev.bossId]?.name || 'บอสประจำชั้น';
          const rm = this.getBossRematchInfo(ev.id);
          if (rm.ready) {
            this.log(`👻 มีวิญญาณสถิตอยู่ตรงนี้... สัมผัสได้ถึงจิตวิญญาณของ [${bossName}] (ความท้าทาย Lv.${rm.nextLevel}/${rm.maxLevel}) กด [Enter] เพื่อปลุกท้าประลอง`, 'log-lore');
            this.emitDungeonBanner('มีวิญญาณสถิตอยู่ตรงนี้...', `จิตวิญญาณของ ${bossName} (Lv.${rm.nextLevel}/${rm.maxLevel}) — กด [Enter] เพื่อปลุกท้าประลอง`, 'magic', '👻');
          } else {
            this.log(`🕯️ มีวิญญาณสถิตอยู่ตรงนี้... แต่อำนาจของ [${bossName}] ยังอ่อนแรง (ต้องเดินสำรวจเขาวงกตอีก ${rm.cooldownSteps} ก้าว)`, 'log-sys');
            this.emitDungeonBanner('มีวิญญาณสถิตอยู่ตรงนี้...', `วิญญาณของ ${bossName} กำลังก่อตัว — เดินสำรวจเขาวงกตอีก ${rm.cooldownSteps} ก้าว`, 'lore', '🕯️');
          }
        }
        return;
      }
    }

    // Side Quest Exploration Spot Check
    if (this.checkActiveQuestSpotAt(fId, x, y)) {
      return;
    }

    // Random Encounter Roll (with post-event grace steps & Torchlight Stance modifier)
    this.state.stepsSinceCombat = (this.state.stepsSinceCombat || 0) + 1;
    if ((ch === '.' || ch === 'K') && this.state.stepsSinceCombat >= 4) {
      const torchProf = this.getTorchProfile();
      const effEncRate = floorObj.encounterRate * torchProf.encMult;
      if (Math.random() < effEncRate) {
        this.state.stepsSinceCombat = 0;
        const pool = floorObj.encounters;
        const pick = pool[this.rand(0, pool.length - 1)];
        this.startCombat(pick, { isBoss: false });
      }
    }
  }

  searchArea() {
    if (this.state.mode !== 'dungeon') return;
    const fId = this.state.floor;
    if (this.checkActiveQuestSpotAt(fId, this.state.x, this.state.y)) {
      this.notify();
      return;
    }
    const floorObj = window.GAME_DATA.floors[fId];
    const vecs = [{ dx: 0, dy: -1 }, { dx: 1, dy: 0 }, { dx: 0, dy: 1 }, { dx: -1, dy: 0 }];
    const fv = vecs[this.state.dir] || vecs[0];
    const probeCoords = [
      [this.state.x, this.state.y],
      [this.state.x + fv.dx, this.state.y + fv.dy]
    ];

    for (const [px, py] of probeCoords) {
      const pEv = floorObj.events[`${px},${py}`];
      if (!pEv) continue;
      if (pEv.type === 'hidden_cache' && !this.state.completedEvents[pEv.id]) {
        if (pEv.reqClue && !this.state.discoveredClues?.[pEv.reqClue]) {
          if (px === this.state.x && py === this.state.y) {
            window.AudioSys.sfx('click');
            this.log('🔍 แผ่นหินตรงนี้มีร่องรอยกลไกซ่อนอยู่ แต่ยังไม่รู้รหัสเปิด (ต้องค้นหาบันทึกเบาะแสในชั้นนี้ก่อน)', 'log-lore');
            this.notify();
            return;
          }
          continue;
        }
        const rwItems = pEv.rewardItems || [];
        const normalCount = rwItems.filter(id => {
          const t = window.GAME_DATA.items[id]?.type;
          return t !== 'key' && t !== 'quest';
        }).length;
        const maxSlots = this.getMaxBagSlots();
        if (this.getBagCount() + normalCount > maxSlots) {
          this.log(`⚠️ กระเป๋าสัมภาระไม่พอรับสมบัติลับ (${this.getBagCount()}/${maxSlots})! กรุณาเลือกทิ้งไอเทมเพื่อเปิดช่องว่าง`, 'log-dmg');
          this.notify();
          this.triggerBagFullForReward({
            sourceLabel: 'กรุสมบัติลับในเขาวงกต',
            rewardItems: rwItems.map(id => ({ itemId: id, identified: true })),
            neededSlots: normalCount,
            onReady: () => { this.search(); return true; }
          });
          return;
        }
        this.state.completedEvents[pEv.id] = true;
        if (pEv.gold) {
          this.state.gold += pEv.gold;
          this.recordGoldEarned(pEv.gold, false);
        }
        for (const itemId of rwItems) {
          this.addInventoryItem(itemId, true, { countCollect: true });
        }
        window.AudioSys.sfx('chest');
        this.log(pEv.text || '💎 ค้นพบกรุสมบัติลับสำเร็จ!', 'log-loot');
        this.emitDungeonBanner('ค้นพบกรุสมบัติลับ!', pEv.text || 'ได้รับสมบัติที่ซ่อนอยู่ตามบันทึกเบาะแส!', 'gold', '💎');
        this.syncExplorationStats();
        this.checkAchievements();
        this.autoSave('เปิดกรุสมบัติลับ');
        this.notify();
        return;
      }
      if (pEv.type === 'wall_switch' && !(this.state.activatedSwitches?.[pEv.id] || this.state.completedEvents?.[pEv.id])) {
        this.activateWallSwitch(fId, pEv);
        this.notify();
        return;
      }
      if (pEv.type === 'trap_tile' && !this.state.completedEvents[pEv.id]) {
        this.tryDisarmTrapTile(fId, px, py, pEv);
        this.notify();
        return;
      }
    }

    let foundSecret = false;

    for (const [dx, dy] of [[0, 0], [0, -1], [1, 0], [0, 1], [-1, 0]]) {
      const nx = this.state.x + dx;
      const ny = this.state.y + dy;
      if (ny >= 0 && ny < floorObj.grid.length && nx >= 0 && nx < floorObj.grid[0].length) {
        const key = `${fId}:${nx},${ny}`;
        if (floorObj.grid[ny][nx] === 'S' && !this.state.discoveredSecrets[key]) {
          this.state.discoveredSecrets[key] = true;
          this.state.explored[key] = true;
          foundSecret = true;
        }
      }
    }

    if (foundSecret) {
      window.AudioSys.sfx('secret');
      this.log('🔍 ค้นพบกลไกประตูลับในกำแพงหิน! เส้นทางลัดเปิดออกแล้ว!', 'log-loot');
      this.emitDungeonBanner('ค้นพบประตูลับโบราณ!', 'กลไกกำแพงหินเลื่อนเปิดออกแล้ว', 'gold', '🔍');
      this.checkAchievements();
      this.autoSave('ค้นพบทางลับ');
    } else {
      window.AudioSys.sfx('click');
      const dirNames = ['เหนือ (N)', 'ตะวันออก (E)', 'ใต้ (S)', 'ตะวันตก (W)'];
      this.log(`🧭 สำรวจรอบบริเวณ (ชั้น B${fId}F พิกัด X:${this.state.x}, Y:${this.state.y} หันทิศ${dirNames[this.state.dir]}) ไม่พบกลไกซ่อนเร้นเพิ่มเติม`, 'log-sys');
    }
    this.notify();
  }

  getFacingTileInfo() {
    if (!this.state || this.state.mode !== 'dungeon') return null;
    const fId = this.state.floor;
    const floorObj = window.GAME_DATA.floors[fId];
    if (!floorObj) return null;
    const vecs = [{ dx: 0, dy: -1 }, { dx: 1, dy: 0 }, { dx: 0, dy: 1 }, { dx: -1, dy: 0 }];
    const v = vecs[this.state.dir] || vecs[0];
    const fx = this.state.x + v.dx;
    const fy = this.state.y + v.dy;
    if (fy < 0 || fy >= floorObj.grid.length || fx < 0 || fx >= floorObj.grid[0].length) return null;
    const ch = floorObj.grid[fy][fx];
    const tileKey = `${fId}:${fx},${fy}`;
    const rawEv = floorObj.events[`${fx},${fy}`] || null;
    const npcCleared = (rawEv && rawEv.type === 'npc') ? this.isDungeonNpcCleared(fId, rawEv) : false;
    const ev = npcCleared ? null : rawEv;
    return { floorId: fId, x: fx, y: fy, ch, tileKey, ev, npcCleared };
  }

  toggleFacingDoor() {
    const info = this.getFacingTileInfo();
    if (!info) return false;
    if (!this.state.openDoors) this.state.openDoors = {};
    const { floorId, x, y, ch, tileKey, ev } = info;

    if (ev && ev.type === 'wall_switch' && !(this.state.activatedSwitches?.[ev.id] || this.state.completedEvents?.[ev.id])) {
      this.activateWallSwitch(floorId, ev);
      this.notify();
      return true;
    }

    if (ch === 'L' && !this.state.unlockedDoors[tileKey]) {
      this.state.explored[tileKey] = true;
      if (ev && ev.switchGroup) {
        const swProg = this.getSwitchGroupProgress(floorId, ev.switchGroup);
        if (swProg.done) {
          this.state.unlockedDoors[tileKey] = true;
          this.state.openDoors[tileKey] = true;
          this.revealAround(floorId, x, y, 1);
          window.AudioSys.sfx('secret');
          this.log(`🔓 กลไกสวิตช์ครบถ้วน (${swProg.activated}/${swProg.total})! ประตูเหล็กโบราณเบื้องหน้าเปิดออก!`, 'log-loot');
          this.emitDungeonBanner('ปลดล็อกประตูกลไก!', 'สลักสวิตช์ทำงานครบถ้วน เส้นทางเปิดออกแล้ว', 'gold', '🔓');
          this.autoSave('ปลดล็อกประตูกลไก');
        } else {
          window.AudioSys.sfx('bump');
          this.log(`🔒 ประตูกลไกถูกล็อก! ต้องใช้ [${ev.keyName}] (สับสวิตช์แล้ว ${swProg.activated}/${swProg.total})`, 'log-dmg');
          this.emitDungeonBanner('ประตูกลไกถูกล็อก!', `สวิตช์ทำงานแล้ว ${swProg.activated}/${swProg.total} — ${ev.keyName}`, 'danger', '🔒');
        }
      } else if (ev && ev.keyId && this.hasKeyItem(ev.keyId)) {
        this.state.unlockedDoors[tileKey] = true;
        this.state.openDoors[tileKey] = true;
        this.revealAround(floorId, x, y, 1);
        window.AudioSys.sfx('secret');
        this.log(`🗝️ ใช้ [${ev.keyName}] ไขสลักประตูเหล็กโบราณเบื้องหน้าเปิดออก!`, 'log-loot');
        this.emitDungeonBanner('ปลดล็อกประตูเหล็กโบราณ!', `ใช้ [${ev.keyName}] เปิดเส้นทางสำเร็จ`, 'gold', '🗝️');
        this.autoSave('ไขประตูเหล็กโบราณ');
      } else {
        window.AudioSys.sfx('bump');
        this.log(`🔒 ประตูเหล็กถูกล็อกแน่น! ต้องใช้ [${ev ? ev.keyName : 'กุญแจประจำชั้น'}]`, 'log-dmg');
        this.emitDungeonBanner('ประตูเหล็กถูกล็อกแน่น!', `ต้องใช้ [${ev ? ev.keyName : 'กุญแจประจำชั้น'}]`, 'danger', '🔒');
      }
      this.notify();
      return true;
    }

    if (ch === 'D' || (ch === 'L' && this.state.unlockedDoors[tileKey])) {
      const nextOpen = !this.state.openDoors[tileKey];
      this.state.openDoors[tileKey] = nextOpen;
      this.state.explored[tileKey] = true;
      if (nextOpen) this.revealAround(floorId, x, y, 1);
      window.AudioSys.sfx('door');
      this.log(nextOpen ? '🚪 ผลักบานประตูโบราณเปิดออก' : '🚪 ดึงบานประตูปิดลง', 'log-sys');
      this.autoSave('เปิด/ปิดประตู');
      this.notify();
      return true;
    }

    return false;
  }

  useStairs() {
    if (this.state.mode !== 'dungeon') return;
    const floorObj = window.GAME_DATA.floors[this.state.floor];
    const ch = floorObj.grid[this.state.y][this.state.x];
    if (ch === 'U' && floorObj.stairsUp) {
      if (floorObj.stairsUp.toFloor === 0) {
        window.AudioSys.sfx('stairs');
        this.returnToTown();
      } else {
        this.state.floor = floorObj.stairsUp.toFloor;
        this.state.x = floorObj.stairsUp.destX;
        this.state.y = floorObj.stairsUp.destY;
        this.state.dir = this.findOpenDirAt(this.state.floor, this.state.x, this.state.y, 3);
        this.state.stepsSinceCombat = 2;
        this.revealAround(this.state.floor, this.state.x, this.state.y, 1);
        if (this.renderer && this.renderer.snapToState) this.renderer.snapToState(this.state);
        window.AudioSys.sfx('stairs');
        this.log(`🪜 เดินขึ้นสู่ ${window.GAME_DATA.floors[this.state.floor].name}`, 'log-lore');
        this.emitDungeonBanner(window.GAME_DATA.floors[this.state.floor].name, 'เดินทางกลับขึ้นสู่ชั้นบน', 'lore', '🪜');
        this.autoSave(`ขึ้นสู่ชั้น B${this.state.floor}F`);
        this.notify();
      }
    } else if (ch === 'X' && floorObj.stairsDown) {
      const seal = this.getFloorBossSealStatus(this.state.floor);
      if (seal.sealed) {
        window.AudioSys.sfx('bump');
        if (seal.isPostGame) {
          this.log('🔒 ผนึกสู่ห้วงเหวอนันตกาล (B6F) ยังไม่เปิดออก! ต้องโค่นมังกรเงามาลาคอร์และกอบกู้ตราศักดิ์สิทธิ์ก่อน!', 'log-dmg');
          this.emitDungeonBanner('ผนึกห้วงเหวอนันตกาลยังปิดตาย!', 'จงปราบมังกรเงามาลาคอร์ในชั้น B5F ให้สำเร็จก่อน', 'danger', '🔒');
        } else {
          this.log(`🔒 ผนึกบันไดลงสู่ชั้น B${seal.nextFloor}F ยังไม่เปิดออก! จงปราบ [${seal.bossName}] ประจำชั้น B${this.state.floor}F ให้สำเร็จก่อน!`, 'log-dmg');
          this.emitDungeonBanner(`ผนึกบันไดลงชั้น B${seal.nextFloor}F ยังปิดตาย!`, `จงปราบ [${seal.bossName}] ผู้พิทักษ์ชั้น B${this.state.floor}F ให้สำเร็จก่อน`, 'danger', '🔒');
        }
        this.notify();
        return;
      }
      const nextF = floorObj.stairsDown.toFloor;
      const firstTime = nextF > this.state.maxFloorReached;
      this.state.floor = nextF;
      this.state.maxFloorReached = Math.max(this.state.maxFloorReached, nextF);
      this.state.x = floorObj.stairsDown.destX;
      this.state.y = floorObj.stairsDown.destY;
      this.state.dir = this.findOpenDirAt(nextF, this.state.x, this.state.y, 2);
      this.state.stepsSinceCombat = 2;
      this.revealAround(nextF, this.state.x, this.state.y, 1);
      if (this.renderer && this.renderer.snapToState) this.renderer.snapToState(this.state);
      window.AudioSys.sfx('stairs');
      if (firstTime) setTimeout(() => window.AudioSys.sfx('secret'), 220);
      this.log(`🪜 ก้าวลงสู่ ${window.GAME_DATA.floors[nextF].name}!${firstTime ? ` (ปลดล็อกทางลัด B${nextF}F, สินค้าใหม่, เสบียงหอบัญชาการ และภารกิจย่อยใหม่ที่กระดานคำร้อง!)` : ''}`, 'log-loot');
      this.emitDungeonBanner(window.GAME_DATA.floors[nextF].name, firstTime ? 'ค้นพบชั้นใหม่! ปลดล็อกทางลัด สินค้า เสบียง และภารกิจใหม่ที่ปราการ!' : 'ก้าวเข้าสู่ความมืดของเขาวงกตชั้นลึก', firstTime ? 'gold' : 'lore', '🪜');
      this.checkAchievements();
      this.autoSave(`ลงสู่ชั้น B${nextF}F`);
      this.notify();
    } else {
      this.log('ไม่มีบันไดในตำแหน่งที่ยืนอยู่', 'log-sys');
    }
  }

  getFloorBossSealStatus(floorId) {
    const floorObj = window.GAME_DATA.floors?.[floorId];
    if (!floorObj || !floorObj.stairsDown) return { sealed: false };
    const nextFloor = floorObj.stairsDown.toFloor;
    if (floorObj.stairsDown.reqPostGame) {
      const cleared = !!(this.state.victoryAchieved || this.state.gameCleared);
      return { sealed: !cleared, isPostGame: true, nextFloor, bossName: 'มังกรเงาบรรพกาล มาลาคอร์' };
    }
    const bossEntry = Object.entries(floorObj.events || {}).find(([, ev]) => ev && ev.type === 'boss');
    if (!bossEntry) return { sealed: false, nextFloor };
    const [, bossEv] = bossEntry;
    const defeated = !!this.state.completedEvents?.[bossEv.id];
    const bossTmpl = window.GAME_DATA.monsters?.[bossEv.bossId];
    const bossName = bossTmpl?.name || `ผู้พิทักษ์ชั้น B${floorId}F`;
    return { sealed: !defeated, isPostGame: false, nextFloor, bossName, bossEventId: bossEv.id };
  }

  // ==========================================================================
  // PHASE-BASED TACTICAL COMBAT ENGINE
  // ==========================================================================
  startCombat(groupSpecs, opts = {}) {
    this.clearDungeonBanner();
    const rematchLv = opts.isShadowRematch ? Math.max(1, Math.min(this.getBossRematchMaxLevel(), Number(opts.rematchLevel) || 1)) : 0;
    const groups = groupSpecs.map((spec, idx) => {
      const [mId, minC, maxC] = spec;
      const baseTmpl = window.GAME_DATA.monsters[mId];
      let tmpl = baseTmpl;
      if (rematchLv > 0 && baseTmpl) {
        const isMainBoss = idx === 0 || !!baseTmpl.boss;
        const hpMult = isMainBoss ? (1 + rematchLv * 0.22) : (1 + rematchLv * 0.14);
        const atkMult = isMainBoss ? (1 + rematchLv * 0.12) : (1 + rematchLv * 0.08);
        const rewardMult = 1 + rematchLv * 0.25;
        const acBonus = isMainBoss ? Math.floor(rematchLv / 2) : Math.floor(rematchLv / 3);
        tmpl = {
          ...baseTmpl,
          name: isMainBoss ? `${baseTmpl.name} [วิญญาณ Lv.${rematchLv}]` : baseTmpl.name,
          hp: Math.round(baseTmpl.hp * hpMult),
          atk: Math.round(baseTmpl.atk * atkMult),
          ac: (baseTmpl.ac ?? 5) - acBonus,
          exp: Math.round((baseTmpl.exp || 0) * rewardMult),
          gold: Math.round((baseTmpl.gold || 0) * rewardMult),
          special: baseTmpl.special ? {
            ...baseTmpl.special,
            power: baseTmpl.special.power ? Math.round(baseTmpl.special.power * atkMult) : baseTmpl.special.power,
            chance: Math.min(0.75, (baseTmpl.special.chance || 0.35) + (isMainBoss ? rematchLv * 0.02 : rematchLv * 0.01))
          } : undefined
        };
      }
      const count = this.rand(minC, maxC);
      const units = [];
      for (let i = 0; i < count; i++) {
        units.push({ hp: tmpl.hp, maxHp: tmpl.hp, status: 'OK', acMod: 0 });
      }
      const pb = baseTmpl?.partBreak;
      const partHp = pb ? Math.round(pb.hp * (rematchLv > 0 ? (1 + rematchLv * 0.18) : 1)) : 0;
      const part = pb ? {
        name: pb.name,
        hp: partHp,
        maxHp: partHp,
        broken: false,
        dropItem: pb.dropItem,
        dropChance: pb.dropChance ?? 1.0,
        acPenalty: pb.acPenalty || 3,
        weakenSpecial: pb.weakenSpecial || 0.55,
        breakMsg: pb.breakMsg || ''
      } : null;
      this.recordMonsterEncounter(mId, count, 0);
      return { idx, id: mId, tmpl, row: tmpl.row || 'front', units, part };
    });

    this.state.party.forEach(h => {
      h.combatAcMod = 0;
      h.parrying = false;
    });

    this.state.mode = 'combat';
    this.state.combat = {
      groups,
      cmdQueue: [],
      activeSlot: this.findNextCommandableSlot(0),
      partyAcBuff: 0,
      partyMagicShield: 0,
      focusPartBreak: false,
      resolving: false,
      isBoss: !!opts.isBoss,
      isShadowRematch: !!opts.isShadowRematch,
      rematchEventId: opts.rematchEventId || null,
      rematchLevel: rematchLv,
      sourceEvent: opts.sourceEvent || null,
      questSpotReward: opts.questSpotReward || null
    };

    window.AudioSys.playBGM(opts.isBoss ? 'boss' : 'battle');
    const names = groups.map(g => `${g.tmpl.name} x${g.units.length}`).join(', ');
    this.log(`⚔️ ศัตรูปรากฏตัว: ${names}!`, 'log-dmg');
    this.notify();
  }

  findNextCommandableSlot(fromIdx) {
    for (let i = fromIdx; i < this.state.party.length; i++) {
      if (this.canAct(this.state.party[i])) return i;
    }
    return -1;
  }

  togglePartBreakFocus() {
    const c = this.state?.combat;
    if (!c || c.resolving) return;
    c.focusPartBreak = !c.focusPartBreak;
    window.AudioSys.sfx('click');
    this.notify();
  }

  applyPartDamage(group, rawDmg, mult = 1.0) {
    if (!group || !group.part || group.part.broken || rawDmg <= 0) return false;
    const pDmg = Math.max(1, Math.round(rawDmg * mult));
    group.part.hp = Math.max(0, group.part.hp - pDmg);
    if (group.part.hp <= 0) {
      group.part.broken = true;
      group.units.forEach(u => { u.acMod = (u.acMod || 0) + group.part.acPenalty; });
      if (!this.state.stats) this.state.stats = this.createDefaultStats();
      this.state.stats.partsBroken = (this.state.stats.partsBroken || 0) + 1;
      window.AudioSys.sfx('crit');
      const msg = group.part.breakMsg || `💥 ทำลายชิ้นส่วน [${group.part.name}] ของ ${group.tmpl.name} สำเร็จ!`;
      this.log(`${msg} (เกราะลดลง -${group.part.acPenalty} และท่าพิเศษอ่อนแรงลง!)`, 'log-loot');
      return true;
    }
    return false;
  }

  queueHeroAction(action) {
    const c = this.state.combat;
    if (!c || c.resolving) return;
    const h = this.state.party[c.activeSlot];
    if (!h) return;

    if (action.type === 'skill') {
      if ((h.skillCd || 0) > 0) {
        window.AudioSys.sfx('bump');
        this.log(`⚠️ สกิลอาชีพหลักของ ${h.name} ยังติดคูลดาวน์อีก ${h.skillCd} เทิร์น!`, 'log-dmg');
        return;
      }
      const wChk = this.checkHeroSkillWeapon(h, h.classId);
      if (!wChk.ok) {
        window.AudioSys.sfx('bump');
        this.log(`⚠️ [${wChk.skill?.name || 'สกิล'}] ต้องถืออาวุธประเภท [${wChk.reqLabel}] จึงจะใช้งานได้!`, 'log-dmg');
        this.notify();
        return;
      }
    } else if (action.type === 'sub_skill') {
      if (!h.subClassId) return;
      if ((h.subSkillCd || 0) > 0) {
        window.AudioSys.sfx('bump');
        this.log(`⚠️ สกิลอาชีพรองของ ${h.name} ยังติดคูลดาวน์อีก ${h.subSkillCd} เทิร์น!`, 'log-dmg');
        return;
      }
      const wChk = this.checkHeroSkillWeapon(h, h.subClassId);
      if (!wChk.ok) {
        window.AudioSys.sfx('bump');
        this.log(`⚠️ [${wChk.skill?.name || 'สกิลอาชีพรอง'}] ต้องถืออาวุธประเภท [${wChk.reqLabel}] จึงจะใช้งานได้!`, 'log-dmg');
        this.notify();
        return;
      }
    }

    c.cmdQueue.push({ slot: c.activeSlot, focusPart: !!c.focusPartBreak, ...action });
    window.AudioSys.sfx('click');

    const nextSlot = this.findNextCommandableSlot(c.activeSlot + 1);
    if (nextSlot === -1) {
      this.resolveCombatRound();
    } else {
      c.activeSlot = nextSlot;
      this.notify();
    }
  }

  undoLastQueuedAction() {
    const c = this.state.combat;
    if (!c || c.resolving || c.cmdQueue.length === 0) return;
    const last = c.cmdQueue.pop();
    c.activeSlot = last.slot;
    window.AudioSys.sfx('click');
    this.notify();
  }

  autoQueueRound() {
    const c = this.state.combat;
    if (!c || c.resolving) return;
    c.cmdQueue = [];
    for (let i = 0; i < this.state.party.length; i++) {
      const h = this.state.party[i];
      if (!this.canAct(h)) continue;
      const eff = this.getEffStats(h);
      const targetGroup = c.groups.findIndex(g => g.units.some(u => u.hp > 0));
      if (i < 3 || eff.range === 'long') {
        c.cmdQueue.push({ slot: i, type: 'attack', groupIdx: Math.max(0, targetGroup) });
      } else if (h.spells.includes('IGNIS') && h.mp.mage[0] > 0 && h.status !== 'SILENCE') {
        c.cmdQueue.push({ slot: i, type: 'spell', spellId: 'IGNIS', groupIdx: Math.max(0, targetGroup) });
      } else {
        c.cmdQueue.push({ slot: i, type: 'parry' });
      }
    }
    this.resolveCombatRound();
  }

  sleep(ms) {
    return new Promise(res => setTimeout(res, ms));
  }

  async resolveCombatRound() {
    const c = this.state.combat;
    if (!c) return;
    c.resolving = true;
    this.notify();

    // Set parry flags immediately at start of round
    for (const cmd of c.cmdQueue) {
      if (cmd.type === 'parry') {
        const h = this.state.party[cmd.slot];
        if (this.canAct(h)) h.parrying = true;
      }
    }

    // Build initiative actors
    const actors = [];
    for (const cmd of c.cmdQueue) {
      const h = this.state.party[cmd.slot];
      if (!this.isAlive(h)) continue;
      const eff = this.getEffStats(h);
      actors.push({ kind: 'hero', slot: cmd.slot, cmd, init: eff.agi + this.rand(1, 10) });
    }
    c.groups.forEach((g, gIdx) => {
      g.units.forEach((u, uIdx) => {
        if (u.hp > 0) {
          actors.push({ kind: 'monster', gIdx, uIdx, init: 9 + this.rand(1, 10) });
        }
      });
    });

    actors.sort((a, b) => b.init - a.init);

    const actedCmds = [];
    const triggeredCombos = new Set();

    for (const act of actors) {
      if (!this.state.combat) return;
      if (this.checkAllMonstersDefeated() || !this.state.party.some(h => this.isAlive(h))) break;

      if (act.kind === 'hero') {
        const res = await this.executeHeroCombatTurn(act.slot, act.cmd);
        if (res === 'escaped') return;
        if (res === 'acted') {
          actedCmds.push(act.cmd);
          await this.checkAndExecuteSecretCombos(actedCmds, triggeredCombos);
        }
      } else {
        await this.executeMonsterCombatTurn(act.gIdx, act.uIdx);
      }
      this.notify();
      await this.sleep(210);
    }

    // End of round poison & sleep recovery & cooldown tick
    for (const h of this.state.party) {
      h.parrying = false;
      if (h.skillCd > 0) h.skillCd -= 1;
      if (h.subSkillCd > 0) h.subSkillCd -= 1;
      if (!this.isAlive(h)) continue;
      if (h.status === 'POISON') {
        const pDmg = Math.max(2, Math.floor(h.maxHp * 0.06));
        h.hp = Math.max(0, h.hp - pDmg);
        this.log(`☠️ พิษกัดกิน ${h.name} เสีย ${pDmg} HP`, 'log-dmg');
        if (h.hp <= 0) { h.status = 'DEAD'; this.log(`💀 ${h.name} สิ้นสติลง!`, 'log-dmg'); }
      } else if (h.status === 'SLEEP' && Math.random() < 0.35) {
        h.status = 'OK';
        this.log(`✨ ${h.name} ตื่นจากมนตร์นิทรา!`, 'log-heal');
      }
    }

    // Monster sleep recovery
    c.groups.forEach(g => g.units.forEach(u => {
      if (u.hp > 0 && u.status === 'SLEEP' && Math.random() < 0.28) u.status = 'OK';
    }));

    if (this.checkAllMonstersDefeated()) {
      this.finishCombatVictory();
      return;
    }
    if (!this.state.party.some(h => this.isAlive(h))) {
      this.handleTotalPartyWipe();
      return;
    }

    // Next round setup
    c.cmdQueue = [];
    c.activeSlot = this.findNextCommandableSlot(0);
    c.resolving = false;

    if (c.activeSlot === -1) {
      await this.sleep(350);
      this.resolveCombatRound();
      return;
    }
    this.notify();
  }

  getCommandSkillMeta(cmd) {
    if (!cmd || (cmd.type !== 'skill' && cmd.type !== 'sub_skill')) return null;
    const h = this.state.party[cmd.slot];
    if (!h) return null;
    const clsId = cmd.type === 'sub_skill' ? h.subClassId : h.classId;
    const cls = window.GAME_DATA.classes?.[clsId];
    return cls?.skill ? { hero: h, clsId, skill: cls.skill } : null;
  }

  async checkAndExecuteSecretCombos(actedCmds, triggeredCombos) {
    const c = this.state?.combat;
    if (!c || actedCmds.length < 2) return;
    const combos = window.GAME_DATA?.secretCombos || [];
    const physSkillTypes = ['single_phys', 'group_phys', 'backstab', 'shadow_crit', 'holy_smite'];

    for (const combo of combos) {
      if (triggeredCombos.has(combo.id)) continue;
      if (combo.type !== 'party_guard' && this.checkAllMonstersDefeated()) continue;

      let pair = null;
      if (combo.id === 'combo_spellblade_storm') {
        const frontPhys = actedCmds.find(x => x.slot < 3 && physSkillTypes.includes(this.getCommandSkillMeta(x)?.skill.type));
        const backFire = actedCmds.find(x => x.slot >= 3 && x.type === 'spell' && ['IGNIS', 'PYRA', 'INFERNO'].includes(x.spellId));
        if (frontPhys && backFire && frontPhys.slot !== backFire.slot) pair = [frontPhys, backFire];
      } else if (combo.id === 'combo_holy_judgement') {
        const frontKnight = actedCmds.find(x => {
          if (x.slot >= 3) return false;
          const meta = this.getCommandSkillMeta(x);
          if (!meta || !physSkillTypes.includes(meta.skill.type)) return false;
          const h = meta.hero;
          return ['lord', 'fighter'].includes(h.classId) || ['lord', 'fighter'].includes(h.subClassId);
        });
        const backHoly = actedCmds.find(x => {
          if (x.slot < 3) return false;
          if (x.type === 'spell' && x.spellId === 'SOLARIS') return true;
          return this.getCommandSkillMeta(x)?.skill.type === 'turn_undead';
        });
        if (frontKnight && backHoly && frontKnight.slot !== backHoly.slot) pair = [frontKnight, backHoly];
      } else if (combo.id === 'combo_shadow_pin') {
        const backBow = actedCmds.find(x => {
          if (x.slot < 3) return false;
          const h = this.state.party[x.slot];
          return h && this.getHeroWeaponCategory(h) === 'bow' && (x.type === 'attack' || x.type === 'skill' || x.type === 'sub_skill');
        });
        const rogueStrike = actedCmds.find(x => {
          const meta = this.getCommandSkillMeta(x);
          return meta && ['backstab', 'shadow_crit'].includes(meta.skill.type);
        });
        if (backBow && rogueStrike && backBow.slot !== rogueStrike.slot) pair = [backBow, rogueStrike];
      } else if (combo.id === 'combo_aegis_phalanx') {
        const frontGuard = actedCmds.find(x => x.slot < 3 && x.type === 'parry');
        const backWard = actedCmds.find(x => x.slot >= 3 && x.type === 'spell' && ['BENEDICT', 'AEGIS', 'BASTION'].includes(x.spellId));
        if (frontGuard && backWard && frontGuard.slot !== backWard.slot) pair = [frontGuard, backWard];
      } else if (combo.id === 'combo_elemental_cataclysm') {
        const fulgurCmd = actedCmds.find(x => x.type === 'spell' && x.spellId === 'FULGUR');
        const glaciesCmd = actedCmds.find(x => x.type === 'spell' && x.spellId === 'GLACIES' && (!fulgurCmd || x.slot !== fulgurCmd.slot));
        if (fulgurCmd && glaciesCmd) pair = [fulgurCmd, glaciesCmd];
      } else if (combo.id === 'combo_iaijutsu_eclipse') {
        const iaiCmd = actedCmds.find(x => this.getCommandSkillMeta(x)?.skill.type === 'group_phys');
        const partnerCmd = actedCmds.find(x => {
          if (!iaiCmd || x.slot === iaiCmd.slot) return false;
          const meta = this.getCommandSkillMeta(x);
          if (!meta || !physSkillTypes.includes(meta.skill.type)) return false;
          const h = meta.hero;
          return ['ninja', 'fighter'].includes(h.classId) || ['ninja', 'fighter'].includes(h.subClassId);
        });
        if (iaiCmd && partnerCmd) pair = [iaiCmd, partnerCmd];
      }

      if (!pair) continue;
      const hA = this.state.party[pair[0].slot];
      const hB = this.state.party[pair[1].slot];
      if (!this.isAlive(hA) || !this.isAlive(hB)) continue;

      triggeredCombos.add(combo.id);
      if (!this.state.discoveredCombos) this.state.discoveredCombos = {};
      const isFirstDiscovery = !this.state.discoveredCombos[combo.id];
      this.state.discoveredCombos[combo.id] = true;

      await this.sleep(160);
      const effA = this.getEffStats(hA);
      const effB = this.getEffStats(hB);
      const prefGroupIdx = pair[1].groupIdx ?? pair[0].groupIdx ?? 0;

      if (combo.type === 'aoe_fire') {
        const tgt = this.pickLivingMonsterUnit(prefGroupIdx);
        if (!tgt) continue;
        window.AudioSys.sfx('fire');
        this.triggerCombatVfx('inferno', { groupIdx: tgt.group.idx, scale: 1.38, isCrit: true });
        if (window.UI) window.UI.shakeMonsterGroup(tgt.group.idx);
        let sum = 0;
        tgt.group.units.forEach(u => {
          if (u.hp > 0) {
            const dmg = Math.max(18, Math.round((effA.atk + effB.int * 1.45 + this.rand(12, 24)) * (combo.powerMult || 0.75)));
            u.hp = Math.max(0, u.hp - dmg);
            sum += dmg;
          }
        });
        this.applyPartDamage(tgt.group, sum, 0.85);
        this.log(`🌟 ท่าประสานลับ [${combo.name}] (${hA.name.split(' ')[0]} × ${hB.name.split(' ')[0]}) ระเบิดพายุศาสตราอัคคีใส่ ${tgt.group.tmpl.name} รวม ${sum} ดาเมจ!!`, 'log-loot');
      } else if (combo.type === 'holy_burst') {
        const tgt = this.pickLivingMonsterUnit(prefGroupIdx);
        if (!tgt) continue;
        window.AudioSys.sfx('heal');
        this.triggerCombatVfx('solaris', { groupIdx: tgt.group.idx, scale: 1.4, isCrit: true });
        if (window.UI) window.UI.shakeMonsterGroup(tgt.group.idx);
        const undeadMult = (tgt.group.tmpl.undead || tgt.group.tmpl.raceTag === 'undead') ? 1.6 : 1.0;
        let sum = 0;
        tgt.group.units.forEach(u => {
          if (u.hp > 0) {
            const dmg = Math.max(20, Math.round((effA.atk + effB.pie * 1.5 + this.rand(14, 26)) * (combo.powerMult || 0.8) * undeadMult));
            u.hp = Math.max(0, u.hp - dmg);
            sum += dmg;
          }
        });
        const healAmt = (combo.partyHeal || 18) + Math.floor(effB.pie * 0.45);
        this.state.party.forEach(p => { if (this.isAlive(p)) p.hp = Math.min(p.maxHp, p.hp + healAmt); });
        this.applyPartDamage(tgt.group, sum, 0.85);
        this.log(`🌟 ท่าประสานลับ [${combo.name}] (${hA.name.split(' ')[0]} × ${hB.name.split(' ')[0]}) ชำระล้าง ${tgt.group.tmpl.name} รวม ${sum} ดาเมจ และฟื้นฟูทั้งปาร์ตี้ +${healAmt} HP!!`, 'log-heal');
      } else if (combo.type === 'crit_pierce') {
        const tgt = this.pickLivingMonsterUnit(prefGroupIdx);
        if (!tgt) continue;
        window.AudioSys.sfx('crit');
        this.triggerCombatVfx('twin_slash', { groupIdx: tgt.group.idx, color: '#e056fd', scale: 1.38, isCrit: true });
        if (window.UI) window.UI.shakeMonsterGroup(tgt.group.idx);
        const dmg = Math.max(24, Math.round((effA.atk + effB.atk + this.rand(16, 28)) * (combo.powerMult || 0.95)));
        tgt.unit.hp = Math.max(0, tgt.unit.hp - dmg);
        this.applyPartDamage(tgt.group, dmg, combo.partMult || 1.5);
        this.log(`🌟 ท่าประสานลับ [${combo.name}] (${hA.name.split(' ')[0]} × ${hB.name.split(' ')[0]}) ศรตรึงเงาเปิดช่องให้เชือดจุดตาย ${tgt.group.tmpl.name} ${dmg} ดาเมจทะลุเกราะ!!`, 'log-loot');
      } else if (combo.type === 'party_guard') {
        window.AudioSys.sfx('heal');
        this.triggerCombatVfx('shield_buff', { targetParty: true, color: '#ffeaa7', scale: 1.32 });
        const acGain = combo.acBonus || 2;
        const fHeal = (combo.frontHeal || 22) + Math.floor(effB.pie * 0.5);
        c.partyAcBuff = Math.min(10, c.partyAcBuff + acGain);
        c.partyMagicShield = Math.max(c.partyMagicShield || 0, 0.35);
        this.state.party.slice(0, 3).forEach(p => { if (this.isAlive(p)) p.hp = Math.min(p.maxHp, p.hp + fHeal); });
        this.log(`🌟 ท่าประสานลับ [${combo.name}] (${hA.name.split(' ')[0]} × ${hB.name.split(' ')[0]}) กางค่ายกลโล่ดารา AC ปาร์ตี้ -${acGain} และฟื้นฟูแนวหน้า +${fHeal} HP!!`, 'log-heal');
      } else if (combo.type === 'all_storm') {
        window.AudioSys.sfx('fire');
        this.triggerCombatVfx('astralis', { allGroups: true, scale: 1.45, isCrit: true });
        let total = 0;
        c.groups.forEach(g => {
          if (window.UI) window.UI.shakeMonsterGroup(g.idx);
          let gSum = 0;
          g.units.forEach(u => {
            if (u.hp > 0) {
              const dmg = Math.max(24, Math.round((effA.int + effB.int + this.rand(22, 38)) * (combo.powerMult || 0.85)));
              u.hp = Math.max(0, u.hp - dmg);
              total += dmg;
              gSum += dmg;
            }
          });
          if (gSum > 0) this.applyPartDamage(g, gSum, 0.75);
        });
        this.log(`🌟 ท่าประสานลับ [${combo.name}] (${hA.name.split(' ')[0]} × ${hB.name.split(' ')[0]}) ระเบิดมหาพายุสายฟ้าน้ำแข็งกวาดทุกกลุ่มรวม ${total} ดาเมจ!!`, 'log-spell');
      } else if (combo.type === 'cross_slash') {
        const tgt = this.pickLivingMonsterUnit(prefGroupIdx);
        if (!tgt) continue;
        window.AudioSys.sfx('crit');
        this.triggerCombatVfx('twin_slash', { groupIdx: tgt.group.idx, color: '#dfe6e9', scale: 1.44, isCrit: true });
        if (window.UI) window.UI.shakeMonsterGroup(tgt.group.idx);
        let sum = 0;
        tgt.group.units.forEach(u => {
          if (u.hp > 0) {
            const dmg = Math.max(20, Math.round((effA.atk + effB.atk + this.rand(12, 24)) * (combo.powerMult || 0.90)));
            u.hp = Math.max(0, u.hp - dmg);
            sum += dmg;
          }
        });
        this.applyPartDamage(tgt.group, sum, 1.15);
        this.log(`🌟 ท่าประสานลับ [${combo.name}] (${hA.name.split(' ')[0]} × ${hB.name.split(' ')[0]}) เพลงดาบกากบาทผ่าจันทรากวาดกลุ่ม ${tgt.group.tmpl.name} รวม ${sum} ดาเมจ!!`, 'log-loot');
      }

      if (isFirstDiscovery) {
        this.log(`📖 ค้นพบท่าประสานลับใหม่! บันทึก [${combo.name}] ลงในสารานุกรมเรียบร้อยแล้ว!`, 'log-lore');
      }
      this.notify();
    }
  }

  pickLivingMonsterUnit(groupIdx) {
    const c = this.state.combat;
    let g = c.groups[groupIdx];
    if (!g || !g.units.some(u => u.hp > 0)) {
      g = c.groups.find(gr => gr.units.some(u => u.hp > 0));
    }
    if (!g) return null;
    const living = g.units.filter(u => u.hp > 0);
    return { group: g, unit: living[0] };
  }

  async executeHeroCombatTurn(slot, cmd) {
    const h = this.state.party[slot];
    if (!this.canAct(h)) return false;
    const eff = this.getEffStats(h);
    const c = this.state.combat;

    if (cmd.type === 'parry') {
      this.log(`🛡️ ${h.name} ยกอาวุธตั้งรับอย่างรัดกุม`, 'log-sys');
      return 'acted';
    }

    const corr = this.getCorruptionEffects();
    if (corr.hesitateChance > 0 && cmd.type !== 'item' && cmd.type !== 'run' && Math.random() < corr.hesitateChance) {
      window.AudioSys.sfx('trap');
      this.log(`🟣 ไอหมอกอเวจีปั่นป่วนจิตใจ! ${h.name} ชะงักงันเสียจังหวะในเทิร์นนี้! (ไอหมอก ${corr.level}%)`, 'log-dmg');
      return false;
    }

    if (cmd.type === 'run') {
      if (c.isBoss) {
        this.log('⚠️ ไม่สามารถถอยหนีจากการต่อสู้ระดับบอสได้!', 'log-dmg');
        return false;
      }
      const livingParty = this.state.party.filter(p => this.isAlive(p));
      const avgPartyLv = livingParty.reduce((s, p) => s + (p.level || 1), 0) / Math.max(1, livingParty.length);
      const avgPartyAgi = livingParty.reduce((s, p) => s + this.getEffStats(p).agi, 0) / Math.max(1, livingParty.length);

      let enemyCount = 0;
      let sumEnemyLv = 0;
      let sumEnemyAgi = 0;
      c.groups.forEach(g => {
        const aliveUnits = g.units.filter(u => u.hp > 0).length;
        if (aliveUnits > 0) {
          const eTier = g.tmpl.lootTier || this.state.floor || 1;
          const eLv = eTier * 2;
          const eAgi = 8 + eTier * 2.2 + Math.max(0, 8 - (g.tmpl.ac ?? 6)) * 0.8;
          enemyCount += aliveUnits;
          sumEnemyLv += eLv * aliveUnits;
          sumEnemyAgi += eAgi * aliveUnits;
        }
      });
      const avgEnemyLv = enemyCount > 0 ? (sumEnemyLv / enemyCount) : 2;
      const avgEnemyAgi = enemyCount > 0 ? (sumEnemyAgi / enemyCount) : 10;

      const rawChance = 0.58 + (avgPartyLv - avgEnemyLv) * 0.03 + (avgPartyAgi - avgEnemyAgi) * 0.018 + (eff.agi - avgPartyAgi) * 0.008;
      const chance = Math.max(0.25, Math.min(0.88, rawChance));
      const pct = Math.round(chance * 100);

      if (Math.random() < chance) {
        window.AudioSys.sfx('step');
        this.state.mode = 'dungeon';
        this.state.combat = null;
        this.state.stepsSinceCombat = 0;
        window.AudioSys.playBGM('dungeon');
        this.log(`🏃 ${h.name} นำทีมฉากหลบหนีออกจากวงล้อมศัตรูได้สำเร็จ! (โอกาสสำเร็จ ${pct}%)`, 'log-sys');
        this.notify();
        return 'escaped';
      }
      this.log(`🏃 ${h.name} พยายามนำทีมถอยหนีแต่ถูกศัตรูสกัดไว้! (โอกาสสำเร็จ ${pct}%)`, 'log-dmg');
      return false;
    }

    if (cmd.type === 'attack') {
      const tgt = this.pickLivingMonsterUnit(cmd.groupIdx ?? 0);
      if (!tgt) return false;
      const rowPenalty = (slot >= 3 && eff.range !== 'long') ? 0.52 : 1.0;
      const hasActivePart = !!(tgt.group.part && !tgt.group.part.broken);
      const aimPart = !!(cmd.focusPart && hasActivePart);
      const hpFocusMult = aimPart ? 0.84 : 1.0;
      const slayerMult = this.getWeaponSlayerMultiplier(h, tgt.group.tmpl);
      const hitEdge = Math.floor(eff.hit * 0.14);
      let totalDmg = 0;
      let crits = 0;

      for (let sw = 0; sw < eff.swings; sw++) {
        const targetUnit = tgt.group.units.find(u => u.hp > 0);
        if (!targetUnit) break;
        const sleepMult = targetUnit.status === 'SLEEP' ? 1.85 : 1.0;
        const isCrit = Math.random() * 100 < eff.crit;
        if (isCrit) crits++;
        const raw = (eff.atk + hitEdge + this.rand(1, 7)) * rowPenalty * sleepMult * hpFocusMult * slayerMult * (isCrit ? 1.75 : 1.0);
        const def = Math.max(0, (10 - (tgt.group.tmpl.ac + targetUnit.acMod)) * 1.3);
        const dmg = Math.max(2, Math.round(raw - def));
        targetUnit.hp = Math.max(0, targetUnit.hp - dmg);
        if (targetUnit.status === 'SLEEP') targetUnit.status = 'OK';
        totalDmg += dmg;
      }
      const wVfx = this.getHeroWeaponVfxSpec(h);
      window.AudioSys.sfx(crits > 0 ? 'crit' : 'slash');
      this.triggerCombatVfx(wVfx.type, {
        groupIdx: tgt.group.idx,
        color: wVfx.color,
        isCrit: crits > 0,
        scale: crits > 0 ? 1.18 : 1.0
      });
      if (window.UI) window.UI.shakeMonsterGroup(tgt.group.idx);
      this.log(`⚔️ ${h.name} ${aimPart ? '🎯เล็งจุดอ่อน ' : 'โจมตี '}${tgt.group.tmpl.name} ${eff.swings > 1 ? `(${eff.swings} คอมโบ) ` : ''}${slayerMult > 1.01 ? '⚜️ชนะทางเผ่า! ' : ''}${crits > 0 ? '💥CRITICAL! ' : ''}ทำดาเมจ ${totalDmg}!`, 'log-loot');
      if (hasActivePart) {
        const pbFactor = (aimPart ? 1.75 : 0.65) * (1 + (eff.partBreakBonus || 0) / 100);
        this.applyPartDamage(tgt.group, totalDmg, pbFactor);
      }
      return 'acted';
    }

    if (cmd.type === 'skill' || cmd.type === 'sub_skill') {
      const usedClassId = cmd.type === 'sub_skill' ? h.subClassId : h.classId;
      const cls = window.GAME_DATA.classes[usedClassId];
      if (!cls || !cls.skill) return false;
      const wChk = this.checkHeroSkillWeapon(h, usedClassId);
      if (!wChk.ok) {
        this.log(`⚠️ ${h.name} ไม่ได้ถืออาวุธที่สอดคล้องกับ [${cls.skill.name}] (${wChk.reqLabel})!`, 'log-dmg');
        return false;
      }
      const sk = cls.skill;
      if (cmd.type === 'sub_skill') {
        h.subSkillCd = sk.cd;
      } else {
        h.skillCd = sk.cd;
      }
      const tgt = this.pickLivingMonsterUnit(cmd.groupIdx ?? 0);
      if (!tgt) return false;
      const wVfx = this.getHeroWeaponVfxSpec(h);
      const slayerMult = this.getWeaponSlayerMultiplier(h, tgt.group.tmpl);
      const spellMult = 1 + (eff.spellPowerPct || 0) / 100;

      if (sk.type === 'single_phys' || sk.type === 'backstab' || sk.type === 'shadow_crit') {
        window.AudioSys.sfx('crit');
        let skVfxType = wVfx.type;
        let skColor = wVfx.color;
        if (sk.type === 'shadow_crit' && skVfxType !== 'chakram') {
          skVfxType = 'twin_slash';
          skColor = '#c39bd3';
        } else if (sk.type === 'backstab' && skVfxType === 'slash') {
          skVfxType = 'pierce';
          skColor = '#af7ac5';
        } else if (sk.type === 'single_phys' && skVfxType === 'slash') {
          skVfxType = 'heavy_slash';
        }
        this.triggerCombatVfx(skVfxType, {
          groupIdx: tgt.group.idx,
          color: skColor,
          isCrit: true,
          scale: 1.26
        });
        if (window.UI) window.UI.shakeMonsterGroup(tgt.group.idx);
        if (sk.type === 'shadow_crit' && !tgt.group.tmpl.boss && Math.random() < 0.35) {
          tgt.unit.hp = 0;
          this.log(`⚡ [${sk.name}] ${h.name} ฟันจุดตายเต็มแรง! ${tgt.group.tmpl.name} พ่ายแพ้ในพริบตา!`, 'log-loot');
          this.applyPartDamage(tgt.group, 999, 1.0);
        } else {
          const ignoreDef = sk.type === 'backstab' ? 0.35 : 0.75;
          const def = Math.max(0, (10 - (tgt.group.tmpl.ac + (tgt.unit.acMod || 0))) * ignoreDef);
          const dmg = Math.max(6, Math.round((eff.atk + this.rand(4, 10)) * sk.mult * slayerMult - def));
          tgt.unit.hp = Math.max(0, tgt.unit.hp - dmg);
          this.log(`⚡ [${sk.name}] ${h.name} สร้างความเสียหายรุนแรง ${dmg} แก่ ${tgt.group.tmpl.name}!`, 'log-loot');
          this.applyPartDamage(tgt.group, dmg, (cmd.focusPart ? 1.85 : 1.15) * (1 + (eff.partBreakBonus || 0) / 100));
        }
      } else if (sk.type === 'group_phys') {
        window.AudioSys.sfx('crit');
        this.triggerCombatVfx(wVfx.type === 'slash' ? 'heavy_slash' : wVfx.type, {
          groupIdx: tgt.group.idx,
          color: wVfx.color,
          isCrit: true,
          scale: 1.35
        });
        if (window.UI) window.UI.shakeMonsterGroup(tgt.group.idx);
        let sum = 0;
        tgt.group.units.forEach(u => {
          if (u.hp > 0) {
            const dmg = Math.max(5, Math.round((eff.atk + this.rand(2, 7)) * sk.mult * slayerMult - Math.max(0, 10 - (tgt.group.tmpl.ac + (u.acMod || 0)))));
            u.hp = Math.max(0, u.hp - dmg);
            sum += dmg;
          }
        });
        this.log(`⚡ [${sk.name}] ${h.name} ฟาดอาวุธกวาดกลุ่ม ${tgt.group.tmpl.name} รวม ${sum} ดาเมจ!`, 'log-loot');
        this.applyPartDamage(tgt.group, sum, (cmd.focusPart ? 1.35 : 0.90) * (1 + (eff.partBreakBonus || 0) / 100));
      } else if (sk.type === 'arcane_bolt' || sk.type === 'mystic_bolt') {
        window.AudioSys.sfx('fire');
        this.triggerCombatVfx('arcane_bolt', {
          groupIdx: tgt.group.idx,
          color: sk.type === 'mystic_bolt' ? '#76d7c4' : '#7fb3d5',
          scale: 1.08
        });
        if (window.UI) window.UI.shakeMonsterGroup(tgt.group.idx);
        const dmg = Math.round((eff.int * 1.45 + h.level * 3 + this.rand(4, 10)) * spellMult);
        tgt.unit.hp = Math.max(0, tgt.unit.hp - dmg);
        if (sk.type === 'mystic_bolt') {
          h.mp.mage[0] = Math.min(h.maxMp.mage[0], h.mp.mage[0] + 1);
          h.mp.priest[0] = Math.min(h.maxMp.priest[0], h.mp.priest[0] + 1);
        }
        this.log(`✨ [${sk.name}] ${h.name} ยิงศรเวทใส่ ${tgt.group.tmpl.name} ${dmg} ดาเมจ!`, 'log-spell');
      } else if (sk.type === 'turn_undead') {
        window.AudioSys.sfx('heal');
        this.triggerCombatVfx('solaris', { groupIdx: tgt.group.idx, color: '#fff2a6', scale: 1.24 });
        if (tgt.group.tmpl.undead || tgt.group.tmpl.raceTag === 'undead') {
          let sum = 0;
          tgt.group.units.forEach(u => {
            if (u.hp > 0) {
              let dmg = Math.round((eff.pie * 2.2 + h.level * 5 + this.rand(8, 18)) * spellMult);
              if (tgt.group.tmpl.boss) {
                const propCap = Math.min(180, Math.max(35, Math.round(u.maxHp * 0.20)));
                dmg = Math.min(propCap, Math.max(dmg, Math.round(u.maxHp * 0.14)));
              }
              u.hp = Math.max(0, u.hp - dmg);
              sum += dmg;
            }
          });
          if (window.UI) window.UI.shakeMonsterGroup(tgt.group.idx);
          this.log(`☀️ [${sk.name}] แสงเทวะของ ${h.name} ชำระล้างผีดิบ ${tgt.group.tmpl.name} รวม ${sum} ดาเมจ!`, 'log-heal');
        } else {
          const dmg = Math.round((eff.pie + this.rand(4, 9)) * spellMult);
          tgt.unit.hp = Math.max(0, tgt.unit.hp - dmg);
          if (window.UI) window.UI.shakeMonsterGroup(tgt.group.idx);
          this.log(`☀️ [${sk.name}] ${h.name} สาดแสงศักดิ์สิทธิ์ทำดาเมจ ${dmg} (รุนแรงเป็นพิเศษเฉพาะ Undead)`, 'log-spell');
        }
      } else if (sk.type === 'holy_smite') {
        window.AudioSys.sfx('crit');
        this.triggerCombatVfx(wVfx.type, {
          groupIdx: tgt.group.idx,
          color: '#ffd32a',
          isCrit: true,
          scale: 1.22
        });
        this.triggerCombatVfx('solaris', { groupIdx: tgt.group.idx, color: '#fff4b8', scale: 0.92 });
        const dmg = Math.max(8, Math.round((eff.atk + eff.pie * 0.6) * sk.mult * slayerMult));
        tgt.unit.hp = Math.max(0, tgt.unit.hp - dmg);
        if (window.UI) window.UI.shakeMonsterGroup(tgt.group.idx);
        const wounded = [...this.state.party].filter(p => this.isAlive(p)).sort((a, b) => (a.hp / a.maxHp) - (b.hp / b.maxHp))[0];
        const healAmt = Math.round((eff.pie * 1.3 + 10) * spellMult);
        if (wounded) wounded.hp = Math.min(wounded.maxHp, wounded.hp + healAmt);
        this.log(`✨ [${sk.name}] ${h.name} ฟันศักดิ์สิทธิ์ ${dmg} ดาเมจ และฟื้นฟู ${wounded ? wounded.name : ''} +${healAmt} HP!`, 'log-heal');
        this.applyPartDamage(tgt.group, dmg, (cmd.focusPart ? 1.65 : 1.10) * (1 + (eff.partBreakBonus || 0) / 100));
      }
      return 'acted';
    }

    if (cmd.type === 'spell') {
      const casted = this.castSpellInCombat(h, cmd.spellId, cmd.groupIdx ?? 0, cmd.allyIdx ?? slot);
      return casted ? 'acted' : false;
    }

    if (cmd.type === 'item') {
      const used = this.useConsumableItem(cmd.itemUid, cmd.allyIdx ?? slot, h.name);
      return used ? 'acted' : false;
    }

    return false;
  }

  castSpellInCombat(caster, spellId, groupIdx, allyIdx) {
    const sp = window.GAME_DATA.spells[spellId];
    if (!sp) return false;
    if (caster.status === 'SILENCE') {
      this.log(`😶 ${caster.name} ติดสถานะใบ้ ไม่สามารถร่ายเวทได้!`, 'log-dmg');
      return false;
    }
    const pool = caster.mp[sp.school];
    if (!pool || pool[sp.tier - 1] <= 0) {
      this.log(`⚠️ ${caster.name} แต้มเวทมนตร์ไม่พอสำหรับ ${sp.id}!`, 'log-dmg');
      return false;
    }
    pool[sp.tier - 1] -= 1;
    const eff = this.getEffStats(caster);
    const spellMult = 1 + (eff.spellPowerPct || 0) / 100;
    const c = this.state.combat;

    if (sp.id === 'IGNIS' || sp.id === 'SOLARIS') {
      const tgt = this.pickLivingMonsterUnit(groupIdx);
      if (!tgt) return true;
      window.AudioSys.sfx('fire');
      this.triggerCombatVfx(sp.id === 'SOLARIS' ? 'solaris' : 'fireball', {
        groupIdx: tgt.group.idx,
        scale: sp.id === 'SOLARIS' ? 1.15 : 1.05
      });
      if (window.UI) window.UI.shakeMonsterGroup(tgt.group.idx);
      const statScale = sp.school === 'mage' ? eff.int : eff.pie;
      const baseDmg = sp.id === 'SOLARIS' ? this.rand(16, 28) : this.rand(14, 26);
      let dmg = Math.round((baseDmg + Math.floor(statScale * 0.8)) * spellMult);
      if (sp.id === 'SOLARIS' && (tgt.group.tmpl.undead || tgt.group.tmpl.raceTag === 'undead')) dmg = Math.round(dmg * 2.0);
      tgt.unit.hp = Math.max(0, tgt.unit.hp - dmg);
      this.log(`${sp.id === 'SOLARIS' ? '☀️' : '🔥'} ${caster.name} ร่าย [${sp.name}] ใส่ ${tgt.group.tmpl.name} ทำดาเมจ ${dmg}!`, 'log-spell');
      this.applyPartDamage(tgt.group, dmg, 0.70);
    } else if (sp.id === 'SOPOR') {
      const tgt = this.pickLivingMonsterUnit(groupIdx);
      if (!tgt) return true;
      window.AudioSys.sfx('secret');
      this.triggerCombatVfx('sopor', { groupIdx: tgt.group.idx, scale: 1.15 });
      let slept = 0;
      tgt.group.units.forEach(u => {
        if (u.hp > 0 && !tgt.group.tmpl.boss && Math.random() < 0.68) {
          u.status = 'SLEEP';
          slept++;
        }
      });
      this.log(`💤 ${caster.name} ร่าย [SOPOR]! ศัตรูในกลุ่ม ${tgt.group.tmpl.name} หลับใหลไป ${slept} ตัว!`, 'log-spell');
    } else if (sp.id === 'VELUM') {
      window.AudioSys.sfx('heal');
      this.triggerCombatVfx('shield_buff', { targetParty: true, color: '#7fb3d5', scale: 1.05 });
      caster.combatAcMod -= 3;
      this.log(`🛡️ ${caster.name} ร่าย [VELUM] เกราะมายาคุ้มกาย (AC ดีขึ้น -3)!`, 'log-spell');
    } else if (sp.id === 'UMBRA') {
      const tgt = this.pickLivingMonsterUnit(groupIdx);
      if (!tgt) return true;
      window.AudioSys.sfx('secret');
      this.triggerCombatVfx('umbra', { groupIdx: tgt.group.idx, scale: 1.15 });
      if (window.UI) window.UI.shakeMonsterGroup(tgt.group.idx);
      tgt.group.units.forEach(u => { if (u.hp > 0) u.acMod += 3; });
      this.log(`🌑 ${caster.name} ร่าย [UMBRA] ลดพลังป้องกันกลุ่ม ${tgt.group.tmpl.name}!`, 'log-spell');
    } else if (['FULGUR', 'PYRA', 'GLACIES', 'INFERNO'].includes(sp.id)) {
      const tgt = this.pickLivingMonsterUnit(groupIdx);
      if (!tgt) return true;
      window.AudioSys.sfx('fire');
      const spellVfxMap = { FULGUR: 'fulgur', PYRA: 'pyra', GLACIES: 'glacies', INFERNO: 'inferno' };
      const spellScaleMap = { FULGUR: 1.18, PYRA: 1.22, GLACIES: 1.24, INFERNO: 1.35 };
      this.triggerCombatVfx(spellVfxMap[sp.id], {
        groupIdx: tgt.group.idx,
        scale: spellScaleMap[sp.id]
      });
      if (window.UI) window.UI.shakeMonsterGroup(tgt.group.idx);
      const baseRange = { FULGUR: [18, 34], PYRA: [30, 54], GLACIES: [34, 58], INFERNO: [52, 86] }[sp.id];
      let sum = 0;
      tgt.group.units.forEach(u => {
        if (u.hp > 0) {
          const dmg = Math.round((this.rand(baseRange[0], baseRange[1]) + Math.floor(eff.int * 0.95)) * spellMult);
          u.hp = Math.max(0, u.hp - dmg);
          sum += dmg;
        }
      });
      this.log(`💥 ${caster.name} ร่ายมหาเวท [${sp.name}] ถล่มกลุ่ม ${tgt.group.tmpl.name} รวม ${sum} ดาเมจ!`, 'log-spell');
      this.applyPartDamage(tgt.group, sum, 0.55);
    } else if (sp.id === 'ASTRALIS') {
      window.AudioSys.sfx('fire');
      this.triggerCombatVfx('astralis', { allGroups: true, scale: 1.42 });
      let total = 0;
      c.groups.forEach(g => {
        if (window.UI) window.UI.shakeMonsterGroup(g.idx);
        let gSum = 0;
        g.units.forEach(u => {
          if (u.hp > 0) {
            const dmg = Math.round((this.rand(78, 128) + Math.floor(eff.int * 1.6)) * spellMult);
            u.hp = Math.max(0, u.hp - dmg);
            total += dmg;
            gSum += dmg;
          }
        });
        if (gSum > 0) this.applyPartDamage(g, gSum, 0.55);
      });
      this.log(`🌌 ${caster.name} ปลดปล่อย [ASTRALIS] กวาดล้างศัตรูทุกกลุ่มรวม ${total} ดาเมจ!!`, 'log-spell');
    } else if (sp.id === 'SANARE' || sp.id === 'CURATIO') {
      const ally = this.state.party[allyIdx];
      if (!this.isAlive(ally)) return true;
      window.AudioSys.sfx('heal');
      this.triggerCombatVfx('heal', { targetParty: true, scale: sp.id === 'CURATIO' ? 1.18 : 0.98 });
      const amt = Math.round(((sp.id === 'SANARE' ? this.rand(18, 30) : this.rand(48, 76)) + Math.floor(eff.pie * 0.85)) * spellMult);
      ally.hp = Math.min(ally.maxHp, ally.hp + amt);
      let curedPoison = false;
      if (sp.id === 'CURATIO' && ally.status === 'POISON') {
        ally.status = 'OK';
        curedPoison = true;
      }
      this.log(`💚 ${caster.name} ร่าย [${sp.name}] ฟื้นฟู ${ally.name} +${amt} HP${curedPoison ? ' และชำระพิษสำเร็จ' : ''}!`, 'log-heal');
    } else if (sp.id === 'BENEDICT' || sp.id === 'AEGIS' || sp.id === 'BASTION') {
      window.AudioSys.sfx('heal');
      const isAegis = sp.id === 'AEGIS' || sp.id === 'BASTION';
      this.triggerCombatVfx('shield_buff', { targetParty: true, scale: isAegis ? 1.24 : 1.04 });
      const boost = isAegis ? 3 : 2;
      c.partyAcBuff = Math.min(9, c.partyAcBuff + boost);
      if (isAegis) {
        c.partyMagicShield = 0.35;
        this.log(`🛡️ ${caster.name} ร่าย [${sp.name}] กางม่านพลังศักดิ์สิทธิ์ ลดดาเมจเวทและลมหายใจอสูร 35% พร้อมเสริมเกราะปาร์ตี้ (AC -${boost})!`, 'log-heal');
      } else {
        this.log(`🛡️ ${caster.name} ร่าย [${sp.name}] เสริมเกราะศักดิ์สิทธิ์ให้ทั้งปาร์ตี้ (AC -${boost})!`, 'log-heal');
      }
    } else if (sp.id === 'PURIFICA') {
      const ally = this.state.party[allyIdx];
      if (ally && ['SLEEP', 'PARA', 'SILENCE', 'POISON'].includes(ally.status)) ally.status = 'OK';
      window.AudioSys.sfx('heal');
      this.triggerCombatVfx('heal', { targetParty: true, color: '#76d7c4', scale: 0.95 });
      this.log(`✨ ${caster.name} ร่าย [PURIFICA] คลายสถานะผิดปกติให้ ${ally ? ally.name : ''}!`, 'log-heal');
    } else if (sp.id === 'MIRACULUM') {
      const ally = this.state.party[allyIdx];
      if (this.isAlive(ally)) {
        ally.hp = ally.maxHp;
        ally.status = 'OK';
        window.AudioSys.sfx('heal');
        this.triggerCombatVfx('chorus', { targetParty: true, scale: 1.22 });
        this.purifyCorruption(25);
        this.log(`🌟 ${caster.name} ร่าย [MIRACULUM] ฟื้นฟู ${ally.name} เต็ม 100% ล้างอาการผิดปกติ และสลายไอหมอกอเวจี!`, 'log-heal');
      }
    } else if (sp.id === 'CHORUS') {
      window.AudioSys.sfx('heal');
      this.triggerCombatVfx('chorus', { targetParty: true, scale: 1.32 });
      const amt = Math.round((this.rand(38, 64) + Math.floor(eff.pie * 0.80)) * spellMult);
      this.state.party.forEach(p => { if (this.isAlive(p)) p.hp = Math.min(p.maxHp, p.hp + amt); });
      this.purifyCorruption(25);
      this.log(`✨ ${caster.name} ร่าย [CHORUS] โปรยแสงศักดิ์สิทธิ์ฟื้นฟูทั้งปาร์ตี้คนละ +${amt} HP และลดไอหมอกอเวจี -25%!`, 'log-heal');
    } else if (sp.id === 'REVIVIFY') {
      const ally = this.state.party[allyIdx];
      if (ally && (ally.status === 'DEAD' || ally.status === 'ASHES')) {
        ally.status = 'OK';
        ally.hp = Math.max(12, Math.floor(ally.maxHp * 0.65));
        window.AudioSys.sfx('levelup');
        this.triggerCombatVfx('revive', { targetParty: true, scale: 1.28 });
        this.log(`🕊️ ปาฏิหาริย์แห่ง [REVIVIFY]! ${ally.name} ฟื้นคืนชีพกลับมาพร้อมสู้!`, 'log-heal');
      }
    }
    return true;
  }

  castFieldSpell(casterIdx, spellId, targetAllyIdx = 0) {
    const caster = this.state.party[casterIdx];
    const sp = window.GAME_DATA.spells[spellId];
    if (!caster || !sp || !this.canAct(caster)) return false;
    const pool = caster.mp[sp.school];
    if (!pool || pool[sp.tier - 1] <= 0) {
      this.log(`⚠️ แต้มเวทไม่เพียงพอสำหรับ ${sp.name}`, 'log-dmg');
      return false;
    }
    pool[sp.tier - 1] -= 1;
    const eff = this.getEffStats(caster);
    const spellMult = 1 + (eff.spellPowerPct || 0) / 100;

    if (sp.id === 'LUMEN') {
      this.state.lightSteps = 110;
      window.AudioSys.sfx('heal');
      this.log(`🕯️ ${caster.name} ร่าย [LUMEN] คบเพลิงเทวะส่องสว่างดันเจี้ยนนาน 110 ก้าว!`, 'log-heal');
    } else if (sp.id === 'CARTOGRA') {
      window.AudioSys.sfx('secret');
      this.revealAround(this.state.floor, this.state.x, this.state.y, 6, true);
      this.log(`🧭 ${caster.name} ร่าย [CARTOGRA] เปิดเผยแผนที่และทางลับรอบตัวในรัศมี 6 ช่อง!`, 'log-lore');
    } else if (sp.id === 'REGRESSUS') {
      window.AudioSys.sfx('secret');
      this.returnToTown(`✨ ${caster.name} ร่าย [REGRESSUS] พาทั้งปาร์ตี้วาร์ปกลับสู่ปราการอัลเดนการ์ด!`);
      return true;
    } else if (sp.id === 'SANARE' || sp.id === 'CURATIO') {
      const ally = this.state.party[targetAllyIdx];
      if (this.isAlive(ally)) {
        const amt = Math.round(((sp.id === 'SANARE' ? this.rand(18, 30) : this.rand(48, 76)) + Math.floor(eff.pie * 0.85)) * spellMult);
        ally.hp = Math.min(ally.maxHp, ally.hp + amt);
        let curedPoison = false;
        if (sp.id === 'CURATIO' && ally.status === 'POISON') {
          ally.status = 'OK';
          curedPoison = true;
        }
        window.AudioSys.sfx('heal');
        this.log(`💚 ${caster.name} ร่าย [${sp.id}] รักษา ${ally.name} +${amt} HP${curedPoison ? ' และชำระพิษสำเร็จ' : ''}`, 'log-heal');
      }
    } else if (sp.id === 'MIRACULUM') {
      const ally = this.state.party[targetAllyIdx];
      if (this.isAlive(ally)) {
        ally.hp = ally.maxHp;
        ally.status = 'OK';
        window.AudioSys.sfx('heal');
        this.purifyCorruption(25);
        this.log(`🌟 ${caster.name} ร่าย [MIRACULUM] ฟื้นฟู ${ally.name} เต็มสมบูรณ์และสลายไอหมอกอเวจี!`, 'log-heal');
      }
    } else if (sp.id === 'PURIFICA') {
      const ally = this.state.party[targetAllyIdx];
      if (ally && ['SLEEP', 'PARA', 'SILENCE', 'POISON'].includes(ally.status)) ally.status = 'OK';
      window.AudioSys.sfx('heal');
      this.log(`✨ ${caster.name} ร่าย [PURIFICA] คลายสถานะผิดปกติให้ ${ally ? ally.name : ''}!`, 'log-heal');
    } else if (sp.id === 'CHORUS') {
      const amt = Math.round((this.rand(38, 64) + Math.floor(eff.pie * 0.80)) * spellMult);
      this.state.party.forEach(p => { if (this.isAlive(p)) p.hp = Math.min(p.maxHp, p.hp + amt); });
      window.AudioSys.sfx('heal');
      this.purifyCorruption(25);
      this.log(`✨ ${caster.name} ร่าย [CHORUS] ฟื้นฟูทั้งปาร์ตี้คนละ +${amt} HP และลดไอหมอกอเวจี -25%!`, 'log-heal');
    } else if (sp.id === 'REVIVIFY') {
      const ally = this.state.party[targetAllyIdx];
      if (ally && (ally.status === 'DEAD' || ally.status === 'ASHES')) {
        ally.status = 'OK';
        ally.hp = Math.max(12, Math.floor(ally.maxHp * 0.65));
        window.AudioSys.sfx('levelup');
        this.log(`🕊️ ${caster.name} ร่าย [REVIVIFY] ชุบชีวิต ${ally.name} สำเร็จ!`, 'log-heal');
      }
    }
    this.autoSave(`ร่ายเวท ${sp.id}`);
    this.notify();
    return true;
  }

  async executeMonsterCombatTurn(gIdx, uIdx) {
    const c = this.state.combat;
    const g = c.groups[gIdx];
    const unit = g?.units[uIdx];
    if (!unit || unit.hp <= 0 || unit.status === 'SLEEP') return;

    const tmpl = g.tmpl;
    const livingFront = this.state.party.slice(0, 3).filter(h => this.isAlive(h));
    const livingAll = this.state.party.filter(h => this.isAlive(h));
    if (livingAll.length === 0) return;

    const partBroken = !!(g.part && g.part.broken);
    const specMult = partBroken ? (g.part.weakenSpecial || 0.55) : 1.0;
    const specChanceMult = partBroken ? 0.65 : 1.0;

    // Special Ability Check
    if (tmpl.special && Math.random() < ((tmpl.special.chance || 0.25) * specChanceMult)) {
      const sp = tmpl.special;
      const effPower = Math.max(5, Math.round((sp.power || 14) * specMult));
      if (sp.type === 'aoe_phys' || sp.type === 'cleave_front') {
        window.AudioSys.sfx('hit');
        if (this.renderer) this.renderer.spawnVFX('slash', '#ff7675');
        const targets = livingFront.length > 0 ? livingFront : livingAll;
        this.log(`💥 ${tmpl.name} ${sp.msg}${partBroken ? ' (อ่อนแรงเพราะชิ้นส่วนถูกทำลาย!)' : ''}`, 'log-dmg');
        targets.forEach(h => {
          const eff = this.getEffStats(h);
          const dmg = Math.max(3, Math.round((effPower - Math.max(0, 10 - eff.ac) * 0.8) * (h.parrying ? 0.45 : 1.0)));
          this.damageHero(h, dmg);
        });
        return;
      }
      if (sp.type === 'sleep_gas' || sp.type === 'silence_hex' || sp.type === 'psychic_blast' || sp.type === 'fire_breath' || sp.type === 'aoe_cold' || sp.type === 'dragon_breath') {
        window.AudioSys.sfx('fire');
        if (this.renderer) {
          const col = (sp.type === 'fire_breath' || sp.type === 'dragon_breath') ? '#ff6b35' : (sp.type === 'aoe_cold' ? '#74b9ff' : (sp.type === 'psychic_blast' ? '#d980fa' : '#6c5ce7'));
          this.renderer.spawnVFX('aoe', col);
        }
        const aegisMult = c.partyMagicShield ? (1 - c.partyMagicShield) : 1.0;
        this.log(`🔮 ${tmpl.name} ${sp.msg}${partBroken ? ' (อานุภาพลดลงจากจุดอ่อนแตกสลาย!)' : ''}${c.partyMagicShield ? ' (ม่านพลัง AEGIS ลดดาเมจลง 35%!)' : ''}`, 'log-dmg');
        livingAll.forEach(h => {
          const eff = this.getEffStats(h);
          const resist = Math.floor(eff.luk * 0.22 + eff.pie * 0.18);
          const dmg = Math.max(2, Math.round((effPower + this.rand(-2, 4) - resist) * aegisMult * (h.parrying ? 0.5 : 1.0)));
          this.damageHero(h, dmg);
          if (this.isAlive(h)) {
            if (sp.type === 'sleep_gas') this.tryApplyStatusToHero(h, 'SLEEP', 0.26);
            else if (sp.type === 'silence_hex') this.tryApplyStatusToHero(h, 'SILENCE', 0.28);
            else if (sp.type === 'psychic_blast') this.tryApplyStatusToHero(h, 'PARA', 0.20);
          }
        });
        return;
      }
      if (sp.type === 'acid_burn') {
        window.AudioSys.sfx('hit');
        const rowTargets = livingFront.length > 0 ? livingFront : livingAll;
        const aegisMult = c.partyMagicShield ? (1 - c.partyMagicShield) : 1.0;
        this.log(`🧪 ${tmpl.name} ${sp.msg}`, 'log-dmg');
        rowTargets.forEach(h => {
          const dmg = Math.max(3, Math.round((effPower + this.rand(-2, 4)) * aegisMult * (h.parrying ? 0.5 : 1.0)));
          this.damageHero(h, dmg);
          if (this.isAlive(h)) this.tryApplyStatusToHero(h, 'POISON', 0.28);
        });
        return;
      }
      if (sp.type === 'life_drain') {
        window.AudioSys.sfx('hit');
        const victim = (livingFront.length > 0 ? livingFront : livingAll)[this.rand(0, (livingFront.length || livingAll.length) - 1)];
        const aegisMult = c.partyMagicShield ? (1 - c.partyMagicShield) : 1.0;
        const dmg = Math.max(3, Math.round((effPower + this.rand(0, 6)) * aegisMult * (victim.parrying ? 0.5 : 1.0)));
        this.damageHero(victim, dmg);
        const healAmt = Math.max(2, Math.floor(dmg * 0.65));
        unit.hp = Math.min(unit.maxHp, unit.hp + healAmt);
        this.log(`🩸 ${tmpl.name} ${sp.msg} (${victim.name} -${dmg} HP, ฟื้นคืน +${healAmt} HP!)`, 'log-dmg');
        return;
      }
    }

    // Standard Melee / Back-shot
    let pool = livingFront.length > 0 ? livingFront : livingAll;
    if (tmpl.special?.type === 'back_shot' && Math.random() < 0.35) pool = livingAll;
    const target = pool[this.rand(0, pool.length - 1)];
    const eff = this.getEffStats(target);

    const hitChance = Math.min(0.92, Math.max(0.18, 0.58 + (eff.ac * 0.045)));
    if (Math.random() > hitChance) {
      this.log(`💨 ${tmpl.name} โจมตีใส่ ${target.name} แต่หลบพ้น!`, 'log-sys');
      return;
    }

    window.AudioSys.sfx('hit');
    const raw = tmpl.atk + this.rand(1, 6) - Math.max(0, (10 - eff.ac) * 0.85);
    const dmg = Math.max(2, Math.round(raw * (target.parrying ? 0.45 : 1.0)));
    this.log(`🩸 ${tmpl.name} โจมตี ${target.name} เสีย ${dmg} HP!`, 'log-dmg');
    this.damageHero(target, dmg);

    if (this.isAlive(target) && tmpl.special) {
      if (tmpl.special.type === 'poison' && this.tryApplyStatusToHero(target, 'POISON', 0.32)) {
        this.log(`☠️ ${target.name} ติดพิษ (POISON)!`, 'log-dmg');
      } else if (tmpl.special.type === 'para' && this.tryApplyStatusToHero(target, 'PARA', 0.22)) {
        this.log(`⚡ ${target.name} ติดอาการอัมพาต (PARA)!`, 'log-dmg');
      }
    }
  }

  damageHero(hero, dmg) {
    hero.hp = Math.max(0, hero.hp - dmg);
    if (hero.status === 'SLEEP') hero.status = 'OK';
    if (hero.hp <= 0) {
      hero.status = 'DEAD';
      this.log(`💀 ${hero.name} ล้มลงหมดสติ!`, 'log-dmg');
    }
  }

  checkAllMonstersDefeated() {
    const c = this.state.combat;
    return c && c.groups.every(g => g.units.every(u => u.hp <= 0));
  }

  finishCombatVictory() {
    const c = this.state.combat;
    let totalExp = 0;
    let totalGold = 0;
    let maxTier = this.state.floor;
    let killedTotal = 0;

    const activeQuests = (window.GAME_DATA.sideQuests || []).filter(q => this.state.quests?.[q.id]?.status === 'active');
    const wasReadyMap = {};
    activeQuests.forEach(q => { wasReadyMap[q.id] = this.isQuestReadyToTurnIn(q.id); });

    const dropGains = {};
    const partDrops = {};
    const rareLootEntries = [];
    const combatOverflowDrops = [];

    c.groups.forEach(g => {
      const cnt = g.units.length;
      this.recordMonsterEncounter(g.id, 0, cnt);
      killedTotal += cnt;
      totalExp += g.tmpl.exp * cnt;
      totalGold += g.tmpl.gold * cnt;
      maxTier = Math.max(maxTier, g.tmpl.lootTier || 1);

      if (g.part && g.part.broken && g.part.dropItem) {
        if (Math.random() < (g.part.dropChance ?? 1.0)) {
          const pAdded = this.addInventoryItem(g.part.dropItem, true);
          if (pAdded) {
            partDrops[g.part.dropItem] = (partDrops[g.part.dropItem] || 0) + 1;
          } else {
            combatOverflowDrops.push({ itemId: g.part.dropItem, identified: true, countCollect: true });
          }
        }
      }

      if (g.tmpl.rareDrop && g.tmpl.rareDrop.itemId) {
        let triggeredRare = false;
        for (let u = 0; u < cnt; u++) {
          if (Math.random() < (g.tmpl.rareDrop.chance || 0.08)) {
            triggeredRare = true;
            break;
          }
        }
        if (triggeredRare) {
          const rEntry = this.addInventoryItem(g.tmpl.rareDrop.itemId, false, { countCollect: true });
          if (rEntry) rareLootEntries.push(rEntry);
          else combatOverflowDrops.push({ itemId: g.tmpl.rareDrop.itemId, identified: false, countCollect: true });
        }
      }

      for (const q of activeQuests) {
        const qSt = this.state.quests[q.id];
        for (const obj of q.objectives) {
          if (obj.type === 'kill' && (obj.monsterIds || []).includes(g.id)) {
            qSt.kills[obj.id] = (qSt.kills[obj.id] || 0) + cnt;
          } else if (obj.type === 'collect_drop' && (obj.monsterIds || []).includes(g.id)) {
            for (let u = 0; u < cnt; u++) {
              const curHave = this.countQuestItem(obj.itemId);
              if (curHave < obj.target && Math.random() < (obj.dropChance ?? 1.0)) {
                this.addInventoryItem(obj.itemId, true);
                dropGains[obj.itemId] = (dropGains[obj.itemId] || 0) + 1;
              }
            }
          }
        }
      }
    });

    if (!this.state.stats) this.state.stats = this.createDefaultStats();
    this.state.stats.monstersKilled = (this.state.stats.monstersKilled || 0) + killedTotal;
    if (c.isBoss && !c.isShadowRematch) {
      this.state.stats.bossesKilled = (this.state.stats.bossesKilled || 0) + 1;
    }

    const survivors = this.state.party.filter(h => this.isAlive(h));
    const shareExp = Math.max(12, Math.floor(totalExp / Math.max(1, survivors.length)));
    survivors.forEach(h => { h.exp += shareExp; });
    this.state.gold += totalGold;
    this.recordGoldEarned(totalGold, false);
    this.state.stepsSinceCombat = 0;

    window.AudioSys.sfx('victory');
    this.log(`🏆 ชัยชนะ! ได้รับ ${totalGold} Gold และสมาชิกที่รอดชีวิตได้รับคนละ +${shareExp} EXP! (เข้าพักที่โรงแรมเพื่ออัปเลเวล)`, 'log-loot');

    for (const [itemId, gotCnt] of Object.entries(partDrops)) {
      const itemName = window.GAME_DATA.items[itemId]?.name || itemId;
      this.log(`🦴 ชำแหละชิ้นส่วนอสูรสำเร็จ: ได้รับ [${itemName}] x${gotCnt} (นำไปหลอมศาสตราได้ที่โรงหลอมอสูร! มีแล้ว ${this.countQuestItem(itemId)} ชิ้น)`, 'log-loot');
    }

    for (const [itemId, gotCnt] of Object.entries(dropGains)) {
      const itemName = window.GAME_DATA.items[itemId]?.name || itemId;
      this.log(`📜 ได้รับวัตถุดิบภารกิจ: [${itemName}] x${gotCnt} (มีแล้ว ${this.countQuestItem(itemId)} ชิ้น)`, 'log-loot');
    }

    for (const rEntry of rareLootEntries) {
      this.log(`💎 ศัตรูทิ้งศาสตราล้ำค่าปริศนา: [${this.getItemDisplayName(rEntry)}]! (นำไปส่องประเมินค่าด้วยสังฆราชหรือร้านค้า)`, 'log-loot');
    }

    const srcEv = c.sourceEvent;
    const qSpot = c.questSpotReward;
    const wasShadowRematch = !!c.isShadowRematch;
    const rematchEventId = c.rematchEventId || null;
    const rematchLevel = Number(c.rematchLevel) || 0;
    this.state.combat = null;

    if (qSpot) {
      const qSt = this.state.quests?.[qSpot.questId];
      if (qSt) qSt.explored[qSpot.objId] = true;
      if (qSpot.itemId && this.countQuestItem(qSpot.itemId) < 1) {
        this.addInventoryItem(qSpot.itemId, true);
      }
      if (qSpot.findText) {
        this.log(qSpot.findText, 'log-loot');
      }
      this.emitDungeonBanner(`เป้าหมายภารกิจ: ${qSpot.questTitle}`, qSpot.findText || 'เคลียร์จุดสำรวจภารกิจสำเร็จ!', 'gold', '📜');
    }

    if (srcEv) {
      this.state.completedEvents[srcEv.id] = true;
      if (srcEv.type === 'boss') {
        this.setBossRematchCooldown(srcEv.id, this.getBossRematchCooldownSteps());
      }
      if (srcEv.rewardItem) {
        const rwAdded = this.addInventoryItem(srcEv.rewardItem, true);
        const rwName = window.GAME_DATA.items[srcEv.rewardItem]?.name || srcEv.rewardItem;
        if (rwAdded) {
          this.log(`🎁 ได้รับศาสตราประจำตัวบอส: [${rwName}]!`, 'log-loot');
          this.emitDungeonBanner('โค่นบอสประจำชั้นสำเร็จ!', `ได้รับศาสตราสำคัญ: [${rwName}]`, 'gold', '👑');
        } else {
          combatOverflowDrops.push({ itemId: srcEv.rewardItem, identified: true, countCollect: true });
          this.log(`⚠️ กระเป๋าเต็ม! ศาสตราประจำตัวบอส [${rwName}] กำลังรอรับ — กรุณาเลือกทิ้งไอเทมในกระเป๋า`, 'log-dmg');
        }
      }
    }

    if (wasShadowRematch && rematchEventId) {
      if (!this.state.bossRematchState || typeof this.state.bossRematchState !== 'object') {
        this.state.bossRematchState = {};
      }
      const maxLv = this.getBossRematchMaxLevel();
      const rec = this.state.bossRematchState[rematchEventId] || { level: 0, cooldownSteps: 0, claimedLv5: false, claimedLv10: false };
      const beatenLv = Math.max(1, Math.min(maxLv, rematchLevel || 1));
      rec.level = Math.min(maxLv, Math.max(rec.level || 0, beatenLv));
      rec.cooldownSteps = this.getBossRematchCooldownSteps();
      this.state.bossRematchState[rematchEventId] = rec;
      this.log(`👻 ปราบวิญญาณบอสระดับ Lv.${beatenLv}/${maxLv} สำเร็จ! (เดินสำรวจเขาวงกตอีก ${rec.cooldownSteps} ก้าวเพื่อให้วิญญาณก่อตัวอีกครั้ง)`, 'log-loot');

      const grantMilestoneRare = (itemId, lvLabel) => {
        const itemTmpl = window.GAME_DATA.items[itemId];
        if (!itemTmpl) return false;
        let added = this.addInventoryItem(itemId, true, { countCollect: true });
        if (!added) {
          // Force-deliver milestone rare reward even if bag is full so players never lose Lv.5/Lv.10 rare drops
          const forcedEntry = { uid: this.nextUid(), id: itemId, identified: true };
          this.state.inventory.push(forcedEntry);
          this.recordDiscoveredItem(itemId);
          added = forcedEntry;
        }
        this.log(`🌟 รางวัลแรร์พิเศษพิชิตวิญญาณบอส ${lvLabel}! ได้รับ [${itemTmpl.name}]!`, 'log-loot');
        this.emitDungeonBanner(`รางวัลแรร์พิเศษ ${lvLabel}!`, `ได้รับ [${itemTmpl.name}] จากการพิชิตวิญญาณบอส!`, 'gold', '👑');
        return true;
      };

      if (beatenLv >= 5 && !rec.claimedLv5) {
        rec.claimedLv5 = grantMilestoneRare('echo_soul_signet', 'Lv.5');
      }
      if (beatenLv >= 10 && !rec.claimedLv10) {
        rec.claimedLv10 = grantMilestoneRare('eternal_echo_crown', 'Lv.10');
      }
    }

    activeQuests.forEach(q => {
      if (!wasReadyMap[q.id] && this.isQuestReadyToTurnIn(q.id)) {
        this.log(`📜 ภารกิจ [${q.title}] บรรลุเป้าหมายครบถ้วนแล้ว! กลับปราการอัลเดนการ์ดเพื่อรับรางวัล!`, 'log-heal');
      }
    });

    this.checkAchievements();

    if (srcEv && srcEv.finalBoss) {
      this.state.victoryAchieved = true;
      this.state.gameCleared = true;
      if (this.state.ironman && !this.state.ironmanFailed) {
        if (!this.state.stats) this.state.stats = this.createDefaultStats();
        this.state.stats.ironmanCleared = 1;
      }
      this.checkAchievements();
      const b5Down = window.GAME_DATA.floors[5]?.stairsDown || { x: 23, y: 2 };
      this.log(`👑 ขอแสดงความยินดี! คุณโค่นมังกรเงาบรรพกาล มาลาคอร์ ณ ชั้น B5F และกอบกู้ [ตราศักดิ์สิทธิ์แห่งดาบและมนตรา] สำเร็จแล้ว! (ปลดผนึกบันไดสู่ห้วงเหวอนันตกาล B6F ที่พิกัด ${b5Down.x},${b5Down.y}!)`, 'log-loot');
      this.emitDungeonBanner('พิชิตมังกรเงามาลาคอร์สำเร็จ!', `ปลดผนึกบันไดลงสู่ชั้น B6F: ห้วงเหวอนันตกาล (${b5Down.x}, ${b5Down.y}) แล้ว!`, 'gold', '👑');
      this.state.mode = 'dungeon';
      window.AudioSys.playBGM('ending');
      if (window.UI && window.UI.openEndingScreen) {
        window.UI.openEndingScreen({ ironman: !!(this.state.ironman && !this.state.ironmanFailed) });
      } else if (window.UI && window.UI.openVictoryModal) {
        window.UI.openVictoryModal();
      }
      this.autoSave('พิชิตมังกรเงามาลาคอร์!');
      this.notify();
      return;
    }

    if (srcEv && srcEv.secretBoss) {
      this.state.secretBossDefeated = true;
      if (!this.state.stats) this.state.stats = this.createDefaultStats();
      this.state.stats.secretBossCleared = 1;
      this.checkAchievements();
      this.log('🌌 มหาตำนานบทสุดท้าย! คุณสยบ [จอมราชันย์สุญญตา อาร์คอน] ณ ก้นเหวอนันตกาล B6F สำเร็จอย่างสมบูรณ์แบบ!!', 'log-loot');
      this.emitDungeonBanner('พิชิตจอมราชันย์สุญญตา อาร์คอน!', 'คุณปราบบอสลับที่แข็งแกร่งที่สุดแห่งห้วงเหวอนันตกาลสำเร็จแล้ว!', 'gold', '🌌');
      this.state.mode = 'dungeon';
      window.AudioSys.playBGM('ending');
      if (window.UI && window.UI.openEndingScreen) {
        window.UI.openEndingScreen({ secretBoss: true, ironman: !!(this.state.ironman && !this.state.ironmanFailed) });
      }
      this.autoSave('พิชิตจอมราชันย์สุญญตา อาร์คอน (B6F)!');
      this.notify();
      return;
    }

    if (srcEv && srcEv.type === 'boss' && !srcEv.finalBoss && !srcEv.secretBoss) {
      const sd = window.GAME_DATA.floors?.[this.state.floor]?.stairsDown;
      if (sd) {
        this.log(`🔓 ผนึกเวทมนตร์บนบันไดลงสู่ชั้น B${sd.toFloor}F (พิกัด ${sd.x}, ${sd.y}) ถูกทำลายลงแล้ว! คุณสามารถก้าวลงสู่ชั้นถัดไปได้!`, 'log-loot');
      }
    }

    if (!qSpot && (wasShadowRematch || Math.random() < 0.56)) {
      this.spawnChest(maxTier, { title: wasShadowRematch ? 'เงาอสูรแห่งอเวจีสลายตัว ทิ้งหีบสมบัติล้ำค่าไว้!' : 'ศัตรูทิ้งหีบสมบัติโบราณไว้เบื้องหลัง!' });
    } else {
      this.state.mode = 'dungeon';
      window.AudioSys.playBGM('dungeon');
    }
    this.autoSave(srcEv ? 'พิชิตบอสประจำชั้น' : (wasShadowRematch ? 'พิชิตเงาบอส' : 'ชนะการต่อสู้'));
    this.notify();
    if (combatOverflowDrops.length > 0) {
      this.triggerBagFullForReward({
        sourceLabel: 'ไอเทมรางวัลหลังชนะการต่อสู้',
        rewardItems: combatOverflowDrops,
        neededSlots: this.countNormalRewardSlots(combatOverflowDrops),
        isOverflow: true,
        onReady: () => this.deliverPendingOverflowItems(combatOverflowDrops, 'ไอเทมรางวัลหลังชนะการต่อสู้')
      });
    }
  }

  handleTotalPartyWipe() {
    window.AudioSys.sfx('trap');
    if (this.state.ironman) {
      this.state.ironmanFailed = true;
      this.state.combat = null;
      this.state.chest = null;
      this.state.mode = 'town';
      this.log('💀 [โหมดผู้กล้าเหล็กกล้าสิ้นสุดลง] สมาชิกปาร์ตี้พ่ายแพ้ทั้งหมดในเขาวงกต! บันทึกสายเลือดเหล็กกล้าถูกจารึกไว้เป็นตำนาน...', 'log-dmg');
      this.autoSave('พ่ายแพ้ในโหมดผู้กล้าเหล็กกล้า (Ironman)');
      if (window.UI && window.UI.openIronmanGameOverModal) {
        window.UI.openIronmanGameOverModal();
      }
      this.notify();
      return;
    }
    const dropFloor = this.state.floor || 1;
    const dropX = this.state.x || 1;
    const dropY = this.state.y || 1;
    const lostGold = Math.ceil((this.state.gold || 0) * 0.5);
    this.state.gold = Math.max(0, (this.state.gold || 0) - lostGold);
    const prevGold = (this.state.corpseMarker && this.state.corpseMarker.floor === dropFloor && this.state.corpseMarker.x === dropX && this.state.corpseMarker.y === dropY)
      ? (this.state.corpseMarker.gold || 0)
      : 0;
    this.state.corpseMarker = {
      floor: dropFloor,
      x: dropX,
      y: dropY,
      gold: lostGold + prevGold,
      expBonus: dropFloor * 120
    };
    this.state.corruption = Math.min(Number(this.state.corruption) || 0, 20);
    this.log(`💀 ปาร์ตี้พ่ายแพ้... ทองคำ ${lostGold} G ตกผลึกเป็น [เสาแสงดวงจิตผู้กล้า] ณ ชั้น B${dropFloor}F พิกัด (${dropX}, ${dropY}) — กลับไปเหยียบจุดเดิมเพื่อกู้คืนทองคำและรับโบนัส EXP!`, 'log-dmg');
    if (this.state.party[0]) {
      this.state.party[0].status = 'OK';
      this.state.party[0].hp = Math.max(5, Math.floor(this.state.party[0].maxHp * 0.25));
    }
    this.returnToTown('⛪ หัวหน้าปาร์ตี้ฟื้นคืนสติที่วิหารแสงดารา จงชุบชีวิตสหายและกลับไปกู้คืนดวงจิตผู้กล้า!');
  }

  // ==========================================================================
  // TREASURE CHEST TRAP DISARM MINIGAME (3 DIFFICULTY TIERS)
  // ==========================================================================
  spawnChest(tier = 1, opts = {}) {
    const traps = window.GAME_DATA.traps || [];
    const clampedTier = Math.min(6, Math.max(1, tier));
    const difficulty = clampedTier <= 2 ? 1 : (clampedTier <= 4 ? 2 : 3);
    const diffLabels = {
      1: 'ระดับ 1: กลไกสลักสามัญ (Standard Lock)',
      2: 'ระดับ 2: กลไกศิลาลงอาคม (Runic Lock)',
      3: 'ระดับ 3: กลไกทองคำดำอเวจี (Abyssal Masterlock)'
    };
    const safeChance = difficulty === 1 ? 0.24 : (difficulty === 2 ? 0.14 : 0.08);
    let trapObj = traps[0];
    if (Math.random() >= safeChance) {
      const eligible = traps.filter(t => t.id !== 'none' && (t.tier || 1) <= difficulty);
      const pool = eligible.length > 0 ? eligible : traps.slice(1);
      trapObj = pool[this.rand(0, pool.length - 1)];
    }
    this.clearDungeonBanner();
    this.state.mode = 'chest';
    this.state.chest = {
      tier: clampedTier,
      difficulty,
      difficultyLabel: diffLabels[difficulty],
      trapId: trapObj.id,
      inspected: false,
      suspectedId: null,
      bonusItem: opts.bonusItem || null,
      title: opts.title || 'พบหีบสมบัติลึกลับในเงามืด!'
    };
    this.log(`📦 ${this.state.chest.title} [${diffLabels[difficulty]}] — จงตรวจสอบกับดักก่อนเปิด!`, 'log-loot');
    this.notify();
  }

  inspectChest(heroIdx) {
    const ch = this.state.chest;
    const h = this.state.party[heroIdx];
    if (!ch || !this.canAct(h)) return;
    const cls = window.GAME_DATA.classes[h.classId];
    const subCls = h.subClassId ? window.GAME_DATA.classes[h.subClassId] : null;
    const disarmBonus = Math.max(cls?.disarmBonus || 0, Math.floor((subCls?.disarmBonus || 0) * 0.75));
    const trapSense = this.getHeroSubSkillRank(h, 'trap_sense') * 8;
    const diffPenalty = ((ch.difficulty || 1) - 1) * 14;
    const eff = this.getEffStats(h);
    const accuracy = Math.min(97, Math.max(18, Math.round(32 + disarmBonus + trapSense + eff.agi * 2 + eff.luk - diffPenalty)));
    ch.inspected = true;
    if (Math.random() * 100 < accuracy) {
      ch.suspectedId = ch.trapId;
    } else {
      const others = window.GAME_DATA.traps.map(t => t.id);
      ch.suspectedId = others[this.rand(0, others.length - 1)];
    }
    const trapName = window.GAME_DATA.traps.find(t => t.id === ch.suspectedId)?.name;
    window.AudioSys.sfx('click');
    this.log(`🔍 ${h.name} ตรวจสอบหีบ [${ch.difficultyLabel || 'ระดับ 1'}] (ความแม่นยำ ${accuracy}%): คาดว่าเป็น [${trapName}]`, 'log-lore');
    this.notify();
  }

  castTrapSightOnChest() {
    const ch = this.state.chest;
    if (!ch) return;
    const caster = this.state.party.find(h => this.canAct(h) && h.spells.includes('REVELA') && h.mp.priest[1] > 0 && h.status !== 'SILENCE');
    if (!caster) {
      this.log('⚠️ ไม่มีผู้ร่ายเวท REVELA ที่มีแต้มเวทระดับ 2 เหลืออยู่!', 'log-dmg');
      return;
    }
    caster.mp.priest[1] -= 1;
    ch.inspected = true;
    ch.suspectedId = Math.random() < 0.95 ? ch.trapId : 'needle';
    const trapName = window.GAME_DATA.traps.find(t => t.id === ch.suspectedId)?.name;
    window.AudioSys.sfx('secret');
    this.log(`✨ ${caster.name} ร่าย [REVELA] เนตรส่องกับดัก! ระบุชัดเจนว่าเป็น [${trapName}]!`, 'log-spell');
    this.notify();
  }

  attemptDisarmChest(chosenTrapId, disarmerIdx = 0) {
    const ch = this.state.chest;
    if (!ch) return;
    const h = this.state.party[disarmerIdx] || this.state.party.find(p => this.canAct(p));
    const cls = window.GAME_DATA.classes[h.classId];
    const subCls = h.subClassId ? window.GAME_DATA.classes[h.subClassId] : null;
    const disarmBonus = Math.max(cls?.disarmBonus || 0, Math.floor((subCls?.disarmBonus || 0) * 0.75));
    const trapSense = this.getHeroSubSkillRank(h, 'trap_sense') * 8;
    const diffPenalty = ((ch.difficulty || 1) - 1) * 14;
    const eff = this.getEffStats(h);

    if (ch.trapId === 'none' || chosenTrapId === ch.trapId) {
      const disarmSkill = Math.min(98, Math.max(22, Math.round(46 + disarmBonus + trapSense + eff.agi * 1.8 + eff.luk - diffPenalty)));
      if (ch.trapId === 'none' || Math.random() * 100 < disarmSkill) {
        if (ch.trapId !== 'none') {
          if (!this.state.stats) this.state.stats = this.createDefaultStats();
          this.state.stats.trapsDisarmed = (this.state.stats.trapsDisarmed || 0) + 1;
        }
        window.AudioSys.sfx('chest');
        this.log(`🔓 ${h.name} ปลดกลไกหีบ [${ch.difficultyLabel || 'ระดับ 1'}] สำเร็จอย่างงดงาม! (โอกาส ${disarmSkill}%)`, 'log-heal');
        this.awardChestLoot(ch);
        return;
      }
    }
    this.triggerChestTrap(ch, h);
    this.awardChestLoot(ch);
  }

  triggerChestTrap(ch, opener) {
    window.AudioSys.sfx('trap');
    const t = ch.trapId;
    if (t === 'none') return;
    const trapObj = window.GAME_DATA.traps.find(x => x.id === t);
    this.log(`💥 กับดักทำงาน: [${trapObj.name}]!`, 'log-dmg');

    if (t === 'needle' && opener) {
      this.tryApplyStatusToHero(opener, 'POISON', 0.85);
      this.damageHero(opener, 8 + ch.tier * 4);
    } else if (t === 'bolt' && opener) {
      this.damageHero(opener, 14 + ch.tier * 7);
    } else if (t === 'gas') {
      this.state.party.forEach(p => { if (this.isAlive(p)) this.tryApplyStatusToHero(p, 'POISON', 0.55); });
    } else if (t === 'fire_rune') {
      this.state.party.forEach(p => { if (this.isAlive(p)) this.damageHero(p, 10 + ch.tier * 6); });
    } else if (t === 'blaster') {
      this.state.party.forEach(p => {
        if (this.isAlive(p) && (p.maxMp.mage[0] > 0 || p.maxMp.priest[0] > 0)) {
          p.mp.mage = [0, 0, 0, 0];
          this.tryApplyStatusToHero(p, 'PARA', 0.40);
        }
      });
    } else if (t === 'teleporter') {
      const fObj = window.GAME_DATA.floors[this.state.floor];
      const safeX = (fObj?.grid?.[2]?.[1] && fObj.grid[2][1] !== '#') ? 1 : (fObj?.stairsUp?.x ?? 1);
      const safeY = (fObj?.grid?.[2]?.[1] && fObj.grid[2][1] !== '#') ? 2 : (fObj?.stairsUp?.y ?? 1);
      this.state.x = safeX;
      this.state.y = safeY;
      this.state.dir = this.findOpenDirAt(this.state.floor, safeX, safeY, 2);
      this.revealAround(this.state.floor, safeX, safeY, 1);
      if (this.renderer && this.renderer.snapToState) this.renderer.snapToState(this.state);
      this.log('🌀 วงเวทกับดักส่งปาร์ตี้วาร์ปกลับไปยังโถงทางเข้าชั้น!', 'log-spell');
    }
  }

  awardChestLoot(ch) {
    if (!this.state.stats) this.state.stats = this.createDefaultStats();
    this.state.stats.chestsOpened = (this.state.stats.chestsOpened || 0) + 1;

    const goldAmt = this.rand(45, 95) * ch.tier;
    this.state.gold += goldAmt;
    this.recordGoldEarned(goldAmt, false);
    const pool = window.GAME_DATA.lootPools[ch.tier] || window.GAME_DATA.lootPools[5] || window.GAME_DATA.lootPools[1];
    const itemId = ch.bonusItem || pool[this.rand(0, pool.length - 1)];
    const tmpl = window.GAME_DATA.items[itemId];
    const unidEquipChance = (ch.difficulty || 1) >= 2 ? 0.82 : 0.65;
    const isIdentified = tmpl.type === 'consumable' || tmpl.type === 'key' || tmpl.type === 'quest' || Math.random() >= unidEquipChance;
    const added = this.addInventoryItem(itemId, isIdentified, { countCollect: true });
    let chestOverflow = null;
    if (added) {
      const shown = this.getItemDisplayName(added);
      this.log(`💰 เปิดหีบได้รับ ${goldAmt} Gold และไอเทม [${shown}]!`, 'log-loot');
    } else {
      chestOverflow = [{ itemId, identified: isIdentified, countCollect: true }];
      const shown = isIdentified ? tmpl.name : `${tmpl.unidName || 'ไอเทมปริศนา'} (?)`;
      this.log(`💰 เปิดหีบได้รับ ${goldAmt} Gold แต่กระเป๋าเต็ม! ไอเทม [${shown}] รอการเคลียร์ช่องว่าง`, 'log-dmg');
    }
    this.checkAchievements();

    this.state.chest = null;
    this.state.stepsSinceCombat = 0;
    if (!this.state.party.some(p => this.isAlive(p))) {
      this.handleTotalPartyWipe();
      return;
    }
    this.state.mode = 'dungeon';
    window.AudioSys.playBGM('dungeon');
    this.autoSave('เปิดหีบสมบัติ');
    this.notify();
    if (chestOverflow) {
      this.triggerBagFullForReward({
        sourceLabel: 'สมบัติจากหีบในเขาวงกต',
        rewardItems: chestOverflow,
        neededSlots: this.countNormalRewardSlots(chestOverflow),
        isOverflow: true,
        onReady: () => this.deliverPendingOverflowItems(chestOverflow, 'สมบัติจากหีบในเขาวงกต')
      });
    }
  }

  // ==========================================================================
  // ITEMS, EQUIPMENT, TOWN SERVICES & CHARACTER PROGRESSION
  // ==========================================================================
  useConsumableItem(uid, targetAllyIdx = 0, actorName = '') {
    const idx = this.state.inventory.findIndex(i => i.uid === uid);
    if (idx === -1) return false;
    const entry = this.state.inventory[idx];
    const tmpl = window.GAME_DATA.items[entry.id];
    if (!tmpl || tmpl.type !== 'consumable') return false;
    const ally = this.state.party[targetAllyIdx];

    if (tmpl.effect === 'heal') {
      if (!this.isAlive(ally)) return false;
      ally.hp = Math.min(ally.maxHp, ally.hp + tmpl.power);
      window.AudioSys.sfx('heal');
      if (this.state.mode === 'combat') this.triggerCombatVfx('heal', { targetParty: true, scale: 0.96 });
      this.log(`🧪 ${actorName || ally.name} ใช้ [${tmpl.name}] ฟื้นฟู ${ally.name} +${tmpl.power} HP`, 'log-heal');
    } else if (tmpl.effect === 'party_heal' || tmpl.effect === 'heal_party') {
      this.state.party.forEach(p => {
        if (this.isAlive(p)) p.hp = Math.min(p.maxHp, p.hp + tmpl.power);
      });
      window.AudioSys.sfx('heal');
      if (this.state.mode === 'combat') this.triggerCombatVfx('chorus', { targetParty: true, scale: 1.15 });
      this.log(`✨ ${actorName || 'ปาร์ตี้'} ใช้ [${tmpl.name}] ฟื้นฟูสมาชิกที่มีชีวิตทุกคนคนละ +${tmpl.power} HP!`, 'log-heal');
    } else if (tmpl.effect === 'mp') {
      if (!this.isAlive(ally)) return false;
      for (let t = 0; t < 4; t++) {
        ally.mp.mage[t] = Math.min(ally.maxMp.mage[t], ally.mp.mage[t] + tmpl.power);
        ally.mp.priest[t] = Math.min(ally.maxMp.priest[t], ally.mp.priest[t] + tmpl.power);
      }
      window.AudioSys.sfx('heal');
      if (this.state.mode === 'combat') this.triggerCombatVfx('heal', { targetParty: true, color: '#74b9ff', scale: 0.96 });
      this.log(`💧 ฟื้นฟูแต้มเวทมนตร์ของ ${ally.name} ด้วย [${tmpl.name}]!`, 'log-heal');
    } else if (tmpl.effect === 'mp_all') {
      if (!this.isAlive(ally)) return false;
      for (let t = 0; t < 4; t++) {
        ally.mp.mage[t] = ally.maxMp.mage[t];
        ally.mp.priest[t] = ally.maxMp.priest[t];
      }
      const bonusHp = tmpl.healHp || 120;
      ally.hp = Math.min(ally.maxHp, ally.hp + bonusHp);
      window.AudioSys.sfx('heal');
      if (this.state.mode === 'combat') this.triggerCombatVfx('chorus', { targetParty: true, scale: 1.16 });
      this.log(`🌟 ${actorName || ally.name} ใช้ [${tmpl.name}] ฟื้นฟูแต้มเวทมนตร์เต็มทุกช่องและ +${bonusHp} HP ให้ ${ally.name}!`, 'log-heal');
    } else if (tmpl.effect === 'cure_poison') {
      if (ally && ally.status === 'POISON') ally.status = 'OK';
      window.AudioSys.sfx('heal');
      this.log(`🌿 ล้างพิษให้ ${ally ? ally.name : ''} เรียบร้อย!`, 'log-heal');
    } else if (tmpl.effect === 'cure_para') {
      if (ally && ['PARA', 'SLEEP', 'SILENCE'].includes(ally.status)) ally.status = 'OK';
      window.AudioSys.sfx('heal');
      this.log(`✨ คลายสถานะผิดปกติให้ ${ally ? ally.name : ''}!`, 'log-heal');
    } else if (tmpl.effect === 'purify') {
      this.purifyCorruption(tmpl.power || 28, `🧂 ใช้ [${tmpl.name}] ชำระล้างไอหมอกอเวจีลง -${tmpl.power || 28}%!`);
      window.AudioSys.sfx('heal');
    } else if (tmpl.effect === 'purify_party') {
      const healPwr = tmpl.healPower || 45;
      this.state.party.forEach(p => {
        if (this.isAlive(p)) p.hp = Math.min(p.maxHp, p.hp + healPwr);
      });
      this.purifyCorruption(tmpl.power || 65, `🌟 ใช้ [${tmpl.name}] ชำระไอหมอกอเวจี -${tmpl.power || 65}% และฟื้นฟูทั้งปาร์ตี้คนละ +${healPwr} HP!`);
      window.AudioSys.sfx('heal');
      if (this.state.mode === 'combat') this.triggerCombatVfx('chorus', { targetParty: true, scale: 1.18 });
    } else if (tmpl.effect === 'light') {
      this.state.lightSteps = 110;
      window.AudioSys.sfx('heal');
      this.log('🏮 จุดน้ำมันตะเกียงเวทมนตร์ ส่องทางสว่างนาน 110 ก้าว!', 'log-heal');
    } else if (tmpl.effect === 'warp_town') {
      if (this.state.mode === 'combat') {
        this.log('⚠️ ม้วนคัมภีร์กลับเมืองใช้ได้เฉพาะนอกการต่อสู้!', 'log-dmg');
        return false;
      }
      this.state.inventory.splice(idx, 1);
      window.AudioSys.sfx('secret');
      this.returnToTown('📜 ม้วนคัมภีร์ส่องแสงพากองกำลังวาร์ปกลับปราการอัลเดนการ์ดทันที!');
      return true;
    }

    this.state.inventory.splice(idx, 1);
    this.autoSave(`ใช้ไอเทม ${tmpl.name}`);
    this.notify();
    return true;
  }

  equipItem(heroIdx, uid) {
    const hero = this.state.party[heroIdx];
    const bagIdx = this.state.inventory.findIndex(i => i.uid === uid);
    if (!hero || bagIdx === -1) return false;
    const entry = this.state.inventory[bagIdx];
    if (!entry.identified) {
      window.AudioSys.sfx('bump');
      this.log('⚠️ ไม่สามารถสวมใส่วัตถุปริศนา (?) โดยตรงได้! กรุณาให้สังฆราชส่องประเมินค่าหรือตรวจที่ร้านค้าก่อน', 'log-dmg');
      return false;
    }
    const tmpl = window.GAME_DATA.items[entry.id];
    if (!tmpl || !tmpl.slot) return false;

    if (!this.canHeroEquipItem(hero, tmpl)) {
      window.AudioSys.sfx('bump');
      this.log(`⚠️ อาชีพของ ${hero.name} ไม่สามารถสวมใส่ [${this.getItemDisplayName(entry)}] ได้!`, 'log-dmg');
      return false;
    }

    if (tmpl.slot === 'shield') {
      const curWep = hero.equip.weapon ? window.GAME_DATA.items[hero.equip.weapon.id] : null;
      if (this.isTwoHandedWeapon(curWep)) {
        window.AudioSys.sfx('bump');
        this.log(`⚠️ ไม่สามารถสวมใส่โล่/คัมภีร์มือซ้ายได้ขณะถือศาสตราสองมือหรือคันธนู [${curWep.name}]!`, 'log-dmg');
        return false;
      }
    }

    const cur = hero.equip[tmpl.slot];
    if (cur && window.GAME_DATA.items[cur.id]?.cursed) {
      window.AudioSys.sfx('bump');
      this.log('💀 อุปกรณ์เดิมติดคำสาป! ต้องถอนคำสาปที่วิหารแสงดาราก่อน!', 'log-dmg');
      return false;
    }

    let autoUnequippedShield = null;
    const unequippedList = [];
    if (cur) unequippedList.push(cur);
    if (tmpl.slot === 'weapon' && this.isTwoHandedWeapon(tmpl) && hero.equip.shield) {
      if (window.GAME_DATA.items[hero.equip.shield.id]?.cursed) {
        window.AudioSys.sfx('bump');
        this.log('💀 โล่มือซ้ายติดคำสาป ไม่สามารถถอดออกเพื่อถืออาวุธสองมือได้!', 'log-dmg');
        return false;
      }
      unequippedList.push(hero.equip.shield);
      autoUnequippedShield = hero.equip.shield;
    }

    // อนุญาตให้สลับอุปกรณ์ได้แม้กระเป๋าเต็ม (1-ต่อ-1 -> netSlotDelta <= 0)
    // แต่หากต้องถอดอุปกรณ์เดิมมากกว่า 1 ชิ้นและเกินความจุกระเป๋า ให้แจ้งเตือนด้วย Popup
    const netSlotDelta = unequippedList.length - 1;
    const maxSlots = this.getMaxBagSlots();
    const curBagCount = this.getBagCount();
    if (unequippedList.length > 1 && curBagCount + netSlotDelta > maxSlots) {
      window.AudioSys.sfx('bump');
      const removedNames = unequippedList.map(it => this.getItemDisplayName(it)).join(' + ');
      this.log(`⚠️ พื้นที่จัดเก็บไอเทมไม่พอ! การสวม [${tmpl.name}] ต้องถอดอุปกรณ์ ${unequippedList.length} ชิ้น (${removedNames}) แต่กระเป๋าเต็ม (${curBagCount}/${maxSlots})`, 'log-dmg');
      if (typeof this.onNotice === 'function') {
        this.onNotice({
          title: '⚠️ พื้นที่จัดเก็บไอเทมไม่พอ',
          message: `ไม่สามารถสวมใส่ [${tmpl.name}] ได้ เนื่องจากต้องถอดอุปกรณ์เดิม ${unequippedList.length} ชิ้น (${removedNames}) กลับเข้ากระเป๋า`,
          detail: `กระเป๋าปัจจุบัน: ${curBagCount} / ${maxSlots} ช่อง (ต้องการช่องว่างเพิ่มอย่างน้อย ${netSlotDelta} ช่อง — กรุณาขายหรือทิ้งไอเทมก่อน)`
        });
      }
      return false;
    }
    if (autoUnequippedShield) {
      hero.equip.shield = null;
    }

    this.state.inventory.splice(bagIdx, 1);
    if (cur) this.state.inventory.push(cur);
    if (autoUnequippedShield) this.state.inventory.push(autoUnequippedShield);
    this.recordDiscoveredItem(entry.id);
    hero.equip[tmpl.slot] = entry;
    this.syncHeroMaxHp(hero, true);

    if (autoUnequippedShield) {
      const shName = window.GAME_DATA.items[autoUnequippedShield.id]?.name || 'โล่';
      this.log(`🛡️ ถอด [${shName}] เก็บเข้ากระเป๋าอัตโนมัติเพื่อถืออาวุธสองมือ`, 'log-sys');
    }
    if (tmpl.cursed) {
      window.AudioSys.sfx('trap');
      this.log(`💀 คำสาปทำงาน! [${tmpl.name}] ยึดติดกับร่างของ ${hero.name}!`, 'log-dmg');
    } else {
      window.AudioSys.sfx('click');
      this.log(`⚔️ ${hero.name} สวมใส่ [${tmpl.name}]`, 'log-sys');
    }
    this.autoSave(`สวมใส่ ${tmpl.name}`);
    this.notify();
    return true;
  }

  unequipSlot(heroIdx, slot) {
    const hero = this.state.party[heroIdx];
    const cur = hero?.equip[slot];
    if (!cur) return;
    if (window.GAME_DATA.items[cur.id]?.cursed) {
      this.log(`💀 [${window.GAME_DATA.items[cur.id].name}] ติดคำสาป! ไปที่วิหารเพื่อชำระล้าง`, 'log-dmg');
      return;
    }
    const maxSlots = this.getMaxBagSlots();
    if (this.getBagCount() >= maxSlots) {
      this.log(`⚠️ กระเป๋าเต็ม (${this.getBagCount()}/${maxSlots})!`, 'log-dmg');
      return;
    }
    hero.equip[slot] = null;
    this.state.inventory.push(cur);
    this.syncHeroMaxHp(hero, false);
    window.AudioSys.sfx('click');
    this.autoSave('ถอดอุปกรณ์');
    this.notify();
  }

  restAtInn(tierIdx) {
    const rooms = [
      { name: 'ลานผิงไฟนักเดินทาง (Hearthside Bench)', cost: 0,   hpRecover: 0,   mpRecover: true },
      { name: 'ห้องพักเตียงรวม (Common Bunk)',  cost: 30,  hpRecover: 30,  mpRecover: true },
      { name: 'ห้องพักนักรบ (Warrior Room)', cost: 85, hpRecover: 90, mpRecover: true },
      { name: 'ห้องรับรองขุนศึก (Captain Quarters)', cost: 180, hpRecover: 999, mpRecover: true },
      { name: 'ห้องสูทปฐมกษัตริย์ (Sovereign Suite)', cost: 350, hpRecover: 999, mpRecover: true, bonusCure: true }
    ];
    const rm = rooms[tierIdx] || rooms[0];
    if (this.state.gold < rm.cost) {
      this.log('⚠️ ทองคำไม่เพียงพอสำหรับค่าที่พัก!', 'log-dmg');
      return;
    }
    this.state.gold -= rm.cost;
    let leveledAny = false;

    this.state.party.forEach(h => {
      if (!this.isAlive(h)) return;
      if (rm.hpRecover > 0) h.hp = Math.min(h.maxHp, h.hp + rm.hpRecover);
      if (rm.bonusCure && ['POISON', 'SLEEP', 'SILENCE'].includes(h.status)) h.status = 'OK';
      if (rm.mpRecover) {
        for (let t = 0; t < 4; t++) {
          h.mp.mage[t] = h.maxMp.mage[t];
          h.mp.priest[t] = h.maxMp.priest[t];
        }
      }
      // Paid Inn Rest: Level-Up Progression & Bishop Mystic Identify Recharge
      if (tierIdx > 0) {
        while (h.exp >= this.expForNextLevel(h.level)) {
          h.level += 1;
          leveledAny = true;
          const cls = window.GAME_DATA.classes[h.classId];
          const vitMod = Math.max(1, Math.floor((h.baseStats.vit - 7) / 2));
          const hpGain = this.rand(4, cls.hpDie) + vitMod;
          h.baseMaxHp = (h.baseMaxHp || h.maxHp) + hpGain;
          this.syncHeroMaxHp(h, true);
          h.hp = h.maxHp;
          h.skillPoints = (h.skillPoints || 0) + 1;
          for (const st of ['str', 'int', 'pie', 'vit', 'agi', 'luk']) {
            if (Math.random() < 0.50 && h.baseStats[st] < 24) h.baseStats[st] += 1;
          }
          const newSpells = this.learnSpellsForHero(h, true);
          this.log(`🎉 LEVEL UP! ${h.name} เลื่อนเป็น Lv.${h.level} (Max HP +${hpGain}, แต้มทักษะ SP +1)${newSpells.length ? ' เรียนรู้เวทใหม่: ' + newSpells.join(', ') : ''}!`, 'log-loot');
        }
        if (this.getHeroEffectiveBishopLevel(h) > 0) {
          this.ensureHeroIdentifyCharges(h, true);
        }
      }
    });

    if (tierIdx > 0) {
      const purifyAmt = [0, 25, 50, 80, 100][tierIdx] || 25;
      this.purifyCorruption(purifyAmt);
    }
    if (rm.cost > 0) {
      window.AudioSys.sfx('coin');
      setTimeout(() => window.AudioSys.sfx(leveledAny ? 'levelup' : 'heal'), 160);
    } else {
      window.AudioSys.sfx(leveledAny ? 'levelup' : 'heal');
    }
    this.log(`🛏️ พักผ่อนที่ [${rm.name}] เรียบร้อยแล้ว!`, 'log-heal');
    this.saveGame(true);
    this.notify();
  }

  templeService(heroIdx, type) {
    const h = this.state.party[heroIdx];
    if (!h) return;
    const costMap = { cure: 60, uncurse: 120, revive_dead: 180, revive_ashes: 380 };
    const cost = costMap[type] || 100;
    if (this.state.gold < cost) {
      this.log('⚠️ ทองคำไม่พอสำหรับค่าทำพิธีของวิหาร!', 'log-dmg');
      return;
    }
    this.state.gold -= cost;

    if (type === 'cure') {
      h.status = 'OK';
      window.AudioSys.sfx('heal');
      this.log(`⛪ วิหารชำระล้างพิษและอัมพาตให้ ${h.name} สำเร็จ!`, 'log-heal');
    } else if (type === 'uncurse') {
      for (const s of ['weapon', 'armor', 'shield', 'relic']) {
        if (h.equip[s] && window.GAME_DATA.items[h.equip[s].id]?.cursed) {
          h.equip[s] = null;
        }
      }
      window.AudioSys.sfx('heal');
      this.log(`⛪ สลายไอเทมต้องสาปออกจากร่าง ${h.name} สำเร็จ!`, 'log-heal');
    } else if (type === 'revive_dead') {
      const chance = Math.min(0.95, 0.76 + h.baseStats.vit * 0.015);
      if (Math.random() < chance) {
        h.status = 'OK';
        h.hp = Math.max(8, Math.floor(h.maxHp * 0.5));
        window.AudioSys.sfx('levelup');
        this.log(`🕊️ พิธีชุบชีวิตสำเร็จ! ${h.name} ฟื้นคืนลมหายใจอีกครั้ง!`, 'log-heal');
      } else {
        h.status = 'ASHES';
        window.AudioSys.sfx('trap');
        this.log(`🕯️ พิธีกรรมสั่นคลอน! ร่างของ ${h.name} กลายเป็นเถ้าถ่าน (ASHES) ต้องใช้พิธีชุบชีวิตขั้นสูง!`, 'log-dmg');
      }
    } else if (type === 'revive_ashes') {
      h.status = 'OK';
      h.hp = h.maxHp;
      window.AudioSys.sfx('levelup');
      this.log(`🌟 มหาปาฏิหาริย์แห่งแสงดารา! ${h.name} ฟื้นคืนจากเถ้าถ่านอย่างสมบูรณ์!`, 'log-heal');
    }
    this.saveGame(true);
    this.notify();
  }

  templePurifyParty() {
    const curCorr = Math.round(Number(this.state?.corruption) || 0);
    if (curCorr <= 0) {
      this.log('✨ ปาร์ตี้ปราศจากไอหมอกแห่งห้วงเหวอยู่แล้ว', 'log-sys');
      return false;
    }
    const cost = 90;
    if (this.state.gold < cost) {
      this.log('⚠️ ทองคำไม่พอสำหรับพิธีชำระไอหมอกอเวจี (90 G)!', 'log-dmg');
      return false;
    }
    this.state.gold -= cost;
    this.state.corruption = 0;
    window.AudioSys.sfx('heal');
    this.log('⛪ มหาวิหารแสงดาราประกอบพิธีชำระล้างไอหมอกแห่งห้วงเหวให้ปาร์ตี้จนบริสุทธิ์ 100%!', 'log-heal');
    this.saveGame(true);
    this.notify();
    return true;
  }

  canCraftForgeRecipe(recipeId) {
    const recipe = (window.GAME_DATA.forgeRecipes || []).find(r => r.id === recipeId);
    if (!recipe || !this.state) return { ok: false, reason: 'ไม่พบสูตรหลอม' };
    if (this.state.mode !== 'town') return { ok: false, reason: 'หลอมได้เฉพาะในเมือง' };
    if (this.state.gold < recipe.goldCost) return { ok: false, reason: 'ทองคำไม่พอ' };
    const resTmpl = window.GAME_DATA.items[recipe.resultId];
    const isSpecial = resTmpl && (resTmpl.type === 'key' || resTmpl.type === 'quest');
    const maxSlots = this.getMaxBagSlots();
    if (!isSpecial && this.getBagCount() >= maxSlots) return { ok: false, reason: `กระเป๋าเต็ม (${maxSlots}/${maxSlots})` };
    for (const mat of (recipe.materials || [])) {
      if (this.countQuestItem(mat.itemId) < mat.count) {
        return { ok: false, reason: 'วัตถุดิบอสูรไม่ครบ' };
      }
    }
    return { ok: true, recipe, resultItem: resTmpl };
  }

  craftForgeRecipe(recipeId) {
    const chk = this.canCraftForgeRecipe(recipeId);
    if (!chk.ok) {
      this.log(`⚠️ ไม่สามารถหลอมได้: ${chk.reason}`, 'log-dmg');
      return { ok: false, reason: chk.reason };
    }
    const { recipe, resultItem } = chk;
    this.state.gold -= recipe.goldCost;
    for (const mat of (recipe.materials || [])) {
      this.removeQuestItems(mat.itemId, mat.count);
    }
    this.addInventoryItem(recipe.resultId, true, { countCollect: true });
    if (!this.state.stats) this.state.stats = this.createDefaultStats();
    this.state.stats.itemsForged = (this.state.stats.itemsForged || 0) + 1;
    window.AudioSys.sfx('levelup');
    setTimeout(() => window.AudioSys.sfx('coin'), 170);
    this.log(`🔥 โรงหลอมอสูรตีศาสตราสำเร็จ! ได้รับ [${resultItem ? resultItem.name : recipe.resultId}]!`, 'log-loot');
    this.checkAchievements();
    this.saveGame(true);
    this.notify();
    return { ok: true, item: resultItem };
  }

  changeHeroClass(heroIdx, newClassId) {
    const h = this.state.party[heroIdx];
    const cls = window.GAME_DATA.classes[newClassId];
    if (!h || !cls || h.classId === newClassId) return false;
    if (!cls.align.includes(h.align)) {
      this.log(`⚠️ อุปนิสัยของ ${h.name} ไม่สอดคล้องกับอาชีพ [${cls.name}]!`, 'log-dmg');
      return false;
    }
    if (cls.minLevel && h.level < cls.minLevel) {
      this.log(`⚠️ ${h.name} ต้องฝึกฝนจนถึง Lv.${cls.minLevel} ขึ้นไปก่อนจึงจะเปลี่ยนเป็น [${cls.name}] ได้!`, 'log-dmg');
      return false;
    }
    for (const [k, reqVal] of Object.entries(cls.req || {})) {
      if (h.baseStats[k] < reqVal) {
        this.log(`⚠️ ค่าสถานะ ${k.toUpperCase()} ของ ${h.name} ยังไม่ถึงเกณฑ์ (${reqVal})!`, 'log-dmg');
        return false;
      }
    }
    const meta = this.parsePortraitMeta(h.portrait, h.gender || 'm');
    h.gender = h.gender === 'f' ? 'f' : meta.gender;
    h.classId = newClassId;
    if (h.subClassId === newClassId) h.subClassId = null;
    for (const slot of ['weapon', 'armor', 'shield', 'relic']) {
      const eq = h.equip[slot];
      if (eq) {
        const tmpl = window.GAME_DATA.items[eq.id];
        if (tmpl && !this.canHeroEquipItem(h, tmpl) && !tmpl.cursed) {
          h.equip[slot] = null;
          this.state.inventory.push(eq);
        }
      }
    }
    h.portrait = this.buildPortraitPath(newClassId, h.gender, meta.variant);
    h.level = 1;
    h.exp = 0;
    h.baseMaxHp = Math.max(18, Math.floor((h.baseMaxHp || h.maxHp) * 0.72));
    this.syncHeroMaxHp(h, false);
    h.hp = h.maxHp;
    this.learnSpellsForHero(h, true);
    this.ensureHeroIdentifyCharges(h, true);
    window.AudioSys.sfx('levelup');
    this.log(`🎖️ ${h.name} เปลี่ยนอาชีพเป็น [${cls.name}] สำเร็จ! (คงเวทมนตร์และทักษะเสริมที่เคยเรียนรู้ไว้ทั้งหมด!)`, 'log-loot');
    this.saveGame(true);
    this.notify();
    return true;
  }

  upgradeHeroSubSkill(heroIdx, skillId, isRoster = false) {
    const list = isRoster ? this.state.roster : this.state.party;
    const h = list && list[heroIdx];
    const sk = window.GAME_DATA?.subSkills?.[skillId];
    if (!h || !sk) return { ok: false, reason: 'ไม่พบข้อมูลทักษะ' };
    if (!h.subSkills) h.subSkills = {};
    const curRank = h.subSkills[skillId] || 0;
    const maxRank = sk.maxRank || 3;
    const cost = sk.costPerRank || 1;
    if (curRank >= maxRank) {
      this.log(`⚠️ [${sk.name}] ของ ${h.name} อยู่ที่ระดับสูงสุด (Lv.${maxRank}) แล้ว!`, 'log-sys');
      return { ok: false, reason: 'ระดับสูงสุดแล้ว' };
    }
    if ((h.skillPoints || 0) < cost) {
      window.AudioSys.sfx('bump');
      this.log(`⚠️ แต้มทักษะ (SP) ของ ${h.name} ไม่เพียงพอ! (ต้องการ ${cost} SP — ได้รับเมื่ออัปเลเวลที่โรงแรม)`, 'log-dmg');
      return { ok: false, reason: 'แต้ม SP ไม่พอ' };
    }
    h.skillPoints -= cost;
    h.subSkills[skillId] = curRank + 1;
    this.syncHeroMaxHp(h, true);
    this.ensureHeroIdentifyCharges(h, false);
    window.AudioSys.sfx('levelup');
    this.log(`📘 ${h.name} ยกระดับทักษะเสริม [${sk.name}] เป็น Rank ${curRank + 1}/${maxRank}!`, 'log-loot');
    this.saveGame(true);
    this.notify();
    return { ok: true, rank: curRank + 1 };
  }

  getDualClassCandidates(hero) {
    if (!hero) return [];
    const classes = window.GAME_DATA?.classes || {};
    return Object.values(classes)
      .filter(cls => cls.id !== hero.classId)
      .map(cls => {
        const reasons = [];
        if ((hero.level || 1) < 8) reasons.push('ต้องมีเลเวล 8 ขึ้นไป');
        if (!cls.align.includes(hero.align)) reasons.push(`อุปนิสัยไม่ตรง (${cls.align.join('/')})`);
        for (const [k, reqVal] of Object.entries(cls.req || {})) {
          if ((hero.baseStats?.[k] || 0) < reqVal) {
            reasons.push(`${k.toUpperCase()} ${hero.baseStats?.[k] || 0}/${reqVal}`);
          }
        }
        return {
          classId: cls.id,
          cls,
          isCurrentSub: hero.subClassId === cls.id,
          eligible: reasons.length === 0,
          reasons
        };
      });
  }

  setHeroDualClass(heroIdx, subClassId, isRoster = false) {
    if (this.state.mode !== 'town') {
      this.log('⚠️ การปลุกสายเลือดอาชีพรอง (Dual Class) ทำได้เฉพาะในปราการอัลเดนการ์ดเท่านั้น!', 'log-dmg');
      return { ok: false };
    }
    const list = isRoster ? this.state.roster : this.state.party;
    const h = list && list[heroIdx];
    const cls = window.GAME_DATA?.classes?.[subClassId];
    if (!h || !cls || subClassId === h.classId) return { ok: false };
    if ((h.level || 1) < 8) {
      window.AudioSys.sfx('bump');
      this.log(`⚠️ ${h.name} ต้องมีเลเวล 8 ขึ้นไปจึงจะปลุกสายเลือดอาชีพรอง (Dual Class) ได้!`, 'log-dmg');
      return { ok: false };
    }
    const cand = this.getDualClassCandidates(h).find(c => c.classId === subClassId);
    if (!cand || !cand.eligible) {
      window.AudioSys.sfx('bump');
      this.log(`⚠️ ${h.name} ยังไม่ผ่านเกณฑ์อาชีพรอง [${cls.name}]: ${(cand?.reasons || []).join(', ')}`, 'log-dmg');
      return { ok: false };
    }
    h.subClassId = subClassId;
    h.subSkillCd = 0;
    this.learnSpellsForHero(h, true);
    this.ensureHeroIdentifyCharges(h, true);
    this.syncHeroMaxHp(h, true);
    window.AudioSys.sfx('levelup');
    this.log(`🌟 ${h.name} ปลุกสายเลือดอาชีพรอง (Dual Class): [${cls.name}] สำเร็จ! ปลดล็อกสกิล อาวุธ และเวทมนตร์สายที่สอง!`, 'log-loot');
    this.saveGame(true);
    this.notify();
    return { ok: true };
  }

  setHeroPortrait(heroIdx, gender, variant, isRoster = false) {
    const list = isRoster ? this.state.roster : this.state.party;
    const h = list && list[heroIdx];
    if (!h) return false;
    const normGender = gender === 'f' ? 'f' : 'm';
    const normVar = Math.max(1, Math.min(5, parseInt(variant, 10) || 1));
    h.gender = normGender;
    h.portrait = this.buildPortraitPath(h.classId, normGender, normVar);
    window.AudioSys.sfx('click');
    this.saveGame(true);
    this.notify();
    return true;
  }

  // ==========================================================================
  // MULTI-SLOT SAVE MANAGER (AUTO-SAVE + 3 MANUAL SLOTS + LEGACY MIGRATION)
  // ==========================================================================
  sanitizeStateSnapshot(rawState) {
    const st = JSON.parse(JSON.stringify(rawState || {}));
    st.floor = Math.max(1, Math.min(6, st.floor || 1));
    st.maxFloorReached = Math.max(1, Math.min(6, st.maxFloorReached || 1));
    st.ironman = !!st.ironman;
    st.ironmanFailed = !!st.ironmanFailed;
    st.victoryAchieved = !!(st.victoryAchieved || st.gameCleared);
    st.gameCleared = !!(st.gameCleared || st.victoryAchieved);
    st.secretBossDefeated = !!st.secretBossDefeated;
    st.explored = st.explored || {};
    st.discoveredSecrets = st.discoveredSecrets || {};
    st.unlockedDoors = st.unlockedDoors || {};
    st.openDoors = st.openDoors || {};
    st.completedEvents = st.completedEvents || {};
    st.bossRematchState = (st.bossRematchState && typeof st.bossRematchState === 'object') ? st.bossRematchState : {};
    st.activatedSwitches = st.activatedSwitches || {};
    st.discoveredClues = st.discoveredClues || {};
    st.discoveredCombos = st.discoveredCombos || {};
    st.npcRewarded = st.npcRewarded || {};
    st.claimedMilestones = st.claimedMilestones || {};
    st.quests = st.quests || {};
    st.stats = Object.assign(this.createDefaultStats(), st.stats || {});
    st.achievementsUnlocked = st.achievementsUnlocked || {};
    st.achievementsClaimed = st.achievementsClaimed || {};
    st.seenMonsters = (st.seenMonsters && typeof st.seenMonsters === 'object') ? st.seenMonsters : {};
    st.discoveredItems = (st.discoveredItems && typeof st.discoveredItems === 'object') ? st.discoveredItems : {};
    st.torchMode = ['blazing', 'steady', 'stealth'].includes(st.torchMode) ? st.torchMode : 'steady';
    st.corruption = Math.max(0, Math.min(100, Number(st.corruption) || 0));
    st.minimapZoom = !!st.minimapZoom;
    st.corpseMarker = (st.corpseMarker && typeof st.corpseMarker === 'object') ? st.corpseMarker : null;
    st.stepsSinceCombat = st.stepsSinceCombat ?? 4;
    st.logs = Array.isArray(st.logs) ? st.logs.slice(-60) : [];
    st.party = Array.isArray(st.party) ? st.party : [];
    st.roster = Array.isArray(st.roster) ? st.roster : [];

    const starterPortraitMap = [
      { match: 'Aldric', gender: 'm', variant: 1 },
      { match: 'Thorgar', gender: 'm', variant: 2 },
      { match: 'Renji', gender: 'm', variant: 1 },
      { match: 'Lyra', gender: 'f', variant: 1 },
      { match: 'Seraphina', gender: 'f', variant: 3 },
      { match: 'Celes', gender: 'f', variant: 1 },
      { match: 'Aurelia', gender: 'f', variant: 1 }
    ];
    [...st.party, ...st.roster].forEach((h) => {
      if (!h) return;
      const preset = starterPortraitMap.find(p => (h.name || '').includes(p.match));
      if (h.gender !== 'm' && h.gender !== 'f') {
        const pMeta = this.parsePortraitMeta(h.portrait, preset ? preset.gender : 'm');
        h.gender = pMeta.gender;
      }
      if (!h.portrait || !h.portrait.startsWith('assets/portraits/')) {
        const v = preset ? preset.variant : 1;
        h.portrait = this.buildPortraitPath(h.classId || 'fighter', h.gender, v);
      }
      h.subClassId = h.subClassId || null;
      h.subSkills = (h.subSkills && typeof h.subSkills === 'object') ? h.subSkills : {};
      if (typeof h.skillPoints !== 'number' || Number.isNaN(h.skillPoints)) {
        const spentSp = Object.values(h.subSkills).reduce((s, r) => s + (Number(r) || 0), 0);
        h.skillPoints = Math.max(0, (h.level || 1) - spentSp);
      }
      h.subSkillCd = h.subSkillCd || 0;
      if (typeof h.baseMaxHp !== 'number' || Number.isNaN(h.baseMaxHp) || h.baseMaxHp < 1) {
        h.baseMaxHp = Math.max(10, h.maxHp || 18);
      }
      this.syncHeroMaxHp(h, false);
      this.learnSpellsForHero(h, false);
      this.ensureHeroIdentifyCharges(h, false);
      Object.values(h.equip || {}).forEach(eq => {
        if (eq && eq.id && eq.identified !== false) {
          this.recordDiscoveredItem(eq.id, st);
        }
      });
    });

    // Backfill Compendium (discoveredItems & seenMonsters) for legacy saves
    (st.inventory || []).forEach(it => {
      if (it && it.id && it.identified) this.recordDiscoveredItem(it.id, st);
    });
    Object.entries(st.npcRewarded || {}).forEach(([npcId, choiceId]) => {
      const npc = window.GAME_DATA?.npcs?.[npcId];
      const ch = (npc?.choices || []).find(c => c.id === choiceId);
      const rws = ch?.rewardItems || (ch?.rewardItem ? [ch.rewardItem] : []);
      rws.forEach(rId => this.recordDiscoveredItem(rId, st));
    });
    Object.values(window.GAME_DATA?.floors || {}).forEach(fl => {
      Object.values(fl.events || {}).forEach(ev => {
        if (!ev || !ev.id || !st.completedEvents?.[ev.id]) return;
        if (ev.rewardKey) this.recordDiscoveredItem(ev.rewardKey, st);
        if (ev.bonusItem && ev.type === 'puzzle') this.recordDiscoveredItem(ev.bonusItem, st);
        if (ev.keyId && ev.type === 'key_chest') this.recordDiscoveredItem(ev.keyId, st);
        if (ev.rewardItem) this.recordDiscoveredItem(ev.rewardItem, st);
        if (ev.type === 'boss' && ev.bossId) {
          if (!st.seenMonsters[ev.bossId]) {
            this.recordMonsterEncounter(ev.bossId, 1, 1, st);
          }
          (ev.guards || []).forEach(gSpec => {
            if (Array.isArray(gSpec) && gSpec[0] && !st.seenMonsters[gSpec[0]]) {
              this.recordMonsterEncounter(gSpec[0], gSpec[1] || 1, gSpec[1] || 1, st);
            }
          });
        }
      });
    });
    (window.GAME_DATA?.sideQuests || []).forEach(q => {
      const qSt = st.quests?.[q.id];
      if (!qSt) return;
      if (qSt.status === 'completed') {
        (q.reward?.items || q.rewards?.items || []).forEach(rId => this.recordDiscoveredItem(rId, st));
      }
      (q.objectives || []).forEach(obj => {
        const kCnt = qSt.kills?.[obj.id] || 0;
        if (kCnt > 0 && Array.isArray(obj.monsterIds) && obj.monsterIds[0] && !st.seenMonsters[obj.monsterIds[0]]) {
          this.recordMonsterEncounter(obj.monsterIds[0], kCnt, kCnt, st);
        }
      });
    });

    if (st.mode === 'combat' || st.mode === 'chest') {
      st.mode = 'dungeon';
      st.combat = null;
      st.chest = null;
    }

    // Ensure legacy save coordinates never land inside solid walls on expanded grids
    const fObj = window.GAME_DATA?.floors?.[st.floor];
    if (fObj && Array.isArray(fObj.grid)) {
      const gh = fObj.grid.length;
      const gw = fObj.grid[0].length;
      if (typeof st.x !== 'number' || typeof st.y !== 'number' || st.y < 0 || st.y >= gh || st.x < 0 || st.x >= gw) {
        st.x = 1;
        st.y = 1;
      } else {
        const ch = fObj.grid[st.y][st.x];
        const sKey = `${st.floor}:${st.x},${st.y}`;
        if (ch === '#' || (ch === 'S' && !st.discoveredSecrets?.[sKey])) {
          st.x = 1;
          st.y = 1;
        }
      }
    }
    if (st.corpseMarker) {
      const cfObj = window.GAME_DATA?.floors?.[st.corpseMarker.floor];
      if (!cfObj || st.corpseMarker.y < 0 || st.corpseMarker.y >= cfObj.grid.length || st.corpseMarker.x < 0 || st.corpseMarker.x >= cfObj.grid[0].length || cfObj.grid[st.corpseMarker.y]?.[st.corpseMarker.x] === '#') {
        st.corpseMarker.x = 1;
        st.corpseMarker.y = 1;
      }
    }
    this.getMaxBagSlots(st);
    return st;
  }

  buildMetaFromState(snap, slotType = 'auto', reason = 'บันทึกการผจญภัย', savedAt = Date.now()) {
    const fObj = window.GAME_DATA?.floors?.[snap.floor || 1];
    const locText = snap.mode === 'town'
      ? '🏰 ปราการอัลเดนการ์ด'
      : `🕯️ ${fObj ? fObj.name : ('ชั้น B' + (snap.floor || 1) + 'F')} (${snap.x || 1}, ${snap.y || 1})`;

    const sideQuests = window.GAME_DATA?.sideQuests || [];
    const questsDone = sideQuests.filter(q => snap.quests?.[q.id]?.status === 'completed').length;
    const achUnlocked = Object.keys(snap.achievementsUnlocked || {}).length;

    const partyPreview = (snap.party || []).map(h => ({
      name: h.name,
      classId: h.classId,
      subClassId: h.subClassId || null,
      level: h.level || 1,
      hp: h.hp ?? 1,
      maxHp: h.maxHp ?? 1,
      status: h.status || 'OK',
      portrait: h.portrait || this.buildPortraitPath(h.classId || 'fighter', h.gender || 'm', 1)
    }));

    return {
      version: 3,
      slotType,
      savedAt,
      reason,
      mode: snap.mode || 'town',
      floor: snap.floor || 1,
      maxFloorReached: snap.maxFloorReached || 1,
      x: snap.x || 1,
      y: snap.y || 1,
      locationText: locText,
      gold: snap.gold || 0,
      ironman: !!snap.ironman,
      ironmanFailed: !!snap.ironmanFailed,
      victoryAchieved: !!snap.victoryAchieved,
      gameCleared: !!(snap.gameCleared || snap.victoryAchieved),
      secretBossDefeated: !!snap.secretBossDefeated,
      questsDone,
      achUnlocked,
      monstersKilled: snap.stats?.monstersKilled || 0,
      partyPreview
    };
  }

  migrateLegacySaveIfNeeded() {
    try {
      if (localStorage.getItem(this.SAVE_KEY_AUTO)) return;
      const rawLegacy = localStorage.getItem(this.SAVE_KEY_LEGACY);
      if (!rawLegacy) return;
      const parsed = JSON.parse(rawLegacy);
      if (parsed && parsed.state) {
        const snap = this.sanitizeStateSnapshot(parsed.state);
        const meta = this.buildMetaFromState(snap, 'auto', 'โอนย้ายข้อมูลเซฟล่าสุด', Date.now());
        const payload = { meta, state: snap, uidCounter: parsed.uidCounter || 2000 };
        localStorage.setItem(this.SAVE_KEY_AUTO, JSON.stringify(payload));
        localStorage.setItem(this.SAVE_KEY_LAST, JSON.stringify({ key: this.SAVE_KEY_AUTO, slotType: 'auto', savedAt: meta.savedAt }));
      }
    } catch (e) {
      console.warn('Legacy save migration skipped:', e);
    }
  }

  buildSavePayload(slotType = 'auto', reason = 'บันทึกอัตโนมัติ') {
    const snap = this.sanitizeStateSnapshot(this.state);
    const meta = this.buildMetaFromState(snap, slotType, reason, Date.now());
    return { meta, state: snap, uidCounter: this.uidCounter };
  }

  autoSave(reason = 'บันทึกอัตโนมัติ') {
    if (!this.sessionActive || !this.state) return false;
    try {
      const payload = this.buildSavePayload('auto', reason);
      const serialized = JSON.stringify(payload);
      localStorage.setItem(this.SAVE_KEY_AUTO, serialized);
      localStorage.setItem(this.SAVE_KEY_LEGACY, serialized);
      localStorage.setItem(this.SAVE_KEY_LAST, JSON.stringify({
        key: this.SAVE_KEY_AUTO,
        slotType: 'auto',
        savedAt: payload.meta.savedAt
      }));
      if (this.onAutoSave) this.onAutoSave(payload.meta);
      return true;
    } catch (e) {
      console.warn('AutoSave failed:', e);
      return false;
    }
  }

  saveToSlot(slotNum, customReason = '') {
    if (!this.state) return false;
    if (this.state.ironman) {
      window.AudioSys.sfx('bump');
      this.log('💀 โหมดผู้กล้าเหล็กกล้า (Ironman) บังคับใช้เฉพาะ Auto-Save เท่านั้น ไม่สามารถแยกเซฟลง Manual Slot ได้!', 'log-dmg');
      this.notify();
      return false;
    }
    try {
      const normNum = Math.max(1, Math.min(3, parseInt(slotNum, 10) || 1));
      const slotKey = this.SAVE_KEY_SLOTS[normNum - 1];
      const slotType = `slot_${normNum}`;
      const reason = customReason || `บันทึกด้วยตนเอง (Slot ${normNum})`;
      this.sessionActive = true;

      const payload = this.buildSavePayload(slotType, reason);
      localStorage.setItem(slotKey, JSON.stringify(payload));

      // Sync Auto-Save & Last-Used pointer as well
      const autoPayload = { ...payload, meta: { ...payload.meta, slotType: 'auto' } };
      const autoStr = JSON.stringify(autoPayload);
      localStorage.setItem(this.SAVE_KEY_AUTO, autoStr);
      localStorage.setItem(this.SAVE_KEY_LEGACY, autoStr);
      localStorage.setItem(this.SAVE_KEY_LAST, JSON.stringify({
        key: slotKey,
        slotType,
        savedAt: payload.meta.savedAt
      }));

      if (this.onAutoSave) this.onAutoSave(autoPayload.meta);
      this.log(`💾 บันทึกการผจญภัยลง [Manual Save Slot ${normNum}] สำเร็จ!`, 'log-heal');
      this.notify();
      return true;
    } catch (e) {
      console.warn('Save to slot failed:', e);
      return false;
    }
  }

  deleteSlot(slotNum) {
    try {
      const normNum = Math.max(1, Math.min(3, parseInt(slotNum, 10) || 1));
      const slotKey = this.SAVE_KEY_SLOTS[normNum - 1];
      localStorage.removeItem(slotKey);
      return true;
    } catch (e) {
      console.warn('Delete slot failed:', e);
      return false;
    }
  }

  parseSaveRecord(storageKey, slotType, label) {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return { key: storageKey, slotType, label, exists: false, meta: null, parsed: null };
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.state) {
        return { key: storageKey, slotType, label, exists: false, meta: null, parsed: null };
      }
      const snap = this.sanitizeStateSnapshot(parsed.state);
      const meta = parsed.meta
        ? Object.assign(this.buildMetaFromState(snap, slotType, parsed.meta.reason || label, parsed.meta.savedAt || 0), parsed.meta)
        : this.buildMetaFromState(snap, slotType, label, 0);
      return { key: storageKey, slotType, label, exists: true, meta, parsed: { ...parsed, state: snap, meta } };
    } catch (e) {
      console.warn('Failed reading save record:', storageKey, e);
      return { key: storageKey, slotType, label, exists: false, meta: null, parsed: null };
    }
  }

  getAllSavesSummary() {
    this.migrateLegacySaveIfNeeded();
    let autoRec = this.parseSaveRecord(this.SAVE_KEY_AUTO, 'auto', 'Auto-Save (บันทึกอัตโนมัติ)');
    if (!autoRec.exists) {
      const legacyRec = this.parseSaveRecord(this.SAVE_KEY_LEGACY, 'auto', 'Auto-Save (ข้อมูลเดิม)');
      if (legacyRec.exists) autoRec = legacyRec;
    }

    const slots = [1, 2, 3].map(n =>
      this.parseSaveRecord(this.SAVE_KEY_SLOTS[n - 1], `slot_${n}`, `Manual Slot ${n}`)
    );

    let lastPtrKey = null;
    try {
      const ptr = JSON.parse(localStorage.getItem(this.SAVE_KEY_LAST) || 'null');
      if (ptr && ptr.key) lastPtrKey = ptr.key;
    } catch (_) {}

    const existing = [autoRec, ...slots].filter(r => r.exists);
    let latestSave = null;
    if (existing.length > 0) {
      existing.sort((a, b) => {
        const ta = a.meta?.savedAt || 0;
        const tb = b.meta?.savedAt || 0;
        if (tb !== ta) return tb - ta;
        if (a.key === lastPtrKey) return -1;
        if (b.key === lastPtrKey) return 1;
        return a.slotType === 'auto' ? -1 : 1;
      });
      latestSave = existing[0];
    }

    return {
      autoSave: autoRec,
      slots,
      latestSave,
      totalCount: existing.length,
      hasAnySave: existing.length > 0
    };
  }

  applyLoadedPayload(parsed, logMsg = '📂 โหลดข้อมูลการผจญภัยสำเร็จ!') {
    if (!parsed || !parsed.state) return false;
    const st = this.sanitizeStateSnapshot(parsed.state);
    if (st.mode === 'dungeon') {
      const floorObj = window.GAME_DATA?.floors?.[st.floor];
      const tile = floorObj?.grid?.[st.y]?.[st.x];
      if (!tile || tile === '#') {
        st.x = floorObj?.stairsUp?.x ?? 1;
        st.y = floorObj?.stairsUp?.y ?? 1;
        st.dir = this.findOpenDirAt(st.floor, st.x, st.y, 2, st);
      }
    }
    this.state = st;
    this.uidCounter = parsed.uidCounter || 2000;
    this.sessionActive = true;
    if (st.mode === 'dungeon') {
      this.revealAround(st.floor, st.x, st.y, 1);
      if (this.renderer && this.renderer.snapToState) this.renderer.snapToState(st);
    }
    this.syncExplorationStats();
    this.checkAchievements(true);
    window.AudioSys.playBGM(st.mode === 'town' ? 'town' : 'dungeon');
    this.log(logMsg, 'log-heal');
    this.notify();
    return true;
  }

  loadFromKey(storageKey, customMsg = null) {
    const rec = this.parseSaveRecord(storageKey, 'custom', 'ข้อมูลเซฟ');
    if (!rec.exists || !rec.parsed) return false;
    try {
      localStorage.setItem(this.SAVE_KEY_LAST, JSON.stringify({
        key: storageKey,
        slotType: rec.meta?.slotType || 'auto',
        savedAt: Date.now()
      }));
    } catch (_) {}
    return this.applyLoadedPayload(rec.parsed, customMsg || `📂 โหลดเซฟ [${rec.label}] สำเร็จ!`);
  }

  loadFromSlot(slotNum) {
    const normNum = Math.max(1, Math.min(3, parseInt(slotNum, 10) || 1));
    const key = this.SAVE_KEY_SLOTS[normNum - 1];
    return this.loadFromKey(key, `📂 โหลดข้อมูลจาก [Manual Save Slot ${normNum}] สำเร็จ!`);
  }

  loadAutoSave() {
    const sum = this.getAllSavesSummary();
    if (!sum.autoSave.exists) return false;
    return this.applyLoadedPayload(sum.autoSave.parsed, '🔄 โหลดข้อมูลจาก [Auto-Save] ล่าสุดสำเร็จ!');
  }

  continueLastAdventure() {
    const sum = this.getAllSavesSummary();
    if (!sum.latestSave || !sum.latestSave.parsed) return false;
    const tag = sum.latestSave.slotType === 'auto'
      ? 'Auto-Save ล่าสุด'
      : sum.latestSave.label;
    return this.applyLoadedPayload(sum.latestSave.parsed, `⚔️ เดินทางต่อจากบันทึกการผจญภัยล่าสุด (${tag})!`);
  }

  saveGame(silent = false, reason = '') {
    this.sessionActive = true;
    const ok = this.autoSave(reason || (silent ? 'บันทึกอัตโนมัติ' : 'บันทึกด่วน'));
    if (ok && !silent) {
      this.log('💾 บันทึกข้อมูลลง Auto-Save เรียบร้อยแล้ว!', 'log-heal');
    }
    return ok;
  }

  loadGame() {
    return this.continueLastAdventure();
  }
}

function heroLvBonus(h) {
  return h.level * 3;
}

window.GameEngine = GameEngine;
