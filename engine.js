"use strict";
const Cards = {};
// Upgrades change only the fields listed in the last argument.
function define(id,name,art,cost,base,upgrade){
  for (const plus of ["","+"]) {
    const c = {...base,...(plus?upgrade:{}),name:name+plus,art,id:id+plus};
    c.cost ??= cost;
    c.type = c.power?"能力":c.hit!=null?"攻击":"技能";
    Cards[c.id]=c;
  }
}
define("cut","打击",0,1,{hit:6},{hit:9});
define("guard","防御",1,1,{block:5},{block:8});
define("crash","碎甲",2,1,{hit:6,vul:1},{hit:8,vul:2});
define("stars","星辰",16,1,{vigor:5,block:3},{vigor:8,block:5});
define("shine","明耀",17,1,{hit:2,times:3},{times:4});
define("spike","盾刺",20,0,{hit:3,exhaust:true},{hit:5});
const heroes={
 keeper:{name:"守灯人",art:0,relic:"lamp",trait:"用碎甲打出易伤，再接打击。可收集添炭、钉射生成盾刺，配合消耗牌。",deck:["cut","guard","crash","guard","cut","cut","cut","cut","guard","guard"]},
 stargazer:{name:"观星师",art:9,relic:"orbit",trait:"每回合结束弃掉手牌。活力可跨回合累积，强化下一张攻击牌的所有伤害段。",deck:["cut","guard","stars","shine","guard","cut","guard","cut","guard","cut"]}
};
const pools={keeper:[[],[],[]],stargazer:[[],[],[]],neutral:[[],[],[]]};
const rarityNames=["普通","罕见","稀有"];
function setCards(who,rank,rows){
 for(const [id,name,art,cost,base,plus] of rows){
   define(id,name,art,cost,base,plus);
   pools[who][rank].push(id);
   for(const k of [id,id+"+"])Object.assign(Cards[k],{who,rank})
 }
}
setCards("keeper",0,[
 ["lash","破空斩",18,1,{hit:8,draw:1},{hit:9,draw:2}],
 ["twin","双刃",4,1,{hit:3,times:3},{times:4}],
 ["bash","盾击",1,1,{hit:0,shield:true},{cost:0}],
 ["iron","铁壁",20,1,{block:7,spikes:1},{spikes:2}],
 ["parry","架招",25,1,{block:7,draw:1},{block:10}],
 ["spark","弹片",31,0,{pay:2,all:true,weak:1,vul:1,exhaust:true},{weak:2,vul:2}],
 ["sweep","扫荡",26,1,{hit:8,all:true,spikes:1},{hit:11}],
 ["coal","添炭",21,1,{spikes:3,spikeHeat:1},{spikes:4}],
 ["vise","钳制",23,1,{hit:7,weak:1},{hit:9,weak:2}],
 ["rush","突袭",0,1,{hit:9,recover:true},{hit:12}],
 ["temper","淬火",22,1,{block:7,randomBurn:true},{block:8,randomBurn:false,burn:1}],
 ["swing","挥锤",19,2,{hit:10,block:10},{hit:13,block:13}]
]);
setCards("keeper",1,[
 ["wall","筑垒",25,2,{block:12},{block:16}],
 ["rage","战意",10,1,{purgeGuard:5},{purgeGuard:7}],
 ["thorn","倒刺",13,1,{power:true,thorn:3},{thorn:5}],
 ["bell","空炉鸣响",28,1,{power:true,forge:3},{forge:4}],
 ["kindle","引火",29,0,{burn:1,draw:2,exhaust:true},{draw:3}],
 ["melt","熔解",32,1,{hit:6,fireBonus:2},{fireBonus:3}],
 ["quake","震地",2,2,{hit:12,all:true,weak:1},{hit:16,weak:2}],
 ["anvil","锤阵",19,1,{block:7,spikes:2,exhaust:true},{block:10}],
 ["salve","苦药",11,1,{heal:5,exhaust:true},{heal:7}],
 ["siege","破阵",27,1,{hit:6,spikeBonus:2},{spikeBonus:3}],
 ["poker","分炉",21,1,{power:true,splitFire:8},{splitFire:11}]
]);
setCards("keeper",2,[
 ["phoenix","浴火",30,1,{power:true,scavenge:1},{cost:0}],
 ["blast","炉心爆裂",33,2,{hit:25,all:true,inkBlots:2},{hit:30}],
 ["keep","不熄灯台",32,1,{power:true,carry:6},{carry:10}],
 ["banner","百战旗",29,1,{power:true,temper:1},{temper:2}],
 ["storm","千锤",19,3,{hit:3,all:true,times:5},{times:6}],
 ["bastion","壁垒推进",20,2,{block:13,spikes:2},{block:16,spikes:3}],
 ["breath","回炉",24,0,{pay:6,draw:2,energy:2,exhaust:true},{draw:4}]
]);
setCards("stargazer",0,[
 ["aim","校准",34,0,{vigor:2,onTossEnergy:1},{vigor:4}],
 ["pin","星针",35,1,{hit:3,times:2,draw:1},{hit:4}],
 ["dusk","暮色",39,1,{block:7,vigor:2},{block:10}],
 ["swirl","月弧",37,1,{hit:4,times:2,all:true},{hit:5}],
 ["mist","夜雾",40,1,{block:7,weak:1,onTossBlock:6},{block:10,onTossBlock:9}],
 ["ice","冰晶",46,1,{block:6,draw:2},{block:9}],
 ["glide","掠影",47,0,{hit:4,after:2},{hit:6}],
 ["chart","星图",38,1,{draw:3,vigor:2,toss:1},{draw:4}],
 ["veil","观测",44,1,{vul:2,vigor:2,mark:1},{vul:3,mark:2}],
 ["needle","星矢",6,1,{hit:8,after:2,freeIf:"tossed"},{hit:11}],
 ["fall","坠星",41,2,{hit:5,times:3,markedHit:2},{hit:6,markedHit:3}],
 ["toxin","蛇吻",9,1,{poison:5,onTossPoison:1},{poison:7,onTossPoison:2}]
]);
setCards("stargazer",1,[
 ["echo","回声镜",36,1,{power:true,echo:2},{echo:3}],
 ["moon","新月",39,1,{block:8,freeIf:"tossed"},{block:11}],
 ["wind","顺风",3,1,{power:true,dex:1},{dex:2}],
 ["orbit","返照",37,1,{hit:2,times:3,after:3},{after:5}],
 ["deep","深空",48,2,{block:15,vigor:4,flowBlock:3},{block:19,vigor:5}],
 ["comet","彗尾",41,1,{hit:3,times:2,poison:2},{poison:3}],
 ["spore","孢子",13,1,{poison:3,all:true,onTossPoison:1},{poison:4,onTossPoison:2}],
 ["night","长夜",45,1,{power:true,watch:5},{watch:7}],
 ["hour","沙漏",42,0,{draw:2,exhaust:true},{draw:3}],
 ["dark","暗蚀",40,1,{weak:1,vul:1,all:true,exhaust:true},{draw:1}],
 ["misty","辉光",141,0,{vigor:3,exhaust:true,onTossMark:2},{vigor:5,onTossMark:3}]
]);
setCards("stargazer",2,[
 ["cascade","星瀑",35,2,{hit:3,times:4},{times:5}],
 ["prism","棱镜",140,1,{power:true,focus:1},{focus:2}],
 ["fog","深海毒云",48,1,{power:true,mist:2,all:true},{mist:3}],
 ["equinox","昼夜交替",142,2,{hit:5,times:3,all:true,exhaust:true},{hit:7}],
 ["clock","逆时针",42,1,{power:true,reserve:1},{cost:0}],
 ["flare","超新星",43,0,{vigor:3,draw:1,exhaust:true},{vigor:4,draw:2}],
 ["tide","潮汐屏障",49,1,{block:8,starShield:true},{block:12}]
]);
setCards("neutral",1,[
 ["dash","影步",3,0,{block:3,draw:1},{block:4}],
 ["seer","先知之眼",5,1,{draw:3},{draw:4}],
 ["swift","飞刀",4,0,{hit:4,draw:1},{hit:6}],
 ["clean","清泉",11,1,{ward:1,draw:1,exhaust:true},{cost:0}]
]);
setCards("neutral",2,[
 ["light","晨曦",8,1,{power:true,armor:3},{armor:4}],
 ["nova","日冕",8,2,{hit:25,exhaust:true},{hit:32}],
 ["brew","能量药剂",11,0,{energy:2,exhaust:true},{draw:1}]
]);
// The common cards are usable immediately with the two starting decks.
setCards("keeper",0,[
 ["redEdge","血刃",50,1,{pay:2,hit:15},{hit:20}],
 ["oath","歃血",51,0,{pay:2,draw:2,exhaust:true},{draw:3}],
 ["brace","缠腕",52,0,{block:8,retaliate:2,exhaust:true},{block:9,retaliate:4}],
 ["hook","钩锁",53,1,{hit:8,vulBonus:6},{hit:11,vulBonus:8}],
 ["follow","追斩",54,1,{hit:8,comboHit:6},{hit:11,comboHit:8}],
 ["rivets","钉射",55,1,{hit:4,spikes:2},{hit:7}],
 ["gate","闭门",56,1,{block:6,vul:1},{block:7,vul:2}],
 ["barbs","刺篱",57,0,{spikes:4,exhaust:true,scorch:true},{scorch:false}]
]);
setCards("keeper",1,[
 ["hotBlood","沸血",58,1,{power:true,bloodRage:1},{bloodRage:2}],
 ["openGuard","裂甲",59,1,{hit:9,vul:2,exhaust:true},{hit:13,vul:3}],
 ["goad","血钉",60,0,{spikeHeal:1,exhaust:true},{spikeHeal:2}],
 ["rouse","壮胆",61,0,{pay:3,energy:2},{energy:3}],
 ["grudge","记仇",62,1,{hit:8,woundHit:3},{hit:11,woundHit:4}],
 ["brawl","搏命",63,1,{pay:2,hit:4,times:3},{hit:5,times:3}],
 ["ironHeart","铁心",64,1,{power:true,ironPulse:3},{ironPulse:4}],
 ["bulwark","列阵",66,1,{block:8,draw:2,exhaust:true},{block:11}],
 ["ram","攻城炮",67,2,{hit:12,shield:true,all:true},{hit:17}],
 ["crossGuard","交锋",68,0,{xCost:true,clash:true},{xPlus:1}],
 ["battering","冲角",69,1,{hit:3,all:true,perSpike:true},{hit:4}],
 ["quiver","钉匣",70,1,{power:true,quiver:1,spikes:1},{spikes:2}],
 ["toothed","锯齿轮",71,1,{power:true,serrate:4},{serrate:6}],
 ["backlash","震返",72,0,{xCost:true,hit:6,all:true},{hit:9}],
 ["skewer","穿刺",73,1,{attackWard:2},{attackWard:4}],
 ["vent","鼓风",74,1,{burn:1,afterBurnDraw:2},{afterBurnDraw:3}],
 ["char","焚契",75,1,{hit:2,times:3,burn:1},{hit:3}],
 ["bank","封炉",76,1,{block:5,spikeWard:2},{block:6,spikeWard:3}],
 ["grip","拔钉",77,0,{spikes:1,draw:1,exhaust:true},{spikes:2}],
 ["chopper","开山斧",78,2,{hit:16,scaling:4},{hit:20,scaling:5}],
 ["morning","碎星锤",79,2,{hit:10,times:2,weak:1},{hit:12,weak:2}],
 ["twinEdge","错锋",80,1,{hit:4,times:2,comboDraw:2},{hit:6}],
 ["roar","狮吼",81,0,{pay:1,roar:1},{retain:true}],
 ["shrapnel","爆钉",83,1,{hit:5,all:true,spikes:1,vul:1},{hit:8}],
 ["breach","破盔",84,0,{power:true,breakWard:6},{breakWard:8}]
]);
setCards("keeper",2,[
 ["scarlet","赤王冠",65,1,{pay:4,str:3,exhaust:true},{str:4}],
 ["fault","断岳",82,2,{hit:6,drain:true,exhaust:true},{hit:8}],
 ["charge","冲锋号",85,1,{power:true,march:1},{cost:0}],
 ["turbine","千刃轮",86,2,{hit:3,times:4,spikes:2},{times:5,spikes:3}],
 ["rekindle","涅槃",87,2,{block:10,strGuard:3},{strGuard:5}],
 ["rampart","铁城",88,2,{all:true,weak:3,vul:3,exhaust:true},{weak:5,vul:5}],
 ["lifeline","护心焰",89,2,{block:20,store:1},{block:25}],
 ["drum","战鼓",90,2,{power:true,drum:1},{cost:1}],
 ["foundry","铸剑",91,2,{power:true,spikes:3,embers:1},{spikes:4,embers:2}]
]);
setCards("stargazer",0,[
 ["flick","翻页",98,0,{draw:2,toss:1,exhaust:true},{draw:3}],
 ["quill","飞墨",99,1,{hit:9,draw:2,toss:1},{hit:13}],
 ["cap","毒伞",100,1,{block:6,poison:2},{block:8,poison:3}],
 ["pendant","月坠",101,1,{block:7,flowBlock:5},{block:9,flowBlock:6}],
 ["trail","星尾",102,1,{hit:8,skillHit:6},{hit:10,skillHit:8}],
 ["paired","双影",103,1,{hit:4,times:2,mark:2,perMarkDraw:1},{hit:5,mark:3}],
 ["trace","描星",104,0,{mark:3,draw:1,exhaust:true},{mark:5}]
]);
setCards("stargazer",1,[
 ["silk","流云",105,1,{block:7,draw:2,toss:1},{block:10}],
 ["promise","月约",106,1,{hit:4,times:2,flowHits:1},{hit:5}],
 ["almanac","星历",107,1,{draw:2,flowEnergy:1,exhaust:true},{draw:3}],
 ["signal","夜灯",108,1,{power:true,memory:2,block:5},{block:8,memory:3}],
 ["pearl","月贝",109,0,{vigor:2,flowVigor:2,exhaust:true},{vigor:3,flowVigor:3}],
 ["bite","双牙",110,1,{hit:6,poison:2,tickPoison:1},{hit:8,poison:3}],
 ["ivy","毒藤",111,1,{poison:3,weak:1},{poison:4,weak:2}],
 ["steep","浸染",112,1,{brewPoison:1,exhaust:true},{cost:0}],
 ["venomArrow","蚀骨箭",113,1,{hit:8,venomHit:1},{hit:12}],
 ["pest","疫雾",114,2,{power:true,venom:1},{cost:1}],
 ["web","缚网",115,1,{block:6,venomBlock:1,poison:1},{block:9}],
 ["needles","雨刺",116,1,{hit:5,all:true,poison:2},{hit:7,poison:3}],
 ["bow","弦月",117,1,{hit:8,tossHit:5},{hit:10,tossHit:6}],
 ["skimmer","点水",118,0,{hit:5,onTossDraw:2},{hit:8,onTossDraw:3}],
 ["riffle","洗墨",119,1,{draw:4,toss:2},{draw:5}],
 ["post","寄星",120,0,{block:4,onTossVigor:4},{block:6,onTossVigor:6}],
 ["squall","骤雨",121,1,{power:true,drizzle:4,draw:1},{drizzle:6}],
 ["ring","星环",122,1,{mark:4,block:9,onTossMark:3},{block:12,mark:5,onTossMark:5}],
 ["chisel","刻星",123,0,{hit:4,mark:2,exhaust:true},{hit:6,mark:3}],
 ["link","连星",124,1,{hit:2,times:3,perMarkDraw:1},{times:4}],
 ["balance","两仪",126,1,{block:8,attackDraw:2},{block:11}],
 ["axis","天轴",127,1,{power:true,phaseGuard:5,vigor:2},{phaseGuard:7,vigor:3}]
]);
setCards("stargazer",2,[
 ["atlas","万星录",125,1,{power:true,stencil:1,mark:2,all:true},{stencil:2}],
 ["scissor","裁月",128,1,{hit:3,times:2,skillHits:2},{hit:4}],
 ["dawn","破晓",129,0,{energy:1,draw:1,toss:1,exhaust:true},{draw:2}],
 ["meteor","长彗",130,2,{hit:11,times:2,after:4},{hit:14,after:6}],
 ["corona","日冕环",131,1,{power:true,phaseVigor:2,draw:1},{phaseVigor:3}],
 ["lumen","瓶中灯",132,1,{vigor:4,block:7,draw:1,exhaust:true},{vigor:5,block:10}],
 ["adder","青矢",133,1,{poison:5,mark:3,exhaust:true},{poison:7,mark:4}],
 ["orrery","天球仪",134,1,{power:true,archive:1},{draw:1}],
 ["diadem","月桂冠",135,1,{power:true,twilight:5,block:7},{block:10,twilight:7}],
 ["deluge","流星暴",136,2,{hit:3,times:3,all:true,exhaust:true},{times:4}],
 ["sting","蝎尾",137,2,{hit:3,times:3,venomPerHit:2},{times:4}],
 ["craneWing","纸翼",138,1,{block:12,draw:3,toss:1,exhaust:true},{cost:0}]
]);
setCards("neutral",1,[
 ["needleNorth","指北",92,0,{draw:2,exhaust:true},{draw:3}],
 ["ration","路粮",94,1,{heal:4,draw:1,exhaust:true},{heal:6,draw:2}],
 ["snare","绊索",95,0,{weak:2,exhaust:true},{weak:3,block:3}],
 ["unlock","开锁",96,0,{vul:1,draw:1,exhaust:true},{vul:2}],
 ["mirrorCoin","双面币",93,1,{hit:8,block:6,exhaust:true},{hit:11,block:8}]
]);
setCards("neutral",2,[
 ["chalice","满杯",97,1,{power:true,armor:2,block:5},{armor:3,block:7}],
 ["equity","天平",143,0,{draw:2,toss:1,exhaust:true},{draw:3}],
 ["oracle","先兆",144,1,{power:true,insight:1},{draw:1}],
 ["spectrum","虹光",145,2,{hit:13,all:true,weak:1,vul:1,exhaust:true},{hit:17,weak:2,vul:2}]
]);
for(const [id,name,type,note] of [
 ["scar","墨迹","诅咒","无法移除。回合结束时消耗。"],
 ["debt","欠条","诅咒","无法打出。可在商店移除。"],
 ["daze","杂音","状态","无法打出。回合结束时消耗。"],
 ["burn","灼伤","状态","回合结束时受到 2 点伤害。"]
])Cards[id]={id,name,type,art:12,cost:99,curse:true,note};
// Each story owns a card. Keep these outside profession, reward and potion pools.
const burdens=[
 ["shiver","寒颤","回合末留在手中，失去 4 格挡。"],
 ["rustDebt","锈蚀","回合末留在手中，获得 2 层脆弱。"],
 ["undertow","暗流","回合末留在手中，所有敌人获得 5 格挡。"],
 ["brine","盐渍","回合末留在手中，失去 2 生命。"],
 ["refrain","余震","回合末留在手中，获得 2 层虚弱。"],
 ["lateBell","迟钟","回合末留在手中，所有敌人获得 1 力量。"]
];
burdens.forEach(([id,name,note],i)=>Cards[id]={id,name,note,cost:99,art:212+i,curse:true,type:"诅咒"});
const tales=[
 ["借风筝","借来的风","风筝线一直通到云上。你扯了一下，天空掉下来一截。","剪断线轴","kiteLine",0,{draw:2,toss:1,onTossEnergy:1},{draw:3},0,6],
 ["蜂蜡兵工厂","蜂巢壁垒","六角蜂房里整齐排着细小的盾牌。蜂群只肯把它们卖给过冬的人。","买下蜂房","waxWall",1,{block:8,spikes:1},{block:10,spikes:2},1,55],
 ["落星果园","坠星籽","每一颗果子里都有一场流星雨。摘下一颗，树枝就会向夜空升高一尺。","爬上树梢","pipRain",1,{hit:2,times:3,after:2},{times:4,after:3},0,7],
 ["野火集市","偷火","一团火在笼子里睡觉。摊主说它最喜欢吃旧纸。","赎出火种","fireThief",0,{burn:1,energy:1,block:4,exhaust:true},{block:7},1,60],
 ["倒流瀑布","洄游","一尾玻璃鱼跃进你的口袋。它正沿着昨天的河流产卵。","迎着水流游回去","glassFin",1,{draw:3,toss:2,block:6},{block:8,draw:4},2,8],
 ["鲸落花园","鲸骨笛","海床上的骨架还在唱歌，每个低音都让珊瑚缩短一寸。","买下最短的肋骨","whaleFlute",1,{all:true,weak:1,poison:4,exhaust:true},{weak:2,poison:6},3,65],
 ["暴雨邮局","逆潮信","你的信提前三天到了。信纸上只有一行字，叫你立刻回信。","折下一片屋瓦挡雨","rainLetter",0,{vigor:2,draw:1,onTossBlock:5},{vigor:3,onTossBlock:7},2,8],
 ["海底铸币厂","沉锚","铜币落下去，浮上来的是一枚挂着锁链的锚。你试着往回拉，整座船坞都摇了一下。","投入一袋钱","deepAnchor",2,{hit:10,shield:true,vul:1},{vul:2,hit:13},3,70],
 ["无人乐团","休止符","乐谱上有一小节空白。指挥棒停在那里，等你踩下第一拍。","踩碎一块琴键","silenceBar",0,{energy:1,draw:1,exhaust:true},{draw:2},4,10],
 ["悬钟铸坊","钟摆刃","两把铡刀交替摆动，中间的细线从未被切断。","买下那根线","pendBlade",1,{hit:3,times:3,mark:2},{hit:4,mark:3},5,80],
 ["日食温室","食光花","一朵黑色的向日葵在吞食阳光，影子里藏着一颗更小的太阳。","伸手摘下太阳","eclipseBud",1,{power:true,str:1,dex:1},{str:2},4,11],
 ["无底藏书架","末页","空白书页从天花板不断飘落。你捡到的最后一页，写着这场战斗的结局。","买下结局","endPage",2,{all:true,hit:17,heal:3,exhaust:true},{hit:22,heal:5},5,85]
];
tales.forEach(([scene,name,,,id,cost,base,upgrade],i)=>define(id,name,200+i,cost,{...base,scene},upgrade));
// The first offer is specific to the place. The second is always a cursed upgrade.
function tradeFor(g,id,verb,price){
 const remove=k=>g.deck.splice(g.deck.indexOf(k),1);
 const offers={
  waxWall:["熔掉 1 张未升级防御",!g.deck.includes("guard"),()=>remove("guard")],
  pipRain:["埋下 1 张未升级打击",!g.deck.includes("cut"),()=>remove("cut")],
  fireThief:["投入 1 张欠条作引火纸",!g.deck.includes("debt"),()=>remove("debt")],
  glassFin:["放走最新获得的药水"+(g.pot.length?"「"+potions[g.pot.at(-1)][0]+"」":""),!g.pot.length,()=>g.pot.pop()],
  whaleFlute:["捐出 4 生命上限",g.max<=4,()=>{g.max-=4;g.hp=Math.min(g.hp,g.max)}],
  silenceBar:["演奏终曲，下场战斗敌人 +2 力量，胜利额外得遗物",!!g.wager,()=>g.wager=true],
  eclipseBud:["将当前生命献出四分之一（"+Math.ceil(g.hp/4)+" 点）",g.hp<=1,()=>g.hp-=Math.ceil(g.hp/4)],
  endPage:["撕掉最近加入的一张升级牌",!g.deck.some(k=>k.endsWith("+")),()=>g.deck.splice(g.deck.findLastIndex(k=>k.endsWith("+")),1)]
 };
 return offers[id]||(price<30?[verb+"，失去 "+price+" 生命",g.hp<=price,()=>g.hp-=price]:[verb+"，支付 "+price+" 金币",g.gold<price,()=>g.gold-=price])
}
function storyRooms(g){
 return tales.map(([scene,name,story,verb,id,,,,debt,price])=>{
   const [trade,disabled]=tradeFor(g,id,verb,price),curse=burdens[debt][1];
   return [scene,story,[
     [trade+"，获得「"+name+"」","bargain",disabled],
     ["接受诅咒「"+curse+"」，获得「"+name+"+」","haunted"],
     ["离开","skip"]
   ]]
 })
}
const tier=id=>Cards[id].rank??-1;
const cardRank=c=>c.scene?'奇遇':c.curse?c.type:c.id.startsWith("spike")?"衍生":rarityNames[c.rank]||"基础";
const deckPool=g=>pools[g.hero];
function odds(g,kind){
 const [base,blue]=kind==="elite"?[10,40]:kind==="shop"?[9,37]:[3,37];
 return [Math.max(0,base+g.offset),blue]
}
function rollRank(g,kind){
 if(kind==="boss"){g.offset=-5;return 2}
 const [rare,blue]=odds(g,kind),n=rand(1,100);
 const rank=n<=rare?2:n<=rare+blue?1:0;
 if(kind!=="shop"){
   if(rank===2)g.offset=-5;
   if(rank===0)g.offset=Math.min(40,g.offset+1)
 }
 return rank
}
function rewardCards(g,elite,boss){
 const count=3+Number(!boss&&has(g,"clover"))-Number(has(g,"crown"));
 const cards=[],kind=boss?"boss":elite?"elite":"fight";
 const upgrade=(g.act-1)*.25*(g.a>=12?.5:1);
 for(let i=0;i<count;i++){
   const rank=rollRank(g,kind);
   const id=pick(deckPool(g)[rank].filter(k=>!cards.includes(k)&&!cards.includes(k+"+")));
   cards.push(id+(rank!==2&&Math.random()<upgrade?"+":""))
 }
 return cards
}
const rooms={fight:"战斗",event:"未知",shop:"商店",elite:"精英",rest:"营火",chest:"宝箱",boss:"首领"};
const chapters=["风车原野","潮汐回廊","灰烬钟楼"];
const bossPools=[
 [
  ["织网女王",6,"半血蜕变，保留后段爆发"],
  ["镰月稻王",25,"先破盾，再打断蓄力"],
  ["花冠鹿王",28,"两段攻击可以阻止回血"]
 ],
 [
  ["潮汐祭司",7,"先用小伤害拆掉甲壳"],
  ["黑帆提督",26,"挡住炮击，防止烫伤"],
  ["珍珠歌后",29,"一轮两张技能会给她叠甲"]
 ],
 [
  ["熔炉君王",8,"控制出牌数量，防止过热"],
  ["千页龙",27,"交替出牌，避免重复牌型"],
  ["逆时主教",30,"每出一张牌削弱本轮攻击"],
  ["暮钟裁决者",15,"留意跨回合的报时计数"]
 ]
];
function bossPlan(previous=[]){
 const plan=[0,1,2].map(i=>pick([0,1,2].filter(n=>n!==previous[i])));
 plan.push(pick([0,1,2,3].filter(n=>n!==plan[2])));
 return plan
}
function currentBoss(g,second=g.second){
 return bossPools[g.act-1][g.bossPlan?.[second?3:g.act-1]??(second?3:0)]
}
const levels=[
 "标准旅程。登上钟楼，击败第三幕首领。",
 "险路增多 · 每幕地图出现更多精英。",
 "野性 · 部分普通敌人攻击增强。",
 "重兵 · 精英攻击增强。",
 "王威 · 首领攻击增强。",
 "余痛 · 过幕后只恢复已损生命的 75%。",
 "旧伤 · 初始生命减少上限的 10%。",
 "厚皮 · 普通敌人生命提高。",
 "铁躯 · 精英生命提高。",
 "巨像 · 首领生命提高。",
 "墨迹 · 起始牌组多一张不可移除的诅咒。",
 "行囊破损 · 药水槽从 3 个减为 2 个。",
 "钝刃 · 战斗奖励的卡牌升级概率减半。",
 "空库 · 前两幕首领的金币奖励减少 25%。",
 "消瘦 · 守灯人生命上限 −5，观星师 −4。",
 "暗价 · 未知房间的代价更高，收益减少。",
 "通胀 · 商品涨价 10%，删牌从 75 金币起，每次增加 30。",
 "狡诈 · 普通敌人的成长、防御或干扰增强。",
 "军阵 · 精英的专属被动和干扰招式增强。",
 "暴君 · 首领的护壳、干扰或转阶段强化。",
 "双王 · 第三幕连续击败两位首领，期间没有休整。"
];
// Dedicated illustrations for cards that previously shared tiles.
"rush bash quake dash swift nova clean brew debt daze burn spore anvil storm iron bastion poker wall banner keep cascade orbit moon dark comet clock fog coal".split(" ").forEach((id,i)=>{
 Cards[id].art=146+i;if(Cards[id+"+"])Cards[id+"+"].art=146+i
});
const relics={
 ribbon:["红缎带","战斗开始时获得 3 点活力。","knot"],
 palm:["皮护腕","每回合打出第一张技能牌，获得 2 点格挡。","shield"],
 nut:["硬壳果","第 3 回合开始时获得 14 点格挡。","leaf"],
 chalk:["白垩笔","第 2 回合开始时额外抽 2 张。","quill"],
 whistle:["骨哨","战斗开始时对所有敌人施加 1 层虚弱。","spike"],
 flaskBag:["挂瓶带","多一个药水槽。","potion"],
 acorn:["黑面包","打开宝箱房间时回复 10 点生命。","bag"],
 buttonhole:["银纽扣","每次喝药时获得 6 点格挡。","diamond"],
 tinder:["火绒","每回合首次主动消耗牌，获得 3 点格挡。","rest"],
 fan:["纸扇","本回合首次主动弃牌，获得 5 点格挡。","quill"],
 hookEye:["鹰眼扣","每场战斗首次打出攻击牌后抽 2 张。","eye"],
 harp:["渡鸦琴","每场战斗第一张能力牌打出后回复 1 能量。","knot"],
 clapper:["木梆","每回合第 2 张攻击牌结算后，获得 2 活力。","hammer"],
 mask:["猎人面具","战斗开始时对所有敌人施加 1 层易伤。","eye"],
 wick:["短灯芯","每回合首次失去生命时获得 4 点格挡。","lamp"],
 nettle:["荨麻手套","战斗开始时，对所有敌人施加 2 星印。","spike"],
 chrysalis:["空蝉壳","每场战斗首次主动弃牌后抽 2 张。","leaf"],
 stormglass:["引雷瓶","每回合打出第 4 张牌后获得 1 点能量。","bolt"],
 boneDice:["骨骰","每回合首次主动消耗牌后获得 1 点能量。","diamond"],
 oar:["断桨","每场战斗前 2 回合开始时额外获得 1 能量。","hammer"],
 blackPearl:["黑珍珠","每次打出能力牌，抽 1 张并获得 3 格挡。","orbit"],
 moth:["灯蛾","战斗开始时获得 1 力量和 1 敏捷。","sun"],
 bloodGlass:["血色沙漏","每回合首次失去生命时获得 1 力量。","drop"],
 lockbox:["旧弹匣","每场战斗第一次洗牌时获得 2 能量与 8 格挡。","bag"],
 emberCage:["囚火笼","每回合多 1 能量。战斗开始时向弃牌堆加入 2 张灼伤。","rest"],
 blackSail:["黑帆","每回合多 1 能量。战斗开始时所有敌人获得 2 点力量。","map"],
 hungry:["饥饿面具","每回合多 1 能量。每回合少抽 1 张牌。","eye"],
 corset:["荆冠束带","每回合多 1 能量。拾取时失去 12 点生命上限，至少保留 1 点。","spike"],
 seal:["血印契据","每回合多 1 能量。拾取时向牌组加入 2 张欠条。","drop"],
 tideClock:["潮汐摆钟","奇数回合多抽 1 张，偶数回合多 2 能量。","compass"],
 basilisk:["蛇眼王印","战斗开始时所有敌人获得 6 中毒和 1 虚弱。","eye"],
 fortress:["活体城堡","每回合开始时保留至多 6 格挡，并获得 3 格挡。","tower"],
 tongs:["火钳","每回合首次主动消耗牌时抽 1 张。","hammer"],
 liner:["铜衬板","战斗开始时，在手牌中加入 2 张盾刺。","shield"],
 brass:["铜指套","每打出 3 张盾刺，获得 1 力量。","spike"],
 glass:["星砂瓶","每场战斗首次使用多段攻击时，结算后获得 3 活力。","potion"],
 moon:["月盘","每回合打出首张攻击牌，获得 2 点格挡。","orbit"],
 lens:["双色镜","每回合首次获得卡牌给予的活力时，多获得 1 点。","eye"],
 compass2:["风向标","每回合第 3 张攻击牌打完，获得 1 层力量。","compass"],
 kite:["缝线风筝","每回合第 3 张技能牌打完，获得 1 点敏捷。","quill"],
 press:["铸印机","之后加入牌组的攻击牌自动升级。","hammer"],
 binding:["装订线","之后加入牌组的技能牌自动升级。","knot"],
 wax:["火漆","之后加入牌组的能力牌自动升级。","drop"],
 spool:["纺锤","每场战斗首次击杀时，抽 1 张并获得 1 点能量。","diamond"],
 plate:["挡潮板","第 2 回合开始时获得 12 点格挡。","shield"],
 crane:["纸鹤","每场战斗首次洗牌时抽 2 张。","leaf"],
 bell:["哑钟","第 2 回合开始获得 6 点格挡，抽 1 张牌。","sun"],
 pact2:["旧日怀表","每回合多抽 2 张，但每回合只能打 6 张牌。","sun"],
 engine:["沉重飞轮","每回合多 1 能量，但第一回合少抽 2 张。","knot"],

 lamp:["长明灯","每回合第一次达到 10 点格挡时，生成 1 张盾刺。","lamp"],
 fang:["狼牙","战斗开始时获得 1 点力量。","sword"],
 shield:["古盾","战斗开始时获得 10 点格挡。","shield"],
 sun:["日轮","首回合多 1 点能量，多抽 1 张牌。","sun"],
 coin:["王印","战斗胜利多得 12 金币。","coin"],
 leaf:["月桂","拾取时生命上限与当前生命各增加 10。","leaf"],
 eye:["魔瞳","每回合打出第 3 张牌时，抽 1 张牌。","eye"],
 gem:["蓝晶","每回合开始时获得 2 点格挡。","diamond"],
 fire:["火药桶","战斗开始时对所有敌人造成 7 点伤害。","rest"],
 claw:["针壳","战斗开始时获得 2 层荆棘。","spike"],
 ink:["速写笔","战斗第一回合多抽 2 张牌。","quill"],
 boot:["轻羽靴","战斗开始时获得 1 点敏捷。","boot"],
 bag:["草药袋","休息时额外回复 9 点生命。","bag"],
 dig:["折叠铲","可以在营火挖掘一件普通遗物。","dig"],
 pipe:["橡皮擦","可以在营火永久移除一张牌。","eraser"],
 water:["露珠","战斗开始时获得 1 层净化。","drop"],
 map:["铜罗盘","每场战斗的第 3、6、9…回合多 1 点能量。","map"],
 knot:["绳结","每回合打出第 3 张攻击牌时获得 4 点格挡。","knot"],
 vial:["烧瓶","战斗开始时对所有敌人施加 3 层中毒。","potion"],
 sale:["旧票根","之后的商店消费打八折，含移除卡牌。","ticket"],
 purse:["钱袋","拾取时立即获得 160 金币。","coin"],
 clover:["四叶草","普通战斗和精英战的选牌奖励增加 1 张。","leaf"],
 feather:["乌鸦羽","战斗胜利时若生命低于一半，额外回复 6 点。","quill"],
 pact:["日蚀契约","每回合多 1 点能量，但无法在营火休息。","sun"],
 anvil:["封火锤","每回合多 1 点能量，但无法在营火锻造。","hammer"],
 flask:["破裂星瓶","每回合多 1 点能量，但战斗不再掉落药水。","potion"],
 crown:["齿轮冠","每回合多 1 点能量，但战斗少 1 个选牌项。","boss"],
 book:["无尽手稿","每回合多抽 1 张牌。","deck"],
 compass:["猩红指针","战斗开始时获得 2 点力量与 1 点敏捷。","compass"],
 orbit:["星轨仪","每回合开始时获得 1 点活力和 1 点格挡。","orbit"]
};
const kingKeys=["pact","anvil","flask","crown","book","compass","pact2","engine","emberCage","blackSail","hungry","corset","seal","tideClock","basilisk","fortress"];
const brewTypes={attackBrew:"攻击",skillBrew:"技能",powerBrew:"能力"};
const potions={
 attackBrew:["攻击药水","从 3 张职业攻击牌中选 1 张加入手牌，本回合 0 费","#ed5733"],
 skillBrew:["技能药水","从 3 张职业技能牌中选 1 张加入手牌，本回合 0 费","#55b7ed"],
 powerBrew:["能力药水","从 3 张职业能力牌中选 1 张加入手牌，本回合 0 费","#edb321"],
 sparkBrew:["荆棘药水","本场战斗获得 4 荆棘","#54773d"],
 starBrew:["星尘药水","获得 7 点活力","#d85cb9"],
 echoBrew:["星印药水","对所有敌人施加 5 星印","#917dff"],
 brewArmor:["岩肤药水","本场战斗每回合开始获得 4 格挡","#82705b"],
 burnBrew:["余烬药水","消耗 2 张手牌（不足则全部），再抽等量牌","#bd4326"],
 red:["野莓露","回复 15 点生命","#d24635"],
 blue:["冰露","获得 12 点格挡","#419dc6"],
 gold:["雷露","对所有敌人造成 10 点伤害","#efaa27"],
 fury:["辣椒油","获得 2 点力量","#ea6343"],
 dex:["清风酒","获得 2 点敏捷","#32ac8c"],
 mana:["闪电瓶","本回合获得 2 点能量","#f1c639"],
 draw:["灵感茶","抽 3 张牌","#7b72c2"],
 toxic:["蛇毒","对单个敌人施加 8 层中毒","#79a636",true],
 burst:["爆裂墨水","对单个敌人造成 20 点伤害","#933c5c",true],
 clear:["净水","移除已有的虚弱、易伤、脆弱和中毒","#59cacf"],
 smoke:["烟雾","对所有敌人施加 3 层虚弱","#8089a5"],
 crack:["碎石剂","对所有敌人施加 3 层易伤","#b47751"]
};
const statuses={
 splitFire:["分炉","保留盾刺。每回合第一张盾刺伤害增加此数值。"],
 ironPulse:["铁心","每次损失生命时，为下回合储存格挡。"],
 nextArmor:["待发格挡","下回合开始时额外获得的格挡。"],
 breakWard:["破盔","每回合开始时，每层能力支付 2 生命并获得格挡。"],
 spikeHeat:["添炭","本回合盾刺伤害提高。"],
 spikeWard:["封炉","本回合每消耗一张盾刺获得格挡。"],
 spikeHeal:["血钉","本回合打出盾刺时回复生命。"],
 attackWard:["穿刺","本回合每打出一张攻击获得格挡。"],
 roar:["狮吼","本回合易伤的敌人对你造成的攻击伤害减半。"],
 bloom:["繁花","本轮受到不足 2 段攻击，行动后回复等量生命。伤害被挡住也算一段。"],
 pitch:["焦油","每轮首次攻击穿透格挡时，往你的弃牌堆塞入等量烫伤。"],
 chorus:["和声","你每回合打出第 2 张技能后，她获得等量格挡。"],
 scribe:["复写","同一回合内，连续打出相同类型的牌时，它在结算后获得等量格挡。"],
 slow:["迟滞","你每打出一张牌，本轮每段攻击降低 1 点基础伤害。数字是每段最多降低的点数。"],
 mark:["星印","每段攻击结算前消耗 1 层，基础伤害增加 3 点。不会随回合流逝。"],
 retaliate:["反击","本轮每受到一段攻击就反击等量伤害，包括完全格挡的攻击。"],
 bloodRage:["沸血","本回合内每次主动支付生命后获得等量力量。"],
 bloodShield:["护心","每次损失生命后获得等量格挡。"],
 quiver:["钉匣","每回合开始生成等量盾刺。"],
 serrate:["锯齿","盾刺基础伤害增加等量数值。"],
 spite:["震返","每受到一段攻击后获得等量格挡。"],
 march:["冲锋","每回合打出第二张攻击时获得等量能量。"],
 drum:["战鼓","每回合开始获得等量力量。"],
 embers:["铸剑","盾刺攻击全体敌人，伤害提高此数值。"],
 memory:["夜灯","每回合首次额外抽到牌时获得等量活力。起手抽牌除外。"],
 venom:["疫雾","每段攻击扣除敌人生命时施加等量中毒。"],
 drizzle:["骤雨","每主动弃一张牌，对所有敌人造成等量伤害。"],
 phaseGuard:["天轴","同回合内，技能后紧接攻击时获得等量格挡。"],
 stencil:["万星录","每回合开始给全体敌人施加等量星印。"],
 phaseVigor:["日冕环","同回合内，攻击后紧接技能时获得等量活力。"],
 archive:["天球仪","每回合首次主动弃牌时获得等量能量。"],
 twilight:["月桂冠","每回合首次额外抽到牌时获得等量格挡。"],
 insight:["先兆","每回合开始时多抽等量卡牌。"],
 forge:["锻炉","每生成一张盾刺，获得等量格挡。"],
 temper:["战旗","每回合首次主动消耗时获得等量力量。"],
 scavenge:["浴火","每回合前两次主动消耗时各抽等量牌。"],
 carry:["灯台","每轮保留至多等量格挡。"],
 echo:["返光","每回合打出首张攻击后获得等量活力。"],
 watch:["守夜","每回合首张技能额外给予等量格挡。"],
 reserve:["逆时","每回合首次打出多段攻击后抽等量牌。"],
 focus:["聚焦","用卡牌获得活力时额外获得等量活力。"],
 overheat:["过热","单回合出牌达到上限时，将 1 张烫伤放进弃牌堆。之后仍可出牌，每轮只触发一次。"],
 windup:["蓄力","下次攻击额外造成 10 点伤害。出手前扣除其等量生命即可打断，数字表示还需扣除的生命。"],
 shell:["甲壳","每轮第一次受到攻击时，抵消等量伤害。"],
 rage:["激怒","第 2 回合起，你每打出技能，它获得等量力量。"],
 clock:["报时","你每打出指定数量的牌，它获得 2 点力量。进度跨回合保留。"],
 ritual:["蓄势","每次行动结束时获得等量力量。"],
 molt:["蜕变","首次行动结束时若生命不超过一半，获得等量格挡，解除虚弱和易伤，力量 +3。"],
 vigor:["活力","每点使下一张攻击牌对所有目标的每段伤害 +1。整张牌结算后清空，出牌前可跨回合累积。"],
 weak:["虚弱","攻击伤害降低 25%，轮末减 1。"],
 vul:["易伤","受到的攻击伤害增加 50%，轮末减 1。"],
 frail:["脆弱","卡牌提供的格挡降低 25%，轮末减 1。"],
 poison:["中毒","自身回合开始时失去等量生命，无视格挡，随后减 1。"],
 str:["力量","每层使每段攻击伤害增加 1。"],
 dex:["敏捷","每层使格挡牌多提供 1 点格挡。"],
 armor:["护甲","回合开始时获得等量格挡。"],
 mist:["毒雾","回合开始时给所有敌人施加等量中毒。"],
 thorn:["荆棘","每次受到攻击时反击，造成等量伤害。"],
 ward:["净化","每层抵消一次异常效果。"]
};
const bad=["weak","vul","frail","poison"];
const pick=a=>a[Math.floor(Math.random()*a.length)];
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function shuffle(a){
 for(let i=a.length-1;i>0;i--){let j=rand(0,i);[a[i],a[j]]=[a[j],a[i]]}
 return a
}
const sample=(a,n)=>shuffle(a.slice()).slice(0,n);
const has=(g,k)=>g.relic.includes(k);
const slots=g=>(g.a>=11?2:3)+Number(g.relic?.includes("flaskBag")||false);
const exclusive={keeper:["tongs","liner","brass"],stargazer:["glass","moon","lens"]};
const relicRanks=[
 "ribbon palm nut chalk whistle flaskBag acorn buttonhole shield coin leaf sun fire ink bag water knot vial plate spool bell".split(" "),
 "sale tinder fan hookEye harp clapper mask wick nettle fang boot claw eye map dig pipe feather tongs liner brass glass moon lens crane".split(" "),
 "purse chrysalis stormglass boneDice oar blackPearl moth bloodGlass lockbox gem clover compass2 kite press binding wax".split(" "),
 [],kingKeys
];
function relicRank(k){return relicRanks.findIndex(row=>row.includes(k))}
const relicName=k=>["普通","罕见","稀有","商店","首领"][relicRank(k)]||"初始";
const goldRelics=new Set(["coin","sale","purse"]);
function offer(g,n=1,royal=false,shop=false){
 const candidates=Object.keys(relics).filter(k=>(!shop||!goldRelics.has(k))&&relicRank(k)>=0&&!has(g,k)&&!exclusive[g.hero==="keeper"?"stargazer":"keeper"].includes(k)&&
  (royal?relicRank(k)===4:relicRank(k)<3||shop&&relicRank(k)===3));
 const ids=[];
 while(ids.length<n&&candidates.length){
   const r=rand(1,100),rank=royal?4:r<=50?0:r<=83?1:2;
   const filtered=candidates.filter(k=>relicRank(k)===rank),k=pick(filtered.length?filtered:candidates);
   ids.push(k);candidates.splice(candidates.indexOf(k),1)
 }
 return ids
}
function autoUpgrade(g,k){
 const key=({"攻击":"press","技能":"binding","能力":"wax"})[Cards[k].type];
 return key&&has(g,key)&&upgradable(k)?k+"+":k
}
function addCard(g,id){g.deck.push(autoUpgrade(g,id))}
const upgradable=k=>!Cards[k].curse&&!k.endsWith("+");
const removable=(g,k)=>(Cards[k].type==="诅咒"&&k!=="scar")||(!Cards[k].curse&&g.deck.filter(id=>!Cards[id].curse).length>1);
const maxEnergy=g=>3+["engine","emberCage","blackSail","hungry","corset","seal"].filter(k=>has(g,k)).length+kingKeys.slice(0,4).filter(k=>has(g,k)).length;
function heal(g,n){g.hp=Math.min(g.max,g.hp+n)}
function gain(g,k){
 if(!k){g.gold+=55;return}
 if(has(g,k))return;
 g.relic.push(k);
 if(k==="leaf"){g.max+=10;heal(g,10)}
 if(k==="corset"){g.max=Math.max(1,g.max-12);g.hp=Math.min(g.hp,g.max)}
 if(k==="seal")g.deck.push("debt","debt");
 if(k==="purse")g.gold+=160
}
// Adjacent rows form a monotone chain of edges. Gaps are impossible and lines never cross.
function makeMap(a){
 const rows=[];
 for(let l=1;l<=16;l++){
   const count=l===16?1:l===15?3:rand(3,5);
   const prev=rows.at(-1);
   const row=Array.from({length:count},(_,i)=>({x:count===1?50:14+i*72/(count-1)+rand(-4,4),to:[],type:"fight"}));
   if(prev){
     let i=0,j=0;
     prev[i].to.push(j);
     while(i<prev.length-1||j<count-1){
       if(i===prev.length-1)j++;
       else if(j===count-1)i++;
       else if(i/(prev.length-1)-j/(count-1)>.18)j++;
       else if(j/(count-1)-i/(prev.length-1)>.18)i++;
       else if(Math.random()<.4){i++;j++}
       else if(Math.random()<.5)i++;else j++;
       prev[i].to.push(j)
     }
     if(l===16||l===15||l===9)row.forEach(t=>t.type=l===16?"boss":l===15?"rest":"chest");
     else{
       const ordered=shuffle(row.map((_,k)=>k));
       const possible=(k,t)=>!prev.some(p=>p.type===t&&p.to.includes(k));
       const force=t=>{
         let k=ordered.find(k=>row[k].type==="fight"&&possible(k,t));
         if(k!=null)row[k].type=t
       };
       if([3,7,12].includes(l))force("shop");
       if([6,8,11,13].includes(l))force("elite");
       if([6,10,13].includes(l))force("rest");
       if(l===2||l===4)force("event");
       for(const k of ordered){
         if(row[k].type!=="fight")continue;
         let t=pick(["fight","fight","fight","fight","event","event","event","shop",...(l>=6?["elite",...(a?["elite","elite","elite","elite"]:[])]:[]),...(l>=6&&l<14?["rest"]:[])]);
         if(t==="event"||possible(k,t)&&!row.some(p=>p.type===t&&t!=="elite"))row[k].type=t
       }
       if(row.every(p=>p.type!=="fight"))row[ordered.at(-1)].type="fight";
       if(l>=6&&l!==14&&!row.some(p=>p.type==="elite"||p.type==="rest"))force("rest")
     }
   }
   rows.push(row)
 }
 return rows
}
function newRun(a=0,hero="keeper",intro=false,previous=[]){
 const max=80-(a>=14?(hero==="keeper"?5:4):0);
 const h=heroes[hero];
 return {a,hero,intro,act:1,offset:-5,fights:0,seen:[],unknown:{fight:10,shop:3,chest:2},hp:max-(a>=6?Math.ceil(max*.1):0),max,gold:99,
 deck:[...h.deck,...(a>=10?["scar"]:[])],
 relic:[h.relic],pot:[],map:makeMap(a),path:[],phase:"map",kills:0,turns:0,elites:0,removals:0,drop:40,second:false,bossPlan:bossPlan(previous)}
}
function canEnter(g,j){
 const n=g.path.length;
 return !!g.map[n]?.[j]&&(!n||g.map[n-1][g.path[n-1]].to.includes(j))
}
function enter(g,j){
 if(g.phase!=="map"||!canEnter(g,j))return;
 g.room=g.map[g.path.length][j].type;
 g.path.push(j);
 g.b=null;g.loot=null;g.shop=null;
 g.task=null;
 if(g.room==="event")g.room=unknown(g);
 g.phase=g.room;
 if(g.room==="shop")g.shop=makeShop(g);
 if(g.room==="chest"&&has(g,"acorn"))heal(g,10);
 if(g.room==="chest")g.chest={item:offer(g)[0],gold:rand(18,36)};
 if(["fight","elite","boss"].includes(g.room))battleStart(g)
}
function price(g,n){
 return Math.round(n*(g.a>=16?1.1:1)*(has(g,"sale")?.8:1))
}
function removalPrice(g){
 const amount=g.a>=16?75+30*g.removals:50+25*g.removals;
 return Math.round(amount*(has(g,"sale")?.8:1))
}
function makeShop(g){
 const cards=[];
 for(let t of ["攻击","攻击","技能","技能","能力","银","金"]){
   const neutral=t==="银"||t==="金";
   let rank=neutral?(t==="银"?1:2):rollRank(g,"shop");
   let list=(neutral?pools.neutral:deckPool(g)).flat().filter(k=>(neutral||Cards[k].type===t)&&!cards.some(c=>c.id===k));
   const allowed=list.filter(k=>tier(k)===rank);
   const id=pick(allowed.length?allowed:list);
   const cost=Math.round([50,75,150][tier(id)]*rand(91,109)/100*(neutral?1.2:1));
   cards.push({id,cost})
 }
 const deal=pick(cards.slice(0,5));deal.cost=Math.floor(deal.cost/2);deal.sale=true;
 return {cards,relics:offer(g,3,false,true).map(id=>({id,cost:[150,250,300,150][relicRank(id)]+rand(-6,6)})),pots:sample(Object.keys(potions),3).map(id=>({id,cost:(["mana","draw","red","gold"].includes(id)?75:50)+rand(-4,4)})),removed:false}
}
function buy(g,which,i){
 const item=g.shop?.[which]?.[i];
 if(g.phase!=="shop"||!item||item.sold)return false;
 if(which==="relics"&&goldRelics.has(item.id))return false;
 const n=price(g,item.cost);
 if(g.gold<n||which==="pots"&&g.pot.length>=slots(g))return false;
 g.gold-=n;item.sold=true;
 if(which==="cards")addCard(g,item.id);
 if(which==="pots")g.pot.push(item.id);
 if(which==="relics")gain(g,item.id);
 return true
}
const restHeal=g=>Math.floor(g.max*.3)+(has(g,"bag")?9:0);
function camp(g,a){
 if(g.phase!=="rest")return;
 if(a==="rest"&&!has(g,"pact")&&g.hp<g.max){heal(g,restHeal(g));g.phase="map"}
 if(a==="upgrade"&&!has(g,"anvil"))g.phase="upgrade";
 if(a==="erase"&&has(g,"pipe"))g.phase="remove";
 if(a==="dig"&&has(g,"dig")){
   let k=offer(g)[0];gain(g,k);g.phase="map";return k?relics[k][0]:"55 金币"
 }
}
function modify(g,i){
 const k=g.deck[i];
 if(!k)return;
 if(g.phase==="change"&&upgradable(k)){
   const id=pick(deckPool(g).flat().filter(x=>x!==k));g.deck[i]=autoUpgrade(g,id);g.phase="map";return Cards[g.deck[i]].name
 }
 if(g.phase==="copy"&&!Cards[k].curse){
   if(g.task==="paycopy")g.gold-=g.a>=15?65:50;else g.hp-=g.a>=15?12:8;
   addCard(g,k);g.phase="map";return
 }
 if(g.phase==="upgrade"&&upgradable(k)&&g.task==="paid")g.gold-=g.a>=15?65:50;
 if(g.phase==="upgrade"&&upgradable(k)){g.deck[i]+="+";g.phase="map"}
 else if(["purge","remove"].includes(g.phase)&&removable(g,k)){
   if(g.phase==="purge"){
     if(g.shop.removed||g.gold<removalPrice(g))return;
     g.gold-=removalPrice(g);g.removals++;g.shop.removed=true;g.phase="shop"
   }else g.phase="map";
   g.deck.splice(i,1)
 }
}
function unknown(g){
 const found=rand(1,100),o=g.unknown;
 let t=found<=o.fight?"fight":found<=o.fight+o.shop?"shop":found<=o.fight+o.shop+o.chest?"chest":"event";
 for(const k of Object.keys(o))o[k]=({fight:10,shop:3,chest:2})[k]+(k===t?0:o[k]);
 if(t!=="event")return t;
 const options=events(g).map((_,i)=>i).filter(i=>!eventAct(i)||eventAct(i)===g.act);
 const fresh=options.filter(i=>!g.seen.includes(i));
 if(!fresh.length)return "fight";
 const special=fresh.filter(i=>i>=27);
 g.event=pick(special.length&&Math.random()<.38?special:fresh);g.seen.push(g.event);return "event"
}
const eventAct=i=>i<3?0:1+Math.floor((i-3)/4)%3;
function events(g){
 const h=g.a>=15,fee=h?65:50,cut=h?12:8,can=g.deck.some(upgradable),canDrop=g.deck.some(k=>removable(g,k));
 return [
 ["回声井","一口倒映过去的井，只能许一次愿。",[["永久移除一张牌","remove",!canDrop],["饮水，回复 "+(h?12:18)+" 点生命","heal"]]],
 ["夜班装订师","她只修补旧纸，从不接收印过诅咒的书。",[["花 "+fee+" 金币，指定升级一张牌","paid",!can||g.gold<fee],["变换一张牌，得到随机职业牌","change",!can],["离开","skip"]]],
 ["废旧瞭望台","绳梯已经腐烂。一只有锁的背包卡在顶层。",[[ "失去 "+cut+" 点生命，获得随机遗物","blood",g.hp<=cut],["剪下铜扣，获得 "+(h?50:60)+" 金币","gold"]]],
 ["薄荷野餐","整片草地上只有一份餐具。篮底压着一张要你签名的欠条。",[["吃掉薄荷饼，回复 25% 最大生命","meal"],["带走种子，生命上限和生命增加 "+(h?4:6),"grow"],["签字，获得遗物和诅咒「欠条」","debt"]]],
 ["旧风筝铺","老板想找人试飞，风筝上挂着沉甸甸的金币。",[["收下 "+(h?95:130)+" 金币与诅咒「欠条」","rich"],["只卖线轴，获得 50 金币","small"]]],
 ["灰烬档案","被撕掉的那一页还带着温度。",[["随机升级 "+(h?1:2)+" 张牌","forge",!can],["指定升级一张牌","upgrade",!can],["离开","skip"]]],
 ["山岗上的药师","草药捆成小束，捆绳的打法似曾相识。",[["花 25 金币买 1 瓶随机药水","bottle",g.gold<25||g.pot.length>=slots(g)],["回复 "+(h?12:18)+" 点生命","heal"]]],
 ["潮间抄本","水面能复写一页手稿，纸张的代价是你的血。",[["失去 "+cut+" 点生命，复制指定牌","copy",g.hp<=cut],["离开","skip"]]],
 ["船舱拳赛","船长将自己的收藏押在了擂台上。",[["挑战精英，胜利后额外获得 80 金币","arena"],["收取看门费，获得 50 金币","small"]]],
 ["沉船税关","关员看了看你的包，又看了看一旁的旧货堆。",[["交出 "+fee+" 金币，换取遗物","buyRelic",g.gold<fee],["得到一件遗物和一张欠条","debt"],["离开","skip"]]],
 ["漂流信","信里是未来的自己写下的牌谱。",[["选一张罕见职业牌","draft"],["移除一张牌","remove",!canDrop],["离开","skip"]]],
 ["钟匠之约","钟匠可以偷走你一小段寿命，换来新手艺。",[["失去 "+(h?8:5)+" 点生命上限，选择一张稀有职业牌","rare"],["离开","skip"]]],
 ["两面镜","你伸出手，对面的你却递来一张牌。",[["花 "+fee+" 金币，复制一张牌","paycopy",g.gold<fee],["变换一张牌","change",!can],["离开","skip"]]],
 ["封存炉","里面是最后一批被封存的武器。",[["升级所有基础打击和防御","basics"],["永久移除一张牌","remove",!canDrop],["离开","skip"]]],
 ["塔顶风声","一声铃响，守门者从雾里走了出来。",[["与精英交战，胜利后额外获得 80 金币","arena"],["回复 25% 最大生命","meal"]]],
 ["纸面裁缝","裁缝的嘴被缝死了。她递给你自己的影子，指了指一把剪刀。",[["剪开影子，移除 1 张打击和 1 张防御，失去 7 生命","trim",g.hp<=7||!g.deck.includes("cut")||!g.deck.includes("guard")||g.deck.filter(k=>!Cards[k].curse).length<=2],["把影子缝回去，升级 1 张防御","sew",!g.deck.includes("guard")],["躲开剪刀","skip"]]],
 ["稻草人借脸","一只戴着你面孔的稻草人对你眨眼。它想再借你的脸打一仗。",[["答应它，下场战斗敌人 +2 力量，胜利后得遗物","wager"],["扯下假脸，得 1 瓶荆棘药水","thorns",g.pot.length>=slots(g)],["装作没看见","skip"]]],
 ["半夜敲门声","门外的声音和你一模一样。它说，它拿着你明天才会捡到的武器。",[["伸手接过，得到 2 张随机升级攻击牌和 1 张欠条","parcel"],["只开一道缝，得 1 瓶攻击药水","attackBottle",g.pot.length>=slots(g)],["熄灯","skip"]]],
 ["吞字书虫","虫群咬穿纸页，吐出一行新字。第一口永远免费。",[["把最多 2 张未升级打击换成随机职业攻击牌","rewrite",!g.deck.includes("cut")],["喂它一张欠条，永久删除这张牌","feed",!g.deck.includes("debt")],["合上书","skip"]]],
 ["溺水者的口袋","水下的人影递来一只发亮的瓶子。水面上，另一只手也在等你。",[["交出全部药水，每瓶增加 4 生命上限并回复 4 生命","distill",!g.pot.length],["装满空药水槽，失去 8 生命","replenish",g.hp<=8||g.pot.length>=slots(g)],["游回去","skip"]]],
 ["鲸腹赌桌","鲸骨牌一枚接一枚翻面。庄家笑着问，你敢压哪边？",[["押红，50% 获得 130 金币，否则失去 35 金币","gamble",g.gold<35],["押黑，花 35 金币，选一张升级技能牌","trick",g.gold<35],["离桌","skip"]]],
 ["换骨船医","一排牙齿在玻璃杯里咔哒作响，船医问你要哪一种笑容。",[["拔掉 6 点生命上限，换取 2 件随机普通遗物","bones",g.max<=6||relicRanks[0].filter(k=>!has(g,k)).length<2],["用盐水漱口，回复 12 点生命","saltwater"]]],
 ["海妖的返场","歌声突然停止。整座剧场的观众齐齐转头，等你接唱下一句。",[["接唱，下场战斗首回合额外抽 3 张并获得 2 能量","overture"],["砸坏琴弦，立即挑战精英，胜利额外获得 80 金币","arena"],["悄悄退场","skip"]]],
 ["倒挂的拍卖场","拍卖师把槌子举到天花板上。只接受牌组里的一段过去。",[["牺牲一张随机升级牌，获得稀有遗物","auction",relicRanks[2].every(k=>has(g,k))||!g.deck.some(id=>id.endsWith("+"))||g.deck.filter(k=>!Cards[k].curse).length<2],["花 45 金币，得到 1 瓶能力药水","powerBottle",g.gold<45||g.pot.length>=slots(g)],["弃拍","skip"]]],
 ["第十三声钟","第十二次敲钟之后，有人从你的胸口敲了第十三下。",[["回到满血，向牌组加入 2 张欠条","rewind"],["把钟声关在手心，获得 1 瓶余烬药水","ashBottle",g.pot.length>=slots(g)],["走远些","skip"]]],
 ["焚书人的遗嘱","老人的手已经烧成了焦炭，但炉火还在等最后一页。",[["烧掉所有欠条，每张回复 5 点生命","purify",!g.deck.includes("debt")],["添柴，随机升级最多 3 张牌，失去 10 点生命","blaze",!can||g.hp<=10],["合上炉门","skip"]]],
 ["塔尖的倒影","倒影已经登顶了。它愿意把自己的最后一战借给你。",[["接受挑战，立即对战精英，胜利后额外获得 1 件遗物","duelMirror"],["拿走倒影的礼物，选一张升级能力牌，失去 8 点生命","mirrorGift",g.hp<=8],["打碎镜子","skip"]]],
 ...storyRooms(g)
 ]
}
function chooseEvent(g,i){
 if(g.phase!=="event")return;
 const choice=events(g)[g.event][2][i];
 if(!choice||choice[2])return;
 const code=choice[1],h=g.a>=15;
 if(["upgrade","remove","change","copy","paycopy","paid"].includes(code)){
   g.task=code;
   g.phase=code==="paid"?"upgrade":code==="paycopy"?"copy":code;
   return
 }
 g.phase="map";
 if(code==="bargain"||code==="haunted"){
   const [,,,verb,id,,,,debt,price]=tales[g.event-27];
   if(code==="haunted")g.deck.push(burdens[debt][0],id+"+");
   else{tradeFor(g,id,verb,price)[2]();addCard(g,id)}
   return "获得 "+Cards[g.deck.at(-1)].name+(code==="haunted"?" 和 "+burdens[debt][1]:"")
 }
 const bottles={thorns:"sparkBrew",attackBottle:"attackBrew",powerBottle:"powerBrew",ashBottle:"burnBrew"};
 if(bottles[code]){if(code==="powerBottle")g.gold-=45;g.pot.push(bottles[code])}
 if(code==="trim"){g.hp-=7;for(const k of ["cut","guard"])g.deck.splice(g.deck.indexOf(k),1)}
 if(code==="sew")g.deck[g.deck.indexOf("guard")]="guard+";
 if(code==="wager")g.wager=true;
 if(code==="overture")g.overture=true;
 if(code==="duelMirror"){g.extraPrize=true;g.room="elite";battleStart(g);return}
 if(code==="parcel"||code==="rewrite"){
   const ids=sample(deckPool(g).flat().filter(k=>Cards[k].type==="攻击"),2);
   if(code==="parcel")g.deck.push(...ids.map(k=>k+"+"),"debt");
   else for(const id of ids){const n=g.deck.indexOf("cut");if(n>=0)g.deck[n]=autoUpgrade(g,id)}
 }
 if(code==="feed")g.deck.splice(g.deck.indexOf("debt"),1);
 if(code==="distill"){let n=4*g.pot.length;g.max+=n;heal(g,n);g.pot=[]}
 if(code==="replenish"){g.hp-=8;while(g.pot.length<slots(g))g.pot.push(pick(Object.keys(potions)))}
 if(code==="gamble"){const n=rand(0,1)?130:-35;g.gold+=n;return n>0?"押中，获得 130 金币":"输掉 35 金币"}
 if(code==="trick"||code==="mirrorGift"){
   if(code==="trick")g.gold-=45;else g.hp-=8;
   g.choices=sample(deckPool(g).flat().filter(k=>Cards[k].type===(code==="trick"?"技能":"能力")),3).map(k=>k+"+");g.phase="draft"
 }
 if(code==="bones"||code==="auction"){
   if(code==="bones"){g.max-=6;g.hp=Math.min(g.hp,g.max)}
   else g.deck.splice(pick(g.deck.map((k,i)=>i).filter(i=>g.deck[i].endsWith("+"))),1);
   const pool=relicRanks[code==="bones"?0:2].filter(k=>!has(g,k));
   const got=sample(pool,code==="bones"?2:1);
   for(const k of got)gain(g,k);
   return got.map(k=>relics[k][0]).join("、")
 }
 if(code==="saltwater")heal(g,12);
 if(code==="rewind"){heal(g,g.max);g.deck.push("debt","debt")}
 if(code==="purify"){heal(g,5*g.deck.filter(id=>id==="debt").length);g.deck=g.deck.filter(id=>id!=="debt")}
 if(code==="blaze"){g.hp-=10;for(const n of sample(g.deck.map((k,i)=>i).filter(i=>upgradable(g.deck[i])),3))g.deck[n]+="+"}
 if(code==="arena"){g.bounty=80;g.room="elite";battleStart(g);return}
 if(code==="grow"){let n=h?4:6;g.max+=n;heal(g,n)}
 if(code==="heal")heal(g,h?12:18);
 if(code==="meal")heal(g,Math.floor(g.max/4));
 if(code==="small")g.gold+=50;
 if(code==="gold")g.gold+=h?50:60;
 if(["rich","debt"].includes(code))g.deck.push("debt");
 if(code==="rich")g.gold+=h?95:130;
 if(code==="bottle"){g.gold-=25;const id=pick(Object.keys(potions));g.pot.push(id);return potions[id][0]}
 if(code==="basics")g.deck=g.deck.map(k=>["guard","cut"].includes(k)?k+"+":k);
 if(code==="forge"){
   const ids=sample(g.deck.map((_,i)=>i).filter(i=>upgradable(g.deck[i])),h?1:2);
   ids.forEach(i=>g.deck[i]+="+");return ids.map(i=>Cards[g.deck[i]].name).join("、")
 }
 if(["rare","draft"].includes(code)){
   if(code==="rare"){g.max-=h?8:5;g.hp=Math.min(g.max,g.hp)}
   g.choices=sample(deckPool(g)[code==="rare"?2:1],3);g.phase="draft"
 }
 if(["blood","debt","buyRelic"].includes(code)){
   if(code==="blood")g.hp-=h?12:8;
   if(code==="buyRelic")g.gold-=h?65:50;
   let k=offer(g)[0];gain(g,k);return k?relics[k][0]+" · "+relics[k][1]:"55 金币"
 }
}
const zero=()=>Object.fromEntries(Object.keys(statuses).map(k=>[k,0]));
const regions=[
 ["风车原野","金穗农场","繁花幽林"],
 ["潮汐回廊","黑帆战舰","珊瑚王庭"],
 ["灰烬钟楼"]
];
function regionName(g){return regions[g.act-1][g.bossPlan?.[g.act-1]]||regions[g.act-1][0]}
// Separate creature lists for each first and second act destination. Entry 0
// keeps the introductory attack and health so either starting combo works.
function localFight(zone,k,elite,hard,add){
 const unit=(i,name,hp,moves,traits)=>add(name,31+(zone-1)*3+i,hp,moves,traits);
 const engage=()=>unit(0,zone===1?"谷仓鼠兵":"橡果卫兵",[36,40],[{atk:[8,9]},{atk:[5,6],block:5},{atk:[5,6],times:2},{str:hard?5:3}]);
 if(zone===1){
   if(elite){
     if(!k)unit(1,"铁齿收割王",[87,94],[{atk:[5,6],times:2},{block:8,windup:hard?16:12},{atk:[14,16]},{str:3,junk:1}],{shell:2});
     if(k===1)unit(2,"麦垛黑爵",[77,84],[{junk:hard?3:2},{atk:[6,7],times:2},{vul:1,block:8},{atk:[13,15]}],{ritual:hard?3:2});
     if(k===2){unit(0,"鼠骑队长",[46,50],[{atk:[9,10]},{cover:hard?12:8}]);unit(1,"打谷机",[41,46],[{windup:10},{atk:[9,11]}])}
   }else{
     if(!k)engage();
     if(k===1)unit(1,"上锈的收割机",[43,47],[{windup:hard?14:9},{atk:[7,9]},{atk:[4,5],times:2}]);
     if(k===2)unit(2,"偷穗鸦",[37,41],[{atk:[6,7],junk:1},{str:hard?4:2},{atk:[4,5],times:2}]);
     if(k===7)unit(0,"草叉手",[38,42],[{atk:[4,5],times:2},{weak:1,block:5},{atk:[10,12]}]);
     if(k===8)unit(1,"磨坊齿轮",[42,45],[{atk:[7,9]},{str:hard?4:2,block:7},{atk:[10,11]}]);
     if(k===3)unit(1,"滚刀车",[55,61],[{atk:[4,5],times:3},{block:4,windup:hard?14:10},{atk:[9,11]}]);
     if(k===4){unit(0,"持耙鼠兵",[29,32],[{atk:[8,9]},{block:5}]);unit(2,"掷石鸦",[23,26],[{junk:hard?2:1},{atk:[9,11]}])}
     if(k===5)unit(2,"麦田暗哨",[50,54],[{atk:[8,9],weak:1},{atk:[6,7]},{atk:[4,5],times:2}],{ritual:hard?3:2});
     if(k===6){unit(2,"稻草使者",[24,27],[{atk:[5,6]},{vul:1}]);unit(1,"脱粒机",[33,37],[{windup:12},{atk:[8,10]}])}
     if(k===9)unit(0,"长枪鼠将",[51,55],[{atk:[9,11],frail:1},{atk:[6,7],times:2},{str:hard?5:3,block:5}]);
     if(k===10){unit(1,"谷仓门卫",[35,39],[{cover:hard?10:7},{atk:[10,12]}]);unit(0,"扑击手",[26,29],[{atk:[4,5],times:2},{str:3}])}
     if(k===11)unit(1,"荆轮",[51,55],[{atk:[10,11]},{windup:13},{atk:[10,12]}],{shell:hard?5:3})
   }
 }else if(zone===2){
   if(elite){
     if(!k)unit(2,"蔷薇公爵",[80,87],[{atk:[12,14]},{windup:hard?18:13,block:6},{atk:[14,17]}],{bloom:hard?7:4});
     if(k===1)unit(0,"橡木圣骑",[83,90],[{block:10},{atk:[9,11],weak:1},{atk:[5,6],times:3}],{rage:hard?3:2});
     if(k===2){unit(1,"夜香蝶后",[36,40],[{poison:hard?4:2},{atk:[5,6],times:2}]);unit(0,"花冠近卫",[48,52],[{atk:[10,11]},{cover:10}])}
   }else{
     if(!k)engage();
     if(k===1)unit(1,"粉绒蛾",[35,38],[{atk:[5,6],poison:2},{block:hard?8:5},{atk:[9,11]}]);
     if(k===2)unit(2,"玫瑰小野猪",[40,44],[{atk:[9,10]},{str:hard?4:2},{atk:[4,5],times:2}]);
     if(k===7)unit(0,"嫩枝剑士",[38,41],[{block:6,str:hard?3:2},{atk:[6,7]},{atk:[7,8]}],{shell:2});
     if(k===8)unit(1,"花间信使",[36,40],[{atk:[7,8]},{weak:1},{atk:[5,6],times:2}],{bloom:hard?5:3});
     if(k===3)unit(2,"荆背獠牙",[55,61],[{atk:[11,13]},{str:hard?4:2,block:8},{atk:[6,7],times:2}]);
     if(k===4){unit(1,"迷香蛾",[23,27],[{weak:1},{atk:[7,8]}]);unit(0,"榛子卫兵",[33,36],[{atk:[7,8]},{atk:[6,7],block:4}])}
     if(k===5)unit(0,"荆冠卫士",[49,55],[{atk:[8,10],vul:1},{atk:[8,9]},{str:3,block:5}],{bloom:hard?5:3});
     if(k===6){unit(0,"盾果骑士",[29,32],[{cover:7},{atk:[8,10]}]);unit(2,"花丛伏兵",[32,36],[{atk:[10,11]},{str:hard?5:3}])}
     if(k===9)unit(1,"毒粉散播者",[46,50],[{poison:hard?5:3,junk:1},{atk:[5,6],times:2},{atk:[8,10]}],{bloom:4});
     if(k===10){unit(2,"藤蔓幼猪",[34,38],[{atk:[9,10]},{windup:10},{atk:[8,9]}]);unit(1,"树梢扑翼",[22,25],[{poison:2},{atk:[6,7]},{block:5}])}
     if(k===11)unit(2,"绯红獠牙",[55,62],[{atk:[8,9],frail:1},{atk:[11,13]},{windup:hard?15:12},{atk:[10,12]}])
   }
 }else if(zone===3){
   if(elite){
     if(!k)unit(0,"红羽炮长",[131,146],[{atk:[12,14],frail:1},{atk:[6,7],times:3},{str:3,block:13},{atk:[22,24]}],{pitch:hard?2:1});
     if(k===1)unit(1,"黑潮大副",[142,155],[{atk:[8,9],times:2},{atk:[13,15],vul:1},{atk:[16,18]},{str:4,block:10}],{molt:hard?22:14});
     if(k===2){unit(2,"爆破手",[64,71],[{windup:20},{atk:[12,14]}],{shell:hard?4:2});unit(0,"桅顶哨兵",[59,65],[{atk:[13,15]},{junk:2}])}
   }else{
     if(!k)unit(1,"蓝鲨水手",[73,79],[{atk:[12,14]},{block:9,str:3},{atk:[7,8],times:2}]);
     if(k===1)unit(0,"鹦鹉炮手",[61,68],[{atk:[9,11]},{atk:[6,7],times:2},{str:hard?5:3}],{pitch:1});
     if(k===2)unit(2,"铅皮火桶",[66,74],[{block:7,windup:hard?19:13},{atk:[11,13]},{atk:[13,14]}]);
     if(k===7)unit(1,"巡舱刀手",[67,74],[{atk:[6,7],times:2},{atk:[8,10],weak:1},{str:hard?4:3,block:8}]);
     if(k===8)unit(0,"掌旗鹦鹉",[64,70],[{atk:[10,12],junk:1},{str:3},{atk:[14,15]}]);
     if(k===3){unit(0,"甲板炮兵",[39,43],[{atk:[10,12]},{burn:1}]);unit(2,"提火桶",[48,52],[{windup:14},{atk:[10,12]}])}
     if(k===4)unit(1,"独眼鲨",[92,99],[{atk:[14,16],vul:1},{atk:[7,8],times:2},{str:hard?6:4,block:11}]);
     if(k===5)unit(2,"双管火桶",[83,91],[{atk:[8,9],times:2},{str:3,burn:hard?2:1},{atk:[17,19]}],{pitch:1});
     if(k===6){unit(1,"绳索水手",[53,58],[{atk:[12,14]},{atk:[8,9],block:5}]);unit(0,"红嘴号手",[38,42],[{weak:1},{atk:[9,11]}])}
     if(k===9)unit(0,"狙击炮手",[85,94],[{atk:[13,15],frail:1},{windup:hard?21:15},{atk:[17,19]}],{pitch:1});
     if(k===10){unit(2,"重桶护卫",[46,52],[{cover:13},{atk:[11,13]}]);unit(1,"破船刀客",[49,54],[{atk:[7,8],times:2},{str:hard?5:3}])}
     if(k===11)unit(2,"铁钉炸桶",[88,97],[{atk:[16,18]},{str:3,block:10},{atk:[6,7],times:3}],{shell:hard?6:4})
   }
 }else{
   if(elite){
     if(!k)unit(2,"铁钳将军",[140,156],[{atk:[8,9],times:2},{str:4,block:12},{atk:[21,24]}],{shell:hard?6:4});
     if(k===1)unit(1,"颂潮乐师",[120,134],[{atk:[12,14],weak:1},{atk:[6,7],times:3},{str:4,poison:3},{atk:[22,25]}],{chorus:hard?12:7});
     if(k===2){unit(0,"宝珠守望",[68,74],[{cover:hard?16:12},{atk:[15,17]}]);unit(1,"涌潮号手",[55,62],[{atk:[7,8],times:2},{junk:2,weak:1}])}
   }else{
     if(!k)unit(0,"珍珠枪兵",[69,76],[{atk:[12,13]},{block:8,str:hard?4:2},{atk:[7,8],times:2}]);
     if(k===1)unit(1,"海马乐手",[60,67],[{atk:[8,10],weak:1},{atk:[12,14]},{junk:hard?2:1,str:3}],{chorus:4});
     if(k===2)unit(2,"珊瑚甲虾",[72,79],[{atk:[12,14]},{atk:[6,7],times:2},{block:10,str:3}],{shell:hard?5:3});
     if(k===7)unit(0,"浮光守卫",[68,75],[{atk:[6,7],times:2},{str:3,block:hard?12:8},{atk:[14,16]}]);
     if(k===8)unit(1,"吹泡手",[61,68],[{poison:hard?4:2,block:8},{atk:[13,15]},{atk:[5,6],times:2}]);
     if(k===3){unit(0,"王庭长枪",[49,54],[{atk:[13,15]},{block:8}]);unit(1,"幻音海马",[39,44],[{junk:hard?2:1},{atk:[6,7],times:2}])}
     if(k===4)unit(2,"斑斓重钳",[96,104],[{atk:[16,19]},{atk:[8,9],block:10},{str:3,windup:hard?20:16},{atk:[16,18]}]);
     if(k===5)unit(1,"深海歌者",[79,88],[{atk:[12,14],poison:2},{atk:[8,9],times:2},{weak:1,str:3}],{chorus:hard?8:5});
     if(k===6){unit(2,"浅滩护卫",[54,59],[{cover:12},{atk:[13,15]}]);unit(0,"贝壳伏兵",[41,46],[{atk:[7,8],times:2},{vul:1}])}
     if(k===9)unit(0,"珍珠骑士",[88,97],[{atk:[7,8],times:2},{block:9,str:3},{atk:[19,22]}],{chorus:hard?7:4});
     if(k===10){unit(1,"金鳍吹奏者",[37,42],[{frail:1},{atk:[11,12]}]);unit(2,"断刃螯虾",[55,60],[{atk:[13,16]},{atk:[7,8],block:9}])}
     if(k===11)unit(2,"毒刺龙虾",[82,90],[{atk:[13,15],poison:hard?4:2},{atk:[5,6],times:3},{str:3,block:10}])
   }
 }
}
function monsters(g,preview){
 const {room,a,act}=g,elite=room==="elite",boss=room==="boss",d=act-1;
 const tough=a>=(boss?9:elite?8:7),hard=a>=(boss?19:elite?18:17);
 const route=g.bossPlan?.[d]||0;
 const zone=act<3&&route?2*d+route:0;
 const foes=[];
 function add(name,art,hp,moves,props={}){
   hp=Array.isArray(hp)?hp[+tough]:hp;
   const list=moves.map(m=>{
     let move={...m};
     if(Array.isArray(m.atk))move.atk=m.atk[+(a>=(boss?4:elite?3:2))];
     return move
   });
   foes.push({...zero(),name,art,hp,max:hp,moves:list,ticks:0,block:0,...props})
 }
 if(boss){
   const [name,art]=preview==null?currentBoss(g):bossPools[act-1][preview];
   const fight=(hp,moves,traits)=>add(name,art,hp,moves,traits);
   switch(art){
     case 6:fight([164,180],[{atk:[9,10],junk:hard?2:1},{atk:[6,7],times:2},{str:2,block:8,weak:1},{atk:[17,19]}],{molt:hard?18:12});break;
     case 25:fight([177,191],[{atk:[6,7],times:2},{block:6,windup:hard?16:11},{atk:[16,18]},{atk:[8,10],frail:1},{block:7,str:3,junk:1}]);break;
     case 28:fight([152,166],[{atk:[8,10],weak:1},{atk:[5,6],times:2},{str:2,block:9},{atk:[16,19]}],{bloom:hard?9:6});break;
     case 7:fight([267,291],[{atk:[13,15],weak:1},{atk:[7,8],times:3},{block:16,str:3,vul:1},{atk:[18,20]},{atk:[10,12],poison:3}],{shell:hard?5:3});break;
     case 26:fight([283,304],[{atk:[6,7],times:2},{atk:[14,16],frail:1},{block:9,windup:hard?25:19},{atk:[23,26]},{atk:[5,6],times:3,str:2}],{pitch:hard?2:1});break;
     case 29:fight([262,281],[{atk:[13,16],poison:2},{atk:[8,9],times:2},{str:4,junk:hard?2:1,weak:1},{atk:[21,23]},{atk:[7,8],times:2}],{chorus:hard?12:8});break;
     case 8:fight([455,485],[{atk:[20,22],burn:hard?2:1,frail:2},{atk:[8,9],times:3},{str:4,windup:hard?35:28,block:12},{atk:[33,36]},{atk:[16,19],frail:1}],{molt:hard?30:20,overheat:hard?4:5});break;
     case 27:fight([412,448],[{atk:[17,19],junk:hard?3:2},{atk:[8,9],times:3},{str:4,weak:1,block:14},{atk:[32,35]},{atk:[11,13],times:2}],{scribe:hard?7:5});break;
     case 30:fight([437,469],[{atk:[10,11],times:3},{atk:[25,29],frail:1},{atk:[9,10],times:4},{windup:hard?37:29,str:3,block:9},{atk:[33,37]}],{slow:hard?3:5});break;
     case 15:fight([330,360],[{atk:[16,19],junk:2},{atk:[8,9],times:3},{block:18,str:4},{atk:[30,34]}],{clock:hard?5:7});break
   }
 }else if(elite){
   const k=preview??pick([0,1,2].filter(i=>i!==g.lastElite));g.lastElite=k;
   if(zone)localFight(zone,k,true,hard,add);
   else if(act===1){
    if(k===0)add("赤羽决斗士",5,[82,88],[{str:1},{atk:[7,9],vul:1},{atk:[14,16]},{atk:[12,14]}],{rage:hard?3:2});
    if(k===1)add("棘巢猎手",18,[74,81],[{atk:[4,5],times:3},{str:2,poison:hard?4:2},{atk:[8,9],times:2},{atk:[12,14]}],{shell:hard?4:2});
    if(k===2){
      add("雾哨",2,[43,48],[{atk:[9,10]},{junk:hard?3:2}]);
      add("月哨",4,[40,45],[{junk:hard?3:2},{atk:[10,11]}])
    }
   }else if(act===2){
    if(k===0)add("拖锚船长",12,[138,153],[{atk:[12,14],frail:1},{atk:[10,11],times:2},{block:15,str:4},{atk:[24,27]}],{molt:hard?24:14});
    if(k===1){
      add("灯笼水母",11,[53,59],[{weak:1,junk:hard?2:1},{atk:[6,7],times:2}]);
      add("护航铁螯",10,[74,81],[{atk:[15,17]},{atk:[7,8],block:10}],{shell:4})
    }
    if(k===2)add("缚潮女巫",11,[121,133],[{atk:[8,9],times:2},{str:4,junk:2},{atk:[22,25]}],{clock:hard?4:5})
   }else{
    if(k===0)add("倒走的钟",15,[284,310],[{atk:[18,20],junk:1,frail:2},{atk:[8,9],times:3},{str:4,block:16,windup:24},{atk:[29,32]}],{clock:hard?4:6});
    if(k===1)add("黄铜审判官",14,[247,270],[{atk:[14,16],block:12},{atk:[18,20],burn:hard?2:1},{atk:[10,11],times:2},{atk:[28,31]}],{rage:hard?3:2,shell:3});
    if(k===2){
      add("左旋发条",13,[116,128],[{atk:[9,10],times:2},{str:4,cover:12,frail:2},{atk:[16,18]}]);
      add("右旋发条",13,[108,120],[{str:hard?5:3,junk:1},{atk:[8,9],times:2},{junk:2,block:10}])
    }
   }
 }else{
   const easy=g.fights++<(act===1?3:2);
   const ids=easy?[0,1,2,7,8]:[3,4,5,6,9,10,11];
   if(preview==null&&(!g.bag?.length||!ids.includes(g.bag[0]))){
     g.bag=shuffle(ids);
     if(g.bag.at(-1)===g.lastPack)g.bag.unshift(g.bag.pop())
   }
   const k=preview??(g.intro&&act===1&&g.fights===1?g.bag.splice(g.bag.indexOf(0),1)[0]:g.bag.pop());
   g.lastPack=k;
   if(zone)localFight(zone,k,false,hard,add);
   else if(!d){
    if(k===7)add("红伞菇",16,[34,38],[{atk:[6,7],poison:1},{block:5,poison:hard?4:2},{atk:[9,10]}]);
    if(k===8)add("弹弓兔",17,[39,43],[{atk:[4,5],block:3},{windup:hard?13:9},{atk:[6,7]}]);
    if(k===9)add("树桩甲虫",18,[52,58],[{block:4,windup:hard?16:12},{atk:[9,11]},{atk:[7,8],frail:1}],{shell:2});
    if(k===10){add("橡木卫兵",18,[32,36],[{cover:hard?10:7},{atk:[9,10]}]);add("草尖射手",17,[24,27],[{atk:[4,5],times:2},{vul:1}])}
    if(k===11){add("孢子兵",16,[23,26],[{poison:hard?4:2},{atk:[6,7]}]);add("棘背狼",1,[34,37],[{atk:[8,9]},{block:4,str:2}])}
    if(k===0)add("刺毛狼",1,[36,40],[{atk:[8,9]},{atk:[5,6],block:5},{atk:[5,6],times:2},{str:hard?5:3}]);
    if(k===1)add("雾笛手",2,[45,49],[{str:1},{atk:6},{atk:6},{atk:6}],{ritual:hard?4:3});
    if(k===2)add("弯刀窃贼",3,[39,44],[{atk:[4,5],times:2},{block:5,vul:1},{atk:[9,10]}],{block:hard?5:0});
    if(k===3)add("山脊狼王",1,[49,54],[{atk:[11,12]},{block:hard?9:6,str:3},{atk:[7,8],block:5}]);
    if(k===4){add("拦路贼",3,[30,33],[{atk:[7,8]},{atk:5,weak:1}]);add("幼狼",1,[24,27],[{str:hard?4:2},{atk:7}])}
    if(k===5)add("瘴气蝠",4,[54,59],[{atk:[7,8],poison:hard?4:2},{atk:[5,6],times:2},{block:6,str:3}]);
    if(k===6){add("蝙蝠",4,[22,25],[{atk:5},{poison:2}]);add("守桥人",5,[40,44],[{block:8},{atk:[12,13]}],{shell:hard?4:2})}
   }else if(d===1){
    if(k===7)add("气鼓鱼",19,[66,72],[{atk:[8,10],frail:1},{windup:hard?19:14},{atk:[11,13]},{atk:[5,6],times:2}],{shell:3});
    if(k===8)add("墨汁画师",20,[59,65],[{atk:[8,9],junk:hard?2:1},{weak:1,block:6},{atk:[5,6],times:3}]);
    if(k===9)add("鱼叉海鸥",21,[89,97],[{atk:[12,14],vul:1},{block:7,windup:hard?19:15},{atk:[15,17]},{atk:[7,8],times:2}]);
    if(k===10){add("河豚护卫",19,[46,50],[{cover:hard?14:10},{atk:[12,13]}],{shell:2});add("乌墨学徒",20,[38,42],[{atk:[9,10],junk:1},{poison:3}])}
    if(k===11){add("浪尖哨兵",21,[52,57],[{atk:[12,14]},{windup:hard?17:12},{atk:[11,13]}]);add("潮底灯",11,[34,38],[{frail:1},{atk:[6,7],times:2},{junk:1}])}
    if(k===0)add("瓷壶蟹",10,[70,77],[{atk:[12,14]},{atk:[7,8],block:10},{atk:[16,18]}],{shell:hard?5:3});
    if(k===1)add("漂灯",11,[64,70],[{atk:[8,10],frail:hard?2:1},{atk:[6,7],times:2},{str:3,junk:1}]);
    if(k===2)add("甲板水手",12,[73,79],[{block:8,str:hard?4:2},{atk:[15,17]},{atk:[6,7],times:2}]);
    if(k===3){add("碎瓷蟹",10,[45,51],[{atk:[10,11]},{block:8,str:2}]);add("潮灯",11,[38,43],[{junk:hard?2:1},{atk:[6,7],times:2}])}
    if(k===4)add("鱼市恶霸",12,[91,98],[{atk:[14,16],vul:1},{atk:[10,11]},{atk:[21,23]}],{molt:hard?16:9});
    if(k===5)add("电光水母",11,[83,90],[{atk:[5,6],times:3},{str:hard?4:2,poison:2},{atk:[16,18]}]);
    if(k===6){add("幽灵领航员",20,[40,43],[{weak:1},{atk:[10,12]}]);add("扛锚手",12,[60,64],[{atk:[14,16]},{atk:8}],{ritual:hard?3:2})}
   }else{
    if(k===7)add("钥匙猎犬",22,[124,136],[{atk:[9,10],times:2},{windup:hard?23:18},{atk:[14,17]}],{ritual:2});
    if(k===8)add("走失的禁书",23,[118,129],[{atk:[11,13],junk:hard?3:2,weak:1},{atk:[17,20]},{atk:[8,9],times:2,block:9}]);
    if(k===9)add("炉膛铁匠",24,[170,190],[{atk:[19,21],burn:1,frail:1},{windup:hard?26:21,block:6},{atk:[22,25]},{atk:[7,8],times:3}]);
    if(k===10){add("炉火童子",24,[84,93],[{cover:hard?16:12},{atk:[15,17]}]);add("齿轮犬",22,[73,80],[{atk:[8,9],times:2},{str:4,burn:1}])}
    if(k===11){add("活页咒典",23,[61,68],[{weak:1,junk:hard?2:1},{atk:[10,12]}]);add("上弦鸟",13,[88,97],[{atk:[15,18]},{windup:18},{atk:[10,12]}])}
    if(k===0)add("报晓机关",13,[128,141],[{atk:[7,8],times:3},{str:hard?4:2,block:12},{atk:[18,21]}]);
    if(k===1)add("失眠学者",14,[116,128],[{atk:[16,18],junk:hard?2:1},{atk:[18,20]},{str:4,weak:1}]);
    if(k===2)add("钟舌",15,[135,148],[{atk:[21,23]},{block:10,str:3,windup:23},{atk:[23,26]}],{shell:hard?5:3});
    if(k===3){add("铜鸟",13,[73,80],[{atk:[9,10],times:2},{str:hard?5:3}]);add("猫头鹰",14,[72,79],[{burn:1},{atk:[16,18]}])}
    if(k===4)add("锈钟",15,[173,190],[{atk:[22,25],frail:2},{atk:10,times:2},{str:5,burn:1}],{clock:hard?5:7});
    if(k===5)add("逆羽",13,[153,168],[{atk:[8,9],times:2},{vul:1,str:3},{atk:[18,20]}],{molt:hard?24:16});
    if(k===6)add("吞书者",14,[160,176],[{atk:[18,20],junk:2},{atk:[7,8],times:3},{str:3,block:14}],{ritual:hard?3:2})
   }
 }
 formation(g,foes,add,zone,hard);
 return foes
}
// Each escort has its own tempo. The encounter leader remains in slot zero.
function formation(g,foes,add,zone,hard){
 const act=g.act,leader=foes[0],boss=g.room==="boss",elite=g.room==="elite";
 const escort=(name,art,hp,moves)=>add(name,art,[hp,hp+3],moves,{escort:true});
 if(boss){
   switch(leader.name){
     case "织网女王":
       escort("蝙蝠",4,12,[{atk:3},{poison:1},{atk:4}]);
       escort("孢子兵",16,14,[{block:4},{cover:5},{atk:5}]);break;
     case "花冠鹿王":escort("花间信使",35,17,[{block:3},{atk:5},{cover:6}]);break;
     case "黑帆提督":
       escort("掌旗鹦鹉",37,23,[{cover:6},{atk:4},{str:2}]);
       escort("提火桶",39,24,[{windup:10},{atk:4},{burn:1}]);break;
     case "珍珠歌后":escort("宝珠守望",40,33,[{cover:9},{atk:6},{block:7,weak:1}]);break;
     case "千页龙":
       escort("活页咒典",23,34,[{junk:1},{atk:6},{cover:10}]);
       escort("上弦鸟",13,29,[{atk:5},{block:7},{atk:4,times:2}]);break;
   }
   if(foes.length>1&&act!==2)leader.max=leader.hp=Math.round(leader.hp*.89)
 }else if(foes.length===2&&(elite?act===2:[6,10].includes(g.lastPack)||act===2&&g.lastPack===3)){
   const pos=act===3?6:act===1?zone:zone?zone+1:3;
   const [name,art]=[
     ["幼狼",1],["偷穗鸦",33],["粉绒蛾",35],["漂灯",11],["鹦鹉炮手",37],["吹泡手",41],["报晓机关",13]
   ][pos];
   if(!foes.some(f=>f.name===name)){
     const damage=[0,4,6,8][act];
     const entries=[
       [{str:2},{atk:4},{atk:2,times:2}],
       [{junk:1},{atk:4},{block:4}],
       [{poison:1},{atk:3},{weak:1}],
       [{frail:1},{atk:damage},{junk:1}],
       [{block:5},{atk:damage,burn:1},{atk:3,times:2}],
       [{poison:2},{block:6},{atk:damage}],
       [{atk:3,times:2},{junk:1},{atk:damage}]
     ];
     escort(name,art,[0,13,20,30][act],entries[pos])
   }
 }
 if(act===2){
   for(const f of foes){
     f.max=f.hp=Math.ceil(f.hp*(boss?1.045:elite?1.075:1.09));
     if(!f.escort)for(const m of f.moves)if(m.atk)m.atk+=m.times?1:boss?1:2
   }
 }
 for(const f of foes){
   f.act=act;f.formation=foes.length>1;
   f.trait=tacticText(f);
 }
}
// Conditions are visible during targeting. No random rolls in intent previews.
// The same entry supplies the bestiary hint and the live intent.
const reactions={
 弯刀窃贼:["半血后收刀护身，单击附带 4 格挡。",(m,b,f)=>{if(m.atk&&!m.times&&f.hp*2<=f.max)m.block=4}],
 拦路贼:["对易伤目标重击额外造成 2 伤害。",(m,b)=>{if(m.atk&&!m.weak&&b.vul)m.atk+=2}],
 瘴气蝠:["目标中毒时，连击额外施加 1 中毒。",(m,b)=>{if(m.times&&b.poison)m.poison=1}],
 弹弓兔:["蓄力时被打两次会放下弹弓，改为防御。",(m,b,f)=>{if(m.windup&&f.hitsTaken>=2){delete m.windup;m.block=6}}],
 雾哨:["同伴阵亡后，干扰改为 7 点突刺。",(m,b,f,n)=>{if(m.junk&&!n){delete m.junk;m.atk=7}}],
 月哨:["雾中伏击，未受击时攻击附带 3 格挡。",(m,b,f)=>{if(m.atk&&!f.hitsTaken)m.block=3}],
 镰月稻王:["在收割前连击三次能斩断麦捆，阻止杂音。",(m,b,f)=>{if(f.hitsTaken>=3)delete m.junk}],
 谷仓鼠兵:["受到两次攻击后，藏粮防御减少 4。",(m,b,f)=>{if(m.block&&f.hitsTaken>=2)m.block=Math.max(0,m.block-4)}],
 持耙鼠兵:["同伴倒下后挥耙代替防御，造成 6 伤害。",(m,b,f,n)=>{if(m.block&&!n){delete m.block;m.atk=6}}],
 稻草使者:["目标已有易伤时改为点火，加入一张灼伤。",(m,b)=>{if(m.vul&&b.vul){delete m.vul;m.burn=1}}],
 草叉手:["连刺时若带有虚弱，每击再减 1。",(m,b,f)=>{if(m.times&&f.weak)m.atk--}],
 长枪鼠将:["未遭攻击时，整队额外获得 5 格挡。",(m,b,f)=>{if(m.str&&!f.hitsTaken)m.block+=5}],
 扑击手:["蓄势时受到两次攻击会放弃强化，改为招架。",(m,b,f)=>{if(m.str&&f.hitsTaken>=2){delete m.str;m.block=4}}],
 橡果卫兵:["半血后用果壳掩护连击，获得 4 格挡。",(m,b,f)=>{if(m.times&&f.hp*2<=f.max)m.block=4}],
 玫瑰小野猪:["受伤过半后，单次冲锋伤害增加 3。",(m,b,f)=>{if(m.atk&&!m.times&&f.hp*2<f.max)m.atk+=3}],
 迷香蛾:["已有虚弱时改为散播 2 中毒。",(m,b)=>{if(m.weak&&b.weak){delete m.weak;m.poison=2}}],
 榛子卫兵:["身上有易伤就无法举盾。",(m,b,f)=>{if(f.vul)delete m.block}],
 花丛伏兵:["有同伴且未受击时，伏击伤害增加 2。",(m,b,f,n)=>{if(m.atk&&n&&!f.hitsTaken)m.atk+=2}],
 藤蔓幼猪:["受伤过半后蓄力时用藤蔓获得 5 格挡。",(m,b,f)=>{if(m.windup&&f.hp*2<f.max)m.block=5}],
 树梢扑翼:["散毒前受到两次攻击，中毒减少 1。",(m,b,f)=>{if(m.poison&&f.hitsTaken>=2)m.poison--}],
 漂灯:["强化时受到攻击就无法塞入杂音。",(m,b,f)=>{if(m.str&&f.hitsTaken)delete m.junk}],
 甲板水手:["列阵时每名同伴提供 2 额外格挡。",(m,b,f,n)=>{if(m.block)m.block+=2*n}],
 潮灯:["熄灯时落单会舍弃杂音，改为施加 2 脆弱。",(m,b,f,n)=>{if(m.junk&&!n){delete m.junk;m.frail=2}}],
 幽灵领航员:["目标虚弱时，挥刀附带 1 易伤。",(m,b)=>{if(m.atk&&b.weak)m.vul=1}],
 墨汁画师:["挥毫前被击中三次，杂音改为自身 4 格挡。",(m,b,f)=>{if(m.junk&&f.hitsTaken>=3){delete m.junk;m.block=4}}],
 浪尖哨兵:["蓄力时若虚弱则退守，获得 10 格挡。",(m,b,f)=>{if(m.windup&&f.weak){delete m.windup;m.block=10}}],
 潮底灯:["目标脆弱时连击每段伤害增加 1。",(m,b)=>{if(m.times&&b.frail)m.atk++}],
 甲板炮兵:["装填时被击中两次，无法加入灼伤，改为 5 格挡。",(m,b,f)=>{if(m.burn&&f.hitsTaken>=2){delete m.burn;m.block=5}}],
 绳索水手:["独自作战时放弃格挡，攻击增加 3。",(m,b,f,n)=>{if(m.block&&!n){delete m.block;m.atk+=3}}],
 巡舱刀手:["目标已有虚弱时，单击改为追加 3 伤害。",(m,b)=>{if(m.weak&&b.weak){delete m.weak;m.atk+=3}}],
 桅顶哨兵:["侦察时若未受击，额外获得 6 格挡。",(m,b,f)=>{if(m.junk&&!f.hitsTaken)m.block=6}],
 珍珠枪兵:["带有中毒时，强化阶段格挡减半。",(m,b,f)=>{if(m.str&&f.poison)m.block=Math.floor(m.block/2)}],
 王庭长枪:["半血后防御时附带 5 点反攻。",(m,b,f)=>{if(m.block&&f.hp*2<=f.max)m.atk=5}],
 贝壳伏兵:["破防前受到两次攻击，改为缩壳获得 8 格挡。",(m,b,f)=>{if(m.vul&&f.hitsTaken>=2){delete m.vul;m.block=8}}],
 浮光守卫:["易伤时无法在举盾时强化力量。",(m,b,f)=>{if(f.vul&&m.block)delete m.str}],
 吹泡手:["打破气泡需要两段命中，阻止其施毒时获得格挡。",(m,b,f)=>{if(m.poison&&f.hitsTaken>=2)delete m.block}],
 断刃螯虾:["夹击时有同伴则额外获得 3 格挡。",(m,b,f,n)=>{if(m.block&&n)m.block+=3}],
 毒刺龙虾:["目标中毒时，举钳再获得 4 格挡。",(m,b)=>{if(m.block&&b.poison)m.block+=4}],
 失眠学者:["本回合打出至少 5 张牌，打断抄写杂音。",(m,b)=>{if(b.used>=5)delete m.junk}],
 铜鸟:["强化前连击三次，使它折翼，改为 6 格挡。",(m,b,f)=>{if(m.str&&f.hitsTaken>=3){delete m.str;m.block=6}}],
 猫头鹰:["夜袭前使用至少两张技能，伤害降低 4。",(m,b)=>{if(m.atk&&b.skills>=2)m.atk-=4}],
 走失的禁书:["本轮主动弃牌可以打断书页施加的虚弱。",(m,b)=>{if(b.tossed)delete m.weak}],
 炉膛铁匠:["蓄力时每受一段攻击，获得的格挡减少 3。",(m,b,f)=>{if(m.windup)m.block=Math.max(0,m.block-3*(f.hitsTaken||0))}],
 活页咒典:["受到两次攻击时，诅咒只施加虚弱。",(m,b,f)=>{if(f.hitsTaken>=2)delete m.junk}],
 上弦鸟:["蓄力时未被攻击则额外获得 8 格挡。",(m,b,f)=>{if(m.windup&&!f.hitsTaken)m.block=8}]
};
function tacticText(f){
 const text=[];
 if(reactions[f.name])text.push(reactions[f.name][0]);
 if(f.moves.some(m=>m.cover))text.push("保护血量比例最低的队友。行动前队友全灭则自保，下次落单改为攻击。");
 if(f.escort)text.push("随从在主将倒下后会抢攻。");
 if(f.name==="织网女王")text.push("随从全部倒下后，织网回合改为毒咬。");
 if(f.name==="黑帆提督")text.push("只要火桶还在，首轮齐射就会多一炮。");
 if(f.name==="珍珠歌后")text.push("守望者倒下后，咏唱改为攻击并施毒。");
 if(f.name==="千页龙")text.push("咒典存活时，龙息额外塞入一张杂音。");
 if(f.name==="潮汐祭司")text.push("首次带星印或中毒退潮时，净化自身并获得 19 格挡。每场限一次。");
 if(f.name==="提火桶"||f.name==="铅皮火桶"||f.name==="爆破手")text.push("蓄力时生命不足一半会提前引爆。");
 if(/狼|獠牙|鲨|猎犬/.test(f.name))text.push("嗅到破绽，目标易伤时每击额外 +2。");
 if(/海马|乐师|号手|吹奏者/.test(f.name))text.push("队友受重创时，首个非攻击行动改为合奏，强化全队。");
 if(/菇|孢子兵|毒粉|水母|女巫|歌者/.test(f.name))text.push("对中毒目标攻击时追加 1 中毒。");
 if(f.formation&&/炮手|射手|暗哨|学徒|刀客/.test(f.name))text.push("同伴全部倒下后，首个攻击动作改为双击。");
 if(/齿轮|滚刀车|打谷机|收割机|脱粒机|发条|机关/.test(f.name))text.push("连续挨打三次后卡壳，本轮每击伤害减 3。");
 if(/蟹|甲虫|铁螯|重钳|甲虾|骑士/.test(f.name))text.push("未受到攻击时，防御招式再加 4 格挡。");
 if(/蝙蝠|蝶后|绒蛾|鹦鹉|乌墨|海鸥|鸦/.test(f.name))text.push("本轮受到至少两段攻击，下一次攻击伤害减 2。");
 return text.join("")
}
function tacticalMove(b,f){
 const idx=(b.turn-1)%f.moves.length,base=f.moves[idx],m={...base};
 const allies=(b.foes||[]).filter(a=>a!==f&&a.hp>0);
 const alone=!allies.length,act=f.act||1;
 reactions[f.name]?.[1](m,b,f,allies.length);
 if(m.cover&&alone)return {atk:[0,9,14,18][act],solo:true};
 if(f.escort&&b.foes[0].hp<=0&&!m.atk)return {atk:act*3+3,solo:true};
 if(f.name==="织网女王"&&alone&&idx===2)return {atk:11,poison:2};
 if(f.name==="黑帆提督"&&idx===0&&allies.some(a=>a.name==="提火桶"))m.times++;
 if(f.name==="珍珠歌后"&&alone&&idx===2)return {atk:16,poison:3};
 if(f.name==="千页龙"&&idx===0&&allies.some(a=>a.name==="活页咒典"))m.junk++;
 if(f.name==="潮汐祭司"&&!f.cleansed&&idx===2&&(f.poison||f.mark))return {cleanse:true,block:19};
 if(m.windup&&f.hp*2<f.max&&["提火桶","铅皮火桶","爆破手"].includes(f.name))return {atk:16,burn:1};
 if(!m.atk&&!f.sang&&/海马|乐师|号手|吹奏者/.test(f.name)&&allies.some(a=>a.hp*2<a.max))return {rally:2};
 if(f.formation&&alone&&m.atk&&idx===f.moves.findIndex(a=>a.atk)&&/炮手|射手|暗哨|学徒|刀客/.test(f.name)){
   m.atk=Math.ceil(m.atk*(m.times||1)*.66);m.times=2
 }
 if(m.atk&&b.vul&&/狼|獠牙|鲨|猎犬/.test(f.name))m.atk+=2;
 if(m.atk&&b.poison&&/菇|孢子兵|毒粉|水母|女巫|歌者/.test(f.name))m.poison=(m.poison||0)+1;
 if(m.atk&&f.hitsTaken>=3&&/齿轮|滚刀车|打谷机|收割机|脱粒机|发条|机关/.test(f.name))m.atk=Math.max(1,m.atk-3);
 if(m.atk&&f.hitsTaken>=2&&/蝙蝠|蝶后|绒蛾|鹦鹉|乌墨|海鸥|鸦/.test(f.name))m.atk=Math.max(1,m.atk-2);
 if(m.block&&!f.hitsTaken&&/蟹|甲虫|铁螯|重钳|甲虾|骑士/.test(f.name))m.block+=4;
 return m
}

