import subprocess, sys, time
from playwright.sync_api import sync_playwright
PORT = 8787
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT)], cwd="C:/Users/dayeon/Mallang", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1); errs = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={"width": 390, "height": 844})
        pg.on("pageerror", lambda e: errs.append(str(e)))
        for lang in ["de", "zh", "ja"]:
            pg.goto(f"http://localhost:{PORT}/#/"); pg.evaluate(f"localStorage.setItem('mallang-lang','{lang}')"); pg.goto(f"http://localhost:{PORT}/?{lang}#/talk"); pg.wait_for_timeout(1500)
            sid = pg.evaluate("(window.SITUATIONS||[]).find(s => (s.dialogues||[]).length).id")
            pg.goto(f"http://localhost:{PORT}/?l={lang}#/talk/{sid}/dialog/0"); pg.wait_for_timeout(800)
            pg.click("#copyMine"); pg.wait_for_timeout(500)
            total = int(pg.inner_text(".quiz-top .count").split("/")[1]); alts = 0; pr = 0
            for k in range(total):
                if "💡" in pg.inner_text(".cp-card"): alts += 1; pr += pg.locator("#cpAlt").count()
                if k == 1 or ("💡" in pg.inner_text(".cp-card") and alts == 1): pg.screenshot(path=f"tools/dev/out/altcopy_{lang}_{k}.png")
                pg.click("#cpSkip"); pg.wait_for_timeout(150)
            print(lang, sid, "items", total, "alt items", alts, "with reading", pr)
        b.close()
finally: srv.kill()
print("ERRS", errs)
