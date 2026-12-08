# 레슨 퀴즈: 단어/뜻 섞기 + 왼쪽으로 크게 밀면 홈: PYTHONIOENCODING=utf-8 python tools/dev/lswipetest.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8773"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8773/"
SWIPE = r"""(dist) => {
  const el = document.querySelector('.q-card'); const r = el.getBoundingClientRect();
  const mk = (x) => new Touch({ identifier: 1, target: el, clientX: x, clientY: r.top + 30 });
  el.dispatchEvent(new TouchEvent('touchstart', { touches: [mk(340)], bubbles: true }));
  for (let k = 1; k <= 6; k++) el.dispatchEvent(new TouchEvent('touchmove', { touches: [mk(340 - dist * k / 6)], bubbles: true }));
  el.dispatchEvent(new TouchEvent('touchend', { touches: [], bubbles: true }));
}"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','de')")
    pg.goto(U + "#/daily/quiz"); pg.wait_for_timeout(1200)
    labels = []
    for k in range(4):
        labels.append(pg.evaluate("document.querySelector('.q-label').textContent"))
        pg.click("#qAnswer .opt"); pg.wait_for_timeout(300)
        pg.evaluate("[...document.querySelectorAll('button')].find(b => /계속하기|결과/.test(b.textContent)).click()"); pg.wait_for_timeout(400)
    print("labels:", labels)
    pg.evaluate(SWIPE, 60); pg.wait_for_timeout(500)
    print("small swipe stays:", pg.evaluate("location.hash"))
    pg.evaluate(SWIPE, 250); pg.wait_for_timeout(700)
    print("big swipe ->", pg.evaluate("location.hash"))
    pg.goto(U + "#/daily/quiz"); pg.wait_for_timeout(1000)
    print("resume at:", pg.evaluate("document.querySelector('.count').textContent"))
    print("ERRS", errs); b.close()
srv.terminate()
