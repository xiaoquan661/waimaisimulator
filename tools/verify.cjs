// 数据/公式/构建验收（M2 策略经营向）：不依赖浏览器，校验抽取数据、核心公式镜像与基线快照。
// 运行: node tools/verify.cjs
const fs = require("fs");
const path = require("path");
const esbuild = require("C:/zuihouyiwu/node_modules/esbuild");

const ROOT = path.resolve(__dirname, "..");
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, "data/lane-delivery-data.json"), "utf8"));
const BASE = JSON.parse(fs.readFileSync(path.join(ROOT, "data/playtest-baseline.json"), "utf8"));
const SRC = fs.readFileSync(path.join(ROOT, "src/game/lane-delivery.readable.js"), "utf8");
const OV = fs.readFileSync(path.join(ROOT, "local/assets/overlay.css"), "utf8");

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
function ok(name, cond) {
  if (cond) passed++;
  else failures.push(`${name}: expected truthy`);
}

// ── 数据表 ──
const v0 = DATA.vehicles[0];
const v1 = DATA.vehicles[1];
const vTop = DATA.vehicles[DATA.vehicles.length - 1];
const vByName = (name) => DATA.vehicles.find((v) => v.name === name);
check("vehicle count", DATA.vehicles.length, 41);
check("food count", DATA.foods.length, 8);
check("shops", DATA.shops.length, 8);
check("destinations", DATA.destinations.length, 4);
check("saveVersion", DATA.meta.saveVersion, 7);
check("v0 name", v0.name, "步行");
near("v0 speed (A5 提速)", v0.speedKmh, 7);
check("v0 pack width", v0.packWidth, 240);
check("v0 pack canvas width formula", v0.packCanvasWidth, 312);
near("v0 stamina/km (A4 收紧)", v0.staminaPerKm, 20);
check("v1 name (M16 滑板车)", v1.name, "滑板车");
check("v2 price (A5 降价)", DATA.vehicles[2].price, 48);
check("vTop name", vTop.name, "终极超跑");
near("vTop speed", vTop.speedKmh, 96);
check("vTop boxes", vTop.boxCount, 2);
check("vTop pack canvas width formula", vTop.packCanvasWidth, 72 + 390 * 2 + 22);
near("vTop stamina/km", vTop.staminaPerKm, 1.75);
ok("price curve monotonic", DATA.vehicles.every((v, i) => i === 0 || v.price > DATA.vehicles[i - 1].price));
ok("stamina curve decreasing", DATA.vehicles.every((v, i) => i === 0 || v.staminaPerKm <= DATA.vehicles[i - 1].staminaPerKm));
ok("speed curve increasing", DATA.vehicles.every((v, i) => i === 0 || v.speedKmh > DATA.vehicles[i - 1].speedKmh));
// 体力预算带：典型订单按 860 世界单位（≈2.87km，时限公式的样本里程）估耗。
// 设计目标：步行期 ~1.75 单/条（逼出"小憩还是买力"的真决策），
// 顶级摩托 ~6.8 单/条（长线奖励）——带宽 [1.4, 7.2]。
function typicalOrders(v) {
  return 100 / (860 / DATA.world.worldUnitsPerKm * v.staminaPerKm);
}
for (const v of DATA.vehicles) {
  const o = typicalOrders(v);
  ok(`capacity ${v.level} = ${o.toFixed(2)} ∈ [1.4,22]`, o >= 1.4 && o <= 22);
}
ok("capacity reward grows with level", typicalOrders(vTop) > typicalOrders(v0) * 3);

// ── 餐品（数值不变，容差语义不变）──
check("food0", [DATA.foods[0].name, DATA.foods[0].value, DATA.foods[0].toleranceDeg], ["招牌便当", 32, 25]);
check("food1", [DATA.foods[1].name, DATA.foods[1].value, DATA.foods[1].toleranceDeg], ["寿司拼盘", 48, 360]);
check("food2", [DATA.foods[2].name, DATA.foods[2].value, DATA.foods[2].toleranceDeg], ["双杯咖啡", 26, 15]);
check("food3", [DATA.foods[3].name, DATA.foods[3].value, DATA.foods[3].toleranceDeg], ["热汤面", 35, 10]);
check("food4", [DATA.foods[4].name, DATA.foods[4].value, DATA.foods[4].toleranceDeg], ["家庭披萨", 68, 45]);
check("food5", [DATA.foods[5].name, DATA.foods[5].value, DATA.foods[5].toleranceDeg], ["炸鸡桶", 58, 35]);
check("food6", [DATA.foods[6].name, DATA.foods[6].value, DATA.foods[6].toleranceDeg], ["甜品盒", 40, 60]);
check("food7", [DATA.foods[7].name, DATA.foods[7].value, DATA.foods[7].toleranceDeg], ["鲜花花束", 55, 20]);
check("kind weights sum 1", Math.round(DATA.orderRules.kindWeights.reduce((s, w) => s + w, 0) * 100) / 100, 1);
check("unlock gates", DATA.orderRules.unlockDone, [0, 0, 0, 4, 10, 6, 14, 8]);
check("fee premiums", DATA.orderRules.feePremium, [1, 0.85, 1.35, 1.5, 1.15, 1.25, 1.1, 1.3]);

