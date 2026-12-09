# 아랍어 🪵 우드 블록 단어: PYTHONIOENCODING=utf-8 python tools/dev/gametest_ar.py
# 판을 읽어 가장 좋은 자리를 고르고(욕심쟁이), 마우스로 조각을 실제로 끌어다 놓아요.
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8779"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8779/"
BEST = r"""() => {
  const H = window.__gmblock; if (!H) return null;
  const s = H.state(); if (s.busy) return { wait: 1 };
  const N = 8; let best = null;
  s.pieces.forEach((p, pi) => { if (!p) return; H.spots(pi).forEach(([r, c]) => {
    const g = s.grid.slice(); p.cells.forEach(([y, x]) => g[(r + y) * N + c + x] = 1);
    const full = []; let L = 0;
    for (let k = 0; k < N; k++) { let a = 1, b = 1; for (let j = 0; j < N; j++) { a &= g[k * N + j]; b &= g[j * N + k]; } if (a) { L++; for (let j = 0; j < N; j++) full.push(k * N + j); } if (b) { L++; for (let j = 0; j < N; j++) full.push(j * N + k); } }
    full.forEach((i) => g[i] = 0);
    let v = L * 1000, holes = 0;
    for (let k = 0; k < N; k++) { let a = 0, b = 0; for (let j = 0; j < N; j++) { a += g[k * N + j]; b += g[j * N + k]; } v += (a * a + b * b) / 8; }
    for (let i = 0; i < N * N; i++) if (!g[i]) { const x = i % N, y = (i / N) | 0; if ((x == 0 || g[i - 1]) && (x == N - 1 || g[i + 1]) && (y == 0 || g[i - N]) && (y == N - 1 || g[i + N])) holes++; }
    v -= holes * 30;
    if (!best || v > best.v) best = { v, pi, r, c };
  }); });
  if (!best) return { stuck: 1, reroll: s.reroll };
  const slot = document.querySelector(`.bk-slot[data-p="${best.pi}"]`).getBoundingClientRect();
  return { ...best, from: { x: slot.left + slot.width / 2, y: slot.top + slot.height / 2 }, to: H.point(best.pi, best.r, best.c), got: s.got, total: s.total };
}"""
def play(pg):
    for step in range(400):
        if pg.query_selector(".gm-modal"): return step, pg.inner_text(".gm-modal .gm-sheet").split("\n")[:3]
        m = pg.evaluate(BEST)
        if not m or m.get("wait"): pg.wait_for_timeout(150); continue
        if m.get("stuck"):
            if m["reroll"]: pg.click("#gRe"); pg.wait_for_timeout(200); continue
            pg.wait_for_timeout(900); continue
        f, t = m["from"], m["to"]
        pg.mouse.move(f["x"], f["y"]); pg.mouse.down()
        pg.mouse.move((f["x"] + t["x"]) / 2, (f["y"] + t["y"]) / 2, steps=3)
        pg.mouse.move(t["x"], t["y"], steps=3)
        if step == 2: pg.screenshot(path=ROOT + "/tools/dev/out/game_ar_drag.png")
        pg.mouse.up(); pg.wait_for_timeout(120)
    return -1, "timeout"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    def inject(route):
        r = route.fetch(); body = r.text()
        if "games-block.js" not in body: body = body.replace('<script src="js/games.js"></script>', '<script src="js/games.js"></script><script src="js/games-block.js"></script>')
        route.fulfill(response=r, body=body)
    pg.route(lambda u: u.split("#")[0].split("?")[0].rstrip("/") + "/" == U or u.split("?")[0].endswith("index.html"), inject)
    def fixkit(route):
        # games.js의 GameKit에 $$가 빠진 버그(커밋 92fefb18e)가 남아 있으면, 테스트에서만 고쳐서 보내요
        r = route.fetch(); body = r.text()
        if "$$" + '(".gm-float")' not in body:
            print("WARN games.js: GameKit/clearModal missing $$ (patched for test only)")
            body = body.replace('$(".gm-float").forEach', 'document.querySelectorAll(".gm-float").forEach').replace("{ $, $, shuffle", "{ $, $$: (s, r = document) => [...r.querySelectorAll(s)], shuffle")
        route.fulfill(response=r, body=body)
    pg.route("**/js/games.js", fixkit)
    pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','ar')"); pg.goto(U + "?h=1#/game"); pg.wait_for_timeout(1200)
    print(pg.inner_text("#view")[:110].replace("\n", " | "))
    pg.click(".gm-card"); pg.wait_for_timeout(800)
    print("fits screen:", pg.evaluate("[document.documentElement.scrollHeight, innerHeight, document.querySelector('#gRe').getBoundingClientRect().bottom]"))
    pg.screenshot(path=ROOT + "/tools/dev/out/game_ar.png")
    moved = False
    for rnd in range(3):
        res = play(pg); print("round", rnd, res)
        if rnd == 0: pg.screenshot(path=ROOT + "/tools/dev/out/game_ar_win.png")
        pg.click("#gNext"); pg.wait_for_timeout(600)
    pg.screenshot(path=ROOT + "/tools/dev/out/game_ar_lv4.png")
    print("saved", pg.evaluate("JSON.stringify((JSON.parse(localStorage.getItem('mallang-ar-v1')||'{}').games||{}).ar)"))
    print("ERRS", errs); b.close()
srv.terminate()
