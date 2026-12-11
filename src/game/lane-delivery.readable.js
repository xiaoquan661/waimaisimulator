
import { Engine, Bodies, Body, Composite, Constraint, Matter as Rt } from "./vendor/matter.js";
// Vite modulepreload polyfill 已移除：本地为单入口 ESM，无动态 preload，原实现只留一个常驻 MutationObserver。
function renderCityMap(image) {
  const canvasElement = document.createElement("canvas");
  canvasElement.width = 1800;
  canvasElement.height = 1040;
  const b = canvasElement.getContext("2d");
  b.fillStyle = "#f1eddc";
  b.fillRect(0, 0, 1800, 1040);
  const T = image.naturalWidth / 1254;
  const f = image.naturalHeight / 1254;
  const e = [58, 274, 484, 707, 917];
  const l = [63, 307, 550, 796, 1040];
  for (let s = -1; s < 6; s++) {
    for (let r = -1; r < 10; r++) {
      const d = 120 + r * 180 + 21;
      const n = 90 + s * 160 + 20;
      if (d + 138 < 0 || n + 120 < 0 || d > 1800 || n > 1040) {
        continue;
      }
      const c = ((r + 10) * 7 + (s + 7) * 11) % 25;
      const o = c % 5;
      const t = Math.floor(c / 5);
      b.fillStyle = "#d6d6bf";
      b.beginPath();
      b.roundRect(d - 3, n - 3, 144, 126, 9);
      b.fill();
      b.save();
      b.beginPath();
      b.roundRect(d, n, 138, 120, 6);
      b.clip();
      b.globalAlpha = 0.85;
      b.drawImage(image, e[o] * T, l[t] * f, 184 * T, 160 * f, d, n, 138, 120);
      b.restore();
    }
  }
  b.strokeStyle = "#ddd9c6";
  b.lineWidth = 2;
  b.setLineDash([8, 12]);
  b.beginPath();
  for (let s = 120; s < 1800; s += 180) {
    b.moveTo(s, 0);
    b.lineTo(s, 1040);
  }
  for (let s = 90; s < 1040; s += 160) {
    b.moveTo(0, s);
    b.lineTo(1800, s);
  }
  b.stroke();
  b.setLineDash([]);
  return canvasElement;
}
function renderRiderArt(level, equip, b) {
  const T = "#29483e";
  const car = level >= 29; // 小轿车 / SUV / 超跑
  const suv = level >= 33 && level <= 36;
  const sportsCar = level >= 37;
  const f = level >= 19; // 摩托
  const e = level >= 9; // 电动车
  const l = car ? level - 29 : f ? level - 19 : e ? level - 9 : level;
  const r = ["#8b9b76", "#7d8f6a", "#bc9570", "#759f91", "#668ba4", "#b77d64", "#3c7965", "#c19e61", "#dd9866", "#8daa80", "#6f9ca0", "#578173", "#426d62", "#2c5d50", "#ad7f60", "#678d8b", "#5e7c9a", "#6d7873", "#9a7954", "#3f6460", "#294f48", "#4a6d7c", "#587a96", "#6d6290", "#8a5f7a", "#a04e58", "#7a2e3a", "#9b6a44", "#8a7a4e", "#5d7f60", "#4f6b7a", "#6a5a86", "#7c4a5a", "#8f3f45", "#a8514e", "#b5604f", "#9a4a4a", "#84447b", "#5c4a8a", "#3f5a8a", "#2f4a6e"][level];
  const d = (o, t) => `<g transform="translate(${o} 176)"><circle r="${t}" fill="#34463e"/><circle r="${t - 5}" fill="#eee9d7" stroke="#a6b5a1" stroke-width="2"/>${Array.from({
    length: f ? 6 : 12
  }, (a, i) => `<path d="M0 0L${Math.cos(i * Math.PI / (f ? 3 : 6)) * (t - 7)} ${Math.sin(i * Math.PI / (f ? 3 : 6)) * (t - 7)}" stroke="${f ? "#819285" : "#b4bdab"}" stroke-width="${f ? 4 : 1}"/>`).join("")}<circle r="6" fill="${r}" stroke="${T}" stroke-width="2"/><path d="M-${t - 3} -6 A${t - 2} ${t - 2} 0 0 1 0 -${t - 2}" fill="none" stroke="#667269" stroke-width="2"/></g>`;
  const n = (o, t, a, i) => `<g><rect x="${o}" y="${t}" width="${a}" height="${i}" rx="7" fill="${equip ? "#b7d49e" : "#dca56c"}" stroke="${T}" stroke-width="2.5"/><path d="M${o + 3} ${t + 12}h${a - 6}M${o + a - 10} ${t + 13}v${i - 17}" stroke="#8a7753" stroke-width="2"/><rect x="${o + 8}" y="${t + 19}" width="${a - 23}" height="9" rx="2" fill="#fff3d0"/><path d="M${o + 15} ${t}v-5h${a - 30}v5" fill="none" stroke="${T}" stroke-width="3"/><path d="M${o + 7} ${t + i - 8}h${a - 14}" stroke="#efdbac" stroke-width="3"/>${equip >= 2 ? `<path d="M${o + 5} ${t + i + 3}l6 4-6 4 6 4" fill="none" stroke="#7b8b71" stroke-width="2"/>` : ""}</g>`;
  let c = "";
  if (car) {
    // 轿车、SUV 与跑车用独立车身比例，保持驾驶舱、司机和车顶货箱同一视角。
    const body = sportsCar
      ? `<path d="M57 164Q65 145 102 139L138 118Q168 105 216 113L258 128Q287 134 302 151L307 167Q305 176 287 176H74Q58 174 57 164Z" fill="${r}"/><path d="M142 126Q169 111 211 119L246 132L257 146H119Z" fill="#d7e6d1" stroke="#a9c0b4"/><path d="M117 151h166" stroke="#a9c0b4" stroke-width="2"/>`
      : suv
        ? `<path d="M61 176L67 148Q69 137 87 133L111 104Q123 93 151 91H225Q244 93 257 109L280 135Q297 140 302 155L303 169Q301 176 286 176H75Z" fill="${r}"/><path d="M120 108Q126 99 151 98H218Q234 100 246 113L261 136H106Z" fill="#d7e6d1" stroke="#a9c0b4"/><path d="M106 150h174" stroke="#a9c0b4" stroke-width="2"/>`
        : `<path d="M66 176Q60 150 82 140L126 112Q156 96 204 98L254 104Q288 110 298 140L303 160Q306 176 286 176H74Z" fill="${r}"/><path d="M130 122Q158 104 200 106L246 110L254 140H118Z" fill="#d7e6d1" stroke="#a9c0b4"/><path d="M118 150h160" stroke="#a9c0b4" stroke-width="2"/>`;
    c = d(100, 31) + d(282, 31);
    c += `<g stroke="${T}" stroke-width="2.5" stroke-linejoin="round">${body}<circle cx="188" cy="126" r="12" fill="#edc79e" stroke="${T}" stroke-width="2"/><path d="M174 123q3-15 16-15t15 15" fill="${r}" stroke="${T}" stroke-width="2"/><rect x="83" y="151" width="26" height="9" rx="4" fill="#ffe5a0" stroke="none"/><circle cx="284" cy="154" r="6" fill="#ffe5a0" stroke="none"/><rect x="111" y="172" width="45" height="5" rx="2" fill="#dce4d1" stroke="none"/><rect x="220" y="172" width="45" height="5" rx="2" fill="#dce4d1" stroke="none"/></g>${n(sportsCar ? 178 : 195, sportsCar ? 70 : suv ? 56 : 62, sportsCar ? 65 : 58, sportsCar ? 38 : 42)}`;
  } else if (level) {
    c = d(88, level === 1 ? 22 : f ? 30 : e ? 26 : 31) + d(274, level === 1 ? 22 : f ? 30 : e ? 26 : 31);
    if (level === 1) {
      // 滑板车：低踏板 + 小轮 + 立杆
      c += `<g fill="none" stroke-linejoin="round"><path d="M118 176h96l44-80" stroke="${T}" stroke-width="6"/><path d="M118 176h96" stroke="${r}" stroke-width="3"/><path d="M262 176l-44-80" stroke="${T}" stroke-width="5"/><path d="M218 96l-12-8h-14" stroke="${T}" stroke-width="5"/><circle cx="218" cy="96" r="9" fill="${r}" stroke="${T}" stroke-width="2.5"/></g>`;
    } else if (e) {
      c += `<g stroke="${T}" stroke-width="2.5" stroke-linejoin="round"><path d="M58 151Q86 125 115 150M247 149Q276 130 301 160" fill="${r}"/><path d="M112 143Q140 113 185 128L216 155 244 155 232 113 247 104 267 160Q234 185 123 169Z" fill="${r}"/><path d="M127 148Q159 135 189 144L204 161H132Z" fill="#b7c8ae" stroke="none"/><rect x="119" y="113" width="82" height="12" rx="6" fill="#35493f"/><path d="M249 162L237 113 244 94 262 94" fill="none" stroke-width="6"/><rect x="244" y="105" width="16" height="12" rx="4" fill="#ffe5a0"/><path d="M249 92v-17l10-4" fill="none" stroke-width="2"/><ellipse cx="262" cy="70" rx="9" ry="5" fill="#b8ccbc"/><rect x="110" y="145" width="8" height="11" rx="2" fill="#bf5f44"/>${f ? `<path d="M139 157h43l-3 15h-34Z" fill="#65786e"/><path d="M144 160h31m-28 5h25" stroke="#a8b6a4" stroke-width="2"/><path d="M171 176h63l10-7" fill="none" stroke="#72877a" stroke-width="8"/>${l >= 2 ? '<path d="M238 109L235 80Q245 73 253 84L260 108Z" fill="#d7e6d1" fill-opacity=".75"/>' : ""}` : '<rect x="142" y="145" width="29" height="19" rx="4" fill="#536e58"/><path d="M157 148l-6 7h8l-5 7" fill="none" stroke="#e7d08d" stroke-width="2"/>'}${l >= 4 ? '<path d="M128 132h53M215 161h19" stroke="#e7d39e" stroke-width="3"/>' : ""}</g>`;
    } else {
      c += `<g fill="none" stroke-linejoin="round"><path d="M88 176L136 116 184 176H88L127 129H242L184 176" stroke="${T}" stroke-width="8"/><path d="M88 176L136 116 184 176H88M127 129H242L184 176" stroke="${r}" stroke-width="4"/><path d="M274 176L238 111 245 94H261M137 121L133 106" stroke="${T}" stroke-width="5"/><path d="M122 105h33" stroke="${T}" stroke-width="9" stroke-linecap="round"/><ellipse cx="140" cy="176" rx="43" ry="12" stroke="#809081" stroke-width="2"/><circle cx="183" cy="176" r="11" stroke="#647667" stroke-width="3"/><path d="M183 176l13 10h13" stroke="${T}" stroke-width="3"/>${l >= 2 ? '<path d="M58 159Q85 127 114 154M250 149Q276 130 298 161" stroke="#829889" stroke-width="4"/>' : ""}${l >= 3 ? '<path d="M245 101Q206 81 178 115" stroke="#606c5c" stroke-width="1.5"/><circle cx="88" cy="176" r="12" stroke="#8c9c8c" stroke-width="2"/>' : ""}</g>`;
    }
    c += `<path d="M55 119h67m-56 0-5 20m52-20 5 18" fill="none" stroke="${T}" stroke-width="3"/>${n(53, level >= 13 ? 67 : 76, level >= 13 ? 65 : 54, level >= 13 ? 49 : 40)}`;
    if (level >= 13) {
      c += n(25, 111, 37, 40);
    }
  }
  const riderGroup = `<g stroke="${T}" stroke-linecap="round" stroke-linejoin="round"><path d="M172 117L155 148 ${level ? "191 171" : "147 195"}M193 119L211 149 ${level ? "224 170" : "216 196"}" fill="none" stroke-width="15"/><path d="M${level ? "183 174h20" : "139 199h22"}M${level ? "218 174h20" : "211 200h21"}" stroke="#34443b" stroke-width="10"/><path d="M164 73Q178 64 198 75L210 120Q183 128 156 118Z" fill="#e6b653" stroke-width="2.5"/><path d="M181 75l-2 45M161 105l43 2" fill="none" stroke="#fff0b4" stroke-width="3"/><path d="M163 81L145 105l-13 10M198 83l23 23 23-4" fill="none" stroke="#e6b653" stroke-width="12"/><path d="M238 102h10M128 115h8" stroke="#edc39b" stroke-width="7"/><path d="M176 62v10h15v-12" fill="#e9bf94" stroke-width="2"/><path d="M164 39Q165 20 187 25Q208 30 201 52L195 65Q173 72 167 52Z" fill="#edc79e" stroke-width="2"/><path d="M162 40Q159 14 184 15Q207 16 208 40Z" fill="${r}" stroke-width="2.5"/><path d="M169 22l-2 11m15-13v12m14-8 2 9" stroke="#dce8ce" stroke-width="2"/><path d="M160 41h53" stroke-width="4"/><path d="M169 45l5 16h17" fill="none" stroke-width="2"/><circle cx="193" cy="46" r="1.5" fill="${T}" stroke="none"/><path d="M196 56l-6 1" stroke-width="1.5"/><rect x="187" y="85" width="12" height="9" rx="2" fill="#fff3cc" stroke="none"/><path d="M162 115h40" stroke="#bd9144" stroke-width="2"/></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 230" role="img" aria-label="骑手与${b}"><ellipse cx="180" cy="211" rx="141" ry="10" fill="#bcccad" opacity=".65"/>${c}${car ? "" : riderGroup}${level ? "" : n(116, 78, 40, 53)}${level >= 5 && !car ? `<path d="M201 29l7 12-6 12h-17V40Z" fill="#b8d5c4" opacity=".65" stroke="${T}" stroke-width="1.5"/>` : ""}<g transform="translate(280 23)"><rect width="53" height="25" rx="12" fill="#fff8e4" stroke="#b7c5a6"/><text x="26.5" y="17" text-anchor="middle" font-family="system-ui" font-size="12" font-weight="700" fill="${T}">LV.${String(level + 1).padStart(2, "0")}</text></g></svg>`;
}
// 存档读取容错：JSON 损坏/浏览器禁存都不应让整局游戏白屏（云存档"连接失败"的常见根因之一）。
let savedGame = {};
try {
  const parsed = JSON.parse(localStorage.getItem("delivery-save") || "{}");
  if (parsed && typeof parsed === "object") {
    savedGame = parsed;
  }
} catch (err) {
  savedGame = {};
}
let money = savedGame.money ?? 0;
let level = savedGame.level ?? 0;
let equipmentLevel = savedGame.equip ?? 0;
let done = savedGame.done ?? 0;
let autoDispatch = false;
let streak = Math.max(0, Math.round(savedGame.streak ?? 0));
// M27：新手引导阶段（0=未接单 1=已接单 2=已送达 3=已完成），只在前 3 单里各提示一次。
let onboardStage = Math.max(0, Math.min(3, Number(savedGame.onboardStage) || 0));
let activeOrders = [];
let availableOrders = [];
let orderSeq = 0;
let isTraveling = false;
let route = [];
let riderPos = {
  x: 120,
  y: 90
};
let draggingItem = null;
let previewOrder = null;
let riderHeading = 0;
// M29：精力养成（锻炼）——上限 +10/级（最多 6 级），消耗 −5%/级（最多 5 级）。
const STAMINA_MAX_LV = 6;
const STAMINA_EFF_LV = 5;
const STAMINA_MAX_STEP = 10;
const STAMINA_EFF_STEP = 0.05;
const STAMINA_MAX_COSTS = [60, 120, 200, 300, 420, 560];
const STAMINA_EFF_COSTS = [40, 90, 150, 230, 320];
let staminaMaxLv = Math.max(0, Math.min(STAMINA_MAX_LV, Math.round(Number(savedGame.staminaMaxLv) || 0)));
let staminaEffLv = Math.max(0, Math.min(STAMINA_EFF_LV, Math.round(Number(savedGame.staminaEffLv) || 0)));
function staminaMax() {
  return 100 + staminaMaxLv * STAMINA_MAX_STEP;
}
function staminaCostMult() {
  return Math.max(0.5, 1 - staminaEffLv * STAMINA_EFF_STEP);
}
let stamina = Math.max(0, Math.min(staminaMax(), savedGame.stamina ?? 100));
// M37：体力（驾驶消耗，可喝饮料/小憩恢复）与精力（每日资源，只由睡眠恢复）分开。
// 精力不是「睡满」——睡 4/6/8 小时分别恢复 40/65/90，上限 100。
const VITALITY_MAX = 100;
const VITALITY_LOW_THRESHOLD = 30;
const SLEEP_OPTIONS = [
  { hours: 4, gain: 40, label: "小睡 4 小时" },
  { hours: 6, gain: 65, label: "正常睡 6 小时" },
  { hours: 8, gain: 90, label: "睡足 8 小时" }
];
let vitality = Math.max(0, Math.min(VITALITY_MAX, Math.round(Number(savedGame.vitality ?? 100))));
// 体力消耗整体下调 38%——原参数下长单几乎必定耗尽体力，玩家体感"跑两单就要歇"。
const STAMINA_DRAIN_MULT = 0.45;
// M35：按"天"结算的当日统计（睡觉/跨天清零）
let todayDone = Math.max(0, Math.round(Number(savedGame.todayDone) || 0));
let todayEarned = Math.max(0, Math.round(Number(savedGame.todayEarned) || 0));
let todayGameDay = Math.max(1, Math.round(Number(savedGame.todayGameDay) || 1));
let todayOnTime = Math.max(0, Math.round(Number(savedGame.todayOnTime) || 0));
let todayClean = Math.max(0, Math.round(Number(savedGame.todayClean) || 0));
let todayVitalitySpent = Math.max(0, Math.round(Number(savedGame.todayVitalitySpent) || 0));
function syncGameDayRollover() {
  const day = gameClock().day;
  if (day !== todayGameDay) {
    todayGameDay = day;
    todayDone = 0;
    todayEarned = 0;
    todayOnTime = 0;
    todayClean = 0;
    todayVitalitySpent = 0;
  }
}
let resting = stamina <= 0;
// ── M2 体力经济（A4/A8）──
// 原实现：恢复 0.08/s 恒大于任何等级的移动消耗（含步行），体力只有刷加速才会归零，
// 系统名存实亡。现在：恢复降到 0.05/s 且移动中完全不恢复；耗尽进入休息态，
// 以 0.6/s 快恢复到 20 点自动续行（消除原来干等 62.5 秒回 5 点的垃圾等待）。
const STAMINA_REGEN_PER_SEC = 0.05;
const REST_REGEN_PER_SEC = 0.6;
const REST_RESUME_STAMINA = 20;
// A3：游戏时钟。deadline 不再挂 Date.now() 墙体时钟（原实现关标签页时间照流，
// 回来必"超时"），gameSec 只在 rAF 推进的帧里累加，后台停摆。
let gameSec = Number(savedGame.gameSec) || 0;
let lastStretchDay = savedGame.stretchDay ?? "";
// A8：原"▶广告"按钮直接白送 stamina=100（没有任何广告 SDK）。改为便利店小憩：
// ¥8 → +40 体力，无冷却，成为真实的小额经济权衡。
// M35/M37：精力是每日资源（只由睡眠恢复）；精力低会提升事故概率。
const ENERGY_DRINK_SECONDS = 3;
const ENERGY_DRINK_GAIN = 40; // 能量饮料恢复的是「体力」（驾驶续航），不是精力
const ENERGY_LOW_THRESHOLD = VITALITY_LOW_THRESHOLD;
const ENERGY_LOW_EVENT_MULT = 1.6; // 低精力时路上事件间隔缩短到 1/1.6
function energyLow() {
  return vitality < VITALITY_LOW_THRESHOLD;
}
// B10：原实现每帧 document.querySelectorAll(".stamina-meter") + 两次子查询。
// 现在引用缓存 + 状态键脏检查，文本/进度条只在显示值变化时写入。
let lastStaminaKey = "";
function renderStamina() {
  document.body.classList.toggle("stamina-exhausted", resting);
  const cap = staminaMax();
  const key = `${Math.floor(stamina)}|${cap}|${resting ? 1 : 0}|${isTraveling ? 1 : 0}|${stamina >= cap ? 1 : 0}|${driveMode}|${vitality}`;
  if (key === lastStaminaKey) {
    return;
  }
  lastStaminaKey = key;
  const parked = (DRIVE_MODES[driveMode] || DRIVE_MODES.normal).speed === 0;
  const lowWarn = energyLow() ? " · ⚠ 精力低，易出事故" : "";
  const b = resting
    ? `体力不足 · 原地打盹恢复至${REST_RESUME_STAMINA}点后继续`
    : parked && isTraveling
      ? `体力 ${Math.floor(stamina)} / ${cap} · 已停车恢复中 · 时限仍在走${lowWarn}`
      : `体力 ${Math.floor(stamina)} / ${cap} · ${stamina >= cap ? "体力已满" : isTraveling ? "行进中不恢复" : "自动恢复中"}${lowWarn}`;
  for (const m of els.staminaMeters) {
    m.el.classList.toggle("low", stamina < 20);
    if (m.progress.max !== cap) {
      m.progress.max = cap;
    }
    m.span.textContent = b;
    m.progress.value = stamina;
  }
  // 精力 chip（每日资源，睡眠决定恢复量）
  const vChip = document.querySelector("#vitality-chip");
  if (vChip) {
    vChip.textContent = `⚡ 精力 ${vitality}/${VITALITY_MAX}`;
    vChip.classList.toggle("low", energyLow());
  }
}
// 具名车辆表（替代原 [name, speedFactor, packW, packH, boxes, price] 下标数组 +
// SPEEDS_KMH / STAMINA_PER_KM 两个平行魔法数组；speedFactor 原版未被任何逻辑读取，已删）。
// M2 节奏与成长曲线（A5）：步行提速 5→7 km/h 把早期单程从 20-35 分钟压到 12-15 分钟；
// 全队列价格改为 ~1.31-1.34 均匀指数（原 Lv1 ¥60→48、Lv6 ¥650→580、末段 28000→26500，
// 前期 3-4 单即可换车）；精力消耗按"满体力 ≈ 2-3 单"重新校准（30→20 /km 起）。
const VEHICLES = [{ name: "步行", kmh: 7, boxW: 240, boxH: 145, boxes: 1, price: 0, staminaPerKm: 20 }, { name: "滑板车", kmh: 9, boxW: 244, boxH: 146, boxes: 1, price: 18, staminaPerKm: 18.5 }, { name: "入门自行车", kmh: 11, boxW: 250, boxH: 148, boxes: 1, price: 48, staminaPerKm: 16 }, { name: "城市自行车", kmh: 12.5, boxW: 258, boxH: 150, boxes: 1, price: 80, staminaPerKm: 15 }, { name: "轻量自行车", kmh: 14, boxW: 266, boxH: 152, boxes: 1, price: 120, staminaPerKm: 14 }, { name: "变速自行车", kmh: 15.5, boxW: 274, boxH: 154, boxes: 1, price: 170, staminaPerKm: 13 }, { name: "折叠自行车", kmh: 17, boxW: 282, boxH: 156, boxes: 1, price: 230, staminaPerKm: 12 }, { name: "公路自行车", kmh: 18.5, boxW: 290, boxH: 158, boxes: 1, price: 300, staminaPerKm: 11.2 }, { name: "专业自行车", kmh: 20, boxW: 298, boxH: 160, boxes: 1, price: 380, staminaPerKm: 10.5 }, { name: "入门电动车", kmh: 22, boxW: 306, boxH: 163, boxes: 1, price: 520, staminaPerKm: 9.8 }, { name: "城市电动车", kmh: 23.5, boxW: 313, boxH: 166, boxes: 1, price: 700, staminaPerKm: 9.2 }, { name: "长续航电动车", kmh: 25, boxW: 320, boxH: 169, boxes: 1, price: 900, staminaPerKm: 8.7 }, { name: "舒适电动车", kmh: 26.5, boxW: 327, boxH: 172, boxes: 1, price: 1150, staminaPerKm: 8.2 }, { name: "高配电动车", kmh: 28, boxW: 220, boxH: 175, boxes: 2, price: 1450, staminaPerKm: 7.8 }, { name: "旗舰电动车", kmh: 29.5, boxW: 230, boxH: 178, boxes: 2, price: 1800, staminaPerKm: 7.4 }, { name: "专业配送电动车", kmh: 31, boxW: 240, boxH: 181, boxes: 2, price: 2200, staminaPerKm: 7 }, { name: "长续航旗舰", kmh: 32.5, boxW: 250, boxH: 184, boxes: 2, price: 2650, staminaPerKm: 6.7 }, { name: "外卖专用电动车", kmh: 34, boxW: 260, boxH: 187, boxes: 2, price: 3100, staminaPerKm: 6.4 }, { name: "顶配电竞外卖车", kmh: 35.5, boxW: 270, boxH: 190, boxes: 2, price: 3600, staminaPerKm: 6.1 }, { name: "入门摩托车", kmh: 37, boxW: 280, boxH: 193, boxes: 2, price: 4200, staminaPerKm: 5.8 }, { name: "城市摩托车", kmh: 38.5, boxW: 290, boxH: 196, boxes: 2, price: 4900, staminaPerKm: 5.5 }, { name: "轻型巡航摩托", kmh: 40, boxW: 300, boxH: 199, boxes: 2, price: 5700, staminaPerKm: 5.2 }, { name: "长途摩托车", kmh: 41.5, boxW: 310, boxH: 202, boxes: 2, price: 6600, staminaPerKm: 4.9 }, { name: "高配巡航摩托", kmh: 43, boxW: 320, boxH: 205, boxes: 2, price: 7600, staminaPerKm: 4.6 }, { name: "旗舰摩托车", kmh: 44.5, boxW: 330, boxH: 208, boxes: 2, price: 8800, staminaPerKm: 4.3 }, { name: "专业配送摩托", kmh: 46, boxW: 340, boxH: 211, boxes: 2, price: 10200, staminaPerKm: 4 }, { name: "城市巡航摩托", kmh: 47.5, boxW: 350, boxH: 214, boxes: 2, price: 11800, staminaPerKm: 3.8 }, { name: "重型巡航摩托", kmh: 49, boxW: 360, boxH: 217, boxes: 2, price: 13600, staminaPerKm: 3.6 }, { name: "旗舰配送摩托", kmh: 50, boxW: 370, boxH: 220, boxes: 2, price: 15600, staminaPerKm: 3.4 }, { name: "紧凑小轿车", kmh: 54, boxW: 340, boxH: 198, boxes: 2, price: 20000, staminaPerKm: 3.2 }, { name: "家用小轿车", kmh: 57, boxW: 350, boxH: 200, boxes: 2, price: 25000, staminaPerKm: 3 }, { name: "豪华轿车", kmh: 60, boxW: 360, boxH: 202, boxes: 2, price: 31000, staminaPerKm: 2.85 }, { name: "行政轿车", kmh: 63, boxW: 370, boxH: 204, boxes: 2, price: 38000, staminaPerKm: 2.7 }, { name: "紧凑SUV", kmh: 66, boxW: 260, boxH: 206, boxes: 3, price: 46000, staminaPerKm: 2.55 }, { name: "城市SUV", kmh: 69, boxW: 270, boxH: 208, boxes: 3, price: 56000, staminaPerKm: 2.4 }, { name: "全尺寸SUV", kmh: 72, boxW: 280, boxH: 210, boxes: 3, price: 68000, staminaPerKm: 2.25 }, { name: "豪华SUV", kmh: 75, boxW: 290, boxH: 212, boxes: 3, price: 82000, staminaPerKm: 2.1 }, { name: "性能跑车", kmh: 80, boxW: 360, boxH: 200, boxes: 2, price: 100000, staminaPerKm: 2.05 }, { name: "超级跑车", kmh: 85, boxW: 370, boxH: 202, boxes: 2, price: 125000, staminaPerKm: 1.95 }, { name: "赛道跑车", kmh: 90, boxW: 380, boxH: 204, boxes: 2, price: 155000, staminaPerKm: 1.85 }, { name: "终极超跑", kmh: 96, boxW: 390, boxH: 206, boxes: 2, price: 195000, staminaPerKm: 1.75 }];
if (!savedGame.saveVersion) {
  // 旧存档等级映射；原实现对未知等级直接清零（静默回档惩罚），改为保留原值再钳制。
  level = [0, 1, 6, 12][level] ?? level;
}
// M17：按旧档"车辆名"映射到新表位置——v7 扩展了 14 级，保证旧档仍对应原来那辆车
const LEGACY_VEHICLE_NAMES_20 = ["步行", "入门自行车", "城市自行车", "轻量自行车", "变速自行车", "专业自行车", "入门电动车", "城市电动车", "长续航电动车", "舒适电动车", "高配电动车", "旗舰电动车", "专业配送电动车", "入门摩托车", "城市摩托车", "轻型巡航摩托", "长途摩托车", "高配巡航摩托", "旗舰摩托车", "专业配送摩托"];
const LEGACY_VEHICLE_NAMES_27 = ["步行", "滑板车", "入门自行车", "城市自行车", "轻量自行车", "变速自行车", "专业自行车", "入门电动车", "城市电动车", "长续航电动车", "舒适电动车", "高配电动车", "旗舰电动车", "专业配送电动车", "入门摩托车", "城市摩托车", "轻型巡航摩托", "长途摩托车", "高配巡航摩托", "旗舰摩托车", "专业配送摩托", "家用小轿车", "豪华轿车", "城市SUV", "全尺寸SUV", "性能跑车", "超级跑车"];
const legacyNames = (savedGame.saveVersion ?? 0) < 6 ? LEGACY_VEHICLE_NAMES_20 : savedGame.saveVersion === 6 ? LEGACY_VEHICLE_NAMES_27 : null;
if (legacyNames) {
  const oldName = legacyNames[level];
  const idx = VEHICLES.findIndex(v => v.name === oldName);
  if (idx >= 0) {
    level = idx;
  }
}
level = Math.max(0, Math.min(VEHICLES.length - 1, level));
// M35：取消"每日首次进入白送精力"（A8 开工拉伸）——精力只通过睡觉/能量饮料/停车小憩恢复。
{
  const todayText = new Date().toDateString();
  if (lastStretchDay !== todayText) {
    lastStretchDay = todayText;
  }
}
autoDispatch = !!savedGame.autoDispatch;
// M32：餐品扩到 8 种（新增炸鸡桶/甜品盒/花束），图鉴与"菜单全收集"自动跟随 FOODS.length。
const SHOPS = ["巷口饭堂", "小林寿司", "暖暖咖啡", "意面研究所", "一颗披萨", "香酥炸鸡", "甜度研究所", "花间集"];
const DESTINATIONS = ["青禾公寓", "湖畔小区", "创意园", "梧桐里"];
const FOOD_LABELS = ["便当", "寿司", "咖啡", "汤面", "披萨", "炸鸡", "甜品", "花束"];
// 具名餐品表：货值/安全倾角并入本表，删除 createOrder 里重复声明的两遍魔法数组。
const FOODS = [{ name: "招牌便当", w: 108, h: 67.5, color: "#dfa36c", value: 32, tolerance: 25 }, { name: "寿司拼盘", w: 142.5, h: 54, color: "#8cb79b", value: 48, tolerance: 360 }, { name: "双杯咖啡", w: 67.5, h: 96, color: "#d0a981", value: 26, tolerance: 15 }, { name: "热汤面", w: 90, h: 90, color: "#edb74d", value: 35, tolerance: 10 }, { name: "家庭披萨", w: 150, h: 97.5, color: "#d98c68", value: 68, tolerance: 45 }, { name: "炸鸡桶", w: 115, h: 115, color: "#c9854f", value: 58, tolerance: 35 }, { name: "甜品盒", w: 96, h: 78, color: "#d9a7bd", value: 40, tolerance: 60 }, { name: "鲜花花束", w: 72, h: 120, color: "#c06c86", value: 55, tolerance: 20 }];
// 装备表（原 ¥45/¥90 在 L691/L733 双处硬编码，收敛于此）。
// M2：内胆 ¥45→40；减震 ¥90→120 且语义升级（A7：不再是"免疫器"，是高速下的减速保险）。
const EQUIPMENT = [{ id: "thermal", name: "保温内胆", desc: "配送费 +20%", price: 40 }, { id: "suspension", name: "减震支架", desc: "稳定性 +15 · 颠簸冲量 −45%", price: 120 }];
document.querySelector("#app").innerHTML = '<header><div class="stats"><div><small>配送收入</small><br><strong id="money"></strong></div><div><small>已完成</small><br><strong id="done"></strong></div><span class="pill">● 营业中</span></div></header><main><section><div class="panel"><div class="bar"><h2>街区实况 <small> / 青禾街区</small></h2><span id="status" class="tag">等待接单</span></div><div class="map"><canvas id="map"></canvas></div></div><div class="panel packing"><div class="bar"><h2>我的配送箱 <small id="capacity"></small></h2><span class="tag" id="count"></span></div><canvas id="pack"></canvas><div class="foot"><span id="packing-hint">点「接单大厅」接单，取餐、装箱、送达全自动</span><button id="continue-orders">接单大厅</button><button id="open-growth">升级装备</button><button id="indemnity">🧾 免责卡</button></div></div></section><aside><div class="panel rider-panel"><div class="bar"><h2>我的骑手</h2><span class="tag">骑手档案</span></div><div id="rider-art"></div><div id="rider-progress"></div></div><div class="panel"><div class="bar"><h2>接单大厅</h2><label><input id="auto" type="checkbox"> 自动派单</label></div><div id="orders"></div></div><div class="panel" style="margin-top:20px"><div class="bar"><h2>骑手成长</h2><span class="tag">运力升级</span></div><div class="upgrade"><div id="vehicle"></div><p class="muted">更快的速度，更大的配送空间。</p><button id="up"></button><button id="equipment"></button></div></div><p class="muted" style="padding:0 10px;line-height:1.9">配送小贴士<br>先放大餐盒，再利用空隙装入饮品。<br>每份餐品都要完整放入箱内才能出发。</p></aside></main><div class="toast" id="toast"></div>';
const mainElement = document.querySelector("main");
const riderPanel = document.querySelector(".rider-panel");
const upgradePanel = document.querySelector(".upgrade").parentElement;
const mapPanel = document.querySelector("#map").closest(".panel");
const packingPanel = document.querySelector(".packing");
const ordersPanel = document.querySelector("#orders").parentElement;
// M9：装箱面板从弹窗升级为常驻（地图正下方、占满单屏剩余高度）；弹窗只剩接单大厅与成长之路
const DIALOG_VIEWS = [["orders", "接单大厅", ordersPanel]];
const growthZone = document.createElement("div");
growthZone.className = "growth-zone";
// M29：锻炼——花金币提升精力上限 / 降低精力消耗
const trainBlock = document.createElement("div");
trainBlock.className = "ld-train";
trainBlock.innerHTML = `<div class="ld-train-head">锻炼 · 体力养成</div>
  <button id="train-max" type="button"><span class="ld-train-label">体力上限</span><b class="ld-train-val"></b></button>
  <button id="train-eff" type="button"><span class="ld-train-label">体力消耗</span><b class="ld-train-val"></b></button>
  <small class="ld-train-note" id="train-note"></small>`;
