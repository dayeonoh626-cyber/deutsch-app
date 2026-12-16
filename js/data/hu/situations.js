/* 헝가리어 실생활 회화
   phrases: [헝가리어, 한국어] · dialogue: 상대방 {who:"them", de, ko} / 내 차례 {who:"me", hint, answers, model}
   (필드 이름 de 는 '공부하는 언어 문장'이라는 뜻으로 그대로 써요) */
(function () {
  const T = (de, ko) => ({ who: "them", de, ko });
  const M = (hint, model, ...alts) => ({ who: "me", hint, model, answers: [model, ...alts] });

  window.SITUATIONS = [
    {
      id: "intro", emoji: "🙋", color: "#FFE6DA", title: "자기소개", desc: "이름, 출신, 하는 일 말하기", level: "A1",
      phrases: [
        ["Szia! Mina vagyok.", "안녕! 나는 미나야."], ["Hogy hívnak?", "이름이 뭐야?"], ["Mina a nevem.", "내 이름은 미나야."],
        ["Koreából jövök.", "한국에서 왔어."], ["Honnan jössz?", "어디서 왔어?"], ["Egy éve lakom Budapesten.", "부다페스트에 산 지 1년 됐어."],
        ["Művészetet tanulok az egyetemen.", "대학에서 미술을 공부해."], ["Egy kicsit beszélek magyarul.", "헝가리어 조금 해."],
        ["Örülök, hogy megismerhetlek!", "만나서 반가워!"], ["Én is!", "나도!"],
      ],
      baseInfo: { title: "파티에서 처음 만난 사람", scene: "친구 집 파티에서 처음 보는 사람이 말을 걸어요", keywords: [["hív", "부르다 (Hogy hívnak? 이름이 뭐야?)"], ["honnan", "어디에서"], ["tanul", "공부하다"], ["örülök", "반가워"]] },
      dialogue: [
        T("Szia! Bence vagyok. Téged hogy hívnak?", "안녕! 나는 벤체야. 너는 이름이 뭐야?"),
        M("이름을 말해 보세요 (예: Mina)", "Mina vagyok.", "Mina a nevem", "Engem Minának hívnak", "Mina"),
        T("Örülök, Mina! Honnan jössz?", "반가워, 미나! 어디서 왔어?"),
        M("한국에서 왔다고 말해 보세요", "Koreából jövök.", "Koreából", "Koreai vagyok", "Dél-Koreából jövök"),
        T("Ó, de jó! És mit csinálsz Budapesten?", "오, 멋지다! 부다페스트에서는 뭐 해?"),
        M("미술을 공부한다고 말해 보세요", "Művészetet tanulok.", "Művészetet tanulok az egyetemen", "Diák vagyok", "Egyetemista vagyok"),
        T("Szuper! Már nagyon jól beszélsz magyarul.", "대단하다! 벌써 헝가리어 엄청 잘하네."),
        M("고맙다고 말해 보세요", "Köszönöm, kedves vagy!", "Köszönöm szépen", "Köszi"),
      ],
      roleplay: { ai: "Bence, egy kedves egyetemista egy házibulin Budapesten", user: "파티에서 처음 만난 사람", goal: "서로 자기소개하기 (이름, 출신, 하는 일, 취미)" },
      moreDialogues: [
        { title: "어학원 첫날", scene: "어학원 첫 수업에서 선생님이 자기소개를 시켜요", keywords: [["bemutatkozik", "자기소개하다"], ["óta", "~부터, ~째"], ["miért", "왜"]], lines: [
          T("Jó napot mindenkinek! Bemutatkozna?", "여러분 안녕하세요! 자기소개해 주시겠어요?"),
          M("이름과 한국인이라는 걸 말해 보세요", "Jó napot! A nevem Mina, koreai vagyok.", "Mina vagyok, koreai vagyok", "Mina vagyok, Koreából jöttem"),
          T("Köszönöm. Mióta van Magyarországon?", "고마워요. 헝가리에 온 지 얼마나 됐어요?"),
          M("석 달 됐다고 말해 보세요", "Három hónapja.", "Három hónapja vagyok itt", "Három hónap óta"),
          T("És miért tanul magyarul?", "왜 헝가리어를 배워요?"),
          M("부다페스트에서 공부하고 싶어서라고 말해 보세요", "Mert Budapesten szeretnék tanulni.", "Mert itt akarok tanulni", "Mert Budapesten tanulok"),
        ] },
      ],
    },
    {
      id: "cafe", emoji: "☕", color: "#F3E3D3", title: "카페", desc: "음료 주문하고 계산하기", level: "A1",
      phrases: [
        ["Egy kávét kérek.", "커피 한 잔 주세요."], ["Egy cappuccinót szeretnék.", "카푸치노 한 잔 할게요."],
        ["Egy forró csokit kérek.", "핫초코 한 잔 주세요."], ["Itt fogyasztja vagy elviszi?", "드시고 가세요, 가져가세요?"],
        ["Itt fogyasztom.", "여기서 마실게요."], ["Elviszem.", "가져갈게요."], ["Zabtejjel kérem.", "오트밀크로 주세요."],
        ["Fizethetek kártyával?", "카드로 계산해도 돼요?"], ["Mennyit fizetek?", "얼마예요?"], ["Köszönöm, viszontlátásra!", "감사합니다, 안녕히 계세요!"],
      ],
      baseInfo: { title: "카페에서 주문하기", scene: "동네 카페 카운터에서 주문해요", keywords: [["kérek", "주세요"], ["szeretnék", "~하고 싶어요 (공손)"], ["elvitelre", "포장"], ["kártyával", "카드로"]] },
      dialogue: [
        T("Jó napot! Mit kér?", "안녕하세요! 뭘 드릴까요?"),
        M("라테 한 잔 달라고 해 보세요", "Egy lattét kérek.", "Egy lattét szeretnék", "Egy lattét kérek szépen"),
        T("Kicsit vagy nagyot?", "작은 거요, 큰 거요?"),
        M("큰 걸로 달라고 해 보세요", "Nagyot kérek.", "Nagyot", "Egy nagyot"),
        T("Itt fogyasztja vagy elviszi?", "드시고 가세요, 가져가세요?"),
        M("가져간다고 말해 보세요", "Elviszem.", "Elvitelre kérem", "Elvitelre"),
        T("Ezerkétszáz forint lesz.", "1200포린트입니다."),
        M("카드로 계산해도 되는지 물어보세요", "Fizethetek kártyával?", "Lehet kártyával fizetni?", "Kártyával lehet?"),
        T("Persze. Tessék, a kávéja!", "물론이죠. 여기 커피 나왔습니다!"),
        M("고맙다고 하고 인사해 보세요", "Köszönöm, viszontlátásra!", "Köszönöm", "Köszönöm szépen, viszlát"),
      ],
      roleplay: { ai: "barista egy hangulatos budapesti kávézóban", user: "손님", goal: "음료를 골라 주문하고 계산하기" },
      moreDialogues: [
        { title: "케이크도 하나", scene: "커피와 함께 먹을 케이크를 골라요", keywords: [["sütemény", "케이크"], ["ajánl", "추천하다"], ["dobostorta", "도보시 토르타"]], lines: [
          T("Kér mellé süteményt is?", "케이크도 같이 드릴까요?"),
          M("뭘 추천하는지 물어보세요", "Mit ajánl?", "Mit ajánlana?", "Melyik a legjobb?"),
          T("A dobostorta nagyon finom, és a rétes is friss.", "도보시 토르타가 아주 맛있고, 레테시도 신선해요."),
          M("레테시를 하나 달라고 해 보세요", "Akkor egy rétest kérek.", "Egy rétest kérek", "Egy almás rétest kérek"),
          T("Almás vagy túrós?", "사과 맛이요, 튀로 치즈 맛이요?"),
          M("사과 맛으로 달라고 해 보세요", "Almásat kérek.", "Almásat", "Az almásat kérem"),
        ] },
      ],
    },
    {
      id: "piac", emoji: "🥕", color: "#E6F4DF", title: "시장에서 장보기", desc: "무게·개수 말하고 값 묻기", level: "A1",
      phrases: [
        ["Mennyibe kerül egy kiló alma?", "사과 1킬로에 얼마예요?"], ["Fél kiló paradicsomot kérek.", "토마토 500그램 주세요."],
        ["Kérek három paprikát.", "파프리카 세 개 주세요."], ["Ez friss?", "이거 신선해요?"], ["Még valamit?", "더 필요한 거 있으세요?"],
        ["Köszönöm, mást nem kérek.", "고마워요, 그거면 돼요."], ["Van szatyra?", "봉지 있으세요?"], ["Nincs aprópénzem.", "잔돈이 없어요."],
        ["Megkóstolhatom?", "맛봐도 돼요?"], ["Ez túl drága.", "이건 너무 비싸요."],
      ],
      baseInfo: { title: "중앙시장 채소 가게", scene: "부다페스트 중앙시장(Nagycsarnok)에서 채소를 사요", keywords: [["kiló", "킬로"], ["fél", "반"], ["mennyibe kerül", "얼마예요"], ["még valamit", "더 필요한 거"]] },
      dialogue: [
        T("Jó napot! Mit adhatok?", "안녕하세요! 뭘 드릴까요?"),
        M("토마토 1킬로 달라고 해 보세요", "Egy kiló paradicsomot kérek.", "Egy kiló paradicsomot", "Kérek egy kiló paradicsomot"),
        T("Tessék. Még valamit?", "여기요. 더 필요한 거 있으세요?"),
        M("파프리카 두 개도 달라고 해 보세요", "Két paprikát is kérek.", "Két paprikát kérek", "Még két paprikát"),
        T("Csípőset vagy édeset?", "매운 거요, 단 거요?"),
        M("단 걸로 달라고 해 보세요", "Édeset kérek.", "Édeset", "Az édeset kérem"),
        T("Rendben. Összesen ezerötszáz forint.", "알겠습니다. 전부 1500포린트예요."),
        M("돈을 건네며 '여기요'라고 해 보세요", "Tessék.", "Tessék, itt van", "Itt van"),
      ],
      roleplay: { ai: "egy barátságos zöldséges a budapesti Nagycsarnokban", user: "장 보러 온 손님", goal: "채소와 과일을 원하는 양만큼 사고 값을 치르기" },
      moreDialogues: [
        { title: "맛보기", scene: "치즈 가게에서 맛을 보고 골라요", keywords: [["kóstol", "맛보다"], ["szelet", "조각"], ["deka", "10그램 단위"]], lines: [
          T("Segíthetek?", "도와드릴까요?"),
          M("이 치즈 맛봐도 되는지 물어보세요", "Megkóstolhatom ezt a sajtot?", "Kóstolhatom?", "Megkóstolhatom?"),
          T("Persze, tessék.", "물론이죠, 드셔 보세요."),
          M("아주 맛있다고 말해 보세요", "Nagyon finom!", "Ez nagyon finom", "Finom"),
          T("Mennyit adhatok?", "얼마나 드릴까요?"),
          M("20데카(200g) 달라고 해 보세요", "Húsz dekát kérek.", "Húsz dekát", "Kérek húsz dekát"),
        ] },
      ],
    },
    {
      id: "irany", emoji: "🧭", color: "#E3ECFB", title: "길 묻기", desc: "어디 있는지·어떻게 가는지 묻기", level: "A1",
      phrases: [
        ["Elnézést, hol van a metró?", "실례합니다, 지하철이 어디 있어요?"], ["Hogy jutok el a Lánchídhoz?", "세체니 다리까지 어떻게 가요?"],
        ["Messze van?", "멀어요?"], ["Gyalog öt perc.", "걸어서 5분이에요."], ["Menjen egyenesen!", "똑바로 가세요!"],
        ["Forduljon jobbra!", "오른쪽으로 도세요!"], ["A második utcán balra.", "두 번째 길에서 왼쪽이요."], ["A sarkon van.", "모퉁이에 있어요."],
        ["Nem vagyok idevalósi.", "저는 여기 사람이 아니에요."], ["Köszönöm a segítséget!", "도와주셔서 고마워요!"],
      ],
      baseInfo: { title: "길에서 박물관 찾기", scene: "시내에서 행인에게 국립박물관 가는 길을 물어요", keywords: [["hol van", "어디 있어요"], ["egyenesen", "똑바로"], ["balra / jobbra", "왼쪽 / 오른쪽으로"], ["messze", "멀리"]] },
      dialogue: [
        M("실례한다고 하고 박물관이 어디 있는지 물어보세요", "Elnézést, hol van a Nemzeti Múzeum?", "Bocsánat, hol van a múzeum?", "Elnézést, hol van a múzeum?"),
        T("A Nemzeti Múzeum? Menjen egyenesen, aztán a második utcán balra.", "국립박물관이요? 쭉 가다가 두 번째 길에서 왼쪽으로 가세요."),
        M("먼지 물어보세요", "Messze van?", "Messze van ide?", "Az messze van?"),
        T("Nem, gyalog körülbelül tíz perc.", "아니요, 걸어서 10분쯤이에요."),
        M("고맙다고 말해 보세요", "Értem, köszönöm szépen!", "Köszönöm szépen", "Köszönöm a segítséget"),
        T("Szívesen! Jó sétát!", "천만에요! 즐거운 산책 하세요!"),
      ],
      roleplay: { ai: "egy segítőkész budapesti járókelő az utcán", user: "길을 잃은 관광객", goal: "가고 싶은 곳의 위치와 가는 방법, 거리를 물어보기" },
      moreDialogues: [
        { title: "트램 정류장 찾기", scene: "트램 2번 정류장을 찾고 있어요", keywords: [["megálló", "정류장"], ["villamos", "트램"], ["túloldal", "건너편"]], lines: [
          M("2번 트램 정류장이 어디 있는지 물어보세요", "Elnézést, hol van a kettes villamos megállója?", "Hol van a kettes villamos?", "Hol a kettes villamos megálló?"),
          T("A túloldalon, a híd mellett.", "건너편, 다리 옆에 있어요."),
          M("이 트램이 국회의사당에 가는지 물어보세요", "Ez a villamos megy a Parlamenthez?", "A Parlamenthez megy?", "Ez megy a Parlamenthez?"),
          T("Igen, három megálló.", "네, 세 정거장이에요."),
        ] },
      ],
    },
    {
      id: "etterem", emoji: "🍲", color: "#FCE3DC", title: "식당", desc: "자리 잡고 주문하고 계산하기", level: "A1",
      phrases: [
        ["Egy asztalt szeretnék két főre.", "두 명 자리 부탁해요."], ["Kérhetem az étlapot?", "메뉴판 주시겠어요?"],
        ["Mit ajánl?", "뭘 추천하세요?"], ["Egy gulyáslevest kérek.", "굴라시 수프 하나 주세요."], ["Vegetáriánus vagyok.", "저는 채식주의자예요."],
        ["Egy pohár vizet kérek.", "물 한 잔 주세요."], ["Nagyon finom volt!", "정말 맛있었어요!"], ["Fizetni szeretnék.", "계산할게요."],
        ["Kérem a számlát!", "계산서 주세요!"], ["Külön fizetünk.", "따로 계산할게요."],
      ],
      baseInfo: { title: "전통 식당에서 저녁", scene: "헝가리 전통 식당(étterem)에서 저녁을 먹어요", keywords: [["étlap", "메뉴판"], ["főétel", "메인 요리"], ["számla", "계산서"], ["borravaló", "팁"]] },
      dialogue: [
        T("Jó estét! Hány főre?", "안녕하세요! 몇 분이세요?"),
        M("두 명이라고 말해 보세요", "Két főre, kérem.", "Két főre", "Ketten vagyunk"),
        T("Parancsoljanak, itt az étlap. Mit hozhatok inni?", "이쪽으로 오세요, 메뉴판 여기 있습니다. 마실 건 뭘 드릴까요?"),
        M("화이트 와인 두 잔 달라고 해 보세요", "Két pohár fehérbort kérünk.", "Két fehérbort kérünk", "Két pohár fehér bort kérek"),
        T("És enni mit hozhatok?", "식사는 뭘로 하시겠어요?"),
        M("굴라시 수프와 파프리카 치킨을 달라고 해 보세요", "Egy gulyáslevest és egy paprikás csirkét kérünk.", "Egy gulyást és egy paprikás csirkét kérünk", "Gulyáslevest és paprikás csirkét kérünk"),
        T("Rendben. Még valamit?", "알겠습니다. 더 필요한 건요?"),
        M("그거면 된다고 말해 보세요", "Köszönjük, ennyi.", "Köszönöm, ennyi", "Nem, köszönjük"),
      ],
      roleplay: { ai: "pincér egy hagyományos magyar étteremben Budapesten", user: "저녁 먹으러 온 손님", goal: "자리 잡기, 음료·요리 주문, 맛 평가, 계산하기" },
      moreDialogues: [
        { title: "계산하기", scene: "식사를 마치고 계산해요", keywords: [["számla", "계산서"], ["borravaló", "팁"], ["kártya", "카드"]], lines: [
          M("계산하고 싶다고 말해 보세요", "Fizetni szeretnénk.", "Kérjük a számlát", "Fizetni szeretnék"),
          T("Együtt vagy külön?", "같이 하세요, 따로 하세요?"),
          M("같이 계산한다고 말해 보세요", "Együtt.", "Együtt fizetünk", "Együtt, kérem"),
          T("Kilencezer-hatszáz forint lesz.", "9600포린트입니다."),
          M("팁 포함해서 만 포린트로 하라고 말해 보세요", "Legyen tízezer.", "Tízezer legyen", "Kerekítse tízezerre"),
          T("Köszönöm szépen! Jó estét!", "감사합니다! 좋은 저녁 되세요!"),
        ] },
      ],
    },
    {
      id: "kozlekedes", emoji: "🚋", color: "#FFF3C4", title: "교통", desc: "표 사고 트램·지하철 타기", level: "A1",
      phrases: [
        ["Egy vonaljegyet kérek.", "1회권 하나 주세요."], ["Egy hetijegyet szeretnék.", "일주일권 하나 주세요."],
        ["Hol lehet jegyet venni?", "표는 어디서 살 수 있어요?"], ["Ez a busz megy a Széll Kálmán térre?", "이 버스 셀 칼만 광장에 가요?"],
        ["Hányadik megálló?", "몇 번째 정거장이에요?"], ["Itt kell átszállnom?", "여기서 갈아타야 해요?"], ["Mikor indul a következő vonat?", "다음 기차는 언제 출발해요?"],
        ["Melyik vágányról indul?", "몇 번 승강장에서 출발해요?"], ["Késik a vonat.", "기차가 늦어요."], ["Le szeretnék szállni.", "내릴게요."],
      ],
      baseInfo: { title: "지하철역 매표소", scene: "지하철역 매표소(pénztár)에서 표를 사요", keywords: [["jegy", "표"], ["bérlet", "정기권"], ["érvényesít", "개찰하다"], ["átszáll", "갈아타다"]] },
      dialogue: [
        T("Jó napot! Mit adhatok?", "안녕하세요! 뭘 드릴까요?"),
        M("일주일권을 달라고 해 보세요", "Egy hetijegyet kérek.", "Egy hetijegyet szeretnék", "Hetijegyet kérek"),
        T("Tessék. Diák?", "여기요. 학생이세요?"),
        M("아니라고 말해 보세요", "Nem, nem vagyok diák.", "Nem", "Nem vagyok diák"),
        T("Akkor tízezer forint.", "그럼 1만 포린트예요."),
        M("공항 버스가 어디서 출발하는지 물어보세요", "Honnan indul a reptéri busz?", "Hol van a reptéri busz?", "Honnan megy a busz a repülőtérre?"),
        T("A Deák térről, a 100E-s busz.", "데아크 광장에서요, 100E번 버스예요."),
        M("고맙다고 말해 보세요", "Köszönöm szépen, viszontlátásra!", "Köszönöm szépen", "Köszi"),
      ],
      roleplay: { ai: "pénztáros egy budapesti metróállomáson", user: "표를 사려는 여행자", goal: "알맞은 표를 사고 가는 방법 묻기" },
      moreDialogues: [
        { title: "검표원", scene: "트램에서 검표원(ellenőr)이 표를 보여 달래요", keywords: [["ellenőr", "검표원"], ["érvényesít", "개찰하다"], ["bírság", "벌금"]], lines: [
          T("Jó napot, jegyeket, bérleteket kérem!", "안녕하세요, 표 보여 주세요!"),
          M("여기 있다고 말해 보세요", "Tessék, itt van.", "Tessék", "Itt van a jegyem"),
          T("Köszönöm, rendben van.", "감사합니다, 됐습니다."),
          M("다음 정거장이 어딘지 물어보세요", "Mi a következő megálló?", "Melyik a következő megálló?", "Mi a következő?"),
          T("A Deák Ferenc tér.", "데아크 페렌츠 광장이에요."),
        ] },
      ],
    },
    {
      id: "szallas", emoji: "🏨", color: "#EDE4F7", title: "숙소", desc: "체크인하고 필요한 것 묻기", level: "A1",
      phrases: [
        ["Foglalásom van Kim Mina névre.", "김미나 이름으로 예약했어요."], ["Két éjszakára foglaltam.", "2박 예약했어요."],
        ["Hánykor van a reggeli?", "아침 식사는 몇 시예요?"], ["Mi a wifi jelszó?", "와이파이 비밀번호가 뭐예요?"], ["Nem működik a zuhany.", "샤워기가 고장 났어요."],
        ["Kérhetek még egy törölközőt?", "수건 하나 더 받을 수 있을까요?"], ["Hánykor kell kijelentkezni?", "체크아웃은 몇 시예요?"],
        ["Itt hagyhatom a bőröndöm?", "여행 가방 여기 맡겨도 돼요?"], ["Csendes a szoba?", "방이 조용해요?"], ["A kulcsot kérem.", "열쇠 주세요."],
      ],
      baseInfo: { title: "호텔 체크인", scene: "부다페스트 호텔 프런트에서 체크인해요", keywords: [["foglalás", "예약"], ["éjszaka", "밤, ~박"], ["útlevél", "여권"], ["emelet", "층"]] },
      dialogue: [
        T("Jó estét! Miben segíthetek?", "안녕하세요! 무엇을 도와드릴까요?"),
        M("김미나 이름으로 예약했다고 말해 보세요", "Foglalásom van Kim Mina névre.", "Kim Mina névre foglaltam", "Van egy foglalásom, Kim Mina"),
        T("Igen, megvan. Két éjszaka, ugye? Kérhetem az útlevelét?", "네, 확인됐습니다. 2박 맞으시죠? 여권 주시겠어요?"),
        M("여기 있다고 말해 보세요", "Tessék, az útlevelem.", "Tessék", "Tessék, itt van"),
        T("Köszönöm. A szobája a harmadik emeleten van, ez a kulcs.", "감사합니다. 방은 4층이고, 여기 열쇠입니다."),
        M("아침 식사가 몇 시인지 물어보세요", "Hánykor van a reggeli?", "Mikor van a reggeli?", "Hánytól van reggeli?"),
        T("Héttől tízig, a földszinten.", "7시부터 10시까지, 1층(지상층)에서요."),
        M("고맙다고 말해 보세요", "Köszönöm szépen!", "Köszönöm", "Nagyon köszönöm"),
      ],
      roleplay: { ai: "recepciós egy budapesti szállodában", user: "체크인하는 손님", goal: "체크인하고 아침 식사·와이파이·체크아웃 시간 묻기" },
      moreDialogues: [
        { title: "문제가 생겼어요", scene: "방에 문제가 있어서 프런트에 내려왔어요", keywords: [["működik", "작동하다"], ["fűtés", "난방"], ["megnéz", "확인하다"]], lines: [
          M("방 난방이 안 된다고 말해 보세요", "Elnézést, nem működik a fűtés a szobámban.", "Nem működik a fűtés", "A fűtés nem működik"),
          T("Elnézést kérünk! Hányas szoba?", "죄송합니다! 몇 호실이세요?"),
          M("312호라고 말해 보세요", "Háromszáztizenkettes.", "A háromszáztizenkettes szoba", "312"),
          T("Rögtön küldök valakit.", "바로 사람을 보내겠습니다."),
        ] },
      ],
    },
    {
      id: "bolt", emoji: "🛍️", color: "#FDE2E2", title: "옷 가게", desc: "사이즈 묻고 입어 보기", level: "A1",
      phrases: [
        ["Csak nézelődöm, köszönöm.", "그냥 둘러보는 중이에요, 고마워요."], ["Felpróbálhatom?", "입어 봐도 돼요?"],
        ["Hol van a próbafülke?", "탈의실이 어디예요?"], ["Van ez nagyobb méretben?", "이거 더 큰 사이즈 있어요?"], ["Milyen színben van még?", "다른 색은 뭐가 있어요?"],
        ["Túl kicsi.", "너무 작아요."], ["Ez tetszik.", "이거 마음에 들어요."], ["Ezt megveszem.", "이걸로 살게요."],
        ["Van kedvezmény?", "할인 있어요?"], ["Vissza lehet hozni?", "반품할 수 있어요?"],
      ],
      baseInfo: { title: "셔츠 사기", scene: "옷 가게에서 셔츠를 사이즈별로 입어 봐요", keywords: [["méret", "사이즈"], ["felpróbál", "입어 보다"], ["szín", "색"], ["tetszik", "마음에 들다"]] },
      dialogue: [
        T("Jó napot! Segíthetek?", "안녕하세요! 도와드릴까요?"),
        M("이 셔츠 입어 봐도 되는지 물어보세요", "Felpróbálhatom ezt az inget?", "Felpróbálhatom?", "Ezt felpróbálhatom?"),
        T("Persze, a próbafülke ott van. Milyen méretet kér?", "물론이죠, 탈의실은 저기예요. 무슨 사이즈 드릴까요?"),
        M("M 사이즈라고 말해 보세요", "M-es méretet kérek.", "M-est", "M-es"),
        T("Na, milyen?", "어때요?"),
        M("조금 작다고 말해 보세요", "Egy kicsit kicsi.", "Kicsit szűk", "Egy kicsit kicsi nekem"),
        T("Hozok egy L-eset.", "L 사이즈 가져올게요."),
        M("이게 딱 맞아서 산다고 말해 보세요", "Ez pont jó, megveszem.", "Ez jó, ezt megveszem", "Megveszem"),
      ],
      roleplay: { ai: "eladó egy budapesti ruhaboltban", user: "옷을 사러 온 손님", goal: "사이즈·색을 묻고 입어 본 다음 사기" },
      moreDialogues: [
        { title: "선물 포장", scene: "선물할 목도리를 사요", keywords: [["ajándék", "선물"], ["becsomagol", "포장하다"], ["sál", "목도리"]], lines: [
          M("이 목도리 얼마인지 물어보세요", "Mennyibe kerül ez a sál?", "Ez a sál mennyibe kerül?", "Mennyi ez a sál?"),
          T("Hatezer forint.", "6천 포린트예요."),
          M("선물인데 포장해 줄 수 있는지 물어보세요", "Ajándékba lesz, be tudja csomagolni?", "Be tudja csomagolni?", "Becsomagolná?"),
          T("Természetesen!", "물론이죠!"),
        ] },
      ],
    },
  ];

  /* 각 상황에 dialogues 배열 붙이기: [기본 대화, ...추가 대화] */
  window.SITUATIONS.forEach((s) => {
    const base = Object.assign({ title: "기본 대화", scene: s.desc, keywords: [] }, s.baseInfo, { lines: s.dialogue });
    s.dialogues = [base].concat(s.moreDialogues || []);
  });
})();
