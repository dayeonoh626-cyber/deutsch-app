/* 📱 피드 — 인스타·유튜브 커뮤니티처럼 랜덤 주제 게시물 + 댓글로 현지 표현·슬랭 배우기
   - 기본 게시물: js/data/feed/<언어>.js (window.FEED_SEED)
   - 다 보면 무료 Gemini로 새 게시물을 만들어 이어 붙여요 (만든 건 기기에 저장해서 다시 써요)
   - 그림: feed/img/<key>.jpg (tools/feed_images.mjs 로 미리 만든 무료 FLUX 그림) */
window.Feed = (function () {
  const TOPICS = {
    idol: ["🎤", "아이돌"], gossip: ["🍿", "가십"], travel: ["✈️", "여행"], trivia: ["🤓", "쓸데없는 상식"],
    love: ["💘", "연애"], work: ["💼", "직장"], psych: ["🧠", "심리학"], motiv: ["🔥", "동기부여"],
    series: ["📺", "드라마·넷플릭스"], food: ["🍜", "맛집"], life: ["🏙️", "현지 생활"],
    history: ["🏰", "역사 썰"], hack: ["💡", "생활 꿀팁"], pets: ["🐾", "동물"], fashion: ["👗", "패션"], money: ["💸", "돈 얘기"], news: ["📰", "이번 주 이슈"],
  };
  // 그림 목록 (AI가 고를 수 있게 짧은 설명 포함)
  const IMG = "berlin_street berlin_wall_art munich_beergarden hamburg_harbor neuschwanstein_fog christmas_market black_forest paris_rooftops paris_cafe_terrace paris_metro provence_lavender nice_beach mont_saint_michel budapest_parliament budapest_ruin_bar thermal_bath lake_balaton paprika_market chain_bridge vineyard_hills alps_hiking train_window airport_gate old_town_rain sunset_beach pretzel_beer doner croissant_coffee cheese_platter picnic_baguette langos goulash chimney_cake street_food_night late_night_ramen supermarket_aisle messy_cooking cake_slice concert_lightsticks stage_lights dance_practice music_festival vinyl_records karaoke_night headphones_subway fan_merch red_carpet tabloid_magazines phone_drama champagne_party wedding_flowers sunglasses_car couple_hands dating_app rainy_window love_letter breakup_icecream first_date office_desk zoom_call burnout_night coworking monday_alarm job_interview brain_neon morning_journal running_sunrise gym_mirror mountain_summit messy_room therapy_couch books_stack hourglass meditation tv_dark_room popcorn_couch crime_tape period_castle neon_city cozy_binge octopus cat_window dog_park owl_night galaxy old_map honey_bees crow_city pigeons_square deep_sea clouds_sky banana thrift_store sneakers plants_apartment laundry_day student_dorm city_bike rooftop_friends sauna vienna_cafe zurich_lake rhine_castle dresden_skyline bike_lane_city flea_market bakery_window wine_bar rooftop_paris seine_picnic louvre_rain marseille_port ski_chalet danube_cruise budapest_tram szechenyi_chess hungarian_kitchen wine_cellar bookstore_cozy library_old exam_stress graduation_caps first_apartment ikea_chaos houseplant_shelf morning_coffee_bed night_walk_city phone_notifications laptop_cafe sunrise_window festival_tent techno_club street_musician theater_red_seats cinema_seats gaming_setup anime_style_city makeup_table skincare_shelf fashion_street vintage_jacket jewelry_box puppy_sleeping cat_box fox_snow hedgehog horse_field storks_nest aurora thunderstorm autumn_park spring_blossom snowy_village ancient_ruins medieval_town museum_statue money_coins piggy_bank calendar_planner wedding_dance".split(" ");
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

  const addScript = (src) => new Promise((res) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => { s.remove(); res(); }; document.head.appendChild(s); });
  function loadSeed() {
    const code = C.L.code, jobs = [];
    if (!(window.FEED_SEED && window.FEED_SEED.lang === code)) jobs.push(addScript(`js/data/feed/${code}.js`));
    // 실제 게시물(공식 인스타 계정 + 실제 기사): js/data/feed/<언어>-real.js → FEED_REAL[언어]
    if (!(window.FEED_REAL && window.FEED_REAL[code])) jobs.push(addScript(`js/data/feed/${code}-real.js`));
    return Promise.all(jobs);
  }
  function allPosts() {
    const seed = window.FEED_SEED && window.FEED_SEED.lang === C.L.code ? window.FEED_SEED.posts : [];
    const real = (window.FEED_REAL && window.FEED_REAL[C.L.code]) || [];
    return [...seed, ...real, ...lsGet(aiKey(), [])];
  }
  // 진짜 랜덤: 아직 안 본 게시물 중에서 무작위 (다 봤으면 전체에서)
  function pickNext(n, exclude) {
    const seen = new Set(lsGet(seenKey(), []));
    const pool = allPosts().filter((p) => !exclude.has(p.id));
    let fresh = pool.filter((p) => !seen.has(p.id));
    if (fresh.length < 12) maybeGenerate();
    if (!fresh.length) fresh = pool;
    return shuffle(fresh).slice(0, n);
  }
  function markSeen(id) {
    const seen = lsGet(seenKey(), []);
    if (seen.includes(id)) return;
    seen.push(id);
    lsSet(seenKey(), seen.slice(-600));
  }

  /* ---------- AI로 새 게시물 (무료 Gemini, 두 묶음을 동시에 만들어 빨리) ---------- */
  function aiReady() { return window.AI && AI.provider() === "gemini" && AI.isReady("gemini"); }
  function cleanPosts(list) {
    return (list || []).filter((p) => p && p.t && p.ko).map((p) => ({
      id: "ai-" + Date.now().toString(36) + "-" + hash(p.t).toString(36),
      topic: TOPICS[p.topic] ? p.topic : "life", u: String(p.u || "local").replace(/[^\w.]/g, "").slice(0, 24) || "local", loc: p.loc || "",
      hook: p.hook, t: p.t, ko: p.ko, sl: (p.sl || []).filter((x) => Array.isArray(x) && x[0] && String(p.t).toLowerCase().includes(String(x[0]).toLowerCase())),
      img: IMG.includes(p.img) ? p.img : IMG[hash(p.t) % IMG.length], likes: +p.likes || 100 + (hash(p.t) % 5000),
      c: (p.c || []).filter((x) => Array.isArray(x) && x[1]), ai: 1,
    }));
  }
  async function genBatch(n) {
    const lv = (C.S.settings && C.S.settings.chatLevel) || "B1";
    const lang = C.L.en || "German";
    const topics = shuffle(Object.keys(TOPICS)).slice(0, n);
    const recent = allPosts().slice(-30).map((p) => p.hook || String(p.t).slice(0, 50));
    const system = `You write addictive social-media posts (like Instagram captions, Reddit, YouTube community posts) in ${lang} as written by young locals in ${C.L.country || "the country"}, for Korean learners around CEFR ${lv}.
Rules:
- Each post opens with a scroll-stopping hook line (curiosity gap, hot take, "nobody talks about this", a surprising fact, a mini-confession, a ranking, a juicy story), then 2-5 short sentences. Casual, natural, real local tone with emojis and hashtags at the end.
- Weave in 2-4 real, currently used colloquial expressions or slang of ${lang} (no invented slang, nothing vulgar or hateful). List them in "sl" exactly as they appear in the text.
- Comments sound like real people (short, funny, disagreeing, adding a fact, tagging a friend), each also using natural colloquial ${lang}.
- Never name or describe real living private people; for idols/celebrities use fictional names or general phenomena. No medical or financial advice.
- Korean translations must be natural Korean, not literal.
Return JSON: {"posts":[{"topic":one of ${Object.keys(TOPICS).join("|")},"u":"instagram-like handle","loc":"city or place","hook":"first line in ${lang}","t":"full caption in ${lang} incl. hook","ko":"Korean translation","sl":[["expression as in t","Korean meaning","short Korean usage note"]],"img":one image key,"likes":number,"c":[["handle","comment in ${lang}","Korean translation",likes]]}]}`;
    const prompt = `Write ${n} posts, topics in this order: ${topics.join(", ")}. 3-5 comments each.
Image keys (pick the best fitting one): ${IMG.join(", ")}.
Avoid repeating these recent hooks: ${recent.join(" | ")}`;
    const data = await AI.generateJSON({ system, prompt });
    const posts = cleanPosts(data.posts || data);
    if (posts.length) lsSet(aiKey(), [...lsGet(aiKey(), []), ...posts].slice(-300));
    return posts.length;
  }
  async function maybeGenerate(force) {
    if (st.aiBusy || !aiReady()) return false;
    const last = +localStorage.getItem("mallang-feed-ai-at") || 0;
    if (!force && Date.now() - last < 4000) return false;
    st.aiBusy = true; localStorage.setItem("mallang-feed-ai-at", Date.now());
    const status = document.getElementById("feedAiStatus");
    if (status) status.hidden = false;
    try {
      const rs = await Promise.allSettled([genBatch(3), genBatch(3)]);
      const n = rs.reduce((a, r) => a + (r.status === "fulfilled" ? r.value : 0), 0);
      if (!n) console.warn("[feed ai]", rs.map((r) => r.reason));
      return n > 0;
    } finally {
      st.aiBusy = false;
      const s2 = document.getElementById("feedAiStatus");
      if (s2) s2.hidden = true;
    }
  }

  /* ---------- 그리기 ---------- */
  const st = { shown: new Set(), aiBusy: false, stories: [] };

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
    return tapWords(html.replace(/(^|[^&\p{L}\d_])(#[\p{L}\d_]+)/gu, '$1<span class="ht">$2</span>')).replace(/\n/g, "<br>");
  }
  /* 글 속 단어를 하나하나 누를 수 있게 감싸요 (태그·밑줄 표현·해시태그 안은 그대로) */
  function tapWords(html) {
    if (/[\u3040-\u30ff\u3400-\u9fff]/.test(html)) return html; // 중국어·일본어는 띄어쓰기가 없어 건너뛰기
    let depth = 0;
    return html.split(/(<[^>]+>)/).map((part) => {
      if (part.startsWith("<")) {
        if (/^<(mark|span)\b/.test(part)) depth++;
        else if (/^<\/(mark|span)>/.test(part)) depth = Math.max(0, depth - 1);
        return part;
      }
      if (depth) return part;
      return part.replace(/(&[#\w]+;)|([\p{L}][\p{L}'’-]*)/gu, (m, ent, w) => (ent ? ent : `<span class="w">${w}</span>`));
    }).join("");
  }
  const avatar = (u) => `<span class="f-ava" style="background:${AVA[hash(u) % AVA.length]}">${esc(String(u).replace(/[^\p{L}]/gu, "").charAt(0).toUpperCase() || "M")}</span>`;
  const ago = (p) => { const h = hash(p.id) % 47; return h < 1 ? "방금" : h < 24 ? h + "시간" : Math.ceil(h / 24 + 1) + "일"; };

  // 사진 출처(CC 라이선스 표시): feed/img/credits.json
  let CRED = null;
  function fillCredits() {
    if (!CRED) { CRED = fetch("feed/img/credits.json").then((r) => r.json()).catch(() => ({})); }
    CRED.then((cr) => document.querySelectorAll(".f-credit:not([data-done])").forEach((a) => {
      a.dataset.done = 1; const c = cr[a.dataset.img]; if (!c) return a.remove();
      a.href = c.src; a.textContent = "📷 " + c.by + (c.lic ? " · " + c.lic : ""); a.hidden = false;
    }));
  }
  const realDate = (d) => { const m = /^(\d{4})-(\d\d)-(\d\d)/.exec(d || ""); return m ? `${+m[2]}월 ${+m[3]}일` : ""; };
  function postHtml(p) {
    if (p.kind === "ig" || p.kind === "news") return realHtml(p);
    const [emo, tname] = TOPICS[p.topic] || ["💬", ""];
    const liked = !!(C.S.feedLikes || {})[p.id];
    const img = p.img ? `<div class="f-img" data-dbl="${esc(p.id)}"><img loading="lazy" src="feed/img/${p.img}.jpg" alt="" onerror="this.parentNode.classList.add('noimg');this.remove()"><span class="f-emo">${emo}</span><span class="f-heart">♥</span></div>`
      : `<div class="f-img noimg" data-dbl="${esc(p.id)}" style="background:linear-gradient(135deg,${GRAD[hash(p.id) % GRAD.length]})"><span class="f-emo">${emo}</span><span class="f-heart">♥</span></div>`;
    const c = p.c || [];
    return `<article class="f-post" data-id="${esc(p.id)}">
      <header class="f-head">${avatar(p.u)}<div class="f-who"><b>${esc(p.u)}</b><span>${esc(p.loc || "")}${p.loc ? " · " : ""}${ago(p)}</span></div><span class="f-tag">${emo} ${tname}</span></header>
      ${img}
      ${p.img ? `<a class="f-credit" data-img="${esc(p.img)}" target="_blank" rel="noopener" hidden></a>` : ""}
      <div class="f-actions">
        <button class="f-like ${liked ? "on" : ""}" aria-label="좋아요">♥</button>
        <button class="f-cbtn" aria-label="댓글">💬</button>
        <button class="f-say" data-say="${esc(p.t.replace(/#[\p{L}\d_]+/gu, ""))}" aria-label="읽어 주기">🔊</button>
        <span style="flex:1"></span>
        ${(p.sl || []).length ? `<span class="f-slc">🔤 표현 ${(p.sl || []).length}</span>` : ""}
      </div>
      <div class="f-likes">좋아요 ${fmtN((p.likes || 0) + (liked ? 1 : 0))}개</div>
      <div class="f-kp">${C.keepBtn(p.t.replace(/#[\p{L}\d_]+/gu, "").trim(), p.ko, "피드")}</div>
      <div class="f-cap clamp"><b>${esc(p.u)}</b> ${highlight(p.t, p.sl)}</div>
      <button class="f-more">더 보기</button>
      <div class="f-ko" hidden>🇰🇷 ${esc(p.ko)}</div>
      <div class="f-sls" hidden>${(p.sl || []).map((x, i) => `<button class="f-slx" data-sl="${i}"><b>${esc(x[0])}</b> ${esc(x[1])}</button>`).join("")}</div>
      ${c.length ? `<button class="f-call">댓글 ${c.length + (hash(p.id) % 40)}개 모두 보기</button>` : ""}
      <div class="f-cms">${c.slice(0, 1).map(cm).join("")}</div>
      <div class="f-cms-all" hidden>${c.slice(1).map(cm).join("")}</div>
    </article>`;
  }
  // ✔ 실제 게시물: 인스타 공식 임베드 / 실제 기사 카드. 캡션·요약은 단어를 눌러 뜻 보기, 표현 밑줄
  function realHtml(p) {
    const liked = !!(C.S.feedLikes || {})[p.id];
    const ig = p.kind === "ig";
    const who = ig ? (p.name || p.u) : p.src;
    const media = ig
      ? `<div class="f-ig"><iframe src="https://www.instagram.com/p/${encodeURIComponent(p.ig)}/embed/" loading="lazy" scrolling="no" allowtransparency="true" title="Instagram 게시물"></iframe></div>`
      : `<a class="f-news" href="${esc(p.url)}" target="_blank" rel="noopener"><span class="f-news-src">📰 ${esc(p.src)}</span><b>${esc(p.h)}</b><small>원문 기사 보기 ↗</small></a>`;
    const link = ig ? `https://www.instagram.com/p/${encodeURIComponent(p.ig)}/` : p.url;
    return `<article class="f-post f-real" data-id="${esc(p.id)}">
      <header class="f-head">${avatar(who)}<div class="f-who"><b>${esc(who)} <i class="f-ok" title="실제 계정">✔</i></b><span>${ig ? "@" + esc(p.u) + " · " : ""}${realDate(p.date)}</span></div><span class="f-tag f-tag-real">${ig ? "📸 실제 인스타" : "📰 실제 기사"}</span></header>
      ${media}
      <div class="f-actions">
        <button class="f-like ${liked ? "on" : ""}" aria-label="좋아요">♥</button>
        <button class="f-say" data-say="${esc(p.t.replace(/#[\p{L}\d_]+/gu, ""))}" aria-label="읽어 주기">🔊</button>
        <a class="f-src" href="${esc(link)}" target="_blank" rel="noopener">${ig ? "인스타그램에서 보기" : "원문 기사"} ↗</a>
        <span style="flex:1"></span>
        ${(p.sl || []).length ? `<span class="f-slc">🔤 표현 ${(p.sl || []).length}</span>` : ""}
        ${C.keepBtn(p.t.replace(/#[\p{L}\d_]+/gu, "").trim(), p.ko, "피드")}
      </div>
      <div class="f-cap clamp">${ig ? `<b>${esc(p.u)}</b> ` : ""}${highlight(p.t, p.sl)}</div>
      <button class="f-more">더 보기</button>
      ${p.py ? `<div class="f-ko f-py" hidden>${esc(p.py)}</div>` : ""}
      <div class="f-ko" hidden>🇰🇷 ${esc(p.ko)}</div>
      <div class="f-sls" hidden>${(p.sl || []).map((x, i) => `<button class="f-slx" data-sl="${i}"><b>${esc(x[0])}</b> ${esc(x[1])}</button>`).join("")}</div>
    </article>`;
  }
  // 인스타 임베드가 알려 주는 높이에 맞춰 iframe 크기 조절
  window.addEventListener("message", (e) => {
    if (!/^https:\/\/www\.instagram\.com$/.test(e.origin)) return;
    let d; try { d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch (x) { return; }
    const h = d && d.type === "MEASURE" && d.details && +d.details.height;
    if (!h) return;
    const f = [...document.querySelectorAll(".f-ig iframe")].find((x) => x.contentWindow === e.source);
    if (f) f.style.height = Math.min(Math.max(h, 200), 1400) + "px";
  });
  const cm = (x) => `<div class="f-cm"><button class="f-cmsay" data-say="${esc(x[1])}" aria-label="댓글 읽어 주기">🔊</button><b>${esc(x[0])}</b> ${tapWords(esc(x[1]))}${x[3] ? `<span class="f-cml">♥ ${fmtN(+x[3])}</span>` : ""}${C.keepBtn(x[1], x[2], "피드 댓글")}<div class="f-cmko" hidden>${esc(x[2] || "")}</div></div>`;

  function render(ctx) {
    C = ctx;
    C.S.feedLikes = C.S.feedLikes || {};
    C.S.phrases = C.S.phrases || {};
    if (ctx.sub === "saved") return savedView();
    const v = ctx.view;
    // 기본은 릴스(실제 쇼츠). 릴스 데이터가 없는 언어는 바로 게시물
    if (ctx.sub !== "posts" && window.Reels) {
      v.innerHTML = `<div class="card center muted">불러오는 중…</div>`;
      const code = C.L.code;
      let gone = false;
      ctx.onCleanup(() => { gone = true; });
      Reels.has(code).then((ok) => { if (gone) return; if (ok) { v.innerHTML = ""; Reels.render(ctx); } else if (ctx.sub === "reels") noReels(ctx); else posts(ctx, true); });
      return;
    }
    posts(ctx, !!window.Reels);
  }
  // 아직 릴스가 없는 언어: 탭은 그대로 두고 안내
  function noReels(ctx) {
    ctx.view.innerHTML = `<nav class="subtabs"><a href="#/feed/reels" class="on">🎬 릴스</a><a href="#/feed/posts">📝 게시물</a></nav>
      <div class="card center" style="padding:28px 18px"><div style="font-size:40px">🎬</div>
      <b style="display:block;margin:8px 0 6px">${esc(C.L.name)} 릴스를 준비하고 있어요</b>
      <p class="small muted" style="margin:0 0 14px">실제 쇼츠 영상을 자막과 함께 곧 올릴게요.<br>그동안 게시물로 공부해요.</p>
      <a class="btn btn-sm" href="#/feed/posts">📝 게시물 보기</a></div>`;
  }
  function posts(ctx, tabs) {
    st.shown = new Set(); st.lastShown = null;
    const v = ctx.view;
    v.innerHTML = `${tabs ? `<nav class="subtabs"><a href="#/feed/reels">🎬 릴스</a><a href="#/feed/posts" class="on">📝 게시물</a></nav>` : ""}
      <div class="f-top"><h1 class="f-logo">피드</h1><a class="f-saved" href="#/vocab/saved">🔖 저장한 표현 ${Object.keys(C.S.phrases).length || ""}</a><button class="f-refresh" id="fRefresh" aria-label="새로고침">↻</button></div>
      <div class="f-stories" id="fStories"></div>
      <div class="small muted" style="margin:4px 2px 10px">모르는 단어를 누르면 뜻이 나와요 · <mark class="sl">밑줄</mark>은 현지 표현 · 사진 두 번 ♥</div>
      <div id="fList"><div class="card center muted">불러오는 중…</div></div>
      <div id="feedAiStatus" class="f-ai" hidden><span class="dots"><i></i><i></i><i></i></span> 새 게시물 만드는 중…</div>
      <div id="fSentinel" style="height:40px"></div>`;
    $("#fRefresh").onclick = () => { window.scrollTo({ top: 0, behavior: "smooth" }); posts(ctx, tabs); };
    // 인스타처럼 맨 위에서 아래로 당기면 새로고침
    v.insertAdjacentHTML("afterbegin", `<div class="f-ptr" id="fPtr"><span>↻</span></div>`);
    const ptr = $("#fPtr");
    let y0 = null, pull = 0;
    const ts = (e) => { y0 = window.scrollY <= 0 && !document.querySelector(".sv") ? e.touches[0].clientY : null; pull = 0; };
    const tm = (e) => {
      if (y0 == null) return;
      pull = Math.max(0, Math.min(120, (e.touches[0].clientY - y0) * 0.5));
      ptr.style.height = pull + "px";
      ptr.classList.toggle("ready", pull >= 60);
      ptr.firstChild.style.transform = `rotate(${pull * 3}deg)`;
    };
    const te = () => {
      if (y0 == null) return;
      y0 = null;
      if (pull >= 60) { ptr.classList.add("spin"); if (navigator.vibrate) navigator.vibrate(15); setTimeout(() => posts(ctx, tabs), 450); }
      else ptr.style.height = "0px";
    };
    window.addEventListener("touchstart", ts, { passive: true });
    window.addEventListener("touchmove", tm, { passive: true });
    window.addEventListener("touchend", te, { passive: true });
    if (st.ptrOff) st.ptrOff();
    st.ptrOff = () => { window.removeEventListener("touchstart", ts); window.removeEventListener("touchmove", tm); window.removeEventListener("touchend", te); st.ptrOff = null; };
    C.onCleanup(() => st.ptrOff && st.ptrOff());
    loadSeed().then(() => {
      $("#fList").innerHTML = "";
      drawStories();
      more(5);
      if (aiReady()) maybeGenerate(); // 새 게시물을 미리 만들어 두기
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
    ctx.onCleanup(() => { v.onclick = null; closePop(); closeStory(); });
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
      if (!list.children.length || !$("#fEnd")) list.insertAdjacentHTML("beforeend", `<div class="card center muted" id="fEnd" style="margin:14px 0">오늘 게시물을 다 봤어요 👏 ↻를 누르면 다시 섞어요${aiReady() ? "" : "<br><small>설정에서 AI(Gemini)를 연결하면 새 게시물이 끝없이 생겨요</small>"}</div>`);
      moreBusy = false;
      return;
    }
    ps.forEach((p) => { st.shown.add(p.id); });
    list.insertAdjacentHTML("beforeend", ps.map(postHtml).join("")); fillCredits();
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
      art.querySelectorAll(".f-ko").forEach((x) => (x.hidden = false));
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
    if (t.closest("[data-say],[data-keep]")) return;
    const wd = t.closest(".w");
    if (wd && art) return wordPop(wd);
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
    const lk = art.querySelector(".f-likes");
    if (p && lk) lk.textContent = `좋아요 ${fmtN((p.likes || 0) + (on ? 1 : 0))}개`;
  }
  function readReward(id) {
    const k = "mallang-feed-read-" + C.L.code, d = new Date().toLocaleDateString("sv-SE");
    const r = lsGet(k, {});
    if (r.d !== d) { r.d = d; r.ids = []; }
    if (r.ids.includes(id)) return;
    r.ids.push(id); lsSet(k, r);
    if (r.ids.length <= 15) C.addXP(2); // 하루 15개까지 게시물당 +2 XP
  }

  /* ---------- 📸 스토리 (인스타 스토리처럼 넘겨 보기) ---------- */
  const storySeenKey = () => "mallang-story-seen-" + C.L.code;
  const firstSentence = (t) => (String(t).replace(/#[\p{L}\d_]+/gu, "").match(/^.*?[.!?…](\s|$)/u) || [String(t)])[0].trim();
  function drawStories() {
    const box = document.getElementById("fStories");
    if (!box) return;
    const seen = new Set(lsGet(storySeenKey(), []));
    const ps = shuffle(allPosts().filter((p) => p.img));
    // 안 본 스토리가 앞에
    st.stories = [...ps.filter((p) => !seen.has(p.id)), ...ps.filter((p) => seen.has(p.id))].slice(0, 14);
    box.innerHTML = st.stories.map((p, i) => `<button data-si="${i}" class="${seen.has(p.id) ? "seen" : ""}"><span class="ring"><img src="feed/img/${p.img}.jpg" alt="" loading="lazy"></span><small>${esc(p.u)}</small></button>`).join("");
    box.querySelectorAll("button").forEach((b) => (b.onclick = () => openStory(+b.dataset.si)));
  }
  function openStory(startAt) {
    closeStory();
    const list = st.stories || [];
    if (!list.length) return;
    let i = startAt, timer = null, paused = false, t0 = 0, elapsed = 0;
    const DUR = 7000;
    const ov = document.createElement("div");
    ov.id = "fStory"; ov.className = "sv";
    document.body.appendChild(ov);
    document.body.style.overflow = "hidden";
    const show = () => {
      const p = list[i];
      const seen = lsGet(storySeenKey(), []); if (!seen.includes(p.id)) { seen.push(p.id); lsSet(storySeenKey(), seen.slice(-500)); }
      const hook = p.hook && String(p.t).includes(p.hook) ? p.hook : firstSentence(p.t);
      const sl = (p.sl || []).find((x) => hook.toLowerCase().includes(String(x[0]).toLowerCase())) || (p.sl || [])[0];
      const koLine = firstSentence(p.ko);
      ov.innerHTML = `
        <img class="sv-img" src="feed/img/${p.img}.jpg" alt="">
        <div class="sv-shade"></div>
        <div class="sv-bars">${list.map((_, k) => `<span class="${k < i ? "full" : ""}"><i class="${k === i ? "run" : ""}"></i></span>`).join("")}</div>
        <div class="sv-head">${avatar(p.u)}<b>${esc(p.u)}</b><span>${ago(p)}</span><span style="flex:1"></span><button class="sv-x" aria-label="닫기">✕</button></div>
        <div class="sv-tap l"></div><div class="sv-tap r"></div>
        <div class="sv-cap">
          <div class="sv-text">${highlight(hook, p.sl)}</div>
          <div class="sv-ko">${esc(koLine)}</div>
          ${sl ? `<div class="sv-sl"><span>📌 오늘의 표현</span><b>${esc(sl[0])}</b> ${esc(sl[1])}</div>` : ""}
          <div class="sv-act"><button class="sv-say" data-say="${esc(hook)}">🔊 듣기</button><button class="sv-open">게시물 전체 보기 ›</button></div>
        </div>`;
      ov.querySelector(".sv-bars .run").style.animationDuration = DUR + "ms";
      elapsed = 0; start();
    };
    const start = () => { clearTimeout(timer); t0 = Date.now(); timer = setTimeout(next, DUR - elapsed); };
    const next = () => { if (i < list.length - 1) { i++; show(); } else closeStory(); };
    const prev = () => { if (i > 0) { i--; show(); } else show(); };
    const pause = (on) => {
      paused = on;
      const bar = ov.querySelector(".sv-bars .run");
      if (bar) bar.style.animationPlayState = on ? "paused" : "running";
      if (on) { clearTimeout(timer); elapsed += Date.now() - t0; } else start();
    };
    let downAt = 0, y0 = 0;
    ov.addEventListener("pointerdown", (e) => { downAt = Date.now(); y0 = e.clientY; if (e.target.closest(".sv-tap")) pause(true); });
    ov.addEventListener("pointerup", (e) => {
      const held = Date.now() - downAt > 350;
      if (paused) pause(false);
      if (e.clientY - y0 > 90) return closeStory(); // 아래로 쓸어내리면 닫기
      if (held) return;
      if (e.target.closest(".sv-x")) return closeStory();
      if (e.target.closest(".sv-open")) { const p = list[i]; closeStory(); return showPost(p); }
      if (e.target.closest(".sv-say") || e.target.closest("mark.sl")) {
        if (e.target.closest("mark.sl")) { const x = list[i].sl[+e.target.closest("mark.sl").dataset.sl]; if (x) { pause(true); openPop(x, null, () => pause(false)); } }
        return;
      }
      if (e.target.closest(".sv-tap.l")) prev(); else if (e.target.closest(".sv-tap.r")) next();
    });
    st.storyKeys = (e) => { if (e.key === "Escape") closeStory(); if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); };
    document.addEventListener("keydown", st.storyKeys);
    st.storyTimer = () => clearTimeout(timer);
    show();
  }
  function closeStory() {
    const ov = document.getElementById("fStory");
    if (st.storyTimer) st.storyTimer();
    if (st.storyKeys) document.removeEventListener("keydown", st.storyKeys);
    if (ov) { ov.remove(); document.body.style.overflow = ""; drawStories(); }
  }
  // 스토리에서 '게시물 보기' → 피드 맨 위에 그 게시물 끼워 넣기
  function showPost(p) {
    const list = document.getElementById("fList");
    if (!list) return;
    const old = list.querySelector(`.f-post[data-id="${CSS.escape(p.id)}"]`);
    if (old) old.remove();
    list.insertAdjacentHTML("afterbegin", postHtml(p)); fillCredits();
    st.shown.add(p.id);
    const el = list.firstElementChild;
    fixClamp(el);
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------- 단어 누르면 뜻 ---------- */
  const WKEY = "mallang-feed-words";
  function wordPop(el) {
    const word = el.textContent.replace(/^['’-]+|['’-]+$/g, "");
    document.querySelectorAll(".f-post .w.on").forEach((x) => x.classList.remove("on"));
    el.classList.add("on");
    const off = () => el.classList.remove("on");
    const show = (x) => { openPop(x, el, off); el.classList.add("on"); };
    const fk = word.toLowerCase().replace(/’/g, "'"), FN = (window.FEED_FN || {})[C.L.code] || {};
    const fn = FN[fk] || (fk.includes("'") && FN[fk.split("'").pop()]);
    if (fn) return show(fn);
    const hit = C.lookup ? C.lookup(word) : [];
    if (hit.length) { const w = hit[0]; return show([w.de, w.ko, "단어장 " + w.level + (w.ex ? " · " + w.ex : "")]); }
    const cache = lsGet(WKEY, {});
    const ck = C.L.code + ":" + word.toLowerCase();
    if (cache[ck]) return show(cache[ck]);
    if (!aiReady()) return show([word, "단어장에 없는 단어예요", "‘번역·표현 보기’로 문장 해석을 볼 수 있어요 · 설정에서 AI(Gemini)를 연결하면 모든 단어 뜻이 나와요"]);
    show([word, "뜻 찾는 중…", ""]);
    const sent = (el.closest(".f-cap, .f-cm") || el).textContent.slice(0, 400);
    AI.generateJSON({
      system: "You are a concise bilingual dictionary for Korean learners. Return JSON only.",
      prompt: `Language: ${C.L.name}. Word as written: "${word}". Sentence: "${sent}".
Return {"base":"dictionary form (with article for German nouns)","ko":"short natural Korean meaning in this context","note":"very short Korean note on the form (e.g. 과거형, 복수형), or empty"}`,
      temperature: 0.2, timeout: 20000,
    }).then((r) => {
      if (!r || !r.ko) throw 0;
      const x = [r.base && r.base.toLowerCase() !== word.toLowerCase() ? word + " → " + r.base : word, r.ko, r.note || ""];
      cache[ck] = x; const ks = Object.keys(cache); if (ks.length > 800) delete cache[ks[0]];
      lsSet(WKEY, cache);
      if (el.classList.contains("on") && document.getElementById("fPop")) show(x);
    }).catch(() => { if (document.getElementById("fPop")) show([word, "뜻을 찾지 못했어요", "잠시 뒤 다시 눌러 보세요"]); });
  }

  /* ---------- 표현 팝업 ---------- */
  let popClosed = null;
  function closePop() { const p = document.getElementById("fPop"); if (p) p.remove(); if (popClosed) { const f = popClosed; popClosed = null; f(); } }
  function openPop(x, anchor, onClose) {
    closePop();
    popClosed = onClose || null;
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
      C.toast(on ? "내 단어장에 담았어요" : "저장을 취소했어요");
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

  // 아래 탭의 ‘피드’를 다시 누르면 릴스 ↔ 게시물 번갈아
  document.addEventListener("click", (e) => {
    const a = e.target.closest(".tabbar a[data-tab=feed]");
    if (!a) return;
    const h = location.hash;
    if (h !== "#/feed" && !h.startsWith("#/feed/")) return; // 다른 화면에서는 평소처럼 피드(릴스)로
    e.preventDefault();
    location.hash = h.startsWith("#/feed/posts") ? "#/feed/reels" : "#/feed/posts";
  }, true);

  return { render, TOPICS, IMG };
})();
