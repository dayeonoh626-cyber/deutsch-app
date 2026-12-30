/* 듣기(TTS) · 말하기(음성 인식) · 답안 비교 도구 */
window.Speech = (function () {
  const synth = window.speechSynthesis;
  const LG = window.LANG || { code: "de", tts: "de-DE", audio: "audio/de/", manifest: "audio/manifest.json" };
  const LRE = new RegExp("^" + LG.code + "(-|_|$)", "i");
  let voices = [];
  let rate = 0.9;
  let voiceName = "";

  function loadVoices() {
    if (!synth) return;
    voices = synth.getVoices().filter((v) => LRE.test(v.lang));
  }
  if (synth) {
    loadVoices();
    synth.onvoiceschanged = loadVoices;
  }

  function pickVoice() {
    if (voiceName) {
      const v = voices.find((x) => x.name === voiceName);
      if (v) return v;
    }
    // 가장 자연스러운 음성: 애플 프리미엄·향상된 음성 > 엣지 Natural > 구글 > 기본
    return [...voices].sort((a, b) => voiceScore(b) - voiceScore(a))[0] || null;
  }
  // 애플 무료 고품질 음성(아이폰·맥: 설정 → 손쉬운 사용 → 읽기 및 말하기 → 음성에서 '향상됨/프리미엄' 내려받기)
  const GOOD = { de: /anna|petra|helena|markus|yannick|martin|viktor|sandra/i, fr: /am[ée]lie|audrey|aur[ée]lie|thomas|marie|jacques|daniel/i, hu: /t[üu]nde|mariska/i, es: /m[óo]nica|marisol|jorge/i, ru: /milena|katya|yuri/i, ja: /kyoko|o-?ren|hattori|otoya/i, zh: /ting-?ting|li-?li|yu-?shu|han\b/i, ar: /maged|majed|laila|tarik/i, pl: /zosia|krzysztof|ewa/i };
  const NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|junior|ralph|fred|kathy/i;
  function voiceScore(v) {
    const id = (v.name + " " + (v.voiceURI || "")).toLowerCase();
    let s = 0;
    if (/premium|프리미엄/.test(id)) s += 60;
    if (/enhanced|향상|siri/.test(id)) s += 45;
    if (/natural|neural|online/.test(id)) s += 40;
    if (/google/.test(id)) s += 15;
    if ((GOOD[LG.code] || /$^/).test(v.name)) s += 12;
    if (new RegExp(LG.tts, "i").test(v.lang)) s += 5;
    if (NOVELTY.test(v.name) || /eloquence/.test(id)) s -= 80;
    if (/super-?compact|espeak/.test(id)) s -= 20; // 가장 로봇 같은 목소리
    // 중국어: 광둥어(홍콩)·대만 음성보다 표준 중국어(zh-CN)를 먼저
    if (LG.code === "zh" && /hk|yue|tw|hant/i.test(v.lang + " " + v.name)) s -= 50;
    return s;
  }

  /* ---------- 미리 만든 자연스러운 음성 (Fish Audio) ----------
     tools/fish_tts.mjs 로 만든 audio/de/<해시>.mp3 가 있으면 그걸 틀고, 없으면 브라우저 음성으로 읽어요. */
  let recorded = new Set();
  let useRecorded = true; // 자연스러운 음성은 항상 사용 (설정 항목 없앰)
  fetch(LG.manifest).then((r) => (r.ok ? r.json() : [])).then((list) => { recorded = new Set(list); }).catch(() => {});
  /* 목소리가 작게 들리는 언어: 상대방(ben.json) 말고 '내 목소리' 녹음만 조금 크게 */
  const VOICE_BOOST = { fr: 1.4 };
  let benSet = null;
  if (VOICE_BOOST[LG.code]) fetch(LG.audio + "ben.json").then((r) => (r.ok ? r.json() : [])).then((l) => { benSet = new Set(l); }).catch(() => {});
  const boostOf = (src) => { const b = VOICE_BOOST[LG.code]; if (!b || !benSet) return 1; const m = String(src).match(/([0-9a-f]{8})\.mp3/); return m && !benSet.has(m[1]) ? b : 1; };
  function hashText(t) {
    // FNV-1a 32bit (tools/fish_tts.mjs 와 똑같이 계산)
    t = String(t).trim();
    let h = 0x811c9dc5;
    for (const ch of t) {
      const c = ch.codePointAt(0);
      h ^= c; h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(16).padStart(8, "0");
  }
  let audioEl = null, elDone = null;

  let currentBtn = null;
  function stopAll() {
    speakToken = null;
    if (synth) synth.cancel();
    if (audioEl) { const a = audioEl; audioEl = null; a.onended = a.onpause = a.onerror = null; try { a.pause(); } catch (e) {} }
    if (elDone) { const d = elDone; elDone = null; d(); }
    if (curSrc) { const n = curSrc; curSrc = null; try { n.stop(); } catch (e) {} }
    if (currentBtn) currentBtn.classList.remove("playing");
  }
  /* 미리 만든 파일이 없는 문장(AI 채팅 답변 등)은 Fish Audio 무료 모델로 바로 만들어요.
     키는 이 기기(localStorage)에만 저장돼요. 만든 음성은 기기에 캐시해서 다시 요청하지 않아요. */
  const FISH_VOICES = { de: "2f5ba840381340698c38b9ad0e34803d", fr: "5567200c7d8341738f0892bbacd3be3c", hu: "8ec6dbf8f1f443428c71d8c7e6db3d5a", zh: "faccba1a8ac54016bcfc02761285e67f", ja: "0089dce5fefb4c6ba9b9f2f0debe1ddc", es: "bfed5c0810a347dbb62e8ccce7f59c48", ru: "2a1036d645634680b3cc69aeeb60375b", ar: "9ec512a9af314dada198e083caf3cd3a" }; // 언어별 Fish 목소리 (없으면 기기 음성)
  const FISH_VOICE = FISH_VOICES[LG.code];
  const fishKey = () => (FISH_VOICE && localStorage.getItem("deutsch-app-fish-key")) || "";
  const memCache = new Map();
  async function fishUrl(text) {
    const h = hashText(text);
    if (memCache.has(h)) return memCache.get(h);
    const cacheKey = "https://fish-live.local/" + h + ".mp3";
    let cache = null;
    try { cache = await caches.open("fish-live-v1"); } catch (e) {}
    let res = cache && (await cache.match(cacheKey));
    if (!res) {
      const r = await fetch("https://api.fish.audio/v1/tts", {
        method: "POST",
        headers: { Authorization: "Bearer " + fishKey(), "Content-Type": "application/json", model: "s3-pro-free" },
        body: JSON.stringify({ text, reference_id: FISH_VOICE, format: "mp3", mp3_bitrate: 64, latency: "balanced", language: LG.code }),
      });
      if (!r.ok) throw new Error("fish " + r.status);
      const blob = await r.blob();
      res = new Response(blob, { headers: { "Content-Type": "audio/mpeg" } });
      if (cache) cache.put(cacheKey, res.clone()).catch(() => {});
    }
    const url = URL.createObjectURL(await res.blob());
    memCache.set(h, url);
    return url;
  }
  /* 유튜브·음악과 같이 써도 서로 멈추지 않게:
     - iOS(Safari 16.4+): 오디오 세션을 'ambient'로 → 다른 앱 소리와 섞여서 재생
     - 안드로이드: <audio> 대신 Web Audio로 재생 → 오디오 포커스를 빼앗지 않음 */
  /* 아이폰은 '같이 듣기(ambient)'면 무음 스위치가 켜져 있을 때 앱 소리가 안 나요.
     그래서 설정에서 끌 수 있게 했어요 → 끄면 예전처럼 무음 모드에서도 소리가 나요(대신 유튜브는 잠깐 멈춰요). */
  const AC = window.AudioContext || window.webkitAudioContext;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  // 아이폰은 기본으로 '무음 모드에서도 소리 나기', 다른 기기는 기본으로 '유튜브랑 같이 듣기'
  const savedMix = localStorage.getItem("deutsch-app-mix2");
  let mix = savedMix ? savedMix === "on" : !isIOS;
  // Web Audio를 쓸지: 같이 듣기거나, 세션을 'playback'으로 바꿀 수 있는 기기(iOS 17+)면 Web Audio(볼륨 키우기 가능).
  // 그 외에는 <audio>로 재생 → 아이폰 무음 모드에서도 소리가 나요.
  const webAudioOK = () => !!AC && (mix || !isIOS || !!navigator.audioSession);
  function applySession() {
    try { if (navigator.audioSession) navigator.audioSession.type = mix ? "ambient" : "auto"; } catch (e) {}
  }
  applySession();
  // 무음 모드에서도 들리게: 소리 낼 때만 'playback' + 아주 작은 무음 <audio>를 같이 틀어 기기 음성(TTS)까지 살려요.
  // 끝나면 1.2초 뒤 세션을 놓아줘서 멈췄던 유튜브·음악이 다시 이어질 수 있게 해요.
  let silentEl = null, releaseT = null;
  function silentUrl() {
    const sr = 8000, n = sr / 2, b = new ArrayBuffer(44 + n * 2), d = new DataView(b);
    const w = (o, t) => [...t].forEach((c, k) => d.setUint8(o + k, c.charCodeAt(0)));
    w(0, "RIFF"); d.setUint32(4, 36 + n * 2, true); w(8, "WAVE"); w(12, "fmt "); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true);
    d.setUint32(24, sr, true); d.setUint32(28, sr * 2, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); w(36, "data"); d.setUint32(40, n * 2, true);
    return URL.createObjectURL(new Blob([b], { type: "audio/wav" }));
  }
  function holdSession() {
    if (mix) return;
    clearTimeout(releaseT);
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
    if (!isIOS) return;
    try {
      if (!silentEl) { silentEl = new Audio(silentUrl()); silentEl.loop = true; silentEl.setAttribute("playsinline", ""); silentEl.volume = 0.01; }
      if (silentEl.paused) silentEl.play().catch(() => {});
    } catch (e) {}
  }
  function releaseSession() {
    if (mix) return;
    clearTimeout(releaseT);
    releaseT = setTimeout(() => {
      if (silentEl) silentEl.pause();
      try { if (navigator.audioSession) navigator.audioSession.type = "auto"; } catch (e) {}
    }, 1200);
  }
  let actx = null, curSrc = null;
  const bufCache = new Map();
  /* 소리가 갑자기 안 나는 문제 막기:
     아이폰은 전화·시리·다른 앱·화면 잠금 뒤에 Web Audio가 '켜져 있는데 소리는 안 나는' 상태가 되곤 해요.
     → 앱으로 돌아올 때마다 오디오 엔진을 새로 만들고, 재생이 실제로 진행되는지 확인해서
       멈춰 있으면 엔진을 새로 만든 뒤 <audio>로 바로 다시 틀어요. */
  function resetAC() {
    const old = actx;
    actx = null; gainNode = postNode = null;
    if (curSrc) { try { curSrc.stop(); } catch (e) {} curSrc = null; }
    if (old) { try { old.close(); } catch (e) {} }
  }
  let hiddenAt = 0;
  function onBack() { if (!hiddenAt) return; hiddenAt = 0; resetAC(); playerWoke = false; if (silentEl) { try { silentEl.pause(); } catch (e) {} } }
  document.addEventListener("visibilitychange", () => { if (document.hidden) hiddenAt = Date.now(); else onBack(); });
  window.addEventListener("pageshow", (e) => { if (e.persisted) { hiddenAt = hiddenAt || 1; onBack(); } });
  /* 앱 소리 크기: 말소리를 고르게 누른(컴프레서) 다음 단계만큼 키우고, 마지막에 부드러운 리미터로
     찢어지지 않게 막아요. 단계는 1~10, 기본 5. 예전에는 키운 뒤에 눌러서 5를 넘으면 거의 안 커졌어요. */
  let gainNode = null, postNode = null;
  const getLevel = () => {
    const v = parseFloat(localStorage.getItem("deutsch-app-vol"));
    if (!isNaN(v)) return Math.min(10, Math.max(1, v));
    const old = parseFloat(localStorage.getItem("deutsch-app-boost"));
    return isNaN(old) ? 5 : Math.min(10, Math.max(1, Math.round(old / 0.3)));
  };
  // 1단계 0.4배 → 5단계 2.4배(약 -10 LUFS) → 10단계 4.2배(약 -6.5 LUFS)
  const getBoost = () => { const l = getLevel(); return l <= 5 ? 0.4 * Math.pow(6, (l - 1) / 4) : 2.4 * Math.pow(1.75, (l - 5) / 5); };
  const elVolume = () => Math.min(1, getLevel() / 5);
  let limitCurve = null;
  function limiter(ctx) { // 입력 ±4까지 받아서 0.7 위는 부드럽게 눌러 최대 0.97
    if (!limitCurve) {
      const N = 4097, T = 0.7, M = 0.97;
      limitCurve = new Float32Array(N);
      for (let i = 0; i < N; i++) { const v = ((i / (N - 1)) * 2 - 1) * 4, a = Math.abs(v); limitCurve[i] = Math.sign(v) * (a < T ? a : T + (M - T) * Math.tanh((a - T) / (M - T))); }
    }
    const pre = ctx.createGain(), w = ctx.createWaveShaper();
    pre.gain.value = 0.25; w.curve = limitCurve;
    pre.connect(w); w.connect(ctx.destination);
    return pre;
  }
  // 말소리가 지나가는 길: 컴프레서 → 소리 크기 → 리미터 → 스피커
  function buildOut(ctx) {
    const comp = ctx.createDynamicsCompressor(), post = ctx.createGain();
    comp.threshold.value = -24; comp.knee.value = 12; comp.ratio.value = 4; comp.attack.value = 0.003; comp.release.value = 0.15;
    post.gain.value = getBoost();
    comp.connect(post); post.connect(limiter(ctx));
    return { input: comp, post };
  }
  function outNode() {
    if (!gainNode) { const o = buildOut(actx); gainNode = o.input; postNode = o.post; }
    postNode.gain.value = getBoost();
    return gainNode;
  }
  function setLevel(v) {
    localStorage.setItem("deutsch-app-vol", String(v));
    if (postNode) postNode.gain.value = getBoost(); // 재생 중에도 바로 바뀌게
    if (audioEl) audioEl.volume = elVolume();
  }
  /* 🐢 천천히 듣기: 음 높이는 그대로 두고 길이만 늘려요(WSOLA) → 보통 속도와 똑같이 크게 나와요 */
  function stretch(buf, r) {
    const sr = buf.sampleRate, x = buf.getChannelData(0), H = Math.round(sr * 0.02), N = H * 2, S = Math.round(sr * 0.012), n = Math.ceil(x.length / r);
    const out = actx.createBuffer(1, n, sr), y = out.getChannelData(0), at = (i) => (i >= 0 && i < x.length ? x[i] : 0);
    let prev = 0;
    for (let k = 0; k * H < n; k++) {
      let p = Math.round(k * H * r);
      if (k) {
        const ideal = p, want = prev + H;
        let best = -Infinity, d0 = 0;
        const score = (d, step) => {
          let c = 0, e = 1e-6;
          for (let i = 0; i < N; i += step) { const v = at(ideal + d + i); c += v * at(want + i); e += v * v; }
          c /= Math.sqrt(e);
          if (c > best) { best = c; d0 = d; }
        };
        for (let d = -S; d <= S; d += 8) score(d, 8); // 대충 찾고
        const mid = d0; best = -Infinity;
        for (let d = mid - 8; d <= mid + 8; d += 2) score(d, 4); // 그 근처만 자세히
        p = ideal + d0;
      }
      for (let i = 0, o = k * H; i < N && o < n; i++, o++) y[o] += at(p + i) * (k || i >= H ? 0.5 - 0.5 * Math.cos((Math.PI * i) / H) : 1);
      prev = p;
    }
    return out;
  }
  /* 음량 맞추기: 녹음마다 크기가 달라서(짧은 단어는 크고, 긴 문장은 작게 들리는 등)
     말소리 부분의 평균 크기(RMS)를 재서 모두 같은 크기로 맞춰요 */
  const TARGET_RMS = 0.168; // 녹음 파일을 -18 LUFS로 맞춘 뒤의 평균값 → 재생 시 보정은 거의 1배
  const loud = new Map();
  function rmsGain(buf) {
    const d = buf.getChannelData(0);
    let sum = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) { const v = d[i]; if (v > 0.02 || v < -0.02) { sum += v * v; n++; } } // 조용한 틈은 빼고
    if (n < 200) return 1;
    return Math.min(3, Math.max(0.35, TARGET_RMS / Math.sqrt(sum / n)));
  }
  let decCtx = null;
  async function measure(src) {
    if (loud.has(src)) return loud.get(src);
    const p = (async () => {
      try {
        const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
        decCtx = decCtx || (OC ? new OC(1, 1, 44100) : null);
        if (!decCtx) return 1;
        const ab = await (await fetch(src)).arrayBuffer();
        const buf = await new Promise((ok, no) => decCtx.decodeAudioData(ab, ok, no));
        return rmsGain(buf) * boostOf(src);
      } catch (e) { return 1; }
    })();
    loud.set(src, p);
    return p;
  }
  async function getBuf(src) {
    if (bufCache.has(src)) return bufCache.get(src);
    const ab = await (await fetch(src)).arrayBuffer();
    const buf = await new Promise((ok, no) => actx.decodeAudioData(ab, ok, no));
    if (bufCache.size > 80) bufCache.delete(bufCache.keys().next().value);
    bufCache.set(src, buf);
    return buf;
  }
  function playUrl(src, opts, btn) {
    const r = Math.min(1.3, Math.max(0.6, (opts.rate || rate) / 0.9));
    if (!webAudioOK()) return playEl(src, opts, btn);
    return new Promise(async (resolve) => {
      const token = speakToken = {};
      const done = () => { if (btn) btn.classList.remove("playing"); resolve(); };
      try {
        actx = actx || new AC();
        if (actx.state === "closed") { resetAC(); actx = new AC(); }
        if (actx.state !== "running") {
          // resume()이 끝나지 않는 기기가 있어요 → 0.8초 안에 안 되면 <audio>로 재생
          await Promise.race([actx.resume(), new Promise((ok) => setTimeout(ok, 800))]);
          if (actx.state !== "running") { resetAC(); throw new Error("audio context not running"); }
        }
        let buf = await Promise.race([getBuf(src), new Promise((ok, no) => setTimeout(() => no(new Error("load timeout")), 4000))]);
        if (token !== speakToken) return done();
        if (!loud.has(src) || loud.get(src) instanceof Promise) loud.set(src, rmsGain(buf));
        if (Math.abs(r - 1) > 0.03) {
          const key = src + "@" + r.toFixed(2);
          if (!bufCache.has(key)) bufCache.set(key, stretch(buf, r));
          buf = bufCache.get(key);
        }
        const node = actx.createBufferSource();
        node.buffer = buf;
        const g = actx.createGain();
        g.gain.value = await loud.get(src);
        node.connect(g); g.connect(outNode());
        let ended = false;
        node.onended = () => { if (ended) return; ended = true; if (curSrc === node) curSrc = null; done(); };
        setTimeout(() => node.onended && node.onended(), buf.duration * 1000 + 1500);
        curSrc = node;
        const ctx = actx, t0 = ctx.currentTime;
        node.start();
        setTimeout(() => {
          if (curSrc !== node || token !== speakToken || ctx.currentTime > t0 + 0.05) return;
          node.onended = null; curSrc = null; resetAC();
          playEl(src, opts, btn).then(resolve);
        }, 450);
      } catch (e) { if (token === speakToken) playEl(src, opts, btn).then(resolve); else done(); }
    });
  }
  let synthWoke = false;
  function unlock() {
    wakePlayer();
    if (!synthWoke && synth) { synthWoke = true; try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; synth.speak(u); } catch (e) {} }
    if (!webAudioOK()) return;
    try {
      actx = actx || new AC();
      if (actx.state !== "running") actx.resume().catch(() => {});
      const n = actx.createBufferSource(); n.buffer = actx.createBuffer(1, 1, 22050); n.connect(actx.destination); n.start(0);
    } catch (e) {}
  }
  ["pointerdown", "touchend", "keydown"].forEach((ev) => window.addEventListener(ev, unlock, { capture: true, passive: true }));
  let player = null, playerWoke = false;
  function getPlayer() {
    if (!player) { player = new Audio(); player.setAttribute("playsinline", ""); player.preload = "auto"; }
    return player;
  }
  function wakePlayer() {
    if (playerWoke) return;
    playerWoke = true;
    try { const a = getPlayer(); a.src = silentUrl(); a.volume = 0; a.play().then(() => a.pause()).catch(() => { playerWoke = false; }); } catch (e) {}
  }
  function playEl(src, opts, btn) {
    return new Promise(async (resolve) => {
      const token = speakToken = speakToken || {};
      const g = await Promise.race([measure(src), new Promise((ok) => setTimeout(() => ok(1), 250))]);
      if (token !== speakToken) { if (btn) btn.classList.remove("playing"); return resolve(); }
      const a = getPlayer();
      a.onended = a.onpause = a.onerror = null;
      try { a.pause(); } catch (e) {}
      a.src = src;
      audioEl = a;
      a.playbackRate = Math.min(1.3, Math.max(0.6, (opts.rate || rate) / 0.9));
      a.volume = Math.min(1, elVolume() * g);
      let fin = false;
      const done = () => { if (fin) return; fin = true; if (elDone === done) elDone = null; if (btn) btn.classList.remove("playing"); if (audioEl === a) audioEl = null; resolve(); };
      elDone = done;
      a.onended = done;
      a.onpause = done;
      a.onerror = done;
      a.play().catch(() => {
        if (fin || token !== speakToken || !opts._text) return done();
        fin = true; if (elDone === done) elDone = null; if (audioEl === a) audioEl = null;
        deviceSpeak(opts._text, opts, btn).then(resolve);
      });
    });
  }
  /* 녹음 전이라 소리를 빼 둔 내용: INFO 의 mute 언어(폴란드어) 전체 + 아랍어 B2·C1 새 단어·문법.
     녹음을 만들어 manifest 에 들어가면 아랍어는 저절로, 폴란드어는 lang.js 의 mute 를 지우면 소리가 나요. */
  let hush = null;
  function can(text, lang) {
    if (LG.mute || /^(pl|sv|da|hi|id|sw|tr|vi|fi|th|ta|nl|eo|la|grc|nv|mi|ht|ka|sa|bn|fa|et|cy|zu|kk|ur|yo|kl|it|pt|ca|no|nb|el|qu|ms|mg|shi|bo|dz|mn|uz|he|ug)\b/.test(lang || "")) return false;
    if (LG.code !== "ar" || !window.VOCAB) return true;
    if (!hush) {
      hush = new Set();
      [...(VOCAB.B2 || []), ...(VOCAB.C1 || []), ...(VOCAB.C2 || [])].forEach((w) => { hush.add(w.de); hush.add(w.ex); });
      (window.READINGS || []).forEach((r) => r.s.forEach((t) => hush.add(t)));
      (window.NO_REC || []).forEach((r) => { hush.add(r[0]); hush.add(r[2]); });
      (window.GRAMMAR || []).filter((g) => g.level === "B2" || g.level === "C1" || g.level === "C2" || g.id === "ar-n-register").forEach((g) => g.sections.forEach((s) => (s.examples || []).forEach((e) => hush.add(e[0]))));
      (window.SITUATIONS || []).filter((x) => x.level === "C1" || x.level === "C2" || /^(?:[a-qs-z]|a[a-z])-/.test(x.id)).forEach((x) => { x.phrases.forEach((e) => hush.add(e[0])); x.dialogues.forEach((d) => { d.keywords.forEach((k) => hush.add(k[0])); d.lines.forEach((l) => hush.add(l.de || l.model)); }); });
    }
    return !hush.has(text) || recorded.has(hashText(text));
  }
  function speak(text, opts = {}) {
    if (!can(text, opts.lang)) { stopAll(); return Promise.resolve(); }
    return speak0(text, opts).finally(releaseSession);
  }
  function speak0(text, opts = {}) {
    stopAll();
    holdSession();
    const btn = opts.btn || null;
    currentBtn = btn;
    if (btn) btn.classList.add("playing");
    const h = hashText(text);
    // 중국어 지역 탭(대만·홍콩)은 녹음(대륙 목소리) 대신 그 지역 기기 음성으로
    if (LG.code === "zh" && opts.lang && opts.lang.toLowerCase() !== LG.tts.toLowerCase()) return deviceSpeak(text, opts, btn);
    opts = Object.assign({}, opts, { _text: text });
    if (useRecorded && recorded.has(h)) return playUrl(LG.audio + h + ".mp3", opts, btn);
    const clean = sayable(text, opts.lang), h2 = hashText(clean);
    if (useRecorded && h2 !== h && recorded.has(h2)) return playUrl(LG.audio + h2 + ".mp3", opts, btn);
    if (useRecorded && fishKey() && !opts.device) {
      const token = (speakToken = {});
      return fishUrl(clean)
        .then((url) => (token === speakToken ? playUrl(url, opts, btn) : null))
        .catch(() => (token === speakToken ? deviceSpeak(text, opts, btn) : null));
    }
    return deviceSpeak(text, opts, btn);
  }
  /* 소리로 읽을 말만 남겨요: (m)·(f pl) 같은 성 표시, 뜻을 가르는 괄호, qn·+ inf. 같은 약어, 〜·…·이모지는 읽지 않아요 */
  function sayable(text, lang) {
    const c = String(lang || LG.code).slice(0, 2).toLowerCase();
    let t = String(text);
    t = t.replace(/\s*[(（]\s*(?:m|f|n|mpl|fpl|pl|m\/f|f\/m|[mf]\.? ?pl)\.?\s*[)）]/gi, "");
    if (c === "de") t = t.replace(/\s*\([A-ZÄÖÜ][^)]*\)\s*$/, "");
    if (c === "hu" || c === "zh" || c === "ja") t = t.replace(/\s*[(（][^)）]*[)）]\s*/g, " ");
    if (c === "fr") t = t.replace(/(^|[^\p{L}])(?:qqn|qn)(?!\p{L})/gu, "$1quelqu'un").replace(/(^|[^\p{L}])(?:qqch|qc)(?!\p{L})/gu, "$1quelque chose");
    if (c === "es") t = t.replace(/\s*\(?\+ ?(?:inf\.?|gerundio|tiempo)\)?/g, "").replace(/\s*\((?:hay|de colores)\)/g, "");
    t = t.replace(/[〜～~]/g, "").replace(/\s+\/\s+/g, ", ").replace(/[()（）]/g, " ").replace(/\p{Extended_Pictographic}|\ufe0f|\u200d|[\u{1f1e6}-\u{1f1ff}]/gu, "").replace(/\s+/g, " ").trim();
    return /[\p{L}\p{N}]/u.test(t) ? t : String(text);
  }
  let speakToken = null;
  function deviceSpeak(text, opts, btn) {
    if (!synth) return Promise.resolve();
    return new Promise((resolve) => {
      const u = new SpeechSynthesisUtterance(sayable(text, opts.lang));
      u.lang = opts.lang || LG.tts;
      // 다른 언어(인사말 등)나 지역 변형(de-AT)은 그 언어의 기기 음성을 고른다
      const L = (opts.lang || "").toLowerCase(), norm = (x) => (x.lang || "").toLowerCase().replace("_", "-");
      const all = synth.getVoices();
      const exact = L && L !== LG.tts.toLowerCase() ? all.find((x) => norm(x) === L) : null;
      const same = L && !L.startsWith(LG.code) ? all.find((x) => norm(x).startsWith(L.slice(0, 2))) : null;
      const v = exact || same || (L && !L.startsWith(LG.code) ? null : pickVoice());
      if (v) u.voice = v;
      u.rate = opts.rate || rate;
      u.volume = elVolume();
      const done = () => { if (btn) btn.classList.remove("playing"); resolve(); };
      u.onend = done;
      u.onerror = done;
      // 아이폰 등: cancel() 바로 뒤의 speak()는 무시될 때가 있어요 → 아주 잠깐 쉬고 말하기
      setTimeout(() => { try { if (synth.paused) synth.resume(); synth.speak(u); } catch (e) { done(); } }, 60);
    });
  }

  /* ---------- 음성 인식 ---------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const sttSupported = !!SR;
  let active = null;

  function listen({ onInterim } = {}) {
    return new Promise((resolve, reject) => {
      if (!SR) return reject(new Error("unsupported"));
      if (active) { try { active.abort(); } catch (e) {} }
      stopAll();
      // 아이폰: 재생용 세션(playback)이면 마이크가 막혀요 → 듣는 동안은 '녹음+재생' 세션으로
      clearTimeout(releaseT);
      if (silentEl) silentEl.pause();
      try { if (navigator.audioSession) navigator.audioSession.type = "play-and-record"; } catch (e) {}
      const restore = () => { try { if (navigator.audioSession) navigator.audioSession.type = mix ? "ambient" : "auto"; } catch (e) {} };
      const rec = new SR();
      active = rec;
      rec.lang = LG.tts;
      rec.interimResults = true;
      rec.maxAlternatives = 3;
      // 말하다 잠깐 멈춰도 끊기지 않게: 계속 듣다가 1.8초 조용하면 끝 (최대 20초)
      rec.continuous = true;
      let finalText = "", interimText = "";
      let alts = [];
      let quietT = null;
      const maxT = setTimeout(() => { try { rec.stop(); } catch (e) {} }, 20000);
      const armQuiet = () => { clearTimeout(quietT); quietT = setTimeout(() => { try { rec.stop(); } catch (e) {} }, 1800); };
      rec.onresult = (e) => {
        let interim = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const r = e.results[i];
          if (r.isFinal) {
            finalText += (finalText && !/[\u3040-\u30ff\u3400-\u9fff]/.test(r[0].transcript) ? " " : "") + r[0].transcript.trim();
            alts = Array.from(r).map((a) => a.transcript);
          } else interim += r[0].transcript;
        }
        interimText = interim;
        if (onInterim) onInterim((finalText + " " + interim).trim());
        armQuiet();
      };
      const finish = () => { clearTimeout(quietT); clearTimeout(maxT); active = null; setTimeout(restore, 300); };
      rec.onerror = (e) => {
        finish();
        // 이미 들린 말이 있으면 오류 대신 그걸 돌려줘요
        const t = (finalText || interimText).trim();
        if (t && e.error !== "not-allowed") resolve({ text: t, alts });
        else reject(new Error(e.error || "error"));
      };
      rec.onend = () => { finish(); resolve({ text: (finalText || interimText).trim(), alts }); };
      try { rec.start(); } catch (e) { finish(); reject(e); }
    });
  }
  function stopListening() { if (active) { try { active.stop(); } catch (e) {} } }

  /* ---------- 텍스트 비교 ---------- */
  // keep: 악센트(é ç ñ …)를 지우지 않고 견줄 때
  function normalize(s, keep) {
    return String(s || "")
      .toLowerCase().normalize("NFC")
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/œ/g, "oe")
      .normalize(keep ? "NFC" : "NFD").replace(keep ? /[\u02bc\u200c]/g : /[\u0300-\u036f\u02bc\u200c]/g, "").replace(keep ? /(?!)/g : /ł/g, "l").replace(/[\u064b-\u0652\u0670\u0640]/g, "") // 아랍어 모음 부호는 안 써도 돼요
      .replace(/[\u055a-\u055c\u055e]/g, "").replace(/[\u055d\u0589=]/g, " ") // 아르메니아 문장 부호, 아이누어 =
      .replace(/[\u0f0b-\u0f14]/g, " ") // 티베트 글자: 소리마디 점과 문장 끝 줄
      .replace(/[.,!?;:"'„“”‚‘’«»()\-–—…¿¡؟،؛।·，。！？、：；（）《》〈〉·「」『』【】・]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  // 중국어·일본어는 띄어쓰기가 없어서 글자 단위로 비교해요
  const CJK = /[぀-ヿ㐀-鿿฀-๿]/;
  const CJK_TOKENS = /[぀-ヿ㐀-鿿฀-๿]|[^\s぀-ヿ㐀-鿿฀-๿]+/g;
  function words(s) {
    const n = normalize(s);
    if (CJK.test(n)) return n.match(CJK_TOKENS) || [];
    return n.split(" ").filter(Boolean);
  }

  function lcsTable(a, b) {
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--)
      for (let j = n - 1; j >= 0; j--)
        dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    return dp;
  }
  // 0~1 유사도 (단어 단위)
  function similarity(said, target) {
    const r = window.FUN_READ && FUN_READ[target]; // 읽는 법으로 써도 정답
    return r ? Math.max(simOf(said, target), simOf(said, r)) : simOf(said, target);
  }
  function simOf(said, target) {
    const a = words(said), b = words(target);
    if (!a.length || !b.length) return 0;
    const l = lcsTable(a, b)[0][0];
    return (2 * l) / (a.length + b.length);
  }
  // 여러 정답 후보 중 가장 비슷한 것
  function bestMatch(said, answers) {
    let best = { score: 0, answer: answers[0] };
    for (const ans of answers) {
      const s = similarity(said, ans);
      if (s > best.score) best = { score: s, answer: ans };
    }
    return best;
  }
  // 목표 문장의 각 단어가 맞았는지 표시
  function diffTarget(said, target) {
    const rd = window.FUN_READ && FUN_READ[target];
    if (rd && /[a-z]/i.test(said)) target = rd; // 읽는 법으로 쓴 답은 읽는 법과 견줘요
    if (/[\u0e00-\u0e7f]/.test(target)) { // 태국어: 낱말 단위로 들어 있는지
      const has = normalize(said).replace(/\s/g, "");
      const ws = window.Intl && Intl.Segmenter ? [...new Intl.Segmenter("th", { granularity: "word" }).segment(target)].map((x) => x.segment) : target.split(/\s+/);
      return ws.filter((w) => w.trim()).map((w) => ({ w, ok: has.includes(normalize(w).replace(/\s/g, "")) }));
    }
    const raw = /[\u0f40-\u0fbc]/.test(target) ? String(target).split(/(?<=[\u0f0b\u0f0d])\s*/).filter(Boolean) : CJK.test(target) ? String(target).match(/[぀-ヿ㐀-鿿][，。！？、：；」』）]?|[^\s぀-ヿ㐀-鿿]+/g) || [] : String(target).split(/\s+/).filter(Boolean);
    const tw = raw.map((w) => normalize(w));
    // puis-je, j'ai 처럼 붙여 쓰는 말은 정답과 똑같이 띄어쓰기로만 나눠요
    const sw = CJK.test(target) || /[\u0f40-\u0fbc]/.test(target) ? words(said) : String(said).split(/\s+/).map((w) => normalize(w)).filter(Boolean);
    const dp = lcsTable(tw, sw);
    const ok = new Array(tw.length).fill(false);
    let i = 0, j = 0;
    while (i < tw.length && j < sw.length) {
      if (tw[i] === sw[j]) { ok[i] = true; i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
      else j++;
    }
    return raw.map((w, k) => ({ w, ok: ok[k] || !tw[k] }));
  }

  return {
    speak,
    // 효과음(Web Audio)도 아이폰 무음 모드에서 들리게: 잠깐 'playback' 세션을 잡았다 놓아요
    hold() { holdSession(); releaseSession(); },
    hashText,
    get fishKey() { return fishKey(); },
    setFishKey(k) { k ? localStorage.setItem("deutsch-app-fish-key", k.trim()) : localStorage.removeItem("deutsch-app-fish-key"); },
    get recordedCount() { return recorded.size; },
    get useRecorded() { return useRecorded; },
    setUseRecorded(on) { useRecorded = !!on; localStorage.setItem("deutsch-app-recorded", on ? "on" : "off"); },
    get ttsSupported() { return !!synth; },
    sttSupported,
    listen,
    stopListening,
    stop: stopAll,
    getBoost,
    getLevel,
    setLevel,
    // 효과음(축하 소리·게임)도 같은 단계로
    fxGain: () => Math.min(2.2, getBoost() * 0.7),
    _test: { buildOut, stretch, sayable },
    isIOS,
    get mix() { return mix; },
    setMix(on) { mix = !!on; localStorage.setItem("deutsch-app-mix2", on ? "on" : "off"); stopAll(); applySession(); },
    can,
    get mute() { return !!LG.mute; },
    normalize,
    similarity,
    bestMatch,
    diffTarget,
    voices: () => [...voices].sort((a, b) => voiceScore(b) - voiceScore(a)),
    voiceScore,
    best: () => pickVoice(),
    setRate(r) { rate = r; },
    setVoice(n) { voiceName = n; },
  };
})();
