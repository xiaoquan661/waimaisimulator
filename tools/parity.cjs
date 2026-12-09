// 原发布包 vs 可读源码：同一随机种子下的行为对照。
// 运行: node tools/parity.cjs
//
// ⚠ LEGACY（2026-12-09 M2 起）：readable.js 已按批准的优化计划有意偏离原版
// （超时真罚/体力/定价/颠簸/存档 v3 等）。本对照不再是回归门禁，仅保留作
// 逆向取证——M1 提交（aed2d1d）是最后一次"7/7 等价"的证明点。
// 默认以信息模式运行：差异会打印但退出码恒为 0；需要严格模式时传 --strict。
const puppeteer = require("C:/zuihouyiwu/node_modules/puppeteer-core");

const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const SEED = 20261209;
const ORIGINAL = "http://127.0.0.1:4317/raw/index.html";
const READABLE = "http://127.0.0.1:4317/local/index.html";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function openPage(browser, url) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 });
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
  await page.goto(url, { waitUntil: "networkidle0", timeout: 30000 });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: "networkidle0" });
  await page.waitForFunction("globalThis.__OHMYGAME_PLAYTEST__", { timeout: 10000 });
  await sleep(350);
  return page;
}

async function snap(page) {
  return page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.snapshot());
}

async function text(page, selector) {
  return page.evaluate((sel) => document.querySelector(sel)?.textContent?.replace(/\s+/g, " ").trim(), selector);
}

async function orders(page) {
  return page.evaluate(() =>
    [...document.querySelectorAll("#orders .order")].map((el) => el.textContent.replace(/\s+/g, " ").trim())
  );
}

async function scenario(browser, url) {
  const page = await openPage(browser, url);
  const initial = await snap(page);
  const initialOrders = await orders(page);
  const initialUI = {
    rider: await text(page, "#rider-loadout"),
    progress: await text(page, "#rider-progress"),
    upgrade: await text(page, "#up"),
    equipment: await text(page, "#equipment"),
    packAspect: await page.evaluate(() => document.querySelector("#pack")?.style.aspectRatio)
  };

  await page.evaluate(() => document.querySelector("#orders [data-preview]").click());
  await sleep(120);
  const preview = await snap(page);

  await page.evaluate(() => document.querySelector("#go").click());
  await sleep(180);
  const accepted = await snap(page);

  await page.close();
  return { initial, initialOrders, initialUI, preview, accepted };
}

function stripOrder(order) {
  const obj = { ...order };
  delete obj.remainingSeconds;
  return obj;
}

function stableAccepted(snapshot) {
  const { pos, ...rest } = snapshot;
  return {
    ...rest,
    stamina: Number(snapshot.stamina.toFixed(3)),
    active: snapshot.active.map((o) => ({
      ...o,
      items: o.items,
      remainingSeconds: undefined
    }))
  };
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: EDGE,
    headless: true,
    args: ["--disable-gpu", "--no-sandbox"]
  });

  const original = await scenario(browser, ORIGINAL);
  const readable = await scenario(browser, READABLE);
  await browser.close();

  const checks = [];
  function eq(name, a, b) {
    const ok = JSON.stringify(a) === JSON.stringify(b);
    checks.push({ name, ok, original: ok ? undefined : a, readable: ok ? undefined : b });
  }

  eq("初始快照", original.initial, readable.initial);
  eq("初始订单列表", original.initialOrders, readable.initialOrders);
  eq("初始骑手 UI", original.initialUI, readable.initialUI);
  eq("预览快照", original.preview, readable.preview);
  eq("接单快照（去掉倒计时/帧相关坐标）", stableAccepted(original.accepted), stableAccepted(readable.accepted));
  eq("接单订单明细", original.accepted.active.map(stripOrder), readable.accepted.active.map(stripOrder));
  checks.push({
    name: "接单时仍在起点附近",
    ok:
      Math.abs(original.accepted.pos.x - 120) < 0.3 &&
      Math.abs(readable.accepted.pos.x - 120) < 0.3 &&
      original.accepted.pos.y === 90 &&
      readable.accepted.pos.y === 90
  });

  const failed = checks.filter((c) => !c.ok);
  console.log(JSON.stringify({ passed: checks.length - failed.length, failed: failed.length, checks: failed }, null, 2));
  if (failed.length) {
    console.log("（预期内：readable 自 M2 起有意偏离原版，本对照仅用于历史取证。严格模式请加 --strict）");
    if (process.argv.includes("--strict")) process.exit(1);
  }
})();
