/* 추가 문법 레슨 (B1~C1). 형식은 grammar.js 와 같아요. */
GRAMMAR.push(
  {
    id: "praepverben", level: "B1", emoji: "🔗", title: "전치사와 함께 쓰는 동사", sub: "warten auf · denken an · darauf · worauf",
    sections: [
      { h: "동사마다 짝꿍 전치사가 있어요", p: ["어떤 동사는 정해진 전치사와 같이 다녀요. 뜻으로 추측하기 어려우니 <b>동사 + 전치사 + 격</b>을 한 덩어리로 외우세요."],
        table: { head: ["동사", "전치사 + 격", "뜻"], rows: [["warten", "auf + 4격", "~을 기다리다"], ["denken", "an + 4격", "~을 생각하다"], ["sich freuen", "auf + 4격", "~을 고대하다"], ["sich freuen", "über + 4격", "~에 기뻐하다"], ["sich interessieren", "für + 4격", "~에 관심 있다"], ["teilnehmen", "an + 3격", "~에 참가하다"], ["Angst haben", "vor + 3격", "~을 무서워하다"], ["sprechen", "mit + 3격 / über + 4격", "~와 / ~에 대해 말하다"]] },
        examples: [["Ich warte auf den Bus.", "나는 버스를 기다린다."], ["Wir freuen uns auf den Urlaub.", "우리는 휴가를 고대한다."], ["Sie nimmt an einem Kurs teil.", "그녀는 강좌에 참가한다."]] },
      { h: "사물이면 da- / wo-", p: ["전치사 뒤가 <b>사물·내용</b>이면 대명사 대신 <b>da(r) + 전치사</b>, 질문은 <b>wo(r) + 전치사</b>를 써요. 전치사가 모음으로 시작하면 r을 넣어요 (darauf, worüber).", "<b>사람</b>이면 그대로 전치사 + 대명사: auf ihn, mit wem?"],
        examples: [["Worauf wartest du? – Auf das Paket. Ich warte schon lange darauf.", "뭘 기다려? – 소포. 벌써 오래 기다리고 있어."], ["Auf wen wartest du? – Auf meine Schwester.", "누구를 기다려? – 우리 언니."], ["Ich freue mich darauf, dich zu sehen.", "너를 만날 게 기대돼."]],
        tip: "darauf, dass … / darauf, … zu … 처럼 뒤에 문장 전체를 받을 수도 있어요." },
    ],
    exercises: [
      { t: "c", q: "Ich warte ___ meinen Freund.", ko: "나는 내 친구를 기다린다.", o: ["für", "auf", "an", "über"], a: 1, e: "warten <b>auf</b> + 4격." },
      { t: "c", q: "Sie interessiert sich ___ Kunst.", ko: "그녀는 미술에 관심이 있다.", o: ["für", "an", "über", "auf"], a: 0, e: "sich interessieren <b>für</b>." },
      { t: "w", q: "___ denkst du? – An meine Prüfung.", ko: "무슨 생각해? – 내 시험.", a: ["Woran"], e: "denken an + 사물 → 질문은 <b>Woran</b>." },
      { t: "c", q: "Freust du dich auf die Reise? – Ja, ich freue mich sehr ___.", ko: "여행 기대돼? – 응, 아주 기대돼.", o: ["auf sie", "darauf", "worauf", "dafür"], a: 1, e: "사물(die Reise) → <b>darauf</b>." },
      { t: "c", q: "Er hat Angst ___ Hunden.", ko: "그는 개를 무서워한다.", o: ["vor", "für", "von", "an"], a: 0, e: "Angst haben <b>vor</b> + 3격." },
      { t: "w", q: "Mit ___ hast du gesprochen? – Mit dem Chef.", ko: "누구랑 얘기했어? – 사장님이랑.", a: ["wem"], e: "사람에 대한 질문 → 전치사 + <b>wem</b>(3격)." },
    ],
  },
  {
    id: "indirektefrage", level: "B1", emoji: "❓", title: "간접의문문", sub: "Weißt du, ob … · Können Sie mir sagen, wo …",
    sections: [
      { h: "질문을 문장 안에 넣기", p: ["질문을 다른 문장 안에 넣으면 <b>종속절</b>이 되어 동사가 맨 뒤로 가요.", "의문사가 있으면 그 의문사를, 예/아니오 질문이면 <b>ob</b>(~인지)를 써요."],
        table: { head: ["직접 질문", "간접 질문"], rows: [["Wo ist der Bahnhof?", "Können Sie mir sagen, wo der Bahnhof <b>ist</b>?"], ["Wann kommt der Zug?", "Ich weiß nicht, wann der Zug <b>kommt</b>."], ["Hast du Zeit?", "Ich frage mich, ob du Zeit <b>hast</b>."], ["Kommt er mit?", "Weißt du, ob er <b>mitkommt</b>?"]] },
        examples: [["Wissen Sie, wie spät es ist?", "지금 몇 시인지 아세요?"], ["Ich bin nicht sicher, ob das stimmt.", "그게 맞는지 확실하지 않아."]],
        tip: "공손하게 묻고 싶을 때 아주 많이 써요: Darf ich fragen, … / Wissen Sie zufällig, …" },
    ],
    exercises: [
      { t: "c", q: "Weißt du, ___ sie morgen kommt?", ko: "그녀가 내일 오는지 알아?", o: ["dass", "ob", "wenn", "wann ob"], a: 1, e: "예/아니오 질문 → <b>ob</b>." },
      { t: "c", q: "Können Sie mir sagen, wo ___?", ko: "어디가 출구인지 말해 주실 수 있나요?", o: ["ist der Ausgang", "der Ausgang ist", "der Ausgang", "ist Ausgang"], a: 1, e: "간접의문문 → 동사가 끝: wo der Ausgang <b>ist</b>." },
      { t: "w", q: "Ich weiß nicht, ___ er heißt.", ko: "그의 이름이 뭔지 모르겠어.", a: ["wie"], e: "Wie heißt er? → <b>wie</b> er heißt." },
      { t: "c", q: "Ich frage mich, ob er ___.", ko: "그가 같이 오는지 궁금하다.", o: ["kommt mit", "mitkommt", "mit kommt", "kommt"], a: 1, e: "분리동사도 종속절에선 붙어서 끝으로: <b>mitkommt</b>." },
      { t: "w", q: "Wissen Sie, ___ der Zug abfährt? (언제)", ko: "기차가 언제 출발하는지 아세요?", a: ["wann"], e: "언제 → <b>wann</b>." },
    ],
  },
  {
    id: "temporalsatz", level: "B1", emoji: "⏳", title: "시간 접속사", sub: "als · wenn · nachdem · bevor · während · seit",
    sections: [
      { h: "als와 wenn 구별하기", p: ["<b>als</b>: 과거에 <b>한 번</b> 있었던 일 (Als ich klein war, …)", "<b>wenn</b>: 현재·미래, 또는 과거에 <b>반복</b>된 일 (Immer wenn es regnete, …)"],
        examples: [["Als ich in Berlin ankam, regnete es.", "베를린에 도착했을 때 비가 왔다."], ["Wenn ich Zeit habe, male ich.", "시간이 있으면 그림을 그린다."], ["Jedes Mal, wenn er kam, brachte er Blumen mit.", "그는 올 때마다 꽃을 가져왔다."]] },
      { h: "순서와 동시", p: ["모두 종속절이라 동사가 끝으로 가요."],
        table: { head: ["접속사", "뜻", "예"], rows: [["bevor", "~하기 전에", "Bevor ich esse, wasche ich die Hände."], ["nachdem", "~한 후에", "Nachdem ich gegessen <b>hatte</b>, ging ich spazieren."], ["während", "~하는 동안", "Während er kocht, höre ich Musik."], ["seit(dem)", "~한 이후로", "Seit ich hier wohne, bin ich glücklich."], ["bis", "~할 때까지", "Warte, bis ich komme."], ["sobald", "~하자마자", "Sobald ich fertig bin, rufe ich dich an."]] },
        tip: "nachdem은 시제를 한 칸 앞당겨요: 주절이 과거면 nachdem절은 과거완료(hatte gegessen)." },
    ],
    exercises: [
      { t: "c", q: "___ ich ein Kind war, wohnte ich in Busan.", ko: "어렸을 때 나는 부산에 살았다.", o: ["Wenn", "Als", "Wann", "Ob"], a: 1, e: "과거 한 번(어린 시절) → <b>Als</b>." },
      { t: "c", q: "___ ich nach Hause komme, koche ich.", ko: "집에 오면 요리를 한다.", o: ["Als", "Wenn", "Wann", "Nachdem hatte"], a: 1, e: "현재 반복 → <b>Wenn</b>." },
      { t: "w", q: "___ du gehst, mach bitte das Licht aus. (~하기 전에)", ko: "가기 전에 불 좀 꺼 줘.", a: ["Bevor"], e: "~하기 전에 → <b>Bevor</b>." },
      { t: "c", q: "Nachdem er die Arbeit beendet ___, ging er nach Hause.", ko: "일을 끝낸 후 그는 집에 갔다.", o: ["hat", "hatte", "ist", "wird"], a: 1, e: "주절 과거 → nachdem절 과거완료 <b>hatte</b> beendet." },
      { t: "c", q: "___ ich koche, telefoniert er.", ko: "내가 요리하는 동안 그는 통화한다.", o: ["Während", "Bevor", "Seit", "Als ob"], a: 0, e: "동시 → <b>Während</b>." },
      { t: "w", q: "Ruf mich an, ___ du ankommst. (~하자마자)", ko: "도착하자마자 전화해.", a: ["sobald"], e: "~하자마자 → <b>sobald</b>." },
    ],
  },
  {
    id: "lassen", level: "B1", emoji: "✂️", title: "lassen", sub: "~하게 하다 · 맡기다 · 그냥 두다",
    sections: [
      { h: "lassen의 세 가지 뜻", p: ["lassen은 다른 동사 원형과 함께 쓰여요 (zu 없음)."],
        table: { head: ["뜻", "예", "해석"], rows: [["남에게 시키다·맡기다", "Ich lasse mir die Haare schneiden.", "머리를 자른다(미용실에서)."], ["허락하다", "Lass mich das machen!", "내가 할게!"], ["그대로 두다", "Lass das Fenster offen.", "창문 열어 둬."], ["제안 (Lass uns …)", "Lass uns gehen!", "가자!"]] },
        examples: [["Ich lasse mein Auto reparieren.", "차를 (정비소에) 맡겨 고친다."], ["Ich habe mein Handy zu Hause gelassen.", "휴대폰을 집에 두고 왔다."], ["Er hat sich einen Anzug machen lassen.", "그는 정장을 맞췄다."]],
        tip: "다른 동사와 함께 쓰는 현재완료는 'gelassen'이 아니라 원형 'lassen': Ich habe das Auto reparieren <b>lassen</b>." },
    ],
    exercises: [
      { t: "c", q: "Ich ___ meine Jacke reinigen.", ko: "재킷을 세탁소에 맡긴다.", o: ["lasse", "lasst", "lässt", "gelassen"], a: 0, e: "ich → <b>lasse</b>." },
      { t: "c", q: "Er ___ sich die Haare schneiden.", ko: "그는 머리를 자른다(미용실에서).", o: ["lasst", "lässt", "lasse", "läßt sich"], a: 1, e: "er → <b>lässt</b> (a → ä)." },
      { t: "w", q: "___ uns ins Kino gehen!", ko: "영화 보러 가자!", a: ["Lass", "Lasst"], e: "제안 → <b>Lass</b> uns … (여러 명에게는 Lasst uns)." },
      { t: "c", q: "Ich habe mein Fahrrad reparieren ___.", ko: "자전거를 맡겨 고쳤다.", o: ["gelassen", "lassen", "lässt", "zu lassen"], a: 1, e: "동사 + lassen 완료 → 원형 <b>lassen</b>." },
    ],
  },
  {
    id: "partikeln", level: "B1", emoji: "🧂", title: "말맛을 살리는 불변화사", sub: "doch · mal · ja · eben · halt · denn",
    sections: [
      { h: "작은 단어가 분위기를 바꿔요", p: ["Modalpartikeln은 문장의 뜻보다 <b>말투·감정</b>을 바꿔요. 번역하기 어렵지만, 원어민 대화에는 거의 항상 들어가요."],
        table: { head: ["단어", "느낌", "예"], rows: [["mal", "부드럽게, 가볍게 (요청)", "Komm mal her! (이리 좀 와 봐)"], ["doch", "권유 · '그러지 말고' · 반박", "Komm doch mit! (같이 가자~)"], ["ja", "'알다시피', 놀람", "Das ist ja toll! (와 대박!)"], ["denn", "질문을 부드럽고 궁금하게", "Was machst du denn? (근데 뭐 해?)"], ["eben / halt", "'어쩔 수 없지', 체념", "Das ist halt so. (원래 그래)"], ["schon", "'괜찮을 거야', 안심", "Das klappt schon. (잘될 거야)"]] },
        examples: [["Kannst du mir mal helfen?", "나 좀 도와줄 수 있어?"], ["Du weißt doch, dass ich keine Zeit habe.", "나 시간 없는 거 알잖아."], ["Wo warst du denn?", "대체 어디 있었어?"]],
        tip: "doch는 부정 질문에 '아니, 그렇지 않아'라고 대답할 때도 써요: Kommst du nicht? – <b>Doch!</b>" },
    ],
    exercises: [
      { t: "c", q: "Kommst du nicht mit? – ___, ich komme mit!", ko: "같이 안 가? – 아니, 갈 거야!", o: ["Ja", "Doch", "Nein", "Mal"], a: 1, e: "부정 질문에 긍정 → <b>Doch</b>." },
      { t: "c", q: "Gib mir ___ das Salz, bitte.", ko: "소금 좀 줘.", o: ["mal", "denn", "halt", "ja"], a: 0, e: "가볍고 부드러운 요청 → <b>mal</b>." },
      { t: "c", q: "Was ist ___ los?", ko: "대체 무슨 일이야?", o: ["mal", "denn", "doch", "eben"], a: 1, e: "궁금한 질문 → <b>denn</b>." },
      { t: "w", q: "Das ist ___ super! (놀람: 와, 대박!)", ko: "와, 이거 대박이다!", a: ["ja"], e: "놀람 → <b>ja</b>." },
    ],
  },
  {
    id: "konj2vergangenheit", level: "B2", emoji: "🕰️", title: "접속법 2식 과거", sub: "hätte … gemacht · wäre … gegangen",
    sections: [
      { h: "이루지 못한 과거", p: ["과거에 일어나지 않은 일을 가정하거나 후회할 때 써요.", "<b>hätte / wäre + 과거분사</b> (현재완료에서 haben→hätte, sein→wäre로 바꾸면 돼요)."],
        examples: [["Wenn ich Zeit gehabt hätte, wäre ich gekommen.", "시간이 있었다면 갔을 텐데."], ["Ich hätte das nicht sagen sollen.", "그 말을 하지 말았어야 했는데."], ["Fast wäre ich zu spät gekommen.", "하마터면 늦을 뻔했다."]] },
      { h: "조동사와 함께", p: ["조동사가 있으면 <b>hätte + 동사 원형 + 조동사 원형</b>: hätte machen <b>sollen / können / müssen</b>."],
        table: { head: ["표현", "뜻"], rows: [["Ich hätte … sollen", "~했어야 했는데"], ["Ich hätte … können", "~할 수도 있었는데"], ["Das hätte ich nicht gedacht", "그럴 줄은 몰랐어"], ["Ohne dich hätte ich es nicht geschafft", "너 없었으면 못 해냈을 거야"]] } },
    ],
    exercises: [
      { t: "c", q: "Wenn ich das gewusst ___, hätte ich dir geholfen.", ko: "그걸 알았더라면 너를 도왔을 텐데.", o: ["habe", "hätte", "wäre", "würde"], a: 1, e: "wissen → haben 동사 → <b>hätte</b> gewusst." },
      { t: "c", q: "Wenn der Bus pünktlich gewesen wäre, ___ ich nicht zu spät gekommen.", ko: "버스가 제시간에 왔다면 늦지 않았을 텐데.", o: ["hätte", "wäre", "würde", "bin"], a: 1, e: "kommen → sein 동사 → <b>wäre</b> gekommen." },
      { t: "w", q: "Ich ___ früher losfahren sollen.", ko: "더 일찍 출발했어야 했는데.", a: ["hätte"], e: "조동사 + 과거 후회 → <b>hätte</b> … sollen." },
      { t: "c", q: "Ohne deine Hilfe ___ ich es nicht geschafft.", ko: "네 도움 없이는 못 해냈을 거야.", o: ["wäre", "hätte", "würde", "habe"], a: 1, e: "schaffen → haben → <b>hätte</b> geschafft." },
    ],
  },
  {
    id: "nominalstil", level: "C1", emoji: "📑", title: "명사화 (Nominalstil)", sub: "weil es regnete → wegen des Regens",
    sections: [
      { h: "문장을 명사구로 압축하기", p: ["글·발표·공문에서는 종속절 대신 <b>전치사 + 명사</b>로 짧게 쓰는 경우가 많아요. 동사는 명사로, 주어는 2격이나 von으로 바뀌어요."],
        table: { head: ["동사 문체 (말)", "명사 문체 (글)"], rows: [["weil es stark regnete", "wegen des starken Regens"], ["nachdem die Ausstellung eröffnet wurde", "nach der Eröffnung der Ausstellung"], ["bevor wir abreisen", "vor unserer Abreise"], ["während er studierte", "während seines Studiums"], ["obwohl es kalt war", "trotz der Kälte"], ["wenn man das Gerät benutzt", "bei der Benutzung des Geräts"], ["um Kosten zu sparen", "zur Kostenersparnis"]] },
        examples: [["Wegen der Verspätung des Zuges kam ich zu spät.", "기차 지연 때문에 늦었다."], ["Nach Abschluss des Projekts gibt es eine Ausstellung.", "프로젝트가 끝난 후 전시가 있다."]],
        tip: "자주 쓰는 명사화 어미: -ung (eröffnen → die Eröffnung), 동사원형 그대로 (das Malen), -e (reisen → die Reise)." },
    ],
    exercises: [
      { t: "c", q: "weil das Wetter schlecht war → ___ des schlechten Wetters", ko: "날씨가 나빠서", o: ["Trotz", "Wegen", "Während", "Bei"], a: 1, e: "weil → <b>wegen</b> + 2격." },
      { t: "c", q: "obwohl er krank war → trotz ___", ko: "그는 아팠음에도", o: ["seiner Krankheit", "seine Krankheit", "seinem Krank", "er krank"], a: 0, e: "trotz + 2격 → <b>seiner Krankheit</b>." },
      { t: "w", q: "bevor wir abfahren → vor unserer ___", ko: "우리가 출발하기 전에", a: ["Abfahrt"], e: "abfahren → <b>die Abfahrt</b>." },
      { t: "c", q: "nachdem das Museum renoviert wurde → nach der ___ des Museums", ko: "박물관 보수 후", o: ["Renovieren", "Renovierung", "Renovation von", "Renoviert"], a: 1, e: "renovieren → <b>die Renovierung</b>." },
    ],
  },
  {
    id: "funktionsverb", level: "C1", emoji: "🧩", title: "기능동사구", sub: "eine Entscheidung treffen · in Frage kommen",
    sections: [
      { h: "명사가 뜻을, 동사는 형식을", p: ["Funktionsverbgefüge는 <b>명사 + 뜻이 약한 동사</b>로 이루어진 고정 표현이에요. 업무·학술·공식 상황에서 아주 자주 나와요. 동사 하나와 뜻이 거의 같지만 더 격식 있게 들려요."],
        table: { head: ["기능동사구", "같은 뜻 동사", "뜻"], rows: [["eine Entscheidung treffen", "entscheiden", "결정을 내리다"], ["eine Frage stellen", "fragen", "질문하다"], ["Kritik üben (an)", "kritisieren", "비판하다"], ["in Anspruch nehmen", "nutzen", "이용하다, 요구하다"], ["zur Verfügung stellen", "bereitstellen", "제공하다"], ["in Kraft treten", "gültig werden", "효력이 발생하다"], ["Bescheid geben / sagen", "informieren", "알려 주다"], ["in Frage kommen", "möglich sein", "고려 대상이 되다"], ["zum Ausdruck bringen", "ausdrücken", "표현하다"], ["Rücksicht nehmen auf", "berücksichtigen", "배려하다"]] },
        examples: [["Wir müssen bald eine Entscheidung treffen.", "곧 결정을 내려야 한다."], ["Die Galerie stellt uns einen Raum zur Verfügung.", "갤러리가 우리에게 공간을 제공한다."], ["Sag mir bitte Bescheid, wenn du fertig bist.", "끝나면 알려 줘."]] },
    ],
    exercises: [
      { t: "c", q: "Wir müssen eine Entscheidung ___.", ko: "우리는 결정을 내려야 한다.", o: ["machen", "treffen", "geben", "nehmen"], a: 1, e: "eine Entscheidung <b>treffen</b>." },
      { t: "c", q: "Darf ich eine Frage ___?", ko: "질문 하나 해도 될까요?", o: ["stellen", "machen", "fragen", "legen"], a: 0, e: "eine Frage <b>stellen</b>." },
      { t: "w", q: "Das neue Gesetz tritt im Januar in ___.", ko: "새 법은 1월에 발효된다.", a: ["Kraft"], e: "in <b>Kraft</b> treten." },
      { t: "c", q: "Bitte gib mir ___, wenn du ankommst.", ko: "도착하면 알려 줘.", o: ["Bescheid", "Auskunft", "Antwort", "Frage"], a: 0, e: "<b>Bescheid</b> geben." },
      { t: "c", q: "Dieser Kandidat kommt für die Stelle nicht in ___.", ko: "이 지원자는 그 자리에 고려 대상이 아니다.", o: ["Ordnung", "Frage", "Anspruch", "Kraft"], a: 1, e: "in <b>Frage</b> kommen = 고려 대상이 되다." },
    ],
  },
);
