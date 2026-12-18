"use strict";
// Only serve the playable version to this computer. No directory listings or saves.
const fs=require("node:fs"),http=require("node:http"),path=require("node:path");
const host="127.0.0.1",port=7878;
const files=new Map([["/","index.html"],["/index.html","index.html"],["/style.css","style.css"],["/engine.js","engine.js"],["/history.js","history.js"],["/ui.js","ui.js"]]);
for(const [,file] of fs.readFileSync(path.join(__dirname,"style.css"),"utf8").matchAll(/url\("(assets\/[\w.-]+\.webp)"\)/g))files.set("/"+file,file);
const types={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".webp":"image/webp"};
const server=http.createServer((req,res)=>{
 const file=files.get(req.url.split("?")[0]);
 if(req.headers.host!==host+":"+port||!["GET","HEAD"].includes(req.method)||!file){res.writeHead(404);res.end();return}
 const name=path.join(__dirname,file),ext=path.extname(file);
 fs.stat(name,(err,stat)=>{
   if(err||!stat.isFile()){res.writeHead(404);res.end();return}
   res.writeHead(200,{"Content-Type":types[ext],"X-Content-Type-Options":"nosniff","Cache-Control":ext===".webp"?"private, max-age=3600":"no-cache","Content-Length":stat.size,"Cross-Origin-Resource-Policy":"same-origin","X-Frame-Options":"DENY"});
   if(req.method==="HEAD")return res.end();
   const stream=fs.createReadStream(name);
   stream.on("error",()=>res.destroy());res.on("close",()=>stream.destroy());stream.pipe(res)
 })
});
server.on("error",err=>{console.error(err.message);process.exitCode=1});
server.listen(port,host,()=>console.log("http://"+host+":"+port+"/"))
