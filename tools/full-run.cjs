// 端到端：接单 → 加速到店 → 拖入配送箱 → 送达 → 结算。
// 运行: node tools/full-run.cjs
const fs = require("fs");
const path = require("path");
const puppeteer = require("C:/zuihouyiwu/node_modules/puppeteer-core");

const ROOT = path.resolve(__dirname, "..");
const URL = process.argv[2] || "http://127.0.0.1:4317/local/index.html";
const OUT = path.join(ROOT, "data/full-run-baseline.json");
const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const SEED = 20261209;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await puppeteer.launch({
    executablePath: EDGE,
    headless: true,
    args: ["--disable-gpu", "--no-sandbox"]
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("favicon")) errors.push(`console: ${m.text()}`);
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

  await page.goto(URL, { waitUntil: "networkidle0", timeout: 30000 });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: "networkidle0" });
  await page.waitForFunction("globalThis.__OHMYGAME_PLAYTEST__", { timeout: 10000 });
  await sleep(350);

  const snap = () => page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.snapshot());

  // 接第一单
  await page.evaluate(() => document.querySelector("#orders [data-preview]").click());
  await sleep(100);
  await page.evaluate(() => document.querySelector("#go").click());
  await sleep(150);
  const accepted = await snap();

  // 加速到取餐点：路线 340 单位，每次 10%
  for (let i = 0; i < 10; i++) {
    await page.evaluate(() => document.querySelector("#boost").click());
    await sleep(40);
  }
  await sleep(900);
  const arrived = await snap();
  const arrivedDom = await page.evaluate(() => ({
    dialog: document.querySelector("#dialog-delivery").open,
    packingVisible: !!document.querySelector("#dialog-delivery #pack")?.offsetParent,
    hint: document.querySelector("#packing-hint").textContent,
    count: document.querySelector("#count").textContent,
    itemLabels: [...document.querySelectorAll(".pickup-flight")].map((el) => el.textContent)
  }));

  // 把第一个餐品从备餐区拖进 1 号箱
  await page.evaluate(() => document.querySelector("#dialog-delivery #pack").scrollIntoView({ block: "center" }));
  await sleep(200);
  const rect = await page.evaluate(() => {
    const c = document.querySelector("#dialog-delivery #pack");
    const r = c.getBoundingClientRect();
    const worldWidth = parseFloat((c.style.aspectRatio || "900 / 400").split("/")[0]);
    return { left: r.left, top: r.top, width: r.width, height: r.height, worldWidth };
  });
  const sx = rect.left + (156 / rect.worldWidth) * rect.width;
  const sy = rect.top + (65 / 400) * rect.height;
  const tx = rect.left + (156 / rect.worldWidth) * rect.width;
  const ty = rect.top + (300 / 400) * rect.height;
  await page.mouse.move(sx, sy);
  await page.mouse.down();
  for (let i = 1; i <= 12; i++) {
    await page.mouse.move(sx + ((tx - sx) * i) / 12, sy + ((ty - sy) * i) / 12);
    await sleep(30);
  }
  await page.mouse.up();
  await sleep(1200);
  const packed = await snap();
  const packedDom = await page.evaluate(() => ({
    hint: document.querySelector("#packing-hint").textContent,
    go: document.querySelector("#go").textContent,
    count: document.querySelector("#count").textContent
  }));

  // 出发送达：路线 520 单位
  await page.evaluate(() => document.querySelector("#go").click());
  await sleep(200);
  for (let i = 0; i < 12; i++) {
    await page.evaluate(() => document.querySelector("#boost").click());
    await sleep(40);
  }
  await sleep(1200);
  const delivered = await snap();
  const deliveredDom = await page.evaluate(() => ({
    rewardOpen: document.querySelector("#reward-dialog").open,
    rewardText: document.querySelector("#reward-dialog")?.textContent?.replace(/\s+/g, " ").trim(),
    money: document.querySelector("#money").textContent,
    done: document.querySelector("#done").textContent
  }));

  const failures = [];
  function expect(name, ok) {
    if (!ok) failures.push(name);
  }
  expect("no page errors", errors.length === 0);
  expect("accepted one order", accepted.active.length === 1);
  expect("route planned", accepted.route.length === 2);
  expect("arrived at shop", arrived.active[0]?.items?.length === 1);
  expect("item not packed at pickup", arrived.active[0]?.items?.[0]?.locked === false);
  expect("item locked inside box", packed.active[0]?.items?.[0]?.locked === true && packed.active[0]?.items?.[0]?.inside === true);
  expect("order cleared after delivery", delivered.active.length === 0);
  expect("earned base fee", delivered.money === 18);
  expect("completed one order", delivered.done === 1);
  expect("reward dialog open", delivered.rewardVisible === true);

  const result = {
    meta: { url: URL, seed: SEED, recordedAt: new Date().toISOString() },
    failures, errors, accepted, arrived, arrivedDom, packed, packedDom, delivered, deliveredDom
  };
  fs.writeFileSync(OUT, JSON.stringify(result, null, 2) + "\n", "utf8");

  console.log(JSON.stringify({
    failures,
    errors,
    accepted: { active: accepted.active.length, route: accepted.route },
    arrived: {
      picked: arrived.active[0]?.items?.length ? arrived.active[0].items.map((i) => i.locked) : null,
      travel: arrived.travel,
      route: arrived.route,
      dom: arrivedDom
    },
    packed: {
      active: packed.active[0],
      dom: packedDom
    },
    delivered: {
      active: delivered.active.length,
      money: delivered.money,
      done: delivered.done,
      rewardVisible: delivered.rewardVisible,
      dom: deliveredDom
    }
  }, null, 2));

  await browser.close();
  if (failures.length || errors.length) process.exitCode = 1;
})();
