/* ================= CARD SHOP: packs to rip, graded slabs, a showroom and a market ================= */
let CSUB='rip',SSORT='v',SHOWN=30,FAST=1;
/* finishes: name, value multiplier, numbered out of (0 = not numbered) */
const PAR=[{n:'Stone',m:1,s:0},{n:'Iron',m:2,s:0},{n:'Gold',m:4,s:50},{n:'Diamond',m:10,s:10},{n:'Obsidian',m:40,s:1}];
const BASEV={C:10,R:25,E:60,L:150};
const GRADE={7:['EX',.7],8:['NEAR MINT',.85],9:['MINT',1],10:['GEM MINT',1.5]};
/* packs: price in gems, slabs inside, and the odds (%) for legend rarity, finish, and grade 7 to 10 */
const PACKS={
 std:{n:'Rookie Pack',t:'ROOKIE',d:'1 slab',p:30,k:1,ch:1,rar:{C:62,R:28,E:9,L:1},par:[80,14,4.5,1.3,.2],gr:[15,35,38,12]},
 pro:{n:'Pro Pack',t:'PRO',d:'1 slab. Better odds.',p:75,k:1,ch:2.5,rar:{C:25,R:50,E:21,L:4},par:[66.6,22,8,3,.4],gr:[10,30,42,18]},
 star:{n:'All-Star Pack',t:'ALL-STAR',d:'1 slab. No commons.',p:200,k:1,ch:6,rar:{C:0,R:45,E:43,L:12},par:[30,42,20,6.5,1.5],gr:[8,22,45,25]},
 gold:{n:"Coach's Pack",t:"COACH'S",d:'3 slabs. One is Gold or better.',p:0,k:3,ch:2.5,hit:1,rar:{C:25,R:50,E:21,L:4},par:[66.6,22,8,3,.4],gr:[10,30,42,18]}
};
const PKORDER=['std','pro','star'],HOTAT=12;
const BASEPULL=['In the books.','Base card. Sets need those.','Solid. Next rip.','One more for the set.'];
const HITBAN=['','NICE PULL!','HIT!','MONSTER HIT!','GRAIL!!!'];
const MENEXT=[[3,'Iron'],[5,'Gold'],[8,'Diamond'],[12,'Obsidian']];

/* ---------- slabs: [legend id, finish 0-4, grade 7-10, serial number, my id, showcased] ---------- */
let HOT={d:'',s:'b'};
const hotSport=()=>{const t=today();if(HOT.d!==t)HOT={d:t,s:'bfks'[Math.floor(seeded(dnum(t)*7+11)()*4)]};return HOT.s};
const val=s=>Math.max(1,Math.round(BASEV[CARD[s[0]].r]*PAR[s[1]].m*GRADE[s[2]][1]));
const worth=s=>Math.round(val(s)*(CARD[s[0]].s===hotSport()?1.25:1));
const sellFor=s=>Math.max(1,Math.floor(worth(s)*.5));
const serTxt=s=>s[3]?(s[1]===4?'1/1':pad(s[3])+'/'+PAR[s[1]].s):'';
const owns=id=>S.slabs.some(s=>s[0]===id);
const hasObs=id=>S.slabs.some(s=>s[0]===id&&s[1]===4)||S.mk.list.some(l=>l.s[0]===id&&l.s[1]===4);
const isHit=s=>s[1]>=2||CARD[s[0]].r==='L'||val(s)>=100;
const hitTier=s=>{const v=val(s);return s[1]===4||v>=1500?4:v>=400?3:v>=100||s[1]>=2?2:v>=30?1:0};
const lastName=c=>c.n.split(' ').pop();
const gm=n=>'💎'+Number(n).toLocaleString('en-US');
/* extra copies: every slab that is not your best one of that legend (never showcased ones or big hits) */
function extras(){const best={};S.slabs.forEach(s=>{const b=best[s[0]];if(!b||worth(s)>worth(b)||(worth(s)===worth(b)&&s[5]>b[5]))best[s[0]]=s});return S.slabs.filter(s=>best[s[0]]!==s&&!s[5]&&worth(s)<100)}
const onlyCopy=s=>S.slabs.filter(x=>x[0]===s[0]).length<2;
const meTier=()=>{const l=levelOf(S.xp);return l>=12?4:l>=8?3:l>=5?2:l>=3?1:0};
const packCount=()=>S.packs.std+S.packs.pro+S.packs.star+S.packs.gold;
function wpick(ws){let t=0;for(const w of ws)t+=w;let r=Math.random()*t;for(let i=0;i<ws.length;i++){r-=ws[i];if(r<0)return i}return ws.length-1}
function mkSlab(id,par,g,r){const n=PAR[par].s;return[id,par,g,n?(n===1?1:1+Math.floor((r||Math.random)()*n)):0,0,0]}
function pullSlab(kind,hot){
 const P=PACKS[kind],RK=['C','R','E','L'],ws=RK.map(k=>P.rar[k]);if(hot)ws[0]=0;
 let pool=CARDS.filter(c=>c.r===RK[wpick(ws)]);const un=pool.filter(c=>!owns(c.id));if(un.length&&Math.random()<.55)pool=un;
 const c=pick(pool);let par=wpick(P.par);if(hot&&par<2)par=2+wpick([78,20,2]);
 if(par===4&&hasObs(c.id))par=3;
 return mkSlab(c.id,par,7+wpick(P.gr));
}
function addSlab(s){s=s.slice(0,4);s[4]=++S.sid;s[5]=0;S.slabs.push(s);S.cards[s[0]]=(S.cards[s[0]]||0)+1;return s}
function dropSlab(u){const i=S.slabs.findIndex(s=>s[4]===u);return i<0?null:S.slabs.splice(i,1)[0]}
function giveCard(id){const isNew=!S.cards[id];addSlab(mkSlab(id,0,9));return{isNew}}
/* open one pack: the slabs go straight into the showroom, best one last */
function ripPack(kind){
 const P=PACKS[kind],raw=[];S.packs[kind]--;S.st.rips++;bump('rip',1);
 for(let i=0;i<P.k;i++){const s=pullSlab(kind,S.chase>=HOTAT||(!!P.hit&&i===P.k-1));if(isHit(s))S.chase=0;else S.chase+=P.ch;if(hitTier(s)>=3)S.st.bigHit++;raw.push(s)}
 raw.sort((a,b)=>val(a)-val(b));
 return raw.map(s=>{const nw=!owns(s[0]);return{s:addSlab(s),nw}});
}
function quickSell(u,quiet){const s=dropSlab(u);if(!s)return 0;const g=sellFor(s);S.coins+=g;S.st.sold++;if(!quiet){SFX.play('coin');toast('💎 Sold for '+g.toLocaleString('en-US')+'.')}saveNow();return g}
function askSell(s,yes){
 const only=onlyCopy(s);if(worth(s)<100&&!only)return yes();
 modal({e:'💎',title:'Sell it?',body:'<b>'+CARD[s[0]].n+'</b> for '+gm(sellFor(s))+'.'+(only?' It is your only one.':'')+' No take-backs.',dismiss:1,btns:[{t:'Sell it',c:'gold',fn:yes},{t:'Keep it',c:'ghost'}]});
}
/* saves from before the card shop kept one count per legend: give each one a slab */
function cardFix(){
 if(!Array.isArray(S.slabs))S.slabs=[];
 if(!S.cv){if(!S.slabs.length)Object.keys(S.cards).forEach(id=>{if(CARD[id])S.slabs.push([id,0,9,0,++S.sid,0])});S.cv=1}
 S.slabs=S.slabs.filter(s=>Array.isArray(s)&&CARD[s[0]]&&PAR[s[1]]&&GRADE[s[2]]);
 S.mk.list=(S.mk.list||[]).filter(l=>l&&l.s&&CARD[l.s[0]]);S.mk.buy=(S.mk.buy||[]).filter(b=>b&&b.s&&CARD[b.s[0]]);
 if(S.mk.lot&&!(S.mk.lot.s&&CARD[S.mk.lot.s[0]]))S.mk.lot=null;
}

