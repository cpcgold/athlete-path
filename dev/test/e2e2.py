from playwright.sync_api import sync_playwright
import os, pathlib
ROOT=pathlib.Path(__file__).resolve().parent.parent
os.makedirs(ROOT/'test'/'shots',exist_ok=True)
URL=(ROOT/'dist'/'index.html').as_uri(); SH=str(ROOT/'test'/'shots')+'/'; errs=[]
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for (w,h,name) in ((320,568,'small'),(820,1180,'tablet')):
        c2=br.new_context(viewport={'width':w,'height':h},device_scale_factor=1,has_touch=True)
        c2.add_init_script("if(!localStorage.getItem('athletePath.v2')&&!localStorage.getItem('xp')) localStorage.setItem('xp','120')")
        p2=c2.new_page(); p2.on('pageerror',lambda e: errs.append(str(e))); p2.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        p2.goto(URL); p2.wait_for_timeout(400)
        assert p2.evaluate("S.xp")==120, 'migration'
        p2.screenshot(path=SH+name+'_ob0.png')
        p2.click('#go'); p2.wait_for_timeout(150); p2.fill('#nm','Maximilian'); p2.screenshot(path=SH+name+'_ob1.png'); p2.click('#go'); p2.wait_for_timeout(150); p2.click('.spk button[data-s="k"]'); p2.wait_for_timeout(250)
        p2.evaluate("document.querySelector('.modal .m-btns .btn').click()"); p2.wait_for_timeout(500)
        p2.screenshot(path=SH+name+'_tip.png')
        p2.click('#ok'); p2.wait_for_timeout(350); p2.click('#fl'); p2.wait_for_timeout(1500); p2.screenshot(path=SH+name+'_q.png')
        p2.evaluate("()=>{[...document.querySelectorAll('#stb .opt')][0].click()}"); p2.wait_for_timeout(400); p2.screenshot(path=SH+name+'_sheet.png')
        p2.evaluate("closeStage()"); p2.wait_for_timeout(300); p2.screenshot(path=SH+name+'_path.png')
        p2.evaluate("S.done['u1-0']=1;S.done['u1-1']=1;render();playNode(PATH[0].n[2])"); p2.wait_for_timeout(700); p2.screenshot(path=SH+name+'_game.png')
        p2.evaluate("closeStage();startRun({kind:'clutch',sport:'f',items:[{type:'clutch',c:'RESET',sport:'f',rounds:3,lv:2}]})"); p2.wait_for_timeout(700); p2.screenshot(path=SH+name+'_gamef.png')
        p2.evaluate("closeStage();startRun({kind:'boss',boss:BOSSES.melt});nextItem()"); p2.wait_for_timeout(600); p2.screenshot(path=SH+name+'_boss.png')
        p2.evaluate("closeStage();TAB='build';render()"); p2.wait_for_timeout(500); p2.screenshot(path=SH+name+'_build.png')
        c2.close()
    br.close()
print('E2E2 OK, errors:',errs[:5])
