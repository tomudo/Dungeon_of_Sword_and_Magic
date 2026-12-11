// ============================================================================
// DUNGEON OF SWORD & MAGIC RPG - Interactive UI, 5-Floor Council, NPCs & Puzzles
// ============================================================================

// Per-species 2.5D stage scale (% of viewport height) & measured foot-stance shadow anchors
const MONSTER_STAGE_META = {
  slime:              { h: 45, sx: 50.2, sw: 86, flying: false },
  carrion_rat:        { h: 43, sx: 55.0, sw: 90, flying: false },
  cave_bat:           { h: 48, sx: 55.9, sw: 38, flying: true },
  kobold_scout:       { h: 49, sx: 50.4, sw: 44, flying: false },
  goblin:             { h: 53, sx: 48.9, sw: 52, flying: false },
  orc_brute:          { h: 61, sx: 48.0, sw: 56, flying: false },
  giant_spider:       { h: 52, sx: 47.4, sw: 84, flying: false },
  rotting_zombie:     { h: 57, sx: 49.2, sw: 40, flying: false },
  skeleton_guard:     { h: 58, sx: 48.5, sw: 43, flying: false },
  skeleton_archer:    { h: 58, sx: 48.6, sw: 38, flying: false },
  boss_knight:        { h: 73, sx: 47.9, sw: 86, flying: false },
  ghoul_stalker:      { h: 55, sx: 48.2, sw: 79, flying: false },
  harpy_witch:        { h: 58, sx: 54.1, sw: 38, flying: true },
  gargoyle_sentry:    { h: 60, sx: 46.6, sw: 53, flying: false },
  lizardman_champion: { h: 62, sx: 59.4, sw: 74, flying: false },
  dark_elf_assassin:  { h: 57, sx: 46.9, sw: 61, flying: false },
  wraith:             { h: 60, sx: 47.5, sw: 38, flying: true },
  cult_acolyte:       { h: 58, sx: 52.4, sw: 52, flying: false },
  gelatinous_cube:    { h: 60, sx: 51.7, sw: 78, flying: false },
  mimic:              { h: 48, sx: 51.2, sw: 71, flying: false },
  evil_eye:           { h: 56, sx: 53.5, sw: 40, flying: true },
  boss_lich:          { h: 74, sx: 53.0, sw: 83, flying: false },
  ogre_executioner:   { h: 66, sx: 52.1, sw: 66, flying: false },
  troll_berserker:    { h: 65, sx: 50.4, sw: 62, flying: false },
  minotaur:           { h: 66, sx: 52.8, sw: 52, flying: false },
  chimera_beast:      { h: 63, sx: 50.8, sw: 77, flying: false },
  iron_golem:         { h: 67, sx: 51.8, sw: 44, flying: false },
  boss_forge:         { h: 74, sx: 53.2, sw: 62, flying: false },
  vampire_lord:       { h: 62, sx: 40.6, sw: 60, flying: false },
  mind_flayer:        { h: 60, sx: 54.1, sw: 56, flying: false },
  succubus_queen:     { h: 60, sx: 52.6, sw: 46, flying: false },
  boss_eclipse:       { h: 75, sx: 40.8, sw: 76, flying: false },
  wyvern_drake:       { h: 65, sx: 51.0, sw: 58, flying: true },
  balrog_fiend:       { h: 68, sx: 41.8, sw: 82, flying: false },
  boss_dragon:        { h: 77, sx: 49.3, sw: 95, flying: false },
  boss_abyss_archon:  { h: 78, sx: 40.5, sw: 76, flying: true }
};

// Crisp Dark Fantasy Vector SVG Icon Set (replaces plain generic emoji in HUD/Town)
const DARK_FANTASY_SVGS = {
  sword: '<path d="M18.5 3.5L20.5 5.5L10.2 15.8L12.5 18.1L11.1 19.5L8.5 16.9L5.4 20L4 18.6L7.1 15.5L4.5 12.9L5.9 11.5L8.2 13.8L18.5 3.5Z" fill="currentColor"/>',
  shield: '<path d="M12 2.5L19.5 5.6V11.8C19.5 16.4 16.3 20.1 12 21.5C7.7 20.1 4.5 16.4 4.5 11.8V5.6L12 2.5ZM12 5.1L7 7.1V11.7C7 15 9.1 17.8 12 18.9C14.9 17.8 17 15 17 11.7V7.1L12 5.1Z" fill="currentColor"/>',
  crown: '<path d="M3 18L4.5 7.5L9 11.5L12 5.5L15 11.5L19.5 7.5L21 18H3ZM4.5 20H19.5V21.5H4.5V20Z" fill="currentColor"/>',
  dungeon: '<path d="M5 21V9.5C5 5.4 8.1 2.5 12 2.5C15.9 2.5 19 5.4 19 9.5V21H15.5V10C15.5 7.7 14 6 12 6C10 6 8.5 7.7 8.5 10V21H5ZM10.2 21V11.5H13.8V21H10.2Z" fill="currentColor"/>',
  council: '<path d="M12 2.5L21 7V9H3V7L12 2.5ZM5 11H7.5V18H5V11ZM10.75 11H13.25V18H10.75V11ZM16.5 11H19V18H16.5V11ZM3 19.5H21V21.5H3V19.5Z" fill="currentColor"/>',
  scroll: '<path d="M6 3H17C18.7 3 20 4.3 20 6V8H17V18C17 19.7 15.7 21 14 21H5C3.9 21 3 20.1 3 19V17H6V5C6 3.9 6.9 3 8 3H6ZM8 6V17H14V6H8ZM9.5 8.5H12.5V10H9.5V8.5ZM9.5 11.5H12.5V13H9.5V11.5Z" fill="currentColor"/>',
  inn: '<path d="M4 17V8H7V12H17V9.5C17 8.1 18.1 7 19.5 7H20V17H18V15H6V17H4ZM9.5 10.5C8.4 10.5 7.5 9.6 7.5 8.5C7.5 7.4 8.4 6.5 9.5 6.5C10.6 6.5 11.5 7.4 11.5 8.5C11.5 9.6 10.6 10.5 9.5 10.5Z" fill="currentColor"/>',
  tavern: '<path d="M5 5H15V7H18C19.7 7 21 8.3 21 10V13C21 14.7 19.7 16 18 16H15V17.5C15 19.4 13.4 21 11.5 21H8.5C6.6 21 5 19.4 5 17.5V5ZM15 9V14H18C18.6 14 19 13.6 19 13V10C19 9.4 18.6 9 18 9H15Z" fill="currentColor"/>',
  temple: '<path d="M12 2L14.3 7.5L20 9.5L14.3 11.5L12 17L9.7 11.5L4 9.5L9.7 7.5L12 2ZM6 19H18V21.5H6V19Z" fill="currentColor"/>',
  shop: '<path d="M12 2.5C7.8 2.5 4.5 5.8 4.5 10C4.5 14.2 7.8 17.5 12 17.5C16.2 17.5 19.5 14.2 19.5 10C19.5 5.8 16.2 2.5 12 2.5ZM13 14.5H11V13.4C9.7 13.1 9 12.2 9 11H10.8C10.8 11.6 11.3 12 12 12C12.8 12 13.2 11.7 13.2 11.2C13.2 10.7 12.7 10.4 11.6 10.1C10 9.7 9.1 9 9.1 7.8C9.1 6.7 9.9 5.9 11 5.6V4.5H13V5.6C14.1 5.9 14.8 6.8 14.8 7.9H13C13 7.3 12.6 7 12 7C11.3 7 10.9 7.3 10.9 7.8C10.9 8.2 11.3 8.5 12.5 8.8C14.2 9.2 15 9.9 15 11.2C15 12.3 14.2 13.1 13 13.4V14.5ZM6 19.5H18V21.5H6V19.5Z" fill="currentColor"/>',
  forge: '<path d="M3 8H15L17 5H21V8L18 11V14H20V17H16V20H7V17H3V14H6V11L3 8Z" fill="currentColor"/>',
  bag: '<path d="M9 3H15L14 6H10L9 3ZM6 7H18L20 18.5C20.2 19.9 19.1 21 17.7 21H6.3C4.9 21 3.8 19.9 4 18.5L6 7ZM9.5 10V13H14.5V10H9.5Z" fill="currentColor"/>',
  book: '<path d="M4 4.5C4 3.7 4.7 3 5.5 3H11.5V20H5.5C4.7 20 4 19.3 4 18.5V4.5ZM12.5 3H18.5C19.3 3 20 3.7 20 4.5V18.5C20 19.3 19.3 20 18.5 20H12.5V3Z" fill="currentColor"/>',
  save: '<path d="M4 3H17L21 7V20C21 20.6 20.6 21 20 21H4C3.4 21 3 20.6 3 20V4C3 3.4 3.4 3 4 3ZM7 5V9H15V5H7ZM7 13V19H17V13H7Z" fill="currentColor"/>',
  load: '<path d="M3 6C3 4.9 3.9 4 5 4H10L12 6H19C20.1 6 21 6.9 21 8V18C21 19.1 20.1 20 19 20H5C3.9 20 3 19.1 3 18V6ZM12 9L8 13H11V17H13V13H16L12 9Z" fill="currentColor"/>',
  help: '<path d="M12 2.5C6.8 2.5 2.5 6.8 2.5 12C2.5 17.2 6.8 21.5 12 21.5C17.2 21.5 21.5 17.2 21.5 12C21.5 6.8 17.2 2.5 12 2.5ZM12 18.2C11.2 18.2 10.6 17.6 10.6 16.8C10.6 16 11.2 15.4 12 15.4C12.8 15.4 13.4 16 13.4 16.8C13.4 17.6 12.8 18.2 12 18.2ZM13.4 13.2V14.2H10.6V12.6C10.6 11.2 11.5 10.6 12.4 10.1C13 9.7 13.4 9.4 13.4 8.7C13.4 7.9 12.8 7.4 11.9 7.4C11 7.4 10.4 8 10.3 8.9H7.8C7.9 6.6 9.6 5.2 12 5.2C14.4 5.2 16 6.6 16 8.6C16 10.2 15.1 11 14.1 11.6C13.6 12 13.4 12.3 13.4 13.2Z" fill="currentColor"/>',
  home: '<path d="M12 3L21 10.5H18.5V20H14V14H10V20H5.5V10.5H3L12 3Z" fill="currentColor"/>',
  compass: '<path d="M12 2.5C6.8 2.5 2.5 6.8 2.5 12C2.5 17.2 6.8 21.5 12 21.5C17.2 21.5 21.5 17.2 21.5 12C21.5 6.8 17.2 2.5 12 2.5ZM15.8 8.2L13.5 13.5L8.2 15.8L10.5 10.5L15.8 8.2Z" fill="currentColor"/>',
  flame: '<path d="M12.5 2.5C14.8 6 18.5 8.5 18.5 13.2C18.5 17.4 15.5 20.8 11.8 21.3C14 19.6 14.5 16.8 12.8 14.8C11.9 16.5 10.6 17.3 9.7 17.6C10.2 15.5 9.2 14.1 8.5 13.2C7.1 14.7 6.8 16.7 7.9 18.7C5.8 17.5 4.8 15.3 5.2 12.6C5.6 9.5 8.2 7.2 9.4 4.8C9.8 6.4 10.7 7.1 11.5 7.5C11.3 5.5 11.7 3.8 12.5 2.5Z" fill="currentColor"/>',
  skull: '<path d="M12 3C7.6 3 4 6.2 4 10.3C4 12.9 5.5 15.2 7.8 16.4V19.5H10V17.5H11.2V19.5H12.8V17.5H14V19.5H16.2V16.4C18.5 15.2 20 12.9 20 10.3C20 6.2 16.4 3 12 3ZM9 12C8.1 12 7.4 11.3 7.4 10.4C7.4 9.5 8.1 8.8 9 8.8C9.9 8.8 10.6 9.5 10.6 10.4C10.6 11.3 9.9 12 9 12ZM15 12C14.1 12 13.4 11.3 13.4 10.4C13.4 9.5 14.1 8.8 15 8.8C15.9 8.8 16.6 9.5 16.6 10.4C16.6 11.3 15.9 12 15 12Z" fill="currentColor"/>',
  gear: '<path d="M19.14 12.94C19.18 12.64 19.2 12.33 19.2 12C19.2 11.68 19.18 11.36 19.13 11.06L21.16 9.48C21.34 9.34 21.39 9.07 21.28 8.87L19.36 5.55C19.24 5.33 18.99 5.26 18.77 5.33L16.38 6.29C15.88 5.91 15.35 5.59 14.76 5.35L14.4 2.81C14.36 2.57 14.16 2.4 13.92 2.4H10.08C9.84 2.4 9.65 2.57 9.61 2.81L9.25 5.35C8.66 5.59 8.12 5.92 7.63 6.29L5.24 5.33C5.02 5.25 4.77 5.33 4.65 5.55L2.74 8.87C2.62 9.08 2.66 9.34 2.86 9.48L4.89 11.06C4.84 11.36 4.8 11.69 4.8 12C4.8 12.31 4.82 12.64 4.87 12.94L2.84 14.52C2.66 14.66 2.61 14.93 2.72 15.13L4.64 18.45C4.76 18.67 5.01 18.74 5.23 18.67L7.62 17.71C8.12 18.09 8.65 18.41 9.24 18.65L9.6 21.19C9.65 21.43 9.84 21.6 10.08 21.6H13.92C14.16 21.6 14.36 21.43 14.39 21.19L14.75 18.65C15.34 18.41 15.88 18.09 16.37 17.71L18.76 18.67C18.98 18.75 19.23 18.67 19.35 18.45L21.27 15.13C21.39 14.91 21.34 14.66 21.15 14.52L19.14 12.94ZM12 15.6C10.02 15.6 8.4 13.98 8.4 12C8.4 10.02 10.02 8.4 12 8.4C13.98 8.4 15.6 10.02 15.6 12C15.6 13.98 13.98 15.6 12 15.6Z" fill="currentColor"/>'
};

