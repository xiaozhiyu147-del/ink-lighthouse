const assert=require('node:assert/strict');
const {newRun,enter,play,drink,endTurn,battleStart,offer,modify,has}=require('../engine.js');
function setup(){
 const g=newRun(0,'stargazer',true);
 assert.deepEqual(g.deck.slice().sort(),['cut','cut','cut','cut','guard','guard','guard','guard','shine','stars']);
 assert.deepEqual(g.relic,['orbit']);
 for(const k of ['orbit','lamp'])assert(!offer(g,100).includes(k));
 enter(g,0);return g
}
for(const enhanced of [false,true]){
 const g=setup(),b=g.b;
 if(enhanced){g.phase='upgrade';modify(g,2);g.phase='upgrade';modify(g,3);g.fights=0;g.bag=null;battleStart(g)}
 const a=g.b;
 a.foes[0].hp=a.foes[0].max=60;
 assert.deepEqual([a.vigor,a.block,a.energy],[1,1,3]);
 assert(play(g,2));assert.deepEqual([a.vigor,a.block,a.energy],enhanced?[9,6,2]:[6,4,2]);
 assert.equal(play(g,2,999),false);assert.equal(a.vigor,enhanced?9:6);
 const hits=[];play(g,2,0,(_,v)=>hits.push(v));
 assert.deepEqual(hits,enhanced?[11,11,11,11]:[8,8,8]);
 assert.equal(a.vigor,0);
 assert(play(g,0,0));assert.equal(a.foes[0].hp,enhanced?10:30);
 endTurn(g);assert.deepEqual([a.energy,a.block,a.vigor],[3,1,1])
}
{
 const g=setup(),b=g.b;
 play(g,2);play(g,1);play(g,2);
 endTurn(g);
 assert.deepEqual([g.hp,b.vigor,b.block],[80,7,1]);
 g.pot=['gold'];drink(g,0);assert.equal(b.vigor,7);
 play(g,0,0);assert.equal(b.foes[0].hp,13);
 assert.equal(b.vigor,0);
 battleStart(g);assert.equal(g.b.vigor,1)
}
{
 const g=setup(),b=g.b;
 b.hand=['swirl'];b.foes.push(structuredClone(b.foes[0]));play(g,0);
 assert.deepEqual(b.foes.map(x=>x.hp),[26,26]);
 assert.equal(b.vigor,0)
}
for(const [id,total] of [['shine',21],['shine+',28]]){
 const g=setup(),b=g.b;
 b.vigor=5;b.hand=[id];
 assert(play(g,0,0));
 assert.equal(b.foes[0].hp,36-total);
 assert.equal(b.vigor,0)
}
for(const hero of ['keeper','stargazer']){
 const r=newRun(0,hero,true);enter(r,0);r.hp=60;r.b.foes[0].hp=2;
 play(r,0,0);assert.equal(r.phase,'loot');assert.equal(r.hp,has(r,'lamp')?66:60);
 assert(!r.loot.cards.some(k=>/stars|shine/.test(k)))
}
console.log('Star combat checks passed')


