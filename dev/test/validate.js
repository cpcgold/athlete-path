const fs=require('fs'),vm=require('vm');
const src=['content1.js','content2.js','content3.js','core.js','engine.js','ui_play.js','cards.js','ui_main.js'].map(f=>fs.readFileSync(require('path').join(__dirname,'..','src',f),'utf8')).join('\n').replace(/\ninit\(\);\s*$/,'\n');
const ctx={console,Math,Date,JSON,setTimeout,clearTimeout,localStorage:{getItem:()=>null,setItem(){},removeItem(){}},document:{querySelector:()=>null,querySelectorAll:()=>[]},window:{},navigator:{},performance:{now:()=>0}};
vm.createContext(ctx);
vm.runInContext(src+`;this.X={SEEDS,RAW,TALK,HECK,GOODACT,SELFOK,IQ,TF,SORTS,PAIRS,BUILDS,BLANKS,CARDS,CARD,BOSSES,TIPS,PATH,MIX,CON,QDEF,BADGES,SHOP,TEAMS,BOSSORDER,ENDSLOTS,BLOCKS,BLK,LOOTC,LOOTR,loot,lootHTML,GAME,buildLesson,buildLegend,drawItem,mkCx,allUnits,allNodes,seasonUnit,unlockedCons,pullSlab,ripPack,mkRoll,mkTick,listSlab,tradeOffers,aucLot,slabIn,val,worth,sellFor,hitTier,isHit,PACKS,PAR,GRADE,RAR,cardFix,addSlab,dropSlab,giveCard,slabHTML,meSlabHTML,oddsHTML,packArt,hotSport,owns,meTier,setClock:v=>{clockOff=v},lgTable,rollWeek,rollDay,makeQuests,levelOf,levelAt,getS:()=>S,setS:v=>{S=v},DEF,jerseySVG,newBadges};`,ctx);
const X=ctx.X;let errs=0;const E=(...a)=>{errs++;console.log('ERR',...a)};const W=(...a)=>console.log('warn',...a);
// seeds
let maxQ=0,maxO=0;
X.SEEDS.forEach(s=>{
 if(!X.CON[s.c])E('seed concept',s.id);
 if(!'bfksgl'.includes(s.s))E('seed sport',s.id);
 if(s.q.length>58)W('long q',s.id,s.q.length,s.q);
 [s.a,...s.w].forEach(o=>{if(o.length>42)W('long opt',s.id,o.length,o)});
 if(s.y.length>52)W('long why',s.id,s.y.length,s.y);
 if(new Set([s.a,...s.w]).size!==3)E('dup opts',s.id);
 if(!X.GOODACT[s.c].filter(x=>x!==s.a).length)E('goodact',s.id);
 if(/[<>&]/.test(s.q+s.a+s.w.join('')+s.y+s.t))E('html char',s.id);
 maxQ=Math.max(maxQ,s.q.length);maxO=Math.max(maxO,s.a.length,...s.w.map(x=>x.length));
});
Object.keys(X.SELFOK).forEach(c=>{if(!(X.TALK[c]||[]).length||(X.HECK[c]||[]).length<2)E('talk/heck',c)});
Object.keys(X.RAW).forEach(c=>{if(!X.GOODACT[c])E('no goodact',c)});
X.IQ.forEach((r,i)=>{if(r.length!==7)E('iq len',i);if(new Set([r[3],r[4],r[5]]).size!==3)E('iq dup',i);if(r[2].length>70)W('long iq',i,r[2].length,r[2]);[r[3],r[4],r[5]].forEach(o=>{if(o.length>38)W('long iq opt',i,o)});if(/[<>&]/.test(r.join('')))E('iq html',i)});
X.TF.forEach((r,i)=>{if(r.length!==4||!X.CON[r[3]])E('tf',i);if(r[0].length>75)W('long tf',i,r[0].length)});
Object.entries(X.SORTS).forEach(([k,T])=>{const a=new Set(T.a),b=new Set(T.b);T.a.forEach(x=>{if(b.has(x))E('sort dup',k,x)});if(a.size!==T.a.length||b.size!==T.b.length)E('sort dup inner',k);[...T.a,...T.b].forEach(x=>{if(x.length>34)W('long chip',x)})});
Object.entries(X.PAIRS).forEach(([k,P])=>{if(new Set(P.p.map(x=>x[0])).size!==P.p.length||new Set(P.p.map(x=>x[1])).size!==P.p.length)E('pair dup',k)});
X.BUILDS.forEach((r,i)=>{if(!X.CON[r[3]])E('build con',i);r[2].forEach(x=>{if(r[1].includes(x))E('build extra dup',i,x)});if(new Set(r[1]).size!==r[1].length)E('build word dup',i)});
X.BLANKS.forEach((r,i)=>{if(r.length!==6||!r[0].includes('___')||!X.CON[r[5]])E('blank',i)});
if(new Set(X.CARDS.map(c=>c.id)).size!==X.CARDS.length)E('card ids');
X.CARDS.forEach(c=>{['id','n','s','r','g','x','y','k','q'].forEach(f=>{if(!c[f])E('card field',c.id,f)});if(c.x.length>82)W('long card x',c.id,c.x.length);if(c.y.length>82)W('long card y',c.id,c.y.length)});
Object.values(X.BOSSES).forEach(B=>{B.t.forEach((t,i)=>{if(t.length!==4||new Set(t.slice(1)).size!==3)E('boss taunt',B.id,i)});if(B.t.length<B.hp)W('few taunts',B.id)});
X.PATH.forEach(u=>u.n.forEach(n=>{(n.pre||[]).forEach(p=>{const a=p.split(':');if(a[0]==='tip'&&!X.TIPS[a[1]])E('tip',p)});if(n.k==='B'&&!X.BOSSES[n.boss])E('boss',n.id);if(n.k==='G'&&!X.CARD[n.card])E('card',n.id);if(n.k==='L'&&!X.MIX[n.mix])E('mix',n.id);if(n.c)n.c.forEach(c=>{if(!X.CON[c])E('node con',n.id,c)})}));
// simulate lessons
function chk(it,where){
 if(!it||!it.type)return E('no item',where);
 if(it.type==='choice'){if(it.opts.filter(o=>o.ok).length!==1)E('ok count',where,it.id);if(new Set(it.opts.map(o=>o.t)).size!==it.opts.length)E('dup opt',where,it.id,JSON.stringify(it.opts));if(it.opts.length!==3)E('3 opts',where,it.id);if(!it.prompt)E('prompt',where,it.id)}
 else if(it.type==='tf'){if(typeof it.fact!=='boolean')E('tf fact',where)}
 else if(it.type==='sort'){if(it.chips.length!==6)E('chips',where)}
 else if(it.type==='match'){if(it.pairs.length!==4)E('pairs',where,it.id,it.pairs.length)}
 else if(it.type==='build'){if(!it.words.length)E('build',where)}
 else if(!['tip','flush','breathe','clutch','story'].includes(it.type))E('type',where,it.type);
}
const seen=new Set();let total=0;
for(let rep=0;rep<40;rep++){
 const S=X.DEF();S.on=true;S.sport='bfks'[rep%4];X.setS(S);
 const nodes=X.PATH.flatMap(u=>u.n);
 nodes.forEach(n=>{
  let items=[];
  if(n.k==='L')items=X.buildLesson(n);else if(n.k==='G'){items=X.buildLegend(n)}
  items.forEach(it=>{chk(it,n.id);if(it.id)seen.add(it.id);total++});
  if(n.k==='L'&&rep===0){const scor=items.filter(i=>!['tip','flush','breathe'].includes(i.type)).length;if(scor<6)E('short lesson',n.id,scor)}
  if(n.k==='G')S.cards[n.card]=1;
  if(n.pre)n.pre.forEach(p=>{const a=p.split(':');if(a[0]==='tip')S.tips[a[1]]=1});
  S.done[n.id]=3;
  // replay
  if(n.k==='L'&&rep%5===0)X.buildLesson(n).forEach(it=>chk(it,n.id+'r'));
 });
 // seasons
 for(let k=0;k<3;k++){const u=X.allUnits().slice(-1)[0];if(!u.gen)E('no season');u.n.forEach(n=>{if(n.k==='L')X.buildLesson(n).forEach(it=>{chk(it,n.id);if(it.id)seen.add(it.id)});S.done[n.id]=1});S.seasons++}
 // endless
 const cx=X.mkCx(null);for(let i=0;i<120;i++){const it=X.drawItem(X.ENDSLOTS[i%X.ENDSLOTS.length],Object.assign({},cx,{cs:[X.unlockedCons()[i%X.unlockedCons().length]],adv:true,gamer:true}));chk(it,'endless');if(it.id)seen.add(it.id);if(cx.used.size>90)cx.used.clear()}
 // packs, league, quests
 ['std','pro','star','gold'].forEach(k=>{S.packs[k]=3;for(let i=0;i<3;i++){const n0=S.slabs.length,r=X.ripPack(k);if(r.length!==X.PACKS[k].k||S.slabs.length!==n0+r.length)E('pack',k);r.forEach(x=>{if(!X.CARD[x.s[0]]||!X.PAR[x.s[1]]||!X.GRADE[x.s[2]]||!x.s[4])E('slab',k,JSON.stringify(x.s))})}if(S.packs[k]!==0)E('pack count',k)});
 X.rollDay();X.rollWeek();const t=X.lgTable();if(t.length!==8)E('league');
 if(X.makeQuests().length!==2)E('quests');
 X.newBadges();
}
// fresh-state first lesson must work with nothing unlocked
{const S=X.DEF();X.setS(S);const it=X.buildLesson(X.PATH[0].n[0]);if(it[0].type!=='tip'||it[1].type!=='flush')E('first lesson pre');}
if(X.levelOf(0)!==1||X.levelOf(100)!==2||X.levelOf(299)!==2||X.levelOf(300)!==3)E('levels');
['solid','pin','hoop','sash','fade','gold'].forEach(st=>{if(!X.jerseySVG({st,name:'NOLAN',num:7}).includes('<svg'))E('jersey')});
console.log('seeds',X.SEEDS.length,'iq',X.IQ.length,'tf',X.TF.length,'builds',X.BUILDS.length,'blanks',X.BLANKS.length,'cards',X.CARDS.length,'boss taunts',Object.values(X.BOSSES).reduce((a,b)=>a+b.t.length,0));
console.log('distinct question ids generated:',seen.size,'| items checked:',total,'| nodes:',X.PATH.reduce((a,u)=>a+u.n.length,0),'| maxQ',maxQ,'maxOpt',maxO);
console.log(errs?('FAILED '+errs):'ALL CHECKS PASSED');
// blocks + loot
{const S=X.DEF();X.setS(S);let bad=0;X.LOOTC.concat(X.LOOTR).forEach(k=>{if(!X.BLK[k])bad++});if(bad)console.log('ERR loot ids',bad);const lt=X.loot(5,1);if(!X.lootHTML(lt).includes('bk'))console.log('ERR lootHTML');if(Object.values(S.inv).reduce((a,b)=>a+b,0)!==6)console.log('ERR loot count');['b','f','k','s'].forEach(s=>{if(!X.GAME[s]||X.GAME[s].pro.length<2||X.GAME[s].bad.length<3)console.log('ERR game',s)});console.log('blocks',X.BLOCKS.length,'ok')}

