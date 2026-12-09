

> ⚠️ **真源声明（2026-12-09 起）**：`src/game/lane-delivery.readable.js` 已进入玩法优化改造，是本项目的**唯一真源**。
> 请勿再运行 `tools/build-readable.cjs` 重生成它（脚本已加防覆盖护栏，需 `--force` 才会执行）。
> `raw/` 保持原版发布包镜像不再改动；`parity.cjs` 在改造里程碑内逐步退役为历史取证工具。

## 快速运行

```powershell
node tools/serve.cjs 4317
```

打开 <http://127.0.0.1:4317/local/index.html>。

- `local/index.html`：加载可读源码的本地页面
- `raw/index.html`：原发布包（压缩后的原始 bundle），用于对照

## 常用命令

```powershell
# 1. 从 wakaru 输出重建可读源码（拆 vendor + 语义重命名）
node tools/build-readable.cjs

# 2. 从可读源码抽取静态数据
node tools/extract-data.cjs

# 3. 冒烟测试：加载、DOM、playtest 快照
node tools/smoke.cjs

# 4. 记录行为基线（固定随机种子）
node tools/baseline.cjs

# 5. 原发布包 vs 可读源码 行为对照
node tools/parity.cjs

# 6. 端到端：接单 → 到店 → 装箱 → 送达 → 结算
node tools/full-run.cjs

# 7. 数据/公式/构建验收
node tools/verify.cjs
```

> 这些脚本复用 `C:\zuihouyiwu\node_modules` 里的 `puppeteer-core`、`esbuild`、`@babel/*`，所以不需要在本目录重复安装依赖。

## 目录

```text
raw/                       原发布包镜像（HTML/CSS/JS/city.png）
src/wakaru/                Wakaru 1.18.0 反编译中间产物
src/game/
  lane-delivery.readable.js  可读游戏源码（101 个绑定语义化）
  vendor/matter.js          从 bundle 中拆出的 matter-js
  chunk_b.js                Vite modulepreload 辅助函数
local/                     本地可运行页面 + city.png
data/
  lane-delivery-data.json  车辆/餐品/订单/公式数据
  playtest-baseline.json   固定种子下的行为快照
tools/                     构建、抽取、测试、服务脚本
docs/                      架构、系统、符号表、逆向流程、差异说明
```

## 验收结果

- `verify.cjs`：**77 项检查通过**
- `parity.cjs`：原发布包与可读源码在相同随机种子下 **7 项对照全部一致**（初始快照、订单列表、骑手 UI、预览、接单、订单明细）
- `full-run.cjs`：**10 项端到端断言通过**（接单 → 到店生成餐品 → 拖入箱子锁定 → 送达 → ¥18 结算）
- `smoke.cjs`：无页面错误；两张 canvas 尺寸正确（1800×1040 / 900×400）



