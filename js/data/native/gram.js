/* 원어민 말투 문법의 공통 읽기 도구. 언어별 내용은 native/gram-<언어>.js 가 줄글로 넣어요.
   = id | 이모지 | 제목 | 부제 [| 레벨]   새 레슨 (레벨을 안 쓰면 C1)
   h 소제목 / p 설명 / x 예문 | 해석 / ! 팁
   t 머리|머리 (표 시작), r 칸|칸 (표의 줄)
   c 문제 | 뜻 | 정답 | 오답 ; 오답 ; 오답 | 해설
   w 문제 | 뜻 | 정답 ; 다른 정답 | 해설
   앞 10문제는 레슨 연습, 나머지는 문제 은행(GG.pool)으로 가요. */
window.NATIVE_GRAM = function (src) {
  const out = [];
  let L, S, n = 0;
  src.trim().split("\n").forEach((line) => {
    const k = line[0], v = line.slice(2).split(" | ").map((x) => x.trim());
    const list = (x) => x.split(" ; ").map((y) => y.trim());
    if (k === "=") { L = { id: v[0], level: v[4] || "C1", emoji: v[1], title: v[2], sub: v[3], sections: [], q: [] }; out.push(L); }
    else if (k === "h") { S = { h: v[0], p: [] }; L.sections.push(S); }
    else if (k === "p") S.p.push(v[0]);
    else if (k === "x") (S.examples = S.examples || []).push([window.FUN_CUT ? FUN_CUT(v[0]) : v[0], v[1]]);
    else if (k === "!") S.tip = v[0];
    else if (k === "t") S.table = { head: v[0].split("|"), rows: [] };
    else if (k === "r") S.table.rows.push(v[0].split("|"));
    else if (k === "c") { const o = list(v[3]), a = n++ % (o.length + 1); o.splice(a, 0, v[2]); L.q.push({ t: "c", q: v[0], ko: v[1], o, a, e: v[4] }); }
    else if (k === "w") L.q.push({ t: "w", q: v[0], ko: v[1], a: list(v[2]), e: v[3] });
    else throw new Error("native/gram: 모르는 줄 " + line);
  });
  window.GRAMMAR.push(...out.map(({ q, ...l }) => {
    if (window.GG) GG.add(l.id, q.slice(10));
    return { ...l, exercises: q.slice(0, 10) };
  }));
};
