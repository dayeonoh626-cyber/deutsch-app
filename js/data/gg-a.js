/* 문법 문제 은행 — A1·A2 레슨 */
(function () {
  const { add, choice, write, take, josa, P, cap, V, present, preterite, aux, N, NM, NF, NN, PEOPLE, ART, ALL_DEF, ALL_IND, GENKO, shuffle, pick } = GG;
  const sent = (s) => cap(s);
  const N_ALL = N;
  /* 혼자 가지거나 살 수 없는 것 — "나는 거리가 없다" 같은 문장을 막아요 */
  const BIG = new Set(["Zug", "Bus", "Park", "Kirche", "Schule", "Straße", "Brücke", "Museum", "Hotel", "Kino", "Restaurant", "Café", "Ausstellung", "Wand", "Bank"]);

  /* 동사구: 동사|독일어 보충어|현재|과거|관형(할)|~하고|~해 */
  const PHR = `machen|Hausaufgaben|숙제를 한다|숙제를 했다|숙제를 할|숙제를 하고|숙제를 해
kochen|heute Abend Nudeln|오늘 저녁 파스타를 요리한다|오늘 저녁 파스타를 요리했다|오늘 저녁 파스타를 요리할|오늘 저녁 파스타를 요리하고|오늘 저녁 파스타를 요리해
spielen|am Wochenende Fußball|주말에 축구를 한다|주말에 축구를 했다|주말에 축구를 할|주말에 축구를 하고|주말에 축구를 해
lernen|jeden Tag Deutsch|매일 독일어를 배운다|매일 독일어를 배웠다|매일 독일어를 배울|매일 독일어를 배우고|매일 독일어를 배워
arbeiten|im Atelier|작업실에서 일한다|작업실에서 일했다|작업실에서 일할|작업실에서 일하고|작업실에서 일해
kaufen|ein neues Fahrrad|새 자전거를 산다|새 자전거를 샀다|새 자전거를 살|새 자전거를 사고|새 자전거를 사
hören|leise Musik|음악을 조용히 듣는다|음악을 조용히 들었다|음악을 조용히 들을|음악을 조용히 듣고|음악을 조용히 들어
trinken|einen Saft|주스를 한 잔 마신다|주스를 한 잔 마셨다|주스를 한 잔 마실|주스를 한 잔 마시고|주스를 한 잔 마셔
essen|einen Apfel|사과를 먹는다|사과를 먹었다|사과를 먹을|사과를 먹고|사과를 먹어
lesen|ein Buch|책을 읽는다|책을 읽었다|책을 읽을|책을 읽고|책을 읽어
sehen|einen Film|영화를 본다|영화를 봤다|영화를 볼|영화를 보고|영화를 봐
schreiben|eine E-Mail|이메일을 쓴다|이메일을 썼다|이메일을 쓸|이메일을 쓰고|이메일을 써
fahren|nach München|뮌헨에 간다|뮌헨에 갔다|뮌헨에 갈|뮌헨에 가고|뮌헨에 가
gehen|ins Kino|영화관에 간다|영화관에 갔다|영화관에 갈|영화관에 가고|영화관에 가
schwimmen|im See|호수에서 수영한다|호수에서 수영했다|호수에서 수영할|호수에서 수영하고|호수에서 수영해
schlafen|sehr lange|아주 오래 잔다|아주 오래 잤다|아주 오래 잘|아주 오래 자고|아주 오래 자
malen|ein Bild|그림을 그린다|그림을 그렸다|그림을 그릴|그림을 그리고|그림을 그려
treffen|meine Freunde|친구들을 만난다|친구들을 만났다|친구들을 만날|친구들을 만나고|친구들을 만나
sprechen|mit dem Lehrer|선생님과 이야기한다|선생님과 이야기했다|선생님과 이야기할|선생님과 이야기하고|선생님과 이야기해
besuchen|meine Oma|할머니 댁에 간다|할머니 댁에 갔다|할머니 댁에 갈|할머니 댁에 가고|할머니 댁에 가
tanzen|auf der Party|파티에서 춤춘다|파티에서 춤췄다|파티에서 춤출|파티에서 춤추고|파티에서 춤춰
singen|ein Lied|노래를 부른다|노래를 불렀다|노래를 부를|노래를 부르고|노래를 불러
fliegen|nach Korea|한국에 비행기로 간다|한국에 비행기로 갔다|한국에 비행기로 갈|한국에 비행기로 가고|한국에 비행기로 가
warten|auf den Bus|버스를 기다린다|버스를 기다렸다|버스를 기다릴|버스를 기다리고|버스를 기다려
nehmen|den Zug|기차를 탄다|기차를 탔다|기차를 탈|기차를 타고|기차를 타
putzen|das Bad|욕실을 청소한다|욕실을 청소했다|욕실을 청소할|욕실을 청소하고|욕실을 청소해
bezahlen|die Rechnung|계산을 한다|계산을 했다|계산을 할|계산을 하고|계산을 해
laufen|im Park|공원에서 달린다|공원에서 달렸다|공원에서 달릴|공원에서 달리고|공원에서 달려
waschen|das Auto|세차를 한다|세차를 했다|세차를 할|세차를 하고|세차를 해
telefonieren|mit meiner Schwester|언니(누나)와 통화한다|언니(누나)와 통화했다|언니(누나)와 통화할|언니(누나)와 통화하고|언니(누나)와 통화해
bleiben|zu Hause|집에 있는다|집에 있었다|집에 있을|집에 있고|집에 있어
zeichnen|eine Skizze|스케치를 그린다|스케치를 그렸다|스케치를 그릴|스케치를 그리고|스케치를 그려
fotografieren|die Stadt|도시 사진을 찍는다|도시 사진을 찍었다|도시 사진을 찍을|도시 사진을 찍고|도시 사진을 찍어
finden|den Schlüssel|열쇠를 찾는다|열쇠를 찾았다|열쇠를 찾을|열쇠를 찾고|열쇠를 찾아
helfen|meiner Mutter|엄마를 돕는다|엄마를 도왔다|엄마를 도울|엄마를 돕고|엄마를 도와
tragen|eine Jacke|재킷을 입는다|재킷을 입었다|재킷을 입을|재킷을 입고|재킷을 입어
besuchen|das Museum|박물관에 간다|박물관에 갔다|박물관에 갈|박물관에 가고|박물관에 가
wandern|in den Bergen|산에서 하이킹한다|산에서 하이킹했다|산에서 하이킹할|산에서 하이킹하고|산에서 하이킹해`
    .split("\n").map((l) => { const [v, de, pres, past, adn, go, hae] = l.split("|"); return { v, de, pres, past, adn, go, hae }; });

  GG.PHR = PHR; // B1 이상 생성기에서도 써요
  /* 인칭 하나 고르기 도우미 (sie 단수/복수 구분해서 한국어) */
  const persons = P;

  /* ===== sein-haben ===== */
  {
    const SEIN = [["müde", "피곤하다"], ["krank", "아프다"], ["zu Hause", "집에 있다"], ["glücklich", "행복하다"], ["aus Korea", "한국 출신이다"], ["im Büro", "사무실에 있다"], ["sehr nett", "아주 친절하다"], ["heute frei", "오늘 쉰다"], ["schon fertig", "벌써 다 했다"], ["in Berlin", "베를린에 있다"], ["zu spät", "너무 늦었다"], ["sehr kreativ", "아주 창의적이다"]];
    const HABEN = [["Hunger", "배가 고프다"], ["Durst", "목이 마르다"], ["Zeit", "시간이 있다"], ["keine Zeit", "시간이 없다"], ["ein Auto", "차가 있다"], ["zwei Kinder", "아이가 둘 있다"], ["Kopfschmerzen", "머리가 아프다"], ["eine Katze", "고양이가 있다"], ["heute Geburtstag", "오늘 생일이다"], ["Fieber", "열이 있다"], ["Angst", "겁이 난다"], ["eine Idee", "아이디어가 있다"]];
    const items = [];
    persons.forEach((p, i) => {
      [[SEIN, "sein"], [HABEN, "haben"]].forEach(([list, verb]) => list.forEach(([de, ko], j) => {
        const f = V[verb].forms, other = V[verb === "sein" ? "haben" : "sein"].forms;
        const right = f[p.k];
        const q = sent(`${p.de} ___ ${de}.`);
        const e = `${verb === "sein" ? "상태·장소·출신은 <b>sein</b>" : "가진 것·배고픔·시간 등은 <b>haben</b>"} → ${p.de} <b>${right}</b>`;
        if ((i + j) % 3 === 0) items.push(write(q, `${p.ko} ${ko}.`, right, e));
        else items.push(choice(q, `${p.ko} ${ko}.`, right, [other[p.k], f[(p.k + 2) % 6], other[(p.k + 1) % 6]], e));
      }));
    });
    add("sein-haben", take(items, 150));
  }

  /* ===== praesens ===== */
  {
    const items = [];
    persons.forEach((p, i) => PHR.forEach((ph, j) => {
      const f = present(ph.v), right = f[p.k];
      const q = sent(`${p.de} ___ ${ph.de}. (${ph.v})`);
      const e = `${ph.v}: ich ${f[0]}, du ${f[1]}, er/sie ${f[2]}, wir ${f[3]}, ihr ${f[4]}, sie/Sie ${f[5]}`;
      if ((i + j) % 2) items.push(write(q, `${p.ko} ${ph.pres}.`, right, e));
      else items.push(choice(q, `${p.ko} ${ph.pres}.`, right, shuffle([ph.v, ...f.filter((x) => x !== right)]).slice(0, 3), e));
    }));
    add("praesens", take(items, 160));
  }

  /* ===== artikel ===== */
  {
    const items = [];
    N_ALL.forEach((n) => {
      const r = ART.def.nom[n.g];
      items.push(choice(`___ ${n.de}`, n.ko, r, ["der", "die", "das"], `${n.de}는 ${GENKO[n.g]}명사 → <b>${r}</b> ${n.de}`));
      const ri = ART.ind.nom[n.g];
      items.push(choice(`Das ist ___ ${n.de}.`, `이것은 ${n.ko}이다.`, ri, ["ein", "eine"], `${GENKO[n.g]}명사 → <b>${ri}</b> ${n.de} (der·das → ein, die → eine)`));
    });
    add("artikel", take(items, 180));
  }

  /* ===== akkusativ ===== */
  {
    const VERBS = [["kaufen", "산다"], ["brauchen", "필요로 한다"], ["suchen", "찾는다"], ["sehen", "본다"], ["nehmen", "고른다"], ["haben", "가지고 있다"], ["finden", "찾았다"], ["möchten", "원한다"]];
    const items = [];
    N_ALL.forEach((n, i) => {
      const [v, vko] = BIG.has(n.de) ? [["suchen", "찾는다"], ["sehen", "본다"], ["finden", "찾았다"]][i % 3] : VERBS[i % VERBS.length];
      const p = persons[[0, 2, 3, 4, 1][i % 5]];
      const form = v === "möchten" ? ["möchte", "möchtest", "möchte", "möchten", "möchtet", "möchten"][p.k] : present(v)[p.k];
      const ko = `${p.ko} ${josa(n.ko, "을", "를")} ${vko}.`;
      const def = ART.def.akk[n.g], ind = ART.ind.akk[n.g];
      const e = `4격(목적어) ${GENKO[n.g]} → ${n.g === "m" ? "<b>den / einen</b> (남성만 바뀌어요)" : n.g === "f" ? "<b>die / eine</b> (그대로)" : "<b>das / ein</b> (그대로)"}`;
      items.push(choice(sent(`${p.de} ${form} ___ ${n.de}.`), ko.replace(josa(n.ko, "을", "를"), "그 " + josa(n.ko, "을", "를")), def, ["der", "die", "das", "den", "dem"], e));
      items.push(i % 2 ? write(sent(`${p.de} ${form} ___ ${n.de}.`) + " (ein-)", ko, ind, e) : choice(sent(`${p.de} ${form} ___ ${n.de}.`) + " (ein-)", ko, ind, ALL_IND, e));
    });
    add("akkusativ", take(items, 160));
  }

  /* ===== negation ===== */
  {
    const items = [];
    N_ALL.forEach((n, i) => {
      const k = { m: "keinen", f: "keine", n: "kein" }[n.g];
      items.push(choice(BIG.has(n.de) ? `Hier gibt es ___ ${n.de}.` : `Ich habe ___ ${n.de}.`, `${BIG.has(n.de) ? "여기에는" : "나는"} ${josa(n.ko, "이", "가")} 없다.`, k, ["nicht", "kein", "keine", "keinen"], `관사 없는/ein 명사 부정은 <b>kein</b>. 4격 ${GENKO[n.g]} → <b>${k}</b>`));
    });
    const NICHT = [["Der Film ist ___ gut.", "그 영화는 좋지 않다."], ["Ich komme heute ___.", "나 오늘 안 와."], ["Das Wetter ist ___ schön.", "날씨가 좋지 않다."], ["Er schläft ___.", "그는 자고 있지 않다."], ["Wir arbeiten am Sonntag ___.", "우리는 일요일에 일하지 않는다."], ["Das ist ___ mein Handy.", "그건 내 휴대폰이 아니다."], ["Ich verstehe das ___.", "나는 그걸 이해 못 한다."], ["Sie wohnt ___ in Berlin.", "그녀는 베를린에 살지 않는다."], ["Der Kaffee ist ___ heiß.", "커피가 뜨겁지 않다."], ["Ich mag Fisch ___.", "나는 생선을 안 좋아한다."], ["Die Wohnung ist ___ teuer.", "그 집은 비싸지 않다."], ["Er spielt ___ gern Fußball.", "그는 축구를 즐겨 하지 않는다."], ["Ich kenne den Mann ___.", "나는 그 남자를 모른다."], ["Das Bild gefällt mir ___.", "그 그림이 마음에 안 든다."], ["Wir fahren ___ nach Hamburg.", "우리는 함부르크에 가지 않는다."], ["Das Museum ist heute ___ geöffnet.", "박물관은 오늘 열지 않는다."], ["Ich bin ___ müde.", "나는 피곤하지 않다."], ["Der Bus kommt ___ pünktlich.", "버스가 제시간에 오지 않는다."], ["Du hast ___ recht.", "네 말이 맞지 않아."], ["Ich finde die Idee ___ schlecht.", "그 아이디어가 나쁘다고 생각하지 않는다."], ["Sie kocht ___ gern.", "그녀는 요리를 즐기지 않는다."], ["Das Restaurant ist ___ weit.", "그 식당은 멀지 않다."], ["Ich habe das Buch ___ gelesen.", "나는 그 책을 읽지 않았다."], ["Er kommt ___ aus Österreich.", "그는 오스트리아 출신이 아니다."], ["Die Ausstellung ist ___ langweilig.", "그 전시는 지루하지 않다."], ["Ich trinke ___ viel Kaffee.", "나는 커피를 많이 마시지 않는다."], ["Wir gehen heute ___ aus.", "우리 오늘 외출 안 해."], ["Das Zimmer ist ___ groß.", "그 방은 크지 않다."], ["Ich warte ___ gern.", "나는 기다리는 걸 안 좋아한다."], ["Der Laptop funktioniert ___.", "노트북이 작동하지 않는다."]];
    NICHT.forEach(([q, ko]) => items.push(choice(q, ko, "nicht", ["kein", "keine", "keinen"], "동사·형용사·정관사/소유관사가 붙은 명사를 부정할 땐 <b>nicht</b>")));
    const KEINQ = [["Ich habe heute ___ Zeit.", "오늘 시간이 없다.", "keine", "f"], ["Er trinkt ___ Alkohol.", "그는 술을 안 마신다.", "keinen", "m"], ["Wir haben ___ Kinder.", "우리는 아이가 없다.", "keine", "p"], ["Das ist ___ Problem.", "그건 문제가 아니다.", "kein", "n"], ["Ich habe ___ Hunger.", "배고프지 않다.", "keinen", "m"], ["Sie hat ___ Geschwister.", "그녀는 형제자매가 없다.", "keine", "p"], ["Hier gibt es ___ Supermarkt.", "여기엔 마트가 없다.", "keinen", "m"], ["Ich esse ___ Fleisch.", "나는 고기를 안 먹는다.", "kein", "n"], ["Das ist ___ gute Idee.", "그건 좋은 생각이 아니다.", "keine", "f"], ["Ich habe ___ Lust.", "하고 싶지 않다.", "keine", "f"]];
    KEINQ.forEach(([q, ko, r, g]) => items.push(choice(q, ko, r, ["nicht", "kein", "keine", "keinen"], `관사 없는 명사 부정 → kein. ${GENKO[g]}${g === "p" ? "" : " 4격"} → <b>${r}</b>`)));
    add("negation", take(items, 150));
  }

  /* ===== possessiv ===== */
  {
    const OWN = [["mein", "나의", "ich"], ["dein", "너의", "du"], ["sein", "그의", "er"], ["ihr", "그녀의", "sie"], ["unser", "우리의", "wir"], ["euer", "너희의", "ihr"], ["Ihr", "당신의", "Sie"]];
    const ending = (stem, g, cas) => {
      const st = stem === "euer" ? (g === "m" && cas === "akk") || g === "f" ? "eur" : "euer" : stem;
      if (g === "f") return st + "e";
      if (g === "m" && cas === "akk") return st + "en";
      return st;
    };
    const items = [];
    N_ALL.filter((n) => !BIG.has(n.de)).forEach((n, i) => {
      const [stem, ko] = OWN[i % OWN.length];
      const r1 = ending(stem, n.g, "nom");
      items.push(choice(`Das ist ___ ${n.de}.`, `이것은 ${ko} ${n.ko}이다.`, r1, [stem, stem + "e", stem + "en", stem + "er"].map((x) => x.replace("eueren", "euren").replace("euere", "eure")), `${stem}- + ${GENKO[n.g]} 1격 → <b>${r1}</b> (ein처럼 변해요)`));
      const [stem2, ko2] = OWN[(i + 3) % OWN.length];
      const r2 = ending(stem2, n.g, "akk");
      const q2 = `Ich suche ___ ${n.de}.`;
      if (i % 2) items.push(write(q2 + ` (${stem2}-)`, `나는 ${ko2} ${josa(n.ko, "을", "를")} 찾는다.`, r2, `4격 ${GENKO[n.g]} → <b>${r2}</b> (남성만 -en)`));
      else items.push(choice(q2, `나는 ${ko2} ${josa(n.ko, "을", "를")} 찾는다.`, r2, [stem2, stem2 + "e", stem2 + "en", stem2 + "em"].map((x) => x.replace("eueren", "euren").replace("euere", "eure").replace("euerem", "eurem")), `4격 ${GENKO[n.g]} → <b>${r2}</b> (남성만 -en)`));
    });
    add("possessiv", take(items, 160));
  }

  /* ===== modal ===== */
  {
    const M = {
      können: [["kann", "kannst", "kann", "können", "könnt", "können"], (ph) => ph.adn + " 수 있다"],
      müssen: [["muss", "musst", "muss", "müssen", "müsst", "müssen"], (ph) => ph.hae + "야 한다"],
      wollen: [["will", "willst", "will", "wollen", "wollt", "wollen"], (ph) => ph.go + " 싶어 한다"],
      dürfen: [["darf", "darfst", "darf", "dürfen", "dürft", "dürfen"], (ph) => ph.hae + "도 된다"],
      sollen: [["soll", "sollst", "soll", "sollen", "sollt", "sollen"], (ph) => ph.hae + "야 한다(라고 한다)"],
      möchten: [["möchte", "möchtest", "möchte", "möchten", "möchtet", "möchten"], (ph) => ph.go + " 싶다"],
    };
    const items = [];
    const mk = Object.keys(M);
    persons.forEach((p, i) => PHR.forEach((ph, j) => {
      const m = mk[(i + j) % mk.length];
      const [f, kof] = M[m];
      const right = f[p.k];
      const ko = `${p.ko} ${/^(나|우리)는/.test(p.ko) ? kof(ph).replace("싶어 한다", "싶다") : kof(ph)}.`;
      if ((i * 7 + j) % 3 === 0) {
        const s = sent(`${p.de} ${right} ${ph.de} ${ph.v}.`);
        const w1 = sent(`${p.de} ${right} ${ph.v} ${ph.de}.`), w2 = sent(`${p.de} ${present(ph.v)[p.k]} ${ph.de} ${m}.`), w3 = sent(`${p.de} ${ph.de} ${right} ${ph.v}.`);
        items.push(Object.assign(choice(`(${m}) ${ko}`, "알맞은 어순을 골라요", s, [w1, w2, w3], `화법조동사는 2번째 자리, 본동사 <b>원형은 문장 끝</b>: ${s}`), { say: s }));
      } else if ((i + j) % 2) items.push(write(sent(`${p.de} ___ ${ph.de} ${ph.v}. (${m})`), ko, right, `${m}: ${f.join(", ")}`));
      else items.push(choice(sent(`${p.de} ___ ${ph.de} ${ph.v}. (${m})`), ko, right, f.filter((x) => x !== right).concat([m]), `${m}: ich ${f[0]}, du ${f[1]}, er ${f[2]}, wir ${f[3]}, ihr ${f[4]}, sie ${f[5]}`));
    }));
    add("modal", take(items, 160));
  }

  /* ===== imperativ ===== */
  {
    const IMP = { machen: "mach", kochen: "koch", spielen: "spiel", lernen: "lern", arbeiten: "arbeite", kaufen: "kauf", hören: "hör", trinken: "trink", essen: "iss", lesen: "lies", sehen: "sieh", schreiben: "schreib", fahren: "fahr", gehen: "geh", schlafen: "schlaf", malen: "mal", treffen: "triff", sprechen: "sprich", besuchen: "besuch", warten: "warte", nehmen: "nimm", putzen: "putz", bezahlen: "bezahl", waschen: "wasch", bleiben: "bleib", zeichnen: "zeichne", helfen: "hilf", tragen: "trag", singen: "sing", finden: "finde", fotografieren: "fotografier" };
    const items = [];
    PHR.forEach((ph, j) => {
      const du = IMP[ph.v];
      if (!du) return;
      const ihr = present(ph.v)[4];
      // "읽고" → "읽으세요", "열고" → "여세요", "듣고" → "들으세요"
      const seyo = (go) => { const s = go.replace(/고$/, ""), h = s.slice(-1), b = (h.charCodeAt(0) - 0xac00) % 28; if (h === "듣") return s.slice(0, -1) + "들으세요"; if (h === "있") return s.slice(0, -1) + "계세요"; if (h === "먹") return s.slice(0, -1) + "드세요"; if (h === "자") return s.slice(0, -1) + "주무세요"; if (h === "돕") return s.slice(0, -1) + "도와주세요"; return b === 8 ? s.slice(0, -1) + String.fromCharCode(h.charCodeAt(0) - 8) + "세요" : s + (b ? "으세요" : "세요"); };
      const forms = { du: cap(du), ihr: cap(ihr), Sie: cap(ph.v) + " Sie" };
      Object.entries(forms).forEach(([who, f], k) => {
        const q = `___ ${ph.de}! (${ph.v}, ${who})`;
        const ko = `${who === "Sie" ? "(존댓말) " : who === "ihr" ? "(너희) " : "(너) "}${who === "Sie" ? seyo(ph.go) : ph.hae}!`;
        const ei = ["essen", "lesen", "sehen", "treffen", "sprechen", "nehmen", "helfen"].includes(ph.v);
        const e = `du: <b>${cap(du)}</b>! · ihr: <b>${cap(ihr)}</b>! · Sie: <b>${cap(ph.v)} Sie</b>!${ei ? " (e→i 동사는 du 명령형도 i로 바뀌어요)" : ""}`;
        const opts = [forms.du, forms.ihr, forms.Sie, cap(present(ph.v)[1])];
        if ((j + k) % 3 === 2 && who !== "Sie") items.push(write(q, ko, who === "du" && !ei && !/e$/.test(f) ? [f, f + "e"] : [f], e));
        else items.push(choice(q, ko, f, opts, e));
      });
    });
    [["Sei", "du", "___ bitte ruhig! (sein, du)", "(너) 조용히 해!"], ["Seid", "ihr", "___ pünktlich! (sein, ihr)", "(너희) 시간 지켜!"], ["Seien Sie", "Sie", "___ bitte vorsichtig! (sein, Sie)", "조심하세요!"], ["Sei", "du", "___ nicht traurig! (sein, du)", "(너) 슬퍼하지 마!"]]
      .forEach(([r, , q, ko]) => items.push(choice(q, ko, r, ["Sei", "Seid", "Seien Sie", "Bist"], "sein 명령형: <b>Sei! / Seid! / Seien Sie!</b>")));
    add("imperativ", take(items, 150));
  }

  /* ===== zeit ===== */
  {
    const H = ["zwölf", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
    const hw = (h) => H[((h % 12) + 12) % 12 || 12] || "zwölf";
    const say = (h, m) => {
      const n = hw(h), n1 = hw(h + 1);
      return { 0: `${h % 12 === 1 ? "ein" : n} Uhr`, 5: `fünf nach ${n}`, 10: `zehn nach ${n}`, 15: `Viertel nach ${n}`, 20: `zwanzig nach ${n}`, 25: `fünf vor halb ${n1}`, 30: `halb ${n1}`, 35: `fünf nach halb ${n1}`, 40: `zwanzig vor ${n1}`, 45: `Viertel vor ${n1}`, 50: `zehn vor ${n1}`, 55: `fünf vor ${n1}` }[m];
    };
    const items = [];
    for (let h = 1; h <= 12; h++) for (const m of [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]) {
      const r = say(h, m);
      const wrongs = [say(h - 1, m), say(h + 1, m), say(h, (m + 30) % 60), say(h, (m + 15) % 60)];
      const t = `${h}:${String(m).padStart(2, "0")}`;
      items.push(choice(`Wie spät ist es? — ${t}`, "몇 시예요?", r, wrongs, `${t} → <b>${r}</b>${m === 30 || m === 25 || m === 35 ? " (halb는 '다음 시까지 반'이에요: 2:30 = halb drei)" : ""}`));
    }
    const ORD = [["1.", "ersten"], ["2.", "zweiten"], ["3.", "dritten"], ["4.", "vierten"], ["5.", "fünften"], ["7.", "siebten"], ["8.", "achten"], ["10.", "zehnten"], ["12.", "zwölften"], ["15.", "fünfzehnten"], ["20.", "zwanzigsten"], ["21.", "einundzwanzigsten"], ["30.", "dreißigsten"], ["31.", "einunddreißigsten"]];
    const MON = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
    ORD.forEach(([d, w], i) => {
      const mi = (i * 5) % 12, mon = MON[mi];
      items.push(choice(`Ich habe am ___ ${mon} Geburtstag. (${d})`, `내 생일은 ${mi + 1}월 ${parseInt(d)}일이다.`, w, [w.replace(/en$/, "e"), w.replace(/n$/, "s"), w.replace(/en$/, "er")], `am + 서수 + <b>-en</b>: am ${w} ${mon} (1~19는 -ten, 20부터 -sten)`));
    });
    add("zeit", take(items, 170));
  }

  /* ===== trennbar ===== */
  {
    const T = [["auf", "stehen", "um sieben Uhr", "7시에 일어난다", {}], ["an", "rufen", "meine Mutter", "엄마에게 전화한다", {}], ["ein", "kaufen", "im Supermarkt", "마트에서 장을 본다", {}], ["fern", "sehen", "am Abend", "저녁에 TV를 본다", { du: "siehst", er: "sieht" }], ["mit", "kommen", "heute", "오늘 같이 간다", {}], ["auf", "räumen", "das Zimmer", "방을 치운다", {}], ["an", "kommen", "um acht Uhr", "8시에 도착한다", {}], ["ab", "fahren", "um neun Uhr", "9시에 출발한다", { du: "fährst", er: "fährt" }], ["ein", "laden", "meine Freunde", "친구들을 초대한다", { du: "lädst", er: "lädt", ihr: "ladet" }], ["zu", "machen", "die Tür", "문을 닫는다", {}], ["auf", "machen", "das Fenster", "창문을 연다", {}], ["an", "fangen", "morgen", "내일 시작한다", { du: "fängst", er: "fängt" }], ["ab", "holen", "die Kinder", "아이들을 데리러 간다", {}], ["an", "ziehen", "eine Jacke", "재킷을 입는다", {}], ["aus", "gehen", "am Freitag", "금요일에 외출한다", {}], ["zurück", "kommen", "bald", "곧 돌아온다", {}], ["aus", "steigen", "hier", "여기서 내린다", {}], ["um", "steigen", "in Köln", "쾰른에서 갈아탄다", {}], ["an", "machen", "das Licht", "불을 켠다", {}], ["aus", "machen", "den Fernseher", "TV를 끈다", {}], ["mit", "bringen", "einen Kuchen", "케이크를 가져온다", {}], ["auf", "wachen", "sehr früh", "아주 일찍 깬다", {}], ["ein", "schlafen", "schnell", "빨리 잠든다", { du: "schläfst", er: "schläft" }], ["vor", "lesen", "eine Geschichte", "이야기를 읽어 준다", { du: "liest", er: "liest" }]];
    const items = [];
    persons.forEach((p, i) => T.forEach(([pre, base, comp, ko, ov], j) => {
      const f = present(base).slice();
      if (ov.du) f[1] = ov.du; if (ov.er) f[2] = ov.er; if (ov.ihr) f[4] = ov.ihr;
      const conj = f[p.k], inf = pre + base;
      const right = `${conj} / ${pre}`;
      const q = sent(`${p.de} ___ ${comp} ___. (${inf})`);
      const e = `분리동사: 동사는 2번째 자리, 앞부분 <b>${pre}</b>는 문장 끝 → ${sent(p.de)} <b>${conj}</b> ${comp} <b>${pre}</b>.`;
      items.push(choice(q, `${p.ko} ${ko}.`, right, [`${pre}${conj} / –`, `${pre} / ${conj}`, `${conj} / ${pre === "an" ? "aus" : "an"}`], e));
    }));
    add("trennbar", take(items, 160));
  }

  /* ===== dativ ===== */
  {
    const FR = [["Ich gebe ___ {N} das Buch.", "나는 {K}에게 책을 준다."], ["Er schenkt ___ {N} Blumen.", "그는 {K}에게 꽃을 선물한다."], ["Wir zeigen ___ {N} die Fotos.", "우리는 {K}에게 사진을 보여 준다."], ["Ich helfe ___ {N}.", "나는 {K}{을} 돕는다."], ["Du dankst ___ {N}.", "너는 {K}에게 감사한다."], ["Das Auto gehört ___ {N}.", "그 차는 {K}의 것이다."], ["Sie antwortet ___ {N}.", "그녀는 {K}에게 대답한다."], ["Ich schreibe ___ {N} eine E-Mail.", "나는 {K}에게 이메일을 쓴다."], ["Ich wohne bei ___ {N}.", "나는 {K} 집에 산다."], ["Ich spreche mit ___ {N}.", "나는 {K}와(과) 이야기한다."], ["Das Bild gefällt ___ {N}.", "{K}{은} 그 그림이 마음에 든다."], ["Er bringt ___ {N} einen Kaffee.", "그는 {K}에게 커피를 가져다준다."]];
    const items = [];
    PEOPLE.forEach((n, i) => FR.forEach(([de, ko], j) => {
      if ((i + j) % 2) return;
      const r = ART.def.dat[n.g];
      const kk = ko.replace("{K}{을}", josa(n.ko, "을", "를")).replace("{K}{은}", josa(n.ko, "은", "는")).replace("{K}", n.ko);
      const q = de.replace("{N}", n.de);
      const e = `${de.includes("bei") || de.includes("mit") ? "mit·bei 등은 항상 3격" : "3격(~에게)"} ${GENKO[n.g]} → <b>${r}</b> ${n.de} (남·중성 dem, 여성 der)`;
      if ((i + j) % 4 === 0) items.push(write(q, kk, r, e));
      else items.push(choice(q, kk, r, ["der", "die", "den", "dem", "das"], e));
    }));
    const PLACES = N.filter((n) => ["Bus", "Zug", "Auto", "Fahrrad", "Wagen"].includes(n.de));
    PLACES.forEach((n) => items.push(choice(`Ich fahre mit ___ ${n.de}.`, `나는 ${n.ko}${josa(n.ko, "을", "를").slice(-1)} 타고 간다.`, ART.def.dat[n.g], ["der", "den", "dem", "das"], `mit + 3격 → <b>${ART.def.dat[n.g]}</b> ${n.de}`)));
    N.filter((n) => ["Kino", "Museum", "Café", "Hotel", "Park", "Garten", "Küche", "Schule", "Restaurant", "Atelier", "Kirche"].includes(n.de)).forEach((n) =>
      items.push(choice(`Sie kommt gerade aus ___ ${n.de}.`, `그녀는 방금 ${n.ko}에서 나온다.`, ART.def.dat[n.g], ["der", "den", "dem", "das", "die"], `aus + 3격 → <b>${ART.def.dat[n.g]}</b> ${n.de}`)));
    add("dativ", take(items, 160));
  }

  /* ===== wechsel ===== */
  {
    const PK = { in: "안", auf: "위", unter: "아래", neben: "옆", hinter: "뒤", vor: "앞", an: "", über: "위쪽" };
    const contract = (p, art) => (p === "in" && art === "dem" ? "im" : p === "in" && art === "das" ? "ins" : p === "an" && art === "dem" ? "am" : p === "an" && art === "das" ? "ans" : `${p} ${art}`);
    const PL = [["in", ["Schrank", "Kühlschrank", "Küche", "Zimmer", "Garten", "Park", "Tasche", "Rucksack"]], ["auf", ["Tisch", "Stuhl", "Bett", "Sofa", "Regal", "Bank"]], ["unter", ["Tisch", "Stuhl", "Bett", "Sofa", "Bank"]], ["neben", ["Tisch", "Schrank", "Tür", "Fenster", "Lampe", "Regal", "Sofa"]], ["hinter", ["Tür", "Schrank", "Sofa", "Haus", "Vase"]], ["vor", ["Tür", "Fenster", "Haus", "Museum", "Kino"]], ["an", ["Wand", "Tür", "Fenster"]], ["über", ["Tisch", "Sofa", "Bett"]]];
    const WO = [["Die Katze liegt {P}.", "고양이가 {K} 누워 있다.", "dat"], ["Das Buch ist {P}.", "책은 {K} 있다.", "dat"], ["Meine Brille liegt {P}.", "내 안경은 {K} 놓여 있다.", "dat"], ["Wir warten {P}.", "우리는 {K}서 기다린다.", "dat"]];
    const WOHIN = [["Ich lege das Buch {P}.", "나는 책을 {K} 놓는다.", "akk"], ["Die Katze springt {P}.", "고양이가 {K} 뛰어오른다(들어간다).", "akk"], ["Er stellt die Vase {P}.", "그는 꽃병을 {K} 세워 둔다.", "akk"], ["Ich hänge das Bild {P}.", "나는 그림을 {K} 건다.", "akk"]];
    const items = [];
    PL.forEach(([p, list]) => list.forEach((nm, i) => {
      const n = N.find((x) => x.de === nm);
      if (!n) return;
      const kplace = p === "an" ? `${n.ko}에` : `${n.ko} ${PK[p]}에`;
      [...WO, ...WOHIN].forEach(([de, ko, cas], j) => {
        if (de.includes("hänge") && !["an", "über", "neben"].includes(p)) return;
        if (de.includes("springt") && !["in", "auf", "unter", "hinter"].includes(p)) return;
        const r = contract(p, ART.def[cas][n.g]);
        const other = contract(p, ART.def[cas === "dat" ? "akk" : "dat"][n.g]);
        const wr = [other, contract(p, ART.def[cas][n.g === "f" ? "m" : "f"]), contract(p, "der") === r ? contract(p, "den") : contract(p, "der")];
        const e = `${cas === "dat" ? "Wo?(어디에 있다) → 3격" : "Wohin?(어디로 옮긴다) → 4격"} → <b>${r} ${n.de}</b>`;
        items.push(choice(de.replace("{P}", `___ ${n.de}`), ko.replace("{K}", kplace).replace(/(안|아래|뒤|위)에 뛰어오른다\(들어간다\)/, (m, w) => w + (w === "안" ? "으로 " : "로 ") + (w === "위" ? "뛰어오른다" : w === "뒤" ? "뛰어간다" : "뛰어 들어간다")), r, wr, e));
      });
    }));
    add("wechsel", take(items, 160));
  }

  /* ===== perfekt ===== */
  {
    const items = [];
    persons.forEach((p, i) => PHR.forEach((ph, j) => {
      const v = V[ph.v]; if (!v || !v.pc) return;
      const a = aux(ph.v), af = V[a].forms[p.k], bad = V[a === "sein" ? "haben" : "sein"].forms[p.k];
      const right = `${af} / ${v.pc}`;
      const q = sent(`${p.de} ___ ${ph.de} ___. (${ph.v})`);
      const wrongPc = !/^ge/.test(v.pc) ? "ge" + v.pc : /t$/.test(v.pc) ? v.pc.replace(/t$/, "en") : v.pc.replace(/en$/, "t");
      const e = `${ph.v} → <b>${a === "sein" ? "sein" : "haben"} + ${v.pc}</b>${a === "sein" ? " (이동·상태 변화 동사는 sein)" : ""}`;
      if ((i + j) % 3 === 0) items.push(write(sent(`${p.de} ${af} ${ph.de} ___. (${ph.v})`), `${p.ko} ${ph.past}.`, v.pc, e));
      else items.push(choice(q, `${p.ko} ${ph.past}.`, right, [`${bad} / ${v.pc}`, `${af} / ${wrongPc}`, `${af} / ${present(ph.v)[p.k]}`], e));
    }));
    add("perfekt", take(items, 170));
  }

  /* ===== praet-basic ===== */
  {
    const F = { sein: V.sein.ptf, haben: V.haben.ptf, können: ["konnte", "konntest", "konnte", "konnten", "konntet", "konnten"], müssen: ["musste", "musstest", "musste", "mussten", "musstet", "mussten"], wollen: ["wollte", "wolltest", "wollte", "wollten", "wolltet", "wollten"], dürfen: ["durfte", "durftest", "durfte", "durften", "durftet", "durften"] };
    const S = [["sein", "gestern krank", "어제 아팠다"], ["sein", "letzte Woche in Wien", "지난주에 빈에 있었다"], ["sein", "sehr müde", "아주 피곤했다"], ["sein", "als Kind sehr schüchtern", "어릴 때 아주 수줍었다"], ["haben", "keine Zeit", "시간이 없었다"], ["haben", "Hunger", "배가 고팠다"], ["haben", "gestern Geburtstag", "어제 생일이었다"], ["haben", "einen Hund", "개를 키웠다"], ["können", "nicht kommen", "올 수 없었다"], ["können", "gut schwimmen", "수영을 잘할 수 있었다"], ["müssen", "lange warten", "오래 기다려야 했다"], ["müssen", "früh aufstehen", "일찍 일어나야 했다"], ["wollen", "Malerin werden", "화가가 되고 싶었다"], ["wollen", "ins Kino gehen", "영화관에 가고 싶었다"], ["dürfen", "nicht fernsehen", "TV를 보면 안 됐다"], ["dürfen", "lange aufbleiben", "늦게까지 깨어 있어도 됐다"]];
    const items = [];
    persons.forEach((p, i) => S.forEach(([v, de, ko], j) => {
      const f = F[v], r = f[p.k];
      const q = sent(`${p.de} ___ ${de}. (${v})`);
      const e = `${v} 과거: ${f.join(", ")}`;
      if ((i + j) % 3 === 0) items.push(write(q, `${p.ko} ${ko}.`, r, e));
      else items.push(choice(q, `${p.ko} ${ko}.`, r, f.filter((x) => x !== r), e));
    }));
    add("praet-basic", take(items, 150));
  }

  /* ===== komparativ ===== */
  {
    const A = [["groß", "größer", "größten", "크다"], ["klein", "kleiner", "kleinsten", "작다"], ["alt", "älter", "ältesten", "오래됐다"], ["jung", "jünger", "jüngsten", "젊다"], ["gut", "besser", "besten", "좋다"], ["teuer", "teurer", "teuersten", "비싸다"], ["billig", "billiger", "billigsten", "싸다"], ["hoch", "höher", "höchsten", "높다"], ["schnell", "schneller", "schnellsten", "빠르다"], ["langsam", "langsamer", "langsamsten", "느리다"], ["warm", "wärmer", "wärmsten", "따뜻하다"], ["kalt", "kälter", "kältesten", "춥다"], ["lang", "länger", "längsten", "길다"], ["kurz", "kürzer", "kürzesten", "짧다"], ["stark", "stärker", "stärksten", "강하다"], ["schön", "schöner", "schönsten", "아름답다"], ["nah", "näher", "nächsten", "가깝다"], ["interessant", "interessanter", "interessantesten", "흥미롭다"], ["schwer", "schwerer", "schwersten", "무겁다"], ["leicht", "leichter", "leichtesten", "쉽다"], ["laut", "lauter", "lautesten", "시끄럽다"], ["dunkel", "dunkler", "dunkelsten", "어둡다"], ["hell", "heller", "hellsten", "밝다"], ["gesund", "gesünder", "gesündesten", "건강하다"], ["klug", "klüger", "klügsten", "똑똑하다"], ["voll", "voller", "vollsten", "가득하다"], ["weit", "weiter", "weitesten", "멀다"]];
    const PAIRS = [["Berlin", "Bonn", "베를린", "본"], ["mein Bruder", "ich", "내 형제", "나"], ["der Zug", "der Bus", "기차", "버스"], ["Tee", "Kaffee", "차", "커피"], ["dieses Bild", "das andere", "이 그림", "다른 것"], ["der Sommer", "der Frühling", "여름", "봄"], ["meine Wohnung", "deine", "내 집", "네 집"], ["Deutsch", "Englisch", "독일어", "영어"]];
    const items = [];
    // 사람에게 쓰는 형용사는 주어를 사람으로, 나머지도 말이 되는 짝으로
    const NAT = { groß: ["Mein Zimmer", "deins", "내 방이 네 방보다"], klein: ["Seine Wohnung", "unsere", "그의 집이 우리 집보다"], alt: ["Die Kirche", "das Rathaus", "교회가 시청보다"], jung: ["Meine Schwester", "ich", "내 여동생이 나보다"], gut: ["Dieser Kaffee", "der andere", "이 커피가 다른 것보다"], teuer: ["Die Tasche", "der Mantel", "가방이 코트보다"], billig: ["Der Bus", "der Zug", "버스가 기차보다"], hoch: ["Der Turm", "das Haus", "탑이 집보다"], schnell: ["Das Fahrrad", "der Bus", "자전거가 버스보다"], langsam: ["Mein altes Handy", "das neue", "내 예전 휴대폰이 새것보다"], warm: ["Der Pullover", "die Jacke", "스웨터가 재킷보다"], kalt: ["Der Januar", "der März", "1월이 3월보다"], lang: ["Der zweite Film", "der erste", "두 번째 영화가 첫 번째보다"], kurz: ["Dieser Weg", "der andere", "이 길이 다른 길보다"], stark: ["Mein Bruder", "ich", "내 남동생이 나보다"], schön: ["Dieses Bild", "das alte", "이 그림이 예전 것보다"], nah: ["Der Bahnhof", "der Flughafen", "기차역이 공항보다"], interessant: ["Das Buch", "der Film", "책이 영화보다"], schwer: ["Mein Koffer", "deiner", "내 여행 가방이 네 것보다"], leicht: ["Die zweite Aufgabe", "die erste", "두 번째 문제가 첫 번째보다"], laut: ["Die Straße", "der Park", "길거리가 공원보다"], dunkel: ["Der Flur", "die Küche", "복도가 부엌보다"], hell: ["Das neue Atelier", "das alte", "새 작업실이 예전 작업실보다"], gesund: ["Gemüse", "Schokolade", "채소가 초콜릿보다"], klug: ["Unsere Katze", "der Hund", "우리 고양이가 개보다"], voll: ["Das Café", "das Restaurant", "카페가 식당보다"], weit: ["Der Weg nach Wien", "der Weg nach Graz", "빈으로 가는 길이 그라츠로 가는 길보다"] };
    A.forEach(([b, c, s, ko], i) => {
      const man = /^(jung|klug|gesund|stark)$/.test(b), n = NAT[b];
      const wrong = [b + "er", "mehr " + b, c + "e", "am " + s].filter((w) => w !== c);
      items.push(choice(man ? `Er ist ___ als sie. (${b})` : `Das hier ist ___ als das da. (${b})`, `${man ? "그가 그녀보다" : "이것이 저것보다"} 더 ${ko}.`, c, wrong, `비교급: ${b} → <b>${c}</b> + als`));
      items.push(write(`${n[0]} ist ___ als ${n[1]}. (${b})`, `${n[2]} 더 ${ko}.`, c, `비교급: ${b} → <b>${c}</b>`));
      items.push(choice(man ? `Von allen ist er am ___. (${b})` : `Von allen ist dieses am ___. (${b})`, man ? `모두 중에 그가 가장 ${ko}.` : `모든 것 중에 이것이 가장 ${ko.replace("춥다", "차갑다")}.`, s, [c, s.replace(/n$/, ""), "best" + s.slice(-2), b + "sten"].filter((w) => w !== s), `최상급: am <b>${s}</b>`));
      items.push(choice(man ? `Er ist so ___ wie sie. (${b})` : `Das hier ist so ___ wie das da. (${b})`, `${man ? "그는 그녀만큼" : "이것은 저것만큼"} ${ko}.`, b, [c, s, "am " + s], `so … wie (~만큼) 사이엔 <b>원급</b>: so ${b} wie`));
    });
    [["gern", "lieber", "am liebsten"], ["viel", "mehr", "am meisten"]].forEach(([b, c, s]) => {
      items.push(choice(`Ich trinke ___ Tee als Kaffee. (${b})`, `나는 커피보다 차를 더 ${b === "gern" ? "좋아한다" : "많이 마신다"}.`, c, [b + "er", "mehr gern", s], `${b} → <b>${c}</b> → ${s} (불규칙)`));
    });
    add("komparativ", take(items, 140));
  }

  /* ===== futur ===== */
  {
    const W = ["werde", "wirst", "wird", "werden", "werdet", "werden"];
    const items = [];
    persons.forEach((p, i) => PHR.forEach((ph, j) => {
      const r = W[p.k];
      const timed = /Tag|Wochenende|Abend|heute|morgen/.test(ph.de);
      const mo = timed ? "" : "morgen ";
      const ko = `${p.ko} ${timed ? "" : "내일 "}${ph.adn} 것이다.`;
      if ((i + j) % 3 === 0) items.push(write(sent(`${p.de} ___ ${mo}${ph.de} ${ph.v}.`), ko, r, `werden: ${W.join(", ")} + 원형은 문장 끝`));
      else if ((i + j) % 3 === 1) items.push(choice(sent(`${p.de} ___ ${mo}${ph.de} ${ph.v}.`), ko, r, W.filter((x) => x !== r).concat(["wurde"]), `werden 현재형 + 동사 원형 → 미래`));
      else {
        const s = sent(`${p.de} ${r} ${mo}${ph.de} ${ph.v}.`);
        items.push(Object.assign(choice(`(werden, ${ph.v}) ${ko}`, "알맞은 문장을 골라요", s, [sent(`${p.de} ${r} ${mo}${ph.v} ${ph.de}.`), sent(`${p.de} ${r} ${ph.v} ${mo}${ph.de}.`), sent(`${p.de} ${present(ph.v)[p.k]} ${mo}${ph.de} werden.`)], `werden은 2번째 자리, 동사 원형은 끝: ${s}`), { say: s }));
      }
    }));
    add("futur", take(items, 150));
  }
})();
