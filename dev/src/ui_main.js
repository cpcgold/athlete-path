/* ================= MAIN: screens, building, onboarding, packs, grown-ups page ================= */
let TAB='path',pathScroll=true,QSUB='q',TOOL='dig';
const TABS=[['path','🗺️','Path'],['build','🧱','Build'],['cards','🃏','Cards'],['quests','🎯','Quests'],['me','👕','Locker']];
const PW=9,PH=11;
const badgeCele=bs=>bs.map(b=>({e:b.e,title:'Badge: '+b.n,body:b.d,sfx:'shine'}));
function render(){
 if(!S.on)return onboard();
 document.body.classList.remove('onb');
 const lv=levelOf(S.xp),a=levelAt(lv),b=levelAt(lv+1);
 $('#top').innerHTML='<div class="sb"><button class="sbc" data-go="quests"><small>Streak</small><b>🔥'+S.streak.n+'</b></button><button class="sbc" data-go="build"><small>Gems</small><b>💎'+(S.coins>=10000?(S.coins/1000).toFixed(1)+'k':S.coins)+'</b></button><div class="sbc"><small>Hearts</small><b>❤️'+S.hearts+'</b></div><button class="sbc" data-go="me"><small class="lv">Level '+lv+'</small><div class="xpb"><i style="width:'+clamp((S.xp-a)/(b-a),0,1)*100+'%"></i></div></button></div>';
 $$('#top [data-go]').forEach(x=>x.onclick=()=>{if(x.dataset.go==='quests')QSUB='q';go(x.dataset.go)});
 const dot={cards:!S.me||packCount()>0||S.mk.list.some(l=>l.at&&now()>=l.at),quests:S.day.q.length>0&&S.day.q.every(q=>q.done)&&!S.day.chest};
 $('#nav').innerHTML=TABS.map(t=>'<button class="nb'+(TAB===t[0]?' on':'')+'" data-t="'+t[0]+'"><span>'+t[1]+'</span><small>'+t[2]+'</small>'+(dot[t[0]]?'<i></i>':'')+'</button>').join('');
 $$('#nav .nb').forEach(x=>x.onclick=()=>go(x.dataset.t));
 const v=$('#view');v.className=TAB==='path'?'field':'';
 ({path:vPath,build:vBuild,cards:vCards,quests:vQuests,me:vMe})[TAB]();
}
function go(t){if(TAB!==t){TAB=t;pathScroll=true;$('#view').scrollTop=0}SFX.play('tap');render()}

