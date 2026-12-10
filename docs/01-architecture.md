# 架构说明

> 本文 §1–§7 描述**原版**（逆向取证，不再随代码更新）。
> 优化改造（M1–M4）后的结构变化见 §8。

## 1. 发布包形态

原游戏是一个 Vite 构建的单页应用：

```text
index.html
assets/index-jIiK9yg-.js    122,977 B，27 行，压缩后的单 bundle
assets/index-e7y-T-5o.css   25,989 B
city.png                    3,297,321 B
```

- 没有 Source Map。
- 没有 Phaser/Pixi；地图、装箱、骑手、餐品全部用 Canvas 2D 手绘。
- 物理引擎 matter-js 被打包进同一个 bundle，没有单独 chunk。
- 页面结构由 JS 在运行时生成：`#app` 初始为空，脚本先写入一版 HTML，再重排成移动端布局。

## 2. 可读源码的模块边界

`src/game/lane-delivery.readable.js` 顶部只剩两个 import：

```js
import { T } from "./chunk_b.js";
import { Engine, Bodies, Body, Composite, Constraint, Matter as Rt } from "./vendor/matter.js";
```

`Matter as Rt` 保留原代码里的 `Rt.Query.point(...)`（装箱画布命中测试）调用。

- `chunk_b.js`：Vite 的 modulepreload 辅助函数。
- `vendor/matter.js`：从原 bundle 的 `dn()` UMD 工厂中拆出的 matter-js，末尾导出 `Engine/Bodies/Body/Composite/Constraint`。
- 其余约 1,200 行是游戏本体，位于模块顶层。

### 为什么会有 IIFE 修正

Wakaru 1.18.0 把 Vite 的 modulepreload polyfill 和后面的游戏代码错误地合并成了同一个 IIFE：

```js
(() => {
  const relList = document.createElement("link").relList;
  if (relList?.supports?.("modulepreload")) return; // 现代浏览器直接 return
  // …游戏代码全被包在后面…
})();
```

原压缩代码里 polyfill 是一个独立的 `(function(){…})()`，`observe()` 之后立即结束。`tools/build-readable.cjs` 的 `normalizePolyfill()` 会在 `observe(...)` 后补上 `})();`，并移除文件末尾多余的 `})();`。这是本次逆向中唯一需要修正的反编译结构问题。

## 3. 初始化顺序

`lane-delivery.readable.js` 从上到下执行：

1. **modulepreload polyfill**（现代浏览器直接返回）。
2. **读取存档**：`localStorage["delivery-save"]`，字段 `{ saveVersion, money, level, equip, done, stamina }`。
3. **写入初始 HTML**：header、main、rider-panel、orders、packing、upgrade、toast。
4. **重排移动端布局**：
   - 把地图/装箱面板移入 `delivery-content`；
   - 生成 `dialog-orders`、`dialog-delivery` 两个 `<dialog>`；
   - 生成 `home-nav`、资产区、体力条、重置数据按钮、恢复体力弹窗。
5. **绑定 canvas**：`#map` 1800×1040，`#pack` 900×400。
6. **创建 matter 引擎**：`engine.gravity.y = 0.6`。
7. **加载 `./city.png`**：异步切片成 5×5 地图贴图，绘制到 1800×1040 的离屏 canvas。
8. **生成 3 个可用订单**（`availableOrders`）。
9. **构建配送箱刚体**（`rebuildPackBodies()`）。
10. **首帧渲染 `renderAll()`**，然后 `requestAnimationFrame(gameLoop)`。

## 4. 运行时状态

