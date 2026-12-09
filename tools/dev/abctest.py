# 글자 배우기 페이지(ru·ar·zh) + 홈 '먼저 글자부터' 카드: PYTHONIOENCODING=utf-8 python tools/dev/abctest.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8776"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8776/"
with sync_playwright() as p:
    b = p.chromium.launch(); errs = []
    for lc in ["ru", "ar", "zh", "ja"]:
        pg = b.new_page(**p.devices["iPhone 13"]); pg.on("pageerror", lambda e: errs.append(lc + ": " + str(e)))
        pg.goto(U + "#/"); pg.evaluate(f"localStorage.clear();localStorage.setItem('mallang-lang','{lc}')"); pg.goto(U + "?k=1#/"); pg.wait_for_timeout(1500)
        card = pg.query_selector(".abc-first"); href = card.get_attribute("href") if card else None
        pg.goto(U + "#/vocab"); pg.wait_for_timeout(500); vb = bool(pg.query_selector('a.v-book[href="#/abc"], a.v-book[href="#/kana"]'))
        pg.goto(U + "#/abc"); pg.wait_for_timeout(800)
        n = len(pg.query_selector_all(".kc-cell")); h1 = pg.inner_text("h1")
        pg.screenshot(path=f"{ROOT}/tools/dev/out/abc_{lc}.png", full_page=False)
        pg.goto(U + "#/"); pg.wait_for_timeout(800); gone = not pg.query_selector(".abc-first")
        print(lc, "home card:", href, "| vocab link:", vb, "| page:", h1, n, "cells | card gone after visit:", gone)
        pg.close()
    print("ERRS", errs); b.close()
srv.terminate()
