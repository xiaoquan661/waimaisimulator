// 从可读源码抽取静态数据表，生成 data/lane-delivery-data.json（v2）。
// 自 M2 起：源码是真源（具名字段对象），本脚本单向导出 JSON 供文档/校验消费。
// 运行: node tools/extract-data.cjs
const fs = require("fs");
const path = require("path");
const parser = require("C:/zuihouyiwu/node_modules/@babel/parser");
const traverse = require("C:/zuihouyiwu/node_modules/@babel/traverse").default;

const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src/game/lane-delivery.readable.js");
const OUT = path.join(ROOT, "data/lane-delivery-data.json");

const source = fs.readFileSync(SRC, "utf8");
const ast = parser.parse(source, { sourceType: "module" });

const wanted = new Set([
  "VEHICLES",
  "SHOPS",
  "DESTINATIONS",
  "FOODS",
  "EQUIPMENT",
  "WORLD_UNITS_PER_KM",
  "STAMINA_REGEN_PER_SEC",
  "REST_REGEN_PER_SEC",
  "REST_RESUME_STAMINA",
  "STAMINA_SNACK_PRICE",
  "STAMINA_SNACK_GAIN",
  "BOOST_FRACTION",
  "FEED_WEIGHT",
  "FEED_UNLOCK",
  "FEE_PREMIUM",
  "PACK",
  "GAME_SECONDS_PER_HOUR",
  "RUSH_HOURS",
  "RUSH_FEE_MULT",
  "RUSH_TIME_MULT",
  "RUSH_OFFERS",
  "BASE_OFFERS",
  "STREAK_STEP",
  "STREAK_CAP",
  "TIP_RATE",
  "SPEED_ARCADE",
  "BOOST_CHARGES",
  "BOOST_COOLDOWN_MS",
  "BOOST_EMERGENCY_FRAC",
  "BOOST_EMERGENCY_MULT",
  "SMOOTH_SPEED",
  "SMOOTH_BUMP",
  "PIGGY_FEE",
  "PIGGY_TIME",
  "LOAD_SCORE_GATE",
  "LOAD_BONUS_RATE",
  "EVENT_GAP_SEC",
  "COMP_CAP"
]);
const raw = {};

traverse(ast, {
  VariableDeclarator(p) {
    const name = p.node.id.type === "Identifier" ? p.node.id.name : null;
    if (!name || !wanted.has(name)) return;
    const result = p.get("init").evaluate();
    if (result.confident) raw[name] = result.value;
  }
});

for (const key of wanted) {
  if (!(key in raw)) {
    console.error(`missing binding in source: ${key}`);
    process.exit(1);
  }
}

const vehicles = raw.VEHICLES.map((v, level) => ({
  level,
  name: v.name,
  packWidth: v.boxW,
  packHeight: v.boxH,
  boxCount: v.boxes,
  price: v.price,
  speedKmh: v.kmh,
  staminaPerKm: v.staminaPerKm,
  packCanvasWidth: 2 * raw.PACK.startX + v.boxW * v.boxes + raw.PACK.gap * (v.boxes - 1),
  cargoCapacity: v.boxW * v.boxH * v.boxes * 0.72,
  baseStability: Math.min(95, 35 + level * 2.8)
}));

const foods = raw.FOODS.map((f, index) => ({
  index,
  name: f.name,
  width: f.w,
  height: f.h,
  color: f.color,
  volume: f.w * f.h,
  value: f.value,
  toleranceDeg: f.tolerance
}));

