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

  /* ---------- 로마자로 치면 가나로 (영어 자판만 있으면 돼요) ---------- */
  const R2K = {};
  [...EXTRA.filter(([k]) => k.length > 1 || k === "ゔ"), ...YOON, ...DAKU, ...BASE].forEach(([k, r]) => { if (!/[ぢづを]/.test(k)) R2K[r] = k; });
  delete R2K.n;
  Object.assign(R2K, { wo: "を", si: "し", ti: "ち", tu: "つ", hu: "ふ", zi: "じ", di: "ぢ", du: "づ", dzu: "づ", sya: "しゃ", syu: "しゅ", syo: "しょ", tya: "ちゃ", tyu: "ちゅ", tyo: "ちょ", cya: "ちゃ", cyu: "ちゅ", cyo: "ちょ", zya: "じゃ", zyu: "じゅ", zyo: "じょ", jya: "じゃ", jyu: "じゅ", jyo: "じょ", thi: "てぃ", dhi: "でぃ", twu: "とぅ", la: "ら", li: "り", lu: "る", le: "れ", lo: "ろ", vi: "ゔぃ", ve: "ゔぇ", vo: "ゔぉ", xtsu: "っ", xtu: "っ", xya: "ゃ", xyu: "ゅ", xyo: "ょ", xa: "ぁ", xi: "ぃ", xu: "ぅ", xe: "ぇ", xo: "ぉ" });
  // end = true 면 끝에 남은 n 도 ん 으로 (치는 중에는 na 가 될 수 있어서 기다려요)
  function fromRomaji(text, end) {
    let s = String(text), out = "";
    for (let i = 0; i < s.length;) {
      const c = s[i];
      if (c === "-" && /[ぁ-ヿ]$/.test(out)) { out += "ー"; i++; continue; }
      if (!/[a-z]/.test(c)) { out += c; i++; continue; }
      if (c === "n") {
        const a = s[i + 1], b = s[i + 2];
        if (a === "'") { out += "ん"; i += 2; continue; }
        if (a === "n") { // nn+모음(konnichiwa) → ん+n…, 그 밖의 nn → ん
          if (b === undefined && !end) return out + s.slice(i);
          out += "ん"; i += b && /[aiueoy]/.test(b) ? 1 : 2; continue;
        }
        if (a === undefined) { out += end ? "ん" : "n"; i++; continue; }
        if (!/[aiueoy]/.test(a)) { out += "ん"; i++; continue; }
      }
      if (/[bcdfghjkmpqrstvwyz]/.test(c) && (s[i + 1] === c || (c === "t" && s[i + 1] === "c"))) { out += "っ"; i++; continue; }
      let hit = 0;
      for (let n = 4; n; n--) { const k = R2K[s.slice(i, i + n)]; if (k) { out += k; hit = n; break; } }
      if (hit) i += hit; else { out += c; i++; }
    }
    return out;
  }
  /* 가나로만 쳐도 한자 섞인 정답과 맞춰 봐요: 가나는 그대로, 한자는 '읽기 몇 글자'로 봐요.
     は/わ · を/お · へ/え · づ/ず 와 장음(おう/おお/ー)은 같은 것으로 쳐요 */
  const clean = (s) => toHira(String(s || "")).replace(/[\s、。！？!?.,「」『』（）()・〜～~…"']/g, "").toLowerCase().replace(/こんにちわ/g, "こんにちは").replace(/こんばんわ/g, "こんばんは"); // konnichiwa 로 쳐도 정답
  const ROW = {}; [...BASE, ...DAKU, ...YOON, ...EXTRA].forEach(([k, r]) => { ROW[k[k.length - 1]] = r[r.length - 1]; });
  const VOW = { a: "あ", i: "い", u: "う", e: "え", o: "お" };
  function fold(s) {
    let out = "", prev = "";
    for (let c of clean(s)) {
      const v = ROW[prev];
      if (c === "ー" && VOW[v]) c = VOW[v];
      if (c === "う" && v === "o") c = "お"; else if (c === "い" && v === "e") c = "え";
      c = { は: "わ", を: "お", へ: "え", づ: "ず", ぢ: "じ" }[c] || c;
      out += c; prev = c;
    }
    return out;
  }
  const isKana = (c) => /[ぁ-ゟー]/.test(c);
  function matches(typed, target, reading) {
    const t = fold(typed);
    if (!t) return false;
    if (clean(typed) === clean(target) || (reading && t === fold(reading))) return true;
    const g = clean(target);
    if (![...t].every(isKana) || ![...g].some(isKana)) return false; // 한자만 있는 정답은 읽기가 있어야 해요
    if (reading && !/[\s、。]/.test(reading) && g.length < 8) return false;
    let re = "";
    g.split(/([^ぁ-ゟー]+)/).forEach((part, i) => {
      if (!part) return;
      if (i % 2) { re += `.{1,${[...part].length * 4}}`; return; }
      const f = fold(part);
      re += i ? f.replace(/^[うい]/, (c) => (c === "う" ? "[うお]" : "[いえ]")).replace(/^ー/, ".") : f;
    });
    return new RegExp("^" + re + "$").test(t);
  }

  window.Kana = { pron, fromRomaji, matches, toHira, kata, BASE, DAKU, YOON, EXTRA };
})();
