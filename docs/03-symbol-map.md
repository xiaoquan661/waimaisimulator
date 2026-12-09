# 符号映射表

可读源码通过 Babel 的**绑定级重命名**生成：只重命名目标绑定及其引用，不碰同名属性键，也不受其他作用域同名变量影响。共重命名 **101** 个顶层绑定。

| 原符号 | 可读名 |
| --- | --- |
| `ln` | `renderCityMap` |
| `fn` | `renderRiderArt` |
| `Ie` | `savedGame` |
| `equip` | `equipmentLevel` |
| `ze` | `autoDispatch` |
| `Q` | `activeOrders` |
| `ce` | `availableOrders` |
| `id` | `orderSeq` |
| `travel` | `isTraveling` |
| `te` | `route` |
| `pos` | `riderPos` |
| `we` | `draggingItem` |
| `W` | `previewOrder` |
| `heading` | `riderHeading` |
| `pn` | `STAMINA_REGEN_PER_SEC` |
| `st` | `STAMINA_PER_KM` |
| `Ht` | `renderStamina` |
| `Z` | `VEHICLES` |
| `mn` | `SHOPS` |
| `Et` | `FOODS` |
| `Ge` | `pendingDeliveryDialog` |
| `it` | `closeDialog` |
| `Te` | `openDialog` |
| `V` | `qs` |
| `ke` | `mapCanvas` |
| `D` | `mapCtx` |
| `se` | `packCanvas` |
| `I` | `packCtx` |
| `xe` | `engine` |
| `Ne` | `packWallBodies` |
| `Fe` | `packBoxes` |
| `Ut` | `activeDragItem` |
| `lt` | `mapTexture` |
| `divElement_3` | `activeJobsEl` |
| `Wt` | `isPreviewSelected` |
| `Nt` | `renderGoButton` |
| `xn` | `renderFrameUI` |
| `ge` | `packWidth` |
| `at` | `packCenterX` |
| `He` | `followRider` |
| `Pe` | `panState` |
| `buttonElement_1` | `locateButton` |
| `divElement_4` | `mapShell` |
| `Ze` | `centerMapOn` |
| `dialogElement_2` | `rewardDialog` |
| `ct` | `rewardQueue` |
| `$e` | `rewardShowing` |
| `yn` | `queueReward` |
| `Qt` | `showNextReward` |
| `K` | `toast` |
| `Gt` | `saveGame` |
| `zt` | `rebuildPackBodies` |
| `ie` | `allItems` |
| `Zt` | `createOrder` |
| `Le` | `SPEEDS_KMH` |
| `Sn` | `WORLD_UNITS_PER_KM` |
| `St` | `speedUnitsPerSec` |
| `qt` | `staminaCostOfOrder` |
| `wt` | `timeLimitSeconds` |
| `Kt` | `packedVolume` |
| `_e` | `acceptOrder` |
| `wn` | `BOOST_FRACTION` |
| `ut` | `routeLength` |
| `Ce` | `boostBudget` |
| `Xt` | `measureRoute` |
| `buttonElement_2` | `boostButton` |
| `qe` | `legPoints` |
| `Jt` | `startPickupTravel` |
| `dt` | `tiltText` |
| `et` | `stabilityPct` |
| `rt` | `bumpAccumulator` |
| `Yt` | `bumpFlashUntil` |
| `Mn` | `applyBumps` |
| `ht` | `updateTiltDamage` |
| `Mt` | `packItemsInsideBoxes` |
| `pt` | `isInsidePackBox` |
| `Pn` | `riderArtHtml` |
| `ue` | `renderAll` |
| `be` | `dragConstraint` |
| `jt` | `clampItemToBox` |
| `_t` | `packPointerPos` |
| `en` | `clampDragTarget` |
| `Pt` | `endDrag` |
| `ot` | `wasFollowingRider` |
| `Dt` | `lastFrameTime` |
| `tn` | `gameLoop` |
| `Cn` | `drawMap` |
| `kn` | `animatePickupFlight` |
| `bn` | `drawPack` |
| `gt` | `riderPanel` |
| `gn` | `DIALOG_VIEWS` |
| `divElement` | `deliveryContent` |
| `divElement_1` | `growthZone` |
| `divElement_2` | `wealthDisplay` |
| `buttonElement` | `resetButton` |
| `dialogElement` | `resetDialog` |
| `navElement` | `homeNav` |
| `dialogElement_1` | `staminaDialog` |
| `parentElement` | `upgradePanel` |
| `ke_parentElement` | `mapScroller` |
| `image` | `cityImage` |

