/* 일본어 단어 — 레벨 목록 + 단어 합치기
   단어 파일(ja/vocab-*.js)은 VOCAB_MORE[레벨] 에 [표기, 뜻, 예문, 예문 해석, 읽기(히라가나)] 를 넣어요.
   레벨은 JLPT와 대략 맞춰요: A1 ≈ N5, A2 ≈ N4, B1 ≈ N3, B2 ≈ N2, C1 ≈ N1 */
window.VOCAB_LEVELS = [
  { id: "A1", name: "A1 · 입문 (JLPT N5)", desc: "인사, 숫자, 가족, 음식 같은 기초 단어" },
  { id: "A2", name: "A2 · 초급 (JLPT N4)", desc: "일상생활·여행에서 자주 쓰는 단어" },
  { id: "B1", name: "B1 · 중급 (JLPT N3)", desc: "일, 사회, 의견 표현에 필요한 단어" },
  { id: "B2", name: "B2 · 중상급 (JLPT N2)", desc: "토론·뉴스·글쓰기 수준의 단어" },
  { id: "C1", name: "C1 · 고급 (JLPT N1)", desc: "학술·업무·시사, 미묘한 뉘앙스까지 표현하는 단어" },
  { id: "C2", name: "C2 · 최고급", desc: "관용구·문어·수사까지, 원어민처럼 다듬어 쓰는 단어" },
  { id: "SLANG", name: "😎 슬랭·인터넷 용어", desc: "일본 친구들이 진짜 쓰는 말", special: true, short: "슬랭" },
  { id: "CULT", name: "🏛️ 문화 단어", desc: "음식·명절·생활 습관처럼 일본 사람들이 공유하는 가치가 담긴 말", special: true, short: "문화" },
];
window.VOCAB = (function () {
  const more = window.VOCAB_MORE || {};
  const out = {};
  const seen = { gen: new Set() };
  for (const L of window.VOCAB_LEVELS) {
    const set = L.special ? (seen[L.id] = seen[L.id] || new Set()) : seen.gen;
    const rows = (more[L.id] || []).filter((r) => { const k = r[0]; if (set.has(k)) return false; set.add(k); return true; });
    out[L.id] = rows.map((r, i) => ({ id: L.id + "-" + i, level: L.id, de: r[0], ko: r[1], ex: r[2], exKo: r[3], py: r[4] || "" }));
  }
  window.VOCAB_LEVELS = window.VOCAB_LEVELS.filter((L) => out[L.id].length);
  return out;
})();
