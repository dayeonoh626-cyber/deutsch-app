# 구간 재생 테스트: PYTHONIOENCODING=utf-8 python tools/dev/cliptest.py
# 첫 릴스에 s=3,e=8 을 넣고, 임베드 주소와 8초 뒤 3초로 돌아가는지 확인
import subprocess, sys, time, re, urllib.request
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8772"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
for _ in range(40):
    try: urllib.request.urlopen("http://localhost:8772/index.html", timeout=1); break
    except Exception: time.sleep(0.25)
U = "http://localhost:8772/"
fails = []
def ok(c, m):
    print(("  OK  " if c else "  FAIL ") + m)
    if not c: fails.append(m)
def patch(route):
    body = route.fetch().text()
    body += "\n;window.FEED_REELS.reels.forEach(function(r){r.s=3;r.e=8;});"
    route.fulfill(body=body, content_type="application/javascript")
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        pg = b.new_context(**p.devices["iPhone 13"], service_workers="block").new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.route("**/js/data/reels/de.js*", patch)
        pg.add_init_script(r"""window.__t=[];addEventListener('message',e=>{try{const d=JSON.parse(e.data);if(d.info&&typeof d.info.currentTime==='number')__t.push(Math.round(d.info.currentTime*10)/10)}catch(x){}});""")
        pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','de')"); pg.reload(); pg.wait_for_timeout(900)
        pg.goto(U + "#/feed"); pg.wait_for_timeout(1500)
        src = pg.get_attribute(".rl-player iframe", "src") or ""
        ok("start=3&end=8" in src and "loop=1" not in src, "clip embed url: " + src[60:110])
        pg.wait_for_timeout(14000)
        t = pg.evaluate("__t")
        print("  times:", t[:6], "...", t[-6:])
        ok(len(t) > 3, "player reports time")
        ok(all(x <= 8.6 for x in t), "never plays past end")
        mx = max(t or [0]); after = t[t.index(mx):] if t else []
        ok(mx >= 7 and any(x < 5 for x in after), "jumps back to start after end")
        ok(not errs, "no page errors " + str(errs))
        b.close()
finally:
    srv.terminate()
print("PASS" if not fails else f"FAILED {len(fails)}")
