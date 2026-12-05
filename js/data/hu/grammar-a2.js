/* 헝가리어 문법 레슨 — A2 */
window.GRAMMAR = (window.GRAMMAR || []).concat([
  {
    id: "hu-mult", level: "A2", emoji: "⏪", title: "과거형", sub: "olvastam · olvasott · olvasta",
    sections: [
      { h: "과거는 -t / -tt", p: ["과거형은 어간에 <b>-t-</b>(또는 -tt-)를 붙이고 인칭 어미를 달아요. 3인칭 단수는 어미가 없거나 <b>-ott / -ett / -ött</b>."],
        table: { head: ["주어", "tanul (뒤)", "beszél (앞)", "olvas", "néz"], rows: [["én", "tanultam", "beszéltem", "olvastam", "néztem"], ["te", "tanultál", "beszéltél", "olvastál", "néztél"], ["ő", "tanult", "beszélt", "olvas<b>ott</b>", "néz<b>ett</b>"], ["mi", "tanultunk", "beszéltünk", "olvastunk", "néztünk"], ["ti", "tanultatok", "beszéltetek", "olvastatok", "néztetek"], ["ők", "tanultak", "beszéltek", "olvastak", "néztek"]] },
        examples: [["Tegnap moziban voltam.", "어제 영화관에 갔었어."], ["Mit csináltál a hétvégén?", "주말에 뭐 했어?"], ["Péter Bécsben lakott.", "페테르는 빈에 살았다."]],
        tip: "-ít 로 끝나거나 -t 로 끝나는 동사는 모든 인칭에 <b>-tt-</b>: tanítottam, segítettem, fizettem, láttam." },
      { h: "정활용 과거와 불규칙", p: ["정해진 목적어가 있으면 과거도 정활용: olvastam, olvastad, olvast<b>a</b>, olvastuk, olvastátok, olvasták.", "자주 쓰는 불규칙 동사는 따로 외워요."],
        table: { head: ["원형", "én", "ő"], rows: [["van (있다)", "voltam", "volt"], ["megy (가다)", "mentem", "ment"], ["jön (오다)", "jöttem", "jött"], ["eszik (먹다)", "ettem", "evett"], ["iszik (마시다)", "ittam", "ivott"], ["alszik (자다)", "aludtam", "aludt"], ["vesz (사다)", "vettem", "vett"]] },
        examples: [["Megnéztem a filmet.", "그 영화를 봤어."], ["Ki ette meg a tortát?", "누가 케이크 먹었어?"]] },
    ],
    exercises: [
      { t: "c", q: "Tegnap én ___ egy könyvet.", ko: "어제 나는 책을 읽었다.", o: ["olvastam", "olvasok", "olvasott", "olvastad"], a: 0, e: "부정 목적어 + 과거 → <b>olvastam</b>" },
      { t: "c", q: "Ő ___ a filmet.", ko: "그는 그 영화를 봤다.", o: ["látta", "látott", "láttam", "látja"], a: 0, e: "정활용 과거 3인칭 → <b>látta</b>" },
      { t: "w", q: "Tegnap otthon ___. (van, én)", ko: "어제 나는 집에 있었다.", a: ["voltam"], e: "<b>voltam</b>" },
    ],
  },
  {
    id: "hu-jovo", level: "A2", emoji: "⏩", title: "미래와 동사원형", sub: "fogok tanulni · -ni",
    sections: [
      { h: "미래 = fog + 동사원형", p: ["헝가리어는 가까운 미래를 보통 <b>현재형</b>으로 말해요: Holnap moziba megyek. 계획·예측을 분명히 할 때는 <b>fog</b> + 동사원형."],
        table: { head: ["주어", "fog", "예"], rows: [["én", "fogok", "Tanulni fogok."], ["te", "fogsz", "Fogsz jönni?"], ["ő", "fog", "Esni fog."], ["mi", "fogunk", "Utazni fogunk."], ["ti", "fogtok", "Ti is jönni fogtok?"], ["ők", "fognak", "Dolgozni fognak."]] },
        examples: [["Jövőre Budapesten fogok lakni.", "내년엔 부다페스트에 살 거야."], ["Holnap esni fog.", "내일 비 올 거야."]],
        tip: "정해진 목적어가 있으면 fog 도 정활용: fogom, fogod, fogja … (Meg fogom csinálni. 내가 해낼 거야)" },
      { h: "동사원형 -ni", p: ["어간 + <b>-ni</b>: olvasni, tanulni, lakni (-ik 는 떼요). 자음 두 개나 -ít 로 끝나면 <b>-ani / -eni</b>: tanítani, segíteni, küldeni."],
        table: { head: ["원형", "동사원형", ""], rows: [["olvas", "olvasni", "읽다"], ["dolgozik", "dolgozni", "일하다"], ["fest", "festeni", "그리다"], ["megy", "menni", "가다 (불규칙)"], ["jön", "jönni", "오다"], ["eszik / iszik", "enni / inni", "먹다 / 마시다"], ["van", "lenni", "있다, ~이다"]] },
        examples: [["Szeretek úszni.", "수영하는 걸 좋아해."], ["Moziba akarok menni.", "영화 보러 가고 싶어."]] },
    ],
    exercises: [
      { t: "c", q: "Holnap ___ dolgozni.", ko: "내일 나는 일할 거다.", o: ["fogok", "fog", "fogsz", "fogunk"], a: 0, e: "én → <b>fogok</b>" },
      { t: "c", q: "Jövőre Bécsben fogunk ___.", ko: "내년에 우리는 빈에 살 거다.", o: ["lakni", "lakik", "lakunk", "lakani"], a: 0, e: "-ik 떼고 -ni → <b>lakni</b>" },
      { t: "w", q: "Este tévét fogok ___. (néz)", ko: "저녁에 TV 볼 거야.", a: ["nézni"], e: "<b>nézni</b>" },
    ],
  },
  {
    id: "hu-birtok", level: "A2", emoji: "🎒", title: "소유 어미", sub: "könyvem · könyved · könyve",
    sections: [
      { h: "'내 ~'는 명사 끝에", p: ["헝가리어는 '내 책'을 <b>könyv + em</b> 처럼 명사에 어미를 붙여 말해요. 모음조화를 따르고, 모음으로 끝나는 말은 a → á, e → é."],
        table: { head: ["소유자", "könyv (앞)", "ház (뒤)", "alma (모음)", "cipő (원순)"], rows: [["én", "könyvem", "házam", "almám", "cipőm"], ["te", "könyved", "házad", "almád", "cipőd"], ["ő", "könyve", "háza", "almája", "cipője"], ["mi", "könyvünk", "házunk", "almánk", "cipőnk"], ["ti", "könyvetek", "házatok", "almátok", "cipőtök"], ["ők", "könyvük", "házuk", "almájuk", "cipőjük"]] },
        examples: [["Hol van a kulcsom?", "내 열쇠 어디 있지?"], ["Ez a testvérem, Anna.", "얘는 내 동생 안나야."], ["Mi a neved?", "이름이 뭐야?"]],
        tip: "강조할 때는 정관사 + 대명사를 앞에: <b>az én</b> könyvem (내 책), <b>a te</b> házad. '그의 / 그들의'는 둘 다 <b>az ő</b>." },
      { h: "3인칭은 -a/-e 또는 -ja/-je", p: ["3인칭 단수 어미는 단어마다 <b>-a/-e</b>(háza, könyve)나 <b>-ja/-je</b>(barátja, kertje, autója)예요. 모음으로 끝나면 항상 -ja/-je."],
        examples: [["Péter autója piros.", "페테르의 차는 빨간색이다."], ["Anya a kertjében dolgozik.", "엄마는 자기 정원에서 일한다."]] },
    ],
    exercises: [
      { t: "c", q: "Ez az én ___.", ko: "이건 내 책이야.", o: ["könyvem", "könyved", "könyve", "könyvünk"], a: 0, e: "én → <b>-em</b>" },
      { t: "c", q: "Hol van a ___? (너의 열쇠)", ko: "네 열쇠 어디 있어?", o: ["kulcsod", "kulcsom", "kulcsa", "kulcsotok"], a: 0, e: "te → <b>-od</b>" },
      { t: "w", q: "Ez a mi ___. (ház)", ko: "이게 우리 집이야.", a: ["házunk"], e: "mi → <b>házunk</b>" },
    ],
  },
  {
    id: "hu-nekem", level: "A2", emoji: "🎁", title: "나에게 ~이 있다", sub: "Nekem van egy kutyám.",
    sections: [
      { h: "'가지고 있다' = ~에게 ~이 있다", p: ["헝가리어에는 'have' 동사가 없어요. <b>(nekem) van</b> + <b>소유 어미</b> 붙은 명사로 말해요: Van egy kutyám. (나에게 내 개가 있다 → 나 개 있어)"],
        table: { head: ["누구에게", "예", "뜻"], rows: [["nekem", "Van egy kutyám.", "나 개 있어."], ["neked", "Van testvéred?", "너 형제 있어?"], ["neki", "Neki van autója.", "그는 차가 있다."], ["nekünk", "Nincs időnk.", "우리는 시간이 없다."], ["nektek", "Van kertetek?", "너희 정원 있어?"], ["nekik", "Két gyerekük van.", "그들은 아이가 둘이다."]] },
        examples: [["Annának van egy macskája.", "안나는 고양이가 있다."], ["Nincs pénzem.", "돈이 없어."]],
        tip: "nekem·neked 은 강조할 때만 써요. 보통은 'Van egy kutyám.'처럼 소유 어미만으로 충분해요. 이름·명사에는 <b>-nak/-nek</b>: Péter<b>nek</b> van …" },
    ],
    exercises: [
      { t: "c", q: "___ van egy macskám.", ko: "나는 고양이가 있다.", o: ["Nekem", "Neked", "Neki", "Nekünk"], a: 0, e: "macskám(내) ↔ <b>nekem</b>" },
      { t: "c", q: "Neked van ___?", ko: "너 자전거 있어?", o: ["biciklid", "biciklim", "bicikli", "biciklije"], a: 0, e: "neked ↔ <b>-d</b>" },
      { t: "w", q: "___ van egy autója. (Péter)", ko: "페테르는 차가 있다.", a: ["Péternek"], e: "<b>Péternek</b>" },
    ],
  },
  {
    id: "hu-val", level: "A2", emoji: "🤝", title: "-val / -vel (~와, ~로)", sub: "busszal · Annával · tollal",
    sections: [
      { h: "함께, 도구, 교통수단", p: ["<b>-val / -vel</b>은 '~와 함께', '~로(도구·수단)'예요. 모음 뒤에서는 그대로, <b>자음 뒤에서는 v가 그 자음으로 바뀌어 겹자음</b>이 돼요."],
        table: { head: ["단어", "-val/-vel", "규칙"], rows: [["autó", "autóval", "모음 + val"], ["Anna", "Annával", "a → á"], ["toll", "tollal", "이미 겹자음이면 그대로"], ["busz", "busszal", "sz → ssz"], ["vonat", "vonattal", "t → tt"], ["Péter", "Péterrel", "r → rr"], ["tej", "tejjel", "j → jj"]] },
        examples: [["Villamossal megyek dolgozni.", "트램 타고 출근해."], ["Kivel beszéltél? – A tanárral.", "누구랑 얘기했어? – 선생님이랑."], ["Kártyával fizetek.", "카드로 계산할게요."]],
        tip: "대명사: velem, veled, vele, velünk, veletek, velük. 질문은 사람이면 <b>Kivel?</b>, 물건·수단이면 <b>Mivel?</b>" },
    ],
    exercises: [
      { t: "c", q: "___ megyek a belvárosba.", ko: "버스로 시내에 간다.", o: ["Busszal", "Buszval", "Buszal", "Buszvel"], a: 0, e: "sz → <b>ssz</b>al" },
      { t: "c", q: "Jössz ___ moziba?", ko: "나랑 영화 보러 갈래?", o: ["velem", "veled", "vele", "velünk"], a: 0, e: "나와 → <b>velem</b>" },
      { t: "w", q: "Tegnap ___ vacsoráztam. (Péter)", ko: "어제 페테르랑 저녁 먹었어.", a: ["Péterrel"], e: "<b>Péterrel</b>" },
    ],
  },
  {
    id: "hu-igekoto", level: "A2", emoji: "🧲", title: "동사 접두사", sub: "bemegy · kimegy · megír",
    sections: [
      { h: "방향을 알려 주는 접두사", p: ["동사 앞에 붙어 방향이나 완료를 더해 줘요. 사전에는 붙여 써요: <b>be</b>megy (들어가다)."],
        table: { head: ["접두사", "뜻", "예"], rows: [["be-", "안으로", "bemegy 들어가다"], ["ki-", "밖으로", "kimegy 나가다"], ["fel-", "위로", "felmegy 올라가다"], ["le-", "아래로", "lemegy 내려가다"], ["el-", "떠나서, 멀리", "elmegy 떠나다"], ["vissza-", "되돌아", "visszajön 돌아오다"], ["haza-", "집으로", "hazamegy 집에 가다"], ["át-", "건너서", "átmegy 건너가다"], ["meg-", "완료", "megír 다 쓰다"]] },
        examples: [["Bemegyek a boltba.", "가게에 들어갈게."], ["Hazamész?", "집에 가?"], ["Megírtam a levelet.", "편지를 다 썼어."]] },
      { h: "접두사가 떨어질 때", p: ["<b>nem</b>, 의문사, 강조(초점)어가 동사 앞에 오면 접두사는 <b>동사 뒤로</b> 떨어져요.", "fog·akar 같은 조동사가 있으면 접두사가 조동사 앞으로 가기도 해요: Meg fogom csinálni."],
        examples: [["Nem megyek be.", "안 들어갈래."], ["Mikor jössz haza?", "언제 집에 와?"], ["Péter ment el, nem Anna.", "떠난 건 페테르야, 안나가 아니라."]] },
    ],
    exercises: [
      { t: "c", q: "___megyek a szobába.", ko: "방에 들어간다.", o: ["Be", "Ki", "Fel", "Le"], a: 0, e: "안으로 → <b>be-</b>" },
      { t: "c", q: "Ma nem ___.", ko: "오늘은 집에 안 가.", o: ["megyek haza", "hazamegyek", "haza megyek", "megyekhaza"], a: 0, e: "nem 뒤 → 접두사는 동사 <b>뒤로</b>" },
      { t: "c", q: "Mikor ___?", ko: "언제 돌아와?", o: ["jössz vissza", "visszajössz", "vissza jössz", "jösszvissza"], a: 0, e: "의문사 뒤 → <b>jössz vissza</b>" },
    ],
  },
  {
    id: "hu-modal", level: "A2", emoji: "🎚️", title: "할 수 있다·하고 싶다·해야 한다", sub: "tud · akar · szeretne · kell · lehet",
    sections: [
      { h: "조동사 + 동사원형", p: ["조동사 뒤에는 동사원형(-ni)이 와요."],
        table: { head: ["표현", "뜻", "예"], rows: [["tud", "~할 줄 안다", "Tudok úszni."], ["akar", "~하고 싶다 (원하다)", "Moziba akarok menni."], ["szeretne", "~하고 싶어요 (공손)", "Egy kávét szeretnék."], ["kell", "~해야 한다", "Holnap korán kell kelni."], ["lehet", "~할 수 있다 (가능)", "Lehet itt fizetni?"], ["szabad", "~해도 된다", "Itt nem szabad dohányozni."]] },
        examples: [["Tudsz magyarul?", "헝가리어 할 줄 알아?"], ["Mit szeretne inni?", "뭘 드시겠어요?"], ["Nem kell sietni.", "서두를 필요 없어."]],
        tip: "kell·lehet·szabad 는 인칭 변화가 없어요. '내가 ~해야 한다'를 콕 집으려면 B1에서 배울 동사원형 인칭형: <b>dolgoznom kell</b>." },
    ],
    exercises: [
      { t: "c", q: "Te ___ úszni?", ko: "너 수영할 줄 알아?", o: ["tudsz", "tudok", "tud", "tudnak"], a: 0, e: "te → <b>tudsz</b>" },
      { t: "c", q: "Egy teát ___.", ko: "차 한 잔 주세요.", o: ["szeretnék", "akarok", "kell", "tudok"], a: 0, e: "공손한 주문 → <b>szeretnék</b>" },
      { t: "c", q: "Itt nem ___ fényképezni.", ko: "여기서 사진 찍으면 안 돼요.", o: ["szabad", "kell", "tud", "akar"], a: 0, e: "금지 → nem <b>szabad</b>" },
    ],
  },
  {
    id: "hu-ido", level: "A2", emoji: "🕰️", title: "시간 표현", sub: "hétkor · hétfőn · májusban · nyáron",
    sections: [
      { h: "언제?", p: ["시각, 요일, 달, 계절마다 붙는 어미가 달라요."],
        table: { head: ["무엇", "어미", "예"], rows: [["시각", "-kor", "hétkor (7시에), fél nyolckor (7시 반에)"], ["요일", "-n / -on / -en / -ön", "hétfőn, kedden, szombaton · vasárnap (그대로)"], ["달", "-ban / -ben", "májusban, decemberben"], ["계절", "불규칙", "tavasszal, nyáron, ősszel, télen"], ["하루", "그대로", "reggel, délben, délután, este, éjjel"], ["~ 전에", "-ja/-je, -a/-e", "két éve, három napja, egy hete"]] },
        examples: [["Hánykor találkozunk? – Hatkor.", "몇 시에 만나? – 6시에."], ["Nyáron a Balatonra megyünk.", "여름에 발라톤에 가."], ["Két éve élek Budapesten.", "부다페스트에 산 지 2년 됐어."]],
        tip: "헝가리어 '반'은 <b>다음 시각</b> 기준이에요: fél nyolc = 7시 반, negyed kilenc = 8시 15분, háromnegyed hét = 6시 45분." },
    ],
    exercises: [
      { t: "c", q: "A koncert ___ kezdődik. (8시)", ko: "콘서트는 8시에 시작한다.", o: ["nyolckor", "nyolcban", "nyolcon", "nyolc"], a: 0, e: "시각 → <b>-kor</b>" },
      { t: "c", q: "___ dolgozom.", ko: "월요일에 일한다.", o: ["Hétfőn", "Hétfőben", "Hétfőkor", "Hétfő"], a: 0, e: "요일 → <b>-n</b>" },
      { t: "c", q: "fél tíz = ___", ko: "몇 시?", o: ["9:30", "10:30", "10:15", "9:15"], a: 0, e: "fél tíz = 10시를 향해 절반 → <b>9시 반</b>" },
    ],
  },
  {
    id: "hu-hasonlitas", level: "A2", emoji: "📏", title: "비교급·최상급", sub: "nagyobb, mint · a legnagyobb",
    sections: [
      { h: "-bb 와 leg-", p: ["비교급은 <b>-bb</b> (자음 뒤에는 -abb/-ebb), 최상급은 <b>leg-</b> + 비교급. '~보다'는 <b>mint</b> 또는 <b>-nál/-nél</b>."],
        table: { head: ["원급", "비교급", "최상급"], rows: [["nagy", "nagyobb", "legnagyobb"], ["drága", "drágább", "legdrágább"], ["szép", "szebb", "legszebb"], ["jó", "jobb", "legjobb"], ["kicsi", "kisebb", "legkisebb"], ["sok", "több", "legtöbb"], ["könnyű", "könnyebb", "legkönnyebb"], ["nehéz", "nehezebb", "legnehezebb"]] },
        examples: [["Budapest nagyobb, mint Szeged.", "부다페스트는 세게드보다 크다."], ["Péter magasabb Annánál.", "페테르는 안나보다 키가 크다."], ["Ez a legjobb étterem a városban.", "여기가 이 도시 최고의 식당이다."]],
        tip: "sokkal = 훨씬: Ez sokkal olcsóbb. (이게 훨씬 싸다)" },
    ],
    exercises: [
      { t: "c", q: "A vonat ___, mint a busz.", ko: "기차가 버스보다 빠르다.", o: ["gyorsabb", "gyorsbb", "gyorsebb", "leggyorsabb"], a: 0, e: "<b>gyorsabb</b>" },
      { t: "c", q: "Ez a ___ fagyi!", ko: "이게 최고의 아이스크림이야!", o: ["legjobb", "legjóbb", "jobb", "legjó"], a: 0, e: "jó → jobb → <b>legjobb</b>" },
      { t: "c", q: "Anna fiatalabb ___.", ko: "안나는 페테르보다 어리다.", o: ["Péternél", "Péterrel", "Péternek", "Péterben"], a: 0, e: "~보다 → <b>-nél</b>" },
    ],
  },
  {
    id: "hu-nevutok", level: "A2", emoji: "🧱", title: "후치사", sub: "előtt · mögött · mellett · alatt",
    sections: [
      { h: "명사 뒤에 오는 말", p: ["'~ 앞에, ~ 뒤에'는 명사 <b>뒤</b>에 후치사를 따로 써요: a ház előtt (집 앞에)."],
        table: { head: ["어디에?", "어디로?", "뜻"], rows: [["előtt", "elé", "앞"], ["mögött", "mögé", "뒤"], ["mellett", "mellé", "옆"], ["alatt", "alá", "아래"], ["fölött", "fölé", "위 (떨어져서)"], ["között", "közé", "사이"], ["körül", "köré", "주위"]] },
        examples: [["A bank előtt várlak.", "은행 앞에서 기다릴게."], ["Tedd a táskát az asztal alá!", "가방을 책상 밑에 둬!"], ["Vacsora után sétálunk.", "저녁 먹고 산책하자."]],
        tip: "그 밖에: után (후에), előtt (전에), nélkül (없이), helyett (대신), szerint (~에 따르면)." },
      { h: "대명사와 쓸 때", p: ["대명사와 함께면 후치사에 <b>인칭 어미</b>를 붙여요: előttem (내 앞에), melletted (네 옆에), nélküle (그 없이)."],
        examples: [["Ki ül melletted?", "네 옆에 누가 앉아 있어?"], ["Nélküled nem megyek.", "너 없이는 안 가."]] },
    ],
    exercises: [
      { t: "c", q: "A macska az asztal ___ van.", ko: "고양이가 책상 밑에 있다.", o: ["alatt", "alá", "előtt", "fölé"], a: 0, e: "어디에 → <b>alatt</b>" },
      { t: "c", q: "Tedd a széket az ablak ___!", ko: "의자를 창가 옆에 둬!", o: ["mellé", "mellett", "mögött", "alatt"], a: 0, e: "어디로 → <b>mellé</b>" },
      { t: "c", q: "Ki ül ___? (내 옆에)", ko: "누가 내 옆에 앉아?", o: ["mellettem", "mellett én", "melletted", "mellém"], a: 0, e: "<b>mellettem</b>" },
    ],
  },
]);