| 变量 | 含义 |
| --- | --- |
| `savedGame` | 原始存档对象 |
| `money` / `level` / `equipmentLevel` / `done` | 资产、车辆等级、装备等级、完成单数 |
| `activeOrders` | 已接单，元素含 `items/deadline/a/b/picked/...` |
| `availableOrders` | 接单大厅可接的 3 单 |
| `orderSeq` | 订单自增 id，从 0 开始 |
| `isTraveling` / `route` | 是否在移动、当前路径点数组 |
| `riderPos` / `riderHeading` | 骑手世界坐标与朝向 |
| `stamina` / `resting` | 体力（0–100）与原地休息状态 |
| `previewOrder` | 当前预览/选中的订单 |
| `boostBudget` | 加速按钮积累的“免费前进距离” |
| `bumpAccumulator` / `bumpCount` | 颠簸累计里程与次数 |
| `packBoxes` / `packWallBodies` | 配送箱格子与 matter 静态墙 |
| `mapTexture` | `city.png` 切片后的离屏 canvas |

## 5. 渲染循环

`gameLoop(now)` 每帧：

1. 限制 `dt ≤ 0.04s`，更新体力恢复（+0.08/s）。
2. `Engine.update(engine, min(dt*1000, 16))`。
3. 遍历所有餐品：
   - 已装箱：更新最大倾角、赔偿，并把刚体夹回箱子范围；
   - 未装箱且掉出画布：重置到装箱区上方。
4. `packItemsInsideBoxes()`：完全进入箱子的餐品锁定。
5. 若在移动且未休息：沿 `route` 前进，扣体力，累计颠簸，处理到点事件（取餐/送达）。
6. 更新顶部状态、`renderFrameUI()`、`drawMap()`、`drawPack()`。
7. 下一帧。

`renderAll()` 是“结构性刷新”：更新骑手 SVG、资产、订单列表、按钮文案、进度条，并调用 `saveGame()`。

## 6. 两张画布

### 地图 `#map`（1800×1040）

- `renderCityMap(cityImage)` 把 1254×1254 的原图按 5×5 网格切片，铺成 9×6 左右的街区拼图。
- 叠加虚线路径、取/送点、倒计时气泡、骑手箭头。
- 地图容器可拖动平移，`centerMapOn()` 负责滚动定位。

### 配送箱 `#pack`（900×400）

- matter-js 世界坐标直接对应 900×400。
- 每辆车有 `boxCount` 个格子，格子从 `x=36` 开始，间距 `packWidth+22`，底部 `y=380`。
- 每个格子由三块静态矩形墙围成（底、左、右）。
- 餐品是矩形或梯形刚体；拖拽用 `Constraint`（stiffness 0.15 / damping 0.2）。
- 餐品完全落在任一格子内时锁定为 `locked`，之后仍可在箱内拖动但不能取出。

## 7. 存档

```js
localStorage["delivery-save"] = JSON.stringify({
  saveVersion: 2,
  money, level, equip, done, stamina
});
```

`saveGame()` 在 `renderAll()` 中调用，因此只在结构性刷新时写入；单纯的每帧移动不会实时持久化体力。刷新页面会丢失 `activeOrders`、`route`、`autoDispatch`，但保留资产/车辆/装备/完成数/体力。

## 8. 优化改造后的结构变化（2026-12-09，M1–M6）

### 8.1 数据真源

- `VEHICLES` / `FOODS` 由下标数组改为**具名字段对象**；`SPEEDS_KMH`、`STAMINA_PER_KM` 两个平行数组删除，`kmh`/`staminaPerKm` 并入车辆；货值/容差并入餐品；装备收敛为 `EQUIPMENT`。
- 新增 `PACK` 几何常量组与 `boxLayout(level)`：**配送箱格子布局的唯一真源**，`packWidth()` 与 `rebuildPackBodies()` 都从它派生（原两套公式手工对齐）。
- `tools/build-readable.cjs` 已加防覆盖护栏：`lane-delivery.readable.js` 是唯一真源，重建需显式 `--force`。

### 8.2 运行时新增状态