function battleStart(g){
 g.phase="battle";
 const foes=monsters(g);
 if(has(g,"fire"))foes.forEach(f=>damage(f,7));
 if(has(g,"vial"))foes.forEach(f=>f.poison=3);
 const b=g.b={...zero(),foes,powers:[],spent:0,spikeCount:0,wounds:0,glass:has(g,"glass"),spool:has(g,"spool"),crane:has(g,"crane"),hand:[],draw:g.intro&&g.path.length===1&&g.act===1&&g.a<10?g.deck.slice().reverse():shuffle(g.deck.slice()),discard:[],out:[],turn:0};
 if(has(g,"ribbon"))b.vigor+=3;
 if(has(g,"moth")){b.dex++;b.str++}
 if(has(g,"emberCage"))b.discard.push("burn","burn");
 if(has(g,"fortress")){b.carry+=6;b.armor+=3}
 for(const f of foes){
   if(has(g,"whistle"))f.weak++;
   if(has(g,"mask"))f.vul++;
   if(has(g,"nettle"))f.mark+=2;
   if(has(g,"blackSail"))f.str+=2;
   if(has(g,"basilisk")){f.poison+=6;f.weak+=1}
 }
 if(g.wager){foes.forEach(f=>f.str+=2);b.wager=true;g.wager=false}
 b.overture=!!g.overture;g.overture=false;
 b.lockbox=has(g,"lockbox");
 b.armor+=has(g,"gem")?2:0;b.str+=Number(has(g,"fang"))+2*Number(has(g,"compass"));
 b.dex+=Number(has(g,"boot"))+Number(has(g,"compass"));b.thorn=has(g,"claw")?2:0;b.ward=Number(has(g,"water"));
 startTurn(g)
}
// Slot origins are transient. Keep duplicate cards distinct without changing saves.
const handMoves=new WeakMap();
function movesFor(hand){
 if(!handMoves.has(hand))handMoves.set(hand,hand.map((_,from)=>({from})));
 return handMoves.get(hand)
}
function takeHandMoves(hand){
 const moves=movesFor(hand);
 handMoves.delete(hand);
 return moves
}
function draw(b,n,opening=false){
 if(b.preview)return;
 while(n-->0&&b.hand.length<10){
   const reshuffle=!b.draw.length;
   if(reshuffle){
     b.draw=shuffle(b.discard);b.discard=[];
     if(b.lockbox&&b.draw.length){b.lockbox=false;b.energy+=2;b.block+=8}
     if(b.crane&&b.draw.length){n+=2;b.crane=false}
   }
   if(!b.draw.length)break;
   movesFor(b.hand).push({deal:true,reshuffle});
   b.hand.push(b.draw.pop());
   if(!opening&&++b.flow===1){b.vigor+=b.memory;b.block+=b.twilight}
 }
}
// V3 saves predating the expansion can resume mid-combat.
function updateBattle(b){
 if(!b)return;
 for(const unit of [b,...b.foes])for(const k of Object.keys(statuses))unit[k]??=0;
 for(const k of ["wounds","lost","tossed","flow","multis"])b[k]??=0;
 b.spikesPlayed??=0;
 b.powers??=b.out.filter(k=>Cards[k].power);
 delete b.hold
}
function startTurn(g){
 const b=g.b;
 b.lamp=has(g,"lamp");b.lit=false;b.made=0;
 b.spikeHeat=b.spikeWard=b.spikeHeal=b.attackWard=b.roar=0;
 b.flow=b.tossed=b.lost=b.retaliate=b.multis=0;
 b.last="";b.choice=null;
 b.gifts=[];
 b.turn++;g.turns++;b.used=0;b.attacks=0;b.skills=0;b.spikesPlayed=0;b.spentTurn=0;b.infused=false;
 const first=b.turn===1;
 b.energy=maxEnergy(g)+Number(first&&has(g,"sun"))+Number(has(g,"map")&&b.turn%3===0);
 b.block=b.armor+(first&&has(g,"shield")?10:0)+(b.turn===2&&has(g,"plate")?12:0)+Math.min(b.block||0,b.nextStore?Infinity:b.carry);b.nextStore=false;
 if(has(g,"orbit")){b.vigor++;b.block++}
 if(first&&b.overture)b.energy+=2;
 if(b.turn===2&&has(g,"bell"))b.block+=6;
 if(b.turn===3&&has(g,"nut"))b.block+=14;
 if(has(g,"tideClock")&&!(b.turn%2))b.energy+=2;
 if(has(g,"oar")&&b.turn<=2)b.energy++;
 b.str+=b.drum;
 b.block+=b.nextArmor;b.nextArmor=0;
 for(const id of b.powers)if(Cards[id]?.breakWard){
   loseLife(g,2,true);
   if(!g.hp){finish(g);return}
   b.block+=Cards[id].breakWard
 }
 draw(b,5+Number(b.turn===2&&has(g,"bell"))+3*Number(!!(first&&b.overture))-Number(has(g,"hungry"))+Number(has(g,"tideClock")&&b.turn%2===1)+2*Number(has(g,"chalk")&&b.turn===2)+b.insight+Number(has(g,"book"))+2*Number(has(g,"pact2"))+(first?Number(has(g,"sun"))+2*Number(has(g,"ink"))-2*Number(has(g,"engine")):0),true);
 checkLamp(b);
 if(first&&has(g,"liner"))createSpike(b,2);
 if(b.quiver)createSpike(b,b.quiver);
 b.foes.forEach(f=>{if(f.hp>0){f.hitsTaken=0;f.mark+=b.stencil;f.poison+=b.mist;f.shellReady=true}})
}
function intent(b,f,poisonApplied=false){
 const m=tacticalMove(b,f);
 return {...m,damage:m.atk?Math.floor((Math.max(0,m.atk+f.str-Math.min(b.used||0,f.slow||0))+(f.windup>(poisonApplied?0:f.poison)?10:0))*(f.weak?.75:1)*(b.vul?1.5:1)*(b.roar&&f.vul?.5:1)):0}
}
function timesFor(c,b){
 if(c.xCost)return b?.energy||0;
 if(c.perSpike)return b?.made||0;
 return (c.times||1)+(b?.flow?c.flowHits||0:0)+(b?.last==="技能"?c.skillHits||0:0)
}
function cardHit(c,b,f){
 const base=c.hit+(b?.str||0)*(c.scaling||1)+(b?.vigor||0)+(c.shield&&b?b.block:0)
   +(c.fireBonus||0)*(b?.spent||0)+(c.spikeBonus||0)*(b?.spikeCount||0)
   +(c.woundHit||0)*(b?.wounds||0)+(c.thornBonus||0)*((b?.thorn||0)+(b?.retaliate||0))
   +(isSpike(c.id)&&b?b.serrate+b.spikeHeat+b.embers+(!b.spikesPlayed?b.splitFire:0):0)+(b?.attacks?c.comboHit||0:0)
   +(b?.tossed||0)*(c.tossHit||0)+(b?.last==="技能"?c.skillHit||0:0)
   +(f?.vul?c.vulBonus||0:0)+Math.floor((f?.poison||0)/2)*(c.venomHit||0)+(f?.mark?3+(c.markedHit||0):0);
 const dealt=Math.floor(base*(b?.weak?.75:1)*(f?.vul?1.5:1));
 return Math.max(0,dealt-(f?.shellReady?f.shell:0))
}
function cardBlock(c,b,f){
 const block=c.block+(c.strGuard||0)*Math.max(0,b?.str||0)+(b?.dex||0)+(c.starShield?b?.vigor||0:0)+(b?.block?c.stackBlock||0:0)
   +(c.spentBlock||0)*(b?.spent||0)+(c.woundBlock||0)*(b?.wounds||0)
   +(b?.flow?c.flowBlock||0:0)+(c.venomBlock||0)*Math.floor((f?.poison||0)/2);
 return Math.floor(block*(b?.frail?.75:1))
}
function loseLife(g,n,active=false){
 if(n<=0)return;
 const b=g.b;
 g.hp=Math.max(0,g.hp-n);
 b.wounds++;b.nextArmor+=b.ironPulse;
 if(active)b.str+=b.bloodRage;
 if(++b.lost===1){
   b.str+=Number(has(g,"bloodGlass"));if(has(g,"wick"))b.block+=4
 }
 b.block+=b.bloodShield
}
function gainVigor(g,amount){
 if(!amount)return;
 const b=g.b;
 b.vigor+=amount+b.focus+Number(has(g,"lens")&&!b.infused);b.infused=true
}
function damage(target,amt){
 const absorbed=Math.min(target.block,amt);
 target.block-=absorbed;
 if(target.windup)target.windup=Math.max(0,target.windup-amt+absorbed);
 target.hp=Math.max(0,target.hp-amt+absorbed)
}
const isSpike=id=>id==="spike"||id==="spike+";
const retained=(b,id)=>Cards[id].retain||isSpike(id)&&b.splitFire>0;
function checkLamp(b){
 if(b.lamp&&!b.lit&&b.block>=10){
   b.lit=true;
   createSpike(b,1)
 }
}
function createSpike(b,count){
 for(let i=0;i<count;i++){
   b.made++;b.block+=b.forge;
   if(b.hand.length>=10)b.discard.push("spike");
   else{movesFor(b.hand).push({forge:true});b.hand.push("spike")}
   checkLamp(b)
 }
}
function exhaust(g,id){
 const b=g.b;
 b.out.push(id);b.spent++;b.spentTurn++;
 const card=Cards[id];
 b.energy+=card.onBurnEnergy||0;b.thorn+=card.onBurnThorn||0;
 if(card.onBurnDraw)draw(b,card.onBurnDraw);
 if(isSpike(id))b.block+=b.spikeWard;
 if(b.spentTurn===1){
   b.str+=b.temper;
   if(has(g,"tinder"))b.block+=3;
   if(has(g,"boneDice"))b.energy++;
   if(has(g,"tongs"))draw(b,1)
 }
 if(b.scavenge&&b.spentTurn<=2)draw(b,b.scavenge);
 checkLamp(b)
}
function removeHand(b,i){

 if(b.gifts)b.gifts.splice(i,1);
 movesFor(b.hand).splice(i,1);
 return b.hand.splice(i,1)[0]
}
function finish(g){
 if(g.hp<=0){g.phase="lost";return true}
 if(g.b.foes.some(f=>f.hp>0))return false;
 g.kills+=g.b.foes.length;
 const bonusItems=[];
 for(const flag of [g.b.wager,g.extraPrize])if(flag){
   const k=offer(g)[0];gain(g,k);if(k)bonusItems.push(k)
 }
 g.extraPrize=false;
 const boss=g.room==="boss",elite=g.room==="elite";
 if(elite)g.elites++;
 if(boss&&g.act===3){
   g.phase=g.a===20&&!g.second?"duel":"won";return true
 }
 const hp=g.hp;
 heal(g,(has(g,"feather")&&g.hp<g.max/2?6:0));
 const healed=g.hp-hp;
 let gold=(g.bounty||0)+(boss?Math.round(rand(95,105)*(g.a>=13?.75:1)):elite?rand(25,35):rand(10,20))+(has(g,"coin")?12:0);
 g.bounty=0;
 const r=elite?offer(g)[0]:null;
 if(elite&&!r)gold+=55;
 if(r)gain(g,r);
 let p=null;
 if(!has(g,"flask")){
   if(rand(1,100)<=g.drop){p=pick(Object.keys(potions));g.drop=Math.max(10,g.drop-10)}
   else g.drop=Math.min(100,g.drop+10)
 }
 g.gold+=gold;g.loot={gold,r,p,healed,bonusItems,cards:rewardCards(g,elite,boss)};
 g.phase="loot";return true
}
function claimReward(g,i){
 if(g.phase!=="loot")return false;
 const loot=g.loot;
 if(i==="potion"){
   if(!loot.p||g.pot.length>=slots(g))return false;
   g.pot.push(loot.p);loot.bottle=loot.p;loot.p=null
 }else{
   if(loot.picked||!loot.cards[i])return false;
   addCard(g,loot.cards[i]);loot.picked=g.deck.at(-1)
 }
 return true
}
function takeCard(g,i){
 if(g.phase!=="loot")return;
 if(i>=0)claimReward(g,i);
 if(g.room==="boss"){g.kings=offer(g,3,true);g.phase="royal"}
 else g.phase="map"
}
function nextAct(g,i){
 if(g.phase!=="royal")return;
 if(g.kings[i])gain(g,g.kings[i]);
 heal(g,Math.ceil((g.max-g.hp)*(g.a>=5?.75:1)));
 g.act++;g.fights=0;g.bag=null;g.lastPack=null;g.unknown={fight:10,shop:3,chest:2};g.phase="map";g.path=[];g.map=makeMap(g.a);g.b=null;g.room=null;g.lastElite=null
}
const hitsAll=(c,b)=>c.all||(isSpike(c.id)&&b?.embers>0);
const targeted=(c,b)=>!hitsAll(c,b)&&(c.hit!=null||!!(c.clash||c.brewPoison||c.poison||c.weak||c.vul||c.mark));
const persistentEffects=["splitFire","ironPulse","breakWard","spikeHeat","spikeWard","spikeHeal","attackWard","roar","str","dex","mist","armor","thorn","ward","energy","echo","watch","reserve","focus","temper","forge","carry","scavenge","bloodRage","bloodShield","quiver","serrate","spite","march","drum","embers","memory","venom","drizzle","phaseGuard","stencil","phaseVigor","archive","twilight","insight"];
function onKill(b,alive){
 if(b.spool&&alive>b.foes.filter(f=>f.hp>0).length){b.spool=false;b.energy++;draw(b,1)}
}
// The choice is part of the saved turn. Discarding at turn end never triggers it.
// A choice is a transaction. No discard trigger may change the next selection.
function chooseHand(g,i){
 const b=g.b;
 if(g.phase!=="battle"||!b.choice)return false;
 const choice=b.choice;
 if(choice.kind==="recover"){
   if(!Number.isInteger(i)||i<0||i>=choice.limit||!b.discard[i])return false;
   b.draw.push(b.discard.splice(i,1)[0]);b.choice=null;
   return true
 }
 if(!b.hand[i])return false;
 (choice.pending??=[]).push(removeHand(b,i));
 if(--choice.left>0&&b.hand.length)return true;
 b.choice=null;
 const alive=b.foes.filter(f=>f.hp>0).length;
 if(choice.kind==="burn"){
   for(const id of choice.pending)exhaust(g,id);
   if(choice.refill)draw(b,choice.pending.length);
   if(choice.afterDraw)draw(b,choice.afterDraw)
 }else{
   // All chosen cards enter the discard pile together, including on a reshuffle.
   b.discard.push(...choice.pending);
   for(const id of choice.pending){
     const c=Cards[id];
     if(++b.tossed===1){b.energy+=b.archive;if(has(g,"fan"))b.block+=5}
     if(!b.cicada&&has(g,"chrysalis")){b.cicada=true;draw(b,2)}
     b.energy+=c.onTossEnergy||0;
     b.block+=c.onTossBlock||0;
     for(const f of b.foes)if(f.hp>0){
       f.mark+=c.onTossMark||0;f.poison+=c.onTossPoison||0;
       if(b.drizzle)damage(f,b.drizzle)
     }
     if(c.onTossDraw)draw(b,c.onTossDraw);
     gainVigor(g,c.onTossVigor)
   }
 }
 checkLamp(b);onKill(b,alive);finish(g);return true
}
function cardCost(c,b,index){
 if(b?.gifts?.[index])return 0;
 if(c.xCost)return b?.energy||0;
 return c.freeIf&&b?.[c.freeIf]>0?0:c.cost
}
// Dry-run the same combat code on a clone. No draw, reward roll, save or RNG.
function forecast(g,slot,j){
 const b=g.b,c=Cards[b?.hand[slot]],enemy=b?.foes[j];
 if(!c||!enemy||enemy.hp<=0||b.choice||c.hit==null)return null;
 const copy={...g,b:structuredClone(b)},sim=copy.b,parts=[];
 sim.preview=true;
 if(!play(copy,slot,j,(index,lost,hp,shield,raw,absorbed)=>{
   if(index===j)parts.push({raw,absorbed,lost})
 }))return null;
 const final=sim.foes[j];
 return {parts,blocked:parts.reduce((v,n)=>v+n.absorbed,0),loss:enemy.hp-final.hp,left:final.hp}
}
function play(g,i,j,onHit){
 const b=g.b,c=Cards[b?.hand[i]];
 if(g.phase!=="battle"||!c||b.choice||c.curse||cardCost(c,b,i)>b.energy||g.hp<=(c.pay||0)||has(g,"pact2")&&b.used>=6)return false;
 if(targeted(c,b)&&!(b.foes[j]?.hp>0))return false;
 const x=b.energy+(c.xPlus||0),area=hitsAll(c,b);
 const alive=b.foes.filter(f=>f.hp>0).length;
 const n=timesFor(c,b),previous=b.last,flow=b.flow>0;
 const extraDraw=(b.spentTurn?c.burnDraw||0:0)+(b.lost?c.lossDraw||0:0)+(b.attacks?c.comboDraw||0:0)+(previous==="攻击"?c.attackDraw||0:0)+(b.foes[j]?.mark?c.perMarkDraw||0:0);
 b.energy-=cardCost(c,b,i);removeHand(b,i);b.used++;
 if(c.block){
   const amount=cardBlock(c,b,b.foes[j]);
   b.block+=amount;
 }
 if(c.clash){b.str+=x;b.foes[j].vul+=x}
 const toBurn=[];
 if(c.purgeGuard)for(let k=b.hand.length-1;k>=0;k--)if(Cards[b.hand[k]].type!=="攻击")toBurn.unshift(removeHand(b,k));
 if(c.spikes)createSpike(b,c.spikes);
 if(c.scorch){
   if(b.hand.length>=10)b.discard.push("burn");
   else{movesFor(b.hand).push({deal:true});b.hand.push("burn")}
 }
 if(c.inkBlots&&!b.preview)for(let k=0;k<c.inkBlots;k++)b.draw.splice(rand(0,b.draw.length),0,"scar");
 if(c.randomBurn&&b.hand.length&&!b.preview)exhaust(g,removeHand(b,rand(0,b.hand.length-1)));
 for(const id of toBurn){exhaust(g,id);b.block+=cardBlock({block:c.purgeGuard},b)}
 checkLamp(b);
 if(c.type==="技能"){
   if(++b.skills===1)b.block+=b.watch+2*Number(has(g,"palm"));
   if(previous==="攻击")b.vigor+=b.phaseVigor;
   if(b.skills===3&&has(g,"kite"))b.dex++
 }
 if(c.vigor)gainVigor(g,c.vigor+(flow?c.flowVigor||0:0));
 if(flow&&c.flowEnergy)b.energy+=c.flowEnergy;
 if(c.store)b.nextStore=true;
 if(c.heal)heal(g,c.heal);
 b.foes.forEach((f,k)=>{
   if(f.hp<=0)return;
   if(c.type==="技能"&&b.turn>1)f.str+=f.rage;
   if(f.overheat===b.used)b.discard.push("burn");
   if(f.clock&&++f.ticks>=f.clock){f.ticks=0;f.str+=2}
   if(!area&&k!==j)return;
   if(c.hit!=null)for(let h=0;h<n&&f.hp>0;h++){
     const before=f.hp,shield=f.block,raw=cardHit(c,b,f);
     damage(f,raw);if(c.drain)heal(g,before-f.hp);f.shellReady=false;f.hitsTaken=(f.hitsTaken||0)+1;
     if(f.mark)f.mark--;
     f.poison+=(before>f.hp?b.venom:0)+(c.venomPerHit||0);
     onHit?.(k,before-f.hp,f.hp,f.block,raw,shield-f.block)
   }
   if(!f.hp)return;
   if(c.brewPoison)f.poison*=2;
   for(const key of bad)f[key]+=c[key]||0;
   if(c.mark)f.mark+=c.mark;
   if(c.tickPoison){const tick=Math.ceil(f.poison/2);f.hp=Math.max(0,f.hp-tick);f.windup=Math.max(0,f.windup-tick)}
 });
 let bonus=0;
 if(c.hit!=null){
   b.attacks++;b.block+=b.attackWard;
   if(n)b.vigor=0;gainVigor(g,c.after);
   if(n>1){
     if(b.glass){b.vigor+=3;b.glass=false}
     if(++b.multis===1)bonus+=b.reserve
   }
   if(b.attacks===1){b.vigor+=b.echo;if(has(g,"moon"))b.block+=2}
   if(!b.firstStrike&&has(g,"hookEye")){bonus+=2;b.firstStrike=true}
   if(b.attacks===2){b.energy+=b.march;if(has(g,"clapper"))b.vigor+=2}
   if(previous==="技能")b.block+=b.phaseGuard;
   if(isSpike(c.id)){if(b.spikeHeal)heal(g,b.spikeHeal);b.spikesPlayed++;if(++b.spikeCount%3===0&&has(g,"brass"))b.str++}
   if(b.attacks===3){if(has(g,"knot"))b.block+=4;if(has(g,"compass2"))b.str++}
 }
 for(const f of b.foes)if(f.hp>0){
   if(f.chorus&&c.type==="技能"&&b.skills===2)f.block+=f.chorus;
   if(f.scribe&&previous===c.type)f.block+=f.scribe
 }
 if(c.pay)loseLife(g,c.pay,true);
 if(c.retaliate)b.retaliate+=c.retaliate;
 for(const k of persistentEffects)if(c[k])b[k]+=c[k];
 if(b.used===4&&has(g,"stormglass"))b.energy++;
 if(c.power){
   if(!b.powers.length&&has(g,"harp"))b.energy++;
   if(has(g,"blackPearl")){bonus++;b.block+=3}
 }
 b.last=c.type;
 draw(b,(c.draw||0)+bonus+extraDraw+Number(has(g,"eye")&&b.used===3));
 checkLamp(b);
 if(c.power)b.powers.push(c.id);
 const recoverable=b.discard.length;
 if(c.exhaust)exhaust(g,c.id);else (c.power?b.out:b.discard).push(c.id);
 onKill(b,alive);
 if(!b.preview&&!finish(g)){
   if(c.recover&&recoverable)b.choice={kind:"recover",limit:recoverable,name:c.name};
   else if((c.burn||c.toss)&&b.hand.length){
     b.choice={kind:c.burn?"burn":"toss",left:Math.min(c.burn||c.toss,b.hand.length),name:c.name,afterDraw:c.afterBurnDraw||0}
   }else if(c.afterBurnDraw)draw(b,c.afterBurnDraw)
 }
 return true
}
function potionChoices(g,i){
 const p=g.pot[i],type=brewTypes[p];
 if(!type||g.phase!=="battle"||g.b.choice||g.b.hand.length>=10)return [];
 const cache=g.b.brews??={};
 return cache[p]??=sample(deckPool(g).flat().filter(id=>Cards[id].type===type),3)
}
function drink(g,i,j){
 if(g.phase!=="battle"||g.b.choice||!g.pot[i])return false;
 const b=g.b,p=g.pot[i];
 if(potions[p][3]&&!(b.foes[j]?.hp>0))return false;
 if(brewTypes[p]){
   const id=potionChoices(g,i)[j];
   if(!id)return false;
   delete b.brews[p];(b.gifts??=[])[b.hand.length]=true;
   movesFor(b.hand).push({deal:true});b.hand.push(id)
 }
 if(p==="burnBrew"){
   if(!b.hand.length)return false;
   b.choice={kind:"burn",left:Math.min(2,b.hand.length),name:potions[p][0],refill:true}
 }
 if(p==="starBrew")b.vigor+=7;
 if(p==="sparkBrew")b.thorn+=4;
 if(p==="echoBrew")b.foes.forEach(f=>{if(f.hp>0)f.mark+=5});
 if(p==="brewArmor")b.armor+=4;
 g.pot.splice(i,1);
 if(has(g,"buttonhole"))b.block+=6;
 if(p==="red")heal(g,15);
 if(p==="blue")b.block+=12;
 if(p==="gold")b.foes.forEach(f=>damage(f,10));
 if(p==="fury")b.str+=2;
 if(p==="dex")b.dex+=2;
 if(p==="mana")b.energy+=2;
 if(p==="draw")draw(b,3);
 if(p==="toxic")b.foes[j].poison+=8;
 if(p==="burst")damage(b.foes[j],20);
 if(p==="clear")bad.forEach(k=>b[k]=0);
 if(p==="smoke")b.foes.forEach(f=>f.weak+=3);
 if(p==="crack")b.foes.forEach(f=>f.vul+=3);
 checkLamp(b);finish(g);return true
}
// The renderer replays snapshots. Saving the completed turn is atomic even on reload.
function endTurn(g,emit=()=>{}){
 if(g.phase!=="battle"||g.b.choice)return;
 const b=g.b;
 const added={weak:0,vul:0,frail:0};
 let tide=0;
 const saved=[];
 for(const id of b.hand){
   if(retained(b,id)){saved.push(id);continue}
   if(id==="shiver")b.block=Math.max(0,b.block-4);
   if(id==="undertow")tide+=5;
   if(id==="lateBell")for(const f of b.foes)if(f.hp>0)f.str++;
   if(id==="brine"){loseLife(g,2);emit("scorch",-1,2)}
   if(id==="rustDebt"||id==="refrain"){
     const k=id==="rustDebt"?"frail":"weak";
     if(b.ward)b.ward--;else{b[k]+=2;added[k]+=2}
   }
   if(id==="scar"||id==="daze"){b.out.push(id);b.spent++;continue}
   if(id==="burn"){
     const hit=Math.max(0,2-b.block);b.block=Math.max(0,b.block-2);loseLife(g,hit);emit("scorch",-1,hit)
   }
   b.discard.push(id)
 }
 b.hand=saved;b.energy=0;
 if(finish(g))return;
 // Clear every expired shield before an ally can supply a new one.
 const planned=b.foes.map(f=>intent(b,f));
 for(const f of b.foes)f.block=tide;
 emit("begin");
 for(const [i,f] of b.foes.entries()){
   if(f.hp<=0)continue;
   if(f.poison){
     const amount=Math.min(f.hp,f.poison--);
     f.hp-=amount;f.windup=Math.max(0,f.windup-amount);emit("poison",i,amount);
     if(!f.hp)continue
   }
   const m=planned[i];
   let breached=false;
   f.windup=0;
   if(m.atk)for(let h=0;h<(m.times||1);h++){
     const absorbed=Math.min(m.damage,b.block);
     b.block-=absorbed;loseLife(g,m.damage-absorbed);
     if(m.damage>absorbed)breached=true;
     if(b.thorn+b.retaliate)damage(f,b.thorn+b.retaliate);
     b.block+=b.spite;checkLamp(b);
     emit("strike",i,m.damage-absorbed,absorbed,h);
     if(g.hp<=0||f.hp<=0)break
   }
   if(g.hp<=0)break;
   if(!f.hp)continue;
   let actions=[];
   if(f.bloom&&f.hitsTaken<2&&f.hp<f.max){
     const health=Math.min(f.max-f.hp,f.bloom);f.hp+=health;actions.push("繁花 +"+health)
   }
   if(f.pitch&&breached){
     for(let n=0;n<f.pitch;n++)b.discard.push("burn");
     actions.push("焦油 · 烫伤 ×"+f.pitch)
   }
   if(m.windup){f.windup=m.windup;actions.push("蓄力 "+m.windup)}
   if(m.cover){
     const ally=b.foes.filter(other=>other!==f&&other.hp>0).sort((a,z)=>a.hp/a.max-z.hp/z.max)[0]??f;
     ally.block+=m.cover;actions.push("守护"+ally.name+" +"+m.cover)
   }
   if(m.cleanse){f.cleansed=true;f.mark=f.poison=0;actions.push("净化")}
   if(m.rally){f.sang=true;for(const a of b.foes)if(a.hp>0)a.str+=m.rally;actions.push("全队力量 +"+m.rally)}
   if(m.block){f.block+=m.block;actions.push("格挡 +"+m.block)}
   if(m.str){f.str+=m.str;actions.push("力量 +"+m.str)}
   for(let k of bad)if(m[k]){
     if(b.ward){b.ward--;actions.push("已净化")}
     else{b[k]+=m[k];if(k!=="poison")added[k]+=m[k];actions.push(statuses[k][0]+" +"+m[k])}
   }
   if(m.junk){for(let n=0;n<m.junk;n++)b.discard.push("daze");actions.push("杂音 ×"+m.junk)}
   if(m.burn){for(let n=0;n<m.burn;n++)b.discard.push("burn");actions.push("烫伤 ×"+m.burn)}
   if(f.ritual){f.str+=f.ritual;actions.push("蓄势 +"+f.ritual)}
   if(f.molt&&f.hp<=f.max/2){
     f.block+=f.molt;f.str+=3;f.weak=f.vul=f.molt=0;actions.push("蜕变")
   }
   if(actions.length)emit("effect",i,actions.join("  "))
 }
 if(finish(g))return;
 for(let k of ["weak","vul","frail"]){
   if(b[k]>added[k])b[k]--;
   for(const f of b.foes)if(f[k])f[k]--
 }
 if(b.poison){
   const amount=Math.min(g.hp,b.poison--);
   loseLife(g,amount);emit("poison",-1,amount);
   if(finish(g))return
 }
 startTurn(g)
}
if(typeof module!=="undefined")module.exports={retained,targeted,hitsAll,tales,burdens,forecast,eventAct,brewTypes,potionChoices,claimReward,cardCost,monsters,regionName,bossPlan,currentBoss,bossPools,takeHandMoves,pools,chooseHand,timesFor,updateBattle,rewardCards,rollRank,odds,events,heroes,relicRank,makeShop,statuses,addCard,newRun,makeMap,enter,canEnter,Cards,play,endTurn,intent,drink,heal,gain,chooseEvent,rooms,relics,levels,slots,price,removalPrice,modify,camp,buy,cardHit,cardBlock,takeCard,nextAct,battleStart,potions,offer,has,upgradable,removable};
