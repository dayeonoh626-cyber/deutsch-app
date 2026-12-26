/* 🎮 미니게임 — 언어마다 다른 '생각 없이' 하는 게임
   de 🧪 단어 병 정렬(der·die·das 물 옮기기) · fr 🚗 주차장 탈출(le/la 출구)
   hu 🛒 진열대 정리(주제별 단어 3개) · zh 🀄 한자·병음·뜻 타일 3개 맞추기 · ja 🔗 가나 잇기(플로우)
   공통: 화면 꽉 채우는 배치(판은 가운데, 버튼·트레이는 엄지 높이), 효과음(끄기 가능),
   +점수 팝업, 콤보·피버, 결과는 가운데 창 + 색종이 */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const LIST = {
    de: { id: "sort", emoji: "🧪", name: "단어 병 정렬", desc: "같은 관사(der·die·das)끼리 병에 모아요" },
    fr: { id: "park", emoji: "🚗", name: "주차장 탈출", desc: "le 차는 왼쪽·위로, la 차는 오른쪽·아래로 빠져나가요" },
    hu: { id: "shelf", emoji: "🛒", name: "진열대 정리", desc: "같은 주제 단어 3개를 한 칸에 모으면 쏙!" },
    ja: { id: "flow", emoji: "🔗", name: "가나 잇기", desc: "같은 소리 히라가나·가타카나를 선으로 이어 판을 채워요" },
    zh: { id: "tiles", emoji: "🀄", name: "한자 타일 3개 맞추기", desc: "한자·병음·뜻 타일 3개를 트레이에 모으면 펑!" },
  };
  const gameOf = (code) => LIST[code] || (window.GAME_EXT && GAME_EXT[code] && GAME_EXT[code].meta) || null;
  const LVS = [...(window.VOCAB && VOCAB.FUN ? ["FUN"] : []), "A1", "A2", "B1", "B2", "C1", "C2"];
  const levelPool = (words, lv, per = 3) => { const top = Math.min(LVS.length - 1, Math.floor((lv - 1) / per)); return words.filter((w) => { const i = LVS.indexOf(w.level); return i >= 0 && i <= top; }); };

  /* ---------- 공통: 효과음 ---------- */
  const MUTE = "mallang-game-mute";
  let ac = null;
  function tone(freqs, { dur = 0.12, type = "sine", gap = 0.07, vol = 0.12, slide = 0 } = {}) {
    if (localStorage.getItem(MUTE) === "1") return;
    try { window.Speech && Speech.hold && Speech.hold(); } catch (e) {}
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state !== "running") ac.resume();
      freqs.forEach((f, k) => {
        const t = ac.currentTime + k * gap, o = ac.createOscillator(), g = ac.createGain();
        o.type = type; o.frequency.setValueAtTime(f, t);
        if (slide) o.frequency.exponentialRampToValueAtTime(f * slide, t + dur);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol * (window.Speech && Speech.fxGain ? Speech.fxGain() : 1), t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + 0.02);
      });
    } catch (e) {}
  }
  const FX = {
    tap: () => tone([520], { dur: 0.05, vol: 0.06 }),
    good: (c = 0) => tone([660 * Math.pow(1.06, Math.min(c, 12)), 880 * Math.pow(1.06, Math.min(c, 12))], { dur: 0.1 }),
    bad: () => tone([180, 140], { dur: 0.14, type: "square", vol: 0.05 }),
    vroom: () => tone([140], { dur: 0.35, type: "sawtooth", vol: 0.05, slide: 2.4 }),
    pour: () => tone([400], { dur: 0.18, type: "triangle", vol: 0.08, slide: 1.6 }),
    win: () => tone([523, 659, 784, 1047], { dur: 0.18, gap: 0.11 }),
  };
  const buzz = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

  /* ---------- 공통: 화면 틀·팝업·결과 창 ---------- */
  function topBar(icon, title, lv, extra = "") {
    const m = localStorage.getItem(MUTE) === "1";
    return `<div class="gm-top"><a class="x" href="#/game" aria-label="나가기">✕</a><div class="gm-title">${icon} ${title} <b>Lv.${lv}</b></div>
      ${extra}<button class="gm-ico" id="gMute" aria-label="소리">${m ? "🔇" : "🔊"}</button></div>`;
  }
  function bindTop(view) {
    const b = $("#gMute", view);
    if (b) b.onclick = () => { const m = localStorage.getItem(MUTE) === "1"; localStorage.setItem(MUTE, m ? "0" : "1"); b.textContent = m ? "🔊" : "🔇"; };
  }
  function floatAt(el, html, cls = "") {
    if (!el) return;
    const r = el.getBoundingClientRect(), f = document.createElement("span");
    f.className = "gm-float " + cls; f.innerHTML = html;
    f.style.left = r.left + r.width / 2 + "px"; f.style.top = r.top + r.height / 2 + "px";
    document.body.appendChild(f);
    setTimeout(() => f.remove(), 900);
  }
  function modal({ stars = 0, win = true, title, sub = "", body = "", next, onNext }) {
    const old = $(".gm-modal"); if (old) old.remove();
    const m = document.createElement("div");
    m.className = "gm-modal";
    const conf = win ? `<div class="gm-conf">${Array.from({ length: 28 }, (_, k) => `<i style="--a:${(k / 28) * 360}deg;--d:${110 + (k % 5) * 26}px;--c:${["#C4532F", "#3F7BD9", "#3FA66B", "#B8892B", "#D9534F"][k % 5]}"></i>`).join("")}</div>` : "";
    m.innerHTML = `<div class="gm-sheet pop">${conf}
      ${win ? `<div class="gm-stars">${"★".repeat(stars)}<i>${"★".repeat(3 - stars)}</i></div>` : `<div class="gm-big">😵</div>`}
      <b class="gm-mt">${title}</b>${sub ? `<p class="gm-ms">${sub}</p>` : ""}${body}
      <button class="btn btn-block" id="gNext">${next}</button><a class="btn btn-ghost btn-block" href="#/game" style="margin-top:8px">그만하기</a></div>`;
    document.body.appendChild(m);
    $("#gNext", m).onclick = () => { m.remove(); onNext(); };
    if (win) { FX.win(); buzz([40, 40, 80]); } else { FX.bad(); buzz(120); }
    return m;
  }
  const clearModal = () => { const m = $(".gm-modal"); if (m) m.remove(); $$(".gm-float").forEach((x) => x.remove()); };
  // 다른 파일(js/games-*.js)의 게임도 같은 도구를 써요: window.GAME_EXT[언어] = { meta:{id,emoji,name,desc}, run(ctx) }
  window.GameKit = { $, $$, shuffle, LVS, levelPool, FX, buzz, topBar, bindTop, floatAt, modal, clearModal, MUTE };

  /* ---------- 🀄 타일 3개 맞추기 · zh ----------
     같은 단어의 [한자] [병음] [뜻] 세 장을 트레이(7칸)에 모으면 펑. 칸마다 쌓여 있어 맨 위만 눌러요. */
  function tileMatch(ctx) {
    const { view, esc, Speech, addXP, S, save } = ctx;
    const G = (S.games = S.games || {}), st = (G.zh = G.zh || { lv: 1, best: {} });
    const all = ctx.ALL_WORDS.filter((w) => w.py && /^[一-鿿]{1,3}$/.test(w.de));
    const SLOTS = 7;
    let lv, stacks, tray, left, undo, mix, score, combo, sinceMatch, learned;
    const meaning = (ko) => { const k = String(ko).replace(/\(.*?\)/g, "").split(/[,·/;]/)[0].trim(); return k.length > 6 ? k.slice(0, 5) + "…" : k; };
    function build() {
      lv = st.lv;
      const n = Math.min(5 + lv, 14);
      const seen = new Set(), ws = shuffle(levelPool(all, lv, 3)).filter((w) => { const m = meaning(w.ko); if (seen.has(w.de) || seen.has(m)) return false; seen.add(w.de); seen.add(m); return true; }).slice(0, n);
      const tiles = shuffle(ws.flatMap((w, k) => [{ k, t: 0, s: w.de, w }, { k, t: 1, s: w.py, w }, { k, t: 2, s: meaning(w.ko), w }]));
      const cells = Math.min(12, Math.ceil(tiles.length / 2));
      stacks = Array.from({ length: cells }, () => []);
      tiles.forEach((x, i) => stacks[i % cells].push(x));
      tray = []; left = tiles.length; undo = 1; mix = 1; score = 0; combo = 0; sinceMatch = 0; learned = [];
    }
    const tileHtml = (x, i, depth) => `<button class="tm-tile t${x.t}${x.t === 0 && x.s.length > 2 ? " l3" : ""}" data-i="${i}" data-k="${x.k}" lang="${x.t === 2 ? "ko" : "zh"}"><span>${esc(x.s)}</span>${depth > 1 ? `<i class="tm-depth">${"•".repeat(Math.min(depth - 1, 4))}</i>` : ""}</button>`;
    function draw(cleared) {
      view.innerHTML = `
        ${topBar("🀄", "타일 맞추기", lv, `<span class="gm-score" id="gScore">${score}</span>`)}
        <div class="gm-main">
          <div class="tm-learn" id="gLearn">${learned.length ? `<b lang="zh">${esc(learned[0].de)}</b> ${esc(learned[0].py)} · ${esc(learned[0].ko)}` : `같은 단어의 <b>한자 · 병음 · 뜻</b> 3장을 모아요`}</div>
          <div class="tm-board">${stacks.map((s, i) => (s.length ? tileHtml(s[s.length - 1], i, s.length) : `<span class="tm-empty"></span>`)).join("")}</div>
        </div>
        <div class="gm-bottom">
          <div class="tm-tray${tray.length >= SLOTS - 2 ? " warn" : ""}">${Array.from({ length: SLOTS }, (_, i) => (tray[i] ? `<span data-k="${tray[i].k}" class="tm-slot t${tray[i].t}${cleared && cleared.includes(tray[i]) ? " out" : ""}">${esc(tray[i].s)}</span>` : `<span class="tm-slot e"></span>`)).join("")}</div>
          <div class="gm-boost"><button id="gUndo" ${undo && tray.length ? "" : "disabled"}>↶ 되돌리기 <i>${undo}</i></button><button id="gMix" ${mix ? "" : "disabled"}>🔀 섞기 <i>${mix}</i></button><span>남은 ${left}</span></div>
        </div>`;
      bindTop(view);
      $$(".tm-tile", view).forEach((b) => (b.onclick = () => pick(+b.dataset.i, b)));
      $("#gUndo").onclick = () => { if (!undo || !tray.length) return; const x = tray.pop(); stacks[x.from].push(x); undo--; draw(); };
      $("#gMix").onclick = () => { if (!mix) return; mix--; const flat = shuffle(stacks.flat()); stacks = stacks.map(() => []); flat.forEach((x, i) => stacks[i % stacks.length].push(x)); FX.pour(); draw(); };
    }
    let busy = false;
    function pick(i, el) {
      if (busy || tray.length >= SLOTS) return;
      FX.tap();
      const x = stacks[i].pop(); x.from = i; sinceMatch++;
      const at = tray.map((y) => y.k).lastIndexOf(x.k);
      if (at >= 0) tray.splice(at + 1, 0, x); else tray.push(x);
      const same = tray.filter((y) => y.k === x.k);
      if (same.length === 3) {
        busy = true;
        combo = sinceMatch <= 3 ? combo + 1 : 1; sinceMatch = 0;
        const pts = 100 * combo; score += pts;
        draw(same);
        FX.good(combo); buzz(25);
        floatAt($(".tm-tray", view), `+${pts}${combo > 1 ? ` <small>콤보 ×${combo}</small>` : ""}`, combo > 2 ? "hot" : "");
        Speech.speak(x.w.de);
        learned.unshift(x.w);
        setTimeout(() => {
          tray = tray.filter((y) => y.k !== x.k); left -= 3; busy = false;
          draw();
          if (!left) finish(true);
        }, 420);
        return;
      }
      draw();
      if (tray.length >= SLOTS) finish(false);
    }
    function finish(win) {
      const stars = win ? (undo && mix ? 3 : undo || mix ? 2 : 1) : 0;
      if (win) { st.best[lv] = Math.max(st.best[lv] || 0, stars); st.lv = lv + 1; st.hi = Math.max(st.hi || 0, score); addXP(5); }
      save();
      const list = learned.slice(0, 8).map((w) => `<span lang="zh"><b>${esc(w.de)}</b> ${esc(w.py)}</span>`).join("");
      modal({ win, stars, title: win ? `Lv.${lv} 클리어!` : "트레이가 꽉 찼어요", sub: win ? `점수 ${score} · 최고 ${st.hi}` : "짝이 나올 때까지 기다렸다가 골라 보세요", body: list ? `<div class="gm-words">${list}</div>` : "", next: win ? "다음 단계 →" : "다시 하기", onNext: () => { build(); draw(); } });
    }
    build(); draw();
  }

  /* ---------- 🛒 진열대 정리 · hu ----------
     같은 주제(음식·동물·옷…) 단어 3개를 한 칸에 모으면 쏙 사라져요. 앞줄이 비면 뒤에 있던 단어들이 앞으로 나와요. */
  function shelfSort(ctx) {
    const { view, esc, Speech, addXP, S, save } = ctx;
    const G = (S.games = S.games || {}), st = (G.hu = G.hu && G.hu.v === 2 ? G.hu : { v: 2, lv: 1, best: {} });
    const GROUPS = { food: "🍎 음식", people: "👨‍👩‍👧 사람", body: "💪 몸", shop: "👕 옷·쇼핑", nature: "🌿 자연·동물", travel: "✈️ 여행·장소", school: "🎓 학교", home: "🏠 집", tech: "💻 기술", work: "💼 일" };
    const NOT = new Set(["feel", "verb", "dir", "time", "num", "cal"]);
    const byGroup = {};
    for (const w of ctx.ALL_WORDS) {
      if (!/^[a-záéíóöőúüű]{2,11}$/.test(w.de) || LVS.indexOf(w.level) < 0) continue;
      const cs = window.WORD_CATS ? WORD_CATS.catsOf(w) : [];
      const gs = cs.filter((c) => GROUPS[c]);
      const k = String(w.ko).split(/[,(·]/)[0].trim();
      if (gs.length !== 1 || cs.some((c) => NOT.has(c)) || /(다|게|히|한|운|은|는|인|런|적|른|픈|쁜|진|된)$/.test(k)) continue;
      (byGroup[gs[0]] = byGroup[gs[0]] || []).push(w);
    }
    const SH = 5;
    let lv, shelves, sel, moves, par, cleared, mix, hint = st.hint !== false, busy = false, combo, score;
    const meaning = (ko) => { const k = String(ko).replace(/\(.*?\)/g, "").split(/[,·/;]/)[0].trim(); return k.length > 7 ? k.slice(0, 6) + "…" : k; };
    function build() {
      lv = st.lv; sel = null; moves = 0; cleared = []; mix = 1; combo = 0; score = 0;
      const K = Math.min(3 + lv, 10);
      const top = Math.min(LVS.length - 1, Math.floor((lv - 1) / 3));
      const okLv = (w) => LVS.indexOf(w.level) <= top;
      const gids = shuffle(Object.keys(byGroup).filter((g) => byGroup[g].filter(okLv).length >= 3));
      const items = [];
      const per = Math.ceil(K / gids.length);   // 주제가 모자라면 같은 주제가 두 세트
      let k = 0;
      for (const g of gids) {
        const ws = shuffle(byGroup[g].filter(okLv));
        for (let r = 0; r < per && k < K && ws.length >= 3 * (r + 1); r++, k++) ws.slice(r * 3, r * 3 + 3).forEach((w) => items.push({ g, w, id: items.length }));
      }
      par = items.length + 2;
      for (let tries = 0; tries < 50; tries++) {
        const mixd = shuffle(items);
        const front = Math.min(mixd.length, SH * 3 - 3);
        shelves = Array.from({ length: SH }, () => ({ row: [null, null, null], back: [] }));
        const slots = shuffle(Array.from({ length: SH * 3 }, (_, i) => i)).slice(0, front);
        mixd.slice(0, front).forEach((it, i) => { const s = slots[i]; shelves[(s / 3) | 0].row[s % 3] = it; });
        const rest = mixd.slice(front);
        for (let i = 0; i < rest.length; i += 3) shelves[(Math.random() * SH) | 0].back.push(rest.slice(i, i + 3));
        if (!shelves.some(full)) return;
      }
    }
    const full = (s) => s.row.every((x) => x) && s.row.every((x) => x.g === s.row[0].g);
    const left = () => shelves.reduce((n, s) => n + s.row.filter(Boolean).length + s.back.reduce((m, l) => m + l.length, 0), 0);
    function draw(pop) {
      view.innerHTML = `
        ${topBar("🛒", "진열대 정리", lv, `<span class="gm-score" id="gScore">${score}</span>`)}
        <div class="gm-main">
          <p class="gm-sub center">같은 <b>주제</b> 3개를 한 칸에! 단어 → 빈 자리 순서로 눌러요</p>
          <div class="sh-wrap" lang="hu">${shelves.map((s, si) => `
            <div class="sh-shelf${pop === si ? " pop" : ""}">
              ${s.back.length ? `<div class="sh-back">${s.back[0].map((x) => `<span>${esc(x.w.de)}</span>`).join("")}<i>${"•".repeat(Math.min(s.back.length, 4))}</i></div>` : ""}
              <div class="sh-row">${s.row.map((x, k) => x
                ? `<button class="sh-item${sel && sel.s === si && sel.k === k ? " sel" : ""}" data-s="${si}" data-k="${k}" data-g="${x.g}">${hint ? `<i class="sh-g">${GROUPS[x.g].split(" ")[0]}</i>` : ""}<b>${esc(x.w.de)}</b>${hint ? `<small>${esc(meaning(x.w.ko))}</small>` : ""}</button>`
                : `<button class="sh-slot" data-s="${si}" data-k="${k}" aria-label="빈 자리"></button>`).join("")}</div>
            </div>`).join("")}</div>
          <div class="sh-done">${cleared.slice(-4).map((c) => `<span>${GROUPS[c.g]} · <b lang="hu">${c.ws.map((w) => esc(w.de)).join(" · ")}</b></span>`).join("")}</div>
        </div>
        <div class="gm-bottom"><div class="gm-boost"><button id="gMix" ${mix ? "" : "disabled"}>🔀 섞기 <i>${mix}</i></button><span>남은 ${left()}</span><label class="gm-tog"><input type="checkbox" id="gHint" ${hint ? "checked" : ""}/> 뜻 보기</label></div></div>`;
      bindTop(view);
      $$(".sh-item", view).forEach((b) => (b.onclick = () => pick(+b.dataset.s, +b.dataset.k)));
      $$(".sh-slot", view).forEach((b) => (b.onclick = () => drop(+b.dataset.s, +b.dataset.k)));
      $("#gHint").onchange = (e) => { hint = st.hint = e.target.checked; save(); draw(); };
      $("#gMix").onclick = () => {
        if (!mix || busy) return; mix--; sel = null;
        const its = shuffle(shelves.flatMap((s) => s.row.filter(Boolean)));
        const pos = shuffle(shelves.flatMap((s, si) => [0, 1, 2].map((k) => [si, k])));
        shelves.forEach((s) => (s.row = [null, null, null]));
        its.forEach((it, i) => { const [si, k] = pos[i]; shelves[si].row[k] = it; });
        FX.pour(); draw(); settle();
      };
    }
    function pick(si, k) {
      if (busy) return;
      const it = shelves[si].row[k];
      if (sel && sel.s === si && sel.k === k) { sel = null; draw(); return; }
      sel = { s: si, k }; FX.tap(); Speech.speak(it.w.de); draw();
    }
    function drop(si, k) {
      if (busy || !sel) return;
      const from = shelves[sel.s], it = from.row[sel.k];
      from.row[sel.k] = null; shelves[si].row[k] = it; sel = null; moves++;
      FX.pour();
      settle(si);
    }
    function settle(focus) {
      const hit = shelves.findIndex(full);
      if (hit >= 0) {
        busy = true;
        const s = shelves[hit], ws = s.row.map((x) => x.w), g = s.row[0].g;
        combo = moves - (settle.last || 0) <= 2 ? combo + 1 : 1; settle.last = moves;
        const pts = 100 * combo; score += pts;
        draw(hit);
        const el = $$(".sh-shelf", view)[hit];
        FX.good(combo); buzz(25);
        floatAt(el, `${GROUPS[g]} +${pts}${combo > 1 ? ` <small>콤보 ×${combo}</small>` : ""}`, combo > 2 ? "hot" : "");
        Speech.speak(ws.map((w) => w.de).join(", "));
        setTimeout(() => {
          cleared.push({ g, ws }); s.row = [null, null, null];
          if (s.back.length) s.row = s.back.shift().concat([null, null, null]).slice(0, 3);
          busy = false; draw(); settle();
        }, 520);
        return;
      }
      shelves.forEach((s) => { if (s.row.every((x) => !x) && s.back.length) s.row = s.back.shift().concat([null, null, null]).slice(0, 3); });
      const hidden = shelves.reduce((n, s) => n + s.back.reduce((m, l) => m + l.length, 0), 0);
      const empties = shelves.reduce((n, s) => n + s.row.filter((x) => !x).length, 0);
      if (hidden && empties - hidden >= 1) {
        // 자기 선반 빈자리부터 채우고, 남으면 다른 선반으로
        const rest = [];
        shelves.forEach((s) => { const its = s.back.flat(); s.back = []; s.row = s.row.map((x) => x || its.shift() || null); rest.push(...its); });
        shelves.forEach((s) => { s.row = s.row.map((x) => x || rest.shift() || null); });
        return settle();
      }
      draw();
      if (!left()) return finish(true);
      const free = shelves.reduce((n, s) => n + s.row.filter((x) => !x).length, 0);
      if (!free && !mix) finish(false);
    }
    function finish(win) {
      const stars = win ? (moves <= par ? 3 : moves <= par * 1.4 ? 2 : 1) : 0;
      if (win) { st.best[lv] = Math.max(st.best[lv] || 0, stars); st.lv = lv + 1; st.hi = Math.max(st.hi || 0, score); addXP(5); }
      save();
      const list = cleared.map((c) => `<span>${GROUPS[c.g].split(" ")[0]} <b lang="hu">${c.ws.map((w) => esc(w.de)).join(" · ")}</b></span>`).join("");
      modal({ win, stars, title: win ? `Lv.${lv} 진열 끝!` : "진열대가 꽉 찼어요", sub: win ? `움직임 ${moves}번 (목표 ${par}) · 점수 ${score}` : "빈 자리를 남겨 두면서 모아 보세요", body: list ? `<div class="gm-words">${list}</div>` : "", next: win ? "다음 단계 →" : "다시 하기", onNext: () => { build(); draw(); } });
    }
    build(); draw();
  }

  /* ---------- 🔗 가나 잇기 (플로우) · ja ----------
     같은 소리의 히라가나 ↔ 가타카나(높은 레벨은 한자 단어 ↔ 읽기)를 선으로 이어요. 선끼리 겹치면 안 되고, 판을 다 채우면 클리어.
     판은 '모든 칸을 한 번씩 지나는 길'을 무작위로 꼬아(backbite) 잘라 만들어서 항상 풀 수 있어요. */
  const KANA = "あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をwo んn"
    .split(" ").map((x) => [x[0], x.slice(1)]);
  const DAKU = "がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo"
    .split(" ").map((x) => [x[0], x.slice(1)]);
  const kata = (h) => String.fromCharCode(h.charCodeAt(0) + 0x60);
  const FLOW_C = ["#D9534F", "#3F7BD9", "#3FA66B", "#E3A21A", "#8C6CF2", "#E0699B", "#2BB3B1", "#B8742E", "#5B6472", "#9CBF2B"];
  function flowFree(ctx) {
    const { view, esc, Speech, addXP, S, save } = ctx;
    const G = (S.games = S.games || {}), st = (G.ja = G.ja || { lv: 1, best: {} });
    const words = ctx.ALL_WORDS.filter((w) => w.py && w.level === "A1" && w.de.length <= 2 && w.py.length <= 4 && /[一-鿿]/.test(w.de));
    let lv, N, pairs, ends, paths, owner, cur = null, strokes, hint = st.hint !== false, done, learned;
    const nb = (c) => { const x = c % N, y = (c / N) | 0, r = []; if (x) r.push(c - 1); if (x < N - 1) r.push(c + 1); if (y) r.push(c - N); if (y < N - 1) r.push(c + N); return r; };
    function hamPath() {
      let p = []; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) p.push(y * N + (y % 2 ? N - 1 - x : x));
      for (let k = 0; k < N * N * 12; k++) {
        if (Math.random() < 0.5) p.reverse();
        const end = p[p.length - 1], cand = nb(end).filter((c) => c !== p[p.length - 2]);
        const j = p.indexOf(cand[(Math.random() * cand.length) | 0]);
        p = p.slice(0, j + 1).concat(p.slice(j + 1).reverse());
      }
      return p;
    }
    function build() {
      lv = st.lv; N = lv <= 2 ? 5 : lv <= 5 ? 6 : 7; strokes = 0; done = new Set(); learned = []; cur = null;
      const maxL = N + 1, p = hamPath(), segs = [];
      for (let i = 0; i < p.length;) { const L = Math.min(p.length - i, 3 + ((Math.random() * (maxL - 2)) | 0)); segs.push(p.slice(i, i + L)); i += L; }
      if (segs[segs.length - 1].length < 3) { const t = segs.pop(); segs[segs.length - 1] = segs[segs.length - 1].concat(t); }
      const useWords = lv >= 6 && words.length >= segs.length;
      const src = shuffle(useWords ? words : lv >= 4 ? KANA.concat(DAKU) : KANA).slice(0, segs.length);
      pairs = segs.map((s, i) => {
        const x = src[i];
        const pr = useWords ? { a: x.de, b: x.py, say: x.de, note: x.ko } : { a: x[0], b: kata(x[0]), say: x[0], note: x[1] };
        return Object.assign(pr, { c: FLOW_C[i % FLOW_C.length], cells: [s[0], s[s.length - 1]] });
      });
      ends = {}; pairs.forEach((pr, i) => { ends[pr.cells[0]] = { i, t: pr.a }; ends[pr.cells[1]] = { i, t: pr.b }; });
      paths = pairs.map(() => []); owner = new Array(N * N).fill(-1);
    }
    const complete = (i) => { const p = paths[i]; return p.length > 1 && pairs[i].cells.includes(p[0]) && pairs[i].cells.includes(p[p.length - 1]) && p[0] !== p[p.length - 1]; };
    function setPath(i, p) { paths[i].forEach((c) => owner[c] === i && (owner[c] = -1)); paths[i] = p; p.forEach((c) => (owner[c] = i)); }
    function cut(i, c) { const k = paths[i].indexOf(c); if (k >= 0) setPath(i, paths[i].slice(0, k)); }
    const filled = () => owner.filter((o) => o >= 0).length;
    function draw() {
      const cs = 100 / N;
      const lines = paths.map((p, i) => p.length > 1 ? `<polyline points="${p.map((c) => `${(c % N + 0.5) * cs},${(((c / N) | 0) + 0.5) * cs}`).join(" ")}" stroke="${pairs[i].c}"/>` : "").join("");
      view.innerHTML = `
        ${topBar("🔗", "가나 잇기", lv)}
        <div class="gm-main">
          <p class="gm-sub center">같은 소리끼리 선으로 이어요 · 선은 겹치면 안 되고 <b>모든 칸</b>을 채워야 해요</p>
          <div class="fl-board" id="flB" style="--n:${N}" lang="ja">
            ${Array.from({ length: N * N }, (_, c) => {
              const e = ends[c], o = owner[c];
              return `<div class="fl-cell${o >= 0 ? " on" : ""}" style="${o >= 0 ? `--pc:${pairs[o].c}` : ""}">${e ? `<span class="fl-dot${hint || done.has(e.i) ? " hint" : ""}${e.t.length > 1 ? " long" : ""}" style="--dc:${pairs[e.i].c}">${esc(e.t)}</span>` : ""}</div>`;
            }).join("")}
            <svg class="fl-svg" viewBox="0 0 100 100" preserveAspectRatio="none">${lines}</svg>
          </div>
          <div class="fl-learn">${learned.slice(-5).map((p) => `<span style="--dc:${p.c}"><b>${esc(p.a)}</b>–<b>${esc(p.b)}</b> <small>${esc(p.note)}</small></span>`).join("")}</div>
        </div>
        <div class="gm-bottom"><div class="gm-boost"><button id="gReset">⟲ 지우기</button><button id="gNew">⟳ 새 판</button><span>${done.size}/${pairs.length} · ${Math.round((filled() / (N * N)) * 100)}%</span><label class="gm-tog"><input type="checkbox" id="gHint" ${hint ? "checked" : ""}/> 색 힌트</label></div></div>`;
      bindTop(view);
      $("#gReset").onclick = () => { paths.forEach((_, i) => setPath(i, [])); done.clear(); draw(); };
      $("#gNew").onclick = () => { build(); draw(); };
      $("#gHint").onchange = (e) => { hint = st.hint = e.target.checked; save(); draw(); };
      const B = $("#flB");
      const cellAt = (e) => { const r = B.getBoundingClientRect(), x = Math.floor(((e.clientX - r.left) / r.width) * N), y = Math.floor(((e.clientY - r.top) / r.height) * N); return x < 0 || y < 0 || x >= N || y >= N ? -1 : y * N + x; };
      B.onpointerdown = (e) => {
        const c = cellAt(e); if (c < 0) return;
        if (ends[c]) { const i = ends[c].i; setPath(i, [c]); done.delete(i); cur = i; }
        else if (owner[c] >= 0) { const i = owner[c]; setPath(i, paths[i].slice(0, paths[i].indexOf(c) + 1)); done.delete(i); cur = i; }
        else return;
        B.setPointerCapture(e.pointerId); strokes++; FX.tap(); redraw();
      };
      B.onpointermove = (e) => { if (cur == null) return; const c = cellAt(e); if (c >= 0) step(c); };
      B.onpointerup = B.onpointercancel = () => { if (cur == null) return; cur = null; draw(); check(); };
    }
    function redraw() { const y = window.scrollY; draw(); window.scrollTo(0, y); }
    function step(c) {
      const i = cur, p = paths[i], tail = p[p.length - 1];
      if (c === tail) return;
      const k = p.indexOf(c);
      if (k >= 0) { setPath(i, p.slice(0, k + 1)); done.delete(i); return redraw(); }
      if (complete(i) || !nb(tail).includes(c)) return;
      const e = ends[c];
      if (e && e.i !== i) return;
      if (owner[c] >= 0 && owner[c] !== i) { const j = owner[c]; cut(j, c); done.delete(j); }
      setPath(i, p.concat([c]));
      if (e && complete(i)) {
        done.add(i); const pr = pairs[i];
        if (!learned.includes(pr)) learned.push(pr);
        FX.good(done.size); buzz(20); Speech.speak(pr.say);
        cur = null; redraw(); return check();
      }
      redraw();
    }
    function check() {
      if (done.size !== pairs.length) return;
      if (filled() < N * N) { const s = $(".gm-boost span", view); if (s) s.innerHTML = "<b style='color:var(--accent)'>빈 칸도 모두 채워요!</b>"; return; }
      const stars = strokes <= pairs.length + 1 ? 3 : strokes <= pairs.length * 2 ? 2 : 1;
      st.best[lv] = Math.max(st.best[lv] || 0, stars); st.lv = lv + 1; save(); addXP(5);
      const list = pairs.map((p) => `<span><b lang="ja">${esc(p.a)}</b> ${esc(p.b)} <small>${esc(p.note)}</small></span>`).join("");
      modal({ stars, title: `Lv.${lv} 다 이었어요!`, sub: `선 그은 횟수 ${strokes}번`, body: `<div class="gm-words">${list}</div>`, next: "다음 단계 →", onNext: () => { build(); draw(); } });
    }
    build(); draw();
  }

  /* ---------- 🚗 주차장 탈출 · fr ----------
     차를 누르면 성별 쪽 출구로: le = ←↑, la = →↓. 앞이 막혀 있으면 쿵! */
  function parking(ctx) {
    const { view, esc, Speech, addXP, toast, S, save } = ctx;
    const G = (S.games = S.games || {}), st = (G.fr = G.fr || { lv: 1, best: {} });
    const all = ctx.ALL_WORDS.filter((w) => /^(le|la) [^\s(/,']+$/i.test(w.de) && w.de.length <= 14);
    const N = 6;
    let lv, cars, bumps, hint = st.hint !== false, busy = false, combo, score, total;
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
      lv = st.lv; bumps = 0; combo = 0; score = 0;
      const pool = shuffle(levelPool(all, lv));
      let want = Math.min(6 + lv, 12);
      for (let tries = 0; tries < 1500; tries++) {
        if (tries && tries % 150 === 0 && want > 4) want--;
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
        if (tries < 1200 && list.filter((c) => clear(list, c)).length > Math.max(2, list.length / 3)) continue;
        cars = list; total = list.length; return;
      }
      cars = []; total = 0;
    }
    function draw() {
      view.innerHTML = `
        ${topBar("🚗", "주차장 탈출", lv, `<span class="gm-score" id="gScore">${score}</span>`)}
        <div class="gm-main">
          <p class="gm-sub center"><b style="color:#3F7BD9">le</b> 차는 ← ↑ · <b style="color:#D9534F">la</b> 차는 → ↓ 로 빠져나가요</p>
          <div class="pk-wrap"><span class="pk-gate l">le</span><span class="pk-gate t">le</span><span class="pk-gate r">la</span><span class="pk-gate b">la</span>
            <div class="pk-board" id="pk" lang="fr">${cars.map((c) => {
              const [dx, dy] = dirOf(c), arrow = dx < 0 ? "←" : dx > 0 ? "→" : dy < 0 ? "↑" : "↓";
              return `<button class="pk-car ${c.h ? "h" : "v"} ${hint ? c.g : ""}" data-id="${c.id}" style="--x:${c.x};--y:${c.y};--len:${c.len}"><span>${esc(c.word)}</span>${hint ? `<i>${arrow}</i>` : ""}</button>`;
            }).join("")}</div></div>
          <div class="pk-combo" id="pkC"></div>
        </div>
        <div class="gm-bottom"><div class="gm-foot"><span id="pkLeft">남은 차 ${cars.length}/${total}</span><button class="gm-pill" id="gNew">⟳ 새 주차장</button><label class="gm-tog"><input type="checkbox" id="gHint" ${hint ? "checked" : ""}/> 힌트</label></div></div>`;
      bindTop(view);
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
        bumps++; combo = 0; FX.bad(); buzz(30);
        el.style.setProperty("--bx", dx * 8 + "px"); el.style.setProperty("--by", dy * 8 + "px");
        el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
        floatAt(el, "쿵!", "bad");
        if (!hint) toast(`${c.full} → ${c.g === "le" ? "왼쪽·위" : "오른쪽·아래"}`);
        $("#pkC").textContent = "";
        return;
      }
      busy = true; combo++;
      const pts = 50 * combo; score += pts;
      FX.vroom(); Speech.speak(c.full);
      floatAt(el, `<b>${esc(c.full)}</b> +${pts}`, `g-${c.g}`);
      el.classList.add("go", c.g);
      el.style.setProperty("--gx", dx * 7 + ""); el.style.setProperty("--gy", dy * 7 + "");
      $("#gScore").textContent = score;
      $("#pkC").textContent = combo >= 2 ? `🔥 연속 ${combo}대!` : "";
      setTimeout(() => {
        cars = cars.filter((x) => x !== c); busy = false;
        el.remove(); $("#pkLeft").textContent = `남은 차 ${cars.length}/${total}`;
        if (!cars.length) finish();
      }, 360);
    }
    function finish() {
      const stars = bumps === 0 ? 3 : bumps <= 2 ? 2 : 1;
      st.best[lv] = Math.max(st.best[lv] || 0, stars); st.lv = lv + 1; st.hi = Math.max(st.hi || 0, score); save(); addXP(5);
      modal({ stars, title: `Lv.${lv} 주차장 탈출!`, sub: `쿵 ${bumps}번 · 점수 ${score} (최고 ${st.hi})`, body: `<p class="gm-ms"><b style="color:#3F7BD9">le</b>는 ←↑, <b style="color:#D9534F">la</b>는 →↓</p>`, next: "다음 주차장 →", onNext: () => { build(); draw(); } });
    }
    build(); draw();
  }

  /* ---------- 🧪 단어 병 정렬 · de ---------- */
  const GENDER = { der: { c: "#3F7BD9" }, die: { c: "#D9534F" }, das: { c: "#3FA66B" } };
  function waterSort(ctx) {
    const { view, esc, Speech, addXP, toast, S, save } = ctx;
    const G = (S.games = S.games || {}), st = (G.de = G.de || { lv: 1, best: {} });
    const all = ctx.ALL_WORDS.filter((w) => /^(der|die|das) [A-ZÄÖÜ][^\s(/,]+$/.test(w.de) && w.de.length <= 16);
    let lv, cap, tubes, sel = null, moves = 0, slips = 0, hint = st.hint !== false, history = [], par;
    function build() {
      lv = st.lv;
      cap = Math.min(3 + Math.floor((lv - 1) / 2), 6);
      const pool = levelPool(all, lv);
      const items = [];
      for (const g of ["der", "die", "das"]) shuffle(pool.filter((w) => w.de.startsWith(g + " "))).slice(0, cap).forEach((w) => items.push({ g, w: w.de.slice(4), full: w.de, ko: w.ko }));
      let mix;
      do { mix = shuffle(items); } while ([0, 1, 2].some((t) => mix.slice(t * cap, t * cap + cap).every((x) => x.g === mix[t * cap].g)));
      tubes = [0, 1, 2].map((t) => mix.slice(t * cap, t * cap + cap)).concat([[], []]);
      sel = null; moves = 0; slips = 0; history = []; par = cap * 4;
    }
    const done = (t) => tubes[t].length === cap && tubes[t].every((x) => x.g === tubes[t][0].g);
    const won = () => tubes.every((a, t) => !a.length || done(t));
    function draw(anim) {
      view.innerHTML = `
        ${topBar("🧪", "단어 병 정렬", lv)}
        <div class="gm-main">
          <p class="gm-sub center">같은 <b>관사</b>끼리 한 병에! 병을 누르고 → 옮길 병을 눌러요</p>
          <div class="ws-board" lang="de" style="--cap:${cap}">${tubes.map((a, t) => `
            <button class="ws-tube${sel === t ? " sel" : ""}${done(t) ? " full" : ""}" data-t="${t}" ${done(t) ? `style="--gc:${GENDER[a[0].g].c}"` : ""}>
              ${done(t) ? `<span class="ws-cap">${a[0].g}</span>` : ""}
              ${a.map((x, i) => `<span class="ws-layer${x.w.length > 9 ? " long" : ""}${anim && anim.t === t && i >= a.length - anim.n ? " in" : ""}" style="${hint || done(t) ? `--lc:${GENDER[x.g].c}` : ""}">${esc(x.w)}</span>`).join("")}
            </button>`).join("")}</div>
          <div class="ws-par"><span>움직임 <b>${moves}</b></span><span>★★★ 목표 ${par}번 안에</span></div>
        </div>
        <div class="gm-bottom"><div class="gm-boost"><button id="gUndo" ${history.length ? "" : "disabled"}>↶ 되돌리기</button><button id="gNew">⟳ 새로 섞기</button><label class="gm-tog"><input type="checkbox" id="gHint" ${hint ? "checked" : ""}/> 색 힌트</label></div></div>`;
      bindTop(view);
      $$(".ws-tube", view).forEach((b) => (b.onclick = () => tap(+b.dataset.t)));
      $("#gUndo").onclick = () => { if (!history.length) return; tubes = history.pop(); sel = null; moves++; draw(); };
      $("#gNew").onclick = () => { build(); draw(); };
      $("#gHint").onchange = (e) => { hint = st.hint = e.target.checked; save(); draw(); };
    }
    function tap(t) {
      if (sel == null) { if (tubes[t].length && !done(t)) { sel = t; FX.tap(); Speech.speak(tubes[t][tubes[t].length - 1].full); draw(); } return; }
      if (sel === t) { sel = null; draw(); return; }
      const from = tubes[sel], to = tubes[t], top = from[from.length - 1];
      const ok = to.length < cap && (!to.length || to[to.length - 1].g === top.g);
      if (!ok) {
        slips++; FX.bad(); buzz(40);
        const el = $(`.ws-tube[data-t="${t}"]`, view);
        el.classList.remove("no"); void el.offsetWidth; el.classList.add("no");
        if (!hint && to.length) toast(`${top.w} → ${top.g} · ${to[to.length - 1].w} → ${to[to.length - 1].g}`);
        return;
      }
      history.push(tubes.map((a) => a.slice()));
      if (history.length > 30) history.shift();
      const n = 1, moved = from.splice(from.length - n, n);
      to.push(...moved);
      moves++; sel = null;
      FX.pour();
      Speech.speak(moved.map((x) => x.full).join(", "));
      draw({ t, n });
      if (done(t)) {
        const el = $(`.ws-tube[data-t="${t}"]`, view); el.classList.add("pop");
        FX.good(3); buzz(25);
        floatAt(el, `<b>${to[0].g}</b> ✓`, `g-${to[0].g}`);
      }
      if (won()) setTimeout(finish, 350);
    }
    function finish() {
      const stars = moves <= par && slips === 0 ? 3 : moves <= par * 1.5 ? 2 : 1;
      st.best[lv] = Math.max(st.best[lv] || 0, stars);
      st.lv = lv + 1; save(); addXP(5);
      const list = ["der", "die", "das"].map((g) => {
        const t = tubes.find((a) => a.length && a[0].g === g);
        return `<div class="ws-sum"><b style="color:${GENDER[g].c}">${g}</b> ${t.map((x) => esc(x.w)).join(" · ")}</div>`;
      }).join("");
      modal({ stars, title: `Lv.${lv} 클리어!`, sub: `움직임 ${moves}번 (목표 ${par})`, body: list, next: "다음 단계 →", onNext: () => { build(); draw(); } });
    }
    build(); draw();
  }

  function home(ctx) {
    const { view, L, S } = ctx;
    const g = gameOf(L.code);
    const st = ((S.games || {})[L.code]) || {};
    const stars = Object.values(st.best || {}).reduce((a, b) => a + b, 0);
    view.innerHTML = `
      <div class="page-head"><h1>미니게임</h1></div>
      <div class="gm-list">${g ? `<a class="card gm-card" href="#/game/${g.id}"><span class="gm-emo">${g.emoji}</span><div style="flex:1"><b>${g.name}</b><small>${g.desc}</small><small class="gm-meta">★ ${stars}${st.hi ? ` · 최고 ${st.hi}점` : ""}</small></div><span class="gm-play">Lv.${st.lv || 1}</span></a>`
        : ""}${window.QUICK ? QUICK.list(ctx).map((q) => `<a class="card gm-card" href="#/game/${q.id}"><span class="gm-emo">${q.emoji}</span><div style="flex:1"><b>${q.name}</b><small>${q.desc}</small></div><span class="gm-best">${(S.quick || {})[q.id] ? `최고 ${S.quick[q.id]}${q.unit}` : "›"}</span></a>`).join("") : ""}</div>`;
  }

  window.Games = {
    has: (code) => !!gameOf(code),
    render(ctx, sub) {
      clearModal();
      const g = gameOf(ctx.L.code);
      if (sub && g && sub === g.id) {
        document.body.classList.add("in-game");
        ctx.onCleanup(() => { document.body.classList.remove("in-game"); ctx.view.classList.remove("fever"); clearModal(); });
        const ext = window.GAME_EXT && GAME_EXT[ctx.L.code];
        if (ext && ext.meta.id === g.id) return ext.run(ctx);
        if (g.id === "sort") return waterSort(ctx);
        if (g.id === "park") return parking(ctx);
        if (g.id === "shelf") return shelfSort(ctx);
        if (g.id === "flow") return flowFree(ctx);
        if (g.id === "tiles") return tileMatch(ctx);
      }
      if (sub && window.QUICK) {
        document.body.classList.add("in-game");
        ctx.onCleanup(() => { document.body.classList.remove("in-game"); clearModal(); });
        if (QUICK.run(ctx, sub)) return;
        document.body.classList.remove("in-game");
      }
      return home(ctx);
    },
  };
})();
