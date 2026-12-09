// 从可读源码抽取静态数据表，生成 data/lane-delivery-data.json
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
  "FOODS",
  "SPEEDS_KMH",
  "WORLD_UNITS_PER_KM",
  "STAMINA_PER_KM",
  "STAMINA_REGEN_PER_SEC",
  "BOOST_FRACTION"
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

const vehicles = raw.VEHICLES.map((row, level) => {
  const [name, speedFactor, packWidth, packHeight, boxCount, price] = row;
  return {
    level,
    name,
    speedFactor,
    packWidth,
    packHeight,
    boxCount,
    price,
    speedKmh: raw.SPEEDS_KMH[level],
    packCanvasWidth: 72 + packWidth * boxCount + 22 * (boxCount - 1),
    cargoCapacity: packWidth * packHeight * boxCount * 0.72,
    baseStability: Math.min(95, 35 + level * 2.8),
    staminaPerKm: raw.STAMINA_PER_KM[level]
  };
});

const foods = raw.FOODS.map(([name, width, height, color], index) => ({
  index,
  name,
  width,
  height,
  color,
  volume: width * height,
  value: [32, 48, 26, 35, 68][index],
  toleranceDeg: [25, 360, 15, 10, 45][index]
}));

const data = {
  meta: {
    title: "巷里速递",
    subtitle: "LANE DELIVERY / 把热爱准时送达",
    author: "刘宇",
    source: "https://www.ohmygame.ai/g/92rn54",
    iframe: "https://g-f1c4d388-9694-4a14-b6cc-91b596fa7e39.ohmygame.zone/",
    saveKey: "delivery-save",
    saveVersion: 2,
    engine: "Canvas 2D + matter-js",
    lastExtracted: "2026-12-09"
  },
  world: {
    mapCanvas: { width: 1800, height: 1040 },
    packCanvas: { width: 900, height: 400 },
    worldUnitsPerKm: raw.WORLD_UNITS_PER_KM,
    gridStep: { x: 180, y: 160 },
    startPos: { x: 120, y: 90 },
    packBaselineY: 380,
    staminaMax: 100,
    staminaRegenPerSec: raw.STAMINA_REGEN_PER_SEC,
    boostFraction: raw.BOOST_FRACTION,
    bumpDistance: 70,
    bumpFlashMs: 450,
    postRewardLockMs: 450
  },
  shops: raw.SHOPS,
  foods,
  vehicles,
  speedsKmh: raw.SPEEDS_KMH,
  staminaPerKm: raw.STAMINA_PER_KM,
  orderRules: {
    offerCount: 3,
    minItems: 1,
    maxItems: 3,
    feeBase: 18,
    feePerFoodIndex: 4,
    feePerExtraItem: 6,
    destinations: ["青禾公寓", "湖畔小区", "创意园", "梧桐里"],
    offerSpawn: "a=120+(id%9)*180,90+(id%6)*160; b=120+((id+2)%9)*180,90+((id+1)%6)*160",
    deadlineFormula: "ceil(distance/speedUnitsPerSec*1.5+180) seconds",
    payoutFormula: "round(fee*(thermal?1.2:1)) - compensation"
  },
  equipment: [
    { id: "thermal", price: 45, effect: "配送费 +20%", effectKey: "grossFeeMultiplier", value: 1.2 },
    { id: "suspension", price: 90, effect: "稳定性 +15", effectKey: "stabilityBonus", value: 15 }
  ],
  derivedFormulas: {
    packWidth: "72 + packWidth*boxCount + 22*(boxCount-1)",
    capacityCheck: "sum(food.width*food.height) + add <= packWidth*packHeight*boxCount*0.72",
    speedUnitsPerSec: "speedKmh*300/3600",
    staminaCost: "manhattanDistance/300*staminaPerKm[level]",
    stability: "min(95, 35+level*2.8+(equipmentLevel>=2?15:0))",
    damageRatio: "clamp((maxTilt-tolerance)/(90-tolerance),0,1)",
    compensation: "round(value*damageRatio)",
    bumpIntervalUnits: 70,
    bumpImpulse: "x: direction*mass*0.0018*((100-stability)/100), y: -mass*0.0045*((100-stability)/100)"
  }
};

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(data, null, 2) + "\n", "utf8");
console.log(`wrote ${OUT}`);
console.log(`vehicles=${vehicles.length} foods=${foods.length} shops=${data.shops.length}`);
