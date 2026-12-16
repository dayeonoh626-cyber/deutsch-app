import subprocess, sys, time
from playwright.sync_api import sync_playwright
PORT = 8788
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT)], cwd="C:/Users/dayeon/Mallang", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1); errs = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={"width": 390, "height": 844})
        pg.on("pageerror", lambda e: errs.append(str(e)))
        for lang in ["de", "hu", "ja"]:
            pg.goto(f"http://localhost:{PORT}/#/"); pg.evaluate(f"localStorage.setItem('mallang-lang','{lang}')")
            pg.goto(f"http://localhost:{PORT}/?{lang}#/"); pg.wait_for_timeout(1500)
            # mark A1 and A2 finished
            pg.evaluate("""(lang) => { const k = lang === 'de' ? 'deutsch-app-v1' : 'mallang-' + lang + '-v1'; const S = JSON.parse(localStorage.getItem(k)); S.course = S.course || {}; S.course.done = Object.assign(S.course.done || {}, {A1: 999, A2: 999}); localStorage.setItem(k, JSON.stringify(S)); }""", lang)
            pg.goto(f"http://localhost:{PORT}/?{lang}x#/"); pg.wait_for_timeout(1500)
            print(lang, "chips", pg.locator(".lf-chip").all_inner_texts())
            if lang == "de": pg.screenshot(path="tools/dev/out/final_home.png")
            pg.click(".lf-chip >> nth=1"); pg.wait_for_timeout(800)
            first = pg.inner_text(".q-card") if pg.locator(".q-card").count() else pg.inner_text("#view")[:80]
            total = pg.inner_text(".quiz-top .count")
            n_g = 0
            for k in range(40):
                if pg.locator(".result").count(): break
                if "문법 ·" in pg.inner_text("#view"): n_g += 1
                if pg.locator(".opt").count(): pg.click(".opt >> nth=0")
                else:
                    pg.fill("input", "x"); pg.keyboard.press("Enter")
                pg.wait_for_timeout(250)
                for sel in ["#nextBtn", ".feedback.show .btn", ".feedback .btn"]:
                    if pg.locator(sel).count() and pg.locator(sel).first.is_visible(): pg.locator(sel).first.click(); break
                pg.wait_for_timeout(200)
            print(lang, "count", total, "grammar qs", n_g, "result", pg.locator(".result").count())
            if lang == "de": pg.screenshot(path="tools/dev/out/final_result.png")
            if pg.locator("#againBtn").count():
                pg.click("#againBtn"); pg.wait_for_timeout(800)
                print(lang, "again new first differs:", pg.inner_text(".q-card")[:40] != first[:40])
        b.close()
finally: srv.kill()
print("ERRS", errs)
