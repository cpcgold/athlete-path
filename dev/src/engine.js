/* ================= ENGINE: builds questions, lessons and the endless path ================= */
function conUp(c,ok){if(!c)return;const o=S.con[c]||(S.con[c]={s:2,n:0,r:0});o.n++;if(ok){o.r++;o.s=Math.min(5,o.s+1)}else o.s=Math.max(0,o.s-1)}
function pathDone(){return PATH.every(u=>u.n.every(n=>S.done[n.id]))}
function seasonUnit(n){
 const cols=['#2f9e44','#1c7ed6','#7048e8','#e8590c','#0c8599','#c2255c','#e03131','#f08c00'],sps=['b','f','k','s'],bid=BOSSORDER[(n-1)%BOSSORDER.length],B=BOSSES[bid];
 const u={id:'x'+n,t:'Extra Innings '+n,s:'New games. Tougher rivals.',e:'🏟️',col:cols[n%cols.length],gen:n,n:[
  {k:'L',t:'Game 1',i:'🏟️',c:null,mix:'mixed'},{k:'L',t:'Game 2',i:'🏟️',c:null,mix:'mixed'},
  {k:'C',t:'Skills Challenge',i:'🎯',sp:sps[n%4],lv:Math.min(5,3+Math.floor(n/3))},
  {k:'L',t:'Game 3',i:'🏟️',c:null,mix:'mixed'},{k:'X',t:'Bonus Chest',i:'🎁'},
  {k:'B',t:B.n+' Returns',i:B.e,boss:bid,plus:1+Math.floor((n-1)/BOSSORDER.length)}]};
 u.n.forEach((x,i)=>x.id=u.id+'-'+i);return u;
}
function allUnits(){const u=PATH.slice();if(pathDone())for(let i=1;i<=S.seasons+1;i++)u.push(seasonUnit(i));return u}
function allNodes(){const out=[];allUnits().forEach(u=>u.n.forEach(n=>{n.u=u;out.push(n)}));return out}
function curNode(){return allNodes().find(n=>!S.done[n.id])}
function unlockedCons(){const set=new Set(['NEXT']);PATH.forEach(u=>u.n.forEach(n=>{if(S.done[n.id]&&n.c)n.c.forEach(c=>set.add(c))}));return[...set]}
function weakCon(cs){const w=cs.map(c=>7-((S.con[c]||{s:2}).s));let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<cs.length;i++){r-=w[i];if(r<=0)return cs[i]}return cs[0]}
function fresh(cands,idf){const a=shuffle(cands).sort((x,y)=>(S.seen[idf(x)]||0)-(S.seen[idf(y)]||0));return a[rnd(Math.min(3,a.length))]}
const see=id=>{S.seen[id]=++S.tick};
const idx=a=>a.map((r,i)=>({r,i}));

