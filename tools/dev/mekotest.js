// 회화 내 차례 뜻(meKo) 변환 결과 보기: node tools/dev/mekotest.js hints.tsv
const fs = require("fs");
const src = fs.readFileSync(__dirname + "/../../js/app.js", "utf8").replace(/\r/g, "");
const a = src.indexOf("  const ME_KO"), b = src.indexOf("\n  }\n", src.indexOf("function politeYo")) + 4;
const code = src.slice(a, b) + "\nmodule.exports = meKo;";
const meKo = new Function("module", code + "; return module.exports;")({});
const seen = new Set();
for (const l of fs.readFileSync(process.argv[2], "utf8").split("\n")) {
  const h = (l.split("\t")[1] || "").trim(); if (!h || seen.has(h)) continue; seen.add(h);
  const r = meKo(h); if (r !== h && /[다요]\s*(\(|$)|에요|예요/.test(r)) console.log(h, " => ", r);
}
