# 피드 실제 게시물 테스트: PYTHONIOENCODING=utf-8 python tools/dev/realtest.py [de fr hu zh]
# 게시물 탭에 가상 + 실제(인스타 임베드·기사) 섞여 나오는지, 표현 팝업·번역·좋아요가 되는지
import subprocess, sys, time, urllib.request
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
LANGS = sys.argv[1:] or ["de", "fr", "hu", "zh"]
PORT = 8775
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT)], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
for _ in range(40):
    try: urllib.request.urlopen(f"http://localhost:{PORT}/index.html", timeout=1); break
    except Exception: time.sleep(0.25)
U = f"http://localhost:{PORT}/"
fails = []
def ok(cond, msg):
    print(("  OK  " if cond else "  FAIL ") + msg)
    if not cond: fails.append(msg)
try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        for lang in LANGS:
            print("==", lang)
            pg = b.new_page(**p.devices["iPhone 13"]); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.goto(U + "#/"); pg.evaluate(f"localStorage.setItem('mallang-lang','{lang}')"); pg.reload(); pg.wait_for_timeout(800)
            pg.goto(U + "#/feed/posts"); pg.wait_for_timeout(1500)
            n_real = pg.evaluate(f"(window.FEED_REAL&&window.FEED_REAL['{lang}']||[]).length")
            ok(n_real >= 8, f"real posts in data: {n_real}")
            for _ in range(14):  # 끝까지 내려서 전부 불러오기
                pg.mouse.wheel(0, 20000); pg.wait_for_timeout(350)
            ig, news, fake = pg.locator(".f-real .f-ig").count(), pg.locator(".f-real .f-news").count(), pg.locator(".f-post:not(.f-real)").count()
            ok(ig >= 3 and news >= 3 and fake >= 5, f"mixed feed: ig {ig}, news {news}, made-up {fake}")
            src = pg.get_attribute(".f-ig iframe", "src") or ""
            ok(src.startswith("https://www.instagram.com/p/") and src.endswith("/embed/"), "instagram embed url")
            href = pg.get_attribute(".f-news", "href") or ""
            ok(href.startswith("https://"), "news links to original: " + href[:60])
            art = pg.locator(".f-real").first
            art.scroll_into_view_if_needed()
            art.locator(".f-more").click(); pg.wait_for_timeout(200)
            ok(art.locator(".f-ko").last.is_visible(), "translation shows")
            if lang == "zh": ok(art.locator(".f-py").count() == 1 and art.locator(".f-py").is_visible(), "pinyin shows")
            marks = art.locator("mark.sl").count()
            ok(marks >= 2, f"expressions underlined: {marks}")
            art.locator("mark.sl").first.click(); pg.wait_for_timeout(250)
            ok(pg.locator("#fPop").count() == 1, "expression popup")
            pg.click("#fPopX"); pg.wait_for_timeout(150)
            art.locator(".f-like").click(); pg.wait_for_timeout(150)
            ok(art.locator(".f-like.on").count() == 1, "like on real post")
            pg.locator(".f-real .f-ig").first.scroll_into_view_if_needed(); pg.wait_for_timeout(2500)
            pg.screenshot(path=f"{ROOT}/tools/dev/out/real_{lang}_ig.png")
            pg.locator(".f-real .f-news").first.scroll_into_view_if_needed(); pg.wait_for_timeout(300)
            pg.screenshot(path=f"{ROOT}/tools/dev/out/real_{lang}_news.png")
            ok(not errs, "no page errors " + "; ".join(errs)[:300])
            pg.close()
        b.close()
finally:
    srv.terminate()
print("FAILS:", fails if fails else "none")
