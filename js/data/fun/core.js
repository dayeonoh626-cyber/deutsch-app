/* "세계 한 바퀴" 언어의 가볍게 코스 — 공통 뼈대. 언어별 내용은 fun/<언어>.js
   FUN_VOCAB(`# 주제(hello·slang·craft·hist·ai·day) / 단어|뜻|예문|해석[|읽기]`) → VOCAB.FUN
   FUN_TALK(…) → 가벼운 회화 6개 · 문법은 NATIVE_GRAM 에 레벨 FUN 으로
   글 뒤에 {읽기} 를 붙이면(힌디어·태국어·타밀어) 읽기로 따로 빼서 FUN_READ 에 넣고, 읽기로 쳐도 정답이 돼요. */
window.VOCAB = window.VOCAB || {}; window.VOCAB_LEVELS = window.VOCAB_LEVELS || []; window.GRAMMAR = window.GRAMMAR || [];
window.FUN_READ = {};
window.FUN_CUT = (x) => { const m = x.match(/^(.*?)\s*\{(.*)\}\s*$/); if (!m) return x; FUN_READ[m[1]] = m[2]; return m[1]; };
window.FUN_VOCAB = function (src) {
  const cut = window.FUN_CUT;
  let theme = "";
  let h = 0, n = 0;
  const out = [];
  src.trim().split("\n").forEach((x) => {
    if (x[0] === "#") return (theme = x.slice(1).trim());
    const r = x.split("|");
    // "hello+": 이미 나간 코스 앞에 끼운 첫마디 — 뒤 단어의 번호(LT-)가 밀리지 않게 따로 세요
    const add = theme === "hello+";
    out.push({ id: add ? "LH-" + h++ : "LT-" + n++, level: "FUN", theme: add ? "hello" : theme, de: r[0], ko: r[1], ex: cut(r[2]), exKo: r[3], py: r[4] || "" });
  });
  window.VOCAB.FUN = out;
  window.VOCAB_LEVELS.unshift({ id: "FUN", name: "가볍게", desc: "첫마디·슬랭·미술·역사·AI·일상" });
};
(function () {
  const SITS = [
  { id: "f-cafe", level: "FUN", category: "fun", emoji: "☕", color: "#FFF0D9", title: "카페에서", desc: "커피 한 잔 시키기",
    role: ["friendly barista", "손님", "음료와 디저트 주문하기"],
    p: ["커피 한 잔 주세요.", "얼마예요?", "카드로 돼요?", "추천해 주세요.", "맛있어요!", "계산할게요."],
    d: [["커피 한 잔", "동네 카페에 들어왔어요", ["커피", "우유", "케이크"],
      "안녕하세요! 뭐 드릴까요?", ["커피 한 잔 달라고 말해 보세요", "커피 한 잔 주세요."],
      "우유 넣어 드릴까요?", ["네, 조금만 넣어 달라고 말해 보세요", "네, 조금만요."],
      "더 필요한 거 있으세요?", ["케이크도 하나 달라고 말해 보세요", "케이크도 하나 주세요."],
      "여기요. 맛있게 드세요!", ["고맙다고 말해 보세요", "고맙습니다!"]]] },
  { id: "f-friend", level: "FUN", category: "fun", emoji: "👋", color: "#DDF3E4", title: "새 친구와 수다", desc: "이름부터 주말 약속까지",
    role: ["friendly young local you just met", "여행 온 사람", "서로 소개하고 약속 잡기"],
    p: ["만나서 반가워!", "뭐 하는 거 좋아해?", "나는 음악을 좋아해.", "진짜?", "멋지다!", "또 보자!"],
    d: [["처음 만난 날", "모임에서 옆자리 친구가 말을 걸어요", ["이름", "한국", "주말"],
      "안녕! 이름이 뭐야?", ["나는 미나라고, 너는? 하고 물어보세요", "나는 미나야. 너는?"],
      "나는 알렉스야. 어디에서 왔어?", ["한국에서 왔다고 말해 보세요", "한국에서 왔어."],
      "멋지다! 여기 마음에 들어?", ["응, 정말 마음에 든다고 말해 보세요", "응, 정말 마음에 들어."],
      "주말에 볼래?", ["좋다고, 토요일에 보자고 말해 보세요", "좋아, 토요일에 보자!"]]] },
  { id: "f-museum", level: "FUN", category: "fun", emoji: "🖼️", color: "#E5E9FA", title: "미술관에서", desc: "마음에 드는 그림 이야기",
    role: ["fellow visitor at an art museum", "관람객", "그림에 대한 느낌 나누기"],
    p: ["표 한 장 주세요.", "사진 찍어도 돼요?", "이 그림은 누가 그렸어요?", "색이 아름다워요.", "저는 조각을 좋아해요.", "기념품 가게는 어디예요?"],
    d: [["파란 그림 앞에서", "옆 사람이 말을 걸어요", ["그림", "파란", "색"],
      "어떤 그림이 제일 좋아요?", ["이 파란 그림이 좋다고 말해 보세요", "이 파란 그림이 좋아요."],
      "저도요! 왜 좋아요?", ["색이 정말 아름답다고 말해 보세요", "색이 정말 아름다워요."],
      "화가가 누군지 알아요?", ["아니요, 모른다고 말해 보세요", "아니요, 몰라요."],
      "이 그림은 백 년 됐어요.", ["와, 놀랍다고 말해 보세요", "와, 놀라워요!"]]] },
  { id: "f-craft", level: "FUN", category: "fun", emoji: "🏺", color: "#F6E6DA", title: "도자기 공방", desc: "내 손으로 컵 만들기",
    role: ["pottery teacher at a one-day class", "수강생", "만들고 싶은 것과 색 말하기"],
    p: ["직접 만드셨어요?", "손으로 만든 거예요.", "이건 뭘로 만들었어요?", "정말 예뻐요.", "배우고 싶어요.", "조심하세요, 깨지기 쉬워요."],
    d: [["첫 수업", "흙과 물레가 준비돼 있어요", ["컵", "만들다", "초록색"],
      "처음이세요?", ["네, 처음이라고 말해 보세요", "네, 처음이에요."],
      "뭘 만들고 싶으세요?", ["컵을 만들고 싶다고 말해 보세요", "컵을 만들고 싶어요."],
      "좋아요. 손에 물을 묻히세요.", ["이렇게 하냐고 물어보세요", "이렇게요?"],
      "완벽해요! 무슨 색으로 할까요?", ["초록색으로 하겠다고 말해 보세요", "초록색으로 할게요."]]] },
  { id: "f-history", level: "FUN", category: "fun", emoji: "🏰", color: "#EDE7F8", title: "옛 성 둘러보기", desc: "가이드에게 물어보기",
    role: ["tour guide at an old castle", "관광객", "성의 역사 물어보기"],
    p: ["언제 지어졌어요?", "누가 지었어요?", "여기서 무슨 일이 있었어요?", "정말 오래됐네요.", "가이드 투어가 있어요?", "몇 시에 닫아요?"],
    d: [["성문 앞에서", "가이드가 설명을 시작해요", ["성", "오래된", "왕"],
      "이 성은 오백 년 됐어요.", ["와, 정말 오래됐다고 말해 보세요", "와, 정말 오래됐네요!"],
      "질문 있으세요?", ["여기 누가 살았냐고 물어보세요", "여기 누가 살았어요?"],
      "왕과 가족이 살았어요.", ["안에 들어가도 되냐고 물어보세요", "안에 들어가도 돼요?"],
      "네, 하지만 사진은 안 돼요.", ["알겠다고, 고맙다고 말해 보세요", "알겠어요, 고맙습니다."]]] },
  { id: "f-ai", level: "FUN", category: "fun", emoji: "🤖", color: "#DDEFF8", title: "AI 이야기", desc: "요즘 뭐 할 때 써?",
    role: ["friend curious about AI tools", "AI를 자주 쓰는 사람", "AI를 어떻게 쓰는지 이야기하기"],
    p: ["AI한테 물어보자.", "이 앱은 어떻게 써?", "비밀번호를 잊어버렸어.", "와이파이 있어요?", "이거 번역해 줘.", "배터리가 다 됐어."],
    d: [["요즘 쓰는 앱", "친구가 내 휴대폰을 보고 물어요", ["번역하다", "매일", "확인하다"],
      "너 AI 써?", ["응, 매일 쓴다고 말해 보세요", "응, 매일 써."],
      "뭐 할 때 써?", ["번역할 때 쓴다고 말해 보세요", "번역할 때 써."],
      "항상 맞아?", ["아니, 가끔 틀린다고 말해 보세요", "아니, 가끔 틀려."],
      "그럼 어떻게 해?", ["다시 확인한다고 말해 보세요", "다시 확인해."]]] },
  ];
  const cut = window.FUN_CUT;
  // sits: 상황을 바꿔야 하는 언어(고대 그리스어·나바호어)만 자기 뼈대를 넘겨요
  window.FUN_TALK = (src, sits) => window.TALK_FILL(sits || SITS)(src.trim().split("\n").map((line) => {
    const cells = line.slice(2).split("|").map((x) => cut(x.trim()));
    if (line[0] === "M") cells.slice().forEach((x) => FUN_READ[x] && cells.push(FUN_READ[x]));
    return line[0] + " " + cells.join("|");
  }).join("\n"));
})();

