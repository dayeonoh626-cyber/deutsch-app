/* 🫧 단어 버블 슈터 · ru
   위쪽 벌집 판에 색 버블이 붙어 있고, 색마다 러시아어 단어 하나. 아래 발사대 버블(단어+뜻, 나올 때 읽어 줌)을
   끌어서 조준(벽 튕김 점선) → 놓으면 발사. 같은 색 3개 이상 붙으면 펑, 매달린 데 없는 버블은 뚝(보너스).
   몇 발마다 천장이 한 줄 내려오고, 버블이 빨간 선에 닿으면 끝. 판을 다 비우면 클리어. */
(function () {
  const K = window.GameKit;
  const $ = (s, r = document) => r.querySelector(s);
  const CSS = `
.bb-leg { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 6px; margin: 0 0 6px; }
.bb-leg span { display: inline-flex; align-items: center; gap: 4px; padding: 3px 9px; border-radius: 99px; background: var(--card); border: 1px solid var(--line); font-size: 12px; color: var(--muted); }
.bb-leg span i { width: 11px; height: 11px; border-radius: 50%; background: var(--c); flex: none; }
.bb-leg span b { color: var(--ink); font-size: 13px; }
.bb-leg span.done { opacity: .4; text-decoration: line-through; }
.bb-wrap { position: relative; flex: 1; min-height: 260px; }
.bb-wrap canvas { position: absolute; inset: 0; width: 100%; height: 100%; touch-action: none; border-radius: 18px; background: var(--card); border: 1px solid var(--line); box-sizing: border-box; }
.bb-dock { display: flex; gap: 10px; align-items: stretch; }
.bb-cur { flex: 1; min-width: 0; display: flex; align-items: center; gap: 12px; min-height: 58px; padding: 8px 14px; border-radius: 16px; border: 2px solid var(--c); background: var(--card); color: var(--ink); font: inherit; text-align: left; }
.bb-cur > i { width: 30px; height: 30px; border-radius: 50%; background: var(--c); flex: none; box-shadow: inset -4px -5px 0 rgba(0,0,0,.15); }
.bb-cur div { min-width: 0; } .bb-cur b { display: block; font-size: 20px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.bb-cur small { display: block; color: var(--muted); font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.bb-next { flex: none; width: 70px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; border-radius: 16px; border: 1px solid var(--line); background: var(--card); color: var(--muted); font: inherit; font-size: 11px; font-weight: 700; }
.bb-next i { width: 24px; height: 24px; border-radius: 50%; background: var(--c); box-shadow: inset -3px -4px 0 rgba(0,0,0,.15); }
.bb-dock.pop .bb-cur { animation: pop .3s; }
`;
  const COL = ["#E0524E", "#3F7BD9", "#3FA66B", "#E3A21A", "#8C6CF2", "#E0699B"];
  const meaning = (ko, n = 9) => { const k = String(ko).replace(/\(.*?\)/g, "").split(/[,·/;]/)[0].trim(); return k.length > n ? k.slice(0, n - 1) + "…" : k; };

  function run(ctx) {
    if (!document.getElementById("css-bubble")) { const s = document.createElement("style"); s.id = "css-bubble"; s.textContent = CSS; document.head.appendChild(s); }
    const { view, esc, Speech, addXP, S, save } = ctx;
    const { shuffle, levelPool, LVS, FX, buzz, topBar, bindTop, floatAt, modal } = K;
    const G = (S.games = S.games || {});
    const st = (G[ctx.L.code] = G[ctx.L.code] && G[ctx.L.code].v === 1 ? G[ctx.L.code] : { v: 1, lv: 1, best: {} });
    const all = ctx.ALL_WORDS.filter((w) => /^[а-яё]{2,12}$/.test(w.de));

    let lv, COLS, words, grid, ROWS, cur, next, shots, sinceDrop, every, ceilRows, score, combo, par, busy, over;
    let W = 0, H = 0, R = 0, RH = 0, dpr = 1, sx = 0, sy = 0, loseY = 0, labels = [];
    let aim = null, flying = null, fx = [], raf = 0, timers = [];
    let cv, g;

    /* ---- 판 만들기 ---- */
    function pickWords(n) {
      const maxLen = lv <= 2 ? 6 : lv <= 5 ? 8 : 12;
      const pool = levelPool(all, lv);
      const topI = Math.max(...pool.map((w) => LVS.indexOf(w.level)));
      let cand = pool.filter((w) => w.de.length <= maxLen && (lv < 4 || w.de.length >= 4));
      if (cand.length < n * 3) cand = pool;
      const hard = cand.filter((w) => LVS.indexOf(w.level) === topI);
      const src = lv >= 4 && hard.length >= n * 2 ? shuffle(hard).concat(shuffle(cand)) : shuffle(cand);
      const out = [], seen = new Set();
      for (const w of src) {
        const m = meaning(w.ko), p = w.de.slice(0, 3);
        if (seen.has(w.de) || seen.has("m" + m) || seen.has("p" + p)) continue;
        seen.add(w.de); seen.add("m" + m); seen.add("p" + p); out.push(w);
        if (out.length === n) break;
      }
      return out;
    }
    function build() {
      lv = st.lv; COLS = lv <= 3 ? 8 : 9;
      const nc = Math.min(6, 4 + Math.floor((lv - 1) / 3));
      words = pickWords(nc);
      const rows0 = Math.min(4 + Math.floor((lv - 1) / 2), 9);
      ROWS = 40; grid = Array.from({ length: ROWS }, () => new Array(COLS).fill(null));
      for (let r = 0; r < rows0; r++) for (let c = 0; c < COLS; c++) {
        const nb = nbrs(r, c).filter(([a, b]) => grid[a][b] != null && (a < r || b < c));
        grid[r][c] = nb.length && Math.random() < 0.55 ? grid[nb[0][0]][nb[0][1]] : (Math.random() * words.length) | 0;
      }
      // 색마다 최소 3개
      words.forEach((_, k) => { let n = count(k); while (n < 3) { const r = (Math.random() * rows0) | 0, c = (Math.random() * COLS) | 0; if (count(grid[r][c]) > 4) { grid[r][c] = k; n++; } } });
      shots = 0; sinceDrop = 0; ceilRows = 0; score = 0; combo = 0; busy = false; over = false; aim = null; flying = null; fx = [];
      every = Math.max(5, 10 - Math.floor(lv / 2));
      par = Math.ceil(cells().length / 3);
      cur = pick(); next = pick();
    }
    const count = (k) => grid.reduce((n, row) => n + row.filter((x) => x === k).length, 0);
    const cells = () => { const o = []; grid.forEach((row, r) => row.forEach((x, c) => x != null && o.push([r, c]))); return o; };
    const present = () => [...new Set(cells().map(([r, c]) => grid[r][c]))];
    const pick = () => { const p = present(); return p.length ? p[(Math.random() * p.length) | 0] : 0; };
    function nbrs(r, c) {
      const d = r % 2 ? [[0, -1], [0, 1], [-1, 0], [-1, 1], [1, 0], [1, 1]] : [[0, -1], [0, 1], [-1, -1], [-1, 0], [1, -1], [1, 0]];
      return d.map(([a, b]) => [r + a, c + b]).filter(([a, b]) => a >= 0 && a < ROWS && b >= 0 && b < COLS);
    }
    const cx = (r, c) => R + 2 * R * c + (r % 2 ? R : 0);
    const cy = (r) => ceilRows * RH + R + r * RH;

    /* ---- 화면 ---- */
    function draw() {
      view.innerHTML = `
        ${topBar("🫧", "단어 버블 슈터", lv, `<span class="gm-score" id="gScore">${score}</span>`)}
        <div class="gm-main">
          <p class="gm-sub center">끌어서 조준, 놓으면 발사! 같은 색 <b>3개</b>가 붙으면 펑</p>
          <div class="bb-leg" id="bbLeg"></div>
          <div class="bb-wrap" id="bbWrap"><canvas id="bbCv" aria-label="버블 판"></canvas></div>
        </div>
        <div class="gm-bottom">
          <div class="bb-dock" id="bbDock"></div>
          <div class="gm-boost"><span id="bbInfo"></span></div>
        </div>`;
      bindTop(view);
      cv = $("#bbCv", view); g = cv.getContext("2d");
      dock(); layout(); bindAim(); paint();
    }
    function layout() {
      const wr = $("#bbWrap", view); if (!wr) return;
      dpr = Math.min(3, window.devicePixelRatio || 1);
      W = wr.clientWidth; H = wr.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      R = W / (2 * COLS + 1); RH = R * Math.sqrt(3);
      sx = W / 2; sy = H - R * 1.6; loseY = sy - R * 1.9;
      labels = words.map((w) => label(w.de));
    }
    function label(s) {
      const maxW = 2 * R - 6;
      for (let fs = 13; fs >= 9; fs--) { g.font = `800 ${fs}px system-ui, sans-serif`; if (g.measureText(s).width <= maxW) return { t: s, fs }; }
      g.font = "800 10px system-ui, sans-serif";
      for (let n = s.length - 1; n >= 2; n--) { const t = s.slice(0, n) + "…"; if (g.measureText(t).width <= maxW) return { t, fs: 10 }; }
      return { t: s.slice(0, 2), fs: 10 };
    }
    function dock() {
      const left = present();
      $("#bbLeg", view).innerHTML = words.map((w, k) => `<span class="${left.includes(k) ? "" : "done"}" style="--c:${COL[k]}"><i></i><b lang="ru">${esc(w.de)}</b>${esc(meaning(w.ko, 6))}</span>`).join("");
      const w = words[cur], n = words[next];
      $("#bbDock", view).innerHTML = `<button class="bb-cur" id="bbCur" style="--c:${COL[cur]}" aria-label="다시 듣기"><i></i><div><b lang="ru">${esc(w.de)}</b><small>${esc(w.ko)}${w.py ? ` · ${esc(w.py)}` : ""}</small></div></button>
        <button class="bb-next" id="bbSwap" style="--c:${COL[next]}" aria-label="다음 버블과 바꾸기"><i></i>⇄ 바꾸기</button>`;
      $("#bbCur", view).onclick = () => Speech.speak(w.de);
      $("#bbSwap", view).onclick = () => { if (busy || over) return; [cur, next] = [next, cur]; FX.tap(); dock(); paint(); Speech.speak(words[cur].de); };
      const left2 = every - sinceDrop;
      $("#bbInfo", view).innerHTML = `발사 ${shots} · 천장 내려오기까지 <b style="color:var(--accent)">${left2}</b>발`;
      $("#gScore", view).textContent = score;
    }
    function load() { cur = next; next = pick(); if (!present().includes(cur)) cur = pick(); dock(); const d = $("#bbDock", view); if (d) { d.classList.remove("pop"); void d.offsetWidth; d.classList.add("pop"); } Speech.speak(words[cur].de); }

    /* ---- 그리기 ---- */
    function bubble(x, y, k, a = 1, s = 1, text = true) {
      g.globalAlpha = a;
      const rr = R * 0.94 * s;
      const gr = g.createRadialGradient(x - rr * 0.35, y - rr * 0.4, rr * 0.1, x, y, rr);
      gr.addColorStop(0, "rgba(255,255,255,.55)"); gr.addColorStop(0.35, COL[k]); gr.addColorStop(1, COL[k]);
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "rgba(0,0,0,.12)"; g.lineWidth = 1; g.stroke();
      if (text && labels[k]) {
        const L = labels[k];
        g.font = `800 ${L.fs * s}px system-ui, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
        g.lineWidth = 2.2; g.strokeStyle = "rgba(0,0,0,.3)"; g.strokeText(L.t, x, y + 1);
        g.fillStyle = "#fff"; g.fillText(L.t, x, y + 1);
      }
      g.globalAlpha = 1;
    }
    function paint() {
      if (!g) return;
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      if (ceilRows) {
        const h = ceilRows * RH;
        g.fillStyle = "#2B2D33"; g.fillRect(0, 0, W, h);
        g.strokeStyle = "rgba(255,255,255,.12)"; g.lineWidth = 6;
        for (let x = -h; x < W; x += 18) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + h, 0); g.stroke(); }
      }
      g.setLineDash([6, 6]); g.strokeStyle = "rgba(224,82,78,.55)"; g.lineWidth = 2;
      g.beginPath(); g.moveTo(0, loseY); g.lineTo(W, loseY); g.stroke(); g.setLineDash([]);
      grid.forEach((row, r) => row.forEach((k, c) => k != null && bubble(cx(r, c), cy(r), k)));
      if (aim && !busy && !over) {
        const t = trace(aim);
        g.fillStyle = COL[cur];
        let carry = 0;
        for (let i = 1; i < t.pts.length; i++) {
          const [ax, ay] = t.pts[i - 1], [bx, by] = t.pts[i], len = Math.hypot(bx - ax, by - ay);
          for (let d = carry; d < len; d += 14) { g.globalAlpha = 0.75; g.beginPath(); g.arc(ax + ((bx - ax) * d) / len, ay + ((by - ay) * d) / len, 2.6, 0, Math.PI * 2); g.fill(); }
          carry = (carry + 14 - (len % 14)) % 14;
        }
        g.globalAlpha = 1;
        if (t.cell) { const [r, c] = t.cell; g.globalAlpha = 0.35; g.strokeStyle = COL[cur]; g.lineWidth = 2.5; g.setLineDash([4, 4]); g.beginPath(); g.arc(cx(r, c), cy(r), R * 0.9, 0, Math.PI * 2); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
      }
      fx.forEach((f) => bubble(f.x, f.y, f.k, f.a, f.s, f.s < 1.3));
      if (flying) bubble(flying.x, flying.y, flying.k);
      // 발사대
      g.fillStyle = "rgba(127,127,127,.14)"; g.beginPath(); g.arc(sx, sy, R * 1.35, 0, Math.PI * 2); g.fill();
      if (!flying && !over) bubble(sx, sy, cur);
    }
    function need() { if (!raf) raf = requestAnimationFrame(frame); }
    let lastT = 0;
    function frame(t) {
      raf = 0;
      const dt = Math.min(40, lastT ? t - lastT : 16); lastT = t;
      if (flying) {
        flying.d += dt * 1.25;
        if (flying.d >= flying.total) { const f = flying; flying = null; land(f); }
        else { const p = along(flying.pts, flying.d); flying.x = p[0]; flying.y = p[1]; }
      }
      fx.forEach((f) => { f.t += dt; if (f.drop) { f.vy += dt * 0.0022; f.y += f.vy * dt; f.x += f.vx * dt; f.a = Math.max(0, 1 - f.t / 700); } else { f.s = 1 + f.t / 300; f.a = Math.max(0, 1 - f.t / 260); } });
      fx = fx.filter((f) => f.a > 0 && f.y < H + R);
      paint();
      if (flying || fx.length) need(); else lastT = 0;
    }
    function along(pts, d) {
      for (let i = 1; i < pts.length; i++) {
        const [ax, ay] = pts[i - 1], [bx, by] = pts[i], len = Math.hypot(bx - ax, by - ay);
        if (d <= len) return [ax + ((bx - ax) * d) / len, ay + ((by - ay) * d) / len];
        d -= len;
      }
      return pts[pts.length - 1];
    }

    /* ---- 궤적·붙이기 ---- */
    function hits(x, y) {
      const r0 = Math.round((y - cy(0)) / RH), lim = (2 * R * 0.86) ** 2;
      for (let r = Math.max(0, r0 - 1); r <= Math.min(ROWS - 1, r0 + 1); r++)
        for (let c = 0; c < COLS; c++) if (grid[r][c] != null && (cx(r, c) - x) ** 2 + (cy(r) - y) ** 2 < lim) return true;
      return false;
    }
    function snap(x, y) {
      const r0 = Math.round((y - cy(0)) / RH);
      let best = null, bd = Infinity;
      for (let r = Math.max(0, r0 - 1); r <= Math.min(ROWS - 1, Math.max(0, r0 + 1)); r++)
        for (let c = 0; c < COLS; c++) {
          if (grid[r][c] != null || (r > 0 && !nbrs(r, c).some(([a, b]) => grid[a][b] != null))) continue;
          const d = (cx(r, c) - x) ** 2 + (cy(r) - y) ** 2;
          if (d < bd) { bd = d; best = [r, c]; }
        }
      return best;
    }
    function trace(a) {
      let x = sx, y = sy, dx = Math.cos(a), dy = -Math.sin(a);
      const pts = [[x, y]], step = R / 4;
      for (let i = 0; i < 3000; i++) {
        x += dx * step; y += dy * step;
        if (x < R) { x = 2 * R - x; dx = -dx; pts.push([R, y]); }
        else if (x > W - R) { x = 2 * (W - R) - x; dx = -dx; pts.push([W - R, y]); }
        if (y <= cy(0) || hits(x, y)) break;
      }
      pts.push([x, y]);
      return { pts, cell: snap(x, y) };
    }
    const clampA = (a) => Math.max(0.07 * Math.PI, Math.min(0.93 * Math.PI, a));
    function bindAim() {
      const ang = (e) => { const b = cv.getBoundingClientRect(); const x = e.clientX - b.left, y = e.clientY - b.top; return clampA(Math.atan2(sy - y, x - sx)); };
      let down = false;
      cv.onpointerdown = (e) => { if (busy || over) return; down = true; cv.setPointerCapture(e.pointerId); aim = ang(e); paint(); };
      cv.onpointermove = (e) => { if (!down) return; aim = ang(e); paint(); };
      cv.onpointerup = (e) => { if (!down) return; down = false; const a = ang(e); aim = null; fire(a); };
      cv.onpointercancel = () => { down = false; aim = null; paint(); };
    }
    function fire(a) {
      if (busy || over) return;
      const t = trace(clampA(a));
      if (!t.cell) { paint(); return; }
      const [r, c] = t.cell; const pts = t.pts.slice(0, -1).concat([[cx(r, c), cy(r)]]);
      let total = 0; for (let i = 1; i < pts.length; i++) total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      busy = true; FX.tap();
      flying = { k: cur, pts, total, d: 0, x: sx, y: sy, cell: t.cell };
      need();
    }
    function group(r, c) {
      const k = grid[r][c], seen = new Set([r + "," + c]), q = [[r, c]];
      while (q.length) { const [a, b] = q.pop(); nbrs(a, b).forEach(([x, y]) => { const id = x + "," + y; if (!seen.has(id) && grid[x][y] === k) { seen.add(id); q.push([x, y]); } }); }
      return [...seen].map((s) => s.split(",").map(Number));
    }
    function floating() {
      const seen = new Set(), q = [];
      grid[0].forEach((k, c) => { if (k != null) { seen.add("0," + c); q.push([0, c]); } });
      while (q.length) { const [a, b] = q.pop(); nbrs(a, b).forEach(([x, y]) => { const id = x + "," + y; if (!seen.has(id) && grid[x][y] != null) { seen.add(id); q.push([x, y]); } }); }
      return cells().filter(([r, c]) => !seen.has(r + "," + c));
    }
    function land(f) {
      const [r, c] = f.cell; grid[r][c] = f.k; shots++; sinceDrop++;
      const grp = group(r, c);
      let popped = 0, dropped = 0;
      if (grp.length >= 3) {
        grp.forEach(([a, b]) => { fx.push({ x: cx(a, b), y: cy(a), k: grid[a][b], t: 0, a: 1, s: 1 }); grid[a][b] = null; });
        const fl = floating();
        fl.forEach(([a, b]) => { fx.push({ x: cx(a, b), y: cy(a), k: grid[a][b], t: 0, a: 1, s: 1, drop: true, vy: -0.05 - Math.random() * 0.1, vx: (Math.random() - 0.5) * 0.12 }); grid[a][b] = null; });
        popped = grp.length; dropped = fl.length;
        combo++;
        const pts = (popped * 10 + dropped * 20) * combo; score += pts;
        FX.good(combo); buzz(dropped ? [20, 30, 20] : 20);
        const b = cv.getBoundingClientRect(), w = words[f.k];
        floatAt({ getBoundingClientRect: () => ({ left: b.left + cx(r, c), top: b.top + cy(r), width: 0, height: 0 }) },
          `<b lang="ru">${esc(w.de)}</b> ${esc(meaning(w.ko, 6))} +${pts}${combo > 1 ? ` <small>콤보 ×${combo}</small>` : ""}${dropped ? ` <small>뚝 ${dropped}</small>` : ""}`, combo > 2 ? "hot" : "");
      } else combo = 0;
      need();
      if (!cells().length) { busy = false; over = true; paint(); dock(); return later(() => finish(true), 650); }
      if (sinceDrop >= every) { sinceDrop = 0; ceilRows++; FX.pour(); buzz(40); }
      const low = cells().reduce((m, [a]) => Math.max(m, a), 0);
      if (cy(low) + R * 0.8 > loseY) { over = true; busy = false; paint(); return later(() => finish(false), 500); }
      busy = false; load(); paint();
    }
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));

    /* ---- 끝 ---- */
    function finish(win) {
      const stars = win ? (shots <= par ? 3 : shots <= par * 1.5 ? 2 : 1) : 0;
      if (win) { st.best[lv] = Math.max(st.best[lv] || 0, stars); st.lv = lv + 1; st.hi = Math.max(st.hi || 0, score); addXP(5); }
      save();
      const list = words.map((w, k) => `<span><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${COL[k]};margin-right:4px"></i><b lang="ru">${esc(w.de)}</b> <small>${esc(meaning(w.ko, 12))}</small></span>`).join("");
      modal({ win, stars, title: win ? `Lv.${lv} 클리어!` : "버블이 빨간 선에 닿았어요", sub: win ? `발사 ${shots}번 (목표 ${par}) · 점수 ${score}` : "많이 붙어 있는 색부터 노려 보세요", body: `<div class="gm-words">${list}</div>`, next: win ? "다음 단계 →" : "다시 하기", onNext: () => { build(); draw(); Speech.speak(words[cur].de); } });
    }

    /* ---- 테스트용: 가장 많이 터지는 각도 ---- */
    function bestAngle() {
      let best = Math.PI / 2, bs = -Infinity;
      for (let a = 0.08 * Math.PI; a <= 0.92 * Math.PI; a += 0.004 * Math.PI) {
        const t = trace(a); if (!t.cell) continue;
        const [r, c] = t.cell; grid[r][c] = cur;
        const n = group(r, c).length;
        let s = n >= 3 ? 1000 + n : n * 10;
        if (n >= 3) { const grp = group(r, c); const keep = grp.map(([x, y]) => grid[x][y]); grp.forEach(([x, y]) => (grid[x][y] = null)); s += floating().length * 2; grp.forEach(([x, y], i) => (grid[x][y] = keep[i])); }
        grid[r][c] = null; s -= r * 0.5;
        if (s > bs) { bs = s; best = a; }
      }
      return best;
    }
    window.__gmbubble = { best: bestAngle, shoot: fire, state: () => ({ lv, busy, over, left: cells().length, shots, ceilRows, words: words.map((w) => w.de) }) };

    const onResize = () => { if (!cv || !cv.isConnected) return; layout(); paint(); };
    window.addEventListener("resize", onResize);
    ctx.onCleanup(() => { window.removeEventListener("resize", onResize); if (raf) cancelAnimationFrame(raf); raf = 0; timers.forEach(clearTimeout); delete window.__gmbubble; });

    build(); draw(); Speech.speak(words[cur].de);
  }

  window.GAME_EXT = window.GAME_EXT || {};
  window.GAME_EXT.ru = { meta: { id: "bubble", emoji: "🫧", name: "단어 버블 슈터", desc: "같은 색 단어 버블 3개를 붙여 펑! 판을 비워요" }, run };
})();
