/* 🎮 미니게임 — 언어마다 다른 '생각 없이' 하는 게임
   de: 🧪 단어 병 정렬 (der·die·das 물 옮기기) */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const LIST = {
    de: { id: "sort", emoji: "🧪", name: "단어 병 정렬", desc: "같은 관사(der·die·das)끼리 병에 모아요" },
    fr: { id: "park", emoji: "🚗", name: "주차장 탈출", desc: "le 차는 왼쪽·위로, la 차는 오른쪽·아래로 빠져나가요" },
  };
  LIST.hu = { id: "swipe", emoji: "🫧", name: "-ban? -ben? 스와이프", desc: "모음조화! 단어를 왼쪽(-ban)·오른쪽(-ben)으로 휙휙" };
  const LVS = ["A1", "A2", "B1", "B2", "C1"];
  const levelPool = (words, lv, per = 3) => { const top = Math.min(LVS.length - 1, Math.floor((lv - 1) / per)); return words.filter((w) => { const i = LVS.indexOf(w.level); return i >= 0 && i <= top; }); };

  /* ---------- 🫧 -ban/-ben 스와이프 · hu ----------
     뒤 모음(a á o ó u ú)이 있으면 -ban, 없으면 -ben. 카드를 왼쪽/오른쪽으로 밀어요. */
  const HU_EXC = /^(híd|cél|nyíl|sír|íj|ív|zsír|szíj|derék|héj|csík|díj|gyík|ír|kín|víz)$/; // 예외는 빼요
  function huSwipe(ctx) {
    const { view, esc, Speech, addXP, S, save } = ctx;
    const G = (S.games = S.games || {}), st = (G.hu = G.hu || { lv: 1, best: {} });
    const PLACE = new Set(["home", "travel", "school", "work", "shop", "nature", "culture", "food", "society", "tech"]), NOT = new Set(["feel", "verb", "dir", "time", "num", "cal"]);
    const isNoun = (w) => { const cs = window.WORD_CATS ? WORD_CATS.catsOf(w) : []; const k = String(w.ko).split(/[,(·]/)[0].trim(); return cs.some((c) => PLACE.has(c)) && !cs.some((c) => NOT.has(c)) && !/(다|게|히|한|운|은|는|인|런|색|적|른|픈|쁜|진|된|운)$/.test(k); };
    const all = ctx.ALL_WORDS.filter((w) => /^[a-záéíóöőúüű]{2,12}$/.test(w.de) && !HU_EXC.test(w.de) && isNoun(w));
    const sfx = (w) => (/[aáoóuú]/.test(w) ? "ban" : "ben");
    const ROUND = 20;
    let lv = st.lv, deck, i, ok, combo, best, lives, x0 = null, dx = 0;
    function start() {
      deck = shuffle(levelPool(all, lv, 2)).slice(0, ROUND); i = 0; ok = 0; combo = 0; best = 0; lives = 3;
      view.innerHTML = `
        <div class="gm-top"><a class="x" href="#/game" aria-label="나가기">✕</a><div class="gm-title">🫧 -ban? -ben? <b>Lv.${lv}</b></div><span class="sw-lives" id="swL"></span></div>
        <p class="gm-sub">뒤 모음 <b>a á o ó u ú</b>가 있으면 <b class="sw-b">-ban</b>, 없으면 <b class="sw-f">-ben</b> · 카드를 밀거나 아래 버튼</p>
        <div class="sw-bar"><i id="swP"></i></div>
        <div class="sw-stage" id="swStage"></div>
        <div class="sw-btns"><button class="sw-btn b" data-s="ban">← -ban</button><span class="sw-combo" id="swC"></span><button class="sw-btn f" data-s="ben">-ben →</button></div>
        <div id="gMsg"></div>`;
      $$(".sw-btn", view).forEach((b) => (b.onclick = () => answer(b.dataset.s)));
      next();
    }
    function hud() {
      $("#swL").textContent = "♥".repeat(lives) + "♡".repeat(3 - lives);
      $("#swP").style.width = (i / deck.length) * 100 + "%";
      $("#swC").textContent = combo >= 2 ? `콤보 ${combo}` : "";
    }
    function next() {
      hud();
      if (i >= deck.length || lives <= 0) return finish();
      const w = deck[i];
      $("#swStage").innerHTML = `<div class="sw-card" id="swCard"><b lang="hu">${esc(w.de)}</b><small>${esc(w.ko)}</small><em id="swHint"></em></div>`;
      const c = $("#swCard");
      c.addEventListener("pointerdown", (e) => { x0 = e.clientX; dx = 0; c.setPointerCapture(e.pointerId); c.style.transition = "none"; });
      c.addEventListener("pointermove", (e) => { if (x0 == null) return; dx = e.clientX - x0; c.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; $("#swHint").textContent = dx < -30 ? w.de + "ban" : dx > 30 ? w.de + "ben" : ""; });
      c.addEventListener("pointerup", () => { if (x0 == null) return; x0 = null; c.style.transition = ""; if (Math.abs(dx) > 80) answer(dx < 0 ? "ban" : "ben"); else { c.style.transform = ""; $("#swHint").textContent = ""; } });
    }
    let lock = false;
    function answer(s) {
      if (lock || i >= deck.length) return;
      lock = true;
      const w = deck[i], right = sfx(w.de), good = s === right, c = $("#swCard");
      if (good) { ok++; combo++; best = Math.max(best, combo); } else { combo = 0; lives--; if (navigator.vibrate) navigator.vibrate(60); }
      Speech.speak(w.de);
      c.classList.add(good ? "ok" : "bad");
      $("#swHint").innerHTML = `${esc(w.de)}<u>${right}</u> ${good ? "✓" : "✗"}`;
      c.style.transition = "transform .35s ease-in, opacity .35s";
      c.style.transform = `translateX(${s === "ban" ? -420 : 420}px) rotate(${s === "ban" ? -18 : 18}deg)`;
      c.style.opacity = "0";
      setTimeout(() => { i++; lock = false; next(); }, good ? 420 : 900);
    }
    function finish() {
      const pass = lives > 0, stars = !pass ? 0 : lives === 3 ? 3 : lives === 2 ? 2 : 1;
      if (pass) { st.best[lv] = Math.max(st.best[lv] || 0, stars); st.lv = lv + 1; addXP(5); }
      save();
      $("#swStage").innerHTML = "";
      $("#gMsg").innerHTML = `<div class="gm-win pop"><div class="gm-stars">${"★".repeat(stars)}<i>${"★".repeat(3 - stars)}</i></div>
        <b>${pass ? `Lv.${lv} 클리어!` : "아쉬워요, 다시 한 번!"}</b><p class="small muted" style="margin:0">${ok}/${deck.length} 정답 · 최고 콤보 ${best}</p>
        <button class="btn btn-block" id="gNext" style="margin-top:12px">${pass ? "다음 단계 →" : "다시 하기"}</button></div>`;
      $("#gNext").onclick = () => { lv = st.lv; start(); };
    }
    start();
  }

  /* ---------- 🚗 주차장 탈출 (parking jam) · fr ----------
     차마다 명사가 하나. 차를 누르면 성별 쪽 출구로 달려 나가요:
     le(남성) = 왼쪽/위, la(여성) = 오른쪽/아래. 앞이 막혀 있으면 쿵! */
  function parking(ctx) {
    const { view, esc, Speech, addXP, toast, S, save } = ctx;
    const G = (S.games = S.games || {}), st = (G.fr = G.fr || { lv: 1, best: {} });
    const all = ctx.ALL_WORDS.filter((w) => /^(le|la) [^\s(/,']+$/i.test(w.de) && w.de.length <= 14);
    const N = 6;
    let lv = st.lv, cars, bumps = 0, hint = st.hint !== false, busy = false;
    const dirOf = (c) => (c.h ? (c.g === "le" ? [-1, 0] : [1, 0]) : c.g === "le" ? [0, -1] : [0, 1]);
    const cells = (c) => Array.from({ length: c.len }, (_, k) => (c.h ? [c.x + k, c.y] : [c.x, c.y + k]));
    function occ(list, skip) { const m = new Set(); list.forEach((c) => c !== skip && cells(c).forEach(([x, y]) => m.add(x + "," + y))); return m; }
    function clear(list, c) {
      const m = occ(list, c), [dx, dy] = dirOf(c);
      let [x, y] = dx < 0 || dy < 0 ? [c.x, c.y] : cells(c)[c.len - 1];
      for (;;) { x += dx; y += dy; if (x < 0 || y < 0 || x >= N || y >= N) return true; if (m.has(x + "," + y)) return false; }
    }
    function solvable(list) { let a = list.slice(); for (;;) { const f = a.find((c) => clear(a, c)); if (!f) return !a.length; a = a.filter((c) => c !== f); } }
    function build() {
      const pool = shuffle(levelPool(all, lv));
      let want = Math.min(6 + lv, 12);
      for (let tries = 0, want0 = want; tries < 1500; tries++) {
        if (tries && tries % 150 === 0 && want > 4) want--; // 잘 안 만들어지면 차를 하나씩 줄여요
        const list = [], m = new Set();
        let pi = 0;
        for (let k = 0; k < want * 6 && list.length < want; k++) {
          const h = Math.random() < 0.5, len = Math.random() < 0.25 ? 3 : 2;
          const x = (Math.random() * (h ? N - len + 1 : N)) | 0, y = (Math.random() * (h ? N : N - len + 1)) | 0;
          const c = { h, len, x, y };
          if (cells(c).some(([a, b]) => m.has(a + "," + b))) continue;
          const w = pool[pi++ % pool.length];
          Object.assign(c, { g: w.de.slice(0, 2).toLowerCase(), word: w.de.slice(3), full: w.de, ko: w.ko, id: list.length });
          cells(c).forEach(([a, b]) => m.add(a + "," + b));
          list.push(c);
        }
        if (list.length < want - 1 || !solvable(list)) continue;
        if (tries < 1200 && list.filter((c) => clear(list, c)).length > Math.max(2, list.length / 3)) continue; // 너무 쉬우면 다시
        cars = list; bumps = 0; return;
      }
      cars = []; // 거의 없음
    }
    function draw() {
      view.innerHTML = `
        <div class="gm-top"><a class="x" href="#/game" aria-label="나가기">✕</a><div class="gm-title">🚗 주차장 탈출 <b>Lv.${lv}</b></div><button class="gm-ico" id="gNew" aria-label="새로 섞기">⟳</button></div>
        <p class="gm-sub">차를 누르면 출구로 달려요 · <b style="color:#3F7BD9">le</b> ← ↑ · <b style="color:#D9534F">la</b> → ↓</p>
        <div class="pk-wrap"><span class="pk-gate l">le</span><span class="pk-gate t">le</span><span class="pk-gate r">la</span><span class="pk-gate b">la</span>
          <div class="pk-board" id="pk" lang="fr">${cars.map((c) => {
            const [dx, dy] = dirOf(c), arrow = dx < 0 ? "←" : dx > 0 ? "→" : dy < 0 ? "↑" : "↓";
            return `<button class="pk-car ${c.h ? "h" : "v"} ${hint ? c.g : ""}" data-id="${c.id}" style="--x:${c.x};--y:${c.y};--len:${c.len}"><span>${esc(c.word)}</span>${hint ? `<i>${arrow}</i>` : ""}</button>`;
          }).join("")}</div></div>
        <div class="gm-foot"><span>남은 차 ${cars.length}</span><label class="gm-tog"><input type="checkbox" id="gHint" ${hint ? "checked" : ""}/> 색·화살표 힌트</label></div>
        <div id="gMsg"></div>`;
      $$(".pk-car", view).forEach((b) => (b.onclick = () => tap(+b.dataset.id, b)));
      $("#gNew").onclick = () => { build(); draw(); };
      $("#gHint").onchange = (e) => { hint = st.hint = e.target.checked; save(); draw(); };
    }
    function tap(id, el) {
      if (busy) return;
      const c = cars.find((x) => x.id === id);
      if (!c) return;
      const [dx, dy] = dirOf(c);
      if (!clear(cars, c)) {
        bumps++;
        el.style.setProperty("--bx", dx * 8 + "px"); el.style.setProperty("--by", dy * 8 + "px");
        el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
        if (navigator.vibrate) navigator.vibrate(30);
        if (!hint) toast(`${c.full} → ${c.g === "le" ? "왼쪽·위" : "오른쪽·아래"}로 가요`);
        return;
      }
      busy = true;
      Speech.speak(c.full);
      el.classList.add("go", c.g);
      el.style.setProperty("--gx", dx * 7 + ""); el.style.setProperty("--gy", dy * 7 + "");
      setTimeout(() => {
        cars = cars.filter((x) => x !== c); busy = false;
        if (!cars.length) return finish();
        el.remove(); $(".gm-foot span", view).textContent = `남은 차 ${cars.length}`;
      }, 380);
    }
    function finish() {
      const stars = bumps === 0 ? 3 : bumps <= 2 ? 2 : 1;
      st.best[lv] = Math.max(st.best[lv] || 0, stars); st.lv = lv + 1; save(); addXP(5);
      draw();
      $("#gMsg").innerHTML = `<div class="gm-win pop"><div class="gm-stars">${"★".repeat(stars)}<i>${"★".repeat(3 - stars)}</i></div><b>Lv.${lv} 주차장 탈출!</b>
        <p class="small muted" style="margin:0">쿵 ${bumps}번 · <b style="color:#3F7BD9">le</b>는 ←↑, <b style="color:#D9534F">la</b>는 →↓</p>
        <button class="btn btn-block" id="gNext" style="margin-top:12px">다음 주차장 →</button></div>`;
      $("#gNext").onclick = () => { lv = st.lv; build(); draw(); };
    }
    build(); draw();
  }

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
        if (g.id === "park") return parking(ctx);
        if (g.id === "swipe") return huSwipe(ctx);
      }
      return home(ctx);
    },
  };
})();
