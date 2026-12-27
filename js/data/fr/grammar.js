/* 프랑스어 문법 레슨 — A1 */
window.GRAMMAR = [
  {
    id: "fr-etre-avoir", level: "A1", week: 2, emoji: "🧱", title: "être & avoir", sub: "~이다 / 가지고 있다",
    sections: [
      { h: "가장 중요한 두 동사", p: ["<b>être</b>는 '~이다, ~에 있다', <b>avoir</b>는 '가지고 있다'예요. 둘 다 불규칙이라 통째로 외워요."],
        table: { head: ["주어", "être", "avoir"], rows: [["je", "suis", "ai (j'ai)"], ["tu", "es", "as"], ["il / elle / on", "est", "a"], ["nous", "sommes", "avons"], ["vous", "êtes", "avez"], ["ils / elles", "sont", "ont"]] },
        examples: [["Je suis coréenne.", "나는 한국인(여)이다."], ["Nous sommes à Paris.", "우리는 파리에 있다."], ["J'ai un chat.", "나는 고양이가 있다."]],
        tip: "je 뒤에 모음으로 시작하는 말이 오면 <b>j'</b>로 줄여요: j'ai, j'habite." },
      { h: "avoir 로 말하는 상태", p: ["한국어로 '배고프다, 몇 살이다, 춥다'는 프랑스어에서 <b>avoir + 명사</b>로 말해요."],
        table: { head: ["프랑스어", "뜻"], rows: [["avoir faim", "배고프다"], ["avoir soif", "목마르다"], ["avoir froid / chaud", "춥다 / 덥다"], ["avoir sommeil", "졸리다"], ["avoir 20 ans", "스무 살이다"], ["avoir raison", "옳다"], ["avoir peur", "무섭다"], ["avoir mal à la tête", "머리가 아프다"]] },
        examples: [["J'ai faim !", "배고파!"], ["Elle a vingt ans.", "그녀는 스무 살이다."]] },
    ],
    exercises: [
      { t: "c", q: "Nous ___ étudiants.", ko: "우리는 학생이다.", o: ["sommes", "avons", "êtes", "sont"], a: 0, e: "être: nous → <b>sommes</b>." },
      { t: "c", q: "J'___ faim.", ko: "나는 배고프다.", o: ["ai", "suis", "as", "est"], a: 0, e: "배고프다 = <b>avoir</b> faim." },
      { t: "w", q: "Elle ___ vingt ans.", ko: "그녀는 스무 살이다.", a: ["a"], e: "나이도 avoir: elle → <b>a</b>." },
      { t: "c", q: "Vous ___ fatigués ?", ko: "너희 피곤하니?", o: ["êtes", "avez", "sont", "es"], a: 0, e: "être: vous → <b>êtes</b>." },
    ],
  },
  {
    id: "fr-articles", level: "A1", week: 3, emoji: "🏷️", title: "명사의 성과 관사", sub: "le · la · l' · les · un · une · du",
    sections: [
      { h: "모든 명사는 남성 아니면 여성", p: ["프랑스어 명사는 <b>남성(m)</b>과 <b>여성(f)</b>이 있어요. 단어를 외울 때 꼭 관사와 함께 외워요."],
        table: { head: ["", "남성", "여성", "모음 앞", "복수"], rows: [["정관사 (그 ~)", "le livre", "la table", "l'école", "les livres"], ["부정관사 (어떤 ~)", "un livre", "une table", "un ami / une amie", "des livres"], ["부분관사 (약간의 ~)", "du pain", "de la soupe", "de l'eau", "des pâtes"]] },
        examples: [["Le musée est fermé.", "그 미술관은 문을 닫았다."], ["C'est une bonne idée.", "좋은 생각이야."], ["Je voudrais du fromage.", "치즈 좀 주세요."]],
        tip: "aimer·adorer·détester(좋아하다·싫어하다) 뒤에는 정관사: J'aime <b>le</b> fromage. 부정문에서는 un/une/des/du → <b>de</b>: Je n'ai pas <b>de</b> voiture." },
    ],
    exercises: [
      { t: "c", q: "___ école est grande.", ko: "그 학교는 크다.", o: ["L'", "La", "Le", "Les"], a: 0, e: "모음 앞 → <b>l'</b>." },
      { t: "c", q: "Je voudrais ___ eau.", ko: "물 좀 주세요.", o: ["de l'", "du", "de la", "des"], a: 0, e: "부분관사 + 모음 → <b>de l'</b>." },
      { t: "c", q: "Je n'ai pas ___ voiture.", ko: "나는 차가 없다.", o: ["de", "une", "la", "des"], a: 0, e: "부정문 → <b>de</b>." },
      { t: "w", q: "C'est ___ livre. (하나)", ko: "이건 책 한 권이야.", a: ["un"], e: "livre는 남성 → <b>un</b>." },
    ],
  },
  {
    id: "fr-present", level: "A1", week: 5, emoji: "⚙️", title: "현재형 (-er · -ir · -re 동사)", sub: "parler · finir · attendre",
    sections: [
      { h: "규칙 동사 세 가지", p: ["동사원형의 어미를 떼고 인칭 어미를 붙여요. 동사의 90%가 <b>-er</b> 동사예요."],
        table: { head: ["주어", "parler (-er)", "finir (-ir)", "attendre (-re)"], rows: [["je", "parle", "finis", "attends"], ["tu", "parles", "finis", "attends"], ["il / elle", "parle", "finit", "attend"], ["nous", "parlons", "finissons", "attendons"], ["vous", "parlez", "finissez", "attendez"], ["ils / elles", "parlent", "finissent", "attendent"]] },
        examples: [["Je parle un peu français.", "나는 프랑스어를 조금 한다."], ["Nous finissons à six heures.", "우리는 6시에 끝난다."], ["Elle attend le bus.", "그녀는 버스를 기다린다."]],
        tip: "-e, -es, -ent 는 소리가 나지 않아요: je parle, tu parles, ils parlent 는 발음이 같아요. 철자 주의: manger → nous <b>mangeons</b>, commencer → nous <b>commençons</b>, acheter → j'<b>achète</b>." },
    ],
    exercises: [
      { t: "c", q: "Nous ___ français.", ko: "우리는 프랑스어를 한다.", o: ["parlons", "parlez", "parlent", "parle"], a: 0, e: "nous → <b>-ons</b>." },
      { t: "c", q: "Ils ___ le travail.", ko: "그들은 일을 끝낸다.", o: ["finissent", "finent", "finit", "finissons"], a: 0, e: "-ir: ils → <b>finissent</b>." },
      { t: "w", q: "Tu ___ le bus. (attendre)", ko: "너는 버스를 기다린다.", a: ["attends"], e: "-re: tu → <b>attends</b>." },
      { t: "c", q: "Nous ___ une pizza.", ko: "우리는 피자를 먹는다.", o: ["mangeons", "mangons", "mangez", "mange"], a: 0, e: "g 소리를 지키려고 e를 넣어요 → <b>mangeons</b>." },
    ],
  },
  {
    id: "fr-negation", level: "A1", week: 2, emoji: "🚫", title: "부정문 ne … pas", sub: "Je ne parle pas · pas de · ne … jamais",
    sections: [
      { h: "동사를 ne 와 pas 로 감싸요", p: ["부정문은 <b>ne + 동사 + pas</b>예요. 모음 앞에서 ne는 <b>n'</b>이 돼요."],
        examples: [["Je ne parle pas allemand.", "나는 독일어를 못 한다."], ["Il n'aime pas le café.", "그는 커피를 좋아하지 않는다."], ["Je n'ai pas de voiture.", "나는 차가 없다."]],
        table: { head: ["표현", "뜻"], rows: [["ne … pas", "~하지 않다"], ["ne … jamais", "절대 ~하지 않다"], ["ne … plus", "더 이상 ~하지 않다"], ["ne … rien", "아무것도 ~하지 않다"], ["ne … personne", "아무도 ~하지 않다"]] },
        tip: "말할 때는 ne를 자주 빼요: Je sais pas. 하지만 글에서는 꼭 써요. 부정문에서 un/une/des/du/de la → <b>de</b>." },
    ],
    exercises: [
      { t: "c", q: "Je ___ le café.", ko: "나는 커피를 좋아하지 않는다.", o: ["n'aime pas", "ne aime pas", "aime pas ne", "ne pas aime"], a: 0, e: "모음 앞 → <b>n'</b>aime pas." },
      { t: "c", q: "Il ne fume ___.", ko: "그는 더 이상 담배를 피우지 않는다.", o: ["plus", "jamais", "rien", "pas"], a: 0, e: "더 이상 → ne … <b>plus</b>." },
      { t: "w", q: "Nous n'avons pas ___ enfants.", ko: "우리는 아이가 없다.", a: ["d'"], e: "부정문 → de, 모음 앞 <b>d'</b>." },
    ],
  },
  {
    id: "fr-adjectifs", level: "A1", week: 3, emoji: "🎨", title: "형용사 일치와 위치", sub: "un petit chat · une robe noire",
    sections: [
      { h: "명사의 성·수에 맞추기", p: ["형용사는 명사에 맞춰 여성이면 <b>-e</b>, 복수면 <b>-s</b>를 붙여요."],
        table: { head: ["남성", "여성", "남성 복수", "여성 복수"], rows: [["petit", "petite", "petits", "petites"], ["noir", "noire", "noirs", "noires"], ["rouge", "rouge", "rouges", "rouges"], ["blanc", "blanche", "blancs", "blanches"], ["beau", "belle", "beaux", "belles"], ["nouveau", "nouvelle", "nouveaux", "nouvelles"], ["vieux", "vieille", "vieux", "vieilles"]] } },
      { h: "명사 뒤가 기본, 짧은 형용사는 앞", p: ["대부분의 형용사(색깔·국적·모양)는 <b>명사 뒤</b>에 와요. 자주 쓰는 짧은 형용사 <b>beau, joli, grand, petit, bon, mauvais, nouveau, vieux, jeune</b>는 <b>명사 앞</b>에 와요."],
        examples: [["une voiture rouge", "빨간 자동차"], ["un petit chat", "작은 고양이"], ["un bel appartement", "멋진 아파트 (모음 앞 beau → bel)"]] },
    ],
    exercises: [
      { t: "c", q: "une robe ___", ko: "검은 원피스", o: ["noire", "noir", "noires", "noirs"], a: 0, e: "여성 단수 → <b>noire</b>." },
      { t: "c", q: "이 뜻에 맞는 것은?", ko: "작은 집", o: ["une petite maison", "une maison petite", "un petit maison", "une petit maison"], a: 0, e: "petit는 앞 + 여성 → <b>une petite maison</b>." },
      { t: "c", q: "un ___ hôtel", ko: "오래된 호텔", o: ["vieil", "vieux", "vieille", "vieilles"], a: 0, e: "모음 앞 남성 → <b>vieil</b>." },
    ],
  },
  {
    id: "fr-questions", level: "A1", week: 2, emoji: "❓", title: "의문문 만들기", sub: "est-ce que · 도치 · quel · où",
    sections: [
      { h: "예/아니요 질문 세 가지", p: ["같은 질문을 세 가지로 말할 수 있어요. 말할 때는 ①, 격식 있게는 ③을 써요."],
        table: { head: ["방법", "예"], rows: [["① 억양만 올리기", "Tu parles français ?"], ["② Est-ce que + 문장", "Est-ce que tu parles français ?"], ["③ 동사-주어 도치", "Parles-tu français ?"]] },
        tip: "도치할 때 동사가 모음으로 끝나고 il/elle이 오면 <b>-t-</b>를 넣어요: Parle<b>-t-</b>il français ?" },
      { h: "의문사", table: { head: ["의문사", "뜻"], rows: [["où", "어디"], ["quand", "언제; ~할 때"], ["comment", "어떻게"], ["pourquoi", "왜 (대답: parce que)"], ["qui", "누구"], ["combien", "얼마나"], ["que / qu'est-ce que", "무엇"], ["quel / quelle / quels / quelles", "어떤 (명사에 일치)"]] },
        examples: [["Où est la gare ?", "역이 어디예요?"], ["Quelle heure est-il ?", "몇 시예요?"], ["Qu'est-ce que tu fais ?", "뭐 해?"]] },
    ],
    exercises: [
      { t: "c", q: "___ heure est-il ?", ko: "몇 시예요?", o: ["Quelle", "Quel", "Quels", "Quelles"], a: 0, e: "heure는 여성 → <b>quelle</b>." },
      { t: "c", q: "___ il habite à Paris ?", ko: "그는 파리에 사니?", o: ["Est-ce qu'", "Est-ce que", "Qu'est-ce que", "Est-que"], a: 0, e: "모음 앞 → <b>est-ce qu'</b>." },
      { t: "c", q: "도치 의문문으로 맞는 것은?", ko: "그는 프랑스어를 하니?", o: ["Parle-t-il français ?", "Parle-il français ?", "Il parle-t-il français ?", "Parle il français ?"], a: 0, e: "모음 + il → <b>-t-</b>." },
    ],
  },
  {
    id: "fr-aller", level: "A1", week: 10, emoji: "🚶", title: "aller · à + 관사 · 근접미래", sub: "Je vais au musée · Je vais manger",
    sections: [
      { h: "aller (가다)", table: { head: ["주어", "aller"], rows: [["je", "vais"], ["tu", "vas"], ["il / elle", "va"], ["nous", "allons"], ["vous", "allez"], ["ils / elles", "vont"]] },
        p: ["'~에 가다'의 <b>à</b>는 정관사와 합쳐져요: à + le = <b>au</b>, à + les = <b>aux</b>. à la, à l'는 그대로예요."],
        examples: [["Je vais au cinéma.", "나는 영화관에 간다."], ["Elle va à la gare.", "그녀는 역에 간다."], ["On va à l'école.", "우리는 학교에 간다."], ["Ils vont aux États-Unis.", "그들은 미국에 간다."]] },
      { h: "근접미래: aller + 동사원형", p: ["'곧 ~할 거야'는 <b>aller 현재형 + 동사원형</b>으로 말해요. 일상 대화에서 미래를 말할 때 가장 많이 써요."],
        examples: [["Je vais manger.", "나 밥 먹을 거야."], ["Il va pleuvoir.", "비가 올 거야."], ["Nous allons visiter le Louvre demain.", "우리는 내일 루브르에 갈 거야."]] },
    ],
    exercises: [
      { t: "c", q: "Je vais ___ musée.", ko: "나는 미술관에 간다.", o: ["au", "à le", "à la", "aux"], a: 0, e: "à + le → <b>au</b>." },
      { t: "c", q: "Demain, nous ___ partir.", ko: "내일 우리는 떠날 거야.", o: ["allons", "allez", "vont", "va"], a: 0, e: "nous → <b>allons</b> + 동사원형." },
      { t: "w", q: "Ils ___ à la plage.", ko: "그들은 해변에 간다.", a: ["vont"], e: "ils → <b>vont</b>." },
    ],
  },
  {
    id: "fr-possessifs", level: "A1", week: 9, emoji: "👜", title: "소유 형용사", sub: "mon · ma · mes · son · sa · leur",
    sections: [
      { h: "명사의 성·수에 맞춰요", p: ["소유 형용사는 <b>소유자가 아니라 뒤에 오는 명사</b>의 성·수에 맞춰요. son livre는 '그의 책'도 '그녀의 책'도 돼요."],
        table: { head: ["", "남성", "여성", "복수"], rows: [["내", "mon", "ma", "mes"], ["네", "ton", "ta", "tes"], ["그·그녀의", "son", "sa", "ses"], ["우리", "notre", "notre", "nos"], ["당신·너희의", "votre", "votre", "vos"], ["그들의", "leur", "leur", "leurs"]] },
        examples: [["Ma sœur habite à Lyon.", "내 여동생은 리옹에 산다."], ["Paul aime sa voiture.", "폴은 자기 차를 좋아한다."], ["mon amie", "내 친구 (여) — 모음 앞 여성은 mon"]],
        tip: "모음으로 시작하는 여성 명사 앞에서는 ma/ta/sa 대신 <b>mon/ton/son</b>: mon école, son amie." },
    ],
    exercises: [
      { t: "c", q: "Marie cherche ___ sac.", ko: "마리는 자기 가방을 찾는다.", o: ["son", "sa", "ses", "leur"], a: 0, e: "sac은 남성 → <b>son</b> (마리가 여자여도)." },
      { t: "c", q: "C'est ___ école.", ko: "이건 내 학교야.", o: ["mon", "ma", "mes", "mon'"], a: 0, e: "모음 앞 여성 → <b>mon</b>." },
      { t: "w", q: "Ce sont ___ enfants. (그들의)", ko: "이 아이들은 그들의 아이들이다.", a: ["leurs"], e: "복수 → <b>leurs</b>." },
    ],
  },
];