/* ---------- market: rival teams list slabs, buy yours, trade and bid ---------- */
let COMBOS=null;
function slabIn(lo,hi,o){
 o=o||{};const r=o.r||Math.random,mp=o.maxp===undefined?4:o.maxp;
 if(!COMBOS){COMBOS=[];CARDS.forEach(c=>{for(let p=0;p<5;p++)for(let g=7;g<=10;g++)COMBOS.push([c.id,p,g])})}
 const no=o.not||[];
 let pool=COMBOS.filter(x=>{if(x[1]>mp||no.includes(x[0])||(x[1]===4&&hasObs(x[0])))return false;const w=worth(x);return w>=lo&&w<=hi});
 if(!pool.length)return null;
 if(o.un){const u=pool.filter(x=>!owns(x[0]));if(u.length)pool=u}
 const x=pool[Math.floor(r()*pool.length)];return mkSlab(x[0],x[1],x[2],r);
}
function mkRoll(){
 const t=today();if(S.mk.d===t)return;
 S.mk.buy=[[4,22,1],[8,38,1],[30,95,1],[60,170,0],[170,700,0],[800,99999,0]].map(b=>{const s=slabIn(b[0],b[1],{un:b[2]});return s&&{s,p:Math.round(worth(s)*(1.08+Math.random()*.2)),by:rnd(TEAMS.length),x:0}}).filter(Boolean);
 S.mk.d=t;S.mk.tr=0;S.mk.auc=0;S.mk.lot=null;save();
}
/* list a slab: 0 fast and cheap, 1 fair, 2 a dream price that may never sell */
function listSlab(u,k){
 if(S.mk.list.length>=3)return false;const s=dropSlab(u);if(!s)return false;
 const t=now(),H=36e5,p=Math.max(1,Math.round(worth(s)*[.85,1,1.3][k]));
 const at=k===0?t+(2+Math.random()*4)*6e4:k===1?t+(1+Math.random()*3)*H:Math.random()<.4?t+(8+Math.random()*22)*H:0;
 S.mk.list.push({s,p,k,q:sellFor(s),at,ex:t+48*H,by:rnd(TEAMS.length)});saveNow();return true;
}
function mkTick(){
 const news=[],keep=[];
 S.mk.list.forEach(l=>{
  const c=CARD[l.s[0]],tm=TEAMS[l.by]||TEAMS[0];
  if(l.at&&now()>=l.at){S.coins+=l.p;S.st.sold++;news.push({e:'💰',title:'SOLD!',body:tm[1]+' '+tm[0]+' bought your <b>'+c.n+'</b> for 💎'+l.p+'.'+(l.p>l.q?'<br>Waiting paid 💎'+(l.p-l.q)+' more than a quick sell.':''),sfx:'coin',burst:50})}
  else if(now()>=l.ex){S.slabs.push(l.s);news.push({e:'🏷️',title:'No buyer',body:'Nobody paid 💎'+l.p+' for <b>'+c.n+'</b>. It is back in your Showroom. Try a lower price.',sfx:'ok'})}
  else keep.push(l);
 });
 if(news.length){S.mk.list=keep;saveNow()}
 return news;
}
function tradeOffers(s){
 const r=seeded(s[4]*131+dnum(today())),w=worth(s),not=[s[0]],tms=shuffle(TEAMS.map((t,i)=>i),r);
 return shuffle([.78+r()*.08,.96+r()*.08,1.06+r()*.12],r).map((k,i)=>{
  const t=w*k;let o=null;for(const sp of[.07,.14,.28,.6]){o=slabIn(Math.max(1,t*(1-sp)),t*(1+sp),{un:1,not,r});if(o)break}
  if(o)not.push(o[0]);return o&&{s:o,by:tms[i]};
 }).filter(Boolean);
}
function aucLot(){
 if(S.mk.auc>=2)return null;
 if(!S.mk.lot){
  if(S.coins<25)return null;
  const c=S.coins,s=slabIn(Math.max(20,c*.45),Math.max(60,c*1.4),{un:1,maxp:3})||slabIn(20,Math.max(60,c*1.4),{maxp:3});
  if(!s)return null;
  S.mk.lot={s,by:shuffle(TEAMS.map((t,i)=>i)).slice(0,3)};save();
 }
 return S.mk.lot;
}