growthZone.append(document.querySelector("#rider-progress"), trainBlock, document.querySelector("#up"), document.querySelector("#equipment"));
function renderTrainUI() {
  const maxBtn = trainBlock.querySelector("#train-max");
  const effBtn = trainBlock.querySelector("#train-eff");
  const note = trainBlock.querySelector("#train-note");
  const maxedCap = staminaMaxLv >= STAMINA_MAX_LV;
  const maxedEff = staminaEffLv >= STAMINA_EFF_LV;
  if (maxBtn) {
    const cost = maxedCap ? 0 : STAMINA_MAX_COSTS[staminaMaxLv];
    maxBtn.querySelector(".ld-train-val").textContent = maxedCap ? `Lv${staminaMaxLv}/${STAMINA_MAX_LV} · 已满` : `Lv${staminaMaxLv}/${STAMINA_MAX_LV} · 上限 ${staminaMax()} → ${staminaMax() + STAMINA_MAX_STEP} · ¥${cost}`;
    maxBtn.disabled = maxedCap || money < cost;
  }
  if (effBtn) {
    const cost = maxedEff ? 0 : STAMINA_EFF_COSTS[staminaEffLv];
    effBtn.querySelector(".ld-train-val").textContent = maxedEff ? `Lv${staminaEffLv}/${STAMINA_EFF_LV} · 已满` : `Lv${staminaEffLv}/${STAMINA_EFF_LV} · 消耗 ${Math.round((1 - staminaCostMult()) * 100)}% → ${Math.round((1 - staminaCostMult() + STAMINA_EFF_STEP) * 100)}% · ¥${cost}`;
    effBtn.disabled = maxedEff || money < cost;
  }
  if (note) {
    note.textContent = `体力上限 ${staminaMax()} · 单程消耗 ${Math.round(staminaCostMult() * 100)}%`;
  }
}
function trainStamina(kind) {
  if (kind === "max") {
    if (staminaMaxLv >= STAMINA_MAX_LV) return toast("体力上限已练满");
    const cost = STAMINA_MAX_COSTS[staminaMaxLv];
    if (money < cost) return toast(`金币不足 · 需要 ¥${cost}`);
    money -= cost;
    staminaMaxLv++;
    stamina = Math.min(staminaMax(), stamina + STAMINA_MAX_STEP);
    renderStamina();
    renderAll();
    toast(`锻炼完成 · 体力上限 ${staminaMax()}`);
  } else {
    if (staminaEffLv >= STAMINA_EFF_LV) return toast("体力消耗已练满");
    const cost = STAMINA_EFF_COSTS[staminaEffLv];
    if (money < cost) return toast(`金币不足 · 需要 ¥${cost}`);
    money -= cost;
    staminaEffLv++;
    renderStamina();
    renderAll();
    toast(`锻炼完成 · 体力消耗 ${Math.round(staminaCostMult() * 100)}%`);
  }
  if (typeof SFX !== "undefined") SFX.accept();
  flushSave();
}
// M10：骑手整块（立绘/载具/装备槽）+ 成长区都收进"升级装备"弹窗，主屏不再有骑手面板
const growthDialog = document.createElement("dialog");
growthDialog.id = "dialog-growth";
growthDialog.setAttribute("aria-label", "骑手与装备");
growthDialog.innerHTML = '<div class="dialog-head"><h2>骑手与装备</h2><button aria-label="关闭骑手与装备" data-close>✕</button></div>';
growthDialog.append(riderPanel, growthZone);
document.body.append(growthDialog);
growthDialog.querySelector("[data-close]").onclick = () => closeDialog(growthDialog);
// M29：锻炼按钮（函数在下方定义，事件触发时已就绪）
trainBlock.querySelector("#train-max").onclick = () => trainStamina("max");
trainBlock.querySelector("#train-eff").onclick = () => trainStamina("eff");
growthDialog.onclick = e => {
  if (e.target === growthDialog) {
    closeDialog(growthDialog);
  }
};
growthDialog.addEventListener("cancel", e => {
  e.preventDefault();
  closeDialog(growthDialog);
});
document.querySelector("#open-growth").onclick = () => openDialog("growth");
upgradePanel.hidden = true;
// M9：主屏 = 地图 + 常驻装箱面板 + 背包（骑手立绘）；隐藏 vault 只留升级冗余面板与小贴士
const vault = document.createElement("div");
vault.id = "ui-vault";
vault.hidden = true;
const tipsEl = mainElement.querySelector("aside p.muted");
vault.append(upgradePanel, tipsEl);
mainElement.replaceChildren(mapPanel, packingPanel, vault);

// ── M26：音效与触感（WebAudio 合成，无外部音频文件，单条远低于 150KB 上限）──
// 首次用户手势后才创建 AudioContext（浏览器自动播放策略）；失败静默降级。
let sfxOn = savedGame.sfxOn !== false;
let audioCtx = null;
function ensureAudio() {
  if (!sfxOn) return null;
  if (!audioCtx) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    } catch (err) {
      audioCtx = null;
      return null;
    }
  }
  // iOS/微信 WebView：创建后可能处于 suspended，必须在用户手势里 resume。
  try {
    if (audioCtx.state === "suspended") void audioCtx.resume();
  } catch (err) {}
  return audioCtx;
}
let userActivated = false;
function haptic(ms) {
  if (!sfxOn) return;
  // Chrome 在用户手势前会拒绝 vibrate 并在控制台报错：先要求至少一次手势解锁。
  try {
    if (userActivated && navigator.vibrate) navigator.vibrate(ms);
  } catch (err) {}
}
// 单个合成音：频率/时长/波形/音量，可选下滑音（to）。
function sfxTone({ f = 600, to = null, dur = 0.08, type = "sine", vol = 0.18, delay = 0 }) {
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    if (ctx.state === "suspended") void ctx.resume();
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f, t0);
    if (to != null) osc.frequency.exponentialRampToValueAtTime(Math.max(30, to), t0 + dur);
    // 峰值留 0.01 的余量，避免极小音量下听不见。
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.02, vol), t0 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  } catch (err) {}
}
// 低频闷响：颠簸用（噪声感靠短促低方波 + 快速下滑）
function sfxThud() {
  sfxTone({ f: 120, to: 55, dur: 0.16, type: "triangle", vol: 0.32 });
  sfxTone({ f: 70, to: 40, dur: 0.2, type: "sine", vol: 0.26, delay: 0.01 });
}
const SFX = {
  pack: () => { sfxTone({ f: 900, to: 620, dur: 0.055, type: "square", vol: 0.16 }); haptic(8); },
  coin: () => {
    sfxTone({ f: 660, dur: 0.07, type: "sine", vol: 0.24 });
    sfxTone({ f: 990, dur: 0.11, type: "sine", vol: 0.2, delay: 0.07 });
    haptic(12);
  },
  bump: () => { sfxThud(); haptic(18); },
  urgent: () => {
    sfxTone({ f: 880, dur: 0.09, type: "square", vol: 0.18 });
    sfxTone({ f: 880, dur: 0.09, type: "square", vol: 0.18, delay: 0.13 });
    haptic([10, 40, 14]);
  },
  accept: () => { sfxTone({ f: 520, to: 700, dur: 0.08, type: "triangle", vol: 0.18 }); haptic(10); }
};
// ── M32：背景音乐（WebAudio 合成五声音阶循环，无外部音频文件，音量很低不抢音效）──
const BGM_NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66];
let bgmOn = savedGame.bgmOn !== false;
let bgmTimer = null;
let bgmStep = 0;
let bgmWanted = false;
function bgmTick() {
  if (!bgmWanted || !sfxOn || !bgmOn) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    if (ctx.state === "suspended") return; // 未解锁时静默等待，下一次 tick 再试
    const t0 = ctx.currentTime + 0.05;
    const f = BGM_NOTES[bgmStep % BGM_NOTES.length] / (bgmStep % 16 >= 8 ? 2 : 1);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(f, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.035, t0 + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.75);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.8);
    // 每 4 拍补一个低音根音，避免单旋律太空
    if (bgmStep % 4 === 0) {
      const bass = ctx.createOscillator();
      const bg = ctx.createGain();
      bass.type = "triangle";
      bass.frequency.setValueAtTime(130.81, t0);
      bg.gain.setValueAtTime(0.0001, t0);
      bg.gain.exponentialRampToValueAtTime(0.02, t0 + 0.15);
      bg.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.1);
      bass.connect(bg).connect(ctx.destination);
      bass.start(t0);
      bass.stop(t0 + 1.15);
    }
    bgmStep++;
  } catch (err) {}
}
function setBgm(on) {
  bgmWanted = !!on;
  if (bgmWanted) {
    if (!bgmTimer) bgmTimer = setInterval(bgmTick, 780);
    bgmTick();
  } else if (bgmTimer) {
    clearInterval(bgmTimer);
    bgmTimer = null;
  }
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  } else if (bgmWanted && sfxOn && !bgmTimer) {
    bgmTimer = setInterval(bgmTick, 780);
  }
});
// 首次任意点击/触摸解锁音频（自动播放策略）。pointerdown/keydown 覆盖桌面与多数移动端，
// touchstart 兜底老 WebView；两个都挂但只创建一次 context。
["pointerdown", "keydown", "touchstart"].forEach((ev) => {
  window.addEventListener(ev, () => {
    userActivated = true;
    const ctx = ensureAudio();
    if (ctx && ctx.state === "suspended") void ctx.resume();
    // M32：解锁后启动背景音乐（默认开启，独立开关控制）
    if (sfxOn && bgmOn) setBgm(true);
  }, { once: true, passive: true });
});
// M9：到店后装箱面板常驻可见，只需滚到它并高亮提醒
function focusPacking() {
  packingPanel.scrollIntoView({
    block: "nearest",
    behavior: reducedMotion.matches ? "auto" : "smooth"
  });
  packingPanel.classList.add("attention-flash");
  clearTimeout(focusPacking.timer);
  focusPacking.timer = setTimeout(() => packingPanel.classList.remove("attention-flash"), 1200);
}
// M10b：装箱面板改为自然高度（画布按自身比例），首屏剩余空间交给地图——
// 地图高度 = 单屏 − header − 地图面板固定件（标题栏/内边距）− 装箱面板自然高度 − 间距。
function syncPackPanelHeight() {
  packingPanel.style.height = "auto";
  const headerH = document.querySelector("header").getBoundingClientRect().height;
  const panelChrome = mapPanel.getBoundingClientRect().height - mapScroller.getBoundingClientRect().height;
  const packH = packingPanel.getBoundingClientRect().height;
  const ms = getComputedStyle(mainElement);
  const pad = (parseFloat(ms.paddingTop) || 0) + (parseFloat(ms.paddingBottom) || 0);
  const avail = window.innerHeight - headerH - pad - panelChrome - packH - 4;
  mapScroller.style.height = Math.max(170, Math.round(avail)) + "px";
}
// 装箱画布视口 = 箱体并集（箱顶−14 → 地面+10）；画布像素尺寸按视口等比设定，
// CSS 也用同一比例，因此画布与绘制内容都不再被拉伸/压缩。
function packViewInfo() {
  const boxes = packBoxes.length ? packBoxes : boxLayout();
  const viewY = Math.min(...boxes.map(b => b.y)) - 14;
  const viewW = packWidth();
  const viewH = PACK.floorY - viewY + 10;
  const k = Math.max(1.5, Math.min(3, 760 / viewW));
  return {
    viewY,
    viewW,
    viewH,
    k
  };
}
function layoutPackCanvas() {
  const v = packViewInfo();
  const w = Math.round(v.viewW * v.k);
  const h = Math.round(v.viewH * v.k);
  if (packCanvas.width !== w) {
    packCanvas.width = w;
  }
  if (packCanvas.height !== h) {
    packCanvas.height = h;
  }
  packCanvas.style.aspectRatio = `${v.viewW} / ${v.viewH}`;
}
// M8：资产上移到 header 左上角，金币 + 数字（#money 本体迁移，渲染逻辑不变）
const coinChip = document.createElement("div");
coinChip.className = "ld-coin-chip";
coinChip.innerHTML = '<span class="ld-coin-ic" aria-hidden="true">¥</span>';
coinChip.append(document.querySelector("#money"));
document.querySelector("header").prepend(coinChip);
// M18c：看广告收益不限次数（每次仍需完整看完广告），单次 +¥500
const AD_MONEY = 500, AD_SECONDS = 3;
// M14：服务器日期（Lamps 公共信息）用于平台侧日期对齐与免责卡每日限购边界。
let serverDateKey = "";
const todayKey = () => serverDateKey || new Date().toDateString();

// ── M21：骑手职级（实习骑手 → 外卖单王）+ 每日任务 ──
// 职级只看累计送达单数；每日任务按"服务器日期"翻篇，用日期做种子确定性抽 3 个，
// 目标值随职级抬升，避免高等级玩家一单一任务。
const RIDER_TITLES = [
  { need: 0, name: "实习骑手", short: "实习" },
  { need: 5, name: "新手骑手", short: "新手" },
  { need: 15, name: "熟练骑手", short: "熟练" },
  { need: 30, name: "金牌骑手", short: "金牌" },
  { need: 60, name: "王牌骑手", short: "王牌" },
  { need: 100, name: "城市单王", short: "单王" },
  { need: 200, name: "外卖单王", short: "卷王" }
];
function riderTitleIndex(n = done) {
  let idx = 0;
  for (let i = 0; i < RIDER_TITLES.length; i++) {
    if (n >= RIDER_TITLES[i].need) idx = i;
  }
  return idx;
}
const DAILY_POOL = [
  { id: "complete", label: "完成配送", unit: "单", base: 5, step: 2, reward: 60, rstep: 20 },
  { id: "ontime", label: "准时送达不超时", unit: "单", base: 4, step: 1, reward: 50, rstep: 15 },
  { id: "clean", label: "零破损送达", unit: "单", base: 3, step: 1, reward: 80, rstep: 20 },
  { id: "income", label: "今日净收入", unit: "¥", base: 120, step: 80, reward: 40, rstep: 15 },
  { id: "streak", label: "当日最高连击", unit: "连", base: 3, step: 1, reward: 60, rstep: 15 },
  { id: "sushi", label: "送达寿司订单", unit: "单", base: 3, step: 1, reward: 50, rstep: 15 }
];
function dailySeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function rollDailyTasks(day) {
  const t = riderTitleIndex();
  let h = dailySeed(day);
  const pool = DAILY_POOL.slice();
  // 确定性洗牌（同一个日期在所有设备上抽到同一组）
  for (let i = pool.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    const j = h % (i + 1);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 3).map((p) => ({
    id: p.id,
    label: p.label,
    unit: p.unit,
    target: p.base + p.step * t,
    reward: p.reward + p.rstep * t,
    prog: 0,
    claimed: false
  }));
}
function sanitizeDailyTasks(list) {
  if (!Array.isArray(list) || !list.length) return null;
  const out = [];
  for (const it of list) {
    const def = DAILY_POOL.find((p) => p.id === it.id);
    if (!def) return null;
    out.push({
      id: def.id,
      label: def.label,
      unit: def.unit,
      target: Math.max(1, Math.round(Number(it.target) || def.base)),
      reward: Math.max(1, Math.round(Number(it.reward) || def.reward)),
      prog: Math.max(0, Math.round(Number(it.prog) || 0)),
      claimed: !!it.claimed
    });
  }
  return out.length === 3 ? out : null;
}
// M22：声誉星级——最近 20 单的"准时且零破损"率映射 1–5 星，直接影响新订单配送费。
// 样本不足 5 单时按 3 星（不加不减），避免开局被随机结果惩罚。
let repRecent = Array.isArray(savedGame.repRecent) ? savedGame.repRecent.slice(-20).map((v) => (v ? 1 : 0)) : [];
function reputationStars() {
  if (repRecent.length < 5) return 3;
  const ratio = repRecent.reduce((s, v) => s + v, 0) / repRecent.length;
  return Math.max(1, Math.min(5, 1 + Math.round(ratio * 4)));
}
function reputationFeeMult() {
  return [0.92, 0.96, 1, 1.04, 1.08][reputationStars() - 1];
}
function reputationBonusPct() {
  return Math.round((reputationFeeMult() - 1) * 100);
}
function recordReputation(clean) {
  repRecent.push(clean ? 1 : 0);
  if (repRecent.length > 20) repRecent = repRecent.slice(-20);
}
// ── M23：成就 / 图鉴（低成本的长期目标）──
// foodsDelivered：每种餐品累计送达数（图鉴收集）；urgentDone/bundleDone：加急/拼单完成数。
let foodsDelivered = Array.from({ length: FOODS.length }, (_, i) => Math.max(0, Math.round(Number(savedGame.foodsDelivered?.[i]) || 0)));
let urgentDone = Math.max(0, Math.round(Number(savedGame.urgentDone) || 0));
let bundleDone = Math.max(0, Math.round(Number(savedGame.bundleDone) || 0));
let achClaimed = Array.isArray(savedGame.achClaimed) ? savedGame.achClaimed.map(String) : [];
const ACHIEVEMENTS = [
  { id: "first", name: "开张大吉", desc: "完成第 1 单配送", reward: 20, check: () => done >= 1 },
  { id: "d10", name: "跑腿熟练", desc: "累计送达 10 单", reward: 50, check: () => done >= 10 },
  { id: "d50", name: "街区名人", desc: "累计送达 50 单", reward: 150, check: () => done >= 50 },
  { id: "d200", name: "单王之路", desc: "累计送达 200 单", reward: 400, check: () => done >= 200 },
  { id: "menu", name: "菜单全收集", desc: `${FOODS.length} 种餐品各送达至少 1 单`, reward: 120, check: () => foodsDelivered.every(n => n >= 1) },
  { id: "sushi10", name: "寿司专送", desc: "寿司订单累计 10 单", reward: 60, check: () => (foodsDelivered[1] || 0) >= 10 },
  { id: "v10", name: "鸟枪换炮", desc: "载具升到 Lv10", reward: 80, check: () => level >= 9 },
  { id: "v41", name: "终极超跑", desc: "载具升到满级 Lv41", reward: 1000, check: () => level >= VEHICLES.length - 1 },
  { id: "rep5", name: "五星好评", desc: "声誉达到 5 星", reward: 150, check: () => reputationStars() >= 5 },
  { id: "urgent10", name: "分秒必争", desc: "完成 10 单加急配送", reward: 100, check: () => urgentDone >= 10 },
  { id: "bundle10", name: "一箭双雕", desc: "完成 10 组拼单", reward: 100, check: () => bundleDone >= 10 },
  { id: "equip2", name: "全副武装", desc: "购齐两件装备", reward: 80, check: () => equipmentLevel >= 2 }
];
function achievementUnlocked(a) {
  try {
    return !!a.check();
  } catch (err) {
    return false;
  }
}
function claimedAchievement(id) {
  return achClaimed.includes(id);
}
let dailyDay = typeof savedGame.dailyDay === "string" ? savedGame.dailyDay : "";
let dailyTasks = sanitizeDailyTasks(savedGame.dailyTasks) || [];
let dailyIncome = Math.max(0, Math.round(Number(savedGame.dailyIncome) || 0));
function ensureDailyTasks() {
  const day = todayKey();
  if (dailyDay !== day || !dailyTasks.length) {
    dailyDay = day;
    dailyTasks = rollDailyTasks(day);
    dailyIncome = 0;
  }
}
function dailyProgressValue(id) {
  const t = dailyTasks.find((x) => x.id === id);
  return t ? t.prog : 0;
}
function bumpDaily(id, amount = 1, absolute = false) {
  const t = dailyTasks.find((x) => x.id === id);
  if (!t || t.claimed) return;
  if (t.prog >= t.target && !absolute) return;
  t.prog = absolute ? Math.max(t.prog, Math.min(t.target, Math.round(amount))) : Math.min(t.target, t.prog + amount);
}
// 结算钩子：一单结算完成后更新当日任务进度（在 money/done/streak 落定之后调用）。
function recordDailyProgress(order, net) {
  ensureDailyTasks();
  dailyIncome += Math.max(0, Math.round(net || 0));
  bumpDaily("complete", 1);
  if ((order.lateMin || 0) === 0) bumpDaily("ontime", 1);
  if ((order.lateMin || 0) === 0 && (order.compensation || 0) === 0) bumpDaily("clean", 1);
  bumpDaily("income", dailyIncome, true);
  bumpDaily("streak", streak, true);
  if (order.k === 1) bumpDaily("sushi", 1);
  // M23：图鉴计数与加急/拼单完成数
  foodsDelivered[order.k] = (foodsDelivered[order.k] || 0) + 1;
  if (order.urgent) urgentDone++;
  if (order.bundleId != null) bundleDone++;
}
let adWatching = false;
const coinPlus = document.createElement("button");
coinPlus.id = "money-plus";
coinPlus.className = "ld-coin-plus";
coinPlus.textContent = "＋";
coinPlus.setAttribute("aria-label", "查看今日收益");
coinChip.append(coinPlus);
const adDialog = document.createElement("dialog");
adDialog.id = "dialog-ad";
adDialog.setAttribute("aria-label", "今日收益");
adDialog.innerHTML = `<div class="dialog-head"><h2>今日收益</h2><button aria-label="关闭今日收益" data-close>✕</button></div><div class="ld-ad-content"><p>看一段广告，领取 <b>+¥${AD_MONEY}</b> 收益。</p><small>不限次数 · 完整看完广告即到账</small><button id="ad-watch">▶ 看广告 · 领 ¥${AD_MONEY}</button><small class="ld-ad-note">收益直接计入左上角金币</small></div>`;
document.body.append(adDialog);
adDialog.querySelector("[data-close]").onclick = () => adDialog.close();
adDialog.onclick = e => {
  if (e.target === adDialog) {
    adDialog.close();
  }
};
adDialog.addEventListener("cancel", e => {
  e.preventDefault();
  adDialog.close();
});
const adWatchBtn = adDialog.querySelector("#ad-watch");
function refreshAdState() {
  adWatchBtn.disabled = adWatching;
  if (!adWatching) {
    adWatchBtn.textContent = `▶ 看广告 · 领 ¥${AD_MONEY}`;
  }
}
coinPlus.onclick = () => {
  refreshAdState();
  openDialog("ad");
};
function finishAdReward() {
  adWatching = false;
  money += AD_MONEY;
  renderAll();
  refreshAdState();
  toast(`广告收益 +¥${AD_MONEY}`);
}
adWatchBtn.onclick = async () => {
  refreshAdState();
  if (adWatching) {
    return;
  }
  adWatching = true;
  adWatchBtn.disabled = true;
  const G = window.LampsGame;
  const hosted = !!(G && typeof G.showRewardedVideo === "function" && window.parent !== window);
  if (!hosted) {
    // 本地预览：模拟 3 秒广告（无平台宿主时的降级）
    let left = AD_SECONDS;
    adWatchBtn.textContent = `广告播放中… ${left}`;
    const tick = setInterval(() => {
      left--;
      if (left > 0) {
        adWatchBtn.textContent = `广告播放中… ${left}`;
        return;
      }
      clearInterval(tick);
      finishAdReward();
    }, 1000);
    return;
  }
  // M14：真实激励视频——只有 ok === true 才发奖；2005 不重试
  adWatchBtn.textContent = "广告播放中…";
  try {
    const res = await G.showRewardedVideo({ source: "ad_income" });
    if (!res || !res.ok) {
      adWatching = false;
      toast((res && res.message) || "观看视频失败，请重试");
      refreshAdState();
      return;
    }
    finishAdReward();
  } catch (err) {
    adWatching = false;
    toast("观看视频失败，请重试");
    refreshAdState();
  }
};
refreshAdState();
document.querySelector("header .stats").innerHTML = '<span class="completed-label">送达 <b id="done">00</b></span>';
// M11：时间系统——header 常驻游戏时钟（第 N 天 HH:MM，与高峰期同一时间源）
const clockChip = document.createElement("div");
clockChip.id = "clock-chip";
clockChip.className = "ld-clock-chip";
clockChip.innerHTML = '<span class="ld-clock-day" id="clock-day">第1天</span><strong id="clock-time">06:00</strong>';
document.querySelector("header").append(clockChip);
// ── M13：排行榜（顶部入口 + 弹窗；Lamps 平台能力，本地环境优雅降级）──
// 榜单口径：累计收入（money 整数）。提交/查询必须使用同一个 gameRankType。
const RANK_TYPE = "money";
const lbButton = document.createElement("button");
lbButton.id = "leaderboard";
lbButton.className = "ld-lb-btn";
lbButton.textContent = "🏆 排行榜";
document.querySelector("header").insertBefore(lbButton, document.querySelector("header .stats"));
const leaderboardDialog = document.createElement("dialog");
leaderboardDialog.id = "dialog-leaderboard";
leaderboardDialog.setAttribute("aria-label", "排行榜");
leaderboardDialog.innerHTML = `<div class="dialog-head"><h2>排行榜 · 累计收入</h2><button aria-label="关闭排行榜" data-close>✕</button></div><div class="ld-lb-content"><div class="ld-lb-status" id="lb-status">加载中…</div><ol class="ld-lb-list" id="lb-list"></ol><div class="ld-lb-me" id="lb-me"></div><div class="ld-lb-actions"><button id="lb-refresh">刷新</button><button id="lb-submit">上报当前收入</button></div></div>`;
document.body.append(leaderboardDialog);
leaderboardDialog.querySelector("[data-close]").onclick = () => leaderboardDialog.close();
leaderboardDialog.onclick = e => {
  if (e.target === leaderboardDialog) {
    leaderboardDialog.close();
  }
};
leaderboardDialog.addEventListener("cancel", e => {
  e.preventDefault();
  leaderboardDialog.close();
});

