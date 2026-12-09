# 일본어 문법·회화 전부 열어 보기: PYTHONIOENCODING=utf-8 python tools/dev/jatest.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8773"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8773/"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','" + (sys.argv[1] if len(sys.argv) > 1 else 'ja') + "')"); pg.goto(U + "?k=1#/"); pg.wait_for_timeout(1500)
    gids = pg.evaluate("GRAMMAR.map(g => g.id)"); sids = pg.evaluate("SITUATIONS.map(s => s.id)")
    print("grammar", len(gids), "situations", len(sids), "levels", pg.evaluate("VOCAB_LEVELS.map(l=>l.id+':'+VOCAB[l.id].length).join(' ')"))
    bad = []
    for i in gids:
        pg.goto(U + f"#/grammar/{i}/practice"); pg.wait_for_timeout(350)
        if not pg.query_selector(".q-card"): bad.append(i)
    for i in sids:
        pg.goto(U + f"#/talk/{i}/dialog"); pg.wait_for_timeout(300)
        if "실생활 회화" not in pg.inner_text("#view")[:30]: bad.append(i)
    print("bad", bad)
    print("ERRS", errs); b.close()
srv.terminate()
