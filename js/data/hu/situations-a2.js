/* 헝가리어 실생활 회화 — A2 */
(function () {
  const T = (de, ko) => ({ who: "them", de, ko });
  const M = (hint, model, ...alts) => ({ who: "me", hint, model, answers: [model, ...alts] });
  const ADD = [
    {
      id: "hetvege", emoji: "🌤️", color: "#E1EFFD", title: "주말 이야기", desc: "지난 주말에 한 일 말하기 (과거형)", level: "A2",
      phrases: [
        ["Mit csináltál a hétvégén?", "주말에 뭐 했어?"], ["Kirándultunk a Pilisben.", "필리시 산에 하이킹 갔어."], ["Moziban voltam a barátaimmal.", "친구들이랑 영화관에 갔었어."],
        ["Egész nap otthon pihentem.", "하루 종일 집에서 쉬었어."], ["Meglátogattam a nagymamámat.", "할머니 댁에 다녀왔어."], ["Nagyon jó volt!", "정말 좋았어!"],
        ["Kicsit unalmas volt.", "좀 지루했어."], ["És te?", "너는?"], ["Képzeld, …", "있잖아, …"], ["Kár, hogy nem jöttél!", "네가 안 와서 아쉬웠어!"],
      ],
      baseInfo: { title: "월요일 아침 동료와", scene: "월요일 아침 사무실에서 동료가 주말 얘기를 꺼내요", keywords: [["hétvége", "주말"], ["kirándul", "하이킹하다"], ["meglátogat", "방문하다"], ["volt", "~였다, 있었다"]] },
      dialogue: [
        T("Szia! Milyen volt a hétvégéd?", "안녕! 주말 어땠어?"),
        M("아주 좋았다고 말해 보세요", "Nagyon jó volt, köszönöm!", "Nagyon jó volt", "Szuper volt"),
        T("Mit csináltál?", "뭐 했어?"),
        M("토요일에 발라톤에 갔다고 말해 보세요", "Szombaton lementem a Balatonra.", "Szombaton a Balatonon voltam", "Szombaton a Balatonra mentem"),
        T("Ó, de jó! Fürödtél is?", "와, 좋았겠다! 수영도 했어?"),
        M("아니, 물이 너무 차가웠다고 말해 보세요", "Nem, mert túl hideg volt a víz.", "Nem, túl hideg volt a víz", "Nem, hideg volt a víz"),
        T("És vasárnap?", "일요일엔?"),
        M("일요일에는 집에서 쉬었다고 말해 보세요", "Vasárnap otthon pihentem.", "Vasárnap pihentem", "Vasárnap otthon maradtam"),
      ],
      roleplay: { ai: "egy barátságos kolléga hétfő reggel az irodában", user: "주말을 보낸 동료", goal: "지난 주말에 한 일 2~3가지를 과거형으로 이야기하기" },
      moreDialogues: [
        { title: "여행 다녀온 친구", scene: "친구가 빈 여행에서 돌아왔어요", keywords: [["utazás", "여행"], ["múzeum", "박물관"], ["drága", "비싼"]], lines: [
          M("여행 어땠는지 물어보세요", "Milyen volt az utazás?", "Milyen volt Bécs?", "Jó volt az utazás?"),
          T("Fantasztikus! Három napig voltunk Bécsben.", "환상적이었어! 빈에 사흘 있었어."),
          M("뭘 봤는지 물어보세요", "Mit láttatok?", "Mit néztetek meg?", "Mit láttál?"),
          T("Sok múzeumot, és ettünk egy igazi bécsi szeletet.", "박물관 많이 봤고, 진짜 비너 슈니첼도 먹었어."),
          M("비쌌는지 물어보세요", "Drága volt?", "Sokba került?", "Drága volt minden?"),
          T("Igen, elég drága volt, de megérte.", "응, 꽤 비쌌는데 그럴 만했어."),
        ] },
      ],
    },
    {
      id: "orvos", emoji: "🩺", color: "#E6F4F1", title: "병원", desc: "증상 말하고 처방 받기", level: "A2",
      phrases: [
        ["Időpontot szeretnék kérni.", "진료 예약하고 싶어요."], ["Fáj a fejem.", "머리가 아파요."], ["Lázas vagyok.", "열이 나요."],
        ["Két napja köhögök.", "이틀째 기침을 해요."], ["Allergiás vagyok a penicillinre.", "페니실린 알레르기가 있어요."], ["Mióta fáj?", "언제부터 아팠어요?"],
        ["Naponta háromszor vegye be.", "하루에 세 번 드세요."], ["Felírok egy gyógyszert.", "약을 처방해 드릴게요."], ["Kaphatok igazolást a munkahelyemre?", "회사에 낼 진단서 받을 수 있을까요?"], ["Jobbulást!", "빨리 나으세요!"],
      ],
      baseInfo: { title: "가정의(háziorvos) 진료", scene: "감기 기운이 있어서 동네 가정의를 찾아갔어요", keywords: [["fáj", "아프다"], ["láz", "열"], ["köhög", "기침하다"], ["gyógyszer", "약"]] },
      dialogue: [
        T("Jó napot! Mi a panasza?", "안녕하세요! 어디가 불편하세요?"),
        M("목이 아프고 열이 난다고 말해 보세요", "Fáj a torkom és lázas vagyok.", "Fáj a torkom, és lázam van", "Fáj a torkom, lázam is van"),
        T("Mióta?", "언제부터요?"),
        M("어제부터라고 말해 보세요", "Tegnap óta.", "Tegnap óta fáj", "Tegnaptól"),
        T("Köhög is?", "기침도 하세요?"),
        M("네, 조금 한다고 말해 보세요", "Igen, egy kicsit.", "Igen, kicsit köhögök", "Igen"),
        T("Megfázott. Felírok egy gyógyszert, naponta kétszer vegye be.", "감기네요. 약 처방해 드릴 테니 하루 두 번 드세요."),
        M("고맙다고 말해 보세요", "Köszönöm szépen, doktor úr!", "Köszönöm szépen", "Köszönöm"),
      ],
      roleplay: { ai: "háziorvos egy budapesti rendelőben, kedves és alapos", user: "감기에 걸린 환자", goal: "증상과 기간을 설명하고, 약 먹는 법을 확인하기" },
      moreDialogues: [
        { title: "약국에서", scene: "처방전을 들고 약국에 갔어요", keywords: [["gyógyszertár", "약국"], ["recept", "처방전"], ["mellékhatás", "부작용"]], lines: [
          M("처방전 약을 달라고 해 보세요", "Jó napot, ezt a receptet szeretném kiváltani.", "Itt a receptem", "Erre a receptre kérem a gyógyszert"),
          T("Tessék. Naponta kétszer, étkezés után.", "여기요. 하루 두 번, 식후에요."),
          M("부작용이 있는지 물어보세요", "Van mellékhatása?", "Vannak mellékhatásai?", "Van valami mellékhatás?"),
          T("Lehet, hogy álmos lesz tőle.", "졸릴 수 있어요."),
        ] },
      ],
    },
    {
      id: "lakas", emoji: "🔑", color: "#FFF1D6", title: "집 구하기", desc: "월셋집 보러 가서 묻기", level: "A2",
      phrases: [
        ["Kiadó lakást keresek.", "월셋집을 구하고 있어요."], ["Hány szobás a lakás?", "방이 몇 개예요?"], ["Mennyi a bérleti díj?", "월세가 얼마예요?"],
        ["A rezsi benne van?", "공과금이 포함돼 있어요?"], ["Mennyi a kaució?", "보증금은 얼마예요?"], ["Bútorozott?", "가구가 딸려 있어요?"],
        ["Mikor lehet beköltözni?", "언제 입주할 수 있어요?"], ["Van lift?", "엘리베이터 있어요?"], ["Megnézhetem a lakást?", "집을 볼 수 있을까요?"], ["Hány emeleten van?", "몇 층이에요?"],
      ],
      baseInfo: { title: "집 보러 가기", scene: "광고를 보고 7구 아파트를 보러 왔어요", keywords: [["albérlet", "월셋집"], ["bérleti díj", "월세"], ["kaució", "보증금"], ["rezsi", "공과금"]] },
      dialogue: [
        T("Jó napot! Ön jött megnézni a lakást?", "안녕하세요! 집 보러 오신 분이죠?"),
        M("네, 그렇다고 말해 보세요", "Igen, jó napot!", "Igen", "Igen, én vagyok"),
        T("Ez a nappali, ott a hálószoba, és itt a konyha.", "여기가 거실이고, 저기가 침실, 여기가 부엌이에요."),
        M("월세가 얼마인지 물어보세요", "Mennyi a bérleti díj?", "Mennyibe kerül havonta?", "Mennyi a bérleti díj havonta?"),
        T("Havi kétszázezer forint, plusz rezsi.", "한 달에 20만 포린트, 공과금 별도예요."),
        M("보증금이 얼마인지 물어보세요", "És mennyi a kaució?", "Mennyi a kaució?", "Kell kaució?"),
        T("Két havi bérleti díj.", "두 달 치 월세예요."),
        M("다음 달부터 입주할 수 있는지 물어보세요", "Jövő hónaptól be tudok költözni?", "Beköltözhetek jövő hónapban?", "Jövő hónapban beköltözhetek?"),
      ],
      roleplay: { ai: "egy budapesti lakástulajdonos, aki kiadja a lakását", user: "집을 보러 온 세입자", goal: "방 개수·월세·보증금·공과금·입주일을 물어보기" },
      moreDialogues: [
        { title: "고장 신고", scene: "입주 후 집주인에게 전화로 고장을 알려요", keywords: [["elromlik", "고장 나다"], ["szerelő", "수리 기사"], ["csöpög", "물이 새다"]], lines: [
          M("세탁기가 고장 났다고 말해 보세요", "Jó napot, elromlott a mosógép.", "Elromlott a mosógép", "Nem működik a mosógép"),
          T("Jaj, sajnálom. Mikor jöhet a szerelő?", "아이고, 죄송해요. 수리 기사가 언제 가면 될까요?"),
          M("내일 오후가 좋다고 말해 보세요", "Holnap délután jó.", "Holnap délután", "Holnap délután ráérek"),
          T("Rendben, kettőkor ott lesz.", "알겠어요, 2시에 갈 거예요."),
        ] },
      ],
    },
    {
      id: "posta", emoji: "📮", color: "#FDE9C9", title: "우체국", desc: "소포 보내고 우표 사기", level: "A2",
      phrases: [
        ["Ezt a csomagot szeretném feladni.", "이 소포를 부치고 싶어요."], ["Koreába megy.", "한국으로 가요."], ["Mennyi idő alatt ér oda?", "도착하는 데 얼마나 걸려요?"],
        ["Ajánlva szeretném küldeni.", "등기로 보내고 싶어요."], ["Kérek három bélyeget.", "우표 세 장 주세요."], ["Ki kell tölteni ezt a lapot.", "이 서류를 작성하셔야 해요."],
        ["Mi van a csomagban?", "소포 안에 뭐가 들었어요?"], ["Ajándék.", "선물이에요."], ["Törékeny.", "깨지기 쉬워요."], ["Hol tudom átvenni a csomagomat?", "제 소포는 어디서 받을 수 있어요?"],
      ],
      baseInfo: { title: "한국으로 소포 보내기", scene: "우체국 창구에서 한국에 소포를 보내요", keywords: [["felad", "부치다"], ["csomag", "소포"], ["ajánlott", "등기"], ["törékeny", "깨지기 쉬운"]] },
      dialogue: [
        T("Jó napot! Mit szeretne?", "안녕하세요! 무엇을 도와드릴까요?"),
        M("이 소포를 한국에 보내고 싶다고 말해 보세요", "Ezt a csomagot szeretném Koreába küldeni.", "Koreába szeretném küldeni ezt a csomagot", "Ezt Koreába küldeném"),
        T("Mi van benne?", "안에 뭐가 들었어요?"),
        M("도자기 컵이라 깨지기 쉽다고 말해 보세요", "Kerámiabögrék, törékeny.", "Bögrék vannak benne, törékeny", "Kerámia, törékeny"),
        T("Rendben. Légipostán vagy földi úton?", "알겠습니다. 항공편으로 하실래요, 육로로 하실래요?"),
        M("며칠 걸리는지 물어보세요", "Mennyi idő alatt ér oda légipostán?", "Hány nap alatt ér oda?", "Mennyi ideig tart?"),
        T("Körülbelül egy hét.", "일주일쯤이요."),
        M("그럼 항공편으로 하겠다고 말해 보세요", "Akkor légipostán kérem.", "Légipostán", "Akkor légipostával"),
      ],
      roleplay: { ai: "postai ügyintéző egy budapesti postán", user: "소포를 보내는 손님", goal: "소포 내용·배송 방법·기간·요금을 확인하고 부치기" },
      moreDialogues: [],
    },
    {
      id: "meghivas", emoji: "🎉", color: "#F8E1F4", title: "초대와 약속", desc: "약속 잡고 초대하기·거절하기", level: "A2",
      phrases: [
        ["Ráérsz szombaton?", "토요일에 시간 돼?"], ["Van kedved moziba jönni?", "영화 보러 갈래?"], ["Szívesen!", "좋아!"],
        ["Sajnos nem érek rá.", "아쉽지만 시간이 안 돼."], ["Majd máskor.", "다음에 하자."], ["Hánykor és hol találkozunk?", "몇 시에 어디서 만나?"],
        ["Mit hozzak?", "뭐 가져갈까?"], ["Ne hozz semmit!", "아무것도 안 가져와도 돼!"], ["Kések egy kicsit.", "조금 늦을 것 같아."], ["Köszönöm a meghívást!", "초대해 줘서 고마워!"],
      ],
      baseInfo: { title: "생일 파티 초대", scene: "친구가 생일 파티에 초대해요", keywords: [["ráér", "시간이 있다"], ["kedv", "의향, 기분"], ["szülinap", "생일"], ["meghív", "초대하다"]] },
      dialogue: [
        T("Szia! Szombaton szülinapi bulit tartok. Eljössz?", "안녕! 토요일에 생일 파티 하는데 올래?"),
        M("기꺼이 간다고 말해 보세요", "Persze, szívesen!", "Szívesen", "Persze, megyek"),
        T("Szuper! Este hétkor kezdünk, nálam.", "좋아! 저녁 7시에 우리 집에서 시작해."),
        M("뭘 가져갈지 물어보세요", "Mit hozzak?", "Vigyek valamit?", "Mit vigyek?"),
        T("Semmit, csak magadat hozd!", "아무것도 필요 없어, 몸만 와!"),
        M("케이크를 하나 굽겠다고 말해 보세요", "Akkor sütök egy tortát.", "Sütök egy tortát", "Hozok egy tortát"),
        T("Az fantasztikus lenne!", "그럼 너무 좋지!"),
      ],
      roleplay: { ai: "egy jó barát, aki meg akar hívni valamire a hétvégén", user: "초대받은 친구", goal: "약속 시간·장소를 정하거나, 정중하게 거절하고 다른 날을 제안하기" },
      moreDialogues: [
        { title: "거절하기", scene: "동료가 금요일 저녁에 맥주 한잔하자고 해요", keywords: [["sajnos", "아쉽게도"], ["máskor", "다음에"], ["jövő héten", "다음 주에"]], lines: [
          T("Péntek este iszunk egy sört?", "금요일 저녁에 맥주 한잔할래?"),
          M("아쉽지만 시간이 안 된다고 말해 보세요", "Sajnos pénteken nem érek rá.", "Sajnos nem érek rá", "Sajnos nem tudok"),
          T("Kár! Akkor máskor?", "아쉽다! 그럼 다음에?"),
          M("다음 주는 어떤지 물어보세요", "Jövő héten jó?", "Mi lenne jövő héten?", "Jövő héten ráérsz?"),
          T("Jó, mondjuk jövő csütörtökön?", "좋아, 다음 주 목요일 어때?"),
          M("좋다고 말해 보세요", "Rendben, jövő csütörtök!", "Rendben", "Jó, akkor csütörtök"),
        ] },
      ],
    },
    {
      id: "furdo", emoji: "♨️", color: "#DFF1F7", title: "온천", desc: "부다페스트 온천에서 표 사고 묻기", level: "A2",
      phrases: [
        ["Egy napijegyet kérek kabinnal.", "개인 탈의실 포함 하루권 주세요."], ["Szekrényt vagy kabint kér?", "사물함으로 하실래요, 탈의실로 하실래요?"], ["Hol van az öltöző?", "탈의실이 어디예요?"],
        ["Lehet törölközőt bérelni?", "수건 빌릴 수 있어요?"], ["Hány fokos a víz?", "물이 몇 도예요?"], ["Itt kötelező az úszósapka?", "여기 수영모 필수예요?"],
        ["Meddig vannak nyitva?", "몇 시까지 열어요?"], ["Hol van a szauna?", "사우나 어디 있어요?"], ["Elvesztettem a karszalagomat.", "손목 밴드를 잃어버렸어요."], ["Nagyon pihentető!", "정말 피로가 풀려요!"],
      ],
      baseInfo: { title: "세체니 온천 매표소", scene: "세체니 온천 매표소에서 입장권을 사요", keywords: [["napijegy", "하루권"], ["kabin", "개인 탈의실"], ["szekrény", "사물함"], ["törölköző", "수건"]] },
      dialogue: [
        T("Jó napot! Mit adhatok?", "안녕하세요! 뭘 드릴까요?"),
        M("하루권 두 장 달라고 해 보세요", "Két napijegyet kérek.", "Két napijegyet szeretnék", "Két jegyet kérek egész napra"),
        T("Szekrénnyel vagy kabinnal?", "사물함으로요, 탈의실로요?"),
        M("사물함으로 달라고 해 보세요", "Szekrénnyel, kérem.", "Szekrénnyel", "Szekrényt kérünk"),
        T("Törölközőt is kérnek?", "수건도 필요하세요?"),
        M("네, 두 장 빌리고 싶다고 말해 보세요", "Igen, két törölközőt szeretnénk bérelni.", "Igen, két törölközőt kérünk", "Igen, kettőt"),
        T("Összesen tizenhatezer forint.", "모두 16,000포린트입니다."),
        M("카드로 계산하겠다고 말해 보세요", "Kártyával fizetek.", "Kártyával", "Kártyával szeretnék fizetni"),
      ],
      roleplay: { ai: "pénztáros a budapesti Széchenyi fürdőben", user: "온천에 온 관광객", goal: "입장권·사물함·수건을 고르고 시설에 대해 묻기" },
      moreDialogues: [],
    },
  ];
  ADD.forEach((s) => {
    const base = Object.assign({ title: "기본 대화", scene: s.desc, keywords: [] }, s.baseInfo, { lines: s.dialogue });
    s.dialogues = [base].concat(s.moreDialogues || []);
  });
  window.SITUATIONS = (window.SITUATIONS || []).concat(ADD);
})();
