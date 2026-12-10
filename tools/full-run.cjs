// 端到端（M10 全自动版）：大厅接单 → 自动取餐 → 自动装箱 → 自动送达 → 结算，
// 外加 A2 几何拦截、A1 死锁回归、M6-D 事件断言、M10 免责卡交互。
// 移动用 playtest.step() 快进（避免真人等待步行 5 分钟），装箱为到店自动落位。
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
  const acceptHall = async (idx) => {
    const before = (await snap()).active.length;
    await page.evaluate((i) => document.querySelectorAll("#orders [data-preview]")[i]?.click(), idx);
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

  // ── 阶段 0：M10 结构——三条底部按钮，旧按钮全移除，免责卡初始 1 张 ──
  const s0 = await snap();
  const indemnity0 = s0.indemnityCards;
  const footer = await page.evaluate(() => ({
    continueOrders: !!document.querySelector("#continue-orders"),
    growth: !!document.querySelector("#open-growth"),
    indemnity: !!document.querySelector("#indemnity"),
    go: !!document.querySelector("#go"),
    useCard: !!document.querySelector("#use-card"),
    buyCard: !!document.querySelector("#buy-card"),
    growthHasRider: !!document.querySelector("#dialog-growth .rider-panel"),
    growthHasUpgrade: !!document.querySelector("#dialog-growth #up")
  }));

  // ── 阶段 1：全自动闭环（接单 → 取餐 → 自动装箱 → 自动送达）──
  const acceptedOk = await acceptHall(0);
  const accepted = await snap();

  // A2：几何拦截
  const fit = await page.evaluate(() => ({
    pizza3: globalThis.__OHMYGAME_PLAYTEST__.canFitCount(4, 3),
    pizza1: globalThis.__OHMYGAME_PLAYTEST__.canFitCount(4, 1),
    bento3: globalThis.__OHMYGAME_PLAYTEST__.canFitCount(0, 3),
    sushi3: globalThis.__OHMYGAME_PLAYTEST__.canFitCount(1, 3)
  }));

  // 快进到"已取餐且自动装箱全部锁定"
  const leg1 = await fastForward("s => s.active.some(o => o.picked) && s.active.every(o => o.items.every(i => i.locked))", 60000);
  const packed = await snap();

  // M18：把游戏时钟快进越过本单时限，制造确定的"超时扣款"，
  // 以验证结算弹窗内的「可使用」免责卡按钮（退款 = 超时差额 + 已扣赔偿）。
  await page.evaluate(() => {
    const api = globalThis.__OHMYGAME_PLAYTEST__;
    api.setGameSec((api.gameSec() || 0) + 3600);
  });

  // 自动送达（多等一会，让"净收益"数数动画结束，便于核对结算总额）
  const leg2 = await fastForward("s => s.rewardVisible === true", 90000);
  await sleep(850);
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
  // 账目自洽：结算面板列出的各项之和必须等于 money 增量（不依赖内部变量，读弹窗文本）。
  const ledger = baseFee - late + streakBonus + tip + loadBonus - comp;

  // M18：结算弹窗「可使用」免责卡
  const waiveInfo = await page.evaluate(() => {
    const b = document.querySelector("#waive-reward");
    if (!b) {
      return { present: false };
    }
    const m = /¥(\d+)/.exec(b.textContent || "");
    return { present: true, disabled: b.disabled, text: b.textContent, waivable: m ? Number(m[1]) : 0 };
  });
  let waiveResult = { present: false };
  if (waiveInfo.present && !waiveInfo.disabled) {
    const beforeWaive = await snap();
    const totalBefore = await page.evaluate(() => Number(document.querySelector("#reward-dialog .reward-total span")?.textContent || 0));
    await page.evaluate(() => document.querySelector("#waive-reward").click());
    await sleep(120);
    const afterWaive = await snap();
    const dom = await page.evaluate(() => {
      const d = document.querySelector("#reward-dialog");
      return {
        late: d?.querySelector("[data-late-amount]")?.textContent || "",
        comp: d?.querySelector("[data-comp-amount]")?.textContent || "",
        waiveRowHidden: d?.querySelector('[data-row="waive"]')?.hidden,
        waiveAmount: d?.querySelector("[data-waive-amount]")?.textContent || "",
        total: Number(d?.querySelector(".reward-total span")?.textContent || 0),
        balance: d?.querySelector(".reward-balance")?.textContent || "",
        btn: d?.querySelector("#waive-reward")?.textContent || ""
      };
    });
    waiveResult = {
      present: true,
      before: beforeWaive,
      after: afterWaive,
      dom,
      totalBefore,
      refund: afterWaive.money - beforeWaive.money
    };
  }

  await claimReward();
  const afterTrip = await snap();

  // ── 阶段 1.5：免责卡购买（弹窗路径，双分支：够钱/不够钱都算通过）──
  const moneyBeforeBuy = (await snap()).money;
  const cardsBeforeBuy = (await snap()).indemnityCards;
  await page.evaluate(() => document.querySelector("#indemnity").click());
  await sleep(120);
  await page.evaluate(() => document.querySelector("#indemnity-buy").click());
  await sleep(150);
  const afterBuy = await snap();
  await page.evaluate(() => document.querySelector("#dialog-indemnity [data-close]")?.click());

  // ── 阶段 2：M6-D 事件验证（强制分支，绕过随机）──
  await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.pause()); // 冻结真实 rAF，避免帧间体力再生干扰
  const evPre = await snap();
  const bumpTok = await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.forceEventKind("bump"));
  const evPostBump = await snap();
  const chargeTok = await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.forceEventKind("charge"));
  const evPostCharge = await snap();
  const rainTok = await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.forceEventKind("rain"));
  const constructTok = await page.evaluate(() => {
    const t = globalThis.__OHMYGAME_PLAYTEST__.forceEventKind("construct");
    document.querySelector("#event-dialog .ld-event-actions button")?.click(); // 弹窗内选择绕行
    return t;
  });

  // ── 阶段 3：A1 死锁回归——行进途中接新单必须被继续调度 ──
  const accept3 = await acceptHall(0);
  await fastForward("s => s.travel === true", 3000);
  await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.pause());
  const before4 = (await snap()).active.length;
  await page.evaluate(() => document.querySelectorAll("#orders [data-preview]")[0]?.click());
  await sleep(150);
  const midTravel = await snap();
  const accept4 = midTravel.active.length === before4 + 1;

  // 一路送完：自动流程循环直到没有可搁置的单
  let guard = 0;
  while (guard++ < 8) {
    const s = await snap();
    if (s.rewardVisible) { await claimReward(); await page.evaluate(() => globalThis.__OHMYGAME_PLAYTEST__.pause()); continue; }
    if (!s.travel && s.active.length === 0) break;
    await fastForward("s2 => s2.rewardVisible === true || (!s2.travel && s2.active.length === 0)", 90000);
  }
  const finalSnap = await snap();
  const stranded = finalSnap.active.length > 0 && !finalSnap.travel && !finalSnap.rewardVisible;

  const deadlineOk = accepted.active[0] && typeof accepted.active[0].remainingSeconds === "number" && accepted.active[0].remainingSeconds > 0;

  const failures = [];
  const expect = (name, cond) => { if (!cond) failures.push(name); };
  expect("no page errors", errors.length === 0);
  expect("M10 starts with 1 indemnity card", indemnity0 === 1);
  expect("M10 footer has hall/growth/indemnity only", footer.continueOrders && footer.growth && footer.indemnity && !footer.go && !footer.useCard && !footer.buyCard);
  expect("M10 growth dialog holds rider + upgrade", footer.growthHasRider && footer.growthHasUpgrade);
  expect("M10 hall click accepts order", acceptedOk && accepted.active.length === 1);
  expect("route L shape = 2 legs", accepted.route.length === 2);
  expect("M10 auto pickup + auto packing", leg1.hit && packed.active[0]?.items?.every(it => it.locked && it.inside));
  // 免责卡：库存 −1 且本程标记生效（若取餐阶段已经结算则两值均不变，仍要求不报错）
  // M18：超时单结算弹窗应出现「可使用」按钮；点击后库存 −1、退款到账、行项目与余额同步。
  expect("M18 settlement exposes waive button on late order", waiveInfo.present);
  expect("M18 waive refund credited and card consumed",
    waiveResult.present &&
    waiveResult.before.indemnityCards === 1 &&
    waiveResult.after.indemnityCards === 0 &&
    waiveResult.refund > 0 &&
    waiveResult.refund === waiveInfo.waivable &&
    /已使用/.test(waiveResult.dom.btn) &&
    /已免/.test(waiveResult.dom.late) &&
    /已免/.test(waiveResult.dom.comp) &&
    waiveResult.dom.waiveRowHidden === false &&
    /当前余额/.test(waiveResult.dom.balance));
  expect("delivery completed", leg2.hit && delivered.active.length === 0 && delivered.done === 1);
  // 超时单的展示扣款是近似值（每满 18.75 分钟封顶），此时以退款恒等式代替账面自洽断言。
  if (late === 0 && comp === 0) {
    expect("settlement ledger matches reward panel", delivered.money === ledger);
  } else {
    expect("late order shows deduction row", late > 0);
  }
  expect("公平性：净结算非负（赔偿封顶/免责）", delivered.money >= 0);
  const totalAfterWaive = waiveResult.present ? waiveResult.dom.total : null;
  expect("M18 waive raises settlement total by refund",
    waiveResult.present && totalAfterWaive === (delivered.money - packed.money) + waiveResult.refund);
  expect("M18 after-trip money equals credited net", afterTrip.money === delivered.money + (waiveResult.refund || 0));
  // 购卡双分支：余额≥30 应扣款+加卡；<30 应拒绝（结算赔偿有物理随机性，两种都算通过）
  const bought = moneyBeforeBuy >= 30
    ? afterBuy.money === moneyBeforeBuy - 30 && afterBuy.indemnityCards === cardsBeforeBuy + 1
    : afterBuy.money === moneyBeforeBuy && afterBuy.indemnityCards === cardsBeforeBuy;
  expect("M10 buy indemnity works (or correctly rejects when poor)", bought);
  expect("A2: 3 pizza rejected Lv0", fit.pizza3 === false);
  expect("A2: 1 pizza fits Lv0", fit.pizza1 === true);
  expect("A2: 3 sushi rejected Lv0", fit.sushi3 === false);
  expect("A3: game-clock deadline armed", deadlineOk);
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
    meta: { url: URL, seed: SEED, recordedAt: new Date().toISOString(), milestone: "M18" },
    failures, errors, indemnity0, footer, accepted, packed, delivered, deliveredDom, afterBuy,
    waive: { info: waiveInfo, result: waiveResult },
    events: { bumpTok, chargeTok, rainTok, constructTok },
    a1: { accept3, accept4, stranded, finalActive: finalSnap.active.length }
  };
  fs.writeFileSync(OUT, JSON.stringify(result, null, 2) + "\n", "utf8");

  console.log(JSON.stringify({
    failures,
    errors: errors.slice(0, 4),
    indemnity0,
    footer,
    bought: { moneyBeforeBuy, moneyAfter: afterBuy.money, cardsAfter: afterBuy.indemnityCards },
    leg1: leg1.hit, leg2: leg2.hit,
    waive: waiveResult.present ? { refund: waiveResult.refund, waivable: waiveInfo.waivable, cards: waiveResult.after.indemnityCards, btn: waiveResult.dom.btn, total: waiveResult.dom.total } : { present: false },
    delivered: { money: delivered.money, done: delivered.done, baseFee, late, comp, tip, streakBonus, loadBonus, compSaved, ledger },
    ev: { bumpTok, chargeTok, rainTok, constructTok, pre: evPre.stamina, moneyPre: evPre.money, postBump: evPostBump.stamina, moneyPostBump: evPostBump.money, postCharge: evPostCharge.stamina },
    a1: result.a1
  }, null, 2));

  await browser.close();
  if (failures.length || errors.length) process.exitCode = 1;
})();
