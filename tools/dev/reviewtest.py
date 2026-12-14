import subprocess, sys, time
from playwright.sync_api import sync_playwright
PORT = 8783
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
        pg.evaluate("""() => { const S = JSON.parse(localStorage.getItem('deutsch-app-v1')); S.course.done = {A1: 3, A2: 9}; S.course.lv = 'A2'; S.course.at = {}; S.lesson = null; localStorage.setItem('deutsch-app-v1', JSON.stringify(S)); }""")
        pg.goto(f"http://localhost:{PORT}/?r=1#/"); pg.wait_for_timeout(1200)
        print(pg.evaluate("""() => { const S = JSON.parse(localStorage.getItem('deutsch-app-v1')); return S.lesson.lv + ' k' + S.lesson.k + ' review ' + S.lesson.review.length + ' ' + S.lesson.review.join(','); }"""))
        print([t for t in pg.inner_text("#view").split("\n") if "복습" in t])
        pg.goto(f"http://localhost:{PORT}/#/daily/review"); pg.wait_for_timeout(900)
        n = 0
        for k in range(40):
            if not pg.query_selector(".opt"): break
            pg.click(".opt >> nth=0"); pg.wait_for_timeout(120)
            pg.click(".feedback.show button.btn-block"); pg.wait_for_timeout(150); n += 1
        print("answered", n, pg.evaluate("location.hash"))
        b.close()
finally:
    srv.kill()
print("ERRS", errs)
