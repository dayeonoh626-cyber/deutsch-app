/* 프랑스어 문법 레슨 — B1 (가벼운학습지 B1 36~51주차 커리큘럼) */
window.GRAMMAR = (window.GRAMMAR || []).concat([
  {
    id: "fr-sans-article", level: "B1", week: 36, emoji: "🚫", title: "관사를 쓰지 않는 경우", sub: "Il est médecin · beaucoup de · sans sucre",
    sections: [
      { h: "직업·국적·신분 + être", p: ["<b>être / devenir</b> 뒤에 직업, 국적, 종교, 신분이 오면 관사를 빼요. 형용사처럼 쓰이는 거예요.", "하지만 <b>c'est</b> 뒤에서는 관사가 꼭 필요해요."],
        table: { head: ["관사 없음", "관사 있음"], rows: [["Il est médecin.", "C'est un médecin."], ["Elle est française.", "C'est une Française."], ["Je suis étudiant.", "C'est un bon étudiant. (형용사가 붙으면)"]] } },
      { h: "수량 표현 + de", p: ["beaucoup, un peu, assez, trop, plus, moins, un kilo, une bouteille… 뒤에는 관사 없이 <b>de / d'</b>만 써요.", "부정문의 부분관사·부정관사도 <b>de</b>가 돼요 (être 부정문 제외)."],
        examples: [["Il y a beaucoup de monde.", "사람이 많다."], ["Une bouteille d'eau, s'il vous plaît.", "물 한 병 주세요."], ["Je n'ai pas de voiture.", "나는 차가 없다."]] },
      { h: "전치사 + 명사 (숙어)", p: ["<b>avec / sans / en / par / de</b> 뒤의 일반적인 명사는 관사 없이 쓰는 경우가 많아요."],
        examples: [["un café sans sucre", "설탕 없는 커피"], ["avec plaisir · avec patience", "기꺼이 · 참을성 있게"], ["une table en bois", "나무 탁자"], ["en été · en mars · en voiture", "여름에 · 3월에 · 차로"], ["un professeur de français", "프랑스어 선생님"]],
        tip: "avoir faim / soif / peur / besoin / envie / mal / raison 같은 숙어도 관사가 없어요." },
    ],
    exercises: [
      { t: "c", q: "Mon père est ___.", ko: "우리 아버지는 의사다.", o: ["médecin", "un médecin", "le médecin", "de médecin"], a: 0, e: "être + 직업 → 관사 없음" },
      { t: "c", q: "Il y a trop ___ voitures.", ko: "차가 너무 많다.", o: ["de", "des", "les", "du"], a: 0, e: "trop <b>de</b>" },
      { t: "w", q: "Un thé ___ sucre, s'il vous plaît. (없이)", ko: "설탕 없는 차 주세요.", a: ["sans"], e: "<b>sans</b> sucre" },
    ],
  },
  {
    id: "fr-superlatif", level: "B1", week: 37, emoji: "🏆", title: "비교급 · 최상급", sub: "plus … que · le plus beau · le meilleur",
    sections: [
      { h: "비교급 (형용사·부사)", table: { head: ["", "형태", "예"], rows: [["더", "plus … que", "Il est plus grand que moi."], ["같게", "aussi … que", "Elle est aussi gentille que toi."], ["덜", "moins … que", "C'est moins cher qu'avant."]] },
        p: ["명사를 비교할 때는 <b>plus de / autant de / moins de</b> + 명사, 동사는 <b>plus / autant / moins</b>."] },
      { h: "최상급", p: ["<b>le / la / les + plus / moins + 형용사</b>. 범위는 <b>de</b>로: le plus grand musée <b>du</b> monde.", "명사 뒤에 오는 형용사면 관사가 두 번 나와요: le musée <b>le plus</b> célèbre."],
        examples: [["C'est la plus belle ville de France.", "프랑스에서 가장 아름다운 도시다."], ["C'est le quartier le plus calme de Paris.", "파리에서 가장 조용한 동네다."]] },
      { h: "불규칙: bon · bien · mauvais", table: { head: ["원형", "비교급", "최상급"], rows: [["bon(ne) 좋은", "meilleur(e)", "le/la meilleur(e)"], ["bien 잘", "mieux", "le mieux"], ["mauvais 나쁜", "pire (plus mauvais)", "le/la pire"]] },
        tip: "plus bon ✗ → meilleur ✓ · plus bien ✗ → mieux ✓" },
    ],
    exercises: [
      { t: "c", q: "Ce vin est ___ que l'autre.", ko: "이 와인이 다른 것보다 낫다.", o: ["meilleur", "plus bon", "mieux", "le mieux"], a: 0, e: "bon → <b>meilleur</b>" },
      { t: "c", q: "C'est la rue ___ calme du quartier.", ko: "동네에서 가장 조용한 거리다.", o: ["la plus", "plus", "le plus", "très"], a: 0, e: "명사 뒤 최상급 → rue <b>la plus</b> calme" },
      { t: "w", q: "Elle parle anglais ___ que moi. (더 잘)", ko: "그녀는 나보다 영어를 더 잘한다.", a: ["mieux"], e: "bien → <b>mieux</b>" },
    ],
  },
  {
    id: "fr-indef-adj", level: "B1", week: 38, emoji: "🧺", title: "부정형용사", sub: "chaque · tout · plusieurs · quelques · aucun",
    sections: [
      { h: "수량·범위를 나타내는 형용사", table: { head: ["형용사", "뜻", "예"], rows: [["chaque + 단수", "각각의, ~마다", "chaque jour"], ["tout / toute / tous / toutes", "모든, 전체", "toute la journée · tous les jours"], ["plusieurs + 복수", "여러", "plusieurs fois"], ["quelques + 복수", "몇몇", "quelques amis"], ["aucun(e) + 단수 (ne)", "하나도 ~않다", "Je n'ai aucune idée."], ["certain(e)s", "어떤", "certaines personnes"], ["même / autre", "같은 / 다른", "le même sac · un autre café"]] } },
      { h: "tout 의 네 가지 모양", p: ["뒤에 오는 명사의 성·수에 맞춰요. <b>tout le</b> monde(모든 사람), <b>toute la</b> nuit(밤새), <b>tous les</b> ans(매년), <b>toutes les</b> semaines(매주)."],
        tip: "tous les jours = 매일 / toute la journée = 하루 종일 — 헷갈리기 쉬워요!" },
    ],
    exercises: [
      { t: "c", q: "Je fais du sport ___ les jours.", ko: "나는 매일 운동한다.", o: ["tous", "tout", "toutes", "chaque"], a: 0, e: "jours(m.pl) → <b>tous</b>" },
      { t: "c", q: "Elle n'a ___ problème.", ko: "그녀는 아무 문제도 없다.", o: ["aucun", "aucune", "pas", "plusieurs"], a: 0, e: "problème(m) → <b>aucun</b>" },
      { t: "w", q: "___ élève a un ordinateur. (~마다)", ko: "학생마다 컴퓨터가 있다.", a: ["Chaque", "chaque"], e: "<b>Chaque</b> + 단수" },
    ],
  },
  {
    id: "fr-indef-pron", level: "B1", week: 39, emoji: "👥", title: "부정대명사", sub: "quelqu'un · personne · rien · chacun · n'importe qui",
    sections: [
      { h: "누군가 / 아무도 / 무언가 / 아무것도", table: { head: ["긍정", "부정 (ne 와 함께)"], rows: [["quelqu'un 누군가", "personne 아무도"], ["quelque chose 무언가", "rien 아무것도"], ["quelque part 어딘가", "nulle part 어디에도"], ["toujours 항상", "jamais 절대"]] },
        examples: [["Personne n'est venu.", "아무도 안 왔다."], ["Je n'ai rien compris.", "아무것도 이해 못 했다."], ["Je n'ai vu personne.", "아무도 못 봤다."]],
        tip: "복합과거에서 <b>rien</b>은 조동사 뒤(n'ai rien vu), <b>personne</b>는 과거분사 뒤(n'ai vu personne)!" },
      { h: "그 밖의 부정대명사", table: { head: ["대명사", "뜻"], rows: [["chacun(e)", "각자"], ["plusieurs · quelques-un(e)s", "여럿 · 몇몇"], ["certain(e)s", "어떤 사람들(것들)"], ["n'importe qui / quoi / où", "아무나 / 아무거나 / 아무 데나"]] },
        p: ["quelque chose / rien + <b>de</b> + 남성형용사: quelque chose <b>de</b> nouveau, rien <b>d'</b>intéressant."] },
    ],
    exercises: [
      { t: "c", q: "___ ne m'a appelé.", ko: "아무도 나한테 전화 안 했어.", o: ["Personne", "Rien", "Quelqu'un", "Aucun chose"], a: 0, e: "사람 → <b>Personne</b> ne" },
      { t: "c", q: "Tu as vu quelque chose ___ intéressant ?", ko: "뭔가 흥미로운 거 봤어?", o: ["d'", "de l'", "un", "—"], a: 0, e: "quelque chose <b>d'</b>intéressant" },
      { t: "w", q: "Je ne trouve mes lunettes nulle ___.", ko: "안경이 어디에도 없다.", a: ["part"], e: "nulle <b>part</b>" },
    ],
  },
  {
    id: "fr-passif", level: "B1", week: 40, emoji: "🔄", title: "수동태", sub: "être + 과거분사 · par / de",
    sections: [
      { h: "만드는 법", p: ["<b>être</b>(시제 변화) + <b>과거분사</b>(주어에 성·수 일치) + <b>par</b> + 행위자."],
        table: { head: ["시제", "능동", "수동"], rows: [["현재", "Marie écrit la lettre.", "La lettre est écrite par Marie."], ["복합과거", "Marie a écrit la lettre.", "La lettre a été écrite par Marie."], ["미래", "Marie écrira la lettre.", "La lettre sera écrite par Marie."], ["반과거", "Marie écrivait la lettre.", "La lettre était écrite par Marie."]] } },
      { h: "par 와 de", p: ["보통은 <b>par</b>, 감정·상태(aimer, connaître, respecter, couvrir, entourer…)는 <b>de</b>."],
        examples: [["Il est aimé de tous.", "그는 모두에게 사랑받는다."], ["La table est couverte de livres.", "탁자가 책으로 덮여 있다."]] },
      { h: "수동태 대신 쓰는 표현", p: ["프랑스어는 수동태를 영어만큼 자주 쓰지 않아요. 행위자를 말하지 않을 땐 <b>on</b>, 일반적 사실은 <b>대명동사</b>를 자주 써요."],
        examples: [["On parle français au Québec.", "퀘벡에서는 프랑스어를 쓴다."], ["Ce vin se boit frais.", "이 와인은 차갑게 마신다."], ["Il s'est fait voler son vélo.", "그는 자전거를 도둑맞았다."]] },
    ],
    exercises: [
      { t: "c", q: "Ces tableaux ___ par Monet.", ko: "이 그림들은 모네가 그렸다.", o: ["ont été peints", "ont peints", "a été peints", "sont peint"], a: 0, e: "복수 → ont été <b>peints</b>" },
      { t: "c", q: "Elle est respectée ___ ses collègues.", ko: "그녀는 동료들에게 존경받는다.", o: ["de", "à", "avec", "pour"], a: 0, e: "감정 동사 → <b>de</b>" },
      { t: "w", q: "La salle ___ nettoyée demain. (미래)", ko: "강의실은 내일 청소될 것이다.", a: ["sera"], e: "미래 수동 → <b>sera</b> nettoyée" },
    ],
  },
  {
    id: "fr-part-present", level: "B1", week: 40, emoji: "🏃", title: "현재분사", sub: "parlant · étant · ayant · sachant",
    sections: [
      { h: "만드는 법", p: ["<b>nous 현재형</b>에서 -ons 를 빼고 <b>-ant</b>: nous parlons → <b>parlant</b>, nous finissons → <b>finissant</b>.", "불규칙은 세 개뿐: être → <b>étant</b>, avoir → <b>ayant</b>, savoir → <b>sachant</b>."] },
      { h: "쓰임", p: ["① <b>qui</b> + 동사 대신 (주로 글에서): des étudiants <b>parlant</b> français = qui parlent français", "② 이유: <b>Étant</b> malade, il est resté chez lui.", "③ 완료: <b>Ayant</b> fini, elle est partie. (= 끝내고 나서)", "현재분사는 <b>성·수 변화가 없어요</b>. en + 현재분사 = 제롱디프(~하면서)."],
        examples: [["Je cherche un appartement donnant sur le jardin.", "정원 쪽으로 난 아파트를 찾는다."], ["Ne sachant pas quoi faire, j'ai appelé ma mère.", "뭘 해야 할지 몰라서 엄마에게 전화했다."]] },
    ],
    exercises: [
      { t: "c", q: "___ fatigué, il s'est couché tôt.", ko: "피곤해서 그는 일찍 잤다.", o: ["Étant", "Ayant", "Été", "En étant"], a: 0, e: "être → <b>étant</b>" },
      { t: "w", q: "choisir → ___", ko: "고르는", a: ["choisissant"], e: "nous choisissons → <b>choisissant</b>" },
      { t: "c", q: "Les personnes ___ le français peuvent s'inscrire.", ko: "프랑스어를 아는 사람은 등록할 수 있다.", o: ["connaissant", "connaissants", "connues", "connaître"], a: 0, e: "현재분사는 변화 없음" },
    ],
  },
  {
    id: "fr-connecteurs", level: "B1", week: 42, emoji: "🔗", title: "접속사와 연결어", sub: "parce que · comme · donc · pourtant · même si",
    sections: [
      { h: "원인", table: { head: ["표현", "특징"], rows: [["parce que", "가장 일반적, 문장 중간"], ["comme", "문장 맨 앞"], ["puisque", "상대도 아는 이유"], ["car", "글에서, 문장 중간"], ["à cause de + 명사", "나쁜 원인"], ["grâce à + 명사", "좋은 원인"]] } },
      { h: "결과 · 대립", table: { head: ["결과", "대립·양보"], rows: [["donc 그래서", "mais 하지만"], ["alors 그래서 (구어)", "pourtant 그런데도"], ["c'est pourquoi 그러니까", "même si + 직설법 ~라도"], ["par conséquent 그 결과", "alors que ~인 반면"], ["tellement … que 너무 ~해서", "par contre / en revanche 반면에"]] } },
      { h: "글의 흐름", p: ["순서: <b>d'abord</b> → <b>ensuite</b> → <b>puis</b> → <b>enfin</b>", "덧붙이기: <b>en plus, de plus</b> · 확인: <b>en effet</b> · 조건: <b>sinon, sauf si</b>"] },
    ],
    exercises: [
      { t: "c", q: "___ il pleut, on reste ici.", ko: "비가 오니까 여기 있자.", o: ["Comme", "Parce qu'", "Donc", "Pourtant"], a: 0, e: "문장 맨 앞 이유 → <b>Comme</b>" },
      { t: "c", q: "Il est riche, ___ il n'est pas heureux.", ko: "그는 부자지만 행복하지 않다.", o: ["pourtant", "donc", "car", "comme"], a: 0, e: "기대와 반대 → <b>pourtant</b>" },
      { t: "w", q: "Nous avons gagné ___ à toi ! (덕분에)", ko: "네 덕분에 이겼어!", a: ["grâce"], e: "<b>grâce à</b>" },
    ],
  },
  {
    id: "fr-prepositions", level: "B1", week: 43, emoji: "📍", title: "전치사", sub: "décider de · commencer à · depuis · pendant · en/à",
    sections: [
      { h: "동사 + à / de + 동사원형", table: { head: ["+ de", "+ à", "전치사 없음"], rows: [["décider de", "commencer à", "vouloir"], ["essayer de", "apprendre à", "pouvoir"], ["arrêter de", "continuer à", "devoir"], ["oublier de", "réussir à", "aimer"], ["refuser de", "hésiter à", "préférer"], ["rêver de", "aider à", "savoir"]] },
        tip: "모음 앞에서 de → <b>d'</b>: J'ai décidé d'apprendre le français." },
      { h: "시간 전치사", table: { head: ["전치사", "뜻", "예"], rows: [["depuis", "~째, ~부터 (지금도)", "J'habite ici depuis deux ans."], ["pendant", "~동안 (끝난 기간)", "J'ai dormi pendant dix heures."], ["il y a", "~전에", "Il est parti il y a une heure."], ["dans", "(지금부터) ~후에", "Je reviens dans cinq minutes."], ["en", "~만에 (걸린 시간)", "Il a lu le livre en un jour."]] } },
      { h: "교통수단", p: ["안에 타는 것은 <b>en</b>: en voiture, en train, en avion, en bus, en métro", "올라타는 것·걸어서는 <b>à</b>: à pied, à vélo, à moto, à cheval"] },
    ],
    exercises: [
      { t: "c", q: "J'ai oublié ___ fermer la porte.", ko: "문 닫는 걸 잊었다.", o: ["de", "à", "—", "pour"], a: 0, e: "oublier <b>de</b>" },
      { t: "c", q: "Il apprend la guitare ___ six mois.", ko: "그는 6개월째 기타를 배우고 있다.", o: ["depuis", "pendant", "il y a", "dans"], a: 0, e: "지금도 계속 → <b>depuis</b>" },
      { t: "w", q: "Je viens ___ pied.", ko: "걸어서 와.", a: ["à"], e: "<b>à</b> pied" },
    ],
  },
  {
    id: "fr-relatifs-composes", level: "B1", week: 44, emoji: "🪢", title: "복합 관계대명사", sub: "sur lequel · auquel · près duquel",
    sections: [
      { h: "전치사 + lequel", p: ["전치사 뒤에서 사물을 받을 때 <b>lequel</b>을 써요. 가리키는 명사의 성·수에 맞춰요."],
        table: { head: ["", "남성", "여성"], rows: [["단수", "lequel", "laquelle"], ["복수", "lesquels", "lesquelles"]] },
        examples: [["La table sur laquelle j'ai posé mon sac", "내가 가방을 올려놓은 탁자"], ["Le stylo avec lequel j'écris", "내가 쓰고 있는 펜"]] },
      { h: "à / de 와 합쳐지는 형태", table: { head: ["", "à + lequel", "de + lequel"], rows: [["남성 단수", "auquel", "duquel"], ["여성 단수", "à laquelle", "de laquelle"], ["남성 복수", "auxquels", "desquels"], ["여성 복수", "auxquelles", "desquelles"]] },
        p: ["penser à, participer à, grâce à → <b>auquel</b>…", "près de, à côté de, en face de, au milieu de → <b>duquel</b>… (이때는 dont 을 못 써요!)"],
        tip: "사람이면 전치사 + <b>qui</b> 가 더 자연스러워요: l'ami avec qui je voyage. 장소는 <b>où</b>." },
    ],
    exercises: [
      { t: "c", q: "C'est le projet ___ je pense.", ko: "내가 생각하는 프로젝트야.", o: ["auquel", "duquel", "lequel", "dont"], a: 0, e: "penser à → <b>auquel</b>" },
      { t: "c", q: "La gare près ___ j'habite", ko: "내가 사는 곳 근처의 역", o: ["de laquelle", "duquel", "dont", "laquelle"], a: 0, e: "gare(f), près de → <b>de laquelle</b>" },
      { t: "w", q: "Voici la boîte dans ___ j'ai mis les photos.", ko: "이게 사진을 넣어 둔 상자야.", a: ["laquelle"], e: "boîte(f) → <b>laquelle</b>" },
    ],
  },
  {
    id: "fr-cond-passe", level: "B1", week: 46, emoji: "🕰️", title: "조건법 과거와 si 가정문", sub: "Si j'avais su… · j'aurais dû",
    sections: [
      { h: "조건법 과거 만들기", p: ["<b>avoir / être 의 조건법</b> + 과거분사. être 동사는 주어에 일치해요."],
        table: { head: ["avoir 동사", "être 동사"], rows: [["j'aurais parlé", "je serais allé(e)"], ["tu aurais parlé", "tu serais allé(e)"], ["il aurait parlé", "elle serait allée"], ["nous aurions parlé", "nous serions allé(e)s"], ["vous auriez parlé", "vous seriez allé(e)(s)"], ["ils auraient parlé", "elles seraient allées"]] } },
      { h: "si 가정문 세 가지", table: { head: ["si 절", "주절", "의미"], rows: [["présent", "futur", "실제 가능 (날씨가 좋으면 나갈 거야)"], ["imparfait", "conditionnel présent", "현재 사실의 반대·상상 (좋다면 나갈 텐데)"], ["plus-que-parfait", "conditionnel passé", "과거 사실의 반대 (좋았다면 나갔을 텐데)"]] },
        examples: [["Si j'avais su, je serais venu plus tôt.", "알았더라면 더 일찍 왔을 텐데."], ["Si tu m'avais appelé, je t'aurais aidé.", "전화했으면 도와줬을 텐데."]],
        tip: "si 절에는 절대 조건법을 쓰지 않아요: Si j'aurais ✗" },
      { h: "후회와 비난", p: ["<b>j'aurais dû</b> + 동사원형 = ~했어야 했는데", "<b>j'aurais pu</b> + 동사원형 = ~할 수도 있었는데", "<b>j'aurais aimé</b> + 동사원형 = ~했으면 좋았을 텐데"] },
    ],
    exercises: [
      { t: "c", q: "Si j'avais eu de l'argent, j'___ cette maison.", ko: "돈이 있었다면 이 집을 샀을 텐데.", o: ["aurais acheté", "achèterais", "avais acheté", "achèterai"], a: 0, e: "si + 대과거 → <b>조건법 과거</b>" },
      { t: "c", q: "Si tu ___ venu, tu l'aurais vue.", ko: "네가 왔다면 그녀를 봤을 텐데.", o: ["étais", "serais", "es", "avais"], a: 0, e: "venir → être 대과거 → <b>étais</b> venu" },
      { t: "w", q: "J'___ dû partir plus tôt.", ko: "더 일찍 떠났어야 했는데.", a: ["aurais"], e: "<b>aurais</b> dû" },
    ],
  },
  {
    id: "fr-subjonctif", level: "B1", week: 48, emoji: "💭", title: "접속법 현재", sub: "Il faut que tu viennes",
    sections: [
      { h: "만드는 법", p: ["<b>ils 현재형</b>에서 -ent 를 빼고 -e, -es, -e, -ent. nous·vous 는 <b>반과거와 같은 모양</b>(-ions, -iez)."],
        table: { head: ["", "parler", "finir", "prendre"], rows: [["que je", "parle", "finisse", "prenne"], ["que tu", "parles", "finisses", "prennes"], ["qu'il", "parle", "finisse", "prenne"], ["que nous", "parlions", "finissions", "prenions"], ["que vous", "parliez", "finissiez", "preniez"], ["qu'ils", "parlent", "finissent", "prennent"]] } },
      { h: "불규칙", table: { head: ["동사", "je", "nous"], rows: [["être", "sois", "soyons"], ["avoir", "aie", "ayons"], ["aller", "aille", "allions"], ["faire", "fasse", "fassions"], ["pouvoir", "puisse", "puissions"], ["savoir", "sache", "sachions"], ["vouloir", "veuille", "voulions"]] } },
      { h: "언제 쓰나", p: ["주절과 종속절의 주어가 다르고, 주절이 <b>필요·의지·감정·의심</b>을 나타낼 때."],
        table: { head: ["접속법 ✓", "직설법"], rows: [["il faut que, vouloir que", "je pense que, je crois que"], ["être content / triste que", "je suis sûr que"], ["je doute que, je ne pense pas que", "espérer que (예외!)"], ["pour que, avant que, bien que", "parce que, pendant que, après que"]] },
        tip: "주어가 같으면 동사원형: Je veux partir (Je veux que je parte ✗)" },
    ],
    exercises: [
      { t: "c", q: "Il faut que tu ___ tes devoirs.", ko: "너는 숙제를 해야 한다.", o: ["fasses", "fais", "feras", "faisais"], a: 0, e: "faire → <b>fasses</b>" },
      { t: "c", q: "J'espère qu'il ___ beau demain.", ko: "내일 날씨가 좋길 바라.", o: ["fera", "fasse", "fait", "faisait"], a: 0, e: "espérer que → <b>직설법</b>" },
      { t: "w", q: "Je veux que vous ___ heureux. (être)", ko: "너희가 행복하길 바라.", a: ["soyez"], e: "être → <b>soyez</b>" },
    ],
  },
  {
    id: "fr-discours-indirect", level: "B1", week: 50, emoji: "🗣️", title: "간접화법", sub: "Il a dit qu'il viendrait",
    sections: [
      { h: "평서문 · 의문문 · 명령문", table: { head: ["직접화법", "간접화법"], rows: [["« Je suis fatigué. »", "Il dit qu'il est fatigué."], ["« Tu viens ? »", "Il demande si je viens."], ["« Où vas-tu ? »", "Il demande où je vais."], ["« Qu'est-ce que tu fais ? »", "Il demande ce que je fais."], ["« Qu'est-ce qui se passe ? »", "Il demande ce qui se passe."], ["« Viens ! »", "Il me dit de venir."]] } },
      { h: "시제 일치 (전달 동사가 과거일 때)", table: { head: ["직접화법", "→ 간접화법"], rows: [["현재", "반과거"], ["복합과거", "대과거"], ["단순미래", "조건법 현재"], ["근접미래 (je vais partir)", "allait partir"]] },
        examples: [["« Je pars. » → Il a dit qu'il partait.", "떠난다고 했다."], ["« Je suis parti. » → Il a dit qu'il était parti.", "떠났다고 했다."], ["« Je partirai. » → Il a dit qu'il partirait.", "떠날 거라고 했다."]] },
      { h: "시간·장소 표현", table: { head: ["직접", "간접 (과거)"], rows: [["aujourd'hui", "ce jour-là"], ["hier", "la veille"], ["demain", "le lendemain"], ["ici", "là"], ["la semaine prochaine", "la semaine suivante"]] } },
    ],
    exercises: [
      { t: "c", q: "Elle a dit qu'elle ___ malade.", ko: "그녀는 아프다고 말했다.", o: ["était", "est", "sera", "a été"], a: 0, e: "현재 → <b>반과거</b>" },
      { t: "c", q: "Il m'a demandé ___ je voulais.", ko: "그는 내가 뭘 원하는지 물었다.", o: ["ce que", "qu'est-ce que", "si", "que"], a: 0, e: "qu'est-ce que → <b>ce que</b>" },
      { t: "w", q: "Il a dit qu'il ___ le lendemain. (venir)", ko: "그는 다음 날 오겠다고 했다.", a: ["viendrait"], e: "미래 → 조건법 <b>viendrait</b>" },
    ],
  },
]);
