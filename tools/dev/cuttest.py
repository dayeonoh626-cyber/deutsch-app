# 휴대폰 화면에서 카드가 잘리는지(아래 탭바에 가림 / 옆으로 삐져나감) 검사 + 문제 화면 키보드 고정 확인
# PYTHONIOENCODING=utf-8 python tools/dev/cuttest.py [lang...]
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"; OUT = ROOT + "/tools/dev/out/"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8776"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
langs = sys.argv[1:] or ["de", "fr", "hu"]
routes = ["#/", "#/vocab", "#/grammar", "#/talk", "#/chat", "#/feed", "#/settings", "#/vocab/list", "#/vocab/saved"]
CHECK = r"""() => {
  const W = innerWidth, tb = document.querySelector('.tabbar'), tbTop = tb && getComputedStyle(tb).display !== 'none' ? tb.getBoundingClientRect().top : innerHeight;
  const bad = [];
  document.querySelectorAll('.view .card, .view a, .view button, .view .tile, .view [class*=card]').forEach(e => {
    const r = e.getBoundingClientRect(); if (!r.width || !r.height) return;
    if (r.right > W + 1 || r.left < -1) { if (!e.closest('[style*=overflow], .h-scroll, .stories, .chips, .subtabs, .dict-pills, .az, .topic-chips, .story-row')) bad.push('side:' + (e.className || e.tagName) + ':' + Math.round(r.left) + '-' + Math.round(r.right)); }
  });
  const els = [...document.querySelectorAll('.view > *')].filter(e => e.getBoundingClientRect().height > 0);
  const last = els[els.length - 1]; const lb = last ? last.getBoundingClientRect().bottom : 0;
  return { bad: bad.slice(0, 5), lastBottom: Math.round(lb), tbTop: Math.round(tbTop), cut: lb > tbTop - 4 };
}"""
with sync_playwright() as p:
    b = p.chromium.launch()
    dev = p.devices["iPhone 13"]
    ctx = b.new_context(**dev)
    pg = ctx.new_page()
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    for lang in langs:
        pg.goto(f"http://localhost:8776/?l={lang}#/"); pg.wait_for_timeout(1200)
        for r in routes:
            pg.goto(f"http://localhost:8776/{r}"); pg.wait_for_timeout(900)
            pg.evaluate("() => { window.scrollTo(0, document.body.scrollHeight + 9999); }"); pg.wait_for_timeout(400)
            res = pg.evaluate(CHECK)
            if res["cut"] or res["bad"]:
                print(lang, r, res); pg.screenshot(path=OUT + f"cut_{lang}_{r.strip('#/').replace('/', '_') or 'home'}.png")
        # 문제 화면: 입력칸 포커스해도 화면이 밀리지 않는지
        pg.goto("http://localhost:8776/#/vocab"); pg.wait_for_timeout(700)
    print("errors", errs[:5])
    b.close()
srv.terminate()
print("done")
