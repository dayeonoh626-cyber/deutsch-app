/* 문법 문제 은행 — C1 레슨 (2) */
(function () {
  const { choice, write, take, cap, shuffle } = GG;
  // 정답이 한국어인 '뜻 묻기' 문제는 독일어 문장을 읽어 주도록 say 를 붙여요
  const HAN = /[가-힣]/;
  const sayFix = (x) => {
    if (x.t !== "c" || !HAN.test(x.o[x.a])) return x;
    const de = x.q.startsWith("‘") ? x.ko : x.q.replace(/\s+—.*$/, "");
    return HAN.test(de) ? x : Object.assign({}, x, { say: de });
  };
  const add = (id, items) => GG.add(id, items.map(sayFix));
  const others = (all, right, n = 3) => shuffle(all.filter((x) => x !== right)).slice(0, n);

  /* ===== modal-subj: 추측·전언 ===== */
  {
    const MEAN = [
      { sg: "muss", pl: "müssen", ko: "틀림없이 그럴 거야 (확신)" },
      { sg: "dürfte", pl: "dürften", ko: "아마 그럴 거야 (꽤 확신)" },
      { sg: "könnte", pl: "könnten", ko: "그럴 수도 있어 (반반)" },
      { sg: "soll", pl: "sollen", ko: "그렇다고 들었어 (소문·보도)" },
      { sg: "will", pl: "wollen", ko: "본인이 그렇다고 주장해" },
    ];
    const NOT = { sg: "kann", pl: "können", ko: "그럴 리가 없어" };
    const SUBJ = [{ de: "er", ko: "그가" }, { de: "sie", ko: "그녀가" }, { de: "der Nachbar", ko: "이웃이" }, { de: "die Künstlerin", ko: "그 작가가" }, { de: "die Kinder", ko: "아이들이", pl: 1 }];
    // 상태 (지금·과거 둘 다): [앞부분, 동사원형, 과거분사, 조동사, 한국어 현재, 한국어 과거]
    const STATE = [
      ["zu Hause", "sein", "gewesen", "sein", "집에 있다", "집에 있었다"], ["krank", "sein", "gewesen", "sein", "아프다", "아팠다"],
      ["sehr müde", "sein", "gewesen", "sein", "아주 피곤하다", "아주 피곤했다"], ["im Atelier", "sein", "gewesen", "sein", "작업실에 있다", "작업실에 있었다"],
      ["sehr reich", "sein", "gewesen", "sein", "아주 부자다", "아주 부자였다"], ["im Urlaub", "sein", "gewesen", "sein", "휴가 중이다", "휴가 중이었다"],
      ["sehr talentiert", "sein", "gewesen", "sein", "재능이 아주 많다", "재능이 아주 많았다"], ["die Antwort", "wissen", "gewusst", "haben", "답을 안다", "답을 알았다"],
      ["viel Geld", "haben", "gehabt", "haben", "돈이 많다", "돈이 많았다"], ["recht", "haben", "gehabt", "haben", "옳다", "옳았다"],
      ["Probleme mit dem Chef", "haben", "gehabt", "haben", "사장님과 문제가 있다", "사장님과 문제가 있었다"], ["das Bild", "kennen", "gekannt", "haben", "그 그림을 안다", "그 그림을 알았다"],
      ["in Berlin", "wohnen", "gewohnt", "haben", "베를린에 산다", "베를린에 살았다"], ["hier", "arbeiten", "gearbeitet", "haben", "여기서 일한다", "여기서 일했다"],
    ];
    // 사건 (과거 추측만): [앞부분, 과거분사, 조동사, 한국어 과거]
    const EVENT = [
      ["den Schlüssel", "verloren", "haben", "열쇠를 잃어버렸다"], ["das Bild selbst", "gemalt", "haben", "그 그림을 직접 그렸다"],
      ["den Zug", "verpasst", "haben", "기차를 놓쳤다"], ["den Preis", "gewonnen", "haben", "상을 받았다"],
      ["früh nach Hause", "gegangen", "sein", "일찍 집에 갔다"], ["nach Wien", "gefahren", "sein", "빈에 갔다"],
      ["die E-Mail nicht", "gelesen", "haben", "이메일을 읽지 않았다"], ["den Termin", "vergessen", "haben", "약속을 잊었다"],
      ["gestern", "angekommen", "sein", "어제 도착했다"], ["die Galerie", "verkauft", "haben", "갤러리를 팔았다"],
      ["einen Unfall", "gehabt", "haben", "사고가 났다"], ["die ganze Nacht", "gearbeitet", "haben", "밤새 일했다"],
    ];
    const other = (aux) => (aux === "sein" ? "haben" : "sein");
    const items = [];
    SUBJ.forEach((s, si) => {
      const f = (m) => (s.pl ? m.pl : m.sg);
      const allM = MEAN.map(f);
      STATE.forEach(([pre, inf, pc, aux, kn, kp], k) => {
        const m = MEAN[(si + k) % MEAN.length], r = f(m);
        items.push(choice(cap(`${s.de} ___ ${pre} ${inf}.`), `‘${s.ko} ${kn}’ — ${m.ko}`, r, others(allM, r), `${m.ko} → <b>${r}</b>`));
        const m2 = MEAN[(si + k + 2) % MEAN.length], r2 = f(m2);
        items.push(choice(cap(`${s.de} ${r2} ${pre} ___.`), `‘${s.ko} ${kp}’ — ${m2.ko}`, `${pc} ${aux}`, [inf, `${pc} ${other(aux)}`, pc], `과거 추측: 조동사 + 과거분사 + <b>${aux}</b> → <b>${pc} ${aux}</b>`));
        items.push(choice(cap(`${s.de} ___ ${/^das |^die /.test(pre) ? pre + " nicht" : /^Probleme/.test(pre) ? "keine " + pre : "nicht " + pre} ${inf}.`), `‘${s.ko} ${kn}’ — ${NOT.ko}`, f(NOT), [f(MEAN[3]), f(MEAN[4]), f(MEAN[1])], `~일 리가 없다 → <b>${f(NOT)} nicht</b>`));
        const m3 = MEAN[(si + k + 1) % MEAN.length];
        if (k % 2 === si % 2) items.push(write(cap(`${s.de} ___ ${pre} ${inf}.`), `‘${s.ko} ${kn}’ — ${m3.ko}`, f(m3), `${m3.ko} → <b>${f(m3)}</b>`));
        const m4 = MEAN[(si * 2 + k) % MEAN.length];
        items.push(choice(cap(`${s.de} ${f(m4)} ${pre} ${inf}.`) + " — 무슨 뜻?", `${s.ko} ${kn}`, m4.ko, others(MEAN.map((x) => x.ko), m4.ko), `<b>${f(m4)}</b> = ${m4.ko}`));
      });
      EVENT.forEach(([pre, pc, aux, kp], k) => {
        const m = MEAN[(si + k) % MEAN.length], r = f(m);
        items.push(choice(cap(`${s.de} ${r} ${pre} ___.`), `‘${s.ko} ${kp}’ — ${m.ko}`, `${pc} ${aux}`, [`${pc} ${other(aux)}`, pc, `${pc} ${aux === "sein" ? "ist" : "hat"}`], `과거 추측: 과거분사 + <b>${aux}</b>`));
        items.push(choice(cap(`${s.de} ___ ${pre} ${pc} ${aux}.`), `‘${s.ko} ${kp}’ — ${m.ko}`, r, others(allM, r), `${m.ko} → <b>${r}</b>`));
      });
    });
    add("modal-subj", take(items, 170));
  }

  /* ===== erw-partizip: 확장 분사 · zu-분사 ===== */
  {
    // [문장(_ = 분사 자리), 분사I 어간, 분사II, 어미, 종류(1|2|z), 관계절 문장, 한국어, 동사원형]
    const L = [
      ["Der seit Jahren in Berlin _ Künstler stellt im Mai aus.", "lebend", "gelebt", "e", "1", "Der Künstler, der seit Jahren in Berlin lebt, stellt im Mai aus.", "몇 년째 베를린에 사는 작가가 5월에 전시를 한다.", "leben"],
      ["Das 1920 _ Bild hängt im Museum.", "malend", "gemalt", "e", "2", "Das Bild, das 1920 gemalt wurde, hängt im Museum.", "1920년에 그려진 그림이 박물관에 걸려 있다.", "malen"],
      ["Die gestern _ Gäste wohnen im Hotel.", "ankommend", "angekommen", "en", "2", "Die Gäste, die gestern angekommen sind, wohnen im Hotel.", "어제 도착한 손님들은 호텔에 묵는다.", "ankommen"],
      ["Die seit Monaten _ Ausstellung wurde verschoben.", "planend", "geplant", "e", "2", "Die Ausstellung, die seit Monaten geplant wurde, wurde verschoben.", "몇 달째 준비한 전시가 연기됐다.", "planen"],
      ["Der im Park _ Hund gehört meinem Nachbarn.", "spielend", "gespielt", "e", "1", "Der Hund, der im Park spielt, gehört meinem Nachbarn.", "공원에서 놀고 있는 개는 이웃의 개다.", "spielen"],
      ["Die vor dem Museum _ Leute sind Touristen.", "wartend", "gewartet", "en", "1", "Die Leute, die vor dem Museum warten, sind Touristen.", "박물관 앞에서 기다리는 사람들은 관광객이다.", "warten"],
      ["Das frisch _ Brot riecht wunderbar.", "backend", "gebacken", "e", "2", "Das Brot, das frisch gebacken wurde, riecht wunderbar.", "갓 구운 빵 냄새가 정말 좋다.", "backen"],
      ["Wir lesen den von ihr _ Brief.", "schreibend", "geschrieben", "en", "2", "Wir lesen den Brief, den sie geschrieben hat.", "우리는 그녀가 쓴 편지를 읽는다.", "schreiben"],
      ["Die immer weiter _ Preise machen allen Sorgen.", "steigend", "gestiegen", "en", "1", "Die Preise, die immer weiter steigen, machen allen Sorgen.", "계속 오르는 물가가 모두를 걱정시킨다.", "steigen"],
      ["Das gerade _ Kind braucht Ruhe.", "schlafend", "geschlafen", "e", "1", "Das Kind, das gerade schläft, braucht Ruhe.", "지금 자고 있는 아이는 조용히 해 줘야 한다.", "schlafen"],
      ["Der letzte Woche _ Vertrag ist gültig.", "unterschreibend", "unterschrieben", "e", "2", "Der Vertrag, der letzte Woche unterschrieben wurde, ist gültig.", "지난주에 서명한 계약은 유효하다.", "unterschreiben"],
      ["Die neu _ Kirche ist wieder offen.", "renovierend", "renoviert", "e", "2", "Die Kirche, die neu renoviert wurde, ist wieder offen.", "새로 보수한 교회가 다시 문을 열었다.", "renovieren"],
      ["Ich suche den gestern _ Schlüssel.", "verlierend", "verloren", "en", "2", "Ich suche den Schlüssel, den ich gestern verloren habe.", "나는 어제 잃어버린 열쇠를 찾고 있다.", "verlieren"],
      ["Die laut _ Kinder stören die Nachbarn.", "lachend", "gelacht", "en", "1", "Die Kinder, die laut lachen, stören die Nachbarn.", "크게 웃는 아이들이 이웃을 방해한다.", "lachen"],
      ["Das aus Holz _ Regal ist sehr stabil.", "bauend", "gebaut", "e", "2", "Das Regal, das aus Holz gebaut wurde, ist sehr stabil.", "나무로 만든 선반은 아주 튼튼하다.", "bauen"],
      ["Die in Wien _ Studentin spricht drei Sprachen.", "studierend", "studiert", "e", "1", "Die Studentin, die in Wien studiert, spricht drei Sprachen.", "빈에서 공부하는 그 학생은 3개 국어를 한다.", "studieren"],
      ["Der schnell _ Zug hält hier nicht.", "fahrend", "gefahren", "e", "1", "Der Zug, der schnell fährt, hält hier nicht.", "빠르게 달리는 기차는 여기 서지 않는다.", "fahren"],
      ["Die von der Stadt _ Regeln gelten ab Januar.", "beschließend", "beschlossen", "en", "2", "Die Regeln, die von der Stadt beschlossen wurden, gelten ab Januar.", "시가 정한 규칙은 1월부터 적용된다.", "beschließen"],
      ["Das im Krieg _ Haus wurde wieder aufgebaut.", "zerstörend", "zerstört", "e", "2", "Das Haus, das im Krieg zerstört wurde, wurde wieder aufgebaut.", "전쟁 때 파괴된 집이 다시 지어졌다.", "zerstören"],
      ["Der an der Tür _ Mann ist der Postbote.", "klingelnd", "geklingelt", "e", "1", "Der Mann, der an der Tür klingelt, ist der Postbote.", "문에서 초인종을 누르는 남자는 우편배달부다.", "klingeln"],
      ["Die bis Freitag _ Rechnung liegt auf dem Tisch.", "bezahlend", "bezahlt", "e", "z", "Die Rechnung, die bis Freitag bezahlt werden muss, liegt auf dem Tisch.", "금요일까지 내야 할 계산서가 탁자 위에 있다.", "bezahlen"],
      ["Das ist eine kaum _ Aufgabe.", "lösend", "gelöst", "e", "z", "Das ist eine Aufgabe, die kaum gelöst werden kann.", "거의 풀 수 없는 과제다.", "lösen"],
      ["Die noch _ Fragen besprechen wir morgen.", "klärend", "geklärt", "en", "z", "Die Fragen, die noch geklärt werden müssen, besprechen wir morgen.", "아직 해결해야 할 질문들은 내일 이야기하자.", "klären"],
      ["Das ist ein nicht zu _ Risiko.", "unterschätzend", "unterschätzt", "es", "z0", "Das ist ein Risiko, das nicht unterschätzt werden darf.", "과소평가해서는 안 될 위험이다.", "unterschätzen"],
      ["Die sofort _ Maßnahmen wurden beschlossen.", "ergreifend", "ergriffen", "en", "z", "Die Maßnahmen, die sofort ergriffen werden müssen, wurden beschlossen.", "즉시 취해야 할 조치가 결정됐다.", "ergreifen"],
      ["Der vorsichtig _ Transport ist teuer.", "verpackend", "verpackt", "e", "z0", "Der Transport, der vorsichtig verpackt werden muss … (의미상 어색)", "", "verpacken"],
      ["Die leicht _ Anleitung liegt bei.", "verstehend", "verstanden", "e", "z", "Die Anleitung, die leicht verstanden werden kann, liegt bei.", "쉽게 이해할 수 있는 설명서가 들어 있다.", "verstehen"],
      ["Ein lange _ Traum ist in Erfüllung gegangen.", "träumend", "geträumt", "er", "2", "Ein Traum, der lange geträumt wurde, ist in Erfüllung gegangen.", "오래 꿈꿔 온 꿈이 이루어졌다.", "träumen"],
      ["Sie sah einen auf der Bank _ Mann.", "sitzend", "gesessen", "en", "1", "Sie sah einen Mann, der auf der Bank saß.", "그녀는 벤치에 앉아 있는 남자를 봤다.", "sitzen"],
      ["Wir danken allen _ Helfern.", "teilnehmend", "teilgenommen", "en", "1", "Wir danken allen Helfern, die teilnehmen.", "참여하는 모든 도우미에게 감사드린다.", "teilnehmen"],
      ["Die frisch _ Wände dürfen nicht berührt werden.", "streichend", "gestrichen", "en", "2", "Die Wände, die frisch gestrichen wurden, dürfen nicht berührt werden.", "갓 칠한 벽은 만지면 안 된다.", "streichen"],
      ["Das laut _ Telefon nervt alle.", "klingelnd", "geklingelt", "e", "1", "Das Telefon, das laut klingelt, nervt alle.", "크게 울리는 전화가 모두를 짜증 나게 한다.", "klingeln"],
    ].filter((x) => x[6]);
    const ENDS = ["e", "en", "er", "es"];
    const items = [];
    L.forEach(([s, p1, p2, end, kind, rel, ko, inf]) => {
      const isZu = kind[0] === "z";
      const zu1 = p1.replace(/^(an|auf|aus|ein|mit|teil|vor|zu)(?=.)/, "$1zu"); // 분리동사는 an-zu-…
      const zuForm = (e) => (kind === "z0" ? zu1 + e : /^(an|auf|aus|ein|mit|teil|vor)/.test(p1) ? zu1 + e : "zu " + p1 + e);
      const right = isZu ? zuForm(end) : (kind === "1" ? p1 : p2) + end;
      const sentence = kind === "z0" ? s : s;
      const wrongEnd = ENDS.filter((e) => e !== end).slice(0, 1)[0];
      const wr = uniqList([kind === "1" ? p2 + end : p1 + end, (isZu ? zuForm(wrongEnd) : (kind === "1" ? p1 : p2) + wrongEnd), isZu ? p2 + end : zuForm(end)], right);
      const why = isZu ? "~해야 할 / ~할 수 있는 → <b>zu + 분사 I</b>" : kind === "1" ? "지금 ~하고 있는 (능동) → <b>분사 I</b>" : "~된 / 이미 ~한 → <b>분사 II</b>";
      const q = kind === "z0" ? s.replace("zu _", "zu ___") : s.replace("_", "___");
      items.push(choice(q, ko, kind === "z0" ? p1 + end : right, kind === "z0" ? [p2 + end, p1 + wrongEnd, p2 + wrongEnd] : wr, `${why} · 어미 <b>-${end}</b>`));
      items.push(write(`${q} (${inf})`, ko, [kind === "z0" ? p1 + end : right], `${why} → <b>${kind === "z0" ? p1 + end : right}</b>`));
      const np = s.replace(/\.$/, "").replace("_", kind === "z0" ? p1 + end : right);
      const kindKo = isZu ? "zu + 분사 I (~해야 할 / ~할 수 있는)" : kind === "1" ? "분사 I (지금 ~하고 있는, 능동)" : "분사 II (~된 / 이미 ~한)";
      const filled = s.replace(kind === "z0" ? "zu _" : "_", kind === "z0" ? "zu " + p1 + end : right);
      items.push(choice(`${filled} — 여기 쓰인 분사는 어떤 종류?`, ko, kindKo, ["zu + 분사 I (~해야 할 / ~할 수 있는)", "분사 I (지금 ~하고 있는, 능동)", "분사 II (~된 / 이미 ~한)"].filter((x) => x !== kindKo), why));
      items.push(choice(`같은 뜻: ${rel}`, ko, s.replace("_", kind === "z0" ? p1 + end : right), [s.replace("_", (kind === "1" ? p2 : p1) + end), s.replace("_", (kind === "1" ? p1 : p2) + wrongEnd), s.replace("_", isZu ? p2 + end : zuForm(end))].filter((x) => x !== np + "."), "관계절 → 확장 분사: 관사 + 설명 + <b>분사(+어미)</b> + 명사"));
    });
    function uniqList(a, right) { return [...new Set(a)].filter((x) => x !== right); }
    add("erw-partizip", take(items, 120));
  }

  /* ===== passiversatz ===== */
  {
    // [주어, 복수?, 부사, 동사원형(zu 형태), 과거분사, -bar 형용사|null, m(해야)|k(할 수 있다), 한국어]
    const L = [
      ["Der Fehler", 0, "leicht", "vermeiden", "zu vermeiden", "vermieden", "vermeidbar", "k", "그 실수는 쉽게 피할 수 있다."],
      ["Das Problem", 0, "schnell", "lösen", "zu lösen", "gelöst", "lösbar", "k", "그 문제는 빨리 풀 수 있다."],
      ["Die Rechnung", 0, "bis Freitag", "bezahlen", "zu bezahlen", "bezahlt", null, "m", "계산서는 금요일까지 내야 한다."],
      ["Der Antrag", 0, "online", "stellen", "zu stellen", "gestellt", null, "m", "신청은 온라인으로 해야 한다."],
      ["Das Wasser", 0, "ohne Bedenken", "trinken", "zu trinken", "getrunken", "trinkbar", "k", "그 물은 안심하고 마실 수 있다."],
      ["Die Schrift", 0, "kaum", "lesen", "zu lesen", "gelesen", "lesbar", "k", "그 글씨는 거의 읽을 수 없다."],
      ["Der Text", 0, "gut", "übersetzen", "zu übersetzen", "übersetzt", "übersetzbar", "k", "그 글은 잘 번역할 수 있다."],
      ["Die Pilze", 1, "nicht", "essen", "zu essen", "gegessen", "essbar", "k", "그 버섯들은 먹을 수 없다."],
      ["Die Jacke", 0, "bei 30 Grad", "waschen", "zu waschen", "gewaschen", "waschbar", "k", "그 재킷은 30도에서 빨 수 있다."],
      ["Das Verhalten", 0, "kaum", "erklären", "zu erklären", "erklärt", "erklärbar", "k", "그 행동은 거의 설명할 수 없다."],
      ["Das Projekt", 0, "bis Ende Mai", "machen", "zu schaffen", "geschafft", "machbar", "k", "그 프로젝트는 5월 말까지 해낼 수 있다."],
      ["Die Unterschrift", 0, "deutlich", "erkennen", "zu erkennen", "erkannt", "erkennbar", "k", "서명은 분명히 알아볼 수 있다."],
      ["Die Wohnung", 0, "kaum", "bezahlen", "zu bezahlen", "bezahlt", "bezahlbar", "k", "그 집은 월세를 거의 감당할 수 없다."],
      ["Das Material", 0, "mehrmals", "verwenden", "zu verwenden", "verwendet", "verwendbar", "k", "그 재료는 여러 번 쓸 수 있다."],
      ["Die Galerie", 0, "gut", "erreichen", "zu erreichen", "erreicht", "erreichbar", "k", "그 갤러리는 찾아가기 쉽다."],
      ["Die Argumente", 1, "gut", "nachvollziehen", "nachzuvollziehen", "nachvollzogen", "nachvollziehbar", "k", "그 논거들은 잘 이해된다."],
      ["Die beiden Bilder", 1, "kaum", "vergleichen", "zu vergleichen", "verglichen", "vergleichbar", "k", "두 그림은 거의 비교할 수 없다."],
      ["Die Formulare", 1, "vollständig", "ausfüllen", "auszufüllen", "ausgefüllt", null, "m", "서류는 빠짐없이 작성해야 한다."],
      ["Die Tür", 0, "nachts", "abschließen", "abzuschließen", "abgeschlossen", null, "m", "문은 밤에 잠가야 한다."],
      ["Der Müll", 0, "richtig", "trennen", "zu trennen", "getrennt", null, "m", "쓰레기는 제대로 분리해야 한다."],
      ["Die Werke", 1, "nicht", "berühren", "zu berühren", "berührt", null, "m", "작품은 만지면 안 된다."],
      ["Das Formular", 0, "bis morgen", "abgeben", "abzugeben", "abgegeben", null, "m", "서류는 내일까지 제출해야 한다."],
      ["Die Hausordnung", 0, "unbedingt", "beachten", "zu beachten", "beachtet", null, "m", "건물 규칙은 꼭 지켜야 한다."],
      ["Der Schaden", 0, "leicht", "reparieren", "zu reparieren", "repariert", "reparierbar", "k", "그 손상은 쉽게 고칠 수 있다."],
      ["Das Ergebnis", 0, "leicht", "vorhersagen", "vorherzusagen", "vorhergesagt", "vorhersagbar", "k", "그 결과는 쉽게 예측할 수 있다."],
      ["Die Kosten", 1, "genau", "berechnen", "zu berechnen", "berechnet", "berechenbar", "k", "비용은 정확히 계산할 수 있다."],
    ];
    const items = [];
    L.forEach(([s, pl, adv, inf, zu, pc, bar, mode, ko]) => {
      const ist = pl ? "sind" : "ist", lasst = pl ? "lassen" : "lässt", mod = mode === "m" ? (adv === "nicht" ? "dürfen nicht" : "muss") : "kann";
      const passiv = `${s} ${mode === "m" ? (pl ? (adv === "nicht" ? "dürfen" : "müssen") : (adv === "nicht" ? "darf" : "muss")) : (pl ? "können" : "kann")} ${adv} ${pc} werden.`;
      const realInf = zu.replace(/^zu /, "");
      const plain = inf === "machen" ? "schaffen" : inf;
      items.push(choice(`${s} ${ist} ${adv} ___.`, ko, zu, [plain, pc, "zu " + pc], `sein + <b>zu</b> + 동사원형 (${mode === "m" ? "~해야 한다" : "~할 수 있다"})${/zu./.test(zu) && !/^zu /.test(zu) ? " · 분리동사는 사이에 zu" : ""}`));
      items.push(choice(`${s} ___ ${adv} ${zu}.`, ko, ist, [pl ? "ist" : "sind", pl ? "werden" : "wird", pl ? "haben" : "hat"], `sein + zu 구문 · 주어가 ${pl ? "복수" : "단수"} → <b>${ist}</b>`));
      items.push(choice(`같은 뜻: ${passiv}`, ko, `${s} ${ist} ${adv} ${zu}.`, [`${s} ${ist} ${adv} ${plain}.`, `${s} ${pl ? "haben" : "hat"} ${adv} ${zu}.`, `${s} ${pl ? "werden" : "wird"} ${adv} ${zu}.`], "수동(können/müssen + 과거분사 + werden) = <b>sein + zu + 동사원형</b>"));
      if (mode === "k") {
        const lInf = /^zu /.test(zu) ? realInf : realInf.replace("zu", "");
        items.push(choice(`${s} ___ sich ${adv} ${lInf}.`, ko, lasst, [ist, pl ? "werden" : "wird", pl ? "haben" : "hat"], `sich <b>lassen</b> + 동사원형 = ~될 수 있다 · ${pl ? "복수" : "단수"} → <b>${lasst}</b>`));
        items.push(write(`${s} ${lasst} sich ${adv} ___.`, ko, lInf, `sich lassen + <b>동사원형</b>`));
      }
      if (bar) {
        items.push(choice(`${s} ${ist} ${adv} ___.`, ko + " (형용사로)", bar, [realInf.replace(/^zu/, "") + "bar", pc + "bar", pc], `-bar 형용사 = ~될 수 있는 → <b>${bar}</b>`));
        items.push(write(`${passiv.replace(" werden.", " werden.")} = ${s} ${ist} ${adv} ___.`, ko, bar, `<b>${bar}</b>`));
      }
      if (mode === "m") items.push(choice(`${s} ${ist} ${adv} ${zu}. — 무슨 뜻?`, ko, adv === "nicht" ? "~하면 안 된다" : "~해야 한다", adv === "nicht" ? ["~할 수 있다", "~할 수 없다", "~해야 한다"] : ["~할 수 있다", "~하면 안 된다", "~했다"], `sein + zu 는 문맥에 따라 '해야 한다/할 수 있다' · 여기서는 <b>${adv === "nicht" ? "~하면 안 된다" : "~해야 한다"}</b>`));
    });
    // bleiben + zu, es gibt … zu
    [["Ob das klappt, bleibt ___.", "그게 될지는 아직 지켜봐야 한다.", "abzuwarten"], ["Es bleibt noch viel ___.", "아직 할 일이 많이 남았다.", "zu tun"], ["Es gibt noch einiges ___.", "아직 이야기할 게 좀 있다.", "zu besprechen"], ["Hier gibt es nichts mehr ___.", "여기서는 더 볼 게 없다.", "zu sehen"]].forEach(([q, ko, a]) => {
      items.push(choice(q, ko, a, [a.replace(/^zu /, "").replace("zu", ""), "zu " + a.replace(/^zu /, "") + "t", a.replace(/^zu /, "ge") + "t"], `bleiben/es gibt + <b>zu</b> + 동사원형`));
    });
    add("passiversatz", take(items, 140));
  }

  /* ===== inf-perfekt ===== */
  {
    // 능동 이전: [목적어·설명, 과거분사, haben|sein, 한국어 과거 어간(…했)]
    const ACT = [
      ["den Termin", "vergessen", "haben", "약속을 잊었", "b"], ["zu spät", "gekommen", "sein", "늦게 왔", "b"], ["so viel Geld", "ausgegeben", "haben", "돈을 그렇게 많이 썼", "b"],
      ["das Bild selbst", "gemalt", "haben", "그 그림을 직접 그렸", "g"], ["den Brief nicht", "gelesen", "haben", "편지를 읽지 않았", "b"], ["allein nach Japan", "gereist", "sein", "혼자 일본에 여행 갔", "g"],
      ["die Wahrheit", "gesagt", "haben", "사실을 말했", "g"], ["die Prüfung", "bestanden", "haben", "시험에 합격했", "g"], ["in Wien", "studiert", "haben", "빈에서 공부했", "g"],
      ["nichts davon", "gewusst", "haben", "그것에 대해 아무것도 몰랐", "b"], ["den Schlüssel", "verloren", "haben", "열쇠를 잃어버렸", "b"], ["gestern zu Hause", "geblieben", "sein", "어제 집에 있었", "b"],
      ["rechtzeitig", "angekommen", "sein", "제때 도착했", "g"], ["den Vertrag", "unterschrieben", "haben", "계약서에 서명했", "g"],
    ];
    /* 과거 어간(…했) → 해/와/봐 꼴: 했→해, 왔→와, 썼→써, 잊었→잊어 */
    const SEO = (k) => k.replace(/었$/, "어").replace(/았$/, "아").replace(/했$/, "해").replace(/[가-힣]$/, (c) => ((c.charCodeAt(0) - 44032) % 28 === 20 && c !== "있" ? String.fromCharCode(c.charCodeAt(0) - 20) : c === "있" ? "있어" : c));
    const AINTRO = [["Er behauptet,", (k) => `그는 ${k}다고 주장한다.`, "gb"], ["Ich bin froh,", (k) => `${SEO(k)}서 다행이다.`, "g"], ["Sie bereut es,", (k) => `그녀는 ${k}던 것을 후회한다.`, "b"], ["Er gibt zu,", (k) => `그는 ${k}다고 인정한다.`, "b"], ["Sie bestreitet,", (k) => `그녀는 ${k}다는 것을 부인한다.`, "gb"], ["Es tut mir leid,", (k) => `${SEO(k)}서 미안해.`, "b"], ["Sie ist stolz darauf,", (k) => `그녀는 ${k}던 것이 자랑스럽다.`, "g"]];
    // 수동: [설명, 과거분사, 한국어 어간, 과거(…됐/받았), 관형(…된/받은)]
    const PAS = [
      ["zur Eröffnung", "eingeladen", "개막식에 초대받", "개막식에 초대받았"], ["vom Chef", "gelobt", "사장님께 칭찬받", "사장님께 칭찬받았"],
      ["in der Zeitung", "erwähnt", "신문에 언급되", "신문에 언급됐"], ["für den Preis", "nominiert", "상 후보로 지명되", "상 후보로 지명됐"],
      ["öffentlich", "kritisiert", "공개적으로 비판받", "공개적으로 비판받았"], ["ernst", "genommen", "진지하게 받아들여지", "진지하게 받아들여졌"],
      ["bei der Arbeit", "gestört", "일할 때 방해받", "일할 때 방해받았"], ["nach meiner Meinung", "gefragt", "의견을 묻는 질문을 받", "의견을 묻는 질문을 받았"],
["zum Essen", "eingeladen", "식사에 초대받", "식사에 초대받았"],
    ];
    const PSIM = [["Sie hofft,", (k) => `그녀는 ${k}기를 바란다.`], ["Er hat Angst davor,", (k) => `그는 ${k}는 것을 두려워한다.`], ["Niemand mag es,", (k) => `아무도 ${k}는 것을 좋아하지 않는다.`]];
    const PANT = [["Er ist stolz darauf,", (k) => `그는 ${k}던 것이 자랑스럽다.`], ["Sie ist froh,", (k) => `그녀는 ${SEO(k)}서 기쁘다.`]], PBAD = [["Er beklagt sich darüber,", (k) => `그는 ${k}다고 불평한다.`], ["Sie erinnert sich daran,", (k) => `그녀는 ${k}던 것을 기억한다.`]];
    const infOf = (pc) => ({ vergessen: "vergessen", gekommen: "kommen", ausgegeben: "auszugeben", gemalt: "malen", gelesen: "lesen", gereist: "reisen", gesagt: "sagen", bestanden: "bestehen", studiert: "studieren", gewusst: "wissen", verloren: "verlieren", geblieben: "bleiben", angekommen: "anzukommen", unterschrieben: "unterschreiben" })[pc];
    const zuInf = (pc) => { const i = infOf(pc); return /zu/.test(i) && i !== "zu" && /^(aus|an)zu/.test(i) ? i : "zu " + i; };
    const items = [];
    ACT.forEach(([pre, pc, aux, k, tag], i) => {
      const right = `${pc} zu ${aux}`, wrong = `${pc} zu ${aux === "haben" ? "sein" : "haben"}`;
      const OK = AINTRO.filter((x) => x[2].includes(tag));
      OK.forEach(([intro, ko]) => {
        items.push(choice(`${intro} ${pre} ___.`, ko(k), right, [wrong, zuInf(pc), `${pc} zu werden`], `이미 한 일 + 능동 → 과거분사 + zu + <b>${aux}</b> (${pc}는 ${aux}와 함께)`));
      });
      const w1 = OK[i % OK.length], w2 = OK[(i + 1) % OK.length];
      items.push(write(`${w1[0]} ${pre} ${pc} zu ___.`, w1[1](k), aux, `${pc}의 완료 조동사 → <b>${aux}</b>`));
      items.push(choice(`${w2[0]} ${pre} ___.`, w2[1](k), right, [`zu ${pc} ${aux}`, `${pc} ${aux} zu`, wrong], `어순: 과거분사 + <b>zu</b> + ${aux}`));
    });
    PAS.forEach(([pre, pc, kst, kp], i) => {
      const bad = /^(kritisiert|gestört)$/.test(pc);
      PSIM.filter((_, j) => (bad ? j > 0 : j === 0)).forEach(([intro, ko]) => items.push(choice(`${intro} ${pre.replace("meiner", intro.startsWith("Er") ? "seiner" : "ihrer")} ___.`, ko(kst), `${pc} zu werden`, [`${pc} zu haben`, `${pc} worden zu sein`, `${pc} zu sein`], "수동 + 동시 → 과거분사 + <b>zu werden</b>")));
      (bad ? PBAD : PANT).forEach(([intro, ko]) => {
        items.push(choice(`${intro} ${pre.replace("meiner", intro.startsWith("Er") ? "seiner" : "ihrer")} ___.`, ko(kp), `${pc} worden zu sein`, [`${pc} zu werden`, `${pc} geworden zu sein`, `${pc} zu haben`], "수동 + 이전 → 과거분사 + <b>worden zu sein</b>"));
        items.push(write(`${intro} ${pre.replace("meiner", intro.startsWith("Er") ? "seiner" : "ihrer")} ${pc} ___ zu sein.`, ko(kp), "worden", "수동 완료 부정사에서는 geworden이 아니라 <b>worden</b>"));
      });
    });
    add("inf-perfekt", take(items, 140));
  }

  /* ===== genitiv-praep ===== */
  {
    const G = { aufgrund: "c", infolge: "c", wegen: "c", angesichts: "c", bezüglich: "a", hinsichtlich: "a", trotz: "t", ungeachtet: "t", statt: "s", anstelle: "s", mittels: "m", zwecks: "z", anlässlich: "o", seitens: "i", innerhalb: "in", außerhalb: "out", während: "d" };
    const MEANKO = { c: "~때문에", a: "~에 관해", t: "~에도 불구하고", s: "~대신에", m: "~을 써서", z: "~을 위해", o: "~을 맞아", i: "~측에서", in: "~안에", out: "~밖에", d: "~동안" };
    // [전치사, 앞, 관사, 나머지 명사구, 뒤, 한국어, 관사 오답]
    const L = [
      ["aufgrund", "", "des", "starken Regens", " wurde das Konzert abgesagt.", "폭우 때문에 콘서트가 취소됐다."],
      ["angesichts", "", "der", "hohen Kosten", " verzichten wir auf das Projekt.", "높은 비용을 고려해 우리는 그 프로젝트를 포기한다."],
      ["bezüglich", "", "des", "Vertrags", " haben wir noch einige Fragen.", "계약에 관해 아직 질문이 몇 가지 있다."],
      ["infolge", "", "eines", "Unfalls", " ist die Autobahn gesperrt.", "사고로 인해 고속도로가 통제됐다."],
      ["mittels", "Die Daten werden ", "einer", "App", " erfasst.", "데이터는 앱을 이용해 수집된다."],
      ["ungeachtet", "", "aller", "Warnungen", " fuhr er weiter.", "온갖 경고에도 불구하고 그는 계속 운전했다."],
      ["anlässlich", "", "seines", "80. Geburtstags", " gibt es eine Ausstellung.", "그의 80번째 생일을 맞아 전시가 열린다."],
      ["seitens", "", "der", "Stadt", " gab es keine Unterstützung.", "시 쪽에서는 아무 지원이 없었다."],
      ["innerhalb", "Bitte zahlen Sie ", "einer", "Woche", ".", "일주일 이내에 지불해 주세요."],
      ["außerhalb", "Das Atelier liegt ", "der", "Stadt", ".", "작업실은 도시 밖에 있다."],
      ["anstelle", "", "eines", "Briefes", " schickte er eine E-Mail.", "편지 대신 그는 이메일을 보냈다."],
      ["während", "", "der", "Pandemie", " arbeiteten viele von zu Hause.", "팬데믹 동안 많은 사람이 집에서 일했다."],
      ["außerhalb", "", "der", "Öffnungszeiten", " ist das Museum geschlossen.", "개관 시간 외에는 박물관이 닫혀 있다."],
      ["hinsichtlich", "", "des", "Wetters", " bin ich unsicher.", "날씨에 관해서는 확신이 없다."],
      ["trotz", "", "seiner", "Krankheit", " hat er das Bild fertig gemalt.", "병에도 불구하고 그는 그림을 끝까지 그렸다."],
      ["mittels", "Das Paket wird ", "eines", "Kuriers", " zugestellt.", "소포는 택배 기사를 통해 배달된다."],
      ["anlässlich", "", "der", "Eröffnung", " hält die Direktorin eine Rede.", "개막을 맞아 관장이 연설을 한다."],
      ["seitens", "", "der", "Galerie", " gibt es keine Einwände.", "갤러리 측에서는 이의가 없다."],
      ["innerhalb", "", "des", "Teams", " gibt es Streit.", "팀 안에서 다툼이 있다."],
      ["aufgrund", "", "des", "Streiks", " fallen viele Züge aus.", "파업 때문에 많은 기차가 운행하지 않는다."],
      ["bezüglich", "", "Ihrer", "Anfrage", " melden wir uns morgen.", "문의하신 건에 관해 내일 연락드리겠습니다."],
      ["statt", "", "eines", "Taxis", " nahmen wir die U-Bahn.", "택시 대신 우리는 지하철을 탔다."],
      ["angesichts", "", "der", "aktuellen Lage", " bleibt das Büro geschlossen.", "현재 상황을 고려해 사무실은 계속 닫는다."],
      ["während", "", "des", "Konzerts", " war es ganz still.", "콘서트 동안 아주 조용했다."],
      ["infolge", "", "des", "Hochwassers", " mussten viele Menschen ihre Häuser verlassen.", "홍수의 결과로 많은 사람이 집을 떠나야 했다."],
      ["ungeachtet", "", "der", "Kritik", " hält er an seinem Plan fest.", "비판에도 불구하고 그는 계획을 고수한다."],
    ];
    const ALLP = Object.keys(G);
    const ARTW = { des: ["dem", "der", "den"], der: ["die", "den", "dem"], eines: ["einem", "einen", "ein"], einer: ["eine", "einem", "einen"], seines: ["seinem", "seinen", "sein"], seiner: ["seine", "seinem", "seinen"], aller: ["alle", "allen", "alles"], Ihrer: ["Ihre", "Ihrem", "Ihren"] };
    const items = [];
    L.forEach(([p, pre, art, np, post, ko]) => {
      const grp = G[p], wrongs = shuffle(ALLP.filter((x) => G[x] !== grp && x !== "wegen" && x !== "trotz" && x !== "während")).slice(0, 3);
      const P = (x) => (pre ? x : cap(x));
      items.push(choice(`${pre}${pre ? "___" : "___"} ${art} ${np}${post}`, ko, P(p), wrongs.map(P), `${MEANKO[grp]} → <b>${p}</b> + 2격`));
      items.push(choice(`${pre}${P(p)} ___ ${np}${post}`, ko, art, ARTW[art], `${p} + <b>2격</b> → <b>${art}</b> ${np}`));
      items.push(write(`${pre}___ ${art} ${np}${post}`, ko, ALLP.filter((x) => G[x] === grp && x !== "wegen" && x !== "während" && x !== "trotz" || x === p).map(P), `${MEANKO[grp]} → <b>${ALLP.filter((x) => G[x] === grp).join(" / ")}</b>`));
      items.push(choice(`‘${p}’의 뜻은?`, `${pre}${P(p)} ${art} ${np}${post}`, MEANKO[grp], shuffle(Object.values(MEANKO).filter((m) => m !== MEANKO[grp])).slice(0, 3), `<b>${p}</b> = ${MEANKO[grp]}`));
    });
    // 시간 명사구 2격 연습
    const TIME = [["eine Woche", "einer Woche", "일주일"], ["ein Monat", "eines Monats", "한 달"], ["ein Jahr", "eines Jahres", "1년"], ["die Ferien", "der Ferien", "방학"], ["der Sommer", "des Sommers", "여름"], ["die Arbeitszeit", "der Arbeitszeit", "근무 시간"], ["das Wochenende", "des Wochenendes", "주말"], ["die Saison", "der Saison", "시즌"]];
    [["innerhalb", "안에"], ["außerhalb", "밖에(외에)"], ["während", "동안"]].forEach(([p, k]) => TIME.forEach(([nom, gen, ko]) => {
      const [a] = gen.split(" ");
      items.push(write(`${cap(p)} ___ ${gen.split(" ").slice(1).join(" ")} … (${nom})`, `${ko} ${k}`, a, `${p} + 2격 → <b>${gen}</b>`));
    }));
    add("genitiv-praep", take(items, 140));
  }

  /* ===== als-ob ===== */
  {
    const PER = [
      { s: "er", ko: "그는", ko2: "그가", tut: "tut", ben: "benimmt sich", red: "redet", k: 0 },
      { s: "sie", ko: "그녀는", ko2: "그녀가", tut: "tut", ben: "benimmt sich", red: "redet", k: 0 },
      { s: "du", ko: "너는", ko2: "네가", tut: "tust", ben: "benimmst dich", red: "redest", k: 1 },
      { s: "die Kinder", p: "sie", ko: "아이들은", ko2: "아이들이", tut: "tun", ben: "benehmen sich", red: "reden", k: 2 },
    ];
    const K2 = { sein: ["wäre", "wärst", "wären"], haben: ["hätte", "hättest", "hätten"], wissen: ["wüsste", "wüsstest", "wüssten"], können: ["könnte", "könntest", "könnten"] };
    const IND = { sein: ["ist", "bist", "sind"], haben: ["hat", "hast", "haben"], wissen: ["weiß", "weißt", "wissen"], können: ["kann", "kannst", "können"] };
    const PAST = { sein: ["war", "warst", "waren"], haben: ["hatte", "hattest", "hatten"], wissen: ["wusste", "wusstest", "wussten"], können: ["konnte", "konntest", "konnten"] };
    // [앞, 뒤(분사 등), 동사, 한국어 관형형]
    const C = [
      ["krank", "", "sein", "아픈"], ["der Chef", "", "sein", "사장인"], ["alles", "", "wissen", "모든 걸 아는"], ["viel Geld", "", "haben", "돈이 많은"],
      ["keine Zeit", "", "haben", "시간이 없는"], ["perfekt Deutsch", "sprechen", "können", "독일어를 완벽하게 할 줄 아는"], ["hier zu Hause", "", "sein", "여기가 자기 집인"],
      ["nichts", "gehört", "haben", "아무것도 못 들은"], ["einen Geist", "gesehen", "haben", "유령을 본"], ["die ganze Nacht nicht", "geschlafen", "haben", "밤새 한숨도 못 잔"],
      ["gerade aus dem Urlaub", "gekommen", "sein", "방금 휴가에서 돌아온"], ["das Bild selbst", "gemalt", "haben", "그 그림을 직접 그린"], ["den Preis", "gewonnen", "haben", "상을 받은"],
      ["sehr müde", "", "sein", "아주 피곤한"],
    ];
    const INTRO = [
      (p) => [`${cap(p.s)} ${p.tut} so,`, (a) => `${p.ko} 마치 ${a} 것처럼 군다.`],
      (p) => [`${cap(p.s)} ${p.ben},`, (a) => `${p.ko} 마치 ${a} 것처럼 행동한다.`],
      (p) => [`Es sieht so aus,`, (a) => `${p.ko2} 마치 ${a} 것처럼 보인다.`],
      (p) => [`${cap(p.s)} ${p.red},`, (a) => `${p.ko} 마치 ${a} 것처럼 말한다.`],
    ];
    const items = [];
    PER.forEach((p, pi) => C.forEach(([pre0, post, v, adn], ci) => {
      const pre = pre0 === "der Chef" ? (p.k === 2 ? "die Chefs" : p.s === "sie" ? "die Chefin" : pre0) : pre0;
      const subj = p.p || p.s;
      const f = K2[v][p.k], past = !!post && v !== "können";
      const [intro, ko] = INTRO[(pi + ci) % INTRO.length](p);
      const tail = post ? `${pre} ${post}` : pre;
      items.push(choice(`${intro} als ob ${subj} ${tail} ___.`, ko(adn), f, [IND[v][p.k], PAST[v][p.k], v === "sein" ? ["würde", "würdest", "würden"][p.k] : K2[v === "haben" ? "sein" : "haben"][p.k]], `als ob + <b>접속법 2식</b>${past ? " (과거: hätte/wäre + 과거분사)" : ""} → <b>${f}</b>`));
      if ((pi + ci) % 2 === 0) items.push(write(`${intro} als ___ ${subj} ${tail}.`, ko(adn), f, `ob 없이 → als 바로 뒤에 동사: als <b>${f}</b> ${subj} …`));
      if ((pi + ci) % 3 === 0) items.push(choice(`${intro} …`, ko(adn), `als ${f} ${subj} ${tail}`, [`als ${subj} ${f} ${tail}`, `als ob ${f} ${subj} ${tail}`, `als ob ${subj} ${IND[v][p.k]} ${tail}`], "als ob → 동사 끝 / als → 동사 바로 뒤"));
    }));
    add("als-ob", take(items, 150));
  }

  /* ===== korrelat ===== */
  {
    // [문장(___ = 상관어), 정답, 동사+전치사, 전치사, 한국어]
    const D = [
      ["Ich lege großen Wert ___, dass alles pünktlich ist.", "darauf", "Wert legen", "auf", "나는 모든 게 제시간에 되는 걸 아주 중요하게 생각한다."],
      ["Wir haben uns ___ geärgert, dass niemand kam.", "darüber", "sich ärgern", "über", "아무도 오지 않아서 우리는 화가 났다."],
      ["Er hat sich ___ gewöhnt, früh aufzustehen.", "daran", "sich gewöhnen", "an", "그는 일찍 일어나는 데 익숙해졌다."],
      ["Sie hat ___ beigetragen, dass das Projekt gelingt.", "dazu", "beitragen", "zu", "그녀는 프로젝트가 성공하는 데 기여했다."],
      ["Ich bin ___ überzeugt, dass wir es schaffen.", "davon", "überzeugt sein", "von", "나는 우리가 해낼 거라고 확신한다."],
      ["Es kommt ___ an, wie viel Zeit wir haben.", "darauf", "ankommen", "auf", "우리에게 시간이 얼마나 있느냐가 중요하다."],
      ["Es geht ___, eine Lösung zu finden.", "darum", "es geht", "um", "해결책을 찾는 게 관건이다."],
      ["Ich habe Angst ___, die Prüfung nicht zu bestehen.", "davor", "Angst haben", "vor", "시험에 떨어질까 봐 무섭다."],
      ["Er hat sich ___ entschieden, in Wien zu bleiben.", "dafür", "sich entscheiden", "für", "그는 빈에 남기로 결정했다."],
      ["Sie hat mich ___ erinnert, die Rechnung zu bezahlen.", "daran", "erinnern", "an", "그녀가 계산서 내는 걸 나에게 상기시켜 줬다."],
      ["Wir haben ___ gesprochen, ob wir umziehen.", "darüber", "sprechen", "über", "우리는 이사할지에 대해 이야기했다."],
      ["Ich warte ___, dass du anrufst.", "darauf", "warten", "auf", "네가 전화하기를 기다리고 있어."],
      ["Er beschwert sich ___, dass es zu laut ist.", "darüber", "sich beschweren", "über", "그는 너무 시끄럽다고 불평한다."],
      ["Ich freue mich ___, dich bald wiederzusehen.", "darauf", "sich freuen", "auf", "곧 너를 다시 볼 생각에 설렌다."],
      ["Die Schwierigkeit besteht ___, genug Geld zu finden.", "darin", "bestehen", "in", "어려움은 충분한 돈을 구하는 데 있다."],
      ["Sie bittet ___, leise zu sein.", "darum", "bitten", "um", "그녀는 조용히 해 달라고 부탁한다."],
      ["Er hat ___ aufgehört, Fleisch zu essen.", "damit", "aufhören", "mit", "그는 고기를 끊었다."],
      ["Wir rechnen ___, dass es teurer wird.", "damit", "rechnen", "mit", "우리는 더 비싸질 거라고 예상한다."],
      ["Ich denke oft ___, wie schön der Urlaub war.", "daran", "denken", "an", "휴가가 얼마나 좋았는지 자주 생각한다."],
      ["Er träumt ___, ein eigenes Atelier zu haben.", "davon", "träumen", "von", "그는 자기 작업실을 갖는 꿈을 꾼다."],
      ["Das hängt ___ ab, ob es regnet.", "davon", "abhängen", "von", "비가 오느냐에 달려 있다."],
      ["Sie kümmert sich ___, dass alles fertig wird.", "darum", "sich kümmern", "um", "그녀는 모든 게 끝나도록 챙긴다."],
      ["Er fragt ___, wann der Kurs beginnt.", "danach", "fragen", "nach", "그는 수업이 언제 시작하는지 묻는다."],
      ["Sie hat mir ___ geholfen, den Umzug zu organisieren.", "dabei", "helfen", "bei", "그녀는 내가 이사를 준비하는 걸 도와줬다."],
      ["Ich interessiere mich ___, wie das Bild entstanden ist.", "dafür", "sich interessieren", "für", "그 그림이 어떻게 만들어졌는지 궁금하다."],
      ["Wir sind ___ einverstanden, dass du später kommst.", "damit", "einverstanden sein", "mit", "네가 나중에 오는 거 괜찮아."],
      ["Es liegt ___, dass er zu wenig schläft.", "daran", "liegen", "an", "그건 그가 잠을 너무 적게 자기 때문이다."],
      ["Ich zweifle ___, dass er die Wahrheit sagt.", "daran", "zweifeln", "an", "그가 사실을 말하는지 의심스럽다."],
      ["Er ist stolz ___, die Prüfung bestanden zu haben.", "darauf", "stolz sein", "auf", "그는 시험에 합격한 것을 자랑스러워한다."],
      ["Sie hat sich ___ entschuldigt, dass sie zu spät kam.", "dafür", "sich entschuldigen", "für", "그녀는 늦게 온 것에 대해 사과했다."],
    ];
    const ES = [
      ["Ich finde ___ schade, dass du schon gehst.", "네가 벌써 가다니 아쉬워."], ["___ ist wichtig, dass alle pünktlich sind.", "모두 제시간에 오는 게 중요하다."],
      ["Mir fällt ___ schwer, früh aufzustehen.", "일찍 일어나는 게 힘들다."], ["Er hat ___ abgelehnt, mitzukommen.", "그는 같이 가는 걸 거절했다."],
      ["Wir haben ___ geschafft, das Bild rechtzeitig fertigzustellen.", "우리는 그림을 제때 완성해 냈다."], ["Ich bedauere ___, dass ich nicht kommen kann.", "못 가게 돼서 유감이다."],
      ["Sie genießt ___, allein zu reisen.", "그녀는 혼자 여행하는 걸 즐긴다."], ["Ich kann ___ kaum erwarten, dich zu sehen.", "너를 빨리 보고 싶어 못 참겠어."],
      ["Mir gefällt ___, dass das Atelier so hell ist.", "작업실이 이렇게 밝아서 마음에 든다."], ["___ freut mich, dass du gekommen bist.", "와 줘서 기뻐."],
    ];
    const DA = ["darauf", "darüber", "daran", "dazu", "davon", "darum", "davor", "dafür", "damit", "darin", "danach", "dabei"];
    const PR = ["auf", "über", "an", "zu", "von", "um", "vor", "für", "mit", "in", "nach", "bei"];
    const items = [];
    D.forEach(([q, a, v, p, ko]) => {
      items.push(choice(q, ko, a, others(DA, a), `${v} <b>${p}</b> → da(r) + ${p} = <b>${a}</b>`));
      items.push(write(q, ko, a, `${v} <b>${p}</b> → <b>${a}</b>`));
      items.push(choice(`${v} ___ (+ dass / zu 부정사)`, ko, p, others(PR, p).map((x) => (v === "sprechen" && x === "von" ? "auf" : x)), `${v} + <b>${p}</b>`));
    });
    ES.forEach(([q, ko]) => {
      const A = q.startsWith("___") ? "Es" : "es";
      items.push(choice(q, ko, A, (A === "Es" ? ["Darauf", "Dafür", "Daran"] : ["darauf", "dafür", "daran"]), "dass절·zu 부정사를 미리 받는 <b>es</b>"));
      items.push(write(q, ko, A, "<b>es</b>"));
    });
    add("korrelat", take(items, 120));
  }

  /* ===== konzessiv ===== */
  {
    // A(양보): [주어, 동사, 나머지, trotz + 2격|null, 한국어(…는데도)], B(결과): [주어, 동사, 나머지, 한국어]
    const L = [
      [["es", "regnet", ""], "des Regens", "비가 오는데도", ["wir", "gehen", "spazieren"], "우리는 산책하러 간다"],
      [["er", "ist", "krank"], "seiner Krankheit", "그는 아픈데도", ["er", "geht", "zur Arbeit"], "출근한다"],
      [["das Bild", "ist", "teuer"], "des hohen Preises", "그 그림은 비싼데도", ["sie", "kauft", "es"], "그녀는 그것을 산다"],
      [["ich", "bin", "müde"], "meiner Müdigkeit", "나는 피곤한데도", ["ich", "male", "weiter"], "계속 그림을 그린다"],
      [["der Zug", "hat", "Verspätung"], "der Verspätung", "기차가 연착됐는데도", ["wir", "kommen", "pünktlich an"], "우리는 제시간에 도착한다"],
      [["sie", "hat", "wenig Zeit"], null, "그녀는 시간이 별로 없는데도", ["sie", "hilft", "uns"], "우리를 돕는다"],
      [["es", "ist", "kalt"], "der Kälte", "추운데도", ["die Kinder", "spielen", "draußen"], "아이들은 밖에서 논다"],
      [["er", "hat", "viel gelernt"], null, "그는 공부를 많이 했는데도", ["er", "hat", "die Prüfung nicht bestanden"], "시험에 떨어졌다"],
      [["die Miete", "ist", "hoch"], "der hohen Miete", "월세가 비싼데도", ["wir", "bleiben", "in der Wohnung"], "우리는 그 집에 계속 산다"],
      [["das Museum", "ist", "voll"], null, "박물관이 붐비는데도", ["ich", "finde", "die Ausstellung toll"], "나는 전시가 아주 좋다"],
      [["sie", "spricht", "gut Deutsch"], null, "그녀는 독일어를 잘하는데도", ["sie", "versteht", "den Dialekt nicht"], "사투리를 못 알아듣는다"],
      [["der Film", "war", "lang"], "der Länge", "영화가 길었는데도", ["niemand", "war", "gelangweilt"], "아무도 지루해하지 않았다"],
      [["wir", "haben", "wenig Geld"], null, "우리는 돈이 별로 없는데도", ["wir", "reisen", "jedes Jahr"], "매년 여행을 간다"],
      [["es", "ist", "spät"], "der späten Stunde", "늦었는데도", ["er", "arbeitet", "noch im Atelier"], "그는 아직 작업실에서 일한다"],
      [["ich", "habe", "den Wecker gestellt"], null, "알람을 맞췄는데도", ["ich", "habe", "verschlafen"], "늦잠을 잤다"],
      [["das Wetter", "ist", "schlecht"], "des schlechten Wetters", "날씨가 나쁜데도", ["das Konzert", "findet", "statt"], "콘서트는 열린다"],
      [["er", "ist", "reich"], "seines Reichtums", "그는 부자인데도", ["er", "ist", "nicht glücklich"], "행복하지 않다"],
      [["die Aufgabe", "war", "schwer"], "der Schwierigkeit", "과제가 어려웠는데도", ["alle", "haben", "sie gelöst"], "모두 풀었다"],
    ];
    const j = (...a) => a.filter(Boolean).join(" ");
    const items = [];
    L.forEach(([[as, av, ar], np, ka, [bs, bv, br], kb]) => {
      const ko = `${ka} ${kb}.`;
      const Amain = j(as, av, ar), Asub = j(as, ar, av), Binv = j(bv, bs, br), Bnorm = j(bs, bv, br);
      items.push(choice(`___ ${Asub}, ${Binv}.`, ko, "Obwohl", ["Trotzdem", "Trotz", "Zwar"], "뒤에서 동사가 끝 → 종속 접속사 <b>obwohl</b>"));
      items.push(choice(`${cap(Amain)}, ___ ${Binv}.`, ko, "trotzdem", ["obwohl", "trotz", "zwar"], "바로 뒤에 동사 → 부사 <b>trotzdem</b>"));
      items.push(write(`${cap(Amain)}, ___ ${Binv}.`, ko, ["trotzdem", "dennoch"], "부사 <b>trotzdem / dennoch</b> + 동사"));
      if (np) items.push(choice(`___ ${np} ${Binv}.`, ko, "Trotz", ["Obwohl", "Trotzdem", "Zwar"], "2격 명사구 → 전치사 <b>trotz</b>"));
      items.push(choice("올바른 문장은?", ko, `Obwohl ${Asub}, ${Binv}.`, [`Obwohl ${Asub}, ${Bnorm}.`, `Obwohl ${Amain}, ${Bnorm}.`, `Obwohl ${Amain}, ${Binv}.`].filter((x) => x !== `Obwohl ${Asub}, ${Binv}.`), "obwohl절: 동사 끝 · 뒤 문장은 <b>동사부터</b>"));
      items.push(choice("올바른 문장은?", ko, `${cap(Amain)}, trotzdem ${Binv}.`, [`${cap(Amain)}, trotzdem ${Bnorm}.`, `${cap(Asub)}, trotzdem ${Bnorm}.`].filter((x) => x !== `${cap(Amain)}, trotzdem ${Binv}.`), "trotzdem 뒤에는 <b>동사</b>가 바로 와요"));
      items.push(choice(`${cap(j(as, av, "___", ar))}, aber ${Bnorm}.`, `${ka.replace(/는데도$/, "긴 하지만")} ${kb}.`, "zwar", ["trotzdem", "obwohl", "trotz"], "<b>zwar</b> … aber"));
    });
    add("konzessiv", take(items, 120));
  }
})();