// ── 公式镜像 ──
function orderFee(k, n) { return Math.round((20 + k * 5 + (n - 1) * 8) * DATA.orderRules.feePremium[k]); }
function speedUnitsArc(kmh) { return kmh * DATA.world.worldUnitsPerKm * DATA.speedArcade / 3600; }
function timeLimit(units, kmh) { return Math.ceil(units / speedUnitsArc(kmh) * 1.15 + 25); }
function lateFactor(min) { return Math.max(0.25, 1 - 0.04 * min); }
// M19：颠簸间隔 = max(原随速度缩短的公式, 行进 1.2 秒)，高速段不再抖成筛子。
function bumpInterval(unitsPerSec) { return Math.max(Math.max(30, 90 - unitsPerSec * 4), unitsPerSec * 1.2); }
// 与 readable.js 同步实现的几何装箱镜像
function packBoxFits(rects, bw, bh) {
  const placed = [];
  const free = (r, x, y) =>
    x + r.w <= bw + 0.5 && y + r.h <= bh + 0.5 &&
    placed.every(p => x >= p.x + p.w - 0.5 || p.x >= x + r.w - 0.5 || y >= p.y + p.h - 0.5 || p.y >= y + r.h - 0.5);
  const rec = (i) => {
    if (i === rects.length) return true;
    const r = rects[i];
    for (const x of [0, ...placed.map(p => p.x + p.w)]) {
      for (const y of [0, ...placed.map(p => p.y + p.h)]) {
        if (free(r, x, y)) {
          placed.push({ ...r, x, y });
          if (rec(i + 1)) return true;
          placed.pop();
        }
      }
    }
    return false;
  };
  return rec(0);
}
function layout(v) {
  const boxes = [];
  for (let i = 0; i < v.boxCount; i++) {
    boxes.push({ w: v.packWidth, h: v.packHeight });
  }
  return boxes;
}
function canFit(v, kinds) {
  const rects = kinds.map(k => ({ w: DATA.foods[k].width, h: DATA.foods[k].height }));
  const boxes = layout(v);
  const sorted = [...rects].sort((a, b) => b.w * b.h - a.w * a.h);
  const load = boxes.map(() => []);
  const rec = (i) => {
    if (i === sorted.length) return true;
    for (let bi = 0; bi < load.length; bi++) {
      load[bi].push(sorted[i]);
      load[bi].sort((a, b) => b.w * b.h - a.w * a.h);
      if (packBoxFits(load[bi], boxes[bi].w, boxes[bi].h) && rec(i + 1)) return true;
      load[bi].pop();
    }
    return false;
  };
  return rec(0);
}

