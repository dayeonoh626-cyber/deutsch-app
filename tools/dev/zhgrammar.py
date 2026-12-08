# 중국어 문법 A2 둘러보기: PYTHONIOENCODING=utf-8 python tools/dev/zhgrammar.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8772"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8772/"
IDS = ["zh-shide", "zh-potential", "zh-yue", "zh-lian", "zh-chule", "zh-budan", "zh-zhiyao", "zh-le2", "zh-compare2", "zh-rang"]
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','zh')"); pg.reload(); pg.wait_for_timeout(1200)
    pg.goto(U + "#/grammar"); pg.wait_for_timeout(900)
    t = pg.inner_text("#view"); print("A2 in list:", "B1" in t, sum(1 for i in ["过", "比", "把", "被"] if i in t))
    for i in IDS:
        pg.goto(U + f"#/grammar/{i}"); pg.wait_for_timeout(400)
        h = pg.inner_text("#view")[:40].replace("\n", " ")
        pg.goto(U + f"#/grammar/{i}/practice"); pg.wait_for_timeout(600)
        print(i, "|", h, "|", pg.inner_text(".q-card")[:40].replace("\n", " "))
    pg.screenshot(path=ROOT + "/tools/dev/out/zh_gA2.png")
    print("ERRS", errs); b.close()
srv.terminate()
