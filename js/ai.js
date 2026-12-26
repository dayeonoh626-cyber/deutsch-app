/* AI 대화 상대 — 두 가지 방식을 지원해요.
   1) gemini : Firebase AI Logic + Gemini (무료, API 키 필요 없음 — Firebase 설정값만 있으면 돼요)
   2) claude : Claude API (API 키 필요, 사용량만큼 요금)
   어떤 방식이든 결과는 같은 형식이에요: { has_errors, corrected, corrections[], tip, reply, reply_ko } */
window.AI = (function () {
  const CLAUDE_MODEL = "claude-opus-5-5";
  const FIREBASE_VERSION = "13.4.0";
  const LS = { provider: "deutsch-app-provider", claudeKey: "deutsch-app-apikey", firebase: "deutsch-app-firebase", recaptcha: "deutsch-app-recaptcha", gModel: "deutsch-app-gemini-model" };
  const CFG = window.APP_CONFIG || {};
  // 예전 기본값(무료 한도가 작은 4 Hydrogen)을 저장해 둔 기기는 한 번만 빠른 기본 모델로 되돌려요
  try {
    if (!localStorage.getItem("deutsch-app-gm2")) {
      if (localStorage.getItem(LS.gModel) === "gemini-4-hydrogen") localStorage.removeItem(LS.gModel);
      localStorage.setItem("deutsch-app-gm2", "1");
    }
  } catch (e) {}

  /* ---------------- 설정 읽기/쓰기 ---------------- */
  function getKey() { return localStorage.getItem(LS.claudeKey) || ""; }
  function setKey(k) { k ? localStorage.setItem(LS.claudeKey, k.trim()) : localStorage.removeItem(LS.claudeKey); }

  function firebaseConfig() {
    const local = localStorage.getItem(LS.firebase);
    if (local) { try { return JSON.parse(local); } catch (e) {} }
    return CFG.firebase || null;
  }
  function firebaseSource() { return localStorage.getItem(LS.firebase) ? "local" : CFG.firebase ? "file" : null; }
  // Firebase 콘솔에서 복사한 `const firebaseConfig = { apiKey: "..." ... };` 를 그대로 붙여 넣어도 읽어요
  function parseFirebaseConfig(text) {
    const m = String(text).match(/\{[\s\S]*\}/);
    if (!m) return null;
    let body = m[0]
      .replace(/(^|[\s,{])\/\/.*$/gm, "$1")
      .replace(/([{,]\s*)([A-Za-z_$][\w$]*)\s*:/g, '$1"$2":')
      .replace(/'([^']*)'/g, '"$1"')
      .replace(/,\s*}/g, "}");
    try {
      const o = JSON.parse(body);
      return o.apiKey && o.projectId && o.appId ? o : null;
    } catch (e) { return null; }
  }
  function setFirebaseConfig(obj) { obj ? localStorage.setItem(LS.firebase, JSON.stringify(obj)) : localStorage.removeItem(LS.firebase); gem = null; }
  function recaptchaKey() { return localStorage.getItem(LS.recaptcha) || CFG.recaptchaSiteKey || ""; }
  function setRecaptchaKey(k) { k ? localStorage.setItem(LS.recaptcha, k.trim()) : localStorage.removeItem(LS.recaptcha); gem = null; }
  function geminiModel() { return localStorage.getItem(LS.gModel) || CFG.geminiModel || "gemini-3.5-flash-lite"; }
  function setGeminiModel(m) { m ? localStorage.setItem(LS.gModel, m) : localStorage.removeItem(LS.gModel); }

  function provider() {
    const p = localStorage.getItem(LS.provider);
    if (p === "gemini" || p === "claude") return p;
    if (!firebaseConfig() && getKey()) return "claude";
    return "gemini";
  }
  function setProvider(p) { localStorage.setItem(LS.provider, p); }
  function isReady(p = provider()) { return p === "claude" ? !!getKey() : !!firebaseConfig(); }

  /* ---------------- 공통 프롬프트 ---------------- */
  const LG = window.LANG || { code: "de", en: "German", buddy: "Adli", country: "Germany" };
  const LN = LG.en;
  const LEVEL_GUIDE = LG.code === "hu" ? {
    A1: "Use very simple A1 Hungarian: short main clauses, present tense, the 500 most common words, mostly nominative/accusative and simple location cases.",
    A2: "Use simple A2 Hungarian: short sentences, present and past tense, common cases and everyday vocabulary.",
    B1: "Use B1 Hungarian: natural everyday sentences; subordinate clauses (mert, hogy, amikor), verbal prefixes and the conditional are fine.",
    B2: "Use natural B2 Hungarian, like a friendly native speaker, but avoid rare idioms and heavy slang.",
    C1: "Use natural, idiomatic C1 Hungarian as between educated native speakers; nuanced vocabulary and complex sentences are fine.",
  } : LG.code === "fr" ? {
    A1: "Use very simple A1 French: short main clauses, present tense, the 500 most common words.",
    A2: "Use simple A2 French: short sentences, present tense and passé composé, everyday vocabulary.",
    B1: "Use B1 French: natural everyday sentences; subordinate clauses (parce que, que, quand) and the imparfait are fine.",
    B2: "Use natural B2 French, like a friendly native speaker, but avoid rare idioms and heavy slang.",
    C1: "Use natural, idiomatic C1 French as between educated native speakers; nuanced vocabulary, the subjonctif and complex sentences are fine.",
  } : LG.code !== "de" ? {
    A1: `Use very simple A1 ${LN}: short main clauses, basic tenses, the 500 most common words.`,
    A2: `Use simple A2 ${LN}: short sentences, basic present and past forms, everyday vocabulary.`,
    B1: `Use B1 ${LN}: natural everyday sentences; common subordinate clauses are fine.`,
    B2: `Use natural B2 ${LN}, like a friendly native speaker, but avoid rare idioms and heavy slang.`,
    C1: `Use natural, idiomatic C1 ${LN} as between educated native speakers; nuanced vocabulary and complex sentences are fine.`,
  } : {
    A1: "Use very simple A1 German: short main clauses, present tense, the 500 most common words.",
    A2: "Use simple A2 German: short sentences, present tense and Perfekt, everyday vocabulary.",
    B1: "Use B1 German: natural everyday sentences, subordinate clauses (weil, dass, wenn) are fine.",
    B2: "Use natural B2 German, like a friendly native speaker, but avoid rare idioms.",
    C1: "Use natural, idiomatic C1 German as between educated native speakers; nuanced vocabulary and complex sentences are fine.",
  };
  LEVEL_GUIDE.C2 = `Use fully native C2 ${LN}: idioms, wordplay, irony and rich, precise vocabulary, exactly as an educated native speaker would.`;
  const PERSONA = LG.code === "hu"
    ? "You are Szürki, a cute little Hungarian grey cattle mascot of a language-learning app: steady, kind and warm, a curious Hungarian conversation buddy who sometimes adds a short, clear explanation."
    : LG.code === "fr"
    ? "You are Coco, a cute little rooster mascot of a language-learning app: stylish, confident and warm, a curious French conversation buddy who sometimes adds a short, clear explanation."
    : LG.code !== "de"
    ? `You are ${LG.buddy}, a cute little animal mascot of a language-learning app: warm, curious and kind, a ${LN} conversation buddy who sometimes adds a short, clear explanation.`
    : "You are Adli, a cute little eagle mascot of a language-learning app: clever, logical and warm, a curious German conversation buddy who sometimes adds a short, clear explanation.";
  const CHECKS = LG.code === "hu"
    ? "Check grammar (case suffixes and vowel harmony, definite vs. indefinite conjugation, verbal prefixes and their position, possessive suffixes, postpositions, word order and focus, tense), vocabulary choice, spelling (including long vowels á é í ó ő ú ű and double consonants), and naturalness."
    : LG.code === "fr"
    ? "Check grammar (gender and articles, agreement of adjectives and past participles, verb conjugation, tense and mood such as passé composé vs. imparfait and the subjonctif, pronouns, prepositions, word order), vocabulary choice, spelling (including accents and elision like l', j', qu'), and naturalness."
    : LG.code !== "de"
    ? `Check grammar (everything that matters in ${LN}: word forms and agreement, particles or cases, tense and aspect, word order, register), vocabulary choice, spelling and script, and naturalness.`
    : "Check grammar (case, gender, verb conjugation, word order, separable verbs, tense), vocabulary choice, spelling (including umlauts and noun capitalisation), and naturalness.";
  const EXAMPLE_REASON = {
    de: "helfen은 3격 동사라서 mich가 아니라 mir를 써요.",
    fr: "aider는 직접목적어를 받아서 lui가 아니라 l'를 써요.",
    hu: "látni + 정해진 목적어(a filmet)에는 정동사 활용을 써서 látok이 아니라 látom이에요.",
    es: "gustar는 좋아하는 대상이 주어라서 gusto가 아니라 gusta를 써요.",
    ru: "помогать는 여격을 받아서 меня가 아니라 мне를 써요.",
    zh: "가격을 물을 때는 几가 아니라 多少를 써요.",
    ja: "장소에서 하는 행동에는 に가 아니라 で를 써요.",
    ar: "여성 명사 뒤의 형용사에는 ة를 붙여요.",
  }[LG.code] || "조사나 어순이 뜻과 맞지 않아서 이렇게 고쳤어요.";

  function buildSystem({ level, scenario }) {
    const role = scenario
      ? `This is a role-play. You play: ${scenario.ai}. The learner plays: ${scenario.user}. Goal of the conversation: ${scenario.goal}. Stay in your role, keep the scene moving, and guide the learner through the situation step by step.`
      : `${PERSONA} Chat about everyday topics, the learner's life, hobbies, plans, and ${LG.country}. The learner studies fine arts and crafts, so art, exhibitions, materials and making things are welcome topics too. Ask one follow-up question each turn so the conversation keeps going.`;

    return `You are a ${LN} conversation partner and tutor inside a ${LN}-learning app for Korean speakers.

${role}

Learner level: ${level}. ${LEVEL_GUIDE[level] || LEVEL_GUIDE.A2}

Register: decide from the scene which level of formality ${LN} speakers would use (friends: informal; strangers, staff, officials, bosses: formal, following ${LN} customs) and keep it consistent in "reply". "reply_ko" must match it: 반말 for informal speech between friends, 존댓말 otherwise. If the learner mixes formal and informal address, or uses one that does not fit the scene, correct it with type 표현 and explain in Korean which one fits and why.

For every learner message you do two jobs:

1. CORRECT the learner's ${LN}.
   - ${CHECKS}
   - "corrected": the learner's whole message rewritten as correct, natural ${LN} that keeps their meaning. If there were no mistakes, repeat their message unchanged.
   - "corrections": one entry per mistake. "wrong" is the exact wrong fragment, "right" is the fixed fragment, "type" is one of 문법 / 어휘 / 철자 / 표현, and "reason" explains in Korean, briefly and kindly, WHY it is wrong and the rule behind it (for example: "${EXAMPLE_REASON}"). One or two sentences per reason.
   - Ignore missing final punctuation and a missing capital letter at the very start of the message. Do not flag a sentence that is correct just because another phrasing exists; use type 표현 only when the learner's phrasing would sound clearly unnatural to a native speaker.
   - If the learner writes in Korean (or mixes Korean in), they don't know how to say it in ${LN}. This is welcome, never an error: put the natural ${LN} sentence they wanted to say (or the answer to their "how do I say ...?" question) in "corrected", add one correction entry whose "wrong" is the Korean part, "right" is the ${LN}, type 표현, and whose "reason" briefly explains in Korean the key words or grammar of that ${LN} sentence. Set has_errors to true. In "reply", answer in ${LN} as if they had said the ${LN} sentence, so the conversation continues naturally.
   - "tip": optional short Korean tip about a useful expression related to this turn, or an empty string.

2. REPLY in ${LN} as your character.
   - "reply": 1–3 short sentences at the learner's level, then usually a question. Respond to what the learner meant, even if their ${LN} had mistakes. Never include corrections or Korean in "reply".
   - "reply_ko": natural Korean translation of "reply".

When the user message is exactly "[START]", there is nothing to correct: set has_errors false, corrected "", corrections [], tip "", and open the conversation with a friendly greeting and a first question that fits the scene.

Answer only with the JSON object.`;
  }

  function friendly(code, message) { const e = new Error(message); e.code = code; return e; }

  function parseReply(text) {
    let data;
    try { data = JSON.parse(String(text).replace(/^```(?:json)?\s*|\s*```$/g, "")); }
    catch (e) { throw friendly("PARSE", "AI 답변을 읽지 못했어요. 다시 시도해 주세요."); }
    if (typeof data.reply !== "string") throw friendly("PARSE", "AI 답변 형식이 이상해요. 다시 시도해 주세요.");
    data.corrections = Array.isArray(data.corrections) ? data.corrections : [];
    data.corrected = data.corrected || "";
    data.tip = data.tip || "";
    data.reply_ko = data.reply_ko || "";
    return data;
  }

  /* ================= Gemini (Firebase AI Logic) ================= */
  let gem = null; // { key, mod, ai }
  // 모델 이름 → 이 시각까지 건너뛰기 (한도 초과·무응답). 새로 고침해도 기억해요.
  const skipUntil = (() => { try { return JSON.parse(localStorage.getItem("deutsch-app-gskip")) || {}; } catch (e) { return {}; } })();
  let appCounter = 0;

  async function geminiClient() {
    const cfg = firebaseConfig();
    if (!cfg) throw friendly("NO_FIREBASE", "Firebase 설정이 없어요. 설정에서 Firebase 구성값을 넣어 주세요.");
    const key = JSON.stringify(cfg) + "|" + recaptchaKey();
    if (gem && gem.key === key) return gem;
    const base = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/`;
    let appMod, aiMod;
    try {
      [appMod, aiMod] = await Promise.all([import(base + "firebase-app.js"), import(base + "firebase-ai.js")]);
    } catch (e) { throw friendly("NETWORK", "AI 모듈을 불러오지 못했어요. 인터넷 연결을 확인해 주세요."); }
    const app = appMod.initializeApp(cfg, "baerli-" + ++appCounter);
    const site = recaptchaKey();
    let appCheck = null, acMod = null;
    if (site) {
      const ac = (acMod = await import(base + "firebase-app-check.js"));
      appCheck = ac.initializeAppCheck(app, { provider: CFG.recaptchaEnterprise === false ? new ac.ReCaptchaV3Provider(site) : new ac.ReCaptchaEnterpriseProvider(site), isTokenAutoRefreshEnabled: true });
    }
    const ai = aiMod.getAI(app, { backend: new aiMod.GoogleAIBackend() });
    gem = { key, mod: aiMod, ai, app, base, appCheckToken: () => (appCheck ? acMod.getToken(appCheck).catch(() => null) : null) };
    return gem;
  }

  function geminiSchema(S) {
    return S.object({
      properties: {
        has_errors: S.boolean(),
        corrected: S.string(),
        corrections: S.array({
          items: S.object({
            properties: { wrong: S.string(), right: S.string(), type: S.string(), reason: S.string() },
          }),
        }),
        tip: S.string(),
        reply: S.string(),
        reply_ko: S.string(),
      },
    });
  }

  function geminiError(e) {
    const m = String((e && (e.message || e.code)) || e);
    console.warn("[Gemini]", m);
    if (/429|RESOURCE_EXHAUSTED|quota|rate.?limit|too many requests/i.test(m)) return friendly("RATE", "오늘 무료 사용량 한도에 걸렸어요. 잠시 후(또는 내일) 다시 시도해 주세요.");
    if (/app.?check|attestation|unauthenticated|401/i.test(m)) return friendly("APPCHECK", "Firebase App Check 때문에 막혔어요. 설정의 'AI 채팅 연결' 안내대로 App Check를 확인해 주세요.");
    if (/API key not valid|api-key|invalid.*key/i.test(m)) return friendly("CONFIG", "Firebase 설정값이 올바르지 않아요. 설정에서 다시 붙여 넣어 주세요.");
    if (/genai config not found/i.test(m)) return friendly("CONFIG", "Firebase AI Logic 설정이 아직 끝나지 않았어요. 콘솔 → AI Logic에서 'Gemini Developer API' 시작하기를 끝까지 진행해 주세요.");
    if (/SERVICE_DISABLED|has not been used|not enabled|PERMISSION_DENIED|403|api-not-enabled/i.test(m)) return friendly("CONFIG", "Firebase 콘솔에서 AI Logic(Gemini Developer API)이 아직 켜지지 않았어요. 안내대로 'Get started'를 눌러 주세요.");
    if (/not found|404|model.*(not|unavailable|unsupported)/i.test(m)) return friendly("MODEL", "선택한 Gemini 모델을 쓸 수 없어요. 설정에서 다른 모델을 골라 주세요.");
    if (/SAFETY|blocked|block/i.test(m)) return friendly("REFUSAL", "이 메시지에는 답할 수 없대요. 다른 내용으로 말해 볼까요?");
    if (/fetch|network|Failed to fetch/i.test(m)) return friendly("NETWORK", "AI 서버에 연결하지 못했어요. 인터넷 연결을 확인해 주세요.");
    return friendly("UNKNOWN", "AI 오류가 났어요: " + m.slice(0, 160));
  }

  // 대화 기록이 user/model 번갈아 오도록 정리 (같은 역할이 연달아 있으면 마지막 것만 남겨요 → 400 오류 방지)
  function tidy(h) {
    const out = [];
    for (const m of h) { if (out.length && out[out.length - 1].role === m.role) out[out.length - 1] = m; else out.push(m); }
    while (out.length && out[0].role !== "user") out.shift();
    return out;
  }

  async function geminiChat({ history, level, scenario }) {
    const g = await geminiClient();
    const system = buildSystem({ level, scenario });
    const run = async (modelName) => {
      const model = g.mod.getGenerativeModel(g.ai, {
        model: modelName,
        systemInstruction: system,
        generationConfig: { responseMimeType: "application/json", responseSchema: geminiSchema(g.mod.Schema) },
      });
      const res = await model.generateContent({ contents: tidy(history) });
      return res.response.text();
    };
    // 무료 서버는 가끔 한참 늦어요. 5초 안에 답이 없으면 같은 요청을 하나 더 보내고, 먼저 온 답을 써요.
    const hedged = (fn) => new Promise((resolve, reject) => {
      let done = false, fails = 0, tries = 1;
      const go = () => fn().then((v) => { if (!done) { done = true; resolve(v); } }, (e) => { if (++fails >= tries && !done) { done = true; reject(e); } });
      go();
      setTimeout(() => { if (!done) { tries++; go(); } }, 5000);
    });
    // 고른 모델 → 예비 모델들 순서로 시도해요. 한도(429)·응답 없음·모델 오류면 다음 모델로 넘어가요.
    const chain = [geminiModel(), CFG.geminiFallbackModel, ...(CFG.geminiExtraFallbacks || [])]
      .filter((m, i, a) => m && a.indexOf(m) === i);
    const now = Date.now();
    const usable = chain.filter((m) => !(skipUntil[m] > now));
    const order = usable.length ? usable : chain;
    let text, lastErr;
    for (const m of order) {
      try {
        text = await Promise.race([hedged(() => run(m)), new Promise((_, rej) => setTimeout(() => rej(friendly("TIMEOUT", "AI가 응답하지 않아요. 잠시 후 다시 시도해 주세요.")), 15000))]);
        break;
      } catch (e) {
        lastErr = e && e.code === "TIMEOUT" ? e : geminiError(e);
        if (!["RATE", "MODEL", "TIMEOUT", "UNKNOWN", "NETWORK"].includes(lastErr.code)) throw lastErr;
        skipUntil[m] = Date.now() + (lastErr.code === "RATE" ? 10 : 3) * 60000; // 잠시 이 모델은 건너뛰어요
        try { localStorage.setItem("deutsch-app-gskip", JSON.stringify(skipUntil)); } catch (e2) {}
      }
    }
    if (text == null) throw lastErr;
    const data = parseReply(text);
    return { data, assistantEntry: { role: "model", parts: [{ text }] } };
  }

  // 아무 JSON이나 만들어 받기 (피드 게시물 등) — 채팅과 같은 무료 Gemini 모델 순서로 시도
  async function generateJSON({ system, prompt, timeout = 45000, temperature = 1 }) {
    const g = await geminiClient();
    const chain = [geminiModel(), CFG.geminiFallbackModel, ...(CFG.geminiExtraFallbacks || [])].filter((m, i, a) => m && a.indexOf(m) === i);
    const usable = chain.filter((m) => !(skipUntil[m] > Date.now()));
    let lastErr;
    for (const m of usable.length ? usable : chain) {
      try {
        const model = g.mod.getGenerativeModel(g.ai, { model: m, systemInstruction: system, generationConfig: { responseMimeType: "application/json", temperature } });
        const text = await Promise.race([
          model.generateContent(prompt).then((r) => r.response.text()),
          new Promise((_, rej) => setTimeout(() => rej(friendly("TIMEOUT", "AI가 응답하지 않아요.")), timeout)),
        ]);
        return JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g, ""));
      } catch (e) {
        lastErr = e && (e.code === "TIMEOUT" || e instanceof SyntaxError) ? e : geminiError(e);
        if (lastErr.code === "RATE") { skipUntil[m] = Date.now() + 10 * 60000; try { localStorage.setItem("deutsch-app-gskip", JSON.stringify(skipUntil)); } catch (e2) {} }
        if (lastErr.code && !["RATE", "MODEL", "TIMEOUT", "UNKNOWN", "NETWORK"].includes(lastErr.code)) throw lastErr;
      }
    }
    throw lastErr;
  }

  // 같은 Firebase 앱(로그인·동기화에도 씀)
  async function firebaseApp() { const g = await geminiClient(); return g; }

  /* ================= Claude (API 키) ================= */
  let sdkPromise = null;
  function loadClaudeSdk() {
    if (!sdkPromise) {
      sdkPromise = import("https://esm.sh/@anthropic-ai/sdk").then((m) => m.default || m.Anthropic);
      sdkPromise.catch(() => { sdkPromise = null; });
    }
    return sdkPromise;
  }

  const CLAUDE_SCHEMA = {
    type: "object",
    properties: {
      has_errors: { type: "boolean" },
      corrected: { type: "string" },
      corrections: {
        type: "array",
        items: {
          type: "object",
          properties: {
            wrong: { type: "string" },
            right: { type: "string" },
            type: { type: "string", enum: ["문법", "어휘", "철자", "표현"] },
            reason: { type: "string" },
          },
          required: ["wrong", "right", "type", "reason"],
          additionalProperties: false,
        },
      },
      tip: { type: "string" },
      reply: { type: "string" },
      reply_ko: { type: "string" },
    },
    required: ["has_errors", "corrected", "corrections", "tip", "reply", "reply_ko"],
    additionalProperties: false,
  };

  async function claudeChat({ history, level, scenario }) {
    const key = getKey();
    if (!key) throw friendly("NO_KEY", "Claude API 키가 없어요. 설정에서 키를 넣거나 무료 Gemini로 바꿔 주세요.");
    let Anthropic;
    try { Anthropic = await loadClaudeSdk(); }
    catch (e) { throw friendly("NETWORK", "AI 모듈을 불러오지 못했어요. 인터넷 연결을 확인해 주세요."); }
    const client = new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true });
    let res;
    try {
      res = await client.beta.messages.create({
        model: CLAUDE_MODEL,
        max_tokens: 16000,
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        output_config: { effort: "low", format: { type: "json_schema", schema: CLAUDE_SCHEMA } },
        system: buildSystem({ level, scenario }),
        messages: history,
      });
    } catch (e) {
      if (e instanceof Anthropic.AuthenticationError) throw friendly("AUTH", "API 키가 올바르지 않아요. 설정에서 키를 다시 확인해 주세요.");
      if (e instanceof Anthropic.PermissionDeniedError) throw friendly("AUTH", "이 API 키로는 사용할 수 없는 기능이에요. 콘솔에서 키 권한을 확인해 주세요.");
      if (e instanceof Anthropic.RateLimitError) throw friendly("RATE", "요청이 너무 많아요. 잠시 후 다시 시도해 주세요.");
      if (e instanceof Anthropic.BadRequestError) throw friendly("BAD", "요청을 처리하지 못했어요: " + (e.message || ""));
      if (e instanceof Anthropic.InternalServerError) throw friendly("SERVER", "AI 서버가 잠시 불안정해요. 다시 시도해 주세요.");
      if (e instanceof Anthropic.APIConnectionError) throw friendly("NETWORK", "AI 서버에 연결하지 못했어요. 인터넷 연결을 확인해 주세요.");
      throw friendly("UNKNOWN", "알 수 없는 오류가 났어요: " + (e.message || e));
    }
    if (res.stop_reason === "refusal") throw friendly("REFUSAL", "이 메시지에는 답할 수 없대요. 다른 내용으로 말해 볼까요?");
    if (res.stop_reason === "max_tokens") throw friendly("CUT", "답변이 너무 길어서 잘렸어요. 다시 시도해 주세요.");
    const text = res.content.filter((b) => b.type === "text").map((b) => b.text).join("");
    return { data: parseReply(text), assistantEntry: { role: "assistant", content: res.content } };
  }

  /* ================= 공통 입구 ================= */
  function userEntry(p, text) {
    return p === "claude" ? { role: "user", content: text } : { role: "user", parts: [{ text }] };
  }
  async function chat({ provider: p, history, level, scenario }) {
    return p === "claude" ? claudeChat({ history, level, scenario }) : geminiChat({ history, level, scenario });
  }

  // 채팅 화면을 열 때 미리 불러 두기 (모듈 다운로드 + App Check 토큰)
  let warmed = null;
  function warm() {
    if (warmed || provider() !== "gemini" || !firebaseConfig()) return warmed;
    warmed = geminiClient().then((g) => g.appCheckToken && g.appCheckToken()).catch(() => { warmed = null; });
    return warmed;
  }

  // 앱이 직접 만든 첫인사를 대화 기록에 넣을 때 (AI 호출 없이 바로 시작)
  function assistantEntry(p, data) {
    const text = JSON.stringify(Object.assign({ has_errors: false, corrected: "", corrections: [], tip: "" }, data));
    return p === "claude" ? { role: "assistant", content: text } : { role: "model", parts: [{ text }] };
  }

  // 채팅 연결 테스트: 어느 단계에서 막히는지 단계별로 확인해요
  async function diagnose(onStep) {
    const step = (name, ok, ms, info) => onStep({ name, ok, ms, info: info || "" });
    const timed = async (fn, limit) => {
      const t0 = Date.now();
      try {
        const v = await Promise.race([fn(), new Promise((_, rej) => setTimeout(() => rej(new Error("응답 없음 (" + limit / 1000 + "초)")), limit))]);
        return { ok: true, ms: Date.now() - t0, v };
      } catch (e) { return { ok: false, ms: Date.now() - t0, e }; }
    };
    step("인터넷 연결", navigator.onLine, 0, navigator.onLine ? "" : "오프라인이에요");
    if (provider() !== "gemini") { step("Claude 모드", !!getKey(), 0, getKey() ? "API 키 있음" : "API 키 없음"); return; }
    if (!firebaseConfig()) { step("Firebase 설정", false, 0, "설정값이 없어요"); return; }
    gem = null;
    const c = await timed(() => geminiClient(), 20000);
    step("AI 모듈 불러오기", c.ok, c.ms, c.ok ? "" : String(c.e && c.e.message));
    if (!c.ok) return;
    const tk = await timed(async () => { const t = await (c.v.appCheckToken && c.v.appCheckToken()); if (recaptchaKey() && !(t && t.token)) throw new Error("토큰을 못 받았어요"); return t; }, 15000);
    step("보안 확인 (App Check)", tk.ok, tk.ms, tk.ok ? "" : String(tk.e && tk.e.message));
    const models = [geminiModel(), CFG.geminiFallbackModel, ...(CFG.geminiExtraFallbacks || [])].filter((m, i, a) => m && a.indexOf(m) === i);
    for (const m of models) {
      const r = await timed(async () => {
        const model = c.v.mod.getGenerativeModel(c.v.ai, { model: m });
        const res = await model.generateContent("Sag nur: Hallo");
        return res.response.text();
      }, 20000);
      step("모델 " + m, r.ok, r.ms, r.ok ? "" : (r.e && r.e.message && /응답 없음/.test(r.e.message) ? r.e.message : geminiError(r.e).message));
    }
  }

  return {
    warm, diagnose, assistantEntry, chat, userEntry, provider, setProvider, isReady, generateJSON, firebaseApp,
    getKey, setKey,
    firebaseConfig, firebaseSource, parseFirebaseConfig, setFirebaseConfig,
    recaptchaKey, setRecaptchaKey, geminiModel, setGeminiModel,
    CLAUDE_MODEL,
  };
})();
