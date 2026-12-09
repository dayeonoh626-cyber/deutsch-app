/* 🎬 릴스 — 실제 유튜브 쇼츠(공식 임베드, youtube-nocookie)를 위아래로 넘겨 보기
   - 데이터: js/data/reels/<언어>.js (window.FEED_REELS) — 영상 자막에서 뽑은 문장·단어·표현·문법
   - 💬 를 누르면 댓글 창 대신 '배우기' 시트: 영상 속 문장 · 핵심 단어 · 표현 · 문법
   - 영상은 화면에 들어온 것 하나만 iframe을 만들고, 나가면 지워요(데이터·배터리 절약) */
window.Reels = (function () {
  const TOPIC = {
    talk: ["🗣️", "일상 대화"], slang: ["😎", "슬랭"], food: ["🍜", "음식"], travel: ["✈️", "여행"],
    culture: ["🏛️", "문화"], life: ["🏙️", "현지 생활"], work: ["💼", "직장"], grammar: ["📐", "문법"],
  };
  const ICO = {
    heart: `<svg viewBox="0 0 24 24"><path d="M12 20.3s-7.6-4.6-9.2-9.3C1.7 7.6 3.9 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.3 0 5.5 3.1 4.4 6.5-1.6 4.7-9.2 9.3-9.2 9.3z"/></svg>`,
    chat: `<svg viewBox="0 0 24 24"><path d="M20 12a7.5 7.5 0 0 1-11 6.6L4 20l1.4-4.6A7.5 7.5 0 1 1 20 12z"/></svg>`,
    on: `<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,
    off: `<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/></svg>`,
    yt: `<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/></svg>`,
    play: `<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>`,
    up: `<svg viewBox="0 0 24 24"><path d="m6 14 6-6 6 6"/></svg>`,
  };
  const ORIGIN_RE = /^https:\/\/www\.youtube(-nocookie)?\.com$/;
  let C = null; // Feed가 넘겨 주는 앱 컨텍스트
  const R = { box: null, list: [], active: null, io: null, muted: true, blockT: 0, sheet: null, lastTap: 0, tapT: 0 };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const lsGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const seenKey = () => "mallang-reels-seen-" + C.L.code;
  const data = () => (window.FEED_REELS && window.FEED_REELS.lang === C.L.code ? window.FEED_REELS.reels : []);
  const byId = (id) => data().find((r) => r.id === id);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // 같은 채널(같은 사람)이 연달아 나오지 않게: 매번 남은 영상이 가장 많은 채널 중 직전과 다른 채널에서 하나씩
  function spread(list) {
    const by = new Map();
    list.forEach((r) => { if (!by.has(r.ch)) by.set(r.ch, []); by.get(r.ch).push(r); });
    const out = []; let prev = null;
    while (out.length < list.length) {
      const chs = [...by.keys()].filter((c) => by.get(c).length).sort((x, y) => by.get(y).length - by.get(x).length);
      const c = chs.find((x) => x !== prev) || chs[0];
      out.push(by.get(c).shift()); prev = c;
    }
    return out;
  }
  function load(code) {
    if (window.FEED_REELS && window.FEED_REELS.lang === code) return Promise.resolve(true);
    return new Promise((res) => {
      const s = document.createElement("script");
      s.src = `js/data/reels/${code}.js`;
      s.onload = () => res(!!(window.FEED_REELS && window.FEED_REELS.lang === code));
      s.onerror = () => { s.remove(); res(false); };
      document.head.appendChild(s);
    });
  }
  const has = (code) => load(code);

  /* ---------- 화면 ---------- */
  function render(ctx) {
    C = ctx;
    C.S.feedLikes = C.S.feedLikes || {};
    C.S.phrases = C.S.phrases || {};
    // 안 본 영상이 먼저, 각각 섞어서
    const seen = new Set(lsGet(seenKey(), []));
    const all = data();
    R.list = [...spread(shuffle(all.filter((r) => !seen.has(r.id)))), ...spread(shuffle(all.filter((r) => seen.has(r.id))))];
    document.body.classList.add("reel-mode");
    const box = document.createElement("div");
    box.className = "reels"; box.id = "reels"; box.setAttribute("data-noswipe", "");
    box.innerHTML = `<header class="rl-head">
        <nav class="rl-tabs"><a href="#/feed/reels" class="on">릴스</a><a href="#/feed/posts">게시물</a></nav>
      </header>
      ${R.list.map(itemHtml).join("")}
      <section class="rl-item rl-end"><div class="rl-end-in">
        <div class="rl-end-ico">👏</div><b>릴스를 다 봤어요</b>
        <p>저장한 표현은 단어장 ‘저장’에 모여 있어요</p>
        <div class="row" style="gap:8px;justify-content:center"><button class="btn btn-sm rl-restart">처음부터</button><a class="btn btn-sm btn-ghost rl-ghost" href="#/feed/posts">게시물 보기</a></div>
      </div></section>`;
    document.body.appendChild(box);
    R.box = box;
    if (!lsGet("mallang-reels-hint", false) && R.list.length > 1) box.classList.add("hint");

    R.io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && e.intersectionRatio >= 0.6) activate(e.target); }), { root: box, threshold: [0.6] });
    box.querySelectorAll(".rl-item").forEach((el) => R.io.observe(el));
    box.addEventListener("click", onClick);
    box.addEventListener("scroll", () => { if (box.classList.contains("hint")) { box.classList.remove("hint"); lsSet("mallang-reels-hint", true); } }, { passive: true });
    window.addEventListener("message", onMsg);
    document.addEventListener("visibilitychange", onVis);
    document.addEventListener("keydown", onKey);
    C.onCleanup(cleanup);
  }
  function cleanup() {
    closeSheet(true);
    if (R.io) R.io.disconnect();
    window.removeEventListener("message", onMsg);
    document.removeEventListener("visibilitychange", onVis);
    document.removeEventListener("keydown", onKey);
    clearTimeout(R.blockT);
    if (R.box) R.box.remove();
    R.box = null; R.active = null;
    document.body.classList.remove("reel-mode");
  }

  function itemHtml(r, i) {
    const [emo, tname] = TOPIC[r.topic] || ["🎬", ""];
    const liked = !!C.S.feedLikes[r.id];
    const n = (r.w || []).length + (r.x || []).length + (r.g || []).length;
    return `<section class="rl-item" data-id="${esc(r.id)}" aria-label="${esc(r.t)}">
      <img class="rl-poster" src="https://i.ytimg.com/vi/${esc(r.yt)}/oardefault.jpg" alt="" ${i > 1 ? 'loading="lazy"' : ""} referrerpolicy="no-referrer" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='https://i.ytimg.com/vi/${esc(r.yt)}/hqdefault.jpg'}else this.remove()">
      <div class="rl-player" data-yt="${esc(r.yt)}"${r.s != null ? ` data-s="${+r.s}"` : ""}${r.e != null ? ` data-e="${+r.e}"` : ""}></div>
      <div class="rl-spin" aria-hidden="true"></div>
      <button class="rl-play" data-act="tap">${ICO.play}<span>눌러서 재생</span></button>
      <div class="rl-paused" aria-hidden="true">${ICO.play}</div>
      <div class="rl-shade"></div>
      <span class="rl-heart" aria-hidden="true">${ICO.heart}</span>
      ${i === 0 ? `<div class="rl-hint">${ICO.up}<span>위로 넘겨요</span></div>` : ""}
      <div class="rl-info">
        <div class="rl-meta"><span class="rl-ch"><i>${esc((r.ch || "?")[0])}</i>${esc(r.ch)}</span><span class="rl-lv">${esc(r.lvl || "")}</span><span class="rl-tp">${emo} ${tname}</span></div>
        <h2 class="rl-title">${esc(r.t)}</h2>
        <p class="rl-ko">${esc(r.ko)}</p>
        <button class="rl-learn" data-act="learn">💬 단어·표현·문법 ${n}개 보기</button>
      </div>
      <div class="rl-rail">
        <button data-act="like" class="${liked ? "on" : ""}" aria-pressed="${liked}" aria-label="좋아요">${ICO.heart}<span>좋아요</span></button>
        <button data-act="learn" aria-label="배우기">${ICO.chat}<span>${n}</span></button>
        <button data-act="sound" class="rl-snd" aria-label="소리">${R.muted ? ICO.off : ICO.on}<span>${R.muted ? "소리 켜기" : "소리"}</span></button>
        <a href="https://www.youtube.com/shorts/${esc(r.yt)}" target="_blank" rel="noopener" aria-label="유튜브에서 보기">${ICO.yt}<span>유튜브</span></a>
      </div>
    </section>`;
  }

  /* ---------- 재생 (YouTube IFrame API를 postMessage로) ---------- */
  const yt = (el, func, args = []) => { const f = el && el.querySelector(".rl-player iframe"); if (f && f.contentWindow) f.contentWindow.postMessage(JSON.stringify({ event: "command", func, args }), "*"); };
  function activate(el) {
    if (R.active === el) return;
    leave();
    R.active = el;
    el.classList.add("active");
    const id = el.dataset.id;
    if (!id) return; // 마지막 카드
    const seen = lsGet(seenKey(), []);
    if (!seen.includes(id)) { seen.push(id); lsSet(seenKey(), seen.slice(-300)); }
    if (!document.hidden) play(el);
  }
  function leave() {
    const el = R.active;
    if (!el) return;
    el.classList.remove("active");
    stop(el);
    R.active = null;
  }
  // 자동 재생: 먼저 개인정보 보호 플레이어(youtube-nocookie), 막히면 일반 youtube.com 플레이어로 한 번 더 시도
  function play(el, host = "www.youtube-nocookie.com") {
    const p = el.querySelector(".rl-player");
    if (!p || (p.firstChild && host === "www.youtube-nocookie.com")) return;
    el.classList.remove("playing", "blocked", "paused", "interactive", "err");
    const v = encodeURIComponent(p.dataset.yt);
    // 긴 브이로그 쇼츠는 구간(s~e초)만 잘라서 반복 재생
    const cs = +p.dataset.s || 0, ce = +p.dataset.e || 0;
    const rng = cs || ce ? `start=${cs}${ce ? `&end=${ce}` : ""}` : `loop=1&playlist=${v}`;
    p.innerHTML = `<iframe src="https://${host}/embed/${v}?autoplay=1&mute=1&playsinline=1&${rng}&controls=0&rel=0&modestbranding=1&iv_load_policy=3&cc_load_policy=0&fs=0&disablekb=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}" allow="autoplay; encrypted-media; picture-in-picture" title="영상"></iframe>`;
    const f = p.firstChild;
    f.addEventListener("load", () => {
      f.contentWindow && f.contentWindow.postMessage(JSON.stringify({ event: "listening", id: v, channel: "widget" }), "*");
      setTimeout(() => { yt(el, "mute"); yt(el, "playVideo"); if (!R.muted) yt(el, "unMute"); }, 350);
    }, { once: true });
    clearTimeout(R.blockT);
    // 자동 재생이 막힌 기기(저전력 모드 등): '눌러서 재생' 버튼
    R.blockT = setTimeout(() => {
      if (R.active !== el || el.classList.contains("playing") || !p.firstChild) return;
      if (host !== "www.youtube.com") return play(el, "www.youtube.com");
      el.classList.add("blocked");
    }, host === "www.youtube.com" ? 4000 : 3000);
  }
  function stop(el) {
    const p = el.querySelector(".rl-player");
    if (p) p.innerHTML = "";
    el.classList.remove("playing", "blocked", "paused", "interactive");
  }
  function onMsg(e) {
    if (!ORIGIN_RE.test(e.origin) || !R.box) return;
    let d; try { d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch (x) { return; }
    if (!d) return;
    const f = [...R.box.querySelectorAll(".rl-player iframe")].find((x) => x.contentWindow === e.source);
    const el = f && f.closest(".rl-item");
    if (!el) return;
    if (d.event === "onError") { el.classList.add("err"); el.classList.remove("blocked"); return; }
    const s = d.event === "onStateChange" ? d.info : d.info && d.info.playerState;
    const p = f.parentNode, cs = +p.dataset.s || 0, ce = +p.dataset.e || 0;
    if (cs || ce) {
      const t = d.info && typeof d.info.currentTime === "number" ? d.info.currentTime : -1;
      if (s === 0 || (ce && t >= ce)) { yt(el, "seekTo", [cs, true]); yt(el, "playVideo"); return; }
    }
    if (s === 1) { el.classList.add("playing"); el.classList.remove("blocked", "paused", "interactive"); }
    else if (s === 2 && el.classList.contains("playing")) el.classList.add("paused");
  }
  function onVis() { if (!R.active) return; if (document.hidden) yt(R.active, "pauseVideo"); else if (!R.active.classList.contains("paused")) yt(R.active, "playVideo"); }
  function onKey(e) {
    if (!R.box || R.sheet || /input|textarea/i.test((e.target.tagName || ""))) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); R.box.scrollBy({ top: (e.key === "ArrowDown" ? 1 : -1) * R.box.clientHeight, behavior: "smooth" }); }
    else if (e.key === " " && R.active) { e.preventDefault(); togglePause(R.active); }
  }
  function togglePause(el) {
    if (!el.classList.contains("playing")) return;
    const on = !el.classList.contains("paused");
    el._autoPaused = false;
    el.classList.toggle("paused", on);
    yt(el, on ? "pauseVideo" : "playVideo");
  }
  function setSound(on) {
    R.muted = !on;
    if (R.active) { yt(R.active, on ? "unMute" : "mute"); if (on) yt(R.active, "playVideo"); }
    R.box.querySelectorAll(".rl-snd").forEach((b) => { b.innerHTML = (on ? ICO.on : ICO.off) + `<span>${on ? "소리" : "소리 켜기"}</span>`; });
  }

  /* ---------- 터치 ---------- */
  function onClick(e) {
    const t = e.target, el = t.closest(".rl-item");
    if (t.closest(".rl-restart")) { lsSet(seenKey(), []); R.box.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (!el || !el.dataset.id) return;
    const act = t.closest("[data-act]");
    const a = act && act.dataset.act;
    if (a === "like") return like(el);
    if (a === "learn") return openSheet(el.dataset.id);
    if (a === "sound") return setSound(R.muted);
    if (a === "tap") { // 자동 재생이 막혔을 때: 유튜브 화면을 직접 누르게
      el.classList.add("interactive"); el.classList.remove("blocked");
      C.toast("영상 가운데를 한 번 눌러 주세요");
      return;
    }
    if (t.closest("a, button, .rl-info")) return;
    // 영상: 한 번 = 멈춤/재생, 두 번 = 좋아요(처음 누를 때 소리도 켜요)
    const now = Date.now();
    if (now - R.lastTap < 320) {
      clearTimeout(R.tapT); R.lastTap = 0;
      if (!C.S.feedLikes[el.dataset.id]) like(el);
      const h = el.querySelector(".rl-heart"); h.classList.remove("pop"); void h.offsetWidth; h.classList.add("pop");
      return;
    }
    R.lastTap = now;
    R.tapT = setTimeout(() => { if (R.muted) setSound(true); else togglePause(el); }, 320);
  }
  function like(el) {
    const id = el.dataset.id, on = !C.S.feedLikes[id];
    if (on) C.S.feedLikes[id] = 1; else delete C.S.feedLikes[id];
    C.save();
    const b = el.querySelector('[data-act="like"]');
    b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
    if (on && navigator.vibrate) navigator.vibrate(12);
  }

  /* ---------- 💬 배우기 시트 ---------- */
  const isZh = () => C.L.code === "zh";
  function saveBtn(t, ko, n) {
    const k = String(t).toLowerCase();
    const on = !!C.S.phrases[k];
    return `<button class="rl-save ${on ? "on" : ""}" data-save="${esc(t)}" data-ko="${esc(ko)}" data-n="${esc(n || "")}" aria-pressed="${on}" aria-label="저장">${on ? "🔖" : "＋"}</button>`;
  }
  function sheetHtml(r) {
    const py = (s) => (s ? `<small class="rl-py">${esc(s)}</small>` : "");
    // 일본어: 단어·표현 읽기(히라가나) 옆에 로마자·한글 발음
    const pyw = (s) => py(s && C.L.code === "ja" && window.Kana && Kana.pron(s) ? `${s} · ${Kana.pron(s)}` : s);
    const q = (r.q || []).map((x) => `<li class="rl-q">${C.sayBtn(x[0])}<div><b>${esc(x[0])}</b>${py(x[2])}<span>${esc(x[1])}</span></div></li>`).join("");
    const w = (r.w || []).map((x) => `<li class="rl-w">${C.sayBtn(x[0])}<div><b>${esc(x[0])}</b>${pyw(x[3])}<span>${esc(x[1])}</span>${x[2] ? `<small>${esc(x[2])}</small>` : ""}</div>${saveBtn(x[0], x[1], x[2])}</li>`).join("");
    const x = (r.x || []).map((x) => `<li class="rl-w">${C.sayBtn(x[0])}<div><b>${esc(x[0])}</b>${pyw(x[3])}<span>${esc(x[1])}</span>${x[2] ? `<small>${esc(x[2])}</small>` : ""}</div>${saveBtn(x[0], x[1], x[2])}</li>`).join("");
    const g = (r.g || []).map((x) => `<li class="rl-g"><b>${esc(x[0])}</b><p>${esc(x[1])}</p>${x[2] ? `<div class="rl-ex">${C.sayBtn(x[2])}<span>${esc(x[2])}</span></div>` : ""}</li>`).join("");
    const sec = (ico, title, body, cls) => (body ? `<section class="rl-sec ${cls}"><h3>${ico} ${title}</h3><ul>${body}</ul></section>` : "");
    return `<div class="rl-sheet-card" role="dialog" aria-label="단어·표현·문법">
      <div class="rl-grab"></div>
      <header><div><b>배우기</b><small>${esc(r.t)}</small></div><button class="rl-x" aria-label="닫기">✕</button></header>
      <div class="rl-sheet-body">
        ${sec("🎬", "영상 속 문장", q, "")}
        ${sec("🔤", "핵심 단어", w, "")}
        ${sec("💬", "표현", x, "")}
        ${sec("📐", "문법", g, "")}
        <p class="rl-src">영상: ${esc(r.ch)} · YouTube${isZh() ? " · 병음은 표준 중국어 기준" : ""}</p>
      </div></div>`;
  }
  function openSheet(id) {
    const r = byId(id);
    if (!r) return;
    closeSheet(true);
    const d = document.createElement("div");
    d.className = "rl-sheet";
    d.innerHTML = sheetHtml(r);
    document.body.appendChild(d);
    R.sheet = d;
    R.box.classList.add("sheet-open");
    d.addEventListener("click", (e) => {
      const t = e.target;
      if (t === d || t.closest(".rl-x")) return closeSheet();
      const sb0 = t.closest("[data-say]");
      if (sb0 && R.active) sayOver(R.active, sb0, d);
      const sb = t.closest("[data-save]");
      if (sb) {
        const k = sb.dataset.save.toLowerCase(), on = !C.S.phrases[k];
        if (on) C.S.phrases[k] = { t: sb.dataset.save, ko: sb.dataset.ko, n: sb.dataset.n, at: Date.now() }; else delete C.S.phrases[k];
        C.save();
        sb.classList.toggle("on", on); sb.setAttribute("aria-pressed", on); sb.textContent = on ? "🔖" : "＋";
        C.toast(on ? "단어장 ‘저장’에 담았어요" : "저장을 취소했어요");
      }
    });
    // 손잡이를 아래로 끌면 닫기
    const card = d.querySelector(".rl-sheet-card"), grab = d.querySelector(".rl-grab"), head = d.querySelector("header");
    let y0 = null, dy = 0;
    const ts = (e) => { y0 = e.touches[0].clientY; dy = 0; card.style.transition = "none"; };
    const tm = (e) => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); card.style.transform = `translateY(${dy}px)`; };
    const te = () => { if (y0 == null) return; y0 = null; card.style.transition = ""; if (dy > 90) closeSheet(); else card.style.transform = ""; };
    [grab, head].forEach((h) => { h.addEventListener("touchstart", ts, { passive: true }); h.addEventListener("touchmove", tm, { passive: true }); h.addEventListener("touchend", te); });
    reward(id);
  }
  // 🔊 읽는 동안 영상은 잠깐 멈추고, 다 읽으면 이어서 재생 (내가 멈춘 경우만)
  function sayOver(el, btn, sheet) {
    const wasPlaying = el.classList.contains("playing") && !el.classList.contains("paused");
    if (!wasPlaying && !el._autoPaused) return;
    if (wasPlaying) { yt(el, "pauseVideo"); el.classList.add("paused"); el._autoPaused = true; }
    let started = false;
    const mo = new MutationObserver(() => {
      if (btn.classList.contains("playing")) { started = true; return; }
      if (!started) return;
      mo.disconnect();
      setTimeout(() => {
        if (!el._autoPaused || R.active !== el || R.sheet !== sheet || sheet.querySelector("[data-say].playing")) return;
        el._autoPaused = false; el.classList.remove("paused"); yt(el, "playVideo");
      }, 350);
    });
    mo.observe(btn, { attributes: true, attributeFilter: ["class"] });
    setTimeout(() => { if (!started) mo.disconnect(); }, 4000);
  }
  function closeSheet(now) {
    const d = R.sheet;
    if (!d) return;
    R.sheet = null;
    if (R.box) R.box.classList.remove("sheet-open");
    if (now) return d.remove();
    d.classList.add("out");
    setTimeout(() => d.remove(), 220);
  }
  function reward(id) {
    const k = "mallang-reels-read-" + C.L.code, day = new Date().toLocaleDateString("sv-SE");
    const r = lsGet(k, {});
    if (r.d !== day) { r.d = day; r.ids = []; }
    if (r.ids.includes(id)) return;
    r.ids.push(id); lsSet(k, r);
    if (r.ids.length <= 15) C.addXP(2); // 하루 15개까지 릴스당 +2 XP
  }

  return { render, has };
})();
