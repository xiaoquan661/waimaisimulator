---
name: lamps-game-public-info
version: "24"
description: 在 Lamps 小游戏中通过 window.LampsGame.getPublicInfo 向父页面读取公共信息。无参数。成功时 data 含 timestamp（服务器当前秒级时间戳）。不要用 Date.now() 代替，也不要自己请求时间接口。用户要服务器时间、秒级时间戳、活动开关时间、每日刷新校时时使用。
---

# 获取公共信息

优先使用 `window.LampsGame.getPublicInfo()` 读取父页面下发的公共信息。当前只下发服务器当前秒级时间戳 `timestamp`。这是服务端时间，不要用子页面的 `Date.now()` / `new Date()` 代替，也不要自己 `fetch` 时间接口。

游戏逻辑只调用这一个方法；不要自己调用 `callHost`。TypeScript 工程用 `(window as any).LampsGame`。

当前父页面只返回时间戳。`getPublicInfo` 是公共信息接口，时间戳只是其中一项；子页面只读 `data.timestamp`。

# 本包文件

两个文件都要，按下面顺序放入页面。游戏逻辑只调用 `window.LampsGame.getPublicInfo`。

| 文件 | 作用 |
| --- | --- |
| `assets/game-public-info-bridge.js` | 提供 `callHost` 和 sandbox 回包 |
| `assets/game-public-info-platform.js` | 暴露 `getPublicInfo` |

按顺序放入 `assets/game-public-info-bridge.js`、`assets/game-public-info-platform.js`。页面已暴露该方法时，不要重复放入。子页面已有 `callHost` 时，仍要放入本包两个文件；bridge 不会覆盖已有 `callHost`。

# 接口

- JS Path: `window.LampsGame.getPublicInfo()`
- 无参数。
- 返回 `Promise<{ ok: boolean, message?: string, data: { timestamp: number } }>`。失败用 `ok: false` 给出，不会 reject。

| 情况 | 判定 | 游戏侧 |
| --- | --- | --- |
| 调用成功 | `ok === true`，`data.timestamp` 为秒级整数 | 按返回值使用服务器时间 |
| 调用失败 | `ok === false` | 展示或记录 `message`。不要改用 `Date.now()` 冒充服务器时间 |

入参与返回的 JSON Schema 见 [schema.json](references/schema.json)。

# Returns

- Type: `Promise<{ ok: boolean, message?: string, data: { timestamp: number } }>`

| 属性名 | 类型 | 说明 |
| --- | --- | --- |
| ok | boolean | `true` 表示调用成功，必须使用 `data.timestamp` |
| message | string | 失败文案 |
| data.timestamp | number | 服务器当前秒级时间戳。失败时为 `0`，不要使用 |

成功：

```json
{
  "ok": true,
  "data": {
    "timestamp": 1733145600
  }
}
```

失败：

```json
{
  "ok": false,
  "message": "获取公共信息失败",
  "data": {
    "timestamp": 0
  }
}
```

# Examples

```javascript
const res = await window.LampsGame.getPublicInfo();
if (!res.ok) {
  console.error(res.message);
  return;
}
const serverNowSec = res.data.timestamp;
```

`timestamp` 是秒，不是毫秒。需要 Date 对象时用 `new Date(serverNowSec * 1000)`，不要再除 1000，也不要用本地时钟替换。

# 放入页面的代码

顺序固定：bridge、platform。这是子页面用来找父页面的代码，不要改协议字段。

## game-public-info-bridge.js

