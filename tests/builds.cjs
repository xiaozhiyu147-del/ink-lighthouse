const assert=require("node:assert/strict");
const {newRun,enter,Cards,play,chooseHand,endTurn,cardHit,battleStart,pools,updateBattle}=require("../engine.js");
function setup(hand,hero="keeper"){
 const g=newRun(0,hero,true);enter(g,0);
 const b=g.b,f=b.foes[0];f.max=f.hp=500;b.hand=hand.slice();b.energy=12;
 function cast(id){assert(play(g,b.hand.indexOf(id),0),id)}
 return {g,b,f,cast}
}
const star=hand=>setup(hand,"stargazer");
{
 const {b,cast,f}=setup(["guard","gate","bash"]);
 cast("guard");cast("gate");assert.equal(b.block,16);cast("bash");assert.equal(f.hp,480)
}
{
 const {b,cast,f}=setup(["toothed","rivets","siege"]);
 cast("toothed");cast("rivets");cast("spike");cast("siege");
 assert.equal(f.hp,500-6-7-8);assert.equal(b.spikeCount,1)
}
{
 const {g,b,cast,f}=setup(["bell","foundry","temper","burn"]);
 cast("bell");cast("foundry");cast("temper");assert.equal(b.choice.kind,"burn");
 assert(!play(g,0,0));chooseHand(g,b.hand.indexOf("burn"));
 assert.equal(f.hp,496);assert.equal(b.block,10);assert(b.out.includes("burn"))
}
{
 const {g,b,cast,f}=setup(["hotBlood","redEdge","grudge","goad"]);
 cast("hotBlood");cast("redEdge");assert.equal(g.hp,78);assert.equal(b.str,2);
 cast("grudge");assert.equal(f.hp,500-16-13);
 g.hp=2;const energy=b.energy;assert.equal(play(g,0,0),false);assert.equal(b.energy,energy)
}
{
 const {g,b,cast,f}=setup(["drum","twin","chopper"]);cast("drum");cast("twin");cast("chopper");
 assert.equal(f.hp,468);endTurn(g);assert.equal(b.str,2)
}
{
 const {g,b,f,cast}=setup(["barbs","backlash"]);f.moves=[{atk:3,times:3}];
 cast("backlash");cast("barbs");endTurn(g);assert.equal(g.hp,80);assert.equal(f.hp,482);assert.equal(b.retaliate,0)
}
{
 const {cast,f}=setup(["rush","hook"]);cast("rush");cast("hook");assert.equal(f.hp,472)
}
{
 const {g,b,cast,f}=star(["stars","shine","pin"]);cast("stars");cast("shine");assert.equal(f.hp,476);assert.equal(b.vigor,0);
 b.vigor=3;endTurn(g);assert.equal(b.vigor,4);assert.equal(b.hand.length,5);assert(!b.hand.includes("pin"));
 assert(b.discard.includes("pin"));assert(!("hold" in b));assert.equal(b.last,"")
}
{
 const {b,cast,f}=star(["trace","shine"]);cast("trace");assert.equal(f.mark,3);cast("shine");assert.equal(f.hp,482);assert.equal(f.mark,0)
}
{
 const {cast,f}=star(["toxin","steep","bite"]);cast("toxin");cast("steep");assert.equal(f.poison,16);
 cast("bite");assert.equal(f.hp,472);assert.equal(f.poison,20)
}
{
 const {g,b,f,cast}=star(["orrery","squall","flick","post","skimmer"]);cast("orrery");cast("squall");cast("flick");
 const en=b.energy;
 assert.equal(b.choice.kind,"toss");assert(chooseHand(g,b.hand.indexOf("post")));
 assert.equal(b.vigor,6);assert.equal(b.energy,en+1);assert.equal(f.hp,495);
 endTurn(g);assert.equal(b.hand.length,5);assert.equal(b.tossed,0);assert.equal(f.hp,495)
}
{
 const {b,cast,f}=star(["ice","pendant","promise"]);assert.equal(b.flow,0);
 cast("ice");cast("pendant");cast("promise");assert.equal(b.block,19);assert.equal(f.hp,485)
}
{
 const {b,cast,f}=star(["axis","guard","trail","balance"]);cast("axis");cast("guard");cast("trail");
 assert.equal(f.hp,483);assert.equal(b.block,11);cast("balance");assert.equal(b.flow,2)
}
{
 const {g,b,cast}=star(["echo","night","clock","guard","shine"]);
 g.relic.push("moon");cast("echo");cast("night");cast("clock");cast("guard");cast("shine");
 assert.deepEqual([b.block,b.flow,b.vigor],[14,1,2]);
 b.hold=0;delete b.multis;delete b.powers;delete b.flow;
 updateBattle(b);assert.equal(b.flow,0);assert(!("hold" in b));assert.equal(b.powers.length,3)
}
for(const hero of ["keeper","stargazer"]){
 const list=pools[hero].flat();assert.equal(list.length,new Set(list).size);
 for(const id of [...list,...pools.neutral.flat()]){
  const {name,id:key,...regular}=Cards[id],{name:n,id:k,...upgrade}=Cards[id+"+"];
  assert.notDeepEqual(regular,upgrade,id);
  for(const c of [Cards[id],Cards[id+"+"]]){
   const {g,b,cast}=setup([c.id,"cut","guard","cut","guard"],hero);
   cast(c.id);while(b.choice)chooseHand(g,0);
   endTurn(g);assert.equal(b.turn,2,c.id);
   if(c.power){assert(b.powers.includes(c.id));battleStart(g);assert.deepEqual(g.b.powers,[])}
  }
 }
}
console.log("13 archetypes, 159 reward / shop cards, upgrades, active powers and save migration OK");