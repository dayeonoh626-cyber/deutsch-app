/* 프랑스어 단어 — 레벨 목록 + 단어 합치기
   단어 파일(fr/vocab-*.js)은 VOCAB_MORE[레벨] 에 [프랑스어, 뜻, 예문, 예문 해석] 을 넣어요.
   명사는 관사와 함께: le livre · la table · l'école (f) · l'arbre (m) */
window.VOCAB_LEVELS = [
  { id: "A1", name: "A1 · 입문", desc: "인사, 가족, 음식 같은 기초 단어" },
  { id: "A2", name: "A2 · 초급", desc: "일상생활·여행에서 자주 쓰는 단어" },
  { id: "B1", name: "B1 · 중급", desc: "일, 사회, 의견 표현에 필요한 단어" },
  { id: "B2", name: "B2 · 중상급", desc: "토론·뉴스·글쓰기 수준의 단어" },
  { id: "C1", name: "C1 · 고급", desc: "학술·업무·시사, 미묘한 뉘앙스까지 표현하는 단어" },
  { id: "C2", name: "C2 · 최고급", desc: "관용구·문어·수사까지, 원어민처럼 다듬어 쓰는 단어" },
  { id: "ART", name: "🎨 미술·공예", desc: "재료·도구·기법·작품 비평·전시 용어", special: true },
  { id: "SLANG", name: "😎 슬랭·구어", desc: "현지 친구들이 진짜 쓰는 말", special: true, short: "슬랭" },
  { id: "CULT", name: "🏛️ 문화 단어", desc: "음식·명절·생활 습관처럼 그 나라 사람들이 공유하는 가치가 담긴 말", special: true, short: "문화" },
];
window.VOCAB = (function () {
  const more = window.VOCAB_MORE || {};
  const out = {};
  const seen = { gen: new Set() }; // 특별 단어장(미술·슬랭·문화)은 각자 따로 중복 검사
  for (const L of window.VOCAB_LEVELS) {
    const set = L.special ? (seen[L.id] = seen[L.id] || new Set()) : seen.gen;
    const rows = (more[L.id] || []).filter((r) => { const k = r[0].toLowerCase(); if (set.has(k)) return false; set.add(k); return true; });
    out[L.id] = rows.map((r, i) => ({ id: L.id + "-" + i, level: L.id, de: r[0], ko: r[1], ex: r[2], exKo: r[3] }));
  }
  // 아직 단어가 없는 레벨은 목록에서 숨겨요
  window.VOCAB_LEVELS = window.VOCAB_LEVELS.filter((L) => out[L.id].length);
  return out;
})();
