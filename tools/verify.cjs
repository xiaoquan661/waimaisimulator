// 数据/公式/构建验收：不依赖浏览器，校验抽取数据与基线快照。
// 运行: node tools/verify.cjs
const fs = require("fs");
const path = require("path");
const esbuild = require("C:/zuihouyiwu/node_modules/esbuild");

const ROOT = path.resolve(__dirname, "..");
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, "data/lane-delivery-data.json"), "utf8"));
const BASE = JSON.parse(fs.readFileSync(path.join(ROOT, "data/playtest-baseline.json"), "utf8"));

let passed = 0;
const failures = [];
function check(name, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (ok) passed++;
  else failures.push(`${name}: got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
}
function near(name, actual, expected, eps = 1e-6) {
  if (Math.abs(actual - expected) <= eps) passed++;
  else failures.push(`${name}: got ${actual}, expected ${expected} (±${eps})`);
}

const v0 = DATA.vehicles[0];
const v1 = DATA.vehicles[1];
const v19 = DATA.vehicles[19];

// 车辆与配送箱
check("vehicle count", DATA.vehicles.length, 20);
check("food count", DATA.foods.length, 5);
check("shops", DATA.shops.length, 5);
check("v0 name", v0.name, "步行");
check("v0 speed", v0.speedKmh, 5);
check("v0 pack width", v0.packWidth, 240);
check("v0 pack width formula", v0.packCanvasWidth, 312);
check("v0 boxes", v0.boxCount, 1);
check("v0 capacity", v0.cargoCapacity, 240 * 145 * 0.72);
check("v0 stability", v0.baseStability, 35);
near("v0 stamina/km", v0.staminaPerKm, 30);
check("v1 price", v1.price, 60);
check("v1 pack width formula", v1.packCanvasWidth, 322);
check("v1 capacity", v1.cargoCapacity, 250 * 148 * 0.72);
near("v1 stability", v1.baseStability, 37.8);
check("v19 name", v19.name, "专业配送摩托");
check("v19 speed", v19.speedKmh, 45);
check("v19 boxes", v19.boxCount, 2);
check("v19 pack width formula", v19.packCanvasWidth, 72 + 328 * 2 + 22);
check("v19 capacity", v19.cargoCapacity, 328 * 195 * 2 * 0.72);
near("v19 stability", v19.baseStability, 88.2);
near("v19 stability + suspension", Math.min(95, v19.baseStability + 15), 95);

// 商品
check("food0", [DATA.foods[0].name, DATA.foods[0].value, DATA.foods[0].toleranceDeg], ["招牌便当", 32, 25]);
check("food1", [DATA.foods[1].name, DATA.foods[1].value, DATA.foods[1].toleranceDeg], ["寿司拼盘", 48, 360]);
check("food2", [DATA.foods[2].name, DATA.foods[2].value, DATA.foods[2].toleranceDeg], ["双杯咖啡", 26, 15]);
check("food3", [DATA.foods[3].name, DATA.foods[3].value, DATA.foods[3].toleranceDeg], ["热汤面", 35, 10]);
check("food4", [DATA.foods[4].name, DATA.foods[4].value, DATA.foods[4].toleranceDeg], ["家庭披萨", 68, 45]);

// 订单公式
function orderFee(k, n) { return 18 + k * 4 + (n - 1) * 6; }
function orderValue(k, n) { return DATA.foods[k].value * n; }
function speedUnits(level) { return DATA.vehicles[level].speedKmh * DATA.world.worldUnitsPerKm / 3600; }
function manhattan(a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }
function orderPoints(id) {
  return {
    a: { x: 120 + (id % 9) * 180, y: 90 + (id % 6) * 160 },
    b: { x: 120 + ((id + 2) % 9) * 180, y: 90 + ((id + 1) % 6) * 160 }
  };
}
function staminaCost(id) {
  const p = orderPoints(id);
  return (manhattan(DATA.world.startPos, p.a) + manhattan(p.a, p.b)) / DATA.world.worldUnitsPerKm * DATA.vehicles[0].staminaPerKm;
}
function timeLimit(id) {
  const p = orderPoints(id);
  return Math.ceil((manhattan(DATA.world.startPos, p.a) + manhattan(p.a, p.b)) / speedUnits(0) * 1.5 + 180);
}

check("order1 fee", orderFee(0, 1), 18);
check("order2 fee", orderFee(1, 2), 28);
check("order3 fee", orderFee(2, 2), 32);
check("order1 value", orderValue(0, 1), 32);
check("order2 value", orderValue(1, 2), 96);
check("order3 value", orderValue(2, 2), 52);
near("order1 stamina", staminaCost(1), 86);
near("order2 stamina", staminaCost(2), 120);
near("order3 stamina", staminaCost(3), 154);
check("order1 deadline", timeLimit(1), 3276);
check("order2 deadline", timeLimit(2), 4500);
check("order3 deadline", timeLimit(3), 5724);

// 赔偿与收入
function damageRatio(maxTilt, tolerance) {
  if (tolerance === 360) return 0;
  return Math.min(1, Math.max(0, (maxTilt - tolerance) / (90 - tolerance)));
}
function compensation(value, maxTilt, tolerance) {
  return Math.round(value * damageRatio(maxTilt, tolerance));
}
check("no damage below tolerance", compensation(32, 20, 25), 0);
check("damage 30/25 value32", compensation(32, 30, 25), 2);
check("damage capped", compensation(68, 120, 45), 68);
check("sealed never damaged", compensation(48, 90, 360), 0);
check("thermal gross fee", Math.round(18 * 1.2), 22);
check("thermal net fee", Math.round(18 * 1.2) - compensation(32, 30, 25), 20);
check("boost fraction", DATA.world.boostFraction, 0.1);
check("bump distance", DATA.world.bumpDistance, 70);
near("stamina regen", DATA.world.staminaRegenPerSec, 0.08);
near("speed units v0", speedUnits(0), 0.4166666666666667);

// DOM 基线
check("baseline errors", BASE.errors, []);
check("baseline initial money", BASE.initial.money, 0);
check("baseline initial level", BASE.initial.level, 0);
check("baseline initial speed", BASE.initial.speedKmh, 5);
check("baseline initial stability", BASE.initial.stability, 35);
check("baseline initial stamina", BASE.initial.stamina, 100);
check("baseline initial pos", BASE.initial.pos, { x: 120, y: 90 });
check("baseline offers", BASE.initialDom.orders.length, 3);
check("baseline pack aspect", BASE.initialDom.packAspect, "312 / 400");
check("baseline upgrade text", BASE.initialDom.upgrade, "升级为入门自行车　 ¥60");
check("baseline equipment text", BASE.initialDom.equipment, "保温内胆 · 配送费 +20%　¥45");
check("preview opens dialog", BASE.previewDom.dialog, true);
check("preview order id", BASE.preview.previewOrderId, 1);
check("accepted active count", BASE.accepted.active.length, 1);
check("accepted travel", BASE.accepted.travel, true);
check("accepted route has 2 legs", BASE.accepted.route.length, 2);
check("accepted item count", BASE.accepted.active[0].itemCount, 1);
check("accepted tolerance", BASE.accepted.active[0].tolerance, 25);
check("accepted value", BASE.accepted.active[0].value, 32);
check("accepted deadline matches", BASE.accepted.active[0].remainingSeconds, 3276);
check("accepted not packed", BASE.accepted.active[0].locked, false);
check("rider moved", BASE.moving.pos.x > BASE.accepted.pos.x, true);
check("stamina spent", BASE.moving.stamina < 100, true);
check("no bump yet", BASE.moving.bumpCount, 0);
check("reload cleared active", BASE.reloaded.active, []);
check("reload cleared travel", BASE.reloaded.travel, false);
check("reload stamina", BASE.reloaded.stamina, 100);

// 构建验收：esbuild 能完整打包可读模块
try {
  esbuild.buildSync({
    entryPoints: [path.join(ROOT, "src/game/lane-delivery.readable.js")],
    bundle: true,
    write: false,
    format: "esm",
    logLevel: "silent"
  });
  passed++;
} catch (err) {
  failures.push(`esbuild bundle: ${err.message}`);
}

console.log(`checks passed: ${passed}`);
if (failures.length) {
  console.error(`checks failed: ${failures.length}`);
  for (const f of failures) console.error(` - ${f}`);
  process.exit(1);
}
console.log("all checks passed");
