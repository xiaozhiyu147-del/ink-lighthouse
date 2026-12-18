// Run "node pack.cjs" to build a self-contained offline copy.
const fs=require("node:fs");
const read=file=>fs.readFileSync(file,"utf8");
let css=read("style.css").replace(/url\("(assets\/[^"]+\.webp)"\)/g,(_,file)=>'url("data:image/webp;base64,'+fs.readFileSync(file).toString("base64")+'")');
let html=read("index.html")
 .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>')
 .replace(/<script src="(.*?\.js)"><\/script>/g,(_,file)=>'<script>'+read(file)+'</script>');
fs.writeFileSync("烬灯塔.html",html);
