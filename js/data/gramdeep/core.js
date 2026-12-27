/* 문법 자세한 설명: 이미 있는 과의 뒤에 붙는 설명. 언어별 내용은 gramdeep/<언어>.js (GRAMMAR 를 만드는 파일보다 뒤에 읽어요)
   = 레슨 id   /   h 소제목   /   p 설명 (*굵게*)   /   x 예문 | 해석   /   t 머리|머리   /   r 칸|칸   /   ! 팁
   n 틀린 문장 | 바른 문장 | 이유   ("자주 틀려요" 칸에 모여요) */
window.GRAM_DEEP = function (src) {
  const by = new Map(window.GRAMMAR.map((g) => [g.id, g])), b = (s) => s.replace(/\*([^*]+)\*/g, "<b>$1</b>");
  let G, S, N;
  src.trim().split("\n").forEach((l) => {
    if (!l.trim()) return;
    const k = l[0], v = l.slice(2).trim(), c = v.split(" | ").map((x) => x.trim());
    if (k === "=") {
      G = by.get(v); S = N = null;
      if (!G) throw new Error("gramdeep: 없는 레슨 " + v);
      G.sections = G.sections.slice();
    } else if (k === "h") G.sections.push(S = { h: v, p: [], more: true });
    else if (k === "p") S.p.push(b(v));
    else if (k === "x") (S.examples = S.examples || []).push(c);
    else if (k === "t") S.table = { head: v.split("|").map((x) => x.trim()), rows: [] };
    else if (k === "r") S.table.rows.push(v.split("|").map((x) => x.trim()));
    else if (k === "!") S.tip = b(v);
    else if (k === "n") {
      if (!N) G.sections.push(N = { h: "자주 틀려요", p: [], more: true, wrong: [] });
      N.wrong.push([c[0], c[1], b(c[2] || "")]);
    } else throw new Error("gramdeep: 모르는 줄 " + l);
  });
};
