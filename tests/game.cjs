const assert=require("node:assert/strict");
const {takeHandMoves,pools,chooseHand,rewardCards,rollRank,odds,events,heroes,relicRank,makeShop,statuses,addCard,newRun,makeMap,enter,canEnter,Cards,play,endTurn,intent,drink,heal,gain,chooseEvent,rooms,relics,levels,slots,price,removalPrice,modify,camp,buy,cardHit,cardBlock,takeCard,nextAct,battleStart,potions,offer,has,upgradable,removable}=require('../engine.js');
const traverse=new Function("engine","const {"+Object.keys(require('../engine.js')).join(",")+"}=engine;"+require("node:fs").readFileSync(__dirname+'/run.js','utf8')+";return traverse")(require('../engine.js'));
for(let a=0;a<=20;a++){
 let g=newRun(a);assert.equal(slots(g),a>=11?2:3);
 for(let run=0;run<35;run++){
   const map=makeMap(a);
   assert(map[8].every(p=>p.type==="chest")&&map[14].every(p=>p.type==="rest")&&map[15][0].type==="boss");
   for(let i=0;i<15;i++){
     let row=map[i],next=map[i+1];
     assert(row.every(n=>n.to.length&&n.to.every(k=>next[k])));
     for(const p of row)if(["elite","shop","rest"].includes(p.type))assert(p.to.every(j=>next[j].type!==p.type));
     assert(next.every((p,j)=>row.some(x=>x.to.includes(j))));
   }
 }
 enter(g,0);assert.equal(g.b.energy,3);assert.equal(g.b.hand.length,5)
}

