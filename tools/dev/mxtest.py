import subprocess, sys, time
from playwright.sync_api import sync_playwright
PORT = 8790
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT)], cwd="C:/Users/dayeon/Mallang", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1); errs = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={"width": 390, "height": 844})
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(f"http://localhost:{PORT}/#/"); pg.evaluate("localStorage.setItem('mallang-lang','es')")
        pg.goto(f"http://localhost:{PORT}/?es#/regions"); pg.wait_for_timeout(1500)
        print("regions:", pg.locator("#view").inner_text()[:200].replace("\n", " | "))
        for t in ["words", "phrases", "dialog", "grammar", "quiz"]:
            pg.goto(f"http://localhost:{PORT}/?es#/mx/{t}"); pg.wait_for_timeout(700)
            print(t, len(pg.locator("#view").inner_text()))
        pg.goto(f"http://localhost:{PORT}/?es#/mx/words"); pg.wait_for_timeout(700)
        pg.screenshot(path="tools/dev/out/mx_words.png")
        b.close()
finally: srv.kill()
print("ERRS", errs)
