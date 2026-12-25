/* 나라·지역별 말 — 한 줄에 하나씩 적으면 app.js VARIANTS 모양으로 바꿔요
   w 지역 말|표준어|뜻|분류|예문|예문 해석|읽기|예문 읽기
   p 지역 말|표준어|뜻|언제 써요|읽기
   d 이모지|제목  →  t 상대방|해석|읽기 · m 나|해석|읽기
   g 제목|설명    →  e 지역 말|표준어|뜻                                   */
window.REGION_LIST = {};
window.REGION = function (key, meta, text) {
  const D = { words: [], phrases: [], dialogues: [], grammar: [] };
  text.trim().split("\n").forEach((line) => {
    const k = line[0], c = line.slice(2).split("|").map((x) => x.trim());
    if (k === "w") D.words.push(c);
    else if (k === "p") D.phrases.push(c);
    else if (k === "d") D.dialogues.push({ emoji: c[0], title: c[1], lines: [] });
    else if (k === "t" || k === "m") D.dialogues[D.dialogues.length - 1].lines.push([k === "m" ? "me" : "them", ...c]);
    else if (k === "g") D.grammar.push({ h: c[0], p: [c[1]], examples: [] });
    else if (k === "e") D.grammar[D.grammar.length - 1].examples.push(c);
  });
  window["REGION_" + key] = D;
  window.REGION_LIST[key] = Object.assign({ data: "REGION_" + key }, meta);
};
// 단어를 뒤에 더 붙여요 (w 줄만)
window.REGION_MORE = function (key, text) {
  const W = window["REGION_" + key].words;
  text.trim().split("\n").forEach((line) => W.push(line.replace(/^w /, "").split("|").map((x) => x.trim())));
};
