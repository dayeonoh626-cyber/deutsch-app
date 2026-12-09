/* 일본어 가나 → 발음 (로마자 · 한글) + 히라가나·가타카나 표
   Kana.pron("たべる") → "taberu · 타베루"   (한자가 섞이면 "" — 읽기(py)를 넘겨 주세요) */
(function () {
  // [히라가나, 로마자, 한글]
  const BASE = [
    ["あ", "a", "아"], ["い", "i", "이"], ["う", "u", "우"], ["え", "e", "에"], ["お", "o", "오"],
    ["か", "ka", "카"], ["き", "ki", "키"], ["く", "ku", "쿠"], ["け", "ke", "케"], ["こ", "ko", "코"],
    ["さ", "sa", "사"], ["し", "shi", "시"], ["す", "su", "스"], ["せ", "se", "세"], ["そ", "so", "소"],
    ["た", "ta", "타"], ["ち", "chi", "치"], ["つ", "tsu", "쓰"], ["て", "te", "테"], ["と", "to", "토"],
    ["な", "na", "나"], ["に", "ni", "니"], ["ぬ", "nu", "누"], ["ね", "ne", "네"], ["の", "no", "노"],
    ["は", "ha", "하"], ["ひ", "hi", "히"], ["ふ", "fu", "후"], ["へ", "he", "헤"], ["ほ", "ho", "호"],
    ["ま", "ma", "마"], ["み", "mi", "미"], ["む", "mu", "무"], ["め", "me", "메"], ["も", "mo", "모"],
    ["や", "ya", "야"], ["ゆ", "yu", "유"], ["よ", "yo", "요"],
    ["ら", "ra", "라"], ["り", "ri", "리"], ["る", "ru", "루"], ["れ", "re", "레"], ["ろ", "ro", "로"],
    ["わ", "wa", "와"], ["を", "o", "오"], ["ん", "n", "ㄴ"],
  ];
  const DAKU = [
    ["が", "ga", "가"], ["ぎ", "gi", "기"], ["ぐ", "gu", "구"], ["げ", "ge", "게"], ["ご", "go", "고"],
    ["ざ", "za", "자"], ["じ", "ji", "지"], ["ず", "zu", "즈"], ["ぜ", "ze", "제"], ["ぞ", "zo", "조"],
    ["だ", "da", "다"], ["ぢ", "ji", "지"], ["づ", "zu", "즈"], ["で", "de", "데"], ["ど", "do", "도"],
    ["ば", "ba", "바"], ["び", "bi", "비"], ["ぶ", "bu", "부"], ["べ", "be", "베"], ["ぼ", "bo", "보"],
    ["ぱ", "pa", "파"], ["ぴ", "pi", "피"], ["ぷ", "pu", "푸"], ["ぺ", "pe", "페"], ["ぽ", "po", "포"],
  ];
  const YOON = [
    ["きゃ", "kya", "캬"], ["きゅ", "kyu", "큐"], ["きょ", "kyo", "쿄"], ["しゃ", "sha", "샤"], ["しゅ", "shu", "슈"], ["しょ", "sho", "쇼"],
    ["ちゃ", "cha", "차"], ["ちゅ", "chu", "추"], ["ちょ", "cho", "초"], ["にゃ", "nya", "냐"], ["にゅ", "nyu", "뉴"], ["にょ", "nyo", "뇨"],
    ["ひゃ", "hya", "햐"], ["ひゅ", "hyu", "휴"], ["ひょ", "hyo", "효"], ["みゃ", "mya", "먀"], ["みゅ", "myu", "뮤"], ["みょ", "myo", "묘"],
    ["りゃ", "rya", "랴"], ["りゅ", "ryu", "류"], ["りょ", "ryo", "료"], ["ぎゃ", "gya", "갸"], ["ぎゅ", "gyu", "규"], ["ぎょ", "gyo", "교"],
    ["じゃ", "ja", "자"], ["じゅ", "ju", "주"], ["じょ", "jo", "조"], ["びゃ", "bya", "뱌"], ["びゅ", "byu", "뷰"], ["びょ", "byo", "뵤"],
    ["ぴゃ", "pya", "퍄"], ["ぴゅ", "pyu", "퓨"], ["ぴょ", "pyo", "표"],
  ];
  // 외래어용 작은 모음 조합 (가타카나에서 주로)
  const EXTRA = [
    ["ふぁ", "fa", "파"], ["ふぃ", "fi", "피"], ["ふぇ", "fe", "페"], ["ふぉ", "fo", "포"], ["てぃ", "ti", "티"], ["でぃ", "di", "디"],
    ["とぅ", "tu", "투"], ["うぃ", "wi", "위"], ["うぇ", "we", "웨"], ["うぉ", "wo", "워"], ["しぇ", "she", "셰"], ["じぇ", "je", "제"],
    ["ちぇ", "che", "체"], ["ゔぁ", "va", "바"], ["ゔ", "vu", "부"], ["ぁ", "a", "아"], ["ぃ", "i", "이"], ["ぅ", "u", "우"], ["ぇ", "e", "에"], ["ぉ", "o", "오"],
    ["ゃ", "ya", "야"], ["ゅ", "yu", "유"], ["ょ", "yo", "요"], ["ゎ", "wa", "와"],
  ];
  const MAP = new Map();
  [...BASE, ...DAKU, ...YOON, ...EXTRA].forEach(([k, r, h]) => MAP.set(k, [r, h]));
  const toHira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
  const kata = (s) => s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
  // 한글 음절에 받침 붙이기 (ㄴ=4, ㅅ=19)
  const addJong = (syl, j) => { const c = syl.charCodeAt(0) - 0xac00; return c >= 0 && c < 11172 && c % 28 === 0 ? String.fromCharCode(0xac00 + c + j) : syl + (j === 4 ? "ㄴ" : "ㅅ"); };

  function pron(text) {
    const s = toHira(String(text || "").replace(/[〜～~]/g, "").trim());
    if (!s || !/^[ぁ-ゟー・\sA-Za-z]+$/.test(s) || !/[ぁ-ゟ]/.test(s)) return "";
    let ro = "", ko = [], tsu = false;
    for (let i = 0; i < s.length;) {
      const two = MAP.get(s.slice(i, i + 2)) && s.slice(i, i + 2), c = s[i];
      if (c === "っ") { tsu = true; i++; continue; }
      if (c === "ー") { const v = ro.match(/[aeiou]$/); if (v) ro += v[0]; ko.push("-"); i++; continue; }
      // 장음: お단+う, え단+い 는 한글에서 "-" 로 (がっこう → 갓코-)
      if ((c === "う" && /o$/.test(ro)) || (c === "い" && /e$/.test(ro))) { ro += c === "う" ? "u" : "i"; ko.push("-"); i++; continue; }
      if (/[\s・]/.test(c)) { ro += " "; ko.push(" "); i++; continue; }
      if (/[A-Za-z]/.test(c)) { ro += c; ko.push(c); i++; continue; }
      const key = two || c, m = MAP.get(key);
      i += key.length;
      if (!m) continue;
      let [r, h] = m;
      if (tsu) { r = (r.startsWith("ch") ? "t" : r[0]) + r; if (ko.length && ko[ko.length - 1] !== " ") ko[ko.length - 1] = addJong(ko[ko.length - 1], 19); tsu = false; }
      if (key === "ん") { const nx = MAP.get(s.slice(i, i + 2)) || MAP.get(s[i]); ro += nx && /^[aeiouy]/.test(nx[0]) ? "n'" : "n"; if (ko.length && ko[ko.length - 1] !== " ") ko[ko.length - 1] = addJong(ko[ko.length - 1], 4); else ko.push("응"); continue; }
      ro += r; ko.push(h);
    }
    return ro.trim() + " · " + ko.join("").trim();
  }

  window.Kana = { pron, toHira, kata, BASE, DAKU, YOON };
})();
