# 문법 쓰기 문제 화면 + 키보드 상태 확인: PYTHONIOENCODING=utf-8 python tools/dev/grtest.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8774"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8774/"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','de')")
    gid = None
    pg.goto(U + "#/grammar"); pg.wait_for_timeout(1000)
    gid = pg.evaluate("GRAMMAR[0].id")
    pg.goto(U + "#/grammar/" + gid + "/practice"); pg.wait_for_timeout(800)
    for k in range(12):
        if pg.query_selector("#qAnswer .answer-box"): break
        pg.click("#qAnswer .opt"); pg.wait_for_timeout(300)
        pg.evaluate("[...document.querySelectorAll('button')].find(b => /계속하기|결과/.test(b.textContent)).click()"); pg.wait_for_timeout(400)
    print("write q:", bool(pg.query_selector("#qAnswer .answer-box")))
    pg.wait_for_timeout(400)
    def boxes():
        return pg.evaluate("""() => { const r = s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom)]; };
          return { card: r('.q-card'), ans: r('#qAnswer'), vh: innerHeight, kb: document.body.className }; }""")
    print("normal:", boxes())
    pg.screenshot(path=ROOT + "/tools/dev/out/g_normal.png")
    # 키보드 시뮬레이션: 보이는 높이를 줄임
    pg.evaluate("document.querySelector('#qAnswer input').focus()")
    pg.set_viewport_size({"width": 390, "height": 400})
    pg.wait_for_timeout(600)
    pg.fill("#qAnswer input", "hat"); pg.wait_for_timeout(200)
    print("typed:", pg.evaluate("document.querySelector('.q-card .mark').textContent"))
    pg.keyboard.press("Enter"); pg.wait_for_timeout(500)
    print("sheet:", pg.evaluate("(document.querySelector('.feedback.show h3, .feedback.show b')||{}).textContent||''"))
    print("kb:", boxes())
    pg.screenshot(path=ROOT + "/tools/dev/out/g_kb.png")
    print("ERRS", errs); b.close()
srv.terminate()