| 变量 | 含义 |
| --- | --- |
| `gameSec` | 游戏时钟（rAF 推进才累加，后台停摆），deadline 全部挂它 |
| `streak` | 连击数（准时+零赔偿 +1；迟到/破损/退单清零），参与结算与存档 |
| `lastGameHour` | 游戏小时游标，驱动高峰时段切换 `onHourChange()` |
| `lastStretchDay` | 每日 +20 体力赠送去重 |
| `els` / `reducedMotion` | 每帧路径的 DOM 引用缓存与动效偏好单例 |
| `gameSpeed` / `deliveryCards` | M7 速度档（1/2/3，每真实帧推进 N 个 `tickFrame`）与直接送达卡余量 |
| `lastRouteMode` / `tripBumpMult` / `tripSpeedMult` | M6-C 路线档位（fast/smooth/piggyback）与本程颠簸·速度乘子 |
| `nextEventAt` / `rainUntil` / `pendingEventCard` / `eventSuppressed` | M6-D 路上事件节奏、雨天计时、当前卡、测试开关 |
| `rafHandle` | 保存初始 rAF 句柄，`pause()` 才能真正停链（防与 `step()` 双轨致 dt 倒退） |
| `mapZoom` | M8c 地图缩放倍率（0.35–4，基准=按容器高适配原比例），随存档持久化 |

### 8.3 调度与判定

- 新增 `dispatchNext()` 统一调度（接单/装箱锁定/路线走完/结算弹窗关闭共用），修复原版"途中接的新单永远没人取"的死锁。
- 新增 `packBoxFits()` / `canFitRects()` / `canFitIncoming()` 轴对齐装箱判定，替代原"体积×0.72"粗筛；接单拦截 + 装箱面板 `#return-order` 退单救济两层防线。
- 移动块重写：体力上限只约束常规里程，加速里程单独结算不吞（`paid`/`free` 分离）。

### 8.4 存档 v3 → v4 → v5

```js
{ saveVersion: 5, money, level, equip, done, stamina, autoDispatch, streak,
  stretchDay, routeMode, gameSpeed, deliveryCards, riderPos, travel, resting,
  route: [{ x, y, pick, oid }],
  orders: [{ id, k, ..., picked, deadlineLeft, deadlineTotal, items: [{ locked, box, pos, angle, maxTilt }] }] }
```

- 在途订单、刚体位姿、路线、骑手位置、自动派单/路线档位开关全部持久化；deadline 存"剩余秒数"。
- `renderAll` 尾部改为 `scheduleSaveSoon()`（300ms 去抖），gameLoop 每秒兜底、`visibilitychange/pagehide` 强制落盘。
- 旧档真迁移，未知等级不再清零；**v3/v4→v5**：M6/M7 `SPEED_ARCADE` 提速后旧档剩余时限过于宽松 → 恢复时钳进"当前时限 × 0.6"。

### 8.5 回放与测试钩子

`__OHMYGAME_PLAYTEST__` 新增 `pause() / step(n, dtMs, {suppressRender}) / resume() / canFitCount(k, n) / depart(mode) / events(bool) / forceEventKind(name) / useCard() / grantCard(n) / setSpeed(n) / gameHour / streak / deliveryCards / gameSpeed`，配合 `tools/replay.cjs` 实现固定种子 + 固定步长的确定性回放（M3 行为等价门禁）。`events(false)` 供端到端阶段1账目核对关闭随机事件保证确定性。

M7 起 gameLoop 拆为 `tickFrame(P)`（单逻辑帧全部状态推进）+ 外层 `gameLoop`（每真实帧调用 `tickFrame` × `gameSpeed` 次，渲染一次）；到点处理抽为 `processArrival(T)`，与"🎫直接送达卡"的秒完路线（`useDeliveryCard` 循环 shift+processArrival+finishRoute）共用同一结算/出餐逻辑。

### 8.5b M6 决策注入新增函数

- `deadlineFraction()`：手头最紧订单的剩余时限比，驱动 boost 告急翻倍。
- `packScoreOf(order)` + `packScore/loadBonus`：铺箱评分与装载奖励（结算项）。
- `startDeliveryTravel(mode)` + `askRouteMode(onPick)`：路线三档与本程颠簸/速度乘子、选路卡。
- `armNextEvent / rollRoadEvent / showEventCard / detourRoute / forceBumpNow`：路上事件（`rollRoadEvent` 返回命中标签供测试）。
- `SPEED_ARCADE`：世界移速倍率（`speedUnitsPerSec` 内乘入，km/时限/体力派生自动重标）。

