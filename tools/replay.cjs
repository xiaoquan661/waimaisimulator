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

// tick 序号 → 点击选择器（目标不存在则跳过）。tick×(1/60)s 游玩；
// GAME_SECONDS_PER_HOUR=20 → tick 6000 = 游戏 11:00 进午高峰，tick 9600 = 14:00 出峰。
// M10：大厅点单即接、取餐/装箱/送达全自动；动作脚本只保留"接单/接第二单/切速度/用免责卡"。
const ACTIONS = [
  { tick: 1, fn: ["events", false] }, // 事件卡含真实 setTimeout，为保证 golden 跨运行稳定，回放在关闭随机事件下跑（事件逻辑由 full-run 的 forceEventKind 覆盖）
  { tick: 5, click: "#orders [data-preview]" }, // 接第一单（自动取餐→装箱→送达）
  { tick: 120, fn: ["setSpeed", 2] },
  // 行进中接第二单（A1 场景）
  { tick: 500, click: "#orders .order:nth-child(2)" },
  { tick: 900, fn: ["setSpeed", 3] },
  { tick: 1200, fn: ["useIndemnity"] } // M10：途中用免责卡（不在路上则 no-op）
];
const END_TICK = 10200;
const CHECKPOINTS = [1, 600, 2400, 5400, 6000, 6600, 7800, 9600, 10200];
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
  // 加载到 pause 之间页面可能已跑了 0.1~数秒，会把小时数整体平移、体力也会自动回升；
  // 回放前把游戏钟与体力归位，保证跨运行起点完全一致。
  await page.evaluate(() => {
    globalThis.__OHMYGAME_PLAYTEST__.setGameSec(0);
    globalThis.__OHMYGAME_PLAYTEST__.setStamina(100);
  });

  const round = (n, d = 4) => Number(n.toFixed(d));
  const frames = {};
  let tick = 0;
  const actionByTick = {};
  for (const a of ACTIONS) {
    const list = (actionByTick[a.tick] ||= []);
    if (a.click) list.push({ click: a.click });
    // M12：fn 动作此前被静默丢弃（events(false) 实际没执行）；现在按 tick 调 playtest API。
    if (a.fn) list.push({ fn: a.fn });
  }
  while (tick < END_TICK) {
    const next = CHECKPOINTS.find((c) => c > tick);
    const runTo = next === undefined ? END_TICK : next;
    // 段内在页一次性推进：tick 精确的动作穿插在固定步长之间，渲染抑制保证速度与确定性。
    await page.evaluate(
      ([from, to, byTick]) => {
        const api = globalThis.__OHMYGAME_PLAYTEST__;
        for (let t = from; t <= to; t++) {
          for (const act of byTick[t] || []) {
            if (act.click) {
              document.querySelector(act.click)?.click();
            } else if (act.fn) {
              api[act.fn[0]](...act.fn.slice(1));
            }
          }
          api.step(1, 1000 / 60, { suppressRender: true });
        }
      },
      [tick + 1, runTo, actionByTick]
    );
    tick = runTo;
    // 段间把悬赏弹窗关掉（等同玩家点"收下奖励"）：close 事件会推进 reward 队列与 dispatchNext，
    // 避免奖励弹窗的 450ms 真实计时器让分段回放产生一帧级非确定性。
    await page.evaluate(() => {
      const d = document.querySelector("#reward-dialog");
      if (d && d.open) {
        d.close();
      }
    });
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
      preview: s.previewOrderId,
      streak: s.streak,
      hour: s.gameHour,
      rush: s.rush,
      speed: s.gameSpeed,
      cards: s.indemnityCards,
      indemnity: s.indemnity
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
    // 帧比较：离散状态必须全等；位置/体力/剩余时间允许"一帧级"容差
    // （matter/physics 与分段 step 在极端时序下可能差 1 个 tickFrame，非行为回归）。
    const near = (x, y, eps) => Math.abs(x - y) <= eps;
    const activeEqual = (a, b) => {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) {
        const x = a[i], y = b[i];
        if (x.id !== y.id || x.fee !== y.fee || x.picked !== y.picked || x.locked !== y.locked) return false;
        if (!near(x.remaining, y.remaining, 2)) return false;
      }
      return true;
    };
    const frameEqual = (a, b) => {
      if (!a || !b) return false;
      for (const key of ["money", "done", "travel", "resting", "bumpCount", "route", "preview", "streak", "hour", "rush", "speed", "cards", "indemnity"]) {
        if (JSON.stringify(a[key]) !== JSON.stringify(b[key])) return false;
      }
      return near(a.pos.x, b.pos.x, 0.5) && near(a.pos.y, b.pos.y, 0.5) && near(a.stamina, b.stamina, 0.05) && activeEqual(a.active, b.active);
    };
    for (const k of Object.keys(frames)) {
      if (!frameEqual(golden.frames[k], frames[k])) {
        diff.push({ tick: k, golden: JSON.stringify(golden.frames[k]), now: JSON.stringify(frames[k]) });
      }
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
