import subprocess, sys, time
from playwright.sync_api import sync_playwright
PORT = 8789
IDS = {"fr": ["fr-a-voisins", "fr-c-fl-facture", "fr-d-vide-grenier", "fr-b-portfolio"], "hu": ["hu-a-nevnap", "hu-b-randi", "hu-c-szamla", "hu-d-bolhapiac"], "ja": ["ja-a-koban", "ja-b-horenso", "ja-c-fl-invoice", "ja-d-furima"], "zh": ["zh-a-spring", "zh-b-artfair", "zh-c-fl-invoice", "zh-d-flea"]}
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT)], cwd="C:/Users/dayeon/Mallang", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1); errs = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={"width": 390, "height": 844})
        pg.on("pageerror", lambda e: errs.append(str(e)))
        for lang, ids in IDS.items():
            pg.goto(f"http://localhost:{PORT}/#/"); pg.evaluate(f"localStorage.setItem('mallang-lang','{lang}')")
            pg.goto(f"http://localhost:{PORT}/?{lang}#/talk"); pg.wait_for_timeout(1200)
            for sid in ids:
                pg.goto(f"http://localhost:{PORT}/?{lang}#/talk/{sid}"); pg.wait_for_timeout(500)
                ph = pg.locator("#view").inner_text()[:40].replace("\n", " ")
                pg.goto(f"http://localhost:{PORT}/?{lang}#/talk/{sid}/dialog"); pg.wait_for_timeout(500); v = pg.locator(".var-card").count(); pg.goto(f"http://localhost:{PORT}/?{lang}#/talk/{sid}/dialog/1"); pg.wait_for_timeout(500)
                print(lang, sid, "| alts:", pg.locator(".l-alt").count(), "| var:", v, "|", ph)
        b.close()
finally: srv.kill()
print("ERRS", errs)
