# 중국어 화면 둘러보기: PYTHONIOENCODING=utf-8 python tools/dev/zhscreens.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8775"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8775/"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','zh')"); pg.reload(); pg.wait_for_timeout(1200)
    for h in ["#/feed", "#/grammar", "#/grammar/zh-measure", "#/talk", "#/chat", "#/vocab", "#/regions", "#/settings"]:
        pg.goto(U + h); pg.wait_for_timeout(1300)
        print(h, "|", pg.inner_text("#view")[:160].replace("\n", " | "))
        pg.screenshot(path=ROOT + "/tools/dev/out/zh_" + h.strip("#/").replace("/", "_") + ".png")
    print("lang menu:", pg.evaluate("[...document.querySelectorAll('[data-lang], .lang-menu button, .lm-item')].map(x=>x.textContent.trim()).filter(Boolean).slice(0,12).join(' / ')"))
    print("ERRS", errs); b.close()
srv.terminate()
