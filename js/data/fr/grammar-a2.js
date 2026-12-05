/* 프랑스어 문법 레슨 — A2 */
window.GRAMMAR = (window.GRAMMAR || []).concat([
  {
    id: "fr-passe-compose", level: "A1", week: 12, emoji: "⏮️", title: "복합과거 (passé composé)", sub: "j'ai mangé · je suis allé(e)",
    sections: [
      { h: "avoir / être + 과거분사", p: ["'~했다'처럼 <b>끝난 한 번의 일</b>을 말할 때 써요. 조동사 <b>avoir</b> 또는 <b>être</b>의 현재형 + <b>과거분사</b>."],
        table: { head: ["원형", "과거분사", "예"], rows: [["-er: parler", "parlé", "j'ai parlé"], ["-ir: finir", "fini", "tu as fini"], ["-re: attendre", "attendu", "il a attendu"], ["faire", "fait", "nous avons fait"], ["prendre", "pris", "vous avez pris"], ["voir · lire · boire", "vu · lu · bu", "ils ont vu"], ["être · avoir", "été · eu", "j'ai été · j'ai eu"]] },
        examples: [["Hier, j'ai visité le Louvre.", "어제 나는 루브르를 방문했다."], ["Tu as vu ce film ?", "이 영화 봤어?"], ["Nous avons pris le train.", "우리는 기차를 탔다."]] },
      { h: "être 를 쓰는 동사", p: ["<b>이동·변화</b>를 나타내는 동사 약 16개와 모든 대명동사는 <b>être</b>를 써요. 이때 과거분사는 주어의 성·수에 맞춰요 (여성 +e, 복수 +s)."],
        table: { head: ["동사", "예 (주어에 일치)"], rows: [["aller · venir", "elle est allée · ils sont venus"], ["partir · arriver", "nous sommes partis · elle est arrivée"], ["sortir · entrer", "je suis sorti(e)"], ["rester · tomber", "elles sont restées"], ["naître · mourir", "il est né · elle est morte"], ["monter · descendre · rentrer", "tu es rentré(e)"]] },
        examples: [["Elle est arrivée à huit heures.", "그녀는 8시에 도착했다."], ["Nous sommes allés au musée.", "우리는 미술관에 갔다."]],
        tip: "부정문은 조동사를 ne … pas 로 감싸요: Je <b>n'ai pas</b> mangé. Elle <b>n'est pas</b> venue." },
    ],
    exercises: [
      { t: "c", q: "Hier, nous ___ au cinéma.", ko: "어제 우리는 영화관에 갔다.", o: ["sommes allés", "avons allé", "allons", "sommes allé"], a: 0, e: "aller → <b>être</b>, nous → <b>allés</b>" },
      { t: "c", q: "J'___ un croissant.", ko: "나는 크루아상을 먹었다.", o: ["ai mangé", "suis mangé", "ai manger", "mange"], a: 0, e: "manger → avoir + <b>mangé</b>" },
      { t: "w", q: "Elle est ___ à Paris. (naître)", ko: "그녀는 파리에서 태어났다.", a: ["née"], e: "naître → né, 여성 → <b>née</b>" },
      { t: "c", q: "Tu as ___ ce livre ?", ko: "이 책 읽었어?", o: ["lu", "lis", "lire", "lit"], a: 0, e: "lire → <b>lu</b>" },
    ],
  },
  {
    id: "fr-imparfait", level: "A2", week: 29, emoji: "🎞️", title: "반과거 (imparfait)", sub: "je regardais · c'était",
    sections: [
      { h: "과거의 배경 · 습관 · 묘사", p: ["'~하곤 했다, ~하고 있었다, ~였다'처럼 <b>과거의 상태·습관·배경</b>을 말할 때 써요.", "만드는 법: 현재형 <b>nous</b> 형태에서 -ons 를 떼고 어미를 붙여요. 예외는 être (ét-) 하나뿐!"],
        table: { head: ["주어", "어미", "parler (nous parl-ons)", "finir (nous finiss-ons)", "être (ét-)"], rows: [["je", "-ais", "parlais", "finissais", "étais"], ["tu", "-ais", "parlais", "finissais", "étais"], ["il / elle", "-ait", "parlait", "finissait", "était"], ["nous", "-ions", "parlions", "finissions", "étions"], ["vous", "-iez", "parliez", "finissiez", "étiez"], ["ils / elles", "-aient", "parlaient", "finissaient", "étaient"]] },
        examples: [["Quand j'étais petite, j'habitais à Séoul.", "어렸을 때 나는 서울에 살았다."], ["Il faisait beau et il y avait du monde.", "날씨가 좋았고 사람이 많았다."], ["Avant, nous allions à la plage chaque été.", "예전에 우리는 매년 여름 해변에 갔다."]],
        tip: "-ions/-iez 앞에서 manger 의 e, commencer 의 ç 는 원래대로: nous <b>mangions</b>, nous <b>commencions</b>. 날씨·나이·느낌(c'était…)은 대부분 반과거예요." },
    ],
    exercises: [
      { t: "c", q: "Quand j'___ petit, je jouais au foot.", ko: "어렸을 때 나는 축구를 하곤 했다.", o: ["étais", "ai été", "suis", "avais"], a: 0, e: "être 반과거 → <b>étais</b>" },
      { t: "w", q: "Nous ___ souvent au parc. (aller)", ko: "우리는 자주 공원에 가곤 했다.", a: ["allions"], e: "nous allons → all- + <b>ions</b>" },
      { t: "c", q: "Il ___ froid.", ko: "추웠다.", o: ["faisait", "a fait", "fait", "faisais"], a: 0, e: "날씨 묘사 → <b>faisait</b>" },
      { t: "c", q: "Elles ___ vingt ans.", ko: "그녀들은 스무 살이었다.", o: ["avaient", "étaient", "ont eu", "avait"], a: 0, e: "나이 → avoir 반과거 <b>avaient</b>" },
    ],
  },
  {
    id: "fr-pc-imparfait", level: "A2", week: 30, emoji: "⚖️", title: "복합과거 vs 반과거", sub: "사건 vs 배경",
    sections: [
      { h: "무대(반과거)와 사건(복합과거)", p: ["이야기를 할 때 <b>배경·진행 중이던 일</b>은 반과거, 그 위에 <b>끼어든 사건·한 번 끝난 일</b>은 복합과거예요."],
        table: { head: ["반과거 (imparfait)", "복합과거 (passé composé)"], rows: [["…하고 있었다 (진행)", "…했다 (한 번, 끝남)"], ["…하곤 했다 (습관)", "갑자기, 그때 (사건)"], ["묘사: 날씨, 기분, 나이", "몇 번, 얼마 동안 (정해진 횟수·기간)"], ["avant, souvent, tous les jours", "hier, soudain, un jour, deux fois"]] },
        examples: [["Je regardais la télé quand le téléphone a sonné.", "전화가 울렸을 때 나는 TV를 보고 있었다."], ["Il pleuvait, alors nous sommes restés à la maison.", "비가 와서 우리는 집에 있었다."], ["Avant, je prenais le bus. Hier, j'ai pris un taxi.", "예전엔 버스를 타곤 했다. 어제는 택시를 탔다."]],
        tip: "quand(…할 때) 뒤의 갑작스러운 사건 → 복합과거, pendant que(…하는 동안) 뒤 → 반과거." },
    ],
    exercises: [
      { t: "c", q: "Je ___ quand Paul est arrivé.", ko: "폴이 도착했을 때 나는 자고 있었다.", o: ["dormais", "ai dormi", "dors", "dormirai"], a: 0, e: "진행 중이던 배경 → <b>dormais</b>" },
      { t: "c", q: "Nous mangions quand le téléphone ___.", ko: "우리가 먹고 있을 때 전화가 울렸다.", o: ["a sonné", "sonnait", "sonne", "sonnera"], a: 0, e: "끼어든 사건 → <b>a sonné</b>" },
      { t: "c", q: "Hier, j'___ deux heures.", ko: "어제 나는 두 시간 동안 일했다.", o: ["ai travaillé", "travaillais", "travaille", "travaillerai"], a: 0, e: "정해진 기간 → 복합과거" },
      { t: "w", q: "Avant, il ___ toujours en retard. (être)", ko: "예전에 그는 늘 늦었다.", a: ["était"], e: "습관·상태 → <b>était</b>" },
    ],
  },
  {
    id: "fr-pronoms", level: "A2", week: 22, emoji: "🎯", title: "목적어 대명사", sub: "le · la · les · lui · leur",
    sections: [
      { h: "직접목적어 (을/를)", p: ["이미 말한 사물·사람을 다시 말하지 않고 대명사로 바꿔요. 대명사는 <b>동사 바로 앞</b>에 와요."],
        table: { head: ["", "직접 (을/를)", "간접 (à + 사람, ~에게)"], rows: [["나", "me (m')", "me (m')"], ["너", "te (t')", "te (t')"], ["그 / 그녀 / 그것", "le / la (l')", "lui"], ["우리", "nous", "nous"], ["너희 / 당신", "vous", "vous"], ["그들 / 그것들", "les", "leur"]] },
        examples: [["— Tu regardes le film ? — Oui, je le regarde.", "— 그 영화 봐? — 응, 봐."], ["— Tu connais Marie ? — Oui, je la connais.", "— 마리 알아? — 응, 알아."], ["Ces chaussures, je les adore !", "이 신발 너무 좋아!"]] },
      { h: "간접목적어 (à + 사람)", p: ["téléphoner à, parler à, écrire à, répondre à, donner … à 처럼 <b>à + 사람</b>은 한 명이면 <b>lui</b>, 여러 명이면 <b>leur</b>예요. 남녀 구분이 없어요."],
        examples: [["Je téléphone à ma mère. → Je lui téléphone.", "엄마에게 전화한다. → 그녀에게 전화한다."], ["Il écrit à ses amis. → Il leur écrit.", "그는 친구들에게 편지를 쓴다."]],
        tip: "부정문: Je ne <b>le</b> regarde pas. 복합과거: Je <b>l'</b>ai vu(e). (대명사는 조동사 앞)" },
    ],
    exercises: [
      { t: "c", q: "— Tu prends le bus ? — Oui, je ___ prends.", ko: "— 버스 타? — 응, 타.", o: ["le", "la", "lui", "les"], a: 0, e: "le bus → <b>le</b>" },
      { t: "c", q: "— Tu parles à Paul ? — Oui, je ___ parle.", ko: "— 폴한테 말해? — 응.", o: ["lui", "le", "leur", "la"], a: 0, e: "à + 한 사람 → <b>lui</b>" },
      { t: "c", q: "Je téléphone à mes parents. → Je ___ téléphone.", ko: "부모님께 전화한다.", o: ["leur", "les", "lui", "leurs"], a: 0, e: "à + 여러 사람 → <b>leur</b>" },
      { t: "w", q: "— Tu aimes la robe ? — Oui, je ___ trouve belle.", ko: "— 원피스 마음에 들어? — 응, 예쁜 것 같아.", a: ["la"], e: "la robe → <b>la</b>" },
    ],
  },
  {
    id: "fr-pronominaux", level: "A1", week: 9, emoji: "🪞", title: "대명동사", sub: "se lever · s'habiller",
    sections: [
      { h: "자기 자신에게 하는 동작", p: ["'(스스로) 일어나다, 씻다, 옷을 입다'처럼 동작이 주어 자신에게 돌아오는 동사예요. 주어에 맞는 <b>재귀대명사</b>를 동사 앞에 놓아요."],
        table: { head: ["주어", "대명사", "se lever", "s'habiller"], rows: [["je", "me (m')", "me lève", "m'habille"], ["tu", "te (t')", "te lèves", "t'habilles"], ["il / elle", "se (s')", "se lève", "s'habille"], ["nous", "nous", "nous levons", "nous habillons"], ["vous", "vous", "vous levez", "vous habillez"], ["ils / elles", "se (s')", "se lèvent", "s'habillent"]] },
        examples: [["Je me lève à sept heures.", "나는 7시에 일어난다."], ["Comment tu t'appelles ?", "이름이 뭐야?"], ["Nous nous promenons au bord de la Seine.", "우리는 센강 변을 산책한다."]] },
      { h: "복합과거는 항상 être", p: ["대명동사의 복합과거는 <b>être</b>를 쓰고 과거분사를 주어에 맞춰요."],
        examples: [["Elle s'est levée tôt.", "그녀는 일찍 일어났다."], ["Nous nous sommes bien amusés !", "우리 정말 재밌게 놀았어!"]],
        tip: "부정: Je <b>ne me</b> lève <b>pas</b>. 명령: Lève-<b>toi</b> ! Dépêchez-<b>vous</b> !" },
    ],
    exercises: [
      { t: "c", q: "Tu ___ à quelle heure ?", ko: "너 몇 시에 일어나?", o: ["te lèves", "se lève", "lèves", "me lève"], a: 0, e: "tu → <b>te</b>" },
      { t: "c", q: "Hier, elle ___ tard.", ko: "어제 그녀는 늦게 잤다.", o: ["s'est couchée", "s'a couché", "se couche", "s'est couché"], a: 0, e: "être + 여성 일치 → <b>s'est couchée</b>" },
      { t: "w", q: "Nous ___ promenons dans le parc. (se promener)", ko: "우리는 공원을 산책한다.", a: ["nous"], e: "nous → <b>nous</b>" },
      { t: "c", q: "___ ! Le train part !", ko: "서둘러! 기차 떠나!", o: ["Dépêche-toi", "Te dépêche", "Dépêches-toi", "Dépêche-te"], a: 0, e: "명령문 → 동사 + <b>-toi</b>" },
    ],
  },
  {
    id: "fr-futur", level: "A1", week: 17, emoji: "🔮", title: "단순미래 (futur simple)", sub: "je parlerai · j'irai",
    sections: [
      { h: "원형 + 어미", p: ["'~할 것이다'. 동사원형(‑re 동사는 e 를 빼고)에 avoir 현재형과 닮은 어미를 붙여요."],
        table: { head: ["주어", "어미", "parler", "prendre"], rows: [["je", "-ai", "parlerai", "prendrai"], ["tu", "-as", "parleras", "prendras"], ["il / elle", "-a", "parlera", "prendra"], ["nous", "-ons", "parlerons", "prendrons"], ["vous", "-ez", "parlerez", "prendrez"], ["ils / elles", "-ont", "parleront", "prendront"]] },
        examples: [["Demain, je visiterai le musée d'Orsay.", "내일 오르세 미술관을 방문할 것이다."], ["Nous partirons en juillet.", "우리는 7월에 떠날 것이다."]] },
      { h: "불규칙 어간 (어미는 똑같아요)", table: { head: ["동사", "어간", "je …"], rows: [["être", "ser-", "serai"], ["avoir", "aur-", "aurai"], ["aller", "ir-", "irai"], ["faire", "fer-", "ferai"], ["venir", "viendr-", "viendrai"], ["pouvoir · vouloir", "pourr- · voudr-", "pourrai · voudrai"], ["voir · savoir · devoir", "verr- · saur- · devr-", "verrai · saurai · devrai"]] },
        examples: [["Il fera beau demain.", "내일 날씨가 좋을 것이다."], ["S'il pleut, nous resterons à la maison.", "비가 오면 우리는 집에 있을 것이다."]],
        tip: "si(만약) 뒤에는 미래를 쓰지 않고 <b>현재</b>: Si tu <b>as</b> le temps, tu viendras. 가까운 미래는 aller + 원형(je vais partir)도 많이 써요." },
    ],
    exercises: [
      { t: "c", q: "L'année prochaine, j'___ en France.", ko: "내년에 나는 프랑스에 갈 것이다.", o: ["irai", "allerai", "vais", "irais"], a: 0, e: "aller → <b>ir-</b> + ai" },
      { t: "w", q: "Nous ___ à huit heures. (arriver)", ko: "우리는 8시에 도착할 것이다.", a: ["arriverons"], e: "arriver + <b>ons</b>" },
      { t: "c", q: "Tu ___ le temps demain ?", ko: "내일 시간 있을 거야?", o: ["auras", "avras", "as eu", "aurais"], a: 0, e: "avoir → <b>aur-</b>" },
      { t: "c", q: "Si tu ___, je viendrai.", ko: "네가 원하면 갈게.", o: ["veux", "voudras", "voulais", "voudrais"], a: 0, e: "si 뒤 → <b>현재</b>" },
    ],
  },
  {
    id: "fr-comparatif", level: "A2", week: 20, emoji: "📏", title: "비교급과 최상급", sub: "plus · moins · aussi · le plus",
    sections: [
      { h: "비교급", p: ["형용사 앞에 <b>plus</b>(더), <b>moins</b>(덜), <b>aussi</b>(만큼)를 놓고 비교 대상 앞에 <b>que</b>. 형용사는 주어에 맞춰요."],
        table: { head: ["", "형용사", "명사", "동사"], rows: [["더", "plus grand(e) que", "plus de livres que", "travailler plus que"], ["덜", "moins cher que", "moins d'argent que", "dormir moins que"], ["만큼", "aussi belle que", "autant d'amis que", "manger autant que"]] },
        examples: [["Marie est plus grande que Paul.", "마리는 폴보다 키가 크다."], ["Le train est moins cher que l'avion.", "기차는 비행기보다 덜 비싸다."], ["J'ai autant de livres que toi.", "나는 너만큼 책이 있다."]] },
      { h: "최상급과 불규칙", p: ["최상급 = <b>le / la / les + plus / moins + 형용사</b> (+ de …). bon 과 bien 은 불규칙이에요."],
        table: { head: ["원급", "비교급", "최상급"], rows: [["bon(ne) 좋은", "meilleur(e)", "le / la meilleur(e)"], ["bien 잘", "mieux", "le mieux"], ["mauvais 나쁜", "pire / plus mauvais", "le pire"]] },
        examples: [["C'est la plus belle ville de France.", "프랑스에서 가장 아름다운 도시다."], ["Ce gâteau est meilleur que l'autre.", "이 케이크가 다른 것보다 맛있다."], ["Elle chante mieux que moi.", "그녀는 나보다 노래를 잘한다."]],
        tip: "plus bon ✗ → <b>meilleur</b>, plus bien ✗ → <b>mieux</b>." },
    ],
    exercises: [
      { t: "c", q: "La tour Eiffel est ___ haute que Notre-Dame.", ko: "에펠탑은 노트르담보다 더 높다.", o: ["plus", "plus de", "autant", "meilleur"], a: 0, e: "형용사 비교 → <b>plus</b> … que" },
      { t: "c", q: "Ce café est ___ que l'autre.", ko: "이 커피가 다른 것보다 맛있다.", o: ["meilleur", "plus bon", "mieux", "meilleure"], a: 0, e: "bon → <b>meilleur</b>" },
      { t: "w", q: "C'est ___ plus grand musée du monde.", ko: "세계에서 가장 큰 미술관이다.", a: ["le"], e: "musée(m) → <b>le</b> plus" },
      { t: "c", q: "Il a ___ de patience que moi.", ko: "그는 나만큼 인내심이 있다.", o: ["autant", "aussi", "plus", "meilleur"], a: 0, e: "명사의 동등 비교 → <b>autant de</b>" },
    ],
  },
  {
    id: "fr-y-en", level: "A2", week: 23, emoji: "📍", title: "대명사 y 와 en", sub: "j'y vais · j'en veux",
    sections: [
      { h: "y = 거기 (à + 장소·사물)", p: ["<b>à / en / chez + 장소</b>, 그리고 <b>à + 사물</b>(penser à, réfléchir à)을 대신해요. 동사 앞에 놓아요."],
        examples: [["— Tu vas à Paris ? — Oui, j'y vais.", "— 파리 가? — 응, 거기 가."], ["Je pense à mon voyage. → J'y pense.", "여행 생각을 한다. → 그걸 생각한다."], ["On y va !", "가자!"]] },
      { h: "en = 그것(의 일부) (de + 명사)", p: ["<b>du / de la / des / de + 명사</b>, 그리고 <b>숫자·수량 + 명사</b>를 대신해요. 숫자나 수량 표현은 뒤에 남겨요."],
        table: { head: ["원래 문장", "en 으로"], rows: [["Je veux du café.", "J'en veux."], ["Il mange de la salade ?", "Il en mange ?"], ["J'ai deux frères.", "J'en ai deux."], ["Elle a beaucoup d'amis.", "Elle en a beaucoup."], ["Je viens de la gare.", "J'en viens."]] },
        examples: [["— Tu as des enfants ? — Oui, j'en ai trois.", "— 아이 있어? — 응, 셋 있어."], ["Il y en a beaucoup.", "많이 있어."]],
        tip: "부정문: Je n'<b>y</b> vais pas. Je n'<b>en</b> veux pas. y/en 앞에서 je → <b>j'</b>." },
    ],
    exercises: [
      { t: "c", q: "— Tu vas au cinéma ? — Oui, j'___ vais.", ko: "— 영화관 가? — 응.", o: ["y", "en", "le", "lui"], a: 0, e: "à + 장소 → <b>y</b>" },
      { t: "c", q: "— Tu bois du thé ? — Oui, j'___ bois.", ko: "— 차 마셔? — 응.", o: ["en", "y", "le", "la"], a: 0, e: "du + 명사 → <b>en</b>" },
      { t: "w", q: "— Vous avez des chats ? — Oui, nous ___ avons deux.", ko: "— 고양이 있어요? — 네, 두 마리요.", a: ["en"], e: "수량 → <b>en</b> + 숫자" },
      { t: "c", q: "— Tu habites en France ? — Non, je n'___ habite pas.", ko: "— 프랑스에 살아? — 아니.", o: ["y", "en", "le", "la"], a: 0, e: "장소 → <b>y</b>" },
    ],
  },
]);
