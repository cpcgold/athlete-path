import json, sys
import os, pathlib
ROOT=pathlib.Path(__file__).resolve().parent.parent
os.makedirs(ROOT/'test'/'shots',exist_ok=True)
from playwright.sync_api import sync_playwright
import threading, functools, http.server, socketserver
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
socketserver.TCPServer.allow_reuse_address=True
srv=socketserver.TCPServer(('127.0.0.1',8765),functools.partial(Q,directory=str(ROOT/'dist')))
threading.Thread(target=srv.serve_forever,daemon=True).start()
LG=os.environ.get('GAME','nolan')=='legend'
URL='http://127.0.0.1:8765/'+('legend/' if LG else '')+'index.html'
GAME=os.environ.get('GAME','nolan');LG=GAME=='legend'
SH=str(ROOT/'test'/'shots')+'/'+('lg_' if LG else '')
K=dict(key='legendMode.v1',own=['serena','kobe','curry'],hit='messi',base='kane',grail='king',dup=['kane','modric'],setsp='t',chk='s',sport='s',name='SLOANE') if LG else dict(key='athletePath.v2',own=['ryan','kobe','curry'],hit='ohtani',base='piazza',grail='jackie',dup=['piazza','muncy'],setsp='s',chk='b',sport='b',name='NOLAN')
errors=[]
# a save written by the version before the card shop existed
OLD={"v":2,"born":1,"on":True,"name":K["name"],"num":17,"colA":"#1c7ed6","colB":"#ffd43b","jersey":"solid","fx":"confetti","sport":K["sport"],
 "xp":350,"coins":500,"hearts":5,"streak":{"n":2,"best":2,"last":"","fr":1,"cb":False,"lost":0,"froze":0},
 "day":{"d":"","xp":0,"goal":False,"chest":False,"real":False,"gg":False,"q":[]},"act":[],"done":{"u1-0":3,"u1-1":2,"u1-2":3},"seasons":0,"tips":{},"con":{},"seen":{},"tick":0,
 "cards":{K["own"][0]:1,K["own"][1]:2,K["own"][2]:1},"packs":{"std":1,"gold":1},
 "st":{"right":40,"wrong":12,"cb":9,"flush":12,"breath":4,"boss":0,"lessons":3,"reps":20,"hits":11,"real":2,"realLog":[],"gg":0,"endless":0,"clBest":0,"combine":[],"secs":600,"combo":5,"promos":0,"aces":0},
 "lg":{"w":"","tier":0,"xp":0,"seed":1,"res":None},"badges":{},"own":{},"bossWon":{},"park":[],"inv":{},"kit":0,"set":{"snd":True,"say":False,"goal":100}}
INIT="if(!localStorage.getItem('seeded')){localStorage.setItem('seeded','1');localStorage.setItem('%s',%s)}" % (K['key'],json.dumps(json.dumps(OLD)))

def session(p,w,h):
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    cx=br.new_context(viewport={'width':w,'height':h},device_scale_factor=2,is_mobile=True,has_touch=True)
    cx.add_init_script(INIT)
    page=cx.new_page()
    page.on('console',lambda m: errors.append('console:'+m.text) if m.type=='error' else None)
    page.on('pageerror',lambda e: errors.append('pageerror:'+str(e)))
    page.on('dialog',lambda d: d.accept())
    page.goto(URL); page.wait_for_timeout(400)
    return br,page

