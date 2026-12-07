// 언어별 레벨 단어 수
const fs = require("fs"), vm = require("vm");
const langSrc = fs.readFileSync("js/lang.js", "utf8");
for (const lang of ["de", "fr", "hu"]) {
  const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
  const i0 = langSrc.indexOf(lang + ": ["), m = [0, langSrc.slice(i0, langSrc.indexOf("]", i0))];
  const files = [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]).filter((f) => /vocab/.test(f));
  for (const f of files) vm.runInContext(fs.readFileSync("js/data/" + f, "utf8").replace(/\bwindow\./g, "window."), ctx);
  const V = ctx.window.VOCAB;
  console.log(lang, Object.entries(V).map(([k, v]) => k + ":" + v.length).join(" "));
}
