/* 🍭 단어 매치3 · es
   색 하나 = 이번 단계의 스페인어 단어 하나. 이웃한 블록 두 개를 바꿔(톡-톡 또는 밀기) 같은 색 3개 이상을 한 줄로 맞추면 펑!
   아래 목표 칸(단어 + 뜻)마다 N개씩 모으면 클리어. 이동 횟수 제한, 연쇄 = 콤보. 둘 수 있는 수가 없으면 자동으로 섞어요. */
(function () {
  const K = window.GameKit;
  const $ = (s, r = document) => r.querySelector(s);
  const COLORS = ["#FF5C8A", "#FFB627", "#3AA0FF", "#3FC46A", "#A070FF", "#FF7A3D"];
  const CSS = `
.m3-info { display: flex; align-items: center; gap: 8px; margin: 2px 2px 8px; min-height: 34px; }
.m3-mv { flex: none; padding: 5px 12px; border-radius: 99px; background: var(--accent-soft); color: var(--accent); font-weight: 800; font-size: 14px; }
.m3-mv b { font-size: 17px; font-variant-numeric: tabular-nums; }
.m3-mv.low { background: #D9534F; color: #fff; animation: m3pulse 1s infinite; }
.m3-say { flex: 1; text-align: right; color: var(--muted); font-size: 13px; line-height: 1.3; overflow: hidden; }
.m3-say b { color: var(--ink); font-size: 16px; }
.m3-board { width: min(100%, 52dvh); aspect-ratio: 1; margin: 0 auto; padding: 5px; border-radius: 20px; background: #24252C; box-shadow: inset 0 2px 8px rgba(0,0,0,.4); }
.m3-in { position: relative; width: 100%; height: 100%; overflow: hidden; border-radius: 15px; touch-action: none; container-type: inline-size; user-select: none; -webkit-user-select: none; }
.m3-t { position: absolute; left: 0; top: 0; width: calc(100% / var(--n)); height: calc(100% / var(--n)); transform: translate(calc(var(--x) * 100%), calc(var(--y) * 100%)); transition: transform var(--d, .16s) cubic-bezier(.45,.05,.6,1.25); }
.m3-t span { position: absolute; inset: 2px; display: grid; place-items: center; border-radius: 24%; background: radial-gradient(circle at 30% 22%, rgba(255,255,255,.6), rgba(255,255,255,0) 46%), var(--bc); box-shadow: inset 0 -3px 0 rgba(0,0,0,.18), 0 2px 3px rgba(0,0,0,.3); color: #fff; font-weight: 800; font-size: calc(var(--f) * 100cqw / var(--n)); letter-spacing: -.02em; text-shadow: 0 1px 1px rgba(0,0,0,.35); white-space: nowrap; overflow: hidden; transition: transform .2s, opacity .2s, box-shadow .15s; }
.m3-t.c1 span { color: #5A3A00; text-shadow: 0 1px 0 rgba(255,255,255,.4); }
${COLORS.map((c, i) => `.c${i} { --bc: ${c}; }`).join(" ")}
.m3-t.sel span { transform: scale(1.12); box-shadow: 0 0 0 3px #fff, 0 0 0 6px var(--bc); z-index: 2; }
.m3-t.pop span { transform: scale(1.45) rotate(8deg); opacity: 0; transition: transform .22s ease-out, opacity .22s ease-out; }
.m3-t.no span { animation: m3no .32s; }
.m3-t.hint span { animation: m3hint .9s ease-in-out infinite; }
.m3-t.mix span { animation: m3mix .4s; }
.m3-goals { display: grid; grid-template-columns: repeat(var(--gc), 1fr); gap: 6px; }
.m3-goal { position: relative; display: flex; align-items: center; gap: 6px; min-height: 46px; padding: 5px 7px 7px; border-radius: 13px; background: var(--card); border: 1px solid var(--line); overflow: hidden; }
.m3-goal > i { flex: none; width: 16px; height: 16px; border-radius: 5px; background: var(--bc); box-shadow: inset 0 -2px 0 rgba(0,0,0,.18); }
.m3-goal > div { flex: 1; min-width: 0; line-height: 1.15; }
.m3-goal b { display: block; font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.m3-goal small { display: block; color: var(--muted); font-size: 11.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.m3-goal em { flex: none; font-style: normal; font-weight: 800; font-size: 13px; font-variant-numeric: tabular-nums; }
.m3-goal::after { content: ""; position: absolute; left: 0; bottom: 0; height: 4px; width: var(--p); background: var(--bc); transition: width .3s; }
.m3-goal.done { background: var(--bg); }
.m3-goals.g3 .m3-goal { display: block; padding: 5px 8px 8px 9px; border-left: 4px solid var(--bc); }
.m3-goals.g3 .m3-goal > i { display: none; }
.m3-goals.g3 .m3-goal b { font-size: 12.5px; letter-spacing: -.02em; }
.m3-goals.g3 .m3-goal small { padding-right: 34px; }
.m3-goals.g3 .m3-goal em { position: absolute; right: 7px; bottom: 7px; font-size: 12px; }
.m3-goal.done em { color: #3FA66B; }
.m3-goal.bump { animation: m3bump .3s; }
.gm-float.m3-mean { font-size: 20px; color: var(--ink); margin-top: -34px; }
.gm-float.m3-mean small { color: var(--muted); font-size: 14px; }
@keyframes m3no { 0%,100% { transform: none; } 25% { transform: translateX(-4px); } 75% { transform: translateX(4px); } }
@keyframes m3hint { 0%,100% { transform: scale(1); } 50% { transform: scale(1.12); box-shadow: 0 0 0 3px #fff; } }
@keyframes m3mix { 0% { transform: scale(.3) rotate(-30deg); opacity: .2; } 100% { transform: none; opacity: 1; } }
@keyframes m3bump { 50% { transform: scale(1.06); } }
@keyframes m3pulse { 50% { opacity: .7; } }`;

  const ART = /^(el|la|los|las|un|una)\s+/i;
  const meaning = (ko) => { const k = String(ko).replace(/\(.*?\)/g, "").split(/[,·/;]/)[0].trim(); return k.length > 7 ? k.slice(0, 6) + "…" : k; };

  function run(ctx) {
    const { view, esc, Speech, addXP, S, save } = ctx;
    if (!document.getElementById("css-match3")) { const s = document.createElement("style"); s.id = "css-match3"; s.textContent = CSS; document.head.appendChild(s); }
    const G = (S.games = S.games || {});
    const st = (G[ctx.L.code] = G[ctx.L.code] && G[ctx.L.code].v === 1 ? G[ctx.L.code] : { v: 1, lv: 1, best: {} });

    // 블록에 들어갈 짧은 단어(관사는 떼고, 한 단어, 8글자 이하)
    const all = [];
    for (const w of ctx.ALL_WORDS) {
      const li = K.LVS.indexOf(w.level);
      if (li < 0) continue;
      const disp = String(w.de).replace(ART, "").trim();
      if (!/^[a-záéíóúüñ]{2,8}$/i.test(disp)) continue;
      const m = meaning(w.ko);
      if (m) all.push({ w, disp, m, li });
    }

    let lv, N, NK, words, need, got, said, movesLeft, moves0, grid, els, sel, busy, score, combo, maxCombo, hints, uid = 0, hintT = null, drag = null;
    const timers = new Set();
    let dead = false;
    const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); if (!dead) fn(); }, ms); timers.add(t); return t; };
    ctx.onCleanup(() => { dead = true; timers.forEach(clearTimeout); timers.clear(); if (window.__gmmatch3 === hook) delete window.__gmmatch3; });

    function pickWords() {
      const maxLen = lv <= 3 ? 7 : 8;
      const top = Math.min(K.LVS.length - 1, Math.floor((lv - 1) / 3));
      const pool = all.filter((x) => x.disp.length <= maxLen && x.li <= top);
      const hard = pool.filter((x) => x.li === top);
      const src = K.shuffle(hard.length >= NK * 3 ? hard : pool);
      const seen = new Set(), out = [];
      for (const x of src) {
        const a = x.disp.toLowerCase();
        if (seen.has(a) || seen.has(x.m)) continue;
        seen.add(a); seen.add(x.m); out.push(x);
        if (out.length === NK) break;
      }
      return out;
    }

    /* ----- 판 계산 ----- */
    const km = () => grid.map((row) => row.map((t) => (t ? t.k : -1)));
    function lineAt(m, r, c) {
      const k = m[r][c]; if (k < 0) return false;
      let h = 1, v = 1;
      for (let x = c - 1; x >= 0 && m[r][x] === k; x--) h++;
      for (let x = c + 1; x < N && m[r][x] === k; x++) h++;
      for (let y = r - 1; y >= 0 && m[y][c] === k; y--) v++;
      for (let y = r + 1; y < N && m[y][c] === k; y++) v++;
      return h >= 3 || v >= 3;
    }
    function runs(m) {
      const out = [];
      for (let r = 0; r < N; r++) for (let c = 0; c < N;) { let e = c + 1; while (e < N && m[r][e] === m[r][c]) e++; if (e - c >= 3 && m[r][c] >= 0) out.push({ k: m[r][c], cells: Array.from({ length: e - c }, (_, i) => [r, c + i]) }); c = e; }
      for (let c = 0; c < N; c++) for (let r = 0; r < N;) { let e = r + 1; while (e < N && m[e][c] === m[r][c]) e++; if (e - r >= 3 && m[r][c] >= 0) out.push({ k: m[r][c], cells: Array.from({ length: e - r }, (_, i) => [r + i, c]) }); r = e; }
      return out;
    }
    const sw = (m, a, b) => { const t = m[a[0]][a[1]]; m[a[0]][a[1]] = m[b[0]][b[1]]; m[b[0]][b[1]] = t; };
    function swapOk(m, a, b) { sw(m, a, b); const ok = lineAt(m, a[0], a[1]) || lineAt(m, b[0], b[1]); sw(m, a, b); return ok; }
    function allMoves(m) {
      const out = [];
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        if (c < N - 1 && swapOk(m, [r, c], [r, c + 1])) out.push([[r, c], [r, c + 1]]);
        if (r < N - 1 && swapOk(m, [r, c], [r + 1, c])) out.push([[r, c], [r + 1, c]]);
      }
      return out;
    }
    function bestMove() {
      const m = km(); let best = null, bs = -1;
      for (const mv of allMoves(m)) {
        sw(m, mv[0], mv[1]);
        const cells = new Set(); runs(m).forEach((g) => g.cells.forEach(([r, c]) => got[m[r][c]] < need && cells.add(r * N + c)));
        sw(m, mv[0], mv[1]);
        const s = cells.size + Math.random() * 0.5;
        if (s > bs) { bs = s; best = mv; }
      }
      return best;
    }
    function rndKind() {
      const open = got.map((g, k) => k).filter((k) => got[k] < need);
      if (open.length && open.length < NK && Math.random() < 0.35) return open[(Math.random() * open.length) | 0];
      return (Math.random() * NK) | 0;
    }
    function freshKinds() {
      for (let tries = 0; tries < 200; tries++) {
        const m = Array.from({ length: N }, () => new Array(N).fill(-1));
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
          let k, guard = 0;
          do { k = (Math.random() * NK) | 0; } while (guard++ < 30 && ((c >= 2 && m[r][c - 1] === k && m[r][c - 2] === k) || (r >= 2 && m[r - 1][c] === k && m[r - 2][c] === k)));
          m[r][c] = k;
        }
        if (!runs(m).length && allMoves(m).length >= 3) return m;
      }
      return null;
    }

    function build() {
      lv = st.lv;
      N = lv <= 3 ? 7 : 8;
      NK = Math.min(4 + Math.floor((lv - 1) / 2), 6);
      need = Math.min(8 + 2 * lv, 24);
      moves0 = Math.ceil((NK * need) / Math.max(4.6 - lv * 0.1, 3.6)) + 2;
      words = pickWords();
      if (words.length < NK) NK = Math.max(3, words.length);
      movesLeft = moves0; got = new Array(NK).fill(0); said = new Array(NK).fill(false);
      score = 0; combo = 0; maxCombo = 0; hints = 3; sel = null; busy = false; drag = null;
      const m = freshKinds();
      grid = m.map((row) => row.map((k) => ({ id: ++uid, k })));
      els = new Map();
    }

    /* ----- 그리기 ----- */
    const fsOf = (s) => Math.min(0.31, 1.5 / s.length).toFixed(3);
    function goalsHtml() {
      return words.map((x, k) => `<div class="m3-goal c${k}${got[k] >= need ? " done" : ""}" data-k="${k}" style="--p:${Math.round((got[k] / need) * 100)}%"><i></i><div><b lang="${LANG.code}">${esc(x.w.de)}</b><small>${esc(x.m)}</small></div><em>${got[k] >= need ? "✓" : `${got[k]}/${need}`}</em></div>`).join("");
    }
    function draw() {
      view.innerHTML = `
        ${K.topBar("🍭", "단어 매치3", lv, `<span class="gm-score" id="gScore">${score}</span>`)}
        <div class="gm-main">
          <div class="m3-info"><span class="m3-mv" id="m3Mv">이동 <b>${movesLeft}</b></span><span class="m3-say" id="m3Say">같은 색 <b>3개</b>를 한 줄로! 밀거나 두 칸을 눌러요</span></div>
          <div class="m3-board"><div class="m3-in" id="m3B" style="--n:${N}" lang="${LANG.code}"></div></div>
        </div>
        <div class="gm-bottom">
          <div class="m3-goals${NK > 4 ? " g3" : ""}" id="m3G" style="--gc:${NK <= 4 ? 2 : 3}">${goalsHtml()}</div>
          <div class="gm-boost"><button id="gHintB" ${hints ? "" : "disabled"}>💡 힌트 <i>${hints}</i></button><button id="gNew">⟳ 새 판</button><span>단어마다 ${need}개씩 모아요</span></div>
        </div>`;
      K.bindTop(view);
      $("#gHintB").onclick = () => { if (busy || !hints) return; hints--; $("#gHintB").innerHTML = `💡 힌트 <i>${hints}</i>`; if (!hints) $("#gHintB").disabled = true; showHint(); };
      $("#gNew").onclick = () => { if (busy) return; build(); draw(); };
      els = new Map();
      render();
      bindInput();
      armHint();
    }
    function render() {
      const B = $("#m3B", view); if (!B) return;
      const fresh = [];
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const t = grid[r][c]; if (!t) continue;
        let el = els.get(t.id);
        if (!el) {
          el = document.createElement("div");
          el.className = `m3-t c${t.k}`;
          const d = words[t.k].disp;
          el.innerHTML = `<span style="--f:${fsOf(d)}">${esc(d)}</span>`;
          el.style.setProperty("--x", c); el.style.setProperty("--y", t.sy != null ? t.sy : r);
          B.appendChild(el); els.set(t.id, el);
          if (t.sy != null) fresh.push([el, r, t.sy]);
          delete t.sy;
        } else {
          const oy = +el.style.getPropertyValue("--y"), ox = +el.style.getPropertyValue("--x");
          el.style.setProperty("--d", (0.13 + 0.035 * Math.max(Math.abs(r - oy), Math.abs(c - ox))).toFixed(3) + "s");
          el.style.setProperty("--x", c); el.style.setProperty("--y", r);
        }
        el.dataset.r = r; el.dataset.c = c;
      }
      if (fresh.length) {
        void B.offsetWidth;
        fresh.forEach(([el, r, sy]) => { el.style.setProperty("--d", (0.13 + 0.035 * (r - sy)).toFixed(3) + "s"); el.style.setProperty("--y", r); });
      }
    }
    const elAt = (r, c) => (grid[r][c] ? els.get(grid[r][c].id) : null);
    function updHud() {
      const s = $("#gScore", view); if (s) s.textContent = score;
      const mv = $("#m3Mv", view); if (mv) { mv.innerHTML = `이동 <b>${movesLeft}</b>`; mv.classList.toggle("low", movesLeft <= 3); }
      const g = $("#m3G", view); if (g) g.innerHTML = goalsHtml();
    }
    function say(html) { const s = $("#m3Say", view); if (s) s.innerHTML = html; }

    /* ----- 입력: 톡-톡 또는 밀기 ----- */
    function bindInput() {
      const B = $("#m3B", view);
      const cellAt = (e) => { const r = B.getBoundingClientRect(), x = Math.floor(((e.clientX - r.left) / r.width) * N), y = Math.floor(((e.clientY - r.top) / r.height) * N); return x < 0 || y < 0 || x >= N || y >= N ? null : [y, x]; };
      B.onpointerdown = (e) => {
        if (busy) return;
        const p = cellAt(e); if (!p) return;
        drag = { p, x: e.clientX, y: e.clientY, cw: B.getBoundingClientRect().width / N };
        try { B.setPointerCapture(e.pointerId); } catch (er) {}
      };
      B.onpointermove = (e) => {
        if (!drag || busy) return;
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < drag.cw * 0.35) return;
        const [r, c] = drag.p, q = Math.abs(dx) > Math.abs(dy) ? [r, c + Math.sign(dx)] : [r + Math.sign(dy), c];
        drag = null;
        if (q[0] < 0 || q[1] < 0 || q[0] >= N || q[1] >= N) return;
        select(null);
        trySwap([r, c], q);
      };
      B.onpointerup = B.onpointercancel = (e) => {
        if (!drag) return;
        const p = drag.p; drag = null;
        if (e.type === "pointerup") tapCell(p);
      };
    }
    function select(p) {
      if (sel) { const el = elAt(sel[0], sel[1]); if (el) el.classList.remove("sel"); }
      sel = p;
      if (p) {
        const el = elAt(p[0], p[1]); if (el) el.classList.add("sel");
        const x = words[grid[p[0]][p[1]].k];
        say(`<b lang="${LANG.code}">${esc(x.w.de)}</b> · ${esc(x.m)}`);
      }
    }
    function tapCell(p) {
      if (busy) return;
      clearHint();
      if (!sel) { FX().tap(); return select(p); }
      if (sel[0] === p[0] && sel[1] === p[1]) return select(null);
      if (Math.abs(sel[0] - p[0]) + Math.abs(sel[1] - p[1]) === 1) { const a = sel; select(null); return trySwap(a, p); }
      FX().tap(); select(p);
    }
    const FX = () => K.FX;

    function trySwap(a, b) {
      if (busy) return;
      clearHint(); busy = true;
      const t = grid[a[0]][a[1]]; grid[a[0]][a[1]] = grid[b[0]][b[1]]; grid[b[0]][b[1]] = t;
      render(); FX().tap();
      const m = km();
      if (!lineAt(m, a[0], a[1]) && !lineAt(m, b[0], b[1])) {
        later(() => {
          const u = grid[a[0]][a[1]]; grid[a[0]][a[1]] = grid[b[0]][b[1]]; grid[b[0]][b[1]] = u;
          render(); FX().bad(); K.buzz(30);
          [elAt(a[0], a[1]), elAt(b[0], b[1])].forEach((el) => { if (el) { el.classList.remove("no"); void el.offsetWidth; el.classList.add("no"); } });
          say("그 자리는 줄이 안 생겨요 · 같은 색 3개!");
          later(() => { busy = false; armHint(); }, 180);
        }, 200);
        return;
      }
      movesLeft--; combo = 0; updHud();
      later(resolve, 200);
    }

    function resolve() {
      const gs = runs(km());
      if (!gs.length) return settle();
      combo++; maxCombo = Math.max(maxCombo, combo);
      const hit = new Map();
      gs.forEach((g) => g.cells.forEach(([r, c]) => hit.set(r * N + c, [r, c, grid[r][c]])));
      gs.forEach((g) => {
        const n = g.cells.length, pts = (n * 10 + (n - 3) * 20) * combo;
        score += pts;
        const [r, c] = g.cells[(n / 2) | 0];
        K.floatAt(elAt(r, c), `+${pts}${combo > 1 ? ` <small>콤보 ×${combo}</small>` : ""}`, combo > 2 ? "hot" : "");
      });
      const per = {};
      hit.forEach(([, , t]) => (per[t.k] = (per[t.k] || 0) + 1));
      const fresh = [];
      Object.keys(per).forEach((k) => {
        got[k] = Math.min(need, got[k] + per[k]);
        if (!said[k]) { said[k] = true; fresh.push(+k); }
      });
      if (fresh.length) {
        Speech.speak(fresh.map((k) => words[k].w.de).join(", "));
        fresh.forEach((k, i) => {
          const at = [...hit.values()].find(([, , t]) => t.k === k);
          later(() => K.floatAt(elAt(at[0], at[1]) || $("#m3B", view), `<b lang="${LANG.code}">${esc(words[k].w.de)}</b> <small>${esc(words[k].m)}</small>`, "m3-mean"), i * 260);
        });
        const x = words[fresh[0]];
        say(`<b lang="${LANG.code}">${esc(x.w.de)}</b> · ${esc(x.m)}`);
      }
      K.FX.good(combo); K.buzz(20);
      hit.forEach(([r, c]) => { const el = elAt(r, c); if (el) el.classList.add("pop"); });
      updHud();
      Object.keys(per).forEach((k) => { const g = $(`.m3-goal[data-k="${k}"]`, view); if (g) g.classList.add("bump"); });
      later(() => {
        hit.forEach(([r, c, t]) => { const el = els.get(t.id); if (el) el.remove(); els.delete(t.id); grid[r][c] = null; });
        gravity(); render();
        later(resolve, 260);
      }, 230);
    }
    function gravity() {
      for (let c = 0; c < N; c++) {
        const col = [];
        for (let r = N - 1; r >= 0; r--) if (grid[r][c]) col.push(grid[r][c]);
        const miss = N - col.length;
        for (let r = N - 1, i = 0; r >= 0; r--, i++) {
          if (i < col.length) grid[r][c] = col[i];
          else { const row = r; grid[r][c] = { id: ++uid, k: rndKind(), sy: row - miss }; }
        }
      }
    }
    function settle() {
      if (got.every((g) => g >= need)) { busy = true; return later(() => finish(true), 380); }
      if (movesLeft <= 0) { busy = true; return later(() => finish(false), 380); }
      if (!allMoves(km()).length) return reshuffle();
      busy = false; armHint();
    }
    function reshuffle() {
      const flat = K.shuffle(grid.flat());
      for (let tries = 0; tries < 200; tries++) {
        const ks = K.shuffle(flat.map((t) => t.k));
        const m = Array.from({ length: N }, (_, r) => ks.slice(r * N, r * N + N));
        if (!runs(m).length && allMoves(m).length) { flat.forEach((t, i) => (t.k = ks[i])); break; }
        if (tries === 199) { const f = freshKinds(); flat.forEach((t, i) => (t.k = f[(i / N) | 0][i % N])); }
      }
      grid = Array.from({ length: N }, (_, r) => flat.slice(r * N, r * N + N));
      const B = $("#m3B", view); if (B) B.innerHTML = "";
      els = new Map(); render();
      els.forEach((el) => el.classList.add("mix"));
      K.FX.pour(); say("둘 곳이 없어서 <b>섞었어요</b> 🔀");
      later(() => { busy = false; armHint(); }, 420);
    }

    /* ----- 힌트 ----- */
    function clearHint() { if (hintT) { clearTimeout(hintT); timers.delete(hintT); hintT = null; } els && els.forEach((el) => el.classList.remove("hint")); }
    function showHint() { clearHint(); const mv = bestMove(); if (!mv) return; mv.forEach(([r, c]) => { const el = elAt(r, c); if (el) el.classList.add("hint"); }); }
    function armHint() { clearHint(); hintT = later(() => { hintT = null; if (!busy) showHint(); }, 8000); }

    function finish(win) {
      clearHint();
      const ratio = movesLeft / moves0;
      const stars = win ? (ratio >= 0.3 ? 3 : ratio >= 0.12 ? 2 : 1) : 0;
      if (win) { st.best[lv] = Math.max(st.best[lv] || 0, stars); st.lv = lv + 1; st.hi = Math.max(st.hi || 0, score); addXP(5); }
      save();
      const list = words.map((x, k) => `<span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${COLORS[k]};margin-right:5px"></i><b lang="${LANG.code}">${esc(x.w.de)}</b> ${esc(x.m)}</span>`).join("");
      K.modal({
        win, stars,
        title: win ? `Lv.${lv} 클리어!` : "이동 횟수를 다 썼어요",
        sub: win ? `남은 이동 ${movesLeft} · 점수 ${score} · 최고 콤보 ×${maxCombo}` : `${got.filter((g) => g >= need).length}/${NK} 단어 완성 · 연쇄를 노려 보세요`,
        body: `<div class="gm-words">${list}</div>`,
        next: win ? "다음 단계 →" : "다시 하기",
        onNext: () => { build(); draw(); },
      });
    }

    // 테스트용 고리
    const hook = {
      state: () => ({ lv, N, NK, busy, movesLeft, moves0, need, got: got.slice(), words: words.map((x) => x.w.de), kinds: km() }),
      best: () => bestMove(),
      swap: (a, b) => trySwap(a, b),
    };
    window.__gmmatch3 = hook;

    build(); draw();
  }

  window.GAME_EXT = window.GAME_EXT || {};
  window.GAME_EXT["es"] = window.GAME_EXT["pl"] = window.GAME_EXT["sv"] = window.GAME_EXT["arc"] = window.GAME_EXT["ain"] = window.GAME_EXT["jv"] = window.GAME_EXT["hy"] = window.GAME_EXT["uk"] = window.GAME_EXT["tl"] = window.GAME_EXT["is"] = window.GAME_EXT["ca"] = window.GAME_EXT["ug"] = window.GAME_EXT["he"] = window.GAME_EXT["uz"] = window.GAME_EXT["mn"] = window.GAME_EXT["dz"] = window.GAME_EXT["bo"] = window.GAME_EXT["shi"] = window.GAME_EXT["mg"] = window.GAME_EXT["ms"] = window.GAME_EXT["qu"] = window.GAME_EXT["el"] = window.GAME_EXT["no"] = window.GAME_EXT["pt"] = window.GAME_EXT["it"] = window.GAME_EXT["kl"] = window.GAME_EXT["yo"] = window.GAME_EXT["ur"] = window.GAME_EXT["kk"] = window.GAME_EXT["zu"] = window.GAME_EXT["cy"] = window.GAME_EXT["et"] = window.GAME_EXT["fa"] = window.GAME_EXT["bn"] = window.GAME_EXT["sa"] = window.GAME_EXT["ka"] = window.GAME_EXT["ht"] = window.GAME_EXT["mi"] = window.GAME_EXT["nv"] = window.GAME_EXT["grc"] = window.GAME_EXT["la"] = window.GAME_EXT["eo"] = window.GAME_EXT["nl"] = window.GAME_EXT["ta"] = window.GAME_EXT["th"] = window.GAME_EXT["hi"] = window.GAME_EXT["fi"] = window.GAME_EXT["vi"] = window.GAME_EXT["sw"] = window.GAME_EXT["id"] = window.GAME_EXT["tr"] = window.GAME_EXT["da"] = { meta: { id: "match3", emoji: "🍭", name: "단어 매치3", desc: "같은 색 단어 블록 3개를 한 줄로 맞춰 펑! 목표 단어를 모아요" }, run };
})();