## 未重命名的部分

- matter-js 内部符号保持 Wakaru 输出；它已经是完整第三方库，语义名对理解游戏逻辑帮助不大。
- 函数参数与局部变量（`p`、`P`、`b`、`T` 等）保留原样，避免大规模误改。
- DOM 属性名、存档字段名、`__OHMYGAME_PLAYTEST__` 快照字段名一律保持不变，保证行为与存档兼容。
- `renderRiderArt(level, equip, b)` 的参数 `equip` 未改，因为它只是函数形参，和顶层 `equipmentLevel` 不冲突。

## 关键命名对照

| 概念 | 可读名 |
| --- | --- |
| 车辆数据表 | `VEHICLES` |
| 餐品数据表 | `FOODS` |
| 店铺名 | `SHOPS` |
| 体力/公里 | ~~`STAMINA_PER_KM`~~（改造后并入 `VEHICLES[i].staminaPerKm`） |
| 每公里世界单位 | `WORLD_UNITS_PER_KM` |
| 可接订单 | `availableOrders` |
| 在途订单 | `activeOrders` |
| 路径点 | `route` |
| 配送箱格子 | `packBoxes` |
| 配送箱静态墙 | `packWallBodies` |
| 颠簸累计 | `bumpAccumulator` |
| 赔偿计算 | `updateTiltDamage` |
| 接单 | `acceptOrder` |
| 结算队列 | `rewardQueue` |
| 主循环 | `gameLoop` |

## 优化改造新增符号（M1–M4，非反编译产物）

以下为本机改造期间手写，不存在于原 bundle：

| 符号 | 作用 |
| --- | --- |
| `PACK` / `boxLayout` | 装箱几何唯一真源（`packWidth` 派生自它） |
| `EQUIPMENT` | 装备表（收敛原双处硬编码价格） |
| `DESTINATIONS` / `FOOD_LABELS` | 送达地址 / 装箱画布短标签 |
| `packBoxFits` / `canFitRects` / `canFitIncoming` / `itemRects` | A2 几何装箱判定 |
| `dispatchNext` / `startDeliveryTravel` | A1 统一调度（修复途中接新单死锁） |
| `returnButton` / `pickUnfitOrder` / `returnOrder` | A2 退单救济层 |
| `gameSec` / `gameHour` / `inRush` / `onHourChange` / `lastGameHour` | A3 游戏时钟 + 高峰时段 |
| `REST_REGEN_PER_SEC` / `REST_RESUME_STAMINA` / `STAMINA_SNACK_PRICE` / `STAMINA_SNACK_GAIN` / `lastStretchDay` | A4/A8 体力重做 |
| `FEED_WEIGHT` / `FEED_UNLOCK` / `FEE_PREMIUM` / `pickFoodKind` / `maxItemCount` | A6 加权订单与风险定价 |
| `bumpIntervalUnits` | A7 速度相关颠簸频率 |
| `boxForPointX` | A9 跨箱归属重解析 |
| `scheduleSaveSoon` / `flushSave` / `restoreSavedOrders` | B12/B15 存档 v3 与节流 |
| `els` / `reducedMotion` / `jobRows` / `jobLineText` / `ensureJobDom`（内联） | B10/B11 每帧路径缓存与脏检查 |
| `streak` / `streakMult` / `streakChip` / `rushBadge` / `updateRushBadge` / `updateStreakChip` | M4 连击与高峰 UI |
| `loopPaused` / `stepClock` / `suppressRender` / `rafHandle` | 确定性回放驱动 |

原表中 `SPEEDS_KMH`、`STAMINA_PER_KM`、`st`、`Le` 行属于**原版映射的历史记录**，改造后对应数据已并入 `VEHICLES`；原 polyfill（`T`/`chunk_b.js`）已整体移除。
