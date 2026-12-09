# 일본어 🔗 가나 잇기: PYTHONIOENCODING=utf-8 python tools/dev/gametest_ja.py
# 화면의 점 색으로 짝을 찾고, 백트래킹으로 풀어서 손가락(마우스)으로 그려요.
import subprocess, sys, time, json
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8776"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8776/"
READ = r"""() => { const B = document.getElementById('flB'); const n = +getComputedStyle(B).getPropertyValue('--n');
  const cells = [...B.querySelectorAll('.fl-cell')].map(c => { const d = c.querySelector('.fl-dot'); return d ? d.style.getPropertyValue('--dc') : null; });
  const r = B.getBoundingClientRect(); return { n, cells, x: r.left, y: r.top, w: r.width }; }"""
def solve(n, cells):
    # 같은 색 점 두 개씩: 모든 칸을 채우는 경로 묶음을 백트래킹으로 찾아요(작은 판이라 충분히 빨라요)
    pairs = {}
    for i, c in enumerate(cells):
        if c: pairs.setdefault(c, []).append(i)
    order = list(pairs.values()); grid = [-1] * (n * n)
    for k, (a, b) in enumerate(order): grid[a] = k; grid[b] = k
    def nb(c):
        x, y = c % n, c // n
        return [c + d for d, ok in ((-1, x > 0), (1, x < n - 1), (-n, y > 0), (n, y < n - 1)) if ok]
    paths = []
    def go(k, path):
        if k == len(order): return -1 not in grid
        for m in nb(path[-1]):
            if m == order[k][1]:
                paths.append(path + [m])
                if go(k + 1, [order[k + 1][0]] if k + 1 < len(order) else None): return True
                paths.pop()
            elif grid[m] == -1:
                grid[m] = k
                if go(k, path + [m]): return True
                grid[m] = -1
        return False
    return paths if go(0, [order[0][0]]) else None
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','ja')"); pg.goto(U + "?j=1#/game"); pg.wait_for_timeout(1500)
    print(pg.inner_text("#view")[:80].replace("\n", " | "))
    pg.click(".gm-card"); pg.wait_for_timeout(800)
    pg.screenshot(path=ROOT + "/tools/dev/out/game_ja.png")
    for rnd in range(2):
        s = pg.evaluate(READ); sol = solve(s["n"], s["cells"])
        print("round", rnd, "n", s["n"], "pairs", len(sol) if sol else None)
        cw = s["w"] / s["n"]
        for path in sol:
            pts = [(s["x"] + (c % s["n"] + .5) * cw, s["y"] + (c // s["n"] + .5) * cw) for c in path]
            pg.mouse.move(*pts[0]); pg.mouse.down()
            for q in pts[1:]: pg.mouse.move(*q, steps=3)
            pg.mouse.up(); pg.wait_for_timeout(150)
        pg.wait_for_timeout(500)
        if rnd == 0: pg.screenshot(path=ROOT + "/tools/dev/out/game_ja_win.png")
        print("modal:", pg.inner_text(".gm-modal")[:60].replace("\n", " ") if pg.query_selector(".gm-modal") else "NONE")
        if pg.query_selector("#gNext"): pg.click("#gNext"); pg.wait_for_timeout(600)
    print("ERRS", errs); b.close()
srv.terminate()
