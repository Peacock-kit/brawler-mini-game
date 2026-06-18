const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");

const ui = {
  characterGrid: document.querySelector("#characterGrid"),
  sceneCard: document.querySelector("#sceneCard"),
  startBtn: document.querySelector("#startBtn"),
  restartBtn: document.querySelector("#restartBtn"),
  randomPick: document.querySelector("#randomPick"),
  nextScene: document.querySelector("#nextScene"),
  roundStatus: document.querySelector("#roundStatus"),
  scoreValue: document.querySelector("#scoreValue"),
  waveValue: document.querySelector("#waveValue"),
  levelValue: document.querySelector("#levelValue"),
  energyValue: document.querySelector("#energyValue"),
  healBtn: document.querySelector("#healBtn"),
  musicBtn: document.querySelector("#musicBtn"),
  upgradePanel: document.querySelector("#upgradePanel"),
  upgradeNote: document.querySelector("#upgradeNote"),
  pauseLayer: document.querySelector("#pauseLayer"),
  levelLayer: document.querySelector("#levelLayer"),
};

const elements = {
  fire: { name: "火", color: "#ff6f3f", light: "#ffd36e", dark: "#7a2218" },
  water: { name: "水", color: "#3cc7ff", light: "#b6f4ff", dark: "#144e78" },
  ice: { name: "冰", color: "#8cecff", light: "#ecfeff", dark: "#256b86" },
  electric: { name: "電", color: "#ffe95d", light: "#fffbd1", dark: "#6e5b00" },
};

const fighters = [
  {
    name: "烈拳 阿朗",
    role: "火焰拳王",
    element: "fire",
    color: "#f05b39",
    hp: 112,
    speed: 4.8,
    power: 14,
    range: 62,
    special: "flameUpper",
    build: "boxer",
    skin: "#d89562",
    hair: "spike",
    hairColor: "#262626",
    outfit: "#e43f35",
    pants: "#262b33",
    accent: "#ffd36e",
  },
  {
    name: "潮舞 米娜",
    role: "水流連擊",
    element: "water",
    color: "#38bdf8",
    hp: 98,
    speed: 5.5,
    power: 11,
    range: 72,
    special: "tidalSpin",
    build: "dancer",
    skin: "#c98a63",
    hair: "long",
    hairColor: "#17233a",
    outfit: "#12b4c8",
    pants: "#f7f1df",
    accent: "#b6f4ff",
  },
  {
    name: "冰刃 凜",
    role: "冰封控場",
    element: "ice",
    color: "#8cecff",
    hp: 104,
    speed: 4.7,
    power: 13,
    range: 84,
    special: "crystalLance",
    build: "fencer",
    skin: "#f0c7a1",
    hair: "bob",
    hairColor: "#e9faff",
    outfit: "#326c9a",
    pants: "#dff9ff",
    accent: "#ecfeff",
  },
  {
    name: "雷步 電仔",
    role: "麻痺電擊",
    element: "electric",
    color: "#ffe95d",
    hp: 98,
    speed: 5.25,
    power: 12,
    range: 78,
    special: "chainBolt",
    build: "runner",
    skin: "#d6a171",
    hair: "mohawk",
    hairColor: "#2c2f36",
    outfit: "#292d35",
    pants: "#f0c64b",
    accent: "#fffbd1",
  },
  {
    name: "焰傘 小焰",
    role: "遠距爆發",
    element: "fire",
    color: "#ff8a4c",
    hp: 102,
    speed: 4.4,
    power: 15,
    range: 76,
    special: "emberRain",
    build: "kicker",
    skin: "#f1b184",
    hair: "bun",
    hairColor: "#6b261b",
    outfit: "#ff784f",
    pants: "#592b2f",
    accent: "#ffd36e",
  },
  {
    name: "漩臂 海斗",
    role: "水牆防守",
    element: "water",
    color: "#4dd6c8",
    hp: 126,
    speed: 3.95,
    power: 15,
    range: 64,
    special: "aquaGuard",
    build: "wrestler",
    skin: "#a86e4f",
    hair: "short",
    hairColor: "#121820",
    outfit: "#176d7a",
    pants: "#1c3147",
    accent: "#b6f4ff",
  },
  {
    name: "霜影 影介",
    role: "冰霧突襲",
    element: "ice",
    color: "#b8f7ff",
    hp: 92,
    speed: 5.9,
    power: 12,
    range: 70,
    special: "mistDash",
    build: "ninja",
    skin: "#d9a981",
    hair: "tail",
    hairColor: "#101114",
    outfit: "#1e2d42",
    pants: "#111820",
    accent: "#8cecff",
  },
  {
    name: "雷鼓 洛克",
    role: "重擊反震",
    element: "electric",
    color: "#d6e45f",
    hp: 138,
    speed: 3.7,
    power: 17,
    range: 62,
    special: "thunderDrum",
    build: "sumo",
    skin: "#b9784f",
    hair: "topknot",
    hairColor: "#222222",
    outfit: "#4d5525",
    pants: "#151a19",
    accent: "#fffbd1",
  },
  {
    name: "火輪 沙羅",
    role: "旋踢壓制",
    element: "fire",
    color: "#ff9b54",
    hp: 106,
    speed: 4.9,
    power: 14,
    range: 92,
    special: "solarArc",
    build: "capoeira",
    skin: "#8c5a3f",
    hair: "curly",
    hairColor: "#2f1811",
    outfit: "#e66a36",
    pants: "#f2d27c",
    accent: "#ffe4a3",
  },
  {
    name: "電療 琪琪",
    role: "一次救命",
    element: "water",
    color: "#ff9fcf",
    hp: 108,
    speed: 4.45,
    power: 10,
    range: 68,
    special: "healingRain",
    build: "medic",
    skin: "#efc0a0",
    hair: "pigtail",
    hairColor: "#5b3155",
    outfit: "#ff7fb8",
    pants: "#34354e",
    accent: "#b6f4ff",
  },
];

const scenes = [
  { name: "澀谷十字口", tag: "手繪街景", sky: ["#f8a15f", "#5b4a7a"], floor: "#514d58", trim: "#f2b94b", mood: "crossing" },
  { name: "香港後巷", tag: "霓虹招牌", sky: ["#213a5a", "#141622"], floor: "#37313b", trim: "#ff5ea8", mood: "alley" },
  { name: "大阪高架橋", tag: "鐵道陰影", sky: ["#80b1ca", "#35445a"], floor: "#4f5357", trim: "#f6c65c", mood: "overpass" },
  { name: "京都雨街", tag: "濕地反光", sky: ["#98bea9", "#2b5148"], floor: "#345044", trim: "#50d5b7", mood: "rainstreet" },
  { name: "札幌雪站", tag: "冰霧月台", sky: ["#d8f3ff", "#738aa5"], floor: "#d7e8ee", trim: "#5fc5ff", mood: "snowstation" },
  { name: "台北夜市", tag: "暖燈人潮", sky: ["#2a3768", "#171321"], floor: "#3a3028", trim: "#ffb454", mood: "nightmarket" },
  { name: "釜山碼頭", tag: "貨櫃岸邊", sky: ["#78a9c9", "#243040"], floor: "#44505a", trim: "#ff9b54", mood: "dock" },
  { name: "沖繩海岸道", tag: "海風公路", sky: ["#82d7ff", "#3674ad"], floor: "#d5b06f", trim: "#ffffff", mood: "coast" },
  { name: "秋葉原天橋", tag: "電子看板", sky: ["#52606e", "#1c2023"], floor: "#484a4f", trim: "#ffe95d", mood: "akiba" },
  { name: "新宿星光園", tag: "都市公園", sky: ["#25386f", "#171321"], floor: "#24422f", trim: "#d8c7ff", mood: "park" },
];

