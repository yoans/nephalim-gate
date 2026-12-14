const art={"a0":"art/a0.jpg","a1":"art/a1.jpg","a10":"art/a10.jpg","a11":"art/a11.jpg","a12":"art/a12.jpg","a13":"art/a13.jpg","a14":"art/a14.jpg","a15":"art/a15.jpg","a16":"art/a16.jpg","a17":"art/a17.jpg","a18":"art/a18.jpg","a19":"art/a19.jpg","a2":"art/a2.jpg","a20":"art/a20.jpg","a21":"art/a21.jpg","a22":"art/a22.jpg","a23":"art/a23.jpg","a24":"art/a24.jpg","a25":"art/a25.jpg","a26":"art/a26.jpg","a27":"art/a27.jpg","a28":"art/a28.jpg","a29":"art/a29.jpg","a3":"art/a3.jpg","a4":"art/a4.jpg","a5":"art/a5.jpg","a6":"art/a6.jpg","a7":"art/a7.jpg","a8":"art/a8.jpg","a9":"art/a9.jpg","city":"art/city.jpg","f0":"art/f0.jpg","f1":"art/f1.jpg","f2":"art/f2.jpg","f3":"art/f3.jpg","f4":"art/f4.jpg","f5":"art/f5.jpg","hero4":"art/hero4.jpg","hero5":"art/hero5.jpg","p0":"art/p0.jpg","p1":"art/p1.jpg","p2":"art/p2.jpg","p3":"art/p3.jpg","p4":"art/p4.jpg","p5":"art/p5.jpg","p6":"art/p6.jpg","p7":"art/p7.jpg","p8":"art/p8.jpg","ruin":"art/ruin.jpg","sky":"art/sky.jpg","t0":"art/t0.jpg","t1":"art/t1.jpg","t2":"art/t2.jpg","t3":"art/t3.jpg","t4":"art/t4.jpg","t5":"art/t5.jpg","t6":"art/t6.jpg","t7":"art/t7.jpg","t8":"art/t8.jpg"}, results=[{"title":"Old prices, open combat","r":{"count":1000,"wins":[474,246,157,123],"limit":0,"rounds":5310,"margin":4389}},{"title":"Old prices, capped combat","r":{"count":1000,"wins":[619,204,141,36],"limit":0,"rounds":5552,"margin":5899}},{"title":"Lower prices, fixed start","r":{"count":1000,"wins":[614,217,126,43],"limit":0,"rounds":5119,"margin":5241}},{"title":"Pass start clockwise","r":{"count":1000,"wins":[261,211,297,231],"limit":0,"rounds":5311,"margin":3241}},{"title":"Lowest score starts","r":{"count":1000,"wins":[285,216,276,223],"limit":0,"rounds":5352,"margin":3603}},{"title":"Old prices, final order","r":{"count":1000,"wins":[286,267,243,204],"limit":0,"rounds":5960,"margin":4167}},{"title":"No reserve guard","r":{"count":1000,"wins":[248,270,273,209],"limit":0,"rounds":5323,"margin":3692}},{"title":"Repeat raids allowed","r":{"count":1000,"wins":[220,266,240,274],"limit":0,"rounds":5298,"margin":3584}},{"title":"Uncapped upgrades","r":{"count":1000,"wins":[263,287,235,215],"limit":0,"rounds":5347,"margin":3618}},{"title":"Nephalim Gate / 4","r":{"count":1200,"wins":[316,336,283,265],"limit":0,"rounds":6382,"margin":4416}},{"title":"Nephalim Gate / 3","r":{"count":1200,"wins":[432,404,364],"limit":0,"rounds":6309,"margin":4601}},{"title":"Nephalim Gate / 2","r":{"count":1200,"wins":[602,598],"limit":0,"rounds":6178,"margin":5162}},{"title":"Starfall Armada / 4","r":{"count":1200,"wins":[277,349,302,272],"limit":0,"rounds":5658,"margin":3090}},{"title":"Starfall Armada / 3","r":{"count":1200,"wins":[360,447,393],"limit":0,"rounds":5593,"margin":3206}},{"title":"Starfall Armada / 2","r":{"count":1200,"wins":[605,595],"limit":0,"rounds":5513,"margin":3710}},{"title":"Spire Syndicate / 4","r":{"count":1200,"wins":[324,298,313,265],"limit":0,"rounds":6221,"margin":3959}},{"title":"Spire Syndicate / 3","r":{"count":1200,"wins":[423,414,363],"limit":0,"rounds":6155,"margin":4175}},{"title":"Spire Syndicate / 2","r":{"count":1200,"wins":[582,618],"limit":0,"rounds":6044,"margin":4778}}];
const $=id=>document.getElementById(id),G=Game,{suits,modes,cards,beasts,score,cur,atk,def,has,coord,colors,harvest,total,styles}=G;
// The chosen pair is cosmetic. Turns, targeting and bot behavior always use seat IDs.
const explorers=[
 {name:'Rowan',hue:'Amber',color:'#ffca61',portrait:'p0',familiar:'Golden fox'},
 {name:'Mira',hue:'Teal',color:'#61e1d1',portrait:'p1',familiar:'Tide owl'},
 {name:'Torren',hue:'Red',color:'#ff8972',portrait:'p2',familiar:'Ember cub'},
 {name:'Lyra',hue:'Violet',color:'#d49cff',portrait:'p3',familiar:'Amethyst dragon'},
 {name:'Sylva',hue:'Green',color:'#8ae678',portrait:'hero4',familiar:'Briar fawn'},
 {name:'Kael',hue:'Blue',color:'#84b2ff',portrait:'hero5',familiar:'Frost bear'}
];
let people,pics,companionNames;
function assignRoster(c){
 const all=explorers.map((_,i)=>i);
 const roster=Array.isArray(c.roster)?[...new Set([...c.roster.filter(i=>all.includes(i)),...all])]:all;
 const seats=roster.map(i=>explorers[i]);
 people=seats.map(e=>e.name);pics=seats.map(e=>e.color);companionNames=seats.map(e=>e.familiar);
 return {...c,roster,names:people.slice(0,c.n)}
}
const icons={
 book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
 flask:'M9 3H15M10 3V10L4 19Q3 21 6 21H18Q21 21 20 19L14 10V3M8 14H16',
 sound:'M10 4L5 9H2V15H5L10 20ZM14 8Q18 12 14 16M17 4Q24 12 17 20',
 mute:'M10 4L5 9H2V15H5L10 20ZM15 9L21 15M15 15L21 9',
 plus:'M12 5V19M5 12H19',close:'M5 5L19 19M5 19L19 5',
 crown:'M2 6L7 10L12 4L17 10L22 6L19 17H5ZM6 20H18', 
 trophy:'M6 3H18V8C18 17 6 17 6 8ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 15V19M8 21H16M10 19H14',
 team:'M9 12A4 4 0 1 0 9 4A4 4 0 1 0 9 12M2 21V19Q2 15 9 15T16 19V21M16 5Q22 8 16 11M18 15Q22 16 22 20',
 hit:'M4 3L8 4L18 14L15 17L4 7ZM14 18L19 13M17 16L22 21M20 3L16 4L14 6L17 9L20 7ZM7 13L3 17L6 20L10 16M4 19L2 21M6 12L12 18',
 shield:'M12 2L20 5V11Q20 18 12 22Q4 18 4 11V5ZM12 6V18',
 gem:'M12 2L21 9L12 22L3 9ZM3 9H21M12 2L8 9L12 22L16 9Z',
 gate:'M3 21H21M5 21V10A7 7 0 0 1 19 10V21M9 21V10A3 3 0 0 1 15 10V21M12 2V5',
 undo:'M4 11Q10 4 17 9Q22 12 19 18M4 5V11H10',
 walk:'M12 2L16 12L22 12L13 15L12 22L10 15L2 12L9 10ZM12 2L10 12',
 slide:'M12 2V22M2 12H22M8 6L12 2L16 6M8 18L12 22L16 18M6 8L2 12L6 16M18 8L22 12L18 16',
 focus:'M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9ZM4 2V6M2 4H6M20 18V22M18 20H22',
 trade:'M3 8H21L16 3M21 16H3L8 21',next:'M5 12H19M13 6L19 12L13 18',arrow:'M9 5L16 12L9 19',log:'M6 4H19V20H6Q3 20 3 17V7Q3 4 6 4M7 4V20M10 8H16M10 12H15',
 info:'M12 22A10 10 0 1 0 12 2A10 10 0 1 0 12 22M12 11V17M12 7V7.3',
 pause:'M8 4V20M16 4V20',play:'M6 3L21 12L6 21Z',star:'M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z'
};
const I=k=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
const img=(id,cl='')=>`<img class="${cl}" alt="" draggable="false" src="${art[id]}">`;
const btn=(click,text,cl='',off=false,title='')=>`<button onclick="${click}" class="${cl}" ${off?'disabled':''} ${title?'title="'+title+'" aria-label="'+title+'"':''}>${text}</button>`;
const fig=(c,n)=>`<span class="fig" title="${suits[c]}">${img('t'+c)}${n}</span>`;
const opts=(a,idx)=>a.map((n,i)=>`<option value="${i}" ${i===idx?'selected':''}>${n}</option>`).join('');
const dlg=$('dialog'),saveKey='nephalimGate_v13';let g,cfg,historyList=[],action='walk',moves=[],choices=[],paused=false,speed=680,loop,music=true,ac,dialogFn=null,labToken=0,source=null,draft,marketColor,flash='';
function sound(kind){if(!music)return;try{ac??=new AudioContext();if(ac.state==='suspended')ac.resume();let f=({buy:[392,523,659],end:[392,294],hit:[135,92],slide:[247,330],use:[440,659],win:[330,440,494,659],focus:[554,830]})[kind]||[392];f.forEach((freq,i)=>{let osc=ac.createOscillator(),vol=ac.createGain(),t=ac.currentTime+i*.07;osc.type='sine';osc.frequency.value=freq;osc.connect(vol);vol.connect(ac.destination);vol.gain.setValueAtTime(.0001,t);vol.gain.exponentialRampToValueAtTime(.085,t+.014);vol.gain.exponentialRampToValueAtTime(.0001,t+.32);osc.start(t);osc.stop(t+.35)})}catch{}}
function save(){try{localStorage.setItem(saveKey,JSON.stringify({g,cfg,historyList,music,speed}))}catch{}}
function start(c){cfg=assignRoster(c);g=G.create(cfg);historyList=[];action='walk';source=null;paused=false;flash='';draw();save()}
function human(){return cfg.seats[g.turn]===0}
function modal(title,content,wide=false){clearTimeout(loop);$('dtitle').textContent=title;$('dcontent').innerHTML=content;dlg.className=wide?'wide':'';if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function dismiss(){labToken++;dlg.close();schedule()}
dlg.addEventListener('cancel',e=>{e.preventDefault();dismiss()});dlg.onclick=e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}};
$('close').innerHTML=I('close');
function nav(){ $('nav').innerHTML=btn('guide()',I('book')+'<span>How to play</span>','',false,'How to play')+btn('lab()',I('flask')+'<span>Bot lab</span>','',false,'Bot lab')+'<a href="./nephalim-gate-print-and-play.pdf" download="Nephalim Gate - Print and Play.pdf" aria-label="Download the Print and Play PDF, 15 pages" title="Download Print &amp; Play PDF · 15 pages · 11.3 MB" class="pdf-link"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3V15M7 10L12 15L17 10M3 15V20H21V15"/></svg><span>Print &amp; Play</span></a>'+btn('music=!music;nav();save();sound()',I(music?'sound':'mute'),'',false,music?'Mute sound':'Enable sound')+btn('newGame()',I('plus')+'<span>New game</span>','btn',false,'New game');$('nav').children[3].id='audio'}
function stats(p){return `<div class="flex stats"><span title="Attack">${I('hit')}${atk(p)}</span><span title="Shield">${I('shield')}${p.shield}</span><span title="Resources">${I('gem')}${total(p.r)}</span></div>`}
function avatar(p){return img(pawnArt(p),'portrait')}
function who(p){return cfg.seats[p.id]?'Bot':cfg.seats.filter(x=>!x).length===1?'You':'P'+(p.id+1)}
function heroRow(p){return `<button class="pawnrow ${p.id===g.turn?'active':''}" style="--pc:${pics[p.id]}" onclick="inspect(${p.id})" title="${p.name} • ${who(p)} • ${score(p)} VP">${avatar(p)}<div class="fill"><div class="row"><div class="flex" style="gap:5px"><span class="name">${p.name}</span><span class="tiny">${who(p)}</span></div><span class="score">${score(p)} ${I('trophy')}</span></div>${stats(p)}</div></button>`}
function viewGate(){const b=beasts[Math.min(4,g.wave)],count=g.ms.filter(m=>m.owner<0).length;
 return `<h3 class="heading">${I('gate')}Gate watch</h3><button class="gate-art" style="background-image:linear-gradient(#0001,#03121caa),url(${g.open?art['p'+(b.level+3)]:art[modes[g.mode].bg]});${g.open?'background-size:cover;background-position:center 40%':''}" onclick="bestiary()">${g.open?(count<3?'Next · '+b.name:'Gate at capacity'):'Gate dormant'}</button><div class="sub">${g.open?g.ms.length+' creatures in play. Select a tile or check the bestiary.':'Buy an artifact to awaken the gate.'}</div><div class="divider"></div>${btn('journal()',I('log')+'Event log<span class="fill"></span>'+I('arrow'),'link')}`}