/* ---------- drawing ---------- */
function slabHTML(s,o){
 o=o||{};const c=CARD[s[0]],g=s[2];
 return'<div class="slab p'+s[1]+' g'+g+'"><div class="sl-lab"><div class="sl-gr"><b>'+g+'</b><small>'+GRADE[g][0]+'</small></div><div class="sl-in"><b>'+c.n+'</b><small>'+PAR[s[1]].n+(s[3]?' '+serTxt(s):'')+'</small></div><div class="sl-cg"><span>🐐</span><small>CG</small></div></div><div class="sl-win">'+cardHTML(c,s[1],serTxt(s),o.mini)+(o.cover?'<div class="scov"><span>?</span></div>':'')+'</div></div>';
}
function meSlabHTML(mini,cover){
 const lv=levelOf(S.xp),t=meTier(),nm=esc(S.name||'ROOKIE'),st=S.st;
 return'<div class="slab me p'+t+' g10"><div class="sl-lab"><div class="sl-gr"><b>'+lv+'</b><small>LEVEL</small></div><div class="sl-in"><b>'+nm+'</b><small>Rookie Card 1/1</small></div><div class="sl-cg"><span>🐐</span><small>CG</small></div></div><div class="sl-win"><div class="card r-L sp-'+S.sport+' par'+t+'"><div class="cf"><div class="c-top"><span>'+titleOf(lv)+'</span><span>'+SPE[S.sport]+'</span></div><div class="c-jer">'+jerseySVG()+'<i class="c-ser">1/1</i></div><div class="c-name">'+nm+'</div><div class="c-tag">'+PAR[t].n+' Rookie Card</div></div>'+
 (mini?'':'<div class="cb"><div class="c-h">The struggle</div><p>'+(st.wrong?'Missed '+st.wrong+' play'+(st.wrong===1?'':'s')+'. Every legend missed more.':'Rookie season. Misses are coming. So what?')+'</p><div class="c-h">The comeback</div><p>'+st.cb+' comeback'+(st.cb===1?'':'s')+'. '+st.flush+' bad plays flushed. '+st.real+' real drill day'+(st.real===1?'':'s')+'.</p><div class="c-sec">Flush it. Next play.</div></div>')+'</div>'+(cover?'<div class="scov"><span>?</span></div>':'')+'</div></div>';
}
function packArt(kind,live){
 const me=kind==='me';
 return'<div class="pack '+kind+'"'+(live?' id="pk" role="button" tabindex="0" aria-label="Rip the pack open"':'')+'><div class="pk-strip"></div><div class="pk-body"><span>🐐</span><b>'+(me?'ROOKIE<br>CARD':'SLAB<br>PACK')+'</b><em>'+(me?'1 OF 1':PACKS[kind].t)+'</em></div></div>';
}
const miniHTML=(s,attr,foot,cls)=>'<button class="smini'+(s[5]?' fav':'')+'" '+attr+'><span class="slabwrap mini">'+slabHTML(s,{mini:1})+'</span><span class="sm-n">'+lastName(CARD[s[0]])+'</span><span class="sm-v'+(cls||'')+'">'+foot+'</span></button>';
const keyTap=x=>{x.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();x.click()}}};
const reCards=()=>{const v=$('#view'),y=v?v.scrollTop:0;render();const w=$('#view');if(w)w.scrollTop=y};
function countUp(node,to,ms){
 if(!node)return;if(ms<=0){node.textContent=to.toLocaleString('en-US');return}
 const t0=performance.now();let last=-1,ts=0;
 const f=()=>{if(!node.isConnected)return;const n=performance.now(),p=clamp((n-t0)/ms,0,1),v=Math.round(to*(1-Math.pow(1-p,3)));if(v!==last){node.textContent=v.toLocaleString('en-US');last=v;if(n-ts>55){ts=n;SFX.play('cnt')}}if(p<1)requestAnimationFrame(f)};f();
}
/* flipping a card to its back: the story is the point */
function readStory(id){
 bump('story',1);
 if(id==='me')return save();
 const c=CARD[id];say(c.n+'. '+c.x+' '+c.y);
 if(!S.read[id]){S.read[id]=1;S.coins+=2;toast('📖 Scouting report read. +2 💎')}
 save();
}

