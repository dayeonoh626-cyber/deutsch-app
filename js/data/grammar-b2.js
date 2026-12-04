/* 추가 문법 레슨 (B1 작품 설명 · B2) + 레슨 순서 정리 */
GRAMMAR.push(
  {
    id: "bildbeschreibung", level: "B1", emoji: "🖼️", title: "작품 설명·비평 표현", sub: "미술 전공자를 위한 Redemittel",
    sections: [
      { h: "작품 소개하기", p: ["작품을 설명할 때는 <b>기본 정보 → 보이는 것 → 조형 요소 → 해석·느낌</b> 순서로 말하면 자연스러워요."],
        examples: [["Das Werk heißt „Stille“ und ist 2023 entstanden.", "작품 제목은 '고요'이고 2023년에 제작되었습니다."], ["Es handelt sich um eine Keramikskulptur.", "이것은 도자 조각 작품입니다."], ["Die Arbeit besteht aus drei Teilen.", "이 작업은 세 부분으로 이루어져 있습니다."], ["Ich habe mit Steinzeug und einer matten Glasur gearbeitet.", "석기 점토와 무광 유약으로 작업했습니다."]] },
      { h: "위치와 구도 말하기", p: ["<b>im Vordergrund</b> 전경에 · <b>im Hintergrund</b> 배경에 · <b>in der Mitte</b> 가운데에 · <b>links oben / rechts unten</b> 왼쪽 위 / 오른쪽 아래 · <b>am Rand</b> 가장자리에"],
        examples: [["Im Vordergrund sieht man eine Frau.", "전경에 한 여자가 보입니다."], ["Links oben befindet sich ein heller Fleck.", "왼쪽 위에 밝은 얼룩이 있습니다."], ["Die Komposition ist symmetrisch aufgebaut.", "구도는 대칭으로 짜여 있습니다."]] },
      { h: "해석·의견 말하기", p: ["<b>Das Bild wirkt</b> + 형용사 (~한 인상을 준다) · <b>Es erinnert mich an</b> + 4격 (~을 떠올리게 한다) · <b>Der Künstler möchte damit zeigen, dass …</b> · <b>Mir gefällt besonders …</b> · <b>Ich finde die Farbwahl …</b>"],
        examples: [["Das Bild wirkt ruhig und melancholisch.", "그림은 차분하고 쓸쓸한 인상을 준다."], ["Die Form erinnert mich an eine Welle.", "그 형태는 파도를 떠올리게 한다."], ["Mit der rauen Oberfläche möchte ich Spuren der Zeit zeigen.", "거친 표면으로 시간의 흔적을 보여 주고 싶었습니다."]],
        tip: "wirken(~한 인상을 주다)은 비평에서 정말 자주 써요: Die Farben wirken warm / kühl / harmonisch / kräftig." },
    ],
    exercises: [
      { t: "c", q: "Das Bild ___ sehr ruhig.", ko: "그 그림은 아주 차분한 인상을 준다.", o: ["wirkt", "macht", "sieht", "gibt"], a: 0, e: "'~한 인상을 주다'는 <b>wirken</b>." },
      { t: "c", q: "___ Hintergrund sieht man Berge.", ko: "배경에 산이 보인다.", o: ["Am", "Im", "Auf", "Zum"], a: 1, e: "<b>im</b> Hintergrund / im Vordergrund." },
      { t: "w", q: "Die Form erinnert mich ___ einen Baum.", ko: "그 형태는 나무를 떠올리게 한다.", a: ["an"], e: "erinnern <b>an</b> + 4격." },
      { t: "c", q: "Es handelt sich ___ eine Radierung.", ko: "이것은 에칭 작품이다.", o: ["um", "an", "für", "über"], a: 0, e: "es handelt sich <b>um</b> + 4격 = ~이다(~에 관한 것이다)." },
      { t: "w", q: "Die Installation ___ aus Glas und Holz. (bestehen)", ko: "그 설치 작품은 유리와 나무로 이루어져 있다.", a: ["besteht"], e: "bestehen aus = ~로 이루어져 있다 → <b>besteht</b>." },
      { t: "c", q: "Das Werk ist 2024 ___.", ko: "그 작품은 2024년에 제작되었다.", o: ["entstanden", "entsteht", "gemacht worden ist", "entstehen"], a: 0, e: "entstehen(생겨나다)의 현재완료: ist … <b>entstanden</b>." },
    ],
  },
  {
    id: "plusquam", level: "B2", emoji: "⏮️", title: "과거완료", sub: "hatte/war + 과거분사",
    sections: [
      { h: "과거보다 더 이전", p: ["과거의 어떤 시점보다 <b>먼저</b> 일어난 일은 과거완료로 말해요. <b>hatte / war</b> + 과거분사. 주로 <b>nachdem</b>(~한 후에)과 함께 써요."],
        examples: [["Nachdem ich die Vase gebrannt hatte, glasierte ich sie.", "꽃병을 소성한 후에 유약을 발랐다."], ["Als ich ankam, war der Zug schon abgefahren.", "내가 도착했을 때 기차는 이미 떠나 있었다."], ["Sie hatte vorher nie Keramik gemacht.", "그녀는 그 전에 도자기를 해 본 적이 없었다."]],
        tip: "nachdem 절이 과거완료면, 주절은 과거형(또는 현재완료)이에요." },
    ],
    exercises: [
      { t: "c", q: "Nachdem er gegessen ___, ging er spazieren.", ko: "그는 밥을 먹은 후 산책하러 갔다.", o: ["hat", "hatte", "war", "ist"], a: 1, e: "essen은 haben 동사 → 과거완료 <b>hatte</b>." },
      { t: "c", q: "Als wir kamen, ___ die Vernissage schon begonnen.", ko: "우리가 왔을 때 오프닝은 이미 시작돼 있었다.", o: ["war", "hatte", "ist", "hat"], a: 1, e: "beginnen은 haben 동사 → <b>hatte</b> … begonnen." },
      { t: "w", q: "Sie ___ schon nach Hause gegangen. (sein, 과거)", ko: "그녀는 이미 집에 간 뒤였다.", a: ["war"], e: "gehen(이동) → sein → 과거완료 <b>war</b>." },
      { t: "c", q: "Nachdem ich das Formular ___ hatte, schickte ich es ab.", ko: "서식을 작성한 후 보냈다.", o: ["ausgefüllt", "ausfüllen", "ausgefüllte", "gefüllt aus"], a: 0, e: "분리동사 과거분사 <b>ausgefüllt</b>." },
      { t: "w", q: "Ich ___ ihn vorher nie gesehen. (haben, 과거)", ko: "나는 그를 그전에 본 적이 없었다.", a: ["hatte"], e: "sehen → haben → <b>hatte</b> … gesehen." },
    ],
  },
  {
    id: "passiv-modal", level: "B2", emoji: "🧰", title: "조동사 + 수동태", sub: "muss gebrannt werden",
    sections: [
      { h: "조동사 + 과거분사 + werden(원형)", p: ["'~되어야 한다, ~될 수 있다'는 조동사를 2번째 자리에, 문장 끝에 <b>과거분사 + werden</b>을 둬요.", "과거: <b>musste … gemacht werden</b> · 종속절: …, dass das Stück noch <b>geschliffen werden muss</b>"],
        examples: [["Die Glasur muss dünn aufgetragen werden.", "유약은 얇게 발라야 한다."], ["Das Werk kann leider nicht verkauft werden.", "그 작품은 아쉽게도 판매될 수 없다."], ["Die Leinwand sollte vorher grundiert werden.", "캔버스는 미리 밑칠해 두는 게 좋다."]] },
      { h: "수동태 대체 표현", p: ["<b>sich lassen</b> + 원형: Das lässt sich reparieren. (수리할 수 있다) · <b>sein + zu</b> + 원형: Das ist leicht zu verstehen. (이해하기 쉽다) · <b>-bar</b> 형용사: machbar, waschbar"] },
    ],
    exercises: [
      { t: "c", q: "Der Ton muss gut geknetet ___.", ko: "점토는 잘 반죽되어야 한다.", o: ["wird", "werden", "worden", "wurde"], a: 1, e: "조동사 수동 → 끝에 <b>werden</b> 원형." },
      { t: "c", q: "Das Fenster ___ nicht geöffnet werden.", ko: "그 창문은 열 수 없다.", o: ["kann", "wird", "ist", "hat"], a: 0, e: "조동사 <b>kann</b> + geöffnet werden." },
      { t: "w", q: "Die Rechnung muss bis Freitag ___ werden. (bezahlen)", ko: "청구서는 금요일까지 지불되어야 한다.", a: ["bezahlt"], e: "과거분사 <b>bezahlt</b> (be- 비분리, ge- 없음)." },
      { t: "c", q: "Das Problem lässt sich leicht ___.", ko: "그 문제는 쉽게 해결할 수 있다.", o: ["lösen", "gelöst", "zu lösen", "löst"], a: 0, e: "sich lassen + <b>원형</b>." },
      { t: "c", q: "Der Text ist schwer ___.", ko: "그 글은 이해하기 어렵다.", o: ["verstehen", "zu verstehen", "verstanden", "zu verstanden"], a: 1, e: "sein + <b>zu</b> 부정사." },
    ],
  },
  {
    id: "konjunktiv1", level: "B2", emoji: "🗞️", title: "접속법 1식 (간접화법)", sub: "Er sagt, er sei krank",
    sections: [
      { h: "남의 말을 옮길 때", p: ["뉴스·기사·보고서에서 <b>다른 사람의 말을 중립적으로 전달</b>할 때 접속법 1식을 써요. 주로 3인칭 단수 형태가 쓰여요: 어간 + <b>-e</b>."],
        table: { head: ["원형", "er/sie/es (접속법 1식)"], rows: [["sein", "sei"], ["haben", "habe"], ["können", "könne"], ["werden", "werde"], ["kommen", "komme"], ["wissen", "wisse"]] },
        examples: [["Der Künstler sagt, er sei mit der Ausstellung zufrieden.", "작가는 전시에 만족한다고 말한다."], ["Die Ministerin erklärte, man habe keine andere Wahl.", "장관은 다른 선택지가 없다고 설명했다."], ["Laut Zeitung werde das Museum renoviert.", "신문에 따르면 미술관이 보수될 것이라고 한다."]],
        tip: "접속법 1식이 직설법과 똑같으면(예: sie haben) 접속법 2식을 대신 써요: Sie sagen, sie hätten keine Zeit." },
    ],
    exercises: [
      { t: "c", q: "Er sagt, er ___ krank.", ko: "그는 아프다고 말한다.", o: ["ist", "sei", "wäre", "sein"], a: 1, e: "sein의 접속법 1식 → <b>sei</b>." },
      { t: "c", q: "Sie behauptet, sie ___ keine Zeit.", ko: "그녀는 시간이 없다고 주장한다.", o: ["hat", "habe", "hätte", "haben"], a: 1, e: "haben 접속법 1식 3인칭 → <b>habe</b>." },
      { t: "w", q: "Der Kurator meint, das Werk ___ wichtig. (sein)", ko: "큐레이터는 그 작품이 중요하다고 본다.", a: ["sei"], e: "→ <b>sei</b>." },
      { t: "c", q: "Die Firma teilte mit, sie ___ das Produkt verbessern.", ko: "회사는 제품을 개선하겠다고 발표했다.", o: ["wird", "werde", "würde", "werden"], a: 1, e: "werden 접속법 1식 → <b>werde</b>." },
      { t: "c", q: "Die Studenten sagen, sie ___ keine Lust.", ko: "학생들은 의욕이 없다고 말한다.", o: ["haben", "habe", "hätten", "hatten"], a: 2, e: "sie haben은 직설법과 같아서 접속법 2식 <b>hätten</b>으로." },
    ],
  },
  {
    id: "partizip", level: "B2", emoji: "🪡", title: "분사의 형용사적 용법", sub: "die glasierte Schale · das trocknende Bild",
    sections: [
      { h: "현재분사와 과거분사를 형용사처럼", p: ["<b>현재분사</b>(원형 + d): '~하고 있는' — das <b>trocknende</b> Bild (마르고 있는 그림)", "<b>과거분사</b>: '~된' — die <b>glasierte</b> Schale (유약 처리된 볼)", "명사 앞에 오면 일반 형용사처럼 어미가 붙어요."],
        examples: [["Die handgemachten Tassen sind teuer.", "손으로 만든 컵들은 비싸다."], ["Das schlafende Kind lächelt.", "잠든 아이가 미소 짓는다."], ["die im 19. Jahrhundert gebaute Brücke", "19세기에 지어진 다리 (확장된 분사 구문)"]],
        tip: "신문·설명문에 나오는 '확장된 분사 구문'은 관계절로 바꿔서 읽으면 쉬워요: die im 19. Jahrhundert gebaute Brücke = die Brücke, die im 19. Jahrhundert gebaut wurde" },
    ],
    exercises: [
      { t: "c", q: "die ___ Vase (gebrochen)", ko: "깨진 꽃병", o: ["gebrochen", "gebrochene", "gebrochenen", "brechende"], a: 1, e: "die + 여성 1격 → <b>gebrochene</b>." },
      { t: "c", q: "Vorsicht vor dem ___ Hund!", ko: "짖는 개 조심!", o: ["bellende", "bellenden", "gebellten", "bellend"], a: 1, e: "현재분사 bellend + 3격 남성 어미 → <b>bellenden</b>." },
      { t: "w", q: "Ich kaufe ein ___ Bild. (signiert)", ko: "나는 서명된 그림을 산다.", a: ["signiertes"], e: "ein + 중성 4격 → <b>signiertes</b>." },
      { t: "c", q: "„die von ihr entworfene Lampe“ bedeutet:", say: "die von ihr entworfene Lampe", ko: "뜻이 같은 것은?", o: ["die Lampe, die sie entworfen hat", "die Lampe, die sie entwirft gerade", "die Lampe, die sie entwerfen will", "die Lampe, die ihr gehört"], a: 0, e: "과거분사 = 완료/수동: 그녀가 <b>디자인한</b> 조명." },
      { t: "w", q: "Die ___ Preise ärgern alle. (steigen, 현재분사)", ko: "오르는 물가가 모두를 화나게 한다.", a: ["steigenden"], e: "steigend + die 복수 → <b>steigenden</b>." },
    ],
  },
  {
    id: "n-dekl", level: "B2", emoji: "🧑‍🎨", title: "n-변화 명사", sub: "den Künstler? → den Kollegen!",
    sections: [
      { h: "1격 빼고 모두 -n / -en", p: ["일부 <b>남성</b> 명사는 1격을 제외한 모든 격에서 <b>-(e)n</b>이 붙어요. 주로 <b>-e로 끝나는 사람·동물</b>(der Kollege, der Junge, der Kunde, der Löwe)과 <b>-ent, -ant, -ist, -oge</b>(der Student, der Praktikant, der Journalist, der Biologe)."],
        table: { head: ["격", "der Kollege", "der Student"], rows: [["1격", "der Kollege", "der Student"], ["4격", "den Kollegen", "den Studenten"], ["3격", "dem Kollegen", "dem Studenten"], ["2격", "des Kollegen", "des Studenten"]] },
        examples: [["Ich frage den Kunden.", "나는 그 고객에게 묻는다."], ["Kennst du den Fotografen?", "그 사진작가 알아?"], ["Herr, Mensch, Nachbar, Name도 n-변화예요: Ich helfe dem Nachbarn.", "나는 이웃을 돕는다."]],
        tip: "der Künstler는 n-변화가 아니에요! (-er로 끝남): den Künstler, dem Künstler" },
    ],
    exercises: [
      { t: "c", q: "Ich treffe morgen ___.", ko: "나는 내일 그 동료를 만난다.", o: ["den Kollege", "den Kollegen", "der Kollegen", "dem Kollege"], a: 1, e: "n-변화: 4격 <b>den Kollegen</b>." },
      { t: "c", q: "Wir sprechen mit dem ___.", ko: "우리는 그 학생과 이야기한다.", o: ["Student", "Studenten", "Studente", "Students"], a: 1, e: "n-변화: 3격 <b>Studenten</b>." },
      { t: "w", q: "Das Atelier gehört einem ___. (der Fotograf)", ko: "그 작업실은 한 사진작가의 것이다.", a: ["Fotografen"], e: "n-변화: 3격 <b>Fotografen</b>." },
      { t: "c", q: "Kennst du den ___?", ko: "너 그 예술가 알아?", o: ["Künstler", "Künstlern", "Künstleren", "Künstlers"], a: 0, e: "Künstler는 n-변화가 아님 → <b>den Künstler</b>." },
      { t: "w", q: "Ich helfe dem ___. (der Nachbar)", ko: "나는 이웃을 돕는다.", a: ["Nachbarn"], e: "Nachbar는 n-변화 → <b>Nachbarn</b>." },
    ],
  },
  {
    id: "konnektoren", level: "B2", emoji: "🔀", title: "연결어 · 이중 접속사", sub: "je … desto · sowohl … als auch",
    sections: [
      { h: "짝으로 쓰는 접속사", p: ["<b>sowohl … als auch</b> ~도 ~도 · <b>weder … noch</b> ~도 ~도 아닌 · <b>entweder … oder</b> ~이거나 ~이거나 · <b>nicht nur … sondern auch</b> ~뿐만 아니라 ~도 · <b>zwar … aber</b> ~이긴 하지만"],
        examples: [["Ich arbeite sowohl mit Ton als auch mit Glas.", "나는 점토로도 유리로도 작업한다."], ["Ich habe weder Zeit noch Geld.", "나는 시간도 돈도 없다."], ["Das Bild ist zwar klein, aber sehr teuer.", "그 그림은 작긴 하지만 아주 비싸다."]] },
      { h: "je … desto", p: ["<b>je</b> + 비교급 (동사 끝), <b>desto/umso</b> + 비교급 + 동사 …: '~할수록 더 ~하다'"],
        examples: [["Je länger ich übe, desto besser werde ich.", "연습을 오래 할수록 실력이 늘어."], ["Je dünner die Glasur ist, umso heller wirkt die Farbe.", "유약이 얇을수록 색이 더 밝아 보인다."]] },
      { h: "부사형 연결어 (동사가 바로 뒤로!)", p: ["<b>deshalb / deswegen</b> 그래서 · <b>trotzdem</b> 그런데도 · <b>außerdem</b> 게다가 · <b>dennoch</b> 그럼에도 → 문장 첫 자리에 오면 <b>바로 뒤에 동사</b>: Deshalb <b>lerne</b> ich Deutsch."] },
    ],
    exercises: [
      { t: "c", q: "Je mehr ich lese, ___ mehr verstehe ich.", ko: "많이 읽을수록 더 많이 이해한다.", o: ["desto", "als", "so", "dann"], a: 0, e: "je … <b>desto</b>." },
      { t: "c", q: "Ich trinke ___ Kaffee noch Tee.", ko: "나는 커피도 차도 안 마신다.", o: ["entweder", "weder", "sowohl", "nicht"], a: 1, e: "<b>weder</b> … noch." },
      { t: "w", q: "Sie spricht sowohl Deutsch ___ auch Englisch.", ko: "그녀는 독일어도 영어도 한다.", a: ["als"], e: "sowohl … <b>als</b> auch." },
      { t: "c", q: "Es regnet. Trotzdem ___.", ko: "비가 온다. 그런데도 우리는 산책한다.", o: ["wir gehen spazieren", "gehen wir spazieren", "wir spazieren gehen", "spazieren wir gehen"], a: 1, e: "trotzdem이 첫 자리 → 바로 뒤에 동사: <b>gehen wir</b> spazieren." },
      { t: "c", q: "Das ist nicht nur schön, ___ auch praktisch.", ko: "그건 예쁠 뿐만 아니라 실용적이기도 하다.", o: ["aber", "sondern", "oder", "und"], a: 1, e: "nicht nur … <b>sondern</b> auch." },
      { t: "c", q: "Je früher wir anfangen, ___.", ko: "일찍 시작할수록 일찍 끝난다.", o: ["desto früher sind wir fertig", "desto früher wir sind fertig", "desto wir früher fertig sind", "desto sind wir früher fertig"], a: 0, e: "desto + 비교급 + <b>동사</b> + 주어." },
    ],
  }
);

/* 레벨별 · 배우는 순서로 정렬 */
(function () {
  const order = [
    "sein-haben", "praesens", "artikel", "akkusativ", "negation", "possessiv", "modal", "imperativ", "zeit",
    "trennbar", "dativ", "wechsel", "perfekt", "praet-basic", "komparativ", "futur",
    "nebensatz", "adjektiv", "reflexiv", "relativ", "konjunktiv2", "passiv", "zu-inf", "praeteritum", "genitiv", "bildbeschreibung",
    "plusquam", "passiv-modal", "konjunktiv1", "partizip", "n-dekl", "konnektoren",
  ];
  const rank = (g) => { const i = order.indexOf(g.id); return i < 0 ? 999 : i; };
  GRAMMAR.sort((a, b) => rank(a) - rank(b));
})();
