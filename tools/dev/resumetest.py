# 오늘의 레슨 이어하기: 앱 다시 열기 / 다른 언어 다녀오기: PYTHONIOENCODING=utf-8 python tools/dev/resumetest.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8772"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8772/"
NEXT = "[...document.querySelectorAll('button')].find(b => /계속하기|결과/.test(b.textContent)).click()"
def state(pg, tag):
    print(tag, pg.evaluate("location.hash"), "|", pg.evaluate("""() => { const s = JSON.parse(localStorage.getItem(LANG.store)||'{}'); const l = s.lesson||{}; return JSON.stringify({lv:l.lv,k:l.k,done:l.done,pos:l.pos}); }"""),
          "| count:", pg.evaluate("(document.querySelector('.count')||{}).textContent||''"))
with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(**p.devices["iPhone 13"]); pg = ctx.new_page(); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','de')"); pg.reload(); pg.wait_for_timeout(1000)
    # 새 단어 2장 건너뛰기
    pg.goto(U + "#/daily/learn"); pg.wait_for_timeout(800)
    for k in range(2): pg.click("#lNext"); pg.wait_for_timeout(300)
    state(pg, "learn 2:")
    # 앱 끄고 다시 열기 (새 페이지, 시작 주소)
    pg.close(); pg = ctx.new_page(); pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U); pg.wait_for_timeout(1200)
    state(pg, "reopen:")
    pg.screenshot(path=ROOT + "/tools/dev/out/r_home.png")
    # 홈의 레슨 시작 버튼
    pg.goto(U + "#/"); pg.wait_for_timeout(600)
    print("home button:", pg.evaluate("document.querySelector('.ls-node.cur .ls-go').textContent"))
    cur = pg.evaluate("(document.querySelector('.ls-node.cur a, a.ls-node.cur, .ls-cur a')||{}).href||''")
    print("home current link:", cur)
    # 문법 단계 3문제 풀고 다시 열기
    pg.goto(U + "#/daily/grammar"); pg.wait_for_timeout(800)
    for k in range(3):
        if pg.query_selector("#qAnswer .opt"): pg.click("#qAnswer .opt")
        else: pg.fill("#qAnswer input", "x"); pg.keyboard.press("Enter")
        pg.wait_for_timeout(300); pg.evaluate(NEXT); pg.wait_for_timeout(300)
    state(pg, "grammar 3:")
    pg.close(); pg = ctx.new_page(); pg.on("pageerror", lambda e: errs.append(str(e))); pg.goto(U); pg.wait_for_timeout(1200)
    state(pg, "grammar reopen:")
    # 다른 언어 다녀오기
    pg.evaluate("localStorage.setItem('mallang-lang','fr')"); pg.goto(U + "#/"); pg.reload(); pg.wait_for_timeout(1200)
    state(pg, "fr opened:")
    pg.evaluate("localStorage.setItem('mallang-lang','de')"); pg.reload(); pg.wait_for_timeout(1200)
    state(pg, "back to de:")
    print("ERRS", errs); b.close()
srv.terminate()
