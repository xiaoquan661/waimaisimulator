const puppeteer = require("C:/zuihouyiwu/node_modules/puppeteer-core");
(async()=>{
 const b=await puppeteer.launch({executablePath:"C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",headless:true,args:["--disable-gpu","--no-sandbox"]});
 const p=await b.newPage();
 p.on("request",r=>console.log("REQ",r.resourceType(),r.url()));
 p.on("console",m=>console.log("CONSOLE",m.type(),m.text()));
 p.on("pageerror",e=>console.log("PAGEERROR",e.message));
 await p.goto("http://127.0.0.1:4317/local/index.html",{waitUntil:"domcontentloaded"});
 await new Promise(r=>setTimeout(r,3000));
 console.log("HTML", (await p.content()).slice(0,800));
 await b.close();
})();