### 8.5c gameLoop dt 钳位（M6 稳定性）

`gameLoop` 顶部对 rAF/step 混用时可能出现的非有限或倒退 dt 做钳制
（`P = isFinite ? clamp(rawDt, 0, 0.04) : 0`），避免异常帧污染 `gameSec`/`stamina`（真实浏览器后台节流也会给巨大 dt，属通用健壮性）。

### 8.6 表现层

- `local/index.html` 不再引用 `raw/`：使用 `local/assets/local.css`（原版样式的工作副本）+ `local/assets/overlay.css`（全部新增样式，`ld-` 前缀）。`raw/` 保持原版镜像只读。
- **M8 主屏重排**：`main` = 地图面板 + 背包面板（M8b 起）+ `#ui-vault`（只剩升级冗余面板与小贴士）；
  弹窗仅剩 `dialog-orders`（大厅）与 `dialog-delivery`（装箱）；header 左上角为金币芯片（`#money` 本体迁移）；
  底部 homeNav 已删除，装箱入口 = 地图标题栏 📦 芯片，大厅入口待后续指定。
  覆盖层修正两处原版移动端样式：`.bar` 恢复显示、toast 移回底部。
- **M8b**：地图画布不再被原版 `width:100%;height:100%` 拉伸，改为保持 1800:1040 原比例
  （`width:auto;height:100%`，横向由 mapScroller 平移）；`centerMapOn` 由写死 0.5 改为按实际渲染缩放换算。
  骑手背包（立绘/成长/装备）移入主屏地图下方。页面滚动由 `#app{height:100dvh;overflow:auto}` 承担。
- **M8c**：地图自由缩放 0.35×–4×（滚轮/双指/＋－按钮，只改画布 CSS 尺寸，`mapZoom` 随存档持久化）。
  playtest 新增 `setZoom(z)`，`snapshot()` 增加 `mapZoom`。
- **M9 主屏常驻化**：`main` = 地图面板 + **常驻装箱面板** + 背包（骑手立绘）+ 隐藏 vault；
  装箱面板高度由 `syncPackPanelHeight()` 按"单屏剩余空间"设定（首屏底边对齐视口）；
  画布 `flex:1` 撑满面板（拖拽坐标按 `getBoundingClientRect` 换算，拉伸不影响命中）。
  配送弹窗彻底移除，`dialog` 仅剩接单大厅 / 骑手成长 / 今日收益（看广告领收益，M18 起不限次数）；
  进行中订单列表迁入接单大厅，选路卡与路上事件卡挂到地图容器（`mapShell`）；
  金币 chip 增加"＋"按钮（M18 起看广告不限次数，`adDay/adCount` 字段已移除）。
- **M10 全自动核心循环**：大厅点单即 `acceptOrder`（取消"预览→确认接单"两段式与 #go 按钮）；
  到店 `processArrival` 出餐后 `autoPackOrder()` 按箱位货架式落位并直接锁定，随后 `dispatchNext()`
  固定以 `"fast"` 自动出发；结算/路线走完由 `finishRoute → dispatchNext` 继续调度，全程无需玩家操作。
  选路卡 `askRouteMode` 保留为遗留函数但不再进入日常流程；送达卡系统整体删除。
  新增免责卡：`indemnityCards`（初始 1，¥30 可购，每日限购 3 张：`indemnityBuyDay/indemnityBuyCount`）；
  M18 起取消途中使用与 `tripIndemnity`，改为在**每次结算奖励弹窗**里点「可使用」抵扣本单超时扣款与撒漏赔偿（`order.indemnity` 标记）。
  `main` 不再含骑手面板（并入 `#dialog-growth`）；底部三按钮 = 接单大厅 / 升级装备 / 免责卡。