```javascript
/**
 * 公共信息 Bridge。只保留 callHost 与 sandbox 回包。
 */
(function (global) {
  "use strict";

  var sandboxWaiters = {};
  var messageHooked = false;
  var SANDBOX_CHANNEL = "hoorah-minigame-sandbox";

  function asObject(raw) {
    if (raw == null) return null;
    if (typeof raw === "string") {
      var text = raw.trim();
      if (!text) return null;
      try {
        return JSON.parse(text);
      } catch (_) {
        return null;
      }
    }
    if (typeof raw === "object") return raw;
    return null;
  }

  function onWindowMessage(event) {
    var data = event && event.data;
    if (typeof data === "string") {
      data = asObject(data);
    }
    if (!data || typeof data !== "object") return;
    if (data.channel !== SANDBOX_CHANNEL) return;
    if (data.type === "call-result" && data.requestId && sandboxWaiters[data.requestId]) {
      var waiter = sandboxWaiters[data.requestId];
      delete sandboxWaiters[data.requestId];
      if (waiter.timer) {
        try {
          clearTimeout(waiter.timer);
        } catch (_) {}
      }
      waiter.resolve(data);
    }
  }

  function installMessageHook() {
    if (messageHooked) return;
    messageHooked = true;
    try {
      global.addEventListener("message", onWindowMessage);
    } catch (_) {}
  }

  function nextRequestId() {
    return Date.now() + "_" + Math.random().toString(36).slice(2, 10);
  }

  function callHost(method, payload, timeoutMs) {
    installMessageHook();
    var id = nextRequestId();
    return new Promise(function (resolve, reject) {
      sandboxWaiters[id] = {
        resolve: resolve,
        reject: reject,
        timer: setTimeout(function () {
          if (!sandboxWaiters[id]) return;
          delete sandboxWaiters[id];
          reject(new Error("call timeout " + method));
        }, timeoutMs || 15000),
      };
      try {
        var target = global.parent && global.parent !== global ? global.parent : global;
        target.postMessage(
          {
            channel: SANDBOX_CHANNEL,
            type: "call",
            method: method,
            requestId: id,
            payload: payload || {},
          },
          "*"
        );
      } catch (err) {
        delete sandboxWaiters[id];
        reject(err);
      }
    });
  }

  var api = global.__HOORAH_LAMPS_BRIDGE__ || {};
  if (typeof api.callHost !== "function") {
    installMessageHook();
    api.callHost = callHost;
  }
  global.__HOORAH_LAMPS_BRIDGE__ = api;
})(typeof window !== "undefined" ? window : globalThis);
```

## game-public-info-platform.js

```javascript
/**
 * 公共信息的游戏入口。只暴露 getPublicInfo。
 * 底层走 window.__HOORAH_LAMPS_BRIDGE__.callHost。游戏代码只调 window.LampsGame。
 */
(function (global) {
  "use strict";

  function bridge() {
    return global.__HOORAH_LAMPS_BRIDGE__;
  }

  function pickTimestamp(value) {
    if (typeof value === "number" && isFinite(value)) {
      return Math.trunc(value);
    }
    if (typeof value === "string" && value.trim()) {
      var parsed = Number(value);
      if (isFinite(parsed)) return Math.trunc(parsed);
    }
    return null;
  }

  function failResult(message) {
    return {
      ok: false,
      message: message || "获取公共信息失败",
      data: { timestamp: 0 },
    };
  }

  function normalizeHostResult(msg) {
    if (!msg || msg.ok === false) {
      return failResult((msg && msg.message) || "获取公共信息失败");
    }
    var raw = msg.data && typeof msg.data === "object" ? msg.data : {};
    var timestamp = pickTimestamp(raw.timestamp);
    if (timestamp == null) {
      return failResult("公共信息缺少有效时间戳");
    }
    return {
      ok: true,
      data: {
        timestamp: timestamp,
      },
    };
  }

  function getPublicInfo() {
    var b = bridge();
    if (!b || typeof b.callHost !== "function") {
      return Promise.resolve(failResult("公共信息能力暂不可用"));
    }
    return b
      .callHost("getPublicInfo", {})
      .then(normalizeHostResult)
      .catch(function (err) {
        return failResult(err && err.message ? err.message : String(err));
      });
  }

  var api = global.LampsGame || {};
  api.getPublicInfo = getPublicInfo;
  if (!api.bridge) api.bridge = bridge;
  global.LampsGame = api;
})(typeof window !== "undefined" ? window : globalThis);
```
