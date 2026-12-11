// ============================================================================
// DUNGEON OF SWORD & MAGIC RPG - Complete RPG Database v1.1.0 (Floors B1F-B6F)
// ============================================================================

window.GAME_DATA = {
  races: {
    human:    { id: 'human',    name: 'มนุษย์ (Human)',      stats: { str: 9,  int: 9,  pie: 9,  vit: 9,  agi: 9,  luk: 9  }, desc: 'สมดุลทุกค่าสถานะ ปรับเปลี่ยนสายอาชีพและควบอาชีพได้ยืดหยุ่น' },
    elf:      { id: 'elf',      name: 'เอลฟ์ (Elf)',         stats: { str: 7,  int: 11, pie: 10, vit: 7,  agi: 10, luk: 8  }, desc: 'สติปัญญาและศรัทธาสูง เลิศล้ำด้านเวทมนตร์และสังฆราช' },
    dwarf:    { id: 'dwarf',    name: 'คนแคระ (Dwarf)',      stats: { str: 11, int: 7,  pie: 10, vit: 12, agi: 7,  luk: 7  }, desc: 'แข็งแกร่งทนทาน เลือดสูง เหมาะกับแนวหน้าและลอร์ด' },
    gnome:    { id: 'gnome',    name: 'โนม (Gnome)',         stats: { str: 8,  int: 9,  pie: 12, vit: 9,  agi: 10, luk: 8  }, desc: 'เปี่ยมศรัทธาและความคล่องแคล่ว เหมาะกับนักบวชสายสนับสนุน' },
    halfling: { id: 'halfling', name: 'ฮาล์ฟลิง (Halfling)', stats: { str: 6,  int: 8,  pie: 8,  vit: 7,  agi: 12, luk: 13 }, desc: 'ว่องไวและดวงดีที่สุด ปลดกับดักหีบและโจมตีจุดอ่อนเป็นเลิศ' }
  },

  alignments: {
    G: { id: 'G', name: 'ฝ่ายดี (Good)',      short: 'G' },
    N: { id: 'N', name: 'เป็นกลาง (Neutral)', short: 'N' },
    E: { id: 'E', name: 'ฝ่ายมืด (Chaotic)',  short: 'E' }
  },

  classes: {
    fighter: {
      id: 'fighter', name: 'นักรบ (Fighter)', short: 'FIG', hpDie: 10,
      portrait: 'assets/hero_fighter.png', elite: false,
      req: { str: 11 }, align: ['G', 'N', 'E'], spellSchool: null,
      skill: {
        name: 'ผ่าปฐพี (Heavy Cleave)',
        desc: 'ฟาดฟันอย่างรุนแรง 1.85x แม่นยำสูงใส่ศัตรู 1 ตัว (ต้องถือดาบ/ขวาน/ทวน/ค้อน)',
        cd: 2, type: 'single_phys', mult: 1.85,
        allowedWeapons: ['sword', 'katana', 'axe', 'polearm', 'mace'],
        weaponReqLabel: 'ดาบ / คาตานะ / ขวาน / ทวน / ค้อน'
      },
      desc: 'แนวหน้าเกราะหนัก พลังชีวิตสูง เชี่ยวชาญศาสตราระยะประชิดและอาวุธสองมือ'
    },
    mage: {
      id: 'mage', name: 'จอมเวท (Mage)', short: 'MAG', hpDie: 5,
      portrait: 'assets/hero_mage.png', elite: false,
      req: { int: 11 }, align: ['G', 'N', 'E'], spellSchool: 'mage',
      skill: {
        name: 'ศรเวททะลวง (Arcane Surge)',
        desc: 'ยิงคลื่นมานาบริสุทธิ์ใส่ศัตรู 1 ตัวโดยไม่เสีย MP (ตามค่า INT • ต้องถือคทา/มีดสั้น/มือเปล่า)',
        cd: 1, type: 'arcane_bolt',
        allowedWeapons: ['staff', 'dagger', 'unarmed'],
        weaponReqLabel: 'คทาเวท / มีดสั้น'
      },
      desc: 'ผู้เชี่ยวชาญมหาเวทโจมตีกลุ่มและสะกดหลับศัตรู'
    },
    priest: {
      id: 'priest', name: 'นักบวช (Priest)', short: 'PRI', hpDie: 8,
      portrait: 'assets/hero_priest.png', elite: false,
      req: { pie: 11 }, align: ['G', 'E'], spellSchool: 'priest',
      skill: {
        name: 'ขับไล่ผีดิบ (Turn Undead)',
        desc: 'สาดแสงศักดิ์สิทธิ์ชำระล้างผีดิบทั้งกลุ่ม (ลด HP บอสผีดิบตามสัดส่วนศักดิ์สิทธิ์)',
        cd: 2, type: 'turn_undead',
        allowedWeapons: ['mace', 'staff', 'unarmed'],
        weaponReqLabel: 'ค้อนศึก / คทาเวท'
      },
      desc: 'เสาหลักของปาร์ตี้ รักษาบาดแผล เสริมเกราะ และชำระล้างผีดิบ'
    },
    thief: {
      id: 'thief', name: 'โจร (Thief)', short: 'THI', hpDie: 6,
      portrait: 'assets/hero_thief.png', elite: false,
      req: { agi: 11 }, align: ['N', 'E'], spellSchool: null, disarmBonus: 42,
      skill: {
        name: 'จู่โจมจุดอ่อน (Sneak Strike)',
        desc: 'แทงหรือยิงทะลุช่องโหว่เกราะ 2.10x (ต้องถือมีดสั้น/กงจักร/ดาบสั้น/ธนู)',
        cd: 2, type: 'backstab', mult: 2.10,
        allowedWeapons: ['dagger', 'sword', 'bow'],
        weaponReqLabel: 'มีดสั้น / กงจักร / ดาบ / ธนู'
      },
      desc: 'ผู้เชี่ยวชาญการตรวจสอบและปลดกับดักหีบสมบัติ พร้อมท่าโจมตีจุดอ่อน'
    },
    samurai: {
      id: 'samurai', name: 'ซามูไร (Samurai)', short: 'SAM', hpDie: 9,
      portrait: 'assets/hero_samurai.png', elite: true,
      req: { str: 14, int: 11, vit: 10, agi: 10 }, align: ['G', 'N'], spellSchool: 'mage_hybrid',
      skill: {
        name: 'เพลงดาบอิไอ (Iai Slash)',
        desc: 'ชักดาบฟันความเร็วแสง กวาดศัตรูทั้งกลุ่ม 1.35x! (ต้องถือคาตานะหรือดาบเท่านั้น)',
        cd: 2, type: 'group_phys', mult: 1.35,
        allowedWeapons: ['katana', 'sword'],
        weaponReqLabel: 'คาตานะ / ดาบ (ห้ามใช้ธนูหรือทวน)'
      },
      desc: '[อาชีพขั้นสูง] นักดาบเวท โจมตีดุดันและเรียนรู้เวท Mage ได้ตั้งแต่ Lv.2'
    },
    lord: {
      id: 'lord', name: 'ลอร์ดศักดิ์สิทธิ์ (Lord)', short: 'LRD', hpDie: 10,
      portrait: 'assets/hero_lord.png', elite: true,
      req: { str: 14, pie: 12, vit: 12, luk: 11 }, align: ['G'], spellSchool: 'priest_hybrid',
      skill: {
        name: 'ทัณฑ์สวรรค์ (Holy Crusade)',
        desc: 'ฟาดศาสตราศักดิ์สิทธิ์ 1.75x พร้อมฟื้นฟู HP เพื่อนที่เจ็บหนักสุด! (ต้องถือดาบ/ค้อน/ทวน/ขวาน)',
        cd: 2, type: 'holy_smite', mult: 1.75,
        allowedWeapons: ['sword', 'mace', 'polearm', 'axe'],
        weaponReqLabel: 'ดาบ / ค้อนเทวะ / ทวน / ขวาน'
      },
      desc: '[อาชีพขั้นสูง] อัศวินเทวะ สวมเกราะหนักสุดยอดและร่ายเวท Priest ได้'
    },
    bishop: {
      id: 'bishop', name: 'สังฆราช (Bishop)', short: 'BIS', hpDie: 6,
      portrait: 'assets/hero_bishop.png', elite: true,
      req: { int: 15, pie: 15, vit: 11, luk: 12 }, minLevel: 5, classChangeOnly: true,
      align: ['G', 'E'], spellSchool: 'both', canIdentify: true,
      skill: {
        name: 'เนตรปราชญ์ (Mystic Insight)',
        desc: 'ยิงแสงทวิธาตุและฟื้น MP ระดับ 1-2 ให้ตนเองอย่างละ 1 แต้ม',
        cd: 2, type: 'mystic_bolt',
        allowedWeapons: ['staff', 'mace', 'unarmed'],
        weaponReqLabel: 'คทาเวท / ค้อนศึก'
      },
      desc: '[อาชีพขั้นสูง • เปลี่ยนคลาส Lv.5+] ใช้เวททั้ง Mage & Priest และส่องไอเทม ? ตามระดับความยากของรูน'
    },
    ninja: {
      id: 'ninja', name: 'นินจา (Ninja)', short: 'NIN', hpDie: 7,
      portrait: 'assets/hero_ninja.png', elite: true,
      req: { str: 13, vit: 11, agi: 14, luk: 12 }, align: ['E', 'N'], spellSchool: null, disarmBonus: 36,
      skill: {
        name: 'ดาบเงาปลิดชีพ (Shadow Critical)',
        desc: 'จู่โจมจากเงามืด 2.0x พร้อมโอกาสปลิดชีพมอนสเตอร์ทั่วไปทันที! (ต้องถือมีดสั้น/กงจักร/คาตานะ/ดาบ)',
        cd: 2, type: 'shadow_crit', mult: 2.0,
        allowedWeapons: ['dagger', 'katana', 'sword'],
        weaponReqLabel: 'มีดสั้น / กงจักร / คาตานะ / ดาบ'
      },
      desc: '[อาชีพขั้นสูง] นักรบเงา ปลดกับดักเก่ง AC ลดตามเลเวล และคริติคอลรุนแรง'
    }
  },

  spells: {
    IGNIS:     { id: 'IGNIS',     school: 'mage',   tier: 1, elem: 'fire',      name: 'IGNIS (บอลเพลิง)',           target: 'enemy_one',   combat: true,  field: false, desc: 'ยิงลูกไฟใส่ศัตรู 1 ตัว (14-26 ดาเมจไฟ + โบนัส INT)' },
    SOPOR:     { id: 'SOPOR',     school: 'mage',   tier: 1, elem: 'mind',      name: 'SOPOR (หมอกนิทรา)',          target: 'enemy_group', combat: true,  field: false, desc: 'สะกดหลับศัตรูทั้งกลุ่ม ศัตรูที่หลับจะโดนตีแรงขึ้น 1.85x!' },
    VELUM:     { id: 'VELUM',     school: 'mage',   tier: 1, elem: 'arcane',    name: 'VELUM (เกราะมายา)',          target: 'self',        combat: true,  field: false, desc: 'สร้างม่านพลังลด AC ของผู้ร่ายลง -3 ตลอดการต่อสู้' },
    UMBRA:     { id: 'UMBRA',     school: 'mage',   tier: 2, elem: 'dark',      name: 'UMBRA (ม่านหมอกทมิฬ)',        target: 'enemy_group', combat: true,  field: false, desc: 'คลุมศัตรูด้วยความมืด ลดพลังป้องกันทั้งกลุ่ม (AC ศัตรู +3)' },
    FULGUR:    { id: 'FULGUR',    school: 'mage',   tier: 2, elem: 'lightning', name: 'FULGUR (ประกายสายฟ้า)',       target: 'enemy_group', combat: true,  field: false, desc: 'ฟาดสายฟ้าใส่กลุ่มศัตรู (18-34 ดาเมจสายฟ้า + โบนัส INT)' },
    PYRA:      { id: 'PYRA',      school: 'mage',   tier: 3, elem: 'fire',      name: 'PYRA (เพลิงกัมปนาท)',        target: 'enemy_group', combat: true,  field: false, desc: 'คลื่นเพลิงเผาศัตรูทั้งกลุ่มอย่างรุนแรง (30-54 ดาเมจไฟ + โบนัส INT)' },
    GLACIES:   { id: 'GLACIES',   school: 'mage',   tier: 3, elem: 'ice',       name: 'GLACIES (พายุหิมะยะเยือก)',    target: 'enemy_group', combat: true,  field: false, desc: 'พายุน้ำแข็งโจมตีกลุ่มศัตรู (34-58 ดาเมจน้ำแข็ง + โบนัส INT)' },
    INFERNO:   { id: 'INFERNO',   school: 'mage',   tier: 4, elem: 'fire',      name: 'INFERNO (เพลิงอเวจี)',        target: 'enemy_group', combat: true,  field: false, desc: 'มหาพายุเพลิงผลาญกลุ่มศัตรู (52-86 ดาเมจไฟ + โบนัส INT)' },
    ASTRALIS:  { id: 'ASTRALIS',  school: 'mage',   tier: 4, elem: 'arcane',    name: 'ASTRALIS (มหาเวทล้างภพ)',     target: 'enemy_all',   combat: true,  field: false, desc: 'สุดยอดมหาเวทอาเคน กวาดล้างศัตรูทุกกลุ่มพร้อมกัน! (78-128 ดาเมจ + โบนัส INT สูง)' },
    REGRESSUS: { id: 'REGRESSUS', school: 'mage',   tier: 4, elem: 'arcane',    name: 'REGRESSUS (วาร์ปกลับปราการ)', target: 'party',       combat: false, field: true,  desc: 'พากองกำลังวาร์ปกลับสู่ปราการอัลเดนการ์ดทันทีอย่างปลอดภัย' },

    SANARE:    { id: 'SANARE',    school: 'priest', tier: 1, elem: 'holy',      name: 'SANARE (แสงเยียวยา)',         target: 'ally_one',    combat: true,  field: true,  desc: 'ฟื้นฟูพลังชีวิตเพื่อนร่วมทีม 1 คน (18-30 HP + โบนัส PIE)' },
    SOLARIS:   { id: 'SOLARIS',   school: 'priest', tier: 1, elem: 'holy',      name: 'SOLARIS (หอกศักดิ์สิทธิ์)',    target: 'enemy_one',   combat: true,  field: false, desc: 'โจมตีศัตรูด้วยแสงเทวะ (16-28 ดาเมจ + โบนัส PIE, แรง 2x ต่อผีดิบ!)' },
    LUMEN:     { id: 'LUMEN',     school: 'priest', tier: 1, elem: 'holy',      name: 'LUMEN (คบเพลิงเทวะ)',         target: 'party',       combat: false, field: true,  desc: 'จุดแสงศักดิ์สิทธิ์ส่องสว่างในเขาวงกตและเขตมืดนาน 110 ก้าว' },
    BENEDICT:  { id: 'BENEDICT',  school: 'priest', tier: 2, elem: 'holy',      name: 'BENEDICT (พรเกราะสงคราม)',    target: 'party',       combat: true,  field: false, desc: 'อวยพรลด AC ทั้งปาร์ตี้ลง -2 ตลอดการต่อสู้' },
    PURIFICA:  { id: 'PURIFICA',  school: 'priest', tier: 2, elem: 'holy',      name: 'PURIFICA (คลายพันธนาการ)',     target: 'ally_one',    combat: true,  field: true,  desc: 'รักษาอาการพิษ (POISON) อัมพาต (PARA) หลับ (SLEEP) และใบ้ (SILENCE)' },
    REVELA:    { id: 'REVELA',    school: 'priest', tier: 2, elem: 'holy',      name: 'REVELA (เนตรส่องกับดัก)',     target: 'party',       combat: false, field: false, desc: 'ใช้ตอนเจอหีบสมบัติเพื่อตรวจจับชนิดกับดักด้วยความแม่นยำ 95%!' },
    CURATIO:   { id: 'CURATIO',   school: 'priest', tier: 3, elem: 'holy',      name: 'CURATIO (มหาเวทสมานแผล)',     target: 'ally_one',    combat: true,  field: true,  desc: 'ฟื้นฟูพลังชีวิตจำนวนมาก (48-76 HP + โบนัส PIE) และถอนพิษ' },
    AEGIS:     { id: 'AEGIS',     school: 'priest', tier: 3, elem: 'holy',      name: 'AEGIS (ปราการแสงดารา)',       target: 'party',       combat: true,  field: false, desc: 'กางม่านพลังศักดิ์สิทธิ์ ลดดาเมจเวทและลมหายใจศัตรู 35% พร้อมลด AC ทั้งปาร์ตี้ -3!' },
    CHORUS:    { id: 'CHORUS',    school: 'priest', tier: 4, elem: 'holy',      name: 'CHORUS (พิรุณศักดิ์สิทธิ์)',   target: 'party',       combat: true,  field: true,  desc: 'โปรยแสงศักดิ์สิทธิ์ฟื้นฟู HP ทั้งปาร์ตี้ (38-64 HP + โบนัส PIE) และชำระไอหมอกอเวจี -25%!' },
    REVIVIFY:  { id: 'REVIVIFY',  school: 'priest', tier: 4, elem: 'holy',      name: 'REVIVIFY (ชุบชีวิตนิรันดร์)',  target: 'ally_dead',   combat: true,  field: true,  desc: 'ชุบชีวิตเพื่อนที่หมดสติ (DEAD/ASHES) ให้กลับมาสู้ต่อพร้อมฟื้นฟู 65% HP!' }
  },

  items: {
    // --- Weapons (Tagged with weaponCat, twoHanded, isBow, identifyTier, setId, & Slayer Bonuses) ---
    short_sword:    { id: 'short_sword',    name: 'ดาบสั้นเหล็ก (Short Sword)',          unidName: '?ดาบสั้นเก่า',       type: 'weapon', slot: 'weapon', weaponCat: 'sword',   twoHanded: false, identifyTier: 1, atk: 6,  hit: 2, range: 'short', price: 45,   classes: ['fighter','thief','samurai','lord','ninja'], desc: 'ดาบสั้นพื้นฐานคล่องตัว สวมคู่กับโล่ได้' },
    long_sword:     { id: 'long_sword',     name: 'ดาบยาวอัศวิน (Long Sword)',           unidName: '?ดาบใบกว้าง',       type: 'weapon', slot: 'weapon', weaponCat: 'sword',   twoHanded: false, identifyTier: 1, setId: 'set_dawn_vanguard', atk: 11, hit: 3, range: 'short', price: 165,  classes: ['fighter','samurai','lord'], desc: 'ดาบมาตรฐานของกองอัศวินรุ่งอรุณ สมดุลทั้งรุกและรับ' },
    mace_blessed:   { id: 'mace_blessed',   name: 'ค้อนศึกนักบวช (Anointed Mace)',       unidName: '?ค้อนเหล็กหนัก',     type: 'weapon', slot: 'weapon', weaponCat: 'mace',    twoHanded: false, identifyTier: 1, vsUndead: 1.25, atk: 9,  hit: 3, range: 'short', price: 145,  classes: ['fighter','priest','lord','bishop'], desc: 'ค้อนลงอาคมศักดิ์สิทธิ์ สร้างความเสียหายต่อผีดิบ +25%' },
    dagger_keen:    { id: 'dagger_keen',    name: 'มีดสั้นเขี้ยวอสรพิษ (Viper Dagger)',   unidName: '?มีดสั้นคมกริบ',    type: 'weapon', slot: 'weapon', weaponCat: 'dagger',  twoHanded: false, identifyTier: 1, vsBeast: 1.20, atk: 9,  hit: 5, crit: 10, range: 'short', price: 135, classes: ['fighter','mage','thief','samurai','ninja'], desc: 'มีดสั้นน้ำหนักเบา แม่นยำสูง โจมตีสัตว์อสูรแรงขึ้น +20%' },
    oak_staff:      { id: 'oak_staff',      name: 'ไม้เท้าอาเคน (Arcane Staff)',         unidName: '?ไม้เท้าสลักรูน',    type: 'weapon', slot: 'weapon', weaponCat: 'staff',   twoHanded: false, identifyTier: 1, atk: 5,  hit: 2, intBonus: 2, range: 'long', price: 95, classes: ['mage','priest','bishop','samurai','lord'], desc: 'ไม้เท้าสลักอักขระช่วยรวบรวมสมาธิร่ายเวทและโจมตีจากแถวหลัง' },
    iron_spear:     { id: 'iron_spear',     name: 'ทวนศึกแถวหลัง (Iron Halberd)',       unidName: '?หอกด้ามยาว',       type: 'weapon', slot: 'weapon', weaponCat: 'polearm', twoHanded: true,  identifyTier: 1, atk: 14, hit: 4, range: 'long',  price: 220,  classes: ['fighter','samurai','lord','ninja'], desc: '[อาวุธสองมือ] ทวนด้ามยาว โจมตีระยะไกลจากแถวหลังได้เต็มพลัง (ถือโล่ไม่ได้)' },
    hunter_bow:     { id: 'hunter_bow',     name: 'ธนูยาวเรนเจอร์ (Composite Bow)',      unidName: '?คันธนูไม้ดำ',      type: 'weapon', slot: 'weapon', weaponCat: 'bow',     twoHanded: true,  isBow: true, identifyTier: 1, vsBeast: 1.25, atk: 13, hit: 5, crit: 6, range: 'long',  price: 210,  classes: ['fighter','thief','samurai','ninja'], desc: '[ธนูสองมือ] ยิงโจมตีจากแถวหลังแม่นยำ รุนแรงต่อสัตว์อสูรและมอนสเตอร์บิน +25% (ถือโล่ไม่ได้)' },
    katana_steel:   { id: 'katana_steel',   name: 'คาตานะเหล็กทบ (Uchigatana)',          unidName: '?ดาบโค้งตะวันออก',  type: 'weapon', slot: 'weapon', weaponCat: 'katana',  twoHanded: false, identifyTier: 2, atk: 17, hit: 5, crit: 12, range: 'short', price: 480, classes: ['fighter','samurai','ninja'], desc: 'ดาบโค้งตีทบชั้นคมกริบ รองรับเพลงดาบอิไอเต็มรูปแบบ' },
    flame_blade:    { id: 'flame_blade',    name: 'ดาบเพลิงรูน (Broad Sword +2)',        unidName: '?ดาบรูนเรืองแสง',   type: 'weapon', slot: 'weapon', weaponCat: 'sword',   twoHanded: false, identifyTier: 2, vsUndead: 1.20, atk: 20, hit: 5, range: 'short', price: 680,  classes: ['fighter','samurai','lord'], desc: 'ใบดาบสลักรูนอัคคี เผาผลาญผีดิบแรงขึ้น +20%' },
    holy_mace:      { id: 'holy_mace',      name: 'ค้อนเทวะปราบมาร (Morningstar +2)',    unidName: '?ค้อนทองคำขาว',    type: 'weapon', slot: 'weapon', weaponCat: 'mace',    twoHanded: false, identifyTier: 2, vsUndead: 1.40, atk: 18, hit: 5, pieBonus: 2, range: 'long', price: 660, classes: ['priest','lord','bishop'], desc: 'ค้อนดาวรุ่งอาบแสงศักดิ์สิทธิ์ ปราบผีดิบแรงขึ้น +40% โจมตีถึงจากแถวหลัง' },
    shadow_kunai:   { id: 'shadow_kunai',   name: 'กงจักรเงาจันทรา (Shadow Chakram)',    unidName: '?กงจักรทมิฬ',       type: 'weapon', slot: 'weapon', weaponCat: 'dagger',  twoHanded: false, identifyTier: 2, atk: 19, hit: 7, crit: 16, range: 'long', price: 780, classes: ['thief','ninja'], desc: 'อาวุธซัดเงาจันทรา โจมตีจุดตายได้จากทั้งแถวหน้าและแถวหลัง' },
    archmage_staff: { id: 'archmage_staff', name: 'คทามหาปราชญ์ (Staff of Magi)',        unidName: '?คทาผลึกดารา',      type: 'weapon', slot: 'weapon', weaponCat: 'staff',   twoHanded: false, identifyTier: 3, setId: 'set_astral_archmage', atk: 13, hit: 4, intBonus: 4, range: 'long', price: 950, classes: ['mage','bishop'], desc: 'คทาผลึกเวทชั้นสูง เพิ่มพลังเวทมนตร์อย่างก้าวกระโดด' },
    runeforge_axe:  { id: 'runeforge_axe',  name: 'ขวานศึกเหล็กไหลรูน (Runeforge Axe)',   unidName: '?ขวานศึกสลักเพลิง', type: 'weapon', slot: 'weapon', weaponCat: 'axe',     twoHanded: true,  identifyTier: 3, setId: 'set_runeforge_titan', vsConstruct: 1.35, partBreakBonus: 20, atk: 28, hit: 6, crit: 12, strBonus: 2, range: 'short', price: 1350, classes: ['fighter','samurai','lord'], desc: '[อาวุธสองมือ] ขวานยักษ์เตาหลอมคนแคระ ผ่าเกราะโกเลม +35% และทำลายชิ้นส่วน +20%!' },
    silver_longbow: { id: 'silver_longbow', name: 'ธนูเงินจันทรา (Moonlight Longbow)',   unidName: '?คันธนูเงินสลักรูน', type: 'weapon', slot: 'weapon', weaponCat: 'bow',     twoHanded: true,  isBow: true, identifyTier: 3, vsUndead: 1.30, vsBeast: 1.25, atk: 25, hit: 8, crit: 15, range: 'long', price: 1300, classes: ['fighter','thief','samurai','ninja'], desc: '[ธนูสองมือ] ศรแสงจันทร์เงินบริสุทธิ์ รุนแรงต่อผีดิบ +30% และสัตว์อสูร +25%!' },
    eclipse_halberd:{ id: 'eclipse_halberd',name: 'ทวนจันทราโลหิต (Crimson Halberd +3)', unidName: '?ทวนใบเสี้ยวสีชาด', type: 'weapon', slot: 'weapon', weaponCat: 'polearm', twoHanded: true,  identifyTier: 4, setId: 'set_crimson_eclipse', vsDemon: 1.25, atk: 33, hit: 8, crit: 14, range: 'long', price: 2200, classes: ['fighter','samurai','lord','ninja'], desc: '[อาวุธสองมือ] ทวนศึกอัครทูตจันทรา โจมตีทะลวงจากทุกแถว รุนแรงต่อปีศาจ +25%!' },
    seraph_mace:    { id: 'seraph_mace',    name: 'คฑาค้อนเทวทูต (Seraphic Mace +3)',    unidName: '?ค้อนปีกสวรรค์',    type: 'weapon', slot: 'weapon', weaponCat: 'mace',    twoHanded: false, identifyTier: 4, vsUndead: 1.50, vsDemon: 1.25, atk: 26, hit: 7, pieBonus: 4, regen: 1, range: 'long', price: 2100, classes: ['priest','lord','bishop'], desc: 'ศาสตราเทวทูต ปราบผีดิบ +50% ปีศาจ +25% และฟื้นฟู HP ทุกก้าวเดิน' },
    nightfall_wakizashi: { id: 'nightfall_wakizashi', name: 'ดาบคู่รัตติกาล (Nightfall Twinblade)', unidName: '?ดาบสั้นคู่นิลกาฬ', type: 'weapon', slot: 'weapon', weaponCat: 'dagger', twoHanded: true, identifyTier: 4, setId: 'set_crimson_eclipse', atk: 30, hit: 10, crit: 24, agiBonus: 2, range: 'short', price: 2300, classes: ['thief','ninja','samurai'], desc: '[ดาบคู่สองมือ] คมดาบเงามืดคู่ เร่งอัตราโจมตีจุดตายถึงขีดสุด!' },
    abyssal_scepter:{ id: 'abyssal_scepter',name: 'คฑาดาราอเวจี (Astral Archon Staff)',  unidName: '?คฑาอัญมณีจักรวาล', type: 'weapon', slot: 'weapon', weaponCat: 'staff',   twoHanded: false, identifyTier: 4, setId: 'set_astral_archmage', atk: 18, hit: 6, intBonus: 6, pieBonus: 3, range: 'long', price: 2800, classes: ['mage','bishop'], desc: 'สุดยอดคฑาจอมเวท ยกระดับอานุภาพมหาเวทถึงขีดสุด!' },
    excalibur_seal: { id: 'excalibur_seal', name: 'ดาบศักดิ์สิทธิ์อัลเดนาร์ (King\'s Sovereign Blade)', unidName: '?ดาบราชันย์ทองคำ', type: 'weapon', slot: 'weapon', weaponCat: 'sword', twoHanded: false, identifyTier: 5, setId: 'set_sovereign_legend', vsUndead: 1.35, vsDragon: 1.30, atk: 36, hit: 10, strBonus: 2, pieBonus: 3, regen: 2, range: 'short', price: 5400, classes: ['fighter','samurai','lord'], desc: 'ศาสตราคู่พระทัยกษัตริย์อัลเดนาร์ ปราบผีดิบ +35% และมังกร +30% พร้อมฟื้น HP!' },
    muramasa:       { id: 'muramasa',       name: 'ดาบเทพมุรามาสะ (Muramasa Blade)',     unidName: '?ดาบโบราณไร้สนิม',  type: 'weapon', slot: 'weapon', weaponCat: 'katana',  twoHanded: false, identifyTier: 5, setId: 'set_sovereign_legend', vsDemon: 1.30, atk: 39, hit: 11, crit: 25, range: 'short', price: 5800, classes: ['fighter','samurai','lord','ninja'], desc: 'สุดยอดคาตานะในตำนาน สังหารปีศาจแรงขึ้น +30% และคริติคอลเฉียบขาด!' },
    cursed_blade:   { id: 'cursed_blade',   name: 'ดาบต้องสาปสีชาด (Cursed Sword)',      unidName: '?ดาบรูนสีชาด',      type: 'weapon', slot: 'weapon', weaponCat: 'sword',   twoHanded: false, identifyTier: 2, atk: 4,  hit: -4, ac: -3, cursed: true, range: 'short', price: 50, classes: ['fighter','thief','samurai','lord','ninja'], desc: 'ต้องสาป! ลดป้องกันและถอดไม่ได้จนกว่าจะล้างคำสาปที่วิหาร!' },

    // --- Luxury Rare Armory Stock & Monster Rare Drops ---
    valdor_master_greatsword: {
      id: 'valdor_master_greatsword', name: 'ดาบใหญ่ราชสีห์เพลิง (Valdor\'s Lionheart Greatsword)', unidName: '?ดาบใหญ่ตราพยัคฆ์', icon: 'assets/items/flame_blade.png',
      type: 'weapon', slot: 'weapon', weaponCat: 'sword', twoHanded: true, identifyTier: 4, isRare: true, vsBeast: 1.30, vsConstruct: 1.25, partBreakBonus: 25,
      atk: 34, hit: 9, crit: 16, strBonus: 3, range: 'short', price: 4600, classes: ['fighter','samurai','lord'],
      desc: '[ศาสตราแรร์สองมือ] ดาบใหญ่สั่งตีพิเศษของคลังวาลดอร์ หรือดร็อปยากจากขุนศึกอสูร ผ่าเกราะรุนแรง!'
    },
    astral_wind_bow: {
      id: 'astral_wind_bow', name: 'มหาธนูสายลมดารา (Astral Windbow)', unidName: '?คันธนูปีกเงินโบราณ', icon: 'assets/items/silver_longbow.png',
      type: 'weapon', slot: 'weapon', weaponCat: 'bow', twoHanded: true, isBow: true, identifyTier: 4, isRare: true, vsDragon: 1.25, vsDemon: 1.25,
      atk: 32, hit: 11, crit: 20, agiBonus: 3, range: 'long', price: 4800, classes: ['fighter','thief','samurai','ninja'],
      desc: '[ธนูแรร์สองมือ] มหาธนูดาราที่ยิงทะลวงเกล็ดมังกรและปีศาจ +25% จากแถวหลัง!'
    },

    // --- Post-Game B6F Ultimate Weapon ---
    eternal_abyss_blade: {
      id: 'eternal_abyss_blade', name: 'มหาศาสตราผ่าอนันตกาล (Eternal Abyss Blade)', unidName: '?ดาบสุญญตาประกายดารา', icon: 'assets/items/eternal_abyss_blade.png',
      type: 'weapon', slot: 'weapon', weaponCat: 'sword', twoHanded: true, identifyTier: 5, isRare: true, setId: 'set_sovereign_legend',
      vsDragon: 1.40, vsDemon: 1.40, vsUndead: 1.35, partBreakBonus: 40,
      atk: 52, hit: 15, crit: 30, strBonus: 4, intBonus: 3, pieBonus: 3, regen: 3, range: 'long', price: 12000,
      classes: ['fighter','samurai','lord','ninja'],
      desc: '[มหาศาสตราลับสองมือ] ดาบสุญญตาเหนือมิติจากก้นบึ้งชั้น B6F โจมตีถึงทุกแถวและสะบั้นทุกเผ่าพันธุ์อเวจี!'
    },

    // --- Armors ---
    cloth_robe:      { id: 'cloth_robe',      name: 'เสื้อคลุมฝึกหัด (Apprentice Robe)',   unidName: '?ผ้าคลุมเก่า',         type: 'armor', slot: 'armor', identifyTier: 1, ac: 1, price: 35,   classes: ['fighter','mage','priest','thief','samurai','lord','bishop','ninja'] },
    leather_armor:   { id: 'leather_armor',   name: 'เกราะหนังตอกหมุด (Cuirass Leather)',  unidName: '?เกราะหนังดำ',       type: 'armor', slot: 'armor', identifyTier: 1, ac: 3, price: 95,   classes: ['fighter','priest','thief','samurai','lord','bishop','ninja'] },
    chain_mail:      { id: 'chain_mail',      name: 'เกราะโซ่ถัก (Chain Mail)',             unidName: '?เกราะโซ่เหล็ก',      type: 'armor', slot: 'armor', identifyTier: 1, ac: 5, price: 240,  classes: ['fighter','priest','samurai','lord'] },
    mystic_robe:     { id: 'mystic_robe',     name: 'อาภรณ์ดาราเวท (Midnight Robe +2)',    unidName: '?เสื้อคลุมไหมม่วง',   type: 'armor', slot: 'armor', identifyTier: 2, setId: 'set_astral_archmage', ac: 4, intBonus: 2, price: 520,  classes: ['mage','priest','bishop','thief','ninja'] },
    plate_mail:      { id: 'plate_mail',      name: 'เกราะเหล็กเต็มยศ (Plate Armor)',       unidName: '?เกราะอัศวินหนัก',    type: 'armor', slot: 'armor', identifyTier: 2, setId: 'set_dawn_vanguard', ac: 7, price: 580,  classes: ['fighter','samurai','lord'] },
    mithril_mail:    { id: 'mithril_mail',    name: 'เกราะโซ่มิธริล (Mithril Hauberk)',     unidName: '?เกราะเงินน้ำหนักเบา', type: 'armor', slot: 'armor', identifyTier: 3, ac: 6, agiBonus: 2, price: 1050, classes: ['fighter','priest','thief','samurai','lord','bishop','ninja'], desc: 'ถักทอจากแร่มิธริล เบาดุจขนนกแต่แกร่งดั่งเหล็กกล้า!' },
    runeforge_plate: { id: 'runeforge_plate', name: 'เกราะเหล็กไหลดูร์กาน (Runeforge Plate +2)', unidName: '?เกราะสำริดสลักรูน', type: 'armor', slot: 'armor', identifyTier: 3, setId: 'set_runeforge_titan', ac: 9, vitBonus: 2, price: 1750, classes: ['fighter','samurai','lord'], desc: 'เกราะศึกเจ้าแห่งโรงหลอม ทนทานต่อแรงกระแทกมหาศาล' },
    crimson_vestment:{ id: 'crimson_vestment',name: 'อาภรณ์จันทราสีชาด (Eclipse Vestment +3)', unidName: '?ผ้าคลุมกำมะหยี่แดง', type: 'armor', slot: 'armor', identifyTier: 4, setId: 'set_crimson_eclipse', ac: 7, intBonus: 3, pieBonus: 3, price: 1900, classes: ['mage','priest','bishop','thief','ninja'], desc: 'อาภรณ์พิธีกรรมชั้นสูง เสริมพลังเวทและต้านทานคำสาป' },
    lords_garb:      { id: 'lords_garb',      name: 'เกราะเทวราชันย์ (Sovereign Sacred Mail)', unidName: '?เกราะเงินสลักทอง', type: 'armor', slot: 'armor', identifyTier: 5, setId: 'set_sovereign_legend', ac: 11, regen: 3, price: 3900, classes: ['fighter','samurai','lord','priest'], desc: 'ฟื้นฟู HP อัตโนมัติทุกก้าวที่เดินในดันเจี้ยน!' },
    sanctum_archplate: {
      id: 'sanctum_archplate', name: 'เกราะปราการดาราสวรรค์ (Celestial Bastion Plate)', unidName: '?เกราะทองคำขาวสลักดาว', icon: 'assets/items/lords_garb.png',
      type: 'armor', slot: 'armor', identifyTier: 4, isRare: true, setId: 'set_dawn_vanguard', ac: 10, strBonus: 2, vitBonus: 2, regen: 1, price: 4900,
      classes: ['fighter','samurai','lord','priest'],
      desc: '[เกราะแรร์] เกราะเกียรติยศชั้นสูงสุดของคลังวาลดอร์ ป้องกันเหนือชั้นและฟื้นเลือดต่อเนื่อง'
    },

    // --- Shields & Off-hand Grimoires ---
    buckler:         { id: 'buckler',         name: 'โล่กลมขนาดเล็ก (Small Shield)',       unidName: '?โล่ไม้กลม',          type: 'shield', slot: 'shield', identifyTier: 1, ac: 2, price: 65,   classes: ['fighter','priest','thief','samurai','lord','bishop'] },
    spell_tome:      { id: 'spell_tome',      name: 'คัมภีร์มนตรา (Grimoire Focus)',       unidName: '?สมุดปกหนังดำ',      type: 'shield', slot: 'shield', identifyTier: 2, ac: 1, intBonus: 2, pieBonus: 2, price: 280,  classes: ['mage','priest','bishop'] },
    heater_shield:   { id: 'heater_shield',   name: 'โล่อัศวินเหล็ก (Kite Shield +1)',      unidName: '?โล่ตราเหยี่ยว',     type: 'shield', slot: 'shield', identifyTier: 2, setId: 'set_dawn_vanguard', ac: 4, price: 300,  classes: ['fighter','priest','lord'] },
    dwarven_aegis:   { id: 'dwarven_aegis',   name: 'โล่ปราการคนแคระ (Runeforge Bulwark)',  unidName: '?โล่สัมฤทธิ์หนา',     type: 'shield', slot: 'shield', identifyTier: 3, setId: 'set_runeforge_titan', ac: 5, vitBonus: 2, price: 880,  classes: ['fighter','priest','samurai','lord'] },
    aegis_shield:    { id: 'aegis_shield',    name: 'โล่เทพพิทักษ์ (Aegis Shield +3)',      unidName: '?โล่ทองคำโบราณ',     type: 'shield', slot: 'shield', identifyTier: 4, setId: 'set_sovereign_legend', ac: 7, regen: 1, price: 1650, classes: ['fighter','priest','lord'] },
    astral_grimoire: { id: 'astral_grimoire', name: 'คัมภีร์ดารานิรันดร์ (Codex of Stars)', unidName: '?คัมภีร์ขอบทองคำขาว', type: 'shield', slot: 'shield', identifyTier: 4, setId: 'set_astral_archmage', ac: 3, intBonus: 4, pieBonus: 4, price: 1750, classes: ['mage','priest','bishop'], desc: 'คัมภีร์โบราณที่ยกระดับทั้งเวทโจมตีและเวทเยียวยา!' },

    // --- Relics ---
    luck_charm:      { id: 'luck_charm',      name: 'แหวนโจรเงา (Thief Ring)',             unidName: '?แหวนเงินสลักลาย',   type: 'relic', slot: 'relic', identifyTier: 2, ac: 1, agiBonus: 2, lukBonus: 3, price: 260,  classes: ['fighter','mage','priest','thief','samurai','lord','bishop','ninja'] },
    vanguard_signet: { id: 'vanguard_signet', name: 'แหวนตราอัศวินรุ่งอรุณ (Vanguard Signet)', unidName: '?แหวนตราสิงโต',   type: 'relic', slot: 'relic', identifyTier: 2, setId: 'set_dawn_vanguard', ac: 2, strBonus: 2, vitBonus: 2, price: 480,  classes: ['fighter','mage','priest','thief','samurai','lord','bishop','ninja'], desc: 'ของที่ระลึกจากเซอร์โรแลนด์ เสริมความแกร่งและป้องกัน' },
    amulet_ward:     { id: 'amulet_ward',     name: 'จี้หยกคุ้มภัย (Ward Amulet)',          unidName: '?จี้หยกสีมรกต',      type: 'relic', slot: 'relic', identifyTier: 3, ac: 3, vitBonus: 3, price: 620,  classes: ['fighter','mage','priest','thief','samurai','lord','bishop','ninja'] },
    seal_of_aldenar: { id: 'seal_of_aldenar', name: 'ตราแห่งกษัตริย์อัลเดนาร์ (Royal Seal Relic)', unidName: '?ตราทองคำสุริยัน', type: 'relic', slot: 'relic', identifyTier: 5, setId: 'set_sovereign_legend', ac: 4, strBonus: 2, intBonus: 2, pieBonus: 2, regen: 2, price: 3200, classes: ['fighter','mage','priest','thief','samurai','lord','bishop','ninja'], desc: 'พรศักดิ์สิทธิ์ของปฐมกษัตริย์ ฟื้นฟู HP และยกระดับทุกสายพลัง!' },
    grand_sage_crown: {
      id: 'grand_sage_crown', name: 'รัดเกล้าดาราปราชญ์ (Astral Sage Circlet)', unidName: '?รัดเกล้าเงินฝังไพลิน', icon: 'assets/items/amulet_ward.png',
      type: 'relic', slot: 'relic', identifyTier: 4, isRare: true, setId: 'set_astral_archmage', ac: 3, intBonus: 4, pieBonus: 4, lukBonus: 2, price: 4400,
      classes: ['fighter','mage','priest','thief','samurai','lord','bishop','ninja'],
      desc: '[เครื่องรางแรร์] มงกุฎเงินของสภาปราชญ์โบราณ เร่งสติปัญญาและศรัทธาสูงสุด'
    },
    cursed_ring:     { id: 'cursed_ring',     name: 'แหวนคำสาปมืด (Ring of Despair)',      unidName: '?แหวนนิลดำ',         type: 'relic', slot: 'relic', identifyTier: 2, ac: -3, cursed: true, price: 20, classes: ['fighter','mage','priest','thief','samurai','lord','bishop','ninja'] },

    // --- Consumables ---
    potion_hp:        { id: 'potion_hp',        name: 'ยาฟื้นพลัง (Healing Potion)',         type: 'consumable', effect: 'heal',         power: 35,  price: 30,  desc: 'ฟื้นฟูพลังชีวิต 35 HP ให้สมาชิก 1 คน' },
    hi_potion:        { id: 'hi_potion',        name: 'ยาฟื้นพลังชั้นสูง (High Potion)',       type: 'consumable', effect: 'heal',         power: 90,  price: 85,  desc: 'ฟื้นฟูพลังชีวิต 90 HP ให้สมาชิก 1 คน' },
    mega_potion:      { id: 'mega_potion',      name: 'น้ำทิพย์สุริยัน (Solar Elixir)',       type: 'consumable', effect: 'heal',         power: 200, price: 210, desc: 'ฟื้นฟูพลังชีวิต 200 HP ให้สมาชิก 1 คน' },
    party_salve:      { id: 'party_salve',      name: 'ศิลาแสงเยียวยาหมู่ (Radiant Salve)',    type: 'consumable', effect: 'heal_party',   power: 75,  price: 290, desc: 'ฟื้นฟูพลังชีวิต 75 HP ให้สมาชิกทุกคนในปาร์ตี้!' },
    ether_dew:        { id: 'ether_dew',        name: 'น้ำค้างมานา (Arcane Ether)',          type: 'consumable', effect: 'mp',           power: 2,   price: 150, desc: 'ฟื้นฟูแต้มเวทมนตร์ (MP) ทุกระดับ +2 แต้ม ให้สมาชิก 1 คน' },
    royal_ether:      { id: 'royal_ether',      name: 'หยดดาราสวรรค์ (Starlight Ambrosia)',  type: 'consumable', effect: 'mp_all',       power: 99,  price: 480, desc: 'ฟื้นฟูแต้มเวทมนตร์ (MP) เต็มทุกช่องและ HP +120 ให้ 1 คน!' },
    antidote:         { id: 'antidote',         name: 'ยาถอนพิษสมุนไพร (Antidote Herb)',     type: 'consumable', effect: 'cure_poison',  power: 0,   price: 24,  desc: 'รักษาอาการติดพิษ (POISON)' },
    smelling_salt:    { id: 'smelling_salt',    name: 'เกลือหอมปลุกสติ (Awakening Salt)',    type: 'consumable', effect: 'cure_para',    power: 0,   price: 45,  desc: 'คลายอาการอัมพาต (PARA) หลับ (SLEEP) และใบ้ (SILENCE)' },
    torch_scroll:     { id: 'torch_scroll',     name: 'ม้วนคาถาแสงสว่าง (Scroll of Light)',   type: 'consumable', effect: 'light',        power: 120, price: 40,  desc: 'จุดแสงเวทมนตร์ส่องทางในดันเจี้ยนและเขตมืด 120 ก้าว' },
    warp_scroll:      { id: 'warp_scroll',      name: 'ม้วนคาถากลับปราการ (Return Scroll)',   type: 'consumable', effect: 'warp_town',    power: 0,   price: 135, desc: 'พากองกำลังวาร์ปจากดันเจี้ยนกลับสู่ปราการอัลเดนการ์ดทันที!' },
    purifying_salts:  { id: 'purifying_salts',  name: 'เกลือศักดิ์สิทธิ์ชำระเงา (Purifying Salts)', icon: 'assets/items/smelling_salt.png', type: 'consumable', effect: 'purify', power: 28, price: 90, desc: 'สลายไอหมอกแห่งห้วงเหวที่เกาะกุมปาร์ตี้ลง -28%' },
    purifying_elixir: { id: 'purifying_elixir', name: 'น้ำทิพย์ดาราชำระอเวจี (Starlight Purifier)', icon: 'assets/items/royal_ether.png', type: 'consumable', effect: 'purify_party', power: 65, healPower: 45, price: 260, desc: 'ชำระไอหมอกแห่งห้วงเหว -65% พร้อมฟื้นฟู +45 HP ให้ทั้งปาร์ตี้!' },

    // --- Keys ---
    bronze_key:       { id: 'bronze_key',       name: 'กุญแจสัมฤทธิ์ผู้พิทักษ์ (Bronze Crypt Key)',    type: 'key', price: 0, desc: 'ปลดล็อกจากแท่นคบเพลิงรุ่งอรุณ ใช้ไขประตูห้องบอสชั้น B1F' },
    silver_key:       { id: 'silver_key',       name: 'กุญแจเงินจอมเวท (Silver Sanctum Key)',         type: 'key', price: 0, desc: 'ปลดล็อกจากแท่นผลึกสามธาตุ ใช้ไขประตูห้องบัลลังก์ชั้น B2F' },
    runeforge_key:    { id: 'runeforge_key',    name: 'กุญแจเหล็กไหลรูน (Runeforge Seal Key)',        type: 'key', price: 0, desc: 'ปลดล็อกจากกลไกวาล์วเตาหลอม ใช้ไขประตูโถงดูร์กานชั้น B3F' },
    eclipse_key:      { id: 'eclipse_key',      name: 'กุญแจทับทิมจันทราคราส (Crimson Eclipse Key)',   type: 'key', price: 0, desc: 'ปลดล็อกจากแท่นกระจกจันทรา ใช้ไขประตูวิหารในชั้น B4F' },
    abyssal_sigil:    { id: 'abyssal_sigil',    name: 'ตราเบิกเนตรอเวจี (Abyssal Sovereign Sigil)',   type: 'key', price: 0, desc: 'จตุรผนึกที่ประสานสมบูรณ์ ใช้เปิดทวารบัลลังก์มาลาคอร์ชั้น B5F!' },
    void_key:         { id: 'void_key',         name: 'กุญแจสุญญตาอนันตกาล (Eternal Void Key)',        icon: 'assets/items/abyssal_sigil.png', type: 'key', price: 0, desc: 'กุญแจดารามืดจากแท่นปริศนาดาราดับ ใช้เปิดห้องมหาบอสลับชั้น B6F!' },
    sovereign_crest:  { id: 'sovereign_crest',  name: 'ตราศักดิ์สิทธิ์แห่งดาบและมนตรา (Crest of Sword & Magic)', type: 'key', price: 0, desc: 'มหาสมบัติศักดิ์สิทธิ์สูงสุดแห่งอาณาจักรที่ชิงคืนจากมังกรเงามาลาคอร์สำเร็จ!' },

    // --- Side Quest & Achievement Exclusive Rare Equipment ---
    sunleaf_pendant:  { id: 'sunleaf_pendant',  name: 'จี้พฤกษาอรุณ (Sunleaf Charm)',              unidName: '?จี้สมุนไพรถักเงิน', type: 'relic',  slot: 'relic',  identifyTier: 2, isRare: true, ac: 2, pieBonus: 2, regen: 1, price: 320, classes: ['fighter','mage','priest','thief','samurai','lord','bishop','ninja'], desc: 'เครื่องรางถักมือจากหนูน้อยเอลิน่า อบอุ่นด้วยคำอธิษฐาน ฟื้นฟู HP +1 ทุกก้าวเดิน' },
    starfall_claymore:{ id: 'starfall_claymore',name: 'ดาบดาราหลอมอัสนี (Starforged Rare Blade)', unidName: '?ดาบเหล็กดารา',      type: 'weapon', slot: 'weapon', weaponCat: 'sword', twoHanded: true, identifyTier: 4, isRare: true, setId: 'set_runeforge_titan', vsConstruct: 1.30, atk: 31, hit: 9, crit: 16, strBonus: 2, agiBonus: 1, range: 'short', price: 1950, classes: ['fighter','samurai','lord'], desc: '[ดาบใหญ่สองมือแรร์] ตีจากแร่อุกกาบาตดาราและแก่นเพลิงโกเลม คมกริบและผ่าเกราะรุนแรง!' },
    crimson_fang_bow: { id: 'crimson_fang_bow', name: 'คันศรเขี้ยวจันทรา (Moonfang Rare Bow)',     unidName: '?คันศรเอ็นอสูร',     type: 'weapon', slot: 'weapon', weaponCat: 'bow',   twoHanded: true, isBow: true, identifyTier: 4, isRare: true, setId: 'set_crimson_eclipse', vsDemon: 1.30, vsBeast: 1.30, atk: 33, hit: 10, crit: 19, agiBonus: 2, range: 'long', price: 2450, classes: ['fighter','thief','samurai','ninja'], desc: '[ธนูแรร์สองมือ] ขึ้นสายด้วยเอ็นคิเมร่าผสานผลึกแสงจันทร์ สังหารปีศาจและอสูร +30% จากแถวหลัง!' },
    wyrmscale_mantle: { id: 'wyrmscale_mantle', name: 'เสื้อคลุมเกล็ดออบซิเดียน (Obsidian Wyrm Cloak)', unidName: '?เสื้อคลุมเกล็ดมังกรดำ', type: 'armor', slot: 'armor', identifyTier: 5, isRare: true, setId: 'set_sovereign_legend', ac: 9, intBonus: 3, pieBonus: 3, agiBonus: 2, regen: 2, price: 3400, classes: ['mage','priest','thief','samurai','lord','bishop','ninja'], desc: 'อาภรณ์แรร์ทอจากเกล็ดไวเวิร์นอเวจี ต้านทานเพลิงมืดและฟื้นฟู HP ทุกก้าวเดิน!' },
    medal_of_valor:   { id: 'medal_of_valor',   name: 'เหรียญตราผู้พิทักษ์อัลเดนการ์ด (Bastion Valor Medal)', unidName: '?เหรียญตราทองเหลือง', type: 'relic', slot: 'relic', identifyTier: 3, isRare: true, ac: 3, strBonus: 2, agiBonus: 2, lukBonus: 2, price: 1200, classes: ['fighter','mage','priest','thief','samurai','lord','bishop','ninja'], desc: 'เหรียญเกียรติยศมอบแก่ผู้กล้าที่ปราบอสูรครบ 100 ตน เสริมพลังรบและโชคชะตา' },
    crown_of_mastery: { id: 'crown_of_mastery', name: 'ตราปราชญ์พิชิตเขาวงกต (Grandmaster Emblem)', unidName: '?ตราดาราทองคำขาว', type: 'relic', slot: 'relic', identifyTier: 5, isRare: true, ac: 5, strBonus: 3, intBonus: 3, pieBonus: 3, lukBonus: 3, regen: 2, price: 4500, classes: ['fighter','mage','priest','thief','samurai','lord','bishop','ninja'], desc: 'สุดยอดเครื่องรางเกียรติยศสำหรับตำนานผู้พิชิตความสำเร็จแห่งปราการดาบและมนตรา!' },

    // --- Side Quest Key Materials ---
    dawn_dew_herb:       { id: 'dawn_dew_herb',       name: 'หญ้าหยาดอรุณเรืองแสง (Dawn Dewgrass)',         type: 'quest', price: 0, desc: 'สมุนไพรศักดิ์สิทธิ์จากซอกหินชื้นใกล้น้ำพุ B1F ใช้ต้มยารักษาพิษไออเวจีให้หนูน้อยเอลิน่า' },
    vanguard_tag:        { id: 'vanguard_tag',        name: 'ป้ายโลหะกองลาดตระเวน (Vanguard Insignia)',     type: 'quest', price: 0, desc: 'ป้ายจารึกชื่อทหารหน่วยลาดตระเวนที่ 3 ผู้สละชีพในชั้น B1F เพื่อนำกลับคืนสู่ครอบครัว' },
    arcane_ledger:       { id: 'arcane_ledger',       name: 'สมุดรหัสคลังเวทหลวง (Royal Arcane Ledger)',     type: 'quest', price: 0, desc: 'สมุดบัญชีรหัสผนึกมานาสำรองของเมืองที่ถูกจอมเวทมนตร์ดำขโมยไปซ่อนในเขตมืดชั้น B2F' },
    widow_venom_sac:     { id: 'widow_venom_sac',     name: 'ถุงพิษใยทมิฬ (Black Widow Venom Sac)',         type: 'quest', price: 0, desc: 'ต่อมพิษเข้มข้นจากแมงมุมแม่ม่ายทมิฬ สำหรับสกัดเซรุ่มคลายอัมพาตที่วิหารแสงดารา' },
    starfall_ore:        { id: 'starfall_ore',        name: 'แร่อุกกาบาตดารา (Starfall Meteorite Ore)',     type: 'quest', price: 0, desc: 'ก้อนแร่สีครามทองจากยุคบรรพกาลในเหมืองลึก B3F วัตถุดิบหลักสำหรับตีดาบแรร์ของวาลดอร์' },
    golem_fire_core:     { id: 'golem_fire_core',     name: 'แก่นเพลิงโกเลมเหล็กไหล (Runeforge Flame Core)', type: 'quest', price: 0, desc: 'แกนความร้อนสูงจากอกของโกเลมเหล็กไหล ใช้เร่งเปลวไฟเตาหลอมตีดาบแรร์' },
    chimera_sinew:       { id: 'chimera_sinew',       name: 'เอ็นคิเมร่าเพลิงอเวจี (Hellfire Sinew)',        type: 'quest', price: 0, desc: 'เส้นเอ็นเหนียวทนไฟจากคิเมร่าสามเศียร วัตถุดิบชั้นเลิศสำหรับขึ้นสายคันศรแรร์' },
    lunar_shard:         { id: 'lunar_shard',         name: 'ผลึกแสงจันทร์บริสุทธิ์ (Pure Lunar Prism)',     type: 'quest', price: 0, desc: 'ผลึกเงินบริสุทธิ์ในโถงวิหารชั้น B4F ช่วยนำวิถีลูกธนูให้ทะลวงความมืด' },
    obsidian_wyrm_scale: { id: 'obsidian_wyrm_scale', name: 'เกล็ดไวเวิร์นออบซิเดียน (Obsidian Scale)',      type: 'quest', price: 0, desc: 'เกล็ดมังกรดำแข็งแกร่งจากชั้น B5F ใช้ถักทอเสื้อคลุมป้องกันเพลิงอเวจี' },

    // --- Monster Part-Break Materials ---
    part_obsidian_plate:  { id: 'part_obsidian_plate',  name: 'เศษเกราะออบซิเดียน (Obsidian Plate Shard)',   icon: 'assets/items/plate_mail.png',          type: 'quest', isMonsterPart: true, price: 0, desc: 'ชิ้นส่วนเกราะทมิฬจากการทำลายเกราะอัศวินออบซิเดียนและโครงกระดูกเกราะดำ ใช้หลอมที่โรงหลอมอสูร' },
    part_lich_phylactery: { id: 'part_lich_phylactery', name: 'เสี้ยวผลึกวิญญาณมรกต (Emerald Soul Shard)',   icon: 'assets/items/lunar_shard.png',         type: 'quest', isMonsterPart: true, price: 0, desc: 'เสี้ยวภาชนะวิญญาณจากการทำลายจุดอ่อนจอมเวทมอร์วาธ แวมไพร์ขุนนาง และอสูรกรดใส' },
    part_troll_marrow:    { id: 'part_troll_marrow',    name: 'ไขกระดูกอสูรคลั่ง (Berserker Marrow)',        icon: 'assets/items/widow_venom_sac.png',     type: 'quest', isMonsterPart: true, price: 0, desc: 'แก่นพลังฟื้นฟูจากการทำลายจุดอ่อนออร์คเกราะเหล็ก โอเกอร์ มิโนทอร์ และโทรลล์โลหิตคลั่ง' },
    part_runeforge_slag:  { id: 'part_runeforge_slag',  name: 'แร่เหล็กไหลหลอมแมกม่า (Runeforge Magma Core)', icon: 'assets/items/golem_fire_core.png',     type: 'quest', isMonsterPart: true, price: 0, desc: 'เหล็กไหลร้อนระอุจากการทำลายเกราะขุนค้อนดูร์กานและโกเลมเหล็กไหลโบราณ' },
    part_crimson_fang:    { id: 'part_crimson_fang',    name: 'เขี้ยวโลหิตจันทราคราส (Crimson Eclipse Fang)', icon: 'assets/items/chimera_sinew.png',       type: 'quest', isMonsterPart: true, price: 0, desc: 'เขี้ยวอาบพลังจันทราสีเลือดจากการทำลายจุดอ่อนอัครทูตเวลิสและคิเมร่าสามเศียร' },
    part_malakor_horn:    { id: 'part_malakor_horn',    name: 'เขาจักรพรรดิมังกรเงา (Malakor Sovereign Horn)', icon: 'assets/items/obsidian_wyrm_scale.png', type: 'quest', isMonsterPart: true, price: 0, desc: 'สุดยอดวัตถุดิบระดับตำนานจากการทำลายจุดอ่อนมังกรเงามาลาคอร์ ไวเวิร์น และราชันย์อเวจี' },

    // --- Monster Forge Exclusive Equipment ---
    dreadknight_cleaver:  { id: 'dreadknight_cleaver',  name: 'ดาบยักษ์ผ่าเกราะออบซิเดียน (Dreadknight Cleaver)', unidName: '?ดาบใหญ่เหล็กทมิฬ', icon: 'assets/items/long_sword.png', isForged: true, type: 'weapon', slot: 'weapon', weaponCat: 'sword', twoHanded: true, identifyTier: 2, atk: 23, hit: 6, crit: 12, strBonus: 2, partBreakBonus: 30, range: 'short', price: 780, classes: ['fighter','samurai','lord'], desc: '[ศาสตราโรงหลอม • สองมือ] ตีจากเศษเกราะออบซิเดียน ทำลายเกราะชิ้นส่วนอสูรแรงขึ้น +30%!' },
    morvath_soul_wand:    { id: 'morvath_soul_wand',    name: 'คฑาวิญญาณมรกตมอร์วาธ (Morvath Soul Wand)', unidName: '?คฑาผลึกมรกต', icon: 'assets/items/archmage_staff.png', isForged: true, type: 'weapon', slot: 'weapon', weaponCat: 'staff', twoHanded: false, identifyTier: 3, setId: 'set_astral_archmage', atk: 16, hit: 6, intBonus: 5, pieBonus: 3, regen: 1, range: 'long', price: 1250, classes: ['mage','priest','bishop'], desc: '[ศาสตราโรงหลอม] ผสานเสี้ยววิญญาณมอร์วาธ เร่งพลังเวททั้งสองสายและฟื้นฟู HP ทุกก้าว' },
    trollblood_aegis:     { id: 'trollblood_aegis',     name: 'โล่ปราการโลหิตอสูร (Trollblood Bulwark)', unidName: '?โล่กระดูกหุ้มเหล็ก', icon: 'assets/items/dwarven_aegis.png', isForged: true, type: 'shield', slot: 'shield', identifyTier: 3, ac: 6, vitBonus: 3, regen: 2, price: 1400, classes: ['fighter','priest','samurai','lord'], desc: '[ศาสตราโรงหลอม] หล่อเลี้ยงด้วยไขกระดูกโทรลล์ ฟื้นฟู HP +2 ทุกก้าวและเสริมความอึดสูงสุด!' },
    durgan_magma_mail:    { id: 'durgan_magma_mail',    name: 'เกราะศึกแมกม่าดูร์กาน (Durgan Magma Plate)', unidName: '?เกราะเพลิงเหล็กไหล', icon: 'assets/items/runeforge_plate.png', isForged: true, type: 'armor', slot: 'armor', identifyTier: 4, setId: 'set_runeforge_titan', ac: 10, strBonus: 2, vitBonus: 3, regen: 1, price: 2300, classes: ['fighter','samurai','lord','priest'], desc: '[ศาสตราโรงหลอม] เกราะเหล็กไหลชุบแก่นแมกม่า แข็งแกร่งดั่งป้อมปราการเดินได้!' },
    crimson_eclipse_ring: { id: 'crimson_eclipse_ring', name: 'แหวนเขี้ยวจันทราคราส (Crimson Eclipse Signet)', unidName: '?แหวนเขี้ยวทับทิม', icon: 'assets/items/vanguard_signet.png', isForged: true, type: 'relic', slot: 'relic', identifyTier: 4, setId: 'set_crimson_eclipse', ac: 3, strBonus: 2, intBonus: 2, agiBonus: 3, crit: 12, price: 2550, classes: ['fighter','mage','priest','thief','samurai','lord','bishop','ninja'], desc: '[ศาสตราโรงหลอม] แหวนเขี้ยวอสูรจันทรา เร่งความเร็ว อัตราคริติคอล และพลังรบทุกด้าน!' },
    malakor_abyss_blade:  { id: 'malakor_abyss_blade',  name: 'มหาดาบราชันย์มังกรอเวจี (Malakor Abyssal Sovereign)', unidName: '?มหาดาบเขามังกรดำ', icon: 'assets/items/muramasa.png', isForged: true, type: 'weapon', slot: 'weapon', weaponCat: 'sword', twoHanded: true, identifyTier: 5, setId: 'set_sovereign_legend', vsDragon: 1.35, vsDemon: 1.25, atk: 46, hit: 13, crit: 28, strBonus: 3, agiBonus: 2, regen: 2, partBreakBonus: 35, range: 'long', price: 7400, classes: ['fighter','samurai','lord','ninja'], desc: '[สุดยอดศาสตราโรงหลอม • สองมือ] ตีจากเขามาลาคอร์ ฟาดฟันได้ทุกแถวและบดขยี้มังกร +35%!' },
    // Boss Rematch Mastery Rare Rewards (Lv.5 & Lv.10)
    echo_soul_signet:     { id: 'echo_soul_signet',     name: 'แหวนวิญญาณอเวจี (Abyssal Echo Signet)', unidName: '?แหวนอักขระวิญญาณ', icon: 'assets/items/vanguard_signet.png', isRare: true, type: 'relic', slot: 'relic', identifyTier: 5, ac: 4, strBonus: 3, intBonus: 3, pieBonus: 3, agiBonus: 2, crit: 10, regen: 2, price: 4200, classes: ['fighter','mage','priest','thief','samurai','lord','bishop','ninja'], desc: '[แรร์พิเศษ • วิญญาณบอส Lv.5] แหวนที่กลั่นจากจิตวิญญาณบอสระดับ 5 เสริมพลังรบ คริติคอล และฟื้นฟู HP!' },
    eternal_echo_crown:   { id: 'eternal_echo_crown',   name: 'มงกุฎวิญญาณนิรันดร์ (Eternal Echo Crown)', unidName: '?มงกุฎดาราวิญญาณ', icon: 'assets/items/crown_of_mastery.png', isRare: true, type: 'relic', slot: 'relic', identifyTier: 5, ac: 6, strBonus: 5, intBonus: 5, pieBonus: 5, agiBonus: 4, lukBonus: 4, crit: 18, regen: 4, price: 9600, classes: ['fighter','mage','priest','thief','samurai','lord','bishop','ninja'], desc: '[สุดยอดแรร์ • วิญญาณบอส Lv.10] มงกุฎศักดิ์สิทธิ์จากชัยชนะเหนือวิญญาณบอสระดับสูงสุด 10 ยกระดับทุกสถานะสู่จุดสูงสุด!' }
  },

  // --- Equipment Set Bonuses (5 Sets, 2-Piece & 3-Piece Tiers) ---
  equipmentSets: {
    set_dawn_vanguard: {
      id: 'set_dawn_vanguard',
      name: 'ชุดอัศวินรุ่งอรุณ (Dawn Vanguard)',
      desc: 'ยุทโธปกรณ์เกียรติยศของกองอัศวินรุ่งอรุณแห่งอัลเดนการ์ด',
      items: ['long_sword', 'plate_mail', 'heater_shield', 'vanguard_signet', 'sanctum_archplate'],
      bonuses: {
        2: { ac: 2, maxHp: 14, label: '2 ชิ้น: AC +2, Max HP +14' },
        3: { atk: 5, strBonus: 2, regen: 1, label: '3 ชิ้น: ATK +5, STR +2, ฟื้น HP +1/ก้าว' }
      }
    },
    set_runeforge_titan: {
      id: 'set_runeforge_titan',
      name: 'ชุดขุนศึกเตาหลอมรูน (Runeforge Titan)',
      desc: 'ศาสตราและเกราะเหล็กไหลโบราณแห่งตระกูลคนแคระดูร์กาน',
      items: ['runeforge_axe', 'runeforge_plate', 'dwarven_aegis', 'durgan_magma_mail', 'starfall_claymore'],
      bonuses: {
        2: { atk: 6, vitBonus: 2, label: '2 ชิ้น: ATK +6, VIT +2' },
        3: { ac: 3, maxHp: 24, partBreakBonus: 25, label: '3 ชิ้น: AC +3, Max HP +24, ทำลายชิ้นส่วน +25%' }
      }
    },
    set_crimson_eclipse: {
      id: 'set_crimson_eclipse',
      name: 'ชุดรัตติกาลจันทราสีชาด (Crimson Eclipse)',
      desc: 'เครื่องทรงนักล่าเงาและอัครทูตแห่งวิหารจันทราสีเลือด',
      items: ['nightfall_wakizashi', 'crimson_fang_bow', 'crimson_vestment', 'crimson_eclipse_ring', 'eclipse_halberd'],
      bonuses: {
        2: { crit: 8, agiBonus: 2, label: '2 ชิ้น: CRIT +8%, AGI +2' },
        3: { atk: 8, hit: 4, lukBonus: 3, label: '3 ชิ้น: ATK +8, HIT +4, LUK +3' }
      }
    },
    set_astral_archmage: {
      id: 'set_astral_archmage',
      name: 'ชุดมหาปราชญ์ดาราเวท (Astral Archon)',
      desc: 'ศาสตราเวทและอาภรณ์ดาราของสภาจอมเวทสูงสุด',
      items: ['archmage_staff', 'abyssal_scepter', 'morvath_soul_wand', 'mystic_robe', 'astral_grimoire', 'grand_sage_crown'],
      bonuses: {
        2: { intBonus: 3, pieBonus: 2, label: '2 ชิ้น: INT +3, PIE +2' },
        3: { ac: 3, spellPowerPct: 18, regen: 1, label: '3 ชิ้น: AC +3, อานุภาพเวท +18%, ฟื้น HP +1/ก้าว' }
      }
    },
    set_sovereign_legend: {
      id: 'set_sovereign_legend',
      name: 'ชุดราชันย์แห่งอัลเดนการ์ด (Sovereign Legend)',
      desc: 'มหาศาสตราและเครื่องทรงระดับตำนานของปฐมกษัตริย์',
      items: ['excalibur_seal', 'muramasa', 'malakor_abyss_blade', 'eternal_abyss_blade', 'lords_garb', 'wyrmscale_mantle', 'aegis_shield', 'seal_of_aldenar'],
      bonuses: {
        2: { atk: 7, ac: 3, regen: 2, label: '2 ชิ้น: ATK +7, AC +3, ฟื้น HP +2/ก้าว' },
        3: { strBonus: 3, intBonus: 3, pieBonus: 3, crit: 10, maxHp: 35, label: '3 ชิ้น: STR/INT/PIE +3, CRIT +10%, Max HP +35' }
      }
    }
  },

  // --- Sub-Skills (Balanced Passive Masteries Unlocked via Level-Up SP) ---
  subSkills: {
    blade_mastery: {
      id: 'blade_mastery', name: 'ชำนาญศาสตรา (Weapon Mastery)', maxRank: 3, costPerRank: 1,
      desc: 'ฝึกฝนท่วงท่าการใช้อาวุธทุกชนิด เพิ่ม ATK +2 และความแม่นยำ HIT +2 ต่อระดับ',
      effectLabel: (r) => `ATK +${r * 2}, HIT +${r * 2}`
    },
    two_hand_focus: {
      id: 'two_hand_focus', name: 'วิชาสองมือผ่าเกราะ (Two-Handed Focus)', maxRank: 3, costPerRank: 1,
      desc: 'เมื่อถืออาวุธสองมือหรือคันธนู เพิ่ม ATK +3 และอัตราคริติคอล +3% ต่อระดับ',
      effectLabel: (r) => `เมื่อถือ 2 มือ/ธนู: ATK +${r * 3}, CRIT +${r * 3}%`
    },
    shield_bastion: {
      id: 'shield_bastion', name: 'ปราการโล่พิทักษ์ (Shield Bastion)', maxRank: 3, costPerRank: 1,
      desc: 'เมื่อสวมใส่โล่หรือคัมภีร์มือซ้าย เพิ่ม AC +1 และ Max HP +8 ต่อระดับ',
      effectLabel: (r) => `เมื่อถือโล่/คัมภีร์: AC +${r}, Max HP +${r * 8}`
    },
    trap_sense: {
      id: 'trap_sense', name: 'สัมผัสกลไกกับดัก (Trap Disarm Lore)', maxRank: 3, costPerRank: 1,
      desc: 'เพิ่มความแม่นยำในการส่องและปลดกลไกหีบสมบัติ +8% ต่อระดับ',
      effectLabel: (r) => `โอกาสส่อง/ปลดกับดัก +${r * 8}%`
    },
    appraisal_eye: {
      id: 'appraisal_eye', name: 'เนตรประเมินโบราณวัตถุ (Appraisal Eye)', maxRank: 3, costPerRank: 1,
      desc: 'เพิ่มอัตราสำเร็จการส่องไอเทมของสังฆราช +10%/ระดับ และลดค่าร้านประเมิน -8%/ระดับ',
      effectLabel: (r) => `ส่องไอเทม +${r * 10}%, ส่วนลดประเมิน -${r * 8}%`
    },
    arcane_channel: {
      id: 'arcane_channel', name: 'สมาธิร่ายมนตรา (Arcane Channeling)', maxRank: 3, costPerRank: 1,
      desc: 'ยกระดับอานุภาพเวทโจมตีและเวทฟื้นฟูทั้งหมดขึ้น +6% ต่อระดับ',
      effectLabel: (r) => `อานุภาพเวทมนตร์ +${r * 6}%`
    },
    iron_constitution: {
      id: 'iron_constitution', name: 'กายาเหล็กไหล (Iron Constitution)', maxRank: 3, costPerRank: 1,
      desc: 'เสริมสร้างความทนทาน เพิ่ม Max HP +10 และต้านทานสถานะผิดปกติ +6% ต่อระดับ',
      effectLabel: (r) => `Max HP +${r * 10}, ต้านสถานะ +${r * 6}%`
    },
    part_breaker: {
      id: 'part_breaker', name: 'เนตรผ่าจุดอ่อนอสูร (Weakpoint Breaker)', maxRank: 3, costPerRank: 1,
      desc: 'เล็งทำลายเกราะและชิ้นส่วนสำคัญของอสูร (Part Break) แรงขึ้น +12% ต่อระดับ',
      effectLabel: (r) => `ทำลายชิ้นส่วนอสูร +${r * 12}%`
    }
  },

  // --- Secret Party Combos (Triggered by Formation & Action Synergy in Combat) ---
  secretCombos: [
    {
      id: 'combo_spellblade_storm',
      name: 'พายุศาสตราอัคคี (Spellblade Tempest)',
      hint: 'แถวหน้าใช้สกิลฟาดฟันกายภาพ ประสานกับแถวหลังร่ายเวทเพลิง (IGNIS / PYRA / INFERNO) ในเทิร์นเดียวกัน',
      desc: 'คมดาบแนวหน้าดูดซับเปลวเพลิงอาเคนแล้วระเบิดคลื่นไฟผ่ากลุ่มศัตรูซ้ำอย่างรุนแรง!',
      type: 'aoe_fire', powerMult: 0.75
    },
    {
      id: 'combo_holy_judgement',
      name: 'ทัณฑ์สวรรค์คู่ขนาน (Twin Sacred Judgment)',
      hint: 'แถวหน้า (ลอร์ด/นักรบ) ใช้สกิลโจมตี ประสานกับแถวหลังร่าย SOLARIS หรือขับไล่ผีดิบ',
      desc: 'เสาแสงศักดิ์สิทธิ์ฟาดทับคมดาบ ชำระล้างศัตรู (แรง 1.6x ต่อผีดิบ) พร้อมฟื้นฟู HP ทั้งปาร์ตี้!',
      type: 'holy_burst', powerMult: 0.80, partyHeal: 18
    },
    {
      id: 'combo_shadow_pin',
      name: 'ศรตรึงเงาสังหาร (Shadow Pin Execution)',
      hint: 'ผู้ถือธนูยิงจากแถวหลัง ประสานกับโจรหรือนินจาใช้สกิลจู่โจมจุดอ่อน/ดาบเงาในเทิร์นเดียวกัน',
      desc: 'ลูกธนูตรึงเงาศัตรูเปิดช่องว่างให้คมมีดพุ่งเชือดจุดตายและกะเทาะเกราะชิ้นส่วนอย่างจัง!',
      type: 'crit_pierce', powerMult: 0.95, partMult: 1.5
    },
    {
      id: 'combo_aegis_phalanx',
      name: 'ค่ายกลโล่พิทักษ์ดารา (Starlight Phalanx)',
      hint: 'แนวหน้าตั้งการ์ดป้องกัน (Defend) ประสานกับแนวหลังร่ายพรเกราะ BENEDICT หรือ AEGIS',
      desc: 'โล่แนวหน้าสะท้อนอักขระศักดิ์สิทธิ์ ลด AC ทั้งปาร์ตี้ลงอีก -2 และฟื้นฟู HP แนวหน้าทันที!',
      type: 'party_guard', acBonus: 2, frontHeal: 22
    },
    {
      id: 'combo_elemental_cataclysm',
      name: 'มหาวิบัติทวิธาตุ (Twin Arcane Cataclysm)',
      hint: 'ผู้ร่ายเวท 2 คนประสานเวทสายฟ้า (FULGUR) และพายุน้ำแข็ง (GLACIES) ในเทิร์นเดียวกัน',
      desc: 'ไอเย็นยะเยือกและสายฟ้าฟาดปะทะกันเป็นพายุคริสตัลอัสนี กวาดล้างศัตรูทุกกลุ่มในฉาก!',
      type: 'all_storm', powerMult: 0.85
    },
    {
      id: 'combo_iaijutsu_eclipse',
      name: 'เพลงดาบผ่าจันทรา (Eclipse Cross Slash)',
      hint: 'ซามูไรใช้เพลงดาบอิไอ ประสานกับนินจาหรือนักรบใช้สกิลโจมตีในเทิร์นเดียวกัน',
      desc: 'รอยดาบคู่ตัดผ่าอากาศเป็นกากบาทสีเงิน สร้างความเสียหายทะลวงเกราะใส่กลุ่มศัตรู!',
      type: 'cross_slash', powerMult: 0.90
    }
  ],

  // ---Identify Difficulty Tiers (Cost & Required Bishop Mastery) ---
  identifyTiers: {
    1: { tier: 1, label: 'ระดับ 1 (ทั่วไป)',     shopCost: 45,  bishopBaseChance: 92, minBishopLv: 1 },
    2: { tier: 2, label: 'ระดับ 2 (ลงอาคม)',     shopCost: 110, bishopBaseChance: 78, minBishopLv: 2 },
    3: { tier: 3, label: 'ระดับ 3 (ศาสตราโบราณ)', shopCost: 240, bishopBaseChance: 64, minBishopLv: 4 },
    4: { tier: 4, label: 'ระดับ 4 (มหาศาสตราแรร์)', shopCost: 480, bishopBaseChance: 50, minBishopLv: 6 },
    5: { tier: 5, label: 'ระดับ 5 (ตำนานอเวจี)',   shopCost: 850, bishopBaseChance: 38, minBishopLv: 8 }
  },

  // --- Town NPCs (8 Frameless Waist-Up Characters) ---
  townNpcs: {
    commander: {
      id: 'commander',
      name: 'ผู้บัญชาการกาเร็ธ (Commander Gareth)',
      role: 'ผู้บัญชาการสูงสุดแห่งปราการอัลเดนการ์ด',
      art: 'assets/npcs/town_commander.png',
      quote: '“ทุกก้าวที่พวกเจ้ารุกคืบลงสู่ห้วงเหว คือความหวังของชาวอัลเดนการ์ดทุกคน มารายงานสถานการณ์และรับเสบียงศึกได้เสมอ!”'
    },
    innkeeper: {
      id: 'innkeeper',
      name: 'มาดามเอฟลีน (Madam Evelyne)',
      role: 'เจ้าของโรงแรมสายลมรุ่งอรุณ',
      art: 'assets/npcs/town_innkeeper.png',
      quote: '“เหนื่อยมาทั้งวันแล้วใช่ไหมจ๊ะ? พักเอนกายข้างเตาผิงอุ่นๆ ให้บาดแผลและแต้มเวทมนตร์ฟื้นคืนเต็มเปี่ยมก่อนออกเดินทางต่อเถิดนะ”'
    },
    sister: {
      id: 'sister',
      name: 'ซิสเตอร์เซเลสเทีย (Sister Celestia)',
      role: 'นักบวชหญิงเอกแห่งวิหารแสงดารา',
      art: 'assets/npcs/town_sister.png',
      quote: '“ขอแสงแห่งดวงดาราโอบอุ้มดวงวิญญาณผู้กล้า... ไม่ว่าคำสาปมืด พิษร้าย หรือไอหมอกอเวจี วิหารแห่งนี้พร้อมชำระล้างให้บริสุทธิ์เสมอค่ะ”'
    },
    merchant: {
      id: 'merchant',
      name: 'พ่อค้ากิลเบิร์ต (Master Gilbert)',
      role: 'ผู้จัดการคลังค้าศาสตราและประเมินวัตถุโบราณ',
      art: 'assets/npcs/town_merchant.png',
      quote: '“ตาถึงจริงๆ ที่แวะมา! มีทั้งยุทโธปกรณ์มาตรฐาน ศาสตราแรร์สั่งทำพิเศษราคาสูงลิบ และบริการส่องรูนไอเทมปริศนาทุกชิ้นเลยนะขอรับ!”'
    },
    dwarf_smith: {
      id: 'dwarf_smith',
      name: 'นายช่างใหญ่วาลดอร์ (Master Valdor)',
      role: 'ปรมาจารย์คนแคระเจ้าสำนักโรงหลอมอสูร',
      art: 'assets/npcs/town_dwarf_smith.png',
      quote: '“ฮ่าๆ! ได้ชิ้นส่วนเกราะหรือเขี้ยวอสูรติดมือกลับมาไหมล่ะ? โยนลงเตาแมกม่าของข้าได้เลย ข้าจะตีศาสตราระดับตำนานให้ชมเป็นขวัญตา!”'
    },
    bartender: {
      id: 'bartender',
      name: 'กัปตันแบรนน์ (Captain Brann)',
      role: 'อดีตนักผจญภัยตาเดียว • เจ้าของโรงเตี๊ยมดาบไขว้',
      art: 'assets/npcs/town_bartender.png',
      quote: '“ยินดีต้อนรับสู่โรงเตี๊ยมดาบไขว้! จะคัดเลือกผู้กล้าหน้าใหม่ จัดแถวรบ เปลี่ยนคลาส หรือฝึกควบวิชาสองอาชีพ ก็เชิญนั่งวางแผนที่โต๊ะข้าได้เลย!”'
    },
    guild_clerk: {
      id: 'guild_clerk',
      name: 'คลาร่า (Registrar Clara)',
      role: 'นายทะเบียนกระดานภารกิจและทำเนียบเกียรติยศ',
      art: 'assets/npcs/town_guild_clerk.png',
      quote: '“สวัสดีค่ะท่านผู้กล้า! วันนี้มีคำร้องขอความช่วยเหลือจากชาวเมือง และรางวัลขยายกระเป๋าสัมภาระรอให้ลงทะเบียนรับอยู่นะคะ”'
    },
    gatekeeper: {
      id: 'gatekeeper',
      name: 'เซอร์อัลดริก (Sir Aldric)',
      role: 'อัศวินผู้พิทักษ์ทางเข้าดันเจี้ยน',
      art: 'assets/npcs/town_gatekeeper.png',
      quote: '“เบื้องล่างบันไดศิลานี้คือดินแดนที่ไร้ความปรานี ตรวจสอบคบเพลิง เสบียงยา และแถวรบทั้งหกให้พร้อมก่อนก้าวลงสู่ทางเข้าดันเจี้ยน!”'
    }
  },

  shopStock: [
    'short_sword', 'long_sword', 'mace_blessed', 'dagger_keen', 'oak_staff', 'iron_spear', 'hunter_bow',
    'cloth_robe', 'leather_armor', 'chain_mail', 'buckler', 'heater_shield', 'spell_tome',
    'luck_charm', 'potion_hp', 'hi_potion', 'ether_dew', 'antidote', 'smelling_salt', 'purifying_salts', 'torch_scroll', 'warp_scroll'
  ],

  shopUnlocksByFloor: {
    2: ['katana_steel', 'plate_mail', 'mystic_robe'],
    3: ['flame_blade', 'holy_mace', 'shadow_kunai', 'mithril_mail', 'dwarven_aegis', 'amulet_ward', 'mega_potion', 'purifying_elixir'],
    4: ['runeforge_axe', 'silver_longbow', 'archmage_staff', 'crimson_vestment', 'party_salve', 'royal_ether', 'valdor_master_greatsword', 'grand_sage_crown'],
    5: ['eclipse_halberd', 'seraph_mace', 'nightfall_wakizashi', 'aegis_shield', 'astral_grimoire', 'astral_wind_bow', 'sanctum_archplate']
  },

  forgeRecipes: [
    {
      id: 'forge_purifying_elixir',
      resultId: 'purifying_elixir',
      goldCost: 95,
      tier: 1,
      materials: [{ itemId: 'part_obsidian_plate', count: 1 }],
      note: 'กลั่นเศษเกราะทมิฬด้วยไฟศักดิ์สิทธิ์เป็นน้ำทิพย์ชำระไอหมอกอเวจี'
    },
    {
      id: 'forge_dreadknight_cleaver',
      resultId: 'dreadknight_cleaver',
      goldCost: 320,
      tier: 1,
      materials: [{ itemId: 'part_obsidian_plate', count: 2 }],
      note: 'ดาบใหญ่สองมือผ่าเกราะ ทำลายชิ้นส่วนอสูรแรงขึ้น +30%'
    },
    {
      id: 'forge_morvath_soul_wand',
      resultId: 'morvath_soul_wand',
      goldCost: 680,
      tier: 2,
      materials: [{ itemId: 'part_lich_phylactery', count: 2 }, { itemId: 'part_obsidian_plate', count: 1 }],
      note: 'คฑาวิญญาณมรกต (ชิ้นส่วนชุดเซ็ตมหาปราชญ์ดาราเวท)'
    },
    {
      id: 'forge_trollblood_aegis',
      resultId: 'trollblood_aegis',
      goldCost: 760,
      tier: 2,
      materials: [{ itemId: 'part_troll_marrow', count: 3 }],
      note: 'โล่ฟื้นฟูพลังชีวิตอัตโนมัติทุกก้าวเดิน'
    },
    {
      id: 'forge_durgan_magma_mail',
      resultId: 'durgan_magma_mail',
      goldCost: 1250,
      tier: 3,
      materials: [{ itemId: 'part_runeforge_slag', count: 3 }, { itemId: 'part_troll_marrow', count: 2 }],
      note: 'เกราะศึกแมกม่าเหล็กไหล (ชิ้นส่วนชุดเซ็ตขุนศึกเตาหลอมรูน)'
    },
    {
      id: 'forge_crimson_eclipse_ring',
      resultId: 'crimson_eclipse_ring',
      goldCost: 1600,
      tier: 4,
      materials: [{ itemId: 'part_crimson_fang', count: 3 }, { itemId: 'part_lich_phylactery', count: 2 }],
      note: 'แหวนเขี้ยวจันทราคราส (ชิ้นส่วนชุดเซ็ตรัตติกาลจันทราสีชาด)'
    },
    {
      id: 'forge_malakor_abyss_blade',
      resultId: 'malakor_abyss_blade',
      goldCost: 3200,
      tier: 5,
      materials: [{ itemId: 'part_malakor_horn', count: 3 }, { itemId: 'part_runeforge_slag', count: 2 }, { itemId: 'part_crimson_fang', count: 2 }],
      note: 'มหาดาบสองมือเขามังกรเงา โจมตีได้ทั้งแถวหน้าและแถวหลัง!'
    }
  ],

  traps: [
    { id: 'none',       tier: 0, name: 'ไม่มีกับดัก (Safe)',              desc: 'ปลอดภัย เปิดได้ทันที' },
    { id: 'needle',     tier: 1, name: 'เข็มพิษซ่อนเร้น (Poison Needle)',  desc: 'ผู้เปิดติดสถานะพิษและเสียเลือดเล็กน้อย' },
    { id: 'bolt',       tier: 1, name: 'ลูกดอกกลไก (Crossbow Bolt)',       desc: 'ยิงลูกดอกเหล็กใส่ผู้เปิดอย่างรุนแรง' },
    { id: 'gas',        tier: 2, name: 'หมอกพิษฟุ้งกระจาย (Poison Mist)',  desc: 'ปล่อยหมอกพิษใส่สมาชิกในปาร์ตี้!' },
    { id: 'fire_rune',  tier: 2, name: 'อักขระเพลิง (Fire Rune Trap)',     desc: 'เปลวไฟเวทมนตร์ลุกไหม้ใส่ทั้งปาร์ตี้!' },
    { id: 'blaster',    tier: 3, name: 'คลื่นสลายมานา (Mage Blaster)',     desc: 'ดูดแต้มเวทมนตร์และทำให้ติดอาการชา!' },
    { id: 'teleporter', tier: 3, name: 'วงเวทเคลื่อนย้าย (Teleporter)',     desc: 'สุ่มวาร์ปปาร์ตี้ไปยังโถงอื่นในชั้นเดียวกัน!' }
  ],

  storyChapters: {
    1: {
      chapter: 'บทที่ 1: รอยแยกใต้สุสานรุ่งอรุณ',
      objective: 'สำรวจชั้น B1F ค้นหาเซอร์โรแลนด์ (11,7) ไขแท่นคบเพลิงทวิทิศ (10,14) และปราบอัศวินออบซิเดียน',
      commanderBrief: 'เมื่อหนึ่งเดือนก่อน ตราประทับโบราณใต้ป้อมปราการเกิดรอยร้าว กองอัศวินรุ่งอรุณนำโดยเซอร์โรแลนด์ลงไปตรวจสอบที่สุสานชั้น B1F แล้วขาดการติดต่อ จงลงไปค้นหาผู้รอดชีวิตและเปิดทางสู่ชั้นลึกลงไป!',
      supplyGold: 120,
      supplyItem: 'potion_hp',
      supplyLabel: 'เสบียงออกศึกบทที่ 1 (120 G + ยาฟื้นพลัง)'
    },
    2: {
      chapter: 'บทที่ 2: หอสมุดต้องสาปและอักขระที่สาบสูญ',
      objective: 'ร่วมมือกับนักปราชญ์ไลเรียในชั้น B2F (11,5) ถอดรหัสแท่นผลึกสามธาตุ (19,7) และโค่นจอมเวทมอร์วาธ',
      commanderBrief: 'เซอร์โรแลนด์ส่งข่าวกลับมาถึงป้อมแล้ว! เบื้องล่างสุสานคือหอสมุดโบราณที่จอมเวทมอร์วาธใช้ทำลายเสี้ยวผนึกเวท จงตามหาไลเรีย นักอักษรศาสตร์หลวงที่ล่วงหน้าลงไปก่อนหน้าพวกเจ้า!',
      supplyGold: 260,
      supplyItem: 'ether_dew',
      supplyLabel: 'งบสนับสนุนบทที่ 2 (260 G + น้ำค้างมานา)'
    },
    3: {
      chapter: 'บทที่ 3: เปลวไฟนิรันดร์แห่งโรงหลอมคนแคระ',
      objective: 'พบปรมาจารย์บรอมในเหมือง B3F (4,2) ปรับสมดุลวาล์วไอน้ำเตาหลอม (19,17) และปลดปล่อยขุนค้อนดูร์กาน',
      commanderBrief: 'บันทึกของมอร์วาธชี้ว่าประตูสู่ก้นเหวถูกตีขึ้นในเหมืองเหล็กไหลชั้น B3F เสียงค้อนยักษ์ยังคงดังก้องมาจากใต้พิภพ นายช่างใหญ่วาลดอร์ฝากบอกว่าบรรพบุรุษคนแคระอาจยังเฝ้าเตาหลอมอยู่ที่นั่น!',
      supplyGold: 480,
      supplyItem: 'mega_potion',
      supplyLabel: 'งบสนับสนุนบทที่ 3 (480 G + น้ำทิพย์สุริยัน)'
    },
    4: {
      chapter: 'บทที่ 4: เงาจันทราสีเลือดเหนือวิหารมืด',
      objective: 'รับคำพยากรณ์จากซิสเตอร์เซเลนในชั้น B4F (15,3) ส่องกระจกจันทราคราส (21,3) และปราบอัครทูตเวลิส',
      commanderBrief: 'เหลืออีกเพียงก้าวเดียวก่อนถึงรังของมังกรเงา! ชั้น B4F คือมหาวิหารเก่าที่อดีตอัศวินเทวะ เวลิส แปรพักตร์ไปรับโลหิตมังกร จงระวังมนตร์สะกดจิตและคำสาปดูดกลืนชีวิตของเหล่าขุนพลราตรี!',
      supplyGold: 750,
      supplyItem: 'party_salve',
      supplyLabel: 'งบสนับสนุนบทที่ 4 (750 G + ศิลาแสงเยียวยาหมู่)'
    },
    5: {
      chapter: 'บทอวสาน: บัลลังก์มังกรเงาบรรพกาล',
      objective: 'รับพรจากดวงวิญญาณกษัตริย์อัลเดนาร์ (10,16) ประสานจตุรผนึก (21,16) และโค่นมาลาคอร์ชิงตราประทับคืน!',
      commanderBrief: 'ในที่สุดพวกเจ้าก็มาถึงชั้น B5F ก้นบึ้งแห่งห้วงเหวมืด! ชะตากรรมของปราการอัลเดนการ์ดและแผ่นดินเบื้องบนอยู่ในมือพวกเจ้าแล้ว จงคว้าชัยชนะและนำตราศักดิ์สิทธิ์แห่งดาบและมนตรากลับมา!',
      supplyGold: 1200,
      supplyItem: 'royal_ether',
      supplyLabel: 'เสบียงศึกตัดสินสูงสุด (1,200 G + หยดดาราสวรรค์)'
    },
    6: {
      chapter: 'ปัจฉิมบทลับ: ห้วงเหวอนันตกาล (Post-Game B6F)',
      objective: 'ฝ่ามิติใต้บัลลังก์มังกรสู่ชั้น B6F ปลดสวิตช์ไตรดารา ไขแท่นสุญญตา (19,11) และสยบจอมราชันย์อาร์คอน!',
      commanderBrief: 'แม้มาลาคอร์จะสิ้นชีพและแผ่นดินกลับคืนสู่ความสงบ แต่รอยแยกใต้บัลลังก์ชั้น B5F ได้เผยเส้นทางสู่ [ชั้น B6F: ห้วงเหวอนันตกาล] ต้นกำเนิดแห่งความมืดบรรพกาล มีเพียงตำนานที่แท้จริงเท่านั้นที่จะพิชิตมันได้!',
      supplyGold: 1800,
      supplyItem: 'purifying_elixir',
      supplyLabel: 'เสบียงพิชิตห้วงเหวอนันตกาล (1,800 G + น้ำทิพย์ดาราชำระอเวจี)'
    }
  },

  npcs: {
    npc_vanguard: {
      id: 'npc_vanguard',
      floor: 1,
      name: 'เซอร์โรแลนด์ (Sir Roland)',
      role: 'อัศวินแนวหน้าผู้รอดชีวิต • กองอัศวินรุ่งอรุณ',
      art: 'assets/npcs/npc_vanguard.png',
      fallbackArt: 'assets/hero_fighter.png',
      greeting: '“ช้าก่อนสหาย! ข้านึกว่าจะมีแต่ฝูงโครงกระดูกเดินเพ่นพ่านเสียแล้ว... ข้าคือโรแลนด์ รองแม่ทัพกองอัศวินรุ่งอรุณ กองกำลังของเราถูกซุ่มโจมตีเมื่อสัปดาห์ก่อน แม่ทัพของเราถูกไอทมิฬกลืนกินจนกลายเป็น [อัศวินออบซิเดียน] เฝ้าโถงทิศใต้...”',
      loreText: '“สามร้อยปีก่อน กษัตริย์อัลเดนาร์สร้างเขาวงกตนี้เป็นกรงขังมังกรเงา [มาลาคอร์] โดยแบ่งอำนาจผนึกไว้กับผู้พิทักษ์แต่ละชั้น นอกจากนี้ยังมีกลไกสวิตช์หิน 2 จุดในชั้นนี้ที่ใช้ปลดล็อกคลังเสบียงลับทางทิศตะวันออกเฉียงใต้ด้วย!”',
      puzzleHint: 'เบาะแสกลไก B1F: “ไปที่ [แท่นคบเพลิงห้องทิศตะวันออก (พิกัด 17,10)] แล้วจุดไฟตามคำขวัญกองอัศวิน — รับแสงแรกจาก [ทิศตะวันออก] แล้วส่งต่อสู่ดาวนำทาง [ทิศเหนือ]! ส่วนกำแพงฝั่งตะวันตก (พิกัด 1,8) กด [F] สำรวจจะมีทางลัดเชื่อมกลับบันไดขึ้น!”',
      choices: [
        {
          id: 'roland_signet',
          label: 'พันแผลและแบ่งน้ำดื่มให้เซอร์โรแลนด์ (รับแหวนตราอัศวินรุ่งอรุณ)',
          rewardItem: 'vanguard_signet',
          healParty: 30,
          reply: '“น้ำใจของพวกเจ้าประเสริฐนัก! จงรับ [แหวนตราอัศวินรุ่งอรุณ] วงนี้ไว้ มันเป็นหนึ่งในชิ้นส่วนชุดเซ็ตอัศวินรุ่งอรุณที่จะคุ้มครองแนวหน้าของเจ้า!”'
        },
        {
          id: 'roland_supplies',
          label: 'ขอรับเสบียงสำรองสำหรับสำรวจสุสาน (ยาฟื้นพลังชั้นสูง + ม้วนคาถาแสง)',
          rewardItems: ['hi_potion', 'torch_scroll'],
          healParty: 30,
          reply: '“รับเสบียงชุดสุดท้ายของหน่วยสอดแนมไปเถิด และระวังแผ่นรูนกับดักบนพื้นทางเดินทิศใต้ด้วยล่ะ!”'
        }
      ]
    },
    npc_scholar: {
      id: 'npc_scholar',
      floor: 2,
      name: 'ไลเรีย (Archivist Lyria)',
      role: 'นักอักษรศาสตร์อาเคน • หอคอยปราชญ์หลวง',
      art: 'assets/npcs/npc_scholar.png',
      fallbackArt: 'assets/hero_mage.png',
      greeting: '“ชู่ว์... เบาเสียงลงหน่อยจ้ะ! ม่านลวงตาของฉันซ่อนพวกเราจากสายตาของ [จอมเวทมนตร์ดำ] ได้ชั่วคราว ฉันชื่อไลเรีย ลงมาค้นคว้าบันทึกโบราณก่อนที่มอร์วาธจะปลุกกองทัพวิญญาณปิดตายทางออก”',
      loreText: '“จอมเวทมอร์วาธเคยเป็นมหาปราชญ์ผู้ดูแลผนึกชั้นที่ 2 แต่เขาหลงใหลในศาสตร์อมตะของมาลาคอร์ จนยอมเปลี่ยนตนเองเป็นอาร์ชลิช! เขายังซ่อนสวิตช์กลไกไว้ในเขตมืดและห้องอักษรตะวันตกเพื่อล็อกห้องคลังต้องห้ามด้วยนะ”',
      puzzleHint: 'เบาะแสกลไก B2F: “ที่ [แท่นผลึกสามธาตุ (พิกัด 19,12)] มีวงแหวนรูน 3 ช่อง ให้หมุนธาตุสยบคำสาปตามลำดับนี้จ้ะ: ช่องที่ 1 [เหมันต์] ดับไฟคลั่ง → ช่องที่ 2 [อัสนี] ผ่าผืนน้ำ → ช่องที่ 3 [อัคคี] เผาเงาพฤกษา!”',
      choices: [
        {
          id: 'lyria_tome',
          label: 'ขอรับบันทึกคัมภีร์มนตราเสริมพลังเวท (รับ Grimoire Focus + ฟื้น MP เต็ม)',
          rewardItem: 'spell_tome',
          refillMp: true,
          reply: '“ฉันจารึกอักขระเสริมสมาธิลงใน [คัมภีร์มนตรา] เล่มนี้ให้แล้ว พร้อมถ่ายทอดละอองมานาฟื้นฟูแต้มเวทให้ทุกคน ขอให้โชคดีนะ!”'
        },
        {
          id: 'lyria_robe',
          label: 'ขอรับเสื้อคลุมไหมอาเคนป้องกันเวท (รับ Midnight Robe +2 + ฟื้น MP เต็ม)',
          rewardItem: 'mystic_robe',
          refillMp: true,
          reply: '“รับ [อาภรณ์ดาราเวท] ชุดสำรองของหอคอยปราชญ์ไปสวมเถิดจ้ะ ใส่คู่กับคทามหาปราชญ์จะได้โบนัสชุดเซ็ตด้วยนะ!”'
        }
      ]
    },
    npc_smith: {
      id: 'npc_smith',
      floor: 3,
      name: 'ปรมาจารย์บรอม (Master Brom)',
      role: 'ช่างตีเหล็กรูนคนสุดท้าย • ตระกูลดูร์กาน',
      art: 'assets/npcs/npc_smith.png',
      fallbackArt: 'assets/hero_fighter.png',
      greeting: '“ฮ่า! เสียงฝีเท้าคนเป็นๆ ไม่ใช่เสียงเหล็กกระทบพื้นของพวกโกเลม! ข้าคือบรอม ผู้ดูแลเตาหลอมรูนโบราณ ข้าเฝ้ารอผู้กล้าที่จะลงมาช่วยปลดปล่อยดวงวิญญาณของกษัตริย์ดูร์กานผู้เป็นนายเหนือหัวของข้า!”',
      loreText: '“กษัตริย์ดูร์กานหลอมรวมกายเนื้อเข้ากับเกราะเหล็กไหลนิรันดร์เพื่อยืนขวางปากทางขึ้น แต่พิษเงาของมาลาคอร์ทำให้พระองค์คลุ้มคลั่ง... หากสับคันโยกแรงดันครบ 2 จุดในเหมืองนี้ ประตูคลังสมบัติตระกูลทางตะวันตกเฉียงใต้ก็จะเปิดออกด้วย!”',
      puzzleHint: 'เบาะแสกลไก B3F: “ประตูเหล็กห้องหลอมหลวงจะเปิดเมื่อแรงดันไอน้ำที่ [แผงวาล์วทิศตะวันออก (พิกัด 21,11)] อยู่ที่ [10 บาร์ (10 Bar)] พอดีเป๊ะ! เจ้าจะเปิดวาล์ว (+3 กับ +7) หรือ (+2, +3, +5) ก็ได้!”',
      choices: [
        {
          id: 'brom_axe',
          label: 'ให้บรอมตี [ขวานศึกเหล็กไหลรูน] (อาวุธสองมือ ATK +28, ผ่าโกเลมแรง)',
          rewardItem: 'runeforge_axe',
          healParty: 50,
          reply: '“คมขวานสองมือเล่มนี้ชุบด้วยเพลิงรูนบริสุทธิ์! ฟาดทะลวงเกราะเหล็กของพวกโกเลมและปลดปล่อยกษัตริย์ดูร์กานให้สมเกียรติเถิด!”'
        },
        {
          id: 'brom_bow',
          label: 'ให้บรอมตี [ธนูเงินจันทรา] (ธนูสองมือ ATK +25, CRIT +15 แถวหลัง)',
          rewardItem: 'silver_longbow',
          healParty: 50,
          reply: '“สายธนูถักจากเส้นเงินมิธริล ยิงจากแถวหลังทะลุจุดอ่อนผีดิบและสัตว์อสูรได้แม่นราวจับวาง!”'
        },
        {
          id: 'brom_armor',
          label: 'ให้บรอมตี [เกราะโซ่มิธริล] (AC +6, AGI +2 ใส่ได้เกือบทุกอาชีพ)',
          rewardItem: 'mithril_mail',
          healParty: 50,
          reply: '“เกราะมิธริลตัวนี้เบาเหมือนเสื้อผ้าแต่เหนียวแน่นจนเขี้ยวมิโนทอร์ยังเจาะไม่เข้า!”'
        }
      ]
    },
    npc_oracle: {
      id: 'npc_oracle',
      floor: 4,
      name: 'ซิสเตอร์เซเลน (Sister Selene)',
      role: 'นักบวชหญิงเนตรจันทรา • ผู้พิทักษ์คำพยากรณ์',
      art: 'assets/npcs/npc_oracle.png',
      fallbackArt: 'assets/hero_priest.png',
      greeting: '“แม้ดวงตาของข้าจะมืดบอด แต่แสงแห่งดวงวิญญาณของพวกเจ้ากลับส่องสว่างยิ่งนัก... ยินดีต้อนรับสู่มหาวิหารที่ครั้งหนึ่งเคยศักดิ์สิทธิ์ ก่อนที่จันทราสีเลือดจะย้อมทุกสิ่งให้กลายเป็นรัตติกาล”',
      loreText: '“อัครทูตเวลิสเคยเป็นอัศวินเทวะผู้ศรัทธาแรงกล้า แต่เขาดื่มโลหิตของมาลาคอร์เพื่อหวังควบคุมพลังมืด จนกลายเป็นทาสผู้ภักดีของมัน...”',
      puzzleHint: 'เบาะแสกลไก B4F: “ณ [แท่นกระจกจันทราคราส (พิกัด 20,11)] อย่าหลงเชื่อแสงสีเลือดจากทิศใต้หรือตะวันตก จงปรับมุมกระจกเงินเพื่อ [รับแสงดาราเหนือสะท้อนสู่แท่นตะวันออก] แล้วผนึกทับทิมจะคลายออก”',
      choices: [
        {
          id: 'selene_mace',
          label: 'รับพรศาสตรา [คฑาค้อนเทวทูต] (ATK +26, PIE +4 ปราบผีดิบ +50%)',
          rewardItem: 'seraph_mace',
          fullRestore: true,
          reply: '“ขอแสงแห่งทวยเทพสถิตในคฑาค้อนเล่มนี้ และชำระล้างความเหนื่อยล้าของพวกเจ้าทุกคนให้บริสุทธิ์พร้อมรับศึกหนัก!”'
        },
        {
          id: 'selene_vestment',
          label: 'รับพรอาภรณ์ [อาภรณ์จันทราสีชาด] (AC +7, INT +3, PIE +3)',
          rewardItem: 'crimson_vestment',
          fullRestore: true,
          reply: '“อาภรณ์ศักดิ์สิทธิ์ผืนนี้เป็นส่วนหนึ่งของชุดเซ็ตจันทราสีชาด มันจะคุ้มครองผู้ร่ายเวทของเจ้าจากคมเขี้ยวแวมไพร์!”'
        },
        {
          id: 'selene_codex',
          label: 'รับพรคัมภีร์ [คัมภีร์ดารานิรันดร์] (Shield: AC +3, INT +4, PIE +4)',
          rewardItem: 'astral_grimoire',
          fullRestore: true,
          reply: '“จงถือครองคัมภีร์แห่งดวงดาวเล่มนี้ไว้ มันจะขยายอานุภาพทั้งมหาเวททำลายล้างและมนตราเยียวยาให้ถึงขีดสุด!”'
        }
      ]
    },
    npc_spirit: {
      id: 'npc_spirit',
      floor: 5,
      name: 'กษัตริย์อัลเดนาร์ (Spirit of King Aldenar)',
      role: 'ดวงวิญญาณปฐมกษัตริย์ผู้สร้างปราการอัลเดนการ์ด',
      art: 'assets/npcs/npc_spirit.png',
      fallbackArt: 'assets/hero_lord.png',
      greeting: '“ผู้กล้าแห่งยุคสมัยใหม่เอ๋ย... ข้าคืออัลเดนาร์ ดวงวิญญาณของข้าเฝ้ารอคอยวันที่ผู้สืบทอดเจตจำนงจะฝ่าฟันทั้งสี่ชั้นลงมาถึงหน้าบัลลังก์อเวจีแห่งนี้ ขอบคุณพวกเจ้าที่ปลดปล่อยสหายผู้พิทักษ์ทั้งสี่ของข้าให้ไปสู่สุคติ”',
      loreText: '“มาลาคอร์มิอาจถูกทำลายด้วยกำลังเพียงลำพังเมื่อสามร้อยปีก่อน... แต่บัดนี้ พวกเจ้าทั้งหกรวมพลังศาสตราและมนตราจนเหนือกว่ายุคของข้าแล้ว จงโค่นมันและนำ [ตราศักดิ์สิทธิ์แห่งดาบและมนตรา] กลับคืนสู่แสงตะวัน!”',
      puzzleHint: 'เบาะแสกลไกสุดท้าย B5F: “จงไปที่ [แท่นประสานจตุรผนึก (พิกัด 22,13)] แล้วกดประทับตราตามลำดับเส้นทางที่พวกเจ้าฝ่าฟันลงมา: 1. ดาบอัศวิน (B1F) → 2. คัมภีร์ปราชญ์ (B2F) → 3. ค้อนคนแคระ (B3F) → 4. จันทราสีชาด (B4F)!”',
      choices: [
        {
          id: 'aldenar_excalibur',
          label: 'รับมอบ [ดาบศักดิ์สิทธิ์อัลเดนาร์] + [ตราราชันย์] และฟื้นพลังเต็ม 100%!',
          rewardItems: ['excalibur_seal', 'seal_of_aldenar'],
          fullRestore: true,
          reply: '“จงชูดาบคู่บัลลังก์ของข้าขึ้นอีกครั้ง! ขอรัศมีแห่งอัลเดนการ์ดคุ้มครองพวกเจ้าในการศึกตัดสินชะตาโลก!”'
        },
        {
          id: 'aldenar_muramasa',
          label: 'รับมอบ [ดาบเทพมุรามาสะ] + [ตราราชันย์] และฟื้นพลังเต็ม 100%!',
          rewardItems: ['muramasa', 'seal_of_aldenar'],
          fullRestore: true,
          reply: '“คมดาบไร้เทียมทานจากแดนตะวันออกเล่มนี้คู่ควรกับยอดนักรบของเจ้า! จงฟาดฟันเกล็ดทมิฬของมาลาคอร์ให้สิ้นซาก!”'
        }
      ]
    }
  },

  // --- Monsters (Balanced Gold & EXP Curve + Race Tags + Rare Drops + B6F Secret Boss) ---
  monsters: {
    slime: {
      id: 'slime', name: 'สไลม์กรดมรกต (Venomous Slime)', art: 'assets/monsters/slime.png', fallbackArt: 'assets/slime.png',
      raceTag: 'beast', hp: 20, ac: 8, atk: 7, exp: 22, gold: 12, undead: false, row: 'front',
      special: { chance: 0.22, type: 'poison', msg: 'พ่นเมือกพิษมรกตกัดกร่อน!' }, lootTier: 1
    },
    carrion_rat: {
      id: 'carrion_rat', name: 'หนูยักษ์สุสานเขี้ยวพิษ (Plague Carrion Rat)', art: 'assets/monsters/carrion_rat.png', fallbackArt: 'assets/slime.png',
      raceTag: 'beast', hp: 18, ac: 7, atk: 8, exp: 20, gold: 11, undead: false, row: 'front',
      special: { chance: 0.25, type: 'poison', msg: 'ฝังเขี้ยวเชื้อโรคระบาดใส่เป้าหมาย!' }, lootTier: 1
    },
    cave_bat: {
      id: 'cave_bat', name: 'ค้างคาวโลหิตเขี้ยวอสูร (Vampiric Dire Bat)', art: 'assets/monsters/cave_bat.png', fallbackArt: 'assets/wraith.png',
      raceTag: 'beast', hp: 21, ac: 5, atk: 8, exp: 25, gold: 14, undead: false, row: 'front',
      special: { chance: 0.25, type: 'life_drain', power: 8, msg: 'โฉบกัดสูบเลือดฟื้นพลังให้ตนเอง!' }, lootTier: 1
    },
    kobold_scout: {
      id: 'kobold_scout', name: 'โคโบลด์หน่วยสอดแนม (Kobold Tunnel Scout)', art: 'assets/monsters/kobold_scout.png', fallbackArt: 'assets/goblin.png',
      raceTag: 'humanoid', hp: 25, ac: 6, atk: 9, exp: 30, gold: 17, undead: false, row: 'back',
      special: { chance: 0.26, type: 'back_shot', msg: 'เหวี่ยงสลิงหินเล็งใส่แนวหลัง!' }, lootTier: 1
    },
    goblin: {
      id: 'goblin', name: 'ก็อบลินนักล่า (Hobgoblin Raider)', art: 'assets/monsters/goblin.png', fallbackArt: 'assets/goblin.png',
      raceTag: 'humanoid', hp: 28, ac: 6, atk: 10, exp: 34, gold: 19, undead: false, row: 'front',
      special: { chance: 0.22, type: 'back_shot', msg: 'ขว้างมีดสั้นเล็งใส่แถวหลัง!' }, lootTier: 1
    },
    rotting_zombie: {
      id: 'rotting_zombie', name: 'ซอมบี้ทหารเน่าเปื่อย (Risen Corpse Soldier)', art: 'assets/monsters/rotting_zombie.png', fallbackArt: 'assets/wraith.png',
      raceTag: 'undead', hp: 36, ac: 8, atk: 11, exp: 40, gold: 21, undead: true, row: 'front',
      special: { chance: 0.24, type: 'poison', msg: 'ขย้ำด้วยกรงเล็บซากศพอาบพิษ!' }, lootTier: 1
    },
    skeleton_guard: {
      id: 'skeleton_guard', name: 'โครงกระดูกเกราะดำ (Dread Skeleton)', art: 'assets/monsters/skeleton_guard.png', fallbackArt: 'assets/wraith.png',
      raceTag: 'undead', hp: 35, ac: 5, atk: 12, exp: 46, gold: 25, undead: true, row: 'front',
      special: { chance: 0.20, type: 'para', msg: 'ปลดปล่อยไอเย็นมรณะสะกดร่าง!' }, lootTier: 1,
      partBreak: { name: 'โล่กระดูกดำ', hp: 18, dropItem: 'part_obsidian_plate', dropChance: 0.65, acPenalty: 2, weakenSpecial: 0.5, breakMsg: 'โล่กระดูกดำแตกกระจาย!' }
    },
    skeleton_archer: {
      id: 'skeleton_archer', name: 'พลธนูโครงกระดูกต้องสาป (Bone Longbowman)', art: 'assets/monsters/skeleton_archer.png', fallbackArt: 'assets/wraith.png',
      raceTag: 'undead', hp: 29, ac: 6, atk: 11, exp: 44, gold: 24, undead: true, row: 'back',
      special: { chance: 0.34, type: 'back_shot', msg: 'ยิงศรวิญญาณสีเขียวพุ่งปักแถวหลัง!' }, lootTier: 1
    },
    boss_knight: {
      id: 'boss_knight', name: 'บอส B1F: อัศวินออบซิเดียน (Obsidian Vanguard)', art: 'assets/monsters/boss_knight.png', fallbackArt: 'assets/minotaur.png',
      raceTag: 'undead', boss: true, hp: 215, ac: 2, atk: 20, exp: 480, gold: 340, undead: true, row: 'front',
      special: { chance: 0.38, type: 'cleave_front', power: 18, msg: 'ปลดปล่อยคลื่นดาบน้ำแข็งทมิฬกวาดแนวหน้า!' }, lootTier: 2,
      partBreak: { name: 'เกราะไหล่ออบซิเดียน', hp: 90, dropItem: 'part_obsidian_plate', dropChance: 1.0, acPenalty: 3, weakenSpecial: 0.55, breakMsg: 'เกราะไหล่ออบซิเดียนแตกร้าว! พลังป้องกันและคลื่นดาบน้ำแข็งอ่อนแรงลง!' }
    },

    giant_spider: {
      id: 'giant_spider', name: 'แมงมุมแม่ม่ายทมิฬ (Crypt Widow Spider)', art: 'assets/monsters/giant_spider.png', fallbackArt: 'assets/slime.png',
      raceTag: 'beast', hp: 44, ac: 5, atk: 13, exp: 66, gold: 34, undead: false, row: 'front',
      special: { chance: 0.25, type: 'para', msg: 'พ่นใยพิษอัมพาตพันธนาการร่าง!' }, lootTier: 2
    },
    orc_brute: {
      id: 'orc_brute', name: 'ออร์คเกราะเหล็กคลั่ง (Ironhide Orc Brute)', art: 'assets/monsters/orc_brute.png', fallbackArt: 'assets/minotaur.png',
      raceTag: 'humanoid', hp: 54, ac: 4, atk: 15, exp: 78, gold: 42, undead: false, row: 'front',
      special: { chance: 0.25, type: 'cleave_front', power: 14, msg: 'ฟาดขวานศึกกวาดแนวหน้า!' }, lootTier: 2,
      partBreak: { name: 'เกราะไหล่เหล็กดิบ', hp: 26, dropItem: 'part_troll_marrow', dropChance: 0.60, acPenalty: 2, weakenSpecial: 0.5, breakMsg: 'เกราะไหล่เหล็กของออร์คพังทลาย!' }
    },
    ghoul_stalker: {
      id: 'ghoul_stalker', name: 'กูลเล็บอัมพาต (Crypt Ghoul Stalker)', art: 'assets/monsters/ghoul_stalker.png', fallbackArt: 'assets/wraith.png',
      raceTag: 'undead', hp: 52, ac: 4, atk: 15, exp: 84, gold: 44, undead: true, row: 'front',
      special: { chance: 0.28, type: 'para', msg: 'ตะปบด้วยกรงเล็บอาถรรพ์ทำให้ชาไปทั้งร่าง!' }, lootTier: 2
    },
    harpy_witch: {
      id: 'harpy_witch', name: 'ฮาร์ปี้ปีกพายุ (Stormwing Harpy)', art: 'assets/monsters/harpy_witch.png', fallbackArt: 'assets/wraith.png',
      raceTag: 'beast', hp: 46, ac: 3, atk: 14, exp: 90, gold: 48, undead: false, row: 'back',
      special: { chance: 0.32, type: 'sleep_gas', power: 13, msg: 'ขับขานบทเพลงปีศาจสะกดให้หลับใหล!' }, lootTier: 2
    },
    cult_acolyte: {
      id: 'cult_acolyte', name: 'จอมเวทมนตร์ดำ (Dark Arcanist)', art: 'assets/monsters/cult_acolyte.png', fallbackArt: 'assets/lich.png',
      raceTag: 'humanoid', hp: 46, ac: 5, atk: 14, exp: 98, gold: 56, undead: false, row: 'back',
      special: { chance: 0.36, type: 'silence_hex', power: 14, msg: 'ร่ายคำสาปผนึกวาจาและเปลวไฟมืด!' }, lootTier: 2
    },
    wraith: {
      id: 'wraith', name: 'วิญญาณแบนชี (Wailing Wraith)', art: 'assets/monsters/wraith.png', fallbackArt: 'assets/wraith.png',
      raceTag: 'undead', hp: 52, ac: 3, atk: 16, exp: 105, gold: 54, undead: true, row: 'back',
      special: { chance: 0.34, type: 'aoe_cold', power: 14, msg: 'กรีดร้องคลื่นวิญญาณยะเยือกใส่ทั้งปาร์ตี้!' }, lootTier: 2
    },
    gelatinous_cube: {
      id: 'gelatinous_cube', name: 'อสูรลูกบาศก์กรดใส (Gelatinous Cube)', art: 'assets/monsters/gelatinous_cube.png', fallbackArt: 'assets/slime.png',
      raceTag: 'construct', hp: 82, ac: 6, atk: 16, exp: 125, gold: 76, undead: false, row: 'front',
      special: { chance: 0.32, type: 'acid_burn', power: 16, msg: 'สาดคลื่นกรดละลายเกราะใส่แนวหน้า!' }, lootTier: 2,
      partBreak: { name: 'แกนผลึกกรดใส', hp: 38, dropItem: 'part_lich_phylactery', dropChance: 0.72, acPenalty: 3, weakenSpecial: 0.5, breakMsg: 'แกนผลึกกรดใสภายในลูกบาศก์แตกสลาย!' }
    },
    boss_lich: {
      id: 'boss_lich', name: 'บอส B2F: จอมเวทมอร์วาธ (Arch-Lich Morvath)', art: 'assets/monsters/boss_lich.png', fallbackArt: 'assets/lich.png',
      raceTag: 'undead', boss: true, hp: 335, ac: 1, atk: 24, exp: 1050, gold: 720, undead: true, row: 'front',
      special: { chance: 0.45, type: 'aoe_cold', power: 22, msg: 'ร่ายมหาเวทเพลิงวิญญาณมรกตผลาญทั้งปาร์ตี้!' }, lootTier: 3,
      rareDrop: { itemId: 'grand_sage_crown', chance: 0.18 },
      partBreak: { name: 'ภาชนะวิญญาณมรกต', hp: 140, dropItem: 'part_lich_phylactery', dropChance: 1.0, acPenalty: 3, weakenSpecial: 0.55, breakMsg: 'ภาชนะวิญญาณมรกตปริร้าว! มหาเวทวิญญาณของมอร์วาธเสื่อมกำลังลง!' }
    },

    lizardman_champion: {
      id: 'lizardman_champion', name: 'นักรบกิ้งก่าเกล็ดมรกต (Scaleblade Lizardman)', art: 'assets/monsters/lizardman_champion.png', fallbackArt: 'assets/goblin.png',
      raceTag: 'beast', hp: 76, ac: 3, atk: 19, exp: 155, gold: 80, undead: false, row: 'front',
      special: { chance: 0.28, type: 'cleave_front', power: 18, msg: 'ควงทวนเกล็ดมังกรฟาดกวาดแนวหน้า!' }, lootTier: 3
    },
    gargoyle_sentry: {
      id: 'gargoyle_sentry', name: 'การ์กอยล์ศิลาอาคม (Runestone Gargoyle)', art: 'assets/monsters/gargoyle_sentry.png', fallbackArt: 'assets/minotaur.png',
      raceTag: 'construct', hp: 74, ac: 1, atk: 19, exp: 165, gold: 86, undead: false, row: 'front',
      special: { chance: 0.26, type: 'cleave_front', power: 18, msg: 'โฉบฟาดกรงเล็บศิลาใส่แถวหน้า!' }, lootTier: 3
    },
    dark_elf_assassin: {
      id: 'dark_elf_assassin', name: 'นักฆ่าดาร์กเอลฟ์ (Shadowblade Drow)', art: 'assets/monsters/dark_elf_assassin.png', fallbackArt: 'assets/lich.png',
      raceTag: 'humanoid', hp: 60, ac: 2, atk: 20, exp: 175, gold: 96, undead: false, row: 'back',
      special: { chance: 0.36, type: 'back_shot', msg: 'ซัดมีดสั้นอาบพิษเงามืดใส่แนวหลัง!' }, lootTier: 3
    },
    mimic: {
      id: 'mimic', name: 'หีบอสูรเขี้ยวทอง (Cursed Mimic)', art: 'assets/monsters/mimic.png', fallbackArt: 'assets/mimic.png',
      raceTag: 'construct', hp: 92, ac: 2, atk: 22, exp: 215, gold: 160, undead: false, row: 'front',
      special: { chance: 0.28, type: 'para', msg: 'ตวัดลิ้นอาบคำสาปตรึงร่าง!' }, lootTier: 3,
      rareDrop: { itemId: 'valdor_master_greatsword', chance: 0.08 }
    },
    ogre_executioner: {
      id: 'ogre_executioner', name: 'ยักษ์โอเกอร์เพชฌฆาต (Ironmaul Ogre)', art: 'assets/monsters/ogre_executioner.png', fallbackArt: 'assets/minotaur.png',
      raceTag: 'humanoid', hp: 112, ac: 3, atk: 23, exp: 220, gold: 112, undead: false, row: 'front',
      special: { chance: 0.30, type: 'cleave_front', power: 21, msg: 'ทุบค้อนเหล็กยักษ์สะเทือนพื้นกวาดแนวหน้า!' }, lootTier: 3,
      partBreak: { name: 'ปลอกแขนค้อนเพชฌฆาต', hp: 52, dropItem: 'part_troll_marrow', dropChance: 0.68, acPenalty: 3, weakenSpecial: 0.5, breakMsg: 'ปลอกแขนเหล็กของโอเกอร์แตกร้าว!' }
    },
    minotaur: {
      id: 'minotaur', name: 'มิโนทอร์ผู้พิทักษ์ (Labyrinth Minotaur)', art: 'assets/monsters/minotaur.png', fallbackArt: 'assets/minotaur.png',
      raceTag: 'beast', hp: 118, ac: 2, atk: 24, exp: 245, gold: 126, undead: false, row: 'front',
      special: { chance: 0.32, type: 'cleave_front', power: 22, msg: 'เหวี่ยงขวานยักษ์กวาดแนวหน้าทั้งแถว!' }, lootTier: 3,
      rareDrop: { itemId: 'valdor_master_greatsword', chance: 0.06 },
      partBreak: { name: 'เขาวัวศึกวงกต', hp: 56, dropItem: 'part_troll_marrow', dropChance: 0.72, acPenalty: 3, weakenSpecial: 0.5, breakMsg: 'เขาข้างซ้ายของมิโนทอร์หักสะบั้น!' }
    },
    iron_golem: {
      id: 'iron_golem', name: 'โกเลมเหล็กไหลโบราณ (Runeforged Iron Golem)', art: 'assets/monsters/iron_golem.png', fallbackArt: 'assets/minotaur.png',
      raceTag: 'construct', hp: 142, ac: -1, atk: 26, exp: 285, gold: 155, undead: false, row: 'front',
      special: { chance: 0.28, type: 'cleave_front', power: 24, msg: 'กวาดกำปั้นเหล็กไหลบดขยี้แนวหน้า!' }, lootTier: 3,
      partBreak: { name: 'เกราะอกเหล็กไหล', hp: 68, dropItem: 'part_runeforge_slag', dropChance: 0.78, acPenalty: 4, weakenSpecial: 0.5, breakMsg: 'เกราะอกเหล็กไหลของโกเลมแตกเปิดออก!' }
    },
    boss_forge: {
      id: 'boss_forge', name: 'บอส B3F: ขุนค้อนเหล็กไหล ดูร์กาน (Runelord Durgan)', art: 'assets/monsters/boss_forge.png', fallbackArt: 'assets/minotaur.png',
      raceTag: 'construct', boss: true, hp: 465, ac: 0, atk: 29, exp: 2100, gold: 1350, undead: false, row: 'front',
      special: { chance: 0.44, type: 'fire_breath', power: 26, msg: 'ฟาดค้อนแมกม่าศักดิ์สิทธิ์ระเบิดคลื่นเพลิงเหล็กไหลใส่ทั้งปาร์ตี้!' }, lootTier: 4,
      rareDrop: { itemId: 'sanctum_archplate', chance: 0.20 },
      partBreak: { name: 'แกนเตาหลอมแมกม่า', hp: 195, dropItem: 'part_runeforge_slag', dropChance: 1.0, acPenalty: 4, weakenSpecial: 0.55, breakMsg: 'แกนเตาหลอมที่อกของดูร์กานแตกกระจาย! คลื่นเพลิงเหล็กไหลอ่อนแรงลงอย่างมาก!' }
    },

    evil_eye: {
      id: 'evil_eye', name: 'เนตรปีศาจลอยฟ้า (Abyssal Dread Eye)', art: 'assets/monsters/evil_eye.png', fallbackArt: 'assets/lich.png',
      raceTag: 'demon', hp: 98, ac: 1, atk: 23, exp: 300, gold: 155, undead: false, row: 'back',
      special: { chance: 0.38, type: 'psychic_blast', power: 21, msg: 'ยิงลำแสงเนตรอาถรรพ์สลายจิตใจทั้งปาร์ตี้!' }, lootTier: 4
    },
    troll_berserker: {
      id: 'troll_berserker', name: 'โทรลล์โลหิตคลั่ง (Cavern War Troll)', art: 'assets/monsters/troll_berserker.png', fallbackArt: 'assets/minotaur.png',
      raceTag: 'beast', hp: 146, ac: 2, atk: 26, exp: 330, gold: 168, undead: false, row: 'front',
      special: { chance: 0.32, type: 'life_drain', power: 22, msg: 'คำรามฟื้นฟูเนื้อเยื่อพร้อมขย้ำศัตรู!' }, lootTier: 4,
      partBreak: { name: 'แก่นกระดูกฟื้นเลือด', hp: 68, dropItem: 'part_troll_marrow', dropChance: 0.78, acPenalty: 3, weakenSpecial: 0.5, breakMsg: 'แก่นฟื้นฟูของโทรลล์คลั่งถูกทำลาย!' }
    },
    succubus_queen: {
      id: 'succubus_queen', name: 'ปีศาจราตรีซัคคิวบัส (Nightwing Demoness)', art: 'assets/monsters/succubus_queen.png', fallbackArt: 'assets/wraith.png',
      raceTag: 'demon', hp: 110, ac: 1, atk: 25, exp: 350, gold: 185, undead: false, row: 'back',
      special: { chance: 0.38, type: 'silence_hex', power: 22, msg: 'โปรยมนตร์เสน่ห์รัตติกาลผนึกเวทและสะกดใจ!' }, lootTier: 4
    },
    vampire_lord: {
      id: 'vampire_lord', name: 'แวมไพร์ขุนนางสีชาด (Crimson Nosferatu)', art: 'assets/monsters/vampire_lord.png', fallbackArt: 'assets/lich.png',
      raceTag: 'undead', hp: 132, ac: 0, atk: 28, exp: 385, gold: 210, undead: true, row: 'front',
      special: { chance: 0.38, type: 'life_drain', power: 26, msg: 'สูบโลหิตด้วยเวทสีชาดฟื้นฟูพลังชีวิตตนเอง!' }, lootTier: 4,
      rareDrop: { itemId: 'grand_sage_crown', chance: 0.07 },
      partBreak: { name: 'เข็มกลัดโลหิตสีชาด', hp: 62, dropItem: 'part_lich_phylactery', dropChance: 0.75, acPenalty: 3, weakenSpecial: 0.5, breakMsg: 'เข็มกลัดเวทโลหิตของแวมไพร์แตกสลาย!' }
    },
    mind_flayer: {
      id: 'mind_flayer', name: 'อสูรกลืนจิตใต้พิภพ (Abyssal Mind Weaver)', art: 'assets/monsters/mind_flayer.png', fallbackArt: 'assets/lich.png',
      raceTag: 'demon', hp: 108, ac: 0, atk: 26, exp: 400, gold: 205, undead: false, row: 'back',
      special: { chance: 0.40, type: 'psychic_blast', power: 24, msg: 'ปลดปล่อยคลื่นพลังจิตบดขยี้ประสาททั้งปาร์ตี้!' }, lootTier: 4
    },
    chimera_beast: {
      id: 'chimera_beast', name: 'คิเมร่าสามเศียรพ่นไฟ (Hellfire Chimera)', art: 'assets/monsters/chimera_beast.png', fallbackArt: 'assets/shadow_dragon.png',
      raceTag: 'beast', hp: 156, ac: 0, atk: 29, exp: 430, gold: 225, undead: false, row: 'front',
      special: { chance: 0.38, type: 'fire_breath', power: 25, msg: 'พ่นเปลวเพลิงอเวจีจากเศียรแพะและสิงโตใส่ทั้งปาร์ตี้!' }, lootTier: 4,
      rareDrop: { itemId: 'astral_wind_bow', chance: 0.07 },
      partBreak: { name: 'แผงคอเขี้ยวเพลิง', hp: 74, dropItem: 'part_crimson_fang', dropChance: 0.80, acPenalty: 3, weakenSpecial: 0.5, breakMsg: 'เขี้ยวเพลิงของคิเมร่าถูกตีหัก!' }
    },
    boss_eclipse: {
      id: 'boss_eclipse', name: 'บอส B4F: อัครทูตจันทราโลหิต เวลิส (Archon Vaelis)', art: 'assets/monsters/boss_eclipse.png', fallbackArt: 'assets/monsters/vampire_lord.png',
      raceTag: 'undead', boss: true, hp: 640, ac: -1, atk: 34, exp: 3500, gold: 2250, undead: true, row: 'front',
      special: { chance: 0.46, type: 'life_drain', power: 34, msg: 'ตวัดทวนจันทราคราสสูบพลังชีวิตปาร์ตี้มาฟื้นฟูตนเอง!' }, lootTier: 5,
      rareDrop: { itemId: 'astral_wind_bow', chance: 0.22 },
      partBreak: { name: 'ผลึกทวนจันทราโลหิต', hp: 260, dropItem: 'part_crimson_fang', dropChance: 1.0, acPenalty: 4, weakenSpecial: 0.55, breakMsg: 'ผลึกทวนโลหิตแหลกสลาย! อำนาจสูบชีวิตของอัครทูตเวลิสถูกสะบั้น!' }
    },

    wyvern_drake: {
      id: 'wyvern_drake', name: 'ไวเวิร์นเกล็ดออบซิเดียน (Abyssal Wyvern)', art: 'assets/monsters/wyvern_drake.png', fallbackArt: 'assets/shadow_dragon.png',
      raceTag: 'dragon', hp: 178, ac: 0, atk: 32, exp: 540, gold: 265, undead: false, row: 'front',
      special: { chance: 0.36, type: 'poison', msg: 'ฟาดหางเหล็กในพิษมังกรใส่เป้าหมาย!' }, lootTier: 5,
      rareDrop: { itemId: 'sanctum_archplate', chance: 0.08 },
      partBreak: { name: 'หางหนามออบซิเดียน', hp: 82, dropItem: 'part_malakor_horn', dropChance: 0.78, acPenalty: 3, weakenSpecial: 0.5, breakMsg: 'เกราะหางพิษของไวเวิร์นแตกละเอียด!' }
    },
    balrog_fiend: {
      id: 'balrog_fiend', name: 'จอมอสูรเพลิงอเวจี (Pit Fiend Balor)', art: 'assets/monsters/balrog_fiend.png', fallbackArt: 'assets/shadow_dragon.png',
      raceTag: 'demon', hp: 215, ac: -1, atk: 35, exp: 650, gold: 330, undead: false, row: 'front',
      special: { chance: 0.42, type: 'fire_breath', power: 30, msg: 'ตวัดแส้เพลิงนรกและคลื่นไฟผลาญทั้งปาร์ตี้!' }, lootTier: 5,
      rareDrop: { itemId: 'valdor_master_greatsword', chance: 0.09 },
      partBreak: { name: 'เขาเพลิงอเวจี', hp: 98, dropItem: 'part_malakor_horn', dropChance: 0.85, acPenalty: 4, weakenSpecial: 0.5, breakMsg: 'เขาเพลิงอเวจีของจอมอสูรหักสะบั้น!' }
    },
    boss_dragon: {
      id: 'boss_dragon', name: 'มหาบอส B5F: มังกรเงาบรรพกาล มาลาคอร์ (Malakor, Shadow Sovereign)', art: 'assets/monsters/boss_dragon.png', fallbackArt: 'assets/shadow_dragon.png',
      raceTag: 'dragon', boss: true, hp: 880, ac: -2, atk: 41, exp: 6800, gold: 4200, undead: false, row: 'front',
      special: { chance: 0.50, type: 'dragon_breath', power: 36, msg: 'พ่นลมหายใจเพลิงอาเคนทมิฬกวาดล้างทั้งโถงบัลลังก์!' }, lootTier: 5,
      partBreak: { name: 'เขามังกรเงาบรรพกาล', hp: 360, dropItem: 'part_malakor_horn', dropChance: 1.0, acPenalty: 4, weakenSpecial: 0.55, breakMsg: 'เขาจักรพรรดิมังกรทมิฬหักสะบั้น! ลมหายใจเพลิงอาเคนของมาลาคอร์อ่อนกำลังลง!' }
    },

    // --- Post-Game B6F Secret Ultimate Boss ---
    boss_abyss_archon: {
      id: 'boss_abyss_archon', name: 'มหาบอสลับ B6F: จอมราชันย์เนตรอนันตกาล อาร์คอน (Archon of the Eternal Abyss)', art: 'assets/monsters/boss_abyss_archon.png', fallbackArt: 'assets/monsters/boss_dragon.png',
      raceTag: 'demon', boss: true, hp: 1380, ac: -4, atk: 48, exp: 14000, gold: 9500, undead: false, row: 'front',
      special: { chance: 0.54, type: 'dragon_breath', power: 44, msg: 'เบิกเนตรสุญญตาปลดปล่อยคลื่นเพลิงดารามืดถล่มทั้งมิติ!' }, lootTier: 5,
      partBreak: { name: 'มงกุฎเนตรอนันตกาล', hp: 520, dropItem: 'part_malakor_horn', dropChance: 1.0, acPenalty: 5, weakenSpecial: 0.55, breakMsg: 'มงกุฎเนตรอนันตกาลแตกร้าว! อำนาจคลื่นสุญญตาของอาร์คอนลดทอนลง!' }
    }
  },

  lootPools: {
    1: ['potion_hp', 'antidote', 'long_sword', 'mace_blessed', 'dagger_keen', 'leather_armor', 'buckler', 'hunter_bow', 'iron_spear'],
    2: ['hi_potion', 'ether_dew', 'chain_mail', 'plate_mail', 'heater_shield', 'spell_tome', 'mystic_robe', 'luck_charm', 'katana_steel', 'cursed_blade'],
    3: ['mega_potion', 'flame_blade', 'holy_mace', 'shadow_kunai', 'mithril_mail', 'dwarven_aegis', 'runeforge_axe', 'silver_longbow', 'amulet_ward'],
    4: ['party_salve', 'royal_ether', 'archmage_staff', 'runeforge_plate', 'crimson_vestment', 'aegis_shield', 'astral_grimoire', 'nightfall_wakizashi', 'cursed_ring'],
    5: ['muramasa', 'excalibur_seal', 'lords_garb', 'abyssal_scepter', 'eclipse_halberd', 'seraph_mace', 'aegis_shield', 'astral_grimoire', 'valdor_master_greatsword', 'astral_wind_bow']
  },

  floors: {
    1: {
      id: 1,
      name: 'B1F: สุสานอัศวินรุ่งอรุณ (Crypt of the Dawn Vanguards)',
      recLevel: 'Lv.1 – 3',
      encounterRate: 0.058,
      encounters: [
        [['slime', 2, 3], ['carrion_rat', 1, 2]],
        [['goblin', 2, 3], ['kobold_scout', 1, 2]],
        [['cave_bat', 2, 3], ['carrion_rat', 1, 2]],
        [['rotting_zombie', 2, 3], ['slime', 1, 2]],
        [['skeleton_guard', 1, 2], ['skeleton_archer', 1, 2]],
        [['goblin', 2, 2], ['skeleton_archer', 1, 1]]
      ],
      wallColor: '#2d3345',
      accentColor: '#c99846',
      grid: [
        '####################',
        '#U..R...##.........#',
        '#.#####.##.....F...#',
        '#.#...#.##.........#',
        '#.D...#.##.......P.#',
        '#.#.C.#.##.#########',
        '#.#...#.#....#######',
        '#.#####.#..N.#######',
        '#D#####.##D###.....#',
        '#......D.....#.....#',
        '#.##D#####.#.L..B..#',
        '#.#..P.###D###.....#',
        '#.#..#.#.....#.....#',
        '#......D.....#######',
        '#D###D##..P..#######',
        '#......#......L....#',
        '#......########....#',
        '#.X..R.S...####..C.#',
        '#......#.C.####....#',
        '####################'
      ],
      events: {
        '4,1':   { type: 'lore', title: 'ศิลาจารึกหน้าสุสานรุ่งอรุณ', text: 'ผู้ใดปรารถนาลงสู่ห้วงลึก จงสนทนากับอัศวินผู้รอดชีวิตในโถงกลาง (พิกัด 11,7) ไขแท่นคบเพลิงทิศใต้ (10,14) สับคันโยกกลไกบนผนัง และกดปุ่ม [F] สำรวจกำแพงหินหรือจุดซ่อนสมบัติตามคำใบ้!' },
        '11,7':  { type: 'npc', npcId: 'npc_vanguard' },
        '15,2':  { type: 'fountain', title: 'น้ำพุแห่งรุ่งอรุณ', healHp: 999, healMp: false, curePoison: true, purifyCorruption: 45, text: 'น้ำใสเย็นไหลรินจากรูปปั้นศักดิ์สิทธิ์ ดื่มแล้วบาดแผล พิษร้าย และไอหมอกอเวจีจางหายไป!' },
        '4,5':   { type: 'chest_fixed', id: 'b1_west_chest', tier: 1, bonusItem: 'iron_spear', text: 'หีบเสบียงของกองทหารรักษาการณ์เก่า!' },
        '9,18':  { type: 'chest_fixed', id: 'b1_secret_vault', tier: 2, bonusItem: 'hunter_bow', text: 'คลังสมบัติลับแห่งกองอัศวินรุ่งอรุณที่ซ่อนอยู่หลังกำแพงศิลาทิศใต้!' },
        '5,11':  { type: 'wall_switch', id: 'b1_sw_west', groupId: 'b1_vault_gate', doorCoord: '14,15', totalSwitches: 2, title: '⚙️ คันโยกศิลาทิศตะวันตก', text: 'สับคันโยกหินโบราณเสียงโซ่เหล็กดังก้องไปทางทิศตะวันออกเฉียงใต้!' },
        '17,4':  { type: 'wall_switch', id: 'b1_sw_south', groupId: 'b1_vault_gate', doorCoord: '14,15', totalSwitches: 2, title: '⚙️ คันโยกศิลาใกล้น้ำพุ', text: 'สับคันโยกหินตัวที่สอง สลักกลไกคลังเสบียงทิศตะวันออกเฉียงใต้เริ่มขยับ!' },
        '14,15': { type: 'locked', switchGroup: 'b1_vault_gate', keyName: 'กลไกคันโยกศิลาคู่ (ต้องสับสวิตช์ผนังครบ 2 จุดในชั้น B1F)' },
        '17,17': { type: 'chest_fixed', id: 'b1_switch_vault', tier: 2, bonusItem: 'chain_mail', text: 'หีบคลังยุทธภัณฑ์ที่ปลดล็อกด้วยกลไกคันโยกศิลาคู่!' },
        '5,17':  { type: 'clue_note', clueId: 'b1_clue_cache', targetCoord: '1,18', title: '📜 บันทึกลับนายกองเสบียง', text: '“ก่อนพวกผีดิบจะบุกเข้ามา ข้าแอบซ่อนเครื่องรางนำโชคและถุงเงินสำรองไว้ใต้แผ่นหินมุมอับทิศตะวันตกเฉียงใต้สุดของสุสาน [พิกัด (1, 18)] — ผู้ใดอ่านบันทึกนี้ จงไปยืนตรงจุดนั้นแล้วกดสำรวจ [F]!”' },
        '1,18':  { type: 'hidden_cache', id: 'b1_hidden_cache', reqClue: 'b1_clue_cache', rewardItems: ['luck_charm', 'hi_potion'], gold: 140, text: '🔍 ปาร์ตี้แงะแผ่นหินมุมห้องตามบันทึกนายกอง พบช่องลับซ่อน [เครื่องรางนำโชค], [ยาฟื้นพลังชั้นสูง] และถุงเงิน 140 G!' },
        '6,1':   { type: 'trap_tile', id: 'b1_rune_trap', damage: 9, status: null, title: '⚡ แผ่นศิลาอักขระเตือนภัย', text: 'แผ่นหินใต้เท้าเรืองแสงสีชาด ปล่อยกระแสอาคมบาดผิวแนวหน้า! (กด [F] เมื่อยืนหน้าช่องหรือบนช่องเพื่อปลดกลไกถาวร)' },
        '10,14': {
          type: 'puzzle', id: 'b1_brazier_puzzle', puzzleType: 'sequence',
          title: '🔥 แท่นคบเพลิงทวิทิศ (Dawn Brazier Altar)',
          prompt: 'แท่นหินโบราณมีคบเพลิงรูน 3 ทิศวางเรียงกัน ร่องหินสลักคำขวัญกองอัศวินรุ่งอรุณว่า:\n“จงจุดไฟรับแสงแรกจากทิศตะวันออก แล้วชูคบเพลิงส่งต่อสู่ดาวนำทางทิศเหนือ”\n(คลิกเลือกจุดคบเพลิงเรียงกัน 2 ดวงให้ถูกต้อง)',
          tokens: [
            { id: 'east',  label: '🌅 สุริยันตะวันออก' },
            { id: 'west',  label: '🌑 อัสดงตะวันตก' },
            { id: 'north', label: '⭐ ดาราเหนือ' }
          ],
          solution: ['east', 'north'],
          rewardKey: 'bronze_key',
          bonusItem: 'heater_shield',
          successText: 'เปลวไฟสีทองพุ่งเชื่อมคบเพลิงทั้งสอง! ช่องลับใต้แท่นหินเลื่อนเปิดออก มอบ [กุญแจสัมฤทธิ์ผู้พิทักษ์] และ [โล่อัศวินเหล็ก] เปิดทางสู่สุสานอัศวินทิศตะวันออก!'
        },
        '13,10': { type: 'locked', keyId: 'bronze_key', keyName: 'กุญแจสัมฤทธิ์ผู้พิทักษ์ (Bronze Crypt Key)' },
        '16,10': { type: 'boss', id: 'b1_boss', bossId: 'boss_knight', guards: [['skeleton_guard', 2, 2], ['skeleton_archer', 1, 1]], intro: 'เงาทะมึนในชุดเกราะออบซิเดียนก้าวออกจากความมืด ดาบยักษ์เปล่งประกายน้ำแข็งสีฟ้า — อดีตแม่ทัพผู้ล่วงลับชี้คมดาบมาที่ปาร์ตี้!', rewardItem: 'katana_steel' }
      },
      stairsUp:   { x: 1, y: 1, toFloor: 0 },
      stairsDown: { x: 2, y: 17, toFloor: 2, destX: 2, destY: 19 }
    },
    2: {
      id: 2,
      name: 'B2F: หอสมุดอักขระต้องห้าม (Archive of Forbidden Runes)',
      recLevel: 'Lv.3 – 5',
      encounterRate: 0.060,
      encounters: [
        [['giant_spider', 2, 3], ['ghoul_stalker', 1, 2]],
        [['orc_brute', 2, 3], ['harpy_witch', 1, 2]],
        [['cult_acolyte', 2, 2], ['wraith', 1, 2]],
        [['ghoul_stalker', 2, 3], ['wraith', 1, 2]],
        [['gelatinous_cube', 1, 2], ['giant_spider', 1, 2]],
        [['orc_brute', 2, 2], ['cult_acolyte', 1, 2]]
      ],
      wallColor: '#283635',
      accentColor: '#3bb2a3',
      grid: [
        '######################',
        '###..F.##.....###....#',
        '##T.....D..X....L.B..#',
        '##..C..####.#####....#',
        '##.########D#####....#',
        '##D##......N...R.#####',
        '##.##.##########.#...#',
        '##.##.#KKKKKKKK#.#.P.#',
        '##P##.#KKKKKKPK#.D...#',
        '##.##.#KK#KK#KK#.#...#',
        '##.##.DKKKKKKKKD.#...#',
        '##.D..#KKKKKKKK#.#####',
        '##.##.#KK#KK#KK#.#####',
        '##.##D#KKKKKKKK#D#...#',
        '##D##.#KKKKKKKK#.#...#',
        '##.##.##########.L.C.#',
        '##.##..Z.........#...#',
        '##.####D########D#####',
        '##.####.########.#...#',
        '##U..R...D....R..S.C.#',
        '##################...#',
        '######################'
      ],
      events: {
        '5,19':  { type: 'lore', title: 'บันทึกวงแหวนหอสมุด', text: 'หอสมุดชั้นนี้สร้างเป็นวงแหวนซ้อนล้อมรอบ [เขตม่านมืดใจกลางชั้น] (เร่งคบเพลิง [T] หรือร่าย LUMEN เพื่อบุกเข้าไปหาสวิตช์ลับ) ส่วนนักอักษรศาสตร์ไลเรียซ่อนตัวอยู่ทางทิศเหนือของวงแหวนใน (11,5)!' },
        '11,5':  { type: 'npc', npcId: 'npc_scholar' },
        '5,1':   { type: 'fountain', title: 'บ่อน้ำพุวิญญาณสีเงิน', healHp: 90, healMp: true, curePoison: true, purifyCorruption: 50, text: 'ละอองมานาสีเงินลอยขึ้นจากผิวน้ำ ฟื้นฟูพลังชีวิต เติมแต้มเวทมนตร์ และชะล้างไอหมอกอเวจี!' },
        '4,3':   { type: 'chest_fixed', id: 'b2_library_chest', tier: 2, bonusItem: 'plate_mail', text: 'หีบเหล็กที่ซ่อนอยู่หลังชั้นหนังสือเวทมนตร์โบราณ!' },
        '19,19': { type: 'chest_fixed', id: 'b2_secret_vault', tier: 3, bonusItem: 'amulet_ward', text: 'หีบคลังลับของมหาปราชญ์ที่ซ่อนอยู่หลังผนังอักขระตะวันออกเฉียงใต้!' },
        '13,8':  { type: 'wall_switch', id: 'b2_sw_dark', groupId: 'b2_vault_gate', doorCoord: '17,15', totalSwitches: 2, title: '⚙️ แท่นสวิตช์อักขระในม่านมืด', text: 'กดผลึกสวิตช์ที่ซ่อนลึกในม่านมืดใจกลางหอสมุด! เสียงกลไกสะท้อนไปยังห้องคลังทิศตะวันออกเฉียงใต้!' },
        '2,8':   { type: 'wall_switch', id: 'b2_sw_west', groupId: 'b2_vault_gate', doorCoord: '17,15', totalSwitches: 2, title: '⚙️ แท่นสวิตช์ระเบียงตะวันตก', text: 'ผลึกสวิตช์ส่องแสงสีมรกตตอบรับกับสวิตช์อีกฟากของหอสมุด!' },
        '17,15': { type: 'locked', switchGroup: 'b2_vault_gate', keyName: 'กลไกสวิตช์อักขระคู่ (ต้องกดสวิตช์ผนังครบ 2 จุดในชั้น B2F)' },
        '19,15': { type: 'chest_fixed', id: 'b2_switch_vault', tier: 3, bonusItem: 'cursed_blade', text: 'หีบศาสตราต้องห้ามในห้องนิรภัยกลไกคู่!' },
        '15,5':  { type: 'lore', title: 'จารึกตรรกะสามธาตุ', text: '“หนึ่ง: เหมันต์เยือกแข็งดับไฟคลั่ง • สอง: อัสนีฟาดผ่าผืนน้ำ • สาม: อัคคีเผาผลาญเงาพฤกษา”' },
        '14,19': { type: 'clue_note', clueId: 'b2_clue_cache', targetCoord: '16,19', title: '📜 สมุดบันทึกบรรณารักษ์เฒ่า', text: '“ข้าซ่อนน้ำค้างมานาและเงินทุนวิจัยไว้ในช่องลับใต้พรมสุดระเบียงทิศใต้ก่อนถึงผนังลับ [พิกัด (16, 19)] — จงไปยืนจุดนั้นแล้วกดสำรวจ [F]!”' },
        '16,19': { type: 'hidden_cache', id: 'b2_hidden_cache', reqClue: 'b2_clue_cache', rewardItems: ['ether_dew', 'purifying_salts'], gold: 240, text: '🔍 ปาร์ตี้เปิดแผ่นหินใต้พรมตามบันทึกบรรณารักษ์ พบ [น้ำค้างมานา], [เกลือเงินชำระอเวจี] และทองคำ 240 G!' },
        '10,10': { type: 'trap_tile', id: 'b2_rune_trap', damage: 14, status: 'poison', title: '☠️ วงเวทหมอกพิษในม่านมืด', text: 'เหยียบถูกอักขระป้องกันใจกลางเขตมืด! ไอพิษพุ่งขึ้นมาเล่นงานปาร์ตี้!' },
        '19,7':  {
          type: 'puzzle', id: 'b2_trirune_puzzle', puzzleType: 'dials',
          title: '🔮 แท่นผลึกตรรกะสามธาตุ (Tri-Rune Pedestal)',
          prompt: 'วงแหวนเวทมนตร์ 3 ช่องกำลังหมุนวน จงคลิกสลับธาตุในแต่ละช่องเพื่อสยบคำสาปทั้งสามตามจารึก:\n1. ดับไฟคลั่ง → 2. ผ่าผืนน้ำ → 3. เผาเงาพฤกษา',
          dialOptions: ['🔥 อัคคี', '❄️ เหมันต์', '⚡ อัสนี'],
          initial: [0, 0, 1],
          solution: [1, 2, 0],
          rewardKey: 'silver_key',
          bonusItem: 'flame_blade',
          successText: 'ผลึกทั้งสามส่องแสงสอดประสานกัน! ม่านพลังสลายออก มอบ [กุญแจเงินจอมเวท] และ [ดาบเพลิงรูน] เปิดทางสู่ห้องศึกษามหาจอมเวทมุมตะวันออกเฉียงเหนือ!'
        },
        '2,2':   { type: 'teleporter', destX: 2, destY: 19, msg: 'วงเวทเคลื่อนย้ายพากลับมายังบันไดทางเข้าชั้น B2F ทันที!' },
        '16,2':  { type: 'locked', keyId: 'silver_key', keyName: 'กุญแจเงินจอมเวท (Silver Sanctum Key)' },
        '18,2':  { type: 'boss', id: 'b2_boss', bossId: 'boss_lich', guards: [['wraith', 2, 2], ['cult_acolyte', 1, 2]], intro: 'เสียงหัวเราะเยือกเย็นก้องกังวาน! จอมเวทมอร์วาธลอยขึ้นเหนือแท่นศิลา หนังสือเวทต้องสาปเปิดออกพร้อมเปลวไฟวิญญาณสีมรกต!', rewardItem: 'archmage_staff' }
      },
      stairsUp:   { x: 2, y: 19, toFloor: 1, destX: 2, destY: 17 },
      stairsDown: { x: 11, y: 2, toFloor: 3, destX: 11, destY: 1 }
    },
    3: {
      id: 3,
      name: 'B3F: เตาหลอมศาสตราใต้พิภพ (Deepforge Caverns)',
      recLevel: 'Lv.5 – 7',
      encounterRate: 0.062,
      encounters: [
        [['lizardman_champion', 2, 3], ['dark_elf_assassin', 1, 2]],
        [['gargoyle_sentry', 2, 2], ['dark_elf_assassin', 1, 2]],
        [['ogre_executioner', 1, 2], ['lizardman_champion', 1, 2]],
        [['minotaur', 1, 2], ['gargoyle_sentry', 1, 2]],
        [['iron_golem', 1, 1], ['ogre_executioner', 1, 2]],
        [['mimic', 1, 2]]
      ],
      wallColor: '#473124',
      accentColor: '#f39c12',
      grid: [
        '########################',
        '###....####U###........#',
        '###.N..####.###....F.P.#',
        '###....####R###........#',
        '####D######.######D#####',
        '##....D........D......##',
        '##.########.#########.##',
        '##.#..#..........####.##',
        '##.#.C#.###L####.####D##',
        '##.L..#.#......#.####.##',
        '##.#..#.#......#.####..#',
        '##D####.#..B...#.####..#',
        '##..D..Z#......#..D...X#',
        '##.####.#......#.####..#',
        '##.####.#......#.####..#',
        '##...R#.########.####D##',
        '##....#......D........##',
        '##..C.#####.#####..P..##',
        '##....#####D#####.....##',
        '##.########.######D##.##',
        '##.....D......P.D.....##',
        '###################S####',
        '#################.C..###',
        '########################'
      ],
      events: {
        '11,3':  { type: 'lore', title: 'ป้ายทองเหลืองควบคุมเตาหลอมหลวง', text: '“กฎความปลอดภัยสูงสุดแห่งดูร์กาน: แรงดันไอน้ำรวมของท่อหลักต้องเท่ากับ [10 บาร์ (10 Bar)] พอดิบพอดี จึงจะปลดสลักนิรภัยเข้าสู่ [เตาหลอมแกนกลางชั้น B3F]! อนึ่ง ปรมาจารย์บรอมตั้งค่ายพักอยู่ที่ห้องทิศตะวันตกเฉียงเหนือ (4,2)”' },
        '4,2':   { type: 'npc', npcId: 'npc_smith' },
        '19,2':  { type: 'fountain', title: 'บ่อน้ำแร่อำพันศักดิ์สิทธิ์', healHp: 135, healMp: false, curePoison: true, purifyCorruption: 55, text: 'น้ำแร่อุ่นเรืองแสงสีทองอำพันช่วยสมานบาดแผลลึก ขับพิษ และสลายไอหมอกอเวจี!' },
        '4,17':  { type: 'chest_fixed', id: 'b3_armory_chest', tier: 3, bonusItem: 'shadow_kunai', text: 'หีบเหล็กกล้าคลังแสงคนแคระโบราณ!' },
        '18,22': { type: 'chest_fixed', id: 'b3_secret_vault', tier: 4, bonusItem: 'holy_mace', text: 'กรุสมบัติลับตระกูลดูร์กานหลังผนังเตาหลอมทิศใต้!' },
        '21,2':  { type: 'wall_switch', id: 'b3_sw_ne', groupId: 'b3_vault_gate', doorCoord: '3,9', totalSwitches: 2, title: '⚙️ วาล์วสลักนิรภัยเหนือบ่อน้ำแร่', text: 'หมุนวงล้อทองเหลืองปลดสลักคลังแสงทิศตะวันตกชั้นแรก!' },
        '14,20': { type: 'wall_switch', id: 'b3_sw_sw', groupId: 'b3_vault_gate', doorCoord: '3,9', totalSwitches: 2, title: '⚙️ วาล์วสลักนิรภัยอุโมงค์ใต้', text: 'หมุนวงล้อทองเหลืองตัวที่สอง เสียงไอน้ำดันสลักประตูเหล็กคลังแสงทิศตะวันตกทำงาน!' },
        '3,9':   { type: 'locked', switchGroup: 'b3_vault_gate', keyName: 'กลไกวาล์วสลักนิรภัยคู่ (ต้องหมุนสวิตช์ผนังครบ 2 จุดในชั้น B3F)' },
        '5,8':   { type: 'chest_fixed', id: 'b3_switch_vault', tier: 3, bonusItem: 'runeforge_axe', text: 'หีบศาสตราประจำตระกูลคนแคระในคลังนิรภัย!' },
        '5,15':  { type: 'clue_note', clueId: 'b3_clue_cache', targetCoord: '3,18', title: '📜 แผ่นทองแดงบันทึกหัวหน้าช่างเหมือง', text: '“ข้านำเสบียงชั้นเลิศและทองคำแท่งซ่อนไว้ในโพรงถ่านหินมุมล่างซ้ายของห้องเหมืองนี้ [พิกัด (3, 18)] — เดินไปชิดมุมนั้นแล้วกด [F] ขุดขึ้นมาได้เลย!”' },
        '3,18':  { type: 'hidden_cache', id: 'b3_hidden_cache', reqClue: 'b3_clue_cache', rewardItems: ['mega_potion', 'purifying_elixir'], gold: 400, text: '🔍 ปาร์ตี้รื้อกองถ่านหินตามแผ่นทองแดง พบ [น้ำทิพย์สุริยัน], [น้ำทิพย์ดาราชำระอเวจี] และทองคำแท่งมูลค่า 400 G!' },
        '2,17':  { type: 'trap_tile', id: 'b3_rune_trap', damage: 22, status: null, title: '🔥 ร่องตะแกรงไอน้ำแมกม่า', text: 'ไอน้ำเดือดจัดพุ่งทะลุตะแกรงเหล็กหน้าคลังเหมืองขึ้นมาลวกปาร์ตี้!' },
        '19,17': {
          type: 'puzzle', id: 'b3_valve_puzzle', puzzleType: 'valves',
          title: '⚙️ แผงวาล์วแรงดันเตาหลอม (Runeforge Steam Regulator)',
          prompt: 'คลิกเปิด/ปิดวาล์วทองเหลืองด้านล่างเพื่อให้แรงดันไอน้ำรวมเท่ากับ [10 Bar] พอดี!',
          targetSum: 10,
          valves: [
            { id: 'v2', label: 'วาล์วสำริด (+2 Bar)', value: 2 },
            { id: 'v3', label: 'วาล์วเหล็กกล้า (+3 Bar)', value: 3 },
            { id: 'v5', label: 'วาล์วมิธริล (+5 Bar)', value: 5 },
            { id: 'v7', label: 'วาล์วแมกม่า (+7 Bar)', value: 7 }
          ],
          rewardKey: 'runeforge_key',
          bonusItem: 'dwarven_aegis',
          successText: 'เข็มวัดแรงดันชี้ที่เลข 10 Bar พอดี! เสียงฟันเฟืองยักษ์หมุนปลดสลัก มอบ [กุญแจเหล็กไหลรูน] และ [โล่ปราการคนแคระ] เปิดทางสู่เตาหลอมแกนกลาง!'
        },
        '11,8':  { type: 'locked', keyId: 'runeforge_key', keyName: 'กุญแจเหล็กไหลรูน (Runeforge Seal Key)' },
        '11,11': { type: 'boss', id: 'b3_boss', bossId: 'boss_forge', guards: [['iron_golem', 1, 1], ['minotaur', 1, 2]], intro: 'เปลวไฟเตาหลอมแกนกลางลุกโชนท่วมเพดาน! ขุนค้อนเหล็กไหล ดูร์กาน ยกค้อนศึกแมกม่าขึ้นเหนือศีรษะ แผ่นหินใต้เท้าสั่นสะเทือนเลื่อนลั่น!', rewardItem: 'runeforge_plate' }
      },
      stairsUp:   { x: 11, y: 1, toFloor: 2, destX: 11, destY: 2 },
      stairsDown: { x: 22, y: 12, toFloor: 4, destX: 22, destY: 12 }
    },
    4: {
      id: 4,
      name: 'B4F: วิหารจันทราสีชาด (Crimson Moon Sanctum)',
      recLevel: 'Lv.7 – 9',
      encounterRate: 0.064,
      encounters: [
        [['evil_eye', 1, 2], ['troll_berserker', 1, 2]],
        [['vampire_lord', 1, 2], ['succubus_queen', 1, 2]],
        [['mind_flayer', 1, 2], ['troll_berserker', 1, 2]],
        [['chimera_beast', 1, 2], ['succubus_queen', 1, 1]],
        [['vampire_lord', 2, 2], ['evil_eye', 1, 1]],
        [['chimera_beast', 1, 1], ['mind_flayer', 1, 2]]
      ],
      wallColor: '#3a1826',
      accentColor: '#e74c3c',
      grid: [
        '########################',
        '########################',
        '##.....#######....##...#',
        '##.....#####.D.N..D..P.#',
        '##..B..L.....#....#....#',
        '##.....#####.#....#....#',
        '##.....#####.######.####',
        '##########............##',
        '#......#####.######.##.#',
        '#.C....#####D######.##C#',
        '#......#####.######D##.#',
        '####L#######.######.##S#',
        '##....D.P...Z...D...R.U#',
        '####.#######.######.####',
        '#....#######.######.####',
        '#.C..#######D######.####',
        '#....#######.######.####',
        '##......D.............##',
        '####D#######.#####D#####',
        '##.......###D##KKKKKKPK#',
        '##....R..#....#KK#KK#KK#',
        '##.T.....#....#KKKKKKKK#',
        '##.......#..X.#KKKKKKFK#',
        '########################'
      ],
      events: {
        '20,12': { type: 'lore', title: 'ศิลาพยากรณ์จันทราคราส', text: '“เมื่อดวงจันทร์อาบสีเลือด แสงสีแดงจากทิศใต้และตะวันตกคือภาพลวงตา มีเพียงการหันกระจกเงิน [รับแสงดาราเหนือสะท้อนสู่แท่นตะวันออก] เท่านั้นที่จะเปิดทวารแท่นบูชาสูงสุดมุมตะวันตกเฉียงเหนือ (ซิสเตอร์เซเลนพำนักอยู่ที่โบสถ์เหนือ พิกัด 15,3)”' },
        '15,3':  { type: 'npc', npcId: 'npc_oracle' },
        '21,22': { type: 'fountain', title: 'อ่างศิลาดาราพิสุทธิ์', healHp: 170, healMp: true, curePoison: true, purifyCorruption: 65, text: 'น้ำศักดิ์สิทธิ์ประกายดาวกลางม่านมืดทิศตะวันออกเฉียงใต้ ชำระล้างไอหมอกอเวจี ฟื้นฟูพลังชีวิตและแต้มเวทมนตร์จนเปี่ยมล้น!' },
        '2,15':  { type: 'chest_fixed', id: 'b4_cathedral_chest', tier: 4, bonusItem: 'nightfall_wakizashi', text: 'หีบกำมะหยี่ดำของหน่วยองครักษ์เงาจันทรา!' },
        '22,9':  { type: 'chest_fixed', id: 'b4_secret_vault', tier: 4, bonusItem: 'purifying_elixir', text: 'หีบเครื่องบูชาศักดิ์สิทธิ์ที่ซ่อนหลังผนังวิหารทิศตะวันออก!' },
        '21,19': { type: 'wall_switch', id: 'b4_sw_dark', groupId: 'b4_vault_gate', doorCoord: '4,11', totalSwitches: 2, title: '⚙️ แท่นสลักจันทราในม่านมืด', text: 'ผลักตราสลักเงินในม่านมืดทิศตะวันออกเฉียงใต้! ผนึกประตูกุฏิสังฆราชฝั่งตะวันตกคลายออกครึ่งหนึ่ง!' },
        '8,12':  { type: 'wall_switch', id: 'b4_sw_west', groupId: 'b4_vault_gate', doorCoord: '4,11', totalSwitches: 2, title: '⚙️ แท่นสลักจันทราโถงกลาง', text: 'ผลักตราสลักเงินกลางวิหาร เสียงกลไกประตูห้องคลังศักดิ์สิทธิ์ฝั่งตะวันตกสั่นพ้อง!' },
        '4,11':  { type: 'locked', switchGroup: 'b4_vault_gate', keyName: 'กลไกผนึกจันทราคู่ (ต้องกดสวิตช์ผนังครบ 2 จุดในชั้น B4F)' },
        '2,9':   { type: 'chest_fixed', id: 'b4_switch_vault', tier: 4, bonusItem: 'astral_grimoire', text: 'หีบคัมภีร์ดาราศักดิ์สิทธิ์ในห้องนิรภัยสังฆราช!' },
        '6,20':  { type: 'clue_note', clueId: 'b4_clue_cache', targetCoord: '8,22', title: '📜 จดหมายสั่งเสียอัศวินเทวะ', text: '“ก่อนวิหารจะตกอยู่ในเงื้อมมือแวมไพร์ ข้าฝังหยดดาราสวรรค์และศิลาแสงไว้ที่มุมล่างขวาของโถงตะวันตกเฉียงใต้นี้ [พิกัด (8, 22)] — จงนำมันไปใช้โค่นเวลิสเถิด!”' },
        '8,22':  { type: 'hidden_cache', id: 'b4_hidden_cache', reqClue: 'b4_clue_cache', rewardItems: ['royal_ether', 'party_salve'], gold: 600, text: '🔍 ปาร์ตี้ค้นพบช่องหินลับตามจดหมายอัศวินเทวะ ได้รับ [หยดดาราสวรรค์], [ศิลาแสงเยียวยาหมู่] และทองคำ 600 G!' },
        '19,9':  { type: 'trap_tile', id: 'b4_rune_trap', damage: 26, status: 'paralyze', title: '🩸 วงเวทตรึงโลหิตสีชาด', text: 'หนามพลังเวทสีเลือดบนระเบียงพิธีกรรมพุ่งขึ้นจากพื้นสร้างความเสียหายและทำให้ชา!' },
        '21,3':  {
          type: 'puzzle', id: 'b4_mirror_puzzle', puzzleType: 'choice',
          title: '🌙 แท่นกระจกจันทราคราส (Eclipse Mirror Prism)',
          prompt: 'กลางห้องพิธีกรรมทิศตะวันออกเฉียงเหนือมีคันฉ่องเงินโบราณตั้งอยู่ท่ามกลางแสงสามสาย จงเลือกจัดองศาคันฉ่องตามคำพยากรณ์ของซิสเตอร์เซเลน:',
          options: [
            'สะท้อนแสงจันทร์สีเลือดจากทิศใต้เข้าสู่โถงกลาง',
            'หันคันฉ่องรับแสงดาราเหนือสะท้อนสู่แท่นตะวันออก',
            'คว่ำคันฉ่องลงเพื่อปิดกั้นแสงทั้งหมดในความมืด'
          ],
          answer: 1,
          rewardKey: 'eclipse_key',
          bonusItem: 'aegis_shield',
          successText: 'ลำแสงสีเงินบริสุทธิ์พุ่งผ่าม่านหมอกสีเลือด! ผนึกทับทิมแตกออก มอบ [กุญแจทับทิมจันทราคราส] และ [โล่เทพพิทักษ์] เปิดทางสู่แท่นบูชาสูงสุดมุมตะวันตกเฉียงเหนือ!'
        },
        '3,21':  { type: 'teleporter', destX: 22, destY: 12, msg: 'วงเวทดาราพากองกำลังย้อนกลับมายังบันไดทางเข้าทิศตะวันออกชั้น B4F!' },
        '7,4':   { type: 'locked', keyId: 'eclipse_key', keyName: 'กุญแจทับทิมจันทราคราส (Crimson Eclipse Key)' },
        '4,4':   { type: 'boss', id: 'b4_boss', bossId: 'boss_eclipse', guards: [['vampire_lord', 1, 1], ['succubus_queen', 2, 2]], intro: 'วงแหวนจันทราสีเลือดส่องสว่างเหนือแท่นบูชาสูงสุด! อัครทูตเวลิสสะบัดผ้าคลุมทมิฬ ควงทวนสีชาดพุ่งเข้าตัดสินชะตากับผู้กล้า!', rewardItem: 'eclipse_halberd' }
      },
      stairsUp:   { x: 22, y: 12, toFloor: 3, destX: 22, destY: 12 },
      stairsDown: { x: 12, y: 22, toFloor: 5, destX: 13, destY: 24 }
    },
    5: {
      id: 5,
      name: 'B5F: โถงบัลลังก์มังกรทมิฬ (Obsidian Dragon Throne)',
      recLevel: 'Lv.9 – 12',
      encounterRate: 0.066,
      encounters: [
        [['wyvern_drake', 1, 2], ['chimera_beast', 1, 2]],
        [['balrog_fiend', 1, 1], ['vampire_lord', 1, 2]],
        [['mind_flayer', 1, 2], ['wyvern_drake', 1, 2]],
        [['balrog_fiend', 1, 2], ['evil_eye', 1, 2]],
        [['iron_golem', 1, 2], ['chimera_beast', 1, 2]],
        [['wyvern_drake', 2, 2]]
      ],
      wallColor: '#1f1a2e',
      accentColor: '#f1c40f',
      grid: [
        '##########################',
        '#####################....#',
        '##########.......####..X.#',
        '#KKKKKK###.......####....#',
        '#KFKKPK###...B...####....#',
        '#KK#KKK###.......######D##',
        '#KKKKKK###.......######.##',
        '#KKKK#K######L#########.##',
        '#KKKKKKD........D....##.##',
        '#KKKKKK#.####.####.####.##',
        '###D####.####..C.#.#.C#.##',
        '###.####.####....#.#..#.##',
        '###.####.####D####.#S##.##',
        '###...D......Z.....D....##',
        '#...####.####.######D#####',
        '#...####.#..#.####......##',
        '#C..####.DN.#.####...P..##',
        '#...####.#..#D####......##',
        '#...####.#..#.####......##',
        '###.####.####.####P####.##',
        '###...D.........D.......##',
        '###L#########.#######D####',
        '#.....#####..R..###.R....#',
        '#.C...#####.....###....T.#',
        '#.....#####..U..###......#',
        '##########################'
      ],
      events: {
        '13,22': { type: 'lore', title: 'ศิลาพันธสัญญาจตุรผนึก', text: '“เบื้องหน้าทิศเหนือคือป้อมบัลลังก์มังกรเงา! สี่ดวงตราเรียงร้อยตามลำดับการเดินทางจากปากเหวสู่ก้นบึ้ง: 1. ดาบอัศวิน (B1F) → 2. คัมภีร์ปราชญ์ (B2F) → 3. ค้อนคนแคระ (B3F) → 4. จันทราสีชาด (B4F) (ดวงวิญญาณปฐมกษัตริย์สถิตอยู่ที่โถงตะวันตก พิกัด 10,16)”' },
        '10,16': { type: 'npc', npcId: 'npc_spirit' },
        '2,4':   { type: 'fountain', title: 'แท่นน้ำพุศักดิ์สิทธิ์แห่งปฐมกษัตริย์', healHp: 999, healMp: true, curePoison: true, purifyCorruption: 100, text: 'น้ำทิพย์สีทองคำบริสุทธิ์กลางป้อมม่านมืดตะวันตกเฉียงเหนือ ฟื้นฟู HP/MP ทั้งปาร์ตี้จนเต็มเปี่ยม และชำระไอหมอกอเวจีจนหมดสิ้น!' },
        '15,10': { type: 'chest_fixed', id: 'b5_north_chest', tier: 5, bonusItem: 'abyssal_scepter', text: 'หีบมหาสมบัติแห่งหอคอยดาราบรรพกาล!' },
        '1,16':  { type: 'chest_fixed', id: 'b5_relic_chest', tier: 5, bonusItem: 'lords_garb', text: 'หีบสมบัติทองคำโบราณที่เก็บซ่อน [เกราะเทวราชันย์]!' },
        '21,10': { type: 'chest_fixed', id: 'b5_secret_vault', tier: 5, bonusItem: 'royal_ether', text: 'คลังมหาสมบัติลับของปฐมกษัตริย์อัลเดนาร์หลังกำแพงป้อมตะวันออก!' },
        '5,4':   { type: 'wall_switch', id: 'b5_sw_dark', groupId: 'b5_vault_gate', doorCoord: '3,21', totalSwitches: 2, title: '⚙️ แท่นตราทองคำในม่านอเวจี', text: 'ประทับฝ่ามือปลดสลักทองคำจุดที่หนึ่งในเขตม่านมืดตะวันตกเฉียงเหนือ!' },
        '18,19': { type: 'wall_switch', id: 'b5_sw_west', groupId: 'b5_vault_gate', doorCoord: '3,21', totalSwitches: 2, title: '⚙️ แท่นตราทองคำป้อมตะวันออก', text: 'ประทับฝ่ามือปลดสลักทองคำจุดที่สอง ประตูคลังแสงหลวงมุมตะวันตกเฉียงใต้สั่นสะเทือน!' },
        '3,21':  { type: 'locked', switchGroup: 'b5_vault_gate', keyName: 'กลไกตราปฐมกษัตริย์คู่ (ต้องกดสวิตช์ผนังครบ 2 จุดในชั้น B5F)' },
        '2,23':  { type: 'chest_fixed', id: 'b5_switch_vault', tier: 5, bonusItem: 'seraph_mace', text: 'คลังศาสตราเทวทูตของปฐมกษัตริย์อัลเดนาร์!' },
        '20,22': { type: 'clue_note', clueId: 'b5_clue_cache', targetCoord: '24,24', title: '📜 พินัยกรรมลับองครักษ์หลวง', text: '“สำหรับผู้กล้าที่จะบุกขึ้นเหนือท้าทายมังกรเงา ข้าได้ซ่อนเสบียงศักดิ์สิทธิ์ชุดสุดท้ายไว้ที่มุมตะวันออกเฉียงใต้สุดถัดจากวงเวทวาร์ป [พิกัด (24, 24)] — จงกด [F] รับไปใช้ในศึกตัดสิน!”' },
        '24,24': { type: 'hidden_cache', id: 'b5_hidden_cache', reqClue: 'b5_clue_cache', rewardItems: ['royal_ether', 'purifying_elixir'], gold: 950, text: '🔍 ปาร์ตี้ค้นพบกรุสมบัติลับขององครักษ์หลวง ได้รับ [หยดดาราสวรรค์], [น้ำทิพย์ดาราชำระอเวจี] และทองคำ 950 G!' },
        '3,13':  { type: 'trap_tile', id: 'b5_rune_trap', damage: 32, status: null, title: '🟣 รอยแยกเพลิงอเวจี', text: 'เปลวไฟอาเคนสีม่วงพวยพุ่งขึ้นจากรอยแยกบนกำแพงป้อมตะวันตกเผาผลาญปาร์ตี้!' },
        '23,23': { type: 'teleporter', destX: 13, destY: 24, msg: 'วงเวทอเวจีส่งกองกำลังย้อนกลับมายังประตูทางเข้าทิศใต้ชั้น B5F!' },
        '21,16': {
          type: 'puzzle', id: 'b5_fourseal_puzzle', puzzleType: 'sequence',
          title: '👑 แท่นประสานจตุรผนึก (Fourfold Sovereign Conduit)',
          prompt: 'เบื้องหน้าคือแท่นศิลาทองคำสลักตราผู้พิทักษ์ทั้ง 4 ชั้น จงกดประทับตราเรียงตามลำดับชั้นที่คุณฝ่าฟันลงมา (B1F → B2F → B3F → B4F):',
          tokens: [
            { id: 'forge',   label: '⚒️ ค้อนคนแคระ' },
            { id: 'knight',  label: '🗡️ ดาบอัศวิน' },
            { id: 'eclipse', label: '🌙 จันทราสีชาด' },
            { id: 'lore',    label: '📖 คัมภีร์ปราชญ์' }
          ],
          solution: ['knight', 'lore', 'forge', 'eclipse'],
          rewardKey: 'abyssal_sigil',
          bonusItem: 'party_salve',
          successText: 'ลำแสงทองคำทั้งสี่สายพุ่งรวมกันเป็นหนึ่งเดียว! ผนึกอเวจีสั่นสะเทือน มอบ [ตราเบิกเนตรอเวจี] เปิดทางขึ้นเหนือสู่บัลลังก์มาลาคอร์!'
        },
        '13,7':  { type: 'locked', keyId: 'abyssal_sigil', keyName: 'ตราเบิกเนตรอเวจี (Abyssal Sovereign Sigil)' },
        '13,4':  { type: 'boss', id: 'b5_boss', bossId: 'boss_dragon', guards: [['balrog_fiend', 1, 1], ['wyvern_drake', 1, 1]], finalBoss: true, intro: 'แผ่นดินใต้พิภพสั่นสะเทือนเลื่อนลั่น! มังกรเงาบรรพกาล มาลาคอร์ กางปีกทมิฬปกคลุมโถงบัลลังก์ทิศเหนือ เปลวเพลิงอาเคนสีม่วงทองลุกโชน — ศึกตัดสินชะตาแห่งอัลเดนการ์ดเริ่มต้นขึ้นแล้ว!', rewardItem: 'sovereign_crest' }
      },
      stairsUp:   { x: 13, y: 24, toFloor: 4, destX: 12, destY: 22 },
      stairsDown: { x: 23, y: 2, toFloor: 6, destX: 23, destY: 2, reqPostGame: true }
    },
    6: {
      id: 6,
      postGameOnly: true,
      name: 'B6F: ห้วงเหวอนันตกาล (Abyss of Eternity)',
      recLevel: 'Lv.12 – 16+',
      encounterRate: 0.068,
      encounters: [
        [['balrog_fiend', 2, 2], ['wyvern_drake', 1, 2]],
        [['wyvern_drake', 2, 3], ['mind_flayer', 1, 2]],
        [['balrog_fiend', 1, 2], ['chimera_beast', 2, 2]],
        [['vampire_lord', 2, 3], ['succubus_queen', 2, 2]],
        [['iron_golem', 2, 2], ['balrog_fiend', 1, 2]],
        [['mimic', 2, 3]]
      ],
      wallColor: '#17132b',
      accentColor: '#9b59b6',
      grid: [
        '##########################',
        '###########....######....#',
        '##KKKKPK###.RC.######..U.#',
        '##KFKKKK###....######R...#',
        '##KK#KKK####D########....#',
        '##KKKK#KD....D.....D....##',
        '##KKKKKK#.######.######.##',
        '##KKKKKK#.######.######.##',
        '#########.######D######D##',
        '#########D######.######.##',
        '##.....##.######.######.##',
        '##.....##.####..Z..P....##',
        '##.....##.######.######.##',
        '##..B..L..#....#.######.##',
        '##.....##.#.C..#.######D##',
        '##.....##D#....#D######.##',
        '##.....##.#....#.######.##',
        '#########.##L###.######.##',
        '#########Z....D....D....##',
        '##......#.##.#######D#####',
        '##.P....#.##S####KKKKKKKK#',
        '##......D.#....##KKKKK#KK#',
        '##......#.#....##KK#KKKKK#',
        '##.T..R.###.C..##KKKKKKPK#',
        '##......###....##KKKKKKKK#',
        '##########################'
      ],
      events: {
        '21,3':  { type: 'lore', title: 'ศิลาจารึกขอบมิติอนันตกาล', text: '“เบื้องล่างบัลลังก์มังกรคือเขาวงกตสี่มุมแห่งสุญญตา ผู้ที่จะเปิดคลังมหาสมบัติลับใจกลางชั้นต้องปลด [สวิตช์ไตรดาราครบทั้ง 3 จุด] (ทิศตะวันตกเฉียงเหนือ ตะวันตกเฉียงใต้ และตะวันออกเฉียงใต้) และถอดสมการดาราดับ ณ แท่นทิศตะวันออก (พิกัด 19,11)!”' },
        '3,3':   { type: 'fountain', title: 'บ่อน้ำทิพย์ดาราอนันตกาล', healHp: 999, healMp: true, curePoison: true, purifyCorruption: 100, text: 'ละอองแสงจักรวาลฟื้นฟู HP และ MP ทั้งปาร์ตี้จนเต็มเปี่ยม พร้อมชะล้างไอหมอกอเวจีทุกหยด!' },
        '13,2':  { type: 'chest_fixed', id: 'b6_west_chest', tier: 5, bonusItem: 'party_salve', text: 'หีบผลึกดาราโบราณในโถงสมการทิศเหนือ!' },
        '12,23': { type: 'chest_fixed', id: 'b6_secret_vault', tier: 5, bonusItem: 'muramasa', text: 'คลังศาสตราลับหลังกำแพงมิติทิศใต้!' },
        '6,2':   { type: 'wall_switch', id: 'b6_sw_nw', groupId: 'b6_vault_gate', doorCoord: '12,17', totalSwitches: 3, title: '⚙️ สวิตช์ไตรดาราที่ 1 (ม่านมืดตะวันตกเฉียงเหนือ)', text: 'ดวงตราดาราที่หนึ่งส่องแสงสีครามกังวานก้องห้วงสุญญตา!' },
        '3,20':  { type: 'wall_switch', id: 'b6_sw_mid', groupId: 'b6_vault_gate', doorCoord: '12,17', totalSwitches: 3, title: '⚙️ สวิตช์ไตรดาราที่ 2 (โถงดาราตะวันตกเฉียงใต้)', text: 'ดวงตราดาราที่สองตื่นขึ้นจากนิทรา!' },
        '23,23': { type: 'wall_switch', id: 'b6_sw_ne', groupId: 'b6_vault_gate', doorCoord: '12,17', totalSwitches: 3, title: '⚙️ สวิตช์ไตรดาราที่ 3 (ม่านมืดตะวันออกเฉียงใต้)', text: 'ดวงตราดาราดวงที่สามส่องสว่างประสานกัน! กลไกคลังสุญญตาใจกลางชั้นพร้อมเปิดออก!' },
        '12,17': { type: 'locked', switchGroup: 'b6_vault_gate', keyName: 'กลไกผนึกไตรดารา (ต้องกดสวิตช์ผนังครบทั้ง 3 จุดในชั้น B6F)' },
        '12,14': { type: 'chest_fixed', id: 'b6_switch_vault', tier: 5, bonusItem: 'excalibur_seal', text: 'หีบมหาศาสตราแห่งแสงดาราในห้องนิรภัยไตรดารา!' },
        '12,2':  { type: 'lore', title: 'ศิลาสมการดาราดับ', text: '“รหัสปลดผนึกกุญแจสุญญตา ณ แท่นทิศตะวันออก (19,11): จงเปิดท่อพลังงานมิติให้ผลรวมเท่ากับ [15 หน่วย] พอดิบพอดี (เช่น +4, +5 และ +6 หรือ +2, +4 และ +9)!”' },
        '6,23':  { type: 'clue_note', clueId: 'b6_clue_cache', targetCoord: '2,24', title: '📜 จารึกผู้เฝ้ามองคนสุดท้าย', text: '“ข้าทิ้งเสบียงสวรรค์ชุดใหญ่ไว้ใต้อักขระมุมตะวันตกเฉียงใต้สุด [พิกัด (2, 24)] สำหรับผู้กล้าที่หาญกล้าท้าทายอาร์คอนแห่งสุญญตา!”' },
        '2,24':  { type: 'hidden_cache', id: 'b6_hidden_cache', reqClue: 'b6_clue_cache', rewardItems: ['royal_ether', 'party_salve', 'purifying_elixir'], gold: 1600, text: '🔍 ปาร์ตี้ปลดอักขระซ่อนเร้นตามจารึก ได้รับ [หยดดาราสวรรค์], [ศิลาแสงเยียวยาหมู่], [น้ำทิพย์ดาราชำระอเวจี] และทองคำ 1,600 G!' },
        '5,6':   { type: 'trap_tile', id: 'b6_rune_trap_w', damage: 38, status: 'silence', title: '🌌 หลุมแรงโน้มถ่วงผนึกวจี', text: 'คลื่นสุญญตาในเขตมืดทิศตะวันตกเฉียงเหนือบดขยี้ปาร์ตี้และสะกดเสียงร่ายเวท!' },
        '18,21': { type: 'trap_tile', id: 'b6_rune_trap_e', damage: 38, status: 'poison', title: '🌌 หลุมละอองพิษดารามืด', text: 'ละอองพิษอเวจีในเขตมืดทิศตะวันออกเฉียงใต้พุ่งขึ้นจากรอยแยกมิติกัดกร่อนปาร์ตี้!' },
        '3,23':  { type: 'teleporter', destX: 23, destY: 2, msg: 'วงเวทอนันตกาลพากองกำลังกลับมายังบันไดทางขึ้นมุมตะวันออกเฉียงเหนือชั้น B6F!' },
        '19,11': {
          type: 'puzzle', id: 'b6_void_puzzle', puzzleType: 'valves',
          title: '🌌 แท่นสมการสุญญตา (Astral Void Conduit)',
          prompt: 'คลิกเปิด/ปิดเสาผลึกมิติเพื่อให้ผลรวมพลังงานดาราเท่ากับ [15 หน่วย] พอดีตามศิลาจารึก!',
          targetSum: 15,
          valves: [
            { id: 'v2', label: 'ผลึกเสี้ยวเดือน (+2)', value: 2 },
            { id: 'v4', label: 'ผลึกจตุรทิศ (+4)', value: 4 },
            { id: 'v5', label: 'ผลึกเบญจธาตุ (+5)', value: 5 },
            { id: 'v6', label: 'ผลึกฉัตรดารา (+6)', value: 6 },
            { id: 'v9', label: 'ผลึกนวสุญญตา (+9)', value: 9 }
          ],
          rewardKey: 'void_key',
          bonusItem: 'royal_ether',
          successText: 'เสาผลึกส่องประกายรวมพลังครบ 15 หน่วย! มิติเบื้องหน้าแหวกออก มอบ [กุญแจสุญญตาอนันตกาล] และ [หยดดาราสวรรค์] เปิดทางสู่หอสุญญตาฝั่งตะวันตก!'
        },
        '7,13':  { type: 'locked', keyId: 'void_key', keyName: 'กุญแจสุญญตาอนันตกาล (Eternal Void Key)' },
        '4,13':  { type: 'boss', id: 'b6_boss', bossId: 'boss_abyss_archon', secretBoss: true, guards: [['balrog_fiend', 1, 2], ['wyvern_drake', 1, 2]], intro: 'ห้วงอวกาศใต้พิภพฉีกขาดออก! จอมราชันย์สุญญตา อาร์คอน ลอยลงมาจากบัลลังก์ดาราดับฝั่งตะวันตก ดวงตาสุญญตาส่องแสงสีม่วงชาดพร้อมกลืนกินทุกสรรพสิ่ง!', rewardItem: 'eternal_abyss_blade' }
      },
      stairsUp: { x: 23, y: 2, toFloor: 5, destX: 23, destY: 2 }
    }
  },

  // ==========================================================================
  // SIDE QUESTS (11 Story-Driven Quests + Bag Capacity Upgrades)
  // ==========================================================================
  sideQuests: [
    {
      id: 'sq_b1_rats',
      tier: 1,
      floor: 1,
      icon: '🐀',
      title: 'ภัยมืดใต้ยุ้งฉางอัลเดนการ์ด',
      client: 'ฮาร์แลน (Harlan)',
      clientRole: 'หัวหน้าผู้ดูแลแปลงเกษตรและยุ้งฉางปราการ',
      unlock: { minFloor: 1, unlockHint: 'เปิดรับตั้งแต่เริ่มการผจญภัย (B1F)' },
      story: '“ท่านผู้กล้า ได้โปรดช่วยพวกเราด้วย! สัปดาห์นี้ฝูง [หนูยักษ์สุสานเขี้ยวพิษ] จากชั้น B1F ขุดโพรงทะลุท่อระบายน้ำโบราณขึ้นมาถึงแปลงเกษตรใต้กำแพงเมืองและยุ้งฉางข้าวสาลี ไม่เพียงแต่กัดกินเสบียงฤดูหนาวจนเสียหายไปเกือบครึ่ง แต่น้ำลายพิษของพวกมันยังทำให้ดินเพาะปลูกปนเปื้อนอีกด้วย หากไม่รีบกำจัดพวกมันให้ลดจำนวนลง ชาวเมืองต้องอดอยากแน่ๆ ครับ!”',
      objectives: [
        { id: 'kill_rats', type: 'kill', monsterIds: ['carrion_rat'], target: 8, label: 'กำจัดหนูยักษ์สุสานเขี้ยวพิษ (B1F)' }
      ],
      completionText: '“สวรรค์ทรงโปรด! พอฝูงหนูยักษ์ถูกปราบจนแตกพ่าย โพรงใต้แปลงเกษตรก็เงียบสงบลงทันที นี่คือเงินรวบรวมจากกลุ่มชาวไร่และสมุนไพรที่เราปลูกเอง ตอบแทนน้ำใจของพวกท่านครับ!”',
      reward: { gold: 180, exp: 75, items: ['antidote', 'antidote', 'potion_hp'] }
    },
    {
      id: 'sq_b1_daughter_herb',
      tier: 1,
      floor: 1,
      icon: '🌿',
      title: 'หญ้าหยาดอรุณเพื่อชีวิตลูกสาว',
      client: 'มาร์ธา (Martha)',
      clientRole: 'หญิงหม้ายช่างทอผ้าเขตกำแพงชั้นล่าง',
      unlock: { minFloor: 1, unlockHint: 'เปิดรับตั้งแต่เริ่มการผจญภัย (B1F)' },
      story: '“ฮึก... ได้โปรดฟังคำวิงวอนของแม่คนนี้ด้วยเถิดค่ะ! ‘เอลิน่า’ ลูกสาววัยเจ็ดขวบของฉันไปตักน้ำใกล้รอยแยกกำแพงชั้นล่าง แล้วสูดไอมรณะที่รั่วไหลขึ้นมาจากสุสานชั้น B1F จนไข้ขึ้นสูง ตัวเย็นเฉียบและหายใจรวยริน นักบวชแห่งวิหารแสงดาราบอกว่าต้องใช้ [หญ้าหยาดอรุณ] ซึ่งงอกงามเฉพาะซอกหินชื้นด้านตะวันออกของ [น้ำพุแห่งรุ่งอรุณ ชั้น B1F] มาต้มถอนพิษก่อนพ้นคืนนี้!”',
      objectives: [
        {
          id: 'spot_dew_herb',
          type: 'explore_spot',
          floor: 1,
          x: 18,
          y: 1,
          itemId: 'dawn_dew_herb',
          target: 1,
          label: 'ค้นหาหญ้าหยาดอรุณที่ซอกหินถัดจากน้ำพุ (B1F พิกัด 18, 1)',
          findText: '🌿 ที่ซอกหินชื้นด้านในสุดถัดจากน้ำพุแห่งรุ่งอรุณ ปาร์ตี้พบต้น [หญ้าหยาดอรุณเรืองแสง] กำลังผลิใบรับละอองน้ำศักดิ์สิทธิ์ จึงเก็บใส่ขวดแก้วอย่างทะนุถนอม!'
        }
      ],
      completionText: '“ลูกแม่รอดแล้ว! ทันทีที่เอลิน่าดื่มยาต้มจากหญ้าหยาดอรุณ แก้มของแกก็กลับมามีสีเลือดฝาดอีกครั้ง... ฉันเย็บถุงสัมภาระหนังเสริมความจุให้พวกท่าน พร้อมกับ [จี้พฤกษาอรุณ] ที่เอลิน่าถักเก็บไว้คุ้มครองพวกท่านด้วยเถิดค่ะ!”',
      reward: { gold: 200, exp: 110, items: ['sunleaf_pendant'], bagSlots: 6 }
    },
    {
      id: 'sq_b1_patrol_tags',
      tier: 1,
      floor: 1,
      icon: '🪪',
      title: 'ป้ายชื่อของสหายผู้ไม่หวนคืน',
      client: 'จ่าสิบเอกเวส (Sergeant Vess)',
      clientRole: 'นายทหารผ่านศึกกองรักษาการณ์ประตูเมือง',
      unlock: { minFloor: 1, reqQuest: 'sq_b1_rats', unlockHint: 'ปลดล็อกหลังช่วยฮาร์แลนปราบฝูงหนูใต้ยุ้งฉางสำเร็จ' },
      story: '“ฝีมือพวกเจ้าไม่ธรรมดาเลย... ก่อนที่เซอร์โรแลนด์จะนำทัพหลักลงไป หน่วยลาดตระเวนที่ 3 ซึ่งเป็นลูกน้องเก่าของข้าถูกฝูงผีดิบในสุสานชั้น B1F ซุ่มโจมตีจนไม่มีใครได้กลับขึ้นมา ครอบครัวของพวกเขายังมายืนรอข่าวที่หน้าประตูเมืองทุกเช้า ช่วยปราบพวกผีดิบในชั้น B1F และเก็บกู้ [ป้ายโลหะกองลาดตระเวน] กลับมาให้ครบ 4 ชิ้น เพื่อส่งดวงวิญญาณพวกเขาอย่างสมเกียรติทีเถิด”',
      objectives: [
        {
          id: 'drop_vanguard_tags',
          type: 'collect_drop',
          itemId: 'vanguard_tag',
          monsterIds: ['rotting_zombie', 'skeleton_guard', 'skeleton_archer'],
          dropChance: 0.78,
          target: 4,
          label: 'เก็บป้ายโลหะกองลาดตระเวนจากผีดิบในชั้น B1F'
        }
      ],
      completionText: '“ครบทั้งสี่คนจริงๆ ด้วย... มาร์คัส ทอมัส แกเร็ต และลูคัส... ขอบใจพวกเจ้ามาก วันนี้ครอบครัวของพวกเขาจะได้ทำพิธีส่งดวงวิญญาณเสียที รับเบี้ยเลี้ยงพิเศษและกระเป๋ายุทธวิธีทหารไปใช้ในการศึกข้างหน้าเถิด!”',
      reward: { gold: 280, exp: 150, items: ['hi_potion', 'hi_potion'], bagSlots: 6 }
    },
    {
      id: 'sq_b2_forbidden_ledger',
      tier: 2,
      floor: 2,
      icon: '📖',
      title: 'สมุดรหัสคลังเวทในม่านมืด',
      client: 'เมสเตอร์คอร์วิน (Maester Corwin)',
      clientRole: 'เหรัญญิกประจำหอคอยปราชญ์อัลเดนการ์ด',
      unlock: { minFloor: 2, unlockHint: 'ปลดล็อกเมื่อก้าวลงถึงชั้น B2F หอสมุดอักขระต้องห้าม' },
      story: '“เกิดเรื่องใหญ่แล้ว! พวก [จอมเวทมนตร์ดำ] ในชั้น B2F ลอบขโมย [สมุดรหัสคลังเวทหลวง] ไปซ่อนไว้ใจกลางเขตม่านมืดอาถรรพ์ (Dark Zone) ใจกลางชั้น B2F! หากพวกมันถอดรหัสผนึกสำเร็จ มานาสำรองที่หล่อเลี้ยงเกราะเวทของปราการจะถูกสูบจนเกลี้ยง จงพกตะเกียงหรือร่าย LUMEN บุกเข้าไปชิงสมุดเล่มนั้นคืนมาโดยเร็ว!”',
      objectives: [
        {
          id: 'spot_arcane_ledger',
          type: 'explore_spot',
          floor: 2,
          x: 10,
          y: 13,
          itemId: 'arcane_ledger',
          target: 1,
          label: 'บุกเขตมืดใจกลางชั้น B2F (พิกัด 10, 13) เพื่อชิงสมุดรหัสคลังเวทหลวง',
          ambush: [['cult_acolyte', 2, 2], ['wraith', 1, 1]],
          ambushIntro: '🔮 ท่ามกลางม่านมืด พวกจอมเวทมนตร์ดำกำลังร่ายคาถาผ่าผนึกสมุดรหัสคลังเวทหลวง! เมื่อเห็นแสงไฟของปาร์ตี้ พวกมันก็หันมาโจมตีทันที!',
          findText: '📖 ปาร์ตี้โค่นกลุ่มผู้ทำพิธีลงได้และคว้า [สมุดรหัสคลังเวทหลวง] กลับคืนมาได้อย่างปลอดภัยก่อนที่ตราประทับจะถูกทำลาย!'
        }
      ],
      completionText: '“ตราผนึกบนปกสมุดยังสมบูรณ์ไร้รอยขีดข่วน! หอคอยปราชญ์รอดพ้นหายนะครั้งใหญ่ได้เพราะความกล้าหาญของพวกท่าน โปรดรับถุงมิติเวทขยายกระเป๋าและอาภรณ์เวทมนตร์ชุดนี้เป็นการตอบแทน!”',
      reward: { gold: 460, exp: 290, items: ['ether_dew', 'mystic_robe'], bagSlots: 6 }
    },
    {
      id: 'sq_b2_silk_antivenom',
      tier: 2,
      floor: 2,
      icon: '🕷️',
      title: 'ต่อมพิษแมงมุมทมิฬสกัดเซรุ่ม',
      client: 'นักบวชอาวุโสธีโอ (High Healer Theo)',
      clientRole: 'หัวหน้าโรงหมอประจำวิหารแสงดารา',
      unlock: { minFloor: 2, unlockHint: 'ปลดล็อกเมื่อก้าวลงถึงชั้น B2F หอสมุดอักขระต้องห้าม' },
      story: '“ตั้งแต่เส้นทางสู่ชั้น B2F เปิดออก นักผจญภัยและทหารลาดตระเวนจำนวนมากถูกใยพิษอัมพาตของ [แมงมุมแม่ม่ายทมิฬ] เล่นงานจนขยับตัวไม่ได้ เตียงคนไข้ในวิหารแสงดาราเต็มแน่นไปหมด ข้าต้องการให้พวกเจ้าช่วยปราบแมงมุมร้ายเพื่อเปิดทางปลอดภัย และเก็บ [ถุงพิษใยทมิฬ] 5 ชิ้น มาให้ข้าสกัดเซรุ่มคลายอัมพาตด่วน!”',
      objectives: [
        { id: 'kill_spiders', type: 'kill', monsterIds: ['giant_spider'], target: 6, label: 'กำจัดแมงมุมแม่ม่ายทมิฬ (B2F)' },
        { id: 'drop_venom_sac', type: 'collect_drop', itemId: 'widow_venom_sac', monsterIds: ['giant_spider', 'gelatinous_cube'], dropChance: 0.78, target: 5, label: 'เก็บถุงพิษใยทมิฬ (B2F)' }
      ],
      completionText: '“ถุงพิษยังสดและเข้มข้นมาก! ด้วยวัตถุดิบชุดนี้ วิหารจะปรุงเซรุ่มช่วยชีวิตทหารที่นอนป่วยได้ครบทุกคน ขอแสงดาราประทานพรและมอบค้อนศึกศักดิ์สิทธิ์เล่มนี้แก่พวกท่าน!”',
      reward: { gold: 520, exp: 340, items: ['holy_mace', 'smelling_salt', 'smelling_salt'] }
    },
    {
      id: 'sq_b3_rare_starblade',
      tier: 3,
      floor: 3,
      icon: '⚒️',
      title: 'แร่อุกกาบาตดาราตีศาสตราแรร์',
      client: 'นายช่างใหญ่วาลดอร์ (Master Valdor)',
      clientRole: 'เจ้าสำนักโรงตีเหล็กและคลังศาสตราวาลดอร์',
      unlock: { minFloor: 3, unlockHint: 'ปลดล็อกเมื่อก้าวลงถึงชั้น B3F เตาหลอมศาสตราใต้พิภพ' },
      story: '“ฮ่า! ในที่สุดพวกเจ้าก็บุกลงไปถึงเหมืองเตาหลอมชั้น B3F แล้วสินะ! ฟังข้าให้ดี... เหล็กกล้าธรรมดาเริ่มฟันเกราะอสูรชั้นลึกไม่เข้าแล้ว ตลอดชีวิตช่างตีเหล็กของข้า ข้าเฝ้ารอผู้กล้าที่จะลงไปนำวัตถุดิบในตำนาน 2 ชนิดขึ้นมา: หนึ่งคือ [แร่อุกกาบาตดารา] ที่ฝังอยู่ในห้องเหมืองเก่าทางตะวันตกเฉียงใต้ของชั้น B3F และสองคือ [แก่นเพลิงโกเลมเหล็กไหล] 2 ก้อนเพื่อเร่งไฟเตาหลอม เอามาให้ข้า แล้วข้าจะตี [ดาบดาราหลอมอัสนี] ระดับ Rare มอบให้พวกเจ้าด้วยเกียรติของตระกูลวาลดอร์!”',
      objectives: [
        {
          id: 'spot_starfall_ore',
          type: 'explore_spot',
          floor: 3,
          x: 3,
          y: 15,
          itemId: 'starfall_ore',
          target: 1,
          label: 'ขุดแร่อุกกาบาตดาราในโถงเหมืองเก่า (B3F พิกัด 3, 15)',
          findText: '💎 ท่ามกลางผนังหินร้อนระอุในโถงเหมืองเก่า ปาร์ตี้พบสายแร่สีครามทองส่องประกายสายฟ้าอ่อนๆ จึงสกัด [แร่อุกกาบาตดารา] ออกมาได้สำเร็จ!'
        },
        {
          id: 'drop_golem_core',
          type: 'collect_drop',
          itemId: 'golem_fire_core',
          monsterIds: ['iron_golem', 'minotaur'],
          dropChance: 0.78,
          target: 2,
          label: 'ชิงแก่นเพลิงโกเลมเหล็กไหลจากโกเลมหรือมิโนทอร์ (B3F)'
        }
      ],
      completionText: '“ดูประกายสายฟ้าสีทองบนใบดาบสองมือเล่มนี้สิ! เสียงโลหะกังวานใสราวกับระฆังสวรรค์! นี่คือผลงานชิ้นเอกที่สุดในชีวิตของข้า — จงรับ [ดาบดาราหลอมอัสนี] เล่มนี้ไปฟาดฟันเหล่าอสูรแห่งความมืดให้แหลกลาญ!”',
      reward: { gold: 720, exp: 580, items: ['starfall_claymore'] }
    },
    {
      id: 'sq_b3_steam_saboteurs',
      tier: 3,
      floor: 3,
      icon: '⚙️',
      title: 'กวาดล้างอสูรทุบทำลายท่อไอน้ำ',
      client: 'วิศวกรหลวงดอร์น (Chief Engineer Dorn)',
      clientRole: 'หัวหน้ากรมช่างกลและระบบประปาปราการ',
      unlock: { minFloor: 3, reqBoss: 'b2_boss', unlockHint: 'ปลดล็อกเมื่อถึงชั้น B3F และปราบจอมเวทมอร์วาธ (บอส B2F) แล้ว' },
      story: '“ระบบท่อส่งน้ำแร่อุ่นและปล่องระบายอากาศของปราการอัลเดนการ์ดเชื่อมอยู่กับเพดานเหมืองชั้น B3F แต่ตอนนี้ฝูง [ยักษ์โอเกอร์เพชฌฆาต] และ [การ์กอยล์ศิลาอาคม] กำลังทุบทำลายเสาค้ำยันท่อหลักจนฐานรากกำแพงเมืองสั่นสะเทือน! โปรดลงไปกำจัดพวกมันก่อนที่ท่อส่งน้ำหลักของเมืองจะพังทลายลงมา!”',
      objectives: [
        { id: 'kill_ogres', type: 'kill', monsterIds: ['ogre_executioner'], target: 5, label: 'กำจัดยักษ์โอเกอร์เพชฌฆาต (B3F)' },
        { id: 'kill_gargoyles', type: 'kill', monsterIds: ['gargoyle_sentry'], target: 6, label: 'กำจัดการ์กอยล์ศิลาอาคม (B3F)' }
      ],
      completionText: '“แรงสั่นสะเทือนใต้กำแพงเมืองหยุดลงแล้ว! กรมช่างกลได้ประกอบโครงหีบสัมภาระมิธริลเพิ่มความจุกระเป๋าให้พวกท่าน พร้อมเงินรางวัลจากคลังหลวงครับ!”',
      reward: { gold: 900, exp: 700, items: ['amulet_ward', 'mega_potion', 'mega_potion'], bagSlots: 6 }
    },
    {
      id: 'sq_b4_moonfang_hunt',
      tier: 4,
      floor: 4,
      icon: '🏹',
      title: 'เอ็นคิเมร่าสร้างคันศรเขี้ยวจันทรา',
      client: 'นายพรานเอกซิลวาน (Master Fletcher Sylvan)',
      clientRole: 'หัวหน้าหน่วยซุ่มยิงประจำหอคอยอัลเดนการ์ด',
      unlock: { minFloor: 4, unlockHint: 'ปลดล็อกเมื่อก้าวลงถึงชั้น B4F วิหารจันทราสีชาด' },
      story: '“เหล่าอสูรเวทและปีศาจบินในชั้น B4F รวดเร็วเกินกว่าคันธนูทั่วไปจะเจาะเกราะพวกมันเข้า ข้าสามารถขึ้นรูปคันศรแรร์ในตำนานให้แถวหลังของพวกเจ้าได้ หากพวกเจ้านำ [เอ็นคิเมร่าเพลิงอเวจี] 3 เส้นจากการล่าคิเมร่าสามเศียร และค้นหา [ผลึกแสงจันทร์บริสุทธิ์] ในโถงทิศใต้ของวิหารชั้น B4F กลับมาให้ข้า!”',
      objectives: [
        {
          id: 'drop_chimera_sinew',
          type: 'collect_drop',
          itemId: 'chimera_sinew',
          monsterIds: ['chimera_beast'],
          dropChance: 0.80,
          target: 3,
          label: 'ล่าเอ็นคิเมร่าเพลิงอเวจีจากคิเมร่าสามเศียร (B4F)'
        },
        {
          id: 'spot_lunar_shard',
          type: 'explore_spot',
          floor: 4,
          x: 10,
          y: 21,
          itemId: 'lunar_shard',
          target: 1,
          label: 'เก็บผลึกแสงจันทร์บริสุทธิ์ที่โถงทิศใต้ (B4F พิกัด 10, 21)',
          findText: '🌙 ใต้ซากแท่นบูชาหินอ่อนทางทิศใต้ แสงสีเงินบริสุทธิ์ส่องลอดรอยแยกออกมา ปาร์ตี้ค้นพบ [ผลึกแสงจันทร์บริสุทธิ์] ที่ยังไม่แปดเปื้อนไอมืด!'
        }
      ],
      completionText: '“เส้นเอ็นคิเมร่าตึงแน่นและยืดหยุ่นไร้เทียมทาน พอฝังผลึกแสงจันทร์ลงที่ด้ามจับ คันศรสองมือเล่มนี้ก็พร้อมสังหารศัตรูจากแถวหลังด้วยความเร็วเหนือสายลม! จงรับ [คันศรเขี้ยวจันทรา] ไปครองเถิด!”',
      reward: { gold: 1250, exp: 980, items: ['crimson_fang_bow'] }
    },
    {
      id: 'sq_b4_crimson_purge',
      tier: 4,
      floor: 4,
      icon: '🩸',
      title: 'สกัดกั้นพิธีสังเวยโลหิตสีชาด',
      client: 'อินควิซิเตอร์เรย์นาร์ด (Inquisitor Reynard)',
      clientRole: 'ผู้ตรวจการศักดิ์สิทธิ์แห่งวิหารแสงดารา',
      unlock: { minFloor: 4, unlockHint: 'ปลดล็อกเมื่อก้าวลงถึงชั้น B4F วิหารจันทราสีชาด' },
      story: '“ดวงดาวส่งสัญญาณเตือนภัยร้ายแรง! เหล่า [แวมไพร์ขุนนางสีชาด] และ [ปีศาจราตรีซัคคิวบัส] ในชั้น B4F กำลังประกอบพิธีรวบรวมโลหิตและวิญญาณเพื่อส่งลงไปหล่อเลี้ยงมังกรเงาในชั้นใต้สุด หากปล่อยไว้ มาลาคอร์จะยิ่งแข็งแกร่งเกินต้านทาน จงบุกเข้าไปกวาดล้างขุนพลราตรีทั้งสองสายพันธุ์เพื่อตัดทอนท่อน้ำเลี้ยงแห่งความมืด!”',
      objectives: [
        { id: 'kill_vampires', type: 'kill', monsterIds: ['vampire_lord'], target: 5, label: 'กำจัดแวมไพร์ขุนนางสีชาด (B4F)' },
        { id: 'kill_succubi', type: 'kill', monsterIds: ['succubus_queen'], target: 5, label: 'กำจัดปีศาจราตรีซัคคิวบัส (B4F)' }
      ],
      completionText: '“หมอกสีเลือดที่ลอยปกคลุมยอดหอคอยจางหายไปแล้ว! ขอสภาศักดิ์สิทธิ์มอบทองคำ เสบียงเวทมนตร์ และหีบมิติศักดิ์สิทธิ์ขยายกระเป๋าแก่พวกท่าน!”',
      reward: { gold: 1450, exp: 1180, items: ['party_salve', 'party_salve', 'royal_ether'], bagSlots: 6 }
    },
    {
      id: 'sq_b5_abyssal_aegis',
      tier: 5,
      floor: 5,
      icon: '🐉',
      title: 'เกล็ดมังกรทมิฬทออาภรณ์ราชันย์',
      client: 'ผู้บัญชาการกาเร็ธ & นายช่างใหญ่วาลดอร์',
      clientRole: 'คำสั่งร่วมสูงสุดแห่งปราการอัลเดนการ์ด',
      unlock: { minFloor: 5, unlockHint: 'ปลดล็อกเมื่อก้าวลงถึงชั้น B5F โถงบัลลังก์มังกรทมิฬ' },
      story: '“เบื้องหน้าพวกเจ้าคือสมรภูมิสุดท้าย ณ ชั้น B5F! ลมหายใจเพลิงอาเคนของมาลาคอร์รุนแรงจนเผาชุดเกราะทั่วไปเป็นเถ้าถ่าน วาลดอร์และสภาจอมเวทค้นพบวิธีถักทอเสื้อคลุมต้านเพลิงอเวจีระดับ Rare — จงล่า [เกล็ดไวเวิร์นออบซิเดียน] 3 ชิ้น และโค่น [จอมอสูรเพลิงอเวจี] 3 ตน เพื่อนำแก่นไฟนรกมาชุบเส้นใยเวทก่อนขึ้นท้าชิงบัลลังก์มังกร!”',
      objectives: [
        {
          id: 'drop_wyrm_scale',
          type: 'collect_drop',
          itemId: 'obsidian_wyrm_scale',
          monsterIds: ['wyvern_drake'],
          dropChance: 0.85,
          target: 3,
          label: 'ชิงเกล็ดไวเวิร์นออบซิเดียนจากไวเวิร์นในชั้น B5F'
        },
        {
          id: 'kill_balrogs',
          type: 'kill',
          monsterIds: ['balrog_fiend'],
          target: 3,
          label: 'กำจัดจอมอสูรเพลิงอเวจี (B5F)'
        }
      ],
      completionText: '“ไม่มีช่างฝีมือคนใดในรอบสามร้อยปีได้สัมผัสเกล็ดออบซิเดียนแท้ๆ เช่นนี้มาก่อน! วาลดอร์และสภาจอมเวทได้ผสานมันเป็น [เสื้อคลุมเกล็ดออบซิเดียน] สำเร็จแล้ว จงสวมใส่มันก้าวไปโค่นล้มมาลาคอร์เถิด!”',
      reward: { gold: 2400, exp: 1750, items: ['wyrmscale_mantle'] }
    },
    {
      id: 'sq_b6_eternal_archon',
      tier: 6,
      floor: 6,
      icon: '🌌',
      title: 'ปัจฉิมบทลับ: สยบจอมราชันย์สุญญตา',
      client: 'ผู้บัญชาการกาเร็ธ & สภาปราชญ์อัลเดนการ์ด',
      clientRole: 'ภารกิจลับสูงสุดหลังจบเนื้อเรื่องหลัก (Post-Game B6F)',
      unlock: { minFloor: 5, reqBoss: 'b5_boss', unlockHint: 'ปลดล็อกหลังพิชิตมังกรเงา มาลาคอร์ (จบเนื้อเรื่องหลัก B5F)' },
      story: '“หลังจากมาลาคอร์สิ้นชีพ บันไดศิลาแห่งรอยแยกมุมตะวันออกเฉียงเหนือชั้น B5F (พิกัด 23,2) ได้เปิดออกสู่ [ชั้น B6F: ห้วงเหวอนันตกาล]! สัมผัสเวทชี้ว่าต้นตอแห่งรอยแยกมิติคือ [อาร์คอนผู้กลืนกินดารา] จงลงไปกวาดล้างจอมอสูรเฝ้าห้วงลึกและโค่นล้มอาร์คอนเพื่อปิดรอยแยกชั่วนิรันดร์!”',
      objectives: [
        { id: 'kill_b6_fiends', type: 'kill', monsterIds: ['balrog_fiend', 'wyvern_drake'], target: 6, label: 'ปราบจอมอสูรเพลิงหรือไวเวิร์นในห้วงลึก (B5F/B6F)' },
        { id: 'kill_archon', type: 'kill', monsterIds: ['boss_abyss_archon'], target: 1, label: 'พิชิตบอสลับ จอมราชันย์สุญญตา อาร์คอน (B6F)' }
      ],
      completionText: '“เหลือเชื่อที่สุดในประวัติศาสตร์! แม้แต่จอมราชันย์แห่งสุญญตาก็ไม่อาจต้านทานคมดาบและมนตราของพวกท่านได้ นามของปาร์ตี้พวกท่านจะถูกจารึกเป็นตำนานนิรันดร์แห่งอัลเดนการ์ด!”',
      reward: { gold: 5000, exp: 3200, items: ['royal_ether', 'party_salve'], bagSlots: 6 }
    }
  ],

  // ==========================================================================
  // ACHIEVEMENTS & MILESTONE CHALLENGES (18 Challenges across 5 Categories)
  // ==========================================================================
  achievements: [
    {
      id: 'ach_kill_25',
      category: 'combat',
      categoryLabel: '⚔️ นักล่าอสูร',
      icon: '🗡️',
      title: 'คมดาบแรกแห่งสุสาน',
      desc: 'กำจัดมอนสเตอร์ในเขาวงกตสะสมครบ 25 ตัว',
      statKey: 'monstersKilled',
      target: 25,
      badgeTitle: 'ฉายาเกียรติยศ: นักรบผู้ก้าวพ้นความกลัว'
    },
    {
      id: 'ach_kill_100',
      category: 'combat',
      categoryLabel: '⚔️ นักล่าอสูร',
      icon: '⚔️',
      title: 'เพชฌฆาตผู้พิทักษ์ร้อยศพ',
      desc: 'กำจัดมอนสเตอร์ในเขาวงกตสะสมครบ 100 ตัว',
      statKey: 'monstersKilled',
      target: 100,
      reward: { gold: 500, exp: 250, items: ['medal_of_valor'] }
    },
    {
      id: 'ach_kill_350',
      category: 'combat',
      categoryLabel: '⚔️ นักล่าอสูร',
      icon: '🔥',
      title: 'ขุนพลสยบทัพอเวจี',
      desc: 'กำจัดมอนสเตอร์ในเขาวงกตสะสมครบ 350 ตัว',
      statKey: 'monstersKilled',
      target: 350,
      badgeTitle: 'ฉายาเกียรติยศ: จอมทัพเขี้ยวเหล็กไหล'
    },
    {
      id: 'ach_kill_1000',
      category: 'combat',
      categoryLabel: '⚔️ นักล่าอสูร',
      icon: '👑',
      title: 'มหาตำนานผู้สังหารพันอสูร',
      desc: 'กำจัดมอนสเตอร์ในเขาวงกตสะสมครบ 1,000 ตัว',
      statKey: 'monstersKilled',
      target: 1000,
      reward: { gold: 3500, exp: 1800, items: ['royal_ether', 'royal_ether'] }
    },
    {
      id: 'ach_collect_15',
      category: 'treasure',
      categoryLabel: '💎 นักล่าสมบัติ',
      icon: '🎒',
      title: 'นักสะสมสมบัติฝึกหัด',
      desc: 'เก็บรวบรวมไอเทมจากการสำรวจและหีบสมบัติครบ 15 ชิ้น',
      statKey: 'itemsCollected',
      target: 15,
      reward: { gold: 200, exp: 80, items: ['hi_potion', 'hi_potion'] }
    },
    {
      id: 'ach_collect_50',
      category: 'treasure',
      categoryLabel: '💎 นักล่าสมบัติ',
      icon: '💎',
      title: 'คลังแสงเคลื่อนที่แห่งวงกต',
      desc: 'เก็บรวบรวมไอเทมจากการสำรวจและหีบสมบัติครบ 50 ชิ้น',
      statKey: 'itemsCollected',
      target: 50,
      reward: { gold: 850, exp: 400, items: ['royal_ether'] }
    },
    {
      id: 'ach_disarm_15',
      category: 'treasure',
      categoryLabel: '💎 นักล่าสมบัติ',
      icon: '🔓',
      title: 'หัตถ์เทวะไร้รอยขีดข่วน',
      desc: 'ปลดกลไกหีบสมบัติหรือกับดักพื้นสำเร็จอย่างปลอดภัยครบ 15 ครั้ง',
      statKey: 'trapsDisarmed',
      target: 15,
      reward: { gold: 450, exp: 220, items: ['ether_dew'] }
    },
    {
      id: 'ach_identify_10',
      category: 'treasure',
      categoryLabel: '💎 นักล่าสมบัติ',
      icon: '🔮',
      title: 'เนตรส่องศาสตราลี้ลับ',
      desc: 'ประเมินค่าไอเทมปริศนา (?) สำเร็จครบ 10 ชิ้น',
      statKey: 'itemsIdentified',
      target: 10,
      badgeTitle: 'ฉายาเกียรติยศ: ปราชญ์ผู้หยั่งรู้รูนโบราณ'
    },
    {
      id: 'ach_sell_1000',
      category: 'commerce',
      categoryLabel: '💰 การค้ามั่งคั่ง',
      icon: '⚖️',
      title: 'คู่ค้าคนสำคัญของกิลเบิร์ต',
      desc: 'ขายไอเทมรับเงินทองคำสะสมครบ 1,000 G',
      statKey: 'goldFromSales',
      target: 1000,
      reward: { gold: 250, exp: 100, items: ['warp_scroll', 'warp_scroll'] }
    },
    {
      id: 'ach_sell_5000',
      category: 'commerce',
      categoryLabel: '💰 การค้ามั่งคั่ง',
      icon: '💰',
      title: 'นายทุนใหญ่แห่งอัลเดนการ์ด',
      desc: 'ขายไอเทมรับเงินทองคำสะสมครบ 5,000 G',
      statKey: 'goldFromSales',
      target: 5000,
      reward: { gold: 1000, exp: 450, items: ['party_salve', 'party_salve'] }
    },
    {
      id: 'ach_secrets_5',
      category: 'explore',
      categoryLabel: '🧭 นักสำรวจวงกต',
      icon: '🧱',
      title: 'ผู้ล่วงรู้ความลับกำแพงศิลา',
      desc: 'ค้นพบประตูลับ (Secret Doors) ครบ 5 จุดในเขาวงกต',
      statKey: 'secretsFound',
      target: 5,
      reward: { gold: 600, exp: 350, items: ['mega_potion', 'mega_potion'] }
    },
    {
      id: 'ach_explore_300',
      category: 'explore',
      categoryLabel: '🧭 นักสำรวจวงกต',
      icon: '🗺️',
      title: 'นักทำแผนที่แห่งห้วงเหวมืด',
      desc: 'เดินสำรวจเปิดแผนที่เขาวงกตสะสมครบ 300 ช่อง',
      statKey: 'tilesExplored',
      target: 300,
      reward: { gold: 450, exp: 250, items: [] }
    },
    {
      id: 'ach_boss_all',
      category: 'explore',
      categoryLabel: '🧭 นักสำรวจวงกต',
      icon: '🐲',
      title: 'ผู้พิชิตห้าราชันย์ใต้พิภพ',
      desc: 'โค่นล้มบอสผู้เฝ้าชั้นครบทั้ง 5 ชั้นหลัก (B1F – B5F)',
      statKey: 'bossesKilled',
      target: 5,
      reward: { gold: 2500, exp: 1500, items: ['party_salve'] }
    },
    {
      id: 'ach_abyss_archon',
      category: 'explore',
      categoryLabel: '🧭 นักสำรวจวงกต',
      icon: '🌌',
      title: 'ผู้สยบจอมราชันย์สุญญตา (B6F)',
      desc: 'พิชิตบอสลับ จอมราชันย์สุญญตา อาร์คอน ณ ห้วงเหวอนันตกาล ชั้น B6F',
      statKey: 'secretBossCleared',
      target: 1,
      badgeTitle: 'ฉายาเกียรติยศ: ผู้ก้าวข้ามอนันตกาล',
      reward: { gold: 4000, exp: 2500, items: ['royal_ether', 'party_salve'] }
    },
    {
      id: 'ach_quest_4',
      category: 'mastery',
      categoryLabel: '🏆 เกียรติยศสูงสุด',
      icon: '🤝',
      title: 'ที่พึ่งพิงของชาวอัลเดนการ์ด',
      desc: 'ทำภารกิจย่อย (Side Quests) ช่วยเหลือชาวเมืองสำเร็จครบ 4 ภารกิจ',
      statKey: 'questsCompleted',
      target: 4,
      reward: { gold: 500, exp: 300, items: ['ether_dew', 'ether_dew'] }
    },
    {
      id: 'ach_quest_all',
      category: 'mastery',
      categoryLabel: '🏆 เกียรติยศสูงสุด',
      icon: '🌟',
      title: 'วีรบุรุษผู้กอบกู้ทุกคำร้อง',
      desc: 'ทำภารกิจย่อย (Side Quests) สำเร็จครบ 10 ภารกิจ',
      statKey: 'questsCompleted',
      target: 10,
      reward: { gold: 2000, exp: 1200, items: ['royal_ether', 'royal_ether'] }
    },
    {
      id: 'ach_ironman_clear',
      category: 'mastery',
      categoryLabel: '🏆 เกียรติยศสูงสุด',
      icon: '💀',
      title: 'ผู้พิชิตไร้พ่ายโหมด Ironman',
      desc: 'โค่นล้มมังกรเงามาลาคอร์และจบเนื้อเรื่องหลักภายใต้กฎโหมดผู้กล้าเหล็กกล้า (Ironman)',
      statKey: 'ironmanCleared',
      target: 1,
      badgeTitle: 'ฉายาเกียรติยศ: ตำนานเหล็กกล้าไร้ชีพดับ',
      reward: { gold: 5000, exp: 3000, items: ['crown_of_mastery'] }
    },
    {
      id: 'ach_mastery_12',
      category: 'mastery',
      categoryLabel: '🏆 เกียรติยศสูงสุด',
      icon: '🏆',
      title: 'ปราชญ์ตำนานแห่งดาบและมนตรา',
      desc: 'ปลดล็อกความสำเร็จรายการอื่นครบ 12 รายการ เพื่อรับตราเกียรติยศสูงสุด!',
      statKey: 'unlockedOtherCount',
      target: 12,
      reward: { gold: 3000, exp: 1500, items: ['crown_of_mastery'] }
    }
  ],

  unidentifiedItemIcon: 'assets/items/unidentified.png'
};

for (const [itemId, itemDef] of Object.entries(window.GAME_DATA.items)) {
  if (!itemDef.icon) itemDef.icon = `assets/items/${itemId}.png`;
}
