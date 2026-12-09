# 逆向流程（可复现）

## 0. 目标

把 <https://www.ohmygame.ai/g/92rn54> 的发布包还原成可读、可运行、可验证的本地源码，并证明还原版与原始 bundle 行为一致。

## 1. 找到真实游戏地址

发布页把游戏放在 iframe 中：

```text
https://g-f1c4d388-9694-4a14-b6cc-91b596fa7e39.ohmygame.zone/
```

直接抓 iframe 页面，而不是抓发布页外壳。

## 2. 镜像静态资源

```powershell
$base = "https://g-f1c4d388-9694-4a14-b6cc-91b596fa7e39.ohmygame.zone"
Invoke-WebRequest "$base/" -OutFile raw/index.html
Invoke-WebRequest "$base/assets/index-jIiK9yg-.js" -OutFile raw/assets/index-jIiK9yg-.js
Invoke-WebRequest "$base/assets/index-e7y-T-5o.css" -OutFile raw/assets/index-e7y-T-5o.css
Invoke-WebRequest "$base/city.png" -OutFile raw/city.png
```

再用无头浏览器打开原始 iframe，记录所有运行时请求，确认只有：

- `index.html`
- `assets/index-*.css`
- `assets/index-*.js`
- `city.png`

没有字体、音频、额外图片或 worker。Cloudflare 挑战脚本不属于游戏资源。

## 3. 判断构建形态

- HTML 只有一个 module script 和一个样式表。
- JS 122,977 字节，27 行，典型 Vite/Rollup 压缩产物。
- 搜索 `sourceMappingURL`：没有 Source Map。
- 搜索 `Phaser`、`Pixi`：没有；只有 Canvas 2D。
- 搜索 `matter`：matter-js 被内联在同一个 bundle。
- bundle 末尾自带 `globalThis.__OHMYGAME_PLAYTEST__` 快照钩子，可作为行为测试接口。

## 4. Wakaru 反编译

```powershell
& 'C:\zuihouyiwu\node_modules\@wakaru\cli-win32-x64\wakaru.exe' `
  'C:\zhenzuihouyiwu\raw\assets\index-jIiK9yg-.js' `
  --unpack -o 'C:\zhenzuihouyiwu\src\wakaru'
```

输出：

```text
chunk_b.js    535 B
entry.js      387,885 B / 7,113 行
```

Wakaru 把 Vite 的 modulepreload 辅助函数拆成 `chunk_b.js`，其余全部在 `entry.js`。

## 5. 修正反编译结构问题

Wakaru 把原本独立的 modulepreload polyfill IIFE 与后面的游戏代码合并了。直接运行会在现代浏览器里提前 `return`，导致整个游戏不初始化。

`tools/build-readable.cjs` 的 `normalizePolyfill()` 做两件事：

1. 在 `MutationObserver(...).observe(...)` 之后补 `})();`，结束 polyfill IIFE。
2. 删除文件末尾多余的 `})();`。

修正后，游戏代码回到模块顶层，和原 bundle 的执行结构一致。

## 6. 拆出第三方物理引擎

原 bundle 中 matter-js 的边界：

```text
var $t = ...            // 全局对象
function cn(p) { ... }  // ESM default 兼容
function dn() { ... }   // matter-js UMD 工厂
var vn = dn();
const Rt = cn(vn);
const { Engine, Bodies, Body, Composite, Constraint } = Rt;
```

`extractVendor()` 按文本标记把这一段切到 `src/game/vendor/matter.js`，末尾补：

```js
const Matter = Rt;
export { Engine, Bodies, Body, Composite, Constraint, Matter };
```

游戏源码改为从 vendor 模块 import，得到干净的“游戏 / 引擎”边界。

## 7. 绑定级语义重命名

使用 `@babel/parser` + `@babel/traverse`：

1. 解析为 ESM。
2. 取 `Program` scope。
3. 对 `RENAMES` 中的每个名字执行 `scope.rename(old, new)`。

这样只改绑定与引用，不会误改：

- 对象属性名（如快照里的 `id`、`money`）
- 存档字段名（`equip`、`saveVersion`）
- 其他作用域里的同名局部变量

共重命名 101 个顶层绑定，映射见 `docs/03-symbol-map.md`。

## 8. 抽取数据

`tools/extract-data.cjs` 用 Babel 找到 `VEHICLES`、`FOODS`、`SHOPS`、`SPEEDS_KMH`、`STAMINA_PER_KM` 等声明，用 `path.evaluate()` 求值，再补充派生字段：

