const assert=require("node:assert/strict");
const {newRun,enter,chooseHand,play,updateBattle,makeShop,events,eventAct,forecast,relics,relicRank,Cards,potions,brewTypes,potionChoices,drink,cardCost,endTurn,claimReward,takeCard}=require("../engine.js");

function setup(hero="stargazer"){
 const g=newRun(0,hero,true);
 enter(g,0);
 const f=g.b.foes[0];
 f.hp=f.max=200;f.moves=[{block:0}];
 return g
}

{
 let g=setup();
 const b=g.b;
 b.hand=["riffle","skimmer","aim","post","guard"];
 b.draw=Array(12).fill("cut");b.archive=1;b.drizzle=5;
 assert(play(g,0,0));
 assert(chooseHand(g,0));
 assert.deepEqual(b.choice.pending,["skimmer"]);
 assert.deepEqual([b.tossed,b.flow,b.energy,b.foes[0].hp,b.hand.length],[0,4,2,200,7]);
 assert(!b.discard.includes("skimmer"));
 g=JSON.parse(JSON.stringify(g));updateBattle(g.b);
 assert(chooseHand(g,0));
 const next=g.b;
 assert.deepEqual([next.tossed,next.flow,next.energy,next.foes[0].hp,next.hand.length],[2,6,4,190,8]);
 assert.deepEqual(next.discard.slice(-2),["skimmer","aim"]);
 assert.equal(next.choice,null)
}

for(const id of ["cut","shine","bash"]){
 for(let i=0;i<2;i++){
   const g=setup(),b=g.b;
   b.foes.push(structuredClone(b.foes[0]));
   b.foes[0].block=4;b.foes[1].vul=1;b.foes[1].mark=5;
   b.block=9;b.hand=[id];
   const before=structuredClone(g);
   const pred=forecast(g,0,i);
   assert.deepEqual(g,before);
   assert(play(g,0,i));
   assert.equal(pred.loss,200-b.foes[i].hp);
   assert.equal(pred.blocked,before.b.foes[i].block-b.foes[i].block)
 }
}

for(const hero of ["keeper","stargazer"]){
 for(const [p,type] of Object.entries(brewTypes)){
   const g=setup(hero);g.pot=[p];
   const b=g.b;
   const choices=potionChoices(g,0);
   assert.equal(new Set(choices).size,3);
   assert.deepEqual(potionChoices(g,0),choices);
   assert(choices.every(id=>Cards[id].type===type));
   const id=choices[1];
   b.hand=[id];
   const initial=cardCost(Cards[id],b,0);
   assert(drink(g,0,1));assert.deepEqual(b.hand,[id,id]);
   assert.equal(cardCost(Cards[id],b,0),initial);
   assert.equal(cardCost(Cards[id],b,1),0);
   assert.equal(g.pot.length,0);
   endTurn(g);assert.deepEqual(g.b.gifts,[])
 }
 const g=setup(hero);
 for(let n=0;n<500;n++){
   const r=makeShop(g).relics;
   assert.equal(r.length,3);
   assert(!r.some(({id})=>["coin","sale","purse"].includes(id)))
 }
}
for(const order of [[0,"potion"],["potion",0],["potion"],[0],[]]){
 const g=setup();
 g.phase="loot";g.loot={cards:["bash","cut"],p:"skillBrew"};
 for(const key of order)assert(claimReward(g,key));
 if(order.includes(0))assert(!claimReward(g,1));
 takeCard(g,-1);
 assert.equal(g.phase,"map");
 assert.equal(g.pot.length,+order.includes("potion"));
 assert.equal(g.deck.length,10+order.includes(0))
}
const ranks=Object.keys(relics).map(relicRank);
assert.deepEqual([-1,0,1,2,4].map(r=>ranks.filter(n=>n===r).length),[2,21,24,16,16]);
assert.equal(Object.keys(potions).length,20);
const scenes=events(setup()).map((_,i)=>eventAct(i));
assert.deepEqual([0,1,2,3].map(a=>scenes.filter(n=>n===a).length),[3,8,8,8]);
console.log("Batched discard and restore, target previews, brews, 1000 shops, reward ordering and catalog counts passed");
