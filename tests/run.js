// Reproducible play-through. Uses only legal actions and visible enemy intents.
function traverse(a,seedStart,hero='keeper'){
 let seed=seedStart;
 const original=Math.random;
 Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 try{
 const r=newRun(a,hero);
 const star=hero==='stargazer';
 const order=star?'flare dawn lumen dusk veil cascade wind aim atlas adder deluge fog meteor prism orbit misty link paired deep cap dark mist trace chart night echo venomArrow bite pest corona axis pearl ice moon ivy squall silk swirl chisel promise skimmer comet craneWing web needles fall clock flick diadem pin steep post':'foundry poker bell iron parry toothed goad rivets coal drum quiver bastion rage keep rampart redEdge shrapnel vise siege banner backlash turbine skewer ironHeart grudge anvil chopper grip openGuard quake char wall thorn hotBlood brawl rush twin gate charge lash barbs brace lifeline scarlet twinEdge blast battering crossGuard storm breach follow fault salve';
 const priority=order.split(" ");
 for(const id of priority)if(!Cards[id]||Cards[id].who!==hero)throw Error(id);
 const score=id=>{let n=priority.indexOf(id.replace('+',''));return (n<0?60:n)-(id.endsWith('+')?7:0)};
 const best=list=>list.findIndex(id=>score(id)===Math.min(...list.map(score)));
 function duel(){
  const b=r.b;
  let steps=0;
  while(r.phase==='battle'){
   if(++steps>450)throw Error("long battle");
   if(b.choice){
     if(b.choice.kind==='recover'){if(!chooseHand(r,0))throw Error('recover');continue}
     const scores=b.hand.map(id=>Cards[id].curse?50:b.choice.kind==="toss"&&(Cards[id].onTossDraw||Cards[id].onTossVigor||Cards[id].onTossEnergy||Cards[id].onTossBlock||Cards[id].onTossPoison||Cards[id].onTossMark)?65:id==="cut"?44:id==="guard"?40:score(id)/2);
     if(!chooseHand(r,scores.indexOf(Math.max(...scores))))throw Error("unresolved choice");
     continue
   }
   const alive=b.foes.filter(x=>x.hp>0);
   const f=alive.sort((x,y)=>x.hp+x.block-y.hp-y.block)[0],j=b.foes.indexOf(f);
   const incoming=alive.reduce((n,x)=>n+(x.hp>x.poison?intent(b,x).damage*(intent(b,x).times||1):0),0)-b.block;
   const use=r.pot.findIndex(p=>p==='red'?r.hp<=r.max-15:p==='blue'?incoming>=11:p==='clear'?b.weak||b.frail||b.vul||b.poison:r.room!=='fight'&&p!=='draw'&&p!=='mana');
   if(use>=0&&drink(r,use,j))continue
   const multi=b.hand.some(id=>Cards[id].times&&cardCost(Cards[id],b)<=b.energy);
   const scores=b.hand.map((id,slot)=>{
    const c=Cards[id];
    if(c.curse||r.hp<=(c.pay||0)||cardCost(c,b,slot)>b.energy||has(r,"pact2")&&b.used>=6)return -1;
    const atk=c.hit!=null?Array.from({length:timesFor(c,b)},(_,h)=>cardHit(c,b,{...f,shellReady:h===0&&f.shellReady,mark:Math.max(0,f.mark-h)})).reduce((x,y)=>x+y,0):0;
    if(atk>=f.hp+f.block)return 150-cardCost(c,b,slot);
    if(c.power)return 34;
    if(!star&&c.spikeHeal&&r.hp<r.max&&b.hand.some(k=>Cards[k].spikes||k.startsWith("spike")))return 90;
    if(!star&&c.block&&b.block<10&&b.block+c.block>=10&&b.lamp&&!b.lit)return 22;
    if(!c.cost&&c.hit==null&&!c.xCost)return 50;
    const guard=c.block?cardBlock(c,b,f):0;
    const vigor=(c.vigor||0)*(multi&&b.energy>cardCost(c,b,slot)?4:2.5);
    return (vigor+(c.mark||0)*2+(c.heal&&r.hp<r.max-5?16:0)+(c.str||0)*10+(c.retaliate||0)*1.1-(c.pay||0)*2+(c.spikes||0)*(3+b.serrate+b.embers+b.spikeHeat)+(c.clash?b.energy*4:0)+atk*(c.all?alive.length:1)+(c.vul&&!f.vul?15:0)+(c.weak&&!f.weak?7:0)+(c.draw||0)*2+(c.poison||0)*2.5+Math.max(0,Math.min(guard,incoming))*1.75)/Math.max(.35,cardCost(c,b,slot))
   });
   const value=Math.max(...scores);
   if(value>0){if(!play(r,scores.indexOf(value),j))throw Error("unplayable")}
   else {
     let p=r.pot.findIndex(k=>k==='draw'&&b.energy>0||k==='mana'&&b.hand.some(id=>!Cards[id].curse));
     if(p>=0)drink(r,p,j);
     else {
       endTurn(r)
     }
   }
  }
 }
 for(let n=0;n<48;n++){
   const row=r.map[r.path.length],legal=row.map((_,i)=>i).filter(i=>canEnter(r,i));
   const priorities=(r.hp>r.max*.8?['elite','event','rest']:['rest','event','fight','elite']).concat('fight','shop','chest','boss');
   if(r.gold>=160)priorities.unshift('shop');
   const target=legal.sort((i,j)=>priorities.indexOf(row[i].type)-priorities.indexOf(row[j].type))[0];
   enter(r,target);
   if(r.phase==='event'){
     const choices=events(r)[r.event][2];
     const p=choices.findIndex(([t,k,off])=>!off&&(k==='heal'&&r.hp<r.max-12||['forge','remove','draft','rare','grow','small','buyRelic','basics','blood','change'].includes(k)));
     chooseEvent(r,p<0?choices.findLastIndex(c=>!c[2]):p);
     if(r.phase==='draft'){addCard(r,r.choices[best(r.choices)]);r.phase='map'}
   }
   if(r.phase==='battle')duel();
   if(r.phase==='duel'){r.second=true;battleStart(r);duel()}
   if(r.phase==='won'||r.phase==='lost')return r;
   if(r.phase==='loot'){
     const {cards,p}=r.loot;if(p&&r.pot.length<slots(r))r.pot.push(p);
     const choice=best(cards);
     takeCard(r,score(cards[choice])<(r.deck.length<16?40:20)?choice:-1);
     if(r.phase==='royal'){
       const pref=['crown','flask','anvil','compass','book','engine','pact2','pact'];
       nextAct(r,r.kings.indexOf(pref.find(k=>r.kings.includes(k))))
     }
   }else if(r.phase==='rest'){
     if(r.hp<r.max-17)camp(r,'rest');
     if(r.phase==='rest'&&r.deck.some(upgradable))camp(r,'upgrade');
     if(r.phase==='rest')r.phase='map'
   }else if(r.phase==='shop'){
     let q=r.shop.cards.findIndex(c=>score(c.id)<8);
     if(q>=0)buy(r,'cards',q);
     buy(r,'relics',0);buy(r,'pots',0);r.phase='map'
   }else if(r.phase==='chest'){gain(r,r.chest.item);r.gold+=r.chest.gold;r.phase='map'}
   if(['upgrade','copy','remove','change'].includes(r.phase)){
     let p=r.phase==='copy'?best(r.deck):r.phase==='upgrade'?r.deck.findIndex(k=>['shine','stars','guard'].includes(k)):r.deck.findIndex(k=>['cut','debt'].includes(k));
     if(p<0)p=r.deck.findIndex(k=>r.phase==='remove'?removable(r,k):upgradable(k));
     modify(r,p)
   }
   if(r.phase!=='map'||!Number.isFinite(r.hp))throw Error('stuck in '+r.phase+' act '+r.act+' seed '+seedStart)
 }
 throw Error('no result')
 }finally{Math.random=original}
}