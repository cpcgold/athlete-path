/* ================= PLAY: lessons, bosses, the bullpen, the derby ================= */
let L=null;
const XPOK=5,REQ={choice:1,tf:1,build:1},RENDER={};
function startRun(cfg){
 rollDay();
 const hp=cfg.boss?cfg.boss.hp+(cfg.plus||0):0;
 L={cfg,kind:cfg.kind||'lesson',q:(cfg.items||[]).slice(),n:0,right:0,wrong:0,combo:0,best:0,cb:0,bounce:false,miss:0,xp:0,outs:0,score:0,requeued:0,cx:mkCx(null),hp,hp0:hp,bs:{asked:new Set()}};
 const st=$('#stage');
 st.innerHTML='<div class="st-top"><button class="st-x" id="stx" aria-label="Leave">✕</button><div class="st-bar" id="stbar"><i id="stp"></i></div><div class="st-h" id="sth"></div></div><div class="st-hud" id="hud"></div><div class="st-body" id="stb"></div><div class="sheet" id="sheet"></div>';
 st.className='stage k-'+L.kind;st.hidden=false;document.body.classList.add('playing');
 $('#stx').onclick=askQuit;
 nextItem();
}
function askQuit(){
 if(!L||L.fin)return;SFX.play('tap');
 if(L.kind==='endless'&&L.score>0)return modal({e:'💥',title:'End your Derby?',body:'You keep your '+L.score+' homers.',btns:[{t:'Keep swinging'},{t:'End it',c:'ghost',fn:finishRun}]});
 modal({e:'🧢',title:'Leave the game?',body:'Pros finish what they start. If you leave, this game does not count.',btns:[{t:'Keep playing'},{t:'Leave',c:'ghost',fn:closeStage}]});
}
function closeStage(){
 L=null;const st=$('#stage');st.hidden=true;st.innerHTML='';document.body.classList.remove('playing');
 try{speechSynthesis.cancel()}catch(e){}
 pathScroll=true;render();
}
function updHUD(after){
 const R=L;if(!R)return;const h=$('#sth'),hud=$('#hud');if(!h)return;
 if(R.kind==='endless'){h.innerHTML='<span class="outs">'+[0,1,2].map(i=>'<i class="'+(i<R.outs?'on':'')+'"></i>').join('')+'</span>';$('#stbar').innerHTML='<b class="derby">💥 '+R.score+'</b>'}
 else{h.innerHTML='❤️<b>'+S.hearts+'</b>';
  let p;if(R.kind==='boss')p=(R.hp0-R.hp)/R.hp0;else{const done=R.n-(after&&R.lastOk?0:1);p=done/Math.max(1,R.n+R.q.length)}
  const bar=$('#stp');if(bar)bar.style.width=clamp(p,0,1)*100+'%'}
 if(R.kind==='boss'){
  const scene=R.it&&(R.it.type==='bossintro'||R.it.type==='bossout');hud.hidden=!!scene;
  if(!$('#bossb')){const B=R.cfg.boss;hud.innerHTML='<div class="boss" id="bossb"><div class="b-e" id="bosse">'+B.e+'</div><div><div class="b-n">'+B.n+'</div><div class="b-hp" id="bosshp"></div></div></div>'}
  $('#bosshp').innerHTML=Array.from({length:R.hp0},(_,i)=>'<i class="'+(i<R.hp?'on':'')+'"></i>').join('');
 }
}
function bossFx(c,s){const e=$('#bosse');if(e){e.classList.remove('hit','laugh');void e.offsetWidth;e.classList.add(c)}SFX.play(s)}
function endCx(){const R=L;if(R.cx.used.size>90)R.cx.used.clear();const cs=unlockedCons();return Object.assign({},R.cx,{cs:[weakCon(cs)],adv:!!S.tips.bush,gamer:cs.includes('GAMER')})}
function nextItem(){
 const R=L;if(!R||R.fin)return;hideSheet();
 let it;
 if(R.pend){it=R.pend;R.pend=null}
 else if(R.kind==='boss')it=bossNext();
 else if(R.kind==='endless')it=R.outs>=3?null:drawItem(pick(ENDSLOTS),endCx());
 else it=R.q.shift();
 if(!it)return finishRun();
 R.it=it;R.n++;R.ans=false;R.lastOk=false;updHUD();
 const b=$('#stb');b.className='st-body';b.scrollTop=0;b.innerHTML='';
 (RENDER[it.type]||RENDER.choice)(it,b);
 requestAnimationFrame(()=>requestAnimationFrame(()=>b.classList.add('in')));
}
function answer(ok,o){
 o=o||{};const R=L;if(!R||R.ans||R.fin)return;R.ans=true;const it=R.it;
 conUp(it.c,ok);
 if(ok){
  R.right++;S.st.right++;R.combo++;R.best=Math.max(R.best,R.combo);R.miss=0;R.score++;R.lastOk=true;
  S.st.combo=Math.max(S.st.combo,R.combo);bump('combo',R.combo);
  let gain=o.gain||XPOK,title=o.title||pick(PRAISE),cls='ok';
  if(R.bounce){
   R.bounce=false;R.cb++;S.st.cb++;gain+=XPOK;if(S.hearts<5)S.hearts++;title='⚡ Comeback!';cls='ok cb';SFX.play('cb');FX.burst(34,innerWidth/2,innerHeight*.6);
   if(R.kind==='endless'&&R.outs>0&&R.lastOut){R.outs--;title='⚡ Comeback! Out erased.'}
  }else SFX.play(R.combo>=3?'combo':'ok');
  R.lastOut=false;
  if([3,5,8,12,20,30].includes(R.combo)){gain+=R.combo;toast('🔥 '+R.combo+' in a row! +'+R.combo+' XP')}
  R.xp+=gain;
  if(R.kind==='boss'&&it.taunt){R.hp--;bossFx('hit','hit');buzz(25);title=pick(R.cfg.boss.ouch)}
  sheet(cls,title,o.why||'','Continue',nextItem,gain);
 }else{
  R.combo=0;
  if(o.soft){SFX.play('whoosh');sheet('no',o.title||'Tough round.',o.why||'','Continue',nextItem)}
  else{
   R.wrong++;S.st.wrong++;R.miss++;R.bounce=true;R.lastOut=false;
   if(R.kind==='endless'){R.outs++;R.lastOut=true}else if(S.hearts>0)S.hearts--;
   SFX.play('no');buzz(40);
   if(R.kind==='lesson'&&REQ[it.type]&&!it.again&&R.requeued<3){R.requeued++;R.q.push(Object.assign({},it,{again:1}))}
   if(R.kind==='boss'&&it.taunt)bossFx('laugh','boss');
   sheet('no',pick(NOTYET),o.why||'','🚽 Flush it',()=>flushFx(afterMiss));
  }
 }
 updHUD(true);save();
}
function afterMiss(){
 const R=L;if(!R||R.fin)return;
 if(R.kind==='endless')return R.outs>=3?finishRun():nextItem();
 if(S.hearts<=0||R.miss>=3){R.miss=0;R.pend={type:'timeout',c:'RESET'}}
 nextItem();
}
function sheet(cls,title,body,btn,fn,gain){
 const s=$('#sheet');if(!s)return;s.className='sheet show '+cls;
 s.innerHTML='<div class="sh-t"><span>'+title+'</span>'+(gain?'<em>+'+gain+' XP</em>':'')+'</div>'+(body?'<div class="sh-b">'+body+'</div>':'')+'<button class="btn '+(cls.indexOf('ok')===0?'go':'clay')+' wide" id="shb">'+btn+'</button>';
 let used=false;$('#shb').onclick=()=>{if(used)return;used=true;SFX.play('tap');fn()};
}
function hideSheet(){const s=$('#sheet');if(s){s.className='sheet';s.innerHTML=''}}
function flushFx(cb){
 S.st.flush++;SFX.play('flush');hideSheet();
 const f=el('<div class="flushfx"><div class="fl-bowl">🚽</div><div class="fl-bad">😖</div><div class="fl-txt">'+pick(FLUSHED)+'</div></div>');
 $('#stage').appendChild(f);setTimeout(()=>{f.remove();cb&&cb()},reduceMotion()?450:1050);
}
const bbTag=()=>L&&L.bounce?'<div class="bb">⚡ Bounce back! Get this one.</div>':'';
const againTag=it=>it.again?'🔁 One more try. ':'';

