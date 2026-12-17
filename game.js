const art={"a0":"art/a0.jpg","a1":"art/a1.jpg","a10":"art/a10.jpg","a11":"art/a11.jpg","a12":"art/a12.jpg","a13":"art/a13.jpg","a14":"art/a14.jpg","a15":"art/a15.jpg","a16":"art/a16.jpg","a17":"art/a17.jpg","a18":"art/a18.jpg","a19":"art/a19.jpg","a2":"art/a2.jpg","a20":"art/a20.jpg","a21":"art/a21.jpg","a22":"art/a22.jpg","a23":"art/a23.jpg","a24":"art/a24.jpg","a25":"art/a25.jpg","a26":"art/a26.jpg","a27":"art/a27.jpg","a28":"art/a28.jpg","a29":"art/a29.jpg","a3":"art/a3.jpg","a4":"art/a4.jpg","a5":"art/a5.jpg","a6":"art/a6.jpg","a7":"art/a7.jpg","a8":"art/a8.jpg","a9":"art/a9.jpg","board0":"art/board0.jpg","board1":"art/board1.jpg","board2":"art/board2.jpg","city":"art/city.jpg","f0":"art/f0.jpg","f1":"art/f1.jpg","f2":"art/f2.jpg","f3":"art/f3.jpg","f4":"art/f4.jpg","f5":"art/f5.jpg","floor0":"art/floor0.jpg","floor1":"art/floor1.jpg","floor2":"art/floor2.jpg","floor3":"art/floor3.jpg","floor4":"art/floor4.jpg","floor5":"art/floor5.jpg","floor6":"art/floor6.jpg","floor7":"art/floor7.jpg","floor8":"art/floor8.jpg","hero4":"art/hero4.jpg","hero5":"art/hero5.jpg","mat-1":"art/mat-1.jpg","mat-2":"art/mat-2.jpg","mat-3":"art/mat-3.jpg","mat-4":"art/mat-4.jpg","mat-5":"art/mat-5.jpg","mat-6":"art/mat-6.jpg","p0":"art/p0.jpg","p1":"art/p1.jpg","p2":"art/p2.jpg","p3":"art/p3.jpg","p4":"art/p4.jpg","p5":"art/p5.jpg","p6":"art/p6.jpg","p7":"art/p7.jpg","p8":"art/p8.jpg","ruin":"art/ruin.jpg","sky":"art/sky.jpg","t0":"art/t0.jpg","t1":"art/t1.jpg","t2":"art/t2.jpg","t3":"art/t3.jpg","t4":"art/t4.jpg","t5":"art/t5.jpg","t6":"art/t6.jpg","t7":"art/t7.jpg","t8":"art/t8.jpg"}, results=[{"title":"Old prices, open combat","r":{"count":1000,"wins":[481,259,126,134],"limit":0,"rounds":5350,"margin":5261}},{"title":"Old prices, capped combat","r":{"count":1000,"wins":[689,172,120,19],"limit":0,"rounds":5603,"margin":6370}},{"title":"Lower prices, fixed start","r":{"count":1000,"wins":[573,232,159,36],"limit":0,"rounds":5177,"margin":5268}},{"title":"Pass start clockwise","r":{"count":1000,"wins":[307,252,243,198],"limit":0,"rounds":5375,"margin":3916}},{"title":"Lowest score starts","r":{"count":1000,"wins":[277,230,264,229],"limit":0,"rounds":5501,"margin":3967}},{"title":"Old prices, final order","r":{"count":1000,"wins":[279,253,239,229],"limit":0,"rounds":6058,"margin":4573}},{"title":"No reserve guard","r":{"count":1000,"wins":[245,246,267,242],"limit":0,"rounds":5509,"margin":3982}},{"title":"Repeat raids allowed","r":{"count":1000,"wins":[248,258,233,261],"limit":0,"rounds":5371,"margin":4271}},{"title":"Uncapped upgrades","r":{"count":1000,"wins":[256,260,259,225],"limit":0,"rounds":5457,"margin":3999}},{"title":"Nephalim Gate / 4","r":{"count":1200,"wins":[325,344,303,228],"limit":0,"rounds":6561,"margin":4737}},{"title":"Nephalim Gate / 3","r":{"count":1200,"wins":[432,420,348],"limit":0,"rounds":6436,"margin":4970}},{"title":"Nephalim Gate / 2","r":{"count":1200,"wins":[597,603],"limit":0,"rounds":6191,"margin":5378}},{"title":"Starfall Armada / 4","r":{"count":1200,"wins":[238,367,313,282],"limit":0,"rounds":5712,"margin":3732}},{"title":"Starfall Armada / 3","r":{"count":1200,"wins":[400,433,367],"limit":0,"rounds":5655,"margin":3743}},{"title":"Starfall Armada / 2","r":{"count":1200,"wins":[577,623],"limit":0,"rounds":5567,"margin":4056}},{"title":"Spire Syndicate / 4","r":{"count":1200,"wins":[303,354,309,234],"limit":0,"rounds":6286,"margin":4573}},{"title":"Spire Syndicate / 3","r":{"count":1200,"wins":[429,417,354],"limit":0,"rounds":6219,"margin":4344}},{"title":"Spire Syndicate / 2","r":{"count":1200,"wins":[579,621],"limit":0,"rounds":6081,"margin":4916}}];
const $=id=>document.getElementById(id),G=Game,{suits,modes,cards,beasts,score,cur,atk,def,has,coord,colors,harvest,total,styles}=G;
// Each pair contributes a floor family. Turn order and bot strategy stay with each seat.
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
// The print library is a separate page. Each play URL has one set of rules and its own save.
const params=new URLSearchParams(location.search);
const games=['','starfall','spire'],launchMode=Math.max(0,games.indexOf(params.get('game')));
const saveKey='nephalimGate_v15_'+launchMode,dlg=$('dialog');
const rootPDF=location.protocol==='file:'?'https://tilegame.buildbeyondbelief.com/':'./';
const pdfNames=['nephalim-gate-print-and-play','starfall-armada-print-and-play','spire-syndicate-print-and-play'];
const bookURL=i=>i?'?game='+games[i]:location.pathname;
const downloadIcon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3V15M7 10L12 15L17 10M3 15V20H21V15"/></svg>';
function pdfLink(file,title,label,cl='btn print-guide'){
 const external=location.protocol==='file:'?'target="_blank" rel="noopener"':'';
 return `<a class="${cl}" href="${rootPDF}${file}.pdf" download="${title}.pdf" ${external}>${downloadIcon} ${label}</a>`
}
const bookLink=(i,label,cl)=>pdfLink(pdfNames[i],modes[i].name+' - Print and Play',label,cl);
const pawnLink=()=>pdfLink('nephalim-gate-two-more-explorers','Nephalim Gate - Two More Explorers','Green &amp; blue pawns <small>2 pages</small>');
const familiarLink=()=>pdfLink('nephalim-gate-familiars','Nephalim Gate - Familiar Sheet','Familiar guide <small>1 page</small>');
const boardLink=()=>pdfLink('nephalim-gate-board','Nephalim Gate - Sliding Board','Board &amp; tiles <small>12 pages</small>');
const posterLink=()=>pdfLink('nephalim-gate-one-piece','Nephalim Gate - One-Piece Board','One-piece board <small>19¼ in</small>');
const baseLink=()=>`<a class="btn print-guide" href="${rootPDF}nephalim-gate-stands.zip" download="Nephalim Gate - Standee Holders.zip">${downloadIcon}3D bases &amp; first player marker <small>STL files</small></a>`;
const aidsLink=()=>pdfLink('nephalim-gate-table-aids','Nephalim Gate - Table Aids','Table aids &amp; practice <small>7 pages</small>');
const reserveLink=()=>pdfLink('nephalim-gate-reserve-tiles','Nephalim Gate - Reserve Tiles','Spare tiles &amp; counters <small>3 pages</small>');
const matLink=()=>pdfLink('nephalim-gate-player-mats','Nephalim Gate - Player Mats','Full size · 6 pages','btn gold');
const compactLink=()=>pdfLink('nephalim-gate-compact-mats','Nephalim Gate - Compact Mats','Two per sheet · 3 pages','btn');
function chooseMat(i){
 const a=explorers[i],preview=$('mat-preview');
 preview.src=art['mat-'+(i+1)];
 preview.alt=a.name+' and '+a.familiar+' player mat';
 $('mat-name').textContent=a.name+' · '+a.familiar+' · Full size · Page '+(i+1);
 $('mat-name').style.color=a.color;
 document.querySelectorAll('.mat-pick').forEach((el,j)=>el.setAttribute('aria-pressed',i===j?'true':'false'))
}
function expandMat(){
 const dialog=$('mat-zoom'),preview=$('mat-preview'),full=dialog.querySelector('img');
 full.src=preview.src;full.alt=preview.alt;dialog.showModal()
}
function printLibrary(){
 document.title='Print & Play · Nephalim Gate';
 document.body.classList.add('printing');
 $('scene').style.backgroundImage='url('+art.ruin+')';
 $('nav').innerHTML=`<a class="link print-back" href="${bookURL(launchMode)}">Back to game ${I('next')}</a>`;
 const main=document.querySelector('main');
 main.innerHTML=`<section class="shelf">
  <div><h2>Print &amp; Play</h2><p>New to the game? The Quick Start covers a turn on one page, with a glossary on the back. For a first game, follow the two practice rounds on page 4 of the rulebook.</p></div>
  <article class="panel featured"><img src="${art.board0}" alt="Sunken Archive sliding board"><div class="stack"><small class="tag">2–4 players · VP target, rounds or game timer</small><h3>Nephalim Gate</h3><p>In the complete game, print page 4 at 100% on US Letter and measure the scale bar. Choose mats from pages 17–22. Print card fronts on 23–26 and four copies of 27 for optional backs. A print shop can print the 19¼-inch One-Piece Board at actual size to save taping six sheets.</p>
   <div class="books">${bookLink(0,'Complete game · 33 pages','btn gold')}<a class="btn" href="${bookURL(0)}">Play game ${I('next')}</a></div>
   <div class="extras">${pdfLink('nephalim-gate-quick-start','Nephalim Gate - Quick Start','Quick start &amp; glossary <small>2 pages</small>')}${pdfLink('nephalim-gate-rulebook','Nephalim Gate - Rulebook','Rules &amp; glossary <small>8 pages</small>')}${pdfLink('nephalim-gate-print-check','Nephalim Gate - Print Check','Card print check <small>1 page</small>')}${pdfLink('nephalim-gate-tokens','Nephalim Gate - Tokens','Runes &amp; reminders <small>1 page</small>')}${pdfLink('nephalim-gate-guardian-pawns','Nephalim Gate - Guardian Pawns','Guardian pawns <small>1 page</small>')}${aidsLink()}${boardLink()}${reserveLink()}${posterLink()}${baseLink()}${pawnLink()}${familiarLink()}</div></div></article>
  <article class="panel mat-shelf" id="mats">
   <button class="mat-art" onclick="expandMat()" aria-label="Enlarge selected player mat" aria-haspopup="dialog"><img id="mat-preview" width="1080" height="810" alt=""><span aria-hidden="true">＋</span></button>
   <div class="stack"><small class="tag">Nephalim Gate · Dry erase</small><h3>Player mats</h3>
    <div class="mat-picks" role="group" aria-label="Preview a player mat">${explorers.map((a,i)=>`<button class="mat-pick" style="--hue:${a.color}" onclick="chooseMat(${i})" aria-controls="mat-preview"><img src="${art[a.portrait]}" alt="">${a.name}</button>`).join('')}</div>
    <strong id="mat-name" aria-live="polite"></strong>
    <p>The full mat trims to 10 × 7½ inches. Laminate it. Slide your AP marker from 5 toward 0 as you spend actions. Keep runes in colored piles and all artifacts face up. Pay the printed AP to use each active artifact once per turn. Add up the VP on your artifacts and the guardian pawns you collected.</p>
    <div class="books">${matLink()}${compactLink()}</div>
   </div>
  </article>
  <dialog id="mat-zoom" aria-label="Player mat preview" onclick="this.close()"><img alt=""><button autofocus>Close</button></dialog>
  <div><h3>More games for the same pieces</h3><p>If you already have the set, print pages 1–3 for the rules. Pages 5–10 add a matching board. Choose mats from pages 17–22 of the matching PDF for its scoring and turn reminders. Give each player the two cards from page 28 and keep the creature guide on page 29 by the board. Pages 30 and 31 cover card questions and tokens. Page 32 has spare guardians.</p></div>
  <div class="shelf-pair">${[1,2].map(i=>`<article class="panel"><div class="landscape" style="background-image:linear-gradient(transparent,#041018ee),url(${art[modes[i].bg]})"><h3>${modes[i].name}</h3></div><div class="stack"><p>${modes[i].rule}</p><div class="books">${bookLink(i,'Full PDF · 32 pages')}<a class="link" href="${bookURL(i)}">Play game ${I('next')}</a></div></div></article>`).join('')}</div>
 </section>`
 chooseMat(0)
 if(location.hash==='#mats')requestAnimationFrame(()=>document.getElementById('mats').scrollIntoView({block:'center'}))
}
const place=i=>G.place(g,i),whereAt=i=>G.locationOf(g,i);
let g,cfg,historyList=[],action='walk',moves=[],choices=[],paused=false,speed=680,loop,music=true,ac,dialogFn=null,labToken=0,source=null,draft,marketColor,flash='';
function sound(kind){if(!music)return;try{ac??=new AudioContext();if(ac.state==='suspended')ac.resume();let f=({buy:[392,523,659],end:[392,294],hit:[135,92],slide:[247,330],use:[440,659],win:[330,440,494,659],focus:[554,830]})[kind]||[392];f.forEach((freq,i)=>{let osc=ac.createOscillator(),vol=ac.createGain(),t=ac.currentTime+i*.07;osc.type='sine';osc.frequency.value=freq;osc.connect(vol);vol.connect(ac.destination);vol.gain.setValueAtTime(.0001,t);vol.gain.exponentialRampToValueAtTime(.085,t+.014);vol.gain.exponentialRampToValueAtTime(.0001,t+.32);osc.start(t);osc.stop(t+.35)})}catch{}}
function save(){try{localStorage.setItem(saveKey,JSON.stringify({g,cfg,historyList,music,speed}))}catch{}}
function formatName(){return g.length?G.lengths[g.length].label:''}
function formatLabel(){
 if(g.length==='time')return g.end?'Time up':G.gameExpired(g)?'Finish this turn':'Game '+clockValue(g.deadline);
 if(g.length==='rounds')return 'Most VP wins';
 return G.goal(g)+' VP to win'
}
function winRule(){
 const tie=' Tied leaders share victory.';
 if(g.length==='time')return 'Game timer · '+g.value+' minutes. When time runs out, finish the current turn. Most VP wins.'+tie;
 if(g.length==='rounds')return 'Play '+g.value+' round'+(g.value===1?'':'s')+'. After the last turn, most VP wins.'+tie;
 return 'First to '+G.goal(g)+' VP wins immediately.'+(g.opt.limit?' After round '+g.opt.limit+', most VP wins.'+tie:'')
}
function clockValue(deadline){
 const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));
 return Math.floor(left/60)+':'+String(left%60).padStart(2,'0')
}
function roundHeading(){
 const turn=g.turnDeadline!=null&&!g.end?' · Turn '+clockValue(g.turnDeadline):'';
 return `<i class="rline"></i>Round ${g.round}${g.opt.limit?' / '+g.opt.limit:''}<i class="sep"></i><span class="mid goal${g.turnDeadline&&g.turnDeadline-Date.now()<=10000||G.gameExpired(g)?' clock-low':''}">${I('trophy')} ${formatLabel()}${turn}</span><i class="rline"></i>`
}
function dialogClock(){
 const node=$('dialog-clock');
 const lines=[];
 if(g&&!g.end&&g.deadline)lines.push(G.gameExpired(g)?'Finish turn':'Game '+clockValue(g.deadline));
 if(g&&!g.end&&g.turnDeadline!=null)lines.push('Turn '+clockValue(g.turnDeadline));
 const text=lines.join('<br>');
 if(text!==node.innerHTML)node.innerHTML=text;
 node.classList.toggle('urgent',!!g&&((g.turnDeadline!=null&&g.turnDeadline-Date.now()<=10000)||G.gameExpired(g)))
}
function tick(){
 if(!g||g.end||(!g.deadline&&!g.seconds))return;
 if(G.closeWatch(g)){dlg.close();$('close').style.display='';draw();save();winner();return}
 if(G.turnExpired(g)){if(dlg.open)dlg.close();labToken++;historyList=[];commit({k:'end',cost:0});return}
 if(g.deadline||g.turnDeadline!=null){
  const expired=G.gameExpired(g);
  if(expired!==!!g.lastTurn){g.lastTurn=expired;draw();save()}
  $('round').innerHTML=roundHeading();if(dlg.open)dialogClock()
 }
}
setInterval(tick,250);
function start(c){
 if(c.mode===0&&!G.lengths[c.length])c={...c,length:'vp',value:16};
 const roster=c.roster||modes[c.mode].set.map(i=>G.pawnFamilies.indexOf(i));
 cfg=assignRoster({...c,roster});Object.assign(cfg,G.floorChoice(cfg));g=G.create(cfg);historyList=[];action='walk';source=null;paused=false;flash='';draw();save()}
