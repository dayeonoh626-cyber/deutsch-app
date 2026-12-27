/* 문법 문제 은행 — B2·C1 레슨 */
(function () {
  const { add, choice, write, take, josa, P, cap, V, preterite, ART, GENKO, shuffle } = GG;
  const PHR = GG.PHR.filter((ph) => V[ph.v]);
  const PRON = ["ich", "du", "er", "sie", "wir", "ihr", "sie", "Sie"];
  const HATTE = ["hatte", "hattest", "hatte", "hatten", "hattet", "hatten"], WAR = ["war", "warst", "war", "waren", "wart", "waren"];
  const HAT = ["habe", "hast", "hat", "haben", "habt", "haben"], IST = ["bin", "bist", "ist", "sind", "seid", "sind"];
  const HAETTE = ["hätte", "hättest", "hätte", "hätten", "hättet", "hätten"], WAERE = ["wäre", "wärst", "wäre", "wären", "wärt", "wären"];
  const sj = (p) => ({ "나는": "내가", "너는": "네가", "그는": "그가", "레나는": "레나가", "우리는": "우리가", "너희는": "너희가", "아이들은": "아이들이", "당신은": "당신이" })[p.ko] || p.ko;
  const lab = (p) => p.ko.replace(/는$|은$/, "");
  const stemPast = (past) => past.replace(/다$/, ""); // 숙제를 했다 → 숙제를 했

  /* ===== plusquam ===== */
  {
    const items = [];
    P.forEach((p, i) => PHR.forEach((ph, j) => {
      const v = V[ph.v], s = v.aux === "s", r = (s ? WAR : HATTE)[p.k];
      const e = `과거완료 = <b>hatte/war</b> + 과거분사 · ${ph.v}는 ${s ? "sein" : "haben"}과 → <b>${r}</b> … ${v.pc}`;
      const wr = [(s ? HATTE : WAR)[p.k], (s ? IST : HAT)[p.k], s ? "wurde" : "hätte"];
      const t = (i + j) % 3, when = /heute|jeden Tag|am Wochenende/.test(ph.de);
      if (t === 0 && !when && !/^(warten|tragen|bleiben|schlafen)$/.test(ph.v)) items.push(choice(cap(`${p.de} ___ schon ${ph.de} ${v.pc}, als ${p.de === "ich" ? "Lena" : "ich"} ankam.`), `${p.de === "ich" ? "레나가" : "내가"} 도착했을 때 ${p.ko} 이미 ${ph.past}.`, r, wr, e));
      else if (t === 1 && !when && !/nach |sehr/.test(ph.de) && !/^(bleiben|tragen|warten|besuchen)$/.test(ph.v)) items.push(choice(cap(`Nachdem ${p.de} ${ph.de} ${v.pc} ___, ${preterite("gehen")[p.k]} ${PRON[i]} nach Hause.`), `${p.ko} ${ph.adn.replace(/을$/, "은").replace(/(.)$/, (c) => ((c.charCodeAt(0) - 0xac00) % 28 === 8 ? String.fromCharCode(c.charCodeAt(0) - 4) : c)).replace(/돕은|도운$/, "도운")} 뒤에 집에 갔다.`, r, wr, `nachdem 절 안에서는 과거완료, 동사는 끝 → <b>${r}</b>`));
      else items.push(write(cap(`${p.de} ${r} schon ${ph.de} ___. (${ph.v})`), `${p.ko} 이미 ${ph.past}. (과거완료)`, v.pc, `${ph.v}의 과거분사 → <b>${v.pc}</b>`));
    }));
    add("plusquam", take(items, 160));
  }

  /* ===== passiv-modal ===== */
  {
    const OBJ = [["Das Formular", "heute ausgefüllt", "서류를 [오늘 ]작성하", 0], ["Die Rechnung", "bis Freitag bezahlt", "계산서를 [금요일까지 ]지불하", 0], ["Der Antrag", "online gestellt", "신청을 온라인으로 하", 0], ["Das Zimmer", "noch aufgeräumt", "방을 [마저 ]치우/치워/치울", 0], ["Die Fenster", "jede Woche geputzt", "창문을 [매주 ]닦/닦아/닦을", 1], ["Die Bilder", "vorsichtig verpackt", "그림들을 조심히 포장하", 1], ["Das Paket", "persönlich abgeholt", "소포를 직접 찾아오/찾아와/찾아올", 0], ["Der Müll", "richtig getrennt", "쓰레기를 제대로 분리하", 0], ["Die Hausaufgaben", "bis morgen gemacht", "숙제를 [내일까지 ]하", 1], ["Das Auto", "schnell repariert", "차를 [빨리 ]수리하", 0], ["Die Tür", "nachts abgeschlossen", "밤에 문을 잠그/잠가/잠글", 0], ["Der Text", "ins Englische übersetzt", "글을 영어로 번역하", 0], ["Die Ausstellung", "verschoben", "전시를 연기하", 0], ["Die Werke", "nicht berührt", "작품을 만지/만져/만질", 1], ["Das Problem", "sofort gelöst", "문제를 [바로 ]해결하", 0], ["Die Gäste", "am Bahnhof abgeholt", "손님들을 역에서 데려오/데려와/데려올", 1], ["Der Termin", "telefonisch vereinbart", "약속을 전화로 잡/잡아/잡을", 0], ["Die Daten", "sicher gespeichert", "데이터를 안전하게 저장하", 1], ["Das Essen", "warm serviert", "음식을 따뜻하게 내/내/낼", 0], ["Die Pflanzen", "regelmäßig gegossen", "식물에 규칙적으로 물을 주/줘/줄", 1], ["Der Vertrag", "noch unterschrieben", "계약서에 [아직 ]서명하", 0], ["Die Präsentation", "gut vorbereitet", "발표를 잘 준비하", 0]];
    // "방을 [마저 ]치우/치워/치울" → 어미를 붙여 한 문장으로. 과거 문장에서는 [때] 대신 '어제'
    const say = (ko, m, neg, past) => {
      let [a, b, c] = ko.split("/");
      if (!b) { const h = a.replace(/하$/, ""); b = h + "해"; c = h + "할"; } else { const h = a.replace(/[^\s\]]+$/, ""); b = h + b; c = h + c; }
      const w = neg
        ? { müssen: past ? a + "지 않아도 됐다" : a + "지 않아도 된다", können: past ? c + " 수 없었다" : c + " 수 없다", sollen: past ? a + "지 말아야 했다" : a + "지 말아야 한다", dürfen: past ? a + "면 안 됐다" : a + "면 안 된다" }[m]
        : { müssen: past ? b + "야 했다" : b + "야 한다", können: past ? c + " 수 있었다" : c + " 수 있다", sollen: past ? a + "기로 되어 있었다" : a + "기로 되어 있다" }[m];
      return (past ? "어제 " : "") + w.replace(/\[(.*?)\]/, past ? "" : "$1") + ".";
    };
    const M = [["müssen", "muss", "müssen", "musste", "mussten", "~해야 한다"], ["können", "kann", "können", "konnte", "konnten", "~할 수 있다"], ["sollen", "soll", "sollen", "sollte", "sollten", "~하기로 되어 있다"], ["dürfen", "darf", "dürfen", "durfte", "durften", "~해도 된다"]];
    const items = [];
    OBJ.forEach(([s, rest, ko, pl], i) => {
      M.forEach(([inf, sg, plf, psg, ppl, mko], j) => {
        const r = pl ? plf : sg;
        if (inf === "dürfen" && !/nicht/.test(rest)) return;
        items.push(choice(`${s} ___ ${rest} werden. (${inf})`, `${say(ko, inf, /nicht/.test(rest))} (수동태)`, r, [pl ? sg : plf, pl ? "werden" : "wird", inf], `화법조동사 수동태: 조동사 + 과거분사 + <b>werden</b> · 주어가 ${pl ? "복수" : "단수"} → <b>${r}</b>`));
        if (j < 2) items.push(choice(`${s} ${r} ${rest} ___.`, `${say(ko, inf, /nicht/.test(rest))} (수동태)`, "werden", ["worden", "wird", "geworden"], `화법조동사 + 과거분사 + <b>werden</b>(원형)`));
        if (j < 2) items.push(write(`${s} ___ gestern ${rest.replace(/^(heute|bis \w+|noch|jede Woche|sofort|schnell) /, "").replace(/^nachts /, "Nacht ")} werden. (${inf}, Präteritum)`, `${say(ko, inf, /nicht/.test(rest), true)} (수동태)`.replace("어제 밤에", "어젯밤에"), pl ? ppl : psg, `화법조동사 과거 + 과거분사 + werden: <b>${pl ? ppl : psg}</b>`));
      });
      if (i % 2 === 0) items.push(choice(`${s} ${pl ? "hätten" : "hätte"} ${rest} werden ___.`, `${say(ko, "müssen", false).replace("한다.", "했는데.").replace("아직 ", "").replace("마저 ", "")}`, "müssen", ["gemusst", "muss", "musste"], "과거에 대한 아쉬움: hätte + 과거분사 + werden + <b>müssen</b>(원형)"));
    });
    add("passiv-modal", take(items, 140));
  }

  /* ===== konjunktiv1 ===== */
  {
    const SG = [["Er", "그는"], ["Sie", "그녀는"], ["Der Minister", "장관은"], ["Die Kollegin", "동료는"], ["Die Ärztin", "의사는"], ["Der Künstler", "작가는"], ["Mein Chef", "상사는"], ["Die Lehrerin", "선생님은"]];
    const PL = [["Die Experten", "전문가들은"], ["Die Forscher", "연구자들은"], ["Die Nachbarn", "이웃들은"], ["Die Studenten", "학생들은"]];
    const PR = [["sei", "seien", "ist", "sind", "{x} müde", "피곤하다고", "wäre"], ["habe", "hätten", "hat", "haben", "{x} keine Zeit", "시간이 없다고", "hätte"], ["könne", "könnten", "kann", "können", "{x} morgen nicht kommen", "내일 못 온다고", "könnte"], ["müsse", "müssten", "muss", "müssen", "{x} noch arbeiten", "아직 일해야 한다고", "müsste"], ["werde", "würden", "wird", "werden", "{x} bald anrufen", "곧 전화하겠다고", "würde"], ["wolle", "wollten", "will", "wollen", "{x} mehr Geld", "돈을 더 원한다고", "wollte"], ["sei", "seien", "ist", "sind", "{x} mit dem Ergebnis zufrieden", "결과에 만족한다고", "wäre"], ["habe", "hätten", "hat", "haben", "{x} das Problem gelöst", "문제를 해결했다고", "hätte"], ["sei", "seien", "ist", "sind", "{x} gestern angekommen", "어제 도착했다고", "wäre"], ["wisse", "wüssten", "weiß", "wissen", "{x} nichts davon", "그것에 대해 모른다고", "wüsste"]];
    const items = [];
    SG.forEach(([np, ko], i) => PR.forEach(([k1, k1p, ind, indp, pred, pko, k2], j) => {
      const q = `${np} sagt, ${pred.replace("{x}", "er ___").replace(/^/, "")}.`.replace("er ___", /^(Sie|Die)/.test(np) ? "sie ___" : "er ___");
      const e = `간접 화법(기사·보고) → 접속법 1식 <b>${k1}</b> (직설법 ${ind})`;
      if ((i + j) % 4 === 0) items.push(write(q, `${ko} ${pko} 말한다.`, k1, e));
      else items.push(choice(q, `${ko} ${pko} 말한다.`, k1, [ind, k1p, k2 === k1 ? "sein" : k2].filter((x) => x !== k1), e));
    }));
    PL.forEach(([np, ko], i) => PR.forEach(([k1, k1p, ind, indp, pred, pko], j) => {
      const same = ["hätten", "könnten", "müssten", "würden", "wollten", "wüssten"].includes(k1p);
      const e = same ? `복수에서는 접속법 1식(${indp})이 직설법과 같아서 <b>접속법 2식 ${k1p}</b>로 바꿔요` : `복수 접속법 1식 → <b>${k1p}</b>`;
      items.push(choice(`${np} sagen, ${pred.replace("{x}", "sie ___")}.`, `${ko} ${pko} 말한다.`, k1p, [indp, k1, k1p === "seien" ? "sind" : "seien"].filter((x) => x !== k1p), e));
    }));
    [["Ich bin krank.", "Er sagt, er ___ krank.", "sei"], ["Ich habe Hunger.", "Sie sagt, sie ___ Hunger.", "habe"], ["Wir kommen später.", "Sie sagen, sie ___ später.", "kämen"], ["Ich kann das nicht.", "Er sagt, er ___ das nicht.", "könne"], ["Das Museum ist geschlossen.", "Es heißt, das Museum ___ geschlossen.", "sei"], ["Es gibt keine Probleme.", "Der Sprecher sagt, es ___ keine Probleme.", "gebe"], ["Ich weiß es nicht.", "Sie sagt, sie ___ es nicht.", "wisse"], ["Ich gehe nach Hause.", "Er sagt, er ___ nach Hause.", "gehe"], ["Ich nehme den Zug.", "Sie sagt, sie ___ den Zug.", "nehme"], ["Ich sehe das anders.", "Er meint, er ___ das anders.", "sehe"]]
      .forEach(([d, q, r]) => items.push(choice(`„${d}“ → ${q}`, "직접 화법을 간접 화법으로", r, { sei: ["ist", "wäre", "sein"], habe: ["hat", "hätte", "haben"], kämen: ["kommen", "kommt", "käme"], könne: ["kann", "könnte", "können"], gebe: ["gibt", "gäbe", "geben"], wisse: ["weiß", "wüsste", "wissen"], gehe: ["geht", "ginge", "gehen"], nehme: ["nimmt", "nähme", "nehmen"], sehe: ["sieht", "sähe", "sehen"] }[r], `3인칭 단수 접속법 1식 = 어간 + <b>-e</b>${r === "kämen" ? " · 복수는 직설법과 같아서 2식 kämen" : ""}`)));
    add("konjunktiv1", take(items, 140));
  }

  /* ===== partizip ===== */
  {
    const PI = [["schlafen", "Kind", "n", "자고 있는 아이"], ["lachen", "Mädchen", "n", "웃고 있는 소녀"], ["weinen", "Baby", "n", "울고 있는 아기"], ["kochen", "Wasser", "n", "끓는 물"], ["wachsen", "Stadt", "f", "성장하는 도시"], ["fahren", "Zug", "m", "달리는 기차"], ["singen", "Frau", "f", "노래하는 여자"], ["bellen", "Hund", "m", "짖는 개"], ["laufen", "Mann", "m", "달리는 남자"], ["fallen", "Blatt", "n", "떨어지는 잎"], ["passen", "Antwort", "f", "알맞은 대답"], ["folgen", "Beispiel", "n", "다음 예시"], ["blühen", "Baum", "m", "꽃 피는 나무"], ["spielen", "Junge", "m", "놀고 있는 소년"], ["warten", "Kundin", "f", "기다리는 손님"]];
    const PII = [["gekocht", "Ei", "n", "삶은 달걀", "kochen"], ["gebacken", "Kuchen", "m", "구운 케이크", "backen"], ["gemalt", "Bild", "n", "그려진 그림", "malen"], ["geschrieben", "Brief", "m", "쓰인 편지", "schreiben"], ["geöffnet", "Tür", "f", "열린 문", "öffnen"], ["geschlossen", "Fenster", "n", "닫힌 창문", "schließen"], ["repariert", "Auto", "n", "수리된 차", "reparieren"], ["verkauft", "Haus", "n", "팔린 집", "verkaufen"], ["vergessen", "Schirm", "m", "깜빡 두고 간 우산", "vergessen"], ["verloren", "Schlüssel", "m", "잃어버린 열쇠", "verlieren"], ["bestellt", "Pizza", "f", "주문한 피자", "bestellen"], ["geputzt", "Küche", "f", "청소된 부엌", "putzen"], ["gewaschen", "Hemd", "n", "빨아 놓은 셔츠", "waschen"], ["übersetzt", "Text", "m", "번역된 글", "übersetzen"], ["renoviert", "Wohnung", "f", "리모델링된 집", "renovieren"], ["gebrochen", "Arm", "m", "부러진 팔", "brechen"]];
    const END = { "def-nom": { m: "e", f: "e", n: "e" }, "def-akk": { m: "en", f: "e", n: "e" }, "def-dat": { m: "en", f: "en", n: "en" }, "ind-nom": { m: "er", f: "e", n: "es" } };
    const FR = { "def-nom": ["{A} ___ {N} ist dort.", "{K}{이} 저기 있다."], "def-akk": ["Siehst du {A} ___ {N}?", "{K}{이} 보여?"], "def-dat": ["Was ist mit {A} ___ {N}?", "{K}{은} 어떻게 된 거야?"], "ind-nom": ["Da ist {A} ___ {N}.", "저기 {K}{이} 있다."] };
    const items = [];
    const mk = (base, other, noun, g, ko, kind, i, hint) => Object.entries(FR).forEach(([key, [de, kk]], j) => {
      const [t, c] = key.split("-");
      const art = ART[t][c][g], end = END[key][g], r = base + end;
      const q = de.replace("{A}", key === "def-nom" ? cap(art) : art).replace("{N}", noun) + ` (${hint})`;
      const k2 = kk.replace("{K}{이}", josa(ko, "이", "가")).replace("{K}{은}", josa(ko, "은", "는"));
      const e = `${kind === 1 ? "Partizip I(동사+d) = <b>~하고 있는</b> (능동·진행)" : "Partizip II = <b>~된/~한</b> (수동·완료)"} + 형용사 어미 -${end} → <b>${r}</b>`;
      if ((i + j) % 4 === 0) items.push(write(q, k2, r, e));
      else items.push(choice(q, k2, r, [base, other + end, base + (end === "en" ? "e" : "en")], e));
    });
    PI.forEach(([inf, noun, g, ko], i) => mk(inf + "d", V[inf] ? V[inf].pc : "ge" + inf.replace(/en$/, "t"), noun, g, ko, 1, i, inf));
    PII.forEach(([pc, noun, g, ko, inf], i) => mk(pc, inf + "d", noun, g, ko, 2, i, inf));
    add("partizip", take(items, 130));
  }

  /* ===== n-dekl ===== */
  {
    const ND = [["Student", "Studenten", "대학생"], ["Kollege", "Kollegen", "동료"], ["Junge", "Jungen", "소년"], ["Kunde", "Kunden", "고객"], ["Nachbar", "Nachbarn", "이웃"], ["Herr", "Herrn", "신사(~씨)"], ["Mensch", "Menschen", "사람"], ["Präsident", "Präsidenten", "대통령"], ["Tourist", "Touristen", "관광객"], ["Polizist", "Polizisten", "경찰관"], ["Journalist", "Journalisten", "기자"], ["Architekt", "Architekten", "건축가"], ["Praktikant", "Praktikanten", "인턴"], ["Experte", "Experten", "전문가"], ["Franzose", "Franzosen", "프랑스인"], ["Biologe", "Biologen", "생물학자"], ["Fotograf", "Fotografen", "사진작가"], ["Komponist", "Komponisten", "작곡가"], ["Kandidat", "Kandidaten", "후보자"], ["Held", "Helden", "영웅"], ["Zeuge", "Zeugen", "증인"], ["Pilot", "Piloten", "조종사"], ["Dirigent", "Dirigenten", "지휘자"], ["Prinz", "Prinzen", "왕자"], ["Soldat", "Soldaten", "군인"], ["Assistent", "Assistenten", "조수"], ["Patient", "Patienten", "환자"], ["Psychologe", "Psychologen", "심리학자"], ["Kunststudent", "Kunststudenten", "미대생"]];
    const FR = [["akk", "Ich kenne den ___ gut.", "나는 그 {K}{을} 잘 안다."], ["dat", "Ich helfe dem ___.", "나는 그 {K}{을} 돕는다."], ["gen", "Das ist die Tasche des ___.", "이건 그 {K}의 가방이다."], ["nom", "Der ___ wartet draußen.", "그 {K}{이} 밖에서 기다린다."], ["dat", "Ich spreche mit einem ___.", "나는 어떤 {K}와(과) 이야기한다."], ["akk", "Wir fragen einen ___.", "우리는 어떤 {K}에게 묻는다."]];
    const items = [];
    ND.forEach(([nom, n, ko], i) => FR.forEach(([c, de, kk], j) => {
      const r = c === "nom" ? nom : n;
      const ko2 = kk.replace("{K}와(과)", josa(ko, "과", "와")).replace("{K}{을}", josa(ko, "을", "를")).replace("{K}{이}", josa(ko, "이", "가")).replace("{K}", ko);
      const e = c === "nom" ? `n-변화 명사도 <b>1격은 그대로</b>: der ${nom}` : `n-변화 명사: 1격 빼고 전부 <b>-(e)n</b> → ${r}${nom === "Herr" ? " (Herr는 단수에서 -n: Herrn)" : ""}`;
      const wr = c === "nom" ? [n, nom + "s", nom + "es"] : [nom, nom + (c === "gen" ? "s" : "es"), n + "s"];
      const dq = `${de} (${nom})`;
      if ((i + j) % 5 === 0) items.push(write(dq, ko2, r, e));
      else items.push(choice(dq, ko2, r, wr, e));
    }));
    add("n-dekl", take(items, 140));
  }

  /* ===== konnektoren ===== */
  {
    const items = [];
    const PAIR = [["Er spielt", "Gitarre", "Klavier", "그는", "기타", "피아노", "친다", "치지 않는다"], ["Sie spricht", "Englisch", "Französisch", "그녀는", "영어", "프랑스어", "한다", "못한다"], ["Ich trinke", "Kaffee", "Tee", "나는", "커피", "차", "마신다", "마시지 않는다"], ["Wir besuchen", "Berlin", "Wien", "우리는", "베를린", "빈", "방문한다", "방문하지 않는다"], ["Lena malt", "mit Öl", "mit Aquarell", "레나는", "유화", "수채화", "그린다", "그리지 않는다"], ["Er mag", "Hunde", "Katzen", "그는", "개", "고양이", "좋아한다", "좋아하지 않는다"], ["Ich lese", "Romane", "Comics", "나는", "소설", "만화", "읽는다", "읽지 않는다"], ["Sie isst", "Fleisch", "Fisch", "그녀는", "고기", "생선", "먹는다", "먹지 않는다"], ["Wir brauchen", "Papier", "Farbe", "우리는", "종이", "물감", "필요하다", "필요하지 않다"], ["Er kann", "kochen", "backen", "그는", "요리", "베이킹", "할 줄 안다", "할 줄 모른다"], ["Ich fahre", "mit dem Bus", "mit dem Rad", "나는", "버스", "자전거", "탄다", "타지 않는다"], ["Sie mag", "Bildhauerei", "Keramik", "그녀는", "조각", "도예", "좋아한다", "좋아하지 않는다"]];
    const OPT2 = ["sowohl / als auch", "weder / noch", "entweder / oder", "nicht nur / sondern auch", "zwar / aber"];
    PAIR.forEach(([sv, a, b, s, ka, kb, pos, neg]) => {
      const q = `${sv} ___ ${a} ___ ${b}.`;
      items.push(choice(q, `${s} ${josa(ka, "과", "와")} ${kb} 둘 다 ${pos}.`, "sowohl / als auch", OPT2.filter((x) => x !== "sowohl / als auch" && x !== "nicht nur / sondern auch").slice(0, 3), "A와 B 둘 다 → <b>sowohl A als auch B</b>"));
      items.push(choice(q, `${s} ${ka}도 ${kb}도 ${neg}.`, "weder / noch", OPT2.filter((x) => x !== "weder / noch").slice(0, 3), "A도 B도 아니다 → <b>weder A noch B</b> (nicht 따로 안 씀)"));
      items.push(choice(q, `${s} ${ka} 아니면 ${kb}, 둘 중 하나를 ${pos.replace(/는다$|한다$|다$/, (m) => m)}.`, "entweder / oder", OPT2.filter((x) => x !== "entweder / oder").slice(0, 3), "A 아니면 B → <b>entweder A oder B</b>"));
      items.push(choice(q, `${s} ${ka}뿐만 아니라 ${kb}도 ${pos}.`, "nicht nur / sondern auch", OPT2.filter((x) => x !== "nicht nur / sondern auch" && x !== "sowohl / als auch").slice(0, 3), "A뿐 아니라 B도 → <b>nicht nur A, sondern auch B</b>"));
    });
    const JE = [["mehr", "übst", "besser", "sprichst", "연습할수록 더 잘 말한다"], ["früher", "aufstehst", "mehr", "schaffst", "일찍 일어날수록 더 많이 해낸다"], ["länger", "wartest", "teurer", "wird", "오래 기다릴수록 더 비싸진다"], ["öfter", "malst", "sicherer", "wirst", "자주 그릴수록 더 자신감이 생긴다"], ["mehr", "liest", "größer", "wird", "많이 읽을수록 어휘가 늘어난다"], ["schneller", "fährst", "gefährlicher", "wird", "빨리 달릴수록 더 위험해진다"], ["älter", "wirst", "ruhiger", "wirst", "나이 들수록 차분해진다"], ["später", "kommst", "weniger", "bekommst", "늦게 올수록 덜 받는다"]];
    JE.forEach(([c1, v1, c2, v2, ko]) => {
      const tail = v2 === "wird" ? (ko.includes("어휘") ? `dein Wortschatz` : "es") : "du";
      items.push(choice(`___ ${c1} du ${v1}, ___ ${c2} ${v2} ${tail}.`, ko, "Je / desto", ["Desto / je", "Wenn / dann", "Je / als"], "~할수록 더 ~ → <b>je</b> + 비교급 (동사 끝), <b>desto</b> + 비교급 + 동사"));
      items.push(choice(`Je ${c1} du ${v1}, desto ___.`, ko, `${c2} ${v2} ${tail}`, [`${tail} ${v2} ${c2}`.replace(/^du/, "du"), `${c2} ${tail} ${v2}`, `${v2} ${c2} ${tail}`], "desto + 비교급 바로 뒤에 <b>동사</b>가 와요"));
    });
    const ADV = [["Es regnet", "Wir bleiben zu Hause", "비가 와서 집에 있는다", "비가 오는데도 산책한다", "Wir gehen spazieren"], ["Ich bin müde", "Ich gehe früh ins Bett", "피곤해서 일찍 잔다", "피곤한데도 계속 일한다", "Ich arbeite weiter"], ["Der Zug hat Verspätung", "Ich komme zu spät", "기차가 늦어서 지각한다", "기차가 늦었는데도 제때 도착한다", "Ich komme pünktlich an"], ["Das Bild ist teuer", "Ich kaufe es nicht", "그림이 비싸서 안 산다", "그림이 비싼데도 산다", "Ich kaufe es"], ["Sie ist krank", "Sie bleibt im Bett", "그녀는 아파서 누워 있다", "그녀는 아픈데도 수업에 간다", "Sie geht zum Unterricht"], ["Wir haben wenig Zeit", "Wir nehmen ein Taxi", "시간이 없어서 택시를 탄다", "시간이 없는데도 걸어간다", "Wir gehen zu Fuß"], ["Der Kurs ist voll", "Ich melde mich nächstes Semester an", "수업이 꽉 차서 다음 학기에 신청한다", "수업이 꽉 찼는데도 들어간다", "Ich gehe hin"], ["Es ist kalt", "Ich ziehe einen Mantel an", "추워서 코트를 입는다", "추운데도 반팔을 입는다", "Ich trage ein T-Shirt"]];
    const inv = (s) => { const w = s.split(" "); return `${w[1]} ${w[0].replace(/^(Ich|Wir|Sie|Er)$/, (x) => (x === "Sie" || x === "Er" ? x.toLowerCase() : x === "Ich" ? "ich" : "wir"))} ${w.slice(2).join(" ")}`; };
    ADV.forEach(([a, b, kd, kt, c]) => {
      items.push(choice(`${a}, ___ ${inv(b)}.`, kd + ".", "deshalb", ["trotzdem", "obwohl", "weil"], "결과·이유(그래서) → <b>deshalb</b> + 동사 먼저(도치)"));
      items.push(choice(`${a}, ___ ${inv(c)}.`, kt + ".", "trotzdem", ["deshalb", "obwohl", "denn"], "그런데도 → <b>trotzdem</b> + 동사 먼저(도치)"));
      items.push(choice(`${a}, deshalb ___.`, kd + ".", inv(b), [b.replace(/^\S+/, (x) => (x === "Ich" ? "ich" : x === "Wir" ? "wir" : x.toLowerCase())), `${b.split(" ").slice(0, 1)[0].toLowerCase()} ${b.split(" ").slice(2).join(" ")} ${b.split(" ")[1]}`], "deshalb·trotzdem 같은 부사 뒤엔 <b>동사가 바로</b> 와요"));
    });
    [["Er hat keine Zeit, ___ er hilft mir.", "그는 시간이 없지만 나를 돕는다.", "aber", ["sondern", "denn", "deshalb"], "대조 '하지만' → aber"], ["Das ist kein Öl, ___ Acryl.", "그건 유화가 아니라 아크릴이다.", "sondern", ["aber", "oder", "denn"], "부정 뒤 '~가 아니라' → <b>sondern</b>"], ["Ich lerne viel, ___ ich die Prüfung bestehe.", "시험에 붙도록 공부를 많이 한다.", "damit", ["um", "sodass", "weil"], "주어가 다르거나 목적 → damit"], ["Er hat so viel gearbeitet, ___ er krank wurde.", "그는 너무 일을 많이 해서 병이 났다.", "dass", ["damit", "weil", "ob"], "so … dass = 너무 ~해서 …하다"], ["Man lernt eine Sprache, ___ man viel spricht.", "말을 많이 함으로써 언어를 배운다.", "indem", ["damit", "obwohl", "ohne"], "~함으로써 (방법) → <b>indem</b>"], ["Er ging, ___ sich zu verabschieden.", "그는 작별 인사도 없이 갔다.", "ohne", ["anstatt", "um", "statt dass"], "~하지 않고 → <b>ohne … zu</b>"], ["___ zu lernen, sieht er fern.", "공부하는 대신 TV를 본다.", "Anstatt", ["Ohne", "Um", "Damit"], "~하는 대신 → <b>(an)statt … zu</b>"], ["Es ist ___ teuer, aber sehr schön.", "비싸긴 하지만 아주 예쁘다.", "zwar", ["sowohl", "weder", "je"], "~이긴 하지만 → <b>zwar … aber</b>"], ["Ich mag Wien. ___ ist die Kunstszene toll.", "나는 빈이 좋다. 게다가 미술계가 멋지다.", "Außerdem", ["Trotzdem", "Deshalb", "Sondern"], "게다가 → außerdem"], ["Es regnete. ___ fand das Fest statt.", "비가 왔다. 그럼에도 축제는 열렸다.", "Dennoch", ["Deshalb", "Außerdem", "Denn"], "그럼에도 → dennoch (= trotzdem)"], ["Sie hat nicht angerufen, ___ eine E-Mail geschrieben.", "그녀는 전화하지 않고 대신 이메일을 썼다.", "sondern", ["aber", "oder", "doch"], "nicht A, sondern B"], ["Er war krank, ___ konnte er nicht kommen.", "그는 아파서 올 수 없었다.", "folglich", ["obwohl", "trotzdem", "sondern"], "따라서 → folglich/deshalb"]]
      .forEach(([q, ko, r, w, e]) => items.push(choice(q, ko, r, w, e)));
    add("konnektoren", take(items, 140));
  }

  /* ===== konj2vergangenheit ===== */
  {
    const items = [];
    P.forEach((p, i) => PHR.forEach((ph, j) => {
      const v = V[ph.v], s = v.aux === "s", aux = (s ? WAERE : HAETTE)[p.k];
      const pa = stemPast(ph.past);
      const t = (i + j) % 4;
      if (t === 0) items.push(choice(cap(`Wenn ${p.de} Zeit gehabt ___, ___ ${PRON[i]} ${ph.de} ${v.pc}.`), `${sj(p)} 시간이 있었다면 ${pa}을 텐데.`, `${HAETTE[p.k]} / ${aux}`, [`${HAETTE[p.k]} / ${(s ? HAETTE : WAERE)[p.k]}`, `${HATTE[p.k]} / ${(s ? WAR : HATTE)[p.k]}`, `${WAERE[p.k]} / ${aux}`].filter((x) => x !== `${HAETTE[p.k]} / ${aux}`), `과거 사실의 반대 가정: <b>hätte/wäre + 과거분사</b> · ${ph.v} → ${s ? "wäre" : "hätte"}`));
      else if (t === 1) items.push(choice(cap(`${p.de} ___ gern ${ph.de} ${v.pc}, aber es ging nicht.`), `${sj(p)} ${pa}으면 좋았을 텐데, 안 됐다.`, aux, [(s ? HAETTE : WAERE)[p.k], (s ? WAR : HATTE)[p.k], ["würde", "würdest", "würde", "würden", "würdet", "würden"][p.k]], `과거 바람: ${s ? "sein 동사 → <b>wäre</b>" : "<b>hätte</b>"} + 과거분사`));
      else if (t === 2) items.push(write(cap(`${p.de} ${aux} ${ph.de} ___, wenn ${PRON[i]} gekonnt ${HAETTE[p.k]}. (${ph.v})`), `할 수 있었다면 ${pa}을 텐데.`, v.pc, `hätte/wäre + <b>과거분사 ${v.pc}</b>`));
      else items.push(choice(cap(`${p.de} ${HAETTE[p.k]} ${ph.de} ${ph.v} ___.`), `${lab(p)} ${pa}어야 했는데. (조언·후회)`.replace("했어야", "했어야"), "sollen", ["gesollt", "sollte", "müssen"], "'~했어야 했는데' → hätte + 원형 + <b>sollen</b> (이중 부정사)"));
    }));
    add("konj2vergangenheit", take(items, 160));
  }

  /* ===== nominalstil ===== */
  {
    const NV = [["ankommen", "Ankunft", "f", "도착", "Ankommung"], ["abfahren", "Abfahrt", "f", "출발", "Abfahrung"], ["entscheiden", "Entscheidung", "f", "결정", "Entscheid"], ["untersuchen", "Untersuchung", "f", "검사", "Untersuch"], ["beginnen", "Beginn", "m", "시작", "Beginnung"], ["verbessern", "Verbesserung", "f", "개선", "Verbesserheit"], ["eröffnen", "Eröffnung", "f", "개막", "Eröffnis"], ["renovieren", "Renovierung", "f", "보수", "Renovation"], ["bewerben", "Bewerbung", "f", "지원", "Bewerb"], ["besuchen", "Besuch", "m", "방문", "Besuchung"], ["verkaufen", "Verkauf", "m", "판매", "Verkaufung"], ["entwickeln", "Entwicklung", "f", "발전", "Entwickel"], ["erklären", "Erklärung", "f", "설명", "Erklär"], ["gründen", "Gründung", "f", "설립", "Grund"], ["abschließen", "Abschluss", "m", "졸업·마무리", "Abschließung"], ["verlieren", "Verlust", "m", "손실", "Verlierung"], ["teilnehmen", "Teilnahme", "f", "참가", "Teilnehmung"], ["ausstellen", "Ausstellung", "f", "전시", "Ausstell"], ["veröffentlichen", "Veröffentlichung", "f", "출판", "Veröffentlich"], ["erhöhen", "Erhöhung", "f", "인상", "Erhöhe"], ["schließen", "Schließung", "f", "폐쇄", "Schluss"], ["landen", "Landung", "f", "착륙", "Land"], ["umziehen", "Umzug", "m", "이사", "Umziehung"], ["kündigen", "Kündigung", "f", "해지·퇴사", "Kündung"], ["lösen", "Lösung", "f", "해결", "Lös"], ["empfehlen", "Empfehlung", "f", "추천", "Empfahl"], ["anmelden", "Anmeldung", "f", "등록", "Anmeld"], ["zahlen", "Zahlung", "f", "지불", "Zahl"], ["liefern", "Lieferung", "f", "배송", "Liefer"], ["reparieren", "Reparatur", "f", "수리", "Reparierung"], ["diskutieren", "Diskussion", "f", "토론", "Diskutierung"], ["produzieren", "Produktion", "f", "생산", "Produzierung"], ["fliegen", "Flug", "m", "비행", "Fliegung"], ["helfen", "Hilfe", "f", "도움", "Helfung"], ["sprechen", "Gespräch", "n", "대화", "Sprechung"], ["ergeben", "Ergebnis", "n", "결과", "Ergebung"], ["wachsen", "Wachstum", "n", "성장", "Wachsung"], ["essen", "Essen", "n", "식사", "Essung"], ["arbeiten", "Arbeit", "f", "일", "Arbeitung"], ["vorbereiten", "Vorbereitung", "f", "준비", "Vorbereit"]];
    const items = [];
    NV.forEach(([vb, n, g, ko, bad], i) => {
      items.push(choice(`${vb} → die/der/das ___`, `${ko}`, n, [bad, cap(vb), n + (n.endsWith("ung") ? "en" : "e")], `동사 ${vb} → 명사 <b>${ART.def.nom[g]} ${n}</b>`));
      items.push(choice(`___ ${n}`, ko, ART.def.nom[g], ["der", "die", "das"], `${n.endsWith("ung") || n.endsWith("ion") || n.endsWith("ur") ? "-ung/-ion/-ur는 항상 die · " : ""}<b>${ART.def.nom[g]} ${n}</b>`));
    });
    const NVS = `
Vor|der|Abfahrt|kaufen wir noch Brötchen.|출발 전에 빵을 좀 사자.
Nach|der|Ankunft|gehen wir zuerst ins Hotel.|도착한 뒤에 먼저 호텔로 간다.
Bei|der|Ankunft|hat es geregnet.|도착했을 때 비가 왔다.
Vor|der|Entscheidung|möchte ich noch eine Nacht schlafen.|결정하기 전에 하룻밤 더 생각하고 싶다.
Wegen|der|Entscheidung|gab es viel Streit.|그 결정 때문에 다툼이 많았다.
Während|der|Untersuchung|dürfen Sie nicht sprechen.|검사하는 동안 말씀하시면 안 됩니다.
Vor|der|Untersuchung|sollten Sie nichts essen.|검사 전에는 아무것도 안 드시는 게 좋습니다.
Vor|dem|Beginn|schalten Sie bitte Ihr Handy aus.|시작하기 전에 휴대폰을 꺼 주세요.
Nach|dem|Beginn|darf niemand mehr in den Saal.|시작한 뒤에는 아무도 홀에 못 들어간다.
Trotz|der|Verbesserung|sind viele noch unzufrieden.|개선됐는데도 많은 사람이 아직 불만이다.
Bei|der|Eröffnung|hat die Künstlerin selbst gesprochen.|개막식에서 작가가 직접 말했다.
Nach|der|Eröffnung|gab es Wein und Brot.|개막식 뒤에 와인과 빵이 나왔다.
Während|der|Vorbereitung|haben wir viel gelacht.|준비하는 동안 우리는 많이 웃었다.
Bei|der|Anmeldung|brauchen Sie Ihren Ausweis.|등록할 때 신분증이 필요합니다.
Nach|der|Anmeldung|bekommen Sie eine E-Mail.|등록한 뒤에 이메일을 받으실 겁니다.
Bei|der|Bewerbung|hat mir eine Freundin geholfen.|지원할 때 친구가 도와줬다.
Trotz|der|Kündigung|bleibt er freundlich.|해고당했는데도 그는 친절하다.
Vor|der|Kündigung|sollte man den Vertrag genau lesen.|해지하기 전에 계약서를 꼼꼼히 읽는 게 좋다.
Nach|dem|Umzug|waren wir alle müde.|이사한 뒤에 우리는 모두 지쳤다.
Während|des|Umzugs|ist eine Vase zerbrochen.|이사하는 동안 꽃병이 하나 깨졌다.
Während|des|Besuchs|hat es die ganze Zeit geschneit.|방문하는 내내 눈이 왔다.
Vor|dem|Besuch|räume ich die Wohnung auf.|손님이 오기 전에 집을 치운다.
Während|des|Flugs|habe ich zwei Filme gesehen.|비행하는 동안 영화를 두 편 봤다.
Nach|dem|Flug|hatte ich Ohrenschmerzen.|비행 뒤에 귀가 아팠다.
Während|der|Landung|bleiben alle sitzen.|착륙하는 동안 모두 앉아 있는다.
Nach|der|Landung|haben alle geklatscht.|착륙한 뒤에 모두 박수를 쳤다.
Während|des|Gesprächs|klingelte dreimal das Telefon.|대화하는 동안 전화가 세 번 울렸다.
Nach|dem|Gespräch|ging es mir besser.|대화하고 나니 기분이 나아졌다.
Während|der|Diskussion|wurde es laut.|토론하는 동안 시끄러워졌다.
Nach|der|Diskussion|haben wir abgestimmt.|토론한 뒤에 우리는 투표했다.
Während|des|Essens|reden wir nicht über die Arbeit.|식사하는 동안 우리는 일 얘기를 안 한다.
Vor|dem|Essen|wasche ich mir die Hände.|식사 전에 나는 손을 씻는다.
Während|der|Arbeit|hört sie gern Musik.|일하는 동안 그녀는 음악을 즐겨 듣는다.
Nach|der|Arbeit|gehen wir schwimmen.|일이 끝난 뒤에 우리는 수영하러 간다.
Während|der|Ausstellung|ist Fotografieren verboten.|전시 동안 사진 촬영은 금지다.
Wegen|der|Renovierung|bleibt das Museum bis Mai geschlossen.|보수 공사 때문에 박물관은 5월까지 닫는다.
Während|der|Reparatur|bekommen Sie ein Ersatzgerät.|수리하는 동안 대체 기기를 받으실 수 있습니다.
Nach|der|Reparatur|läuft das Rad wieder wie neu.|수리하고 나니 자전거가 다시 새것처럼 달린다.
Wegen|der|Schließung|suchen viele eine neue Stelle.|폐업 때문에 많은 사람이 새 일자리를 찾는다.
Vor|der|Lieferung|rufen wir Sie an.|배송 전에 전화드리겠습니다.
Bei|der|Lieferung|war der Karton schon offen.|배송받을 때 상자가 이미 열려 있었다.
Nach|der|Zahlung|schicken wir Ihnen die Rechnung.|결제하신 뒤에 영수증을 보내 드립니다.
Wegen|der|Erhöhung|der Miete ziehen viele weg.|집세 인상 때문에 많은 사람이 떠난다.
Nach|dem|Abschluss|will sie ein Jahr reisen.|졸업한 뒤에 그녀는 일 년 동안 여행하려 한다.
Vor|dem|Abschluss|muss er noch zwei Prüfungen machen.|졸업하기 전에 그는 시험을 두 개 더 봐야 한다.
Trotz|der|Hilfe|sind wir nicht fertig geworden.|도움을 받았는데도 우리는 끝내지 못했다.
Wegen|des|Ergebnisses|war niemand überrascht.|그 결과 때문에 놀란 사람은 없었다.
Nach|der|Erklärung|habe ich alles verstanden.|설명을 듣고 나서 다 이해했다.
Trotz|des|Verlusts|gab sie nicht auf.|잃은 것이 있는데도 그녀는 포기하지 않았다.
Nach|der|Veröffentlichung|wurde der Autor berühmt.|출간된 뒤에 그 작가는 유명해졌다.
Nach|dem|Verkauf|des Hauses zogen sie aufs Land.|집을 판 뒤에 그들은 시골로 이사했다.
Bei|der|Gründung|waren sie nur zu dritt.|창립할 때 그들은 겨우 세 명이었다.
`;
    NVS.trim().split("\n").forEach((l) => {
      const [pr, a, n, rest, ko] = l.split("|"), dat = pr === "Nach" || pr === "Vor" || pr === "Bei";
      const m = a === "dem" || a === "des", all = ["der", "die", "das", "dem", "den", "des"];
      items.push(choice(`${pr} ___ ${n} ${rest}`, ko, a, all.filter((x) => x !== a && !(pr === "Trotz" || pr === "Wegen" || pr === "Während" ? m && x === "dem" : 0)).slice(0, 3), `${pr} + ${dat ? "3격" : "2격"} → <b>${a}</b> ${n}`));
    });
    [["Nachdem wir gegessen hatten, gingen wir spazieren.", "Nach dem ___ gingen wir spazieren.", "Essen"], ["Als das Flugzeug landete, applaudierten alle.", "Bei der ___ des Flugzeugs applaudierten alle.", "Landung"], ["Weil es regnete, fiel das Fest aus.", "Wegen des ___ fiel das Fest aus.", "Regens"], ["Bevor die Ausstellung eröffnet wird, müssen wir alles aufhängen.", "Vor der ___ der Ausstellung müssen wir alles aufhängen.", "Eröffnung"], ["Während wir umzogen, half mir mein Bruder.", "Während des ___ half mir mein Bruder.", "Umzugs"], ["Wenn man sich anmeldet, braucht man einen Ausweis.", "Bei der ___ braucht man einen Ausweis.", "Anmeldung"], ["Nachdem sie das Studium abgeschlossen hatte, zog sie nach Wien.", "Nach dem ___ des Studiums zog sie nach Wien.", "Abschluss"], ["Weil die Preise erhöht wurden, protestierten viele.", "Wegen der ___ der Preise protestierten viele.", "Erhöhung"]]
      .forEach(([v, q, r]) => items.push(write(`${v} → ${q}`, "동사 문장을 명사 표현으로 바꿔요", r, `명사화: <b>${r}</b>`)));
    add("nominalstil", take(items, 150));
  }

  /* ===== funktionsverb ===== */
  {
    const FV = [["eine Entscheidung", "treffen", "getroffen", "h", "결정을 내리다", "entscheiden"], ["eine Frage", "stellen", "gestellt", "h", "질문하다", "fragen"], ["einen Antrag", "stellen", "gestellt", "h", "신청하다", "beantragen"], ["Kritik", "üben", "geübt", "h", "비판하다", "kritisieren"], ["Rücksicht auf andere", "nehmen", "genommen", "h", "남을 배려하다", "berücksichtigen"], ["Abschied von den Kollegen", "nehmen", "genommen", "h", "동료들과 작별하다", "sich verabschieden"], ["Einfluss auf die Entscheidung", "nehmen", "genommen", "h", "결정에 영향을 주다", "beeinflussen"], ["einen Vorschlag", "machen", "gemacht", "h", "제안하다", "vorschlagen"], ["mir Bescheid", "geben", "gegeben", "h", "나에게 알려 주다", "informieren"], ["eine Antwort", "geben", "gegeben", "h", "대답하다", "antworten"], ["Hilfe", "leisten", "geleistet", "h", "도움을 주다", "helfen"], ["einen Beitrag", "leisten", "geleistet", "h", "기여하다", "beitragen"], ["Widerstand", "leisten", "geleistet", "h", "저항하다", "sich wehren"], ["den Raum zur Verfügung", "stellen", "gestellt", "h", "공간을 제공하다", "bereitstellen"], ["die Methode in Frage", "stellen", "gestellt", "h", "방법에 의문을 제기하다", "bezweifeln"], ["ihr Talent unter Beweis", "stellen", "gestellt", "h", "재능을 입증하다", "beweisen"], ["die Idee zur Diskussion", "stellen", "gestellt", "h", "아이디어를 토론에 부치다", "diskutieren"], ["die Beratung in Anspruch", "nehmen", "genommen", "h", "상담을 이용하다", "nutzen"], ["zu dem Thema Stellung", "nehmen", "genommen", "h", "그 주제에 입장을 밝히다", "sich äußern"], ["Kontakt mit der Galerie", "aufnehmen", "aufgenommen", "h", "갤러리와 연락을 취하다", "kontaktieren"], ["die Nachteile in Kauf", "nehmen", "genommen", "h", "단점을 감수하다", "akzeptieren"], ["die Verantwortung", "tragen", "getragen", "h", "책임을 지다", "verantworten"], ["seine Meinung zum Ausdruck", "bringen", "gebracht", "h", "의견을 표현하다", "ausdrücken"], ["das Thema zur Sprache", "bringen", "gebracht", "h", "그 주제를 꺼내다", "ansprechen"], ["die Adresse in Erfahrung", "bringen", "gebracht", "h", "주소를 알아내다", "herausfinden"], ["einen Vortrag", "halten", "gehalten", "h", "강연하다", "vortragen"], ["eine Rede", "halten", "gehalten", "h", "연설하다", "reden"], ["Kontakt", "halten", "gehalten", "h", "연락을 유지하다", "in Verbindung bleiben"], ["großen Wert auf Qualität", "legen", "gelegt", "h", "품질을 중시하다", "betonen"], ["ein Gespräch", "führen", "geführt", "h", "대화를 나누다", "sprechen"], ["eine Umfrage", "durchführen", "durchgeführt", "h", "설문 조사를 하다", "befragen"], ["einen Fehler", "begehen", "begangen", "h", "실수를 저지르다", "sich irren"], ["eine wichtige Rolle", "spielen", "gespielt", "h", "중요한 역할을 하다", "wichtig sein"], ["in Kraft", "treten", "getreten", "s", "(법이) 발효되다", "gelten"], ["zu Ende", "gehen", "gegangen", "s", "끝나다", "enden"], ["zum Einsatz", "kommen", "gekommen", "s", "투입되다", "eingesetzt werden"], ["in Gefahr", "geraten", "geraten", "s", "위험에 빠지다", "gefährdet werden"], ["zur Sprache", "kommen", "gekommen", "s", "언급되다", "erwähnt werden"]];
    const SKO = { "in Kraft": ["새 법이 곧 발효된다.", "그 법이 발효됐다."], "zu Ende": ["강좌가 곧 끝난다.", "강좌가 끝났다."], "zum Einsatz": ["새 기기가 곧 투입된다.", "새 기기가 투입됐다."], "in Gefahr": ["그 동물들은 곧 위험에 빠진다.", "그 동물들은 위험에 빠졌다."], "zur Sprache": ["그 주제가 곧 언급된다.", "그 주제가 언급됐다."] };
    const OWN = { ich: "mein", du: "dein", er: "sein", Lena: "ihr", wir: "unser", ihr: "euer", "die Kinder": "ihr", Sie: "Ihr" };
    const own = (np, p) => np.replace(/^ihr Talent/, OWN[p.de] + " Talent").replace(/^seine Meinung/, (OWN[p.de] + "e").replace("euere", "eure") + " Meinung"); // 주어에 맞는 소유관사
    const VERBS = ["treffen", "stellen", "nehmen", "machen", "geben", "leisten", "bringen", "halten", "führen", "üben", "legen", "tragen", "kommen", "gehen", "treten"];
    const MUSS = ["muss", "musst", "muss", "müssen", "müsst", "müssen"];
    const AE = { 하: "해", 주: "줘", 리: "려", 치: "쳐", 히: "혀", 지: "져", 내: "내", 누: "눠" }, PA = { 해: "했", 줘: "줬", 려: "렸", 쳐: "쳤", 혀: "혔", 져: "졌", 내: "냈", 눠: "눴" };
    const kAe = (ko) => ko.endsWith("저지르다") ? ko.replace(/저지르다$/, "저질러") : ko.replace(/(.)다$/, (m, c) => AE[c] || c + "어");
    const kPast = (ko) => { const a = kAe(ko); return a.endsWith("저질러") ? a.replace(/저질러$/, "저질렀다") : a.slice(0, -1) + (PA[a.slice(-1)] || a.slice(-1)) + "다"; };
    const items = [];
    FV.forEach(([np, v, pc, aux, ko, simple], i) => {
      const s = aux === "s";
      const wrongV = VERBS.filter((x) => x !== v);
      const pick3 = [0, 1, 2].map((k) => wrongV[(i * 3 + k * 5) % wrongV.length]).map((x) => (np === "einen Fehler" && x === "machen" ? "stellen" : x)); // Fehler machen 도 맞는 말
      const p = P[i % P.length], p2 = P[(i + 3) % P.length];
      const subj = s ? "Das neue Gesetz" : p.de;
      if (s) {
        items.push(choice(`${np === "in Kraft" ? "Das neue Gesetz" : np === "zu Ende" ? "Der Kurs" : np === "in Gefahr" ? "Die Tiere" : np === "zum Einsatz" ? "Das neue Gerät" : "Das Thema"} ${np === "in Gefahr" ? "werden" : "wird"} bald ${np} ___.`, SKO[np][0], v, pick3, `기능동사구 <b>${np} ${v}</b> = ${ko} (≈ ${simple})`));
        items.push(write(`${np === "in Kraft" ? "Das Gesetz ist" : np === "zu Ende" ? "Der Kurs ist" : np === "in Gefahr" ? "Die Tiere sind" : np === "zum Einsatz" ? "Das neue Gerät ist" : "Das Thema ist"} ${np} ___.`, SKO[np][1] + " (현재완료)", pc, `sein + 과거분사 <b>${pc}</b>`));
      } else {
        items.push(choice(cap(`${p.de} ${MUSS[p.k]} ${own(np, p)} ___.`), `${p.ko} ${kAe(ko)}야 한다.`, v, pick3, `기능동사구 <b>${np} ${v}</b> = ${ko} (≈ ${simple})`));
        items.push(write(cap(`${p2.de} ${HAT[p2.k]} ${own(np, p2)} ___.`), `${p2.ko} ${kPast(ko)}. (현재완료)`, pc, `<b>${np} ${v}</b>의 과거분사 → ${pc}`));
      }
      const others = shuffle(FV.filter((x) => x !== FV[i])).slice(0, 3).map((x) => `${x[0]} ${x[1]}`);
      items.push(choice(`„${ko}“ (≈ ${simple})`, "알맞은 기능동사구를 골라요", `${np} ${v}`, others, `<b>${np} ${v}</b> = ${ko}`));
    });
    add("funktionsverb", take(items, 130));
  }
})();