/* ---------- question types ---------- */
RENDER.choice=(it,b)=>{
 const opts=shuffle(it.opts),lab=(it.taunt||/\/(move|self|tm)$/.test(it.id||''))?'Pro move':'Answer';
 const q=it.blank?it.prompt.replace('___','<u>&nbsp;</u>'):it.prompt;
 b.innerHTML=bbTag()+'<div class="qtag'+(it.trap?' trap':'')+'">'+againTag(it)+(it.tag||'')+'</div><div class="qcard'+(it.taunt?' taunt':'')+'"><div class="qe">'+(it.emo||'')+'</div><div class="qt">'+q+'</div></div><div class="opts">'+opts.map((o,i)=>'<button class="opt" data-i="'+i+'">'+o.t+'</button>').join('')+'</div>';
 const bs=$$('.opt',b);let lock=false;
 bs.forEach((x,i)=>x.onclick=()=>{
  if(lock)return;lock=true;const o=opts[i],good=opts.find(z=>z.ok);
  bs.forEach((y,j)=>{y.disabled=true;y.classList.add(opts[j].ok?'right':j===i?'wrong':'dim')});
  const why=o.ok?(it.why||''):it.trap?it.whyNo:'<b>'+lab+':</b> '+good.t+(it.why?'<br>'+it.why:'');
  answer(!!o.ok,{why});
 });
 say(it.prompt+'. '+opts.map(o=>o.t).join('. '));
};
RENDER.tf=(it,b)=>{
 b.innerHTML=bbTag()+'<div class="qtag">'+againTag(it)+'Fact or cap?</div><div class="qcard"><div class="qe">🤔</div><div class="qt">'+it.prompt+'</div></div><div class="tfrow"><button class="opt tf" data-v="1">✅<span>Fact</span><small>true</small></button><button class="opt tf" data-v="0">🧢<span>Cap</span><small>not true</small></button></div>';
 const bs=$$('.opt',b);let lock=false;
 bs.forEach(x=>x.onclick=()=>{
  if(lock)return;lock=true;const v=x.dataset.v==='1',ok=v===it.fact;
  bs.forEach(y=>{y.disabled=true;const yv=y.dataset.v==='1';y.classList.add(yv===it.fact?'right':y===x?'wrong':'dim')});
  answer(ok,{why:(ok?'':'<b>'+(it.fact?"It's a fact.":"That's cap.")+'</b> ')+it.why});
 });
 say(it.prompt+'. Fact, or cap?');
};
RENDER.sort=(it,b)=>{
 const T=it.theme;let i=0,busy=false;const err=[];
 b.innerHTML=bbTag()+'<div class="qtag">'+T.t+'</div><div class="sortz"><div class="chip" id="chip"></div><div class="dots" id="dots"></div></div><div class="buckets"><button class="bucket bl" data-b="0"><em>'+T.l[0]+'</em>'+T.l[1]+'</button><button class="bucket br" data-b="1"><em>'+T.r[0]+'</em>'+T.r[1]+'</button></div>';
 const chip=$('#chip',b),dots=$('#dots',b);
 const show=()=>{chip.className='chip pop';chip.textContent=it.chips[i][0];dots.innerHTML=it.chips.map((_,j)=>'<i class="'+(j<i?'d':j===i?'c':'')+'"></i>').join('');say(it.chips[i][0])};
 $$('.bucket',b).forEach(bt=>bt.onclick=()=>{
  if(busy)return;busy=true;const side=+bt.dataset.b,ok=it.chips[i][1]===side;if(!ok)err.push(it.chips[i]);
  chip.className='chip fly'+side+(ok?' good':' bad');SFX.play(ok?'tick':'no');if(!ok)buzz(30);
  setTimeout(()=>{
   if(L&&L.it!==it)return;i++;
   if(i>=it.chips.length)answer(err.length<=1,{why:err.length?err.map(c=>'“'+c[0]+'” goes in <b>'+(c[1]?T.r:T.l)[1]+'</b>').join('<br>'):T.y});
   else{busy=false;show()}
  },380);
 });
 show();
};
RENDER.match=(it,b)=>{
 const A=shuffle(it.pairs.map((p,i)=>({t:p[0],i}))),B=shuffle(it.pairs.map((p,i)=>({t:p[1],i})));let a=null,c=null,done=0,err=0,busy=false;
 const col=(arr,s)=>'<div class="mcol">'+arr.map(x=>'<button class="mt" data-s="'+s+'" data-i="'+x.i+'">'+x.t+'</button>').join('')+'</div>';
 b.innerHTML=bbTag()+'<div class="qtag">'+(it.tag||'Match them up.')+'</div><div class="match">'+col(A,0)+col(B,1)+'</div>';
 $$('.mt',b).forEach(bt=>bt.onclick=()=>{
  if(busy||bt.classList.contains('ok'))return;SFX.play('tap');
  if(bt.dataset.s==='0'){if(a)a.classList.remove('sel');a=bt}else{if(c)c.classList.remove('sel');c=bt}
  bt.classList.add('sel');
  if(a&&c){
   if(a.dataset.i===c.dataset.i){a.classList.remove('sel');c.classList.remove('sel');a.classList.add('ok');c.classList.add('ok');SFX.play('tick');a=c=null;if(++done===it.pairs.length)setTimeout(()=>{if(L&&L.it===it)answer(err<=2,{why:it.why||''})},350)}
   else{busy=true;err++;const x=a,y=c;a=c=null;x.classList.add('bad');y.classList.add('bad');SFX.play('no');setTimeout(()=>{x.classList.remove('bad','sel');y.classList.remove('bad','sel');busy=false},450)}
  }
 });
};
RENDER.build=(it,b)=>{
 const tiles=shuffle(it.words.concat(it.extra)),picked=[];let lock=false;
 b.innerHTML=bbTag()+'<div class="qtag">'+againTag(it)+'Build the pro phrase.</div><div class="qcard sm"><div class="qe">'+(it.emo||'🗣️')+'</div><div class="qt">'+it.ctx+'</div></div><div class="slots" id="slots"></div><div class="bank" id="bank">'+tiles.map((t,i)=>'<button class="tile" data-i="'+i+'">'+t+'</button>').join('')+'</div><button class="btn go wide" id="chk" disabled>Check</button>';
 const slots=$('#slots',b),bank=$('#bank',b),chk=$('#chk',b);
 const sync=()=>{
  slots.innerHTML=picked.length?picked.map((i,j)=>'<button class="tile" data-j="'+j+'">'+tiles[i]+'</button>').join(''):'<span class="ph">Tap the words in order</span>';
  $$('.tile',bank).forEach(t=>t.classList.toggle('used',picked.includes(+t.dataset.i)));
  chk.disabled=picked.length!==it.words.length;
  $$('.tile',slots).forEach(t=>t.onclick=()=>{if(lock)return;picked.splice(+t.dataset.j,1);SFX.play('tap');sync()});
 };
 $$('.tile',bank).forEach(t=>t.onclick=()=>{const i=+t.dataset.i;if(lock||picked.includes(i)||picked.length>=it.words.length)return;picked.push(i);SFX.play('tap');sync()});
 chk.onclick=()=>{if(lock)return;lock=true;chk.hidden=true;const ok=picked.map(i=>tiles[i]).join(' ')===it.words.join(' ');slots.classList.add(ok?'good':'bad');answer(ok,{why:ok?'“'+it.words.join(' ')+'.” Say it out loud.':'<b>Answer:</b> '+it.words.join(' ')})};
 sync();say(it.ctx);
};
RENDER.tip=(it,b)=>{
 const T=TIPS[it.tip];S.tips[it.tip]=1;
 b.innerHTML='<div class="tip"><div class="tip-k">Pro secret</div><div class="tip-e">'+T.e+'</div><div class="tip-h">'+T.h+'</div><div class="tip-p">'+T.p+'</div><div class="coachline"><span class="goat">🐐</span><div class="bub">'+T.g+'</div></div></div><div style="flex:1"></div><button class="btn go wide" id="ok">Got it</button>';
 $('#ok',b).onclick=()=>{SFX.play('tap');nextItem()};say(T.h+'. '+T.p);
};
RENDER.flush=(it,b)=>{
 b.innerHTML='<div class="tip"><div class="tip-k">Try it</div><div class="bad-card">😖<span>You just struck out.</span></div><div class="tip-p">Don\'t carry it. Send it away.</div></div><div style="flex:1"></div><button class="btn clay wide big" id="fl">🚽 Flush it</button>';
 $('#fl',b).onclick=()=>flushFx(nextItem);
};
function breathUI(root,o,done){
 const n=o.n||1,inMs=o.inMs||2800,outMs=o.outMs||2500;let t0=0,held=false,raf=0,k=0,ph='idle';
 root.innerHTML='<div class="breath"><div class="br-ring" id="brr"><div class="br-core">🌬️</div></div><div class="br-t" id="brt">Hold the button. Breathe IN.</div><div class="br-n" id="brn"></div></div><button class="btn hold wide big" id="brh"><span>Hold</span></button>';
 const ring=$('#brr',root),txt=$('#brt',root),btn=$('#brh',root),cnt=$('#brn',root);
 const dots=()=>{cnt.innerHTML=n>1?Array.from({length:n},(_,i)=>'<i class="'+(i<k?'d':'')+'"></i>').join(''):''};dots();
 const frame=()=>{if(!held||!root.isConnected)return;const p=clamp((performance.now()-t0)/inMs,0,1);ring.style.setProperty('--p',p);btn.style.setProperty('--p',p);
  if(p>=1&&ph==='in'){ph='full';txt.textContent='Now let go. Breathe OUT.';buzz(20);SFX.play('tick')}raf=requestAnimationFrame(frame)};
 const down=e=>{e.preventDefault();if(ph==='out'||ph==='done'||held)return;held=true;ph='in';t0=performance.now();btn.classList.add('on');txt.textContent='Breathe in… slow…';SFX.play('in');frame()};
 const up=()=>{
  if(!held)return;held=false;cancelAnimationFrame(raf);btn.classList.remove('on');btn.style.setProperty('--p',0);
  if(ph==='full'){ph='out';txt.textContent='Breathe out… 🌬️';ring.classList.add('out');SFX.play('out');
   setTimeout(()=>{if(!root.isConnected)return;ring.classList.remove('out');ring.style.setProperty('--p',0);k++;S.st.breath++;bump('breath',1);dots();if(k>=n){ph='done';btn.disabled=true;done()}else{ph='idle';txt.textContent='Nice. One more.'}},reduceMotion()?300:outMs)}
  else{ph='idle';ring.style.setProperty('--p',0);txt.textContent='Slower. Hold it all the way.'}
 };
 btn.addEventListener('pointerdown',down);['pointerup','pointercancel','pointerleave'].forEach(ev=>btn.addEventListener(ev,up));btn.addEventListener('contextmenu',e=>e.preventDefault());
}
RENDER.breathe=(it,b)=>{
 b.innerHTML='<div class="tip sm"><div class="tip-h">'+(it.final?'Finishing move':'Try the reset')+'</div><div class="tip-p">'+(it.final?'One slow breath beats all that noise.':'Hold the button and breathe in. Let go and breathe out.')+'</div></div><div id="brx" style="flex:1;display:flex;flex-direction:column;gap:12px"></div>';
 breathUI($('#brx',b),{n:it.n||1},()=>{SFX.play('ok');if(it.final)toast('🧊 Ice cold.');setTimeout(()=>{if(L&&L.it===it)nextItem()},450)});
};
RENDER.timeout=(it,b)=>{
 b.innerHTML='<div class="tip sm"><div class="tip-h">⏱️ Time-out</div><div class="tip-p">Tough stretch. Every pro has them. Two slow breaths, then back in.</div></div><div id="brx" style="flex:1;display:flex;flex-direction:column;gap:12px"></div>';
 breathUI($('#brx',b),{n:2},()=>{S.hearts=Math.max(S.hearts,3);updHUD();SFX.play('ok');toast('❤️ Locked back in.');setTimeout(()=>{if(L&&L.it===it)nextItem()},500)});
};
const mono=c=>{const p=c.n.split(' ');return(p[0][0]+p[p.length-1][0]).toUpperCase()};
function cardHTML(c,par,ser,front){
 return'<div class="card r-'+c.r+' sp-'+c.s+' par'+(par||0)+'"><div class="cf"><div class="c-top"><span>'+RAR[c.r].n+'</span><span>'+SPE[c.s]+'</span></div><div class="c-mono">'+mono(c)+(ser?'<i class="c-ser">'+ser+'</i>':'')+'</div><div class="c-name">'+c.n+'</div><div class="c-tag">'+c.g+'</div></div>'+(front?'':'<div class="cb"><div class="c-h">The struggle</div><p>'+c.x+'</p><div class="c-h">The comeback</div><p>'+c.y+'</p><div class="c-sec">'+c.k+'</div></div>')+'</div>';
}
RENDER.story=(it,b)=>{
 const c=CARD[it.card],isNew=!S.cards[c.id];
 b.innerHTML='<div class="qtag">Legend card'+(isNew?'. New!':'')+'</div><div class="cardwrap big" id="cw">'+cardHTML(c)+'</div><div class="hint" id="ch">Tap the card to flip it.</div><div style="flex:1"></div><button class="btn go wide" id="ok" disabled>Collect</button>';
 const cw=$('#cw',b),ok=$('#ok',b);SFX.play('shine');
 cw.onclick=()=>{cw.classList.toggle('flip');SFX.play('flip');ok.disabled=false;$('#ch',b).textContent='Read the back. Then collect it.';if(cw.classList.contains('flip')){say(c.n+'. '+c.x+' '+c.y);S.read[c.id]=1}};
 ok.onclick=()=>{if(isNew)giveCard(c.id);SFX.play('coin');nextItem()};
};

