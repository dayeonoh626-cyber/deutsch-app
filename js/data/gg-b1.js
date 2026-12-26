/* 문법 문제 은행 — B1 레슨 */
(function () {
  const { add, choice, write, take, josa, P, cap, V, present, preterite, N, PEOPLE, ART, GENKO, shuffle } = GG;
  const PHR = GG.PHR;
  const PRON = ["ich", "du", "er", "sie", "wir", "ihr", "sie", "Sie"]; // P 순서대로 다시 가리킬 때
  const REFL_A = ["mich", "dich", "sich", "uns", "euch", "sich"], REFL_D = ["mir", "dir", "sich", "uns", "euch", "sich"];

  /* ===== nebensatz ===== */
  {
    const CL = [["ich", "krank", "bin", "내가 아프다"], ["er", "heute keine Zeit", "hat", "그가 오늘 시간이 없다"], ["es", "draußen", "regnet", "밖에 비가 온다"], ["der Bus", "wieder zu spät", "kommt", "버스가 또 늦게 온다"], ["sie", "morgen eine Prüfung", "hat", "그녀가 내일 시험이 있다"], ["wir", "kein Geld mehr", "haben", "우리가 돈이 더 없다"], ["du", "so gut Deutsch", "sprichst", "네가 독일어를 아주 잘한다"], ["das Museum", "montags geschlossen", "ist", "박물관이 월요일에 문을 닫는다"], ["ich", "den Schlüssel vergessen", "habe", "내가 열쇠를 깜빡했다"], ["er", "heute nicht kommen", "kann", "그가 오늘 올 수 없다"], ["sie", "noch arbeiten", "muss", "그녀가 아직 일해야 한다"], ["die Ausstellung", "sehr gut", "war", "전시가 아주 좋았다"], ["ihr", "am Wochenende nach Wien", "fahrt", "너희가 주말에 빈에 간다"], ["mein Bruder", "gerade in Berlin", "wohnt", "내 형제가 지금 베를린에 산다"], ["der Film", "um acht Uhr", "beginnt", "영화가 8시에 시작한다"], ["ich", "gestern lange gearbeitet", "habe", "내가 어제 오래 일했다"], ["es", "heute sehr kalt", "ist", "오늘 아주 춥다"], ["du", "mir helfen", "kannst", "네가 나를 도와줄 수 있다"], ["Lena", "sehr gern", "malt", "레나가 그림 그리기를 아주 좋아한다"], ["wir", "den Zug verpasst", "haben", "우리가 기차를 놓쳤다"], ["er", "jeden Tag Deutsch", "lernt", "그가 매일 독일어를 배운다"], ["das Wetter", "morgen besser", "wird", "내일 날씨가 좋아진다"], ["Lena", "schon nach Hause gegangen", "ist", "레나가 벌써 집에 갔다"], ["die Kinder", "früh ins Bett gehen", "müssen", "아이들이 일찍 자야 한다"], ["ich", "nicht genug geschlafen", "habe", "내가 잠을 충분히 못 잤다"], ["der Laptop", "nicht mehr", "funktioniert", "노트북이 더 이상 작동하지 않는다"]];
    const MAIN = [["weil", "Ich bleibe heute zu Hause, ___.", "오늘 집에 있어 — 왜냐하면"], ["dass", "Ich glaube, ___.", "내 생각엔"], ["dass", "Er sagt, ___.", "그가 말하길"], ["obwohl", "Ich gehe trotzdem spazieren, ___.", "~인데도 산책 간다"], ["ob", "Ich weiß nicht, ___.", "~인지 모르겠다"]];
    const items = [];
    CL.forEach(([s, mid, fin, ko], i) => MAIN.forEach(([cj, frame, mko], j) => {
      const right = `${cj} ${s} ${mid} ${fin}`;
      const mw = mid.split(" ");
      const w3 = mw.length > 1 ? `${cj} ${s} ${mw.slice(0, -1).join(" ")} ${fin} ${mw[mw.length - 1]}` : `${cj} ${mid} ${s} ${fin}`;
      const q = `${frame}  (${cap(s)} ${fin} ${mid}.)`;
      const e = `종속접속사 <b>${cj}</b> 뒤에서는 <b>동사(${fin})가 맨 끝</b>으로 가요 → …, ${right}.`;
      items.push(Object.assign(choice(q, `${mko}: ${ko}`, right, [`${cj} ${s} ${fin} ${mid}`, `${cj} ${fin} ${s} ${mid}`, w3], e), { say: frame.replace("___", right) }));
    }));
    add("nebensatz", take(items, 130));
  }

  /* ===== adjektiv ===== */
  {
    const ADJ = [["neu", "새"], ["alt", "오래된"], ["schön", "예쁜"], ["groß", "큰"], ["klein", "작은"], ["billig", "싼"], ["toll", "멋진"], ["günstig", "저렴한"]];
    const END = {
      def: { nom: { m: "e", f: "e", n: "e" }, akk: { m: "en", f: "e", n: "e" }, dat: { m: "en", f: "en", n: "en" } },
      ind: { nom: { m: "er", f: "e", n: "es" }, akk: { m: "en", f: "e", n: "es" }, dat: { m: "en", f: "en", n: "en" } },
    };
    const FR = {
      "def-nom": ["{A} ___ {N} gefällt mir.", "그 {J} {K}{이} 마음에 든다."],
      "ind-nom": ["Das ist {A} ___ {N}.", "이것은 {J} {K}이다."],
      "def-akk": ["Ich nehme {A} ___ {N}.", "나는 그 {J} {K}{을} 고른다."],
      "ind-akk": ["Ich suche {A} ___ {N}.", "나는 {J} {K}{을} 찾는다."],
      "def-dat": ["Was machst du mit {A} ___ {N}?", "그 {J} {K}{로} 뭐 해?"],
      "ind-dat": ["Er kommt mit {A} ___ {N}.", "그는 {J} {K}{을} 가지고 온다."],
    };
    const items = [];
    const CARRY = new Set("Apfel Kuchen Computer Schlüssel Brief Ball Pullover Hut Teller Löffel Koffer Bleistift Rucksack Pinsel Spiegel Laptop Kuli Salat Tasche Lampe Katze Hund Blume Uhr Jacke Zeitung Brille Banane Suppe Pizza Tasse Flasche Gitarre Kamera Zeitschrift Vase Skulptur Leinwand Mappe Kette Buch Bild Fahrrad Handy Glas Brot Kleid Geschenk Foto Messer Radio Heft Wörterbuch Paket Ticket Sandwich Plakat Auto Wagen".split(" "));
    N.forEach((n, i) => Object.entries(FR).forEach(([key, [de, ko]], j) => {
      if ((i + j) % 2) return;
      const [t, c] = key.split("-");
      if (key === "ind-dat" && !CARRY.has(n.de)) return; // 들고 올 수 있는 것만
      let [adj, aj] = ADJ[(i * 3 + j) % ADJ.length];
      if (["Suppe", "Kaffee", "Brot", "Tee", "Milch", "Bier", "Wein", "Wasser", "Saft", "Kuchen", "Käse", "Salat", "Fleisch", "Apfel", "Brötchen", "Ei", "Schokolade"].includes(n.de) && /schön|alt|groß|klein|neu/.test(adj)) [adj, aj] = ["gut", "맛있는"]; // 먹고 마시는 것에 어울리는 말로
      const art = ART[t][c][n.g];
      const end = END[t][c][n.g], r = adj + end;
      const q = de.replace("{A}", t === "def" && c === "nom" ? cap(art) : art).replace("{N}", n.de) + ` (${adj})`;
      const kk = ko.replace("{J}", aj).replace("{K}{이}", josa(n.ko, "이", "가")).replace("{K}{을}", josa(n.ko, "을", "를")).replace("{K}{로}", josa(n.ko, "으로", "로")).replace("{K}", n.ko);
      const e = `${t === "def" ? "정관사(der/die/das) 뒤" : "ein/kein/소유관사 뒤"} · ${GG.CASEKO[c]} · ${GENKO[n.g]} → <b>-${end}</b>: ${art} ${r} ${n.de}`;
      if ((i + j) % 4 === 0) items.push(write(q, kk, r, e));
      else items.push(choice(q, kk, r, ["e", "en", "er", "es", "em"].map((x) => adj + x), e));
    }));
    add("adjektiv", take(items, 160));
  }

  /* ===== reflexiv ===== */
  {
    const RV = [["freuen", "", "auf das Wochenende", "주말을 기대한다", "a"], ["beeilen", "", "", "서두른다", "a"], ["interessieren", "", "für Kunst", "미술에 관심이 있다", "a"], ["ärgern", "", "über den Lärm", "소음에 화가 난다", "a"], ["erholen", "", "im Urlaub", "휴가 때 푹 쉰다", "a"], ["verspäten", "", "heute", "오늘 늦는다", "a"], ["ziehen", "an", "schnell", "얼른 옷을 입는다", "a"], ["waschen", "", "jeden Morgen", "매일 아침 씻는다", "a"], ["fühlen", "", "heute gut", "오늘 기분이 좋다", "a"], ["entschuldigen", "", "für den Fehler", "실수에 대해 사과한다", "a"], ["erinnern", "", "an den Urlaub", "그 휴가를 기억한다", "a"], ["konzentrieren", "", "auf die Arbeit", "일에 집중한다", "a"], ["langweilen", "", "im Unterricht", "수업 시간에 지루해한다", "a"], ["setzen", "", "aufs Sofa", "소파에 앉는다", "a"], ["putzen", "", "die Zähne", "이를 닦는다", "d"], ["waschen", "", "die Hände", "손을 씻는다", "d"], ["wünschen", "", "ein Fahrrad", "자전거를 갖고 싶어 한다", "d"], ["kaufen", "", "eine neue Jacke", "새 재킷을 산다", "d"], ["sehen", "an", "den Film", "그 영화를 본다", "d"], ["machen", "", "Sorgen", "걱정한다", "d"]];
    const items = [];
    P.forEach((p, i) => RV.forEach(([v, sep, rest, ko, cas], j) => {
      const f = present(v)[p.k], r = (cas === "a" ? REFL_A : REFL_D)[p.k];
      const q = cap(`${p.de} ${f} ___ ${rest}${sep ? " " + sep : ""}`.replace(/\s+/g, " ").trim()) + ".";
      const e = `${cas === "a" ? "4격 재귀대명사" : "다른 목적어가 있으면 3격 재귀대명사"}: ${(cas === "a" ? REFL_A : REFL_D).join(", ")} → <b>${r}</b>`;
      const opts = [REFL_A[p.k], REFL_D[p.k], "sich", p.k === 0 ? "dich" : "mich"];
      if ((i + j) % 6 === 0) items.push(write(q, `${p.ko} ${ko}.`, r, e));
      else items.push(choice(q, `${p.ko} ${ko}.`, r, opts, e));
    }));
    add("reflexiv", take(items, 140));
  }

  /* ===== relativ ===== */
  {
    const REL = { nom: { m: "der", f: "die", n: "das", p: "die" }, akk: { m: "den", f: "die", n: "das", p: "die" }, dat: { m: "dem", f: "der", n: "dem", p: "denen" }, gen: { m: "dessen", f: "deren", n: "dessen", p: "deren" } };
    const ALL = ["der", "die", "das", "den", "dem", "denen", "dessen", "deren"];
    const items = [];
    N.forEach((n, i) => {
      const A = cap(ART.def.nom[n.g]);
      if (["Zug", "Bus", "Park", "Kirche", "Schule", "Straße", "Brücke", "Museum", "Hotel", "Kino", "Restaurant", "Café", "Ausstellung", "Wand", "Bank", "Rechnung", "Brief", "Tür", "Zimmer", "Küche"].includes(n.de)) {
        items.push(choice(`${A} ${n.de}, ___ ich dir gezeigt habe, ist sehr schön.`.replace("sehr schön", n.de === "Rechnung" ? "falsch" : "sehr schön"), `내가 너에게 보여 준 ${josa(n.ko, "은", "는")} ${n.de === "Rechnung" ? "틀렸다" : "아주 예쁘다"}.`, REL.akk[n.g], ALL, `관계절에서 목적어(4격) · ${GENKO[n.g]} → <b>${REL.akk[n.g]}</b>`));
        return;
      }
      items.push(choice(`${A} ${n.de}, ___ mir gefällt, ist leider teuer.`, `내 마음에 드는 ${josa(n.ko, "은", "는")} 아쉽게도 비싸다.`, REL.nom[n.g], ALL, `관계절에서 주어(1격) · ${GENKO[n.g]} → <b>${REL.nom[n.g]}</b>`));
      items.push((i % 3 ? choice : (q, ko, r, w, e) => write(q, ko, r, e))(`${A} ${n.de}, ___ ich gestern gekauft habe, ist super.`, `내가 어제 산 ${josa(n.ko, "은", "는")} 정말 좋다.`, REL.akk[n.g], ALL, `관계절에서 목적어(4격) · ${GENKO[n.g]} → <b>${REL.akk[n.g]}</b>`));
    });
    const PL = [["Die Kinder", "아이들"], ["Die Freunde", "친구들"], ["Die Leute", "사람들"], ["Die Studenten", "학생들"]];
    [...PEOPLE.map((x) => [cap(ART.def.nom[x.g]) + " " + x.de, x.ko, x.g]), ...PL.map(([d, k]) => [d, k, "p"])].forEach(([np, ko, g], i) => {
      items.push(choice(`${np}, ___ ich oft helfe, ${g === "p" ? "wohnen" : "wohnt"} in Wien.`, `내가 자주 돕는 ${josa(ko, "은", "는")} 빈에 산다.`, REL.dat[g], ALL, `helfen은 3격 동사 → 관계대명사도 3격 · ${GENKO[g]} → <b>${REL.dat[g]}</b>`));
      items.push(choice(`${np}, mit ___ ich gesprochen habe, ${g === "p" ? "sind" : "ist"} sehr nett.`, `내가 이야기를 나눈 ${josa(ko, "은", "는")} 아주 친절하다.`, REL.dat[g], ALL, `mit + 3격 · ${GENKO[g]} → mit <b>${REL.dat[g]}</b>`));
      items.push(choice(`${np}, ___ Auto kaputt ist, ${g === "p" ? "kommen" : "kommt"} zu Fuß.`, `차가 고장 난 ${josa(ko, "은", "는")} 걸어서 온다.`, REL.gen[g], ALL, `'~의'(소유) 관계대명사 2격 · ${GENKO[g]} → <b>${REL.gen[g]}</b>`));
      items.push(choice(`${np}, ___ dort ${g === "p" ? "stehen" : "steht"}, ${g === "p" ? "kenne" : "kenne"} ich.`, `저기 서 있는 ${josa(ko, "을", "를")} 나는 안다.`, REL.nom[g], ALL, `관계절의 주어(1격) · ${GENKO[g]} → <b>${REL.nom[g]}</b>`));
    });
    add("relativ", take(items, 170));
  }

  /* ===== konjunktiv2 ===== */
  {
    const K = { hätte: ["hätte", "hättest", "hätte", "hätten", "hättet", "hätten"], wäre: ["wäre", "wärst", "wäre", "wären", "wärt", "wären"], würde: ["würde", "würdest", "würde", "würden", "würdet", "würden"], könnte: ["könnte", "könntest", "könnte", "könnten", "könntet", "könnten"] };
    const FR = [["hätte", "Wenn {S} mehr Geld ___, würde {s} ein Haus kaufen.", "돈이 더 있으면 집을 살 텐데"], ["wäre", "Wenn {S} reich ___, würde {s} um die Welt reisen.", "부자라면 세계 여행을 할 텐데"], ["hätte", "Wenn {S} Zeit ___, würde {s} mehr malen.", "시간이 있으면 그림을 더 그릴 텐데"], ["würde", "Wenn {S} Zeit hätte, ___ {s} mehr malen.", "시간이 있으면 그림을 더 그릴 텐데"], ["würde", "{S} ___ gern am Meer wohnen.", "바닷가에 살고 싶다"], ["wäre", "Wenn {S} nicht krank ___, würde {s} mitkommen.", "아프지 않으면 같이 갈 텐데"], ["hätte", "Wenn {S} ein Auto ___, könnte {s} schneller da sein.", "차가 있으면 더 빨리 도착할 수 있을 텐데"], ["könnte", "Wenn {S} Deutsch spräche, ___ {s} in Berlin arbeiten.", "독일어를 하면 베를린에서 일할 수 있을 텐데"], ["wäre", "{S} ___ jetzt gern im Urlaub.", "지금 휴가 중이면 좋겠다"], ["würde", "Wenn es nicht regnen ___, würden wir grillen.", "비가 안 오면 바비큐를 할 텐데"], ["würde", "{S} ___ gern nach Wien fahren.", "빈에 가고 싶다"], ["hätte", "{S} ___ gern mehr Freizeit.", "여가 시간이 더 있으면 좋겠다"], ["könnte", "Ohne Hilfe ___ {s} das nicht schaffen.", "도움 없이는 해낼 수 없을 것이다"]];
    const items = [];
    P.forEach((p, i) => FR.forEach(([w, de, ko], j) => {
      if (de.includes("regnen ___") && i) return;
      const k = de.includes("regnen ___") ? 2 : p.k;
      const r = K[w][k];
      const q = de.replace("Zeit hätte,", "Zeit " + K.hätte[k] + ",").replace("spräche", ["spräche", "sprächest", "spräche", "sprächen", "sprächet", "sprächen"][k]).replace(/würde \{s\}/, K.würde[k] + " {s}").replace(/könnte \{s\}/, K.könnte[k] + " {s}").replace("{S}", p.de).replace("{s}", PRON[i]).replace(/^./, (c) => c.toUpperCase());
      const e = `접속법 2식(가정·바람): <b>${w}</b> → ${K[w].join(", ")}`;
      const wr = Object.keys(K).filter((x) => x !== w).map((x) => K[x][k]).concat([w === "wäre" ? ["bin", "bist", "ist", "sind", "seid", "sind"][k] : w === "hätte" ? V.haben.forms[k] : ["werde", "wirst", "wird", "werden", "werdet", "werden"][k]]);
      const lab = de.includes("regnen ___") ? "" : `(${p.ko.replace(/는$|은$/, "")}) `;
      if ((i + j) % 3 === 0) items.push(write(q, `${lab}${ko}.`, r, e));
      else items.push(choice(q, `${lab}${ko}.`, r, wr, e));
    }));
    [["___ du mir bitte helfen?", "좀 도와줄 수 있어?", "Könntest"], ["___ Sie mir bitte das Salz geben?", "소금 좀 건네주시겠어요?", "Könnten"], ["An deiner Stelle ___ ich das nicht machen.", "내가 너라면 그렇게 안 할 거야.", "würde"], ["Ich ___ gern einen Kaffee.", "커피 한 잔 주시면 좋겠어요.", "hätte"], ["Das ___ super!", "그러면 정말 좋겠다!", "wäre"], ["___ Sie so nett und öffnen das Fenster?", "창문 좀 열어 주시겠어요?", "Wären"], ["Ich wünschte, ich ___ mehr Zeit.", "시간이 더 있으면 좋을 텐데.", "hätte"], ["Ich wünschte, du ___ hier.", "네가 여기 있으면 좋을 텐데.", "wärst"]]
      .forEach(([q, ko, r]) => items.push(choice(q, ko, r, ["Könntest", "Könnten", "würde", "hätte", "wäre", "wärst", "Wären"].filter((x) => x.toLowerCase() !== r.toLowerCase()).slice(0, 3), "공손한 부탁·바람은 접속법 2식")));
    add("konjunktiv2", take(items, 160));
  }

  /* ===== passiv ===== */
  {
    const OBJ = [["Das Haus", "aus Holz gebaut", "그 집은 나무로 지어진다", 0], ["Die Tür", "um 9 Uhr geöffnet", "문은 9시에 열린다", 0], ["Der Brief", "per Hand geschrieben", "그 편지는 손으로 쓰인다", 0], ["Das Bild", "von einer jungen Künstlerin gemalt", "그 그림은 젊은 작가가 그린다", 0], ["Die Rechnung", "sofort bezahlt", "계산서는 바로 지불된다", 0], ["Das Auto", "in der Werkstatt repariert", "차는 정비소에서 수리된다", 0], ["Die Fenster", "jede Woche geputzt", "창문들은 매주 닦인다", 1], ["Der Kuchen", "mit Liebe gebacken", "케이크는 정성껏 구워진다", 0], ["Die Ausstellung", "am Freitag eröffnet", "전시는 금요일에 개막한다", 0], ["Das Museum", "gerade renoviert", "박물관은 지금 보수 중이다", 0], ["Die Bücher", "online verkauft", "그 책들은 온라인으로 팔린다", 1], ["Das Essen", "frisch gekocht", "음식은 신선하게 조리된다", 0], ["Der Termin", "auf Montag verschoben", "약속은 월요일로 미뤄진다", 0], ["Die Briefe", "per Post geschickt", "편지들은 우편으로 발송된다", 1], ["Das Problem", "schnell gelöst", "문제는 빨리 해결된다", 0], ["Die Skulpturen", "im Garten ausgestellt", "조각들은 정원에 전시된다", 1], ["Der Text", "ins Koreanische übersetzt", "그 글은 한국어로 번역된다", 0], ["Die Kinder", "um vier Uhr abgeholt", "아이들은 4시에 픽업된다", 1], ["Das Paket", "heute geliefert", "소포는 오늘 배달된다", 0], ["Der Müll", "getrennt", "쓰레기는 분리된다", 0], ["Deutsch", "hier gesprochen", "여기서는 독일어를 쓴다", 0], ["Die Werke", "versteigert", "작품들은 경매에 부쳐진다", 1]];
    /* 현재 문장 → 과거 문장 */
    const PK = (k) => k.replace(/은 지금 보수 중이다$/, "은 그때 보수 중이었다").replace(/열린다$/, "열렸다").replace(/쓰인다$/, "쓰였다").replace(/그린다$/, "그렸다").replace(/된다$/, "됐다").replace(/진다$/, "졌다").replace(/닦인다$/, "닦였다").replace(/팔린다$/, "팔렸다").replace(/부쳐진다$/, "부쳐졌다").replace(/개막한다$/, "개막했다").replace(/쓴다$/, "썼다").replace("내일", "어제").replace(/발송된다$/, "발송됐다");
    const items = [];
    OBJ.forEach(([s, rest, ko, pl], i) => {
      const pres = pl ? "werden" : "wird", past = pl ? "wurden" : "wurde";
      const all = ["wird", "werden", "wurde", "wurden", "ist", "hat"];
      items.push(choice(`${s} ___ ${rest}. (Präsens)`, ko + ". (현재)", pres, all, `수동태 현재: werden + 과거분사 · ${pl ? "복수 → werden" : "단수 → wird"}`));
      items.push(choice(`${s} ___ ${rest}. (Präteritum)`, PK(ko) + ". (과거)", past, all, `수동태 과거: wurde(n) + 과거분사`));
      items.push(write(`${s} ___ ${rest}. (Präteritum, schreiben Sie das Verb)`, PK(ko) + ". (과거)", past, `과거 수동: <b>${past}</b> … ${rest.split(" ").pop()}`));
      items.push(write(`${s} ___ ${rest}. (Präsens, schreiben Sie das Verb)`, ko + ". (현재)", pres, `현재 수동: <b>${pres}</b> + 과거분사`));
      items.push(choice(`${s} ${pl ? "sind" : "ist"} ${rest} ___.`, PK(ko) + ". (현재완료)", "worden", ["geworden", "werden", "wurde", "gewesen"], `수동태 현재완료: sein + 과거분사 + <b>worden</b> (geworden 아님!)`));
      items.push(write(`${s} ${pl ? "werden" : "wird"} ${rest.replace(/ ?\S+$/, "").replace(/(\S)$/, "$1 ")}___. (${rest.split(" ").pop()})`, ko + ".", rest.split(" ").pop(), `werden + <b>과거분사</b>`));
    });
    add("passiv", take(items, 150));
  }

  /* ===== zu-inf ===== */
  {
    const PH = [["ins Kino", "gehen", "zu gehen", "영화관에 가기"], ["im Supermarkt", "einkaufen", "einzukaufen", "마트에서 장보기"], ["früh", "aufstehen", "aufzustehen", "일찍 일어나기"], ["meine Freunde", "einladen", "einzuladen", "친구들 초대하기"], ["jeden Tag Deutsch", "lernen", "zu lernen", "매일 독일어 공부하기"], ["ein großes Bild", "malen", "zu malen", "큰 그림 그리기"], ["mehr Sport", "machen", "zu machen", "운동 더 하기"], ["das Zimmer", "aufräumen", "aufzuräumen", "방 치우기"], ["meine Mutter", "anrufen", "anzurufen", "엄마한테 전화하기"], ["pünktlich", "ankommen", "anzukommen", "제시간에 도착하기"], ["dir", "helfen", "zu helfen", "너를 돕기"], ["eine Wohnung", "finden", "zu finden", "집 구하기"], ["nach Wien", "fahren", "zu fahren", "빈에 가기"], ["die Ausstellung", "besuchen", "zu besuchen", "전시 보러 가기"], ["das Fenster", "zumachen", "zuzumachen", "창문 닫기"], ["die Präsentation", "vorbereiten", "vorzubereiten", "발표 준비하기"], ["ein Foto", "machen", "zu machen", "사진 찍기"], ["Geld", "sparen", "zu sparen", "돈 모으기"], ["das Licht", "ausmachen", "auszumachen", "불 끄기"], ["den Müll", "rausbringen", "rauszubringen", "쓰레기 내다 버리기"], ["mit dem Rauchen", "aufhören", "aufzuhören", "담배 끊기"], ["eine neue Sprache", "lernen", "zu lernen", "새 언어 배우기"]];
    const FR = [["Ich habe keine Lust, {X} ___.", "{G} 싫다."], ["Es ist nicht leicht, {X} ___.", "{G}는 쉽지 않다."], ["Vergiss nicht, {X} ___!", "{NEUN} 거 잊지 마!"], ["Ich versuche, {X} ___.", "{RYEO} 노력한다."], ["Hast du Zeit, {X} ___?", "{L} 시간 있어?"]];
    const items = [];
    // "창문 닫기" → 창문 닫으려고 · 창문 닫을
    const cut = (g) => g.replace(/기$/, ""), bt = (s) => (s.charCodeAt(s.length - 1) - 0xac00) % 28;
    const ryeo = (g) => { const s = cut(g); return s.endsWith("돕") ? s.slice(0, -1) + "도우려고" : bt(s) ? s + "으려고" : s + "려고"; };
    const adnL = (g) => { const s = cut(g); return s.endsWith("돕") ? s.slice(0, -1) + "도울" : bt(s) ? s + "을" : s.slice(0, -1) + String.fromCharCode(s.charCodeAt(s.length - 1) + 8); };
    PH.forEach(([x0, inf, zu, g0], i) => FR.forEach(([de, ko], j) => {
      const me = x0 === "dir" && /^(Vergiss|Hast du)/.test(de), x = me ? "mir" : x0, g = me ? "나를 돕기" : g0; // 상대에게 말할 때는 '나를 돕기'
      const sep = zu.includes("zu") && !zu.startsWith("zu ") && zu !== "zuzumachen" ? true : zu === "zuzumachen";
      const q = de.replace("{X}", x) + ` (${inf})`;
      const kk = ko.replace("{G}", g).replace("{NEUN}", g.replace(/기$/, "는")).replace("{RYEO}", ryeo(g)).replace("{L}", adnL(g));
      const e = sep ? `분리동사는 zu가 <b>가운데</b>: ${inf} → <b>${zu}</b>` : `zu + 동사 원형(끝): <b>${zu}</b>`;
      const wr = sep ? [`zu ${inf}`, inf, `${zu.replace("zu", "")} zu`] : [inf, `zu ${inf}en`.replace("enen", "en"), `${inf} zu`];
      if ((i + j) % 3 === 0) items.push(write(q, kk, zu, e));
      else items.push(choice(q, kk, zu, wr, e));
    }));
    PH.filter(([x]) => ["im Supermarkt", "meine Freunde", "jeden Tag Deutsch", "mehr Sport", "dir", "eine Wohnung", "die Ausstellung", "ein Foto", "eine neue Sprache"].includes(x)).forEach(([x, inf, zu, g]) => items.push(choice(`Ich gehe in die Stadt, ___ ${x} ${zu}.`, `${ryeo(g)} 시내에 간다.`, "um", ["damit", "für", "dass"], "목적 '~하기 위해' (주어가 같을 때) → <b>um … zu</b> + 동사")));
    add("zu-inf", take(items, 150));
  }

  /* ===== praeteritum ===== */
  {
    const items = [];
    P.forEach((p, i) => PHR.forEach((ph, j) => {
      if ((i + j) % 2) return;
      const f = preterite(ph.v), r = f[p.k];
      const q = cap(`${p.de} ___ ${ph.de}. (${ph.v})`);
      const e = `${ph.v} 과거형: ich ${f[0]}, du ${f[1]}, er ${f[2]}, wir ${f[3]}, ihr ${f[4]}, sie ${f[5]}`;
      if ((i + j) % 4 === 0) items.push(write(q, `${p.ko} ${ph.past}.`, r, e));
      else items.push(choice(q, `${p.ko} ${ph.past}.`, r, [present(ph.v)[p.k], ...f.filter((x) => x !== r)].slice(0, 4).concat(V[ph.v] ? [V[ph.v].pc] : []), e));
    }));
    add("praeteritum", take(items, 150));
  }

  /* ===== genitiv ===== */
  {
    const GP = { Vater: "Vaters", Bruder: "Bruders", Kind: "Kindes", Freund: "Freundes", Lehrer: "Lehrers", Chef: "Chefs", Mädchen: "Mädchens", Opa: "Opas", Mann: "Mannes", Arzt: "Arztes", Professor: "Professors" };
    const items = [];
    PEOPLE.forEach((n, i) => {
      const form = n.g === "f" ? n.de : GP[n.de];
      if (!form) return;
      const a = ART.def.gen[n.g];
      ["Das ist das Auto ___ {N}.", "Die Wohnung ___ {N} ist sehr schön.", "Kennst du den Namen ___ {N}?", "Das Atelier ___ {N} liegt im Zentrum."].forEach((fr, j) => {
        const ko = ["이건 {K}의 차다.", "{K}의 집은 아주 예쁘다.", "{K}의 이름 알아?", "{K}의 작업실은 시내에 있다."][j].replace("{K}", n.ko);
        items.push(choice(fr.replace("{N}", form), ko, a, ["der", "des", "dem", "den"], `2격(~의) ${GENKO[n.g]} → <b>${a}</b> ${form}${n.g !== "f" ? " (남·중성은 명사에도 -s/-es)" : ""}`));
      });
    });
    const T = [["n", "Wetter", "Wetters", "날씨"], ["m", "Regen", "Regens", "비"], ["m", "Stau", "Staus", "교통 체증"], ["m", "Streik", "Streiks", "파업"], ["f", "Arbeit", "Arbeit", "일"], ["f", "Krankheit", "Krankheit", "병"], ["f", "Prüfung", "Prüfung", "시험"], ["m", "Termin", "Termins", "약속"], ["f", "Reise", "Reise", "여행"], ["f", "Feier", "Feier", "파티"], ["f", "Pause", "Pause", "쉬는 시간"], ["n", "Konzert", "Konzerts", "콘서트"], ["m", "Unterricht", "Unterrichts", "수업"], ["f", "Ausstellung", "Ausstellung", "전시"], ["m", "Urlaub", "Urlaubs", "휴가"], ["n", "Projekt", "Projekts", "프로젝트"], ["n", "Gewitter", "Gewitters", "뇌우"], ["m", "Lärm", "Lärms", "소음"], ["f", "Baustelle", "Baustelle", "공사"], ["n", "Fest", "Festes", "축제"]];
    T.forEach(([g, de, gen, ko]) => {
      const a = ART.def.gen[g];
      [["Wegen ___ {N} komme ich später.", `${ko} 때문에 늦게 와.`, "wegen"], ["Trotz ___ {N} gehen wir raus.", `${ko}에도 불구하고 우리는 나간다.`, "trotz"], ["Während ___ {N} habe ich viel gelernt.", `${ko} 동안 많이 배웠다.`, "während"]].forEach(([fr, kk, pr]) => {
        items.push(choice(fr.replace("{N}", gen), kk, a, ["der", "des", "dem", "den", "die"], `${pr} + 2격 · ${GENKO[g]} → <b>${a}</b> ${gen}`));
      });
    });
    add("genitiv", take(items, 150));
  }

  /* ===== bildbeschreibung ===== */
  {
    const POS = [["Im Vordergrund", "앞쪽에"], ["Im Hintergrund", "뒤쪽(배경)에"], ["In der Mitte", "가운데에"], ["Links", "왼쪽에"], ["Rechts", "오른쪽에"], ["Oben links", "왼쪽 위에"], ["Unten rechts", "오른쪽 아래에"], ["Am Rand", "가장자리에"]];
    const OB = [["eine Frau", "한 여자가"], ["einen Baum", "나무 한 그루가"], ["ein kleines Haus", "작은 집이"], ["zwei Kinder", "아이 둘이"], ["einen Hund", "개 한 마리가"], ["ein Boot", "배 한 척이"], ["eine Brücke", "다리가"], ["einen Berg", "산이"], ["einen Tisch mit Obst", "과일이 놓인 탁자가"], ["eine Kirche", "교회가"], ["viele Wolken", "구름이 많이"], ["einen Fluss", "강이"]];
    const items = [];
    POS.forEach(([pd, pk], i) => OB.forEach(([od, ok], j) => {
      items.push(choice(`___ sieht man ${od}.`, `${pk} ${ok} 보인다.`, pd, POS.map((x) => x[0]).filter((x) => x !== pd).slice((i + j) % 4, (i + j) % 4 + 3), `${pk} = <b>${pd}</b>`));
      items.push(choice(`${pd} ___ man ${od}.`, `${pk} ${ok} 보인다.`, "sieht", ["sehen", "sieht es", "zeigt"], "그림 설명 단골 표현: <b>Im Vordergrund sieht man …</b> (man + 3인칭 단수)"));
    }));
    const FIX = [["Das Bild ___ eine Landschaft am Meer.", "그 그림은 바닷가 풍경을 보여 준다.", "zeigt", ["sieht", "malt", "liegt"]], ["Das Gemälde ___ aus dem 19. Jahrhundert.", "그 그림은 19세기 작품이다.", "stammt", ["kommt", "ist", "zeigt"]], ["Die Farben ___ ruhig und warm.", "색이 차분하고 따뜻한 느낌을 준다.", "wirken", ["sehen", "machen", "zeigen"]], ["Der Künstler ___ vor allem Blau und Grau.", "작가는 주로 파랑과 회색을 쓴다.", "verwendet", ["benutzt sich", "nimmt an", "malt aus"]], ["Das Bild ___ mich an meine Kindheit.", "그 그림을 보면 어린 시절이 떠오른다.", "erinnert", ["denkt", "zeigt", "gefällt"]], ["Im Zentrum des Bildes ___ eine junge Frau.", "그림 중심에 젊은 여자가 서 있다.", "steht", ["liegt", "stellt", "sitzt sich"]], ["Das Licht ___ von links.", "빛이 왼쪽에서 들어온다.", "kommt", ["geht", "fällt ab", "scheint an"]], ["Auf den ersten Blick ___ das Bild einfach.", "처음 보면 그림이 단순해 보인다.", "wirkt", ["sieht", "zeigt", "macht"]], ["Das Bild ___ ein Gefühl von Ruhe.", "그 그림은 평온한 느낌을 전한다.", "vermittelt", ["vermietet", "verbindet", "versteht"]], ["Die Komposition ist ___ aufgebaut.", "구도가 대칭적으로 짜여 있다.", "symmetrisch", ["symmetrische", "Symmetrie", "symmetrischen"]], ["Ich ___ das Bild sehr ausdrucksstark.", "나는 그 그림이 아주 표현력이 강하다고 생각한다.", "finde", ["denke", "meine", "glaube"]], ["Meiner Meinung ___ ist das Bild zu dunkel.", "내 생각에 그 그림은 너무 어둡다.", "nach", ["von", "zu", "für"]], ["Der Maler ___ das Licht sehr realistisch dar.", "화가는 빛을 아주 사실적으로 표현한다.", "stellt", ["zeigt", "malt", "bildet"]], ["Das Werk ___ zum Expressionismus.", "그 작품은 표현주의에 속한다.", "gehört", ["passt", "liegt", "steht"]], ["Die Figuren ___ sehr lebendig.", "인물들이 아주 생동감 있어 보인다.", "wirken", ["machen", "zeigen", "malen"]]];
    FIX.forEach(([q, ko, r, w]) => items.push(choice(q, ko, r, w, `작품 설명 표현: <b>${r}</b>`)));
    add("bildbeschreibung", take(items, 130));
  }

  /* ===== praepverben ===== */
  {
    const PV = [["warten", "", "auf", ["den Bus", "die Antwort", "das Paket", "meinen Freund"], "기다린다", ""], ["denken", "", "an", ["meine Familie", "den Urlaub", "die Prüfung"], "생각한다", ""], ["freuen", "r", "auf", ["das Wochenende", "die Ferien", "den Besuch"], "기대한다", ""], ["freuen", "r", "über", ["das Geschenk", "die gute Nachricht", "den Erfolg"], "기뻐한다", ""], ["interessieren", "r", "für", ["Kunst", "Musik", "Politik", "Geschichte"], "관심이 있다", ""], ["sprechen", "", "über", ["das Problem", "den Film", "die Ausstellung"], "이야기한다", ""], ["haben", "", "vor", ["Spinnen", "der Prüfung", "dem Hund"], "무서워한다", "Angst"], ["träumen", "", "von", ["einem Haus am Meer", "einer langen Reise", "dem Urlaub"], "꿈꾼다", ""], ["nehmen", "", "an", ["dem Kurs", "der Konferenz", "dem Wettbewerb"], "참가한다", "", "teil"], ["kümmern", "r", "um", ["die Kinder", "den Garten", "die Katze"], "돌본다", ""], ["erinnern", "r", "an", ["den Urlaub", "meine Kindheit", "seinen Namen"], "기억한다", ""], ["achten", "", "auf", ["die Aussprache", "den Verkehr"], "주의한다", ""], ["bitten", "", "um", ["Hilfe", "einen Rat", "eine Pause"], "부탁한다", ""], ["beschweren", "r", "über", ["den Lärm", "das Essen", "die Verspätung"], "불평한다", ""], ["gewöhnen", "r", "an", ["das Wetter", "die neue Arbeit", "das frühe Aufstehen"], "익숙해진다", ""], ["verlassen", "r", "auf", ["meine Freunde", "das Navi"], "믿는다(의지한다)", ""], ["bewerben", "r", "um", ["die Stelle", "ein Stipendium"], "지원한다", ""], ["fragen", "", "nach", ["dem Weg", "dem Preis"], "묻는다", ""], ["entschuldigen", "r", "für", ["die Verspätung", "den Fehler"], "사과한다", ""], ["vorbereiten", "r", "auf", ["die Prüfung", "das Interview"], "준비한다", ""], ["unterhalten", "r", "mit", ["der Nachbarin", "meinem Kollegen"], "대화한다", ""], ["ärgern", "r", "über", ["den Stau", "die hohe Miete"], "화가 난다", ""], ["teilen", "", "mit", ["meiner Schwester"], "나눈다", "das Zimmer"], ["glauben", "", "an", ["dich", "das Gute"], "믿는다", ""], ["sorgen", "r", "um", ["meine Oma", "die Zukunft"], "걱정한다", ""]];
    // 목적어마다 자연스러운 한국어 (PV와 같은 순서) · PVQ: [질문에 쓸 목적어, 질문, 대답]
    const PVK = `버스를 기다린다/답장을 기다린다/소포를 기다린다/내 친구를 기다린다
내 가족을 생각한다/휴가를 생각한다/시험을 생각한다
주말을 기대한다/방학을 기대한다/그 방문을 기대한다
선물을 받고 기뻐한다/좋은 소식에 기뻐한다/성공에 기뻐한다
미술에 관심이 있다/음악에 관심이 있다/정치에 관심이 있다/역사에 관심이 있다
그 문제에 대해 이야기한다/그 영화에 대해 이야기한다/그 전시에 대해 이야기한다
거미를 무서워한다/시험을 무서워한다/그 개를 무서워한다
바닷가 집을 꿈꾼다/긴 여행을 꿈꾼다/휴가를 꿈꾼다
강좌에 참가한다/회의에 참가한다/대회에 참가한다
아이들을 돌본다/정원을 돌본다/고양이를 돌본다
휴가를 떠올린다/내 어린 시절을 떠올린다/그의 이름을 기억한다
발음에 주의한다/차들을 조심한다
도움을 부탁한다/조언을 부탁한다/잠깐 쉬자고 부탁한다
소음에 대해 불평한다/음식에 대해 불평한다/연착에 대해 불평한다
날씨에 익숙해진다/새 일에 익숙해진다/일찍 일어나는 것에 익숙해진다
내 친구들을 믿고 의지한다/내비게이션을 믿는다
그 자리에 지원한다/장학금에 지원한다
길을 묻는다/가격을 묻는다
늦은 것을 사과한다/실수를 사과한다
시험을 준비한다/면접을 준비한다
이웃과 이야기를 나눈다/내 동료와 이야기를 나눈다
교통 체증에 화가 난다/비싼 월세에 화가 난다
내 여동생과 방을 나눠 쓴다
너를 믿는다/선한 것을 믿는다
우리 할머니를 걱정한다/미래를 걱정한다`.split("\n").map((x) => x.split("/"));
    const PVQ = [[0, "뭐 기다려?", "버스."], [1, "무슨 생각 해?", "휴가."], [0, "뭘 기대해?", "주말."], [0, "뭐 때문에 기뻐해?", "선물."], [0, "뭐에 관심 있어?", "미술."], [0, "뭐에 대해 이야기해?", "그 문제."], [0, "뭐가 무서워?", "거미."], [0, "뭘 꿈꿔?", "바닷가 집."], [0, "뭐에 참가해?", "강좌."], [1, "뭘 돌봐?", "정원."], [0, "뭐가 떠올라?", "휴가."], [0, "뭐에 주의해?", "발음."], [0, "뭘 부탁해?", "도움."], [0, "뭐가 불만이야?", "소음."], [0, "뭐에 익숙해지는 중이야?", "날씨."], [1, "뭘 믿어?", "내비게이션."], [0, "어디에 지원해?", "그 자리."], [0, "뭘 물어봐?", "길."], [0, "뭘 사과해?", "늦은 거."], [0, "뭘 준비해?", "시험."], null, [0, "뭐 때문에 화났어?", "교통 체증."], null, [1, "뭘 믿어?", "선한 것."], [1, "뭘 걱정해?", "미래."]]; // 사람은 wo- 로 묻지 않아서 뺐어요
    const WO = { auf: "Worauf", an: "Woran", für: "Wofür", über: "Worüber", vor: "Wovor", von: "Wovon", um: "Worum", mit: "Womit", nach: "Wonach" };
    const PREPS = ["auf", "an", "für", "über", "vor", "von", "um", "mit", "nach"];
    const items = [];
    PV.forEach(([v, r, pr, objs, ko, extra, sep], i) => objs.forEach((o, j) => {
      const p = P[(i + j) % P.length];
      let f = present(v)[p.k];
      if (v === "verlassen") f = ["verlasse", "verlässt", "verlässt", "verlassen", "verlasst", "verlassen"][p.k];
      if (v === "unterhalten") f = ["unterhalte", "unterhältst", "unterhält", "unterhalten", "unterhaltet", "unterhalten"][p.k];
      if (v === "vorbereiten") { f = ["bereite", "bereitest", "bereitet", "bereiten", "bereitet", "bereiten"][p.k]; sep = "vor"; }
      const refl = r ? " " + REFL_A[p.k] : "";
      const q = cap(`${p.de} ${f}${refl}${extra ? " " + extra : ""} ___ ${o}${sep ? " " + sep : ""}.`);
      const verbName = (r ? "sich " : "") + (extra ? extra + " haben".replace(" haben", "") + " " : "") + (sep ? sep + v : v);
      const e = `<b>${(r ? "sich " : "") + (extra ? extra + " " : "") + (sep || "") + (v === "vorbereiten" ? "bereiten" : v)} ${pr}</b> + ${["vor", "von", "mit", "nach"].includes(pr) || (pr === "an" && v === "nehmen") ? "3격" : "4격"} = ${ko}`;
      items.push(choice(q, `${p.ko} ${PVK[i][j]}.`, pr, PREPS.filter((x) => x !== pr).slice(i % 5, i % 5 + 3), e));
      if (j < 2) { const p2 = P[(i + j + 3) % P.length]; let f2 = present(v)[p2.k]; if (v === "verlassen") f2 = ["verlasse", "verlässt", "verlässt", "verlassen", "verlasst", "verlassen"][p2.k]; if (v === "unterhalten") f2 = ["unterhalte", "unterhältst", "unterhält", "unterhalten", "unterhaltet", "unterhalten"][p2.k]; if (v === "vorbereiten") f2 = ["bereite", "bereitest", "bereitet", "bereiten", "bereitet", "bereiten"][p2.k]; items.push(write(cap(`${p2.de} ${f2}${r ? " " + REFL_A[p2.k] : ""}${extra ? " " + extra : ""} ___ ${o}${sep ? " " + sep : ""}.`), `${p2.ko} ${PVK[i][j]}.`, pr, e)); }
      if (PVQ[i] && j === PVQ[i][0]) {
        const wq = cap(`${WO[pr]} ${present(v)[1]}${r ? " du dich" : " du"}${extra ? " " + extra : ""}${sep ? " " + sep : ""}?`).replace(/^(\S+) /, "___ ").replace(/^/, "");
        items.push(choice(`___ ${v === "vorbereiten" ? "bereitest" : v === "verlassen" ? "verlässt" : v === "unterhalten" ? "unterhältst" : present(v)[1]} du${r ? " dich" : ""}${extra ? " " + extra : ""}${sep ? " " + sep : ""}? — ${cap(pr)} ${o}.`, `${PVQ[i][1]} — ${PVQ[i][2]}`, WO[pr], Object.values(WO).filter((x) => x !== WO[pr]).slice(i % 4, i % 4 + 3), `사물에 대해 물을 땐 wo(r) + 전치사: <b>${WO[pr]}</b>`));
      }
    }));
    add("praepverben", take(items, 130));
  }

  /* ===== indirektefrage ===== */
  {
    const Q = [["Wo wohnt er?", "wo er wohnt", "그가 어디 사는지"], ["Wann kommt der Zug?", "wann der Zug kommt", "기차가 언제 오는지"], ["Wie heißt du?", "wie du heißt", "네 이름이 뭔지"], ["Was kostet das Bild?", "was das Bild kostet", "그 그림이 얼마인지"], ["Warum ist sie traurig?", "warum sie traurig ist", "그녀가 왜 슬픈지"], ["Wer hat das gemalt?", "wer das gemalt hat", "누가 그걸 그렸는지"], ["Wie spät ist es?", "wie spät es ist", "몇 시인지"], ["Woher kommt sie?", "woher sie kommt", "그녀가 어디 출신인지"], ["Wohin fährst du?", "wohin du fährst", "네가 어디 가는지"], ["Wie lange dauert der Film?", "wie lange der Film dauert", "영화가 얼마나 걸리는지"], ["Wo ist die Toilette?", "wo die Toilette ist", "화장실이 어디인지"], ["Wann beginnt die Ausstellung?", "wann die Ausstellung beginnt", "전시가 언제 시작하는지"], ["Was machst du am Wochenende?", "was du am Wochenende machst", "주말에 뭐 하는지"], ["Welcher Bus fährt zum Museum?", "welcher Bus zum Museum fährt", "어느 버스가 박물관에 가는지"], ["Wie funktioniert die App?", "wie die App funktioniert", "앱이 어떻게 작동하는지"], ["Warum hast du nicht angerufen?", "warum du nicht angerufen hast", "왜 전화 안 했는지"], ["Wo kann ich parken?", "wo ich parken kann", "어디에 주차할 수 있는지"], ["Wann muss ich da sein?", "wann ich da sein muss", "언제 거기 가야 하는지"], ["Kommst du mit?", "ob du mitkommst", "같이 가는지"], ["Hat das Museum heute geöffnet?", "ob das Museum heute geöffnet hat", "박물관이 오늘 여는지"], ["Ist das Zimmer noch frei?", "ob das Zimmer noch frei ist", "방이 아직 비어 있는지"], ["Kann ich mit Karte zahlen?", "ob ich mit Karte zahlen kann", "카드로 낼 수 있는지"], ["Gibt es hier WLAN?", "ob es hier WLAN gibt", "여기 와이파이가 있는지"], ["Spricht er Deutsch?", "ob er Deutsch spricht", "그가 독일어를 하는지"], ["Regnet es morgen?", "ob es morgen regnet", "내일 비가 오는지"], ["Hast du heute Zeit?", "ob du heute Zeit hast", "오늘 시간 있는지"]];
    const INTRO = [["Weißt du, {X}?", "{K} 알아?"], ["Können Sie mir sagen, {X}?", "{K} 말씀해 주실 수 있나요?"], ["Ich frage mich, {X}.", "{K} 궁금하다."], ["Ich weiß nicht, {X}.", "{K} 모르겠다."]];
    const items = [];
    const SIE = [[/\bdu\b/g, "Sie"], [/\bfährst\b/g, "fahren"], [/\bheißt\b/g, "heißen"], [/\bmachst\b/g, "machen"], [/\bhast\b/g, "haben"], [/\bHast\b/g, "Haben"], [/\bmitkommst\b/g, "mitkommen"], [/\bKommst\b/g, "Kommen"]];
    const toSie = (t) => SIE.reduce((x, [a, b]) => x.replace(a, b), t); // "Können Sie…" 뒤에서는 du 대신 Sie
    Q.forEach(([dq0, iq0, ko0], i) => INTRO.forEach(([fr, fk], j) => {
      const sie = j === 1 && /\bdu\b/.test(iq0), dq = sie ? toSie(dq0) : dq0, iq = sie ? toSie(iq0) : iq0, ko = sie ? ko0.replace("네 이름이 뭔지", "성함이 어떻게 되시는지").replace("네가 ", "") : ko0;
      const direct = dq.replace("?", "");
      const lowerFirst = direct.replace(/^\S+/, (w) => w.toLowerCase());
      const isOb = iq.startsWith("ob ");
      const wr = isOb ? [`ob ${lowerFirst}`, `dass ${iq.slice(3)}`, `wenn ${iq.slice(3)}`] : [lowerFirst, `ob ${lowerFirst}`, `dass ${iq.replace(/^\S+ /, "")}`];
      const q = fr.replace("{X}", "___");
      const e = `${isOb ? "예/아니오 질문은 <b>ob</b>" : "의문사 그대로"} + 동사는 끝: ${fr.replace("{X}", iq)} (원래 질문: ${dq})`;
      items.push(Object.assign(choice(`${q}  (${dq})`, fk.replace("{K}", ko), iq, wr, e), { say: fr.replace("{X}", iq) }));
    }));
    add("indirektefrage", take(items, 110));
  }

  /* ===== temporalsatz ===== */
  {
    const OPTS = ["Als", "Wenn", "Während", "Bevor", "Nachdem", "Seit", "Bis", "Sobald"];
    const items = [];
    const wasF = V.sein.ptf;
    P.forEach((p, i) => {
      const s = PRON[i];
      const kind = p.de === "die Kinder" ? "klein" : p.k >= 3 && p.de !== "Sie" ? "Kinder" : "ein Kind";
      items.push(choice(`___ ${p.de} ${kind} ${wasF[p.k]}, ${["wohnte", "wohntest", "wohnte", "wohnten", "wohntet", "wohnten"][p.k]} ${s} in Busan.`.replace(/^./, (c) => c.toUpperCase()), `${p.ko.replace(/는$|은$/, "")} 어렸을 때 부산에 살았다.`, "Als", ["Wenn", "Wann", "Ob"], "과거의 <b>한 번·한 시기</b> → <b>als</b> (반복이면 wenn)"));
      items.push(choice(`Immer ___ ${p.de} Zeit ${V.haben.forms[p.k]}, ${["male", "malst", "malt", "malen", "malt", "malen"][p.k]} ${s}.`.replace(/^./, (c) => c.toUpperCase()), `${p.ko.replace(/는$|은$/, "")} 시간이 날 때마다 그림을 그린다.`, "wenn", ["als", "wann", "ob"], "반복되는 때(~할 때마다) → <b>wenn</b>"));
      items.push(choice(`___ ${p.de} in Berlin ${["wohne", "wohnst", "wohnt", "wohnen", "wohnt", "wohnen"][p.k]}, ${["lerne", "lernst", "lernt", "lernen", "lernt", "lernen"][p.k]} ${s} Deutsch.`.replace(/^./, (c) => c.toUpperCase()), `베를린에 산 이후로 독일어를 배운다.`, "Seit", ["Als", "Bis", "Nachdem"], "~한 이후로 (지금까지 계속) → <b>seit</b>"));
      items.push(choice(`${cap(p.de)} ${["warte", "wartest", "wartet", "warten", "wartet", "warten"][p.k]}, ___ der Regen aufhört.`, `비가 그칠 때까지 기다린다.`, "bis", ["seit", "als", "während"], "~할 때까지 → <b>bis</b>"));
      items.push(choice(`___ ${p.de} ${["gegessen hatte", "gegessen hattest", "gegessen hatte", "gegessen hatten", "gegessen hattet", "gegessen hatten"][p.k]}, ${["ging", "gingst", "ging", "gingen", "gingt", "gingen"][p.k]} ${s} spazieren.`.replace(/^./, (c) => c.toUpperCase()), `밥을 먹은 뒤에 산책하러 갔다.`, "Nachdem", ["Bevor", "Während", "Seit"], "~한 뒤에 → <b>nachdem</b> (+ 과거완료/현재완료)"));
      items.push(choice(`${cap(p.de)} ${["höre", "hörst", "hört", "hören", "hört", "hören"][p.k]} Musik, ___ ${s} ${["koche", "kochst", "kocht", "kochen", "kocht", "kochen"][p.k]}.`, `요리하는 동안 음악을 듣는다.`, "während", ["bevor", "bis", "seit"], "~하는 동안 (동시에) → <b>während</b>"));
      const pr = (v) => present(v)[p.k], pt = (v) => preterite(v)[p.k], low = (x) => x.replace(/^./, (c) => c.toUpperCase());
      items.push(choice(low(`___ ${p.de} in Wien ${V.sein.ptf[p.k]}, ${pt("besuchen")} ${s} viele Museen.`), `빈에 있었을 때 박물관을 많이 갔다.`, "Als", ["Wenn", "Wann", "Seit"], "과거의 한 시기 → <b>als</b>"));
      items.push(choice(low(`___ ${p.de} müde ${V.sein.forms[p.k]}, ${pr("trinken")} ${s} Tee.`), `피곤할 때마다 차를 마신다.`, "Wenn", ["Als", "Bis", "Ob"], "현재의 때·반복 → <b>wenn</b>"));
      items.push(choice(low(`___ ${p.de} ${pr("arbeiten")}, ${pr("hören")} ${s} Musik.`), `일하는 동안 음악을 듣는다.`, "Während", ["Bevor", "Bis", "Als"], "동시에 → <b>während</b>"));
      items.push(choice(low(`___ ${p.de} Sport ${pr("machen")}, ${pr("fühlen")} ${s} ${REFL_A[p.k]} besser.`), `운동을 한 이후로 기분이 더 좋다.`, "Seit", ["Als", "Bis", "Bevor"], "~한 이후로 (지금까지) → <b>seit</b>"));
      items.push(choice(low(`___ ${p.de} fertig ${V.sein.forms[p.k]}, ${pr("gehen")} ${s} nach Hause.`), `끝나자마자 집에 간다.`, "Sobald", ["Seit", "Als", "Während"], "~하자마자 → <b>sobald</b>"));
      items.push(write(low(`___ ${p.de} ${kind} ${V.sein.ptf[p.k]}, ${pt("spielen")} ${s} oft draußen.`), `어렸을 때 밖에서 자주 놀았다.`, "Als", "과거 한 시기 → <b>als</b>"));
      items.push(write(low(`Immer ___ ${p.de} Zeit ${V.haben.forms[p.k]}, ${pr("lesen")} ${s}.`), `시간이 날 때마다 책을 읽는다.`, "wenn", "반복 → <b>wenn</b>"));
      items.push(choice(`___ ${p.de} ins Bett${["gehe", "gehst", "geht", "gehen", "geht", "gehen"][p.k]}, ${["putze", "putzt", "putzt", "putzen", "putzt", "putzen"][p.k]} ${s} ${REFL_D[p.k]} die Zähne.`.replace(/^./, (c) => c.toUpperCase()), `자러 가기 전에 이를 닦는다.`, "Bevor", ["Nachdem", "Während", "Bis"], "~하기 전에 → <b>bevor</b>"));
    });
    const FIX = [["___ ich nach Hause komme, rufe ich dich an.", "집에 도착하는 대로 전화할게.", "Sobald", ["Seit", "Bis", "Als"], "~하자마자, ~하는 대로 → <b>sobald</b> (wenn도 가능하지만 '바로'의 뜻)"], ["___ ich 18 war, bin ich nach Seoul gezogen.", "18살 때 서울로 이사했다.", "Als", ["Wenn", "Seit", "Bis"], "과거 한 시점 → als"], ["___ es regnet, bleiben wir drinnen.", "비가 오면 안에 있는다.", "Wenn", ["Als", "Bis", "Seit"], "현재·미래 조건/때 → wenn"], ["___ du schläfst, räume ich auf.", "네가 자는 동안 내가 치울게.", "Während", ["Bevor", "Als", "Bis"], "동시 진행 → während"], ["Warte hier, ___ ich zurückkomme.", "내가 돌아올 때까지 여기서 기다려.", "bis", ["seit", "als", "nachdem"], "~할 때까지 → bis"], ["___ wir uns kennen, sind wir Freunde.", "알게 된 이후로 우리는 친구다.", "Seit", ["Als", "Bis", "Bevor"], "~한 이후로 → seit"], ["___ die Ausstellung beginnt, hängen wir die Bilder auf.", "전시가 시작되기 전에 그림을 건다.", "Bevor", ["Nachdem", "Seit", "Als"], "~하기 전에 → bevor"], ["___ er das Studium beendet hatte, fand er sofort einen Job.", "그는 학업을 마친 뒤 바로 일자리를 찾았다.", "Nachdem", ["Bevor", "Seit", "Während"], "~한 뒤에 → nachdem + 과거완료"], ["___ ich die Nachricht las, war ich sehr froh.", "그 소식을 읽었을 때 아주 기뻤다.", "Als", ["Wenn", "Seit", "Bis"], "과거 한 번 → als"], ["Jedes Mal, ___ ich sie sehe, lacht sie.", "그녀를 볼 때마다 그녀는 웃는다.", "wenn", ["als", "seit", "bis"], "~할 때마다 → wenn"]];
    FIX.forEach(([q, ko, r, w, e]) => items.push(choice(q, ko, r, w, e)));
    add("temporalsatz", take(items, 110));
  }

  /* ===== lassen ===== */
  {
    const L = ["lasse", "lässt", "lässt", "lassen", "lasst", "lassen"];
    const O = [["{p} Auto reparieren", "차를 수리 맡긴다"], ["{r} die Haare schneiden", "머리를 자른다(미용실에서)"], ["das Bild rahmen", "그림에 액자를 맞춘다"], ["die Wohnung streichen", "집 페인트칠을 맡긴다"], ["das Kleid ändern", "원피스 수선을 맡긴다"], ["eine Pizza liefern", "피자를 배달시킨다"], ["die Kinder draußen spielen", "아이들을 밖에서 놀게 둔다"], ["den Schlüssel im Auto", "열쇠를 차에 두고 온다"], ["die Tür offen", "문을 열어 둔다"], ["{r} Zeit", "천천히 한다(시간을 갖는다)"], ["den Computer prüfen", "컴퓨터 점검을 맡긴다"], ["{r} vom Arzt untersuchen", "의사에게 진찰을 받는다"]];
    const POSS = ["mein", "dein", "sein", "ihr", "unser", "euer", "ihr", "Ihr"];
    const items = [];
    P.forEach((p, i) => O.forEach(([o, ko], j) => {
      const r = L[p.k];
      const obj = o.replace("{p}", POSS[i]).replace("{r}", o.includes("vom Arzt") || o.includes("Zeit") && false ? REFL_A[p.k] : (o.startsWith("{r} die Haare") || o.startsWith("{r} Zeit") ? REFL_D[p.k] : REFL_A[p.k]));
      const q = cap(`${p.de} ___ ${obj}.`);
      const e = `lassen(~하게 하다/맡기다/두다): ${L.join(", ")} → <b>${r}</b>`;
      if ((i + j) % 3 === 0) items.push(write(q, `${p.ko} ${ko}.`, r, e));
      else items.push(choice(q, `${p.ko} ${ko}.`, r, L.filter((x) => x !== r).concat(["gelassen"]), e));
    }));
    [["___ uns ins Kino gehen!", "우리 영화 보러 가자!", "Lass", ["Lässt", "Lassen", "Gelassen"], "'~하자'(친구 한 명에게) → <b>Lass uns</b> …"], ["___ uns eine Pause machen!", "우리 좀 쉬자!", "Lass", ["Lasst", "Lässt", "Lasse"], "Lass uns … = Let's"], ["___ mich in Ruhe!", "나 좀 내버려 둬!", "Lass", ["Lasse", "Lässt", "Lassen"], "du 명령형 → Lass"], ["Ich habe mein Auto reparieren ___.", "차를 수리 맡겼다.", "lassen", ["gelassen", "lässt", "lasse"], "다른 동사와 함께면 현재완료에서 <b>lassen</b>(원형)을 써요 (이중 부정사)"], ["Ich habe meinen Schirm im Café ___.", "우산을 카페에 두고 왔다.", "gelassen", ["lassen", "gelasst", "lässt"], "혼자 쓰일 땐 과거분사 <b>gelassen</b>"], ["Sie hat sich die Haare schneiden ___.", "그녀는 머리를 잘랐다(미용실에서).", "lassen", ["gelassen", "lässt", "ließ"], "다른 동사와 함께 → lassen"], ["Gestern ___ ich mein Fahrrad reparieren.", "어제 자전거를 수리 맡겼다.", "ließ", ["lasste", "lässt", "gelassen"], "lassen의 과거형 → <b>ließ</b>"]]
      .forEach(([q, ko, r, w, e]) => items.push(choice(q, ko, r, w, e)));
    add("lassen", take(items, 120));
  }

  /* ===== partikeln ===== */
  {
    const PT = [["Komm ___ rein!", "어서 들어와!", ["doch", "mal"], ["denn", "ja"], "권유를 부드럽게: <b>doch / mal</b>"], ["Was machst du ___ hier?", "근데 너 여기서 뭐 해?", ["denn"], ["doch", "mal"], "질문에 관심·놀람: <b>denn</b>"], ["Das ist ___ toll!", "이거 정말 멋지다!", ["ja"], ["denn", "mal"], "놀라움·감탄: <b>ja</b>"], ["Ruf mich ___ an!", "나한테 전화 한번 해!", ["mal"], ["denn", "ja"], "가벼운 부탁: <b>mal</b>"], ["Du weißt ___, dass ich keine Zeit habe.", "너도 알잖아, 나 시간 없는 거.", ["doch"], ["mal", "denn"], "상대도 아는 사실 상기: <b>doch</b>"], ["Wie spät ist es ___?", "근데 지금 몇 시야?", ["denn"], ["mal", "ja"], "질문을 부드럽게: <b>denn</b>"], ["Das war ___ klar.", "그건 뻔했지.", ["ja", "doch"], ["mal", "denn"], "당연함: <b>ja / doch</b>"], ["Sag ___, wie heißt du?", "근데 말이야, 너 이름이 뭐야?", ["mal"], ["ja", "denn"], "말 꺼낼 때: <b>mal</b>"], ["Er kommt ___ gleich.", "그는 금방 올 거야(그렇잖아).", ["ja", "doch"], ["mal", "denn"], "<b>ja/doch</b>: 이미 알고 있는 일"], ["Das ist ___ so.", "원래 그런 거야.", ["eben", "halt"], ["denn", "mal"], "어쩔 수 없음: <b>eben / halt</b>"], ["Dann mach es ___ morgen.", "그럼 그냥 내일 해.", ["eben", "halt", "doch"], ["denn", "ja"], "어쩔 수 없는 해결책: <b>eben/halt</b>"], ["Er wird ___ krank sein.", "그는 아마 아픈가 보다.", ["wohl"], ["mal", "denn"], "추측: <b>wohl</b>"], ["Das schaffst du ___!", "너라면 해낼 거야!", ["schon"], ["denn", "mal"], "격려·확신: <b>schon</b>"], ["Wo bleibt er ___?", "그는 대체 어디 있는 거야?", ["denn", "bloß", "nur"], ["mal", "ja"], "답답함·궁금함: <b>denn / bloß / nur</b>"], ["Mach ___ keinen Fehler!", "제발 실수하지 마!", ["bloß", "nur"], ["denn", "mal"], "경고: <b>bloß / nur</b>"], ["Hör ___ auf!", "좀 그만해!", ["doch", "mal"], ["ja", "denn"], "재촉: <b>doch / mal</b>"], ["Ich habe es dir ___ gesagt!", "내가 말했잖아!", ["doch", "ja"], ["mal", "denn"], "질책·상기: <b>doch / ja</b>"], ["Wenn ich ___ mehr Zeit hätte!", "시간만 더 있다면!", ["doch", "nur", "bloß"], ["mal", "ja"], "소망: <b>doch / nur / bloß</b>"], ["Ist ___ egal.", "뭐, 상관없어.", ["doch", "eh"], ["mal", "denn"], "<b>doch/eh</b>: 어차피"], ["Das kostet ___ nur fünf Euro.", "그거 겨우 5유로밖에 안 해.", ["ja", "doch"], ["mal", "denn"], "<b>ja</b>: 놀라운 사실 강조"], ["Kannst du mir ___ helfen?", "나 좀 도와줄 수 있어?", ["mal"], ["ja", "eben"], "부탁을 가볍게: <b>mal</b>"], ["Na, wie war's ___?", "그래서 어땠어?", ["denn"], ["mal", "doch"], "관심 있는 질문: <b>denn</b>"], ["Du bist ___ verrückt!", "너 정말 미쳤구나!", ["ja"], ["mal", "denn"], "놀람: <b>ja</b>"], ["Setz dich ___!", "어서 앉아!", ["doch", "mal"], ["ja", "denn"], "권유: <b>doch / mal</b>"], ["Das weiß ich ___ nicht.", "그건 나도 잘 모르겠어.", ["auch"], ["mal", "denn"], "<b>auch</b>: '나도 사실'"], ["Was ist ___ los?", "대체 무슨 일이야?", ["denn"], ["mal", "ja"], "<b>denn</b>: 질문에 관심"], ["Probier es ___ aus!", "한번 해 봐!", ["mal", "doch"], ["ja", "denn"], "가볍게 권유: <b>mal</b>"], ["Er ist ___ noch jung.", "그는 아직 어리잖아.", ["ja", "doch", "eben"], ["mal", "denn"], "이유 상기: <b>ja/doch</b>"], ["Das habe ich mir ___ gedacht.", "그럴 줄 알았어.", ["schon", "doch"], ["mal", "denn"], "<b>schon/doch</b>: 예상"], ["Geh ___ zum Arzt!", "의사한테 가 봐!", ["doch", "mal"], ["ja", "denn"], "조언: <b>doch / mal</b>"], ["Wer bist du ___?", "근데 넌 누구야?", ["denn"], ["mal", "ja"], "<b>denn</b>"], ["Das ist ___ schade.", "그거 정말 아쉽다.", ["aber", "ja"], ["mal", "denn"], "감정 강조: <b>aber/ja</b>"], ["Warte ___ kurz!", "잠깐만 기다려!", ["mal"], ["ja", "denn"], "<b>mal</b>: 잠깐"], ["Das kann ___ passieren.", "그럴 수도 있지.", ["schon", "ja"], ["mal", "denn"], "<b>schon</b>: 양보"], ["So ein schönes Bild ist das ___!", "이건 정말 멋진 그림이다!", ["aber", "ja", "doch"], ["mal", "denn"], "감탄: <b>aber/ja</b>"], ["Du kommst ___ morgen, oder?", "너 내일 오는 거 맞지?", ["doch"], ["mal", "denn"], "확인: <b>doch</b>"], ["Er hat ___ recht.", "그 말이 사실 맞잖아.", ["ja", "doch", "eben"], ["mal", "denn"], "<b>ja/doch</b>"], ["Ich bin ___ müde.", "나 그냥 피곤해(어쩔 수 없어).", ["halt", "eben", "einfach"], ["mal", "denn"], "<b>halt/eben/einfach</b>"], ["Iss ___ was!", "뭐 좀 먹어!", ["doch", "mal"], ["ja", "denn"], "권유: <b>doch/mal</b>"], ["Was soll ich ___ machen?", "나보고 대체 어쩌라고?", ["denn", "bloß", "nur"], ["mal", "ja"], "답답함: <b>denn/bloß</b>"], ["Ach, das ist ___ egal.", "아, 그건 아무래도 상관없어.", ["doch", "eh", "ja"], ["mal", "denn"], "<b>doch/eh</b>"], ["Schau ___, ein Regenbogen!", "봐 봐, 무지개야!", ["mal"], ["ja", "denn"], "<b>mal</b>"], ["Wie geht es dir ___ so?", "요즘 어떻게 지내?", ["denn"], ["mal", "doch"], "<b>denn</b>"], ["Du hättest ___ anrufen können!", "전화라도 하지 그랬어!", ["ja", "doch", "wenigstens"], ["mal", "denn"], "<b>ja/doch</b>: 아쉬움·질책"], ["Sei ___ still!", "좀 조용히 해!", ["doch", "mal", "bloß"], ["ja", "denn"], "<b>doch/mal/bloß</b>"], ["Das wird ___ klappen.", "잘될 거야.", ["schon"], ["denn", "mal"], "<b>schon</b>: 확신·격려"], ["Er ist ___ ein netter Kerl.", "그는 정말 괜찮은 녀석이야.", ["ja", "eigentlich", "doch"], ["mal", "denn"], "<b>ja/eigentlich</b>"], ["Lass ___ hören!", "어디 한번 들어 보자!", ["mal"], ["ja", "denn"], "<b>mal</b>"], ["Wo habe ich ___ meinen Schlüssel?", "내 열쇠를 대체 어디 뒀지?", ["denn", "bloß", "nur"], ["mal", "ja"], "<b>denn/bloß/nur</b>"], ["Das ist ___ die Frage.", "그게 바로 문제야.", ["eben"], ["mal", "denn"], "<b>eben</b>: 바로 그것"], ["Genau, ___!", "맞아, 바로 그거야!", ["eben"], ["mal", "denn"], "<b>eben</b>: 맞장구"]];
    const items = [];
    PT.forEach(([q, ko, ok, bad, e], i) => {
      const r = ok[0];
      const extra = ["doch", "mal", "ja", "denn", "eben", "schon", "bloß", "wohl"].filter((x) => !ok.includes(x));
      // 이 문장에서는 이것도 말이 돼요 → 틀린 보기로 내지 않아요
      const also = { "Das ist ___ schade.": "schon doch", "Er ist ___ ein netter Kerl.": "wohl schon eben", "Das wird ___ klappen.": "wohl ja doch", "Das ist ___ die Frage.": "doch ja", "Das kann ___ passieren.": "doch", "Ach, das ist ___ egal.": "eben schon", "Das ist ___ so.": "schon ja doch wohl", "Du hättest ___ anrufen können!": "schon", "Kannst du mir ___ helfen?": "eben", "Ist ___ egal.": "schon ja", "Er hat ___ recht.": "schon doch wohl", "Das ist ___ toll!": "doch schon", "Das schaffst du ___!": "doch", "Das weiß ich ___ nicht.": "doch ja", "Das habe ich mir ___ gedacht.": "ja eben" }[q] || "";
      const no = [...bad, ...shuffle(extra)].filter((x) => !ok.includes(x)).slice(0, 3); // 보기 수는 그대로 두고 말만 바꿔요 (문제 순서가 밀리지 않게)
      const spare = ["denn", "mal", "bloß", "wohl"].filter((x) => !no.includes(x) && !ok.includes(x) && !also.split(" ").includes(x));
      items.push(choice(q, ko, r, no.map((x) => (also.split(" ").includes(x) ? spare.shift() || x : x)), e + (ok.length > 1 ? ` (${ok.join(", ")} 모두 가능)` : "")));
      items.push(write(q, ko, ok, e));
    });
    add("partikeln", take(items, 110));
  }
})();
