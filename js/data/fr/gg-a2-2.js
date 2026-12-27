/* 프랑스어 문법 문제 은행 — A2 추가 (가벼운학습지 A2 19·24~34주차 범위) */
(function () {
  const G = window.GG;
  const { add, choice, write, take, cap, others, josa, uniq, P, sv, vowel, present, pp, auxOf, agree, imparfait, futur, conditionnel, IRR, PHR, N } = G;
  const pre = (p, form) => (p.fr === "je" && vowel(form) ? "j'" : p.fr + " ");
  // 한국어 활용 도우미
  const batch = (ch) => (ch.charCodeAt(0) - 0xac00) % 28; // 받침 번호 (0 = 없음, 8 = ㄹ, 20 = ㅆ)
  const STEM_FIX = { habiter: "파리에 살", vendre: "그림을 팔", "écouter": "음악을 듣" };
  const stem = (v, k) => {
    if (STEM_FIX[v]) return STEM_FIX[v];
    if (/는다$/.test(k)) return k.slice(0, -2);
    const c = k.charCodeAt(k.length - 2);
    if (c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 === 4) return k.slice(0, -2) + String.fromCharCode(c - 4);
    return k.replace(/다$/, "");
  };
  const aeo = (k2) => { const c = k2.charCodeAt(k2.length - 2); return (c - 0xac00) % 28 === 20 ? k2.slice(0, -2) + String.fromCharCode(c - 20) : k2.replace(/다$/, ""); };
  const KOSUBJ = { "나는": "내가", "나(여)는": "내가", "너는": "네가", "그는": "그가", "그녀는": "그녀가", "우리는": "우리가", "너희는": "너희가", "그들은": "그들이", "그녀들은": "그녀들이" };
  const STATE = new Set(["aimer", "habiter"]);

  /* ===== 소유대명사 · lequel (19주차) ===== */
  {
    const POS = [["mien", "mienne", "miens", "miennes", "내"], ["tien", "tienne", "tiens", "tiennes", "네"], ["sien", "sienne", "siens", "siennes", "그(그녀)의"], ["nôtre", "nôtre", "nôtres", "nôtres", "우리"], ["vôtre", "vôtre", "vôtres", "vôtres", "당신의"], ["leur", "leur", "leurs", "leurs", "그들의"]];
    const form = (o, n, pl) => { const i = (n.g === "f" ? 1 : 0) + (pl ? 2 : 0); const w = o[i]; return (pl ? "les " : n.g === "f" ? "la " : "le ") + w; };
    const items = [];
    const NN = N.filter((n) => !["heure", "idée", "homme", "ville", "rue", "gare", "église", "île", "quartier", "musée", "hôtel"].includes(n.fr));
    const monma = (n) => (n.g === "f" && !n.v ? "ma" : "mon");
    NN.forEach((n, i) => {
      const o = POS[1 + (i % 5)], pl = i % 3 === 2, own = o[4].replace(/의$/, "");
      const right = form(o, n, pl);
      const wr = uniq([form(o, n, !pl), form(o, { g: n.g === "f" ? "m" : "f" }, pl), form(POS[(i + 3) % 6], n, pl)]).filter((x) => x !== right);
      const kn = pl ? n.ko + "들" : n.ko;
      items.push(choice(pl ? `Ce ne sont pas mes ${n.pl}, c'est ___.`.replace("c'est ___", "ce sont ___") : `Ce n'est pas ${monma(n)} ${n.fr}, c'est ___.`, `이건 내 ${josa(kn, "이", "가")} 아니라 ${own} 거야.`, right, wr, `소유대명사 = le/la/les + mien… , <b>${n.fr}</b>(${n.g === "f" ? "여성" : "남성"}${pl ? " 복수" : ""})에 맞춰요 → <b>${right}</b>`));
      if (i % 2 === 0) items.push(write(`— C'est ${n.g === "f" && !n.v ? "ta" : "ton"} ${n.fr} ? — Oui, c'est ___.`, `— 이거 네 ${josa(n.ko, "이야", "야")}? — 응, 내 거야.`, form(POS[0], n, false), `질문의 '네 것'은 대답에서 '내 것' → <b>${form(POS[0], n, false)}</b>`));
      else items.push(choice(`— C'est le ${n.fr === "école" ? "école" : n.fr} de Paul ? — Oui, c'est ___.`.replace("le école", "l'école").replace(/le ([aeiouéèêh])/, "l'$1").replace("C'est le table", "C'est la table"), `— 이거 폴의 ${josa(n.ko, "이야", "야")}? — 응, 그의 거야.`, form(POS[2], n, false), [form(POS[2], { g: n.g === "f" ? "m" : "f" }, false), form(POS[0], n, false), form(POS[5], n, false)], `한 사람(Paul)의 것 → <b>${form(POS[2], n, false)}</b> (son/sa 처럼 소유되는 명사의 성을 따라요)`));
      const lq = n.g === "f" ? "Laquelle" : "Lequel", lqp = n.g === "f" ? "Lesquelles" : "Lesquels", art = n.g === "f" ? "une" : "un";
      if (["livre", "clé", "stylo", "sac", "photo", "cadeau", "fleur", "chaise", "manteau", "chemise", "robe", "tableau", "téléphone"].includes(n.fr)) items.push(choice(`— Passe-moi ${art} ${n.fr}, s'il te plaît. — ___ ?`, `— ${n.ko} 하나 줘. — 어느 거?`, lq, ["Lequel", "Laquelle", "Lesquels", "Lesquelles", "Quel"].filter((x) => x !== lq).slice(0, 3), `'어느 것?' = lequel, ${n.fr}(${n.g === "f" ? "f" : "m"}) → <b>${lq}</b>`));
      if (i % 2 === 1) items.push(choice(`— J'adore ces ${n.pl}. — ___ ?`, `— 이 ${n.ko}들 정말 좋아. — 어느 거?`, lqp, ["Lequel", "Laquelle", "Lesquels", "Lesquelles"].filter((x) => x !== lqp), `복수 → <b>${lqp}</b>`));
    });
    [["Ta maison est grande, mais ___ est plus jolie.", "la mienne", ["le mien", "la mien", "ma"], "네 집은 크지만 내 집이 더 예쁘다.", "maison(f) → <b>la mienne</b>"],
     ["Nos enfants jouent avec ___.", "les leurs", ["les leur", "leurs", "le leur"], "우리 아이들이 그들의 아이들과 논다.", "복수 → <b>les leurs</b>"],
     ["— À qui est ce stylo ? — C'est ___.", "le sien", ["la sienne", "son", "le son"], "— 이 펜 누구 거야? — 그 사람 거야.", "stylo(m) → <b>le sien</b>"],
     ["___ de ces deux robes tu préfères ?", "Laquelle", ["Lequel", "Quelle", "Lesquelles"], "이 두 원피스 중 어느 게 더 좋아?", "robe(f) 하나 → <b>Laquelle</b>"],
     ["___ est ton numéro ?", "Quel", ["Lequel", "Quelle", "Qui"], "네 번호 뭐야?", "명사 앞·être 앞 '무엇' → 의문형용사 <b>quel</b>"],
     ["Votre voiture est rouge, ___ est noire.", "la nôtre", ["le nôtre", "notre", "la notre"], "당신 차는 빨간색이고 우리 차는 검정이다.", "<b>la nôtre</b> (ô 에 악상)"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-poss-pron", take(items, 130));
  }

  /* ===== 명령법 (24주차) ===== */
  {
    const impTu = (v) => {
      if (v === "aller") return "va";
      if (v === "être") return "sois";
      if (v === "avoir") return "aie";
      const f = present(v)[1];
      return /er$/.test(v) || v === "ouvrir" ? f.replace(/s$/, "") : f;
    };
    const SEYO = { "음악을 듣": "음악을 들으", "파리에 살": "파리에 사", "그림을 팔": "그림을 파" };
    const seyo = (st) => { if (SEYO[st]) return SEYO[st] + "세요"; const c = st[st.length - 1]; const b = batch(c); return b === 0 ? st + "세요" : b === 8 ? st.slice(0, -1) + String.fromCharCode(c.charCodeAt(0) - 8) + "세요" : st + "으세요"; };
    const items = [];
    PHR.filter(([v]) => !STATE.has(v) && v !== "venir").forEach(([v, c, k1, k2], i) => {
      const t = impTu(v), no = present(v)[3], vo = present(v)[4], st = stem(v, k1);
      items.push(choice(`___ ${c} !`, `${aeo(k2)}!`, cap(t), uniq([cap(present(v)[1]), cap(v), cap(vo)]).filter((x) => x !== cap(t)).slice(0, 3), /er$/.test(v) ? `-er 동사의 tu 명령형은 <b>s를 빼요</b>: tu ${present(v)[1]} → <b>${t}</b>` : `tu 명령형 = 현재형에서 주어만 빼요 → <b>${t}</b>`));
      if (i % 2 === 0) items.push(choice(`___ ${c} !`, `${st}자!`, cap(no), [cap(vo), cap(t), cap(v)].filter((x) => x !== cap(no)), `'~하자' → nous 명령형 <b>${no}</b>`));
      else items.push(write(`___ ${c}, s'il vous plaît. (${v})`, `${seyo(st)}.`, [cap(vo), vo], `vous 명령형 → <b>${vo}</b>`));
      const negC = c.replace(/^(du|de la|des|un|une) /, "de ").replace(/^de l'/, "d'");
      const ne = (w) => (vowel(w) ? "N'" : "Ne ") + w;
      items.push(choice(`___ pas ${negC} !`, `${st}지 마!`, ne(t), [present(v)[1], v, vo].filter((x) => x !== t).map(ne), `부정 명령: <b>${ne(t)}</b> + pas${negC !== c ? " (부정문에서 " + c.split(" ")[0] + " → de)" : ""}`));
    });
    [["Donne-___ !", "le-moi", ["moi-le", "me-le", "le-me"], "그거 나한테 줘!", "긍정 명령: 동사-<b>le-moi</b> (me → moi)"],
     ["Ne ___ donne pas !", "me le", ["le me", "moi le", "le-moi"], "그거 나한테 주지 마!", "부정 명령: Ne + <b>me le</b> + 동사 + pas"],
     ["Lève-___ !", "toi", ["te", "tu", "vous"], "일어나!", "대명동사 긍정 명령 → 동사-<b>toi</b>"],
     ["Ne ___ inquiète pas.", "t'", ["toi", "te", "tu"], "걱정하지 마.", "부정 명령 → ne <b>t'</b>inquiète pas"],
     ["Asseyez-___, s'il vous plaît.", "vous", ["toi", "nous", "se"], "앉으세요.", "vous → <b>-vous</b>"],
     ["Achète-___ !", "les", ["leur", "lui", "en"], "그것들 사!", "목적어 대명사는 동사 뒤에 하이픈 → <b>-les</b>"],
     ["Va___ !", "s-y", ["-y", "s-en", "-en"], "거기 가!", "va 뒤에 y 가 오면 소리 때문에 s 를 붙여요: <b>Vas-y !</b>"],
     ["Prends-___ un peu !", "en", ["le", "y", "lui"], "좀 먹어 봐!", "부분 → <b>en</b>"],
     ["Dis-___ la vérité.", "moi", ["me", "je", "m'"], "나한테 사실을 말해.", "긍정 명령의 me → <b>moi</b>"],
     ["___ gentil avec ta sœur !", "Sois", ["Es", "Être", "Soit"], "언니한테 잘해!", "être 명령형: <b>sois</b>, soyons, soyez"],
     ["N'___ pas peur !", "aie", ["as", "avoir", "ai"], "무서워하지 마!", "avoir 명령형: <b>aie</b>, ayons, ayez"],
     ["___ ensemble !", "Allons-y", ["Allons-en", "Va-y", "Allez-y-nous"], "같이 가자!", "nous + y → <b>Allons-y</b>"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-imperatif", take(items, 140));
  }

  /* ===== 관계대명사 qui · que · où · dont (25~26주차) ===== */
  {
    const items = [];
    const ANT = [["J'ai un ami", "친구가 있다", "나는 "], ["J'ai une amie", "친구가 있다", "나는 "], ["Je connais une fille", "여자아이를 안다", "나는 "], ["C'est le professeur", "선생님이다", "그분은 "], ["Je cherche quelqu'un", "사람을 찾는다", "나는 "], ["J'ai un voisin", "이웃이 있다", "나는 "]];
    const QUI = [["habite à Lyon", "리옹에 사는"], ["parle coréen", "한국어를 하는"], ["travaille au musée", "미술관에서 일하는"], ["aime la peinture", "그림을 좋아하는"], ["vient du Japon", "일본에서 온"], ["joue du piano", "피아노를 치는"]];
    ANT.forEach(([a, ak, s], i) => QUI.forEach(([c, ck], j) => {
      const ko = `${s}${ck} ${ak.replace(/^(친구|여자아이|선생님|사람|이웃)/, "$1")}.`;
      if ((i + j) % 4 === 0) items.push(choice(`${a} ___ ${c}.`, ko, "qui", ["que", "dont", "où"], "뒤에 <b>주어가 없고 바로 동사</b> → 주어 역할 <b>qui</b>"));
      else items.push(write(`${a} ___ ${c}.`, ko, "qui", "주어 역할 → <b>qui</b>"));
    }));
    const THINGS = [["Le livre", "m", "책", "intéressant"], ["Le film", "m", "영화", "génial"], ["La robe", "f", "원피스", "jolie"], ["Le tableau", "m", "그림", "magnifique"], ["La chanson", "f", "노래", "triste"], ["La série", "f", "드라마", "drôle"], ["La photo", "f", "사진", "belle"], ["Le roman", "m", "소설", "passionnant"]];
    const QUE = [["tu préfères", "네가 좋아하는"], ["nous aimons", "우리가 좋아하는"], ["vous cherchez", "당신이 찾는"], ["j'ai choisi", "내가 고른"], ["tu m'as conseillé", "네가 추천해 준"]];
    const ADJK = { intéressant: "흥미롭다", génial: "최고다", jolie: "예쁘다", magnifique: "멋지다", triste: "슬프다", drôle: "웃기다", belle: "아름답다", passionnant: "흥미진진하다" };
    THINGS.forEach(([t, g, tk, adj], i) => QUE.forEach(([c0, ck], j) => {
      const c = g === "f" ? c0.replace(/choisi$/, "choisie").replace(/conseillé$/, "conseillée") : c0; // que 앞 명사에 일치
      const ko = `${ck} ${josa(tk, "은", "는")} ${ADJK[adj]}.`;
      if ((i + j) % 2 === 0) items.push(choice(`${t} ___ ${c} est ${adj}.`, ko, "que", ["qui", "dont", "où"], "뒤에 <b>주어 + 동사</b>가 오고 앞 명사가 목적어 → <b>que</b>"));
      else items.push(write(`${t} ___ ${c} est ${adj}.`, ko, "que", "목적어 역할 → <b>que</b> (모음 앞 qu')"));
    }));
    [["La ville ___ j'habite est très calme.", "où", "내가 사는 도시는 아주 조용하다."], ["Le café ___ on se retrouve est fermé.", "où", "우리가 만나는 카페가 닫았다."], ["Le jour ___ je suis arrivée, il pleuvait.", "où", "내가 도착한 날 비가 오고 있었다."], ["C'est la maison ___ Victor Hugo a vécu.", "où", "빅토르 위고가 살았던 집이다."], ["Le musée ___ elle travaille est immense.", "où", "그녀가 일하는 미술관은 거대하다."], ["Je me souviens de l'été ___ on s'est rencontrés.", "où", "우리가 만났던 여름이 기억난다."], ["C'est l'atelier ___ je peins.", "où", "여기가 내가 그림 그리는 작업실이다."], ["Le pays ___ je veux aller, c'est l'Italie.", "où", "내가 가고 싶은 나라는 이탈리아다."],
     ["Le livre ___ je parle est sur la table.", "dont", "내가 말하는 그 책은 탁자 위에 있다."], ["C'est l'artiste ___ je t'ai parlé.", "dont", "이 사람이 내가 너한테 말한 예술가야."], ["Voici le stylo ___ j'ai besoin.", "dont", "여기 내가 필요한 펜이 있다."], ["C'est un projet ___ je suis fière.", "dont", "이건 내가 자랑스러워하는 프로젝트다."], ["La fille ___ il est amoureux s'appelle Léa.", "dont", "그가 사랑하는 여자애 이름은 레아다."], ["Les photos ___ tu as envie sont chères.", "dont", "네가 갖고 싶어 하는 사진들은 비싸다."], ["C'est un sujet ___ on parle beaucoup.", "dont", "많이 이야기되는 주제다."], ["Le pinceau ___ je me sers est vieux.", "dont", "내가 쓰는 붓은 낡았다."],
     ["Le garçon ___ tu vois là-bas est mon frère.", "que", "저기 보이는 남자아이가 내 남동생이야."], ["La femme ___ parle avec Paul est ma prof.", "qui", "폴과 얘기하는 여자는 우리 선생님이다."], ["Le bus ___ va à la gare est le 21.", "qui", "역으로 가는 버스는 21번이다."], ["C'est le tableau ___ j'adore.", "que", "이게 내가 정말 좋아하는 그림이야."],
    ].forEach(([q, a, ko], i) => {
      const why = a === "où" ? "장소·시간 → <b>où</b>" : a === "dont" ? "de 가 필요한 동사·표현(parler de, avoir besoin de, être fier de…) → <b>dont</b>" : a === "qui" ? "주어 역할 → <b>qui</b>" : "목적어 역할 → <b>que</b>";
      items.push(choice(q, ko, a, ["qui", "que", "dont", "où"].filter((x) => x !== a), why));
      if (i % 2 === 0) items.push(write(q, ko, a, why));
    });
    add("fr-relatifs", take(items, 130));
  }

  /* ===== 지시대명사 celui · celle · ceux · celles (27주차) ===== */
  {
    const items = [];
    const cel = (n, pl) => (pl ? (n.g === "f" ? "celles" : "ceux") : n.g === "f" ? "celle" : "celui");
    const ALL4 = ["celui", "celle", "ceux", "celles"];
    N.filter((n) => !["heure", "idée", "île", "homme", "quartier", "ville", "rue", "église"].includes(n.fr)).forEach((n, i) => {
      const s = cel(n, false), p = cel(n, true), q = n.g === "f" ? "quelle" : "quel", qp = n.g === "f" ? "quelles" : "quels";
      items.push(choice(`— Tu veux ${q} ${n.fr} ? — ___-ci.`, `— 어느 ${n.ko} 원해? — 이거.`, cap(s), ALL4.map(cap).filter((x) => x !== cap(s)).slice(0, 3), `${n.fr}(${n.g}) 단수 → <b>${s}</b> + -ci(이것) / -là(저것)`));
      items.push(choice(`Ce n'est pas ${n.g === "f" && !n.v ? "ma" : "mon"} ${n.fr}, c'est ___ de Marie.`, `이건 내 ${josa(n.ko, "이", "가")} 아니라 마리 거야.`, s, ALL4.filter((x) => x !== s), `~의 것 = <b>${s}</b> de + 사람`));
      if (i % 2 === 0) items.push(choice(`Je préfère ces ${n.pl} à ___ de Paul.`, `나는 폴의 것보다 이 ${n.ko}들이 더 좋다.`, p, ALL4.filter((x) => x !== p), `복수 → <b>${p}</b>`));
      else if (/^(livre|photo|clé|sac|stylo|téléphone|cadeau|fleur|lettre|journal|ordinateur|gâteau|lunettes|valise|billet|tableau)$/.test(n.fr)) items.push(write(`— Tu as vu mes ${n.pl} ? — Lesquel${n.g === "f" ? "les" : "s"} ? ___ qui sont sur la table ?`, `— 내 ${n.ko}들 봤어? — 어느 거? 탁자 위에 있는 거?`, [cap(p), p], `복수 → <b>${p}</b> qui …`));
    });
    [["___ qui veut venir est le bienvenu.", "Celui", ["Ce", "Celle-ci", "Ceux"], "오고 싶은 사람은 누구든 환영이다.", "'~하는 사람' → <b>celui qui</b>"],
     ["Parmi ces tableaux, ___ que je préfère est le bleu.", "celui", ["celle", "ce", "lequel"], "이 그림들 중 내가 제일 좋아하는 건 파란 것이다.", "tableau(m) → <b>celui que</b>"],
     ["Mes amies et ___ de Léa sont venues.", "celles", ["ceux", "celle", "leurs"], "내 친구들과 레아의 친구들이 왔다.", "amies(f pl) → <b>celles</b>"],
     ["Ces chaussures sont belles, mais ___-là sont plus confortables.", "celles", ["ceux", "celle", "ces"], "이 신발도 예쁘지만 저것이 더 편하다.", "chaussures(f pl) → <b>celles-là</b>"],
     ["___ qui travaillent ici sont gentils.", "Ceux", ["Celles", "Ce", "Celui"], "여기서 일하는 사람들은 친절하다.", "사람들(남성/혼성) → <b>ceux qui</b>"],
     ["___ que tu dis est vrai.", "Ce", ["Celui", "Ça", "Ceux"], "네가 하는 말은 사실이다.", "'~하는 것' (사물, 막연) → <b>ce que</b>"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-celui", take(items, 130));
  }

  /* ===== 과거분사 일치 (avoir + 앞에 온 직접목적어) (27주차) ===== */
  {
    // [과거분사, 질문 한국어, 대답 한국어, 관계절 한국어, 어울리는 명사]
    const V = [
      ["vu", "봤어", "봤어", "내가 본", "film photo tableau chat voiture maison robe fleur"],
      ["acheté", "샀어", "샀어", "내가 산", "livre voiture sac chaise stylo fleur cadeau vélo téléphone robe manteau chemise ordinateur table"],
      ["pris", "챙겼어", "챙겼어", "내가 챙긴", "clé sac stylo livre photo"],
      ["oublié", "두고 왔어", "두고 왔어", "내가 두고 온", "clé sac téléphone livre stylo manteau"],
      ["trouvé", "찾았어", "찾았어", "내가 찾은", "clé sac téléphone stylo appartement chambre"],
      ["perdu", "잃어버렸어", "잃어버렸어", "내가 잃어버린", "clé sac téléphone stylo livre"],
      ["mis", "입었어", "입었어", "내가 입은", "manteau robe chemise"],
      ["ouvert", "열었어", "열었어", "내가 연", "fenêtre porte"],
      ["fini", "다 읽었어", "다 읽었어", "내가 다 읽은", "livre"],
    ];
    const byFr = Object.fromEntries(N.map((n) => [n.fr, n]));
    const items = [];
    V.forEach(([part, kq, ka, kr, list]) => list.split(" ").forEach((w, i) => {
      const n = byFr[w]; if (!n) return;
      const def = n.v ? "l'" : n.g === "f" ? "la " : "le ";
      const sg = agree(part, { g: n.g }), pl = agree(part, { g: n.g, pl: 1 });
      const opts = uniq([part, agree(part, { g: "f" }), agree(part, { g: "m", pl: 1 }), agree(part, { g: "f", pl: 1 })]);
      items.push(choice(`— Tu as ${part} ${def}${n.fr} ? — Oui, je l'ai ___.`, `— ${n.ko} ${kq}? — 응, ${ka}.`, sg, opts.filter((x) => x !== sg), sg === part ? `${n.fr}(m) → 일치해도 모양이 같아요: <b>${sg}</b>` : `직접목적어 l'(= ${def}${n.fr}, 여성)가 avoir 앞에 있으면 과거분사 일치 → <b>${sg}</b>`));
      if (i % 2 === 0) items.push(choice(`— Tu as ${part} les ${n.pl} ? — Oui, je les ai ___.`, `— ${n.ko}들 ${kq}? — 응, ${ka}.`, pl, opts.filter((x) => x !== pl), `les(${n.g === "f" ? "여성 " : ""}복수)가 앞에 → <b>${pl}</b>`));
      else items.push(write(`${cap(def)}${n.fr} que j'ai ___ est là. (${part})`, `${kr} ${josa(n.ko, "은", "는")} 여기 있어.`, sg, `que(= ${n.fr})가 앞에 있는 직접목적어 → <b>${sg}</b>`));
      if (i % 3 === 0) items.push(choice(`J'ai ___ ${def}${n.fr} hier.`, `어제 ${n.ko}${n.ko.match(/[가-힣]$/) && batch(n.ko.slice(-1)) ? "을" : "를"} ${ka.replace("어", "었다").replace(/었다$/, "었다")}.`.replace("었다.", "다."), part, opts.filter((x) => x !== part), "목적어가 동사 <b>뒤</b>에 있으면 일치하지 않아요"));
    }));
    [["Les filles sont ___ à la plage.", "allées", ["allé", "allés", "allée"], "여자아이들은 해변에 갔다.", "être 동사 → 주어(여성 복수)에 일치"],
     ["Elle s'est ___ les mains.", "lavé", ["lavée", "lavés", "lavées"], "그녀는 손을 씻었다.", "목적어 les mains 가 뒤에 → 일치 안 함"],
     ["Quelle robe as-tu ___ ?", "choisie", ["choisi", "choisis", "choisies"], "어떤 원피스 골랐어?", "quelle robe(목적어)가 앞에 → <b>choisie</b>"],
     ["Les lettres qu'il a ___ sont belles.", "écrites", ["écrit", "écrits", "écrite"], "그가 쓴 편지들은 아름답다.", "que(= lettres, f pl) → <b>écrites</b>"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-accord-pp", take(items, 130));
  }

  /* ===== 대과거 plus-que-parfait (30주차) ===== */
  {
    const pqp = (v, p) => (auxOf(v) === "être" ? sv(p, imparfait("être")[p.k] + " déjà " + agree(pp(v), p)) : sv(p, imparfait("avoir")[p.k] + " déjà " + pp(v)));
    const pcD = (v, p) => (auxOf(v) === "être" ? sv(p, IRR["être"].p[p.k] + " déjà " + agree(pp(v), p)) : sv(p, IRR.avoir.p[p.k] + " déjà " + pp(v)));
    const EV = [["Quand Paul est arrivé", "폴이 도착했을 때"], ["Quand je t'ai appelé", "내가 너한테 전화했을 때"], ["Quand le film a commencé", "영화가 시작됐을 때"], ["Quand nous sommes rentrés", "우리가 집에 왔을 때"]];
    const items = [];
    PHR.filter(([v]) => !STATE.has(v)).map((x) => (x[0] === "rester" ? ["monter", "dans le train", "", "기차에 탔다"] : x)).forEach(([v, c, , k2], i) => {
      const [ev, ek] = EV[i % 4];
      [P[i % 9], P[(i + 4) % 9], P[(i + 7) % 9]].forEach((p, j) => {
        const ko = `${ek} ${p.ko} 이미 ${k2.replace(/다$/, "었다")}.`;
        if (j !== 1) items.push(choice(`${ev}, ___ ${c}.`, ko, pqp(v, p), [pcD(v, p), sv(p, imparfait(v)[p.k] + " déjà"), sv(p, futur("avoir")[p.k] + " déjà " + pp(v))], "과거의 어느 때보다 <b>더 먼저</b> 끝난 일 → 대과거 = avoir/être <b>반과거</b> + 과거분사"));
        else {
          const aux = (auxOf(v) === "être" ? imparfait("être") : imparfait("avoir"))[p.k];
          items.push(write(`${ev}, ${pre(p, aux)}___ déjà ${auxOf(v) === "être" ? agree(pp(v), p) : pp(v)} ${c}.`, ko, aux, `대과거의 조동사 = ${auxOf(v)} 반과거 → <b>${aux}</b>`));
        }
      });
    });
    [["J'avais faim parce que je n'___ rien mangé.", "avais", ["ai", "aurais", "étais"], "아무것도 안 먹었었기 때문에 배가 고팠다.", "이유가 된 더 이전 일 → 대과거 <b>avais</b> mangé"],
     ["Elle était fatiguée : elle ___ travaillé toute la nuit.", "avait", ["a", "était", "aura"], "그녀는 피곤했다. 밤새 일했었기 때문이다.", "대과거 → <b>avait</b> travaillé"],
     ["Il m'a dit qu'il ___ déjà vu ce film.", "avait", ["a", "aurait", "aura"], "그는 그 영화를 이미 봤었다고 내게 말했다.", "과거 시점보다 이전 → <b>avait</b> vu"],
     ["Quand je suis arrivée à la gare, le train ___ déjà parti.", "était", ["avait", "est", "a"], "역에 도착했을 때 기차는 이미 떠났었다.", "partir 는 être → <b>était</b> parti"],
     ["Si j'___ su, je serais venue.", "avais", ["aurais", "ai", "avait"], "알았더라면 왔을 텐데.", "Si + 대과거, 조건법 과거"],
     ["Nous ___ jamais vu la mer avant ce voyage.", "n'avions", ["n'avons", "n'aurions", "ne sommes"], "우리는 그 여행 전에 바다를 본 적이 없었다.", "대과거 부정: n'<b>avions</b> jamais vu"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-pqp", take(items, 120));
  }

  /* ===== 전미래 futur antérieur (32주차) ===== */
  {
    const fa = (v, p) => (auxOf(v) === "être" ? sv(p, futur("être")[p.k] + " " + agree(pp(v), p)) : sv(p, futur("avoir")[p.k] + " " + pp(v)));
    const items = [];
    PHR.filter(([v]) => !STATE.has(v)).forEach(([v, c, k1, k2, k3], i) => {
      [P[(i + 1) % 9], P[(i + 5) % 9], P[(i + 3) % 9]].forEach((p, j) => {
        const subj = KOSUBJ[p.ko] || p.ko;
        const ko = `${subj} ${stem(v, k1)}고 나면 전화할게.`;
        if (j !== 1) items.push(choice(`Je t'appellerai quand ___ ${c}.`, ko, fa(v, p), [sv(p, futur(v)[p.k]), sv(p, (auxOf(v) === "être" ? IRR["être"].p : IRR.avoir.p)[p.k] + " " + (auxOf(v) === "être" ? agree(pp(v), p) : pp(v))), sv(p, (auxOf(v) === "être" ? imparfait("être") : imparfait("avoir"))[p.k] + " " + (auxOf(v) === "être" ? agree(pp(v), p) : pp(v)))], "미래의 다른 일보다 <b>먼저 끝날</b> 일 → 전미래 = avoir/être <b>단순미래</b> + 과거분사"));
        else {
          const aux = (auxOf(v) === "être" ? futur("être") : futur("avoir"))[p.k];
          items.push(write(`${/^(il|elle|on)/.test(p.fr) ? "Dès qu'" : "Dès que "}${pre(p, aux)}___ ${auxOf(v) === "être" ? agree(pp(v), p) : pp(v)} ${c}, on partira.`, `${subj} ${k2.replace(/다$/, "으면")} 바로 출발할 거야.`, aux, `전미래의 조동사 = ${auxOf(v)} 단순미래 → <b>${aux}</b>`));
        }
      });
      void k3;
    });
    [["Quand tu ___ fini, tu pourras sortir.", "auras", ["as", "avais", "aurais"], "다 끝내면 나가도 돼.", "전미래 → <b>auras</b> fini"],
     ["Elle sera contente quand elle ___ arrivée.", "sera", ["aura", "est", "serait"], "그녀는 도착하면 기뻐할 것이다.", "arriver 는 être → <b>sera</b> arrivée"],
     ["Dans un an, j'___ terminé mes études.", "aurai", ["ai", "avais", "aurais"], "1년 후면 학업을 마쳤을 것이다.", "미래 어느 시점에 완료 → <b>aurai</b> terminé"],
     ["Après que nous ___ dîné, nous irons au cinéma.", "aurons", ["avons", "aurions", "avions"], "저녁을 먹고 나서 영화 보러 갈 거야.", "après que + 전미래 → <b>aurons</b> dîné"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-futur-ant", take(items, 110));
  }

  /* ===== 조건법 현재 · 과거 (33주차) ===== */
  {
    const items = [];
    const siP = (p) => (/^il/.test(p.fr) ? "S'" + p.fr + " " : p.fr === "je" ? "Si j'" : "Si " + p.fr + " ");
    const AVI = imparfait("avoir");
    PHR.filter(([v]) => !STATE.has(v)).forEach(([v, c, , , k3], i) => {
      [P[i % 9], P[(i + 3) % 9], P[(i + 7) % 9]].forEach((p, j) => {
        const cf = conditionnel(v)[p.k];
        const ko = `${p.ko} 시간이 있다면 ${k3.replace(/것이다$/, "텐데")}.`;
        const si = siP(p), sep = si.endsWith("'") ? "" : "";
        if (j === 0) items.push(choice(`${si}${sep}${AVI[p.k]} le temps, ___ ${c}.`, ko, sv(p, cf), [sv(p, futur(v)[p.k]), sv(p, imparfait(v)[p.k]), sv(p, present(v)[p.k])], "Si + <b>반과거</b>, <b>조건법 현재</b> (현재 사실과 반대되는 가정) → 미래 어간 + 반과거 어미"));
        else if (j === 1) items.push(choice(`${si}${si.endsWith("'") ? "" : ""}___ le temps, ${sv(p, cf)} ${c}.`, ko, AVI[p.k], [conditionnel("avoir")[p.k], IRR.avoir.p[p.k], futur("avoir")[p.k]], "si 뒤에는 조건법 ✗ → <b>반과거</b>"));
        else items.push(write(`${si}${AVI[p.k]} le temps, ${pre(p, cf)}___ ${c}. (${v})`, ko, cf, `조건법 현재: ${p.fr} → <b>${cf}</b>`));
      });
    });
    [["Je ___ un café, s'il vous plaît.", "voudrais", ["veux", "voudrai", "voulais"], "커피 한 잔 주세요.", "공손한 부탁 → 조건법 <b>voudrais</b>"],
     ["___-vous m'aider ?", "Pourriez", ["Pourrez", "Pouvez-vous", "Pouviez"], "좀 도와주실 수 있을까요?", "아주 공손하게 → <b>Pourriez</b>-vous"],
     ["Tu ___ te reposer.", "devrais", ["devras", "dois", "devais"], "너 좀 쉬어야 할 것 같아.", "조언 → <b>devrais</b> (~하는 게 좋겠다)"],
     ["J'___ bien partir en vacances.", "aimerais", ["aimerai", "aime", "aimais"], "휴가 정말 가고 싶다.", "바람 → <b>aimerais</b> bien"],
     ["À ta place, je ___ le train.", "prendrais", ["prendrai", "prends", "prenais"], "내가 너라면 기차를 탈 거야.", "à ta place (내가 너라면) + 조건법"],
     ["Si j'avais su, je ___ venue.", "serais", ["serai", "suis", "étais"], "알았더라면 왔을 텐데.", "과거 사실 반대 → 조건법 과거 = <b>serais</b>/aurais + 과거분사"],
     ["Tu ___ dû me le dire !", "aurais", ["auras", "avais", "as"], "나한테 말했어야지!", "후회·비난 → <b>aurais dû</b> + 원형"],
     ["Il ___ mieux partir maintenant.", "vaudrait", ["vaut", "vaudra", "valait"], "지금 떠나는 게 나을 거야.", "il <b>vaudrait</b> mieux + 원형"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-conditionnel", take(items, 140));
  }

  /* ===== 제롱디프 en + -ant (34주차) ===== */
  {
    const ger = (v) => ({ "être": "étant", avoir: "ayant", savoir: "sachant" }[v] || present(v)[3].replace(/ons$/, "ant"));
    const whileKo = (st) => { const c = st[st.length - 1]; const b = batch(c); if (/듣$/.test(st)) return st.slice(0, -1) + "들으면서"; return b === 0 || b === 8 ? st + "면서" : st + "으면서"; };
    const MAIN = [["chanter", "노래한다", ["chante", "chantes", "chante", "chantons", "chantez", "chantent"]], ["sourire", "웃는다", ["souris", "souris", "sourit", "sourions", "souriez", "sourient"]], ["téléphoner", "통화한다", ["téléphone", "téléphones", "téléphone", "téléphonons", "téléphonez", "téléphonent"]], ["réfléchir", "생각에 잠긴다", ["réfléchis", "réfléchis", "réfléchit", "réfléchissons", "réfléchissez", "réfléchissent"]]];
    const ACT = new Set(["parler", "travailler", "regarder", "écouter", "manger", "acheter", "cuisiner", "choisir", "attendre", "répondre", "faire", "prendre", "boire", "lire", "écrire", "dessiner", "visiter", "jouer", "étudier", "mettre", "vendre"]);
    const items = [];
    PHR.filter(([v]) => ACT.has(v)).forEach(([v, c, k1], i) => {
      [P[i % 9], P[(i + 5) % 9], P[(i + 2) % 9], P[(i + 7) % 9], P[(i + 4) % 9]].forEach((p, j) => {
        const [mv, mk, mf] = MAIN[(i + j) % 4];
        void mv;
        const g = ger(v), ko = `${p.ko} ${whileKo(stem(v, k1))} ${mk}.`;
        if (j % 2 === 0) items.push(choice(cap(`${p.fr} ${mf[p.k]} ___ ${c}.`), ko, `en ${g}`, [`en ${v}`, g, `en ${present(v)[2]}`], `'~하면서' (동시 동작) = <b>en + 현재분사</b>, 현재분사 = nous 어간(${present(v)[3]}) + <b>-ant</b>`));
        else items.push(write(cap(`${p.fr} ${mf[p.k]} en ___ ${c}. (${v})`), ko, g, `nous ${present(v)[3]} → <b>${g}</b>`));
      });
    });
    [["C'est ___ qu'on apprend.", "en pratiquant", ["en pratique", "pratiquant", "en pratiquer"], "해 보면서 배우는 거야.", "방법 → <b>en + -ant</b>"],
     ["___ le bus, tu arriveras plus vite.", "En prenant", ["En prendre", "Prenant", "En prends"], "버스를 타면 더 빨리 도착할 거야.", "조건 '~하면' → <b>en prenant</b>"],
     ["Je me suis coupé le doigt en ___ des légumes.", "coupant", ["coupé", "couper", "coupe"], "채소를 썰다가 손가락을 베었다.", "en + <b>coupant</b>"],
     ["Elle est tombée en ___ du vélo.", "faisant", ["faire", "fait", "faisons"], "그녀는 자전거를 타다가 넘어졌다.", "faire → nous faisons → <b>faisant</b>"],
     ["___ malade, il est resté à la maison.", "Étant", ["Étais", "En être", "Été"], "아파서 그는 집에 있었다.", "être → <b>étant</b> (예외)"],
     ["En ___ la réponse, il a souri.", "sachant", ["savant", "savoir", "su"], "답을 알고 있어서 그는 웃었다.", "savoir → <b>sachant</b> (예외)"],
     ["Ne parle pas en ___ !", "mangeant", ["mangant", "mange", "manger"], "먹으면서 말하지 마!", "manger → nous mangeons → <b>mangeant</b>"],
     ["En ___ le français, j'ai découvert une nouvelle culture.", "apprenant", ["apprendre", "apprenons", "appris"], "프랑스어를 배우면서 새로운 문화를 발견했다.", "apprendre → <b>apprenant</b>"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-gerondif", take(items, 110));
  }
})();