const keys = new Set();
const projectiles = [];
const particles = [];
const enemies = [];
const effects = [];

let selectedFighter = 0;
let selectedScene = 0;
let player;
let gameState = "menu";
let paused = false;
let score = 0;
let wave = 1;
let level = 1;
let healUses = 1;
let lastTime = 0;
let cameraShake = 0;
let musicOn = false;
let audioCtx;
let musicTimer;
let beat = 0;
let levelStartGrace = 0;
let noVisibleEnemyFrames = 0;
let rescueAttempts = 0;

function makePlayer(keepProgress = false) {
  const data = fighters[selectedFighter];
  const previous = keepProgress && player ? player : null;
  const hpBonus = previous?.hpBonus ?? 0;
  const powerBonus = previous?.powerBonus ?? 0;
  const speedBonus = previous?.speedBonus ?? 0;
  const maxHp = data.hp + hpBonus;
  return {
    ...data,
    hp: maxHp,
    power: data.power + powerBonus,
    speed: data.speed + speedBonus,
    hpBonus,
    powerBonus,
    speedBonus,
    x: previous?.x ?? 180,
    y: 360,
    w: 44,
    h: data.build === "sumo" || data.build === "wrestler" ? 92 : 86,
    vx: 0,
    vy: 0,
    dir: 1,
    hpNow: previous ? clamp(previous.hpNow + 22, 1, maxHp) : maxHp,
    energy: previous ? clamp(previous.energy + 18, 0, 100) : 28,
    grounded: false,
    attackCooldown: 0,
    specialCooldown: 0,
    hurtTimer: 0,
    attackFlash: 0,
  };
}

function makeEnemy(index, isDemon = false) {
  const side = Math.random() > 0.5 ? 1 : -1;
  const tier = Math.min(6, Math.floor(level / 2));
  if (isDemon) {
    const palette = ["#6d35ff", "#bc285f", "#23615b", "#70322d", "#23456c"][level % 5];
    return {
      name: `裂界魔 ${level}`,
      isDemon: true,
      x: 820 + Math.random() * 80,
      y: 360,
      w: 72,
      h: 128,
      vx: 0,
      vy: 0,
      dir: -1,
      hpNow: 105 + tier * 22,
      hp: 105 + tier * 22,
      speed: 1.45 + tier * 0.1,
      power: 9 + tier * 1.35,
      color: palette,
      attackCooldown: 70,
      hurtTimer: 0,
      stunned: 24,
    };
  }

  return {
    name: ["街頭影兵", "紅帶拳手", "鐵肩打手", "速影刺客", "狂槌守衛"][index % 5],
    x: side > 0 ? 840 + Math.random() * 70 : 80 + Math.random() * 70,
    y: 360,
    w: 42,
    h: 78,
    vx: 0,
    vy: 0,
    dir: -side,
    hpNow: 38 + tier * 12,
    hp: 38 + tier * 12,
    speed: 2.15 + tier * 0.22 + Math.random() * 0.45,
    power: 8 + tier * 1.6,
    color: ["#ff6b6b", "#a6e56f", "#8be9ff", "#d28bff", "#ffb86b"][index % 5],
    attackCooldown: 30 + Math.random() * 30,
    hurtTimer: 0,
    stunned: 0,
  };
}

function resetGame() {
  level = 1;
  wave = 1;
  score = 0;
  healUses = 1;
  player = makePlayer(false);
  selectedScene = selectedScene % scenes.length;
  startLevel();
  canvas.focus();
}

function startLevel() {
  enemies.length = 0;
  projectiles.length = 0;
  particles.length = 0;
  effects.length = 0;
  cameraShake = 0;
  levelStartGrace = 90;
  noVisibleEnemyFrames = 0;
  rescueAttempts = 0;
  paused = false;
  gameState = "playing";
  player.x = 180;
  player.y = 360;
  player.vx = 0;
  player.vy = 0;
  ui.pauseLayer.classList.add("is-hidden");
  ui.upgradePanel.classList.add("is-hidden");
  ui.levelLayer.classList.add("is-hidden");
  ui.roundStatus.textContent = `${scenes[selectedScene].name} 第 ${level} 關`;
  const enemyCount = Math.min(2 + Math.floor(level * 0.52), 6);
  for (let i = 0; i < enemyCount; i += 1) enemies.push(makeEnemy(i));
  enemies.push(makeEnemy(enemyCount, true));
  updateUi();
  canvas.focus();
}

function updateUi() {
  ui.scoreValue.textContent = score;
  ui.waveValue.textContent = wave;
  ui.levelValue.textContent = level;
  ui.energyValue.textContent = Math.floor(player?.energy ?? 0);
  ui.healBtn.classList.toggle("is-used", healUses <= 0);
  ui.healBtn.textContent = healUses > 0 ? "補血" : "補血 0";
  ui.musicBtn.textContent = musicOn ? "音樂 ON" : "音樂";
}

function renderCharacterGrid() {
  ui.characterGrid.innerHTML = "";
  fighters.forEach((fighter, index) => {
    const element = elements[fighter.element];
    const button = document.createElement("button");
    button.className = `character-card${index === selectedFighter ? " is-selected" : ""}`;
    button.innerHTML = `
      <div class="portrait">
        <div class="avatar" style="background:${fighter.color}">${element.name}</div>
        <div><strong>${fighter.name}</strong><span>${fighter.role}</span></div>
      </div>
      <div class="stat-bars">
        <div class="bar"><i style="width:${Math.min(100, fighter.hp / 1.45)}%"></i></div>
        <div class="bar"><i style="width:${fighter.speed * 16}%"></i></div>
        <div class="bar"><i style="width:${fighter.power * 5}%"></i></div>
      </div>
    `;
    button.addEventListener("click", () => {
      selectedFighter = index;
      if (gameState === "menu" || gameState === "gameover") player = makePlayer(false);
      renderCharacterGrid();
      draw();
    });
    ui.characterGrid.appendChild(button);
  });
}

function renderSceneCard() {
  const scene = scenes[selectedScene];
  const bg = `linear-gradient(145deg, ${scene.sky[0]}, ${scene.sky[1]} 54%, ${scene.floor} 55%, ${scene.floor})`;
  ui.sceneCard.innerHTML = `
    <div class="scene-preview" style="--scene-bg:${bg}"></div>
    <div class="scene-title">${scene.name}<span>${scene.tag}</span></div>
    <div class="scene-dots">
      ${scenes
        .map((_, index) => `<button class="scene-dot${index === selectedScene ? " is-selected" : ""}" data-scene="${index}" aria-label="場景 ${index + 1}"></button>`)
        .join("")}
    </div>
  `;
  ui.sceneCard.querySelectorAll("[data-scene]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedScene = Number(button.dataset.scene);
      renderSceneCard();
      draw();
    });
  });
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function hitbox(entity, range = 0) {
  const x = entity.dir > 0 ? entity.x + entity.w * 0.45 : entity.x - range - entity.w * 0.1;
  return {
    x,
    y: entity.y - entity.h + 16,
    w: range + entity.w * 0.55,
    h: entity.h - 18,
  };
}

