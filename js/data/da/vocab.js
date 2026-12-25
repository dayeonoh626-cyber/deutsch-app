/* 덴마크어 단어 — 레벨 목록 + 단어 합치기
   단어 파일(da/vocab-*.js)은 VOCAB_MORE[레벨] 에 [덴마크어, 뜻, 예문, 예문 해석] 를 넣어요. */
window.VOCAB_LEVELS = [
  { id: "A1", name: "A1 · 입문", desc: "인사, 숫자, 가족, 음식 같은 기초 단어" },
  { id: "A2", name: "A2 · 초급", desc: "일상생활·여행에서 자주 쓰는 단어" },
];
window.VOCAB = (function () {
  const more = window.VOCAB_MORE || {};
  const out = {};
  const seen = { gen: new Set() };
  for (const L of window.VOCAB_LEVELS) {
    const set = L.special ? (seen[L.id] = seen[L.id] || new Set()) : seen.gen;
    const rows = (more[L.id] || []).filter((r) => { const k = r[0].toLowerCase(); if (set.has(k)) return false; set.add(k); return true; });
    out[L.id] = rows.map((r, i) => ({ id: L.id + "-" + i, level: L.id, de: r[0], ko: r[1], ex: r[2], exKo: r[3], py: r[4] || "" }));
  }
  window.VOCAB_LEVELS = window.VOCAB_LEVELS.filter((L) => out[L.id].length);
  return out;
})();
