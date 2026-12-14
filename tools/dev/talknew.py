import subprocess, sys, time
from playwright.sync_api import sync_playwright
PORT = 8781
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
        n = pg.evaluate("(window.SITUATIONS||[]).length")
        print("situations", n)
        for sid in ["fl-erstgespraech", "cafe", "supermarkt", "sh-versand"]:
            pg.goto(f"http://localhost:{PORT}/#/talk/{sid}/dialog/0")
            pg.wait_for_timeout(700)
            lines = pg.locator(".dlg-line, .bubble, .line").count()
            v = pg.locator(".var-card").count()
            print(sid, "alts", pg.locator(".l-alt").count(), "variants", v, "title", pg.locator("h1,h2").first.inner_text()[:30])
        pg.goto(f"http://localhost:{PORT}/#/talk")
        pg.wait_for_timeout(500)
        print("cards", pg.locator(".sit-card").count())
        pg.goto(f"http://localhost:{PORT}/#/talk/cafe/dialog/0")
        pg.wait_for_timeout(500)
        print("alts on dialog", pg.locator(".l-alt").count())
        pg.screenshot(path="C:/Users/dayeon/Mallang/tools/dev/out/var.png", full_page=True)
        b.close()
finally:
    srv.kill()
print("ERRS", errs)
