# 프랑스어 주차장 게임: PYTHONIOENCODING=utf-8 python tools/dev/gametest_fr.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8774"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8774/"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','fr')"); pg.goto(U + "?f=1#/"); pg.wait_for_timeout(1200)
    print("home link:", pg.evaluate("!!document.querySelector('.gm-home')"))
    for lvl in range(4):
        pg.goto(U + f"?f={lvl}#/game/park"); pg.wait_for_timeout(900)
        print("cars:", pg.evaluate("document.querySelectorAll('.pk-car').length"))
        if lvl == 0: pg.screenshot(path=ROOT + "/tools/dev/out/game_pk.png")
        n = pg.evaluate(r"""async () => { const sl = t => new Promise(r => setTimeout(r, t)); let taps = 0;
          for (let k = 0; k < 400 && !document.querySelector('.gm-modal'); k++) { const cs = [...document.querySelectorAll('.pk-car:not(.go)')]; if (!cs.length) break; cs[k % cs.length].click(); taps++; await sl(420); }
          return [taps, !!document.querySelector('.gm-modal')]; }""")
        print("taps, won:", n)
    pg.screenshot(path=ROOT + "/tools/dev/out/game_pk_win.png")
    print("ERRS", errs); b.close()
srv.terminate()
