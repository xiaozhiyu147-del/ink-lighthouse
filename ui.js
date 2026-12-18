"use strict";
const $=s=>document.querySelector(s);
const shapes={
 tower:'<path fill="currentColor" d="M12 0l2 7 2 2H8l2-2zM7 10h10v2l-1 1 1 6 3 4h-6v-6l-2-2-2 2v6H4l3-4 1-6-1-1z"/><path d="M2 5l4 2M22 5l-4 2M1 12h3m16 0h3"/>',
 heart:'<path fill="#e75142" d="M12 21L2 11C-2 3 7 0 12 6c5-6 14-3 10 5Z"/><path stroke="#ffad80" d="M5 8l2-2"/>',
 coin:'<circle cx="12" cy="12" r="10" fill="#c38424"/><circle cx="12" cy="12" r="7" fill="#ffc542" stroke="#8d5312"/><path fill="#a76a1b" d="M12 6l4 6-4 6-4-6z"/>',
 deck:'<path d="M3 6l3-2 2 1m-6 4l2 10 2 1M9 2h12v17H9zM6 6v16h12"/><path fill="currentColor" d="M15 6l3 5-3 4-3-4Z"/>',
 map:'<path d="M2 5l7-3 7 3 6-3v17l-6 3-7-3-7 3zM9 2v17m7-14v17M4 13l2-2m5-2l2 1m5 2l2-2"/>',
 menu:'<path d="M10 2h4l1 3 2 1 3-1 2 4-2 2v2l2 2-2 4-3-1-2 1-1 3h-4l-1-3-2-1-3 1-2-4 2-2v-2L2 9l2-4 3 1 2-1Z"/><circle cx="12" cy="12" r="4"/>',
 potion:'<path d="M8 2h8v3h-1v4a7 7 0 1 1-6 0V5H8ZM9 5h6"/><path fill="currentColor" d="M7 14q2-2 5 0t5 0a5 5 0 1 1-10 0Z"/>',
 lamp:'<path d="M9 5a3 3 0 1 1 6 0M3 9h18l-9-5zM6 9l1 10h10l1-10M5 22l2-3h10l2 3Z"/><path fill="#ffb532" d="M12 11q5 6 0 6t0-6Z"/>',
 shield:'<path fill="#367fba" d="M12 2L3 5q0 13 9 17 9-4 9-17Z"/><path fill="currentColor" d="M12 6l-4 2q0 6 4 9Z"/>',
 sword:'<path fill="currentColor" d="M21 2l-1 6L9 18l-3-3L16 3zM3 12l9 9M7 17l-5 5"/>',
 fight:'<path d="M2 2l5 1 13 14-3 3L3 7zM22 2l-5 1-4 5m7-1-4 4m-8 2-5 5 3 3 5-5M3 15l6 6m6 0 6-6M2 22l3-3m14 0 3 3"/>',
 elite:'<path d="M4 13a9 9 0 1 1 16 0l-3 3v5H7v-5ZM8 10l2 2H8zm8 0-2 2h2zM10 21v-3m4 3v-3"/>',
 rest:'<path fill="#d3652d" d="M12 2q2 8-4 10l-2-4Q0 18 12 19q12-1 6-12l-2 4Z"/><path d="M4 22l16-3M4 19l16 3"/>',
 event:'<path d="M6 8c0-8 13-8 12 0 0 4-6 3-6 8m0 4v1" stroke-width="3"/>',
 shop:'<path d="M3 10v11h18V10M2 10l3-7h14l3 7q-4 5-7 0-3 5-6 0-3 5-7 0ZM9 21v-6h6v6"/>',
 boss:'<path fill="currentColor" d="M2 6l6 5 4-9 4 9 6-5-3 12H5zM5 21h14"/>',
 bolt:'<path fill="currentColor" d="M15 1L3 14h8l-2 9 12-14h-8Z"/>',
 draw:'<path d="M3 7l2 14 12 1M6 4l2 15h12M9 2h13v15H9Zm4 8 3-4 3 4m-3-4v8"/>',
 discard:'<path d="M3 7l2 14 12 1M6 4l2 15h12M9 2h13v15H9Zm4 3 6 9m0-9-6 9"/>',
 close:'<path d="M5 5l14 14M5 19L19 5"/>',
 up:'<path d="M4 11l8-8 8 8h-5v10H9V11Z" fill="currentColor"/>',
 diamond:'<path d="M12 1l8 11-8 11-8-11z"/><path d="M12 7l3 5-3 5-3-5Z" fill="currentColor"/>'
};
Object.assign(shapes,{
 chest:'<path d="M2 10Q2 4 7 4h10q5 0 5 6v10H2zm0 0h20M6 5v15M18 5v15M11 10v4h2v-4"/>',
 sun:'<circle cx="12" cy="12" r="6"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
 leaf:'<path d="M3 18Q0 3 22 2q-1 22-17 17m-3 3L16 8"/>',
 eye:'<path d="M1 12Q12-3 23 12 12 27 1 12Z"/><circle cx="12" cy="12" r="4"/>',
 spike:'<path d="M2 18L1 9l5 2 1-8 5 6 5-7 1 9 5-2-2 9zM5 21h14"/>',
 quill:'<path d="M2 22L16 8M6 18C5 4 16 1 22 2q1 6-4 10l-5 1 2 2q-2 2-9 3"/>',
 boot:'<path d="M10 2h10v7l2 7v5H2q-1-6 7-7l3-5zM3 18h18M9 13l3 2M4 8h4M2 5h5"/>',
 bag:'<path d="M9 7L6 2l6 2 6-2-3 5q15 15-3 15T9 7Zm-1 0h8M12 11v7m-3-4h6"/>',
 dig:'<path d="M4 10q-3 4-2 12 8 0 12-4zM9 14l9-9m-3-2 6 6M16 3l2-2 5 5-2 2"/>',
 eraser:'<path d="M2 15l13-13 7 7-12 12H8zM7 10l8 8m-5 3h12"/>',
 drop:'<path d="M12 2Q-3 22 12 22 27 22 12 2ZM9 13q-2 3 1 5"/>',
 knot:'<path d="M3 4c22 1 20 20 6 16S6 2 16 6 18 25 6 15 18 9 22 20"/>',
 ticket:'<path d="M1 9l18-7 1 4q-4 3 2 5l1 4-18 7-1-4q4-4-2-5zM12 5l1 3m1 3 1 3m1 2 1 2"/>',
 hammer:'<path d="M3 10l8-8 5 5-8 8zM11 12l9 10 3-3-10-9"/>',
 compass:'<circle cx="12" cy="12" r="10"/><path d="M17 5l-3 9-8 5 4-9zM10 10l4 4"/>',
 check:'<path d="M3 12l6 7L21 4" stroke-width="3"/>'
});
shapes.orbit='<ellipse cx="12" cy="12" rx="12" ry="4.5" transform="rotate(-29 12 12)"/><path fill="#ffc53e" d="M10 3l4 5 6-1-3 6 4 5-7-1-5 5-1-7-6-3 7-3z"/>';
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+(shapes[k]||shapes.diamond)+'</svg>';
const key="inkTower-V3";
let g,modal="",selected=-1,locked=false,audio,notice,canSave=true,pickPot=-1,focusCard=-1,pending=0;
let prefs={sound:true,fast:false,wins:{keeper:[],stargazer:[]},last:0};
try{Object.assign(prefs,JSON.parse(localStorage.getItem(key+"prefs")));g=JSON.parse(localStorage.getItem(key))}catch{}
g??={phase:"cover",a:prefs.last,hero:"stargazer"};pending=g.a;
g.hero??=g.phase==="cover"?"stargazer":"keeper";
updateBattle(g.b);
if(g.shop?.relics?.some(it=>goldRelics.has(it.id))){
 const stock=g.shop.relics.filter(it=>!goldRelics.has(it.id));
 const safe=Object.keys(relics).filter(k=>relicRank(k)>=0&&relicRank(k)<3&&!goldRelics.has(k)&&!has(g,k)&&!stock.some(it=>it.id===k)&&!exclusive[g.hero==="keeper"?"stargazer":"keeper"].includes(k));
 while(stock.length<3&&safe.length){const id=safe.shift();stock.push({id,cost:[150,250,300][relicRank(id)]})}
 g.shop.relics=stock
}
if(g.act&&!g.bossPlan){
 g.bossPlan=bossPlan();
 g.bossPlan[g.act-1]=0;g.bossPlan[3]=3;
}
const medals=()=>prefs.wins[g.hero]||[];
let brewSlot=0,library=0,pathFilter=-1,showPlus=false;
const currentHero=()=>heroes[g.hero]||heroes.keeper;
function save(){
 journal.update(g);
 try{localStorage.setItem(key,JSON.stringify(g));localStorage.setItem(key+"prefs",JSON.stringify(prefs))}
 catch{canSave=false}
}
function sfx(k){
 if(!prefs.sound||!window.AudioContext)return;
 audio??=new AudioContext();
 const notes=({attack:[250,83],defend:[534,718],end:[190,120],win:[330,494,660,988],select:[520],fail:[183,147,92]})[k]||[390];
 notes.forEach((f,i)=>{
  const osc=audio.createOscillator(),amp=audio.createGain(),t=audio.currentTime+i*(k==="attack"?.04:.09);
  osc.type=k==="attack"?"sawtooth":"triangle";
  osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(k==="attack"?32:f*.97,t+.18);
  amp.gain.setValueAtTime(.001,t);amp.gain.exponentialRampToValueAtTime(.085,t+.01);amp.gain.exponentialRampToValueAtTime(.001,t+.35);
  osc.connect(amp).connect(audio.destination);osc.start(t);osc.stop(t+.36)
 })
}
function toast(t){
 clearTimeout(notice);$("#toast").textContent=t;$("#toast").classList.add("show");
 notice=setTimeout(()=>$("#toast").classList.remove("show"),1900)
}

