/* ================= CORE: helpers, save data, sound, effects ================= */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n), pick=a=>a[rnd(a.length)];
const shuffle=(a,r=Math.random)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const seeded=s=>{let t=s>>>0;return()=>{t+=0x6D2B79F5;let r=Math.imul(t^t>>>15,1|t);r^=r+Math.imul(r^r>>>7,61|r);return((r^r>>>14)>>>0)/4294967296}};
let clockOff=0;const now=()=>Date.now()+clockOff;
const pad=n=>String(n).padStart(2,'0');
const dstr=(t=now())=>{const d=new Date(t);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const dnum=s=>{const p=s.split('-').map(Number);return Math.round(Date.UTC(p[0],p[1]-1,p[2])/864e5)};
const today=()=>dstr();
const weekStart=()=>{const d=new Date(now());d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d};
const weekId=()=>dstr(weekStart().getTime());
const reduceMotion=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- save data (stays on this device only) ---------- */
const KEY=CFG.key;
const DEF=()=>({v:2,born:now(),on:false,name:'',num:7,colA:'#1c7ed6',colB:'#ffd43b',jersey:'solid',fx:'confetti',sport:CFG.sports[0],
 xp:0,coins:0,hearts:5,
 streak:{n:0,best:0,last:'',fr:1,cb:false,lost:0,froze:0},
 day:{d:'',xp:0,goal:false,chest:false,real:false,gg:false,q:[]},
 act:[],done:{},seasons:0,tips:{},con:{},seen:{},tick:0,
 cards:{},packs:{std:0,pro:0,star:0,gold:0},slabs:[],sid:0,cv:0,nw:0,read:{},chase:0,me:0,sets:{},
 mk:{d:'',buy:[],tr:0,auc:0,lot:null,list:[]},
 st:{right:0,wrong:0,cb:0,flush:0,breath:0,boss:0,lessons:0,reps:0,hits:0,real:0,realLog:[],gg:0,endless:0,clBest:0,combine:[],secs:0,combo:0,promos:0,aces:0,rips:0,sold:0,bought:0,trades:0,aucW:0,walk:0,bigHit:0},
 lg:{w:'',tier:0,xp:0,seed:1,res:null},
 badges:{},own:{},bossWon:{},park:[],inv:{},kit:0,
 set:{snd:true,say:false,goal:100}});
let S=DEF(),VET=0;
function load(){
 try{const r=localStorage.getItem(KEY);
  if(r){const o=JSON.parse(r),d=DEF();for(const k in d){if(o[k]===undefined||o[k]===null)continue;if(d[k]&&typeof d[k]==='object'&&!Array.isArray(d[k]))Object.assign(d[k],o[k]);else d[k]=o[k]}S=d}
  else{S=DEF();const old=CFG.legacy?parseInt(localStorage.getItem('xp')||'0',10):0;if(old>0){VET=Math.min(400,old);S.xp=VET}}
 }catch(e){S=DEF()}
 cardFix();
}
let saveT=0;function save(){clearTimeout(saveT);saveT=setTimeout(saveNow,120)}
function saveNow(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}

const levelOf=xp=>Math.floor((1+Math.sqrt(1+8*xp/100))/2);
const levelAt=l=>50*l*(l-1);
const titleOf=l=>{let t=TITLES[0][1];for(const x of TITLES)if(l>=x[0])t=x[1];return t};
const teamName=()=>'Team '+(S.name||'Rookie');

/* ---------- days, streaks, quests ---------- */
function makeQuests(){
 const lv=levelOf(S.xp),tier=lv>=8?2:lv>=3?1:0;let ks=Object.keys(QDEF);
 if(!S.done['u1-2'])ks=ks.filter(k=>k!=='strike');
 if(!S.done['u1-1'])ks=ks.filter(k=>k!=='endless'&&k!=='gg');
 if(!S.me)ks=ks.filter(k=>k!=='story'&&k!=='rip');
 return shuffle(ks).slice(0,2).map(k=>({k,g:QDEF[k].g[tier],p:0,done:false}));
}
function rollDay(){
 const t=today();if(S.day.d===t)return false;
 if(S.streak.last&&S.streak.n>0){const gap=dnum(t)-dnum(S.streak.last);
  if(gap>=2){const miss=gap-1;
   if(S.streak.fr>=miss){S.streak.fr-=miss;S.streak.froze=miss;S.streak.last=dstr(now()-864e5)}
   else{S.streak.lost=S.streak.n;S.streak.n=0;S.streak.cb=true}}}
 S.day={d:t,xp:0,goal:false,chest:false,real:false,gg:false,q:makeQuests()};
 S.hearts=5;save();return true;
}
function markActive(){
 const t=today();if(S.streak.last===t)return false;
 S.streak.n++;S.streak.last=t;S.streak.best=Math.max(S.streak.best,S.streak.n);
 if(!S.act.includes(t)){S.act.push(t);if(S.act.length>70)S.act.shift()}
 return true;
}
function bump(k,n){
 const q=(S.day.q||[]).find(x=>x.k===k&&!x.done);if(!q)return;
 q.p=QDEF[k].m?Math.max(q.p,n):q.p+n;
 if(q.p>=q.g){q.p=q.g;q.done=true;S.coins+=10;toast(QDEF[k].e+' Quest done! +10 💎');SFX.play('coin')}
}
function addXP(n){
 const l0=levelOf(S.xp);S.xp+=n;S.day.xp+=n;S.lg.xp+=n;bump('xp',n);
 const l1=levelOf(S.xp),out={lvl:0,goal:false};
 if(l1>l0){out.lvl=l1;S.coins+=20}
 if(!S.day.goal&&S.day.xp>=S.set.goal){S.day.goal=true;out.goal=true;S.coins+=15}
 return out;
}
function newBadges(){const out=[];BADGES.forEach(b=>{if(!S.badges[b.id]&&b.f(S)){S.badges[b.id]=now();out.push(b)}});return out}

/* ---------- league (rival teams are game characters) ---------- */
function lgBots(){
 const r=seeded(S.lg.seed||1),base=[220,380,560,760,980,1220,1500][S.lg.tier]||1500;
 return shuffle(TEAMS,r).slice(0,7).map((t,i)=>{let w=[];for(let k=0;k<7;k++)w.push(.4+r());const sum=w.reduce((a,b)=>a+b,0);w=w.map(x=>x*7/sum);
  return{n:t[0],e:t[1],target:Math.round(base*(.3+.12*i+r()*.1)),w}});
}
function botXP(b,frac){const days=clamp(frac,0,1)*7,d=Math.min(6,Math.floor(days)),f=days-d,within=clamp((f*24-7)/13,0,1);let acc=0;for(let i=0;i<d;i++)acc+=b.w[i];acc+=b.w[d]*within;return Math.round(b.target*acc/7)}
const weekFrac=()=>clamp((now()-weekStart().getTime())/6048e5,0,1);
function lgTable(frac){
 if(frac===undefined)frac=weekFrac();
 const rows=lgBots().map(b=>({n:b.n,e:b.e,xp:botXP(b,frac)}));
 rows.push({n:teamName(),e:'⭐',xp:S.lg.xp,me:1});
 rows.sort((a,b)=>b.xp-a.xp||(a.me?-1:1));return rows;
}
function rollWeek(){
 const w=weekId();if(S.lg.w===w)return;
 if(S.lg.w){const rows=lgTable(1),rank=rows.findIndex(r=>r.me)+1,up=rank<=3&&S.lg.xp>0&&S.lg.tier<TIERS.length-1;
  if(S.lg.xp>0)S.lg.res={rank,up,tier:S.lg.tier,xp:S.lg.xp,champ:rows[0].me?rows[1].n:rows[0].n};
  if(up){S.lg.tier++;S.st.promos++;S.coins+=100}}
 S.lg.w=w;S.lg.xp=0;S.lg.seed=rnd(1e9)+1;save();
}

/* ---------- building blocks ---------- */
function loot(n,rare){const out={};for(let i=0;i<n;i++){const k=pick(LOOTC);out[k]=(out[k]||0)+1}for(let i=0;i<(rare||0);i++){const k=pick(LOOTR);out[k]=(out[k]||0)+1}for(const k in out)S.inv[k]=(S.inv[k]||0)+out[k];return out}
const blk=(id,n)=>'<span class="lt"><span class="bk t-'+id+'">'+(BLK[id].e||'')+'</span>'+(n?'<span class="n">x'+n+'</span>':'')+'</span>';
const lootHTML=o=>Object.keys(o).map(k=>blk(k,o[k])).join('');

/* ---------- sound: everything is synthesized, no files ---------- */
const SFX=(()=>{
 let ctx=null,master=null;
 function ac(){
  if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ctx=new C();master=ctx.createGain();master.gain.value=.55;master.connect(ctx.destination)}
  if(ctx.state==='suspended')ctx.resume();return ctx;
 }
 function tone(f,t,d,type,g,f2){const o=ctx.createOscillator(),v=ctx.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
  v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g||.2,t+.012);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(master);o.start(t);o.stop(t+d+.03)}
 function noise(t,d,g,type,f1,f2){const n=Math.max(1,ctx.sampleRate*d|0),b=ctx.createBuffer(1,n,ctx.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;
  const s=ctx.createBufferSource();s.buffer=b;const fl=ctx.createBiquadFilter();fl.type=type||'lowpass';fl.frequency.setValueAtTime(f1||2000,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+d);
  const v=ctx.createGain();v.gain.setValueAtTime(g||.2,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(v);v.connect(master);s.start(t)}
 const lib={
  tap:t=>tone(540,t,.05,'triangle',.07),
  tick:t=>tone(880,t,.07,'triangle',.14),
  ok:t=>{tone(660,t,.1,'triangle',.22);tone(990,t+.09,.18,'triangle',.22)},
  combo:t=>{tone(660,t,.08,'triangle',.2);tone(880,t+.07,.08,'triangle',.2);tone(1320,t+.14,.2,'triangle',.22)},
  no:t=>{tone(220,t,.2,'sine',.2,150)},
  cb:t=>{[523,659,784,1047,1319].forEach((f,i)=>tone(f,t+i*.06,.14,'triangle',.2));noise(t+.3,.25,.05,'highpass',5000)},
  flush:t=>{noise(t,.9,.3,'lowpass',2600,180);tone(420,t+.05,.8,'sine',.12,60);tone(180,t+.55,.3,'sine',.1,70)},
  coin:t=>{tone(1320,t,.07,'square',.07);tone(1760,t+.07,.16,'square',.07)},
  win:t=>{[523,659,784].forEach((f,i)=>tone(f,t+i*.11,.16,'triangle',.22));[523,659,784,1047].forEach(f=>tone(f,t+.36,.5,'triangle',.14))},
  level:t=>{[392,523,659,784,1047].forEach((f,i)=>tone(f,t+i*.09,.16,'square',.09));[523,784,1047,1319].forEach(f=>tone(f,t+.5,.7,'triangle',.12))},
  rip:t=>{noise(t,.28,.3,'highpass',1800,5200)},
  flip:t=>{tone(300,t,.12,'sine',.12,900)},
  shine:t=>{[1047,1319,1568,2093].forEach((f,i)=>tone(f,t+i*.05,.3,'sine',.1))},
  hit:t=>{tone(140,t,.16,'square',.2,50);noise(t,.14,.25,'lowpass',900)},
  pop:t=>{noise(t,.05,.35,'lowpass',1400);tone(170,t,.09,'sine',.25,90)},
  whoosh:t=>{noise(t,.22,.12,'bandpass',700,1900)},
  cheer:t=>{noise(t,1.3,.12,'bandpass',900,1500);noise(t+.1,1.1,.07,'highpass',2500)},
  in:t=>{tone(196,t,2.6,'sine',.05,294)},
  out:t=>{tone(294,t,2.4,'sine',.05,165)},
  boss:t=>{tone(98,t,.5,'sawtooth',.14,62);tone(147,t+.12,.5,'sawtooth',.1,92)},
  own:t=>{tone(392,t,.09,'triangle',.2);tone(587,t+.09,.2,'triangle',.22);noise(t+.02,.18,.06,'highpass',4200)},
  cnt:t=>tone(1500,t,.03,'square',.035),
  slam:t=>{tone(110,t,.22,'square',.22,45);noise(t,.18,.3,'lowpass',700)},
  gavel:t=>{noise(t,.07,.4,'lowpass',1100);tone(210,t,.1,'square',.18,120);noise(t+.16,.07,.4,'lowpass',1100);tone(210,t+.16,.12,'square',.18,110)}
 };
 return{unlock(){ac()},play(n){if(!S.set.snd)return;const c=ac();if(!c||!lib[n])return;try{lib[n](c.currentTime+.01)}catch(e){}}};
})();
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
function say(t){
 if(!S.set.say||!('speechSynthesis'in window))return;
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(t).replace(/<[^>]+>/g,' ').replace(/\p{Extended_Pictographic}|️|‍/gu,'').replace(/_+/g,'blank'));u.rate=.95;speechSynthesis.speak(u)}catch(e){}
}