function checkNumbers(o){for(const v of Object.values(o))if(typeof v==='number')assert(Number.isFinite(v));else if(v&&typeof v==='object')checkNumbers(v)}
const start=(hero="keeper",a=0)=>{let g=newRun(a,hero,true);enter(g,0);return g};
{
 const g=start();play(g,0,0);play(g,0,0);assert.equal(g.b.block,5);assert.equal(g.b.foes[0].hp,30);endTurn(g);assert.deepEqual([g.hp,g.b.turn,g.b.energy,g.b.block],[77,2,3,0])
}
for(const id in Cards){
 let r=start();r.b.hand=[id];assert.equal(play(r,0,0),!Cards[id].curse);while(r.b.choice)assert(chooseHand(r,0));endTurn(r);checkNumbers(r)
}
for(const id in potions){
 let r=start();r.pot=[id];assert(drink(r,0,0));assert.equal(r.pot.length,0)
}
{
 const g=start(),b=g.b;
 assert.equal(takeHandMoves(b.hand).filter(m=>m.deal).length,5);
 play(g,1);play(g,2);assert.equal(b.block,10);assert.equal(b.hand.filter(k=>k==="spike").length,1);
 b.hand[0]="coal";play(g,0);assert.equal(b.hand.at(-1),"spike");
 assert(takeHandMoves(b.hand).at(-1).forge);
 play(g,2,0);assert.equal(b.foes[0].hp,32);assert.equal(b.spent,1);
 endTurn(g);assert.equal(b.spikesPlayed,0)
}
{
 const g=start('stargazer'),b=g.b;play(g,0,0);
 endTurn(g);assert.deepEqual(b.hand,["cut","guard","cut","guard","cut"]);
 const moves=takeHandMoves(b.hand);assert(moves.every(m=>m.deal));
 g.pot=["draw","draw"];drink(g,0);assert.equal(b.hand.length,8);assert(takeHandMoves(b.hand)[5].reshuffle);
 drink(g,0);assert.equal(b.hand.length,10);assert.equal(takeHandMoves(b.hand).filter(m=>m.deal).length,2)
}
{
 const g=newRun(),random=Math.random;
 try{
   assert.deepEqual(odds(g,'fight'),[0,37]);assert.deepEqual(odds(g,'elite'),[5,40]);
   Math.random=()=>.99;
   for(let i=0;i<7;i++)assert.equal(rollRank(g,'fight'),0);
   assert.deepEqual(odds(g,'fight'),[5,37]);assert.deepEqual(odds(g,'elite'),[12,40]);
   Math.random=()=>.36;assert.equal(rollRank(g,'fight'),1);assert.equal(g.offset,2);
   Math.random=()=>.01;assert.equal(rollRank(g,'shop'),2);assert.equal(g.offset,2);assert.equal(rollRank(g,'fight'),2);assert.equal(g.offset,-5);
   g.act=2;Math.random=()=>.2;assert(rewardCards(g,false,false).every(k=>k.endsWith("+")));
   g.a=12;assert(rewardCards(g,false,false).every(k=>!k.endsWith("+")));
 }finally{Math.random=random}
}
for(const hero of Object.keys(heroes)){
 assert.deepEqual(pools[hero].map(row=>row.length),hero==="keeper"?[20,36,16]:[19,33,19]);
 const g=newRun(0,hero);
 for(let n=0;n<500;n++){
   const offers=rewardCards(g,n%2,n%4===3);
   assert.equal(new Set(offers.map(k=>k.replace("+",""))).size,3);assert(offers.every(k=>Cards[k].who===hero));
   if(n%4===3)assert(offers.every(k=>Cards[k].rank===2));
   const shop=makeShop(g);assert(shop.relics.every(item=>!['purse','coin','sale'].includes(item.id)));assert.equal(shop.cards.length,7);assert.equal(shop.cards.filter(c=>c.sale).length,1);
   assert(shop.cards.every((c,i)=>Cards[c.id].who===(i<5?hero:"neutral")));
 }
 const wrong=hero==="keeper"?["glass","moon","lens"]:["tongs","liner","brass"];
 assert(offer(g,100).every(k=>!wrong.includes(k)));
 for(let i=0;i<events(g).length;i++){
   for(let j=0;j<events(g)[i][2].length;j++){
     let z=newRun(15,hero);z.phase=z.room="event";z.event=i;z.hp-=15;z.pot=["red"];z.deck.push("cut+","debt");
     chooseEvent(z,j);assert.notEqual(z.phase,"event");
     if(["copy","change","upgrade","remove"].includes(z.phase)){modify(z,0);assert.equal(z.phase,"map")}
     if(z.phase==="draft")assert(z.choices.every(k=>Cards[k].who===hero));
   }
 }
}
for(const a of [0,20]){
 for(const act of [1,2,3]){
   const g=newRun(a);g.room="fight";g.act=act;
   for(const ids of [[0,1,2,7,8],[3,4,5,6,9,10,11]]){
     const names=new Set();
     for(const k of ids){
       g.fights=ids.length===5?0:4;g.bag=[k];battleStart(g);
       names.add(g.b.foes.map(f=>f.name).join(','));
       for(let t=0;t<6;t++){g.hp=200;endTurn(g);checkNumbers(g.b)}
     }
     assert.equal(names.size,ids.length)
   }
   g.bag=null;g.fights=4;
   for(let n=0;n<4;n++){
     const packs=new Set();for(let i=0;i<7;i++){battleStart(g);packs.add(g.lastPack)}
     assert.equal(packs.size,7)
   }
 }
}
{
 const g=start();g.bossPlan=[0,0,0,3];g.room='fight';g.fights=4;g.bag=[10];battleStart(g);endTurn(g);assert.equal(g.b.foes[1].block,7);
 g.fights=4;g.bag=[9];battleStart(g);endTurn(g);
 const b=g.b,f=b.foes[0];assert.equal(f.windup,12);assert.equal(intent(b,f).damage,19);
 b.hand=['cut+','cut+','cut'];play(g,0,0);assert.equal(f.windup,12);play(g,0,0);assert.equal(f.windup,4);play(g,0,0);assert.equal(f.windup,0);assert.equal(intent(b,f).damage,9)
}
for(const a of [0,19]){
 const g=newRun(a);g.act=3;g.bossPlan=[0,0,0,3];g.room="boss";battleStart(g);
 const b=g.b,n=a===19?4:5;assert.equal(b.foes[0].overheat,n);
 b.hand=Array(n+1).fill("glide");while(b.hand.length)assert(play(g,0,0));
 assert.equal(b.discard.filter(k=>k==="burn").length,1)
}
assert.equal(newRun(20).max,75);assert.equal(newRun(20,'stargazer').max,76);
assert.equal(Object.keys(relics).length,79);
console.log('Map, card, draw, status, relic, shop, event and encounter checks passed');
for(const hero of ['keeper','stargazer'])for(const a of [0,1,5,10,15,20]){
 let counts={},first=-1;
 for(let seed=0;seed<Number(process.env.RUNS||200);seed++){
   const r=traverse(a,seed,hero);const k=r.phase==="won"?"win":r.second?"double":r.act;
   if(k==='win'&&first<0)first=seed;
   counts[k]=(counts[k]||0)+1
 }
 console.log(hero,a,counts,'winning seed',first)
}