/* ---------- path ---------- */
function vPath(){
 const units=allUnits(),cur=curNode(),dx=[0,46,74,46,0,-46,-74,-46],RH=100;let gi=0,h='';
 const lock=(t,s)=>'<div class="qk off"><span>🔒</span><div><b>'+t+'</b><small>'+s+'</small></div></div>';
 h+='<div class="quick">'+(S.done['u1-1']?'<button class="qk" id="qd"><span>💥</span><div><b>Home Run Derby</b><small>Best: '+S.st.endless+'</small></div></button>':lock('Home Run Derby','Finish 2 lessons'))+(S.done['u1-2']?'<button class="qk" id="qb"><span>🕹️</span><div><b>Arcade</b><small>Best: '+S.st.clBest+'% on target</small></div></button>':lock('Arcade','Coming up soon'))+'</div>';
 h+='<div class="goal"><small>Daily training</small><div class="gb"><i style="width:'+clamp(S.day.xp/S.set.goal,0,1)*100+'%"></i></div><b>'+Math.min(S.day.xp,S.set.goal)+'/'+S.set.goal+'</b></div>';
 units.forEach((u,ui)=>{
  const pts=u.n.map((n,i)=>[dx[(gi+i)%8],i*RH+RH/2]),line=pts.map(p=>p.join(',')).join(' '),H=u.n.length*RH;
  h+='<section class="unit" style="--uc:'+u.col+'"><header class="ub"><div><small>Unit '+(ui+1)+'</small><h2>'+u.t+'</h2><p>'+u.s+'</p></div><span>'+u.e+'</span></header><div class="nodes" style="height:'+H+'px"><svg class="trail" width="360" height="'+H+'" viewBox="-180 0 360 '+H+'"><polyline points="'+line+'"/><polyline class="chalk" points="'+line+'"/></svg>';
  u.n.forEach((n,i)=>{
   const d=S.done[n.id],isCur=!!cur&&cur.id===n.id,locked=!d&&!isCur;
   h+='<div class="nw'+(n.k==='B'?' bossn':'')+(n.k==='X'?' kx':'')+(pts[i][0]>0?' lft':'')+'" style="left:calc(50% + '+pts[i][0]+'px);top:'+pts[i][1]+'px"><button class="node'+(d?' done':'')+(isCur?' cur':'')+(locked?' lock':'')+'" data-id="'+n.id+'" aria-label="'+n.t+'"><span class="ni">'+(locked&&n.k!=='B'?'🔒':n.i)+'</span></button>'+(d?'<div class="nst">'+'★'.repeat(d)+'</div>':'')+'<div class="nl'+(isCur?' cur':'')+'">'+(isCur?'▶ ':'')+n.t+'</div></div>';
  });
  h+='</div></section>';gi+=u.n.length;
 });
 if(!pathDone())h+='<div class="more">Beat The Heckler to unlock Extra Innings: new games, forever.</div>';
 const v=$('#view');v.innerHTML=h;
 const nodes=allNodes();
 $$('.node',v).forEach(x=>x.onclick=()=>tapNode(nodes.find(n=>n.id===x.dataset.id)));
 const qd=$('#qd'),qb=$('#qb');
 if(qd)qd.onclick=()=>{SFX.play('tap');modal({e:'💥',title:'Home Run Derby',body:'Every right answer is a homer. Three outs and you are done. A comeback erases an out.',dismiss:1,btns:[{t:'Batter up',fn:()=>startRun({kind:'endless'})},{t:'Not now',c:'ghost'}]})};
 if(qb)qb.onclick=()=>{SFX.play('tap');const m=modal({e:'🕹️',title:'Arcade',body:'Three rounds. Win gems and blocks.<div class="spk" style="margin-top:12px">'+['b','f','k','s'].map(s=>'<button data-s="'+s+'"><span>'+SPE[s]+'</span>'+GAME[s].name+'</button>').join('')+'</div>',dismiss:1,btns:[{t:'Not now',c:'ghost'}]});
  $$('.spk button',m).forEach(x=>x.onclick=()=>{m.remove();const s=x.dataset.s;startRun({kind:'clutch',sport:s,combine:1,items:[{type:'clutch',c:'RESET',sport:s,rounds:3,lv:2}]})})};
 if(pathScroll){pathScroll=false;const c=$('.node.cur',v);if(c){const r=c.getBoundingClientRect(),vr=v.getBoundingClientRect();v.scrollTop+=r.top-vr.top-vr.height*.42}}
}
function tapNode(n){
 if(!n)return;SFX.play('tap');const d=S.done[n.id],cur=curNode();
 if(!d&&(!cur||cur.id!==n.id))return toast('🔒 Finish the ones before it first.');
 if(n.k==='X')return d?toast('🎁 You already opened this one.'):openChest(n);
 if(!d)return playNode(n);
 const kind={L:'Lesson',C:'Sports game',G:'Legend card',B:'Boss battle'}[n.k];
 modal({e:n.i,title:n.t,body:kind+'. Your best: '+'★'.repeat(d),dismiss:1,btns:[{t:'Play again',fn:()=>playNode(n)},{t:'Not now',c:'ghost'}]});
}
function playNode(n){
 if(n.k==='L')startRun({kind:'lesson',node:n,items:buildLesson(n)});
 else if(n.k==='G')startRun({kind:'lesson',node:n,items:buildLegend(n)});
 else if(n.k==='C')startRun({kind:'clutch',node:n,sport:n.sp,items:[{type:'clutch',c:'RESET',sport:n.sp,rounds:n.tut?2:3,lv:n.lv,tut:n.tut&&!S.done[n.id],title:n.t}]});
 else if(n.k==='B')startRun({kind:'boss',node:n,boss:BOSSES[n.boss],plus:n.plus||0});
}
function openChest(n){
 const lt=loot(6,1);S.coins+=40;S.packs.std++;S.done[n.id]=3;checkSeason();saveNow();SFX.play('coin');FX.burst(70);
 modal({e:'🎁',title:'Bonus chest!',body:'+40 💎, a Rookie Pack, and blocks:<br><span class="res-loot" style="color:#33333d;margin-top:8px">'+lootHTML(lt)+'</span>',cls:'cele',btns:[{t:'Rip the pack',fn:()=>openPack('std')},{t:'Later',c:'ghost',fn:render}]});
}