/* ---------- confetti and friends ---------- */
const FX=(()=>{
 let cv,cx,ps=[],raf=0,W=0,H=0;const COL=['#ffd43b','#2f9e44','#1c7ed6','#e03131','#ffffff','#f08c00'];
 function size(){const d=Math.min(2,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
 function init(){cv=$('#fx');cx=cv.getContext('2d');size();addEventListener('resize',size)}
 function mk(x,y,vx,vy,life){const em=FXSET[S.fx];return{x,y,vx,vy,r:Math.random()*6.28,vr:(Math.random()-.5)*.4,s:em?16+Math.random()*14:6+Math.random()*7,c:pick(COL),e:em?pick(em):null,l:life}}
 function go(){if(!raf)raf=requestAnimationFrame(tick)}
 function burst(n,x,y){if(!cv)return;n=reduceMotion()?Math.round((n||80)*.25):(n||80);x=x===undefined?W/2:x;y=y===undefined?H*.35:y;
  for(let i=0;i<n;i++){const a=Math.random()*6.28,v=4+Math.random()*9;ps.push(mk(x,y,Math.cos(a)*v,Math.sin(a)*v-6,1))}go()}
 function rain(n){if(!cv)return;n=reduceMotion()?Math.round((n||70)*.25):(n||70);for(let i=0;i<n;i++)ps.push(mk(Math.random()*W,-20-Math.random()*H*.5,(Math.random()-.5)*2,2+Math.random()*4,1.7));go()}
 function tick(){
  cx.clearRect(0,0,W,H);ps=ps.filter(p=>p.l>0&&p.y<H+40);
  for(const p of ps){p.vy+=.28;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.l-=.008;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.globalAlpha=clamp(p.l*2,0,1);
   if(p.e){cx.font=p.s+'px serif';cx.textAlign='center';cx.fillText(p.e,0,0)}else{cx.fillStyle=p.c;cx.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66)}cx.restore()}
  raf=ps.length?requestAnimationFrame(tick):0;
 }
 return{init,burst,rain};
})();

/* ---------- little UI helpers ---------- */
function toast(msg){const box=$('#toasts');if(!box)return;const t=el('<div class="toast">'+msg+'</div>');box.appendChild(t);setTimeout(()=>t.classList.add('out'),2300);setTimeout(()=>t.remove(),2800)}
function modal(o){
 const m=el('<div class="modal '+(o.cls||'')+'"><div class="mcard">'+(o.e?'<div class="m-e">'+o.e+'</div>':'')+(o.title?'<h3>'+o.title+'</h3>':'')+'<div class="m-b">'+(o.body||'')+'</div><div class="m-btns"></div></div></div>');
 (o.btns||[{t:'Got it'}]).forEach(b=>{const x=el('<button class="btn '+(b.c||'go')+' wide">'+b.t+'</button>');x.onclick=()=>{SFX.play('tap');if(!b.keep)m.remove();b.fn&&b.fn(m)};$('.m-btns',m).appendChild(x)});
 if(o.dismiss)m.addEventListener('click',e=>{if(e.target===m)m.remove()});
 document.body.appendChild(m);if(o.sfx)SFX.play(o.sfx);if(o.burst)FX.burst(o.burst);return m;
}
function celebrate(list,done){
 const next=()=>{const c=list.shift();if(!c)return done&&done();if(c.run)return c.run(next);modal({e:c.e,title:c.title,body:c.body,cls:'cele',sfx:c.sfx||'win',burst:c.burst||0,btns:[{t:c.btn||'Continue',fn:next}]})};
 next();
}
const contrast=hex=>{const n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;return(r*.299+g*.587+b*.114)>165?'#14213d':'#ffffff'};
let jid=0;
function jerseySVG(o){
 o=o||{};const a=o.a||S.colA,b=o.b||S.colB,st=o.st||S.jersey,num=o.num===undefined?S.num:o.num,name=(o.name===undefined?S.name:o.name)||'ROOKIE',id='jz'+(jid++);
 let defs='',fill=a;
 if(st==='pin')defs='<pattern id="'+id+'" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="'+a+'"/><rect x="5" width="1.8" height="12" fill="'+b+'" opacity=".8"/></pattern>';
 if(st==='hoop')defs='<pattern id="'+id+'" width="20" height="30" patternUnits="userSpaceOnUse"><rect width="20" height="30" fill="'+a+'"/><rect y="15" width="20" height="15" fill="'+b+'" opacity=".85"/></pattern>';
 if(st==='sash')defs='<linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset=".4" stop-color="'+a+'"/><stop offset=".4" stop-color="'+b+'"/><stop offset=".58" stop-color="'+b+'"/><stop offset=".58" stop-color="'+a+'"/></linearGradient>';
 if(st==='fade')defs='<linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
 if(st==='gold')defs='<linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3bf"/><stop offset=".35" stop-color="#ffd43b"/><stop offset=".62" stop-color="#f08c00"/><stop offset="1" stop-color="#ffe066"/></linearGradient>';
 if(defs)fill='url(#'+id+')';
 const gold=st==='gold',ink=gold?'#5c3d00':contrast(a),trim=gold?'#5c3d00':b,out=ink==='#ffffff'?'#0b1b12':'#ffffff';
 return'<svg viewBox="0 0 200 212" class="jersey" aria-hidden="true"><defs>'+defs+'</defs>'+
 '<path d="M62 14 L18 36 L4 84 L38 96 L44 76 L44 196 Q100 208 156 196 L156 76 L162 96 L196 84 L182 36 L138 14 Q100 40 62 14Z" fill="'+fill+'" stroke="#0b1b12" stroke-width="5" stroke-linejoin="round"/>'+
 '<path d="M62 14 Q100 40 138 14" fill="none" stroke="'+trim+'" stroke-width="9" stroke-linecap="round"/>'+
 '<path d="M11 64 L42 76 M189 64 L158 76" stroke="'+trim+'" stroke-width="7" stroke-linecap="round"/>'+
 '<text x="100" y="84" text-anchor="middle" class="j-name" fill="'+ink+'" stroke="'+out+'" stroke-width="3" paint-order="stroke"'+(name.length>6?' textLength="100" lengthAdjust="spacingAndGlyphs"':'')+'>'+esc(name)+'</text>'+
 '<text x="100" y="164" text-anchor="middle" class="j-num" fill="'+ink+'" stroke="'+out+'" stroke-width="5" paint-order="stroke">'+esc(num)+'</text></svg>';
}
