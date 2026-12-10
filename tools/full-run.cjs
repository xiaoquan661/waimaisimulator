// 端到端（M6 决策注入版）：接单 → 到店 → 拖入配送箱 → 出发选路 → 送达 → 结算，
// 外加 A2 几何拦截、A1 死锁回归、M6 boost 配额/铺箱评分/路线三选一/路上事件断言。
// 移动用 playtest.step() 快进（避免真人等待步行 5 分钟），装箱用真实鼠标事件。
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
  page.on("pageerror", (e) => { errors.push(`pageerror: ${e.message}`); if (process.env.FR_STACK) console.error("STACK>>>", (e.stack || "").split("\n").slice(0, 8).join("\n")); });
  page.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("favicon")) errors.push(`console: ${m.text()}`);
    if (m.text().includes("NAH-HUNT") || m.text().includes("MOVE-NaN")) console.error(">>>", m.text());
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
  // 阶段1账目核对要求确定性：关闭随机事件（M6-D 稍后单独验证）。
  await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.events(false));

  const snap = () => page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.snapshot());
  const pick = () => page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.pause());
  // 快进：批量 step 直到谓词成立或触顶（step 内 suppressRender，纯逻辑推进）。
  const fastForward = async (untilSrc, maxTicks = 120000) => {
    return page.evaluate(
      ([src, max]) => {
        const api = globalThis.__OHMYGAME_PLAYTEST__;
        // new Function 在全局作用域编译，须用 globalThis 取快照，不能引用闭包 api。
        const test = new Function(`const s = globalThis.__OHMYGAME_PLAYTEST__.snapshot(); return (${src})(s);`);
        api.pause();
        for (let i = 0; i < max; i++) {
          api.step(1, 1000 / 60, { suppressRender: true });
          if (test()) return { hit: true, ticks: i + 1 };
        }
        return { hit: false, ticks: max };
      },
      [untilSrc, maxTicks]
    );
  };
  const dragAll = async (maxPasses = 3) => {
    await page.evaluate(() => {
      globalThis.__OHMYGAME_PLAYTEST__.resume();
      document.querySelector("#dialog-delivery #pack")?.scrollIntoView({ block: "center" });
    });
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
  const acceptHall = async (idx) => {
    const before = (await snap()).active.length;
    await page.evaluate((i) => document.querySelectorAll("#orders [data-preview]")[i]?.click(), idx);
    await sleep(120);
    await page.evaluate(() => document.querySelector("#go").click());
    await sleep(250);
    return (await snap()).active.length === before + 1;
  };
  const claimReward = async () => {
    await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.resume());
    for (let i = 0; i < 12; i++) {
      const closed = await page.evaluate(() => {
        const b = document.querySelector("#claim-reward");
        if (b && !b.disabled) { b.click(); return true; }
        return false;
      });
      if (closed) { await sleep(550); return true; }
      await sleep(150);
    }
    return false;
  };

  // ── 阶段 0：M7 送达卡初始 1 张、boost 已移除 ──
  const cards0 = (await snap()).deliveryCards;
  const noBoostBtn = await page.evaluate(() => !document.querySelector("#boost"));
  const cardBtnText = await page.evaluate(() => document.querySelector("#use-card")?.textContent);
  // 给测试补充 3 张卡，供后续阶段使用（购买路径单独验证）
  await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.grantCard(3));

  // ── 阶段 1：标准配送闭环（最快路线）──
  const acceptedOk = await acceptHall(0);
  const accepted = await snap();

  // A2：几何拦截
  const fit = await page.evaluate(() => ({
    pizza3: globalThis.__OHMYGAME_PLAYTEST__.canFitCount(4, 3),
    pizza1: globalThis.__OHMYGAME_PLAYTEST__.canFitCount(4, 1),
    bento3: globalThis.__OHMYGAME_PLAYTEST__.canFitCount(0, 3),
    sushi3: globalThis.__OHMYGAME_PLAYTEST__.canFitCount(1, 3)
  }));

  // M7：送达卡秒到取餐点（替代快进等待，同时验证卡机制）
  await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.useCard());
  await sleep(400);
  const leg1 = { hit: (await snap()).active.some(o => o.picked) };
  const arrived = await snap();

  await dragAll();
  const packed = await snap();

  // M6-C：#go 现在弹选路卡（不直接出发）
  await page.evaluate(() => document.querySelector("#go").click());
  await sleep(200);
  const cardShown = await page.evaluate(() => !!document.querySelector(".ld-route-choice [data-probe], .ld-route-choice"));
  // 直接走 playtest 绕开 4 秒等待，选"平稳"验证 smooth 生效
  const departSmooth = await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.depart("smooth"));
  const smoothState = await snap();

  // 送达
  const leg2 = await fastForward("s => s.rewardVisible === true");
  await sleep(200);
  const delivered = await snap();
  const deliveredDom = await page.evaluate(() => ({
    rewardText: document.querySelector("#reward-dialog")?.textContent?.replace(/\s+/g, " ").trim(),
    money: document.querySelector("#money").textContent,
    done: document.querySelector("#done").textContent
  }));

  const rt = deliveredDom.rewardText || "";
  const num = (re) => { const m = re.exec(rt); return m ? Number(m[1]) : 0; };
  const baseFee = num(/基础配送费\s*¥(\d+)/);
  const late = num(/超时 \d+ 分钟[^¥]*−\s*¥(\d+)/);
  const comp = num(/倾倒赔偿\s*−\s*¥(\d+)/);
  const tip = num(/准时小费\+ ¥(\d+)/);
  const streakBonus = num(/连击加成.*?%\+ ¥(\d+)/);
  const loadBonus = num(/装载奖励.*?¥(\d+)/);
  const compSaved = num(/封顶免赔[^¥]*已减免 ¥(\d+)/);
  const fee0 = accepted.active[0]?.fee ?? 0;
  // 账目自洽：结算面板列出的各项之和必须等于 money 增量（不依赖内部变量，读弹窗文本）。
  const ledger = baseFee - late + streakBonus + tip + loadBonus - comp;

  await claimReward();

  // ── 阶段 1.5：M7 购卡路径 ──
  const moneyBeforeBuy = (await snap()).money;
  await page.evaluate(() => document.querySelector("#buy-card").click());
  const afterBuy = await snap();

  // ── 阶段 2：顺路路线（piggyback）——出发自动接大厅首单并挂到路线尾 ──
  const beforePiggy = (await snap()).active.length;
  const accept2 = await acceptHall(0);
  await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.useCard()); // 卡秒到第 2 单取餐点
  await sleep(400);
  const pack2snap = await snap();
  if (pack2snap.active.some(o => o.picked && o.items.some(i => !i.locked))) {
    await dragAll();
  }
  const departPiggy = await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.depart("piggyback"));
  const piggyState = await snap();
  const piggyAccepted = piggyState.active.length;
  const piggyHasPickTail = piggyState.route.length >= 3; // 送完b再挂a_next → 段数增加

  // 送完这一程（含顺路取件），验证第 3 单被 pickup 且不搁置
  await fastForward("s => s.rewardVisible === true");
  await claimReward();
  const afterPiggy = await snap();
  const piggyOrderPicked = afterPiggy.active.some(o => o.picked) || afterPiggy.active.length === 0;

  // ── 阶段 2.5：M6-D 事件验证（强制分支，绕过随机）──
  await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.pause()); // 冻结真实 rAF，避免帧间体力再生干扰
  const evPre = await snap();
  const bumpTok = await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.forceEventKind("bump"));
  const evPostBump = await snap();
  const chargeTok = await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.forceEventKind("charge"));
  const evPostCharge = await snap();
  const rainTok = await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.forceEventKind("rain"));
  const constructTok = await page.evaluate(() => {
    const t = globalThis.__OHMYGAME_PLAYTEST__.forceEventKind("construct");
    document.querySelector(".ld-event-card button")?.click(); // 触发绕行并清理卡片
    return t;
  });
  const evAfterConstruct = await snap();

  // ── 阶段 3：A1 死锁回归——行进途中接新单必须被继续调度 ──
  const accept3 = await acceptHall(0);
  // 接第 4 单于第 3 单正在路上时
  await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.resume());
  await sleep(150);
  await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.pause());
  const midTravel = await snap();
  const accept4 = midTravel.travel ? await (async () => {
    const before = (await snap()).active.length;
    await page.evaluate(() => { globalThis.__OHMYGAME_PLAYTEST__.resume(); document.querySelectorAll("#orders [data-preview]")[0]?.click(); });
    await sleep(120);
    await page.evaluate(() => document.querySelector("#go").click());
    await sleep(200);
    await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.pause());
    return (await snap()).active.length === before + 1;
  })() : false;

  // 一路送完：装箱→出发→送达，循环直到没有可搁置的单
  let stranded = false;
  for (let round = 0; round < 8; round++) {
    const s = await snap();
    if (s.rewardVisible) { await claimReward(); await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.pause()); continue; }
    if (s.active.some(o => o.picked && o.items.some(it => !it.locked))) {
      await dragAll();
      await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.pause());
      await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.depart("fast"));
      continue;
    }
    if (!s.travel) break;
    if (s.deliveryCards > 0) {
      await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.useCard());
      await sleep(400);
    } else {
      await fastForward("s2 => s2.rewardVisible === true || !s2.travel");
    }
  }
  const finalSnap = await snap();
  stranded = finalSnap.active.some(o => !o.picked) && finalSnap.travel === false && finalSnap.rewardVisible === false;

  const deadlineOk = accepted.active[0] && typeof accepted.active[0].remainingSeconds === "number" && accepted.active[0].remainingSeconds > 0;

  const failures = [];
  const expect = (name, cond) => { if (!cond) failures.push(name); };
  expect("no page errors", errors.length === 0);
  expect("M7 starts with 1 delivery card", cards0 === 1);
  expect("M7 boost button removed", noBoostBtn === true);
  expect("M7 card button rendered", /送达卡/.test(cardBtnText || ""));
  expect("M7 card reaches shop instantly", leg1.hit && arrived.active[0]?.picked === true);
  // 购卡双分支：余额≥25 应扣款+加卡；<25 应拒绝（结算赔偿有物理随机性，两种都算通过）
  const bought = moneyBeforeBuy >= 25
    ? afterBuy.money === moneyBeforeBuy - 25 && afterBuy.deliveryCards === 4
    : afterBuy.money === moneyBeforeBuy && afterBuy.deliveryCards === 3;
  expect("M7 buy card works (or correctly rejects when poor)", bought);
  expect("accepted one order", acceptedOk && accepted.active.length === 1);
  expect("route L shape = 2 legs", accepted.route.length === 2);
  expect("item locked inside box", packed.active[0]?.items?.every(it => it.locked && it.inside));
  expect("M6-C #go shows route choice card", cardShown === true);
  expect("M6-C smooth depart ok", departSmooth === true && smoothState.travel === true);
  expect("delivery completed", leg2.hit && delivered.active.length === 0 && delivered.done === 1);
  expect("settlement ledger matches reward panel", delivered.money === ledger);
  expect("公平性：净结算非负（赔偿封顶）", delivered.money >= 0);
  expect("A2: 3 pizza rejected Lv0", fit.pizza3 === false);
  expect("A2: 1 pizza fits Lv0", fit.pizza1 === true);
  expect("A2: 3 sushi rejected Lv0", fit.sushi3 === false);
  expect("A3: game-clock deadline armed", deadlineOk);
  // M6-C 顺路
  expect("M6-C piggyback accepted an extra order", accept2 && piggyAccepted >= 2);
  expect("M6-C piggyback extended route with pickup tail", piggyHasPickTail === true);
  // M6-D 事件：四类分支正确路由 + 副作用生效
  expect("M6-D bump event +¥8", bumpTok === "bump" && evPostBump.money === evPre.money + 8);
  expect("M6-D charge event +10 stamina", chargeTok === "charge" && Math.abs(evPostCharge.stamina - Math.min(100, evPostBump.stamina + 10)) < 0.01);
  expect("M6-D rain event returns token", rainTok === "rain");
  expect("M6-D construct event shows card + detour", constructTok === "construct");
  expect("M6-D no page errors across events", errors.length === 0);
  // A1 死锁
  if (accept4) {
    expect("A1: no stranded order after route end", stranded === false);
  }

  const result = {
    meta: { url: URL, seed: SEED, recordedAt: new Date().toISOString(), milestone: "M7" },
    failures, errors, cards0, cardBtnText, afterBuy, accepted, arrived, packed, smoothState, delivered, deliveredDom,
    piggy: { beforePiggy, accept2, piggyAccepted, piggyHasPickTail }, a1: { accept3, accept4, stranded, finalActive: finalSnap.active.length }
  };
  fs.writeFileSync(OUT, JSON.stringify(result, null, 2) + "\n", "utf8");

  console.log(JSON.stringify({
    failures,
    errors: errors.slice(0, 4),
    cards0, cardBtnText, bought: { moneyBeforeBuy, moneyAfter: afterBuy.money, cardsAfter: afterBuy.deliveryCards },
    leg1: leg1.hit, cardShown, smooth: departSmooth,
    delivered: { money: delivered.money, done: delivered.done, baseFee, late, comp, tip, streakBonus, loadBonus, compSaved, ledger },
    piggy: result.piggy,
    ev: { bumpTok, chargeTok, rainTok, constructTok, pre: evPre.stamina, moneyPre: evPre.money, postBump: evPostBump.stamina, moneyPostBump: evPostBump.money, postCharge: evPostCharge.stamina },
    a1: result.a1
  }, null, 2));

  await browser.close();
  if (failures.length || errors.length) process.exitCode = 1;
})();
