/* 프랑스어 실생활 회화
   phrases: [프랑스어, 한국어] · dialogue: 상대방 {who:"them", de, ko} / 내 차례 {who:"me", hint, answers, model}
   (필드 이름 de 는 '공부하는 언어 문장'이라는 뜻으로 그대로 써요) */
(function () {
  const T = (de, ko) => ({ who: "them", de, ko });
  const M = (hint, model, ...alts) => ({ who: "me", hint, model, answers: [model, ...alts] });

  window.SITUATIONS = [
    {
      id: "intro", emoji: "🙋", color: "#FFE6DA", title: "자기소개", desc: "이름, 출신, 하는 일 말하기", level: "A1",
      phrases: [
        ["Bonjour ! Je m'appelle Mina.", "안녕하세요! 저는 미나예요."], ["Comment tu t'appelles ?", "이름이 뭐야?"],
        ["Je viens de Corée du Sud.", "저는 한국에서 왔어요."], ["Tu viens d'où ?", "어디서 왔어?"],
        ["J'habite à Paris depuis un an.", "파리에 산 지 1년 됐어요."], ["Je suis étudiante en art.", "저는 미술 전공 학생이에요."],
        ["J'apprends le français.", "프랑스어를 배우고 있어요."], ["Enchantée !", "만나서 반가워요! (여성)"], ["Moi aussi !", "저도요!"],
      ],
      baseInfo: { title: "파티에서 처음 만난 사람", scene: "친구 집 파티에서 처음 보는 사람이 말을 걸어요", keywords: [["s'appeler", "이름이 ~이다"], ["venir de", "~에서 오다"], ["apprendre", "배우다"], ["enchanté(e)", "반가워요"]] },
      dialogue: [
        T("Salut ! Moi, c'est Lucas. Et toi, tu t'appelles comment ?", "안녕! 나는 뤼카야. 너는 이름이 뭐야?"),
        M("이름을 말해 보세요 (예: Mina)", "Je m'appelle Mina.", "Moi c'est Mina", "Je suis Mina", "Mina"),
        T("Enchanté, Mina ! Tu viens d'où ?", "반가워, 미나! 어디서 왔어?"),
        M("한국에서 왔다고 말해 보세요", "Je viens de Corée du Sud.", "Je viens de Corée", "Je suis coréenne", "De Corée"),
        T("Super ! Et qu'est-ce que tu fais à Paris ?", "멋지다! 그럼 파리에서는 뭐 해?"),
        M("미술을 공부한다고 말해 보세요", "J'étudie l'art.", "Je suis étudiante en art", "J'étudie les beaux-arts"),
        T("Ah, génial ! Ton français est déjà très bien.", "와, 대단하다! 프랑스어 벌써 엄청 잘하네."),
        M("고맙다고 말해 보세요", "Merci beaucoup !", "Merci", "C'est gentil merci"),
      ],
      roleplay: { ai: "Lucas, un étudiant sympa à une fête chez des amis à Paris", user: "파티에서 처음 만난 사람", goal: "서로 자기소개하기 (이름, 출신, 하는 일, 취미)" },
      moreDialogues: [
        { title: "수업 첫날", scene: "어학원 첫 수업에서 선생님이 자기소개를 시켜요", keywords: [["présenter", "소개하다"], ["depuis", "~부터, ~째"], ["pourquoi", "왜"]], lines: [
          T("Bonjour à tous ! Vous pouvez vous présenter ?", "여러분 안녕하세요! 자기소개해 볼까요?"),
          M("이름과 한국인이라는 걸 말해 보세요", "Bonjour, je m'appelle Mina, je suis coréenne.", "Je m'appelle Mina et je suis coréenne", "Je suis Mina je suis coréenne"),
          T("Merci, Mina. Vous êtes en France depuis quand ?", "고마워요, 미나. 프랑스에 언제부터 있었어요?"),
          M("석 달 됐다고 말해 보세요", "Depuis trois mois.", "Je suis en France depuis trois mois", "Ça fait trois mois"),
          T("Et pourquoi vous apprenez le français ?", "왜 프랑스어를 배워요?"),
          M("파리에서 공부하고 싶어서라고 말해 보세요", "Parce que je veux étudier à Paris.", "Parce que je voudrais étudier à Paris", "Pour étudier à Paris"),
        ] },
      ],
    },
    {
      id: "cafe", emoji: "☕", color: "#F3E3D3", title: "카페", desc: "음료 주문하고 계산하기", level: "A1",
      phrases: [
        ["Un café, s'il vous plaît.", "커피(에스프레소) 한 잔 주세요."], ["Je voudrais un crème.", "카페 크렘 한 잔 주세요."],
        ["Un chocolat chaud, s'il vous plaît.", "핫초코 한 잔 주세요."], ["Sur place ou à emporter ?", "드시고 가세요, 가져가세요?"],
        ["Sur place.", "여기서 마실게요."], ["À emporter, s'il vous plaît.", "테이크아웃이요."],
        ["Avec du lait d'avoine, s'il vous plaît.", "오트밀크로 해 주세요."], ["Je peux payer par carte ?", "카드로 계산해도 돼요?"],
        ["C'est combien ?", "얼마예요?"], ["Gardez la monnaie.", "잔돈은 괜찮아요."],
      ],
      baseInfo: { title: "카페에서 주문하기", scene: "동네 카페 카운터에서 주문해요", keywords: [["je voudrais", "~ 주세요 (공손)"], ["à emporter", "포장"], ["sur place", "매장에서"], ["par carte", "카드로"]] },
      dialogue: [
        T("Bonjour ! Qu'est-ce que je vous sers ?", "안녕하세요! 뭘로 드릴까요?"),
        M("카페 크렘 한 잔을 주문해 보세요", "Un crème, s'il vous plaît.", "Je voudrais un crème", "Un café crème s'il vous plaît", "Un crème"),
        T("Très bien. Sur place ou à emporter ?", "네. 드시고 가세요, 가져가세요?"),
        M("테이크아웃이라고 말해 보세요", "À emporter, s'il vous plaît.", "À emporter", "C'est à emporter"),
        T("Ça fait trois euros vingt.", "3유로 20센트입니다."),
        M("카드로 계산해도 되는지 물어보세요", "Je peux payer par carte ?", "Je peux payer par carte", "Par carte c'est possible"),
        T("Bien sûr. Voilà, bonne journée !", "물론이죠. 여기 있어요, 좋은 하루 보내세요!"),
        M("고맙다고, 당신도 좋은 하루 보내라고 해 보세요", "Merci, vous aussi !", "Merci bonne journée", "Merci à vous aussi"),
      ],
      roleplay: { ai: "Un serveur sympathique dans un petit café parisien", user: "카페 손님", goal: "음료와 디저트를 주문하고 계산하기" },
      moreDialogues: [
        { title: "자리에 앉아서 주문", scene: "테라스 자리에 앉았더니 종업원이 와요", keywords: [["la terrasse", "테라스"], ["l'addition (f)", "계산서"], ["la carte", "메뉴판"]], lines: [
          T("Bonjour ! Vous avez choisi ?", "안녕하세요! 고르셨어요?"),
          M("메뉴판을 달라고 해 보세요", "La carte, s'il vous plaît.", "Je peux avoir la carte", "Vous avez la carte"),
          T("Voilà. Je reviens tout de suite.", "여기요. 곧 다시 올게요."),
          M("오렌지 주스와 크루아상을 주문해 보세요", "Un jus d'orange et un croissant, s'il vous plaît.", "Je voudrais un jus d'orange et un croissant", "Un jus d'orange et un croissant"),
          T("Et avec ceci ?", "그 밖에 더 필요하신 건요?"),
          M("그게 다라고 말해 보세요", "C'est tout, merci.", "C'est tout", "Ce sera tout merci"),
          T("…Voilà votre commande.", "…주문하신 거 나왔습니다."),
          M("계산서를 달라고 해 보세요", "L'addition, s'il vous plaît.", "L'addition s'il vous plaît", "Je peux avoir l'addition"),
        ] },
      ],
    },
    {
      id: "boulangerie", emoji: "🥖", color: "#FBEBD2", title: "빵집", desc: "바게트·크루아상 사기", level: "A1",
      phrases: [
        ["Une baguette, s'il vous plaît.", "바게트 하나 주세요."], ["Une baguette pas trop cuite.", "너무 바삭하지 않은 바게트요."],
        ["Une tradition bien cuite.", "바삭하게 구운 트라디시옹 하나요."], ["Deux croissants et un pain au chocolat.", "크루아상 두 개랑 팽 오 쇼콜라 하나요."],
        ["Vous pouvez la couper en deux ?", "반으로 잘라 주실 수 있어요?"], ["C'est tout, merci.", "그게 다예요, 고마워요."],
        ["Je n'ai pas besoin de sac.", "봉투는 필요 없어요."], ["Il vous reste des chouquettes ?", "슈케트 남았어요?"],
      ],
      baseInfo: { title: "아침 빵 사기", scene: "출근길에 동네 빵집에 들러요", keywords: [["la tradition", "전통 바게트"], ["bien cuit(e)", "잘 구운"], ["le pain au chocolat", "팽 오 쇼콜라"], ["le sac", "봉투"]] },
      dialogue: [
        T("Bonjour madame, qu'est-ce qu'il vous faut ?", "안녕하세요, 뭐 드릴까요?"),
        M("바게트 하나를 달라고 해 보세요", "Une baguette, s'il vous plaît.", "Je voudrais une baguette", "Une baguette"),
        T("Bien cuite ou pas trop cuite ?", "바삭한 걸로요, 덜 구운 걸로요?"),
        M("바삭한 걸로 달라고 해 보세요", "Bien cuite, s'il vous plaît.", "Bien cuite", "Bien cuite merci"),
        T("Et avec ceci ?", "더 필요하신 건요?"),
        M("크루아상 두 개도 달라고 해 보세요", "Deux croissants, s'il vous plaît.", "Et deux croissants", "Deux croissants aussi"),
        T("Je vous mets un sac ?", "봉투에 담아 드릴까요?"),
        M("봉투는 필요 없다고 말해 보세요", "Non merci, je n'ai pas besoin de sac.", "Non merci pas besoin de sac", "Pas de sac merci", "Non merci"),
      ],
      roleplay: { ai: "La boulangère d'une boulangerie de quartier à Paris", user: "빵집 손님", goal: "빵과 디저트를 사고 계산하기" },
      moreDialogues: [
        { title: "케이크 고르기", scene: "생일 케이크를 사러 파티스리에 왔어요", keywords: [["la part", "한 조각"], ["pour combien de personnes", "몇 인분"], ["la bougie", "초"]], lines: [
          T("Bonjour ! Je peux vous aider ?", "안녕하세요! 도와드릴까요?"),
          M("생일 케이크를 찾는다고 말해 보세요", "Je cherche un gâteau d'anniversaire.", "Je voudrais un gâteau d'anniversaire", "Je cherche un gâteau pour un anniversaire"),
          T("Pour combien de personnes ?", "몇 분이 드실 거예요?"),
          M("여섯 명이라고 말해 보세요", "Pour six personnes.", "Six personnes", "On est six"),
          T("Le fraisier est très bon. Vous voulez des bougies ?", "딸기 케이크가 아주 맛있어요. 초도 드릴까요?"),
          M("네, 초 몇 개 달라고 해 보세요", "Oui, quelques bougies, s'il vous plaît.", "Oui des bougies s'il vous plaît", "Oui merci"),
        ] },
      ],
    },
    {
      id: "restaurant", emoji: "🍽️", color: "#FFE3E3", title: "식당", desc: "자리 잡기, 주문, 계산", level: "A2",
      phrases: [
        ["Une table pour deux, s'il vous plaît.", "두 명 자리 부탁해요."], ["J'ai réservé au nom de Kim.", "김 이름으로 예약했어요."],
        ["Qu'est-ce que vous me conseillez ?", "뭘 추천하세요?"], ["Je vais prendre le menu du jour.", "오늘의 메뉴로 할게요."],
        ["La cuisson ? — À point, s'il vous plaît.", "굽기는요? — 미디엄으로요."], ["Une carafe d'eau, s'il vous plaît.", "물 한 병(수돗물) 주세요."],
        ["Je suis végétarienne.", "저는 채식주의자예요."], ["C'était délicieux !", "정말 맛있었어요!"], ["On peut payer séparément ?", "따로 계산할 수 있어요?"],
      ],
      baseInfo: { title: "저녁 식사", scene: "예약한 비스트로에 도착했어요", keywords: [["réserver", "예약하다"], ["le menu du jour", "오늘의 메뉴"], ["à point", "미디엄"], ["séparément", "따로"]] },
      dialogue: [
        T("Bonsoir ! Vous avez réservé ?", "안녕하세요! 예약하셨어요?"),
        M("김 이름으로 두 명 예약했다고 말해 보세요", "Oui, une table pour deux au nom de Kim.", "Oui au nom de Kim", "J'ai réservé au nom de Kim pour deux"),
        T("Parfait, suivez-moi. Voici la carte.", "좋아요, 따라오세요. 메뉴판 여기 있습니다."),
        M("뭘 추천하는지 물어보세요", "Qu'est-ce que vous me conseillez ?", "Qu'est-ce que vous conseillez", "Vous avez une recommandation"),
        T("Le magret de canard est excellent ce soir.", "오늘 저녁엔 오리 가슴살 요리가 훌륭해요."),
        M("그걸로 하겠다고 말해 보세요", "Je vais prendre ça.", "Je prends ça", "D'accord je vais prendre le magret", "Je vais prendre le magret de canard"),
        T("Et comme boisson ?", "음료는요?"),
        M("물 한 병(카라프)을 달라고 해 보세요", "Une carafe d'eau, s'il vous plaît.", "Une carafe d'eau", "De l'eau s'il vous plaît"),
      ],
      roleplay: { ai: "Un serveur dans un bistrot parisien", user: "식당 손님", goal: "자리에 앉아 주문하고 계산하기" },
      moreDialogues: [
        { title: "계산하기", scene: "식사를 마치고 계산하려고 해요", keywords: [["l'addition (f)", "계산서"], ["séparément", "따로"], ["le pourboire", "팁"]], lines: [
          T("Tout s'est bien passé ?", "식사는 괜찮으셨어요?"),
          M("아주 맛있었다고 말해 보세요", "Oui, c'était délicieux !", "C'était délicieux", "Oui c'était très bon"),
          M("계산서를 달라고 해 보세요", "L'addition, s'il vous plaît.", "L'addition s'il vous plaît", "On peut avoir l'addition"),
          T("Voilà. Vous payez ensemble ?", "여기요. 같이 계산하세요?"),
          M("따로 계산할 수 있는지 물어보세요", "On peut payer séparément ?", "Séparément s'il vous plaît", "On paie séparément"),
          T("Bien sûr, pas de problème.", "물론이죠, 문제없어요."),
        ] },
      ],
    },
    {
      id: "chemin", emoji: "🧭", color: "#E2ECF8", title: "길 묻기", desc: "방향과 위치 묻고 이해하기", level: "A1",
      phrases: [
        ["Excusez-moi, où est la gare ?", "실례지만, 역이 어디예요?"], ["C'est loin d'ici ?", "여기서 멀어요?"],
        ["Allez tout droit.", "곧장 가세요."], ["Tournez à gauche.", "왼쪽으로 도세요."], ["Prenez la deuxième rue à droite.", "두 번째 길에서 오른쪽으로 가세요."],
        ["C'est à cinq minutes à pied.", "걸어서 5분 거리예요."], ["C'est en face de la pharmacie.", "약국 맞은편이에요."], ["Je suis perdue.", "길을 잃었어요. (여성)"],
      ],
      baseInfo: { title: "미술관 가는 길", scene: "길에서 지나가는 사람에게 길을 물어요", keywords: [["tout droit", "곧장"], ["à gauche / à droite", "왼쪽 / 오른쪽"], ["à pied", "걸어서"], ["en face de", "~맞은편"]] },
      dialogue: [
        M("실례한다고 하고 오르세 미술관이 어디인지 물어보세요", "Excusez-moi, où est le musée d'Orsay ?", "Pardon où est le musée d'Orsay", "Excusez-moi le musée d'Orsay s'il vous plaît"),
        T("Allez tout droit, puis tournez à gauche au pont.", "곧장 가다가 다리에서 왼쪽으로 도세요."),
        M("여기서 먼지 물어보세요", "C'est loin d'ici ?", "C'est loin", "C'est loin d'ici"),
        T("Non, c'est à dix minutes à pied.", "아니요, 걸어서 10분이에요."),
        M("고맙다고 말해 보세요", "Merci beaucoup !", "Merci", "Merci beaucoup madame"),
        T("Je vous en prie. Bonne visite !", "천만에요. 즐거운 관람 되세요!"),
      ],
      roleplay: { ai: "Une passante parisienne serviable", user: "길을 묻는 관광객", goal: "목적지까지 가는 길을 묻고 이해하기" },
    },
    {
      id: "gare", emoji: "🚄", color: "#E5F3E0", title: "기차역", desc: "표 사기, 플랫폼 찾기", level: "A2",
      phrases: [
        ["Un aller simple pour Lyon, s'il vous plaît.", "리옹행 편도 한 장 주세요."], ["Un aller-retour pour Nice.", "니스 왕복 한 장이요."],
        ["Le train part de quel quai ?", "기차가 몇 번 플랫폼에서 출발해요?"], ["Il faut composter le billet ?", "표를 개찰해야 해요?"],
        ["Le train a du retard.", "기차가 연착됐어요."], ["C'est direct ?", "직행이에요?"], ["Où est la voiture 12 ?", "12호차가 어디예요?"],
      ],
      baseInfo: { title: "리옹행 표 사기", scene: "기차역 매표소에서 표를 사요", keywords: [["l'aller simple (m)", "편도"], ["l'aller-retour (m)", "왕복"], ["le quai", "플랫폼"], ["direct", "직행"]] },
      dialogue: [
        T("Bonjour, je vous écoute.", "안녕하세요, 말씀하세요."),
        M("리옹행 편도 한 장을 달라고 해 보세요", "Un aller simple pour Lyon, s'il vous plaît.", "Un aller simple pour Lyon", "Je voudrais un aller simple pour Lyon"),
        T("Pour quand ?", "언제 걸로요?"),
        M("오늘 오후라고 말해 보세요", "Pour cet après-midi.", "Cet après-midi", "Aujourd'hui après-midi"),
        T("Il y a un TGV à 14 h 30. C'est 45 euros.", "14시 30분 TGV가 있어요. 45유로입니다."),
        M("직행인지 물어보세요", "C'est direct ?", "Il est direct", "C'est un train direct"),
        T("Oui, il arrive à Lyon à 16 h 30.", "네, 리옹에 16시 30분에 도착해요."),
        M("그걸로 하겠다고 말해 보세요", "Parfait, je le prends.", "Je le prends", "D'accord je prends ce train"),
      ],
      roleplay: { ai: "Un agent SNCF au guichet de la gare de Lyon à Paris", user: "기차표를 사는 승객", goal: "표를 사고 출발 시간·플랫폼 확인하기" },
    },
    {
      id: "pharmacie", emoji: "💊", color: "#E3F1EE", title: "약국", desc: "증상 말하고 약 사기", level: "A2",
      phrases: [
        ["J'ai mal à la tête.", "머리가 아파요."], ["J'ai mal à la gorge.", "목이 아파요."], ["J'ai de la fièvre.", "열이 나요."],
        ["Je tousse beaucoup.", "기침을 많이 해요."], ["Vous avez quelque chose contre le rhume ?", "감기약 있어요?"],
        ["Il faut une ordonnance ?", "처방전이 필요해요?"], ["Combien de fois par jour ?", "하루에 몇 번이요?"],
      ],
      baseInfo: { title: "감기약 사기", scene: "목이 아파서 약국에 왔어요", keywords: [["avoir mal à", "~가 아프다"], ["la fièvre", "열"], ["l'ordonnance (f)", "처방전"], ["le comprimé", "알약"]] },
      dialogue: [
        T("Bonjour, qu'est-ce qui ne va pas ?", "안녕하세요, 어디가 불편하세요?"),
        M("목이 아프다고 말해 보세요", "J'ai mal à la gorge.", "J'ai mal à la gorge", "Ma gorge me fait mal"),
        T("Vous avez de la fièvre ?", "열도 있어요?"),
        M("조금 있다고 말해 보세요", "Oui, un peu.", "Un peu", "Oui j'ai un peu de fièvre"),
        T("Prenez ces comprimés, trois fois par jour.", "이 알약을 하루에 세 번 드세요."),
        M("처방전이 필요한지 물어보세요", "Il faut une ordonnance ?", "Il faut une ordonnance", "J'ai besoin d'une ordonnance"),
        T("Non, pas pour ça. Ça fait huit euros.", "아니요, 이건 필요 없어요. 8유로입니다."),
      ],
      roleplay: { ai: "Une pharmacienne attentive", user: "몸이 안 좋은 손님", goal: "증상을 설명하고 알맞은 약을 사기" },
    },
    {
      id: "hotel", emoji: "🏨", color: "#EEE6F7", title: "호텔", desc: "체크인과 요청하기", level: "A2",
      phrases: [
        ["J'ai une réservation au nom de Kim.", "김 이름으로 예약했어요."], ["Le petit-déjeuner est compris ?", "조식 포함이에요?"],
        ["À quelle heure est le départ ?", "체크아웃이 몇 시예요?"], ["Le wifi ne marche pas.", "와이파이가 안 돼요."],
        ["Je peux laisser mes bagages ?", "짐을 맡겨도 돼요?"], ["Il n'y a pas de serviettes.", "수건이 없어요."],
      ],
      baseInfo: { title: "체크인", scene: "니스의 작은 호텔 프런트예요", keywords: [["la réservation", "예약"], ["compris", "포함된"], ["la clé", "열쇠"], ["le départ", "체크아웃"]] },
      dialogue: [
        T("Bonsoir, bienvenue ! Je peux vous aider ?", "안녕하세요, 어서 오세요! 도와드릴까요?"),
        M("김 이름으로 예약했다고 말해 보세요", "Bonsoir, j'ai une réservation au nom de Kim.", "J'ai une réservation au nom de Kim", "J'ai réservé au nom de Kim"),
        T("Oui, une chambre double pour trois nuits.", "네, 더블룸 3박이네요."),
        M("조식이 포함인지 물어보세요", "Le petit-déjeuner est compris ?", "Le petit déjeuner est inclus", "Le petit-déjeuner est compris"),
        T("Oui, de sept heures à dix heures.", "네, 7시부터 10시까지예요."),
        M("와이파이 비밀번호를 물어보세요", "Quel est le code du wifi ?", "C'est quoi le code wifi", "Le mot de passe du wifi s'il vous plaît"),
        T("Il est sur la carte. Voici votre clé, chambre 24.", "카드에 적혀 있어요. 열쇠 여기 있습니다, 24호실이에요."),
      ],
      roleplay: { ai: "Le réceptionniste d'un petit hôtel à Nice", user: "호텔 투숙객", goal: "체크인하고 필요한 것 요청하기" },
    },
    {
      id: "marche", emoji: "🧺", color: "#EAF4DC", title: "시장", desc: "과일·채소 사기", level: "A1",
      phrases: [
        ["Un kilo de tomates, s'il vous plaît.", "토마토 1킬로 주세요."], ["Je voudrais six œufs.", "달걀 여섯 개 주세요."],
        ["C'est combien le kilo ?", "1킬로에 얼마예요?"], ["Je peux goûter ?", "맛봐도 돼요?"], ["Elles sont bien mûres ?", "잘 익었어요?"],
        ["Ça fera tout.", "그거면 돼요."], ["Vous avez de la monnaie ?", "잔돈 있으세요?"],
      ],
      baseInfo: { title: "토요일 시장", scene: "동네 장터의 과일 가게예요", keywords: [["le kilo", "킬로"], ["mûr(e)", "잘 익은"], ["goûter", "맛보다"], ["la monnaie", "잔돈"]] },
      dialogue: [
        T("Bonjour ! Qu'est-ce qui vous ferait plaisir ?", "안녕하세요! 뭘 드릴까요?"),
        M("딸기가 1킬로에 얼마인지 물어보세요", "C'est combien le kilo de fraises ?", "Les fraises c'est combien le kilo", "Combien coûtent les fraises"),
        T("Six euros le kilo. Elles sont délicieuses !", "1킬로에 6유로예요. 아주 맛있어요!"),
        M("맛봐도 되는지 물어보세요", "Je peux goûter ?", "Je peux en goûter une", "On peut goûter"),
        T("Bien sûr, tenez !", "물론이죠, 여기요!"),
        M("반 킬로 달라고 해 보세요", "Un demi-kilo, s'il vous plaît.", "Un demi-kilo", "Je vais prendre un demi-kilo"),
        T("Et avec ça ?", "그 밖에는요?"),
        M("그거면 된다고 말해 보세요", "Ça sera tout, merci.", "C'est tout merci", "Ça fera tout", "C'est tout"),
      ],
      roleplay: { ai: "Un marchand de fruits et légumes jovial sur un marché de Provence", user: "시장 손님", goal: "가격을 묻고 과일·채소 사기" },
    },
    {
      id: "musee", emoji: "🖼️", color: "#F7E8EF", title: "미술관", desc: "표 사기, 관람 정보 묻기", level: "A2", category: "art",
      phrases: [
        ["Un billet tarif étudiant, s'il vous plaît.", "학생 요금 표 한 장 주세요."], ["Le musée ferme à quelle heure ?", "미술관이 몇 시에 닫아요?"],
        ["Où est l'exposition temporaire ?", "특별전은 어디에서 해요?"], ["On peut prendre des photos ?", "사진 찍어도 돼요?"],
        ["Il y a un audioguide en coréen ?", "한국어 오디오 가이드 있어요?"], ["Cette œuvre est de qui ?", "이 작품은 누구 거예요?"],
        ["J'adore les impressionnistes.", "저는 인상파를 정말 좋아해요."],
      ],
      baseInfo: { title: "오르세 미술관", scene: "매표소에서 표를 사고 관람 정보를 물어요", keywords: [["le tarif réduit", "할인 요금"], ["l'exposition temporaire (f)", "특별전"], ["l'audioguide (m)", "오디오 가이드"], ["l'œuvre (f)", "작품"]] },
      dialogue: [
        T("Bonjour, c'est pour combien de personnes ?", "안녕하세요, 몇 분이세요?"),
        M("학생 요금으로 한 장 달라고 해 보세요", "Un billet tarif étudiant, s'il vous plaît.", "Un billet étudiant", "Une entrée tarif étudiant s'il vous plaît"),
        T("Vous avez votre carte d'étudiant ?", "학생증 있으세요?"),
        M("네, 여기 있다고 말해 보세요", "Oui, la voilà.", "Oui voilà", "Oui la voici"),
        T("Merci. Ça fait douze euros.", "감사합니다. 12유로입니다."),
        M("한국어 오디오 가이드가 있는지 물어보세요", "Il y a un audioguide en coréen ?", "Vous avez un audioguide en coréen", "Il existe un audioguide en coréen"),
        T("Oui, c'est cinq euros de plus.", "네, 5유로 추가예요."),
        M("미술관이 몇 시에 닫는지 물어보세요", "Le musée ferme à quelle heure ?", "À quelle heure ferme le musée", "Vous fermez à quelle heure"),
      ],
      roleplay: { ai: "Un agent d'accueil au musée d'Orsay", user: "미술관 관람객", goal: "표를 사고 전시·관람 정보를 묻기" },
    },
  ];

  /* 각 상황에 dialogues 배열 붙이기: [기본 대화, ...추가 대화] */
  window.SITUATIONS.forEach((s) => {
    const base = Object.assign({ title: "기본 대화", scene: s.desc, keywords: [] }, s.baseInfo, { lines: s.dialogue });
    s.dialogues = [base].concat(s.moreDialogues || []);
  });
})();
