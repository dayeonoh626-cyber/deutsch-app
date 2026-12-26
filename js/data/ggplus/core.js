/* 문법 문제 더하기. "= 레슨 id" 다음 줄부터 문제:
   c|문제|뜻|정답 ; 오답 ; 오답 ; 오답|해설(없으면 정답)   ·   w|문제|뜻|정답 ; 다른 정답|해설 */
window.GG_PLUS = function (src) {
  let id = "", n = 0;
  src.trim().split("\n").forEach((l) => {
    if (l[0] === "=") { id = l.slice(2).trim(); return; }
    const [t, q, ko, a, e] = l.split("|").map((x) => x.trim()), o = a.split(" ; "), ex = e || "<b>" + o[0] + "</b>";
    if (t === "w") { GG.add(id, [{ t, q, ko, a: o, e: ex }]); return; }
    const k = n++ % o.length, v = o.slice(1); v.splice(k, 0, o[0]);
    GG.add(id, [{ t, q, ko, o: v, a: k, e: ex }]);
  });
};
