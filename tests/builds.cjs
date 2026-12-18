const assert=require("node:assert/strict");
const {newRun,enter,Cards,forecast,targeted,play,chooseHand,endTurn,cardHit,battleStart,pools,updateBattle}=require("../engine.js");
function setup(hand,hero="keeper"){
 const g=newRun(0,hero,true);enter(g,0);
 const b=g.b,f=b.foes[0];f.max=f.hp=500;b.hand=hand.slice();b.energy=12;
 function cast(id){assert(play(g,b.hand.indexOf(id),0),id)}
 return {g,b,f,cast}
}
const star=hand=>setup(hand,"stargazer");
for(const plus of ["","+"]){
 const {g,b,f,cast}=star(["toxin","steep","bite"].map(id=>id+plus));
 b.energy=3;f.moves=[{block:0}];
 cast("toxin"+plus);assert.equal(f.poison,plus?7:5);
 assert(targeted(Cards["steep"+plus],b));
 cast("steep"+plus);assert.equal(f.poison,plus?14:10);assert(b.out.includes("steep"+plus));
 assert.equal(b.energy,plus?2:1);
 f.block=20;
 const tick=plus?9:6,stacks=plus?17:12;
 assert.equal(forecast(g,0,0).loss,tick);
 cast("bite"+plus);assert.deepEqual([f.hp,f.poison],[500-tick,stacks]);
 endTurn(g);assert.deepEqual([f.hp,f.poison],[500-tick-stacks,stacks-1])
}
for(const plus of ["","+"]){
 const {g,b,f,cast}=star(["pest"+plus,"shine","fog"+plus]);
 cast("pest"+plus);assert.equal(f.poison,0);
 f.block=3;cast("shine");assert.equal(f.poison,2);
 cast("fog"+plus);assert.equal(f.poison,2);endTurn(g);
 assert.equal(f.poison,plus?4:3)
}
{
 const {b,f,cast}=star(["steep","web","venomArrow"]);
 cast("steep");assert.equal(f.poison,0);f.poison=5;
 cast("web");assert.equal(b.block,9);assert.equal(f.poison,6);
 cast("venomArrow");assert.equal(f.hp,488)
}
{
 const {b,cast,f}=setup(["guard","gate","bash"]);
 cast("guard");cast("gate");assert.equal(b.block,11);cast("bash");assert.equal(f.hp,484);
 assert.deepEqual(b.hand,["spike"])
}
{
 const {b,cast,f}=setup(["toothed","rivets","siege"]);
 cast("toothed");cast("rivets");cast("spike");cast("siege");
 assert.equal(f.hp,500-4-7-8);assert.equal(b.spikeCount,1)
}
{
 const {g,b,f,cast}=star(["orrery","squall","flick","post","skimmer"]);cast("orrery");cast("squall");cast("flick");
 const en=b.energy;
 assert.equal(b.choice.kind,"toss");assert(chooseHand(g,b.hand.indexOf("post")));
 assert.equal(b.vigor,5);assert.equal(b.energy,en+1);assert.equal(f.hp,496);
 endTurn(g);assert.equal(b.hand.length,5);assert.equal(b.tossed,0);assert.equal(f.hp,496)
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
 assert.deepEqual([b.block,b.flow,b.vigor],[13,1,2]);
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