- 每级配送箱画布宽度
- 每级容量
- 每级基础稳定性
- 餐品体积、货值、倾角

输出 `data/lane-delivery-data.json`。

## 9. 行为基线与对照

### 本地可运行页面

`local/index.html` 加载 `src/game/lane-delivery.readable.js`，`city.png` 放在同目录，保证 `new Image().src = "./city.png"` 的相对路径正确。

### 固定随机种子

原游戏的订单份数使用 `Math.random()`。测试在页面加载前注入 mulberry32：

```js
let a = seed >>> 0;
Math.random = () => { ... };
```

这样两次加载会生成完全相同的订单。

### 基线

`tools/baseline.cjs` 记录：

1. 初始快照
2. 预览第一单
3. 确认接单
4. 移动 1.4 秒
5. 点击加速
6. 刷新后的持久化状态

输出 `data/playtest-baseline.json`。

### 原版 vs 可读版

`tools/parity.cjs` 用两个隔离的 browser context 分别加载：

- `raw/index.html`（原始压缩 bundle）
- `local/index.html`（可读源码）

在相同种子下比较 7 项结果：

1. 初始 `__OHMYGAME_PLAYTEST__.snapshot()`
2. 初始订单列表 DOM
3. 骑手 UI 文本
4. 预览快照
5. 接单快照（去掉时间相关字段）
6. 接单订单明细
7. 接单瞬间仍在起点附近（帧相关坐标只做范围检查）

结果：**7/7 全一致**。

### 端到端

`tools/full-run.cjs` 用同一套 UI 操作跑完整一单：

1. 预览并接第一单；
2. 连点加速到取餐点；
3. 用真实鼠标事件把餐品从备餐区拖进配送箱；
4. 确认餐品锁定；
5. 再次出发并加速到送达点；
6. 检查结算：订单清空、`money = 18`、`done = 1`、结算弹窗打开。

结果：**10/10 断言通过**，输出 `data/full-run-baseline.json`。

## 10. 公式验收

`tools/verify.cjs` 做 77 项检查，覆盖：

- 20 级车辆数据
- 5 种餐品
- 订单配送费 / 货值 / 体力消耗 / 时限
- 赔偿比例
- 保温加成
- 配送箱宽度与容量
- 基线 DOM 与快照
- esbuild 完整打包

运行：

```powershell
node tools/build-readable.cjs
node tools/extract-data.cjs
node tools/serve.cjs 4317
node tools/smoke.cjs
node tools/baseline.cjs
node tools/parity.cjs
node tools/verify.cjs
```

## 11. 优化改造与流水线变更（2026-12-09）

自 M1 起本项目进入二阶段（玩法优化改造），流水线关系相应调整：

- **真源迁移**：`src/game/lane-delivery.readable.js` 成为唯一真源。
  `build-readable.cjs` 加了防覆盖护栏（输出比 `src/wakaru/entry.js` 新时拒绝执行，需 `--force`），
  `src/wakaru/` 保留为原始反编译取证。
- **parity.cjs 退役为 legacy**：M1 提交（`aed2d1d`）是最后一次 7/7 等价的证明点；
  M2 起 readable 有意偏离原版，脚本改为信息模式（打印差异但默认退出码 0，`--strict` 可恢复硬失败）。
- **extract-data 方向**：从 readable.js 的具名结构导出 `lane-delivery-data.json` v2（含 M2/M4 新常数与 `mechanics` 节）。
- **verify.cjs**：从"对照原版数值"改为"校验新公式 + 源码关键行为存在性 + 重录基线"（131 项）。
- **replay.cjs（新增）**：固定种子 + 固定步长 + 渲染抑制的确定性回放，
  动作脚本按 tick 精确注入；M3 性能重构的行为等价门禁（golden：`data/replay-golden.json`）。
- **full-run.cjs**：17 项端到端断言，含 A2 几何拦截四例、A3 游戏时钟、A1 死锁回归
  （途中接第三单不再搁置）与 M4 结算账目恒等式。

当前验收命令：

```powershell
node tools/serve.cjs 4317
node tools/extract-data.cjs
node tools/smoke.cjs
node tools/replay.cjs            # 首次用 --record 录 golden
node tools/baseline.cjs
node tools/verify.cjs
node tools/full-run.cjs
node tools/parity.cjs            # 可选：查看与原版的历史差异
```