/* ---------- ripping a pack ---------- */
function openPack(kind){
 const me=kind==='me';if(!me&&!(S.packs[kind]>0))return render();
 const P=me?{n:'Your Rookie Card'}:PACKS[kind];
 const m=el('<div class="modal packm"><div class="rp"><div class="pk-title">'+P.n+'</div><div class="rp-stage" id="rps">'+packArt(kind,1)+'</div><div class="rp-foot" id="rpf"><div class="hint">Swipe across the top to rip it open.</div><button class="btn ghost" id="pkx">Later</button></div></div></div>');
 document.body.appendChild(m);
 const pk=$('#pk',m),stage=$('#rps',m),foot=$('#rpf',m),T=ms=>reduceMotion()?0:ms/FAST;
 let prog=0,drag=null,done=false,pulls=[];
 const set=p=>{prog=clamp(p,0,1);pk.style.setProperty('--r',prog);pk.classList.add('go')};
 const close=()=>{
  m.remove();
  if(me){S.me=meTier()+1;S.packs.std++;saveNow();render();
   return modal({e:'🎁',title:'One on the house',body:'A free Rookie Pack. Every pack holds a graded slab of a legend.',cls:'cele',sfx:'coin',btns:[{t:'Rip it',fn:()=>openPack('std')}]})}
  saveNow();celebrate(badgeCele(newBadges()),render);
 };
 const result=(i,it)=>{
  if(!m.isConnected)return;
  const s=it.s,t=it.me?4:hitTier(s),w=it.me?0:worth(s),last=i===pulls.length-1;
  const tags=it.me?'<span>It levels up when you do</span>':(it.nw?'<span class="new">New legend</span>':'')+(s[3]?'<span>#'+serTxt(s)+'</span>':'')+(CARD[s[0]].s===hotSport()?'<span>🔥 Hot today</span>':'');
  foot.innerHTML='<div class="rv-res t'+t+'"><div class="rv-ban">'+(it.me?'1 OF 1':t?HITBAN[t]:pick(BASEPULL))+'</div><div class="rv-val">'+(it.me?'Priceless':'💎 <b id="rvn">0</b>')+'</div><div class="rv-tags">'+tags+'</div><div class="rv-btns">'+(it.me?'<button class="btn go wide" id="rvk">Mine forever</button>':'<button class="btn go" id="rvk">Keep</button><button class="btn gold" id="rvq">Sell '+gm(sellFor(s))+'</button>')+'</div><div class="hint">Tap the slab to read the story.</div></div>';
  if(t>=4){SFX.play('level');SFX.play('cheer');FX.burst(160);FX.rain(90);buzz([40,60,40,60,120])}
  else if(t===3){SFX.play('level');FX.burst(130);buzz([40,50,80])}
  else if(t===2){SFX.play('win');FX.burst(70);buzz([30,40,30])}
  else SFX.play(t?'shine':'ok');
  countUp($('#rvn',m),w,T(650));
  const next=()=>{if(last)return close();reveal(i+1)};
  $('#rvk',m).onclick=()=>{SFX.play('tap');next()};
  const q=$('#rvq',m);
  if(q)q.onclick=()=>{
   askSell(s,()=>{quickSell(s[4]);next()});
  };
 };
 const reveal=i=>{
  if(!m.isConnected)return;
  const it=pulls[i],s=it.s;let st=0;
  stage.innerHTML='<div class="rv p'+(it.me?meTier():s[1])+'" id="rv"><div class="beam"></div><div class="slabwrap rvs" id="rvs" role="button" tabindex="0">'+(it.me?meSlabHTML(0,1):slabHTML(s,{cover:1}))+'</div></div>';
  foot.innerHTML='<div class="hint big">'+(pulls.length>1?'Slab '+(i+1)+' of '+pulls.length+'. ':'')+'Tap the slab!</div>';
  SFX.play('whoosh');
  const rv=$('#rv',m),sw=$('#rvs',m);keyTap(sw);
  sw.onclick=()=>{
   if(st===0){
    st=1;rv.classList.add('s1');SFX.play('tick');foot.innerHTML='';
    setTimeout(()=>{rv.classList.add('s2');SFX.play('slam');buzz(25)},T(430));
    setTimeout(()=>{rv.classList.add('s3');SFX.play('flip')},T(900));
    setTimeout(()=>{st=2;result(i,it)},T(1300));
   }else if(st===2){sw.classList.toggle('flip');SFX.play('flip');if(sw.classList.contains('flip'))readStory(it.me?'me':s[0])}
  };
 };
 const finish=()=>{
  if(done)return;done=true;set(1);SFX.play('rip');buzz(40);pk.classList.add('open');foot.innerHTML='';
  pulls=me?[{me:1}]:ripPack(kind);saveNow();
  setTimeout(()=>reveal(0),T(560));
 };
 pk.addEventListener('pointerdown',e=>{if(done)return;drag={x:e.clientX,p:prog,mv:false};try{pk.setPointerCapture(e.pointerId)}catch(_){}});
 pk.addEventListener('pointermove',e=>{
  if(!drag||done)return;const dx=Math.abs(e.clientX-drag.x);if(dx<6)return;drag.mv=true;
  const np=drag.p+dx/(pk.offsetWidth*.8);if(Math.floor(np*4)>Math.floor(prog*4)){SFX.play('rip');buzz(8)}
  set(np);if(prog>=1)finish();
 });
 pk.addEventListener('pointerup',()=>{
  if(!drag||done){drag=null;return}const d=drag;drag=null;
  if(!d.mv){set(prog+.34);SFX.play('rip');buzz(12);if(prog>=.99)finish()}else if(prog>=.6)finish();
 });
 pk.addEventListener('pointercancel',()=>{drag=null});
 pk.addEventListener('keydown',e=>{if(done||(e.key!=='Enter'&&e.key!==' '))return;e.preventDefault();set(prog+.34);SFX.play('rip');if(prog>=.99)finish()});
 $('#pkx',m).onclick=()=>{SFX.play('tap');m.remove();render()};
}

