// 将 wakaru 输出拆成 vendor(matter-js) + 可读游戏源码，并做绑定级语义重命名。
// 运行: node tools/build-readable.cjs
const fs = require("fs");
const path = require("path");
const parser = require("C:/zuihouyiwu/node_modules/@babel/parser");
const traverse = require("C:/zuihouyiwu/node_modules/@babel/traverse").default;
const generate = require("C:/zuihouyiwu/node_modules/@babel/generator").default;

const ROOT = path.resolve(__dirname, "..");
const ENTRY = path.join(ROOT, "src/wakaru/entry.js");
const OUT_GAME = path.join(ROOT, "src/game/lane-delivery.readable.js");
const OUT_VENDOR = path.join(ROOT, "src/game/vendor/matter.js");

const RENAMES = {
  ln: "renderCityMap",
  fn: "renderRiderArt",
  Ie: "savedGame",
  equip: "equipmentLevel",
  ze: "autoDispatch",
  Q: "activeOrders",
  ce: "availableOrders",
  id: "orderSeq",
  travel: "isTraveling",
  te: "route",
  pos: "riderPos",
  we: "draggingItem",
  W: "previewOrder",
  heading: "riderHeading",
  pn: "STAMINA_REGEN_PER_SEC",
  st: "STAMINA_PER_KM",
  Ht: "renderStamina",
  Z: "VEHICLES",
  mn: "SHOPS",
  Et: "FOODS",
  Ge: "pendingDeliveryDialog",
  it: "closeDialog",
  Te: "openDialog",
  V: "qs",
  ke: "mapCanvas",
  D: "mapCtx",
  se: "packCanvas",
  I: "packCtx",
  xe: "engine",
  Ne: "packWallBodies",
  Fe: "packBoxes",
  Ut: "activeDragItem",
  lt: "mapTexture",
  divElement_3: "activeJobsEl",
  Wt: "isPreviewSelected",
  Nt: "renderGoButton",
  xn: "renderFrameUI",
  ge: "packWidth",
  at: "packCenterX",
  He: "followRider",
  Pe: "panState",
  buttonElement_1: "locateButton",
  divElement_4: "mapShell",
  Ze: "centerMapOn",
  dialogElement_2: "rewardDialog",
  ct: "rewardQueue",
  $e: "rewardShowing",
  yn: "queueReward",
  Qt: "showNextReward",
  K: "toast",
  Gt: "saveGame",
  zt: "rebuildPackBodies",
  ie: "allItems",
  Zt: "createOrder",
  Le: "SPEEDS_KMH",
  Sn: "WORLD_UNITS_PER_KM",
  St: "speedUnitsPerSec",
  qt: "staminaCostOfOrder",
  wt: "timeLimitSeconds",
  Kt: "packedVolume",
  _e: "acceptOrder",
  wn: "BOOST_FRACTION",
  ut: "routeLength",
  Ce: "boostBudget",
  Xt: "measureRoute",
  buttonElement_2: "boostButton",
  qe: "legPoints",
  Jt: "startPickupTravel",
  dt: "tiltText",
  et: "stabilityPct",
  rt: "bumpAccumulator",
  Yt: "bumpFlashUntil",
  Mn: "applyBumps",
  ht: "updateTiltDamage",
  Mt: "packItemsInsideBoxes",
  pt: "isInsidePackBox",
  Pn: "riderArtHtml",
  ue: "renderAll",
  be: "dragConstraint",
  jt: "clampItemToBox",
  _t: "packPointerPos",
  en: "clampDragTarget",
  Pt: "endDrag",
  ot: "wasFollowingRider",
  Dt: "lastFrameTime",
  tn: "gameLoop",
  Cn: "drawMap",
  kn: "animatePickupFlight",
  bn: "drawPack",
  gt: "riderPanel",
  gn: "DIALOG_VIEWS",
  divElement: "deliveryContent",
  divElement_1: "growthZone",
  divElement_2: "wealthDisplay",
  buttonElement: "resetButton",
  dialogElement: "resetDialog",
  navElement: "homeNav",
  dialogElement_1: "staminaDialog",
  parentElement: "upgradePanel",
  ke_parentElement: "mapScroller",
  image: "cityImage"
};