/* ---------- sports mini-games: a real play, a real result, and then your response ---------- */
const GAME={
 b:{ball:'⚾',verb:'Pitch',name:'Strike Him Out',goal:'Get 3 strikes before 4 balls.',tip:'Tap Pitch when the ball is in the green.',who:'🧢',win:['Struck him out!','Strike three! Sit down!'],lose:['Ball four. He walks.'],next:'Next batter.',pro:['Deep breath. Next batter.','Flush it. Attack the next guy.'],bad:['Kick the dirt.','Blame the ump.','Throw my glove.']},
 f:{ball:'🏈',verb:'Throw',name:'First Down',goal:'Gain 10 yards in 4 downs.',tip:'Throw when the ball lines up with the green.',who:'',win:['First down!','Move the chains!'],lose:['Turnover on downs.'],next:'New series. 1st and 10.',pro:['Clap it up. Next series.','Flush it. Get the ball back.'],bad:['Blame my receiver.','Stomp off the field.','Stop trying.']},
 k:{ball:'🏀',verb:'Shoot',name:'Free Throws',goal:'Make 2 out of 3.',tip:'Same routine every time. Tap Shoot in the green.',who:'⛹️',win:['Money from the line!','Two for the good guys!'],lose:['Rough trip to the line.'],next:'Back to the line.',pro:['Next shot. Shooters shoot.','Hustle back on defense.'],bad:['Punch the ball.','Never shoot again.','Blame the rim.']},
 s:{ball:'⚽',verb:'Kick',name:'Shootout',goal:'Score 2 out of 3.',tip:'Aim for the corners. The keeper owns the middle.',who:'🦶',win:['Shootout winner!','Back of the net!'],lose:['The keeper wins this one.'],next:'Next round.',pro:['Head up. Next kick.','Flush it. Win the ball back.'],bad:['Kick the goalpost.','Lie down on the grass.','Blame the grass.']}
};
const ORD=['1st','2nd','3rd','4th'];
function gameUI(root,o,done){
 const sp=GAME[o.sport]?o.sport:'b',G=GAME[sp],lv=o.lv||0,speed0=.5+.08*lv,zone0=(.26-.022*lv)*(sp==='k'?.9:1),E=.03;
 root.innerHTML='<div class="gm"><div class="gm-head"><div><b>'+(o.title||G.name)+'</b><small>'+G.goal+'</small></div><span class="gm-gem">💎 <i id="gmg">0</i></span></div><div class="gm-scene sc-'+sp+'" id="gms"></div><div class="gm-msg" id="gmm">'+G.tip+'</div><div class="gm-coach" id="gmc" hidden></div><div class="cl-focus"><span>Focus</span><div class="fbar"><i id="clf"></i></div></div><div class="cl-track" id="clt"><div class="zone" id="clz"></div><div class="zone" id="clz2" hidden></div><div class="bull" id="clb"></div><div class="bull" id="clb2" hidden></div><div class="keeper" id="clkp" hidden>🧤</div><div class="mk" id="clk">'+G.ball+'</div></div><div class="cl-btns"><button class="btn sky" id="clr"><span>🌬️ Hold to reset</span></button><button class="btn go big" id="clgo">'+G.verb+'</button></div><div class="gm-resp" id="gmr" hidden></div></div>';
 const q=s=>$(s,root),mk=q('#clk'),z=q('#clz'),z2=q('#clz2'),bl=q('#clb'),bl2=q('#clb2'),msg=q('#gmm'),coach=q('#gmc'),goB=q('#clgo'),rsB=q('#clr'),trk=q('#clt'),fb=q('#clf'),gemEl=q('#gmg');
 let pos=Math.random(),dir=1,cur=pos,focus=1,lock=false,zc=.5,zw=zone0,wait=false,paused=false,last=0,tm=0,needReset=false,tutDone=false,holdT=0,holding=false,alive=true;
 let left=o.rounds||1,played=0,wins=0,hits=0,bulls=0,reps=0,resets=0,pros=0,gems=0,second=false,lost=false,comeback=false,st={};
 const total=left,pc=v=>(v*100).toFixed(2)+'%';
 const lamp=(n,max,c)=>{let h='';for(let i=0;i<max;i++)h+='<i class="'+(i<n?'on '+c:'')+'"></i>';return h};
 const say1=(t,c)=>{msg.textContent=t;msg.className='gm-msg'+(c?' '+c:'')};
 function coachSay(t){if(!t){coach.hidden=true;return}coach.hidden=false;coach.innerHTML='<span class="goat">🐐</span><div class="bub">'+t+'</div>'}
 function scene(fly){
  const more=total>1?'<span class="r">Wins</span>'+lamp(wins,total,'g'):'';
  if(sp==='f'){
   const info='<span>'+(st.end?(st.end>0?'First down!':'Turnover'):ORD[Math.min(3,st.down-1)]+' and '+Math.max(1,10-st.yds))+'</span>'+more,x=10+Math.min(10,st.yds)*7.5+'%',fbl=q('.fball');
   if(fbl){fbl.style.left=x;q('#gms .lamps').innerHTML=info}
   else q('#gms').innerHTML='<div class="ffield"><i class="yl" style="left:10%"></i><i class="yl fd" style="left:85%"></i><span class="fball" style="left:'+x+'">🏈</span></div><div class="lamps">'+info+'</div>';
   return;
  }
  const tg=sp==='b'?'<div class="tg mitt">🧤</div>':sp==='k'?'<div class="tg hoop"><i></i><b></b></div>':'<div class="tg sgoal"><span>🧤</span></div>';
  q('#gms').innerHTML='<div class="thr"><span class="who">'+G.who+'</span><span class="fly'+(fly?' '+fly:'')+'">'+G.ball+'</span>'+tg+'</div><div class="lamps">'+(sp==='b'?'<span>Ball</span>'+lamp(st.b,3,'r')+'<span>Strike</span>'+lamp(st.s,2,''):'<span>Made</span>'+lamp(st.makes,2,'g')+'<span>Missed</span>'+lamp(st.shots-st.makes,2,'r'))+more+'</div>';
 }
 function layout(){
  zw=zone0*(.78+.22*focus)*(lock?1.3:1);
  if(sp==='s'){z.style.left=pc(E);z.style.width=pc(zw);z2.hidden=false;z2.style.left=pc(1-E-zw);z2.style.width=pc(zw);bl.style.left=pc(E);bl.style.width=pc(zw*.45);bl2.hidden=false;bl2.style.left=pc(1-E-zw*.45);bl2.style.width=pc(zw*.45);q('#clkp').hidden=false}
  else{z.style.left=pc(zc-zw/2);z.style.width=pc(zw);bl.style.left=pc(zc-zw/6);bl.style.width=pc(zw/3)}
  fb.style.width=pc(focus);fb.className=focus<.5?'low':focus<.85?'mid':'';trk.classList.toggle('rat',focus<.6);trk.classList.toggle('lock',lock);rsB.classList.toggle('pulse',focus<.6);
 }
 function newZone(){if(sp==='b')zc=.2+Math.random()*.6;layout()}
 function newRound(){st={b:0,s:0,down:1,yds:0,shots:0,makes:0,end:0};if(sp==='f')q('#gms').innerHTML='';scene();newZone()}
 function grade(p){
  if(sp==='s'){const inL=p>=E&&p<=E+zw,inR=p<=1-E&&p>=1-E-zw;if(!inL&&!inR)return 0;const d=inL?p-E:1-E-p;return d<=zw*.45?2:1}
  const d=Math.abs(p-zc);return d<=zw/2?(d<=zw/6?2:1):0;
 }
 function attempt(g){
  let m,end=0;
  if(sp==='b'){
   if(g){st.s++;m=st.s>=3?'Strike three!':(g===2?'Painted the corner! ':'')+'Strike '+['one','two'][st.s-1]+'!'}
   else{st.b++;m=st.b>=4?'Ball four.':'Ball '+['one','two','three'][st.b-1]+'.'}
   end=st.s>=3?1:st.b>=4?-1:0;
  }else if(sp==='f'){
   st.yds+=g===2?10:g===1?5:0;st.down++;m=g===2?'Big gain! 10 yards!':g===1?'Caught for 5.':'Incomplete.';
   end=st.yds>=10?1:st.down>4?-1:0;
  }else{
   st.shots++;if(g)st.makes++;
   m=g===2?pick(sp==='k'?['Swish! 🎯','Nothing but net! 🎯']:['Top corner! 🎯','Unstoppable! 🎯']):g?pick(sp==='k'?['Bucket!','Good!']:['Goal!','Back of the net!']):sp==='k'?pick(['Clank.','Off the rim.']):(cur<E||cur>1-E)?'Wide!':'Saved!';
   end=st.makes>=2?1:st.shots-st.makes>=2?-1:0;
  }
  return{m,end};
 }
 function frame(t){
  if(!alive||!root.isConnected){alive=false;return}
  const dt=Math.min(.05,(t-last)/1000);last=t;
  if(holding){const p=clamp((t-holdT)/1700,0,1);rsB.style.setProperty('--p',p);if(p>=1)finishReset()}
  if(!paused&&!wait){tm+=dt;const v=speed0*(1+(1-focus)*.9);pos+=dir*v*dt;if(pos>1){pos=2-pos;dir=-1}if(pos<0){pos=-pos;dir=1}
   if(sp==='f'){zc=.5+.27*Math.sin(tm*.9);layout()}
   cur=clamp(pos+(focus<.6?(1-focus)*.022*Math.sin(tm*47):0),0,1);mk.style.left=pc(cur)}
  requestAnimationFrame(frame);
 }
 function shoot(){
  if(wait||paused||needReset||!alive)return;wait=true;const g=grade(cur);reps++;lock=false;
  if(g){hits++;if(g===2){bulls++;gems++}focus=Math.min(1,focus+.15);SFX.play('pop');if(g===2){SFX.play('tick');buzz(15)}}
  else{focus=Math.max(.2,focus-.4);SFX.play('whoosh');buzz(30)}
  const a=attempt(g);say1(a.m,g===2?'bull':g?'hit':'miss');scene(g?'in':'out');layout();gemEl.textContent=gems;
  if(!g&&focus<.6&&!a.end)coachSay('Rattled? Hold the blue button and breathe.');else if(!(o.tut&&reps<2))coachSay('');
  if(o.tut&&reps===2&&!tutDone&&!a.end){setTimeout(()=>{if(!alive)return;focus=.2;needReset=true;goB.disabled=true;say1('😵 Rattled!','miss');coachSay('The crowd gets LOUD. You feel rattled. Hold the blue button and breathe.');layout();wait=false},900);return}
  if(a.end){setTimeout(()=>endRound(a.end>0),950);return}
  setTimeout(()=>{if(!alive)return;newZone();wait=false},850);
 }
 function endRound(win){
  if(!alive)return;played++;left--;st.end=win?1:-1;if(sp==='f')scene();
  if(win){
   wins++;gems+=3;if(lost)comeback=true;say1(pick(G.win)+' +3 💎','bull');SFX.play('win');FX.burst(36,innerWidth/2,innerHeight*.35);gemEl.textContent=gems;
   coachSay(comeback&&played===total+(second?1:0)?'That is a comeback. Pros answer back.':'');
   setTimeout(()=>{if(!alive)return;if(left>0){newRound();say1(G.next);wait=false}else finish()},1300);
  }else{lost=true;say1(pick(G.lose),'miss');SFX.play('no');setTimeout(()=>{if(alive)askResponse()},900)}
 }
 function askResponse(){
  const opts=shuffle([{t:pick(G.pro),ok:1}].concat(shuffle(G.bad).slice(0,2).map(t=>({t})))),box=q('#gmr');let used=false;
  box.hidden=false;box.innerHTML='<div class="gr-t">😖 '+msg.textContent+'</div><div class="gr-q">What\'s your response?</div>'+opts.map((x,i)=>'<button class="opt" data-i="'+i+'">'+x.t+'</button>').join('');
  say('What is your response? '+opts.map(x=>x.t).join('. '));
  $$('.opt',box).forEach((b,i)=>b.onclick=()=>{
   if(used)return;used=true;const ok=!!opts[i].ok;
   $$('.opt',box).forEach((y,j)=>{y.disabled=true;y.classList.add(opts[j].ok?'right':j===i?'wrong':'dim')});
   if(ok){pros++;gems+=2;focus=1;lock=true;S.st.flush++;SFX.play('cb')}else{focus=.3;lock=false;SFX.play('no')}
   gemEl.textContent=gems;
   if(ok&&o.second&&!second&&left<=0){second=true;left=1}
   setTimeout(()=>{
    if(!alive)return;box.hidden=true;box.innerHTML='';
    if(left>0){newRound();say1(ok?'+2 💎 Pro response.'+(second&&left===1&&played>=total?' Second chance!':''):'Still rattled.',ok?'hit':'miss');coachSay(ok?'Good response. You are calm, so the zone is bigger.':'That keeps you rattled. Hold the blue button and breathe.');wait=false}
    else finish();
   },1100);
  });
 }
 function finish(){if(!alive)return;alive=false;done({wins,rounds:played,total,hits,bulls,reps,resets,pros,gems,comeback,acc:reps?Math.round(100*hits/reps):0})}
 function startHold(e){e.preventDefault();if(holding||!alive||!q('#gmr').hidden)return;holding=true;paused=true;holdT=performance.now();rsB.classList.add('on');SFX.play('in');say1('Breathe in…')}
 function endHold(){if(!holding)return;holding=false;paused=false;rsB.classList.remove('on');rsB.style.setProperty('--p',0);say1('Hold it longer. Slow breath.')}
 function finishReset(){
  holding=false;paused=false;rsB.classList.remove('on');rsB.style.setProperty('--p',0);focus=1;lock=true;resets++;S.st.breath++;bump('breath',1);SFX.play('ok');buzz(20);
  say1('🔒 Locked in. The zone got bigger.','hit');
  if(needReset){needReset=false;tutDone=true;goB.disabled=false;coachSay('See that? Calm makes the zone bigger. That is the pro secret.')}else coachSay('');
  layout();
 }
 goB.onclick=shoot;
 rsB.addEventListener('pointerdown',startHold);['pointerup','pointercancel','pointerleave'].forEach(ev=>rsB.addEventListener(ev,endHold));rsB.addEventListener('contextmenu',e=>e.preventDefault());
 if(o.tut)coachSay('Green is a strike. The gold stripe is a perfect pitch: bonus gem.');
 newRound();requestAnimationFrame(t=>{last=t;frame(t)});
}
function logCombine(p){const t=today(),c=S.st.combine,l=c[c.length-1];if(l&&l[0]===t)l[1]=Math.max(l[1],p);else c.push([t,p]);if(c.length>40)c.shift()}
RENDER.clutch=(it,b)=>{
 const R=L,solo=R.kind==='clutch';
 b.classList.add('game');b.innerHTML='<div id="clx" style="flex:1;display:flex;flex-direction:column"></div>';
 gameUI($('#clx',b),{sport:it.sport,rounds:it.rounds||1,second:!solo,lv:it.lv,tut:it.tut,title:it.title||(it.boss?'Clutch moment!':'')},res=>{
  if(L!==R||R.fin)return;S.st.reps+=res.reps;S.st.hits+=res.hits;bump('strike',res.hits);S.coins+=res.gems;
  if(solo){
   R.cl=res;R.xp+=res.wins*15+res.hits*2;R.right+=res.hits;R.wrong+=res.reps-res.hits;
   if(R.cfg.combine){if(res.acc>S.st.clBest)S.st.clBest=res.acc;logCombine(res.acc)}
   if(res.total>=3&&res.wins>=res.total)S.st.aces++;
   return finishRun();
  }
  const ok=res.wins>0;
  if(R.kind==='boss'&&ok){R.hp--;bossFx('hit','hit')}
  answer(ok,{soft:1,gain:Math.max(2,res.hits*2+res.wins*4),title:ok?(res.comeback?'⚡ Comeback win!':R.kind==='boss'?'Stunned him!':pick(GAME[it.sport]?GAME[it.sport].win:PRAISE)):'Tough one.',
   why:(res.gems?'<b>+'+res.gems+' 💎</b> ':'')+(ok?(res.comeback?'You failed, reset, and came back. That is the whole game.':'Calm plus a target. That is how it is done.'):'It happens to every pro. What matters is your response.')});
 });
};

