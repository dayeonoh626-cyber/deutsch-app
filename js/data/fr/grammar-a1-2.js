/* 프랑스어 문법 레슨 — A1 추가 (가벼운학습지 A1 커리큘럼에 맞춰 보충) */
window.GRAMMAR = (window.GRAMMAR || []).concat([
  {
    id: "fr-pays", level: "A1", week: 2, emoji: "🌍", title: "나라 이름 · 국적", sub: "en France · au Japon · aux États-Unis",
    sections: [
      { h: "~에 / ~에서 오다", p: ["나라 이름에도 성이 있어요. 대부분 <b>-e로 끝나면 여성</b>, 나머지는 남성이에요 (예외: le Mexique, le Cambodge)."],
        table: { head: ["", "~에 (가다·살다)", "~에서 (오다)", "예"], rows: [["여성 나라", "en", "de (d')", "en France · de Corée"], ["모음으로 시작하는 남성", "en", "d'", "en Iran · d'Iran"], ["남성 나라", "au", "du", "au Japon · du Canada"], ["복수 나라", "aux", "des", "aux États-Unis · des Pays-Bas"], ["도시", "à", "de (d')", "à Paris · de Séoul"]] },
        examples: [["J'habite en Corée, à Séoul.", "나는 한국 서울에 산다."], ["Il vient du Japon.", "그는 일본에서 왔다."], ["Nous allons aux États-Unis.", "우리는 미국에 간다."]] },
      { h: "국적 형용사", p: ["국적은 형용사라서 주어의 성·수에 맞추고 <b>소문자</b>로 써요. 사람을 가리키는 명사일 때만 대문자 (les Français)."],
        table: { head: ["남성", "여성", "뜻"], rows: [["coréen", "coréenne", "한국인"], ["français", "française", "프랑스인"], ["japonais", "japonaise", "일본인"], ["italien", "italienne", "이탈리아인"], ["américain", "américaine", "미국인"], ["belge · suisse · russe", "(같음)", "벨기에·스위스·러시아인"]] },
        tip: "언어 이름은 남성 소문자: le français, le coréen. Je parle français." },
    ],
    exercises: [
      { t: "c", q: "Je vais ___ Canada.", ko: "나는 캐나다에 간다.", o: ["au", "en", "aux", "à"], a: 0, e: "Canada(m) → <b>au</b>" },
      { t: "c", q: "Elle est ___.", ko: "그녀는 이탈리아인이다.", o: ["italienne", "italien", "Italienne", "italiens"], a: 0, e: "여성 → <b>italienne</b>" },
      { t: "w", q: "J'habite ___ France.", ko: "나는 프랑스에 산다.", a: ["en"], e: "France(f) → <b>en</b>" },
    ],
  },
  {
    id: "fr-toniques", level: "A1", week: 7, emoji: "🙋", title: "강세형 인칭대명사", sub: "moi · toi · lui · elle · eux",
    sections: [
      { h: "전치사 뒤·강조할 때 쓰는 대명사", p: ["avec, pour, chez, sans, à côté de 같은 <b>전치사 뒤</b>, <b>c'est</b> 뒤, 비교의 <b>que</b> 뒤, 그리고 주어를 <b>강조</b>할 때 써요."],
        table: { head: ["주어", "강세형", "예"], rows: [["je", "moi", "avec moi"], ["tu", "toi", "pour toi"], ["il", "lui", "chez lui"], ["elle", "elle", "sans elle"], ["nous", "nous", "C'est nous !"], ["vous", "vous", "après vous"], ["ils", "eux", "plus grand qu'eux"], ["elles", "elles", "à côté d'elles"]] },
        examples: [["Tu viens avec moi ?", "나랑 같이 갈래?"], ["Moi, je préfère le thé.", "나는 말이야, 차가 더 좋아."], ["Ce livre est à lui.", "이 책은 그의 것이다."]] },
      { h: "나도 / 나도 아니야", table: { head: ["상대의 말", "대답", "뜻"], rows: [["J'aime le jazz.", "Moi aussi !", "나도!"], ["Je n'aime pas le jazz.", "Moi non plus !", "나도 (안 좋아해)!"], ["J'aime le jazz.", "Pas moi.", "난 아니야."]] },
        tip: "'이건 누구 거야?' → C'est à qui ? — C'est à <b>moi</b> !" },
    ],
    exercises: [
      { t: "c", q: "Ce cadeau est pour ___.", ko: "이 선물은 너를 위한 거야.", o: ["toi", "tu", "te", "ton"], a: 0, e: "전치사 뒤 → <b>toi</b>" },
      { t: "c", q: "Je n'ai pas faim. — ___ !", ko: "나 배 안 고파. — 나도!", o: ["Moi non plus", "Moi aussi", "Je non plus", "Moi pas"], a: 0, e: "부정 → <b>Moi non plus</b>" },
      { t: "w", q: "Ils dînent chez ___. (그들)", ko: "그들은 자기들 집에서 저녁을 먹는다.", a: ["eux"], e: "ils → <b>eux</b>" },
    ],
  },
  {
    id: "fr-demonstratifs", level: "A1", week: 8, emoji: "👉", title: "지시형용사", sub: "ce · cet · cette · ces",
    sections: [
      { h: "이 / 그 / 저", p: ["명사 앞에서 '이~, 그~'를 나타내요. 뒤에 오는 명사의 성·수에 맞춰요."],
        table: { head: ["", "형태", "예"], rows: [["남성", "ce", "ce livre"], ["모음·무음 h로 시작하는 남성", "cet", "cet homme · cet ami"], ["여성", "cette", "cette robe · cette amie"], ["복수 (남녀 공통)", "ces", "ces livres · ces robes"]] },
        examples: [["Ce soir, on sort ?", "오늘 저녁에 나갈래?"], ["Cette semaine, je suis occupée.", "이번 주에 바빠."], ["J'adore cet été !", "이번 여름 너무 좋아!"]],
        tip: "가까운 것과 먼 것을 구별할 때 명사 뒤에 <b>-ci</b>(이)와 <b>-là</b>(저)를 붙여요: ce pull-ci / ce pull-là." },
    ],
    exercises: [
      { t: "c", q: "___ appartement est grand.", ko: "이 아파트는 크다.", o: ["Cet", "Ce", "Cette", "Ces"], a: 0, e: "모음 남성 → <b>cet</b>" },
      { t: "c", q: "Tu aimes ___ chaussures ?", ko: "이 신발 마음에 들어?", o: ["ces", "ce", "cette", "cet"], a: 0, e: "복수 → <b>ces</b>" },
      { t: "w", q: "___ semaine, je travaille.", ko: "이번 주에 나는 일한다.", a: ["Cette", "cette"], e: "semaine(f) → <b>cette</b>" },
    ],
  },
  {
    id: "fr-lieu", level: "A1", week: 8, emoji: "📦", title: "il y a · 위치 전치사", sub: "sur · sous · devant · à côté de",
    sections: [
      { h: "~이 있다: il y a", p: ["'(어디에) ~이 있다'는 <b>il y a</b> + 명사. 단수·복수 모두 il y <b>a</b>예요. 부정은 <b>il n'y a pas de</b>."],
        examples: [["Il y a un chat sous la table.", "탁자 아래에 고양이가 있다."], ["Il y a des fleurs dans le jardin.", "정원에 꽃들이 있다."], ["Il n'y a pas de lait.", "우유가 없다."], ["Qu'est-ce qu'il y a dans ton sac ?", "네 가방에 뭐 있어?"]] },
      { h: "위치를 나타내는 말", table: { head: ["전치사", "뜻", "예"], rows: [["sur", "~위에", "sur la table"], ["sous", "~아래에", "sous le lit"], ["dans", "~안에", "dans la boîte"], ["devant / derrière", "~앞에 / ~뒤에", "devant la porte"], ["à côté de", "~옆에", "à côté du musée"], ["en face de", "~맞은편에", "en face de la gare"], ["près de / loin de", "~가까이 / ~멀리", "près d'ici"], ["entre … et …", "~사이에", "entre la poste et la banque"]] },
        tip: "de 로 끝나는 표현 뒤에서 de + le → <b>du</b>, de + les → <b>des</b>: à côté <b>du</b> musée." },
    ],
    exercises: [
      { t: "c", q: "Le chat est ___ la table.", ko: "고양이가 탁자 아래에 있다.", o: ["sous", "sur", "dans", "devant"], a: 0, e: "아래 → <b>sous</b>" },
      { t: "c", q: "La banque est à côté ___ cinéma.", ko: "은행은 영화관 옆에 있다.", o: ["du", "de", "de la", "des"], a: 0, e: "de + le → <b>du</b>" },
      { t: "w", q: "Il y ___ trois livres sur le bureau.", ko: "책상 위에 책이 세 권 있다.", a: ["a"], e: "il y <b>a</b>" },
    ],
  },
  {
    id: "fr-quantite", level: "A1", week: 13, emoji: "🥛", title: "양을 나타내는 표현", sub: "beaucoup de · un kilo de · une bouteille de",
    sections: [
      { h: "양 표현 + de + 명사 (관사 없음)", p: ["양을 말하는 표현 뒤에는 관사 없이 <b>de</b>만 써요. 모음 앞에서는 <b>d'</b>."],
        table: { head: ["표현", "뜻", "예"], rows: [["beaucoup de", "많은", "beaucoup d'amis"], ["trop de", "너무 많은", "trop de travail"], ["un peu de", "조금의 (셀 수 없는 것)", "un peu de sucre"], ["peu de", "거의 없는", "peu de temps"], ["assez de", "충분한", "assez d'argent"], ["combien de", "얼마나 많은", "combien de frères ?"]] } },
      { h: "용기·단위", table: { head: ["표현", "뜻"], rows: [["une bouteille de vin", "와인 한 병"], ["un verre d'eau", "물 한 잔"], ["une tasse de thé", "차 한 잔"], ["un kilo de tomates", "토마토 1킬로"], ["un morceau de fromage", "치즈 한 조각"], ["une tranche de jambon", "햄 한 장"], ["un paquet de pâtes", "파스타 한 봉지"], ["une douzaine d'œufs", "달걀 한 다스"]] },
        tip: "동사 뒤에는 de 없이 beaucoup: Il travaille <b>beaucoup</b>. 형용사 앞에는 très: Elle est <b>très</b> gentille." },
    ],
    exercises: [
      { t: "c", q: "J'ai beaucoup ___ amis.", ko: "나는 친구가 많다.", o: ["d'", "des", "de", "les"], a: 0, e: "양 표현 + 모음 → <b>d'</b>" },
      { t: "c", q: "Je voudrais un kilo ___ pommes.", ko: "사과 1킬로 주세요.", o: ["de", "des", "du", "d'"], a: 0, e: "un kilo + <b>de</b>" },
      { t: "w", q: "Un verre ___ eau, s'il vous plaît.", ko: "물 한 잔 주세요.", a: ["d'"], e: "모음 앞 → <b>d'</b>" },
    ],
  },
  {
    id: "fr-modaux", level: "A1", week: 13, emoji: "🗝️", title: "devoir · vouloir · pouvoir · il faut · venir de", sub: "Je dois partir · Je viens d'arriver",
    sections: [
      { h: "조동사처럼 쓰는 동사 + 동사원형", table: { head: ["주어", "devoir (해야 한다)", "vouloir (원하다)", "pouvoir (할 수 있다)"], rows: [["je", "dois", "veux", "peux"], ["tu", "dois", "veux", "peux"], ["il / elle / on", "doit", "veut", "peut"], ["nous", "devons", "voulons", "pouvons"], ["vous", "devez", "voulez", "pouvez"], ["ils / elles", "doivent", "veulent", "peuvent"]] },
        examples: [["Je dois travailler ce soir.", "오늘 밤 일해야 한다."], ["Tu veux venir ?", "올래?"], ["Vous pouvez répéter, s'il vous plaît ?", "다시 말씀해 주시겠어요?"]],
        tip: "가게·식당에서는 veux 대신 공손한 <b>je voudrais</b>를 써요." },
      { h: "il faut (해야 한다) · venir de (방금 ~했다)", p: ["<b>il faut</b> + 원형은 '(누구든) ~해야 한다', il faut + 명사는 '~이 필요하다'. <b>venir de</b> + 원형은 방금 끝난 일(근접과거)이에요."],
        examples: [["Il faut réserver.", "예약해야 해요."], ["Il faut du temps.", "시간이 필요하다."], ["Je viens d'arriver.", "나 방금 도착했어."], ["Le film vient de commencer.", "영화가 방금 시작했다."]] },
    ],
    exercises: [
      { t: "c", q: "Nous ___ partir maintenant.", ko: "우리는 지금 떠나야 한다.", o: ["devons", "doivent", "devez", "dois"], a: 0, e: "nous → <b>devons</b>" },
      { t: "c", q: "Je viens ___ manger.", ko: "나는 방금 먹었다.", o: ["de", "à", "du", "pour"], a: 0, e: "venir <b>de</b> + 원형" },
      { t: "w", q: "Tu ___ m'aider ? (pouvoir)", ko: "나 좀 도와줄 수 있어?", a: ["peux"], e: "tu → <b>peux</b>" },
    ],
  },
]);
