

> ⚠️ **真源声明（2026-12-09 起）**：`src/game/lane-delivery.readable.js` 已进入玩法优化改造，是本项目的**唯一真源**。
> 请勿再运行 `tools/build-readable.cjs` 重生成它（脚本已加防覆盖护栏，需 `--force` 才会执行）。
> `raw/` 保持原版发布包镜像不再改动；`parity.cjs` 在改造里程碑内逐步退役为历史取证工具。

## 快速运行

**Windows 一键启动**：双击项目根目录的 `一键启动.cmd`——自动启动本地服务器并打开默认浏览器；
如果端口已被占用会直接打开游戏页面。关闭黑窗口即停止服务器。

也可以手动启动：

```powershell
node tools/serve.cjs 4317
```

打开 <http://127.0.0.1:4317/local/index.html>。

- `local/index.html`：加载可读源码的本地页面
- `raw/index.html`：原发布包（压缩后的原始 bundle），用于对照

## 常用命令

```powershell
# 1.（已锁）从 wakaru 输出重建可读源码 —— 改造后需 --force 才允许覆盖真源
node tools/build-readable.cjs

# 2. 从可读源码抽取静态数据（v2：含优化版常数与 mechanics）
node tools/extract-data.cjs

# 3. 冒烟测试：加载、DOM、playtest 快照
node tools/smoke.cjs

# 4. 记录行为基线（固定随机种子）
node tools/baseline.cjs

# 5. 确定性回放：固定种子+固定步长（首次 --record 录 golden）
node tools/replay.cjs

# 6. 原发布包 vs 可读源码 行为对照（LEGACY：信息模式，仅供历史取证）
node tools/parity.cjs

# 7. 端到端：接单 → 到店 → 装箱 → 送达 → 结算 + A1/A2/A3 回归
node tools/full-run.cjs

# 8. 数据/公式/构建验收
node tools/verify.cjs
```

> 这些脚本复用 `C:\zuihouyiwu\node_modules` 里的 `puppeteer-core`、`esbuild`、`@babel/*`，所以不需要在本目录重复安装依赖。

## 目录

```text
raw/                       原发布包镜像（只读取证，不再改动）
src/wakaru/                Wakaru 1.18.0 反编译中间产物
src/game/
  lane-delivery.readable.js  唯一真源（逆向重命名 + M1–M4 优化改造）
  vendor/matter.js          从 bundle 中拆出的 matter-js
  chunk_b.js                Vite modulepreload 辅助函数（已从游戏移除，留作取证）
local/                     本地可运行页面 + city.png
  assets/local.css          原版样式工作副本（copy of raw/）
  assets/overlay.css        优化版新增样式（ld- 前缀）
  assets/game-*-bridge.js     Lamps 平台 bridge（排行榜/进度/激励视频/状态栏/公共信息）
  assets/game-*-platform.js   Lamps 平台入口（对应能力，本地降级）
  lamps-devtool.html        Lamps 本地开发工具宿主页（mock 父页面，非游戏入口）
data/
  lane-delivery-data.json   静态数据与公式（v2，源=可读源码）
  playtest-baseline.json    固定种子下的行为快照
  full-run-baseline.json    端到端结果快照
  replay-golden.json        确定性回放 golden（3000→10200 tick 动作脚本）
tools/                     构建、抽取、测试、回放、服务脚本
docs/                      架构、系统、符号表、逆向流程、差异说明（含改造记录）
```

## 验收结果（M1–M8 后，2026-12-10）

- `verify.cjs`：**208 项检查通过**（公式镜像、canFit 几何 8 例、M4/M6/M7/M8/M9/M10/M11/M12/M13/M14 机制、存档 v5、源码行为存在性、esbuild 打包）
- `replay.cjs`：固定种子 10200 tick 逐检查点 **零 diff**（含 1×/2×/3× 速度档与送达卡秒达路径）
- `full-run.cjs`：**25 项端到端断言通过**（接单→**送达卡秒到店**→拖箱→**选路出发**→送达→**账目自洽对账**；
  A2 几何拦截 4 例；A1"途中接新单不搁置"回归；A3 游戏时钟；M6-B 净结算非负、
  M6-C 三档路线（平稳/顺路挂取餐尾）、M6-D 四类事件分支与副作用、**M7 送达卡初始 1 张/购卡 ¥25/秒完本程、boost 系统已移除**）
- `parity.cjs`：**M1 提交 `aed2d1d` 处 7/7 等价**（改造前行为对照证明点）；M2 起退役为 legacy 信息模式
- `smoke.cjs`：无页面错误；两张 canvas 尺寸正确（1800×1040 / 900×400）

