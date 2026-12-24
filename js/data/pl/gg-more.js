/* 폴란드어 문법 문제 은행 — A2부터: grammar-*.js 에 함께 적은 bank 항목을 등록해요 */
(function () {
  const { add, choice, write, take } = window.GG;
  window.GRAMMAR.filter((l) => l.bank).forEach((l) => {
    add(l.id, take(l.bank.map((x) => (x.t === "w" ? write(x.q, x.ko, x.a, x.e) : choice(x.q, x.ko, x.o[x.a], x.o.filter((o, i) => i !== x.a), x.e))), 48));
    delete l.bank;
  });
})();