function human(){return cfg.seats[g.turn]===0}
function modal(title,content,wide=false){clearTimeout(loop);dialogClock();$('dtitle').textContent=title;$('dcontent').innerHTML=content;dlg.className=wide?'wide':'';if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function dismiss(){if(g?.pending)return;if(g?.handoff){delete g.handoff;G.startTimer(g);$('round').innerHTML=roundHeading();save()}labToken++;dlg.close();schedule()}
dlg.addEventListener('cancel',e=>{e.preventDefault();dismiss()});dlg.onclick=e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}};
$('close').innerHTML=I('close');
function nav(){ $('nav').innerHTML=btn('guide()',I('book')+'<span>How to play</span>','',false,'How to play')+btn('lab()',I('flask')+'<span>Bot lab</span>','',false,'Bot lab')+`<a class="pdf-link" href="?print${g.mode?'&amp;game='+games[g.mode]:''}" aria-label="Print and Play" title="Print &amp; Play">${downloadIcon}<span>Print &amp; Play</span></a>`+btn('music=!music;nav();save();sound()',I(music?'sound':'mute'),'',false,music?'Mute sound':'Enable sound')+btn('newGame()',I('plus')+'<span>New game</span>','btn',false,'New game');$('nav').children[3].id='audio'}
function stats(p){return `<div class="flex stats"><span title="Attack">${I('hit')}${atk(p)}</span><span title="Shield">${I('shield')}${p.shield}</span><span title="Runes">${I('gem')}${total(p.r)}</span></div>`}
function avatar(p){return img(pawnArt(p),'portrait')}
function who(p){return cfg.seats[p.id]?'Bot':cfg.seats.filter(x=>!x).length===1?'You':'P'+(p.id+1)}
function heroRow(p){return `<button class="pawnrow ${p.id===g.turn?'active':''}" style="--pc:${pics[p.id]}" onclick="inspect(${p.id})" title="${p.name} • ${who(p)} • ${score(p)} VP">${avatar(p)}<div class="fill"><div class="row"><div class="flex" style="gap:5px"><span class="name">${p.name}</span><span class="tiny">${who(p)}</span></div><span class="score">${score(p)} ${I('trophy')}</span></div>${stats(p)}</div></button>`}
function viewGate(){const b=beasts[Math.min(4,g.wave)],count=g.ms.filter(m=>m.owner<0).length;
 return `<h3 class="heading">${I('gate')}Gate watch</h3><button class="gate-art" style="background-image:linear-gradient(#0001,#03121caa),url(${g.open?art['p'+(b.level+3)]:art[modes[g.mode].bg]});${g.open?'background-size:cover;background-position:center 40%':''}" onclick="bestiary()">${g.end?'Guardian guide':(G.lastRound(g)||G.gameExpired(g))?'No more arrivals':g.open?(count<3?'Next · '+b.name:'All 3 guardians in play'):'The Gate is sealed'}</button><div class="sub">${gateTiming()}</div><div class="divider"></div>${btn('journal()',I('log')+'Event log<span class="fill"></span>'+I('arrow'),'link')}`}
