# 레슨 회화 화면·결과 화면에서도 왼쪽으로 크게 밀면 홈: PYTHONIOENCODING=utf-8 python tools/dev/talkswipetest.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8776"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8776/"
SWIPE = r"""() => {
  const el = document.querySelector('.view > :not(.q-crumb)') || document.querySelector('.view'); const r = el.getBoundingClientRect();
  const mk = (x) => new Touch({ identifier: 1, target: el, clientX: x, clientY: r.top + 20 });
  el.dispatchEvent(new TouchEvent('touchstart', { touches: [mk(350)], bubbles: true }));
  for (let k = 1; k <= 6; k++) el.dispatchEvent(new TouchEvent('touchmove', { touches: [mk(350 - 260 * k / 6)], bubbles: true }));
  el.dispatchEvent(new TouchEvent('touchend', { touches: [], bubbles: true }));
}"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','de')")
    for h in ["#/daily/talk", "#/daily/finish"]:
        pg.goto(U + "#/"); pg.wait_for_timeout(500); pg.goto(U + h); pg.wait_for_timeout(900)
        at = pg.evaluate("location.hash")
        pg.evaluate(SWIPE); pg.wait_for_timeout(700)
        print(h, "(was", at + ") ->", pg.evaluate("location.hash"))
    # 회화 따라쓰기 화면
    pg.goto(U + "#/daily/talk"); pg.wait_for_timeout(900)
    if pg.query_selector("#toCopy"): pg.click("#toCopy"); pg.wait_for_timeout(600)
    pg.evaluate(SWIPE); pg.wait_for_timeout(700)
    print("talk copy ->", pg.evaluate("location.hash"))
    print("ERRS", errs); b.close()
srv.terminate()
