/* 헝가리어 회화 — "약간 다른 상황이라면?" (기존 상황에 붙는 변형) */
window.SITU_VARIANTS = Object.assign(window.SITU_VARIANTS || {}, {
  intro: [
    { q: "일 관련 자리(미팅)에서 소개한다면?", tip: "업무 자리에서는 Ön(존댓말)을 써요. 이름 뒤에 하는 일을 짧게 덧붙이고 명함을 건네면 자연스러워요.", phrases: [["Engedje meg, hogy bemutatkozzam: Kim Mina vagyok.", "제 소개를 드리겠습니다. 김미나입니다."], ["Szabadúszó webfejlesztő vagyok.", "프리랜서 웹 개발자예요."], ["Itt a névjegykártyám.", "여기 제 명함이에요."], ["Örülök, hogy személyesen is megismerhetem.", "직접 뵙게 되어 반갑습니다."]] },
    { q: "상대가 내 이름을 잘 못 알아듣는다면?", tip: "헝가리도 한국처럼 성을 먼저 말해요. 이 공통점을 말하면 대화가 쉽게 풀려요.", phrases: [["Mina, M-I-N-A.", "미나요, M-I-N-A요."], ["A vezetéknevem Kim, ez Koreában nagyon gyakori.", "성은 김인데 한국에서 아주 흔한 성이에요."], ["Koreában is elöl áll a vezetéknév, mint nálatok.", "한국도 여기처럼 성이 앞에 와요."], ["Hogy kell helyesen kiejteni a nevedet?", "네 이름은 어떻게 발음하는 게 맞아?"]] },
    { q: "어학 수업 첫날 반 사람들 앞에서 소개한다면?", tip: "여러 명에게 인사할 땐 Szia 대신 Sziasztok!을 써요. 왜 헝가리어를 배우는지 말하면 대화가 이어져요.", phrases: [["Sziasztok! Mina vagyok, ma vagyok itt először.", "안녕하세요 여러분! 저는 미나고 오늘 처음 왔어요."], ["Fél éve tanulok magyarul.", "헝가리어를 배운 지 반년 됐어요."], ["Szeretnék bátrabban beszélni.", "좀 더 자신 있게 말하고 싶어요."], ["Itt lakom a közelben.", "이 근처에 살아요."]] }
  ],
  cafe: [
    { q: "자리를 찾거나 합석해야 한다면?", tip: "붐비는 카페에서는 먼저 빈자리인지 물어보는 게 예의예요. 노트북을 쓸 거라면 콘센트와 와이파이도 같이 물어보세요.", phrases: [["Szabad ez a hely?", "이 자리 비었나요?"], ["Leülhetek ide?", "여기 앉아도 될까요?"], ["Van itt valahol konnektor?", "여기 어디 콘센트 있나요?"], ["Mi a wifi jelszava?", "와이파이 비밀번호가 뭐예요?"]] },
    { q: "주문이 잘못 나왔다면?", tip: "'제가 주문한 건 ~였어요'라고 부드럽게 말하면 충분해요. 대부분 바로 다시 만들어 줘요.", phrases: [["Elnézést, én flat white-ot kértem.", "죄송한데 저는 플랫화이트를 주문했어요."], ["Ez sajnos sima tejjel készült, én zabtejet kértem.", "이건 일반 우유로 만들어졌네요. 저는 귀리우유를 부탁했어요."], ["Megcsinálná újra, legyen szíves?", "다시 만들어 주실 수 있을까요?"], ["Semmi baj, köszönöm!", "괜찮아요, 감사합니다!"]] },
    { q: "바빠서 포장해 가야 한다면?", tip: "포장은 elvitelre, 매장에서 마시면 helyben이라고 해요. 시간이 없으면 얼마나 걸리는지 먼저 물어보세요.", phrases: [["Elvitelre kérem.", "포장해 주세요."], ["Kicsit sietek. Mennyi ideig tart?", "제가 좀 급해서요. 얼마나 걸려요?"], ["A saját poharamba töltené?", "제 컵에 담아 주실 수 있나요?"], ["Kártyával fizetek.", "카드로 낼게요."]] }
  ],
  piac: [
    { q: "여러 개 살 테니 조금 깎아 달라고 하고 싶다면?", tip: "헝가리 시장에서 흥정은 흔하지 않지만, 많이 살 때 정중하게 물어보는 건 괜찮아요.", phrases: [["Ha kettőt veszek, adna egy kis kedvezményt?", "두 개 사면 조금 깎아 주실 수 있나요?"], ["Ez egy kicsit drága nekem.", "이건 저한테 좀 비싸네요."], ["Mennyi lenne az egész együtt?", "다 합치면 얼마예요?"], ["Rendben, akkor ezt kérem.", "좋아요, 그럼 이걸로 할게요."]] },
    { q: "맛을 보거나 추천을 받고 싶다면?", tip: "치즈나 과일 가게에서는 맛보기를 부탁해도 괜찮아요. 무엇에 쓸지 말하면 알맞은 걸 골라 줘요.", phrases: [["Megkóstolhatom?", "맛봐도 될까요?"], ["Melyik a legérettebb?", "어느 게 제일 잘 익었어요?"], ["Mit ajánl a lecsóhoz?", "레초(채소 스튜)에는 뭘 추천하세요?"], ["Ez magyar paprika?", "이거 헝가리산 파프리카예요?"]] },
    { q: "가게가 현금만 받는다면?", tip: "시장의 작은 가게는 현금만 받는 곳이 아직 있어요. 근처 ATM은 bankautomata라고 물어보면 돼요.", phrases: [["Csak készpénzzel lehet fizetni?", "현금으로만 계산할 수 있어요?"], ["Van itt a közelben bankautomata?", "이 근처에 ATM 있나요?"], ["Félretenné nekem, amíg pénzt veszek fel?", "돈 뽑아 오는 동안 따로 빼 두실 수 있나요?"], ["Egy tízezresből vissza tud adni?", "만 포린트짜리로 거슬러 주실 수 있어요?"]] }
  ],
  irany: [
    { q: "길을 잃었는데 휴대폰 배터리가 없다면?", tip: "먼저 길을 잃었다고 말하면 사람들이 더 친절하게 도와줘요. 지도를 손가락으로 짚어 달라고 하면 확실해요.", phrases: [["Elnézést, eltévedtem.", "실례합니다, 길을 잃었어요."], ["Lemerült a telefonom.", "휴대폰 배터리가 다 됐어요."], ["Megmutatná a térképen, hol vagyunk?", "지도에서 우리가 어디 있는지 보여 주시겠어요?"], ["Messze van innen gyalog?", "여기서 걸어가면 멀어요?"]] },
    { q: "걸어가기엔 멀어서 대중교통으로 가야 한다면?", tip: "부다페스트에서는 트램(villamos)과 지하철(metró)이 편해요. 몇 정거장인지, 어디서 갈아타는지 물어보세요.", phrases: [["Melyik villamos megy a Nyugati pályaudvarhoz?", "어느 트램이 뉘거티 역으로 가요?"], ["Hány megállót kell menni?", "몇 정거장 가야 해요?"], ["Hol kell átszállni?", "어디서 갈아타야 해요?"], ["Hol van a legközelebbi metrómegálló?", "제일 가까운 지하철역이 어디예요?"]] },
    { q: "설명이 너무 빨라서 못 알아들었다면?", tip: "천천히 다시 말해 달라고 부탁하고, 들은 걸 짧게 되짚어 확인하면 실수가 줄어요.", phrases: [["Bocsánat, nem értettem. Lassabban mondaná?", "죄송해요, 못 알아들었어요. 천천히 말씀해 주시겠어요?"], ["Tehát egyenesen, aztán balra?", "그러니까 직진하다가 왼쪽이죠?"], ["A második saroknál jobbra?", "두 번째 모퉁이에서 오른쪽이요?"], ["Köszönöm szépen, nagyon kedves!", "정말 감사합니다, 친절하시네요!"]] }
  ],
  etterem: [
    { q: "예약 없이 갔는데 자리가 꽉 찼다면?", tip: "인원수를 말하고 얼마나 기다려야 하는지 물어보세요. 날씨가 좋으면 테라스 자리를 물어보는 것도 방법이에요.", phrases: [["Van szabad asztaluk két főre?", "두 명 자리 있나요?"], ["Mennyit kell várni?", "얼마나 기다려야 해요?"], ["Szívesen megvárjuk.", "기꺼이 기다릴게요."], ["Leülhetnénk a teraszon?", "테라스에 앉아도 될까요?"]] },
    { q: "채식을 하거나 알레르기가 있다면?", tip: "헝가리 요리는 고기와 사워크림이 많이 들어가요. 주문 전에 재료를 꼭 물어보고 빼 달라고 하세요.", phrases: [["Vegetáriánus vagyok. Van húsmentes ételük?", "저는 채식주의자예요. 고기 없는 요리 있나요?"], ["Allergiás vagyok a dióra.", "저는 견과류 알레르기가 있어요."], ["Van ebben tejföl?", "여기에 사워크림 들어가요?"], ["Kérhetném hagyma nélkül?", "양파 빼고 주실 수 있나요?"]] },
    { q: "따로 계산하거나 팁을 주고 싶다면?", tip: "헝가리 식당은 봉사료(szervizdíj)가 이미 붙어 있는 경우가 많아요. 계산서를 확인하고, 없으면 10% 정도 얹어 주면 돼요.", phrases: [["Külön-külön fizetünk.", "따로따로 계산할게요."], ["Benne van a szervizdíj?", "봉사료가 포함돼 있나요?"], ["Kerekítse fel tizenkétezerre, kérem.", "만 이천 포린트로 맞춰 주세요."], ["Minden nagyon finom volt!", "전부 정말 맛있었어요!"]] }
  ],
  kozlekedes: [
    { q: "검표원(jegyellenőr)이 표를 보자고 한다면?", tip: "부다페스트에서는 검표가 자주 있어요. 승차권은 타자마자 개찰하고, 정기권은 바로 보여 주면 돼요.", phrases: [["Tessék, itt a bérletem.", "여기 제 정기권이요."], ["Bocsánat, elfelejtettem érvényesíteni a jegyet.", "죄송해요, 표 개찰하는 걸 깜빡했어요."], ["Most szálltam fel.", "방금 탔어요."], ["Mennyi a pótdíj?", "벌금이 얼마예요?"]] },
    { q: "공항 가는 표를 자판기에서 사기 어렵다면?", tip: "공항버스 100E는 일반 표가 아닌 전용 표가 필요해요. 자판기가 어려우면 옆 사람이나 창구에 도움을 청하세요.", phrases: [["Nem működik a jegyautomata.", "표 자판기가 안 돼요."], ["Segítene megvenni a jegyet?", "표 사는 것 좀 도와주시겠어요?"], ["Melyik jegy kell a reptérre?", "공항 가려면 어떤 표가 필요해요?"], ["Van 24 órás jegy is?", "24시간권도 있나요?"]] },
    { q: "늦은 밤이거나 지하철이 운행을 안 한다면?", tip: "공사 중엔 대체 버스(pótlóbusz)가 다녀요. 밤에는 번호 앞에 9가 붙은 심야버스를 찾아보세요.", phrases: [["Mikor megy az utolsó metró?", "지하철 막차가 언제예요?"], ["Jár éjszakai busz?", "심야버스 다녀요?"], ["Pótlóbusz jár helyette?", "대신 대체 버스가 다니나요?"], ["Hol áll meg a pótlóbusz?", "대체 버스는 어디서 서요?"]] }
  ],
  szallas: [
    { q: "방에 문제가 있다면?", tip: "무엇이 안 되는지 먼저 말하고, 고쳐 줄 수 없으면 다른 방을 부탁하세요.", phrases: [["Nem működik a légkondi a szobában.", "방에 에어컨이 안 돼요."], ["Nincs meleg víz.", "따뜻한 물이 안 나와요."], ["Az utca felől nagyon hangos.", "길 쪽이라 너무 시끄러워요."], ["Kaphatnék egy másik szobát?", "다른 방으로 바꿀 수 있을까요?"]] },
    { q: "너무 일찍 도착했거나 늦게 나가고 싶다면?", tip: "체크인 전이라도 짐은 대부분 맡아 줘요. 늦은 체크아웃은 추가 요금이 있는지 꼭 확인하세요.", phrases: [["Korábban érkeztem. Be tudok már jelentkezni?", "일찍 도착했는데 지금 체크인할 수 있나요?"], ["Itt hagyhatom a bőröndömet?", "여기 캐리어 맡겨도 될까요?"], ["Ki lehet jelentkezni később is?", "늦게 체크아웃해도 되나요?"], ["Mennyibe kerül a késői kijelentkezés?", "늦은 체크아웃은 얼마예요?"]] },
    { q: "프런트에 동네 정보를 묻고 싶다면?", tip: "호텔 직원은 동네 맛집과 교통을 잘 알아요. 조식 시간도 함께 물어 두세요.", phrases: [["Tud ajánlani egy jó éttermet a környéken?", "근처에 괜찮은 식당 추천해 주실 수 있어요?"], ["Hogy jutok el innen a Várba?", "여기서 부다성까지 어떻게 가요?"], ["Hánykor van a reggeli?", "조식은 몇 시예요?"], ["Hívna nekem egy taxit?", "택시 좀 불러 주시겠어요?"]] }
  ],
  bolt: [
    { q: "맞는 사이즈나 색이 없다면?", tip: "매장에 없어도 창고(raktár)에 있을 수 있어요. 언제 다시 들어오는지도 물어보세요.", phrases: [["Ez megvan eggyel nagyobb méretben?", "이거 한 치수 큰 거 있나요?"], ["Van más színben is?", "다른 색도 있나요?"], ["Megnézné a raktárban?", "창고에 있는지 봐 주시겠어요?"], ["Mikor jön új szállítmány?", "새 물건은 언제 들어와요?"]] },
    { q: "점원이 다가오는데 그냥 구경만 하고 싶다면?", tip: "고맙다고 말하고 구경 중이라고 하면 돼요. 필요하면 부르겠다고 덧붙이면 더 부드러워요.", phrases: [["Köszönöm, csak nézelődöm.", "고마워요, 그냥 둘러보는 중이에요."], ["Majd szólok, ha segítség kell.", "도움이 필요하면 말씀드릴게요."], ["Még gondolkodom rajta.", "아직 고민 중이에요."], ["Lehet, hogy később visszajövök.", "나중에 다시 올지도 몰라요."]] },
    { q: "선물로 사는 거라면?", tip: "선물이라고 말하면 포장해 주는 곳이 많아요. 사이즈가 안 맞을 때를 대비해 교환 기간을 물어보세요.", phrases: [["Ajándékba lesz.", "선물할 거예요."], ["Be tudná csomagolni?", "포장해 주실 수 있나요?"], ["Ha nem jó a méret, ki lehet cserélni?", "사이즈가 안 맞으면 교환할 수 있나요?"], ["Meddig lehet visszahozni?", "언제까지 가져오면 돼요?"]] }
  ],
  hetvege: [
    { q: "주말이 별로였다면?", tip: "솔직하게 말해도 괜찮아요. 끝에 좋은 점을 하나 덧붙이면 대화가 가볍게 이어져요.", phrases: [["Hát, nem volt túl jó.", "음, 별로 좋지 않았어."], ["Megfáztam, és egész hétvégén ágyban feküdtem.", "감기에 걸려서 주말 내내 누워 있었어."], ["Esett az eső, ezért nem mentünk sehova.", "비가 와서 아무 데도 안 갔어."], ["De legalább sokat aludtam.", "그래도 잠은 많이 잤어."]] },
    { q: "다음 주말 계획으로 이야기가 넘어간다면?", tip: "미래 계획은 현재형이나 fog + 동사원형으로 말해요. 같이 가자고 제안해 보세요.", phrases: [["Mit csinálsz a jövő hétvégén?", "다음 주말에 뭐 해?"], ["Ha jó idő lesz, lemegyünk a Balatonra.", "날씨 좋으면 벌러톤에 갈 거야."], ["Van kedved velünk jönni?", "우리랑 같이 갈래?"], ["Még nem tudom, majd meglátjuk.", "아직 모르겠어, 두고 보자."]] },
    { q: "동료가 아니라 상사가 물어본다면?", tip: "상사에게는 Ön을 쓰고 대답 뒤에 '그쪽은요?'를 존댓말로 되물어요.", phrases: [["Köszönöm, nagyon jól telt. És Önnek?", "감사합니다, 아주 잘 보냈어요. 부장님은요?"], ["Kirándultunk a Dunakanyarban.", "두너커녀르(도나우 굽이)로 하이킹 갔어요."], ["Szép idő volt, sokat voltunk kint.", "날씨가 좋아서 밖에 많이 있었어요."], ["Jól kipihentem magam.", "푹 쉬었어요."]] }
  ],
  orvos: [
    { q: "전화로 진료 예약을 해야 한다면?", tip: "헝가리 가정의는 예약제인 곳이 많아요. 증상을 짧게 말하고 가장 빠른 시간을 물어보세요.", phrases: [["Szeretnék időpontot kérni.", "진료 예약을 하고 싶어요."], ["Három napja lázas vagyok.", "사흘째 열이 나요."], ["Ma délután van még szabad időpont?", "오늘 오후에 빈 시간 있나요?"], ["Mit hozzak magammal?", "뭘 가져가야 하나요?"]] },
    { q: "밤에 갑자기 증상이 심해졌다면?", tip: "밤이나 주말엔 야간 진료소(ügyelet)에 가요. 위급하면 112로 전화하세요.", phrases: [["Nagyon magas a lázam, és nehezen kapok levegőt.", "열이 너무 높고 숨쉬기가 힘들어요."], ["Hol van a legközelebbi ügyelet?", "가장 가까운 야간 진료소가 어디예요?"], ["Hívjon mentőt, kérem!", "구급차 좀 불러 주세요!"], ["Egyedül vagyok, nincs, aki elvigyen.", "혼자라서 데려다줄 사람이 없어요."]] },
    { q: "회사에 낼 진단서가 필요하다면?", tip: "병가 증명은 orvosi igazolás라고 해요. 며칠 쉬어야 하는지, 다시 와야 하는지도 같이 확인하세요.", phrases: [["Kaphatnék orvosi igazolást a munkahelyemre?", "회사에 낼 진단서를 받을 수 있을까요?"], ["Hány napig kell otthon maradnom?", "며칠 동안 집에 있어야 하나요?"], ["Vissza kell jönnöm kontrollra?", "재진료 받으러 다시 와야 하나요?"], ["Ezt étkezés előtt vagy után kell bevenni?", "이건 식전에 먹어요, 식후에 먹어요?"]] }
  ],
  lakas: [
    { q: "보증금과 관리비를 자세히 묻고 싶다면?", tip: "헝가리에서는 보통 보증금(kaució)으로 두세 달 치 월세를 내요. 공과금(rezsi)이 월세에 포함되는지 꼭 확인하세요.", phrases: [["Mennyi a kaució?", "보증금은 얼마예요?"], ["Benne van a rezsi a bérleti díjban?", "공과금이 월세에 포함돼 있나요?"], ["Mennyi a közös költség?", "관리비는 얼마예요?"], ["Átlagosan mennyi a rezsi télen?", "겨울에 공과금이 평균 얼마나 나와요?"]] },
    { q: "반려동물이 있거나 주소 등록이 필요하다면?", tip: "반려동물은 계약 전에 꼭 허락을 받아야 해요. 외국인은 주소 등록(lakcímbejelentés)이 필요하니 가능한지도 물어보세요.", phrases: [["Lehet háziállatot tartani?", "반려동물 키워도 되나요?"], ["Van egy kis macskám, nagyon nyugodt.", "작은 고양이가 한 마리 있는데 아주 얌전해요."], ["Be lehet jelentkezni ide lakcímre?", "여기로 주소 등록을 할 수 있나요?"], ["Mikor lehet beköltözni?", "언제 입주할 수 있어요?"]] },
    { q: "바로 결정하지 않고 생각할 시간이 필요하다면?", tip: "마음에 든다고 먼저 말하고 언제까지 답할지 약속하면 정중해요. 조건은 글로 받아 두면 좋아요.", phrases: [["Nagyon tetszik, de még gondolkodnom kell.", "정말 마음에 드는데 조금 더 생각해 봐야 해요."], ["Holnapig szólhatok?", "내일까지 말씀드려도 될까요?"], ["Elküldené e-mailben a feltételeket?", "조건을 이메일로 보내 주시겠어요?"], ["Megnézhetném még egyszer a hétvégén?", "주말에 한 번 더 봐도 될까요?"]] }
  ],
  posta: [
    { q: "등기나 빠른 배송으로 보내고 싶다면?", tip: "등기는 ajánlott, 추적은 nyomon követés라고 해요. 한국까지 며칠 걸리는지도 물어보세요.", phrases: [["Ajánlott levélként szeretném feladni.", "등기로 보내고 싶어요."], ["Mennyi idő alatt ér oda Koreába?", "한국까지 얼마나 걸려요?"], ["Van gyorsabb megoldás?", "더 빠른 방법이 있나요?"], ["Nyomon lehet követni a küldeményt?", "배송 추적이 되나요?"]] },
    { q: "포장 상자나 테이프가 없다면?", tip: "우체국에서 상자와 봉투를 살 수 있어요. 창구에 가기 전에 서류를 미리 채워 두면 빨라요.", phrases: [["Kaphatnék egy dobozt?", "상자 하나 살 수 있을까요?"], ["Van ragasztószalagjuk?", "테이프 있나요?"], ["Hol tudom becsomagolni?", "어디서 포장하면 돼요?"], ["Melyik nyomtatványt kell kitölteni?", "어떤 양식을 써야 해요?"]] },
    { q: "세관 신고서를 써야 한다면?", tip: "유럽연합 밖으로 보내는 소포는 세관 신고서(vámnyilatkozat)가 필요해요. 내용물과 대략적인 가격을 적어요.", phrases: [["Mit kell beírni a vámnyilatkozatba?", "세관 신고서에 뭘 적어야 해요?"], ["Ajándék, nem eladásra.", "선물이고 판매용이 아니에요."], ["Ruhák és könyvek vannak benne.", "옷이랑 책이 들어 있어요."], ["Körülbelül húszezer forint az értéke.", "가격은 2만 포린트 정도예요."]] }
  ],
  meghivas: [
    { q: "초대를 거절해야 한다면?", tip: "미안하다는 말과 고맙다는 말을 함께 하고, 다른 날을 제안하면 관계가 어색해지지 않아요.", phrases: [["Nagyon sajnálom, de szombaton nem érek rá.", "정말 미안한데 토요일엔 시간이 없어."], ["Már van programom.", "이미 약속이 있어."], ["De köszönöm a meghívást!", "그래도 초대해 줘서 고마워!"], ["Mi lenne, ha jövő héten találkoznánk?", "다음 주에 만나는 건 어때?"]] },
    { q: "내가 친구를 초대한다면?", tip: "날짜, 시간, 뭘 하는지 말하고 상대 의사를 물어보세요. 헝가리에서는 손님이 와인이나 꽃을 들고 오는 경우가 많아요.", phrases: [["Péntek este vacsorát főzök. Van kedved átjönni?", "금요일 저녁에 요리할 건데 올래?"], ["Hét óra jó neked?", "일곱 시 괜찮아?"], ["Nem kell hozni semmit.", "아무것도 안 가져와도 돼."], ["Majd átküldöm a címet.", "주소는 나중에 보내 줄게."]] },
    { q: "약속에 늦거나 취소해야 한다면?", tip: "늦을 땐 미리 연락하고 몇 분 뒤 도착하는지 알려 주세요. 취소할 땐 다시 만날 약속을 덧붙여요.", phrases: [["Bocsi, egy kicsit késni fogok.", "미안, 조금 늦을 것 같아."], ["Kb. húsz perc múlva ott vagyok.", "20분쯤 뒤에 도착해."], ["Sajnos közbejött valami, ma nem tudok menni.", "미안한데 일이 생겨서 오늘 못 가."], ["Hamarosan bepótoljuk!", "조만간 꼭 다시 만나자!"]] }
  ],
  furdo: [
    { q: "수건이나 슬리퍼를 안 가져왔다면?", tip: "큰 온천은 수건과 가운을 빌려줘요. 사물함과 탈의실 중 무엇을 쓸지도 정해야 해요.", phrases: [["Lehet törölközőt bérelni?", "수건 빌릴 수 있나요?"], ["Kell papucs?", "슬리퍼가 필요해요?"], ["Szekrényt kérek, nem kabint.", "개인 탈의실 말고 사물함으로 할게요."], ["Hogy működik a karszalag?", "손목밴드는 어떻게 써요?"]] },
    { q: "온천 규칙이 궁금하다면?", tip: "수영 풀에서는 수영모가 필요한 곳이 많아요. 탕마다 물 온도가 다르니 물어보세요.", phrases: [["Kell úszósapka a medencébe?", "풀에 들어가려면 수영모가 필요해요?"], ["Hány fokos a víz?", "물이 몇 도예요?"], ["Meddig lehet bent maradni?", "언제까지 있을 수 있어요?"], ["Hol vannak az öltözők?", "탈의실이 어디예요?"]] },
    { q: "할인이나 덜 붐비는 시간을 알고 싶다면?", tip: "학생증이 있으면 할인되는지 물어보세요. 평일 오전이 비교적 한산해요.", phrases: [["Van diákkedvezmény?", "학생 할인 있나요?"], ["Mikor vannak kevesebben?", "언제 사람이 좀 적어요?"], ["Délután olcsóbb a jegy?", "오후에는 표가 더 싸요?"], ["Ki lehet menni és visszajönni ugyanazzal a jeggyel?", "같은 표로 나갔다가 다시 들어올 수 있나요?"]] }
  ],
  allasinterju: [
    { q: "급여 이야기를 해야 한다면?", tip: "헝가리에서는 보통 세전 월급(bruttó)으로 말해요. 복지 포인트(cafeteria) 같은 혜택도 함께 물어보세요.", phrases: [["Milyen fizetési sávval számolnak?", "어느 정도 급여 범위를 생각하고 계세요?"], ["Az eddigi tapasztalatom alapján bruttó hétszázezer forintra gondoltam.", "지금까지의 경력을 고려해서 세전 70만 포린트를 생각했습니다."], ["Van cafeteria vagy egyéb juttatás?", "복지 포인트나 다른 혜택이 있나요?"], ["Mennyi a próbaidő?", "수습 기간은 얼마나 되나요?"]] },
    { q: "화상 면접 중에 연결이 끊긴다면?", tip: "당황하지 말고 연결 문제를 바로 알리세요. 못 들은 질문은 다시 말해 달라고 하면 돼요.", phrases: [["Elnézést, megszakadt a kapcsolat.", "죄송합니다, 연결이 끊겼어요."], ["Hallanak engem?", "제 목소리 들리세요?"], ["Kicsit akadozik a kép.", "화면이 조금 끊겨요."], ["Megismételné a kérdést, kérem?", "질문을 다시 한 번 말씀해 주시겠어요?"]] },
    { q: "면접 끝에 '질문 있으세요?'라고 묻는다면?", tip: "질문이 없다고 하기보다 팀과 업무에 대해 한두 가지 물어보면 관심 있다는 인상을 줘요.", phrases: [["Lenne néhány kérdésem.", "몇 가지 여쭤봐도 될까요?"], ["Hogy néz ki egy átlagos munkanap?", "평소 하루 업무는 어떤가요?"], ["Hány fős a csapat?", "팀은 몇 명인가요?"], ["Mikor számíthatok visszajelzésre?", "결과는 언제쯤 알 수 있을까요?"]] }
  ],
  lakasberles: [
    { q: "집주인이 전화를 안 받아서 메시지를 남긴다면?", tip: "누구인지, 무엇이 고장 났는지, 언제부터인지 짧게 적고 연락을 부탁하세요.", phrases: [["Jó napot! Kim Mina vagyok a Király utcai lakásból.", "안녕하세요! 키라이 거리 집에 사는 김미나예요."], ["Tegnap óta nem működik a fűtés.", "어제부터 난방이 안 돼요."], ["Kérem, hívjon vissza, amint tud.", "가능한 한 빨리 전화 주세요."], ["Mikor tudna jönni egy szerelő?", "수리 기사님이 언제 오실 수 있을까요?"]] },
    { q: "수리비를 누가 낼지 이야기해야 한다면?", tip: "낡아서 고장 난 설비는 보통 집주인이 고쳐요. 합의한 내용은 문자나 이메일로 남겨 두세요.", phrases: [["Ki fizeti a javítást?", "수리비는 누가 내나요?"], ["Nem én rontottam el, a kazán már nagyon régi.", "제가 망가뜨린 게 아니라 보일러가 너무 오래됐어요."], ["Levonhatom a bérleti díjból?", "월세에서 빼도 될까요?"], ["Kérem, írásban is erősítse meg.", "글로도 확인해 주세요."]] },
    { q: "이사 나가면서 보증금을 돌려받아야 한다면?", tip: "집 상태를 함께 확인하고 보증금 반환 날짜를 정확히 물어보세요.", phrases: [["A hónap végén kiköltözöm.", "이달 말에 이사 나가요."], ["Megnézhetnénk együtt a lakást?", "집을 같이 확인할 수 있을까요?"], ["Mikor kapom vissza a kauciót?", "보증금은 언제 돌려받을 수 있어요?"], ["Itt vannak a kulcsok.", "여기 열쇠요."]] }
  ],
  panasz: [
    { q: "영수증을 잃어버렸다면?", tip: "카드로 샀다면 은행 내역이 증거가 돼요. 환불이 어렵다면 교환이라도 가능한지 물어보세요.", phrases: [["Sajnos nincs meg a blokk.", "아쉽게도 영수증이 없어요."], ["Kártyával fizettem, itt a banki értesítés.", "카드로 계산했어요. 여기 은행 알림이 있어요."], ["Esetleg ki lehetne cserélni?", "혹시 교환은 가능할까요?"], ["Beszélhetnék az üzletvezetővel?", "점장님과 이야기할 수 있을까요?"]] },
    { q: "가게가 환불 대신 수리를 하자고 한다면?", tip: "수리가 싫으면 분명히 말해도 돼요. 수리를 받아들인다면 기간과 그동안 쓸 대체품을 물어보세요.", phrases: [["Nem szeretném javíttatni, inkább a pénzemet kérném vissza.", "수리는 원하지 않고 환불받고 싶어요."], ["Mennyi ideig tart a javítás?", "수리는 얼마나 걸려요?"], ["Addig kapok helyette egy másikat?", "그동안 다른 걸 받을 수 있나요?"], ["Rendben, akkor elfogadom a cserét.", "좋아요, 그럼 교환으로 할게요."]] },
    { q: "인터넷으로 산 물건이 망가져서 왔다면?", tip: "주문 번호와 사진을 먼저 준비하세요. 언제 새 물건을 보내 주는지 확인하면 돼요.", phrases: [["A rendelésszámom 4521.", "주문 번호는 4521이에요."], ["Sérülten érkezett a csomag.", "소포가 파손된 채로 왔어요."], ["Fotót is küldtem róla e-mailben.", "사진도 이메일로 보냈어요."], ["Mikor küldik a cserét?", "교환품은 언제 보내 주세요?"]] }
  ],
  velemeny: [
    { q: "친구 의견에 동의하지 않는다면?", tip: "먼저 상대 말을 이해했다고 하고 내 생각을 말하면 부드러워요.", phrases: [["Értem, amit mondasz, de én másképp látom.", "무슨 말인지 알겠는데 나는 다르게 봐."], ["Ebben nem teljesen értek egyet veled.", "그 부분은 너랑 완전히 같은 생각은 아니야."], ["Szerintem ez nem ilyen egyszerű.", "내 생각엔 그렇게 간단하지 않아."], ["Lehet, hogy igazad van, de nekem más a tapasztalatom.", "네 말이 맞을 수도 있지만 내 경험은 달라."]] },
    { q: "회의에서 존댓말로 의견을 말해야 한다면?", tip: "회의에서는 발언 기회를 먼저 청하고 Ön으로 상대 의견을 물어요.", phrases: [["Ha szabad, hozzászólnék.", "괜찮으시다면 한마디 보태겠습니다."], ["Véleményem szerint jó ötlet, de elég drága.", "제 의견으로는 좋은 아이디어지만 꽤 비쌉니다."], ["Azt javasolnám, hogy próbáljuk ki egy hónapig.", "한 달 동안 시범으로 해 보길 제안드립니다."], ["Ön mit gondol erről?", "이에 대해 어떻게 생각하세요?"]] },
    { q: "딱히 정해진 의견이 없다면?", tip: "모르겠다고만 하기보다 '경우에 따라 다르다'고 말하고 상대에게 되물으면 대화가 이어져요.", phrases: [["Erről még nincs határozott véleményem.", "그건 아직 확실한 의견이 없어."], ["Mindkét oldalnak van igazsága.", "양쪽 다 일리가 있어."], ["Ez attól függ, milyen munkáról van szó.", "어떤 일이냐에 따라 달라."], ["Te hogy látod?", "너는 어떻게 생각해?"]] }
  ],
  hivatal: [
    { q: "서류 하나를 빠뜨렸다면?", tip: "나중에 내도 되는지, 이메일로 보내도 되는지 물어보세요. 안 되면 새 예약을 잡아야 해요.", phrases: [["Sajnos ezt a papírt nem hoztam magammal.", "죄송하지만 이 서류를 안 가져왔어요."], ["Be lehet adni később is?", "나중에 내도 되나요?"], ["Elküldhetem e-mailben?", "이메일로 보내도 될까요?"], ["Kell új időpontot foglalnom?", "새로 예약해야 하나요?"]] },
    { q: "번호표를 뽑고 기다려야 한다면?", tip: "민원실(kormányablak)에서는 번호표(sorszám)를 뽑고 화면에 번호가 뜨길 기다려요. 온라인 예약을 하면 덜 기다려요.", phrases: [["Hol lehet sorszámot húzni?", "번호표는 어디서 뽑아요?"], ["Melyik ablakhoz kell mennem?", "몇 번 창구로 가야 해요?"], ["Körülbelül mennyit kell várni?", "대략 얼마나 기다려야 해요?"], ["Online is lehet időpontot foglalni?", "온라인으로도 예약할 수 있나요?"]] },
    { q: "직원의 설명을 잘 이해하지 못한다면?", tip: "헝가리어가 서툴다고 솔직히 말하고, 해야 할 일을 적어 달라고 부탁하면 확실해요.", phrases: [["Bocsánat, még nem beszélek jól magyarul.", "죄송해요, 아직 헝가리어를 잘 못해요."], ["Beszél angolul?", "영어 하세요?"], ["Leírná, kérem, mit kell csinálnom?", "제가 뭘 해야 하는지 적어 주시겠어요?"], ["Ezt a mezőt hogyan kell kitölteni?", "이 칸은 어떻게 채워요?"]] }
  ],
  utazasiiroda: [
    { q: "지연 때문에 환불이나 보상을 받고 싶다면?", tip: "오래 지연되면 보상을 받을 수 있어요. 지연 확인서를 받아 두고 어디서 신청하는지 물어보세요.", phrases: [["Visszakaphatom a jegy árát?", "표값을 돌려받을 수 있나요?"], ["Jár kártérítés a késésért?", "지연에 대한 보상이 있나요?"], ["Hol kell benyújtani a kérelmet?", "신청서는 어디에 내야 해요?"], ["Kérhetnék igazolást a késésről?", "지연 확인서를 받을 수 있을까요?"]] },
    { q: "갈아탈 기차를 놓쳤다면?", tip: "앞 기차가 늦어서 놓쳤다면 보통 다음 기차를 같은 표로 탈 수 있어요. 추가 요금이 있는지 확인하세요.", phrases: [["Lekéstem a csatlakozást, mert késett a vonat.", "기차가 늦어서 환승 열차를 놓쳤어요."], ["Felszállhatok a következő vonatra ezzel a jeggyel?", "이 표로 다음 기차를 타도 되나요?"], ["Kell pótjegyet vennem?", "추가 표를 사야 하나요?"], ["Mikor indul a következő?", "다음 기차는 언제 출발해요?"]] },
    { q: "공항에서 짐이 안 나왔다면?", tip: "짐표(poggyászcímke)를 보여 주고 분실 신고를 하세요. 찾으면 숙소로 보내 달라고 부탁할 수 있어요.", phrases: [["Nem érkezett meg a bőröndöm.", "제 캐리어가 안 나왔어요."], ["Hol lehet bejelenteni?", "어디서 신고하면 돼요?"], ["Itt van a poggyászcímke.", "여기 수하물 태그요."], ["Kérem, szállítsák ki a szállodámba.", "제 호텔로 보내 주세요."]] }
  ],
  gyogyszertar: [
    { q: "약을 사려는데 처방전이 필요하다면?", tip: "헝가리에서는 항생제 같은 약은 처방전(recept)이 있어야 해요. 처방전 없이 살 수 있는 비슷한 약을 물어보세요.", phrases: [["Ehhez kell recept?", "이거 처방전이 필요해요?"], ["Van recept nélküli alternatíva?", "처방전 없이 살 수 있는 비슷한 약이 있나요?"], ["Van ennek olcsóbb változata?", "이거 더 저렴한 제품 있나요?"], ["Akkor előbb elmegyek orvoshoz.", "그럼 먼저 병원에 다녀올게요."]] },
    { q: "약 먹는 방법을 자세히 묻고 싶다면?", tip: "하루 몇 번인지, 졸린지, 술과 같이 먹어도 되는지는 약사에게 꼭 확인하세요.", phrases: [["Naponta hányszor kell bevenni?", "하루에 몇 번 먹어야 해요?"], ["Álmosít ez a gyógyszer?", "이 약 먹으면 졸려요?"], ["Ihatok mellé alkoholt?", "이 약 먹으면서 술 마셔도 돼요?"], ["Gyereknek is adható?", "아이한테 줘도 되나요?"]] },
    { q: "밤늦게 약국이 다 닫았다면?", tip: "밤에는 당번 약국(ügyeletes gyógyszertár)이 열려 있어요. 벨을 눌러야 하고 야간 수수료가 붙을 수 있어요.", phrases: [["Hol van ügyeletes gyógyszertár a közelben?", "근처에 당번 약국이 어디 있어요?"], ["Éjjel is nyitva van?", "밤에도 열어요?"], ["Csengetni kell?", "벨을 눌러야 하나요?"], ["Van ügyeleti díj?", "야간 수수료가 있나요?"]] }
  ],
  fodrasz: [
    { q: "자른 머리가 마음에 들지 않는다면?", tip: "어디가 마음에 안 드는지 구체적으로 말하면 대부분 바로 다듬어 줘요.", phrases: [["Kicsit rövidebb lett, mint szerettem volna.", "원했던 것보다 조금 짧아졌어요."], ["Itt elöl egy kicsit egyenetlen.", "여기 앞쪽이 조금 고르지 않아요."], ["Ki tudná igazítani?", "다듬어 주실 수 있나요?"], ["Legközelebb kevesebbet vágjon, kérem.", "다음엔 조금만 잘라 주세요."]] },
    { q: "염색도 하고 싶다면?", tip: "원하는 색을 따뜻한/차가운 톤으로 설명하고, 시간과 가격을 먼저 물어보세요.", phrases: [["Szeretném befesteni a hajamat.", "머리 염색을 하고 싶어요."], ["Valami melegebb barnát szeretnék.", "좀 더 따뜻한 갈색으로 하고 싶어요."], ["Mennyi ideig tart?", "얼마나 걸려요?"], ["Mennyibe kerül a festés hosszú hajra?", "긴 머리 염색은 얼마예요?"]] },
    { q: "사진을 보여 주며 설명하고 싶다면?", tip: "사진을 보여 주면 말이 서툴러도 정확히 전달돼요. 앞머리처럼 신경 쓰이는 부분은 따로 말하세요.", phrases: [["Ilyen frizurát szeretnék, mint ezen a képen.", "이 사진 같은 머리로 하고 싶어요."], ["Csak a hegyét vágja le, kérem.", "끝만 다듬어 주세요."], ["A frufrut ne vágja túl rövidre.", "앞머리는 너무 짧게 자르지 마세요."], ["Mosást is kérek.", "샴푸도 해 주세요."]] }
  ]
});
