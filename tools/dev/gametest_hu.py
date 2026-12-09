# 헝가리어 🛒 진열대 정리: PYTHONIOENCODING=utf-8 python tools/dev/gametest_hu.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8775"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8775/"
SOLVE = r"""async () => {
  const sl = (t) => new Promise(r => setTimeout(r, t));
  const q = (s) => document.querySelector(s);
  for (let step = 0; step < 300; step++) {
    if (q('.gm-modal')) return [step, q('.gm-modal').innerText.split('\n').slice(0, 3).join(' ')];
    const sh = [...document.querySelectorAll('.sh-shelf')].map((s) => [...s.querySelectorAll('.sh-row > button')].map((b) => b.dataset.g || null));
    const cnt = {}; sh.flat().forEach((g) => g && (cnt[g] = (cnt[g] || 0) + 1));
    const g = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
    if (!g) { await sl(300); continue; }
    const T = sh.map((r, i) => [r.filter((x) => x === g).length, i]).sort((a, b) => b[0] - a[0])[0][1];
    const empt = (not) => { for (let i = 0; i < sh.length; i++) if (i !== not) for (let k = 0; k < 3; k++) if (!sh[i][k]) return [i, k]; return null; };
    let mv = null;
    const bad = sh[T].findIndex((x) => x && x !== g);
    if (bad >= 0) { const e = empt(T); if (e) mv = [[T, bad], e]; }
    if (!mv) {
      const hole = sh[T].findIndex((x) => !x);
      let src = null; for (let i = 0; i < sh.length && !src; i++) if (i !== T) { const k = sh[i].indexOf(g); if (k >= 0) src = [i, k]; }
      if (hole >= 0 && src) mv = [src, [T, hole]];
    }
    if (!mv) { const m = q('#gMix'); if (m && !m.disabled) { m.click(); await sl(300); continue; } return [step, 'stuck']; }
    q(`.sh-item[data-s="${mv[0][0]}"][data-k="${mv[0][1]}"]`).click(); await sl(30);
    q(`.sh-slot[data-s="${mv[1][0]}"][data-k="${mv[1][1]}"]`).click(); await sl(650);
  }
  return [-1, 'timeout'];
}"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "#/"); pg.evaluate("localStorage.setItem('mallang-lang','hu')"); pg.goto(U + "?h=1#/game"); pg.wait_for_timeout(1200)
    print(pg.inner_text("#view")[:90].replace("\n", " | "))
    pg.click(".gm-card"); pg.wait_for_timeout(800)
    pg.screenshot(path=ROOT + "/tools/dev/out/game_hu.png")
    for rnd in range(3):
        print("round", rnd, pg.evaluate(SOLVE))
        if rnd == 0: pg.screenshot(path=ROOT + "/tools/dev/out/game_hu_win.png")
        pg.click("#gNext"); pg.wait_for_timeout(600)
    pg.screenshot(path=ROOT + "/tools/dev/out/game_hu_lv4.png")
    print("ERRS", errs); b.close()
srv.terminate()