const artBox=[
 [[0,45,461,451],[465,59,559,438]],[[0,516,428,440],[433,516,591,440]],[[0,969,378,561],[380,970,644,560]],
 [[5,40,459,460],[471,37,553,463]],[[0,533,488,431],[493,533,531,431]],[[0,964,430,570],[430,964,594,570]],
 [[0,20,471,463],[471,20,553,463]],[[0,485,419,475],[420,485,604,475]],[[0,964,465,571],[467,964,557,571]]
];
// Frame bounds in atlas coordinates (260 × 390). Each pair uses the same scale.
const frames=[
 [[6,10,114,112],[120,10,140,112]],[[9,128,93,122],[102,128,158,122]],[[0,260,103,118],[103,260,157,118]],
 [[2,5,116,116],[118,5,142,116]],[[3,125,100,119],[103,125,157,119]],[[0,248,112,129],[112,248,148,129]],
 [[3,18,104,101],[107,18,153,101]],[[0,130,105,115],[105,130,155,115]],[[0,267,105,99],[105,267,155,99]],
 [[9,16,112,104],[121,16,139,104]],[[0,145,110,99],[110,145,150,99]],[[5,257,95,121],[100,257,160,121]],
 [[3,18,111,94],[114,18,146,94]],[[6,126,109,111],[115,126,145,111]],[[3,244,103,142],[106,244,154,142]],
 [[1,9,101,108],[102,9,158,108]],[[1,123,105,122],[106,123,154,122]],[[2,253,96,130],[98,253,162,130]],
 [[5,1,104,120],[109,1,151,120]],[[4,122,102,126],[106,122,154,126]],[[0,250,85,139],[85,250,175,139]],
 [[10,20,103,101],[113,20,147,101]],[[1,128,114,122],[115,128,145,122]],[[3,266,95,112],[98,266,162,112]],
 [[12,18,105,100],[117,18,143,100]],[[9,138,105,100],[114,138,146,100]],[[1,258,118,114],[119,258,141,114]],
 [[0,3,100,116],[100,3,160,116]],[[0,134,98,113],[98,134,162,113]],[[0,260,95,126],[95,260,165,126]],
 [[9,14,99,101],[108,14,152,101]],[[10,132,102,104],[112,132,148,104]],[[4,246,97,126],[101,246,159,126]]
];
// These sheets are indexed by name to preserve the battle rules in older saves.
const bestiaryNames=["山脊狼王","幼狼","棘背狼","雾哨","拦路贼","蝙蝠","月哨","赤羽决斗士","碎瓷蟹","护航铁螯","潮灯","电光水母","潮底灯","灯笼水母","缚潮女巫","鱼市恶霸","扛锚手","拖锚船长","铜鸟","逆羽","上弦鸟","左旋发条","右旋发条","猫头鹰","吞书者","黄铜审判官","锈钟","倒走的钟","暮钟裁决者","孢子兵","草尖射手","橡木卫兵","棘巢猎手","河豚护卫","墨汁画师","乌墨学徒","浪尖哨兵","齿轮犬","活页咒典","炉火童子","持耙鼠兵","草叉手","长枪鼠将","扑击手","鼠骑队长","滚刀车","脱粒机","磨坊齿轮","谷仓门卫","荆轮","铁齿收割王","打谷机","掷石鸦","麦田暗哨","稻草使者","麦垛黑爵","榛子卫兵","荆冠卫士","盾果骑士","嫩枝剑士","橡木圣骑","花冠近卫","迷香蛾","花间信使","毒粉散播者","树梢扑翼","夜香蝶后","荆背獠牙","花丛伏兵","藤蔓幼猪","绯红獠牙","蔷薇公爵","甲板炮兵","红嘴号手","掌旗鹦鹉","狙击炮手","红羽炮长","桅顶哨兵","独眼鲨","绳索水手","巡舱刀手","破船刀客","黑潮大副","提火桶","双管火桶","重桶护卫","铁钉炸桶","爆破手","王庭长枪","贝壳伏兵","浮光守卫","珍珠骑士","宝珠守望","幻音海马","深海歌者","吹泡手","金鳍吹奏者","颂潮乐师","涌潮号手","斑斓重钳","浅滩护卫","断刃螯虾","毒刺龙虾","铁钳将军"];
let wonderSerial=0;
function darkSprite(id,action){
 const ink="#262236",gold="#f3b951",bone="#fff0c9",berry="#b13f59",sea="#389695",night="#474573",leaf="#497967";
 const path=(d,c="none",w=3)=>'<path d="'+d+'" fill="'+c+'" stroke-width="'+w+'"/>',dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const group=(tr,s)=>'<g transform="'+tr+'">'+s+'</g>';
 const fan=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join("");
 const pair=fn=>fn+group("translate(200 0) scale(-1 1)",fn);
 const gem=(x,y,r,c)=>path("M"+x+" "+(y-r)+"l"+r*.65+" "+r+" -"+r*.65+" "+r+" -"+r*.65+" -"+r+"Z",c);
 const dial=(x,y,r)=>dot(x,y,r,gold)+dot(x,y,r*.85,bone)+fan(12,j=>group("rotate("+30*j+" "+x+" "+y+")",path("M"+x+" "+(y-r*.82)+"v"+r*.15,ink,2)))+path("M"+x+" "+(y-r*.62)+"v"+r*.62+"l-"+r*.52+" "+r*.3);
 const petals=(x,y,n,r,c)=>group("translate("+x+" "+y+")",fan(n,j=>group("rotate("+360*j/n+")",path("M0 0Q-"+r*.7+" -"+r*.8+" 0 -"+r+"Q"+r*.7+" -"+r*.8+" 0 0",c,2)))+dot(0,0,r*.29,gold));
 const sway=action?14:0;
 const tendrils=(c,n)=>fan(n,j=>group("translate("+(46+j*108/(n-1))+" 0)",path("M0 94q"+(24-j*6-sway)+" 29 -10 53t-6 "+(24+j%3*6),ink,10)+path("M0 94q"+(24-j*6-sway)+" 29 -10 53t-6 "+(24+j%3*6),c,5)+gem(-16,172+j%3*6,6,gold)));
 const legs=pair(fan(3,j=>group("rotate("+(-15+j*17+sway)+" 90 107)",path("M91 110L"+(40-j*9)+" 56 7 161 42 78 86 123Z",j%2?berry:night)+dot(37-j*8,67,5,gold))));
 const crown=path("M70 57L61 23 87 42 100 8 111 42 140 21 131 57Z",gold)+gem(100,41,9,berry);
 const bell=path("M37 139Q65 122 61 79Q61 38 100 39Q140 40 140 84Q135 109 164 139Z",night)+path("M57 81Q97 92 143 81M50 121Q96 135 152 121",gold,5)+path("M36 139Q100 127 164 139Q103 171 36 139Z",ink)+dot(100,153,13,gold);
 let body="";
 switch(id){
 case 0:
   body=legs+path("M99 20Q39 19 54 89L99 165Q178 70 137 36Z",night)+pair(path("M100 32L65 64 100 130M100 34V133M69 52Q91 79 100 53M59 80Q84 105 100 77M76 111Q94 122 100 105","none",2).replace('fill="none"','stroke="#fce0a2"'))+crown+gem(100,89,24,berry)+gem(100,89,11,bone)+dot(100,160,10,bone);break;
 case 1:
   body=pair(fan(5,j=>group("rotate("+j*12+" 94 141)",path("M100 148Q36 96 38 13Q51 64 89 75Z",j%2?gold:bone))))+path("M29 168Q81 47 113 23L70 171Z",leaf)+path("M27 56Q77 -24 175 56Q88 24 58 89Z",berry)+dial(100,104,34)+pair(path("M98 141L50 183 94 164Z",gold));break;
 case 2:
   body=pair(path("M88 92L40 178 57 181 92 137 85 189 97 180 104 115Z",night)+path("M88 92L44 60 16 21 35 36 31 8 45 40 65 57 60 14 77 49 94 69Z",leaf)+petals(37,40,6,20,berry)+petals(71,27,5,14,bone))+path("M48 91Q100 40 152 91L120 145 80 145Z",leaf)+petals(100,99,9,49,bone)+gem(100,99,18,berry);break;
 case 3:body=tendrils(sea,7)+path("M16 96Q23 41 100 15Q171 34 184 96Q139 142 16 96Z",sea)+pair(path("M100 16Q47 39 54 105L100 90Z",night))+fan(5,j=>dot(43+j*28,97,8,bone))+gem(100,57,32,gold);break;
 case 4:body=tendrils(night,6)+path("M14 99Q56 134 188 86L147 139 62 146Z",berry)+path("M102 114V7M57 109V26M149 93V38","none",6)+fan(3,j=>group("translate("+(12+j*46)+" "+(j===1?0:17)+")",path("M43 16Q4 40 0 84L55 82Q34 54 43 16Z",night)+gem(28,61,12,gold)))+fan(5,j=>dot(66+19*j,123-j*2,5,gold));break;
 case 5:body=tendrils(berry,5)+fan(9,j=>group("rotate("+(j-4)*19+" 100 134)",path("M100 135Q61 65 100 15Q138 57 100 135Z",j%2?berry:bone)))+dot(100,94,37,sea)+dot(91,83,21,bone)+path("M28 123Q83 202 172 122Q91 144 28 123Z",gold);break;
 case 6:body=legs+path("M44 158L51 77 73 62 60 14H88L98 47 114 14H144L131 70 157 151Z",berry)+path("M38 155H160L141 178H60Z",night)+dot(98,106,40,ink)+group("translate(54 57) scale(.9)",sigil(3))+pair(path("M50 92L21 66 12 115 43 144Z",gold));break;
 case 7:body=fan(13,j=>group("translate("+(174-12*j)+" "+(122+33*Math.sin(j*.47)-j*3)+") rotate("+(-j*5)+")",path("M0 21L-23 -16 1 -6 23 -17 16 16Z",j%3?bone:berry)+path("M0 -6V19M6 0L16 -6","none",1.6)))+path("M45 62L1 86 46 89 16 112 71 94 74 49 111 16 53 40Z",night)+gem(53,65,10,gold);break;
 case 8:body=pair(path("M99 69Q14 9 20 52L48 81 8 73 57 114 25 127 86 141Z",night))+path("M50 183L100 42 147 187 100 165Z",berry)+dial(100,78,57)+gem(100,151,33,gold);break;
 case 9:body=pair(path("M65 95Q8 73 39 14Q-4 103 57 171L40 186 86 164Z",berry))+bell+crown+gem(100,102,16,gold);break;
 case 10:body=tendrils(sea,4)+path("M183 42Q152 126 110 96Q78 76 124 58Q172 43 172 124Q132 196 81 129L26 90 15 16Q68 78 102 106Q158 157 144 98Z",gold)+path("M13 14Q-2 86 56 105Q70 39 13 14Z",night)+dot(135,80,11,bone);break;
 case 11:body=pair(path("M98 86Q8 142 32 179L87 130 71 182 103 159Z",leaf))+petals(100,85,12,77,berry)+petals(100,85,8,53,gold)+petals(100,85,6,34,berry)+gem(100,85,17,bone);break
 }
 const uid="wonder"+(++wonderSerial);
 const texture='<defs><filter id="'+uid+'" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB"><feTurbulence baseFrequency=".07" numOctaves="3" result="grain"/><feDisplacementMap in="SourceGraphic" in2="grain" scale="3.6" xChannelSelector="R" yChannelSelector="G" result="rough"/><feTurbulence type="fractalNoise" baseFrequency=".48" numOctaves="2"/><feColorMatrix type="saturate" values="0"/><feComposite in2="rough" operator="in"/><feBlend in2="rough" mode="soft-light"/></filter><pattern id="'+uid+'h" width="5" height="7" patternTransform="rotate(33)" patternUnits="userSpaceOnUse"><path d="M0 1V7" stroke="#261837" stroke-width="1.25"/></pattern></defs>';
 const shade=body.replace(/fill="(?!none)[^"]+"/g,'fill="url(#'+uid+'h)"').replace(/stroke-width="[\d.]+"/g,'stroke-width="0.6"');
 body='<g filter="url(#'+uid+')">'+body+'<g opacity=".33" transform="translate(1.25 1)">'+shade+'</g></g>';
 return '<svg class="sprite wonder" viewBox="0 0 200 200" stroke="'+ink+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+texture+group(action?"translate(-13 16) rotate(-12 100 110)":"translate(0 0)",body)+'</svg>'
}
function monsterSprite(f,action=0){
 if(f.name==="暮钟裁决者")return darkSprite(9,action);
 if(f.name==="雾笛手")return darkSprite(10,action);
 if(f.name==="蔷薇公爵")return darkSprite(11,action);
 const i=bestiaryNames.indexOf(f.name);
 if(i<0)return sprite(f.art,action);
 const attackType=[37,39,32].includes(f.art)?12:[41,35,11].includes(f.art)?13:[34,36,33].includes(f.art)?14:[40,42,21].includes(f.art)?10:[10,19,20].includes(f.art)?11:[13,14,23,15].includes(f.art)?15:8;
 return '<i class="sprite folk folk'+Math.floor(i/16)+'" style="background-position:'+i%4*100/3+'% '+Math.floor(i%16/4)*100/3+'%">'+(action?'<i class="beastSwing folk6" style="background-position:'+attackType%4*100/3+'% '+Math.floor(attackType/4)*100/3+'%"></i>':'')+'</i>'
}
function sprite(n,action=0){
 const boss=[6,25,28,7,26,29,8,27,30].indexOf(n);
 if(boss>=0)return darkSprite(boss,action);
 if(n>=10){
   const pair=frames[n-10],sheet=["coast","clockwork","meadow","salt","vault","wardenInk","regentInk","wheatFolk","groveFolk","deckFolk","reefFolk"][Math.floor((n-10)/3)];
   const [x,y,w,h]=pair[action],scale=100/Math.max(...pair[0].slice(2));
   return `<i class="sprite ${sheet}" style="width:${w*scale}%;height:${h*scale}%;background-size:${26000/w}% ${39000/h}%;background-position:${x*100/(260-w)}% ${y*100/(390-h)}%"></i>`
 }
 if(n===9)return '<i class="sprite astro '+(action?'casting':'idle')+'"></i>';
 const [x,y,w,h]=artBox[n][action];
 const scale=100/Math.max(...artBox[n][0].slice(2));
 return `<i class="sprite sheet${Math.floor(n/3)}" style="width:${w*scale}%;height:${h*scale}%;background-size:${102400/w}% ${153600/h}%;background-position:${x*100/(1024-w)}% ${y*100/(1536-h)}%"></i>`
}
// Small ink illustrations shared by the story cards and the larger stage puppets.
function sigil(i){
 const ink="#282038",pale="#fff2c8",gold="#ffc34c",red="#ee7249",blue="#5cbebb",violet="#9272b6";
 const p=(d,c="none")=>'<path d="'+d+'" fill="'+c+'"/>',o=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const ring=(n,shape)=>Array.from({length:n},(_,k)=>'<g transform="rotate('+360*k/n+' 50 50)">'+shape+'</g>').join("");
 const shard=p("M50 49Q32 22 50 5Q66 28 50 49",violet)+p("M50 43V16");
 const art=[
 p("M50 68Q23 77 52 81T33 94M21 81Q7 78 12 70M70 65Q88 58 90 39")+p("M48 5L85 28 50 71 16 32Z",red)+p("M48 5L50 71 16 32 85 28Z",gold)+p("M36 69L27 61 23 75Z",blue),
 ring(6,p("M36 9L51 2 65 10V26L51 34 36 26Z",gold))+p("M17 31L50 23 83 32Q84 72 50 92Q15 78 17 31Z",blue)+p("M50 30V82Q25 64 26 39Z",pale),
 ring(5,p("M50 33L39 5 51 16 61 5Z",gold))+o(50,50,28,ink)+p("M50 19L57 43 80 50 58 58 50 81 43 57 23 50 42 42Z",gold),
 p("M47 90Q5 78 25 34L40 47Q55 31 49 4Q90 40 78 70Q68 94 47 90Z",red)+p("M43 89Q26 74 55 41Q49 61 66 65Q67 88 43 89",gold)+p("M9 72L91 52M15 87L88 69"),
 p("M9 51Q30 10 74 43L91 23 87 76 74 55Q24 88 9 51Z",blue)+p("M30 32L53 14 65 35M27 69L57 83 66 61M36 33L52 63 62 38 74 55",pale)+o(25,48,4,ink),
 p("M8 78L66 18 68 6 90 28 76 31 24 90Z",pale)+p("M21 66L38 81M55 27L70 41M70 57Q77 73 89 55M79 63V41L92 35",gold)+[34,44,54].map(x=>o(x,101-x,3,ink)).join(""),
 p("M7 33L78 13 93 66 21 87Z",pale)+p("M7 33L59 56 78 13M20 86L43 50M69 36L92 66")+o(56,53,10,red)+p("M14 7L5 20M39 6L32 16M79 80L72 92"),
 o(50,17,12,gold)+o(50,17,5,ink)+p("M44 28V70L23 59 31 50 5 46 12 74 17 66 50 94 84 65 89 73 95 45 70 51 78 59 56 70V28Z",blue)+p("M22 31H78V41H22Z",gold),
 o(50,50,39,ink)+p("M33 20L60 40 48 53 64 65Q32 57 48 82Q19 63 45 57L33 45 49 35Z",pale)+p("M17 61L81 26",gold),
 p("M44 6H55L59 59 87 46Q82 84 50 95Q16 80 11 45L42 60Z",blue)+p("M15 53Q48 101 84 54L50 94Z",pale)+o(50,62,10,gold),
 ring(9,shard)+o(50,50,24,gold)+o(55,46,20,ink),
 p("M20 8L78 14 86 91 14 78Z",red)+p("M28 4L80 16 69 81 11 68Z",pale)+p("M36 19L66 26M33 30L63 37M29 41L50 46M43 75L83 25 84 49Z",blue),
 ring(6,p("M50 50V7M39 15L50 27 61 15M36 29L50 42 64 29"))+o(50,50,10,blue),
 ring(8,p("M40 27V9H60V27Z",red))+o(50,50,30,violet)+o(50,50,15,pale)+p("M63 6L43 33 55 54 37 92"),
 p("M8 45Q29 3 69 19T74 80Q31 99 25 61Q21 25 63 32Q91 45 63 65Q39 77 39 51Q43 39 57 49",blue),
 ring(4,p("M49 52L30 19 49 5 66 26Z",violet)+p("M49 7L50 46 34 20",pale)),
 p("M11 18L46 33V8L69 37 94 28 75 61 90 82 54 69 36 95 29 70 7 72 23 48Z",violet)+p("M24 49H38L44 31 55 71 62 51H81"),
 o(50,50,42,violet)+o(50,50,33,pale)+p("M50 23V51L25 67M36 9L63 32 54 47 71 72 59 92")
 ];
 return '<g stroke="'+ink+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+art[i]+'</g>'
}
function drawing(id){
 if(id>=200)return '<svg class="drawing astral" viewBox="0 0 100 100">'+sigil(id-200)+'</svg>';
 if(id>=50){
   const n=id-50;
   return '<i class="drawing sketchArt deckArt'+Math.floor(n/16)+'" style="background-position:'+n%4*100/3+'% '+(Math.floor(n/4)%4)*100/3+'%"></i>'
 }
 if(id>=18)return '<i class="drawing '+(id<34?'forgeArt':'starArt')+'" style="background-position:'+(id-18)%4*100/3+'% '+(Math.floor((id-18)/4)%4)*100/3+'%"></i>';
 if(id===16||id===17){
   const star=(x,y,s)=>'<path transform="translate('+x+' '+y+') scale('+s+')" fill="#ffce40" d="M0-22 6-8 21-5 10 5 13 20 0 12-14 19-11 4-21-7-6-8Z"/>';
   const stars='<path fill="#5561ac" d="M65 9Q16 9 11 52C13 86 57 101 82 66Q41 73 40 38Q42 19 65 9Z"/><path d="M21 48q0 26 27 30M25 35l-3 5m41 39-9 1"/>'+star(69,36,.87)+star(48,16,.35)+star(86,57,.35);
   const beams='<path fill="#ec8b48" d="M7 87L70 14 55 54ZM26 94L78 62 64 84zM5 63L24 20 37 32Z"/><path d="M7 73l35-40M27 80l32-31M41 89l36-18"/>'+star(70,27,.94)+star(29,23,.56)+star(79,71,.66);
   return '<svg class="drawing astral" viewBox="0 0 100 100" aria-hidden="true"><g stroke="#27222b" stroke-width="4">'+(id===16?stars:beams)+'</g></svg>'
 }
 return '<i class="drawing" style="background-position:'+id%4*100/3+'% '+Math.floor(id/4)*100/3+'%"></i>'
}
const itemIcon=k=>'<span class="item symbol'+Object.keys(relics).indexOf(k)%5+'">'+icon(relics[k][2])+'</span>';
const bottle=p=>'<span class="bottle" style="--fill:'+(p?potions[p][2]:"transparent")+'">'+icon('potion')+'</span>';
const button=(action,label,i=0,disabled=false,cl="")=>`<button class="btn ${cl}" data-act="${action}" data-i="${i}" ${disabled?"disabled":""}>${label}</button>`;
const primary=(action,label,i)=>button(action,label,i,false,"primary");
function panel(title,sub,content,cl=""){
 return `<section class="paper ${cl}"><h1>${title}</h1>${sub?'<p>'+sub+'</p>':""}${content}</section>`
}
function hitLine(c,b,f){
 const n=timesFor(c,b);
 const hits=Array.from({length:n},(_,h)=>cardHit(c,b,f?{...f,shellReady:!h&&f.shellReady,mark:Math.max(0,f.mark-h)}:null));
 if(hits.every(v=>v===hits[0]))return hits[0]+(n>1?"×"+n:"");
 return hits.join("+")
}
function choiceBonus(c,kind){
 if(kind==="toss"){
   if(c.onTossDraw)return "抽 "+c.onTossDraw+" 张";
   if(c.onTossEnergy)return "+"+c.onTossEnergy+" 能量";
   if(c.onTossVigor)return "+"+c.onTossVigor+" 活力";
   if(c.onTossBlock)return "+"+c.onTossBlock+" 格挡";
   if(c.onTossMark)return "全体 +"+c.onTossMark+" 星印";
   if(c.onTossPoison)return "全体 +"+c.onTossPoison+" 中毒"
 }
 if(kind==="burn"){
   if(c.onBurnEnergy)return "+"+c.onBurnEnergy+" 能量";
   if(c.onBurnDraw)return "抽 "+c.onBurnDraw+" 张";
   if(c.onBurnThorn)return "+"+c.onBurnThorn+" 荆棘"
 }
 return ""
}
function desc(c,b,target=-1){
 if(c.curse)return c.note;
 const d=[],live=b?.foes.filter(f=>f.hp>0),f=target>=0?b.foes[target]:live?.length===1?live[0]:null;
 const extra=b?.flow>0;
 if(c.hit)d.push((c.all?"全体":"")+hitLine(c,b,f)+" 伤害");
 if(c.block)d.push(cardBlock(c,b,f)+" 格挡");
 if(c.vigor)d.push((c.vigor+(extra?c.flowVigor||0:0)+(b?.focus||0)+Number(!!b&&has(g,"lens")&&!b.infused))+" 活力");
 if(c.brewPoison)d.push("已有中毒翻倍");
 for(let k of [...bad,"mark"])if(c[k])d.push((c.all&&!c.hit?"全体":"")+c[k]+" "+statuses[k][0]);
 if(c.tickPoison)d.push("再按总毒层扣血");
 for(let k of ["str","dex","thorn","ward"])if(c[k])d.push(c[k]+" "+statuses[k][0]);
 if(c.retaliate)d.push("本轮每击反伤 "+c.retaliate);
 if(c.pay)d.push("失去 "+c.pay+" 生命");
 if(c.heal)d.push("回复 "+c.heal+" 生命");
 if(c.energy)d.push("获得 "+c.energy+" 能量");
 if(c.draw)d.push("抽 "+c.draw+" 张");
 if(c.toss)d.push("选弃 "+c.toss+" 张");
 if(c.burn)d.push("选 "+c.burn+" 张消耗");
 if(c.spikes)d.push("生成 "+c.spikes+" 张盾刺");
 if(c.after)d.push("攻击后 +"+(c.after+(b?.focus||0)+Number(!!b&&has(g,"lens")&&!b.infused))+" 活力");
 if(c.store)d.push("下轮保留格挡");
 if(c.venomPerHit)d.push("每段附 "+c.venomPerHit+" 中毒");
 const toss=choiceBonus(c,"toss"),burn=choiceBonus(c,"burn");
 if(toss)d.push("主动弃掉本牌时"+toss);
 if(burn)d.push("本牌被消耗时"+burn);
 if(c.freeIf)d.push("本轮"+({tossed:"主动弃牌",spikesPlayed:"打出盾刺",spentTurn:"消耗牌",lost:"失血"})[c.freeIf]+"后 0 费");
 if(c.burnDraw)d.push("本轮消耗过牌抽 "+c.burnDraw+" 张");
 if(c.lossDraw)d.push("本轮失血后抽 "+c.lossDraw+" 张");
 if(c.scaling)d.push("力量按 "+c.scaling+" 倍计算");
 if(c.shield)d.push(b?"已加格挡值":"伤害加上格挡值");
 if(c.starShield)d.push(b?"已加活力值":"格挡加上活力值");
 if(c.fireBonus)d.push("每消耗 1 张 +"+c.fireBonus);
 if(c.spikeBonus)d.push("每打过 1 张盾刺 +"+c.spikeBonus);
 if(c.spentBlock)d.push("每消耗 1 张 +"+c.spentBlock);
 if(c.thornBonus)d.push("反击与荆棘每点 +"+c.thornBonus);
 if(c.woundHit||c.woundBlock)d.push("每失去生命 1 次 +"+(c.woundHit||c.woundBlock));
 if(c.venomHit||c.venomBlock)d.push("每层已有中毒 +1");
 if(c.vulBonus)d.push(f?.vul?"已含破甲 +"+c.vulBonus:"目标易伤时 +"+c.vulBonus);
 if(c.stackBlock)d.push(b?.block?"已含叠甲 +"+c.stackBlock:"已有格挡时 +"+c.stackBlock);
 if(c.comboHit)d.push(b?.attacks?"已含追击 +"+c.comboHit:"本轮攻击过 +"+c.comboHit);
 if(c.comboDraw)d.push("本轮攻击过则抽 "+c.comboDraw+" 张");
 if(c.skillHit)d.push(b?.last==="技能"?"已含连携 +"+c.skillHit:"上张是技能 +"+c.skillHit);
 if(c.skillHits)d.push(b?.last==="技能"?"已含额外 "+c.skillHits+" 次":"上张是技能多打 "+c.skillHits+" 次");
 if(c.attackDraw)d.push("上张是攻击抽 "+c.attackDraw+" 张");
 if(c.tossHit)d.push(b?.tossed?"已含弃牌 +"+c.tossHit*b.tossed:"本轮每主动弃 1 张 +"+c.tossHit);
 if(c.perMarkDraw)d.push("目标有星印抽 1 张");
 if(c.flowHits||c.flowVigor||c.flowBlock||c.flowEnergy)d.push((extra&&!c.flowEnergy?"已含抽牌加成":"本轮额外抽过牌")+(c.flowHits?"多打 1 次":c.flowEnergy?"返 1 能量":" +"+(c.flowVigor||c.flowBlock)));
 const effects={
  armor:"回合开始 +# 格挡",mist:"回合开始全体 +# 中毒",temper:"每回合首次主动消耗 +# 力量",
  forge:"每消耗 1 张 +# 格挡",carry:"每回合保留至多 # 格挡",scavenge:"每回合前 2 次主动消耗各抽 # 张",
  watch:"每回合首张技能 +# 格挡",echo:"每回合首次攻击后 +# 活力",reserve:"每回合首次多段攻击抽 # 张",
  focus:"卡牌给予的活力 +#",bloodRage:"每轮首次失去生命 +# 力量",bloodShield:"每次失去生命 +# 格挡",
  quiver:"回合开始生成 # 张盾刺",serrate:"盾刺伤害 +#",spite:"每受 1 段攻击 +# 格挡",march:"每回合第 2 张攻击 +# 能量",
  drum:"回合开始 +# 力量",embers:"每主动消耗 1 张对全体打 # 点",memory:"每轮首次额外抽牌 +# 活力",
  venom:"每段攻击附加 # 中毒",drizzle:"每主动弃 1 张对全体打 # 点",phaseGuard:"技能后接攻击 +# 格挡",
  stencil:"回合开始全体 +# 星印",phaseVigor:"攻击后接技能 +# 活力",archive:"每轮首次主动弃牌 +# 能量",
  twilight:"每轮首次额外抽牌 +# 格挡",insight:"回合开始多抽 # 张"
 };
 for(const key in effects)if(c[key])d.push(effects[key].replace("#",c[key]));
 if(c.exhaust)d.push("消耗");
 return d.join("。").replace(/\d+/g,"<b>$&</b>")
}
function linkActive(c,b){
 return !!(b&&((b.choice&&choiceBonus(c,b.choice.kind))||cardCost(c,b)<c.cost||(c.burnDraw&&b.spentTurn)||(c.lossDraw&&b.lost)||(b.flow&&(c.flowHits||c.flowBlock||c.flowEnergy||c.flowVigor))||
   (b.last==="技能"&&(c.skillHit||c.skillHits))||(b.last==="攻击"&&c.attackDraw)||
   (b.tossed&&c.tossHit)||(b.attacks&&(c.comboHit||c.comboDraw))||
   (b.block&&c.stackBlock)||(b.foes.some(f=>f.hp>0&&f.vul)&&c.vulBonus)))
}
function card(id,i,action="",preview=true){
 const c=Cards[id],hand=action==="play",b=hand?g.b:null;
 const gap=Math.min(1.025,3.87/Math.max(1,(b?.hand.length||1)-1));
 const j=hand?(i-(b.hand.length-1)/2)*gap:0;
 const tip=Object.keys(statuses).filter(k=>c[k]).map(k=>statuses[k].join(" · "));
 if(c.tickPoison)tip.push("施毒后立刻额外结算全部中毒伤害，保留层数且无视格挡。");
 if(c.burn)tip.push("打出后点选要消耗的手牌。消耗会移出本场战斗，可选状态与诅咒。");
 if(c.toss||choiceBonus(c,"toss")||c.tossHit||c.freeIf==="tossed")tip.push("主动弃牌由你点选。回合结束自动弃牌不触发。");
 if(c.flowHits||c.flowEnergy||c.flowBlock||c.flowVigor)tip.push("回合开始的常规抽牌除外。使用卡牌、药水或遗物抽到牌即可触发。");
 if(c.pay)tip.push("无视格挡支付生命。生命不足时不能打出。");
 if(c.woundHit||c.woundBlock)tip.push("本场每次损失生命都计数，包括支付生命。");
 if(c.venomBlock)tip.push("格挡按目标施毒前的中毒层数计算。");
 if(c.hit&&b&&!b.choice)tip.push("敌人身上的红色数字是扣除格挡后的预计生命损失。");
 if(b&&(linkActive(c,b)||c.woundHit||c.woundBlock||c.spentBlock||c.thornBonus))tip.push("亮起时已计入本次加成。");
 if(c.spikes)tip.push("盾刺是 0 费攻击，造成 4 点伤害并消耗。");
 if(c.fireBonus&&b)tip.push("已消耗 "+b.spent+" 张，伤害已计入。");
 if(c.spikeBonus&&b)tip.push("已打出 "+b.spikeCount+" 张盾刺，伤害已计入。");
 if(c.power)tip.push("能力在本场战斗内持续生效。");
 if(c.exhaust)tip.push("消耗后本场战斗不再抽到此牌。");
 const reward=choiceBonus(c,b?.choice?.kind),cost=action==="brewTake"?0:cardCost(c,b,i);
 const d=desc(c,b),compare=preview&&Cards[id.replace(/\+$/,"")+"+"]&&!c.curse;
 if(hand&&b.gifts?.[i])tip.push("药水生成，本回合 0 费。");
 if(compare&&action)tip.push("右键或点箭头查看升级。");
 return `<button class="card rank${c.rank??3} ${hand&&linkActive(c,b)?"linked":""} ${c.type==="攻击"?"red":c.power?"gold":c.curse?"purple":"blue"} ${id.endsWith("+")?"plus":""} ${hand&&!b.choice&&(cost>b.energy||g.hp<=(c.pay||0))?"spent":""} ${hand&&i===selected?"chosen":""}" style="--offset:${j};--rise:${j*j};--ord:${i}" ${action?'data-act="'+action+'" data-i="'+i+'"':""} ${compare?'data-card="'+id+'"':""} data-tip="${tip.join(" ")}">
 <span class="name">${c.name}</span>${compare&&action?'<span class="compareIcon" aria-label="查看升级对比" data-tip="查看升级对比 · 右键或 U"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8l5-5 5 5M8 3v10"/></svg></span>':""}<span class="cost${cost<c.cost?" free":""}">${c.curse?"×":cost}</span>${drawing(c.art)}${reward?'<span class="choiceBonus">'+reward+'</span>':""}<span class="type">${c.curse?c.type:c.type+" · "+cardRank(c)}</span><span class="text ${d.replace(/<.*?>/g,"").length>30?"packed":d.replace(/<.*?>/g,"").length>16?"dense":""}"><span>${d}</span></span></button>`
}
function stats(){
 const z=g.path.length;
 $("header").innerHTML=`<div class="group"><div class="brand">${icon("tower")}烬灯塔</div><span class="stat hp" data-tip="生命值归零，本次冒险结束">${icon("heart")}${g.hp}/${g.max}</span><span class="stat money" data-tip="在商店消费">${icon("coin")}${g.gold}</span>
 <div class="bottles">${Array.from({length:slots(g)},(_,i)=>{let p=g.pot[i];return `<button data-act="potion" data-i="${i}" data-tip="${p?potions[p].slice(0,2).join(" · ")+"，点击使用或丢弃":"空药水槽"}">${bottle(p)}</button>`}).join("")}</div></div>
 <div class="location"><button data-act="map">第${"一二三"[g.act-1]}幕 · ${regionName(g)}　${z}/16</button><button data-act="levelinfo" data-tip="查看本局进阶效果">进阶 ${g.a}</button></div>
 <div class="group nav"><button data-act="map" data-tip="登塔路线 [M]">${icon("map")}<span>地图</span></button><button data-act="deck" data-tip="完整牌组 [D]">${icon("deck")}<span>牌组</span> ${g.deck.length}</button><button data-act="menu" aria-label="设置" data-tip="玩法与设置 [Esc]">${icon("menu")}</button></div>`;
 $("#relics").innerHTML=g.relic.map(k=>`<button data-act="relic" data-tip="${relicName(k)+" · "+relics[k].slice(0,2).join(" · ")}">${itemIcon(k)}</button>`).join("")
}
function intention(b,f){
 const m=intent(b,f);
 const negative=[...bad.filter(k=>m[k]).map(k=>statuses[k][0]+" "+m[k]),m.junk?"杂音 ×"+m.junk:"",m.burn?"烫伤 ×"+m.burn:""].filter(Boolean).join(" ");
 return '<div class="intent" data-tip="本轮结束后，'+f.name+'将'+[m.atk?'攻击 '+m.damage+(m.times?' × '+m.times:'')+' 点':'',m.windup?'蓄力，下次攻击额外造成 10 点伤害，可扣除其 '+m.windup+' 点生命打断':'',m.cover?'给队友 '+m.cover+' 点格挡，独自作战时给自己':'',m.block?'获得 '+m.block+' 点格挡':'',m.str?'增加 '+m.str+' 点力量':'',negative?'施加'+negative:''].filter(Boolean).join('，')+'">'+
 (m.atk?'<span class="atk">'+icon('sword')+m.damage+(m.times?'×'+m.times:'')+'</span>':'')+
 (m.cover?'<span class="ice">守护 '+m.cover+'</span>':'')+(m.windup?'<span>蓄力 '+m.windup+'</span>':'')+
 (m.block?'<span class="ice">'+icon('shield')+m.block+'</span>':'')+
 (m.str?'<span>'+icon('up')+m.str+'</span>':'')+(negative?'<small>'+negative+'</small>':'')+'</div>'
}
function tags(s,b,hp){
 return Object.entries(statuses).filter(([k])=>s[k]&&(k!=="shell"||s.shellReady)).map(([k,[name,help]])=>`<button data-act="states" data-tip="${name} · ${help}" class="mark ${bad.includes(k)?"bad":""} ${k}">${name} <b>${k==="clock"?s.ticks+"/":k==="overheat"||k==="slow"?Math.min(b.used,s[k])+"/":k==="bloom"?Math.min(2,s.hitsTaken||0)+"/2 · 回复 ":""}${s[k]}</b>${k==="poison"&&hp>0?(hp<=s[k]?" · 致命":" → "+(hp-s[k])+" 血"):""}</button>`).join("")
}
function unitHUD(b,f,i,hp=g.hp){
 const hero=i<0,unit=hero?{hp,max:g.max}:f,s=hero?b:f;
 const toxic=Math.min(unit.hp,s.poison||0);
 const segment=toxic?'<i class="poisonLoss" style="left:'+100*(unit.hp-toxic)/unit.max+'%;width:'+100*toxic/unit.max+'%"></i>':"";
 return `<div class="unitname">${hero?currentHero().name:f.name}</div>
 <div class="bar">${s.block?'<strong>'+icon("shield")+s.block+'</strong>':""}<div style="width:${100*unit.hp/unit.max}%"></div>${segment}<span>${unit.hp} / ${unit.max}</span></div><div class="tags">${tags(s,b,unit.hp)}</div>`
}
const magicGroups=[
 ["cog","#ffb540","quiver toothed thorn backlash keep"],
 ["ember","#ff652a","bell phoenix banner foundry drum march rage charge"],
 ["ruby","#dc3255","hotBlood lifeline"],
 ["venom","#71ce6c","fog pest"],
 ["lunar","#78bfea","echo night wind signal clock diadem"],
 ["prism","#aa95ff","axis corona atlas"],
 ["crystal","#ffafa1","prism"],
 ["page","#58d5cc","squall orrery light chalice oracle"]
];
const baseName=id=>id.replace(/\+$/,"");
const magicOf=id=>magicGroups.find(([,color,ids])=>ids.split(" ").includes(baseName(id)))||magicGroups.at(-1);
const inkStar='<path d="M0-7 2-2 7 0 2 2 0 7-2 2-7 0-2-2Z"/>';
function aura(b){
 if(!b.powers.length)return "";
 const unique=[...new Set(b.powers.map(magicOf))],t=-Math.round(performance.now());
 const rings=unique.map(([kind,tint],k)=>{
   const shape=({
    crystal:'<path d="M0-8 5 0 0 7-5 0Z" fill="#ffd3ea"/><path d="M0-8V7M-5 0H5"/>',
    cog:'<path d="M-5-4 0-10 5-4 4 2 0 4-4 2Z"/><circle r="1.7" fill="#fff9cb"/>',
    ember:'<path d="M0 5Q-8 2 -2-5L-1-1 2-10Q10 3 0 5Z"/><path fill="#ffec81" stroke="none" d="M0 3Q-3 1 1-3L2 2Z"/>',
    ruby:'<path d="M0-9Q-10 4 0 6Q10 4 0-9Z"/><path stroke="#ffe1ba" d="M-2-1Q-4 2-1 3"/>',
    lunar:'<path d="M4-6A7 7 0 1 0 5 5Q-4 3 4-6Z" fill="#ffdc77"/>',
    venom:'<circle r="4.8"/><circle cx="4" cy="-5" r="2"/><circle cx="-1.6" cy="-1.7" r="1" fill="#ffffd7" stroke="none"/>',
    page:'<path d="M-4-6 5-4 3 6-5 4Z" fill="#fff6c6"/><path d="M-2-2 2-1M-2 1 1 2"/>'
   })[kind]||inkStar;
   if(kind==="venom"||kind==="ember"||kind==="ruby"||kind==="page"){
     const cloud=kind==="venom",fire=kind==="ember";
     const bank=cloud?'<path d="M-51 43 Q-62 32-46 29 Q-46 16-33 21 Q-26 8-9 30 L9 29 Q15 17 28 23 Q40 10 45 26 Q62 22 55 42 Q3 54-51 43Z" opacity=".65" fill="#85d33c" stroke="#3d6430" stroke-width="1.3"/>':"";
     const pieces=Array.from({length:fire?10:7},(_,j)=>{
       const x=(j%2?-1:1)*(23+(j*11)%28),y=fire?41:cloud?38:34-j*6;
       const size=fire?.92:cloud?.82:.65;
       return `<g transform="translate(${x} ${y}) scale(${size})"><g class="riseCharm" style="--age:${t-291*j}ms;--life:${fire?1.8:2.6}s">${shape}</g></g>`
     }).join("");
     const flames=fire?'<path d="M-53 44Q-61 29-48 10L-45 28Q-31 10-38-2Q-21 9-26 30L13 36Q37 23 32 2L43 21 49 10Q58 28 51 45Z" opacity=".56" fill="#ff9b3d" stroke="#e45723"/>':"";
     return `<g class="drifting ${kind}" fill="${tint}" stroke="#493446" stroke-width="1.2">${bank}${flames}${pieces}</g>`
   }
   const n=kind==="cog"?12:unique.length===1?5:3;
   const r=kind==="crystal"?41:kind==="cog"?47:kind==="lunar"?43:49;
   const icons=Array.from({length:n},(_,j)=>`<g transform="rotate(${j*360/n}) translate(0 -${r}) scale(${unique.length<3?.77:.57})">${shape}</g>`).join("");
   const angle=kind==="crystal"?"rotate(-32) scale(1.25 .51)":kind==="lunar"?"rotate(24) scale(1.18 .76)":"";
   return `<g transform="${angle}"><g class="spellRing" style="--spin:${13+k*4}s;--age:${t}ms;--direction:${k%2?"reverse":"normal"}" stroke="#382437" stroke-width="1.05" fill="${tint}"><circle fill="none" r="${r}" stroke="${tint}" stroke-width="1.5" stroke-dasharray="${kind==="cog"?"3 2":"18 5 1 4"}"/>${icons}</g></g>`
 }).join("");
 const motes=Array.from({length:8},(_,j)=>{
   const [kind,tint]=unique[j%unique.length];
   return `<g transform="translate(${(j%2?-1:1)*(29+j*1.75)} ${30-j*4})"><g class="sparkMote" style="--age:${t-j*401}ms" fill="${tint}" stroke="#442b36" stroke-width="1.6">${kind==="venom"?'<circle r="4"/>':inkStar}</g></g>`
 }).join("");
 const tint=unique.at(-1)[1];
 return `<div class="aura" aria-hidden="true" style="--magic:${tint}"><svg viewBox="-65 -65 130 130">${rings}${motes}</svg></div>`
}
function castFx(id,unitId=-1){
 if(reduced())return;
 const el=$("#unit"+unitId);if(!el)return;
 const card=Cards[id],k=baseName(id);
 const mode=card.power?"pulse":card.pay?"red":card.poison||card.venomPerHit?"venom":card.mark||["cascade","deluge","shine","equinox","meteor","stars","flare","scissor","atlas"].includes(k)?"nova":
   ["blast","fault","storm","turbine","chopper","ram","quake","foundry","siege"].includes(k)?"slash":
   ["rampart","bastion","wall","keep","iron","tide"].includes(k)?"guard":"";
 if(!mode)return;
 const t=({red:"#e83c53",venom:"#90d24b",guard:"#64d7ff",nova:"#ffdd53",slash:"#ff923e"})[mode]||magicOf(id)[1];
 const node=document.createElement("div"),r=el.getBoundingClientRect();
 node.className="castInk "+mode;
 node.style.cssText="width:"+r.width*1.24+"px;left:"+(r.left+r.width*.5)+"px;top:"+(r.top+r.height*.52)+"px;--magic:"+t;
 let lines="";
 for(let i=0;i<10;i++){
   const shape=mode==="venom"?'<circle cy="-39" r="4.8"/>':mode==="nova"||mode==="pulse"?'<g transform="translate(0 -44)">'+inkStar+'</g>':'<path d="M0-28 3-43 0-54 -2-44Z"/>';
   lines+='<g transform="rotate('+(36*i+7)+')">'+shape+'</g>'
 }
 const accent=mode==="guard"?'<path d="M0-34 30-25Q32 12 0 33Q-32 12-30-25Z" fill-opacity=".48"/><path d="M0-27V27M-22-10H22" stroke="#fffbd7" stroke-width="4"/>':
  mode==="slash"?'<path d="M-53 31Q-9-3 42-50L-3 6 39-17-18 29-7 8Z" fill="#fffbca"/>':
  mode==="nova"?'<path d="M0-42 7-8 35 0 8 6 0 41-6 7-36 0-6-7Z" fill="#fff4a0"/>':"";
 node.innerHTML='<svg viewBox="-60 -60 120 120" stroke="#40222b" fill="'+t+'"><g class="rays">'+lines+'</g><circle fill="none" stroke="'+t+'" stroke-width="2.5" r="33" stroke-dasharray="18 3 1 2"/>'+accent+'</svg>';
 $("#fx").append(node);
 node.animate([{scale:.26,opacity:0,rotate:"-18deg"},{offset:.28,opacity:1,scale:.83},{offset:.6,opacity:.85},{scale:1.15,rotate:"10deg",opacity:0}],{duration:(mode==="pulse"?610:400)*speed(),easing:"ease-out"}).finished.then(()=>node.remove(),()=>node.remove())
}

function actor(b,f,i){
 const hero=i<0,a=hero?currentHero().art:f.art,dual=b.foes.length>1;
 return `<div class="actor ${hero?"hero":"foe"} ${dual&&!hero?"dual":""} ${g.room==="boss"&&!hero?"large":""} a${a} ${!hero&&!f.hp?"dead":""}" style="left:${hero?23:dual?60+i*23:76}%" id="unit${i}" ${hero?"":'data-act="target" data-i="'+i+'"'}>
 ${hero?"":intention(b,f)}<div class="shadow"></div><div class="figure">${hero?sprite(a)+sprite(a,1):monsterSprite(f)+monsterSprite(f,1)}${hero?aura(b):""}</div>
 <div class="info">${unitHUD(b,f,i)}</div></div>`
}
function battle(){
 let b=g.b,ns=selected!==-1||pickPot!==-1;
 return `<div class="round">第 ${b.turn} 回合${has(g,"pact2")?" · "+b.used+"/6":""}</div>
 <div class="field ${ns?"aim":""}">${actor(b,null,-1)}${b.foes.map((f,i)=>actor(b,f,i)).join("")}</div>
 <button class="job" data-act="states" data-tip="${currentHero().trait}">${g.hero==="keeper"?("盾刺 "+b.spikeCount+" · 消耗 "+b.spent):"活力 "+b.vigor+" · 弃牌 "+b.tossed}</button>
 <div class="hand ${b.choice?"selectHand":""}" style="--count:${b.hand.length}">${b.hand.map((id,i)=>card(id,i,"play")).join("")}</div>
 ${b.choice?'<div class="pickHand">'+b.choice.name+'　点选'+(b.choice.kind==="burn"?"消耗":"弃掉")+' '+b.choice.left+' 张手牌'+(b.choice.pending?.length?'<small>已选 '+b.choice.pending.map(k=>Cards[k].name).join("、")+' · 选完结算</small>':"")+'</div>':""}
 ${ns?'<button class="cancel" data-act="cancel">选择目标 · 点击取消</button>':""}
 <div class="energy" data-tip="能量 · 回合结束时清零">${icon("bolt")}<b>${b.energy}</b><small>/${maxEnergy(g)}</small></div>
 <button class="pile draw" data-act="draw">${icon("draw")}<b>${b.draw.length}</b><span>抽牌堆</span></button>
 <button class="end ${b.hand.every((k,i)=>cardCost(Cards[k],b,i)>b.energy)?"ready":""}" data-act="end" ${b.choice?"disabled":""} data-tip="弃掉手牌，敌人行动 [E]">${b.choice?"请先选牌":"结束回合 ›"}</button>
 <button class="pile discard" data-act="discard">${icon("discard")}<b>${b.discard.length}</b><span>弃牌堆</span></button>`
}
const nodeTips={fight:"普通敌人，胜利后获得金币和选牌机会",event:"可能遇到事件、敌人、宝箱或商人",rest:"休息回血，或锻造一张牌",shop:"购买卡牌、遗物、药水或永久删牌",elite:"强敌，胜利后必得遗物，稀有卡更常见",chest:"获得遗物与金币",boss:"击败本幕首领"};
let fieldAct=1,fieldKind=0,fieldLand=0;
function fieldGuide(){
 const a=g.phase==="cover"?pending:g.a,act=fieldAct;
 const room=["fight","elite","boss"][fieldKind];
 const tabs=(labels,action,active)=>labels.map((t,i)=>button(action,t,i,false,i===active?"primary":"")).join("");
 const row=room==="fight"?[0,1,2,7,8,3,4,5,6,9,10,11]:act===3&&room==="boss"&&a===20?[0,1,2,3]:[0,1,2];
 const details=m=>[
   m.atk?"攻击 "+m.atk+(m.times?"×"+m.times:""):"",
   m.block?"格挡 "+m.block:"",m.cover?"守护 "+m.cover:"",m.str?"力量 +"+m.str:"",
   m.windup?"蓄力 "+m.windup:"",m.junk?"杂音 ×"+m.junk:"",m.burn?"烫伤 ×"+m.burn:"",
   ...bad.map(k=>m[k]?statuses[k][0]+" "+m[k]:"")
 ].filter(Boolean).join("、");
 if(room==="boss"&&g.bossPlan)row.sort((x,y)=>Number(y===g.bossPlan[act-1])-Number(x===g.bossPlan[act-1]));
 const entries=row.map((key,i)=>{
   const members=monsters({a,room,act,fights:0,bossPlan:{[act-1]:fieldLand}},key);
   const heading=room==="fight"?(i<5?"前段":"后段")+" · "+(i<5?i+1:i-4):room==="elite"?"精英 · "+(i+1):key===3?"进阶 20 · 追加首领":(regions[act-1][key]||regions[act-1][0])+(g.bossPlan?.[act-1]===key?" · 本局首领":"");
   const info=members.map(f=>{
     const skills=Object.entries(statuses).filter(([k])=>f[k]).map(([k,[n,tip]])=>'<p><b>'+n+" "+f[k]+'</b>　'+tip+'</p>').join("");
     const moves=f.moves.map((m,t)=>'<span><i>'+(t+1)+'</i>'+details(m)+'</span>').join("");
     return '<div class="species"><div class="sketch">'+monsterSprite(f)+'</div><div><h3>'+f.name+' <small>'+icon("heart")+f.hp+(f.block?"　初始格挡 "+f.block:"")+'</small></h3><div class="sequence">'+moves+'</div>'+skills+'</div></div>'
   }).join("");
   return '<article class="'+(room==="boss"&&g.bossPlan?.[act-1]===key?"thisBoss":"")+'"><div class="booklabel">'+heading+'</div>'+info+(room==="boss"&&act<3?button("viewLand","查看"+regions[act-1][key]+"的小怪",key):"")+'</article>'
 }).join("");
 return panel("怪物图鉴","进阶 "+a+"　·　按顺序循环行动，伤害为力量、虚弱和易伤生效前的基础值。",
   '<div class="indexes"><div>'+tabs(["第一幕","第二幕","第三幕"],"bookAct",act-1)+'</div><div>'+tabs(["普通战","精英","首领"],"bookRoom",fieldKind)+'</div></div>'+
   (act<3&&fieldKind!==2?'<div class="routeTabs">'+tabs(regions[act-1],"bookLand",fieldLand)+'</div>':"")+
   '<div class="booknote">蓄力后下一击额外造成 10 点伤害，提前扣除标示的生命值可以打断。守护为同伴提供格挡，单独作战时保护自己。</div>'+
   '<div class="bestiary">'+entries+'</div>'+button("close","返回"),"guide")
}
function chart(preview){
 const n=g.path.length,[bossName,bossArt,hint]=currentBoss(g);
 let lines="",dots="";
 g.map.forEach((row,l)=>row.forEach(({x,type,to},j)=>{
  const y=96-l*6.13,active=!preview&&l===n&&canEnter(g,j);
  for(const k of to){
    const x2=g.map[l+1][k].x;
    const done=g.path[l]===j&&g.path[l+1]===k;
    const here=g.path[l]===j&&l===n-1;
    lines+=`<path d="M${x} ${y} Q${(x+x2)/2+((l+j)%2?1.6:-1.6)} ${y-3.1} ${x2} ${y-6.13}" class="${done?"traced":here?"open":""}"/>`
  }
  if(!j)dots+=`<label style="top:${y}%">${l+1}</label>`;
  dots+=`<button style="left:${x}%;top:${y}%" class="${active?"available":g.path[l]===j?"visited":l<n?"past":""} ${type}" data-tip="${rooms[type]} · ${nodeTips[type]}" aria-label="第${l+1}层 ${rooms[type]}" data-act="enter" data-i="${j}" ${active?"":"disabled"}>${icon(type)}${active?'<span>'+rooms[type]+'</span>':''}</button>`
 }));
 const choices=g.map[n]?.map(({type},i)=>canEnter(g,i)?button("enter",icon(type)+rooms[type],i):"").join("");
 return `<section class="paper mapview"><div class="chart"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${lines}</svg>${dots}</div>
 <aside><button class="bossIcon" data-act="bossGuide" aria-label="查看本幕首领">${monsterSprite({name:bossName,art:bossArt})}</button><h2>${regionName(g)}</h2>
 <div class="bossDetails"><span class="tinyLand">${regionName(g)}　</span><button class="inline" data-act="bossGuide">首领 · ${bossName} ›</button><button class="inline" data-act="guide">怪物图鉴</button></div>
 <p class="bossTip">${hint}</p>
 <div class="legend">${Object.keys(rooms).map(t=>'<span class="'+t+'" data-tip="'+nodeTips[t]+'">'+icon(t)+rooms[t]+'</span>').join("")}</div>
 ${preview?'<h3>第 '+n+' 层 · '+rooms[g.room]+'</h3>'+primary('close','返回'):('<h3>前往第 '+(n+1)+' 层</h3><div class="next">'+choices+'</div>')}
 </aside></section>`
}
// The groupings are a reading guide only. Rewards still roll rarity before identity.
const builds={
 keeper:[
  ["坚壁盾击","先叠格挡再出盾击。闭门跟在防御后，1 费就能再叠 11 点。","iron gate bash bulwark parry wall ram keep poker swing bastion rampart bank ironHeart"],
  ["盾刺连发","钉射生成盾刺。打出盾刺后，追斩降到 0 费，还能吃到追击加成。锯齿轮把每张盾刺从 4 伤提到 7 伤。","rivets coal follow siege skewer quiver toothed anvil grip shrapnel goad turbine charge bastion foundry"],
  ["消耗锻炉","淬火消耗添炭可回 1 能量，消耗弹片可多抽 1 张。之后分炉抽 2 张，封炉降到 0 费。","temper spark coal barbs poker char vent bell melt kindle bank anvil grip breath phoenix banner blast rekindle foundry"],
  ["失血反攻","血刃用 2 生命换 15 伤。接着铁心变成 0 费并提供 11 格挡，记仇打 11 点再抽 1 张。","redEdge oath hotBlood goad rouse grudge brawl ironHeart salve scarlet lifeline rekindle"],
  ["力量连击","先加力量再用双刃等多段牌。开山斧每点力量多打 4 点，战鼓每轮继续加力量。","twin lash follow twinEdge rage chopper morning brawl hotBlood banner charge drum scarlet storm turbine"],
  ["荆棘反击","对付多段攻击时出刺篱。即使完全格挡也能反击，震返还会在每段后补格挡。","barbs brace vise crossGuard backlash battering thorn quake wall rampart"],
  ["破甲重击","碎甲或突袭先上易伤。钩锁打易伤目标时，8 加 6 再乘 1.5，合计 21 点。","rush hook sweep swing openGuard breach roar shrapnel quake morning chopper fault"]
 ],
 stargazer:[
  ["活力多段","先用暮色、校准等牌积累活力，留给明耀或星瀑。每点活力对五段攻击合计增加 5 伤。","aim pin dusk swirl chart veil glide needle fall orbit deep misty echo pearl comet prism cascade flare tide equinox meteor deluge lumen"],
  ["星印追击","描星施加 3 星印。明耀每段消 1 层，多打 3 点，三段一共多打 9 点。","trace paired pin ring chisel link orbit swirl promise atlas adder cascade deluge sting"],
  ["中毒引爆","毒伞边防边叠毒。已有 6 毒时，浸染先翻倍再加 4，得到 16 毒，双牙能立刻结算一次。","toxin cap comet spore bite ivy steep venomArrow pest web needles fog adder sting"],
  ["弃牌循环","星图抽 3 弃 1，弃校准回 1 能量，星矢变成 0 费。洗墨弃 2 张能让弦月打 24 点。回合末自动弃牌不触发。","flick quill chart silk riffle dawn craneWing aim mist toxin ring skimmer post needle moon bow squall orrery"],
  ["额外抽牌","打出冰晶或星图，之后本回合的月坠从 7 格挡变成 12 格挡，月约从两段变为三段。","ice pin chart flick pendant quill silk promise almanac signal pearl hour dark clock diadem flare craneWing"],
  ["攻守交替","技能后用星尾可以从 8 伤变成 14 伤。攻击后接两仪，格挡 8 并抽 2 张牌。","trail mist ice dusk veil needle balance axis glide moon wind night orbit dark scissor corona"]
 ]
};
function cardLibrary(){
 const hero=g.hero||"keeper",pool=pools[hero],h=heroes[hero];
 const route=builds[hero][pathFilter];
 const ids=route?route[2].split(" "):library===3?pools.neutral.flat():pool[library];
 const tabs=rarityNames.map((n,i)=>button("lib",n+" "+pool[i].length,i,false,!route&&i===library?"primary":"")).join("")+
   button("lib","中立 "+pools.neutral.flat().length,3,false,!route&&library===3?"primary":"")+button("archive","特殊牌",2)+button("libPlus",showPlus?"查看原版":"查看升级版",0,false,showPlus?"primary":"");
 const lanes=builds[hero].map(([label],i)=>button("pathFilter",label,i,false,pathFilter===i?"primary":"")).join("");
 const note=route?route[1]:library===3?"中立牌主要出现在商店，两位角色都能购买。":h.trait;
 return panel(h.name+" · 职业图鉴","职业奖励 "+pool.flat().length+" 种　·　按流派看搭配，按稀有度看完整牌池",
   '<div class="libraryTabs">'+tabs+'</div><div class="lanes">'+lanes+'</div><p class="planText">'+note+'</p><div class="cards list">'+ids.map((k,i)=>card(k+(showPlus?"+":""),i)).join("")+'</div>',"catalog")
}

let archiveTab=0,archiveReturn="";
const specialIds=tales.map(t=>t[4]);
const curseIds=["scar","debt",...burdens.map(t=>t[0])];
function originText(id){
 const i=specialIds.indexOf(id);
 if(i>=0)return "第"+(eventAct(i+27))+"幕 · "+tales[i][0];
 if(id==="scar")return "进阶 10 起的初始牌";
 if(id==="debt")return "事件或血印契据";
 return tales.filter(t=>burdens[t[8]][0]===id).map(t=>t[0]).join("、")
}
function archiveBook(){
 const sampleRun=g.act?g:{...g,hp:80,max:80,deck:heroes[g.hero].deck,gold:99,pot:[],relic:[]};
 const scenes=events(sampleRun),isGear=archiveTab===0,isPotion=archiveTab===1;
 const labels=["遗物 "+Object.keys(relics).length,"药水 "+Object.keys(potions).length,"特殊牌 "+specialIds.length,"事件 "+scenes.length,"诅咒 "+curseIds.length];
 const tabs=labels.map((n,i)=>button("archiveTab",n,i,false,i===archiveTab?"primary":"")).join("");
 const types=isGear?["全部类别","初始","普通","罕见","稀有","首领"]:isPotion?["全部目标","自己","单个敌人","全体敌人"]:archiveTab===2?["全部类型","攻击","技能","能力"]:archiveTab===4?["全部诅咒","可移除","不可移除"]:["全部区域","通用","第一幕","第二幕","第三幕"];
 const select=(id,list)=>'<select aria-label="'+list[0]+'" id="'+id+'">'+list.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join("")+'</select>';
 const filter='<input type="search" id="findItem" aria-label="搜索图鉴" placeholder="搜名称或效果">'+select("itemType",types)+(isGear?select("itemHero",["全部角色","通用","守灯人专属","观星师专属"]):"")+(g.act&&archiveTab<2?'<label><input type="checkbox" id="owned">本局持有</label>':"");
 const records=[];
 const write=(type,who,count,content)=>records.push('<article data-type="'+type+'" data-who="'+who+'" data-held="'+count+'">'+content+'</article>');
 if(archiveTab<2){
   const source=isGear?relics:potions,bag=(isGear?g.relic:g.pot)||[];
   const keys=Object.keys(source);
   if(isGear)keys.sort((a,b)=>relicRank(a)-relicRank(b));
   for(const k of keys){
     const [name,effect]=source[k],count=bag.filter(id=>id===k).length;
     const owner=Object.keys(heroes).findIndex(h=>heroes[h].relic===k||exclusive[h].includes(k));
     const type=isGear?Math.min(relicRank(k)+2,5):potions[k][3]?2:["gold","smoke","crack","echoBrew"].includes(k)?3:1;
     const kind=isGear?relicName(k)+" · "+(owner<0?"通用":Object.values(heroes)[owner].name):types[type];
     write(type,owner+2,count,'<div class="artifact">'+(isGear?itemIcon(k):bottle(k))+'</div><div><small>'+kind+'</small>'+(count?'<em>持有'+(isGear?"":" ×"+count)+'</em>':"")+'<h3>'+name+'</h3><p>'+effect+'</p></div>')
   }
  }else if(archiveTab===2||archiveTab===4){
   (archiveTab===2?specialIds:curseIds).forEach((id,i)=>write(archiveTab===2?types.indexOf(Cards[id].type):id==="scar"?2:1,0,0,card(id,i)+'<p>'+originText(id)+'</p>'))
 }else{
   scenes.forEach(([name,story,opts],i)=>write(eventAct(i)+1,0,0,'<div><small>'+types[eventAct(i)+1]+'</small><h3>'+name+'</h3><p>'+story+'</p><ul>'+opts.map(([label])=>'<li>'+label+'</li>').join("")+'</ul></div>'))
 }
 return panel("奇遇与物品图鉴","",'<div class="archiveTabs">'+tabs+'</div><div class="archiveSearch">'+filter+'</div><div class="archiveList pane'+(archiveTab===4?2:archiveTab)+'">'+records.join("")+'</div><div class="archiveFoot"><small id="matched" aria-live="polite">共 '+records.length+' 项</small>'+button("archiveClear","清除筛选")+button("close","返回")+'</div>',"archiveBook")
}
function searchBook(){
 const area=$(".archiveList"),query=$("#findItem").value.trim().replaceAll(" ","");
 const who=+($("#itemHero")?.value||0),type=+$("#itemType").value,held=$("#owned")?.checked;
 let n=0;
 for(const row of area.children){
   row.hidden=!!((type&&+row.dataset.type!==type)||(who&&+row.dataset.who!==who)||(held&&!Number(row.dataset.held))||!row.textContent.replaceAll(" ","").includes(query));
   if(!row.hidden)n++
 }
 $("#matched").textContent=n?"共 "+n+" 项":"没有符合条件的条目";area.scrollTop=0
}
document.addEventListener("input",e=>{if(e.target.closest(".archiveSearch"))searchBook()});
function cover(){
 const h=currentHero(),r=relics[h.relic];
 const tabs=Object.values(heroes).map((v,i)=>`<button data-act="hero" data-i="${i}" aria-pressed="${v===h}">${icon(relics[v.relic][2])} ${v.name}</button>`).join("");
 return `<div class="cover"><div class="title"><h1>烬灯塔</h1><div>${h.name}的冒险手记</div></div><div class="traveller">${sprite(h.art)}</div>
 <div class="entry paper"><div class="heroTabs">${tabs}</div><div class="relicName">${r[0]}</div><div class="starter">${r[1]}</div><div class="trait">${h.trait}</div>
 <div class="indexLinks"><button class="previewDeck" data-act="starters">初始牌组</button><button class="previewDeck" data-act="library">职业图鉴</button><button class="previewDeck" data-act="guide">怪物图鉴</button><button class="previewDeck" data-act="archive">奇遇与物品图鉴</button></div>
 <div class="choose"><button data-act="lower" aria-label="降低进阶">‹</button><button data-act="levels">${pending?"进阶 "+pending:"标准模式"} ${medals().includes(pending)?icon("check"):icon("up")}</button><button data-act="raise" aria-label="提高进阶">›</button></div>
 <p>${levels[pending]}</p>${primary("start","开始登塔")}<button data-act="levels" class="link">查看全部 20 级进阶</button>　<button data-act="history" class="link">历史记录</button></div></div>`
}

function shopView(){
 const s=g.shop;
 const cost=c=>price(g,c.cost)+" 金币";
 const stock=(type,info)=>s[type].map((c,i)=>button(type,info(c.id)+"<strong>"+(c.sold?"已售出":cost(c))+"</strong>",i,c.sold||g.gold<price(g,c.cost)||type==="pots"&&g.pot.length>=slots(g))).join("");
 return panel("夜行商店","钱包里有 "+g.gold+" 金币　·　前五张为职业牌，后两张为中立牌 · 点牌购买，点 ↑ 对比升级",'<div class="stock">'+s.cards.map((c,i)=>'<div class="'+(c.sold?"sold":"")+'">'+card(autoUpgrade(g,c.id),i,c.sold?"":"buy")+'<p>'+(c.sold?"已售出":(c.sale?"半价 ":"")+cost(c))+'</p></div>').join("")+'</div><div class="shelf">'+stock("relics",k=>itemIcon(k)+'<span>'+relics[k][0]+' · '+relicName(k)+'<small>'+relics[k][1]+'</small></span>')+stock("pots",p=>bottle(p)+'<span>'+potions[p][0]+'<small>'+potions[p][1]+'</small></span>')+'</div>'+button("purge",s.removed?"本店已删牌":"移除一张牌 · "+removalPrice(g)+" 金币",0,s.removed||g.gold<removalPrice(g)||!g.deck.some(k=>removable(g,k)))+primary("leave","离开商店"),"shopview")
}
function view(){
 const deck=g.deck;
 switch(g.phase){
 case "cover":return cover();
 case "map":return chart(false);
 case "draft":return panel("选择一张职业牌","加入当前牌组",'<div class="cards">'+g.choices.map((k,i)=>card(autoUpgrade(g,k),i,"draft")).join("")+'</div>');
 case "loot":{
  const {r,p,gold,cards,healed,picked,bonusItems=[],bottle:taken}=g.loot;
  const items=[r,...bonusItems].filter(Boolean).map(k=>'<p>'+itemIcon(k)+relics[k].slice(0,2).join(" · ")+'</p>').join("");
  const potion=p?button("collect",bottle(p)+potions[p][0]+" · "+potions[p][1]+"　领取",0,g.pot.length>=slots(g)):taken?'<p class="claimed">'+bottle(taken)+' 已领取 '+potions[taken][0]+'</p>':"";
  const draft=picked?'<p class="claimed">'+icon("check")+' 已加入牌组　'+Cards[picked].name+'</p>':'<h3>选一张牌　·　点 ↑ 对比升级　<button class="inline" data-act="odds">掉落规则</button></h3><div class="cards">'+cards.map((k,i)=>card(autoUpgrade(g,k),i,"take")).join("")+'</div>';
  return panel(g.room==="elite"?"击败精英":g.room==="boss"?"击败首领":"战斗胜利","已获得 "+gold+" 金币 · 回复 "+healed+" 点生命",items+potion+draft+primary("finishLoot",picked&&!p?"继续 ›":picked||taken?"跳过剩余奖励 ›":"跳过奖励 ›"),"spoils")
 }
 case "royal":return panel("首领遗物","选择一件带入下一幕。注意有些遗物会限制后续选择。",'<div class="choices">'+g.kings.map((k,i)=>button("royal",itemIcon(k)+relics[k][0]+"<small>"+relics[k][1]+"</small>",i)).join("")+'</div>'+button("royal","跳过",-1));
 case "event":{
  const [title,story,choices]=events(g)[g.event];
  const entry=tales[g.event-27];
  const preview=entry?'<div class="storyPair">'+card(entry[4],0)+card(burdens[entry[8]][0],1)+'</div>':"";
  return panel(title,story,preview+'<div class="choices">'+choices.map(([s,k,off],i)=>button("event",s,i,off)).join("")+"</div>")
 }
 case "rest":return panel("林间营火","天亮前你可以做一件事。",'<div class="campArt">'+drawing(15)+'</div><div class="choices">'+button("camp",icon("rest")+(has(g,"pact")?"契约限制休息":"休息 · 回复 "+restHeal(g)+" 点生命"),0,has(g,"pact")||g.hp===g.max)+button("camp",icon("hammer")+(has(g,"anvil")?"封火锤限制锻造":"锻造 · 升级一张牌"),1,has(g,"anvil")||!deck.some(upgradable))+(has(g,"dig")?button("camp","挖掘 · 随机遗物",2):"")+(has(g,"pipe")?button("camp","擦除 · 移除一张牌",3,!deck.some(k=>removable(g,k))):"")+'</div>'+button("leave","继续前进"));
 case "chest":return panel("旅人的宝箱","内含 "+g.chest.gold+" 金币",'<div class="bigIcon">'+icon("chest")+'</div><h3>'+(g.chest.item?itemIcon(g.chest.item)+relics[g.chest.item].slice(0,2).join(" · "):"额外 55 金币")+'</h3>'+primary("chest","收入背包")+button("leave","离开"));
 case "upgrade":case "remove":case "purge":case "copy":case "change":{
  let up=g.phase==="upgrade";
  return panel(up?"选择要升级的牌":g.phase==="copy"?"复制一张牌":g.phase==="change"?"变换一张未升级牌":"移除一张牌",up?"点击查看升级前后对比":"点击卡牌后确认",'<div class="cards list">'+deck.map((k,i)=>(up||g.phase==="change"?upgradable(k):g.phase==="copy"?!Cards[k].curse:removable(g,k))?card(k,i,"inspect"):"").join("")+'</div>'+button("back","返回"))
 }
 case "shop":return shopView();
 case "duel":return panel("钟声未停",currentBoss(g,false)[0]+"已经倒下。生命不会恢复。",'<div class="bossIcon">'+monsterSprite({name:currentBoss(g,true)[0],art:currentBoss(g,true)[1]})+'</div><h3>'+currentBoss(g,true)[0]+'</h3><p>'+currentBoss(g,true)[2]+'</p>'+primary("duel","迎战第二位首领"));
 case "won":case "lost":{
  const w=g.phase==="won";
  return panel(w?"灯塔重燃":"灯火熄灭","进阶 "+g.a+"　·　第 "+g.act+" 幕 "+g.path.length+" 层　·　"+g.turns+" 回合",'<h3>击败 '+g.kills+' 名敌人，战胜 '+g.elites+' 组精英</h3>'+primary("home",w&&g.a<20?"挑战下一进阶":"重新选择进阶")+button("start","再来一局",g.a)+button("history","历史记录"))
 }
 default:return ""
 }
}
function overlay(){
 const close='<button class="close" data-act="close" aria-label="关闭">'+icon("close")+'</button>';
 let html="";
 if(modal==="starters"){
   const h=currentHero(),list=[...h.deck,...(pending>=10?["scar"]:[])];
   const groups=[...new Set(list)].map((id,i)=>'<div>'+card(id,i)+'<p>× '+list.filter(k=>k===id).length+'</p></div>');
   html=panel(h.name+" · "+list.length+" 张初始牌",relics[h.relic].slice(0,2).join(" · "),'<div class="cards">'+groups.join("")+'</div>'+(h.art===9?'<p>活力可累积。下一张攻击牌的每一段都获得加成，整张牌结算后清空。</p>':"")+button("close","返回"))
 }
 if(modal==="archive")html=archiveBook();
 if(modal==="history")html=journal.view();
 if(modal==="guide")html=fieldGuide();
 if(modal==="library")html=cardLibrary();
 if(modal==="odds"){
   html=panel("战利品概率","每个候选位依次抽取，跳过选牌不会重掷。",'<div class="rules"><p>普通战的基础概率为普通 60%、罕见 37%、稀有 3%。精英战为 50%、40%、10%。首领奖励均为稀有牌。</p><p>稀有修正从 −5 个百分点开始。翻到普通牌加 1，翻到稀有牌重置。商店只读取，不改变修正。</p><p>下一张普通战候选牌出稀有的概率为 '+odds(g,"fight")[0]+'%，精英为 '+odds(g,"elite")[0]+'%。</p><p>普通及罕见牌在第二、三幕有 25%、50% 概率升级，进阶 12 起减半。</p></div>'+button("close","返回"))
 }
 if(modal==="map")html=chart(true);
 if(["deck","draw","discard","out"].includes(modal)){
  const list=modal==="deck"?g.deck:g.b[modal];
  html=panel(({deck:"牌组",draw:"抽牌堆",discard:"弃牌堆",out:"消耗与能力"})[modal]+" · "+list.length,modal==="draw"?"按名称排列，实际抽牌顺序隐藏 · 点牌查看升级":"点牌查看升级前后的变化",'<div class="cards list">'+(list.length?(modal==="draw"?list.slice().sort((a,b)=>Cards[a].name.localeCompare(Cards[b].name,'zh-CN')):list).map((k,i)=>card(k,i)).join(""):"这里暂时没有牌")+'</div>'+(modal==="discard"?button("out","查看消耗与能力"):""))
 }
 if(modal==="inspect"){
  const id=g.deck[focusCard],up=g.phase==="upgrade";
  const verb=up?"升级":g.phase==="change"?"变换":g.phase==="copy"?"复制":"移除";
  html=panel(up?"锻造预览":"确认"+verb+"？",g.phase==="purge"?"花费 "+removalPrice(g)+" 金币":g.task==="paid"||g.task==="paycopy"?"花费 "+(g.a>=15?65:50)+" 金币":g.task==="copy"?"失去 "+(g.a>=15?12:8)+" 点生命":"",'<div class="cards">'+card(id,0,"",!up)+(up?" → "+card(id+"+",1,"",false):"")+'</div>'+primary("modify","确认"+verb,focusCard)+button("close","取消"))
 }
 if(modal==="relic")html=panel("随身遗物","本局生效",'<div class="reliclist">'+g.relic.map(k=>"<p>"+itemIcon(k)+relicName(k)+" · "+relics[k].slice(0,2).join("　·　")+"</p>").join("")+"</div>"+button("archive","奇遇与物品图鉴"));
 if(modal==="levels"||modal==="levelinfo"){
   const read=modal==="levelinfo",l=read?g.a:pending;
   html=panel(read?"本局进阶 "+l:"选择进阶","难度逐级叠加。对勾表示已通关。",'<div class="levels">'+levels.map((s,i)=>read&&i>l?"":button("level",'<b>'+i+'</b>'+s+(medals().includes(i)?icon("check"):""),i,read,i===l?"selected":i<l?"included":"")).join("")+'</div>'+button("close","返回"))
 }
 if(modal==="states")html=panel("战斗状态",currentHero().trait, [g.b,...g.b.foes].map((s,i)=>'<h3>'+(i?s.name:currentHero().name)+'</h3>'+(Object.keys(statuses).filter(k=>s[k]).map(k=>'<p class="'+(bad.includes(k)?"negative":"")+'">'+statuses[k][0]+" "+s[k]+" · "+statuses[k][1]+'</p>').join("")||"无状态")).join(""));
 if(modal==="menu")html=panel("冒险手册",canSave?"已自动保存在当前浏览器":"本地存档不可用，请勿关闭页面",`<div class="rules"><p>沿虚线选择下一层。在每幕第 16 层击败首领，前两幕可挑选首领遗物。第一、二幕的首领决定区域与敌人。第三幕胜利即可通关，进阶 20 需要连战两位不同首领。</p><p>点卡牌出牌，多名敌人时再点目标。点牌面向上箭头、右击卡牌或悬停后按 U 查看升级对比。图鉴和牌组里直接点牌即可。敌人头顶是行动预告，血条下方是当前状态，点击可查看说明。</p><p>默认每回合 3 点能量、抽 5 张牌，未用能量清零。格挡在己方下回合开始时消失。手牌上限 10 张。抽牌堆耗尽后重新洗入弃牌堆。</p><p>回合结束时手牌进入弃牌堆，不触发弃牌效果。杂音和墨迹会消耗。活力跨回合保留。只有牌面要求主动弃牌时才触发弃牌联动。手牌高亮时，相关加成已计入数值。守灯人的盾刺为 0 费，打出后消耗。点击瓶子喝药或丢弃。点击遗物可读详情。商店删牌初始 75 金币，每次增加 25 金币。</p><p>数字键出牌　E 结束回合　M 地图　D 牌组　Esc 返回</p></div>${button("library","职业图鉴")}${button("guide","怪物图鉴")}${button("archive","奇遇与物品图鉴")}${button("archive","事件图鉴",3)}${button("odds","掉落规则")}${button("history","历史记录")}${button("sound",prefs.sound?"音效开":"音效关")}${button("speed",prefs.fast?"动画加速":"动画常速")}${button("reset","返回标题")}${primary("close","继续")}`);
 if(modal==="reset")html=panel("放弃本次登塔？","本局将记为放弃，已通关的进阶仍然保留。",button("home","确定返回标题")+button("close","取消"));
 if(modal.startsWith("potion")){
  let i=+modal.slice(-1),p=potions[g.pot[i]];
  html=panel(p[0],p[1],button("drink","使用药水",i,g.phase!=="battle")+button("drop","丢弃",i)+button("archive","药水图鉴",1)+button("close","取消"))
 }
 if(modal==="brew"){
  const ids=potionChoices(g,brewSlot);
  html=panel(potions[g.pot[brewSlot]][0],"选择一张加入手牌，本回合 0 费。返回不会消耗药水。",'<div class="cards">'+ids.map((k,i)=>card(k,i,"brewTake")).join("")+'</div>'+button("close","返回"))
 }
 return html?html+close:""
}
// Draw animations use actual hand slots and pile positions, never timers for game state.
const reduced=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
function center(el){
 const r=el.getBoundingClientRect();
 return {x:r.left+r.width/2,y:r.top+r.height/2}
}
let paperNoise;
function rustle(lag){
 if(!prefs.sound||!audio||audio.state!=="running")return;
 if(!paperNoise){
   paperNoise=audio.createBuffer(1,Math.ceil(audio.sampleRate*.095),audio.sampleRate);
   const samples=paperNoise.getChannelData(0);
   for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
 }
 const src=audio.createBufferSource(),band=audio.createBiquadFilter(),gain=audio.createGain();
 src.buffer=paperNoise;band.type="bandpass";band.Q.value=.87;
 const t=audio.currentTime+lag/1000;
 band.frequency.setValueAtTime(1100,t);band.frequency.linearRampToValueAtTime(3200,t+.08);
 gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.045,t+.025);gain.gain.exponentialRampToValueAtTime(.0001,t+.09);
 src.connect(band).connect(gain).connect(audio.destination);src.start(t)
}
function shuffleFx(source,draw,lag){
 for(let i=0;i<3;i++){
   const el=document.createElement("i");
   el.className="paperBack";el.textContent="✦";$(".hand").append(el);
   el.style.left=source.x-innerWidth/2+"px";el.style.top=source.y-$(".hand").getBoundingClientRect().top+"px";
   const dx=draw.x-source.x,dy=draw.y-source.y;
   el.animate([{translate:"0px 0px",rotate:"22deg",opacity:0},{offset:.16,opacity:1},
      {offset:.54,translate:dx*.57+"px "+(dy*.5-innerHeight*.1)+"px",rotate:"-12deg"},
      {translate:dx+"px "+dy+"px",rotate:"-26deg",opacity:0}],
      {delay:lag+i*32*speed(),duration:285*speed(),fill:"both",easing:"ease-in-out"}).finished.then(()=>el.remove(),()=>el.remove())
 }
}
function dealHand(previous){
 const origins=takeHandMoves(g.b.hand),cards=[...document.querySelectorAll(".hand .card")];
 if(reduced()||!cards.length)return;
 const positions=cards.map(center),deck=center($(".draw svg")),discard=center($(".discard svg"));
 const count=origins.filter(m=>m.deal).length;
 let lag=0;
 const pace=speed(),step=Math.min(56,250/Math.max(1,count-1))*pace;
 cards.forEach((el,i)=>{
   const {from,deal,forge,reshuffle}=origins[i]||{};
   const to=positions[i];
   if(deal){
     if(reshuffle){shuffleFx(discard,deck,lag);lag+=230*pace}
     const dx=deck.x-to.x,dy=deck.y-to.y;
     const vars={"--dx":dx+"px","--dy":dy+"px","--lift":-Math.min(el.offsetHeight*.36,innerHeight*.087)+"px","--lag":lag+"ms","--flight":335*pace+"ms"};
     for(const k in vars)el.style.setProperty(k,vars[k]);
     el.classList.add("dealt");burst(to.x,to.y-el.offsetHeight*.42,"draw",6,lag+300*pace);rustle(lag);lag+=step
   }else if(forge){
     el.animate([{translate:"0 36%",scale:.45,opacity:0},{offset:.66,translate:"0 -8%",scale:1.06,filter:"brightness(1.5)"},{translate:"0 0",scale:1}],{duration:255*pace,easing:"ease-out"})
   }else if(previous[from]){
     const old=previous[from];
     const dx=old.x-to.x,dy=old.y-to.y;
     if(Math.abs(dx)>1)el.animate([{translate:dx+"px "+dy+"px"},{translate:"0 0"}],{duration:165*pace,easing:"cubic-bezier(.2,.7,.3,1)"})
   }
 });
 if(count)$(".draw svg").animate([{scale:1},{scale:1.18,rotate:"-9deg"},{scale:1}],{duration:Math.max(165*pace,lag+105*pace)})
}
// Cosmetic particles use a deterministic sequence so visuals never change the deck shuffle.
function burst(x,y,kind,n=10,lag=0){
 if(reduced())return;
 const colors={ash:["#ffad31","#571e24","#fe5529"],ward:["#99f2ff","#16769b","#ffeab5"],ink:["#581728","#df402d","#ffdb8f"],draw:["#ffe390","#986834","#fef3c2"]}[kind];
 for(let i=0;i<n;i++){
   const p=document.createElement("i"),a=i*2.4,reach=(14+i%6*8)*Math.min(1.4,innerWidth/960);
   p.className="particle "+kind;p.style.cssText="left:"+x+"px;top:"+y+"px;background:"+colors[i%3];
   $("#fx").append(p);
   const dx=Math.cos(a)*reach,dy=(kind==="ash"?-1.5:Math.sin(a))*reach;
   p.animate([{transform:"scale(.15)",opacity:0},{opacity:1,offset:.18},{transform:"translate("+dx+"px,"+dy+"px) rotate("+(i*47)+"deg) scale(.18)",opacity:0}],{duration:(255+i%5*45)*speed(),delay:lag,fill:"both",easing:"ease-out"}).finished.then(()=>p.remove())
 }
}
function impactFx(index,lost,absorbed=0){
 if(reduced())return;
 const unit=$("#unit"+index);if(!unit)return;
 const r=unit.getBoundingClientRect(),x=r.left+r.width*.5,y=r.top+r.height*.56;
 const s=document.createElement("div");
 s.style.cssText="left:"+x+"px;top:"+y+"px;width:"+r.width*.68+"px";
 s.className="contact "+(lost?"strikeInk":"blocked");
 s.innerHTML=lost?'<svg viewBox="0 0 100 100"><path d="M47 35 78 7 64 39 95 35 68 56 87 84 55 68 18 98 29 61 2 55 30 40 20 13Z" fill="#fff6cc" stroke="#3d1524" stroke-width="3"/><path d="M5 89 58 32 92 10 51 61Z" fill="#ff6537" stroke="#531817"/></svg>':icon("shield");
 $("#fx").append(s);
 s.animate([{scale:.24,opacity:1,rotate:"-23deg"},{scale:1,opacity:1,offset:.35},{scale:1.16,opacity:0,rotate:"7deg"}],{duration:300*speed(),fill:"both"}).finished.then(()=>s.remove());
 if(absorbed)burst(x,y,"ward",lost?11:8);
 if(lost)burst(x,y,"ink",12);
 if(lost&&absorbed)pop(index,"破盾","#234e81")
}
function flyOut(i,kind,lag=0,queuedId){
 let el,r;
 if(queuedId){
   if(reduced())return;
   const tray=$(".pickHand");if(!tray)return;
   const origin=center(tray),w=Math.min(78,innerWidth*.11);
   r={left:origin.x-w/2,top:origin.y-w*.7,width:w,height:w*1.4};
   const template=document.createElement("template");
   template.innerHTML=card(queuedId,i).trim();
   el=template.content.firstElementChild
 }else{
   el=$('.hand .card[data-i="'+i+'"]');if(!el)return;
   r=el.getBoundingClientRect();
   el.style.visibility="hidden";if(reduced())return
 }
 const x=r.left+r.width/2,y=r.top+r.height/2;
 const dest=center($(kind==="charge"?"#unit-1 .figure":kind==="queue"?".pickHand":".discard svg"));
 const ghost=el.cloneNode(true);ghost.className=ghost.className.replace(/\b(dealt|chosen|linked)\b/g,"");
 ghost.removeAttribute("data-act");ghost.removeAttribute("data-card");ghost.setAttribute("aria-hidden","true");ghost.inert=true;
 ghost.style.cssText="position:fixed;pointer-events:none;left:"+r.left+"px;top:"+r.top+"px;--cw:"+r.width+"px";
 $("#fx").append(ghost);
 const dx=dest.x-x,dy=dest.y-y,burn=kind==="ash";
 if(burn){
   ghost.classList.add("incinerate");for(let k=0;k<4;k++)burst(x+(k%2-.5)*r.width*.55,y-r.height*k*.24,"ash",9,lag+k*55*speed())
 }else if(kind!=="queue")burst(dest.x,dest.y,kind==="charge"?"ward":"draw",6,lag+230*speed());
 const frames=burn?[{transform:"translateY(0)",opacity:1},{filter:"sepia(1) brightness(1.7)",offset:.2},{opacity:.95,offset:.5,clipPath:"polygon(0 0,100% 0,100% 74%,64% 39%,33% 62%,0 31%)"},{transform:"translateY(-32%) rotate(-9deg)",filter:"sepia(1) brightness(.4)",clipPath:"polygon(0 0,100% 0,100% 0,64% 0,33% 0,0 0)",opacity:0}]:
 [{transform:"translate(0,0) scale(1)"},{transform:"translate("+dx*.28+"px,"+(dy*.32-r.height*.4)+"px) rotate(-8deg) scale(.78)",offset:.35},{transform:"translate("+dx+"px,"+dy+"px) rotate(28deg) scale(.08)",opacity:0}];
 ghost.animate(frames,{duration:(burn?465:310)*speed(),delay:lag,fill:"both",easing:"ease-in"}).finished.then(()=>ghost.remove())
}
function discardHand(ids){
 ids.forEach((id,i)=>flyOut(i,["scar","daze"].includes(id)?"ash":"discard",(ids.length-i-1)*22*speed()))
}
let previewStamp="";
function forecastAim(index=-1,focus=-1){
 const stamp=index+"/"+focus;
 if(previewStamp===stamp)return;
 previewStamp=stamp;
 document.querySelectorAll(".estimate,.lostHp").forEach(el=>el.remove());
 document.querySelectorAll(".focusedFoe").forEach(el=>el.classList.remove("focusedFoe"));
 const b=g.b,c=Cards[b?.hand[index]];
 if(!c?.hit||b.choice||locked||modal||g.phase!=="battle")return;
 const label=$('.hand .card[data-i="'+index+'"] .text>span');
 if(label&&selected===index)label.innerHTML=desc(c,b,focus);
 b.foes.forEach((f,j)=>{
   const result=forecast(g,index,j),unit=$("#unit"+j);
   if(!result||!unit)return;
   const {loss,blocked,left}=result;
   if(j===focus)unit.classList.add("focusedFoe");
   const tag=document.createElement("span");
   tag.className="estimate"+(left===0?" fatal":"");
   tag.innerHTML=(blocked?'<small>挡 '+blocked+'</small> ':"")+(left===0?"击杀 ":"生命 ")+("−"+loss);
   unit.append(tag);
   const bar=unit.querySelector(".bar");
   if(loss&&bar)bar.insertAdjacentHTML("beforeend",'<i class="lostHp" style="left:'+100*left/f.max+'%;width:'+100*loss/f.max+'%"></i>')
 })
}
document.addEventListener("pointermove",e=>{
 if(g.phase!=="battle"||locked||modal)return;
 const hover=e.target.closest(".hand .card"),enemy=e.target.closest(".foe");
 const index=selected>=0?selected:hover?+hover.dataset.i:-1;
 forecastAim(index,enemy?+enemy.dataset.i:-1)
});
document.addEventListener("pointerleave",()=>{if(g.phase==="battle")forecastAim(selected)});
function render(){
 previewStamp="";
 const previous=g.phase==="battle"?[...document.querySelectorAll(".hand .card")].map(center):[];
 document.body.dataset.zone=g.act||1;document.body.dataset.land=g.act<3?(g.bossPlan[g.act-1]||0):0;document.body.dataset.phase=g.phase;
 if(g.phase==="won"&&!medals().includes(g.a))medals().push(g.a);
 save();$("#tip").style.display="none";
 if(g.phase==="cover"){$("header").innerHTML="";$("#relics").innerHTML=""}
 else stats();
 $("main").innerHTML=g.phase==="battle"?battle():"";
 if(g.phase==="battle"){dealHand(previous);if(selected>=0)forecastAim(selected)}
 $("#room").innerHTML=view();$("#modal").innerHTML=overlay();
 document.body.classList.toggle("busy",locked);
 if(modal==="levels")$("#modal .selected")?.scrollIntoView({block:"center"})
}
function pop(i,label,color){
 const el=$("#unit"+i);if(!el)return;
 const d=document.createElement("div");d.className="float";d.textContent=label;d.style.color=color;d.style.left=el.style.left;
 $("#fx").append(d);setTimeout(()=>d.remove(),900)
}
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const speed=()=>prefs.fast||matchMedia("(prefers-reduced-motion:reduce)").matches?.42:1;
function animate(el,frames,ms){
 return el.animate(frames,{duration:ms*speed(),fill:"both",easing:"ease-in-out"}).finished.catch(()=>{})
}
async function attack(i,j,impact,repeat=false){
 const unit=$("#unit"+i),victim=$("#unit"+j),pose=unit.querySelector(".figure");
 const ranged=[2,4,7,11,14,17,20,23,26,27,29,30,33,35,37,41].includes(g.b.foes[i]?.art);
 const x=unit.getBoundingClientRect(),y=victim.getBoundingClientRect();
 const sign=i===-1?1:-1;
 const distance=(y.left+y.width/2)-(x.left+x.width/2);
 const move=distance-sign*(x.width+y.width)*.29;
 const time=repeat?150:i===-1?170:310;
 unit.classList.add("attacking");
 const swing=animate(pose,[{transform:"translate(0)"},{offset:.24,transform:"translateX("+(-sign*9)+"%) rotate("+(-sign*10)+"deg)"},{transform:"translate("+ (ranged?sign*15:move)+"px,-3%) rotate("+sign*5+"deg)"}],time);
 await delay(time*.26*speed());
 unit.classList.add("swing");
 if(ranged){
   const bolt=document.createElement("div");
   bolt.className="projectile";bolt.style.left=x.left+x.width*.25+"px";bolt.style.top=x.top+x.height*.55+"px";
   $("#fx").append(bolt);
   await animate(bolt,[{transform:"rotate(0)"},{transform:"translate("+distance+"px,0) rotate(-360deg)"}],time*.74);
   bolt.remove()
 }
 await swing;
 impact();sfx("attack");
 const hit=victim.querySelector(".figure");
 const shock=animate(hit,[{transform:"translate(0)"},{transform:"translateX("+sign*12+"%) rotate("+sign*7+"deg)",filter:"brightness(1.9) sepia(.7)"},{transform:"translate(0)"}],175);
 await delay(60*speed());
 const retreat=animate(pose,[{transform:getComputedStyle(pose).transform},{transform:"translate(0)"}],150);
 await delay(60*speed());unit.classList.remove("swing");
 await Promise.all([retreat,shock]);unit.classList.remove("attacking");
 for(const el of [pose,hit])el.getAnimations().filter(a=>a.playState==="finished").forEach(a=>a.cancel())
}
function lock(){
 forecastAim(-1);
 locked=true;document.body.classList.add("busy");selected=pickPot=-1;
 $("#modal").innerHTML="";modal="";$("#tip").style.display="none"
}
function unlock(){
 locked=false;render();
 if(g.phase!=="battle")sfx(g.phase==="lost"?"fail":"win")
}
async function starVolley(hits,c){
 const caster=$("#unit-1"),pose=caster.querySelector(".figure");
 const origin=caster.getBoundingClientRect();
 caster.classList.add("attacking","swing");
 const mage=animate(pose,[{transform:"rotate(-9deg)"},{transform:"rotate(4deg)"}],190);
 await Promise.all(hits.map(async ([i,loss,hp,block,raw,absorbed],index)=>{
   await delay(index*Math.min(130,480/Math.max(1,hits.length-1))*speed());
   const unit=$("#unit"+i),r=unit.getBoundingClientRect();
   const x=origin.left+origin.width*1.03,y=origin.top+origin.height*.5;
   const dx=r.left+r.width*.47-x,dy=r.top+r.height*.56-y;
   const bolt=document.createElement("div");
   const venom=c.poison||c.venomPerHit;
   bolt.className="starbolt"+(venom?" toxicBolt":c.mark?" markBolt":"");bolt.textContent=venom?"●":c.mark?"✦":"★";
   bolt.style.left=x+"px";bolt.style.top=y+"px";$("#fx").append(bolt);
   await animate(bolt,[{transform:"scale(.48)"},{transform:"translate("+dx*.46+"px,"+(dy/2+(index%2?24:-42))+"px) rotate(140deg)"},{transform:"translate("+dx+"px,"+dy+"px) rotate(288deg)"}],245);
   bolt.remove();sfx("attack");impactFx(i,loss,absorbed);
   if(!hits.slice(index+1).some(hit=>hit[0]===i))castFx(c.id,i);
   unit.querySelector(".info").innerHTML=unitHUD(g.b,{...g.b.foes[i],hp,block},i);
   pop(i,loss?"−"+loss:"格挡",loss?"#bc3722":"#28628e");
   const figure=unit.querySelector(".figure");
   figure.animate([{transform:"translateX(6%)",filter:"brightness(1.7)"},{transform:"translateX(0)"}],{duration:128*speed()})
 }));
 await mage;await delay(80*speed())
}
async function perform(fn,slash,j,c,slot){
 const b=g.b,prev=[g.hp,...b.foes.map(f=>f.hp)],block=b.block;
 const hits=[],vigor=b.vigor||0,used=b.used;
 const charges=b.foes.map(f=>f.windup);
 lock();
 try{
   if(!fn((...hit)=>hits.push(hit)))return;
   if(slot!==undefined)flyOut(slot,c?.exhaust?"ash":c?.power?"charge":"discard");
   save();
   if(b.foes.some(f=>f.overheat===b.used&&b.used>used))toast("过热 · 弃牌堆加入 1 张烫伤");
   if(charges.some((n,i)=>n&&!b.foes[i].windup&&b.foes[i].hp>0))toast("打断蓄力 · 敌人失去额外伤害");
   function impact(){
     hits.forEach(([k,lost,hp,shield,raw,absorbed],n)=>setTimeout(()=>{
       impactFx(k,lost,absorbed);
       const bar=$("#unit"+k+" .info");if(bar&&locked&&g.b===b)bar.innerHTML=unitHUD(b,{...b.foes[k],hp,block:shield},k)
     },n*68*speed()));
     if(c){if(c.power||(!slash&&!targeted(c)&&!c.all))castFx(c.id);else b.foes.forEach((f,i)=>{if(prev[i+1]&&(c.all||i===j))castFx(c.id,i)})}
     prev.forEach((v,i)=>{
       let diff=v-(i?b.foes[i-1].hp:g.hp);
       if(diff&&!hits.length&&i)impactFx(i-1,diff);
       if(diff)pop(i-1,diff>0?"−"+diff:"+"+(-diff),diff>0?"#ce3d26":"#246338")
     });
     const gains=[];
     if(b.vigor>vigor)gains.push("活力 +"+(b.vigor-vigor));
     if(b.block>block)gains.push("格挡 +"+(b.block-block));
     if(gains.length)pop(-1,gains.join("  "),"#175f87")
   }
   if(slash&&g.hero==="stargazer"){
     await starVolley(hits,c);
     if(c.tickPoison&&hits.at(-1)?.[2]>b.foes[j].hp)pop(j,"毒 −"+(hits.at(-1)[2]-b.foes[j].hp),"#387628")
   }
   else if(slash)await attack(-1,j,impact);
   else{impact();sfx("defend");await delay((c?.power?245:145)*speed())}
 }finally{unlock()}
}
async function enemies(){
 const frames=[],oldHand=g.b.hand.slice();
 lock();
 try{
   endTurn(g,(kind,i,value,absorbed,repeat)=>{
     frames.push({kind,i,value,absorbed,repeat,hp:g.hp,b:structuredClone(g.b)})
   });
   save();
   discardHand(oldHand);$(".round").textContent="敌方回合";$(".end").textContent="敌方行动";$(".energy b").textContent=0;
   $(".cancel")?.remove();$(".field").classList.remove("aim");
   for(const step of frames){
     const {kind,i,value,absorbed,repeat,b}=step;
     if(kind==="begin"){
       await delay(235*speed());
       $(".discard b").textContent=b.discard.length;
       continue
     }
     const unit=$("#unit"+i);
     const update=()=>{
       $(".hp").innerHTML=icon("heart")+step.hp+"/"+g.max;
       $("#unit-1 .info").innerHTML=unitHUD(b,null,-1,step.hp);
       b.foes.forEach((f,k)=>{
         $("#unit"+k+" .info").innerHTML=unitHUD(b,f,k);
         if(!f.hp)$("#unit"+k).classList.add("fallen")
       })
     };
     if(kind==="strike"){
       await attack(i,-1,()=>{
         update();impactFx(-1,value,absorbed);pop(-1,(absorbed?"挡 "+absorbed+"  ":"")+(value?"−"+value:""),value?"#c63827":"#166690");
         if(b.thorn+b.retaliate)pop(i,"反击 "+(b.thorn+b.retaliate),"#8e3659")
       },repeat)
     }else{
       if(kind==="effect"){
         sfx("defend");unit.classList.add("swing");
         pop(i,value,"#883b21")
       }else pop(i,(kind==="scorch"?"烫伤 −":"毒 −")+value,"#673394");
       update();await delay(410*speed());unit.classList.remove("swing")
     }
     unit.querySelector(".intent")?.classList.add("acted")
   }
   await delay(125*speed())
 }finally{unlock()}
}
function use(i,j){
 const b=g.b,c=Cards[b.hand[i]];if(!c)return;
 if(b.choice){
   const batch=[...(b.choice.pending||[]),c.id],kind=b.choice.kind;
   const reward=batch.map(k=>choiceBonus(Cards[k],kind)?Cards[k].name+" "+choiceBonus(Cards[k],kind):"").filter(Boolean).join("　");
   return perform(()=>{
     const done=chooseHand(g,i);
     if(done){
       const out=kind==="burn"?"ash":"discard";
       if(!b.choice)batch.slice(0,-1).forEach((id,n)=>flyOut(n,out,n*55*speed(),id));
       flyOut(i,b.choice?"queue":out,b.choice?0:(batch.length-1)*55*speed());
       if(!b.choice&&reward)toast(reward);
     }
     return done
   },false)
 }
 if(c.pay&&g.hp<=c.pay)return toast("至少需要 "+(c.pay+1)+" 点生命");
 if(c.curse)return toast(c.name+" · "+c.note);
 if(has(g,"pact2")&&b.used>=6)return toast("旧日怀表 · 本回合已打出 6 张牌");
 if(cardCost(c,b,i)>b.energy)return toast("能量不足");
 pickPot=-1;
 let live=b.foes.filter(f=>f.hp>0);
 if(targeted(c)&&live.length>1&&j===undefined){
   selected=i===selected?-1:i;sfx("select");render();return
 }
 j??=b.foes.indexOf(live[0]);
 return perform(onHit=>play(g,i,j,onHit),c.hit,j,c,i)
}
function usePot(i,j){
 const live=g.b.foes.filter(f=>f.hp>0);
 if(potions[g.pot[i]][3]&&live.length>1&&j===undefined){
   pickPot=i;selected=-1;modal="";render();return
 }
 return perform(()=>drink(g,i,j??g.b.foes.indexOf(live[0])),false)
}
function act(a,i){
 if(locked)return;
 $("#tip").style.display="none";
 if(["menu","deck","map","draw","discard","out","relic","reset","levels","levelinfo","states"].includes(a)){
   selected=pickPot=-1;
   if(a==="map"&&g.phase==="map"&&!modal)return;
   modal=modal===a?"":a
 }else switch(a){
 case "archive":archiveReturn=modal;archiveTab=i||0;modal="archive";break;
 case "archiveTab":archiveTab=i;break;
 case "archiveClear":$("#findItem").value="";for(const el of document.querySelectorAll(".archiveSearch select"))el.selectedIndex=0;if($("#owned"))$("#owned").checked=false;searchBook();return;
 case "close":modal=modal==="archive"?archiveReturn:"";break;
 case "guide":case "bossGuide":fieldAct=g.act||1;fieldKind=a==="bossGuide"?2:0;fieldLand=g.bossPlan?.[fieldAct-1]||0;modal="guide";break;
 case "bookAct":fieldAct=i+1;fieldLand=g.bossPlan?.[i]||0;break;
 case "bookLand":fieldLand=i;break;
 case "viewLand":fieldLand=i;fieldKind=0;break;
 case "bookRoom":fieldKind=i;break;
 case "pathFilter":pathFilter=i;break;
 case "lib":library=i;pathFilter=-1;break;
 case "libPlus":showPlus=!showPlus;break;
 case "library":library=0;pathFilter=-1;showPlus=false;modal=a;break;
 case "odds":modal=a;break;
 case "draft":addCard(g,g.choices[i]);g.phase="map";break;
 case "cancel":selected=pickPot=-1;break;
 case "sound":prefs.sound=!prefs.sound;break;
 case "speed":prefs.fast=!prefs.fast;break;
 case "history":case "journalEntry":case "journalList":case "journalTab":case "journalFilter":
   journal.open(a,i);modal="history";break;
 case "home":journal.update(g,true);pending=Math.min(20,g.a+Number(g.phase==="won"));g={phase:"cover",a:pending,hero:g.hero};modal="";break;
 case "hero":g.hero=Object.keys(heroes)[i];break;
 case "starters":modal="starters";break;
 case "lower":pending=Math.max(0,pending-1);g.a=pending;break;
 case "raise":pending=Math.min(20,pending+1);g.a=pending;break;
 case "level":pending=g.a=i;modal="";break;
 case "start":prefs.last=pending=g.phase==="cover"?pending:g.a;prefs.learned??={};g=newRun(pending,g.hero,!pending&&!prefs.learned[g.hero],prefs.lastBoss);prefs.lastBoss=g.bossPlan.slice();prefs.learned[g.hero]=true;modal="";selected=pickPot=-1;break;
 case "potion":if(g.b?.choice)return toast("请先点选手牌");if(!g.pot[i])return toast("空药水槽 · 从战利品或商店获得药水");modal="potion"+i;break;
 case "drink":
   if(brewTypes[g.pot[i]]){
     if(!potionChoices(g,i).length)return toast("请先腾出手牌位置");
     brewSlot=i;modal="brew";break
   }
   if(g.pot[i]==="burnBrew"&&!g.b.hand.length)return toast("没有可消耗的手牌");
   return usePot(i);
 case "brewTake":return usePot(brewSlot,i);
 case "drop":g.pot.splice(i,1);modal="";break;
 case "collect":claimReward(g,"potion");break;
 case "play":return use(i);
 case "target":if(pickPot>=0)return usePot(pickPot,i);if(selected<0)return toast("先选择一张手牌");return use(selected,i);
 case "end":if(g.b.choice)return toast("请先点选手牌");return enemies();
 case "enter":enter(g,i);break;
 case "duel":g.second=true;battleStart(g);break;
 case "royal":nextAct(g,i);break;
 case "take":claimReward(g,i);break;
 case "finishLoot":takeCard(g,-1);break;
 case "leave":g.phase="map";break;
 case "chest":gain(g,g.chest.item);g.gold+=g.chest.gold;g.phase="map";break;
 case "camp":{const t=camp(g,["rest","upgrade","dig","erase"][i]);if(t)toast("获得 "+t);break}
 case "purge":g.phase="purge";break;
 case "back":g.phase=g.room;break;
 case "inspect":focusCard=i;modal="inspect";break;
 case "modify":{const note=modify(g,i);if(note)toast("变换为"+note);modal="";break}
 case "event":{let note=chooseEvent(g,i);if(note)toast(note);break}
 case "buy":case "relics":case "pots":if(!buy(g,a==="buy"?"cards":a,i))return toast("金币不足或药水已满");break;
 default:return
 }
 sfx("select");render()
}
"use strict";
// A read-only dialog leaves targeting, shop selection and scroll position intact.
function upgradeLines(base,plus){
 const before=desc(base,null).split("。"),after=desc(plus,null).split("。");
 if(base.cost!==plus.cost){
   before.unshift("消耗 "+base.cost+" 能量");after.unshift("消耗 "+plus.cost+" 能量")
 }
 return after.map((line,i)=>before[i]===line?"":'<div><span>'+before[i]+'</span><span>→</span><strong>'+line+'</strong></div>').join("")
}
function viewUpgrade(id){
 if(locked||document.querySelector("#compareCard"))return;
 const k=id.replace(/\+$/,""),base=Cards[k],plus=Cards[k+"+"];
 if(!base||!plus||base.curse)return;
 const box=document.createElement("dialog");
 box.id="compareCard";box.setAttribute("aria-labelledby","compareTitle");
 const pair=[k,k+"+"].map((key,i)=>'<div><p>'+(i?"升级后":"升级前")+(id===key?' · 当前':"")+'</p>'+card(key,i,"",false)+'</div>').join("");
 box.innerHTML='<section class="paper"><h2 id="compareTitle">'+base.name+' · 升级对比</h2><div class="cards">'+pair+'</div><div class="changeLines">'+upgradeLines(base,plus)+'</div><p>按卡牌基础数值对比，不计战斗加成。</p><button class="btn primary" autofocus>返回</button></section>';
 box.onclose=()=>box.remove();
 box.addEventListener("click",e=>{
   if(e.target===box||e.target.closest(".btn"))box.close()
 });
 document.getElementById("tip").style.display="none";
 document.body.appendChild(box);box.showModal()
}
function upgradeSource(el){
 if(!el||locked||document.querySelector("#compareCard"))return null;
 if(modal&&!document.querySelector("#modal").contains(el))return null;
 return el.closest(".card[data-card]")
}
document.addEventListener("contextmenu",e=>{
 const source=upgradeSource(e.target);
 if(source){e.preventDefault();viewUpgrade(source.dataset.card)}
});
document.addEventListener("click",e=>{
 if(document.querySelector("#compareCard"))return;
 const source=upgradeSource(e.target);
 if(!source||source.dataset.act&&!e.target.closest(".compareIcon")&&!e.shiftKey)return;
 e.stopImmediatePropagation();e.preventDefault();viewUpgrade(source.dataset.card)
},true);
document.addEventListener("keydown",e=>{
 if(e.key.toLowerCase()!=="u"||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
 const source=upgradeSource(document.activeElement)||upgradeSource(document.querySelector(".card[data-card]:hover"));
 if(source){e.preventDefault();viewUpgrade(source.dataset.card)}
});

document.addEventListener("click",e=>{
 if($("#compareCard"))return;
 let el=e.target.closest("[data-act]");
 if(modal&&!$("#modal").contains(e.target))return;
 if(el&&!el.disabled)act(el.dataset.act,+el.dataset.i);
 else if(e.target===$("#modal"))act("close");
 else if(selected>=0||pickPot>=0)act("cancel")
});
document.addEventListener("keydown",e=>{
 if(e.target.matches?.("input,select")&&e.key!=="Escape")return;
 if($("#compareCard")||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
 let k=e.key.toLowerCase();
 if(g.phase==="cover"&&!modal)return;
 if(k==="escape")return act(modal?"close":selected>=0||pickPot>=0?"cancel":"menu");
 if(modal){if(k===({map:"m",deck:"d"})[modal])act("close");return}
 if(k==="m"||k==="d")return act(k==="m"?"map":"deck");
 if(g.phase!=="battle")return;
 if(k==="e")act("end");
 if(/^[0-9]$/.test(k))act("play",(+k+9)%10)
});
document.addEventListener("pointermove",e=>{
 const el=e.target.closest("[data-tip]"),tip=$("#tip");
 if(!el?.dataset.tip||e.pointerType==="touch"||locked){tip.style.display="none";return}
 tip.textContent=el.dataset.tip;tip.style.display="block";
 tip.style.left=Math.min(innerWidth-tip.offsetWidth-10,e.clientX+12)+"px";
 tip.style.top=(e.clientY>innerHeight*.62?e.clientY-tip.offsetHeight-25:e.clientY+24)+"px"
});
document.addEventListener("pointerout",e=>{if(!e.relatedTarget)$("#tip").style.display="none"});

render();
if(!canSave)toast("浏览器限制了本地存档");