function mkSit(sd,fr){
 const b={type:'choice',c:sd.c,s:sd.s,emo:SPE[sd.s],id:sd.id+'/'+fr};
 if(fr==='self')return Object.assign(b,{tag:'What do you tell yourself?',prompt:sd.q,opts:[{t:"'"+pick(TALK[sd.c])+"'",ok:1}].concat(shuffle(HECK[sd.c]).slice(0,2).map(t=>({t:"'"+t+"'"}))),why:sd.y});
 if(fr==='tm')return Object.assign(b,{emo:'🤝',tag:'Your teammate needs you. What do you say?',prompt:sd.t,opts:[{t:pick(TMGOOD),ok:1},{t:pick(TMBAD)},{t:pick(TMBAD2)}],why:"Pick him up. He'll pick you up later."});
 if(fr==='trap'){const bad=pick(sd.w),g2=pick(GOODACT[sd.c].filter(x=>x!==sd.a));
  return Object.assign(b,{trap:1,tag:'One of these is bush league. Which one?',prompt:sd.q,opts:[{t:bad,ok:1},{t:sd.a},{t:g2}],why:'Bush league! The pro move: '+sd.a,whyNo:"That one's a pro move. The bush-league one: "+bad})}
 return Object.assign(b,{tag:"What's the pro move?",prompt:sd.q,opts:[{t:sd.a,ok:1},{t:sd.w[0]},{t:sd.w[1]}],why:sd.y});
}
function drawSit(fr,cx){
 const can=(s,f)=>f==='move'||(f==='self'&&SELFOK[s.c]&&!(s.o&1))||(f==='tm'&&!!s.t)||(f==='trap'&&!(s.o&2));
 const okG=s=>s.c!=='GAMER'||cx.gamer||(cx.cs&&cx.cs.includes('GAMER'));
 let pool=SEEDS.filter(s=>!cx.used.has(s.id)&&okG(s)&&(!cx.cs||cx.cs.includes(s.c)));
 if(fr==='any'){const fs=['move','move','self','tm'];if(cx.adv)fs.push('trap','trap');fr=pick(fs)}
 if(fr==='trap'&&!cx.adv)fr='move';
 let c2=pool.filter(s=>can(s,fr));
 if(!c2.length){fr='move';c2=pool}
 if(!c2.length)c2=SEEDS.filter(s=>!cx.used.has(s.id)&&okG(s));
 if(!c2.length){cx.used.clear();c2=SEEDS.filter(okG)}
 const sp=cx.sp||S.sport,fav=c2.filter(s=>s.s===sp);if(fav.length&&Math.random()<(cx.sp?.6:.4))c2=fav;
 const sd=fresh(c2,s=>s.id+'/'+fr);cx.used.add(sd.id);see(sd.id+'/'+fr);
 return mkSit(sd,fr);
}
function drawIQ(pitch,cx){
 let p=idx(IQ).filter(x=>!cx.used.has('iq'+x.i));
 if(pitch){const pp=p.filter(x=>x.r[1]);if(pp.length)p=pp}
 else{const sp=cx.sp||(Math.random()<.5?S.sport:pick(['b','f','k','s'])),pp=p.filter(x=>x.r[0]===sp);if(pp.length)p=pp}
 if(!p.length)p=idx(IQ);
 const x=fresh(p,y=>'iq'+y.i),r=x.r;cx.used.add('iq'+x.i);see('iq'+x.i);
 return{type:'choice',id:'iq'+x.i,c:'IQ',s:r[0],emo:SPE[r[0]],tag:'Sports IQ',prompt:r[2],opts:[{t:r[3],ok:1},{t:r[4]},{t:r[5]}],why:r[6]};
}
function drawTF(cx){
 let p=idx(TF).filter(x=>!cx.used.has('tf'+x.i)&&(x.r[3]!=='GAMER'||cx.gamer));
 if(cx.cs){const pp=p.filter(x=>cx.cs.includes(x.r[3]));if(pp.length&&Math.random()<.75)p=pp}
 if(!p.length)p=idx(TF);
 const x=fresh(p,y=>'tf'+y.i),r=x.r;cx.used.add('tf'+x.i);see('tf'+x.i);
 return{type:'tf',id:'tf'+x.i,c:r[3],prompt:r[0],fact:!!r[1],why:r[2]};
}
function drawSort(cx){
 const map={CONTROL:'ctrl',VOICE:'voice',REPS:'reps',YET:'reps',COACH:'reps'};let k=null;
 if(cx.cs)for(const c of cx.cs)if(map[c]){k=map[c];break}
 if(!k)k=cx.cs&&cx.cs.length>1?'pro':pick(cx.cs?['pro','pro','ctrl']:Object.keys(SORTS));
 if(cx.sortK===k)k=k==='pro'?'ctrl':'pro';cx.sortK=k;
 const T=SORTS[k],a=shuffle(T.a).slice(0,3).map(t=>[t,0]),b=shuffle(T.b).slice(0,3).map(t=>[t,1]);
 return{type:'sort',id:'sort:'+k,c:T.c,theme:T,chips:shuffle(a.concat(b))};
}
function drawMatch(cx){
 let k;
 if(!cx.cs)k=pick(['voice','move','terms']);
 else if(cx.cs.includes('VOICE')||cx.cs.includes('YET'))k='voice';
 else k=cx.matchK==='move'?'voice':'move';
 if(Math.random()<.18)k='terms';
 cx.matchK=k;
 const P=PAIRS[k],out=[],g={};
 for(const p of shuffle(P.p)){if(p[2]&&g[p[2]])continue;if(p[2])g[p[2]]=1;out.push(p);if(out.length===4)break}
 return{type:'match',id:'match:'+k,c:P.c,tag:P.tag,why:P.y,pairs:out};
}
function drawBuild(cx){
 let p=idx(BUILDS).filter(x=>!cx.used.has('bd'+x.i)&&(x.r[3]!=='GAMER'||cx.gamer));
 if(cx.cs){const pp=p.filter(x=>cx.cs.includes(x.r[3]));if(pp.length)p=pp}
 if(!p.length)p=idx(BUILDS);
 const x=fresh(p,y=>'bd'+y.i),r=x.r;cx.used.add('bd'+x.i);see('bd'+x.i);
 return{type:'build',id:'bd'+x.i,c:r[3],ctx:r[0],words:r[1],extra:r[2],emo:r[4]};
}
function drawBlank(cx){
 let p=idx(BLANKS).filter(x=>!cx.used.has('bl'+x.i)&&(x.r[5]!=='GAMER'||cx.gamer));
 if(cx.cs){const pp=p.filter(x=>cx.cs.includes(x.r[5]));if(pp.length)p=pp}
 if(!p.length)p=idx(BLANKS);
 const x=fresh(p,y=>'bl'+y.i),r=x.r;cx.used.add('bl'+x.i);see('bl'+x.i);
 return{type:'choice',blank:1,id:'bl'+x.i,c:r[5],emo:'✏️',tag:'Fill in the blank',prompt:r[0],opts:[{t:r[1],ok:1},{t:r[2]},{t:r[3]}],why:r[4]};
}
function drawCardQ(cx){
 const own=CARDS.filter(c=>S.cards[c.id]&&!cx.used.has('cq'+c.id));if(!own.length)return null;
 const c=fresh(own,y=>'cq'+y.id),others=shuffle(CARDS.filter(x=>x.id!==c.id&&x.s===c.s)).slice(0,2);
 cx.used.add('cq'+c.id);see('cq'+c.id);
 return{type:'choice',id:'cq'+c.id,c:'IQ',emo:'🃏',tag:'Legend check',prompt:c.q,opts:[{t:c.n,ok:1}].concat(others.map(o=>({t:o.n}))),why:c.y};
}
function drawItem(slot,cx){
 const p=slot.split(':'),k=p[0];let it=null;
 if(k==='sit')it=drawSit(p[1]||'move',cx);
 else if(k==='iq')it=drawIQ(false,cx);
 else if(k==='iqp')it=drawIQ(true,cx);
 else if(k==='tf')it=drawTF(cx);
 else if(k==='sort')it=drawSort(cx);
 else if(k==='match')it=drawMatch(cx);
 else if(k==='build')it=drawBuild(cx);
 else if(k==='blank')it=drawBlank(cx);
 else if(k==='card')it=drawCardQ(cx)||drawIQ(false,cx);
 else if(k==='clutch')it=S.done['u1-2']?{type:'clutch',id:'clutch',c:'RESET',sport:cx.sp||(Math.random()<.5?S.sport:pick(['b','f','k','s'])),rounds:1,lv:clutchLevel()}:drawSit('move',cx);
 return it||drawSit('move',cx);
}
const clutchLevel=()=>clamp(Math.floor(Object.keys(S.done).length/9),0,4);
function mkCx(node){
 const cs=node&&node.c||null;
 return{cs,used:new Set(),sp:node&&node.sp,adv:!!S.tips.bush,gamer:!!S.done['u6-0']||!!(cs&&cs.includes('GAMER'))};
}
function buildLesson(node){
 const cx=mkCx(node),items=[],first=!S.done[node.id];
 (node.pre||[]).forEach(p=>{const a=p.split(':');
  if(a[0]==='tip'){if(first)items.push({type:'tip',tip:a[1]})}
  else if(a[0]==='flush'){if(first)items.push({type:'flush'})}
  else if(a[0]==='breathe'){if(first)items.push({type:'breathe',n:1,teach:1})}});
 let mk=node.mix||'a';const rot=['a','b','c'];
 if(!first&&rot.includes(mk))mk=rot[(rot.indexOf(mk)+(S.done[node.id]||1))%3];
 const pool=cs=>cs||unlockedCons();
 MIX[mk].forEach(sl=>{const c2=cx.cs?cx:Object.assign({},cx,{cs:[weakCon(pool(null))]});c2.used=cx.used;items.push(drawItem(sl,c2));cx.sortK=c2.sortK;cx.matchK=c2.matchK});
 return items;
}
function buildLegend(node){
 const c=CARD[node.card],cx=mkCx(node),items=[{type:'story',card:c.id}];
 items.push({type:'choice',id:'cs'+c.id,c:node.c[0],emo:'🃏',tag:'Card check',prompt:"What's the pro secret from "+c.n+'?',opts:[{t:c.k,ok:1},{t:'Quit when it gets hard.'},{t:'Blame somebody else.'}],why:c.y});
 MIX.story.forEach(sl=>items.push(drawItem(sl,cx)));
 return items;
}
