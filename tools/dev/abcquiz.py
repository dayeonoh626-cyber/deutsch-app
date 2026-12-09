# 글자 퀴즈 끝까지 풀기 (ja 3모드·ru·ar): PYTHONIOENCODING=utf-8 python tools/dev/abcquiz.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8776"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8776/"
with sync_playwright() as p:
    b = p.chromium.launch(); errs = []
    for lc, route in [("ja", "#/kana/quiz/hira"), ("ja", "#/kana/quiz/kata"), ("ja", "#/kana/quiz/mix"), ("ru", "#/abc/quiz"), ("ar", "#/abc/quiz")]:
        pg = b.new_page(**p.devices["iPhone 13"]); pg.on("pageerror", lambda e: errs.append(lc + ": " + str(e)))
        pg.goto(U + "#/"); pg.evaluate(f"localStorage.setItem('mallang-lang','{lc}')"); pg.goto(U + "?k=1" + route); pg.wait_for_timeout(1200)
        steps, wrongs, first = 0, 0, pg.inner_text(".q-card")
        while pg.query_selector(".opt:not([disabled])") and steps < 200:
            pg.evaluate("document.querySelector('.opt').click()")
            if pg.query_selector(".opt.wrong"): wrongs += 1
            pg.evaluate("document.querySelector('#lqGo') && document.querySelector('#lqGo').click()"); pg.wait_for_timeout(60); steps += 1
        res = pg.inner_text("#view")
        print(lc, route, "| first q:", first.strip().split("\n")[0], "| answered", steps, "wrong", wrongs, "| result:", "결과" in res, res.split("\n")[2:4])
        if lc == "ja" and route.endswith("mix"): pg.screenshot(path=f"{ROOT}/tools/dev/out/abcquiz_ja.png")
        pg.close()
    print("ERRS", errs); b.close()
srv.terminate()
