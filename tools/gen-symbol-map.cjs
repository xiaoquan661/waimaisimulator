const fs=require('fs');
const src=fs.readFileSync('C:/zhenzuihouyiwu/tools/build-readable.cjs','utf8');
const m=src.match(/const RENAMES = \{([\s\S]*?)\n\};/);
const obj=Function('return {'+m[1]+'}')();
const rows=Object.entries(obj).map(([a,b])=>`| \`${a}\` | \`${b}\` |`).join('\n');
const doc=`# 符号映射表

可读源码通过 Babel 的**绑定级重命名**生成：只重命名目标绑定及其引用，不碰同名属性键，也不受其他作用域同名变量影响。共重命名 **${Object.keys(obj).length}** 个顶层绑定。

| 原符号 | 可读名 |
| --- | --- |
${rows}

## 未重命名的部分

- matter-js 内部符号保持 Wakaru 输出；它已经是完整第三方库，语义名对理解游戏逻辑帮助不大。
- 函数参数与局部变量（\`p\`、\`P\`、\`b\`、\`T\` 等）保留原样，避免大规模误改。
- DOM 属性名、存档字段名、\`__OHMYGAME_PLAYTEST__\` 快照字段名一律保持不变，保证行为与存档兼容。
- \`renderRiderArt(level, equip, b)\` 的参数 \`equip\` 未改，因为它只是函数形参，和顶层 \`equipmentLevel\` 不冲突。

## 关键命名对照

| 概念 | 可读名 |
| --- | --- |
| 车辆数据表 | \`VEHICLES\` |
| 餐品数据表 | \`FOODS\` |
| 店铺名 | \`SHOPS\` |
| 体力/公里 | \`STAMINA_PER_KM\` |
| 每公里世界单位 | \`WORLD_UNITS_PER_KM\` |
| 可接订单 | \`availableOrders\` |
| 在途订单 | \`activeOrders\` |
| 路径点 | \`route\` |
| 配送箱格子 | \`packBoxes\` |
| 配送箱静态墙 | \`packWallBodies\` |
| 颠簸累计 | \`bumpAccumulator\` |
| 赔偿计算 | \`updateTiltDamage\` |
| 接单 | \`acceptOrder\` |
| 结算队列 | \`rewardQueue\` |
| 主循环 | \`gameLoop\` |
`;
fs.writeFileSync('C:/zhenzuihouyiwu/docs/03-symbol-map.md',doc,'utf8');
console.log('rows',Object.keys(obj).length);