function intersects(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function bodyBox(entity) {
  return { x: entity.x - entity.w / 2, y: entity.y - entity.h, w: entity.w, h: entity.h };
}

function enemyIsOnStage(enemy) {
  return enemy.hpNow > 0 && enemy.x > -60 && enemy.x < canvas.width + 60 && enemy.y > 140 && enemy.y < 470;
}

function spawnParticles(x, y, color, amount = 8, spread = 7) {
  for (let i = 0; i < amount; i += 1) {
    particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * spread,
      vy: -Math.random() * 5 - 1,
      life: 28 + Math.random() * 18,
      color,
      size: 2 + Math.random() * 4,
    });
  }
}

function addEffect(type, x, y, color, dir = 1, radius = 60) {
  effects.push({ type, x, y, color, dir, radius, life: 24, maxLife: 24 });
}

function damageEnemy(enemy, damage, knock = 6, color = player.color, stun = 18) {
  enemy.hpNow -= damage;
  enemy.vx += player.dir * knock;
  enemy.vy = enemy.isDemon ? -2 : -3.5;
  enemy.hurtTimer = 14;
  enemy.stunned = Math.max(enemy.stunned, stun);
  player.energy = clamp(player.energy + (enemy.isDemon ? 5 : 7), 0, 100);
  cameraShake = Math.max(cameraShake, enemy.isDemon ? 9 : 6);
  spawnParticles(enemy.x, enemy.y - enemy.h * 0.5, color, enemy.isDemon ? 15 : 9);
  if (enemy.hpNow <= 0) score += enemy.isDemon ? 3 : 1;
}

function damagePlayer(damage, dir) {
  if (levelStartGrace > 0) return;
  if (player.hurtTimer > 0 || gameState !== "playing") return;
  player.hpNow -= damage;
  player.vx += dir * 7;
  player.vy = -4;
  player.hurtTimer = 32;
  cameraShake = Math.max(cameraShake, 10);
  spawnParticles(player.x, player.y - player.h * 0.5, "#ffffff", 9);
  if (player.hpNow <= 0) {
    gameState = "gameover";
    ui.roundStatus.textContent = "挑戰結束";
    ui.upgradePanel.classList.add("is-hidden");
  }
}

function playerAttack() {
  if (player.attackCooldown > 0 || gameState !== "playing") return;
  const element = elements[player.element];
  player.attackCooldown = 18;
  player.attackFlash = 8;
  const box = hitbox(player, player.range);
  addEffect(`${player.element}Slash`, player.x + player.dir * 48, player.y - 50, element.color, player.dir, player.range);
  playHitSound(player.element);
  enemies.forEach((enemy) => {
    if (enemy.hpNow > 0 && intersects(box, bodyBox(enemy))) {
      const stun = player.element === "ice" || player.element === "electric" ? 28 : 16;
      damageEnemy(enemy, player.power, 7, element.color, stun);
    }
  });
}

function playerSpecial() {
  if (player.specialCooldown > 0 || player.energy < 35 || gameState !== "playing") return;
  const element = elements[player.element];
  player.energy -= 35;
  player.specialCooldown = 62;
  player.attackFlash = 16;
  cameraShake = Math.max(cameraShake, 8);
  playSpecialSound(player.element);

  if (player.element === "fire") {
    const shots = player.special === "emberRain" ? 3 : 2;
    for (let i = 0; i < shots; i += 1) {
      projectiles.push({
        owner: "player",
        type: "fire",
        x: player.x + player.dir * (36 + i * 12),
        y: player.y - 58 - i * 16,
        vx: player.dir * (7.3 + i * 0.7),
        vy: i === 2 ? -1.8 : -0.25,
        radius: 15 + i * 2,
        damage: player.power + 13,
        color: element.color,
        life: 92,
      });
    }
    addEffect("fireBurst", player.x + player.dir * 60, player.y - 55, element.light, player.dir, 100);
    return;
  }

  if (player.element === "water") {
    projectiles.push({
      owner: "player",
      type: "water",
      x: player.x + player.dir * 42,
      y: player.y - 38,
      vx: player.dir * 6.8,
      vy: -0.8,
      radius: 28,
      damage: player.power + 10,
      color: element.color,
      life: 105,
    });
    if (player.special === "healingRain" || player.special === "aquaGuard") {
      player.hpNow = clamp(player.hpNow + 18, 0, player.hp);
      addEffect("waterRing", player.x, player.y - 50, element.light, player.dir, 120);
    }
    return;
  }

  if (player.element === "ice") {
    for (let i = -1; i <= 1; i += 1) {
      projectiles.push({
        owner: "player",
        type: "ice",
        x: player.x + player.dir * 36,
        y: player.y - 56 + i * 16,
        vx: player.dir * 7.2,
        vy: i * 0.35,
        radius: 13,
        damage: player.power + 11,
        color: element.color,
        life: 96,
      });
    }
    if (player.special === "mistDash") player.vx = player.dir * 15;
    addEffect("iceBloom", player.x + player.dir * 70, player.y - 56, element.light, player.dir, 110);
    return;
  }

  if (player.element === "electric") {
    addEffect("electricField", player.x, player.y - 62, element.color, player.dir, 190);
    enemies.forEach((enemy) => {
      const distance = Math.abs(enemy.x - player.x);
      if (enemy.hpNow > 0 && distance < 205) {
        damageEnemy(enemy, player.power + 13, 8, element.color, 60);
      }
    });
  }
}

function playerJump() {
  if (gameState !== "playing") return;
  if (player.grounded) {
    player.vy = -12.3;
    player.grounded = false;
  }
}

function useHeal() {
  if (!player || healUses <= 0 || gameState === "menu") return;
  healUses -= 1;
  player.hpNow = clamp(player.hpNow + player.hp * 0.55, 1, player.hp);
  player.energy = clamp(player.energy + 20, 0, 100);
  addEffect("heal", player.x, player.y - 58, "#b6f4ff", 1, 130);
  spawnParticles(player.x, player.y - 62, "#b6f4ff", 26, 9);
  playSpecialSound("water");
  updateUi();
}

function updatePlayer() {
  const left = keys.has("a") || keys.has("arrowleft");
  const right = keys.has("d") || keys.has("arrowright");
  const jump = keys.has("w") || keys.has("arrowup");
  const attacking = keys.has("j");
  const special = keys.has("k");

  if (left) {
    player.vx -= 0.75;
    player.dir = -1;
  }
  if (right) {
    player.vx += 0.75;
    player.dir = 1;
  }
  if (jump && player.grounded) {
    playerJump();
  }
  if (attacking) playerAttack();
  if (special) playerSpecial();

  player.vx = clamp(player.vx, -player.speed, player.speed);
  player.vx *= player.grounded ? 0.82 : 0.94;
  player.vy += 0.68;
  player.x += player.vx;
  player.y += player.vy;
  landEntity(player);

  player.x = clamp(player.x, 32, canvas.width - 32);
  player.attackCooldown = Math.max(0, player.attackCooldown - 1);
  player.specialCooldown = Math.max(0, player.specialCooldown - 1);
  player.hurtTimer = Math.max(0, player.hurtTimer - 1);
  player.attackFlash = Math.max(0, player.attackFlash - 1);
  player.energy = clamp(player.energy + 0.04, 0, 100);
}

