// Fish Audio(무료 모델 s3-pro-free)로 독일어 문장 음성을 미리 만들어 audio/de/ 에 저장해요.
//
//   API 키는 저장소에 올리지 않아요: 환경변수 FISH_API_KEY 또는 프로젝트 폴더의 .fish_key 파일(.gitignore 처리됨)
//
//   node tools/fish_tts.mjs voices                 독일어 목소리 목록 보기
//   node tools/fish_tts.mjs gen talk  [--limit N]  실생활 회화(표현·대화·핵심 단어) 음성 만들기
//   node tools/fish_tts.mjs gen vocab [--limit N]  단어·예문 음성 만들기
//   node tools/fish_tts.mjs gen austria         오스트리아 독일어 탭 음성
//   node tools/fish_tts.mjs gen all   [--limit N]
//
//   이미 만든 파일은 건너뛰어요. 중간에 멈춰도 다시 실행하면 이어서 만들어요.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
// 새로 만든 녹음도 -18 LUFS로 맞춰요 (ffmpeg 없으면 그대로 둬요)
function normalizeMp3(file) {
  try { execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-i", file, "-af", "loudnorm=I=-18:TP=-1.5:LRA=11", "-ar", "44100", "-ac", "1", "-b:a", "64k", file + ".n.mp3"]); fs.renameSync(file + ".n.mp3", file); }
  catch (e) { try { fs.unlinkSync(file + ".n.mp3"); } catch (x) {} }
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// --lang fr 처럼 언어를 고르면 audio/<언어>/ 와 audio/<언어>/manifest.json 에 저장해요 (독일어는 예전 위치 그대로).
const ARGV = process.argv.slice(2);
const LI = ARGV.indexOf("--lang");
const LANGC = LI >= 0 ? ARGV.splice(LI, 2)[1] : "de";
const MI = ARGV.indexOf("--max");
const MAXLV = MI >= 0 ? ARGV.splice(MI, 2)[1] : ""; // --max B1 : 그 레벨까지만
const LVS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const lvOk = (l) => !MAXLV || !LVS.includes(l) || LVS.indexOf(l) <= LVS.indexOf(MAXLV);
const RI = ARGV.indexOf("--redo");
const REDO = RI >= 0 ? ARGV.splice(RI, 2)[1].split(",") : []; // --redo ben,w528 : 목소리를 바꿨을 때 그 목소리 녹음을 다시 만들어요
const SI = ARGV.indexOf("--since");
const SINCE = SI >= 0 ? Date.parse(ARGV.splice(SI, 2)[1]) : 0; // --since 2026-12-30T22:00 : 이 시각 전에 만든 녹음만 다시
const OUT = path.join(ROOT, "audio", LANGC);
const stale = (t, v) => { const fp = path.join(OUT, hashText(t) + ".mp3"); if (!fs.existsSync(fp)) return true; return REDO.includes(v) && fs.statSync(fp).mtimeMs < SINCE; }; // 없거나, 바꾼 목소리의 옛 녹음
const MANIFEST = LANGC === "de" ? path.join(ROOT, "audio", "manifest.json") : path.join(OUT, "manifest.json");
const VOICE_FILE = path.join(ROOT, "tools", "fish_voice.json"); // { "ben": {reference_id}, "w528": {reference_id} }
const MODEL = "s3-pro-free"; // 무료 모델

function apiKey() {
  if (process.env.FISH_API_KEY) return process.env.FISH_API_KEY.trim();
  const f = path.join(ROOT, ".fish_key");
  if (fs.existsSync(f)) return fs.readFileSync(f, "utf8").trim();
  console.error("API 키가 없어요. .fish_key 파일에 키를 넣거나 FISH_API_KEY 환경변수를 설정해 주세요.");
  process.exit(1);
}

// 앱(js/speech.js)과 똑같은 해시
function hashText(t) {
  t = String(t).trim();
  let h = 0x811c9dc5;
  for (const ch of t) {
    h ^= ch.codePointAt(0);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

function loadData() {
  globalThis.window = globalThis;
  // js/lang.js 의 언어별 파일 목록을 그대로 써요
  const files = [];
  globalThis.localStorage = { getItem: () => LANGC };
  globalThis.document = { documentElement: {}, write: (h) => { const m = /src="js\/data\/([^"]+)"/.exec(h); if (m) files.push(m[1]); } };
  new Function(fs.readFileSync(path.join(ROOT, "js", "lang.js"), "utf8"))();
  if (globalThis.LANG.code !== LANGC) { console.error(`언어 '${LANGC}' 데이터가 없어요.`); process.exit(1); }
  for (const f of files) new Function(fs.readFileSync(path.join(ROOT, "js", "data", f), "utf8"))();
  return globalThis;
}

// [문장, 목소리] 목록. 대화는 두 목소리로 나눠서 실제 대화처럼 들리게 해요.
function collect(kind) {
  const W = loadData();
  const map = new Map();
  // fish_skip.json: 웃음·기침 소리를 연기하거나 약어까지 읽어서 뺀 말 → 다시 만들지 않아요
  const skipF = path.join(ROOT, "tools", "fish_skip.json"), skip = new Set(fs.existsSync(skipF) ? JSON.parse(fs.readFileSync(skipF, "utf8")) : []);
  const add = (t, v) => { t = t && String(t).trim(); if (t && !map.has(t) && !skip.has(hashText(t))) map.set(t, v); };
  if (kind === "talk" || kind === "all") {
    for (const s of W.SITUATIONS.filter((x) => lvOk(x.level))) {
      for (const d of s.dialogues || [{ lines: s.dialogue, keywords: [] }]) {
        d.lines.forEach((l) => (l.who === "them" ? add(l.de, "ben") : add(l.model, "w528")));
        (d.keywords || []).forEach(([de]) => add(de.replace(/…/g, ""), "ben"));
      }
      s.phrases.forEach(([de]) => add(de, "w528"));
      (s.variants || []).concat((W.SITU_VARIANTS || {})[s.id] || []).forEach((v) => (v.phrases || []).forEach(([de]) => add(de, "w528")));
      (s.dialogues || []).forEach((g) => g.lines.forEach((l) => ((W.LINE_ALTS || {})[l.model] || []).forEach(([, de]) => add(de, "w528"))));
    }
  }
  if (kind === "vocab" || kind === "all") {
    for (const lvl of Object.keys(W.VOCAB).filter(lvOk)) for (const w of W.VOCAB[lvl]) { add(w.de, "ben"); add(w.ex, "w528"); }
  }
  for (const A of (kind === "austria" || kind === "all") ? [W.AUSTRIA, W.SWISS, W.BELGIQUE, W.SUISSE_FR, W.QUEBEC, W.MEXICO, W.TAIWAN, W.HONGKONG, W.SINGAPORE, ...Object.values(W.REGION_LIST || {}).map((m) => W[m.data])].filter(Boolean) : []) {
    (A.words || []).forEach(([at, , , , ex]) => { add(at, "ben"); add(ex, "w528"); });
    (A.phrases || []).forEach(([at]) => { add(at, "ben"); at.split(" / ").forEach((x) => add(x, "ben")); });
    (A.dialogues || []).forEach((d) => d.lines.forEach(([who, de]) => add(de, who === "me" ? "w528" : "ben")));
    (A.grammar || []).forEach((g) => g.examples.forEach(([at]) => add(at, "w528")));
  }
  if (kind === "read" || kind === "all") {
    // 짧은 글 읽기 (READINGS): 문장마다 한 목소리
    for (const r of (W.READINGS || []).filter((x) => lvOk(x.lv))) (r.s || []).forEach((t) => add(t, "w528"));
  }
  if (kind === "gg") {
    // 문법 연습 문제의 정답 문장 (app.js fillSentence와 같은 규칙)
    const fill = (ex) => {
      if (ex.say) return ex.say;
      const base = ex.q.replace(/\s*\([^)]*\)\s*$/, "");
      if (!base.includes("___")) return ex.t === "c" ? ex.o[ex.a] : base;
      const parts = ex.t === "c" ? ex.o[ex.a].split(" / ") : [ex.a[0]];
      let k = 0;
      return base.replace(/___/g, () => { const p = (parts[k++] || "").trim(); return p === "–" ? "" : p; }).replace(/\s+/g, " ").replace(/\s([.,!?])/g, "$1").replace(/^./, (c) => c.toUpperCase());
    };
    for (const g of (W.GRAMMAR || []).filter((x) => lvOk(x.level))) for (const ex of (g.exercises || []).concat((W.GG && W.GG.pool[g.id]) || [])) { const t = fill(ex); if (!/[가-힣]/.test(t)) add(t, "w528"); }
  }
  if (kind === "grammar" || kind === "all") {
    for (const g of (W.GRAMMAR || []).filter((x) => lvOk(x.level))) for (const sec of g.sections || []) (sec.examples || []).forEach(([de]) => add(de, "w528"));
  }
  return [...map.entries()];
}

async function voices() {
  const key = apiKey();
  for (const lang of [LANGC]) {
    const r = await fetch(`https://api.fish.audio/model?language=${lang}&page_size=30&sort_by=score`, { headers: { Authorization: `Bearer ${key}` } });
    if (!r.ok) { console.log(lang, r.status, await r.text()); continue; }
    const j = await r.json();
    console.log(`\n# language=${lang} (total ${j.total})`);
    for (const m of j.items || []) console.log(`${m._id}\t${(m.languages || []).join(",")}\t${m.task_count ?? ""}\t${m.title}`);
  }
}

async function tts(key, voice, text) {
  const body = { text, format: "mp3", mp3_bitrate: 64, latency: "normal", language: LANGC, normalize: true };
  if (voice) body.reference_id = voice;
  for (let attempt = 0; attempt < 5; attempt++) {
    const r = await fetch("https://api.fish.audio/v1/tts", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", model: MODEL },
      body: JSON.stringify(body),
    });
    if (r.ok) return Buffer.from(await r.arrayBuffer());
    const msg = await r.text();
    if (r.status === 429 || r.status === 503) { // 한도 · 서버 혼잡 → 잠깐 쉬고 다시
      const wait = 5000 * (attempt + 1);
      console.log(`  ${r.status} 잠시 대기 ${wait / 1000}s…`);
      await new Promise((res) => setTimeout(res, wait));
      continue;
    }
    throw new Error(`${r.status} ${msg.slice(0, 300)}`);
  }
  throw new Error("재시도 초과 (사용량 한도일 수 있어요. 나중에 다시 실행해 주세요)");
}

// 언어별 목소리: fish_voice.json 의 { "fr": { "ben": {...}, "w528": {...} } } (역할 이름은 독일어와 같게)
function voiceSet() {
  const all = JSON.parse(fs.readFileSync(VOICE_FILE, "utf8"));
  const V = LANGC === "de" ? all : all[LANGC];
  if (!V || !V.ben || !V.w528) { console.error(`fish_voice.json 에 '${LANGC}' 목소리(ben, w528)가 없어요.`); process.exit(1); }
  return V;
}

function writeManifest() {
  const list = fs.existsSync(OUT) ? fs.readdirSync(OUT).filter((f) => f.endsWith(".mp3")).map((f) => f.slice(0, -4)).sort() : [];
  fs.writeFileSync(MANIFEST, JSON.stringify(list));
  return list.length;
}

async function gen(kind, limit) {
  const key = apiKey();
  const V = voiceSet();
  fs.mkdirSync(OUT, { recursive: true });
  const texts = collect(kind).filter(([t, v]) => stale(t, v));
  console.log(`만들 문장 ${texts.length}개`);
  let n = 0, stop = false;
  const queue = texts.slice(0, limit || texts.length);
  const CONC = 15; // 동시에 15개씩 (서버가 한 요청에 ~60초 걸려서, 동시에 더 보내야 빨라요)
  async function worker() {
    while (queue.length && !stop) {
      const [t, v] = queue.shift();
      try {
        const buf = await tts(key, V[v].reference_id, t);
        const fp = path.join(OUT, hashText(t) + ".mp3");
        fs.writeFileSync(fp, buf); normalizeMp3(fp);
        n++;
        if (n % 50 === 0) { writeManifest(); console.log(`  ${n}개 완료 (남은 ${queue.length})`); }
      } catch (e) {
        console.log(`  실패: "${t}" → ${e.message}`);
        if (/40[12]|재시도 초과/.test(e.message)) stop = true;
      }
    }
  }
  await Promise.all(Array.from({ length: CONC }, worker));
  console.log(`새로 만든 음성 ${n}개 · 전체 ${writeManifest()}개`);
}

const [cmd, kind, ...rest] = ARGV;
const li = rest.indexOf("--limit");
const limit = li >= 0 ? +rest[li + 1] : 0;
if (cmd === "voices") await voices();
else if (cmd === "gen") await gen(kind || "talk", limit);
else if (cmd === "missing") { for (const k of ["talk", "vocab", "grammar", "austria", "read", "gg"]) { const t = collect(k).filter(([x, v]) => stale(x, v)); console.log(k, t.length, t.slice(0, 3).map(([x]) => x).join(" | ")); } }
else if (cmd === "orphans") { // 지금 앱 내용에 없는 녹음 (문장이 바뀌어서 안 쓰게 된 것). --delete 를 붙이면 지워요
  const keep = new Set(); for (const k of ["all", "gg"]) collect(k).forEach(([t]) => keep.add(hashText(t)));
  const del = ARGV.includes("--delete"); let n = 0;
  for (const f of fs.readdirSync(OUT)) { const m = f.match(/^([0-9a-f]{8})\.mp3$/); if (!m || keep.has(m[1])) continue; n++; if (del) fs.unlinkSync(path.join(OUT, f)); }
  if (del) writeManifest(); console.log(`${LANGC}: 안 쓰는 녹음 ${n}개${del ? " 지움" : ""} · 쓰는 문장 ${keep.size}개`); }
else if (cmd === "benlist") { // 상대방 목소리 녹음 목록 → audio/<언어>/ben.json (앱이 '내 목소리'만 키울 때 써요)
  const l = []; for (const k of ["all", "gg"]) collect(k).forEach(([t, v]) => { if (v === "ben") l.push(hashText(t)); });
  fs.writeFileSync(path.join(OUT, "ben.json"), JSON.stringify([...new Set(l)].sort())); console.log(`ben.json ${l.length}개`); }
else if (cmd === "count") { for (const k of ["talk", "vocab", "grammar"]) console.log(k, collect(k).length); }
else if (cmd === "sample") { const V = voiceSet(); const key = apiKey(); for (const v of ["ben", "w528"]) { fs.writeFileSync(path.join(ROOT, `sample-${v}.mp3`), await tts(key, V[v].reference_id, LANGC === "fr" ? "Bonjour ! Enchanté de faire ta connaissance. Comment ça va aujourd'hui ?" : LANGC === "hu" ? "Szia! Örülök, hogy megismerhetlek. Hogy vagy ma?" : LANGC === "zh" ? "你好！很高兴认识你。你今天怎么样？" : "Hallo! Schön, dich kennenzulernen. Wie geht es dir heute?")); console.log("sample-" + v + ".mp3"); } }
else console.log("사용법은 파일 맨 위 설명을 보세요.");
