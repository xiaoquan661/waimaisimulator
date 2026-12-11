# LAMPS SDK 接入验收报告

> 日期：2026-12-11
> 结论：**激励视频、云存档、排行榜三项在本地 dev-tool 环境实测通过**（见 §4）。
> 未在真机 / 正式 LAMPS App 内验证；dev-tool 不提供断网与失败码模拟按钮，相关场景用请求拦截实现（见 §5"测试方法局限"）。

## 1. 核对基准

全部接口按平台正式 Skill 文档 v24 实现，未猜测 API：

| 能力 | 官方文档 | 文档要点 | 代码位置 |
|---|---|---|---|
| 激励视频 | `.claude/skills/lamps-game-rewarded-video/SKILL.md` | `window.LampsGame.showRewardedVideo(options)`；成功 `data.ok === true`；2005 不重试；宿主回包超时 180s | `lane-delivery.readable.js` 广告/免责卡/能量饮料三处按钮 |
| 云存档 | `lamps-game-progress/SKILL.md` | `LampsPlatform.saveGameProgress(progress)` / `getGameProgress()`；返回 `{_id, action: insert\|update}`；null 视为写失败；无记录返回 `ok:true` 空 data | `cloudReadProgress()` / `cloudProgressPayload()` / `saveGameProgress` 调用 |
| 排行榜 | `lamps-game-leaderboard/SKILL.md` | `submitLeaderboardScore(score, gameRankType?, dataLoad?)`、`getLeaderboard`、`getMyLeaderboardRecord`、`getLeaderboardInfo`；榜单 Top 50；整数分 | `submitLbScore` 与排行榜弹窗 |

## 2. 版本与构建信息

| 项 | 值 |
|---|---|
| 游戏版本 | commit `efd5990`（M44：修复顶栏重叠 + 事件倒计时切后台暂停） |
| 源码 | `src/game/lane-delivery.readable.js` 213,426 B，SHA256 `1268D14A48E2DC6108ABD678A1442473F268F57D7FA018F9F76AE505C90085BD` |
| 上传包 | `dist/重生之我送外卖当卷王-upload.zip` 352,436 B，SHA256 `1D8A6A7B06B77741F8F01F36BC3EFBF584D294320E093122CD1436D3CB3FEB6F` |
| 包内游戏脚本 | `game/lane-delivery.readable.js` 213,427 B，SHA256 `328F0C26272781ED889863416EBFECED10DD372E26CFD6FB7C1FD44BABCEBF95`（与源码仅差 `city.webp` 一行） |
| 平台 Skill | v24（`.lamps/skill-version-check-date` = 2026-12-10） |
| dev-tool SDK | `lamps-dev-tool.js` 0.5.0（`https://l1.hoorahgo.com/lamps/creator/qa/lamps-dev-tool.js`，91,243 B） |
| SDK 桥/PaaS 脚本 | 包内 10 个 `assets/game-*-{bridge,platform}.js`；rewarded-video bridge 与官方 v24 资源**代码逐行一致**（仅注释头不同），platform 脚本哈希与官方一致 |
| 设备/环境 | Windows 10 专业版 10.0.18363；Microsoft Edge 158.0.4370.61（headless，puppeteer-core）；Node v22.23.4 |
| 测试页 | `local/lamps-devtool.html` + iframe `./index.html`，HTTP `127.0.0.1:4317` |

## 3. 接入方式核对（静态）

- 广告入口统一走 `window.LampsGame.showRewardedVideo({ source })`，**只有 `res.ok === true` 才发奖**；`ok:false` 展示 `res.message` 或"观看视频失败，请重试"；异常走 `catch` 同一提示。
- 同一时刻只允许一条激励流程：游戏侧 `adWatching` 布尔锁 + SDK 侧 `pendingAd` 2005 双重保护。
- 广告按钮在等待期间置灰并显示"广告播放中…"，结束后恢复"▶ 看广告 · 领 ¥500"。
- 云存档：读失败/超时（5s 竞速）不阻塞开局，回退本机 `delivery-save`；写失败保留本机存档并提示。
- 排行榜：提交整数金币数；读取用 `Promise.all` 并行拉 Top 50、我的记录、榜单信息。

## 4. 实测场景与结果

全部场景在 dev-tool（Edge headless）中实际执行，通过判定依据状态变更，不仅看调用是否发出。