function landEntity(entity) {
  const floor = 430;
  if (entity.y >= floor) {
    entity.y = floor;
    entity.vy = 0;
    entity.grounded = true;
  } else {
    entity.grounded = false;
  }
}

function updateEnemies() {
  let visibleAlive = 0;
  enemies.forEach((enemy) => {
    if (enemy.hpNow <= 0) return;
    if (Number.isNaN(enemy.x) || Number.isNaN(enemy.y) || Number.isNaN(enemy.hpNow)) {
      enemy.hpNow = 0;
      return;
    }
    if (enemyIsOnStage(enemy)) visibleAlive += 1;
    enemy.attackCooldown -= 1;
    enemy.hurtTimer = Math.max(0, enemy.hurtTimer - 1);
    enemy.stunned = Math.max(0, enemy.stunned - 1);

    if (enemy.stunned <= 0 && gameState === "playing") {
      const distance = player.x - enemy.x;
      enemy.dir = distance >= 0 ? 1 : -1;
      const reach = enemy.isDemon ? 92 : 62;
      if (Math.abs(distance) > reach) {
        enemy.vx += Math.sign(distance) * (enemy.isDemon ? 0.22 : 0.32);
      } else {
        enemy.vx *= 0.62;
        if (enemy.attackCooldown <= 0) {
          enemy.attackCooldown = enemy.isDemon ? 82 + Math.random() * 36 : 54 + Math.random() * 34;
          addEffect(enemy.isDemon ? "voidClaw" : "enemyHit", enemy.x + enemy.dir * 42, enemy.y - 62, enemy.color, enemy.dir, enemy.isDemon ? 120 : 70);
          damagePlayer(enemy.power, enemy.dir);
        }
      }
      if (Math.random() < (enemy.isDemon ? 0.001 : 0.0025 * level) && enemy.grounded) enemy.vy = -10;
    }

    enemy.vx = clamp(enemy.vx, -enemy.speed, enemy.speed);
    enemy.vx *= enemy.grounded ? 0.86 : 0.96;
    enemy.vy += 0.68;
    enemy.x += enemy.vx;
    enemy.y += enemy.vy;
    if (enemy.x < -180 || enemy.x > canvas.width + 180) {
      enemy.x = enemy.x < 0 ? 72 + Math.random() * 70 : canvas.width - 72 - Math.random() * 70;
      enemy.vx = 0;
    }
    if (enemy.y < 120 || enemy.y > 520) {
      enemy.y = 360;
      enemy.vy = 0;
      enemy.stunned = Math.min(enemy.stunned, 10);
    }
    landEntity(enemy);
  });

  noVisibleEnemyFrames = visibleAlive === 0 && enemies.some((enemy) => enemy.hpNow > 0) ? noVisibleEnemyFrames + 1 : 0;
  if (noVisibleEnemyFrames > 45) {
    rescueAttempts += 1;
    enemies.forEach((enemy, index) => {
      if (enemy.hpNow <= 0) return;
      if (rescueAttempts > 2) {
        enemy.hpNow = 0;
        enemy.y = 430;
        return;
      }
      enemy.x = index % 2 === 0 ? 96 + index * 26 : canvas.width - 96 - index * 26;
      enemy.y = 430;
      enemy.vx = 0;
      enemy.vy = 0;
      enemy.stunned = Math.min(enemy.stunned, 12);
    });
    noVisibleEnemyFrames = 0;
    ui.roundStatus.textContent = `${scenes[selectedScene].name} 第 ${level} 關`;
  } else if (visibleAlive > 0) {
    rescueAttempts = 0;
  }

  for (let i = enemies.length - 1; i >= 0; i -= 1) {
    if (enemies[i].hpNow <= 0) {
      spawnParticles(enemies[i].x, enemies[i].y - 52, enemies[i].color, enemies[i].isDemon ? 30 : 16);
      enemies.splice(i, 1);
    }
  }

  if (enemies.length === 0 && gameState === "playing") {
    clearLevel();
  }
}

function updateProjectiles() {
  for (let i = projectiles.length - 1; i >= 0; i -= 1) {
    const shot = projectiles[i];
    shot.x += shot.vx;
    shot.y += shot.vy;
    if (shot.type === "water") shot.vy += 0.035;
    if (shot.type === "fire") shot.vy += 0.04;
    shot.life -= 1;
    shot.radius *= shot.type === "water" ? 1.001 : 0.998;
    const shotBox = { x: shot.x - shot.radius, y: shot.y - shot.radius, w: shot.radius * 2, h: shot.radius * 2 };
    enemies.forEach((enemy) => {
      if (enemy.hpNow > 0 && intersects(shotBox, bodyBox(enemy))) {
        const stun = shot.type === "ice" || shot.type === "electric" ? 60 : shot.type === "water" ? 34 : 16;
        damageEnemy(enemy, shot.damage, shot.type === "water" ? 12 : 9, shot.color, stun);
        addEffect(`${shot.type}Impact`, shot.x, shot.y, shot.color, player.dir, shot.radius * 3);
        shot.life = 0;
      }
    });
    spawnParticles(shot.x, shot.y, shot.color, shot.type === "water" ? 2 : 1, 4);
    if (shot.life <= 0 || shot.x < -80 || shot.x > canvas.width + 80) projectiles.splice(i, 1);
  }
}

function updateParticles() {
  for (let i = particles.length - 1; i >= 0; i -= 1) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.22;
    p.life -= 1;
    if (p.life <= 0) particles.splice(i, 1);
  }
}

function updateEffects() {
  for (let i = effects.length - 1; i >= 0; i -= 1) {
    effects[i].life -= 1;
    if (effects[i].life <= 0) effects.splice(i, 1);
  }
}

function clearLevel() {
  gameState = "levelclear";
  player.hpNow = clamp(player.hpNow + 18, 1, player.hp);
  player.energy = clamp(player.energy + 30, 0, 100);
  ui.roundStatus.textContent = `第 ${level} 關通過`;
  ui.upgradePanel.classList.remove("is-hidden");
  ui.levelLayer.classList.remove("is-hidden");
  ui.upgradeNote.textContent = `${player.name} Lv ${level + 1}`;
  addEffect("clear", canvas.width / 2, 230, elements[player.element].light, 1, 250);
  playClearSound();
  updateUi();
}

function applyUpgrade(type) {
  if (gameState !== "levelclear") return;
  if (type === "power") player.powerBonus += 2;
  if (type === "speed") player.speedBonus += 0.28;
  if (type === "hp") {
    player.hpBonus += 18;
    player.hpNow += 18;
  }
  if (type === "balanced") {
    player.powerBonus += 1;
    player.speedBonus += 0.12;
    player.hpBonus += 8;
    player.hpNow += 8;
  }
  level += 1;
  wave += 1;
  selectedScene = (selectedScene + 1) % scenes.length;
  player = makePlayer(true);
  renderSceneCard();
  startLevel();
}

function update() {
  if (paused) return;
  levelStartGrace = Math.max(0, levelStartGrace - 1);
  if (gameState === "playing") {
    updatePlayer();
    updateEnemies();
    updateProjectiles();
  }
  updateParticles();
  updateEffects();
  cameraShake = Math.max(0, cameraShake - 0.6);
  updateUi();
}