const data = {
  meta: {
    title: "巷里速递",
    subtitle: "LANE DELIVERY / 把热爱准时送达",
    author: "刘宇",
    source: "https://www.ohmygame.ai/g/92rn54",
    iframe: "https://g-f1c4d388-9694-4a14-b6cc-91b596fa7e39.ohmygame.zone/",
    saveKey: "delivery-save",
    saveVersion: 4,
    engine: "Canvas 2D + matter-js",
    variant: "optimized (M2 策略经营 + M6 决策注入，自动寻路保留)",
    lastExtracted: "2026-12-09"
  },
  world: {
    mapCanvas: { width: 1800, height: 1040 },
    packCanvas: { width: raw.PACK.canvasW, height: raw.PACK.canvasH },
    worldUnitsPerKm: raw.WORLD_UNITS_PER_KM,
    gridStep: { x: 180, y: 160 },
    startPos: { x: 120, y: 90 },
    packBaselineY: raw.PACK.floorY,
    staminaMax: 100,
    staminaRegenPerSec: raw.STAMINA_REGEN_PER_SEC,
    regenWhileMoving: false,
    restRegenPerSec: raw.REST_REGEN_PER_SEC,
    restResumeStamina: raw.REST_RESUME_STAMINA,
    dailyStretchBonus: 20,
    snackPrice: raw.STAMINA_SNACK_PRICE,
    snackGain: raw.STAMINA_SNACK_GAIN,
    boostFraction: raw.BOOST_FRACTION,
    boostCharges: raw.BOOST_CHARGES,
    boostCooldownMs: raw.BOOST_COOLDOWN_MS,
    boostEmergency: { frac: raw.BOOST_EMERGENCY_FRAC, mult: raw.BOOST_EMERGENCY_MULT },
    bumpFlashMs: 450,
    postRewardLockMs: 450
  },
  shops: raw.SHOPS,
  destinations: raw.DESTINATIONS,
  foods,
  vehicles,
  speedArcade: raw.SPEED_ARCADE,
  speedUnits: vehicles.map((v) => v.speedKmh * raw.WORLD_UNITS_PER_KM * raw.SPEED_ARCADE / 3600),
  orderRules: {
    offerCount: 3,
    minItems: 1,
    maxItems: 3,
    kindWeights: raw.FEED_WEIGHT,
    unlockDone: raw.FEED_UNLOCK,
    feePremium: raw.FEE_PREMIUM,
    feeFormula: "round((20 + k*5 + (n-1)*8) * premium[k])",
    itemCap: "n = 1..min(3, maxItemsThatGeometricallyFit(k))",
    offerSpawn: "a=120+(id%9)*180,90+(id%6)*160; b=120+((id+2)%9)*180,90+((id+1)%6)*160",
    deadlineFormula: "ceil(distance/speedUnitsPerSec*1.2+150) gameSec seconds",
    latePenalty: "factor = clamp(1 - 0.04*lateMinutes, 0.25, 1); fee *= factor",
    compensationCap: raw.COMP_CAP,
    capFormula: "compensation = min(sumItemDamage, round(gross * 0.6)); net >= 0.4*gross >= 0",
    payoutFormula: "round(fee*lateFactor*(thermal?1.2:1)) - compensation",
    acceptCheck: "canFit: axis-aligned upright packing across boxes (replaces volume*0.72)",
    returnOrderFine: "round(fee*0.5), only offered when geometrically impossible"
  },
  equipment: raw.EQUIPMENT,
  mechanics: {
    rush: {
      secondsPerHour: raw.GAME_SECONDS_PER_HOUR,
      windows: raw.RUSH_HOURS,
      feeMultiplier: raw.RUSH_FEE_MULT,
      timeMultiplier: raw.RUSH_TIME_MULT,
      offers: raw.RUSH_OFFERS,
      baseOffers: raw.BASE_OFFERS
    },
    streak: {
      step: raw.STREAK_STEP,
      cap: raw.STREAK_CAP,
      trigger: "on-time (lateMin=0) and zero compensation; broken by late/damage/return"
    },
    tip: {
      rate: raw.TIP_RATE,
      trigger: "on-time and maxTilt < tolerance*0.5"
    }
  },
  derivedFormulas: {
    packWidth: "2*startX + boxW*boxes + gap*(boxes-1)",
    boxLayout: "x = startX + i*(boxW+gap); y = floorY - boxH",
    speedUnitsPerSec: "kmh*300/3600",
    staminaCost: "manhattanDistance/300*staminaPerKm[level]",
    stability: "min(95, 35+level*2.8+(equipmentLevel>=2?15:0))",
    bumpInterval: "max(30, 90 - speedUnitsPerSec()*4)",
    bumpImpulse: "base 0.0018/0.0045 * mass * (1 - stability/100*0.6) * (kmh/20)^1.2 * (suspension?0.55:1)",
    damageRatio: "clamp((maxTilt-tolerance)/(90-tolerance),0,1); sealed(360)=0",
    compensation: "round(value*damageRatio); recorded only while traveling"
  }
};

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(data, null, 2) + "\n", "utf8");
console.log(`wrote ${OUT}`);
console.log(`vehicles=${vehicles.length} foods=${foods.length} shops=${data.shops.length}`);
