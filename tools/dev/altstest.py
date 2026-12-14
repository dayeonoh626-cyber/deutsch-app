import subprocess, sys, time
from playwright.sync_api import sync_playwright
PORT = 8785
LANGS = sys.argv[1:] or ["de"]
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT)], cwd="C:/Users/dayeon/Mallang", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
errs = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 390, "height": 844})
        pg.on("pageerror", lambda e: errs.append(str(e)))
        for lang in LANGS:
            pg.goto(f"http://localhost:{PORT}/#/")
            pg.evaluate(f"localStorage.setItem('mallang-lang','{lang}')")
            pg.goto(f"http://localhost:{PORT}/?l={lang}#/talk"); pg.wait_for_timeout(1500)
            ids = pg.evaluate("SITUATIONS.slice(0,3).map(s=>s.id)")
            tot = 0
            for sid in ids:
                pg.goto(f"http://localhost:{PORT}/?l={lang}#/talk/{sid}/dialog/0"); pg.wait_for_timeout(600)
                tot += pg.locator(".l-alt").count()
            print(lang, "alts in first 3 dialogs:", tot, "map:", pg.evaluate("Object.keys(window.LINE_ALTS||{}).length"))
            pg.screenshot(path=f"C:/Users/dayeon/Mallang/tools/dev/out/alts_{lang}.png", full_page=True)
        b.close()
finally:
    srv.kill()
print("ERRS", errs)
