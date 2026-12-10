// 生成可直接上传 Lamps 的 ZIP 包（入口 index.html 位于压缩包根目录）。
// 用法: node tools/build-upload.cjs
// 产物: dist/upload/ 目录 + dist/巷里速递-upload.zip
//
// 说明：
// - local/ 是本地开发页（脚本指向 ../src，不能直接上传）。
// - 这里把运行所需的 CSS / Lamps platform 脚本 / 游戏源码 / matter.js 复制进包内，
//   并把 city.png（原 3.3MB，超出单图 500KB 上限）转成 WebP（质量 0.82，≤250KB，
//   符合“全屏背景 ≤250KB、照片插画优先 WebP 75-85”的硬性要求）。
// - 仅修改包内副本的图片引用（./city.webp），真源保持 ./city.png 不动。
const fs = require("fs");
const path = require("path");
const puppeteer = require("C:/zuihouyiwu/node_modules/puppeteer-core");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "dist", "upload");
const ZIP = path.join(ROOT, "dist", "巷里速递-upload.zip");
const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const WEBP_MAX = 250 * 1024;

const LAMPS_SCRIPTS = [
  "game-leaderboard-bridge.js",
  "game-leaderboard-platform.js",
  "game-progress-bridge.js",
  "game-progress-platform.js",
  "game-rewarded-video-bridge.js",
  "game-rewarded-video-platform.js",
  "game-status-bar-bridge.js",
  "game-status-bar-platform.js",
  "game-public-info-bridge.js",
  "game-public-info-platform.js"
];

async function makeCityWebp() {
  const src = fs.readFileSync(path.join(ROOT, "local", "city.png")).toString("base64");
  const browser = await puppeteer.launch({
    executablePath: EDGE,
    headless: true,
    args: ["--disable-gpu", "--no-sandbox"]
  });
  try {
    const page = await browser.newPage();
    const result = await page.evaluate(async (b64) => {
      const img = new Image();
      img.src = "data:image/png;base64," + b64;
      await img.decode();
      const attempt = (size, quality) => {
        const c = document.createElement("canvas");
        c.width = size;
        c.height = size;
        const ctx = c.getContext("2d");
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, size, size);
        return c.toDataURL("image/webp", quality);
      };
      // 优先保清晰度；超 250KB 再降尺寸/质量。
      for (const [size, q] of [[900, 0.82], [800, 0.8], [768, 0.78], [640, 0.75]]) {
        const url = attempt(size, q);
        const bytes = Math.round((url.length - url.indexOf(",") - 1) * 3 / 4);
        if (bytes <= 250 * 1024) {
          return { url, bytes, size, q };
        }
      }
      const url = attempt(512, 0.72);
      return { url, bytes: Math.round((url.length - url.indexOf(",") - 1) * 3 / 4), size: 512, q: 0.72 };
    }, src);
    return result;
  } finally {
    await browser.close();
  }
}

function writeIndexHtml() {
  const html = `<!doctype html>
<html lang="zh">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover" />
  <title>巷里速递</title>
  <link rel="icon" href="data:," />
  <link rel="stylesheet" crossorigin href="./assets/local.css" />
  <link rel="stylesheet" crossorigin href="./assets/overlay.css" />
</head>
<body>
  <div id="app"></div>
  <!-- Lamps 平台能力（bridge → platform，顺序固定）：排行榜 / 进度 / 激励视频 / 状态栏 / 公共信息 -->
${LAMPS_SCRIPTS.map((n) => `  <script src="./assets/${n}"></script>`).join("\n")}
  <script type="module" crossorigin src="./game/lane-delivery.readable.js"></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(OUT, "index.html"), html, "utf8");
}

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(path.join(OUT, "assets"), { recursive: true });
  fs.mkdirSync(path.join(OUT, "game", "vendor"), { recursive: true });

  // 1) 样式与平台脚本
  for (const name of ["local.css", "overlay.css"]) {
    fs.copyFileSync(path.join(ROOT, "local", "assets", name), path.join(OUT, "assets", name));
  }
  for (const name of LAMPS_SCRIPTS) {
    fs.copyFileSync(path.join(ROOT, "local", "assets", name), path.join(OUT, "assets", name));
  }

  // 2) 游戏源码：仅包内副本把 city.png 换成 city.webp
  const gameSrc = fs.readFileSync(path.join(ROOT, "src", "game", "lane-delivery.readable.js"), "utf8");
  const patched = gameSrc.replace('cityImage.src = "./city.png";', 'cityImage.src = "./city.webp";');
  if (patched === gameSrc) {
    throw new Error("未找到 cityImage.src 引用，打包中止");
  }
  fs.writeFileSync(path.join(OUT, "game", "lane-delivery.readable.js"), patched, "utf8");
  fs.copyFileSync(path.join(ROOT, "src", "game", "vendor", "matter.js"), path.join(OUT, "game", "vendor", "matter.js"));

  // 3) 城市图 → WebP（单图硬上限）
  const webp = await makeCityWebp();
  const base64 = webp.url.slice(webp.url.indexOf(",") + 1);
  fs.writeFileSync(path.join(OUT, "city.webp"), Buffer.from(base64, "base64"));
  if (webp.bytes > WEBP_MAX) {
    throw new Error(`city.webp ${webp.bytes} 字节，超过 250KB 上限`);
  }

  // 4) 包内自检：入口在根、无外部网络引用
  writeIndexHtml();
  const files = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else files.push(path.relative(OUT, full).replace(/\\/g, "/"));
    }
  })(OUT);
  const total = files.reduce((n, f) => n + fs.statSync(path.join(OUT, f)).size, 0);
  const html = fs.readFileSync(path.join(OUT, "index.html"), "utf8");
  if (/https?:\/\//.test(html)) throw new Error("index.html 含外部 URL");

  console.log(JSON.stringify({ out: OUT, files, totalBytes: total, cityWebp: { size: webp.size, quality: webp.q, bytes: webp.bytes } }, null, 2));

  // 5) 打 ZIP：Windows 用 Compress-Archive（入口 index.html 位于压缩包根目录）
  const { execFileSync } = require("child_process");
  for (const name of ["巷里速递-upload.zip", "lane-delivery-upload.zip"]) {
    const zipPath = path.join(ROOT, "dist", name);
    fs.rmSync(zipPath, { force: true });
    execFileSync("powershell", [
      "-NoProfile",
      "-Command",
      `Compress-Archive -Path '${OUT.replace(/'/g, "''")}\\*' -DestinationPath '${zipPath.replace(/'/g, "''")}' -CompressionLevel Optimal -Force`
    ], { stdio: "inherit" });
  }
  console.log(`zip: ${path.join(ROOT, "dist", "巷里速递-upload.zip")} (${fs.statSync(path.join(ROOT, "dist", "巷里速递-upload.zip")).size} bytes)`);
})();
