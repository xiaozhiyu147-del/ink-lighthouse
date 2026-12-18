const assert=require("node:assert/strict");
const {newRun,enter,play,endTurn,chooseHand,Cards,cardCost,battleStart}=require("../engine.js");
function setup(hand,hero="stargazer"){
 const g=newRun(0,hero,true);enter(g,0);
 const b=g.b,f=b.foes[0];f.hp=f.max=500;f.moves=[{block:0}];
 if(hand)b.hand=hand.slice();
 function use(id){assert(play(g,b.hand.indexOf(id),0),id)}
 function drop(id){assert(chooseHand(g,b.hand.indexOf(id)),id)}
 return {g,b,f,use,drop}
}
for(const hero of ["stargazer","keeper"]){
 const {g,b}=setup(null,hero);
 assert.equal(b.hand.length,5);assert.equal(b.energy,3);
 const original=b.hand.slice(),next=b.draw.slice().reverse();
 b.energy=6;endTurn(g);
 assert.deepEqual(b.discard,original);assert.deepEqual(b.hand,next);assert.equal(b.energy,3);
 let beforeShuffle;
 endTurn(g,kind=>{if(kind==="begin")beforeShuffle=b.discard.slice()});
 assert.equal(beforeShuffle.length,10);assert.deepEqual(beforeShuffle,[...original,...next]);
 assert.equal(b.draw.length,5);assert.equal(b.hand.length,5);assert.equal(b.discard.length,0)
}
{
 const first=["aim","mist","ring","toxin","post","skimmer","coal","spark","barbs"];
 const {g,b,f}=setup(first);
 b.archive=3;b.drizzle=5;
 endTurn(g);
 assert.deepEqual(b.discard,first);assert.deepEqual([b.energy,b.vigor,b.block,b.hand.length,b.flow,b.tossed,f.hp,f.poison,f.mark,b.thorn],[3,2,1,5,0,0,500,0,0,0]);
}
{
 const {b,use,drop}=setup(["chart","aim","needle","moon","guard"]);
 const hp=b.foes[0].hp;
 use("chart");assert(b.choice);assert.equal(b.energy,2);drop("aim");assert.equal(b.energy,3);
 assert.equal(cardCost(Cards.needle,b),0);assert.equal(cardCost(Cards.moon,b),0);
 b.energy=0;use("needle");use("moon");assert.equal(b.energy,0);
 assert.equal(b.foes[0].hp,hp-11);assert.equal(b.block,9)
}
{
 const {b,use,drop,f,g}=setup(["riffle","ring","toxin","bow","needle"]);
 use("riffle");drop("ring");drop("toxin");assert.deepEqual([b.tossed,f.mark,f.poison],[2,3,3]);use("bow");
 assert.equal(f.hp,500-18-3-1);endTurn(g);assert.equal(cardCost(Cards.needle,b),1)
}
{
 const {g,b,use,drop}=setup(["flick","guard","cut"]);use("flick");const stats=[b.energy,b.vigor,b.block,b.flow];
 drop("guard");assert.deepEqual([b.energy,b.vigor,b.block,b.flow],stats);assert.equal(b.tossed,1);
 endTurn(g);assert.equal(b.tossed,0)
}
{
 const {b,use,drop}=setup(["flick","mist","guard"]);
 use("flick");drop("mist");assert.equal(b.block,7)
}
{
 const {b,use,drop}=setup(["flick","skimmer","guard"]);
 use("flick");drop("skimmer");assert.equal(b.flow,4)
}
{
 const {g,b,use,drop}=setup(["temper+","coal","poker","bank","guard"],"keeper");
 use("temper+");drop("coal");assert.equal(b.energy,2);assert(!b.hand.includes("spike"));
 use("poker");use("bank");assert.equal(b.energy,0);assert(b.hand.includes("spike"));
 endTurn(g);assert.equal(cardCost(Cards.bank,b),1);assert(b.hand.includes("spike"))
}
{
 const {b,use}=setup(["temper","barbs"],"keeper");
 use("temper");assert(!b.choice);assert(b.out.includes("barbs"));assert.equal(b.block,7)
}
{
 const {b,f,use}=setup(["rivets","follow","guard"],"keeper");
 use("rivets");assert.equal(cardCost(Cards.follow,b),1);use("spike");use("follow");assert.equal(f.hp,479);assert.equal(b.energy,1)
}
{
 const {b,use}=setup(["redEdge","ironHeart","grudge"],"keeper");
 use("redEdge");use("ironHeart");use("grudge");assert.deepEqual([b.energy,b.block,b.flow],[0,0,0])
}
{
 const {g,b,use}=setup(["guard","guard","guard"],"keeper");
 use("guard");use("guard");use("guard");assert.equal(b.block,15);assert.deepEqual(b.hand,["spike"]);
 g.relic.push("liner");battleStart(g);assert.equal(g.b.hand.at(-1),"spike")
}
console.log("Pass: normal draw and energy, discard vs reshuffle, no implicit hero perks, active discard and exhaust combos");