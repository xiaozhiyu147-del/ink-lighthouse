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
await shot("图鉴入口");
const coverage=await js(`(()=>{
 const labels=new Map(),missing=[];
 for(let act=1;act<=3;act++)for(let slot=0;slot<3;slot++){
   let r=newRun(0);r.act=act;r.bossPlan=[slot,slot,slot,3];r.fights=1;
   for(const room of ['fight','elite','boss']){
     r.room=room;
     for(let k=0;k<(room==='fight'?12:room==='boss'&&act===3?4:3);k++)for(const f of monsters(r,k)){
       const key=monsterSprite(f);
       if(key===sprite(0)||key===sprite(9))missing.push(f.name);
       labels.set(f.name,key)
     }
   }
 }
 return [missing,labels.size,new Set(labels.values()).size]
})()`);
assert.deepEqual(coverage[0],[]);assert.equal(coverage[1],coverage[2]);console.log('Distinct enemy illustrations',coverage[1]);
await click('.indexLinks [data-act=archive]');
const check=async(n)=>assert.equal(await js("document.querySelectorAll('.archiveList article:not([hidden])').length"),n);
await check(79);await shot("全部遗物");
await js("document.querySelector('#findItem').value='铜指套';searchBook()");await check(1);
await click('[data-act=archiveTab][data-i="1"]');await check(20);await shot("药水图鉴");
await click('[data-act=archiveTab][data-i="2"]');await check(12);await shot("特殊牌图鉴");
await click('[data-act=archiveTab][data-i="4"]');await check(8);await shot("诅咒图鉴");
await click('[data-act=archiveTab][data-i="3"]');await check(39);await shot("遭遇图鉴");await size(390,844);await shot("手机版图鉴");
await size(1280,760);await js("act('close');g=newRun(0,'stargazer',true);g.bossPlan=[1,1,0,1];enter(g,0);g.b.foes=[0,1].map(()=>structuredClone(g.b.foes[0]));g.b.foes[0].block=4;g.b.foes[0].name='长枪鼠将';g.b.foes[1].name='铁齿收割王';g.b.foes[1].vul=1;g.b.hand=['cut','guard','shine','stars','post'];g.pot=['powerBrew','toxic','attackBrew'];render();act('play',0)");
assert.deepEqual(await js("[...document.querySelectorAll('.estimate')].map(n=>n.textContent)"),["挡 4 生命 −3","生命 −10"]);
for(let i of [0,1]){
 await js(`document.querySelector('#unit${i}').dispatchEvent(new PointerEvent("pointermove",{bubbles:true}))`);
 assert.equal(await js("document.querySelector('.chosen .text b').textContent"),i?'10':'7')
}
await shot('伤害预览');
await js("act('cancel');g.b.poison=7;g.b.foes[0].poison=12;g.b.foes[1].poison=39;render()");
assert.equal(await js("document.querySelectorAll('.poisonLoss').length"),3);
await shot("毒伤预览");await js("act('cancel');act('potion',0);act('drink',0)");await shot("能力药水");
assert.equal(await js("document.querySelectorAll('#modal [data-act=brewTake]').length"),3);
await click('[data-act=brewTake]');assert.equal(await js("document.querySelector('.hand .card:last-child .cost').textContent"),'0');
await js("g.b.energy=6;g.b.hand=['riffle','skimmer','aim','post','guard'];g.b.draw=Array(12).fill('cut');g.b.gifts=[];render();use(0)");
await wait(350);await js("use(0)");await wait(350);
assert.deepEqual(await js('[g.b.choice.left,g.b.tossed,g.b.flow,g.b.energy]'),[1,0,4,5]);await shot('待结算弃牌');
await js("g=JSON.parse(localStorage.getItem(key));updateBattle(g.b);render();use(0)");await wait(350);
assert.deepEqual(await js('[g.b.choice,g.b.tossed,g.b.flow,g.b.energy]'),[null,2,6,6]);
await js("g.phase='loot';g.loot={gold:14,healed:6,cards:['rush','bash','iron'],p:'skillBrew'};render()");
await shot('自由战利品');await click('[data-act=take]');assert.equal(await js("g.phase"),"loot");await click('[data-act=collect]');await click('[data-act=finishLoot]');
assert.deepEqual(await js("[g.phase,g.pot.length,g.deck.length]"),['map',3,11]);
await js("g.phase='loot';g.loot={gold:14,healed:6,cards:['rush','bash','iron'],p:'skillBrew'};render();act('collect');act('take',1);act('take',2);act('finishLoot')");
assert.deepEqual(await js("[g.phase,modal,g.pot.length,g.deck.length]"),['map','',3,12]);
await js("g.act=3;g.room='boss';g.bossPlan[2]=1;battleStart(g);render()");await wait(420);await shot('噩梦千页龙');await js("enemies()");
await js("g.act=1;g.room='boss';g.bossPlan[0]=0;battleStart(g);render()");await wait(380);await shot('噩梦织网女王');
await js("g.phase='event';g.event=33;render()");
await shot("暴雨邮局");
await js("act('event',1)");
assert.deepEqual(await js("g.deck.slice(-2)"),["undertow","rainLetter+"]);
await js("document.body.innerHTML='<section style=\"background:#fff1d7;display:grid;grid-template-columns:repeat(4,1fr);position:fixed;inset:0;z-index:99999\">'+Array.from({length:12},(_,i)=>'<div style=\"position:relative;justify-self:center;width:215px;height:210px;align-self:center\">'+darkSprite(i,0)+'</div>').join('')+'</section>'");
await shot("怪诞图集");
console.log("Catalog, per-target preview, brew, deferred discard, independent loot and nightmare encounters OK");
ws.close()