/* ---------- looking at one slab ---------- */
function viewSlab(s,o){
 o=o||{};const c=CARD[s[0]],w=worth(s);let dirty=false;SFX.play('flip');
 const m=el('<div class="modal slm"><div class="slm-in"><div class="slabwrap big" id="vs" role="button" tabindex="0">'+slabHTML(s)+'</div><div class="slm-v">Worth '+gm(w)+(c.s===hotSport()?' 🔥':'')+'</div><div class="hint">Tap the slab to flip it.</div><div class="slm-b" id="vb"></div><button class="btn ghost wide" id="vx">Close</button></div></div>');
 document.body.appendChild(m);
 const vs=$('#vs',m),vb=$('#vb',m),close=()=>{m.remove();if(dirty)reCards()},gone=()=>{m.remove();reCards()};
 keyTap(vs);vs.onclick=()=>{vs.classList.toggle('flip');SFX.play('flip');if(vs.classList.contains('flip')){readStory(s[0]);dirty=true}};
 $('#vx',m).onclick=()=>{SFX.play('tap');close()};m.addEventListener('click',e=>{if(e.target===m)close()});
 const draw=()=>{
  if(o.buy){
   const b=o.buy,no=S.coins<b.p;
   vb.innerHTML='<button class="btn gold wide" id="vbuy"'+(no?' disabled':'')+'>'+(no?'You need '+gm(b.p):'Buy for '+gm(b.p))+'</button>';
   $('#vbuy',m).onclick=()=>{
    if(b.x||S.coins<b.p)return;S.coins-=b.p;b.x=1;addSlab(s);S.st.bought++;saveNow();SFX.play('coin');FX.burst(40);m.remove();
    toast('🃏 '+c.n+' is in your Showroom.');celebrate(badgeCele(newBadges()),reCards);
   };
   return;
  }
  if(o.ro){vb.innerHTML='';return}
  vb.innerHTML='<button class="btn sky'+(s[5]?' wide':'')+'" id="vst">'+(s[5]?'★ Showcased':'☆ Showcase')+'</button>'+(s[5]?'<p class="note">Showcased slabs can\'t be sold or traded.</p>':'<button class="btn gold" id="vq">Sell '+gm(sellFor(s))+'</button><button class="btn clay" id="vl">List it</button><button class="btn go" id="vt">Trade</button>');
  $('#vst',m).onclick=()=>{s[5]=s[5]?0:1;dirty=true;SFX.play('tap');save();draw()};
  if(s[5])return;
  $('#vq',m).onclick=()=>{
   askSell(s,()=>{quickSell(s[4]);gone()});
  };
  $('#vl',m).onclick=()=>{SFX.play('tap');listUI(s,gone)};
  $('#vt',m).onclick=()=>{SFX.play('tap');tradeUI(s,gone)};
 };
 draw();
}
function viewMe(){
 const nx=MENEXT[meTier()];SFX.play('flip');
 const m=el('<div class="modal slm"><div class="slm-in"><div class="slabwrap big" id="vs" role="button" tabindex="0">'+meSlabHTML()+'</div><div class="slm-v">Priceless</div><div class="hint">1 of 1. Not for sale.<br>'+(nx?'Next finish: '+nx[1]+' at level '+nx[0]+'.':'Top finish. You earned it.')+'</div><button class="btn ghost wide" id="vx">Close</button></div></div>');
 document.body.appendChild(m);const vs=$('#vs',m);keyTap(vs);
 vs.onclick=()=>{vs.classList.toggle('flip');SFX.play('flip');if(vs.classList.contains('flip'))readStory('me')};
 $('#vx',m).onclick=()=>{SFX.play('tap');m.remove()};m.addEventListener('click',e=>{if(e.target===m)m.remove()});
}
function listUI(s,done){
 if(S.mk.list.length>=3)return toast('🏷️ 3 listings max. Wait for one to sell.');
 const w=worth(s),ps=[.85,1,1.3].map(k=>Math.max(1,Math.round(w*k)));
 const m=modal({e:'🏷️',title:'List it for sale',body:'A quick sell pays 💎'+sellFor(s)+' right now. A listing pays more, but you wait.<div class="lst">'+[['Fast','Sells in minutes'],['Fair','Sells in a few hours'],['Dream','Might sell. Might not.']].map((x,i)=>'<button data-k="'+i+'"><b>'+x[0]+'</b><em>💎'+ps[i]+'</em><small>'+x[1]+'</small></button>').join('')+'</div>',dismiss:1,btns:[{t:'Never mind',c:'ghost'}]});
 $$('.lst button',m).forEach(x=>x.onclick=()=>{const k=+x.dataset.k;if(!listSlab(s[4],k))return;m.remove();SFX.play('ok');toast('🏷️ Listed for 💎'+ps[k]+'. Check back later.');done&&done()});
}
function tradeUI(s,done){
 if(S.mk.tr>=3)return toast('🤝 3 trades a day. More tomorrow.');
 const of=tradeOffers(s),w=worth(s);
 if(!of.length)return toast('No offers for this one today.');
 const m=el('<div class="modal"><div class="mcard trm"><h3>Trade offers</h3><div class="tr-you"><span class="slabwrap xs">'+slabHTML(s,{mini:1})+'</span><div><small>You give</small><b>'+CARD[s[0]].n+'</b><em>'+PAR[s[1]].n+' '+s[2]+'. <span>💎'+w+'</span></em></div></div><div class="tr-list">'+
  of.map((o,i)=>{const ow=worth(o.s),d=ow-w,tm=TEAMS[o.by];return'<div class="tr-row"><button class="slabwrap xs" data-v="'+i+'" aria-label="Look at this slab">'+slabHTML(o.s,{mini:1})+'</button><div><small>'+tm[1]+' '+tm[0]+'</small><b>'+CARD[o.s[0]].n+'</b><em>'+PAR[o.s[1]].n+' '+o.s[2]+'</em><em><span>💎'+ow+'</span> <i class="'+(d>0?'up':d<0?'dn':'')+'">'+(d>0?'▲ +'+d:d<0?'▼ '+d:'even')+'</i></em></div><button class="btn go" data-t="'+i+'">Trade</button></div>'}).join('')+
  '</div><button class="btn ghost wide" id="trx">No thanks</button></div></div>');
 document.body.appendChild(m);
 $('#trx',m).onclick=()=>{SFX.play('tap');m.remove()};
 $$('[data-v]',m).forEach(x=>x.onclick=()=>viewSlab(of[+x.dataset.v].s,{ro:1}));
 $$('[data-t]',m).forEach(x=>x.onclick=()=>{
  const o=of[+x.dataset.t],ow=worth(o.s),tm=TEAMS[o.by];
  const go=()=>{
   if(!dropSlab(s[4]))return m.remove();
   addSlab(o.s);S.mk.tr++;S.st.trades++;saveNow();m.remove();
   celebrate([{e:'🤝',title:'Trade done!',body:tm[1]+' '+tm[0]+': “GG! Nice trade.”<br><b>'+CARD[o.s[0]].n+'</b> is in your Showroom.',sfx:'ok',burst:40,btn:'GG'}].concat(badgeCele(newBadges())),()=>done&&done());
  };
  if(ow<w*.85)modal({e:'🤔',title:'Check the deal',body:'Their slab is worth 💎'+(w-ow)+' less than yours.',dismiss:1,btns:[{t:'Keep mine',c:'ghost'},{t:'Trade anyway',c:'clay',fn:go}]});else go();
 });
}
function checklist(sp){
 const rows=CARDS.filter(c=>c.s===sp).map(c=>{
  const mine=S.slabs.filter(s=>s[0]===c.id),best=mine.reduce((a,s)=>Math.max(a,s[1]),0);
  return'<li class="'+(mine.length?'on':'')+'"><i class="r-'+c.r+'"></i><b>'+c.n+'</b><small>'+(mine.length?PAR[best].n+(mine.length>1?' +'+(mine.length-1):''):RAR[c.r].n)+'</small><em>'+(mine.length?'✓':'')+'</em></li>';
 }).join('');
 modal({title:SPE[sp]+' '+SPN[sp]+' set',body:'<ul class="ckl">'+rows+'</ul>',dismiss:1,btns:[{t:'Close',c:'ghost'}]});
}
function oddsHTML(k){
 const P=PACKS[k],pc=x=>x+'%';
 return'<div class="odds"><b>Legend</b>'+['C','R','E','L'].filter(r=>P.rar[r]).map(r=>'<span>'+RAR[r].n+' '+pc(P.rar[r])+'</span>').join('')+'<b>Finish</b>'+PAR.map((p,i)=>'<span>'+p.n+' '+pc(P.par[i])+'</span>').join('')+'<b>Grade</b>'+[10,9,8,7].map(g=>'<span>Grade '+g+': '+pc(P.gr[g-7])+'</span>').join('')+'</div><p class="odds-n">A hot pack is always Gold or better.<br>The pull is luck. How many packs you earn is up to you.</p>';
}

