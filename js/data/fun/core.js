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