function drawScene(scene) {
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, scene.sky[0]);
  grad.addColorStop(0.6, scene.sky[1]);
  grad.addColorStop(0.61, scene.floor);
  grad.addColorStop(1, "#111416");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  ctx.globalAlpha = 0.9;
  drawAnimeStreet(scene);
  ctx.restore();

  const moodDrawers = {
    crossing: drawCrossing,
    alley: drawAlley,
    overpass: drawOverpass,
    rainstreet: drawRainStreet,
    snowstation: drawSnowStation,
    nightmarket: drawNightMarket,
    dock: drawDock,
    coast: drawCoast,
    akiba: drawAkiba,
    park: drawPark,
  };
  moodDrawers[scene.mood]?.(scene);

  drawFloor(scene);
}

function drawAnimeStreet(scene) {
  ctx.save();
  ctx.globalAlpha = 0.33;
  for (let i = 0; i < 8; i += 1) {
    const x = i * 145 - 48;
    const h = 118 + ((i * 53) % 126);
    ctx.fillStyle = i % 2 ? "#111820" : "#243039";
    ctx.fillRect(x, 265 - h, 96, h + 95);
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 2;
    for (let y = 170; y < 290; y += 24) ctx.strokeRect(x + 14, y, 18, 10);
  }
  ctx.restore();

  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 430);
  ctx.lineTo(430, 316);
  ctx.lineTo(canvas.width, 430);
  ctx.stroke();
}

function drawFloor(scene) {
  ctx.fillStyle = scene.floor;
  ctx.fillRect(0, 430, canvas.width, 110);
  ctx.fillStyle = "rgba(255,255,255,0.13)";
  ctx.fillRect(0, 430, canvas.width, 4);
  ctx.strokeStyle = "rgba(0,0,0,0.2)";
  for (let x = -30; x < canvas.width; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 430);
    ctx.lineTo(x + 38, 540);
    ctx.stroke();
  }
}

function drawCrossing(scene) {
  ctx.strokeStyle = "rgba(255,255,255,0.68)";
  ctx.lineWidth = 8;
  for (let i = 0; i < 8; i += 1) {
    ctx.beginPath();
    ctx.moveTo(120 + i * 74, 424);
    ctx.lineTo(72 + i * 98, 500);
    ctx.stroke();
  }
  drawBillboards(scene.trim);
}

function drawAlley(scene) {
  drawBillboards(scene.trim);
  ctx.fillStyle = "#242126";
  ctx.fillRect(55, 264, 116, 166);
  ctx.fillRect(790, 238, 110, 192);
  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.strokeRect(55, 264, 116, 166);
  ctx.strokeRect(790, 238, 110, 192);
}

function drawOverpass(scene) {
  ctx.fillStyle = "#2f363c";
  ctx.fillRect(0, 245, canvas.width, 70);
  ctx.fillStyle = scene.trim;
  for (let x = 0; x < canvas.width; x += 96) ctx.fillRect(x, 300, 48, 8);
  drawRail("#d6dde2");
}

function drawRainStreet(scene) {
  ctx.strokeStyle = "rgba(182,244,255,0.44)";
  ctx.lineWidth = 2;
  for (let x = 20; x < canvas.width; x += 42) {
    ctx.beginPath();
    ctx.moveTo(x, 60);
    ctx.lineTo(x - 22, 170);
    ctx.stroke();
  }
  drawRail(scene.trim);
}

