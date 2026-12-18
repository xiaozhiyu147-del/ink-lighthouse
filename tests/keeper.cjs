const assert=require("node:assert/strict");
const {newRun,enter,play,endTurn,drink,Cards,intent,removalPrice,chooseHand,battleStart,relics}=require("../engine.js");
function start(...ids){
 const g=newRun(0,"keeper",true);enter(g,0);
 const b=g.b,f=b.foes[0];f.max=f.hp=500;f.moves=[{block:0}];
 b.hand=ids;
 const cast=id=>assert(play(g,b.hand.indexOf(id),0),id);
 return {g,b,f,cast}
}
{
 const {g,b,cast}=start("guard","guard","guard");
 cast("guard");assert.equal(b.made,0);cast("guard");cast("guard");
 assert.deepEqual(b.hand,["spike"]);endTurn(g);
 b.hand=["iron+","guard"];cast("iron+");cast("guard");assert.equal(b.made,3)
}
{
 const {b,f,cast}=start("bell","foundry+");
 const other=structuredClone(f);b.foes.push(other);
 cast("bell");cast("foundry+");
 assert.deepEqual([b.block,b.made,b.hand.length],[15,5,5]);
 cast("spike");assert.deepEqual([f.hp,other.hp],[495,495]);assert(b.out.includes("spike"))
}
{
 const {g,b,f,cast}=start("poker","roar+","spike","spike","spike");
 cast("poker");cast("spike");cast("spike");assert.equal(f.hp,486);
 endTurn(g);assert(b.hand.includes("spike")&&b.hand.includes("roar+"));
 cast("spike");assert.equal(f.hp,475)
}
for(const [id,block,reflect] of [["brace",8,2],["brace+",9,4]]){
 const {g,b,f,cast}=start(id);f.moves=[{atk:3,times:2}];
 cast(id);
 assert.deepEqual([b.energy,b.block,b.spent,b.out,b.discard],[3,block,1,[id],[]]);
 endTurn(g);
 assert.equal(f.hp,500-2*reflect);
 assert.equal(b.retaliate,0)
}
for(const energy of [0,3]){
 const {b,f,cast}=start("crossGuard+");b.energy=energy;cast("crossGuard+");
 assert.deepEqual([b.energy,b.str,f.vul],[0,energy+1,energy+1]);
 const t=start("backlash+");t.b.energy=energy;t.b.foes.push(structuredClone(t.f));
 t.cast("backlash+");assert.equal(t.b.energy,0);assert(t.b.foes.every(x=>x.hp===500-energy*9))
}
{
 const {g,b,cast}=start("hotBlood","ironHeart","roar");
 cast("hotBlood");cast("ironHeart");cast("roar");assert.equal(b.str,1);
 endTurn(g);assert.equal(b.block,3)
}
{
 const {b,cast}=start("rage","guard","cut","burn");
 cast("rage");assert.deepEqual(b.hand,["cut","spike"]);assert.equal(b.block,10);assert.equal(b.spent,2)
}
{
 const {g,b,cast}=start("rush");b.discard=["guard","cut+"];
 cast("rush");assert(!chooseHand(g,2));assert(chooseHand(g,1));assert.equal(b.draw.at(-1),"cut+")
}
{
 assert.deepEqual(Object.keys(Cards).filter(id=>Cards[id].ward),["clean","clean+"]);
 assert.deepEqual(Object.keys(relics).filter(id=>relics[id][1].includes("净化")),["water"]);
 const {g,b,f,cast}=start("clean");cast("clean");assert(b.out.includes("clean"));
 f.moves=[{weak:2,vul:2}];endTurn(g);assert.equal(b.ward,0);assert.equal(b.weak+b.vul,2);
 g.pot=["clear"];b.frail=b.poison=2;assert(drink(g,0,0));
 assert.equal(b.weak+b.vul+b.frail+b.poison+b.ward,0);
 g.relic.push("water");battleStart(g);assert.equal(g.b.ward,1)
}
{
 const {g,b,f}=start();f.name="潮汐祭司";f.moves=[{},{},{atk:2}];b.turn=3;f.mark=3;
 assert(intent(b,f).cleanse);endTurn(g);assert.equal(f.mark,0);
 b.turn=6;f.mark=2;assert.equal(intent(b,f).atk,2);
 f.moves=[{cover:5}];assert(intent(b,f).atk>0)
}
{
 const {g,b,f}=start();f.hp=f.poison=1;
 const guard={...f,hp:20,poison:0,name:"护卫",moves:[{cover:5}]};b.foes.push(guard);
 assert.equal(intent(b,guard).cover,5);endTurn(g);
 assert.equal(guard.block,5);assert(intent(b,guard).atk>0)
}
{
 const {g,b,f}=start();f.name="甲板炮兵";f.moves=[{burn:1}];
 assert.equal(intent(b,f).burn,1);f.hitsTaken=2;assert.equal(intent(b,f).block,5);
 f.moves=[{poison:2}];b.foes.push({...f,name:"瘴气蝠",moves:[{atk:1,times:2}]});
 endTurn(g);assert.equal(b.poison,1)
}
for(const a of [0,15,16,20]){
 const g=newRun(a);assert.deepEqual([0,1,2].map(i=>{g.removals=i;return removalPrice(g)}),a<16?[50,75,100]:[75,105,135])
}
console.log("Keeper, X costs, limited cleanse, enemy decisions and removal prices passed");
