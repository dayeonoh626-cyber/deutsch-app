# 탭 줄 고정 + 채팅 맨 위 시작 확인: PYTHONIOENCODING=utf-8 python tools/dev/swipetest.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8775"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8775/"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "?l=de#/vocab"); pg.wait_for_timeout(1200)
    # 손가락으로 왼쪽으로 끄는 중간 상태
    pg.evaluate(r"""() => {
      const el = document.querySelector('.view > :not(.subtabs)'); const r = el.getBoundingClientRect();
      const mk = (x) => new Touch({ identifier: 1, target: el, clientX: x, clientY: r.top + 40 });
      el.dispatchEvent(new TouchEvent('touchstart', { touches: [mk(300)], bubbles: true }));
      el.dispatchEvent(new TouchEvent('touchmove', { touches: [mk(250)], bubbles: true }));
      el.dispatchEvent(new TouchEvent('touchmove', { touches: [mk(180)], bubbles: true }));
    }""")
    print("drag: subtabs", pg.evaluate("getComputedStyle(document.querySelector('.subtabs')).transform"), "| content", pg.evaluate("document.querySelector('.view > :not(.subtabs)').style.transform"), "| view", pg.evaluate("document.querySelector('.view').style.transform || 'none'"))
    pg.evaluate(r"""() => { const el = document.querySelector('.view > :not(.subtabs)'); el.dispatchEvent(new TouchEvent('touchend', { touches: [], bubbles: true })); }""")
    pg.wait_for_timeout(900)
    print("after swipe hash:", pg.evaluate("location.hash"), "| subtabs anim:", pg.evaluate("getComputedStyle(document.querySelector('.subtabs')).animationName"), "| view anim:", pg.evaluate("getComputedStyle(document.querySelector('.view')).animationName"))
    print("leftover transforms:", pg.evaluate("[...document.querySelectorAll('.view > *')].map(c => c.style.transform).filter(Boolean)"))
    # 채팅 들어가면 맨 위
    pg.goto(U + "#/talk"); pg.wait_for_timeout(600)
    pg.evaluate("window.scrollTo(0, 400)")
    pg.goto(U + "#/chat"); pg.wait_for_timeout(1500)
    print("chat scrollY:", pg.evaluate("window.scrollY"))
    pg.screenshot(path=ROOT + "/tools/dev/out/s_chat.png")
    print("ERRS", errs); b.close()
srv.terminate()
