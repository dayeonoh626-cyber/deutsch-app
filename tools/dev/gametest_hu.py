# 헝가리어 -ban/-ben 스와이프: PYTHONIOENCODING=utf-8 python tools/dev/gametest_hu.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8775"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8775/"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e) + " @ " + (e.stack or "")[:300]))
    pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','hu')"); pg.goto(U + "?h=1#/game"); pg.wait_for_timeout(1200)
    print(pg.inner_text("#view")[:80].replace("\n", " | "))
    pg.click(".gm-card"); pg.wait_for_timeout(800)
    pg.screenshot(path=ROOT + "/tools/dev/out/game_hu.png")
    words = []
    for k in range(20):
        w = pg.inner_text("#swCard b"); words.append(w)
        s = "ban" if any(c in w for c in "aáoóuú") else "ben"
        if k == 0:  # 손가락으로 밀기
            box = pg.query_selector("#swCard").bounding_box(); cx, cy = box["x"] + box["width"] / 2, box["y"] + box["height"] / 2
            pg.mouse.move(cx, cy); pg.mouse.down(); pg.mouse.move(cx + (-150 if s == "ban" else 150), cy, steps=8); pg.mouse.up()
        else:
            pg.click(f".sw-btn[data-s={s}]")
        pg.wait_for_timeout(500)
    print("words:", " ".join(words))
    print(pg.inner_text(".gm-modal").replace("\n", " | "))
    pg.screenshot(path=ROOT + "/tools/dev/out/game_hu_win.png")
    print("ERRS", errs); b.close()
srv.terminate()