// ── M21：职级/每日任务入口（顶栏）+ 弹窗 ──
const dailyButton = document.createElement("button");
dailyButton.id = "daily-tasks";
dailyButton.className = "ld-lb-btn ld-daily-btn";
dailyButton.textContent = "🎖 实习骑手";
document.querySelector("header").insertBefore(dailyButton, document.querySelector("header .stats"));
const dailyDialog = document.createElement("dialog");
dailyDialog.id = "dialog-daily";
dailyDialog.setAttribute("aria-label", "骑手职级与每日任务");
dailyDialog.innerHTML = `<div class="dialog-head"><h2>骑手档案 · 任务/成就</h2><button aria-label="关闭骑手档案" data-close>✕</button></div><div class="ld-daily-content"><div class="ld-daily-title" id="daily-title"></div><div class="ld-daily-ladder" id="daily-ladder"></div><div class="ld-daily-sub">今日任务 · 每日 0 点刷新</div><div class="ld-daily-list" id="daily-list"></div><div class="ld-daily-sub">餐品图鉴 · 累计送达</div><div class="ld-collection" id="dish-collection"></div><div class="ld-daily-sub">成就 · 达成后领取奖励 <button id="daily-claim-all" class="ld-claim-all" type="button">一键领取</button></div><div class="ld-ach-list" id="ach-list"></div><div class="ld-sfx-row"><span>音效与震动</span><button id="sfx-toggle" aria-pressed="true">开</button></div><div class="ld-sfx-row"><span>背景音乐</span><button id="bgm-toggle" aria-pressed="true">开</button></div><div class="ld-sfx-row"><span>新手教程</span><button id="tut-replay" type="button">重看</button></div><div class="ld-sfx-row"><span>玩法说明</span><button id="help-open" type="button">查看</button></div><small class="ld-daily-note" id="daily-note"></small></div>`;
const sfxToggleBtn = dailyDialog.querySelector("#sfx-toggle");
function refreshSfxToggle() {
  if (!sfxToggleBtn) return;
  sfxToggleBtn.textContent = sfxOn ? "开" : "关";
  sfxToggleBtn.setAttribute("aria-pressed", sfxOn ? "true" : "false");
  sfxToggleBtn.classList.toggle("off", !sfxOn);
}
sfxToggleBtn.onclick = () => {
  sfxOn = !sfxOn;
  refreshSfxToggle();
  flushSave();
  if (sfxOn) {
    if (bgmOn) setBgm(true);
    SFX.pack();
  } else {
    setBgm(false);
  }
  toast(sfxOn ? "音效与震动已开启" : "音效与震动已关闭");
};
refreshSfxToggle();
// M32：背景音乐独立开关（复用音效行的样式）
const bgmToggleBtn = dailyDialog.querySelector("#bgm-toggle");
function refreshBgmToggle() {
  if (!bgmToggleBtn) return;
  bgmToggleBtn.textContent = bgmOn ? "开" : "关";
  bgmToggleBtn.setAttribute("aria-pressed", bgmOn ? "true" : "false");
  bgmToggleBtn.classList.toggle("off", !bgmOn);
}
bgmToggleBtn.onclick = () => {
  bgmOn = !bgmOn;
  refreshBgmToggle();
  flushSave();
  if (bgmOn && sfxOn) {
    setBgm(true);
    toast("背景音乐已开启");
  } else {
    setBgm(false);
    toast("背景音乐已关闭");
  }
};
refreshBgmToggle();
// M34：档案内重看教程（关闭档案再开始）
dailyDialog.querySelector("#tut-replay").onclick = () => {
  dailyDialog.close();
  startTutorial(false);
};
document.body.append(dailyDialog);
// M38：玩法说明（随时可查的规则手册）
const helpDialog = document.createElement("dialog");
helpDialog.id = "dialog-help";
helpDialog.setAttribute("aria-label", "玩法说明");
helpDialog.innerHTML = `<div class="dialog-head"><h2>玩法说明</h2><button aria-label="关闭玩法说明" data-close>✕</button></div><div class="ld-help-content">
  <section><h3>核心循环</h3><p>接单 → 自动取餐/装箱 → 自动出发 → 送达结算。全程不需要手动开车，你负责<strong>选单、看地图、决定节奏</strong>。结算后自动回大厅继续接单。</p></section>
  <section><h3>体力与精力（两个数值）</h3><p><strong>体力</strong>：驾驶续航，行驶时消耗，速度越快消耗越多。可看广告喝能量饮料（+40）、停车原地小憩、或睡觉回满。练「体力上限/体力消耗」能提升它。<br><strong>精力</strong>：每天的资源，只有睡觉才恢复，而且<strong>不一定睡满</strong>——小睡 4 小时 +40、正常 6 小时 +65、睡足 8 小时 +90（上限 100）。精力低于 30 时更容易出事故，精力耗尽就得收工。</p></section>
  <section><h3>行驶节奏（停/慢/常/快）</h3><p>地图标题栏右侧随时切换：停车不耗体力还能回复，但倒计时照走；慢速省体力、快速省时间但更耗体力也更颠。配合 1×/2×/3× 时间档使用。</p></section>
  <section><h3>加急单与拼单</h3><p><strong>🔥加急</strong>：配送费 ×1.55、时限 ×0.65，红边卡片；<strong>拼单 ×2</strong>：同店两单一起接，费 ×0.92，一趟送两个地址，考验容量与体力。</p></section>
  <section><h3>装箱与破损</h3><p>餐品自动按货架摆放。行驶中会颠簸，倾斜超过安全角会按比例赔偿；汤面/咖啡最怕颠，寿司几乎不怕。缓速、停稳、减震装备都能降低破损。</p></section>
  <section><h3>路上事件</h3><p>会弹出带倒计时的事件：施工绕行/硬闯、顾客改地址、路口查车、电梯检修、同行求助等。弹窗期间时间暂停，9 秒不选自动选推荐项。</p></section>
  <section><h3>声誉与收入</h3><p>最近 20 单的「准时且零破损」率决定 1–5 星声誉，星级直接影响新订单配送费（5★ +8%，1★ −8%）。准时+零破损还有小费和连击加成。</p></section>
  <section><h3>成长与收集</h3><p>金币升级 41 级载具、买装备、练体力；顶栏「🎖」查看每日任务、成就和 8 种餐品图鉴。免责卡看广告领取，在结算弹窗里用来抵扣超时/撒漏扣款。</p></section>
</div>`;
document.body.append(helpDialog);
helpDialog.querySelector("[data-close]").onclick = () => helpDialog.close();
helpDialog.onclick = (e) => {
  if (e.target === helpDialog) helpDialog.close();
};
helpDialog.addEventListener("cancel", (e) => {
  e.preventDefault();
  helpDialog.close();
});
dailyDialog.querySelector("#help-open").onclick = () => {
  dailyDialog.close();
  helpDialog.showModal();
};
dailyDialog.querySelector("[data-close]").onclick = () => dailyDialog.close();
dailyDialog.onclick = (e) => {
  if (e.target === dailyDialog) dailyDialog.close();
};
dailyDialog.addEventListener("cancel", (e) => {
  e.preventDefault();
  dailyDialog.close();
});
dailyButton.onclick = () => {
  ensureDailyTasks();
  renderDailyUI();
  dailyDialog.showModal();
};
// M32：一键领取（按钮在 dialog 内，用委托绑定避免被 innerHTML 重建影响）
dailyDialog.addEventListener("click", (e) => {
  const b = e.target.closest("#daily-claim-all");
  if (b && !b.disabled) claimAllRewards();
});
// 转屏/窗口宽度变化时更新顶栏紧凑文案（窄屏只留图标/职级名）
window.addEventListener("resize", () => {
  if (dailyButton && dailyButton.isConnected) renderDailyUI();
});
function dailyClaim(taskId) {
  ensureDailyTasks();
  const t = dailyTasks.find((x) => x.id === taskId);
  if (!t || t.claimed || t.prog < t.target) return;
  t.claimed = true;
  money += t.reward;
  renderAll();
  renderDailyUI();
  toast(`每日任务完成 · +¥${t.reward}`);
  flushSave();
}
// M31：按钮红点——可领取/可购买时在按钮右上角显示小红点。
function setDot(el, on, label) {
  if (!el) return;
  el.classList.toggle("has-dot", !!on);
  el.dataset.dotLabel = on ? (label || "有可领取奖励") : "";
}
function renderDailyUI() {
  ensureDailyTasks();
  const ti = riderTitleIndex();
  const title = RIDER_TITLES[ti];
  const next = RIDER_TITLES[ti + 1];
  // M25：顶栏空间有限——窄屏只显示职级名，宽屏附带累计单数；排行榜同理收缩为图标。
  const narrow = window.innerWidth <= 400;
  dailyButton.textContent = narrow ? `🎖 ${title.short}` : `🎖 ${title.short} · ${done}`;
  const lbBtn = document.querySelector("#leaderboard");
  if (lbBtn) {
    const lbText = narrow ? "🏆" : "🏆 排行榜";
    if (lbBtn.textContent !== lbText) {
      lbBtn.textContent = lbText;
      lbBtn.setAttribute("aria-label", "排行榜");
    }
  }
  dailyButton.classList.toggle("ready", dailyTasks.some((t) => !t.claimed && t.prog >= t.target));
  const titleEl = dailyDialog.querySelector("#daily-title");
  if (titleEl) {
    const stars = reputationStars();
    const bonus = reputationBonusPct();
    titleEl.innerHTML = `<b>${title.name} <span class="ld-rep-stars">${"★".repeat(stars)}${"☆".repeat(5 - stars)}</span></b><span>累计送达 ${done} 单${next ? ` · 距「${next.name}」还差 ${Math.max(0, next.need - done)} 单` : " · 已登顶"} · 新订单配送费 ${bonus >= 0 ? "+" : ""}${bonus}%（最近 ${repRecent.length} 单准时零破损 ${Math.round((repRecent.reduce((s, v) => s + v, 0) / Math.max(1, repRecent.length)) * 100)}%）</span>`;
  }
  const ladderEl = dailyDialog.querySelector("#daily-ladder");
  if (ladderEl) {
    ladderEl.innerHTML = RIDER_TITLES.map((t, i) => `<span class="${i === ti ? "on" : i < ti ? "done" : ""}">${t.short}</span>`).join("");
  }
  const listEl = dailyDialog.querySelector("#daily-list");
  if (listEl) {
    listEl.innerHTML = dailyTasks.map((t) => {
      const pct = Math.min(100, Math.round(t.prog / t.target * 100));
      const ready = !t.claimed && t.prog >= t.target;
      const val = t.unit === "¥" ? `¥${Math.min(t.prog, t.target)}/${t.target}` : `${Math.min(t.prog, t.target)}/${t.target}${t.unit}`;
      return `<div class="ld-daily-item${t.claimed ? " claimed" : ""}${ready ? " ready" : ""}">
        <div class="ld-daily-row"><span>${t.label}</span><b>${val}</b></div>
        <div class="ld-daily-bar"><i style="width:${pct}%"></i></div>
        <div class="ld-daily-foot"><small>奖励 ¥${t.reward}</small><button data-claim="${t.id}"${t.claimed || !ready ? " disabled" : ""}>${t.claimed ? "已领取" : ready ? "领取奖励" : "进行中"}</button></div>
      </div>`;
    }).join("");
    listEl.querySelectorAll("[data-claim]").forEach((b) => {
      b.onclick = () => dailyClaim(b.dataset.claim);
    });
  }
  // M23：餐品图鉴（每种餐品累计送达数）
  const collEl = dailyDialog.querySelector("#dish-collection");
  if (collEl) {
    collEl.innerHTML = FOODS.map((f, i) => {
      const n = foodsDelivered[i] || 0;
      return `<div class="ld-dish${n > 0 ? " got" : ""}"><i style="background:${f.color}"></i><b>${f.name}</b><span>${n} 份</span></div>`;
    }).join("");
  }
  // M23：成就列表
  const achEl = dailyDialog.querySelector("#ach-list");
  if (achEl) {
    achEl.innerHTML = ACHIEVEMENTS.map((a) => {
      const got = achievementUnlocked(a);
      const claimed = claimedAchievement(a.id);
      return `<div class="ld-ach${got ? " ready" : ""}${claimed ? " claimed" : ""}"><div class="ld-ach-info"><b>${a.name}</b><small>${a.desc}</small></div><div class="ld-ach-side"><small>¥${a.reward}</small><button data-ach="${a.id}"${got && !claimed ? "" : " disabled"}>${claimed ? "已领取" : got ? "领取" : "未达成"}</button></div></div>`;
    }).join("");
    achEl.querySelectorAll("[data-ach]").forEach((b) => {
      b.onclick = () => claimAchievement(b.dataset.ach);
    });
  }
  const noteEl = dailyDialog.querySelector("#daily-note");
  if (noteEl) {
    const readyCount = dailyTasks.filter((t) => !t.claimed && t.prog >= t.target).length;
    const achReady = ACHIEVEMENTS.filter((a) => achievementUnlocked(a) && !claimedAchievement(a.id)).length;
    const parts = [];
    if (readyCount) parts.push(`${readyCount} 个任务`);
    if (achReady) parts.push(`${achReady} 个成就`);
    noteEl.textContent = parts.length ? `有 ${parts.join("、")}可领取` : "完成任务/成就可领取金币，帮助更快升级载具";
    // M31：顶栏职级 chip 红点（有可领取任务/成就）
    setDot(dailyButton, parts.length > 0, `有 ${parts.join("、")}可领取`);
    // M32：一键领取（无奖励时置灰）
    const allBtn = dailyDialog.querySelector("#daily-claim-all");
    if (allBtn) {
      allBtn.disabled = !parts.length;
      allBtn.textContent = parts.length ? `一键领取 ${readyCount + achReady}` : "一键领取";
    }
  }
}
// M32：批量领取全部可领任务与成就，合并为一次结算/提示
function claimAllRewards() {
  ensureDailyTasks();
  let sum = 0;
  let count = 0;
  for (const t of dailyTasks) {
    if (!t.claimed && t.prog >= t.target) {
      t.claimed = true;
      sum += t.reward;
      count++;
    }
  }
  for (const a of ACHIEVEMENTS) {
    if (!claimedAchievement(a.id) && achievementUnlocked(a)) {
      achClaimed.push(a.id);
      sum += a.reward;
      count++;
    }
  }
  if (!count) return;
  money += sum;
  if (typeof SFX !== "undefined") SFX.coin();
  renderAll();
  renderDailyUI();
  toast(`一键领取 ${count} 项 · +¥${sum}`);
  flushSave();
}
function claimAchievement(id) {
  const a = ACHIEVEMENTS.find((x) => x.id === id);
  if (!a || claimedAchievement(id) || !achievementUnlocked(a)) return;
  achClaimed.push(id);
  money += a.reward;
  renderAll();
  renderDailyUI();
  toast(`成就达成「${a.name}」· +¥${a.reward}`);
  flushSave();
}
function lbQ(sel) {
  return leaderboardDialog.querySelector(sel);
}
function escapeLbText(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[c]));
}
function lbScoreText(v) {
  return `¥${Number(v || 0).toLocaleString("zh-CN")}`;
}
function renderLeaderboard(boardData, mineData, infoData) {
  const rows = (boardData && boardData.list) || [];
  const listEl = lbQ("#lb-list");
  listEl.innerHTML = rows.length ? rows.map((it, i) => `<li class="${it.isCurrentUser ? "me" : ""}"><span class="rank">${it.rank ?? i + 1}</span><span class="nick">${escapeLbText(it.nickname || "匿名骑手")}</span><span class="score">${lbScoreText(it.score)}</span></li>`).join("") : '<li class="empty">暂无上榜记录</li>';
  const rec = mineData && mineData.record;
  lbQ("#lb-me").textContent = rec ? `我的最佳：第 ${rec.rank} 名 · ${lbScoreText(rec.score)}` : "我还没上榜，继续接单吧";
  lbQ("#lb-status").textContent = infoData && typeof infoData.totalCount === "number" ? `共 ${infoData.totalCount} 位骑手上榜` : "";
}
// 本地顶层页面没有宿主父级，直接提示不可用，避免等 15 秒超时
function lampsHostAvailable() {
  const P = window.LampsPlatform;
  return !!(P && typeof P.submitLeaderboardScore === "function" && window.parent !== window);
}
async function submitLbScore(silent) {
  const P = window.LampsPlatform;
  if (!lampsHostAvailable()) {
    if (!silent) {
      lbQ("#lb-status").textContent = "榜单能力暂不可用（需在 Lamps 环境中运行）";
    }
    return null;
  }
  try {
    const res = await P.submitLeaderboardScore(Math.trunc(money), RANK_TYPE, {
      level: level + 1,
      done
    });
    if (!silent && (!res || !res.ok)) {
      lbQ("#lb-status").textContent = (res && res.message) || "上报失败";
    }
    return res;
  } catch (err) {
    if (!silent) {
      lbQ("#lb-status").textContent = "上报失败，请稍后再试";
    }
    return null;
  }
}
async function loadLeaderboard() {
  const P = window.LampsPlatform;
  lbQ("#lb-status").textContent = "加载中…";
  lbQ("#lb-list").innerHTML = "";
  lbQ("#lb-me").textContent = "";
  if (!lampsHostAvailable()) {
    lbQ("#lb-status").textContent = "榜单能力暂不可用（需在 Lamps 环境中运行）";
    lbQ("#lb-list").innerHTML = '<li class="empty">本地预览不连接云端榜单</li>';
    return;
  }
  const safe = fn => Promise.resolve().then(fn).catch(() => ({
    ok: false
  }));
  const [board, mine, info] = await Promise.all([safe(() => P.getLeaderboard(RANK_TYPE)), safe(() => P.getMyLeaderboardRecord(RANK_TYPE)), safe(() => P.getLeaderboardInfo(RANK_TYPE))]);
  if (!leaderboardDialog.open) {
    return;
  }
  if (!board || !board.ok) {
    lbQ("#lb-status").textContent = (board && board.message) || "榜单能力暂不可用";
    lbQ("#lb-list").innerHTML = '<li class="empty">暂无数据</li>';
    return;
  }
  renderLeaderboard(board.data, mine && mine.ok ? mine.data : null, info && info.ok ? info.data : null);
}
lbButton.onclick = () => {
  openDialog("leaderboard");
  void (async () => {
    await submitLbScore(true);
    await loadLeaderboard();
  })();
};
lbQ("#lb-refresh").onclick = () => void loadLeaderboard();
lbQ("#lb-submit").onclick = () => {
  void (async () => {
    const res = await submitLbScore(false);
    if (res && res.ok) {
      toast(`已上报：${lbScoreText(money)}`);
    }
    await loadLeaderboard();
  })();
};
// M9：接单大厅入口 = 装箱面板底部的"接单大厅"按钮（弹窗）；装箱面板已常驻，不再有配送弹窗
for (const [p, P, b] of DIALOG_VIEWS) {
  const T = document.createElement("dialog");
  T.id = `dialog-${p}`;
  T.setAttribute("aria-label", P);
  T.innerHTML = `<div class="dialog-head"><h2>${P}</h2><button aria-label="关闭${P}" data-close>✕</button></div>`;
  T.append(b);
  document.body.append(T);
  T.querySelector("[data-close]").onclick = () => closeDialog(T);
  T.onclick = f => {
    if (f.target === T) {
      closeDialog(T);
    }
  };
  T.addEventListener("cancel", f => {
    f.preventDefault();
    closeDialog(T);
  });
}
// M9：精力条内联到地图面板标题栏（弹窗已无配送面板，主屏唯一一份）
const mapBar = mapPanel.querySelector(".bar");
for (const p of [mapBar]) {
  const P = document.createElement("div");
  P.className = "stamina-meter";
  P.title = "查看精力 / 睡觉 / 喝能量饮料";
  P.style.cursor = "pointer";
  P.innerHTML = '<span>体力 100 / 100</span><progress max="100" value="100"></progress>';
  P.onclick = () => {
    refreshEnergyPanel();
    staminaDialog.showModal();
  };
  p.append(P);
  // 精力 chip：点开同一个「精力与收工」弹窗
  const vChip = document.createElement("span");
  vChip.id = "vitality-chip";
  vChip.className = "ld-vitality-chip";
  vChip.title = "精力：每天靠睡眠恢复，精力低时更容易出事故";
  vChip.onclick = () => {
    refreshEnergyPanel();
    staminaDialog.showModal();
  };
  p.append(vChip);
}
// ── M3/B10：每帧路径的 DOM 引用缓存 + 字符串脏检查（原版每帧 querySelector×N + innerHTML 重写）──
const els = {
  status: document.querySelector("#status"),
  count: document.querySelector("#count"),
  clockChip: document.querySelector("#clock-chip"),
  clockDay: document.querySelector("#clock-day"),
  clockTime: document.querySelector("#clock-time"),
  packingHint: document.querySelector("#packing-hint"),
  continueOrders: document.querySelector("#continue-orders"),
  staminaMeters: [...document.querySelectorAll(".stamina-meter")].map(m => ({
    el: m,
    span: m.querySelector("span"),
    progress: m.querySelector("progress")
  }))
};
// B11（M3）：matchMedia 单例。原实现在每帧 drawMap 与 drawPack 的每个餐品循环里各建一次 MediaQueryList。
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const staminaDialog = document.createElement("dialog");
staminaDialog.id = "stamina-dialog";
staminaDialog.innerHTML = `<div class="stamina-content"><h2>精力与收工</h2><p class="ld-energy-now">当前精力 <b id="energy-now">0</b> / <span id="energy-max">100</span></p><div class="ld-energy-summary" id="energy-summary"></div><p class="ld-energy-note">精力是每日资源：<b>睡得越久恢复越多</b>（不一定回满）。精力低于 ${VITALITY_LOW_THRESHOLD} 时路上事故概率明显上升；精力耗尽就得收工。</p><div class="ld-sleep-options">${SLEEP_OPTIONS.map((o) => `<button type="button" class="ld-sleep-opt" data-hours="${o.hours}"><span class="ld-sleep-label">🛏 ${o.label}</span><small>精力 +${o.gain} · 进入下一天</small></button>`).join("")}</div><button id="stamina-confirm">▶ 看广告 · 体力 +${ENERGY_DRINK_GAIN}</button><button id="stamina-cancel">再跑一会儿</button></div>`;
document.body.append(staminaDialog);
staminaDialog.querySelector("#stamina-cancel").onclick = () => staminaDialog.close();
// M43：收工日结弹窗
const summaryDialog = document.createElement("dialog");
summaryDialog.id = "summary-dialog";
summaryDialog.setAttribute("aria-label", "今日收工结算");
document.body.append(summaryDialog);
summaryDialog.onclick = (e) => {
  if (e.target === summaryDialog) summaryDialog.close();
};
summaryDialog.addEventListener("cancel", (e) => {
  e.preventDefault();
  summaryDialog.close();
});
function refreshEnergyPanel() {
  const nowEl = staminaDialog.querySelector("#energy-now");
  const maxEl = staminaDialog.querySelector("#energy-max");
  const sumEl = staminaDialog.querySelector("#energy-summary");
  if (nowEl) nowEl.textContent = String(vitality);
  if (maxEl) maxEl.textContent = String(VITALITY_MAX);
  if (sumEl) {
    sumEl.innerHTML = `<span>体力 <b>${Math.floor(stamina)}/${staminaMax()}</b></span><span>今日送达 <b>${todayDone}</b> 单</span><span>今日收入 <b>¥${todayEarned}</b></span><span>第 <b>${gameClock().day}</b> 天</span>`;
  }
  const busy = isTraveling || activeOrders.length > 0;
  staminaDialog.querySelectorAll(".ld-sleep-opt").forEach((b) => {
    b.disabled = busy;
    if (busy) {
      const s = b.querySelector("small");
      if (s) s.textContent = "先完成手头订单";
    } else {
      const opt = SLEEP_OPTIONS.find((o) => String(o.hours) === b.dataset.hours);
      if (opt) {
        const s = b.querySelector("small");
        if (s) s.textContent = `精力 +${opt.gain}（${vitality} → ${Math.min(VITALITY_MAX, vitality + opt.gain)}）· 进入下一天`;
      }
    }
  });
}
// M43：睡觉前先展示「今日收工结算」，确认后再推进到第二天。
function showDaySummary(hours) {
  const opt = SLEEP_OPTIONS.find((o) => o.hours === hours) || SLEEP_OPTIONS[1];
  const day = gameClock().day;
  const onTimeRate = todayDone ? Math.round(todayOnTime / todayDone * 100) : 0;
  const cleanRate = todayDone ? Math.round(todayClean / todayDone * 100) : 0;
  const nextVit = Math.min(VITALITY_MAX, vitality + opt.gain);
  const rows = [
    ["今日送达", `${todayDone} 单`],
    ["今日净收入", `¥${todayEarned}`],
    ["准时率", todayDone ? `${onTimeRate}%` : "—"],
    ["零破损率", todayDone ? `${cleanRate}%` : "—"],
    ["精力消耗", todayDone ? `${todayVitalitySpent} 点` : "—"],
    ["精力变化", `${vitality} → ${nextVit}（睡 ${opt.hours} 小时）`],
    ["日期", `第 ${day} 天 → 第 ${day + 1} 天`]
  ];
  summaryDialog.innerHTML = `<div class="dialog-head"><h2>今日收工结算</h2><button aria-label="关闭结算" data-close>✕</button></div><div class="ld-summary-body"><p class="ld-summary-title">第 ${day} 天 · 收工</p><div class="ld-summary-rows">${rows.map(([k, v]) => `<div class="ld-summary-row"><span>${k}</span><b>${v}</b></div>`).join("")}</div><p class="ld-summary-note">睡觉后进入下一天：精力按睡眠时长恢复（不一定回满），昨日任务与统计清零，体力回满。</p><div class="ld-summary-actions"><button id="summary-confirm" type="button">确认睡觉</button><button id="summary-cancel" type="button">再跑一会儿</button></div></div>`;
  summaryDialog.querySelector("#summary-cancel").onclick = () => summaryDialog.close();
  summaryDialog.querySelector("#summary-confirm").onclick = () => {
    summaryDialog.close();
    sleepHours(hours, true);
  };
  summaryDialog.showModal();
}
function sleepHours(hours, confirmed) {
  if (isTraveling || activeOrders.length > 0) {
    return toast("先把手头订单送完再收工");
  }
  const opt = SLEEP_OPTIONS.find((o) => o.hours === hours) || SLEEP_OPTIONS[1];
  if (!confirmed) {
    return showDaySummary(hours); // 先看日结，再确认
  }
  // M43 修正：睡眠必须跨天——推进到「次日 06:00 + (hours−6) 小时」。
  // 原实现只 +hours×60 游戏秒，早上 06:00 睡 6 小时会仍是当天 12:00，统计不清零。
  const totalMin = 6 * 60 + Math.floor(gameSec * GAME_MINUTES_PER_SEC);
  const nextDay6 = (Math.floor(totalMin / 1440) + 1) * 1440 + 360;
  const targetMin = nextDay6 + (opt.hours - 6) * 60;
  gameSec += targetMin - totalMin;
  todayGameDay = gameClock().day;
  todayDone = 0;
  todayEarned = 0;
  syncGameDayRollover();
  vitality = Math.min(VITALITY_MAX, vitality + opt.gain);
  stamina = staminaMax();
  resting = false;
  dailyDay = "";
  ensureDailyTasks();
  todayOnTime = 0;
  todayClean = 0;
  todayVitalitySpent = 0;
  renderStamina();
  renderAll();
  saveGame();
  staminaDialog.close();
  toast(`睡了 ${opt.hours} 小时 · 精力 ${vitality}/${VITALITY_MAX}，进入第 ${gameClock().day} 天`);
}
staminaDialog.querySelectorAll(".ld-sleep-opt").forEach((b) => {
  b.onclick = () => sleepHours(Number(b.dataset.hours));
});
let energyAdWatching = false;
staminaDialog.querySelector("#stamina-confirm").onclick = async () => {
  if (energyAdWatching) return;
  const btn = staminaDialog.querySelector("#stamina-confirm");
  energyAdWatching = true;
  btn.disabled = true;
  const apply = () => {
    stamina = Math.min(staminaMax(), stamina + ENERGY_DRINK_GAIN);
    if (stamina >= REST_RESUME_STAMINA) {
      resting = false;
    }
    energyAdWatching = false;
    btn.disabled = false;
    btn.textContent = `▶ 看广告 · 体力 +${ENERGY_DRINK_GAIN}`;
    renderStamina();
    renderAll();
    if (staminaDialog.open) refreshEnergyPanel();
    saveGame();
    staminaDialog.close();
    toast(`能量饮料 · 体力 +${ENERGY_DRINK_GAIN}`);
  };
  const G = window.LampsGame;
  const hosted = !!(G && typeof G.showRewardedVideo === "function" && window.parent !== window);
  if (!hosted) {
    let left = ENERGY_DRINK_SECONDS;
    btn.textContent = `广告播放中… ${left}`;
    const tick = setInterval(() => {
      left--;
      if (left > 0) {
        btn.textContent = `广告播放中… ${left}`;
        return;
      }
      clearInterval(tick);
      apply();
    }, 1000);
    return;
  }
  btn.textContent = "广告播放中…";
  try {
    const res = await G.showRewardedVideo({ source: "energy_drink" });
    if (!res || !res.ok) {
      energyAdWatching = false;
      btn.disabled = false;
      btn.textContent = `▶ 看广告 · 精力 +${ENERGY_DRINK_GAIN}`;
      toast((res && res.message) || "观看视频失败，请重试");
      return;
    }
    apply();
  } catch (err) {
    energyAdWatching = false;
    btn.disabled = false;
    btn.textContent = `▶ 看广告 · 精力 +${ENERGY_DRINK_GAIN}`;
    toast("观看视频失败，请重试");
  }
};
function closeDialog(p) {
  p.close();
}
function openDialog(p) {
  if (p === "orders") {
    previewOrder = null;
    renderAll();
  }
  document.querySelectorAll("dialog[open]").forEach(T => T.close());
  document.querySelector(`#dialog-${p}`).showModal();
  const toastElement = document.querySelector("#toast");
  if (toastElement.classList.contains("show")) {
    toastElement.hidePopover();
    toastElement.showPopover();
  }
}
const qs = p => document.querySelector(p);
const mapCanvas = qs("#map");
const mapCtx = mapCanvas.getContext("2d");
const packCanvas = qs("#pack");
const packCtx = packCanvas.getContext("2d");
mapCanvas.width = 1800;
mapCanvas.height = 1040;
let engine = Engine.create();
engine.gravity.y = 0.6;
let packWallBodies = [];
let packBoxes = [];
let activeDragItem = null;
let mapTexture = null;
const cityImage = new Image();
cityImage.onload = () => {
  mapTexture = renderCityMap(cityImage);
};
cityImage.src = "./city.png";
// M9：进行中订单列表随装箱弹窗一起迁到接单大厅弹窗底部
const activeJobsEl = document.createElement("div");
activeJobsEl.id = "active-jobs";
ordersPanel.append(activeJobsEl);
els.continueOrders && (els.continueOrders.textContent = "接单大厅");
// B10（M3）：原版每帧 6+ 次 qs() + 每秒一次订单列表 innerHTML 全量重建并重绑 onclick。
// 现在：引用缓存、字符串脏检查、订单行 keyed 增量更新、事件委托一次绑定。
let lastUnpackedCount = -1;
let lastMoneyText = "";
let lastCountText = "";
let lastFitSig = "";
let lastAspectLevel = -1;
let lastSecKey = -1;
const jobRows = new Map();
let jobHeader = null;
let jobEmpty = null;
let jobStructKey = "";
function jobLineText(f) {
  const e = Math.ceil((f.deadlineSec ?? gameSec) - gameSec); // 现实秒（内部计时）
  const lateRealMin = e < 0 ? Math.ceil(-e / 60) : 0;
  const span = fmtGameSpan(gameMinutesOf(Math.abs(e)));
  const lateLoss = lateRealMin ? Math.round(f.fee * (1 - Math.max(0.25, 1 - 0.04 * lateRealMin))) : 0;
  return `${f.picked ? f.items.some(l => !l.locked) ? "待装箱" : "待送达" : "待取餐"} · ${e < 0 ? "超时" : "剩余"} ${span}${lateLoss ? ` · 约 -¥${lateLoss}` : ""}`;
}
function renderFrameUI() {
  // M11：时钟与高峰期同源刷新（脏检查，文本不变不写 DOM）
  const clk = gameClock();
  const clkText = `${String(clk.h).padStart(2, "0")}:${String(clk.m).padStart(2, "0")}`;
  if (els.clockTime.textContent !== clkText) {
    els.clockTime.textContent = clkText;
  }
  const dayText = `第${clk.day}天`;
  if (els.clockDay.textContent !== dayText) {
    els.clockDay.textContent = dayText;
  }
  const rushNow = inRush(clk.h);
  if (els.clockChip.classList.contains("rush") !== rushNow) {
    els.clockChip.classList.toggle("rush", rushNow);
  }
  const unpacked = allItems().filter(f => f.body && !f.locked).length;
  if (unpacked !== lastUnpackedCount) {
    lastUnpackedCount = unpacked;
    const P = unpacked > 0;
    // M9：待装提醒挂在常驻装箱面板上（原弹窗芯片入口已随弹窗移除）
    packingPanel.classList.toggle("needs-packing", P);
    if (P) {
      els.packingHint.textContent = `餐品已备好！请拖入配送箱 · ${unpacked} 份待装箱`;
    }
  }
  // M10：免责卡按钮文本随库存/本程状态刷新（弹窗内状态单独刷新）。
  // 退还按钮的几何判定只在订单结构/等级变化时重算（原实现每帧全量回溯装箱）。
  const fitSig = `${level}|` + activeOrders.map(o => `${o.id}:${o.items.length}:${o.items.filter(i => i.locked).length}`).join(",");
  if (fitSig !== lastFitSig) {
    lastFitSig = fitSig;
    returnButton.hidden = canFitRects(itemRects());
  }
  if (level !== lastAspectLevel) {
    lastAspectLevel = level;
    layoutPackCanvas();
    syncPackPanelHeight();
  }
  // M19b：不再把"颠簸中"拼进顶栏文本——文字变长会让 .bar 换行、面板高度跳变，
  // 看起来像 UI 自适应缩放；颠簸反馈只保留画面抖动。
  const countText = `${allItems().length} 件 · 稳定 ${stabilityPct()}%`;
  if (countText !== lastCountText) {
    lastCountText = countText;
    els.count.textContent = countText;
  }
  // 事件委托一次绑定（替代原每秒重建时的批量重绑 onclick）。
  if (!activeJobsEl.dataset.bound) {
    activeJobsEl.dataset.bound = "1";
    activeJobsEl.onclick = e => {
      const btn = e.target.closest("[data-job]");
      if (btn) {
        const target = activeOrders.find(o2 => o2.id === +btn.dataset.job);
        if (target) {
          previewOrder = target;
        }
        toast(`已定位订单 #${btn.dataset.job}`);
      }
    };
  }
  const struct = activeOrders.map(f => `${f.id}:${f.picked ? 1 : 0}:${f.items.filter(l => l.locked).length}:${f.compensation ? 1 : 0}:${Math.round(f.maxTilt || 0)}`).join(",");
  if (struct !== jobStructKey) {
    jobStructKey = struct;
    if (!activeOrders.length) {
      if (jobHeader) jobHeader.remove();
      if (!jobEmpty) {
        jobEmpty = document.createElement("p");
        jobEmpty.className = "muted";
        jobEmpty.textContent = "暂无订单，去接单大厅开始营业";
      }
      if (!jobEmpty.isConnected) activeJobsEl.append(jobEmpty);
      jobRows.forEach(r => r.el.remove());
      jobRows.clear();
    } else {
      if (jobEmpty) jobEmpty.remove();
      if (!jobHeader) {
        jobHeader = document.createElement("h3");
      }
      activeJobsEl.prepend(jobHeader);
      jobHeader.textContent = `手头订单 · ${activeOrders.length}`;
      const seen = new Set();
      for (const f of activeOrders) {
        seen.add(f.id);
        let row = jobRows.get(f.id);
        if (!row) {
          const el = document.createElement("button");
          el.className = "job";
          el.dataset.job = f.id;
          const b = document.createElement("b");
          const span = document.createElement("span");
          const small = document.createElement("small");
          el.append(b, span, small);
          row = {
            el,
            b,
            span,
            small,
            key: ""
          };
          jobRows.set(f.id, row);
        }
        const key = `${f.name}|${f.items.length}|${f.picked ? 1 : 0}|${f.items.filter(l => l.locked).length}|${f.compensation ? 1 : 0}|${Math.round(f.maxTilt || 0)}|${f.value}`;
        if (key !== row.key) {
          row.key = key;
          row.b.textContent = `#${f.id} ${f.name} · ${f.items.length} 件`;
          row.small.textContent = f.items.every(l => l.locked) ? `预计赔偿 ¥${f.compensation || 0} · 最大倾角 ${Math.round(f.maxTilt || 0)}° · ${tiltText(f)}` : `货值 ¥${f.value}  · ${tiltText(f)}`;
          row.el.classList.toggle("damaged", !!f.compensation);
          row.span.textContent = jobLineText(f);
        }
        activeJobsEl.append(row.el);
      }
      jobRows.forEach((row, id) => {
        if (!seen.has(id)) {
          row.el.remove();
          jobRows.delete(id);
        }
      });
    }
  }
  // 倒计时文本每秒刷新一次，只写变化的 span 子节点。
  const secKey = Math.floor(gameSec);
  if (secKey !== lastSecKey) {
    lastSecKey = secKey;
    for (const f of activeOrders) {
      const row = jobRows.get(f.id);
      if (row) {
        const txt = jobLineText(f);
        if (row.span.textContent !== txt) {
          row.span.textContent = txt;
        }
      }
    }
  }
}
// 装箱场景几何唯一真源：格子上限、起点、间距、底板只在这里定义一次，
// packWidth() 与 rebuildPackBodies() 都从 boxLayout() 派生（原两套公式手工对齐，改一处即穿帮）。
const PACK = {
  floorY: 380,
  startX: 36,
  gap: 22,
  sideWall: 10,
  bottomWall: 12,
  canvasW: 900,
  canvasH: 400,
  bottomWallCenterY: 385
};
function boxLayout(v = VEHICLES[level]) {
  const boxes = [];
  for (let i = 0; i < v.boxes; i++) {
    const x = PACK.startX + i * (v.boxW + PACK.gap);
    boxes.push({
      x,
      y: PACK.floorY - v.boxH,
      w: v.boxW,
      h: v.boxH
    });
  }
  return boxes;
}
function packWidth() {
  const v = VEHICLES[level];
  return 2 * PACK.startX + v.boxW * v.boxes + PACK.gap * (v.boxes - 1);
}
function packCenterX() {
  return packWidth() / 2;
}
layoutPackCanvas();
const mapScroller = mapCanvas.parentElement;
let followRider = true;
let panState = null;
const locateButton = document.createElement("button");
locateButton.id = "locate-rider";
locateButton.textContent = "◎ 定位骑手";
locateButton.onclick = () => {
  followRider = true;
  centerMapOn(riderPos);
};
const mapShell = document.createElement("div");
mapShell.className = "map-shell";
mapScroller.before(mapShell);
mapShell.append(mapScroller, locateButton);
// M27：新手引导气泡（只在前 3 单各出现一次，点一下即关，不阻断操作）
const onboardHint = document.createElement("div");
onboardHint.id = "onboard-hint";
onboardHint.hidden = true;
onboardHint.innerHTML = `<span id="onboard-hint-text"></span><button id="onboard-hint-ok" type="button">知道了</button>`;
mapShell.append(onboardHint);
const onboardHintText = onboardHint.querySelector("#onboard-hint-text");
onboardHint.querySelector("#onboard-hint-ok").onclick = () => {
  onboardHint.hidden = true;
  clearTimeout(onboardHint.t);
};
function showOnboardHint(text, stage) {
  if (tutorialActive) return; // M34：新手教程进行中不叠加气泡提示
  if (onboardStage >= stage || onboardStage < stage - 1) return;
  onboardHintText.textContent = text;
  onboardHint.hidden = false;
  clearTimeout(onboardHint.t);
  onboardHint.t = setTimeout(() => {
    onboardHint.hidden = true;
  }, 6000);
}

