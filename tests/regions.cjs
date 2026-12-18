const assert=require('node:assert/strict');
const {monsters,regionName,bossPlan,currentBoss,newRun,battleStart,play,intent,endTurn}=require('../engine.js');
let previous=[];
for(let n=0;n<300;n++){
 const plan=bossPlan(previous);
 assert(plan.slice(0,3).every((v,i)=>v>=0&&v<3&&v!==previous[i]));
 assert(plan[2]!==plan[3]&&plan[3]<=3);
 previous=plan;
}
for(let a=0;a<=20;a++){
 const seenArt=new Set(),names=new Set(),places=new Set();
 for(let act=1;act<=3;act++){
   for(let slot=0;slot<=2;slot++){
     let g=newRun(a);g.act=act;g.bossPlan=[slot,slot,slot,3];g.room='boss';
     battleStart(g);
     assert.equal(g.b.foes[0].name,currentBoss(g)[0]);
     assert.equal(g.b.foes[0].art,currentBoss(g)[1]);
     assert(g.b.foes[0].hp>100);
     if(act===3){
       for(let other=0;other<=3;other++)if(other!==slot){
         g.second=true;g.bossPlan[3]=other;
         assert.notEqual(monsters(g)[0].name,currentBoss(g,false)[0]);
         assert.equal(monsters(g)[0].name,currentBoss(g,true)[0])
       }
       if(slot)continue
     }
     const local=new Set();
     assert(!places.has(regionName(g)));places.add(regionName(g));
     for(let room of ['fight','elite']){
       g.room=room;
       for(let k=0;k<(room==='fight'?12:3);k++){
         const pack=monsters(g,k);
         assert(pack.length>0&&pack.length<4);
         const label=pack.map(f=>f.name).join(' / ');
         assert(!names.has(label),label);names.add(label);
         for(let f of pack){
           assert(f.hp>0&&f.hp===f.max&&f.moves.length>0);
           assert(!seenArt.has(f.art),f.name+' uses a sprite from a different biome');
           local.add(f.art);
           for(const m of f.moves)if(m.atk)assert(Number.isInteger(m.atk))
         }
       }
     }
     local.forEach(id=>seenArt.add(id))
   }
 }
 assert.equal(places.size,7);assert.equal(names.size,105)
}
function boss(act,slot,a=0){
 let g=newRun(a,'keeper');
 g.act=act;g.bossPlan=[slot,slot,slot,3];g.room='boss';battleStart(g);
 const b=g.b,f=b.foes[0];
 function cast(id){b.hand=[id];b.energy=10;assert(play(g,0,0))}
 return {g,b,f,cast}
}
{
 const {g,f,cast}=boss(1,2);
 cast('cut');endTurn(g);assert.equal(f.hp,f.max);
 cast('shine');const after=f.hp;endTurn(g);assert.equal(f.hp,after);assert.equal(f.hitsTaken,0)
}
{
 const {g,b,f,cast}=boss(1,1);
 endTurn(g);endTurn(g);assert.equal(intent(b,f).damage,26);
 cast('cut');assert.equal(f.windup,11);
 cast('cut');assert.equal(f.windup,5);
 cast('cut');assert.equal(intent(b,f).damage,16)
}
for(const block of [0,11,12]){
 const {g,b}=boss(2,1);b.block=block;
 endTurn(g);
 assert.equal([...b.hand,...b.draw,...b.discard].filter(id=>id==='burn').length,Number(block<12))
}
{
 const {f,cast}=boss(2,2);
 cast('guard');assert.equal(f.block,0);
 cast('guard');cast('guard');assert.equal(f.block,8)
}
{
 const {f,cast}=boss(3,1);
 cast('guard');cast('cut');assert.equal(f.block,0);
 cast('cut');assert.equal(f.block,5)
}
for(const a of [0,19]){
 const {b,f,cast}=boss(3,2,a),atk=intent(b,f).damage;
 for(let n=1;n<=6;n++){cast('cut');assert.equal(intent(b,f).damage,atk-Math.min(n,a?3:5))}
}
console.log('21 difficulty settings, 7 distinct enemy pools, 105 encounters, boss rotation, interrupt and counterplay OK');
