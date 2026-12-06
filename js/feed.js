/* 📱 피드 — 인스타·유튜브 커뮤니티처럼 랜덤 주제 게시물 + 댓글로 현지 표현·슬랭 배우기
   - 기본 게시물: js/data/feed/<언어>.js (window.FEED_SEED)
   - 다 보면 무료 Gemini로 새 게시물을 만들어 이어 붙여요 (만든 건 기기에 저장해서 다시 써요)
   - 그림: feed/img/<key>.jpg (tools/feed_images.mjs 로 미리 만든 무료 FLUX 그림) */
window.Feed = (function () {
  const TOPICS = {
    idol: ["🎤", "아이돌"], gossip: ["🍿", "가십"], travel: ["✈️", "여행"], trivia: ["🤓", "쓸데없는 상식"],
    love: ["💘", "연애"], work: ["💼", "직장"], psych: ["🧠", "심리학"], motiv: ["🔥", "동기부여"],
    series: ["📺", "드라마·넷플릭스"], food: ["🍜", "맛집"], life: ["🏙️", "현지 생활"],
  };
  // 그림 목록 (AI가 고를 수 있게 짧은 설명 포함)
  const IMG = "berlin_street berlin_wall_art munich_beergarden hamburg_harbor neuschwanstein_fog christmas_market black_forest paris_rooftops paris_cafe_terrace paris_metro provence_lavender nice_beach mont_saint_michel budapest_parliament budapest_ruin_bar thermal_bath lake_balaton paprika_market chain_bridge vineyard_hills alps_hiking train_window airport_gate old_town_rain sunset_beach pretzel_beer doner croissant_coffee cheese_platter picnic_baguette langos goulash chimney_cake street_food_night late_night_ramen supermarket_aisle messy_cooking cake_slice concert_lightsticks stage_lights dance_practice music_festival vinyl_records karaoke_night headphones_subway fan_merch red_carpet tabloid_magazines phone_drama champagne_party wedding_flowers sunglasses_car couple_hands dating_app rainy_window love_letter breakup_icecream first_date office_desk zoom_call burnout_night coworking monday_alarm job_interview brain_neon morning_journal running_sunrise gym_mirror mountain_summit messy_room therapy_couch books_stack hourglass meditation tv_dark_room popcorn_couch crime_tape period_castle neon_city cozy_binge octopus cat_window dog_park owl_night galaxy old_map honey_bees crow_city pigeons_square deep_sea clouds_sky banana thrift_store sneakers plants_apartment laundry_day student_dorm city_bike rooftop_friends sauna".split(" ");
  const GRAD = ["#F6E6DF,#ECEAF4", "#E5F0EA,#E7EDF5", "#F4EEDF,#F6E5E3", "#E7EDF5,#F4EEDF", "#ECEAF4,#E5F0EA"];
  const AVA = ["#C4532F", "#33609E", "#2E7A57", "#B8892B", "#5E559A", "#B23A35", "#17181C"];

  let C; // app 컨텍스트 {view, L, S, save, toast, esc, sayBtn, onCleanup, addXP}
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const hash = (s) => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.codePointAt(0)) | 0; return Math.abs(h); };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmtN = (n) => (n >= 10000 ? (n / 10000).toFixed(n >= 100000 ? 0 : 1) + "만" : n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "천" : String(n));

  /* ---------- 데이터 ---------- */
  const aiKey = () => "mallang-feed-ai-" + C.L.code;
  const seenKey = () => "mallang-feed-seen-" + C.L.code;
  const lsGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  function loadSeed() {
    if (window.FEED_SEED && window.FEED_SEED.lang === C.L.code) return Promise.resolve();
    return new Promise((res) => {
      const s = document.createElement("script");
      s.src = `js/data/feed/${C.L.code}.js`;
      s.onload = res; s.onerror = res;
      document.head.appendChild(s);
    });
  }
  function allPosts() {
    const seed = window.FEED_SEED && window.FEED_SEED.lang === C.L.code ? window.FEED_SEED.posts : [];
    return [...seed, ...lsGet(aiKey(), [])];
  }
  // 아직 안 본 게시물부터, 주제가 연달아 겹치지 않게 섞어서
  function pickNext(n, exclude) {
    const seen = new Set(lsGet(seenKey(), []));
    let pool = allPosts().filter((p) => !exclude.has(p.id));
    let fresh = pool.filter((p) => !seen.has(p.id));
    if (fresh.length < n && !st.aiBusy) maybeGenerate();
    if (!fresh.length) fresh = pool; // 다 봤으면 다시 섞어서
    if (st.topic) fresh = fresh.filter((p) => p.topic === st.topic);
    const out = [], left = shuffle(fresh);
    while (out.length < n && left.length) {
      const last = out[out.length - 1] || st.lastShown;
      const i = left.findIndex((p) => !last || p.topic !== last.topic);
      out.push(left.splice(i < 0 ? 0 : i, 1)[0]);
    }
    if (out.length) st.lastShown = out[out.length - 1];
    return out;
  }
  function markSeen(id) {
    const seen = lsGet(seenKey(), []);
    if (seen.includes(id)) return;
    seen.push(id);
    lsSet(seenKey(), seen.slice(-400));
  }

  /* ---------- AI로 새 게시물 ---------- */
  function aiReady() { return window.AI && AI.provider() === "gemini" && AI.isReady("gemini"); }
  async function maybeGenerate(force) {
    if (st.aiBusy || !aiReady()) return false;
    const last = +localStorage.getItem("mallang-feed-ai-at") || 0;
    if (!force && Date.now() - last < 20000) return false;
    st.aiBusy = true; localStorage.setItem("mallang-feed-ai-at", Date.now());
    const status = document.getElementById("feedAiStatus");
    if (status) status.hidden = false;
    try {
      const lv = (C.S.settings && C.S.settings.chatLevel) || "B1";
      const lang = C.L.en || "German";
      const topics = st.topic ? Array(4).fill(st.topic) : shuffle(Object.keys(TOPICS)).slice(0, 4);
      const recent = allPosts().slice(-25).map((p) => p.hook || String(p.t).slice(0, 50));
      const system = `You write addictive social-media posts (like Instagram captions, Reddit, YouTube community posts) in ${lang} as spoken by young locals in ${C.L.country || "the country"}, for Korean learners around CEFR ${lv}.
Rules:
- Each post opens with a scroll-stopping hook line (curiosity gap, hot take, "nobody talks about this", a surprising fact, a mini-confession), then 2-5 short sentences. Casual, natural, real local tone with emojis and hashtags at the end.
- Weave in 2-4 real, currently used colloquial expressions or slang of ${lang} (no invented slang, nothing vulgar or hateful). List them in "sl".
- Comments sound like real people (short, funny, disagreeing, adding a fact, tagging a friend), each also using natural colloquial ${lang}.
- Never name or describe real living private people; for idols/celebrities use fictional names or general phenomena (fan culture, concerts, trends). No medical or financial advice.
- Korean translations ("ko") must be natural Korean, not literal.
Return JSON: {"posts":[{"topic":one of ${Object.keys(TOPICS).join("|")},"u":"instagram-like handle","loc":"city or place","hook":"first line in ${lang}","t":"full caption in ${lang} incl. hook","ko":"Korean translation","sl":[["expression as it appears in t","Korean meaning","short Korean usage note"]],"img":one key from the image list,"likes":number,"c":[["handle","comment in ${lang}","Korean translation",likes]]}]}`;
      const prompt = `Write 4 posts, topics in this order: ${topics.join(", ")}. 3-5 comments each.
Image keys (pick the best fitting one): ${IMG.join(", ")}.
Avoid repeating these recent hooks: ${recent.join(" | ")}`;
      const data = await AI.generateJSON({ system, prompt });
      const posts = (data.posts || data || []).filter((p) => p && p.t && p.ko && TOPICS[p.topic]).map((p) => ({
        id: "ai-" + Date.now().toString(36) + "-" + hash(p.t).toString(36),
        topic: p.topic, u: String(p.u || "local").replace(/[^\w.]/g, "").slice(0, 24) || "local", loc: p.loc || "",
        hook: p.hook, t: p.t, ko: p.ko, sl: (p.sl || []).filter((x) => Array.isArray(x) && x[0]),
        img: IMG.includes(p.img) ? p.img : null, likes: +p.likes || 100 + (hash(p.t) % 5000),
        c: (p.c || []).filter((x) => Array.isArray(x) && x[1]), ai: 1,
      }));
      if (posts.length) lsSet(aiKey(), [...lsGet(aiKey(), []), ...posts].slice(-120));
      return posts.length > 0;
    } catch (e) {
      console.warn("[feed ai]", e);
      return false;
    } finally {
      st.aiBusy = false;
      const s2 = document.getElementById("feedAiStatus");
      if (s2) s2.hidden = true;
    }
  }

  /* ---------- 그리기 ---------- */
  const st = { shown: new Set(), topic: "", aiBusy: false, lastShown: null };

  function highlight(text, sl) {
    let html = esc(text);
    (sl || []).forEach((x, i) => {
      const e = esc(x[0]);
      if (!e) return;
      const at = html.toLowerCase().indexOf(e.toLowerCase());
      if (at < 0) return;
      // 이미 감싼 <mark> 안이면 건너뛰기
      const before = html.slice(0, at);
      if ((before.match(/<mark/g) || []).length !== (before.match(/<\/mark>/g) || []).length) return;
      html = before + `<mark class="sl" data-sl="${i}">${html.slice(at, at + e.length)}</mark>` + html.slice(at + e.length);
    });
    return html.replace(/(#[\p{L}\d_]+)/gu, '<span class="ht">$1</span>').replace(/\n/g, "<br>");
  }
  const avatar = (u) => `<span class="f-ava" style="background:${AVA[hash(u) % AVA.length]}">${esc(String(u).replace(/[^\p{L}]/gu, "").charAt(0).toUpperCase() || "M")}</span>`;
  const ago = (p) => { const h = hash(p.id) % 47; return h < 1 ? "방금" : h < 24 ? h + "시간" : Math.ceil(h / 24 + 1) + "일"; };

  function postHtml(p) {
    const [emo, tname] = TOPICS[p.topic] || ["💬", ""];
    const liked = !!(C.S.feedLikes || {})[p.id];
    const img = p.img ? `<div class="f-img" data-dbl="${esc(p.id)}"><img loading="lazy" src="feed/img/${p.img}.jpg" alt="" onerror="this.parentNode.classList.add('noimg');this.remove()"><span class="f-emo">${emo}</span><span class="f-heart">♥</span></div>`
      : `<div class="f-img noimg" data-dbl="${esc(p.id)}" style="background:linear-gradient(135deg,${GRAD[hash(p.id) % GRAD.length]})"><span class="f-emo">${emo}</span><span class="f-heart">♥</span></div>`;
    const c = p.c || [];
    return `<article class="f-post" data-id="${esc(p.id)}">
      <header class="f-head">${avatar(p.u)}<div class="f-who"><b>${esc(p.u)}</b><span>${esc(p.loc || "")}${p.loc ? " · " : ""}${ago(p)}</span></div><span class="f-tag">${emo} ${tname}</span></header>
      ${img}
      <div class="f-actions">
        <button class="f-like ${liked ? "on" : ""}" aria-label="좋아요">♥</button>
        <button class="f-cbtn" aria-label="댓글">💬</button>
        <button class="f-say" data-say="${esc(p.t.replace(/#[\p{L}\d_]+/gu, ""))}" aria-label="읽어 주기">🔊</button>
        <span style="flex:1"></span>
        ${(p.sl || []).length ? `<span class="f-slc">🔤 표현 ${(p.sl || []).length}</span>` : ""}
      </div>
      <div class="f-likes">좋아요 ${fmtN((p.likes || 0) + (liked ? 1 : 0))}개</div>
      <div class="f-cap clamp"><b>${esc(p.u)}</b> ${highlight(p.t, p.sl)}</div>
      <button class="f-more">더 보기</button>
      <div class="f-ko" hidden>🇰🇷 ${esc(p.ko)}</div>
      <div class="f-sls" hidden>${(p.sl || []).map((x, i) => `<button class="f-slx" data-sl="${i}"><b>${esc(x[0])}</b> ${esc(x[1])}</button>`).join("")}</div>
      ${c.length ? `<button class="f-call">댓글 ${c.length + (hash(p.id) % 40)}개 모두 보기</button>` : ""}
      <div class="f-cms">${c.slice(0, 1).map(cm).join("")}</div>
      <div class="f-cms-all" hidden>${c.slice(1).map(cm).join("")}</div>
    </article>`;
  }
  const cm = (x) => `<div class="f-cm"><b>${esc(x[0])}</b> ${esc(x[1])}${x[3] ? `<span class="f-cml">♥ ${fmtN(+x[3])}</span>` : ""}<div class="f-cmko" hidden>${esc(x[2] || "")}</div></div>`;

  function render(ctx) {
    C = ctx;
    C.S.feedLikes = C.S.feedLikes || {};
    C.S.phrases = C.S.phrases || {};
    st.shown = new Set(); st.lastShown = null;
    if (ctx.sub === "saved") return savedView();
    const v = ctx.view;
    v.innerHTML = `
      <div class="f-top"><h1 class="f-logo">피드</h1><a class="f-saved" href="#/feed/saved">🔖 저장한 표현 ${Object.keys(C.S.phrases).length || ""}</a><button class="f-refresh" id="fRefresh" aria-label="새로고침">↻</button></div>
      <div class="f-stories" id="fStories">
        <button data-t="" class="${st.topic ? "" : "on"}"><span class="ring">✨</span><small>전체</small></button>
        ${Object.entries(TOPICS).map(([k, [e, n]]) => `<button data-t="${k}" class="${st.topic === k ? "on" : ""}"><span class="ring">${e}</span><small>${n.replace("드라마·", "")}</small></button>`).join("")}
      </div>
      <div class="small muted" style="margin:4px 2px 10px">밑줄 친 <mark class="sl">표현</mark>을 누르면 뜻이 나와요 · 사진을 두 번 누르면 ♥</div>
      <div id="fList"><div class="card center muted">불러오는 중…</div></div>
      <div id="feedAiStatus" class="f-ai" hidden><span class="dots"><i></i><i></i><i></i></span> 새 게시물 만드는 중…</div>
      <div id="fSentinel" style="height:40px"></div>`;
    $("#fRefresh").onclick = () => { window.scrollTo({ top: 0, behavior: "smooth" }); render(ctx); };
    v.querySelectorAll("#fStories button").forEach((b) => (b.onclick = () => { st.topic = b.dataset.t; render(ctx); }));
    loadSeed().then(() => {
      $("#fList").innerHTML = "";
      more(5);
      const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && more(4)), { rootMargin: "600px" });
      io.observe($("#fSentinel"));
      // 다 본 게시물 표시: 화면에 절반 이상 1.2초 보이면
      const seenIo = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) e.target._t = setTimeout(() => { markSeen(e.target.dataset.id); seenIo.unobserve(e.target); }, 1200);
        else clearTimeout(e.target._t);
      }), { threshold: 0.5 });
      st.seenIo = seenIo;
      ctx.onCleanup(() => { io.disconnect(); seenIo.disconnect(); });
    });
    v.onclick = onClick;
    ctx.onCleanup(() => { v.onclick = null; closePop(); });
  }
  function $(s) { return document.querySelector(s); }

  let moreBusy = false;
  async function more(n) {
    if (moreBusy) return;
    moreBusy = true;
    const list = $("#fList");
    if (!list) return (moreBusy = false);
    let ps = pickNext(n, st.shown);
    if (!ps.length && aiReady()) { await maybeGenerate(true); ps = pickNext(n, st.shown); }
    if (!ps.length) {
      if (!list.children.length || !$("#fEnd")) list.insertAdjacentHTML("beforeend", `<div class="card center muted" id="fEnd" style="margin:14px 0">${st.topic ? "이 주제 게시물을 다 봤어요. 다른 주제도 눌러 보세요!" : "오늘 게시물을 다 봤어요 👏 ↻를 누르면 다시 섞어요"}${aiReady() ? "" : "<br><small>설정에서 AI(Gemini)를 연결하면 새 게시물이 끝없이 생겨요</small>"}</div>`);
      moreBusy = false;
      return;
    }
    ps.forEach((p) => { st.shown.add(p.id); });
    list.insertAdjacentHTML("beforeend", ps.map(postHtml).join(""));
    ps.forEach((p) => { const el = list.querySelector(`.f-post[data-id="${CSS.escape(p.id)}"]`); if (el && st.seenIo) st.seenIo.observe(el); if (el) fixClamp(el); });
    moreBusy = false;
  }
  function fixClamp(el) {
    const cap = el.querySelector(".f-cap"), btn = el.querySelector(".f-more");
    requestAnimationFrame(() => { if (cap.scrollHeight <= cap.clientHeight + 2) { btn.textContent = "번역·표현 보기"; } });
  }

  const postOf = (el) => { const id = el.closest(".f-post").dataset.id; return allPosts().find((p) => p.id === id); };
  let lastTap = 0;
  function onClick(e) {
    const t = e.target;
    const art = t.closest(".f-post");
    if (t.closest(".f-more")) {
      art.querySelector(".f-cap").classList.remove("clamp");
      art.querySelector(".f-ko").hidden = false;
      art.querySelector(".f-sls").hidden = false;
      art.querySelectorAll(".f-cmko").forEach((x) => (x.hidden = false));
      t.closest(".f-more").remove();
      readReward(art.dataset.id);
      return;
    }
    if (t.closest(".f-call")) {
      art.querySelector(".f-cms-all").hidden = false;
      art.querySelectorAll(".f-cmko").forEach((x) => (x.hidden = false));
      t.closest(".f-call").remove();
      return;
    }
    if (t.closest(".f-cbtn")) { const b = art.querySelector(".f-call"); if (b) b.click(); else art.querySelectorAll(".f-cmko").forEach((x) => (x.hidden = !x.hidden)); return; }
    if (t.closest(".f-like")) return toggleLike(art);
    if (t.closest(".f-slc")) { const m = art.querySelector(".f-more"); if (m) m.click(); art.querySelector(".f-sls").scrollIntoView({ block: "center", behavior: "smooth" }); return; }
    const mk = t.closest("[data-sl]");
    if (mk && art) { const p = postOf(mk); const x = p && p.sl[+mk.dataset.sl]; if (x) openPop(x, mk); return; }
    if (t.closest(".f-cm")) { const k = t.closest(".f-cm").querySelector(".f-cmko"); if (k) k.hidden = !k.hidden; return; }
    const im = t.closest("[data-dbl]");
    if (im) {
      const now = Date.now();
      if (now - lastTap < 350) { if (!art.querySelector(".f-like").classList.contains("on")) toggleLike(art); im.classList.remove("pop"); void im.offsetWidth; im.classList.add("pop"); }
      lastTap = now;
    }
  }
  function toggleLike(art) {
    const id = art.dataset.id, on = !C.S.feedLikes[id];
    if (on) C.S.feedLikes[id] = 1; else delete C.S.feedLikes[id];
    const ks = Object.keys(C.S.feedLikes); if (ks.length > 500) delete C.S.feedLikes[ks[0]];
    C.save();
    art.querySelector(".f-like").classList.toggle("on", on);
    const p = postOf(art);
    if (p) art.querySelector(".f-likes").textContent = `좋아요 ${fmtN((p.likes || 0) + (on ? 1 : 0))}개`;
  }
  function readReward(id) {
    const k = "mallang-feed-read-" + C.L.code, d = new Date().toLocaleDateString("sv-SE");
    const r = lsGet(k, {});
    if (r.d !== d) { r.d = d; r.ids = []; }
    if (r.ids.includes(id)) return;
    r.ids.push(id); lsSet(k, r);
    if (r.ids.length <= 15) C.addXP(2); // 하루 15개까지 게시물당 +2 XP
  }

  /* ---------- 표현 팝업 ---------- */
  function closePop() { const p = document.getElementById("fPop"); if (p) p.remove(); }
  function openPop(x, anchor) {
    closePop();
    const key = x[0].toLowerCase();
    const saved = !!C.S.phrases[key];
    const d = document.createElement("div");
    d.id = "fPop"; d.className = "f-pop";
    d.innerHTML = `<div class="f-pop-card">
      <div class="row" style="gap:8px"><b style="font-size:19px;flex:1">${esc(x[0])}</b>${C.sayBtn(x[0])}<button class="f-psave ${saved ? "on" : ""}">${saved ? "🔖 저장됨" : "🔖 저장"}</button></div>
      <div style="margin-top:6px;font-weight:700">${esc(x[1])}</div>
      ${x[2] ? `<div class="small muted" style="margin-top:4px">${esc(x[2])}</div>` : ""}
      <button class="btn btn-ghost btn-sm btn-block" style="margin-top:12px" id="fPopX">닫기</button></div>`;
    document.body.appendChild(d);
    d.onclick = (e) => { if (e.target === d || e.target.id === "fPopX") closePop(); };
    d.querySelector(".f-psave").onclick = (e) => {
      const on = !C.S.phrases[key];
      if (on) C.S.phrases[key] = { t: x[0], ko: x[1], n: x[2] || "", at: Date.now() }; else delete C.S.phrases[key];
      C.save();
      e.target.classList.toggle("on", on); e.target.textContent = on ? "🔖 저장됨" : "🔖 저장";
      C.toast(on ? "저장한 표현에 담았어요" : "저장을 취소했어요");
      const s = document.querySelector(".f-saved"); if (s) s.textContent = `🔖 저장한 표현 ${Object.keys(C.S.phrases).length || ""}`;
    };
  }

  function savedView() {
    const items = Object.values(C.S.phrases).sort((a, b) => b.at - a.at);
    C.view.innerHTML = `<a class="back" href="#/feed">‹ 피드</a>
      <div class="page-head"><h1>🔖 저장한 표현</h1><p>피드에서 모은 현지 표현·슬랭 ${items.length}개</p></div>
      ${items.length ? `<div class="list">${items.map((x) => `<div class="list-item">${C.sayBtn(x.t)}<div class="body"><div class="t">${esc(x.t)}</div><div class="s">${esc(x.ko)}${x.n ? ` · ${esc(x.n)}` : ""}</div></div><button class="mini-btn" data-del="${esc(x.t.toLowerCase())}" aria-label="삭제">✕</button></div>`).join("")}</div>`
        : `<div class="card center muted" style="padding:28px">피드에서 밑줄 친 표현을 누르고 🔖를 눌러 모아 보세요</div>`}`;
    C.view.onclick = (e) => {
      const b = e.target.closest("[data-del]");
      if (!b) return;
      delete C.S.phrases[b.dataset.del]; C.save(); savedView();
    };
  }

  return { render, TOPICS, IMG };
})();
