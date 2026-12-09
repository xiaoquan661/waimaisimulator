const puppeteer = require("C:/zuihouyiwu/node_modules/puppeteer-core");
(async()=>{
 const b=await puppeteer.launch({executablePath:"C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",headless:true,args:["--disable-gpu","--no-sandbox"]});
 const p=await b.newPage();
 const urls=new Map();
 p.on("response",r=>{const u=r.url(); if(u.includes("ohmygame.zone")) urls.set(u, r.status());});
 p.on("requestfailed",r=>{if(r.url().includes("ohmygame.zone")) console.log("FAIL",r.failure()?.errorText,r.url());});
 await p.goto("https://g-f1c4d388-9694-4a14-b6cc-91b596fa7e39.ohmygame.zone/",{waitUntil:"networkidle0",timeout:60000});
 await new Promise(r=>setTimeout(r,2500));
 console.log(JSON.stringify([...urls.entries()],null,2));
 await b.close();
})();
