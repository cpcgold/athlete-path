import sys, time, random, json
from playwright.sync_api import sync_playwright
import os, pathlib
ROOT=pathlib.Path(__file__).resolve().parent.parent
os.makedirs(ROOT/'test'/'shots',exist_ok=True)
GAME=os.environ.get('GAME','nolan');LG=GAME=='legend'
URL=(ROOT/'dist'/('legend' if LG else '')/'index.html').as_uri()
SH=str(ROOT/'test'/'shots')+'/'+('lg_' if LG else '')
NAME='SLOANE' if LG else 'NOLAN'
BLK=('plank','court','net','seats') if LG else ('dirt','base','mound','seats')
random.seed(7)
errors=[]
shots={}
def run():
    with sync_playwright() as p:
        br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
        cx=br.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True)
        page=cx.new_page()
        page.on('console',lambda m: errors.append('console:'+m.text) if m.type=='error' else None)
        page.on('pageerror',lambda e: errors.append('pageerror:'+str(e)))
        page.on('dialog',lambda d: d.accept())
        ev=page.evaluate
        def shot(name):
            if name in shots: return
            shots[name]=1; page.screenshot(path=SH+name+'.png')
        def st():
            return ev("""()=>{ if(typeof L==='undefined'||!L) return null; const it=L.it||{};
              return {type:it.type,fin:!!L.fin,ans:!!L.ans,kind:L.kind,trap:!!it.trap,taunt:!!it.taunt,n:L.n,
                sheet:!!document.querySelector('#sheet.show'),no:!!document.querySelector('#sheet.show.no'),flush:!!document.querySelector('.flushfx'),
                modal:!!document.querySelector('.modal'),res:!!document.querySelector('#resb')} }""")
        def hold(sel,ms):
            b=page.query_selector(sel)
            if not b: return
            bb=b.bounding_box(); x=bb['x']+bb['width']/2; y=bb['y']+bb['height']/2
            page.mouse.move(x,y); page.mouse.down(); page.wait_for_timeout(ms); page.mouse.up()
        def modal():
            if page.query_selector('.packm'):
                if page.query_selector('#pk'):
                    shot('pack_closed')
                    for _ in range(3):
                        if page.query_selector('#pk:not(.open)'): page.click('#pk'); page.wait_for_timeout(70)
                    page.wait_for_timeout(200); return
                if page.query_selector('#rvk'):
                    shot('pack_open'); page.click('#rvk'); page.wait_for_timeout(150); return
                if page.query_selector('#rvs'):
                    page.click('#rvs'); page.wait_for_timeout(350); return
                page.wait_for_timeout(100); return
            if page.query_selector('.modal #vx'): page.click('#vx'); return
            ev("()=>{const b=document.querySelector('.modal .m-btns .btn'); if(b) b.click()}"); page.wait_for_timeout(120)
        def play(err=0.15,maxsteps=600,tag=''):
            last=None; stuck=0
            for _ in range(maxsteps):
                s=st()
                if s is None: return True
                key=json.dumps(s,sort_keys=True)
                stuck = stuck+1 if key==last else 0
                last=key
                if stuck>60: raise Exception('stuck at '+key)
                if s['modal']:
                    if s['res'] or s['fin']: shot('cele'+tag)
                    modal(); continue
                if s['res']:
                    shot('results_'+s['kind']); page.click('#resb'); page.wait_for_timeout(150); continue
                if s['flush']: shot('flush'); page.wait_for_timeout(350); continue
                if s['sheet']:
                    shot('sheet_no' if s['no'] else 'sheet_ok'); page.click('#shb'); page.wait_for_timeout(120); continue
                if s['ans'] or s['fin']: page.wait_for_timeout(120); continue
                t=s['type']; wrong=random.random()<err
                page.wait_for_timeout(260)
                if t=='choice':
                    shot('q_taunt' if s['taunt'] else 'q_trap' if s['trap'] else 'q_choice')
                    ev("""(wrong)=>{const it=L.it,good=it.opts.find(o=>o.ok).t,bs=[...document.querySelectorAll('#stb .opt')];const b=bs.find(x=>(x.textContent===good)!==wrong);b.click()}""",wrong)
                elif t=='tf':
                    shot('q_tf'); ev("""(wrong)=>{const v=(L.it.fact!==wrong)?'1':'0';document.querySelector('#stb .opt.tf[data-v="'+v+'"]').click()}""",wrong)
                elif t=='sort':
                    shot('q_sort')
                    for i in range(6):
                        ev("""(wrong)=>{const txt=document.querySelector('#chip').textContent,c=L.it.chips.find(x=>x[0]===txt);let side=c[1];if(wrong)side=1-side;document.querySelector('#stb .bucket[data-b="'+side+'"]').click()}""",wrong and i<2)
                        page.wait_for_timeout(430)
                elif t=='match':
                    shot('q_match')
                    if wrong:
                        ev("""()=>{const a=document.querySelector('.mt[data-s="0"][data-i="0"]'),c=document.querySelector('.mt[data-s="1"][data-i="1"]');a.click();c.click()}"""); page.wait_for_timeout(520)
                    for i in range(4):
                        ev("""(i)=>{document.querySelector('.mt[data-s="0"][data-i="'+i+'"]').click();document.querySelector('.mt[data-s="1"][data-i="'+i+'"]').click()}""",i); page.wait_for_timeout(90)
                    page.wait_for_timeout(420)
                elif t=='build':
                    ev("""(wrong)=>{const ws=L.it.words.slice();if(wrong)ws.reverse();ws.forEach(w=>{const t=[...document.querySelectorAll('#bank .tile:not(.used)')].find(x=>x.textContent===w);t.click()})}""",wrong)
                    page.wait_for_timeout(100); shot('q_build'); page.click('#chk')
                elif t=='tip': shot('tip'); page.click('#ok')
                elif t=='flush': shot('flush_teach'); page.click('#fl'); page.wait_for_timeout(300)
                elif t in ('breathe','timeout'):
                    shot('breathe' if t=='breathe' else 'timeout')
                    n=s['n']
                    for k in range(3):
                        s2=st()
                        if s2 is None or s2['n']!=n or s2['type']!=t: break
                        if page.query_selector('#brh') and not page.query_selector('#brh[disabled]'):
                            hold('#brh',3000); 
                            if k==0: shot('breathe_out')
                            page.wait_for_timeout(2750)
                    page.wait_for_timeout(600)
                elif t=='story':
                    shot('story_front'); page.click('#cw'); page.wait_for_timeout(650); shot('story_back'); page.click('#ok')
                elif t=='clutch':
                    n=s['n']; k=0; t0=time.time(); sport=ev("L.it.sport")
                    while time.time()-t0<150:
                        s2=st()
                        if s2 is None or s2['fin'] or s2['n']!=n or s2['ans']: break
                        r=ev("""()=>{const box=document.querySelector('#gmr'); if(box&&!box.hidden){const b=[...box.querySelectorAll('.opt')]; if(!b.length||b[0].disabled) return 'wait'; return 'resp'} const g=document.querySelector('#clgo'); if(!g) return 'none'; return g.disabled?'rattled':'go'}""")
                        if r=='resp':
                            shot('game_response_'+sport)
                            ev("""(pro)=>{const G=GAME[L.it.sport]||GAME.b,bs=[...document.querySelectorAll('#gmr .opt')];const b=bs.find(x=>G.pro.includes(x.textContent)===pro)||bs[0];b.click()}""", random.random()<0.7)
                            page.wait_for_timeout(1250)
                        elif r=='rattled':
                            shot('game_rattled'); hold('#clr',1900); page.wait_for_timeout(300); shot('game_locked')
                        elif r=='go':
                            if k==2: shot('game_'+sport)
                            page.wait_for_timeout(random.randint(40,600)); ev("()=>{const g=document.querySelector('#clgo'); if(g&&!g.disabled) g.click()}"); k+=1; page.wait_for_timeout(500)
                            hm=ev("()=>{const m=document.querySelector('#gmm');return m?Math.round(m.getBoundingClientRect().height):0}")
                            assert hm<120, 'game message box is covering the screen: %s'%hm
                            if k==2: shot('game_after_'+sport)
                            page.wait_for_timeout(520)
                            if k==6 and page.query_selector('#clr'): hold('#clr',1900)
                        else: page.wait_for_timeout(200)
                elif t in ('bossintro','bossout'):
                    shot(t); page.click('#bf')
                else: raise Exception('unknown type '+str(t))
            raise Exception('too many steps')
        # ---------- onboarding ----------
        page.goto(URL); page.wait_for_timeout(500); shot('ob0')
        page.click('#go'); page.wait_for_timeout(200)
        page.fill('#nm',NAME.lower()); page.fill('#nn','17'); page.click('#swa button:nth-child(6)'); page.wait_for_timeout(150); shot('ob1')
        assert ev("S.name")==NAME and ev("S.num")==17
        page.click('#go'); page.wait_for_timeout(200); shot('ob2')
        page.click('.spk button[data-s="%s"]'%ev("CFG.sports[0]")); page.wait_for_timeout(300); shot('ob_coach')
        modal(); page.wait_for_timeout(400)
        assert st() is not None, 'first lesson did not start'
        play(err=0.35,tag='1')
        page.wait_for_timeout(300); shot('path1')
        assert ev("S.done['u1-0']")>=1 and ev("S.st.lessons")==1 and ev("S.streak.n")==1
        # ---------- unit 1 and into unit 2 ----------
        for i in range(8):
            cur=ev("curNode().id")
            page.click('.node.cur'); page.wait_for_timeout(300)
            if st() is None:   # chest
                modal(); page.wait_for_timeout(200)
                while page.query_selector('.modal'): modal()
            else: play(err=0.2 if i%2 else 0.05,tag=str(i))
            page.wait_for_timeout(250)
            assert ev("S.done['%s']"%cur)>=1, 'node not done '+cur
        shot('path2')
        print('after 9 nodes:',ev("JSON.stringify({xp:S.xp,coins:S.coins,hearts:S.hearts,cb:S.st.cb,flush:S.st.flush,breath:S.st.breath,packs:S.packs,cards:Object.keys(S.cards).length,boss:S.st.boss,cur:curNode().id})"))
        # ---------- tabs ----------
        page.click('#nav .nb[data-t="quests"]'); page.wait_for_timeout(200); shot('quests')
        page.click('.segb[data-q="l"]'); page.wait_for_timeout(200); shot('league'); page.click('#gg'); page.wait_for_timeout(200)
        while page.query_selector('.modal'): modal()
        assert ev("S.day.gg")==True
        page.click('.segb[data-q="q"]'); page.wait_for_timeout(150)
        page.evaluate("document.querySelector('#hw').scrollIntoView()"); page.wait_for_timeout(100)
        hold('#hw',1500); page.wait_for_timeout(300); shot('homework_done')
        assert ev("S.day.real")==True and ev("S.st.real")==1
        while page.query_selector('.modal'): modal()
        ev("FAST=8")
        page.click('#nav .nb[data-t="cards"]'); page.wait_for_timeout(200); shot('cards_intro')
        assert ev("S.me")==0
        page.click('#cigo'); page.wait_for_timeout(200)
        while page.query_selector('.modal'): modal()
        assert ev("S.me")>=1 and ev("S.st.rips")>=1, 'first rip'
        page.wait_for_timeout(200); shot('cards')
        while page.query_selector('[data-rip]'):
            page.click('[data-rip]'); page.wait_for_timeout(200)
            while page.query_selector('.modal'): modal()
        assert ev("packCount()")==0
        page.click('.segb[data-c="show"]'); page.wait_for_timeout(200); shot('showroom')
        assert ev("S.slabs.length")>=3
        page.click('.smini[data-u]'); page.wait_for_timeout(300); page.click('#vs'); page.wait_for_timeout(700); shot('card_back'); page.click('#vx')
        page.click('.segb[data-c="mkt"]'); page.wait_for_timeout(200); shot('market')
        page.click('.segb[data-c="rip"]'); page.wait_for_timeout(100)
        # build mode
        page.click('#nav .nb[data-t="build"]'); page.wait_for_timeout(500); shot('build0')
        inv0=ev("Object.values(S.inv).reduce((a,b)=>a+b,0)")
        page.click('.slot[data-t="%s"]'%BLK[0])
        for i in (39,40,41,48,49,50,57,58,59): page.click('.pc[data-i="%d"]'%i)
        page.click('.slot[data-t="%s"]'%BLK[1])
        for i in (31,47,51,67): page.click('.pc[data-i="%d"]'%i)
        page.click('.slot[data-t="%s"]'%BLK[2]); page.click('.pc[data-i="49"]')
        page.click('.slot[data-t="%s"]'%BLK[3])
        for i in (0,1,2,3): page.click('.pc[data-i="%d"]'%i)
        assert ev("S.park.filter(x=>x).length")==17, ev("S.park.filter(x=>x).length")
        assert ev("Object.values(S.inv).reduce((a,b)=>a+b,0)")==inv0-17+0, 'inventory math'
        page.click('.slot[data-t="dig"]'); page.click('.pc[data-i="0"]')
        assert ev("S.park.filter(x=>x).length")==16
        ev("S.coins+=700;render()"); page.wait_for_timeout(100)
        page.evaluate("document.querySelector('[data-buy=\"board\"]').scrollIntoView()"); page.click('[data-buy="board"]'); page.wait_for_timeout(100)
        assert ev("S.inv.board")>=1
        page.evaluate("document.querySelector('#view').scrollTop=0"); page.click('.pc[data-i="4"]'); page.wait_for_timeout(150); shot('build')
        assert ev("S.park[4]")=='board'
        page.click('#nav .nb[data-t="me"]'); page.wait_for_timeout(200); shot('locker')
        page.click('[data-buy="j:pin"]'); page.wait_for_timeout(150); page.click('[data-buy="fx:money"]'); page.wait_for_timeout(150); page.click('[data-buy="freeze"]'); page.wait_for_timeout(150)
        assert ev("S.jersey")=='pin' and ev("S.fx")=='money' and ev("S.streak.fr")==2
        page.click('[data-set="say"]'); page.wait_for_timeout(100); page.click('[data-set="say"]')
        page.evaluate("document.querySelector('#view').scrollTop=520"); page.wait_for_timeout(150); shot('locker2')
        # ---------- derby + bullpen ----------
        page.click('#nav .nb[data-t="path"]'); page.wait_for_timeout(200)
        page.click('#qd'); page.wait_for_timeout(200); modal(); page.wait_for_timeout(300)
        assert st()['kind']=='endless'
        play(err=0.45,tag='d'); page.wait_for_timeout(200)
        print('derby best',ev("S.st.endless"))
        page.click('#qb'); page.wait_for_timeout(200); shot('arcade_pick'); page.click('.modal .spk button[data-s="%s"]'%ev("CFG.sports[1]")); page.wait_for_timeout(400)
        play(tag='b'); page.wait_for_timeout(200)
        assert ev("S.st.combine.length")==1
        # ---------- quit flow ----------
        page.click('.node.cur'); page.wait_for_timeout(400); page.click('#stx'); page.wait_for_timeout(200); shot('quit')
        ev("document.querySelectorAll('.modal .m-btns .btn')[1].click()"); page.wait_for_timeout(200)
        assert st() is None
        # ---------- persistence ----------
        xp=ev("S.xp"); ev("saveNow()"); page.reload(); page.wait_for_timeout(400)
        assert ev("S.xp")==xp and ev("S.name")==NAME, 'persistence'
        # ---------- turbo: whole path + seasons, every render path, no waiting ----------
        res=ev("""()=>{ const log=[]; const _c=gameUI,_b=breathUI,_ce=celebrate,_f=flushFx,_fx=FX.burst;
          gameUI=(root,o,done)=>done({wins:Math.min(2,o.rounds||1),rounds:o.rounds||1,total:o.rounds||1,hits:8,bulls:3,reps:11,resets:1,pros:1,gems:8,comeback:true,acc:72}); breathUI=(root,o,done)=>done(); celebrate=(l,d)=>d&&d(); flushFx=cb=>cb&&cb(); FX.burst=()=>{};
          let guard=0;
          const drive=(missEvery)=>{ let steps=0; while(L&&!L.fin&&steps++<400){ const it=L.it; if(!it) break;
              if(['tip','flush','bossintro','bossout'].includes(it.type)){ nextItem(); continue }
              if(it.type==='story'){ if(!S.cards[it.card]) giveCard(it.card); nextItem(); continue }
              if(it.type==='clutch'){ if(L.fin) break; if(L.ans){ nextItem(); continue } return 'async' }
              if(it.type==='breathe'||it.type==='timeout'){ return 'async' }
              const ok=!(missEvery&&steps%missEvery===0); answer(ok,{why:'x'}); if(L&&!L.fin){ if(ok) nextItem(); else afterMiss() } }
            return L&&L.fin?'fin':'end' };
          return new Promise(resolve=>{
            const step=()=>{ try{
              if(L){ const r=drive(4); if(r==='async'){ return setTimeout(step,5) } if(L&&L.fin){ closeStage() } else if(L){ return setTimeout(step,5) } }
              const n=curNode(); if(!n||guard++>120||S.seasons>=3){ gameUI=_c;breathUI=_b;celebrate=_ce;flushFx=_f;FX.burst=_fx; return resolve({log,guard,seasons:S.seasons,done:Object.keys(S.done).length,cur:n&&n.id}) }
              if(n.k==='X'){ S.coins+=40;S.packs.std++;S.done[n.id]=3;checkSeason() } else playNode(n);
              log.push(n.id); setTimeout(step,5);
            }catch(e){ resolve({err:String(e&&e.stack||e),log}) } };
            step(); }); }""")
        if res.get('err'): raise Exception('turbo: '+res['err'])
        print('turbo:',res['guard'],'nodes, seasons',res['seasons'],'done',res['done'],'cur',res['cur'])
        assert res['seasons']>=3, 'seasons did not advance'
        assert ev("!!S.bossWon[CFG.finalBoss]"), 'final boss not beaten'
        while page.query_selector('.modal'): modal()
        ev("TAB='path';pathScroll=true;render()"); page.wait_for_timeout(300); shot('path_end')
        ev("document.querySelector('#view').scrollTop=0"); page.wait_for_timeout(150); shot('path_top_done')
        page.click('#nav .nb[data-t="me"]'); page.wait_for_timeout(200); ev("document.querySelector('#view').scrollTop=230"); page.wait_for_timeout(150); shot('locker_late')
        page.click('#nav .nb[data-t="build"]'); page.wait_for_timeout(300); shot('build_late')
        page.click('#nav .nb[data-t="cards"]'); page.wait_for_timeout(200); shot('cards_late')
        # real final-boss style fight on a season boss, with real UI
        ev("TAB='path';render()"); page.wait_for_timeout(200)
        # ---------- day + week rollover ----------
        n0=ev("S.streak.n"); ev("clockOff+=864e5; rollDay(); render()"); page.wait_for_timeout(150)
        assert ev("S.hearts")==5 and ev("S.day.xp")==0 and ev("S.day.q.length")==2
        ev("S.streak.fr=0; clockOff+=3*864e5; rollDay(); render(); afterOpen()"); page.wait_for_timeout(250); shot('streak_lost')
        assert ev("S.streak.cb")==True and ev("S.streak.n")==0
        while page.query_selector('.modal'): modal()
        ev("S.lg.xp=5000; clockOff+=8*864e5; rollDay(); rollWeek(); render(); afterOpen()"); page.wait_for_timeout(250); shot('promoted')
        assert ev("S.lg.tier")==1, 'promotion'
        while page.query_selector('.modal'): modal()
        # play one real lesson after the streak loss -> double XP + streak 1, real UI for a mixed lesson and a boss
        page.click('.node.cur'); page.wait_for_timeout(400); play(err=0.1,tag='x'); page.wait_for_timeout(200)
        assert ev("S.streak.n")==1 and ev("S.streak.cb")==False
        ev("saveNow()")
        # ---------- grown-ups page ----------
        page.goto(URL+'#parents'); page.wait_for_timeout(400); shot('parents')
        page.click('#pc'); code=page.input_value('#px'); assert len(code)>200
        page.click('#pb'); page.wait_for_timeout(400)
        assert ev("S.on")==True
        cx.close()
        br.close()
try:
    run(); print('E2E OK')
except Exception as e:
    print('E2E FAILED:',repr(e))
print('errors:',len(errors)); [print(' ',x[:300]) for x in errors[:12]]
print('shots:',len(shots))