/* ---------- auction: bid against three rival teams ---------- */
function aucUI(){
 const lot=S.mk.lot;if(!lot)return;
 const s=lot.s,c=CARD[s[0]],V=worth(s),inc=Math.max(1,Math.round(V*.06)),tm=lot.by.map(i=>TEAMS[i]||TEAMS[0]);
 const caps=[.45+Math.random()*.25,.6+Math.random()*.25,.7+Math.random()*.4].map(k=>Math.round(V*k));
 let cur=Math.max(2,Math.round(V*.3)),high=0,T=10,mine=0,over=false,nb=1+Math.random()*1.2,iv=0;
 const m=el('<div class="modal aucm"><div class="mcard"><h3>🔨 Auction</h3><div class="au-top"><span class="slabwrap sm2" id="aus">'+slabHTML(s,{mini:1})+'</span><div><b>'+c.n+'</b><small>'+PAR[s[1]].n+'. Grade '+s[2]+'.</small><em>Worth 💎'+V+'</em></div></div><div class="au-bid"><small id="auw"></small><b id="aup"></b></div><div class="au-t"><i id="aut"></i></div><div class="au-feed" id="auf"></div><div class="m-btns"><button class="btn go wide big" id="aub"></button><button class="btn ghost wide" id="auo">I\'m out</button></div></div></div>');
 document.body.appendChild(m);
 const W=$('#auw',m),P=$('#aup',m),B=$('#aut',m),F=$('#auf',m),bid=$('#aub',m),out=$('#auo',m);
 const upd=()=>{
  const me=high==='me',nx=cur+inc;
  W.textContent=me?'You are winning':tm[high][1]+' '+tm[high][0]+' is winning';
  P.textContent='💎'+cur;P.className=cur>V?'over':'';
  B.style.width=clamp(T/10,0,1)*100+'%';B.className=T<3?'low':'';
  bid.disabled=me||S.coins<nx;bid.textContent=me?'High bid is yours':S.coins<nx?'Not enough 💎':'Bid 💎'+nx;
  out.disabled=me;
 };
 const botBid=()=>{const cd=[0,1,2].filter(i=>i!==high&&caps[i]>=cur+inc);if(!cd.length)return false;high=pick(cd);cur+=inc;T=Math.max(T,5);return true};
 const end=()=>{
  if(over)return;over=true;clearInterval(iv);S.mk.auc++;S.mk.lot=null;m.remove();SFX.play('gavel');
  if(high==='me'){
   S.coins-=cur;addSlab(s);S.st.aucW++;saveNow();
   celebrate([{e:'🔨',title:'Sold! To you!',body:'You paid 💎'+cur+' for a slab worth 💎'+V+'.'+(cur<=V?' Smart bidding.':' Bidding wars cost extra.'),sfx:'win',burst:90}].concat(badgeCele(newBadges())),reCards);
  }else{
   const hi=cur>V,w=tm[high],cool=hi&&mine>0;if(cool){S.st.walk++;S.coins+=3}saveNow();
   celebrate([{e:cool?'🧊':'🔨',title:cool?'Cool head':'Sold!',body:w[1]+' '+w[0]+' paid 💎'+cur+'.'+(hi?' It is only worth 💎'+V+'.'+(cool?' You let it go. Pro move. +3 💎':''):' There is always another one.'),sfx:'ok',btn:'GG 🤝'}].concat(badgeCele(newBadges())),reCards);
  }
 };
 iv=setInterval(()=>{
  if(!m.isConnected){clearInterval(iv);return}
  if(over)return;
  const dt=.1*FAST;T-=dt;nb-=dt;
  if(nb<=0){if(botBid()){F.textContent=tm[high][1]+' '+tm[high][0]+' bid 💎'+cur;SFX.play('tick')}nb=.9+Math.random()*1.8}
  if(T<=0)return end();
  upd();
 },100);
 bid.onclick=()=>{if(over||high==='me'||S.coins<cur+inc)return;cur+=inc;high='me';mine++;T=Math.max(T,5);nb=Math.min(nb,.8+Math.random()*1.4);F.textContent='You bid 💎'+cur;SFX.play('coin');buzz(15);upd()};
 out.onclick=()=>{if(over||high==='me')return;SFX.play('tap');while(botBid()){}end()};
 $('#aus',m).onclick=()=>viewSlab(s,{ro:1});
 F.textContent='Bidding starts at 💎'+cur+'.';upd();
}

