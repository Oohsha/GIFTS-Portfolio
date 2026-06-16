/*
  NEON_REVENANT
  Phaser.js 기반 네온 픽셀 액션 게임
  이미지 파일 없이 코드로 픽셀 스프라이트와 전투 이펙트를 생성합니다.
*/

(() => {
  'use strict';

  const GAME_WIDTH = 1280;
  const GAME_HEIGHT = 720;
  const SAVE_KEY = 'NEON_REVENANT_SAVE_V1';

  const COLORS = {
    bg: 0x020617,
    panel: 0x06111d,
    cyan: 0x06b6d4,
    cyanSoft: 0x67e8f9,
    green: 0x22c55e,
    greenSoft: 0x86efac,
    pink: 0xd946ef,
    yellow: 0xfacc15,
    red: 0xfb7185,
    white: 0xeffcff,
    muted: 0x94a3b8,
    deep: 0x05070a,
    purple: 0x8b5cf6
  };

  const LEVELS = [
    {
      id: 'login-gate',
      name: 'LOGIN_GATE',
      subtitle: '튜토리얼 구역 / 인증 잔해',
      width: 2600,
      spawn: { x: 140, y: 500 },
      colorA: 0x06b6d4,
      colorB: 0x22c55e,
      objective: '패링과 공격으로 Auth_Bug를 정리하고 오른쪽 포탈로 이동하세요.',
      platforms: [
        [0, 650, 2600, 70], [300, 540, 240, 28], [650, 470, 260, 28], [1040, 565, 230, 28],
        [1420, 500, 280, 28], [1820, 430, 280, 28], [2160, 560, 250, 28]
      ],
      decorations: [
        [200, 585, 120, 160, 'LOGIN'], [760, 395, 170, 220, 'AUTH'], [1500, 425, 170, 190, 'TOKEN'], [2200, 484, 180, 130, 'PORTAL']
      ],
      enemies: [
        { type: 'bug', x: 520, y: 480 },
        { type: 'drone', x: 890, y: 420 },
        { type: 'bug', x: 1250, y: 510 },
        { type: 'sentinel', x: 1720, y: 440 },
        { type: 'drone', x: 2060, y: 360 }
      ],
      logs: [
        'SYSTEM: 버려진 프로젝트 슬롯에 접근했습니다.',
        'GUIDE: K 키는 패링입니다. 붉은 링이 뜰 때 맞춰 누르세요.',
        'GUIDE: J 키로 공격하고 SHIFT로 짧게 대시할 수 있습니다.',
        'TRACE: 첫 번째 포탈이 열렸습니다.'
      ]
    },
    {
      id: 'cache-alley',
      name: 'CACHE_ALLEY',
      subtitle: '기억 조각 골목 / 데이터 잔류 구역',
      width: 3200,
      spawn: { x: 120, y: 500 },
      colorA: 0xd946ef,
      colorB: 0x06b6d4,
      objective: 'Cache_Worm과 Popup_Drone을 돌파하고 Memory_Dump로 향하세요.',
      platforms: [
        [0, 650, 3200, 70], [360, 560, 250, 28], [770, 475, 280, 28], [1120, 390, 230, 28],
        [1500, 520, 300, 28], [1980, 465, 240, 28], [2350, 560, 290, 28], [2760, 470, 250, 28]
      ],
      decorations: [
        [190, 570, 140, 150, 'CACHE'], [840, 398, 170, 210, 'DUMP'], [1540, 445, 220, 180, '404'], [2300, 485, 180, 140, 'POPUP'], [2860, 394, 180, 220, 'EXIT']
      ],
      enemies: [
        { type: 'worm', x: 480, y: 510 },
        { type: 'drone', x: 900, y: 420 },
        { type: 'bug', x: 1320, y: 550 },
        { type: 'sentinel', x: 1680, y: 465 },
        { type: 'worm', x: 2150, y: 415 },
        { type: 'drone', x: 2470, y: 510 },
        { type: 'sentinel', x: 2880, y: 420 }
      ],
      logs: [
        'CACHE: 오래된 실행 기록이 적으로 재구성되었습니다.',
        'SIGNAL: 대시 후 공격하면 짧은 히트스톱이 발생합니다.',
        'SKILL: 1/2/3/L 키로 스킬을 사용할 수 있습니다.',
        'TRACE: ROOT_CORE 접근 권한이 일부 복구되었습니다.'
      ]
    },
    {
      id: 'root-core',
      name: 'ROOT_CORE',
      subtitle: '최종 코어 / 처리되지 못한 예외',
      width: 2300,
      spawn: { x: 160, y: 500 },
      colorA: 0xfb7185,
      colorB: 0xd946ef,
      objective: 'UNHANDLED_EXCEPTION을 패링하고 코어를 복구하세요.',
      platforms: [
        [0, 650, 2300, 70], [360, 540, 240, 28], [760, 470, 250, 28], [1160, 540, 250, 28], [1550, 460, 280, 28], [1900, 560, 240, 28]
      ],
      decorations: [
        [260, 555, 160, 170, 'ROOT'], [800, 394, 200, 230, 'CORE'], [1350, 470, 220, 150, 'ERROR'], [1840, 480, 220, 150, 'NULL']
      ],
      enemies: [
        { type: 'sentinel', x: 540, y: 490 },
        { type: 'drone', x: 940, y: 420 },
        { type: 'worm', x: 1260, y: 500 },
        { type: 'boss', x: 1840, y: 400 }
      ],
      logs: [
        'ROOT: 코어 표면에서 처리되지 못한 예외가 감지되었습니다.',
        'WARNING: 최종 보스는 UI를 고장내는 패턴을 사용합니다.',
        'SYSTEM: 패링 성공 시 보스의 실드가 빠르게 감소합니다.',
        'FINAL: 복구 시퀀스를 끝까지 유지하세요.'
      ]
    }
  ];

  const ENEMY_META = {
    bug: {
      name: 'AUTH_BUG', hp: 35, speed: 80, damage: 9, cooldown: 1450, range: 58, score: 12,
      texture: 'enemy-bug', tint: COLORS.green, knock: 220, jumpy: false
    },
    worm: {
      name: 'CACHE_WORM', hp: 46, speed: 112, damage: 12, cooldown: 1260, range: 62, score: 18,
      texture: 'enemy-worm', tint: COLORS.pink, knock: 250, jumpy: true
    },
    drone: {
      name: 'POPUP_DRONE', hp: 32, speed: 82, damage: 12, cooldown: 1720, range: 460, score: 15,
      texture: 'enemy-drone', tint: COLORS.cyan, knock: 190, flying: true
    },
    sentinel: {
      name: 'FIREWALL_SENTINEL', hp: 70, speed: 55, damage: 16, cooldown: 1850, range: 74, score: 28,
      texture: 'enemy-sentinel', tint: COLORS.yellow, knock: 170, shielded: true
    },
    boss: {
      name: 'UNHANDLED_EXCEPTION', hp: 260, speed: 22, damage: 20, cooldown: 1100, range: 260, score: 140,
      texture: 'boss-core', tint: COLORS.red, knock: 80, boss: true, flying: true
    }
  };

  const STORY_LINES = [
    '[BOOT] project_slot:new_game detected.',
    '[ERROR] 새 파일 안쪽에서 알 수 없는 실행 신호가 발생했습니다.',
    '[TRACE] 당신은 버려진 코드 조각에서 깨어난 NEON_REVENANT입니다.',
    '[MISSION] 손상된 구역을 돌파하고 ROOT_CORE의 예외를 처리하세요.',
    '[CONTROL] J 공격 / K 패링 / L 스킬 / SHIFT 대시.'
  ];

  const DEFAULT_SAVE = {
    unlockedLevel: 0,
    fragments: 0,
    bestTime: null,
    clears: 0,
    totalParries: 0,
    totalDeaths: 0,
    lastLevel: 0,
    upgrades: {
      hp: 0,
      energy: 0,
      parry: 0,
      damage: 0
    }
  };

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return structuredClone(DEFAULT_SAVE);
      return { ...structuredClone(DEFAULT_SAVE), ...JSON.parse(raw) };
    } catch (error) {
      console.warn('save load failed', error);
      return structuredClone(DEFAULT_SAVE);
    }
  }

  function saveGame(data) {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch (error) {
      console.warn('save failed', error);
    }
  }

  function destroySafe(obj) {
    if (!obj || obj.__destroyed) return;
    obj.__destroyed = true;
    try {
      if (obj.destroy) obj.destroy();
    } catch (error) {
      console.warn('destroy failed', error);
    }
  }

  function updateExternalLog(lines) {
    const box = document.getElementById('external-log');
    if (!box) return;
    const safeLines = lines.slice(-7);
    box.innerHTML = '<p class="eyebrow">LIVE_LOG</p>' + safeLines.map(line => `<div class="log-line">&gt; ${line}</div>`).join('');
  }

  function drawPixelTexture(scene, key, grid, palette, scale = 4) {
    const width = grid[0].length * scale;
    const height = grid.length * scale;
    const canvasTexture = scene.textures.createCanvas(key, width, height);
    const ctx = canvasTexture.getContext();
    ctx.imageSmoothingEnabled = false;
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < grid[y].length; x++) {
        const code = grid[y][x];
        if (code === '.' || code === ' ') continue;
        ctx.fillStyle = palette[code] || '#ffffff';
        ctx.fillRect(x * scale, y * scale, scale, scale);
      }
    }
    canvasTexture.refresh();
  }

  function generateTextures(scene) {
    const playerPalette = {
      A: '#06b6d4', B: '#67e8f9', C: '#22c55e', D: '#d946ef', E: '#effcff', F: '#0f172a'
    };

    drawPixelTexture(scene, 'player-idle', [
      '....BB....',
      '...BBBB...',
      '..BEEEEB..',
      '..BECCE...',
      '..BEEEEB..',
      '...BCCB...',
      '..ABBBBA..',
      '.AABBBBAA.',
      '.AA.BB.AA.',
      '....DD....',
      '...D..D...',
      '..DD..DD..'
    ], playerPalette, 4);

    drawPixelTexture(scene, 'player-run-1', [
      '....BB....',
      '...BBBB...',
      '..BEEEEB..',
      '..BECCE...',
      '..BEEEEB..',
      '...BCCB...',
      '..ABBBBA..',
      '.AABBBBA..',
      '..A.BB.AA.',
      '...DDD....',
      '..DD..D...',
      '.DD....D..'
    ], playerPalette, 4);

    drawPixelTexture(scene, 'player-run-2', [
      '....BB....',
      '...BBBB...',
      '..BEEEEB..',
      '..BECCE...',
      '..BEEEEB..',
      '...BCCB...',
      '..ABBBBA..',
      '..ABBBBAA.',
      '.AA.BB.A..',
      '....DDD...',
      '...D..DD..',
      '..D....DD.'
    ], playerPalette, 4);

    drawPixelTexture(scene, 'player-attack', [
      '....BB....',
      '...BBBB...',
      '..BEEEEB..',
      '..BECCE...',
      '..BEEEEB..',
      '...BCCB...',
      '..ABBBBBD.',
      '.AABBBBDD.',
      '.AA.BB.DD.',
      '....DD....',
      '...D..D...',
      '..DD..DD..'
    ], playerPalette, 4);

    drawPixelTexture(scene, 'enemy-bug', [
      '..GGGG..',
      '.GEEEEG.',
      'GEPPEEGG',
      'GEEEEEEG',
      '.GGGGGG.',
      'G.G..G.G',
      'G......G'
    ], { G: '#22c55e', E: '#111827', P: '#d946ef' }, 4);

    drawPixelTexture(scene, 'enemy-worm', [
      '..PPPP....',
      '.PWWWWP...',
      'PWPWWPWP..',
      'PWWWWWWP..',
      '.PPPPPPP..',
      '..P..P.PP.',
      '.PP..PP.PP'
    ], { P: '#d946ef', W: '#effcff' }, 4);

    drawPixelTexture(scene, 'enemy-drone', [
      '...CCCC...',
      '..CWWWWC..',
      '.CCWPPWCC.',
      'C.CWWWWC.C',
      '..CCCCCC..',
      '...C..C...',
      '..C....C..'
    ], { C: '#06b6d4', W: '#effcff', P: '#fb7185' }, 4);

    drawPixelTexture(scene, 'enemy-sentinel', [
      '..YYYYYY..',
      '.YWWWWWWY.',
      'YWWYWWYWWY',
      'YWWWWWWWWY',
      '.YYYYYYYY.',
      '..Y.YY.Y..',
      '..Y.YY.Y..',
      '.YY....YY.'
    ], { Y: '#facc15', W: '#111827' }, 4);

    drawPixelTexture(scene, 'boss-core', [
      '....RRRRRR....',
      '..RRPPPPPPPRR..',
      '.RPPWWPPWWPPR.',
      'RPPWPPRRPPWPPR',
      'RPPWWPPPPWWPPR',
      'RPPPPPRRPPPPPR',
      '.RPPPPWWPPPPR.',
      '..RRPPPPPPPRR..',
      '....RRRRRR....',
      '..R..R..R..R..',
      '.R....RR....R.'
    ], { R: '#fb7185', P: '#d946ef', W: '#effcff' }, 4);

    const graphics = scene.add.graphics();
    graphics.clear();
    graphics.fillStyle(COLORS.cyan, 1);
    graphics.fillRect(0, 0, 14, 3);
    graphics.fillStyle(COLORS.white, 1);
    graphics.fillRect(8, 0, 18, 3);
    graphics.generateTexture('slash-line', 32, 12);

    graphics.clear();
    graphics.fillStyle(COLORS.green, 1);
    graphics.fillCircle(8, 8, 8);
    graphics.generateTexture('particle-green', 16, 16);

    graphics.clear();
    graphics.fillStyle(COLORS.cyan, 1);
    graphics.fillCircle(6, 6, 6);
    graphics.generateTexture('particle-cyan', 12, 12);

    graphics.clear();
    graphics.fillStyle(COLORS.red, 1);
    graphics.fillCircle(5, 5, 5);
    graphics.generateTexture('particle-red', 10, 10);

    graphics.clear();
    graphics.lineStyle(2, COLORS.cyan, 1);
    graphics.strokeCircle(32, 32, 28);
    graphics.lineStyle(1, COLORS.green, 1);
    graphics.strokeCircle(32, 32, 18);
    graphics.generateTexture('parry-ring', 64, 64);

    graphics.clear();
    graphics.fillStyle(COLORS.pink, 1);
    graphics.fillTriangle(0, 12, 30, 0, 30, 24);
    graphics.generateTexture('enemy-shot', 32, 24);

    graphics.destroy();
  }

  class BootScene extends Phaser.Scene {
    constructor() { super('BootScene'); }
    create() {
      generateTextures(this);
      this.registry.set('save', loadSave());
      this.scene.start('MenuScene');
    }
  }

  class MenuScene extends Phaser.Scene {
    constructor() { super('MenuScene'); }

    create() {
      this.save = this.registry.get('save') || loadSave();
      this.cameras.main.setBackgroundColor('#020617');
      this.createBackground();
      this.add.text(70, 64, 'PROJECT_SLOT / CYBER_PIXEL_ACTION', this.mono(16, COLORS.green)).setAlpha(0.85);
      this.title = this.add.text(70, 118, 'NEON_REVENANT', this.mono(74, COLORS.white, true))
        .setShadow(0, 0, '#06b6d4', 20, true, true);
      this.add.text(76, 205, '버려진 프로젝트 슬롯에서 깨어난 데이터 망령', this.mono(20, COLORS.cyanSoft));

      const menuItems = [
        { label: '[ NEW RUN ]', action: () => this.newRun() },
        { label: '[ CONTINUE ]', action: () => this.continueRun() },
        { label: '[ ARCHIVE ]', action: () => this.openArchive() },
        { label: '[ RESET SAVE ]', action: () => this.resetSave() }
      ];

      this.buttons = menuItems.map((item, index) => this.createButton(84, 302 + index * 74, item.label, item.action));

      this.add.text(70, 642, 'ENTER: START  /  MOUSE: SELECT  /  F: FULLSCREEN', this.mono(16, COLORS.muted));
      this.input.keyboard.once('keydown-ENTER', () => this.newRun());
      this.input.keyboard.on('keydown-F', () => this.scale.toggleFullscreen());
      updateExternalLog(['menu_loaded', 'generated_sprites_ready', 'phaser_core_online']);
    }

    mono(size, color, bold = false) {
      return {
        fontFamily: 'Courier Prime, monospace',
        fontSize: `${size}px`,
        color: Phaser.Display.Color.IntegerToColor(color).rgba,
        fontStyle: bold ? 'bold' : 'normal'
      };
    }

    createBackground() {
      const g = this.add.graphics();
      g.lineStyle(1, COLORS.cyan, 0.12);
      for (let x = 0; x < GAME_WIDTH; x += 40) g.lineBetween(x, 0, x, GAME_HEIGHT);
      for (let y = 0; y < GAME_HEIGHT; y += 40) g.lineBetween(0, y, GAME_WIDTH, y);
      for (let i = 0; i < 90; i++) {
        const x = randInt(0, GAME_WIDTH);
        const y = randInt(0, GAME_HEIGHT);
        const color = Phaser.Utils.Array.GetRandom([COLORS.cyan, COLORS.green, COLORS.pink]);
        const dot = this.add.rectangle(x, y, randInt(2, 6), randInt(2, 6), color, Phaser.Math.FloatBetween(0.2, 0.8));
        this.tweens.add({ targets: dot, alpha: 0.05, duration: randInt(700, 1800), yoyo: true, repeat: -1 });
      }
      const bars = this.add.graphics();
      bars.lineStyle(2, COLORS.green, 0.28);
      bars.strokeRect(40, 40, GAME_WIDTH - 80, GAME_HEIGHT - 80);
      bars.lineStyle(1, COLORS.pink, 0.22);
      bars.strokeRect(54, 54, GAME_WIDTH - 108, GAME_HEIGHT - 108);
    }

    createButton(x, y, label, action) {
      const box = this.add.rectangle(x, y, 360, 52, 0x020617, 0.78).setOrigin(0, 0.5);
      box.setStrokeStyle(1, COLORS.cyan, 0.44);
      const text = this.add.text(x + 24, y - 14, label, this.mono(24, COLORS.white, true));
      const zone = this.add.zone(x, y, 360, 58).setOrigin(0, 0.5).setInteractive({ useHandCursor: true });
      zone.on('pointerover', () => {
        box.setStrokeStyle(2, COLORS.green, 0.9);
        text.setColor('#86efac');
        this.tweens.add({ targets: box, x: x + 8, duration: 90, yoyo: true });
      });
      zone.on('pointerout', () => {
        box.setStrokeStyle(1, COLORS.cyan, 0.44);
        text.setColor('#effcff');
      });
      zone.on('pointerdown', action);
      return { box, text, zone };
    }

    newRun() {
      this.registry.set('levelIndex', 0);
      this.scene.start('StoryScene', { mode: 'intro' });
    }

    continueRun() {
      const index = clamp(this.save.lastLevel || this.save.unlockedLevel || 0, 0, LEVELS.length - 1);
      this.registry.set('levelIndex', index);
      this.scene.start('MapScene');
    }

    openArchive() {
      this.scene.start('ArchiveScene');
    }

    resetSave() {
      localStorage.removeItem(SAVE_KEY);
      this.registry.set('save', loadSave());
      updateExternalLog(['save_reset', 'localStorage cleared', 'reload archive to confirm']);
      this.scene.restart();
    }
  }

  class ArchiveScene extends Phaser.Scene {
    constructor() { super('ArchiveScene'); }
    create() {
      this.save = this.registry.get('save') || loadSave();
      this.cameras.main.setBackgroundColor('#020617');
      this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, COLORS.deep).setOrigin(0);
      this.drawFrame();
      this.add.text(80, 70, 'ARCHIVE_LOG', this.mono(54, COLORS.white, true)).setShadow(0, 0, '#06b6d4', 20);
      const lines = [
        `clears: ${this.save.clears}`,
        `fragments: ${this.save.fragments}`,
        `total_parries: ${this.save.totalParries}`,
        `total_deaths: ${this.save.totalDeaths}`,
        `unlocked_level: ${LEVELS[this.save.unlockedLevel]?.name || 'LOGIN_GATE'}`,
        `upgrade_hp: ${this.save.upgrades.hp}`,
        `upgrade_energy: ${this.save.upgrades.energy}`,
        `upgrade_parry: ${this.save.upgrades.parry}`,
        `upgrade_damage: ${this.save.upgrades.damage}`
      ];
      lines.forEach((line, i) => this.add.text(94, 170 + i * 42, `> ${line}`, this.mono(23, i % 2 ? COLORS.cyanSoft : COLORS.greenSoft)));
      this.add.text(80, 640, '[ESC] BACK_TO_MENU', this.mono(20, COLORS.muted));
      this.input.keyboard.once('keydown-ESC', () => this.scene.start('MenuScene'));
      this.input.keyboard.once('keydown-ENTER', () => this.scene.start('MenuScene'));
      updateExternalLog(['archive_opened', `fragments=${this.save.fragments}`, `parries=${this.save.totalParries}`]);
    }
    mono(size, color, bold = false) {
      return { fontFamily: 'Courier Prime, monospace', fontSize: `${size}px`, color: Phaser.Display.Color.IntegerToColor(color).rgba, fontStyle: bold ? 'bold' : 'normal' };
    }
    drawFrame() {
      const g = this.add.graphics();
      g.lineStyle(1, COLORS.cyan, 0.4);
      g.strokeRect(50, 44, GAME_WIDTH - 100, GAME_HEIGHT - 88);
      g.lineStyle(1, COLORS.green, 0.22);
      for (let x = 70; x < GAME_WIDTH - 70; x += 34) g.lineBetween(x, 44, x, GAME_HEIGHT - 44);
      for (let y = 64; y < GAME_HEIGHT - 64; y += 34) g.lineBetween(50, y, GAME_WIDTH - 50, y);
    }
  }

  class StoryScene extends Phaser.Scene {
    constructor() { super('StoryScene'); }
    init(data) { this.mode = data.mode || 'intro'; }
    create() {
      this.cameras.main.setBackgroundColor('#020617');
      this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, COLORS.deep).setOrigin(0);
      this.drawTerminal();
      this.lineIndex = 0;
      this.currentText = this.add.text(100, 210, '', this.mono(24, COLORS.cyanSoft), { wordWrap: { width: 1080 } });
      this.hint = this.add.text(100, 610, 'ENTER / CLICK: NEXT', this.mono(18, COLORS.muted));
      this.printLine();
      this.input.on('pointerdown', () => this.next());
      this.input.keyboard.on('keydown-ENTER', () => this.next());
      updateExternalLog(['story_sequence_started', 'revenant_booting', 'press_enter_to_continue']);
    }
    mono(size, color, bold = false) {
      return { fontFamily: 'Courier Prime, monospace', fontSize: `${size}px`, color: Phaser.Display.Color.IntegerToColor(color).rgba, fontStyle: bold ? 'bold' : 'normal', lineSpacing: 8 };
    }
    drawTerminal() {
      const g = this.add.graphics();
      g.fillStyle(0x020617, 0.92);
      g.fillRect(70, 70, GAME_WIDTH - 140, GAME_HEIGHT - 140);
      g.lineStyle(1, COLORS.cyan, 0.5);
      g.strokeRect(70, 70, GAME_WIDTH - 140, GAME_HEIGHT - 140);
      g.lineStyle(1, COLORS.green, 0.22);
      g.strokeRect(86, 86, GAME_WIDTH - 172, GAME_HEIGHT - 172);
      this.add.text(100, 106, 'NEON_REVENANT / BOOT_LOG', this.mono(21, COLORS.green, true));
      this.add.text(100, 145, '------------------------------------------------------------', this.mono(18, COLORS.muted));
    }
    printLine() {
      const line = STORY_LINES[this.lineIndex] || '[READY]';
      this.currentText.setText('');
      let i = 0;
      this.time.removeAllEvents();
      this.time.addEvent({
        delay: 18,
        repeat: line.length - 1,
        callback: () => {
          this.currentText.setText(this.currentText.text + line[i]);
          i += 1;
        }
      });
    }
    next() {
      this.lineIndex += 1;
      if (this.lineIndex >= STORY_LINES.length) {
        this.scene.start('MapScene');
        return;
      }
      this.printLine();
    }
  }

  class MapScene extends Phaser.Scene {
    constructor() { super('MapScene'); }
    create() {
      this.save = this.registry.get('save') || loadSave();
      this.cameras.main.setBackgroundColor('#020617');
      this.createBackground();
      this.add.text(70, 58, 'NODE_MAP', this.mono(56, COLORS.white, true)).setShadow(0, 0, '#06b6d4', 18);
      this.add.text(74, 126, '복구할 구역을 선택하세요. 잠긴 노드는 이전 구역 클리어 후 열립니다.', this.mono(18, COLORS.cyanSoft));

      const points = [
        { x: 210, y: 360 }, { x: 550, y: 275 }, { x: 900, y: 395 }
      ];
      const g = this.add.graphics();
      g.lineStyle(3, COLORS.cyan, 0.36);
      g.beginPath();
      g.moveTo(points[0].x, points[0].y);
      g.lineTo(points[1].x, points[1].y);
      g.lineTo(points[2].x, points[2].y);
      g.strokePath();

      LEVELS.forEach((level, index) => {
        const unlocked = index <= this.save.unlockedLevel;
        const point = points[index];
        const node = this.add.container(point.x, point.y);
        const core = this.add.circle(0, 0, 48, unlocked ? level.colorA : 0x334155, unlocked ? 0.22 : 0.12)
          .setStrokeStyle(2, unlocked ? level.colorB : 0x64748b, unlocked ? 0.9 : 0.35);
        const label = this.add.text(-120, 70, `${unlocked ? 'OPEN' : 'LOCKED'} // ${level.name}`, this.mono(18, unlocked ? COLORS.white : COLORS.muted, true));
        const sub = this.add.text(-120, 100, level.subtitle, this.mono(14, unlocked ? COLORS.cyanSoft : COLORS.muted));
        node.add([core, label, sub]);
        if (unlocked) {
          core.setInteractive({ useHandCursor: true });
          core.on('pointerover', () => {
            this.tweens.add({ targets: node, scale: 1.06, duration: 120 });
            updateExternalLog([`node_hover: ${level.name}`, level.objective]);
          });
          core.on('pointerout', () => this.tweens.add({ targets: node, scale: 1, duration: 120 }));
          core.on('pointerdown', () => {
            this.registry.set('levelIndex', index);
            this.scene.start('GameScene');
          });
          this.tweens.add({ targets: core, alpha: 0.55, duration: 900 + index * 260, yoyo: true, repeat: -1 });
        }
      });

      this.add.text(70, 640, '[ESC] MENU  /  CLICK NODE TO ENTER', this.mono(18, COLORS.muted));
      this.input.keyboard.once('keydown-ESC', () => this.scene.start('MenuScene'));
      updateExternalLog(['map_ready', `unlocked=${LEVELS[this.save.unlockedLevel]?.name}`, 'select_node']);
    }
    mono(size, color, bold = false) { return { fontFamily: 'Courier Prime, monospace', fontSize: `${size}px`, color: Phaser.Display.Color.IntegerToColor(color).rgba, fontStyle: bold ? 'bold' : 'normal' }; }
    createBackground() {
      const g = this.add.graphics();
      g.lineStyle(1, COLORS.cyan, 0.1);
      for (let x = 0; x < GAME_WIDTH; x += 38) g.lineBetween(x, 0, x, GAME_HEIGHT);
      for (let y = 0; y < GAME_HEIGHT; y += 38) g.lineBetween(0, y, GAME_WIDTH, y);
      for (let i = 0; i < 45; i++) {
        const dot = this.add.circle(randInt(0, GAME_WIDTH), randInt(0, GAME_HEIGHT), randInt(1, 3), Phaser.Utils.Array.GetRandom([COLORS.cyan, COLORS.green, COLORS.pink]), 0.4);
        this.tweens.add({ targets: dot, alpha: 0.08, duration: randInt(400, 1300), yoyo: true, repeat: -1 });
      }
    }
  }

  class Player {
    constructor(scene, x, y) {
      this.scene = scene;
      this.sprite = scene.physics.add.sprite(x, y, 'player-idle');
      this.sprite.setCollideWorldBounds(true);
      this.sprite.body.setSize(26, 42).setOffset(7, 6);
      this.sprite.setMaxVelocity(520, 980);
      this.sprite.setDragX(1550);
      this.facing = 1;
      this.hpMax = 120 + (scene.save.upgrades.hp * 15);
      this.hp = this.hpMax;
      this.energyMax = 100 + (scene.save.upgrades.energy * 12);
      this.energy = this.energyMax * 0.72;
      this.combo = 0;
      this.comboExpire = 0;
      this.attackReady = 0;
      this.attackActive = false;
      this.attackId = 0;
      this.parryUntil = 0;
      this.parryCooldown = 0;
      this.dashCooldown = 0;
      this.invulnUntil = 0;
      this.rollbackHistory = [];
      this.dead = false;
      this.damageBonus = scene.save.upgrades.damage * 2;
      this.parryBonus = scene.save.upgrades.parry * 32;
      this.jumpCount = 0;
      this.maxJumps = 2;
      this.dashUntil = 0;

      this.weapon = scene.add.rectangle(x, y, 82, 56, COLORS.cyan, 0);
      scene.physics.add.existing(this.weapon);
      this.weapon.body.allowGravity = false;
      this.weapon.body.enable = false;

      this.parryRing = scene.add.image(x, y, 'parry-ring').setAlpha(0).setDepth(50);
      this.afterImages = [];
    }

    update(time, delta, keys) {
      if (this.dead) return;
      const sprite = this.sprite;
      const body = sprite.body;
      const onGround = body.blocked.down || body.touching.down;
      const moveLeft = keys.left.isDown || keys.a.isDown;
      const moveRight = keys.right.isDown || keys.d.isDown;
      const jumpPressed = Phaser.Input.Keyboard.JustDown(keys.up) || Phaser.Input.Keyboard.JustDown(keys.w) || Phaser.Input.Keyboard.JustDown(keys.space);
      const attackPressed = Phaser.Input.Keyboard.JustDown(keys.j);
      const parryPressed = Phaser.Input.Keyboard.JustDown(keys.k);
      const dashPressed = Phaser.Input.Keyboard.JustDown(keys.shift);
      const skillL = Phaser.Input.Keyboard.JustDown(keys.l);
      const skill1 = Phaser.Input.Keyboard.JustDown(keys.one);
      const skill2 = Phaser.Input.Keyboard.JustDown(keys.two);
      const skill3 = Phaser.Input.Keyboard.JustDown(keys.three);

      if (onGround && body.velocity.y >= -5) {
        this.jumpCount = 0;
      }

      const dashing = time < this.dashUntil;
      if (!dashing) {
        if (moveLeft) {
          body.setVelocityX(-265);
          this.facing = -1;
        } else if (moveRight) {
          body.setVelocityX(265);
          this.facing = 1;
        }
      } else {
        body.setVelocityX(this.facing * 720);
      }
      sprite.setFlipX(this.facing < 0);

      if (jumpPressed && this.jumpCount < this.maxJumps) {
        this.jumpCount += 1;
        body.setVelocityY(this.jumpCount === 1 ? -540 : -500);
        this.scene.emitSpark(sprite.x, sprite.y + 22, this.jumpCount === 2 ? COLORS.pink : COLORS.cyan, this.jumpCount === 2 ? 18 : 12);
        if (this.jumpCount === 2) this.scene.safeFloatingText(sprite.x, sprite.y - 50, 'DOUBLE_JUMP', COLORS.pink);
      }

      if (dashPressed && time > this.dashCooldown) {
        this.dash(time);
      }

      if (attackPressed) {
        this.attack(time);
      }

      if (parryPressed) {
        this.parry(time);
      }

      if (skill1) this.castTraceCut(time);
      if (skill2) this.castFirewall(time);
      if (skill3) this.castOverload(time);
      if (skillL) this.castRollback(time);

      if (time > this.comboExpire) this.combo = 0;
      this.weapon.x = sprite.x + this.facing * 48;
      this.weapon.y = sprite.y + 2;
      this.parryRing.setPosition(sprite.x, sprite.y);
      this.parryRing.setAlpha(time < this.parryUntil ? 0.78 : 0);
      this.parryRing.setRotation(time / 140);

      if (Math.abs(body.velocity.x) > 40 && onGround && !this.attackActive) {
        sprite.setTexture(Math.floor(time / 140) % 2 ? 'player-run-1' : 'player-run-2');
      } else if (!this.attackActive) {
        sprite.setTexture('player-idle');
      }

      this.energy = clamp(this.energy + delta * 0.006, 0, this.energyMax);
      this.recordRollback(time);
    }

    recordRollback(time) {
      if (!this.sprite.active) return;
      if (this.rollbackHistory.length === 0 || time - this.rollbackHistory[this.rollbackHistory.length - 1].time > 120) {
        this.rollbackHistory.push({ time, x: this.sprite.x, y: this.sprite.y, hp: this.hp, energy: this.energy });
        while (this.rollbackHistory.length > 30) this.rollbackHistory.shift();
      }
    }

    dash(time) {
      this.dashCooldown = time + 620;
      this.dashUntil = time + 170;
      this.invulnUntil = time + 180;
      this.sprite.body.setVelocityX(this.facing * 720);
      this.scene.cameras.main.shake(70, 0.004);
      this.scene.emitSpark(this.sprite.x, this.sprite.y, COLORS.cyan, 18);
      this.scene.addAfterImage(this.sprite, 0x06b6d4);
    }

    attack(time) {
      if (time < this.attackReady) return;
      this.combo = this.combo === 0 ? 1 : clamp(this.combo + 1, 1, 3);
      this.comboExpire = time + 620;
      this.attackReady = time + 230;
      this.attackActive = true;
      this.attackId += 1;
      this.sprite.setTexture('player-attack');
      this.weapon.body.enable = true;
      this.weapon.width = 84 + this.combo * 16;
      this.weapon.height = 48 + this.combo * 8;
      this.weapon.setPosition(this.sprite.x + this.facing * (50 + this.combo * 4), this.sprite.y + 2);
      this.scene.showSlash(this.sprite.x + this.facing * 56, this.sprite.y, this.facing, this.combo);
      this.scene.time.delayedCall(105, () => {
        this.weapon.body.enable = false;
        this.attackActive = false;
      });
      this.scene.time.delayedCall(140, () => {
        if (!this.dead) this.sprite.setTexture('player-idle');
      });
    }

    parry(time) {
      if (time < this.parryCooldown) return;
      const windowMs = 230 + this.parryBonus;
      this.parryUntil = time + windowMs;
      this.parryCooldown = time + 690;
      this.scene.emitRing(this.sprite.x, this.sprite.y, COLORS.green);
      this.scene.log('parry_window_open');
    }

    isParrying(time) {
      return time < this.parryUntil;
    }

    castTraceCut(time) {
      if (this.energy < 20) return this.scene.flashText('NO_ENERGY', COLORS.red);
      this.energy -= 20;
      this.invulnUntil = time + 220;
      this.sprite.x += this.facing * 170;
      this.sprite.body.setVelocityX(this.facing * 360);
      this.scene.emitSpark(this.sprite.x, this.sprite.y, COLORS.pink, 34);
      this.scene.damageEnemiesInCircle(this.sprite.x, this.sprite.y, 150, 24 + this.damageBonus, 'TRACE_CUT');
      this.scene.cameras.main.shake(120, 0.006);
    }

    castFirewall(time) {
      if (this.energy < 24) return this.scene.flashText('NO_ENERGY', COLORS.red);
      this.energy -= 24;
      this.invulnUntil = time + 1200;
      this.scene.emitRing(this.sprite.x, this.sprite.y, COLORS.cyan);
      this.scene.flashText('FIREWALL_ON', COLORS.cyan);
    }

    castOverload(time) {
      if (this.energy < 65) return this.scene.flashText('NO_ENERGY', COLORS.red);
      this.energy -= 65;
      this.scene.damageEnemiesInCircle(this.sprite.x, this.sprite.y, 280, 55 + this.damageBonus * 2, 'OVERLOAD');
      this.scene.cameras.main.flash(180, 217, 70, 239, false);
      this.scene.cameras.main.shake(240, 0.012);
      this.scene.emitSpark(this.sprite.x, this.sprite.y, COLORS.pink, 80);
      this.scene.flashText('OVERLOAD_RELEASED', COLORS.pink);
    }

    castRollback(time) {
      if (this.energy < 34) return this.scene.flashText('NO_ENERGY', COLORS.red);
      const target = this.rollbackHistory.find(entry => time - entry.time > 1700) || this.rollbackHistory[0];
      if (!target) return;
      this.energy -= 34;
      this.scene.emitSpark(this.sprite.x, this.sprite.y, COLORS.yellow, 26);
      this.sprite.setPosition(target.x, target.y);
      this.hp = clamp(target.hp + 12, 1, this.hpMax);
      this.scene.emitSpark(this.sprite.x, this.sprite.y, COLORS.green, 42);
      this.scene.cameras.main.flash(150, 250, 204, 21, false);
      this.scene.flashText('ROLLBACK_RESTORED', COLORS.yellow);
    }

    takeDamage(amount, sourceX, label = 'DAMAGE') {
      try {
        const now = this.scene.time.now;
        if (now < this.invulnUntil || this.dead || !this.sprite || !this.sprite.active) return false;
        this.hp -= amount;
        this.invulnUntil = now + 560;
        const knockDir = Number.isFinite(sourceX) && sourceX < this.sprite.x ? 1 : -1;
        if (this.sprite.body) {
          this.sprite.body.setVelocityX(knockDir * 260);
          this.sprite.body.setVelocityY(-190);
        }
        this.scene.safeCameraShake(180, 0.01);
        this.scene.safeEmitSpark(this.sprite.x, this.sprite.y, COLORS.red, 18);
        this.scene.safeFloatingText(this.sprite.x, this.sprite.y - 45, `-${amount} ${label}`, COLORS.red);
        if (this.hp <= 0) this.die();
        return true;
      } catch (error) {
        console.warn('player damage failed', error);
        this.scene.log(`damage_error: ${error.message}`);
        return false;
      }
    }

    heal(amount) {
      this.hp = clamp(this.hp + amount, 0, this.hpMax);
      this.scene.emitSpark(this.sprite.x, this.sprite.y, COLORS.green, 14);
    }

    die() {
      this.dead = true;
      this.sprite.setTint(0xfb7185);
      this.sprite.body.setVelocity(0, -260);
      this.scene.onPlayerDeath();
    }
  }

  class CyberEnemy extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, type) {
      const meta = ENEMY_META[type] || ENEMY_META.bug;
      super(scene, x, y, meta.texture);
      scene.add.existing(this);
      scene.physics.add.existing(this);
      this.type = type;
      this.meta = meta;
      this.name = meta.name;
      this.hpMax = meta.hp;
      this.hp = meta.hp;
      this.damage = meta.damage;
      this.score = meta.score;
      this.nextAttackAt = 0;
      this.telegraphing = false;
      this.telegraphEnd = 0;
      this.stunnedUntil = 0;
      this.dead = false;
      this.hitFlashUntil = 0;
      this.diveActive = false;
      this.diveEndAt = 0;
      this.diveRecoverUntil = 0;
      this.diveHitDone = false;
      this.body.setSize(this.width * 0.56, this.height * 0.72).setOffset(this.width * 0.22, this.height * 0.18);
      this.body.setCollideWorldBounds(true);
      if (meta.flying) {
        this.body.allowGravity = false;
        this.baseY = y;
      }
      this.setTint(meta.tint);
      this.setDepth(meta.boss ? 8 : 7);
      this.warning = scene.add.circle(x, y, meta.boss ? 74 : 38, COLORS.red, 0).setStrokeStyle(2, COLORS.red, 0).setDepth(20);
      this.hpBack = scene.add.rectangle(x, y - 42, meta.boss ? 120 : 54, 6, 0x020617, 0.8).setDepth(22).setStrokeStyle(1, COLORS.cyan, 0.35);
      this.hpBar = scene.add.rectangle(x, y - 42, meta.boss ? 116 : 50, 3, COLORS.red, 0.9).setDepth(23);
      if (meta.boss) this.setScale(1.65);
    }

    preUpdate(time, delta) {
      super.preUpdate(time, delta);
      if (this.dead) return;
      const scene = this.scene;
      const player = scene.player;
      if (!player || player.dead) return;
      this.updateUI(time);

      if (time < this.stunnedUntil) {
        if (this.diveActive) this.endDroneDive(time, true);
        this.body.setVelocityX(0);
        this.setTint(COLORS.cyanSoft);
        return;
      }

      if (this.type === 'drone' && this.diveActive) {
        this.updateDroneDive(time, player);
        return;
      }

      if (time > this.hitFlashUntil) this.setTint(this.meta.tint);
      const dx = player.sprite.x - this.x;
      const dy = player.sprite.y - this.y;
      const dist = Phaser.Math.Distance.Between(player.sprite.x, player.sprite.y, this.x, this.y);
      const dir = Math.sign(dx) || 1;
      this.setFlipX(dir < 0);

      if (this.meta.flying) {
        const recovering = this.type === 'drone' && time < this.diveRecoverUntil;
        const hoverY = recovering ? this.baseY : this.baseY + Math.sin(time / 360 + this.x * 0.01) * 18;
        const yDelta = hoverY - this.y;
        this.body.setVelocityY(clamp(yDelta * (recovering ? 9 : 5), recovering ? -260 : -90, recovering ? 260 : 90));
        if (recovering) {
          this.body.setVelocityX(0);
        } else if (Math.abs(dx) > 28 && dist > this.meta.range * 0.42) {
          this.body.setVelocityX(dir * this.meta.speed);
        } else {
          this.body.setVelocityX(0);
        }
      } else if (dist > this.meta.range * 0.65) {
        this.body.setVelocityX(dir * this.meta.speed);
      } else {
        this.body.setVelocityX(0);
      }

      if (this.meta.jumpy && this.body.blocked.down && Math.abs(dx) < 260 && Math.abs(dy) > 40 && Phaser.Math.Between(0, 100) < 2) {
        this.body.setVelocityY(-430);
      }

      if (this.meta.boss) {
        this.updateBossAI(time, player, dist);
      } else {
        this.updateNormalAI(time, player, dist);
      }
    }

    updateNormalAI(time, player, dist) {
      if (!this.telegraphing && dist < this.meta.range && time > this.nextAttackAt) {
        this.telegraphing = true;
        this.telegraphEnd = time + 520;
        this.warning.setAlpha(0.9);
        this.warning.setStrokeStyle(2, COLORS.red, 0.9);
        this.scene.log(`${this.name}: attack_telegraph`);
      }
      if (this.telegraphing) {
        const scale = 1 + Math.sin(time / 60) * 0.12;
        this.warning.setScale(scale);
        if (time >= this.telegraphEnd) {
          this.telegraphing = false;
          this.warning.setAlpha(0);
          this.performAttack(player);
          this.nextAttackAt = time + this.meta.cooldown;
        }
      }
    }

    updateBossAI(time, player, dist) {
      if (!this.telegraphing && time > this.nextAttackAt) {
        this.telegraphing = true;
        this.telegraphEnd = time + 680;
        this.warning.setAlpha(0.96).setStrokeStyle(3, COLORS.red, 0.95);
        this.scene.log('UNHANDLED_EXCEPTION: pattern_loading');
      }
      if (this.telegraphing) {
        this.warning.setScale(1 + Math.sin(time / 40) * 0.16);
        this.angle = Math.sin(time / 90) * 2;
        if (time >= this.telegraphEnd) {
          this.telegraphing = false;
          this.warning.setAlpha(0);
          const choice = Phaser.Utils.Array.GetRandom(['burst', 'laser', 'summon']);
          if (choice === 'burst') this.performAttack(player, true);
          if (choice === 'laser') this.scene.spawnBossLaser(this.x, this.y, player.sprite.x, player.sprite.y);
          if (choice === 'summon') this.scene.spawnMiniBug(this.x + Phaser.Math.Between(-120, 120), this.y + 90);
          this.nextAttackAt = time + 980;
        }
      }
    }


    startDroneDive(player) {
      const scene = this.scene;
      if (!player || !player.sprite || !player.sprite.active) return;
      const targetX = player.sprite.x;
      const targetY = player.sprite.y - 8;
      const angle = Phaser.Math.Angle.Between(this.x, this.y, targetX, targetY);
      const speed = 560;
      this.diveActive = true;
      this.diveHitDone = false;
      this.diveEndAt = scene.time.now + 720;
      this.setTint(COLORS.cyanSoft);
      this.body.setVelocity(Math.cos(angle) * speed, Math.sin(angle) * speed);
      scene.safeAttackLine(this.x, this.y, targetX, targetY, COLORS.red, 360);
      scene.safeFloatingText(this.x, this.y - 48, 'DIVE_LOCK', COLORS.red);
      scene.log(`${this.name}: straight_dive_locked`);
    }

    updateDroneDive(time, player) {
      this.updateUI(time);
      this.warning.setAlpha(0.45 + Math.sin(time / 28) * 0.22).setStrokeStyle(2, COLORS.red, 0.72);
      this.angle = Math.sin(time / 35) * 5;

      if (!this.diveHitDone && player && player.sprite && player.sprite.active) {
        const hitDistance = Phaser.Math.Distance.Between(this.x, this.y, player.sprite.x, player.sprite.y);
        if (hitDistance < 46) {
          this.diveHitDone = true;
          try {
            if (player.isParrying(time)) {
              this.scene.safeFloatingText(this.x, this.y - 42, 'DIVE_PARRIED', COLORS.green);
              this.onParried(player);
            } else {
              player.takeDamage(this.damage, this.x, 'DRONE_DIVE');
              this.scene.safeEmitSpark(this.x, this.y, COLORS.red, 18);
              this.scene.safeCameraShake(120, 0.005);
            }
          } catch (error) {
            console.warn('drone dive guarded error', error);
            this.scene.log(`dive_error: ${error.message}`);
          }
          this.endDroneDive(time);
          return;
        }
      }

      if (time >= this.diveEndAt || this.y > GAME_HEIGHT - 64 || this.x < -80 || this.x > this.scene.level.width + 80) {
        this.endDroneDive(time);
      }
    }

    endDroneDive(time, parried = false) {
      if (this.dead) return;
      this.diveActive = false;
      this.diveRecoverUntil = time + (parried ? 760 : 620);
      this.warning.setAlpha(0);
      this.angle = 0;
      const yDelta = (this.baseY || this.y) - this.y;
      this.body.setVelocity(0, clamp(yDelta * 8, -280, 280));
    }

    performAttack(player, bossBurst = false) {
      const scene = this.scene;
      const now = scene.time.now;
      if (!player || !player.sprite || !player.sprite.active) return;
      scene.safeEmitRing(this.x, this.y, COLORS.red);

      if (this.type === 'drone') {
        this.startDroneDive(player);
        return;
      }

      if (this.type === 'sentinel') {
        scene.spawnSpreadProjectiles(this.x, this.y - 10, player.sprite.x, player.sprite.y, 3, 0.28, {
          damage: Math.ceil(this.damage * 0.72),
          label: 'FIREWALL_PACKET',
          speed: 330,
          owner: this
        });
        return;
      }

      if (this.meta.boss || bossBurst) {
        scene.spawnSpreadProjectiles(this.x, this.y, player.sprite.x, player.sprite.y, bossBurst ? 5 : 3, 0.38, {
          damage: Math.ceil(this.damage * 0.7),
          label: 'EXCEPTION_PACKET',
          speed: 390,
          owner: this
        });
        return;
      }

      const dist = Phaser.Math.Distance.Between(player.sprite.x, player.sprite.y, this.x, this.y);
      const hitRange = this.meta.range + 16;
      if (dist <= hitRange) {
        try {
          if (player.isParrying(now)) {
            this.onParried(player);
          } else {
            player.takeDamage(this.damage, this.x, this.name);
          }
        } catch (error) {
          console.warn('enemy melee attack failed', error);
          scene.log(`attack_error: ${error.message}`);
        }
      }
    }

    onParried(player) {
      this.stunnedUntil = this.scene.time.now + (this.meta.boss ? 520 : 900);
      const reflectDamage = this.meta.boss ? 34 : 24;
      this.takeDamage(reflectDamage, player.facing, true);
      player.energy = clamp(player.energy + 18, 0, player.energyMax);
      player.heal(this.meta.boss ? 3 : 5);
      this.scene.save.totalParries += 1;
      this.scene.registry.set('save', this.scene.save);
      this.scene.queueSave();
      this.scene.flashText('PARRY_SYNC', COLORS.green);
      this.scene.emitSpark(this.x, this.y, COLORS.green, 26);
      this.scene.cameras.main.shake(120, 0.006);
      this.scene.log(`${this.name}: packet_reflected`);
    }

    takeDamage(amount, dir = 1, parried = false) {
      if (this.dead) return;
      let final = amount;
      if (this.meta.shielded && !parried) final = Math.ceil(amount * 0.42);
      this.hp -= final;
      this.hitFlashUntil = this.scene.time.now + 120;
      this.setTint(0xffffff);
      this.body.setVelocityX(dir * this.meta.knock);
      if (!this.meta.flying) this.body.setVelocityY(-90);
      this.scene.emitSpark(this.x, this.y, parried ? COLORS.green : COLORS.cyan, parried ? 26 : 14);
      this.scene.floatingText(this.x, this.y - 45, `${final}`, parried ? COLORS.green : COLORS.cyan);
      if (this.hp <= 0) this.die();
    }

    updateUI(time) {
      this.warning.setPosition(this.x, this.y);
      this.hpBack.setPosition(this.x, this.y - (this.meta.boss ? 78 : 42));
      this.hpBar.setPosition(this.x, this.y - (this.meta.boss ? 78 : 42));
      const ratio = clamp(this.hp / this.hpMax, 0, 1);
      this.hpBar.width = (this.meta.boss ? 116 : 50) * ratio;
      this.hpBar.setFillStyle(ratio < 0.35 ? COLORS.red : this.meta.tint, 0.9);
    }

    die() {
      if (this.dead) return;
      this.dead = true;
      this.scene.onEnemyKilled(this);
      this.warning.destroy();
      this.hpBack.destroy();
      this.hpBar.destroy();
      this.scene.emitSpark(this.x, this.y, this.meta.tint, this.meta.boss ? 100 : 32);
      this.scene.tweens.add({
        targets: this,
        alpha: 0,
        scale: this.scale * 1.6,
        angle: 30,
        duration: 260,
        onComplete: () => this.destroy()
      });
    }
  }

  class GameScene extends Phaser.Scene {
    constructor() { super('GameScene'); }

    create() {
      this.save = this.registry.get('save') || loadSave();
      this.levelIndex = this.registry.get('levelIndex') || 0;
      this.level = LEVELS[this.levelIndex];
      this.logs = [];
      this.startedAt = this.time.now;
      this.completed = false;
      this.hitRegistry = new WeakSet();
      this.cameras.main.setBackgroundColor('#020617');
      this.physics.world.setBounds(0, 0, this.level.width, GAME_HEIGHT);

      this.createWorld();
      this.createProjectileSystem();
      this.createPlayer();
      this.createEnemies();
      this.createPortal();
      this.createHUD();
      this.createInputs();
      this.setupCollisions();
      this.cameras.main.startFollow(this.player.sprite, true, 0.08, 0.08);
      this.cameras.main.setBounds(0, 0, this.level.width, GAME_HEIGHT);
      this.showObjective();
      this.level.logs.forEach((line, idx) => this.time.delayedCall(700 + idx * 2200, () => this.log(line)));
      updateExternalLog([`entered_${this.level.name}`, this.level.objective]);
    }

    createWorld() {
      this.bgGroup = this.add.group();
      const back = this.add.graphics();
      back.fillGradientStyle(0x020617, 0x020617, 0x0b1020, 0x05070a, 1);
      back.fillRect(0, 0, this.level.width, GAME_HEIGHT);
      back.lineStyle(1, this.level.colorA, 0.1);
      for (let x = 0; x < this.level.width; x += 40) back.lineBetween(x, 0, x, GAME_HEIGHT);
      for (let y = 0; y < GAME_HEIGHT; y += 40) back.lineBetween(0, y, this.level.width, y);
      back.setScrollFactor(0.55, 0.2);

      for (let i = 0; i < this.level.width / 180; i++) {
        const x = i * 180 + randInt(0, 90);
        const h = randInt(120, 360);
        const y = 650 - h;
        const color = i % 3 === 0 ? this.level.colorA : i % 3 === 1 ? this.level.colorB : COLORS.panel;
        const tower = this.add.rectangle(x, y + h / 2, randInt(58, 120), h, color, 0.08).setStrokeStyle(1, color, 0.18).setScrollFactor(0.72);
        this.bgGroup.add(tower);
        const label = this.add.text(x - 34, y + 12, Phaser.Utils.Array.GetRandom(['SYS', 'NULL', 'PORT', 'LOG', 'RUN']), this.mono(12, COLORS.muted)).setScrollFactor(0.72).setAlpha(0.48);
        this.bgGroup.add(label);
      }

      this.level.decorations.forEach(([x, y, w, h, label]) => {
        const panel = this.add.rectangle(x, y, w, h, 0x020617, 0.66).setStrokeStyle(1, Phaser.Utils.Array.GetRandom([this.level.colorA, this.level.colorB]), 0.38);
        const t = this.add.text(x - w / 2 + 12, y - h / 2 + 12, label, this.mono(15, COLORS.cyanSoft, true)).setAlpha(0.8);
        const tiny = this.add.text(x - w / 2 + 12, y - h / 2 + 40, '0x' + randInt(1000, 9999).toString(16).toUpperCase(), this.mono(11, COLORS.greenSoft)).setAlpha(0.55);
        this.tweens.add({ targets: [panel, t, tiny], alpha: { from: 0.5, to: 0.95 }, duration: randInt(900, 1700), yoyo: true, repeat: -1 });
      });

      this.platforms = this.physics.add.staticGroup();
      this.level.platforms.forEach(([x, y, w, h]) => {
        const p = this.add.rectangle(x + w / 2, y + h / 2, w, h, 0x06111d, 0.96).setStrokeStyle(1, this.level.colorA, 0.45);
        this.physics.add.existing(p, true);
        this.platforms.add(p);
        const line = this.add.rectangle(x + w / 2, y + 3, w, 3, this.level.colorB, 0.88);
        this.tweens.add({ targets: line, alpha: 0.35, duration: 800, yoyo: true, repeat: -1 });
      });

      this.particlesGreen = this.add.particles(0, 0, 'particle-green', {
        lifespan: 420, speed: { min: 40, max: 190 }, scale: { start: 0.9, end: 0 }, emitting: false, blendMode: 'ADD'
      });
      this.particlesCyan = this.add.particles(0, 0, 'particle-cyan', {
        lifespan: 460, speed: { min: 60, max: 220 }, scale: { start: 1, end: 0 }, emitting: false, blendMode: 'ADD'
      });
      this.particlesRed = this.add.particles(0, 0, 'particle-red', {
        lifespan: 360, speed: { min: 60, max: 260 }, scale: { start: 1, end: 0 }, emitting: false, blendMode: 'ADD'
      });
    }

    createPlayer() {
      this.player = new Player(this, this.level.spawn.x, this.level.spawn.y);
    }

    createEnemies() {
      this.enemies = this.physics.add.group({ runChildUpdate: true });
      this.level.enemies.forEach(enemy => {
        const instance = new CyberEnemy(this, enemy.x, enemy.y, enemy.type);
        this.enemies.add(instance);
      });
    }

    createPortal() {
      this.portal = this.add.rectangle(this.level.width - 110, 570, 70, 120, this.level.colorA, 0.13).setStrokeStyle(2, this.level.colorB, 0.8);
      this.portalLabel = this.add.text(this.level.width - 173, 485, 'EXIT_PORTAL', this.mono(16, COLORS.greenSoft, true));
      this.physics.add.existing(this.portal, true);
      this.tweens.add({ targets: this.portal, alpha: 0.55, scaleY: 1.08, duration: 760, yoyo: true, repeat: -1 });
    }

    createHUD() {
      this.hud = this.add.container(0, 0).setScrollFactor(0).setDepth(1000);
      this.hudBg = this.add.rectangle(18, 18, 430, 132, 0x020617, 0.76).setOrigin(0).setStrokeStyle(1, COLORS.cyan, 0.35);
      this.hpBack = this.add.rectangle(42, 54, 320, 14, 0x0f172a, 0.95).setOrigin(0);
      this.hpBar = this.add.rectangle(42, 54, 320, 14, COLORS.red, 0.95).setOrigin(0);
      this.energyBack = this.add.rectangle(42, 84, 320, 12, 0x0f172a, 0.95).setOrigin(0);
      this.energyBar = this.add.rectangle(42, 84, 220, 12, COLORS.cyan, 0.95).setOrigin(0);
      this.fragText = this.add.text(42, 110, 'FRAGMENTS 0', this.mono(16, COLORS.greenSoft, true));
      this.zoneText = this.add.text(42, 28, this.level.name, this.mono(18, COLORS.white, true));
      this.skillText = this.add.text(486, 28, '1 TRACE_CUT   2 FIREWALL   3 OVERLOAD   L ROLLBACK', this.mono(14, COLORS.cyanSoft)).setShadow(0, 0, '#06b6d4', 8);
      this.objectiveText = this.add.text(486, 56, this.level.objective, this.mono(14, COLORS.greenSoft), { wordWrap: { width: 700 } });
      this.centerText = this.add.text(GAME_WIDTH / 2, 130, '', this.mono(32, COLORS.white, true)).setOrigin(0.5).setAlpha(0);
      this.logText = this.add.text(40, GAME_HEIGHT - 132, '', this.mono(14, COLORS.muted), { lineSpacing: 4 }).setScrollFactor(0).setDepth(1000);
      this.hud.add([this.hudBg, this.hpBack, this.hpBar, this.energyBack, this.energyBar, this.fragText, this.zoneText, this.skillText, this.objectiveText, this.centerText, this.logText]);
    }

    createInputs() {
      this.keys = this.input.keyboard.addKeys({
        left: Phaser.Input.Keyboard.KeyCodes.LEFT,
        right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
        up: Phaser.Input.Keyboard.KeyCodes.UP,
        a: Phaser.Input.Keyboard.KeyCodes.A,
        d: Phaser.Input.Keyboard.KeyCodes.D,
        w: Phaser.Input.Keyboard.KeyCodes.W,
        space: Phaser.Input.Keyboard.KeyCodes.SPACE,
        j: Phaser.Input.Keyboard.KeyCodes.J,
        k: Phaser.Input.Keyboard.KeyCodes.K,
        l: Phaser.Input.Keyboard.KeyCodes.L,
        shift: Phaser.Input.Keyboard.KeyCodes.SHIFT,
        one: Phaser.Input.Keyboard.KeyCodes.ONE,
        two: Phaser.Input.Keyboard.KeyCodes.TWO,
        three: Phaser.Input.Keyboard.KeyCodes.THREE,
        esc: Phaser.Input.Keyboard.KeyCodes.ESC
      });
      this.input.keyboard.on('keydown-ESC', () => this.scene.start('MapScene'));
    }

    setupCollisions() {
      this.physics.add.collider(this.player.sprite, this.platforms);
      this.physics.add.collider(this.enemies, this.platforms, null, (enemy) => !enemy?.meta?.flying);
      this.physics.add.overlap(this.player.weapon, this.enemies, (weapon, enemy) => this.handleWeaponHit(enemy));
      this.physics.add.overlap(this.player.sprite, this.portal, () => this.tryExitLevel());
      this.physics.add.overlap(this.player.sprite, this.projectiles, (playerSprite, projectile) => this.handleProjectileHit(projectile));
      this.physics.add.collider(this.projectiles, this.platforms, (projectile) => this.destroyProjectile(projectile));
    }

    update(time, delta) {
      try {
        if (this.player) this.player.update(time, delta, this.keys);
        this.updateProjectiles(time);
        if (!this.nextHudUpdate || time >= this.nextHudUpdate) {
          this.updateHUD();
          this.nextHudUpdate = time + 90;
        }
        if (this.pendingSave && (!this.nextSaveAt || time >= this.nextSaveAt)) {
          this.pendingSave = false;
          saveGame(this.save);
          this.nextSaveAt = time + 450;
        }
        if (this.completed) return;
        if (this.player && this.player.sprite.y > GAME_HEIGHT + 200) this.player.takeDamage(999, this.player.sprite.x, 'VOID');
      } catch (error) {
        console.warn('game loop guarded error', error);
        this.log(`runtime_guard: ${error.message}`);
      }
    }

    createProjectileSystem() {
      this.projectiles = this.physics.add.group({ allowGravity: false, runChildUpdate: false });
      this.maxProjectiles = 36;
      this.projectileSerial = 0;
      this.pendingSave = false;
      this.nextSaveAt = 0;
      this.nextHudUpdate = 0;
    }

    queueSave() {
      this.pendingSave = true;
    }

    spawnProjectile(x, y, tx, ty, options = {}) {
      if (!this.projectiles || this.projectiles.countActive(true) >= this.maxProjectiles) return null;
      const angle = Phaser.Math.Angle.Between(x, y, tx, ty);
      const speed = options.speed || 340;
      const shot = this.physics.add.image(x, y, 'enemy-shot')
        .setDepth(42)
        .setRotation(angle)
        .setTint(options.tint || COLORS.pink)
        .setBlendMode(Phaser.BlendModes.ADD);
      shot.body.allowGravity = false;
      shot.body.setSize(24, 14, true);
      shot.setData('damage', options.damage || 10);
      shot.setData('label', options.label || 'PACKET');
      shot.setData('owner', options.owner || null);
      shot.setData('expireAt', this.time.now + (options.life || 2400));
      shot.setData('serial', ++this.projectileSerial);
      shot.body.setVelocity(Math.cos(angle) * speed, Math.sin(angle) * speed);
      this.projectiles.add(shot);
      return shot;
    }

    spawnSpreadProjectiles(x, y, tx, ty, count = 3, spread = 0.3, options = {}) {
      const base = Phaser.Math.Angle.Between(x, y, tx, ty);
      const middle = (count - 1) / 2;
      for (let i = 0; i < count; i++) {
        const angle = base + (i - middle) * spread;
        const targetX = x + Math.cos(angle) * 300;
        const targetY = y + Math.sin(angle) * 300;
        this.spawnProjectile(x, y, targetX, targetY, options);
      }
    }

    updateProjectiles(time) {
      if (!this.projectiles) return;
      this.projectiles.children.each((shot) => {
        if (!shot || !shot.active) return;
        if (time > shot.getData('expireAt') || shot.x < -160 || shot.x > this.level.width + 160 || shot.y < -220 || shot.y > GAME_HEIGHT + 220) {
          this.destroyProjectile(shot);
        }
      });
    }

    handleProjectileHit(projectile) {
      if (!projectile || !projectile.active || projectile.getData('hit')) return;
      projectile.setData('hit', true);
      try {
        const damage = projectile.getData('damage') || 10;
        const label = projectile.getData('label') || 'PACKET';
        if (this.player && this.player.isParrying(this.time.now)) {
          this.safeFloatingText(projectile.x, projectile.y - 28, 'PACKET_REFLECTED', COLORS.green);
          this.damageEnemiesInCircle(projectile.x, projectile.y, 170, 18, 'PARRY');
          this.save.totalParries += 1;
          this.registry.set('save', this.save);
          this.queueSave();
          this.safeEmitRing(projectile.x, projectile.y, COLORS.green);
          this.safeCameraShake(90, 0.004);
        } else if (this.player) {
          this.player.takeDamage(damage, projectile.x, label);
        }
      } catch (error) {
        console.warn('projectile hit guarded error', error);
        this.log(`projectile_error: ${error.message}`);
      } finally {
        this.destroyProjectile(projectile);
      }
    }

    destroyProjectile(projectile) {
      if (!projectile || !projectile.active) return;
      try {
        projectile.body && projectile.body.stop();
        projectile.disableBody(true, true);
      } catch (error) {
        console.warn('projectile disable failed', error);
      }
      destroySafe(projectile);
    }

    safeFloatingText(x, y, message, color = COLORS.white) {
      try { this.floatingText(x, y, message, color); } catch (error) { console.warn('floating text failed', error); }
    }

    safeEmitSpark(x, y, color, count = 12) {
      try { this.emitSpark(x, y, color, Math.min(count, 28)); } catch (error) { console.warn('spark failed', error); }
    }

    safeEmitRing(x, y, color = COLORS.cyan) {
      try { this.emitRing(x, y, color); } catch (error) { console.warn('ring failed', error); }
    }

    safeAttackLine(x, y, tx, ty, color = COLORS.red, duration = 320) {
      try { this.attackLine(x, y, tx, ty, color, duration); } catch (error) { console.warn('attack line failed', error); }
    }

    safeCameraShake(duration, intensity) {
      try { this.cameras.main.shake(duration, intensity); } catch (error) { console.warn('shake failed', error); }
    }

    handleWeaponHit(enemy) {
      if (!enemy || enemy.dead || !this.player.attackActive) return;
      if (enemy.lastHitAttackId === this.player.attackId) return;
      enemy.lastHitAttackId = this.player.attackId;
      const combo = this.player.combo || 1;
      const damage = 12 + combo * 7 + this.player.damageBonus;
      enemy.takeDamage(damage, this.player.facing, false);
      this.player.energy = clamp(this.player.energy + 5 + combo, 0, this.player.energyMax);
      if (combo >= 3) this.cameras.main.shake(90, 0.005);
    }

    damageEnemiesInCircle(x, y, radius, amount, label) {
      this.enemies.children.iterate(enemy => {
        if (!enemy || enemy.dead) return;
        const d = Phaser.Math.Distance.Between(x, y, enemy.x, enemy.y);
        if (d <= radius) {
          enemy.takeDamage(amount, Math.sign(enemy.x - x) || 1, label === 'PARRY');
        }
      });
      this.floatingText(x, y - 70, label, label === 'OVERLOAD' ? COLORS.pink : COLORS.cyan);
    }

    spawnMiniBug(x, y) {
      const bug = new CyberEnemy(this, x, y, 'bug');
      bug.hp = 20;
      bug.hpMax = 20;
      this.enemies.add(bug);
      this.physics.add.collider(bug, this.platforms);
      this.log('boss_summoned_auth_bug');
    }

    spawnBossLaser(x, y, tx, ty) {
      const angle = Phaser.Math.Angle.Between(x, y, tx, ty);
      const laser = this.add.rectangle(x, y, 520, 12, COLORS.red, 0.72).setDepth(30).setRotation(angle).setBlendMode(Phaser.BlendModes.ADD);
      this.tweens.add({ targets: laser, alpha: 0.12, scaleX: 1.2, duration: 180, yoyo: true, repeat: 1, onComplete: () => laser.destroy() });
      const dist = Phaser.Math.Distance.Between(this.player.sprite.x, this.player.sprite.y, x, y);
      const lineAngle = Phaser.Math.Angle.Between(x, y, this.player.sprite.x, this.player.sprite.y);
      const diff = Math.abs(Phaser.Math.Angle.Wrap(lineAngle - angle));
      if (dist < 550 && diff < 0.18) {
        if (this.player.isParrying(this.time.now)) {
          this.flashText('LASER_REFLECTED', COLORS.green);
          this.damageEnemiesInCircle(x, y, 260, 28, 'PARRY');
        } else {
          this.player.takeDamage(18, x, 'CORE_LASER');
        }
      }
      this.cameras.main.shake(160, 0.004);
    }

    tryExitLevel() {
      if (this.completed) return;
      const aliveEnemies = this.enemies.children.entries.filter(e => e && !e.dead && e.active);
      const bossAlive = aliveEnemies.some(e => e.meta.boss);
      if (bossAlive) {
        this.flashText('BOSS_STILL_ACTIVE', COLORS.red);
        return;
      }
      if (aliveEnemies.length > 0 && this.levelIndex < LEVELS.length - 1) {
        this.flashText('CLEAR_REMAINING_ERRORS', COLORS.yellow);
        return;
      }
      this.completeLevel();
    }

    completeLevel() {
      this.completed = true;
      this.cameras.main.flash(450, 34, 197, 94, false);
      this.flashText(this.levelIndex >= LEVELS.length - 1 ? 'ROOT_CORE_RESTORED' : 'PORTAL_UNLOCKED', COLORS.green);
      this.save.lastLevel = clamp(this.levelIndex + 1, 0, LEVELS.length - 1);
      this.save.unlockedLevel = Math.max(this.save.unlockedLevel, clamp(this.levelIndex + 1, 0, LEVELS.length - 1));
      if (this.levelIndex >= LEVELS.length - 1) this.save.clears += 1;
      this.registry.set('save', this.save);
      saveGame(this.save);
      this.time.delayedCall(1300, () => {
        if (this.levelIndex >= LEVELS.length - 1) this.scene.start('EndingScene');
        else this.scene.start('MapScene');
      });
    }

    onEnemyKilled(enemy) {
      const gained = enemy.score || 10;
      this.save.fragments += gained;
      this.registry.set('save', this.save);
      this.queueSave();
      this.floatingText(enemy.x, enemy.y - 72, `+${gained} FRAG`, COLORS.green);
      this.log(`${enemy.name}: deleted +${gained} fragments`);
      if (enemy.meta.boss) {
        this.log('UNHANDLED_EXCEPTION: resolved');
        this.cameras.main.flash(340, 6, 182, 212, false);
      }
    }

    onPlayerDeath() {
      this.save.totalDeaths += 1;
      this.registry.set('save', this.save);
      this.queueSave();
      this.flashText('PROCESS_TERMINATED', COLORS.red);
      this.log('player_process_terminated');
      this.time.delayedCall(1400, () => this.scene.restart());
    }

    updateHUD() {
      if (!this.player) return;
      const hpRatio = clamp(this.player.hp / this.player.hpMax, 0, 1);
      const enRatio = clamp(this.player.energy / this.player.energyMax, 0, 1);
      this.hpBar.width = 320 * hpRatio;
      this.energyBar.width = 320 * enRatio;
      this.fragText.setText(`FRAGMENTS ${this.save.fragments}   HP ${Math.ceil(this.player.hp)}/${this.player.hpMax}   EN ${Math.ceil(this.player.energy)}/${this.player.energyMax}`);
      this.logText.setText(this.logs.slice(-5).map(line => `> ${line}`).join('\n'));
      const now = this.time.now;
      if (!this.nextExternalLogUpdate || now >= this.nextExternalLogUpdate) {
        updateExternalLog(this.logs.length ? this.logs.slice(-6) : [`entered_${this.level.name}`]);
        this.nextExternalLogUpdate = now + 550;
      }
    }

    showObjective() {
      this.flashText(this.level.name, this.level.colorA);
      this.log(this.level.objective);
    }

    log(message) {
      this.logs.push(message);
      while (this.logs.length > 30) this.logs.shift();
    }

    flashText(message, color = COLORS.white) {
      this.centerText.setText(message).setColor(Phaser.Display.Color.IntegerToColor(color).rgba).setAlpha(1).setScale(0.9);
      this.tweens.killTweensOf(this.centerText);
      this.tweens.add({ targets: this.centerText, alpha: 0, scale: 1.08, duration: 880, ease: 'Cubic.easeOut' });
      this.log(message.toLowerCase());
    }

    floatingText(x, y, message, color = COLORS.white) {
      this.floatTexts = this.floatTexts || [];
      while (this.floatTexts.length > 18) {
        destroySafe(this.floatTexts.shift());
      }
      const t = this.add.text(x, y, message, this.mono(16, color, true)).setOrigin(0.5).setDepth(70).setShadow(0, 0, '#ffffff', 8);
      this.floatTexts.push(t);
      this.tweens.add({
        targets: t,
        y: y - 42,
        alpha: 0,
        duration: 620,
        ease: 'Cubic.easeOut',
        onComplete: () => {
          this.floatTexts = (this.floatTexts || []).filter(item => item !== t);
          destroySafe(t);
        }
      });
    }

    showSlash(x, y, facing, combo) {
      const slash = this.add.image(x, y, 'slash-line').setDepth(40).setScale(2.2 + combo * 0.45, 2.1).setAlpha(0.92).setBlendMode(Phaser.BlendModes.ADD);
      slash.setFlipX(facing < 0);
      slash.setAngle(facing > 0 ? -14 : 194);
      this.tweens.add({ targets: slash, alpha: 0, scaleX: slash.scaleX + 0.55, duration: 120, onComplete: () => slash.destroy() });
    }

    emitSpark(x, y, color, count = 16) {
      const emitter = color === COLORS.red ? this.particlesRed : color === COLORS.green ? this.particlesGreen : this.particlesCyan;
      if (!emitter) return;
      emitter.setPosition(x, y);
      emitter.explode(Math.min(count, 32));
    }

    emitRing(x, y, color = COLORS.cyan) {
      const ring = this.add.circle(x, y, 8, color, 0).setStrokeStyle(2, color, 0.9).setDepth(60).setBlendMode(Phaser.BlendModes.ADD);
      this.tweens.add({ targets: ring, radius: 74, alpha: 0, duration: 360, ease: 'Cubic.easeOut', onComplete: () => ring.destroy() });
    }

    attackLine(x, y, tx, ty, color = COLORS.red, duration = 320) {
      const length = Phaser.Math.Distance.Between(x, y, tx, ty);
      const angle = Phaser.Math.Angle.Between(x, y, tx, ty);
      const line = this.add.rectangle((x + tx) / 2, (y + ty) / 2, Math.max(24, length), 5, color, 0.64)
        .setDepth(55)
        .setRotation(angle)
        .setBlendMode(Phaser.BlendModes.ADD);
      const edge = this.add.rectangle((x + tx) / 2, (y + ty) / 2, Math.max(24, length), 1, COLORS.white, 0.72)
        .setDepth(56)
        .setRotation(angle)
        .setBlendMode(Phaser.BlendModes.ADD);
      this.tweens.add({ targets: [line, edge], alpha: 0, scaleY: 3.2, duration, ease: 'Cubic.easeOut', onComplete: () => { destroySafe(line); destroySafe(edge); } });
    }

    addAfterImage(sprite, tint) {
      const ghost = this.add.image(sprite.x, sprite.y, sprite.texture.key).setAlpha(0.5).setTint(tint).setFlipX(sprite.flipX).setDepth(sprite.depth - 1).setBlendMode(Phaser.BlendModes.ADD);
      this.tweens.add({ targets: ghost, alpha: 0, x: ghost.x - this.player.facing * 20, duration: 240, onComplete: () => ghost.destroy() });
    }

    mono(size, color, bold = false) {
      return {
        fontFamily: 'Courier Prime, monospace',
        fontSize: `${size}px`,
        color: Phaser.Display.Color.IntegerToColor(color).rgba,
        fontStyle: bold ? 'bold' : 'normal'
      };
    }
  }

  class EndingScene extends Phaser.Scene {
    constructor() { super('EndingScene'); }
    create() {
      this.save = this.registry.get('save') || loadSave();
      this.cameras.main.setBackgroundColor('#020617');
      const g = this.add.graphics();
      g.fillStyle(COLORS.deep, 1).fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
      g.lineStyle(1, COLORS.green, 0.2);
      for (let x = 0; x < GAME_WIDTH; x += 42) g.lineBetween(x, 0, x, GAME_HEIGHT);
      for (let y = 0; y < GAME_HEIGHT; y += 42) g.lineBetween(0, y, GAME_WIDTH, y);
      this.add.text(88, 80, 'ROOT_CORE_RESTORED', this.mono(58, COLORS.white, true)).setShadow(0, 0, '#22c55e', 24);
      this.add.text(92, 170, '처리되지 못한 예외는 삭제되지 않았습니다. 이해 가능한 로그로 바뀌었습니다.', this.mono(22, COLORS.cyanSoft), { wordWrap: { width: 1000 } });
      const summary = [
        `fragments_collected: ${this.save.fragments}`,
        `total_parries: ${this.save.totalParries}`,
        `total_deaths: ${this.save.totalDeaths}`,
        `clears: ${this.save.clears}`,
        'message: 실패한 실행 기록도 다음 버전의 일부가 됩니다.'
      ];
      summary.forEach((line, i) => this.add.text(110, 280 + i * 44, `> ${line}`, this.mono(22, i % 2 ? COLORS.greenSoft : COLORS.cyanSoft)));
      this.add.text(90, 636, '[ENTER] NODE_MAP  /  [ESC] MENU', this.mono(20, COLORS.muted));
      this.input.keyboard.once('keydown-ENTER', () => this.scene.start('MapScene'));
      this.input.keyboard.once('keydown-ESC', () => this.scene.start('MenuScene'));
      updateExternalLog(['ending_reached', 'root_core_restored', 'portfolio_project_complete']);
    }
    mono(size, color, bold = false) { return { fontFamily: 'Courier Prime, monospace', fontSize: `${size}px`, color: Phaser.Display.Color.IntegerToColor(color).rgba, fontStyle: bold ? 'bold' : 'normal', lineSpacing: 8 }; }
  }

  const config = {
    type: Phaser.AUTO,
    parent: 'game-root',
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    backgroundColor: '#020617',
    pixelArt: true,
    roundPixels: true,
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH
    },
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { y: 1180 },
        debug: false
      }
    },
    scene: [BootScene, MenuScene, StoryScene, ArchiveScene, MapScene, GameScene, EndingScene]
  };

  window.addEventListener('error', (event) => {
    console.warn('runtime_error_detected', event.message);
    updateExternalLog(['runtime_error_detected', String(event.message || 'unknown_error')]);
  });

  window.addEventListener('unhandledrejection', (event) => {
    const message = event.reason?.message || String(event.reason || 'unknown_promise_error');
    console.warn('runtime_rejection_detected', message);
    updateExternalLog(['runtime_rejection_detected', message]);
  });

  window.addEventListener('load', () => {
    if (!window.Phaser) {
      updateExternalLog(['phaser_load_failed', 'check_internet_connection_for_cdn']);
      return;
    }
    window.NEON_REVENANT_GAME = new Phaser.Game(config);
  });
})();
