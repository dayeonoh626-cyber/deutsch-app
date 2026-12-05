/* 헝가리어 문법 레슨 — B1 */
window.GRAMMAR = (window.GRAMMAR || []).concat([
  {
    id: "hu-felszolito", level: "B1", emoji: "📣", title: "명령형", sub: "olvass! · menjünk! · Üljön le!",
    sections: [
      { h: "명령형 = 어간 + -j- + 인칭", p: ["명령형의 표시는 <b>-j-</b>예요. 2인칭 단수(te)는 어미 없이 <b>어간 + j</b>만 쓰면 돼요: tanulj!, várj!, beszélj!", "Ön(존댓말)에게는 3인칭 형태를, '~하자'는 mi 형태를 써요."],
        table: { head: ["주어", "tanul (뒤)", "beszél (앞)", "ül (앞·원순)"], rows: [["én", "tanuljak", "beszéljek", "üljek"], ["te", "<b>tanulj</b>", "<b>beszélj</b>", "<b>ülj</b>"], ["ő / Ön", "tanuljon", "beszéljen", "üljön"], ["mi", "tanuljunk", "beszéljünk", "üljünk"], ["ti", "tanuljatok", "beszéljetek", "üljetek"], ["ők / Önök", "tanuljanak", "beszéljenek", "üljenek"]] },
        examples: [["Várj egy kicsit!", "잠깐 기다려!"], ["Menjünk haza!", "집에 가자!"], ["Kérem, üljön le!", "앉으세요."], ["Ne siess!", "서두르지 마!"]],
        tip: "부정은 <b>ne</b>: Ne félj! (nem ✗)" },
      { h: "j가 앞 자음과 합쳐지는 동사", p: ["-s, -sz, -z 로 끝나면 j가 그 소리로 바뀌어 겹쳐요. -t 로 끝나는 동사도 모양이 바뀌어요."],
        table: { head: ["동사", "규칙", "te 명령"], rows: [["olvas", "s + j → ss", "olvass"], ["néz", "z + j → zz", "nézz"], ["játszik", "sz + j → ssz", "játssz"], ["fizet", "모음 + t → ss", "fizess"], ["segít", "-ít → -íts", "segíts"], ["fest", "st → ss", "fess"], ["lát", "át → áss", "láss"]] },
        examples: [["Olvass többet!", "책 더 많이 읽어!"], ["Fizess kártyával!", "카드로 내!"], ["Segíts nekem!", "나 좀 도와줘!"]] },
      { h: "정활용 명령과 불규칙", p: ["정해진 목적어가 있으면 te 형은 <b>-d</b>: olvasd, nézd, írd, hozd (Olvasd el a levelet!).", "자주 쓰는 불규칙은 통째로 외워요."],
        table: { head: ["동사", "te", "Ön", "mi"], rows: [["jön", "gyere", "jöjjön", "jöjjünk"], ["van", "légy / legyél", "legyen", "legyünk"], ["eszik", "egyél", "egyen", "együnk"], ["iszik", "igyál", "igyon", "igyunk"], ["vesz", "vegyél (정: vedd)", "vegyen", "vegyünk"], ["tesz", "tegyél (정: tedd)", "tegyen", "tegyünk"], ["visz", "vigyél (정: vidd)", "vigyen", "vigyünk"]] },
        examples: [["Gyere ide!", "이리 와!"], ["Legyen szíves!", "실례지만… (부탁할 때)"], ["Vedd fel a kabátod!", "코트 입어!"]] },
    ],
    exercises: [
      { t: "c", q: "___ egy kicsit!", ko: "잠깐 기다려!", o: ["Várj", "Vársz", "Vár", "Várjak"], a: 0, e: "te 명령 → <b>várj</b>" },
      { t: "c", q: "Kérem, ___ le!", ko: "앉으세요.", o: ["üljön", "ülj", "ül", "üljek"], a: 0, e: "Ön → <b>üljön</b>" },
      { t: "w", q: "___ ide! (jön, te)", ko: "이리 와!", a: ["Gyere"], e: "<b>Gyere</b>" },
    ],
  },
  {
    id: "hu-hogy", level: "B1", emoji: "🙏", title: "hogy + 명령형 (바람·요구)", sub: "Azt akarom, hogy tanulj.",
    sections: [
      { h: "바람·요구·목적에는 명령형", p: ["'~하기를 원해', '~하라고 해', '~하는 게 중요해', '~하도록' 같은 문장에서 <b>hogy</b> 뒤의 동사는 명령형이에요 (다른 언어의 접속법에 해당).", "사실을 말할 때(안다, 본다, 들었다)는 그대로 직설법이에요."],
        table: { head: ["주절", "hogy 절", "뜻"], rows: [["Azt akarom, hogy", "te is <b>gyere</b>.", "너도 오면 좋겠어."], ["Fontos, hogy", "időben <b>érkezz</b>.", "제때 도착하는 게 중요해."], ["Mondd meg neki, hogy", "<b>hívjon</b> fel.", "나한테 전화하라고 그에게 전해."], ["Siess, hogy", "<b>elérd</b> a buszt!", "버스 탈 수 있게 서둘러!"], ["Tudom, hogy", "itt <b>laksz</b>.", "네가 여기 사는 거 알아. (사실 → 직설)"]] },
        examples: [["Az orvos azt mondta, hogy pihenjek.", "의사가 나보고 쉬라고 했어."], ["Azért jöttem, hogy beszéljünk.", "우리 얘기하려고 왔어."]],
        tip: "Azt mondta, hogy <b>jön</b> (그가 온다고 말했다) ↔ Azt mondta, hogy <b>jöjjön</b> (그에게 오라고 말했다)" },
    ],
    exercises: [
      { t: "c", q: "Azt akarom, hogy te is ___.", ko: "너도 오면 좋겠어.", o: ["gyere", "jössz", "jön", "jöjjek"], a: 0, e: "바람 → 명령형 <b>gyere</b>" },
      { t: "c", q: "Tudom, hogy Anna ___ magyarul.", ko: "안나가 헝가리어 공부하는 걸 알아.", o: ["tanul", "tanuljon", "tanulj", "tanulna"], a: 0, e: "사실 → <b>tanul</b>" },
    ],
  },
  {
    id: "hu-feltetel", level: "B1", emoji: "💭", title: "조건법", sub: "olvasnék · lenne · Tudna segíteni?",
    sections: [
      { h: "-na/-ne + 인칭", p: ["동사원형에서 -i를 떼고(olvasn-, beszéln-) 인칭 어미를 붙여요. 1인칭 단수는 뒤·앞 모음 모두 <b>-nék</b>."],
        table: { head: ["주어", "olvas", "beszél", "van"], rows: [["én", "olvasnék", "beszélnék", "lennék"], ["te", "olvasnál", "beszélnél", "lennél"], ["ő", "olvasna", "beszélne", "lenne"], ["mi", "olvasnánk", "beszélnénk", "lennénk"], ["ti", "olvasnátok", "beszélnétek", "lennétek"], ["ők", "olvasnának", "beszélnének", "lennének"]] },
        examples: [["Ha lenne időm, többet olvasnék.", "시간이 있으면 더 많이 읽을 텐데."], ["Ha gazdag lennék, Japánba utaznék.", "부자라면 일본에 갈 텐데."]] },
      { h: "공손한 부탁", p: ["조건법은 정중하게 부탁할 때 아주 많이 써요."],
        table: { head: ["표현", "뜻"], rows: [["Kérnék egy kávét.", "커피 한 잔 주시겠어요?"], ["Tudna segíteni?", "도와주실 수 있으세요?"], ["Szeretnék fizetni.", "계산하고 싶어요."], ["Megmondaná, hány óra van?", "몇 시인지 알려 주시겠어요?"]] },
        tip: "정활용 조건법: olvasnám, olvasnád, olvasná … (Megmondaná …? 의 -ná)" },
    ],
    exercises: [
      { t: "c", q: "Ha lenne pénzem, ___ egy autót.", ko: "돈이 있으면 차를 살 텐데.", o: ["vennék", "veszek", "venne", "vettem"], a: 0, e: "<b>vennék</b>" },
      { t: "w", q: "___ segíteni? (tud, Ön)", ko: "도와주실 수 있으세요?", a: ["Tudna"], e: "<b>Tudna</b>" },
    ],
  },
  {
    id: "hu-vonatkozo", level: "B1", emoji: "🔗", title: "관계사", sub: "aki · ami · ahol · amikor",
    sections: [
      { h: "사람은 aki, 사물은 ami", p: ["관계사는 의문사 앞에 <b>a-</b>를 붙인 꼴이에요: ki → aki, mi → ami, hol → ahol, mikor → amikor.", "관계절 <b>안에서의 역할</b>에 맞게 격 어미를 붙여요."],
        table: { head: ["역할", "사람", "사물"], rows: [["주어", "aki", "ami"], ["목적어", "akit", "amit"], ["~에게", "akinek", "aminek"], ["~와", "akivel", "amivel"], ["~에 대해", "akiről", "amiről"], ["~를 (vár ~ra)", "akire", "amire"], ["복수", "akik, akiket", "amik, amiket"]] },
        examples: [["Az a lány, akit tegnap láttál, a húgom.", "네가 어제 본 여자애가 내 여동생이야."], ["Ez az a könyv, amiről beszéltem.", "이게 내가 말했던 그 책이야."]],
        tip: "격식체·글에서는 ami 대신 <b>amely</b> (amelyet, amelyben …)도 써요." },
      { h: "장소·때", p: ["장소는 hol/hova/honnan 에 맞춰 <b>ahol / ahová / ahonnan</b>, 때는 <b>amikor</b>."],
        examples: [["Ez az a ház, ahol születtem.", "이게 내가 태어난 집이야."], ["Ez az a város, ahová költözünk.", "여기가 우리가 이사 갈 도시야."], ["Emlékszel, amikor megismerkedtünk?", "우리가 처음 만났을 때 기억나?"]] },
    ],
    exercises: [
      { t: "c", q: "Ez az a film, ___ tegnap láttam.", ko: "이게 내가 어제 본 영화야.", o: ["amit", "ami", "akit", "ahol"], a: 0, e: "사물 + 목적어 → <b>amit</b>" },
      { t: "c", q: "A barátom, ___ dolgozom, kedves.", ko: "나랑 같이 일하는 친구는 친절해.", o: ["akivel", "akit", "amivel", "aki"], a: 0, e: "사람 + ~와 → <b>akivel</b>" },
    ],
  },
  {
    id: "hu-birtokos", level: "B1", emoji: "🏷️", title: "소유 구문 · 여러 개 소유", sub: "Anna könyve · könyveim · Péteré",
    sections: [
      { h: "A의 B = A + B-a/-e/-ja/-je", p: ["소유자는 그대로 두고 <b>소유물에 3인칭 소유 어미</b>를 붙여요: Anna könyve (안나의 책), a tanár autója (선생님의 차).", "소유자 앞에 지시어·소유 어미가 있으면 소유자에 <b>-nak/-nek</b>, 소유물 앞에 a/az: <b>Ennek a háznak az</b> ablaka."] ,
        examples: [["Péter háza nagy.", "페테르의 집은 커."], ["A barátomnak a kutyája hatalmas.", "내 친구의 개는 엄청 커."]] },
      { h: "소유물이 여럿 → -i-", p: ["소유물이 여러 개면 소유 어미 앞에 <b>-i-</b>가 들어가요."],
        table: { head: ["", "könyv (앞)", "ház (뒤)", "táska"], rows: [["내", "könyveim", "házaim", "táskáim"], ["네", "könyveid", "házaid", "táskáid"], ["그의", "könyvei", "házai", "táskái"], ["우리", "könyveink", "házaink", "táskáink"], ["너희", "könyveitek", "házaitok", "táskáitok"], ["그들의", "könyveik", "házaik", "táskáik"]] },
        examples: [["Hol vannak a kulcsaim?", "내 열쇠들 어디 있어?"]] },
      { h: "~의 것: -é", p: ["'누구의 것'은 <b>-é</b>: Kié ez? – Annáé. (a/e로 끝나면 á/é로 길어져요.)"], examples: [["Ez a toll Péteré.", "이 펜은 페테르 거야."]] },
    ],
    exercises: [
      { t: "c", q: "Anna ___ piros.", ko: "안나의 차는 빨간색이야.", o: ["autója", "autó", "autóm", "autónak"], a: 0, e: "<b>autója</b>" },
      { t: "c", q: "Hol vannak a ___?", ko: "내 신발들 어디 있어?", o: ["cipőim", "cipőm", "cipői", "cipők"], a: 0, e: "<b>cipőim</b>" },
    ],
  },
  {
    id: "hu-szemelyes", level: "B1", emoji: "🫵", title: "인칭대명사의 격", sub: "engem · nekem · tőlem · velem · rólam",
    sections: [
      { h: "격 어미 + 인칭 어미", p: ["인칭대명사에 격을 붙일 때는 <b>격 어미 자체에 인칭 어미</b>를 달아요: -nál → nálam, -tól → tőlem, -val → velem."],
        table: { head: ["", "én", "te", "ő", "mi", "ti", "ők"], rows: [["목적격", "engem", "téged", "őt", "minket", "titeket", "őket"], ["-nak", "nekem", "neked", "neki", "nekünk", "nektek", "nekik"], ["-val", "velem", "veled", "vele", "velünk", "veletek", "velük"], ["-nál", "nálam", "nálad", "nála", "nálunk", "nálatok", "náluk"], ["-tól", "tőlem", "tőled", "tőle", "tőlünk", "tőletek", "tőlük"], ["-hoz", "hozzám", "hozzád", "hozzá", "hozzánk", "hozzátok", "hozzájuk"], ["-ról", "rólam", "rólad", "róla", "rólunk", "rólatok", "róluk"], ["-ra", "rám", "rád", "rá", "ránk", "rátok", "rájuk"], ["-ban", "bennem", "benned", "benne", "bennünk", "bennetek", "bennük"], ["-ért", "értem", "érted", "érte", "értünk", "értetek", "értük"]] },
        examples: [["Gyere át hozzám!", "우리 집에 놀러 와!"], ["Mit gondolsz rólam?", "나에 대해 어떻게 생각해?"], ["A kulcs nálam van.", "열쇠는 나한테 있어."]],
        tip: "Ön/Önök: Önt, Önnek, Önnel, Önnél … (Ön + 일반 격 어미)" },
    ],
    exercises: [
      { t: "c", q: "Anna moziba megy ___.", ko: "안나는 나랑 영화관에 가.", o: ["velem", "nekem", "engem", "nálam"], a: 0, e: "<b>velem</b>" },
      { t: "w", q: "Mit mondott ___? (te + -ról)", ko: "너에 대해 뭐라고 했어?", a: ["rólad"], e: "<b>rólad</b>" },
    ],
  },
  {
    id: "hu-hat", level: "B1", emoji: "🔓", title: "-hat / -het (해도 된다·할 수 있다)", sub: "Bejöhetek? · Itt nem lehet dohányozni.",
    sections: [
      { h: "어간 + -hat/-het + 인칭", p: ["허락이나 가능성은 동사 어간에 <b>-hat/-het</b>를 붙여요. 그 뒤엔 보통 인칭 어미가 그대로 와요."],
        table: { head: ["주어", "olvas", "beszél", "megy", "eszik"], rows: [["én", "olvashatok", "beszélhetek", "mehetek", "ehetek"], ["te", "olvashatsz", "beszélhetsz", "mehetsz", "ehetsz"], ["ő", "olvashat", "beszélhet", "mehet", "ehet"], ["mi", "olvashatunk", "beszélhetünk", "mehetünk", "ehetünk"], ["ti", "olvashattok", "beszélhettek", "mehettek", "ehettek"], ["ők", "olvashatnak", "beszélhetnek", "mehetnek", "ehetnek"]] },
        examples: [["Bejöhetek?", "들어가도 될까요?"], ["Itt fizethetek kártyával?", "여기서 카드로 계산할 수 있어요?"], ["Holnap eshet az eső.", "내일 비가 올 수도 있어."]],
        tip: "불규칙 어간: megy → me-, jön → jö-, eszik → e-, iszik → i-, vesz → ve-, alszik → alud-, tesz → te-" },
    ],
    exercises: [
      { t: "c", q: "___ ide?", ko: "여기 앉아도 될까요?", o: ["Leülhetek", "Leülök", "Leülhet", "Leülhetsz"], a: 0, e: "<b>Leülhetek</b>" },
    ],
  },
  {
    id: "hu-inf", level: "B1", emoji: "📌", title: "동사원형 인칭형", sub: "Mennem kell. · Nem kell jönnöd.",
    sections: [
      { h: "kell · lehet · szabad + 인칭 동사원형", p: ["'누가 ~해야 한다'는 동사원형에 <b>인칭 어미</b>를 붙여요. 주어는 -nak/-nek 꼴(nekem, neked …)로 앞에 둘 수 있어요."],
        table: { head: ["", "menni", "tanulni", "főzni"], rows: [["(nekem)", "mennem", "tanulnom", "főznöm"], ["(neked)", "menned", "tanulnod", "főznöd"], ["(neki)", "mennie", "tanulnia", "főznie"], ["(nekünk)", "mennünk", "tanulnunk", "főznünk"], ["(nektek)", "mennetek", "tanulnotok", "főznötök"], ["(nekik)", "menniük", "tanulniuk", "főzniük"]] },
        examples: [["Holnap korán kell kelnem.", "내일 일찍 일어나야 해."], ["Nem kell sietned.", "서두를 필요 없어."], ["Sikerült letennem a vizsgát.", "시험에 합격했어."]] },
    ],
    exercises: [
      { t: "c", q: "Nekem haza ___ kell.", ko: "나는 집에 가야 해.", o: ["mennem", "menni", "menned", "megyek"], a: 0, e: "<b>mennem</b> kell" },
    ],
  },
  {
    id: "hu-ig", level: "B1", emoji: "🏁", title: "-ig · -ért · -ként · -ul", sub: "ötig · kenyérért · tanárként · magyarul",
    sections: [
      { h: "모음조화가 없거나 단순한 어미 네 개", p: ["이 어미들은 쓰임이 분명해서 B1에서 한꺼번에 정리해요."],
        table: { head: ["어미", "뜻", "예"], rows: [["-ig", "~까지 (시간·장소)", "hétfőig, a sarokig, Meddig?"], ["-ért", "~을 가지러 · ~을 위해 · ~ 값에 · ~ 때문에", "kenyérért megyek, ezer forintért, Miért?"], ["-ként", "~로서", "tanárként dolgozik"], ["-ul / -ül", "~어로 (언어), 방식", "magyarul, németül, jól, rosszul"]] },
        examples: [["Kilenctől ötig dolgozom.", "9시부터 5시까지 일해."], ["Elmegyek a gyerekért.", "아이 데리러 갈게."], ["Barátként mondom.", "친구로서 하는 말이야."]] },
    ],
    exercises: [
      { t: "c", q: "Péntek___ kész leszek.", ko: "금요일까지 끝낼게.", o: ["ig", "ért", "ként", "ul"], a: 0, e: "<b>-ig</b>" },
    ],
  },
  {
    id: "hu-kepzok", level: "B1", emoji: "🧩", title: "파생 어미로 단어 만들기", sub: "sós · budapesti · szépség · olvasás · olvasó",
    sections: [
      { h: "단어를 늘리는 다섯 가지 어미", p: ["헝가리어는 어미 몇 개로 단어를 많이 만들어요. 이것만 알아도 모르는 단어 뜻을 짐작할 수 있어요."],
        table: { head: ["어미", "만드는 것", "예"], rows: [["-s (-os/-es/-ös)", "~이 있는/든 (형용사)", "só → sós (짠), eső → esős (비 오는)"], ["-i", "~의 (장소·시간 형용사)", "Budapest → budapesti, ma → mai"], ["-ság / -ség", "추상명사", "szép → szépség, barát → barátság"], ["-ás / -és", "행위 명사", "olvas → olvasás, főz → főzés"], ["-ó / -ő", "~하는 사람·것", "ír → író (작가), fest → festő (화가)"], ["-talan / -telen", "~이 없는", "só → sótlan, remény → reménytelen"]] },
        examples: [["A boldogság nem a pénzen múlik.", "행복은 돈에 달려 있지 않아."], ["A mai újság érdekes.", "오늘 신문 재미있어."]] },
    ],
    exercises: [
      { t: "c", q: "Ez a leves túl ___.", ko: "이 수프는 너무 짜.", o: ["sós", "sói", "sóság", "sótlan"], a: 0, e: "<b>sós</b>" },
    ],
  },
]);