def tools(page,tag=''):
    ev=page.evaluate
    def shot(n): page.screenshot(path=SH+'cs_'+tag+n+'.png')
    def w(ms=150): page.wait_for_timeout(ms)
    def gen():
        ev("()=>{const b=document.querySelector('.modal:last-of-type .m-btns .btn'); if(b) b.click()}"); w(140)
    def drag(frac=1.0):
        bb=page.query_selector('#pk').bounding_box()
        y=bb['y']+bb['height']*0.08; x0=bb['x']+6; x1=x0+bb['width']*0.8*frac+ (4 if frac>=1 else 0)
        page.mouse.move(x0,y); page.mouse.down()
        for i in range(1,11): page.mouse.move(x0+(x1-x0)*i/10,y); page.wait_for_timeout(12)
        page.mouse.up()
    def vis(sel,h):
        b=page.query_selector(sel); assert b, 'missing '+sel
        bb=b.bounding_box(); assert bb and bb['y']>=0 and bb['y']+bb['height']<=h+1, '%s not fully on screen: %s'%(sel,bb)
    return ev,shot,w,gen,drag,vis

def main():
    with sync_playwright() as p:
        br,page=session(p,390,844); ev,shot,w,gen,drag,vis=tools(page)
        # ---- an old save comes over: three legends become three slabs ----
        assert ev("S.on")==True and ev("S.cv")==1, 'load'
        assert ev("S.slabs.length")==3 and ev("S.slabs.every(s=>s[1]===0&&s[2]===9&&s[4]>0)"), ev("JSON.stringify(S.slabs)")
        assert ev("S.packs.pro")==0 and ev("S.me")==0 and ev("S.coins")==500
        assert 'Card Shop' in page.inner_text('.modal'), 'announcement'
        shot('news')
        while page.query_selector('.modal'): gen()
        ev("FAST=6")
        # ---- the announcement drops you in the shop; first rip is your own rookie card, with a real swipe ----
        w(250); assert page.query_selector('#cigo') and ev("S.nw")==1, 'lands in the card shop'
        shot('intro')
        page.click('#cigo'); w(300); shot('pack_me')
        assert page.query_selector('#pkx')
        drag(.45); w(120); shot('pack_half')
        assert ev("document.querySelector('#pk').classList.contains('open')")==False, 'half rip should not open'
        drag(.7); w(450)
        assert page.query_selector('#rvs'), 'slab after rip'
        shot('rv_cover'); vis('#rvs',844)
        page.click('#rvs'); w(500); shot('rv_me'); vis('#rvk',844)
        page.click('#rvs'); w(650); shot('rv_me_back')
        q0=ev("JSON.stringify(S.day.q)")
        page.click('#rvk'); w(300)
        assert ev("S.me")>=1 and ev("S.packs.std")==2, ev("JSON.stringify(S.packs)")
        shot('free_pack'); gen(); w(300)
        # ---- a rookie pack, three taps, a forced monster hit ----
        ev("window._ps=pullSlab;pullSlab=()=>mkSlab('%s',3,10);1"%K['hit'])
        shot('pack_std')
        for _ in range(3): page.click('#pk'); w(60)
        w(350); assert page.query_selector('#rvs'); page.click('#rvs'); w(120); shot('rv_s1'); w(500); shot('rv_hit')
        assert ev("S.slabs.length")==4 and ev("S.slabs[3][0]")==K['hit'] and ev("S.st.rips")==1 and ev("S.st.bigHit")==1
        assert ev("S.cards['%s']"%K['hit'])==1 and ev("S.chase")==0
        vis('#rvk',844); vis('#rvq',844)
        page.click('#rvq'); w(200); shot('sell_confirm')      # worth a lot: asks first
        assert page.query_selector('.modal .m-btns'), 'confirm for a big sale'
        ev("()=>{[...document.querySelectorAll('.modal .m-btns .btn')].find(b=>b.textContent==='Keep it').click()}"); w(150)
        assert ev("S.slabs.length")==4
        page.click('#rvk'); w(300)
        while page.query_selector('.modal'): gen()
        ev("pullSlab=window._ps;1")
        w(150); shot('rip_tab')
        assert ev("S.packs.std")==1 and ev("S.packs.gold")==1
        # ---- odds are posted ----
        page.click('[data-odds="std"]'); w(200); shot('odds'); gen()
        # ---- buy a pro pack, rip it, quick-sell the pull ----
        c0=ev("S.coins"); n0=ev("S.slabs.length")
        ev("pullSlab=()=>mkSlab('%s',0,8);1"%K['base'])
        page.click('[data-buyp="pro"]'); w(300)
        assert ev("S.coins")==c0-75
        drag(1.0); w(400); page.click('#rvs'); w(500); shot('rv_base')
        page.click('#rvq'); w(250); shot('sell_only')
        assert ev("S.slabs.length")==n0+1, 'only copy: asks first'
        ev("()=>{[...document.querySelectorAll('.modal .m-btns .btn')].find(b=>b.textContent==='Sell it').click()}"); w(250)
        assert ev("S.slabs.length")==n0 and ev("S.coins")==c0-75+ev("Math.max(1,Math.floor(worth(['%s',0,8])*.5))"%K['base']) and ev("S.st.sold")==1
        while page.query_selector('.modal'): gen()
        ev("pullSlab=window._ps;1")
        # ---- coach's pack: three slabs, the last is gold or better ----
        n0=ev("S.slabs.length")
        page.click('[data-rip="gold"]'); w(300); shot('pack_gold')
        drag(1.0); w(400)
        for i in range(3):
            assert page.query_selector('#rvs'), 'slab %d'%i
            page.click('#rvs'); w(480)
            if i==2: shot('rv_coach3')
            page.click('#rvk'); w(260)
        assert ev("S.slabs.length")==n0+3 and ev("S.packs.gold")==0
        assert ev("S.slabs.slice(-3).some(s=>s[1]>=2)"), 'coach pack has a gold-or-better'
        while page.query_selector('.modal'): gen()
        # ---- showroom ----
        page.click('.segb[data-c="show"]'); w(250); shot('showroom')
        assert len(page.query_selector_all('.smini[data-u]'))==ev("S.slabs.length")
        page.click('[data-srt="n"]'); w(120); page.click('[data-srt="s"]'); w(120); page.click('[data-srt="v"]'); w(120)
        page.click('#mec'); w(250); shot('me_view'); page.click('#vs'); w(600); shot('me_back'); page.click('#vx'); w(150)
        page.click('[data-set="%s"]'%K['chk']); w(200); shot('checklist'); gen()
        # showcase protects a slab
        u=ev("S.slabs.find(s=>s[0]==='%s')[4]"%K['hit'])
        page.click('.smini[data-u="%d"]'%u); w(300); shot('viewer'); vis('#vx',844)
        page.click('#vst'); w(150)
        assert ev("S.slabs.find(s=>s[4]===%d)[5]"%u)==1 and not page.query_selector('#vq')
        shot('viewer_star'); page.click('#vx'); w(200)
        assert page.query_selector('.smini.fav')
        # ---- list a slab, take it back, list again, wait, get paid ----
        u2=ev("S.slabs.find(s=>s[0]==='%s')[4]"%K['own'][1])
        page.click('.smini[data-u="%d"]'%u2); w(300); page.click('#vs'); w(500)
        assert ev("S.read['%s']"%K['own'][1])==1, 'story read'
        page.click('#vl'); w(200); shot('list'); page.click('.lst button[data-k="0"]'); w(250)
        assert ev("S.mk.list.length")==1 and not ev("S.slabs.some(s=>s[4]===%d)"%u2)
        page.click('.segb[data-c="mkt"]'); w(250); shot('market')
        page.click('[data-unl="0"]'); w(200)
        assert ev("S.mk.list.length")==0 and ev("S.slabs.some(s=>s[4]===%d)"%u2)
        ev("listSlab(%d,1)"%u2); c0=ev("S.coins"); price=ev("S.mk.list[0].p")
        ev("clockOff+=5*36e5"); page.click('.segb[data-c="show"]'); w(300); shot('sold')
        assert page.query_selector('.modal'), 'sold message'
        while page.query_selector('.modal'): gen()
        assert ev("S.coins")==c0+price and ev("S.mk.list.length")==0, (ev("S.coins"),c0,price)
        # ---- trade: the lowball asks you to check, a fair one goes through ----
        u3=ev("S.slabs.find(s=>s[0]==='%s')[4]"%K['own'][0]); n0=ev("S.slabs.length")
        page.click('.smini[data-u="%d"]'%u3); w(300); page.click('#vt'); w(250); shot('trade')
        offs=ev("tradeOffers(S.slabs.find(s=>s[4]===%d)).map(o=>worth(o.s))"%u3); mine=ev("worth(S.slabs.find(s=>s[4]===%d))"%u3)
        low=min(range(len(offs)),key=lambda i:offs[i]); best=max(range(len(offs)),key=lambda i:offs[i])
        assert offs[low]<mine*.85, (offs,mine)
        page.click('.trm [data-t="%d"]'%low); w(200); shot('trade_check')
        ev("()=>{[...document.querySelectorAll('.modal .m-btns .btn')].find(b=>b.textContent==='Keep mine').click()}"); w(150)
        assert ev("S.st.trades")==0
        page.click('.trm [data-t="%d"]'%best); w(250); shot('trade_done')
        assert ev("S.st.trades")==1 and ev("S.mk.tr")==1 and ev("S.slabs.length")==n0 and not ev("S.slabs.some(s=>s[4]===%d)"%u3)
        while page.query_selector('.modal'): gen()
        # ---- market: buy a listed slab ----
        page.click('.segb[data-c="mkt"]'); w(250)
        ev("S.coins=400;render()"); w(150)
        i=ev("S.mk.buy.findIndex(b=>b.p<=400)"); p0=ev("S.mk.buy[%d].p"%i); n0=ev("S.slabs.length")
        page.click('[data-b="%d"]'%i); w(300); shot('buy'); page.click('#vbuy'); w(300)
        assert ev("S.coins")==400-p0 and ev("S.slabs.length")==n0+1 and ev("S.mk.buy[%d].x"%i)==1
        while page.query_selector('.modal'): gen()
        assert page.query_selector('.smini.sold')
        # ---- auction 1: bid until it ends ----
        ev("S.coins=300;S.mk.lot=null;render()"); w(200)
        assert page.query_selector('#auc'), 'auction lot'
        V=ev("worth(S.mk.lot.s)"); n0=ev("S.slabs.length")
        page.click('#auc'); w(250); shot('auction')
        for k in range(900):
            if not page.query_selector('.aucm'): break
            ev("()=>{const b=document.querySelector('#aub');if(b&&!b.disabled)b.click()}")
            if k==40: shot('auction_mid')
            w(25)
        assert not page.query_selector('.aucm'), 'auction ended'
        w(150); shot('auction_end')
        won=ev("S.st.aucW"); assert ev("S.mk.auc")==1
        if won: assert ev("S.slabs.length")==n0+1 and ev("S.coins")<300
        else: assert ev("S.slabs.length")==n0
        print('auction 1: worth',V,'won' if won else 'lost','coins now',ev("S.coins"))
        while page.query_selector('.modal'): gen()
        # ---- auction 2: one bid, then walk away ----
        ev("S.coins=200;render()"); w(200)
        assert page.query_selector('#auc'), 'second lot'
        c0=ev("S.coins"); n0=ev("S.slabs.length")
        page.click('#auc'); w(200); page.click('#aub'); w(60)
        for k in range(400):
            if not page.query_selector('.aucm'): break
            if ev("()=>{const b=document.querySelector('#auo');if(b&&!b.disabled){b.click();return 1}return 0}"): break
            w(25)
        w(250); shot('auction_out')
        assert ev("S.mk.auc")==2 and ev("S.mk.lot")==None
        print('auction 2: walked' if ev("S.st.walk") else 'auction 2: ended', 'coins',ev("S.coins"),'slabs',ev("S.slabs.length")-n0)
        while page.query_selector('.modal'): gen()
        w(150); assert not page.query_selector('#auc'), 'two auctions a day'
        # ---- extras: sell the spare copies in one go, keep the best of each ----
        e0=ev("S.slabs=S.slabs.filter(s=>s[0]!=='%s'&&s[0]!=='%s');extras().length"%tuple(K['dup']))
        ev("['%s','%s','%s','%s','%s'].forEach((id,i)=>addSlab(mkSlab(id,0,7+i%%3)));CSUB='show';render()"%(K['dup'][0],K['dup'][0],K['dup'][1],K['dup'][1],K['dup'][1])); w(250)
        n0=ev("S.slabs.length"); ex=ev("extras().length"); c0=ev("S.coins"); g=ev("extras().reduce((a,s)=>a+sellFor(s),0)")
        assert ex==e0+3, (ex,e0)
        page.evaluate("document.querySelector('#sx').scrollIntoView()"); w(120); shot('extras')
        page.click('#sx'); w(200); gen(); w(250)
        while page.query_selector('.modal'): gen()
        assert ev("S.slabs.length")==n0-ex and ev("S.coins")==c0+g and ev("owns('%s')&&owns('%s')"%tuple(K['dup'])) and ev("extras().length")==0
        # a big showroom pages itself
        ev("for(let i=0;i<45;i++)addSlab(mkSlab(CARDS[i%CARDS.length].id,0,8));render()"); w(250)
        assert len(page.query_selector_all('.smini[data-u]'))==30 and page.query_selector('#more')
        page.evaluate("document.querySelector('#more').scrollIntoView()"); page.click('#more'); w(250)
        assert len(page.query_selector_all('.smini[data-u]'))==min(60,ev("S.slabs.length"))
        ev("S.slabs=S.slabs.filter(s=>s[4]<=%d);render()"%ev("S.sid-45")); w(200)
        # ---- finish a set ----
        ev("CARDS.filter(c=>c.s==='%s').forEach(c=>{if(!owns(c.id))addSlab(mkSlab(c.id,0,9))});CSUB='show';render()"%K['setsp']); w(250)
        c0=ev("S.coins"); assert page.query_selector('.setrow.claim'); shot('set_claim')
        page.click('.setrow.claim'); w(250); shot('set_done')
        while page.query_selector('.modal'): gen()
        assert ev("S.sets['%s']"%K['setsp'])==1 and ev("S.coins")==c0+300 and ev("S.packs.star")==1 and ev("S.inv.trophy")>=1
        assert ev("!!S.badges.set1")
        # ---- the rookie card levels up with the player ----
        ev("S.xp=1100;render()"); w(250); shot('me_up')
        assert page.query_selector('.modal'); gen(); w(150)
        assert ev("S.me")==3, ev("S.me")
        # ---- all-star pack from the set reward ----
        page.click('.segb[data-c="rip"]'); w(200); page.click('[data-rip="star"]'); w(300); shot('pack_star')
        drag(1.0); w(400); page.click('#rvs'); w(500); page.click('#rvk'); w(250)
        while page.query_selector('.modal'): gen()
        # ---- it all survives a reload, and a new day refills the market ----
        snap=ev("JSON.stringify([S.slabs,S.coins,S.me,S.sets,S.mk.d,S.mk.buy.length,S.read])")
        diag=ev("(()=>{try{const j=JSON.stringify(S);saveNow();const k=localStorage.getItem('athletePath.v2');return 'json '+j.length+' stored '+(k?k.length:null)+' same '+(k===j)+' seeded '+localStorage.getItem('seeded')}catch(e){return 'ERR '+e}})()")
        page.reload(); w(500)
        diag2=ev("'seeded '+localStorage.getItem('seeded')+' stored '+(localStorage.getItem('athletePath.v2')||'').length+' me '+S.me")
        while page.query_selector('.modal'): gen()
        snap2=ev("JSON.stringify([S.slabs,S.coins,S.me,S.sets,S.mk.d,S.mk.buy.length,S.read])")
        if snap2!=snap: print('DIAG',diag,'|',diag2)
        assert snap2==snap, 'persist'
        d0=ev("S.mk.d"); ev("clockOff+=864e5;TAB='cards';CSUB='mkt';render()"); w(250)
        while page.query_selector('.modal'): gen()
        assert ev("S.mk.d")!=d0 and ev("S.mk.auc")==0 and ev("S.mk.tr")==0 and ev("S.mk.buy.filter(b=>!b.x).length")==6
        shot('market_day2')
        # ---- quests can ask for a story or a rip ----
        ev("S.day.q=[{k:'story',g:1,p:0,done:false},{k:'rip',g:1,p:0,done:false}];S.packs.std=1;CSUB='show';render()"); w(150)
        page.click('.smini[data-u]'); w(250); page.click('#vs'); w(500); page.click('#vx'); w(150)
        assert ev("S.day.q[0].done")==True, 'story quest'
        page.click('.segb[data-c="rip"]'); w(150); page.click('[data-rip="std"]'); w(250)
        for _ in range(3): page.click('#pk'); w(60)
        w(350); page.click('#rvs'); w(500); page.click('#rvk'); w(250)
        while page.query_selector('.modal'): gen()
        assert ev("S.day.q[1].done")==True, 'rip quest'
        # ---- grown-ups page mentions the shop ----
        page.goto(URL+'#parents'); w(400)
        assert 'The Card Shop' in page.inner_text('body') and 'Packs ripped' in page.inner_text('body')
        page.screenshot(path=SH+'cs_parents.png',full_page=True)
        br.close()
        # ---- small phones: everything you need to tap is on screen ----
        for (W,H,tag) in ((320,568,'s_'),(375,667,'m_')):
            br,page=session(p,W,H); ev,shot,w,gen,drag,vis=tools(page,tag)
            while page.query_selector('.modal'): gen()
            ev("FAST=6"); page.click('#nav .nb[data-t="cards"]'); w(250); shot('intro'); vis('#cigo',H)
            page.click('#cigo'); w(300); shot('pack'); vis('#pk',H); vis('#pkx',H)
            drag(1.0); w(400); vis('#rvs',H); page.click('#rvs'); w(500); shot('reveal'); vis('#rvk',H); vis('#rvs',H)
            page.click('#rvk'); w(250); gen(); w(300)
            ev("pullSlab=()=>mkSlab('%s',4,10);1"%K['grail'])
            for _ in range(3): page.click('#pk'); w(60)
            w(350); page.click('#rvs'); w(520); shot('grail'); vis('#rvk',H); vis('#rvq',H)
            page.click('#rvk'); w(250)
            while page.query_selector('.modal'): gen()
            page.click('.segb[data-c="show"]'); w(250); shot('showroom')
            u=ev("S.slabs.find(s=>s[0]==='%s')[4]"%K['grail']); page.click('.smini[data-u="%d"]'%u); w(300); shot('viewer')
            vis('#vs',H); vis('#vx',H); vis('#vt',H)
            page.click('#vt'); w(250); shot('trade'); vis('#trx',H); page.click('#trx'); w(120); page.click('#vx'); w(120)
            page.click('.segb[data-c="mkt"]'); w(250); shot('market')
            ev("S.coins=300;S.mk.lot=null;render()"); w(200); page.click('#auc'); w(250); shot('auction'); vis('#aub',H); vis('#auo',H)
            page.click('#auo'); w(300)
            while page.query_selector('.modal'): gen()
            br.close()
try:
    main(); print('CARDS E2E OK')
except Exception as e:
    print('CARDS E2E FAILED:',repr(e))
print('errors:',len(errors)); [print(' ',x[:300]) for x in errors[:12]]
