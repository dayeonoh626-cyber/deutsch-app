import subprocess, sys, time
from playwright.sync_api import sync_playwright
PORT = 8784
OUT = "C:/Users/dayeon/Mallang/tools/dev/out/"
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT)], cwd="C:/Users/dayeon/Mallang", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
errs = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(f"http://localhost:{PORT}/#/")
        pg.evaluate("localStorage.setItem('mallang-lang','de')")
        for h in ["#/daily/learn", "#/vocab/quiz/A1/write"]:
            pg.goto(f"http://localhost:{PORT}/{h}"); pg.wait_for_timeout(1000)
            inp = pg.query_selector("input")
            if not inp: print(h, "no input"); continue
            inp.focus(); pg.wait_for_timeout(300)
            pg.set_viewport_size({"width": 390, "height": 480}); pg.wait_for_timeout(500)
            pg.keyboard.type("ab"); pg.wait_for_timeout(300)
            bb = pg.evaluate("(() => { const t = document.querySelector('.topbar').getBoundingClientRect(); const v = document.querySelector('.view').getBoundingClientRect(); return [document.body.className, getComputedStyle(document.querySelector('.topbar')).display, Math.round(t.top), Math.round(t.height), Math.round(v.top)]; })()")
            print(h, bb)
            pg.screenshot(path=OUT + "kb_" + h.split("/")[-1] + ".png")
            pg.set_viewport_size({"width": 390, "height": 844}); pg.wait_for_timeout(300)
        b.close()
finally:
    srv.kill()
print("ERRS", errs)
