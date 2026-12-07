# 여러 화면 스크린샷: PYTHONIOENCODING=utf-8 python tools/dev/shots.py <device> <route>...
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8769"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
dev = sys.argv[1]
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices[dev]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto("http://localhost:8769/?l=de#/"); pg.wait_for_timeout(1200)
    for r in sys.argv[2:]:
        pg.goto("http://localhost:8769/#/" + r); pg.wait_for_timeout(1200)
        if "learn" in r:
            el = pg.query_selector("input, textarea")
            if el: el.focus(); pg.wait_for_timeout(600)
        pg.screenshot(path=ROOT + "/tools/dev/out/s_" + dev.split()[0] + "_" + (r.replace("/", "_") or "home") + ".png")
    print("top els:", pg.evaluate("() => [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.top < 30 && r.height > 5 && r.width < 200 && r.width > 20 && (s.backgroundColor.startsWith('rgb(2') || s.backgroundColor.startsWith('rgb(1') || s.backgroundColor.startsWith('rgb(0')) && s.position !== 'static'; }).map(e => e.className + '|' + e.id + '|' + getComputedStyle(e).backgroundColor).slice(0,5)"))
    print("ERRS", errs); b.close()
srv.terminate()