/* 언어마다 같은 짜임으로 더하는 회화 4개 + 문법 3과.
   FUN_PLUS(코드, `7줄`, 바꿀 말) — 1~4줄: 시장·길·식당·숙소 (표현4 # 낱말3 # 상대 # 나 …)
   5줄: 묻는 말 6개 [답] · 6줄: 숫자 1~10, 100 · 7줄: 과거|지금|앞으로 × 3 */
window.FUN_PLUS = function (code, src, o = {}) {
  const fr = o.fruit || "사과", fish = o.fish || "생선", dr = o.drink || "커피";
  const it = (w, a, b) => w + ((w.charCodeAt(w.length - 1) - 44032) % 28 ? a : b); // 받침에 맞는 조사
  const T = (id, emoji, color, title, desc, role, p, d) => ({ id, level: "FUN", category: "fun", emoji, color, title, desc, role, p, d: [d] });
  const SITS = [
    T("f-market", "🧺", "#FBEBD3", "시장에서", "과일 사고 값 깎기", ["cheerful market seller", "손님", "과일 값을 묻고 사기"],
      ["얼마예요?", "너무 비싸요.", o.fresh || "신선해요?", "이걸로 할게요."],
      ["과일 가게", "달콤한 향기가 나는 가게 앞이에요", [fr, o.bread || "빵", o.dear || "비싼"],
        "안녕하세요! 뭐 찾으세요?", [`${it(fr, "을", "를")} 찾는다고 말해 보세요`, `${it(fr, "을", "를")} 찾아요.`],
        `이 ${it(fr, "은", "는")} 아주 달아요.`, ["얼마냐고 물어보세요", "얼마예요?"],
        `다섯 개에 ${it(o.price, "이에요", "예요")}.`, ["조금 비싸다고 말해 보세요", "조금 비싸요."],
        "그럼 여섯 개 드릴게요!", ["좋다고, 사겠다고 말해 보세요", "좋아요, 살게요!"]]),
    T("f-way", "🧭", "#DDEFF8", "길 묻기", "시장까지 가는 길", ["kind passer-by", "길을 잃은 여행자", "시장 가는 길 물어보기"],
      ["시장은 어디예요?", "길을 잃었어요.", "걸어서 갈 수 있어요?", "왼쪽이에요, 오른쪽이에요?"],
      ["낯선 골목", "두리번거리는데 누가 말을 걸어요", ["왼쪽", "오른쪽", "가까이"],
        "도와 드릴까요?", ["네, 길을 잃었다고 말해 보세요", "네, 길을 잃었어요."],
        "어디 가세요?", ["시장에 간다고 말해 보세요", "시장에 가요."],
        "곧장 가다가 왼쪽이에요.", ["머냐고 물어보세요", "멀어요?"],
        "아니요, 가까워요.", ["정말 고맙다고 말해 보세요", "정말 고맙습니다!"]]),
    T("f-eat", "🍲", "#F9E3DC", "식당에서", "따뜻한 저녁 한 끼", ["friendly waiter", "손님", "음식과 마실 것 주문하기"],
      ["배고파요.", "물 주세요.", "저는 고기를 안 먹어요.", "정말 맛있었어요!"],
      ["저녁 식사", "창가 자리에 앉았어요", ["수프", fish, "물"],
        "안녕하세요! 뭐 드시겠어요?", [`${it(fish, "을", "를")} 달라고 말해 보세요`, `${fish} 주세요.`],
        "마실 것은요?", ["물을 달라고 말해 보세요", "물 주세요."],
        "맛이 어때요?", ["아주 맛있다고 말해 보세요", "아주 맛있어요!"],
        "더 드릴까요?", ["고맙지만 배부르다고 말해 보세요", "아니요, 고맙습니다. 배불러요."]]),
    T("f-stay", "🛏️", "#E7E3F7", "숙소에서", "이틀 밤 묵기", ["innkeeper", "여행자", "방을 구하고 열쇠 받기"],
      ["방 있어요?", "제 방은 어디예요?", "아침 식사는 언제예요?", "열쇠 주세요."],
      ["늦은 저녁 도착", "작은 숙소에 들어왔어요", ["방", "밤", "열쇠"],
        "어서 오세요!", ["인사하고 방이 있냐고 물어보세요", "안녕하세요, 방 있어요?"],
        "네. 며칠 밤이요?", ["이틀 밤이라고 말해 보세요", "이틀 밤이요."],
        "여기 열쇠예요.", ["방이 어디냐고 물어보세요", "방은 어디예요?"],
        "위층이에요. 안녕히 주무세요!", ["잘 자라고 인사해 보세요", "안녕히 주무세요!"]]),
  ];
  const L = src.trim().split("\n");
  const talk = L.slice(0, 4).map((l) => {
    const c = l.split("#");
    return ["P " + c[0], "K " + c[1], ...c.slice(2).map((x, i) => (i % 2 ? "M " : "T ") + x)].join("\n");
  }).join("\n");
  window.FUN_TALK(talk, SITS);

  const cells = (l) => l.split("|").map((x) => { const m = x.match(/^(.*?)\s*\{(.*)\}$/); return m ? { t: m[1], r: m[2], raw: x } : { t: x, r: "", raw: x }; });
  const show = (x) => x.t + (x.r ? " " + x.r : "");
  const pick = (all, i, step) => { const out = []; for (let k = 1; out.length < 3 && k < all.length * 2; k++) { const y = all[(i + k * step) % all.length]; if (y !== all[i] && !out.includes(y)) out.push(y); } return out; };
  const C = (q, ko, ans, wrong, e, k) => { const a = k % 4, op = wrong.slice(); op.splice(a, 0, ans); return { t: "c", q, ko, o: op, a, e }; };
  const W = (q, ko, x, e) => ({ t: "w", q, ko, a: x.r ? [x.r, x.t] : [x.t], e });
  const add = (id, emoji, title, sub, sec, ex) => {
    if (window.GG && ex.length > 10) GG.add(id, ex.slice(10));
    window.GRAMMAR.push({ id, level: "FUN", emoji, title, sub, sections: [sec], exercises: ex.slice(0, 10) });
  };

  // ① 묻는 말
  const KQ = ["이게 뭐예요?", "누구세요?", "시장은 어디예요?", "언제 가요?", "왜 여기 있어요?", "얼마예요?"], KW = ["무엇", "누구", "어디", "언제", "왜", "얼마"];
  const br = (x) => (x.match(/\[(.*?)\]/) || [])[1] || "", un = (x) => x.replace(/[[\]]/g, "");
  const Q = cells(L[4]).map((x) => ({ t: br(x.t), r: br(x.r), s: un(x.t), sr: un(x.r), g: x.t.replace(/\[.*?\]/, "___"), gr: x.r.replace(/\[.*?\]/, "___") }));
  const low = Q.map((x) => ({ t: x.t.toLocaleLowerCase(), r: x.r.toLowerCase() }));
  const lt = low.map((x) => x.t);
  add(code + "-f-q6", "❓", "묻는 말 여섯 개", "무엇 · 누구 · 어디", {
    h: "이 여섯 개면 뭐든 물어볼 수 있어요", p: [], table: { head: ["말", "뜻"], rows: low.map((x, i) => [show(x), KW[i]]) },
    examples: Q.map((x, i) => [window.FUN_CUT(x.s + (x.sr ? " {" + x.sr + "}" : "")), KQ[i]]),
  }, [...Q.map((x, i) => C(x.g, KQ[i], lt[i], pick(lt, i, i % 2 ? 1 : 5), `${show(low[i])} · ${KW[i]}`, i)),
    ...Q.map((x, i) => W(x.gr || x.g, KQ[i], low[i], `${KW[i]} · ${show(low[i])}`))]);

  // ② 숫자
  const N = cells(L[5]), V = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 100], nt = N.map((x) => x.t);
  add(code + "-f-n10", "🔢", "하나부터 백까지", "물건 살 때 바로 쓰는 숫자", {
    h: "소리 내어 세어 보세요", p: [], table: { head: ["숫자", "말"], rows: N.map((x, i) => [String(V[i]), show(x)]) },
  }, [...[2, 6, 3, 8, 10, 5, 7].map((i, k) => C(`${V[i]} = ___`, "어떤 숫자일까요?", nt[i], pick(nt, i, k % 2 ? 3 : 2), `${V[i]} · ${show(N[i])}`, k)),
    ...[0, 4, 9, 1, 3].map((i) => W(`${V[i]} = ___`, "숫자를 글로 써 보세요", N[i], `${V[i]} · ${show(N[i])}`))]);

  // ③ 때
  const KT = ["마셨어요", "마셔요", "마실 거예요"].map((x) => it(dr, "을 ", "를 ") + x + ".").concat(["시장에 갔어요.", "시장에 가요.", "시장에 갈 거예요.", "책을 읽었어요.", "책을 읽어요.", "책을 읽을 거예요."]);
  const WH = ["과거", "지금", "미래"], H = cells(L[6]), ht = H.map((x) => x.t);
  add(code + "-f-when", "⏳", "했어요, 해요, 할 거예요", "과거 · 지금 · 미래", {
    h: "같은 말이 때에 따라 이렇게 바뀌어요", p: [], table: { head: ["때", KT[1]], rows: [0, 1, 2].map((i) => [WH[i], show(H[i])]) },
    examples: H.slice(3).map((x, i) => [window.FUN_CUT(x.raw), KT[i + 3]]),
  }, [...H.map((x, i) => { const b = i - (i % 3), same = [b, b + 1, b + 2].filter((y) => y !== i).map((y) => ht[y]); return C(KT[i], WH[i % 3], x.t, [...same, ht[(i + 3) % 9]], `${WH[i % 3]} · ${show(x)}`, i); }),
    ...[1, 3, 8].map((i) => W("___", KT[i], H[i], `${WH[i % 3]} · ${show(H[i])}`))]);
};
/* 📖 아주 짧은 글 다섯 편. FUN_READS(`제목|문장 다섯 개 …`) 다섯 줄 → READINGS (레벨 FUN) */
window.FUN_READS = function (src) {
  const R = [
    { id: "rd-f-morning", emo: "🌅", t: "나의 아침", ko: ["나는 일찍 일어나요.", "물을 마시고 빵을 먹어요.", "창가에 새 한 마리가 있어요.", "오늘은 날씨가 좋아요.", "나는 시장에 가요."],
      q: [["무엇을 마셔요?", "물", "우유", "차"], ["나는 어디에 가요?", "시장", "바다", "학교"]] },
    { id: "rd-f-bowl", emo: "🥣", t: "공방에서", ko: ["나는 작은 그릇을 만들어요.", "그릇은 파란색이에요.", "선생님이 미소 지어요.", "“아주 예뻐요!”라고 말해요.", "이 그릇은 엄마에게 줄 거예요."],
      q: [["그릇은 무슨 색이에요?", "파란색", "빨간색", "하얀색"], ["그릇을 누구에게 줄 거예요?", "엄마", "선생님", "친구"]] },
    { id: "rd-f-picture", emo: "🖼️", t: "오래된 그림", ko: ["이것은 오래된 그림이에요.", "그림 속에 우리 할머니가 있어요.", "할머니는 젊고 아름다워요.", "옛날에 할머니는 바닷가에 살았어요.", "나는 이 그림을 좋아해요."],
      q: [["그림 속에 누가 있어요?", "할머니", "엄마", "선생님"], ["할머니는 옛날에 어디에 살았어요?", "바닷가", "산속", "시장 옆"]] },
    { id: "rd-f-rain", emo: "☔", t: "비 오는 날", ko: ["비가 와요.", "나는 집에 있어요.", "친구가 와요.", "우리는 빵을 먹어요.", "우리는 함께 웃어요."],
      q: [["나는 어디에 있어요?", "집", "시장", "학교"], ["우리는 무엇을 먹어요?", "빵", "생선", "사과"]] },
    { id: "rd-f-night", emo: "🌙", t: "밤", ko: ["밤이에요.", "달이 커요.", "별이 많아요.", "고양이가 자요.", "이제 나도 자요."],
      q: [["달은 어때요?", "커요", "작아요", "안 보여요"], ["누가 자고 있어요?", "고양이", "새", "강아지"]] },
  ];
  window.READINGS = src.trim().split("\n").map((l, i) => { const [title, ...s] = l.split("|").map((x) => FUN_CUT(x.trim())); return { ...R[i], lv: "FUN", title, s }; });
};
