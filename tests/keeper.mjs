// Use a dedicated blank test profile on port 9423.
import {writeFileSync,readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const page=await (await fetch("http://127.0.0.1:9423/json/new?about:blank",{method:"PUT"})).json();
const ws=new WebSocket(page.webSocketDebuggerUrl);
await new Promise(resolve=>ws.onopen=resolve);
let id=0,queue={};
ws.onmessage=({data})=>{
 const r=JSON.parse(data);
 if(r.id)queue[r.id](r.result||r.error);
 else if(r.method==='Runtime.exceptionThrown') console.log(r.params.exceptionDetails)
};
const send=(method,params={})=>new Promise(resolve=>{queue[++id]=resolve;ws.send(JSON.stringify({method,params,id}))});
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const js=async expression=>{
 let r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true,userGesture:true});
 if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));
 return r.result.value
};
const size=async(width,height)=>send("Emulation.setDeviceMetricsOverride",{width,height,deviceScaleFactor:1,mobile:false});
const shot=async name=>{
 await wait(260);
 await js(`Promise.all([...new Set([...document.querySelectorAll('i.drawing,.sprite, #world')].map(el=>getComputedStyle(el).backgroundImage).filter(s=>s.startsWith('url("')))].map(src=>{const img=new Image();img.src=src.slice(5,-2);return img.decode()}))`);
 await wait(90);writeFileSync('tests/'+name+'.png',Buffer.from((await send("Page.captureScreenshot")).data,'base64'))};
const click=async selector=>{
 let [x,y]=await js('(()=>{const r=document.querySelector('+JSON.stringify(selector)+').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()');
 for(let type of ['mouseMoved','mousePressed','mouseReleased'])await send("Input.dispatchMouseEvent",{type,x,y,button:"left",clickCount:1});
 await wait(480)
};
await send("Runtime.enable");
await size(1280,760);
await send("Page.navigate",{url:process.env.ADDRESS||new URL('../'+(process.env.GAME||'index.html'),import.meta.url).href});
for(let n=0;n<120;n++){
 if(await js("typeof render==='function'&&document.body?.dataset.phase"))break;
 await wait(150)
}
if(!await js("typeof render==='function'"))throw Error(await js("location.href+' '+document.readyState+' '+document.body?.innerText.slice(0,120)"));





await js("prefs.sound=false;prefs.fast=true;modal='';g={a:0,phase:'cover',hero:'stargazer'};render()");

await js("g=newRun(0,'keeper',true);g.room='boss';g.act=2;g.bossPlan=[0,1,0,3];battleStart(g);g.b.hand=['rush','bash','iron','crossGuard','spike'];g.b.discard=['guard','iron+'];render()");
await shot("三敌");
assert.equal(await js("g.b.foes.length"),3);
await click('.hand .card');
await click('[data-act=target]');
assert.equal(await js("g.b.choice?.kind"),"recover");
assert.equal(await js("document.querySelectorAll('[data-act=recover]').length"),2);
await click('[data-act=recover][data-i="1"]');
assert.deepEqual(await js("[g.b.draw.at(-1),g.b.choice]"),["iron+",null]);
console.log("Boss group, target and discard recovery OK");
ws.close()
