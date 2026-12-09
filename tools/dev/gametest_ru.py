# 러시아어 🫧 단어 버블 슈터: PYTHONIOENCODING=utf-8 python tools/dev/gametest_ru.py
import subprocess, sys, time, urllib.request
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8798"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8798/"
SOLVE = r"""async () => {
  const sl = (t) => new Promise(r => setTimeout(r, t));
  const q = (s) => document.querySelector(s);
  for (let step = 0; step < 400; step++) {
    if (q('.gm-modal')) return [step, window.__gmbubble && window.__gmbubble.state().shots, q('.gm-modal').innerText.split('\n').slice(0, 3).join(' ')];
    const h = window.__gmbubble;
    if (!h || h.state().busy || h.state().over) { await sl(60); continue; }
    h.shoot(h.best()); await sl(60);
  }
  return [-1, 'timeout', window.__gmbubble && window.__gmbubble.state()];
}"""
def index_with_game(route):
    html = open(ROOT + "/index.html", encoding="utf-8").read()
    if "games-bubble.js" not in html:
        html = html.replace('<script src="js/games.js"></script>', '<script src="js/games.js"></script><script src="js/games-bubble.js"></script>')
    route.fulfill(status=200, content_type="text/html; charset=utf-8", body=html)
try:
  with sync_playwright() as p:
      b = p.chromium.launch(); c = b.new_context(**p.devices["iPhone 13"], service_workers="block"); pg = c.new_page(); errs = []
      pg.on("pageerror", lambda e: errs.append(str(e) + " @ " + (e.stack or "")[:300]))
      pg.route(lambda u: u.split("?")[0].split("#")[0] in (U, U + "index.html"), index_with_game)
      pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','ru')"); pg.goto(U + "?h=1#/game"); pg.wait_for_timeout(1200)
      print(pg.inner_text("#view")[:90].replace("\n", " | "))
      pg.click(".gm-card", timeout=5000); pg.wait_for_timeout(800)
      print("state", pg.evaluate("window.__gmbubble.state()"))
      print("scroll", pg.evaluate("[document.documentElement.scrollHeight, innerHeight]"))
      # 실제 손가락으로 한 번 조준(점선)해서 찍어 보기
      box = pg.locator("#bbCv").bounding_box()
      pg.mouse.move(box["x"] + box["width"] * 0.25, box["y"] + box["height"] * 0.4); pg.mouse.down()
      pg.mouse.move(box["x"] + box["width"] * 0.15, box["y"] + box["height"] * 0.45)
      pg.screenshot(path=ROOT + "/tools/dev/out/game_ru.png")
      pg.mouse.up(); pg.wait_for_timeout(900)
      print("after manual shot", pg.evaluate("window.__gmbubble.state()"))
      for rnd in range(3):
          print("round", rnd, pg.evaluate(SOLVE))
          if rnd == 0: pg.screenshot(path=ROOT + "/tools/dev/out/game_ru_win.png")
          pg.click("#gNext"); pg.wait_for_timeout(600)
      pg.screenshot(path=ROOT + "/tools/dev/out/game_ru_lv4.png")
      print("saved", pg.evaluate(r"""() => { for (const k of Object.keys(localStorage)) { try { const v = JSON.parse(localStorage.getItem(k)); if (v && v.games && v.games.ru) return [k, v.games.ru]; } catch (e) {} } return null; }"""))
      print("ERRS", errs); b.close()
finally:
    srv.terminate()
