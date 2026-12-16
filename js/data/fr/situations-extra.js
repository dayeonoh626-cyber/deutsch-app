/* 프랑스어 실생활 회화 — 추가 대화 + 새 상황 (A1~B2) */
(function () {
  const T = (de, ko) => ({ who: "them", de, ko });
  const M = (hint, model, ...alts) => ({ who: "me", hint, model, answers: [model, ...alts] });
  const D = (title, scene, keywords, lines) => ({ title, scene, keywords, lines });

  // 기존 상황에 대화 더하기
  const MORE = {
    chemin: [D("지하철역 찾기", "파리 거리에서 지하철역을 찾고 있어요", [["la station", "역"], ["tout droit", "직진"], ["à gauche", "왼쪽으로"], ["loin", "먼"]], [
      T("Bonjour, je peux vous aider ?", "안녕하세요, 도와드릴까요?"),
      M("가장 가까운 지하철역이 어디인지 물어보세요", "Où est la station de métro la plus proche ?", "Où est le métro le plus proche ?", "Il y a une station de métro près d'ici ?"),
      T("Allez tout droit, puis tournez à gauche au feu.", "쭉 가다가 신호등에서 왼쪽으로 도세요."),
      M("먼지 물어보세요", "C'est loin ?", "C'est loin d'ici ?", "C'est à combien de minutes ?"),
      T("Non, c'est à cinq minutes à pied.", "아니요, 걸어서 5분이에요."),
      M("고맙다고 하고 좋은 하루 보내라고 하세요", "Merci beaucoup, bonne journée !", "Merci, bonne journée !", "Merci beaucoup !"),
    ])],
    gare: [D("기차 지연", "리옹역 전광판에 '지연'이 떴어요. 창구에 물어보세요", [["en retard", "지연된"], ["le quai", "승강장"], ["la correspondance", "환승"], ["rembourser", "환불하다"]], [
      T("Bonjour, je vous écoute.", "안녕하세요, 말씀하세요."),
      M("마르세유행 기차가 늦는지 물어보세요", "Le train pour Marseille est en retard ?", "Le train pour Marseille a du retard ?", "Est-ce que le train pour Marseille est en retard ?"),
      T("Oui, il a quarante minutes de retard.", "네, 40분 지연이에요."),
      M("환승을 놓칠 것 같다고 말해 보세요", "Je vais rater ma correspondance.", "Je vais manquer ma correspondance", "Je risque de rater ma correspondance"),
      T("Pas de problème, vous pouvez prendre le train suivant avec le même billet.", "괜찮아요, 같은 표로 다음 기차를 타실 수 있어요."),
      M("어느 승강장인지 물어보세요", "C'est quel quai ?", "Quel quai, s'il vous plaît ?", "Il part de quel quai ?"),
      T("Quai numéro sept.", "7번 승강장이에요."),
    ])],
    pharmacie: [D("두통약 사기", "머리가 아파서 약국에 들어갔어요", [["mal à la tête", "두통"], ["un comprimé", "알약"], ["fois par jour", "하루에 ~번"], ["une ordonnance", "처방전"]], [
      T("Bonjour, qu'est-ce qu'il vous faut ?", "안녕하세요, 뭐가 필요하세요?"),
      M("머리가 아프다고 말해 보세요", "J'ai mal à la tête.", "J'ai mal à la tête depuis ce matin", "J'ai un mal de tête"),
      T("Depuis quand ?", "언제부터요?"),
      M("어제부터라고 말해 보세요", "Depuis hier.", "Depuis hier soir", "Ça a commencé hier"),
      T("Je vous conseille du paracétamol. Un comprimé trois fois par jour.", "파라세타몰을 권해 드려요. 하루 세 번 한 알씩이요."),
      M("처방전이 필요한지 물어보세요", "Il faut une ordonnance ?", "J'ai besoin d'une ordonnance ?", "C'est sans ordonnance ?"),
      T("Non, c'est sans ordonnance. Ça fait quatre euros.", "아니요, 처방전 없이 돼요. 4유로입니다."),
    ])],
    hotel: [D("방에 문제가 있어요", "호텔 방 에어컨이 안 돼요. 프런트에 전화해요", [["la climatisation", "에어컨"], ["ne marche pas", "작동하지 않다"], ["changer de chambre", "방을 바꾸다"], ["tout de suite", "바로"]], [
      T("Réception, bonsoir.", "프런트입니다, 안녕하세요."),
      M("312호인데 에어컨이 안 된다고 말해 보세요", "Bonsoir, c'est la chambre 312. La climatisation ne marche pas.", "Chambre 312, la clim ne marche pas", "La climatisation de la chambre 312 ne fonctionne pas"),
      T("Je suis désolé. J'envoie quelqu'un tout de suite.", "죄송합니다. 바로 사람을 보낼게요."),
      M("방을 바꿀 수 있는지 물어보세요", "Est-ce que je peux changer de chambre ?", "Je peux changer de chambre ?", "C'est possible de changer de chambre ?"),
      T("Bien sûr, nous avons une chambre libre au cinquième étage.", "물론이죠, 6층(프랑스식 5층)에 빈방이 있어요."),
      M("완벽하다고, 고맙다고 하세요", "Parfait, merci beaucoup.", "Parfait, merci", "Super, merci beaucoup"),
    ])],
    marche: [D("과일 가게에서 흥정", "토요일 아침 장터, 딸기가 맛있어 보여요", [["une barquette", "한 팩"], ["le kilo", "킬로당"], ["mûr", "잘 익은"], ["goûter", "맛보다"]], [
      T("Bonjour ! Elles sont belles, mes fraises, hein ?", "안녕하세요! 우리 딸기 예쁘죠?"),
      M("한 팩에 얼마인지 물어보세요", "C'est combien, la barquette ?", "Combien coûte la barquette ?", "La barquette, c'est combien ?"),
      T("Quatre euros, ou deux barquettes pour sept euros.", "한 팩에 4유로, 두 팩이면 7유로예요."),
      M("맛봐도 되는지 물어보세요", "Je peux goûter ?", "Est-ce que je peux goûter ?", "On peut goûter ?"),
      T("Allez-y ! Elles sont bien mûres.", "드셔 보세요! 아주 잘 익었어요."),
      M("두 팩 달라고 하세요", "Je vais prendre deux barquettes.", "Deux barquettes, s'il vous plaît", "J'en prends deux"),
      T("Voilà ! Sept euros, s'il vous plaît.", "여기요! 7유로입니다."),
    ])],
    musee: [D("작품에 대해 묻기", "오르세 미술관 안내원에게 그림에 대해 물어봐요", [["le tableau", "그림"], ["peint", "그린"], ["le siècle", "세기"], ["l'audioguide", "오디오 가이드"]], [
      T("Bonjour, vous avez une question ?", "안녕하세요, 질문 있으세요?"),
      M("이 그림은 누가 그렸는지 물어보세요", "Qui a peint ce tableau ?", "C'est de qui, ce tableau ?", "Qui est le peintre de ce tableau ?"),
      T("C'est Van Gogh, en 1889.", "반 고흐예요, 1889년에 그렸어요."),
      M("오디오 가이드가 한국어로 있는지 물어보세요", "Il y a un audioguide en coréen ?", "Vous avez un audioguide en coréen ?", "L'audioguide existe en coréen ?"),
      T("Oui, à l'entrée, pour cinq euros.", "네, 입구에서 5유로예요."),
      M("사진을 찍어도 되는지 물어보세요", "On peut prendre des photos ?", "Je peux prendre une photo ?", "Les photos sont autorisées ?"),
      T("Oui, mais sans flash.", "네, 하지만 플래시는 안 돼요."),
    ])],
    intro: [D("파티에서 친구 사귀기", "친구 생일 파티에서 처음 보는 사람이 말을 걸어요", [["d'où", "어디서"], ["depuis", "~부터"], ["travailler", "일하다"], ["sympa", "좋은, 친절한"]], [
      T("Salut ! Moi, c'est Léa. Et toi ?", "안녕! 난 레아야. 넌?"),
      M("이름을 말하고 반갑다고 하세요", "Moi, c'est Minji. Enchantée !", "Je m'appelle Minji, enchantée", "Moi c'est Minji, ravie"),
      T("Tu viens d'où ?", "어디서 왔어?"),
      M("한국 서울에서 왔다고 말해 보세요", "Je viens de Séoul, en Corée.", "Je viens de Corée, de Séoul", "Je suis de Séoul"),
      T("Trop bien ! Tu es à Paris depuis quand ?", "대박! 파리엔 온 지 얼마나 됐어?"),
      M("6개월 전부터라고 말해 보세요", "Depuis six mois.", "Je suis là depuis six mois", "Ça fait six mois"),
      T("Et tu fais quoi dans la vie ?", "그럼 무슨 일 해?"),
      M("디자이너로 일한다고 말해 보세요", "Je travaille comme designer.", "Je suis designer", "Je bosse comme designer"),
    ])],
  };

  const NEW = [
    {
      id: "logement", emoji: "🏠", color: "#FDEBD9", title: "집 구하기", desc: "집 보러 가기, 월세·보증금 묻기", level: "A2",
      phrases: [
        ["Le loyer est de combien ?", "월세가 얼마예요?"], ["Les charges sont comprises ?", "관리비 포함인가요?"], ["Il faut payer une caution ?", "보증금을 내야 하나요?"],
        ["L'appartement est meublé ?", "가구가 딸려 있나요?"], ["Je peux visiter quand ?", "언제 보러 갈 수 있어요?"], ["C'est à quel étage ?", "몇 층이에요?"],
        ["Il y a un ascenseur ?", "엘리베이터 있어요?"], ["Le quartier est calme ?", "동네가 조용한가요?"], ["Je peux emménager le premier mars ?", "3월 1일에 입주할 수 있나요?"], ["Il faut un garant ?", "보증인이 필요한가요?"],
      ],
      dialogues: [
        D("집 보러 가기", "파리 11구의 작은 원룸을 보러 왔어요", [["le loyer", "월세"], ["les charges", "관리비"], ["meublé", "가구 딸린"], ["la caution", "보증금"]], [
          T("Bonjour ! Voilà le studio. Il fait vingt-cinq mètres carrés.", "안녕하세요! 여기가 원룸이에요. 25제곱미터예요."),
          M("월세가 얼마인지 물어보세요", "Le loyer est de combien ?", "C'est combien, le loyer ?", "Combien coûte le loyer ?"),
          T("Neuf cents euros par mois.", "한 달에 900유로예요."),
          M("관리비 포함인지 물어보세요", "Les charges sont comprises ?", "C'est charges comprises ?", "Les charges sont incluses ?"),
          T("Oui, sauf l'électricité.", "네, 전기만 빼고요."),
          M("가구가 딸려 있는지 물어보세요", "L'appartement est meublé ?", "C'est meublé ?", "Il est meublé ?"),
          T("Oui, il y a un lit, une table et une petite cuisine équipée.", "네, 침대, 테이블, 작은 주방이 있어요."),
          M("보증금이 얼마인지 물어보세요", "Et la caution, c'est combien ?", "La caution est de combien ?", "Il faut combien de caution ?"),
          T("Un mois de loyer.", "월세 한 달 치예요."),
        ]),
        D("집주인에게 고장 알리기", "샤워기에서 뜨거운 물이 안 나와요. 집주인에게 전화해요", [["l'eau chaude", "온수"], ["le chauffe-eau", "온수기"], ["un plombier", "배관공"], ["demain", "내일"]], [
          T("Allô, oui ?", "여보세요?"),
          M("세입자인데 뜨거운 물이 안 나온다고 말해 보세요", "Bonjour, c'est votre locataire. Il n'y a plus d'eau chaude.", "Bonjour, je n'ai plus d'eau chaude", "Il n'y a pas d'eau chaude"),
          T("Ah zut. C'est sûrement le chauffe-eau.", "아이고. 아마 온수기 문제일 거예요."),
          M("언제 고쳐 줄 수 있는지 물어보세요", "Vous pouvez le réparer quand ?", "Quand est-ce que vous pouvez le réparer ?", "Ça peut être réparé quand ?"),
          T("J'appelle un plombier. Il peut passer demain matin ?", "배관공을 부를게요. 내일 아침에 들러도 될까요?"),
          M("내일 아침 괜찮다고, 9시 이후로 부탁한다고 하세요", "Oui, demain matin, mais après neuf heures, s'il vous plaît.", "Oui, demain après neuf heures", "D'accord, après 9 heures"),
        ]),
      ],
      roleplay: { ai: "propriétaire d'un petit studio à Paris, sympathique mais pressé", user: "집을 구하는 사람", goal: "월세·관리비·입주일을 묻고 보러 갈 약속 잡기" },
    },
    {
      id: "medecin", emoji: "🩺", color: "#E3F1FB", title: "병원", desc: "증상 말하기, 예약하기", level: "A2",
      phrases: [
        ["Je voudrais prendre rendez-vous.", "예약하고 싶어요."], ["J'ai de la fièvre.", "열이 있어요."], ["J'ai mal à la gorge.", "목이 아파요."],
        ["Je tousse beaucoup.", "기침을 많이 해요."], ["Je suis allergique à la pénicilline.", "페니실린 알레르기가 있어요."], ["Depuis trois jours.", "3일 전부터요."],
        ["C'est grave ?", "심각한가요?"], ["Je dois prendre ça combien de fois ?", "이걸 몇 번 먹어야 하나요?"], ["J'ai besoin d'un arrêt de travail.", "병가 확인서가 필요해요."], ["Je me sens mieux.", "좀 나아졌어요."],
      ],
      dialogues: [
        D("전화 예약", "감기가 심해서 동네 병원에 전화해요", [["un rendez-vous", "예약"], ["disponible", "가능한"], ["cet après-midi", "오늘 오후"], ["le nom", "이름"]], [
          T("Cabinet du docteur Martin, bonjour.", "마르탱 선생님 진료실입니다."),
          M("예약하고 싶다고 말해 보세요", "Bonjour, je voudrais prendre rendez-vous.", "Je voudrais un rendez-vous", "Je voudrais prendre un rendez-vous, s'il vous plaît"),
          T("C'est pour quoi ?", "어떤 일로요?"),
          M("열이 있고 목이 아프다고 하세요", "J'ai de la fièvre et mal à la gorge.", "J'ai de la fièvre et j'ai mal à la gorge", "J'ai mal à la gorge et de la fièvre"),
          T("Je peux vous proposer cet après-midi à seize heures.", "오늘 오후 4시에 자리가 있어요."),
          M("좋다고 하세요", "C'est parfait, merci.", "Parfait", "D'accord, merci"),
          T("Votre nom, s'il vous plaît ?", "성함이요?"),
          M("이름을 말하고 철자를 알려 주세요", "Kim, K-I-M.", "Je m'appelle Kim, K-I-M", "Kim. K, I, M"),
        ]),
        D("진료실에서", "의사 선생님이 증상을 물어봐요", [["depuis", "~부터"], ["tousser", "기침하다"], ["allergique", "알레르기 있는"], ["le repos", "휴식"]], [
          T("Alors, qu'est-ce qui ne va pas ?", "자, 어디가 불편하세요?"),
          M("3일 전부터 기침을 많이 한다고 하세요", "Je tousse beaucoup depuis trois jours.", "Depuis trois jours, je tousse beaucoup", "Je tousse depuis trois jours"),
          T("Vous avez des allergies ?", "알레르기 있으세요?"),
          M("페니실린 알레르기가 있다고 하세요", "Oui, je suis allergique à la pénicilline.", "Je suis allergique à la pénicilline", "Oui, à la pénicilline"),
          T("D'accord. C'est une bronchite. Je vous prescris un sirop et du repos.", "알겠어요. 기관지염이에요. 시럽 처방해 드릴 테니 푹 쉬세요."),
          M("심각한지 물어보세요", "C'est grave ?", "Est-ce que c'est grave ?", "C'est sérieux ?"),
          T("Non, ne vous inquiétez pas. Ça ira mieux dans une semaine.", "아니요, 걱정 마세요. 일주일이면 나아요."),
        ]),
      ],
      roleplay: { ai: "médecin généraliste à Lyon, calme et rassurant", user: "감기에 걸린 환자", goal: "증상을 설명하고 약 먹는 법을 묻기" },
    },
    {
      id: "invitation", emoji: "🥂", color: "#FBE7EF", title: "초대와 약속", desc: "약속 잡기, 초대 수락·거절하기", level: "A2",
      phrases: [
        ["Tu es libre samedi ?", "토요일에 시간 돼?"], ["Ça te dit d'aller boire un verre ?", "한잔하러 갈래?"], ["Avec plaisir !", "좋아!"],
        ["Désolé, je ne peux pas.", "미안, 못 가."], ["On se retrouve où ?", "어디서 만날까?"], ["À quelle heure ?", "몇 시에?"],
        ["J'apporte quelque chose ?", "뭐 가져갈까?"], ["Je serai un peu en retard.", "조금 늦을 것 같아."], ["Une autre fois, peut-être.", "다음에 하자."], ["À tout à l'heure !", "이따 봐!"],
      ],
      dialogues: [
        D("한잔 약속", "동료 토마가 금요일 저녁에 한잔하자고 해요", [["libre", "시간 되는"], ["boire un verre", "한잔하다"], ["se retrouver", "만나다"], ["vers", "~쯤"]], [
          T("Tu es libre vendredi soir ?", "금요일 저녁에 시간 돼?"),
          M("응, 왜냐고 물어보세요", "Oui, pourquoi ?", "Oui, je suis libre. Pourquoi ?", "Oui, pourquoi ?"),
          T("Ça te dit d'aller boire un verre au canal Saint-Martin ?", "생마르탱 운하에 한잔하러 갈래?"),
          M("좋다고 하고 몇 시인지 물어보세요", "Avec plaisir ! À quelle heure ?", "Oui, avec plaisir ! À quelle heure ?", "Super ! On se voit à quelle heure ?"),
          T("Vers dix-neuf heures ?", "7시쯤?"),
          M("어디서 만날지 물어보세요", "On se retrouve où ?", "On se retrouve où exactement ?", "On se voit où ?"),
          T("Devant la station République.", "레퓌블리크역 앞에서."),
          M("좋다고, 금요일에 보자고 하세요", "Parfait, à vendredi !", "Ça marche, à vendredi !", "D'accord, à vendredi"),
        ]),
        D("저녁 초대 거절하기", "이웃이 저녁 식사에 초대했는데 그날은 일이 있어요", [["dîner", "저녁 먹다"], ["malheureusement", "아쉽게도"], ["une autre fois", "다음에"], ["gentil", "친절한"]], [
          T("On fait un dîner samedi, tu veux venir ?", "토요일에 저녁 모임 하는데 올래?"),
          M("친절하다고 말하고 아쉽게도 못 간다고 하세요", "C'est gentil, mais malheureusement je ne peux pas.", "C'est très gentil, mais je ne peux pas", "Merci, mais malheureusement je ne suis pas libre"),
          T("Oh, dommage ! Tu as quelque chose ?", "아, 아쉽다! 무슨 일 있어?"),
          M("친구 결혼식이 있다고 하세요", "Oui, j'ai le mariage d'une amie.", "J'ai le mariage d'un ami", "Je vais au mariage d'une amie"),
          T("Ah, bien sûr ! Une autre fois, alors.", "아, 그럼 가야지! 다음에 하자."),
          M("꼭 다음에 하자고 하세요", "Oui, avec plaisir, une autre fois !", "Oui, une autre fois, avec plaisir", "D'accord, la prochaine fois !"),
        ]),
      ],
      roleplay: { ai: "collègue parisien sympa qui propose une sortie", user: "약속을 잡는 사람", goal: "날짜·시간·장소를 정하기" },
    },
    {
      id: "entretien", emoji: "💼", color: "#E8E4FB", title: "면접", desc: "자기소개, 경력, 장단점 말하기", level: "B1",
      phrases: [
        ["Pourriez-vous vous présenter ?", "자기소개를 해 주시겠어요?"], ["J'ai trois ans d'expérience dans le marketing.", "마케팅 경력이 3년 있습니다."], ["Pourquoi voulez-vous travailler chez nous ?", "왜 저희 회사에서 일하고 싶으세요?"],
        ["Mon point fort, c'est le travail en équipe.", "제 강점은 팀워크예요."], ["Je suis parfois trop perfectionniste.", "가끔 완벽주의가 지나칠 때가 있어요."], ["Je suis disponible à partir du mois prochain.", "다음 달부터 가능합니다."],
        ["Quelles sont les missions du poste ?", "이 직무의 업무는 무엇인가요?"], ["Le télétravail est possible ?", "재택근무가 가능한가요?"], ["J'ai un préavis d'un mois.", "퇴사 통보 기간이 한 달이에요."], ["Merci de m'avoir reçu.", "시간 내 주셔서 감사합니다."],
      ],
      dialogues: [
        D("파리 스타트업 면접", "인사 담당자와 마주 앉았어요. 침착하게 경력과 동기를 말해 보세요", [["l'expérience", "경력"], ["le point fort", "강점"], ["disponible", "가능한"], ["le télétravail", "재택근무"]], [
          T("Bonjour, asseyez-vous. Pourriez-vous vous présenter ?", "안녕하세요, 앉으세요. 자기소개 부탁드려요."),
          M("이름과 웹 개발자라는 걸 말해 보세요", "Je m'appelle Minji Kim, je suis développeuse web.", "Je suis Minji Kim, développeuse web", "Minji Kim, je suis développeuse web"),
          T("Combien d'années d'expérience avez-vous ?", "경력이 몇 년이에요?"),
          M("스타트업에서 3년 일했다고 하세요", "J'ai travaillé trois ans dans une start-up.", "J'ai trois ans d'expérience dans une start-up", "Trois ans, dans une start-up"),
          T("Pourquoi voulez-vous nous rejoindre ?", "왜 저희와 함께하고 싶으세요?"),
          M("국제적인 팀에서 새로운 걸 배우고 싶다고 하세요", "Je voudrais apprendre de nouvelles choses dans une équipe internationale.", "J'aimerais apprendre dans une équipe internationale", "Je veux travailler dans une équipe internationale et apprendre"),
          T("Quel est votre point faible ?", "약점이 뭐예요?"),
          M("가끔 완벽주의가 지나치다고 하세요", "Je suis parfois trop perfectionniste.", "Parfois, je suis trop perfectionniste", "Je suis un peu trop perfectionniste"),
          T("Très bien. Vous avez des questions ?", "좋아요. 질문 있으세요?"),
          M("재택근무가 가능한지 물어보세요", "Le télétravail est possible ?", "Est-ce que le télétravail est possible ?", "On peut faire du télétravail ?"),
          T("Oui, deux jours par semaine.", "네, 일주일에 이틀이요."),
        ]),
        D("면접 결과 전화", "일주일 뒤 회사에서 전화가 왔어요", [["le poste", "자리"], ["le salaire", "급여"], ["commencer", "시작하다"], ["le contrat", "계약"]], [
          T("Bonjour, ici Claire de chez Nova. J'ai une bonne nouvelle : le poste est pour vous !", "안녕하세요, 노바의 클레르예요. 좋은 소식이에요, 합격하셨어요!"),
          M("정말 기쁘다고 하세요", "C'est super, je suis vraiment contente !", "Génial, je suis très contente !", "Super nouvelle, merci !"),
          T("Vous pouvez commencer le premier avril ?", "4월 1일부터 시작하실 수 있어요?"),
          M("퇴사 통보 기간이 한 달이라 가능하다고 하세요", "Oui, j'ai un préavis d'un mois, donc c'est possible.", "Oui, c'est possible, j'ai un mois de préavis", "Oui, avec mon préavis d'un mois, ça marche"),
          T("Parfait. Je vous envoie le contrat par mail.", "좋아요. 계약서를 메일로 보낼게요."),
          M("급여도 계약서에 있는지 물어보세요", "Le salaire est indiqué dans le contrat ?", "Le salaire est dans le contrat ?", "Est-ce que le salaire est précisé dans le contrat ?"),
          T("Oui, tout y est. Bienvenue chez nous !", "네, 다 들어 있어요. 환영해요!"),
        ]),
      ],
      roleplay: { ai: "responsable RH d'une start-up parisienne, poli mais exigeant", user: "면접을 보는 지원자", goal: "경력·동기·강점과 약점을 말하고 근무 조건 하나 묻기" },
    },
    {
      id: "reclamation", emoji: "📦", color: "#FFF1D6", title: "교환·환불", desc: "고장 난 물건 교환, 환불 요청하기", level: "B1",
      phrases: [
        ["Je voudrais échanger cet article.", "이 물건을 교환하고 싶어요."], ["Il ne fonctionne pas.", "작동하지 않아요."], ["J'ai le ticket de caisse.", "영수증 있어요."],
        ["Je voudrais être remboursé.", "환불받고 싶어요."], ["Je l'ai acheté la semaine dernière.", "지난주에 샀어요."], ["Ce n'est pas la bonne taille.", "사이즈가 안 맞아요."],
        ["Il est encore sous garantie ?", "아직 보증 기간인가요?"], ["Je peux parler au responsable ?", "책임자와 이야기할 수 있을까요?"], ["Un avoir, ça ne m'arrange pas.", "적립금은 곤란해요."], ["Le colis n'est jamais arrivé.", "택배가 안 왔어요."],
      ],
      dialogues: [
        D("고장 난 이어폰", "산 지 일주일 된 이어폰 한쪽이 안 들려요", [["échanger", "교환하다"], ["le ticket", "영수증"], ["rembourser", "환불하다"], ["la garantie", "보증"]], [
          T("Bonjour, je peux vous aider ?", "안녕하세요, 도와드릴까요?"),
          M("이 이어폰을 지난주에 샀는데 한쪽이 안 된다고 하세요", "J'ai acheté ces écouteurs la semaine dernière, mais un côté ne marche pas.", "Ces écouteurs ne marchent pas d'un côté", "J'ai acheté ces écouteurs la semaine dernière et un côté ne fonctionne pas"),
          T("Vous avez le ticket de caisse ?", "영수증 있으세요?"),
          M("네, 여기 있다고 하세요", "Oui, le voilà.", "Oui, voilà le ticket", "Oui, tenez"),
          T("Je peux vous proposer un échange ou un avoir.", "교환이나 적립금으로 해 드릴 수 있어요."),
          M("적립금은 곤란하다고, 환불받고 싶다고 하세요", "Un avoir, ça ne m'arrange pas. Je préfère être remboursée.", "Je préfère un remboursement", "Je voudrais plutôt être remboursée"),
          T("D'accord, c'est possible. Sur votre carte ?", "네, 가능해요. 카드로 해 드릴까요?"),
          M("네, 카드로 해 달라고 하세요", "Oui, sur ma carte, s'il vous plaît.", "Oui, sur la carte", "Sur ma carte, merci"),
        ]),
        D("택배가 안 왔어요", "온라인으로 주문한 택배가 '배송 완료'인데 없어요. 고객센터에 전화해요", [["le colis", "택배"], ["livré", "배송된"], ["une enquête", "조사"], ["renvoyer", "다시 보내다"]], [
          T("Service client, bonjour. Que puis-je faire pour vous ?", "고객센터입니다. 무엇을 도와드릴까요?"),
          M("택배가 배송 완료로 나오는데 받지 못했다고 하세요", "Mon colis est indiqué comme livré, mais je ne l'ai pas reçu.", "Le colis est marqué livré mais je ne l'ai jamais reçu", "Je n'ai pas reçu mon colis, mais il est indiqué livré"),
          T("Je suis désolée. Vous avez vérifié chez vos voisins ?", "죄송합니다. 이웃집에 확인해 보셨어요?"),
          M("네, 확인했는데 없었다고 하세요", "Oui, j'ai vérifié, il n'est pas là.", "Oui, j'ai demandé, personne ne l'a", "Oui, ils ne l'ont pas"),
          T("Je lance une enquête. Ça prend quarante-huit heures.", "조사를 시작할게요. 48시간 걸려요."),
          M("다시 보내 줄 수 있는지 물어보세요", "Vous pouvez me le renvoyer ?", "Est-ce que vous pouvez le renvoyer ?", "C'est possible de le renvoyer ?"),
          T("Oui, si l'enquête ne donne rien, on vous le renvoie gratuitement.", "네, 조사 결과가 없으면 무료로 다시 보내 드려요."),
        ]),
      ],
      roleplay: { ai: "vendeur dans un magasin d'électronique à Lille, un peu têtu au début", user: "교환·환불을 원하는 손님", goal: "문제를 설명하고 환불이나 교환을 받아 내기" },
    },
    {
      id: "banque", emoji: "🏦", color: "#E5F0EA", title: "은행·관공서", desc: "계좌 열기, 서류 준비하기", level: "B1",
      phrases: [
        ["Je voudrais ouvrir un compte.", "계좌를 열고 싶어요."], ["Quels documents faut-il ?", "어떤 서류가 필요해요?"], ["Un justificatif de domicile.", "거주 증명서요."],
        ["Ma carte a été bloquée.", "카드가 정지됐어요."], ["J'ai perdu ma carte bancaire.", "은행 카드를 잃어버렸어요."], ["Je voudrais faire opposition.", "카드 정지 신청을 하고 싶어요."],
        ["Il y a des frais ?", "수수료가 있어요?"], ["Mon titre de séjour expire bientôt.", "체류증이 곧 만료돼요."], ["Je dois prendre rendez-vous en ligne ?", "온라인으로 예약해야 하나요?"], ["Je n'ai pas compris, vous pouvez répéter ?", "이해 못 했어요, 다시 말씀해 주시겠어요?"],
      ],
      dialogues: [
        D("계좌 개설", "파리 은행 창구에서 계좌를 열어요", [["un compte", "계좌"], ["un justificatif", "증명서"], ["les frais", "수수료"], ["la carte bancaire", "은행 카드"]], [
          T("Bonjour, c'est pour quoi ?", "안녕하세요, 어떤 일로 오셨어요?"),
          M("계좌를 열고 싶다고 하세요", "Bonjour, je voudrais ouvrir un compte.", "Je voudrais ouvrir un compte bancaire", "J'aimerais ouvrir un compte"),
          T("Vous avez une pièce d'identité et un justificatif de domicile ?", "신분증과 거주 증명서 있으세요?"),
          M("여권은 있는데 거주 증명서는 뭐가 되는지 물어보세요", "J'ai mon passeport. Qu'est-ce qui compte comme justificatif de domicile ?", "J'ai mon passeport, mais quel justificatif de domicile faut-il ?", "Voilà mon passeport. C'est quoi, un justificatif de domicile ?"),
          T("Une facture d'électricité ou votre bail, par exemple.", "예를 들어 전기 요금 고지서나 임대 계약서요."),
          M("임대 계약서가 있다고 하세요", "J'ai mon bail, le voilà.", "Voilà mon bail", "J'ai le bail"),
          T("Parfait. Il y a deux euros de frais par mois pour la carte.", "좋아요. 카드 수수료가 한 달에 2유로예요."),
          M("카드는 언제 받을 수 있는지 물어보세요", "Je vais recevoir la carte quand ?", "Quand est-ce que je reçois la carte ?", "La carte arrive quand ?"),
          T("Dans une semaine, par la poste.", "일주일 안에 우편으로요."),
        ]),
        D("카드 분실", "지갑을 잃어버렸어요. 은행에 전화해 카드를 막아요", [["perdre", "잃어버리다"], ["faire opposition", "정지 신청하다"], ["une nouvelle carte", "새 카드"], ["vérifier", "확인하다"]], [
          T("Banque Populaire, bonjour.", "방크 포퓔레르입니다."),
          M("카드를 잃어버려서 정지 신청하고 싶다고 하세요", "J'ai perdu ma carte bancaire, je voudrais faire opposition.", "J'ai perdu ma carte, je veux faire opposition", "Je voudrais faire opposition, j'ai perdu ma carte"),
          T("Je comprends. Votre nom et votre date de naissance ?", "알겠습니다. 성함과 생년월일이요?"),
          M("이름과 생년월일(1995년 3월 12일)을 말하세요", "Minji Kim, le douze mars mille neuf cent quatre-vingt-quinze.", "Minji Kim, née le 12 mars 1995", "Kim Minji, 12 mars 1995"),
          T("C'est fait, la carte est bloquée.", "처리됐어요, 카드가 정지됐습니다."),
          M("새 카드를 받을 수 있는지 물어보세요", "Je peux recevoir une nouvelle carte ?", "Vous pouvez m'envoyer une nouvelle carte ?", "Comment j'obtiens une nouvelle carte ?"),
          T("Oui, elle arrivera sous cinq jours.", "네, 5일 안에 도착해요."),
        ]),
      ],
      roleplay: { ai: "conseiller bancaire à Paris, très formel", user: "계좌를 열려는 외국인", goal: "필요한 서류와 수수료를 알아내기" },
    },
    {
      id: "debat", emoji: "🗣️", color: "#ECEAF4", title: "의견 나누기", desc: "찬반 말하기, 정중하게 반대하기", level: "B2",
      phrases: [
        ["À mon avis, …", "내 생각에는…"], ["Je suis tout à fait d'accord.", "전적으로 동의해."], ["Je ne suis pas sûr que ce soit une bonne idée.", "좋은 생각인지 잘 모르겠어."],
        ["Certes, mais…", "물론 그렇지만…"], ["D'un côté… de l'autre…", "한편으로는… 다른 한편으로는…"], ["Ça dépend du point de vue.", "관점에 따라 달라."],
        ["Je vois ce que tu veux dire.", "무슨 말인지 알겠어."], ["Il faut nuancer.", "좀 더 섬세하게 봐야 해."], ["Je ne partage pas ton avis.", "네 의견에 동의하지 않아."], ["Tu n'as pas tort.", "네 말도 일리가 있어."],
      ],
      dialogues: [
        D("재택근무, 좋을까?", "친구 쥘리앙과 재택근무에 대해 이야기해요", [["le télétravail", "재택근무"], ["à mon avis", "내 생각에"], ["certes", "물론"], ["l'équilibre", "균형"]], [
          T("Franchement, le télétravail, c'est l'avenir. Tu ne trouves pas ?", "솔직히 재택근무가 미래야. 그렇게 생각 안 해?"),
          M("한편으로는 시간 절약이 된다고 말해 보세요", "D'un côté, on gagne beaucoup de temps.", "D'un côté, ça fait gagner du temps", "D'un côté, on gagne du temps dans les transports"),
          T("Exactement ! Plus de métro bondé.", "그렇지! 꽉 찬 지하철도 없고."),
          M("다른 한편으로는 동료들과 덜 교류한다고 하세요", "De l'autre, on voit moins ses collègues.", "Mais de l'autre côté, on voit moins les collègues", "De l'autre, on a moins de contacts avec les collègues"),
          T("Certes, mais on peut organiser des réunions.", "물론 그렇지만 회의를 잡으면 되잖아."),
          M("무슨 말인지 알겠지만 균형이 중요하다고 하세요", "Je vois ce que tu veux dire, mais à mon avis, il faut trouver un équilibre.", "Je comprends, mais il faut un équilibre", "Je vois, mais à mon avis l'équilibre est important"),
          T("Deux jours à la maison, trois au bureau ?", "집에서 이틀, 사무실에서 사흘?"),
          M("그거 좋은 타협이라고 하세요", "Ça me semble un bon compromis.", "C'est un bon compromis", "Oui, c'est un bon compromis"),
        ]),
        D("관광객이 너무 많아", "파리 관광객 문제에 대해 이웃과 이야기해요", [["le tourisme", "관광"], ["nuancer", "섬세하게 보다"], ["l'économie", "경제"], ["les loyers", "월세"]], [
          T("Il y a beaucoup trop de touristes à Paris, non ?", "파리에 관광객이 너무 많지 않아?"),
          M("좀 더 섬세하게 봐야 한다고 하세요", "Il faut nuancer.", "Je pense qu'il faut nuancer", "C'est à nuancer"),
          T("Pourquoi ?", "왜?"),
          M("관광이 경제에 중요하다고 하세요", "Le tourisme est important pour l'économie.", "Le tourisme, c'est important pour l'économie", "Le tourisme aide beaucoup l'économie"),
          T("Oui, mais les loyers augmentent à cause des locations touristiques.", "응, 근데 관광 숙소 때문에 월세가 오르잖아."),
          M("네 말도 일리가 있다고, 규제가 필요하다고 하세요", "Tu n'as pas tort. Il faudrait plus de règles.", "Tu n'as pas tort, il faut des règles", "C'est vrai, il faudrait réguler"),
        ]),
      ],
      roleplay: { ai: "ami français qui adore débattre, un peu provocateur", user: "토론하는 친구", goal: "찬반 근거를 들고 정중하게 반대 의견 말하기" },
    },
  ];

  const S = window.SITUATIONS || [];
  S.forEach((s) => { if (MORE[s.id]) s.dialogues = s.dialogues.concat(MORE[s.id]); });
  window.SITUATIONS = S.concat(NEW);
})();