function filter(k){return moves.filter(o=>o.k===k)}
function pickAction(k){action=k;source=null;flash='';draw()}
function draw(){
 blocked='';
 clearTimeout(loop);let p=cur(g),m=modes[g.mode],you=human()&&!g.end;
 moves=G.options(g);choices=typeof action==='number'?filter('use').filter(o=>o.id===action&&(source===null||o.src===source)):filter(action);
 if(!you)choices=[];
 nav();$('title').textContent=m.name;document.title=m.name+' • Round '+g.round;
 if($('scene').dataset.bg!==m.bg){
  $('grid').style.backgroundImage='url('+art['board'+g.mode]+')';
  $('coords').innerHTML=['top','bottom','left','right'].map((side,j)=>`<div class="axis ${side}">${[...(j<2?'ABCDEFG':'1234567')].map(letter=>'<span>'+letter+'</span>').join('')}</div>`).join('');$('scene').dataset.bg=m.bg;$('scene').style.backgroundImage='url('+art[m.bg]+')'}
 $('roster').innerHTML=`<h3 class="heading">${I('team')}${m.team}</h3>`+g.ps.map(heroRow).join('');$('gate').innerHTML=viewGate();
 $('round').innerHTML=roundHeading();
 $('grid').innerHTML=G.spaces.map(cell).join('');renderRight(p,you);hint();if(g.pending)promptChoice();else schedule()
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
 if(pet)return summonNote(p,`${whereAt(pet.at)} · ${pet.hp} HP · ${pet.atk} attack. It chases rivals automatically and ignores you.`);
 if(p.cards.some(callsFamiliar))return summonNote(p,'Choose Use and pay 2 AP on your summoning card. Choose a highlighted tile. Diagonals count.');
 const available=[25,26,29].filter(id=>!G.owner(g,id)).map(id=>cards[id].name);
 return summonNote(p,available.length?'Uncover a summoning card, then pay 2 AP to use it. Available now · '+available.join(', ')+'.':'All three summoning cards are held. You need to steal one or wait for one to return to the vault.')
}
function cell(i){
 let c=g.grid[i],on=at(i),opts=pickable(i),hot=opts.length,t=tileText(i),tokens=on.slice(0,4).map((p,j)=>{
 let many=on.length>1,dim=on.length>2?42:53;
 let pos=many?`width:${dim}%;height:${dim}%;left:${on.length>2?6+j%2*46:3+j*40}%;top:${on.length>2?6+Math.floor(j/2)*46:7+j*33}%;`:'';
 return `<span class="pawn ${p.id===g.turn?'active':''} ${p.id>=10?'mon':''}" style="--pc:${pics[p.id]||pics[p.owner]||colors[p.color]};${pos}">${img(pawnArt(p))}${p.id>=10?'<span class="hp">'+p.hp+'</span>':''}</span>`
 }).join('');
 const from=action==='slide'?cur(g).at:action===21?source:null;
 const riding=from!==null&&from===i,arrow=hot&&from!==null;
 const dir=arrow?({1:0,7:90,'-1':180,'-7':270})[i-from]:0;
 const strike=hot&&isHit(opts[0]);
 const combat=strike?'<span class="strike" aria-hidden="true">'+I('hit')+'</span>':'';
 const marker=combat||(arrow?`<span class="slide-target" style="transform:rotate(${dir}deg)">${I('next')}</span>`:hot?'<i class="ring"></i>':'');
 return `<button data-cell="${i}" class="cell ${riding?'carriage':''} ${arrow?'track':''} ${c===-1?'void':'tile'} ${hot?'hot walkable':''} ${on.length?'occupied':''} ${action==='hit'?'danger':''}" style="${c===-1?'':'background-image:url('+art['floor'+c]+')'}" onclick="chooseCell(${i})" onmouseenter="if(matchMedia('(hover:hover)').matches)hint(${i})" onmouseleave="hint()" onfocus="if(this.matches(':focus-visible'))hint(${i})" onblur="hint()" aria-label="${hot?preview(i):t}" ${c<0&&!hot?'tabindex="-1"':''}>${tokens}${c===6?'<span class="gate-name">The Gate</span>':''}${marker}${on.length>4?`<span class="more" title="See everyone here" onclick="event.stopPropagation();inspectTile(${i})">+${on.length-4}</span>`:''}</button>`
}
function tileText(i,short=false){
 const riders=at(i);
 return [g.grid[i]===6?'The Gate':coord(i)+' · '+(suits[g.grid[i]]||'Gap'),...(short&&riders.length>2?[riders.length+' riders']:riders.map(p=>p.name))].join(' · ')
}
let blocked="";
// Explain the legal options from the engine. Nothing here spends AP.
function freeActions(){
 const names=[['walk','Move'],['slide','Slide']].filter(([k])=>filter(k).some(o=>!o.cost)).map(([,n])=>n);
 return names.length?'Free '+names.join(' and ')+' still available.':''
}
function whyAction(k){
 const p=cur(g),gate=g.grid[p.at]===6;
 if(!g.ap)return 'No AP left. '+(freeActions()||'End turn to harvest and pass play.');
 if(k==='trade')return g.trade?'You already traded this turn. Trade resets next turn.':'Trade needs two of one color. Gather or harvest to get a pair.';
 if(k==='focus')return g.focus?'Already gathered this turn. End turn still collects your harvest.':'The Gate gives no runes. Move to a colored tile to Gather.';
 if(k==='walk')return 'No touching tiles. Slide toward another platform to reconnect.';
 if(k==='slide')return gate?'The Gate needs a gap along an edge to slide.':'No gap along an edge. Move to another tile to slide.';
 if(k==='build'){
  if(p.spires>=2)return 'Both spires built. Earn the remaining VP from artifacts or guardians.';
  if(gate)return 'Build on a colored tile. Move off the Gate first.';
  if(g.ap<2)return 'Building a spire takes 2 AP. Save your runes for next turn.';
  return 'Build needs one of each color. Missing '+g.set.filter(i=>!p.r[i]).map(i=>suits[i]).join(', ')+'.'
 }
 if(p.ice)return 'Candy Prison prevents attacks and entry hits until your turn ends.';
 if(g.ps.some(q=>q!==p&&g.raided.includes(q.id)&&G.taxi(p.at,q.at)<=1))return 'Already hit that rival this turn. Entry hits count. Creatures can be hit again.';
 if(g.ms.some(m=>m.owner===p.id&&G.taxi(p.at,m.at)<=1))return 'You cannot attack your own familiar. Find a rival or a guardian.';
 if(filter('walk').some(o=>o.target!=null))return 'Attack reaches your tile or one edge away. You may make a free Attack on arrival.';
 return 'Attack needs an enemy on your tile or one edge away. Move closer first.'
}
function explain(k){
 if(!human()||g.end)return;
 blocked=whyAction(k);
 hint()
}
function gateTiming(){
 if(g.end)return 'Game over. See Results for final scores.';
 if(G.gameExpired(g))return 'Time is up. Finish this turn and harvest. Most VP wins. Skip Gate watch.';
 if((G.lastRound(g)||G.gameExpired(g)))return 'Final round. Highest VP wins after the last turn. No creature phase.';
 const count=g.ms.filter(m=>m.owner<0).length;
 if(!g.open)return 'The first explorer to uncover an artifact breaks the Gate’s seal. Guardians then hunt everyone.';
 if(count===3)return 'Three guardians are in play. The last player chooses the order at round end.';
 return 'A guardian arrives on the Gate at round end.'
}
function powerBlock(id,p=cur(g)){
 const a=cards[id],gate=g.grid[p.at]===6,pet=g.ms.some(m=>m.owner===p.id);
 if(!a.ap)return 'Passive · Always on';
 if(g.used.includes(id))return 'Used · Resets next turn';
 if(p.mute)return 'Sonic Key prevents active card use this turn';
 if(id<5&&p.ice)return 'Candy Prison prevents attacks this turn';
 if(id===14&&g.extra>=4)return 'All 4 shared Genesis copies spent';
 if(id===28&&!pet)return 'Summon your familiar first';
 if(callsFamiliar(id)&&pet)return 'Familiar in play · Limit one';
 if([7,12].includes(id)&&(p.ward||g.used.some(k=>k===7||k===12)))return 'You already used a Block card this turn';
 if(gate&&[8,11,14].includes(id))return 'Move off the Gate onto a colored tile';
 if(g.ap<a.ap)return 'Needs '+a.ap+' AP · '+g.ap+' left';
 if(filter('use').some(o=>o.id===id))return '';
 if(id<5){
  if(g.ps.some(q=>q!==p&&g.raided.includes(q.id)&&G.dist(q.at,p.at)<=[0,1,2,1,7][id]&&(id!==1||q.at!==p.at)))return 'Rival already hit this turn · Entry hits count';
  return ['','Needs an enemy on a touching tile','No eligible enemy within 2 steps','No eligible enemy within 1 step','No eligible enemy left this turn'][id]
 }
 if([9,10,17].includes(id)){
  if(g.ps.some(q=>q!==p&&G.dist(q.at,p.at)<=(id===10?1:2)))return id===17?'No harvest to copy in range':'Already affected · Penalties do not stack';
  return 'Move within '+(id===10?'1 step':'2 steps')+' of a rival'
 }
 if(id===13||id===18)return 'Gather or trade for a rune to copy';
 if(id===14)return 'Move beside a gap · Diagonals count';
 if(id===19)return 'Rivals have no runes to take';
 if(id===21)return 'No tile has an open edge';
 if(id===22)return 'Find a tile across one empty space in a straight line';
 if(id===23)return 'Move within 2 steps of another tile';
 if(id===27)return 'Needs a creature within 2 steps';
 if(callsFamiliar(id))return 'Move beside a tile · Diagonals count';
 return 'No legal target from '+place(p.at)
}
function powerReminder(id,p){
 if(G.reaches(g,score(p)+cards[id].vp))return 'Wins immediately';
 if(id===28&&!g.ms.some(m=>m.owner===p.id)){
  if([25,26,29].every(k=>G.owner(g,k)&&G.owner(g,k)!==p))return 'No familiar · All three summoning cards are taken';
  return 'Needs your familiar in play'
 }
 if((G.lastRound(g)||G.gameExpired(g))&&callsFamiliar(id))return 'Final round · No creature phase';
 if(id===14)return g.extra>=4?'VP only · All 4 copies spent':(4-g.extra)+' shared copies left';
 if([7,12].includes(id)&&(p.ward||has(p,id===7?12:7)))return 'Choose one Block card per turn';
 if(callsFamiliar(id)&&g.ms.some(m=>m.owner===p.id))return 'One familiar at a time';
 if(cards[id].ap&&g.ap<2+cards[id].ap)return 'Uncover now, use on a later turn';
 return ''
}
function targeting(){
 const id=action,p=cur(g);
 if(id==='slide')return g.grid[p.at]===6?'Slide the Gate along an arrow. All riders move with it.':(g.mode===1&&!g.slide?'Free slide · Gain 1 '+suits[g.grid[p.at]]+'. ':'')+'Follow an arrow. Everyone on your tile rides along.';
 if(id==='hit')return 'Attack on your tile or one edge away. One hit per rival each turn.';
 if(id===21)return source==null?'Long Arms · Pick a lit tile, then an arrow. Pay 1 AP when it slides.':'Long Arms · Slide '+place(source)+' and all its riders along an arrow.';
 if(id===14)return 'Genesis · Copy '+suits[g.grid[p.at]]+' onto a lit gap. '+(4-g.extra)+' of 4 copies left.';
 if(callsFamiliar(id))return 'Place '+companionNames[p.id]+' on a lit tile. '+((G.lastRound(g)||G.gameExpired(g))?'Final round has no creature phase.':'It acts at round end.');
 if(id===27)return 'Desummon · Remove a creature, even your own. Gain 2 Summoning, no VP.';
 if(id===17)return 'Spyglass · Choose a rival. Copy what they would harvest now.';
 if([9,10].includes(id))return cards[id].name+' · Choose a rival to affect on their next turn.';
 if(id<5)return cards[id].name+' · Pick an enemy. The one-hit limit still applies.';
 return cards[id].name+' · Move to a lit tile. Swords mark a free hit.'
}
function turnReminder(){
 const p=cur(g),c=g.grid[p.at];
 if(g.end)return 'Game over. Select Results to see the final scores.';
 if(!human())return paused?'Bots paused. Step through one action or select Resume.':g.log[0].t;
 if(G.gameExpired(g)&&action==='walk')return gateTiming();
 if(blocked)return blocked;
 if(action!=='walk')return targeting();
 if(!g.ap)return freeActions()?'0 AP · '+freeActions()+' Or end turn.':(flash&&flash.length<=63?flash+' End turn to harvest.':'End turn to harvest. Your AP and shield refresh next turn.');
 if(!G.walks(g,p.at).length)return 'No tile touches yours. Slide toward a neighbor to reconnect.';
 if(flash)return flash;
 if(p.ice||p.mute)return (p.ice?'Candy Prison blocks hits. ':'')+(p.mute?'Sonic Key blocks activations. ':'')+'Clears at turn end.';
 if((G.lastRound(g)||G.gameExpired(g)))return gateTiming();
 if(!choices.length)return whyAction('walk');
 if(g.mode===1&&!g.slide&&filter('slide').length)return c===6?'You can slide the Gate for free. It gives no runes.':'Your first Slide is free and earns 1 '+suits[c]+' rune.';
 if(g.mode===2&&filter('build').length)return 'Build a spire for 2 VP. Spend 2 AP and one rune of each color.';
 if(c===6)return 'The Gate can slide. Harvest colored tiles along its edges.';
 if(g.round===1&&!g.focus)return 'Gather 1 '+suits[c]+' rune here. '+(filter('walk').some(o=>o.target!=null)?'Swords mark an optional free Attack.':'Move to any lit tile, even diagonally.');
 if(filter('buy').length)return 'Choose Uncover or a lit rune color to see available artifacts.';
 if(g.ap===1)return 'One AP left. End now for +1 shield, or spend it before harvesting.';
 if(filter('use').length)return 'An owned power is ready. Choose Use to activate it.';
 if(filter('walk').some(o=>o.target!=null))return 'Swords mark optional free attacks. Each rival can be hit once per turn.';
 return 'Move to a lit tile, even diagonally. Harvest your tile and its edge neighbors.'
}
function lossSummary(p,d){
 const {shield,runes,ids}=G.losses(p,d),out=[];
 if(shield)out.push(shield+' shield');
 if(runes)out.push(runes+' rune'+(runes===1?'':'s'));
 if(ids.length)out.push(ids.length===1?cards[ids[0]].name:'one '+cards[ids[0]].vp+' VP artifact of your choice');
 return out.length?out.join(' + '):'nothing'
}
function hitPreview(o){
 const t=entity(o.target),p=cur(g),a=atk(p),d=o.k==='use'&&o.id<5?(o.id<3?a+1:a*2):a;
 if(t.id<10){
  if(t.ward)return t.name+' may spend a Block to cancel this hit.';
  const {shield,runes,ids}=G.losses(t,d);
  const take=[];
  if(runes)take.push(runes+' rune'+(runes===1?'':'s'));
  if(ids.length)take.push(ids.length===1?cards[ids[0]].name:'one '+cards[ids[0]].vp+' VP artifact (defender picks)');
  return t.name+' · '+(take.length?'Take '+take.join(' + '):shield?'Shield '+t.shield+' → '+(t.shield-shield):'No loot')
 }
 const take=Math.min(t.hp,Math.max(0,d-t.armor));
 return t.name+' · '+(!take?'Break armor':'+'+take+' '+suits[t.color]+(t.hp===take?' · +'+t.vp+' VP':' · '+(t.hp-take)+' HP left'))
}
function isEntry(o){return o.k==='walk'||(o.k==='use'&&[22,23,24].includes(o.id))}
function isHit(o){return o.target!=null&&(isEntry(o)||o.k==='hit'||o.k==='use'&&o.id<5)}
function preview(i){
 const opts=pickable(i),o=opts[0],p=cur(g);
 if(!o)return tileText(i,true);
 const where=(g.grid[i]===6?'The Gate':coord(i))+' · ';
 if(action===21&&source===null)return where+'Long Arms · '+opts.length+' open '+(opts.length===1?'edge':'edges')+' · '+at(i).length+' riders';
 const move=isEntry(o),name=move?'Move':action==='slide'?'Slide':action==='hit'?'Attack':cards[action].name;
 const info=where+name+' '+o.cost+' AP';
 if(move&&opts.length>1)return info+' · Optional free Attack · '+(opts.length===2?hitPreview(o):'Choose one enemy or skip');
 if(opts.length>1)return info+' · Choose one of '+opts.length+' targets';
 if(isHit(o))return info+(move?' + free hit':'')+' · '+hitPreview(o);
 if(move)return info+' · Harvest '+G.report(g,p,harvest(g,p,i));
 if(o.id===17){const q=entity(o.target);return info+' · Copy '+G.report(g,q,harvest(g,q))}
 if(o.id===27)return info+' · Remove '+entity(o.target).name+' for 2 Summoning, no VP';
 if(o.id===21||o.k==='slide'){
  const src=o.src??p.at,n=at(src).length;
  return info+' · '+(suits[g.grid[src]]||'Gate')+' · '+n+' rider'+(n===1?'':'s')+(o.cost||g.grid[src]===6?'':' · +1 rune')
 }
 if(o.target!=null)return info+' · '+entity(o.target).name+' · '+(o.id===9?'Cannot attack':'Cannot activate cards')+' next turn';
 return info+(o.id===14?' · Copy '+suits[g.grid[p.at]]:' · Place '+companionNames[p.id])
}
function hint(i){
 for(const node of $('coords').querySelectorAll('.lit'))node.classList.remove('lit');
 if(i!=null)for(const axis of $('coords').children)axis.children[axis.matches('.left,.right')?Math.floor(i/7):i%7].classList.add('lit');
 const over=i!=null&&(g.grid[i]>=0||pickable(i).length);
 const msg=over?preview(i):turnReminder(),cancel=human()&&!g.end&&action!=='walk';
 $('hint-text').textContent=msg;
 $('hint-cancel').hidden=!cancel
}
function actionControl(k,icon,label,click,tip,cls='btn'){
 const active=human()&&!g.end,o=filter(k)[0],missing=active&&!o;
 const caption=missing?whyAction(k):tip;
 const fn=missing?"explain('"+k+"')":click||"pickAction('"+k+"')";
 const cost=o?.cost===0?'<span class="free">FREE</span>':'';
 return `<button class="${cls} ${missing?'locked':''} ${k===action&&o?'selected':''}" data-action="${k}" onclick="${fn}" title="${caption}" aria-label="${label} · ${caption}" ${active?'':'disabled'}>${I(icon)}<span>${label}</span>${cost}${missing?'<small aria-hidden="true">?</small>':''}</button>`
}
function stock(p,interactive=false){
 return '<div class="res">'+g.set.map(c=>{
  const tag=interactive?'button':'span',ready=interactive&&human()&&filter('buy').some(o=>cards[o.id].c===c);
  return `<${tag} class="fig ${ready?'enough':''}" title="${suits[c]} · ${p.r[c]}${interactive?' · View artifacts':''}" ${interactive?'data-family="'+c+'" onclick="market(Number(this.dataset.family))"':''}><span class="resource-floor">${img('floor'+c)}${img('t'+c)}</span><span class="stock-count">${p.r[c]}</span><small>${suits[c]}</small></${tag}>`
 }).join('')+'</div>'
}
function resources(p){return stock(p)}
function renderRight(p,you){
 const buys=filter('buy').length,ready=new Set(filter('use').map(o=>o.id)).size,h=harvest(g,p);
 const guard=Math.min(g.ap,g.opt.guard??2);
 const title=g.end?'Game over':who(p)==='You'?'Your turn':p.name+'’s turn';
 const side=you?btn('undo()',I('undo')+'Undo','',!historyList.length,'Undo last action'):btn('journal()',I('log'),'link',false,'Event log');
 const trade=cl=>actionControl('trade','trade','Trade','trade()','Trade two matching runes for one other color · 1 AP',cl);
 const endBtn=you?btn('end()','End turn '+(guard?'<span class="guard-gain">'+I('shield')+'+'+guard+'</span>':'')+I('next'),'btn gold end',false,'End turn · Harvest '+G.report(g,p,h)+' · +'+guard+' shield from unspent AP'):g.end?btn('winner()','Results','btn gold end'):btn('pauseBot()',I(paused?'play':'pause')+(paused?'Resume':'Pause'),'btn gold end');
 const actions='<div class="artifact-actions">'+btn('market()','<span>Uncover</span><small>2 AP</small>','btn uncover'+(you&&buys?' can-act':''),false,'Uncover an artifact · Spend 2 AP and matching runes')+btn('market(-1)','<span>Use</span>'+(you&&ready?'<small>'+ready+' ready</small>':'<small>AP on card</small>'),'btn market'+(you&&ready?' can-act':''),false,'Use an artifact · Pay its printed AP once per turn')+'</div>';
 const fx=[p.ice?'Candy Prison':'',p.mute?'Sonic Key':'',p.ward?'Block available':''].filter(Boolean);
 const status=fx.length?'<button class="effect-label" onclick="inspect('+p.id+')">'+fx.join(' · ')+'</button>':'';
 $('right').innerHTML=`<div class="row"><h2>${title}</h2>${side}</div><div class="row points">${status||'<span class="tag">AP</span>'}<div class="ap fill" title="${g.ap} AP left">${Array.from({length:5},(_,i)=>'<i class="pip '+(g.ap>i?'on':'')+'"></i>').join('')}</div><b class="accent">${g.ap}/5</b></div>
 <div class="divider mlabel"></div><div class="row mlabel"><span class="tag">Runes</span>${trade('link')}</div>${stock(p,true)}
 <div class="divider mlabel"></div><div class="row mlabel"><span class="tag">Actions · 1 AP unless marked</span>${btn('guide()',I('info'),'sub',false,'Action costs')}</div>
 <div class="actgrid ${g.mode===2?'city':''}">${actionControl('walk','walk','Move',null,'Move to a lit tile. Swords mean you may Attack there for free.') }${actionControl('slide','slide','Slide',null,'Slide into a gap with all riders.') }${actionControl('hit','hit','Attack',null,'Attack on your tile or one edge away · 1 AP')}${actionControl('focus','focus','Gather',"direct('focus')",'Take one matching rune on your colored tile · 1 AP, once a turn')}${g.mode===2?actionControl('build','gate','Build · 2',"direct('build')",'Spend one of each color and 2 AP for 2 VP'):''}</div>
 ${actions}
 ${endBtn}<div class="mid harvest mfull">${g.end?btn('newGame()','New game','link'):!human()?btn('cycleSpeed()','Bot speed ×'+(speed===680?1:speed===250?3:10),'link')+btn('oneStep()','Step','link',!paused):'Harvest '+(g.set.filter(c=>h[c]).map(c=>fig(c,'+'+h[c])).join('')||'none')+' '+trade('link mobiletrade')}${btn('journal()',I('log'),'link mobiletrade',false,'Open log')}</div>`;
 $('right').firstElementChild.lastElementChild.id='undo'
}
function afterAction(o,p,wasOpen){
 if(g.end||o.k==='end')return '';
 if(o.k==='buy'){
  if(!wasOpen&&!G.lastRound(g)&&!G.gameExpired(g))return 'You broke the Gate’s seal. A guardian arrives on the Gate at round end and can hunt you.';
  if(cards[o.id].ap&&G.options(g).some(x=>x.id===o.id&&x.k==='use'))return cards[o.id].name+' is ready. Choose Use to activate it.';
  return cards[o.id].name+' · +'+cards[o.id].vp+' VP. Level gains apply immediately.'
 }
 if(o.k==='use'&&callsFamiliar(o.id))return companionNames[p.id]+' is '+whereAt(o.to)+'. '+((G.lastRound(g)||G.gameExpired(g))?'No creature phase this round.':'It chases a rival at round end.');
 if(isHit(o)||o.k==='use')return g.log[0].t;
 if(o.k==='focus')return 'Gathered 1 '+suits[o.c]+' rune. End turn still harvests your tile and its edge neighbors.';
 if((o.k==='slide'||o.id===21)&&g.grid[o.to]===6)return 'The Gate moved with its riders. '+(g.open?'Guardians will arrive here.':'Its seal is intact.');
 if(o.k==='slide')return (o.cost?'Everyone on the tile moved.':'Free slide · +1 '+suits[g.grid[p.at]]+'.')+' Check your new harvest before ending.';
 if(o.k==='walk'&&g.grid[p.at]===6)return 'You’re on the Gate. Harvest colored tiles along its edges.';
 return o.k==='walk'?'':g.log[0].t
}
function chooseCell(i){
 let arr=pickable(i);if(!arr.length){if(g.grid[i]>=0)inspectTile(i);return}
 if(action===21&&source===null){source=i;draw();return}
 if(arr.length>1){
  const step=isEntry(arr[0]);
  const prompt=step?'Move to '+place(i)+' · '+arr[0].cost+' AP':'Choose a target';
  modal(prompt,(step?'<p>You may make one free Attack on arrival. A hit counts toward your limit of one per rival this turn.</p>':'')+arr.map(o=>{
   if(o.target==null)return btn('execute('+moves.indexOf(o)+')','Move without attacking','btn skip-hit');
   const p=entity(o.target),label=isHit(o)?hitPreview(o):p.name+' · '+(o.id===17?G.report(g,p,harvest(g,p)):p.id<10?p.shield+' shield':p.hp+' HP');
   return btn('execute('+moves.indexOf(o)+')',img(pawnArt(p))+(step?'Attack · ':'')+label,'btn option')
  }).join(''));return
 }
 execute(moves.indexOf(arr[0]))
}
function entity(id){return id<10?g.ps[id]:g.ms.find(m=>m.id===id)}
function direct(k){execute(moves.findIndex(o=>o.k===k))}
function undo(){if(G.turnExpired(g)){tick();return}if(!historyList.length||!human()||g.pending||g.end)return;const deadline=g.turnDeadline;g=historyList.pop();if(deadline!=null)g.turnDeadline=deadline;g.manual=cfg.seats.map(x=>x===0);action='walk';source=null;flash='';draw();save()}
function execute(i,boost){
 if(G.turnExpired(g)){tick();return}
 if(!human()||g.end||!moves[i])return;
 let o=moves[i];
 if(o.k==='buy'){
  if(!G.canBuy(g,cur(g),cards[o.id])||g.ap<2){draw();market(cards[o.id].c);return}
  o.boost=boost??1
 }
 if(dlg.open)dismiss();
 if(o.k==='end')historyList=[];else historyList.push(structuredClone(g));commit(o)
}
function commit(o){
 const startAt=o.k==='slide'?cur(g).at:o.k==='use'&&o.id===21?o.src:null;
 let prev=g.turn,wasOpen=g.open;G.apply(g,o);sound(g.end?'win':o.k);source=null;
 action=o.k==='hit'&&G.options(g).some(a=>a.k==='hit')?'hit':'walk';
 flash=afterAction(o,cur(g),wasOpen);
 draw();save();
 if(startAt!==null&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const cells=$('grid').children,dest=cells[o.to],from=cells[startAt].getBoundingClientRect(),to=dest.getBoundingClientRect();
  dest.animate([{transform:`translate(${from.left-to.left}px,${from.top-to.top}px)`,zIndex:9},{transform:'translate(0,0)',zIndex:9}],{duration:human()?265:Math.min(245,speed*.8),easing:'cubic-bezier(.2,.7,.22,1)'});
 }
 if(g.pending)return;
 if(g.end)winner();
 else if(o.k==='buy'&&human()&&callsFamiliar(o.id)&&moves.some(v=>v.k==='use'&&v.id===o.id)){
  modal('Summon your familiar?',`${summonNote(cur(g),cards[o.id].text)}<p>You have ${g.ap} AP left. Choose a highlighted tile after selecting Summon. ${(G.lastRound(g)||G.gameExpired(g))?"This final round has no creature phase.":"At round end the last player chooses when your familiar chases the nearest rival."} You can also use this card later from Use.</p>${btn('activate('+o.id+')','Summon now · 2 AP','btn gold')}${btn('dismiss()','Later','btn')}`)
 }
 else if(o.k==='end'&&human()&&cfg.seats.filter(b=>!b).length>1&&prev!==g.turn)passScreen('Pass to '+cur(g).name,`<div class="mid" style="--pc:${pics[g.turn]}">${avatar(cur(g))}<h2>Round ${g.round}</h2></div>${btn('dismiss()','Start turn','btn gold')}`)
}
function passScreen(title,body){
 if(g.seconds){delete g.turnDeadline;g.handoff=true;$('round').innerHTML=roundHeading();save()}
 modal(title,body)
}
function promptChoice(){
 const choice=g.pending,p=g.ps[choice.player];
 $('close').style.display='none';
 if(choice.kind==='block'){
  modal(p.name+' · Block this hit?',`<div class="row">${avatar(p)}<strong>${choice.actor} hits for ${choice.d}</strong></div><p>If you take the hit, you lose ${lossSummary(p,choice.d)}. You can still block one later hit before your next turn.</p>${btn('answerChoice(true)','Block this hit','btn gold')}${btn('answerChoice(false)','Take the hit and save Block','btn')}`)
 }else if(choice.kind==='artifact'){
  const {shield,runes,ids}=G.losses(p,choice.d);
  const destination=choice.from==null?'the vault':g.ps[choice.from].name;
  const spent=[shield?shield+' shield':'',runes?runes+' rune'+(runes===1?'':'s'):''].filter(Boolean).join(' and ');
  modal(p.name+' · Choose an artifact',`<p>${choice.actor} hits for ${choice.d}. ${spent?'After losing '+spent+', you still have damage left. ':''}Give one of your lowest VP artifacts to ${destination}. You keep your levels.</p>${ids.map(id=>btn('answerChoice('+id+')',img('a'+id,'portrait')+'<span><strong>'+cards[id].name+' · '+cards[id].vp+' VP</strong><small>'+cards[id].text+'</small></span>','btn option watch-next give-artifact')).join('')}`)
 }else{
  modal('Gate watch · '+p.name+' chooses',`<p>Which creature acts next? Each acts once. Targets follow the chase rules and may change after each hit.</p>${g.remaining.map(id=>{
   const m=entity(id);
   return btn('answerChoice('+id+')',avatar(m)+'<span><strong>'+m.name+' · '+place(m.at)+'</strong><small>'+m.atk+' attack · '+chasePreview(m)+'</small></span>','btn option watch-next')
  }).join('')}`)
 }
}
function answerChoice(choice){
 const before=g.turn,round=g.round;
 if(!G.resolve(g,choice))return;
 dlg.close();$('close').style.display='';flash='';action='walk';source=null;draw();save();
 if(g.pending)return;
 if(g.end){winner();return}
 if(human()&&cfg.seats.filter(x=>!x).length>1&&(before!==g.turn||round!==g.round))
  passScreen('Pass to '+cur(g).name,`<h2>Round ${g.round}</h2>${btn('dismiss()','Start turn','btn gold')}`)
}
function end(){direct('end')}
function schedule(){clearTimeout(loop);if(!g.pending&&!human()&&!g.end&&!paused&&!dlg.open)loop=setTimeout(oneStep,speed)}
function pauseBot(){paused=!paused;draw()}
function cycleSpeed(){speed=speed===680?250:speed===250?64:680;draw();save()}
function oneStep(){clearTimeout(loop);if(g.pending||dlg.open||human()||g.end)return;commit(G.bot(g,cfg.seats[g.turn]-1,moves))}
function journal(){modal('Event log',`<div class="row"><span class="tag">Round ${g.round} · Seed ${g.original}</span>${btn('bestiary()','Bestiary '+I('arrow'),'link')}</div><div>${g.log.map(x=>'<div class="logentry"><small>R'+x.round+'</small><span style="color:'+(pics[x.k]||'#eff5ef')+'">'+x.t+'</span></div>').join('')}</div>`)}
function guardianCollection(p){
 const claimed=(p.guardians||[]).map(l=>beasts[l-1]);
 const prior=p.trophies||0;
 const pawns=claimed.map(b=>'<div class="guardian-kept">'+img('p'+(b.level+3))+'<span>'+b.name+'</span><b>'+b.vp+' VP</b></div>').join('');
 const legacy=prior>0?'<small>'+prior+' VP from guardians defeated in an earlier version</small>':'';
 return (pawns?'<div><div class="tag">Defeated guardians</div><div class="collected">'+pawns+'</div></div>':'')+legacy
}
function inspect(i){
 const p=g.ps[i];modal(p.name+' · '+who(p),`<div class="row" style="--pc:${pics[i]}">${avatar(p)}<div class="fill">${I('hit')} ${atk(p)} attack &nbsp; ${I('shield')} ${p.shield} shield <br><small>Base attack ${p.power} · Base shield ${p.wall} · ${place(p.at)}</small></div><h2 class="accent">${score(p)} VP</h2></div>${resources(p)}${guardianCollection(p)}<div class="tag">Artifacts · ${p.cards.length}${g.mode===2?' · '+p.spires*2+' VP from spires':''}</div>${p.ward||p.ice||p.mute?'<p>'+[p.ward?'Block from '+(cards[p.blockSource]?.name||'Shield Bubble or Veil Umbrella')+' can cancel one hit of your choice before your next turn.':'',p.ice?'Cannot deal damage':'',p.mute?'Sonic Key prevents card activations this turn':''].filter(Boolean).join(' • ')+'</p>':''}${p.cards.map(id=>cardLine(id,'info')).join('')}${btn('bestiary()','Creatures in play '+I('arrow'),'link')}`)
}
function chasePreview(m){
 if(g.end)return 'The game is over.';
 if((G.lastRound(g)||G.gameExpired(g)))return 'No creature phase after the final round.';
 const {choices,d,byVP,destination}=G.pursuit(g,m),ranged=m.level>=4,who=choices.map(p=>p.name).join(', ');
 const close=at=>g.ps.filter(p=>G.dist(p.at,at)<=1);
 const reach=at=>ranged&&close(at).length?' It can still hit a nearby player.':'';
 if(!choices.length)return 'No path to '+(m.owner<0?'any player':'a rival')+'. Stays here.'+reach(m.at);
 if(choices.length>1)return 'Distance and VP are tied. The game draws randomly from '+who+'.';
 const q=choices[0],end=destination(q);
 const why=byVP?'Higher VP breaks the distance tie. ':'';
 if(!d)return why+'It shares '+who+'’s tile and hits once without moving.';
 if(end===q.at)return why+'It moves '+d+(d===1?' step':' steps')+' to '+place(end)+' and hits '+who+' once.';
 return why+'It moves to '+place(end)+' toward '+who+'.'+(reach(end)||' Too far to hit.')
}
function creature(m){
 const pet=m.owner>=0;
 return `<div class="flex field" style="--pc:${pics[m.owner]||colors[m.color]}">${img(pawnArt(m),'portrait')}<div class="fill"><strong>${m.name}</strong> · ${place(m.at)}<br><small>${pet?companionNames[m.owner]+' · Ignores '+g.ps[m.owner].name+'<br>':''}${m.hp} HP · Speed ${m.speed} · ${m.atk} attack${m.armor?' · 1 armor':''} · ${m.vp} VP · ${pet?"Rivals earn":"Earn"} 1 ${suits[m.color]} per HP removed</small><div style="color:var(--sea)">${chasePreview(m)}</div></div></div>`
}
function inspectTile(i){
 let c=g.grid[i];modal((c===6?'The Gate':coord(i)+' · '+suits[c])+(at(i).length>1?' · '+at(i).length+' riders':''),`<div class="flex">${img('floor'+c,'portrait')}<p>${c===6?'Slide the Gate like any other tile. It carries all riders and gives no runes. Harvest colored tiles along its edges. Guardians arrive on the Gate.':'This tile produces 1 '+suits[c]+' for anyone harvesting here or one edge away.'}</p></div>${at(i).map(p=>p.id<10?heroRow(p):creature(p)).join('')}${btn('dismiss()','Back to board','btn')}`)
}
function bestiary(){
 const introducing=!g.end&&g.open&&!G.lastRound(g)&&!G.gameExpired(g)&&g.ms.filter(m=>m.owner<0).length<3;
 const next=beasts[Math.min(4,g.wave)];
 const arrival=introducing?next.name+' will appear on the Gate at round end. ':g.end?'The game is over. ':gateTiming()+' ';
 const plan=g.ms.length&&!g.end&&!G.lastRound(g)&&!G.gameExpired(g)?'The last player chooses the order. Each creature acts once. Earlier hits can change who gets chased.':'';
 modal('Gate watch',`<p>${arrival}${plan}</p>${introducing?`<div class="notice flex">${img('p'+(next.level+3),'portrait')}<div class="fill"><strong>If the round ended now</strong><br>${next.name} · Speed ${next.speed} · ${next.atk} attack<br>${chasePreview({...next,at:G.gateAt(g),owner:-1})}</div></div>`:''}${g.ms.length?'<div class="tag">On the board now</div>':''}${g.ms.map(creature).join('')}${btn('guide(2)','Guardian and familiar rules','btn')}${btn('journal()','Event log','link')}<div class="tag">Guardian cards</div>${beasts.map(m=>`<div class="flex">${img('p'+(m.level+3),'portrait')}<div><strong>${m.level} · ${m.name}</strong> · ${m.hp} HP · ${m.speed} steps · ${m.atk} attack · ${m.vp} VP<p class="sub">${m.text}</p></div></div>`).join('')}`)
}
function trade(){let t=filter('trade');modal('Trade runes',`<p>Once per turn, spend 1 AP and two matching runes for one of a different color.</p>${resources(cur(g))}<div class="two">${t.map(o=>btn('execute('+moves.indexOf(o)+')',fig(o.src,2)+I('next')+fig(o.c,1),'btn')).join('')}</div>`)}
function winner(){let w=g.winners,top=g.ps[w[0]];modal(w.length===1?top.name+' wins!':'Shared victory',`<div class="mid" style="--pc:${pics[top.id]}">${w.map(i=>avatar(g.ps[i])).join('')}<h2 class="accent">${score(top)} VP</h2></div><p class="mid">${modes[g.mode].name} · Round ${g.round}${formatName()?' · '+formatName():''}${g.end==='limit'?' · Final scores':''}</p><div>${[...g.ps].sort((a,b)=>score(b)-score(a)).map(p=>`<div class="row logentry"><strong style="color:${pics[p.id]}">${p.name}</strong><small>${score(p)-G.guardianVP(p)-2*p.spires} VP from artifacts · ${G.guardianVP(p)} VP from guardians${g.mode===2?' · '+2*p.spires+' spires':''}</small><b>${score(p)}</b></div>`).join('')}</div><div class="two">${btn('newGame()','New game','btn')}${btn('rematch()','Rematch','btn gold')}</div>${btn('journal()','Review game log','link')}`)}
function freshSeed(){return crypto.getRandomValues(new Uint32Array(1))[0]}
function rematch(){dismiss();start({...cfg,seed:freshSeed()})}
function cardLine(id,type){
 const a=cards[id],p=cur(g),holder=G.owner(g,id),owned=holder===p,use=type==='use',info=type==='info',pos=moves.findIndex(o=>o.id===id&&o.k===(use?'use':'buy'));
 const enabled=human()&&!info&&pos>=0,price=G.price(g,id),missing=price-p.r[a.c],cost=a.ap?a.ap+' AP to use':'Passive';
 let status=cost,note=info&&holder===p&&g.used.includes(id)?'Used this turn · Still scores VP':'';
 if(use){
  status=powerBlock(id)||((callsFamiliar(id)?'Summon':'Use')+' · '+a.ap+' AP');
  if(id===14&&g.extra<4)note=(4-g.extra)+' shared copies left';
 }else if(!info){
  if(owned)status='Owned · '+(powerBlock(id)||'Ready in Use');
  else if(holder)status='<span class="sold" style="--owner:'+pics[holder.id]+'">Held by '+holder.name+'</span>';
  else{
   status=price+' '+suits[a.c]+' runes · '+cost;
   note=missing>0?'Need '+missing+' more '+suits[a.c]:g.ap<2?'Uncover needs 2 AP · '+g.ap+' left':powerReminder(id,p)
  }
 }
 return `<button class="btn option ${!info&&!use&&holder&&!owned?'claimed':''}" data-card="${id}" style="opacity:1;${enabled?'border-color:#a68955':'cursor:default;background:#03121a55'}" ${enabled?'onclick="'+(use?'activate('+id+')':'buy('+pos+')')+'"':'disabled'}>${img('a'+id)}<div class="fill"><div class="row"><span style="color:${colors[a.c]}">${a.name}</span><span class="accent" style="white-space:nowrap">${a.vp} VP</span></div><small>${a.text}</small><small style="color:${enabled?'#f6d38c':'#c3d0d2'};font-weight:650">${status}${enabled?' ›':''}</small>${note?'<small class="needed">'+note+'</small>':''}</div></button>`
}
function market(c){
 const p=cur(g),buy=filter('buy'),ready=new Set(filter('use').map(o=>o.id)).size;
 c??=buy.length?cards[buy[0].id].c:g.set.reduce((best,v)=>p.r[v]>p.r[best]?v:best,g.set[0]);marketColor=c;
 const ids=c===-1?p.cards:cards.filter(a=>a.c===c).map(a=>a.id);
 const owned=c===-1,stock=ids.filter(i=>!G.owner(g,i)).length;
 const note=owned?(p.mute?'Sonic Key blocks activations until turn end. Passives still work.':p.cards.length?'Pay the AP printed on a card to use it. Each active artifact can be used once per turn. Passives work automatically.':'No artifacts yet. Choose a color to see what you can uncover.'):'You can uncover any available artifact, in any order. Only the explorer holding the card can use it and score its VP.';
 modal(owned?'Use an artifact':'Uncover an artifact',`<div class="row"><div class="tag">${p.name} · ${g.ap} AP</div><small>${owned?'Pay the AP on the card · Once per active artifact per turn':'2 AP + matching runes · One copy of each artifact'}</small></div><div class="tabs">${btn('market(-1)','Owned ('+p.cards.length+')'+(ready?' · '+ready+' ready':''),'btn '+(owned?'selected':''))}${g.set.map(i=>btn('market('+i+')',img('t'+i)+suits[i]+' · '+p.r[i],'btn '+(i===c?'selected ':'')+(buy.some(b=>cards[b.id].c===i)?'afford':''))).join('')}</div>${owned?'':`<div class="market-stock">${stock?stock+' of 5 available · Gain 1 point per VP to raise Attack or Base Shield.':'All five taken. Try another family or trade this color.'}</div>`}${c===5||owned&&ids.some(id=>cards[id].c===5)?summonHelp(p,owned&&ids.some(callsFamiliar)):''}<div class="cardlist">${ids.map(id=>cardLine(id,owned?'use':'buy')).join('')}</div><p>${note}</p>${btn('dismiss()','Return to board','btn')}`,true)
}
function buy(i){
 const a=cards[moves[i].id],p=cur(g),splits=G.advances(g,p,a.id);
 const budget=splits[0].attack+splits[0].shield;
 const wins=G.reaches(g,score(p)+a.vp),extra=wins?'':powerReminder(a.id,p);
 const timing=wins?'This discovery wins the game immediately.':(!g.open&&!G.lastRound(g)&&!G.gameExpired(g)?'You’ll break the Gate’s seal. A guardian arrives on the Gate at round end. It can hunt you too. ':'')+(extra?extra+'.':'');
 const notice=!budget?'Both stats are at their limits. You still score the full VP.':(budget<a.vp?'Only '+budget+' more '+(budget===1?'point fits':'points fit')+'. You keep all '+a.vp+' VP. ':'')+'Both gains apply now. Each point of Base Shield also adds 1 Current Shield. Extra points expire.';
 const point=a.vp===1?'point':'points';
 const options=splits.map(({attack,shield},j)=>{
  const gains=(attack?'+'+attack+' Attack':'')+(attack&&shield?' &nbsp;·&nbsp; ':'')+(shield?'+'+shield+' Base Shield':'');
  const results='Attack '+p.power+' → '+(p.power+attack)+' &nbsp; · &nbsp; Base Shield '+p.wall+' → '+(p.wall+shield)+(shield?' · Current '+p.shield+' → '+(p.shield+shield):'');
  return btn('execute('+i+','+attack+')',budget?'<span>'+gains+'<small style="display:block;font-weight:500;color:inherit">'+results+'</small></span>':'Uncover · +'+a.vp+' VP','btn '+(j?'':'gold'))
 }).join('');
 modal('Uncover '+a.name,cardLine(a.id,'info')+'<p>Spend <strong>2 AP and '+G.price(g,a.id)+' '+suits[a.c]+' runes</strong>. Keep the card face up. You keep your increases even if the artifact changes hands.</p><div><h3>Level up · '+a.vp+' VP = '+a.vp+' '+point+'</h3><p>'+(budget?'Split the points between Attack (max '+g.opt.cap+') and Base Shield (max '+(g.opt.cap+2)+'). ':'')+notice+'</p></div>'+options+(timing?'<p class="notice">'+timing+'</p>':'')+btn('market(marketColor)','Back to artifacts','link'))
}
function activate(id){
 let arr=filter('use').filter(o=>o.id===id);
 if(!arr.length)return;
 if(arr[0].c!=null){
  const gain=c=>id===19?g.ps.reduce((v,q)=>v+(q===cur(g)?0:Math.min(q.r[c],2)),0):id===18?Math.min(3,cur(g).r[c]):id===13?3:id===16?1:0;
  modal(cards[id].name,'<p>'+cards[id].text+'</p><div class="two">'+arr.map(o=>btn('execute('+moves.indexOf(o)+')',fig(o.c,(gain(o.c)?'+'+gain(o.c)+' ':'')+suits[o.c]),'btn')).join('')+'</div>');return
 }
 if(arr[0].to==null){execute(moves.indexOf(arr[0]));return}
 dismiss();pickAction(id)
}
function newGame(){draft={...cfg,roster:[...cfg.roster],seats:[...cfg.seats],set:[...cfg.set],extra:[...(cfg.extra||[])],seed:freshSeed()};setup()}
function setCount(n){if(draft.starter>=n)draft.starter=0;draft.n=n;draft.seats=Array.from({length:n},(_,i)=>draft.seats[i]??1);setup()}
function setExtra(index,family){
 if(!draft.owned.includes(family)&&!draft.extra.includes(family)){
  draft.extra[index]=family;setup(!!dlg.querySelector('details[open]'));$('extra'+index).focus({preventScroll:true})
 }
}
function floorDraft(d){
 const who=c=>explorers[G.pawnFamilies.indexOf(c)];
 const extra=d.extra.map((c,i)=>{
  const label=d.n===3?'Shared extra color':'Player '+(i+1)+' · '+explorers[d.roster[i]].name+'’s extra color';
  const options=suits.map((name,k)=>d.owned.includes(k)||k!==c&&d.extra.includes(k)?'':`<option value="${k}" ${c===k?'selected':''}>${who(k).hue} · ${name}</option>`).join('');
  return `<label class="extra-pick"><span>${label}</span><span class="flex">${img('floor'+c)}<select id="extra${i}" onchange="setExtra(${i},+this.value)">${options}</select></span></label>`
 }).join('');
 const group=d.owned.map((c,i)=>`<span class="floor-choice" style="--pc:${who(c).color}">${img('floor'+c)}<span><b>${who(c).name}</b><small>${suits[c]}</small></span></span>`).join('');
 return `<section class="floor-draft"><div class="row"><span class="tag">Floor colors</span><small>4 tiles per color</small></div>
 <div class="group-tiles n${d.n}">${group}</div>
 ${extra?'<div class="group-extras">'+extra+'</div>':''}
 <p class="sub">${d.n===4?'Each explorer adds its color.':d.n===3?'Each explorer adds its color. Choose the fourth together.':'Each explorer adds its color. Each player picks another available color.'} ${d.mode===0?'Each player starts with one matching rune. ':''}${d.set.includes(5)?'Violet adds three unique cards that can summon familiars.':'Include violet to summon familiars.'}</p></section>`
}
function pairImages(k){
 return `<span class="pair-pics">${img(explorers[k].portrait)}${img('f'+k)}</span>`
}
function seatTile(s,i){
 const k=draft.roster[i],e=explorers[k];
 return `<div class="seat-tile" style="--pc:${e.color}">
  <button class="who-picks" id="pair${i}" onclick="pairMenu(${i})" aria-label="Change pawn for player ${i+1}, ${e.name} and ${e.familiar}">
  ${pairImages(k)}<span class="seat-title"><strong>${e.name}</strong><small>Change ${I('arrow')}</small></span>
  </button>
  <label><span>Player ${i+1}${i===(draft.starter??0)?' · starts':''}</span><select id="seat${i}" aria-label="Player ${i+1} control" onchange="draft.seats[${i}]=+this.value">${opts(['Human',...styles.map(v=>v+' bot')],s)}</select></label>
 </div>`
}
function pairMenu(i){
 const open=!!dlg.querySelector('details[open]');
 const choices=explorers.map((e,k)=>{
  const j=draft.roster.indexOf(k),taken=j<draft.n,active=i===j;
  const tag=active?'Selected':taken?'Swap with P'+(j+1):'Choose';
  return `<button style="--pc:${e.color}" data-pawn="${k}" aria-pressed="${active}" class="pair-choice" onclick="choosePair(${i},${k},${open})">
    ${pairImages(k)}<strong>${e.name}</strong><span>${e.familiar}</span><span class="floor-badge">${img('floor'+G.pawnFamilies[k])} ${suits[G.pawnFamilies[k]]}</span><small>${e.hue} · ${tag}</small>
  </button>`
 }).join('');
 modal('Player '+(i+1)+' · Choose a pawn',`<p>Each pawn adds its color to the floor. Everyone can use all four colors. Picking another player’s pawn swaps your pairs.</p><div class="pair-grid">${choices}</div>${btn('setup('+open+')','Back to setup','btn')}`,true);
 dlg.querySelector('[aria-pressed="true"]').focus({preventScroll:true})
}
function choosePair(i,k,open){
 const r=draft.roster,j=r.indexOf(k);
 [r[i],r[j]]=[r[j],r[i]];
 setup(open);$('pair'+i).focus({preventScroll:true})
}
function lengthMenu(d){
 if(d.mode!==0)return '';
 d.length=d.length||'vp';
 const spec=G.lengths[d.length];d.value??=spec.value;
 return `<div class="duration"><div class="durations" role="group" aria-label="How the game ends">${Object.entries(G.lengths).map(([k,v])=>`<button class="btn" aria-pressed="${k===d.length}" data-length="${k}" onclick="pickLength(this)"><b>${v.label}</b></button>`).join('')}</div>
 <div class="limits"><label><span>${d.length==='time'?'Minutes':d.length==='rounds'?'Rounds':'Winning VP'}</span><input aria-label="Game limit" id="limit" type="number" step="1" min="1" max="999" value="${d.value}" oninput="editLimit()"></label>
 <div class="quick-values">${spec.picks.map(n=>btn('quickLimit('+n+')',n,'btn small'+(n===d.value?' selected':''))).join('')}</div>
 <label><span>Turn timer</span><select id="seconds" onchange="draft.seconds=+this.value;editLimit()">${[0,30,60,90,120,180].map(n=>`<option value="${n}" ${n===(d.seconds||0)?'selected':''}>${n?n+' sec':'Off'}</option>`).join('')}</select></label></div>
 <small aria-live="polite" id="duration-tip">${lengthTip()}</small></div>`
}
function lengthTip(){
 const k=draft.length,n=draft.value;
 if(!Number.isInteger(n)||n<1||n>999)return 'Enter a whole number from 1 to 999.';
 return (k==='vp'?'First to '+n+' VP wins immediately. We suggest 16 VP.':k==='time'?'Start the clock with the first turn. When time runs out, finish the current turn. Most VP wins.':'Play '+n+' full round'+(n===1?'':'s')+'. Most VP after the last turn wins.')+(draft.seconds?' At the turn limit, automatically harvest and turn up to 2 spare AP into shield.':'')
}
function editLimit(){
 const field=$('limit');draft.value=field.valueAsNumber;
 $('duration-tip').textContent=lengthTip();
 document.querySelector('[onclick="launch()"]').disabled=!field.value||!field.validity.valid||draft.set.length!==4;
 for(const b of document.querySelectorAll('.quick-values button'))b.classList.toggle('selected',Number(b.textContent)===draft.value)
}
function quickLimit(n){$('limit').value=n;editLimit()}
function pickLength(button){
 draft.length=button.dataset.length;draft.value=G.lengths[draft.length].value;
 document.querySelector('.duration').outerHTML=lengthMenu(draft);
 document.querySelector('[data-length="'+draft.length+'"]').focus({preventScroll:true});editLimit()
}
function chooseStarter(field){
 draft.starter=field.value==='random'?'random':Number(field.value);
 document.querySelectorAll('.seat-tile label>span').forEach((label,i)=>label.textContent='Player '+(i+1)+(i===draft.starter?' · starts':''))
}
function setup(open=false){
 let d=draft,m=modes[d.mode];Object.assign(d,G.floorChoice(d));modal('New game',`<div class="campaign" style="background-image:linear-gradient(0deg,#04141def,transparent),url(${art[m.bg]})"><h3>${m.map}</h3><small>${m.rule}</small></div>${lengthMenu(d)}
 <div class="row"><span class="tag">Players</span><div class="tabs">${[2,3,4].map(i=>btn('setCount('+i+')',i,'btn '+(d.n===i?'selected':''))).join('')}</div></div>
 <div class="starter"><label for="starter">First player</label><select id="starter" onchange="chooseStarter(this)">${d.seats.map((_,i)=>`<option value="${i}" ${(d.starter??0)===i?'selected':''}>${explorers[d.roster[i]].name}</option>`).join('')}<option value="random" ${d.starter==='random'?'selected':''}>Random</option></select><small>Start at D3 and play clockwise. With two players, start opposite each other.</small></div>
 <div class="seat-grid">${d.seats.map(seatTile).join('')}</div>
 <div class="tabs">${btn('fillSeats(0)','All human','btn small')}${btn('fillSeats(1)','Watch bots','btn small')}${btn('fillSeats(2)','Solo vs bots','btn small')}</div>
 ${floorDraft(d)}
 <details ${open?'open':''}><summary>Layout &amp; random seed</summary><p class="sub">The four colors are shuffled across the starting groups. Everyone can use every color.</p><div class="two"><label>Layout<select onchange="draft.shuffle=!!+this.value">${opts(['Original pattern','Shuffle outer tiles'],d.shuffle?1:0)}</select></label><label>Random seed<input type="number" min="0" max="4294967295" value="${d.seed}" onchange="draft.seed=Number(this.value)>>>0"></label></div></details>
 ${btn('launch()','Start game '+I('next'),'btn gold',d.set.length!==4)}<small>Starting replaces the current game. Close this window to resume.</small>`,true)
}
function fillSeats(t){draft.seats=draft.seats.map((_,i)=>t===0?0:t===1?i+1:i===0?0:i+1);setup()}
function launch(){if($('limit')&&(!$('limit').value||!$('limit').reportValidity()))return;dismiss();start(draft)}
const rules=[
 ['Take a turn',`<h3>Choose your explorer</h3><p>In New game, select Change beside any explorer. Each color has its own familiar. ${launchMode===0?'Everyone has the same abilities. Your explorer starts with one matching rune. Everyone can spend all four colors.':''} Each explorer adds its color. With three players, agree on one more color. With two, each player chooses another available color. All four colors are shared. To summon a familiar, include violet by choosing Lyra or adding violet as an extra color.</p><h3>Who goes first?</h3><p>Choose the player who owns the oldest real-life artifact, or select Random. The first explorer starts at D3. Play clockwise through E4, D5 and C4. With two explorers use D3 and D5. Each color is assigned at random to a group of four tiles.</p>${pawnLink()}<h3>Uncover artifacts and hunt guardians</h3><p>Count the VP on your artifacts and the guardian pawns you collected${launchMode===2?', plus 2 VP per spire':''}. ${launchMode===0?'Try 16 VP, 8 rounds or a 30-minute game timer. Set any of these limits before play. When time runs out, finish the current turn. For rounds or time, most VP wins and tied leaders share victory. A separate optional turn timer ends your turn automatically, including harvest and up to 2 shield from spare AP.':''}</p>
 <h3>Spend up to 5 action points</h3><p><strong>Move · 1 AP.</strong> Step onto any touching tile, even diagonally. Crossed swords mean you may make a free hit against one enemy on that tile. Choose a target or move without attacking.</p>
 <p><strong>Slide · ${launchMode===1?'First free, then 1 AP':'1 AP'}.</strong> Follow an arrow into an empty space one edge away. The tile and its riders move together. The Gate starts at D4 and slides like any other tile, even while sealed. To see a crowd, tap the + count or press Shift+Enter on the tile. Read columns A–G and rows 1–7 along the edges.${launchMode===1?' On your first Slide each turn, gain 1 rune if you slide a colored tile.':''}</p>
 <p><strong>Gather · 1 AP.</strong> Take one rune matching your current colored tile, once a turn. <strong>Trade · 1 AP.</strong> Once per turn, give the bank two runes of one color for one rune of a different active color.</p>
 <p><strong>Attack · 1 AP.</strong> Hit on your explorer’s tile or one edge away. Each point removes 1 current shield, then 1 rune once shield is gone. If damage remains after both run out, take one of their lowest VP artifacts. The defender chooses ties. <strong>Uncover · 2 AP.</strong> Spend matching runes to take a card. The first explorer to uncover an artifact breaks the Gate’s seal. Split 1 point per VP on it between Attack and Base Shield. Choose Use and pay the printed AP once per active artifact per turn.</p>
 <h3>End turn to harvest</h3><p>Take one matching rune per colored tile under you or sharing an edge. Ignore gaps, diagonals and the Gate. Two red tiles pay two red runes. Gather is separate. Check the preview before ending. Each unspent AP adds one shield, up to two, until your next turn. Free actions leave your action marker in place and work even at 0 AP. Play clockwise. Once every player has taken a turn this round, the last player chooses the order in which creatures act. The explorer with the fewest VP starts the next round. At the table, draw one of the tied explorers’ runes at random. Pass the marker to the starter. If they went last, they take another turn immediately.</p>`],
 ['Artifacts and combat',`<h3>Uncover an artifact</h3><p>Gather runes from the floor to unlock the vault’s artifacts. Select Uncover and choose a color. Spend 2 AP plus 3, 4, 5, 6 or 8 matching runes to uncover a 1, 2, 3, 4 or 5 VP artifact. Choose any available card. There is one copy of each. Whoever holds it scores its VP.</p><h3>Level up</h3><p>Each artifact leaves a permanent mark on the explorer who uncovers it. Gain one point for each VP printed on the card. Split those points between Attack (max 3) and Base Shield (max 5). Every point in Base Shield also raises Current Shield by 1 immediately. Attack rises immediately too. Apply as many points as fit. At both limits, you still get the full VP and the artifact’s ability. Extra points give no temporary boost. Only card effects can raise a hit above 3. Current Shield can exceed 5. Stealing a card moves its VP but grants no levels.</p><p><strong>Example</strong> · Uncover Shield Bubble for 2 AP and 5 blue runes. Its 3 VP could give you +1 Attack and +2 Base Shield. You also gain 2 Current Shield. The card is still worth 3 VP. Spend another 2 AP to block one hit before your next turn.</p><p>Keep all cards face up. Pay a card’s AP cost to use it once per turn, even the turn you gain it. Passives work automatically. The browser marks used cards for you. Range counts steps including diagonals across gaps. Cancel or Escape stops targeting. Undo or Z rewinds one action before you end your turn.</p><h3>When a hit lands</h3><p>Shield refreshes to base plus passive bonuses at the start of your turn. Each turn, you may use Shield Bubble (2 AP) or Veil Umbrella (1 AP). Until your next turn, you may cancel one hit of your choice, even from a creature. Say “Block” before damage. Passing or forgetting lets the hit stand. You can still block a later hit. You may use only one Block card per turn. Pay again on a later turn to renew it.</p><p> Candy Prison prevents a rival from dealing hits, even on entry. Sonic Key prevents active card use. Both end after the affected player’s next turn. You cannot repeat a pending penalty or copy an empty harvest. An Attack rune helps uncover red artifacts. Damage uses the attack stat. Each damage point removes 1 current shield. At zero shield, each further point costs 1 rune from the largest pile. Break rune ties in red, blue, green, amber, teal, violet order. If damage remains after the last rune, the defender gives up one lowest VP artifact and chooses which one if tied. Stop there. A rival keeps the runes and card. A creature returns them to the vault.</p><p>For example, 3 damage against 1 shield and 1 rune costs the shield, the rune and one artifact. With 2 damage the defender keeps all their cards. The previous owner keeps base upgrades.</p><p>Each rival can be hit only once on your turn, including free hits. You can still share a tile. Creature targets have no hit limit. Nobody is eliminated.</p>`],
 ['Creatures',`<h3>Who moves the pieces?</h3><p>After everyone takes a turn, the last player chooses the order. Resolve each creature once, including the new guardian. The order is the last player’s advantage. The chase rules decide targets. Nobody spends AP. Skip this phase when the game ends.</p>
 <h3>When does a guardian arrive?</h3><p>The first explorer to uncover an artifact breaks the Gate’s seal. From then on, add a guardian to the Gate at round end if fewer than three are in play. It arrives wherever the Gate is now. At the table, keep guardian guides 31–35 and familiar guide 36 beside the tracker. Use the guide that matches the creature’s level. Only defeated guardian pawns score VP. Use spare pawns for repeat arrivals. The first four arrivals are levels 1 through 4. All later guardians are level 5. Desummon removes that guardian for good. Keep its arrival counted. New level 5 guardians can still arrive. Each guardian gets a random reward color from the four in play.</p>
 <h3>Summon a familiar</h3><p>With violet in play, uncover Call of Dust, Twin Moths or Violet Wyrm for 2 AP plus the violet cost. Select <strong>Summon now</strong> or use the card from <strong>Use</strong> later. Pay another 2 AP. Choose a touching tile, even diagonally. The card sets HP and attack. Your familiar waits for round end.</p>
 <p>Each player may have one familiar. It stays yours if you lose the card. It never counts toward the guardian limit. Wolf Pack gives it an extra turn immediately. Desummon can remove it. After it leaves, use a summoning card to call it again.</p>
 <h3>Who gets hit?</h3><p>A guardian chases the nearest player. A familiar ignores its owner and chases the nearest rival. Count only paths along connected tiles. Equal distance goes to the most VP, then a random draw. Follow the shortest path up to speed. Familiars take up to 2 steps. Travel by edges. Levels 3 and 5 also take diagonals. Without a path, stay put.</p>
 <p>Stop on the target’s tile and hit once, even when starting there. If a level 4 or 5 guardian did not hit, it hits a random player on a touching tile if possible, even diagonally. The defender may use Block to cancel a hit. Otherwise each point removes 1 current shield, then 1 rune once shield runs out. If damage remains, lose one lowest VP artifact. The defender breaks ties. Return the runes and artifact to the vault. The familiar’s owner gains nothing.</p>
 <h3>Why fight a creature?</h3><p>The Bronze Golem gains 1 armor when it acts. The next hit against it deals 1 less damage and clears the armor. Earn one rune of the creature’s color for every HP you remove. Deal the final hit to keep the guardian pawn. Count the VP printed on the pawn. Desummon awards no pawn or VP. You cannot hit your own familiar. Rivals can hit it for violet runes and 0 VP.</p>
 <p><strong>Example.</strong> Lyra’s dragon and a new guardian share the Gate. Torren and Lyra are each one step away. Lyra leads in VP, so the guardian attacks her. Her dragon ignores her and attacks Torren.</p>${aidsLink()}${familiarLink()}`]

];
function guide(t=0){
 let m=modes[g.mode];modal('How to play',`<div class="guide-print">${bookLink(g.mode,'Download game PDF')}<a class="link" href="?print${g.mode?'&amp;game='+games[g.mode]:''}">Print options ${I('arrow')}</a></div><div class="tabs">${rules.map(([v],i)=>btn('guide('+i+')',v,'btn '+(i===t?'selected':''))).join('')}${btn('journal()','Log','btn')}</div><div class="rule">${t===0?'<div class="notice"><strong>'+m.name+'</strong> · '+winRule()+(g.mode===0?'':' '+m.rule)+'</div>':''}${rules[t][1]}</div>${t===2?btn('bestiary()','View bestiary','btn'):btn('guide('+(t+1)+')','Next · '+rules[t+1][0]+' ›','btn')}${btn('dismiss()','Return to board','link')}`)
}
function bars(wins,n,labels=people){return wins.map((v,i)=>`<div class="labrow" style="--pc:${pics[i]}"><span>${labels[i]}</span><div class="bar"><i style="width:${v*100/n}%"></i></div><b>${(v*100/n).toFixed(1)}%</b></div>`).join('')}
function outcome(r,title){return `<div class="stack"><div class="tag">${title} · ${r.count} games</div>${bars(r.wins,r.count)}<div class="row"><small>${(r.rounds/r.count).toFixed(2)} rounds on average</small><small>${(r.margin/r.count).toFixed(2)} VP winning margin</small><small>${r.limit} at limit</small></div></div>`}
function lab(){
 if(g.length==='time'){modal('Bot lab','<p>A game timer runs in real time. Choose a VP target or a round count for the lab.</p>'+btn('dismiss()','Resume game','btn'));return}
 modal('Bot lab',`<p>Run fast matches with the same game engine. Your current game stays paused. Results show win rates by starting seat.</p>
 <div class="two"><label>Board<select id="lmode">${opts(['Current setup','Standard setup'],0)}</select></label><label>Seats<select id="ln">${opts([2,3,4],g.n-2)}</select></label><label>Bot strategies<select id="lst">${opts(['All balanced','Rotate mixed styles','All hunters','All collectors','All raiders'],0)}</select></label><label>Games<select id="lcount">${opts([50,200,500,1200],1)}</select></label><label>Initiative<select id="lorder">${opts(['Lowest VP first','Fixed first seat','Pass clockwise'],0)}</select></label><label>First seed<input type="number" id="lseed" value="714625"></label></div>
 ${btn('runLab()','Simulate games '+I('play'),'btn gold')}<div id="live"></div>
 <details><summary>Earlier balance tests · ${modes[g.mode].name}</summary><div class="stack">${g.mode===0?'<p>These earlier tests used 12 VP, no starting runes and fixed upgrades. New games use a matching starting rune and the length chosen in setup. These results predate the new lengths.</p>'+outcome(results[2].r,'Fixed order & color positions')+'<p>The first seat won 57.3% of games with fixed starts and fixed color positions. We kept the first-to-goal finish and gave the lowest scorer the next start, randomizing tied starts and family placement.</p>':''}${[9,10,11].map(i=>outcome(results[i+g.mode*3].r,results[i+g.mode*3].title)).join('')}<p>${g.mode===0?'There is one copy of each artifact. Allowing repeat attacks raised raids from 8.7 to 20.7 per game. ':''}We limited hits to one per rival each turn. Attacks on creatures remain unrestricted. Heuristic bots test incentives and cannot establish human balance.</p></div></details>${btn('newGame()','Set up a live bot game','link')}`,true)
}
async function runLab(){
 let token=++labToken,mode=+$('lmode').value,n=+$('ln').value+2,count=[50,200,500,1200][+$('lcount').value],s=+$('lst').value;
 let conf={mode:g.mode,...(mode===0?{length:cfg.length,value:cfg.value,set:g.set,shuffle:!!cfg.shuffle}:{}),n,seed:+$('lseed').value>>>0,mix:s===1,styles:Array(n).fill(s<2?0:s-1),opt:{order:['last','fixed','rotate'][+$('lorder').value]}};
 let sum={count,wins:Array(n).fill(0),rounds:0,margin:0,limit:0},live=$('live');
 for(let i=0;i<count;i+=10){
  if(token!==labToken||!live.isConnected)return;
  live.innerHTML=`<div class="tag">Simulating ${i} / ${count}</div><progress style="width:100%" max="${count}" value="${i}"></progress>`;
  await new Promise(r=>setTimeout(r,1));
  let r=G.batch(conf,10,i);sum.wins.forEach((v,j)=>sum.wins[j]+=r.wins[j]);for(let k of ['rounds','margin','limit'])sum[k]+=r[k]
 }
 if(token===labToken)live.innerHTML=outcome(sum,modes[conf.mode].name)+'<small>Seed '+conf.seed+' · '+['Balanced','Mixed','Hunters','Collectors','Raiders'][s]+' · '+conf.opt.order+' start. Tied games split credit.</small>'
}
document.addEventListener('keydown',e=>{if(!g||dlg.open||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='Enter'&&e.shiftKey&&e.target.matches('.cell.tile')){e.preventDefault();inspectTile(+e.target.dataset.cell);return}if(e.key==='Escape'&&human())pickAction('walk');if(e.key.toLowerCase()==='z'&&!g.end)undo()});
document.addEventListener('pointerdown',()=>{if(g&&!human())clearTimeout(loop)},true);document.addEventListener('pointerup',()=>{if(g&&!human())schedule()},true);document.addEventListener('pointercancel',()=>{if(g&&!human())schedule()},true);
if(params.has('print')) printLibrary();
else {
 let restore;
 try{
  const saved=JSON.parse(localStorage.getItem(saveKey)||localStorage.getItem('nephalimGate_v14_'+launchMode)||localStorage.getItem('nephalimGate_v13'));
  if(saved?.g?.mode===launchMode)restore=saved;
 }catch{}
 if(restore&&!G.uniqueCards(restore.g)){
  // Leave the legacy key untouched. Never silently deduct cards or points from an existing player.
  const older=restore.g,labels=cards.filter(a=>older.ps.filter(p=>has(p,a.id)).length>1).map(a=>a.name);
  music=restore.music;speed=restore.speed;
  start({...restore.cfg,seed:older.original});
  if(!human()){paused=true;draw()}
  modal('The vault has changed',`<p>Each artifact now has a single owner. The old game had multiple copies of ${labels.join(', ')}. It remains saved separately.</p><p>A fresh game is ready with the same players and opening setup.</p><div class="tag">Previous scores · Round ${older.round}</div><p>${older.ps.map(p=>p.name+' '+score(p)+' VP').join(' · ')}</p>${btn('dismiss()','Continue','btn gold')}${btn('newGame()','Change setup','btn')}`)
 }else if(restore){
  ({g,cfg,music,speed,historyList}=restore);cfg=assignRoster(cfg);g.manual=cfg.seats.map(x=>x===0);
  if(!Array.isArray(historyList)||historyList.some(h=>!G.uniqueCards(h)))historyList=[];
  // A saved position keeps its board. A later new game or rematch uses the pawn rule.
  paused=!human();draw();if(g.end)winner();
  else if(g.handoff)passScreen('Pass to '+cur(g).name,btn('dismiss()','Start turn','btn gold'))
  else if(!g.pending&&!g.length&&g.mode===0&&G.goal(g)===12)modal('Continue your previous game?',`<p>Your saved match still ends at 12 VP. For a new game, choose VP target, rounds or game timer. Each explorer starts with one matching rune.</p>${btn('dismiss()','Continue to 12 VP','btn')}${btn('newGame()','Choose a new length','btn gold')}`)
 }else start({n:4,mode:launchMode,seed:20004,seats:[0,1,2,3],set:modes[launchMode].set});
}