function buildSvgIcon(name, cls = '') {
  const p = DARK_FANTASY_SVGS[name] || DARK_FANTASY_SVGS.sword;
  return `<svg class="df-svg ${cls}" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
}

class GameUI {
  constructor() {
    this.engine = new window.GameEngine();
    this.renderer = new window.DungeonRenderer('dungeon-canvas', 'minimap-canvas');
    this.engine.renderer = this.renderer;

    this.pendingAction = null;
    this.monsterHitTimestamps = {};
    this.selectedDisarmer = 0;
    this.selectedBagHero = 0;
    this.selectedCasterIdx = 0;
    this.selectedFieldAlly = 0;
    this.shopTab = 'buy';
    this.tavernTab = 'party';
    this.heroModalTab = 'equip';
    this.questModalTab = 'quests';
    this.questFilter = 'all';
    this.achFilter = 'all';
    this.compendiumTab = 'bestiary';
    this.compendiumFilter = 'all';
    this.bannerTimer = null;
    this.lastQuestCompletionReply = null;
    this.activeModalRefresh = null;

    this.titleActive = true;
    this.titleMenuOpen = false;
    this.newGameIronman = false;
    this.allyPickerCallback = null;
    this.titleParticles = [];
    this.saveModalTab = 'save';
    this.saveModalFromTitle = false;
    this.confirmOverwriteSlot = null;
    this.confirmDeleteSlot = null;
    this.autoSaveFlashTimer = null;

    this.creator = {
      name: 'วาเลน (Valen)',
      gender: 'm',
      portraitIdx: 1,
      race: 'human',
      align: 'G',
      bonusLeft: 12,
      alloc: { str: 0, int: 0, pie: 0, vit: 0, agi: 0, luk: 0 },
      classId: 'fighter'
    };

    this.engine.onUpdate = (st) => this.syncUI(st);
    this.engine.onAutoSave = (meta) => this.flashAutoSaveIndicator(meta);
    this.engine.onBagFull = (payload) => this.openBagFullRewardModal(payload);
    this.engine.onNotice = (payload) => this.openNoticePopup(payload);
    this.initTitleFx();
    this.bindEvents();
    this.hydrateSvgIcons(document);
    this.rollCreatorBonus(true);
    this.syncUI(this.engine.state);
    this.showTitleScreen(true);
    this.startRenderLoop();
  }

  svgIcon(name, cls = '') {
    return buildSvgIcon(name, cls);
  }

  hydrateSvgIcons(root = document) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('[data-svg-icon]').forEach((el) => {
      const key = el.getAttribute('data-svg-icon');
      if (key) el.innerHTML = buildSvgIcon(key);
    });
  }

  getHeroPortrait(h) {
    if (!h) return 'assets/hero_fighter.png';
    const cls = window.GAME_DATA.classes[h.classId];
    return h.portrait || (cls ? cls.portrait : 'assets/hero_fighter.png');
  }

  getItemIconHtml(itemOrEntry, sizeClass = '') {
    if (!itemOrEntry) return '';
    const isString = typeof itemOrEntry === 'string';
    const itemId = isString ? itemOrEntry : itemOrEntry.id;
    const identified = isString ? true : (itemOrEntry.identified !== false);
    const tmpl = window.GAME_DATA.items[itemId];
    const unidSrc = window.GAME_DATA.unidentifiedItemIcon || 'assets/items/unidentified.png';
    const src = !identified
      ? unidSrc
      : (tmpl?.icon || `assets/items/${itemId}.png`);
    const alt = (!identified ? (tmpl?.unidName || 'ไอเทมปริศนา') : (tmpl?.name || itemId)).replace(/"/g, '&quot;');

    let rarityCls = '';
    if (!identified) rarityCls = 'rarity-unid';
    else if (tmpl?.cursed) rarityCls = 'rarity-cursed';
    else if (tmpl?.isForged) rarityCls = 'rarity-forged';
    else if (tmpl?.isMonsterPart) rarityCls = 'rarity-part';
    else if (tmpl?.type === 'key') rarityCls = 'rarity-key';
    else if (tmpl?.type === 'quest') rarityCls = 'rarity-quest';

    const clsList = ['item-icon-frame', sizeClass, rarityCls, 'inspectable'].filter(Boolean).join(' ');
    return `<span class="${clsList}" data-inspect-item="${this.escapeHtml(itemId)}" data-inspect-unid="${identified ? '0' : '1'}" title="คลิกเพื่อดูรูปขยายและรายละเอียดไอเท็ม"><img src="${src}" alt="${alt}" loading="lazy" onerror="this.onerror=null;this.src='${unidSrc}'"></span>`;
  }

  formatItemDesc(tmpl) {
    if (!tmpl) return '';
    const parts = [];
    if (tmpl.atk) parts.push(`ATK +${tmpl.atk}`);
    if (tmpl.ac) parts.push(`AC ${tmpl.ac > 0 ? '+' + tmpl.ac : tmpl.ac}`);
    if (tmpl.hit) parts.push(`แม่นยำ ${tmpl.hit > 0 ? '+' + tmpl.hit : tmpl.hit}`);
    if (tmpl.crit) parts.push(`CRIT +${tmpl.crit}%`);
    if (tmpl.partBreakBonus) parts.push(`เจาะเกราะอสูร +${tmpl.partBreakBonus}%`);
    if (tmpl.twoHanded) parts.push('สองมือ (ไม่ใช้โล่)');
    if (tmpl.range === 'long') parts.push('ระยะไกล (ตีจากแถวหลังได้)');
    else if (tmpl.range === 'short') parts.push('ระยะประชิด');
    if (tmpl.vsUndead) parts.push(`ปราบอันเดด ×${tmpl.vsUndead}`);
    if (tmpl.vsBeast) parts.push(`ปราบสัตว์อสูร ×${tmpl.vsBeast}`);
    if (tmpl.vsConstruct) parts.push(`ปราบโกเลม ×${tmpl.vsConstruct}`);
    if (tmpl.vsDemon) parts.push(`ปราบอสูร ×${tmpl.vsDemon}`);
    if (tmpl.vsDragon) parts.push(`ปราบมังกร ×${tmpl.vsDragon}`);
    if (tmpl.strBonus) parts.push(`STR +${tmpl.strBonus}`);
    if (tmpl.intBonus) parts.push(`INT +${tmpl.intBonus}`);
    if (tmpl.pieBonus) parts.push(`PIE +${tmpl.pieBonus}`);
    if (tmpl.vitBonus) parts.push(`VIT +${tmpl.vitBonus}`);
    if (tmpl.agiBonus) parts.push(`AGI +${tmpl.agiBonus}`);
    if (tmpl.lukBonus) parts.push(`LUK +${tmpl.lukBonus}`);
    if (tmpl.regen) parts.push(`ฟื้นฟู +${tmpl.regen} HP/ก้าว`);
    if (tmpl.setId && window.GAME_DATA?.equipmentSets?.[tmpl.setId]) {
      parts.push(`ชุดเซ็ต: ${window.GAME_DATA.equipmentSets[tmpl.setId].name}`);
    }
    if (tmpl.desc) parts.push(tmpl.desc);
    if (tmpl.classes && tmpl.classes.length < 8) {
      const shorts = tmpl.classes.map(cid => window.GAME_DATA.classes[cid]?.short || cid.toUpperCase());
      parts.push(`อาชีพ: ${shorts.join('/')}`);
    }
    return parts.join(' • ') || 'ไอเทมทั่วไป';
  }

  startRenderLoop() {
    const loop = () => {
      try {
        if (this.titleActive) {
          this.renderTitleFxCanvas();
        } else if (this.engine && this.engine.state) {
          this.renderer.render(this.engine.state);
        }
      } catch (err) {
        console.error('[RenderLoop Error]', err);
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  showDungeonBanner({ title = '', subtitle = '', tone = 'lore', icon = '✨', duration = 3200, persistent = false } = {}) {
    const el = document.getElementById('dungeon-event-banner');
    if (!el || !title) return;
    if (this.engine?.state?.mode === 'chest') {
      this.hideDungeonBanner();
      return;
    }
    if (this.bannerTimer) {
      clearTimeout(this.bannerTimer);
      this.bannerTimer = null;
    }
    el.className = `tone-${tone}${persistent ? ' persistent' : ''}`;
    el.innerHTML = `
      <span class="deb-icon">${this.escapeHtml(icon)}</span>
      <div class="deb-text">
        <div class="deb-title">${this.escapeHtml(title)}</div>
        ${subtitle ? `<div class="deb-sub">${this.escapeHtml(subtitle)}</div>` : ''}
      </div>
    `;
    void el.offsetWidth;
    el.classList.add('visible');
    if (!persistent && duration > 0) {
      this.bannerTimer = setTimeout(() => {
        el.classList.remove('visible');
        this.bannerTimer = null;
      }, duration);
    }
  }

  hideDungeonBanner() {
    const el = document.getElementById('dungeon-event-banner');
    if (!el) return;
    if (this.bannerTimer) {
      clearTimeout(this.bannerTimer);
      this.bannerTimer = null;
    }
    el.classList.remove('visible');
  }

  getMonsterGroupScreenPos(gIdx) {
    const vfxCvs = this.renderer?.vfxCanvas || document.getElementById('vfx-canvas');
    if (!vfxCvs) return null;
    const cRect = vfxCvs.getBoundingClientRect();
    if (!cRect.width || !cRect.height) return null;

    const artEl = document.querySelector(`#mgroup-${gIdx} .monster-art`) || document.getElementById(`mgroup-${gIdx}`);
    if (artEl) {
      const r = artEl.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        const cx = ((r.left + r.width * 0.50 - cRect.left) / cRect.width) * vfxCvs.width;
        const cy = ((r.top + r.height * 0.46 - cRect.top) / cRect.height) * vfxCvs.height;
        return { x: cx, y: cy };
      }
    }

    const c = this.engine?.state?.combat;
    if (c && Array.isArray(c.groups)) {
      const activeEntries = [];
      c.groups.forEach((g, idx) => {
        const living = g.units.filter(u => u.hp > 0);
        if (living.length > 0 || idx === gIdx) activeEntries.push({ g, gIdx: idx, living });
      });
      const laid = this.computeMonsterStageLayout(activeEntries).find(item => item.gIdx === gIdx);
      if (laid) {
        return {
          x: (laid.slotX / 100) * vfxCvs.width,
          y: (1 - (laid.slotY + 26) / 100) * vfxCvs.height
        };
      }
    }
    return { x: vfxCvs.width * 0.50, y: vfxCvs.height * 0.45 };
  }

  triggerCombatVFX(type, opts = {}) {
    if (!this.renderer) return;
    const vfxCvs = this.renderer.vfxCanvas;
    if (!vfxCvs) return;

    if (opts.allGroups) {
      this.renderer.spawnVFX(type, {
        ...opts,
        x: vfxCvs.width * 0.50,
        y: vfxCvs.height * 0.43
      });
      const groups = this.engine?.state?.combat?.groups || [];
      if (groups.length > 1) {
        groups.forEach((g, idx) => {
          if (g.units.some(u => u.hp > 0)) {
            const pos = this.getMonsterGroupScreenPos(idx);
            if (pos) {
              setTimeout(() => {
                this.renderer.spawnVFX(type, { ...opts, x: pos.x, y: pos.y, scale: (opts.scale || 1.1) * 0.72 });
              }, 55 * idx);
            }
          }
        });
      }
      return;
    }

    if (opts.targetParty) {
      this.renderer.spawnVFX(type, {
        ...opts,
        x: vfxCvs.width * 0.50,
        y: vfxCvs.height * 0.52
      });
      return;
    }

    if (typeof opts.groupIdx === 'number') {
      const pos = this.getMonsterGroupScreenPos(opts.groupIdx);
      if (pos) {
        this.renderer.spawnVFX(type, { ...opts, x: pos.x, y: pos.y });
        return;
      }
    }

    this.renderer.spawnVFX(type, opts);
  }

  interactDungeonTile() {
    const st = this.engine.state;
    if (st.mode !== 'dungeon') return;
    if (this.engine.checkActiveQuestSpotAt(st.floor, st.x, st.y)) {
      this.engine.notify();
      return;
    }
    const floorObj = window.GAME_DATA.floors[st.floor];
    const ch = floorObj.grid[st.y]?.[st.x];
    const ev = floorObj.events[`${st.x},${st.y}`];

    const bossRematchEv = this.engine.getStandingBossRematchEvent();
    if (bossRematchEv) {
      window.AudioSys.sfx('click');
      this.openBossRematchModal(bossRematchEv);
      return;
    }

    if (ch === 'U' || ch === 'X') {
      this.engine.useStairs();
    } else if (ch === 'N' && ev && ev.npcId && !this.engine.isDungeonNpcCleared(st.floor, ev)) {
      window.AudioSys.sfx('click');
      this.openNpcModal(ev.npcId);
    } else if (ev && ev.type === 'wall_switch') {
      this.engine.activateWallSwitch(st.floor, ev);
    } else if (ev && (ev.type === 'hidden_cache' || ev.type === 'clue_note')) {
      this.engine.handleTileArrival(floorObj, st.x, st.y, ch);
      this.engine.notify();
    } else if (ch === 'P' && ev) {
      window.AudioSys.sfx('click');
      this.openPuzzleModal(ev);
    } else if (ch === 'F' && ev && ev.type === 'fountain') {
      this.engine.handleTileArrival(floorObj, st.x, st.y, ch);
      this.engine.notify();
    } else {
      this.engine.toggleFacingDoor();
    }
  }

  bindEvents() {
    window.AudioSys.playBGM('town');

    const toggleAudioHandler = () => {
      const on = window.AudioSys.toggle();
      this.syncSoundButtons(on);
    };
    document.getElementById('btn-sound')?.addEventListener('click', toggleAudioHandler);
    document.getElementById('btn-title-sound')?.addEventListener('click', toggleAudioHandler);

    document.getElementById('btn-save')?.addEventListener('click', () => {
      window.AudioSys.sfx('click');
      this.openSaveLoadModal('save', { fromTitle: false });
    });

    document.getElementById('btn-load')?.addEventListener('click', () => {
      window.AudioSys.sfx('click');
      this.openSaveLoadModal('load', { fromTitle: false });
    });

    document.getElementById('btn-options')?.addEventListener('click', () => {
      window.AudioSys.sfx('click');
      this.openOptionsModal();
    });

    document.getElementById('btn-title')?.addEventListener('click', () => {
      window.AudioSys.sfx('click');
      if (this.engine.sessionActive) {
        this.engine.autoSave('กลับสู่หน้าหลัก');
      }
      this.closeModal();
      this.showTitleScreen(false);
    });

    // Title Screen Splash Reveal & Main Menu Actions
    document.getElementById('title-press-prompt')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.revealTitleMenu();
    });
    document.getElementById('title-screen')?.addEventListener('click', (e) => {
      if (!this.titleActive || this.titleMenuOpen) return;
      if (e.target.closest && e.target.closest('#title-menu-wrap')) return;
      this.revealTitleMenu();
    });
    document.getElementById('btn-title-art-view')?.addEventListener('click', (e) => {
      e.stopPropagation();
      window.AudioSys.sfx('click');
      this.setTitleMenuOpen(false);
    });
    document.getElementById('chk-title-ironman')?.addEventListener('change', (e) => {
      window.AudioSys.sfx('click');
      this.newGameIronman = !!e.target.checked;
      this.syncIronmanToggleUI();
    });
    document.getElementById('btn-title-continue')?.addEventListener('click', () => {
      this.handleTitleContinue();
    });
    document.getElementById('btn-title-new')?.addEventListener('click', () => {
      window.AudioSys.sfx('click');
      this.handleStartNewAdventureFlow(true);
    });
    document.getElementById('btn-title-load')?.addEventListener('click', () => {
      window.AudioSys.sfx('click');
      this.openSaveLoadModal('load', { fromTitle: true });
    });
    document.getElementById('btn-title-help')?.addEventListener('click', () => {
      window.AudioSys.sfx('click');
      this.openHelpModal();
    });

    document.getElementById('btn-quests')?.addEventListener('click', () => {
      window.AudioSys.sfx('click');
      this.openQuestAchievementModal();
    });

    document.getElementById('btn-compendium')?.addEventListener('click', () => {
      window.AudioSys.sfx('click');
      this.openCompendiumModal();
    });

    document.getElementById('btn-help')?.addEventListener('click', () => {
      window.AudioSys.sfx('click');
      this.openHelpModal();
    });

    document.getElementById('btn-formation').addEventListener('click', () => {
      this.openTavernModal('party');
    });

    document.getElementById('btn-map-zoom')?.addEventListener('click', () => {
      this.engine.toggleMinimapZoom();
    });

    document.getElementById('modal-close-btn').addEventListener('click', () => this.closeModal());
    document.getElementById('modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop') this.closeModal();
    });
    document.getElementById('ally-picker-close-btn')?.addEventListener('click', () => this.closeAllyPicker());
    document.getElementById('ally-picker-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'ally-picker-backdrop') this.closeAllyPicker();
    });

    document.addEventListener('click', (e) => {
      if (e.target.closest('button, a, input, select, .item-inspect-art')) return;
      let iconEl = e.target.closest('.item-icon-frame[data-inspect-item]');
      if (!iconEl) {
        const rowMain = e.target.closest('.item-row-main');
        if (rowMain) iconEl = rowMain.querySelector('.item-icon-frame[data-inspect-item]');
      }
      if (!iconEl) return;
      const itemId = iconEl.getAttribute('data-inspect-item');
      if (!itemId) return;
      const identified = iconEl.getAttribute('data-inspect-unid') !== '1';
      window.AudioSys.sfx('click');
      this.openItemInspectPopup(itemId, identified);
    });

    document.querySelectorAll('[data-town-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.AudioSys.sfx('click');
        const act = btn.getAttribute('data-town-action');
        if (act === 'dungeon') this.openDungeonEntryModal();
        else if (act === 'council') this.openCouncilModal();
        else if (act === 'quests') this.openQuestAchievementModal('quests');
        else if (act === 'tavern') this.openTavernModal('party');
        else if (act === 'inn') this.openInnModal();
        else if (act === 'temple') this.openTempleModal();
        else if (act === 'shop') this.openShopModal('buy');
        else if (act === 'forge') this.openForgeModal();
        else if (act === 'camp') this.openInventoryModal();
      });
    });

    window.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      const pickerOpen = document.getElementById('ally-picker-backdrop')?.classList.contains('active');
      const modalOpen = document.getElementById('modal-backdrop').classList.contains('active');
      const endingOpen = document.getElementById('ending-screen')?.classList.contains('active');
      if (e.key === 'Escape') {
        if (pickerOpen) this.closeAllyPicker();
        else if (modalOpen) this.closeModal();
        else if (this.pendingAction) {
          this.pendingAction = null;
          this.syncUI(this.engine.state);
        }
        return;
      }
      if (pickerOpen || modalOpen || endingOpen) return;

      if (this.titleActive) {
        if (!this.titleMenuOpen) {
          if (!['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) {
            e.preventDefault();
            this.revealTitleMenu();
          }
          return;
        }
        if (e.code === 'Enter') {
          e.preventDefault();
          const sum = this.engine.getAllSavesSummary();
          if (sum.hasAnySave) this.handleTitleContinue();
          else this.handleStartNewAdventureFlow(true);
        }
        return;
      }

      const st = this.engine.state;
      if (e.code === 'KeyM') {
        e.preventDefault();
        this.engine.toggleMinimapZoom();
        return;
      }
      if (e.code === 'KeyJ' && (st.mode === 'town' || st.mode === 'dungeon')) {
        e.preventDefault();
        window.AudioSys.sfx('click');
        this.openQuestAchievementModal();
        return;
      }
      if (e.code === 'KeyB' && (st.mode === 'town' || st.mode === 'dungeon')) {
        e.preventDefault();
        window.AudioSys.sfx('click');
        this.openCompendiumModal();
        return;
      }
      if (e.code === 'KeyI' && st.mode === 'town') {
        e.preventDefault();
        window.AudioSys.sfx('click');
        this.openInventoryModal();
        return;
      }
      if (st.mode === 'dungeon') {
        if (e.code === 'KeyW' || e.code === 'ArrowUp') { e.preventDefault(); this.engine.moveForward(1); }
        else if (e.code === 'KeyS' || e.code === 'ArrowDown') { e.preventDefault(); this.engine.moveForward(-1); }
        else if (e.code === 'KeyQ' || e.code === 'ArrowLeft') { e.preventDefault(); this.engine.turn(-1); }
        else if (e.code === 'KeyE' || e.code === 'ArrowRight') { e.preventDefault(); this.engine.turn(1); }
        else if (e.code === 'KeyA') { e.preventDefault(); this.engine.strafe(-1); }
        else if (e.code === 'KeyD') { e.preventDefault(); this.engine.strafe(1); }
        else if (e.code === 'KeyF') { e.preventDefault(); this.engine.searchArea(); }
        else if (e.code === 'KeyT') { e.preventDefault(); this.engine.cycleTorchMode(); }
        else if (e.code === 'KeyC') { e.preventDefault(); this.openFieldSpellModal(); }
        else if (e.code === 'KeyI') { e.preventDefault(); this.openInventoryModal(); }
        else if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); this.interactDungeonTile(); }
      }
    });

    this.initCombatCmdTooltip();
  }

  initCombatCmdTooltip() {
    if (this._combatTipBound) return;
    this._combatTipBound = true;
    this._combatTipTimer = null;
    this._combatTipTarget = null;

    let tipEl = document.getElementById('combat-cmd-tooltip');
    if (!tipEl) {
      tipEl = document.createElement('div');
      tipEl.id = 'combat-cmd-tooltip';
      tipEl.setAttribute('role', 'tooltip');
      document.body.appendChild(tipEl);
    }
    this._combatTipEl = tipEl;

    const deck = document.getElementById('command-deck');
    if (!deck) return;

    deck.addEventListener('mouseover', (e) => {
      const slot = e.target.closest ? e.target.closest('[data-cmd-tip-title]') : null;
      if (!slot || !deck.contains(slot)) return;
      if (this._combatTipTarget === slot) return;
      this.hideCombatCmdTooltip();
      this._combatTipTarget = slot;
      this._combatTipTimer = setTimeout(() => {
        if (this._combatTipTarget !== slot || !document.body.contains(slot)) return;
        this.showCombatCmdTooltip(slot);
      }, 420);
    });

    deck.addEventListener('mouseout', (e) => {
      const slot = e.target.closest ? e.target.closest('[data-cmd-tip-title]') : null;
      if (!slot) return;
      const rel = e.relatedTarget;
      if (rel && slot.contains(rel)) return;
      if (this._combatTipTarget === slot) {
        this.hideCombatCmdTooltip();
      }
    });

    deck.addEventListener('pointerdown', () => this.hideCombatCmdTooltip());
    window.addEventListener('scroll', () => this.hideCombatCmdTooltip(), true);
    window.addEventListener('resize', () => this.hideCombatCmdTooltip());
  }

  showCombatCmdTooltip(slot) {
    const tipEl = this._combatTipEl;
    if (!tipEl || !slot) return;
    const title = slot.getAttribute('data-cmd-tip-title') || '';
    const desc = slot.getAttribute('data-cmd-tip-desc') || '';
    const note = slot.getAttribute('data-cmd-tip-note') || '';
    const noteType = slot.getAttribute('data-cmd-tip-note-type') || 'warn';
    if (!title && !desc) return;

    tipEl.innerHTML = `
      ${title ? `<div class="cct-title">${this.escapeHtml(title)}</div>` : ''}
      ${desc ? `<div class="cct-desc">${this.escapeHtml(desc)}</div>` : ''}
      ${note ? `<div class="cct-note cct-note-${this.escapeHtml(noteType)}">${this.escapeHtml(note)}</div>` : ''}
    `;
    tipEl.classList.remove('visible');
    tipEl.style.left = '0px';
    tipEl.style.top = '0px';

    const rect = slot.getBoundingClientRect();
    const tipRect = tipEl.getBoundingClientRect();
    const margin = 10;
    let left = rect.left + (rect.width - tipRect.width) / 2;
    left = Math.max(margin, Math.min(window.innerWidth - tipRect.width - margin, left));
    let top = rect.top - tipRect.height - 9;
    if (top < margin) {
      top = rect.bottom + 9;
    }
    tipEl.style.left = `${Math.round(left)}px`;
    tipEl.style.top = `${Math.round(top)}px`;
    tipEl.classList.add('visible');
  }

  hideCombatCmdTooltip() {
    if (this._combatTipTimer) {
      clearTimeout(this._combatTipTimer);
      this._combatTipTimer = null;
    }
    this._combatTipTarget = null;
    if (this._combatTipEl) {
      this._combatTipEl.classList.remove('visible');
    }
  }

  // ==========================================================================
  // MASTER UI SYNC
  // ==========================================================================
  syncUI(state) {
    if (!state) return;
    if (state.mode !== 'combat') this.pendingAction = null;

    if (state.mode === 'town' || state.mode === 'combat' || state.mode === 'chest') this.hideDungeonBanner();
    const locEl = document.getElementById('location-label');
    if (locEl) {
      if (state.mode === 'town') {
        locEl.textContent = '🏰 ปราการอัลเดนการ์ด';
      } else {
        const f = window.GAME_DATA.floors[state.floor];
        locEl.textContent = `🕯️ ${f.name}`;
      }
    }
    const goldEl = document.getElementById('gold-display');
    if (goldEl) {
      goldEl.textContent = `💰 ${state.gold.toLocaleString()} G`;
    }

    // Council supply alert badge in Town
    const badgeSlot = document.getElementById('council-badge-slot');
    if (badgeSlot) {
      const unclaimed = this.engine.getUnclaimedCouncilCount();
      badgeSlot.innerHTML = unclaimed > 0 ? `<span class="council-alert-badge" title="เสบียงใหม่ ${unclaimed} รายการ">${unclaimed}</span>` : '';
    }

    // Quest & Achievement alert badges (Town card)
    const qNotif = this.engine.getPendingNotificationCounts();
    const townQuestBadge = document.getElementById('town-quest-badge-slot');
    if (townQuestBadge) {
      if (qNotif.actionableRewards > 0) {
        townQuestBadge.innerHTML = `<span class="quest-ready-badge" title="รางวัลพร้อมรับ ${qNotif.actionableRewards} รายการ">${qNotif.actionableRewards}</span>`;
      } else if (qNotif.availableQuests > 0) {
        townQuestBadge.innerHTML = `<span class="quest-alert-badge" title="ภารกิจใหม่ ${qNotif.availableQuests} รายการ">${qNotif.availableQuests}</span>`;
      } else {
        townQuestBadge.innerHTML = '';
      }
    }

    const townForgeBadge = document.getElementById('town-forge-badge-slot');
    if (townForgeBadge) {
      const craftableCnt = (window.GAME_DATA.forgeRecipes || []).filter(r => this.engine.canCraftForgeRecipe(r.id).ok).length;
      townForgeBadge.innerHTML = craftableCnt > 0 ? `<span class="forge-ready-badge" title="หลอมได้ ${craftableCnt} ชิ้น">${craftableCnt}</span>` : '';
    }

    const mapZoomBtn = document.getElementById('btn-map-zoom');
    if (mapZoomBtn) {
      mapZoomBtn.textContent = state.minimapZoom ? '🗺️ เต็มชั้น [M]' : '🔍 ซูม [M]';
      mapZoomBtn.classList.toggle('btn-gold', !!state.minimapZoom);
    }

    const buffEl = document.getElementById('buff-strip');
    const buffs = [];
    if (state.mode !== 'town') {
      const torchProf = this.engine.getTorchProfile();
      buffs.push(`<span class="buff-tag torch-tag torch-${torchProf.id}" id="buff-torch-toggle" title="คลิกหรือกด [T] เพื่อสลับโหมดคบเพลิง: ${torchProf.desc}">${torchProf.icon} ${torchProf.label} [T]</span>`);
    }
    if (state.lightSteps > 0) buffs.push(`<span class="buff-tag">🕯️ แสงสว่าง ${state.lightSteps} ก้าว</span>`);
    const corr = this.engine.getCorruptionEffects();
    if (corr.level > 0) {
      const corrStat = corr.tier > 0 ? ` (ATK×${corr.atkMult.toFixed(2)} AC+${corr.acPenalty})` : '';
      buffs.push(`<span class="buff-tag corr-tag corr-tier-${corr.tier}" title="ไอหมอกแห่งห้วงเหวสะสม — ชำระล้างได้ที่น้ำพุ โรงแรม วิหาร เวทศักดิ์สิทธิ์ หรือเกลือชำระเงา">🟣 ไออเวจี ${corr.level}%${corrStat}</span>`);
    }
    if (state.corpseMarker) {
      buffs.push(`<span class="buff-tag echo-tag" title="กลับไปเหยียบเสาแสงดวงจิตผู้กล้าเพื่อกู้ทองคำคืนและรับโบนัส EXP">🌟 ดวงจิต B${state.corpseMarker.floor}F (${state.corpseMarker.x},${state.corpseMarker.y}): ${state.corpseMarker.gold.toLocaleString()} G</span>`);
    }
    if (state.ironman) buffs.push(`<span class="buff-tag" style="border-color:#e74c3c;color:#ffb3ad;background:rgba(130,22,22,0.55);">💀 IRONMAN</span>`);
    if (state.combat && state.combat.partyAcBuff > 0) buffs.push(`<span class="buff-tag">🛡️ เกราะศักดิ์สิทธิ์ AC -${state.combat.partyAcBuff}</span>`);
    if (state.combat && state.combat.partyMagicShield > 0) buffs.push(`<span class="buff-tag" style="border-color:#5dade2;color:#b8e6ff;">✨ ม่านพลัง AEGIS -${Math.round(state.combat.partyMagicShield * 100)}% เวท</span>`);
    if (qNotif.readyQuests > 0) buffs.push(`<span class="buff-tag" style="border-color:#58d68d;color:#a3f7c4;">📜 เควสต์พร้อมส่ง ${qNotif.readyQuests}</span>`);
    if (state.victoryAchieved) buffs.push(`<span class="buff-tag" style="border-color:#f1c40f;color:#fce8b2;">👑 ผู้พิชิตมาลาคอร์</span>`);
    if (state.secretBossDefeated) buffs.push(`<span class="buff-tag" style="border-color:#bb8fce;color:#f4d8ff;">🌌 ผู้พิชิตห้วงเหว B6F</span>`);
    buffEl.innerHTML = buffs.join('');

    const b6Unlocked = !!(state.victoryAchieved || state.maxFloorReached >= 6);
    const subDescEl = document.getElementById('town-subtitle-desc');
    if (subDescEl) {
      subDescEl.textContent = b6Unlocked
        ? 'เตรียมทัพผู้กล้าและเสบียงก่อนลงสำรวจเขาวงกต B1F – B6F (ห้วงเหวเปิดออกแล้ว!)'
        : 'เตรียมทัพผู้กล้าและเสบียงก่อนลงสำรวจเขาวงกต B1F – B5F';
    }
    const dngDescEl = document.getElementById('town-dungeon-desc');
    if (dngDescEl) {
      dngDescEl.textContent = b6Unlocked ? 'เดินทางสู่ชั้น B1F – B6F (ห้วงเหวลับ)' : 'เดินทางสู่ชั้น B1F – B5F';
    }
    const topSaveBtn = document.getElementById('btn-save');
    if (topSaveBtn) {
      topSaveBtn.title = state.ironman
        ? 'โหมด Ironman: บันทึกอัตโนมัติช่องเดียว (ห้ามเซฟแยกช่อง)'
        : 'บันทึกเกมลงช่อง Manual Save 1–3';
    }
    document.getElementById('buff-torch-toggle')?.addEventListener('click', () => {
      if (state.mode === 'dungeon') this.engine.cycleTorchMode();
    });

    document.getElementById('map-floor-tag').textContent = state.mode === 'town' ? `ความลึกสูงสุด: B${state.maxFloorReached}F` : `ชั้น B${state.floor}F`;

    this.renderPartyList(state);
    this.renderStageOverlays(state);
    this.renderCommandDeck(state);
    this.renderLogs(state);

    if (this.activeModalRefresh && document.getElementById('modal-backdrop').classList.contains('active')) {
      this.activeModalRefresh();
    }
  }

  renderPartyList(state) {
    const container = document.getElementById('party-list');
    let html = `<div class="row-divider"><span>⚔️ แถวหน้า (Front 1-3)</span><span>ระยะประชิด</span></div>`;

    state.party.forEach((h, idx) => {
      if (idx === 3) {
        html += `<div class="row-divider" style="margin-top:4px;"><span>🏹 แถวหลัง (Back 4-6)</span><span>เวท / ธนู / หอก</span></div>`;
      }
      const cls = window.GAME_DATA.classes[h.classId];
      const eff = this.engine.getEffStats(h);
      const isDead = !this.engine.isAlive(h);
      const isTurn = state.mode === 'combat' && state.combat && !state.combat.resolving && state.combat.activeSlot === idx;
      const pct = Math.max(0, Math.min(100, Math.round((h.hp / h.maxHp) * 100)));
      const barColor = pct > 55 ? 'var(--hp-green)' : (pct > 25 ? 'var(--hp-warn)' : 'var(--hp-low)');

      const mSum = h.mp.mage.reduce((a, b) => a + b, 0);
      const pSum = h.mp.priest.reduce((a, b) => a + b, 0);
      const canLvUp = isDead ? false : (h.exp >= this.engine.expForNextLevel(h.level));
      const subCls = h.subClassId ? window.GAME_DATA.classes[h.subClassId] : null;
      const spLeft = h.skillPoints || 0;
      const stCardCls = h.status && h.status !== 'OK' ? `status-card-${h.status}` : '';
      const hasBuff = !isDead && ((h.combatAcMod || 0) < 0 || (state.combat && (state.combat.partyAcBuff > 0 || state.combat.partyMagicShield > 0)));
      const hasDebuff = !isDead && ((h.combatAcMod || 0) > 0 || ['POISON', 'PARA', 'SLEEP', 'SILENCE'].includes(h.status));
      const auraCls = hasDebuff ? 'aura-debuff' : (hasBuff ? 'aura-buff' : '');

      let queuedLabel = '';
      if (state.mode === 'combat' && state.combat) {
        const q = state.combat.cmdQueue.find(c => c.slot === idx);
        if (q) {
          const mapTxt = {
            attack: '⚔️ โจมตี',
            parry: '🛡️ ตั้งรับ',
            skill: '⚡ สกิล',
            sub_skill: '💠 สกิลรอง',
            spell: `🔮 ${q.spellId}`,
            item: '🧪 ไอเทม',
            run: '🏃 หนี'
          };
          queuedLabel = `<span class="queued-tag">${mapTxt[q.type] || q.type}</span>`;
        }
      }

      html += `
        <div class="party-card ${isTurn ? 'active-turn' : ''} ${isDead ? 'dead' : ''} ${stCardCls} ${auraCls}" data-hero-idx="${idx}">
          <div class="party-portrait-wrap">
            <img class="party-portrait" src="${this.getHeroPortrait(h)}" onerror="this.onerror=null;this.src='${cls.portrait}'" alt="${cls.name}">
          </div>
          <div class="party-info">
            <div class="party-top-line">
              <span class="party-name">${idx + 1}. ${h.name}${canLvUp ? '<span class="lvup-pill">LV UP!</span>' : ''}${spLeft > 0 ? `<span class="sp-ready-pill" title="มีแต้มทักษะเสริม (SP) รออัปเกรด">SP:${spLeft}</span>` : ''}</span>
              <span class="party-class-tag">${cls.name.split(' ')[0]}${subCls ? `<span class="dual-cls-badge" title="อาชีพรอง: ${subCls.name}">+${subCls.short}</span>` : ''} Lv.${h.level}</span>
            </div>
            <div class="hp-bar-wrap">
              <div class="hp-bar-fill" style="width:${pct}%;background:${barColor};"></div>
              <div class="hp-bar-text">HP ${h.hp} / ${h.maxHp}</div>
            </div>
            <div class="party-meta-line">
              <span>AC:${eff.ac} ATK:${eff.atk}</span>
              <div class="mp-pills">
                ${mSum > 0 ? `<span class="mp-mage-txt">M:${mSum}</span>` : ''}
                ${pSum > 0 ? `<span class="mp-priest-txt">P:${pSum}</span>` : ''}
                <span class="status-badge st-${h.status}">${h.status}</span>
                ${queuedLabel}
              </div>
            </div>
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
    container.querySelectorAll('.party-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.getAttribute('data-hero-idx'), 10);
        if (this.pendingAction && this.pendingAction.needAlly) {
          const act = { ...this.pendingAction, allyIdx: idx };
          delete act.needAlly;
          this.pendingAction = null;
          this.engine.queueHeroAction(act);
          return;
        }
        window.AudioSys.sfx('click');
        this.openHeroModal(idx);
      });
    });
  }

  renderStageOverlays(state) {
    const townOv = document.getElementById('town-overlay');
    const combatOv = document.getElementById('combat-overlay');
    const chestOv = document.getElementById('chest-overlay');
    const hudOv = document.getElementById('dungeon-hud');

    townOv.classList.toggle('active', state.mode === 'town');
    combatOv.classList.toggle('active', state.mode === 'combat');
    chestOv.classList.toggle('active', state.mode === 'chest');
    hudOv.style.display = (state.mode === 'dungeon' || state.mode === 'combat') ? 'flex' : 'none';

    if (state.mode === 'dungeon' || state.mode === 'combat') {
      const dirNames = ['⬆️ เหนือ (N)', '➡️ ตะวันออก (E)', '⬇️ ใต้ (S)', '⬅️ ตะวันตก (W)'];
      document.getElementById('hud-coords').textContent = `B${state.floor}F • (${state.x}, ${state.y}) • ${dirNames[state.dir]}`;

      const floorObj = window.GAME_DATA.floors[state.floor];
      const ch = floorObj.grid[state.y]?.[state.x] || '.';
      const evHere = floorObj.events[`${state.x},${state.y}`];
      const qSpotHere = this.engine.getActiveQuestSpotsForFloor(state.floor).find(s => s.obj.x === state.x && s.obj.y === state.y);
      const bossRematchHere = this.engine.getStandingBossRematchEvent();
      const hintEl = document.getElementById('hud-tile-hint');
      let hintText = '';
      if (state.mode === 'dungeon') {
        if (qSpotHere) hintText = `✨ เป้าหมายภารกิจ [${qSpotHere.questTitle}]`;
        else if (bossRematchHere) {
          const rm = this.engine.getBossRematchInfo(bossRematchHere.id);
          hintText = rm.ready
            ? `👻 มีวิญญาณสถิตอยู่ตรงนี้ (Lv.${rm.nextLevel}/${rm.maxLevel})`
            : `🕯️ มีวิญญาณสถิตอยู่ตรงนี้ (ก่อตัวอีก ${rm.cooldownSteps} ก้าว)`;
        }
        else if (ch === 'U') hintText = '🪜 บันไดขึ้น';
        else if (ch === 'X') hintText = '🪜 บันไดลงสู่ชั้นลึก';
        else if (ch === 'N' && evHere && !this.engine.isDungeonNpcCleared(state.floor, evHere)) hintText = '💬 พบพันธมิตรในเขาวงกต';
        else if (ch === 'P') hintText = '🔮 แท่นกลไกโบราณ';
        else if (ch === 'F') hintText = '⛲ น้ำพุศักดิ์สิทธิ์';
        else if (ch === 'K' && state.lightSteps <= 0) {
          hintText = state.torchMode === 'blazing'
            ? '🔥 เขตหมอกมืด (ไฟโหมสว่าง)'
            : '🌑 เขตหมอกมืดสนิท';
        } else {
          const facing = this.engine.getFacingTileInfo ? this.engine.getFacingTileInfo() : null;
          if (facing && facing.ch === 'L' && !state.unlockedDoors?.[facing.tileKey]) {
            hintText = '🔒 ประตูเหล็กโบราณเบื้องหน้า';
          } else if (facing && (facing.ch === 'D' || (facing.ch === 'L' && state.unlockedDoors?.[facing.tileKey]))) {
            const isOpen = !!state.openDoors?.[facing.tileKey];
            hintText = isOpen ? '🚪 ประตูเปิดอยู่' : '🚪 ประตูโบราณเบื้องหน้า';
          }
        }
      }
      if (hintEl) {
        hintEl.textContent = hintText;
        hintEl.style.display = hintText ? '' : 'none';
      }
    }

    if (state.mode === 'combat' && state.combat) {
      const stage = document.getElementById('monster-stage');
      const needGroup = !!(this.pendingAction && this.pendingAction.needGroup);

      const activeEntries = [];
      state.combat.groups.forEach((g, gIdx) => {
        const living = g.units.filter(u => u.hp > 0);
        if (living.length > 0) activeEntries.push({ g, gIdx, living });
      });

      const layoutList = this.computeMonsterStageLayout(activeEntries);
      const nowTs = performance.now();

      stage.innerHTML = layoutList.map(({ g, gIdx, living, slotX, slotY, depthScale, zIndex }) => {
        const curHp = living.reduce((s, u) => s + u.hp, 0);
        const maxHp = g.units.length * g.tmpl.hp;
        const hpPct = Math.max(3, Math.round((curHp / maxHp) * 100));
        const sleepCnt = living.filter(u => u.status === 'SLEEP').length;
        const isBoss = !!g.tmpl.boss;
        const isBack = !isBoss && g.row === 'back';
        const meta = MONSTER_STAGE_META[g.id] || { h: isBoss ? 73 : 58, sx: 50, sw: 72, flying: false };
        const finalHeightPct = Math.round(meta.h * depthScale * 10) / 10;
        const isHit = (nowTs - (this.monsterHitTimestamps[gIdx] || 0)) < 380;
        const shortName = g.tmpl.name
          .replace(/^(มหา)?บอส\s*B\dF:\s*/u, '')
          .split(' (')[0]
          .trim();
        const artSrc = g.tmpl.art;
        const fbSrc = g.tmpl.fallbackArt || '';

        return `
          <div class="monster-slot frameless-enemy ${isBoss ? 'boss-slot' : ''} ${isBack ? 'back-row-slot' : 'front-row-slot'} ${meta.flying ? 'is-flying' : 'is-grounded'} ${needGroup ? 'selectable' : ''}"
               id="mgroup-${gIdx}"
               data-gidx="${gIdx}"
               title="${g.tmpl.name} (${g.row === 'back' ? 'แถวหลัง' : 'แถวหน้า'})"
               style="--slot-x:${slotX}%;--slot-y:${slotY}%;--slot-h:${finalHeightPct}%;--slot-z:${zIndex};--shadow-x:${meta.sx}%;--shadow-w:${meta.sw}%;--idle-delay:${(-gIdx * 1.15).toFixed(2)}s;">
            <div class="monster-visual-rig ${isHit ? 'hit-shake' : ''}">
              <div class="monster-target-ring"></div>
              <div class="monster-shadow-rig">
                <div class="shadow-penumbra"></div>
                <div class="shadow-umbra"></div>
              </div>
              <img class="monster-cast-shadow" src="${artSrc}" data-fb="${fbSrc}" alt="" aria-hidden="true" onerror="if(this.dataset.fb){this.src=this.dataset.fb;delete this.dataset.fb;}">
              <div class="monster-sprite-mover">
                <img class="monster-art" src="${artSrc}" data-fb="${fbSrc}" alt="${shortName}" onerror="if(this.dataset.fb){this.src=this.dataset.fb;delete this.dataset.fb;}">
              </div>
            </div>
            <div class="monster-hud-plate ${g.part ? 'has-part' : ''}">
              <div class="monster-hud-top">
                <span class="monster-name">${isBoss ? '👑 ' : ''}${shortName}</span>
                <span class="monster-badges">
                  ${isBack ? '<span class="m-pill m-pill-row">หลัง</span>' : ''}
                  ${sleepCnt > 0 ? `<span class="m-pill m-pill-sleep">💤${sleepCnt}</span>` : ''}
                  ${living.length > 1 ? `<span class="m-pill m-pill-cnt">×${living.length}</span>` : ''}
                </span>
              </div>
              <div class="monster-hp-bar"><div class="monster-hp-fill" style="width:${hpPct}%;"></div></div>
              ${g.part ? (g.part.broken
                ? `<div class="monster-part-broken">💥 ${g.part.name} แตกแล้ว (AC +${g.part.acPenalty})</div>`
                : `<div class="monster-part-row">
                    <div class="monster-part-label"><span>🎯 ${g.part.name}</span><span>${g.part.hp}/${g.part.maxHp}</span></div>
                    <div class="monster-part-bar"><div class="monster-part-fill" style="width:${Math.max(4, Math.round((g.part.hp / g.part.maxHp) * 100))}%;"></div></div>
                  </div>`) : ''}
            </div>
          </div>
        `;
      }).join('');

      if (needGroup) {
        stage.querySelectorAll('.monster-slot.selectable').forEach((el) => {
          el.addEventListener('click', () => {
            const gIdx = parseInt(el.getAttribute('data-gidx'), 10);
            const act = { ...this.pendingAction, groupIdx: gIdx };
            delete act.needGroup;
            this.pendingAction = null;
            this.engine.queueHeroAction(act);
          });
        });
      }
    }

    if (state.mode === 'chest' && state.chest) {
      this.renderChestOverlay(state);
    }
  }

  computeMonsterStageLayout(entries) {
    const n = entries.length;
    if (n === 0) return [];
    if (n === 1) {
      const e = entries[0];
      const isBoss = !!e.g.tmpl.boss;
      const isBack = !isBoss && e.g.row === 'back';
      return [{
        ...e,
        slotX: 50,
        slotY: isBoss ? 10.2 : (isBack ? 20.5 : 11.5),
        depthScale: isBoss ? 1.00 : (isBack ? 0.88 : 1.00),
        zIndex: 8
      }];
    }
    if (n === 2) {
      const [a, b] = entries;
      const aFront = a.g.tmpl.boss || a.g.row !== 'back';
      const bFront = b.g.tmpl.boss || b.g.row !== 'back';
      if (aFront && !bFront) {
        return [
          { ...b, slotX: 67, slotY: 22.0, depthScale: 0.80, zIndex: 4 },
          { ...a, slotX: 36, slotY: 11.2, depthScale: 0.98, zIndex: 8 }
        ];
      }
      if (!aFront && bFront) {
        return [
          { ...a, slotX: 33, slotY: 22.0, depthScale: 0.80, zIndex: 4 },
          { ...b, slotX: 64, slotY: 11.2, depthScale: 0.98, zIndex: 8 }
        ];
      }
      if (aFront && bFront) {
        return [
          { ...a, slotX: 33, slotY: 11.2, depthScale: 0.98, zIndex: 7 },
          { ...b, slotX: 67, slotY: 14.2, depthScale: 0.94, zIndex: 6 }
        ];
      }
      return [
        { ...a, slotX: 33, slotY: 20.0, depthScale: 0.86, zIndex: 5 },
        { ...b, slotX: 67, slotY: 22.5, depthScale: 0.82, zIndex: 4 }
      ];
    }
    if (n === 3) {
      const bossIdx = entries.findIndex(e => e.g.tmpl.boss);
      const centerIdx = bossIdx >= 0 ? bossIdx : 0;
      const flanks = entries.filter((_, idx) => idx !== centerIdx);
      const center = entries[centerIdx];
      const left = flanks[0];
      const right = flanks[1];
      const lBack = left.g.row === 'back';
      const rBack = right.g.row === 'back';
      return [
        { ...left, slotX: 21, slotY: lBack ? 23.0 : 19.5, depthScale: lBack ? 0.75 : 0.80, zIndex: 4 },
        { ...center, slotX: 50, slotY: center.g.tmpl.boss ? 10.2 : 11.2, depthScale: 1.00, zIndex: 8 },
        { ...right, slotX: 79, slotY: rBack ? 23.0 : 19.5, depthScale: rBack ? 0.75 : 0.80, zIndex: 4 }
      ];
    }
    return entries.map((e, idx) => {
      const isBack = !e.g.tmpl.boss && e.g.row === 'back';
      const slotX = Math.round((18 + (64 * idx) / (n - 1)) * 10) / 10;
      return {
        ...e,
        slotX,
        slotY: isBack ? 22.5 : 11.5,
        depthScale: isBack ? 0.76 : 0.86,
        zIndex: isBack ? 4 : 7
      };
    });
  }

  shakeMonsterGroup(gIdx) {
    this.monsterHitTimestamps[gIdx] = performance.now();
    const el = document.querySelector(`#mgroup-${gIdx} .monster-visual-rig`);
    if (!el) return;
    el.classList.remove('hit-shake');
    void el.offsetWidth;
    el.classList.add('hit-shake');
  }

  renderChestOverlay(state) {
    const ch = state.chest;
    const chestOv = document.getElementById('chest-overlay');

    if (!this.engine.canAct(state.party[this.selectedDisarmer])) {
      let bestIdx = 0;
      let bestScore = -1;
      state.party.forEach((h, i) => {
        if (!this.engine.canAct(h)) return;
        const clsB = window.GAME_DATA.classes[h.classId]?.disarmBonus || 0;
        const subB = h.subClassId ? Math.round((window.GAME_DATA.classes[h.subClassId]?.disarmBonus || 0) * 0.6) : 0;
        const trapRank = this.engine.getHeroSubSkillRank ? this.engine.getHeroSubSkillRank(h, 'trap_sense') : 0;
        const sc = Math.max(clsB, subB) + h.baseStats.agi + trapRank * 6;
        if (sc > bestScore) { bestScore = sc; bestIdx = i; }
      });
      this.selectedDisarmer = bestIdx;
    }

    const suspectedTrap = ch.inspected
      ? window.GAME_DATA.traps.find(t => t.id === ch.suspectedId)
      : null;
    const hasRevela = state.party.some(h => this.engine.canAct(h) && h.spells.includes('REVELA') && h.mp.priest[1] > 0);
    const diffLv = ch.difficulty || Math.min(3, Math.max(1, Math.ceil((ch.tier || 1) / 2)));
    const diffLabels = { 1: 'กลไกระดับ 1 (ง่าย)', 2: 'กลไกระดับ 2 (ปานกลาง)', 3: 'กลไกระดับ 3 (ยากมาก)' };
    const diffPenalty = ch.disarmPenalty ?? (diffLv === 1 ? 0 : (diffLv === 2 ? 12 : 24));

    chestOv.innerHTML = `
      <div class="chest-panel">
        <div class="chest-header">
          <div class="chest-icon-box"><img src="assets/props/chest.png" alt="Treasure Chest"></div>
          <div>
            <h3 class="title-font" style="color:var(--gold-bright);font-size:1.08rem;">
              📦 ${ch.title} (สมบัติ Tier ${ch.tier})
              <span class="chest-diff-badge chest-diff-${diffLv}">${diffLabels[diffLv] || diffLabels[1]}</span>
            </h3>
            <p style="font-size:0.84rem;color:var(--text-muted);">
              ${ch.inspected
                ? `ผลตรวจสอบกลไก: สงสัยว่าเป็น <strong style="color:#f1c40f;">[${suspectedTrap ? suspectedTrap.name : 'ไม่ทราบ'}]</strong>`
                : 'ยังไม่ได้ตรวจสอบกับดัก! เลือกโจร/นินจาตรวจสอบ หรือร่ายเวท REVELA ก่อนเปิด'}
            </p>
          </div>
        </div>

        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <label style="font-size:0.84rem;color:var(--gold-bright);">ผู้ตรวจสอบ/ปลดกับดัก:</label>
          <select id="chest-disarmer-sel" class="select-input" style="flex:1;">
            ${state.party.map((h, i) => {
              if (!this.engine.canAct(h)) return '';
              const cls = window.GAME_DATA.classes[h.classId];
              const subCls = h.subClassId ? window.GAME_DATA.classes[h.subClassId] : null;
              const eff = this.engine.getEffStats(h);
              const disarmBonus = Math.max(cls.disarmBonus || 0, subCls ? Math.round((subCls.disarmBonus || 0) * 0.65) : 0);
              const trapRank = this.engine.getHeroSubSkillRank ? this.engine.getHeroSubSkillRank(h, 'trap_sense') : 0;
              const disarmPct = Math.max(15, Math.min(97, Math.round(45 + disarmBonus + eff.agi * 1.8 + eff.luk + trapRank * 7 - diffPenalty)));
              return `<option value="${i}" ${i === this.selectedDisarmer ? 'selected' : ''}>${h.name} (${cls.name.split(' ')[0]}${subCls ? '/' + subCls.short : ''} - โอกาสปลด ~${disarmPct}%)</option>`;
            }).join('')}
          </select>
          <button class="btn btn-gold" id="btn-chest-inspect">🔍 ตรวจสอบกลไก</button>
          <button class="btn btn-arcane" id="btn-chest-revela" ${hasRevela ? '' : 'disabled'}>✨ ร่าย REVELA (95%)</button>
        </div>

        <div style="font-size:0.8rem;color:var(--text-muted);">เลือกรูปแบบกับดักที่ต้องการปลด (หรือเปิดหีบทันทีหากมั่นใจว่าปลอดภัย):</div>
        <div class="trap-grid">
          ${window.GAME_DATA.traps.map(t => `
            <button class="btn trap-btn ${ch.inspected && ch.suspectedId === t.id ? 'suspected' : ''}" data-trap-id="${t.id}">
              🔓 ${t.name}
            </button>
          `).join('')}
          <button class="btn btn-danger" id="btn-chest-leave">🚶 ทิ้งหีบไว้ (ไม่เสี่ยงเปิด)</button>
        </div>
      </div>
    `;

    const sel = document.getElementById('chest-disarmer-sel');
    if (sel) {
      sel.addEventListener('change', (e) => {
        this.selectedDisarmer = parseInt(e.target.value, 10) || 0;
      });
    }
    document.getElementById('btn-chest-inspect')?.addEventListener('click', () => {
      this.engine.inspectChest(this.selectedDisarmer);
    });
    document.getElementById('btn-chest-revela')?.addEventListener('click', () => {
      this.engine.castTrapSightOnChest();
    });
    document.getElementById('btn-chest-leave')?.addEventListener('click', () => {
      window.AudioSys.sfx('step');
      this.engine.state.chest = null;
      this.engine.state.mode = 'dungeon';
      window.AudioSys.playBGM('dungeon');
      this.engine.log('🚶 ปาร์ตี้ตัดสินใจถอยห่างจากหีบสมบัติเพื่อความปลอดภัย', 'log-sys');
      this.engine.notify();
    });
    chestOv.querySelectorAll('[data-trap-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tId = btn.getAttribute('data-trap-id');
        this.engine.attemptDisarmChest(tId, this.selectedDisarmer);
      });
    });
  }

  // ==========================================================================
  // BOTTOM COMMAND DECK
  // ==========================================================================
  renderCommandDeck(state) {
    this.hideCombatCmdTooltip();
    const deck = document.getElementById('command-deck');

    if (state.mode === 'town') {
      const bagCnt = this.engine.getBagCount();
      const maxBag = this.engine.getMaxBagSlots();
      const b6Unlocked = !!(state.victoryAchieved || state.maxFloorReached >= 6);
      const floorList = b6Unlocked ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5];
      const floorsHtml = floorList.map(fId => {
        const unlocked = fId <= state.maxFloorReached || (fId === 6 && b6Unlocked);
        const isLatest = fId === Math.min(floorList[floorList.length - 1], state.maxFloorReached);
        return `<button class="btn ${isLatest ? 'btn-gold' : (fId === 6 ? 'btn-arcane' : '')}" style="padding:6px 6px;font-size:0.8rem;" data-quick-floor="${fId}" ${unlocked ? '' : 'disabled'}>
          ${fId === 6 ? '🌌' : '🕯️'} B${fId}F ${unlocked ? '' : '🔒'}
        </button>`;
      }).join('');

      deck.innerHTML = `
        <div class="combat-cmd-header">
          <span>${this.svgIcon('dungeon')} ทางลัดเข้าดันเจี้ยน B1F–B${b6Unlocked ? '6' : '5'}F</span>
          <span style="font-size:0.84rem;color:var(--text-muted);">กระเป๋า: ${bagCnt}/${maxBag}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(${floorList.length + 2},1fr);gap:6px;">
          ${floorsHtml}
          <button class="btn btn-arcane" style="padding:6px 6px;font-size:0.82rem;" id="cmd-town-spells">✨ เวทสนาม</button>
          <button class="btn btn-danger" style="padding:6px 6px;font-size:0.82rem;" id="cmd-new-game">🔄 เริ่มใหม่</button>
        </div>
      `;

      deck.querySelectorAll('[data-quick-floor]').forEach(b => {
        b.addEventListener('click', () => {
          this.engine.enterDungeon(parseInt(b.getAttribute('data-quick-floor'), 10));
        });
      });
      document.getElementById('cmd-town-spells')?.addEventListener('click', () => this.openFieldSpellModal());
      document.getElementById('cmd-new-game')?.addEventListener('click', () => {
        window.AudioSys.sfx('click');
        this.handleStartNewAdventureFlow(false);
      });
      return;
    }

    if (state.mode === 'dungeon') {
      const floorObj = window.GAME_DATA.floors[state.floor];
      const tileHere = floorObj.grid[state.y]?.[state.x];
      const evHere = floorObj.events[`${state.x},${state.y}`];
      const qSpotHere = this.engine.getActiveQuestSpotsForFloor(state.floor).find(s => s.obj.x === state.x && s.obj.y === state.y);
      const bossRematchHere = this.engine.getStandingBossRematchEvent();
      const torchProf = this.engine.getTorchProfile();
      const bagCnt = this.engine.getBagCount();
      const maxBag = this.engine.getMaxBagSlots();
      const qNotif = this.engine.getPendingNotificationCounts();

      let actLabel = '🪜 ไม่มีจุดโต้ตอบ';
      let actEnabled = false;
      let actClass = '';

      if (qSpotHere) {
        actLabel = '✨ สำรวจภารกิจ [Enter]';
        actEnabled = true;
        actClass = 'btn-gold';
      } else if (bossRematchHere) {
        const rm = this.engine.getBossRematchInfo(bossRematchHere.id);
        actLabel = rm.ready
          ? `👻 ปลุกวิญญาณ Lv.${rm.nextLevel} [Enter]`
          : `🕯️ วิญญาณก่อตัว (${rm.cooldownSteps} ก้าว)`;
        actEnabled = true;
        actClass = rm.ready ? 'btn-danger' : '';
      } else if (tileHere === 'U') {
        actLabel = '🪜 ขึ้นบันได / กลับเมือง [Enter]';
        actEnabled = true;
        actClass = 'btn-gold';
      } else if (tileHere === 'X') {
        const seal = this.engine.getFloorBossSealStatus ? this.engine.getFloorBossSealStatus(state.floor) : { sealed: false };
        if (seal.sealed) {
          actLabel = '🔒 ผนึกบันไดลง (ต้องปราบบอสก่อน)';
          actEnabled = true;
          actClass = 'btn-danger';
        } else {
          actLabel = '🪜 ลงบันไดสู่ชั้นถัดไป [Enter]';
          actEnabled = true;
          actClass = 'btn-gold';
        }
      } else if (tileHere === 'N' && evHere && !this.engine.isDungeonNpcCleared(state.floor, evHere)) {
        const npc = window.GAME_DATA.npcs?.[evHere.npcId];
        actLabel = `💬 คุยกับ ${npc ? npc.name.split(' ')[0] : 'NPC'} [Enter]`;
        actEnabled = true;
        actClass = 'btn-gold';
      } else if (evHere && evHere.type === 'wall_switch') {
        const pulled = !!state.completedEvents[evHere.id];
        actLabel = pulled ? '✅ สวิตช์ผนังเปิดใช้งานแล้ว' : '🔘 สับสวิตช์ลับบนผนัง [Enter]';
        actEnabled = !pulled;
        actClass = pulled ? '' : 'btn-arcane';
      } else if (evHere && evHere.type === 'hidden_cache' && !state.completedEvents[evHere.id]) {
        actLabel = '🎁 เปิดคลังสมบัติลับ [Enter]';
        actEnabled = true;
        actClass = 'btn-gold';
      } else if (evHere && evHere.type === 'clue_note') {
        actLabel = '📜 อ่านบันทึกเบาะแส [Enter]';
        actEnabled = true;
        actClass = 'btn-arcane';
      } else if (tileHere === 'P' && evHere) {
        const solved = !!state.completedEvents[evHere.id];
        actLabel = solved ? '✅ กลไกปลดล็อกแล้ว [Enter]' : '🔮 ตรวจสอบแท่นกลไก [Enter]';
        actEnabled = true;
        actClass = solved ? '' : 'btn-arcane';
      } else if (tileHere === 'F' && evHere) {
        actLabel = '⛲ ดื่มน้ำพุศักดิ์สิทธิ์ [Enter]';
        actEnabled = true;
        actClass = 'btn-gold';
      } else {
        const facing = this.engine.getFacingTileInfo ? this.engine.getFacingTileInfo() : null;
        if (facing && facing.ch === 'L' && !state.unlockedDoors?.[facing.tileKey]) {
          actLabel = '🗝️ ไขประตูเหล็ก [Enter]';
          actEnabled = true;
          actClass = 'btn-gold';
        } else if (facing && (facing.ch === 'D' || (facing.ch === 'L' && state.unlockedDoors?.[facing.tileKey]))) {
          const isOpen = !!state.openDoors?.[facing.tileKey];
          actLabel = isOpen ? '🚪 ปิดประตู [Enter]' : '🚪 เปิดประตู [Enter]';
          actEnabled = true;
          actClass = isOpen ? '' : 'btn-gold';
        }
      }

      deck.innerHTML = `
        <div class="dpad-layout">
          <div class="dpad-grid">
            <button class="btn" id="dp-tl" title="หันซ้าย (Q)">↶ Q</button>
            <button class="btn btn-gold" id="dp-fwd" title="เดินหน้า (W)">▲ W</button>
            <button class="btn" id="dp-tr" title="หันขวา (E)">↷ E</button>
            <button class="btn" id="dp-sl" title="ก้าวซ้าย (A)">◄ A</button>
            <button class="btn" id="dp-back" title="ถอยหลัง (S)">▼ S</button>
            <button class="btn" id="dp-sr" title="ก้าวขวา (D)">► D</button>
          </div>
          <div class="explore-actions explore-actions-5">
            <button class="btn btn-gold span-2" id="act-search">🔍 ทางลับ [F]</button>
            <button class="btn ${torchProf.id === 'blazing' ? 'btn-gold' : (torchProf.id === 'stealth' ? 'btn-arcane' : '')} span-2" id="act-torch" title="${torchProf.desc}">${torchProf.icon} คบเพลิง: ${torchProf.shortLabel} [T]</button>
            <button class="btn btn-arcane span-2" id="act-field-spell">✨ เวทสนาม [C]</button>
            <button class="btn ${qNotif.actionableRewards > 0 ? 'btn-gold' : ''} span-2" id="act-quests">📜 ภารกิจ [J]${qNotif.actionableRewards > 0 ? ` (${qNotif.actionableRewards})` : ''}</button>
            <button class="btn span-2" id="act-bag">🎒 กระเป๋า [I] (${bagCnt}/${maxBag})</button>
            <button class="btn ${actClass} span-2" id="act-interact" ${actEnabled ? '' : 'disabled'}>
              ${actLabel}
            </button>
          </div>
        </div>
      `;

      document.getElementById('dp-tl').onclick = () => this.engine.turn(-1);
      document.getElementById('dp-fwd').onclick = () => this.engine.moveForward(1);
      document.getElementById('dp-tr').onclick = () => this.engine.turn(1);
      document.getElementById('dp-sl').onclick = () => this.engine.strafe(-1);
      document.getElementById('dp-back').onclick = () => this.engine.moveForward(-1);
      document.getElementById('dp-sr').onclick = () => this.engine.strafe(1);

      document.getElementById('act-search').onclick = () => this.engine.searchArea();
      document.getElementById('act-torch').onclick = () => this.engine.cycleTorchMode();
      document.getElementById('act-field-spell').onclick = () => this.openFieldSpellModal();
      document.getElementById('act-quests').onclick = () => this.openQuestAchievementModal();
      document.getElementById('act-bag').onclick = () => this.openInventoryModal();
      document.getElementById('act-interact').onclick = () => this.interactDungeonTile();
      return;
    }

    if (state.mode === 'chest') {
      deck.innerHTML = `
        <div style="text-align:center;color:var(--gold-bright);font-size:0.92rem;">
          📦 กำลังเผชิญหน้าหีบสมบัติโบราณ! ใช้แผงควบคุมกลางหน้าจอเพื่อตรวจสอบกับดัก ร่าย <strong>REVELA</strong> หรือเลือกกลไกปลดล็อก
        </div>
      `;
      return;
    }

    if (state.mode === 'combat' && state.combat) {
      const c = state.combat;
      if (c.resolving) {
        deck.innerHTML = `
          <div style="text-align:center;color:var(--gold-bright);font-weight:700;font-size:1rem;">
            ⚔️ กำลังประมวลผลเทิร์นการต่อสู้ตามลำดับความว่องไว (AGI)...
          </div>
        `;
        return;
      }

      const hero = state.party[c.activeSlot];
      if (!hero) return;
      const cls = window.GAME_DATA.classes[hero.classId];
      const eff = this.engine.getEffStats(hero);

      if (this.pendingAction) {
        if (this.pendingAction.needGroup) {
          const grpBtns = c.groups.map((g, gIdx) => {
            const cnt = g.units.filter(u => u.hp > 0).length;
            if (cnt === 0) return '';
            const partTxt = g.part ? (g.part.broken ? ' [เกราะแตก]' : ` [🎯 ${g.part.name} ${g.part.hp}/${g.part.maxHp}]`) : '';
            return `<button class="btn btn-danger" data-pick-grp="${gIdx}">🎯 ${g.tmpl.name} (x${cnt})${partTxt}</button>`;
          }).join('');
          deck.innerHTML = `
            <div class="combat-cmd-header">
              <span>🎯 เลือกกลุ่มศัตรูเป้าหมายสำหรับ <strong>${hero.name}</strong> (หรือคลิกที่มอนสเตอร์ด้านบน)</span>
              <button class="btn" id="btn-cancel-target">↩️ ยกเลิก</button>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">${grpBtns}</div>
          `;
          document.getElementById('btn-cancel-target').onclick = () => { this.pendingAction = null; this.syncUI(state); };
          deck.querySelectorAll('[data-pick-grp]').forEach(b => {
            b.onclick = () => {
              const gIdx = parseInt(b.getAttribute('data-pick-grp'), 10);
              const act = { ...this.pendingAction, groupIdx: gIdx };
              delete act.needGroup;
              this.pendingAction = null;
              this.engine.queueHeroAction(act);
            };
          });
          return;
        }

        if (this.pendingAction.needAlly) {
          const allyBtns = state.party.map((ally, aIdx) => {
            const aCls = window.GAME_DATA.classes[ally.classId];
            const aPct = Math.max(0, Math.min(100, Math.round((ally.hp / ally.maxHp) * 100)));
            return `
              <button class="btn btn-gold combat-ally-card-btn ${ally.status !== 'OK' ? 'status-card-' + ally.status : ''}" data-pick-ally="${aIdx}">
                <img class="combat-ally-thumb" src="${this.getHeroPortrait(ally)}" onerror="this.onerror=null;this.src='${aCls.portrait}'" alt="${ally.name}">
                <div class="combat-ally-meta">
                  <div class="cam-name">${aIdx + 1}. ${ally.name}</div>
                  <div class="cam-hp">HP ${ally.hp}/${ally.maxHp} (${aPct}%) ${ally.status !== 'OK' ? '[' + ally.status + ']' : ''}</div>
                </div>
              </button>
            `;
          }).join('');
          deck.innerHTML = `
            <div class="combat-cmd-header">
              <span>💚 เลือกสมาชิกปาร์ตี้เป้าหมาย (หรือคลิกการ์ดตัวละครด้านซ้าย)</span>
              <button class="btn" id="btn-cancel-ally">↩️ ยกเลิก</button>
            </div>
            <div class="combat-ally-pick-grid">${allyBtns}</div>
          `;
          document.getElementById('btn-cancel-ally').onclick = () => { this.pendingAction = null; this.syncUI(state); };
          deck.querySelectorAll('[data-pick-ally]').forEach(b => {
            b.onclick = () => {
              const aIdx = parseInt(b.getAttribute('data-pick-ally'), 10);
              const act = { ...this.pendingAction, allyIdx: aIdx };
              delete act.needAlly;
              this.pendingAction = null;
              this.engine.queueHeroAction(act);
            };
          });
          return;
        }
      }

      const isBackRowPenalty = (c.activeSlot >= 3 && eff.range !== 'long');
      const sk = cls.skill;
      const wChk = this.engine.checkHeroSkillWeapon(hero);
      const skillReady = hero.skillCd === 0 && wChk.ok;
      const subCls = hero.subClassId ? window.GAME_DATA.classes[hero.subClassId] : null;
      const subSk = subCls?.skill || null;
      const subWChk = subCls ? this.engine.checkHeroSkillWeapon(hero, hero.subClassId) : null;
      const subSkillReady = !!(subSk && (hero.subSkillCd || 0) === 0 && subWChk?.ok);
      const livingGroups = c.groups.filter(g => g.units.some(u => u.hp > 0));
      const hasIntactPart = livingGroups.some(g => g.part && !g.part.broken);
      const canCastSpell = hero.spells.length > 0 && hero.status !== 'SILENCE';

      const buildCmdSlot = ({ id, btnCls = '', disabled = false, icon, label, badge = '', badgeCls = '', tipTitle, tipDesc, tipNote = '', tipNoteType = 'warn' }) => `
        <div class="combat-cmd-slot"
          data-cmd-tip-title="${this.escapeHtml(tipTitle)}"
          data-cmd-tip-desc="${this.escapeHtml(tipDesc)}"
          ${tipNote ? `data-cmd-tip-note="${this.escapeHtml(tipNote)}" data-cmd-tip-note-type="${this.escapeHtml(tipNoteType)}"` : ''}>
          <button class="btn ${btnCls} combat-cmd-btn" id="${id}" ${disabled ? 'disabled' : ''}>
            <span class="ccb-icon">${icon}</span>
            <span class="ccb-label">${this.escapeHtml(label)}</span>
            ${badge ? `<span class="ccb-badge ${badgeCls}">${this.escapeHtml(badge)}</span>` : ''}
          </button>
        </div>
      `;

      const atkSlotHtml = buildCmdSlot({
        id: 'c-atk',
        btnCls: 'btn-gold',
        icon: '⚔️',
        label: 'โจมตี',
        badge: isBackRowPenalty ? '⚠' : '',
        badgeCls: 'ccb-badge-warn',
        tipTitle: '⚔️ โจมตีปกติ',
        tipDesc: `โจมตีศัตรูด้วยอาวุธที่สวมใส่ (ระยะ${eff.range === 'long' ? 'ไกล' : 'ประชิด'})`,
        tipNote: isBackRowPenalty ? '⚠️ อยู่แถวหลังด้วยอาวุธระยะประชิด ดาเมจจะลดลง' : '',
        tipNoteType: 'warn'
      });

      const mainSkillBadge = !wChk.ok ? '🔒' : (hero.skillCd > 0 ? `CD ${hero.skillCd}` : '');
      const mainSkillBadgeCls = !wChk.ok ? 'ccb-badge-lock' : 'ccb-badge-cd';
      const mainSkillNote = !wChk.ok
        ? `🔒 ต้องสวมใส่${wChk.reqLabel}จึงจะใช้ได้`
        : (hero.skillCd > 0 ? `⏳ คูลดาวน์: รออีก ${hero.skillCd} เทิร์น` : '✅ พร้อมใช้งาน');
      const mainSkillSlotHtml = buildCmdSlot({
        id: 'c-skill',
        btnCls: 'btn-arcane',
        disabled: !skillReady,
        icon: '⚡',
        label: sk.name.split(' ')[0],
        badge: mainSkillBadge,
        badgeCls: mainSkillBadgeCls,
        tipTitle: `⚡ ${sk.name}`,
        tipDesc: sk.desc,
        tipNote: mainSkillNote,
        tipNoteType: !wChk.ok ? 'lock' : (hero.skillCd > 0 ? 'warn' : 'ok')
      });

      const subSkillSlotHtml = subSk ? buildCmdSlot({
        id: 'c-sub-skill',
        btnCls: 'btn-arcane',
        disabled: !subSkillReady,
        icon: '💠',
        label: subSk.name.split(' ')[0],
        badge: !subWChk.ok ? '🔒' : ((hero.subSkillCd || 0) > 0 ? `CD ${hero.subSkillCd}` : 'รอง'),
        badgeCls: !subWChk.ok ? 'ccb-badge-lock' : ((hero.subSkillCd || 0) > 0 ? 'ccb-badge-cd' : 'ccb-badge-sub'),
        tipTitle: `💠 ${subSk.name} (อาชีพรอง: ${subCls.name})`,
        tipDesc: subSk.desc,
        tipNote: !subWChk.ok
          ? `🔒 ต้องสวมใส่${subWChk.reqLabel}จึงจะใช้ได้`
          : ((hero.subSkillCd || 0) > 0 ? `⏳ คูลดาวน์: รออีก ${hero.subSkillCd} เทิร์น` : '✅ พร้อมใช้งาน'),
        tipNoteType: !subWChk.ok ? 'lock' : ((hero.subSkillCd || 0) > 0 ? 'warn' : 'ok')
      }) : '';

      const spellSlotHtml = buildCmdSlot({
        id: 'c-spell',
        btnCls: 'btn-arcane',
        disabled: !canCastSpell,
        icon: '🔮',
        label: 'เวทมนตร์',
        badge: hero.status === 'SILENCE' ? '🔇' : (hero.spells.length > 0 ? `${hero.spells.length}` : ''),
        badgeCls: hero.status === 'SILENCE' ? 'ccb-badge-lock' : 'ccb-badge-count',
        tipTitle: '🔮 ร่ายเวทมนตร์',
        tipDesc: hero.spells.length > 0
          ? `เลือกคาถาจากทั้งหมด ${hero.spells.length} บท เพื่อโจมตี ฟื้นฟู หรือเสริมพลัง`
          : 'ตัวละครนี้ยังไม่มีคาถาที่เรียนรู้',
        tipNote: hero.status === 'SILENCE' ? '🔇 ติดสถานะใบ้ (SILENCE) ไม่สามารถร่ายเวทได้' : '',
        tipNoteType: 'lock'
      });

      const parrySlotHtml = buildCmdSlot({
        id: 'c-parry',
        icon: '🛡️',
        label: 'ตั้งรับ',
        tipTitle: '🛡️ ตั้งรับ (Parry)',
        tipDesc: 'ตั้งท่าป้องกันตลอดเทิร์นนี้ ลดความเสียหายที่ได้รับลง 55%'
      });

      const itemSlotHtml = buildCmdSlot({
        id: 'c-item',
        icon: '🧪',
        label: 'ไอเทม',
        tipTitle: '🧪 ใช้ไอเทม',
        tipDesc: 'เปิดกระเป๋าเพื่อใช้ยาฟื้นฟู ยาแก้สถานะ หรือไอเทมสนับสนุนระหว่างต่อสู้'
      });

      const runSlotHtml = buildCmdSlot({
        id: 'c-run',
        btnCls: 'btn-danger',
        disabled: !!c.isBoss,
        icon: '🏃',
        label: 'ถอยหนี',
        badge: c.isBoss ? '🔒' : '',
        badgeCls: 'ccb-badge-lock',
        tipTitle: '🏃 ถอยหนี',
        tipDesc: 'พยายามพาปาร์ตี้หลบหนีออกจากการต่อสู้ครั้งนี้',
        tipNote: c.isBoss ? '🔒 ไม่สามารถถอยหนีจากการต่อสู้กับบอสได้' : '',
        tipNoteType: 'lock'
      });

      deck.innerHTML = `
        <div class="combat-cmd-header">
          <span>⚔️ คำสั่งของ <strong>${c.activeSlot + 1}. ${hero.name}</strong> (${cls.name.split(' ')[0]}${subCls ? ' / ' + subCls.short : ''})</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${(hasIntactPart || c.focusPartBreak) ? `<button class="btn part-focus-btn ${c.focusPartBreak ? 'active' : ''}" id="c-focus-part" title="เล็งโจมตีจุดอ่อนชิ้นส่วนอสูรแรงขึ้น 1.75× (แลกความแม่นยำ -6)">🎯 ${c.focusPartBreak ? 'กำลังเล็งชิ้นส่วน (1.75×)' : 'เล็งทำลายชิ้นส่วน'}</button>` : ''}
            <button class="btn" id="c-undo" ${c.cmdQueue.length > 0 ? '' : 'disabled'}>↩️ ย้อนกลับ</button>
            <button class="btn btn-gold" id="c-auto">⚡ โจมตีอัตโนมัติทั้งเทิร์น (Auto)</button>
          </div>
        </div>
        <div class="combat-btn-grid ${subSk ? 'has-sub-skill' : ''}">
          ${atkSlotHtml}
          ${mainSkillSlotHtml}
          ${subSkillSlotHtml}
          ${spellSlotHtml}
          ${parrySlotHtml}
          ${itemSlotHtml}
          ${runSlotHtml}
        </div>
      `;

      document.getElementById('c-focus-part')?.addEventListener('click', () => this.engine.togglePartBreakFocus());
      document.getElementById('c-undo').onclick = () => this.engine.undoLastQueuedAction();
      document.getElementById('c-auto').onclick = () => this.engine.autoQueueRound();
      document.getElementById('c-parry').onclick = () => this.engine.queueHeroAction({ type: 'parry' });
      document.getElementById('c-run').onclick = () => this.engine.queueHeroAction({ type: 'run' });

      document.getElementById('c-atk').onclick = () => {
        if (livingGroups.length <= 1) {
          const gIdx = c.groups.findIndex(g => g.units.some(u => u.hp > 0));
          this.engine.queueHeroAction({ type: 'attack', groupIdx: Math.max(0, gIdx) });
        } else {
          this.pendingAction = { type: 'attack', needGroup: true };
          this.syncUI(state);
        }
      };

      document.getElementById('c-skill').onclick = () => {
        if (livingGroups.length <= 1) {
          const gIdx = c.groups.findIndex(g => g.units.some(u => u.hp > 0));
          this.engine.queueHeroAction({ type: 'skill', groupIdx: Math.max(0, gIdx) });
        } else {
          this.pendingAction = { type: 'skill', needGroup: true };
          this.syncUI(state);
        }
      };

      const subBtn = document.getElementById('c-sub-skill');
      if (subBtn) {
        subBtn.onclick = () => {
          if (livingGroups.length <= 1) {
            const gIdx = c.groups.findIndex(g => g.units.some(u => u.hp > 0));
            this.engine.queueHeroAction({ type: 'sub_skill', groupIdx: Math.max(0, gIdx) });
          } else {
            this.pendingAction = { type: 'sub_skill', needGroup: true };
            this.syncUI(state);
          }
        };
      }

      document.getElementById('c-spell').onclick = () => this.openCombatSpellModal(c.activeSlot);
      document.getElementById('c-item').onclick = () => this.openCombatItemModal(c.activeSlot);
    }
  }

  renderLogs(state) {
    const box = document.getElementById('message-log');
    const recent = state.logs.slice(-45);
    box.innerHTML = recent.map(l => `<div class="log-entry ${l.cls}">${l.text}</div>`).join('');
    box.scrollTop = box.scrollHeight;
  }

  // ==========================================================================
  // MODAL FRAMEWORK
  // ==========================================================================
  showModal(title, bodyHtml, onBind = null, refreshFn = null) {
    document.getElementById('modal-title').innerHTML = title;
    const body = document.getElementById('modal-body');
    body.innerHTML = bodyHtml;
    document.getElementById('modal-backdrop').classList.add('active');
    this.activeModalRefresh = refreshFn;
    if (onBind) onBind(body);
  }

  closeModal() {
    this.activeModalRefresh = null;
    document.getElementById('modal-backdrop').classList.remove('active');
    this.closeAllyPicker();
  }

  renderTownNpcBanner(npcKey, customQuote = null) {
    const npc = window.GAME_DATA?.townNpcs?.[npcKey];
    if (!npc) return '';
    const rawQuote = customQuote || npc.quote || '';
    const quote = String(rawQuote).replace(/^[“”"'\s]+|[“”"'\s]+$/g, '');
    return `
      <div class="town-npc-stage">
        <div class="town-npc-art-wrap">
          <img src="${npc.art}" alt="${this.escapeHtml(npc.name)}" loading="lazy" onerror="this.style.display='none'">
        </div>
        <div class="town-npc-speech-box">
          <div class="town-npc-name">${this.escapeHtml(npc.name)}</div>
          <div class="town-npc-role">${this.escapeHtml(npc.role || '')}</div>
          <div class="town-npc-quote">“${this.escapeHtml(quote)}”</div>
        </div>
      </div>
    `;
  }

  formatStatusLabel(status) {
    const map = {
      OK: '✅ ปกติ (OK)',
      POISON: '☠️ ติดพิษ (POISON)',
      PARA: '⚡ อัมพาต (PARALYZE)',
      SLEEP: '💤 หลับใหล (SLEEP)',
      SILENCE: '🔇 ใบ้ (SILENCE)',
      DEAD: '💀 หมดสติ (DEAD)',
      ASHES: '⚱️ เถ้าธุลี (ASHES)',
      LOST: '✖ สูญสลาย (LOST)'
    };
    return map[status] || status || 'OK';
  }

  openAllyTargetPickerModal(title, subtitle, onPick, filterFn = null, recommendFn = null) {
    const st = this.engine.state;
    const titleEl = document.getElementById('ally-picker-title');
    const bodyEl = document.getElementById('ally-picker-body');
    const backdrop = document.getElementById('ally-picker-backdrop');
    if (!titleEl || !bodyEl || !backdrop) return;

    this.allyPickerCallback = onPick;
    titleEl.textContent = title || 'เลือกเป้าหมายในปาร์ตี้';
    const cardsHtml = st.party.map((h, idx) => {
      const cls = window.GAME_DATA.classes[h.classId];
      const subCls = h.subClassId ? window.GAME_DATA.classes[h.subClassId] : null;
      const pct = Math.max(0, Math.min(100, Math.round((h.hp / Math.max(1, h.maxHp)) * 100)));
      const barColor = pct > 55 ? 'var(--hp-green)' : (pct > 25 ? 'var(--hp-warn)' : 'var(--hp-low)');
      const allowed = filterFn ? !!filterFn(h, idx) : true;
      const recommended = allowed && recommendFn ? !!recommendFn(h, idx) : false;
      const stCls = h.status && h.status !== 'OK' ? `status-card-${h.status}` : '';
      const mCur = h.mp?.mage ? h.mp.mage.reduce((a, b) => a + b, 0) : 0;
      const mMax = h.maxMp?.mage ? h.maxMp.mage.reduce((a, b) => a + b, 0) : 0;
      const pCur = h.mp?.priest ? h.mp.priest.reduce((a, b) => a + b, 0) : 0;
      const pMax = h.maxMp?.priest ? h.maxMp.priest.reduce((a, b) => a + b, 0) : 0;
      const mpParts = [];
      if (mMax > 0) mpParts.push(`เวท ${mCur}/${mMax}`);
      if (pMax > 0) mpParts.push(`นักบวช ${pCur}/${pMax}`);
      const mpHtml = mpParts.length > 0 ? `<div class="apc-mp">💧 MP: ${mpParts.join(' • ')}</div>` : '';
      return `
        <button type="button" class="ally-portrait-card ${stCls} ${recommended ? 'apc-recommended' : ''} ${allowed ? '' : 'disabled'}" data-apick-idx="${idx}" ${allowed ? '' : 'disabled'}>
          <img class="apc-img" src="${this.getHeroPortrait(h)}" onerror="this.onerror=null;this.src='${cls.portrait}'" alt="${this.escapeHtml(h.name)}">
          <div class="apc-info">
            <div class="apc-head-row">
              <div class="apc-name">${idx + 1}. ${this.escapeHtml(h.name)}</div>
              ${recommended ? '<span class="apc-rec-tag">แนะนำ</span>' : ''}
            </div>
            <div class="apc-cls">${cls.name.split(' ')[0]}${subCls ? '/' + subCls.short : ''} Lv.${h.level}</div>
            <div class="hp-bar-wrap" style="height:15px;margin-top:3px;">
              <div class="hp-bar-fill" style="width:${pct}%;background:${barColor};"></div>
              <div class="hp-bar-text" style="font-size:0.72rem;">HP ${h.hp} / ${h.maxHp}</div>
            </div>
            ${mpHtml}
            <div class="apc-status"><span class="status-badge st-${h.status}">${this.formatStatusLabel(h.status)}</span></div>
          </div>
        </button>
      `;
    }).join('');

    bodyEl.innerHTML = `
      ${subtitle ? `<p class="ally-picker-sub">${subtitle}</p>` : ''}
      <div class="ally-portrait-grid">${cardsHtml}</div>
    `;
    backdrop.classList.add('active');
    bodyEl.querySelectorAll('[data-apick-idx]').forEach((btn) => {
      btn.onclick = () => {
        const idx = parseInt(btn.getAttribute('data-apick-idx'), 10);
        const cb = this.allyPickerCallback;
        this.closeAllyPicker();
        if (cb) cb(idx);
      };
    });
  }

  openNoticePopup(payload = {}) {
    const titleEl = document.getElementById('ally-picker-title');
    const bodyEl = document.getElementById('ally-picker-body');
    const backdrop = document.getElementById('ally-picker-backdrop');
    if (!titleEl || !bodyEl || !backdrop) return;

    this.allyPickerCallback = null;
    titleEl.textContent = payload.title || '⚠️ แจ้งเตือน';
    const msg = this.escapeHtml(payload.message || 'พื้นที่จัดเก็บไอเทมไม่พอ');
    const detail = payload.detail ? `<p style="margin:8px 0 0;font-size:0.84rem;color:var(--text-muted);">${this.escapeHtml(payload.detail)}</p>` : '';
    bodyEl.innerHTML = `
      <div style="padding:6px 2px;">
        <p style="margin:0;font-size:0.95rem;line-height:1.55;color:#ffd8a8;">${msg}</p>
        ${detail}
        <div style="display:flex;justify-content:flex-end;margin-top:16px;">
          <button type="button" class="btn btn-gold" id="btn-notice-popup-ok">ตกลง</button>
        </div>
      </div>
    `;
    backdrop.classList.add('active');
    const okBtn = bodyEl.querySelector('#btn-notice-popup-ok');
    if (okBtn) {
      okBtn.onclick = () => this.closeAllyPicker();
      okBtn.focus();
    }
  }

  openItemInspectPopup(itemId, identified = true) {
    const titleEl = document.getElementById('ally-picker-title');
    const bodyEl = document.getElementById('ally-picker-body');
    const backdrop = document.getElementById('ally-picker-backdrop');
    if (!titleEl || !bodyEl || !backdrop) return;

    const tmpl = window.GAME_DATA?.items?.[itemId];
    const unidSrc = window.GAME_DATA?.unidentifiedItemIcon || 'assets/items/unidentified.png';
    const src = !identified ? unidSrc : (tmpl?.icon || `assets/items/${itemId}.png`);
    const displayName = !identified
      ? `${tmpl?.unidName || 'ไอเทมปริศนา'} (?)`
      : (tmpl?.name || itemId);

    let rarityCls = '';
    if (!identified) rarityCls = 'rarity-unid';
    else if (tmpl?.cursed) rarityCls = 'rarity-cursed';
    else if (tmpl?.isForged) rarityCls = 'rarity-forged';
    else if (tmpl?.isMonsterPart) rarityCls = 'rarity-part';
    else if (tmpl?.type === 'key') rarityCls = 'rarity-key';
    else if (tmpl?.type === 'quest') rarityCls = 'rarity-quest';

    const typeMap = {
      weapon: '⚔️ อาวุธ',
      shield: '🛡️ โล่ / มือซ้าย',
      armor: '🥋 ชุดเกราะ',
      relic: '💍 เครื่องราง',
      consumable: '🧪 ยา / เสบียง',
      key: '🗝️ กุญแจสำคัญ',
      quest: '📜 ไอเท็มภารกิจ',
      part: '🔥 ชิ้นส่วนอสูร',
    };
    const slotMap = { weapon: 'ช่องอาวุธ', shield: 'ช่องโล่/มือซ้าย', armor: 'ช่องชุดเกราะ', relic: 'ช่องเครื่องราง' };

    const badges = [];
    if (!identified) {
      badges.push('❓ ยังไม่ได้ประเมินค่า');
    } else if (tmpl) {
      const typeKey = tmpl.isMonsterPart ? 'part' : (tmpl.slot || tmpl.type);
      if (typeMap[typeKey]) badges.push(typeMap[typeKey]);
      if (tmpl.slot && slotMap[tmpl.slot]) badges.push(slotMap[tmpl.slot]);
      if (tmpl.twoHanded || tmpl.isBow) badges.push('🖐️ อาวุธสองมือ');
      if (tmpl.range === 'long') badges.push('🏹 ระยะไกล');
      else if (tmpl.range === 'short') badges.push('⚔️ ระยะประชิด');
      if (tmpl.isForged) badges.push('⚒️ ศาสตราโรงหลอม');
      if (tmpl.cursed) badges.push('💀 ติดคำสาป');
    }

    const statPills = [];
    if (identified && tmpl) {
      if (tmpl.atk) statPills.push(`⚔️ ATK +${tmpl.atk}`);
      if (tmpl.ac) statPills.push(`🛡️ AC ${tmpl.ac > 0 ? '+' + tmpl.ac : tmpl.ac}`);
      if (tmpl.hit) statPills.push(`🎯 แม่นยำ ${tmpl.hit > 0 ? '+' + tmpl.hit : tmpl.hit}`);
      if (tmpl.crit) statPills.push(`💥 CRIT +${tmpl.crit}%`);
      if (tmpl.partBreakBonus) statPills.push(`🔨 เจาะเกราะอสูร +${tmpl.partBreakBonus}%`);
      if (tmpl.strBonus) statPills.push(`STR +${tmpl.strBonus}`);
      if (tmpl.intBonus) statPills.push(`INT +${tmpl.intBonus}`);
      if (tmpl.pieBonus) statPills.push(`PIE +${tmpl.pieBonus}`);
      if (tmpl.vitBonus) statPills.push(`VIT +${tmpl.vitBonus}`);
      if (tmpl.agiBonus) statPills.push(`AGI +${tmpl.agiBonus}`);
      if (tmpl.lukBonus) statPills.push(`LUK +${tmpl.lukBonus}`);
      if (tmpl.regen) statPills.push(`💚 ฟื้นฟู +${tmpl.regen} HP/ก้าว`);
      if (tmpl.vsUndead) statPills.push(`☠️ ปราบอันเดด ×${tmpl.vsUndead}`);
      if (tmpl.vsBeast) statPills.push(`🐺 ปราบสัตว์อสูร ×${tmpl.vsBeast}`);
      if (tmpl.vsConstruct) statPills.push(`🗿 ปราบโกเลม ×${tmpl.vsConstruct}`);
      if (tmpl.vsDemon) statPills.push(`😈 ปราบอสูร ×${tmpl.vsDemon}`);
      if (tmpl.vsDragon) statPills.push(`🐉 ปราบมังกร ×${tmpl.vsDragon}`);
    }

    const descText = !identified
      ? 'ไอเท็มปริศนาที่ยังไม่ได้รับการประเมินค่า — กรุณาให้สังฆราช (Bishop) ใช้เนตรปราชญ์ส่อง หรือตรวจสอบที่ร้านค้าในเมืองอัลเดนการ์ด'
      : (tmpl?.desc || this.formatItemDesc(tmpl) || 'ไอเท็มผจญภัยทั่วไป');

    const metaLines = [];
    if (identified && tmpl) {
      if (tmpl.classes && tmpl.classes.length > 0) {
        const clsNames = tmpl.classes.length >= 8
          ? 'ทุกอาชีพ'
          : tmpl.classes.map(cid => window.GAME_DATA.classes?.[cid]?.name?.split(' ')[0] || cid).join(', ');
        metaLines.push(`<div><strong>อาชีพที่ใช้ได้:</strong> ${this.escapeHtml(clsNames)}</div>`);
      }
      if (tmpl.setId && window.GAME_DATA?.equipmentSets?.[tmpl.setId]) {
        const eqSet = window.GAME_DATA.equipmentSets[tmpl.setId];
        metaLines.push(`<div><strong>ชุดเซ็ต:</strong> <span style="color:#ffd166;">${this.escapeHtml(eqSet.name)}</span></div>`);
      }
    }

    const canTrade = tmpl && tmpl.type !== 'key' && tmpl.type !== 'quest';
    const buyPrice = tmpl?.price || 0;
    const sellPrice = canTrade ? Math.max(5, Math.floor((buyPrice || 40) * 0.5)) : 0;
    const priceHtml = canTrade
      ? `<div class="item-inspect-price-row">
           ${identified && buyPrice > 0 ? `<span>🏷️ มูลค่าซื้อ: <strong style="color:#dce4f5;">${buyPrice.toLocaleString()} G</strong></span>` : ''}
           <span>💰 ราคาขายร้านค้า: <strong style="color:var(--gold-bright);">${sellPrice.toLocaleString()} G</strong></span>
         </div>`
      : '';

    this.allyPickerCallback = null;
    titleEl.textContent = '🔍 รายละเอียดไอเท็ม';
    bodyEl.innerHTML = `
      <div class="item-inspect-layout">
        <div class="item-inspect-art-col">
          <div class="item-inspect-art ${rarityCls}">
            <img src="${src}" alt="${this.escapeHtml(displayName)}" onerror="this.onerror=null;this.src='${unidSrc}'">
          </div>
        </div>
        <div class="item-inspect-info">
          <div class="item-inspect-name">${this.escapeHtml(displayName)}</div>
          ${badges.length > 0 ? `<div class="item-inspect-badges">${badges.map(b => `<span class="item-inspect-badge">${b}</span>`).join('')}</div>` : ''}
          ${statPills.length > 0 ? `<div class="item-inspect-stats">${statPills.map(s => `<span class="item-inspect-stat-pill">${this.escapeHtml(s)}</span>`).join('')}</div>` : ''}
          <p class="item-inspect-desc">${this.escapeHtml(descText)}</p>
          ${metaLines.length > 0 ? `<div class="item-inspect-meta">${metaLines.join('')}</div>` : ''}
          ${priceHtml}
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;margin-top:6px;">
        <button type="button" class="btn btn-gold" id="btn-item-inspect-close">ปิด</button>
      </div>
    `;
    backdrop.classList.add('active');
    const closeBtn = bodyEl.querySelector('#btn-item-inspect-close');
    if (closeBtn) {
      closeBtn.onclick = () => this.closeAllyPicker();
      closeBtn.focus();
    }
  }

  closeAllyPicker() {
    this.allyPickerCallback = null;
    document.getElementById('ally-picker-backdrop')?.classList.remove('active');
  }

  triggerFieldActionFx(kind = 'heal', targetIndices = [], message = '') {
    const fxKind = ['heal', 'mp', 'cure', 'light'].includes(kind) ? kind : 'heal';
    const overlay = document.createElement('div');
    overlay.className = 'field-fx-overlay';
    overlay.innerHTML = `<div class="field-fx-orb fx-${fxKind}"></div>`;
    document.body.appendChild(overlay);
    setTimeout(() => overlay.remove(), 740);

    if (message) {
      document.querySelectorAll('.field-fx-toast').forEach(el => el.remove());
      const toast = document.createElement('div');
      toast.className = `field-fx-toast fx-${fxKind}`;
      toast.textContent = message;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 1500);
    }

    const idxs = Array.isArray(targetIndices) ? targetIndices : [];
    requestAnimationFrame(() => {
      const glowCls = `fx-glow-${fxKind}`;
      idxs.forEach((idx) => {
        document.querySelectorAll(`.party-card[data-hero-idx="${idx}"], .hero-strip-card[data-bag-hero="${idx}"]`).forEach((card) => {
          card.classList.remove('fx-glow-heal', 'fx-glow-mp', 'fx-glow-cure', 'fx-glow-light');
          void card.offsetWidth;
          card.classList.add(glowCls);
          setTimeout(() => card.classList.remove(glowCls), 1000);
        });
      });
    });
  }

  // ==========================================================================
  // COMBAT SPELL & ITEM PICKERS
  // ==========================================================================
  openCombatSpellModal(heroIdx) {
    const h = this.engine.state.party[heroIdx];
    const c = this.engine.state.combat;
    if (!h || !c) return;

    const combatSpells = h.spells
      .map(id => window.GAME_DATA.spells[id])
      .filter(sp => sp && sp.combat);

    const html = `
      <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:0.84rem;background:#10131d;padding:8px 12px;border-radius:6px;">
        <span class="mp-mage-txt">🔮 แต้มเวท Mage (Lv1-4): [${h.mp.mage.join(' / ')}]</span>
        <span class="mp-priest-txt">☀️ แต้มเวท Priest (Lv1-4): [${h.mp.priest.join(' / ')}]</span>
      </div>
      <div class="modal-grid-2">
        ${combatSpells.map(sp => {
          const left = h.mp[sp.school][sp.tier - 1];
          return `
            <div class="list-row">
              <div>
                <div style="font-weight:700;color:${sp.school === 'mage' ? 'var(--mp-mage)' : 'var(--mp-priest)'};">
                  ${sp.name} <span style="font-size:0.75rem;color:var(--text-muted);">(Tier ${sp.tier} - เหลือ ${left})</span>
                </div>
                <div style="font-size:0.78rem;color:var(--text-muted);">${sp.desc}</div>
              </div>
              <button class="btn ${sp.school === 'mage' ? 'btn-arcane' : 'btn-gold'}" data-cast-id="${sp.id}" ${left > 0 ? '' : 'disabled'}>ร่าย</button>
            </div>
          `;
        }).join('')}
      </div>
    `;

    this.showModal(`🔮 เลือกเวทมนตร์ของ ${h.name}`, html, (body) => {
      body.querySelectorAll('[data-cast-id]').forEach(btn => {
        btn.onclick = () => {
          const sp = window.GAME_DATA.spells[btn.getAttribute('data-cast-id')];
          this.closeModal();
          const livingGroups = c.groups.filter(g => g.units.some(u => u.hp > 0));

          if (sp.target === 'enemy_one' || sp.target === 'enemy_group') {
            if (livingGroups.length <= 1) {
              const gIdx = c.groups.findIndex(g => g.units.some(u => u.hp > 0));
              this.engine.queueHeroAction({ type: 'spell', spellId: sp.id, groupIdx: Math.max(0, gIdx) });
            } else {
              this.pendingAction = { type: 'spell', spellId: sp.id, needGroup: true };
              this.syncUI(this.engine.state);
            }
          } else if (sp.target === 'ally_one' || sp.target === 'ally_dead') {
            this.pendingAction = { type: 'spell', spellId: sp.id, needAlly: true };
            this.syncUI(this.engine.state);
          } else {
            this.engine.queueHeroAction({ type: 'spell', spellId: sp.id });
          }
        };
      });
    });
  }

  openCombatItemModal(heroIdx) {
    const consumables = this.engine.state.inventory.filter(entry => {
      const tmpl = window.GAME_DATA.items[entry.id];
      return tmpl && tmpl.type === 'consumable' && tmpl.effect !== 'warp_town';
    });

    const html = consumables.length === 0
      ? `<p style="color:var(--text-muted);">ไม่มีไอเทมฟื้นฟูในกระเป๋าสัมภาระ</p>`
      : consumables.map(entry => {
          const tmpl = window.GAME_DATA.items[entry.id];
          return `
            <div class="list-row">
              <div class="item-row-main">
                ${this.getItemIconHtml(entry)}
                <div>
                  <div style="font-weight:700;color:var(--gold-bright);">${tmpl.name}</div>
                  <div style="font-size:0.78rem;color:var(--text-muted);">${this.formatItemDesc(tmpl)}</div>
                </div>
              </div>
              <button class="btn btn-gold" data-citem-uid="${entry.uid}">ใช้ไอเทม</button>
            </div>
          `;
        }).join('');

    this.showModal('🧪 เลือกไอเทมสำหรับใช้ในเทิร์นนี้', html, (body) => {
      body.querySelectorAll('[data-citem-uid]').forEach(btn => {
        btn.onclick = () => {
          const uid = btn.getAttribute('data-citem-uid');
          const entry = this.engine.state.inventory.find(i => i.uid === uid);
          const tmpl = window.GAME_DATA.items[entry.id];
          this.closeModal();
          if (tmpl.effect === 'light' || tmpl.effect === 'party_heal' || tmpl.effect === 'heal_party' || tmpl.effect === 'purify' || tmpl.effect === 'purify_party') {
            this.engine.queueHeroAction({ type: 'item', itemUid: uid, allyIdx: heroIdx });
          } else {
            this.pendingAction = { type: 'item', itemUid: uid, needAlly: true };
            this.syncUI(this.engine.state);
          }
        };
      });
    });
  }

  // ==========================================================================
  // HERO CHARACTER SHEET, EQUIPMENT & CLASS CHANGE MODAL
  // ==========================================================================
  openHeroModal(heroIdx) {
    const render = () => {
      const st = this.engine.state;
      const h = st.party[heroIdx];
      if (!h) { this.closeModal(); return; }
      const cls = window.GAME_DATA.classes[h.classId];
      const race = window.GAME_DATA.races[h.race];
      const align = window.GAME_DATA.alignments[h.align];
      const eff = this.engine.getEffStats(h);
      const nextExp = this.engine.expForNextLevel(h.level);

      const slots = [
        { key: 'weapon', icon: '🗡️', label: '🗡️ อาวุธ (Weapon)' },
        { key: 'armor',  icon: '🛡️', label: '🛡️ เกราะ (Armor)' },
        { key: 'shield', icon: '🔰', label: '🔰 โล่ (Shield)' },
        { key: 'relic',  icon: '💍', label: '💍 เครื่องราง (Relic)' }
      ];

      const compatibleBag = st.inventory.filter(entry => {
        const t = window.GAME_DATA.items[entry.id];
        if (!t || !t.slot) return false;
        if (!t.classes) return true;
        return t.classes.includes(h.classId) || (h.subClassId && t.classes.includes(h.subClassId));
      });
      const activeSets = this.engine.getHeroActiveSets ? this.engine.getHeroActiveSets(h) : [];
      const subCls = h.subClassId ? window.GAME_DATA.classes[h.subClassId] : null;

      let tabBody = '';
      if (this.heroModalTab === 'equip') {
        const setBannerHtml = activeSets.length > 0 ? `
          <div class="hero-set-bonus-box">
            <div style="font-weight:800;color:var(--gold-bright);font-size:0.88rem;margin-bottom:4px;">✨ โบนัสชุดเซ็ตอุปกรณ์ที่ทำงานอยู่</div>
            ${activeSets.map(s => `
              <div class="set-active-row">
                <strong>${s.name} (${s.count} ชิ้น):</strong>
                ${s.tiers.length > 0
                  ? s.tiers.map(t => `<span class="set-tier-chip">[${t.req} ชิ้น] ${t.label}</span>`).join(' ')
                  : '<span style="color:var(--text-muted);">สวมใส่อย่างน้อย 2 ชิ้นเพื่อปลุกพลังเซ็ต</span>'}
              </div>
            `).join('')}
          </div>
        ` : '';
        tabBody = `
          ${setBannerHtml}
          <div class="modal-grid-2">
            <div style="display:flex;flex-direction:column;gap:8px;">
              <h4 style="color:var(--gold-bright);font-size:0.9rem;">อุปกรณ์ที่สวมใส่</h4>
              ${slots.map(s => {
                const eq = h.equip[s.key];
                const eqTmpl = eq ? window.GAME_DATA.items[eq.id] : null;
                const eqName = eq ? this.engine.getItemDisplayName(eq) : '<span style="color:var(--text-muted);">— ว่าง —</span>';
                const slotIconHtml = eq
                  ? this.getItemIconHtml(eq, 'sm')
                  : `<span class="item-icon-frame sm empty-slot">${s.icon}</span>`;
                const chips = [];
                if (eqTmpl && eqTmpl.atk) {
                  chips.push(`<span class="equip-stat-chip atk">⚔️ โจมตี +${eqTmpl.atk}</span>`);
                }
                if (eqTmpl && eqTmpl.ac) {
                  const defLabel = eqTmpl.ac < 0 ? `ป้องกัน +${Math.abs(eqTmpl.ac)} (AC ${eqTmpl.ac})` : `AC +${eqTmpl.ac}`;
                  chips.push(`<span class="equip-stat-chip def">🛡️ ${defLabel}</span>`);
                }
                const chipsHtml = chips.length > 0 ? `<div class="equip-stat-chips">${chips.join('')}</div>` : '';
                const descHtml = eqTmpl ? `<div class="equip-item-desc">${this.formatItemDesc(eqTmpl)}</div>` : '';
                return `
                  <div class="equip-slot">
                    <div class="item-row-main" style="align-items:flex-start;flex:1;min-width:0;">
                      ${slotIconHtml}
                      <div class="equip-slot-body">
                        <div><strong>${s.label}:</strong> ${eqName}</div>
                        ${chipsHtml}
                        ${descHtml}
                      </div>
                    </div>
                    ${eq && st.mode !== 'combat' ? `<button class="btn" data-unequip="${s.key}">ถอด</button>` : ''}
                  </div>
                `;
              }).join('')}
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <h4 style="color:var(--gold-bright);font-size:0.9rem;">อุปกรณ์ในกระเป๋าที่สวมใส่ได้</h4>
              ${compatibleBag.length === 0
                ? `<div style="font-size:0.82rem;color:var(--text-muted);">ไม่มีอุปกรณ์ที่เข้ากับอาชีพ ${cls.name} ในกระเป๋า</div>`
                : compatibleBag.map(entry => {
                    const tmpl = window.GAME_DATA.items[entry.id];
                    const isUnid = entry.identified === false;
                    return `
                      <div class="list-row">
                        <div class="item-row-main">
                          ${this.getItemIconHtml(entry, 'sm')}
                          <div>
                            <div style="font-weight:700;">${this.engine.getItemDisplayName(entry)}</div>
                            <div style="font-size:0.75rem;color:var(--text-muted);">${!isUnid ? this.formatItemDesc(tmpl) : 'ยังไม่ได้ประเมินค่า — ต้องส่องประเมินก่อนสวมใส่'}</div>
                          </div>
                        </div>
                        ${st.mode !== 'combat'
                          ? (isUnid
                              ? `<button class="btn" disabled title="ต้องประเมินไอเทมที่ร้านค้าหรือให้ Bishop ส่องก่อน">ประเมินก่อน (?)</button>`
                              : `<button class="btn btn-gold" data-equip-uid="${entry.uid}">สวมใส่</button>`)
                          : ''}
                      </div>
                    `;
                  }).join('')}
            </div>
          </div>
        `;
      } else if (this.heroModalTab === 'spells') {
        const mageSpells = h.spells.map(id => window.GAME_DATA.spells[id]).filter(s => s && s.school === 'mage');
        const priestSpells = h.spells.map(id => window.GAME_DATA.spells[id]).filter(s => s && s.school === 'priest');
        tabBody = `
          <div class="modal-grid-2">
            <div>
              <h4 class="mp-mage-txt" style="margin-bottom:6px;">🔮 คาถาสายจอมเวท (Mage MP: ${h.mp.mage.join('/')})</h4>
              ${mageSpells.length === 0 ? '<p style="font-size:0.8rem;color:var(--text-muted);">ยังไม่รู้คาถาสาย Mage</p>' : mageSpells.map(s => `
                <div class="list-row" style="margin-bottom:5px;">
                  <div><strong>[Lv.${s.tier}] ${s.name}</strong><div style="font-size:0.76rem;color:var(--text-muted);">${s.desc}</div></div>
                </div>
              `).join('')}
            </div>
            <div>
              <h4 class="mp-priest-txt" style="margin-bottom:6px;">☀️ คาถาสายนักบวช (Priest MP: ${h.mp.priest.join('/')})</h4>
              ${priestSpells.length === 0 ? '<p style="font-size:0.8rem;color:var(--text-muted);">ยังไม่รู้คาถาสาย Priest</p>' : priestSpells.map(s => `
                <div class="list-row" style="margin-bottom:5px;">
                  <div><strong>[Lv.${s.tier}] ${s.name}</strong><div style="font-size:0.76rem;color:var(--text-muted);">${s.desc}</div></div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      } else if (this.heroModalTab === 'class') {
        tabBody = `
          <p style="font-size:0.83rem;color:var(--text-muted);">
            🎖️ <strong>ระบบสืบทอดเวทและเปลี่ยนอาชีพขั้นสูง:</strong> เมื่อค่าสถานะถึงเกณฑ์ สามารถเปลี่ยนเป็นอาชีพชั้นสูงได้ในเมือง โดยระดับจะเริ่มที่ Lv.1 แต่<strong>คงเวทมนตร์ที่เคยเรียนรู้ทั้งหมดไว้</strong> (พร้อมอัปเดตชุดภาพพอร์ตเทรตตามเพศอัตโนมัติ)!
          </p>
          <div class="modal-grid-2">
            ${Object.values(window.GAME_DATA.classes).map(c => {
              const reqEntries = Object.entries(c.req || {});
              const statReqStr = reqEntries.length ? reqEntries.map(([k, v]) => `${k.toUpperCase()} ${v}`).join(', ') : 'ไม่จำกัดค่าสถานะ';
              const minLv = c.minLevel || 1;
              const reqStr = minLv > 1 ? `Lv.${minLv}+, ${statReqStr}` : statReqStr;
              const meetsStat = reqEntries.every(([k, v]) => h.baseStats[k] >= v);
              const meetsLevel = h.level >= minLv;
              const meetsAlign = c.align.includes(h.align);
              const canChange = st.mode === 'town' && c.id !== h.classId && meetsStat && meetsLevel && meetsAlign;
              const curMeta = this.engine.parsePortraitMeta(h.portrait, h.gender || 'm');
              const clsPreview = this.engine.buildPortraitPath(c.id, h.gender || curMeta.gender, curMeta.variant);
              return `
                <div class="list-row">
                  <div style="display:flex;gap:10px;align-items:center;">
                    <img class="mini-hero-thumb" src="${clsPreview}" onerror="this.onerror=null;this.src='${c.portrait}'" alt="${c.name}">
                    <div>
                      <div style="font-weight:700;color:var(--gold-bright);">${c.name} ${c.id === h.classId ? '(อาชีพปัจจุบัน)' : ''}</div>
                      <div style="font-size:0.75rem;color:var(--text-muted);">เงื่อนไข: ${reqStr} | อุปนิสัย: ${c.align.join('/')}</div>
                      <div style="font-size:0.75rem;color:#b8c4db;">${c.desc}</div>
                    </div>
                  </div>
                  <button class="btn btn-gold" data-chg-cls="${c.id}" ${canChange ? '' : 'disabled'}>เปลี่ยน</button>
                </div>
              `;
            }).join('')}
          </div>
        `;
      } else if (this.heroModalTab === 'subskills') {
        const sp = h.skillPoints || 0;
        const allSubSkills = Object.values(window.GAME_DATA.subSkills || {});
        tabBody = `
          <div class="subskill-header-bar">
            <span>🌟 <strong>แต้มทักษะเสริมคงเหลือ (Skill Points):</strong> <strong style="color:var(--gold-bright);font-size:1.05rem;">${sp} SP</strong> (ได้รับ +1 SP ทุกครั้งที่อัปเลเวลที่โรงแรม)</span>
          </div>
          <div class="subskill-grid">
            ${allSubSkills.map(sk => {
              const curRank = this.engine.getHeroSubSkillRank(h, sk.id);
              const maxR = sk.maxRank || 3;
              const maxed = curRank >= maxR;
              const canUp = !maxed && sp > 0;
              return `
                <div class="subskill-card ${curRank > 0 ? 'learned' : ''}">
                  <div class="subskill-card-head">
                    <span class="subskill-title">${sk.icon || '✦'} ${sk.name}</span>
                    <span class="subskill-rank-pill">Lv.${curRank}/${maxR}</span>
                  </div>
                  <div class="subskill-desc">${sk.desc}</div>
                  <div class="subskill-foot">
                    <span class="subskill-eff">${sk.perRankDesc || ''}</span>
                    <button class="btn ${canUp ? 'btn-gold' : ''}" data-up-subskill="${sk.id}" ${canUp ? '' : 'disabled'}>
                      ${maxed ? '✅ เต็มแล้ว' : '⬆ อัปเกรด (1 SP)'}
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      } else if (this.heroModalTab === 'dual') {
        const candidates = this.engine.getDualClassCandidates ? this.engine.getDualClassCandidates(h) : [];
        const lockedByLv = h.level < 8;
        tabBody = `
          <div class="dual-class-intro">
            <p style="font-size:0.86rem;color:#dce6f7;line-height:1.5;">
              💠 <strong>ระบบอาชีพรอง (Dual Class — ปลดล็อกที่ Lv.8+ ในเมือง):</strong> เมื่อผู้กล้าบรรลุ <strong>Lv.8</strong> สามารถปลุกสายเลือดอาชีพรองได้ โดย<strong>ไม่รีเซ็ตเลเวล</strong>! ได้รับสิทธิ์สวมใส่อาวุธ/ชุดของอาชีพรอง ใช้<strong>สกิลประจำอาชีพรอง</strong>ในสนามรบ และรับคุณสมบัติติดตัวบางส่วน
            </p>
            <div style="margin-top:6px;font-size:0.84rem;color:var(--gold-bright);">
              อาชีพรองปัจจุบัน: <strong>${subCls ? subCls.name : '— ยังไม่ได้เลือก —'}</strong>
              ${lockedByLv ? ' <span style="color:#f5b7b1;">(ต้องฝึกถึง Lv.8 ก่อน)</span>' : (st.mode !== 'town' ? ' <span style="color:#f5b7b1;">(ต้องเปลี่ยนในเมืองเท่านั้น)</span>' : '')}
            </div>
          </div>
          <div class="modal-grid-2">
            ${candidates.map(c => {
              const clsObj = window.GAME_DATA.classes[c.classId];
              if (!clsObj) return '';
              const canPick = st.mode === 'town' && !lockedByLv && c.eligible && !c.isCurrentSub;
              return `
                <div class="list-row ${c.isCurrentSub ? 'dual-active-row' : ''}">
                  <div style="display:flex;gap:10px;align-items:center;">
                    <img class="mini-hero-thumb" src="${clsObj.portrait}" alt="${clsObj.name}">
                    <div>
                      <div style="font-weight:700;color:var(--gold-bright);">${clsObj.name} ${c.isCurrentSub ? '<span class="dual-cls-badge">กำลังใช้อยู่</span>' : ''}</div>
                      <div style="font-size:0.76rem;color:var(--text-muted);">สกิลรอง: ${clsObj.skill?.name || '-'} | อุปนิสัย: ${clsObj.align.join('/')}</div>
                      ${!c.eligible && c.reason ? `<div style="font-size:0.74rem;color:#f5b7b1;">⚠️ ${c.reason}</div>` : ''}
                    </div>
                  </div>
                  <button class="btn btn-arcane" data-set-dual="${c.classId}" ${canPick ? '' : 'disabled'}>
                    ${c.isCurrentSub ? '✅ ใช้อยู่' : 'ปลุกอาชีพรอง'}
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        `;
      } else if (this.heroModalTab === 'portrait') {
        const renderGenderRow = (gKey, gLabel) => `
          <div style="display:flex;flex-direction:column;gap:6px;">
            <h4 style="color:var(--gold-bright);font-size:0.88rem;">${gLabel} — ${cls.name}</h4>
            <div class="portrait-gallery-grid">
              ${[1, 2, 3, 4, 5].map(vIdx => {
                const pPath = this.engine.buildPortraitPath(h.classId, gKey, vIdx);
                const isSel = this.getHeroPortrait(h) === pPath;
                return `
                  <div class="portrait-pick-card ${isSel ? 'selected' : ''}" data-pick-hport="${gKey}:${vIdx}">
                    <img src="${pPath}" onerror="this.onerror=null;this.src='${cls.portrait}'" alt="${cls.name} ${gKey} ${vIdx}">
                    <div class="portrait-pick-label">${gKey === 'm' ? '♂ ชาย' : '♀ หญิง'} #${vIdx} ${isSel ? '✅' : ''}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
        tabBody = `
          <p style="font-size:0.84rem;color:var(--text-muted);">
            🖼️ เลือกใบหน้าและรูปลักษณ์ประจำอาชีพ <strong>${cls.name}</strong> ครบทั้ง 5 แบบ ชาย/หญิง (คลิกเลือกเพื่อเปลี่ยนและบันทึกเซฟทันที)
          </p>
          <div class="modal-grid-2">
            ${renderGenderRow('m', '♂ พอร์ตเทรตผู้กล้าชาย (5 แบบ)')}
            ${renderGenderRow('f', '♀ พอร์ตเทรตผู้กล้าหญิง (5 แบบ)')}
          </div>
        `;
      }

      const fullHtml = `
        <div style="display:flex;gap:14px;align-items:center;background:#111522;padding:10px 14px;border-radius:8px;border:1px solid var(--gold-dim);">
          <div class="hero-sheet-portrait-wrap" id="hero-portrait-shortcut" title="คลิกเพื่อเปลี่ยนภาพพอร์ตเทรต">
            <img src="${this.getHeroPortrait(h)}" onerror="this.onerror=null;this.src='${cls.portrait}'" alt="${cls.name}">
            <span class="hero-portrait-edit-pill">🖼️ เปลี่ยน</span>
          </div>
          <div style="flex:1;">
            <div style="font-size:1.1rem;font-weight:800;color:var(--gold-bright);">${h.name} — ${cls.name}${subCls ? ` <span class="dual-cls-badge">อาชีพรอง: ${subCls.name.split(' ')[0]}</span>` : ''} (Lv.${h.level}) ${(h.skillPoints || 0) > 0 ? `<span class="sp-ready-pill">SP: ${h.skillPoints}</span>` : ''}</div>
            <div style="font-size:0.82rem;color:var(--text-muted);">เพศ: ${h.gender === 'f' ? '♀ หญิง' : '♂ ชาย'} | เผ่า: ${race.name} | อุปนิสัย: ${align.name} | สถานะ: <strong>${h.status}</strong></div>
            <div style="font-size:0.82rem;margin-top:3px;">
              HP: <strong>${h.hp}/${h.maxHp}</strong> | AC: <strong>${eff.ac}</strong> | ATK: <strong>${eff.atk}</strong> (${eff.swings} ฮิต) | CRIT: <strong>${eff.crit}%</strong> | EXP: <strong>${h.exp} / ${nextExp}</strong>${cls.canIdentify ? ` | 🔮 สิทธิ์ส่องไอเทม: <strong>${h.identifyCharges ?? 0}/${this.engine.getBishopMaxIdentifies(h)}</strong>` : ''}
            </div>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn" id="hero-prev">◀</button>
            <button class="btn" id="hero-next">▶</button>
          </div>
        </div>

        <div class="stat-grid" style="grid-template-columns:repeat(6,1fr);">
          <div class="stat-box"><span class="stat-label">STR</span><span class="stat-val">${eff.str}</span></div>
          <div class="stat-box"><span class="stat-label">INT</span><span class="stat-val">${eff.int}</span></div>
          <div class="stat-box"><span class="stat-label">PIE</span><span class="stat-val">${eff.pie}</span></div>
          <div class="stat-box"><span class="stat-label">VIT</span><span class="stat-val">${eff.vit}</span></div>
          <div class="stat-box"><span class="stat-label">AGI</span><span class="stat-val">${eff.agi}</span></div>
          <div class="stat-box"><span class="stat-label">LUK</span><span class="stat-val">${eff.luk}</span></div>
        </div>

        <div class="tab-bar">
          <button class="tab-btn ${this.heroModalTab === 'equip' ? 'active' : ''}" data-htab="equip">⚔️ อุปกรณ์ & ชุดเซ็ต</button>
          <button class="tab-btn ${this.heroModalTab === 'spells' ? 'active' : ''}" data-htab="spells">📖 ตำราเวท (${h.spells.length})</button>
          <button class="tab-btn ${this.heroModalTab === 'subskills' ? 'active' : ''}" data-htab="subskills">🌟 ทักษะเสริม${(h.skillPoints || 0) > 0 ? ` (${h.skillPoints} SP)` : ''}</button>
          <button class="tab-btn ${this.heroModalTab === 'dual' ? 'active' : ''}" data-htab="dual">💠 อาชีพรอง${subCls ? ` (${subCls.short})` : (h.level >= 8 ? ' ✨' : '')}</button>
          <button class="tab-btn ${this.heroModalTab === 'class' ? 'active' : ''}" data-htab="class">🎖️ เปลี่ยนอาชีพ</button>
          <button class="tab-btn ${this.heroModalTab === 'portrait' ? 'active' : ''}" data-htab="portrait">🖼️ พอร์ตเทรต (5 แบบ)</button>
        </div>
        ${tabBody}
      `;

      this.showModal(`🛡️ ข้อมูลผู้กล้า (ช่องที่ ${heroIdx + 1})`, fullHtml, (body) => {
        document.getElementById('hero-prev').onclick = () => {
          heroIdx = (heroIdx - 1 + st.party.length) % st.party.length;
          render();
        };
        document.getElementById('hero-next').onclick = () => {
          heroIdx = (heroIdx + 1) % st.party.length;
          render();
        };
        document.getElementById('hero-portrait-shortcut').onclick = () => {
          window.AudioSys.sfx('click');
          this.heroModalTab = 'portrait';
          render();
        };
        body.querySelectorAll('[data-pick-hport]').forEach(b => {
          b.onclick = () => {
            const [gKey, vStr] = b.getAttribute('data-pick-hport').split(':');
            this.engine.setHeroPortrait(heroIdx, gKey, parseInt(vStr, 10));
          };
        });
        body.querySelectorAll('[data-htab]').forEach(b => {
          b.onclick = () => { this.heroModalTab = b.getAttribute('data-htab'); render(); };
        });
        body.querySelectorAll('[data-equip-uid]').forEach(b => {
          b.onclick = () => { this.engine.equipItem(heroIdx, b.getAttribute('data-equip-uid')); };
        });
        body.querySelectorAll('[data-unequip]').forEach(b => {
          b.onclick = () => { this.engine.unequipSlot(heroIdx, b.getAttribute('data-unequip')); };
        });
        body.querySelectorAll('[data-up-subskill]').forEach(b => {
          b.onclick = () => {
            const skId = b.getAttribute('data-up-subskill');
            this.engine.upgradeHeroSubSkill(heroIdx, skId, false);
          };
        });
        body.querySelectorAll('[data-set-dual]').forEach(b => {
          b.onclick = () => {
            const subId = b.getAttribute('data-set-dual');
            const subName = window.GAME_DATA.classes[subId]?.name || subId;
            if (confirm(`ยืนยันการปลุกอาชีพรอง [${subName}] ให้กับ ${h.name} หรือไม่?`)) {
              this.engine.setHeroDualClass(heroIdx, subId, false);
            }
          };
        });
        body.querySelectorAll('[data-chg-cls]').forEach(b => {
          b.onclick = () => {
            const targetCls = b.getAttribute('data-chg-cls');
            if (confirm(`ยืนยันการเปลี่ยนอาชีพของ ${h.name} เป็น [${window.GAME_DATA.classes[targetCls].name}] หรือไม่?`)) {
              this.engine.changeHeroClass(heroIdx, targetCls);
            }
          };
        });
      }, render);
    };
    render();
  }

  // ==========================================================================
  // INVENTORY & FIELD SPELLS MODALS
  // ==========================================================================
  openInventoryModal() {
    const render = () => {
      const st = this.engine.state;
      if (this.selectedBagHero >= st.party.length) this.selectedBagHero = 0;
      const targetHero = st.party[this.selectedBagHero];
      const bagCnt = this.engine.getBagCount();
      const maxBag = this.engine.getMaxBagSlots();
      const specialCnt = st.inventory.length - bagCnt;

      const heroStripHtml = st.party.map((h, i) => {
        const hCls = window.GAME_DATA.classes[h.classId];
        const sel = i === this.selectedBagHero;
        return `
          <button type="button" class="hero-strip-card ${sel ? 'selected' : ''} ${h.status !== 'OK' ? 'status-card-' + h.status : ''}" data-bag-hero="${i}">
            <img src="${this.getHeroPortrait(h)}" onerror="this.onerror=null;this.src='${hCls.portrait}'" alt="${this.escapeHtml(h.name)}">
            <div class="hsc-meta">
              <div class="hsc-name">${i + 1}. ${this.escapeHtml(h.name.split(' ')[0])}</div>
              <div class="hsc-hp">HP ${h.hp}/${h.maxHp}</div>
            </div>
          </button>
        `;
      }).join('');

      const catLabels = {
        consumable: 'ยา/เสบียง',
        weapon: 'อาวุธ',
        shield: 'โล่',
        armor: 'ชุดเกราะ',
        relic: 'เครื่องราง',
        unid: 'ยังไม่ประเมิน',
        part: 'ชิ้นส่วนอสูร',
        quest: 'ภารกิจ',
        key: 'กุญแจ',
        other: 'อื่นๆ',
      };
      const sortMode = this.lastBagSortMode || '';
      const canSort = st.inventory.length > 1;

      const html = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <span style="font-size:0.84rem;color:var(--gold-bright);">เลือกผู้กล้าสำหรับสวมใส่อุปกรณ์ (กดใช้ยาจะเด้งการ์ดเลือกเป้าหมายได้ทันที):</span>
          <span style="font-size:0.84rem;color:var(--text-muted);">ความจุกระเป๋า: <strong style="color:var(--gold-bright);">${bagCnt} / ${maxBag}</strong>${specialCnt > 0 ? ` <span style="color:#7bed9f;">(+ไอเทมสำคัญ/ภารกิจ ${specialCnt} ชิ้น ไม่นับช่อง)</span>` : ''}</span>
        </div>
        <div class="hero-strip-bar">${heroStripHtml}</div>
        <div class="bag-toolbar">
          <span class="bag-toolbar-label">จัดเรียงไอเทม:</span>
          <div class="bag-sort-group">
            <button type="button" class="btn bag-sort-btn ${sortMode === 'type' ? 'is-active' : ''}" data-bag-sort="type" ${canSort ? '' : 'disabled'}>🗂️ ตามประเภท</button>
            <button type="button" class="btn bag-sort-btn ${sortMode === 'value' ? 'is-active' : ''}" data-bag-sort="value" ${canSort ? '' : 'disabled'}>💰 ตามมูลค่า</button>
            <button type="button" class="btn bag-sort-btn ${sortMode === 'name' ? 'is-active' : ''}" data-bag-sort="name" ${canSort ? '' : 'disabled'}>🔤 ตามชื่อ</button>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${st.inventory.length === 0
            ? `<p style="color:var(--text-muted);padding:12px 0;">กระเป๋าสัมภาระว่างเปล่า</p>`
            : st.inventory.map((entry) => {
                const tmpl = window.GAME_DATA.items[entry.id];
                if (!tmpl) return '';
                const isKey = tmpl.type === 'key';
                const isQuest = tmpl.type === 'quest';
                const isPart = !!tmpl.isMonsterPart;
                const isForged = !!tmpl.isForged;
                const isUnid = entry.identified === false;
                const catKey = this.engine.getInventoryItemCategory(entry);
                const catLabel = catLabels[catKey] || 'อื่นๆ';
                const canUse = tmpl.type === 'consumable';
                const canEq = !!tmpl.slot && st.mode !== 'combat';
                const isGroupEffect = ['party_heal', 'heal_party', 'light', 'warp_town', 'purify', 'purify_party'].includes(tmpl.effect);
                const useLabel = isGroupEffect ? 'ใช้งานทันที' : '🧪 ใช้ยา';
                const nameColor = isKey ? '#f1c40f' : (isForged ? '#ffd166' : (isPart ? '#d7b4ff' : (isQuest ? '#7bed9f' : 'var(--text-main)')));
                const prefixIcon = isKey ? '🗝️ ' : (isPart ? '🔥 ' : (isQuest ? '📜 ' : ''));
                const forgedBadge = isForged ? ' <span style="font-size:0.72rem;color:#ffd166;">[ศาสตราโรงหลอม]</span>' : '';
                return `
                  <div class="list-row bag-item-row item-cat-${catKey}">
                    <div class="item-row-main">
                      ${this.getItemIconHtml(entry)}
                      <div>
                        <div class="bag-item-title" style="font-weight:700;color:${nameColor};">
                          <span class="bag-cat-pill item-cat-${catKey}">${catLabel}</span>
                          <span>${prefixIcon}${this.engine.getItemDisplayName(entry)}${forgedBadge}</span>
                        </div>
                        <div style="font-size:0.78rem;color:var(--text-muted);">
                          ${!isUnid ? this.formatItemDesc(tmpl) : 'ไอเทมปริศนา — นำไปให้ Bishop หรือคลังศาสตราวาลดอร์ประเมินค่าก่อนสวมใส่'}
                        </div>
                      </div>
                    </div>
                    <div style="display:flex;gap:6px;">
                      ${canUse ? `<button class="btn btn-gold" data-bag-use="${entry.uid}">${useLabel}</button>` : ''}
                      ${canEq ? (isUnid ? `<button class="btn" disabled title="ต้องประเมินไอเทมก่อนสวมใส่">ประเมินก่อน (?)</button>` : `<button class="btn" data-bag-eq="${entry.uid}">สวมใส่ (${targetHero.name.split(' ')[0]})</button>`) : ''}
                      ${(!isKey && !isQuest) ? `<button class="btn btn-danger" data-bag-drop="${entry.uid}">ทิ้ง</button>` : ''}
                    </div>
                  </div>
                `;
              }).join('')}
        </div>
      `;

      this.showModal('🎒 กระเป๋าสัมภาระปาร์ตี้ (Party Inventory)', html, (body) => {
        body.querySelectorAll('[data-bag-sort]').forEach(b => {
          b.onclick = () => {
            const mode = b.getAttribute('data-bag-sort') || 'type';
            this.lastBagSortMode = mode;
            if (this.engine.sortInventory(mode)) {
              window.AudioSys.sfx('click');
            }
          };
        });
        body.querySelectorAll('[data-bag-hero]').forEach(b => {
          b.onclick = () => {
            this.selectedBagHero = parseInt(b.getAttribute('data-bag-hero'), 10) || 0;
            render();
          };
        });
        body.querySelectorAll('[data-bag-use]').forEach(b => {
          b.onclick = () => {
            const uid = b.getAttribute('data-bag-use');
            const entry = st.inventory.find(x => x.uid === uid);
            const tmpl = entry ? window.GAME_DATA.items[entry.id] : null;
            if (!tmpl) return;
            const fxKindForItem = (eff) => {
              if (eff === 'mp' || eff === 'mp_all') return 'mp';
              if (eff === 'cure_poison' || eff === 'cure_para' || eff === 'purify' || eff === 'purify_party') return 'cure';
              if (eff === 'light' || eff === 'warp_town') return 'light';
              return 'heal';
            };
            const isGroupEffect = ['party_heal', 'heal_party', 'light', 'warp_town', 'purify', 'purify_party'].includes(tmpl.effect);
            if (isGroupEffect) {
              const ok = this.engine.useConsumableItem(uid, this.selectedBagHero);
              if (ok) {
                const allLiving = st.party.map((h, i) => (this.engine.isAlive(h) ? i : -1)).filter(i => i >= 0);
                this.triggerFieldActionFx(fxKindForItem(tmpl.effect), allLiving, `✨ ใช้ ${tmpl.name} สำเร็จ!`);
                if (tmpl.effect === 'warp_town') this.closeModal();
              }
            } else {
              const allowFn = (h) => this.engine.isAlive(h);
              const recFn = (h) => {
                if (!this.engine.isAlive(h)) return false;
                if (tmpl.effect === 'heal') return h.hp < h.maxHp;
                if (tmpl.effect === 'cure_poison') return h.status === 'POISON';
                if (tmpl.effect === 'cure_para') return ['PARA', 'SLEEP', 'SILENCE'].includes(h.status);
                if (tmpl.effect === 'mp' || tmpl.effect === 'mp_all') {
                  const mCur = (h.mp?.mage || []).reduce((a, b) => a + b, 0);
                  const mMax = (h.maxMp?.mage || []).reduce((a, b) => a + b, 0);
                  const pCur = (h.mp?.priest || []).reduce((a, b) => a + b, 0);
                  const pMax = (h.maxMp?.priest || []).reduce((a, b) => a + b, 0);
                  return (mCur < mMax) || (pCur < pMax) || (tmpl.effect === 'mp_all' && h.hp < h.maxHp);
                }
                return false;
              };
              this.openAllyTargetPickerModal(
                `🧪 ใช้ ${tmpl.name}`,
                `เลือกตัวละครที่ต้องการใช้ ${tmpl.name} — ${this.formatItemDesc(tmpl)}`,
                (pickedIdx) => {
                  this.selectedBagHero = pickedIdx;
                  const ok = this.engine.useConsumableItem(uid, pickedIdx);
                  if (ok) {
                    const targetName = st.party[pickedIdx]?.name?.split(' ')[0] || 'ผู้กล้า';
                    this.triggerFieldActionFx(fxKindForItem(tmpl.effect), [pickedIdx], `✨ ใช้ ${tmpl.name} ให้ ${targetName} สำเร็จ!`);
                  }
                },
                allowFn,
                recFn
              );
            }
          };
        });
        body.querySelectorAll('[data-bag-eq]').forEach(b => {
          b.onclick = () => this.engine.equipItem(this.selectedBagHero, b.getAttribute('data-bag-eq'));
        });
        body.querySelectorAll('[data-bag-drop]').forEach(b => {
          b.onclick = () => {
            const uid = b.getAttribute('data-bag-drop');
            this.engine.dropInventoryItem(uid);
          };
        });
      }, render);
    };
    render();
  }

  openBagFullRewardModal(payload = {}) {
    const catLabels = {
      consumable: 'ยา/เสบียง',
      weapon: 'อาวุธ',
      shield: 'โล่',
      armor: 'ชุดเกราะ',
      relic: 'เครื่องราง',
      unid: 'ยังไม่ประเมิน',
      part: 'ชิ้นส่วนอสูร',
      quest: 'ภารกิจ',
      key: 'กุญแจ',
      other: 'อื่นๆ',
    };
    const rewardItems = Array.isArray(payload.rewardItems) ? payload.rewardItems : [];
    const neededSlots = Math.max(1, payload.neededSlots || this.engine.countNormalRewardSlots(rewardItems) || 1);
    const sourceLabel = payload.sourceLabel || 'รางวัลไอเทม';
    const isOverflow = !!payload.isOverflow;
    let claimed = false;

    const claimAndClose = () => {
      if (claimed) return;
      claimed = true;
      this.closeModal();
      if (typeof payload.onReady === 'function') {
        const res = payload.onReady();
        if (res && res.ok && res.quest) {
          this.lastQuestCompletionReply = {
            questTitle: res.quest.title,
            client: res.quest.client,
            text: res.reply
          };
        }
      }
    };

    const render = () => {
      if (claimed) return;
      const st = this.engine.state;
      if (!st) return;
      const isTown = st.mode === 'town';
      const bagCnt = this.engine.getBagCount();
      const maxBag = this.engine.getMaxBagSlots();
      const freeSlots = Math.max(0, maxBag - bagCnt);
      const shortage = Math.max(0, neededSlots - freeSlots);
      if (shortage === 0) {
        claimAndClose();
        return;
      }
      const ready = false;
      const sortMode = this.lastBagSortMode || '';

      const removableItems = (st.inventory || []).filter(entry => {
        const tmpl = window.GAME_DATA.items[entry.id];
        return tmpl && tmpl.type !== 'key' && tmpl.type !== 'quest';
      });
      const canSort = removableItems.length > 1;

      const rewardChipsHtml = rewardItems.length > 0
        ? `<div class="bagfull-reward-chips">${rewardItems.map(it => {
            const itemId = it.itemId || it.id;
            const tmpl = window.GAME_DATA.items[itemId];
            const identified = it.identified !== false;
            const label = tmpl ? (identified ? tmpl.name : `${tmpl.unidName || 'ไอเทมปริศนา'} (?)`) : itemId;
            return `<span class="bagfull-reward-chip">${this.getItemIconHtml({ id: itemId, identified }, 'mini-icon')}<span>${this.escapeHtml(label)}</span></span>`;
          }).join('')}</div>`
        : '';

      const modalTitle = isTown
        ? '💰 กระเป๋าเต็ม — เลือกขายไอเทมเพื่อรับรางวัล'
        : '🗑️ กระเป๋าเต็ม — เลือกทิ้งไอเทมเพื่อรับรางวัล';

      const statusMsg = isTown
        ? `⚠️ ต้องการช่องว่างเพิ่มอีก <strong>${shortage}</strong> ช่อง — เลือก <strong>ขายสินค้าในกระเป๋า</strong> ด้านล่าง (เมื่อครบแล้วจะรับไอเทมใหม่เข้ากระเป๋าทันที)`
        : `⚠️ ต้องการช่องว่างเพิ่มอีก <strong>${shortage}</strong> ช่อง — เลือก <strong>ทิ้ง (Drop) ไอเทมในกระเป๋า</strong> ด้านล่าง (เมื่อครบแล้วจะรับไอเทมใหม่เข้ากระเป๋าทันที)`;

      const listHtml = removableItems.length === 0
        ? `<p style="color:var(--text-muted);padding:12px 0;">ไม่มีไอเทมที่สามารถ${isTown ? 'ขาย' : 'ทิ้ง'}ได้ในกระเป๋า</p>`
        : removableItems.map(entry => {
            const tmpl = window.GAME_DATA.items[entry.id];
            if (!tmpl) return '';
            const isPart = !!tmpl.isMonsterPart;
            const isForged = !!tmpl.isForged;
            const isUnid = entry.identified === false;
            const catKey = this.engine.getInventoryItemCategory(entry);
            const catLabel = catLabels[catKey] || 'อื่นๆ';
            const sellVal = this.engine.getItemSellPrice(entry);
            const nameColor = isForged ? '#ffd166' : (isPart ? '#d7b4ff' : 'var(--text-main)');
            const prefixIcon = isPart ? '🔥 ' : '';
            const forgedBadge = isForged ? ' <span style="font-size:0.72rem;color:#ffd166;">[ศาสตราโรงหลอม]</span>' : '';
            const actionBtn = isTown
              ? `<button type="button" class="btn btn-gold" data-bf-sell="${entry.uid}">💰 ขาย (+${sellVal} G)</button>`
              : `<button type="button" class="btn btn-danger" data-bf-drop="${entry.uid}">🗑️ ทิ้ง</button>`;
            return `
              <div class="list-row bag-item-row item-cat-${catKey}">
                <div class="item-row-main">
                  ${this.getItemIconHtml(entry)}
                  <div>
                    <div class="bag-item-title" style="font-weight:700;color:${nameColor};">
                      <span class="bag-cat-pill item-cat-${catKey}">${catLabel}</span>
                      <span>${prefixIcon}${this.engine.getItemDisplayName(entry)}${forgedBadge}</span>
                    </div>
                    <div style="font-size:0.78rem;color:var(--text-muted);">
                      ${!isUnid ? this.formatItemDesc(tmpl) : 'ไอเทมปริศนา — ยังไม่ได้ประเมินค่า'}
                    </div>
                  </div>
                </div>
                <div style="display:flex;gap:6px;flex-shrink:0;">${actionBtn}</div>
              </div>
            `;
          }).join('');

      const html = `
        <div class="bagfull-banner ${ready ? 'is-ready' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="font-weight:700;color:var(--gold-bright);">🎁 รางวัลที่รอรับ: ${this.escapeHtml(sourceLabel)}</div>
            <div style="font-size:0.83rem;color:var(--text-muted);">
              กระเป๋า: <strong style="color:${ready ? '#7bed9f' : '#ff7675'};">${bagCnt} / ${maxBag}</strong>
              ${isTown ? ` • ทองคำ: <strong style="color:var(--gold-bright);">${(st.gold || 0).toLocaleString()} G</strong>` : ''}
            </div>
          </div>
          ${rewardChipsHtml}
          <div style="font-size:0.84rem;color:${ready ? '#a3f7bf' : '#ffd8a8'};">${statusMsg}</div>
        </div>

        <div class="bagfull-action-bar">
          <div class="bag-sort-group">
            <button type="button" class="btn bag-sort-btn ${sortMode === 'type' ? 'is-active' : ''}" data-bf-sort="type" ${canSort ? '' : 'disabled'}>🗂️ ตามประเภท</button>
            <button type="button" class="btn bag-sort-btn ${sortMode === 'value' ? 'is-active' : ''}" data-bf-sort="value" ${canSort ? '' : 'disabled'}>💰 ตามมูลค่า</button>
            <button type="button" class="btn bag-sort-btn ${sortMode === 'name' ? 'is-active' : ''}" data-bf-sort="name" ${canSort ? '' : 'disabled'}>🔤 ตามชื่อ</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn ${ready ? 'btn-gold' : ''}" id="btn-bf-claim" ${ready ? '' : 'disabled'}>
              ${ready ? '🎁 รับรางวัลทันที' : `🔒 เคลียร์อีก ${shortage} ช่อง`}
            </button>
            <button type="button" class="btn" id="btn-bf-cancel">${isOverflow ? '⏭️ ข้ามรางวัลนี้' : '↩️ ปิดหน้าต่าง'}</button>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:6px;">${listHtml}</div>
      `;

      this.showModal(modalTitle, html, (body) => {
        body.querySelectorAll('[data-bf-sort]').forEach(b => {
          b.onclick = () => {
            const mode = b.getAttribute('data-bf-sort') || 'type';
            this.lastBagSortMode = mode;
            if (this.engine.sortInventory(mode)) {
              window.AudioSys.sfx('click');
            }
          };
        });
        body.querySelectorAll('[data-bf-sell]').forEach(b => {
          b.onclick = () => {
            this.engine.sellInventoryItem(b.getAttribute('data-bf-sell'));
          };
        });
        body.querySelectorAll('[data-bf-drop]').forEach(b => {
          b.onclick = () => {
            this.engine.dropInventoryItem(b.getAttribute('data-bf-drop'));
          };
        });
        const claimBtn = body.querySelector('#btn-bf-claim');
        if (claimBtn) {
          claimBtn.onclick = claimAndClose;
        }
        const cancelBtn = body.querySelector('#btn-bf-cancel');
        if (cancelBtn) {
          cancelBtn.onclick = () => this.closeModal();
        }
      }, render);
    };
    render();
  }

  openFieldSpellModal() {
    const render = () => {
      const st = this.engine.state;
      const casters = st.party.map((h, i) => ({ h, i })).filter(x => x.h.spells.length > 0);
      if (casters.length === 0) {
        this.showModal('✨ ร่ายเวทมนตร์สนาม', '<p>ไม่มีผู้ร่ายเวทในปาร์ตี้</p>');
        return;
      }
      if (!casters.some(c => c.i === this.selectedCasterIdx)) {
        this.selectedCasterIdx = casters[0].i;
      }
      const caster = st.party[this.selectedCasterIdx];
      const fieldSpells = caster.spells
        .map(id => window.GAME_DATA.spells[id])
        .filter(sp => sp && sp.field);

      const casterStripHtml = casters.map(c => {
        const cCls = window.GAME_DATA.classes[c.h.classId];
        const isSel = c.i === this.selectedCasterIdx;
        const mSum = c.h.mp.mage.reduce((a, b) => a + b, 0);
        const pSum = c.h.mp.priest.reduce((a, b) => a + b, 0);
        return `
          <button type="button" class="hero-strip-card ${isSel ? 'selected' : ''}" data-fcaster="${c.i}">
            <img src="${this.getHeroPortrait(c.h)}" onerror="this.onerror=null;this.src='${cCls.portrait}'" alt="${this.escapeHtml(c.h.name)}">
            <div class="hsc-meta">
              <div class="hsc-name">${this.escapeHtml(c.h.name.split(' ')[0])}</div>
              <div class="hsc-hp">M:${mSum} | P:${pSum}</div>
            </div>
          </button>
        `;
      }).join('');

      const html = `
        <div style="font-size:0.84rem;color:var(--gold-bright);">เลือกผู้ร่ายเวท (เวทเดี่ยวจะเด้งหน้าต่างพอร์ตเทรตให้เลือกเป้าหมายทันที):</div>
        <div class="hero-strip-bar">${casterStripHtml}</div>
        <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:0.82rem;background:#10131d;padding:7px 12px;border-radius:6px;">
          <span class="mp-mage-txt">🔮 Mage MP (Lv1–4): [${caster.mp.mage.join(' / ')}]</span>
          <span class="mp-priest-txt">☀️ Priest MP (Lv1–4): [${caster.mp.priest.join(' / ')}]</span>
        </div>
        <div class="modal-grid-2">
          ${fieldSpells.length === 0
            ? '<p style="color:var(--text-muted);">ผู้ร่ายคนนี้ไม่มีเวทสำหรับใช้นอกการต่อสู้</p>'
            : fieldSpells.map(sp => {
                const left = caster.mp[sp.school][sp.tier - 1];
                const canCast = this.engine.canAct(caster) && left > 0 && !(sp.id === 'REGRESSUS' && st.mode === 'town');
                return `
                  <div class="list-row">
                    <div>
                      <div style="font-weight:700;color:${sp.school === 'mage' ? 'var(--mp-mage)' : 'var(--mp-priest)'};">
                        ${sp.name} (Tier ${sp.tier} - เหลือ ${left})
                      </div>
                      <div style="font-size:0.78rem;color:var(--text-muted);">${sp.desc}</div>
                    </div>
                    <button class="btn btn-gold" data-fspell="${sp.id}" ${canCast ? '' : 'disabled'}>ร่าย</button>
                  </div>
                `;
              }).join('')}
        </div>
      `;

      this.showModal('✨ ร่ายเวทมนตร์สนาม (Field Magic)', html, (body) => {
        body.querySelectorAll('[data-fcaster]').forEach(b => {
          b.onclick = () => {
            this.selectedCasterIdx = parseInt(b.getAttribute('data-fcaster'), 10) || 0;
            render();
          };
        });
        body.querySelectorAll('[data-fspell]').forEach(b => {
          b.onclick = () => {
            const spId = b.getAttribute('data-fspell');
            const sp = window.GAME_DATA.spells[spId];
            const fxKindForSpell = (id) => {
              if (id === 'PURIFICA') return 'cure';
              if (id === 'LUMEN' || id === 'CARTOGRA' || id === 'REGRESSUS') return 'light';
              return 'heal';
            };
            if (sp && (sp.target === 'ally_one' || sp.target === 'ally_dead')) {
              const allowFn = sp.target === 'ally_dead'
                ? (h) => h.status === 'DEAD' || h.status === 'ASHES'
                : (h) => this.engine.isAlive(h);
              const recFn = (h) => {
                if (sp.target === 'ally_dead') return h.status === 'DEAD' || h.status === 'ASHES';
                if (!this.engine.isAlive(h)) return false;
                if (spId === 'PURIFICA') return ['SLEEP', 'PARA', 'SILENCE', 'POISON'].includes(h.status);
                if (spId === 'CURATIO') return h.hp < h.maxHp || h.status === 'POISON';
                return h.hp < h.maxHp;
              };
              this.openAllyTargetPickerModal(
                `✨ ร่าย ${sp.name}`,
                `เลือกผู้กล้าเป้าหมายสำหรับเวท ${sp.name} (${sp.desc})`,
                (pickedIdx) => {
                  this.selectedFieldAlly = pickedIdx;
                  const ok = this.engine.castFieldSpell(this.selectedCasterIdx, spId, pickedIdx);
                  if (ok) {
                    const targetName = st.party[pickedIdx]?.name?.split(' ')[0] || 'ผู้กล้า';
                    this.triggerFieldActionFx(fxKindForSpell(spId), [pickedIdx], `✨ ร่าย [${sp.name}] ให้ ${targetName} สำเร็จ!`);
                  }
                },
                allowFn,
                recFn
              );
            } else {
              const ok = this.engine.castFieldSpell(this.selectedCasterIdx, spId, this.selectedFieldAlly);
              if (ok) {
                const allLiving = st.party.map((h, i) => (this.engine.isAlive(h) ? i : -1)).filter(i => i >= 0);
                this.triggerFieldActionFx(fxKindForSpell(spId), allLiving, `✨ ร่าย [${sp?.name || spId}] สำเร็จ!`);
                if (spId === 'REGRESSUS') this.closeModal();
              }
            }
          };
        });
      }, render);
    };
    render();
  }

  // ==========================================================================
  // WAR COUNCIL (COMMANDER GARETH & STORY CHAPTERS 1-5)
  // ==========================================================================
  openCouncilModal() {
    const render = () => {
      const st = this.engine.state;
      const chapters = window.GAME_DATA.storyChapters || {};

      const chapterIds = (st.victoryAchieved || st.maxFloorReached >= 6) ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5];
      const rowsHtml = chapterIds.map(fId => {
        const ch = chapters[fId];
        if (!ch) return '';
        const unlocked = fId <= st.maxFloorReached || (fId === 6 && !!st.victoryAchieved);
        const claimed = !!st.claimedMilestones[fId];
        const bossDefeated = !!st.completedEvents[`b${fId}_boss`];

        if (!unlocked) {
          return `
            <div class="chapter-card locked">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="color:var(--text-muted);">🔒 ${ch.chapter}</strong>
                <span style="font-size:0.75rem;color:var(--text-muted);">ปลดล็อกเมื่อก้าวถึงชั้น B${fId}F</span>
              </div>
            </div>
          `;
        }

        return `
          <div class="chapter-card unlocked">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div style="font-weight:800;color:var(--gold-bright);font-size:0.95rem;">
                📜 ${ch.chapter} ${bossDefeated ? '<span style="color:#58d68d;font-size:0.78rem;">✅ ปราบบอสประจำชั้นแล้ว</span>' : ''}
              </div>
              ${claimed
                ? `<span style="font-size:0.78rem;color:#58d68d;font-weight:700;display:inline-flex;align-items:center;gap:5px;">${ch.supplyItem ? this.getItemIconHtml(ch.supplyItem, 'xs') : ''}✅ รับเสบียงแล้ว</span>`
                : `<button class="btn btn-gold" style="display:inline-flex;align-items:center;gap:6px;" data-claim-ch="${fId}">${ch.supplyItem ? this.getItemIconHtml(ch.supplyItem, 'xs') : '🎁'} รับ ${ch.supplyLabel}</button>`}
            </div>
            <div style="font-size:0.83rem;color:#dce4f2;line-height:1.5;">“${ch.commanderBrief}”</div>
            <div style="font-size:0.78rem;color:#9cc2e6;">🎯 <strong>ภารกิจ:</strong> ${ch.objective}</div>
          </div>
        `;
      }).join('');

      const html = `
        ${this.renderTownNpcBanner('commander')}
        <div style="display:flex;flex-direction:column;gap:8px;">${rowsHtml}</div>
      `;

      this.showModal('🏛️ หอบัญชาการอัลเดนการ์ด (Aldengard War Hall)', html, (body) => {
        body.querySelectorAll('[data-claim-ch]').forEach(b => {
          b.onclick = () => {
            const chId = parseInt(b.getAttribute('data-claim-ch'), 10);
            this.engine.claimCouncilMilestone(chId);
          };
        });
      }, render);
    };
    render();
  }

  // ==========================================================================
  // DUNGEON STORY NPC MODAL ('N') & LIGHT RUNE PUZZLE MODAL ('P')
  // ==========================================================================
  openNpcModal(npcId) {
    let latestReply = null;
    const render = () => {
      const st = this.engine.state;
      const npc = window.GAME_DATA.npcs?.[npcId];
      if (!npc) return;

      const chosenId = st.npcRewarded?.[npcId] || null;
      const chosenObj = chosenId ? (npc.choices || []).find(c => c.id === chosenId) : null;
      const replyText = latestReply || (chosenObj ? chosenObj.reply : null);

      const choicesHtml = !chosenId
        ? `
          <div style="font-size:0.83rem;color:var(--gold-bright);font-weight:700;">🎁 เลือกรับความช่วยเหลือจาก ${npc.name.split(' ')[0]} (เลือกได้ 1 อย่าง):</div>
          <div style="display:flex;flex-direction:column;gap:7px;">
            ${(npc.choices || []).map(ch => `
              <button class="btn btn-gold" style="justify-content:flex-start;text-align:left;padding:10px 14px;" data-npc-choice="${ch.id}">
                ${ch.label}
              </button>
            `).join('')}
          </div>
        `
        : `
          <div class="npc-reply-box">
            <div style="font-weight:700;color:#58d68d;margin-bottom:4px;">✅ ได้รับพรและความช่วยเหลือจาก ${npc.name} แล้ว</div>
            <div>${replyText || ''}</div>
          </div>
        `;

      const html = `
        <div class="npc-hero-box">
          <div class="npc-portrait-frame">
            <img src="${npc.art}" alt="${npc.name}" onerror="this.src='${npc.fallbackArt || 'assets/hero_fighter.png'}'">
          </div>
          <div style="flex:1;display:flex;flex-direction:column;gap:6px;">
            <div>
              <div style="font-size:1.1rem;font-weight:800;color:var(--gold-bright);">${npc.name}</div>
              <div style="font-size:0.79rem;color:#85c1e9;">${npc.role} • ประจำชั้น B${npc.floor}F</div>
            </div>
            <div style="font-size:0.86rem;color:#f2eee3;line-height:1.52;">${npc.greeting}</div>
          </div>
        </div>

        <div style="background:#111522;border:1px solid #2b344d;border-radius:7px;padding:10px 14px;font-size:0.84rem;color:#cbd5e8;line-height:1.52;">
          📜 <strong>เรื่องราวแห่งห้วงเหว:</strong> ${npc.loreText}
        </div>

        <div class="npc-hint-banner">${npc.puzzleHint}</div>

        ${choicesHtml}
      `;

      this.showModal(`💬 สนทนากับพันธมิตร — ชั้น B${npc.floor}F`, html, (body) => {
        body.querySelectorAll('[data-npc-choice]').forEach(btn => {
          btn.onclick = () => {
            const cId = btn.getAttribute('data-npc-choice');
            const res = this.engine.claimNpcChoice(npcId, cId);
            if (res && res.ok) {
              latestReply = res.reply;
              render();
            }
          };
        });
      }, render);
    };
    render();
  }

  openPuzzleModal(ev) {
    if (!ev) return;
    const st = this.engine.state;

    if (st.completedEvents[ev.id]) {
      const rKeyName = ev.rewardKey ? window.GAME_DATA.items[ev.rewardKey]?.name : '';
      const html = `
        <div class="puzzle-banner">
          <div class="npc-portrait-frame" style="width:88px;height:88px;border-color:#58d68d;">
            <img src="assets/npcs/puzzle_altar.png" alt="Puzzle Altar">
          </div>
          <div>
            <div style="font-weight:800;color:#58d68d;font-size:1rem;">✅ กลไกนี้ถูกปลดล็อกสมบูรณ์แล้ว!</div>
            <div style="font-size:0.85rem;color:var(--text-main);margin-top:4px;line-height:1.5;">${ev.successText}</div>
            ${rKeyName ? `<div style="font-size:0.8rem;color:var(--gold-bright);margin-top:6px;display:inline-flex;align-items:center;gap:7px;">${this.getItemIconHtml(ev.rewardKey, 'xs')} <span>กุญแจที่ได้รับ: <strong>${rKeyName}</strong></span></div>` : ''}
          </div>
        </div>
      `;
      this.showModal(ev.title, html);
      return;
    }

    // Local interactive puzzle state
    let seqPicked = [];
    let dials = ev.initial ? [...ev.initial] : [0, 0, 0];
    let openValves = {};
    let feedbackMsg = '';
    let feedbackOk = false;

    const render = () => {
      let controlHtml = '';

      if (ev.puzzleType === 'sequence') {
        const slotsHtml = ev.solution.map((_, idx) => {
          const tokId = seqPicked[idx];
          const tokObj = tokId ? ev.tokens.find(t => t.id === tokId) : null;
          return `<div class="puzzle-seq-pill ${tokObj ? 'filled' : ''}">${idx + 1}. ${tokObj ? tokObj.label : '— รอเลือก —'}</div>`;
        }).join('<span style="color:var(--gold-bright);font-weight:800;">➜</span>');

        controlHtml = `
          <div class="puzzle-seq-slots">${slotsHtml}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
            ${ev.tokens.map(t => {
              const already = seqPicked.includes(t.id);
              return `<button class="btn ${already ? '' : 'btn-gold'}" style="padding:10px 16px;" data-seq-tok="${t.id}" ${already ? 'disabled' : ''}>${t.label}</button>`;
            }).join('')}
            <button class="btn btn-danger" id="pz-seq-reset" ${seqPicked.length > 0 ? '' : 'disabled'}>🔄 ล้างลำดับ</button>
          </div>
        `;
      } else if (ev.puzzleType === 'dials') {
        controlHtml = `
          <div class="puzzle-dial-grid">
            ${dials.map((valIdx, dIdx) => `
              <div class="puzzle-dial-card" data-dial-idx="${dIdx}">
                <div style="font-size:0.78rem;color:var(--text-muted);">วงแหวนรูนที่ ${dIdx + 1}</div>
                <div class="puzzle-dial-val">${ev.dialOptions[valIdx]}</div>
                <div style="font-size:0.73rem;color:var(--gold-bright);">↻ คลิกเพื่อหมุนเปลี่ยนธาตุ</div>
              </div>
            `).join('')}
          </div>
          <div style="display:flex;justify-content:center;margin-top:4px;">
            <button class="btn btn-gold" style="padding:10px 24px;" id="pz-dial-submit">🔮 ประสานวงแหวนเวททั้งสาม!</button>
          </div>
        `;
      } else if (ev.puzzleType === 'valves') {
        const sum = (ev.valves || []).reduce((acc, v) => acc + (openValves[v.id] ? v.value : 0), 0);
        const pct = Math.min(100, Math.round((sum / (ev.targetSum * 1.4)) * 100));
        const barCol = sum === ev.targetSum ? '#2ecc71' : (sum < ev.targetSum ? '#f39c12' : '#e74c3c');

        controlHtml = `
          <div class="puzzle-gauge-box">
            <div style="display:flex;justify-content:space-between;font-size:0.88rem;font-weight:700;">
              <span>⚙️ แรงดันไอน้ำปัจจุบัน: <strong style="color:${barCol};font-size:1.05rem;">${sum} Bar</strong></span>
              <span style="color:var(--gold-bright);">เป้าหมายสลักนิรภัย: ${ev.targetSum} Bar พอดี</span>
            </div>
            <div class="puzzle-gauge-bar">
              <div class="puzzle-gauge-fill" style="width:${pct}%;background:${barCol};"></div>
            </div>
          </div>
          <div class="puzzle-valve-grid">
            ${ev.valves.map(v => {
              const isOpen = !!openValves[v.id];
              return `
                <button class="btn puzzle-valve-btn ${isOpen ? 'open' : ''}" data-valve-id="${v.id}">
                  <span>${isOpen ? '🟢 เปิดอยู่:' : '⚪ ปิดอยู่:'} ${v.label}</span>
                  <strong>${isOpen ? 'OPEN' : 'CLOSED'}</strong>
                </button>
              `;
            }).join('')}
          </div>
          <div style="display:flex;justify-content:center;margin-top:4px;">
            <button class="btn btn-gold" style="padding:10px 24px;" id="pz-valve-submit">🔓 สับคันโยกปลดสลักประตูหลอมหลวง</button>
          </div>
        `;
      } else if (ev.puzzleType === 'choice') {
        controlHtml = `
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${ev.options.map((opt, idx) => `
              <button class="btn btn-gold" style="justify-content:flex-start;text-align:left;padding:11px 14px;" data-pz-choice="${idx}">
                ${idx + 1}. ${opt}
              </button>
            `).join('')}
          </div>
        `;
      }

      const promptFormatted = (ev.prompt || '').replace(/\n/g, '<br>');
      const html = `
        <div class="puzzle-banner">
          <div class="npc-portrait-frame" style="width:92px;height:92px;border-color:#a569bd;">
            <img src="assets/npcs/puzzle_altar.png" alt="Puzzle Altar">
          </div>
          <div style="flex:1;font-size:0.88rem;color:#f3ecf8;line-height:1.55;">${promptFormatted}</div>
        </div>
        ${controlHtml}
        ${feedbackMsg ? `<div style="padding:9px 12px;border-radius:7px;font-size:0.85rem;font-weight:600;background:${feedbackOk ? 'rgba(46,204,113,0.16)' : 'rgba(231,76,60,0.16)'};border:1px solid ${feedbackOk ? '#2ecc71' : '#e74c3c'};color:${feedbackOk ? '#abebc6' : '#f5b7b1'};">${feedbackMsg}</div>` : ''}
      `;

      const handleSuccess = () => {
        this.engine.completePuzzleEvent(ev);
        this.openPuzzleModal(ev);
      };

      const handleWrong = (msg) => {
        window.AudioSys.sfx('bump');
        feedbackOk = false;
        feedbackMsg = msg;
        render();
      };

      this.showModal(ev.title, html, (body) => {
        // Sequence handlers
        body.querySelectorAll('[data-seq-tok]').forEach(b => {
          b.onclick = () => {
            window.AudioSys.sfx('click');
            seqPicked.push(b.getAttribute('data-seq-tok'));
            feedbackMsg = '';
            if (seqPicked.length === ev.solution.length) {
              const ok = ev.solution.every((ans, i) => seqPicked[i] === ans);
              if (ok) {
                handleSuccess();
                return;
              }
              seqPicked = [];
              handleWrong('⚠️ ลำดับอักขระยังไม่ตรงกับพันธสัญญา! ลองทบทวนคำใบ้บนศิลาหรือถามพันธมิตรประจำชั้นอีกครั้ง');
              return;
            }
            render();
          };
        });
        document.getElementById('pz-seq-reset')?.addEventListener('click', () => {
          window.AudioSys.sfx('click');
          seqPicked = [];
          feedbackMsg = '';
          render();
        });

        // Dials handlers
        body.querySelectorAll('[data-dial-idx]').forEach(card => {
          card.onclick = () => {
            const i = parseInt(card.getAttribute('data-dial-idx'), 10);
            dials[i] = (dials[i] + 1) % ev.dialOptions.length;
            window.AudioSys.sfx('click');
            feedbackMsg = '';
            render();
          };
        });
        document.getElementById('pz-dial-submit')?.addEventListener('click', () => {
          const ok = ev.solution.every((ans, i) => dials[i] === ans);
          if (ok) handleSuccess();
          else handleWrong('⚠️ กระแสธาตุยังตีรวนกันอยู่! (เบาะแส: 1. ดับไฟคลั่ง → 2. ผ่าผืนน้ำ → 3. เผาเงาพฤกษา)');
        });

        // Valves handlers
        body.querySelectorAll('[data-valve-id]').forEach(btn => {
          btn.onclick = () => {
            const vId = btn.getAttribute('data-valve-id');
            openValves[vId] = !openValves[vId];
            window.AudioSys.sfx('click');
            feedbackMsg = '';
            render();
          };
        });
        document.getElementById('pz-valve-submit')?.addEventListener('click', () => {
          const sum = (ev.valves || []).reduce((acc, v) => acc + (openValves[v.id] ? v.value : 0), 0);
          if (sum === ev.targetSum) handleSuccess();
          else handleWrong(`⚠️ แรงดันปัจจุบันอยู่ที่ ${sum} Bar — ต้องปรับเปิด/ปิดวาล์วให้รวมเท่ากับ ${ev.targetSum} Bar พอดี!`);
        });

        // Choice handlers
        body.querySelectorAll('[data-pz-choice]').forEach(btn => {
          btn.onclick = () => {
            const pick = parseInt(btn.getAttribute('data-pz-choice'), 10);
            if (pick === ev.answer) handleSuccess();
            else handleWrong('⚠️ ลำแสงสะท้อนผิดทิศและจางหายไปในหมอกสีเลือด... ลองปรับมุมคันฉ่องตามคำพยากรณ์อีกครั้ง!');
          };
        });
      });
    };
    render();
  }

  // ==========================================================================
  // TOWN MODALS: DUNGEON ENTRY (B1F-B5F), TAVERN, INN, SANCTUARY, VALDOR'S ARMORY
  // ==========================================================================
  openDungeonEntryModal() {
    const st = this.engine.state;
    const b6Unlocked = !!(st.victoryAchieved || st.maxFloorReached >= 6);
    const floorIds = b6Unlocked ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5];
    const html = `
      ${this.renderTownNpcBanner('gatekeeper')}
      <p style="font-size:0.86rem;color:var(--text-muted);">
        เลือกชั้นเขาวงกตที่ต้องการเดินทางลงไป (เมื่อค้นพบบันไดลงสู่ชั้นใหม่ ทางลัดจากเมืองจะเปิดออกโดยอัตโนมัติ)
      </p>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${floorIds.map(fId => {
          const f = window.GAME_DATA.floors[fId];
          if (!f) return '';
          const unlocked = fId <= st.maxFloorReached || (fId === 6 && b6Unlocked);
          const bossDone = !!st.completedEvents[`b${fId}_boss`];
          return `
            <div class="list-row" ${fId === 6 ? 'style="border-color:#7d3c98;background:rgba(48,20,70,0.45);"' : ''}>
              <div>
                <div style="font-weight:700;color:${fId === 6 ? '#e5b8ff' : 'var(--gold-bright)'};">${f.name} ${bossDone ? '<span style="color:#58d68d;font-size:0.76rem;">🏆 ปราบบอสแล้ว</span>' : ''}</div>
                <div style="font-size:0.78rem;color:var(--text-muted);">ระดับที่แนะนำ: ${f.recLevel || 'Lv.' + fId} | ${unlocked ? '✅ เปิดเส้นทางลัดแล้ว' : '🔒 ต้องค้นพบบันไดลงจากชั้นก่อนหน้า'}</div>
              </div>
              <button class="btn ${fId === 6 ? 'btn-arcane' : 'btn-gold'}" data-go-floor="${fId}" ${unlocked ? '' : 'disabled'}>⚔️ เดินทางลงไป</button>
            </div>
          `;
        }).join('')}
      </div>
    `;
    this.showModal(`🕯️ ทางเข้าดันเจี้ยนแห่งดาบและมนตรา (Dungeon Entrance B1F–B${b6Unlocked ? '6' : '5'}F)`, html, (body) => {
      body.querySelectorAll('[data-go-floor]').forEach(b => {
        b.onclick = () => {
          const fId = parseInt(b.getAttribute('data-go-floor'), 10);
          this.closeModal();
          this.engine.enterDungeon(fId);
        };
      });
    });
  }

  rollCreatorBonus(silent = false) {
    let pts = 7 + Math.floor(Math.random() * 8);
    if (Math.random() < 0.35) pts += 4;
    if (Math.random() < 0.12) pts += 4;
    this.creator.bonusLeft = pts;
    this.creator.alloc = { str: 0, int: 0, pie: 0, vit: 0, agi: 0, luk: 0 };
    this.ensureValidCreatorClass();
    if (!silent) window.AudioSys.sfx('click');
  }

  getEligibleCreatorClasses() {
    const race = window.GAME_DATA.races[this.creator.race];
    const curStats = {};
    for (const k of ['str', 'int', 'pie', 'vit', 'agi', 'luk']) {
      curStats[k] = race.stats[k] + this.creator.alloc[k];
    }
    return Object.values(window.GAME_DATA.classes).filter(cls => {
      if (cls.classChangeOnly) return false;
      if (!cls.align.includes(this.creator.align)) return false;
      return Object.entries(cls.req || {}).every(([k, v]) => curStats[k] >= v);
    });
  }

  ensureValidCreatorClass() {
    const eligible = this.getEligibleCreatorClasses();
    if (eligible.length > 0 && !eligible.some(c => c.id === this.creator.classId)) {
      this.creator.classId = eligible[0].id;
    }
  }

  openTavernModal(initialTab = 'party') {
    this.tavernTab = initialTab;
    const render = () => {
      const st = this.engine.state;
      let bodyContent = '';

      if (this.tavernTab === 'party') {
        bodyContent = `
          <div class="modal-grid-2">
            <div style="display:flex;flex-direction:column;gap:6px;">
              <h4 style="color:var(--gold-bright);">🛡️ สมาชิกในปาร์ตี้ (${st.party.length}/6)</h4>
              <p style="font-size:0.76rem;color:var(--text-muted);">ช่อง 1-3 คือแถวหน้า (โจมตีประชิดเต็มแรง) | ช่อง 4-6 คือแถวหลัง (ปลอดภัยขึ้น เหมาะกับนักเวท/ธนู)</p>
              ${st.party.map((h, i) => {
                const cls = window.GAME_DATA.classes[h.classId];
                return `
                  <div class="list-row">
                    <div style="display:flex;gap:10px;align-items:center;">
                      <img class="mini-hero-thumb" src="${this.getHeroPortrait(h)}" onerror="this.onerror=null;this.src='${cls.portrait}'" alt="${h.name}">
                      <div>
                        <strong>${i + 1}. ${h.name}</strong> <span style="font-size:0.78rem;color:var(--gold-bright);">(${cls.name.split(' ')[0]} Lv.${h.level})</span>
                        <div style="font-size:0.74rem;color:var(--text-muted);">${i < 3 ? '⚔️ แถวหน้า' : '🏹 แถวหลัง'} | HP ${h.hp}/${h.maxHp}</div>
                      </div>
                    </div>
                    <div style="display:flex;gap:4px;">
                      <button class="btn" data-move-up="${i}" ${i === 0 ? 'disabled' : ''}>▲</button>
                      <button class="btn" data-move-dn="${i}" ${i === st.party.length - 1 ? 'disabled' : ''}>▼</button>
                      ${st.mode === 'town' ? `<button class="btn btn-danger" data-bench="${i}" ${st.party.length <= 1 ? 'disabled' : ''}>พัก</button>` : ''}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              <h4 style="color:var(--gold-bright);">🍺 ผู้กล้าสำรองในโรงเตี๊ยม (${st.roster.length})</h4>
              <p style="font-size:0.76rem;color:var(--text-muted);">สับเปลี่ยนเข้าออกปาร์ตี้ได้เฉพาะขณะอยู่ในเมือง</p>
              ${st.roster.length === 0
                ? '<p style="font-size:0.82rem;color:var(--text-muted);">ไม่มีผู้กล้าสำรอง — สร้างเพิ่มได้ที่แท็บ [สร้างผู้กล้าใหม่]</p>'
                : st.roster.map((h, rIdx) => {
                    const cls = window.GAME_DATA.classes[h.classId];
                    return `
                      <div class="list-row">
                        <div style="display:flex;gap:10px;align-items:center;">
                          <img class="mini-hero-thumb" src="${this.getHeroPortrait(h)}" onerror="this.onerror=null;this.src='${cls.portrait}'" alt="${h.name}">
                          <div>
                            <strong>${h.name}</strong> (${cls.name.split(' ')[0]} Lv.${h.level})
                            <div style="font-size:0.74rem;color:var(--text-muted);">HP ${h.hp}/${h.maxHp} [${h.status}]</div>
                          </div>
                        </div>
                        <button class="btn btn-gold" data-join="${rIdx}" ${st.mode === 'town' && st.party.length < 6 ? '' : 'disabled'}>เข้าร่วม</button>
                      </div>
                    `;
                  }).join('')}
            </div>
          </div>
        `;
      } else {
        const race = window.GAME_DATA.races[this.creator.race];
        const eligible = this.getEligibleCreatorClasses();
        const previewClsId = window.GAME_DATA.classes[this.creator.classId] ? this.creator.classId : 'fighter';
        const previewCls = window.GAME_DATA.classes[previewClsId];
        bodyContent = `
          <div class="modal-grid-2">
            <div style="display:flex;flex-direction:column;gap:8px;">
              <div style="display:grid;grid-template-columns:1.25fr 1fr;gap:8px;align-items:end;">
                <div>
                  <label style="font-size:0.82rem;color:var(--gold-bright);">ชื่อผู้กล้า:</label>
                  <input id="cr-name" class="text-input" style="width:100%;margin-top:3px;" value="${this.creator.name}">
                </div>
                <div>
                  <label style="font-size:0.82rem;color:var(--gold-bright);">เพศ (Gender):</label>
                  <div class="gender-toggle-group">
                    <button type="button" class="gender-btn ${this.creator.gender === 'm' ? 'active' : ''}" data-cr-gender="m">♂ ชาย</button>
                    <button type="button" class="gender-btn ${this.creator.gender === 'f' ? 'active' : ''}" data-cr-gender="f">♀ หญิง</button>
                  </div>
                </div>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <div>
                  <label style="font-size:0.82rem;color:var(--gold-bright);">เผ่าพันธุ์ (Race):</label>
                  <select id="cr-race" class="select-input" style="width:100%;margin-top:3px;">
                    ${Object.values(window.GAME_DATA.races).map(r => `<option value="${r.id}" ${r.id === this.creator.race ? 'selected' : ''}>${r.name}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label style="font-size:0.82rem;color:var(--gold-bright);">อุปนิสัย (Align):</label>
                  <select id="cr-align" class="select-input" style="width:100%;margin-top:3px;">
                    ${Object.values(window.GAME_DATA.alignments).map(a => `<option value="${a.id}" ${a.id === this.creator.align ? 'selected' : ''}>${a.name}</option>`).join('')}
                  </select>
                </div>
              </div>
              <div style="font-size:0.78rem;color:var(--text-muted);">${race.desc}</div>
              <div class="list-row" style="background:#1b1710;border-color:var(--gold-mid);">
                <div>
                  <strong style="color:var(--gold-bright);">🎲 แต้มโบนัสคงเหลือ: ${this.creator.bonusLeft} แต้ม</strong>
                  <div style="font-size:0.74rem;color:var(--text-muted);">ทอยลูกเต๋าใหม่เพื่อลุ้นแต้มโบนัสสูง (ปลดล็อกอาชีพ Samurai / Lord / Ninja ทันที!)</div>
                </div>
                <button class="btn btn-gold" id="cr-reroll">🎲 ทอยแต้มใหม่</button>
              </div>
              <div style="display:flex;flex-direction:column;gap:5px;">
                ${['str', 'int', 'pie', 'vit', 'agi', 'luk'].map(stKey => {
                  const totalVal = race.stats[stKey] + this.creator.alloc[stKey];
                  return `
                    <div class="list-row" style="padding:5px 10px;">
                      <span class="stat-label" style="width:50px;">${stKey.toUpperCase()}</span>
                      <span style="font-weight:800;">${totalVal} <span style="font-size:0.74rem;color:var(--text-muted);">(+${this.creator.alloc[stKey]})</span></span>
                      <div style="display:flex;gap:4px;">
                        <button class="btn" data-st-sub="${stKey}" ${this.creator.alloc[stKey] > 0 ? '' : 'disabled'}>−</button>
                        <button class="btn btn-gold" data-st-add="${stKey}" ${this.creator.bonusLeft > 0 && totalVal < 22 ? '' : 'disabled'}>+</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:8px;">
              <div>
                <h4 style="color:var(--gold-bright);margin-bottom:5px;">🖼️ เลือกใบหน้าพอร์ตเทรต — ${previewCls.name.split(' ')[0]} (${this.creator.gender === 'f' ? '♀ หญิง' : '♂ ชาย'})</h4>
                <div class="portrait-gallery-grid">
                  ${[1, 2, 3, 4, 5].map(vIdx => {
                    const pUrl = this.engine.buildPortraitPath(previewClsId, this.creator.gender, vIdx);
                    const isPicked = this.creator.portraitIdx === vIdx;
                    return `
                      <div class="portrait-pick-card ${isPicked ? 'selected' : ''}" data-cr-port="${vIdx}">
                        <img src="${pUrl}" onerror="this.onerror=null;this.src='${previewCls.portrait}'" alt="แบบที่ ${vIdx}">
                        <div class="portrait-pick-label">แบบที่ ${vIdx} ${isPicked ? '✅' : ''}</div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
              <h4 style="color:var(--gold-bright);">🎖️ อาชีพที่ผ่านเกณฑ์ (${eligible.length})</h4>
              ${eligible.map(c => {
                const clsPort = this.engine.buildPortraitPath(c.id, this.creator.gender, this.creator.portraitIdx);
                return `
                  <div class="list-row" style="cursor:pointer;border-color:${c.id === this.creator.classId ? 'var(--gold-bright)' : '#2a3147'};" data-pick-cls="${c.id}">
                    <div style="display:flex;gap:10px;align-items:center;">
                      <img src="${clsPort}" onerror="this.onerror=null;this.src='${c.portrait}'" style="width:40px;height:40px;border-radius:5px;object-fit:cover;">
                      <div>
                        <div style="font-weight:700;color:var(--gold-bright);">${c.name} ${c.id === this.creator.classId ? '✅' : ''}</div>
                        <div style="font-size:0.74rem;color:var(--text-muted);">${c.desc}</div>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
              <div style="font-size:0.74rem;color:#a9cce3;background:#101624;border:1px solid #26354d;border-radius:6px;padding:6px 10px;">
                🔮 อาชีพขั้นสูง <strong>สังฆราช (Bishop)</strong> ต้องฝึกฝนผู้กล้าจนถึง <strong>Lv.5+</strong> และมีค่าสถานะถึงเกณฑ์ (INT 15, PIE 15, VIT 11, LUK 12) แล้วจึง<strong>เปลี่ยนอาชีพ (Class Change)</strong>
              </div>
              <button class="btn btn-gold" id="cr-submit" style="margin-top:auto;padding:10px;" ${eligible.length > 0 && st.mode === 'town' ? '' : 'disabled'}>
                ✨ ลงทะเบียนผู้กล้าเข้าสู่กิลด์ (${st.party.length < 6 ? 'เข้าปาร์ตี้ทันที' : 'เข้ากองหนุนโรงเตี๊ยม'})
              </button>
            </div>
          </div>
        `;
      }

      const html = `
        ${this.renderTownNpcBanner('bartender')}
        <div class="tab-bar">
          <button class="tab-btn ${this.tavernTab === 'party' ? 'active' : ''}" data-ttab="party">🛡️ จัดแถว & กองหนุน</button>
          <button class="tab-btn ${this.tavernTab === 'create' ? 'active' : ''}" data-ttab="create">✨ สร้างผู้กล้าใหม่ (Bonus Roll)</button>
        </div>
        ${bodyContent}
      `;

      this.showModal('🍺 โรงเตี๊ยมดาบไขว้ & กิลด์ผู้กล้า (Crossed Swords Tavern)', html, (body) => {
        body.querySelectorAll('[data-ttab]').forEach(b => {
          b.onclick = () => { this.tavernTab = b.getAttribute('data-ttab'); render(); };
        });
        body.querySelectorAll('[data-move-up]').forEach(b => {
          b.onclick = () => {
            const i = parseInt(b.getAttribute('data-move-up'), 10);
            [st.party[i - 1], st.party[i]] = [st.party[i], st.party[i - 1]];
            window.AudioSys.sfx('click');
            this.engine.saveGame(true);
            this.engine.notify();
          };
        });
        body.querySelectorAll('[data-move-dn]').forEach(b => {
          b.onclick = () => {
            const i = parseInt(b.getAttribute('data-move-dn'), 10);
            [st.party[i + 1], st.party[i]] = [st.party[i], st.party[i + 1]];
            window.AudioSys.sfx('click');
            this.engine.saveGame(true);
            this.engine.notify();
          };
        });
        body.querySelectorAll('[data-bench]').forEach(b => {
          b.onclick = () => {
            const i = parseInt(b.getAttribute('data-bench'), 10);
            if (st.party.length <= 1) return;
            const [removed] = st.party.splice(i, 1);
            st.roster.push(removed);
            window.AudioSys.sfx('click');
            this.engine.saveGame(true);
            this.engine.notify();
          };
        });
        body.querySelectorAll('[data-join]').forEach(b => {
          b.onclick = () => {
            const rIdx = parseInt(b.getAttribute('data-join'), 10);
            if (st.party.length >= 6) return;
            const [hero] = st.roster.splice(rIdx, 1);
            st.party.push(hero);
            window.AudioSys.sfx('click');
            this.engine.saveGame(true);
            this.engine.notify();
          };
        });

        const nameInp = document.getElementById('cr-name');
        if (nameInp) nameInp.oninput = (e) => { this.creator.name = e.target.value; };
        const raceSel = document.getElementById('cr-race');
        if (raceSel) raceSel.onchange = (e) => { this.creator.race = e.target.value; this.ensureValidCreatorClass(); render(); };
        const alignSel = document.getElementById('cr-align');
        if (alignSel) alignSel.onchange = (e) => { this.creator.align = e.target.value; this.ensureValidCreatorClass(); render(); };
        document.getElementById('cr-reroll')?.addEventListener('click', () => { this.rollCreatorBonus(); render(); });

        body.querySelectorAll('[data-st-add]').forEach(b => {
          b.onclick = () => {
            const k = b.getAttribute('data-st-add');
            if (this.creator.bonusLeft > 0) {
              this.creator.alloc[k]++;
              this.creator.bonusLeft--;
              this.ensureValidCreatorClass();
              render();
            }
          };
        });
        body.querySelectorAll('[data-st-sub]').forEach(b => {
          b.onclick = () => {
            const k = b.getAttribute('data-st-sub');
            if (this.creator.alloc[k] > 0) {
              this.creator.alloc[k]--;
              this.creator.bonusLeft++;
              this.ensureValidCreatorClass();
              render();
            }
          };
        });
        body.querySelectorAll('[data-cr-gender]').forEach(b => {
          b.onclick = () => {
            this.creator.gender = b.getAttribute('data-cr-gender') === 'f' ? 'f' : 'm';
            window.AudioSys.sfx('click');
            render();
          };
        });
        body.querySelectorAll('[data-cr-port]').forEach(b => {
          b.onclick = () => {
            this.creator.portraitIdx = parseInt(b.getAttribute('data-cr-port'), 10) || 1;
            window.AudioSys.sfx('click');
            render();
          };
        });
        body.querySelectorAll('[data-pick-cls]').forEach(b => {
          b.onclick = () => {
            this.creator.classId = b.getAttribute('data-pick-cls');
            window.AudioSys.sfx('click');
            render();
          };
        });

        document.getElementById('cr-submit')?.addEventListener('click', () => {
          const finalName = (this.creator.name || '').trim() || 'นักผจญภัยนิรนาม';
          const chosenPortrait = this.engine.buildPortraitPath(this.creator.classId, this.creator.gender, this.creator.portraitIdx);
          const newHero = this.engine.createHero(finalName, this.creator.race, this.creator.align, this.creator.classId, this.creator.alloc, this.creator.gender, chosenPortrait);
          const starterWeapon = ['mage', 'bishop'].includes(newHero.classId) ? 'oak_staff' : (newHero.classId === 'priest' ? 'mace_blessed' : 'short_sword');
          const starterArmor = ['mage', 'bishop'].includes(newHero.classId) ? 'cloth_robe' : (newHero.classId === 'ninja' ? null : 'leather_armor');
          this.engine.giveHeroStarterGear(newHero, [starterWeapon, starterArmor].filter(Boolean));
          if (st.party.length < 6) st.party.push(newHero);
          else st.roster.push(newHero);
          window.AudioSys.sfx('levelup');
          this.engine.log(`🍺 ลงทะเบียนผู้กล้าใหม่ [${newHero.name}] (${window.GAME_DATA.classes[newHero.classId].name}) เรียบร้อยแล้ว!`, 'log-loot');
          this.rollCreatorBonus(true);
          this.tavernTab = 'party';
          this.engine.saveGame(true);
          this.engine.notify();
        });
      }, render);
    };
    render();
  }

  openInnModal() {
    const render = () => {
      const st = this.engine.state;
      const rooms = [
        { idx: 0, name: '🔥 ลานผิงไฟนักเดินทาง (Hearthside Bench)', cost: 0, desc: 'ฟื้นฟูแต้มเวท MP เต็มทั้งหมด (ไม่ฟื้น HP / ไม่อัปเลเวล / ไม่ชำระไออเวจี)' },
        { idx: 1, name: '🛏️ ห้องพักเตียงรวม (Common Bunk)', cost: 30, desc: 'ฟื้นฟู +30 HP, ฟื้น MP เต็ม, ชำระไออเวจี -25%, อัปเลเวล และฟื้นสิทธิ์ส่องไอเทม Bishop!' },
        { idx: 2, name: '🏡 ห้องพักนักรบ (Warrior\'s Room)', cost: 85, desc: 'ฟื้นฟู +90 HP, ฟื้น MP เต็ม, ชำระไออเวจี -50%, อัปเลเวล และฟื้นสิทธิ์ส่องไอเทม Bishop!' },
        { idx: 3, name: '✨ ห้องรับรองขุนศึก (Captain\'s Quarters)', cost: 180, desc: 'ฟื้นฟู HP & MP เต็ม 100%, ชำระไออเวจี -80%, อัปเลเวล และฟื้นสิทธิ์ส่องไอเทม Bishop!' },
        { idx: 4, name: '👑 ห้องสูทปฐมกษัตริย์ (Sovereign Suite)', cost: 350, desc: 'ฟื้นฟู HP & MP เต็ม 100%, ล้างพิษ/ใบ้, ชำระไออเวจี -100%, อัปเลเวล และฟื้นสิทธิ์ส่องไอเทม Bishop!' }
      ];

      const partyStatus = st.party.map(h => {
        const req = this.engine.expForNextLevel(h.level);
        const ready = this.engine.isAlive(h) && h.exp >= req;
        const cls = window.GAME_DATA.classes[h.classId];
        const bishopTag = cls?.canIdentify ? ` • 🔮 ส่อง ${h.identifyCharges ?? 0}/${this.engine.getBishopMaxIdentifies(h)}` : '';
        const spTag = (h.skillPoints || 0) > 0 ? ` • <span style="color:#7bed9f;">SP:${h.skillPoints}</span>` : '';
        const dualTag = (h.level >= 8 && !h.subClassId) ? ' • <span style="color:#c8b6ff;">💠 ปลดล็อกอาชีพรองแล้ว!</span>' : '';
        return `<span style="font-size:0.82rem;padding:4px 9px;background:#101420;border:1px solid ${ready ? '#f1c40f' : '#2a3147'};border-radius:5px;">
          ${h.name.split(' ')[0]} Lv.${h.level} (${h.exp}/${req} EXP${bishopTag}${spTag}${dualTag}) ${ready ? '<strong style="color:#f1c40f;">⬆ พร้อมอัปเลเวล!</strong>' : ''}
        </span>`;
      }).join('');

      const html = `
        ${this.renderTownNpcBanner('innkeeper')}
        <div style="display:flex;flex-wrap:wrap;gap:6px;">${partyStatus}</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${rooms.map(r => `
            <div class="list-row">
              <div>
                <div style="font-weight:700;color:var(--gold-bright);">${r.name}</div>
                <div style="font-size:0.78rem;color:var(--text-muted);">${r.desc}</div>
              </div>
              <button class="btn btn-gold" data-inn-tier="${r.idx}" ${st.gold >= r.cost ? '' : 'disabled'}>
                ${r.cost === 0 ? 'พักฟรี (0 G)' : `เข้าพัก (${r.cost} G)`}
              </button>
            </div>
          `).join('')}
        </div>
      `;

      this.showModal('🛏️ โรงแรมสายลมรุ่งอรุณ (Dawnwind Inn)', html, (body) => {
        body.querySelectorAll('[data-inn-tier]').forEach(b => {
          b.onclick = () => this.engine.restAtInn(parseInt(b.getAttribute('data-inn-tier'), 10));
        });
      }, render);
    };
    render();
  }

  openTempleModal() {
    const render = () => {
      const st = this.engine.state;
      const rows = st.party.map((h, i) => {
        const hasCurse = ['weapon', 'armor', 'shield', 'relic'].some(s => h.equip[s] && window.GAME_DATA.items[h.equip[s].id]?.cursed);
        const actions = [];
        if (h.status === 'DEAD') {
          actions.push(`<button class="btn btn-gold" data-tmp="${i}:revive_dead" ${st.gold >= 180 ? '' : 'disabled'}>🕊️ ชุบชีวิต (180 G)</button>`);
        } else if (h.status === 'ASHES') {
          actions.push(`<button class="btn btn-gold" data-tmp="${i}:revive_ashes" ${st.gold >= 380 ? '' : 'disabled'}>🌟 คืนชีพจากเถ้าถ่าน (380 G)</button>`);
        } else if (h.status !== 'OK') {
          actions.push(`<button class="btn btn-gold" data-tmp="${i}:cure" ${st.gold >= 60 ? '' : 'disabled'}>✨ ล้างพิษ/อัมพาต (60 G)</button>`);
        }
        if (hasCurse) {
          actions.push(`<button class="btn btn-danger" data-tmp="${i}:uncurse" ${st.gold >= 120 ? '' : 'disabled'}>🔮 สลายคำสาป (120 G)</button>`);
        }
        const cls = window.GAME_DATA.classes[h.classId];
        return `
          <div class="list-row">
            <div style="display:flex;gap:10px;align-items:center;">
              <img class="mini-hero-thumb" src="${this.getHeroPortrait(h)}" onerror="this.onerror=null;this.src='${cls.portrait}'" alt="${h.name}">
              <div>
                <strong>${i + 1}. ${h.name}</strong> — สถานะ: <span style="color:${h.status === 'OK' ? '#2ecc71' : '#e74c3c'};font-weight:700;">${h.status}</span>
                ${hasCurse ? '<span style="color:#e74c3c;font-size:0.76rem;margin-left:6px;">[ติดอุปกรณ์ต้องสาป!]</span>' : ''}
              </div>
            </div>
            <div style="display:flex;gap:6px;">${actions.length ? actions.join('') : '<span style="font-size:0.78rem;color:var(--text-muted);">สุขภาพปกติ</span>'}</div>
          </div>
        `;
      }).join('');

      const corr = this.engine.getCorruptionEffects();
      const html = `
        ${this.renderTownNpcBanner('sister')}
        <p style="font-size:0.84rem;color:var(--text-muted);">
          ⛪ วิหารแสงดารารับทำพิธีชุบชีวิตผู้วายชนม์ ชำระล้างพิษร้าย อัมพาต สลายคำสาป และชำระไอหมอกแห่งห้วงเหว
        </p>
        <div class="list-row" style="background:#161228;border-color:#5b3e85;">
          <div>
            <strong style="color:#e8daef;">🟣 พิธีแสงดาราชำระไอหมอกอเวจีทั้งปาร์ตี้</strong>
            <div style="font-size:0.78rem;color:var(--text-muted);">ระดับไอหมอกสะสมปัจจุบัน: <strong style="color:${corr.level > 0 ? '#d7b4ff' : '#7bed9f'};">${corr.level}% (${corr.label})</strong></div>
          </div>
          <button class="btn btn-arcane" id="btn-temple-purify" ${corr.level > 0 && st.gold >= 90 ? '' : 'disabled'}>
            ${corr.level > 0 ? '🌟 ชำระไออเวจี (90 G)' : '✨ บริสุทธิ์แล้ว'}
          </button>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">${rows}</div>
      `;
      this.showModal('⛪ วิหารแสงดารา (Starlight Sanctuary)', html, (body) => {
        document.getElementById('btn-temple-purify')?.addEventListener('click', () => {
          this.engine.templePurifyParty();
        });
        body.querySelectorAll('[data-tmp]').forEach(b => {
          b.onclick = () => {
            const [idxStr, type] = b.getAttribute('data-tmp').split(':');
            this.engine.templeService(parseInt(idxStr, 10), type);
          };
        });
      }, render);
    };
    render();
  }

  openShopModal(initialTab = 'buy') {
    this.shopTab = initialTab;
    const render = () => {
      const st = this.engine.state;
      let content = '';

      const maxBag = this.engine.getMaxBagSlots();
      if (this.shopTab === 'buy') {
        const stock = this.engine.getAvailableShopStock();
        const bagCnt = this.engine.getBagCount();
        content = `
          <div style="font-size:0.82rem;color:#85c1e9;background:#101522;padding:7px 11px;border-radius:6px;border:1px solid #26334d;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <span>📦 ระดับคลังสินค้าปัจจุบัน: <strong>ชั้น B${st.maxFloorReached}F</strong> ${st.maxFloorReached < 5 ? `(สำรวจชั้นถัดไปเพื่อปลดล็อกศาสตราและยาขั้นสูงเพิ่ม!)` : '(ปลดล็อกคลังแสงสูงสุดครบทุกชั้นแล้ว!)'}</span>
            <span>🎒 กระเป๋า: <strong>${bagCnt}/${maxBag}</strong></span>
          </div>
          ${stock.map(itemId => {
            const tmpl = window.GAME_DATA.items[itemId];
            if (!tmpl) return '';
            return `
              <div class="list-row">
                <div class="item-row-main">
                  ${this.getItemIconHtml(itemId)}
                  <div>
                    <div style="font-weight:700;color:var(--gold-bright);">${tmpl.name}</div>
                    <div style="font-size:0.78rem;color:var(--text-muted);">${this.formatItemDesc(tmpl)}</div>
                  </div>
                </div>
                <button class="btn btn-gold" data-buy-id="${itemId}" ${st.gold >= tmpl.price && bagCnt < maxBag ? '' : 'disabled'}>
                  ซื้อ (${tmpl.price} G)
                </button>
              </div>
            `;
          }).join('')}
        `;
      } else if (this.shopTab === 'sell') {
        const sellable = st.inventory.filter(e => {
          const t = window.GAME_DATA.items[e.id]?.type;
          return t && t !== 'key' && t !== 'quest';
        });
        content = `
          <div style="font-size:0.78rem;color:var(--text-muted);">💰 ยอดขายสะสมกับวาลดอร์: <strong style="color:var(--gold-bright);">${(st.stats?.goldFromSales || 0).toLocaleString()} G</strong> (ไอเทมสำคัญและวัตถุดิบภารกิจจะถูกเก็บไว้อย่างปลอดภัย ไม่แสดงในหน้าขาย)</div>
          ${sellable.length === 0
            ? '<p style="color:var(--text-muted);">ไม่มีไอเทมสำหรับขายในกระเป๋า</p>'
            : sellable.map(entry => {
                const tmpl = window.GAME_DATA.items[entry.id];
                const sellVal = Math.max(5, Math.floor((tmpl.price || 40) * 0.5));
                return `
                  <div class="list-row">
                    <div class="item-row-main">
                      ${this.getItemIconHtml(entry)}
                      <div>
                        <div style="font-weight:700;">${this.engine.getItemDisplayName(entry)}</div>
                        <div style="font-size:0.76rem;color:var(--text-muted);">ราคาขายคืน: ${sellVal} G</div>
                      </div>
                    </div>
                    <button class="btn btn-gold" data-sell-uid="${entry.uid}">ขาย (+${sellVal} G)</button>
                  </div>
                `;
              }).join('')}
        `;
      } else if (this.shopTab === 'id') {
        const unid = st.inventory.filter(e => !e.identified);
        const idInfo = this.engine.getPartyIdentifyStatus();
        const bishop = idInfo.availableBishop;

        let bishopBanner = '';
        if (bishop) {
          bishopBanner = `<div style="font-size:0.8rem;color:#c8b6ff;background:#16122a;padding:8px 12px;border-radius:6px;border:1px solid #483575;">🔮 <strong>เนตรปราชญ์ในปาร์ตี้:</strong> ${bishop.name} พร้อมช่วยส่องประเมินฟรี! (เหลือสิทธิ์ <strong>${idInfo.totalRemaining}/${idInfo.totalMax}</strong> ครั้ง — เข้าพักห้องพักที่โรงแรมเพื่อฟื้นฟู)</div>`;
        } else if (idInfo.partyBishops.length > 0 && idInfo.actableBishops.length === 0) {
          bishopBanner = `<div style="font-size:0.8rem;color:#f5b7b1;background:#241316;padding:8px 12px;border-radius:6px;border:1px solid #642c33;">⚠️ สังฆราชในปาร์ตี้ติดสถานะผิดปกติหรือหมดสติ จึงยังไม่สามารถใช้เนตรปราชญ์ส่องไอเทมได้</div>`;
        } else if (idInfo.partyBishops.length > 0 && idInfo.totalRemaining === 0) {
          bishopBanner = `<div style="font-size:0.8rem;color:#f9e79f;background:#221c10;padding:8px 12px;border-radius:6px;border:1px solid #635124;">🌙 สังฆราชในปาร์ตี้ใช้สิทธิ์เนตรปราชญ์ครบแล้ว (<strong>0/${idInfo.totalMax}</strong> ครั้ง) — เข้าพักห้องพักเสียเงินที่ <strong>โรงแรมสายลมรุ่งอรุณ</strong> เพื่อฟื้นฟู หรือใช้บริการร้านค้าประเมิน 60 G</div>`;
        } else if (idInfo.rosterHasBishop) {
          bishopBanner = `<div style="font-size:0.8rem;color:#a9cce3;background:#101824;padding:8px 12px;border-radius:6px;border:1px solid #2b4463;">ℹ️ มีสังฆราชพักอยู่ในกองหนุนโรงเตี๊ยม — <strong>ต้องนำเข้าปาร์ตี้หลักก่อน</strong>จึงจะช่วยส่องประเมินไอเทมได้</div>`;
        }

        content = `
          <p style="font-size:0.84rem;color:var(--text-muted);">
            🔍 <strong>ระบบประเมินไอเทม 5 ระดับ:</strong> ศาสตราโบราณระดับสูงยิ่งมีมนต์อำพรางหนาแน่น ค่าประเมินร้านค้าและเลเวลสังฆราชที่ต้องใช้จะเพิ่มขึ้นตามระดับ (ทักษะเสริม <em>เนตรประเมินค่า</em> ช่วยลดราคาและเพิ่มโอกาสส่องสำเร็จ)
          </p>
          ${bishopBanner}
          ${unid.length === 0
            ? '<p style="color:var(--text-muted);">ไม่มีไอเทมปริศนาที่รอการประเมินค่า</p>'
            : unid.map(entry => {
                const tierInfo = this.engine.getIdentifyInfoForEntry(entry);
                const canBishop = !!(tierInfo.bestBishop && tierInfo.bishopChance > 0);
                const bBtnHtml = canBishop
                  ? `<button class="btn btn-arcane" data-bishop-id="${entry.uid}">🔮 ${tierInfo.bestBishop.name.split(' ')[0]} ส่องฟรี (~${tierInfo.bishopChance}%)</button>`
                  : (idInfo.partyBishops.length > 0
                      ? `<button class="btn" disabled title="ต้องใช้สังฆราช Lv.${tierInfo.minBishopLv}+ และมีสิทธิ์ส่องเหลือ">🔮 ต้องใช้ Bishop Lv.${tierInfo.minBishopLv}+</button>`
                      : '');
                return `
                  <div class="list-row">
                    <div class="item-row-main">
                      ${this.getItemIconHtml(entry)}
                      <div>
                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                          <strong style="color:#f1c40f;">${this.engine.getItemDisplayName(entry)}</strong>
                          <span class="id-tier-badge id-tier-${tierInfo.tier}">ระดับ ${tierInfo.tier}: ${tierInfo.label}</span>
                        </div>
                        <div style="font-size:0.76rem;color:var(--text-muted);">เกณฑ์สังฆราชขั้นต่ำ: Lv.${tierInfo.minBishopLv} | ค่าประเมินร้านค้า: ${tierInfo.shopCost} G</div>
                      </div>
                    </div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                      ${bBtnHtml}
                      <button class="btn btn-gold" data-shop-id="${entry.uid}" ${st.gold >= tierInfo.shopCost ? '' : 'disabled'}>💰 ประเมิน (${tierInfo.shopCost} G)</button>
                    </div>
                  </div>
                `;
              }).join('')}
        `;
      } else if (this.shopTab === 'forge') {
        const recipes = window.GAME_DATA.forgeRecipes || [];
        const bagCnt = this.engine.getBagCount();
        const partTemplates = Object.values(window.GAME_DATA.items).filter(it => it && it.isMonsterPart);
        const partChipsHtml = partTemplates.map(pt => {
          const cnt = this.engine.countQuestItem(pt.id);
          const shortName = pt.name.split(' (')[0];
          return `<span class="forge-mat-chip ${cnt > 0 ? 'has-stock' : ''}" title="${pt.desc}">${this.getItemIconHtml(pt.id, 'xs')}<span>${shortName}: <strong>${cnt}</strong></span></span>`;
        }).join('');

        content = `
          <div style="font-size:0.8rem;color:#ffd08a;background:#1c130d;padding:8px 12px;border-radius:6px;border:1px solid #5c3618;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <span>🔥 <strong>โรงหลอมศาสตราอสูร:</strong> เล็งทำลายชิ้นส่วนบอสและอสูรชั้นสูงในเขาวงกตเพื่อนำวัตถุดิบมาหลอมศาสตราแรร์!</span>
            <span>🎒 กระเป๋า: <strong>${bagCnt}/${maxBag}</strong></span>
          </div>
          <div class="forge-mat-strip">${partChipsHtml}</div>
          ${recipes.map(r => {
            const resTmpl = window.GAME_DATA.items[r.resultId];
            if (!resTmpl) return '';
            const chk = this.engine.canCraftForgeRecipe(r.id);
            const reqHtml = (r.materials || []).map(m => {
              const mTmpl = window.GAME_DATA.items[m.itemId];
              const have = this.engine.countQuestItem(m.itemId);
              const ok = have >= m.count;
              const mShort = mTmpl ? mTmpl.name.split(' (')[0] : m.itemId;
              return `<span class="forge-req-pill ${ok ? 'ok' : 'missing'}">${this.getItemIconHtml(m.itemId, 'xs')}<span>${mShort} ${have}/${m.count}</span></span>`;
            }).join('');
            const goldOk = st.gold >= r.goldCost;
            return `
              <div class="list-row" style="align-items:flex-start;">
                <div class="item-row-main">
                  ${this.getItemIconHtml(r.resultId)}
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <div style="font-weight:700;color:#ffd166;">${resTmpl.name}</div>
                    <div style="font-size:0.76rem;color:var(--text-muted);">${this.formatItemDesc(resTmpl)}</div>
                    <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:2px;">
                      ${reqHtml}
                      <span class="forge-req-pill ${goldOk ? 'ok' : 'missing'}">💰 ค่าหลอม ${r.goldCost.toLocaleString()} G</span>
                    </div>
                  </div>
                </div>
                <button class="btn ${chk.ok ? 'btn-gold' : ''}" data-forge-id="${r.id}" ${chk.ok ? '' : 'disabled'} title="${chk.ok ? 'พร้อมหลอมทันที' : chk.reason}">
                  ${chk.ok ? '🔥 หลอมสร้าง' : chk.reason}
                </button>
              </div>
            `;
          }).join('')}
        `;
      }

      const craftableForgeCnt = (window.GAME_DATA.forgeRecipes || []).filter(r => this.engine.canCraftForgeRecipe(r.id).ok).length;
      const html = `
        ${this.renderTownNpcBanner(this.shopTab === 'forge' ? 'dwarf_smith' : 'merchant')}
        <div class="tab-bar">
          <button class="tab-btn ${this.shopTab === 'buy' ? 'active' : ''}" data-stab="buy">🛒 ซื้อสินค้า</button>
          <button class="tab-btn ${this.shopTab === 'sell' ? 'active' : ''}" data-stab="sell">💰 ขายไอเทม</button>
          <button class="tab-btn ${this.shopTab === 'id' ? 'active' : ''}" data-stab="id">🔍 ประเมินไอเทม (5 ระดับ)</button>
          <button class="tab-btn ${this.shopTab === 'forge' ? 'active' : ''}" data-stab="forge">🔥 โรงหลอมอสูร${craftableForgeCnt > 0 ? ` (${craftableForgeCnt})` : ''}</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:7px;">${content}</div>
      `;

      this.showModal('⚒️ โรงตีเหล็กและคลังศาสตราวาลดอร์ (Valdor\'s Armory & Forge)', html, (body) => {
        body.querySelectorAll('[data-stab]').forEach(b => {
          b.onclick = () => { this.shopTab = b.getAttribute('data-stab'); render(); };
        });
        body.querySelectorAll('[data-buy-id]').forEach(b => {
          b.onclick = () => {
            const id = b.getAttribute('data-buy-id');
            const tmpl = window.GAME_DATA.items[id];
            if (!tmpl || st.gold < tmpl.price) return;
            if (this.engine.addInventoryItem(id, true, { countCollect: false })) {
              st.gold -= tmpl.price;
              window.AudioSys.sfx('coin');
              this.engine.log(`🛒 ซื้อ [${tmpl.name}] ราคา ${tmpl.price} G`, 'log-loot');
              this.engine.saveGame(true);
              this.engine.notify();
            }
          };
        });
        body.querySelectorAll('[data-sell-uid]').forEach(b => {
          b.onclick = () => {
            this.engine.sellInventoryItem(b.getAttribute('data-sell-uid'));
          };
        });
        body.querySelectorAll('[data-shop-id]').forEach(b => {
          b.onclick = () => {
            this.engine.identifyInventoryItem(b.getAttribute('data-shop-id'), false);
          };
        });
        body.querySelectorAll('[data-bishop-id]').forEach(b => {
          b.onclick = () => {
            this.engine.identifyInventoryItem(b.getAttribute('data-bishop-id'), true);
          };
        });
        body.querySelectorAll('[data-forge-id]').forEach(b => {
          b.onclick = () => {
            this.engine.craftForgeRecipe(b.getAttribute('data-forge-id'));
          };
        });
      }, render);
    };
    render();
  }

  openForgeModal() {
    this.openShopModal('forge');
  }

  openBossRematchModal(ev) {
    if (!ev) return;
    const bossTmpl = window.GAME_DATA.monsters[ev.bossId];
    const bossName = bossTmpl ? bossTmpl.name : ev.bossId;
    const rm = this.engine.getBossRematchInfo(ev.id);
    const lv = rm.nextLevel;
    const hpPct = Math.round(lv * 22);
    const atkPct = Math.round(lv * 12);
    const rewardPct = Math.round(lv * 25);
    const pb = bossTmpl?.partBreak;
    const scaledPbHp = pb ? Math.round(pb.hp * (1 + lv * 0.18)) : 0;
    const dropTmpl = pb?.dropItem ? window.GAME_DATA.items[pb.dropItem] : null;
    const lv5Item = window.GAME_DATA.items.echo_soul_signet;
    const lv10Item = window.GAME_DATA.items.eternal_echo_crown;
    const html = `
      <div style="display:flex;flex-direction:column;gap:10px;">
        <p style="font-size:0.92rem;color:#f5e6c4;line-height:1.55;">
          👻 <strong>มีวิญญาณสถิตอยู่ตรงนี้...</strong> สัมผัสได้ถึงจิตวิญญาณอันเข้มข้นของ <strong>${bossName}</strong> วนเวียนอยู่ใต้แสงลางๆ คุณสามารถเดินผ่านไปได้อิสระ หรือปลุกวิญญาณขึ้นมาท้าประลองในระดับที่แข็งแกร่งขึ้น!
        </p>
        <div class="list-row" style="background:#151828;border-color:rgba(168,124,255,0.42);flex-direction:column;align-items:stretch;gap:6px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <span style="font-weight:700;color:#d9c2ff;">🔥 ระดับความท้าทายถัดไป: Lv.${lv} / ${rm.maxLevel}</span>
            <span style="font-size:0.8rem;color:var(--text-muted);">สถิติที่พิชิตแล้ว: <strong style="color:var(--gold-bright);">Lv.${rm.level}</strong></span>
          </div>
          <div style="font-size:0.79rem;color:#cfd6ea;">
            ความแข็งแกร่งบอส: <strong style="color:#f5b7b1;">HP +${hpPct}%</strong> • <strong style="color:#f8c471;">ATK +${atkPct}%</strong> • รางวัล EXP/Gold <strong style="color:#82e0aa;">+${rewardPct}%</strong>
          </div>
          <div style="font-size:0.77rem;color:var(--text-muted);display:flex;flex-direction:column;gap:3px;padding-top:4px;border-top:1px solid rgba(255,255,255,0.08);">
            <div>${rm.claimedLv5 ? '✅' : '🎁'} <strong>รางวัลพิเศษ Lv.5:</strong> ${lv5Item ? lv5Item.name : 'แหวนวิญญาณอเวจี'} ${rm.claimedLv5 ? '<span style="color:#7bed9f;">(รับแล้ว)</span>' : '<span style="color:#ffd166;">(แรร์การันตี)</span>'}</div>
            <div>${rm.claimedLv10 ? '✅' : '👑'} <strong>รางวัลพิเศษ Lv.10:</strong> ${lv10Item ? lv10Item.name : 'มงกุฎวิญญาณนิรันดร์'} ${rm.claimedLv10 ? '<span style="color:#7bed9f;">(รับแล้ว)</span>' : '<span style="color:#ffd166;">(สุดยอดแรร์การันตี)</span>'}</div>
          </div>
        </div>
        ${!rm.ready ? `
          <div style="padding:8px 10px;border-radius:6px;background:rgba(241,196,15,0.1);border:1px solid rgba(241,196,15,0.36);font-size:0.82rem;color:#f9e79f;">
            🕯️ วิญญาณบอสเพิ่งสลายตัวและกำลังก่อตัวใหม่ — กรุณาเดินสำรวจเขาวงกตอีก <strong>${rm.cooldownSteps} ก้าว</strong> จึงจะท้าประลองซ้ำได้
          </div>
        ` : ''}
        ${pb ? `
          <div class="list-row" style="background:#191226;border-color:#6c469c;">
            <div class="item-row-main">
              ${dropTmpl ? this.getItemIconHtml(dropTmpl.id) : ''}
              <div>
                <div style="font-weight:700;color:#ffd166;">🎯 จุดอ่อนชิ้นส่วน: ${pb.name} (HP ${scaledPbHp})</div>
                <div style="font-size:0.78rem;color:var(--text-muted);">ทำลายชิ้นส่วนก่อนสังหารเพื่อรับ: <strong style="color:#e2c6ff;">${dropTmpl ? dropTmpl.name : pb.dropItem}</strong></div>
              </div>
            </div>
          </div>
        ` : ''}
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:4px;">
          <button class="btn" id="btn-rematch-cancel">เดินสำรวจต่อ</button>
          <button class="btn btn-danger" id="btn-rematch-start" ${rm.ready ? '' : 'disabled'}>${rm.ready ? `⚔️ ปลุกวิญญาณ Lv.${lv} ท้าประลอง!` : `🕯️ รอก่อตัว (${rm.cooldownSteps} ก้าว)`}</button>
        </div>
      </div>
    `;
    this.showModal('👻 มีวิญญาณสถิตอยู่ตรงนี้ (Spirit Boss Rematch)', html, () => {
      document.getElementById('btn-rematch-cancel')?.addEventListener('click', () => this.closeModal());
      document.getElementById('btn-rematch-start')?.addEventListener('click', () => {
        this.closeModal();
        this.hideDungeonBanner();
        this.engine.startBossShadowRematch();
      });
    });
  }

  // ==========================================================================
  // DUNGEON RIDDLE, VICTORY & HELP MODALS
  // ==========================================================================
  openRiddleModal(ev) {
    const html = `
      <p style="font-size:0.96rem;color:#f5e6c4;line-height:1.5;">🗿 ${ev.question}</p>
      <div style="display:flex;flex-direction:column;gap:8px;margin-top:6px;">
        ${ev.options.map((opt, idx) => `
          <button class="btn btn-gold" style="justify-content:flex-start;padding:10px 14px;" data-riddle-ans="${idx}">
            ${idx + 1}. ${opt}
          </button>
        `).join('')}
      </div>
    `;
    this.showModal('🗿 ศิลาจารึกปริศนาโบราณ (Ancient Riddle)', html, (body) => {
      body.querySelectorAll('[data-riddle-ans]').forEach(b => {
        b.onclick = () => {
          const pick = parseInt(b.getAttribute('data-riddle-ans'), 10);
          if (pick === ev.answer) {
            this.engine.state.completedEvents[ev.id] = true;
            if (ev.rewardItem) {
              this.engine.addInventoryItem(ev.rewardItem, true);
              const rName = window.GAME_DATA.items[ev.rewardItem]?.name || ev.rewardItem;
              this.engine.log(`✨ ตอบปริศนาถูกต้อง! ศิลาโบราณมอบ [${rName}] ให้แก่ปาร์ตี้!`, 'log-loot');
            }
            window.AudioSys.sfx('levelup');
            this.closeModal();
            this.engine.notify();
          } else {
            window.AudioSys.sfx('trap');
            this.engine.state.party.forEach(p => { if (this.engine.isAlive(p)) p.hp = Math.max(1, p.hp - 5); });
            this.engine.log('⚡ คำตอบไม่ถูกต้อง! กระแสเวทสะท้อนกลับทำดาเมจ 5 HP แก่ปาร์ตี้!', 'log-dmg');
            this.closeModal();
            this.engine.notify();
          }
        };
      });
    });
  }

  // ==========================================================================
  // SIDE QUESTS & ACHIEVEMENTS MODAL
  // ==========================================================================
  formatRewardChips(reward) {
    if (!reward) return '';
    const chips = [];
    if (reward.gold) {
      chips.push(`<span class="reward-chip gold-chip">💰 ${reward.gold.toLocaleString()} G</span>`);
    }
    if (reward.exp) {
      chips.push(`<span class="reward-chip exp-chip">✨ +${reward.exp.toLocaleString()} EXP</span>`);
    }
    if (reward.bagSlots) {
      chips.push(`<span class="reward-chip rare-chip">🎒 ขยายกระเป๋า +${reward.bagSlots} ช่อง</span>`);
    }
    if (Array.isArray(reward.items) && reward.items.length > 0) {
      const grouped = new Map();
      for (const id of reward.items) {
        grouped.set(id, (grouped.get(id) || 0) + 1);
      }
      for (const [id, cnt] of grouped.entries()) {
        const tmpl = window.GAME_DATA.items[id];
        const name = tmpl ? tmpl.name : id;
        const isRare = !!(tmpl && tmpl.slot);
        const tip = tmpl ? this.formatItemDesc(tmpl).replace(/"/g, '&quot;') : '';
        chips.push(`<span class="reward-chip ${isRare ? 'rare-chip' : ''}" title="${tip}">${this.getItemIconHtml(id, 'xs')}<span>${name}${cnt > 1 ? ` x${cnt}` : ''}</span></span>`);
      }
    }
    return chips.join('');
  }

  openQuestAchievementModal(initialTab = null) {
    if (initialTab) this.questModalTab = initialTab;

    const render = () => {
      this.engine.checkAchievements(true);
      const st = this.engine.state;
      const quests = window.GAME_DATA.sideQuests || [];
      const achs = window.GAME_DATA.achievements || [];
      const notif = this.engine.getPendingNotificationCounts();

      const doneQuestsCount = quests.filter(q => this.engine.getQuestStatus(q.id) === 'completed').length;
      const unlockedAchCount = achs.filter(a => this.engine.getAchievementProgress(a).unlocked).length;

      const qTabBadge = notif.readyQuests > 0
        ? ` <span class="quest-ready-badge" title="พร้อมส่งรับรางวัล ${notif.readyQuests} รายการ">${notif.readyQuests}</span>`
        : (notif.availableQuests > 0 ? ` <span class="quest-alert-badge" title="คำร้องใหม่ ${notif.availableQuests} รายการ">${notif.availableQuests}</span>` : '');
      const aTabBadge = notif.claimableAchievements > 0
        ? ` <span class="quest-ready-badge" title="ความสำเร็จพร้อมรับรางวัล ${notif.claimableAchievements} รายการ">${notif.claimableAchievements}</span>`
        : '';

      let tabBody = '';

      if (this.questModalTab === 'quests') {
        const filteredQuests = quests.filter(q => {
          const qSt = this.engine.getQuestStatus(q.id);
          if (this.questFilter === 'active') return qSt === 'active' || qSt === 'ready';
          if (this.questFilter === 'available') return qSt === 'available';
          if (this.questFilter === 'completed') return qSt === 'completed';
          return true;
        });

        const statusMeta = {
          ready:     { label: '🎁 พร้อมส่งมอบ!', cls: 'st-ready' },
          active:    { label: '⏳ กำลังปฏิบัติภารกิจ', cls: 'st-active' },
          available: { label: '📜 เปิดรับคำร้อง', cls: 'st-available' },
          completed: { label: '✅ สำเร็จแล้ว', cls: 'st-completed' },
          locked:    { label: '🔒 ยังไม่ปลดล็อก', cls: 'st-locked' }
        };

        const thankBanner = this.lastQuestCompletionReply ? `
          <div class="quest-thank-box" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
            <div>
              <div style="font-weight:800;color:#82ffd2;margin-bottom:3px;">🎉 ส่งมอบภารกิจ [${this.lastQuestCompletionReply.questTitle}] สำเร็จ! — คำขอบคุณจาก ${this.lastQuestCompletionReply.client}:</div>
              <div>${this.lastQuestCompletionReply.text}</div>
            </div>
            <button class="btn" id="btn-dismiss-qreply" style="padding:3px 9px;font-size:0.75rem;flex-shrink:0;">รับทราบ</button>
          </div>
        ` : '';

        const modeHint = st.mode !== 'town' ? `
          <div style="font-size:0.78rem;color:#9ad4ff;background:#101c2b;border:1px solid #284b6e;padding:6px 10px;border-radius:6px;margin-bottom:9px;">
            🧭 <strong>ขณะนี้อยู่ในเขาวงกต:</strong> คุณสามารถตรวจสอบเป้าหมายและพิกัดภารกิจได้ตลอดเวลา (การกดรับคำร้องใหม่และส่งมอบรับรางวัลทำได้ที่ <strong>ปราการอัลเดนการ์ด</strong>)
          </div>
        ` : '';

        const cardsHtml = filteredQuests.length === 0
          ? `<p style="color:var(--text-muted);padding:14px 4px;text-align:center;">ไม่มีรายการภารกิจในหมวดตัวกรองนี้</p>`
          : filteredQuests.map(q => {
              const qSt = this.engine.getQuestStatus(q.id);
              const sm = statusMeta[qSt] || statusMeta.locked;

              let bodySection = '';
              if (qSt === 'locked') {
                bodySection = `
                  <div style="font-size:0.8rem;color:#9aa5bd;background:#0e121c;padding:7px 10px;border-radius:6px;border:1px dashed #2e3852;">
                    🔒 <strong>เงื่อนไขการปลดล็อก:</strong> ${q.unlock?.unlockHint || `เดินทางไปถึงชั้น B${q.floor}F`}
                  </div>
                `;
              } else {
                const objsHtml = (q.objectives || []).map(obj => {
                  const prog = this.engine.getQuestObjectiveProgress(q.id, obj);
                  const pct = Math.min(100, Math.round((prog.current / prog.target) * 100));
                  const typeIcon = obj.type === 'kill' ? '⚔️' : (obj.type === 'collect_drop' ? '🧪' : '✨');
                  return `
                    <div class="quest-obj-row ${prog.done ? 'done' : ''}">
                      <span>${prog.done ? '✅' : typeIcon} ${obj.label}</span>
                      <div class="qa-prog-wrap">
                        <div class="qa-prog-fill ${prog.done ? 'done' : ''}" style="width:${pct}%;"></div>
                        <div class="qa-prog-text">${prog.current} / ${prog.target}</div>
                      </div>
                    </div>
                  `;
                }).join('');

                bodySection = `
                  <div class="quest-story-box">${q.story}</div>
                  <div class="quest-obj-list">${objsHtml}</div>
                  ${qSt === 'completed' ? `<div class="quest-thank-box">💬 <strong>${q.client.split(' ')[0]}:</strong> ${q.completionText}</div>` : ''}
                `;
              }

              let actionBtn = '';
              if (qSt === 'available') {
                actionBtn = st.mode === 'town'
                  ? `<button class="btn btn-gold" data-q-accept="${q.id}">📜 รับคำร้อง</button>`
                  : `<button class="btn" disabled title="รับภารกิจได้ที่ปราการอัลเดนการ์ด">🏰 รับที่เมือง</button>`;
              } else if (qSt === 'ready') {
                actionBtn = st.mode === 'town'
                  ? `<button class="btn btn-gold" style="border-color:#82ffd2;box-shadow:0 0 10px rgba(88,214,141,0.45);" data-q-turnin="${q.id}">🎁 ส่งมอบ & รับรางวัล!</button>`
                  : `<button class="btn" disabled title="กลับเมืองเพื่อส่งมอบและรับรางวัล">🏰 กลับเมืองเพื่อส่งมอบ</button>`;
              } else if (qSt === 'active') {
                actionBtn = `<span style="font-size:0.76rem;color:#fce8b2;">⏳ กำลังดำเนินการ</span>`;
              } else if (qSt === 'completed') {
                actionBtn = `<span style="font-size:0.76rem;color:#69f0ae;font-weight:700;">✅ สำเร็จสมบูรณ์</span>`;
              }

              return `
                <div class="quest-card ${sm.cls}">
                  <div class="quest-head-row">
                    <div>
                      <div class="quest-title-line">${q.icon || '📜'} [ชั้น B${q.floor}F] ${q.title}</div>
                      <div class="quest-client-line">👤 ผู้ว่าจ้าง: <strong>${q.client}</strong> — ${q.clientRole}</div>
                    </div>
                    <span class="quest-status-pill ${sm.cls}">${sm.label}</span>
                  </div>
                  ${bodySection}
                  <div class="quest-footer-row">
                    <div class="quest-reward-strip">
                      <span style="font-size:0.74rem;color:var(--text-muted);margin-right:2px;">รางวัล:</span>
                      ${this.formatRewardChips(q.reward)}
                    </div>
                    <div>${actionBtn}</div>
                  </div>
                </div>
              `;
            }).join('');

        tabBody = `
          <div class="qa-summary-strip">
            <div class="qa-stat-card"><div class="qa-stat-val">${doneQuestsCount} / ${quests.length}</div><div class="qa-stat-lbl">ภารกิจที่สำเร็จแล้ว</div></div>
            <div class="qa-stat-card"><div class="qa-stat-val" style="color:#fce8b2;">${notif.activeQuests + notif.readyQuests}</div><div class="qa-stat-lbl">ภารกิจที่กำลังทำ</div></div>
            <div class="qa-stat-card"><div class="qa-stat-val" style="color:#69f0ae;">${notif.readyQuests}</div><div class="qa-stat-lbl">พร้อมส่งรับรางวัล</div></div>
            <div class="qa-stat-card"><div class="qa-stat-val" style="color:#85c1e9;">${notif.availableQuests}</div><div class="qa-stat-lbl">คำร้องใหม่ที่เปิดรับ</div></div>
          </div>
          ${thankBanner}
          ${modeHint}
          <div class="qa-filter-bar">
            <button class="qa-filter-pill ${this.questFilter === 'all' ? 'active' : ''}" data-qfilter="all">ทั้งหมด (${quests.length})</button>
            <button class="qa-filter-pill ${this.questFilter === 'active' ? 'active' : ''}" data-qfilter="active">กำลังทำ / พร้อมส่ง (${notif.activeQuests + notif.readyQuests})</button>
            <button class="qa-filter-pill ${this.questFilter === 'available' ? 'active' : ''}" data-qfilter="available">เปิดรับคำร้อง (${notif.availableQuests})</button>
            <button class="qa-filter-pill ${this.questFilter === 'completed' ? 'active' : ''}" data-qfilter="completed">สำเร็จแล้ว (${doneQuestsCount})</button>
          </div>
          <div class="quest-list-wrap">${cardsHtml}</div>
        `;
      } else {
        const stats = st.stats || {};
        const cats = [
          { key: 'all', label: `ทั้งหมด (${achs.length})` },
          { key: 'combat', label: '⚔️ นักล่าอสูร' },
          { key: 'treasure', label: '💎 นักล่าสมบัติ' },
          { key: 'commerce', label: '💰 การค้ามั่งคั่ง' },
          { key: 'explore', label: '🧭 นักสำรวจวงกต' },
          { key: 'mastery', label: '🏆 เกียรติยศสูงสุด' }
        ];

        const filteredAchs = achs.filter(a => this.achFilter === 'all' || a.category === this.achFilter);

        const achCardsHtml = filteredAchs.map(ach => {
          const prog = this.engine.getAchievementProgress(ach);
          const pct = Math.min(100, Math.round((prog.current / prog.target) * 100));
          const hasReward = !!(ach.reward && (ach.reward.gold || ach.reward.exp || (ach.reward.items && ach.reward.items.length)));
          const canClaim = prog.unlocked && hasReward && !prog.claimed;
          const cardCls = canClaim ? 'unlocked claimable' : (prog.claimed ? 'unlocked claimed' : (prog.unlocked ? 'unlocked' : ''));

          const rewardOrBadgeHtml = hasReward
            ? `<div class="quest-reward-strip">${this.formatRewardChips(ach.reward)}</div>`
            : `<span class="ach-Honor-tag">🎖️ ${ach.badgeTitle || 'บันทึกเกียรติยศถาวร'}</span>`;

          let statusActionHtml = '';
          if (canClaim) {
            statusActionHtml = `<button class="btn btn-gold" style="padding:4px 10px;font-size:0.78rem;border-color:#82ffd2;" data-ach-claim="${ach.id}">🎁 รับรางวัล</button>`;
          } else if (prog.unlocked) {
            statusActionHtml = `<span style="font-size:0.74rem;color:#69f0ae;font-weight:700;">🏆 ปลดล็อกแล้ว</span>`;
          } else {
            statusActionHtml = `<span style="font-size:0.73rem;color:var(--text-muted);">${pct}%</span>`;
          }

          return `
            <div class="ach-card ${cardCls}">
              <div class="ach-top">
                <div class="ach-icon-box">${ach.icon || '🏅'}</div>
                <div style="flex:1;">
                  <div class="ach-title">${ach.title}</div>
                  <div class="ach-cat-tag">${ach.categoryLabel}</div>
                  <div class="ach-desc" style="margin-top:3px;">${ach.desc}</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <div class="qa-prog-wrap" style="flex:1;width:auto;">
                  <div class="qa-prog-fill ${prog.unlocked ? 'done' : ''}" style="width:${pct}%;"></div>
                  <div class="qa-prog-text">${prog.current.toLocaleString()} / ${prog.target.toLocaleString()}</div>
                </div>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;padding-top:3px;border-top:1px dashed rgba(255,255,255,0.07);">
                ${rewardOrBadgeHtml}
                ${statusActionHtml}
              </div>
            </div>
          `;
        }).join('');

        tabBody = `
          <div class="qa-summary-strip">
            <div class="qa-stat-card"><div class="qa-stat-val">${unlockedAchCount} / ${achs.length}</div><div class="qa-stat-lbl">ความสำเร็จที่ปลดล็อก</div></div>
            <div class="qa-stat-card"><div class="qa-stat-val">${(stats.monstersKilled || 0).toLocaleString()}</div><div class="qa-stat-lbl">อสูรที่สังหารสะสม</div></div>
            <div class="qa-stat-card"><div class="qa-stat-val">${(stats.goldFromSales || 0).toLocaleString()} G</div><div class="qa-stat-lbl">ยอดค้าขายสะสม</div></div>
            <div class="qa-stat-card"><div class="qa-stat-val">${(stats.tilesExplored || 0).toLocaleString()}</div><div class="qa-stat-lbl">ช่องวงกตที่สำรวจ</div></div>
          </div>
          <div style="font-size:0.75rem;color:var(--text-muted);background:#0f131f;border:1px solid #242d45;padding:6px 10px;border-radius:6px;margin-bottom:9px;display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;">
            <span>🐲 บอสที่ปราบ: <strong>${stats.bossesKilled || 0}/6</strong></span>
            <span>🧱 ทางลับที่พบ: <strong>${stats.secretsFound || 0}/5</strong></span>
            <span>🔓 ปลดกับดักหีบ: <strong>${stats.trapsDisarmed || 0}</strong></span>
            <span>🔮 ส่องไอเทม (?): <strong>${stats.itemsIdentified || 0}</strong></span>
            <span>🎒 สมบัติที่เก็บ: <strong>${stats.itemsCollected || 0}</strong></span>
          </div>
          <div class="qa-filter-bar">
            ${cats.map(c => `<button class="qa-filter-pill ${this.achFilter === c.key ? 'active' : ''}" data-afilter="${c.key}">${c.label}</button>`).join('')}
          </div>
          <div class="ach-grid">${achCardsHtml}</div>
        `;
      }

      const fullHtml = `
        ${this.renderTownNpcBanner('guild_clerk')}
        <div class="tab-bar">
          <button class="tab-btn ${this.questModalTab === 'quests' ? 'active' : ''}" data-qatab="quests">📜 กระดานคำร้อง & ภารกิจย่อย (${doneQuestsCount}/${quests.length})${qTabBadge}</button>
          <button class="tab-btn ${this.questModalTab === 'achievements' ? 'active' : ''}" data-qatab="achievements">🏆 ทำเนียบความสำเร็จ (${unlockedAchCount}/${achs.length})${aTabBadge}</button>
        </div>
        ${tabBody}
      `;

      this.showModal('📜 สมุดภารกิจปราการ & ทำเนียบความสำเร็จ [J]', fullHtml, (body) => {
        body.querySelectorAll('[data-qatab]').forEach(b => {
          b.onclick = () => {
            window.AudioSys.sfx('click');
            this.questModalTab = b.getAttribute('data-qatab');
            render();
          };
        });
        body.querySelectorAll('[data-qfilter]').forEach(b => {
          b.onclick = () => {
            window.AudioSys.sfx('click');
            this.questFilter = b.getAttribute('data-qfilter');
            render();
          };
        });
        body.querySelectorAll('[data-afilter]').forEach(b => {
          b.onclick = () => {
            window.AudioSys.sfx('click');
            this.achFilter = b.getAttribute('data-afilter');
            render();
          };
        });
        document.getElementById('btn-dismiss-qreply')?.addEventListener('click', () => {
          this.lastQuestCompletionReply = null;
          render();
        });
        body.querySelectorAll('[data-q-accept]').forEach(b => {
          b.onclick = () => {
            this.engine.acceptSideQuest(b.getAttribute('data-q-accept'));
          };
        });
        body.querySelectorAll('[data-q-turnin]').forEach(b => {
          b.onclick = () => {
            const res = this.engine.completeSideQuest(b.getAttribute('data-q-turnin'));
            if (res && res.ok) {
              this.lastQuestCompletionReply = {
                questTitle: res.quest.title,
                client: res.quest.client,
                text: res.reply
              };
              render();
            }
          };
        });
        body.querySelectorAll('[data-ach-claim]').forEach(b => {
          b.onclick = () => {
            this.engine.claimAchievementReward(b.getAttribute('data-ach-claim'));
          };
        });
      }, render);
    };
    render();
  }

  openVictoryModal() {
    this.openEndingScreen({ secretBoss: false, ironman: !!(this.engine.state?.ironman && !this.engine.state?.ironmanFailed) });
  }

  openEndingScreen({ secretBoss = false, ironman = false } = {}) {
    this.engine.checkAchievements(true);
    const screen = document.getElementById('ending-screen');
    const stage = document.getElementById('ending-stage-body');
    if (!screen || !stage) return;
    const st = this.engine.state;
    const qDone = (window.GAME_DATA.sideQuests || []).filter(q => this.engine.getQuestStatus(q.id) === 'completed').length;
    const qTotal = (window.GAME_DATA.sideQuests || []).length;
    const aDone = Object.keys(st.achievementsUnlocked || {}).length;
    const aTotal = (window.GAME_DATA.achievements || []).length;
    const combosFound = Object.keys(st.discoveredCombos || {}).length;
    const combosTotal = (window.GAME_DATA.secretCombos || []).length;

    window.AudioSys.playBGM('ending');
    this.closeModal();

    const heading = secretBoss
      ? 'TRUE ENDING — ผู้พิชิตห้วงเหวแห่งนิรันดร์'
      : 'VICTORY — บทอวสานแห่งมังกรเงาบรรพกาล';
    const subTitle = secretBoss
      ? 'ตำนานแห่งผู้กล้าที่สยบผู้คุมห้วงเหวชั้น B6F และปลดปล่อยอัลเดนการ์ดชั่วนิรันดร์'
      : 'ตราศักดิ์สิทธิ์แห่งดาบและมนตรากลับคืนสู่แผ่นดิน — และประตูสู่ห้วงเหวลับ B6F ได้เปิดออกแล้ว!';
    const epilogue = secretBoss
      ? `ท่ามกลางความมืดมิดอันไร้ก้นบึ้งของชั้น B6F ปาร์ตี้ผู้กล้าทั้ง ${st.party.length} คนได้โค่นล้ม <strong>อาร์คอนผู้คุมห้วงเหว (Abyssal Archon)</strong> ลงอย่างสมบูรณ์ แสงดาราแห่งอัลเดนการ์ดสาดส่องลงสู่เบื้องล่างเป็นครั้งแรกในรอบพันปี นามของพวกเจ้าจะถูกจารึกไว้บนศิลาทองคำแห่งปราการตลอดกาล`
      : `ปาร์ตี้ผู้กล้าทั้ง ${st.party.length} คนบุกทะลวงเขาวงกตทั้ง 5 ชั้น โค่นล้ม <strong>มาลาคอร์ มังกรเงาบรรพกาล</strong> ณ บัลลังก์อเวจีชั้น B5F และชิง <strong>[ตราศักดิ์สิทธิ์แห่งดาบและมนตรา]</strong> กลับคืนสู่อัลเดนการ์ดได้สำเร็จ ทว่าเบื้องล่างสุดของบัลลังก์ เสียงกระซิบจาก <strong>ห้วงเหวลับชั้น B6F</strong> ยังคงรอคอยผู้กล้าที่แท้จริง...`;

    const partyCardsHtml = st.party.map(h => {
      const cls = window.GAME_DATA.classes[h.classId];
      const subCls = h.subClassId ? window.GAME_DATA.classes[h.subClassId] : null;
      return `
        <div class="ending-hero-card">
          <img src="${this.getHeroPortrait(h)}" onerror="this.onerror=null;this.src='${cls.portrait}'" alt="${this.escapeHtml(h.name)}">
          <div class="ehc-name">${this.escapeHtml(h.name)}</div>
          <div class="ehc-cls">${cls.name.split(' ')[0]}${subCls ? ' / ' + subCls.short : ''} • Lv.${h.level}</div>
        </div>
      `;
    }).join('');

    stage.innerHTML = `
      <div class="ending-card">
        <div class="ending-badge-row">
          <span class="ending-pill ${secretBoss ? 'true-end' : ''}">${secretBoss ? '🌌 TRUE ENDING (B6F)' : '👑 MAIN ENDING (B5F)'}</span>
          ${ironman ? '<span class="ending-pill ironman">💀 IRONMAN SURVIVOR</span>' : ''}
        </div>
        <h1 class="ending-title title-font">${heading}</h1>
        <div class="ending-subtitle">${subTitle}</div>
        <p class="ending-epilogue">${epilogue}</p>

        <div class="ending-party-grid">${partyCardsHtml}</div>

        <div class="ending-stats-grid">
          <div class="qa-stat-card"><div class="qa-stat-val">${qDone}/${qTotal}</div><div class="qa-stat-lbl">ภารกิจย่อยสำเร็จ</div></div>
          <div class="qa-stat-card"><div class="qa-stat-val">${aDone}/${aTotal}</div><div class="qa-stat-lbl">ความสำเร็จปลดล็อก</div></div>
          <div class="qa-stat-card"><div class="qa-stat-val">${(st.stats?.monstersKilled || 0).toLocaleString()}</div><div class="qa-stat-lbl">อสูรที่โค่นล้ม</div></div>
          <div class="qa-stat-card"><div class="qa-stat-val">${combosFound}/${combosTotal}</div><div class="qa-stat-lbl">ท่าประสานลับที่พบ</div></div>
        </div>

        <div class="ending-credits">
          <div class="title-font" style="color:var(--gold-bright);font-size:0.9rem;letter-spacing:0.12em;">DUNGEON OF SWORD &amp; MAGIC RPG • v1.1</div>
          <div style="font-size:0.82rem;color:var(--text-muted);margin-top:3px;">ขอขอบคุณที่ร่วมเดินทางผ่านปราการอัลเดนการ์ดและเขาวงกตแห่งดาบและมนตรา</div>
        </div>

        <div class="ending-actions">
          <button class="btn btn-gold" id="end-btn-town">🏰 กลับสู่ปราการอัลเดนการ์ด${secretBoss ? '' : ' (ปลดล็อก B6F!)'}</button>
          <button class="btn btn-arcane" id="end-btn-stay">🕯️ สำรวจเขาวงกตต่อ</button>
          <button class="btn" id="end-btn-title">🏠 กลับหน้าไตเติ้ล</button>
        </div>
      </div>
    `;

    screen.classList.add('active');
    document.getElementById('end-btn-town').onclick = () => {
      this.closeEndingScreen();
      this.engine.returnToTown('👑 ปาร์ตี้ผู้พิชิตเดินทางกลับสู่ปราการอัลเดนการ์ดท่ามกลางเสียงโห่ร้องยินดี!');
    };
    document.getElementById('end-btn-stay').onclick = () => {
      this.closeEndingScreen();
      window.AudioSys.playBGM('dungeon');
    };
    document.getElementById('end-btn-title').onclick = () => {
      this.closeEndingScreen();
      this.engine.autoSave('จบบทผจญภัย');
      this.showTitleScreen(false);
    };
  }

  closeEndingScreen() {
    document.getElementById('ending-screen')?.classList.remove('active');
  }

  openIronmanGameOverModal() {
    const st = this.engine.state;
    const html = `
      <div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;padding:12px;">
        <div style="font-size:3rem;color:#e74c3c;">💀</div>
        <h2 class="title-font" style="color:#ff7b72;">IRONMAN — ปาร์ตี้ผู้กล้าสิ้นชีพในเขาวงกต</h2>
        <p style="max-width:560px;line-height:1.65;color:#e6dcd8;">
          ปาร์ตี้ผู้กล้าเหล็กกล้าพ่ายแพ้ยกทีม ณ <strong>ชั้น B${st.floor}F</strong> บันทึกสายเลือดของโหมด Ironman จึงได้สิ้นสุดลงอย่างสมเกียรติ ณ บัดนี้
        </p>
        <div class="qa-summary-strip" style="width:100%;max-width:540px;">
          <div class="qa-stat-card"><div class="qa-stat-val">B${st.maxFloorReached}F</div><div class="qa-stat-lbl">ความลึกสูงสุด</div></div>
          <div class="qa-stat-card"><div class="qa-stat-val">${(st.stats?.monstersKilled || 0).toLocaleString()}</div><div class="qa-stat-lbl">อสูรที่สังหาร</div></div>
          <div class="qa-stat-card"><div class="qa-stat-val">${(st.stats?.tilesExplored || 0).toLocaleString()}</div><div class="qa-stat-lbl">ช่องที่สำรวจ</div></div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:6px;">
          <button class="btn btn-danger" id="im-new-run">🔥 เริ่มโหมด Ironman ใหม่</button>
          <button class="btn btn-gold" id="im-to-title">🏠 กลับสู่หน้าไตเติ้ล</button>
        </div>
      </div>
    `;
    this.showModal('💀 อนุสรณ์ผู้กล้าเหล็กกล้า (Ironman Fallen)', html, () => {
      document.getElementById('im-new-run').onclick = () => {
        this.closeModal();
        this.newGameIronman = true;
        this.engine.startNewAdventure({ ironman: true });
        window.AudioSys.sfx('levelup');
      };
      document.getElementById('im-to-title').onclick = () => {
        this.closeModal();
        this.showTitleScreen(false);
      };
    });
  }

  openHelpModal() {
    const html = `
      <div class="modal-grid-2">
        <div style="display:flex;flex-direction:column;gap:8px;font-size:0.85rem;line-height:1.55;">
          <h4 style="color:var(--gold-bright);">🧭 การควบคุมและสำรวจเขาวงกต (B1F–B6F)</h4>
          <div>• <strong>W / S หรือ ▲ / ▼:</strong> เดินหน้า / ถอยหลัง | <strong>Q / E:</strong> หันซ้าย/ขวา | <strong>A / D:</strong> ก้าวเฉียง</div>
          <div>• <strong>F / T / M:</strong> ค้นหา<strong>ประตูลับ [F]</strong> / <strong>คบเพลิง 3 โหมด [T]</strong> / <strong>ซูมเรดาร์ [M]</strong></div>
          <div>• <strong>I / J / B:</strong> กระเป๋าสัมภาระ [I] / ภารกิจ &amp; ความสำเร็จ [J] / สารานุกรม 4 หมวด [B]</div>
          <div>• <strong>Enter / Space:</strong> บันได / คุย NPC / สวิตช์ผนัง / แท่นกลไก / <strong>จุดภารกิจ (✨)</strong> / <strong>เงาบอส</strong></div>
          <h4 style="color:var(--gold-bright);margin-top:6px;">🌟 ระบบใหม่ v1.1: ทักษะเสริม, อาชีพรอง &amp; ชุดเซ็ต</h4>
          <div>• <strong>ทักษะเสริม (Sub-Skills):</strong> อัปเลเวลที่โรงแรมรับ <strong>+1 SP</strong> เพื่ออัปทักษะเสริม 8 แขนง (เช่น โล่แกร่ง, สัญชาตญาณกับดัก, เนตรประเมินค่า)</div>
          <div>• <strong>อาชีพรอง (Dual Class Lv.8+):</strong> เมื่อถึง Lv.8 ปลุกอาชีพรองในเมืองได้โดยไม่รีเซ็ตเลเวล ใช้สกิลรองและอุปกรณ์ของอาชีพรองได้!</div>
          <div>• <strong>ชุดเซ็ตอุปกรณ์ (5 เซ็ต) &amp; อาวุธสองมือ/ธนู:</strong> สวมใส่ครบ 2–3 ชิ้นเพื่อปลุกโบนัสเซ็ต และตรวจเงื่อนไขอาวุธของสกิลประจำอาชีพด้วย</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;font-size:0.85rem;line-height:1.55;">
          <h4 style="color:var(--gold-bright);">⚔️ ท่าประสานลับ, หีบ 3 ระดับ &amp; ประเมิน 5 ระดับ</h4>
          <div>• <strong>ท่าประสานลับ (6 ท่า):</strong> สั่งสกิลหรือเวทของอาชีพที่เข้าคู่กันในเทิร์นเดียวกันเพื่อปลดปล่อยท่าประสานทรงพลัง (ดูเบาะแสได้ในสารานุกรม [B])</div>
          <div>• <strong>เล็งทำลายชิ้นส่วน (🎯) &amp; โรงหลอมอสูร:</strong> เจาะเกราะบอสและอสูรเพื่อดรอปวัตถุดิบหลอมศาสตราแรร์ที่โรงหลอมคนแคระ</div>
          <div>• <strong>หีบ 3 ระดับ &amp; ประเมินไอเทม 5 ระดับ:</strong> หีบชั้นลึกมีกลไกยากขึ้น ไอเทมปริศนา (?) ต้องส่องประเมินก่อนสวมใส่ (Bishop Lv. สูงช่วยส่องฟรี!)</div>
          <div>• <strong>ขยายกระเป๋า &amp; ชั้นลับ B6F:</strong> ทำภารกิจกิลด์เพื่อขยายกระเป๋าจาก 40 สูงสุด <strong>76 ช่อง</strong> และพิชิต B5F เพื่อปลดล็อก<strong>ห้วงเหวลับ B6F</strong></div>
          <div>• <strong>โหมด Ironman (💀):</strong> เปิดได้ที่หน้าไตเติ้ล — ใช้ Auto-Save ช่องเดียว ห้ามเซฟแยก หากพ่ายแพ้ยกทีมบันทึกจะสิ้นสุดทันที!</div>
        </div>
      </div>
    `;
    this.showModal('📖 คู่มือนักผจญภัยแห่งดาบและมนตรา (Sword & Magic Guide v1.1)', html);
  }

  // ==========================================================================
  // CINEMATIC START TITLE SCREEN & SAVE / LOAD SLOT MANAGER
  // ==========================================================================
  openOptionsModal() {
    const isSoundOn = !!window.AudioSys?.enabled;
    const html = `
      <div class="options-modal-wrap">
        <div class="options-modal-hint">จัดการข้อมูลอ้างอิง การตั้งค่าเสียง คู่มือการเล่น และเมนูระบบของเกม</div>
        <div class="options-modal-list">
          <button type="button" class="option-menu-card" id="opt-btn-compendium">
            <span class="option-card-icon opt-icon-arcane">${buildSvgIcon('book')}</span>
            <span class="option-card-info">
              <span class="option-card-title">สารานุกรม (Compendium) <span class="opt-kbd">[B]</span></span>
              <span class="option-card-desc">ดูข้อมูลอสูร ศาสตรา ชุดเซ็ตอุปกรณ์ และเบาะแสท่าประสานลับ</span>
            </span>
            <span class="option-card-arrow">▶</span>
          </button>
          <button type="button" class="option-menu-card" id="opt-btn-sound">
            <span class="option-card-icon opt-icon-sound" id="opt-sound-icon">${isSoundOn ? '🔊' : '🔇'}</span>
            <span class="option-card-info">
              <span class="option-card-title">เสียงประกอบและดนตรี (Sound &amp; BGM)</span>
              <span class="option-card-desc">คลิกเพื่อสลับเปิดหรือปิดเสียงดนตรีและเอฟเฟกต์ทั้งหมด</span>
            </span>
            <span class="option-sound-pill ${isSoundOn ? 'is-on' : 'is-off'}" id="opt-sound-badge">${isSoundOn ? 'เปิดอยู่' : 'ปิดอยู่'}</span>
          </button>
          <button type="button" class="option-menu-card" id="opt-btn-help">
            <span class="option-card-icon opt-icon-gold">${buildSvgIcon('help')}</span>
            <span class="option-card-info">
              <span class="option-card-title">คู่มือนักผจญภัย (Guide)</span>
              <span class="option-card-desc">สรุปการควบคุม ระบบทักษะเสริม อาชีพรอง หีบสมบัติ และกลไกดันเจี้ยน</span>
            </span>
            <span class="option-card-arrow">▶</span>
          </button>
          <button type="button" class="option-menu-card opt-card-danger" id="opt-btn-title">
            <span class="option-card-icon opt-icon-home">${buildSvgIcon('home')}</span>
            <span class="option-card-info">
              <span class="option-card-title">กลับสู่หน้าหลัก (Title Screen)</span>
              <span class="option-card-desc">บันทึกเกมอัตโนมัติทันที แล้วกลับไปยังหน้าจอไตเติ้ลหลัก</span>
            </span>
            <span class="option-card-arrow">▶</span>
          </button>
        </div>
      </div>
    `;
    this.showModal('⚙️ ตัวเลือกและเมนูระบบ (Option)', html, (body) => {
      body.querySelector('#opt-btn-compendium')?.addEventListener('click', () => {
        window.AudioSys.sfx('click');
        this.openCompendiumModal();
      });
      body.querySelector('#opt-btn-sound')?.addEventListener('click', () => {
        const on = window.AudioSys.toggle();
        this.syncSoundButtons(on);
        if (on) window.AudioSys.sfx('click');
      });
      body.querySelector('#opt-btn-help')?.addEventListener('click', () => {
        window.AudioSys.sfx('click');
        this.openHelpModal();
      });
      body.querySelector('#opt-btn-title')?.addEventListener('click', () => {
        window.AudioSys.sfx('click');
        if (this.engine.sessionActive) {
          this.engine.autoSave('กลับสู่หน้าหลัก');
        }
        this.closeModal();
        this.showTitleScreen(false);
      });
    });
  }

  syncSoundButtons(on) {
    const label = on ? '🔊 เสียง: เปิด' : '🔇 เสียง: ปิด';
    const b1 = document.getElementById('btn-sound');
    const b2 = document.getElementById('btn-title-sound');
    if (b1) b1.textContent = label;
    if (b2) b2.textContent = label;
    const optIcon = document.getElementById('opt-sound-icon');
    const optBadge = document.getElementById('opt-sound-badge');
    if (optIcon) optIcon.textContent = on ? '🔊' : '🔇';
    if (optBadge) {
      optBadge.textContent = on ? 'เปิดอยู่' : 'ปิดอยู่';
      optBadge.classList.toggle('is-on', !!on);
      optBadge.classList.toggle('is-off', !on);
    }
  }

  flashAutoSaveIndicator(meta) {
    const pill = document.getElementById('autosave-pill');
    if (!pill) return;
    const d = new Date(meta?.savedAt || Date.now());
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    const ss = String(d.getSeconds()).padStart(2, '0');
    pill.textContent = `🔄 Auto-Save ${hh}:${mm}:${ss}`;
    pill.title = `บันทึกล่าสุด: ${meta?.reason || 'อัตโนมัติ'} (${hh}:${mm}:${ss})`;
    pill.classList.add('saved-flash');
    if (this.autoSaveFlashTimer) clearTimeout(this.autoSaveFlashTimer);
    this.autoSaveFlashTimer = setTimeout(() => {
      pill.classList.remove('saved-flash');
    }, 1100);
  }

  formatSaveTimestamp(ts) {
    if (!ts) return 'ไม่ระบุเวลา';
    try {
      const d = new Date(ts);
      const dateStr = d.toLocaleDateString('th-TH', { day: '2-digit', month: 'short', year: 'numeric' });
      const timeStr = d.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      return `${dateStr} • ${timeStr}`;
    } catch (_) {
      return 'บันทึกแล้ว';
    }
  }

  formatRelativeTime(ts) {
    if (!ts) return '';
    const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 15) return 'เมื่อสักครู่นี้';
    if (diffSec < 60) return `${diffSec} วินาทีที่แล้ว`;
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin} นาทีที่แล้ว`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr} ชั่วโมงที่แล้ว`;
    const diffDay = Math.floor(diffHr / 24);
    return `${diffDay} วันที่แล้ว`;
  }

  initTitleFx() {
    this.titleParticles = [];
    for (let i = 0; i < 52; i++) {
      this.titleParticles.push({
        x: Math.random(),
        y: Math.random(),
        r: 1.0 + Math.random() * 2.4,
        vx: (Math.random() - 0.5) * 0.00045,
        vy: -0.00035 - Math.random() * 0.00085,
        phase: Math.random() * Math.PI * 2,
        speed: 0.02 + Math.random() * 0.03,
        arcane: i % 4 === 0
      });
    }
  }

  renderTitleFxCanvas() {
    const cvs = document.getElementById('title-fx-canvas');
    if (!cvs) return;
    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 720;
    if (cvs.width !== w || cvs.height !== h) {
      cvs.width = w;
      cvs.height = h;
    }
    const ctx = cvs.getContext('2d');
    ctx.clearRect(0, 0, w, h);

    for (const p of this.titleParticles) {
      p.x += p.vx + Math.sin(p.phase) * 0.00022;
      p.y += p.vy;
      p.phase += p.speed;
      if (p.y < -0.03) {
        p.y = 1.03;
        p.x = Math.random();
      }
      if (p.x < -0.03) p.x = 1.03;
      if (p.x > 1.03) p.x = -0.03;

      const px = p.x * w;
      const py = p.y * h;
      const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(p.phase));

      const grad = ctx.createRadialGradient(px, py, 0, px, py, p.r * 4.2);
      if (p.arcane) {
        grad.addColorStop(0, `rgba(148, 226, 255, ${alpha})`);
        grad.addColorStop(0.45, `rgba(74, 168, 235, ${alpha * 0.55})`);
        grad.addColorStop(1, 'rgba(20, 60, 120, 0)');
      } else {
        grad.addColorStop(0, `rgba(255, 243, 196, ${alpha})`);
        grad.addColorStop(0.45, `rgba(230, 180, 76, ${alpha * 0.58})`);
        grad.addColorStop(1, 'rgba(120, 72, 12, 0)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, p.r * 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  setTitleMenuOpen(open) {
    this.titleMenuOpen = !!open;
    const el = document.getElementById('title-screen');
    if (!el) return;
    el.classList.toggle('menu-open', this.titleMenuOpen);
    el.classList.toggle('splash-mode', !this.titleMenuOpen);
  }

  revealTitleMenu() {
    if (this.titleMenuOpen) return;
    window.AudioSys.sfx('click');
    this.setTitleMenuOpen(true);
  }

  syncIronmanToggleUI() {
    const chk = document.getElementById('chk-title-ironman');
    if (chk) chk.checked = !!this.newGameIronman;
    const pill = document.getElementById('title-new-ironman-pill');
    if (pill) pill.style.display = this.newGameIronman ? 'inline-block' : 'none';
    const newSub = document.getElementById('title-new-sub');
    if (newSub) {
      newSub.textContent = this.newGameIronman
        ? 'เริ่มใหม่ในโหมด Ironman (เซฟช่องเดียว แพ้ยกทีมจบเกม!)'
        : 'เริ่มการผจญภัยครั้งใหม่';
    }
  }

  showTitleScreen(initial = false) {
    const el = document.getElementById('title-screen');
    if (!el) return;
    this.titleActive = true;
    el.classList.remove('closing');
    el.classList.add('active');
    this.setTitleMenuOpen(!initial);
    this.syncIronmanToggleUI();
    if (!initial) {
      window.AudioSys.playBGM('town');
    }
    this.refreshTitleScreenState();
  }

  hideTitleScreen() {
    const el = document.getElementById('title-screen');
    if (!el) {
      this.titleActive = false;
      return;
    }
    el.classList.add('closing');
    this.titleActive = false;
    if (this.engine && this.engine.state) {
      this.renderer.render(this.engine.state);
    }
    setTimeout(() => {
      if (!this.titleActive) {
        el.classList.remove('active', 'closing');
      }
    }, 420);
  }

  refreshTitleScreenState() {
    const sum = this.engine.getAllSavesSummary();
    const contBtn = document.getElementById('btn-title-continue');
    const newBtn = document.getElementById('btn-title-new');
    const loadBtn = document.getElementById('btn-title-load');
    const contSub = document.getElementById('title-continue-sub');
    const previewBox = document.getElementById('title-continue-preview');
    const loadBadge = document.getElementById('title-load-badge');

    if (loadBadge) {
      const manualUsed = sum.slots.filter(s => s.exists).length;
      loadBadge.textContent = sum.hasAnySave
        ? `${sum.autoSave.exists ? 'Auto + ' : ''}${manualUsed}/3 Slots`
        : 'ยังไม่มีข้อมูลเซฟ';
    }
    if (loadBtn) {
      loadBtn.disabled = !sum.hasAnySave;
    }

    if (sum.latestSave && sum.latestSave.exists && sum.latestSave.meta) {
      const m = sum.latestSave.meta;
      const isAuto = sum.latestSave.slotType === 'auto';
      const srcLabel = isAuto ? '🔄 AUTO-SAVE ล่าสุด' : `💾 ${sum.latestSave.label.toUpperCase()}`;
      const rel = this.formatRelativeTime(m.savedAt);

      if (contBtn) {
        contBtn.disabled = false;
        contBtn.classList.add('primary-cta');
      }
      if (newBtn) newBtn.classList.remove('primary-cta');
      if (contSub) {
        contSub.textContent = `${isAuto ? 'Auto-Save ล่าสุด' : sum.latestSave.label}${rel ? ` • ${rel}` : ''}`;
      }
      if (previewBox) {
        const avatarsHtml = (m.partyPreview || []).slice(0, 6).map(h => {
          const cls = window.GAME_DATA.classes[h.classId];
          const fallback = cls ? cls.portrait : 'assets/hero_fighter.png';
          const ko = (h.hp <= 0 || h.status === 'DEAD' || h.status === 'ASH');
          return `<img class="tm-mini-avatar ${ko ? 'ko' : ''}" src="${h.portrait || fallback}" onerror="this.onerror=null;this.src='${fallback}'" title="${h.name} (Lv.${h.level})">`;
        }).join('');

        const maxLv = Math.max(1, ...(m.partyPreview || []).map(p => p.level || 1));
        previewBox.style.display = 'flex';
        previewBox.innerHTML = `
          <div class="tm-party-avatars">${avatarsHtml}</div>
          <div class="tm-preview-meta">
            <span class="tm-source-tag ${isAuto ? '' : 'manual'}">${srcLabel}</span>
            <span>${m.locationText}</span>
            <span style="color:var(--gold-bright);">Lv.${maxLv} • ลึกสุด B${m.maxFloorReached}F</span>
            <span style="color:#f7dc6f;">💰 ${(m.gold || 0).toLocaleString()} G</span>
          </div>
        `;
      }
    } else {
      if (contBtn) {
        contBtn.disabled = true;
        contBtn.classList.remove('primary-cta');
      }
      if (newBtn) newBtn.classList.add('primary-cta');
      if (contSub) {
        contSub.textContent = 'ยังไม่มีข้อมูลเซฟ';
      }
      if (previewBox) {
        previewBox.style.display = 'none';
        previewBox.innerHTML = '';
      }
    }
  }

  handleTitleContinue() {
    const ok = this.engine.continueLastAdventure();
    if (!ok) {
      window.AudioSys.sfx('bump');
      this.refreshTitleScreenState();
      return;
    }
    window.AudioSys.sfx('secret');
    this.hideTitleScreen();
  }

  handleStartNewAdventureFlow(fromTitle = false) {
    const sum = this.engine.getAllSavesSummary();
    if (!sum.autoSave.exists && !this.engine.sessionActive && !this.newGameIronman) {
      this.engine.startNewAdventure({ ironman: false });
      window.AudioSys.sfx('levelup');
      this.hideTitleScreen();
      return;
    }

    const manualCount = sum.slots.filter(s => s.exists).length;
    const html = `
      <div style="display:flex;flex-direction:column;gap:12px;padding:6px 4px;">
        <div style="background:rgba(92,31,31,0.28);border:1px solid #a93226;border-radius:8px;padding:12px 14px;line-height:1.65;font-size:0.88rem;">
          <div style="font-weight:700;color:#fadbd8;font-size:0.98rem;margin-bottom:4px;">⚠️ ยืนยันการเริ่มการผจญภัยครั้งใหม่ตั้งแต่ต้น (Start from Beginning)</div>
          <div>• ปาร์ตี้ใหม่จะเริ่มต้นที่ <strong>Lv.1 ณ ปราการอัลเดนการ์ด</strong> พร้อมทองเริ่มต้น <strong>250 G</strong></div>
          <div>• ช่อง <strong>🔄 Auto-Save</strong> จะถูกเขียนทับด้วยความคืบหน้าของการเดินทางครั้งใหม่ทันที</div>
          <div style="color:#abebc6;">• ช่องบันทึกด้วยตนเอง <strong>💾 Manual Save Slots 1–3</strong> (ปัจจุบันบันทึกไว้ ${manualCount}/3 ช่อง) <strong>จะยังคงปลอดภัย ไม่ถูกลบ!</strong></div>
        </div>
        <label class="ironman-switch-label" style="background:rgba(120,24,24,0.22);border:1px solid #7b241c;padding:10px 12px;border-radius:8px;">
          <input type="checkbox" id="chk-modal-ironman" ${this.newGameIronman ? 'checked' : ''}>
          <span class="ironman-slider"></span>
          <span class="ironman-txt">
            <strong>💀 เปิดโหมดผู้กล้าเหล็กกล้า (Ironman Mode)</strong>
            <small>เซฟอัตโนมัติช่องเดียว ห้ามเซฟแยก หากปาร์ตี้พ่ายแพ้ยกทีมจะจบทันที</small>
          </span>
        </label>
        <div style="display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;">
          <button class="btn" id="confirm-new-cancel">ยกเลิก</button>
          ${!fromTitle && !this.engine.state?.ironman ? '<button class="btn btn-gold" id="confirm-new-save-first">💾 ไปหน้าเซฟเก็บไว้ก่อน</button>' : ''}
          <button class="btn btn-danger" id="confirm-new-go">🕯️ เริ่มการผจญภัยครั้งใหม่ทันที</button>
        </div>
      </div>
    `;

    this.showModal('🕯️ เริ่มการผจญภัยครั้งใหม่ (Start from Beginning)', html, () => {
      document.getElementById('chk-modal-ironman')?.addEventListener('change', (e) => {
        this.newGameIronman = !!e.target.checked;
        this.syncIronmanToggleUI();
      });
      document.getElementById('confirm-new-cancel')?.addEventListener('click', () => this.closeModal());
      document.getElementById('confirm-new-save-first')?.addEventListener('click', () => {
        this.openSaveLoadModal('save', { fromTitle: false });
      });
      document.getElementById('confirm-new-go')?.addEventListener('click', () => {
        this.closeModal();
        this.engine.startNewAdventure({ ironman: !!this.newGameIronman });
        window.AudioSys.sfx('levelup');
        this.hideTitleScreen();
      });
    });
  }

  renderSlotCardHtml(rec, mode, latestKey, slotNum = 0) {
    const isAuto = rec.slotType === 'auto';
    const isLatest = rec.exists && latestKey && rec.key === latestKey;

    if (!rec.exists || !rec.meta) {
      return `
        <div class="save-slot-card slot-manual slot-empty">
          <div class="slot-top-row">
            <div class="slot-title-group">
              <span class="slot-badge">💾 MANUAL SLOT ${slotNum}</span>
              <span style="color:var(--text-muted);font-size:0.82rem;">— ช่องบันทึกว่างเปล่า —</span>
            </div>
          </div>
          <div class="slot-bottom-row">
            <span class="slot-reason-txt">สามารถบันทึกความคืบหน้าปัจจุบันเก็บแยกไว้ในช่องนี้ได้</span>
            <div class="slot-actions">
              ${mode === 'save'
                ? `<button class="btn btn-gold" data-save-slot="${slotNum}">💾 บันทึกลง Slot ${slotNum}</button>`
                : `<button class="btn" disabled>ไม่มีข้อมูลเซฟ</button>`}
            </div>
          </div>
        </div>
      `;
    }

    const m = rec.meta;
    const rel = this.formatRelativeTime(m.savedAt);
    const fullTime = this.formatSaveTimestamp(m.savedAt);
    const heroesHtml = (m.partyPreview || []).slice(0, 6).map(h => {
      const cls = window.GAME_DATA.classes[h.classId];
      const fallback = cls ? cls.portrait : 'assets/hero_fighter.png';
      const ko = (h.hp <= 0 || h.status === 'DEAD' || h.status === 'ASH');
      return `
        <div class="slot-hero-chip ${ko ? 'ko' : ''}">
          <img src="${h.portrait || fallback}" onerror="this.onerror=null;this.src='${fallback}'" alt="${h.name}">
          <div class="slot-hero-txt">
            <div class="slot-hero-name">${h.name}</div>
            <div class="slot-hero-sub">${cls ? cls.short : 'HERO'} Lv.${h.level}</div>
          </div>
        </div>
      `;
    }).join('');

    let actionsHtml = '';
    if (mode === 'save' && !isAuto) {
      if (this.confirmOverwriteSlot === slotNum) {
        actionsHtml += `
          <span style="font-size:0.76rem;color:#fce8b2;">บันทึกทับ Slot ${slotNum}?</span>
          <button class="btn btn-gold" data-confirm-save="${slotNum}">✅ ยืนยันทับ</button>
          <button class="btn" data-cancel-confirm="1">ยกเลิก</button>
        `;
      } else if (this.confirmDeleteSlot === slotNum) {
        actionsHtml += `
          <span style="font-size:0.76rem;color:#fadbd8;">ลบข้อมูล Slot ${slotNum}?</span>
          <button class="btn btn-danger" data-confirm-del="${slotNum}">🗑️ ยืนยันลบ</button>
          <button class="btn" data-cancel-confirm="1">ยกเลิก</button>
        `;
      } else {
        actionsHtml += `
          <button class="btn btn-gold" data-ask-overwrite="${slotNum}">💾 บันทึกทับ Slot ${slotNum}</button>
          <button class="btn" data-load-slot="${slotNum}">📂 โหลด</button>
          <button class="btn btn-danger" style="padding:6px 9px;" data-ask-del="${slotNum}" title="ลบเซฟช่องนี้">🗑️</button>
        `;
      }
    } else {
      if (!isAuto && this.confirmDeleteSlot === slotNum) {
        actionsHtml += `
          <span style="font-size:0.76rem;color:#fadbd8;">ลบข้อมูล Slot ${slotNum}?</span>
          <button class="btn btn-danger" data-confirm-del="${slotNum}">🗑️ ยืนยันลบ</button>
          <button class="btn" data-cancel-confirm="1">ยกเลิก</button>
        `;
      } else {
        if (isAuto) {
          actionsHtml += `<button class="btn btn-gold" data-load-auto="1">📂 โหลด Auto-Save</button>`;
        } else {
          actionsHtml += `
            <button class="btn btn-gold" data-load-slot="${slotNum}">📂 โหลด Slot ${slotNum}</button>
            <button class="btn btn-danger" style="padding:6px 9px;" data-ask-del="${slotNum}" title="ลบเซฟช่องนี้">🗑️</button>
          `;
        }
      }
    }

    return `
      <div class="save-slot-card ${isAuto ? 'slot-auto' : 'slot-manual occupied'}">
        <div class="slot-top-row">
          <div class="slot-title-group">
            <span class="slot-badge ${isAuto ? 'auto' : ''}">${isAuto ? '🔄 AUTO-SAVE (อัตโนมัติ)' : `💾 MANUAL SLOT ${slotNum}`}</span>
            ${m.ironman ? '<span class="slot-latest-tag" style="background:rgba(160,28,28,0.65);border-color:#e74c3c;color:#ffd6d2;">💀 IRONMAN</span>' : ''}
            ${isLatest ? '<span class="slot-latest-tag">🌟 ล่าสุด</span>' : ''}
            ${m.victoryAchieved ? '<span class="slot-latest-tag">👑 พิชิตมาลาคอร์</span>' : ''}
            ${m.secretBossDefeated ? '<span class="slot-latest-tag" style="border-color:#bb8fce;color:#f4d8ff;">🌌 พิชิต B6F</span>' : ''}
          </div>
          <span class="slot-time-txt">🕒 ${fullTime}${rel ? ` (${rel})` : ''}</span>
        </div>
        <div class="slot-meta-strip">
          <span class="slot-meta-chip">${m.locationText}</span>
          <span class="slot-meta-chip" style="color:var(--gold-bright);">🧭 ลึกสุด B${m.maxFloorReached}F</span>
          <span class="slot-meta-chip" style="color:#f7dc6f;">💰 ${(m.gold || 0).toLocaleString()} G</span>
          <span class="slot-meta-chip">📜 เควสต์ ${m.questsDone || 0} • 🏅 ความสำเร็จ ${m.achUnlocked || 0}</span>
        </div>
        <div class="slot-party-strip">${heroesHtml}</div>
        <div class="slot-bottom-row">
          <span class="slot-reason-txt">📌 สาเหตุที่บันทึก: ${m.reason || (isAuto ? 'บันทึกอัตโนมัติ' : `Slot ${slotNum}`)}</span>
          <div class="slot-actions">${actionsHtml}</div>
        </div>
      </div>
    `;
  }

  openSaveLoadModal(initialTab = 'save', opts = {}) {
    this.saveModalFromTitle = !!opts.fromTitle;
    this.saveModalTab = this.saveModalFromTitle ? 'load' : (initialTab === 'load' ? 'load' : 'save');
    this.confirmOverwriteSlot = null;
    this.confirmDeleteSlot = null;

    const render = () => {
      const sum = this.engine.getAllSavesSummary();
      const latestKey = sum.latestSave ? sum.latestSave.key : null;
      const mode = this.saveModalTab;

      const tabsHtml = this.saveModalFromTitle
        ? ''
        : `
          <div class="tab-bar">
            <button class="btn ${mode === 'save' ? 'btn-gold' : ''}" id="sl-tab-save">💾 บันทึกเกมด้วยตนเอง (3 Slots)</button>
            <button class="btn ${mode === 'load' ? 'btn-gold' : ''}" id="sl-tab-load">📂 โหลดข้อมูลเซฟ (Auto + 3 Slots)</button>
          </div>
        `;

      const isIronmanActive = !this.saveModalFromTitle && !!this.engine.state?.ironman;
      const infoText = (mode === 'save' && isIronmanActive)
        ? '💀 <strong>กำลังอยู่ในโหมดผู้กล้าเหล็กกล้า (Ironman Mode):</strong> ระบบล็อกการบันทึกแยกช่อง (Manual Slot 1–3) และใช้ <strong>Auto-Save ช่องเดียว</strong>โดยอัตโนมัติเท่านั้น!'
        : (mode === 'save'
            ? '🔄 <strong>ระบบ Auto-Save ทำงานอัตโนมัติอยู่เสมอ!</strong> คุณสามารถใช้ <strong>Manual Slot 1–3</strong> ด้านล่างเพื่อแยกเซฟสำรองก่อนสู้บอสหรือลองทางเลือกสำคัญได้ตามต้องการ'
            : '📂 เลือกโหลดข้อมูลจาก <strong>Auto-Save ล่าสุด</strong> หรือจาก <strong>Manual Save Slot 1–3</strong> ที่บันทึกไว้ได้เลย');

      let slotsHtml = '';
      if (mode === 'load' || isIronmanActive) {
        if (sum.autoSave.exists) {
          slotsHtml += this.renderSlotCardHtml(sum.autoSave, 'load', latestKey, 0);
        } else {
          slotsHtml += `
            <div class="save-slot-card slot-auto slot-empty">
              <div class="slot-top-row">
                <span class="slot-badge auto">🔄 AUTO-SAVE (อัตโนมัติ)</span>
                <span style="color:var(--text-muted);font-size:0.8rem;">— ยังไม่มีข้อมูล Auto-Save —</span>
              </div>
            </div>
          `;
        }
      }

      if (!(mode === 'save' && isIronmanActive)) {
        sum.slots.forEach((slotRec, idx) => {
          slotsHtml += this.renderSlotCardHtml(slotRec, mode, latestKey, idx + 1);
        });
      }

      const html = `
        ${tabsHtml}
        <div class="save-info-banner">
          <span>${infoText}</span>
          ${!this.saveModalFromTitle && mode === 'save' && sum.autoSave.exists
            ? `<span style="font-size:0.76rem;color:#9df7c4;">Auto-Save ล่าสุด: ${this.formatRelativeTime(sum.autoSave.meta?.savedAt)}</span>`
            : ''}
        </div>
        <div class="save-slot-list">${slotsHtml}</div>
      `;

      const modalTitle = this.saveModalFromTitle
        ? '📂 โหลดข้อมูลการผจญภัย (Load Adventure Save)'
        : (mode === 'save' ? '💾 บันทึกการผจญภัย (Manual Save — 3 Slots)' : '📂 โหลดข้อมูลเซฟ (Auto-Save &amp; 3 Manual Slots)');

      this.showModal(modalTitle, html, (body) => {
        body.querySelector('#sl-tab-save')?.addEventListener('click', () => {
          window.AudioSys.sfx('click');
          this.saveModalTab = 'save';
          this.confirmOverwriteSlot = null;
          this.confirmDeleteSlot = null;
          render();
        });
        body.querySelector('#sl-tab-load')?.addEventListener('click', () => {
          window.AudioSys.sfx('click');
          this.saveModalTab = 'load';
          this.confirmOverwriteSlot = null;
          this.confirmDeleteSlot = null;
          render();
        });

        body.querySelectorAll('[data-save-slot]').forEach(b => {
          b.addEventListener('click', () => {
            const num = parseInt(b.getAttribute('data-save-slot'), 10);
            if (this.engine.saveToSlot(num)) {
              window.AudioSys.sfx('levelup');
              this.refreshTitleScreenState();
              render();
            }
          });
        });

        body.querySelectorAll('[data-ask-overwrite]').forEach(b => {
          b.addEventListener('click', () => {
            window.AudioSys.sfx('click');
            this.confirmOverwriteSlot = parseInt(b.getAttribute('data-ask-overwrite'), 10);
            this.confirmDeleteSlot = null;
            render();
          });
        });

        body.querySelectorAll('[data-confirm-save]').forEach(b => {
          b.addEventListener('click', () => {
            const num = parseInt(b.getAttribute('data-confirm-save'), 10);
            this.confirmOverwriteSlot = null;
            if (this.engine.saveToSlot(num)) {
              window.AudioSys.sfx('levelup');
              this.refreshTitleScreenState();
              render();
            }
          });
        });

        body.querySelectorAll('[data-ask-del]').forEach(b => {
          b.addEventListener('click', () => {
            window.AudioSys.sfx('click');
            this.confirmDeleteSlot = parseInt(b.getAttribute('data-ask-del'), 10);
            this.confirmOverwriteSlot = null;
            render();
          });
        });

        body.querySelectorAll('[data-confirm-del]').forEach(b => {
          b.addEventListener('click', () => {
            const num = parseInt(b.getAttribute('data-confirm-del'), 10);
            this.confirmDeleteSlot = null;
            this.engine.deleteSlot(num);
            window.AudioSys.sfx('click');
            this.refreshTitleScreenState();
            render();
          });
        });

        body.querySelectorAll('[data-cancel-confirm]').forEach(b => {
          b.addEventListener('click', () => {
            window.AudioSys.sfx('click');
            this.confirmOverwriteSlot = null;
            this.confirmDeleteSlot = null;
            render();
          });
        });

        body.querySelector('[data-load-auto]')?.addEventListener('click', () => {
          if (this.engine.loadAutoSave()) {
            window.AudioSys.sfx('secret');
            this.closeModal();
            if (this.titleActive) this.hideTitleScreen();
          }
        });

        body.querySelectorAll('[data-load-slot]').forEach(b => {
          b.addEventListener('click', () => {
            const num = parseInt(b.getAttribute('data-load-slot'), 10);
            if (this.engine.loadFromSlot(num)) {
              window.AudioSys.sfx('secret');
              this.closeModal();
              if (this.titleActive) this.hideTitleScreen();
            }
          });
        });
      });
    };

    render();
  }

  getWeaponVfxCategoryLabel(itemId) {
    const spec = this.engine.getHeroWeaponVfxSpec({ equip: { weapon: { id: itemId } } });
    const labelMap = {
      slash: '🗡️ คมดาบฟาดฟัน',
      heavy_slash: '🪓 ศาสตราหนักผ่าเกราะ',
      twin_slash: '⚔️ ดาบคู่กากบาท',
      pierce: '🔱 แทงทะลวงจุดตาย',
      blunt: '🔨 ค้อน/คฑากระแทกคลื่นพลัง',
      arrow: '🏹 ศรธนูพุ่งปักเป้า',
      chakram: '🌀 กงจักรเงาหมุนสังหาร'
    };
    return labelMap[spec.type] || '🗡️ คมดาบฟาดฟัน';
  }

  openCompendiumModal(initialTab = null) {
    if (initialTab) {
      this.compendiumTab = initialTab;
      this.compendiumFilter = 'all';
    }

    const render = () => {
      const st = this.engine.state || {};
      const seenMonsters = st.seenMonsters || {};
      const discoveredItems = st.discoveredItems || {};

      const allMonsters = Object.values(window.GAME_DATA.monsters || {});
      const allItems = Object.values(window.GAME_DATA.items || {});

      const seenCount = allMonsters.filter(m => !!seenMonsters[m.id]).length;
      const totalKills = Object.values(seenMonsters).reduce((s, r) => s + (r?.killed || 0), 0);
      const discItemCount = allItems.filter(it => !!discoveredItems[it.id]).length;

      const mPct = Math.round((seenCount / Math.max(1, allMonsters.length)) * 100);
      const iPct = Math.round((discItemCount / Math.max(1, allItems.length)) * 100);

      let filterBarHtml = '';
      let cardsHtml = '';

      const allSets = Object.values(window.GAME_DATA.equipmentSets || {});
      const allCombos = window.GAME_DATA.secretCombos || [];
      const discoveredCombos = st.discoveredCombos || {};
      const discComboCount = allCombos.filter(cb => !!discoveredCombos[cb.id]).length;

      if (this.compendiumTab === 'bestiary') {
        const filters = [
          { id: 'all', label: `ทั้งหมด (${allMonsters.length})` },
          { id: 'f1', label: 'ชั้น B1F' },
          { id: 'f2', label: 'ชั้น B2F' },
          { id: 'f3', label: 'ชั้น B3F' },
          { id: 'f4', label: 'ชั้น B4F' },
          { id: 'f5', label: 'ชั้น B5F' },
          { id: 'f6', label: 'ชั้น B6F' },
          { id: 'boss', label: '👑 บอสประจำชั้น' }
        ];
        if (!filters.some(f => f.id === this.compendiumFilter)) this.compendiumFilter = 'all';

        filterBarHtml = filters.map(f => `
          <button class="btn ${this.compendiumFilter === f.id ? 'btn-gold' : ''}" style="padding:4px 10px;font-size:0.82rem;" data-cfilter="${f.id}">${f.label}</button>
        `).join('');

        const filtered = allMonsters.filter(m => {
          if (this.compendiumFilter === 'boss') return !!m.boss;
          if (this.compendiumFilter.startsWith('f')) {
            const tier = parseInt(this.compendiumFilter.slice(1), 10);
            return (m.lootTier || 1) === tier;
          }
          return true;
        });

        cardsHtml = filtered.map(m => {
          const rec = seenMonsters[m.id];
          const isSeen = !!rec;
          const tier = m.lootTier || 1;
          const fbArt = m.fallbackArt || 'assets/slime.png';

          if (!isSeen) {
            return `
              <div class="compendium-card undiscovered">
                <div class="bestiary-thumb-box">
                  <img class="unseen-silhouette" src="${m.art}" onerror="this.onerror=null;this.src='${fbArt}'" alt="???">
                </div>
                <div class="compendium-info">
                  <div class="compendium-title">??? อสูรปริศนา</div>
                  <div class="compendium-badges">
                    <span class="comp-pill">ถิ่นอาศัย: ชั้น B${tier}F</span>
                    ${m.boss ? '<span class="comp-pill boss">👑 บอส</span>' : ''}
                  </div>
                  <div class="compendium-sub-line">ออกสำรวจและเผชิญหน้าในเขาวงกตชั้น B${tier}F เพื่อบันทึกข้อมูลลงสารานุกรม</div>
                </div>
              </div>
            `;
          }

          const pb = m.partBreak;
          const pbDropName = pb?.dropItem ? (window.GAME_DATA.items[pb.dropItem]?.name || pb.dropItem) : '';
          return `
            <div class="compendium-card discovered ${m.boss ? 'boss-entry' : ''}">
              <div class="bestiary-thumb-box">
                <img src="${m.art}" onerror="this.onerror=null;this.src='${fbArt}'" alt="${this.escapeHtml(m.name)}">
              </div>
              <div class="compendium-info">
                <div class="compendium-title">${m.boss ? '👑 ' : ''}${this.escapeHtml(m.name)}</div>
                <div class="compendium-badges">
                  <span class="comp-pill">ชั้น B${tier}F</span>
                  <span class="comp-pill">${m.row === 'back' ? '🏹 แถวหลัง' : '🛡️ แถวหน้า'}</span>
                  ${m.undead ? '<span class="comp-pill undead">💀 Undead</span>' : ''}
                  ${m.boss ? '<span class="comp-pill boss">Boss</span>' : ''}
                  <span class="comp-pill" style="color:#a3f7c4;border-color:#2e7d5b;">พบ ${rec.seen} • กำจัด ${rec.killed}</span>
                </div>
                <div class="compendium-stats-line">
                  HP <strong>${m.hp}</strong> | AC <strong>${m.ac}</strong> | ATK <strong>${m.atk}</strong> | EXP <strong>${m.exp}</strong> | 💰 <strong>${m.gold} G</strong>
                </div>
                ${m.special ? `<div class="compendium-sub-line">⚡ <strong>ท่าพิเศษ:</strong> ${this.escapeHtml(m.special.msg)}</div>` : ''}
                ${pb ? `<div class="compendium-sub-line" style="color:#ffd584;">🎯 <strong>จุดอ่อนทำลายได้:</strong> ${this.escapeHtml(pb.name)} (HP ${pb.hp}) → ดรอป [${this.escapeHtml(pbDropName)}]</div>` : ''}
                ${m.rareDrop?.itemId ? `<div class="compendium-sub-line" style="color:#b8e6ff;">💎 <strong>แรร์ดรอป:</strong> ${this.escapeHtml(window.GAME_DATA.items[m.rareDrop.itemId]?.name || m.rareDrop.itemId)} (${Math.round((m.rareDrop.chance || 0) * 100)}%)</div>` : ''}
              </div>
            </div>
          `;
        }).join('');
      } else if (this.compendiumTab === 'items') {
        const filters = [
          { id: 'all', label: `ทั้งหมด (${allItems.length})` },
          { id: 'weapon', label: '⚔️ อาวุธ' },
          { id: 'defense', label: '🛡️ เกราะ & โล่' },
          { id: 'relic', label: '💍 เครื่องราง' },
          { id: 'consumable', label: '🧪 ยา & ม้วนเวท' },
          { id: 'special', label: '🦴 ชิ้นส่วน & กุญแจ' }
        ];
        if (!filters.some(f => f.id === this.compendiumFilter)) this.compendiumFilter = 'all';

        filterBarHtml = filters.map(f => `
          <button class="btn ${this.compendiumFilter === f.id ? 'btn-gold' : ''}" style="padding:4px 10px;font-size:0.82rem;" data-cfilter="${f.id}">${f.label}</button>
        `).join('');

        const filtered = allItems.filter(it => {
          if (this.compendiumFilter === 'weapon') return it.slot === 'weapon';
          if (this.compendiumFilter === 'defense') return it.slot === 'armor' || it.slot === 'shield';
          if (this.compendiumFilter === 'relic') return it.slot === 'relic' || it.slot === 'accessory';
          if (this.compendiumFilter === 'consumable') return it.type === 'consumable';
          if (this.compendiumFilter === 'special') return it.type === 'key' || it.type === 'quest' || !!it.isMonsterPart;
          return true;
        });

        const typeLabels = {
          weapon: 'อาวุธ',
          armor: 'ชุดเกราะ',
          shield: 'โล่ป้องกัน',
          relic: 'เครื่องราง',
          accessory: 'เครื่องราง',
          consumable: 'ไอเทมใช้งาน',
          key: 'กุญแจสำคัญ',
          quest: 'วัตถุดิบ / เควสต์'
        };

        cardsHtml = filtered.map(it => {
          const isDisc = !!discoveredItems[it.id];
          const catLabel = typeLabels[it.slot || it.type] || 'ไอเทม';
          if (!isDisc) {
            return `
              <div class="compendium-card undiscovered">
                ${this.getItemIconHtml({ id: it.id, identified: false }, 'lg')}
                <div class="compendium-info">
                  <div class="compendium-title">${this.escapeHtml(it.unidName || '??? ไอเทมปริศนา')}</div>
                  <div class="compendium-badges">
                    <span class="comp-pill">หมวด: ${catLabel}</span>
                    ${it.isForged ? '<span class="comp-pill forged">🔥 ศาสตราโรงหลอม</span>' : ''}
                  </div>
                  <div class="compendium-sub-line">ค้นหาและประเมินค่าไอเทมเพื่อบันทึกคุณสมบัติลงสารานุกรม</div>
                </div>
              </div>
            `;
          }

          return `
            <div class="compendium-card discovered">
              ${this.getItemIconHtml(it.id, 'lg')}
              <div class="compendium-info">
                <div class="compendium-title">${this.escapeHtml(it.name)}</div>
                <div class="compendium-badges">
                  <span class="comp-pill">${catLabel}</span>
                  ${it.slot === 'weapon' ? `<span class="comp-pill vfx">${this.getWeaponVfxCategoryLabel(it.id)}</span>` : ''}
                  ${it.isForged ? '<span class="comp-pill forged">🔥 โรงหลอมอสูร</span>' : ''}
                  ${it.cursed ? '<span class="comp-pill boss">💀 ต้องสาป</span>' : ''}
                  ${it.price ? `<span class="comp-pill" style="color:#f7dc6f;">💰 ${it.price} G</span>` : ''}
                </div>
                <div class="compendium-sub-line" style="color:#e2e8f0;">${this.escapeHtml(this.formatItemDesc(it))}</div>
              </div>
            </div>
          `;
        }).join('');
      } else if (this.compendiumTab === 'sets') {
        filterBarHtml = `<div style="font-size:0.84rem;color:var(--text-muted);">✨ สวมใส่อุปกรณ์ในชุดเดียวกันตั้งแต่ 2–3 ชิ้นขึ้นไปเพื่อปลุกโบนัสชุดเซ็ต (จำนวนทั้งหมด ${allSets.length} เซ็ต)</div>`;
        cardsHtml = allSets.map(setDef => {
          const piecesHtml = (setDef.pieces || []).map(itemId => {
            const it = window.GAME_DATA.items[itemId];
            const found = !!discoveredItems[itemId];
            const label = found && it ? it.name : (it?.unidName || '??? ไอเทมในชุดเซ็ต');
            return `<span class="comp-pill" style="display:inline-flex;align-items:center;gap:4px;${found ? 'border-color:var(--gold-dim);color:#fff2cc;' : 'opacity:0.65;'}">${this.getItemIconHtml({ id: itemId, identified: found }, 'xs')}<span>${this.escapeHtml(label)}</span></span>`;
          }).join('');
          return `
            <div class="compendium-card discovered" style="grid-column:span 1;">
              <div class="compendium-info">
                <div class="compendium-title" style="color:var(--gold-bright);">🛡️ ${this.escapeHtml(setDef.name)}</div>
                <div class="compendium-sub-line" style="margin-bottom:6px;">${this.escapeHtml(setDef.desc || '')}</div>
                <div class="compendium-badges" style="margin-bottom:6px;">${piecesHtml}</div>
                ${setDef.bonuses?.[2] ? `<div class="compendium-sub-line" style="color:#a3f7c4;">✦ <strong>โบนัส 2 ชิ้น:</strong> ${this.escapeHtml(setDef.bonuses[2].label)}</div>` : ''}
                ${setDef.bonuses?.[3] ? `<div class="compendium-sub-line" style="color:#ffd166;">👑 <strong>โบนัส 3 ชิ้น:</strong> ${this.escapeHtml(setDef.bonuses[3].label)}</div>` : ''}
              </div>
            </div>
          `;
        }).join('');
      } else if (this.compendiumTab === 'combos') {
        filterBarHtml = `<div style="font-size:0.84rem;color:var(--text-muted);">⚡ ท่าประสานลับจะทำงานอัตโนมัติเมื่อสั่งสกิล/เวทที่เข้าคู่กันในเทิร์นเดียว (ค้นพบแล้ว ${discComboCount}/${allCombos.length} ท่า)</div>`;
        cardsHtml = allCombos.map(cb => {
          const found = !!discoveredCombos[cb.id];
          return `
            <div class="compendium-card ${found ? 'discovered boss-entry' : 'undiscovered'}">
              <div class="compendium-info">
                <div class="compendium-title" style="color:${found ? '#ffd166' : 'var(--text-muted)'};">
                  ${found ? '⚡ ' + this.escapeHtml(cb.name) : '❓ ท่าประสานลับที่ยังไม่ค้นพบ'}
                </div>
                ${found
                  ? `<div class="compendium-sub-line" style="color:#e2e8f0;">${this.escapeHtml(cb.desc || cb.logText || '')}</div>
                     <div class="compendium-sub-line" style="color:#9be7ff;margin-top:4px;">🔗 <strong>เงื่อนไข:</strong> ${this.escapeHtml(cb.hint || '')}</div>`
                  : `<div class="compendium-sub-line" style="color:#b8c6e0;">💡 <strong>เบาะแส:</strong> ${this.escapeHtml(cb.hint || 'ทดลองจับคู่สกิลและเวทมนตร์ในเทิร์นเดียวกัน!')}</div>`}
              </div>
            </div>
          `;
        }).join('');
      }

      const html = `
        <div class="compendium-summary-bar">
          <div class="compendium-stat-card">
            <div style="display:flex;justify-content:space-between;font-weight:700;">
              <span style="color:var(--gold-bright);">👾 บันทึกอสูรเขาวงกต (Bestiary)</span>
              <span>${seenCount} / ${allMonsters.length} สายพันธุ์ (${mPct}%)</span>
            </div>
            <div class="hp-bar-wrap" style="height:10px;">
              <div class="hp-bar-fill" style="width:${mPct}%;background:linear-gradient(90deg,#8e44ad,#e6c167);"></div>
            </div>
            <div style="font-size:0.78rem;color:var(--text-muted);">สถิติปราบอสูรสะสมทั้งหมด: <strong>${totalKills.toLocaleString()}</strong> ตัว</div>
          </div>
          <div class="compendium-stat-card">
            <div style="display:flex;justify-content:space-between;font-weight:700;">
              <span style="color:var(--gold-bright);">⚔️ สารานุกรมศาสตรา & ไอเทม</span>
              <span>${discItemCount} / ${allItems.length} ชิ้น (${iPct}%)</span>
            </div>
            <div class="hp-bar-wrap" style="height:10px;">
              <div class="hp-bar-fill" style="width:${iPct}%;background:linear-gradient(90deg,#2980b9,#2ecc71);"></div>
            </div>
            <div style="font-size:0.78rem;color:var(--text-muted);">บันทึกอัตโนมัติเมื่อได้รับหรือประเมินค่าไอเทมสำเร็จ</div>
          </div>
        </div>

        <div class="tab-bar">
          <button class="tab-btn ${this.compendiumTab === 'bestiary' ? 'active' : ''}" data-ctab="bestiary">👾 อสูร (${seenCount}/${allMonsters.length})</button>
          <button class="tab-btn ${this.compendiumTab === 'items' ? 'active' : ''}" data-ctab="items">⚔️ ศาสตรา & ไอเทม (${discItemCount}/${allItems.length})</button>
          <button class="tab-btn ${this.compendiumTab === 'sets' ? 'active' : ''}" data-ctab="sets">🛡️ ชุดเซ็ต (${allSets.length})</button>
          <button class="tab-btn ${this.compendiumTab === 'combos' ? 'active' : ''}" data-ctab="combos">⚡ ท่าประสานลับ (${discComboCount}/${allCombos.length})</button>
        </div>

        <div class="compendium-filter-row">${filterBarHtml}</div>
        <div class="compendium-grid">${cardsHtml}</div>
      `;

      this.showModal('📘 สารานุกรมผจญภัยแห่งอัลเดนการ์ด [B]', html, (body) => {
        body.querySelectorAll('[data-ctab]').forEach(btn => {
          btn.onclick = () => {
            window.AudioSys.sfx('click');
            this.compendiumTab = btn.getAttribute('data-ctab');
            this.compendiumFilter = 'all';
            render();
          };
        });
        body.querySelectorAll('[data-cfilter]').forEach(btn => {
          btn.onclick = () => {
            window.AudioSys.sfx('click');
            this.compendiumFilter = btn.getAttribute('data-cfilter');
            render();
          };
        });
      });
    };

    render();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.UI = new GameUI();
});