function extractVendor(source) {
  const startMarker = "    var $t = typeof globalThis";
  const start = source.indexOf(startMarker);
  if (start < 0) throw new Error("vendor start marker not found");
  const endMarker = "    const { Engine, Bodies, Body, Composite, Constraint } = Rt;";
  const end = source.indexOf(endMarker, start);
  if (end < 0) throw new Error("vendor end marker not found");
  const endPos = end + endMarker.length;
  let vendor = source.slice(start, endPos);
  let game = source.slice(0, start) + source.slice(endPos);

  vendor = vendor.replace(
    /    const \{ Engine, Bodies, Body, Composite, Constraint \} = Rt;\s*$/,
    "    const { Engine, Bodies, Body, Composite, Constraint } = Rt;\n" +
      "    const Matter = Rt;\n" +
      "    export { Engine, Bodies, Body, Composite, Constraint, Matter };\n"
  );

  const importLine =
    'import { Engine, Bodies, Body, Composite, Constraint, Matter as Rt } from "./vendor/matter.js";\n';
  game = game.replace('import { T } from "./chunk_b.js";\n', 'import { T } from "./chunk_b.js";\n' + importLine);
  return { vendor, game };
}

function normalizePolyfill(source) {
  // Wakaru 把 Vite 的 modulepreload IIFE 与后续顶层代码错误地合并了。
  // 还原为：polyfill IIFE 在 observe() 后立即结束，游戏代码在模块顶层。
  const marker = "    });\n    function ln(image) {";
  if (!source.includes(marker)) throw new Error("polyfill boundary marker not found");
  source = source.replace(marker, "    });\n})();\nfunction ln(image) {");
  source = source.replace(/\n\}\)\(\);\s*$/, "\n");
  return source;
}

function renameBindings(source) {
  const ast = parser.parse(source, {
    sourceType: "module",
    allowReturnOutsideFunction: true
  });
  let programScope = null;
  traverse(ast, {
    Program(path) {
      programScope = path.scope;
      path.stop();
    }
  });
  if (!programScope) throw new Error("program scope not found");

  const renamed = [];
  const missing = [];
  for (const [from, to] of Object.entries(RENAMES)) {
    const binding = programScope.getBinding(from);
    if (!binding) {
      missing.push(from);
      continue;
    }
    programScope.rename(from, to);
    renamed.push(`${from} -> ${to}`);
  }
  return { ast, renamed, missing };
}

// ── 防覆盖护栏 ──
// 2026-12-09 起 src/game/lane-delivery.readable.js 是玩法优化改造后的唯一真源，
// 重跑本脚本会用 wakaru 原始产物整体覆盖其中的修改。
// 仅当输出比 src/wakaru/entry.js 旧（或显式 --force）时才允许重建。
if (fs.existsSync(OUT_GAME) && !process.argv.includes("--force")) {
  const tEntry = fs.statSync(ENTRY).mtimeMs;
  const tOut = fs.statSync(OUT_GAME).mtimeMs;
  if (tOut > tEntry) {
    console.error("拒绝执行：lane-delivery.readable.js 已是优化改造后的唯一真源，重建会覆盖修改。");
    console.error("确需从 wakaru 产物重建时，先提交当前改动，再传 --force。");
    process.exit(1);
  }
}

const source = fs.readFileSync(ENTRY, "utf8");
const { vendor, game } = extractVendor(source);
const { ast, renamed, missing } = renameBindings(normalizePolyfill(game));
const output = generate(ast, { comments: true, compact: false, jsescOption: { minimal: true } }).code;

const header = `/*
 * 巷里速递 / Lane Delivery — 可读源码
 * 原发布包: https://g-f1c4d388-9694-4a14-b6cc-91b596fa7e39.ohmygame.zone/
 * 作者: 刘宇 · 仅用于本地学习与分析，请勿再分发。
 * 由 Wakaru 1.18.0 反编译 + Babel 绑定级语义重命名生成。
 * 物理引擎: matter-js (src/game/vendor/matter.js)
 */
`;

fs.mkdirSync(path.dirname(OUT_VENDOR), { recursive: true });
fs.writeFileSync(OUT_VENDOR, vendor, "utf8");
fs.writeFileSync(OUT_GAME, header + output + "\n", "utf8");

console.log(`vendor: ${OUT_VENDOR}`);
console.log(`game:   ${OUT_GAME}`);
console.log(`renamed ${renamed.length} bindings`);
if (missing.length) console.log(`missing: ${missing.join(", ")}`);
