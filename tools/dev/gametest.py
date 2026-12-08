# 미니게임: PYTHONIOENCODING=utf-8 python tools/dev/gametest.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8773"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8773/"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "#/"); pg.wait_for_timeout(1200)
    print("home link:", pg.evaluate("!!document.querySelector('.gm-home')"))
    pg.goto(U + "#/game"); pg.wait_for_timeout(500); print(pg.inner_text("#view")[:80].replace("\n", " | "))
    pg.goto(U + "#/game/sort"); pg.wait_for_timeout(700)
    pg.screenshot(path=ROOT + "/tools/dev/out/game_ws.png")
    # 자동으로 풀기: 가능한 이동을 찾아 반복
    solved = pg.evaluate(r"""async () => {
      const sleep = (t) => new Promise(r => setTimeout(r, t));
      for (let k = 0; k < 200; k++) {
        if (document.querySelector('.gm-modal')) return k;
        const ts = [...document.querySelectorAll('.ws-tube')];
        const st = ts.map(t => [...t.querySelectorAll('.ws-layer')].map(l => getComputedStyle(l).backgroundColor));
        const cap = +getComputedStyle(document.querySelector('.ws-board')).getPropertyValue('--cap');
        let mv = null;
        for (let i = 0; i < st.length && !mv; i++) {
          const a = st[i]; if (!a.length || ts[i].classList.contains('full')) continue;
          const top = a[a.length - 1];
          let run = 0; for (let x = a.length - 1; x >= 0 && a[x] === top; x--) run++;
          for (let j = 0; j < st.length; j++) {
            if (i === j) continue; const b = st[j];
            if (b.length && b[b.length - 1] === top && b.length < cap) { mv = [i, j]; break; }
          }
          if (!mv && run < a.length) { const e = st.findIndex((b, j) => j !== i && !b.length); if (e >= 0) mv = [i, e]; }
        }
        if (!mv) { const i = st.findIndex((a, x) => a.length && !ts[x].classList.contains('full')); const j = st.findIndex((b, y) => y !== i && b.length < cap); mv = [i, j]; }
        if (mv[0] < 0 || mv[1] < 0) { await sleep(120); continue; }
        document.querySelectorAll('.ws-tube')[mv[0]].click(); await sleep(30);
        document.querySelectorAll('.ws-tube')[mv[1]].click(); await sleep(60);
      }
      return -1;
    }""")
    print("solved in", solved)
    pg.wait_for_timeout(600); pg.screenshot(path=ROOT + "/tools/dev/out/game_win.png", full_page=True)
    print("ERRS", errs); b.close()
srv.terminate()