function filter(k){return moves.filter(o=>o.k===k)}
function pickAction(k){action=k;source=null;flash='';draw()}
function draw(){
 clearTimeout(loop);let p=cur(g),m=modes[g.mode],you=human()&&!g.end;
 moves=G.options(g);choices=typeof action==='number'?filter('use').filter(o=>o.id===action&&(source===null||o.src===source)):filter(action);
 if(!you)choices=[];
 nav();$('title').textContent=m.name;document.title=m.name+' • Round '+g.round;
 if($('scene').dataset.bg!==m.bg){$('scene').dataset.bg=m.bg;$('scene').style.backgroundImage='url('+art[m.bg]+')'}
 $('roster').innerHTML=`<h3 class="heading">${I('team')}${m.team}</h3>`+g.ps.map(heroRow).join('');$('gate').innerHTML=viewGate();
 $('round').innerHTML=`<i class="rline"></i>Round ${g.round}<i class="sep"></i><span class="mid goal">${I('trophy')} ${m.goal} VP to win</span><i class="rline"></i>`;
 $('grid').innerHTML=G.spaces.map(cell).join('');renderRight(p,you);hint();schedule()
}
function at(i){return g.ps.concat(g.ms).filter(p=>p.at===i).sort((p,q)=>(q.id===g.turn)-(p.id===g.turn))}
function pickable(i){return choices.filter(o=>(action===21&&source===null?o.src:o.to)===i)}
function callsFamiliar(id){return id===25||id===26||id===29}
function pawnArt(p){return p.id<10?explorers[cfg.roster[p.id]].portrait:p.owner>=0?'f'+cfg.roster[p.owner]:'p'+(p.level+3)}
function summonNote(p,info){
 return `<div class="notice flex" style="--pc:${pics[p.id]}">${img('f'+cfg.roster[p.id],'portrait')}<div class="fill"><strong>${p.name}’s familiar · ${companionNames[p.id]}</strong><br><small>${info}</small></div></div>`
}
function summonHelp(p,owned){
 const pet=g.ms.find(m=>m.owner===p.id);
 if(pet)return summonNote(p,`In play at ${coord(pet.at)} · ${pet.hp} HP · ${pet.atk} attack. You can have one familiar at a time.`);
 return summonNote(p,owned?'Use your summoning card for 2 AP, then choose a highlighted tile. Diagonals count.':'Buy Call of Dust, Twin Moths or Violet Wyrm. In Owned, use the card for 2 AP to summon your companion.')
}
function cell(i){
 let c=g.grid[i],on=at(i),hot=pickable(i).length,t=tileText(i),tokens=on.slice(0,4).map((p,j)=>{
 let many=on.length>1,dim=on.length>2?42:53;
 let pos=many?`width:${dim}%;height:${dim}%;left:${on.length>2?6+j%2*46:3+j*40}%;top:${on.length>2?6+Math.floor(j/2)*46:7+j*33}%;`:'';
 return `<span class="pawn ${p.id===g.turn?'active':''} ${p.id>=10?'mon':''}" style="--pc:${pics[p.id]||pics[p.owner]||colors[p.color]};${pos}">${img(pawnArt(p))}${p.id>=10?'<span class="hp">'+p.hp+'</span>':''}</span>`
 }).join('');
 return `<button data-cell="${i}" class="cell ${c===-1?'void':'tile'} ${hot?'hot walkable':''} ${on.length?'occupied':''} ${action==='hit'?'danger':''}" style="${c===-1?'':'background-image:url('+art['t'+c]+')'}" onclick="chooseCell(${i})" onmouseenter="hint(${i})" onmouseleave="hint()" onfocus="hint(${i})" onblur="hint()" aria-label="${t}" ${c<0&&!hot?'tabindex="-1"':''}>${tokens}${hot?'<i class="ring"></i>':''}${on.length>4?'<span class="more">+'+(on.length-4)+'</span>':''}</button>`
}
function tileText(i){return [coord(i),suits[g.grid[i]]||(g.grid[i]===6?'Gate':'Gap'),...at(i).map(p=>p.name)].join(' · ')}
function hint(i){
 let p=cur(g),msg=g.end?'Game over. Select Results to see the final scores.':!human()?g.log[0].t:typeof action==='number'?cards[action].name+' · '+(action===21&&source===null?'Choose a tile to slide.':callsFamiliar(action)?'Place your familiar on a highlighted tile.':'Choose a highlighted destination.'):g.ap===0&&!choices.length?'End your turn to harvest surrounding tiles.':({walk:choices.length?'Choose a highlighted tile to move.':'Slide your tile or end your turn.',slide:'Choose a highlighted gap to slide into.',hit:'Select a marked target to attack.'})[action];
 if(human()&&flash&&!g.end)msg=flash;
 if(human()&&action==='walk'&&g.ap===0&&!g.end)msg='End your turn to harvest.'+(choices.length?' You can still walk for free.':'');
 if(i!=null&&g.grid[i]>=0||i!=null&&pickable(i).length){
  msg=tileText(i);let opt=pickable(i)[0];if(opt)msg+=' · '+(action==='walk'?'Move':action==='slide'?'Slide':action==='hit'?'Attack':'Use')+' '+opt.cost+' AP'+(opt.target!=null&&action==='walk'?' + hit':'');
 }
 $('hint').innerHTML=I('info')+'<span>'+msg+'</span>'
}
function resources(p){return '<div class="res">'+g.set.map(c=>fig(c,p.r[c])).join('')+'</div>'}
function renderRight(p,you){
 let b=filter('buy').length,h=harvest(g,p);
 const act=(k,ic,label,click,tip)=>btn(click||"pickAction('"+k+"')",I(ic)+label+(filter(k)[0]?.cost===0?'<span class="free">FREE</span>':''),'btn '+(k===action?'selected':''),!you||!filter(k).length,tip);
 let title=g.end?'Game over':who(p)==='You'?'Your turn':p.name+'’s turn';
 let side=you?btn('undo()',I('undo')+'Undo','',!historyList.length,'Undo last action'):btn('journal()',I('log'),'link',false,'Event log');
 let end=you?btn('end()', 'End turn '+I('next'),'btn gold end'):g.end?btn('winner()','Results','btn gold end'):btn('pauseBot()',I(paused?'play':'pause')+(paused?'Resume':'Pause'),'btn gold end');
 $('right').innerHTML=`<div class="row"><h2>${title}</h2>${side}</div><div class="row"><span class="tag mlabel" title="Action points">AP</span><div class="ap fill" title="${g.ap} actions left">${Array.from({length:5},(_,i)=>'<i class="pip '+(g.ap>i?'on':'')+'"></i>').join('')}</div><b class="accent">${g.ap}/5</b></div>
 <div class="divider mlabel"></div><div class="row mlabel"><span class="tag">Resources</span>${btn('trade()',I('trade')+' Trade','link',!you||!filter('trade').length,'Trade 2 of one color for 1 other • 1 AP')}</div>${resources(p)}
 <div class="divider mlabel"></div><div class="row mlabel"><span class="tag">Actions · 1 AP${g.mode===2?' base':' each'}</span>${btn('guide()',I('info'),'sub',false,'Action costs')}</div>
 <div class="actgrid ${g.mode===2?'city':''}">${act('walk','walk','Move',null,'Move to a touching tile • '+(has(p,20)&&!g.walk?0:1)+' AP')}${act('slide','slide','Slide',null,'Ride your tile into a gap • '+(g.mode===1&&!g.slide?0:1)+' AP')}${act('hit','hit','Attack',null,'Attack on your tile or one edge away • 1 AP')}${act('focus','focus','Gather',"direct('focus')",'Take one resource from your tile • 1 AP, once per turn')}${g.mode===2?act('build','gate','Build · 2',"direct('build')",'Spend one of each resource to build a spire • 2 AP'):''}</div>
 ${btn('market()',img('a13')+'Artifacts'+(p.cards.length?' ('+p.cards.length+')':'')+(b&&you?'<span class="badge">'+b+'</span>':'')+'<span class="fill"></span>'+I('arrow'),'btn market')}
 ${end}<div class="mid harvest mfull">${g.end?btn('newGame()','New game','link'):!human()?btn('cycleSpeed()','Bot speed ×'+(speed===680?1:speed===250?3:10),'link')+btn('oneStep()','Step','link',!paused):'Harvest '+(g.set.filter(c=>h[c]).map(c=>fig(c,'+'+h[c])).join('')||'none')+' '+btn('trade()',I('trade'),'link mobiletrade',!filter('trade').length,'Trade resources')}${btn('journal()',I('log'),'link mobiletrade',false,'Open log')}</div>`;
 $('right').firstElementChild.lastElementChild.id='undo'
}
function chooseCell(i){
 let arr=pickable(i);if(!arr.length){if(g.grid[i]>=0)inspectTile(i);return}
 if(action===21&&source===null){source=i;draw();return}
 if(arr.length>1){modal('Choose a target',arr.map(o=>{let p=entity(o.target);return btn('execute('+moves.indexOf(o)+')',img(pawnArt(p))+p.name+' · '+(p.id<10?p.shield+' shield':p.hp+' HP'),'btn option')}).join(''));return}
 execute(moves.indexOf(arr[0]))
}
function entity(id){return id<10?g.ps[id]:g.ms.find(m=>m.id===id)}
function direct(k){execute(moves.findIndex(o=>o.k===k))}
function undo(){if(!historyList.length||!human())return;g=historyList.pop();action='walk';source=null;flash='';draw();save()}
function execute(i,boost){
 if(!human()||g.end||!moves[i])return;
 let o=moves[i];if(o.k==='buy')o.boost=boost??1;
 if(dlg.open)dismiss();
 if(o.k==='end')historyList=[];else historyList.push(structuredClone(g));commit(o)
}
function commit(o){
 let prev=g.turn;G.apply(g,o);sound(g.end?'win':o.k);source=null;
 action=o.k==='hit'&&G.options(g).some(a=>a.k==='hit')?'hit':'walk';
 flash=o.k==='end'||o.k==='walk'||o.k==='slide'?'':g.log[0].t;
 draw();save();
 if(g.end)winner();
 else if(o.k==='buy'&&human()&&callsFamiliar(o.id)&&moves.some(v=>v.k==='use'&&v.id===o.id)){
  modal('Summon your familiar?',`${summonNote(cur(g),cards[o.id].text)}<p>You have ${g.ap} AP left. Choose a highlighted tile after selecting Summon. You can also use this card later from Artifacts → Owned.</p>${btn('activate('+o.id+')','Summon now · 2 AP','btn gold')}${btn('dismiss()','Later','btn')}`)
 }
 else if(o.k==='end'&&human()&&cfg.seats.filter(b=>!b).length>1&&prev!==g.turn)modal('Pass to '+cur(g).name,`<div class="mid" style="--pc:${pics[g.turn]}">${avatar(cur(g))}<h2>Round ${g.round}</h2></div>${btn('dismiss()','Start turn','btn gold')}`)
}
function end(){direct('end')}
function schedule(){clearTimeout(loop);if(!human()&&!g.end&&!paused&&!dlg.open)loop=setTimeout(oneStep,speed)}
function pauseBot(){paused=!paused;draw()}
function cycleSpeed(){speed=speed===680?250:speed===250?64:680;draw();save()}
function oneStep(){clearTimeout(loop);if(dlg.open||human()||g.end)return;commit(G.bot(g,cfg.seats[g.turn]-1,moves))}
function journal(){modal('Event log',`<div class="row"><span class="tag">Round ${g.round} · Seed ${g.original}</span>${btn('bestiary()','Bestiary '+I('arrow'),'link')}</div><div>${g.log.map(x=>'<div class="logentry"><small>R'+x.round+'</small><span style="color:'+(pics[x.k]||'#eff5ef')+'">'+x.t+'</span></div>').join('')}</div>`)}
function inspect(i){
 const p=g.ps[i];modal(p.name+' · '+who(p),`<div class="row" style="--pc:${pics[i]}">${avatar(p)}<div class="fill">${I('hit')} ${atk(p)} attack &nbsp; ${I('shield')} ${p.shield} shield <br><small>Base stats ${p.power} / ${p.wall} · ${coord(p.at)}</small></div><h2 class="accent">${score(p)} VP</h2></div>${resources(p)}<div>${p.trophies} VP from hunts · ${p.spires*2} VP from spires · ${p.cards.length} artifacts</div>${p.ward||p.ice||p.mute?'<p>'+[p.ward?'Next hit blocked':'',p.ice?'Cannot deal damage':'',p.mute?'Activations silenced':''].filter(Boolean).join(' • ')+'</p>':''}${p.cards.map(id=>cardLine(id,'info')).join('')}${btn('bestiary()','Creatures in play '+I('arrow'),'link')}`)
}
function creature(m){return `<div class="flex field" style="--pc:${pics[m.owner]||colors[m.color]}">${img(pawnArt(m),'portrait')}<div class="fill"><strong>${m.name}</strong> · ${coord(m.at)}${m.owner>=0?'<br><small>'+companionNames[m.owner]+' · Speed 2</small>':''}<br><small>${m.hp} HP · ${suits[m.color]} · ${m.atk} attack · ${m.armor} armor · ${m.vp} VP</small></div></div>`}
function inspectTile(i){
 let c=g.grid[i];modal(coord(i)+' · '+(suits[c]||'Neutral gate'),`<div class="flex">${img('t'+c,'portrait')}<p>${c===6?'This tile cannot slide. It adds nothing to a harvest.':'This tile produces 1 '+suits[c]+' for anyone harvesting here or one edge away.'}</p></div>${at(i).map(p=>p.id<10?heroRow(p):creature(p)).join('')}${btn('dismiss()','Back to board','btn')}`)
}
function bestiary(){modal('Gate watch',`<p>${g.ms.length?'Creatures act newest first.':'No creatures in play.'} The next guardian is level ${Math.min(5,g.wave+1)}.</p>${g.ms.map(creature).join('')}<div class="tag">Guardians</div>${beasts.map(m=>`<div class="flex">${img('p'+(m.level+3),'portrait')}<div><strong>${m.level} · ${m.name}</strong> · ${m.hp} HP · ${m.speed} steps · ${m.atk} attack · ${m.vp} VP<p class="sub">${m.text}</p></div></div>`).join('')}${btn("guide(2)",'Creature rules','link')}`)}
function trade(){let t=filter('trade');modal('Trade resources',`<p>Once per turn, spend 1 AP and two matching resources for one of a different color.</p>${resources(cur(g))}<div class="two">${t.map(o=>btn('execute('+moves.indexOf(o)+')',fig(o.src,2)+I('next')+fig(o.c,1),'btn')).join('')}</div>`)}
function winner(){let w=g.winners,top=g.ps[w[0]];modal(w.length===1?top.name+' wins!':'Shared victory',`<div class="mid" style="--pc:${pics[top.id]}">${w.map(i=>avatar(g.ps[i])).join('')}<h2 class="accent">${score(top)} VP</h2></div><p class="mid">${modes[g.mode].name} · Round ${g.round}${g.end==='limit'?' · Round limit':''}</p><div>${[...g.ps].sort((a,b)=>score(b)-score(a)).map(p=>`<div class="row logentry"><strong style="color:${pics[p.id]}">${p.name}</strong><small>${score(p)-p.trophies-2*p.spires} artifacts · ${p.trophies} hunts · ${2*p.spires} spires</small><b>${score(p)}</b></div>`).join('')}</div><div class="two">${btn('newGame()','New game','btn')}${btn('rematch()','Rematch','btn gold')}</div>${btn('journal()','Review game log','link')}`)}
function freshSeed(){return crypto.getRandomValues(new Uint32Array(1))[0]}
function rematch(){dismiss();start({...cfg,seed:freshSeed()})}
function cardLine(id,type){
 let a=cards[id],p=cur(g),owned=has(p,id),use=type==='use',info=type==='info',pos=moves.findIndex(o=>o.id===id&&o.k===(use?'use':'buy'));
 let status=info?(a.ap?a.ap+' AP':'Passive'):use?(!a.ap?'Passive':g.used.includes(id)?'Used':p.mute?'Silenced':g.ap<a.ap?'Need '+a.ap+' AP':callsFamiliar(id)&&g.ms.some(m=>m.owner===p.id)?'Familiar in play':id===28&&!g.ms.some(m=>m.owner===p.id)?'Summon a familiar first':pos<0?'Unavailable':(callsFamiliar(id)?'Summon':'Use')+' · '+a.ap+' AP'):owned?'Owned':G.price(g,id)+' '+suits[a.c];
 return `<button class="btn option" style="opacity:1;${info||pos<0||!human()?'cursor:default;background:#03121a55':'border-color:#a68955'}" ${info||pos<0||!human()?'disabled':'onclick="'+(use?'activate('+id+')':'buy('+pos+')')+'"'}>${img('a'+id)}<div class="fill"><div class="row"><span style="color:${colors[a.c]}">${a.name}</span><span class="accent" style="white-space:nowrap">${a.vp} VP</span></div><small>${a.text}</small><small style="color:${!info&&human()&&pos>=0?'#f6d38c':'#b6cbd0'};font-weight:650">${status} ${use||info?'':(a.ap?' · '+a.ap+' AP to use':' · Passive')} ${pos>=0&&human()&&!info?' ›':''}</small></div></button>`
}
function market(c){
 let p=cur(g),buy=filter('buy');c??=buy.length?cards[buy[0].id].c:p.cards.length?-1:g.set[0];marketColor=c;
 let ids=c===-1?p.cards:cards.filter(a=>a.c===c).map(a=>a.id);
 modal('Artifacts',`<div class="row"><div class="tag">${p.name} · ${g.ap} AP</div><small>Buy for 2 AP plus the listed resources</small></div><div class="tabs">${btn('market(-1)','Owned ('+p.cards.length+')','btn '+(c===-1?'selected':''))}${g.set.map(i=>btn('market('+i+')',img('t'+i)+suits[i]+' · '+p.r[i],'btn '+(i===c?'selected':''))).join('')}</div>${c===5||c<0&&ids.some(id=>cards[id].c===5)?summonHelp(p,c<0):''}<div class="cardlist">${ids.map(id=>cardLine(id,c<0?'use':'buy')).join('')}</div><p>${c===-1?(p.cards.length?'Each active artifact can be used once per turn. Passives work automatically.':'You have no artifacts yet. Open a color above to see its market.'):'Any level is available. Each purchase gives two permanent stat points, up to 3 attack and 5 base shield.'}</p>${btn('dismiss()','Return to board','btn')}`,true)
}
function buy(i){
 let a=cards[moves[i].id],p=cur(g),seen=new Set(),arr=[];
 for(let d of [1,2,0]){
  let u=Math.min(3-p.power,d),v=Math.min(5-p.wall,2-u);
  if(seen.has(u+':'+v))continue;seen.add(u+':'+v);
  arr.push(btn('execute('+i+','+d+')',I('hit')+' '+(p.power+u)+' attack '+I('shield')+' '+(p.wall+v)+' base shield '+I('arrow'),'btn '+(arr.length?'':'gold')))
 }
 modal('Buy '+a.name,`${cardLine(a.id,'info')}<p>Spend <strong>${G.price(g,a.id)} ${suits[a.c]} and 2 AP</strong>. Choose your new base stats to confirm. Attack changes now. Shield refreshes at the start of your next turn. Unused upgrades expire at the caps.</p>${arr.join('')}${btn('market(marketColor)','Back to market','link')}`)
}
function activate(id){
 let arr=filter('use').filter(o=>o.id===id);
 if(!arr.length)return;
 if(arr[0].c!=null){modal(cards[id].name,'<p>'+cards[id].text+'</p><div class="two">'+arr.map(o=>btn('execute('+moves.indexOf(o)+')',fig(o.c,suits[o.c]),'btn')).join('')+'</div>');return}
 if(arr[0].to==null){execute(moves.indexOf(arr[0]));return}
 dismiss();pickAction(id)
}
function newGame(){draft={...cfg,roster:[...cfg.roster],seats:[...cfg.seats],set:[...cfg.set],seed:freshSeed()};setup()}
function switchMode(mode){draft.mode=mode;draft.set=[...modes[mode].set];setup()}
function setCount(n){draft.n=n;draft.seats=Array.from({length:n},(_,i)=>draft.seats[i]??1);setup()}
function suitToggle(c){let set=draft.set;if(set.includes(c))set.splice(set.indexOf(c),1);else if(set.length<4)set.push(c);setup(true)}
function pairImages(k){
 return `<span class="pair-pics">${img(explorers[k].portrait)}${img('f'+k)}</span>`
}
function seatTile(s,i){
 const k=draft.roster[i],e=explorers[k];
 return `<div class="seat-tile" style="--pc:${e.color}">
  <button class="who-picks" id="pair${i}" onclick="pairMenu(${i})" aria-label="Change pawn for player ${i+1}, ${e.name} and ${e.familiar}">
  ${pairImages(k)}<span class="seat-title"><strong>${e.name}</strong><small>Change ${I('arrow')}</small></span>
  </button>
  <label><span>Player ${i+1}${i===0?' · starts':''}</span><select id="seat${i}" aria-label="Player ${i+1} control" onchange="draft.seats[${i}]=+this.value">${opts(['Human',...styles.map(v=>v+' bot')],s)}</select></label>
 </div>`
}
function pairMenu(i){
 const open=!!dlg.querySelector('details[open]');
 const choices=explorers.map((e,k)=>{
  const j=draft.roster.indexOf(k),taken=j<draft.n,active=i===j;
  const tag=active?'Selected':taken?'Swap with P'+(j+1):'Choose';
  return `<button style="--pc:${e.color}" data-pawn="${k}" aria-pressed="${active}" class="pair-choice" onclick="choosePair(${i},${k},${open})">
    ${pairImages(k)}<strong>${e.name}</strong><span>${e.familiar}</span><small>${e.hue} · ${tag}</small>
  </button>`
 }).join('');
 modal('Player '+(i+1)+' · Choose a pawn',`<p>Pick an explorer and their familiar. All six colors play by the same rules. Choosing another player’s pair swaps your pawns.</p><div class="pair-grid">${choices}</div>${btn('setup('+open+')','Back to setup','btn')}`,true);
 dlg.querySelector('[aria-pressed="true"]').focus({preventScroll:true})
}
function choosePair(i,k,open){
 const r=draft.roster,j=r.indexOf(k);
 [r[i],r[j]]=[r[j],r[i]];
 setup(open);$('pair'+i).focus({preventScroll:true})
}
function setup(open=false){
 let d=draft,m=modes[d.mode];modal('New game',`<div class="worlds">${modes.map((m,i)=>`<button class="poster ${i===d.mode?'selected':''}" style="background-image:url(${art[m.bg]})" onclick="switchMode(${i})">${m.name}<small>${m.goal} VP</small></button>`).join('')}</div>
 <div class="notice">${m.rule}</div>
 <div class="row"><span class="tag">Players</span><div class="tabs">${[2,3,4].map(i=>btn('setCount('+i+')',i,'btn '+(d.n===i?'selected':''))).join('')}</div></div>
 <div class="seat-grid">${d.seats.map(seatTile).join('')}</div>
 <div class="tabs">${btn('fillSeats(0)','All human','btn small')}${btn('fillSeats(1)','Watch bots','btn small')}${btn('fillSeats(2)','Solo vs bots','btn small')}</div>
 <details ${open?'open':''}><summary>Tile families & layout · ${d.set.length} of 4</summary><p class="sub">Deselect a family to replace it. Each match shuffles the four colors on the original pattern.</p><div class="tabs" style="margin:10px 0">${suits.map((v,i)=>btn('suitToggle('+i+')',img('t'+i)+v,'btn '+(d.set.includes(i)?'selected':''),!d.set.includes(i)&&d.set.length===4)).join('')}</div><div class="two"><label>Layout<select onchange="draft.shuffle=!!+this.value">${opts(['Original pattern','Shuffle outer tiles'],d.shuffle?1:0)}</select></label><label>Random seed<input type="number" min="0" max="4294967295" value="${d.seed}" onchange="draft.seed=Number(this.value)>>>0"></label></div></details>
 ${btn('launch()','Start game '+I('next'),'btn gold',d.set.length!==4)}<small>Starting replaces the current game. Close this window to resume.</small>`,true)
}
function fillSeats(t){draft.seats=draft.seats.map((_,i)=>t===0?0:t===1?i+1:i===0?0:i+1);setup()}
function launch(){dismiss();start(draft)}
const rules=[
 ['Take a turn',`<h3>Choose your pawn</h3><p>In New game, select Change beside any explorer. Each color has its own familiar. Choose any pair, even if its color is missing from the floor. To call a familiar, include Summoning among the four active families.</p><a class="btn print-guide" href="./nephalim-gate-two-more-explorers.pdf" download="Nephalim Gate - Two More Explorers.pdf"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3V15M7 10L12 15L17 10M3 15V20H21V15"/></svg>Add the green and blue pawns <small>2 pages</small></a><h3>Collect artifacts and hunt guardians</h3><p>Reach the victory point goal first. Count each artifact’s level, your trophy points and any spires. At the end of round 18, highest score wins and ties share victory.</p>
 <h3>Spend up to 5 action points</h3><p><strong>Move · 1 AP.</strong> Step onto any touching tile, even diagonally. Entering an enemy’s tile includes a free hit on one eligible occupant. Select the highlighted destination.</p>
 <p><strong>Slide · 1 AP.</strong> Move your colored tile into a gap one edge away. All riders travel with it. The central gate stays fixed.</p>
 <p><strong>Gather · 1 AP.</strong> Take one resource matching your current colored tile, once a turn. <strong>Trade · 1 AP.</strong> Exchange two matching resources for one of a different active color, once a turn.</p>
 <p><strong>Attack · 1 AP.</strong> Hit on your tile or one edge away. <strong>Artifacts · 2 AP to buy.</strong> Pay the listed resources. Use owned powers for their printed AP cost.</p>
 <h3>End turn to harvest</h3><p>Take one resource from your tile and each tile sharing an edge. The gate produces nothing. Your harvest preview updates as you move. Up to two unspent AP become temporary shield. Everyone plays once counterclockwise, then creatures act. The lowest score starts the next round, with random ties.</p>`],
 ['Market and combat',`<h3>Choose a family in Artifacts</h3><p>Spend 3, 4, 5, 6 or 8 matching resources to buy a level 1, 2, 3, 4 or 5 artifact. Go straight to any level. One copy of each per player. Add two permanent points to base attack or shield in any combination, capped at 3 and 5 respectively. Attack applies now, shield at your next refresh.</p><p>Use active cards once per turn, even on the purchase turn. Passives are automatic. Range counts steps including diagonals across gaps. Press Escape or choose Move to cancel targeting.</p><h3>When a hit lands</h3><p>Shield absorbs damage first. Excess takes up to two resources, one per point from the largest stock each time. Break ties in the family order Attack, Defense, Magic, Scavenge, Movement, Summoning. If the target was empty before the hit, excess takes their lowest-level artifact you lack. Break ties in the same order. Creatures discard their loot. Lost cards cost VP and their ability, but base upgrades stay.</p><p>Each rival can be hit only once on your turn, including entry hits. You can still share a tile. Creature targets have no hit limit. Nobody is eliminated.</p>`],
 ['Guardians',`<h3>Wake the gate</h3><p>After the first artifact purchase, a guardian arrives on the gate at each round’s end before creatures act, up to three guardians in play. Start at level 1 and increase per arrival to level 5, then repeat 5. Its color is random among active families.</p><p>Newest creature first, follow the shortest connected edge path to the nearest reachable rival. Prefer higher VP in a tie, then draw lots. Stop on that player and hit once if reached. If no path, stay put. A ranged creature that hasn’t hit can strike one player in reach at random. Armor absorbs 1 on the next hit and clears.</p><h3>Loot and trophies</h3><p>Take a resource of the creature’s color per health removed. Take the trophy VP for the final blow.</p><h3>Summon a familiar</h3><a class="btn print-guide" href="./nephalim-gate-familiars.pdf" download="Nephalim Gate - Familiar Sheet.pdf"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3V15M7 10L12 15L17 10M3 15V20H21V15"/></svg>Print the familiar sheet <small>1 page</small></a><p>With Summoning in play, open <strong>Artifacts → Summoning</strong>. Spend 2 AP and the listed purple resources to buy Call of Dust, Twin Moths or Violet Wyrm. Choose <strong>Summon now</strong> or open <strong>Artifacts → Owned</strong> later. Spend 2 AP to place your familiar on a touching tile, including diagonals.</p><p>Your portrait identifies your companion. The card sets its health and attack. One familiar per player can be in play. It moves up to two steps toward the nearest reachable rival in the creature phase and hits on arrival. You cannot hit your own familiar. Damaging a familiar gives Summoning resources and defeating it gives no VP. Its loot returns to the bank. After it leaves play, you can use a summoning card again.</p>`]
];
function guide(t=0){
 let m=modes[g.mode];modal('How to play',`<a class="btn print-guide" href="./nephalim-gate-print-and-play.pdf" download="Nephalim Gate - Print and Play.pdf"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3V15M7 10L12 15L17 10M3 15V20H21V15"/></svg>Download Print &amp; Play PDF <small>15 pages · 11.3 MB</small></a><div class="tabs">${rules.map(([v],i)=>btn('guide('+i+')',v,'btn '+(i===t?'selected':''))).join('')}${btn('journal()','Log','btn')}</div><div class="rule">${t===0?'<div class="notice"><strong>'+m.name+'</strong> · '+m.rule+'</div>':''}${rules[t][1]}</div>${t===2?btn('bestiary()','View bestiary','btn'):btn('guide('+(t+1)+')','Next · '+rules[t+1][0]+' ›','btn')}${btn('dismiss()','Return to board','link')}`)
}
function bars(wins,n,labels=people){return wins.map((v,i)=>`<div class="labrow" style="--pc:${pics[i]}"><span>${labels[i]}</span><div class="bar"><i style="width:${v*100/n}%"></i></div><b>${(v*100/n).toFixed(1)}%</b></div>`).join('')}
function outcome(r,title){return `<div class="stack"><div class="tag">${title} · ${r.count} games</div>${bars(r.wins,r.count)}<div class="row"><small>${(r.rounds/r.count).toFixed(2)} rounds on average</small><small>${(r.margin/r.count).toFixed(2)} VP winning margin</small><small>${r.limit} at limit</small></div></div>`}
function lab(){
 modal('Bot lab',`<p>Run fast matches with the same game engine. Your current game stays paused. Results show win rates by starting seat.</p>
 <div class="two"><label>Edition<select id="lmode">${opts([...modes.map(m=>m.name),'Current draft & layout'],3)}</select></label><label>Seats<select id="ln">${opts([2,3,4],g.n-2)}</select></label><label>Bot strategies<select id="lst">${opts(['All balanced','Rotate mixed styles','All hunters','All collectors','All raiders'],0)}</select></label><label>Games<select id="lcount">${opts([50,200,500,1200],1)}</select></label><label>Initiative<select id="lorder">${opts(['Lowest VP first','Fixed first seat','Pass clockwise'],0)}</select></label><label>First seed<input type="number" id="lseed" value="714625"></label></div>
 ${btn('runLab()','Simulate games '+I('play'),'btn gold')}<div id="live"></div>
 <details><summary>See the balance decisions · 25,200 games</summary><div class="stack">${outcome(results[2].r,'Fixed order & color positions')}<p>The first seat won 61.4% of games with fixed starts and fixed color positions. We kept the first-to-goal finish and gave the lowest scorer the next start, randomizing tied starts and family placement.</p>${[9,12,15].map(i=>outcome(results[i].r,results[i].title)).join('')}<p>Allowing repeat attacks raised raids from about 8 to 17.5 per game. We limited hits to one per rival each turn. Attacks on creatures remain unrestricted. Heuristic bots test incentives and cannot establish human balance.</p></div></details>${btn('newGame()','Set up a live bot game','link')}`,true)
}
async function runLab(){
 let token=++labToken,mode=+$('lmode').value,n=+$('ln').value+2,count=[50,200,500,1200][+$('lcount').value],s=+$('lst').value;
 let conf={mode:mode===3?g.mode:mode,...(mode===3?{set:g.set,shuffle:!!cfg.shuffle}:{}),n,seed:+$('lseed').value>>>0,mix:s===1,styles:Array(n).fill(s<2?0:s-1),opt:{order:['last','fixed','back'][+$('lorder').value]}};
 let sum={count,wins:Array(n).fill(0),rounds:0,margin:0,limit:0},live=$('live');
 for(let i=0;i<count;i+=10){
  if(token!==labToken||!live.isConnected)return;
  live.innerHTML=`<div class="tag">Simulating ${i} / ${count}</div><progress style="width:100%" max="${count}" value="${i}"></progress>`;
  await new Promise(r=>setTimeout(r,1));
  let r=G.batch(conf,10,i);sum.wins.forEach((v,j)=>sum.wins[j]+=r.wins[j]);for(let k of ['rounds','margin','limit'])sum[k]+=r[k]
 }
 if(token===labToken)live.innerHTML=outcome(sum,modes[conf.mode].name)+'<small>Seed '+conf.seed+' · '+['Balanced','Mixed','Hunters','Collectors','Raiders'][s]+' · '+conf.opt.order+' start. Tied games split credit.</small>'
}
document.addEventListener('keydown',e=>{if(dlg.open||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='Escape'&&human())pickAction('walk');if(e.key.toLowerCase()==='z')undo()});
document.addEventListener('pointerdown',()=>{if(!human())clearTimeout(loop)},true);document.addEventListener('pointerup',()=>{if(!human())schedule()},true);document.addEventListener('pointercancel',()=>{if(!human())schedule()},true);
let restore;try{restore=JSON.parse(localStorage.getItem(saveKey))}catch{}
if(restore?.g){({g,cfg,music,speed,historyList}=restore);cfg=assignRoster(cfg);paused=!human();draw();if(g.end)winner()}else start({n:4,mode:0,seed:20004,seats:[0,1,2,3],set:modes[0].set});




