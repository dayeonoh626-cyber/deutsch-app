# 나라별 중국어(대만·홍콩/마카오·싱가포르): PYTHONIOENCODING=utf-8 python tools/dev/zhregions.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8776"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8776/"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','zh')"); pg.reload(); pg.wait_for_timeout(1200)
    pg.goto(U + "#/regions"); pg.wait_for_timeout(900)
    print("regions |", pg.inner_text("#view")[:300].replace("\n", " | "))
    pg.screenshot(path=ROOT + "/tools/dev/out/zhreg.png")
    for k in ["tw", "hk", "sg"]:
        for t in ["words", "phrases", "dialog/0", "grammar"]:
            pg.goto(U + f"#/{k}/{t}"); pg.wait_for_timeout(500)
            if t == "words": pg.screenshot(path=ROOT + f"/tools/dev/out/zh_{k}.png")
            print(k, t, "|", pg.inner_text("#atBody")[:90].replace("\n", " | "))
        pg.goto(U + f"#/{k}/quiz"); pg.wait_for_timeout(700)
        print(k, "quiz |", pg.inner_text("#view")[:100].replace("\n", " | "))
    pg.goto(U + "#/hk/dialog/0"); pg.wait_for_timeout(500); pg.screenshot(path=ROOT + "/tools/dev/out/zh_hkdlg.png")
    print("ERRS", errs); b.close()
srv.terminate()
