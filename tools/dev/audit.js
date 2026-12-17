// node tools/dev/audit.js <lang> : coverage overview per section
global.window = global; global.document = { addEventListener() {} }; global.navigator = {}; global.localStorage = { getItem() { return null; } };
const fs = require("fs"), R = __dirname + "/../../";
const lang = process.argv[2];
const m = fs.readFileSync(R + "js/lang.js", "utf8").match(new RegExp("\\b" + lang + ": \\[([^\\]]*)\\]"));
const files = m[1].match(/"[^"]+"/g).map((x) => x.slice(1, -1));
const errs = [];
for (const f of files) { try { require(R + "js/data/" + f); } catch (e) { errs.push(f + ": " + e.message.slice(0, 60)); } }
const V = window.VOCAB || {}, G = window.GRAMMAR || [], S = window.SITUATIONS || [];
const lv = ["A1", "A2", "B1", "B2", "C1"];
const out = {};
out.vocab = lv.map((l) => l + ":" + (V[l] || []).length).join(" ");
out.grammar = lv.map((l) => l + ":" + G.filter((g) => g.level === l).length).join(" ");
const pool = (window.GG && window.GG.pool) || {};
out.drills = lv.map((l) => l + ":" + G.filter((g) => g.level === l && (pool[g.id] || []).length).length + "/" + G.filter((g) => g.level === l).length).join(" ");
const me = []; S.forEach((s) => (s.dialogues || []).forEach((d) => d.lines.forEach((l) => { if (l.me || l.model) me.push(l.model || l.de); })));
const A = window.LINE_ALTS || {};
out.talk = `situations ${S.length}, with dialogues ${S.filter((s) => (s.dialogues || []).length).length}, my lines ${me.length}, with alts ${me.filter((t) => A[t]).length}, variants ${Object.keys(window.SITU_VARIANTS || {}).length + S.filter((s) => (s.variants || []).length).length}`;
const rf = R + "js/data/reels/" + lang + ".js"; out.reels = fs.existsSync(rf) ? (fs.readFileSync(rf, "utf8").match(/\byt:/g) || []).length : 0;
const ff = R + "js/data/feed/" + lang + ".js"; const fm = fs.existsSync(ff) ? fs.readFileSync(ff, "utf8").match(/이번 주 실제 이슈 \(([^)]*)\)/) : null; out.feedWeek = fm ? fm[1] : "none";
if (errs.length) out.loadErrors = errs.join(" | ");
console.log(lang, JSON.stringify(out, null, 1));
