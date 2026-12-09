# 아랍어 화면 스크린샷 (RTL 확인): PYTHONIOENCODING=utf-8 python tools/dev/rtlshot.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8775"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8775/"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','ar')"); pg.goto(U + "?k=1#/"); pg.wait_for_timeout(1500)
    for name, r in [("list", "#/vocab/list/A1"), ("gram", "#/grammar/ar-pronouns"), ("talk", "#/talk/cafe/dialog"), ("feed", "#/feed")]:
        pg.goto(U + r); pg.wait_for_timeout(1200); pg.screenshot(path=f"{ROOT}/tools/dev/out/ar_{name}.png")
    print("ERRS", errs); b.close()
srv.terminate()
