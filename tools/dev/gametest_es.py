# 스페인어 🍭 단어 매치3: PYTHONIOENCODING=utf-8 python tools/dev/gametest_es.py
# 첫 수는 톡-톡(마우스), 둘째 수는 밀기, 그다음은 디버그 고리(window.__gmmatch3)로 '목표 단어를 가장 많이 맞추는 수'를 골라 풀어요.
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
PORT = 8797  # 브리프의 8777은 다른 프로젝트 서버가 쓰고 있어서 비켜요
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT)], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
import json
JSON_EQ = lambda a, b: json.loads(a) == b
U = f"http://localhost:{PORT}/"

def inject(route):
    # index.html에 아직 없으면 games.js 바로 뒤에 games-match3.js를 끼워 넣어요
    r = route.fetch(); body = r.text()
    if "games-match3.js" not in body:
        body = body.replace('<script src="js/games.js"></script>', '<script src="js/games.js"></script><script src="js/games-match3.js"></script>')
    route.fulfill(response=r, body=body)

WAIT = r"""async () => { const sl = (t) => new Promise(r => setTimeout(r, t));
  for (let i = 0; i < 100; i++) { const s = window.__gmmatch3.state(); if (!s.busy || document.querySelector('.gm-modal')) return s; await sl(100); } return window.__gmmatch3.state(); }"""
TILE = r"""([r, c]) => { const el = document.querySelector(`#m3B .m3-t[data-r="${r}"][data-c="${c}"]`); const b = el.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }"""
SOLVE = r"""async () => {
  const sl = (t) => new Promise(r => setTimeout(r, t));
  const H = window.__gmmatch3;
  for (let step = 0; step < 400; step++) {
    const m = document.querySelector('.gm-modal');
    if (m) { const s = H.state(); return [step, s.movesLeft + '/' + s.moves0, m.innerText.split('\n').slice(0, 4).join(' | ')]; }
    if (H.state().busy) { await sl(120); continue; }
    const mv = H.best(); if (!mv) { await sl(200); continue; }
    H.swap(mv[0], mv[1]); await sl(150);
  }
  return [-1, 'timeout'];
}"""
BAD = r"""() => { const H = window.__gmmatch3, s = H.state(), m = s.kinds, N = s.N;
  const line = (r, c) => { const k = m[r][c]; let h = 1, v = 1; for (let x = c - 1; x >= 0 && m[r][x] === k; x--) h++; for (let x = c + 1; x < N && m[r][x] === k; x++) h++; for (let y = r - 1; y >= 0 && m[y][c] === k; y--) v++; for (let y = r + 1; y < N && m[y][c] === k; y++) v++; return h >= 3 || v >= 3; };
  for (let r = 0; r < N; r++) for (let c = 0; c < N - 1; c++) { [m[r][c], m[r][c + 1]] = [m[r][c + 1], m[r][c]]; const ok = line(r, c) || line(r, c + 1); [m[r][c], m[r][c + 1]] = [m[r][c + 1], m[r][c]]; if (!ok && m[r][c] !== m[r][c + 1]) { const before = s.movesLeft; H.swap([r, c], [r, c + 1]); return [before, JSON.stringify(m)]; } } }"""

try:
  with sync_playwright() as p:
      b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"], service_workers="block"); errs = []
      pg.on("pageerror", lambda e: errs.append(str(e)))
      pg.route(lambda u: u.split("#")[0] in (U, U + "?h=1", U + "index.html"), inject)
      pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','es')"); pg.goto(U + "?h=1#/game"); pg.wait_for_timeout(1200)
      print(pg.inner_text("#view")[:110].replace("\n", " | "))
      pg.goto(U + "?h=1#/game/match3"); pg.wait_for_timeout(900)
      s = pg.evaluate("window.__gmmatch3.state()"); print("start", s)
      print("fits", pg.evaluate("[document.documentElement.scrollHeight, innerHeight]"))
      # 1) 톡-톡으로 한 수
      mv = pg.evaluate("window.__gmmatch3.best()")
      for cell in mv:
          x, y = pg.evaluate(TILE, cell); pg.mouse.click(x, y); pg.wait_for_timeout(120)
      s2 = pg.evaluate(WAIT); print("tap-tap move ->", s["movesLeft"], "->", s2["movesLeft"], "got", s2["got"])
      pg.screenshot(path=ROOT + "/tools/dev/out/game_es.png")
      # 2) 밀기로 한 수
      mv = pg.evaluate("window.__gmmatch3.best()")
      (x0, y0), (x1, y1) = pg.evaluate(TILE, mv[0]), pg.evaluate(TILE, mv[1])
      pg.mouse.move(x0, y0); pg.mouse.down(); pg.mouse.move((x0 + x1) / 2, (y0 + y1) / 2, steps=3); pg.mouse.move(x1, y1, steps=3); pg.mouse.up()
      s3 = pg.evaluate(WAIT); print("swipe move ->", s2["movesLeft"], "->", s3["movesLeft"])
      # 3) 안 되는 수는 되돌아가고 이동 횟수가 그대로
      BAD = r"""() => { const H = window.__gmmatch3, s = H.state(), m = s.kinds, N = s.N;
        const line = (r, c) => { const k = m[r][c]; let h = 1, v = 1; for (let x = c - 1; x >= 0 && m[r][x] === k; x--) h++; for (let x = c + 1; x < N && m[r][x] === k; x++) h++; for (let y = r - 1; y >= 0 && m[y][c] === k; y--) v++; for (let y = r + 1; y < N && m[y][c] === k; y++) v++; return h >= 3 || v >= 3; };
        for (let r = 0; r < N; r++) for (let c = 0; c < N - 1; c++) { [m[r][c], m[r][c + 1]] = [m[r][c + 1], m[r][c]]; const ok = line(r, c) || line(r, c + 1); [m[r][c], m[r][c + 1]] = [m[r][c + 1], m[r][c]]; if (!ok && m[r][c] !== m[r][c + 1]) { const before = s.movesLeft; H.swap([r, c], [r, c + 1]); return [before, JSON.stringify(m)]; } } }"""
      before, k0 = pg.evaluate(BAD); s4 = pg.evaluate(WAIT)
      print("invalid swap: moves", before, "->", s4["movesLeft"], "board restored", JSON_EQ(k0, s4["kinds"]))
      for rnd in range(6):
          print("round", rnd, pg.evaluate(SOLVE))
          if rnd == 0: pg.screenshot(path=ROOT + "/tools/dev/out/game_es_win.png")
          pg.click("#gNext"); pg.wait_for_timeout(700)
      print("state", pg.evaluate("window.__gmmatch3.state()"))
      pg.screenshot(path=ROOT + "/tools/dev/out/game_es_lv5.png")
      print("saved", pg.evaluate("Object.keys(localStorage).map(k => { try { const g = JSON.parse(localStorage[k]).games; return g && g.es; } catch (e) {} }).filter(Boolean)"))
      print("ERRS", errs); b.close()
finally:
  srv.terminate()
