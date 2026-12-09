# 릴스 테스트: PYTHONIOENCODING=utf-8 python tools/dev/reelstest.py [de fr hu zh]
# 피드 기본 = 릴스, 위아래 넘기기, 영상 iframe 1개만, 배우기 시트(문장·단어·표현·문법), 저장, 게시물 탭 이동, 나가면 정리
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
LANGS = sys.argv[1:] or ["de", "fr", "hu", "zh"]
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8774"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
import urllib.request
for _ in range(40):
    try: urllib.request.urlopen("http://localhost:8774/index.html", timeout=1); break
    except Exception: time.sleep(0.25)
U = "http://localhost:8774/"
fails = []
def ok(cond, msg):
    print(("  OK  " if cond else "  FAIL ") + msg)
    if not cond: fails.append(msg)
with sync_playwright() as p:
    b = p.chromium.launch()
    for lang in LANGS:
        print("==", lang)
        pg = b.new_page(**p.devices["iPhone 13"]); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(U + "#/"); pg.evaluate(f"localStorage.setItem('mallang-lang','{lang}')"); pg.reload(); pg.wait_for_timeout(900)
        pg.goto(U + "#/feed"); pg.wait_for_timeout(1500)
        n = pg.locator(".reels .rl-item[data-id]").count()
        ok(n >= 8, f"reels shown: {n}")
        ok(pg.evaluate("document.body.classList.contains('reel-mode') && getComputedStyle(document.querySelector('.topbar')).display==='none'"), "reel mode hides top bar")
        ok(pg.locator(".rl-player iframe").count() == 1, "exactly one video iframe")
        src = pg.get_attribute(".rl-player iframe", "src") or ""
        ok(("youtube-nocookie.com/embed/" in src or "www.youtube.com/embed/" in src) and "enablejsapi=1" in src, "embed url")
        first = pg.get_attribute(".rl-item.active", "data-id")
        pg.screenshot(path=f"{ROOT}/tools/dev/out/reels_{lang}_1.png")
        # 다음 영상으로 넘기기
        pg.evaluate("document.getElementById('reels').scrollBy(0, document.getElementById('reels').clientHeight)"); pg.wait_for_timeout(900)
        second = pg.get_attribute(".rl-item.active", "data-id")
        ok(second and second != first, f"swipe to next ({first} -> {second})")
        ok(pg.locator(".rl-player iframe").count() == 1, "old iframe removed")
        # 자동 재생이 막힌 기기: 눌러서 재생 뒤에도 💬 가 눌려야 해요
        pg.evaluate("document.querySelector('.rl-item.active').classList.add('blocked')"); pg.click(".rl-item.active .rl-play"); pg.wait_for_timeout(300)
        pg.click(".rl-item.active [data-act=learn] >> nth=1"); pg.wait_for_timeout(400)
        ok(pg.locator(".rl-sheet").count() == 1, "learn button works after tap-to-play")
        pg.click(".rl-sheet .rl-x"); pg.wait_for_timeout(400)
        # 배우기 시트
        pg.click(".rl-item.active .rl-learn"); pg.wait_for_timeout(500)
        secs = pg.locator(".rl-sheet .rl-sec h3").all_inner_texts()
        ok(len(secs) == 4, "sheet sections: " + " / ".join(secs))
        words = pg.locator(".rl-sheet .rl-w").count()
        ok(words >= 6, f"words+expressions: {words}")
        vh = pg.evaluate("innerHeight")
        ph = pg.evaluate("document.querySelector('.rl-item.active .rl-player').getBoundingClientRect().height")
        ok(0.3 * vh < ph < 0.5 * vh, f"video stays visible above the sheet ({ph:.0f}/{vh}px)")
        ok(pg.locator(".rl-player iframe").count() == 1, "video keeps playing while reading")
        ok(pg.evaluate("getComputedStyle(document.querySelector('.rl-item.active .rl-rail')).opacity") == "0", "side buttons hidden while reading")
        pg.mouse.click(190, 120); pg.wait_for_timeout(500)
        ok(pg.locator(".rl-sheet").count() == 1, "tapping the video keeps the sheet open")
        if lang == "zh": ok(pg.locator(".rl-sheet .rl-py").count() >= 6, "pinyin shown")
        pg.screenshot(path=f"{ROOT}/tools/dev/out/reels_{lang}_sheet.png")
        pg.click(".rl-sheet .rl-save >> nth=0"); pg.wait_for_timeout(200)
        ok(pg.locator(".rl-sheet .rl-save.on").count() == 1, "save word toggles on")
        pg.click(".rl-sheet .rl-x"); pg.wait_for_timeout(400)
        ok(pg.locator(".rl-sheet").count() == 0, "sheet closes")
        # 좋아요
        pg.click(".rl-item.active [data-act=like]"); pg.wait_for_timeout(150)
        ok(pg.locator(".rl-item.active [data-act=like].on").count() == 1, "like")
        # 게시물 탭으로
        pg.click(".rl-tabs a[href='#/feed/posts']"); pg.wait_for_timeout(1300)
        ok(pg.locator(".reels").count() == 0 and not pg.evaluate("document.body.classList.contains('reel-mode')"), "leaving reels cleans up")
        ok(pg.locator(".f-post").count() >= 3, f"posts tab shows posts: {pg.locator('.f-post').count()}")
        ok(pg.locator(".subtabs a.on").inner_text().strip().endswith("게시물"), "posts subtab active")
        pg.screenshot(path=f"{ROOT}/tools/dev/out/reels_{lang}_posts.png")
        # 다른 화면으로 갔다가 돌아오기
        pg.goto(U + "#/"); pg.wait_for_timeout(500)
        ok(pg.locator(".reels").count() == 0, "home has no reels")
        pg.goto(U + "#/feed"); pg.wait_for_timeout(1000)
        ok(pg.locator(".reels").count() == 1, "back to reels")
        pg.click(".tabbar a[data-tab=feed]"); pg.wait_for_timeout(1300)
        ok(pg.locator(".reels").count() == 0 and pg.locator(".f-post").count() >= 3, "feed tab again -> posts")
        pg.click(".tabbar a[data-tab=feed]"); pg.wait_for_timeout(1300)
        ok(pg.locator(".rl-item[data-id]").count() >= 8, "feed tab again -> reels")
        pg.goto(U + "#/"); pg.wait_for_timeout(500); pg.click(".tabbar a[data-tab=feed]"); pg.wait_for_timeout(1300)
        ok(pg.locator(".reels").count() == 1, "from home, feed tab opens reels")
        ok(not errs, "no page errors " + ("; ".join(errs)[:300]))
        pg.close()
    b.close()
srv.terminate()
print("FAILS:", fails if fails else "none")