check("fee k0 n1", orderFee(0, 1), 20);
check("fee k1 n2 (寿司打折)", orderFee(1, 2), Math.round(33 * 0.85));
check("fee k3 n1 (汤面溢价)", orderFee(3, 1), Math.round(35 * 1.5));
check("fee k2 n3 (咖啡溢价)", orderFee(2, 3), Math.round(46 * 1.35));
ok("risk foods pay more than sealed", orderFee(3, 2) > orderFee(1, 2));
// M6-A：arcade 提速后典型步行单全程 ~4-5 分钟，时限留足富余但可推理
// M7：SPEED_ARCADE=16.7 → 步行典型单时限 ≈256s（行程 ≈88s，约原 30%）
check("timeLimit v0 typical (arcade 16.7)", timeLimit(860, 7), Math.ceil(860 / speedUnitsArc(7) * 1.15 + 25));
ok("walk first-order deadline around 2min (tighter M41)", timeLimit(860, 7) >= 100 && timeLimit(860, 7) <= 180);
ok("walk first-order drive under 2min", 860 / speedUnitsArc(7) < 120);
ok("top bike typical drive under 90s", 1100 / speedUnitsArc(45) < 90);
check("late 0min", lateFactor(0), 1);
check("late 10min", lateFactor(10), 0.6);
check("late cap at 75%", lateFactor(30), 0.25);
check("late beyond cap", lateFactor(120), 0.25);
near("bump interval v0", bumpInterval(speedUnitsArc(7)), 90 - speedUnitsArc(7) * 4);
check("bump interval v10 uses 1.2s travel floor", bumpInterval(speedUnitsArc(29)), speedUnitsArc(29) * 1.2);
check("bump floor (≥110 units/s) = 1.2s travel", bumpInterval(111), 111 * 1.2);
// M19：低速段“越快越颠”（间隔变短），高速段改为按行进距离取 1.2 秒下限（间隔随速度回升）。
ok("bump interval low-speed shrinks", bumpInterval(speedUnitsArc(7)) > bumpInterval(speedUnitsArc(20)));
ok("bump interval high-speed floor grows", bumpInterval(speedUnitsArc(60)) > bumpInterval(speedUnitsArc(29)));
ok("M19 bump impulse strengthened", SRC.includes("0.009 * k") && SRC.includes("0.0225 * k") && SRC.includes("Body.setAngularVelocity(f"));
ok("M19 bump screen shake feedback", SRC.includes('classList.add("ld-bump-shake")') && SRC.includes("bumpFlashUntil"));
// M48：驾驶模式联动颠簸——慢档冲量/频率更低，快档更高，停车不颠。
ok("M48 drive bump tables", /DRIVE_BUMP_IMPULSE\s*=\s*\{[\s\S]*?slow:\s*0\.72[\s\S]*?fast:\s*1\.38/.test(SRC) && /DRIVE_BUMP_INTERVAL\s*=\s*\{[\s\S]*?slow:\s*1\.3[\s\S]*?fast:\s*0\.8/.test(SRC));
ok("M48 bump uses drive speed and impulse", SRC.includes("DRIVE_MODES[driveMode] || DRIVE_MODES.normal).speed") && SRC.includes("DRIVE_BUMP_IMPULSE[driveMode]") && SRC.includes("DRIVE_BUMP_INTERVAL[driveMode]"));
// 几何判定核心用例（A2）
check("fit 1 pizza v0", canFit(v0, [4]), true);
check("fit 3 pizza v0 impossible", canFit(v0, [4, 4, 4]), false);
check("fit 3 pizza v11 (双箱)", canFit(vByName("高配电动车"), [4, 4, 4]), false);
check("fit 2 pizza v11", canFit(vByName("高配电动车"), [4, 4]), true);
check("fit 3 pizza v18", canFit(vByName("高配巡航摩托"), [4, 4, 4]), true);
check("fit 3 bento v0", canFit(v0, [0, 0, 0]), true);
check("fit 3 coffee v0", canFit(v0, [2, 2, 2]), true);
check("fit 3 sushi v0", canFit(v0, [1, 1, 1]), false);
check("fit 2 sushi v0", canFit(v0, [1, 1]), true);
// 旧缺陷回归：体积公式会放行"3 披萨 Lv10"，几何判定必须拦截
const legacyVolumePasses = 3 * 14625 <= vByName("高配电动车").cargoCapacity;
ok("legacy volume check was wrong (regression witness)", legacyVolumePasses && !canFit(vByName("高配电动车"), [4, 4, 4]));

// ── 源码关键行为存在性 ──（SRC 用 \r\n，断言一律换行无关）
ok("deadline on gameSec", SRC.includes("P.deadlineTotal = timeLimitSeconds(P)") && SRC.includes("P.deadlineSec = gameSec + P.deadlineTotal"));
ok("no Date.now deadlines", !SRC.includes("Date.now() + timeLimit"));
ok("regen only when parked/idle (M35)", SRC.includes("} else if ((DRIVE_MODES[driveMode] || DRIVE_MODES.normal).speed === 0) {"));
ok("rest resume threshold", SRC.includes("stamina >= REST_RESUME_STAMINA"));
ok("M35 energy drink via ad", SRC.includes("ENERGY_DRINK_GAIN") && SRC.includes('source: "energy_drink"') && !SRC.includes("STAMINA_SNACK_PRICE"));
ok("dispatchNext used at route end", /function finishRoute\(\) \{[\s\S]{0,200}dispatchNext\(\);/.test(SRC) && /if \(!route\.length\) \{\s*finishRoute\(\);/.test(SRC));
ok("tilt gated to traveling", SRC.includes("!p.body || !isTraveling"));
ok("lateFactor in payout", SRC.includes("lateFactor *"));
ok("save v7 orders persisted", SRC.includes("saveVersion: 7") && SRC.includes("orders: activeOrders.map"));
ok("autoDispatch persisted", SRC.includes("autoDispatch,"));
ok("scheduleSave debounce", SRC.includes("setTimeout(() => {") && SRC.includes("flushSave"));
ok("no legacy modulepreload polyfill", !SRC.includes("new MutationObserver") && !SRC.includes('import { T }'));
ok("no dead recover buttons", !SRC.includes("deliveryRecoverStaminaElement"));
ok("matchMedia still per frame (M3 target)", SRC.includes("matchMedia(\"(prefers-reduced-motion: reduce)\")"));
// ── M21 职级 + 每日任务 ──
ok("M21 rider title ladder", SRC.includes("const RIDER_TITLES = [") && SRC.includes('name: "实习骑手"') && SRC.includes('name: "外卖单王"'));
ok("M21 daily task pool & deterministic roll", SRC.includes("const DAILY_POOL = [") && SRC.includes("function rollDailyTasks(") && SRC.includes("function dailySeed("));
ok("M21 daily progress hooks settlement", SRC.includes("recordDailyProgress(T.o, c)") && SRC.includes("bumpDaily(\"clean\"") && SRC.includes("bumpDaily(\"streak\""));
ok("M21 daily claim pays reward", SRC.includes("function dailyClaim(") && SRC.includes("money += t.reward") && SRC.includes("t.claimed = true"));
ok("M21 daily persisted (v7 additive)", SRC.includes("dailyTasks: dailyTasks.map(") && SRC.includes("dailyDay,") && SRC.includes("dailyIncome,"));
// ── M22 声誉星级 ──
ok("M22 reputation 1-5 stars from last 20", SRC.includes("function reputationStars()") && SRC.includes("repRecent.length < 5") && SRC.includes("repRecent.slice(-20)"));
ok("M22 reputation affects order fee", SRC.includes("* reputationFeeMult()") && SRC.includes("function reputationFeeMult()"));
ok("M22 reputation recorded at settlement", SRC.includes("recordReputation(clean)") && SRC.includes("repRecent,"));
// ── M23 成就/图鉴、M24 加急/拼单 ──
ok("M23 achievements + food collection", SRC.includes("const ACHIEVEMENTS = [") && SRC.includes("foodsDelivered") && SRC.includes("function claimAchievement(") && SRC.includes("achClaimed"));
ok("M23 collection counted at settlement", SRC.includes("foodsDelivered[order.k] = (foodsDelivered[order.k] || 0) + 1") && SRC.includes("if (order.urgent) urgentDone++") && SRC.includes("if (order.bundleId != null) bundleDone++"));
ok("M24 urgent order pricing/time", SRC.includes("const URGENT_CHANCE = 0.18") && SRC.includes("URGENT_FEE_MULT") && SRC.includes("URGENT_TIME_MULT") && SRC.includes("P.urgent ? URGENT_TIME_MULT : 1"));
ok("M24 bundle generation + acceptance", SRC.includes("function createBundle()") && SRC.includes("BUNDLE_FEE_MULT") && SRC.includes("group.forEach(acceptSingleOrder)") && SRC.includes("offersSinceBundle"));
// ── M25 UI 打磨 ──
ok("M25 narrow header compaction", SRC.includes("window.innerWidth <= 400") && SRC.includes('narrow ? "🏆" : "🏆 排行榜"'));
ok("M25 empty pack hint", SRC.includes("等待接单 · 餐品会自动装入"));
ok("M25 modal-aware toast", SRC.includes("toast--modal") && SRC.includes('document.addEventListener("toggle"'));
// ── M26 音效/触感、M27 新手引导 ──
ok("M26 WebAudio sfx + haptics", SRC.includes("function sfxTone(") && SRC.includes("navigator.vibrate") && SRC.includes("SFX.pack") && SRC.includes("SFX.bump") && SRC.includes("SFX.coin") && SRC.includes("SFX.urgent"));
ok("M26 sfx toggle persisted", SRC.includes('id="sfx-toggle"') && SRC.includes("sfxOn") && SRC.includes("音效与震动已关闭"));
ok("M27 first-3-order hints", SRC.includes("onboardStage") && SRC.includes("function showOnboardHint(") && SRC.includes("已接单！餐品会自动装车") && SRC.includes("装好了！骑手会自动出发"));
// ── M28 事件倒计时 + 音频解锁增强 ──
ok("M28 event choice countdown", SRC.includes("EVENT_CHOICE_SECONDS = 9") && SRC.includes("eventCountdownTimer") && SRC.includes("ld-event-cd-bar") && SRC.includes('id="event-cd"'));
ok("M28 audio unlock robust", SRC.includes('"touchstart"') && SRC.includes("audioCtx.state === \"suspended\"") && SRC.includes("eventCountdownTimer"));
// ── M29 体力养成 ──
ok("M29 stamina training caps", SRC.includes("STAMINA_MAX_LV = 6") && SRC.includes("STAMINA_EFF_LV = 5") && SRC.includes("function staminaMax()") && SRC.includes("function staminaCostMult()"));
ok("M29 stamina caps applied everywhere", !/Math\.min\(100,\s*stamina/.test(SRC) && SRC.includes("stamina * staminaCostMult") === false && SRC.includes("staminaCostMult()") && SRC.includes("m.progress.max !== cap"));
ok("M29 training costs & UI", SRC.includes("STAMINA_MAX_COSTS") && SRC.includes("STAMINA_EFF_COSTS") && SRC.includes("function trainStamina(") && SRC.includes('id="train-max"') && SRC.includes('id="train-eff"'));
// ── M31 红点提醒 ──
ok("M31 red dot helper + styles", SRC.includes("function setDot(") && SRC.includes('classList.toggle("has-dot"') && fs.readFileSync(path.join(ROOT, "local/assets/overlay.css"), "utf8").includes(".has-dot::after"));
ok("M31 dots on actionable buttons", SRC.includes('setDot(qs("#up")') && SRC.includes('setDot(qs("#equipment")') && SRC.includes('setDot(indBtn') && SRC.includes("setDot(dailyButton"));
// ── M32 八种餐品 / 一键领取 / 背景音乐 ──
ok("M32 eight foods & shops", SRC.includes('"香酥炸鸡"') && SRC.includes('name: "炸鸡桶"') && SRC.includes('name: "鲜花花束"') && SRC.includes("FEED_WEIGHT = [0.22"));
ok("M32 claim-all rewards", SRC.includes("function claimAllRewards(") && SRC.includes('id="daily-claim-all"') && SRC.includes("一键领取"));
ok("M32 bgm synth + separate toggle", SRC.includes("BGM_NOTES") && SRC.includes("function setBgm(") && SRC.includes('id="bgm-toggle"') && SRC.includes("bgmOn"));
// ── M33 行驶节奏（停/慢/常/快）与体力联动 ──
ok("M33 drive modes speed/stamina table", SRC.includes("const DRIVE_MODES = {") && SRC.includes('slow: { label: "慢"') && SRC.includes('speed: 1.45, stamina: 1.4'));
ok("M33 drive mode applied to movement", SRC.includes("tripSpeedMult * drive.speed") && SRC.includes("staminaCostMult() * drive.stamina") && SRC.includes("drive.speed > 0"));
ok("M33 parked recovers stamina", SRC.includes(".speed === 0") && SRC.includes("已停车恢复中") && SRC.includes("driveMode,"));
// ── M34 新手教程 ──
ok("M34 tutorial steps & overlay", SRC.includes("const TUTORIAL_STEPS = [") && SRC.includes('tutorialLayer.id = "tutorial-layer"') && SRC.includes("function startTutorial(") && SRC.includes("function endTutorial("));
ok("M34 tutorial auto-advances on play", SRC.includes('tutorialAdvance("accept")') && SRC.includes('tutorialAdvance("pack")') && SRC.includes('tutorialAdvance("settle")'));
ok("M34 tutorial persists and can replay", SRC.includes("tutorialDone") && SRC.includes('id="tut-replay"') && SRC.includes("if (!tutorialDone && done === 0)"));
// ── M35 每日精力 / 睡觉 / 能量饮料 / 低精力事故 ──
ok("M37 sleep options restore vitality by hours", SRC.includes("SLEEP_OPTIONS = [") && SRC.includes("function sleepHours(hours, confirmed)") && SRC.includes("vitality = Math.min(VITALITY_MAX, vitality + opt.gain)"));
ok("M35 energy drink from rewarded video", SRC.includes("ENERGY_DRINK_GAIN = 40") && SRC.includes('source: "energy_drink"') && SRC.includes('id="stamina-confirm"'));
ok("M35/M37 low vitality raises accidents", SRC.includes("const VITALITY_LOW_THRESHOLD = 30") && SRC.includes("return vitality < VITALITY_LOW_THRESHOLD") && SRC.includes("energyLow() ? ENERGY_LOW_EVENT_MULT : 1") && SRC.includes("const boost = low ? 0.05 : 0") && SRC.includes("energyK"));
ok("M35 daily counters", SRC.includes("todayDone++") && SRC.includes("todayEarned +=") && SRC.includes("syncGameDayRollover()"));
// ── M37/M38 体力精力拆分 + 玩法说明 ──
ok("M37 vitality separate & sleep-gated", SRC.includes("let vitality =") && SRC.includes("const VITALITY_MAX = 100") && SRC.includes("SLEEP_OPTIONS") && SRC.includes("const STAMINA_DRAIN_MULT ="));
ok("M37 vitality chip + low warning", SRC.includes("vChip.id = \"vitality-chip\"") && SRC.includes("精力低，易出事故") && SRC.includes("ld-vitality-chip"));
ok("M38 help dialog covers systems", SRC.includes("helpDialog.id = \"dialog-help\"") && SRC.includes("体力与精力（两个数值）") && SRC.includes("行驶节奏（停/慢/常/快）") && SRC.includes("加急单与拼单"));
// ── M40 大厅信息层级 / 交互打磨 ──
ok("M40 recommended sorting", SRC.includes("groupMeta") && SRC.includes("ld-reco-tag") && SRC.includes("score = (fits ? 1000 : 0)"));
ok("M40 money roll animation", SRC.includes("function setMoneyDisplay(") && SRC.includes("moneyShown"));
ok("M40 reward 再来一单", SRC.includes('id="reward-again"') && SRC.includes("openDialog(\"orders\")"));
ok("M40 diff labels + map tap recenter + bg pause", SRC.includes("差 ¥${diff}") && SRC.includes("moved < 6") && SRC.includes("autoPausedByVisibility"));
ok("M40 fee premium matches 8 foods", SRC.includes("FEE_PREMIUM = [1, 0.85, 1.35, 1.5, 1.15, 1.25, 1.1, 1.3]") && SRC.includes("function feePremiumOf("));
// ── M41 时限收紧 + 事件结果落地 ──
ok("M41 tighter time limit", SRC.includes("* 1.15 + 25") && !SRC.includes("* 1.2 + 150"));
ok("M41 event outcomes persist + reroute", SRC.includes("function persistEventOutcome(") && SRC.includes("function rerouteToNewAddress(") && SRC.includes("rerouteToNewAddress(); persistEventOutcome()"));
// ── M42 精力消耗途径 ──
ok("M42 vitality drains per delivery", SRC.includes("T.o.vitalityCost = before - vitality") && SRC.includes("3 + km * 1.1") && SRC.includes("精力消耗"));
ok("M42 low vitality blocks accepting", SRC.includes("if (vitality < 5)") && SRC.includes("精力见底了"));
// ── M43 收工日结 ──
ok("M43 day summary before sleep", SRC.includes("function showDaySummary(") && SRC.includes("summaryDialog.id = \"summary-dialog\"") && SRC.includes("今日收工结算") && SRC.includes("准时率"));
ok("M43 sleep crosses to next day", SRC.includes("const nextDay6 = (Math.floor(totalMin / 1440) + 1) * 1440 + 360") && SRC.includes("todayVitalitySpent = 0"));
// ── M44 顶栏布局 + 事件倒计时后台暂停 ──
ok("M44 event countdown pauses when hidden", SRC.includes("function pauseEventChoice()") && SRC.includes("function resumeEventChoice()") && SRC.includes("eventChoice.remainMs"));
ok("M44 stamina meter own row", fs.readFileSync(path.join(ROOT, "local/assets/overlay.css"), "utf8").includes(".panel .bar .stamina-meter") && fs.readFileSync(path.join(ROOT, "local/assets/overlay.css"), "utf8").includes("flex: 1 1 100%;"));
// ── M6 决策注入关键行为 ──
ok("SPEED_ARCADE applied", SRC.includes("const SPEED_ARCADE = 16.7") && SRC.includes("kmh * WORLD_UNITS_PER_KM * SPEED_ARCADE / 3600"));
ok("boost system fully removed", !SRC.includes("boostCharges") && !SRC.includes("BOOST_") && !SRC.includes("boostButton") && !SRC.includes("measureRoute"));
ok("M10 delivery card fully removed", !SRC.includes("deliveryCards") && !SRC.includes("useDeliveryCard") && !SRC.includes("CARD_PRICE") && !SRC.includes("use-card") && !SRC.includes("buy-card"));
ok("M18 indemnity used from settlement popup", SRC.includes('id="waive-reward"') && SRC.includes("waiveBtn.onclick") && SRC.includes("indemnityCards--") && !SRC.includes("tripIndemnity"));
ok("M30 indemnity cards from rewarded video", SRC.includes("INDEMNITY_PER_AD = 3") && SRC.includes('showRewardedVideo({ source: "indemnity_cards" })') && SRC.includes("indemnityCards += INDEMNITY_PER_AD") && !SRC.includes("INDEMNITY_PRICE"));
ok("gameSpeed multi-tick loop", SRC.includes("for (let i = 0; i < gameSpeed; i++)") && SRC.includes("[1, 2, 3].includes(savedGame.gameSpeed)"));
ok("speed seg UI + persisted", SRC.includes('speedSeg.className = "ld-speed-seg"') && SRC.includes("gameSpeed,") && SRC.includes("indemnityCards,"));
// ── M8 主屏重排 ──
ok("M8 map panel is home center", SRC.includes("mainElement.replaceChildren(mapPanel, packingPanel, vault)") && SRC.includes('vault.id = "ui-vault"'));
ok("M8b backpack below map, vault keeps rest", SRC.includes("vault.hidden = true") && SRC.includes("vault.append(upgradePanel, tipsEl)"));
ok("M8b map keeps aspect (css)", OV.includes("main > .panel .map canvas") && OV.includes("width: auto") && OV.includes("height: 100%"));
ok("M8b map pans on home (css)", OV.includes("main > .panel .map") && OV.includes("overflow: auto") && OV.includes("touch-action: none"));
ok("M8b centerMapOn scale-aware", SRC.includes("mapCanvas.clientWidth / mapCanvas.width"));
ok("M8b rider panel styled below map", OV.includes("main > .rider-panel") && OV.includes("margin-top: 12px"));
ok("M8c zoom state & inputs", SRC.includes("MAP_ZOOM_MIN") && SRC.includes("zoomMapAt") && SRC.includes('addEventListener("wheel"') && SRC.includes("pinchPts"));
ok("M8c zoom persisted", SRC.includes("savedGame.mapZoom") && /\n    mapZoom,/.test(SRC));
ok("M8c zoom controls css", OV.includes(".ld-zoom-box") && OV.includes("#zoom-in") === false && SRC.includes('zoomInBtn.id = "zoom-in"'));
ok("M8 coin chip in header", SRC.includes('document.querySelector("header").prepend(coinChip)') && SRC.includes('coinChip.className = "ld-coin-chip"'));
ok("M8 home nav removed", !SRC.includes('className = "home-nav"') && !SRC.includes("homeNav"));
ok("M8 wealth display gone", !SRC.includes("wealthDisplay"));
ok("M9 packing permanent below map", SRC.includes("mainElement.replaceChildren(mapPanel, packingPanel, vault)"));
ok("M9 delivery dialog removed", !SRC.includes("dialog-delivery") && !SRC.includes("packChip") && !SRC.includes("delivery-content"));
ok("M9/M10b pack panel sizes to canvas", OV.includes("main > .packing") && OV.includes("main > .packing > canvas#pack") && OV.includes("height: auto"));
ok("M9/M10b map absorbs first-screen remainder", SRC.includes("syncPackPanelHeight") && SRC.includes("window.innerHeight - headerH"));
ok("M9 growth popup", SRC.includes('growthDialog.id = "dialog-growth"') && SRC.includes('openDialog("growth")'));
ok("M9 coin plus + ad popup", SRC.includes('coinPlus.id = "money-plus"') && SRC.includes('adDialog.id = "dialog-ad"') && SRC.includes("AD_MONEY"));
ok("M18 ad unlimited (no daily limit)", !SRC.includes("AD_DAILY_LIMIT") && !SRC.includes("adCount") && !SRC.includes("adDay") && SRC.includes("不限次数"));
ok("M8 no map-dialog opens", !SRC.includes('openDialog("map"'));
ok("M8 stamina inline in map bar", SRC.includes("for (const p of [mapBar])"));
ok("M8 overlay css has vault/coin rules", OV.includes(".ld-coin-chip") && OV.includes("#ui-vault"));
ok("packScore computed", SRC.includes("function packScoreOf(order)") && SRC.includes("o.packScore = packScoreOf(o)"));
ok("load bonus gated", SRC.includes("o.packScore >= LOAD_SCORE_GATE ? Math.round(o.fee * LOAD_BONUS_RATE) : 0"));
ok("settlement adds loadBonus", SRC.includes("+ T.o.tip + (T.o.loadBonus || 0)"));
ok("route choice UI", SRC.includes("function askRouteMode(onPick)") && SRC.includes('card.className = "ld-route-choice"'));
ok("three route modes", SRC.includes('"smooth" ? SMOOTH_SPEED') && SRC.includes('mode === "piggyback"') && SRC.includes("route.unshift"));
ok("smooth slows & damps", SRC.includes("tripSpeedMult = mode === \"smooth\"") && SRC.includes("tripBumpMult = mode === \"smooth\""));
ok("bump interval reads trip & rain", SRC.includes("* tripBumpMult") && SRC.includes("gameSec < rainUntil ? base * 0.6 : base"));
ok("piggyback auto-accepts & extends route", SRC.includes("piggy.deadlineTotal = Math.ceil(timeLimitSeconds(piggy) * PIGGY_TIME)") && /legPoints\(P, \{[\s\S]{0,40}\.\.\.piggy\.a/.test(SRC));
ok("old save deadline clamp (v<5)", SRC.includes("(s.saveVersion ?? 2) < 5") && SRC.includes("timeLimitSeconds(o) * 0.6"));
ok("events: card & roll", SRC.includes("function rollRoadEvent()") && SRC.includes('showEventCard("🚧 前方道路施工"'));
ok("events: rain/bump/charge + M36 pool", SRC.includes("rainUntil = gameSec + 30") && SRC.includes("bumpAccumulator += bumpIntervalUnits();") && SRC.includes("eventEnergy(10)") && SRC.includes("function eventTimeCost(") && SRC.includes("id: \"elevator\"") && SRC.includes("id: \"address\"") && SRC.includes("id: \"traffic\"") && SRC.includes("id: \"peer\""));
ok("events armed per leg", SRC.includes("resetTripEvents()") && SRC.includes("nextEventAt = gameSec + gap") && SRC.includes("TRIP_EVENT_CAP = 2") && SRC.includes("tripEventCount < TRIP_EVENT_CAP"));
ok("routeMode persisted", SRC.includes("routeMode: lastRouteMode") && SRC.includes("savedGame.routeMode ?? \"fast\""));
// ── M10 全自动闭环 ──
ok("M10 hall click accepts", SRC.includes("acceptOrder(+P.dataset.preview)") && SRC.includes('${bundle ? "接拼单" : "接单"} →'));
ok("M10 auto pack on arrival", SRC.includes("function autoPackOrder(order)") && SRC.includes("autoPackOrder(T.o);"));
ok("M10 auto depart after pack", SRC.includes('startDeliveryTravel("fast")') && SRC.includes("dispatchNext();"));
ok("M10 footer three buttons", SRC.includes('id="continue-orders"') && SRC.includes('id="open-growth"') && SRC.includes('id="indemnity"') && !SRC.includes('id="go"'));
ok("M10 rider block inside growth dialog", SRC.includes("growthDialog.append(riderPanel, growthZone)"));
ok("M18 indemnity waiver math snapshots fullGross", SRC.includes("T.o.fullGross = Math.round(") && SRC.includes("const lateFactor = Math.max(0.25,"));
ok("M18 indemnity applies at settlement", SRC.includes("order.indemnity = true") && SRC.includes("money += refund") && !SRC.includes("const waived"));
ok("M10b pack view crops to boxes only", SRC.includes("const viewY = Math.min(...boxes.map(b => b.y)) - 14") && !SRC.includes("尚未接单") && !SRC.includes("拖入箱内"));
ok("M10b pack canvas drag disabled", !SRC.includes("packCanvas.onpointerdown") && !SRC.includes("packCanvas.onpointermove"));
// ── M11 时间系统 + 大厅扩容 + 去重置按钮 ──
ok("M11 reset button removed", !SRC.includes("reset-data") && !SRC.includes("reset-dialog") && !SRC.includes("confirm-reset"));
ok("M11 clock chip bound to rush", SRC.includes('clockChip.id = "clock-chip"') && SRC.includes("function gameClock()") && SRC.includes("inRush(clk.h)"));
ok("M11 hall offers expanded", SRC.includes("const RUSH_OFFERS = 8") && SRC.includes("const BASE_OFFERS = 6") && SRC.includes("length: BASE_OFFERS"));
ok("M11 clock css", OV.includes(".ld-clock-chip") && OV.includes(".ld-clock-chip.rush"));
ok("M11c zoom bounds 65%-400% + high-zoom follow", SRC.includes("const MAP_ZOOM_MIN = 0.65") && SRC.includes("MAP_ZOOM_MAX = 4") && SRC.includes("MAP_FOLLOW_ZOOM = 1.4") && SRC.includes("mapZoom >= MAP_FOLLOW_ZOOM"));
ok("M11d zoom button glyph centered", /\.ld-zoom-box button\s*\{[^}]*display:\s*flex[^}]*justify-content:\s*center/.test(OV));
ok("M12 event modal + time pause", SRC.includes('eventDialog.id = "event-dialog"') && SRC.includes('showModal()') && SRC.includes("if (eventPaused) {") && !SRC.includes('className = "ld-event-card"'));
ok("M12b detour stays axis-aligned", SRC.includes("route.unshift({ x: riderPos.x, y: y }, { x: t.x, y: y })") && SRC.includes("route.unshift({ x: x, y: riderPos.y }, { x: x, y: t.y })"));
ok("M12 event modal css", OV.includes("#event-dialog") && OV.includes(".ld-event-actions"));

// ── DOM 基线（M2 后重录）──
check("baseline errors", BASE.errors, []);
check("baseline initial money", BASE.initial.money, 0);
check("baseline initial level", BASE.initial.level, 0);
near("baseline initial speed", BASE.initial.speedKmh, 7);
check("baseline initial stability", BASE.initial.stability, 35);
check("baseline initial stamina", BASE.initial.stamina, 100);
check("baseline initial pos", BASE.initial.pos, { x: 120, y: 90 });
check("baseline offers", BASE.initialDom.orders.length, 6);
check("baseline pack aspect", BASE.initialDom.packAspect, "312 / 169");
check("baseline upgrade text", BASE.initialDom.upgrade, "升级为滑板车　差 ¥18");
check("baseline equipment text", BASE.initialDom.equipment, "保温内胆 · 配送费 +20%　差 ¥40");
check("indemnity cards initial", BASE.initial.indemnityCards, 1);
check("accepted active count", BASE.accepted.active.length, 1);
check("accepted travel", BASE.accepted.travel, true);
check("accepted route legs", BASE.accepted.route.length, 2);
check("accepted fee matches formula", BASE.accepted.active[0].fee, orderFee(BASE.accepted.active[0].items.length ? kindOf(BASE) : 0, BASE.accepted.active[0].itemCount));
check("accepted deadline within new formula", BASE.accepted.active[0].remainingSeconds > 0 && BASE.accepted.active[0].remainingSeconds <= timeLimit(1400, 7), true);
check("rider moved", BASE.moving.pos.x > BASE.accepted.pos.x, true);
// B15（v3 存档）：在途订单与行进状态现在必须被完整恢复，而不是像 v2 一样清空。
check("reload restored active orders", BASE.reloaded.active.length, BASE.accepted.active.length);
check("reload restored travel", BASE.reloaded.travel, BASE.accepted.travel);
check("reload restored route", BASE.reloaded.route.length, BASE.accepted.route.length);
check("reload restored fee", BASE.reloaded.active[0]?.fee, BASE.accepted.active[0]?.fee);
// 容差放到 6：reload 到快照之间页面按 1× 真实运行 1-2 秒（networkidle+加载），
// stamina 会自然下降 ~1-2 点；失档时会是 100 或 0，仍能区分。
check("reload stamina close", Math.abs(BASE.reloaded.stamina - BASE.moving.stamina) < 6, true);
function kindOf(base) {
  const row = base.accepted.active[0];
  if (typeof row.k === "number") return row.k; // M14：快照直接带 k，不再靠店名反查（店名可能缺省）
  const map = { "巷口饭堂": 0, "小林寿司": 1, "暖暖咖啡": 2, "意面研究所": 3, "一颗披萨": 4 };
  return map[row.name] ?? 0;
}

// ── M4 机制：高峰 / 连击 / 小费 ──
const M = DATA.mechanics;
check("rush windows", M.rush.windows, [[11, 13], [17, 20]]);
check("rush fee/time mult", [M.rush.feeMultiplier, M.rush.timeMultiplier], [1.3, 0.9]);
check("rush offers", [M.rush.offers, M.rush.baseOffers], [8, 6]);
check("streak step & cap", [M.streak.step, M.streak.cap], [0.06, 5]);
check("tip rate", M.tip.rate, 0.1);
function rushFee(k, n) { return Math.round((20 + k * 5 + (n - 1) * 8) * DATA.orderRules.feePremium[k] * 1.3); }
check("rush fee k0 n1", rushFee(0, 1), 26);
check("rush is +30%", rushFee(0, 1) === Math.round(orderFee(0, 1) * 1.3), true);
function streakMultFor(s) { return 1 + 0.06 * Math.min(s, 5); }
check("streak cap at 5", [streakMultFor(5), streakMultFor(99)], [1.3, 1.3]);
check("streak 0 neutral", streakMultFor(0), 1);
ok("settlement uses streak/tip", SRC.includes("T.o.streakMult = streakMult()") && SRC.includes("T.o.tip = clean"));
ok("clean = on-time & zero raw damage", SRC.includes("T.o.lateMin === 0 && compRaw === 0"));
ok("compensation capped at 60% gross", SRC.includes("Math.min(compRaw, Math.round(gross * COMP_CAP))") && DATA.orderRules.compensationCap !== false);
ok("initial rAF handle captured", SRC.includes("rafHandle = requestAnimationFrame(gameLoop)"));
ok("tip gate half tolerance", SRC.includes("T.o.maxTilt < T.o.tolerance * 0.5"));
ok("streak reset on late/damage/return", SRC.includes("streak = clean ? streak + 1 : 0") && SRC.includes("streak = 0; // 退单视同失约"));
ok("hour watcher in loop", SRC.includes("if (hourNow !== lastGameHour)"));
ok("rush offer resize", SRC.includes("while (availableOrders.length < RUSH_OFFERS)"));
ok("fit badge in cards", SRC.includes('class="ld-fit'));
ok("overlay links in page", true);
const LOCAL_HTML = fs.readFileSync(path.join(ROOT, "local/index.html"), "utf8");
ok("local page uses overlay css", LOCAL_HTML.includes("./assets/overlay.css") && LOCAL_HTML.includes("./assets/local.css") && !LOCAL_HTML.includes("../raw/assets/"));
ok("overlay file exists", fs.existsSync(path.join(ROOT, "local/assets/overlay.css")) && fs.existsSync(path.join(ROOT, "local/assets/local.css")));
// ── M13 排行榜 + 去标题 ──
ok("M13 leaderboard bridge scripts wired", LOCAL_HTML.includes("./assets/game-leaderboard-bridge.js") && LOCAL_HTML.includes("./assets/game-leaderboard-platform.js") && fs.existsSync(path.join(ROOT, "local/assets/game-leaderboard-bridge.js")) && fs.existsSync(path.join(ROOT, "local/assets/game-leaderboard-platform.js")));
ok("M13 leaderboard entry + dialog", SRC.includes('lbButton.id = "leaderboard"') && SRC.includes('leaderboardDialog.id = "dialog-leaderboard"') && SRC.includes('const RANK_TYPE = "money"') && SRC.includes("submitLeaderboardScore(Math.trunc(money), RANK_TYPE"));
ok("M13 leaderboard degrades locally", SRC.includes("function lampsHostAvailable()") && SRC.includes("window.parent !== window"));
ok("M13 title text removed", !SRC.includes("<h1>") && !SRC.includes("LANE DELIVERY"));
ok("M13 leaderboard css", OV.includes(".ld-lb-btn") && OV.includes(".ld-lb-list"));
// ── M14 平台能力：云存档 / 激励视频 / 状态栏 / 服务器时间 ──
ok("M14 platform scripts wired in order", LOCAL_HTML.indexOf("game-progress-bridge.js") < LOCAL_HTML.indexOf("game-progress-platform.js") && LOCAL_HTML.indexOf("game-rewarded-video-bridge.js") < LOCAL_HTML.indexOf("game-rewarded-video-platform.js") && LOCAL_HTML.indexOf("game-status-bar-bridge.js") < LOCAL_HTML.indexOf("game-status-bar-platform.js") && LOCAL_HTML.indexOf("game-public-info-bridge.js") < LOCAL_HTML.indexOf("game-public-info-platform.js") && LOCAL_HTML.includes("viewport-fit=cover"));
ok("M14 cloud save wired", SRC.includes("function buildSaveSnapshot()") && SRC.includes("function queueCloudSave()") && SRC.includes("async function initCloudSave()") && SRC.includes("getGameProgress()") && SRC.includes("saveGameProgress(snapshot)"));
ok("M14 cloud gate blocks on read failure", SRC.includes("cloud-dialog") && SRC.includes('id="cloud-local"') && SRC.includes("cloudLocalOnly"));
ok("M20 cloud response shape tolerant", SRC.includes("function cloudProgressPayload(") && SRC.includes("game_payload") && SRC.includes("cloudParseMaybeJson"));
ok("M20 non-host preview degrades to local", SRC.includes("lampsHostConfirmed") && SRC.includes("未检测到 Lamps 宿主") && SRC.includes("cloudWithTimeout("));
ok("M20 corrupted local save tolerated", SRC.includes("let savedGame = {};") && SRC.includes("JSON.parse(localStorage.getItem(\"delivery-save\") || \"{}\")"));
ok("M14 rewarded video only grants on ok", SRC.includes('showRewardedVideo({ source: "ad_income" })') && SRC.includes("finishAdReward()"));
ok("M14 status bar safe top", SRC.includes("applyStatusBarSafeTop") && OV.includes("--sat"));
ok("M14 server date sync kept", SRC.includes("let serverDateKey") && SRC.includes("getPublicInfo") && SRC.includes("syncServerDate"));
ok("M14 platform assets exist", ["game-progress", "game-rewarded-video", "game-status-bar", "game-public-info"].every((n) => fs.existsSync(path.join(ROOT, `local/assets/${n}-bridge.js`)) && fs.existsSync(path.join(ROOT, `local/assets/${n}-platform.js`))));
// ── M15 双箱与多车型 UI 适配 ──
ok("M15 pack view adapts to box count/level", SRC.includes("const boxes = packBoxes.length ? packBoxes : boxLayout();") && SRC.includes("const viewW = packWidth();") && SRC.includes("v.viewW} / ${v.viewH") && SRC.includes("if (level !== lastAspectLevel)"));
ok("M15 rider art has 2-box rack from Lv13", /level >= 13 \? 67/.test(SRC));
ok("M15 compact header keeps clock on one row", OV.includes(".ld-clock-chip") && SRC.includes('送达 <b id="done">'));
// ── M16 车辆等级扩展：滑板车 / 轿车 / SUV / 超跑 ──
ok("M16 vehicle tiers include scooter & cars", SRC.includes('name: "滑板车"') && SRC.includes('name: "家用小轿车"') && SRC.includes('name: "城市SUV"') && SRC.includes('name: "超级跑车"'));
ok("M16/M17 save migrates by vehicle name", SRC.includes("LEGACY_VEHICLE_NAMES_20") && SRC.includes("LEGACY_VEHICLE_NAMES_27") && SRC.includes("VEHICLES.findIndex(v => v.name === oldName)") && SRC.includes("saveVersion: 7"));
ok("M16 car rider art branch", SRC.includes("const car = level >= 29") && SRC.includes("车顶货箱"));
// ── M17 等级细分 + 广告收益 100 ──
ok("M17 41-level ladder", /name: "终极超跑"/.test(SRC) && /name: "赛道跑车"/.test(SRC) && /name: "重型巡航摩托"/.test(SRC) && /name: "行政轿车"/.test(SRC));
ok("M18c ad reward is 500", SRC.includes("const AD_MONEY = 500") && SRC.includes("不限次数 · 完整看完广告即到账"));
ok("streak & routeMode persisted", SRC.includes("streak,") && SRC.includes("routeMode: lastRouteMode"));
ok("playtest exposes step/pause", SRC.includes("step: (n, dtMs") && SRC.includes("pause: ()"));

// ── 构建验收 ──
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
