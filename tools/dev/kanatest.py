# 일본어 가나 표·발음 칩: PYTHONIOENCODING=utf-8 python tools/dev/kanatest.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8776"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8776/"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','ja')"); pg.goto(U + "?q=1#/vocab"); pg.wait_for_timeout(1500)
    print("vocab link:", bool(pg.query_selector('a[href="#/kana"]')))
    pg.goto(U + "#/kana"); pg.wait_for_timeout(600)
    print("cells:", pg.eval_on_selector_all(".kc-cell:not(.e)", "e=>e.length"), pg.inner_text(".kc-cell >> nth=6").replace("\n", " "))
    pg.screenshot(path=ROOT + "/tools/dev/out/kana_hira.png")
    pg.goto(U + "#/kana/kata"); pg.wait_for_timeout(500); print("kata:", pg.inner_text(".kc-cell >> nth=0").replace("\n", " "))
    pg.goto(U + "#/vocab/list/A1"); pg.wait_for_timeout(1000)
    before = pg.inner_text(".ja-pr >> nth=0"); pg.click(".ja-pr >> nth=0"); pg.wait_for_timeout(200)
    print("chip:", before, "->", pg.inner_text(".ja-pr >> nth=0"), "| hash", pg.evaluate("location.hash"))
    pg.screenshot(path=ROOT + "/tools/dev/out/kana_dict.png")
    pg.click(".trace-all"); pg.wait_for_timeout(900); pg.click("#cpAlt"); pg.wait_for_timeout(200)
    print("trace:", pg.inner_text(".cp-card").replace("\n", " ")[:80])
    pg.goto(U + "#/grammar"); pg.wait_for_timeout(600); print("grammar link:", bool(pg.query_selector(".kana-link")))
    print("ERRS", errs); b.close()
srv.terminate()