/* ---------- build: my park ---------- */
function parkInit(){
 if(!Array.isArray(S.park)||S.park.length!==PW*PH)S.park=new Array(PW*PH).fill('');
 if(!S.kit){S.kit=1;const k={dirt:14,chalk:8,base:4,mound:1,fence:10,seats:6,tree:3};for(const id in k)S.inv[id]=(S.inv[id]||0)+k[id];save();setTimeout(()=>toast('🧱 Starter kit added. Start building!'),300)}
}
function vBuild(){
 parkInit();
 const owned=BLOCKS.filter(b=>S.inv[b[0]]>0);if(TOOL!=='dig'&&!(S.inv[TOOL]>0))TOOL=owned.length?owned[0][0]:'dig';
 const placed=S.park.filter(x=>x).length;
 let h='<div class="pg"><div class="pg-h"><h2>'+(S.name?esc(S.name)+"'s Park":'My Park')+'</h2><p>Win blocks in games. Build your own ballpark.</p></div>';
 h+='<div class="park" id="park">'+S.park.map((t,i)=>'<button class="pc t-'+t+'" data-i="'+i+'" aria-label="field square">'+(t&&BLK[t]?BLK[t].e:'')+'</button>').join('')+'</div>';
 h+='<div class="hot" id="hot"><button class="slot dig'+(TOOL==='dig'?' on':'')+'" data-t="dig" aria-label="Dig">⛏️</button>'+owned.map(b=>'<button class="slot t-'+b[0]+(TOOL===b[0]?' on':'')+'" data-t="'+b[0]+'" aria-label="'+b[2]+'">'+b[1]+'<em>'+S.inv[b[0]]+'</em></button>').join('')+'</div>';
 h+='<p class="note" style="text-align:left;margin-top:0">'+(TOOL==='dig'?'⛏️ Dig: tap a block to pick it back up.':'Tap the field to place: <b style="color:#fff">'+BLK[TOOL].n+'</b>')+' '+placed+' placed so far.</p>';
 h+='<h3 class="sec">Block shop. You have 💎'+S.coins+'</h3>'+BLOCKS.map(b=>'<div class="si"><span class="bk t-'+b[0]+'">'+b[1]+'</span><div><b>'+b[2]+'</b><small>You have '+(S.inv[b[0]]||0)+'</small></div><button class="btn gold" data-buy="'+b[0]+'"'+(S.coins<b[3]?' disabled':'')+'>💎 '+b[3]+'</button></div>').join('')+'</div>';
 const v=$('#view');v.innerHTML=h;
 const re=()=>{const y=v.scrollTop,hot=$('#hot'),x=hot?hot.scrollLeft:0;render();$('#view').scrollTop=y;const h2=$('#hot');if(h2)h2.scrollLeft=x};
 $$('.pc',v).forEach(c=>c.onclick=()=>{
  const i=+c.dataset.i,cur=S.park[i];
  if(TOOL==='dig'){if(!cur)return;S.inv[cur]=(S.inv[cur]||0)+1;S.park[i]='';SFX.play('hit')}
  else{if(cur===TOOL)return;if(!(S.inv[TOOL]>0))return toast('You are out of those. Win or buy more.');if(cur)S.inv[cur]=(S.inv[cur]||0)+1;S.park[i]=TOOL;S.inv[TOOL]--;SFX.play('pop');buzz(10)}
  save();const bs=newBadges();if(bs.length)celebrate(badgeCele(bs),re);else re();
 });
 $$('.slot',v).forEach(s=>s.onclick=()=>{TOOL=s.dataset.t;SFX.play('tap');re()});
 $$('[data-buy]',v).forEach(x=>x.onclick=()=>{const b=BLK[x.dataset.buy];if(S.coins<b.p)return;S.coins-=b.p;S.inv[b.id]=(S.inv[b.id]||0)+1;TOOL=b.id;SFX.play('coin');save();re()});
}

