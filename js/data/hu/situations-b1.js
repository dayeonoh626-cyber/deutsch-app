/* 헝가리어 실생활 회화 — B1 */
(function () {
  const T = (de, ko) => ({ who: "them", de, ko });
  const M = (hint, model, ...alts) => ({ who: "me", hint, model, answers: [model, ...alts] });
  const ADD = [
    {
      id: "allasinterju", emoji: "💼", color: "#E8E4FB", title: "면접", desc: "자기소개, 경력, 장단점 말하기", level: "B1",
      phrases: [
        ["Mesélne egy kicsit magáról?", "자기소개를 좀 해 주시겠어요?"], ["Három évig dolgoztam egy reklámügynökségnél.", "광고 대행사에서 3년 일했습니다."], ["Miért szeretne nálunk dolgozni?", "왜 저희 회사에서 일하고 싶으세요?"],
        ["Szeretnék új dolgokat tanulni.", "새로운 것을 배우고 싶습니다."], ["Az erősségem, hogy jól dolgozom csapatban.", "제 강점은 팀으로 일을 잘한다는 거예요."], ["Néha túl maximalista vagyok.", "가끔 완벽주의가 너무 심해요."],
        ["Mikor tudna kezdeni?", "언제부터 일할 수 있으세요?"], ["Egy hónap felmondási időm van.", "퇴사 통보 기간이 한 달이에요."], ["Mennyi a fizetés?", "급여가 얼마인가요?"], ["Van lehetőség otthoni munkára?", "재택근무가 가능한가요?"],
      ],
      baseInfo: { title: "부다페스트 IT 회사 면접", scene: "인사 담당자와 마주 앉았어요. 침착하게 경력과 동기를 말해 보세요", keywords: [["tapasztalat", "경력"], ["erősség", "강점"], ["gyengeség", "약점"], ["fizetés", "급여"], ["kezd", "시작하다"]] },
      dialogue: [
        T("Jó napot! Foglaljon helyet. Mesélne egy kicsit magáról?", "안녕하세요! 앉으세요. 자기소개를 좀 해 주시겠어요?"),
        M("이름과 지금 하는 일을 말해 보세요 (예: 저는 민지이고 웹 개발자예요)", "Kim Minji vagyok, webfejlesztőként dolgozom.", "Minji vagyok, webfejlesztő", "A nevem Kim Minji, webfejlesztő vagyok"),
        T("Mennyi tapasztalata van?", "경력이 얼마나 되세요?"),
        M("3년 동안 스타트업에서 일했다고 말해 보세요", "Három évig dolgoztam egy startupnál.", "Három évet dolgoztam egy startupnál", "Három éve dolgozom egy startupnál"),
        T("Miért szeretne nálunk dolgozni?", "왜 저희 회사에서 일하고 싶으세요?"),
        M("새로운 것을 배우고 싶다고 말해 보세요", "Szeretnék új dolgokat tanulni.", "Új dolgokat szeretnék tanulni", "Szeretnék sokat tanulni"),
        T("Mi az erőssége és a gyengesége?", "강점과 약점은 뭐예요?"),
        M("팀으로 일을 잘하지만 가끔 너무 꼼꼼하다고 말해 보세요", "Jól dolgozom csapatban, de néha túl precíz vagyok.", "Jól dolgozom csapatban, de néha túl alapos vagyok", "Csapatjátékos vagyok, de néha túl maximalista vagyok"),
        T("Értem. Mikor tudna kezdeni?", "알겠습니다. 언제부터 일할 수 있으세요?"),
        M("다음 달부터 시작할 수 있다고 말해 보세요", "Jövő hónaptól tudnék kezdeni.", "Jövő hónaptól", "A jövő hónapban tudnék kezdeni"),
        T("Rendben. Van kérdése?", "좋아요. 질문 있으세요?"),
        M("재택근무가 가능한지 물어보세요", "Van lehetőség otthoni munkára?", "Lehet otthonról dolgozni?", "Van home office?"),
        T("Igen, heti két nap. Hamarosan jelentkezünk.", "네, 일주일에 이틀이요. 곧 연락드릴게요."),
      ],
      roleplay: { ai: "HR-es egy budapesti szoftvercégnél, udvarias, de alapos kérdéseket tesz fel", user: "면접 보러 온 지원자", goal: "경력·동기·강점과 약점을 말하고 근무 조건을 하나 물어보기" },
      moreDialogues: [],
    },
    {
      id: "lakasberles", emoji: "🔑", color: "#FDEBD9", title: "집 구하기·고장 신고", desc: "월세 집 보러 가기, 집주인에게 문제 알리기", level: "B1",
      phrases: [
        ["Mennyi a bérleti díj?", "월세가 얼마예요?"], ["A rezsi benne van az árban?", "공과금이 포함돼 있나요?"], ["Mennyi a kaució?", "보증금은 얼마예요?"],
        ["Bútorozott a lakás?", "가구가 딸려 있나요?"], ["Mikor lehet beköltözni?", "언제 입주할 수 있어요?"], ["Elromlott a bojler.", "보일러가 고장 났어요."],
        ["Csöpög a csap.", "수도꼭지에서 물이 새요."], ["Nem működik a fűtés.", "난방이 안 돼요."], ["Mikor tudna jönni egy szerelő?", "수리 기사님이 언제 오실 수 있을까요?"], ["Kérem, minél előbb!", "가능한 한 빨리 부탁드려요!"],
      ],
      baseInfo: { title: "집주인에게 전화", scene: "한겨울인데 난방이 안 돼요. 집주인에게 전화해서 고쳐 달라고 해 보세요", keywords: [["fűtés", "난방"], ["elromlik", "고장 나다"], ["szerelő", "수리 기사"], ["főbérlő", "집주인"]] },
      dialogue: [
        T("Halló, Kovács Gábor.", "여보세요, 코바치 가보르입니다."),
        M("인사하고, 3층(második emelet) 세입자라고 말해 보세요", "Jó napot, a második emeleti lakás bérlője vagyok.", "Jó napot, a második emeleti bérlő vagyok", "Jó napot kívánok, a második emeleti lakásból hívom"),
        T("Ó, jó napot! Mi a probléma?", "아, 안녕하세요! 무슨 문제 있어요?"),
        M("어제부터 난방이 안 된다고 말해 보세요", "Tegnap óta nem működik a fűtés.", "Tegnap óta nem megy a fűtés", "Tegnap óta nincs fűtés"),
        T("Jaj, sajnálom. És meleg víz van?", "아이고, 죄송해요. 온수는 나와요?"),
        M("아니요, 보일러도 고장 난 것 같다고 말해 보세요", "Nincs, szerintem a bojler is elromlott.", "Nincs, szerintem elromlott a bojler", "Nem, azt hiszem, a bojler is elromlott"),
        T("Értem. Holnap délelőtt küldök egy szerelőt. Jó lesz?", "알겠어요. 내일 오전에 기사를 보낼게요. 괜찮아요?"),
        M("오전에는 일하니까 오후가 좋겠다고 말해 보세요", "Délelőtt dolgozom, délután jobb lenne.", "Délután jobb lenne, mert délelőtt dolgozom", "Délután jobb lenne"),
        T("Rendben, akkor délután háromkor.", "좋아요, 그럼 오후 3시에요."),
        M("고맙다고 하고, 빨리 고쳐지면 좋겠다고 말해 보세요", "Köszönöm! Remélem, gyorsan megjavítják, mert nagyon hideg van.", "Köszönöm, remélem, gyorsan megjavítják", "Köszönöm szépen, nagyon hideg van"),
      ],
      roleplay: { ai: "főbérlő Budapesten, kicsit lassan intézi a dolgokat", user: "고장을 알리는 세입자", goal: "문제를 설명하고 수리 날짜·시간을 정하기" },
      moreDialogues: [],
    },
    {
      id: "panasz", emoji: "🧾", color: "#FBE3E8", title: "교환·환불", desc: "물건에 문제가 있을 때 항의하고 바꾸기", level: "B1",
      phrases: [
        ["Szeretném visszaküldeni ezt a terméket.", "이 물건을 반품하고 싶어요."], ["Ki szeretném cserélni.", "교환하고 싶어요."], ["Megvan a blokk?", "영수증 있으세요?"],
        ["Hibás a termék.", "물건에 하자가 있어요."], ["Már az első napon elromlott.", "첫날 바로 고장 났어요."], ["Visszakaphatnám a pénzemet?", "돈을 돌려받을 수 있을까요?"],
        ["Sajnos csak levásárolható utalványt tudunk adni.", "죄송하지만 상품권만 드릴 수 있어요."], ["Beszélhetnék a vezetővel?", "책임자와 이야기할 수 있을까요?"], ["Garanciális a termék.", "보증 기간이 남은 제품이에요."], ["Ez elfogadhatatlan.", "이건 받아들일 수 없어요."],
      ],
      baseInfo: { title: "고장 난 헤어드라이어", scene: "산 지 일주일 된 헤어드라이어가 고장 났어요. 가게에 가서 환불을 요구해 보세요", keywords: [["blokk", "영수증"], ["visszaküld", "반품하다"], ["kicserél", "교환하다"], ["garancia", "보증"], ["visszatérít", "환불하다"]] },
      dialogue: [
        T("Jó napot! Miben segíthetek?", "안녕하세요! 무엇을 도와드릴까요?"),
        M("이 헤어드라이어를 반품하고 싶다고 말해 보세요", "Szeretném visszaküldeni ezt a hajszárítót.", "Vissza szeretném adni ezt a hajszárítót", "Szeretném visszahozni ezt a hajszárítót"),
        T("Mi a gond vele?", "무슨 문제가 있나요?"),
        M("일주일 만에 고장 났다고 말해 보세요", "Egy hete vettem, és már elromlott.", "Egy hét után elromlott", "Egy hét alatt tönkrement"),
        T("Megvan a blokk?", "영수증 있으세요?"),
        M("네, 여기 있다고 말해 보세요", "Igen, tessék.", "Igen, itt van", "Igen, parancsoljon"),
        T("Ki tudjuk cserélni egy újra, ha szeretné.", "원하시면 새 제품으로 교환해 드릴 수 있어요."),
        M("교환 말고 돈을 돌려받고 싶다고 말해 보세요", "Inkább visszakapnám a pénzemet.", "Inkább a pénzemet kérném vissza", "Szeretném visszakapni a pénzemet"),
        T("Rendben, a kártyájára utaljuk vissza. Három-öt munkanap.", "알겠습니다. 카드로 환불해 드릴게요. 영업일 3~5일 걸려요."),
        M("괜찮다고 하고 고맙다고 해 보세요", "Rendben, köszönöm a segítséget.", "Rendben, köszönöm", "Jó, köszönöm szépen"),
      ],
      roleplay: { ai: "eladó egy elektronikai boltban, először csak cserét ajánl", user: "환불을 원하는 손님", goal: "문제를 설명하고 정중하지만 단호하게 환불을 받아 내기" },
      moreDialogues: [],
    },
    {
      id: "velemeny", emoji: "🗣️", color: "#E3F4EA", title: "의견 나누기", desc: "찬성·반대, 이유를 들어 말하기", level: "B1",
      phrases: [
        ["Szerintem …", "내 생각에는 …"], ["Egyetértek veled.", "네 말에 동의해."], ["Nem értek egyet.", "동의하지 않아."],
        ["Ez attól függ.", "그건 상황에 따라 달라."], ["Egyrészt …, másrészt …", "한편으로는 …, 다른 한편으로는 …"], ["Igazad van, de …", "네 말이 맞지만 …"],
        ["Mi a véleményed?", "네 의견은 어때?"], ["Azért, mert …", "왜냐하면 …"], ["Ebben nem vagyok biztos.", "그건 잘 모르겠어."], ["Jó ötlet!", "좋은 생각이야!"],
      ],
      baseInfo: { title: "재택근무, 좋을까?", scene: "카페에서 친구와 재택근무에 대해 이야기해요. 이유를 들어 의견을 말해 보세요", keywords: [["vélemény", "의견"], ["előny", "장점"], ["hátrány", "단점"], ["egyetért", "동의하다"]] },
      dialogue: [
        T("Te mit gondolsz, jobb otthonról dolgozni?", "너는 어떻게 생각해? 집에서 일하는 게 더 나아?"),
        M("내 생각엔 장점도 단점도 있다고 말해 보세요", "Szerintem vannak előnyei és hátrányai is.", "Szerintem van előnye és hátránya is", "Szerintem ennek előnyei és hátrányai is vannak"),
        T("Például?", "예를 들면?"),
        M("한편으로는 출퇴근할 필요가 없다고 말해 보세요", "Egyrészt nem kell ingázni.", "Egyrészt nem kell utazni", "Egyrészt nem kell bejárni az irodába"),
        T("Ez igaz. És másrészt?", "맞아. 그럼 다른 한편으로는?"),
        M("다른 한편으로는 동료들이 그립다고 말해 보세요", "Másrészt hiányoznak a kollégák.", "Másrészt hiányoznak a kollégáim", "Másrészt hiányzik a társaság"),
        T("Én viszont jobban tudok koncentrálni otthon.", "나는 오히려 집에서 더 집중이 잘 돼."),
        M("네 말이 맞지만 그건 사람마다 다르다고 말해 보세요", "Igazad van, de ez embertől függ.", "Igazad van, de ez attól függ", "Igazad van, de ez mindenkinél más"),
        T("Akkor mi lenne a legjobb megoldás?", "그럼 가장 좋은 해결책은 뭘까?"),
        M("일주일에 이틀은 집, 사흘은 사무실이 좋겠다고 말해 보세요", "Szerintem heti két nap otthon, három nap az irodában.", "Két nap otthon, három nap az irodában", "Heti két nap otthonról, három nap bent"),
      ],
      roleplay: { ai: "egy barát, aki mindenről szívesen vitatkozik, de kedves", user: "의견을 말하는 친구", goal: "한 가지 주제(재택근무·도시 vs 시골·SNS)에 대해 이유를 들어 찬반 의견 나누기" },
      moreDialogues: [],
    },
    {
      id: "hivatal", emoji: "🏛️", color: "#E6EEF8", title: "관공서", desc: "주소 등록, 서류 신청, 예약하기", level: "B1",
      phrases: [
        ["Lakcímkártyát szeretnék igényelni.", "주소 카드를 신청하고 싶어요."], ["Milyen dokumentumok kellenek?", "어떤 서류가 필요해요?"], ["Időpontot kell foglalni?", "예약해야 하나요?"],
        ["Ki kell tölteni ezt az űrlapot.", "이 양식을 작성해야 해요."], ["Hol kell aláírni?", "어디에 서명해야 해요?"], ["Mennyi ideig tart?", "얼마나 걸려요?"],
        ["Hozza magával az útlevelét!", "여권을 가져오세요!"], ["Sorszámot kell húzni.", "번호표를 뽑아야 해요."], ["A bérleti szerződés is kell.", "임대 계약서도 필요해요."], ["Postán küldjük ki.", "우편으로 보내 드려요."],
      ],
      baseInfo: { title: "정부 민원실(Kormányablak)", scene: "이사 후 주소를 등록하러 민원실에 왔어요. 필요한 서류를 확인해 보세요", keywords: [["űrlap", "양식"], ["aláír", "서명하다"], ["útlevél", "여권"], ["lakcím", "주소"], ["igényel", "신청하다"]] },
      dialogue: [
        T("Jó napot! Mit szeretne intézni?", "안녕하세요! 어떤 업무 보시겠어요?"),
        M("새 주소를 등록하고 싶다고 말해 보세요", "Szeretném bejelenteni az új lakcímemet.", "Be szeretném jelenteni az új címemet", "Új lakcímet szeretnék bejelenteni"),
        T("Hozta az útlevelét és a bérleti szerződést?", "여권하고 임대 계약서 가져오셨어요?"),
        M("여권은 있는데 계약서는 집에 두고 왔다고 말해 보세요", "Az útlevél nálam van, de a szerződést otthon hagytam.", "Az útlevelem megvan, de a szerződés otthon maradt", "Útlevél van, de a szerződést otthon felejtettem"),
        T("Sajnos a szerződés nélkül nem tudjuk elintézni.", "죄송하지만 계약서 없이는 처리할 수 없어요."),
        M("내일 다시 와도 되는지 물어보세요", "Holnap visszajöhetek?", "Visszajöhetek holnap?", "Holnap újra jöhetek?"),
        T("Igen, de érdemes online időpontot foglalni.", "네, 그런데 온라인으로 예약하시는 게 좋아요."),
        M("어느 사이트에서 예약할 수 있는지 물어보세요", "Melyik oldalon lehet időpontot foglalni?", "Hol lehet online időpontot foglalni?", "Melyik weboldalon foglalhatok?"),
        T("A magyarorszag.hu oldalon. Itt van egy papír a címmel.", "magyarorszag.hu 사이트에서요. 여기 주소 적어 드릴게요."),
        M("고맙다고 하고 인사해 보세요", "Köszönöm szépen, viszontlátásra!", "Köszönöm, viszontlátásra", "Köszönöm a segítséget, viszontlátásra"),
      ],
      roleplay: { ai: "ügyintéző egy budapesti kormányablakban, segítőkész, de ragaszkodik a szabályokhoz", user: "서류를 처리하러 온 외국인", goal: "업무를 설명하고 필요한 서류·예약 방법·처리 기간을 확인하기" },
      moreDialogues: [],
    },
    {
      id: "utazasiiroda", emoji: "🧳", color: "#FFF4D6", title: "여행 문제 해결", desc: "기차 지연·취소, 대체 교통 묻기", level: "B1",
      phrases: [
        ["Késik a vonat.", "기차가 연착돼요."], ["Törölték a járatot.", "운행이 취소됐어요."], ["Mikor indul a következő?", "다음 건 언제 출발해요?"],
        ["Lekéstem a csatlakozást.", "환승편을 놓쳤어요."], ["Érvényes a jegyem a következő vonatra?", "제 표로 다음 기차를 탈 수 있나요?"], ["Kapok kártérítést?", "보상받을 수 있나요?"],
        ["Van pótlóbusz?", "대체 버스가 있어요?"], ["Melyik vágányról indul?", "몇 번 선로에서 출발해요?"], ["Át kell szállnom?", "갈아타야 하나요?"], ["Ez nem az én hibám.", "이건 제 잘못이 아니에요."],
      ],
      baseInfo: { title: "뉘가티 역 매표소", scene: "세게드행 기차가 취소됐어요. 매표소 직원에게 어떻게 가야 하는지 물어보세요", keywords: [["töröl", "취소하다"], ["késik", "늦다"], ["pótlóbusz", "대체 버스"], ["kártérítés", "보상"], ["vágány", "선로"]] },
      dialogue: [
        T("Jó napot, következő!", "안녕하세요, 다음 분!"),
        M("세게드행 기차가 취소됐다고 말해 보세요", "Jó napot, törölték a szegedi vonatot.", "Törölték a szegedi vonatot", "Jó napot, a szegedi vonatot törölték"),
        T("Igen, sajnos műszaki hiba miatt. Van pótlóbusz.", "네, 안타깝게도 기술적인 문제 때문에요. 대체 버스가 있어요."),
        M("버스가 어디서 언제 출발하는지 물어보세요", "Honnan és mikor indul a busz?", "Hol és mikor indul a pótlóbusz?", "Mikor és honnan indul?"),
        T("Húsz perc múlva, az állomás előtt.", "20분 뒤에 역 앞에서요."),
        M("제 표가 버스에서도 유효한지 물어보세요", "A jegyem a buszon is érvényes?", "Érvényes a jegyem a buszra?", "Ezzel a jeggyel felszállhatok a buszra?"),
        T("Igen, természetesen.", "네, 물론이죠."),
        M("한 시간 이상 늦는데 보상받을 수 있는지 물어보세요", "Több mint egy órát késünk. Kapok kártérítést?", "Kapok kártérítést, ha egy órát késünk?", "Jár kártérítés a késésért?"),
        T("Igen, a MÁV honlapján tudja igényelni.", "네, MÁV 홈페이지에서 신청하시면 돼요."),
        M("고맙다고 말해 보세요", "Köszönöm a segítséget!", "Köszönöm szépen", "Köszönöm"),
      ],
      roleplay: { ai: "jegypénztáros a Nyugati pályaudvaron, kicsit fáradt, de segítőkész", user: "기차가 취소된 여행자", goal: "대체 교통편, 표 사용 여부, 보상 방법을 알아내기" },
      moreDialogues: [],
    },
  ];
  ADD.forEach((s) => {
    const base = Object.assign({ title: "기본 대화", scene: s.desc, keywords: [] }, s.baseInfo, { lines: s.dialogue });
    s.dialogues = [base].concat(s.moreDialogues || []);
  });
  window.SITUATIONS = (window.SITUATIONS || []).concat(ADD);
})();