/* ---------- bosses ---------- */
function bossNext(){
 const R=L,B=R.cfg.boss;
 if(!R.bs.intro){R.bs.intro=1;return{type:'bossintro'}}
 if(R.hp<=0){if(!R.bs.out){R.bs.out=1;return{type:'bossout'}}return null}
 if(R.hp<=Math.ceil(R.hp0/2)&&!R.bs.cl&&S.done['u1-2']){R.bs.cl=1;return{type:'clutch',c:'RESET',sport:S.sport,rounds:1,lv:clutchLevel(),boss:1}}
 if(R.hp===1&&!R.bs.br){R.bs.br=1;return{type:'breathe',c:'RESET',n:1,final:1}}
 let ts=idx(B.t).filter(x=>!R.bs.asked.has(x.i));if(!ts.length){R.bs.asked.clear();ts=idx(B.t)}
 const x=pick(ts);R.bs.asked.add(x.i);
 return{type:'choice',taunt:1,c:B.c,id:'boss:'+B.id+':'+x.i,emo:B.e,tag:B.n+' says…',prompt:x.r[0],opts:[{t:x.r[1],ok:1},{t:x.r[2]},{t:x.r[3]}],why:''};
}
RENDER.bossintro=(it,b)=>{
 const B=L.cfg.boss;SFX.play('boss');
 b.innerHTML='<div class="bossin"><div class="bi-k">Boss battle</div><div class="bi-e">'+B.e+'</div><h2>'+B.n+'</h2><div class="bub big">'+B.intro+'</div><p class="bi-p">Shut him down with the right comeback. Land '+L.hp0+' to win.</p></div><button class="btn clay wide big" id="bf">Fight!</button>';
 $('#bf',b).onclick=()=>{SFX.play('tap');nextItem()};say(B.n+' says: '+B.intro);
};
RENDER.bossout=(it,b)=>{
 const B=L.cfg.boss;SFX.play('cheer');FX.burst(120);
 b.innerHTML='<div class="bossin out"><div class="bi-e">'+B.e+'</div><h2>'+B.n+' is done!</h2><div class="bub big">'+B.out+'</div></div><button class="btn go wide big" id="bf">Take the win</button>';
 $('#bf',b).onclick=()=>{SFX.play('tap');nextItem()};
};

