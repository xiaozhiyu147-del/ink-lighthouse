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
const shot=async name=>{await wait(260);writeFileSync('tests/'+name+'.png',Buffer.from((await send("Page.captureScreenshot")).data,'base64'))};
const click=async selector=>{
 let [x,y]=await js('(()=>{const r=document.querySelector('+JSON.stringify(selector)+').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()');
 for(let type of ['mouseMoved','mousePressed','mouseReleased'])await send("Input.dispatchMouseEvent",{type,x,y,button:"left",clickCount:1});
 await wait(480)
};
await send("Runtime.enable");
await size(1280,760);
await send("Page.navigate",{url:new URL('../'+(process.env.GAME||'index.html'),import.meta.url).href});
for(let n=0;n<120;n++){
 if(await js("typeof render==='function'&&document.body?.dataset.phase"))break;
 await wait(150)
}
if(!await js("typeof render==='function'"))throw Error(await js("location.href+' '+document.readyState+' '+document.body?.innerText.slice(0,120)"));
await js("localStorage.clear();modal='';prefs.sound=false;g={phase:'cover',hero:'keeper',a:0};pending=0;render()");
await click(".entry .link");await click('[data-act="level"][data-i="20"]');await click(".entry .primary");
assert.equal(await js("g.a"),20);
await js("g=newRun(0,'keeper',true);render()");
await click(".available");await click(".hand .card");await click(".hand .card");
assert.deepEqual(await js("[g.b.foes[0].hp,g.b.block,g.b.energy]"),[30,5,1]);
await js("act('end');true");await shot("strike");await wait(850);const started=await js("performance.timeOrigin");
await send("Page.reload");
for(let n=0;n<140;n++){
 await wait(150);
 if(await js("performance.timeOrigin!="+started+"&&typeof render==='function'&&document.body?.dataset.phase==='battle'"))break
}
assert.notEqual(await js("performance.timeOrigin"),started);
assert.deepEqual(await js("[g.hp,g.b.turn,g.b.energy,g.b.hand.length]"),[77,2,3,5]);

await js(readFileSync("tests/run.js","utf8"));
assert.deepEqual(await js("[traverse(0,0).phase,traverse(20,53).phase,traverse(20,3915,'stargazer').phase]"),['won','won','won']);
await js("g=newRun(20);g.bossPlan=[0,0,0,3];g.act=3;g.path=Array(15).fill(0);enter(g,0);g.b.foes[0].hp=1;g.b.hand=['cut'];render();act('play',0);true");
await wait(700);
assert.equal(await js("g.phase"),"duel");
await click('[data-act="duel"]');assert.deepEqual(await js("[g.phase,g.hp,g.second,g.b.foes[0].name]"),['battle',67,true,"暮钟裁决者"]);
await js("g.b.foes[0].hp=1;g.b.hand=['cut'];render();act('play',0);true");await wait(700);
assert.equal(await js("g.phase"),"won");
await js("g=newRun(0,'keeper',true);enter(g,0);g.hp=1;render();act('end');true");for(let n=0;n<40&&!await js("!!document.querySelector('#room [data-act=start]')");n++)await wait(100);
assert.equal(await js("g.phase"),"lost");
await click('[data-act="start"]');assert.equal(await js("g.phase"),"map");
await js("g.map[0][0].type='rest';enter(g,0);render();act('camp',1);act('inspect',0);act('modify',0);true");
assert.equal(await js("g.deck[0]"),"cut+");
await js("g.map[1].forEach(p=>p.type='shop');g.gold=900;act('enter',g.map[0][0].to[0]);act('buy',0);act('pots',0);act('purge');act('inspect',1);act('modify',1);true");
assert.deepEqual(await js("[g.phase,g.removals,g.deck.length,g.pot.length]"),['shop',1,10,1]);
console.log("Single-file tests passed")
ws.close()