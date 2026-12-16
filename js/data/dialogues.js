/* 상황별 대화 모음
   DIALOGUES[상황id] = { base: { title, scene, keywords }, more: [ { title, scene, keywords, lines } ] }
   base 는 situations*.js 의 dialogue 에 제목·핵심 단어를 붙여 주는 정보예요.
   T(독일어, 한국어) = 상대방 대사 · M(힌트, 모범답안, ...다른 정답) = 내 차례 */
(function () {
  const T = (de, ko) => ({ who: "them", de, ko });
  const M = (hint, model, ...alts) => ({ who: "me", hint, model, answers: [model, ...alts] });

  window.DIALOGUES = {
    /* ───────────── 생활 ───────────── */
    intro: {
      base: { title: "처음 만난 친구", scene: "어학원 첫날, 옆자리 친구와 인사해요", keywords: [["heißen", "이름이 ~이다"], ["kommen aus", "~에서 오다"], ["lernen", "배우다"], ["Freut mich", "반가워요"]] },
      more: [
        { title: "수업 첫날 자기소개", scene: "선생님이 반 친구들 앞에서 자기소개를 시켜요", keywords: [["alt", "나이가 ~인"], ["wohnen", "살다"], ["das Hobby", "취미"], ["seit", "~전부터"]], lines: [
          T("Herzlich willkommen im Kurs! Stell dich bitte kurz vor.", "수업에 온 걸 환영해요! 간단히 자기소개 해 줄래요?"),
          M("이름과 나이를 말해 보세요 (예: Mina, 24살)", "Ich heiße Mina und bin 24 Jahre alt.", "Ich bin Mina und ich bin 24 Jahre alt", "Mein Name ist Mina und ich bin 24"),
          T("Schön! Wo wohnst du jetzt?", "좋아요! 지금 어디 살아요?"),
          M("베를린에 산다고 말해 보세요", "Ich wohne in Berlin.", "Ich wohne jetzt in Berlin"),
          T("Und seit wann bist du in Deutschland?", "독일에는 언제부터 있었어요?"),
          M("두 달 전부터라고 말해 보세요", "Seit zwei Monaten.", "Ich bin seit zwei Monaten in Deutschland"),
          T("Was ist dein Hobby?", "취미가 뭐예요?"),
          M("그림 그리기라고 말해 보세요", "Mein Hobby ist Malen.", "Ich male gern", "Mein Hobby ist malen"),
          T("Toll, danke! Willkommen bei uns!", "멋지네요, 고마워요! 우리 반에 온 걸 환영해요!"),
        ] },
        { title: "파티에서 만난 사람", scene: "친구 생일 파티에서 처음 보는 사람이 말을 걸어요", keywords: [["kennen", "알다(사람)"], ["studieren", "전공하다"], ["die Sprache", "언어"], ["schwer", "어려운"]], lines: [
          T("Hi! Ich glaube, wir kennen uns noch nicht. Ich bin Anna.", "안녕! 우리 아직 모르는 사이 같네. 나는 안나야."),
          M("인사하고 이름을 말해 보세요", "Hallo Anna, ich bin Mina.", "Hi Anna ich bin Mina", "Hallo ich heiße Mina"),
          T("Woher kennst du Tim?", "팀이랑은 어떻게 알아?"),
          M("같이 대학에서 공부한다고 말해 보세요", "Wir studieren zusammen an der Uni.", "Wir studieren zusammen", "Von der Uni"),
          T("Ach so! Was studierst du denn?", "아 그렇구나! 뭐 전공해?"),
          M("미술을 전공한다고 말해 보세요", "Ich studiere Kunst.", "Ich studiere Bildende Kunst"),
          T("Spannend! Ist Deutsch für dich schwer?", "재밌다! 독일어 어려워?"),
          M("조금 어렵지만 재미있다고 말해 보세요", "Ein bisschen, aber es macht Spaß.", "Ein bisschen schwer aber es macht Spaß", "Ja ein bisschen aber es macht Spaß"),
          T("Du sprichst aber schon richtig gut!", "근데 벌써 진짜 잘한다!"),
        ] },
      ],
    },

    cafe: {
      base: { title: "커피 테이크아웃", scene: "출근길 카페에서 커피를 사요", keywords: [["Was darf es sein?", "뭘로 드릴까요?"], ["zum Mitnehmen", "테이크아웃"], ["mit Karte zahlen", "카드로 계산하다"], ["Das macht …", "~입니다(금액)"]] },
      more: [
        { title: "케이크 고르기", scene: "카페에 앉아서 케이크와 차를 주문해요", keywords: [["der Kuchen", "케이크"], ["empfehlen", "추천하다"], ["hausgemacht", "직접 만든"], ["noch etwas", "더 필요한 것"]], lines: [
          T("Guten Tag! Haben Sie schon gewählt?", "안녕하세요! 고르셨어요?"),
          M("어떤 케이크를 추천하는지 물어보세요", "Welchen Kuchen können Sie empfehlen?", "Was können Sie empfehlen", "Welchen Kuchen empfehlen Sie"),
          T("Der Apfelkuchen ist heute ganz frisch und hausgemacht.", "사과 케이크가 오늘 아주 신선하고 직접 만든 거예요."),
          M("사과 케이크 한 조각을 달라고 해 보세요", "Dann nehme ich ein Stück Apfelkuchen.", "Ein Stück Apfelkuchen bitte", "Ich nehme ein Stück Apfelkuchen"),
          T("Mit Sahne?", "생크림 올려 드릴까요?"),
          M("네, 생크림 올려 달라고 하세요", "Ja, gern mit Sahne.", "Ja mit Sahne bitte", "Ja gerne"),
          T("Und was möchten Sie trinken?", "음료는 뭘로 하시겠어요?"),
          M("홍차 한 잔을 주문해 보세요", "Einen schwarzen Tee, bitte.", "Ich hätte gern einen schwarzen Tee", "Einen Tee bitte"),
          T("Kommt sofort! Sonst noch etwas?", "바로 갖다 드릴게요! 더 필요하신 건요?"),
          M("아니요, 그게 다라고 말해 보세요", "Nein, danke, das ist alles.", "Nein das ist alles", "Nein danke"),
        ] },
        { title: "주문이 잘못 나왔어요", scene: "주문한 것과 다른 음료가 나왔어요", keywords: [["bestellen", "주문하다"], ["ohne", "~없이"], ["die Hafermilch", "귀리 우유"], ["Entschuldigung", "실례합니다/죄송해요"]], lines: [
          T("So, hier ist Ihr Latte macchiato.", "자, 라테 마키아토 나왔습니다."),
          M("실례지만 카푸치노를 주문했다고 말해 보세요", "Entschuldigung, ich habe einen Cappuccino bestellt.", "Entschuldigung ich hatte einen Cappuccino bestellt", "Ich habe einen Cappuccino bestellt"),
          T("Oh, das tut mir leid! Ich mache Ihnen sofort einen neuen.", "어머, 죄송해요! 바로 새로 만들어 드릴게요."),
          M("귀리 우유로 해 줄 수 있는지 물어보세요", "Können Sie ihn mit Hafermilch machen?", "Geht das mit Hafermilch", "Mit Hafermilch bitte"),
          T("Natürlich. Mit Zucker?", "물론이죠. 설탕 넣을까요?"),
          M("설탕 없이 달라고 하세요", "Nein, ohne Zucker, bitte.", "Ohne Zucker bitte", "Nein danke ohne Zucker"),
          T("Hier, bitte. Der geht aufs Haus!", "여기요. 이건 서비스예요!"),
          M("정말 친절하다고 고마워해 보세요", "Das ist sehr nett, vielen Dank!", "Vielen Dank das ist sehr nett", "Danke das ist nett"),
        ] },
      ],
    },

    restaurant: {
      base: { title: "저녁 식사", scene: "예약 없이 식당에 들어가 식사하고 계산해요", keywords: [["reservieren", "예약하다"], ["der Tisch", "테이블"], ["Ich nehme …", "~로 할게요"], ["schmecken", "맛있다"]] },
      more: [
        { title: "전화로 예약하기", scene: "토요일 저녁 식당 자리를 전화로 예약해요", keywords: [["die Reservierung", "예약"], ["frei", "비어 있는"], ["draußen", "바깥(테라스)"], ["auf den Namen", "~ 이름으로"]], lines: [
          T("Restaurant Lindenhof, guten Tag!", "린덴호프 레스토랑입니다, 안녕하세요!"),
          M("토요일 저녁에 자리를 예약하고 싶다고 말해 보세요", "Ich möchte für Samstagabend einen Tisch reservieren.", "Ich möchte einen Tisch für Samstagabend reservieren", "Ich möchte am Samstagabend reservieren"),
          T("Gern. Für wie viele Personen und um wie viel Uhr?", "네. 몇 분이시고 몇 시인가요?"),
          M("4명, 7시라고 말해 보세요", "Für vier Personen um 19 Uhr.", "Für vier Personen um sieben Uhr", "Vier Personen um 19 Uhr"),
          T("Um 19 Uhr ist noch ein Tisch frei. Drinnen oder draußen?", "7시에 자리가 하나 남았어요. 안쪽이요, 바깥이요?"),
          M("날씨가 좋으면 바깥이 좋다고 말해 보세요", "Draußen, wenn das Wetter gut ist.", "Gern draußen", "Lieber draußen bitte"),
          T("Alles klar. Auf welchen Namen?", "알겠습니다. 어떤 이름으로요?"),
          M("Kim 이름으로 해 달라고 하세요", "Auf den Namen Kim, bitte.", "Auf Kim bitte", "Kim bitte"),
          T("Perfekt, bis Samstag!", "좋습니다, 토요일에 뵐게요!"),
        ] },
        { title: "알레르기 말하기", scene: "메뉴를 고르면서 알레르기를 알려요", keywords: [["die Allergie", "알레르기"], ["die Nüsse", "견과류"], ["vegetarisch", "채식의"], ["die Rechnung", "계산서"]], lines: [
          T("Haben Sie sich schon entschieden?", "결정하셨나요?"),
          M("견과류 알레르기가 있다고 말해 보세요", "Ich habe eine Nussallergie.", "Ich bin allergisch gegen Nüsse", "Ich habe eine Allergie gegen Nüsse"),
          T("Danke für den Hinweis. Der Salat hat Walnüsse, aber die Pasta ist ohne Nüsse.", "알려 주셔서 감사해요. 샐러드엔 호두가 있지만 파스타는 견과류가 없어요."),
          M("파스타가 채식인지 물어보세요", "Ist die Pasta vegetarisch?", "Ist die Pasta auch vegetarisch"),
          T("Ja, mit Tomaten und Mozzarella.", "네, 토마토와 모차렐라가 들어가요."),
          M("그럼 파스타로 하겠다고 하세요", "Dann nehme ich die Pasta.", "Ich nehme die Pasta", "Die Pasta bitte"),
          T("Gern. … Hat alles gepasst?", "네. … 다 괜찮으셨어요?"),
          M("아주 맛있었다며 계산서를 달라고 하세요", "Ja, es war sehr lecker. Die Rechnung, bitte.", "Sehr lecker die Rechnung bitte", "Es war lecker ich möchte zahlen"),
          T("Zusammen oder getrennt?", "같이 계산하세요, 따로 하세요?"),
          M("따로 계산하겠다고 하세요", "Getrennt, bitte.", "Getrennt"),
        ] },
      ],
    },

    shopping: {
      base: { title: "옷 가게", scene: "마음에 드는 재킷을 입어 봐요", keywords: [["die Größe", "사이즈"], ["anprobieren", "입어 보다"], ["die Umkleidekabine", "탈의실"], ["nehmen", "사다(고르다)"]] },
      more: [
        { title: "마트에서 물건 찾기", scene: "마트 직원에게 물건 위치를 물어봐요", keywords: [["suchen", "찾다"], ["das Regal", "선반"], ["der Gang", "통로"], ["die Tüte", "봉투"]], lines: [
          M("실례지만 쌀을 찾는다고 말해 보세요", "Entschuldigung, ich suche Reis.", "Entschuldigung wo finde ich Reis", "Ich suche Reis"),
          T("Der Reis ist in Gang vier, ganz oben im Regal.", "쌀은 4번 통로 선반 맨 위에 있어요."),
          M("두부도 있는지 물어보세요", "Haben Sie auch Tofu?", "Gibt es hier auch Tofu", "Haben Sie Tofu"),
          T("Ja, Tofu finden Sie im Kühlregal bei den Milchprodukten.", "네, 두부는 유제품 옆 냉장 코너에 있어요."),
          M("고맙다고 말해 보세요", "Prima, vielen Dank!", "Vielen Dank", "Danke schön", "Danke"),
          T("(an der Kasse) Brauchen Sie eine Tüte?", "(계산대에서) 봉투 필요하세요?"),
          M("아니요, 가방이 있다고 말해 보세요", "Nein, danke, ich habe eine Tasche dabei.", "Nein ich habe eine Tasche", "Nein danke ich habe eine Tasche"),
          T("Das macht 12,40 Euro.", "12유로 40센트입니다."),
        ] },
        { title: "환불·교환하기", scene: "어제 산 셔츠를 바꾸러 왔어요", keywords: [["umtauschen", "교환하다"], ["der Kassenbon", "영수증"], ["zu klein", "너무 작은"], ["das Geld zurück", "환불"]], lines: [
          T("Hallo, was kann ich für Sie tun?", "안녕하세요, 무엇을 도와드릴까요?"),
          M("이 셔츠를 교환하고 싶다고 말해 보세요", "Ich möchte dieses Hemd umtauschen.", "Ich möchte das Hemd umtauschen", "Kann ich dieses Hemd umtauschen"),
          T("Was ist denn das Problem?", "무슨 문제가 있나요?"),
          M("너무 작다고 말해 보세요", "Es ist mir zu klein.", "Es ist zu klein", "Das Hemd ist zu klein"),
          T("Haben Sie den Kassenbon dabei?", "영수증 가지고 오셨어요?"),
          M("네, 여기 있다고 하세요", "Ja, hier ist der Kassenbon.", "Ja hier bitte", "Ja hier"),
          T("Möchten Sie es eine Nummer größer oder lieber Ihr Geld zurück?", "더 큰 사이즈로 드릴까요, 환불해 드릴까요?"),
          M("한 사이즈 큰 걸로 달라고 하세요", "Eine Nummer größer, bitte.", "Eine größere Größe bitte", "Bitte eine Größe größer"),
          T("Hier, bitte. Das passt bestimmt!", "여기요. 이건 분명 맞을 거예요!"),
        ] },
      ],
    },

    directions: {
      base: { title: "미술관 가는 길", scene: "길에서 지나가는 사람에게 길을 물어요", keywords: [["Wie komme ich zu …?", "~에 어떻게 가요?"], ["geradeaus", "직진"], ["links / rechts", "왼쪽 / 오른쪽"], ["zu Fuß", "걸어서"]] },
      more: [
        { title: "버스 정류장 찾기", scene: "중앙역 가는 버스를 타려고 해요", keywords: [["die Haltestelle", "정류장"], ["die Linie", "노선"], ["umsteigen", "갈아타다"], ["gegenüber", "맞은편"]], lines: [
          M("가장 가까운 버스 정류장이 어디인지 물어보세요", "Entschuldigung, wo ist die nächste Bushaltestelle?", "Wo ist die nächste Bushaltestelle", "Entschuldigung wo ist die Haltestelle"),
          T("Gleich da vorne, gegenüber der Apotheke.", "바로 저 앞, 약국 맞은편이에요."),
          M("어떤 버스가 중앙역에 가는지 물어보세요", "Welcher Bus fährt zum Hauptbahnhof?", "Welche Linie fährt zum Hauptbahnhof"),
          T("Die Linie 100. Sie müssen nicht umsteigen.", "100번이요. 갈아탈 필요 없어요."),
          M("얼마나 걸리는지 물어보세요", "Wie lange dauert die Fahrt?", "Wie lange dauert das"),
          T("Ungefähr zwanzig Minuten.", "20분 정도요."),
          M("정말 고맙다고 말해 보세요", "Super, vielen Dank!", "Vielen Dank", "Danke schön"),
        ] },
        { title: "길을 잃었어요", scene: "지도 앱이 안 돼서 호텔 가는 길을 물어요", keywords: [["sich verlaufen", "길을 잃다"], ["die Kreuzung", "교차로"], ["die Ampel", "신호등"], ["in der Nähe", "근처에"]], lines: [
          M("길을 잃었다고 말해 보세요", "Entschuldigung, ich habe mich verlaufen.", "Ich habe mich verlaufen", "Entschuldigung ich habe mich verlaufen"),
          T("Kein Problem. Wo möchten Sie denn hin?", "괜찮아요. 어디 가시려고요?"),
          M("호텔 슈테른에 가려고 한다고 말해 보세요", "Ich möchte zum Hotel Stern.", "Zum Hotel Stern", "Ich suche das Hotel Stern"),
          T("Das ist ganz in der Nähe. Gehen Sie bis zur Ampel und dann rechts.", "아주 가까워요. 신호등까지 가서 오른쪽으로 가세요."),
          M("신호등에서 오른쪽이냐고 확인해 보세요", "An der Ampel rechts?", "Also an der Ampel rechts"),
          T("Genau. Nach der Kreuzung sehen Sie das Hotel auf der linken Seite.", "맞아요. 교차로 지나면 왼쪽에 호텔이 보여요."),
          M("친절하게 도와줘서 고맙다고 해 보세요", "Danke, das ist sehr nett von Ihnen!", "Vielen Dank für Ihre Hilfe", "Danke sehr nett"),
        ] },
      ],
    },

    train: {
      base: { title: "기차표 사기", scene: "역 창구에서 함부르크행 기차표를 사요", keywords: [["die Fahrkarte", "차표"], ["hin und zurück", "왕복"], ["das Gleis", "승강장"], ["abfahren", "출발하다"]] },
      more: [
        { title: "기차가 연착됐어요", scene: "전광판에 연착이 떠서 역무원에게 물어봐요", keywords: [["die Verspätung", "연착"], ["der Anschluss", "연결편"], ["verpassen", "놓치다"], ["gültig", "유효한"]], lines: [
          M("뮌헨행 기차가 연착되는지 물어보세요", "Hat der Zug nach München Verspätung?", "Hat der Zug nach München Verspätung", "Ist der Zug nach München verspätet"),
          T("Ja, leider ungefähr 40 Minuten.", "네, 안타깝게도 40분 정도요."),
          M("그러면 연결편을 놓친다고 말해 보세요", "Dann verpasse ich meinen Anschluss.", "Dann verpasse ich den Anschluss"),
          T("Wohin fahren Sie denn weiter?", "어디까지 가시는데요?"),
          M("잘츠부르크까지 간다고 말해 보세요", "Nach Salzburg.", "Ich fahre nach Salzburg weiter", "Ich fahre nach Salzburg"),
          T("Kein Problem. Ihre Fahrkarte ist auch für den nächsten Zug gültig.", "괜찮아요. 표는 다음 기차에도 유효해요."),
          M("다음 기차가 언제 출발하는지 물어보세요", "Wann fährt der nächste Zug?", "Wann fährt der nächste Zug nach Salzburg"),
          T("Um 14:20 Uhr von Gleis 12.", "12번 승강장에서 14시 20분이요."),
        ] },
        { title: "지하철 표 검사", scene: "지하철에서 검표원이 표를 확인해요", keywords: [["die Fahrkartenkontrolle", "검표"], ["entwerten", "(표에) 개찰하다"], ["das Monatsticket", "월 정기권"], ["der Ausweis", "신분증"]], lines: [
          T("Guten Tag, Fahrkartenkontrolle. Ihre Fahrkarte, bitte.", "안녕하세요, 검표입니다. 표 보여 주세요."),
          M("월 정기권이 있다고 하며 보여 주세요", "Hier, ich habe ein Monatsticket.", "Ich habe ein Monatsticket", "Hier bitte mein Monatsticket"),
          T("Danke. Darf ich auch Ihren Ausweis sehen?", "감사합니다. 신분증도 볼 수 있을까요?"),
          M("네, 여기 있다고 하세요", "Ja, natürlich, hier bitte.", "Ja hier bitte", "Natürlich"),
          T("Alles in Ordnung. Schönen Tag noch!", "다 괜찮네요. 좋은 하루 되세요!"),
          M("다음 역이 알렉산더 광장인지 물어보세요", "Entschuldigung, ist die nächste Station Alexanderplatz?", "Ist die nächste Station Alexanderplatz", "Ist der nächste Halt Alexanderplatz"),
          T("Nein, erst die übernächste.", "아니요, 그다음 역이에요."),
          M("고맙다고 말해 보세요", "Ah, danke schön!", "Danke schön", "Vielen Dank"),
        ] },
      ],
    },

    doctor: {
      base: { title: "감기로 병원 가기", scene: "목이 아프고 열이 나서 진료를 받아요", keywords: [["wehtun", "아프다"], ["das Fieber", "열"], ["seit", "~전부터"], ["die Tablette", "알약"]] },
      more: [
        { title: "약국에서", scene: "두통약을 사러 약국에 왔어요", keywords: [["die Kopfschmerzen", "두통"], ["rezeptfrei", "처방전 없이"], ["einnehmen", "복용하다"], ["die Nebenwirkung", "부작용"]], lines: [
          T("Guten Tag, was darf es sein?", "안녕하세요, 뭐 드릴까요?"),
          M("두통약이 필요하다고 말해 보세요", "Ich brauche etwas gegen Kopfschmerzen.", "Ich brauche etwas gegen Kopfschmerzen bitte", "Haben Sie etwas gegen Kopfschmerzen"),
          T("Dieses Mittel ist rezeptfrei. Haben Sie Magenprobleme?", "이 약은 처방전 없이 살 수 있어요. 위장 문제 있으세요?"),
          M("아니요, 없다고 말해 보세요", "Nein, ich habe keine Magenprobleme.", "Nein keine", "Nein habe ich nicht"),
          T("Gut. Nehmen Sie höchstens drei Tabletten am Tag.", "좋아요. 하루 최대 세 알까지 드세요."),
          M("식사 후에 먹어야 하는지 물어보세요", "Soll ich sie nach dem Essen einnehmen?", "Muss ich sie nach dem Essen nehmen", "Nach dem Essen"),
          T("Ja, am besten nach dem Essen mit viel Wasser.", "네, 식후에 물을 많이 드시는 게 좋아요."),
          M("부작용이 있는지 물어보세요", "Gibt es Nebenwirkungen?", "Hat das Nebenwirkungen"),
          T("Selten. Manchmal wird man ein bisschen müde.", "드물어요. 가끔 조금 졸릴 수 있어요."),
        ] },
        { title: "다쳤어요 (응급)", scene: "자전거에서 넘어져 손목을 다쳤어요", keywords: [["hinfallen", "넘어지다"], ["das Handgelenk", "손목"], ["geschwollen", "부은"], ["röntgen", "엑스레이 찍다"]], lines: [
          T("Was ist passiert?", "무슨 일이에요?"),
          M("자전거에서 넘어졌다고 말해 보세요", "Ich bin mit dem Fahrrad hingefallen.", "Ich bin vom Fahrrad gefallen", "Ich bin mit dem Fahrrad gestürzt"),
          T("Wo tut es weh?", "어디가 아파요?"),
          M("오른쪽 손목이 아프다고 말해 보세요", "Mein rechtes Handgelenk tut weh.", "Das rechte Handgelenk tut weh", "Mein Handgelenk tut weh"),
          T("Hm, es ist ziemlich geschwollen. Können Sie die Hand bewegen?", "음, 꽤 부었네요. 손을 움직일 수 있어요?"),
          M("조금만, 많이 아프다고 말해 보세요", "Nur ein bisschen, es tut sehr weh.", "Nur ein bisschen", "Ein bisschen aber es tut sehr weh"),
          T("Wir sollten das röntgen.", "엑스레이를 찍어 보는 게 좋겠어요."),
          M("부러진 건지 물어보세요", "Ist es gebrochen?", "Ist das gebrochen", "Ist die Hand gebrochen"),
          T("Das sehen wir gleich auf dem Röntgenbild.", "엑스레이 사진에서 곧 확인해 볼게요."),
        ] },
      ],
    },

    hotel: {
      base: { title: "체크인", scene: "예약한 호텔에 도착해 체크인해요", keywords: [["reservieren", "예약하다"], ["das Einzelzimmer", "1인실"], ["der Schlüssel", "열쇠"], ["inklusive", "포함된"]] },
      more: [
        { title: "방에 문제가 있어요", scene: "방 에어컨이 고장 나서 프런트에 전화해요", keywords: [["funktionieren", "작동하다"], ["die Klimaanlage", "에어컨"], ["laut", "시끄러운"], ["das Zimmer wechseln", "방을 바꾸다"]], lines: [
          T("Rezeption, guten Abend!", "프런트입니다, 안녕하세요!"),
          M("312호인데 에어컨이 작동하지 않는다고 말해 보세요", "Hier ist Zimmer 312. Die Klimaanlage funktioniert nicht.", "Die Klimaanlage funktioniert nicht", "Zimmer 312 die Klimaanlage geht nicht"),
          T("Oh, das tut mir leid. Ich schicke sofort jemanden.", "어머, 죄송해요. 바로 사람을 보낼게요."),
          M("그리고 방이 아주 시끄럽다고 말해 보세요", "Außerdem ist das Zimmer sehr laut.", "Und das Zimmer ist sehr laut", "Das Zimmer ist auch sehr laut"),
          T("Möchten Sie lieber das Zimmer wechseln?", "방을 바꾸시는 게 좋을까요?"),
          M("네, 가능하면 조용한 방으로 바꾸고 싶다고 하세요", "Ja, gern ein ruhigeres Zimmer, wenn möglich.", "Ja gern ein ruhiges Zimmer", "Ja wenn möglich ein ruhigeres Zimmer"),
          T("Kein Problem. Zimmer 518 zum Hof ist frei.", "문제없어요. 안뜰 쪽 518호가 비어 있어요."),
          M("정말 고맙다고 하세요", "Vielen Dank, das ist super!", "Vielen Dank", "Danke das ist super"),
        ] },
        { title: "체크아웃", scene: "아침에 체크아웃하고 짐을 맡겨요", keywords: [["auschecken", "체크아웃하다"], ["die Minibar", "미니바"], ["das Gepäck", "짐"], ["aufbewahren", "보관하다"]], lines: [
          M("체크아웃하고 싶다고 말해 보세요", "Guten Morgen, ich möchte auschecken.", "Ich möchte auschecken", "Guten Morgen ich möchte bitte auschecken"),
          T("Gern. Hatten Sie etwas aus der Minibar?", "네. 미니바에서 뭐 드셨나요?"),
          M("물 한 병을 마셨다고 하세요", "Ja, eine Flasche Wasser.", "Eine Flasche Wasser", "Ja ich hatte ein Wasser"),
          T("Dann sind es insgesamt 312 Euro.", "그럼 총 312유로입니다."),
          M("짐을 오후까지 맡길 수 있는지 물어보세요", "Kann ich mein Gepäck bis heute Nachmittag hier lassen?", "Können Sie mein Gepäck bis zum Nachmittag aufbewahren", "Kann ich mein Gepäck hier lassen"),
          T("Natürlich, wir bewahren es gern für Sie auf.", "물론이죠, 기꺼이 보관해 드릴게요."),
          M("감사하고 3시쯤 돌아온다고 해 보세요", "Danke! Ich komme gegen drei Uhr zurück.", "Danke ich komme um drei zurück", "Ich komme gegen 15 Uhr zurück"),
        ] },
      ],
    },

    smalltalk: {
      base: { title: "주말 이야기", scene: "아는 친구와 길에서 마주쳤어요", keywords: [["Wie geht's?", "잘 지내?"], ["das Wochenende", "주말"], ["gefallen", "마음에 들다"], ["Was hast du gemacht?", "뭐 했어?"]] },
      more: [
        { title: "날씨 이야기", scene: "엘리베이터에서 이웃을 만났어요", keywords: [["das Wetter", "날씨"], ["regnen", "비가 오다"], ["endlich", "드디어"], ["der Nachbar", "이웃"]], lines: [
          T("Morgen! Schreckliches Wetter heute, oder?", "좋은 아침! 오늘 날씨 끔찍하죠?"),
          M("맞다고 하고 하루 종일 비가 온다고 말해 보세요", "Ja, es regnet schon den ganzen Tag.", "Ja es regnet den ganzen Tag", "Ja schrecklich es regnet schon den ganzen Tag"),
          T("Und am Wochenende soll es endlich sonnig werden.", "근데 주말엔 드디어 해가 난대요."),
          M("잘됐다며 공원에 가고 싶다고 말해 보세요", "Super, dann gehe ich in den Park.", "Toll dann gehe ich in den Park", "Dann möchte ich in den Park gehen"),
          T("Gute Idee! Wohnen Sie schon lange hier?", "좋은 생각이에요! 여기 오래 사셨어요?"),
          M("아니요, 3주 전에 이사 왔다고 말해 보세요", "Nein, ich bin vor drei Wochen eingezogen.", "Nein seit drei Wochen", "Ich bin vor drei Wochen hier eingezogen"),
          T("Ach, dann herzlich willkommen im Haus!", "아, 그럼 우리 건물에 온 걸 환영해요!"),
          M("고맙다며 이름을 말해 보세요", "Danke! Ich bin übrigens Mina.", "Danke ich heiße Mina", "Danke ich bin Mina"),
        ] },
        { title: "약속 잡기", scene: "친구가 이번 주에 만나자고 해요", keywords: [["Lust haben", "~할 마음이 있다"], ["Zeit haben", "시간이 있다"], ["treffen", "만나다"], ["Wie wär's mit …?", "~ 어때?"]], lines: [
          T("Hast du Lust, diese Woche etwas zu machen?", "이번 주에 뭐 같이 할래?"),
          M("좋다고 하며 언제 시간이 있는지 물어보세요", "Ja, gern! Wann hast du Zeit?", "Gern wann hast du Zeit", "Ja klar wann hast du Zeit"),
          T("Wie wär's mit Freitagabend?", "금요일 저녁 어때?"),
          M("금요일은 안 되고 토요일은 어떤지 물어보세요", "Freitag kann ich leider nicht. Wie wär's mit Samstag?", "Freitag geht leider nicht wie wäre es mit Samstag", "Am Freitag kann ich nicht geht Samstag"),
          T("Samstag passt! Kino oder lieber essen gehen?", "토요일 좋아! 영화 볼래, 밥 먹으러 갈래?"),
          M("밥 먹으러 가는 게 좋다고 말해 보세요", "Lieber essen gehen.", "Ich würde lieber essen gehen", "Lieber essen"),
          T("Okay! Treffen wir uns um sieben am Rathaus?", "좋아! 7시에 시청 앞에서 만날까?"),
          M("좋다며 토요일에 보자고 하세요", "Perfekt, bis Samstag!", "Super bis Samstag", "Gut bis Samstag"),
        ] },
      ],
    },

    phone: {
      base: { title: "병원 예약 전화", scene: "병원에 전화해서 진료 예약을 잡아요", keywords: [["der Termin", "예약/약속"], ["vereinbaren", "정하다"], ["passen", "(시간이) 맞다"], ["leider", "유감스럽게도"]] },
      more: [
        { title: "예약 취소하기", scene: "미용실 예약을 전화로 취소해요", keywords: [["absagen", "취소하다"], ["verschieben", "미루다"], ["krank", "아픈"], ["Bescheid sagen", "알려 주다"]], lines: [
          T("Salon Haarmonie, guten Tag!", "미용실 하르모니입니다, 안녕하세요!"),
          M("내일 예약을 취소해야 한다고 말해 보세요", "Ich muss leider meinen Termin morgen absagen.", "Ich muss meinen Termin für morgen absagen", "Ich möchte meinen Termin morgen absagen"),
          T("Schade. Auf welchen Namen war der Termin?", "아쉽네요. 어떤 이름으로 예약하셨죠?"),
          M("Kim이라고 하고 아프다고 말해 보세요", "Auf den Namen Kim. Ich bin leider krank.", "Kim ich bin krank", "Auf Kim ich bin leider krank"),
          T("Gute Besserung! Möchten Sie den Termin verschieben?", "빨리 나으세요! 예약을 미루실래요?"),
          M("네, 다음 주로 미루고 싶다고 하세요", "Ja, gern auf nächste Woche.", "Ja auf nächste Woche bitte", "Ja ich möchte ihn auf nächste Woche verschieben"),
          T("Wie wäre Dienstag um 11 Uhr?", "화요일 11시 어떠세요?"),
          M("좋다고 하며 고맙다고 하세요", "Das passt gut, vielen Dank!", "Das passt danke", "Ja gut vielen Dank"),
        ] },
        { title: "집주인에게 수리 요청", scene: "욕실 수도가 새서 집주인에게 전화해요", keywords: [["der Vermieter", "집주인"], ["tropfen", "물이 새다"], ["der Wasserhahn", "수도꼭지"], ["der Handwerker", "수리 기사"]], lines: [
          T("Schneider?", "슈나이더입니다."),
          M("2층 세입자 김이라고 소개해 보세요", "Hallo Herr Schneider, hier ist Kim aus dem zweiten Stock.", "Hallo hier ist Kim aus dem zweiten Stock", "Guten Tag hier ist Kim aus dem zweiten Stock"),
          T("Ah, hallo! Was gibt's?", "아, 안녕하세요! 무슨 일이에요?"),
          M("욕실 수도꼭지가 샌다고 말해 보세요", "Der Wasserhahn im Bad tropft.", "Der Wasserhahn im Badezimmer tropft", "Im Bad tropft der Wasserhahn"),
          T("Seit wann denn?", "언제부터요?"),
          M("이틀 전부터라고 말해 보세요", "Seit zwei Tagen.", "Seit zwei Tagen schon"),
          T("Ich schicke einen Handwerker. Sind Sie morgen Vormittag zu Hause?", "수리 기사를 보낼게요. 내일 오전에 집에 있어요?"),
          M("네, 10시부터 집에 있다고 하세요", "Ja, ab zehn Uhr bin ich zu Hause.", "Ja ab 10 Uhr", "Ja ich bin ab zehn zu Hause"),
        ] },
      ],
    },

    buergeramt: {
      base: { title: "전입 신고", scene: "구청에서 거주지 등록(Anmeldung)을 해요", keywords: [["anmelden", "(전입) 신고하다"], ["der Wohnsitz", "거주지"], ["die Wohnungsgeberbestätigung", "집주인 확인서"], ["die Meldebescheinigung", "거주 등록 증명서"]] },
      more: [
        { title: "외국인청 체류 허가", scene: "외국인청(Ausländerbehörde)에서 비자를 연장해요", keywords: [["die Aufenthaltserlaubnis", "체류 허가"], ["verlängern", "연장하다"], ["die Krankenversicherung", "건강보험"], ["der Nachweis", "증명서"]], lines: [
          T("Guten Tag. Worum geht es?", "안녕하세요. 무슨 일로 오셨어요?"),
          M("체류 허가를 연장하고 싶다고 말해 보세요", "Ich möchte meine Aufenthaltserlaubnis verlängern.", "Ich möchte meine Aufenthaltserlaubnis verlängern lassen"),
          T("Haben Sie einen Nachweis über Ihre Krankenversicherung?", "건강보험 증명서 있으세요?"),
          M("네, 그리고 재학증명서도 있다고 말해 보세요", "Ja, und hier ist auch meine Immatrikulationsbescheinigung.", "Ja und meine Immatrikulationsbescheinigung", "Ja hier und auch die Immatrikulationsbescheinigung"),
          T("Und wie finanzieren Sie Ihr Studium?", "학비와 생활비는 어떻게 충당하세요?"),
          M("장학금을 받는다고 말해 보세요", "Ich bekomme ein Stipendium.", "Ich habe ein Stipendium", "Durch ein Stipendium"),
          T("Gut. Die neue Karte ist in etwa sechs Wochen fertig.", "좋아요. 새 카드는 6주쯤 뒤에 나와요."),
          M("그동안 여행해도 되는지 물어보세요", "Darf ich in der Zwischenzeit reisen?", "Kann ich in der Zwischenzeit reisen"),
          T("Ja, mit dieser Fiktionsbescheinigung ist das möglich.", "네, 이 임시 체류 증명서가 있으면 가능해요."),
        ] },
        { title: "전출 신고", scene: "이사를 가게 돼서 서류를 물어봐요", keywords: [["umziehen", "이사하다"], ["ummelden", "주소 변경 신고하다"], ["innerhalb von", "~ 이내에"], ["das Formular", "서식"]], lines: [
          M("다음 달에 뮌헨으로 이사한다고 말해 보세요", "Ich ziehe nächsten Monat nach München um.", "Ich ziehe nächsten Monat nach München"),
          T("Dann müssen Sie sich in München ummelden.", "그럼 뮌헨에서 주소 변경 신고를 하셔야 해요."),
          M("기한이 언제까지인지 물어보세요", "Bis wann muss ich das machen?", "Wie viel Zeit habe ich dafür", "Bis wann muss ich mich ummelden"),
          T("Innerhalb von zwei Wochen nach dem Umzug.", "이사 후 2주 이내에요."),
          M("여기서 전출 신고를 해야 하는지 물어보세요", "Muss ich mich hier abmelden?", "Muss ich mich hier auch abmelden"),
          T("Nein, innerhalb Deutschlands reicht die Anmeldung in der neuen Stadt.", "아니요, 독일 안에서는 새 도시에서 신고하면 돼요."),
          M("그 서식이 온라인에도 있는지 물어보세요", "Gibt es das Formular auch online?", "Kann ich das Formular online finden"),
          T("Ja, auf der Webseite der Stadt München.", "네, 뮌헨시 홈페이지에 있어요."),
        ] },
      ],
    },

    bank: {
      base: { title: "계좌 개설", scene: "은행에서 입출금 계좌를 만들어요", keywords: [["das Girokonto", "입출금 계좌"], ["eröffnen", "개설하다"], ["die Gebühr", "수수료"], ["die Karte", "카드"]] },
      more: [
        { title: "카드를 잃어버렸어요", scene: "체크카드를 잃어버려서 정지하려고 해요", keywords: [["sperren", "정지하다"], ["verlieren", "잃어버리다"], ["die Kontonummer", "계좌번호"], ["die neue Karte", "새 카드"]], lines: [
          M("카드를 잃어버렸다고 말해 보세요", "Ich habe meine Bankkarte verloren.", "Ich habe meine Karte verloren", "Meine Karte ist weg"),
          T("Oh je. Wir sperren sie sofort. Wie ist Ihr Name?", "저런. 바로 정지할게요. 성함이 어떻게 되세요?"),
          M("이름을 말하고 신분증을 보여 주세요", "Mina Kim. Hier ist mein Ausweis.", "Mina Kim hier ist mein Ausweis", "Ich heiße Mina Kim hier ist mein Pass"),
          T("Danke. So, die Karte ist jetzt gesperrt.", "감사합니다. 자, 카드는 이제 정지됐어요."),
          M("새 카드가 얼마나 걸리는지 물어보세요", "Wie lange dauert es, bis ich eine neue Karte bekomme?", "Wann bekomme ich eine neue Karte", "Wie lange dauert die neue Karte"),
          T("Etwa eine Woche. Sie kommt per Post.", "일주일쯤이요. 우편으로 가요."),
          M("그동안 돈을 어떻게 찾는지 물어보세요", "Wie kann ich bis dahin Geld abheben?", "Wie bekomme ich bis dahin Geld"),
          T("Hier am Schalter mit Ihrem Ausweis.", "여기 창구에서 신분증으로 하시면 돼요."),
        ] },
        { title: "해외 송금", scene: "한국으로 돈을 보내려고 해요", keywords: [["überweisen", "송금하다"], ["ins Ausland", "해외로"], ["der Wechselkurs", "환율"], ["dauern", "(시간이) 걸리다"]], lines: [
          M("한국으로 돈을 보내고 싶다고 말해 보세요", "Ich möchte Geld nach Korea überweisen.", "Ich möchte Geld nach Südkorea überweisen"),
          T("Gern. Wie viel möchten Sie überweisen?", "네. 얼마를 보내시겠어요?"),
          M("500유로라고 말해 보세요", "500 Euro, bitte.", "Fünfhundert Euro"),
          T("Für Auslandsüberweisungen gibt es eine Gebühr von 15 Euro.", "해외 송금은 수수료가 15유로예요."),
          M("오늘 환율이 얼마인지 물어보세요", "Wie ist der Wechselkurs heute?", "Wie hoch ist der Wechselkurs heute"),
          T("Das sehe ich gleich nach. Die Überweisung dauert zwei bis drei Tage.", "바로 확인해 볼게요. 송금은 2~3일 걸려요."),
          M("괜찮다며 그렇게 해 달라고 하세요", "In Ordnung, dann machen wir das so.", "Okay dann machen wir das", "Gut machen wir das so"),
        ] },
      ],
    },

    wg: {
      base: { title: "WG 방 보기", scene: "셰어하우스 방을 보러 갔어요", keywords: [["die Warmmiete", "관리비 포함 월세"], ["hell", "밝은"], ["der Mitbewohner", "룸메이트"], ["einziehen", "입주하다"]] },
      more: [
        { title: "집안일 정하기", scene: "룸메이트들과 청소 당번을 정해요", keywords: [["der Putzplan", "청소 당번표"], ["putzen", "청소하다"], ["der Müll", "쓰레기"], ["abwechselnd", "번갈아"]], lines: [
          T("Wir brauchen einen Putzplan. Was meint ihr?", "청소 당번표가 필요해. 다들 어떻게 생각해?"),
          M("좋은 생각이라고 말해 보세요", "Gute Idee, das finde ich wichtig.", "Gute Idee", "Ja das ist eine gute Idee"),
          T("Wer möchte diese Woche das Bad putzen?", "이번 주에 누가 욕실 청소할래?"),
          M("이번 주에 자기가 하겠다고 하세요", "Ich mache das Bad diese Woche.", "Ich putze diese Woche das Bad", "Ich mache das diese Woche"),
          T("Super! Und den Müll bringen wir abwechselnd raus?", "좋아! 쓰레기는 번갈아 버리자?"),
          M("좋다며, 분리수거도 잘 하자고 말해 보세요", "Ja, und wir sollten den Müll richtig trennen.", "Ja und wir trennen den Müll richtig", "Okay aber bitte den Müll trennen"),
          T("Klar! Ich hänge den Plan an den Kühlschrank.", "당연하지! 당번표는 냉장고에 붙여 둘게."),
        ] },
        { title: "소음 문제 이야기하기", scene: "룸메이트가 밤늦게 음악을 크게 틀어요", keywords: [["leise", "조용한"], ["stören", "방해하다"], ["die Prüfung", "시험"], ["Kopfhörer", "헤드폰"]], lines: [
          M("잠깐 이야기할 수 있는지 물어보세요", "Hey Jonas, hast du kurz Zeit?", "Hast du kurz Zeit", "Können wir kurz reden"),
          T("Klar, was ist los?", "물론이지, 무슨 일이야?"),
          M("밤에 음악이 너무 시끄럽다고 말해 보세요", "Die Musik ist nachts manchmal sehr laut.", "Deine Musik ist nachts zu laut", "Nachts ist die Musik oft sehr laut"),
          T("Oh, das wusste ich nicht. Stört dich das?", "어, 몰랐어. 방해돼?"),
          M("다음 주에 시험이 있어서 잠을 자야 한다고 말해 보세요", "Ja, ich habe nächste Woche eine Prüfung und muss schlafen.", "Ich habe nächste Woche eine Prüfung", "Ja ich habe eine Prüfung und muss schlafen"),
          T("Verstehe. Ab 22 Uhr benutze ich Kopfhörer, okay?", "알겠어. 10시부터는 헤드폰 쓸게, 괜찮아?"),
          M("정말 고맙다고 하세요", "Danke, das ist echt nett von dir!", "Danke das ist nett", "Super danke"),
        ] },
      ],
    },

    post: {
      base: { title: "한국에 소포 보내기", scene: "우체국에서 도자기 그릇을 한국으로 보내요", keywords: [["das Paket", "소포"], ["schicken", "보내다"], ["zerbrechlich", "깨지기 쉬운"], ["die Luftpost", "항공 우편"]] },
      more: [
        { title: "택배를 못 받았어요", scene: "부재중 쪽지를 받고 우체국에 찾으러 갔어요", keywords: [["die Benachrichtigung", "(부재) 안내문"], ["abholen", "찾아가다"], ["die Sendungsnummer", "운송장 번호"], ["unterschreiben", "서명하다"]], lines: [
          M("소포를 찾으러 왔다고 말해 보세요", "Ich möchte ein Paket abholen.", "Ich möchte mein Paket abholen"),
          T("Haben Sie die Benachrichtigungskarte dabei?", "안내 카드 가지고 오셨어요?"),
          M("네, 신분증도 여기 있다고 하세요", "Ja, hier ist sie, und hier ist mein Ausweis.", "Ja hier und mein Ausweis", "Ja hier bitte"),
          T("Einen Moment … Hm, das Paket ist noch nicht da.", "잠시만요… 음, 소포가 아직 안 왔네요."),
          M("카드에는 오늘 와 있다고 적혀 있는데 왜 그런지 물어보세요", "Wie kann das sein? Laut Karte liegt es heute bereit.", "Warum nicht", "Wieso ist es noch nicht da"),
          T("Manchmal kommt es erst am Nachmittag. Haben Sie die Sendungsnummer?", "가끔 오후에야 와요. 운송장 번호 있으세요?"),
          M("네, 휴대폰에 있다고 말해 보세요", "Ja, ich habe sie auf dem Handy.", "Ja auf meinem Handy", "Ja hier auf dem Handy"),
          T("Danke. Kommen Sie bitte nach 15 Uhr wieder.", "감사합니다. 3시 이후에 다시 오세요."),
        ] },
        { title: "우표·편지 보내기", scene: "엽서와 편지를 보내요", keywords: [["die Briefmarke", "우표"], ["die Postkarte", "엽서"], ["das Einschreiben", "등기 우편"], ["ankommen", "도착하다"]], lines: [
          T("Was kann ich für Sie tun?", "무엇을 도와드릴까요?"),
          M("한국으로 엽서 보낼 우표 두 장을 달라고 하세요", "Zwei Briefmarken für Postkarten nach Korea, bitte.", "Ich brauche zwei Briefmarken für Postkarten nach Korea", "Zwei Briefmarken nach Korea bitte"),
          T("Das sind zweimal 1,25 Euro.", "1유로 25센트짜리 두 장이요."),
          M("이 편지는 등기로 보내고 싶다고 하세요", "Und diesen Brief möchte ich per Einschreiben schicken.", "Diesen Brief als Einschreiben bitte", "Ich möchte diesen Brief per Einschreiben schicken"),
          T("Gern. Innerhalb Deutschlands?", "네. 독일 내로요?"),
          M("네, 함부르크로 보낸다고 하세요", "Ja, nach Hamburg.", "Ja nach Hamburg bitte"),
          T("Der kommt morgen an. Insgesamt 5,15 Euro.", "내일 도착해요. 총 5유로 15센트입니다."),
        ] },
      ],
    },

    friseur: {
      base: { title: "끝만 다듬기", scene: "미용실에서 머리 끝을 다듬어요", keywords: [["schneiden", "자르다"], ["die Spitzen", "머리 끝"], ["kurz", "짧은"], ["gefallen", "마음에 들다"]] },
      more: [
        { title: "염색하기", scene: "머리 색을 바꾸고 싶어요", keywords: [["färben", "염색하다"], ["die Farbe", "색"], ["heller / dunkler", "더 밝게 / 더 어둡게"], ["kosten", "비용이 들다"]], lines: [
          T("Hallo! Was haben wir heute vor?", "안녕하세요! 오늘은 뭐 할까요?"),
          M("머리를 염색하고 싶다고 말해 보세요", "Ich möchte meine Haare färben.", "Ich möchte die Haare färben lassen", "Ich will meine Haare färben"),
          T("Schön! Welche Farbe stellen Sie sich vor?", "좋아요! 어떤 색을 생각하세요?"),
          M("조금 더 밝은 갈색이라고 말해 보세요", "Ein etwas helleres Braun.", "Etwas heller braun", "Ein helleres Braun bitte"),
          T("Gut, das passt sicher zu Ihnen.", "좋아요, 분명 잘 어울릴 거예요."),
          M("가격이 얼마인지 물어보세요", "Was kostet das ungefähr?", "Wie viel kostet das", "Was kostet das"),
          T("Mit Schneiden etwa 85 Euro. Es dauert zwei Stunden.", "커트 포함 85유로 정도예요. 두 시간 걸려요."),
          M("좋다며 그렇게 하자고 하세요", "Okay, dann machen wir das.", "Gut machen wir das", "In Ordnung"),
        ] },
        { title: "사진 보여 주기", scene: "원하는 머리 사진을 보여 줘요", keywords: [["das Foto", "사진"], ["der Pony", "앞머리"], ["stufig", "층을 낸"], ["föhnen", "드라이하다"]], lines: [
          M("사진처럼 자르고 싶다고 말해 보세요", "Ich hätte gern so einen Schnitt wie auf diesem Foto.", "Ich möchte die Haare wie auf diesem Foto", "So wie auf dem Foto bitte"),
          T("Ah, schön! Mit Pony?", "아, 예쁘네요! 앞머리도 낼까요?"),
          M("네, 하지만 너무 짧지 않게 해 달라고 하세요", "Ja, aber nicht zu kurz, bitte.", "Ja aber nicht zu kurz", "Ja bitte nicht zu kurz"),
          T("Und hinten etwas stufig?", "뒤는 조금 층을 낼까요?"),
          M("네, 좋다고 하세요", "Ja, gern.", "Ja das ist gut", "Ja bitte"),
          T("Soll ich die Haare danach föhnen?", "끝나고 드라이 해 드릴까요?"),
          M("네, 부탁한다고 하세요", "Ja, bitte.", "Ja gern"),
          T("So, fertig! Was sagen Sie?", "자, 다 됐어요! 어떠세요?"),
          M("정말 마음에 든다고 말해 보세요", "Toll, das gefällt mir sehr!", "Das gefällt mir sehr gut", "Super das gefällt mir"),
        ] },
      ],
    },

    fundbuero: {
      base: { title: "가방을 잃어버렸어요", scene: "분실물 센터에 잃어버린 가방을 찾으러 왔어요", keywords: [["verlieren", "잃어버리다"], ["beschreiben", "묘사하다"], ["aus Leder", "가죽으로 된"], ["darin", "그 안에"]] },
      more: [
        { title: "도둑맞았어요 (경찰서)", scene: "지갑을 도둑맞아 경찰서에 신고해요", keywords: [["stehlen", "훔치다"], ["die Anzeige", "신고"], ["passieren", "일어나다"], ["die Bestätigung", "확인서"]], lines: [
          T("Polizei, guten Tag. Wie kann ich Ihnen helfen?", "경찰입니다, 안녕하세요. 무엇을 도와드릴까요?"),
          M("지갑을 도둑맞았다고 말해 보세요", "Mein Portemonnaie wurde gestohlen.", "Man hat mein Portemonnaie gestohlen", "Mein Geldbeutel wurde gestohlen"),
          T("Wann und wo ist das passiert?", "언제 어디서 그런 일이 있었어요?"),
          M("한 시간 전에 지하철에서였다고 말해 보세요", "Vor einer Stunde in der U-Bahn.", "Vor einer Stunde in der U Bahn", "In der U-Bahn vor einer Stunde"),
          T("Was war im Portemonnaie?", "지갑에 뭐가 있었어요?"),
          M("현금 50유로와 학생증이 있었다고 말해 보세요", "50 Euro Bargeld und mein Studentenausweis.", "Fünfzig Euro und mein Studentenausweis", "Etwa 50 Euro und mein Studentenausweis"),
          T("Ich nehme die Anzeige auf. Haben Sie Ihre Karten schon gesperrt?", "신고 접수할게요. 카드는 벌써 정지했어요?"),
          M("네, 그리고 보험용 확인서가 필요하다고 하세요", "Ja. Ich brauche eine Bestätigung für die Versicherung.", "Ja und ich brauche eine Bestätigung", "Ja ich brauche eine Bestätigung für die Versicherung"),
          T("Kein Problem, die bekommen Sie gleich.", "문제없어요, 바로 드릴게요."),
        ] },
        { title: "열쇠를 두고 나왔어요", scene: "집 열쇠 없이 문이 잠겼어요. 이웃에게 도움을 청해요", keywords: [["ausgesperrt", "문이 잠겨 못 들어가는"], ["der Schlüsseldienst", "열쇠 수리 서비스"], ["die Telefonnummer", "전화번호"], ["helfen", "돕다"]], lines: [
          M("이웃에게 열쇠를 두고 문을 닫았다고 말해 보세요", "Entschuldigung, ich habe mich ausgesperrt.", "Ich habe mich ausgesperrt", "Ich habe meinen Schlüssel in der Wohnung vergessen"),
          T("Oh nein! Hat jemand einen Ersatzschlüssel?", "어머! 누가 예비 열쇠 가지고 있어요?"),
          M("집주인이 가지고 있는데 전화번호가 없다고 말해 보세요", "Der Vermieter hat einen, aber ich habe seine Nummer nicht.", "Der Vermieter aber ich habe die Nummer nicht", "Mein Vermieter hat einen Schlüssel aber ich habe seine Telefonnummer nicht"),
          T("Ich habe seine Nummer. Ich rufe ihn an.", "제가 번호 있어요. 전화해 볼게요."),
          M("정말 고맙다고 말해 보세요", "Vielen, vielen Dank! Das ist sehr nett.", "Vielen Dank das ist sehr nett", "Danke sehr nett"),
          T("Er kommt in einer halben Stunde. Möchten Sie solange einen Tee?", "30분 뒤에 온대요. 그동안 차 한잔 하실래요?"),
          M("네, 좋다고 하세요", "Ja, sehr gern!", "Gerne", "Ja gern danke"),
        ] },
      ],
    },

    /* ───────────── 미술·공예 ───────────── */
    museum: {
      base: { title: "티켓 사기", scene: "미술관 매표소에서 학생 할인 티켓을 사요", keywords: [["ermäßigt", "할인된"], ["der Studentenausweis", "학생증"], ["fotografieren", "사진 찍다"], ["die Führung", "가이드 투어"]] },
      more: [
        { title: "작품에 대해 묻기", scene: "전시장에서 직원에게 작품에 대해 물어봐요", keywords: [["das Werk", "작품"], ["der Künstler / die Künstlerin", "작가"], ["entstehen", "만들어지다"], ["die Leihgabe", "대여 작품"]], lines: [
          M("이 작품의 작가가 누구인지 물어보세요", "Entschuldigung, von wem ist dieses Werk?", "Wer hat dieses Werk gemacht", "Von wem ist das Bild"),
          T("Das ist von Paula Modersohn-Becker.", "파울라 모더존베커의 작품이에요."),
          M("언제 만들어진 건지 물어보세요", "Wann ist es entstanden?", "Wann wurde es gemalt", "Aus welchem Jahr ist es"),
          T("Um 1906, kurz vor ihrem Tod.", "1906년쯤, 그녀가 세상을 떠나기 직전이에요."),
          M("이 미술관 소장품인지 물어보세요", "Gehört das Bild zur Sammlung des Museums?", "Gehört es zur Sammlung", "Ist das aus der Sammlung"),
          T("Nein, es ist eine Leihgabe aus Bremen.", "아니요, 브레멘에서 빌려 온 작품이에요."),
          M("색이 정말 강렬하다고 감상을 말해 보세요", "Die Farben wirken sehr kräftig.", "Die Farben sind sehr kräftig", "Die Farben sind wirklich stark"),
          T("Ja, genau das macht ihre Arbeit so besonders.", "네, 바로 그게 그녀의 작품을 특별하게 만들어요."),
        ] },
        { title: "뮤지엄숍에서", scene: "전시 도록을 사려고 해요", keywords: [["der Katalog", "도록"], ["der Kunstdruck", "아트 프린트"], ["vorrätig", "재고가 있는"], ["bestellen", "주문하다"]], lines: [
          T("Kann ich Ihnen helfen?", "도와드릴까요?"),
          M("이번 전시 도록이 있는지 물어보세요", "Haben Sie den Katalog zur aktuellen Ausstellung?", "Gibt es einen Katalog zur Ausstellung", "Haben Sie den Ausstellungskatalog"),
          T("Ja, auf Deutsch oder Englisch?", "네, 독일어판이요, 영어판이요?"),
          M("독일어판으로 달라고 하세요", "Auf Deutsch, bitte.", "Den deutschen bitte", "Deutsch bitte"),
          T("Gern. Er kostet 39 Euro.", "네. 39유로예요."),
          M("이 그림의 아트 프린트도 있는지 물어보세요", "Gibt es auch einen Kunstdruck von diesem Bild?", "Haben Sie einen Kunstdruck von diesem Bild"),
          T("Leider ist er nicht mehr vorrätig, aber wir können ihn bestellen.", "아쉽게도 재고는 없지만 주문해 드릴 수 있어요."),
          M("그럼 주문해 달라고 하세요", "Dann bestelle ich ihn bitte.", "Ja bitte bestellen Sie ihn", "Dann bitte bestellen"),
        ] },
      ],
    },

    werkstatt: {
      base: { title: "도예 수업 문의", scene: "도예 공방에 수업을 문의해요", keywords: [["die Töpferei", "도예 공방"], ["die Drehscheibe", "물레"], ["töpfern", "도자기를 빚다"], ["der Fortgeschrittenenkurs", "중급반"]] },
      more: [
        { title: "가마 사용하기", scene: "공방 마스터에게 소성 일정을 물어봐요", keywords: [["der Brennofen", "가마"], ["brennen", "굽다(소성)"], ["glasieren", "유약을 바르다"], ["trocknen", "말리다"]], lines: [
          M("내 그릇들을 언제 구울 수 있는지 물어보세요", "Wann kann ich meine Schalen brennen?", "Wann werden meine Schalen gebrannt", "Wann kann ich die Schalen brennen"),
          T("Sind sie schon ganz trocken?", "완전히 말랐나요?"),
          M("거의 다 말랐다고 말해 보세요", "Sie sind fast trocken.", "Fast", "Sie sind fast ganz trocken"),
          T("Dann kommen sie Donnerstag in den Schrühbrand.", "그럼 목요일에 초벌에 들어가요."),
          M("유약은 언제 바를 수 있는지 물어보세요", "Und wann kann ich sie glasieren?", "Wann kann ich glasieren", "Wann kann ich die Glasur auftragen"),
          T("Nächste Woche. Der Glasurbrand ist bei 1240 Grad.", "다음 주요. 재벌은 1240도로 해요."),
          M("어떤 유약을 쓸 수 있는지 물어보세요", "Welche Glasuren kann ich benutzen?", "Welche Glasuren gibt es"),
          T("Alle im Regal links. Die blaue Seladonglasur ist sehr beliebt.", "왼쪽 선반에 있는 거 다요. 청자 유약이 아주 인기 있어요."),
        ] },
        { title: "공방 작업 공간 빌리기", scene: "개인 작업을 하려고 공방 자리를 빌려요", keywords: [["der Arbeitsplatz", "작업 자리"], ["mieten", "빌리다"], ["das Werkzeug", "공구"], ["die Werkstattordnung", "공방 규칙"]], lines: [
          T("Hallo! Was kann ich für dich tun?", "안녕! 뭘 도와줄까?"),
          M("작업 자리를 한 달 빌리고 싶다고 말해 보세요", "Ich möchte einen Arbeitsplatz für einen Monat mieten.", "Ich möchte einen Arbeitsplatz mieten", "Kann ich einen Arbeitsplatz für einen Monat mieten"),
          T("Klar. Das kostet 120 Euro im Monat.", "그럼. 한 달에 120유로야."),
          M("공구도 포함인지 물어보세요", "Ist das Werkzeug inklusive?", "Kann ich das Werkzeug benutzen", "Sind die Werkzeuge dabei"),
          T("Ja, aber die Kreissäge nur nach einer Einweisung.", "응, 근데 원형 톱은 사용 교육 받은 후에만 돼."),
          M("교육은 언제 받을 수 있는지 물어보세요", "Wann kann ich die Einweisung machen?", "Wann ist die Einweisung"),
          T("Samstag um 10. Und bitte lies die Werkstattordnung.", "토요일 10시. 그리고 공방 규칙 꼭 읽어 줘."),
          M("알겠다며 토요일에 오겠다고 하세요", "Mach ich! Dann bis Samstag.", "Okay bis Samstag", "Alles klar bis Samstag"),
        ] },
      ],
    },

    material: {
      base: { title: "수채화 종이 사기", scene: "화방에서 수채화 종이를 골라요", keywords: [["das Aquarellpapier", "수채화 종이"], ["rau / satiniert", "황목 / 세목"], ["der Unterschied", "차이"], ["glatt", "매끄러운"]] },
      more: [
        { title: "물감 고르기", scene: "유화 물감과 붓을 사요", keywords: [["die Ölfarbe", "유화 물감"], ["der Pinsel", "붓"], ["deckend", "불투명한"], ["lichtecht", "내광성 있는"]], lines: [
          M("유화 물감을 찾는다고 말해 보세요", "Ich suche Ölfarben.", "Wo finde ich Ölfarben", "Ich suche Ölfarbe"),
          T("Studien- oder Künstlerqualität?", "학생용이요, 전문가용이요?"),
          M("전문가용이라고 말해 보세요", "Künstlerqualität, bitte.", "Künstlerqualität", "Die Künstlerqualität bitte"),
          T("Diese Marke ist sehr lichtecht und gut deckend.", "이 브랜드는 내광성이 좋고 은폐력도 좋아요."),
          M("울트라마린 블루가 있는지 물어보세요", "Haben Sie Ultramarinblau?", "Gibt es Ultramarinblau"),
          T("Ja, hier. Brauchen Sie auch Pinsel?", "네, 여기요. 붓도 필요하세요?"),
          M("네, 넓은 평붓 하나가 필요하다고 하세요", "Ja, ich brauche einen breiten Flachpinsel.", "Ja einen breiten Flachpinsel", "Ja einen Flachpinsel bitte"),
          T("Borste oder Synthetik?", "돈모요, 합성모요?"),
          M("돈모로 달라고 하세요", "Borste, bitte.", "Borstenpinsel bitte", "Borste"),
        ] },
        { title: "점토 주문하기", scene: "공예 재료상에 점토를 대량 주문해요", keywords: [["der Ton", "점토"], ["das Steinzeug", "석기질"], ["die Brenntemperatur", "소성 온도"], ["liefern", "배송하다"]], lines: [
          T("Keramikbedarf Müller, was kann ich für Sie tun?", "뮐러 도예 재료입니다, 무엇을 도와드릴까요?"),
          M("석기질 점토를 20kg 주문하고 싶다고 말해 보세요", "Ich möchte 20 Kilo Steinzeugton bestellen.", "Ich möchte zwanzig Kilo Steinzeugton bestellen", "Ich hätte gern 20 Kilo Steinzeugton"),
          T("Gern. Mit oder ohne Schamotte?", "네. 샤모트 들어간 걸로요, 안 들어간 걸로요?"),
          M("물레용이라 샤모트 없이 달라고 하세요", "Ohne Schamotte, ich arbeite an der Drehscheibe.", "Ohne Schamotte bitte", "Ohne Schamotte für die Drehscheibe"),
          T("Gut. Dieser Ton brennt bei 1200 bis 1280 Grad.", "좋아요. 이 점토는 1200~1280도에서 구워요."),
          M("배송도 되는지 물어보세요", "Können Sie den Ton auch liefern?", "Liefern Sie auch", "Ist eine Lieferung möglich"),
          T("Ja, ab 50 Euro ist die Lieferung kostenlos.", "네, 50유로 이상이면 무료 배송이에요."),
          M("그럼 배송해 달라고 하세요", "Super, dann liefern Sie bitte.", "Dann bitte liefern", "Gut dann bitte mit Lieferung"),
        ] },
      ],
    },

    kritik: {
      base: { title: "내 작품 발표", scene: "크리틱 시간에 내 작품을 설명해요", keywords: [["es geht um", "~에 관한 것이다"], ["das Material", "재료"], ["die Oberfläche", "표면"], ["die Absicht", "의도"]] },
      more: [
        { title: "동료 작품에 피드백하기", scene: "같은 수업 친구의 회화 작품에 의견을 말해요", keywords: [["die Komposition", "구도"], ["wirken", "~한 인상을 주다"], ["der Kontrast", "대비"], ["vorschlagen", "제안하다"]], lines: [
          T("Was sagst du zu meinem Bild?", "내 그림 어떻게 생각해?"),
          M("구도가 아주 흥미롭다고 말해 보세요", "Die Komposition finde ich sehr spannend.", "Die Komposition ist sehr interessant", "Ich finde die Komposition spannend"),
          T("Danke! Und die Farben?", "고마워! 색은?"),
          M("왼쪽이 조금 어두워 보인다고 말해 보세요", "Die linke Seite wirkt etwas dunkel.", "Links wirkt es etwas dunkel", "Die linke Seite ist ein bisschen dunkel"),
          T("Hm, stimmt. Was würdest du ändern?", "음, 맞아. 너라면 뭘 바꾸겠어?"),
          M("대비를 더 강하게 하자고 제안해 보세요", "Ich würde den Kontrast stärker machen.", "Vielleicht mehr Kontrast", "Ich würde mehr Kontrast machen"),
          T("Gute Idee. Und sonst?", "좋은 생각이야. 그 밖엔?"),
          M("전체적으로 아주 마음에 든다고 말해 보세요", "Insgesamt gefällt mir das Bild sehr gut.", "Insgesamt gefällt es mir sehr", "Mir gefällt das Bild insgesamt sehr gut"),
        ] },
        { title: "교수님 면담", scene: "교수님과 다음 작업 방향을 이야기해요", keywords: [["die Weiterentwicklung", "발전"], ["der Maßstab", "스케일, 크기"], ["experimentieren", "실험하다"], ["die Ausstellung", "전시"]], lines: [
          T("Wie möchtest du an deiner Serie weiterarbeiten?", "네 시리즈를 어떻게 이어 가고 싶어?"),
          M("더 큰 스케일로 작업하고 싶다고 말해 보세요", "Ich möchte in einem größeren Maßstab arbeiten.", "Ich möchte größer arbeiten", "Ich möchte die Arbeiten größer machen"),
          T("Gut. Welche Materialien stellst du dir vor?", "좋아. 어떤 재료를 생각해?"),
          M("도자기와 금속을 섞어 실험하고 싶다고 말해 보세요", "Ich möchte mit Keramik und Metall experimentieren.", "Keramik und Metall", "Ich will Keramik mit Metall kombinieren"),
          T("Spannend. Das ist technisch aber nicht einfach.", "흥미롭네. 근데 기술적으로 쉽지 않아."),
          M("금속 공방 수업도 들을 거라고 말해 보세요", "Deshalb besuche ich auch einen Kurs in der Metallwerkstatt.", "Ich mache einen Kurs in der Metallwerkstatt", "Ich besuche einen Metallkurs"),
          T("Sehr gut. Vielleicht kannst du die Serie im Rundgang zeigen.", "아주 좋아. 어쩌면 학기말 전시(룬트강)에서 보여 줄 수 있겠다."),
          M("그게 목표라고 말해 보세요", "Das ist genau mein Ziel!", "Das ist mein Ziel", "Ja das ist mein Ziel"),
        ] },
      ],
    },

    mappe: {
      base: { title: "입학 면접", scene: "미대 입학 포트폴리오 면접을 봐요", keywords: [["das Kunsthandwerk", "공예"], ["die Klasse", "(교수의) 반/클래스"], ["normalerweise", "보통"], ["die Skizze", "스케치"]] },
      more: [
        { title: "포트폴리오 설명하기", scene: "면접관에게 포트폴리오의 한 작품을 설명해요", keywords: [["die Mappe", "포트폴리오"], ["die Serie", "연작"], ["die Technik", "기법"], ["inspirieren", "영감을 주다"]], lines: [
          T("Erzählen Sie uns etwas über diese Arbeit.", "이 작품에 대해 이야기해 주세요."),
          M("다섯 점짜리 연작의 일부라고 말해 보세요", "Sie ist Teil einer Serie aus fünf Arbeiten.", "Das ist Teil einer Serie aus fünf Arbeiten", "Das gehört zu einer Serie von fünf Arbeiten"),
          T("Welche Technik haben Sie verwendet?", "어떤 기법을 썼나요?"),
          M("상감 기법을 썼다고 말해 보세요", "Ich habe die Einlegetechnik verwendet.", "Ich habe mit Einlegetechnik gearbeitet", "Einlegetechnik"),
          T("Was hat Sie dazu inspiriert?", "무엇에서 영감을 받았나요?"),
          M("한국 전통 청자에서 영감을 받았다고 말해 보세요", "Mich hat die traditionelle koreanische Seladonkeramik inspiriert.", "Koreanisches Seladon hat mich inspiriert", "Die traditionelle koreanische Keramik"),
          T("Interessant. Wie lange haben Sie daran gearbeitet?", "흥미롭네요. 얼마나 작업했나요?"),
          M("약 4개월이라고 말해 보세요", "Ungefähr vier Monate.", "Etwa vier Monate", "Ich habe ungefähr vier Monate daran gearbeitet"),
        ] },
        { title: "앞으로의 계획", scene: "면접 마지막에 학업 계획을 물어봐요", keywords: [["das Ziel", "목표"], ["sich entwickeln", "발전하다"], ["die Werkstatt", "작업실"], ["die Frage", "질문"]], lines: [
          T("Was möchten Sie in den nächsten Jahren erreichen?", "앞으로 몇 년 동안 무엇을 이루고 싶나요?"),
          M("자기만의 조형 언어를 발전시키고 싶다고 말해 보세요", "Ich möchte meine eigene künstlerische Sprache entwickeln.", "Ich möchte meine eigene Formensprache entwickeln", "Ich will meine eigene Sprache entwickeln"),
          T("Und warum gerade Deutschland?", "왜 하필 독일인가요?"),
          M("공방 시설과 공예 전통이 좋아서라고 말해 보세요", "Wegen der guten Werkstätten und der Handwerkstradition.", "Weil die Werkstätten hier sehr gut sind", "Wegen der Werkstätten und der Tradition"),
          T("Haben Sie noch Fragen an uns?", "저희에게 질문 있나요?"),
          M("1학년 때 작업실을 쓸 수 있는지 물어보세요", "Kann man im ersten Jahr schon die Werkstätten nutzen?", "Kann ich im ersten Jahr die Werkstätten benutzen", "Darf man im ersten Jahr in die Werkstatt"),
          T("Ja, nach den Einführungskursen.", "네, 입문 수업을 들은 뒤에요."),
          M("감사하다고 인사해 보세요", "Vielen Dank für das Gespräch!", "Vielen Dank", "Danke für das Gespräch"),
        ] },
      ],
    },

    kunstmarkt: {
      base: { title: "머그컵 판매", scene: "공예 마켓 부스에서 손님에게 컵을 팔아요", keywords: [["handgemacht", "수제의"], ["spülmaschinenfest", "식기세척기 사용 가능한"], ["verpacken", "포장하다"], ["das Geschenk", "선물"]] },
      more: [
        { title: "가격 흥정", scene: "손님이 여러 개를 사면서 할인을 부탁해요", keywords: [["der Rabatt", "할인"], ["zusammen", "합쳐서"], ["das Unikat", "하나뿐인 작품"], ["bar zahlen", "현금으로 내다"]], lines: [
          T("Wenn ich drei Schalen nehme, bekomme ich dann einen Rabatt?", "그릇 세 개 사면 할인돼요?"),
          M("세 개면 합쳐서 70유로에 주겠다고 말해 보세요", "Für drei Schalen mache ich Ihnen 70 Euro zusammen.", "Zusammen 70 Euro", "Drei Schalen zusammen für 70 Euro"),
          T("Hm, und 65?", "음, 65는요?"),
          M("모두 하나뿐인 작품이라 70이 최선이라고 말해 보세요", "Das sind alles Unikate, 70 ist wirklich mein bester Preis.", "70 ist mein bester Preis", "Alles Unikate 70 Euro ist der beste Preis"),
          T("Na gut, einverstanden! Kann ich mit Karte zahlen?", "좋아요, 그렇게 하죠! 카드 돼요?"),
          M("죄송하지만 현금이나 페이팔만 된다고 하세요", "Leider nur bar oder mit PayPal.", "Nur bar oder PayPal", "Leider nur Bargeld oder PayPal"),
          T("Kein Problem, ich zahle bar.", "괜찮아요, 현금으로 낼게요."),
          M("고맙다며 잘 포장해 주겠다고 하세요", "Danke! Ich packe sie Ihnen gut ein.", "Danke ich verpacke sie gut", "Vielen Dank ich packe sie gut ein"),
        ] },
        { title: "작업 과정 설명하기", scene: "관심 있는 손님이 어떻게 만들었는지 물어요", keywords: [["drehen", "물레로 빚다"], ["die Glasur", "유약"], ["der Brand", "소성"], ["das Atelier", "작업실"]], lines: [
          T("Wie haben Sie diese Vase gemacht?", "이 꽃병 어떻게 만드셨어요?"),
          M("물레로 빚었다고 말해 보세요", "Ich habe sie auf der Drehscheibe gedreht.", "Auf der Drehscheibe", "Ich habe sie an der Drehscheibe gemacht"),
          T("Und diese Farbe? Die ist wunderschön!", "이 색은요? 정말 예뻐요!"),
          M("직접 만든 유약이라고 말해 보세요", "Das ist eine Glasur, die ich selbst gemischt habe.", "Die Glasur habe ich selbst gemacht", "Das ist meine eigene Glasur"),
          T("Wie lange dauert so eine Vase?", "이런 꽃병 하나 만드는 데 얼마나 걸려요?"),
          M("말리고 두 번 구워서 약 3주 걸린다고 말해 보세요", "Mit Trocknen und zwei Bränden etwa drei Wochen.", "Ungefähr drei Wochen", "Etwa drei Wochen mit zwei Bränden"),
          T("Haben Sie ein Atelier, das man besuchen kann?", "방문할 수 있는 작업실 있어요?"),
          M("네, 명함을 드리겠다고 하세요", "Ja! Hier ist meine Visitenkarte.", "Ja hier ist meine Karte", "Ja hier meine Visitenkarte"),
        ] },
      ],
    },

    auftrag: {
      base: { title: "카페 식기 의뢰", scene: "카페 사장님이 수제 식기를 의뢰해요", keywords: [["die Anfrage", "문의"], ["benötigen", "필요로 하다"], ["der Kostenvoranschlag", "견적"], ["die Lieferzeit", "납기"]] },
      more: [
        { title: "단체전 참여 제안", scene: "갤러리 큐레이터가 단체전 참가를 제안해요", keywords: [["die Gruppenausstellung", "단체전"], ["der Kurator / die Kuratorin", "큐레이터"], ["einreichen", "제출하다"], ["die Provision", "수수료(판매)"]], lines: [
          T("Wir planen eine Gruppenausstellung zum Thema Erde. Hätten Sie Interesse?", "'흙'을 주제로 단체전을 기획하고 있어요. 관심 있으세요?"),
          M("큰 관심이 있다며 언제인지 물어보세요", "Ja, sehr gern! Wann findet die Ausstellung statt?", "Ja sehr wann ist die Ausstellung", "Sehr gern wann findet sie statt"),
          T("Im September. Bis Ende Juni bräuchten wir Ihr Konzept.", "9월이요. 6월 말까지 콘셉트가 필요해요."),
          M("몇 점을 제출해야 하는지 물어보세요", "Wie viele Arbeiten soll ich einreichen?", "Wie viele Arbeiten brauchen Sie"),
          T("Drei bis fünf Arbeiten wären ideal.", "3점에서 5점이 이상적이에요."),
          M("판매되면 수수료가 얼마인지 물어보세요", "Wie hoch ist die Provision bei einem Verkauf?", "Wie hoch ist die Provision", "Wie viel Provision nehmen Sie"),
          T("Wir nehmen 30 Prozent.", "30퍼센트를 받아요."),
          M("좋다며 다음 주까지 콘셉트를 보내겠다고 하세요", "Einverstanden. Ich schicke Ihnen das Konzept nächste Woche.", "Gut ich schicke das Konzept nächste Woche", "Okay ich schicke Ihnen nächste Woche mein Konzept"),
        ] },
        { title: "납기 조율하기", scene: "의뢰처에 납기를 늦춰야 한다고 메일 대신 전화해요", keywords: [["sich verzögern", "지연되다"], ["der Brennfehler", "소성 불량"], ["verschieben", "미루다"], ["Verständnis", "이해"]], lines: [
          T("Hallo Frau Kim! Wie läuft es mit dem Geschirr?", "안녕하세요, 김 작가님! 식기 작업은 잘 되고 있어요?"),
          M("소성 불량 때문에 납품이 늦어진다고 말해 보세요", "Leider verzögert sich die Lieferung wegen eines Brennfehlers.", "Die Lieferung verzögert sich leider", "Wegen eines Brennfehlers verzögert sich die Lieferung"),
          T("Oh, wie lange denn?", "아, 얼마나요?"),
          M("약 2주 정도라고 말해 보세요", "Ungefähr zwei Wochen.", "Etwa zwei Wochen", "Circa zwei Wochen"),
          T("Hm, die Eröffnung ist in drei Wochen …", "음, 오픈이 3주 뒤인데요…"),
          M("오픈 전에 일부를 먼저 보내 줄 수 있다고 제안해 보세요", "Ich kann Ihnen einen Teil schon vor der Eröffnung liefern.", "Ich kann einen Teil vorher liefern", "Ich liefere einen Teil vor der Eröffnung"),
          T("Das wäre gut. Vielleicht die Tassen zuerst?", "그럼 좋겠네요. 컵부터 먼저요?"),
          M("네, 컵은 다음 주에 보내겠다며 이해해 줘서 고맙다고 하세요", "Ja, die Tassen schicke ich nächste Woche. Danke für Ihr Verständnis!", "Ja die Tassen kommen nächste Woche danke für Ihr Verständnis", "Die Tassen schicke ich nächste Woche danke"),
        ] },
      ],
    },
  };

  /* 각 상황에 dialogues 배열 붙이기: [기본 대화, ...추가 대화] */
  (window.SITUATIONS || []).forEach((s) => {
    const d = window.DIALOGUES[s.id] || {};
    const base = Object.assign({ title: "기본 대화", scene: s.desc, keywords: [] }, s.baseInfo, d.base, { lines: s.dialogue });
    s.dialogues = [base].concat(d.more || [], s.moreDialogues || []);
  });
})();
