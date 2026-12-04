/* 말랑 (Deutsch) — main app */
(function () {
  "use strict";

  /* ================= utils ================= */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const LEVELS = ["A1", "A2", "B1", "B2", "C1"];
  const view = $("#view");
  const dayStr = (d = new Date()) => d.toLocaleDateString("sv-SE"); // YYYY-MM-DD (local)
  const ALL_WORDS = VOCAB_LEVELS.flatMap((l) => VOCAB[l.id] || []);
  const wordById = (id) => ALL_WORDS.find((w) => w.id === id);

  /* PWA: 설치 프롬프트 (Android Chrome · PC Chrome/Edge) */
  let installPrompt = null;
  const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    installPrompt = e;
    if (location.hash.startsWith("#/settings")) route();
  });
  window.addEventListener("appinstalled", () => { installPrompt = null; });

  /* ================= store ================= */
  const STORE = "deutsch-app-v1";
  const DEFAULTS = {
    xp: 0,
    today: { date: "", xp: 0 },
    streak: { last: "", count: 0 },
    vocab: { best: {}, known: {} },
    wrong: {},
    saved: {},
    placement: null,
    grammar: {},
    gm: {},
    lang: "de",
    talk: {},
    settings: { rate: 0.9, voice: "", goal: 100, autoSpeak: true, chatLevel: "A2" },
    chat: null,
  };
  let S;
  try { S = JSON.parse(localStorage.getItem(STORE) || "{}"); } catch (e) { S = {}; }
  S = Object.assign(structuredClone(DEFAULTS), S);
  S.settings = Object.assign(structuredClone(DEFAULTS.settings), S.settings);
  S.vocab = Object.assign(structuredClone(DEFAULTS.vocab), S.vocab);
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(S)); }
    catch (e) { toast("저장 공간이 부족해요. 채팅 기록을 새로 시작해 주세요."); }
  }

  function todayXP() { return S.today.date === dayStr() ? S.today.xp : 0; }
  function streakNow() {
    const y = dayStr(new Date(Date.now() - 864e5));
    return S.streak.last === dayStr() || S.streak.last === y ? S.streak.count : 0;
  }
  function addXP(n) {
    const t = dayStr();
    if (S.today.date !== t) S.today = { date: t, xp: 0 };
    S.today.xp += n;
    S.xp += n;
    if (S.streak.last !== t) {
      const y = dayStr(new Date(Date.now() - 864e5));
      S.streak.count = S.streak.last === y ? S.streak.count + 1 : 1;
      S.streak.last = t;
    }
    save();
    updateStreak();
  }
  function updateStreak() { $("#streakChip").textContent = streakNow() + "일 연속"; }

  Speech.setRate(S.settings.rate);
  Speech.setVoice(S.settings.voice);

  /* ================= small UI pieces ================= */
  const ICON = {
    speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2.5" width="6" height="12" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3.5"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
  };

  // 캐릭터: 독일어 = 독수리 Adli (js/mascots.js). mood: happy | wow | sad
  function mascot(mood = "happy") {
    return window.Mascots ? Mascots.svg("eagle", mood) : "";
  }
  // 앱 로고(홈 화면 아이콘과 같은 모양): 겹친 말풍선 A · 가
  function brandLogo() {
    return `<svg viewBox="0 0 512 512" aria-hidden="true"><defs><radialGradient id="bl-j" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#FF9A86"/><stop offset="1" stop-color="#F45B4F"/></radialGradient></defs>
      <rect width="512" height="512" rx="120" fill="#FFE9DF"/>
      <path d="M256 120c96 0 162 54 162 128s-66 128-162 128c-20 0-39-2-56-7l-62 39c-8 5-17-3-14-11l16-52c-30-23-48-57-48-97 0-74 68-128 164-128z" fill="url(#bl-j)"/>
      <ellipse cx="196" cy="192" rx="46" ry="19" transform="rotate(-22 196 192)" fill="#fff" opacity=".55"/>
      <circle cx="204" cy="254" r="19" fill="#fff"/><circle cx="256" cy="254" r="19" fill="#fff"/><circle cx="308" cy="254" r="19" fill="#fff"/></svg>`;
  }
  $$("[data-mascot]").forEach((el) => (el.innerHTML = brandLogo()));

  /* ---------- 🌍 언어 선택 (위쪽 버튼) ----------
     순서 = 확장 로드맵: 독일어 → 프랑스어 → 중국어 → 헝가리어 → 스페인어 → 일본어 → 러시아어 → 아랍어
     지금은 독일어만 열려 있고, 나머지는 준비 중 페이지(#/lang/코드)로 간다. */
  const langBtn = $("#langBtn");
  const langMenu = document.createElement("div");
  langMenu.className = "lang-menu"; langMenu.setAttribute("role", "menu");
  const langBack = document.createElement("div");
  langBack.className = "lang-backdrop";
  document.body.append(langBack, langMenu);
  const isReady = (c) => Mascots.READY.includes(c.code);
  const curLang = () => Mascots.byCode(S.lang) || Mascots.LIST[0];
  function langTag(c, i) {
    if (c.code === curLang().code && isReady(c)) return "공부 중";
    if (isReady(c)) return "열림";
    return `${i}번째 준비 중`;
  }
  function renderLangMenu() {
    let n = 0;
    langMenu.innerHTML = `<div class="lm-head">공부할 언어</div>` + Mascots.LIST.map((c) => {
      const i = isReady(c) ? 0 : ++n;
      return `<button class="lang-item${c.code === curLang().code ? " on" : ""}" role="menuitem" data-lang-code="${c.code}">
        <span class="li-pic">${Mascots.svg(c.id, "happy", c.bg)}</span>
        <span class="li-txt"><b>${c.flag} ${c.lang}</b><div class="muted">${c.native} · ${c.name}</div></span>
        <span class="li-tag">${langTag(c, i)}</span></button>`;
    }).join("");
  }
  function openLangMenu(open) {
    if (open) renderLangMenu();
    langMenu.classList.toggle("show", open); langBack.classList.toggle("show", open);
    langBtn.setAttribute("aria-expanded", open);
    if (open) setTimeout(() => { const f = $(".lang-item.on", langMenu); if (f) f.focus({ preventScroll: true }); }, 30);
  }
  function syncLangBtn() {
    const c = curLang();
    $(".lb-flag", langBtn).textContent = c.flag;
    $(".lb-name", langBtn).textContent = c.lang;
  }
  langBtn.onclick = () => openLangMenu(!langMenu.classList.contains("show"));
  langBack.onclick = () => openLangMenu(false);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && langMenu.classList.contains("show")) { openLangMenu(false); langBtn.focus(); } });
  langMenu.onclick = (e) => {
    const b = e.target.closest("[data-lang-code]"); if (!b) return;
    const c = Mascots.byCode(b.dataset.langCode);
    openLangMenu(false);
    if (isReady(c)) { S.lang = c.code; save(); syncLangBtn(); location.hash = "#/"; }
    else location.hash = "#/lang/" + c.code;
  };

  function langSoon(code) {
    const c = Mascots.byCode(code);
    if (!c || isReady(c)) return (location.hash = "#/");
    let n = 0;
    const road = Mascots.LIST.map((x) => {
      const done = isReady(x), num = done ? "✓" : ++n;
      return `<li class="${done ? "done" : ""}${x.code === code ? " me" : ""}"><span class="rn">${num}</span><span>${x.flag} ${x.lang}</span><span class="muted small" style="margin-left:auto">${done ? "지금 공부할 수 있어요" : x.code === code ? "← 여기" : ""}</span></li>`;
    }).join("");
    view.innerHTML = `
      <a class="back" href="#/">‹ 홈</a>
      <div class="soon">
        <div class="soon-pic">${Mascots.svg(c.id, "wow", c.bg)}</div>
        <h1>${c.flag} ${c.lang}는 준비 중이에요</h1>
        <p class="muted" style="margin:0">${c.country}의 ${c.animal} 친구 <b>${c.name}</b> · ${c.trait}</p>
        <button class="hello" data-say="${esc(c.hello)}" data-lang="${c.tts}" style="cursor:pointer">${ICON.speaker}<span dir="auto">${esc(c.hello)}</span></button>
        <p class="small muted">독일어를 다 만든 뒤, 아래 순서대로 하나씩 열려요.</p>
      </div>
      <div class="section-title">언어 확장 순서</div>
      <div class="card"><ol class="road">${road}</ol></div>
      <a class="btn btn-block" href="#/" style="margin-top:14px">🇩🇪 독일어 계속 공부하기</a>`;
  }

  const sayBtn = (text, cls = "", label = "듣기") =>
    `<button class="speak-btn ${cls}" data-say="${esc(text)}" aria-label="${esc(label)}" title="${esc(label)}">${ICON.speaker}</button>`;
  // ★ 단어 저장 버튼 (어디서 눌러도 같은 단어의 별이 모두 함께 바뀌어요)
  const STAR_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/></svg>`;
  const starBtn = (w, cls = "") => w ? `<button type="button" class="star-btn ${cls} ${S.saved[w.id] ? "on" : ""}" data-star="${esc(w.id)}" aria-pressed="${!!S.saved[w.id]}" aria-label="단어 저장">${STAR_SVG}</button>` : "";
  const lvlBadge = (l) => `<span class="lvl lvl-${l}">${l === "ART" ? "미술·공예" : l}</span>`;

  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  // 모든 [data-say] 버튼 → 독일어 읽기
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-say]");
    if (!b) return;
    e.preventDefault();
    if (!Speech.ttsSupported) return toast("이 브라우저는 음성 읽기를 지원하지 않아요.");
    Speech.speak(b.dataset.say, { btn: b, rate: b.dataset.rate ? +b.dataset.rate : undefined, lang: b.dataset.lang });
  });

  // 모든 [data-star] 버튼 → 단어 저장/해제
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-star]");
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const id = b.dataset.star;
    const on = !S.saved[id];
    if (on) S.saved[id] = Date.now(); else delete S.saved[id];
    save();
    $$(`[data-star="${CSS.escape(id)}"]`).forEach((x) => { x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
    toast(on ? "★ 내 단어장에 저장했어요" : "저장을 취소했어요");
  });

  /* ---------- bottom feedback sheet ---------- */
  const sheet = document.createElement("div");
  sheet.className = "feedback";
  document.body.appendChild(sheet);
  function showSheet({ ok, title, html, btn = "계속하기", onNext }) {
    sheet.className = "feedback show " + (ok ? "ok" : "no");
    sheet.innerHTML = `<div class="fb-title">${title}</div><div class="fb-body">${html}</div>
      <button class="btn btn-block ${ok ? "btn-mint" : ""}">${btn}</button>`;
    $$("[data-star]", sheet).forEach((x) => { const on = !!S.saved[x.dataset.star]; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
    const b = $("button.btn.btn-block", sheet);
    b.onclick = () => { hideSheet(); onNext && onNext(); };
    setTimeout(() => b.focus({ preventScroll: true }), 60);
  }
  function hideSheet() { sheet.classList.remove("show"); }

  /* ---------- answer input (typing + mic) ---------- */
  function answerInput({ placeholder = "독일어로 입력…", onSubmit, autoSubmitSpeech = true, mic = true }) {
    const useMic = mic && Speech.sttSupported;
    const el = document.createElement("div");
    el.innerHTML = `
      <div class="answer-box">
        <input type="text" placeholder="${esc(placeholder)}" autocomplete="off" autocapitalize="sentences" spellcheck="false" lang="de" />
        ${useMic ? `<button class="mic-btn" type="button" aria-label="말하기">${ICON.mic}</button>` : ""}
        <button class="send-btn" type="button" aria-label="보내기">${ICON.send}</button>
      </div>
      <div class="umlauts">${["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map((c) => `<button type="button" tabindex="-1">${c}</button>`).join("")}</div>
      <div class="heard"></div>
      ${mic && !Speech.sttSupported ? `<p class="stt-note">🎤 이 브라우저는 음성 인식이 안 돼서 타이핑으로 답해요. (말하기는 Chrome · Edge · Safari에서 돼요)</p>` : ""}`;
    const input = $("input", el), send = $(".send-btn", el), micBtn = $(".mic-btn", el), heard = $(".heard", el);
    let disabled = false;
    // 한글 키보드: 마지막 글자가 '조합 중'일 때 엔터·보내기를 누르면, 조합이 끝난 뒤에 보내요
    let composing = false, pending = false;
    const submit = (spoken) => {
      if (composing) { pending = true; return; }
      const text = input.value.trim();
      if (!text || disabled) return;
      onSubmit({ text, spoken });
    };
    input.addEventListener("compositionstart", () => { composing = true; });
    input.addEventListener("compositionend", () => {
      composing = false;
      if (pending) { pending = false; setTimeout(() => submit(false), 0); }
    });
    send.onmousedown = (e) => e.preventDefault(); // 보내기를 눌러도 키보드·조합이 끊기지 않게
    send.onclick = () => {
      if (composing) { input.blur(); input.focus(); waitThenSend(); return; } // 조합을 끝내고 보내요
      submit(false);
    };
    input.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.keyCode !== 13) return;
      e.preventDefault();
      if (e.isComposing || e.keyCode === 229 || composing) { waitThenSend(); return; }
      submit(false);
    });
    // 조합 끝 신호가 안 오는 키보드도 있어서, 잠깐 기다렸다가 그래도 보내요
    function waitThenSend() {
      pending = true;
      setTimeout(() => { if (pending) { pending = false; composing = false; submit(false); } }, 350);
    }
    $$(".umlauts button", el).forEach((b) => {
      b.onmousedown = (e) => e.preventDefault();
      b.onclick = () => {
        const s = input.selectionStart ?? input.value.length, en = input.selectionEnd ?? s;
        input.value = input.value.slice(0, s) + b.textContent + input.value.slice(en);
        input.focus();
        input.setSelectionRange(s + 1, s + 1);
      };
    });
    if (micBtn) {
      let listening = false;
      micBtn.onclick = async () => {
        if (disabled) return;
        if (listening) { Speech.stopListening(); return; }
        listening = true;
        micBtn.classList.add("listening");
        heard.textContent = "🎧 듣고 있어요… 독일어로 말해 주세요";
        try {
          const r = await Speech.listen({ onInterim: (t) => (heard.textContent = "🎧 " + t) });
          if (!r.text) { heard.textContent = "소리가 잘 안 들렸어요. 다시 눌러서 말해 주세요."; }
          else {
            heard.textContent = "🗣️ 들린 문장: " + r.text;
            input.value = r.text;
            if (autoSubmitSpeech) submit(true);
          }
        } catch (err) {
          const m = String(err.message);
          if (m === "not-allowed" || m === "service-not-allowed") heard.textContent = "마이크 권한이 꺼져 있어요. 브라우저 주소창에서 마이크를 허용하거나, 타이핑으로 답해 주세요.";
          else if (m === "no-speech") heard.textContent = "소리가 안 들렸어요. 다시 눌러서 말해 주세요.";
          else if (m === "network") heard.textContent = "음성 인식 서버에 연결하지 못했어요. 타이핑으로 답해 주세요.";
          else if (m !== "aborted") heard.textContent = "음성 인식이 안 돼요. 타이핑으로 답해 주세요.";
        } finally {
          listening = false;
          micBtn.classList.remove("listening");
        }
      };
    }
    return {
      el, input,
      clear() { input.value = ""; heard.textContent = ""; setTimeout(() => { if (!composing) input.value = ""; }, 60); }, // 한글 마지막 글자가 다시 붙는 것 방지
      setDisabled(d) { disabled = d; input.disabled = d; send.disabled = d; if (micBtn) micBtn.disabled = d; },
      focus() { input.focus({ preventScroll: true }); },
    };
  }

  function scorePill(score) {
    const p = Math.round(score * 100);
    const cls = p >= 85 ? "good" : p >= 60 ? "mid" : "bad";
    const label = p >= 85 ? "완벽해요!" : p >= 60 ? "거의 맞았어요" : "다시 해 봐요";
    return `<span class="score-pill ${cls}">${p}% · ${label}</span>`;
  }
  function diffHtml(said, target) {
    return `<span class="diff">${Speech.diffTarget(said, target).map((x) => `<span class="${x.ok ? "ok" : "miss"}">${esc(x.w)}</span>`).join("")}</span>`;
  }

  /* ================= router ================= */
  let cleanupFns = [];
  let keyHandler = null;
  function onCleanup(fn) { cleanupFns.push(fn); }
  document.addEventListener("keydown", (e) => { if (keyHandler) keyHandler(e); });

  function route() {
    cleanupFns.forEach((f) => { try { f(); } catch (e) {} });
    cleanupFns = [];
    keyHandler = null;
    hideSheet();
    openLangMenu(false); syncLangBtn();
    if (window.speechSynthesis) speechSynthesis.cancel();
    Speech.stopListening();

    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    const tab = parts[0] || "home";
    $$(".tabbar a").forEach((a) => a.classList.toggle("active", a.dataset.tab === tab));
    view.style.animation = "none"; void view.offsetWidth; view.style.animation = "";
    window.scrollTo(0, 0);

    switch (tab) {
      case "vocab":
        if (parts[1] === "quiz") return vocabQuiz(parts[2], parts[3] || "meaning");
        if (parts[1] === "test") return (location.hash = "#/vocab");
        if (parts[1] === "wrong") return wrongNote();
        if (parts[1] === "saved") return savedWords();
        if (parts[1] === "list") return wordList(parts[2]);
        return vocabHome();
      case "grammar":
        if (parts[1] && parts[2] === "practice") return grammarPractice(parts[1]);
        if (parts[1] && (parts[2] === "endless" || parts[2] === "weak")) return grammarPractice(parts[1], parts[2]);
        if (parts[1]) return grammarLesson(parts[1]);
        return grammarHome();
      case "talk":
        if (parts[1]) return situation(parts[1], parts[2] || "phrases", parts[3]);
        return talkHome();
      case "at": return austria(parts[1] || "words", parts[2], "at");
      case "ch": return austria(parts[1] || "words", parts[2], "ch");
      case "lang": return langSoon(parts[1]);
      case "chat": return chatView();
      case "settings": return settingsView();
      default: return home();
    }
  }
  window.addEventListener("hashchange", route);

  /* ================= HOME ================= */
  function home() {
    const xp = todayXP(), goal = S.settings.goal;
    const pct = Math.min(100, Math.round((xp / goal) * 100));
    const lvl = S.placement ? S.placement.level : null;
    const wLevel = lvl && lvl !== "-" ? lvl : "A1";
    const list = VOCAB[wLevel];
    const seed = [...dayStr()].reduce((a, c) => a + c.charCodeAt(0), 0);
    const w = list[seed % list.length];
    const wrongCount = Object.keys(S.wrong).length;
    const hello = ["Hallo!", "Guten Tag!", "Na, wie geht's?", "Los geht's!"][new Date().getDay() % 4];

    view.innerHTML = `
      <section class="hero">
        <div class="mascot mascot-wobble">${mascot("happy")}</div>
        <div>
          <span class="bubble-say">${hello}</span>
          <h1>오늘도 독일어 한 걸음!</h1>
          <p>누적 ${S.xp} XP · 오늘도 조금씩, 꾸준히!</p>
        </div>
      </section>

      <div class="card goal" style="margin-top:14px">
        <div class="ring" style="--p:${pct}"><span>${pct}%</span></div>
        <div style="flex:1">
          <h3>오늘의 목표</h3>
          <p class="muted small">${xp} / ${goal} XP · ${streakNow() ? `${streakNow()}일 연속 학습 중` : "오늘 첫 학습을 시작해 봐요"}</p>
          <div class="bar" style="margin-top:8px"><i style="width:${pct}%"></i></div>
        </div>
      </div>

      <div class="section-title">학습하기</div>
      <div class="menu-grid">
        <a class="menu-card c-vocab" href="#/vocab"><span class="emo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/></svg></span><div><h3>단어 테스트</h3><p>레벨별 4지선다 · 듣고 고르기</p></div></a>
        <a class="menu-card c-grammar" href="#/grammar"><span class="emo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg></span><div><h3>문법</h3><p>${GRAMMAR.length}개 레슨 · 연습 문제</p></div></a>
        <a class="menu-card c-talk" href="#/talk"><span class="emo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 9h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3.5v1.5M11 3.5v1.5"/></svg></span><div><h3>실생활 회화</h3><p>상황별 대화 · 따라 쓰기 · 받아쓰기</p></div></a>
        <a class="menu-card c-chat" href="#/chat"><span class="emo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a7.5 7.5 0 0 1-11 6.6L4 20l1.4-4.6A7.5 7.5 0 1 1 20 12z"/></svg></span><div><h3>AI 채팅</h3><p>대화하며 틀린 문장 교정</p></div></a>
        <a class="menu-card wide" href="#/at"><span class="emo" style="font-size:22px">🇦🇹</span><div><h3>오스트리아 독일어</h3><p>Servus! 빈에서 쓰는 단어·표현·대화</p></div></a>
        <a class="menu-card wide" href="#/ch"><span class="emo" style="font-size:22px">🇨🇭</span><div><h3>스위스 독일어</h3><p>Grüezi! 스위스에서 쓰는 단어·표현·대화</p></div></a>
        <a class="menu-card wide" href="#/vocab/wrong"><span class="emo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h9l3 3V20a.5.5 0 0 1-.5.5h-11A.5.5 0 0 1 6 20z"/><path d="M9 10h6M9 14h6M9 18h3"/></svg></span><div><h3>오답노트</h3><p>틀린 단어 ${wrongCount}개 다시 풀기</p></div></a>
      </div>

      <div class="section-title">오늘의 단어 ${lvlBadge(w.level)}</div>
      <div class="card">
        <div class="wotd">
          ${sayBtn(w.de)}
          <div style="flex:1"><div class="w">${esc(w.de)}</div><div class="m">${esc(w.ko)}</div></div>
        </div>
        <div class="example" style="margin-top:12px">${sayBtn(w.ex)}<div><div class="de">${esc(w.ex)}</div><div class="ko">${esc(w.exKo)}</div></div></div>
      </div>`;
  }

  /* ================= VOCAB ================= */
  function vocabHome() {
    const wrongCount = Object.keys(S.wrong).length;
    view.innerHTML = `
      <div class="page-head"><h1>단어</h1><p>말해보듯 빠르게! 레벨별로 테스트하며 외워요</p></div>
      <div class="card row" style="background:linear-gradient(135deg,#E8F8F0,#FFF6DA)">
        <div class="mascot" style="width:58px;height:58px;flex:none">${mascot("happy")}</div>
        <div style="flex:1"><div style="font-weight:800;font-size:17px">외운 단어 ${Object.keys(S.vocab.known).length.toLocaleString()}개</div><div class="small muted">레벨을 골라 바로 테스트해 보세요</div></div>
      </div>
      <div style="margin-top:12px">
        <a class="list-item" href="#/vocab/wrong"><span class="ico">📝</span><div class="body"><div class="t">오답노트</div><div class="s">${wrongCount ? `틀린 단어 ${wrongCount}개를 다시 풀어요` : "아직 틀린 단어가 없어요"}</div></div><span class="chev">›</span></a>
        <a class="list-item" href="#/vocab/list"><span class="ico">📖</span><div class="body"><div class="t">사전</div><div class="s">${ALL_WORDS.length.toLocaleString()}단어 · 검색·ABC순으로 찾아보기</div></div><span class="chev">›</span></a>
        <a class="list-item" href="#/vocab/saved"><span class="ico">★</span><div class="body"><div class="t">내 단어장</div><div class="s">${Object.keys(S.saved).length ? `별표한 단어 ${Object.keys(S.saved).length}개` : "테스트 중 ☆를 누르면 여기에 모여요"}</div></div><span class="chev">›</span></a>
      </div>
      <div class="section-title">누적 테스트 <small>A1부터 고른 레벨까지 섞어서</small></div>
      <div class="level-card" id="cumCard">
        <div class="pill-group" id="cumPills" style="margin-bottom:10px">${LEVELS.map((L) => `<button data-l="${L}" class="${L === (S.settings.cumLevel || "A2") ? "on" : ""}">~${L}</button>`).join("")}</div>
        <div class="sub" id="cumDesc"></div>
        <div class="modes">
          <a class="mode-btn" data-m="meaning"><span class="e">Ä → 가</span>뜻 고르기</a>
          <a class="mode-btn" data-m="word"><span class="e">가 → Ä</span>단어 고르기</a>
          <a class="mode-btn" data-m="listen"><span class="e">🎧</span>듣고 고르기</a>
        </div>
      </div>
      <div class="section-title">레벨별 테스트 <small>10문제씩 · 총 ${ALL_WORDS.length}단어</small></div>
      <div class="stack">
        ${VOCAB_LEVELS.map((L) => {
          const words = VOCAB[L.id];
          const known = words.filter((w) => S.vocab.known[w.id]).length;
          const pct = Math.round((known / words.length) * 100);
          const best = S.vocab.best[L.id];
          return `${L.special ? `<div class="section-title" style="margin-top:8px">전공 단어 <small>미술·공예 전문 용어</small></div>` : ""}<div class="level-card" ${L.special ? 'style="background:linear-gradient(135deg,#FFF6E8,#F3EEFF)"' : ""}>
            <div class="top"><h3>${L.name}</h3>${best != null ? `<span class="chip">최고 ${best}/10</span>` : ""}</div>
            <div class="sub">${L.desc}</div>
            <div class="row" style="margin-bottom:12px"><div class="bar" style="flex:1"><i style="width:${pct}%"></i></div><span class="small muted" style="font-weight:700">${known}/${words.length} 단어</span></div>
            <div class="modes">
              <a class="mode-btn" href="#/vocab/quiz/${L.id}/meaning"><span class="e">Ä → 가</span>뜻 고르기</a>
              <a class="mode-btn" href="#/vocab/quiz/${L.id}/word"><span class="e">가 → Ä</span>단어 고르기</a>
              <a class="mode-btn" href="#/vocab/quiz/${L.id}/listen"><span class="e">🎧</span>듣고 고르기</a>
            </div>
            <a href="#/vocab/list/${L.id}" class="small muted" style="display:inline-block;margin-top:10px;font-weight:700">📖 단어장 보기 ›</a>
          </div>`;
        }).join("")}
      </div>`;
    const setCum = (L) => {
      S.settings.cumLevel = L; save();
      $$("#cumPills button").forEach((x) => x.classList.toggle("on", x.dataset.l === L));
      const ls = LEVELS.slice(0, LEVELS.indexOf(L) + 1);
      $("#cumDesc").textContent = `${ls.join(" + ")} · ${ls.reduce((n, l) => n + (VOCAB[l] || []).length, 0)}단어 중 랜덤 10문제`;
      $$("#cumCard .mode-btn").forEach((a) => (a.href = `#/vocab/quiz/cum-${L}/${a.dataset.m}`));
    };
    $$("#cumPills button").forEach((b) => (b.onclick = () => setCum(b.dataset.l)));
    setCum(S.settings.cumLevel || "A2");
  }

  /* ---------- 사전 (단어장) ---------- */
  const DICT_ART = /^(der|die|das|sich)\s+/i;
  const foldDe = (t) => String(t).toLowerCase().replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss");
  const dictKey = (w) => foldDe(w.de.replace(DICT_ART, "").replace(/^\(?(etw|jdn|jdm|jemandem|jemanden|etwas)\)?\s+/i, ""));
  let DICT = null;
  function dictData() {
    if (!DICT) {
      DICT = ALL_WORDS.map((w) => ({ w, k: dictKey(w), s: foldDe(w.de) + " " + String(w.ko).toLowerCase() }))
        .sort((x, y) => x.k.localeCompare(y.k, "de"));
      DICT.forEach((d) => { const c = d.k.charAt(0).toUpperCase(); d.L = /[A-Z]/.test(c) ? c : "#"; });
    }
    return DICT;
  }
  function headword(de) {
    const m = de.match(/^(der|die|das)\s+(.*)$/);
    if (!m) return `<span class="hw">${esc(de)}</span>`;
    return `<span class="art art-${m[1]}">${m[1]}</span> <span class="hw">${esc(m[2])}</span>`;
  }
  function wordList(level) {
    if (level && !VOCAB[level]) return (location.hash = "#/vocab/list");
    const all = dictData();
    const st = { level: level || "", q: "", letter: null };
    const levelPills = [["", "전체"], ...VOCAB_LEVELS.map((L) => [L.id, L.special ? "미술" : L.id])];
    view.innerHTML = `
      <a class="back" href="#/vocab">‹ 단어</a>
      <div class="page-head"><h1>📖 사전</h1><p>${all.length.toLocaleString()}단어 · 독일어나 한국어로 찾아보세요</p></div>
      <div class="dict-search"><input id="dq" type="search" placeholder="예) Haus, gehen, 사랑, 미술" autocomplete="off" autocapitalize="off" spellcheck="false" /></div>
      <div class="pill-group" id="dLv" style="margin:10px 0">${levelPills.map(([k, l]) => `<button data-l="${k}">${l}</button>`).join("")}</div>
      <div class="dict-az" id="dAz"></div>
      <div class="small muted" id="dInfo" style="margin:8px 4px"></div>
      <div class="dict-list" id="dList"></div>
      <div id="dMore" style="margin-top:10px"></div>`;
    const list = $("#dList"), info = $("#dInfo"), more = $("#dMore"), az = $("#dAz");
    const entry = (d) => {
      const w = d.w;
      return `<div class="dict-entry">
        <div class="dict-head">${sayBtn(w.de)}<div class="dict-word">${headword(w.de)} <span class="lv-tag">${w.level === "ART" ? "미술" : w.level}</span>${S.vocab.known[w.id] ? " <span class='done-badge'>✓</span>" : ""}</div>${starBtn(w)}</div>
        <div class="dict-ko">${esc(w.ko)}</div>
        ${w.ex ? `<div class="dict-ex"><button class="mini-btn" data-say="${esc(w.ex)}">🔊</button> <span class="de">${esc(w.ex)}</span><div class="ko">${esc(w.exKo || "")}</div></div>` : ""}
      </div>`;
    };
    const draw = () => {
      $$("#dLv button").forEach((b) => b.classList.toggle("on", b.dataset.l === st.level));
      const pool = st.level ? all.filter((d) => d.w.level === st.level) : all;
      const q = foldDe(st.q.trim()).replace(DICT_ART, "");
      let rows;
      if (q) {
        rows = pool.filter((d) => d.s.includes(q));
        rows.sort((x, y) => (Number(y.k.startsWith(q)) - Number(x.k.startsWith(q))) || x.k.localeCompare(y.k, "de"));
        az.style.display = "none";
      } else {
        az.style.display = "";
        const letters = [...new Set(pool.map((d) => d.L))];
        if (!letters.includes(st.letter)) st.letter = letters[0];
        az.innerHTML = letters.map((L) => `<button data-a="${L}" class="${L === st.letter ? "on" : ""}">${L}</button>`).join("");
        $$("#dAz button").forEach((b) => (b.onclick = () => { st.letter = b.dataset.a; draw(); }));
        rows = pool.filter((d) => d.L === st.letter);
      }
      info.textContent = q ? `"${st.q.trim()}" 검색 결과 ${rows.length}개` : `${st.letter} · ${rows.length}단어`;
      let shown = 0;
      const page = () => {
        const next = rows.slice(shown, shown + 120);
        list.insertAdjacentHTML("beforeend", next.map(entry).join(""));
        shown += next.length;
        more.innerHTML = shown < rows.length ? `<button class="btn btn-ghost btn-block" id="dMoreBtn">더 보기 (${rows.length - shown}개 남음)</button>` : "";
        const mb = $("#dMoreBtn");
        if (mb) mb.onclick = page;
      };
      list.innerHTML = rows.length ? "" : `<div class="card center muted">찾는 단어가 없어요</div>`;
      more.innerHTML = "";
      if (rows.length) page();
    };
    let t = null;
    $("#dq").oninput = (e) => { clearTimeout(t); t = setTimeout(() => { st.q = e.target.value; draw(); }, 150); };
    $$("#dLv button").forEach((b) => (b.onclick = () => { st.level = b.dataset.l; draw(); }));
    draw();
  }

  function recordWord(w, correct) {
    if (correct) {
      S.vocab.known[w.id] = true;
      if (S.wrong[w.id]) { S.wrong[w.id]--; if (S.wrong[w.id] <= 0) delete S.wrong[w.id]; }
    } else {
      S.wrong[w.id] = (S.wrong[w.id] || 0) + 1;
      delete S.vocab.known[w.id];
    }
    save();
  }

  function vocabQuestion(w, mode, pool) {
    const distract = shuffle(pool.filter((x) => x.id !== w.id && x.ko !== w.ko && x.de !== w.de)).slice(0, 3);
    const opts = shuffle([w, ...distract]);
    const answer = opts.indexOf(w);
    const exHtml = `<div class="ex">${sayBtn(w.ex)}<div><div style="font-weight:700;color:var(--ink)">${esc(w.ex)}</div><div class="small">${esc(w.exKo)}</div></div></div>`;
    const base = { kind: "choice", answer, word: w, onAnswer: (ok) => recordWord(w, ok), explain: `<div class="row" style="gap:8px"><div style="flex:1"><b>${esc(w.de)}</b> = ${esc(w.ko)}</div>${starBtn(w)}</div>${exHtml}` };
    if (mode === "word")
      return { ...base, label: "알맞은 독일어 단어를 골라 주세요", prompt: `<div class="q-word sm">${esc(w.ko)}</div>`, options: opts.map((o) => esc(o.de)), sayAfter: w.de };
    if (mode === "listen")
      return { ...base, label: "잘 듣고 뜻을 골라 주세요", prompt: `${sayBtn(w.de, "lg", "다시 듣기")}<div class="q-sub">버튼을 눌러 다시 들을 수 있어요</div>`, options: opts.map((o) => esc(o.ko)), sayFirst: w.de };
    return { ...base, label: "뜻을 골라 주세요", prompt: `<div class="q-word">${esc(w.de)}</div>${sayBtn(w.de)}`, options: opts.map((o) => esc(o.ko)), sayFirst: w.de };
  }

  function vocabQuiz(level, mode) {
    let words, pool, title;
    if (level === "wrong") {
      const ids = Object.keys(S.wrong);
      if (!ids.length) { toast("오답노트가 비어 있어요 🎉"); return (location.hash = "#/vocab"); }
      words = shuffle(ids.map(wordById).filter(Boolean)).slice(0, 10);
      pool = ALL_WORDS;
      title = "오답노트";
    } else if (level === "saved") {
      const ids = Object.keys(S.saved);
      if (ids.length < 2) { toast("단어를 2개 이상 저장해 주세요 ★"); return (location.hash = "#/vocab/saved"); }
      words = shuffle(ids.map(wordById).filter(Boolean)).slice(0, 10);
      pool = ALL_WORDS;
      title = "내 단어장";
    } else if (level.startsWith("cum-")) {
      // 누적 테스트: A1부터 고른 레벨까지 전부 섞어서 랜덤
      const upto = LEVELS.indexOf(level.slice(4));
      if (upto < 0) return (location.hash = "#/vocab");
      pool = LEVELS.slice(0, upto + 1).flatMap((L) => VOCAB[L] || []);
      words = shuffle(pool).slice(0, 10);
      title = upto ? `A1~${LEVELS[upto]} 누적` : "A1 누적";
    } else {
      if (!VOCAB[level]) return (location.hash = "#/vocab");
      pool = VOCAB[level];
      const unknown = shuffle(pool.filter((w) => !S.vocab.known[w.id]));
      const known = shuffle(pool.filter((w) => S.vocab.known[w.id]));
      words = shuffle([...unknown, ...known].slice(0, 10));
      title = level;
    }
    const qs = words.map((w) => vocabQuestion(w, mode, level === "wrong" || level === "saved" || level.startsWith("cum-") ? VOCAB[w.level] : pool));
    runQuiz({
      questions: qs,
      backHref: level === "wrong" || level === "saved" ? `#/vocab/${level}` : "#/vocab",
      xpPer: 10,
      onDone: (r) => {
        if (VOCAB[level]) S.vocab.best[level] = Math.max(S.vocab.best[level] || 0, r.correct);
        save();
        quizResult({
          r, title: `${title} 단어 테스트`,
          review: r.results.map((x) => ({ ok: x.ok, de: x.q.word.de, ko: x.q.word.ko, w: x.q.word })),
          again: location.hash, back: "#/vocab", backLabel: "단어 홈",
        });
      },
    });
  }

  function wrongNote() {
    const items = Object.entries(S.wrong).map(([id, n]) => ({ w: wordById(id), n })).filter((x) => x.w).sort((a, b) => b.n - a.n);
    view.innerHTML = `
      <a class="back" href="#/vocab">‹ 단어</a>
      <div class="page-head"><h1>오답노트 📝</h1><p>틀린 단어는 여기 모여요. 맞히면 하나씩 사라져요!</p></div>
      ${items.length ? `
        <a class="btn btn-block" href="#/vocab/quiz/wrong/meaning">오답 퀴즈 풀기 (${Math.min(10, items.length)}문제)</a>
        <div class="grid-2" style="margin-top:10px">
          <a class="btn btn-ghost btn-sm" href="#/vocab/quiz/wrong/word">가 → Ä 단어 고르기</a>
          <a class="btn btn-ghost btn-sm" href="#/vocab/quiz/wrong/listen">🎧 듣고 고르기</a>
        </div>
        <div class="list" style="margin-top:16px">
          ${items.map(({ w, n }) => `<div class="list-item">${sayBtn(w.de)}<div class="body"><div class="t">${esc(w.de)}</div><div class="s">${esc(w.ko)}</div></div>${lvlBadge(w.level)}<span class="chip">✗ ${n}</span>${starBtn(w)}</div>`).join("")}
        </div>`
      : `<div class="card center" style="padding:32px 18px"><div class="mascot" style="width:90px;height:90px;margin:0 auto 10px">${mascot("happy")}</div><b>틀린 단어가 없어요!</b><p class="muted small" style="margin-top:4px">단어 테스트를 풀면 틀린 단어가 여기에 저장돼요.</p><a class="btn btn-sm" style="margin-top:14px" href="#/vocab">단어 테스트 하러 가기</a></div>`}`;
  }

  function savedWords() {
    const items = Object.entries(S.saved).sort((a, b) => b[1] - a[1]).map(([id]) => wordById(id)).filter(Boolean);
    const levels = [...new Set(items.map((w) => w.level))];
    view.innerHTML = `
      <a class="back" href="#/vocab">‹ 단어</a>
      <div class="page-head"><h1>내 단어장</h1><p>별표한 단어 ${items.length}개 · 최근에 저장한 순서</p></div>
      ${items.length ? `
        ${items.length >= 2 ? `<a class="btn btn-block" href="#/vocab/quiz/saved/meaning">내 단어로 퀴즈 (${Math.min(10, items.length)}문제)</a>
        <div class="grid-2" style="margin-top:10px">
          <a class="btn btn-ghost btn-sm" href="#/vocab/quiz/saved/word">가 → Ä 단어 고르기</a>
          <a class="btn btn-ghost btn-sm" href="#/vocab/quiz/saved/listen">🎧 듣고 고르기</a>
        </div>` : ""}
        ${levels.length > 1 ? `<div class="pill-group" id="savedFilter" style="margin-top:16px"><button data-l="" class="on">전체</button>${levels.map((l) => `<button data-l="${l}">${l === "ART" ? "미술·공예" : l}</button>`).join("")}</div>` : ""}
        <div class="list" id="savedList" style="margin-top:12px">
          ${items.map((w) => `<div class="list-item" data-lv="${w.level}" style="flex-direction:column;align-items:stretch;gap:8px">
            <div class="row">${sayBtn(w.de)}<div class="body"><div class="t">${esc(w.de)}</div><div class="s">${esc(w.ko)}</div></div>${lvlBadge(w.level)}${starBtn(w)}</div>
            <details><summary class="small muted" style="cursor:pointer;font-weight:700">예문</summary>
              <div class="example" style="margin-top:6px">${sayBtn(w.ex)}<div><div class="de">${esc(w.ex)}</div><div class="ko">${esc(w.exKo)}</div></div></div>
            </details>
          </div>`).join("")}
        </div>
        <p class="small muted center" style="margin-top:14px">★를 다시 누르면 저장이 취소돼요 (페이지를 나가면 목록에서 빠져요).</p>`
      : `<div class="card center" style="padding:32px 18px"><div class="mascot" style="width:90px;height:90px;margin:0 auto 10px">${mascot("happy")}</div><b>아직 저장한 단어가 없어요</b><p class="muted small" style="margin-top:4px">단어 테스트나 단어장에서 ☆를 누르면 여기에 모여요.</p><a class="btn btn-sm" style="margin-top:14px" href="#/vocab">단어 테스트 하러 가기</a></div>`}`;
    $$("#savedFilter button").forEach((b) => (b.onclick = () => {
      $$("#savedFilter button").forEach((x) => x.classList.toggle("on", x === b));
      $$("#savedList .list-item").forEach((it) => (it.style.display = !b.dataset.l || it.dataset.lv === b.dataset.l ? "" : "none"));
    }));
  }

  /* ================= QUIZ ENGINE ================= */
  function runQuiz({ questions, backHref, onDone, xpPer = 10, quiet = false, status = null }) {
    let i = 0;
    const results = [];
    document.body.classList.add("in-quiz");
    onCleanup(() => document.body.classList.remove("in-quiz"));

    function next() {
      if (i >= questions.length) {
        keyHandler = null;
        const correct = results.filter((x) => x.ok).length;
        return onDone({ correct, total: questions.length, results });
      }
      renderQ(questions[i]);
    }

    function finishAnswer(q, ok, extraHtml = "") {
      results.push({ q, ok });
      if (ok) addXP(xpPer);
      if (q.sayAfter) Speech.speak(q.sayAfter);
      const titles = ok ? ["정답이에요! 🎉", "좋아요! ✨", "완벽해요! 💯", "Super! 🦅"] : ["아쉬워요 😢", "괜찮아요, 다시 보면 돼요!", "아깝다! 거의 다 왔어요"];
      const title = quiet ? (ok ? "체크 ✓" : "다음 문제로!") : titles[Math.floor(Math.random() * titles.length)];
      showSheet({
        ok, title,
        html: quiet ? "" : extraHtml + (q.explain || ""),
        btn: i === questions.length - 1 && !status ? "결과 보기" : "계속하기",
        onNext: () => { i++; next(); },
      });
    }

    function renderQ(q) {
      const st = status ? status(i) : null;
      const pct = st ? st.pct : (i / questions.length) * 100;
      view.innerHTML = `
        <div class="quiz-top">
          <a class="x" href="${backHref}" aria-label="그만하기">✕</a>
          <div class="bar"><i style="width:${pct}%"></i></div>
          <span class="count">${st ? st.text : `${i + 1}/${questions.length}`}</span>
        </div>
        <div class="q-label">${q.label}</div>
        <div class="q-card">${q.word ? starBtn(q.word, "corner") : ""}${q.prompt}</div>
        <div id="qAnswer"></div>`;
      const box = $("#qAnswer");
      if (q.sayFirst) setTimeout(() => Speech.speak(q.sayFirst, { btn: $(".q-card .speak-btn"), lang: q.sayLang }), 250);

      if (q.kind === "choice") {
        box.innerHTML = `<div class="options">${q.options.map((o, k) => `<button class="opt" data-k="${k}"><span class="n">${k + 1}</span><span>${o}</span></button>`).join("")}</div>`;
        const btns = $$(".opt", box);
        let answered = false;
        const choose = (k) => {
          if (answered) return;
          answered = true;
          const ok = k === q.answer;
          btns.forEach((b) => (b.disabled = true));
          btns[q.answer].classList.add("correct");
          if (!ok) btns[k].classList.add("wrong");
          q.onAnswer && q.onAnswer(ok);
          finishAnswer(q, ok);
        };
        btns.forEach((b) => (b.onclick = () => choose(+b.dataset.k)));
        keyHandler = (e) => {
          if (answered || e.target.tagName === "INPUT") return;
          const n = parseInt(e.key, 10);
          if (n >= 1 && n <= q.options.length) choose(n - 1);
        };
      } else {
        const inp = answerInput({
          placeholder: "정답을 입력하세요",
          mic: false,
          onSubmit: ({ text }) => {
            inp.setDisabled(true);
            const ok = q.answers.some((a) => Speech.normalize(a) === Speech.normalize(text));
            q.onAnswer && q.onAnswer(ok);
            finishAnswer(q, ok, ok ? "" : `내 답: <s>${esc(text)}</s> → 정답: <b>${esc(q.answers[0])}</b><br/>`);
          },
        });
        box.appendChild(inp.el);
        setTimeout(() => inp.focus(), 100);
      }
    }
    next();
  }

  function quizResult({ r, title, review = [], again, back, backLabel }) {
    const pct = Math.round((r.correct / r.total) * 100);
    const mood = pct >= 80 ? "wow" : pct >= 50 ? "happy" : "sad";
    const msg = pct === 100 ? "만점이에요! Wunderbar! 🎉" : pct >= 80 ? "아주 잘했어요! 👏" : pct >= 50 ? "좋아요, 조금만 더 해 봐요! 💪" : "괜찮아요, 반복하면 늘어요! 🌱";
    view.innerHTML = `
      <div class="result">
        <div class="mascot pop">${mascot(mood)}</div>
        <h1>${esc(title)}</h1>
        <div class="score">${r.correct}<span style="font-size:28px;color:var(--muted)">/${r.total}</span></div>
        <p style="font-weight:700">${msg}</p>
        <div class="stat-row">
          <div class="stat"><b>${pct}%</b><span>정답률</span></div>
          <div class="stat"><b>+${r.xp ?? r.correct * 10}</b><span>XP</span></div>
          <div class="stat"><b>${streakNow()}일</b><span>연속 학습</span></div>
        </div>
        <a class="btn btn-block" href="${again}" id="againBtn">다시 하기</a>
        <a class="btn btn-ghost btn-block" style="margin-top:10px" href="${back}">${backLabel}</a>
        ${review.length ? `<div class="card review-list">
          <b>문제 다시 보기</b>
          ${review.map((x) => `<div class="rv"><span>${x.ok ? "✅" : "❌"} <b>${esc(x.de)}</b> <span class="muted">${esc(x.ko)}</span></span><span class="row" style="gap:6px;flex:none">${sayBtn(x.de)}${starBtn(x.w)}</span></div>`).join("")}
        </div>` : ""}
      </div>`;
    // 같은 해시로 '다시 하기'를 누르면 hashchange가 안 일어나므로 직접 실행
    $("#againBtn").onclick = (e) => { if (location.hash === again) { e.preventDefault(); route(); } };
  }

  /* ================= GRAMMAR ================= */
  function grammarHome() {
    const groups = LEVELS.map((L) => ({ L, items: GRAMMAR.filter((g) => g.level === L) })).filter((g) => g.items.length);
    view.innerHTML = `
      <div class="page-head"><h1>문법</h1><p>짧게 배우고, 익숙해질 때까지 반복해요</p></div>
      ${(() => { const t = GRAMMAR.reduce((a, g) => { const m = gMastery(g); a[0] += m.mastered; a[1] += m.total; return a; }, [0, 0]);
        return `<div class="card gm-card"><div class="row-between"><b>🧠 익힌 문법 문제</b><b>${t[0]} / ${t[1]}</b></div><div class="gm-bar"><i style="width:${t[1] ? (t[0] / t[1]) * 100 : 0}%"></i></div><p class="small muted">한 문제를 <b>3번 연속</b> 맞히면 '익힘'이 돼요. 틀린 문제는 더 자주 다시 나와요.</p></div>`; })()}
      ${groups.map((g) => `
        <div class="section-title">${lvlBadge(g.L)} <small>${g.items.length}개 레슨</small></div>
        <div class="list">
          ${g.items.map((it) => {
            const m = gMastery(it);
            return `<a class="list-item" href="#/grammar/${it.id}"><span class="ico">${it.emoji}</span>
              <div class="body"><div class="t">${esc(it.title)}</div><div class="s">${esc(it.sub)}</div>
                ${m.seen ? `<div class="gm-bar sm"><i style="width:${(m.mastered / m.total) * 100}%"></i></div>` : ""}</div>
              ${m.seen ? `<span class="done-badge">${m.mastered}/${m.total}</span>` : `<span class="chev">›</span>`}</a>`;
          }).join("")}
        </div>`).join("")}`;
  }

  function grammarLesson(id) {
    const g = GRAMMAR.find((x) => x.id === id);
    if (!g) return (location.hash = "#/grammar");
    view.innerHTML = `
      <a class="back" href="#/grammar">‹ 문법</a>
      <div class="page-head"><div class="row">${lvlBadge(g.level)}<span class="muted small" style="font-weight:700">${esc(g.sub)}</span></div><h1 style="margin-top:4px">${g.emoji} ${esc(g.title)}</h1></div>
      <div class="lesson">
        ${g.sections.map((s) => `
          <div class="card">
            <h2>${esc(s.h)}</h2>
            ${(s.p || []).map((p) => `<p>${p}</p>`).join("")}
            ${s.table ? `<table class="tbl"><thead><tr>${s.table.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
              <tbody>${s.table.rows.map((r) => `<tr>${r.map((c, k) => `<td class="${k > 0 ? "hl" : ""}">${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>` : ""}
            ${s.examples ? `<div class="examples">${s.examples.map(([de, ko]) => `<div class="example">${sayBtn(de)}<div><div class="de">${esc(de)}</div><div class="ko">${esc(ko)}</div></div></div>`).join("")}</div>` : ""}
            ${s.tip ? `<div class="tip">${s.tip}</div>` : ""}
          </div>`).join("")}
      </div>
      ${(() => { const m = gMastery(g); return `<div class="card gm-card" style="margin-top:18px">
        <div class="row-between"><b>🧠 이 레슨 익힘</b><b>${m.mastered} / ${m.total}</b></div>
        <div class="gm-bar"><i style="width:${(m.mastered / m.total) * 100}%"></i></div>
        <p class="small muted">푼 문제 ${m.seen}개 · 아직 약한 문제 ${m.weak}개</p>
        <a class="btn btn-block" href="#/grammar/${g.id}/practice">연습 10문제 ✏️</a>
        <a class="btn btn-block btn-soft" href="#/grammar/${g.id}/endless">♾️ 계속 풀기 (익힐 때까지)</a>
        ${m.weak ? `<a class="btn btn-block btn-ghost" href="#/grammar/${g.id}/weak">🔁 약한 문제만 (${m.weak}개)</a>` : ""}
      </div>`; })()}`;
  }

  function fillSentence(ex) {
    if (ex.say) return ex.say;
    const base = ex.q.replace(/\s*\([^)]*\)\s*$/, "");
    if (!base.includes("___")) return ex.t === "c" ? ex.o[ex.a] : base;
    const parts = ex.t === "c" ? ex.o[ex.a].split(" / ") : [ex.a[0]];
    let k = 0;
    return base.replace(/___/g, () => { const p = (parts[k++] || "").trim(); return p === "–" ? "" : p; }).replace(/\s+/g, " ").replace(/\s([.,!?])/g, "$1").replace(/^./, (c) => c.toUpperCase());
  }

  /* ---- 문법 반복 학습: 문제별 기록 S.gm[lesson][key] = [연속 정답, 푼 횟수, 틀린 횟수, 마지막 시각] ---- */
  const MASTER_AT = 3;
  function gKey(ex) {
    const t = ex.q + "|" + (Array.isArray(ex.a) ? ex.a.join("/") : ex.o ? ex.o[ex.a] : ex.a);
    let h = 5381;
    for (let k = 0; k < t.length; k++) h = ((h * 33) ^ t.charCodeAt(k)) >>> 0;
    return h.toString(36);
  }
  const gBank = (g) => g.exercises.concat((window.GG && GG.pool[g.id]) || []);
  function gMastery(g) {
    const bank = gBank(g), rec = (S.gm || {})[g.id] || {};
    let mastered = 0, seen = 0, weak = 0;
    bank.forEach((ex) => {
      const r = rec[gKey(ex)];
      if (!r) return;
      seen++;
      if (r[0] >= MASTER_AT) mastered++;
      else if (r[2] > 0) weak++;
    });
    return { total: bank.length || 1, mastered, seen, weak };
  }
  function gRecord(id, ex, ok) {
    S.gm = S.gm || {};
    const rec = (S.gm[id] = S.gm[id] || {});
    const k = gKey(ex), r = rec[k] || [0, 0, 0, 0];
    r[0] = ok ? r[0] + 1 : 0;
    r[1]++;
    if (!ok) r[2]++;
    r[3] = Math.floor(Date.now() / 60000);
    rec[k] = r;
    save();
  }
  // 가중치: 틀린 문제 ↑↑, 처음 보는 문제 ↑, 익힌 문제 ↓ (가끔 복습)
  function gWeight(r) {
    if (!r) return 3;
    if (r[0] >= MASTER_AT) return 0.25;
    if (r[0] === 0) return 6 + Math.min(r[2], 4) * 1.5;
    return r[0] === 1 ? 4.5 : 3.5;
  }
  function gPick(g, n, { weakOnly = false, avoid = new Set() } = {}) {
    const rec = (S.gm || {})[g.id] || {};
    let pool = gBank(g).map((ex) => ({ ex, k: gKey(ex) })).filter((x) => !avoid.has(x.k));
    if (weakOnly) pool = pool.filter((x) => { const r = rec[x.k]; return r && r[0] < MASTER_AT && r[2] > 0; });
    const out = [];
    while (out.length < n && pool.length) {
      const w = pool.map((x) => gWeight(rec[x.k]));
      let t = Math.random() * w.reduce((a, b) => a + b, 0), j = 0;
      while (j < pool.length - 1 && (t -= w[j]) > 0) j++;
      out.push(pool.splice(j, 1)[0].ex);
    }
    return out;
  }

  function grammarPractice(id, mode = "ten") {
    const g = GRAMMAR.find((x) => x.id === id);
    if (!g) return (location.hash = "#/grammar");
    const blank = (s) => esc(s).replace(/___/g, '<span class="mark">&nbsp;?&nbsp;</span>');
    const endless = mode === "endless";
    const recent = [];           // 최근에 낸 문제(바로 또 나오지 않게)
    const retried = new Set();   // 이번 판에 다시 낸 문제
    let sessionOk = 0, sessionN = 0, newlyMastered = 0;

    function toQ(ex, again = false) {
      const full = fillSentence(ex);
      const explain = `${ex.e}<div class="ex">${sayBtn(full)}<div><div style="font-weight:700;color:var(--ink)">${esc(full)}</div><div class="small">${esc(ex.ko || "")}</div></div></div>`;
      const tag = again ? `<div class="again-tag">🔁 아까 틀린 문제예요</div>` : "";
      const q = ex.t === "c"
        ? { kind: "choice", label: ex.q.includes("___") ? "빈칸에 알맞은 것을 골라 주세요" : "알맞은 것을 골라 주세요", prompt: `${tag}<div class="q-word sm">${blank(ex.q)}</div><div class="q-sub">${esc(ex.ko || "")}</div>`, options: ex.o.map(esc), answer: ex.a, explain }
        : { kind: "write", label: "빈칸을 직접 채워 주세요 ⌨️", prompt: `${tag}<div class="q-word sm">${blank(ex.q)}</div><div class="q-sub">${esc(ex.ko || "")}</div>`, answers: ex.a, explain };
      q.again = again;
      q.onAnswer = (ok) => {
        const k = gKey(ex), before = (((S.gm || {})[id] || {})[k] || [0])[0];
        gRecord(id, ex, ok);
        sessionN++; if (ok) sessionOk++;
        if (ok && before + 1 === MASTER_AT) { newlyMastered++; toast("🧠 한 문제 익힘!"); }
        recent.push(k); if (recent.length > 12) recent.shift();
        const pos = qs.indexOf(q);
        // 틀리면 조금 뒤에 같은 문제를 한 번 더
        if (!ok && !retried.has(k)) {
          retried.add(k);
          const at = Math.min(qs.length, pos + 3 + Math.floor(Math.random() * 2));
          qs.splice(endless ? Math.max(at, pos + 1) : qs.length, 0, toQ(ex, true));
        }
        // 끝없이 모드: 항상 다음 문제를 넉넉히 채워 둠
        if (endless) while (qs.length < pos + 3) {
          const nx = gPick(g, 1, { avoid: new Set(recent) })[0] || gPick(g, 1)[0];
          if (!nx) break;
          qs.push(toQ(nx));
        }
      };
      return q;
    }

    let first = mode === "weak" ? gPick(g, 10, { weakOnly: true }) : gPick(g, endless ? 3 : 10);
    if (!first.length) first = gPick(g, 10);
    const qs = first.map((ex) => toQ(ex));
    first.forEach((ex) => recent.push(gKey(ex)));

    runQuiz({
      questions: qs, backHref: `#/grammar/${id}`, xpPer: 10,
      status: endless ? (i) => { const m = gMastery(g); return { pct: (m.mastered / m.total) * 100, text: `${i + 1}번째 · 🧠${m.mastered}/${m.total}` }; } : null,
      onDone: (r) => {
        const firstTry = r.results.filter((x) => !x.q.again);
        const correct = firstTry.filter((x) => x.ok).length;
        const prev = S.grammar[id];
        S.grammar[id] = { best: Math.max(prev ? prev.best : 0, correct), date: dayStr() };
        save();
        const m = gMastery(g);
        const idx = GRAMMAR.indexOf(g);
        const nextG = GRAMMAR[idx + 1];
        quizResult({ r: { correct, total: firstTry.length, results: r.results }, title: `${g.title} 연습 · 익힘 ${m.mastered}/${m.total}${newlyMastered ? ` (+${newlyMastered})` : ""}`, again: location.hash, back: nextG ? `#/grammar/${nextG.id}` : "#/grammar", backLabel: nextG ? `다음 레슨: ${nextG.title} ›` : "문법 목록으로" });
      },
    });
  }

  /* ================= 🇦🇹 🇨🇭 지역 독일어 (오스트리아 · 스위스) ================= */
  const VARIANTS = {
    at: { data: "AUSTRIA", flag: "🇦🇹", name: "오스트리아 독일어", where: "오스트리아", lang: "de-AT", bg: "#FBE3E3", tag: "같은 독일어, 다른 단어 · Servus aus Wien!" },
    ch: { data: "SWISS", flag: "🇨🇭", name: "스위스 독일어", where: "스위스", lang: "de-CH", bg: "#FDE2E2", tag: "Grüezi! 말은 방언, 글은 표준어 · Merci vielmal!" },
  };
  function austria(tab, sub, key = "at") {
    const V = VARIANTS[key], A = window[V.data];
    const tabs = [["words", "단어"], ["phrases", "표현"], ["dialog", "대화"], ["grammar", "문법·발음"], ["quiz", "퀴즈"]];
    const atSay = (t, rate) => `<button class="mini-btn" data-say="${esc(t)}" data-lang="${V.lang}"${rate ? ` data-rate="${rate}"` : ""}>${rate ? "🐢" : "🔊"}</button>`;
    if (tab === "quiz") return austriaQuiz(key);
    view.innerHTML = `
      <a class="back" href="#/">‹ 홈</a>
      <div class="page-head row"><div class="emo at-flag" style="background:${V.bg}">${V.flag}</div>
        <div><h1 style="font-size:24px">${V.name}</h1><p style="margin:0">${V.tag}</p></div></div>
      <div class="segmented">${tabs.map(([k, l]) => `<button data-t="${k}" class="${k === tab ? "on" : ""}">${l}</button>`).join("")}</div>
      <div id="atBody"></div>`;
    $$(".segmented button").forEach((b) => (b.onclick = () => { location.hash = `#/${key}/${b.dataset.t}`; }));
    const body = $("#atBody");

    if (tab === "words") {
      const cats = [...new Set(A.words.map((w) => w[3]))];
      const draw = (cat) => {
        const list = A.words.filter((w) => !cat || w[3] === cat);
        $("#atList").innerHTML = list.map(([at, de, ko, c, ex, exKo]) => `
          <div class="card at-word">
            <div class="at-pair"><div><span class="at-tag">${V.flag}</span> <b class="at-de">${esc(at)}</b> ${atSay(at)}</div>
              <div class="muted"><span class="at-tag de">🇩🇪</span> ${esc(de)}</div></div>
            <div class="dict-ko">${esc(ko)}</div>
            <div class="dict-ex">${atSay(ex)} <span class="de">${esc(ex)}</span><div class="ko">${esc(exKo)}</div></div>
          </div>`).join("");
      };
      body.innerHTML = `<p class="small muted" style="margin:0 4px 10px">${V.flag} ${V.where}에서 쓰는 말 · 🇩🇪 독일 표준어. 독일 사람도 대부분 알아들어요!</p>
        <div class="pill-group" id="atCats" style="margin:0 0 12px"><button class="on" data-c="">전체 ${A.words.length}</button>${cats.map((c) => `<button data-c="${esc(c)}">${esc(c)}</button>`).join("")}</div>
        <div class="stack" id="atList"></div>`;
      $$("#atCats button").forEach((b) => (b.onclick = () => { $$("#atCats button").forEach((x) => x.classList.toggle("on", x === b)); draw(b.dataset.c); }));
      draw("");
    } else if (tab === "phrases") {
      body.innerHTML = `<div class="stack">${A.phrases.map(([at, de, ko, when]) => `
        <div class="card at-word">
          <div class="row-between"><b class="at-de">${esc(at)}</b><span>${atSay(at)}${atSay(at, 0.6)}</span></div>
          <div class="dict-ko">${esc(ko)}</div>
          <div class="small muted">🇩🇪 ${esc(de)}</div>
          <div class="small" style="margin-top:4px">💡 ${esc(when)}</div>
        </div>`).join("")}</div>`;
    } else if (tab === "dialog") {
      const di = sub != null && A.dialogues[+sub] ? +sub : null;
      if (di == null) {
        body.innerHTML = `<div class="dlg-list">${A.dialogues.map((g, i) => `
          <a class="card dlg-item" href="#/${key}/dialog/${i}"><div class="num">${g.emoji}</div>
            <div style="flex:1;min-width:0"><h3>${esc(g.title)}</h3><p>${esc(g.lines[0][1])}</p></div></a>`).join("")}</div>`;
        return;
      }
      const g = A.dialogues[di];
      body.innerHTML = `
        <a class="back" href="#/${key}/dialog" style="margin-top:0">‹ 대화 목록</a>
        <div class="card" style="margin-bottom:14px"><div class="row-between"><b style="font-size:17px">${g.emoji} ${esc(g.title)}</b><span class="chip">${di + 1} / ${A.dialogues.length}</span></div>
          <div class="grid-2" style="margin-top:12px"><button class="btn btn-sm" id="playAll">▶ 전체 듣기</button><button class="btn btn-ghost btn-sm" id="trAll">해석 숨기기</button></div></div>
        <div class="dlg" id="dlg">${g.lines.map(([who, de, ko]) => `
          <div class="msg ${who === "me" ? "me" : "them"}">
            <div class="who">${who === "me" ? "🙋 나" : V.flag + " 상대방"}</div>
            <div class="bub">${esc(de)}</div>
            <div class="tools">${atSay(de)}${atSay(de, 0.6)}</div>
            <div class="tr">${esc(ko)}</div>
          </div>`).join("")}</div>
        <div class="grid-2" style="margin-top:6px">
          ${di > 0 ? `<a class="btn btn-ghost btn-sm" href="#/${key}/dialog/${di - 1}">← 이전 대화</a>` : `<a class="btn btn-ghost btn-sm" href="#/${key}/dialog">대화 목록</a>`}
          ${di + 1 < A.dialogues.length ? `<a class="btn btn-sm" href="#/${key}/dialog/${di + 1}">다음 대화 →</a>` : `<a class="btn btn-sm" href="#/${key}/quiz">퀴즈 풀기 →</a>`}
        </div>`;
      const dlg = $("#dlg");
      let shown = true, playing = false;
      $("#trAll").onclick = (e) => { shown = !shown; $$(".tr", dlg).forEach((t) => t.classList.toggle("hidden", !shown)); e.target.textContent = shown ? "해석 숨기기" : "해석 보기"; };
      $("#playAll").onclick = async (e) => {
        const btn = e.target;
        if (playing) { playing = false; Speech.stop && Speech.stop(); btn.textContent = "▶ 전체 듣기"; return; }
        playing = true; btn.textContent = "■ 멈추기";
        for (let i = 0; i < g.lines.length && playing; i++) {
          if (!document.body.contains(dlg)) return;
          const m = dlg.children[i];
          $$(".msg", dlg).forEach((x) => x.classList.remove("now"));
          m.classList.add("now");
          m.scrollIntoView({ block: "center", behavior: "smooth" });
          await Speech.speak(g.lines[i][1], { lang: V.lang });
          await new Promise((r) => setTimeout(r, 350));
        }
        $$(".msg", dlg).forEach((x) => x.classList.remove("now"));
        playing = false; btn.textContent = "▶ 전체 듣기";
      };
      onCleanup(() => { playing = false; });
    } else {
      body.innerHTML = `<div class="lesson">${A.grammar.map((gr) => `
        <div class="card"><h2>${esc(gr.h)}</h2>${gr.p.map((x) => `<p>${x}</p>`).join("")}
          <table class="tbl"><thead><tr><th>${V.flag} ${V.where}</th><th>🇩🇪 독일</th><th>뜻</th></tr></thead>
          <tbody>${gr.examples.map(([at, de, ko]) => `<tr><td class="hl">${esc(at)} ${atSay(at)}</td><td>${esc(de) || "—"}</td><td>${esc(ko)}</td></tr>`).join("")}</tbody></table>
        </div>`).join("")}</div>`;
    }
  }

  function austriaQuiz(key = "at") {
    const V = VARIANTS[key], A = window[V.data];
    const items = shuffle(A.words).slice(0, 8).map((w) => ({ w, kind: Math.random() < 0.5 ? "at2de" : "ko2at" }))
      .concat(shuffle(A.phrases).slice(0, 4).map((p) => ({ p, kind: "phrase" })));
    const qs = shuffle(items).map((it) => {
      if (it.kind === "phrase") {
        const [at, de, ko] = it.p;
        const opts = shuffle([ko, ...shuffle(A.phrases.filter((x) => x !== it.p)).slice(0, 3).map((x) => x[2])]);
        return { kind: "choice", label: `이 ${V.where} 표현의 뜻은?`, prompt: `<div class="q-word sm">${esc(at)}</div>`, sayFirst: at, sayLang: V.lang, options: opts.map(esc), answer: opts.indexOf(ko), explain: `${V.flag} <b>${esc(at)}</b> = 🇩🇪 ${esc(de)} · ${esc(ko)}` };
      }
      const [at, de, ko, , ex, exKo] = it.w;
      const others = shuffle(A.words.filter((x) => x !== it.w)).slice(0, 3);
      const exp = `${V.flag} <b>${esc(at)}</b> = 🇩🇪 ${esc(de)} · ${esc(ko)}<div class="ex"><div><div style="font-weight:700">${esc(ex)}</div><div class="small">${esc(exKo)}</div></div></div>`;
      if (it.kind === "at2de") {
        const opts = shuffle([de, ...others.map((x) => x[1])]);
        return { kind: "choice", label: "독일 표준어로는?", prompt: `<div class="q-word sm">${V.flag} ${esc(at)}</div><div class="q-sub">${esc(ko)}</div>`, sayFirst: at, sayLang: V.lang, options: opts.map(esc), answer: opts.indexOf(de), explain: exp };
      }
      const opts = shuffle([at, ...others.map((x) => x[0])]);
      return { kind: "choice", label: `${V.where}에서는 뭐라고 할까요?`, prompt: `<div class="q-word sm">${esc(ko)}</div><div class="q-sub">🇩🇪 ${esc(de)}</div>`, options: opts.map(esc), answer: opts.indexOf(at), explain: exp };
    });
    runQuiz({
      questions: qs, backHref: "#/${key}", xpPer: 10,
      onDone: (r) => quizResult({ r, title: "${V.flag} ${V.name} 퀴즈", again: "#/${key}/quiz", back: "#/${key}", backLabel: `${V.name}로` }),
    });
  }

  /* ================= TALK (실생활 회화) ================= */
  function talkHome() {
    view.innerHTML = `
      <div class="page-head"><h1>실생활 회화</h1><p>상황마다 여러 대화를 직접 주고받아 봐요</p></div>
      <div class="notice" style="margin-bottom:14px">🎧 표현 듣기·따라 쓰기 → 💬 상황별 대화 → ✍️ 받아쓰기 순서로 해 보세요. 대화에서는 🎤로 말하거나 타이핑으로 답하면 돼요.</div>
      ${[["life", "생활 회화"], ["art", "🎨 미술·공예 현장"]].map(([cat, label]) => `
      <div class="section-title">${label} <small>${SITUATIONS.filter((s) => (s.category || "life") === cat).length}개 상황</small></div>
      <div class="sit-grid">
        ${SITUATIONS.filter((s) => (s.category || "life") === cat).map((s) => {
          const nd = dlgDone(s), tot = s.dialogues.length;
          return `<a class="sit-card" href="#/talk/${s.id}/dialog">
            <div class="emo" style="background:${s.color}">${s.emoji}</div>
            <div class="row-between"><h3>${esc(s.title)}</h3>${nd >= tot ? '<span class="done-badge">✓</span>' : nd ? `<span class="chip">${nd}/${tot}</span>` : ""}</div>
            <p>${esc(s.desc)}</p>
            <div style="margin-top:8px">${lvlBadge(s.level)}</div>
          </a>`;
        }).join("")}
      </div>`).join("")}`;
  }

  function dlgDone(s) {
    const st = S.talk[s.id] || {};
    const d = st.dlgs || {};
    if (st.dialog && !d[0]) d[0] = true; // 예전 기록 호환
    return s.dialogues.filter((_, i) => d[i]).length;
  }

  /* 핵심 단어 강조 */
  function kwForms(keywords) {
    const forms = [];
    keywords.forEach(([de]) => de.split(/\s*\/\s*/).forEach((f) => {
      f = f.replace(/^(der|die|das)\s+/i, "").replace(/[…?!.]/g, "").trim();
      if (!f) return;
      const q = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (/\s/.test(f)) forms.push({ re: q(f) });
      else forms.push({ re: q(f.slice(0, Math.max(4, f.length - 3))) + "[\\p{L}]*" });
    }));
    return forms;
  }
  function markKw(text, forms) {
    let html = esc(text);
    if (!forms.length) return html;
    const re = new RegExp("(^|[^\\p{L}])(" + forms.map((f) => f.re).join("|") + ")(?![\\p{L}])", "giu");
    return html.replace(re, (m, pre, w) => `${pre}<mark class="kwm">${w}</mark>`);
  }
  const kwChips = (keywords) => `<div class="kw-box">${keywords.map(([de, ko]) => `<button class="kw" data-say="${esc(de.replace(/…/g, ""))}"><b>${esc(de)}</b><span>${esc(ko)}</span></button>`).join("")}</div>`;

  function situation(id, tab, sub) {
    const s = SITUATIONS.find((x) => x.id === id);
    if (!s) return (location.hash = "#/talk");
    const tabs = [["dialog", "상황별 대화"], ["phrases", "표현"], ["dictation", "받아쓰기"]];
    if (tab === "roleplay") tab = "dialog";
    view.innerHTML = `
      <a class="back" href="#/talk">‹ 실생활 회화</a>
      <div class="page-head row"><div class="emo" style="font-size:30px;width:54px;height:54px;border-radius:18px;display:grid;place-items:center;background:${s.color}">${s.emoji}</div>
        <div><h1 style="font-size:24px">${esc(s.title)}</h1><p style="margin:0">${esc(s.desc)} · ${lvlBadge(s.level)}</p></div></div>
      <div class="segmented">${tabs.map(([k, l]) => `<button data-t="${k}" class="${k === tab ? "on" : ""}">${l}</button>`).join("")}</div>
      <div id="talkBody"></div>`;
    $$(".segmented button").forEach((b) => (b.onclick = () => { location.hash = `#/talk/${id}/${b.dataset.t}`; }));
    const body = $("#talkBody");
    if (tab === "dialog") return sub != null && s.dialogues[+sub] ? talkDialog(s, body, +sub) : talkDialogList(s, body);
    if (tab === "dictation") return talkDictation(s, body);
    return talkPhrases(s, body);
  }

  function talkPhrases(s, body) {
    body.innerHTML = `<p class="small muted" style="margin:0 4px 10px">🔊 보통 속도 · 🐢 천천히 · <b>따라 쓰기</b>로 문장을 손에 익혀요 (연습용이라 기록은 남지 않아요)</p><div class="stack" id="phList"></div>`;
    const list = $("#phList");
    s.phrases.forEach(([de, ko]) => {
      const card = document.createElement("div");
      card.className = "card phrase";
      card.innerHTML = `
        <div class="ptop">${sayBtn(de)}<button class="speak-btn" data-say="${esc(de)}" data-rate="0.6" title="천천히 듣기" aria-label="천천히 듣기" style="background:var(--sun-soft);font-size:17px">🐢</button>
          <div style="flex:1;min-width:0"><div class="de">${esc(de)}</div><div class="ko">${esc(ko)}</div></div></div>
        <button class="btn btn-ghost btn-sm toggle">✍️ 따라 쓰기</button>
        <div class="practice"><div class="res" style="margin-bottom:8px"></div></div>`;
      const practice = $(".practice", card), res = $(".res", card);
      // 따라 쓰기: 위 문장을 보고 그대로 써 보는 일회성 연습 (XP·기록 저장 안 함)
      const inp = answerInput({
        placeholder: "위 문장을 그대로 따라 써 보세요",
        mic: false,
        onSubmit: ({ text }) => {
          const sc = Speech.similarity(text, de);
          res.innerHTML = sc >= 0.99
            ? `<div class="small" style="color:#1E8A5A;font-weight:800">✓ 완벽해요!</div>`
            : `<div style="font-size:15px">${diffHtml(text, de)}</div>`;
          inp.clear();
        },
      });
      practice.appendChild(inp.el);
      $(".toggle", card).onclick = () => {
        card.classList.toggle("open");
        res.innerHTML = "";
        inp.clear();
        if (card.classList.contains("open")) inp.focus();
      };
      list.appendChild(card);
    });
  }

  function talkDialogList(s, body) {
    const d = (S.talk[s.id] || {}).dlgs || {};
    body.innerHTML = `<p class="small muted" style="margin:0 4px 10px">대화를 골라 상대방과 직접 주고받아 보세요. <mark class="kwm">노란 줄</mark>은 핵심 단어예요.</p>
      <div class="dlg-list">${s.dialogues.map((g, i) => `
        <a class="card dlg-item ${d[i] || (i === 0 && (S.talk[s.id] || {}).dialog) ? "done" : ""}" href="#/talk/${s.id}/dialog/${i}">
          <div class="num">${d[i] || (i === 0 && (S.talk[s.id] || {}).dialog) ? "✓" : i + 1}</div>
          <div style="flex:1;min-width:0"><h3>${esc(g.title)}</h3><p>${esc(g.scene)}</p>
            <div class="small" style="margin-top:6px;color:var(--muted)">${g.keywords.map((k) => esc(k[0])).join(" · ")}</div></div>
        </a>`).join("")}</div>`;
  }

  function talkDialog(s, body, di) {
    const g = s.dialogues[di];
    const forms = kwForms(g.keywords);
    const next = di + 1 < s.dialogues.length ? di + 1 : null;
    const st = (S.talk[s.id] = S.talk[s.id] || {});
    st.dlgs = Object.assign(st.dlgs || {}, { [di]: true });
    save();
    const lines = g.lines.map((l) => (l.who === "them" ? { me: false, de: l.de, ko: l.ko } : { me: true, de: l.model, ko: l.hint }));
    body.innerHTML = `
      <a class="back" href="#/talk/${s.id}/dialog" style="margin-top:0">‹ 대화 목록</a>
      <div class="card" style="margin-bottom:14px">
        <div class="row-between"><b style="font-size:17px">${di + 1}. ${esc(g.title)}</b><span class="chip">${di + 1} / ${s.dialogues.length}</span></div>
        <div class="scene">${esc(g.scene)}</div>
        <div class="small muted" style="margin-top:10px;font-weight:700">핵심 단어 <span style="font-weight:400">(누르면 들려요)</span></div>
        ${kwChips(g.keywords)}
        <div class="grid-2" style="margin-top:12px"><button class="btn btn-sm" id="playAll">▶ 전체 듣기</button><button class="btn btn-ghost btn-sm" id="trAll">해석 숨기기</button></div>
      </div>
      <div class="dlg" id="dlg">${lines.map((l, i) => `
        <div class="msg ${l.me ? "me" : "them"}" data-i="${i}">
          <div class="who">${l.me ? "🙋 나" : s.emoji + " 상대방"}</div>
          <div class="bub">${markKw(l.de, forms)}</div>
          <div class="tools"><button class="mini-btn" data-say="${esc(l.de)}">🔊</button><button class="mini-btn" data-say="${esc(l.de)}" data-rate="0.6">🐢</button></div>
          <div class="tr">${l.me ? "💬 " : ""}${esc(l.ko)}</div>
        </div>`).join("")}</div>
      <div class="grid-2" style="margin-top:6px">
        ${di > 0 ? `<a class="btn btn-ghost btn-sm" href="#/talk/${s.id}/dialog/${di - 1}">← 이전 대화</a>` : `<a class="btn btn-ghost btn-sm" href="#/talk/${s.id}/dialog">대화 목록</a>`}
        ${next != null ? `<a class="btn btn-sm" href="#/talk/${s.id}/dialog/${next}">다음 대화 →</a>` : `<a class="btn btn-sm" href="#/talk/${s.id}/phrases">표현 보기 →</a>`}
      </div>`;
    const dlg = $("#dlg");
    let shown = true;
    $("#trAll").onclick = (e) => {
      shown = !shown;
      $$(".tr", dlg).forEach((t) => t.classList.toggle("hidden", !shown));
      e.target.textContent = shown ? "해석 숨기기" : "해석 보기";
    };
    let playing = false;
    $("#playAll").onclick = async (e) => {
      const btn = e.target;
      if (playing) { playing = false; Speech.stop && Speech.stop(); btn.textContent = "▶ 전체 듣기"; return; }
      playing = true; btn.textContent = "■ 멈추기";
      for (let i = 0; i < lines.length && playing; i++) {
        if (!document.body.contains(dlg)) return;
        const m = dlg.children[i];
        $$(".msg", dlg).forEach((x) => x.classList.remove("now"));
        m.classList.add("now");
        m.scrollIntoView({ block: "center", behavior: "smooth" });
        await Promise.race([Speech.speak(lines[i].de, { btn: $(".mini-btn", m) }), new Promise((r) => setTimeout(r, 8000))]);
        await new Promise((r) => setTimeout(r, 350));
      }
      playing = false;
      $$(".msg", dlg).forEach((x) => x.classList.remove("now"));
      if (document.body.contains(btn)) btn.textContent = "▶ 전체 듣기";
    };
  }

  function talkDictation(s, body) {
    const items = shuffle(s.phrases);
    let i = 0, total = 0;
    function render() {
      if (i >= items.length) {
        const avg = Math.round((total / items.length) * 100);
        S.talk[s.id] = Object.assign(S.talk[s.id] || {}, { dictation: avg });
        save();
        body.innerHTML = `<div class="card center pop"><div class="mascot" style="width:80px;height:80px;margin:0 auto 6px">${mascot(avg >= 70 ? "wow" : "happy")}</div>
          <b style="font-size:18px">받아쓰기 완료!</b><p class="muted small" style="margin-top:4px">평균 정확도 ${avg}%</p>
          <button class="btn btn-block" style="margin-top:14px" id="again">다시 하기</button></div>`;
        $("#again").onclick = () => route();
        return;
      }
      const [de, ko] = items[i];
      body.innerHTML = `
        <div class="row-between" style="margin:0 4px 10px"><span class="small muted" style="font-weight:700">듣고 그대로 써 보세요</span><span class="chip">${i + 1} / ${items.length}</span></div>
        <div class="q-card">
          <div class="row" style="justify-content:center;gap:14px">${sayBtn(de, "lg", "듣기")}<button class="speak-btn lg" data-say="${esc(de)}" data-rate="0.6" title="천천히" style="background:var(--sun-soft);font-size:26px">🐢</button></div>
          <div class="q-sub" style="margin-top:10px">몇 번이든 다시 들을 수 있어요</div>
        </div>
        <div id="dicIn"></div><div id="dicRes" style="margin-top:12px"></div>`;
      const inp = answerInput({
        placeholder: "들은 문장을 입력하세요", mic: false,
        onSubmit: ({ text }) => {
          inp.setDisabled(true);
          const sc = Speech.similarity(text, de);
          total += sc;
          if (sc >= 0.85) addXP(10);
          $("#dicRes").innerHTML = `<div class="card">${scorePill(sc)}<div style="margin-top:10px;font-size:17px">${diffHtml(text, de)}</div>
            <div class="muted small" style="margin-top:6px">${esc(ko)}</div>
            <button class="btn btn-block btn-mint" style="margin-top:12px" id="nx">${i === items.length - 1 ? "결과 보기" : "다음 문장 →"}</button></div>`;
          $("#nx").onclick = () => { i++; render(); };
          $("#nx").focus({ preventScroll: true });
        },
      });
      $("#dicIn").appendChild(inp.el);
    }
    render();
  }

  function talkRoleplay(s, body) {
    body.innerHTML = `
      <div class="card">
        <div class="row"><div class="mascot" style="width:56px;height:56px;flex:none">${mascot("happy")}</div><div><b style="font-size:17px">AI와 ${esc(s.title)} 역할극</b><p class="small muted">정해진 대본 없이 자유롭게 대화해요. 틀린 문장은 바로 고쳐 드려요!</p></div></div>
        <table class="tbl" style="margin-top:14px"><tbody>
          <tr><th style="width:84px">AI 역할</th><td>${esc(s.roleplay.ai)}</td></tr>
          <tr><th>내 역할</th><td>${esc(s.roleplay.user)}</td></tr>
          <tr><th>목표</th><td>${esc(s.roleplay.goal)}</td></tr>
        </tbody></table>
        <p class="small muted" style="margin-top:10px">💡 '표현' 탭의 문장을 활용해 보세요. 모르는 말은 한국어로 물어봐도 돼요.</p>
        <button class="btn btn-block" style="margin-top:14px" id="startRp">역할극 시작하기</button>
      </div>`;
    $("#startRp").onclick = () => { startChat(s.id); location.hash = "#/chat"; };
  }

  /* ================= CHAT ================= */
  function newChat(topic) {
    S.chat = { topic, provider: AI.provider(), history: [], ui: [] };
    save();
  }
  function startChat(topic) { newChat(topic); }

  function chatView() {
    if (AI.warm) AI.warm(); // AI 모듈·보안 확인을 미리 준비해서 첫 답장을 빠르게
    if (!AI.isReady()) {
      const isClaude = AI.provider() === "claude";
      view.innerHTML = `
        <div class="page-head"><h1>AI 채팅</h1><p>독일어로 대화하면 틀린 문장을 이유와 함께 고쳐 줘요</p></div>
        <div class="card center" style="padding:28px 20px">
          <div class="mascot mascot-wobble" style="width:96px;height:96px;margin:0 auto 10px">${mascot("wow")}</div>
          <b style="font-size:18px">AI를 연결하면 시작할 수 있어요</b>
          <p class="muted small" style="margin-top:6px">${isClaude
            ? "지금은 Claude가 선택돼 있어요. 설정에서 Claude API 키를 넣어 주세요."
            : "무료 Gemini(Firebase)로 연결할 수 있어요. 설정에 Firebase 설정값을 한 번만 붙여 넣으면 돼요. API 키 결제는 필요 없어요."}</p>
          <a class="btn btn-block" style="margin-top:16px" href="#/settings">설정에서 AI 연결하기</a>
        </div>
        <div class="card" style="margin-top:12px">
          <b>이런 걸 할 수 있어요</b>
          <ul class="small" style="color:var(--ink-2);padding-left:18px;margin:8px 0 0">
            <li>독수리 Adli와 자유롭게 일상 대화</li>
            <li>카페·식당·병원 등 실생활 상황 역할극</li>
            <li>내가 틀린 부분을 <b>고친 문장 + 틀린 이유(한국어)</b>로 설명</li>
            <li>AI 답변 듣기 🔊, 마이크로 말하기 🎤 (안 되면 타이핑)</li>
          </ul>
        </div>`;
      return;
    }
    if (!S.chat || (S.chat.provider || "claude") !== AI.provider()) newChat(S.chat ? S.chat.topic : "free");
    const c = S.chat;
    const sit = SITUATIONS.find((x) => x.id === c.topic);
    const level = S.settings.chatLevel;

    view.innerHTML = `
      <div class="chat-wrap">
        <div class="topic-chips">
          <button data-topic="free" class="${c.topic === "free" ? "on" : ""}">🦅 자유 대화</button>
          ${SITUATIONS.map((x) => `<button data-topic="${x.id}" class="${c.topic === x.id ? "on" : ""}">${x.emoji} ${esc(x.title)}</button>`).join("")}
        </div>
        <div class="chat-head">
          <div class="mascot">${mascot("happy")}</div>
          <div style="flex:1;min-width:0">
            <div class="t">${sit ? `${sit.emoji} ${esc(sit.title)} 역할극` : "Adli와 수다 떨기"}</div>
            <div class="s">${sit ? esc(sit.roleplay.user) + " 역할 · " : ""}틀리면 바로 고쳐 드려요</div>
          </div>
          <div class="pill-group" id="lvlPills" title="내 레벨 (AI 말투 난이도)">${LEVELS.map((L) => `<button data-l="${L}" class="${L === level ? "on" : ""}" style="padding:4px 9px;font-size:12px">${L}</button>`).join("")}</div>
        </div>
        <div class="chat-log" id="log"></div>
        <div class="chat-input">
          <div id="chatIn"></div>
          <div class="row-between" style="margin-top:6px"><span class="small muted">한국어로 "이건 독일어로 뭐야?"라고 물어봐도 돼요</span><button class="mini-btn" id="resetChat">🔄 새 대화</button></div>
        </div>
      </div>`;

    $$(".topic-chips button").forEach((b) => (b.onclick = () => {
      if (b.dataset.topic === c.topic) return;
      if (c.ui.length > 2 && !confirm("지금 대화를 끝내고 새 주제로 시작할까요?")) return;
      newChat(b.dataset.topic);
      route();
    }));
    $$("#lvlPills button").forEach((b) => (b.onclick = () => {
      S.settings.chatLevel = b.dataset.l;
      save();
      $$("#lvlPills button").forEach((x) => x.classList.toggle("on", x === b));
      toast(`AI가 ${b.dataset.l} 수준으로 말할게요`);
    }));
    $("#resetChat").onclick = () => { if (!c.ui.length || confirm("대화를 지우고 새로 시작할까요?")) { newChat(c.topic); route(); } };

    const log = $("#log");
    const inp = answerInput({
      placeholder: "독일어로 말해 보세요…",
      autoSubmitSpeech: false,
      onSubmit: ({ text }) => send(text),
    });
    $("#chatIn").appendChild(inp.el);

    function renderLog() {
      log.innerHTML = "";
      c.ui.forEach((m, idx) => log.appendChild(renderMsg(m, idx === c.ui.length - 1)));
    }
    function renderMsg(m) {
      const frag = document.createDocumentFragment();
      if (m.kind === "me") {
        const d = document.createElement("div");
        d.className = "msg me";
        d.innerHTML = `<div class="bub">${esc(m.text)}</div>`;
        frag.appendChild(d);
        if (m.fb) {
          const f = m.fb;
          const box = document.createElement("div");
          const asked = /[ㄱ-ㆎ가-힣]/.test(m.text); // 한국어로 물어본 경우
          if (asked && f.corrected) {
            box.className = "fix-card";
            const why = f.corrections.map((x) => x.reason).filter(Boolean).join(" ");
            box.innerHTML = `<div class="fix-title">💡 독일어로는 이렇게 말해요</div>
              <div class="fixed">${sayBtn(f.corrected)}<span>${esc(f.corrected)}</span></div>
              ${why ? `<div class="why" style="margin-top:6px">${esc(why)}</div>` : ""}
              ${f.tip ? `<div class="tip">💡 ${esc(f.tip)}</div>` : ""}`;
          } else if (f.has_errors && f.corrections.length) {
            box.className = "fix-card";
            box.innerHTML = `<div class="fix-title">✏️ 이렇게 고쳐 볼까요?</div>
              <div class="fixed">${sayBtn(f.corrected)}<span>${esc(f.corrected)}</span></div>
              ${f.corrections.map((x) => `<div class="fix-item"><div class="chg"><span class="tag">${esc(x.type)}</span><del>${esc(x.wrong)}</del> → <ins>${esc(x.right)}</ins></div><div class="why">${esc(x.reason)}</div></div>`).join("")}
              ${f.tip ? `<div class="tip">💡 ${esc(f.tip)}</div>` : ""}`;
          } else {
            box.className = "ok-card";
            box.innerHTML = "✓ 완벽한 문장이에요!" + (f.tip ? ` · 💡 ${esc(f.tip)}` : "");
          }
          frag.appendChild(box);
        }
      } else if (m.kind === "bot") {
        const d = document.createElement("div");
        d.className = "msg them";
        d.innerHTML = `<div class="who">${sit ? sit.emoji : "🦅"} ${sit ? "상대방" : "Adli"}</div><div class="bub">${esc(m.de)}</div>
          <div class="tools"><button class="mini-btn" data-say="${esc(m.de)}">🔊 듣기</button><button class="mini-btn" data-say="${esc(m.de)}" data-rate="0.6">🐢</button><button class="mini-btn tr-btn">해석</button></div>
          <div class="tr hidden">${esc(m.ko)}</div>`;
        $(".tr-btn", d).onclick = () => $(".tr", d).classList.toggle("hidden");
        frag.appendChild(d);
      }
      return frag;
    }
    function scrollBottom() { requestAnimationFrame(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })); }

    let busy = false;
    async function send(text, isStart = false) {
      if (busy) return;
      busy = true;
      inp.setDisabled(true);
      let meItem = null;
      if (!isStart) {
        meItem = { kind: "me", text };
        c.ui.push(meItem);
        log.appendChild(renderMsg(meItem));
        inp.clear();
      }
      c.history.push(AI.userEntry(c.provider, isStart ? "[START]" : text));
      const typing = document.createElement("div");
      typing.className = "typing";
      typing.innerHTML = "<i></i><i></i><i></i><span class='typing-t'></span>";
      log.appendChild(typing);
      const tStart = Date.now();
      const tTimer = setInterval(() => {
        const sec = Math.round((Date.now() - tStart) / 1000);
        const t = typing.querySelector(".typing-t");
        if (!t || !document.body.contains(typing)) return clearInterval(tTimer);
        if (sec >= 3) t.textContent = sec < 12 ? ` 답장 쓰는 중… ${sec}초` : ` 서버가 느려요, 다른 모델로 시도 중… ${sec}초`;
      }, 1000);
      scrollBottom();
      try {
        const { data, assistantEntry } = await AI.chat({ provider: c.provider, history: c.history, level: S.settings.chatLevel, scenario: sit ? sit.roleplay : null });
        if (S.chat !== c) return; // 그 사이에 새 대화를 시작함
        c.history.push(assistantEntry);
        if (meItem) {
          meItem.fb = { has_errors: data.has_errors, corrected: data.corrected, corrections: data.corrections || [], tip: data.tip };
          addXP(data.has_errors ? 5 : 10);
        }
        c.ui.push({ kind: "bot", de: data.reply, ko: data.reply_ko });
        save();
        renderLog();
        scrollBottom();
        if (S.settings.autoSpeak) {
          const btns = $$(".msg.them .mini-btn", log);
          Speech.speak(data.reply, { btn: btns[btns.length - 3] });
        }
      } catch (err) {
        c.history.pop();
        if (meItem) { c.ui.pop(); inp.input.value = text; }
        save();
        renderLog();
        toast(err.message || "오류가 났어요");
        if (["NO_KEY", "AUTH", "NO_FIREBASE", "CONFIG", "APPCHECK"].includes(err.code)) setTimeout(() => (location.hash = "#/settings"), 1200);
        else if (isStart) {
          log.insertAdjacentHTML("beforeend", `<div class="card center small" style="align-self:stretch">AI와 연결하지 못했어요.<br/><button class="btn btn-sm" style="margin-top:10px" id="retryStart">다시 시도</button></div>`);
          const card = log.lastElementChild; // 다른 화면으로 이미 나갔어도 오류 없이
          card.querySelector("button").onclick = () => { card.remove(); send("", true); };
        }
      } finally {
        clearInterval(tTimer);
        typing.remove();
        busy = false;
        inp.setDisabled(false);
        if (S.chat === c) inp.focus();
      }
    }

    renderLog();
    scrollBottom();
    // 첫인사는 AI를 기다리지 않고 바로 보여 줘요 (무료 서버가 느릴 때도 바로 대화 시작)
    if (!c.history.length) {
      const first = sit && sit.dialogue && sit.dialogue.find((l) => l.who === "them");
      const g = first
        ? { reply: first.de, reply_ko: first.ko }
        : { reply: "Hallo! Ich bin Adli, der kleine Adler. Wie geht's dir heute? Was hast du heute schon gemacht?", reply_ko: "안녕! 나는 꼬마 독수리 Adli야. 오늘 기분 어때? 오늘 뭐 했어?" };
      c.history.push(AI.userEntry(c.provider, "[START]"), AI.assistantEntry(c.provider, g));
      c.ui.push({ kind: "bot", de: g.reply, ko: g.reply_ko });
      save();
      renderLog();
      scrollBottom();
    }
  }

  /* ================= SETTINGS ================= */
  function settingsView() {
    const st = S.settings;
    const key = AI.getKey();
    const prov = AI.provider();
    const fbSrc = AI.firebaseSource();
    const gModel = AI.geminiModel();
    const standalone = isStandalone();
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    view.innerHTML = `
      <div class="page-head"><h1>설정</h1><p>학습 환경을 내 맘대로 바꿔요</p></div>

      <div class="section-title">📱 휴대폰 앱으로 설치</div>
      <div class="card stack">
        ${standalone
          ? `<div class="notice">✅ 지금 앱으로 실행 중이에요!</div>`
          : `${installPrompt ? `<button class="btn btn-block" id="installBtn">📲 앱으로 설치하기</button>` : ""}
             <div class="small" style="color:var(--ink-2);line-height:1.6">
               ${isIOS
                 ? `<b>아이폰·아이패드</b>: <b>Safari</b>로 이 페이지를 열고 아래쪽 <b>공유 버튼(□↑)</b> → <b>홈 화면에 추가</b> → 추가`
                 : `<b>안드로이드 (Chrome)</b>: 오른쪽 위 <b>⋮ 메뉴</b> → <b>앱 설치</b> 또는 <b>홈 화면에 추가</b><br/><b>아이폰 (Safari)</b>: <b>공유 버튼(□↑)</b> → <b>홈 화면에 추가</b><br/><b>PC (Chrome·Edge)</b>: 주소창 오른쪽의 <b>설치 아이콘(⊕)</b>`}
             </div>`}
        <span class="help">설치하면 홈 화면 아이콘으로 앱처럼 열리고, 단어·문법·회화는 인터넷 없이도 돼요. (AI 채팅은 인터넷 필요)</span>
      </div>

      <div class="section-title">💬 AI 채팅 연결</div>
      <div class="card stack">
        <div class="pill-group" id="provider">
          <button data-p="gemini" class="${prov === "gemini" ? "on" : ""}">✨ Gemini 무료</button>
          <button data-p="claude" class="${prov === "claude" ? "on" : ""}">🧠 Claude (API 키)</button>
        </div>
        ${prov === "gemini" ? `
          <div class="notice ${fbSrc ? "" : "warn"}">${fbSrc
            ? `✅ Firebase 연결 설정됨 ${fbSrc === "file" ? "(앱에 저장됨 — 모든 기기에서 바로 사용)" : "(이 브라우저에 저장됨)"}`
            : "⚠️ 아직 Firebase 설정값이 없어요. 아래 방법대로 한 번만 설정해 주세요."}</div>
          <div class="field">
            <label for="fbCfg">🔥 Firebase 설정값 붙여 넣기</label>
            <textarea id="fbCfg" class="input" rows="5" placeholder="const firebaseConfig = {&#10;  apiKey: &quot;...&quot;,&#10;  authDomain: &quot;...&quot;,&#10;  projectId: &quot;...&quot;,&#10;  appId: &quot;...&quot;&#10;};" style="font-family:monospace;font-size:12px;resize:vertical"></textarea>
            <div class="row"><button class="btn btn-sm" id="saveFb">저장</button>${fbSrc === "local" ? `<button class="mini-btn" id="delFb">이 브라우저 설정 지우기</button>` : ""}</div>
          </div>
          <div class="field">
            <label for="gModel">🤖 Gemini 모델</label>
            <select id="gModel" class="input">
              ${[["gemini-3.5-flash-lite", "Gemini 3.5 Flash-Lite (가장 빠름, 추천)"], ["gemini-3.8-flash", "Gemini 3.8 Flash"], ["gemini-4-hydrogen", "Gemini 4 Hydrogen (똑똑하지만 무료 한도가 작음)"]]
                .map(([v, t]) => `<option value="${v}" ${v === gModel ? "selected" : ""}>${t}</option>`).join("")}
            </select>
            <span class="help">한도에 걸리거나 응답이 늦으면 자동으로 다른 모델로 다시 시도해요.</span>
          </div>
          <div class="field">
            <button class="btn btn-ghost btn-block" id="diagBtn">🩺 채팅 연결 테스트</button>
            <div id="diagOut" class="small" style="margin-top:8px"></div>
          </div>
          <div class="field">
            <label for="rcKey">🛡️ reCAPTCHA v3 사이트 키 (선택)</label>
            <div class="row"><input id="rcKey" class="input" placeholder="6Lc..." value="${esc(AI.recaptchaKey())}" autocomplete="off" /><button class="btn btn-sm" id="saveRc">저장</button></div>
            <span class="help">Firebase App Check를 켜 둔 경우에만 필요해요.</span>
          </div>
          <details class="small" style="color:var(--ink-2);line-height:1.7">
            <summary style="font-weight:800;cursor:pointer;color:var(--ink)">📖 Firebase 무료 설정 방법 (5분)</summary>
            <ol style="padding-left:18px;margin:8px 0 0">
              <li><a href="https://console.firebase.google.com/" target="_blank" rel="noopener" style="color:var(--sky);font-weight:700">console.firebase.google.com</a>에 구글 계정으로 로그인 → <b>프로젝트 만들기</b></li>
              <li>왼쪽 메뉴 <b>AI 서비스 → AI Logic</b> → <b>시작하기</b> → <b>Gemini Developer API</b> 선택 (결제 등록 필요 없음)</li>
              <li>안내에 따라 <b>웹 앱(&lt;/&gt;) 등록</b> → 화면에 나오는 <code>const firebaseConfig = {...}</code> 부분을 복사</li>
              <li>위 칸에 붙여 넣고 <b>저장</b></li>
              <li>설정 중 <b>App Check</b>가 자동으로 켜질 수 있어요. 혼자 쓸 거면 AI Logic 설정에서 App Check <b>적용(enforcement)을 끄거나</b>, reCAPTCHA v3 사이트 키를 만들어 위에 넣어 주세요.</li>
            </ol>
            <p style="margin:6px 0 0">Firebase 설정값은 비밀번호가 아니라 공개돼도 괜찮은 값이에요.</p>
          </details>
        ` : `
          <div class="field">
            <label for="apiKey">🔑 Claude API 키</label>
            <div class="row"><input id="apiKey" class="input" type="password" placeholder="sk-ant-..." value="${esc(key)}" autocomplete="off" /><button class="btn btn-sm" id="saveKey">저장</button></div>
            <span class="help">
              <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener" style="color:var(--sky);font-weight:700">console.anthropic.com</a>에서 발급받을 수 있어요 (유료).
              키는 <b>이 브라우저에만</b> 저장되고 GitHub에는 올라가지 않아요. 사용량만큼 키 주인에게 요금이 청구돼요.
            </span>
            ${key ? `<button class="mini-btn" id="delKey" style="align-self:flex-start;margin-top:4px">키 삭제</button>` : ""}
          </div>`}
      </div>

      <div class="section-title">듣기 · 말하기</div>
      <div class="card stack">
        <div class="field">
          <label>🔊 읽기 속도 <span id="rateVal" class="muted">${st.rate.toFixed(2)}x</span></label>
          <input type="range" id="rate" min="0.5" max="1.2" step="0.05" value="${st.rate}" />
        </div>
        <div class="field">
          <label for="voice">🗣️ 독일어 목소리</label>
          <div class="row"><select id="voice" class="input"></select><button class="speak-btn" id="testVoice" aria-label="미리 듣기">${ICON.speaker}</button></div>
          <label class="small" style="font-weight:700;margin-top:10px;display:block">🔊 앱 소리 크기 <span class="muted" id="boostV"></span></label>
          <input type="range" id="boost" min="1" max="2.5" step="0.1" value="${Speech.getBoost()}" style="width:100%" />
          <p class="small muted" style="margin:4px 0 0">유튜브·음악과 같이 틀어도 멈추지 않고 섞여서 나와요. 기본값(1.5)은 유튜브보다 아주 살짝 작게 들리는 정도예요.</p>
          <span class="help">목소리 목록은 기기·브라우저마다 달라요. 'Natural' 또는 'Google' 목소리가 가장 자연스러워요.</span>
        </div>
        <label class="row" style="font-weight:700;cursor:pointer"><input type="checkbox" id="useRec" ${Speech.useRecorded ? "checked" : ""} style="width:20px;height:20px" /> 자연스러운 음성(Fish Audio) 쓰기</label>
        <div class="field">
          <label for="fishKey">Fish Audio API 키 <span class="muted small" style="font-weight:400">(미리 녹음 안 된 문장·AI 채팅 답변용)</span></label>
          <div class="row"><input id="fishKey" class="input" type="password" placeholder="sk-fish-..." value="${esc(Speech.fishKey)}" autocomplete="off" /><button class="btn btn-sm" id="saveFish">저장</button></div>
          <span class="help">미리 녹음된 문장 ${Speech.recordedCount}개는 키 없이도 자연스러운 음성으로 나와요. 키는 이 기기에만 저장되고 GitHub에는 올라가지 않아요. 무료 모델(s3-pro-free)을 써요.</span>
        </div>
        <label class="row" style="font-weight:700;cursor:pointer"><input type="checkbox" id="autoSpeak" ${st.autoSpeak ? "checked" : ""} style="width:20px;height:20px;accent-color:var(--primary)" /> AI 채팅 답변 자동으로 읽어 주기</label>
        <div class="notice ${Speech.sttSupported ? "" : "warn"}">
          ${Speech.ttsSupported ? "✅ 듣기(음성 읽기) 사용 가능" : "⚠️ 이 브라우저는 음성 읽기를 지원하지 않아요"}<br/>
          ${Speech.sttSupported ? "✅ 말하기(음성 인식) 사용 가능 — 처음 쓸 때 마이크 권한을 허용해 주세요" : "⚠️ 이 브라우저는 음성 인식이 안 돼요. 말하기 연습은 타이핑으로 대신할 수 있어요 (Chrome · Edge · Safari 권장)"}
        </div>
      </div>

      <div class="section-title">학습 목표</div>
      <div class="card">
        <div class="field"><label>🎯 하루 목표 XP</label>
          <div class="pill-group" id="goal">${[50, 100, 200, 300].map((g) => `<button data-g="${g}" class="${g === st.goal ? "on" : ""}">${g} XP</button>`).join("")}</div>
        </div>
      </div>

      <div class="section-title">기록</div>
      <div class="card stack">
        <div class="row-between"><span>누적 XP</span><b>${S.xp} XP</b></div>
        <div class="row-between"><span>외운 단어</span><b>${Object.keys(S.vocab.known).length} / ${ALL_WORDS.length}</b></div>
        <div class="row-between"><span>완료한 문법 레슨</span><b>${Object.keys(S.grammar).length} / ${GRAMMAR.length}</b></div>
        <button class="btn btn-ghost btn-sm" id="resetAll" style="color:var(--berry)">학습 기록 모두 지우기</button>
      </div>
      <div class="section-title">언어 친구들</div>
      <div class="card friends">
        ${Mascots.LIST.map((c) => `<div class="friend${Mascots.READY.includes(c.code) ? " on" : ""}">
          <div class="friend-pic">${Mascots.svg(c.id, "happy", c.bg)}</div>
          <div class="friend-txt"><b>${c.flag} ${c.name}</b> <span class="muted small">${c.animal} · ${c.lang}</span><div class="small">${c.trait}</div><div class="small muted">${c.hello}</div></div>
          <span class="chip ${Mascots.READY.includes(c.code) ? "chip-on" : ""}">${Mascots.READY.includes(c.code) ? "지금 공부 중" : "준비 중"}</span>
        </div>`).join("")}
      </div>
      <p class="center small muted" style="margin-top:20px">말랑 🦅 · 학습 기록은 이 브라우저에 저장돼요</p>`;

    const ib = $("#installBtn");
    if (ib) ib.onclick = async () => {
      const p = installPrompt;
      if (!p) return;
      installPrompt = null;
      p.prompt();
      const r = await p.userChoice.catch(() => null);
      if (r && r.outcome === "accepted") toast("설치했어요! 홈 화면을 확인해 보세요 🦅");
      route();
    };
    $$("#provider button").forEach((b) => (b.onclick = () => { AI.setProvider(b.dataset.p); route(); }));
    if ($("#saveKey")) $("#saveKey").onclick = () => {
      const v = $("#apiKey").value.trim();
      if (v && !v.startsWith("sk-ant-")) return toast("Claude API 키는 보통 sk-ant- 로 시작해요");
      AI.setKey(v);
      toast(v ? "API 키를 저장했어요 ✓" : "API 키를 지웠어요");
      route();
    };
    const del = $("#delKey");
    if (del) del.onclick = () => { AI.setKey(""); toast("API 키를 지웠어요"); route(); };
    if ($("#saveFb")) $("#saveFb").onclick = () => {
      const cfg = AI.parseFirebaseConfig($("#fbCfg").value);
      if (!cfg) return toast("설정값을 읽지 못했어요. apiKey·projectId·appId가 들어 있는지 확인해 주세요");
      AI.setFirebaseConfig(cfg);
      toast("Firebase 설정을 저장했어요 ✓");
      route();
    };
    const delFb = $("#delFb");
    if (delFb) delFb.onclick = () => { AI.setFirebaseConfig(null); toast("이 브라우저의 Firebase 설정을 지웠어요"); route(); };
    if ($("#diagBtn")) $("#diagBtn").onclick = async (e) => {
      const btn = e.target, out = $("#diagOut");
      btn.disabled = true; btn.textContent = "테스트 중…"; out.innerHTML = "";
      await AI.diagnose(({ name, ok, ms, info }) => {
        out.insertAdjacentHTML("beforeend", `<div style="padding:4px 0">${ok ? "✅" : "❌"} <b>${esc(name)}</b> <span class="muted">${ms ? (ms / 1000).toFixed(1) + "초" : ""}</span>${info ? `<div class="muted" style="margin-left:22px">${esc(info)}</div>` : ""}</div>`);
      });
      out.insertAdjacentHTML("beforeend", `<div class="muted" style="margin-top:6px">이 화면을 캡처해서 보내 주시면 원인을 찾을 수 있어요.</div>`);
      btn.disabled = false; btn.textContent = "🩺 채팅 연결 테스트";
    };
    if ($("#gModel")) $("#gModel").onchange = (e) => { AI.setGeminiModel(e.target.value); toast("모델을 바꿨어요"); };
    if ($("#saveRc")) $("#saveRc").onclick = () => { AI.setRecaptchaKey($("#rcKey").value.trim()); toast("저장했어요 ✓"); };

    $("#rate").oninput = (e) => {
      st.rate = +e.target.value;
      $("#rateVal").textContent = st.rate.toFixed(2) + "x";
      Speech.setRate(st.rate);
      save();
    };
    const fillVoices = () => {
      const vs = Speech.voices();
      $("#voice").innerHTML = `<option value="">자동 선택</option>` + vs.map((v) => `<option value="${esc(v.name)}" ${v.name === st.voice ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("");
      if (!vs.length) $("#voice").innerHTML = `<option value="">독일어 목소리를 찾지 못했어요 (기본 목소리 사용)</option>`;
    };
    fillVoices();
    if (window.speechSynthesis) {
      const h = () => fillVoices();
      speechSynthesis.addEventListener("voiceschanged", h);
      onCleanup(() => speechSynthesis.removeEventListener("voiceschanged", h));
    }
    $("#voice").onchange = (e) => { st.voice = e.target.value; Speech.setVoice(st.voice); save(); };
    const bv = () => ($("#boostV").textContent = "×" + Speech.getBoost().toFixed(1));
    bv();
    $("#boost").oninput = (e) => { Speech.setBoost(+e.target.value); bv(); };
    $("#boost").onchange = () => Speech.speak("Hallo! So laut klinge ich jetzt.");
    $("#testVoice").onclick = (e) => Speech.speak("Hallo! Ich bin Adli. Schön, dich kennenzulernen!", { btn: e.currentTarget });
    $("#autoSpeak").onchange = (e) => { st.autoSpeak = e.target.checked; save(); };
    $("#useRec").onchange = (e) => Speech.setUseRecorded(e.target.checked);
    $("#saveFish").onclick = () => {
      const v = $("#fishKey").value.trim();
      if (v && !v.startsWith("sk-fish-")) return toast("Fish Audio 키는 sk-fish- 로 시작해요");
      Speech.setFishKey(v);
      toast(v ? "Fish Audio 키를 저장했어요" : "키를 지웠어요");
      if (v) Speech.speak("Hallo! Jetzt klinge ich ganz natürlich.");
    };
    $$("#goal button").forEach((b) => (b.onclick = () => { st.goal = +b.dataset.g; save(); $$("#goal button").forEach((x) => x.classList.toggle("on", x === b)); }));
    $("#resetAll").onclick = () => {
      if (!confirm("XP, 연속 학습, 단어·문법 기록, 채팅 기록을 모두 지울까요? (API 키와 설정은 유지돼요)")) return;
      const keep = S.settings;
      S = Object.assign(structuredClone(DEFAULTS), { settings: keep });
      save();
      updateStreak();
      toast("기록을 모두 지웠어요");
      route();
    };
  }

  /* ================= boot ================= */
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").then((r) => r.update()).catch(() => {}));
    // 새 버전 서비스 워커가 자리 잡으면 한 번 새로 고쳐서 최신 코드로 바꿔요
    let reloaded = false;
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadController && !reloaded) { reloaded = true; location.reload(); } });
  }
  updateStreak();
  route();
})();
