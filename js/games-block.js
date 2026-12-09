/* ---------- 🪵 우드 블록 단어 · ar ----------
   8×8 나무 판에 아래 조각 3개를 끌어다 놓아요. 가로·세로 한 줄이 꽉 차면 지워지고, 줄을 지울 때마다 아랍어 단어가 하나씩 열려요.
   그 단계 단어를 다 열면 클리어, 놓을 곳이 없으면 끝(단계마다 '새 조각' 한 번).
   판이 붐빌수록 작은 조각이, 놓을 수 있는 조각이 더 자주 나와서 늘 풀 만해요. */
(function () {
  const K = window.GameKit;
  const { $, shuffle, LVS, FX, buzz, topBar, bindTop, floatAt, modal } = K;
  const $$ = K.$$ || ((s, r = document) => [...r.querySelectorAll(s)]);   // GameKit에 $$가 빠져 있을 때 대비
  const N = 8;
  const CSS = `
.bk-card { position: relative; min-height: 96px; padding: 8px 14px 7px; border-radius: 18px; background: linear-gradient(160deg, #F7E8D0, #EACFA6); color: #4A2E17; text-align: center; box-shadow: 0 4px 14px rgba(74,46,23,.15); cursor: pointer; }
.bk-card.pop { animation: pop .35s; }
.bk-ar { display: block; font-size: 28px; font-weight: 800; line-height: 1.25; font-family: "Noto Naskh Arabic", "Segoe UI", "Geeza Pro", Tahoma, sans-serif; }
.bk-py { display: block; font-size: 14px; color: #8A5A33; font-style: italic; }
.bk-ko { display: block; font-size: 15px; font-weight: 700; margin-top: 1px; }
.bk-hint { display: block; padding: 12px 0 4px; font-size: 15px; font-weight: 700; color: #8A5A33; }
.bk-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; margin-top: 6px; }
.bk-chips span { min-width: 30px; padding: 1px 8px; border-radius: 99px; background: rgba(255,255,255,.65); font-size: 14px; line-height: 22px; }
.bk-chips span.lock { background: rgba(74,46,23,.12); font-size: 11px; }
.bk-board { display: grid; grid-template-columns: repeat(${N}, 1fr); gap: 3px; width: min(100%, 340px, 46dvh); aspect-ratio: 1; margin: 8px auto 0; padding: 6px; border-radius: 16px; background: linear-gradient(135deg, #6E4628, #4B2D17); box-shadow: inset 0 2px 6px rgba(0,0,0,.4), 0 6px 18px rgba(74,46,23,.25); touch-action: none; user-select: none; -webkit-user-select: none; box-sizing: border-box; }
.bk-c { border-radius: 5px; background: rgba(0,0,0,.24); box-shadow: inset 0 1px 2px rgba(0,0,0,.35); transition: background .12s; }
.bk-c.f, .bk-p i, .bk-fly i { background: repeating-linear-gradient(100deg, rgba(255,255,255,0) 0 5px, rgba(120,70,30,.10) 5px 7px), var(--w); box-shadow: inset 0 -3px 0 rgba(0,0,0,.2), inset 0 2px 0 rgba(255,255,255,.4); }
.bk-c.gh { background: rgba(255,233,190,.5); box-shadow: inset 0 0 0 2px rgba(255,240,210,.8); }
.bk-c.hl { filter: brightness(1.25) saturate(1.2); box-shadow: inset 0 0 0 2px #FFE3A3; }
.bk-c.clr { animation: bkClr .3s ease-in forwards; }
@keyframes bkClr { 50% { transform: scale(1.12); filter: brightness(1.6); } 100% { transform: scale(.2); opacity: 0; } }
.bk-tray { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; height: 90px; }
.bk-slot { display: grid; place-items: center; border-radius: 16px; background: var(--card); border: 1px solid var(--line); touch-action: none; user-select: none; -webkit-user-select: none; cursor: grab; }
.bk-slot.no { opacity: .35; }
.bk-slot.drag .bk-p { opacity: .15; }
.bk-slot.empty { cursor: default; background: transparent; border-style: dashed; }
.bk-p, .bk-fly { display: grid; gap: 2px; grid-template-columns: repeat(var(--cw), var(--s)); grid-auto-rows: var(--s); }
.bk-p i, .bk-fly i { border-radius: 4px; }
.bk-fly { position: fixed; z-index: 50; pointer-events: none; filter: drop-shadow(0 8px 10px rgba(0,0,0,.3)); }
.bk-fly i { border-radius: 5px; }
.gm-boost #gRe.blink { animation: pop .6s infinite alternate; border-color: var(--accent); }
`;
  // 조각 모양(회전은 자동으로 만들어요)
  const BASE = ["X", "XX", "XXX", "XX/X.", "XXXX", "XX/XX", "XXX/.X.", "XXX/X..", "XX./.XX", "XXXXX", "XXX/X../X.."];
  const WOODS = ["#E3B377", "#C98B52", "#D9A066", "#B87A45", "#EBC48E"];
  const norm = (cs) => { const r0 = Math.min(...cs.map((c) => c[0])), c0 = Math.min(...cs.map((c) => c[1])); return cs.map(([r, c]) => [r - r0, c - c0]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); };
  const SHAPES = (() => {
    const out = [], seen = new Set();
    for (const s of BASE) {
      let cs = []; s.split("/").forEach((row, r) => [...row].forEach((ch, c) => ch === "X" && cs.push([r, c])));
      for (let k = 0; k < 4; k++) {
        cs = norm(cs.map(([r, c]) => [c, -r]));
        const key = JSON.stringify(cs);
        if (!seen.has(key)) { seen.add(key); out.push({ cells: cs, h: Math.max(...cs.map((c) => c[0])) + 1, w: Math.max(...cs.map((c) => c[1])) + 1, n: cs.length }); }
      }
    }
    return out;
  })();

  function run(ctx) {
    const { view, esc, Speech, addXP, S, save } = ctx;
    if (!document.getElementById("css-block")) { const s = document.createElement("style"); s.id = "css-block"; s.textContent = CSS; document.head.appendChild(s); }
    const G = (S.games = S.games || {});
    const st = (G[ctx.L.code] = G[ctx.L.code] && G[ctx.L.code].v === 1 ? G[ctx.L.code] : { v: 1, lv: 1, best: {} });
    const meaning = (ko) => String(ko).replace(/\(.*?\)/g, "").split(/[,·/;]/)[0].trim();
    const AR = (t, cls = "") => `<b class="${cls}" dir="rtl" lang="ar">${esc(t)}</b>`;

    let lv, grid, pieces, words, got, score, combo, placed, reroll, busy, done, drag = null, last = null, timers = [];
    const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };

    function pickWords(n) {
      const pool = K.levelPool(ctx.ALL_WORDS, lv).filter((w) => w.de && w.ko && w.py);
      const maxL = 4 + lv * 2, minL = lv >= 5 ? 4 : 2;
      let c = pool.filter((w) => { const L = w.de.length; return L >= minL && L <= maxL && (lv >= 3 || !/\s/.test(w.de)); });
      const topLv = LVS[Math.min(LVS.length - 1, Math.floor((lv - 1) / 3))];
      const hi = c.filter((w) => w.level === topLv);
      if (hi.length >= n * 2) c = hi;   // 높은 단계일수록 그 레벨 단어 위주로
      if (c.length < n) c = pool;
      return shuffle(c).slice(0, n);
    }
    function build() {
      lv = st.lv; grid = new Array(N * N).fill(0); score = 0; combo = 0; placed = 0; reroll = 1; busy = false; done = false; last = null; timers.forEach(clearTimeout); timers = [];
      words = pickWords(Math.min(5 + Math.floor((lv - 1) / 2), 8)); got = 0;
      // 높은 단계는 판에 나무 조각 몇 개가 미리 깔려 있어요(꽉 찬 줄은 없게)
      const junk = Math.min(Math.max(0, lv - 3) * 2, 10);
      for (let k = 0; k < junk; k++) { const i = (Math.random() * N * N) | 0; grid[i] = WOODS[k % WOODS.length]; }
      for (let r = 0; r < N; r++) if (rowFull(r)) grid[r * N] = 0;
      for (let c = 0; c < N; c++) if (colFull(c)) grid[c] = 0;
      deal();
    }
    const rowFull = (r) => { for (let c = 0; c < N; c++) if (!grid[r * N + c]) return false; return true; };
    const colFull = (c) => { for (let r = 0; r < N; r++) if (!grid[r * N + c]) return false; return true; };
    const fitsAt = (sh, r, c) => r >= 0 && c >= 0 && r + sh.h <= N && c + sh.w <= N && sh.cells.every(([y, x]) => !grid[(r + y) * N + c + x]);
    function spots(sh) { const o = []; if (!sh) return o; for (let r = 0; r <= N - sh.h; r++) for (let c = 0; c <= N - sh.w; c++) if (fitsAt(sh, r, c)) o.push([r, c]); return o; }
    const canFit = (sh) => spots(sh).length > 0;
    function gen() {
      const f = grid.filter(Boolean).length / (N * N);
      const W = { 1: 0.5, 2: 1.2, 3: 1.6, 4: 1.4 + Math.min(lv, 10) * 0.08, 5: 0.4 + Math.min(lv, 10) * 0.07 };
      if (f > 0.3) { const k = f - 0.3; W[1] *= 1 + 6 * k; W[2] *= 1 + 5 * k; W[4] *= Math.max(0.15, 1 - 2.2 * k); W[5] *= Math.max(0.05, 1 - 3 * k); }
      // 대부분은 지금 놓을 수 있는 모양에서 골라요(높은 단계는 조금 덜)
      const onlyFit = Math.random() < Math.max(0.6, 0.92 - lv * 0.03);
      let cand = SHAPES.filter((s) => !onlyFit || canFit(s));
      if (!cand.length) cand = SHAPES;
      const tot = cand.reduce((a, s) => a + W[s.n] / cand.filter((x) => x.n === s.n).length, 0);
      let x = Math.random() * tot;
      for (const s of cand) { x -= W[s.n] / cand.filter((y) => y.n === s.n).length; if (x <= 0) return { ...s, wood: WOODS[(Math.random() * WOODS.length) | 0] }; }
      return { ...cand[0], wood: WOODS[0] };
    }
    function deal() {
      for (let t = 0; t < 40; t++) { pieces = [gen(), gen(), gen()]; if (pieces.filter(canFit).length >= (grid.filter(Boolean).length > 30 ? 2 : 1)) return; }
      pieces[0] = { ...SHAPES[0], wood: WOODS[0] };   // 최후의 수단: 한 칸 조각
    }
    const anyMove = () => pieces.some((p) => p && canFit(p));

    function pieceHtml(p, cls, s) {
      return `<div class="${cls}" style="--cw:${p.w};--s:${s}px">${p.cells.map(([r, c]) => `<i style="grid-row:${r + 1};grid-column:${c + 1};--w:${p.wood}"></i>`).join("")}</div>`;
    }
    function cardHtml() {
      const w = last;
      const chips = words.map((x, i) => (i < got ? `<span>${AR(x.de)}</span>` : `<span class="lock">🔒</span>`)).join("");
      return `<div class="bk-card" id="bkCard">${w ? `${AR(w.de, "bk-ar")}<span class="bk-py">${esc(w.py)}</span><span class="bk-ko">${esc(meaning(w.ko))}</span>` : `<span class="bk-hint">🪵 한 줄을 채우면 단어가 열려요</span>`}<div class="bk-chips">${chips}</div></div>`;
    }
    function draw(popCard) {
      view.innerHTML = `
        ${topBar("🪵", "우드 블록 단어", lv, `<span class="gm-score" id="gScore">${score}</span>`)}
        <div class="gm-main">
          ${cardHtml()}
          <div class="bk-board" id="bkB">${grid.map((v, i) => `<div class="bk-c${v ? " f" : ""}" data-i="${i}" ${v ? `style="--w:${v}"` : ""}></div>`).join("")}</div>
        </div>
        <div class="gm-bottom">
          <div class="bk-tray">${pieces.map((p, i) => p ? `<div class="bk-slot${canFit(p) ? "" : " no"}" data-p="${i}">${pieceHtml(p, "bk-p", p.w > 4 || p.h > 4 ? 14 : 16)}</div>` : `<div class="bk-slot empty"></div>`).join("")}</div>
          <div class="gm-boost"><button id="gRe" ${reroll ? "" : "disabled"}>🔄 새 조각 <i>${reroll}</i></button><span>단어 <b>${got}</b>/${words.length}</span></div>
        </div>`;
      bindTop(view);
      if (popCard) $("#bkCard").classList.add("pop");
      $("#bkCard").onclick = () => last && Speech.speak(last.de);
      $("#gRe").onclick = () => {
        if (!reroll || busy || done) return;
        reroll--; FX.pour();
        for (let t = 0; t < 40; t++) { pieces = [gen(), gen(), gen()]; if (pieces.filter(canFit).length >= 2) break; }
        if (!anyMove()) pieces[0] = { ...SHAPES[0], wood: WOODS[0] };
        draw(); check();
      };
      $$(".bk-slot[data-p]", view).forEach((el) => (el.onpointerdown = (e) => startDrag(e, +el.dataset.p, el)));
    }

    /* ---- 끌어다 놓기 ---- */
    const LIFT = 36;   // 손가락에 가리지 않게 조각을 조금 위로 띄워요
    function geom() {
      const cs = $$(".bk-c", view), a = cs[0].getBoundingClientRect(), b = cs[1].getBoundingClientRect();
      return { x0: a.left, y0: a.top, cell: a.width, pitch: b.left - a.left };
    }
    function startDrag(e, pi, el) {
      if (busy || done || drag) return;
      e.preventDefault();
      const p = pieces[pi], g = geom();
      const fly = document.createElement("div");
      fly.innerHTML = pieceHtml(p, "bk-fly", g.cell);
      const f = fly.firstChild; f.style.gap = g.pitch - g.cell + "px";
      document.body.appendChild(f);
      const w = p.w * g.pitch, h = p.h * g.pitch;
      drag = { pi, p, g, f, el, w, h, at: null };
      el.classList.add("drag"); FX.tap();
      moveDrag(e);
    }
    function moveDrag(e) {
      if (!drag) return;
      const { g, f, w, h, p } = drag;
      const left = e.clientX - w / 2, top = e.clientY - h - LIFT;
      f.style.left = left + "px"; f.style.top = top + "px";
      const c = Math.round((left - g.x0) / g.pitch), r = Math.round((top - g.y0) / g.pitch);
      const at = fitsAt(p, r, c) ? [r, c] : null;
      if (String(at) === String(drag.at)) return;
      drag.at = at; ghost(at ? p : null, at);
    }
    function ghost(p, at) {
      const cs = $$(".bk-c", view);
      cs.forEach((x) => x.classList.remove("gh", "hl"));
      if (!p) return;
      const set = new Set(p.cells.map(([y, x]) => (at[0] + y) * N + at[1] + x));
      set.forEach((i) => cs[i].classList.add("gh"));
      const filled = (i) => grid[i] || set.has(i);
      for (let r = 0; r < N; r++) { let ok = true; for (let c = 0; c < N; c++) ok = ok && filled(r * N + c); if (ok) for (let c = 0; c < N; c++) cs[r * N + c].classList.add("hl"); }
      for (let c = 0; c < N; c++) { let ok = true; for (let r = 0; r < N; r++) ok = ok && filled(r * N + c); if (ok) for (let r = 0; r < N; r++) cs[r * N + c].classList.add("hl"); }
    }
    function endDrag() {
      if (!drag) return;
      const { pi, at, f, el } = drag; drag = null;
      f.remove(); el.classList.remove("drag");
      if (at) place(pi, at[0], at[1]);
      else { ghost(null); FX.bad(); }
    }
    const onMove = (e) => drag && moveDrag(e);
    const onUp = () => endDrag();
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    ctx.onCleanup(() => {
      window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); window.removeEventListener("pointercancel", onUp);
      timers.forEach(clearTimeout); if (drag) drag.f.remove(); drag = null; delete window.__gmblock;
    });

    /* ---- 놓기 · 줄 지우기 · 단어 열기 ---- */
    function place(pi, r, c) {
      const p = pieces[pi];
      if (busy || done || !p || !fitsAt(p, r, c)) return false;
      p.cells.forEach(([y, x]) => (grid[(r + y) * N + c + x] = p.wood));
      pieces[pi] = null; placed++;
      const rows = [], cols = [];
      for (let k = 0; k < N; k++) { if (rowFull(k)) rows.push(k); if (colFull(k)) cols.push(k); }
      const lines = rows.length + cols.length;
      let pts = p.n;
      if (lines) { combo++; pts += Math.round(lines * 20 * (1 + (lines - 1) * 0.5)) * combo; }
      else combo = 0;
      score += pts;
      draw();
      const B = $("#bkB");
      if (!lines) { FX.tap(); buzz(8); floatAt(B, `+${pts}`); return after(), true; }
      const clr = new Set();
      rows.forEach((y) => { for (let x = 0; x < N; x++) clr.add(y * N + x); });
      cols.forEach((x) => { for (let y = 0; y < N; y++) clr.add(y * N + x); });
      const cs = $$(".bk-c", view); clr.forEach((i) => cs[i].classList.add("clr"));
      FX.good(combo); buzz(lines > 1 ? [25, 30, 25] : 25);
      floatAt(B, `+${pts}${lines > 1 ? ` <small>${lines}줄!</small>` : ""}${combo > 1 ? ` <small>콤보 ×${combo}</small>` : ""}`, lines > 1 || combo > 2 ? "hot" : "");
      busy = true;
      later(() => {
        clr.forEach((i) => (grid[i] = 0));
        const fresh = words.slice(got, got + lines); got = Math.min(words.length, got + lines);
        if (fresh.length) { last = fresh[fresh.length - 1]; Speech.speak(fresh.map((w) => w.de).join("، ")); }
        busy = false;
        draw(!!fresh.length);
        if (got >= words.length) { done = true; return later(() => finish(true), 700); }
        after();
      }, 320);
      return true;
    }
    function after() {
      if (pieces.every((p) => !p)) { deal(); draw(); }
      check();
    }
    function check() {
      if (anyMove()) return;
      if (reroll) { const b = $("#gRe"); if (b) b.classList.add("blink"); const s = $(".gm-boost span", view); if (s) s.innerHTML = "<b style='color:var(--accent)'>놓을 곳이 없어요! 새 조각 →</b>"; return; }
      done = true; later(() => finish(false), 500);
    }
    function finish(win) {
      if (!view.isConnected) return;
      const par = words.length * 3 + 4;
      const stars = win ? (placed <= par ? 3 : placed <= par * 1.5 ? 2 : 1) : 0;
      if (win) { st.best[lv] = Math.max(st.best[lv] || 0, stars); st.lv = lv + 1; st.hi = Math.max(st.hi || 0, score); addXP(5); }
      save();
      const ws = win ? words : words.slice(0, got);
      const list = ws.map((w) => `<span>${AR(w.de)} <i style="font-style:normal;color:var(--muted)">${esc(w.py)}</i> <small>${esc(meaning(w.ko))}</small></span>`).join("");
      modal({ win, stars, title: win ? `Lv.${lv} 클리어!` : "놓을 곳이 없어요", sub: win ? `조각 ${placed}개 (목표 ${par}) · 점수 ${score}` : `단어 ${got}/${words.length} · 가운데를 비워 두면 오래가요`, body: list ? `<div class="gm-words">${list}</div>` : "", next: win ? "다음 단계 →" : "다시 하기", onNext: () => { build(); draw(); } });
    }

    // 테스트용 손잡이
    window.__gmblock = {
      state: () => ({ grid: grid.map((v) => (v ? 1 : 0)), pieces: pieces.map((p) => p && { cells: p.cells, h: p.h, w: p.w }), got, total: words.length, reroll, busy, lv }),
      spots: (pi) => spots(pieces[pi]),
      // (r,c)에 놓으려면 손가락을 어디에 두면 되는지
      point: (pi, r, c) => { const p = pieces[pi], g = geom(); return { x: g.x0 + c * g.pitch + (p.w * g.pitch) / 2, y: g.y0 + r * g.pitch + p.h * g.pitch + LIFT, sx: 0, sy: 0 }; },
      place,
    };
    build(); draw();
  }

  window.GAME_EXT = window.GAME_EXT || {};
  window.GAME_EXT.ar = { meta: { id: "block", emoji: "🪵", name: "우드 블록 단어", desc: "나무 조각으로 줄을 지우면 아랍어 단어가 하나씩 열려요" }, run };
})();