/* ---------- the final score ---------- */
function finishRun(){
 const R=L;if(!R||R.fin)return;R.fin=true;hideSheet();
 const k=R.kind,node=R.cfg.node,cele=[],lines=[];let xp=R.xp,gems=0,got=0,head='Lesson complete!',emo='🏆',stars=0,lt={};
 if(k==='lesson'){xp+=10;gems=5+(R.cb?2:0);S.st.lessons++;bump('lessons',1);lt=loot(3)}
 else if(k==='boss'){xp+=30;gems=25;S.st.boss++;const id=R.cfg.boss.id;S.bossWon[id]=(S.bossWon[id]||0)+1;head=R.cfg.boss.n+' is beaten!';emo='🥊';lt=loot(5,1)}
 else if(k==='clutch'){const c=R.cl;xp+=5;got=c.gems;head=c.wins>=c.total?'Clean sweep!':c.wins>0?'Nice work!':'Reps in the bank.';emo=GAME[R.cfg.sport]?GAME[R.cfg.sport].ball:'🎯';lt=loot(1+c.wins)}
 else if(k==='endless'){gems=Math.floor(R.score/4);head='Derby over!';emo='💥';const best=R.score>S.st.endless;if(best)S.st.endless=R.score;bump('endless',R.score);lines.push(best&&R.score>0?'New record!':'Your best: '+S.st.endless);lt=loot(Math.floor(R.score/5))}
 if(S.streak.cb&&xp>0){xp*=2;S.streak.cb=false;lines.push('Comeback bonus: double XP!')}
 const ax=addXP(xp);S.coins+=gems;
 const streakUp=xp>0&&markActive();
 if(node){
  const first=!S.done[node.id];
  stars=k==='clutch'?(R.cl.wins>=R.cl.total?3:R.cl.wins>0&&R.cl.wins>=R.cl.total-1?2:1):(R.wrong===0?3:R.wrong<=2?2:1);
  S.done[node.id]=Math.max(S.done[node.id]||0,stars);
  if(first&&node.id==='u1-0')cele.push({e:'🧱',title:'You won blocks!',body:'Every game drops blocks. Use them in the Build tab to make your own ballpark.',sfx:'coin'});
  if(first&&k==='boss'){S.packs.pro++;cele.push({e:'🃏',title:'Boss loot!',body:'You won a Pro Pack and a rare block. Rip the pack in Cards.',sfx:'coin'})}
  if(first&&node.id==='u1-1')cele.push({e:'💥',title:'Home Run Derby unlocked!',body:'It is on the Path screen now. How many can you hit?',sfx:'level'});
  if(first&&node.id==='u1-2')cele.push({e:'🕹️',title:'Arcade unlocked!',body:'Strikeouts, first downs, free throws and shootouts. Play anytime from the Path screen.',sfx:'level'});
  if(first&&node.boss==='heckler'&&!node.plus)cele.unshift({e:'🏛️',title:'Hall of Fame!',body:'You beat The Heckler. He has nothing left to say. Extra Innings are open now: new games, forever.',sfx:'level',burst:160});
  checkSeason();
 }
 if(streakUp)cele.push({e:'🔥',title:S.streak.n+'-day streak!',body:S.streak.n===1?'Day one. Come back tomorrow to keep it going.':'You showed up again. That is how pros get built.',sfx:'combo'});
 if(ax.lvl){const r=loot(0,1);cele.push({e:'⭐',title:'Level '+ax.lvl+'!',body:'You are now a <b>'+titleOf(ax.lvl)+'</b>.<br>+20 💎 and a rare block: <span class="res-loot" style="display:inline-flex">'+lootHTML(r)+'</span>'+(S.me&&meTier()+1>S.me?'<br>Your rookie card leveled up too. Go look in Cards.':''),sfx:'level',burst:90})}
 if(ax.goal)cele.push({e:'✅',title:'Daily training done!',body:'+15 💎. Anything more today is extra credit.',sfx:'coin'});
 newBadges().forEach(b=>cele.push({e:b.e,title:'Badge: '+b.n,body:b.d,sfx:'shine'}));
 saveNow();
 const tot=R.right+R.wrong,acc=tot?Math.round(100*R.right/tot):100;let coach,stats;
 if(k==='clutch'){const c=R.cl;coach=c.comeback?'You failed, reset, and came back. That is the whole game.':c.pros?'A pro response after a tough one. That matters more than the score.':c.resets?'You reset when you got rattled. That is the secret.':c.wins>=c.total?'Calm and locked in. Clean sweep.':'Every rep makes the next one easier.';stats=[[c.wins+'/'+c.total,'Wins'],[c.acc+'%','On target'],[c.pros+c.resets,'Resets']]}
 else{coach=R.cb>0?pick(RES.cb).replace('{n}',R.cb):R.wrong===0?pick(RES.clean):R.wrong>=4?pick(RES.grind):pick(RES.ok);stats=[[k==='endless'?R.score:acc+'%',k==='endless'?'Homers':'Sharp'],[R.cb,'Comebacks'],['x'+R.best,'Best run']]}
 $('#stx').style.visibility='hidden';$('#hud').hidden=true;const bar=$('#stp');if(bar)bar.style.width='100%';
 const b=$('#stb'),showG=gems+got;b.className='st-body in';
 b.innerHTML='<div class="res"><div class="res-e">'+emo+'</div><h2 class="res-t">'+head+'</h2>'+(stars?'<div class="res-stars">'+'★'.repeat(stars)+'<span>'+'★'.repeat(3-stars)+'</span></div>':'')+'<div class="res-row"><div class="pill xp">+'+xp+' XP</div>'+(showG?'<div class="pill coin">+'+showG+' 💎</div>':'')+'</div><div class="res-stats">'+stats.map(s=>'<div><b>'+s[0]+'</b><span>'+s[1]+'</span></div>').join('')+'</div>'+(Object.keys(lt).length?'<div class="res-loot"><span class="n">Blocks:</span>'+lootHTML(lt)+'</div>':'')+lines.map(l=>'<div class="res-line">'+l+'</div>').join('')+'<div class="coachline"><span class="goat">🐐</span><div class="bub">'+coach+'</div></div></div><button class="btn go wide" id="resb">Continue</button>';
 SFX.play('win');FX.burst(k==='boss'?150:90);
 $('#resb').onclick=()=>{SFX.play('tap');$('#resb').disabled=true;celebrate(cele,closeStage)};
}
function checkSeason(){const us=allUnits(),last=us[us.length-1];if(last.gen&&last.gen===S.seasons+1&&last.n.every(n=>S.done[n.id]))S.seasons++}
