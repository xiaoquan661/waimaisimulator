// 行为基线：固定随机种子，记录初始/预览/接单/移动/刷新后的快照。
// 运行: node tools/baseline.cjs
const fs = require("fs");
const path = require("path");
const puppeteer = require("C:/zuihouyiwu/node_modules/puppeteer-core");

const ROOT = path.resolve(__dirname, "..");
const URL = process.argv[2] || "http://127.0.0.1:4317/local/index.html";
const OUT = path.join(ROOT, "data/playtest-baseline.json");
const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

const SEED = 20261209;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function newPage(browser) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error" && !msg.text().includes("favicon")) errors.push(`console: ${msg.text()}`);
  });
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
  return { page, errors };
}

async function snapshot(page) {
  return page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.snapshot());
}

async function domState(page) {
  return page.evaluate(() => ({
    money: document.querySelector("#money")?.textContent,
    done: document.querySelector("#done")?.textContent,
    rider: document.querySelector("#rider-loadout")?.textContent?.replace(/\s+/g, " ").trim(),
    progress: document.querySelector("#rider-progress")?.textContent?.replace(/\s+/g, " ").trim(),
    upgrade: document.querySelector("#up")?.textContent,
    equipment: document.querySelector("#equipment")?.textContent,
    packAspect: document.querySelector("#pack")?.style.aspectRatio,
    orders: [...document.querySelectorAll("#orders .order")].map((el) => el.textContent.replace(/\s+/g, " ").trim()),
    status: document.querySelector("#status")?.textContent,
    packPanelPresent: !!document.querySelector("main > .packing")
  }));
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: EDGE,
    headless: true,
    args: ["--disable-gpu", "--no-sandbox"]
  });

  const { page, errors } = await newPage(browser);
  await page.goto(URL, { waitUntil: "networkidle0", timeout: 30000 });
  await page.waitForFunction("globalThis.__OHMYGAME_PLAYTEST__", { timeout: 10000 });
  await sleep(400);

  const initial = await snapshot(page);
  const initialDom = await domState(page);

  // 预览第一单（打开配送弹窗）
  await page.evaluate(() => document.querySelector("#orders [data-preview]").click());
  await sleep(120);
  const preview = await snapshot(page);
  const previewDom = await domState(page);

  // 确认接单
  await page.evaluate(() => document.querySelector("#go").click());
  await sleep(200);
  const accepted = await snapshot(page);
  const acceptedDom = await domState(page);

  // 等骑手沿路线移动
  await sleep(1400);
  const moving = await snapshot(page);

  // M7：切 3× 速度档（原 #boost 按钮已换成送达卡道具）
  await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.setSpeed(3));
  await sleep(300);
  const sped = await snapshot(page);

  // 刷新：检查持久化字段
  // M9：reload 前的稳定性处理——先把速度档调回 1× 并冻结 rAF、等去抖存档落盘。
  // （3× 档会随存档恢复，reload 后的 networkidle 窗口继续按 3× 耗体力，旧写法 reload 后
  //  体力快照 98.46→94.70 漂出容差。）
  await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.setSpeed(1));
  await sleep(400);
  await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.pause());
  await sleep(500);
  await page.reload({ waitUntil: "networkidle0" });
  await page.waitForFunction("globalThis.__OHMYGAME_PLAYTEST__", { timeout: 10000 });
  await sleep(300);
  const reloaded = await snapshot(page);

  const result = {
    meta: {
      url: URL,
      seed: SEED,
      recordedAt: new Date().toISOString(),
      viewport: { width: 1280, height: 900 }
    },
    errors,
    initial,
    initialDom,
    preview,
    previewDom,
    accepted,
    acceptedDom,
    moving,
    sped,
    reloaded
  };

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(result, null, 2) + "\n", "utf8");

  console.log(JSON.stringify({
    errors,
    initial: { money: initial.money, level: initial.level, speedKmh: initial.speedKmh, stability: initial.stability },
    orders: initialDom.orders.length,
    previewOrderId: preview.previewOrderId,
    acceptedActive: accepted.active.length,
    acceptedTravel: accepted.travel,
    routeLength: accepted.route.length,
    movingPos: moving.pos,
    staminaAfterMove: moving.stamina,
    bumped: moving.bumpCount,
    reloaded
  }, null, 2));

  await browser.close();
  if (errors.length) process.exitCode = 1;
})();
