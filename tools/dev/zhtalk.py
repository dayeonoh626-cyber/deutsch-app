# 중국어 회화 A2/B1: PYTHONIOENCODING=utf-8 python tools/dev/zhtalk.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8775"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8775/"
IDS = ["zh-weekend", "zh-doctor", "zh-hotel", "zh-train", "zh-invite", "zh-delivery", "zh-rent", "zh-interview", "zh-return", "zh-bank", "zh-travelplan"]
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','zh')"); pg.goto(U + "?t=1#/talk"); pg.wait_for_timeout(1200)
    print("cards:", pg.eval_on_selector_all(".sit-card", "e => e.length"))
    for i in IDS:
        pg.goto(U + f"#/talk/{i}/dialog"); pg.wait_for_timeout(500)
        print(i, "|", pg.inner_text("#view")[:50].replace("\n", " "))
    pg.screenshot(path=ROOT + "/tools/dev/out/zh_talk.png")
    print("ERRS", errs); b.close()
srv.terminate()