/* ---------- quests and league ---------- */
function holdBtn(btn,ms,fn){
 let t0=0,raf=0,held=false;
 const frame=()=>{if(!held)return;const p=clamp((performance.now()-t0)/ms,0,1);btn.style.setProperty('--p',p);if(p>=1){held=false;btn.style.setProperty('--p',0);fn();return}raf=requestAnimationFrame(frame)};
 btn.addEventListener('pointerdown',e=>{e.preventDefault();if(btn.disabled||held)return;held=true;t0=performance.now();btn.classList.add('on');frame()});
 ['pointerup','pointercancel','pointerleave'].forEach(ev=>btn.addEventListener(ev,()=>{held=false;cancelAnimationFrame(raf);btn.classList.remove('on');btn.style.setProperty('--p',0)}));
 btn.addEventListener('contextmenu',e=>e.preventDefault());
}
const segHTML=()=>'<div class="seg"><button class="segb'+(QSUB==='q'?' on':'')+'" data-q="q">Quests</button><button class="segb'+(QSUB==='l'?' on':'')+'" data-q="l">League</button></div>';
const segBind=v=>$$('.segb',v).forEach(x=>x.onclick=()=>{if(QSUB===x.dataset.q)return;QSUB=x.dataset.q;SFX.play('tap');render();$('#view').scrollTop=0});
function vQuests(){
 if(QSUB==='l')return vLeague();
 const q=S.day.q,all=q.length>0&&q.every(x=>x.done),days=[],hw=[];
 for(let i=6;i>=0;i--){const t=now()-i*864e5,d=dstr(t);days.push('<div class="'+(S.act.includes(d)?'on':'')+(i===0?' td':'')+'"><i></i><small>'+'SMTWTFS'[new Date(t).getDay()]+'</small></div>');hw.push('<i class="'+(S.st.realLog.includes(d)?'on':'')+'"></i>')}
 const toGold=3-(S.st.real%3);
 let h='<div class="pg">'+segHTML()+'<div class="streak"><div class="fl">🔥</div><div><div class="st-n">'+S.streak.n+'-day streak</div><small>Best: '+S.streak.best+'. Streak freezes: '+(S.streak.fr?'🧊'.repeat(S.streak.fr):'none')+'</small></div></div><div class="week">'+days.join('')+'</div>';
 h+='<h3 class="sec">Today\'s quests</h3>'+q.map(x=>'<div class="quest'+(x.done?' done':'')+'"><span>'+QDEF[x.k].e+'</span><div><b>'+QDEF[x.k].t(x.g)+'</b><div class="qb"><i style="width:'+x.p/x.g*100+'%"></i></div></div><em>'+(x.done?'✓':x.p+'/'+x.g)+'</em></div>').join('');
 h+='<button class="btn gold wide" id="chest"'+(all&&!S.day.chest?'':' disabled')+'>'+(S.day.chest?'Chest opened ✓':all?'🎁 Open your quest chest':'🎁 Finish both for a chest')+'</button>';
 h+='<h3 class="sec">Coach\'s homework</h3><div class="hw"><div class="hw-t">Did your real drills today?</div><p>The ones your coach gave you. In real life.</p><div class="hw-dots">'+hw.join('')+'</div><button class="btn clay wide hold" id="hw"'+(S.day.real?' disabled':'')+'><span>'+(S.day.real?'Checked in today ✓':'Hold to check in')+'</span></button><small>'+toGold+' more day'+(toGold>1?'s':'')+' for a Coach\'s Pack. Pros don\'t fake reps.</small></div>';
 h+='<h3 class="sec">Badges</h3><div class="badges">'+BADGES.map(b=>'<div class="bdg'+(S.badges[b.id]?' on':'')+'"><span>'+b.e+'</span><b>'+b.n+'</b><small>'+b.d+'</small></div>').join('')+'</div></div>';
 const v=$('#view');v.innerHTML=h;segBind(v);
 const ch=$('#chest');if(all&&!S.day.chest)ch.onclick=()=>{const lt=loot(4,1);S.day.chest=true;S.coins+=30;S.packs.std++;saveNow();SFX.play('coin');FX.burst(70);modal({e:'🎁',title:'Quest chest!',body:'+30 💎, a Rookie Pack, and blocks:<br><span class="res-loot" style="color:#33333d;margin-top:8px">'+lootHTML(lt)+'</span>',cls:'cele',btns:[{t:'Rip the pack',fn:()=>openPack('std')},{t:'Later',c:'ghost',fn:render}]})};
 const hb=$('#hw');if(!S.day.real)holdBtn(hb,1300,()=>{
  rollDay();S.day.real=true;S.st.real++;S.st.realLog.push(today());if(S.st.realLog.length>150)S.st.realLog.shift();
  const lt=loot(5,1),ax=addXP(30),up=markActive(),cele=[{e:'📋',title:'Real reps logged!',body:'+30 XP and blocks: <span class="res-loot" style="color:#33333d;display:inline-flex">'+lootHTML(lt)+'</span><br>That work shows up on game day.',sfx:'win',burst:60}];
  if(S.st.real%3===0){S.packs.gold++;cele.push({e:'🏅',title:'Coach\'s Pack earned!',body:'Three days of real drills. Three slabs, and one is Gold or better. Rip it in Cards.',sfx:'shine',burst:80})}
  if(up)cele.push({e:'🔥',title:S.streak.n+'-day streak!',body:'Real work counts toward your streak too.',sfx:'combo'});
  if(ax.lvl)cele.push({e:'⭐',title:'Level '+ax.lvl+'!',body:'You are now a <b>'+titleOf(ax.lvl)+'</b>. +20 💎',sfx:'level'});
  cele.push.apply(cele,badgeCele(newBadges()));saveNow();celebrate(cele,render);
 });
}
function vLeague(){
 rollWeek();const rows=lgTable(),me=rows.findIndex(r=>r.me),target=me>0?rows[me-1]:rows[1],ms=weekStart().getTime()+6048e5-now(),dd=Math.floor(ms/864e5),hh=Math.floor(ms%864e5/36e5);
 const v=$('#view');
 v.innerHTML='<div class="pg">'+segHTML()+'<div class="lg-head"><div class="lg-t">'+TIERS[S.lg.tier]+'</div><p>Earn XP all week. '+dd+'d '+hh+'h left.</p></div><ol class="lg">'+rows.map((r,i)=>'<li class="'+(r.me?'me':'')+(i===2?' cut':'')+'"><span class="rk">'+(i+1)+'</span><span class="te">'+r.e+'</span><span class="tn">'+esc(r.n)+'</span><b>'+r.xp+' XP</b></li>').join('')+'</ol><button class="btn sky wide" id="gg"'+(S.day.gg?' disabled':'')+'>'+(S.day.gg?'GG sent today 🤝':'🤝 Send a GG to the '+esc(target.n))+'</button><p class="note">Pros respect their rivals. One GG a day.</p></div>';
 segBind(v);
 const g=$('#gg');if(g&&!S.day.gg)g.onclick=()=>{S.day.gg=true;S.st.gg++;addXP(5);bump('gg',1);SFX.play('ok');toast(target.e+' '+target.n+': “GG! See you out there.” +5 XP');const bs=newBadges();save();celebrate(badgeCele(bs),render)};
}

