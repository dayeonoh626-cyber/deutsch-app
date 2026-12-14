// 회화의 "내 대사"를 모두 뽑아요 (대사별 다른 답 만들기용)  사용: node tools/dev/dumpme.js <lang>
global.window = global;
const fs = require("fs");
const lang = process.argv[2] || "de";
const src = fs.readFileSync(__dirname + "/../../js/lang.js", "utf8");
const m = src.match(new RegExp("\\n\\s*" + lang + ":\\s*\\[([\\s\\S]*?)\\]"));
const files = m[1].match(/"([^"]+)"/g).map((x) => x.slice(1, -1)).filter((f) => /situations|dialogues/.test(f) && !/alts/.test(f));
files.forEach((f) => require(__dirname + "/../../js/data/" + f));
const out = [], seen = new Set();
for (const s of window.SITUATIONS || []) (s.dialogues || []).forEach((g, d) => g.lines.forEach((l, i) => {
  if (l.who === "them" || !l.model || seen.has(l.model)) return;
  seen.add(l.model);
  const prev = i ? g.lines[i - 1] : null;
  out.push({ sid: s.id, prev: prev ? (prev.who === "them" ? prev.de : prev.model) : "", model: l.model, hint: l.hint || "" });
}));
fs.writeFileSync(__dirname + "/out/" + lang + "_me_lines.json", JSON.stringify(out).replace(/},{/g, "},\n{"));
console.log(lang, files.join(","), (window.SITUATIONS || []).length, out.length);
