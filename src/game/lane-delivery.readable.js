/*
 * 巷里速递 / Lane Delivery — 可读源码
 * 原发布包: https://g-f1c4d388-9694-4a14-b6cc-91b596fa7e39.ohmygame.zone/
 * 作者: 刘宇 · 仅用于本地学习与分析，请勿再分发。
 * 由 Wakaru 1.18.0 反编译 + Babel 绑定级语义重命名生成。
 * 物理引擎: matter-js (src/game/vendor/matter.js)
 */
import { T } from "./chunk_b.js";
import { Engine, Bodies, Body, Composite, Constraint, Matter as Rt } from "./vendor/matter.js";
(() => {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const f of document.querySelectorAll('link[rel="modulepreload"]')) {
    T(f);
  }
  new MutationObserver(f => {
    for (const e of f) {
      if (e.type === "childList") {
        for (const l of e.addedNodes) {
          if (l.tagName === "LINK" && l.rel === "modulepreload") {
            T(l);
          }
        }
      }
    }
  }).observe(document, {
    childList: true,
    subtree: true
  });
})();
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
  const f = level >= 13;
  const e = level >= 6;
  const l = f ? level - 13 : e ? level - 6 : level;
  const r = ["#8b9b76", "#bc9570", "#759f91", "#668ba4", "#b77d64", "#3c7965", "#c19e61", "#dd9866", "#8daa80", "#6f9ca0", "#578173", "#426d62", "#2c5d50", "#ad7f60", "#678d8b", "#5e7c9a", "#6d7873", "#9a7954", "#3f6460", "#294f48"][level];
  const d = (o, t) => `<g transform="translate(${o} 176)"><circle r="${t}" fill="#34463e"/><circle r="${t - 5}" fill="#eee9d7" stroke="#a6b5a1" stroke-width="2"/>${Array.from({
    length: f ? 6 : 12
  }, (a, i) => `<path d="M0 0L${Math.cos(i * Math.PI / (f ? 3 : 6)) * (t - 7)} ${Math.sin(i * Math.PI / (f ? 3 : 6)) * (t - 7)}" stroke="${f ? "#819285" : "#b4bdab"}" stroke-width="${f ? 4 : 1}"/>`).join("")}<circle r="6" fill="${r}" stroke="${T}" stroke-width="2"/><path d="M-${t - 3} -6 A${t - 2} ${t - 2} 0 0 1 0 -${t - 2}" fill="none" stroke="#667269" stroke-width="2"/></g>`;
  const n = (o, t, a, i) => `<g><rect x="${o}" y="${t}" width="${a}" height="${i}" rx="7" fill="${equip ? "#b7d49e" : "#dca56c"}" stroke="${T}" stroke-width="2.5"/><path d="M${o + 3} ${t + 12}h${a - 6}M${o + a - 10} ${t + 13}v${i - 17}" stroke="#8a7753" stroke-width="2"/><rect x="${o + 8}" y="${t + 19}" width="${a - 23}" height="9" rx="2" fill="#fff3d0"/><path d="M${o + 15} ${t}v-5h${a - 30}v5" fill="none" stroke="${T}" stroke-width="3"/><path d="M${o + 7} ${t + i - 8}h${a - 14}" stroke="#efdbac" stroke-width="3"/>${equip >= 2 ? `<path d="M${o + 5} ${t + i + 3}l6 4-6 4 6 4" fill="none" stroke="#7b8b71" stroke-width="2"/>` : ""}</g>`;
  let c = "";
  if (level) {
    c = d(88, f ? 30 : e ? 26 : 31) + d(274, f ? 30 : e ? 26 : 31);
    if (e) {
      c += `<g stroke="${T}" stroke-width="2.5" stroke-linejoin="round"><path d="M58 151Q86 125 115 150M247 149Q276 130 301 160" fill="${r}"/><path d="M112 143Q140 113 185 128L216 155 244 155 232 113 247 104 267 160Q234 185 123 169Z" fill="${r}"/><path d="M127 148Q159 135 189 144L204 161H132Z" fill="#b7c8ae" stroke="none"/><rect x="119" y="113" width="82" height="12" rx="6" fill="#35493f"/><path d="M249 162L237 113 244 94 262 94" fill="none" stroke-width="6"/><rect x="244" y="105" width="16" height="12" rx="4" fill="#ffe5a0"/><path d="M249 92v-17l10-4" fill="none" stroke-width="2"/><ellipse cx="262" cy="70" rx="9" ry="5" fill="#b8ccbc"/><rect x="110" y="145" width="8" height="11" rx="2" fill="#bf5f44"/>${f ? `<path d="M139 157h43l-3 15h-34Z" fill="#65786e"/><path d="M144 160h31m-28 5h25" stroke="#a8b6a4" stroke-width="2"/><path d="M171 176h63l10-7" fill="none" stroke="#72877a" stroke-width="8"/>${l >= 2 ? '<path d="M238 109L235 80Q245 73 253 84L260 108Z" fill="#d7e6d1" fill-opacity=".75"/>' : ""}` : '<rect x="142" y="145" width="29" height="19" rx="4" fill="#536e58"/><path d="M157 148l-6 7h8l-5 7" fill="none" stroke="#e7d08d" stroke-width="2"/>'}${l >= 4 ? '<path d="M128 132h53M215 161h19" stroke="#e7d39e" stroke-width="3"/>' : ""}</g>`;
    } else {
      c += `<g fill="none" stroke-linejoin="round"><path d="M88 176L136 116 184 176H88L127 129H242L184 176" stroke="${T}" stroke-width="8"/><path d="M88 176L136 116 184 176H88M127 129H242L184 176" stroke="${r}" stroke-width="4"/><path d="M274 176L238 111 245 94H261M137 121L133 106" stroke="${T}" stroke-width="5"/><path d="M122 105h33" stroke="${T}" stroke-width="9" stroke-linecap="round"/><ellipse cx="140" cy="176" rx="43" ry="12" stroke="#809081" stroke-width="2"/><circle cx="183" cy="176" r="11" stroke="#647667" stroke-width="3"/><path d="M183 176l13 10h13" stroke="${T}" stroke-width="3"/>${l >= 2 ? '<path d="M58 159Q85 127 114 154M250 149Q276 130 298 161" stroke="#829889" stroke-width="4"/>' : ""}${l >= 3 ? '<path d="M245 101Q206 81 178 115" stroke="#606c5c" stroke-width="1.5"/><circle cx="88" cy="176" r="12" stroke="#8c9c8c" stroke-width="2"/>' : ""}</g>`;
    }
    c += `<path d="M55 119h67m-56 0-5 20m52-20 5 18" fill="none" stroke="${T}" stroke-width="3"/>${n(53, level >= 10 ? 67 : 76, level >= 10 ? 65 : 54, level >= 10 ? 49 : 40)}`;
    if (level >= 10) {
      c += n(25, 111, 37, 40);
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 230" role="img" aria-label="骑手与${b}"><ellipse cx="180" cy="211" rx="141" ry="10" fill="#bcccad" opacity=".65"/>${c}<g stroke="${T}" stroke-linecap="round" stroke-linejoin="round"><path d="M172 117L155 148 ${level ? "191 171" : "147 195"}M193 119L211 149 ${level ? "224 170" : "216 196"}" fill="none" stroke-width="15"/><path d="M${level ? "183 174h20" : "139 199h22"}M${level ? "218 174h20" : "211 200h21"}" stroke="#34443b" stroke-width="10"/><path d="M164 73Q178 64 198 75L210 120Q183 128 156 118Z" fill="#e6b653" stroke-width="2.5"/><path d="M181 75l-2 45M161 105l43 2" fill="none" stroke="#fff0b4" stroke-width="3"/><path d="M163 81L145 105l-13 10M198 83l23 23 23-4" fill="none" stroke="#e6b653" stroke-width="12"/><path d="M238 102h10M128 115h8" stroke="#edc39b" stroke-width="7"/><path d="M176 62v10h15v-12" fill="#e9bf94" stroke-width="2"/><path d="M164 39Q165 20 187 25Q208 30 201 52L195 65Q173 72 167 52Z" fill="#edc79e" stroke-width="2"/><path d="M162 40Q159 14 184 15Q207 16 208 40Z" fill="${r}" stroke-width="2.5"/><path d="M169 22l-2 11m15-13v12m14-8 2 9" stroke="#dce8ce" stroke-width="2"/><path d="M160 41h53" stroke-width="4"/><path d="M169 45l5 16h17" fill="none" stroke-width="2"/><circle cx="193" cy="46" r="1.5" fill="${T}" stroke="none"/><path d="M196 56l-6 1" stroke-width="1.5"/><rect x="187" y="85" width="12" height="9" rx="2" fill="#fff3cc" stroke="none"/><path d="M162 115h40" stroke="#bd9144" stroke-width="2"/></g>${level ? "" : n(116, 78, 40, 53)}${level >= 5 ? `<path d="M201 29l7 12-6 12h-17V40Z" fill="#b8d5c4" opacity=".65" stroke="${T}" stroke-width="1.5"/>` : ""}<g transform="translate(280 23)"><rect width="53" height="25" rx="12" fill="#fff8e4" stroke="#b7c5a6"/><text x="26.5" y="17" text-anchor="middle" font-family="system-ui" font-size="12" font-weight="700" fill="${T}">LV.${String(level + 1).padStart(2, "0")}</text></g></svg>`;
}
let savedGame = JSON.parse(localStorage.getItem("delivery-save") || "{}");
let money = savedGame.money ?? 0;
let level = savedGame.level ?? 0;
let equipmentLevel = savedGame.equip ?? 0;
let done = savedGame.done ?? 0;
let autoDispatch = false;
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
let stamina = Math.max(0, Math.min(100, savedGame.stamina ?? 100));
let resting = stamina <= 0;
const STAMINA_REGEN_PER_SEC = 0.08;
const STAMINA_PER_KM = [30, 22, 20, 18, 16, 14, 12, 11, 10, 9, 8, 7, 6, 5.8, 5.5, 5.2, 4.9, 4.6, 4.3, 4];
function renderStamina() {
  document.body.classList.toggle("stamina-exhausted", resting);
  const deliveryRecoverStaminaElement = document.querySelector("#delivery-recover-stamina");
  if (deliveryRecoverStaminaElement) {
    deliveryRecoverStaminaElement.hidden = false;
    deliveryRecoverStaminaElement.disabled = stamina >= 100;
  }
  const recoverStaminaElement = document.querySelector("#recover-stamina");
  if (recoverStaminaElement) {
    recoverStaminaElement.disabled = stamina >= 100;
  }
  const b = resting ? "体力不足 · 休息恢复至5点后继续" : `体力 ${Math.floor(stamina)} / 100 · ${stamina >= 100 ? "体力已满" : "自动恢复中"}`;
  document.querySelectorAll(".stamina-meter").forEach(T => {
    T.classList.toggle("low", stamina < 20);
    T.querySelector("span").textContent = b;
    T.querySelector("progress").value = stamina;
  });
}
const VEHICLES = [["步行", 1, 240, 145, 1, 0], ["入门自行车", 2, 250, 148, 1, 60], ["城市自行车", 2.4, 260, 151, 1, 110], ["轻量自行车", 2.8, 270, 154, 1, 180], ["变速自行车", 3.2, 280, 157, 1, 280], ["专业自行车", 3.6, 290, 160, 1, 420], ["入门电动车", 4, 300, 163, 1, 650], ["城市电动车", 4.4, 310, 166, 1, 900], ["长续航电动车", 4.8, 320, 169, 1, 1250], ["舒适电动车", 5.2, 330, 172, 1, 1700], ["高配电动车", 5.6, 220, 175, 2, 2300], ["旗舰电动车", 6, 232, 178, 2, 3100], ["专业配送电动车", 6.4, 244, 181, 2, 4200], ["入门摩托车", 6.8, 256, 184, 2, 5600], ["城市摩托车", 7.2, 268, 187, 2, 7400], ["轻型巡航摩托", 7.6, 280, 190, 2, 9700], ["长途摩托车", 8, 292, 193, 2, 12700], ["高配巡航摩托", 8.4, 304, 195, 2, 16500], ["旗舰摩托车", 8.8, 316, 195, 2, 21500], ["专业配送摩托", 9, 328, 195, 2, 28000]];
if (!savedGame.saveVersion) {
  level = [0, 1, 6, 12][level] ?? 0;
}
level = Math.max(0, Math.min(VEHICLES.length - 1, level));
const SHOPS = ["巷口饭堂", "小林寿司", "暖暖咖啡", "意面研究所", "一颗披萨"];
const FOODS = [["招牌便当", 108, 67.5, "#dfa36c"], ["寿司拼盘", 142.5, 54, "#8cb79b"], ["双杯咖啡", 67.5, 96, "#d0a981"], ["热汤面", 90, 90, "#edb74d"], ["家庭披萨", 150, 97.5, "#d98c68"]];
document.querySelector("#app").innerHTML = '<header><span style="font-size:32px">▧</span><div><h1>巷里速递<span style="color:#8ca47a">.</span></h1><small>LANE DELIVERY / 把热爱准时送达</small></div><div class="stats"><div><small>配送收入</small><br><strong id="money"></strong></div><div><small>已完成</small><br><strong id="done"></strong></div><span class="pill">● 营业中</span></div></header><main><section><div class="panel"><div class="bar"><h2>街区实况 <small> / 青禾街区</small></h2><span id="status" class="tag">等待接单</span></div><div class="map"><canvas id="map"></canvas></div></div><div class="panel packing"><div class="bar"><h2>我的配送箱 <small id="capacity"></small></h2><span class="tag" id="count"></span></div><canvas id="pack"></canvas><div class="foot"><span id="packing-hint">先接单，再把餐品装入配送箱</span><button id="continue-orders">接单大厅</button><button id="go">去配送</button></div></div></section><aside><div class="panel rider-panel"><div class="bar"><h2>我的骑手</h2><span class="tag">成长之路</span></div><div id="rider-art"></div><div id="rider-progress"></div></div><div class="panel"><div class="bar"><h2>接单大厅</h2><label><input id="auto" type="checkbox"> 自动派单</label></div><div id="orders"></div></div><div class="panel" style="margin-top:20px"><div class="bar"><h2>骑手成长</h2><span class="tag">运力升级</span></div><div class="upgrade"><div id="vehicle"></div><p class="muted">更快的速度，更大的配送空间。</p><button id="up"></button><button id="equipment"></button></div></div><p class="muted" style="padding:0 10px;line-height:1.9">配送小贴士<br>先放大餐盒，再利用空隙装入饮品。<br>每份餐品都要完整放入箱内才能出发。</p></aside></main><div class="toast" id="toast"></div>';
const mainElement = document.querySelector("main");
const riderPanel = document.querySelector(".rider-panel");
const upgradePanel = document.querySelector(".upgrade").parentElement;
const deliveryContent = document.createElement("div");
deliveryContent.className = "delivery-content";
deliveryContent.append(document.querySelector("#map").closest(".panel"), document.querySelector(".packing"));
const DIALOG_VIEWS = [["orders", "接单大厅", document.querySelector("#orders").parentElement], ["delivery", "配送", deliveryContent]];
const growthZone = document.createElement("div");
growthZone.className = "growth-zone";
growthZone.append(document.querySelector("#rider-progress"), document.querySelector("#up"), document.querySelector("#equipment"));
riderPanel.append(growthZone);
upgradePanel.hidden = true;
mainElement.replaceChildren(riderPanel, upgradePanel);
const wealthDisplay = document.createElement("div");
wealthDisplay.className = "wealth-display";
wealthDisplay.innerHTML = '<div class="wealth-label"><span class="wealth-coin">¥</span> 我的资产</div><div class="wealth-value"></div><div class="wealth-caption">每一单，离理想座驾更近一步</div>';
wealthDisplay.querySelector(".wealth-value").append(document.querySelector("#money"));
riderPanel.insertBefore(wealthDisplay, growthZone);
document.querySelector("header .stats").innerHTML = '<span class="completed-label">累计送达 <b id="done">00</b> 单</span>';
const resetButton = document.createElement("button");
resetButton.id = "reset-data";
resetButton.textContent = "重置数据";
document.querySelector("header").append(resetButton);
const resetDialog = document.createElement("dialog");
resetDialog.id = "reset-dialog";
resetDialog.setAttribute("aria-label", "重置游戏数据");
resetDialog.innerHTML = '<div class="reset-content"><h2>从步行重新开始？</h2><p>资产、车辆、装备、已完成订单及当前订单将清空，体力恢复至100。</p><div><button id="cancel-reset">取消</button><button id="confirm-reset">确认重置</button></div></div>';
document.body.append(resetDialog);
resetButton.onclick = () => resetDialog.showModal();
resetDialog.querySelector("#cancel-reset").onclick = () => resetDialog.close();
resetDialog.querySelector("#confirm-reset").onclick = () => {
  localStorage.removeItem("delivery-save");
  location.reload();
};
const homeNav = document.createElement("nav");
homeNav.className = "home-nav";
homeNav.innerHTML = '<button data-open="orders">＋<span>接单大厅</span></button><button data-open="delivery">▣<span>配送 · 地图与装箱</span></button>';
mainElement.append(homeNav);
for (const [p, P, b] of DIALOG_VIEWS) {
  const T = document.createElement("dialog");
  T.id = `dialog-${p}`;
  T.setAttribute("aria-label", P);
  T.innerHTML = `<div class="dialog-head"><h2>${P}</h2><button aria-label="关闭${P}" data-close>✕</button></div>`;
  if (p === "delivery") {
    const f = document.createElement("div");
    f.className = "delivery-balance";
    f.innerHTML = '<small>当前资产</small><strong id="delivery-money">¥ 0</strong>';
    T.querySelector(".dialog-head").insertBefore(f, T.querySelector("[data-close]"));
  }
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
for (const p of [wealthDisplay, document.querySelector("#dialog-delivery .dialog-head")]) {
  const P = document.createElement("div");
  P.className = "stamina-meter";
  P.innerHTML = '<span>体力 100 / 100</span><progress max="100" value="100"></progress>';
  p.append(P);
}
const staminaDialog = document.createElement("dialog");
staminaDialog.id = "stamina-dialog";
staminaDialog.innerHTML = '<div class="stamina-content"><h2>恢复体力</h2><p>补充体力，继续穿行街巷</p><button id="stamina-confirm"><span class="ad-badge">▶ 广告</span> 恢复体力</button><button id="stamina-cancel">继续配送</button></div>';
document.body.append(staminaDialog);
staminaDialog.querySelector("#stamina-cancel").onclick = () => staminaDialog.close();
staminaDialog.querySelector("#stamina-confirm").onclick = () => {
  stamina = 100;
  resting = false;
  renderStamina();
  saveGame();
  staminaDialog.close();
  toast("体力已恢复");
};
let pendingDeliveryDialog = null;
function closeDialog(p) {
  p.close();
  if (p.id === "dialog-delivery" && pendingDeliveryDialog) {
    const P = pendingDeliveryDialog;
    pendingDeliveryDialog = null;
    openDialog(P);
  }
}
function openDialog(p, P = null) {
  if (p === "map" || p === "pack") {
    p = "delivery";
  }
  if (p === "orders") {
    previewOrder = null;
    renderAll();
  }
  pendingDeliveryDialog = p === "delivery" ? P : null;
  document.querySelectorAll("dialog[open]").forEach(T => T.close());
  document.querySelector(`#dialog-${p}`).showModal();
  const toastElement = document.querySelector("#toast");
  if (toastElement.classList.contains("show")) {
    toastElement.hidePopover();
    toastElement.showPopover();
  }
}
homeNav.querySelectorAll("button").forEach(p => p.onclick = () => openDialog(p.dataset.open));
const qs = p => document.querySelector(p);
const mapCanvas = qs("#map");
const mapCtx = mapCanvas.getContext("2d");
const packCanvas = qs("#pack");
const packCtx = packCanvas.getContext("2d");
mapCanvas.width = 1800;
mapCanvas.height = 1040;
packCanvas.width = 900;
packCanvas.height = 400;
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
const activeJobsEl = document.createElement("div");
activeJobsEl.id = "active-jobs";
document.querySelector(".delivery-content").append(activeJobsEl);
function isPreviewSelected() {
  return previewOrder && availableOrders.includes(previewOrder);
}
function renderGoButton() {
  const p = isPreviewSelected();
  qs("#go").textContent = p ? "＋ 确认接单" : "去配送";
  qs("#go").classList.toggle("confirm-order", !!p);
  qs("#continue-orders").textContent = "接单大厅";
  qs("#go").disabled = p ? false : !activeOrders.length || isTraveling;
  if (p) {
    const P = staminaCostOfOrder(previewOrder);
    qs("#packing-hint").textContent = `预计消耗体力 ${P.toFixed(1)} 点${P > stamina ? " · 当前体力不足，途中需休息" : ""}`;
  }
}
function renderFrameUI() {
  qs("#delivery-money").textContent = `¥ ${money.toLocaleString("zh-CN", {
    maximumFractionDigits: 0
  })}`;
  const p = allItems().filter(f => f.body && !f.locked);
  const P = p.length > 0;
  document.querySelector("#dialog-delivery").classList.toggle("needs-packing", P);
  const b = document.querySelector('[data-open="delivery"]');
  b.classList.toggle("needs-attention", P);
  b.querySelector("span").textContent = P ? `待取餐 · ${p.length} 份未装箱` : "配送 · 地图与装箱";
  if (P) {
    qs("#packing-hint").textContent = `餐品已备好！请拖入配送箱 · ${p.length} 份待装箱`;
  }
  boostButton.disabled = !isTraveling || !route.length;
  renderGoButton();
  packCanvas.style.aspectRatio = `${packWidth()}/400`;
  qs("#count").textContent = `${allItems().length} 件 · 稳定 ${stabilityPct()}%${performance.now() < bumpFlashUntil ? " · 颠簸中" : ""}`;
  const T = activeOrders.length ? `<h3>手头订单 · ${activeOrders.length}</h3>${activeOrders.map(f => {
    let e = Math.ceil((f.deadline - Date.now()) / 1000);
    return `<button class="job ${f.compensation ? "damaged" : ""}" data-job="${f.id}"><b>#${f.id} ${f.name} · ${f.items.length} 件</b><span>${f.picked ? f.items.some(l => !l.locked) ? "待装箱" : "待送达" : "待取餐"} · ${e < 0 ? "超时" : "剩余"} ${Math.abs(e)}秒</span><small>${f.items.every(l => l.locked) ? `预计赔偿 ¥${f.compensation || 0} · 最大倾角 ${Math.round(f.maxTilt || 0)}° · ${tiltText(f)}` : `货值 ¥${f.value}  · ${tiltText(f)}`}</small></button>`;
  }).join("")}` : '<p class="muted">暂无订单，去接单大厅开始营业</p>';
  if (activeJobsEl.innerHTML !== T) {
    activeJobsEl.innerHTML = T;
    activeJobsEl.querySelectorAll("button").forEach(f => f.onclick = () => {
      previewOrder = activeOrders.find(e => e.id === +f.dataset.job);
      toast(`已定位订单 #${f.dataset.job}`);
    });
  }
}
function packWidth() {
  const p = VEHICLES[level];
  return 72 + p[2] * p[4] + 22 * (p[4] - 1);
}
function packCenterX() {
  return packWidth() / 2;
}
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
function centerMapOn(p) {
  mapScroller.scrollLeft = p.x * 0.5 - mapScroller.clientWidth / 2;
  mapScroller.scrollTop = p.y * 0.5 - mapScroller.clientHeight / 2;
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
mapScroller.onpointerup = mapScroller.onpointercancel = () => {
  panState = null;
};
const rewardDialog = document.createElement("dialog");
rewardDialog.id = "reward-dialog";
rewardDialog.setAttribute("aria-label", "送达奖励");
document.body.append(rewardDialog);
const rewardQueue = [];
let rewardShowing = false;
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
    if (autoDispatch && !activeOrders.length && !isTraveling) {
      acceptOrder(availableOrders[0].id);
    }
    return;
  }
  rewardShowing = true;
  const {
    order,
    fee
  } = rewardQueue.shift();
  rewardDialog.innerHTML = `<div class="reward-content"><div class="reward-sparkles" aria-hidden="true">✦　 ·　 ✦<br>　✧　✦　✧</div><div class="reward-medal">¥</div><small>订单 #${String(order.id).padStart(3, "0")} · ${order.name}</small><h2>配送完成</h2><p>本单净收益</p><div class="reward-total">¥<span>0</span></div><div class="reward-details"><div class="row"><span>基础配送费</span><b>¥${order.fee}</b></div>${order.grossFee > order.fee ? `<div class="row"><span>保温装备加成</span><b>+ ¥${order.grossFee - order.fee}</b></div>` : ""}<div class="row"><span>货物价值</span><b>¥${order.value}</b></div><div class="row"><span>最大倾角</span><b>${Math.round(order.maxTilt || 0)}°</b></div><div class="row"><span>倾倒赔偿</span><b>− ¥${order.compensation || 0}</b></div><div class="row"><span>完成订单</span><b>+ 1 单</b></div></div><p class="reward-balance">收入已到账 · 当前余额 ¥${money.toFixed(0)}</p><button id="claim-reward">收下奖励</button></div>`;
  const claimRewardElement = rewardDialog.querySelector("#claim-reward");
  claimRewardElement.disabled = true;
  setTimeout(() => {
    if (claimRewardElement.isConnected) {
      claimRewardElement.disabled = false;
    }
  }, 450);
  rewardDialog.showModal();
  const T = performance.now();
  const f = rewardDialog.querySelector(".reward-total span");
  function e(l) {
    const s = Math.min((l - T) / 700, 1);
    f.textContent = Math.round(fee * (1 - (1 - s) ** 3));
    if (s < 1 && rewardDialog.open) {
      requestAnimationFrame(e);
    }
  }
  requestAnimationFrame(e);
  rewardDialog.querySelector("button").onclick = () => rewardDialog.close();
}
rewardDialog.addEventListener("close", () => {
  boostButton.resumeAfter = performance.now() + 450;
  if (rewardShowing) {
    showNextReward();
  }
});
function toast(p) {
  qs("#toast").setAttribute("popover", "manual");
  qs("#toast").setAttribute("role", "status");
  qs("#toast").textContent = p;
  qs("#toast").showPopover();
  qs("#toast").classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => {
    qs("#toast").classList.remove("show");
    qs("#toast").hidePopover();
  }, 1700);
}
function saveGame() {
  localStorage.setItem("delivery-save", JSON.stringify({
    saveVersion: 2,
    money,
    level,
    equip: equipmentLevel,
    done,
    stamina
  }));
}
function rebuildPackBodies() {
  packWallBodies.forEach(P => Composite.remove(engine.world, P));
  packWallBodies = [];
  packBoxes = [];
  let p = VEHICLES[level];
  for (let P = 0; P < p[4]; P++) {
    let b = 36 + P * (p[2] + 22);
    let T = 380 - p[3];
    let w = p[2];
    let h = p[3];
    packBoxes.push({
      x: b,
      y: T,
      w,
      h
    });
    packWallBodies.push(Bodies.rectangle(b + w / 2, 385, w + 12, 12, {
      isStatic: true
    }), Bodies.rectangle(b - 5, T + h / 2, 10, h, {
      isStatic: true
    }), Bodies.rectangle(b + w + 5, T + h / 2, 10, h, {
      isStatic: true
    }));
  }
  Composite.add(engine.world, packWallBodies);
}
function allItems() {
  return activeOrders.flatMap(p => p.items);
}
function createOrder() {
  let k = orderSeq++ % 5;
  const length = 1 + Math.floor(Math.random() * 3);
  return {
    items: Array.from({
      length
    }, () => ({
      k,
      food: FOODS[k],
      value: [32, 48, 26, 35, 68][k],
      tolerance: [25, 360, 15, 10, 45][k]
    })),
    id: orderSeq,
    k,
    name: SHOPS[k],
    food: FOODS[k],
    fee: 18 + k * 4 + (length - 1) * 6,
    value: [32, 48, 26, 35, 68][k] * length,
    tolerance: [25, 360, 15, 10, 45][k],
    a: {
      x: 120 + orderSeq % 9 * 180,
      y: 90 + orderSeq % 6 * 160
    },
    b: {
      x: 120 + (orderSeq + 2) % 9 * 180,
      y: 90 + (orderSeq + 1) % 6 * 160
    }
  };
}
availableOrders = Array.from({
  length: 3
}, createOrder);
rebuildPackBodies();
const SPEEDS_KMH = [5, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 45];
const WORLD_UNITS_PER_KM = 300;
function speedUnitsPerSec() {
  return SPEEDS_KMH[level] * WORLD_UNITS_PER_KM / 3600;
}
function staminaCostOfOrder(p) {
  return (Math.abs(riderPos.x - p.a.x) + Math.abs(riderPos.y - p.a.y) + Math.abs(p.a.x - p.b.x) + Math.abs(p.a.y - p.b.y)) / 300 * STAMINA_PER_KM[level];
}
function timeLimitSeconds(p) {
  const P = (b, T) => Math.abs(b.x - T.x) + Math.abs(b.y - T.y);
  return Math.ceil((P(riderPos, p.a) + P(p.a, p.b)) / speedUnitsPerSec() * 1.5 + 180);
}
function packedVolume() {
  return allItems().reduce((acc, item) => acc + item.food[1] * item.food[2], 0);
}
function acceptOrder(p) {
  let P = availableOrders.find(f => f.id === p);
  let b = VEHICLES[level];
  if (!P) {
    return;
  }
  if (packedVolume() + P.items.reduce((acc, item) => acc + item.food[1] * item.food[2], 0) > b[2] * b[3] * b[4] * 0.72) {
    return toast("配送箱容量不足，请先完成配送");
  }
  P.deadline = Date.now() + timeLimitSeconds(P) * 1000;
  activeOrders.push(P);
  availableOrders = availableOrders.filter(f => f !== P);
  availableOrders.push(createOrder());
  previewOrder = null;
  const T = allItems().some(f => f.body && !f.locked);
  if (!isTraveling && !T) {
    startPickupTravel();
  }
  toast(T ? "已接单，先装好当前餐品再前往取餐" : "接单成功");
  renderAll();
  if (!T) {
    openDialog("map");
  }
}
const BOOST_FRACTION = 0.1;
let routeLength = 0;
let boostBudget = 0;
function measureRoute() {
  boostBudget = 0;
  routeLength = 0;
  let p = riderPos;
  for (const P of route) {
    routeLength += Math.hypot(P.x - p.x, P.y - p.y);
    p = P;
  }
}
const boostButton = document.createElement("button");
boostButton.id = "boost";
boostButton.textContent = "⚡ 点击加速 · 前进 10%";
document.querySelector(".foot").append(boostButton);
boostButton.onclick = () => {
  if (!(rewardDialog.open || performance.now() < (boostButton.resumeAfter || 0) || !isTraveling || !route.length)) {
    if (resting) {
      if (!staminaDialog.open) {
        staminaDialog.showModal();
      }
      return;
    }
    boostBudget += routeLength * BOOST_FRACTION;
    boostButton.classList.remove("boost-hit");
    boostButton.offsetWidth;
    boostButton.classList.add("boost-hit");
  }
};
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
    measureRoute();
    renderAll();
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
function applyBumps(p) {
  if (!isTraveling || !route.length || (bumpAccumulator += speedUnitsPerSec() * p, bumpAccumulator < 70)) {
    return;
  }
  bumpAccumulator -= 70;
  bumpCount++;
  const P = (100 - stabilityPct()) / 100;
  const b = bumpCount % 2 ? 1 : -1;
  for (const T of allItems()) {
    if (!T.locked || !T.body) {
      continue;
    }
    const f = T.body;
    Body.applyForce(f, {
      x: f.position.x + b * T.food[1] * 0.3,
      y: f.position.y
    }, {
      x: b * f.mass * 0.0018 * P,
      y: -f.mass * 0.0045 * P
    });
  }
  bumpFlashUntil = performance.now() + 450;
}
function updateTiltDamage(p) {
  if (!p.locked || !p.body) {
    return;
  }
  const P = Math.abs(Math.atan2(Math.sin(p.body.angle), Math.cos(p.body.angle))) * 180 / Math.PI;
  p.maxTilt = Math.max(p.maxTilt || 0, P);
  p.compensation = Math.round(p.value * (p.tolerance === 360 ? 0 : Math.min(1, Math.max(0, (p.maxTilt - p.tolerance) / (90 - p.tolerance)))));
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
      p = true;
    }
  }
  if (p) {
    toast("餐品已入箱，可在箱内调整，不可取出");
    renderAll();
    startPickupTravel();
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
  return renderRiderArt(level, equipmentLevel, VEHICLES[level][0]);
}
function renderAll() {
  qs("#rider-art").innerHTML = `${riderArtHtml()}<div class="rider-name">青禾骑手 <span>Lv.${level + 1}</span></div><div class="rider-loadout"><b>${VEHICLES[level][0]}</b><span>时速 ${SPEEDS_KMH[level]} km/h · 稳定 ${stabilityPct()}% · ${VEHICLES[level][4]} 箱</span></div><div class="equipment-slots"><span class="${equipmentLevel >= 1 ? "owned" : ""}">${equipmentLevel >= 1 ? "✓" : "◇"} 保温内胆</span><span class="${equipmentLevel >= 2 ? "owned" : ""}">${equipmentLevel >= 2 ? "✓" : "◇"} 减震支架</span></div>`;
  let p = VEHICLES[level + 1];
  qs("#rider-progress").innerHTML = p ? `<div class="row"><b>${level + 1}/20 · 下一站 ${p[0]}</b><small>¥${money.toFixed(0)} / ${p[5]}</small></div><progress max="${p[5]}" value="${money}"></progress><small>速度提升 ${Math.round((SPEEDS_KMH[level + 1] / SPEEDS_KMH[level] - 1) * 100)}% · 稳定 ${Math.min(95, 35 + (level + 1) * 2.8 + (equipmentLevel >= 2 ? 15 : 0)).toFixed(0)}% · ${p[4]} 箱 · 还需约 ${Math.ceil(Math.max(0, p[5] - money) / 24)} 单</small>` : "<b>专业骑手 · 座驾已满级</b>";
  qs("#packing-hint").textContent = isTraveling ? resting ? "体力不足 · 原地恢复中" : "骑手正在路上" : allItems().some(P => P.body && !P.locked) ? "请先装箱 · 可继续接单，装箱后自动前往下一店" : activeOrders.some(P => !P.picked) ? "前往取餐处后才能装箱" : activeOrders.length ? "已到店 · 请装箱后出发送达" : "接单后自动前往取餐处";
  renderGoButton();
  qs("#money").textContent = `¥ ${money.toLocaleString("zh-CN", {
    maximumFractionDigits: 0
  })}`;
  qs("#done").textContent = String(done).padStart(2, "0");
  qs("#capacity").textContent = ` / ${VEHICLES[level][4]} 箱 · ${VEHICLES[level][0]}`;
  qs("#vehicle").innerHTML = `<b style="font-size:20px">${level === 0 || level < 6 ? "♧" : level < 13 ? "ϟ" : "◆"} ${VEHICLES[level][0]}</b> <span class="tag">时速 ${SPEEDS_KMH[level]} km/h</span>`;
  qs("#count").textContent = `${allItems().length} 件餐品 · 占用 ${Math.round(packedVolume() / (VEHICLES[level][2] * VEHICLES[level][3] * VEHICLES[level][4]) * 100)}%`;
  qs("#up").textContent = level < VEHICLES.length - 1 ? `升级为${VEHICLES[level + 1][0]}　 ¥${VEHICLES[level + 1][5]}` : "✓ 已达最高运力";
  qs("#equipment").textContent = equipmentLevel < 2 ? `${equipmentLevel === 0 ? "保温内胆 · 配送费 +20%" : "减震支架 · 稳定性 +15"}　¥${equipmentLevel === 0 ? 45 : 90}` : "✓ 保温与减震已配齐";
  qs("#orders").innerHTML = availableOrders.map(P => `<div class="order ${previewOrder?.id === P.id ? "selected-order" : ""}" data-preview="${P.id}" tabindex="0" role="button" aria-label="预览${P.name}路线" aria-pressed="${previewOrder?.id === P.id}"><div class="row"><small>#${String(P.id).padStart(3, "0")} · ${P.food[0]} ×${P.items.length}</small><div class="order-cost"><span class="price">¥${P.fee}</span><span class="stamina-cost">⚡ 预计耗体力 ${staminaCostOfOrder(P).toFixed(1)}</span></div></div><h3>${P.name}</h3><p>取 ${P.name} → 送 ${["青禾公寓", "湖畔小区", "创意园", "梧桐里"][P.id % 4]}</p><div class="row"><small>约 ${((Math.abs(P.a.x - P.b.x) + Math.abs(P.a.y - P.b.y)) / 300).toFixed(1)} km · 预计 ${Math.ceil(timeLimitSeconds(P) / 60)} 分钟时限 · 货值 ¥${P.value} · ${tiltText(P)}</small><span class="preview-link">查看路线 →</span></div></div>`).join("");
  document.querySelectorAll("[data-preview]").forEach(P => {
    const b = () => {
      previewOrder = availableOrders.find(T => T.id === +P.dataset.preview);
      renderAll();
      openDialog("map", "orders");
      followRider = false;
      centerMapOn(previewOrder.a);
      toast("预览路线 · 接单后先前往取餐处");
    };
    P.onclick = b;
    P.onkeydown = T => {
      if (T.target === P && (T.key === "Enter" || T.key === " ")) {
        T.preventDefault();
        b();
      }
    };
  });
  saveGame();
}
qs("#auto").onchange = p => {
  autoDispatch = p.target.checked;
  if (autoDispatch && !activeOrders.length && !rewardShowing) {
    acceptOrder(availableOrders[0].id);
  }
};
qs("#up").onclick = () => {
  if (activeOrders.length || isTraveling) {
    return toast("请先完成当前订单再升级");
  }
  if (!(level >= VEHICLES.length - 1)) {
    if (money < VEHICLES[level + 1][5]) {
      return toast("收入不足，多送几单就能升级");
    }
    money -= VEHICLES[++level][5];
    rebuildPackBodies();
    renderAll();
    toast("升级成功，运力提升！");
  }
};
qs("#equipment").onclick = () => {
  let p = equipmentLevel ? 90 : 45;
  if (equipmentLevel !== 2) {
    if (money < p) {
      return toast("收入不足");
    }
    money -= p;
    equipmentLevel++;
    engine.gravity.y = 0.6;
    allItems().forEach(P => {
      if (P.body) {
        P.body.frictionAir = equipmentLevel === 2 ? 0.08 : 0.01;
      }
    });
    renderAll();
    toast("装备已安装");
  }
};
let dragConstraint = null;
function clampItemToBox(p) {
  if (!p.locked || !p.box) {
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
  } else if (body.bounds.max.y > 380) {
    f = 380 - body.bounds.max.y;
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
  const {
    box,
    body
  } = p;
  const f = (body.bounds.max.x - body.bounds.min.x) / 2;
  const e = (body.bounds.max.y - body.bounds.min.y) / 2;
  return {
    x: Math.max(box.x + f, Math.min(box.x + box.w - f, P.x)),
    y: Math.max(box.y + e, Math.min(380 - e, P.y))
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
packCanvas.onpointerdown = p => {
  const P = packPointerPos(p);
  const b = allItems().reverse().find(T => T.body && !T.flying && Rt.Query.point([T.body], P).length);
  if (b) {
    activeDragItem = b;
    draggingItem = b;
    Body.setStatic(b.body, false);
    packCanvas.setPointerCapture(p.pointerId);
    dragConstraint = Constraint.create({
      pointA: clampDragTarget(b, P),
      bodyB: b.body,
      pointB: {
        x: 0,
        y: 0
      },
      stiffness: 0.15,
      damping: 0.2,
      length: 0
    });
    Composite.add(engine.world, dragConstraint);
  }
};
packCanvas.onpointermove = p => {
  if (dragConstraint && draggingItem) {
    dragConstraint.pointA = clampDragTarget(draggingItem, packPointerPos(p));
  }
};
packCanvas.onpointerup = endDrag;
packCanvas.onpointercancel = endDrag;
packCanvas.onlostpointercapture = endDrag;
qs("#continue-orders").onclick = () => openDialog("orders");
qs("#go").onclick = () => {
  if (isPreviewSelected()) {
    return acceptOrder(previewOrder.id);
  }
  if (isTraveling) {
    return;
  }
  if (!activeOrders.length) {
    return toast("先接一单开始吧");
  }
  packItemsInsideBoxes();
  if (isTraveling) {
    return;
  }
  if (allItems().some(b => !b.locked)) {
    return toast("还有餐品没装好，请完整放入配送箱");
  }
  previewOrder = null;
  isTraveling = true;
  let p = activeOrders.map(b => ({
    ...b.b,
    pick: false,
    o: b
  }));
  route = [];
  let P = {
    ...riderPos
  };
  while (p.length) {
    p.sort((f, e) => Math.abs(f.x - P.x) + Math.abs(f.y - P.y) - (Math.abs(e.x - P.x) + Math.abs(e.y - P.y)));
    let b = p.findIndex(f => true);
    let T = p.splice(b, 1)[0];
    if (T.pick) {
      T.o.picked = true;
    }
    route.push(...legPoints(P, T));
    P = T;
  }
  measureRoute();
  renderAll();
  openDialog("map");
  toast("路线已规划，开始送达");
};
let wasFollowingRider = false;
let lastFrameTime = performance.now();
function gameLoop(p) {
  let P = Math.min((p - lastFrameTime) / 1000, 0.04);
  lastFrameTime = p;
  stamina = Math.min(100, stamina + STAMINA_REGEN_PER_SEC * P);
  if (resting && stamina >= 5) {
    resting = false;
  }
  renderStamina();
  Engine.update(engine, Math.min(P * 1000, 16));
  allItems().forEach((T, f) => {
    if (T.body) {
      if (T.locked) {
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
    let s = speedUnitsPerSec();
    let r = Math.min(boostBudget, l);
    let d = Math.min(s * P + r, stamina / STAMINA_PER_KM[level] * 300);
    boostBudget -= r;
    if (l > 0 && d > 0) {
      riderHeading = Math.atan2(e, f);
    }
    const n = Math.min(l, d);
    stamina = Math.max(0, stamina - n / 300 * STAMINA_PER_KM[level]);
    applyBumps(n / s);
    if (stamina <= 0.000001) {
      stamina = 0;
      resting = true;
      boostBudget = 0;
      toast("体力耗尽，正在原地休息恢复");
    }
    if (l <= d) {
      if (!resting) {
        boostBudget += Math.max(0, d - l);
      }
      riderPos = {
        x: T.x,
        y: T.y
      };
      route.shift();
      if (T.o) {
        if (T.pick) {
          T.o.picked = true;
          T.o.items.forEach((c, o) => {
            c.appearedAt = performance.now();
            c.body = c.k === 2 || c.k === 3 ? Bodies.trapezoid(packCenterX() + (o - (T.o.items.length - 1) / 2) * 80, 65 + o * 42, c.food[1], c.food[2], 0.22, {
              restitution: 0.08,
              friction: 0.7
            }) : Bodies.rectangle(packCenterX() + (o - (T.o.items.length - 1) / 2) * 80, 65 + o * 42, c.food[1], c.food[2], {
              restitution: 0.08,
              friction: 0.7
            });
            c.body.frictionAir = equipmentLevel === 2 ? 0.08 : 0.01;
            Body.setStatic(c.body, true);
            Composite.add(engine.world, c.body);
          });
          openDialog("pack");
          requestAnimationFrame(() => animatePickupFlight(T.o));
          toast(`已到店：${T.o.name}，请装箱后出发`);
        } else {
          let c = Math.round(T.o.fee * (equipmentLevel >= 1 ? 1.2 : 1));
          T.o.items.forEach(updateTiltDamage);
          T.o.compensation = T.o.items.reduce((acc, item) => acc + (item.compensation || 0), 0);
          T.o.maxTilt = Math.max(...T.o.items.map(o => o.maxTilt || 0));
          T.o.grossFee = c;
          c -= T.o.compensation || 0;
          money += c;
          done++;
          T.o.items.forEach(o => Composite.remove(engine.world, o.body));
          activeOrders = activeOrders.filter(o => o !== T.o);
          if (previewOrder === T.o) {
            previewOrder = null;
          }
          renderAll();
          queueReward(T.o, c);
        }
      }
      if (!route.length) {
        boostBudget = 0;
        isTraveling = false;
        renderAll();
        if (autoDispatch && !activeOrders.length && !rewardShowing) {
          acceptOrder(availableOrders[0].id);
        }
      }
    } else {
      riderPos.x += f / l * d;
      riderPos.y += e / l * d;
    }
  }
  wasFollowingRider = !!(isTraveling && !resting && route.length);
  qs("#status").textContent = resting && isTraveling ? "体力不足 · 原地恢复" : previewOrder ? `路线预览 · ${previewOrder.name}` : isTraveling ? activeOrders.some(T => !T.picked) ? "● 前往取餐处" : "● 配送途中" : activeOrders.length ? "等待装箱出发" : "● 自由接单";
  if (followRider && mapScroller.clientWidth) {
    centerMapOn(riderPos);
  }
  renderFrameUI();
  drawMap();
  drawPack();
  requestAnimationFrame(gameLoop);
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
    mapCtx.lineDashOffset = isTraveling && !resting && !matchMedia("(prefers-reduced-motion: reduce)").matches ? -(performance.now() * 0.06) % 30 : 0;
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
        const f = p.deadline ? Math.ceil((p.deadline - Date.now()) / 1000) : timeLimitSeconds(p);
        const e = Math.abs(f);
        const l = `${String(Math.floor(e / 60)).padStart(2, "0")}:${String(e % 60).padStart(2, "0")}`;
        const s = p.deadline ? f < 0 ? `已超时 ${l}` : `剩余 ${l}` : `时限 ${l}`;
        mapCtx.font = "bold 24px sans-serif";
        const r = mapCtx.measureText(s).width + 24;
        const d = Math.max(r / 2 + 4, Math.min(1796 - r / 2, P.x));
        const n = P.y + 43;
        mapCtx.fillStyle = f <= 30 && p.deadline ? "#ac4638" : "#254d3e";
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
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }
  const dialogDeliveryElement = document.querySelector("#dialog-delivery");
  const b = mapScroller.getBoundingClientRect();
  const T = mapCanvas.getBoundingClientRect();
  const f = packCanvas.getBoundingClientRect();
  const e = dialogDeliveryElement.getBoundingClientRect();
  const l = Math.max(b.left + 16, Math.min(b.right - 16, T.left + p.a.x * T.width / mapCanvas.width));
  const s = Math.max(b.top + 16, Math.min(b.bottom - 16, T.top + p.a.y * T.height / mapCanvas.height));
  p.items.forEach((r, d) => {
    r.flying = true;
    const divElement = document.createElement("div");
    divElement.className = "pickup-flight";
    divElement.textContent = ["便当", "寿司", "咖啡", "汤面", "披萨"][r.k];
    const c = r.food[1] * f.width / packWidth();
    const o = r.food[2] * f.height / 400;
    Object.assign(divElement.style, {
      left: `${l - e.left}px`,
      top: `${s - e.top}px`,
      width: `${c}px`,
      height: `${o}px`,
      background: r.food[3]
    });
    dialogDeliveryElement.append(divElement);
    const t = f.left + r.body.position.x * f.width / packWidth() - e.left;
    const a = f.top + r.body.position.y * f.height / 400 - e.top;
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
  packCtx.setTransform(1, 0, 0, 1, 0, 0);
  packCtx.clearRect(0, 0, 900, 400);
  packCtx.save();
  packCtx.scale(900 / packWidth(), 1);
  packCtx.fillStyle = "#f8e8c9";
  packCtx.fillRect(0, 0, packWidth(), 140);
  packCtx.strokeStyle = "#d9c8a6";
  packCtx.setLineDash([5, 5]);
  packCtx.beginPath();
  packCtx.moveTo(12, 140);
  packCtx.lineTo(packWidth() - 12, 140);
  packCtx.stroke();
  packCtx.setLineDash([]);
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
  packCtx.fillStyle = "#9aa38f";
  packCtx.font = "12px sans-serif";
  packCtx.fillText(allItems().some(p => p.body && !p.locked) ? "↓ 餐品已备好 · 拖入箱内" : activeOrders.length ? "已装箱 / 等待取餐" : "尚未接单 · 暂无可装餐品", 20, 28);
  allItems().forEach(p => {
    if (!p.body) {
      return;
    }
    let p_body = p.body;
    packCtx.save();
    packCtx.translate(p_body.position.x, p_body.position.y);
    packCtx.rotate(p_body.angle);
    const matches = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (p.flying) {
      packCtx.restore();
      return;
    }
    if (!matches && p.packedAt) {
      const f = (performance.now() - p.packedAt) / 400;
      if (f < 1) {
        packCtx.shadowColor = "#74a75b";
        packCtx.shadowBlur = 22 * (1 - f);
      }
    }
    packCtx.fillStyle = p.food[3];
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
    packCtx.fillText(["便当", "寿司", "咖啡", "汤面", "披萨"][p.k], 0, 0, p.food[1] - 8);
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
      const s = p_body.position.y + p.food[2] / 2 - 9;
      packCtx.fillStyle = "#b93830";
      packCtx.beginPath();
      packCtx.roundRect(l - e / 2, s - 11, e, 22, 5);
      packCtx.fill();
      packCtx.fillStyle = "#fff";
      packCtx.fillText(f, l, s);
      packCtx.restore();
    }
  });
  packCtx.restore();
}
renderAll();
requestAnimationFrame(gameLoop);
globalThis.__OHMYGAME_PLAYTEST__ = {
  snapshot: () => ({
    money,
    level,
    done,
    active: activeOrders.map(p => ({
      id: p.id,
      itemCount: p.items.length,
      items: p.items.map(P => ({
        locked: !!P.locked,
        inside: isInsidePackBox(P)
      })),
      tolerance: p.tolerance,
      value: p.value,
      maxTilt: p.maxTilt || 0,
      compensation: p.compensation || 0,
      locked: !!p.locked,
      dynamic: p.body ? !p.body.isStatic : false,
      inside: isInsidePackBox(p),
      remainingSeconds: Math.ceil((p.deadline - Date.now()) / 1000)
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
    speedKmh: SPEEDS_KMH[level],
    stamina,
    resting,
    bumpCount
  })
};
