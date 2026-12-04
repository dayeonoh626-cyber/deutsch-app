/* 듣기(TTS) · 말하기(음성 인식) · 답안 비교 도구 */
window.Speech = (function () {
  const synth = window.speechSynthesis;
  let voices = [];
  let rate = 0.9;
  let voiceName = "";

  function loadVoices() {
    if (!synth) return;
    voices = synth.getVoices().filter((v) => /^de(-|_|$)/i.test(v.lang));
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
    // 자연스러운 음성 우선
    const prefs = [/natural/i, /online/i, /google/i, /anna|petra|katja|helena|conrad|markus/i];
    for (const p of prefs) {
      const v = voices.find((x) => p.test(x.name) && /de-DE/i.test(x.lang));
      if (v) return v;
    }
    return voices.find((x) => /de-DE/i.test(x.lang)) || voices[0] || null;
  }

  /* ---------- 미리 만든 자연스러운 음성 (Fish Audio) ----------
     tools/fish_tts.mjs 로 만든 audio/de/<해시>.mp3 가 있으면 그걸 틀고, 없으면 브라우저 음성으로 읽어요. */
  let recorded = new Set();
  let useRecorded = localStorage.getItem("deutsch-app-recorded") !== "off";
  fetch("audio/manifest.json").then((r) => (r.ok ? r.json() : [])).then((list) => { recorded = new Set(list); }).catch(() => {});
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
  let audioEl = null;

  let currentBtn = null;
  function stopAll() {
    speakToken = null;
    if (synth) synth.cancel();
    if (audioEl) { audioEl.pause(); audioEl = null; }
    if (curSrc) { const n = curSrc; curSrc = null; try { n.stop(); } catch (e) {} }
    if (currentBtn) currentBtn.classList.remove("playing");
  }
  /* 미리 만든 파일이 없는 문장(AI 채팅 답변 등)은 Fish Audio 무료 모델로 바로 만들어요.
     키는 이 기기(localStorage)에만 저장돼요. 만든 음성은 기기에 캐시해서 다시 요청하지 않아요. */
  const FISH_VOICE = "2f5ba840381340698c38b9ad0e34803d"; // 5.28达人 (de)
  const fishKey = () => localStorage.getItem("deutsch-app-fish-key") || "";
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
        body: JSON.stringify({ text, reference_id: FISH_VOICE, format: "mp3", mp3_bitrate: 64, latency: "balanced", language: "de" }),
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
  try { if (navigator.audioSession) navigator.audioSession.type = "ambient"; } catch (e) {}
  const AC = window.AudioContext || window.webkitAudioContext;
  let actx = null, curSrc = null;
  const bufCache = new Map();
  /* 앱 소리 크기: 유튜브와 같이 틀어도 묻히지 않게 기본으로 살짝 키우고(1.5배),
     컴프레서로 찢어지지 않게 눌러 줘요 → 유튜브보다 아주 살짝 작게 들리는 정도. 설정에서 바꿀 수 있어요. */
  let gainNode = null;
  const getBoost = () => { const v = parseFloat(localStorage.getItem("deutsch-app-boost")); return isNaN(v) ? 1.5 : v; };
  function outNode() {
    if (!gainNode) {
      const comp = actx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.knee.value = 10; comp.ratio.value = 6; comp.attack.value = 0.003; comp.release.value = 0.2;
      gainNode = actx.createGain();
      gainNode.connect(comp); comp.connect(actx.destination);
    }
    gainNode.gain.value = getBoost();
    return gainNode;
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
    const r = (opts.rate || rate) / 0.9;
    // 천천히(🐢) 듣기는 음 높이가 변하지 않게 <audio>로, 보통 속도는 Web Audio로
    if (!AC || Math.abs(r - 1) > 0.08) return playEl(src, opts, btn);
    return new Promise(async (resolve) => {
      const token = speakToken = {};
      const done = () => { if (btn) btn.classList.remove("playing"); resolve(); };
      try {
        actx = actx || new AC();
        if (actx.state !== "running") await actx.resume();
        const buf = await getBuf(src);
        if (token !== speakToken) return done();
        const node = actx.createBufferSource();
        node.buffer = buf;
        node.connect(outNode());
        node.onended = () => { if (curSrc === node) curSrc = null; done(); };
        curSrc = node;
        node.start();
      } catch (e) { if (token === speakToken) playEl(src, opts, btn).then(resolve); else done(); }
    });
  }
  function playEl(src, opts, btn) {
    return new Promise((resolve) => {
      const a = new Audio(src);
      audioEl = a;
      a.playbackRate = Math.min(1.3, Math.max(0.6, (opts.rate || rate) / 0.9));
      const done = () => { if (btn) btn.classList.remove("playing"); if (audioEl === a) audioEl = null; resolve(); };
      a.onended = done;
      a.onpause = done;
      a.onerror = done;
      a.play().catch(done);
    });
  }
  function speak(text, opts = {}) {
    stopAll();
    const btn = opts.btn || null;
    currentBtn = btn;
    if (btn) btn.classList.add("playing");
    const h = hashText(text);
    if (useRecorded && recorded.has(h)) return playUrl("audio/de/" + h + ".mp3", opts, btn);
    if (useRecorded && fishKey()) {
      const token = (speakToken = {});
      return fishUrl(text)
        .then((url) => (token === speakToken ? playUrl(url, opts, btn) : null))
        .catch(() => (token === speakToken ? deviceSpeak(text, opts, btn) : null));
    }
    return deviceSpeak(text, opts, btn);
  }
  let speakToken = null;
  function deviceSpeak(text, opts, btn) {
    if (!synth) return Promise.resolve();
    return new Promise((resolve) => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = opts.lang || "de-DE";
      // 독일어 외 언어(fr, zh, ja …)나 지역 독일어(de-AT)는 그 언어의 기기 음성을 고른다
      const L = (opts.lang || "").toLowerCase(), norm = (x) => (x.lang || "").toLowerCase().replace("_", "-");
      const exact = L && L !== "de-de" ? voices.find((x) => norm(x) === L) : null;
      const same = L && !L.startsWith("de") ? voices.find((x) => norm(x).startsWith(L.slice(0, 2))) : null;
      const v = exact || same || (L && !L.startsWith("de") ? null : pickVoice());
      if (v) u.voice = v;
      u.rate = opts.rate || rate;
      const done = () => { if (btn) btn.classList.remove("playing"); resolve(); };
      u.onend = done;
      u.onerror = done;
      synth.speak(u);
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
      const rec = new SR();
      active = rec;
      rec.lang = "de-DE";
      rec.interimResults = true;
      rec.maxAlternatives = 3;
      rec.continuous = false;
      let finalText = "";
      let alts = [];
      rec.onresult = (e) => {
        let interim = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const r = e.results[i];
          if (r.isFinal) {
            finalText += r[0].transcript;
            alts = Array.from(r).map((a) => a.transcript);
          } else interim += r[0].transcript;
        }
        if (onInterim) onInterim(finalText + interim);
      };
      rec.onerror = (e) => { active = null; reject(new Error(e.error || "error")); };
      rec.onend = () => { active = null; resolve({ text: finalText.trim(), alts }); };
      try { rec.start(); } catch (e) { reject(e); }
    });
  }
  function stopListening() { if (active) { try { active.stop(); } catch (e) {} } }

  /* ---------- 텍스트 비교 ---------- */
  function normalize(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .replace(/[.,!?;:"'„“”‚‘’«»()\-–—…¿¡]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  function words(s) { return normalize(s).split(" ").filter(Boolean); }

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
    const raw = String(target).split(/\s+/).filter(Boolean);
    const tw = raw.map((w) => normalize(w));
    const sw = words(said);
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
    setBoost: (v) => localStorage.setItem("deutsch-app-boost", String(v)),
    normalize,
    similarity,
    bestMatch,
    diffTarget,
    voices: () => voices,
    setRate(r) { rate = r; },
    setVoice(n) { voiceName = n; },
  };
})();
