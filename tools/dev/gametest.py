# 미니게임: PYTHONIOENCODING=utf-8 python tools/dev/gametest.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8773"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8773/"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "#/"); pg.wait_for_timeout(1200)
    print("home link:", pg.evaluate("!!document.querySelector('.gm-home')"))
    pg.goto(U + "#/game"); pg.wait_for_timeout(500); print(pg.inner_text("#view")[:80].replace("\n", " | "))
    pg.goto(U + "#/game/sort"); pg.wait_for_timeout(700)
    pg.screenshot(path=ROOT + "/tools/dev/out/game_ws.png")
    # 자동으로 풀기: 가능한 이동을 찾아 반복
    solved = pg.evaluate(r"""async () => {
      // 너비 우선 탐색으로 최단 풀이를 찾고(한 번에 한 단어씩), 그대로 눌러요
      const sleep = (t) => new Promise(r => setTimeout(r, t));
      const ts = [...document.querySelectorAll('.ws-tube')];
      const cap = +getComputedStyle(document.querySelector('.ws-board')).getPropertyValue('--cap');
      const start = ts.map(t => [...t.querySelectorAll('.ws-layer')].map(l => getComputedStyle(l).backgroundColor));
      const key = (s) => s.map(a => a.join(',')).join('|');
      const done = (s) => s.every(a => !a.length || (a.length === cap && a.every(x => x === a[0])));
      const seen = new Map([[key(start), null]]); let q = [start], goal = null;
      while (q.length && !goal) {
        const nq = [];
        for (const s of q) {
          for (let i = 0; i < s.length && !goal; i++) {
            const a = s[i]; if (!a.length || (a.length === cap && a.every(x => x === a[0]))) continue;
            for (let j = 0; j < s.length; j++) {
              if (i === j) continue; const b = s[j];
              if (b.length >= cap || (b.length && b[b.length - 1] !== a[a.length - 1])) continue;
              const n = s.map(x => x.slice()); n[j].push(n[i].pop());
              const k = key(n); if (seen.has(k)) continue;
              seen.set(k, [key(s), i, j]); if (done(n)) { goal = k; break; } nq.push(n);
            }
          }
          if (goal) break;
        }
        q = nq;
        if (seen.size > 400000) return -2;
      }
      if (!goal) return -1;
      const mv = []; for (let k = goal; seen.get(k); k = seen.get(k)[0]) mv.unshift(seen.get(k).slice(1));
      for (const [i, j] of mv) {
        document.querySelectorAll('.ws-tube')[i].click(); await sleep(30);
        document.querySelectorAll('.ws-tube')[j].click(); await sleep(60);
      }
      await sleep(600);
      return document.querySelector('.gm-modal') ? mv.length : -3;
    }""")
    print("solved in", solved)
    pg.wait_for_timeout(600); pg.screenshot(path=ROOT + "/tools/dev/out/game_win.png", full_page=True)
    print("ERRS", errs); b.close()
srv.terminate()
