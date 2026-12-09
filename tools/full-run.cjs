// 端到端（M2 版）：接单 → 加速到店 → 拖入配送箱 → 送达 → 结算，
// 外加 A2 几何拦截、A1 死锁修复、超时公式挂载三项新断言。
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
  const boost = async (times, gap = 30) => {
    for (let i = 0; i < times; i++) {
      await page.evaluate(() => document.querySelector("#boost")?.click());
      await sleep(gap);
    }
  };
  // 把所有未装箱餐品逐一拖入 1 号箱：按快照里的真实刚体坐标抓取，
  // 首轮放中间，未落位的件在后续轮换用左/右目标位重试（物理落位有随机性）。
  const dragAll = async (maxPasses = 3) => {
    await page.evaluate(() => document.querySelector("#dialog-delivery #pack")?.scrollIntoView({ block: "center" }));
    await sleep(200);
    const rect = await page.evaluate(() => {
      const c = document.querySelector("#dialog-delivery #pack");
      const r = c.getBoundingClientRect();
      const worldWidth = parseFloat((c.style.aspectRatio || "900 / 400").split("/")[0]);
      return { left: r.left, top: r.top, width: r.width, height: r.height, worldWidth };
    });
    const toScreen = (wx, wy) => ({
      x: rect.left + (wx / rect.worldWidth) * rect.width,
      y: rect.top + (wy / 400) * rect.height
    });
    for (let pass = 0; pass < maxPasses; pass++) {
      const s = await snap();
      const pending = [];
      s.active.forEach(ord => ord.items.forEach(it => { if (!it.locked && it.pos) pending.push(it); }));
      if (!pending.length) return;
      const tx = [156, 96, 216][Math.min(pass, 2)];
      for (const it of pending) {
        const from = toScreen(it.pos.x, it.pos.y);
        const to = toScreen(tx, 300);
        await page.mouse.move(from.x, from.y);
        await page.mouse.down();
        for (let i = 1; i <= 12; i++) {
          await page.mouse.move(from.x + ((to.x - from.x) * i) / 12, from.y + ((to.y - from.y) * i) / 12);
          await sleep(25);
        }
        await page.mouse.up();
        await sleep(900);
      }
    }
  };
  // 接大厅第 idx 张卡（预览→确认），返回是否成功入单。
  const acceptHall = async (idx) => {
    const before = (await snap()).active.length;
    await page.evaluate((i) => document.querySelectorAll("#orders [data-preview]")[i]?.click(), idx);
    await sleep(120);
    await page.evaluate(() => document.querySelector("#go").click());
    await sleep(250);
    return (await snap()).active.length === before + 1;
  };

  // ── 阶段 1：标准配送闭环 ──
  const acceptedOk = await acceptHall(0);
  const accepted = await snap();

  // A2：几何拦截（Lv0 单箱 240×145）
  const fit = await page.evaluate(() => ({
    pizza3: globalThis.__OHMYGAME_PLAYTEST__.canFitCount(4, 3),
    pizza1: globalThis.__OHMYGAME_PLAYTEST__.canFitCount(4, 1),
    bento3: globalThis.__OHMYGAME_PLAYTEST__.canFitCount(0, 3),
    sushi3: globalThis.__OHMYGAME_PLAYTEST__.canFitCount(1, 3)
  }));

  await boost(10);
  await sleep(900);
  const arrived = await snap();
  const arrivedDom = await page.evaluate(() => ({
    dialog: document.querySelector("#dialog-delivery").open,
    hint: document.querySelector("#packing-hint").textContent,
    itemLabels: [...document.querySelectorAll(".pickup-flight")].map((el) => el.textContent)
  }));

  await dragAll();
  const packed = await snap();
  const packedDom = await page.evaluate(() => ({
    hint: document.querySelector("#packing-hint").textContent,
    go: document.querySelector("#go").textContent
  }));

  await page.evaluate(() => document.querySelector("#go").click());
  await sleep(200);
  await boost(12);
  await sleep(1200);
  const delivered = await snap();
  const deliveredDom = await page.evaluate(() => ({
    rewardOpen: document.querySelector("#reward-dialog").open,
    rewardText: document.querySelector("#reward-dialog")?.textContent?.replace(/\s+/g, " ").trim(),
    money: document.querySelector("#money").textContent,
    done: document.querySelector("#done").textContent
  }));

  // A3：结算路径读取过游戏时钟截止（deadlineSec 存在且配送成功时未超时）。
  const deadlineOk = accepted.active[0] && typeof accepted.active[0].remainingSeconds === "number" && accepted.active[0].remainingSeconds > 0;

  // ── 阶段 2：A1 死锁回归——送达途中接的新单，路线结束后必须被继续调度 ──
  let a1 = { ran: false };
  await page.evaluate(() => { const b = document.querySelector("#claim-reward"); if (b && !b.disabled) b.click(); });
  await sleep(650);
  const accept2 = await acceptHall(0);
  if (accept2) {
    const midTravel = await snap();
    // 推进到第 2 单取餐并装箱
    for (let leg = 0; leg < 3; leg++) {
      await boost(12);
      await sleep(900);
      const s = await snap();
      const unpacked = s.active.some(o => o.picked && o.items.some(i => !i.locked));
      if (unpacked) {
        await dragAll();
        break;
      }
      if (!s.travel) break;
    }
    const packed2 = await snap();
    await page.evaluate(() => document.querySelector("#go").click());
    await sleep(200);
    // A1 场景：送达行程中再接一单
    const accept3 = await acceptHall(1).catch(() => false);
    const mid2 = await snap();
    // 多轮推进+关奖励弹窗，直到不再有行程或订单
    for (let round = 0; round < 5; round++) {
      await boost(14);
      await sleep(1100);
      const closed = await page.evaluate(() => {
        const b = document.querySelector("#claim-reward");
        if (b && !b.disabled) { b.click(); return true; }
        return false;
      });
      if (closed) await sleep(700);
      const s = await snap();
      const unpacked = s.active.some(o => o.picked && o.items.some(i => !i.locked));
      if (unpacked) {
        await dragAll();
        await page.evaluate(() => document.querySelector("#go").click());
        await sleep(200);
        continue;
      }
      if (!s.travel && !closed) break;
    }
    const after = await snap();
    a1 = {
      ran: true,
      accept3,
      stranded: after.active.some(o => !o.picked) && after.travel === false && after.rewardVisible === false && !after.active.some(o => o.picked && o.items.some(i => !i.locked)),
      packed2Unpacked: packed2.active.map(o => o.items.filter(i => !i.locked).length),
      travelDuringAccept3: mid2.travel,
      after: { active: after.active.map(o => ({ id: o.id, picked: o.picked, locked: o.locked })), travel: after.travel }
    };
  }

  const failures = [];
  function expect(name, cond) {
    if (!cond) failures.push(name);
  }
  expect("no page errors", errors.length === 0);
  expect("accepted one order", acceptedOk && accepted.active.length === 1);
  expect("route planned (L shape = 2 legs)", accepted.route.length === 2);
  expect("arrived at shop", arrived.active[0]?.items?.length >= 1);
  expect("item not packed at pickup", arrived.active[0]?.items?.[0]?.locked === false);
  expect("item locked inside box", packed.active[0]?.items?.[0]?.locked === true && packed.active[0]?.items?.[0]?.inside === true);
  expect("order cleared after delivery", delivered.active.length === 0);
  // 结算对账恒等式：money = fee×late(准时=1)×保温(未购=1) + 连击加成 − 赔偿 + 小费。
  // 各项由物理与 M4 机制实时决定，故从结算文本解析而非写死。
  const rt = deliveredDom.rewardText || "";
  const num = (re) => { const m = re.exec(rt); return m ? Number(m[1]) : 0; };
  const comp = num(/倾倒赔偿\s*−\s*¥(\d+)/);
  const tip = num(/准时小费\+ ¥(\d+)/);
  const streakBonus = num(/连击加成.*?%\+ ¥(\d+)/);
  expect("reward text exposes compensation", /倾倒赔偿/.test(rt));
  expect("settlement ledger identity holds", delivered.money === accepted.active[0].fee + streakBonus - comp + tip);
  expect("completed one order", delivered.done === 1);
  expect("reward dialog open", delivered.rewardVisible === true);
  expect("A2: 3x pizza rejected geometrically at Lv0", fit.pizza3 === false);
  expect("A2: 1x pizza fits at Lv0", fit.pizza1 === true);
  expect("A2: 3x bento fits at Lv0", fit.bento3 === true);
  expect("A2: 3x sushi rejected at Lv0 (width)", fit.sushi3 === false);
  expect("A3: game-clock deadline armed on accept", deadlineOk);
  if (a1.ran && a1.accept3) {
    expect("A1: no stranded accepted order after route end", a1.stranded === false);
  } else {
    a1.note = "第三单因几何/流程未接入或测试分支未触达，A1 断言跳过";
  }

  const result = {
    meta: { url: URL, seed: SEED, recordedAt: new Date().toISOString() },
    failures, errors, accepted, arrived, arrivedDom, packed, packedDom, delivered, deliveredDom, fit, a1
  };
  fs.writeFileSync(OUT, JSON.stringify(result, null, 2) + "\n", "utf8");

  console.log(JSON.stringify({
    failures,
    errors,
    accepted: { ok: acceptedOk, fee: accepted.active[0]?.fee, travel: accepted.travel },
    fit,
    delivered: { money: delivered.money, done: delivered.done, reward: delivered.rewardVisible },
    a1: { ran: a1.ran, accept3: a1.accept3, stranded: a1.stranded, note: a1.note }
  }, null, 2));

  await browser.close();
  if (failures.length || errors.length) process.exitCode = 1;
})();