| # | 场景 | 操作 | 预期 | 实际 | 结果 |
|---|---|---|---|---|---|
| 1 | 完整观看 | 打开金币弹窗 → 点广告 → 等 `.lph-ad-ok` 出现 → 点"完成广告" | 面板出现；金币 +500；按钮恢复 | 面板出现；100 → 600；按钮文本恢复"▶ 看广告 · 领 ¥500" | ✅ |
| 2 | 提前关闭 | 点广告 → 点"不完成广告" | 不发奖；按钮解锁；提示失败 | 金币 600 → 600；按钮恢复；`NOT_REWARDED` 提示 | ✅ |
| 3 | 失败后重试 | 先取消 → 再点广告 → 完成 | 第一次不发奖，第二次 +500 | 600 → 600 → 1100 | ✅ |
| 4 | 连续点击 | 同一帧内连点 5 次广告按钮 | 只拉起 1 个广告；只发 1 次奖 | `.lph-ad-mask` 数量 = 1；`showRewardedVideo` 调用数 = 1；金币 1100 → 1600 | ✅ |
| 5 | 切后台再回来 | 广告面板打开时触发 `visibilitychange(hidden)` → 2.5s 后恢复 → 完成广告 | 广告流程不断；正常发奖 | 1600 → 2100 | ✅ |
| 6 | 广告中重进 | 广告面板打开时整页 reload → 重进后重新看广告 | 重进不发奖；之后可正常观看 | 重进后金币不变；再看一次 777 → 1277 | ✅ |
| 7 | 云存档恢复 | 本地存档 777/等级 2 启动（宿主被断）→ 读档 | 不阻塞开局；按本机存档恢复 | money=777，level=2，`LampsPlatform` 存在 | ✅ |
| 8 | 云存档写读回环 | 发放 2 张免责卡 → 等 4s 合并写 → 清 localStorage → reload | 重进后卡数/等级与写前一致 | 写前 3 张/4 级；清档重进后 3 张/4 级 | ✅ |
| 9 | 排行榜往返 | `submitLeaderboardScore(1234,"money")` → 我的记录 → Top/Info | 提交成功；我的记录分数 1234；榜单 1 条 | `ok:true`；mine.score=1234、rank=1、isCurrentUser=true；Top=1；totalCount=1 | ✅ |
| 10 | 宿主不回包（180s） | 拦截宿主→游戏回包，完成广告后等待 | 180s 后 SDK 超时；按钮解锁；不发奖；可重试 | 181.4s 解锁；金币保持 100；重试成功 100 → 600 | ✅ |
| 11 | SDK 完全加载失败 | 拦截 `lamps-dev-tool.js` 与包内 `game-*-bridge/platform.js` | 走本地 3 秒降级广告，仍可拿奖励 | `LampsGame` undefined；显示"广告播放中…"；4.7s 后 +500 | ✅（降级路径） |

场景 11 是本地预览降级逻辑，不属于线上 SDK 路径，单列说明。

## 5. 测试方法局限（明确声明）

1. **未在正式 LAMPS App 真机验证**：本次全部为桌面 Edge headless + 官方 dev-tool 模拟，真实宿主 WebView 的广告回调时序、返回键、锁屏行为未覆盖。
2. **dev-tool 无断网按钮、无失败码注入**：断网用 Puppeteer 请求拦截模拟（屏蔽宿主域名/包内 SDK 脚本）；真实的移动网络抖动未测。
3. **180s 超时场景属于人工拦截回包**：验证的是"宿主静默时 SDK 超时后游戏能否恢复"，不是真实广告加载超时（2008/2009 未覆盖，dev-tool 不提供）。
4. **2005 并发拒绝路径**：由连续点击场景间接覆盖（SDK 侧只弹 1 个面板、游戏侧只发 1 次调用）；未单独构造"外部已有一条激励流程"的 2005 回包。
5. dev-tool 排行榜是本地内存数据，`totalCount` 每次从空开始，不代表线上榜单规模。

## 6. 失败项与不支持能力

- 无功能性失败项：§4 的 10 个 SDK 相关场景全部通过；降级路径可接受。
- 不支持/无法在 dev-tool 中验证：真机表现、真实断网、2007/2008/2009 错误码、线上榜单分页与并发排名。
- 已知设计行为（非缺陷）：SDK 不回调时游戏最长等待 180s，期间广告按钮锁定；这是官方超时语义，未额外加短超时，避免与平台 15s/180s 规则冲突。

## 7. 原始日志

- 主矩阵：`sdk-matrix2.cjs` 输出（7 场景全 pass）：complete 100→600 / cancel 600→600 / retry 600→1100 / rapid 1100→1600（modal=1，调用=1）/ background 1600→2100 / cloud 3 张·4 级恢复 / leaderboard API 齐全。
- 边界矩阵：`sdk-edge.cjs`：offlineFallback 100→600（4.7s）；offlineCloud 777/level2；reenter 777→1277；noCallback 记录为人工 stub（被 §4#10 的真实 180s 超时替代）。
- 超时：`sdk-timeout.cjs`：181,433ms 解锁，金币 100 → 600。
- 排行榜：`sdk-leaderboard.cjs`：submit ok，mine 1234/rank1，Top1，total1。
