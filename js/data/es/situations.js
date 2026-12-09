/* 스페인어 실생활 회화 — A1
   phrases: [스페인어, 한국어] · dialogue: 상대방 {who:"them", de, ko} / 내 차례 {who:"me", hint, answers, model}
   (필드 이름 de 는 '공부하는 언어 문장'이라는 뜻으로 그대로 써요) */
(function () {
  const T = (de, ko) => ({ who: "them", de, ko });
  const M = (hint, model, ...alts) => ({ who: "me", hint, model, answers: [model, ...alts] });

  window.SITUATIONS = [
    {
      id: "intro", emoji: "🙋", color: "#FFE6DA", title: "자기소개", desc: "이름, 국적, 하는 일 말하기", level: "A1",
      phrases: [["Hola, me llamo Mina.", "안녕하세요, 제 이름은 미나예요."], ["¿Cómo te llamas?", "이름이 뭐예요?"], ["Soy de Corea.", "한국에서 왔어요."], ["¿De dónde eres?", "어디 출신이에요?"], ["Soy estudiante.", "학생이에요."], ["Estudio español.", "스페인어를 공부해요."], ["Encantada.", "만나서 반가워요. (여성이 말할 때)"], ["Igualmente.", "저도요."]],
      baseInfo: { title: "모임에서 처음 만난 사람", scene: "마드리드의 언어 교환 모임에서 처음 보는 사람이 말을 걸어요", keywords: [["me llamo", "제 이름은 ~예요"], ["soy de", "~ 출신이에요"], ["estudio", "공부해요"], ["encantado/a", "반가워요"]] },
      dialogue: [
        T("¡Hola! Soy Javier. ¿Cómo te llamas?", "안녕! 나는 하비에르야. 이름이 뭐야?"),
        M("이름을 말해 보세요 (예: Mina)", "Me llamo Mina.", "Me llamo Mina", "Soy Mina", "Mina"),
        T("Encantado, Mina. ¿De dónde eres?", "반가워, 미나. 어디 출신이야?"),
        M("한국에서 왔다고 말해 보세요", "Soy de Corea.", "Soy de Corea", "De Corea", "Soy coreana", "Soy de Corea del Sur"),
        T("¡Qué bien! Hablas muy bien español. ¿Eres estudiante?", "멋지다! 스페인어 정말 잘하네. 학생이야?"),
        M("네, 학생이고 스페인어를 공부한다고 말해 보세요", "Sí, soy estudiante. Estudio español.", "Sí, soy estudiante", "Sí, estudio español", "Sí"),
        T("Pues encantado de conocerte.", "그럼 만나서 반가워."),
        M("저도 반갑다고 말해 보세요", "Igualmente.", "Igualmente", "Encantada", "Encantada, igualmente"),
      ],
      roleplay: { ai: "Un español de Madrid en un intercambio de idiomas", user: "처음 만난 한국인 유학생", goal: "이름·출신·하는 일을 주고받기" },
      moreDialogues: [],
    },
    {
      id: "cafe", emoji: "☕", color: "#F3E6D8", title: "카페에서 주문", desc: "음료 고르고 계산하기", level: "A1",
      phrases: [["Un café con leche, por favor.", "카페 콘 레체 한 잔 주세요."], ["¿Para tomar aquí o para llevar?", "드시고 가세요, 가져가세요?"], ["Para llevar.", "가져갈게요."], ["¿Algo más?", "더 필요한 거 있으세요?"], ["Nada más, gracias.", "그거면 돼요, 고마워요."], ["¿Cuánto es?", "얼마예요?"], ["¿Puedo pagar con tarjeta?", "카드로 낼 수 있어요?"], ["Con hielo, por favor.", "얼음 넣어 주세요."]],
      baseInfo: { title: "카페 콘 레체 한 잔", scene: "아침에 바르셀로나 골목의 카페에서 커피를 사요", keywords: [["por favor", "부탁해요, 주세요"], ["para llevar", "포장, 테이크아웃"], ["¿Cuánto es?", "얼마예요?"], ["tarjeta", "카드"]] },
      dialogue: [
        T("¡Buenos días! ¿Qué te pongo?", "좋은 아침이에요! 뭐 드릴까요?"),
        M("카페 콘 레체 하나 달라고 말해 보세요", "Un café con leche, por favor.", "Un café con leche", "Ponme un café con leche, por favor", "Quería un café con leche"),
        T("Muy bien. ¿Para tomar aquí o para llevar?", "네. 드시고 가세요, 가져가세요?"),
        M("가져간다고 하세요", "Para llevar, por favor.", "Para llevar", "Para llevar, gracias"),
        T("¿Algo más? Tenemos croissants recién hechos.", "더 필요한 거 있으세요? 갓 구운 크루아상도 있어요."),
        M("크루아상도 하나 달라고 하세요", "Sí, un croissant también.", "Un croissant, por favor", "Sí, un croissant", "Un cruasán, por favor"),
        T("Son tres euros con cincuenta.", "3유로 50센트예요."),
        M("카드로 낼 수 있는지 물어보세요", "¿Puedo pagar con tarjeta?", "¿Con tarjeta?", "¿Se puede pagar con tarjeta?", "Con tarjeta, por favor"),
      ],
      roleplay: { ai: "Camarero de una cafetería de Barcelona", user: "커피를 사러 온 손님", goal: "음료와 빵을 고르고 포장해서 결제하기" },
      moreDialogues: [],
    },
    {
      id: "shop", emoji: "🛒", color: "#E3F1FA", title: "가게에서 장보기", desc: "시장에서 과일 사고 값 묻기", level: "A1",
      phrases: [["¿Cuánto cuestan las naranjas?", "오렌지 얼마예요?"], ["Un kilo de tomates, por favor.", "토마토 1킬로 주세요."], ["¿Me da medio kilo?", "반 킬로 주시겠어요?"], ["¿Algo más?", "더 필요한 거 있으세요?"], ["Eso es todo.", "그게 다예요."], ["¿Tiene bolsas?", "봉투 있어요?"], ["Aquí tiene.", "여기 있어요."], ["Quédese con el cambio.", "잔돈은 괜찮아요."]],
      baseInfo: { title: "시장에서 과일 사기", scene: "발렌시아의 중앙 시장에서 과일을 사요", keywords: [["cuánto cuesta(n)", "얼마예요"], ["un kilo de", "1킬로"], ["medio kilo", "반 킬로"], ["eso es todo", "그게 다예요"]] },
      dialogue: [
        T("¡Hola, guapa! ¿Qué quieres?", "어서 와요, 아가씨! 뭐 드릴까?"),
        M("오렌지가 얼마인지 물어보세요", "¿Cuánto cuestan las naranjas?", "¿Cuánto cuestan las naranjas", "¿A cuánto están las naranjas?", "¿Cuánto cuestan?"),
        T("Dos euros el kilo. Son de aquí, de Valencia.", "1킬로에 2유로예요. 여기 발렌시아산이에요."),
        M("1킬로 달라고 하세요", "Un kilo, por favor.", "Un kilo de naranjas, por favor", "Un kilo", "Póngame un kilo"),
        T("Aquí tienes. ¿Algo más?", "여기 있어요. 더 필요한 거 있어요?"),
        M("토마토 반 킬로도 달라고 하세요", "Medio kilo de tomates, por favor.", "Medio kilo de tomates", "Y medio kilo de tomates", "¿Me da medio kilo de tomates?"),
        T("Muy bien. ¿Algo más?", "좋아요. 또 필요한 거 있어요?"),
        M("그게 다라고 말하고 얼마인지 물어보세요", "Eso es todo. ¿Cuánto es?", "Eso es todo", "Nada más. ¿Cuánto es?", "¿Cuánto es?"),
      ],
      roleplay: { ai: "Frutero simpático del Mercado Central de Valencia", user: "과일을 사러 온 손님", goal: "값을 묻고 원하는 양만큼 사기" },
      moreDialogues: [],
    },
    {
      id: "directions", emoji: "🗺️", color: "#DFF1E6", title: "길 묻기", desc: "어디에 있는지 묻고 찾아가기", level: "A1",
      phrases: [["Perdone, ¿dónde está el metro?", "실례합니다, 지하철역이 어디예요?"], ["¿Está lejos?", "멀어요?"], ["Está cerca.", "가까워요."], ["Todo recto.", "쭉 직진이에요."], ["A la derecha.", "오른쪽으로요."], ["A la izquierda.", "왼쪽으로요."], ["¿Hay un supermercado por aquí?", "이 근처에 슈퍼마켓 있어요?"], ["Muchas gracias.", "정말 고마워요."]],
      baseInfo: { title: "광장 찾아가기", scene: "마드리드 시내에서 마요르 광장으로 가는 길을 물어요", keywords: [["perdone", "실례합니다"], ["¿dónde está...?", "~이 어디예요?"], ["todo recto", "쭉 직진"], ["a la derecha / izquierda", "오른쪽 / 왼쪽으로"]] },
      dialogue: [
        T("¡Hola! ¿Estás perdida? ¿Te ayudo?", "안녕하세요! 길 잃었어요? 도와줄까요?"),
        M("실례한다고 말하고 마요르 광장이 어디인지 물어보세요", "Perdone, ¿dónde está la Plaza Mayor?", "¿Dónde está la Plaza Mayor?", "Perdone, ¿la Plaza Mayor?", "Disculpe, ¿dónde está la Plaza Mayor?"),
        T("La Plaza Mayor... Sí, siga todo recto por esta calle.", "마요르 광장이요... 네, 이 길로 쭉 직진하세요."),
        M("멀리 있는지 물어보세요", "¿Está lejos?", "¿Está lejos", "¿Es lejos?", "¿Está cerca?"),
        T("No, está cerca. Unos cinco minutos andando.", "아니요, 가까워요. 걸어서 5분쯤이에요."),
        M("그다음에는 어떻게 가는지 물어보세요", "¿Y después?", "¿Y luego?", "¿Y después qué?", "¿Y después, por dónde?"),
        T("Después, la segunda calle a la izquierda.", "그다음에 두 번째 길에서 왼쪽으로 가세요."),
        M("정말 고맙다고 인사하세요", "Muchas gracias.", "Muchas gracias", "Gracias", "Mil gracias"),
      ],
      roleplay: { ai: "Una madrileña amable en la calle", user: "길을 찾는 여행자", goal: "가고 싶은 곳의 위치와 거리를 묻기" },
      moreDialogues: [],
    },
    {
      id: "hotel", emoji: "🏨", color: "#E8E3FA", title: "호텔 체크인", desc: "예약 확인하고 방 열쇠 받기", level: "A1",
      phrases: [["Tengo una reserva.", "예약했어요."], ["A nombre de Mina Kim.", "김미나 이름으로요."], ["¿Me deja su pasaporte?", "여권 주시겠어요?"], ["Aquí tiene.", "여기 있어요."], ["¿A qué hora es el desayuno?", "아침 식사는 몇 시예요?"], ["¿Hay wifi?", "와이파이 있어요?"], ["¿Cuál es la contraseña?", "비밀번호가 뭐예요?"], ["La habitación está en la tercera planta.", "방은 3층에 있어요."]],
      baseInfo: { title: "세비야 호텔 도착", scene: "저녁에 세비야의 작은 호텔에 도착해서 체크인해요", keywords: [["reserva", "예약"], ["a nombre de", "~ 이름으로"], ["pasaporte", "여권"], ["desayuno", "아침 식사"]] },
      dialogue: [
        T("Buenas tardes, bienvenida. ¿En qué puedo ayudarla?", "안녕하세요, 어서 오세요. 무엇을 도와드릴까요?"),
        M("예약했다고 말해 보세요", "Tengo una reserva.", "Tengo una reserva", "Hola, tengo una reserva", "Tengo reserva"),
        T("¿A nombre de quién?", "누구 이름으로 하셨어요?"),
        M("김미나 이름으로 했다고 하세요", "A nombre de Mina Kim.", "Mina Kim", "A nombre de Mina Kim", "Kim, Mina Kim"),
        T("Perfecto, dos noches. ¿Me deja su pasaporte, por favor?", "네, 2박이시네요. 여권 좀 주시겠어요?"),
        M("여권을 건네며 '여기 있어요'라고 하세요", "Sí, aquí tiene.", "Aquí tiene", "Aquí está", "Sí, claro"),
        T("Gracias. Su habitación es la 305, en la tercera planta.", "고맙습니다. 방은 305호, 3층이에요."),
        M("아침 식사가 몇 시인지 물어보세요", "¿A qué hora es el desayuno?", "¿A qué hora es el desayuno", "¿Cuándo es el desayuno?", "¿Y el desayuno?"),
      ],
      roleplay: { ai: "Recepcionista de un pequeño hotel de Sevilla", user: "체크인하는 한국인 여행자", goal: "예약을 확인하고 방 번호·아침 식사 시간 알아내기" },
      moreDialogues: [],
    },
    {
      id: "restaurant", emoji: "🥘", color: "#FDE3D3", title: "식당에서", desc: "메뉴 고르고 주문하기", level: "A1",
      phrases: [["Una mesa para dos, por favor.", "두 명 자리 부탁해요."], ["¿Qué me recomienda?", "뭘 추천하세요?"], ["De primero, una ensalada.", "첫 번째 요리로는 샐러드요."], ["De segundo, paella.", "두 번째 요리로는 파에야요."], ["Para beber, agua.", "마실 건 물이요."], ["¿Está todo bien?", "다 괜찮으세요?"], ["Está buenísimo.", "정말 맛있어요."], ["La cuenta, por favor.", "계산서 주세요."]],
      baseInfo: { title: "점심 정식(메뉴 델 디아)", scene: "평일 점심, 마드리드의 식당에서 오늘의 정식을 시켜요", keywords: [["menú del día", "오늘의 정식"], ["de primero / de segundo", "첫 번째 / 두 번째 요리로"], ["para beber", "마실 것으로"], ["la cuenta", "계산서"]] },
      dialogue: [
        T("Hola, buenas. ¿Cuántos sois?", "안녕하세요. 몇 분이세요?"),
        M("두 명이라고 말해 보세요", "Somos dos.", "Dos", "Una mesa para dos, por favor", "Somos dos personas"),
        T("Pasad, pasad. Hoy tenemos menú del día. ¿Qué queréis de primero?", "들어오세요. 오늘은 정식이 있어요. 첫 번째 요리는 뭘로 하시겠어요?"),
        M("첫 번째 요리로 샐러드를 달라고 하세요", "De primero, una ensalada.", "Una ensalada, por favor", "Ensalada", "Para mí, una ensalada"),
        T("¿Y de segundo? La paella está muy rica hoy.", "두 번째 요리는요? 오늘 파에야가 아주 맛있어요."),
        M("두 번째 요리로 파에야를 달라고 하세요", "De segundo, paella.", "Paella, por favor", "La paella", "De segundo, la paella"),
        T("¿Y para beber?", "마실 건요?"),
        M("물을 달라고 하세요", "Agua, por favor.", "Agua", "Para beber, agua", "Una botella de agua, por favor"),
      ],
      roleplay: { ai: "Camarero de un restaurante de menú del día en Madrid", user: "점심을 먹으러 온 손님", goal: "인원 말하고 첫 번째·두 번째 요리와 음료 주문하기" },
      moreDialogues: [],
    },
  ];

  /* 각 상황에 dialogues 배열 붙이기: [기본 대화, ...추가 대화] */
  window.SITUATIONS.forEach((s) => {
    const base = Object.assign({ title: "기본 대화", scene: s.desc, keywords: [] }, s.baseInfo, { lines: s.dialogue });
    s.dialogues = [base].concat(s.moreDialogues || []);
  });
})();
