/* 헝가리어 실생활 회화 — 추가 대화 + 새 상황 (A2~B1) */
(function () {
  const T = (de, ko) => ({ who: "them", de, ko });
  const M = (hint, model, ...alts) => ({ who: "me", hint, model, answers: [model, ...alts] });
  const D = (title, scene, keywords, lines) => ({ title, scene, keywords, lines });

  const MORE = {
    posta: [D("소포 찾으러 가기", "부재중이라 소포를 못 받았어요. 우체국에 쪽지를 들고 왔어요", [["csomag", "소포"], ["értesítő", "안내 쪽지"], ["személyi igazolvány", "신분증"], ["aláír", "서명하다"]], [
      T("Jó napot! Miben segíthetek?", "안녕하세요! 무엇을 도와드릴까요?"),
      M("소포를 찾으러 왔다고, 여기 쪽지가 있다고 하세요", "Egy csomagért jöttem, itt van az értesítő.", "Csomagot szeretnék átvenni, itt az értesítő", "Itt van az értesítő, egy csomagért jöttem"),
      T("Kérem a személyi igazolványát vagy útlevelét.", "신분증이나 여권 주세요."),
      M("여권 여기 있다고 하세요", "Tessék, itt az útlevelem.", "Itt van az útlevelem", "Tessék, az útlevelem"),
      T("Köszönöm. Itt írja alá, legyen szíves.", "감사합니다. 여기에 서명해 주세요."),
      M("어디에 서명하는지 다시 물어보세요", "Hol kell aláírni?", "Hova írjam alá?", "Itt kell aláírni?"),
      T("Itt, a vonal fölött. Tessék, a csomagja.", "여기, 선 위에요. 여기 소포요."),
    ])],
    furdo: [D("온천 표 사기", "세체니 온천 매표소에서 표를 사요", [["belépő", "입장권"], ["kabin", "탈의실 칸"], ["szekrény", "사물함"], ["törölköző", "수건"]], [
      T("Jó napot! Hány főre?", "안녕하세요! 몇 분이세요?"),
      M("한 명이라고, 사물함 있는 입장권을 달라고 하세요", "Egy szekrényes belépőt kérek.", "Egy főre, szekrényes belépővel", "Egy főre, szekrénnyel"),
      T("Hétvégén ez kilencezer forint.", "주말에는 9천 포린트예요."),
      M("수건도 빌릴 수 있는지 물어보세요", "Törölközőt is lehet bérelni?", "Lehet törölközőt bérelni?", "Van törölközőbérlés?"),
      T("Igen, ezer forint, és kétezer a kaució.", "네, 천 포린트에 보증금 2천이에요."),
      M("그것도 달라고, 카드로 낸다고 하세요", "Azt is kérem. Kártyával fizetek.", "Azt is kérek, kártyával fizetnék", "Kérem azt is, kártyával"),
      T("Rendben. Jó fürdőzést!", "알겠습니다. 온천 즐겁게 하세요!"),
    ])],
    allasinterju: [D("합격 전화", "면접 일주일 뒤 회사에서 전화가 왔어요", [["állás", "일자리"], ["szerződés", "계약서"], ["kezdés", "시작"], ["fizetés", "급여"]], [
      T("Jó napot, Kovács Anna vagyok a Nova Kft.-től. Jó hírem van: Önt választottuk!", "안녕하세요, 노바사의 코바치 안나예요. 좋은 소식이에요, 합격하셨어요!"),
      M("정말 기쁘다고 하세요", "Ez nagyszerű, nagyon örülök!", "Nagyon örülök, köszönöm!", "Szuper, nagyon boldog vagyok!"),
      T("Április elsején tudna kezdeni?", "4월 1일에 시작하실 수 있어요?"),
      M("한 달 퇴사 통보 기간이 있어서 가능하다고 하세요", "Igen, egy hónap a felmondási időm, úgyhogy jó.", "Igen, egy hónap felmondásom van, az pont jó", "Igen, az belefér a felmondási időbe"),
      T("Remek. A szerződést e-mailben küldöm.", "좋아요. 계약서는 이메일로 보낼게요."),
      M("급여도 계약서에 있는지 물어보세요", "A fizetés is benne van a szerződésben?", "Benne van a fizetés is?", "A szerződésben szerepel a fizetés?"),
      T("Igen, minden benne van. Üdvözöljük a csapatban!", "네, 다 있어요. 팀에 오신 걸 환영해요!"),
    ])],
    lakasberles: [D("집 보러 가기", "부다페스트 7구의 원룸을 보러 왔어요", [["albérlet", "월세 집"], ["rezsi", "공과금"], ["kaució", "보증금"], ["bútorozott", "가구 딸린"]], [
      T("Jó napot! Ez lenne a lakás, harmincöt négyzetméter.", "안녕하세요! 여기가 그 집이에요, 35제곱미터요."),
      M("월세가 얼마인지 물어보세요", "Mennyi a bérleti díj?", "Mennyi a lakbér?", "Mennyibe kerül havonta?"),
      T("Havi százötvenezer forint.", "한 달에 15만 포린트예요."),
      M("공과금이 포함인지 물어보세요", "A rezsi benne van?", "A rezsi benne van az árban?", "Ez rezsivel együtt van?"),
      T("Nem, az átlagosan havi harmincezer.", "아니요, 공과금은 한 달 평균 3만 정도예요."),
      M("보증금이 얼마인지 물어보세요", "És mennyi a kaució?", "Mennyi kauciót kell fizetni?", "Mekkora a kaució?"),
      T("Két havi bérleti díj.", "두 달 치 월세요."),
      M("언제 입주할 수 있는지 물어보세요", "Mikor lehet beköltözni?", "Mikortól költözhetek be?", "Mikor költözhetnék be?"),
      T("Akár jövő héten.", "빠르면 다음 주에도 돼요."),
    ])],
    panasz: [D("택배가 안 왔어요", "온라인 주문이 '배송 완료'인데 없어요. 고객센터에 전화해요", [["csomag", "택배"], ["kézbesít", "배달하다"], ["szomszéd", "이웃"], ["újraküld", "다시 보내다"]], [
      T("Ügyfélszolgálat, jó napot! Miben segíthetek?", "고객센터입니다, 무엇을 도와드릴까요?"),
      M("택배가 배송 완료로 나오는데 못 받았다고 하세요", "A csomagom kézbesítettként szerepel, de nem kaptam meg.", "Azt írja, hogy kézbesítették, de nem kaptam meg", "Nem kaptam meg a csomagot, pedig kézbesítettnek látszik"),
      T("Sajnálom. Megnézte a szomszédoknál?", "죄송해요. 이웃집에 확인해 보셨어요?"),
      M("네, 물어봤는데 아무한테도 없다고 하세요", "Igen, megkérdeztem, de senkinél nincs.", "Igen, senkinél sincs", "Megnéztem, nincs ott"),
      T("Elindítok egy vizsgálatot, ez két napig tart.", "조사를 시작할게요, 이틀 걸려요."),
      M("다시 보내 줄 수 있는지 물어보세요", "Újra tudják küldeni?", "El tudják küldeni újra?", "Lehet újraküldeni?"),
      T("Igen, ha nem kerül elő, ingyen újraküldjük.", "네, 안 찾아지면 무료로 다시 보내 드려요."),
    ])],
    velemeny: [D("재택근무, 좋을까?", "동료 페테르와 재택근무에 대해 이야기해요", [["home office", "재택근무"], ["szerintem", "내 생각엔"], ["egyrészt", "한편으로"], ["kompromisszum", "타협"]], [
      T("Szerintem a home office a jövő. Te mit gondolsz?", "난 재택근무가 미래라고 봐. 넌 어떻게 생각해?"),
      M("한편으로는 시간을 많이 아낀다고 하세요", "Egyrészt sok időt megspórolunk.", "Egyrészt sok időt spórolunk", "Egyrészt rengeteg időt nyerünk"),
      T("Pontosan! Nincs dugó, nincs tömeg.", "맞아! 길 막힐 일도 없고 사람에 치일 일도 없고."),
      M("다른 한편으로는 동료들을 덜 본다고 하세요", "Másrészt ritkábban látjuk a kollégákat.", "Másrészt ritkábban találkozunk a kollégákkal", "Másrészt kevesebb a kapcsolat a kollégákkal"),
      T("Ez igaz. Akkor mi a megoldás?", "그건 맞아. 그럼 해결책은?"),
      M("내 생각엔 일주일에 이틀 집, 사흘 사무실이 좋다고 하세요", "Szerintem heti két nap otthon, három nap az irodában.", "Szerintem két nap otthon és három bent", "Szerintem két nap home office, három nap iroda"),
      T("Jó kompromisszum!", "좋은 타협이네!"),
    ])],
    hivatal: [D("은행 계좌 열기", "부다페스트 은행 창구에서 계좌를 열어요", [["bankszámla", "은행 계좌"], ["lakcímkártya", "주소 카드"], ["számlavezetési díj", "계좌 유지 수수료"], ["bankkártya", "은행 카드"]], [
      T("Jó napot! Miben segíthetek?", "안녕하세요! 무엇을 도와드릴까요?"),
      M("계좌를 열고 싶다고 하세요", "Szeretnék bankszámlát nyitni.", "Bankszámlát szeretnék nyitni", "Számlát szeretnék nyitni"),
      T("Kérem az útlevelét és a lakcímkártyáját.", "여권이랑 주소 카드 주세요."),
      M("여기 있다고 하세요", "Tessék, itt vannak.", "Itt vannak, tessék", "Tessék"),
      T("Köszönöm. A számlavezetési díj havi ezer forint.", "감사합니다. 계좌 유지 수수료는 한 달에 천 포린트예요."),
      M("카드는 언제 받을 수 있는지 물어보세요", "Mikor kapom meg a bankkártyát?", "Mikor jön a kártya?", "Mikor lesz kész a bankkártya?"),
      T("Egy héten belül postán érkezik.", "일주일 안에 우편으로 와요."),
      M("앱도 있는지 물어보세요", "Van mobilalkalmazás is?", "Van applikáció?", "Van mobilbank?"),
      T("Igen, rögtön le is töltheti.", "네, 바로 내려받으실 수 있어요."),
    ])],
    utazasiiroda: [D("호텔 방에 문제가 있어요", "호텔 방 에어컨이 안 돼요. 프런트에 전화해요", [["légkondi", "에어컨"], ["nem működik", "작동하지 않다"], ["szobát cserél", "방을 바꾸다"], ["azonnal", "바로"]], [
      T("Recepció, jó estét!", "프런트입니다, 안녕하세요!"),
      M("312호인데 에어컨이 안 된다고 하세요", "Jó estét, a 312-es szobából hívom. Nem működik a légkondi.", "A 312-es szobában nem működik a légkondi", "Nem megy a légkondi a 312-esben"),
      T("Elnézést kérek! Azonnal küldök valakit.", "죄송합니다! 바로 사람을 보낼게요."),
      M("방을 바꿀 수 있는지 물어보세요", "Lehetne szobát cserélni?", "Tudnék másik szobát kapni?", "Át tudnék költözni egy másik szobába?"),
      T("Természetesen, van egy szabad szoba az ötödik emeleten.", "물론이죠, 5층에 빈방이 있어요."),
      M("완벽하다고 고맙다고 하세요", "Tökéletes, köszönöm szépen!", "Szuper, köszönöm!", "Nagyon köszönöm!"),
    ])],
  };

  const NEW = [
    {
      id: "gyogyszertar", emoji: "💊", color: "#E3F1FB", title: "약국", desc: "증상 말하고 약 사기", level: "A2",
      phrases: [
        ["Fáj a fejem.", "머리가 아파요."], ["Fáj a torkom.", "목이 아파요."], ["Lázas vagyok.", "열이 나요."],
        ["Köhögök.", "기침이 나요."], ["Van valami fejfájásra?", "두통약 있어요?"], ["Kell hozzá recept?", "처방전이 필요해요?"],
        ["Naponta hányszor kell bevenni?", "하루에 몇 번 먹어야 해요?"], ["Allergiás vagyok a penicillinre.", "페니실린 알레르기가 있어요."], ["Étkezés után.", "식후에."], ["Jobbulást!", "얼른 나으세요!"],
      ],
      dialogues: [
        D("두통약 사기", "머리가 아파서 약국에 들어갔어요", [["fejfájás", "두통"], ["tabletta", "알약"], ["recept", "처방전"], ["naponta", "하루에"]], [
          T("Jó napot! Miben segíthetek?", "안녕하세요! 무엇을 도와드릴까요?"),
          M("머리가 아프다고, 두통약 있는지 물어보세요", "Fáj a fejem. Van valami fejfájásra?", "Fáj a fejem, van valami rá?", "Van valami fejfájás ellen?"),
          T("Mióta fáj?", "언제부터 아프세요?"),
          M("어제부터라고 하세요", "Tegnap óta.", "Tegnap óta fáj", "Tegnap kezdődött"),
          T("Ezt a tablettát ajánlom. Naponta háromszor egyet.", "이 알약을 권해 드려요. 하루 세 번 한 알씩이요."),
          M("처방전이 필요한지 물어보세요", "Kell hozzá recept?", "Receptköteles?", "Kell recept?"),
          T("Nem, recept nélkül kapható. Kétezer forint.", "아니요, 처방전 없이 살 수 있어요. 2천 포린트예요."),
          M("카드로 내도 되는지 물어보세요", "Fizethetek kártyával?", "Lehet kártyával fizetni?", "Kártyával lehet?"),
          T("Persze. Jobbulást!", "물론이죠. 얼른 나으세요!"),
        ]),
        D("감기 증상 설명하기", "열이 나고 목이 아파요. 약사에게 증상을 설명해요", [["láz", "열"], ["torok", "목"], ["szirup", "시럽"], ["pihen", "쉬다"]], [
          T("Mi a panasza?", "어디가 불편하세요?"),
          M("열이 나고 목이 아프다고 하세요", "Lázas vagyok, és fáj a torkom.", "Lázam van és fáj a torkom", "Fáj a torkom és lázas vagyok"),
          T("Köhög is?", "기침도 하세요?"),
          M("네, 밤에 많이 한다고 하세요", "Igen, főleg éjszaka.", "Igen, sokat köhögök éjjel", "Igen, éjszaka sokat"),
          T("Allergiás valamire?", "알레르기 있는 거 있으세요?"),
          M("페니실린 알레르기가 있다고 하세요", "Igen, a penicillinre.", "Allergiás vagyok a penicillinre", "Igen, penicillinre"),
          T("Akkor ezt a szirupot adom. Étkezés után, és sokat pihenjen!", "그럼 이 시럽을 드릴게요. 식후에 드시고 푹 쉬세요!"),
        ]),
      ],
      roleplay: { ai: "gyógyszerész egy budapesti patikában, kedves és alapos", user: "몸이 안 좋은 손님", goal: "증상을 말하고 약 먹는 방법을 묻기" },
    },
    {
      id: "fodrasz", emoji: "💇", color: "#FBE7EF", title: "미용실", desc: "예약하고 원하는 머리 설명하기", level: "A2",
      phrases: [
        ["Szeretnék időpontot foglalni.", "예약하고 싶어요."], ["Csak egy kicsit vágjon le belőle.", "조금만 다듬어 주세요."], ["Rövidebbre szeretném.", "더 짧게 하고 싶어요."],
        ["Ne túl rövidre!", "너무 짧지 않게요!"], ["Frufrut is kérek.", "앞머리도 잘라 주세요."], ["Mennyibe kerül egy hajvágás?", "커트 얼마예요?"],
        ["Festést is szeretnék.", "염색도 하고 싶어요."], ["Így jó lesz.", "이 정도면 될 것 같아요."], ["Nagyon tetszik!", "정말 마음에 들어요!"], ["Mosással együtt?", "샴푸 포함인가요?"],
      ],
      dialogues: [
        D("전화 예약", "동네 미용실에 전화해서 예약해요", [["időpont", "예약 시간"], ["hajvágás", "커트"], ["szabad", "비어 있는"], ["holnap", "내일"]], [
          T("Szalon Bella, jó napot!", "살롱 벨라입니다, 안녕하세요!"),
          M("내일 커트 예약하고 싶다고 하세요", "Jó napot! Holnapra szeretnék időpontot foglalni hajvágásra.", "Holnapra szeretnék egy hajvágást", "Szeretnék időpontot holnapra, hajvágásra"),
          T("Délután négykor van szabad időpont.", "오후 4시가 비어 있어요."),
          M("좋다고 하고 얼마인지 물어보세요", "Jó, megfelel. Mennyibe kerül?", "Rendben. Mennyi lesz?", "Jó. Mennyibe kerül a hajvágás?"),
          T("Mosással és szárítással nyolcezer forint.", "샴푸랑 드라이 포함 8천 포린트예요."),
          M("좋다고, 이름을 말하세요", "Rendben, Kim Minji vagyok.", "Jó, a nevem Kim Minji", "Kim Minji névre kérem"),
          T("Felírtam. Holnap várjuk!", "적어 뒀어요. 내일 뵐게요!"),
        ]),
        D("의자에 앉아서", "미용사가 어떻게 자를지 물어봐요", [["levág", "자르다"], ["rövid", "짧은"], ["frufru", "앞머리"], ["tetszik", "마음에 들다"]], [
          T("Na, hogy szeretné?", "자, 어떻게 해 드릴까요?"),
          M("조금만 다듬어 달라고, 너무 짧지 않게 하라고 하세요", "Csak egy kicsit vágjon le belőle, ne túl rövidre.", "Csak egy kicsit, de ne túl rövidre", "Egy kicsit vágjon le, ne legyen túl rövid"),
          T("Rendben. Frufrut is vágjak?", "알겠어요. 앞머리도 자를까요?"),
          M("네, 앞머리도 해 달라고 하세요", "Igen, frufrut is kérek.", "Igen, a frufrut is", "Igen, kérek frufrut is"),
          T("Kész is vagyunk. Mit szól hozzá?", "다 됐어요. 어때요?"),
          M("정말 마음에 든다고 하세요", "Nagyon tetszik, köszönöm!", "Nagyon szép lett, köszönöm!", "Szuper lett, köszönöm!"),
        ]),
      ],
      roleplay: { ai: "fodrász egy pesti szalonban, beszédes és vidám", user: "머리를 자르러 온 손님", goal: "원하는 스타일을 설명하고 가격 묻기" },
    },
  ];

  const S = window.SITUATIONS || [];
  S.forEach((s) => { if (MORE[s.id]) s.dialogues = s.dialogues.concat(MORE[s.id]); });
  window.SITUATIONS = S.concat(NEW);
})();
