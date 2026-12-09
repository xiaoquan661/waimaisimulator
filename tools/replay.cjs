// 固定种子 + 固定步长的确定性回放（docs/05 待办落地，M3 行为等价门禁）。
// 用法:
//   node tools/replay.cjs            # 与 data/replay-golden.json 比对
//   node tools/replay.cjs --record   # 重录 golden
// 原理：页面注入种子化 Math.random；__OHMYGAME_PLAYTEST__.pause() 切断 rAF，
// step(n) 以固定 dt=1/60 手动推进 gameLoop，动作脚本按 tick 触发点击。
const fs = require("fs");
const path = require("path");
const puppeteer = require("C:/zuihouyiwu/node_modules/puppeteer-core");

const ROOT = path.resolve(__dirname, "..");
const URL = process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2] : "http://127.0.0.1:4317/local/index.html";
const GOLDEN = path.join(ROOT, "data/replay-golden.json");
const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const SEED = 20261209;
const RECORD = process.argv.includes("--record");

// tick 序号 → 点击选择器（目标不存在则跳过）。
const ACTIONS = [
  { tick: 5, click: "#orders [data-preview]" },
  { tick: 10, click: "#go" },
  { tick: 120, click: "#boost" },
  { tick: 300, click: "#boost" },
  { tick: 301, click: "#boost" },
  // A1 场景：行进中再接第二单（若几何可行），然后一路加速推进
  { tick: 500, click: "#orders .order:nth-child(2)" },
  { tick: 510, click: "#go" },
  { tick: 900, click: "#boost" },
  { tick: 1500, click: "#boost" },
  { tick: 2100, click: "#boost" }
];
const END_TICK = 3000;
const CHECKPOINTS = [1, 60, 240, 600, 1200, 1800, 2400, 3000];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await puppeteer.launch({
    executablePath: EDGE,
    headless: true,
    args: ["--disable-gpu", "--no-sandbox"]
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  const errors = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  await page.evaluateOnNewDocument((seed) => {
    let a = seed >>> 0;
    Math.random = () => {
      a += 0x6d2b79f5;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }, SEED);
  await page.goto(URL, { waitUntil: "networkidle0", timeout: 30000 });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: "networkidle0" });
  await page.waitForFunction("globalThis.__OHMYGAME_PLAYTEST__", { timeout: 10000 });
  await sleep(300);
  await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.pause());

  const round = (n, d = 4) => Number(n.toFixed(d));
  const frames = {};
  let tick = 0;
  const actionByTick = new Map();
  for (const a of ACTIONS) {
    if (!actionByTick.has(a.tick)) actionByTick.set(a.tick, []);
    actionByTick.get(a.tick).push(a.click);
  }
  while (tick < END_TICK) {
    const next = CHECKPOINTS.find((c) => c > tick);
    const runTo = next === undefined ? END_TICK : next;
    // 逐 tick 触发点击（step 一次一 tick，保持动作与物理推进的确定顺序）
    for (let t = tick + 1; t <= runTo; t++) {
      const clicks = actionByTick.get(t);
      if (clicks) {
        for (const sel of clicks) {
          await page.evaluate((s) => document.querySelector(s)?.click(), sel);
        }
      }
      await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.step(1));
    }
    tick = runTo;
    const s = await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.snapshot());
    frames[runTo] = {
      money: s.money,
      done: s.done,
      travel: s.travel,
      resting: s.resting,
      bumpCount: s.bumpCount,
      pos: { x: round(s.pos.x, 2), y: round(s.pos.y, 2) },
      stamina: round(s.stamina, 3),
      route: s.route.length,
      active: s.active.map(o => ({ id: o.id, fee: o.fee, picked: o.picked, locked: o.locked, remaining: o.remainingSeconds })),
      preview: s.previewOrderId
    };
  }

  const result = { meta: { seed: SEED, endTick: END_TICK, errors }, frames };
  let diff = [];
  if (RECORD) {
    fs.writeFileSync(GOLDEN, JSON.stringify(result, null, 2) + "\n", "utf8");
    console.log(`golden recorded: ${GOLDEN}`);
  } else if (!fs.existsSync(GOLDEN)) {
    console.error("no golden file — run: node tools/replay.cjs --record");
    process.exitCode = 1;
  } else {
    const golden = JSON.parse(fs.readFileSync(GOLDEN, "utf8"));
    for (const k of Object.keys(frames)) {
      const a = JSON.stringify(golden.frames[k]);
      const b = JSON.stringify(frames[k]);
      if (a !== b) diff.push({ tick: k, golden: a, now: b });
    }
    if (golden.meta.errors.length !== errors.length) diff.push({ errors: "count mismatch" });
    console.log(JSON.stringify({ ok: diff.length === 0, diffs: diff }, null, 2));
    if (diff.length) process.exitCode = 1;
  }
  if (errors.length) {
    console.error(JSON.stringify(errors, null, 2));
    process.exitCode = 1;
  }
  await browser.close();
})();
