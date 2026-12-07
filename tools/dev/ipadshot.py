# 아이패드 화면 스크린샷: PYTHONIOENCODING=utf-8 python tools/dev/ipadshot.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8771"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPad Pro 11"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto("http://localhost:8771/?l=de#/"); pg.wait_for_timeout(1200)
    for r in ["#/", "#/vocab", "#/talk", "#/feed", "#/vocab/quiz/A1/meaning"]:
        pg.goto("http://localhost:8771/" + r); pg.wait_for_timeout(1000)
        w = pg.evaluate("() => [document.documentElement.scrollWidth, innerWidth]")
        print(r, w); pg.screenshot(path=ROOT + "/tools/dev/out/ipad_" + (r.strip("#/").replace("/", "_") or "home") + ".png")
    print("ERRS", errs); b.close()
srv.terminate()