/* ---------- locker ---------- */
function growth(){
 const c=S.st.combine.slice(-10);
 if(!c.length)return'<div class="chart"><p>Play an Arcade game to start your chart. Watch what reps do.</p></div>';
 const first=c[0][1],last=c[c.length-1][1],best=Math.max.apply(null,c.map(x=>x[1]));
 const msg=c.length<2?'That is day one: '+first+'% on target. Come back and beat it.':last>first?'Up '+(last-first)+' points since your first Arcade day. That is what reps do.':best>first?'Your best is '+best+'%. You have already beaten day one.':'Some days are up, some are down. The reps still count.';
 return'<div class="chart"><div class="bars">'+c.map(x=>'<div style="height:'+Math.max(6,x[1])+'%"><b>'+x[1]+'%</b></div>').join('')+'</div><p>'+msg+'</p></div>';
}
function vMe(){
 const lv=levelOf(S.xp),a=levelAt(lv),b=levelAt(lv+1),own=id=>!!S.own[id];
 const sw=k=>COLORS.map(c=>'<button style="background:'+c+'" data-c="'+c+'" data-k="'+k+'" class="'+(S[k]===c?'on':'')+'" aria-label="color"></button>').join('');
 const styles=[['solid','Solid']].concat(SHOP.filter(s=>s.id.indexOf('j:')===0&&own(s.id)).map(s=>[s.id.slice(2),s.n]));
 const fxs=[['confetti','Confetti']].concat(SHOP.filter(s=>s.id.indexOf('fx:')===0&&own(s.id)).map(s=>[s.id.slice(3),s.n]));
 let h='<div class="pg"><div class="me-top"><div class="me-j" id="mej">'+jerseySVG()+'</div><div><h2>'+esc(S.name||'Rookie')+'</h2><div class="me-ti">'+titleOf(lv)+'. Level '+lv+'</div><div class="xpb big"><i style="width:'+clamp((S.xp-a)/(b-a),0,1)*100+'%"></i></div><small>'+(S.xp-a)+' / '+(b-a)+' XP to level '+(lv+1)+'</small></div></div>';
 h+='<div class="stats">'+[['⚡',S.st.cb,'Comebacks'],['🚽',S.st.flush,'Flushes'],['🌬️',S.st.breath,'Resets'],['📋',S.st.real,'Real drill days'],['🥊',S.st.boss,'Boss wins'],['🔥',S.streak.best,'Best streak']].map(s=>'<div><span>'+s[0]+'</span><b>'+s[1]+'</b><small>'+s[2]+'</small></div>').join('')+'</div>';
 h+='<h3 class="sec">My growth</h3>'+growth();
 h+='<h3 class="sec">Trophy case</h3><div class="troph">'+BOSSORDER.map(id=>'<div class="'+(S.bossWon[id]?'on':'')+'"><span>'+(S.bossWon[id]?BOSSES[id].e:'❔')+'</span><small>'+(S.bossWon[id]?BOSSES[id].n:'Not yet')+'</small></div>').join('')+'</div>';
 h+='<h3 class="sec">My jersey</h3><div class="fld"><label for="nm">Name</label><input id="nm" maxlength="10" value="'+esc(S.name)+'" autocomplete="off" autocapitalize="characters" spellcheck="false"></div><div class="fld"><label for="nn">Number</label><input id="nn" inputmode="numeric" maxlength="2" value="'+esc(S.num)+'"></div><div class="fld"><label>Color</label><div class="sw">'+sw('colA')+'</div></div><div class="fld"><label>Trim</label><div class="sw">'+sw('colB')+'</div></div>';
 h+='<div class="fld"><label>Style</label><div class="chips">'+styles.map(s=>'<button class="chipb'+(S.jersey===s[0]?' on':'')+'" data-j="'+s[0]+'">'+s[1]+'</button>').join('')+'</div></div><div class="fld"><label>Sport</label><div class="chips">'+['b','f','k','s'].map(s=>'<button class="chipb'+(S.sport===s?' on':'')+'" data-sp="'+s+'">'+SPE[s]+' '+SPN[s]+'</button>').join('')+'</div></div><div class="fld"><label>Party</label><div class="chips">'+fxs.map(s=>'<button class="chipb'+(S.fx===s[0]?' on':'')+'" data-fx="'+s[0]+'">'+s[1]+'</button>').join('')+'</div></div>';
 h+='<h3 class="sec">Shop. You have 💎'+S.coins+'</h3>'+SHOP.filter(s=>s.id==='freeze'||!own(s.id)).map(s=>{const full=s.id==='freeze'&&S.streak.fr>=2;return'<div class="si"><span>'+s.e+'</span><div><b>'+s.n+'</b><small>'+(full?'You have 2. That is the max.':s.d)+'</small></div><button class="btn gold" data-buy="'+s.id+'"'+(S.coins<s.p||full?' disabled':'')+'>💎 '+s.p+'</button></div>'}).join('');
 h+='<p class="note" style="text-align:left">Card packs are in the Cards tab now.</p><h3 class="sec">Settings</h3><button class="tog'+(S.set.snd?' on':'')+'" data-set="snd"><span>🔊 Sound</span><i></i></button><button class="tog'+(S.set.say?' on':'')+'" data-set="say"><span>🗣️ Read questions out loud</span><i></i></button></div>';
 const v=$('#view');v.innerHTML=h;
 const rj=()=>{$('#mej').innerHTML=jerseySVG();save()};
 $('#nm').oninput=e=>{S.name=e.target.value.replace(/[^A-Za-z0-9 .'-]/g,'').toUpperCase().slice(0,10);rj()};
 $('#nn').oninput=e=>{const n=e.target.value.replace(/\D/g,'').slice(0,2);S.num=n===''?0:+n;rj()};
 const re=()=>{save();const y=v.scrollTop;render();$('#view').scrollTop=y};
 $$('.sw button',v).forEach(x=>x.onclick=()=>{S[x.dataset.k]=x.dataset.c;SFX.play('tap');re()});
 $$('[data-j]',v).forEach(x=>x.onclick=()=>{S.jersey=x.dataset.j;SFX.play('tap');re()});
 $$('[data-sp]',v).forEach(x=>x.onclick=()=>{S.sport=x.dataset.sp;SFX.play('tap');re()});
 $$('[data-fx]',v).forEach(x=>x.onclick=()=>{S.fx=x.dataset.fx;SFX.play('tap');FX.burst(40);re()});
 $$('[data-set]',v).forEach(x=>x.onclick=()=>{const k=x.dataset.set;S.set[k]=!S.set[k];if(k==='say'&&S.set.say)say('Okay. I will read to you.');SFX.play('tap');re()});
 $$('[data-buy]',v).forEach(x=>x.onclick=()=>{
  const s=SHOP.find(z=>z.id===x.dataset.buy);if(!s||S.coins<s.p)return;S.coins-=s.p;SFX.play('coin');
  if(s.id==='freeze'){S.streak.fr=Math.min(2,S.streak.fr+1);toast('🧊 Streak Freeze ready.')}
  else{S.own[s.id]=1;if(s.id.indexOf('j:')===0)S.jersey=s.id.slice(2);else{S.fx=s.id.slice(3);FX.burst(60)}toast(s.e+' '+s.n+' is yours.')}
  re();
 });
}

/* ---------- first run ---------- */
function onboard(){
 document.body.classList.add('onb');const v=$('#view');v.className='';let step=0;
 const draw=()=>{
  if(step===0){
   v.innerHTML='<div class="ob"><div class="logo"><div class="base"><span>⚾</span></div><h1>Athlete<br>Path</h1><p>Rookie to legend</p></div><button class="btn go wide big" id="go">Play ball</button></div>';
   $('#go').onclick=()=>{SFX.unlock();SFX.play('ok');step=1;draw()};
  }else if(step===1){
   v.innerHTML='<div class="ob plain"><h2>Make your jersey</h2><div class="ob-j" id="obj">'+jerseySVG()+'</div><div class="fld"><label for="nm">Name</label><input id="nm" maxlength="10" placeholder="YOUR NAME" value="'+esc(S.name)+'" autocomplete="off" autocapitalize="characters" spellcheck="false"></div><div class="fld"><label for="nn">Number</label><input id="nn" inputmode="numeric" maxlength="2" value="'+esc(S.num)+'"></div><div class="fld"><label>Color</label><div class="sw" id="swa"></div></div><div class="fld"><label>Trim</label><div class="sw" id="swb"></div></div><div class="sp"></div><button class="btn go wide big" id="go">Next</button></div>';
   const rj=()=>{$('#obj').innerHTML=jerseySVG()};
   const sws=()=>{[['swa','colA'],['swb','colB']].forEach(p=>{$('#'+p[0]).innerHTML=COLORS.map(c=>'<button style="background:'+c+'" data-c="'+c+'" class="'+(S[p[1]]===c?'on':'')+'" aria-label="color"></button>').join('');$$('#'+p[0]+' button').forEach(x=>x.onclick=()=>{S[p[1]]=x.dataset.c;SFX.play('tap');sws();rj()})})};
   sws();
   $('#nm').oninput=e=>{S.name=e.target.value.replace(/[^A-Za-z0-9 .'-]/g,'').toUpperCase().slice(0,10);rj()};
   $('#nn').oninput=e=>{const n=e.target.value.replace(/\D/g,'').slice(0,2);S.num=n===''?0:+n;rj()};
   $('#go').onclick=()=>{SFX.play('ok');S.name=S.name.trim();step=2;draw()};
  }else{
   v.innerHTML='<div class="ob plain"><h2>What\'s your main sport?</h2><p class="hint">You will play all four.</p><div class="spk">'+['b','f','k','s'].map(s=>'<button data-s="'+s+'"><span>'+SPE[s]+'</span>'+SPN[s]+'</button>').join('')+'</div><div class="sp"></div></div>';
   $$('.spk button').forEach(x=>x.onclick=()=>{
    S.sport=x.dataset.s;S.on=true;rollDay();rollWeek();saveNow();SFX.play('level');
    modal({e:'🐐',title:'I\'m Coach G',body:'Pros train two things: the body and the brain. I train the brain.<br><br>Win games. Earn gems and blocks. Build your own ballpark.'+(VET?'<br><br>Your '+VET+' XP came with you.':'')+'<br><br>Ready, rookie?',btns:[{t:'Let\'s go',fn:()=>{render();const n=curNode();if(n)playNode(n)}}]});
   });
  }
 };
 draw();
}

/* ---------- messages when the app opens ---------- */
function afterOpen(){
 const list=[];
 if(S.streak.lost){list.push({e:'💪',title:'Welcome back',body:'You missed a day and your '+S.streak.lost+'-day streak reset. So what? Pros miss days too. What matters is the comeback.<br><br><b>Comeback bonus: double XP on your next game.</b>',sfx:'ok',btn:'Start a new one'});S.streak.lost=0}
 if(S.streak.froze){list.push({e:'🧊',title:'Streak saved',body:'A Streak Freeze covered the day you missed. Your '+S.streak.n+'-day streak is safe.',sfx:'ok'});S.streak.froze=0}
 if(S.lg.res){const r=S.lg.res;list.push(r.up?{e:'📈',title:'Called up!',body:'You finished #'+r.rank+' in '+TIERS[r.tier]+'. Welcome to <b>'+TIERS[r.tier+1]+'</b>. +100 💎',sfx:'level',burst:120}:{e:'🤝',title:'Season over',body:'You finished #'+r.rank+' in '+TIERS[r.tier]+'. The '+esc(r.champ)+' took it. Tip your cap. New week, new shot.',sfx:'ok',btn:'Good game'});S.lg.res=null}
 mkTick().forEach(x=>list.push(x));
 let shop=false;
 if(S.nw<1){S.nw=1;if(!S.me&&S.st.lessons>0){shop=true;list.push({e:'🃏',title:'New: the Card Shop',body:'Rip packs. Collect graded slabs of the legends. Sell, trade and bid.<br><br>Your first rip is free.',sfx:'level',burst:80,btn:'Show me'})}}
 if(list.length){save();celebrate(list,()=>{if(shop){TAB='cards';CSUB='rip'}render()})}
}

/* ---------- grown-ups page (athlete-path.netlify.app/#parents) ---------- */
function vParents(){
 const st=S.st,tot=st.right+st.wrong,acc=tot?Math.round(100*st.right/tot):0,bb=st.wrong?Math.round(100*st.cb/st.wrong):0,mins=Math.round(st.secs/60),days=[];
 for(let i=13;i>=0;i--){const d=dstr(now()-i*864e5);days.push('<i class="'+(st.realLog.includes(d)?'on':'')+'" title="'+d+'"></i>')}
 const cons=Object.keys(CON).filter(c=>S.con[c]).map(c=>'<div class="pbar"><span>'+CON[c].e+' '+CON[c].n+'</span><div><i style="width:'+S.con[c].s*20+'%"></i></div><small>'+Math.round(100*S.con[c].r/Math.max(1,S.con[c].n))+'%</small></div>').join('')||'<p>No games played yet.</p>';
 const p=el('<div class="par"><div class="par-in"><h1>Athlete Path: for grown-ups</h1><p>This page is not linked anywhere in the game. Nothing here leaves this device.</p>'+
 '<h2>How it is going</h2><div class="pgrid">'+[[S.act.length,'Days played'],[S.streak.n,'Current streak'],[st.lessons,'Lessons finished'],[mins+' min','Time in the game'],[acc+'%','Answers right'],[bb+'%','Bounce-back rate'],[st.flush,'Bad plays flushed'],[st.breath,'Reset breaths'],[st.boss,'Bosses beaten'],[st.real,'Real drill days'],[st.rips,'Packs ripped'],[Object.keys(S.read).length,'Card stories read']].map(x=>'<div><b>'+x[0]+'</b><small>'+x[1]+'</small></div>').join('')+'</div>'+
 '<p style="margin-top:10px"><b>Bounce-back rate</b> is how often a miss is followed by a right answer. It is the number this game is built to raise.</p>'+
 '<h2>Real drills, last 14 days</h2><div class="hw-dots">'+days.join('')+'</div><p>The “Coach\'s homework” check-in on the Quests tab is honor-system. Each check-in pays XP and building blocks, and every third one earns a Coach\'s Pack: three slabs, one of them Gold or better. It cannot be bought with gems.</p>'+
 '<h2>Skills so far</h2>'+cons+
 '<h2>How the game teaches</h2><ul><li>Every miss is followed by a flush and a “bounce back” chance. A comeback pays the same as never missing.</li><li>In the sports games, a failed play leads to “What\'s your response?” The pro response earns gems, a calmer and easier next try, and a second chance.</li><li>Holding the blue button to breathe makes the target bigger. He feels that calm works before anyone tells him.</li></ul>'+
 '<h2>The Card Shop</h2><p>Packs cost gems, and gems only come from playing. There is no real money anywhere in the game.</p><ul><li>Every slab has a legend\'s struggle and comeback on the back. Reading a new one pays a small bonus.</li><li>His own rookie card is a 1 of 1 that cannot be sold. Its back shows his misses and his comebacks, in the same words as the legends\' cards.</li><li>Selling: a quick sell pays less now, a listing pays more later. Waiting is rewarded.</li><li>Auctions: when the price climbs past what a slab is worth and he lets it go, the game calls that the pro move.</li><li>Trades show both values first, and a lopsided one asks him to check the deal.</li><li>The odds are posted on every pack. The pull is luck; how many packs he earns is up to him.</li></ul>'+
 '<h2>The words the game teaches</h2><p>They work best when the same words show up in real life, said calmly and briefly.</p><ul><li><b>“Flush it.”</b> After any mistake.</li><li><b>“Next play.” / “Next pitch.”</b> The only one that matters.</li><li><b>“What\'s your response?”</b> The question the game asks after every failed play.</li><li><b>“Not yet.”</b> The answer to “I can\'t.”</li><li><b>“Breathe. Target. Throw.”</b> The reset.</li><li><b>“Control what you can.”</b> For umps, bad hops and lag.</li><li><b>“I got you.”</b> What teammates say after an error.</li><li><b>“GG.”</b> Win or lose.</li></ul>'+
 '<h2>What tends to help</h2><ul><li>Praise the work, not the talent: “Your drills are paying off” lands better than “You\'re a natural.”</li><li>Right after a game, “I love watching you play” is enough. Coaching can wait.</li><li>When he says “I stink,” skip the argument. Try: “Tough one. What would you tell a teammate?”</li><li>Let him see you flush one of your own mistakes.</li><li>The villains in the game are the voices: The Meltdown, Doubt, The Blamer, The Heckler. “Sounds like The Heckler talking” separates him from the thought.</li></ul>'+
 '<h2>Settings</h2><p>Daily training goal</p><select id="pg"><option value="50">50 XP (about one lesson)</option><option value="100">100 XP (about two lessons)</option><option value="150">150 XP (about three lessons)</option></select>'+
 '<p style="margin-top:14px">Move progress to another device: copy this code, open this page there, paste it and press Load.</p><textarea id="px" rows="3" spellcheck="false"></textarea><div><button class="btn sky" id="pc">Copy my code</button><button class="btn clay" id="pl">Load pasted code</button></div>'+
 '<div style="margin-top:18px"><button class="btn go" id="pb">Back to the game</button><button class="btn ghost" id="pr">Erase all progress</button></div></div></div>');
 document.body.innerHTML='';document.body.appendChild(p);document.body.style.overflow='auto';
 const sel=$('#pg');sel.value=String(S.set.goal);sel.onchange=()=>{S.set.goal=+sel.value;saveNow()};
 $('#pc').onclick=()=>{const code=btoa(unescape(encodeURIComponent(JSON.stringify(S))));$('#px').value=code;$('#px').select();try{navigator.clipboard.writeText(code)}catch(e){}};
 $('#pl').onclick=()=>{try{const o=JSON.parse(decodeURIComponent(escape(atob($('#px').value.trim()))));if(!o||o.v!==2)throw 0;localStorage.setItem(KEY,JSON.stringify(o));alert('Loaded. Opening the game.');location.href=location.pathname}catch(e){alert('That code did not work. Copy it again from the other device.')}};
 $('#pb').onclick=()=>{location.href=location.pathname};
 $('#pr').onclick=()=>{if(confirm('Erase all progress on this device? This cannot be undone.')){localStorage.removeItem(KEY);localStorage.removeItem('xp');localStorage.removeItem('streak');location.href=location.pathname}};
}

/* ---------- boot ---------- */
function init(){
 load();
 if(location.hash==='#parents')return vParents();
 FX.init();
 ['pointerdown','touchend','click'].forEach(ev=>document.addEventListener(ev,()=>SFX.unlock(),{passive:true}));
 document.addEventListener('touchstart',()=>{},{passive:true});
 if(S.on){rollDay();rollWeek()}
 render();
 if(S.on)afterOpen();
 setInterval(()=>{if(!document.hidden&&S.on){S.st.secs+=5;if(S.st.secs%30===0)saveNow()}},5000);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow();else if(S.on&&!L){const a=rollDay();rollWeek();if(a||S.lg.res){render();afterOpen()}}});
 addEventListener('pagehide',saveNow);
 addEventListener('hashchange',()=>location.reload());
}
init();
