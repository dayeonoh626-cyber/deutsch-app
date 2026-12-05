/* 프랑스어 문법 레슨 — A2 추가 (가벼운학습지 A2 커리큘럼에 맞춰 보충) */
window.GRAMMAR = (window.GRAMMAR || []).concat([
  {
    id: "fr-poss-pron", level: "A2", week: 19, emoji: "🫴", title: "소유대명사 · lequel", sub: "le mien · la tienne · lequel ?",
    sections: [
      { h: "내 것, 네 것…", p: ["'소유형용사 + 명사'를 한 단어로 바꿔요. 소유자가 아니라 <b>가리키는 명사의 성·수</b>에 맞춰요."],
        table: { head: ["", "남성 단수", "여성 단수", "남성 복수", "여성 복수"], rows: [["내 것", "le mien", "la mienne", "les miens", "les miennes"], ["네 것", "le tien", "la tienne", "les tiens", "les tiennes"], ["그(녀)의 것", "le sien", "la sienne", "les siens", "les siennes"], ["우리 것", "le nôtre", "la nôtre", "les nôtres", "les nôtres"], ["당신(들)의 것", "le vôtre", "la vôtre", "les vôtres", "les vôtres"], ["그들의 것", "le leur", "la leur", "les leurs", "les leurs"]] },
        examples: [["Ce n'est pas mon sac, c'est le tien.", "이건 내 가방이 아니라 네 거야."], ["Ta voiture est rouge, la mienne est noire.", "네 차는 빨간색이고 내 차는 검정이야."]] },
      { h: "어느 것? lequel", p: ["여러 개 중 '어느 것'을 물을 때 <b>lequel</b>을 써요. 가리키는 명사에 맞춰 lequel · laquelle · lesquels · lesquelles."],
        examples: [["— Passe-moi un stylo. — Lequel ?", "— 펜 하나 줘. — 어느 거?"], ["Laquelle de ces robes tu préfères ?", "이 원피스들 중 어느 게 좋아?"]],
        tip: "명사 앞에서는 의문형용사 quel: <b>Quel</b> livre ? / 명사 없이 혼자 → <b>Lequel</b> ?" },
    ],
    exercises: [
      { t: "c", q: "C'est ta clé ? — Oui, c'est ___.", ko: "네 열쇠야? — 응, 내 거야.", o: ["la mienne", "le mien", "ma", "la tienne"], a: 0, e: "clé(f) → <b>la mienne</b>" },
      { t: "c", q: "Il y a deux films. ___ tu veux voir ?", ko: "영화가 두 개 있어. 어느 걸 보고 싶어?", o: ["Lequel", "Laquelle", "Quel", "Lesquels"], a: 0, e: "film(m) → <b>Lequel</b>" },
      { t: "w", q: "Nos enfants et ___ jouent ensemble. (그들의 것)", ko: "우리 아이들과 그들의 아이들이 함께 논다.", a: ["les leurs"], e: "복수 → <b>les leurs</b>" },
    ],
  },
  {
    id: "fr-imperatif", level: "A2", week: 24, emoji: "📢", title: "명령법과 대명사 순서", sub: "Parle ! · Donne-le-moi · Ne t'inquiète pas",
    sections: [
      { h: "명령형 만들기", p: ["현재형에서 <b>주어를 빼면</b> 명령형이에요. tu, nous, vous 세 가지만 있어요. <b>-er 동사의 tu 형은 s를 빼요</b> (aller → va)."],
        table: { head: ["원형", "tu", "nous (~하자)", "vous"], rows: [["parler", "parle", "parlons", "parlez"], ["finir", "finis", "finissons", "finissez"], ["prendre", "prends", "prenons", "prenez"], ["aller", "va", "allons", "allez"], ["être", "sois", "soyons", "soyez"], ["avoir", "aie", "ayons", "ayez"]] },
        examples: [["Écoute bien !", "잘 들어!"], ["Allons au café !", "카페 가자!"], ["Ne parlez pas trop vite.", "너무 빨리 말하지 마세요."]] },
      { h: "명령문에서 대명사 위치", p: ["<b>긍정</b> 명령: 대명사를 동사 <b>뒤</b>에 하이픈으로 붙이고 me·te → <b>moi·toi</b>. <b>부정</b> 명령: 평소처럼 동사 <b>앞</b>."],
        table: { head: ["긍정", "부정"], rows: [["Donne-le-moi !", "Ne me le donne pas !"], ["Lève-toi !", "Ne te lève pas !"], ["Achète-les !", "Ne les achète pas !"], ["Vas-y !", "N'y va pas !"], ["Prends-en !", "N'en prends pas !"]] },
        tip: "va, achète 처럼 s가 빠진 형태 뒤에 y·en이 오면 발음 때문에 s를 다시 붙여요: <b>Vas-y</b>, <b>Achètes-en</b>." },
    ],
    exercises: [
      { t: "c", q: "___ tes devoirs !", ko: "숙제 해!", o: ["Fais", "Fait", "Faire", "Faites-tu"], a: 0, e: "faire → tu <b>fais</b>" },
      { t: "c", q: "Ne ___ pas !", ko: "걱정하지 마!", o: ["t'inquiète", "inquiète-toi", "toi inquiète", "te inquiète"], a: 0, e: "부정 → ne <b>t'</b>inquiète pas" },
      { t: "w", q: "___ ! On va rater le train ! (se dépêcher, tu)", ko: "서둘러! 기차 놓치겠어!", a: ["Dépêche-toi", "dépêche-toi"], e: "긍정 → <b>Dépêche-toi</b>" },
    ],
  },
  {
    id: "fr-relatifs", level: "A2", week: 25, emoji: "🔗", title: "관계대명사 qui · que · où · dont", sub: "l'ami qui… · le livre que… · la ville où…",
    sections: [
      { h: "두 문장을 하나로", p: ["앞의 명사(선행사)를 설명하는 문장을 이어 붙여요. 뒤 문장에서 그 명사가 어떤 역할인지에 따라 골라요."],
        table: { head: ["관계대명사", "역할", "예"], rows: [["qui", "주어 (뒤에 바로 동사)", "J'ai une amie qui habite à Lyon."], ["que (qu')", "직접목적어 (뒤에 주어 + 동사)", "Le livre que je lis est génial."], ["où", "장소·시간", "La ville où j'habite · le jour où…"], ["dont", "de + 명사를 대신", "Le film dont je parle (parler de)"]] },
        examples: [["C'est le peintre qui a fait ce tableau.", "이 그림을 그린 화가다."], ["La robe que tu portes est jolie.", "네가 입은 원피스 예쁘다."], ["C'est l'atelier où je travaille.", "여기가 내가 일하는 작업실이야."], ["Voici le pinceau dont j'ai besoin.", "여기 내가 필요한 붓이 있어."]],
        tip: "dont 과 자주 쓰는 표현: parler de, avoir besoin de, avoir envie de, être fier de, se souvenir de, se servir de." },
    ],
    exercises: [
      { t: "c", q: "La fille ___ chante est ma sœur.", ko: "노래하는 여자아이가 내 동생이다.", o: ["qui", "que", "dont", "où"], a: 0, e: "주어 → <b>qui</b>" },
      { t: "c", q: "Le musée ___ nous allons est fermé.", ko: "우리가 가는 미술관은 닫았다.", o: ["où", "que", "qui", "dont"], a: 0, e: "장소 → <b>où</b>" },
      { t: "w", q: "C'est le livre ___ tout le monde parle.", ko: "모두가 이야기하는 책이다.", a: ["dont"], e: "parler de → <b>dont</b>" },
    ],
  },
  {
    id: "fr-celui", level: "A2", week: 27, emoji: "☝️", title: "지시대명사 celui · celle", sub: "celui-ci · celle de Marie · ceux qui…",
    sections: [
      { h: "이것, 그것, ~의 것", p: ["'지시형용사 + 명사'를 대신해요. 혼자 쓰지 않고 <b>-ci / -là</b>, <b>de + 명사</b>, <b>qui / que</b> 와 함께 써요."],
        table: { head: ["", "단수", "복수"], rows: [["남성", "celui", "ceux"], ["여성", "celle", "celles"]] },
        examples: [["— Quel gâteau ? — Celui-ci.", "— 어떤 케이크? — 이거."], ["Ce n'est pas ma veste, c'est celle de Léa.", "이건 내 재킷이 아니라 레아 거야."], ["Ceux qui veulent venir sont les bienvenus.", "오고 싶은 사람은 환영이야."]],
        tip: "막연한 '~하는 것'은 성이 없는 <b>ce</b>: Ce que tu dis est vrai. (네가 하는 말은 사실이다)" },
    ],
    exercises: [
      { t: "c", q: "J'aime ces chaussures, mais je préfère ___-là.", ko: "이 신발도 좋지만 저게 더 좋아.", o: ["celles", "ceux", "celle", "ces"], a: 0, e: "chaussures(f pl) → <b>celles</b>" },
      { t: "c", q: "Mon vélo est vieux, ___ de Paul est neuf.", ko: "내 자전거는 낡았고 폴의 것은 새것이다.", o: ["celui", "celle", "ce", "le sien"], a: 0, e: "vélo(m) → <b>celui</b> de" },
      { t: "w", q: "___ qui travaillent ici sont sympas. (그들)", ko: "여기서 일하는 사람들은 친절하다.", a: ["Ceux", "ceux"], e: "남성/혼성 복수 → <b>Ceux</b>" },
    ],
  },
  {
    id: "fr-accord-pp", level: "A2", week: 27, emoji: "🧷", title: "과거분사 일치 (avoir)", sub: "je l'ai vue · la robe que j'ai achetée",
    sections: [
      { h: "직접목적어가 앞에 오면 일치", p: ["avoir 복합과거는 보통 일치하지 않아요. 하지만 <b>직접목적어가 avoir 앞에</b> 오면 과거분사를 그 목적어의 성·수에 맞춰요."],
        table: { head: ["목적어 위치", "예", "일치"], rows: [["동사 뒤", "J'ai acheté la robe.", "✗ acheté"], ["대명사 l' / les", "Je l'ai achetée.", "✓ +e"], ["관계대명사 que", "La robe que j'ai achetée", "✓ +e"], ["의문 quel(le)s", "Quelles photos as-tu prises ?", "✓ +es"]] },
        examples: [["— Tu as vu Marie ? — Oui, je l'ai vue.", "— 마리 봤어? — 응, 봤어."], ["Les lettres qu'il a écrites sont belles.", "그가 쓴 편지들은 아름답다."]],
        tip: "être 를 쓰는 동사는 항상 주어에 일치 (elle est partie). 간접목적어(lui, leur)나 en 이 앞에 있을 때는 일치하지 않아요." },
    ],
    exercises: [
      { t: "c", q: "Ces fleurs, je les ai ___ au marché.", ko: "이 꽃들, 시장에서 샀어.", o: ["achetées", "acheté", "achetés", "achetée"], a: 0, e: "les(fleurs, f pl) 앞 → <b>achetées</b>" },
      { t: "c", q: "J'ai ___ une lettre.", ko: "나는 편지를 썼다.", o: ["écrit", "écrite", "écrits", "écrites"], a: 0, e: "목적어가 뒤 → 일치 ✗" },
      { t: "w", q: "La photo que tu as ___ est belle. (prendre)", ko: "네가 찍은 사진 예쁘다.", a: ["prise"], e: "que(= photo, f) → <b>prise</b>" },
    ],
  },
  {
    id: "fr-pqp", level: "A2", week: 30, emoji: "⏪", title: "대과거 (plus-que-parfait)", sub: "j'avais déjà mangé",
    sections: [
      { h: "과거보다 더 과거", p: ["과거의 어떤 때보다 <b>먼저 끝나 있던 일</b>을 말해요. avoir / être 의 <b>반과거</b> + 과거분사."],
        table: { head: ["주어", "avoir 동사 (manger)", "être 동사 (partir)"], rows: [["je", "j'avais mangé", "j'étais parti(e)"], ["tu", "tu avais mangé", "tu étais parti(e)"], ["il / elle", "il avait mangé", "elle était partie"], ["nous", "nous avions mangé", "nous étions partis"], ["vous", "vous aviez mangé", "vous étiez parti(e)s"], ["ils / elles", "ils avaient mangé", "elles étaient parties"]] },
        examples: [["Quand je suis arrivée, le film avait déjà commencé.", "내가 도착했을 때 영화는 이미 시작했었다."], ["Il était fatigué parce qu'il avait mal dormi.", "그는 잠을 잘 못 자서 피곤했다."]],
        tip: "Si + 대과거 + 조건법 과거 = 과거 사실과 반대: Si j'<b>avais su</b>, je serais venue. (알았더라면 왔을 텐데)" },
    ],
    exercises: [
      { t: "c", q: "Quand nous sommes arrivés, ils ___ déjà partis.", ko: "우리가 도착했을 때 그들은 이미 떠났었다.", o: ["étaient", "avaient", "sont", "seront"], a: 0, e: "partir → être 반과거 <b>étaient</b>" },
      { t: "w", q: "J'___ déjà vu ce film. (avoir, 대과거)", ko: "나는 그 영화를 이미 봤었다.", a: ["avais"], e: "<b>avais</b> vu" },
    ],
  },
  {
    id: "fr-futur-ant", level: "A2", week: 32, emoji: "⏩", title: "전미래 (futur antérieur)", sub: "quand j'aurai fini",
    sections: [
      { h: "미래에 먼저 끝나 있을 일", p: ["미래의 다른 일보다 <b>먼저 끝날 일</b>을 말해요. avoir / être 의 <b>단순미래</b> + 과거분사. quand, dès que, après que, lorsque 뒤에 자주 와요."],
        table: { head: ["주어", "avoir 동사 (finir)", "être 동사 (arriver)"], rows: [["je", "j'aurai fini", "je serai arrivé(e)"], ["tu", "tu auras fini", "tu seras arrivé(e)"], ["il / elle", "il aura fini", "elle sera arrivée"], ["nous", "nous aurons fini", "nous serons arrivés"], ["vous", "vous aurez fini", "vous serez arrivé(e)s"], ["ils / elles", "ils auront fini", "elles seront arrivées"]] },
        examples: [["Je t'appellerai quand j'aurai fini.", "다 끝내면 전화할게."], ["Dès qu'elle sera arrivée, on partira.", "그녀가 도착하자마자 출발할 거야."], ["Dans un mois, j'aurai terminé ce tableau.", "한 달 후면 이 그림을 다 그렸을 거야."]] },
    ],
    exercises: [
      { t: "c", q: "Quand tu ___ tes devoirs, tu pourras jouer.", ko: "숙제 다 하면 놀아도 돼.", o: ["auras fait", "as fait", "feras", "avais fait"], a: 0, e: "먼저 끝날 일 → <b>auras fait</b>" },
      { t: "w", q: "Dès que nous ___ arrivés, je t'écrirai. (être)", ko: "우리가 도착하면 바로 연락할게.", a: ["serons"], e: "<b>serons</b> arrivés" },
    ],
  },
  {
    id: "fr-conditionnel", level: "A2", week: 33, emoji: "💭", title: "조건법 현재 · 과거", sub: "je voudrais · si j'avais… je ferais",
    sections: [
      { h: "만드는 법", p: ["<b>미래 어간</b> + <b>반과거 어미</b>(-ais, -ais, -ait, -ions, -iez, -aient). 불규칙 어간도 미래와 같아요 (ser-, aur-, ir-, fer-, pourr-, voudr-…)."],
        table: { head: ["주어", "parler", "être", "pouvoir"], rows: [["je", "parlerais", "serais", "pourrais"], ["tu", "parlerais", "serais", "pourrais"], ["il / elle", "parlerait", "serait", "pourrait"], ["nous", "parlerions", "serions", "pourrions"], ["vous", "parleriez", "seriez", "pourriez"], ["ils / elles", "parleraient", "seraient", "pourraient"]] } },
      { h: "언제 쓰나요?", table: { head: ["쓰임", "예"], rows: [["공손한 부탁", "Je voudrais un café. · Pourriez-vous m'aider ?"], ["조언", "Tu devrais te reposer."], ["바람", "J'aimerais voyager au Japon."], ["가정 (Si + 반과거)", "Si j'avais le temps, je peindrais plus."], ["과거 가정 (Si + 대과거, 조건법 과거)", "Si j'avais su, je serais venue."], ["후회·비난", "Tu aurais dû me le dire !"]] },
        tip: "si 뒤에는 절대 조건법을 쓰지 않아요: Si j'<b>avais</b> (✓) / Si j'aurais (✗)." },
    ],
    exercises: [
      { t: "c", q: "Si j'étais riche, j'___ une maison à Nice.", ko: "부자라면 니스에 집을 살 텐데.", o: ["achèterais", "achèterai", "achetais", "achète"], a: 0, e: "Si + 반과거, <b>조건법</b>" },
      { t: "c", q: "Tu ___ voir un médecin.", ko: "병원에 가 보는 게 좋겠어.", o: ["devrais", "devras", "dois", "devais"], a: 0, e: "조언 → <b>devrais</b>" },
      { t: "w", q: "Si j'avais le temps, je ___ plus souvent. (peindre)", ko: "시간이 있다면 더 자주 그림을 그릴 텐데.", a: ["peindrais"], e: "peindr- + ais → <b>peindrais</b>" },
    ],
  },
  {
    id: "fr-gerondif", level: "A2", week: 34, emoji: "🎧", title: "제롱디프 (en + -ant)", sub: "en marchant · en écoutant",
    sections: [
      { h: "~하면서 · ~하면 · ~해서", p: ["<b>en + 현재분사</b>. 현재분사는 현재형 nous 형태에서 -ons 를 빼고 <b>-ant</b>를 붙여요. 주어는 문장의 주어와 같아야 해요."],
        table: { head: ["원형", "nous", "현재분사"], rows: [["parler", "parlons", "parlant"], ["finir", "finissons", "finissant"], ["faire", "faisons", "faisant"], ["manger", "mangeons", "mangeant"], ["être", "(예외)", "étant"], ["avoir", "(예외)", "ayant"], ["savoir", "(예외)", "sachant"]] },
        examples: [["Je dessine en écoutant de la musique.", "나는 음악을 들으면서 그림을 그린다. (동시)"], ["En prenant le métro, tu arriveras plus vite.", "지하철을 타면 더 빨리 도착할 거야. (조건)"], ["Il s'est blessé en faisant du sport.", "그는 운동하다가 다쳤다. (때)"], ["C'est en forgeant qu'on devient forgeron.", "대장장이는 쇠를 두드리면서 된다. (해 보면서 배운다)"]] },
    ],
    exercises: [
      { t: "c", q: "Elle chante ___ la vaisselle.", ko: "그녀는 설거지하면서 노래한다.", o: ["en faisant", "en faire", "faisant", "en fait"], a: 0, e: "en + <b>faisant</b>" },
      { t: "w", q: "J'ai appris le français en ___ des films. (regarder)", ko: "나는 영화를 보면서 프랑스어를 배웠다.", a: ["regardant"], e: "<b>regardant</b>" },
    ],
  },
]);