// ── M34：新手教程（4 步底部卡片，不阻断操作；首次进入自动开始，可跳过，档案内可重看）──
const TUTORIAL_STEPS = [
  { title: "第 1 步 · 接单", text: "点「接单大厅」接单。优先看配送费、时限和「装得下」：加急单费高但限时紧，拼单同店两单一趟送。", target: "#continue-orders", advance: "accept" },
  { title: "第 2 步 · 全自动配送", text: "餐品会自动装车、自动出发。看地图上虚线路线、剩余时限，以及装箱面板里的破损百分比。", target: ".map-shell", advance: "pack" },
  { title: "第 3 步 · 体力与精力", text: "「体力」是驾驶续航，会随行驶消耗，可看广告喝饮料或停车小憩回复；「⚡精力」是每日资源，只有睡觉才恢复（4/6/8 小时分别 +40/+65/+90，不一定睡满）。精力低于 30 更容易出事故。", target: "#vitality-chip", advance: "none" },
  { title: "第 4 步 · 结算", text: "送达后结算：准时+零破损有小费和连击；超时/撒漏点「可使用」用免责卡抵扣（看广告可领）。", target: "#indemnity", advance: "settle" },
  { title: "第 5 步 · 成长与收集", text: "升到 41 级载具、买装备、练体力；顶栏「🎖」有每日任务/成就/图鉴，声誉星级影响新订单配送费。", target: "#open-growth", advance: "none" }
];
let tutorialStep = -1;
let tutorialActive = false;
let tutorialDone = !!savedGame.tutorialDone;
const tutorialLayer = document.createElement("div");
tutorialLayer.id = "tutorial-layer";
tutorialLayer.hidden = true;
tutorialLayer.innerHTML = `<div class="tut-card" role="dialog" aria-label="新手教程">
  <div class="tut-head"><b id="tut-title"></b><span id="tut-progress"></span></div>
  <p id="tut-text"></p>
  <div class="tut-actions"><button id="tut-skip" type="button">跳过</button><button id="tut-next" type="button">下一步</button></div>
</div>`;
document.body.append(tutorialLayer);
function tutorialScrollTo(sel) {
  const el = document.querySelector(sel);
  if (!el) return;
  try {
    el.scrollIntoView({ block: "center", behavior: reducedMotion.matches ? "auto" : "smooth" });
  } catch (err) {}
  el.classList.add("tut-target");
  clearTimeout(el._tutTimer);
  el._tutTimer = setTimeout(() => el.classList.remove("tut-target"), 2600);
}
function renderTutorialStep() {
  const step = TUTORIAL_STEPS[tutorialStep];
  if (!step) return endTutorial(true);
  tutorialLayer.querySelector("#tut-title").textContent = step.title;
  tutorialLayer.querySelector("#tut-text").textContent = step.text;
  tutorialLayer.querySelector("#tut-progress").textContent = `${tutorialStep + 1} / ${TUTORIAL_STEPS.length}`;
  tutorialLayer.querySelector("#tut-next").textContent = tutorialStep === TUTORIAL_STEPS.length - 1 ? "开始游戏" : "下一步";
  tutorialScrollTo(step.target);
}
function startTutorial(fromStart = true) {
  tutorialActive = true;
  tutorialStep = 0;
  tutorialLayer.hidden = false;
  renderTutorialStep();
  if (fromStart && typeof SFX !== "undefined") SFX.accept();
}
function endTutorial(done) {
  tutorialActive = false;
  tutorialStep = -1;
  tutorialLayer.hidden = true;
  document.querySelectorAll(".tut-target").forEach((el) => el.classList.remove("tut-target"));
  if (done) {
    tutorialDone = true;
    onboardStage = Math.max(onboardStage, 3);
    flushSave();
  }
}
function tutorialAdvance(reason) {
  if (!tutorialActive) return;
  const step = TUTORIAL_STEPS[tutorialStep];
  if (!step) return;
  if (reason === "manual" || reason === step.advance) {
    tutorialStep++;
    renderTutorialStep();
  }
}
tutorialLayer.querySelector("#tut-next").onclick = () => tutorialAdvance("manual");
tutorialLayer.querySelector("#tut-skip").onclick = () => endTutorial(true);
// 首次进入游戏（还没有送达记录且未看过教程）自动开始
if (!tutorialDone && done === 0) {
  setTimeout(() => {
    if (!tutorialDone && !tutorialActive) startTutorial();
  }, 900);
}
function centerMapOn(p) {
  // M8b：画布改为保持原比例显示，缩放不再是写死的 0.5，按实际渲染宽度换算
  const s = mapCanvas.clientWidth / mapCanvas.width || 0.5;
  mapScroller.scrollLeft = p.x * s - mapScroller.clientWidth / 2;
  mapScroller.scrollTop = p.y * s - mapScroller.clientHeight / 2;
}
mapScroller.onpointerdown = p => {
  followRider = false;
  panState = {
    x: p.clientX,
    y: p.clientY,
    left: mapScroller.scrollLeft,
    top: mapScroller.scrollTop
  };
  mapScroller.setPointerCapture(p.pointerId);
};
mapScroller.onpointermove = p => {
  if (panState) {
    mapScroller.scrollLeft = panState.left + panState.x - p.clientX;
    mapScroller.scrollTop = panState.top + panState.y - p.clientY;
  }
};
mapScroller.onpointerup = mapScroller.onpointercancel = (e) => {
  // M40：轻点地图（位移 < 6px）→ 镜头回到骑手，省得拖回
  if (panState && e && e.type === "pointerup") {
    const moved = Math.hypot((e.clientX || panState.x) - panState.x, (e.clientY || panState.y) - panState.y);
    if (moved < 6) {
      followRider = true;
      centerMapOn(riderPos);
    }
  }
  panState = null;
};
// M8c：地图自由缩放——只改画布 CSS 显示尺寸，逻辑坐标与 drawMap 的 1800×1040 绘制不动。
// 缩放入口：滚轮（焦点=指针）、双指捏合（焦点=两指中点）、＋/－按钮（焦点=视口中心）；倍率随存档持久化。
// M11c：缩放范围 65%（下限）–400%；放大到 140% 以上时镜头自动跟随骑手箭头
const MAP_ZOOM_MIN = 0.65, MAP_ZOOM_MAX = 4;
const MAP_FOLLOW_ZOOM = 1.4;
function clampMapZoom(z) {
  return Math.min(MAP_ZOOM_MAX, Math.max(MAP_ZOOM_MIN, z));
}
let mapZoom = clampMapZoom(Number.isFinite(savedGame.mapZoom) ? savedGame.mapZoom : 1);
function applyMapZoom() {
  // 基准缩放 = 按容器高适配原比例；inline 尺寸覆盖 CSS 的 width:auto/height:100%
  const s = mapScroller.clientHeight / mapCanvas.height * mapZoom;
  mapCanvas.style.width = Math.round(mapCanvas.width * s) + "px";
  mapCanvas.style.height = Math.round(mapCanvas.height * s) + "px";
  // 缩到不满一屏时居中摆放；超出容器则回到 flex-start（center 会让溢出端滚不到）
  mapCanvas.style.flex = "none"; // 防 flex-shrink 把超宽画布压扁
  mapScroller.style.display = "flex";
  mapScroller.style.justifyContent = mapCanvas.clientWidth <= mapScroller.clientWidth ? "center" : "flex-start";
  mapScroller.style.alignItems = mapCanvas.clientHeight <= mapScroller.clientHeight ? "center" : "flex-start";
  zoomLabel.textContent = Math.round(mapZoom * 100) + "%";
}
function zoomMapAt(factor, cx, cy) {
  const z = clampMapZoom(mapZoom * factor);
  if (z === mapZoom) {
    return;
  }
  const rect = mapScroller.getBoundingClientRect();
  const ax = cx - rect.left, ay = cy - rect.top;
  const k = z / mapZoom;
  mapZoom = z;
  applyMapZoom();
  mapScroller.scrollLeft = (mapScroller.scrollLeft + ax) * k - ax;
  mapScroller.scrollTop = (mapScroller.scrollTop + ay) * k - ay;
  scheduleSaveSoon();
}
const zoomBox = document.createElement("div");
zoomBox.className = "ld-zoom-box";
const zoomInBtn = document.createElement("button");
zoomInBtn.id = "zoom-in";
zoomInBtn.setAttribute("aria-label", "放大地图");
zoomInBtn.textContent = "＋";
const zoomLabel = document.createElement("span");
zoomLabel.id = "zoom-val";
const zoomOutBtn = document.createElement("button");
zoomOutBtn.id = "zoom-out";
zoomOutBtn.setAttribute("aria-label", "缩小地图");
zoomOutBtn.textContent = "－";
zoomBox.append(zoomInBtn, zoomLabel, zoomOutBtn);
mapShell.append(zoomBox);
function zoomMapCenter(factor) {
  const rect = mapScroller.getBoundingClientRect();
  zoomMapAt(factor, rect.left + rect.width / 2, rect.top + rect.height / 2);
}
zoomInBtn.onclick = () => zoomMapCenter(1.25);
zoomOutBtn.onclick = () => zoomMapCenter(0.8);
mapScroller.addEventListener("wheel", e => {
  e.preventDefault();
  zoomMapAt(Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY);
}, { passive: false });
const pinchPts = new Map();
let pinchDist = 0;
mapScroller.addEventListener("pointerdown", e => {
  pinchPts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  pinchDist = 0;
});
mapScroller.addEventListener("pointermove", e => {
  if (!pinchPts.has(e.pointerId)) {
    return;
  }
  pinchPts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinchPts.size === 2) {
    panState = null;
    const [a, b] = [...pinchPts.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (pinchDist) {
      zoomMapAt(d / pinchDist, (a.x + b.x) / 2, (a.y + b.y) / 2);
    }
    pinchDist = d;
  }
});
const dropPinch = e => {
  pinchPts.delete(e.pointerId);
  pinchDist = 0;
};
mapScroller.addEventListener("pointerup", dropPinch);
mapScroller.addEventListener("pointercancel", dropPinch);
window.addEventListener("resize", () => {
  applyMapZoom();
  syncPackPanelHeight();
});
applyMapZoom();
const rewardDialog = document.createElement("dialog");
rewardDialog.id = "reward-dialog";
rewardDialog.setAttribute("aria-label", "送达奖励");
document.body.append(rewardDialog);
const rewardQueue = [];
let rewardShowing = false;
let rewardAnimToken = 0; // M18：免责卡抵扣时作废进行中的"净收益"数数动画
function queueReward(order, fee) {
  rewardQueue.push({
    order,
    fee
  });
  if (!rewardShowing) {
    showNextReward();
  }
}
function showNextReward() {
  if (!rewardQueue.length) {
    rewardShowing = false;
    dispatchNext();
    return;
  }
  rewardShowing = true;
  const {
    order,
    fee
  } = rewardQueue.shift();
  const latePenalty = order.lateRealMin ? Math.round(order.fee * 0.04 * Math.min(order.lateRealMin, 18.75)) : 0;
  // M18：本单可被免责卡挽回的扣款 = 超时差额 + 已扣赔偿。
  const lateRefund = Math.max(0, (order.fullGross || 0) - (order.grossFee ?? fee));
  const waivable = lateRefund + (order.compensation || 0);
  const lateRow = order.lateMin ? `<div class="row" data-row="late"><span>超时 ${order.lateMin} 分钟（每 1 小时 -4%）</span><b data-late-amount>− ¥${latePenalty}</b></div>` : "";
  const compRow = `<div class="row" data-row="comp"><span>倾倒赔偿</span><b data-comp-amount>− ¥${order.compensation || 0}</b></div>`;
  const vitRow = order.vitalityCost ? `<div class="row"><span>精力消耗</span><b>− ${order.vitalityCost}（剩 ${vitality}/100）</b></div>` : "";
  rewardDialog.innerHTML = `<div class="reward-content"><div class="reward-sparkles" aria-hidden="true">✦　 ·　 ✦<br>　✧　✦　✧</div><div class="reward-medal">¥</div><small>订单 #${String(order.id).padStart(3, "0")} · ${order.name}</small><h2>配送完成</h2><p>本单净收益</p><div class="reward-total">¥<span>0</span></div><div class="reward-details"><div class="row"><span>基础配送费</span><b>¥${order.fee}</b></div>${lateRow}${equipmentLevel >= 1 ? `<div class="row"><span>保温装备加成</span><b>已含 +20%</b></div>` : ""}${order.streakBonus > 0 ? `<div class="row"><span>连击加成 +${Math.round((order.streakMult - 1) * 100)}%</span><b>+ ¥${order.streakBonus}</b></div>` : ""}${order.tip ? `<div class="row"><span>准时小费</span><b>+ ¥${order.tip}</b></div>` : ""}${order.loadBonus ? `<div class="row"><span>装载奖励（铺箱 ${order.packScore}★）</span><b>+ ¥${order.loadBonus}</b></div>` : ""}<div class="row"><span>货物价值</span><b>¥${order.value}</b></div><div class="row"><span>最大倾角</span><b>${Math.round(order.maxTilt || 0)}°</b></div>${compRow}${vitRow}${order.compSaved ? `<div class="row" data-row="compsaved"><span>封顶免赔（−60%上限外）</span><b>已减免 ¥${order.compSaved}</b></div>` : ""}<div class="row" data-row="waive" hidden><span>🧾 免责卡抵扣</span><b data-waive-amount>+ ¥0</b></div><div class="row"><span>完成订单</span><b>+ 1 单</b></div></div><p class="reward-balance">收入已到账 · 当前余额 ¥${money.toFixed(0)}</p>${waivable > 0 ? `<button id="waive-reward" class="ld-waive-btn"${indemnityCards > 0 ? "" : " disabled"}>${indemnityCards > 0 ? `🧾 可使用 · 免去本单扣款 ¥${waivable}` : `🧾 免责卡不足 · 看广告领取`}</button>` : ""}<div class="reward-actions"><button id="claim-reward">收下奖励</button><button id="reward-again" type="button">再来一单</button></div></div>`;
  const claimRewardElement = rewardDialog.querySelector("#claim-reward");
  claimRewardElement.disabled = true;
  setTimeout(() => {
    if (claimRewardElement.isConnected) {
      claimRewardElement.disabled = false;
    }
  }, 450);
  rewardDialog.showModal();
  // M18：免责卡抵扣后需立即停止"净收益"数数动画并把总额设为最新值。
  const animToken = ++rewardAnimToken;
  const totalEl = rewardDialog.querySelector(".reward-total span");
  const T = performance.now();
  function e(l) {
    if (animToken !== rewardAnimToken) {
      return;
    }
    const s = Math.min((l - T) / 700, 1);
    totalEl.textContent = Math.round(fee * (1 - (1 - s) ** 3));
    if (s < 1 && rewardDialog.open) {
      requestAnimationFrame(e);
    }
  }
  requestAnimationFrame(e);
  const waiveBtn = rewardDialog.querySelector("#waive-reward");
  if (waiveBtn) {
    waiveBtn.onclick = () => {
      if (order.indemnity) {
        return;
      }
      const refund = Math.max(0, (order.fullGross || 0) - (order.grossFee ?? fee)) + (order.compensation || 0);
      if (refund <= 0) {
        return;
      }
      if (indemnityCards <= 0) {
        return toast("免责卡不足 · 看广告可领");
      }
      indemnityCards--;
      order.indemnity = true;
      order.netFee = (order.netFee ?? fee) + refund;
      order.compensation = 0;
      order.compSaved = 0;
      money += refund;
      rewardAnimToken++;
      totalEl.textContent = String(order.netFee);
      const lateAmt = rewardDialog.querySelector("[data-late-amount]");
      if (lateAmt) {
        lateAmt.textContent = "− ¥0（已免）";
      }
      const compAmt = rewardDialog.querySelector("[data-comp-amount]");
      if (compAmt) {
        compAmt.textContent = "− ¥0（已免）";
      }
      const waiveRow = rewardDialog.querySelector('[data-row="waive"]');
      if (waiveRow) {
        waiveRow.hidden = false;
        const b = waiveRow.querySelector("[data-waive-amount]");
        if (b) {
          b.textContent = `+ ¥${refund}`;
        }
      }
      const compSavedRow = rewardDialog.querySelector('[data-row="compsaved"]');
      if (compSavedRow) {
        compSavedRow.hidden = true;
      }
      const balance = rewardDialog.querySelector(".reward-balance");
      if (balance) {
        balance.textContent = `收入已到账 · 当前余额 ¥${money.toFixed(0)}`;
      }
      waiveBtn.disabled = true;
      waiveBtn.textContent = "✓ 已使用免责卡 · 本单扣款已免";
      renderAll();
      refreshIndemnityState();
      void submitLbScore(true);
      flushSave();
      toast(`🧾 免责卡已抵扣 +¥${refund}`);
    };
  }
  claimRewardElement.onclick = () => rewardDialog.close();
  // M40：结算后直接回大厅接下一单（先关结算再开大厅，避免层级冲突）
  const againBtn = rewardDialog.querySelector("#reward-again");
  if (againBtn) {
    againBtn.onclick = () => {
      rewardDialog.close();
      setTimeout(() => {
        renderAll();
        openDialog("orders");
      }, 60);
    };
  }
}
rewardDialog.addEventListener("close", () => {
  if (rewardShowing) {
    showNextReward();
  }
});
function toast(p) {
  qs("#toast").setAttribute("popover", "manual");
  qs("#toast").setAttribute("role", "status");
  qs("#toast").textContent = p;
  // M25：有模态弹窗时 toast 移到顶部，避免遮住大厅列表底部/结算按钮
  const modalOpen = !!document.querySelector("dialog[open]");
  qs("#toast").classList.toggle("toast--modal", modalOpen);
  qs("#toast").showPopover();
  qs("#toast").classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => {
    qs("#toast").classList.remove("show");
    qs("#toast").hidePopover();
  }, 1700);
}
// M25：弹窗来回开关时，仍在显示的 toast 需要即时切换顶部/底部位置。
// dialog 的 toggle 事件不冒泡，用捕获阶段监听。
document.addEventListener("toggle", (e) => {
  if (!(e.target instanceof HTMLDialogElement)) return;
  const t = qs("#toast");
  if (!t || !t.classList.contains("show")) return;
  t.classList.toggle("toast--modal", !!document.querySelector("dialog[open]"));
}, true);
// B15：存档 v3。新增 autoDispatch/stretchDay 与完整在途状态
// （订单/餐品刚体位姿/路线/骑手位置/以"剩余秒数"表示的截止时间），刷新不再丢单。
// deadline 存剩余额外秒数而非墙钟时间戳，配合 A3 的游戏时钟语义。
function buildSaveSnapshot() {
  return {
    saveVersion: 7, // M17：车辆表扩到 41 级；旧档按车辆名映射（v<6/v6 各有旧名表）
    money,
    level,
    equip: equipmentLevel,
    done,
    stamina,
    autoDispatch,
    streak,
    stretchDay: lastStretchDay,
    routeMode: lastRouteMode,
    gameSpeed,
    gameSec,
    indemnityCards,
    sfxOn,
    bgmOn,
    driveMode,
    tutorialDone,
    vitality,
    todayDone,
    todayEarned,
    todayGameDay,
    todayOnTime,
    todayClean,
    todayVitalitySpent,
    onboardStage,
    staminaMaxLv,
    staminaEffLv,
    dailyDay,
    dailyIncome,
    dailyTasks: dailyTasks.map((t) => ({ id: t.id, target: t.target, reward: t.reward, prog: t.prog, claimed: t.claimed })),
    repRecent,
    foodsDelivered,
    urgentDone,
    bundleDone,
    achClaimed,
    mapZoom,
    riderPos,
    travel: isTraveling,
    resting,
    route: route.map(w => ({
      x: w.x,
      y: w.y,
      pick: !!w.pick,
      oid: w.o ? w.o.id : null
    })),
    orders: activeOrders.map(o => ({
      id: o.id,
      k: o.k,
      name: o.name,
      fee: o.fee,
      value: o.value,
      tolerance: o.tolerance,
      a: o.a,
      b: o.b,
      picked: !!o.picked,
      deadlineLeft: o.deadlineSec != null ? o.deadlineSec - gameSec : null,
      deadlineTotal: o.deadlineTotal || null,
      maxTilt: o.maxTilt || 0,
      compensation: o.compensation || 0,
      items: o.items.map(i => ({
        k: i.k,
        locked: !!i.locked,
        box: i.box ? packBoxes.indexOf(i.box) : -1,
        maxTilt: i.maxTilt || 0,
        compensation: i.compensation || 0,
        pos: i.body ? { x: i.body.position.x, y: i.body.position.y } : null,
        angle: i.body ? i.body.angle : 0
      }))
    }))
  };
}
function saveGame() {
  const snapshot = buildSaveSnapshot();
  try {
    localStorage.setItem("delivery-save", JSON.stringify(snapshot));
  } catch (err) {
    // 本机存储不可用时仍继续尝试云写；只是本机缓存缺失
  }
  queueCloudSave();
}
// ── M14：云存档（Lamps 进度）——云为正式档，本机只是缓存 ──
let cloudReady = false;
let cloudLocalOnly = false;
// 是否确认过当前处于真实 Lamps 宿主（任一平台调用成功）。用于区分"真云读失败"和"预览环境没有宿主"。
let lampsHostConfirmed = false;
let cloudSaving = false;
let cloudSaveTimer = null;
let cloudSaveFailures = 0;
let cloudSavePaused = false;
let cloudPendingSnapshot = null;
let cloudLastSent = "";
function cloudHostAvailable() {
  const P = window.LampsPlatform;
  if (!P || typeof P.saveGameProgress !== "function" || typeof P.getGameProgress !== "function") {
    return false;
  }
  // M47：宿主可能把游戏以顶层页面打开，此时 window.parent === window，
  // 旧判断会让云存档完全不初始化。原生注入时由 lamps-boot.js 标记 __LAMPS_HOST_NATIVE__。
  return window.parent !== window || window.__LAMPS_HOST_NATIVE__ === true;
}
function queueCloudSave() {
  if (!cloudHostAvailable() || !cloudReady || cloudLocalOnly || cloudSavePaused || cloudSaving || cloudSaveTimer) {
    return;
  }
  // 机构约定：至少 3 秒合并一次，且单飞；发送时取最新快照
  cloudSaveTimer = setTimeout(async () => {
    cloudSaveTimer = null;
    if (cloudSaving) {
      queueCloudSave();
      return;
    }
    const snapshot = buildSaveSnapshot();
    const payload = JSON.stringify(snapshot);
    if (payload === cloudLastSent) {
      return;
    }
    cloudSaving = true;
    try {
      const res = await window.LampsPlatform.saveGameProgress(snapshot);
      if (res && res.ok) {
        lampsHostConfirmed = true;
      }
      if (res && res.ok && res.data) {
        cloudLastSent = payload;
        cloudSaveFailures = 0;
        cloudSavePaused = false;
      } else {
        // M47（按 lamps-game-progress 规范）：保存失败要展示 res.message、保留未保存内容，
        // 并暂停自动写；不得由定时器/队列自动重发，也不无限重试。等待玩家手动重试。
        cloudSavePaused = true;
        cloudSaveFailures += 1;
        cloudPendingSnapshot = snapshot;
        toast((res && res.message) || "云存档保存未写入 · 进度保留在本机");
      }
    } catch (err) {
      cloudSavePaused = true;
      cloudSaveFailures += 1;
      cloudPendingSnapshot = snapshot;
      toast("云存档保存失败 · 进度保留在本机");
    }
    cloudSaving = false;
  }, 3000);
}
// B12：renderAll 尾部原来每次结构性刷新都同步写 localStorage（装箱连环触发时是 IO 热点）。
// 改为 300ms 尾沿去抖 + gameLoop 每秒兜底 + 页面隐藏/卸载立即落盘。
let saveTimer = null;
let lastPersistSec = 0;
function scheduleSaveSoon() {
  if (saveTimer) {
    return;
  }
  saveTimer = setTimeout(() => {
    saveTimer = null;
    saveGame();
  }, 300);
}
function flushSave() {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  saveGame();
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    flushSave();
  }
});
window.addEventListener("pagehide", flushSave);
function rebuildPackBodies() {
  packWallBodies.forEach(P => Composite.remove(engine.world, P));
  packWallBodies = [];
  packBoxes = boxLayout();
  for (const box of packBoxes) {
    packWallBodies.push(Bodies.rectangle(box.x + box.w / 2, PACK.bottomWallCenterY, box.w + PACK.bottomWall, PACK.bottomWall, {
      isStatic: true
    }), Bodies.rectangle(box.x - PACK.sideWall / 2, box.y + box.h / 2, PACK.sideWall, box.h, {
      isStatic: true
    }), Bodies.rectangle(box.x + box.w + PACK.sideWall / 2, box.y + box.h / 2, PACK.sideWall, box.h, {
      isStatic: true
    }));
  }
  Composite.add(engine.world, packWallBodies);
}
function allItems() {
  return activeOrders.flatMap(p => p.items);
}
// ── M2 订单生成与定价（A6）──
// 原实现 orderSeq%5 轮换 + 固定费用：寿司容差360永不出险却拿标准费，是"只挑寿司"的
// 唯一理性解。现在：加权抽取 + 解锁门槛（新手先学便当/寿司/咖啡）+ 风险溢价定价
//（咖啡 1.35 / 汤面 1.5 倍，寿司 0.85 折买确定性），份数受当前车型几何槽位约束
//（从源头消灭 A2 类"永远装不完"的死局单）。
const FEED_WEIGHT = [0.22, 0.16, 0.15, 0.13, 0.15, 0.08, 0.06, 0.05];
const FEED_UNLOCK = [0, 0, 0, 4, 10, 6, 14, 8];
// 每种餐品的配送费溢价（与 FOODS 一一对应，扩表时必须同步，缺项用 1 兜底防 NaN）
const FEE_PREMIUM = [1, 0.85, 1.35, 1.5, 1.15, 1.25, 1.1, 1.3];
function feePremiumOf(k) {
  const v = FEE_PREMIUM[k];
  return Number.isFinite(v) ? v : 1;
}
// ── M4 轻机制：连击 / 高峰时段 / 准时小费 ──（lastGameHour 初值在 onHourChange 定义处）
// 三者都只在"生成/结算"两个点插逻辑，互相正交，不新增输入界面。
// M11b 时间平衡：放慢时钟到 1 现实秒 = 1 游戏分钟（1 游戏小时 = 60 秒，一天 24 分钟）。
// 一趟配送 ≈ 1.5 游戏小时、时限/倒计时统一按游戏时间显示，与 header 时钟同源。
const GAME_SECONDS_PER_HOUR = 60;
const GAME_MINUTES_PER_SEC = 60 / GAME_SECONDS_PER_HOUR; // 1
const RUSH_HOURS = [[11, 13], [17, 20]];
const RUSH_FEE_MULT = 1.3;
// M24：加急单——约 18% 概率出现，配送费 ×1.55、时限 ×0.65；过期不接会在刷新时被挤掉。
const URGENT_CHANCE = 0.18;
const URGENT_FEE_MULT = 1.55;
const URGENT_TIME_MULT = 0.65;
// M24：拼单——同店两单一起接，配送费略降（×0.92）但一趟送两单，考验容量与体力。
const BUNDLE_FEE_MULT = 0.92;
const RUSH_TIME_MULT = 0.9;
// M11：大厅单量上调（高峰期更多），配合时间系统让"什么时候接单"更有意义
const RUSH_OFFERS = 8;
const BASE_OFFERS = 6;
const STREAK_STEP = 0.06;
const STREAK_CAP = 5;
const TIP_RATE = 0.1;
function gameHour() {
  return (6 + Math.floor(gameSec / GAME_SECONDS_PER_HOUR)) % 24;
}
// M11：游戏时钟（与 gameHour / 高峰期同一时间源）；速度由 GAME_SECONDS_PER_HOUR 决定，24h 为一天
function gameClock() {
  const totalMin = 6 * 60 + Math.floor(gameSec * GAME_MINUTES_PER_SEC);
  return {
    day: 1 + Math.floor(totalMin / 1440),
    h: Math.floor(totalMin % 1440 / 60),
    m: totalMin % 60
  };
}
// 游戏时间展示：分钟数 → "N 分钟 / H 小时 M 分"
function fmtGameSpan(min) {
  min = Math.max(0, Math.round(min));
  if (min < 60) {
    return `${min} 分钟`;
  }
  const h = Math.floor(min / 60), m = min % 60;
  return m ? `${h} 小时 ${m} 分` : `${h} 小时`;
}
function gameMinutesOf(seconds) {
  return Math.ceil(seconds * GAME_MINUTES_PER_SEC);
}
function inRush(h = gameHour()) {
  return RUSH_HOURS.some(([a, b]) => h >= a && h <= b);
}
function streakMult() {
  return 1 + STREAK_STEP * Math.min(streak, STREAK_CAP);
}
function pickFoodKind() {
  const pool = [];
  for (let i = 0; i < FOODS.length; i++) {
    if (done >= FEED_UNLOCK[i] && canFitRects([{ w: FOODS[i].w, h: FOODS[i].h }])) {
      pool.push(i);
    }
  }
  if (!pool.length) {
    return 0;
  }
  const weights = pool.map(i => FEED_WEIGHT[i]);
  const total = weights.reduce((s, w) => s + w, 0);
  let r = Math.random() * total;
  for (let j = 0; j < pool.length; j++) {
    r -= weights[j];
    if (r <= 0) {
      return pool[j];
    }
  }
  return pool[pool.length - 1];
}
function maxItemCount(k) {
  for (let n = 3; n >= 2; n--) {
    if (canFitRects(Array.from({ length: n }, () => ({ w: FOODS[k].w, h: FOODS[k].h })))) {
      return n;
    }
  }
  return 1;
}
function createOrder(opts = {}) {
  orderSeq++;
  const k = opts.k != null ? opts.k : pickFoodKind();
  const food = FOODS[k];
  const length = opts.length || 1 + Math.floor(Math.random() * maxItemCount(k));
  const rush = inRush();
  // 加急单：开局前 3 单不出现，避免新手刚上手就被时限压死。
  const urgent = opts.urgent != null ? opts.urgent : done >= 3 && Math.random() < URGENT_CHANCE;
  const bundle = opts.bundleId != null;
  const bundleMult = bundle ? BUNDLE_FEE_MULT : 1;
  const feeBase = (20 + k * 5 + (length - 1) * 8) * feePremiumOf(k) * (rush ? RUSH_FEE_MULT : 1) * reputationFeeMult();
  return {
    items: Array.from({
      length
    }, () => ({
      k,
      food,
      value: food.value,
      tolerance: food.tolerance
    })),
    id: orderSeq,
    k,
    name: SHOPS[k],
    food,
    fee: Math.round(feeBase * (urgent ? URGENT_FEE_MULT : 1) * bundleMult),
    rush,
    urgent,
    bundleId: opts.bundleId != null ? opts.bundleId : null,
    bundleLabel: opts.bundleLabel || "",
    value: food.value * length,
    tolerance: food.tolerance,
    a: opts.a || {
      x: 120 + orderSeq % 9 * 180,
      y: 90 + orderSeq % 6 * 160
    },
    b: opts.b || {
      x: 120 + (orderSeq + 2) % 9 * 180,
      y: 90 + (orderSeq + 1) % 6 * 160
    }
  };
}
// 拼单：同店、同取餐点、两个不同送达点；共享 bundleId（取第一单 id）。
function createBundle() {
  const k = pickFoodKind();
  const base = (orderSeq + 1);
  const a = {
    x: 120 + base % 9 * 180,
    y: 90 + base % 6 * 160
  };
  const first = createOrder({ k, a, bundleId: base, bundleLabel: "拼单A" });
  const second = createOrder({
    k,
    a,
    bundleId: first.id,
    bundleLabel: "拼单B",
    b: {
      x: 120 + (first.id + 4) % 9 * 180,
      y: 90 + (first.id + 3) % 6 * 160
    }
  });
  first.bundleLabel = "拼单A";
  return [first, second];
}
// 刷新大厅：每补 4 次单、有 5 单经验后，约一半概率补一组拼单（两张同店单）。
let offersSinceBundle = 0;
function refillOffer() {
  availableOrders.push(createOrder());
  offersSinceBundle++;
  if (offersSinceBundle >= 4 && done >= 5 && Math.random() < 0.5) {
    offersSinceBundle = 0;
    availableOrders.pop();
    availableOrders.push(...createBundle());
  }
}
// ── 几何装箱可行性（A2 修复的核心）──
// 原实现只查 `Σ面积 ≤ 箱容积×0.72`：3 份家庭披萨（150 宽）在 Lv≤16 的箱宽/箱高下
// 数学上根本放不进（每箱最多 1 个），却能通过体积校验被接下，之后永远无法出发——整局报废。
// canFit 用轴对齐矩形装箱回溯（正放；侧放会触发倾覆赔偿，不作为可行解），
// 同时枚举"每件餐品进哪只箱"（≤2 箱 × ≤3+3 件，搜索空间很小，每帧调用也无压力）。
function packBoxFits(rects, bw, bh) {
  const placed = [];
  function free(r, x, y) {
    if (x + r.w > bw + 0.5 || y + r.h > bh + 0.5) {
      return false;
    }
    return placed.every(p => x >= p.x + p.w - 0.5 || p.x >= x + r.w - 0.5 || y >= p.y + p.h - 0.5 || p.y >= y + r.h - 0.5);
  }
  function rec(i) {
    if (i === rects.length) {
      return true;
    }
    const r = rects[i];
    const xs = [0, ...placed.map(p => p.x + p.w)];
    const ys = [0, ...placed.map(p => p.y + p.h)];
    for (const x of xs) {
      for (const y of ys) {
        if (free(r, x, y)) {
          placed.push({ ...r, x, y });
          if (rec(i + 1)) {
            return true;
          }
          placed.pop();
        }
      }
    }
    return false;
  }
  return rec(0);
}
function canFitRects(rects, boxes = boxLayout()) {
  const sorted = [...rects].sort((a, b) => b.w * b.h - a.w * a.h);
  if (sorted.some(r => r.w > Math.max(...boxes.map(b => b.w)) || r.h > Math.max(...boxes.map(b => b.h)))) {
    return false;
  }
  const load = boxes.map(() => []);
  function rec(i) {
    if (i === sorted.length) {
      return true;
    }
    for (let bi = 0; bi < load.length; bi++) {
      load[bi].push(sorted[i]);
      load[bi].sort((a, b) => b.w * b.h - a.w * a.h);
      if (packBoxFits(load[bi], boxes[bi].w, boxes[bi].h) && rec(i + 1)) {
        return true;
      }
      load[bi].pop();
    }
    return false;
  }
  return rec(0);
}
function itemRects(items = allItems()) {
  return items.map(i => ({ w: i.food.w, h: i.food.h }));
}
function canFitIncoming(order) {
  return canFitRects(itemRects().concat(order.items.map(i => ({ w: i.food.w, h: i.food.h }))));
}
rebuildPackBodies();
// B15：从 v3 存档恢复在途订单/刚体位姿/路线/骑手位置；先恢复再接新单，保证订单 id 不冲突。
function restoreSavedOrders() {
  const s = savedGame;
  if (!Array.isArray(s.orders) || !s.orders.length) {
    return;
  }
  for (const so of s.orders) {
    const food = FOODS[so.k] || FOODS[0];
    const o = {
      id: so.id,
      k: so.k,
      name: so.name,
      fee: so.fee,
      value: so.value,
      tolerance: so.tolerance,
      a: so.a,
      b: so.b,
      food,
      picked: !!so.picked,
      maxTilt: so.maxTilt || 0,
      compensation: so.compensation || 0,
      deadlineSec: so.deadlineLeft != null ? so.deadlineLeft : null,
      deadlineTotal: so.deadlineTotal || null,
      items: (so.items || []).map(si => {
        const it = {
          k: si.k,
          food,
          value: food.value,
          tolerance: food.tolerance,
          locked: !!si.locked,
          maxTilt: si.maxTilt || 0,
          compensation: si.compensation || 0
        };
        if (it.locked && si.box >= 0 && packBoxes[si.box]) {
          it.box = packBoxes[si.box];
        }
        if (si.pos) {
          it.body = si.k === 2 || si.k === 3 ? Bodies.trapezoid(si.pos.x, si.pos.y, food.w, food.h, 0.22, {
            restitution: 0.08,
            friction: 0.7
          }) : Bodies.rectangle(si.pos.x, si.pos.y, food.w, food.h, {
            restitution: 0.08,
            friction: 0.7
          });
          Body.setAngle(it.body, si.angle || 0);
          Body.setStatic(it.body, !it.locked);
          it.body.frictionAir = equipmentLevel >= 2 ? 0.02 : 0.01;
          Composite.add(engine.world, it.body);
        }
        return it;
      })
    };
    if (o.deadlineSec == null) {
      delete o.deadlineSec;
    }
    activeOrders.push(o);
  }
  orderSeq = Math.max(orderSeq, ...activeOrders.map(o => o.id || 0));
  if (s.riderPos && typeof s.riderPos.x === "number") {
    riderPos = { x: s.riderPos.x, y: s.riderPos.y };
  }
  resting = !!s.resting;
  // M6/M7：v3/v4 旧档的剩余时限按更慢移速标定，相对 16.7 倍速过于宽松——钳进"当前时限×0.6"。
  if ((s.saveVersion ?? 2) < 5) {
    for (const o of activeOrders) {
      if (o.deadlineSec != null) {
        o.deadlineSec = Math.max(30, Math.min(o.deadlineSec, timeLimitSeconds(o) * 0.6));
        o.deadlineTotal = o.deadlineSec;
      }
    }
  }
  if (Array.isArray(s.route) && s.route.length && s.travel) {
    route = s.route.map(w => {
      const point = { x: w.x, y: w.y };
      if (w.pick) {
        point.pick = true;
      }
      const owner = w.oid != null ? activeOrders.find(o => o.id === w.oid) : null;
      if (owner) {
        point.o = owner;
      }
      return point;
    });
    isTraveling = true;
  }
}
// 注意：restoreSavedOrders 必须等到 M7 状态 let 初始化之后调用（见文件底部）。
const WORLD_UNITS_PER_KM = 300;
// M6-A 节奏 + M7 再提速：SPEED_ARCADE=16.7 使 1× 档行程 ≈ 原版的 30%
// （步行单 ~1.5 分钟、电动车 ~25s、摩托 ~12s）；玩家还可用 1×/2×/3× 速度档进一步压缩真实时间。
// km 语义、体力/公里、时限公式都从 speedUnitsPerSec 派生，自动重标；表盘 kmh 保持标称。
const SPEED_ARCADE = 16.7;
function speedUnitsPerSec() {
  return VEHICLES[level].kmh * WORLD_UNITS_PER_KM * SPEED_ARCADE / 3600;
}
function staminaCostOfOrder(p) {
  return (Math.abs(riderPos.x - p.a.x) + Math.abs(riderPos.y - p.a.y) + Math.abs(p.a.x - p.b.x) + Math.abs(p.a.y - p.b.y)) / 300 * VEHICLES[level].staminaPerKm * staminaCostMult() * STAMINA_DRAIN_MULT;
}
function timeLimitSeconds(p) {
  const P = (b, T) => Math.abs(b.x - T.x) + Math.abs(b.y - T.y);
  // M41：时限原来「×1.2 + 150 秒」，而 1 实际秒 = 1 游戏分钟，固定 150 秒 = 2.5 小时，
  // 导致几乎所有单都显示 3 小时上下、超时毫无压力。现改为「路程时间 ×1.15 + 25 秒」
  // （约 20 分钟固定余量），步行 1.7km 约 1 小时 25 分，高速车约 35 分钟，超时才真正可感知。
  return Math.ceil((P(riderPos, p.a) + P(p.a, p.b)) / speedUnitsPerSec() * 1.15 + 25);
}
function packedVolume() {
  return allItems().reduce((acc, item) => acc + item.food.w * item.food.h, 0);
}
// 单张订单接单（内部用）：把计时器/高峰收紧/加急收紧一次性算好。
function acceptSingleOrder(P) {
  const urgentMult = P.urgent ? URGENT_TIME_MULT : 1;
  P.deadlineTotal = timeLimitSeconds(P) * (inRush() ? RUSH_TIME_MULT : 1) * urgentMult;
  P.deadlineSec = gameSec + P.deadlineTotal;
  activeOrders.push(P);
}
function acceptOrder(p) {
  let P = availableOrders.find(f => f.id === p);
  if (!P) {
    return;
  }
  // M42：精力见底时不能再接单——只能睡觉或看广告（精力是每日资源，不随时间恢复）
  if (vitality < 5) {
    return toast("精力见底了 · 点精力条睡觉恢复（或先送完手头订单）");
  }
  // M24：拼单——点击任一单同时接同组两单，容量按两单合计判定。
  const partners = P.bundleId != null
    ? availableOrders.filter(o => o.id === P.bundleId || o.bundleId === P.bundleId)
    : [P];
  const group = partners.length > 1 ? partners : [P];
  const extraRects = group.flatMap(o => o.items.map(i => ({ w: i.food.w, h: i.food.h })));
  if (!canFitRects(itemRects().concat(extraRects))) {
    return toast(group.length > 1 ? "拼单两单一起装不下，请先完成配送或升级运力" : "装不进现有配送箱（物理尺寸放不下），请先完成配送或升级运力");
  }
  group.forEach(acceptSingleOrder);
  availableOrders = availableOrders.filter(f => !group.includes(f));
  const isBundle = group.length > 1;
  if (isBundle) {
    availableOrders.push(...createBundle());
  } else {
    refillOffer();
  }
  previewOrder = null;
  const T = allItems().some(f => f.body && !f.locked);
  dispatchNext();
  if (typeof SFX !== "undefined") {
    if (P.urgent) SFX.urgent(); else SFX.accept();
  }
  toast(isBundle ? "已接拼单 · 两单同店取餐，顺路送达" : P.urgent ? "加急单已接 · 时限更紧，注意超时" : T ? "已接单，先装好当前餐品再前往取餐" : "接单成功");
  // M27：第一单引导——接单后提示"全自动"，避免新玩家找装货按钮
  tutorialAdvance("accept"); // M34：教程第 1 步完成
  if (onboardStage < 1) {
    showOnboardHint("已接单！餐品会自动装车、自动出发，你只要看地图等送达。", 1);
    onboardStage = 1;
    flushSave();
  }
  renderAll();
  // A10：接单成功不再自动弹地图抢焦点（原实现在大厅连续接单时被反复打断），
  // 配送按钮的 needs-attention 角标与 toast 已足够引导。到店仍自动开装箱面板（交互时刻）。
  flushSave();
}
// ── M10：免责卡（取代送达卡）──
// M30：改为"看广告获得"——每次完整看完激励视频 +3 张，不再花钱购买（不限次数）。
const INDEMNITY_PER_AD = 3;
const INDEMNITY_AD_SECONDS = 3;
let indemnityCards = Math.max(0, Math.round(savedGame.indemnityCards ?? 1));
let indemnityAdWatching = false;
// M7：游戏速度档（1×/2×/3×）——声明提前到使用它的 UI 块之前（TDZ）。
let gameSpeed = [1, 2, 3].includes(savedGame.gameSpeed) ? savedGame.gameSpeed : 1;
// M6-C/M6-B 决策参数（单一真源，verify/extract 引用同值）
const SMOOTH_SPEED = 0.85;
const SMOOTH_BUMP = 1.7;
// M33：行驶节奏——玩家可随时停/慢/常/快；速度与精力消耗联动，快 = 更费体力更颠。
const DRIVE_MODES = {
  stop: { label: "停", aria: "停车", speed: 0, stamina: 0 },
  slow: { label: "慢", aria: "慢速", speed: 0.65, stamina: 0.75 },
  normal: { label: "常", aria: "常速", speed: 1, stamina: 1 },
  fast: { label: "快", aria: "快速", speed: 1.45, stamina: 1.4 }
};
// M48：驾驶模式直接作用于配送箱颠簸——慢速冲量小，快速冲量更大。
// 频率由 applyBumps 按"实际行驶速度"累计距离，快慢档天然改变颠簸间隔。
const DRIVE_BUMP_IMPULSE = {
  stop: 1,
  slow: 0.72,
  normal: 1,
  fast: 1.38
};
const DRIVE_BUMP_INTERVAL = {
  stop: 1,
  slow: 1.3,
  normal: 1,
  fast: 0.8
};
let driveMode = DRIVE_MODES[savedGame.driveMode] ? savedGame.driveMode : "normal";
const PIGGY_FEE = 1.15;
const PIGGY_TIME = 1.35;
const LOAD_SCORE_GATE = 75;
const LOAD_BONUS_RATE = 0.05;
// 赔偿封顶（公平性）：倾倒赔偿最多吃掉本单毛收入的 60%，杜绝"送一单反而倒欠钱"
// （实测曾出现净结算 −¥32）。净收入地板 = 0.4×gross ≥ 0，天然非负。
const COMP_CAP = 0.6;
// M18：免责卡改为"结算时抵扣"——每次送达奖励弹窗内出现「可使用」按钮，
// 点击后免去本单因超时扣款与撒漏赔偿造成的损失；卡本身仍在底部弹窗查看/购买。
const indemnityDialog = document.createElement("dialog");
indemnityDialog.id = "dialog-indemnity";
indemnityDialog.setAttribute("aria-label", "免责卡");
indemnityDialog.innerHTML = `<div class="dialog-head"><h2>免责卡</h2><button aria-label="关闭免责卡" data-close>✕</button></div><div class="ld-card-content"><p>持有 <b id="indemnity-count">0</b> 张</p><small>每次配送<b>结算弹窗</b>内点击「可使用」，即可免去本单<b>超时扣款</b>与<b>撒漏赔偿</b>（每单最多用一张）。</small><button id="indemnity-ad">▶ 看广告 · 领 ${INDEMNITY_PER_AD} 张</button><small class="ld-card-note" id="indemnity-note"></small></div>`;
document.body.append(indemnityDialog);
indemnityDialog.querySelector("[data-close]").onclick = () => indemnityDialog.close();
indemnityDialog.onclick = e => {
  if (e.target === indemnityDialog) {
    indemnityDialog.close();
  }
};
indemnityDialog.addEventListener("cancel", e => {
  e.preventDefault();
  indemnityDialog.close();
});
const indemnityCountEl = indemnityDialog.querySelector("#indemnity-count");
const indemnityAdBtn = indemnityDialog.querySelector("#indemnity-ad");
const indemnityNoteEl = indemnityDialog.querySelector("#indemnity-note");
function refreshIndemnityState() {
  indemnityCountEl.textContent = String(indemnityCards);
  indemnityAdBtn.disabled = indemnityAdWatching;
  if (!indemnityAdWatching) {
    indemnityAdBtn.textContent = `▶ 看广告 · 领 ${INDEMNITY_PER_AD} 张`;
  }
  indemnityNoteEl.textContent = indemnityCards > 0
    ? `结算时如遇超时/撒漏扣款，可点「可使用」抵扣 · 看广告不限次数`
    : `暂无免责卡，看一段广告可领 ${INDEMNITY_PER_AD} 张`;
}
function finishIndemnityAd() {
  indemnityAdWatching = false;
  indemnityCards += INDEMNITY_PER_AD;
  renderAll();
  refreshIndemnityState();
  toast(`免责卡 +${INDEMNITY_PER_AD} · 持有 ${indemnityCards} 张`);
  flushSave();
}
qs("#indemnity").onclick = () => {
  refreshIndemnityState();
  openDialog("indemnity");
};
indemnityAdBtn.onclick = async () => {
  refreshIndemnityState();
  if (indemnityAdWatching) {
    return;
  }
  indemnityAdWatching = true;
  indemnityAdBtn.disabled = true;
  const G = window.LampsGame;
  const hosted = !!(G && typeof G.showRewardedVideo === "function" && window.parent !== window);
  if (!hosted) {
    // 本地预览：模拟 3 秒广告（与金币广告一致的降级路径）
    let left = INDEMNITY_AD_SECONDS;
    indemnityAdBtn.textContent = `广告播放中… ${left}`;
    const tick = setInterval(() => {
      left--;
      if (left > 0) {
        indemnityAdBtn.textContent = `广告播放中… ${left}`;
        return;
      }
      clearInterval(tick);
      finishIndemnityAd();
    }, 1000);
    return;
  }
  indemnityAdBtn.textContent = "广告播放中…";
  try {
    const res = await G.showRewardedVideo({ source: "indemnity_cards" });
    if (!res || !res.ok) {
      indemnityAdWatching = false;
      toast((res && res.message) || "观看视频失败，请重试");
      refreshIndemnityState();
      return;
    }
    finishIndemnityAd();
  } catch (err) {
    indemnityAdWatching = false;
    toast("观看视频失败，请重试");
    refreshIndemnityState();
  }
};
refreshIndemnityState();
// A2 救济层：接单已有 canFit 预判，但仍可能出现"到店后确实装不下"的边角情况
// （例如历史存档带入的死局单）。此时配送箱面板底部出现退还按钮，罚金 50% 配送费，
// 订单退还商家且不再回到大厅（防止重复误接）。正常玩家永远看不到这个按钮。
const returnButton = document.createElement("button");
returnButton.id = "return-order";
returnButton.hidden = true;
returnButton.textContent = "⚠ 装不下 · 退还商家（罚金 ¥）";
document.querySelector(".foot").append(returnButton);
function pickUnfitOrder() {
  const free = activeOrders.find(o => o.picked && o.items.every(i => !i.locked));
  if (free) {
    return free;
  }
  return [...activeOrders].sort((a, b) => a.items.filter(i => i.locked).length - b.items.filter(i => i.locked).length)[0] || null;
}
function returnOrder(order) {
  if (!order) {
    return;
  }
  order.items.forEach(i => {
    if (i.body) {
      Composite.remove(engine.world, i.body);
      i.body = null;
    }
  });
  activeOrders = activeOrders.filter(o => o !== order);
  if (previewOrder === order) {
    previewOrder = null;
  }
  const fine = Math.round(order.fee * 0.5);
  money = Math.max(0, money - fine);
  streak = 0; // 退单视同失约，连击清零
  renderAll();
  toast(`已退还「${order.name}」的订单，罚金 ¥${fine}`);
  dispatchNext();
}
returnButton.onclick = () => returnOrder(pickUnfitOrder());
// ── M4 UI 元素：高峰角标（配送弹窗标题栏）与连击徽章（状态行右侧）──
const rushBadge = document.createElement("span");
rushBadge.className = "ld-rush-badge";
rushBadge.textContent = "🔆 高峰期 · +30%";
rushBadge.hidden = true;
{
  // M9：高峰角标挂到常驻地图标题栏（原装箱弹窗头已移除）
  const meter = mapBar.querySelector(".stamina-meter");
  mapBar.insertBefore(rushBadge, meter);
}
const streakChip = document.createElement("span");
streakChip.className = "ld-chip ld-chip-streak";
streakChip.hidden = true;
// M7：速度档切换（1×/2×/3×）——纯时间压缩，玩法结构不变。
const speedSeg = document.createElement("span");
speedSeg.className = "ld-speed-seg";
speedSeg.setAttribute("role", "group");
speedSeg.setAttribute("aria-label", "游戏速度");
for (const sp of [1, 2, 3]) {
  const b = document.createElement("button");
  b.textContent = `${sp}×`;
  b.dataset.speed = sp;
  b.onclick = () => {
    gameSpeed = sp;
    updateSpeedSeg();
    flushSave();
  };
  speedSeg.append(b);
}
function updateSpeedSeg() {
  speedSeg.querySelectorAll("button").forEach(b => b.classList.toggle("on", +b.dataset.speed === gameSpeed));
}
// M33：行驶节奏（停/慢/常/快），与上面的 1×/2×/3× 时间压缩相互独立。
const driveSeg = document.createElement("span");
driveSeg.className = "ld-drive-seg";
driveSeg.setAttribute("role", "group");
driveSeg.setAttribute("aria-label", "行驶节奏");
for (const key of ["stop", "slow", "normal", "fast"]) {
  const m = DRIVE_MODES[key];
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = m.label;
  b.dataset.drive = key;
  b.setAttribute("aria-label", m.aria);
  b.onclick = () => {
    driveMode = key;
    updateDriveSeg();
    renderStamina();
    flushSave();
    if (key === "stop") toast("已停车 · 精力不再消耗，但时限仍在走");
  };
  driveSeg.append(b);
}
function updateDriveSeg() {
  driveSeg.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.drive === driveMode));
}
{
  const statusEl = document.querySelector("#status");
  if (statusEl && statusEl.parentElement) {
    statusEl.parentElement.append(streakChip, speedSeg, driveSeg);
  }
}
updateSpeedSeg();
updateDriveSeg();
function updateRushBadge() {
  rushBadge.hidden = !inRush();
}
function updateStreakChip() {
  const show = streak >= 2;
  streakChip.hidden = !show;
  if (show) {
    streakChip.textContent = `🔥 ${streak} 连击 · 下一单 +${Math.round(STREAK_STEP * Math.min(streak, STREAK_CAP) * 100)}%`;
  }
}
// 高峰时段切换：入峰补第 4 张单，出峰回收多余单（优先回收带 rush 标记的），只挂事件驱动不做每帧轮询。
let lastGameHour = -1;
function onHourChange() {
  if (inRush()) {
    while (availableOrders.length < RUSH_OFFERS) {
      refillOffer();
    }
    toast("高峰期开始：订单更多、配送费 +30%");
  } else {
    while (availableOrders.length > BASE_OFFERS) {
      const idx = availableOrders.findIndex(o => o.rush);
      availableOrders.splice(idx >= 0 ? idx : availableOrders.length - 1, 1);
    }
    if (previewOrder && !availableOrders.includes(previewOrder)) {
      previewOrder = null;
    }
  }
  updateRushBadge();
  renderAll();
}
function legPoints(p, P) {
  return [{
    x: P.x,
    y: p.y
  }, {
    ...P
  }];
}
function startPickupTravel() {
  if (isTraveling || allItems().some(P => P.body && !P.locked)) {
    return;
  }
  const p = activeOrders.find(P => !P.picked);
  if (p) {
    isTraveling = true;
    route = legPoints(riderPos, {
      ...p.a,
      pick: true,
      o: p
    });
    tripBumpMult = 1;
    tripSpeedMult = 1;
    resetTripEvents();
    renderAll();
  }
}
// ── M6-B 铺箱评分 ──
// 物理装箱以前只有"通过/不通过"。评分让"摆得好"直接变现：
// 重心低（55 分）+ 摆得正（45 分），按全车占用率整体加成（×0.85~1.10）。
// 出发时 ≥75 分 → 该单结算追加"装载奖励 +5% 配送费"。确定性计算，回放安全。
function packScoreOf(order) {
  let sum = 0;
  let n = 0;
  for (const it of order.items) {
    if (!it.body) {
      continue;
    }
    const box = it.box || packBoxes.find(b => it.body.position.x >= b.x && it.body.position.x <= b.x + b.w) || packBoxes[0];
    if (!box) {
      continue;
    }
    const low = Math.max(0, Math.min(1, (it.body.position.y - box.y) / box.h));
    const ang = Math.abs(Math.atan2(Math.sin(it.body.angle), Math.cos(it.body.angle))) * 180 / Math.PI;
    const tol = it.tolerance === 360 ? 90 : Math.max(30, it.tolerance);
    const upright = 1 - Math.min(1, ang / tol);
    sum += 55 * low + 45 * upright;
    n++;
  }
  if (!n) {
    return 0;
  }
  const v = VEHICLES[level];
  const cap = v.boxW * v.boxH * v.boxes;
  const occ = Math.min(1, packedVolume() / cap);
  const bonus = 0.85 + 0.25 * Math.min(1, occ / 0.72);
  return Math.round(Math.min(100, sum / n * bonus));
}
// ── M6-C 路线档位状态 ──
let lastRouteMode = savedGame.routeMode ?? "fast";
let tripBumpMult = 1;
let tripSpeedMult = 1;
// 送单路线规划（从 #go 点击处理抽出）。M6-C 起带路线档位：
// fast=现状；smooth=颠簸间隔×1.7、行进速度×0.85（汤面/咖啡保命线，吃时限富余）；
// piggyback=自动接下大厅首张可装单（fee×1.15、时限×1.35），其取餐点挂在配送路线末尾，
// 取消下一单的"空驶去取"段——把驾驶升维成规划，骑手依然全自动。
// 原实现的 p.findIndex(f => true) 恒为 0，是压缩残留，直接 shift 首个。
function startDeliveryTravel(mode) {
  if (isTraveling || !activeOrders.length) {
    return false;
  }
  if (allItems().some(b => !b.locked)) {
    return false;
  }
  mode = mode || lastRouteMode || "fast";
  previewOrder = null;
  isTraveling = true;
  let piggy = null;
  if (mode === "piggyback") {
    piggy = availableOrders.find(o => canFitIncoming(o)) || null;
    if (piggy) {
      piggy.fee = Math.round(piggy.fee * PIGGY_FEE);
      piggy.piggyback = true;
      piggy.deadlineTotal = Math.ceil(timeLimitSeconds(piggy) * PIGGY_TIME);
      piggy.deadlineSec = gameSec + piggy.deadlineTotal;
      activeOrders.push(piggy);
      availableOrders = availableOrders.filter(f => f !== piggy);
      refillOffer();
    } else {
      mode = "fast";
      toast("沿途没有可接的单，按最快路线出发");
    }
  }
  lastRouteMode = mode;
  tripSpeedMult = mode === "smooth" ? SMOOTH_SPEED : 1;
  tripBumpMult = mode === "smooth" ? SMOOTH_BUMP : 1;
  resetTripEvents();
  // M6-B：出发瞬间定档铺箱评分与装载奖励
  let scoreSum = 0;
  for (const o of activeOrders) {
    if (o === piggy) {
      o.packScore = 0;
      o.loadBonus = 0;
      continue;
    }
    o.packScore = packScoreOf(o);
    o.loadBonus = o.packScore >= LOAD_SCORE_GATE ? Math.round(o.fee * LOAD_BONUS_RATE) : 0;
    scoreSum += o.packScore;
  }
  const avgScore = Math.round(scoreSum / Math.max(1, activeOrders.length - (piggy ? 1 : 0)));
  const stops = activeOrders.filter(o => o.picked).map(b => ({
    ...b.b,
    pick: false,
    o: b
  }));
  route = [];
  let P = {
    ...riderPos
  };
  while (stops.length) {
    stops.sort((f, e) => Math.abs(f.x - P.x) + Math.abs(f.y - P.y) - (Math.abs(e.x - P.x) + Math.abs(e.y - P.y)));
    const T = stops.shift();
    route.push(...legPoints(P, T));
    P = T;
  }
  if (piggy) {
    route.push(...legPoints(P, {
      ...piggy.a,
      pick: true,
      o: piggy
    }));
  }
  renderAll();
  // M8：地图就在主屏中央，出发不再弹窗，玩家直接看到骑手在路上
  toast(mode === "smooth" ? `平稳路线：减少颠簸、放慢车速 · 铺箱 ${avgScore}★` : piggy ? `顺路接下 #${piggy.id}（配送费+15%）· 送完顺路取件` : `路线已规划，开始送达 · 铺箱 ${avgScore}★${avgScore >= 75 ? "（装载奖励已解锁）" : ""}`);
  return true;
}
// M6-C 出发选路卡：4 秒无操作默认最快；自动派单流程不弹卡（不打断）。
function askRouteMode(onPick) {
  const piggyAvail = availableOrders.some(o => canFitIncoming(o));
  const card = document.createElement("div");
  card.className = "ld-route-choice";
  const head = document.createElement("small");
  head.className = "ld-route-head";
  head.textContent = "选择配送路线";
  card.append(head);
  const mk = (mode, label, hint, disabled) => {
    const b = document.createElement("button");
    b.className = "ld-route-btn";
    if (mode === lastRouteMode) {
      b.classList.add("picked");
    }
    b.innerHTML = `<b>${label}</b><small>${hint}</small>`;
    if (disabled) {
      b.disabled = true;
    } else {
      b.onclick = () => {
        close();
        onPick(mode);
      };
    }
    return b;
  };
  card.append(mk("fast", "⚡ 最快", "标准路线·标准颠簸", false));
  card.append(mk("smooth", "🛡 平稳", "颠簸 −41% · 车速 −15%", false));
  card.append(mk("piggyback", "📦 顺路", piggyAvail ? "自动接下一单 +15%" : "暂无可拼单", !piggyAvail));
  const countEl = document.createElement("span");
  countEl.className = "ld-route-count";
  countEl.textContent = "4 秒后默认最快";
  card.append(countEl);
  mapShell.append(card);
  let leftMs = 4000;
  const iv = setInterval(() => {
    leftMs -= 500;
    countEl.textContent = leftMs > 0 ? `${Math.ceil(leftMs / 1000)} 秒后默认最快` : "已按最快出发";
    if (leftMs <= 0) {
      close();
      onPick("fast");
    }
  }, 500);
  function close() {
    clearInterval(iv);
    card.remove();
  }
}
// ── M6-D 路上随机事件 ──
// 用低频率、可一眼处置的选择/奖励填充自动行驶段。节奏 ~25 秒、同时至多一个；
// 施工=二选一（绕行保时间安全 / 硬闯省时但必吃一次颠簸），其余为即时事件（toast 不打断）。
// 全部走种子化 Math.random——replay 零漂移。
const EVENT_GAP_SEC = 25;
let nextEventAt = 12;
let rainUntil = -1;
let pendingEventCard = null;
let eventSuppressed = false; // 测试用：阶段1账目核对时关闭随机事件
// M39：降低事件频率——原 8~18 秒一次，一单动辄 3~6 次，太吵。
// 现在 26~46 秒一次，且单程（取餐一段/送达一段）最多 2 次；低精力时 ×1/1.6。
const TRIP_EVENT_CAP = 2;
let tripEventCount = 0;
function armNextEvent() {
  const gap = (26 + Math.random() * 20) / (energyLow() ? ENERGY_LOW_EVENT_MULT : 1);
  nextEventAt = gameSec + gap;
}
function resetTripEvents() {
  tripEventCount = 0;
  armNextEvent();
}
// M12：路上选择事件改为「暂停时间 + 模态弹窗」——不再在顶部浮卡，玩家必须二选一；
// 弹窗期间 tickFrame 不推进（时钟/体力/移动全部冻结），9 秒未选按安全选项自动处理。
let eventPaused = false;
let eventTimer = null;
let eventCountdownTimer = null;
const eventDialog = document.createElement("dialog");
eventDialog.id = "event-dialog";
eventDialog.setAttribute("aria-label", "路上事件");
document.body.append(eventDialog);
eventDialog.addEventListener("close", () => {
  if (eventTimer) {
    clearTimeout(eventTimer);
    eventTimer = null;
  }
  pendingEventCard = null;
  eventPaused = false;
});
eventDialog.addEventListener("cancel", e => {
  e.preventDefault(); // 不让 ESC 直接关掉，必须做选择或等超时
});
function closeEventCard() {
  clearEventTimers();
  eventChoice = null;
  pendingEventCard = null;
  eventPaused = false;
  if (eventDialog.open) {
    eventDialog.close();
  }
}
const EVENT_CHOICE_SECONDS = 9;
function showEventCard(title, leftLabel, leftFn, rightLabel, rightFn, timeoutFn) {
  closeEventCard();
  eventDialog.innerHTML = `<div class="dialog-head"><h2>路上事件</h2></div><div class="ld-event-body"><b class="ld-event-title"></b><div class="ld-event-actions"></div><div class="ld-event-countdown"><div class="ld-event-cd-bar"><i></i></div><small class="ld-event-note">时间已暂停 · <b id="event-cd">${EVENT_CHOICE_SECONDS}</b> 秒后自动选择推荐项</small></div></div>`;
  eventDialog.querySelector(".ld-event-title").textContent = title;
  const actions = eventDialog.querySelector(".ld-event-actions");
  const mk = (label, fn) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.onclick = () => {
      closeEventCard();
      fn();
    };
    return b;
  };
  actions.append(mk(leftLabel, leftFn), mk(rightLabel, rightFn));
  pendingEventCard = eventDialog;
  eventPaused = true;
  eventDialog.showModal();
  // M28：倒计时可视化——进度条 + 秒数，最后 3 秒变红；到时自动选安全项。
  // M44：切后台/退出时暂停倒计时，避免"人不在却自动选了"。
  const cdEl = eventDialog.querySelector("#event-cd");
  const barEl = eventDialog.querySelector(".ld-event-cd-bar i");
  const totalMs = EVENT_CHOICE_SECONDS * 1000;
  eventChoice = {
    totalMs,
    deadlineAt: performance.now() + totalMs,
    timeoutFn,
    cdEl,
    barEl
  };
  startEventCountdown();
}
let eventChoice = null; // 当前弹窗倒计时状态（可暂停）
function startEventCountdown() {
  if (!eventChoice || !pendingEventCard) return;
  const { totalMs, cdEl, barEl } = eventChoice;
  clearEventTimers();
  eventCountdownTimer = setInterval(() => {
    if (!eventChoice || pendingEventCard !== eventDialog) {
      clearEventTimers();
      return;
    }
    const left = Math.max(0, eventChoice.deadlineAt - performance.now());
    const sec = Math.ceil(left / 1000);
    if (cdEl) cdEl.textContent = String(sec);
    if (barEl) barEl.style.width = `${Math.max(0, left / totalMs * 100)}%`;
    const urgentNow = left <= 3000;
    if (cdEl) cdEl.classList.toggle("urgent", urgentNow);
    if (barEl) barEl.classList.toggle("urgent", urgentNow);
  }, 100);
  const remain = Math.max(0, eventChoice.deadlineAt - performance.now());
  eventTimer = setTimeout(() => {
    if (pendingEventCard === eventDialog && eventChoice) {
      const fn = eventChoice.timeoutFn;
      closeEventCard();
      fn();
    }
  }, remain);
}
function clearEventTimers() {
  if (eventTimer) {
    clearTimeout(eventTimer);
    eventTimer = null;
  }
  if (eventCountdownTimer) {
    clearInterval(eventCountdownTimer);
    eventCountdownTimer = null;
  }
}
// 页面隐藏 → 冻结倒计时（记录剩余时间）；恢复 → 从剩余时间继续，不会自动替玩家做选择。
function pauseEventChoice() {
  if (!eventChoice || !pendingEventCard) return;
  eventChoice.remainMs = Math.max(0, eventChoice.deadlineAt - performance.now());
  clearEventTimers();
}
function resumeEventChoice() {
  if (!eventChoice || !pendingEventCard) return;
  eventChoice.deadlineAt = performance.now() + (eventChoice.remainMs ?? eventChoice.totalMs);
  startEventCountdown();
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pauseEventChoice();
  else resumeEventChoice();
});
function detourRoute() {
  const t = route[0];
  if (!t) {
    return;
  }
  // M12b：绕行必须保持"横平竖直"——插入两点做一次侧移折线（纵段就横移、横段就纵移），
  // 原实现只改 x/y 之一，在第二段纵向路线上会连出斜穿地图的直线（视觉 bug）。
  const dx = t.x - riderPos.x, dy = t.y - riderPos.y;
  const off = (t.x < 900 ? 1 : -1) * 120;
  const clampX = x => Math.max(30, Math.min(1770, x));
  const clampY = y => Math.max(30, Math.min(1010, y));
  if (Math.abs(dx) >= Math.abs(dy)) {
    const y = clampY((dy >= 0 ? Math.max(riderPos.y, t.y) : Math.min(riderPos.y, t.y)) + off);
    route.unshift({ x: riderPos.x, y: y }, { x: t.x, y: y });
  } else {
    const x = clampX((dx >= 0 ? Math.max(riderPos.x, t.x) : Math.min(riderPos.x, t.x)) + off);
    route.unshift({ x: x, y: riderPos.y }, { x: x, y: t.y });
  }
  toast("🚧 已绕行，多花一段路程");
}
function forceBumpNow() {
  bumpAccumulator += bumpIntervalUnits();
  applyBumps(0);
  toast("🚧 硬闯颠簸段，注意货物倾倒！");
}
// M36：事件随机化辅助
// M41：事件结果必须真正落地——立即刷新 UI 并存档（否则刷新页面后效果丢失）。
function persistEventOutcome() {
  renderStamina();
  renderAll();
  flushSave();
}
function eventTimeCost(sec) {
  gameSec += sec;
  syncGameDayRollover();
  persistEventOutcome();
}
function eventExtendDeadline(sec) {
  for (const o of activeOrders) {
    if (o.picked) {
      o.deadlineSec += sec;
      o.deadlineTotal = (o.deadlineTotal || 0) + sec;
    }
  }
}
function eventEnergy(amount) {
  stamina = Math.max(0, Math.min(staminaMax(), stamina + amount));
  persistEventOutcome();
}
// 真·改地址：换一个送达点，并把当前路线尾段改到新地址（不是只加钱）
function rerouteToNewAddress() {
  const o = activeOrders.find((x) => x.picked) || activeOrders[0];
  if (!o) return;
  const oldB = { x: o.b.x, y: o.b.y };
  o.b = {
    x: 120 + ((o.id + 5) % 9) * 180,
    y: 90 + ((o.id + 3) % 6) * 160
  };
  if (o.b.x === oldB.x && o.b.y === oldB.y) {
    o.b.x = Math.min(1590, o.b.x + 360);
  }
  const idx = route.findIndex((w) => !w.pick && w.x === oldB.x && w.y === oldB.y);
  if (idx >= 0) {
    const from = idx > 0 ? { x: route[idx - 1].x, y: route[idx - 1].y } : { x: riderPos.x, y: riderPos.y };
    route = route.slice(0, idx).concat(legPoints(from, { ...o.b, pick: false, o }));
  } else if (isTraveling) {
    // 旧地址不在剩余路线里（可能刚出发）——从当前位置补一段到新地址
    route = route.concat(legPoints(route.length ? { x: route[route.length - 1].x, y: route[route.length - 1].y } : { x: riderPos.x, y: riderPos.y }, { ...o.b, pick: false, o }));
  }
}
// M36：丰富事件池——带取舍的 4 个新事件 + 原有施工/下雨/捎带/充电，加权抽取。
function rollRoadEvent() {
  const r = Math.random();
  const low = energyLow();
  // 低精力时事故类事件权重上移（施工/查车/电梯各 +5%）
  const boost = low ? 0.05 : 0;
  const table = [
    { id: "construct", w: 0.16 + boost },
    { id: "rain", w: 0.11 + boost },
    { id: "pickup", w: 0.10 },
    { id: "charge", w: 0.09 },
    { id: "elevator", w: 0.12 + boost },
    { id: "address", w: 0.12 },
    { id: "traffic", w: 0.14 + boost },
    { id: "peer", w: 0.16 }
  ];
  const total = table.reduce((s, x) => s + x.w, 0);
  let acc = r * total;
  let kind = "peer";
  for (const it of table) {
    if (acc < it.w) {
      kind = it.id;
      break;
    }
    acc -= it.w;
  }
  if (kind === "construct") {
    showEventCard("🚧 前方道路施工", "绕行（费时·安全）", detourRoute, "硬闯（省时·必颠一次）", forceBumpNow, detourRoute);
    return "construct";
  }
  if (kind === "rain") {
    rainUntil = gameSec + 30;
    toast("🌧 雨势变大：30 秒内颠簸更密更猛，注意控制节奏");
    return "rain";
  }
  if (kind === "pickup") {
    money += 8;
    renderAll();
    toast("📦 店铺请你捎带小件 · +¥8");
    return "bump";
  }
  if (kind === "charge") {
    eventEnergy(10);
    toast("🔋 店铺让你充了会儿电 · 体力 +10");
    return "charge";
  }
  if (kind === "elevator") {
    showEventCard(
      "🏢 电梯检修中",
      "等下一班（约 2 分钟）",
      () => { eventTimeCost(120); toast("🏢 等电梯耗掉 2 分钟，但货物稳稳当当"); },
      "爬楼梯（累一点）",
      () => { eventEnergy(-8); toast("🏢 爬楼送到 · 精力 −8"); },
      () => { eventTimeCost(120); toast("🏢 超时未选，默认等电梯"); }
    );
    return "elevator";
  }
  if (kind === "address") {
    showEventCard(
      "📱 顾客改了地址",
      "改送新地址（+¥15）",
      () => { money += 15; eventExtendDeadline(60); rerouteToNewAddress(); persistEventOutcome(); toast("📱 已改送新地址 · 补偿 ¥15，路线已更新"); },
      "协商取消（−¥6）",
      () => { money = Math.max(0, money - 6); eventTimeCost(30); toast("📱 协商取消 · 补偿 ¥6 给顾客"); },
      () => { money += 15; eventExtendDeadline(60); rerouteToNewAddress(); persistEventOutcome(); toast("📱 超时未选，默认改送新地址"); }
    );
    return "address";
  }
  if (kind === "traffic") {
    showEventCard(
      "🚦 路口查车",
      "等红灯（约 45 秒）",
      () => { eventTimeCost(45); toast("🚦 老实等红灯，安全通过"); },
      "抢行（罚 ¥10）",
      () => { money = Math.max(0, money - 10); forceBumpNow(); persistEventOutcome(); toast("🚦 抢行被罚 ¥10，还被路颠了一下"); },
      () => { eventTimeCost(45); toast("🚦 超时未选，默认等红灯"); }
    );
    return "traffic";
  }
  // peer：同行求助，帮一把换来口碑/小费
  showEventCard(
    "🤝 同行求助",
    "帮他捎一程（+¥6·体力 −5）",
    () => { money += 6; eventEnergy(-5); toast("🤝 帮同行捎了一程 · +¥6"); },
    "婉拒（保持自己的节奏）",
    () => { persistEventOutcome(); toast("🤝 你婉拒了同行，专心跑单"); },
    () => { persistEventOutcome(); toast("🤝 超时未选，继续赶路"); }
  );
  return "peer";
}
// A1：统一调度入口。修复"配送途中接的新单在路线走完后永远无人去取"的流程死锁——
// 所有状态变更点（接单/装箱锁定/路线走完/结算弹窗关闭）都收敛到这里判断下一步。
function dispatchNext() {
  if (isTraveling || resting || rewardShowing) {
    return;
  }
  if (allItems().some(i => i.body && !i.locked)) {
    return; // 有未装箱餐品：停在装箱环节，由玩家操作推进
  }
  if (activeOrders.some(o => !o.picked)) {
    startPickupTravel();
    return;
  }
  if (activeOrders.length) {
    // M10：全自动——装好就出发，固定走最快路线，不再等玩家点"去配送"
    startDeliveryTravel("fast");
    return;
  }
  if (autoDispatch) {
    const first = availableOrders.find(o => canFitIncoming(o));
    if (first) {
      acceptOrder(first.id);
    }
  }
}
function tiltText(p) {
  if (p.tolerance === 360) {
    return "密封 · 可任意旋转";
  }
  return `安全倾角 ±${p.tolerance}°`;
}
function stabilityPct() {
  return Math.min(95, 35 + level * 2.8 + (equipmentLevel >= 2 ? 15 : 0));
}
let bumpAccumulator = 0;
let bumpCount = 0;
let bumpFlashUntil = 0;
// A7：原实现固定 70 单位间隔 + 纯稳定度系数，装备2 后（稳定 95 + frictionAir 0.08）
// 约 18 级起颠簸物理上无法再翻倒，核心张力只活到前 10 级。
// 现在车速同时提高颠簸频率与冲量（越快越颠），稳定度只打六折生效，减震改为"冲量×0.55"。
function bumpIntervalUnits() {
  // M6-C smooth 档拉大间隔；M6-D 雨天缩短间隔。
  // M19：车速高时原来间隔会掉到 30 单位（高端车约 0.2 秒一次），冲量加大后会抖成筛子；
  // 给一个"至少行进 1.2 秒才再颠一次"的下限，保持"越快越颠"但节奏可感知。
  const speed = speedUnitsPerSec();
  // M48：驾驶模式调整颠簸间隔（快档更密、慢档更疏）；停车不产生颠簸。
  const driveInterval = DRIVE_BUMP_INTERVAL[driveMode] || 1;
  const base = Math.max(Math.max(30, 90 - speed * 4), speed * 1.2) * tripBumpMult * driveInterval;
  return gameSec < rainUntil ? base * 0.6 : base;
}
function applyBumps(p) {
  const interval = bumpIntervalUnits();
  // M48：按实际行驶速度累计（含驾驶模式），慢档颠簸间隔更长、快档更短。
  const driveSpeed = (DRIVE_MODES[driveMode] || DRIVE_MODES.normal).speed;
  if (!isTraveling || !route.length || (bumpAccumulator += speedUnitsPerSec() * tripSpeedMult * driveSpeed * p, bumpAccumulator < interval)) {
    return;
  }
  bumpAccumulator -= interval;
  bumpCount++;
  const P = 1 - stabilityPct() / 100 * 0.6;
  const rain = gameSec < rainUntil ? 1.25 : 1;
  const energyK = energyLow() ? 1.25 : 1; // M35：低精力颠簸更猛
  const driveK = DRIVE_BUMP_IMPULSE[driveMode] || 1; // M48：快档更颠、慢档更稳
  const k = P * Math.pow(VEHICLES[level].kmh / 20, 1.2) * (equipmentLevel >= 2 ? 0.55 : 1) * rain * energyK * driveK;
  const b = bumpCount % 2 ? 1 : -1;
  for (const T of allItems()) {
    if (!T.locked || !T.body) {
      continue;
    }
    const f = T.body;
    // M19：原冲量（0.0018/0.0045）只能让餐品倾斜 0.1°，玩家完全感知不到；整体放大 5 倍，
    // 并直接给一点角速度，保证每次颠簸都能看到箱内餐品明显晃动/倾斜。
    Body.applyForce(f, {
      x: f.position.x + b * T.food.w * 0.3,
      y: f.position.y
    }, {
      x: b * f.mass * 0.009 * k,
      y: -f.mass * 0.0225 * k
    });
    // 角速度冲量：配 10%/帧阻尼，单次 0.12×k；上限 ±0.06 rad/step（约 3.4°/步），
    // 小件餐品（汤面/咖啡）质量小、同样的角速度看起来更猛，这个上限保证每次颠簸 5–15°。
    const w = (f.angularVelocity || 0) + b * 0.12 * k;
    Body.setAngularVelocity(f, Math.max(-0.06, Math.min(0.06, w)));
  }
  bumpFlashUntil = performance.now() + 450;
  if (typeof SFX !== "undefined") SFX.bump();
  // M19：画面反馈——地图与装箱面板短促抖动（尊重系统"减少动态效果"）。
  if (!reducedMotion.matches) {
    for (const el of [mapShell, packingPanel]) {
      if (!el) {
        continue;
      }
      el.classList.remove("ld-bump-shake");
      void el.offsetWidth; // 重启动画
      el.classList.add("ld-bump-shake");
      clearTimeout(el._bumpShakeTimer);
      el._bumpShakeTimer = setTimeout(() => el.classList.remove("ld-bump-shake"), 360);
    }
  }
}
function updateTiltDamage(p) {
  // A7 归责公平：只在配送行进阶段记录倾角。原实现在装箱/拖拽阶段也累计 maxTilt
  // 且单调不减，"摆正餐品的瞬间"会被永久记账背锅。
  if (!p.locked || !p.body || !isTraveling) {
    return;
  }
  const P = Math.abs(Math.atan2(Math.sin(p.body.angle), Math.cos(p.body.angle))) * 180 / Math.PI;
  p.maxTilt = Math.max(p.maxTilt || 0, P);
  p.compensation = Math.round(p.value * (p.tolerance === 360 ? 0 : Math.min(1, Math.max(0, (p.maxTilt - p.tolerance) / (90 - p.tolerance)))));
  // M19b：把单件倾角实时聚合到订单，让大厅订单卡/结算在途中也能看到真实最大倾角
  // （原实现只在送达瞬间汇总一次，行驶中永远显示 0°）。
  const owner = activeOrders.find(o => o.items.includes(p));
  if (owner) {
    owner.maxTilt = Math.max(owner.maxTilt || 0, p.maxTilt);
    owner.compensation = owner.items.reduce((sum, it) => sum + (it.compensation || 0), 0);
  }
}
function packItemsInsideBoxes() {
  let p = false;
  for (const P of allItems()) {
    if (P.body && !P.locked && P !== draggingItem && isInsidePackBox(P)) {
      P.locked = true;
      P.packedAt = performance.now();
      updateTiltDamage(P);
      P.box = packBoxes.find(b => P.body.bounds.min.x >= b.x - 2 && P.body.bounds.max.x <= b.x + b.w + 2 && P.body.bounds.min.y >= b.y - 3);
      Body.setStatic(P.body, false);
      // A7：锁定瞬间抹掉残余角速度，避免"落箱滚半圈"直接记进倾角。
      Body.setAngularVelocity(P.body, 0);
      p = true;
    }
  }
  if (p) {
    if (typeof SFX !== "undefined") SFX.pack();
    tutorialAdvance("pack"); // M34：教程第 2 步完成
    // M27：第二段引导——装箱完成后告诉玩家接下来只需等待
    if (onboardStage < 2) {
      showOnboardHint("装好了！骑手会自动出发。看地图上的路线，等到达目的地结算。", 2);
      onboardStage = 2;
      flushSave();
    }
    toast("餐品已入箱");
    renderAll();
    // M10：锁定后统一交给调度（有未取单→继续取餐；全部取齐→自动出发送达）
    dispatchNext();
  }
}
function isInsidePackBox(p) {
  if (!p.body) {
    return false;
  }
  let bounds = p.body.bounds;
  return packBoxes.some(b => bounds.min.x >= b.x - 2 && bounds.max.x <= b.x + b.w + 2 && bounds.min.y >= b.y - 3 && bounds.max.y <= 385);
}
function riderArtHtml() {
  return renderRiderArt(level, equipmentLevel, VEHICLES[level].name);
}
// M40：金币滚动动画（显示值独立，避免每帧全量重写 DOM）
let moneyShown = money;
let moneyAnimUntil = 0;
function moneyText(n) {
  return n.toLocaleString("zh-CN", { maximumFractionDigits: 0 });
}
function setMoneyDisplay(target) {
  const el = qs("#money");
  if (!el) return;
  // M45：初始化时 moneyShown 已等于 money，若直接 return，#money 会一直是空文本
  // （金币药丸里只剩 ¥ 和 +，看不到数量）。首次渲染必须补写一次文本。
  if (target === moneyShown && el.textContent !== "") return;
  if (reducedMotion.matches || typeof requestAnimationFrame !== "function") {
    moneyShown = target;
    el.textContent = moneyText(target);
    return;
  }
  const from = moneyShown;
  const startedAt = performance.now();
  const token = (setMoneyDisplay.token = (setMoneyDisplay.token || 0) + 1);
  const tick = (now) => {
    if (token !== setMoneyDisplay.token) return;
    const t = Math.min(1, (now - startedAt) / 320);
    const val = Math.round(from + (target - from) * (1 - (1 - t) ** 3));
    el.textContent = moneyText(val);
    if (t < 1) {
      requestAnimationFrame(tick);
    } else {
      moneyShown = target;
      el.textContent = moneyText(target);
    }
  };
  requestAnimationFrame(tick);
}
function renderAll() {
  const v = VEHICLES[level];
  // 原"还需约 N 单"用拍脑袋的每单 ¥24 做分母，与实际单均早已脱节（B 类清单 21），改为大厅均值动态估。
  const avgFee = Math.max(12, Math.round(availableOrders.reduce((s, o) => s + o.fee, 0) / Math.max(1, availableOrders.length)));
  qs("#rider-art").innerHTML = `${riderArtHtml()}<div class="rider-name">青禾骑手 <span>Lv.${level + 1}</span></div><div class="rider-loadout"><b>${v.name}</b><span>时速 ${v.kmh} km/h · 稳定 ${stabilityPct()}% · ${v.boxes} 箱 · 声誉 ${"★".repeat(reputationStars())}${"☆".repeat(5 - reputationStars())}</span></div><div class="equipment-slots"><span class="${equipmentLevel >= 1 ? "owned" : ""}">${equipmentLevel >= 1 ? "✓" : "◇"} ${EQUIPMENT[0].name}</span><span class="${equipmentLevel >= 2 ? "owned" : ""}">${equipmentLevel >= 2 ? "✓" : "◇"} ${EQUIPMENT[1].name}</span></div>`;
  const next = VEHICLES[level + 1];
  qs("#rider-progress").innerHTML = next ? `<div class="row"><b>${level + 1}/${VEHICLES.length} · 下一站 ${next.name}</b><small>¥${money.toFixed(0)} / ${next.price}</small></div><progress max="${next.price}" value="${money}"></progress><small>速度提升 ${Math.round((next.kmh / v.kmh - 1) * 100)}% · 稳定 ${Math.min(95, 35 + (level + 1) * 2.8 + (equipmentLevel >= 2 ? 15 : 0)).toFixed(0)}% · ${next.boxes} 箱 · 按当前单均 ¥${avgFee} 还需约 ${Math.ceil(Math.max(0, next.price - money) / avgFee)} 单</small>` : "<b>专业骑手 · 座驾已满级</b>";
  qs("#packing-hint").textContent = isTraveling ? resting ? "体力不足 · 原地恢复中" : "骑手正在路上 · 取餐/装箱/送达全自动" : activeOrders.length ? "自动配送准备中…" : "点「接单大厅」接单 · 其余全自动";
  // M40：配送箱面板标题带实时状态（在途时显示剩余距离）
  const capEl = qs("#capacity");
  if (capEl) {
    let extra = ` / ${v.boxes} 箱 · ${v.name}`;
    if (isTraveling && route.length) {
      const legKm = (Math.abs(route[0].x - riderPos.x) + Math.abs(route[0].y - riderPos.y)) / 300;
      extra = ` / ${v.boxes} 箱 · ${v.name} · 距目标 ${legKm.toFixed(1)}km`;
    }
    if (capEl.textContent !== extra) capEl.textContent = extra;
  }
  // M8：左上角金币芯片自带 ¥ 图标，这里只放数字
  // M40：金币变化时做 320ms 滚动动画（只动显示值，不动真实 money）
  setMoneyDisplay(money);
  qs("#done").textContent = String(done).padStart(2, "0");
  // 原 L800 #vehicle 渲染位于 hidden 的 upgradePanel 内永远不可见、L801 #count 与 renderFrameUI 双写——均已删除，
  // 占用百分比并入 #count 唯一写者（renderFrameUI）。
  // M40：买不起时直接显示差额，减少玩家自己算
  const upBtn = qs("#up");
  if (next) {
    const diff = next.price - money;
    upBtn.textContent = diff > 0 ? `升级为${next.name}　差 ¥${diff}` : `升级为${next.name}　 ¥${next.price}`;
  } else {
    upBtn.textContent = "✓ 已达最高运力";
  }
  const eqBtn = qs("#equipment");
  if (equipmentLevel < 2) {
    const eq = EQUIPMENT[equipmentLevel];
    const diff = eq.price - money;
    eqBtn.textContent = `${eq.name} · ${eq.desc}　${diff > 0 ? `差 ¥${diff}` : `¥${eq.price}`}`;
  } else {
    eqBtn.textContent = "✓ 保温与减震已配齐";
  }
  // M31：可操作项红点提醒（能升级 / 能买装备 / 缺免责卡）
  setDot(qs("#up"), !!next && money >= next.price, "现在可以升级载具");
  setDot(qs("#equipment"), equipmentLevel < 2 && money >= EQUIPMENT[equipmentLevel].price, "现在可以购买装备");
  const indBtn = qs("#indemnity");
  if (indBtn) {
    indBtn.textContent = `🧾 免责卡 ×${indemnityCards}`;
    setDot(indBtn, indemnityCards === 0, "没有免责卡，可看广告领取");
  }
  // M21：顶栏职级/任务角标（完成数、可领取高亮）
  if (typeof renderDailyUI === "function") {
    renderDailyUI();
  }
  if (typeof renderTrainUI === "function") {
    renderTrainUI();
  }
  updateStreakChip();
  // M24：把拼单两单合成一张大厅卡片；加急单加高亮标签。
  const offerGroups = [];
  const groupedIds = new Set();
  for (const P of availableOrders) {
    if (groupedIds.has(P.id)) continue;
    if (P.bundleId != null) {
      const partners = availableOrders.filter(o => o.id === P.bundleId || o.bundleId === P.bundleId);
      partners.forEach(o => groupedIds.add(o.id));
      offerGroups.push(partners);
    } else {
      groupedIds.add(P.id);
      offerGroups.push([P]);
    }
  }
  // M40：推荐排序——装得下优先，其次按「配送费 / 体力消耗」性价比，加急单额外加权。
  const groupMeta = offerGroups.map((group) => {
    const P = group[0];
    const allRects = group.flatMap(o => o.items.map(i => ({ w: i.food.w, h: i.food.h })));
    const fits = canFitRects(itemRects().concat(allRects));
    const fee = group.reduce((s, o) => s + o.fee, 0);
    const cost = group.reduce((s, o) => s + staminaCostOfOrder(o), 0);
    const canDo = fits && cost <= stamina; // 当前体力够跑完
    const ratio = fee / Math.max(1, cost);
    const score = (fits ? 1000 : 0) + (canDo ? 200 : 0) + (P.urgent ? 120 : 0) + ratio * 10;
    return { group, P, fits, fee, cost, score };
  }).sort((a, b) => b.score - a.score);
  qs("#orders").innerHTML = groupMeta.map(({ group, P, fits, fee, cost }, gi) => {
    const bundle = group.length > 1;
    const count = group.reduce((s, o) => s + o.items.length, 0);
    const value = group.reduce((s, o) => s + o.value, 0);
    const limit = timeLimitSeconds(P) * (inRush() ? RUSH_TIME_MULT : 1) * (P.urgent ? URGENT_TIME_MULT : 1);
    const shortTime = limit <= 200;
    const tags = `${P.urgent ? ' <span class="ld-urgent-tag">🔥加急 +55%</span>' : ""}${P.rush ? ' <span class="ld-rush-tag">高峰+30%</span>' : ""}${bundle ? ' <span class="ld-bundle-tag">拼单 ×2</span>' : ""}${gi === 0 && fits ? ' <span class="ld-reco-tag">推荐</span>' : ""}`;
    return `<div class="order${P.urgent ? " urgent" : ""}${bundle ? " bundle" : ""}${fits ? "" : " unfit"}${shortTime ? " tight" : ""}" data-preview="${P.id}" tabindex="0" role="button" aria-label="接下${bundle ? "拼单" : P.name}的订单"><div class="row"><small>#${String(P.id).padStart(3, "0")} · ${P.food.name} ×${count}${tags}</small><div class="order-cost"><span class="price${fee >= 60 ? " big" : ""}">¥${fee}</span><span class="ld-fit ${fits ? "" : "ld-fit--no"}">${fits ? "✓ 装得下" : "需更大车辆"}</span><span class="stamina-cost">⚡ 预计耗体力 ${cost.toFixed(1)}</span></div></div>` +
      `<h3>${P.name}${bundle ? " · 两个地址" : ""}</h3><p>取 ${P.name} → 送 ${group.map(o => DESTINATIONS[o.id % 4]).join(" / ")}</p><div class="row"><small>全程约 ${(group.reduce((s, o) => s + (Math.abs(riderPos.x - o.a.x) + Math.abs(riderPos.y - o.a.y) + Math.abs(o.a.x - o.b.x) + Math.abs(o.a.y - o.b.y)) / 300, 0)).toFixed(1)} km · <b class="${shortTime ? "time-tight" : "time-normal"}">预计 ${fmtGameSpan(gameMinutesOf(limit))} 时限</b> · 货值 ¥${value} · ${tiltText(P)}</small><span class="preview-link">${bundle ? "接拼单" : "接单"} →</span></div></div>`;
  }).join("");
  document.querySelectorAll("[data-preview]").forEach(P => {
    const b = () => {
      // M10：大厅里点单即接单——接单后取餐/装箱/送达全自动，无需二次确认
      document.querySelector("#dialog-orders")?.close();
      followRider = true;
      acceptOrder(+P.dataset.preview);
    };
    P.onclick = b;
    P.onkeydown = T => {
      if (T.target === P && (T.key === "Enter" || T.key === " ")) {
        T.preventDefault();
        b();
      }
    };
  });
  scheduleSaveSoon();
}
qs("#auto").checked = autoDispatch;
qs("#auto").onchange = p => {
  autoDispatch = p.target.checked;
  if (autoDispatch) {
    dispatchNext();
  }
  scheduleSaveSoon();
};
qs("#up").onclick = () => {
  if (activeOrders.length || isTraveling) {
    return toast("请先完成当前订单再升级");
  }
  const next = VEHICLES[level + 1];
  if (next) {
    if (money < next.price) {
      return toast("收入不足，多送几单就能升级");
    }
    level++;
    money -= VEHICLES[level].price;
    rebuildPackBodies();
    renderAll();
    toast("升级成功，运力提升！");
  }
};
qs("#equipment").onclick = () => {
  const eq = EQUIPMENT[equipmentLevel];
  if (eq) {
    if (money < eq.price) {
      return toast("收入不足");
    }
    money -= eq.price;
    equipmentLevel++;
    engine.gravity.y = 0.6;
    allItems().forEach(P => {
      if (P.body) {
        P.body.frictionAir = equipmentLevel >= 2 ? 0.02 : 0.01;
      }
    });
    if (equipmentLevel === 2) {
      toast("减震已校准：行进颠簸冲量降低 45%");
    }
    renderAll();
    toast("装备已安装");
  }
};
let dragConstraint = null;
function boxForPointX(x) {
  return packBoxes.find(b => x >= b.x && x <= b.x + b.w) || null;
}
function clampItemToBox(p) {
  if (!p.locked || !p.body) {
    return;
  }
  // A9：兑现"可在箱内调整"——归属箱按物品中心实时重解析，跨箱拖动会自动换箱吸附，
  // 不再像原实现那样永远拽回装箱瞬间绑定的那只格。
  const current = boxForPointX(p.body.position.x);
  if (current) {
    p.box = current;
  }
  if (!p.box) {
    return;
  }
  const {
    body,
    box
  } = p;
  let T = 0;
  let f = 0;
  if (body.bounds.min.x < box.x) {
    T = box.x - body.bounds.min.x;
  } else if (body.bounds.max.x > box.x + box.w) {
    T = box.x + box.w - body.bounds.max.x;
  }
  if (body.bounds.min.y < box.y) {
    f = box.y - body.bounds.min.y;
  } else if (body.bounds.max.y > PACK.floorY) {
    f = PACK.floorY - body.bounds.max.y;
  }
  if (T || f) {
    Body.translate(body, {
      x: T,
      y: f
    });
    Body.setVelocity(body, {
      x: T ? 0 : body.velocity.x,
      y: f ? 0 : body.velocity.y
    });
  }
}
function packPointerPos(p) {
  let P = packCanvas.getBoundingClientRect();
  return {
    x: (p.clientX - P.left) * packWidth() / P.width,
    y: (p.clientY - P.top) * 400 / P.height
  };
}
function clampDragTarget(p, P) {
  if (!p.locked) {
    return P;
  }
  // A9：锁定件拖动范围放宽为"所有格的并集 + 底板"，跨箱调整手不再被弹回。
  const body = p.body;
  const f = (body.bounds.max.x - body.bounds.min.x) / 2;
  const e = (body.bounds.max.y - body.bounds.min.y) / 2;
  const first = packBoxes[0];
  const last = packBoxes[packBoxes.length - 1];
  return {
    x: Math.max(first.x + f, Math.min(last.x + last.w - f, P.x)),
    y: Math.max(first.y + e, Math.min(PACK.floorY - e, P.y))
  };
}
function endDrag() {
  if (dragConstraint) {
    Composite.remove(engine.world, dragConstraint);
    dragConstraint = null;
  }
  if (draggingItem) {
    Body.setStatic(draggingItem.body, false);
    clampItemToBox(draggingItem);
    draggingItem = null;
  }
  packItemsInsideBoxes();
}
// M10：装箱全自动，配送箱不再接受手动拖拽（拖拽约束/钳制逻辑仅保留给内部锁定校准）。
qs("#continue-orders").onclick = () => openDialog("orders");
let wasFollowingRider = false;
let lastFrameTime = performance.now();
// M3：确定性回放支持（tools/replay.cjs）。pause() 停掉 rAF 链，step(n) 用固定 dt 手动推进，
// 配合页面注入的种子化 Math.random，实现完全确定的行为复现。
let loopPaused = false;
let manualStep = false; // step() 手动推进期间允许 gameLoop 在暂停态运行
let rafHandle = 0;
let stepClock = 0;
let suppressRender = false;
// M7：gameSpeed 声明在送达卡区块（TDZ 顺序）。tickFrame = 单逻辑帧全部状态推进，
// gameLoop 每真实帧调用 gameSpeed 次——移动/物理/体力/游戏钟/高峰钟同步压缩，玩法不变。
function tickFrame(P) {
  gameSec += P;
  syncGameDayRollover(); // M35：跨过 06:00 自动清零当日统计
  const hourNow = gameHour();
  if (hourNow !== lastGameHour) {
    lastGameHour = hourNow;
    onHourChange();
  }
  // M6-D/M39：行进中的低频事件（同时至多一个）；每段路程最多 TRIP_EVENT_CAP 次。
  if (!eventSuppressed && isTraveling && !resting && !rewardShowing && !pendingEventCard && gameSec >= nextEventAt) {
    if (tripEventCount < TRIP_EVENT_CAP) {
      tripEventCount++;
      rollRoadEvent();
      armNextEvent();
    } else {
      // 本段事件额度用完：把下次事件推到很远的将来，避免每帧重复判定
      nextEventAt = gameSec + 9999;
    }
  }
  // A4：移动中体力不恢复；休息态快恢复至 20 点自动续行。
  if (resting) {
    stamina = Math.min(staminaMax(), stamina + REST_REGEN_PER_SEC * P);
    if (stamina >= REST_RESUME_STAMINA) {
      resting = false;
    }
  } else if ((DRIVE_MODES[driveMode] || DRIVE_MODES.normal).speed === 0) {
    // M35：精力不再随时间白给——只有"停车原地休息"才小幅恢复（明确的时间换精力）。
    stamina = Math.min(staminaMax(), stamina + STAMINA_REGEN_PER_SEC * P);
  }
  if (gameSec - lastPersistSec >= 1) {
    lastPersistSec = gameSec;
    scheduleSaveSoon();
  }
  Engine.update(engine, Math.min(P * 1000, 16));
  allItems().forEach((T, f) => {
    if (T.body) {
      if (T.locked) {
        // M19c：角速度阻尼——matter 的 frictionAir 只作用在线速度，角速度没有摩擦会持续累积，
        // 长单/高速下餐品会整块翻过去（实测最大倾角 142°）。锁定件每帧衰减 10%。
        Body.setAngularVelocity(T.body, (T.body.angularVelocity || 0) * 0.9);
        updateTiltDamage(T);
        clampItemToBox(T);
        return;
      }
      if (T.body.position.y > 430 || T.body.position.x < 0 || T.body.position.x > 900) {
        Body.setStatic(T.body, true);
        Body.setPosition(T.body, {
          x: packCenterX(),
          y: 70 + Math.floor(f / 4) * 65
        });
        Body.setAngle(T.body, 0);
      }
    }
  });
  packItemsInsideBoxes();
  const b = !!(isTraveling && !resting && route.length);
  if (b && !wasFollowingRider) {
    followRider = true;
    centerMapOn(riderPos);
  }
  wasFollowingRider = b;
  if (isTraveling && !resting && route.length) {
    let T = route[0];
    let f = T.x - riderPos.x;
    let e = T.y - riderPos.y;
    let l = Math.hypot(f, e);
    // M33：行驶节奏与 smooth 档共同决定实际速度；停车速度 0、不耗体力。
    const drive = DRIVE_MODES[driveMode] || DRIVE_MODES.normal;
    let s = speedUnitsPerSec() * tripSpeedMult * drive.speed;
    const v = VEHICLES[level];
    const staminaReach = drive.speed > 0 ? stamina / v.staminaPerKm * 300 : 0;
    const d = Math.min(s * P, staminaReach, l);
    if (l > 0 && d > 0) {
      riderHeading = Math.atan2(e, f);
    }
    if (drive.speed > 0) {
      // M37：体力消耗整体 ×0.62，长单不再两单见底（精力另算，由睡眠恢复）
      stamina = Math.max(0, stamina - d / 300 * v.staminaPerKm * staminaCostMult() * drive.stamina * STAMINA_DRAIN_MULT);
      applyBumps(d / s);
    }
    if (stamina <= 0.000001) {
      stamina = 0;
      resting = true;
      toast("精力耗尽，正在原地打盹恢复");
    }
    if (l <= d) {
      riderPos = {
        x: T.x,
        y: T.y
      };
      route.shift();
      processArrival(T);
      if (!route.length) {
        finishRoute();
      }
    } else {
      riderPos.x += f / l * d;
      riderPos.y += e / l * d;
    }
  }
  wasFollowingRider = !!(isTraveling && !resting && route.length);
}
// 到点事件处理：取餐点→出餐并自动装箱出发；送达点→完整结算。
// M10：全自动——到店后按箱位自动落位并锁定，随即走"最快"路线前往送达点。
function placeAutoItem(it, cx, cy, box) {
  Body.setPosition(it.body, {
    x: cx,
    y: cy
  });
  Body.setAngle(it.body, 0);
  Body.setVelocity(it.body, {
    x: 0,
    y: 0
  });
  Body.setAngularVelocity(it.body, 0);
  Body.setStatic(it.body, false);
  it.locked = true;
  it.packedAt = performance.now();
  it.box = box;
  updateTiltDamage(it);
}
// 货架式自动装箱：从箱底往上、左到右，每件一次落位；高度降序先放大餐盒。
function autoPackOrder(order) {
  const pad = 6;
  const items = order.items.filter(c => c.body).slice().sort((a, b) => b.food.h - a.food.h || b.food.w - a.food.w);
  const slots = packBoxes.map(b => ({
    box: b,
    rows: []
  }));
  for (const it of items) {
    let placed = false;
    for (const slot of slots) {
      const b = slot.box;
      for (const row of slot.rows) {
        if (row.used + it.food.w + pad <= b.w) {
          const cx = b.x + row.used + it.food.w / 2;
          const cy = PACK.floorY - row.base - it.food.h / 2;
          placeAutoItem(it, cx, cy, b);
          row.used += it.food.w + pad;
          placed = true;
          break;
        }
      }
      if (placed) {
        break;
      }
      const base = slot.rows.reduce((s, r) => s + r.h + 2, 0);
      if (base + it.food.h + pad <= b.h) {
        const row = {
          base,
          used: pad,
          h: it.food.h
        };
        const cx = b.x + row.used + it.food.w / 2;
        const cy = PACK.floorY - base - it.food.h / 2;
        placeAutoItem(it, cx, cy, b);
        row.used += it.food.w + pad;
        slot.rows.push(row);
        placed = true;
        break;
      }
    }
    if (!placed) {
      // 兜底：canFit 预判理应拦下；放箱子上方让物理落位（保持未锁定，等玩家/下一轮）
      Body.setPosition(it.body, {
        x: packCenterX(),
        y: 80
      });
    }
  }
}
function processArrival(T) {
  if (!T.o) {
    return;
  }
  if (T.pick) {
    T.o.picked = true;
    T.o.items.forEach((c, o) => {
      c.appearedAt = performance.now();
      c.body = c.k === 2 || c.k === 3 ? Bodies.trapezoid(packCenterX() + (o - (T.o.items.length - 1) / 2) * 80, 65 + o * 42, c.food.w, c.food.h, 0.22, {
        restitution: 0.08,
        friction: 0.7
      }) : Bodies.rectangle(packCenterX() + (o - (T.o.items.length - 1) / 2) * 80, 65 + o * 42, c.food.w, c.food.h, {
        restitution: 0.08,
        friction: 0.7
      });
      c.body.frictionAir = equipmentLevel >= 2 ? 0.02 : 0.01;
      Body.setStatic(c.body, true);
      Composite.add(engine.world, c.body);
    });
    autoPackOrder(T.o);
    focusPacking();
    requestAnimationFrame(() => animatePickupFlight(T.o));
    toast(`已到店：${T.o.name}，自动装车，出发送达`);
    dispatchNext();
  } else {
    T.o.items.forEach(updateTiltDamage);
    const compRaw = T.o.items.reduce((acc, item) => acc + (item.compensation || 0), 0);
    T.o.maxTilt = Math.max(...T.o.items.map(o => o.maxTilt || 0));
    // A3：超时真生效——每超 1 分钟扣 4% 配送费，封顶 75%。
    // M4：准时+零赔偿 → 连击加成（+6%/连击，封顶+30%，本单按上一连击数计）；
    //     且倾角低于容差一半再给货值 10% 的准时小费。迟到或破损清零连击。
    const lateSec = (T.o.deadlineSec ?? gameSec) - gameSec;
    const lateRealMin = lateSec < 0 ? -lateSec / 60 : 0;
    T.o.lateRealMin = lateRealMin;
    // M11b：lateMin 改为"游戏分钟"用于展示（与时钟同源）；扣款公式仍按现实分钟，经济手感不变
    T.o.lateMin = Math.ceil(lateSec < 0 ? -lateSec * GAME_MINUTES_PER_SEC : 0);
    // M18：免责卡不再在途中使用，改为结算弹窗内一次性抵扣（记录原始毛收入用于退款计算）。
    T.o.indemnity = false;
    const lateFactor = Math.max(0.25, 1 - 0.04 * lateRealMin);
    const base = T.o.fee * lateFactor * (equipmentLevel >= 1 ? 1.2 : 1);
    T.o.streakMult = streakMult();
    const gross = Math.round(base * T.o.streakMult);
    T.o.streakBonus = gross - Math.round(base);
    // 若本单用免责卡：毛收入按不扣超时计算（退款 = fullGross − gross + 赔偿）。
    T.o.fullGross = Math.round(T.o.fee * (equipmentLevel >= 1 ? 1.2 : 1) * T.o.streakMult);
    // 公平性：赔偿封顶毛收入 60%，并记录"封顶免赔额"透明化；净收入恒 ≥ 0.4×gross ≥ 0。
    T.o.compensation = Math.min(compRaw, Math.round(gross * COMP_CAP));
    T.o.compSaved = compRaw - T.o.compensation;
    const clean = T.o.lateMin === 0 && compRaw === 0;
    T.o.tip = clean && T.o.maxTilt < T.o.tolerance * 0.5 ? Math.round(T.o.value * TIP_RATE) : 0;
    const c = gross - T.o.compensation + T.o.tip + (T.o.loadBonus || 0);
    T.o.grossFee = gross;
    T.o.netFee = c;
    streak = clean ? streak + 1 : 0;
    money += c;
    done++;
    // M42：配送消耗「精力」——按全程距离与难度计算，结算时一次性扣除（精力只靠睡觉恢复）。
    {
      const km = (Math.abs(T.o.a.x - T.o.b.x) + Math.abs(T.o.a.y - T.o.b.y)) / 300;
      const before = vitality;
      vitality = Math.max(0, vitality - Math.round(3 + km * 1.1 + (T.o.urgent ? 3 : 0) + (T.o.bundleId != null ? 2 : 0) + ((T.o.lateMin || 0) > 0 ? 2 : 0)));
      T.o.vitalityCost = before - vitality;
      T.o.vitalityBefore = before;
      recordReputation(clean);
    }
    recordDailyProgress(T.o, c); // M21：每日任务进度（完成/准时/零破损/收入/连击/寿司）
    todayDone++;
    todayEarned += Math.max(0, c);
    if ((T.o.lateMin || 0) === 0) todayOnTime++;
    if ((T.o.lateMin || 0) === 0 && (T.o.compensation || 0) === 0) todayClean++;
    todayVitalitySpent += T.o.vitalityCost || 0;
    if (typeof SFX !== "undefined") SFX.coin(); // M26：到账提示音
    tutorialAdvance("settle"); // M34：教程第 3 步完成
    // M27：第三段引导——首次结算后说明收益来源
    if (onboardStage < 3) {
      onboardStage = 3;
      setTimeout(() => {
        onboardHintText.textContent = "收益到账！准时不破损有小费和连击加成，攒钱升级更快的车。";
        onboardHint.hidden = false;
        clearTimeout(onboardHint.t);
        onboardHint.t = setTimeout(() => { onboardHint.hidden = true; }, 7000);
      }, 900);
      flushSave();
    }
    void submitLbScore(true); // M13：每次结算后静默同步榜单（本地无宿主时静默失败）
    T.o.items.forEach(o => Composite.remove(engine.world, o.body));
    activeOrders = activeOrders.filter(o => o !== T.o);
    if (previewOrder === T.o) {
      previewOrder = null;
    }
    renderAll();
    queueReward(T.o, c);
  }
}
// 路线走完的统一收尾：复位本程乘子、关事件卡，并做 A1 续调度
// （途中接的新单在这里被安排取餐，而不是像原实现那样永久搁置）。
function finishRoute() {
  isTraveling = false;
  tripBumpMult = 1;
  tripSpeedMult = 1;
  closeEventCard();
  renderAll();
  dispatchNext();
}
function gameLoop(p) {
  // M16：pause() 之后仍可能有一次已排队的 rAF 回调——暂停态直接丢弃，避免"多跑一帧"的跨运行漂移
  if (loopPaused && !manualStep) {
    return;
  }
  const rawDt = (p - lastFrameTime) / 1000;
  // 防御：rAF 时间戳/虚拟 stepClock 在 resume↔pause 交替边界偶发非有限或剧烈倒退，钳到 [0,0.04]。
  const P = Number.isFinite(rawDt) ? Math.max(0, Math.min(rawDt, 0.04)) : 0;
  lastFrameTime = Number.isFinite(p) ? p : lastFrameTime;
  // M7：速度档 = 每真实帧推进 N 个逻辑帧（物理/移动/时钟同步压缩，玩法不变）。
  // M12：路上事件弹窗打开时暂停推进（时间/体力/移动全冻结），选择后恢复。
  for (let i = 0; i < gameSpeed; i++) {
    if (eventPaused) {
      break;
    }
    tickFrame(P);
  }
  if (!Number.isFinite(stamina)) {
    stamina = 0;
  }
  renderStamina();
  const statusText = resting && isTraveling ? "体力不足 · 原地恢复" : isTraveling ? activeOrders.some(T => !T.picked) ? "● 前往取餐处" : "● 配送途中" : activeOrders.length ? "准备出发…" : "● 自由接单";
  if (els.status.textContent !== statusText) {
    els.status.textContent = statusText;
  }
  // M11c：zoom ≥140% 时镜头始终跟随骑手（手动拖动期间暂停跟随，松手后恢复）
  if ((followRider || mapZoom >= MAP_FOLLOW_ZOOM) && !panState && mapScroller.clientWidth) {
    centerMapOn(riderPos);
  }
  if (!suppressRender) {
    renderFrameUI();
    drawMap();
    drawPack();
  }
  if (!loopPaused) {
    rafHandle = requestAnimationFrame(gameLoop);
  }
}
function drawMap() {
  mapCtx.fillStyle = "#e9e9d9";
  mapCtx.fillRect(0, 0, 1800, 1040);
  if (mapTexture) {
    mapCtx.drawImage(mapTexture, 0, 0);
  }
  if (route.length) {
    mapCtx.save();
    mapCtx.strokeStyle = "#17684c";
    mapCtx.lineWidth = 8;
    mapCtx.lineCap = "round";
    mapCtx.shadowColor = "#f4ffe5";
    mapCtx.shadowBlur = 5;
    mapCtx.setLineDash([18, 12]);
    mapCtx.lineDashOffset = isTraveling && !resting && !reducedMotion.matches ? -(performance.now() * 0.06) % 30 : 0;
    mapCtx.beginPath();
    mapCtx.moveTo(riderPos.x, riderPos.y);
    route.forEach(p => mapCtx.lineTo(p.x, p.y));
    mapCtx.stroke();
    mapCtx.restore();
  }
  if (previewOrder) {
    let p = previewOrder;
    mapCtx.save();
    mapCtx.lineWidth = 7;
    mapCtx.setLineDash([12, 7]);
    [[[riderPos, ...legPoints(riderPos, p.a)], "#df8c50"], [[p.a, ...legPoints(p.a, p.b)], "#317e66"]].forEach(([P, b]) => {
      mapCtx.strokeStyle = b;
      mapCtx.beginPath();
      P.forEach((T, f) => {
        if (f) {
          return mapCtx.lineTo(T.x, T.y);
        }
        return mapCtx.moveTo(T.x, T.y);
      });
      mapCtx.stroke();
    });
    mapCtx.restore();
  }
  [...activeOrders, ...(previewOrder && !activeOrders.includes(previewOrder) ? [previewOrder] : [])].forEach(p => {
    [[p.a, "#df8c50", "取"], [p.b, "#427c65", "送"]].forEach(([P, b, T]) => {
      mapCtx.fillStyle = b;
      mapCtx.beginPath();
      mapCtx.arc(P.x, P.y, 17, 0, 7);
      mapCtx.fill();
      mapCtx.fillStyle = "white";
      mapCtx.font = "bold 14px sans-serif";
      mapCtx.textAlign = "center";
      mapCtx.fillText(T, P.x, P.y + 5);
      if (T === "送") {
        const f = p.deadlineSec != null ? Math.ceil(p.deadlineSec - gameSec) : timeLimitSeconds(p);
        const gm = Math.max(0, Math.round(Math.abs(f) * GAME_MINUTES_PER_SEC));
        const l = gm >= 60 ? `${Math.floor(gm / 60)}时${String(gm % 60).padStart(2, "0")}分` : `${gm}分`;
        const s = p.deadlineSec != null ? f < 0 ? `已超时 ${l}` : `剩余 ${l}` : `时限 ${l}`;
        mapCtx.font = "bold 24px sans-serif";
        const r = mapCtx.measureText(s).width + 24;
        const d = Math.max(r / 2 + 4, Math.min(1796 - r / 2, P.x));
        const n = P.y + 43;
        mapCtx.fillStyle = f <= 30 && p.deadlineSec != null ? "#ac4638" : "#254d3e";
        mapCtx.beginPath();
        mapCtx.roundRect(d - r / 2, n - 22, r, 34, 9);
        mapCtx.fill();
        mapCtx.fillStyle = "#fff9e8";
        mapCtx.fillText(s, d, n + 3);
      }
    });
  });
  mapCtx.fillStyle = "#ffffff88";
  mapCtx.beginPath();
  mapCtx.arc(riderPos.x, riderPos.y, 29 + Math.sin(Date.now() / 300) * 3, 0, 7);
  mapCtx.fill();
  mapCtx.fillStyle = resting ? "#d13b32" : "#203d35";
  mapCtx.beginPath();
  mapCtx.arc(riderPos.x, riderPos.y, 19, 0, 7);
  mapCtx.fill();
  mapCtx.fillStyle = resting ? "#ffffff" : "#d4ef9f";
  mapCtx.font = "bold 20px sans-serif";
  mapCtx.textAlign = "center";
  mapCtx.save();
  mapCtx.translate(riderPos.x, riderPos.y);
  mapCtx.rotate(riderHeading);
  mapCtx.textBaseline = "middle";
  mapCtx.fillText("➤", 0, 0);
  mapCtx.restore();
}
function animatePickupFlight(p) {
  if (reducedMotion.matches) {
    return;
  }
  // M9：装箱面板常驻，飞行动画直接以面板为定位容器（相对坐标可为负，视觉上从地图飞下来）
  const b = mapScroller.getBoundingClientRect();
  const T = mapCanvas.getBoundingClientRect();
  const f = packCanvas.getBoundingClientRect();
  const e = packingPanel.getBoundingClientRect();
  const v = packViewInfo();
  const l = Math.max(b.left + 16, Math.min(b.right - 16, T.left + p.a.x * T.width / mapCanvas.width));
  const s = Math.max(b.top + 16, Math.min(b.bottom - 16, T.top + p.a.y * T.height / mapCanvas.height));
  p.items.forEach((r, d) => {
    r.flying = true;
    const divElement = document.createElement("div");
    divElement.className = "pickup-flight";
    divElement.textContent = ["便当", "寿司", "咖啡", "汤面", "披萨"][r.k];
    const c = r.food.w * f.width / v.viewW;
    const o = r.food.h * f.height / v.viewH;
    Object.assign(divElement.style, {
      left: `${l - e.left}px`,
      top: `${s - e.top}px`,
      width: `${c}px`,
      height: `${o}px`,
      background: r.food.color
    });
    packingPanel.append(divElement);
    const t = f.left + r.body.position.x * f.width / v.viewW - e.left;
    const a = f.top + (r.body.position.y - v.viewY) * f.height / v.viewH - e.top;
    const i = t - (l - e.left);
    const u = a - (s - e.top);
    const g = divElement.animate([{
      transform: "translate(-50%,-50%) scale(.45)",
      opacity: 0
    }, {
      transform: `translate(calc(-50% + ${i * 0.35}px),calc(-50% + ${u * 0.2 - 26}px)) scale(.8)`,
      opacity: 1,
      offset: 0.4
    }, {
      transform: `translate(calc(-50% + ${i}px),calc(-50% + ${u}px)) scale(1)`,
      opacity: 1
    }], {
      duration: 650,
      delay: d * 110,
      easing: "cubic-bezier(.2,.65,.25,1)",
      fill: "both"
    });
    const S = () => {
      r.flying = false;
      divElement.remove();
    };
    g.onfinish = S;
    g.oncancel = S;
  });
}
function drawPack() {
  // M10b：画布像素尺寸与视口同比例，直接 1:1 映射世界坐标——内容不再被拉伸/压缩
  const v = packViewInfo();
  packCtx.setTransform(1, 0, 0, 1, 0, 0);
  packCtx.clearRect(0, 0, packCanvas.width, packCanvas.height);
  packCtx.setTransform(v.k, 0, 0, v.k, 0, -v.viewY * v.k);
  packCtx.fillStyle = "#f4f2e6";
  packCtx.fillRect(0, v.viewY, v.viewW, v.viewH);
  packBoxes.forEach((p, P) => {
    packCtx.fillStyle = "#dde2d1";
    packCtx.fillRect(p.x - 9, p.y - 9, p.w + 18, p.h + 18);
    packCtx.fillStyle = "#faf9ee";
    packCtx.fillRect(p.x, p.y, p.w, p.h);
    packCtx.strokeStyle = "#cfd6c2";
    packCtx.setLineDash([5, 5]);
    packCtx.strokeRect(p.x + 5, p.y + 5, p.w - 10, p.h - 10);
    packCtx.setLineDash([]);
    packCtx.fillStyle = "#8c9b80";
    packCtx.font = "12px sans-serif";
    packCtx.fillText(`配送箱 ${P + 1}`, p.x + 12, p.y + 23);
  });
  // M25：空箱时给一句可读引导，避免玩家面对空白画布不知道下一步
  if (!allItems().length) {
    const box = packBoxes[0];
    if (box) {
      packCtx.fillStyle = "#b3bda6";
      packCtx.font = "bold 14px sans-serif";
      packCtx.textAlign = "center";
      packCtx.textBaseline = "middle";
      packCtx.fillText("等待接单 · 餐品会自动装入", box.x + box.w / 2, box.y + box.h / 2);
      packCtx.textAlign = "start";
      packCtx.textBaseline = "alphabetic";
    }
  }
  allItems().forEach(p => {
    if (!p.body) {
      return;
    }
    let p_body = p.body;
    if (p.flying) {
      return;
    }
    packCtx.save();
    packCtx.translate(p_body.position.x, p_body.position.y);
    packCtx.rotate(p_body.angle);
    const matches = reducedMotion.matches;
    if (!matches && p.packedAt) {
      const f = (performance.now() - p.packedAt) / 400;
      if (f < 1) {
        packCtx.shadowColor = "#74a75b";
        packCtx.shadowBlur = 22 * (1 - f);
      }
    }
    packCtx.fillStyle = p.food.color;
    packCtx.strokeStyle = activeDragItem === p ? "#254b3d" : p.locked ? "#ffffff" : "#c46521";
    packCtx.lineWidth = p.locked ? 3 : 4;
    if (!p.locked) {
      packCtx.shadowColor = "#efac43";
      packCtx.shadowBlur = 12 + 5 * Math.sin(performance.now() / 260);
    }
    packCtx.beginPath();
    p_body.vertices.forEach((f, e) => {
      const l = f.x - p_body.position.x;
      const s = f.y - p_body.position.y;
      const r = Math.cos(-p_body.angle);
      const d = Math.sin(-p_body.angle);
      const n = l * r - s * d;
      const c = l * d + s * r;
      if (e) {
        packCtx.lineTo(n, c);
      } else {
        packCtx.moveTo(n, c);
      }
    });
    packCtx.closePath();
    packCtx.fill();
    packCtx.stroke();
    packCtx.shadowBlur = 0;
    packCtx.fillStyle = "#fff9e8";
    packCtx.font = "bold 30px sans-serif";
    packCtx.textAlign = "center";
    packCtx.textBaseline = "middle";
    packCtx.fillText(FOOD_LABELS[p.k], 0, 0, p.food.w - 8);
    packCtx.restore();
    const T = p.tolerance === 360 ? 0 : Math.min(1, Math.max(0, ((p.maxTilt || 0) - p.tolerance) / (90 - p.tolerance)));
    if (T > 0) {
      packCtx.save();
      const f = `损坏 ${Math.ceil(T * 100)}%`;
      packCtx.font = "bold 13px sans-serif";
      packCtx.textAlign = "center";
      packCtx.textBaseline = "middle";
      const e = packCtx.measureText(f).width + 12;
      const l = Math.max(e / 2 + 2, Math.min(packWidth() - e / 2 - 2, p_body.position.x));
      const s = p_body.position.y + p.food.h / 2 - 9;
      packCtx.fillStyle = "#b93830";
      packCtx.beginPath();
      packCtx.roundRect(l - e / 2, s - 11, e, 22, 5);
      packCtx.fill();
      packCtx.fillStyle = "#fff";
      packCtx.fillText(f, l, s);
      packCtx.restore();
    }
  });
}
// B15：存档恢复放在所有 let 状态初始化之后（恢复逻辑触碰路线/订单对象，调用太早会踩 TDZ）。
restoreSavedOrders();
availableOrders = Array.from({
  length: BASE_OFFERS
}, createOrder);
ensureDailyTasks(); // M21：按今日日期生成/恢复每日任务
renderAll();
// M9：主屏全元素就位后再量装箱面板高度（首屏剩余空间）；字体加载/窗口加载后再校准一次。
syncPackPanelHeight();
window.requestAnimationFrame(() => syncPackPanelHeight());
window.addEventListener("load", () => syncPackPanelHeight());
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => syncPackPanelHeight());
}
// 保存初始 rAF 句柄，否则 playtest.pause() 的 cancelAnimationFrame(0) 停不住这条链，
// 会与 step() 的虚拟时钟双轨运行、让 P 变负（回放/自动化确定性隐患）。
rafHandle = requestAnimationFrame(gameLoop);
// ── M14：云存档初始化（Lamps 进度；仅宿主 iframe 内执行）──
const cloudDialog = document.createElement("dialog");
cloudDialog.id = "cloud-dialog";
cloudDialog.setAttribute("aria-label", "云存档");
cloudDialog.innerHTML = `<div class="dialog-head"><h2>云存档</h2></div><div class="ld-cloud-body"><p id="cloud-msg">正在连接云存档…</p><div class="ld-cloud-actions"><button id="cloud-retry">重试</button><button id="cloud-local">只用本机存档</button></div></div>`;
document.body.append(cloudDialog);
let cloudChecking = false;
// M40：切到后台时暂停 rAF，省电、也避免后台大 dt 造成体力/时钟突跳。
let autoPausedByVisibility = false;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    if (!loopPaused) {
      autoPausedByVisibility = true;
      loopPaused = true;
      cancelAnimationFrame(rafHandle);
      stepClock = lastFrameTime;
    }
  } else if (autoPausedByVisibility) {
    autoPausedByVisibility = false;
    if (loopPaused) {
      loopPaused = false;
      lastFrameTime = performance.now();
      rafHandle = requestAnimationFrame(gameLoop);
    }
  }
});
function pauseForCloud() {
  loopPaused = true;
  cancelAnimationFrame(rafHandle);
  stepClock = lastFrameTime;
}
function resumeFromCloud() {
  if (cloudDialog.open) {
    cloudDialog.close();
  }
  if (loopPaused) {
    loopPaused = false;
    lastFrameTime = performance.now();
    rafHandle = requestAnimationFrame(gameLoop);
  }
}
// 沙箱/隐私模式下 sessionStorage、localStorage 访问可能直接抛 SecurityError，
// 云存档流程不能因此中断（表现就是"云存档连接失败"且没有重试弹窗）。
// M46：安卓 WebView 隐私模式/禁用存储时 sessionStorage 会抛异常。
// 此时只用 sessionStorage 做防循环标记会失效，导致"写入本机档 → reload → 再判断不一致 → 再 reload"死循环。
// 加一份内存标记兜底，保证同一页面生命周期内最多 reload 一次。
let cloudSyncGuardMemory = false;
function safeSessionGet(k) {
  try {
    return sessionStorage.getItem(k);
  } catch (err) {
    return k === "delivery-cloud-synced" && cloudSyncGuardMemory ? "1" : null;
  }
}
function safeSessionSet(k, v) {
  if (k === "delivery-cloud-synced" && v === "1") {
    cloudSyncGuardMemory = true;
  }
  try {
    sessionStorage.setItem(k, v);
  } catch (err) {}
}
function safeLocalGet(k) {
  try {
    return localStorage.getItem(k);
  } catch (err) {
    return null;
  }
}
function safeLocalSet(k, v) {
  try {
    localStorage.setItem(k, v);
  } catch (err) {}
}
// 云读兼容层：不同宿主版本可能把 data / record / 存档体返回成 JSON 字符串，
// 字段也可能写成 game_payload；这里统一解析，避免"明明有云档却被当成无档"。
function cloudParseMaybeJson(v) {
  if (typeof v !== "string") {
    return v;
  }
  try {
    return JSON.parse(v);
  } catch (err) {
    return null;
  }
}
function cloudProgressPayload(res) {
  const data = cloudParseMaybeJson(res && res.data);
  const record = data && (data.record || data);
  if (!record || typeof record !== "object") {
    return null;
  }
  const raw = record.gamePayload !== undefined ? record.gamePayload : record.game_payload;
  const payload = cloudParseMaybeJson(raw);
  return payload && typeof payload === "object" ? payload : null;
}
// 云读限时：与 bridge 自身 15 秒超时对齐。
// M46：此前压到 5 秒，安卓 WebView 冷启动/弱网时宿主回包常超过 5 秒，
// 会被误判成"非宿主"并永久降级本机档——这就是手机上云存档失败的根因。
function cloudWithTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((resolve) => {
      setTimeout(() => resolve({ ok: false, message: "云存档连接超时", data: null }), ms);
    })
  ]);
}
async function cloudReadProgress() {
  try {
    return await cloudWithTimeout(window.LampsPlatform.getGameProgress(), 15000);
  } catch (err) {
    return { ok: false, message: err && err.message ? err.message : String(err), data: null };
  }
}
// M46：先重试一次再决定降级。安卓端首次调用可能撞上宿主桥接初始化，第二次通常成功。
async function cloudReadProgressWithRetry() {
  const first = await cloudReadProgress();
  if (first && first.ok) {
    return first;
  }
  await new Promise((resolve) => setTimeout(resolve, 800));
  return cloudReadProgress();
}
async function initCloudSave() {
  if (!cloudHostAvailable() || cloudChecking) {
    return;
  }
  cloudChecking = true;
  pauseForCloud();
  const res = await cloudReadProgressWithRetry();
  cloudChecking = false;
  if (!res || !res.ok) {
    const msg = (res && res.message) || "云存档连接失败";
    // 本地预览/被普通网页 iframe 嵌入时，父页面不是 Lamps 宿主，progress 通道永远不回消息。
    // M46：只有"桥接脚本根本不存在"才自动降级；安卓真宿主的桥接存在，
    // 弱网/冷启动失败必须给玩家重试弹窗，绝不能静默切成本机档。
    const bridgePresent = !!(window.__HOORAH_LAMPS_BRIDGE__ && typeof window.__HOORAH_LAMPS_BRIDGE__.callHost === "function");
    const timeoutLike = /timeout|超时|暂不可用|不可用/i.test(msg);
    if (!lampsHostConfirmed && timeoutLike && !bridgePresent) {
      cloudLocalOnly = true;
      cloudReady = true;
      resumeFromCloud();
      toast("未检测到 Lamps 宿主 · 已使用本机存档");
      return;
    }
    // 真实宿主下的读取失败不能当无存档：拦住续玩，等重试或玩家明确只用本机
    cloudDialog.querySelector("#cloud-msg").textContent = msg;
    if (!cloudDialog.open) {
      cloudDialog.showModal();
    }
    return;
  }
  lampsHostConfirmed = true;
  const payload = cloudProgressPayload(res);
  if (payload) {
    const cloudStr = JSON.stringify(payload);
    let localStr = "";
    try {
      localStr = JSON.stringify(JSON.parse(safeLocalGet("delivery-save") || "{}"));
    } catch (err) {}
    if (cloudStr !== localStr && safeSessionGet("delivery-cloud-synced") !== "1") {
      // 云档与本机不一致：写入本机缓存并重载一次（sessionStorage/内存 防循环）
      safeSessionSet("delivery-cloud-synced", "1");
      safeLocalSet("delivery-save", cloudStr);
      // 本机存储不可用（安卓隐私模式）时写不进去，reload 也没意义且可能死循环
      if (safeLocalGet("delivery-save") !== cloudStr) {
        cloudReady = true;
        resumeFromCloud();
        toast("本机存储不可用 · 云存档已读取，本次进度可能无法保留");
        return;
      }
      location.reload();
      return;
    }
    cloudReady = true;
    resumeFromCloud();
    return;
  }
  // 读取成功且无云档：按新开局处理；把本机现有进度作为初始云档上传
  cloudReady = true;
  resumeFromCloud();
  const snap = buildSaveSnapshot();
  try {
    const saved = await window.LampsPlatform.saveGameProgress(snap);
    if (saved && saved.ok) {
      lampsHostConfirmed = true;
    }
    if (saved && saved.ok && saved.data) {
      cloudLastSent = JSON.stringify(snap);
    }
  } catch (err) {}
}
cloudDialog.querySelector("#cloud-retry").onclick = () => {
  if (cloudDialog.open) {
    cloudDialog.close();
  }
  // M47：保存失败后的"重试"由玩家触发，只补一次待写快照，不做自动轮询
  if (cloudSavePaused && cloudPendingSnapshot) {
    cloudSavePaused = false;
    const snap = cloudPendingSnapshot;
    cloudPendingSnapshot = null;
    void (async () => {
      try {
        const res = await window.LampsPlatform.saveGameProgress(snap);
        if (res && res.ok && res.data) {
          cloudLastSent = JSON.stringify(snap);
          lampsHostConfirmed = true;
          cloudSaveFailures = 0;
          toast("云存档已保存");
        } else {
          cloudSavePaused = true;
          cloudPendingSnapshot = snap;
          toast((res && res.message) || "云存档仍未写入 · 本机进度已保留");
        }
      } catch (err) {
        cloudSavePaused = true;
        cloudPendingSnapshot = snap;
        toast("云存档仍未写入 · 本机进度已保留");
      }
    })();
    return;
  }
  void initCloudSave();
};
cloudDialog.querySelector("#cloud-local").onclick = () => {
  cloudLocalOnly = true;
  resumeFromCloud();
  toast("已选择只用本机存档");
};
cloudDialog.addEventListener("cancel", e => {
  e.preventDefault();
});
void initCloudSave();
// M14：服务器时间（公共信息）——每日边界用它；失败保持本机日期
async function syncServerDate() {
  const G = window.LampsGame;
  if (!G || typeof G.getPublicInfo !== "function" || window.parent === window) {
    return;
  }
  try {
    const res = await G.getPublicInfo();
    if (res && res.ok && res.data && res.data.timestamp) {
      lampsHostConfirmed = true;
      serverDateKey = new Date(res.data.timestamp * 1000).toDateString();
      refreshIndemnityState();
    }
  } catch (err) {}
}
void syncServerDate();
// M14：转屏后重新预留状态栏高度（status-bar 平台自带 env() 兜底）
window.addEventListener("resize", () => {
  const G = window.LampsGame;
  if (G && typeof G.applyStatusBarSafeTop === "function") {
    void G.applyStatusBarSafeTop();
  }
});
window.addEventListener("orientationchange", () => {
  const G = window.LampsGame;
  if (G && typeof G.applyStatusBarSafeTop === "function") {
    void G.applyStatusBarSafeTop();
  }
});
globalThis.__OHMYGAME_PLAYTEST__ = {
  // 测试辅助：直接问几何装箱判定（full-run 用它验证 A2 拦截逻辑）。
  canFitCount: (k, n) => canFitRects(Array.from({ length: n }, () => ({ w: FOODS[k].w, h: FOODS[k].h }))),
  // M6：绕过选路卡直接出发（自动化测试/辅助流程用）。
  depart: mode => startDeliveryTravel(mode || "fast"),
  grantIndemnity: n => {
    indemnityCards += Math.max(0, Math.round(Number(n) || 0));
    renderAll();
  },
  // M21：职级/每日任务测试辅助
  daily: () => ({
    day: dailyDay,
    income: dailyIncome,
    title: RIDER_TITLES[riderTitleIndex()].name,
    tasks: dailyTasks.map((t) => ({ id: t.id, target: t.target, prog: t.prog, reward: t.reward, claimed: t.claimed }))
  }),
  setDailyProg: (id, n) => {
    ensureDailyTasks();
    const t = dailyTasks.find((x) => x.id === id);
    if (t) {
      t.prog = Math.max(0, Math.min(t.target, Math.round(Number(n) || 0)));
      renderDailyUI();
    }
    return t ? { ...t } : null;
  },
  claimDaily: (id) => dailyClaim(id),
  trainStamina: (kind) => trainStamina(kind),
  // M23/M24 测试辅助
  achievements: () => ACHIEVEMENTS.map((a) => ({
    id: a.id, name: a.name, reward: a.reward,
    unlocked: achievementUnlocked(a), claimed: claimedAchievement(a.id)
  })),
  claimAchievement: (id) => claimAchievement(id),
  collection: () => ({ foods: foodsDelivered.slice(), urgentDone, bundleDone }),
  offers: () => availableOrders.map((o) => ({ id: o.id, fee: o.fee, urgent: !!o.urgent, bundleId: o.bundleId, k: o.k, items: o.items.length })),
  acceptOffer: (id) => acceptOrder(id),
  setSpeed: n => {
    gameSpeed = [1, 2, 3].includes(Number(n)) ? Number(n) : 1;
    updateSpeedSeg();
  },
  // M33：测试辅助——直接切行驶节奏（stop/slow/normal/fast）
  setDriveMode: (k) => {
    driveMode = DRIVE_MODES[k] ? k : "normal";
    updateDriveSeg();
    renderStamina();
    return driveMode;
  },
  // M8c：测试/脚本直接设定地图缩放倍率（钳进 [0.35,4]，绕开真实滚轮/捏合事件）。
  setZoom: z => {
    zoomMapCenter(clampMapZoom(Number(z) || 1) / mapZoom);
    return mapZoom;
  },
  // 测试：开关路上事件（阶段1账目核对需确定性），并可手动触发一次事件验证 M6-D。
  events: on => { eventSuppressed = !on; if (on) armNextEvent(); },
  forceEvent: () => rollRoadEvent(),
  // 测试：强制走指定事件分支（绕过随机），返回实际命中标签。
  forceEventKind: (kind) => {
    // M36：按累计权重给出 r，使 forceEventKind 能命中新增事件
    const seq = { construct: 0.02, rain: 0.2, pickup: 0.35, charge: 0.44, elevator: 0.55, address: 0.68, traffic: 0.82, peer: 0.93, none: 0.99, bump: 0.35 };
    const orig = Math.random;
    let once = true;
    Math.random = () => { if (once) { once = false; return seq[kind] ?? 0.99; } return orig(); };
    const res = rollRoadEvent();
    Math.random = orig;
    return res;
  },
  pause: () => {
    loopPaused = true;
    cancelAnimationFrame(rafHandle);
    stepClock = lastFrameTime;
  },
  resume: () => {
    if (!loopPaused) {
      return;
    }
    loopPaused = false;
    lastFrameTime = performance.now();
    rafHandle = requestAnimationFrame(gameLoop);
  },
  step: (n, dtMs = 1000 / 60, opts = {}) => {
    if (opts.suppressRender) {
      suppressRender = true;
    }
    manualStep = true;
    try {
      for (let i = 0; i < n; i++) {
        stepClock += dtMs;
        gameLoop(stepClock);
      }
    } finally {
      manualStep = false;
      suppressRender = false;
    }
  },
  gameSec: () => gameSec,
  // M12b：回放前把游戏钟归零，消除"页面加载到 pause 之间"累积的时间（否则小时数会漂移）
  setGameSec: n => {
    gameSec = Math.max(0, Number(n) || 0);
  },
  // M16：回放前把体力归位，消除加载期间自动回体造成的小数漂移
  setStamina: n => {
    stamina = Math.max(0, Math.min(staminaMax(), Number(n) || 0));
  },
  snapshot: () => ({
    money,
    level,
    done,
    active: activeOrders.map(p => ({
      id: p.id,
      k: p.k,
      name: p.name,
      fee: p.fee,
      picked: !!p.picked,
      itemCount: p.items.length,
      items: p.items.map(P => ({
        locked: !!P.locked,
        inside: isInsidePackBox(P),
        pos: P.body ? { x: +P.body.position.x.toFixed(1), y: +P.body.position.y.toFixed(1) } : null,
        // M19：颠簸诊断——倾角与动力学状态（回放快照不记录这两项）
        angle: P.body ? +(P.body.angle * 180 / Math.PI).toFixed(2) : null,
        isStatic: P.body ? !!P.body.isStatic : null,
        maxTilt: +(P.maxTilt || 0).toFixed(1)
      })),
      tolerance: p.tolerance,
      value: p.value,
      maxTilt: p.maxTilt || 0,
      compensation: p.compensation || 0,
      // B18 修复：原实现把订单对象当餐品对象传给 isInsidePackBox——order 没有 body，
      // inside/dynamic 恒为 false，playtest 快照在这三个字段上拿不到有效信号。现按 items 聚合。
      locked: p.items.length > 0 && p.items.every(i => !!i.locked),
      dynamic: p.items.some(i => i.body && !i.body.isStatic),
      inside: p.items.length > 0 && p.items.every(i => isInsidePackBox(i)),
      remainingSeconds: Math.ceil((p.deadlineSec ?? gameSec) - gameSec),
      lateMin: p.lateMin || 0
    })),
    travel: isTraveling,
    pos: riderPos,
    heading: riderHeading,
    route: route.map(p => ({
      x: p.x,
      y: p.y
    })),
    previewOrderId: previewOrder?.id ?? null,
    rewardVisible: rewardDialog.open,
    stability: stabilityPct(),
    speedKmh: VEHICLES[level].kmh,
    stamina,
    resting,
    indemnityCards,
    gameSpeed,
    mapZoom,
    tripMode: lastRouteMode,
    bumpCount,
    streak,
    gameHour: gameHour(),
    rush: inRush(),
    riderTitle: RIDER_TITLES[riderTitleIndex()].name,
    staminaMax: staminaMax(),
    staminaCostPct: Math.round(staminaCostMult() * 100),
    staminaMaxLv,
    staminaEffLv,
    driveMode,
    vitality,
    todayDone,
    todayEarned,
    todayGameDay,
    todayOnTime,
    todayClean,
    todayVitalitySpent,
    reputation: reputationStars(),
    reputationFeePct: reputationBonusPct(),
    foodsDelivered: foodsDelivered.slice(),
    urgentDone,
    bundleDone,
    achCount: ACHIEVEMENTS.filter((a) => achievementUnlocked(a) && claimedAchievement(a.id)).length,
    dailyTasks: dailyTasks.map((t) => ({ id: t.id, target: t.target, prog: t.prog, reward: t.reward, claimed: t.claimed })),
    dailyIncome
  })
};
