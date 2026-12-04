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
    if (synth) synth.cancel();
    if (audioEl) { audioEl.pause(); audioEl = null; }
    if (currentBtn) currentBtn.classList.remove("playing");
  }
  function speak(text, opts = {}) {
    stopAll();
    const btn = opts.btn || null;
    const h = hashText(text);
    if (useRecorded && recorded.has(h)) {
      return new Promise((resolve) => {
        const a = new Audio("audio/de/" + h + ".mp3");
        audioEl = a;
        a.playbackRate = Math.min(1.3, Math.max(0.6, (opts.rate || rate) / 0.9));
        currentBtn = btn;
        if (btn) btn.classList.add("playing");
        const done = () => { if (btn) btn.classList.remove("playing"); if (audioEl === a) audioEl = null; resolve(); };
        a.onended = done;
        a.onpause = done;
        a.onerror = () => { done(); };
        a.play().catch(done);
      });
    }
    if (!synth) return Promise.resolve();
    return new Promise((resolve) => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "de-DE";
      const v = pickVoice();
      if (v) u.voice = v;
      u.rate = opts.rate || rate;
      currentBtn = btn;
      if (btn) btn.classList.add("playing");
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
    get recordedCount() { return recorded.size; },
    get useRecorded() { return useRecorded; },
    setUseRecorded(on) { useRecorded = !!on; localStorage.setItem("deutsch-app-recorded", on ? "on" : "off"); },
    get ttsSupported() { return !!synth; },
    sttSupported,
    listen,
    stopListening,
    normalize,
    similarity,
    bestMatch,
    diffTarget,
    voices: () => voices,
    setRate(r) { rate = r; },
    setVoice(n) { voiceName = n; },
  };
})();
