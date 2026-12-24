/* 일본어 타자 연습 (#/kana/type)
   키보드: 🔤 로마자(영어 자판으로 치기) · あ 가나 키보드(일본 폰의 12칸 플릭 자판을 화면에 그려요)
   내용: 히라가나 · 가타카나 · 한자 단어(읽기를 친 다음 변환 후보에서 한자를 골라요) */
(function () {
  const K = window.Kana;
  /* ---------- 가나 → 칠 로마자 ---------- */
  const RO = new Map();
  [...K.EXTRA, ...K.BASE, ...K.DAKU, ...K.YOON].forEach(([k, r]) => RO.set(k, r));
  Object.entries({ を: "wo", ん: "nn", ぢ: "di", づ: "du", てぃ: "thi", でぃ: "dhi", とぅ: "twu", っ: "xtu", ー: "-", ぁ: "xa", ぃ: "xi", ぅ: "xu", ぇ: "xe", ぉ: "xo", ゃ: "xya", ゅ: "xyu", ょ: "xyo" }).forEach(([k, r]) => RO.set(k, r));
  function cells(h) { // [["きっ".., 로마자]] : 한 번에 치는 덩어리
    const out = [];
    for (let i = 0; i < h.length;) {
      const two = h.slice(i, i + 2), k = two.length === 2 && RO.has(two) ? two : h[i];
      out.push([k, RO.get(k) || k]); i += k.length;
    }
    out.forEach((c, i) => { const n = out[i + 1]; if (c[0] === "っ" && n && /^[a-z]/.test(n[1]) && !/^[aiueon]/.test(n[1])) c[1] = n[1].startsWith("ch") ? "t" : n[1][0]; });
    return out;
  }
  const conv = (raw, end) => K.toHira(K.fromRomaji(raw.toLowerCase(), end));
  const strict = (raw) => raw.toLowerCase().replace(/nn/g, "n'"); // 실제 일본어 자판은 nn 이 항상 ん
  /* 친 로마자가 목표의 어디까지 맞았는지 */
  function check(raw, target) {
    let best = { n: 0, bad: !!raw };
    for (const s of [raw, strict(raw)]) {
      if (conv(s, true) === target) return { n: target.length, done: true };
      const kana = conv(s).replace(/[a-z']+$/, "");
      let n = 0; while (n < kana.length && kana[n] === target[n]) n++;
      const r = { n, bad: n < kana.length };
      if ((best.bad && !r.bad) || (best.bad === r.bad && r.n > best.n)) best = r;
    }
    return best;
  }

  /* ---------- 플릭 자판: [가운데, 왼쪽, 위, 오른쪽, 아래] ---------- */
  const KEYS = ["あいうえお", "かきくけこ", "さしすせそ", "たちつてと", "なにぬねの", "はひふへほ", "まみむめも", "や（ゆ）よ", "らりるれろ", "MOD", "わをんー〜", "、。？！…"];
  const CYC = ["かが", "きぎ", "くぐ", "けげ", "こご", "さざ", "しじ", "すず", "せぜ", "そぞ", "ただ", "ちぢ", "つっづ", "てで", "とど", "はばぱ", "ひびぴ", "ふぶぷ", "へべぺ", "ほぼぽ", "やゃ", "ゆゅ", "よょ", "あぁ", "いぃ", "うぅゔ", "えぇ", "おぉ", "わゎ"];
  const cycOf = (c) => CYC.find((x) => x.includes(c)) || c;
  const DIR = ["그냥 누르기", "왼쪽으로 밀기", "위로 밀기", "오른쪽으로 밀기", "아래로 밀기"], ARW = ["", "←", "↑", "→", "↓"];
  const place = (c) => { const b = cycOf(c)[0], k = KEYS.findIndex((x) => x !== "MOD" && x.includes(b)); return k < 0 ? null : { k, d: KEYS[k].indexOf(b) }; };
  /* 다음에 누를 곳: {k, d} · {k: 9} 는 ゛゜小 · {del: true} 는 지우기 */
  function nextKey(cur, target) {
    if (target.startsWith(cur)) return cur.length < target.length ? place(target[cur.length]) : null;
    const n = cur.length - 1, last = cur[n];
    if (n < target.length && target.startsWith(cur.slice(0, n)) && cycOf(last) === cycOf(target[n])) return { k: 9 };
    return { del: true };
  }

  const PREF = "mallang-kanatype", MISS = "mallang-kanatype-miss";
  const read = (k, d) => { try { return Object.assign(d, JSON.parse(localStorage.getItem(k) || "{}")); } catch (e) { return d; } };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const KANJI = /[一-鿿々]/;

  function render({ view, esc, Speech, addXP, onCleanup, ALL_WORDS }) {
    const P = read(PREF, { kb: "ro", what: "hira", set: "base", lv: "A1", hint: true });
    const miss = read(MISS, {});
    const save = () => { localStorage.setItem(PREF, JSON.stringify(P)); localStorage.setItem(MISS, JSON.stringify(miss)); };
    const words = ALL_WORDS.filter((w) => !/[〜～~（(・\s]/.test(w.de + w.py));
    const LVS = [...new Set(words.filter((w) => KANJI.test(w.de)).map((w) => w.level))].filter((l) => /^[ABC]\d$/.test(l));
    const typable = (h) => [...h].every((c) => /[ぁ-ゔー]/.test(c)) && h.length <= 8;
    const timers = [];
    let alive = true, list = [], pos = 0, cur = "", stage = "type", slip = false, clean = 0, missed = [], t0 = 0, typed = 0;
    onCleanup(() => { alive = false; timers.forEach(clearTimeout); });
    const later = (f, ms) => timers.push(setTimeout(() => alive && f(), ms));

    function pool() {
      if (P.what === "kanji") return words.filter((w) => w.level === P.lv && KANJI.test(w.de) && typable(K.toHira(w.py || ""))).map((w) => ({ show: w.de, t: K.toHira(w.py), ko: w.ko, say: w.de, kanji: true }));
      const kt = P.what === "kata";
      if (P.set === "word") return words.filter((w) => (kt ? /^[ァ-ヴー]+$/ : /^[ぁ-ゔー]+$/).test(w.de) && w.de.length > 1 && w.de.length <= 7).map((w) => ({ show: w.de, t: K.toHira(w.de), ko: w.ko, say: w.de }));
      return ({ base: K.BASE, daku: K.DAKU, yoon: K.YOON }[P.set] || K.BASE).map(([h, , ko]) => ({ show: kt ? K.kata(h) : h, t: h, ko: h === "ん" ? "응 (받침)" : ko, say: h }));
    }
    function start() {
      const all = shuffle(pool()), n = P.what === "kanji" || P.set === "word" ? 10 : 15;
      // 틀렸던 글자를 먼저 조금 섞어요
      const weak = all.filter((x) => miss[x.show]).slice(0, Math.ceil(n / 3));
      list = shuffle(weak.concat(all.filter((x) => !weak.includes(x))).slice(0, n));
      pos = 0; clean = 0; missed = []; typed = 0; t0 = 0; ask();
    }
    function ask() { cur = ""; stage = "type"; slip = false; draw(); }

    const seg = (id, items, on) => `<div class="segmented kt-seg" id="${id}">${items.map(([k, t]) => `<button data-v="${k}" class="${k === on ? "on" : ""}">${t}</button>`).join("")}</div>`;
    function draw() {
      const it = list[pos];
      view.innerHTML = `
        <div class="page-head lq-head"><a class="back" href="#/kana">‹ 글자표</a><h1>⌨️ 일본어 타자 연습</h1></div>
        ${seg("ktKb", [["ro", "🔤 로마자 (영어 자판)"], ["kana", "あ 가나 키보드"]], P.kb)}
        ${seg("ktWhat", [["hira", "히라가나"], ["kata", "가타카나"], ["kanji", "漢字 한자"]], P.what)}
        <div class="kt-chips" id="ktSet">${(P.what === "kanji" ? LVS.map((l) => [l, l]) : [["base", "기본"], ["daku", "탁음"], ["yoon", "요음"], ["word", "단어"]]).map(([k, t]) => `<button data-v="${k}" class="${k === (P.what === "kanji" ? P.lv : P.set) ? "on" : ""}">${t}</button>`).join("")}<button id="ktHint" class="${P.hint ? "on" : ""}" aria-pressed="${P.hint}">💡 힌트 ${P.hint ? "켬" : "끔"}</button></div>
        <div class="lq-bar"><i style="width:${(pos / Math.max(1, list.length)) * 100}%"></i></div>
        <div class="q-card kt-card"><b class="kt-show" lang="ja">${esc(it.show)}</b><div class="kt-ko">${esc(it.ko)}</div><div class="kt-cells" id="ktCells" lang="ja"></div><p class="kt-msg" id="ktMsg" aria-live="polite"></p></div>
        <div id="ktIn"></div>
        <div class="kt-foot"><span class="muted small">${pos + 1} / ${list.length}</span><button class="btn btn-ghost btn-sm" id="ktSkip">건너뛰기 →</button></div>
        <details class="card kt-tip"><summary>📱 폰에서 진짜 일본어 자판 쓰는 법</summary>
          <p><b>아이폰</b>: 설정 → 일반 → 키보드 → 키보드 → 새로운 키보드 추가 → 일본어에서 <b>로마자</b> 또는 <b>가나</b>를 골라요.</p>
          <p><b>갤럭시·안드로이드</b>: 키보드 설정 → 언어 추가 → 일본어 (자판 모양은 QWERTY나 12키 중에 골라요).</p>
          <p><b>한자</b>는 읽기를 치면 자판 위에 후보가 나와요. 거기서 맞는 한자를 누르면 돼요.</p></details>`;
      const pick = (id, f) => (view.querySelector(id).onclick = (e) => { const b = e.target.closest("[data-v]"); if (!b) return; f(b.dataset.v); save(); start(); });
      pick("#ktKb", (v) => (P.kb = v)); pick("#ktWhat", (v) => (P.what = v)); pick("#ktSet", (v) => (P[P.what === "kanji" ? "lv" : "set"] = v));
      view.querySelector("#ktHint").onclick = (e) => { e.stopPropagation(); P.hint = !P.hint; save(); const k = cur; draw(); cur = k; const i = view.querySelector("#ktRo"); if (i) i.value = k; paint(); };
      view.querySelector("#ktSkip").onclick = () => { note(it, false); next(); };
      if (P.kb === "ro") romaBox(it); else flickBox(it);
      paint();
      // 작은 폰에서 문제 카드가 자판에 가리면 그만큼 올려요
      const lift = () => { const dock = view.querySelector(".kt-dock"), card = view.querySelector(".kt-card"); if (!dock || !card) return; const over = card.getBoundingClientRect().bottom - (window.innerHeight - dock.offsetHeight) + 8; if (over > 0) window.scrollBy(0, over); };
      lift(); later(lift, 80); // 화면이 막 열릴 때는 맨 위로 올라간 다음에 한 번 더
    }
    function state() {
      const it = list[pos];
      if (P.kb === "ro") return check(cur, it.t);
      if (cur === it.t) return { n: cur.length, done: true };
      let n = 0; while (n < cur.length && cur[n] === it.t[n]) n++;
      const nk = nextKey(cur, it.t);
      return { n, bad: !!(nk && nk.del), nk };
    }
    function paint() {
      const it = list[pos], st = state(), box = view.querySelector("#ktCells"), msg = view.querySelector("#ktMsg");
      if (!box) return;
      let at = 0, active = false;
      box.innerHTML = cells(it.t).map(([k, r]) => {
        const s = at; at += k.length;
        const done = st.n >= at || st.done, now = !done && !active; if (now) active = true;
        const small = P.kb === "ro" ? r : [...k].map((c) => { const p = place(c); return p ? KEYS[p.k][0] + (ARW[p.d] || "") + (cycOf(c)[0] !== c ? "゛" : "") : ""; }).join(" ");
        const seen = done || P.hint || !(it.kanji || P.what !== "kanji" && P.kb === "ro");
        return `<span class="${done ? "ok" : now ? (st.bad ? "bad" : "now") : ""}" data-s="${s}"><b>${seen ? esc(P.what === "kata" ? K.kata(k) : k) : "？"}</b>${P.hint ? `<small>${esc(small)}</small>` : ""}</span>`;
      }).join("");
      if (st.bad) slip = true;
      if (stage === "type") {
        if (P.kb === "ro") msg.textContent = /[ㄱ-ㆎ가-힣]/.test(cur) ? "자판을 영어로 바꿔 주세요 🌐" : st.bad ? "앗, 여기가 달라요. 지우고 다시 쳐 보세요" : "";
        else msg.textContent = st.bad ? "앗, 달라요. ⌫ 로 지워요" : P.hint && st.nk ? (st.nk.k === 9 ? "゛゜小 키를 눌러 모양을 바꿔요" : `${KEYS[st.nk.k][0]} 키를 ${DIR[st.nk.d]}`) : "";
        const outEl = view.querySelector("#ktOut"); if (outEl) outEl.textContent = P.kb === "ro" ? conv(cur) : cur;
        view.querySelectorAll(".fk").forEach((b) => { const on = P.hint && st.nk && (st.nk.del ? b.dataset.k === "del" : +b.dataset.k === st.nk.k); b.classList.toggle("glow", !!on); b.dataset.a = on && st.nk.d ? ARW[st.nk.d] : ""; });
      }
      if (st.done && stage === "type") { stage = "wait"; typed += it.t.length; it.kanji ? later(convert, 150) : good(it); }
    }
    function input(v) { if (stage !== "type") return; if (!t0) t0 = Date.now(); cur = v; paint(); }

    function romaBox(it) {
      const box = view.querySelector("#ktIn");
      box.innerHTML = `<input id="ktRo" class="input kt-ro" type="text" lang="en" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="영어 자판으로 치세요" aria-label="로마자 입력"><div class="kt-out" lang="ja" id="ktOut"></div>`;
      const i = box.querySelector("input");
      i.oninput = () => {
        // 진짜 일본어 자판으로 한자까지 바꿔서 넣어도 정답
        if (it.kanji && i.value.trim() === it.show) { cur = it.t; stage = "wait"; return good(it); }
        input(i.value.trim());
      };
      i.focus({ preventScroll: true });
    }
    function flickBox() {
      const box = view.querySelector("#ktIn");
      box.innerHTML = `<div class="kt-out big" lang="ja" id="ktOut"></div><div class="kt-dock"><div class="flick" lang="ja">${KEYS.map((x, k) => (x === "MOD" ? `<button type="button" class="fk mod" data-k="9" aria-label="탁음, 반탁음, 작은 글자">゛゜<br>小</button>` : `<button type="button" class="fk" data-k="${k}"><b>${x[0]}</b>${[1, 2, 3, 4].map((d) => `<i class="d${d}">${x[d]}</i>`).join("")}</button>`)).join("")}<button type="button" class="fk del" data-k="del" aria-label="지우기">⌫</button><button type="button" class="fk skip" data-k="skip">건너<br>뛰기</button></div></div>`;
      const pad = box.querySelector(".flick");
      let hold = null;
      const dirOf = (e) => { const x = e.clientX - hold.x, y = e.clientY - hold.y; return Math.hypot(x, y) < 16 ? 0 : Math.abs(x) > Math.abs(y) ? (x < 0 ? 1 : 3) : y < 0 ? 2 : 4; };
      const show = (d) => { hold.b.dataset.d = d; };
      pad.onpointerdown = (e) => {
        const b = e.target.closest(".fk"); if (!b || stage !== "type" || hold) return;
        e.preventDefault();
        if (b.dataset.k === "skip") return view.querySelector("#ktSkip").click();
        if (b.dataset.k === "del") return input([...cur].slice(0, -1).join(""));
        if (b.dataset.k === "9") { const c = cur.slice(-1), y = cycOf(c); if (c && y.length > 1) input(cur.slice(0, -1) + y[(y.indexOf(c) + 1) % y.length]); return; }
        hold = { b, x: e.clientX, y: e.clientY, id: e.pointerId };
        b.classList.add("hold"); show(0);
        try { b.setPointerCapture(e.pointerId); } catch (x) {}
      };
      pad.onpointermove = (e) => { if (hold && e.pointerId === hold.id) show(dirOf(e)); };
      const end = (e, ok) => {
        if (!hold || e.pointerId !== hold.id) return;
        const d = dirOf(e), b = hold.b; hold = null; b.classList.remove("hold"); delete b.dataset.d;
        if (ok) input(cur + KEYS[+b.dataset.k][d]);
      };
      pad.onpointerup = (e) => end(e, true); pad.onpointercancel = (e) => end(e, false);
      pad.onclick = (e) => { if (e.detail === 0) { const b = e.target.closest(".fk"); if (b && /^\d+$/.test(b.dataset.k) && b.dataset.k !== "9") input(cur + KEYS[+b.dataset.k][0]); } }; // 키보드·보조 기기
    }
    /* 변환: 읽기를 다 치면 후보에서 한자를 골라요 */
    function convert() {
      const it = list[pos], same = [...new Set(words.filter((w) => K.toHira(w.py || "") === it.t && w.de !== it.show).map((w) => w.de))].slice(0, 3);
      const opts = shuffle([it.show, ...same]).concat([it.t, K.kata(it.t)]);
      view.querySelector("#ktMsg").textContent = "변환! 맞는 한자를 골라요 👇";
      view.querySelector("#ktIn").innerHTML = `<div class="kt-cand" lang="ja">${[...new Set(opts)].map((o) => `<button type="button" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
      view.querySelector(".kt-cand").onclick = (e) => {
        const b = e.target.closest("button"); if (!b || stage === "done") return;
        if (b.dataset.o !== it.show) { slip = true; b.classList.add("no"); view.querySelector("#ktMsg").textContent = `${it.show} 를 찾아보세요`; return; }
        b.classList.add("yes"); good(it);
      };
      view.querySelector(".kt-cand").scrollIntoView({ block: "nearest" });
    }
    function note(it, ok) {
      if (ok) { clean++; if (miss[it.show] && --miss[it.show] <= 0) delete miss[it.show]; }
      else { missed.push(it); miss[it.show] = Math.min(3, (miss[it.show] || 0) + 1); }
      save();
    }
    function good(it) {
      stage = "done"; note(it, !slip);
      const m = view.querySelector("#ktMsg"); m.textContent = slip ? "✓ 됐어요!" : "✓ 정답!"; m.classList.add("ok");
      Speech.speak(it.say);
      later(next, it.kanji || P.set === "word" ? 1100 : 650);
    }
    function next() { timers.forEach(clearTimeout); timers.length = 0; pos++; pos < list.length ? ask() : finish(); }
    function finish() {
      const sec = t0 ? (Date.now() - t0) / 1000 : 0, cpm = sec ? Math.round((typed / sec) * 60) : 0;
      if (clean >= list.length * 0.6) addXP(5);
      view.innerHTML = `
        <div class="page-head"><a class="back" href="#/kana">‹ 글자표</a><h1>타자 연습 결과</h1></div>
        <div class="q-card lq-card"><div class="lq-big">${clean === list.length ? "🏆" : clean >= list.length * 0.6 ? "🎉" : "💪"}</div>
          <b class="lq-score">${clean} / ${list.length}</b><p class="muted">안 틀리고 친 개수 · 1분에 ${cpm}글자</p>
          ${missed.length ? `<div class="lq-miss">${missed.map((x) => `<button class="kc-ex" data-say="${esc(x.say)}"><b lang="ja">${esc(x.show)}</b><small>${esc((x.kanji ? x.t + " · " : "") + cells(x.t).map((c) => c[1]).join(""))}</small></button>`).join("")}</div><p class="small muted">다음 연습에 다시 나와요</p>` : ""}</div>
        <button class="btn btn-block" id="ktAgain">한 번 더</button>
        <a class="btn btn-ghost btn-block" href="#/kana" style="margin-top:8px">글자표로 돌아가기</a>`;
      view.querySelector("#ktAgain").onclick = start;
    }
    start();
  }
  window.KanaType = { render, _test: { cells, check, nextKey, KEYS, CYC, cycOf } };
})();
