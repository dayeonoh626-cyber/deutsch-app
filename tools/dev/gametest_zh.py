# 중국어 타일 3개 맞추기: PYTHONIOENCODING=utf-8 python tools/dev/gametest_zh.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8776"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8776/"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','zh')"); pg.goto(U + "?z=1#/game"); pg.wait_for_timeout(1200)
    print(pg.inner_text("#view")[:70].replace("\n", " | "))
    pg.click(".gm-card"); pg.wait_for_timeout(800)
    pg.screenshot(path=ROOT + "/tools/dev/out/game_zh.png")
    wins = 0
    for rnd in range(3):
        r = pg.evaluate(r"""async () => { const sl = t => new Promise(r => setTimeout(r, t));
  for (let k = 0; k < 300; k++) {
    if (document.querySelector('.gm-modal')) return document.querySelector('.gm-modal').innerText;
    const ts = [...document.querySelectorAll('.tm-tile')]; if (!ts.length) { await sl(200); continue; }
    const cnt = {}; document.querySelectorAll('.tm-slot[data-k]').forEach(s => cnt[s.dataset.k] = (cnt[s.dataset.k] || 0) + 1);
    const best = ts.sort((a, b) => (cnt[b.dataset.k] || 0) - (cnt[a.dataset.k] || 0))[0];
    best.click(); await sl(520);
  } return 'stuck'; }
""")
        print("round", rnd, "|", r.replace("\n", " "))
        pg.screenshot(path=ROOT + f"/tools/dev/out/game_zh_end{rnd}.png")
        pg.click("#gNext"); pg.wait_for_timeout(500)
    print("ERRS", errs); b.close()
srv.terminate()
