/* ⚡ 모든 언어에서 하는 짧은 단어 게임: 짝 맞추기(60초) · 맞아 아니야(60초) · 문장 줄 세우기(8문장)
   최고 기록은 S.quick = { pair, ox, line } (숫자라 두 기기를 합쳐도 큰 쪽이 남아요) */
(function () {
  const { $, $$, shuffle, FX, buzz, bindTop, floatAt, modal, MUTE } = GameKit;
  const LIST = [
    { id: "pair", emoji: "🧩", name: "짝 맞추기", desc: "60초", unit: "쌍" },
    { id: "ox", emoji: "⚡", name: "맞아, 아니야", desc: "60초", unit: "개" },
    { id: "line", emoji: "🧵", name: "문장 줄 세우기", desc: "8문장", unit: "개" },
  ];
  const short = (ko) => String(ko).replace(/\s*\(.*?\)/g, "").split(/[,·/;]/)[0].trim();
  const clean = (de) => String(de).replace(/\s*[(（].*?[)）]/g, "").split(/\s+\/\s+/)[0].trim();
  // 외운 단어·틀린 단어 먼저, 모자라면 쉬운 단어부터
  function pool(ctx) {
    const { S, ALL_WORDS } = ctx, K = S.vocab.known, W = S.wrong || {};
    const ok = (w) => clean(w.de).length <= 18 && short(w.ko).length <= 12 && short(w.ko);
    const mine = ALL_WORDS.filter((w) => (K[w.id] || W[w.id]) && ok(w));
    return mine.length >= 60 ? mine : mine.concat(ALL_WORDS.filter((w) => !(K[w.id] || W[w.id]) && ok(w)).slice(0, 160));
  }
  let seg = null;
  function tokens(ex) {
    const t = String(ex).trim();
    if (/[぀-ヿ㐀-鿿฀-๿]/.test(t)) {
      if (!window.Intl || !Intl.Segmenter) return [];
      seg = seg || new Intl.Segmenter(document.documentElement.lang || LANG.code, { granularity: "word" });
      const out = []; // 부호는 앞말에 붙여요
      for (const x of seg.segment(t)) { if (!x.segment.trim()) continue; if (x.isWordLike || !out.length) out.push(x.segment); else out[out.length - 1] += x.segment; }
      if (LANG.code === "ja") return out.reduce((a, x) => { // 활용 꼬리(って·ください)는 앞말에, 조사는 따로
        const h = x.replace(/[^ぁ-ゟ]/g, "") === x.replace(/[、。！？]/g, "") && !/^(は|が|を|に|で|と|も|の|へ|から|まで|より)[、。！？]?$/.test(x);
        if (a.length && (/^月/.test(x) && /[かカヶ]$/.test(a[a.length - 1]))) a[a.length - 1] += x; else if (a.length && h && x.replace(/[、。！？]/g, "").length < 4 && !/[、。！？]$/.test(a[a.length - 1])) a[a.length - 1] += x; else a.push(x);
        return a;
      }, []);
      return out;
    }
    return t.split(/\s+/).reduce((a, x) => { if (a.length && !/[\p{L}\p{N}]/u.test(x)) a[a.length - 1] += " " + x; else a.push(x); return a; }, []);
  }
  const lines = (ctx) => pool(ctx).filter((w) => w.ex && w.exKo && !/[―–]|\. \S/.test(w.ex)).map((w) => ({ w, t: tokens(w.ex) })).filter((x) => x.t.length >= 3 && x.t.length <= 8 && new Set(x.t).size > 2);
  const head = (g, right) => `<div class="gm-top"><a class="x" href="#/game" aria-label="나가기">✕</a><div class="gm-title">${g.emoji} ${g.name}</div>${right}<button class="gm-ico" id="gMute" aria-label="소리">${localStorage.getItem(MUTE) === "1" ? "🔇" : "🔊"}</button></div>`;
  function finish(ctx, g, n, stars, again) {
    const Q = (ctx.S.quick = ctx.S.quick || {}), best = Q[g.id] || 0;
    Q[g.id] = Math.max(best, n); ctx.save(); ctx.addXP(Math.min(30, 5 + n));
    modal({ stars, win: n > 0, title: `${n}${g.unit}`, sub: n > best ? "최고 기록!" : `최고 ${best}${g.unit}`, next: "다시 하기", onNext: again });
  }
  // 첫 손길부터 재는 60초 시계
  function clock(ctx, onEnd) {
    let end = 0, id = 0, over = false;
    const stop = () => { clearInterval(id); id = 0; };
    const tick = () => {
      const left = Math.max(0, end - Date.now()), b = $("#qkBar"), n = $("#qkSec");
      if (b) b.style.width = left / 600 + "%";
      if (n) n.textContent = Math.ceil(left / 1000);
      if (!left) { stop(); over = true; onEnd(); }
    };
    ctx.onCleanup(stop);
    return { go() { if (!id && !over) { end = Date.now() + 60000; id = setInterval(tick, 200); } }, get over() { return over; } };
  }
  const bar = `<div class="qk-bar"><i id="qkBar"></i></div>`;
  const say = (ctx, w) => { if (localStorage.getItem(MUTE) !== "1" && !ctx.Speech.mute && ctx.Speech.can(w.de)) ctx.Speech.speak(w.de); };
  const wl = (ctx) => `lang="${ctx.L.code}" dir="auto"`;

  function pair(ctx, g) {
    const { view, esc } = ctx, all = shuffle(pool(ctx));
    let at = 0, n = 0, combo = 0, sel = null, left = 0;
    const deal = () => {
      const out = [], a = new Set();
      for (let k = 0; out.length < 5 && k < all.length * 2; k++) { const w = all[at++ % all.length], m = short(w.ko), d = clean(w.de); if (a.has(m) || a.has(d)) continue; a.add(m); a.add(d); out.push(w); }
      left = out.length; sel = null;
      const cell = (w, s) => `<button class="qk-c" data-id="${esc(w.id)}" data-s="${s}" ${s ? "" : wl(ctx)}>${esc(s ? short(w.ko) : clean(w.de))}</button>`;
      const L1 = shuffle(out), R1 = shuffle(out);
      $("#qkB").innerHTML = L1.map((w, i) => cell(w, 0) + cell(R1[i], 1)).join("");
      $$(".qk-c", view).forEach((b) => (b.onclick = () => tap(b)));
    };
    view.innerHTML = `${head(g, `<span class="gm-score"><b id="qkN">0</b> · <span id="qkSec">60</span>초</span>`)}${bar}<div class="gm-main"><div class="qk-pair" id="qkB"></div></div>`;
    bindTop(view);
    const C = clock(ctx, () => finish(ctx, g, n, n >= 30 ? 3 : n >= 20 ? 2 : n >= 10 ? 1 : 0, () => pair(ctx, g)));
    function tap(b) {
      if (C.over || b.classList.contains("ok")) return;
      C.go(); FX.tap();
      if (sel === b) { b.classList.remove("on"); sel = null; return; }
      if (!sel || sel.dataset.s === b.dataset.s) { if (sel) sel.classList.remove("on"); sel = b; b.classList.add("on"); return; }
      const x = sel; sel = null; x.classList.remove("on");
      if (x.dataset.id === b.dataset.id) {
        n++; combo++; $("#qkN").textContent = n; FX.good(combo); buzz(15);
        [x, b].forEach((e) => { e.classList.add("ok"); e.disabled = true; });
        if (combo > 2) floatAt(b, combo + "연속!");
        const w = all.find((v) => v.id === b.dataset.id); if (w) say(ctx, w);
        if (!--left) setTimeout(() => { if (!C.over && $("#qkB")) deal(); }, 260);
      } else {
        combo = 0; FX.bad(); buzz(40);
        [x, b].forEach((e) => { e.classList.add("no"); setTimeout(() => e.classList.remove("no"), 350); });
      }
    }
    deal();
  }

  function ox(ctx, g) {
    const { view, esc } = ctx, all = shuffle(pool(ctx));
    let at = 0, n = 0, combo = 0, cur, right, lock = false;
    view.innerHTML = `${head(g, `<span class="gm-score"><b id="qkN">0</b> · <span id="qkSec">60</span>초</span>`)}${bar}
      <div class="gm-main"><div class="qk-card" id="qkB"></div></div>
      <div class="gm-bottom qk-ox"><button data-v="0" aria-label="아니야"><b>✕</b><small>아니야</small></button><button data-v="1" aria-label="맞아"><b>○</b><small>맞아</small></button></div>`;
    bindTop(view);
    const deal = () => {
      cur = all[at++ % all.length]; right = Math.random() < 0.5;
      let m = short(cur.ko);
      if (!right) { let o, k = 0; do { o = all[(Math.random() * all.length) | 0]; } while (short(o.ko) === m && k++ < 30); m = short(o.ko); right = m === short(cur.ko); }
      $("#qkB").className = "qk-card";
      $("#qkB").innerHTML = `<b ${wl(ctx)}>${esc(clean(cur.de))}</b>${cur.py ? `<small>${esc(cur.py)}</small>` : ""}<span>${esc(m)}</span><em></em>`;
      lock = false;
    };
    const C = clock(ctx, () => finish(ctx, g, n, n >= 35 ? 3 : n >= 22 ? 2 : n >= 10 ? 1 : 0, () => ox(ctx, g)));
    const ans = (v) => {
      if (lock || C.over || $(".gm-modal")) return;
      C.go(); lock = true;
      const ok = v === right, card = $("#qkB");
      card.classList.add(ok ? "ok" : "no");
      if (ok) { n++; combo++; $("#qkN").textContent = n; FX.good(combo); buzz(15); } else { combo = 0; FX.bad(); buzz(40); $("em", card).textContent = short(cur.ko); }
      setTimeout(() => { if (!C.over && $("#qkB")) deal(); }, ok ? 180 : 1100);
    };
    $$(".qk-ox button", view).forEach((b) => (b.onclick = () => ans(b.dataset.v === "1")));
    const key = (e) => { if (e.key === "ArrowLeft") ans(false); else if (e.key === "ArrowRight") ans(true); };
    document.addEventListener("keydown", key); ctx.onCleanup(() => document.removeEventListener("keydown", key));
    deal();
  }

  function line(ctx, g) {
    const { view, esc } = ctx, seen = new Set(), items = shuffle(lines(ctx)).filter((x) => !seen.has(x.w.ex) && seen.add(x.w.ex)).slice(0, 8);
    let i = 0, n = 0;
    const draw = () => {
      const it = items[i], bank = shuffle(it.t.map((t, k) => ({ t, k })));
      let put = [], first = true, done = false;
      if (bank.every((b, k) => b.t === it.t[k])) bank.reverse();
      view.innerHTML = `${head(g, `<span class="gm-score">${i + 1}/${items.length}</span>`)}<div class="qk-bar"><i style="width:${(i / items.length) * 100}%"></i></div>
        <div class="gm-main"><div class="qk-ko">${esc(it.w.exKo)}</div><div class="qk-line" ${wl(ctx)}></div><div class="qk-bank" ${wl(ctx)}></div></div>
        <div class="gm-bottom"><button class="btn btn-block" id="qkGo" disabled>확인</button></div>`;
      bindTop(view);
      const go = $("#qkGo"), top = $(".qk-line"), bot = $(".qk-bank");
      if (ctx.rtl) [top, bot].forEach((e) => (e.dir = "rtl"));
      const paint = (mark) => {
        top.innerHTML = put.map((b, k) => `<button data-k="${b.k}" class="${mark ? (b.t === it.t[k] ? "ok" : "no") : ""}">${esc(b.t)}</button>`).join("");
        bot.innerHTML = bank.map((b) => `<button data-k="${b.k}" ${put.includes(b) ? 'class="used" disabled' : ""}>${esc(b.t)}</button>`).join("");
        go.disabled = put.length < bank.length;
        $$("button", bot).forEach((e) => (e.onclick = () => { if (done) return; FX.tap(); put.push(bank.find((b) => b.k === +e.dataset.k)); paint(); }));
        $$("button", top).forEach((e) => (e.onclick = () => { if (done) return; FX.tap(); put = put.filter((b) => b.k !== +e.dataset.k); paint(); }));
      };
      paint();
      go.onclick = () => {
        if (done) { i++; return i < items.length ? draw() : finish(ctx, g, n, n >= 8 ? 3 : n >= 6 ? 2 : n >= 3 ? 1 : 0, () => line(ctx, g)); }
        const ok = put.every((b, k) => b.t === it.t[k]);
        paint(true);
        if (ok) { done = true; if (first) n++; FX.good(i); buzz(20); say(ctx, { de: it.w.ex }); go.textContent = i + 1 < items.length ? "다음 →" : "끝 →"; }
        else { first = false; FX.bad(); buzz(40); go.disabled = true; setTimeout(() => { if (!document.body.contains(top)) return; const keep = []; for (let k = 0; k < put.length && put[k].t === it.t[k]; k++) keep.push(put[k]); put = keep; paint(); }, 900); }
      };
    };
    draw();
  }

  window.QUICK = {
    list: (ctx) => LIST.filter((g) => g.id !== "line" || lines(ctx).length >= 8),
    run(ctx, id) { const g = LIST.find((x) => x.id === id); if (!g) return false; ({ pair, ox, line })[id](ctx, g); return true; },
  };
})();
