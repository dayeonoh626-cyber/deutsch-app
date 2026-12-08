/* 🎮 미니게임 — 언어마다 다른 '생각 없이' 하는 게임
   de: 🧪 단어 병 정렬 (der·die·das 물 옮기기) */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const LIST = {
    de: { id: "sort", emoji: "🧪", name: "단어 병 정렬", desc: "같은 관사(der·die·das)끼리 병에 모아요" },
  };

  /* ---------- 🧪 단어 병 정렬 (water sort) ---------- */
  const GENDER = { der: { c: "#3F7BD9", n: "남성" }, die: { c: "#D9534F", n: "여성" }, das: { c: "#3FA66B", n: "중성" } };
  function waterSort(ctx) {
    const { view, esc, Speech, addXP, toast, S, save } = ctx;
    const G = (S.games = S.games || {}), st = (G.de = G.de || { lv: 1, best: {} });
    // 관사가 하나뿐인 명사만 (복수·괄호 표시 빼고)
    const all = ctx.ALL_WORDS.filter((w) => /^(der|die|das) [A-ZÄÖÜ][^\s(/,]+$/.test(w.de) && w.de.length <= 16);
    const LV = ["A1", "A2", "B1", "B2", "C1"];
    let lv = st.lv, cap, tubes, sel = null, moves = 0, slips = 0, hint = st.hint !== false, history = [];
    function build() {
      cap = Math.min(3 + Math.floor((lv - 1) / 2), 6);
      const top = LV[Math.min(LV.length - 1, Math.floor((lv - 1) / 3))];
      const pool = all.filter((w) => LV.indexOf(w.level) >= 0 && LV.indexOf(w.level) <= LV.indexOf(top));
      const items = [];
      for (const g of ["der", "die", "das"]) shuffle(pool.filter((w) => w.de.startsWith(g + " "))).slice(0, cap).forEach((w) => items.push({ g, w: w.de.slice(4), full: w.de, ko: w.ko }));
      let mix;
      do { mix = shuffle(items); } while (["der", "die", "das"].some((_, t) => mix.slice(t * cap, t * cap + cap).every((x) => x.g === mix[t * cap].g)));
      tubes = [0, 1, 2].map((t) => mix.slice(t * cap, t * cap + cap)).concat([[], []]);
      sel = null; moves = 0; slips = 0; history = [];
    }
    const topRun = (t) => { const a = tubes[t]; if (!a.length) return 0; const g = a[a.length - 1].g; let n = 0; for (let i = a.length - 1; i >= 0 && a[i].g === g; i--) n++; return n; };
    const done = (t) => tubes[t].length === cap && tubes[t].every((x) => x.g === tubes[t][0].g);
    const won = () => tubes.every((a, t) => !a.length || done(t));
    function draw(anim) {
      view.innerHTML = `
        <div class="gm-top"><a class="x" href="#/game" aria-label="나가기">✕</a><div class="gm-title">🧪 단어 병 정렬 <b>Lv.${lv}</b></div>
          <button class="gm-ico" id="gUndo" ${history.length ? "" : "disabled"} aria-label="되돌리기">↶</button><button class="gm-ico" id="gNew" aria-label="새로 섞기">⟳</button></div>
        <p class="gm-sub">같은 <b>관사</b>끼리 한 병에 모아요 · 병을 눌러 고르고, 옮길 병을 눌러요</p>
        <div class="ws-board" lang="de" style="--cap:${cap}">${tubes.map((a, t) => `
          <button class="ws-tube${sel === t ? " sel" : ""}${done(t) ? " full" : ""}" data-t="${t}" ${done(t) ? `style="--gc:${GENDER[a[0].g].c}"` : ""}>
            ${done(t) ? `<span class="ws-cap">${a[0].g}</span>` : ""}
            ${a.map((x, i) => `<span class="ws-layer${x.w.length > 9 ? " long" : ""}${anim && anim.t === t && i >= a.length - anim.n ? " in" : ""}" style="${hint || done(t) ? `--lc:${GENDER[x.g].c}` : ""}">${esc(x.w)}</span>`).join("")}
          </button>`).join("")}</div>
        <div class="gm-foot"><span>움직임 ${moves}</span><label class="gm-tog"><input type="checkbox" id="gHint" ${hint ? "checked" : ""}/> 색 힌트</label></div>
        <div id="gMsg"></div>`;
      $$(".ws-tube", view).forEach((b) => (b.onclick = () => tap(+b.dataset.t)));
      $("#gUndo").onclick = () => { if (!history.length) return; tubes = history.pop(); sel = null; moves++; draw(); };
      $("#gNew").onclick = () => { build(); draw(); };
      $("#gHint").onchange = (e) => { hint = st.hint = e.target.checked; save(); draw(); };
    }
    function tap(t) {
      if (sel == null) { if (tubes[t].length && !done(t)) { sel = t; draw(); } return; }
      if (sel === t) { sel = null; draw(); return; }
      const from = tubes[sel], to = tubes[t], n0 = topRun(sel), top = from[from.length - 1];
      const ok = to.length < cap && (!to.length || to[to.length - 1].g === top.g);
      if (!ok) {
        slips++;
        const el = $(`.ws-tube[data-t="${t}"]`, view);
        el.classList.remove("no"); void el.offsetWidth; el.classList.add("no");
        if (!hint && to.length) toast(`${top.w} → ${top.g} · ${to[to.length - 1].w} → ${to[to.length - 1].g}`);
        if (navigator.vibrate) navigator.vibrate(40);
        return;
      }
      history.push(tubes.map((a) => a.slice()));
      if (history.length > 30) history.shift();
      const n = Math.min(n0, cap - to.length), moved = from.splice(from.length - n, n);
      to.push(...moved);
      moves++; sel = null;
      Speech.speak(moved[moved.length - 1].full);
      draw({ t, n });
      if (done(t)) { const el = $(`.ws-tube[data-t="${t}"]`, view); el.classList.add("pop"); }
      if (won()) finish();
    }
    function finish() {
      const stars = slips === 0 ? 3 : slips <= 2 ? 2 : 1;
      st.best[lv] = Math.max(st.best[lv] || 0, stars);
      st.lv = lv + 1; save();
      addXP(5);
      const list = ["der", "die", "das"].map((g) => {
        const t = tubes.find((a) => a.length && a[0].g === g);
        return `<div class="ws-sum"><b style="color:${GENDER[g].c}">${g}</b> ${t.map((x) => esc(x.w)).join(" · ")}</div>`;
      }).join("");
      $("#gMsg").innerHTML = `<div class="gm-win pop"><div class="gm-stars">${"★".repeat(stars)}<i>${"★".repeat(3 - stars)}</i></div><b>Lv.${lv} 클리어!</b>${list}
        <button class="btn btn-block" id="gNext" style="margin-top:12px">다음 단계 →</button></div>`;
      $("#gNext").onclick = () => { lv = st.lv; build(); draw(); window.scrollTo(0, 0); };
      $("#gMsg").scrollIntoView({ block: "center", behavior: "smooth" });
    }
    build(); draw();
  }

  function home(ctx) {
    const { view, L, S } = ctx;
    const g = LIST[L.code];
    const st = ((S.games || {})[L.code]) || {};
    view.innerHTML = `
      <a class="back" href="#/">‹ 홈</a>
      <div class="page-head"><h1>🎮 미니게임</h1><p>생각 없이 톡톡, 하다 보면 ${L.name}가 손에 붙어요</p></div>
      ${g ? `<a class="card gm-card" href="#/game/${g.id}"><span class="gm-emo">${g.emoji}</span><div style="flex:1"><b>${g.name}</b><small>${g.desc}</small></div><span class="chip">Lv.${st.lv || 1}</span></a>`
        : `<div class="card center muted">${L.name} 게임은 곧 나와요!</div>`}
      <p class="small muted" style="margin:14px 4px">언어마다 다른 게임이 있어요. 위에서 언어를 바꿔 보세요.</p>`;
  }

  window.Games = {
    has: (code) => !!LIST[code],
    render(ctx, sub) {
      const g = LIST[ctx.L.code];
      if (sub && g && sub === g.id) {
        document.body.classList.add("in-game");
        ctx.onCleanup(() => document.body.classList.remove("in-game"));
        if (g.id === "sort") return waterSort(ctx);
      }
      return home(ctx);
    },
  };
})();
