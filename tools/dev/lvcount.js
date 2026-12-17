// node tools/dev/lvcount.js <lang> : per-level word counts after the app's own merge; writes tools/dev/out/<lang>_heads.txt
global.window = global; const fs = require("fs"); const lang = process.argv[2] || "de";
const m = fs.readFileSync(__dirname + "/../../js/lang.js", "utf8").match(new RegExp(lang + ": \\[([^\\]]*)\\]"));
m[1].match(/"[^"]+"/g).map((x) => x.slice(1, -1)).filter((f) => /vocab/.test(f)).forEach((f) => require(__dirname + "/../../js/data/" + f));
const V = window.VOCAB, c = {}, H = [];
for (const l in V) { c[l] = V[l].length; V[l].forEach((w) => H.push(w.de)); }
fs.writeFileSync(__dirname + "/out/" + lang + "_heads.txt", H.join("\n"));
const main = ["A1", "A2", "B1", "B2", "C1"].reduce((n, l) => n + (c[l] || 0), 0);
console.log(lang, JSON.stringify(c), "A1-C1:", main);