function drawSnowStation(scene) {
  ctx.fillStyle = "rgba(255,255,255,0.86)";
  for (let i = 0; i < 30; i += 1) {
    ctx.beginPath();
    ctx.arc((i * 89) % canvas.width, 40 + ((i * 47) % 270), 2 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#eff8fb";
  ctx.fillRect(0, 398, canvas.width, 24);
}

function drawNightMarket(scene) {
  for (let i = 0; i < 7; i += 1) {
    ctx.fillStyle = i % 2 ? scene.trim : "#ff5ea8";
    ctx.fillRect(72 + i * 126, 142 + (i % 2) * 30, 84, 36);
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.fillRect(82 + i * 126, 154 + (i % 2) * 30, 44, 6);
  }
}

function drawDock(scene) {
  ctx.fillStyle = "#9a5d35";
  for (let i = 0; i < 6; i += 1) ctx.fillRect(90 + i * 142, 350 - (i % 2) * 24, 72, 80);
  drawRail(scene.trim);
}

function drawCoast(scene) {
  ctx.fillStyle = "rgba(255,255,255,0.82)";
  ctx.beginPath();
  ctx.arc(720, 90, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  for (let x = 0; x < canvas.width; x += 86) {
    ctx.beginPath();
    ctx.arc(x, 396, 35, Math.PI, 0);
    ctx.stroke();
  }
}

function drawAkiba(scene) {
  drawBillboards(scene.trim);
  ctx.fillStyle = "rgba(255,233,93,0.18)";
  for (let i = 0; i < 5; i += 1) ctx.fillRect(135 + i * 155, 218, 90, 52);
}

function drawPark(scene) {
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  for (let i = 0; i < 8; i += 1) {
    ctx.beginPath();
    ctx.arc(90 + i * 118, 76 + (i % 2) * 18, 2 + i, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "rgba(65,107,55,0.62)";
  for (let x = 44; x < canvas.width; x += 140) {
    ctx.beginPath();
    ctx.arc(x, 335, 44, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawBillboards(color) {
  for (let i = 0; i < 5; i += 1) {
    ctx.fillStyle = i % 2 ? color : "#50d5b7";
    ctx.fillRect(110 + i * 155, 128 + (i % 2) * 34, 86, 38);
    ctx.strokeStyle = "rgba(255,255,255,0.26)";
    ctx.strokeRect(110 + i * 155, 128 + (i % 2) * 34, 86, 38);
  }
}

function drawRail(color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 386);
  ctx.lineTo(canvas.width, 386);
  ctx.stroke();
  for (let x = 20; x < canvas.width; x += 84) {
    ctx.beginPath();
    ctx.moveTo(x, 386);
    ctx.lineTo(x + 22, 430);
    ctx.stroke();
  }
}

function drawEntity(entity, isPlayer = false) {
  if (entity.isDemon) {
    drawDemon(entity);
    drawHealthBar(entity, false);
    return;
  }

  const blink = entity.hurtTimer > 0 && Math.floor(entity.hurtTimer / 3) % 2 === 0;
  ctx.save();
  ctx.translate(entity.x, entity.y);
  ctx.scale(entity.dir, 1);

  ctx.fillStyle = "rgba(0,0,0,0.28)";
  ctx.beginPath();
  ctx.ellipse(0, 6, 31, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  if (!blink) {
    drawFighterBody(entity, isPlayer);
  }

  if (isPlayer && entity.attackFlash > 0) {
    ctx.globalAlpha = 0.62;
    ctx.fillStyle = elements[entity.element].color;
    ctx.beginPath();
    ctx.ellipse(entity.range * 0.55, -48, entity.range * 0.52, 26, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
  drawHealthBar(entity, isPlayer);
}

function drawFighterBody(entity, isPlayer) {
  const wide = entity.build === "sumo" || entity.build === "wrestler";
  const slim = entity.build === "ninja" || entity.build === "fencer" || entity.build === "runner";
  const torsoW = wide ? 48 : slim ? 30 : 38;
  const torsoH = wide ? 52 : 48;
  const headY = -entity.h + 18;

  ctx.fillStyle = entity.pants;
  ctx.fillRect(-torsoW * 0.42, -34, 14, 40);
  ctx.fillRect(torsoW * 0.08, -34, 14, 40);
  ctx.fillStyle = "#151719";
  ctx.fillRect(-torsoW * 0.48, -7, 18, 12);
  ctx.fillRect(torsoW * 0.02, -7, 18, 12);

  ctx.fillStyle = entity.outfit;
  roundedRect(-torsoW / 2, -entity.h + 34, torsoW, torsoH, 8);
  ctx.fill();
  ctx.strokeStyle = entity.accent;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-torsoW / 2 + 6, -entity.h + 48);
  ctx.lineTo(torsoW / 2 - 6, -entity.h + 70);
  ctx.stroke();

  ctx.fillStyle = isPlayer ? entity.accent : "#202326";
  const armY = -entity.h + 50;
  ctx.fillRect(-torsoW / 2 - 10, armY, 13, 35);
  ctx.fillRect(torsoW / 2 - 3, armY, 13, 35);

  ctx.fillStyle = entity.skin;
  ctx.beginPath();
  ctx.arc(0, headY, 17, 0, Math.PI * 2);
  ctx.fill();
  drawHair(entity, headY);

  ctx.fillStyle = "#101316";
  ctx.fillRect(5, headY - 3, 5, 5);
  if (entity.build === "boxer") {
    ctx.fillStyle = entity.accent;
    ctx.fillRect(-30, -entity.h + 60, 14, 18);
    ctx.fillRect(16, -entity.h + 60, 14, 18);
  }
  if (entity.build === "fencer") {
    ctx.strokeStyle = entity.accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(22, -entity.h + 58);
    ctx.lineTo(58, -entity.h + 48);
    ctx.stroke();
  }
  if (entity.build === "medic") {
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -entity.h + 50);
    ctx.lineTo(0, -entity.h + 64);
    ctx.moveTo(-7, -entity.h + 57);
    ctx.lineTo(7, -entity.h + 57);
    ctx.stroke();
  }
}

function drawHair(entity, headY) {
  ctx.fillStyle = entity.hairColor;
  if (entity.hair === "spike") {
    for (let i = -2; i <= 2; i += 1) {
      ctx.beginPath();
      ctx.moveTo(i * 7, headY - 14);
      ctx.lineTo(i * 7 + 6, headY - 30 - Math.abs(i) * 2);
      ctx.lineTo(i * 7 + 12, headY - 12);
      ctx.fill();
    }
  } else if (entity.hair === "long") {
    roundedRect(-18, headY - 18, 16, 50, 8);
    ctx.fill();
  } else if (entity.hair === "mohawk") {
    ctx.fillRect(-5, headY - 32, 10, 24);
  } else if (entity.hair === "bun" || entity.hair === "topknot") {
    ctx.beginPath();
    ctx.arc(0, headY - 22, 9, 0, Math.PI * 2);
    ctx.fill();
  } else if (entity.hair === "tail" || entity.hair === "pigtail") {
    ctx.beginPath();
    ctx.arc(-16, headY - 4, 8, 0, Math.PI * 2);
    ctx.arc(16, headY - 4, entity.hair === "pigtail" ? 8 : 4, 0, Math.PI * 2);
    ctx.fill();
  } else if (entity.hair === "curly") {
    for (let i = -2; i <= 2; i += 1) {
      ctx.beginPath();
      ctx.arc(i * 7, headY - 18, 8, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    roundedRect(-16, headY - 21, 32, 18, 8);
    ctx.fill();
  }
}

function drawDemon(entity) {
  const blink = entity.hurtTimer > 0 && Math.floor(entity.hurtTimer / 3) % 2 === 0;
  ctx.save();
  ctx.translate(entity.x, entity.y);
  ctx.scale(entity.dir, 1);
  ctx.fillStyle = "rgba(0,0,0,0.36)";
  ctx.beginPath();
  ctx.ellipse(0, 8, 48, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  if (!blink) {
    ctx.fillStyle = "#17121c";
    roundedRect(-26, -106, 52, 96, 18);
    ctx.fill();
    ctx.strokeStyle = entity.color;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = entity.color;
    for (let i = 0; i < 6; i += 1) {
      ctx.beginPath();
      ctx.ellipse(Math.cos(i) * 18, -116 + Math.sin(i) * 10, 12, 28, i, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#0c080f";
    ctx.beginPath();
    ctx.arc(0, -112, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#f2e7ff";
    ctx.lineWidth = 2;
    for (let i = -2; i <= 2; i += 1) {
      ctx.beginPath();
      ctx.moveTo(i * 7, -126);
      ctx.lineTo(i * 5, -98);
      ctx.stroke();
    }

    ctx.strokeStyle = entity.color;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-23, -75);
    ctx.quadraticCurveTo(-66, -60, -55, -24);
    ctx.moveTo(23, -75);
    ctx.quadraticCurveTo(68, -58, 58, -22);
    ctx.stroke();
  }
  ctx.restore();
}

function roundedRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
}

function drawHealthBar(entity, isPlayer) {
  const width = isPlayer ? 154 : entity.isDemon ? 86 : 54;
  const x = entity.x - width / 2;
  const y = entity.y - entity.h - (isPlayer ? 32 : 18);
  ctx.fillStyle = "rgba(0,0,0,0.36)";
  ctx.fillRect(x, y, width, 8);
  ctx.fillStyle = entity.isDemon ? "#bc285f" : entity.hpNow / entity.hp > 0.35 ? "#50d5b7" : "#ff6b6b";
  ctx.fillRect(x, y, width * clamp(entity.hpNow / entity.hp, 0, 1), 8);
  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.strokeRect(x, y, width, 8);
}

function drawEffects() {
  effects.forEach((effect) => {
    const t = effect.life / effect.maxLife;
    ctx.save();
    ctx.globalAlpha = clamp(t, 0, 1);
    ctx.translate(effect.x, effect.y);
    ctx.scale(effect.dir, 1);
    ctx.strokeStyle = effect.color;
    ctx.fillStyle = effect.color;
    ctx.lineWidth = 5;

    if (effect.type.includes("fire")) {
      ctx.beginPath();
      ctx.arc(0, 0, effect.radius * (1 - t * 0.35), -0.5, Math.PI * 1.4);
      ctx.stroke();
      ctx.globalAlpha *= 0.3;
      ctx.fill();
    } else if (effect.type.includes("water")) {
      for (let i = 0; i < 3; i += 1) {
        ctx.beginPath();
        ctx.ellipse(i * 18, Math.sin(i + t * 8) * 12, effect.radius * 0.34, 16, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (effect.type.includes("ice")) {
      for (let i = 0; i < 8; i += 1) {
        ctx.save();
        ctx.rotate((Math.PI * 2 * i) / 8);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(effect.radius * (1 - t * 0.2), 0);
        ctx.stroke();
        ctx.restore();
      }
    } else if (effect.type.includes("electric")) {
      ctx.beginPath();
      for (let i = 0; i < 7; i += 1) {
        const x = -effect.radius / 2 + i * (effect.radius / 6);
        const y = (i % 2 ? -26 : 22) * t;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    } else if (effect.type === "heal" || effect.type === "clear") {
      ctx.beginPath();
      ctx.arc(0, 0, effect.radius * (1 - t * 0.35), 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.ellipse(0, 0, effect.radius * 0.45, 26, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  });
}

function lighten(hex, amount) {
  const value = Number.parseInt(hex.slice(1), 16);
  const r = clamp((value >> 16) + amount, 0, 255);
  const g = clamp(((value >> 8) & 255) + amount, 0, 255);
  const b = clamp((value & 255) + amount, 0, 255);
  return `rgb(${r}, ${g}, ${b})`;
}

function drawHud() {
  if (!player) return;
  ctx.save();
  ctx.fillStyle = "rgba(8,12,14,0.58)";
  ctx.fillRect(22, 18, 352, 82);
  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.strokeRect(22, 18, 352, 82);
  ctx.fillStyle = "#f6f3ea";
  ctx.font = "800 18px system-ui";
  ctx.fillText(player.name, 42, 45);
  ctx.fillStyle = "#50d5b7";
  ctx.fillRect(42, 58, 250 * clamp(player.hpNow / player.hp, 0, 1), 9);
  ctx.fillStyle = elements[player.element].color;
  ctx.fillRect(42, 76, 250 * clamp(player.energy / 100, 0, 1), 7);
  ctx.fillStyle = "rgba(246,243,234,0.8)";
  ctx.font = "700 14px system-ui";
  ctx.fillText(`Lv ${level}   Wave ${wave}   KO ${score}   Heal ${healUses}`, 610, 45);
  ctx.restore();
}

function drawProjectiles() {
  projectiles.forEach((shot) => {
    ctx.save();
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = shot.color;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    if (shot.type === "ice") {
      ctx.translate(shot.x, shot.y);
      ctx.rotate(shot.x * 0.02);
      ctx.beginPath();
      ctx.moveTo(shot.radius * 1.4, 0);
      ctx.lineTo(0, -shot.radius);
      ctx.lineTo(-shot.radius * 1.6, 0);
      ctx.lineTo(0, shot.radius);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (shot.type === "water") {
      ctx.beginPath();
      ctx.ellipse(shot.x, shot.y, shot.radius * 1.4, shot.radius * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(shot.x, shot.y, shot.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  });
}

function drawParticles() {
  particles.forEach((p) => {
    ctx.save();
    ctx.globalAlpha = clamp(p.life / 36, 0, 1);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

function drawMenuOverlay() {
  if (gameState !== "menu" && gameState !== "gameover" && gameState !== "levelclear") return;
  ctx.save();
  ctx.fillStyle = "rgba(7, 10, 12, 0.58)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#f6f3ea";
  ctx.textAlign = "center";
  ctx.font = "900 52px system-ui";
  const title = gameState === "gameover" ? "挑戰結束" : gameState === "levelclear" ? "關卡通過" : "街角小隊";
  ctx.fillText(title, canvas.width / 2, 205);
  ctx.font = "800 20px system-ui";
  ctx.fillStyle = gameState === "levelclear" ? elements[player.element].light : "#f2b94b";
  const sub = gameState === "gameover" ? `擊倒 ${score} 人，第 ${level} 關` : gameState === "levelclear" ? "選擇一項能力升級" : "選好隊員，進場開打";
  ctx.fillText(sub, canvas.width / 2, 248);
  if (gameState === "levelclear") {
    ctx.font = "700 15px system-ui";
    ctx.fillStyle = "rgba(246,243,234,0.78)";
    ctx.fillText(`${player.name}  生命 ${Math.ceil(player.hpNow)}/${player.hp}  力量 ${player.power}  速度 ${player.speed.toFixed(1)}`, canvas.width / 2, 282);
  }
  ctx.restore();
}

function draw() {
  const scene = scenes[selectedScene];
  ctx.save();
  if (cameraShake > 0) {
    ctx.translate((Math.random() - 0.5) * cameraShake, (Math.random() - 0.5) * cameraShake);
  }
  drawScene(scene);
  drawEffects();
  if (player) drawEntity(player, true);
  enemies.forEach((enemy) => drawEntity(enemy));
  drawProjectiles();
  drawParticles();
  ctx.restore();
  drawHud();
  drawMenuOverlay();
}

function loop(time) {
  try {
    const delta = time - lastTime;
    lastTime = time;
    if (delta < 80) update();
    draw();
    requestAnimationFrame(loop);
  } catch (error) {
    gameState = "gameover";
    ui.roundStatus.textContent = "遊戲錯誤，請按重開";
    console.error(error);
  }
}

function ensureAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") audioCtx.resume();
}

function tone(freq, duration, type = "square", gain = 0.035) {
  if (!audioCtx || !musicOn) return;
  const osc = audioCtx.createOscillator();
  const amp = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, audioCtx.currentTime);
  amp.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
  osc.connect(amp);
  amp.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

function startMusic() {
  ensureAudio();
  musicOn = true;
  clearInterval(musicTimer);
  const bass = [110, 110, 146.8, 110, 164.8, 146.8, 98, 123.5];
  const lead = [440, 0, 523.25, 0, 659.25, 587.33, 523.25, 0];
  musicTimer = setInterval(() => {
    const i = beat % bass.length;
    tone(bass[i], 0.12, "sawtooth", 0.028);
    if (lead[i]) tone(lead[i], 0.08, "square", 0.018);
    if (beat % 4 === 0) tone(55, 0.06, "triangle", 0.05);
    beat += 1;
  }, 145);
  updateUi();
}

function stopMusic() {
  musicOn = false;
  clearInterval(musicTimer);
  updateUi();
}

function toggleMusic() {
  if (musicOn) stopMusic();
  else startMusic();
}

function playHitSound(element) {
  if (!musicOn || !audioCtx) return;
  const freq = { fire: 220, water: 330, ice: 520, electric: 760 }[element] ?? 330;
  tone(freq, 0.04, element === "electric" ? "square" : "triangle", 0.025);
}

function playSpecialSound(element) {
  if (!musicOn || !audioCtx) return;
  const base = { fire: 196, water: 247, ice: 392, electric: 659 }[element] ?? 330;
  tone(base, 0.09, "sawtooth", 0.04);
  setTimeout(() => tone(base * 1.5, 0.08, "square", 0.03), 50);
}

function playClearSound() {
  if (!musicOn || !audioCtx) return;
  [392, 523.25, 659.25, 783.99].forEach((freq, index) => {
    setTimeout(() => tone(freq, 0.12, "triangle", 0.04), index * 70);
  });
}

function inputKey(event) {
  const byCode = {
    ArrowLeft: "arrowleft",
    ArrowRight: "arrowright",
    ArrowUp: "arrowup",
    ArrowDown: "arrowdown",
    KeyA: "a",
    KeyD: "d",
    KeyW: "w",
    KeyJ: "j",
    KeyK: "k",
    KeyH: "h",
    KeyP: "p",
    KeyM: "m",
    Digit1: "1",
    Digit2: "2",
    Digit3: "3",
    Digit4: "4",
    Numpad1: "1",
    Numpad2: "2",
    Numpad3: "3",
    Numpad4: "4",
    Enter: "enter",
    Space: " ",
  };
  return byCode[event.code] || event.key.toLowerCase();
}

function handleCommand(key) {
  if (key === "p" && gameState === "playing") {
    paused = !paused;
    ui.pauseLayer.classList.toggle("is-hidden", !paused);
  }
  if (key === "h") useHeal();
  if (key === "m") toggleMusic();
  if (gameState === "levelclear") {
    if (key === "1") applyUpgrade("power");
    if (key === "2") applyUpgrade("speed");
    if (key === "3") applyUpgrade("hp");
    if (key === "4") applyUpgrade("balanced");
  }
  if (key === "enter" && gameState !== "playing" && gameState !== "levelclear") resetGame();
}

function handleKeyDown(event) {
  const key = inputKey(event);
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " ", "j", "k", "p", "w", "a", "s", "d", "h", "m", "1", "2", "3", "4", "enter"].includes(key)) {
    event.preventDefault();
  }
  handleCommand(key);
  keys.add(key);
}

function handleKeyUp(event) {
  keys.delete(inputKey(event));
}

document.addEventListener("keydown", handleKeyDown);
document.addEventListener("keyup", handleKeyUp);
window.addEventListener("blur", () => keys.clear());

ui.startBtn.addEventListener("click", resetGame);
ui.restartBtn.addEventListener("click", resetGame);
ui.healBtn.addEventListener("click", useHeal);
ui.musicBtn.addEventListener("click", toggleMusic);
document.querySelectorAll("[data-upgrade]").forEach((button) => {
  button.addEventListener("click", () => applyUpgrade(button.dataset.upgrade));
});

document.querySelectorAll("[data-hold-key]").forEach((button) => {
  const key = button.dataset.holdKey;
  const press = (event) => {
    event.preventDefault();
    canvas.focus();
    keys.add(key);
    button.classList.add("is-pressed");
  };
  const release = (event) => {
    event.preventDefault();
    keys.delete(key);
    button.classList.remove("is-pressed");
  };
  const tap = (event) => {
    event.preventDefault();
    canvas.focus();
    if (key === "w") playerJump();
    if (key === "j") playerAttack();
    if (key === "k") playerSpecial();
  };
  button.addEventListener("pointerdown", press);
  button.addEventListener("pointerup", release);
  button.addEventListener("pointercancel", release);
  button.addEventListener("pointerleave", release);
  button.addEventListener("click", tap);
});

document.querySelectorAll("[data-action='heal']").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    useHeal();
  });
});

ui.randomPick.addEventListener("click", () => {
  selectedFighter = Math.floor(Math.random() * fighters.length);
  selectedScene = Math.floor(Math.random() * scenes.length);
  player = makePlayer(false);
  renderCharacterGrid();
  renderSceneCard();
  draw();
});

ui.nextScene.addEventListener("click", () => {
  selectedScene = (selectedScene + 1) % scenes.length;
  renderSceneCard();
  draw();
});

player = makePlayer(false);
renderCharacterGrid();
renderSceneCard();
updateUi();
draw();
window.__miniBrawler = {
  debugClear: clearLevel,
  startAs: (fighterIndex = 0) => {
    selectedFighter = clamp(Math.floor(fighterIndex), 0, fighters.length - 1);
    player = makePlayer(false);
    renderCharacterGrid();
    resetGame();
  },
  killEnemies: () => {
    enemies.forEach((enemy) => {
      enemy.hpNow = 0;
      enemy.y = 430;
    });
    updateEnemies();
  },
  chooseUpgrade: applyUpgrade,
  getState: () => ({
    gameState,
    level,
    wave,
    score,
    healUses,
    selectedScene,
    hp: player?.hpNow,
    energy: player?.energy,
    enemies: enemies.map((enemy) => ({
      name: enemy.name,
      x: Math.round(enemy.x),
      y: Math.round(enemy.y),
      hp: Math.round(enemy.hpNow),
      demon: !!enemy.isDemon,
      visible: enemy.x > -80 && enemy.x < canvas.width + 80,
    })),
    visibleEnemies: enemies.filter((enemy) => enemy.hpNow > 0 && enemy.x > -80 && enemy.x < canvas.width + 80).length,
  }),
};

function runAutoSweep() {
  const report = document.createElement("pre");
  report.id = "testReport";
  report.style.cssText = "position:fixed;left:8px;bottom:8px;z-index:50;max-width:520px;max-height:260px;overflow:auto;padding:10px;border:1px solid #50d5b7;background:#071012;color:#f6f3ea;font:12px monospace;";
  document.body.appendChild(report);

  const failures = [];
  const lines = [];
  for (let fighterIndex = 0; fighterIndex < fighters.length; fighterIndex += 1) {
    selectedFighter = fighterIndex;
    selectedScene = 0;
    level = 1;
    wave = 1;
    score = 0;
    healUses = 1;
    player = makePlayer(false);
    renderCharacterGrid();
    startLevel();

    for (let targetLevel = 1; targetLevel <= 8; targetLevel += 1) {
      const visible = enemies.filter((enemy) => enemy.hpNow > 0 && enemy.x > -80 && enemy.x < canvas.width + 80).length;
      const alive = enemies.filter((enemy) => enemy.hpNow > 0).length;
      if (gameState !== "playing" || alive === 0 || visible === 0) {
        failures.push(`${fighters[fighterIndex].name} L${targetLevel}: state=${gameState} alive=${alive} visible=${visible}`);
      }

      if (targetLevel === 4 && enemies.length) {
        enemies.forEach((enemy) => {
          enemy.x = canvas.width / 2;
          enemy.y = -260;
          enemy.vy = -12;
        });
        for (let frame = 0; frame < 70; frame += 1) updateEnemies();
        const rescued = enemies.filter(enemyIsOnStage).length;
        if (rescued === 0) failures.push(`${fighters[fighterIndex].name} L4: offscreen rescue failed`);
      }

      if (targetLevel === 1 && enemies.length) {
        enemies.forEach((enemy) => {
          enemy.hpNow = 0;
          enemy.y = 240;
        });
        updateEnemies();
        if (gameState !== "levelclear") failures.push(`${fighters[fighterIndex].name} L1: airborne death clear failed (${gameState})`);
        if (targetLevel < 8) {
          applyUpgrade("balanced");
          continue;
        }
      }

      enemies.forEach((enemy) => {
        enemy.hpNow = 0;
        enemy.y = 430;
      });
      updateEnemies();

      if (targetLevel < 8) {
        if (gameState !== "levelclear") failures.push(`${fighters[fighterIndex].name} L${targetLevel}: clear failed (${gameState})`);
        applyUpgrade("balanced");
        if (gameState !== "playing" || level !== targetLevel + 1) {
          failures.push(`${fighters[fighterIndex].name} -> L${targetLevel + 1}: advance failed state=${gameState} level=${level}`);
        }
      }
    }
    lines.push(`${fighters[fighterIndex].name}: checked to L8`);
  }

  const result = failures.length ? `FAIL\\n${failures.join("\\n")}` : "PASS";
  report.textContent = `${result}\\n${lines.join("\\n")}`;
  ui.roundStatus.textContent = failures.length ? "自動測試發現問題" : "自動測試通過";
}

if (new URLSearchParams(window.location.search).has("autosweep")) {
  setTimeout(runAutoSweep, 150);
}
requestAnimationFrame(loop);