/* ---------- the Cards tab ---------- */
const cseg=()=>'<div class="seg s3">'+[['rip','Rip'],['show','Showroom'],['mkt','Market']].map(x=>'<button class="segb'+(CSUB===x[0]?' on':'')+'" data-c="'+x[0]+'">'+x[1]+'</button>').join('')+'</div>';
function vCards(){
 const v=$('#view');mkRoll();
 if(!S.me){
  v.innerHTML='<div class="pg ci"><div class="pg-h"><h2>The Card Shop is open</h2><p>Rip packs. Collect graded slabs. Sell and trade.</p></div><div class="ci-p">'+packArt('me')+'</div><p class="note">Your first rip is a 1 of 1. Nobody else has it.</p><button class="btn go wide big" id="cigo">Rip it</button></div>';
  $('#cigo',v).onclick=()=>{SFX.play('tap');openPack('me')};return;
 }
 ({rip:vRip,show:vShow,mkt:vMkt})[CSUB](v);
 $$('.seg.s3 .segb',v).forEach(x=>x.onclick=()=>{if(CSUB===x.dataset.c)return;CSUB=x.dataset.c;SHOWN=30;SFX.play('tap');render();$('#view').scrollTop=0});
 const news=mkTick(),up=meTier()+1;
 if(up>S.me){S.me=up;save();news.push({e:'⬆️',title:'Your card leveled up!',body:'Your rookie card is <b>'+PAR[up-1].n+'</b> now. You earned that.',sfx:'level',burst:80})}
 if(news.length)celebrate(news,reCards);
}
function vRip(v){
 const hot=S.chase>=HOTAT,need=3-(S.st.real%3),mine=['gold','star','pro','std'].filter(k=>S.packs[k]>0);
 let h='<div class="pg">'+cseg()+'<div class="pg-h"><h2>Rip packs</h2><p>Every pack holds a graded slab.</p></div>';
 h+='<div class="chase'+(hot?' hot':'')+'"><span>🔥</span><div><b>'+(hot?'Hot pack! Next rip is Gold or better.':'Hot meter')+'</b><div class="qb"><i style="width:'+clamp(S.chase/HOTAT,0,1)*100+'%"></i></div>'+(hot?'':'<small>Every rip fills it. Bigger packs fill it faster.</small>')+'</div></div>';
 if(mine.length)h+='<h3 class="sec">Your packs</h3>'+mine.map(k=>'<div class="si"><span class="pth '+k+'"></span><div><b>'+PACKS[k].n+' x'+S.packs[k]+'</b><small>'+PACKS[k].d+'</small></div><button class="btn go" data-rip="'+k+'">Rip</button></div>').join('');
 h+='<h3 class="sec">Pack shop. You have 💎'+S.coins+'</h3>'+PKORDER.map(k=>{const P=PACKS[k];return'<div class="si"><span class="pth '+k+'"></span><div><b>'+P.n+'</b><small>'+P.d+' <button class="lnk" data-odds="'+k+'">Odds</button></small></div><button class="btn gold" data-buyp="'+k+'"'+(S.coins<P.p?' disabled':'')+'>💎 '+P.p+'</button></div>'}).join('');
 h+='<h3 class="sec">Coach\'s Pack</h3><div class="hintbox cpk"><span class="pth gold"></span><div><b>3 slabs. One is Gold or better.</b><p>You can\'t buy it. Earn it with real drills: '+need+' more day'+(need>1?'s':'')+'. <button class="lnk" data-odds="gold">Odds</button></p><div class="hw-dots">'+[0,1,2].map(i=>'<i class="'+(i<S.st.real%3?'on':'')+'"></i>').join('')+'</div></div></div></div>';
 v.innerHTML=h;
 $$('[data-rip]',v).forEach(x=>x.onclick=()=>{SFX.play('tap');openPack(x.dataset.rip)});
 $$('[data-buyp]',v).forEach(x=>x.onclick=()=>{const k=x.dataset.buyp,P=PACKS[k];if(S.coins<P.p)return;S.coins-=P.p;S.packs[k]++;SFX.play('coin');saveNow();render();openPack(k)});
 $$('[data-odds]',v).forEach(x=>x.onclick=()=>{SFX.play('tap');modal({title:PACKS[x.dataset.odds].n+' odds',body:oddsHTML(x.dataset.odds),dismiss:1})});
}
function vShow(v){
 const sl=S.slabs.slice(),tot=sl.reduce((a,s)=>a+worth(s),0),ord={b:0,f:1,k:2,s:3},ex=extras();
 sl.sort((a,b)=>(b[5]-a[5])||(SSORT==='n'?b[4]-a[4]:SSORT==='s'?(ord[CARD[a[0]].s]-ord[CARD[b[0]].s])||(worth(b)-worth(a)):worth(b)-worth(a))||(b[4]-a[4]));
 let h='<div class="pg">'+cseg()+'<div class="pg-h"><h2>Showroom</h2><p>'+sl.length+' slab'+(sl.length===1?'':'s')+'. Worth '+gm(tot)+' today.<br>1 of 1s found: '+sl.filter(s=>s[1]===4).length+' of '+CARDS.length+'.</p></div>';
 h+='<button class="mecard" id="mec"><span class="slabwrap xs">'+meSlabHTML(1)+'</span><div><b>Your rookie card</b><small>1 of 1. Not for sale.<br>It levels up when you do.</small></div></button>';
 h+='<h3 class="sec">Sets</h3>'+['b','f','k','s'].map(sp=>{const all=CARDS.filter(c=>c.s===sp),have=all.filter(c=>owns(c.id)).length,cl=have===all.length&&!S.sets[sp];
  return'<button class="setrow'+(cl?' claim':'')+'" data-set="'+sp+'"><span>'+SPE[sp]+'</span><div><b>'+SPN[sp]+' set'+(S.sets[sp]?' ✓':'')+'</b><div class="qb"><i style="width:'+have/all.length*100+'%"></i></div></div><em>'+(cl?'🎁 Claim':have+'/'+all.length)+'</em></button>'}).join('');
 h+='<h3 class="sec">My slabs</h3>';
 if(sl.length)h+='<div class="chips srt">'+[['v','Worth'],['n','Newest'],['s','Sport']].map(x=>'<button class="chipb'+(SSORT===x[0]?' on':'')+'" data-srt="'+x[0]+'">'+x[1]+'</button>').join('')+'</div><div class="grid">'+sl.slice(0,SHOWN).map(s=>miniHTML(s,'data-u="'+s[4]+'" aria-label="'+CARD[s[0]].n+'"',gm(worth(s)))).join('')+'</div>'+(sl.length>SHOWN?'<button class="btn ghost wide" id="more" style="margin-top:14px">Show '+Math.min(30,sl.length-SHOWN)+' more</button>':'')+(ex.length>1?'<button class="btn gold wide" id="sx" style="margin-top:14px">Sell '+ex.length+' extras for '+gm(ex.reduce((a,s)=>a+sellFor(s),0))+'</button><p class="note">Extras are copies of a legend you already have. Your best one stays.</p>':'');
 else h+='<div class="hintbox">No slabs yet. Rip a pack!</div>';
 v.innerHTML=h+'</div>';
 $('#mec',v).onclick=viewMe;
 const mo=$('#more',v);if(mo)mo.onclick=()=>{SHOWN+=30;SFX.play('tap');reCards()};
 const sx=$('#sx',v);if(sx)sx.onclick=()=>{SFX.play('tap');const list=extras(),g=list.reduce((a,s)=>a+sellFor(s),0);
  modal({e:'💎',title:'Sell '+list.length+' extras?',body:'You get '+gm(g)+'. Your best copy of every legend stays. No take-backs.',dismiss:1,btns:[{t:'Sell them',c:'gold',fn:()=>{list.forEach(s=>quickSell(s[4],1));SFX.play('coin');toast('💎 Sold '+list.length+' extras for '+g.toLocaleString('en-US')+'.');celebrate(badgeCele(newBadges()),reCards)}},{t:'Keep them',c:'ghost'}]})};
 $$('[data-u]',v).forEach(x=>x.onclick=()=>{const s=S.slabs.find(z=>z[4]===+x.dataset.u);if(s)viewSlab(s)});
 $$('[data-srt]',v).forEach(x=>x.onclick=()=>{SSORT=x.dataset.srt;SFX.play('tap');reCards()});
 $$('[data-set]',v).forEach(x=>x.onclick=()=>{
  const sp=x.dataset.set;SFX.play('tap');
  if(!x.classList.contains('claim'))return checklist(sp);
  S.sets[sp]=1;S.coins+=300;S.packs.star++;S.inv.trophy=(S.inv.trophy||0)+1;saveNow();
  celebrate([{e:'🗂️',title:SPN[sp]+' set complete!',body:'Every '+SPN[sp].toLowerCase()+' legend is in your Showroom.<br>+300 💎, an All-Star Pack, and a trophy block for your park.',sfx:'level',burst:140}].concat(badgeCele(newBadges())),render);
 });
}
function vMkt(v){
 const hs=hotSport(),lot=aucLot();
 let h='<div class="pg">'+cseg()+'<div class="pg-h"><h2>Market</h2><p>Buy, sell and bid with the other teams.</p></div>';
 h+='<div class="hotbar">🔥 Hot today: '+SPE[hs]+' '+SPN[hs]+' slabs are worth 25% more.</div>';
 h+='<h3 class="sec">Auction</h3>'+(lot?'<button class="auc" id="auc"><span class="slabwrap sm2">'+slabHTML(lot.s,{mini:1})+'</span><div><b>'+CARD[lot.s[0]].n+'</b><small>'+PAR[lot.s[1]].n+'. Grade '+lot.s[2]+'. Worth '+gm(worth(lot.s))+'</small><span class="btn go">Join 🔨</span></div></button>':'<div class="hintbox">'+(S.mk.auc>=2?'Both auctions are done for today. New ones tomorrow.':'Earn 25 💎 to join an auction.')+'</div>');
 h+='<h3 class="sec">For sale today. You have 💎'+S.coins+'</h3><div class="grid">'+S.mk.buy.map((b,i)=>b.x?'<div class="smini sold"><span>SOLD</span></div>':miniHTML(b.s,'data-b="'+i+'" aria-label="'+CARD[b.s[0]].n+'"',gm(b.p),S.coins<b.p?' no':'')).join('')+'</div><p class="note">New slabs every day.</p>';
 h+='<h3 class="sec">My listings: '+S.mk.list.length+' of 3</h3>'+(S.mk.list.length?S.mk.list.map((l,i)=>'<div class="si"><span class="slabwrap xs">'+slabHTML(l.s,{mini:1})+'</span><div><b>'+CARD[l.s[0]].n+'</b><small>Listed for 💎'+l.p+'. '+['Should sell in minutes.','Should sell in a few hours.','Might sell. Might not.'][l.k]+'</small></div><button class="btn ghost" data-unl="'+i+'">Take back</button></div>').join(''):'<div class="hintbox">To sell or trade, tap a slab in your Showroom.</div>');
 v.innerHTML=h+'</div>';
 const a=$('#auc',v);if(a)a.onclick=()=>{SFX.play('tap');aucUI()};
 $$('[data-b]',v).forEach(x=>x.onclick=()=>{const b=S.mk.buy[+x.dataset.b];if(b&&!b.x)viewSlab(b.s,{buy:b})});
 $$('[data-unl]',v).forEach(x=>x.onclick=()=>{const l=S.mk.list.splice(+x.dataset.unl,1)[0];if(l){S.slabs.push(l.s);saveNow();SFX.play('tap');toast('Back in your Showroom.')}reCards()});
}
