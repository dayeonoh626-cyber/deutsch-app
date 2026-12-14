import subprocess, sys, time
from playwright.sync_api import sync_playwright
PORT = 8782
OUT = "C:/Users/dayeon/Mallang/tools/dev/out/"
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT)], cwd="C:/Users/dayeon/Mallang", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
errs = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 390, "height": 844})
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(f"http://localhost:{PORT}/#/")
        pg.evaluate("localStorage.setItem('mallang-lang','de')")
        pg.goto(f"http://localhost:{PORT}/#/"); pg.wait_for_timeout(1200)
        # vocab quiz: answer wrong, screenshot
        for mode in ["meaning", "word", "listen"]:
            pg.goto(f"http://localhost:{PORT}/#/vocab/quiz/A1/{mode}"); pg.wait_for_timeout(900)
            pg.click(".opt >> nth=0"); pg.wait_for_timeout(500)
            print(mode, "notes", pg.locator(".opt-note").count())
            pg.screenshot(path=OUT + f"opt_{mode}.png")
        # daily quiz
        pg.goto(f"http://localhost:{PORT}/#/daily/quiz"); pg.wait_for_timeout(900)
        pg.click(".opt >> nth=0"); pg.wait_for_timeout(500)
        print("daily notes", pg.locator(".opt-note").count())
        pg.screenshot(path=OUT + "opt_daily.png")
        # gift: mark all steps done
        pg.evaluate("""() => { const S = JSON.parse(localStorage.getItem('deutsch-app-v1')); ['learn','quiz','grammar','talk','listen','review'].forEach(k => S.lesson.done[k] = true); localStorage.setItem('deutsch-app-v1', JSON.stringify(S)); }""")
        pg.goto(f"http://localhost:{PORT}/?x=1#/daily/finish"); pg.wait_for_timeout(1200)
        pg.screenshot(path=OUT + "gift_0.png")
        for i in range(3):
            pg.click("#gift"); pg.wait_for_timeout(500)
        pg.wait_for_timeout(1500)
        pg.screenshot(path=OUT + "gift_1.png")
        pg.screenshot(path=OUT + "gift_1full.png", full_page=True)
        b.close()
finally:
    srv.kill()
print("ERRS", errs)
