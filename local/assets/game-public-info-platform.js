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
