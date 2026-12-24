/* 폴란드어 실생활 회화 — A1
   phrases: [폴란드어, 한국어] · dialogue: 상대방 {who:"them", de, ko} / 내 차례 {who:"me", hint, answers, model}
   (필드 이름 de 는 '공부하는 언어 문장'이라는 뜻으로 그대로 써요) */
(function () {
  const T = (de, ko) => ({ who: "them", de, ko });
  const M = (hint, model, ...alts) => ({ who: "me", hint, model, answers: [model, ...alts] });
  const D = (title, scene, keywords, ...lines) => ({ title, scene, keywords, lines });

  window.SITUATIONS = [
    {
      id: "intro", emoji: "🙋", color: "#FFE6DA", title: "자기소개", desc: "이름, 출신, 하는 일 말하기", level: "A1",
      phrases: [["Dzień dobry, nazywam się Mina Kim.", "안녕하세요, 제 이름은 김미나예요."], ["Jak się pan nazywa?", "성함이 어떻게 되세요? (남자분께)"], ["Skąd pani jest?", "어디에서 오셨어요? (여자분께)"], ["Jestem z Korei.", "저는 한국에서 왔어요."], ["Mieszkam w Krakowie.", "크라쿠프에 살아요."], ["Uczę się polskiego.", "폴란드어를 배워요."], ["Bardzo mi miło.", "만나서 정말 반가워요."], ["Mnie również.", "저도요."]],
      baseInfo: { title: "언어 교환 모임", scene: "크라쿠프의 언어 교환 모임에서 처음 보는 사람이 말을 걸어요", keywords: [["nazywam się", "제 이름은 ~예요"], ["z Korei", "한국에서 (온)"], ["uczę się", "배워요"], ["Bardzo mi miło", "만나서 반가워요"]] },
      dialogue: [
        T("Dzień dobry! Nazywam się Tomasz. A pani?", "안녕하세요! 저는 토마시예요. 성함이 어떻게 되세요?"),
        M("이름을 말해 보세요", "Nazywam się Mina.", "Jestem Mina", "Mam na imię Mina", "Mina"),
        T("Bardzo mi miło! Skąd pani jest?", "만나서 반가워요! 어디에서 오셨어요?"),
        M("한국에서 왔다고 말해 보세요", "Jestem z Korei.", "Z Korei", "Z Korei Południowej"),
        T("Świetnie pani mówi po polsku! Czy pani tu studiuje?", "폴란드어 정말 잘하시네요! 여기서 공부하세요?"),
        M("네, 폴란드어를 배운다고 말해 보세요", "Tak, uczę się polskiego.", "Tak", "Tak, jestem studentką"),
        T("Super! Miło było panią poznać.", "멋지네요! 만나서 반가웠어요."),
        M("저도 반가웠다고 말해 보세요", "Mnie również było miło.", "Mnie również", "Nawzajem"),
      ],
      roleplay: { ai: "pracownik biurowy na spotkaniu językowym w Krakowie", user: "처음 만난 한국인 유학생", goal: "이름·출신·하는 일을 주고받기" },
      moreDialogues: [
        D("같은 반 친구", "어학원 첫날, 옆자리 친구가 반말로 말을 걸어요", [["Jak masz na imię?", "이름이 뭐야?"], ["Miło cię poznać", "만나서 반가워"], ["po lekcji", "수업 끝나고"]],
          T("Cześć! Jestem Ola. Jak masz na imię?", "안녕! 나는 올라야. 이름이 뭐야?"), M("내 이름은 미나라고 말해 보세요", "Mam na imię Mina.", "Jestem Mina", "Mina"),
          T("Miło cię poznać! Pracujesz czy studiujesz?", "만나서 반가워! 일해, 아니면 공부해?"), M("회사에서 일한다고 말해 보세요", "Pracuję w firmie.", "Pracuję"),
          T("Ja też! Idziemy na kawę po lekcji?", "나도! 수업 끝나고 커피 마시러 갈래?"), M("좋다고 말해 보세요", "Tak, bardzo chętnie!", "Tak", "Chętnie", "Dobrze")),
      ],
    },
    {
      id: "cafe", emoji: "☕", color: "#F3E6D8", title: "카페에서 주문", desc: "음료와 케이크 고르고 계산하기", level: "A1",
      phrases: [["Poproszę cappuccino.", "카푸치노 주세요."], ["Duże czy małe?", "큰 거요, 작은 거요?"], ["Małe, proszę.", "작은 걸로 주세요."], ["Na miejscu czy na wynos?", "드시고 가세요, 가져가세요?"], ["Na wynos, proszę.", "가져갈게요."], ["Czy jest mleko owsiane?", "귀리 우유 있어요?"], ["Ile płacę?", "얼마예요?"], ["Czy mogę zapłacić kartą?", "카드로 계산해도 돼요?"]],
      baseInfo: { title: "카푸치노 한 잔", scene: "아침에 바르샤바의 작은 카페에서 커피를 사요", keywords: [["Poproszę", "~ 주세요"], ["na wynos", "포장으로"], ["na miejscu", "여기서 (먹고 가요)"], ["kartą", "카드로"]] },
      dialogue: [
        T("Dzień dobry! Co dla pani?", "안녕하세요! 뭐 드릴까요?"),
        M("카푸치노를 주문해 보세요", "Poproszę cappuccino.", "Cappuccino poproszę", "Cappuccino, proszę"),
        T("Duże czy małe?", "큰 거요, 작은 거요?"),
        M("작은 걸로 달라고 말해 보세요", "Małe, proszę.", "Małe", "Małe poproszę"),
        T("Na miejscu czy na wynos?", "드시고 가세요, 가져가세요?"),
        M("가져간다고 말해 보세요", "Na wynos, proszę.", "Na wynos"),
        T("Piętnaście złotych. Kartą czy gotówką?", "15즈워티입니다. 카드요, 현금이요?"),
        M("카드로 낸다고 말해 보세요", "Kartą, proszę.", "Kartą", "Płacę kartą"),
      ],
      roleplay: { ai: "miły barista w małej kawiarni w Warszawie", user: "커피를 사러 온 손님", goal: "음료를 주문하고 계산하기" },
      moreDialogues: [
        D("케이크도 하나", "진열장에 맛있어 보이는 케이크가 있어요", [["Jakie jest ciasto?", "어떤 케이크가 있어요?"], ["szarlotkę", "폴란드식 사과 케이크를"], ["To wszystko", "그게 전부예요"]],
          T("Czy coś jeszcze?", "더 필요한 거 있으세요?"), M("어떤 케이크가 있는지 물어보세요", "Jakie jest ciasto?", "Jakie są ciasta?", "Czy jest ciasto?"),
          T("Mamy szarlotkę i sernik.", "사과 케이크와 치즈케이크가 있어요."), M("사과 케이크를 달라고 말해 보세요", "Poproszę szarlotkę.", "Szarlotkę, proszę", "Szarlotkę poproszę"),
          T("Proszę bardzo. To wszystko?", "여기 있습니다. 더 필요한 건 없으세요?"), M("그게 전부라고 말해 보세요", "Tak, to wszystko. Dziękuję.", "Tak, to wszystko", "Tak, dziękuję")),
      ],
    },
    {
      id: "restaurant", emoji: "🥟", color: "#FBE8C8", title: "식당에서", desc: "피에로기 주문하고 계산하기", level: "A1",
      phrases: [["Stolik dla dwóch osób, proszę.", "두 명 자리 부탁해요."], ["Czy jest menu po angielsku?", "영어 메뉴 있어요?"], ["Co pan poleca?", "뭘 추천하세요?"], ["Poproszę pierogi ruskie.", "감자·치즈 피에로기 주세요."], ["Nie jem mięsa.", "저는 고기를 안 먹어요."], ["Do picia woda, proszę.", "마실 건 물로 주세요."], ["Było pyszne!", "정말 맛있었어요!"], ["Poproszę rachunek.", "계산서 주세요."]],
      baseInfo: { title: "저녁 식사 주문", scene: "크라쿠프 구시가지의 식당에서 저녁을 먹어요", keywords: [["Stolik", "테이블"], ["pierogi ruskie", "감자·치즈 피에로기"], ["Do picia", "마실 것은"], ["rachunek", "계산서"]] },
      dialogue: [
        T("Dobry wieczór! Ile osób?", "안녕하세요! 몇 분이세요?"),
        M("두 명 자리를 부탁해 보세요", "Stolik dla dwóch osób, proszę.", "Dwie osoby", "Dla dwóch osób"),
        T("Proszę bardzo. Co podać?", "이쪽으로 오세요. 뭘 드릴까요?"),
        M("감자·치즈 피에로기를 주문해 보세요", "Poproszę pierogi ruskie.", "Pierogi ruskie, proszę", "Pierogi poproszę"),
        T("A co do picia?", "마실 건요?"),
        M("물을 달라고 말해 보세요", "Woda, proszę.", "Poproszę wodę", "Wodę, proszę"),
        T("Czy smakowało?", "맛있게 드셨어요?"),
        M("맛있었다고 하고 계산서를 부탁해 보세요", "Tak, było pyszne! Poproszę rachunek.", "Tak, poproszę rachunek", "Poproszę rachunek"),
      ],
      roleplay: { ai: "kelner w restauracji z polską kuchnią", user: "저녁을 먹으러 온 손님", goal: "자리 안내부터 주문·계산까지" },
      moreDialogues: [],
    },
    {
      id: "directions", emoji: "🗺️", color: "#DDEBFA", title: "길 묻기", desc: "역·광장 찾아가기", level: "A1",
      phrases: [["Przepraszam, gdzie jest dworzec?", "실례합니다, 기차역이 어디예요?"], ["Jak dojść do rynku?", "광장까지 어떻게 걸어가요?"], ["Proszę iść prosto.", "똑바로 가세요."], ["Potem w lewo.", "그다음 왼쪽이요."], ["Czy to daleko?", "멀어요?"], ["Pięć minut pieszo.", "걸어서 5분이요."], ["Zgubiłam się.", "길을 잃었어요. (여자)"], ["Proszę pokazać na mapie.", "지도에서 보여 주세요."]],
      baseInfo: { title: "기차역 찾기", scene: "처음 온 도시에서 지나가는 사람에게 길을 물어요", keywords: [["dworzec", "기차역"], ["prosto", "똑바로"], ["w lewo", "왼쪽으로"], ["pieszo", "걸어서"]] },
      dialogue: [
        T("Dzień dobry, czy mogę pomóc?", "안녕하세요, 도와드릴까요?"),
        M("기차역이 어디인지 물어보세요", "Tak, gdzie jest dworzec?", "Gdzie jest dworzec?", "Przepraszam, gdzie jest dworzec?"),
        T("Proszę iść prosto, a potem w lewo.", "똑바로 가시다가 왼쪽으로 가세요."),
        M("먼지 물어보세요", "Czy to daleko?", "Daleko?", "To daleko?"),
        T("Nie, pięć minut pieszo.", "아니요, 걸어서 5분이에요."),
        M("고맙다고 말해 보세요", "Dziękuję bardzo!", "Dziękuję", "Bardzo dziękuję"),
      ],
      roleplay: { ai: "przechodzień w centrum miasta", user: "길을 잃은 여행객", goal: "목적지까지 가는 길 알아내기" },
      moreDialogues: [],
    },
    {
      id: "shopping", emoji: "👕", color: "#F6DEEA", title: "옷 가게에서", desc: "사이즈·색 고르고 입어 보기", level: "A1",
      phrases: [["Szukam swetra.", "스웨터를 찾고 있어요."], ["Czy mogę przymierzyć?", "입어 봐도 돼요?"], ["Gdzie jest przymierzalnia?", "탈의실이 어디예요?"], ["Jaki rozmiar?", "사이즈가 어떻게 되세요?"], ["Czy jest większy rozmiar?", "더 큰 사이즈 있어요?"], ["Czy jest inny kolor?", "다른 색 있어요?"], ["To jest za drogie.", "너무 비싸요."], ["Wezmę ten.", "이걸로 할게요."]],
      baseInfo: { title: "스웨터 사기", scene: "겨울이 다가와서 따뜻한 스웨터를 사러 갔어요", keywords: [["Szukam", "찾고 있어요"], ["przymierzyć", "입어 보다"], ["rozmiar", "사이즈"], ["Wezmę", "(그걸로) 할게요"]] },
      dialogue: [
        T("Dzień dobry, w czym mogę pomóc?", "안녕하세요, 뭘 도와드릴까요?"),
        M("스웨터를 찾는다고 말해 보세요", "Szukam swetra.", "Szukam ciepłego swetra", "Sweter"),
        T("Jaki rozmiar pani nosi?", "사이즈가 어떻게 되세요?"),
        M("M 사이즈라고 하고 입어 봐도 되는지 물어보세요", "Rozmiar M. Czy mogę przymierzyć?", "M", "Rozmiar M"),
        T("Oczywiście, przymierzalnia jest po prawej.", "물론이죠, 탈의실은 오른쪽에 있어요."),
        M("이걸로 하겠다고 하고 가격을 물어보세요", "Wezmę ten. Ile kosztuje?", "Wezmę ten", "Ile kosztuje?"),
        T("Sto dwadzieścia złotych.", "120즈워티예요."),
        M("카드로 내도 되는지 물어보세요", "Czy mogę zapłacić kartą?", "Kartą, proszę", "Mogę kartą?"),
      ],
      roleplay: { ai: "sprzedawczyni w sklepie z ubraniami", user: "옷을 사러 온 손님", goal: "원하는 사이즈·색을 찾아 사기" },
      moreDialogues: [],
    },
    {
      id: "ticket", emoji: "🚆", color: "#DDF1E4", title: "기차표 사기", desc: "표 사고 승강장 찾기", level: "A1",
      phrases: [["Poproszę bilet do Gdańska.", "그단스크행 표 주세요."], ["W jedną stronę czy w obie?", "편도요, 왕복이요?"], ["W obie strony, proszę.", "왕복으로 주세요."], ["O której jest pociąg?", "기차가 몇 시예요?"], ["Z którego peronu?", "몇 번 승강장에서요?"], ["Czy muszę się przesiąść?", "갈아타야 해요?"], ["Ile trwa podróż?", "얼마나 걸려요?"], ["Pociąg jest opóźniony.", "기차가 늦어져요."]],
      baseInfo: { title: "그단스크 가는 길", scene: "바르샤바 중앙역 창구에서 기차표를 사요", keywords: [["bilet do", "~행 표"], ["w obie strony", "왕복"], ["O której", "몇 시에"], ["peron", "승강장"]] },
      dialogue: [
        T("Słucham panią.", "말씀하세요."),
        M("그단스크행 표를 달라고 말해 보세요", "Poproszę bilet do Gdańska.", "Bilet do Gdańska, proszę", "Bilet do Gdańska"),
        T("W jedną stronę czy w obie?", "편도요, 왕복이요?"),
        M("편도라고 말해 보세요", "W jedną stronę, proszę.", "W jedną stronę", "W jedną"),
        T("Osiemdziesiąt złotych. Pociąg jest o dziesiątej.", "80즈워티예요. 기차는 열 시예요."),
        M("몇 번 승강장인지 물어보세요", "Z którego peronu?", "Który peron?", "Jaki peron?"),
        T("Z peronu trzeciego. Miłej podróży!", "3번 승강장이에요. 즐거운 여행 되세요!"),
        M("고맙다고 하고 인사해 보세요", "Dziękuję, do widzenia!", "Dziękuję", "Do widzenia"),
      ],
      roleplay: { ai: "kasjer na dworcu Warszawa Centralna", user: "기차표를 사려는 여행객", goal: "목적지·시간·승강장을 확인하고 표 사기" },
      moreDialogues: [],
    },
    {
      id: "pharmacy", emoji: "💊", color: "#E2F0F4", title: "약국에서", desc: "아픈 곳 말하고 약 사기", level: "A1",
      phrases: [["Boli mnie głowa.", "머리가 아파요."], ["Boli mnie gardło.", "목이 아파요."], ["Mam gorączkę.", "열이 나요."], ["Czy ma pani coś na kaszel?", "기침약 있으세요?"], ["Od kiedy?", "언제부터요?"], ["Od wczoraj.", "어제부터요."], ["Dwa razy dziennie po jedzeniu.", "하루 두 번, 식후에요."], ["Mam alergię.", "알레르기가 있어요."]],
      baseInfo: { title: "감기에 걸렸어요", scene: "목이 아파서 동네 약국에 갔어요", keywords: [["Boli mnie", "~가 아파요"], ["gardło", "목"], ["Od wczoraj", "어제부터"], ["dwa razy dziennie", "하루 두 번"]] },
      dialogue: [
        T("Dzień dobry, w czym mogę pomóc?", "안녕하세요, 뭘 도와드릴까요?"),
        M("목이 아프다고 말해 보세요", "Boli mnie gardło.", "Boli mnie gardło i mam kaszel"),
        T("Od kiedy? Ma pani gorączkę?", "언제부터요? 열이 있으세요?"),
        M("어제부터이고 열은 없다고 말해 보세요", "Od wczoraj. Nie mam gorączki.", "Od wczoraj", "Nie mam gorączki"),
        T("Proszę, te tabletki są na gardło. Trzy razy dziennie.", "여기요, 이 알약이 목에 좋아요. 하루 세 번이에요."),
        M("식전인지 식후인지 물어보세요", "Przed jedzeniem czy po jedzeniu?", "Przed czy po jedzeniu?", "Po jedzeniu?"),
        T("Po jedzeniu. Dużo zdrowia!", "식후에요. 얼른 나으세요!"),
        M("고맙다고 말해 보세요", "Dziękuję bardzo.", "Dziękuję"),
      ],
      roleplay: { ai: "farmaceutka w aptece", user: "몸이 아픈 손님", goal: "증상을 말하고 약과 복용법 알아내기" },
      moreDialogues: [],
    },
    {
      id: "friends", emoji: "📱", color: "#E8E2F8", title: "친구랑 약속 잡기", desc: "주말 계획 묻고 시간 정하기", level: "A1",
      phrases: [["Co robisz w sobotę?", "토요일에 뭐 해?"], ["Masz ochotę na kino?", "영화 볼래?"], ["Niestety nie mogę.", "아쉽지만 안 돼."], ["Może w niedzielę?", "일요일은 어때?"], ["O której się spotkamy?", "몇 시에 만날까?"], ["O siódmej przed kinem.", "일곱 시에 영화관 앞에서."], ["Super, do zobaczenia!", "좋아, 그때 봐!"], ["Spóźnię się dziesięć minut.", "10분 늦을 것 같아."]],
      baseInfo: { title: "영화 보러 갈래?", scene: "친구 쿠바가 전화해서 주말 계획을 물어요", keywords: [["w sobotę", "토요일에"], ["Masz ochotę", "~할래?"], ["O której", "몇 시에"], ["do zobaczenia", "그때 봐"]] },
      dialogue: [
        T("Cześć, Mina! Co robisz w sobotę?", "안녕, 미나! 토요일에 뭐 해?"),
        M("아무 계획 없다고 말해 보세요", "Nic nie robię.", "Nic", "Nie mam planów"),
        T("Masz ochotę na kino?", "영화 볼래?"),
        M("좋다고 하고 몇 시에 만날지 물어보세요", "Tak! O której się spotkamy?", "Tak", "O której?", "Chętnie! O której?"),
        T("O siódmej przed kinem?", "일곱 시에 영화관 앞에서?"),
        M("좋다고 하고 토요일에 보자고 말해 보세요", "Super, do zobaczenia w sobotę!", "Super", "Do zobaczenia", "Dobrze, do zobaczenia"),
      ],
      roleplay: { ai: "Kuba, wesoły kolega, który chce iść do kina", user: "쿠바의 친구", goal: "주말에 만날 날짜·시간·장소 정하기" },
      moreDialogues: [],
    },
  ];

  window.SITUATIONS.forEach((s) => {
    const base = Object.assign({ title: "기본 대화", scene: s.desc, keywords: [] }, s.baseInfo, { lines: s.dialogue });
    s.dialogues = [base].concat(s.moreDialogues || []);
  });
})();