## 优化改造摘要

| 里程碑 | 内容 | 提交 |
| --- | --- | --- |
| M1 | 具名数据结构 / boxLayout 统一几何 / dispatchNext 修死锁 / canFit 几何拦截+退单救济 / 死代码清理 | `aed2d1d` |
| M2 | gameSec 时钟+超时真罚 / 体力真资源化+小憩 / 加权订单+风险定价 / 后期颠簸有效性 / 存档 v3 | `ec1690f` |
| M3 | els 缓存+脏检查+keyed 列表+事件委托 / matchMedia 单例 / 存档去抖 / replay 工具 | `76fa923` |
| M4 | 连击+高峰时段+准时小费 / ld- 覆盖层样式 / 文档与验收 | `360c625` |
| M5 | 手动控速改造（油门刹车）——**测评后回退**，落盘 `m5-manual-drive` 分支留作可选模式 | `f163af9`(分支) |
| M6 | **不改核心的决策注入**：SPEED_ARCADE 节奏 / boost 配额化+告急翻倍 / 铺箱评分变现 / 出发路线三选一 / 路上随机事件 / 赔偿封顶净非负 / 初始 rAF 句柄修复 | `7bde1b8` |
| M7 | **节奏再压 70%**：SPEED_ARCADE 5→16.7（1× 档行程≈原 30%）/ **1×2×3× 速度档**（逻辑帧倍推，玩法不变）/ **直接送达卡道具**（取代 boost 按钮，一键秒完本程，¥25 可购）/ 存档 v5 | `14e8f27` |
| M8 | **主屏 UI 重排**：资产金币芯片上移左上角 / 地图常驻主屏中央（弹窗只剩装箱）/ 底部导航删除（大厅入口待定） | `495e03f` |
| M8b | 地图保持 1800:1040 **原比例不再拉伸** + `centerMapOn` 按实际缩放换算 / **背包（骑手·成长·装备）移入主屏地图下方** | `cf001ec` |
| M8c | **地图自由缩放 0.35×–4×**（滚轮双击/双指捏合/＋－按钮，焦点缩放，`mapZoom` 存档持久化） | `e365905` |
| M9 | **主屏常驻化**：配送箱面板移入主屏地图正下方并占满单屏剩余高度 / 金币旁＋→看广告领取益弹窗（每日 3 次 +¥15）/ 接单大厅入口=装箱面板"接单大厅"按钮弹窗 / 骑手"成长之路"弹窗 | `e4b8da3` |
| M10 | **全自动核心循环**：大厅点单即接单 → 到店自动装箱（货架落位）→ 自动出发送达 → 结算后自动回调度；底部改为「接单大厅 / 升级装备 / 免责卡」；骑手整块+成长并入「骑手与装备」弹窗；**送达卡彻底移除**，新增免责卡（¥30，途中使用本程免超时扣款与撒漏赔偿） | `6acc7c4` |
| M10b/c | 装箱视图只保留箱体区域、画布与面板按自身比例自适应（不再拉伸压缩） | `852e717` `0087826` |
| M11 | **时间系统**：header 常驻「第N天 HH:MM」游戏时钟，与高峰期同源（11–13 / 17–20 点，订单×费用加成，时钟高峰期高亮）；**大厅单量上调**（平日 6 / 高峰 8）；删除「重置数据」按钮 | `da6443d` |
| M11b/c | 时间平衡（1 秒=1 游戏分钟，时限/倒计时按游戏时间显示）／缩放下限 65%、≥140% 镜头跟随骑手 | `313c3c2` `1e70081` |
| M12 | **路上事件改为暂停时间的模态弹窗**（施工二选一，9 秒默认绕行；弹窗期间时钟/体力/移动冻结） | `c4df3e6` |
| M13 | **顶部排行榜**（Lamps 平台榜单·累计收入，顶栏入口+弹窗，每单结算静默上报；本地预览优雅降级）；移除顶栏「巷里速递」标题 | `1120062` |
| M14 | **平台能力扩展**：云存档（读写+失败闸门+3 秒合并云写）/ 激励视频（真实广告 ok 才发奖）/ 状态栏安全区（--sat）/ 服务器时间做每日边界；devtool 实测四项全通 | 本次提交 |

详见 `docs/02-systems.md` §10（策略内核）与 §11（决策注入）、`docs/05-notes-and-gaps.md`（已解决清单）。