// ---------- card shop ----------
{
 let e2=0;const EE=(...a)=>{e2++;console.log('ERR',...a)};
 // odds tables add up
 Object.entries(X.PACKS).forEach(([k,P])=>{const r=Object.values(P.rar).reduce((a,b)=>a+b,0),pp=P.par.reduce((a,b)=>a+b,0),g=P.gr.reduce((a,b)=>a+b,0);if(Math.abs(r-100)>.01||Math.abs(pp-100)>.01||Math.abs(g-100)>.01)EE('odds sum',k,r,pp,g);if(!X.oddsHTML(k).includes('odds'))EE('oddsHTML',k);if(!X.packArt(k).includes('pack '+k))EE('packArt',k)});
 // values rise with rarity, finish and grade
 const ids={C:'piazza',R:'jeter',E:'ruth',L:'ryan'};
 ['C','R','E','L'].forEach((r,i,a)=>{for(let p=0;p<5;p++)for(let g=7;g<=10;g++){const v=X.val([ids[r],p,g]);if(g>7&&v<=X.val([ids[r],p,g-1]))EE('grade order',r,p,g);if(p>0&&v<=X.val([ids[r],p-1,g]))EE('finish order',r,p,g);if(i>0&&v<=X.val([ids[a[i-1]],p,g]))EE('rarity order',r,p,g)}});
 // money check: what a pack pays back, on average
 const N=40000;
 ['std','pro','star','gold'].forEach(k=>{
  const S=X.DEF();S.me=1;X.setS(S);let tot=0,quick=0,hits=0,big=0,n=0,maxDry=0,dry=0,obs=0;
  for(let i=0;i<N;i++){S.packs[k]=1;S.slabs=[];const r=X.ripPack(k);let h=false;r.forEach(x=>{tot+=X.val(x.s);quick+=Math.max(1,Math.floor(X.val(x.s)*.5));n++;if(X.isHit(x.s)){hits++;h=true}if(X.hitTier(x.s)>=3)big++;if(x.s[1]===4)obs++});if(h)dry=0;else{dry++;maxDry=Math.max(maxDry,dry)}}
  const P=X.PACKS[k],ev=tot/N,q=quick/N;
  console.log('pack',k.padEnd(4),'price',String(P.p).padStart(3),'| avg worth',ev.toFixed(1),'| quick-sell',q.toFixed(1),P.p?'('+Math.round(100*q/P.p)+'% back)':'','| hit rate',(100*hits/n).toFixed(1)+'%','| monster+',(100*big/n).toFixed(2)+'%','| 1/1',(100*obs/n).toFixed(2)+'%','| longest dry run',maxDry);
  if(P.p&&(q>=P.p*.62||q<P.p*.35))EE('pack payback out of range',k);if(maxDry>Math.ceil(12/P.ch))EE('dry run too long',k,maxDry);
  if(S.st.rips!==N)EE('rip count');
 });
 // a 1 of 1 really is one of one
 {const S=X.DEF();X.setS(S);X.addSlab(['ryan',4,10,1]);for(let i=0;i<4000;i++){S.packs.star=1;const r=X.ripPack('star');r.forEach(x=>{if(x.s[0]==='ryan'&&x.s[1]===4)EE('second 1/1')})}}
 // market: listings, sales, trades, auctions
 for(let rep=0;rep<60;rep++){
  const S=X.DEF();S.me=1;S.coins=[0,10,40,150,900,6000][rep%6];X.setS(S);X.setClock(rep*864e5*3);
  for(let i=0;i<rep%9;i++)X.giveCard(X.CARDS[(rep*7+i*5)%X.CARDS.length].id);
  X.mkRoll();if(S.mk.buy.length!==6)EE('market size',S.mk.buy.length);
  S.mk.buy.forEach(b=>{if(b.p<X.worth(b.s))EE('listing under worth');if(!X.slabHTML(b.s,{mini:1}).includes('slab'))EE('slabHTML')});
  const lot=X.aucLot();if(S.coins>=25&&!lot)EE('no auction lot',S.coins);if(S.coins<25&&lot)EE('lot too early');if(lot&&lot.s[1]>3)EE('1/1 at auction');
  S.slabs.slice().forEach(sl=>{const of=X.tradeOffers(sl);if(of.length<2)EE('trade offers',of.length,JSON.stringify(sl));of.forEach(o=>{if(o.s[0]===sl[0])EE('trade same legend');const r=X.worth(o.s)/X.worth(sl);if(r<.45||r>1.6)EE('trade ratio',r.toFixed(2),JSON.stringify(sl),JSON.stringify(o.s))});const again=X.tradeOffers(sl);if(JSON.stringify(again)!==JSON.stringify(of))EE('trade offers not stable')});
  // list three, sell them over time
  const n0=S.slabs.length,c0=S.coins;let listed=0;S.slabs.slice(0,4).forEach((sl,i)=>{if(X.listSlab(sl[4],i%3))listed++});
  if(listed!==Math.min(3,n0))EE('listed',listed,n0);if(S.slabs.length!==n0-listed)EE('listed slabs left');
  if(X.mkTick().length)EE('sold too early');
  X.setClock(rep*864e5*3+50*36e5);const news=X.mkTick();if(news.length!==listed||S.mk.list.length)EE('settle',news.length,listed);
  if(S.coins<c0)EE('coins dropped');if(S.slabs.length+news.filter(x=>x.title==='SOLD!').length!==n0)EE('slab count after sales');
 }
 X.setClock(0);
 // old save: one count per legend becomes one slab each
 {const S=X.DEF();S.cards={ryan:2,kobe:1,nobody:1};X.setS(S);X.cardFix();if(S.slabs.length!==2||S.cv!==1||!X.owns('ryan'))EE('migration');X.cardFix();if(S.slabs.length!==2)EE('migration twice')}
 {const S=X.DEF();S.name='NOLAN';S.xp=700;X.setS(S);if(!X.meSlabHTML().includes('NOLAN')||X.meTier()!==1)EE('me card',X.meTier())}
 console.log(e2?('CARD SHOP FAILED '+e2):'card shop checks passed');
}
