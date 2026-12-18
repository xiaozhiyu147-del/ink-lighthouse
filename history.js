"use strict";
// Keep the live trail with the resumable run. Only write the archive when it ends.
const journal=(()=>{
 const limit=100,results={won:"通关",lost:"战败",quit:"放弃"};
 let memory=[],unavailable=false,filter=0,selectedId="",tab=0;
 const storageKey=()=>key+"-history";
 function read(){
   if(unavailable)return memory;
   try{
     const raw=JSON.parse(localStorage.getItem(storageKey())||"[]");
     if(Array.isArray(raw))memory=raw.filter(r=>r&&results[r.result]&&heroes[r.hero]&&Array.isArray(r.route)&&Array.isArray(r.deck)).slice(0,limit)
   }catch{unavailable=true}
   return memory
 }
 function delta(before,after){
   const rest=before.slice(),gain=[];
   for(const item of after){
     const i=rest.indexOf(item);
     if(i<0)gain.push(item);else rest.splice(i,1)
   }
   return [gain,rest]
 }
 function update(run,quit=false){
   if(!run.act||!run.path||run.phase==="cover")return;
   const log=run.log??={
     id:Date.now().toString(36)+"-"+Array.from(crypto.getRandomValues(new Uint32Array(2)),n=>n.toString(36)).join(""),
     partial:run.act>1||run.path.length>0,route:[],deck:run.deck.slice(),relic:run.relic.slice()
   };
   if(log.closed)return;
   const floor=run.path.length;
   let line=log.route.at(-1);
   if(floor&&(!line||line.a!==run.act||line.n!==floor||line.duel!==!!run.second)){
     line={a:run.act,n:floor,room:run.room,place:regionName(run),duel:!!run.second};
     log.route.push(line)
   }
   if(line){
     if(floor){
       if(run.room==="event"&&!line.event)line.event=events(run)[run.event]?.[0];
       if(run.b?.foes.length)line.foes=run.b.foes.map(f=>f.name).join("、");
       line.hp=run.hp;line.max=run.max;line.gold=run.gold;line.room=run.room
     }
     const [gain,loss]=delta(log.deck,run.deck),[items]=delta(log.relic,run.relic);
     if(gain.length)(line.gain??=[]).push(...gain);
     if(loss.length)(line.loss??=[]).push(...loss);
     if(items.length)(line.items??=[]).push(...items)
   }
   log.deck=run.deck.slice();log.relic=run.relic.slice();
   const result=results[run.phase]?run.phase:quit?"quit":null;
   if(!result)return;
   const {hero,a,act,hp,max,gold,kills,elites,turns}=run;
   const record={...log,hero,a,act,floor,hp,max,gold,kills,elites,turns,result,place:regionName(run),pot:run.pot.slice(),time:Date.now()};
   memory=[record,...read().filter(r=>r.id!==log.id)].slice(0,limit);
   try{localStorage.setItem(storageKey(),JSON.stringify(memory));unavailable=false}
   catch{unavailable=true}
   log.closed=true
 }
 const date=n=>{
   const t=new Date(n),two=k=>String(k).padStart(2,"0");
   return t.getFullYear()+"."+two(t.getMonth()+1)+"."+two(t.getDate())+" "+two(t.getHours())+":"+two(t.getMinutes())
 };
 const plain=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
 const title=r=>heroes[r.hero].name+" · 进阶 "+r.a;
 const place=r=>"第"+"一二三"[r.act-1]+"幕 · "+plain(r.place)+(r.floor?" "+r.floor+" 层":" · 入口");
 const badge=r=>'<span class="stamp '+r.result+'">'+results[r.result]+'</span>';
 const cardNames=keys=>keys.map(k=>Cards[k]?.name||"旧版牌").join("、");
 function list(){
   const rows=memory.filter(r=>!filter||Object.keys(heroes)[filter-1]===r.hero);
   const wins=rows.filter(r=>r.result==="won"),lost=rows.filter(r=>r.result==="lost").length;
   const stats=rows.length+" 局　"+wins.length+" 通关　"+lost+" 战败　"+(rows.length-wins.length-lost)+" 放弃";
   const filters=["全部","守灯人","观星师"].map((n,i)=>button("journalFilter",n,i,false,i===filter?"primary":"")).join("");
   const entries=rows.map(r=>{
     const last=r.route.at(-1),opponent=r.floor&&last?.foes?plain(last.foes):"";
     return '<button class="logRow" data-act="journalEntry" data-i="'+memory.indexOf(r)+'">'+badge(r)+'<span>'+title(r)+'<small>'+date(r.time)+'</small></span><span>'+place(r)+'<small>'+(opponent||r.turns+" 回合")+'</small></span><b>›</b></button>'
   }).join("");
   return panel("登塔历史",stats,'<div class="logMenu">'+filters+'</div><div class="logList">'+(entries||'<p class="noRecord">还没有记录。通关、战败或确认放弃后，本次冒险会记在这里。</p>')+'</div><p class="logNote">'+(unavailable?"浏览器存储不可用，新记录仅在本次打开期间可见。":"当前浏览器保存最近 "+limit+" 局，点击一局可回看路线与牌组。")+'</p>'+button("close","返回"),"logBook")
 }
 function route(r){
   let act=0,rows="";
   for(const l of r.route){
     if(l.a!==act){act=l.a;rows+='<h3>第'+"一二三"[act-1]+'幕　'+plain(l.place)+'</h3>'}
     const changes=[];
     if(l.gain)changes.push("获得 "+cardNames(l.gain));
     if(l.loss)changes.push("移除 "+cardNames(l.loss));
     if(l.items)changes.push("遗物 "+l.items.map(k=>relics[k]?.[0]).join("、"));
     const label=[l.event,l.foes].filter(Boolean).map(plain).join(" · ")||rooms[l.room]||"未知";
     rows+='<div class="logFloor"><span class="'+(Object.hasOwn(rooms,l.room)?l.room:'event')+'">'+l.n+'　'+icon(l.room)+'</span><span>'+(l.duel?"连战 · ":"")+label+(changes.length?'<small>'+changes.join("　")+'</small>':"")+'</span><span>'+icon("heart")+l.hp+'/'+l.max+'</span><span>'+icon("coin")+l.gold+'</span></div>'
   }
   return (r.partial?'<p>从更新后的楼层开始记录。</p>':"")+(rows||'<p class="noRecord">尚未进入房间。</p>')
 }
 function inventory(r){
   const items=r.relic.map(k=>relics[k]?'<span data-tip="'+relics[k][1]+'">'+itemIcon(k)+' '+relics[k][0]+'</span>':"").join("");
   const potionsLeft=r.pot.map(k=>potions[k]?.[0]).join("、")||"无";
   const deck=[...new Set(r.deck)].filter(k=>Cards[k]).map((k,i)=>'<div>'+card(k,i)+'<b> × '+r.deck.filter(id=>id===k).length+'</b></div>').join("");
   return '<div class="logItems">'+items+'</div><p>剩余药水　'+potionsLeft+'</p><div class="cards logDeck">'+deck+'</div>'
 }
 function view(){
   const r=memory.find(row=>row.id===selectedId);
   if(!r)return list();
   const summary=[r.turns+" 回合","击败 "+r.kills+" 名敌人","精英 "+r.elites+" 组",r.hp+"/"+r.max+" 生命",r.gold+" 金币"];
   return panel(badge(r)+" "+title(r),place(r)+"　"+date(r.time),'<p class="logStats"><span>'+summary.join("</span><span>")+'</span></p><div class="logMenu">'+button("journalList","‹ 全部记录")+button("journalTab","逐层路线",0,false,!tab?"primary":"")+button("journalTab","牌组 "+r.deck.length+" · 遗物 "+r.relic.length,1,false,tab?"primary":"")+'</div><div class="logList">'+(tab?inventory(r):route(r))+'</div>',"logBook")
 }
 function open(a,i){
   if(a==="history"){read();filter=0;selectedId=""}
   if(a==="journalFilter")filter=i;
   if(a==="journalList")selectedId="";
   if(a==="journalEntry"){selectedId=memory[i]?.id;tab=0}
   if(a==="journalTab")tab=i
 }
 return {update,open,view}
})();