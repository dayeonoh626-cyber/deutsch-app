/* C1 문법 레슨 (2) — 추측 조동사, 확장 분사, 수동 대체, 완료 부정사, 격식 2격 전치사, als ob, 상관어, 양보 */
GRAMMAR.push(
  {
    id: "modal-subj", level: "C1", emoji: "🔮", title: "화법조동사의 추측·전언", sub: "Er muss krank sein · Sie soll reich sein",
    sections: [
      { h: "조동사로 '얼마나 확실한지' 말하기", p: ["화법조동사는 '해야 한다·할 수 있다' 말고도 <b>말하는 사람이 얼마나 확신하는지</b>를 나타낼 수 있어요. 뉴스·보고서·일상 대화에서 아주 자주 써요."],
        table: { head: ["조동사", "확신 정도", "뜻"], rows: [["muss", "약 90%", "틀림없이 ~일 거야"], ["dürfte", "약 75%", "아마 ~일 거야"], ["könnte / kann", "약 50%", "~일 수도 있어"], ["kann nicht", "0%", "~일 리가 없어"], ["soll", "남의 말", "~라고 한다 (소문·보도)"], ["will", "본인 말", "(본인은) ~라고 주장한다"]] },
        examples: [["Er muss krank sein, er geht nicht ans Telefon.", "전화를 안 받는 걸 보니 틀림없이 아픈 거야."], ["Das dürfte der Grund sein.", "아마 그게 이유일 거야."], ["Die Künstlerin soll sehr reich sein.", "그 작가는 아주 부자라고 한다."], ["Er will den Täter gesehen haben.", "그는 범인을 봤다고 주장한다."]] },
      { h: "과거 추측: 조동사 + 과거분사 + haben/sein", p: ["과거 일을 추측할 때는 조동사는 현재형 그대로, 뒤에 <b>완료 부정사</b>(gemacht haben / gegangen sein)를 써요."],
        examples: [["Sie muss den Zug verpasst haben.", "그녀는 틀림없이 기차를 놓쳤을 거야."], ["Er kann nicht zu Hause gewesen sein.", "그가 집에 있었을 리가 없어."], ["Das Bild soll 1920 entstanden sein.", "그 그림은 1920년에 만들어졌다고 한다."]],
        tip: "<b>soll</b>은 다른 사람에게서 들은 말, <b>will</b>은 주어 자신이 하는 주장이에요. will은 '믿기 어렵다'는 느낌이 있어요." },
    ],
    exercises: [
      { t: "c", q: "Er geht nicht ans Telefon. Er ___ noch schlafen.", ko: "전화를 안 받아. 틀림없이 아직 자고 있을 거야.", o: ["muss", "soll", "will", "darf"], a: 0, e: "강한 확신 → <b>muss</b>." },
      { t: "c", q: "Laut Zeitung ___ das Museum nächstes Jahr schließen.", ko: "신문에 따르면 그 박물관이 내년에 문을 닫는다고 한다.", o: ["will", "soll", "muss", "kann"], a: 1, e: "남에게서 들은 정보 → <b>soll</b>." },
      { t: "c", q: "Er ___ die Prüfung ohne Lernen bestanden haben — das glaube ich nicht.", ko: "그는 공부도 안 하고 시험에 붙었다고 주장하지만 난 안 믿어.", o: ["soll", "will", "muss", "dürfte"], a: 1, e: "본인의 주장 → <b>will</b>." },
      { t: "c", q: "Sie muss den Zug ___.", ko: "그녀는 틀림없이 기차를 놓쳤을 거야.", o: ["verpasst haben", "verpassen haben", "verpasst sein", "verpasst hat"], a: 0, e: "과거 추측: 과거분사 + <b>haben</b>." },
      { t: "w", q: "Das ___ nicht stimmen! Ich war doch dabei.", ko: "그럴 리가 없어! 나도 거기 있었는걸.", a: ["kann"], e: "~일 리가 없다 → <b>kann nicht</b>." },
    ],
  },
  {
    id: "erw-partizip", level: "C1", emoji: "🧱", title: "확장 분사 · zu-분사", sub: "der seit Jahren in Berlin lebende Künstler",
    sections: [
      { h: "관계절을 명사 앞으로 접기", p: ["글에서는 관계절 대신 <b>관사 + (설명) + 분사 + 명사</b>로 길게 꾸미는 일이 많아요. 분사에는 형용사 어미가 붙어요."],
        table: { head: ["관계절", "확장 분사"], rows: [["der Künstler, der seit Jahren in Berlin lebt", "der seit Jahren in Berlin <b>lebende</b> Künstler"], ["das Bild, das 1920 gemalt wurde", "das 1920 <b>gemalte</b> Bild"], ["die Gäste, die gestern angekommen sind", "die gestern <b>angekommenen</b> Gäste"]] },
        examples: [["Die seit Monaten geplante Ausstellung wurde verschoben.", "몇 달째 준비한 전시가 연기됐다."]],
        tip: "<b>분사 I</b>(lebend, wartend) = 지금 ~하고 있는 (능동). <b>분사 II</b>(gemalt, renoviert) = ~된 (수동·완료)." },
      { h: "zu + 분사 I = ~해야 할 / ~할 수 있는", p: ["<b>zu + 분사 I</b>는 '해야 하는' 또는 '할 수 있는' 뜻이에요. sein + zu 구문을 명사 앞으로 옮긴 거예요."],
        examples: [["die zu lösende Aufgabe", "풀어야 할 과제 (= die Aufgabe, die gelöst werden muss)"], ["die bis Freitag zu bezahlende Rechnung", "금요일까지 내야 할 계산서"], ["ein kaum zu erklärendes Phänomen", "거의 설명할 수 없는 현상"]] },
    ],
    exercises: [
      { t: "c", q: "der im Park ___ Hund", ko: "공원에서 놀고 있는 개", o: ["spielende", "gespielte", "spielenden", "zu spielende"], a: 0, e: "지금 ~하고 있는 → 분사 I · der + 1격 남성 → <b>spielende</b>." },
      { t: "c", q: "das 1920 ___ Bild", ko: "1920년에 그려진 그림", o: ["malende", "gemalte", "gemalten", "zu malende"], a: 1, e: "~된 → 분사 II · das + 1격 → <b>gemalte</b>." },
      { t: "c", q: "die bis morgen ___ Aufgabe", ko: "내일까지 해야 할 과제", o: ["erledigte", "erledigende", "zu erledigende", "erledigten"], a: 2, e: "~해야 할 → <b>zu</b> + 분사 I." },
      { t: "w", q: "die gestern ___ Gäste (ankommen)", ko: "어제 도착한 손님들", a: ["angekommenen"], e: "완료 → 분사 II · die + 복수 → <b>angekommenen</b>." },
    ],
  },
  {
    id: "passiversatz", level: "C1", emoji: "🔄", title: "수동 대체 표현", sub: "ist zu lösen · lässt sich lösen · lösbar",
    sections: [
      { h: "werden 없이 수동의 뜻 내기", p: ["'~될 수 있다 / ~되어야 한다'는 werden 수동태 말고도 여러 방법으로 말할 수 있어요. 글에서 아주 자주 나와요."],
        table: { head: ["표현", "뜻", "예"], rows: [["sein + zu + 동사원형", "~되어야 한다 / ~될 수 있다", "Die Rechnung <b>ist</b> bis Freitag <b>zu bezahlen</b>."], ["sich lassen + 동사원형", "~될 수 있다", "Das Problem <b>lässt sich</b> leicht <b>lösen</b>."], ["-bar / -lich 형용사", "~될 수 있는", "Das Problem ist <b>lösbar</b>."], ["bleiben + zu", "아직 ~해야 한다", "Es <b>bleibt abzuwarten</b>."]] },
        examples: [["Der Fehler lässt sich leicht vermeiden.", "그 실수는 쉽게 피할 수 있다."], ["Der Antrag ist online zu stellen.", "신청은 온라인으로 해야 한다."], ["Das Wasser ist nicht trinkbar.", "그 물은 마실 수 없다."]],
        tip: "sein + zu 는 문맥에 따라 '해야 한다'(bis Freitag, unbedingt)일 수도, '할 수 있다'(leicht, kaum)일 수도 있어요." },
    ],
    exercises: [
      { t: "c", q: "Das Problem ___ sich leicht lösen.", ko: "그 문제는 쉽게 풀 수 있다.", o: ["lässt", "ist", "wird", "hat"], a: 0, e: "sich <b>lassen</b> + 동사원형 = ~될 수 있다." },
      { t: "c", q: "Die Rechnung ist bis Freitag ___.", ko: "계산서는 금요일까지 내야 한다.", o: ["bezahlen", "zu bezahlen", "bezahlt", "zu bezahlt"], a: 1, e: "sein + <b>zu</b> + 동사원형." },
      { t: "w", q: "Das Wasser kann nicht getrunken werden. = Das Wasser ist nicht ___.", ko: "그 물은 마실 수 없다.", a: ["trinkbar"], e: "trinken → <b>trinkbar</b>." },
      { t: "c", q: "Ob das klappt, bleibt ___.", ko: "그게 될지는 아직 지켜봐야 한다.", o: ["abzuwarten", "abwarten", "abgewartet", "zu abwarten"], a: 0, e: "bleiben + zu · 분리동사는 ab<b>zu</b>warten." },
    ],
  },
  {
    id: "inf-perfekt", level: "C1", emoji: "⏮️", title: "완료·수동 부정사", sub: "gemalt zu haben · eingeladen zu werden",
    sections: [
      { h: "zu 부정사의 네 가지 모양", p: ["zu 부정사도 <b>시점</b>(동시 / 이전)과 <b>능동·수동</b>에 따라 모양이 달라져요."],
        table: { head: ["", "동시", "이전 (이미 한 일)"], rows: [["능동", "zu malen", "gemalt zu haben / gefahren zu sein"], ["수동", "gelobt zu werden", "gelobt worden zu sein"]] },
        examples: [["Er behauptet, das Bild selbst gemalt zu haben.", "그는 그 그림을 직접 그렸다고 주장한다."], ["Ich bin froh, rechtzeitig angekommen zu sein.", "제때 도착해서 다행이다."], ["Sie hofft, zur Eröffnung eingeladen zu werden.", "그녀는 개막식에 초대받기를 바란다."], ["Er ist stolz, nominiert worden zu sein.", "그는 후보로 지명된 것을 자랑스러워한다."]],
        tip: "완료 부정사의 haben/sein 은 현재완료와 똑같이 골라요: 이동·상태 변화 → sein." },
    ],
    exercises: [
      { t: "c", q: "Er behauptet, das Bild selbst ___.", ko: "그는 그 그림을 직접 그렸다고 주장한다.", o: ["gemalt zu haben", "zu malen", "gemalt zu sein", "gemalt zu werden"], a: 0, e: "이미 한 일 + 능동 → <b>gemalt zu haben</b>." },
      { t: "c", q: "Ich bin froh, pünktlich ___.", ko: "제시간에 도착해서 다행이다.", o: ["angekommen zu haben", "angekommen zu sein", "anzukommen", "angekommen zu werden"], a: 1, e: "ankommen → sein 동사 → <b>angekommen zu sein</b>." },
      { t: "c", q: "Niemand mag es, ___.", ko: "비판받는 걸 좋아하는 사람은 없다.", o: ["kritisiert zu werden", "kritisiert zu haben", "zu kritisieren", "kritisiert worden"], a: 0, e: "수동 + 동시 → <b>kritisiert zu werden</b>." },
      { t: "w", q: "Sie ist stolz, für den Preis nominiert ___ zu sein.", ko: "그녀는 상 후보로 지명된 것을 자랑스러워한다.", a: ["worden"], e: "수동 완료 부정사: 과거분사 + <b>worden</b> zu sein." },
    ],
  },
  {
    id: "genitiv-praep", level: "C1", emoji: "🏛️", title: "격식 2격 전치사", sub: "aufgrund · angesichts · hinsichtlich · infolge",
    sections: [
      { h: "글에서 쓰는 2격 전치사", p: ["뉴스·공문·논문에서는 wegen, trotz 말고도 2격을 쓰는 격식 있는 전치사가 많이 나와요."],
        table: { head: ["전치사", "뜻", "예"], rows: [["aufgrund", "~때문에", "aufgrund des Regens"], ["infolge", "~의 결과로", "infolge eines Unfalls"], ["angesichts", "~을 고려하면, ~앞에서", "angesichts der hohen Kosten"], ["hinsichtlich / bezüglich", "~에 관해", "bezüglich Ihrer Anfrage"], ["ungeachtet", "~에도 불구하고", "ungeachtet aller Warnungen"], ["mittels", "~을 써서", "mittels einer App"], ["anlässlich", "~을 맞아, ~을 계기로", "anlässlich des Jubiläums"], ["seitens", "~측에서", "seitens der Stadt"], ["innerhalb / außerhalb", "~안에 / ~밖에", "innerhalb einer Woche"], ["anstelle / statt", "~대신에", "anstelle eines Briefes"], ["zwecks", "~을 위해 (관사 없이)", "zwecks Renovierung"]] },
        examples: [["Aufgrund des Streiks fallen viele Züge aus.", "파업 때문에 많은 기차가 운행하지 않는다."], ["Bezüglich Ihrer Anfrage melden wir uns morgen.", "문의하신 건에 관해 내일 연락드리겠습니다."]],
        tip: "말할 때는 wegen + 3격(wegen dem Regen)도 들리지만, 글에서는 꼭 2격을 써요." },
    ],
    exercises: [
      { t: "c", q: "___ des starken Regens wurde das Konzert abgesagt.", ko: "폭우 때문에 콘서트가 취소됐다.", o: ["Aufgrund", "Mittels", "Seitens", "Anlässlich"], a: 0, e: "~때문에 → <b>aufgrund</b> + 2격." },
      { t: "c", q: "Bitte zahlen Sie innerhalb ___ Woche.", ko: "일주일 이내에 지불해 주세요.", o: ["eine", "einer", "einem", "eines"], a: 1, e: "innerhalb + 2격 · die Woche → <b>einer</b> Woche." },
      { t: "c", q: "___ seines 80. Geburtstags gibt es eine Ausstellung.", ko: "그의 80번째 생일을 맞아 전시가 열린다.", o: ["Infolge", "Anlässlich", "Mittels", "Außerhalb"], a: 1, e: "~을 맞아 → <b>anlässlich</b>." },
      { t: "w", q: "Die Daten werden ___ einer App erfasst.", ko: "데이터는 앱을 이용해 수집된다.", a: ["mittels"], e: "~을 써서 → <b>mittels</b>." },
    ],
  },
  {
    id: "als-ob", level: "C1", emoji: "🎭", title: "als ob · 마치 ~처럼", sub: "Er tut so, als ob er krank wäre",
    sections: [
      { h: "사실이 아닌 비교", p: ["'마치 ~인 것처럼'은 <b>als ob / als wenn + 접속법 2식</b>으로 말해요. 동사는 문장 끝으로 가요.", "<b>ob</b>을 빼면 동사가 als 바로 뒤로 와요: als <b>wäre</b> er krank."],
        table: { head: ["시점", "als ob …", "als …"], rows: [["지금", "als ob er krank wäre", "als wäre er krank"], ["과거", "als ob er nichts gehört hätte", "als hätte er nichts gehört"], ["일반 동사", "als ob sie alles wüsste", "als wüsste sie alles"]] },
        examples: [["Er tut so, als ob er nichts gehört hätte.", "그는 아무것도 못 들은 척한다."], ["Du redest, als wüsstest du alles.", "너는 마치 다 아는 것처럼 말한다."], ["Es sieht so aus, als ob es gleich regnen würde.", "곧 비가 올 것 같다."]],
        tip: "자주 쓰는 앞부분: so tun, als ob … (~인 척하다) · Es sieht so aus, als ob … · Mir ist, als ob …" },
    ],
    exercises: [
      { t: "c", q: "Er tut so, als ob er krank ___.", ko: "그는 아픈 척한다.", o: ["wäre", "ist", "war", "sei"], a: 0, e: "als ob + 접속법 2식 → <b>wäre</b>." },
      { t: "c", q: "Sie tut so, als ___ sie nichts gehört.", ko: "그녀는 아무것도 못 들은 척한다.", o: ["hätte", "ob hätte", "hat", "wäre"], a: 0, e: "ob 없이 → als + 동사 바로: als <b>hätte</b> sie …" },
      { t: "w", q: "Du redest, als ob du alles ___.", ko: "너는 마치 다 아는 것처럼 말한다.", a: ["wüsstest"], e: "wissen → 접속법 2식 du <b>wüsstest</b>." },
    ],
  },
  {
    id: "korrelat", level: "C1", emoji: "🪝", title: "상관어 es · da(r)-", sub: "Ich lege Wert darauf, dass …",
    sections: [
      { h: "전치사 동사 + dass / zu 부정사", p: ["전치사가 필요한 동사 뒤에 dass절이나 zu 부정사가 오면, 앞에 <b>da(r) + 전치사</b>를 미리 놓아요. 모음으로 시작하는 전치사 앞에는 r을 넣어요 (darauf, darüber, daran)."],
        table: { head: ["동사", "상관어", "예"], rows: [["sich freuen auf", "darauf", "Ich freue mich <b>darauf</b>, dich zu sehen."], ["sich ärgern über", "darüber", "Er ärgert sich <b>darüber</b>, dass niemand kam."], ["sich gewöhnen an", "daran", "Ich habe mich <b>daran</b> gewöhnt, früh aufzustehen."], ["beitragen zu", "dazu", "Sie hat <b>dazu</b> beigetragen, dass …"], ["abhängen von", "davon", "Es hängt <b>davon</b> ab, ob …"], ["es geht um", "darum", "Es geht <b>darum</b>, eine Lösung zu finden."]] } },
      { h: "es 를 미리 놓기", p: ["dass절이나 zu 부정사가 주어·목적어일 때 앞에 <b>es</b>를 놓는 경우가 많아요."],
        examples: [["Ich finde es schade, dass du gehst.", "네가 가다니 아쉬워."], ["Es ist wichtig, dass alle pünktlich sind.", "모두 제시간에 오는 게 중요하다."], ["Ich kann es kaum erwarten, dich zu sehen.", "너를 빨리 보고 싶어 못 참겠어."]] },
    ],
    exercises: [
      { t: "c", q: "Ich lege großen Wert ___, dass alles pünktlich ist.", ko: "나는 모든 게 제시간에 되는 걸 아주 중요하게 생각한다.", o: ["darauf", "darüber", "daran", "dafür"], a: 0, e: "Wert legen <b>auf</b> → darauf." },
      { t: "c", q: "Es hängt ___ ab, ob es regnet.", ko: "비가 오느냐에 달려 있다.", o: ["davon", "darauf", "dazu", "damit"], a: 0, e: "abhängen <b>von</b> → davon." },
      { t: "w", q: "Ich finde ___ schade, dass du schon gehst.", ko: "네가 벌써 가다니 아쉬워.", a: ["es"], e: "dass절을 미리 받는 <b>es</b>." },
    ],
  },
  {
    id: "konzessiv", level: "C1", emoji: "🤝", title: "양보 표현", sub: "obwohl · trotzdem · zwar … aber · trotz",
    sections: [
      { h: "'~인데도'를 말하는 여러 방법", p: ["같은 뜻이라도 연결어에 따라 <b>어순</b>이 달라져요. 시험·글쓰기에서 아주 중요해요."],
        table: { head: ["연결어", "종류", "어순", "예"], rows: [["obwohl / obgleich / wenngleich", "종속 접속사", "동사 끝", "Obwohl es regnet, gehen wir spazieren."], ["trotzdem / dennoch", "부사", "바로 뒤에 동사", "Es regnet, trotzdem gehen wir spazieren."], ["trotz / ungeachtet", "전치사 + 2격", "명사구", "Trotz des Regens gehen wir spazieren."], ["zwar … aber", "짝 연결어", "zwar는 문장 안", "Es regnet zwar, aber wir gehen spazieren."], ["selbst wenn / auch wenn", "종속 접속사", "동사 끝", "Selbst wenn es regnet, gehen wir."]] },
        examples: [["So schwer es auch ist, wir geben nicht auf.", "아무리 어려워도 우리는 포기하지 않는다."], ["Wie teuer das Bild auch sein mag, ich kaufe es.", "그 그림이 아무리 비싸도 나는 산다."]],
        tip: "obwohl절이 앞에 오면 뒤 문장은 <b>동사부터</b> 시작해요: Obwohl …, <b>gehen</b> wir …" },
    ],
    exercises: [
      { t: "c", q: "___ es regnet, gehen wir spazieren.", ko: "비가 오는데도 우리는 산책하러 간다.", o: ["Obwohl", "Trotzdem", "Trotz", "Zwar"], a: 0, e: "동사가 끝 → 종속 접속사 <b>obwohl</b>." },
      { t: "c", q: "Er ist krank, ___ geht er zur Arbeit.", ko: "그는 아픈데도 출근한다.", o: ["obwohl", "trotzdem", "trotz", "wenn"], a: 1, e: "뒤에 바로 동사 → 부사 <b>trotzdem</b>." },
      { t: "c", q: "___ des schlechten Wetters findet das Konzert statt.", ko: "날씨가 나쁜데도 콘서트는 열린다.", o: ["Obwohl", "Trotzdem", "Trotz", "Selbst wenn"], a: 2, e: "2격 명사구 → 전치사 <b>trotz</b>." },
      { t: "w", q: "Das Bild ist ___ teuer, aber sehr schön.", ko: "그 그림은 비싸긴 하지만 아주 아름답다.", a: ["zwar"], e: "<b>zwar</b> … aber." },
    ],
  },
);
