// 本地可读版冒烟测试：加载、检查 DOM、读取 playtest 快照。
const puppeteer = require("C:/zuihouyiwu/node_modules/puppeteer-core");

const URL = process.argv[2] || "http://127.0.0.1:4317/local/index.html";

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    headless: true,
    args: ["--disable-gpu", "--no-sandbox"]
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console: ${msg.text()}`);
  });

  await page.goto(URL, { waitUntil: "networkidle0", timeout: 30000 });
  try {
    await page.waitForFunction("globalThis.__OHMYGAME_PLAYTEST__", { timeout: 8000 });
  } catch (err) {
    const state = await page.evaluate(() => ({
      app: document.querySelector("#app")?.innerHTML?.slice(0, 500),
      scripts: [...document.scripts].map((s) => s.src)
    }));
    console.log(JSON.stringify({ errors, state }, null, 2));
    await browser.close();
    process.exit(1);
  }
  await new Promise((r) => setTimeout(r, 500));

  const result = await page.evaluate(() => {
    const canvas = document.querySelector("#map");
    const pack = document.querySelector("#pack");
    return {
      title: document.title,
      h1: document.querySelector("h1")?.textContent,
      orders: document.querySelectorAll("[data-preview]").length,
      map: canvas ? { width: canvas.width, height: canvas.height } : null,
      pack: pack ? { width: pack.width, height: pack.height } : null,
      snapshot: globalThis.__OHMYGAME_PLAYTEST__.snapshot()
    };
  });

  console.log(JSON.stringify({ errors, result }, null, 2));
  await browser.close();
  if (errors.length) process.exitCode = 1;
})();
