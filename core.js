// Nephalim Gate • shared tabletop, browser and simulation rules
const Game=(()=>{
const suits=['Attack','Defense','Magic','Scavenge','Movement','Summoning'];
const runeNames=['red','blue','green','amber','teal','violet'];
const colors=['#ff7971','#78b7ff','#62dda5','#ffc262','#60e6e6','#db9bff'];
const modes=[
 {name:'Nephalim Gate',map:'The Sunken Archive',team:'Explorers',goal:16,set:[0,2,1,5],bg:'ruin',rule:'Start with one rune of your explorer’s color. Score the VP on your artifacts and defeated guardians.',story:'Beneath the library, the floor slides into new patterns. Gather the runes carved into its tiles. The first explorer to uncover an artifact breaks the Gate’s seal.'},
 {name:'Starfall Armada',map:'The Astral Sea',team:'Captains',goal:10,set:[0,3,4,5],bg:'sky',rule:'Race to 10 VP. Your first Slide each turn is free. On a colored tile, it also earns one matching rune.',story:'The stars are islands and the currents between them run with gold. Sail the broken fleet through the maelstrom before a rival takes the charts.'},
 {name:'Spire Syndicate',map:'The Cloud Exchange',team:'Mages',goal:12,set:[1,3,2,4],bg:'city',rule:'Race to 12 VP. On a colored tile, spend 2 AP and one of each color to build a spire for 2 VP. Limit two per mage.',story:'Above the fog, rival firms of wizards fight for the skyline. Convert a full set of runes into a new tower before the clouds close in.'}
];
// Pawn order matches the portrait roster. Floor order stays independent of seat order.
const pawnFamilies=[3,4,0,5,2,1];
function floorChoice({mode=0,n=4,roster,extra=[],set=modes[mode].set}){
 const owned=roster.slice(0,n).map(id=>pawnFamilies[id]);
 if(n<2||n>4||owned.length!==n||owned.includes(undefined)||new Set(owned).size!==n)throw Error('Pick distinct pawns');
 const pool=[...new Set([...set,...modes[mode].set,...pawnFamilies])].filter(i=>pawnFamilies.includes(i)&&!owned.includes(i));
 const picks=Array.from({length:4-n},(_,i)=>pool.includes(extra[i])&&extra.indexOf(extra[i])===i?extra[i]:null);
 for(let i=0;i<picks.length;i++)if(picks[i]===null)picks[i]=pool.find(c=>!picks.includes(c));
 const order=[...new Set([...modes[mode].set,...pawnFamilies])];
 return {owned,extra:picks,set:order.filter(i=>owned.includes(i)||picks.includes(i))};
}

const cards=[
 ['Brass Knuckles',0,'Add 1 to your attack for your first hit each turn. Free hits and artifact hits count.'],
 ['Long Sword',1,'Hit one enemy on a touching tile for damage equal to your attack plus 1.'],
 ['Sun Bow',2,'Hit one enemy within range 2 for damage equal to your attack plus 1.'],
 ['Nunchucks',2,'Deal twice your attack in damage to one enemy within range 1.'],
 ['Power Stone',3,'Deal twice your attack in damage to one enemy anywhere on the board.'],
 ['Turtle Shell',0,'At the start of your turn, set current shield to base shield +1.'],
 ['Wall in a Can',1,'Gain 2 current shield.'],
 ['Shield Bubble',2,'You may block one hit before your next turn. You can’t also use Veil Umbrella this turn.'],
 ['Watchtower',2,'On a colored tile, gain 2 runes of its color and 2 current shield.'],
 ['Candy Prison',2,'Choose a rival within range 2. They can’t hit anyone through the end of their next turn.'],
 ['Sonic Key',1,'A rival within range 1 can’t use artifacts that cost AP until their next turn ends.'],
 ['Art Degree',1,'Swap your colored tile for a spare of another active color. Riders stay. Return the old tile.'],
 ['Veil Umbrella',1,'You may block one hit before your next turn. You can’t also use Shield Bubble this turn.'],
 ['Duplication Ring',2,'Choose a rune you have. Take 3 more of that color from the bank.'],
 ['Genesis',2,'Spend 1 shared Genesis counter. Place a copy of your colored tile in a touching gap.'],
 ['Sprout',0,'When you harvest, gain 1 extra rune of your tile’s color. Nothing extra on the Gate.'],
 ['Flourish',1,'Take 1 rune of any active color.'],
 ['Spyglass',2,'Copy the harvest of a rival within range 2. Take those runes from the bank. They lose nothing.'],
 ['Pyramid Scheme',2,'Choose a rune color you have. Take 1 more for each rune of that color you hold, up to 3.'],
 ['Root of All Evil',3,'Choose one color. Take up to 2 runes of that color from each rival. This is not a hit.'],
 ['Strider',0,'Your first Move action each turn costs 0 AP. Moving with an artifact doesn’t count.'],
 ['Long Arms',1,'Slide any tile, even the Gate, into an adjacent gap. All riders move with it. No free hit.'],
 ['Moon Shoes',1,'Jump straight over one gap, diagonals allowed, to the tile beyond. You may make a free hit there.'],
 ['Wind Skates',1,'Move to another tile within range 2, even across gaps. You may make a free hit there.'],
 ['Gate Compass',1,'Move to any other tile. You may make a free hit there.'],
 ['Call of Dust',2,'If your familiar is off the board, place it on a touching tile. It has 2 HP and 1 attack.'],
 ['Twin Moths',2,'If your familiar is off the board, place it on a touching tile. It has 3 HP and 2 attack.'],
 ['Desummon',1,'Remove a creature with HP within range 2. Gain 2 violet runes. No pawn or VP.'],
 ['Wolf Pack',1,'Your familiar gains 2 HP and takes an extra turn now. It still acts during Gate watch.'],
 ['Violet Wyrm',2,'If your familiar is off the board, place it on a touching tile. It has 5 HP and 3 attack.']
].map(([name,ap,text],id)=>({id,name,ap,text,c:Math.floor(id/5),vp:id%5+1}));
const beasts=[
 ['The Nephalim',3,2,2,1,'It follows tile edges to the nearest reachable player and hits once on that player’s tile.'],
 ['Bronze Golem',4,2,3,1,'It moves along edges. If it reaches an explorer’s tile, it hits once for 3 damage.'],
 ['Void Horror',5,3,3,2,'It can chase players diagonally as well as across edges. It hits once on its target’s tile.'],
 ['Ash Daemon',6,3,4,2,'It moves by edges. If no player shares its tile, it hits a random player on a touching tile.'],
 ['The Fallen',7,4,4,3,'It can move diagonally. If no player shares its tile, it hits a random player on a touching tile.'],
 ['Tide Hydra',8,4,5,3,'It can move diagonally. If no player shares its tile, it bites a random player on a touching tile.'],
 ['Eclipse King',9,5,6,4,'It can move diagonally. If no player shares its tile, it hits a random player on a touching tile.']
].map(([name,hp,speed,atk,vp,text],i)=>({name,hp,speed,atk,vp,text,level:i+1}));
// The Keeper acts and rides tiles like other guardians, but has no health, loot or victory value.
beasts.push({level:8,name:'Last Keeper',immortal:true,speed:5,atk:6,text:'It can move diagonally. It hits only on its tile. You can’t hit or Desummon it.'});
const high=[4,5,6,7,10],low=[3,4,5,6,8],std={price:low,cap:3,order:'last',mixColors:true,finish:'instant',pvp:1,limit:18};
const pos=[9,10,11,15,17,19,22,23,24,25,26,29,31,33,37,38,39],layout=[0,1,2,1,0,3,3,2,-1,3,2,2,1,0,3,0,1];
const spaces=Array.from({length:49},(_,i)=>i),x=i=>i%7,y=i=>Math.floor(i/7),dist=(a,b)=>Math.max(Math.abs(x(a)-x(b)),Math.abs(y(a)-y(b))),taxi=(a,b)=>Math.abs(x(a)-x(b))+Math.abs(y(a)-y(b)),touch=spaces.map(a=>spaces.filter(b=>dist(a,b)===1)),near=spaces.map(a=>spaces.filter(b=>taxi(a,b)===1)),coord=a=>'ABCDEFG'[x(a)]+(y(a)+1);
function rand(g){g.seed=(Math.imul(1664525,g.seed)+1013904223)>>>0;return g.seed/4294967296}
function pick(g,list){return list[Math.floor(rand(g)*list.length)]}
const guardianVP=p=>(p.trophies||0)+(p.guardians||[]).reduce((sum,level)=>sum+(beasts[level-1].vp??0),0);
const zero=()=>[0,0,0,0,0,0],total=a=>a.reduce((s,n)=>s+n,0),score=p=>guardianVP(p)+p.spires*2+p.cards.reduce((s,id)=>s+cards[id].vp,0),has=(p,id)=>p.cards.includes(id),atk=p=>p.power+Number(has(p,0)&&!p.hits),def=p=>p.wall+Number(has(p,5)),cur=g=>g.ps[g.turn],price=(g,id)=>g.opt.price[id%5];
// Inventory is the source of truth. Removing a card immediately reopens that market slot.
function owner(g,id){return g.ps.find(p=>has(p,id))}
function uniqueCards(g){
 const held=g.ps.flatMap(p=>p.cards);
 return new Set(held).size===held.length
}
function canBuy(g,p,a){return g.set.includes(a.c)&&p.r[a.c]>=price(g,a.id)&&!owner(g,a.id)}

function log(g,t,k=-1){if(g.log){g.log.unshift({t,k,round:g.round});if(g.log.length>150)g.log.pop()}}
// A save without a goal predates the 16 VP tabletop revision.
const lengths={vp:{label:'VP target',unit:'VP',value:16,picks:[14,16,18]},rounds:{label:'Rounds',unit:'rounds',value:8,picks:[8,12,18]},time:{label:'Game timer',unit:'min',value:30,picks:[15,30,60]}};
function goal(g){return g.length==='rounds'||g.length==='time'?null:g.goal??(g.mode===0?12:modes[g.mode].goal)}
function gameExpired(g){return g.deadline!=null&&Date.now()>=g.deadline}
function lastRound(g){return g.opt.limit!=null&&g.round>=g.opt.limit}
function turnExpired(g){return g.turnDeadline!=null&&Date.now()>=g.turnDeadline&&!g.pending&&!g.end}
function startTimer(g){if(g.seconds)g.turnDeadline=Date.now()+g.seconds*1000}
function reaches(g,vp){const target=goal(g);return target!==null&&vp>=target}
function place(g,i){return g.grid[i]===6?'the Gate':coord(i)}
function locationOf(g,i){return g.grid[i]===6?'on the Gate':'at '+coord(i)}
function create({trial=null,mode=0,starter=0,length,value,seconds=0,seats,n=4,set=modes[mode].set,seed=1,opt={},record=true,names=[],shuffle=false,roster,extra}={}){
 if(roster)set=floorChoice({mode,n,roster,extra,set}).set;
 const format=mode===0?(Object.hasOwn(lengths,length)?length:'vp'):null;
 const amount=format?(Number.isSafeInteger(value)&&value>0?value:lengths[format].value):null;
 const g={mode,n,length:format,manual:seats?.map(s=>s===0),value:amount,seconds,goal:format?(format==='vp'?amount:null):modes[mode].goal,set:[...set],seed:seed>>>0,original:seed>>>0,opt:{...std,...opt},round:1,turn:0,first:0,step:0,ps:[],ms:[],hasDeepGuardians:true,wave:0,lastId:9,grid:Array(49).fill(-1),log:record?[]:null,open:false,end:false,winners:[],extra:0,metrics:{buys:0,kills:0,raids:0,stolen:0,uses:0,slides:0,hits:0}};
 if(mode===0&&trial){
  g.trial={slide:!!trial.slide,familiar:!!trial.familiar,artifacts:!!trial.artifacts,price:!!trial.price};
  if(g.trial.price)g.opt.price=[3,4,5,6,7];
  g.stats=Array.from({length:n},()=>({slides:0,lateSlides:0,found:[],uses:{},summons:0,petHits:0,fed:0}));
 }
 if(format)g.opt.limit=format==='rounds'?amount:opt.limit??null;
 if(format==='time')g.deadline=Date.now()+amount*60000;
 let legend=[...set];if(g.opt.mixColors)for(let i=3;i>0;i--){let j=Math.floor(rand(g)*(i+1));[legend[i],legend[j]]=[legend[j],legend[i]]}const seq=layout.map(c=>c<0?6:legend[c]);
 if(shuffle){const ids=pos.map((a,i)=>i).filter(i=>taxi(pos[i],24)>1);for(let i=ids.length-1;i>0;i--){const a=ids[i],b=ids[Math.floor(rand(g)*(i+1))];[seq[a],seq[b]]=[seq[b],seq[a]]}}
 pos.forEach((a,i)=>g.grid[a]=seq[i]);
 // Number the spaces clockwise from the top. In a duel use opposite starts.
 g.first=g.turn=starter==='random'?Math.floor(rand(g)*n):Number.isInteger(starter)&&starter>=0&&starter<n?starter:0;
 const starts=n===2?[17,31]:[17,25,31,23];
 for(let i=0;i<n;i++)g.ps.push({name:names[i]||['Rowan','Mira','Torren','Lyra'][i],id:i,at:starts[(i-g.first+n)%n],r:zero(),power:1,wall:1,shield:1,cards:[],guardians:[],spires:0,guard:0,ward:false,ice:false,mute:false,hits:0});
 if(mode===0){
  for(const p of g.ps){
   const c=roster?pawnFamilies[roster[p.id]]:g.set[p.id];
   p.r[c]=1;
  }
  log(g,'Each explorer starts with one rune of their own color.')
 }
 log(g,g.ps[g.first].name+' starts at D3. Play clockwise.');
 log(g,'The Gate starts at D4. The first explorer to uncover an artifact breaks its seal.');begin(g);return g;
}
function begin(g){startTimer(g);const p=cur(g);g.ap=5;g.used=[];g.focus=false;g.trade=false;g.walk=false;g.slide=false;g.raided=[];g.visited=[p.at];p.hits=0;p.shield=def(p);p.guard=0;p.ward=false;p.blockSource=null;log(g,p.name+' begins a turn.',p.id)}
function harvest(g,p,at=p.at){let r=zero();for(let a of [at,...near[at]]){let c=g.grid[a];if(c>=0&&c<6)r[c]++}if(g.grid[at]<6&&has(p,15))r[g.grid[at]]++;return r}
const add=(p,r)=>r.forEach((v,c)=>p.r[c]+=v);
function richest(p){let i=0;for(let j=1;j<6;j++)if(p.r[j]>p.r[i])i=j;return i}
function report(g,p,r){return g.set.filter(c=>r[c]).map(c=>r[c]+' '+runeNames[c]+(r[c]===1?' rune':' runes')).join(', ')||'nothing'}
function finish(g,reason){delete g.turnDeadline;let best=Math.max(...g.ps.map(score));g.winners=g.ps.filter(p=>score(p)===best).map(p=>p.id);g.end=reason;log(g,g.winners.map(i=>g.ps[i].name).join(' & ')+' '+(g.winners.length>1?'tie':'wins')+' with '+best+' VP.')}
function check(g){if(g.opt.finish==='instant'&&reaches(g,score(cur(g))))finish(g,'goal')}
// Every point pays for one shield or one rune, in order. Only remaining
// damage can cost one artifact. The defender resolves ties before committing.
function losses(p,d){
 const shield=Math.min(d,p.shield),runes=Math.min(d-shield,total(p.r));
 const min=d>shield+runes?Math.min(...p.cards.map(id=>cards[id].vp)):Infinity;
 return {shield,runes,ids:p.cards.filter(id=>cards[id].vp===min)}
}
function damage(g,from,p,d,actor=from?.name,spend,selected){
 const loss=losses(p,d);
 const askBlock=p.ward&&spend===undefined;
 if(g.manual?.[p.id]&&(askBlock||(!spend&&loss.ids.length>1&&selected==null))){
  if(g.turnDeadline!=null){g.pausedTurn=Math.max(0,g.turnDeadline-Date.now());delete g.turnDeadline}
  g.pending={kind:askBlock?'block':'artifact',player:p.id,from:from?.id??null,d,actor};return
 }
 if(p.ward&&spend!==false){
  p.ward=false;p.blockSource=null;
  log(g,p.name+' blocked the entire hit from '+actor+'.',p.id);return
 }
 p.shield-=loss.shield;
 const parts=[];
 if(loss.shield)parts.push('-'+loss.shield+' shield');
 if(loss.runes){
  const taken=zero();
  for(let j=0;j<loss.runes;j++){
   const c=richest(p);p.r[c]--;taken[c]++;if(from)from.r[c]++
  }
  if(g.log)parts.push((from?'stole ':'returned ')+report(g,p,taken)+(from?'':' to the bank'))
 }
 if(loss.ids.length){
  const id=selected??loss.ids[0];
  p.cards.splice(p.cards.indexOf(id),1);
  if(from){from.cards.push(id);g.metrics.stolen++}
  parts.push(from?'stole '+cards[id].name:cards[id].name+' returned to the vault')
 }
 if(g.log)log(g,actor+' hit '+p.name+' · '+(parts.join(' · ')||'nothing to lose')+'.',p.id)
}
function targets(g,p){return (p.ice||g.round<=(g.opt.peace||0))?[]:g.ms.filter(m=>!m.immortal&&m.owner!==p.id).concat(g.ps.filter(q=>q!==p&&g.raided.filter(i=>i===q.id).length<g.opt.pvp))}
function remove(g,m){g.ms.splice(g.ms.indexOf(m),1)}
function hit(g,p,q,mult=1,bonus=0){
 let d=atk(p)*mult+bonus;p.hits++;g.metrics.hits++;
 if(q.id<10){g.raided.push(q.id);g.metrics.raids++;damage(g,p,q,d);return}
 const n=Math.min(q.hp,d),reward=q.owner<0||!g.trial?.familiar;
 q.hp-=n;
 if(reward){
  p.r[q.color]+=n;
  if(q.owner>=0&&g.stats)g.stats[q.owner].fed+=n
 }
 const loot=reward?'+'+n+' '+runeNames[q.color]+(n===1?' rune':' runes'):'no rune reward';
 if(!q.hp){
  remove(g,q);if(q.owner<0)(p.guardians??=[]).push(q.level);
  g.metrics.kills++;
  log(g,p.name+' defeated '+q.name+' • '+(q.vp?'+'+q.vp+' VP, ':'')+loot+'.',p.id)
 }else log(g,p.name+' hit '+q.name+' • '+n+' damage, '+loot+'.',p.id)
}
function gateAt(g){return g.grid.indexOf(6)}
function spawn(g,l,at=gateAt(g),owner=-1,hp=0,attack=0){
 if(owner<0&&beasts[l-1].immortal){
  const keeper=g.ms.find(m=>m.immortal);
  if(keeper)return keeper;
  const m={...beasts[l-1],at,owner,id:++g.lastId};
  g.ms.unshift(m);
  log(g,'The Last Keeper rises '+locationOf(g,at)+'. It stays for the rest of the game. It can only hit on its tile.');
  return m
 }
 let m=owner<0?{...beasts[l-1],color:pick(g,g.set)}:{name:g.ps[owner].name+'’s familiar',hp,speed:2,atk:attack,vp:0,color:5,level:0};
 Object.assign(m,{at,owner,id:++g.lastId});g.ms.unshift(m);log(g,m.name+' appeared '+locationOf(g,at)+'. '+m.hp+' HP, '+m.atk+' attack. '+(owner>=0&&g.trial?.familiar?'Rivals earn no runes for hitting it.':(owner<0?'Players':'Rivals')+' earn 1 '+runeNames[m.color]+' rune per HP removed.'));return m
}
// Describe legal targets without consuming a random draw. Gate watch uses
// this same search to explain each creature's current route.
function pursuit(g,m){
 const links=m.level===3||m.level>=5?touch:near,queue=[m.at],length={ [m.at]:0 },prev={};
 for(let i=0;i<queue.length;i++){let a=queue[i];for(let b of links[a])if(g.grid[b]>=0&&length[b]===undefined){length[b]=length[a]+1;prev[b]=a;queue.push(b)}}
 let pool=g.ps.filter(p=>p.id!==m.owner&&length[p.at]!==undefined);
 const d=Math.min(...pool.map(p=>length[p.at]));
 pool=pool.filter(p=>length[p.at]===d);
 const v=Math.max(...pool.map(score)),choices=pool.filter(p=>score(p)===v);
 return {d,choices,byVP:choices.length<pool.length,destination(q){
  let a=q.at;while(length[a]>m.speed)a=prev[a];return a
 }}
}
function stalk(g,m){
 const chase=pursuit(g,m),start=m.at;
 if(chase.choices.length){
  const q=pick(g,chase.choices);
  m.at=chase.destination(q);
  if(g.log){
   const motion=start===m.at?' shares '+place(g,start)+' with '+q.name:' moved from '+place(g,start)+' to '+place(g,m.at)+' toward '+q.name;
   const why=chase.choices.length>1?' A random draw broke the tie.':chase.byVP?' Higher VP broke the distance tie.':'';
   log(g,m.name+motion+'.'+why)
  }
  if(m.at===q.at){if(g.stats&&m.owner>=0)g.stats[m.owner].petHits++;damage(g,null,q,m.atk,m.name);return}
 }else if(g.log)log(g,m.name+' stayed '+locationOf(g,m.at)+'. No path to '+(m.owner<0?'a player.':'a rival.'));
 if(m.level>=4&&!m.immortal){let nearby=g.ps.filter(p=>dist(p.at,m.at)<=1);if(nearby.length)damage(g,null,pick(g,nearby),m.atk,m.name)}
}
// Read-only. The tracker records the highest arrival, even after a defeat or Desummon.
function gatePlan(g){
 const active=g.ms.filter(m=>m.owner<0);
 if(!g.open)return {};
 if(g.wave<8){
  const leaving=active.length>=3?active.reduce((a,b)=>a.level<=b.level?a:b):null;
  return {next:beasts[g.wave],leaving};
 }
 if(active.length<3){
  const level=[7,6,5].find(k=>!active.some(m=>m.level===k));
  return {next:beasts[level-1]};
 }
 return {};
}
function phase(g){
 if(g.open&&g.log)log(g,'Gate watch. '+cur(g).name+' chooses the order. Each creature acts once.');
 const {next,leaving}=gatePlan(g);
 if(next){
  if(leaving){
   remove(g,leaving);
   log(g,leaving.name+' retreats to make room for '+next.name+'. No one scores VP.');
  }
  g.wave=Math.min(8,g.wave+1);
  spawn(g,next.level);
 }
 g.remaining=g.ms.map(m=>m.id);
 runWatch(g)
}
// Save each unresolved choice so that reloading never repeats a hit or a harvest.
function closeWatch(g){
 if(!g.end&&g.remaining&&gameExpired(g)&&(!g.pending||g.pending.kind==='order')){
  delete g.remaining;delete g.pending;finish(g,'time');return true
 }
 return false
}
function runWatch(g,next){
 if(closeWatch(g))return;
 while(g.remaining.length){
  if(next==null&&g.remaining.length>1&&g.manual?.[g.turn]){
   g.pending={kind:'order',player:g.turn};return
  }
  const id=next??g.remaining[0];next=null;
  g.remaining.splice(g.remaining.indexOf(id),1);
  const m=g.ms.find(v=>v.id===id);
  stalk(g,m);
  if(g.pending)return
 }
 delete g.remaining;nextRound(g)
}
function resolve(g,choice){
 const pending=g.pending;
 if(closeWatch(g))return true;
 if(!pending)return false;
 if(pending.kind==='block'||pending.kind==='artifact'){
  const {kind,from,player,d,actor}=pending;
  const select=kind==='artifact';
  if(select?!losses(g.ps[player],d).ids.includes(choice):typeof choice!=='boolean')return false;
  delete g.pending;
  damage(g,from==null?null:g.ps[from],g.ps[player],d,actor,select?false:choice,select?choice:undefined);
  if(g.pending)return true;
  if(g.remaining)runWatch(g);else{
   if(g.pausedTurn!=null){g.turnDeadline=Date.now()+g.pausedTurn;delete g.pausedTurn}
   check(g)
  }
 }else{
  if(!g.remaining.includes(choice))return false;
  delete g.pending;runWatch(g,choice)
 }
 return true
}
function endTurn(g){
 delete g.turnDeadline;
 let p=cur(g),r=harvest(g,p);add(p,r);p.guard=Math.min(g.opt.guard??2,g.ap);p.shield+=p.guard;p.ice=p.mute=false;
 if(g.log)log(g,p.name+' collected '+report(g,p,r)+(p.guard?' • +'+p.guard+' shield':'')+'.',p.id);
 if(gameExpired(g))return finish(g,'time');
 if(++g.step===g.n){
  if(g.ps.some(p=>reaches(g,score(p))))return finish(g,'goal');
  if(lastRound(g))return finish(g,'limit');
  return phase(g)
 }
 g.turn=(g.first+g.step)%g.n;begin(g)
}
function nextRound(g){
  g.round++;g.step=0;
  if(g.opt.order==='random')g.first=Math.floor(rand(g)*g.n);
  if(g.opt.order==='last'){let lo=Math.min(...g.ps.map(score));g.first=pick(g,g.ps.filter(p=>score(p)===lo)).id}
  if(g.opt.order==='rotate')g.first=(g.first+1)%g.n;
  if(g.opt.order==='back')g.first=(g.first+g.n-1)%g.n;
 if(g.turn===g.first)log(g,cur(g).name+' goes again as the first player of the new round.');
 g.turn=g.first;begin(g)
}
function moveTile(g,src,to){g.grid[to]=g.grid[src];g.grid[src]=-1;for(let q of g.ps.concat(g.ms))if(q.at===src)q.at=to;g.metrics.slides++}
// All tiles slide, so a stranded player can reconnect without a special Move.
function walks(g,a){return touch[a].filter(b=>g.grid[b]>=0)}
// Preview the post-slide harvest, including any rider and Sprout bonus.
function slideHarvest(g,p,src,to){
 const grid=g.grid.slice();grid[to]=grid[src];grid[src]=-1;
 return harvest({...g,grid},p,p.at===src?to:p.at)
}
function useCost(g,id){
 const ap=cards[id].ap;
 return g.trial?.artifacts&&!g.used.length&&ap?ap-1:ap
}
function options(g){
 if(g.end||g.pending)return [];
 const p=cur(g),a=p.at,c=g.grid[a],list=[],enemies=targets(g,p),own=g.ms.find(m=>m.owner===p.id);
 const push=(k,cost,x={})=>{if(cost<=g.ap)list.push({k,cost,...x})};
 function enter(to,cost,id){const there=enemies.filter(t=>t.at===to);for(let q of [...there,null])push(id==null?'walk':'use',cost,{to,id,target:q?.id})}
 for(let b of walks(g,a))enter(b,has(p,20)&&!g.walk?0:1);
 for(let b of near[a])if(g.grid[b]<0)push('slide',(g.mode===1||g.trial?.slide)&&!g.slide?0:1,{to:b});
 for(let q of enemies)if(taxi(q.at,a)<=1)push('hit',1,{to:q.at,target:q.id});
 if(c<6&&!g.focus)push('focus',1,{c});
 if(!g.trade)for(let src of g.set)if(p.r[src]>=2)for(let b of g.set)if(src!==b)push('trade',1,{src,c:b});
 if(g.mode===2&&c<6&&p.spires<2&&g.set.every(i=>p.r[i]))push('build',2);
 for(let art of cards)if(canBuy(g,p,art))push('buy',2,{id:art.id});
 if(!p.mute)for(let id of p.cards){
  const cost=useCost(g,id);if(!cards[id].ap||cost>g.ap||g.used.includes(id))continue;
  const use=(o={})=>push('use',cost,{id,...o});
  if(id<5){for(let q of enemies)if(dist(q.at,a)<=[0,1,2,1,7][id]&&(id!==1||q.at!==a))use({target:q.id,to:q.at})}
  if(id===6||((id===7||id===12)&&!p.ward&&!g.used.some(k=>k===7||k===12))||(id===8&&c<6)||(id===28&&own))use();
  if([9,10,17].includes(id))for(let q of g.ps)if(p!==q&&dist(a,q.at)<=(id===10?1:2)&&(id===17?total(harvest(g,q))>0:id===9?!q.ice:!q.mute))use({target:q.id,to:q.at});
  if([11,13,16,18,19].includes(id))for(let b of g.set)if((id===11?c<6&&b!==c:id===13||id===18?p.r[b]>0:id===19?g.ps.some(q=>q!==p&&q.r[b]>0):true))use({c:b});
  if(id===14&&c<6&&g.extra<4)for(let b of touch[a])if(g.grid[b]<0)use({to:b});
  if(id===21)for(let src of spaces)if(g.grid[src]>=0)for(let b of near[src])if(g.grid[b]===-1)use({src,to:b});
  if(id>=22&&id<=24)for(let b of spaces){if(g.grid[b]<0||b===a)continue;if(id===22&&(dist(a,b)!==2||Math.abs(x(a)-x(b))===1||Math.abs(y(a)-y(b))===1||g.grid[(a+b)/2]!==-1))continue;if(id===23&&dist(a,b)>2)continue;enter(b,cost,id)}
  if([25,26,29].includes(id)&&!own)for(let b of touch[a])if(g.grid[b]>=0)use({to:b});
  if(id===27)for(let q of g.ms)if(!q.immortal&&dist(q.at,a)<=2)use({to:q.at,target:q.id});
 }
 push('end',0);return list
}
// Allocate as much of the printed VP as fits. Attack changes immediately.
function advances(g,p,id){
 const attack=Math.max(0,g.opt.cap-p.power),shield=Math.max(0,g.opt.cap+2-p.wall);
 const points=Math.min(cards[id].vp,attack+shield),result=[];
 for(let a=Math.min(points,attack);a>=Math.max(0,points-shield);a--){
  result.push({attack:a,shield:points-a})
 }
 return result
}
function apply(g,o){
 if(g.end||g.pending)return false;
 if(turnExpired(g)){log(g,cur(g).name+' ran out of time. Harvest and shield resolve automatically.');return endTurn(g)}
 let p=cur(g),a=p.at,{k,cost,id,target,to,c,src}=o,q=target==null?null:target<10?g.ps[target]:g.ms.find(m=>m.id===target);
 if(q?.immortal)return false;
 if(k==='end')return endTurn(g);
 if(k==='buy'&&(g.end||g.ap<2||!canBuy(g,p,cards[id])))return false;
 if(k==='use'&&(!cards[id]?.ap||g.used.includes(id)||cost!==useCost(g,id)||cost>g.ap))return false;
 if(g.stats){
  const stats=g.stats[p.id];
  if(k==='slide'||k==='use'&&id===21){stats.slides++;if(g.round>2)stats.lateSlides++}
  if(k==='buy')stats.found.push({id,won:reaches(g,score(p)+cards[id].vp)});
  if(k==='use'){
   stats.uses[id]=(stats.uses[id]||0)+1;
   if([25,26,29].includes(id))stats.summons++;
  }
 }
 g.ap-=cost;
 if(k==='walk'||k==='use'&&id>=22&&id<=24){p.at=to;g.visited.push(to);if(k==='walk')g.walk=true;log(g,p.name+' moved to '+place(g,to)+'.',p.id);if(q)hit(g,p,q)}
 if(k==='slide'){moveTile(g,a,to);g.visited.push(to);if(g.mode===1&&!g.slide&&g.grid[to]<6)p.r[g.grid[to]]++;g.slide=true;log(g,p.name+(g.grid[to]===6?' slid the Gate to ':' slid to ')+coord(to)+'.',p.id)}
 if(k==='hit')hit(g,p,q);
 if(k==='focus'){p.r[c]++;g.focus=true;log(g,p.name+' gathered 1 '+runeNames[c]+' rune.',p.id)}
 if(k==='trade'){p.r[src]-=2;p.r[c]++;g.trade=true;log(g,p.name+' traded 2 '+runeNames[src]+' runes for 1 '+runeNames[c]+' rune.',p.id)}
 if(k==='build'){g.set.forEach(i=>p.r[i]--);p.spires++;log(g,p.name+' raised a spire • +2 VP.',p.id)}
 if(k==='buy'){
  p.r[cards[id].c]-=price(g,id);p.cards.push(id);g.metrics.buys++;const first=!g.open;g.open=true;
  const splits=advances(g,p,id),preferred=Number.isInteger(o.boost)?o.boost:1;
  const gain=splits.find(s=>s.attack<=preferred)||splits[splits.length-1];
  p.power+=gain.attack;p.wall+=gain.shield;p.shield+=gain.shield;
  const gains=[gain.attack?'+'+gain.attack+' attack':'',gain.shield?'+'+gain.shield+' base and current shield':''].filter(Boolean);
  log(g,p.name+' uncovered '+cards[id].name+' • +'+cards[id].vp+' VP • '+(gains.join(', ')||'Both stats at maximum')+(first?'. The Gate’s seal is broken.':'.'),p.id)
 }
 if(k==='use'){
  g.used.push(id);g.metrics.uses++;log(g,p.name+' used '+cards[id].name+'.',p.id);
  if(id<5)hit(g,p,q,id>=3?2:1,id<3?1:0);
  if(id===6||id===8)p.shield+=2;if(id===8)p.r[g.grid[a]]+=2;
  if(id===7||id===12){p.ward=true;p.blockSource=id;log(g,p.name+' may block one hit of their choice before their next turn.',p.id)}if(id===9)q.ice=true;if(id===10)q.mute=true;
  if(id===11)g.grid[a]=c;if(id===13)p.r[c]+=3;if(id===14){g.grid[to]=g.grid[a];g.extra++;log(g,'Genesis · '+runeNames[g.grid[a]]+' at '+coord(to)+' · '+(4-g.extra)+' Genesis counters left.',p.id)}
  if(id===16)p.r[c]++;if(id===17)add(p,harvest(g,q));if(id===18)p.r[c]+=Math.min(3,p.r[c]);
  if(id===19)for(let z of g.ps)if(z!==p){let n=Math.min(2,z.r[c]);p.r[c]+=n;z.r[c]-=n}
  if(id===21){moveTile(g,src,to);log(g,p.name+' slid '+(g.grid[to]===6?'the Gate from ':'')+coord(src)+' to '+coord(to)+' with Long Arms.',p.id)}
  if([25,26,29].includes(id))spawn(g,0,to,p.id,id===25?2:id===26?3:5,id===25?1:id===26?2:3);
  if(id===27){
   const reward=q.owner<0||!g.trial?.familiar;
   remove(g,q);
   if(reward){p.r[5]+=2;if(g.stats&&q.owner>=0&&q.owner!==p.id)g.stats[q.owner].fed+=2}
   log(g,p.name+' removed '+q.name+(reward?' · +2 violet runes, no VP.':' · No runes or VP.'),p.id)
  }
  if(id===28){let m=g.ms.find(t=>t.owner===p.id);m.hp+=2;stalk(g,m)}
 }
 if(!g.pending)check(g)
}

const styles=['Balanced','Hunter','Collector','Raider'];
function bot(g,style=0,list=options(g)){
 const p=cur(g),a=p.at,need=(goal(g)??Infinity)-score(p),strength=atk(p),r=p.r,base=harvest(g,p);
 const hunt=style===1?1.45:style===2?.68:1,loot=style===3?1.8:style===2?.6:1,farm=style===2?1.35:1;
 let best=-Infinity,ans;
 const supply=(c,n=1)=>r[c]<3&&r[c]+n>=3?2.8:r[c]<6?1.8:.9;
 const income=t=>t.reduce((s,n,i)=>s+n*(1+Math.min(4,r[i])*.07)+.22*n*n,0);
 const here=income(base);
 for(let o of list){
  let {k,id,c,src,to,target,cost}=o,v=0;
  if(k==='end')v=1.05;
  if(k==='buy'){
   let vp=cards[id].vp;v=vp>=need?200:5+vp*2.6+(!p.cards.length?2.3:0)+(id===0||id===15?1.3:0);
   if(p.cards.length&&vp===1&&r[cards[id].c]===g.opt.price[0])v=2.65;
   o.boost=Math.min(vp,p.power<3?2:(style===3&&g.opt.cap>3?1:0))
  }
  if(k==='build')v=need<=2?200:12;
  if(k==='focus')v=supply(c)*farm;
  if(k==='trade')v=g.ap>=3&&r[c]+1>=g.opt.price[0]&&r[src]<=2&&r[c]>=2?3.5:0;
  if(k==='walk'||k==='slide'||k==='use'&&id>=22&&id<=24){
   let t;if(k==='slide')t=slideHarvest(g,p,a,to);else t=harvest(g,p,to);
   v=(income(t)-here)*1.55*farm+(cost===0?.85:0);
   if(k==='slide'&&g.mode===1&&cost===0&&g.grid[a]<6)v+=2.8;
   if(g.visited.includes(to))v-=3;
   if(!p.ice&&g.ap>cost&&g.ms.some(m=>!m.immortal&&m.owner!==p.id&&taxi(m.at,to)<=1&&taxi(m.at,a)>1))v+=3.8*hunt;
   if(k!=='slide'&&!g.focus&&g.grid[to]!==6&&g.grid[a]===6)v+=1.2;
   if(g.grid[to]<6&&g.grid[to]>=0&&p.r[g.grid[to]]===2&&!g.focus&&g.ap>=4)v+=2.5
  }
  if(k==='hit'||(k==='use'&&id<5)||target!=null&&(k==='walk'||(k==='use'&&id>=22&&id<=24))){
   let d=k==='use'&&id<5?(id>=3?strength*2:strength+1):strength;
   if(target>=10){
    let m=g.ms.find(t=>t.id===target);d=Math.max(0,Math.min(d,m.hp));let kill=d>=m.hp;
    v=m.owner>=0&&g.trial?.familiar?v+((kill?1:.25)*m.atk)/costFix(cost):Math.max(-.35,v*.3)+(d*2.1+(kill?m.vp*5+1:0))*hunt/costFix(cost);
    if(kill&&m.vp>=need)v=300;
    if(!kill&&m.hp>d+(g.ap-cost)*p.power&&g.ap===1)v*=.5
   }else{
    const q=g.ps[target],loss=losses(q,d);
    if(!q.ward&&(loss.runes||loss.ids.length))v+=loot*(2.15*loss.runes+score(q)*.12+(loss.ids.length?8.15:0))/costFix(cost);
    else v+=.12*loot
   }
  }
  if(k==='use'&&id>=5){
   if(id===6||id===7||id===12)v=p.shield<=1?1.25:0;
   if(id===8)v=4;if(id===9||id===10)v=score(g.ps[target])*.25*loot;
   if(id===11)v=r[c]===2&&!g.focus?2:0;
   if(id===13||id===18)v=(id===13?3:Math.min(3,r[c]))*1.75*farm;
   if(id===14)v=2.4*farm;if(id===16)v=2*supply(c);
   if(id===17)v=total(harvest(g,g.ps[target]))*1.4*farm;
   if(id===19)v=g.ps.reduce((s,q)=>s+(q===p?0:Math.min(2,q.r[c])),0)*2;
   if(id===21)v=taxi(a,to)===1&&taxi(a,src)>1&&a!==src?2.4:0;
   if([25,26,29].includes(id))v=g.ps.some(q=>q.id!==p.id&&q.at===to)?2.7*loot:1.25;
   if(id===27){const q=g.ms.find(m=>m.id===target);v=q.owner>=0&&g.trial?.familiar?(q.owner===p.id?-1:q.atk*.75):1.6;}if(id===28)v=2.5;
  }
  v+=rand(g)*.64;
  if(v>best){best=v;ans=o}
 }
 return ans
}
function costFix(n){return Math.max(1,n*.66)}
function play(cfg={},watch){
 if(cfg.length==='time')throw Error('Timed games need a live clock. Use the live game.');
 let g=create({...cfg,record:false,seats:undefined,seconds:0}),i=0;
 while(!g.end&&++i<Math.max(1500,(g.opt.limit||(g.goal||16)*8)*g.n*10)){let o=bot(g,cfg.styles?.[g.turn]||0);if(watch)watch(g,o);apply(g,o)}
 if(!g.end)throw Error('Unfinished game '+cfg.seed);return g
}
function batch(cfg,count,start=0){
 let n=cfg.n||4,res={count,wins:Array(n).fill(0),vp:Array(n).fill(0),rounds:0,ties:0,limit:0,metrics:{},trophies:0,colors:zero(),colorWins:zero(),early:0,firstBuyer:0,byRound:[],margin:0,style:Array(4).fill(0),hist:{}};
 for(let i=start;i<start+count;i++){
  let buyer=-1,leaders=[];let styles=cfg.mix?Array.from({length:n},(_,s)=>(s+i)%4):cfg.styles;
  const g=play({...cfg,styles,seed:((cfg.seed||0)+i*7919)>>>0},(s,o)=>{
   if(o.k==='buy'&&buyer<0)buyer=s.turn;
   if(o.k==='end'&&s.step===n-1){
    if(s.round===3){let best=Math.max(...s.ps.map(score));leaders=s.ps.filter(p=>score(p)===best).map(p=>p.id)}
    let z=res.byRound[s.round-1]??={games:0,r:0,a:0,v:0};z.games++;
    for(let p of s.ps){z.r+=(total(p.r)+(p.id===s.turn?total(harvest(s,p)):0))/n;z.a+=p.cards.length/n;z.v+=score(p)/n}
   }
  });
  res.rounds+=g.round;res.hist[g.round]=(res.hist[g.round]||0)+1;
  let points=g.ps.map(score).sort((a,b)=>b-a);res.margin+=points[0]-points[1];
  if(g.winners.length>1)res.ties++;if(g.end==='limit')res.limit++;
  for(let p of g.ps)res.vp[p.id]+=score(p);
  for(let j of g.winners){let f=1/g.winners.length;res.wins[j]+=f;res.style[styles?.[j]||0]+=f;res.trophies+=guardianVP(g.ps[j])*f;if(buyer===j)res.firstBuyer+=f;if(leaders.includes(j))res.early+=f/leaders.length;for(let c of new Set(g.ps[j].cards.map(id=>cards[id].c)))res.colorWins[c]+=f;for(let id of g.ps[j].cards)res.colors[cards[id].c]+=f}
  for(let k in g.metrics)res.metrics[k]=(res.metrics[k]||0)+g.metrics[k]
 }
 return res
}
return {suits,runeNames,colors,modes,pawnFamilies,floorChoice,useCost,slideHarvest,lengths,goal,gameExpired,lastRound,turnExpired,startTimer,closeWatch,losses,reaches,place,locationOf,resolve,cards,beasts,high,low,std,pos,layout,spaces,near,touch,coord,taxi,dist,zero,total,score,guardianVP,has,atk,def,cur,price,owner,uniqueCards,canBuy,advances,gateAt,gatePlan,walks,create,harvest,report,spawn,pursuit,options,apply,styles,bot,play,batch}
})();
if(typeof module!=='undefined')module.exports=Game;


