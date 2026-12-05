/* 프랑스어 문법 레슨 — C1 */
window.GRAMMAR = (window.GRAMMAR || []).concat([
  {
    id: "fr-subj-imparfait", level: "C1", emoji: "🏛️", title: "접속법 반과거·대과거 (문어)", sub: "qu'il fût · qu'il eût fini · j'eusse aimé",
    sections: [
      { h: "알아보기만 하면 돼요", p: ["고전 문학·격식 있는 글에만 나오는 형태예요. 오늘날 말과 일반 글에서는 접속법 현재·과거로 바꿔 써요.", "만드는 법: 단순과거 il 형태에 <b>^</b> 를 얹고 <b>t</b>: il parla → qu'il <b>parlât</b>, il finit → qu'il <b>finît</b>, il fut → qu'il <b>fût</b>."],
        table: { head: ["원형", "단순과거", "접속법 반과거"], rows: [["être", "il fut", "qu'il fût"], ["avoir", "il eut", "qu'il eût"], ["faire", "il fit", "qu'il fît"], ["venir", "il vint", "qu'il vînt"], ["pouvoir", "il put", "qu'il pût"], ["parler", "il parla", "qu'il parlât"]] } },
      { h: "접속법 대과거와 조건법 과거 제2형", p: ["<b>qu'il eût fini</b> = qu'il ait fini (문어)", "<b>j'eusse aimé</b>, <b>il eût fallu</b>, <b>il eût été</b> = 조건법 과거 (j'aurais aimé, il aurait fallu)"],
        examples: [["Bien qu'il fût tard, ils continuaient à parler.", "늦었지만 그들은 계속 이야기했다."], ["Il eût été préférable de se taire.", "입을 다무는 게 나았을 것이다."]],
        tip: "fut(단순과거) vs fût(접속법 반과거) — 악상 하나로 뜻이 달라져요!" },
    ],
    exercises: [
      { t: "c", q: "Il fallait qu'elle ___ la vérité. (문어)", ko: "그녀는 진실을 말해야 했다.", o: ["dît", "dit", "dise", "disait"], a: 0, e: "il dit → qu'il <b>dît</b>" },
      { t: "c", q: "« qu'il eût » = ?", ko: "", o: ["qu'il ait (avoir)", "qu'il soit", "il a eu", "il aurait"], a: 0, e: "avoir 접속법 반과거" },
      { t: "w", q: "Bien qu'il ___ malade, il travaillait. (être, 문어)", ko: "그는 아팠지만 일했다.", a: ["fût"], e: "<b>fût</b>" },
    ],
  },
  {
    id: "fr-ne-expletif", level: "C1", emoji: "🫥", title: "허사 ne 와 ne 단독 부정", sub: "Je crains qu'il ne vienne · je ne saurais",
    sections: [
      { h: "허사 ne (부정 아님!)", p: ["격식 있는 문장에서 특정 표현 뒤에 <b>ne</b>를 넣지만 부정의 뜻은 없어요. 빼도 문법적으로 맞아요."],
        table: { head: ["표현", "예", "뜻"], rows: [["craindre / avoir peur que", "Je crains qu'il ne pleuve.", "비가 올까 봐 걱정이다"], ["avant que", "Pars avant qu'il ne soit trop tard.", "너무 늦기 전에 가"], ["à moins que", "à moins qu'il ne refuse", "그가 거절하지 않는 한"], ["éviter / empêcher que", "Évitez qu'il ne tombe.", "그가 넘어지지 않게 하세요"], ["비교 plus/moins … que", "C'est plus cher que je ne pensais.", "생각보다 비싸다"]] },
        tip: "진짜 부정이면 ne … pas: Je crains qu'il <b>ne</b> vienne <b>pas</b>. = 그가 안 올까 봐 걱정이다" },
      { h: "pas 없는 ne", p: ["<b>oser, pouvoir, savoir, cesser</b> 는 pas 없이 ne 만으로 부정할 수 있어요 (격식).", "숙어: si je ne me trompe (제가 틀리지 않다면), je ne saurais dire (뭐라 말씀드릴 수 없네요), il ne cesse de… (끊임없이 ~한다)"] },
    ],
    exercises: [
      { t: "c", q: "J'ai peur qu'il ___ se perde.", ko: "그가 길을 잃을까 봐 무섭다.", o: ["ne", "ne pas", "pas", "n'y"], a: 0, e: "두려움 + 허사 <b>ne</b>" },
      { t: "c", q: "Il ne ___ de parler.", ko: "그는 쉬지 않고 말한다.", o: ["cesse", "cesse pas", "cessé", "cesser"], a: 0, e: "ne cesser de" },
      { t: "w", q: "C'est plus facile que je ___ le croyais.", ko: "생각했던 것보다 쉽다.", a: ["ne"], e: "비교 뒤 허사 <b>ne</b>" },
    ],
  },
  {
    id: "fr-inversion", level: "C1", emoji: "🔃", title: "주어 도치", sub: "Peut-être viendra-t-il · À peine…que · dit-il",
    sections: [
      { h: "문두 부사 뒤 도치", p: ["<b>peut-être, sans doute, à peine, aussi(그러므로), ainsi, encore, du moins</b> 가 문장 맨 앞에 오면 격식체에서 주어를 도치해요.", "모음으로 끝나는 동사 + il/elle/on 사이엔 <b>-t-</b>: viendra-t-il, aime-t-elle."],
        examples: [["Peut-être viendra-t-il demain.", "어쩌면 그는 내일 올 것이다."], ["À peine était-elle sortie qu'il a commencé à pleuvoir.", "그녀가 나가자마자 비가 오기 시작했다."], ["Aussi faut-il être prudent.", "그러니 조심해야 한다."]],
        tip: "구어에선 도치 대신 'Peut-être qu'il viendra' 가 자연스러워요." },
      { h: "인용·명사 주어", p: ["인용 뒤: « Bonjour », <b>dit-il</b>. / « Pourquoi ? » <b>demanda-t-elle</b>.", "명사 주어 의문문: <b>Ton frère vient-il ?</b> (명사 + 동사-대명사)", "단순 도치: Où <b>habitent tes parents</b> ? · Ainsi <b>prit fin</b> la guerre."] },
    ],
    exercises: [
      { t: "c", q: "Sans doute ___ raison.", ko: "아마 그가 옳을 것이다.", o: ["a-t-il", "il a", "a-il", "a il"], a: 0, e: "a + il → <b>a-t-il</b>" },
      { t: "c", q: "« C'est fini », ___-elle.", ko: "\"끝났어\" 그녀가 말했다.", o: ["dit", "dit-t", "disait-t", "a dit"], a: 0, e: "dit-elle (t 로 끝나서 -t- 불필요)" },
      { t: "w", q: "Peut-être ___ -t-elle en retard. (être, 미래)", ko: "어쩌면 그녀는 늦을 것이다.", a: ["sera"], e: "<b>sera</b>-t-elle" },
    ],
  },
  {
    id: "fr-participe-absolu", level: "C1", emoji: "🧷", title: "절대분사구", sub: "Le travail terminé, nous sommes sortis",
    sections: [
      { h: "만드는 법", p: ["<b>명사 + 과거분사</b>(또는 현재분사)로 시간·이유를 짧게 말해요. 그 명사는 주절의 주어와 <b>달라요</b>. 과거분사는 그 명사에 일치."],
        examples: [["Le repas terminé, ils sont partis.", "식사가 끝나자 그들은 떠났다."], ["La nuit tombée, la ville s'est illuminée.", "밤이 되자 도시에 불이 켜졌다."], ["Les vacances finies, chacun est rentré.", "휴가가 끝나자 각자 돌아갔다."], ["Le temps aidant, tout s'arrangera.", "시간이 지나면 다 해결될 것이다."]] },
      { h: "une fois + 분사 / 숙어", p: ["<b>Une fois</b> le travail <b>fini</b>, … = 일을 끝내고 나면", "숙어: cela dit (그렇긴 하지만), toute réflexion faite (곰곰이 생각해 보니), tout bien considéré (모든 걸 고려하면), Dieu merci (다행히)"],
        tip: "주어가 같으면 ayant + 과거분사: Ayant fini le travail, nous sommes sortis." },
    ],
    exercises: [
      { t: "c", q: "La décision ___, ils sont passés à l'action.", ko: "결정이 내려지자 그들은 행동에 옮겼다.", o: ["prise", "pris", "prises", "prendre"], a: 0, e: "décision(f) → <b>prise</b>" },
      { t: "c", q: "Une fois les invités ___, on a rangé.", ko: "손님들이 떠나자 우리는 정리했다.", o: ["partis", "parti", "parties", "partir"], a: 0, e: "invités(m.pl) → <b>partis</b>" },
      { t: "w", q: "Cela ___, je te comprends.", ko: "그렇긴 해도 네 마음은 이해해.", a: ["dit"], e: "cela <b>dit</b>" },
    ],
  },
  {
    id: "fr-concession-soutenue", level: "C1", emoji: "🎩", title: "격식 양보 표현", sub: "quel que soit · où que · quoi que · si … que",
    sections: [
      { h: "quel que soit", p: ["'~이 무엇이든/어떻든'. <b>quel</b> 은 뒤 명사의 성·수, <b>soit</b> 는 수에 맞춰요."],
        table: { head: ["", "단수", "복수"], rows: [["남성", "quel que soit le prix", "quels que soient les risques"], ["여성", "quelle que soit la raison", "quelles que soient les difficultés"]] } },
      { h: "의문사 + que + 접속법", table: { head: ["표현", "뜻", "예"], rows: [["où que", "어디에 ~하든", "Où que tu ailles, …"], ["qui que", "누구든", "Qui que vous soyez, …"], ["quoi que", "무엇을 ~하든", "Quoi que tu fasses, …"], ["si / aussi + 형용사 + que", "아무리 ~하더라도", "Si riche qu'il soit, …"], ["quelque(s) + 명사 + que", "아무리 많은 ~라도", "Quelques efforts que tu fasses, …"], ["quand bien même + 조건법", "설령 ~하더라도", "Quand bien même il viendrait, …"]] },
        tip: "<b>quoi que</b>(두 단어) = 무엇을 ~하든 / <b>quoique</b>(한 단어) = bien que" },
    ],
    exercises: [
      { t: "c", q: "___ les conséquences, je dirai la vérité.", ko: "결과가 어떻든 진실을 말할 거야.", o: ["Quelles que soient", "Quels que soient", "Quelle que soit", "Quelque soient"], a: 0, e: "conséquences(f.pl)" },
      { t: "c", q: "___ tu dises, je ne te crois pas.", ko: "네가 무슨 말을 하든 안 믿어.", o: ["Quoi que", "Quoique", "Quel que", "Qui que"], a: 0, e: "<b>quoi que</b> + 접속법" },
      { t: "w", q: "Où que vous ___, appelez-moi. (aller)", ko: "어디에 가시든 전화 주세요.", a: ["alliez"], e: "<b>alliez</b>" },
    ],
  },
  {
    id: "fr-connecteurs-soutenus", level: "C1", emoji: "🖋️", title: "격식 있는 연결어", sub: "néanmoins · dès lors · or · d'autant plus que",
    sections: [
      { h: "논리 관계별 정리", table: { head: ["관계", "격식 연결어"], rows: [["결과", "par conséquent, dès lors, de ce fait, aussi (+도치), c'est pourquoi"], ["대립", "néanmoins, toutefois, cependant, pour autant, en revanche, tandis que"], ["원인", "étant donné que, vu que, dans la mesure où, d'autant plus que, faute de, compte tenu de"], ["논증", "or (그런데), d'ailleurs (게다가), en effet (실제로), du moins (적어도)"], ["양보", "en dépit de, quand bien même, si ce n'est que"], ["정리", "tout d'abord, en outre, en somme, bref, en définitive"]] } },
      { h: "주의할 것", p: ["<b>or</b>: 논증의 새 전제를 꺼낼 때 '그런데' (금 or 와 같은 철자).", "<b>pour autant</b>: 보통 부정문과 함께 — Il est riche ; il n'est pas heureux pour autant.", "<b>d'autant plus que</b> + 직설법: 이미 있는 이유를 한층 강화."],
        examples: [["Il faut agir vite, d'autant plus que les délais sont courts.", "기한도 짧으니 더욱 빨리 행동해야 한다."], ["Faute de preuves, l'affaire a été classée.", "증거가 없어 사건이 종결됐다."]] },
    ],
    exercises: [
      { t: "c", q: "Le projet est utile ; ___, il coûte trop cher.", ko: "프로젝트는 유용하지만 너무 비싸다.", o: ["toutefois", "dès lors", "par conséquent", "or donc"], a: 0, e: "대립 → <b>toutefois</b>" },
      { t: "c", q: "___ de temps, je n'ai pas pu finir.", ko: "시간이 없어 끝내지 못했다.", o: ["Faute", "Grâce", "Compte tenu", "Quant"], a: 0, e: "<b>faute de</b>" },
      { t: "w", q: "Tous les chats sont gris la nuit. ___, il fait nuit. (그런데)", ko: "밤에는 고양이가 다 회색이다. 그런데 지금은 밤이다.", a: ["Or"], e: "<b>Or</b>" },
    ],
  },
  {
    id: "fr-nominalisation", level: "C1", emoji: "🏷️", title: "명사화", sub: "décider → la décision · augmenter → l'augmentation",
    sections: [
      { h: "왜 명사화하나", p: ["보고서·기사·제목에서는 동사 문장을 <b>명사구</b>로 바꿔 간결하게 써요.", "Les prix ont augmenté. → <b>L'augmentation des prix</b>"] },
      { h: "주요 접미사와 성", table: { head: ["접미사", "성", "예"], rows: [["-tion / -sion", "여성", "décider → la décision, réagir → la réaction"], ["-ment", "남성", "changer → le changement"], ["-age", "남성", "nettoyer → le nettoyage"], ["-ure", "여성", "ouvrir → l'ouverture"], ["-ée / -ie", "여성", "arriver → l'arrivée, sortir → la sortie"], ["-ance / -ence", "여성", "naître → la naissance"], ["어간만", "다양", "refuser → le refus, chuter → la chute, choisir → le choix"]] },
        tip: "불규칙한 것이 많아서 짝으로 외우는 게 가장 좋아요: grandir → la croissance, mourir → la mort, espérer → l'espoir" },
    ],
    exercises: [
      { t: "c", q: "fermer → ___", ko: "폐쇄", o: ["la fermeture", "le fermement", "la fermation", "le fermage"], a: 0, e: "<b>la fermeture</b>" },
      { t: "c", q: "Le ministre a démissionné. → ___ du ministre", ko: "장관의 사임", o: ["La démission", "Le démissionnement", "La démissionnage", "Le démis"], a: 0, e: "<b>la démission</b>" },
      { t: "w", q: "partir → le ___", ko: "출발", a: ["départ"], e: "<b>le départ</b>" },
    ],
  },
  {
    id: "fr-expressions", level: "C1", emoji: "🐈", title: "관용 표현", sub: "poser un lapin · il pleut des cordes",
    sections: [
      { h: "동물이 들어간 표현", examples: [["poser un lapin", "바람맞히다"], ["avoir un chat dans la gorge", "목이 잠기다"], ["donner sa langue au chat", "(정답을) 포기하다"], ["revenir à ses moutons", "본론으로 돌아가다"], ["avoir la chair de poule", "소름이 돋다"], ["dormir comme un loir", "곯아떨어지다"]] },
      { h: "음식이 들어간 표현", examples: [["raconter des salades", "허튼소리를 하다"], ["tomber dans les pommes", "기절하다"], ["en faire tout un fromage", "별것 아닌 걸 크게 만들다"], ["avoir du pain sur la planche", "할 일이 산더미다"], ["mettre de l'eau dans son vin", "한발 물러서다"], ["c'est la fin des haricots", "이제 끝장이다"]] },
      { h: "몸·색깔이 들어간 표현", examples: [["coûter les yeux de la tête", "엄청 비싸다"], ["avoir le cœur sur la main", "인심이 후하다"], ["mettre les pieds dans le plat", "눈치 없이 말하다"], ["voir la vie en rose", "세상을 낙관적으로 보다"], ["broyer du noir", "우울해하다"], ["faire une nuit blanche", "밤을 새우다"]],
        tip: "관용 표현은 글자 그대로 번역하면 안 돼요. 상황과 함께 통째로 외우세요." },
    ],
    exercises: [
      { t: "c", q: "Il pleut des ___ !", ko: "비가 억수같이 와!", o: ["cordes", "chats", "seaux", "pierres"], a: 0, e: "il pleut des <b>cordes</b>" },
      { t: "c", q: "« avoir le bras long » 의 뜻은?", ko: "", o: ["인맥이 넓다", "팔이 길다", "게으르다", "화가 나다"], a: 0, e: "영향력이 있다" },
      { t: "w", q: "Il m'a posé un ___. (바람맞혔다)", ko: "그가 날 바람맞혔어.", a: ["lapin"], e: "poser un <b>lapin</b>" },
    ],
  },
  {
    id: "fr-accord-pronominaux", level: "C1", emoji: "🧮", title: "대명동사의 과거분사 일치", sub: "elles se sont lavées / lavé les mains",
    sections: [
      { h: "기본 규칙", p: ["대명동사는 être 를 쓰지만, 일치는 <b>avoir 규칙</b>처럼: 재귀대명사(se)가 <b>직접목적</b>이면 일치, 간접목적이면 일치하지 않아요."],
        table: { head: ["문장", "se 의 역할", "일치"], rows: [["Elle s'est lavée.", "직접 (자신을 씻김)", "✓ lavée"], ["Elle s'est lavé les mains.", "간접 (자기에게 손을)", "✗ lavé"], ["Ils se sont rencontrés.", "직접 (rencontrer qn)", "✓"], ["Ils se sont parlé.", "간접 (parler à qn)", "✗"], ["Elles se sont téléphoné.", "간접 (téléphoner à)", "✗"]] } },
      { h: "특별한 경우", p: ["본질적 대명동사(se souvenir, s'enfuir, s'évanouir…)는 항상 주어에 일치: Elle s'est souvenue.", "se rendre compte → 불변: Elle s'est <b>rendu</b> compte.", "se faire + 동사원형 → fait 불변: Elle s'est <b>fait</b> couper les cheveux.", "직접목적어가 앞에 오면 그것에 일치: Les cadeaux qu'ils se sont <b>offerts</b>."] },
    ],
    exercises: [
      { t: "c", q: "Elles se sont ___ les cheveux.", ko: "그녀들은 머리를 빗었다.", o: ["brossé", "brossées", "brossée", "brossés"], a: 0, e: "les cheveux 가 직접목적 → 불변" },
      { t: "c", q: "Nous nous sommes ___ (nous = 여성들).", ko: "우리(여자들)는 서로 미소 지었다.", o: ["souri", "souries", "sourie", "souris"], a: 0, e: "sourire à → 불변" },
      { t: "w", q: "Ma mère s'est ___ tôt. (lever)", ko: "엄마는 일찍 일어나셨다.", a: ["levée"], e: "<b>levée</b>" },
    ],
  },
]);
