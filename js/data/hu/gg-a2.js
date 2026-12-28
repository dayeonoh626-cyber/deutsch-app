/* 헝가리어 문법 문제 은행 — A2 (gg.js 엔진 위에 추가) */
(function () {
  const G = window.GG;
  const { add, choice, write, take, cap, others, uniq, josa, P, P6 } = G;
  const persWrong = (f, k) => f.filter((_, i) => i !== k);
  const art = (w) => (/^[aáeéiíoóöőuúüű]/i.test(w) ? "az" : "a");

  /* ===== 과거형 ===== */
  // [동사, 과거 어간(1인칭에서 -am/-em 뗀 것), 3인칭 단수, 모음 b/f, 보어, 한국어 과거]
  const PAST = [
    ["olvas", "olvast", "olvasott", "b", "egy könyvet", "책을 읽었다"], ["tanul", "tanult", "tanult", "b", "magyarul", "헝가리어를 공부했다"],
    ["beszél", "beszélt", "beszélt", "f", "Annával", "안나와 이야기했다"], ["vár", "várt", "várt", "b", "a buszra", "버스를 기다렸다"],
    ["lát", "látt", "látott", "b", "egy jó filmet", "좋은 영화를 봤다"], ["néz", "nézt", "nézett", "f", "tévét", "텔레비전을 봤다"],
    ["kér", "kért", "kért", "f", "egy kávét", "커피 한 잔을 주문했다"], ["ír", "írt", "írt", "b", "egy levelet", "편지를 썼다"],
    ["főz", "főzt", "főzött", "f", "gulyást", "굴라시를 끓였다"], ["tud", "tudt", "tudott", "b", "úszni", "수영할 줄 알았다"],
    ["keres", "kerest", "keresett", "f", "egy lakást", "집을 구했다"], ["hallgat", "hallgatt", "hallgatott", "b", "zenét", "음악을 들었다"],
    ["vásárol", "vásárolt", "vásárolt", "b", "a piacon", "시장에서 장을 봤다"], ["takarít", "takarított", "takarított", "b", "otthon", "집에서 청소했다"],
    ["segít", "segített", "segített", "f", "a szomszédnak", "이웃을 도왔다"], ["fizet", "fizett", "fizetett", "f", "kártyával", "카드로 계산했다"],
    ["kap", "kapt", "kapott", "b", "egy ajándékot", "선물을 받았다"], ["küld", "küldt", "küldött", "f", "egy e-mailt", "이메일을 보냈다"],
    ["tanít", "tanított", "tanított", "b", "angolt", "영어를 가르쳤다"], ["táncol", "táncolt", "táncolt", "b", "a buliban", "파티에서 춤췄다"],
    ["rajzol", "rajzolt", "rajzolt", "b", "egy képet", "그림을 그렸다"], ["fest", "festett", "festett", "f", "egy képet", "물감으로 그림을 그렸다"],
    ["csinál", "csinált", "csinált", "b", "házi feladatot", "숙제를 했다"], ["vesz", "vett", "vett", "f", "kenyeret", "빵을 샀다"],
    ["hoz", "hozt", "hozott", "b", "virágot", "꽃을 가져왔다"], ["lakik", "lakt", "lakott", "b", "Bécsben", "빈에 살았다"],
    ["dolgozik", "dolgozt", "dolgozott", "b", "egy bankban", "은행에서 일했다"], ["utazik", "utazt", "utazott", "b", "Olaszországba", "이탈리아로 여행 갔다"],
    ["játszik", "játszott", "játszott", "b", "a parkban", "공원에서 놀았다"], ["úszik", "úszt", "úszott", "b", "a Balatonban", "발라톤 호수에서 수영했다"],
    ["találkozik", "találkozt", "találkozott", "b", "Péterrel", "페테르와 만났다"], ["megy", "ment", "ment", "f", "a moziba", "영화관에 갔다"],
    ["jön", "jött", "jött", "f", "haza", "집에 왔다"], ["van", "volt", "volt", "b", "otthon", "집에 있었다"],
    ["eszik", "ett", "evett", "f", "egy pizzát", "피자를 먹었다"], ["iszik", "itt", "ivott", "b", "egy sört", "맥주를 마셨다"],
    ["alszik", "aludt", "aludt", "b", "nyolc órát", "여덟 시간 잤다"], ["reggelizik", "reggelizt", "reggelizett", "f", "otthon", "집에서 아침을 먹었다"],
  ];
  const pastInd = ([, st, t3, h]) => (h === "b" ? [st + "am", st + "ál", t3, st + "unk", st + "atok", st + "ak"] : [st + "em", st + "él", t3, st + "ünk", st + "etek", st + "ek"]);
  const pastDef = ([, st, , h]) => (h === "b" ? [st + "am", st + "ad", st + "a", st + "uk", st + "átok", st + "ák"] : [st + "em", st + "ed", st + "e", st + "ük", st + "étek", st + "ék"]);
  G.PAST = PAST; G.pastInd = pastInd; G.pastDef = pastDef;
  {
    const items = [];
    PAST.forEach((v, i) => {
      const f = pastInd(v), pres = G.present(v[0], v[3] === "b" && v[0] === "ír" ? "b" : undefined, /sz$|s$|z$/.test(v[0].replace(/ik$/, "")) ? "S" : "");
      P.forEach((p, pi) => {
        if ((i + pi) % 3 === 1) return;
        items.push(choice(`Tegnap ${p.hu} ___ ${v[4]}.`, `어제 ${p.ko} ${v[5]}.`, f[p.k], [pres[p.k], ...persWrong(f, p.k)], `${v[0]} 과거: ${p.hu} → <b>${f[p.k]}</b>`));
      });
      const p = P6[i % 6];
      items.push(write(`Tegnap ${p.hu} ___ ${v[4]}. (${v[0]})`, `어제 ${p.ko} ${v[5]}.`, f[p.k], `과거: <b>${f[p.k]}</b>`));
    });
    // 정해진 목적어 → 정활용 과거
    [["olvas", "a könyvet", "그 책을 읽었다"], ["lát", "a filmet", "그 영화를 봤다"], ["néz", "a meccset", "그 경기를 봤다"], ["ír", "a levelet", "그 편지를 썼다"], ["főz", "a levest", "그 수프를 끓였다"], ["tud", "a választ", "답을 알았다"], ["keres", "a kulcsot", "그 열쇠를 찾았다"], ["fizet", "a számlát", "계산서를 냈다"], ["küld", "a képeket", "그 사진들을 보냈다"], ["vesz", "ezt a táskát", "이 가방을 샀다"], ["eszik", "a tortát", "그 케이크를 먹었다"], ["iszik", "a kávét", "그 커피를 마셨다"], ["csinál", "a házi feladatot", "숙제를 했다"], ["hoz", "a bort", "그 와인을 가져왔다"]].forEach(([vb, obj, ko], i) => {
      const v = PAST.find((x) => x[0] === vb), d = pastDef(v), ind = pastInd(v);
      P6.forEach((p, pi) => {
        if ((i + pi) % 2) return;
        items.push(choice(`${cap(p.hu)} ___ ${obj}.`, `${p.ko} ${ko}.`, d[p.k], uniq([ind[p.k], ...persWrong(d, p.k)]), `정해진 목적어 → 정활용 과거: <b>${d[p.k]}</b>`));
      });
    });
    add("hu-mult", take(items, 160));
  }

  /* ===== 미래: fog + 동사원형 ===== */
  const INF = { olvas: "olvasni", tanul: "tanulni", beszél: "beszélni", vár: "várni", lát: "látni", néz: "nézni", kér: "kérni", ír: "írni", főz: "főzni", keres: "keresni", hallgat: "hallgatni", vásárol: "vásárolni", takarít: "takarítani", segít: "segíteni", fizet: "fizetni", kap: "kapni", küld: "küldeni", tanít: "tanítani", táncol: "táncolni", rajzol: "rajzolni", fest: "festeni", csinál: "csinálni", vesz: "venni", hoz: "hozni", lakik: "lakni", dolgozik: "dolgozni", utazik: "utazni", játszik: "játszani", úszik: "úszni", találkozik: "találkozni", megy: "menni", jön: "jönni", van: "lenni", eszik: "enni", iszik: "inni", alszik: "aludni", reggelizik: "reggelizni", tud: "tudni" };
  G.INF = INF;
  const FOG = ["fogok", "fogsz", "fog", "fogunk", "fogtok", "fognak"];
  {
    const items = [];
    const KF = { olvas: "책을 읽을 거다", tanul: "헝가리어를 공부할 거다", beszél: "안나와 이야기할 거다", vár: "버스를 기다릴 거다", lát: "좋은 영화를 볼 거다", néz: "텔레비전을 볼 거다", kér: "커피 한 잔을 주문할 거다", ír: "편지를 쓸 거다", főz: "굴라시를 끓일 거다", tud: "수영할 줄 알게 될 거다", keres: "집을 구할 거다", hallgat: "음악을 들을 거다", vásárol: "시장에서 장을 볼 거다", takarít: "집에서 청소할 거다", segít: "이웃을 도울 거다", fizet: "카드로 계산할 거다", kap: "선물을 받을 거다", küld: "이메일을 보낼 거다", tanít: "영어를 가르칠 거다", táncol: "파티에서 춤출 거다", rajzol: "그림을 그릴 거다", fest: "물감으로 그림을 그릴 거다", csinál: "숙제를 할 거다", vesz: "빵을 살 거다", hoz: "꽃을 가져올 거다", lakik: "빈에 살 거다", dolgozik: "은행에서 일할 거다", utazik: "이탈리아로 여행 갈 거다", játszik: "공원에서 놀 거다", úszik: "발라톤 호수에서 수영할 거다", találkozik: "페테르와 만날 거다", megy: "영화관에 갈 거다", jön: "집에 올 거다", van: "집에 있을 거다", eszik: "피자를 먹을 거다", iszik: "맥주를 마실 거다", alszik: "여덟 시간 잘 거다", reggelizik: "집에서 아침을 먹을 거다" };
    PAST.forEach((v, i) => {
      const inf = INF[v[0]]; if (!inf) return;
      const p = P[i % P.length], p2 = P6[(i + 3) % 6];
      const koF = KF[v[0]];
      items.push(choice(`Holnap ${p.hu} ___ ${inf} ${v[4]}.`.replace(`${inf} ${v[4]}`, `${inf} ${v[4]}`), `내일 ${p.ko} ${koF}.`, FOG[p.k], persWrong(FOG, p.k), `미래 = <b>fog</b> 활용 + 동사원형: ${p.hu} → <b>${FOG[p.k]}</b>`));
      const wrongInf = uniq([v[0], G.present(v[0])[p2.k], inf.replace(/ni$/, "na"), inf + "k"]).filter((x) => x !== inf);
      items.push(choice(`Jövőre ${p2.hu} ${FOG[p2.k]} ___ ${v[4]}.`, `내년에 ${p2.ko} ${koF}.`, inf, wrongInf, `fog 뒤에는 <b>동사원형(-ni)</b>: <b>${inf}</b>`));
      if (i % 2 === 0) items.push(write(`Holnap ${FOG[p2.k]} ___ ${v[4]}. (${v[0]}, 동사원형)`, `내일 ${p2.ko} ${koF}.`, inf, `동사원형: <b>${inf}</b>`));
    });
    // 동사원형 만들기
    Object.entries(INF).forEach(([v, inf], i) => {
      if (i % 2) return;
      items.push(choice(`${v} → ___ (동사원형)`, "동사원형 만들기", inf, uniq([v + "ni", v.replace(/ik$/, "") + "ani", v.replace(/ik$/, "") + "eni", v + "ani"]).filter((x) => x !== inf), `${/ik$/.test(v) ? "-ik를 떼고 " : ""}${/(ít|[^aeiouáéíóöőúüű]{2})$/.test(v.replace(/ik$/, "")) ? "자음 둘·-ít 뒤에는 <b>-ani/-eni</b>" : "어간 + <b>-ni</b>"}: <b>${inf}</b>${["megy", "jön", "van", "eszik", "iszik", "alszik", "vesz"].includes(v) ? " (불규칙)" : ""}`));
    });
    add("hu-jovo", take(items, 140));
  }

  /* ===== 소유 어미 ===== */
  // [명사, 뜻, 내, 네, 그의, 우리, 너희, 그들의]
  const POSS = [
    ["könyv", "책", "könyvem", "könyved", "könyve", "könyvünk", "könyvetek", "könyvük"], ["ház", "집", "házam", "házad", "háza", "házunk", "házatok", "házuk"],
    ["alma", "사과", "almám", "almád", "almája", "almánk", "almátok", "almájuk"], ["kutya", "개", "kutyám", "kutyád", "kutyája", "kutyánk", "kutyátok", "kutyájuk"],
    ["táska", "가방", "táskám", "táskád", "táskája", "táskánk", "táskátok", "táskájuk"], ["autó", "자동차", "autóm", "autód", "autója", "autónk", "autótok", "autójuk"],
    ["lakás", "집", "lakásom", "lakásod", "lakása", "lakásunk", "lakásotok", "lakásuk"], ["szoba", "방", "szobám", "szobád", "szobája", "szobánk", "szobátok", "szobájuk"],
    ["barát", "친구", "barátom", "barátod", "barátja", "barátunk", "barátotok", "barátjuk"], ["telefon", "전화기", "telefonom", "telefonod", "telefonja", "telefonunk", "telefonotok", "telefonjuk"],
    ["kulcs", "열쇠", "kulcsom", "kulcsod", "kulcsa", "kulcsunk", "kulcsotok", "kulcsuk"], ["kert", "정원", "kertem", "kerted", "kertje", "kertünk", "kertetek", "kertjük"],
    ["név", "이름", "nevem", "neved", "neve", "nevünk", "nevetek", "nevük"], ["anya", "엄마", "anyám", "anyád", "anyja", "anyánk", "anyátok", "anyjuk"],
    ["apa", "아빠", "apám", "apád", "apja", "apánk", "apátok", "apjuk"], ["testvér", "형제자매", "testvérem", "testvéred", "testvére", "testvérünk", "testvéretek", "testvérük"],
    ["tanár", "선생님", "tanárom", "tanárod", "tanára", "tanárunk", "tanárotok", "tanáruk"], ["cipő", "신발", "cipőm", "cipőd", "cipője", "cipőnk", "cipőtök", "cipőjük"],
    ["füzet", "공책", "füzetem", "füzeted", "füzete", "füzetünk", "füzetetek", "füzetük"], ["bőrönd", "여행 가방", "bőröndöm", "bőröndöd", "bőröndje", "bőröndünk", "bőröndötök", "bőröndjük"],
    ["jegy", "표", "jegyem", "jegyed", "jegye", "jegyünk", "jegyetek", "jegyük"], ["macska", "고양이", "macskám", "macskád", "macskája", "macskánk", "macskátok", "macskájuk"],
    ["pénz", "돈", "pénzem", "pénzed", "pénze", "pénzünk", "pénzetek", "pénzük"], ["óra", "시계", "órám", "órád", "órája", "óránk", "órátok", "órájuk"],
    ["munka", "일", "munkám", "munkád", "munkája", "munkánk", "munkátok", "munkájuk"], ["család", "가족", "családom", "családod", "családja", "családunk", "családotok", "családjuk"],
    ["férj", "남편", "férjem", "férjed", "férje", "férjünk", "férjetek", "férjük"], ["gyerek", "아이", "gyerekem", "gyereked", "gyereke", "gyerekünk", "gyereketek", "gyerekük"],
    ["toll", "펜", "tollam", "tollad", "tolla", "tollunk", "tollatok", "tolluk"], ["szék", "의자", "székem", "széked", "széke", "székünk", "széketek", "székük"],
  ].map(([hu, ko, ...f]) => ({ hu, ko, f }));
  G.POSS = POSS;
  const OWN = [["az én", "내"], ["a te", "네"], ["az ő", "그의"], ["a mi", "우리"], ["a ti", "너희"], ["az ő", "그들의"]];
  const DAT = ["nekem", "neked", "neki", "nekünk", "nektek", "nekik"];
  G.DAT = DAT;
  {
    const items = [];
    POSS.forEach((n, i) => {
      for (let k = 0; k < 6; k++) {
        if ((i + k) % 2) continue;
        const [own, ko] = OWN[k];
        items.push(choice(`Ez ${own} ___.`, `이건 ${ko} ${josa(n.ko, "이야", "야")}.`, n.f[k], persWrong(n.f, k), `${ko} → <b>${n.f[k]}</b>${k === 5 ? " (ők 의 소유: 소유자 대명사는 ő 그대로, 어미 -uk/-ük)" : ""}`));
      }
      const k = i % 6;
      items.push(write(`Hol van ${/^[aáeéiíoóöőuúüű]/i.test(n.f[k]) ? "az" : "a"} ___? (${n.hu}, ${OWN[k][1]})`, `${OWN[k][1]} ${n.ko} 어디 있어?`, n.f[k], `<b>${n.f[k]}</b>`));
    });
    add("hu-birtok", take(items, 150));
  }

  /* ===== 나에게 ~이 있다 (nekem van) ===== */
  {
    const items = [];
    POSS.forEach((n, i) => {
      const k = i % 6, k2 = (i + 2) % 6;
      items.push(choice(`___ van egy ${n.f[k]}.`, `${["나는", "너는", "그는", "우리는", "너희는", "그들은"][k]} ${josa(n.ko, "이", "가")} 있다.`, cap(DAT[k]), DAT.map(cap).filter((_, j) => j !== k), `소유 어미 ${n.f[k]} ↔ <b>${DAT[k]}</b> (~에게 있다)`));
      items.push(choice(`${cap(DAT[k2])} van egy ___.`, `${["나는", "너는", "그는", "우리는", "너희는", "그들은"][k2]} ${josa(n.ko, "이", "가")} 있다.`, n.f[k2], [n.hu, ...persWrong(n.f, k2)], `'~에게 있다' → 가진 물건에도 소유 어미: <b>${n.f[k2]}</b>`));
      const k3 = (i + 4) % 6, KS = ["나는", "너는", "그는", "우리는", "너희는", "그들은"];
      items.push(choice(`Van ___ ${n.f[k3]}?`, `${KS[k3]} ${josa(n.ko, "이", "가")} 있어?`, DAT[k3], persWrong(DAT, k3), `${n.f[k3]} ↔ <b>${DAT[k3]}</b>`));
      if (i % 2 === 0) items.push(choice(`${cap(DAT[k])} ___ ${n.f[k]}.`, `${["나는", "너는", "그는", "우리는", "너희는", "그들은"][k]} ${josa(n.ko, "이", "가")} 없다.`, "nincs", ["nem van", "nem", "nincsenek"], "'없다' → <b>nincs</b>"));
    });
    // -nak/-nek 로 이름·명사
    [["Anna", "안나", "macskája", "고양이"], ["Péter", "페테르", "autója", "자동차"], ["A tanár", "선생님", "kutyája", "개"], ["Mari", "마리", "biciklije", "자전거"], ["A szomszéd", "이웃", "kertje", "정원"], ["Bence", "벤체", "testvére", "형제"]].forEach(([w, ko, thing, tko]) => {
      const r = G.nak(w.replace(/^A /, "")), full = /^A /.test(w) ? "A " + r : r;
      items.push(choice(`___ van egy ${thing}.`, `${ko}에게는 ${josa(tko, "이", "가")} 있다.`, full, [w, /^A /.test(w) ? "A " + G.nal(w.slice(2)) : G.nal(w), /^A /.test(w) ? "A " + G.val(w.slice(2)) : G.val(w)], `명사 + <b>-nak/-nek</b> van: <b>${full}</b>`));
    });
    add("hu-nekem", take(items, 130));
  }

  /* ===== -val / -vel (~와 함께, ~로) ===== */
  {
    const items = [];
    const W = [["busz", "버스로", "megyek"], ["vonat", "기차로", "utazom"], ["villamos", "트램으로", "megyek"], ["metró", "지하철로", "megyek"], ["autó", "차로", "jövök"], ["bicikli", "자전거로", "járok dolgozni"], ["taxi", "택시로", "megyek haza"], ["hajó", "배로", "utazunk"], ["repülő", "비행기로", "utazom"],
      ["kés", "칼로", "vágom"], ["villa", "포크로", "eszem"], ["kanál", "숟가락으로", "eszem a levest"], ["ceruza", "연필로", "rajzolok"], ["toll", "펜으로", "írok"], ["kártya", "카드로", "fizetek"], ["készpénz", "현금으로", "fizetek"], ["ecset", "붓으로", "festek"], ["olaj", "유화 물감으로", "festek"],
      ["tej", "우유 넣어서", "kérem a kávét"], ["cukor", "설탕 넣어서", "iszom a teát"], ["citrom", "레몬 넣어서", "kérem a teát"],
      ["Anna", "안나와", "megyek moziba"], ["Péter", "페테르와", "beszélek"], ["barát", "친구와", "találkozom"], ["család", "가족과", "vacsorázom"], ["kolléga", "동료와", "ebédelek"], ["kutya", "개와", "sétálok"], ["nagymama", "할머니와", "telefonálok"]];
    W.forEach(([w, ko, rest], i) => {
      const r = G.val(w), name = /^[A-Z]/.test(w);
      const a = name ? "" : /^(barát|család|kolléga|kutya|nagymama)$/.test(w) ? "a " : "";
      const wrongs = uniq([w + G.H(w, "al", "el"), w + G.H(w, "val", "vel"), G.len(w) + G.H(w, "vel", "val"), w + w.slice(-1) + G.H(w, "el", "al"), G.nal(w), G.ban(w)]).filter((x) => x !== r);
      const VK = { megyek: "간다", utazom: "여행한다", jövök: "온다", "járok dolgozni": "출근한다", "megyek haza": "집에 간다", utazunk: "여행한다", vágom: "자른다", eszem: "먹는다", "eszem a levest": "수프를 먹는다", rajzolok: "그린다", írok: "쓴다", fizetek: "계산한다", festek: "그린다", "kérem a kávét": "커피 주세요", "iszom a teát": "차를 마신다", "kérem a teát": "차 주세요", "megyek moziba": "영화관에 간다", beszélek: "이야기한다", találkozom: "만난다", vacsorázom: "저녁을 먹는다", ebédelek: "점심을 먹는다", sétálok: "산책한다", telefonálok: "통화한다" };
      const kk = `${ko} ${VK[rest] || ""}.`;
      items.push(choice(`${cap(a)}___ ${rest}.`, kk, r, wrongs, endsV(w) ? `모음 뒤 → <b>-val/-vel</b> (a/e는 á/é로): <b>${r}</b>` : `자음 뒤 → v가 앞 자음을 닮아 <b>겹자음</b>: <b>${r}</b>`));
      items.push(write(`${cap(a)}___ ${rest}. (${w})`, kk, r, `<b>${r}</b>`));
      const person = /^(Anna|Péter|barát|család|kolléga|kutya|nagymama)$/.test(w);
      items.push(choice(`___ ${rest.split(" ")[0]}? – ${cap(a + r)}.`, `${person ? "누구와" : "무엇으로"}? – ${ko}.`, person ? "Kivel" : "Mivel", person ? ["Mivel", "Kinek", "Hol"] : ["Kivel", "Mit", "Hol"], person ? "사람 → <b>Kivel?</b> (누구와)" : "도구·수단 → <b>Mivel?</b> (무엇으로)"));
    });
    const VEL = ["velem", "veled", "vele", "velünk", "veletek", "velük"];
    const WK = ["나랑", "너랑", "그랑", "우리랑", "너희랑", "그들이랑"];
    [["Anna ___ megy moziba.", "안나는 ~ 영화관에 간다."], ["Tegnap beszéltem ___.", "어제 ~ 이야기했다."], ["Szívesen dolgozom ___.", "~ 기꺼이 일한다."], ["Mi történt ___?", "~ 무슨 일이 있었어?"]].forEach(([q, ko], qi) => {
      VEL.forEach((r, k) => {
        if (qi === 0 ? false : k === (qi === 2 ? 0 : -1)) return;
        if (qi > 0 && k === 0 && qi !== 3) return;
        items.push(choice(q, ko.replace("~", qi === 3 ? WK[k].replace("랑", "한테") : WK[k]), r, persWrong(VEL, k), `대명사 + -val/-vel → <b>${r}</b>`));
      });
    });
    function endsV(w) { return /[aáeéiíoóöőuúüű]$/.test(w); }
    add("hu-val", take(items, 120));
  }

  /* ===== 동사 접두사 (igekötő) ===== */
  {
    const items = [];
    const PX = [["be", "a szobába", "방 안으로 들어"], ["ki", "a kertbe", "정원으로 나"], ["fel", "az emeletre", "위층으로 올라"], ["le", "a pincébe", "지하실로 내려"], ["haza", "", "집에"], ["vissza", "az irodába", "사무실로 돌아"], ["át", "a túloldalra", "건너편으로 건너"], ["el", "Bécsbe", "빈으로 떠나"]];
    const ALLP = PX.map((x) => x[0]);
    const MEGY = G.IRR.megy, JON = G.IRR["jön"];
    PX.forEach(([px, comp, ko], i) => P6.forEach((p, pi) => {
      const go = px === "el" || pi % 2 === 0, f = (go ? MEGY : JON)[p.k];
      const kk = px === "haza" ? `${p.ko} 집에 ${go ? "간다" : "온다"}.` : px === "el" ? `${p.ko} 빈으로 떠난다.` : `${p.ko} ${ko}${go ? "간다" : "온다"}.`;
      if (pi % 3 === 0) items.push(write(`${cap(p.hu)} ___${comp ? " " + comp : ""}. (${kk.replace(/^\S+ /, "").replace(/\.$/, "")})`, kk, px + f, `접두사 + 동사는 붙여 써요: <b>${px}${f}</b>`));
      items.push(choice(`${cap(p.hu)} ___${f}${comp ? " " + comp : ""}.`, kk, px, others(ALLP, px, 3), `${{ be: "안으로", ki: "밖으로", fel: "위로", le: "아래로", haza: "집으로", vissza: "되돌아", "át": "건너서", el: "멀리, 떠나서" }[px]} → <b>${px}-</b>`));
      // 부정: 접두사가 동사 뒤로
      if ((i + pi) % 2 === 0) items.push(choice(`${cap(p.hu)} nem ___${comp ? " " + comp : ""}.`, (px === "el" ? `${p.ko} 빈으로 떠나지 않는다.` : `${p.ko} ${px === "haza" ? "집에 " : ko}${go ? "가지" : "오지"} 않는다.`), `${f} ${px}`, [`${px}${f}`, `${px} ${f}`, `${f}${px}`], `부정(nem)이 오면 접두사는 <b>동사 뒤로</b> 떨어져요: nem ${f} ${px}`));
    }));
    // 완료의 meg-
    [["Megírtam a levelet.", "Írtam egy levelet.", "편지를 다 썼다.", "meg"], ["Megettem a tortát.", "Ettem tortát.", "케이크를 다 먹었다.", "meg"], ["Megcsináltam a házi feladatot.", "Csináltam házi feladatot.", "숙제를 끝냈다.", "meg"], ["Megnéztem a filmet.", "Néztem egy filmet.", "그 영화를 (끝까지) 봤다.", "meg"], ["Megtanultam a verset.", "Tanultam verset.", "시를 다 외웠다.", "meg"], ["Megvettem a jegyet.", "Vettem jegyet.", "표를 샀다(구매 완료).", "meg"], ["Megfőztem a vacsorát.", "Főztem vacsorát.", "저녁 요리를 다 했다.", "meg"], ["Megittam a kávét.", "Ittam kávét.", "커피를 다 마셨다.", "meg"]].forEach(([full, plain, ko]) => {
      items.push(choice(`___ (완료된 일)`, ko, full, [plain, full.replace(/^Meg/, "El").replace(/^El(\w)/, (m, c) => "El" + c), full.replace(/^Meg/, "Ki")].filter((x, j, a) => a.indexOf(x) === j && x !== full), "끝까지 해낸 일 → 완료의 <b>meg-</b>"));
    });
    // 의문사·초점 → 접두사 분리
    [["Mikor jössz haza?", "언제 집에 와?", "Mikor hazajössz?"], ["Ki megy be először?", "누가 먼저 들어가?", "Ki bemegy először?"], ["Hova mész ki?", "어디로 나가?", "Hova kimész?"], ["Miért nem jössz vissza?", "왜 안 돌아와?", "Miért nem visszajössz?"], ["Mit írsz meg?", "뭘 다 써?", "Mit megírsz?"], ["Ki ment el?", "누가 떠났어?", "Ki elment?"]].forEach(([r, ko, w]) => {
      items.push(choice("___", ko, r, [w], "의문사가 동사 앞에 오면 접두사는 <b>동사 뒤로</b>"));
    });
    add("hu-igekoto", take(items, 140));
  }

  /* ===== 조동사: tud, akar, szeretne, kell, lehet ===== */
  {
    const items = [];
    const TUD = G.present("tud"), AKAR = ["akarok", "akarsz", "akar", "akarunk", "akartok", "akarnak"], SZ = ["szeretnék", "szeretnél", "szeretne", "szeretnénk", "szeretnétek", "szeretnének"];
    const ACT = [["úszni", "수영하", "수영할"], ["főzni", "요리하", "요리할"], ["táncolni", "춤추", "춤출"], ["autót vezetni", "운전하", "운전할"], ["magyarul beszélni", "헝가리어로 말하", "헝가리어로 말할"], ["zongorázni", "피아노를 치", "피아노를 칠"], ["festeni", "그림을 그리", "그림을 그릴"], ["korcsolyázni", "스케이트를 타", "스케이트를 탈"]];
    ACT.forEach(([a, ko, can], i) => P.forEach((p, pi) => {
      if ((i + pi) % 2) return;
      items.push(choice(`${cap(p.hu)} ___ ${a}.`, `${p.ko} ${can} 줄 안다.`, TUD[p.k], persWrong(TUD, p.k), `할 줄 안다 = <b>tud</b> + 동사원형`));
      items.push(choice(`${cap(p.hu)} ___ ${a}.`, `${p.ko} ${ko}고 ${/^(나|우리|너)/.test(p.ko) ? "싶다" : "싶어 한다"}.`, AKAR[p.k], persWrong(AKAR, p.k), `원하다 = <b>akar</b> + 동사원형`));
      items.push(choice(`${cap(p.hu)} ___ ${a}.`, `${p.ko} ${ko}고 싶어${/^너/.test(p.ko) ? "" : /^(당신|여러분)/.test(p.ko) ? " 하세요" : /^그/.test(p.ko) ? " 해요" : "요"}. (공손)`, SZ[p.k], persWrong(SZ, p.k), `공손하게 '~하고 싶어요' = <b>szeretne</b> (조건법)`));
    }));
    // 의미 고르기
    [["Itt nem ___ dohányozni.", "여기서는 담배를 피우면 안 된다.", "szabad", ["kell", "tud", "akar"], "허락 → <b>szabad</b> (nem szabad = 하면 안 된다)"], ["Holnap korán ___ kelni.", "내일 일찍 일어나야 한다.", "kell", ["szabad", "tud", "lehet"], "의무 → <b>kell</b>"], ["___ itt kártyával fizetni?", "여기 카드로 계산할 수 있어요?", "Lehet", ["Kell", "Szabad", "Tud"], "가능 → <b>lehet</b>"], ["Nem ___ sietni, van időnk.", "서두를 필요 없어, 시간 있어.", "kell", ["lehet", "szabad", "akar"], "필요 없다 → nem <b>kell</b>"], ["A múzeumban nem ___ fényképezni.", "박물관에서는 사진 찍으면 안 된다.", "szabad", ["kell", "tud", "akar"], "금지 → nem <b>szabad</b>"], ["Hol ___ jegyet venni?", "표는 어디서 살 수 있어요?", "lehet", ["kell", "szabad", "tud"], "일반적 가능 → <b>lehet</b>"], ["Minden nap ___ gyógyszert szednem? – Igen.", "매일 약을 먹어야 해요? – 네.", "kell", ["lehet", "szabad", "akar"], "의무 → <b>kell</b>"], ["Egy kávét ___.", "커피 한 잔 주세요. (공손)", "szeretnék", ["akarok", "kell", "tudok"], "주문할 때는 공손하게 <b>szeretnék</b>"]].forEach(([q, ko, r, w, e]) => {
      items.push(choice(q, ko, r, w, e));
      items.push(write(q, ko, r, e));
    });
    add("hu-modal", take(items, 140));
  }

  /* ===== 시간 표현 ===== */
  {
    const items = [];
    const HR = [[1, "egykor"], [2, "kettőkor"], [3, "háromkor"], [4, "négykor"], [5, "ötkor"], [6, "hatkor"], [7, "hétkor"], [8, "nyolckor"], [9, "kilenckor"], [10, "tízkor"], [11, "tizenegykor"], [12, "tizenkettőkor"]];
    HR.forEach(([h, r], i) => {
      const base = r.replace(/kor$/, "");
      items.push(choice(`A film ___ kezdődik. (${h}시)`, `영화는 ${h}시에 시작한다.`, r, [base + "kör", base + "kar", base + "ban", base].filter((x) => x !== r), `몇 시에 → <b>-kor</b> (모음조화 없음): <b>${r}</b>`));
      if (i % 2) items.push(write(`___ találkozunk. (${h}시에)`, `${h}시에 만나자.`, cap(r), `<b>${cap(r)}</b>`));
    });
    [["fél nyolckor", "7시 반에"], ["fél tízkor", "9시 반에"], ["fél háromkor", "2시 반에"], ["fél hatkor", "5시 반에"], ["fél egykor", "12시 반에"], ["negyed kilenckor", "8시 15분에"], ["háromnegyed hétkor", "6시 45분에"], ["negyed ötkor", "4시 15분에"]].forEach(([r, ko]) => {
      const [x, h] = r.split(" ");
      items.push(choice(`A vonat ${x} ___ indul.`, `기차는 ${ko} 출발한다.`, h, [h.replace(/kor$/, ""), h.replace(/kor$/, "ban"), h.replace(/kor$/, "kör")], `'반'은 <b>다음 시각</b> 기준: fél nyolc = 7시 반 → <b>${r}</b>`));
      items.push(choice(`A vonat ___ indul.`, `기차는 ${ko} 출발한다.`, r, uniq([r.replace(/^fél (\S+)/, (m, w) => "fél " + w), "fél " + ({ "7시 반에": "hétkor", "9시 반에": "kilenckor", "2시 반에": "kettőkor", "5시 반에": "ötkor", "12시 반에": "tizenkettőkor" }[ko] || "hatkor"), r.replace(/kor$/, ""), r.replace(/^(\S+) /, "$1 után ")]).filter((x) => x !== r), `헝가리어 시간: fél 8 = 7:30, negyed 9 = 8:15, háromnegyed 7 = 6:45 → <b>${r}</b>`));
    });
    const DAY = [["hétfő", "hétfőn", "월요일"], ["kedd", "kedden", "화요일"], ["szerda", "szerdán", "수요일"], ["csütörtök", "csütörtökön", "목요일"], ["péntek", "pénteken", "금요일"], ["szombat", "szombaton", "토요일"], ["vasárnap", "vasárnap", "일요일"]];
    DAY.forEach(([d, r, ko]) => {
      ["Dolgozom", "Moziba megyek", "Úszni megyünk", "Zárva van a múzeum", "Piacra megyünk", "Magyaróra van"].forEach((s, si) => {
        items.push(choice(`${s} ___.`.replace(/^(\w+)/, "$1"), `${ko}에 ${["일한다", "영화관에 간다", "수영하러 간다", "박물관이 문을 닫는다", "시장에 간다", "헝가리어 수업이 있다"][si]}.`, r, uniq([d, d + "ben", G.ban(d), G.on(d), d + "n", G.on(d) + "n"]).filter((x) => x !== r), d === "vasárnap" ? "vasárnap 은 어미 없이 그대로" : `요일에 → <b>-n/-on/-en/-ön</b>: <b>${r}</b>`));
      });
    });
    const MON = ["január", "február", "március", "április", "május", "június", "július", "augusztus", "szeptember", "október", "november", "december"];
    MON.forEach((m, i) => {
      const r = G.ban(m);
      items.push(choice(`${cap(r === r ? "___" : "")} születtem.`.replace(/^___/, "___"), `나는 ${i + 1}월에 태어났다.`, cap(r), [cap(G.on(m)), cap(m), cap(G.ba(m))].filter((x) => x !== cap(r)), `달에 → <b>-ban/-ben</b>: <b>${r}</b>`));
      if (i % 3 === 0) items.push(write(`___ Koreába utazom. (${i + 1}월에)`, `${i + 1}월에 한국에 간다.`, cap(r), `<b>${cap(r)}</b>`));
    });
    [["tavasz", "tavasszal", "봄"], ["nyár", "nyáron", "여름"], ["ősz", "ősszel", "가을"], ["tél", "télen", "겨울"]].forEach(([s, r, ko]) => {
      ["sok a virág", "a Balatonra megyünk", "esik az eső", "síelni megyek"].forEach((rest, ri) => items.push(choice(`___ ${rest}.`, `${ko}에는 ${["꽃이 많다", "발라톤에 간다", "비가 온다", "스키 타러 간다"][ri]}.`, cap(r), ["Tavasszal", "Nyáron", "Ősszel", "Télen"].filter((x) => x !== cap(r)), `${ko}에 → <b>${r}</b> (불규칙하게 외워요)`)));
    });
    // 전에 / 부터
    [["két éve", "2년 전에", "éve"], ["három napja", "사흘 전에", "napja"], ["egy hete", "일주일 전에", "hete"], ["öt perce", "5분 전에", "perce"], ["két hónapja", "두 달 전에", "hónapja"]].forEach(([r, ko]) => {
      const [n, u] = r.split(" ");
      items.push(choice(`${cap(n)} ___ érkeztem Budapestre.`, `${ko} 부다페스트에 도착했다.`, u, uniq([u.replace(/j?[ae]$/, ""), u.replace(/j?[ae]$/, "") + "ban", u.replace(/j?[ae]$/, "") + "kor", u + "n"]).filter((x) => x !== u), `'~ 전에' → 시간 + <b>-ja/-je/-a/-e</b>: ${r}`));
    });
    add("hu-ido", take(items, 140));
  }

  /* ===== 비교급·최상급 ===== */
  {
    const items = [];
    const CMP = [["nagy", "nagyobb", "크다"], ["kicsi", "kisebb", "작다"], ["jó", "jobb", "좋다"], ["szép", "szebb", "예쁘다"], ["sok", "több", "많다"], ["drága", "drágább", "비싸다"], ["olcsó", "olcsóbb", "싸다"], ["gyors", "gyorsabb", "빠르다"], ["lassú", "lassabb", "느리다"], ["magas", "magasabb", "높다"], ["hideg", "hidegebb", "차갑다"], ["meleg", "melegebb", "따뜻하다"], ["új", "újabb", "새롭다"], ["fiatal", "fiatalabb", "젊다"], ["idős", "idősebb", "나이가 많다"], ["könnyű", "könnyebb", "쉽다"], ["nehéz", "nehezebb", "어렵다"], ["hosszú", "hosszabb", "길다"], ["rövid", "rövidebb", "짧다"], ["okos", "okosabb", "똑똑하다"], ["érdekes", "érdekesebb", "재미있다"], ["finom", "finomabb", "맛있다"], ["közel", "közelebb", "가깝다"], ["kedves", "kedvesebb", "친절하다"], ["erős", "erősebb", "강하다"], ["boldog", "boldogabb", "행복하다"], ["csendes", "csendesebb", "조용하다"], ["fontos", "fontosabb", "중요하다"], ["híres", "híresebb", "유명하다"], ["tiszta", "tisztább", "깨끗하다"]];
    const PAIR = [["Budapest", "Szeged", "부다페스트", "세게드"], ["Péter", "Anna", "페테르", "안나"], ["a vonat", "a busz", "기차", "버스"], ["ez a könyv", "az a könyv", "이 책", "저 책"], ["a kávé", "a tea", "커피", "차"], ["a tél", "az ősz", "겨울", "가을"]];
    CMP.forEach(([a, c, ko], i) => {
      const S = /젊다|나이|똑똑|친절/.test(ko) ? ["이 사람이", "저 사람보다"] : ["이게", "저것보다"];
      const wr = uniq([a, a + "bb", a + "abb", a + "ebb", G.len(a) + "bb", "leg" + c]).filter((w) => w !== c);
      items.push(choice(`Ez ___, mint az.`, `${S[0]} ${S[1]} 더 ${ko}.`, c, wr, `비교급 <b>-bb</b> (+ mint '~보다'): <b>${c}</b>${["kicsi", "jó", "szép", "sok", "lassú", "nehéz", "hosszú"].includes(a) ? " (불규칙)" : ""}`));
      items.push(choice(`Ez a ___.`, `${S[0]} 가장 ${ko}.`, "leg" + c, uniq(["leg" + a, c, a + "leg", "leg" + a + "bb"]).filter((w) => w !== "leg" + c), `최상급 = <b>leg-</b> + 비교급: <b>leg${c}</b>`));
      items.push(choice(`Ez sokkal ___.`, `${S[0]} 훨씬 더 ${ko}.`, c, wr, `sokkal(훨씬) + 비교급: <b>${c}</b>`));
      if (i % 3 === 0) items.push(write(`Ez ___, mint az. (${a})`, `${S[0]} ${S[1]} 더 ${ko}.`, c, `<b>${c}</b>`));
      if (i % 3 === 1) items.push(write(`Ez a ___. (${a}, 가장)`, `${S[0]} 가장 ${ko}.`, "leg" + c, `<b>leg${c}</b>`));
    });
    // mint ↔ -nál/-nél
    [["Péter magasabb ___.", "페테르는 안나보다 키가 크다.", "Annánál", ["Annával", "Annában", "Annának"]], ["A vonat gyorsabb ___.", "기차가 버스보다 빠르다.", "a busznál", ["a busszal", "a buszban", "a busznak"]], ["Szöul nagyobb ___.", "서울이 부다페스트보다 크다.", "Budapestnél", ["Budapesten", "Budapesttel", "Budapestnek"]], ["A kávé drágább ___.", "커피가 차보다 비싸다.", "a teánál", ["a teával", "a teában", "a teának"]]].forEach(([q, ko, r, w]) => items.push(choice(q, ko, r, w, `'~보다' = mint … 또는 <b>-nál/-nél</b>: ${r}`)));
    add("hu-hasonlitas", take(items, 120));
  }

  /* ===== 후치사 ===== */
  {
    const items = [];
    const PP = [["előtt", "앞에"], ["mögött", "뒤에"], ["mellett", "옆에"], ["alatt", "아래에"], ["fölött", "위에 (떨어져서)"], ["között", "사이에"], ["körül", "주위에"], ["után", "후에"], ["nélkül", "없이"], ["helyett", "대신"]];
    const ALLPP = PP.map((x) => x[0]);
    const PLC = [["a ház", "집", "Az autó", "차는"], ["az iskola", "학교", "A buszmegálló", "버스 정류장은"], ["a bank", "은행", "A kávézó", "카페는"], ["az asztal", "책상", "A macska", "고양이는"], ["a templom", "교회", "A szobor", "조각상은"], ["a park", "공원", "A múzeum", "박물관은"], ["a posta", "우체국", "A pékség", "빵집은"]];
    [["A macska", "az asztal", "alatt", "고양이는 책상 아래에 있다."], ["A lámpa", "az asztal", "fölött", "램프는 책상 위에 (매달려) 있다."], ["A cipő", "az ágy", "alatt", "신발은 침대 밑에 있다."], ["A kép", "a kanapé", "fölött", "그림은 소파 위에 걸려 있다."], ["A kulcs", "a könyv", "alatt", "열쇠는 책 밑에 있다."], ["A felhők", "a város", "fölött", "구름이 도시 위에 있다."]].forEach(([sub, x, r, ko]) => {
      items.push(choice(`${sub} ${x} ___ ${sub === "A felhők" ? "vannak" : "van"}.`, ko, r, others(ALLPP.slice(0, 7), r, 3), `<b>${r}</b>`));
      items.push(write(`${sub} ${x} ___ ${sub === "A felhők" ? "vannak" : "van"}.`, ko, r, `<b>${r}</b>`));
    });
    PP.slice(0, 3).forEach(([pp, ko]) => PLC.forEach(([x, xk, s, sk]) => {
      items.push(choice(`${s} ${x} ___ van.`, `${sk} ${xk} ${ko} 있다.`, pp, others(ALLPP.slice(0, 7), pp, 3), `${ko.replace(/ \(.*\)/, "")} → <b>${pp}</b> (명사 <b>뒤</b>에 따로 써요)`));
    }));
    [["A bank és a posta ___ van a kávézó.", "카페는 은행과 우체국 사이에 있다.", "között"], ["Az óra ___ találkozunk.", "수업 후에 만나자.", "után"], ["Cukor ___ iszom a kávét.", "커피는 설탕 없이 마셔.", "nélkül"], ["Kávé ___ teát kérek.", "커피 대신 차 주세요.", "helyett"], ["A ház ___ sok virág van.", "집 주위에 꽃이 많다.", "körül"], ["Vacsora ___ sétálunk.", "저녁 먹고 산책한다.", "után"], ["Szemüveg ___ nem látok semmit.", "안경 없이는 아무것도 안 보여.", "nélkül"], ["Péter ___ Anna jön.", "페테르 대신 안나가 온다.", "helyett"]].forEach(([q, ko, r]) => {
      items.push(choice(q, ko, r, others(ALLPP, r, 3), `<b>${r}</b> = ${PP.find((x) => x[0] === r)[1]}`));
      items.push(write(q, ko, r, `<b>${r}</b>`));
    });
    // 어디로? → elé · mögé · mellé · alá · fölé
    const DIR = [["elé", "앞에", "előtt"], ["mögé", "뒤에", "mögött"], ["mellé", "옆에", "mellett"], ["alá", "아래에", "alatt"], ["fölé", "위에", "fölött"]];
    [["az asztal", "책상"], ["a szék", "의자"], ["az ágy", "침대"], ["a könyvespolc", "책장"], ["a lámpa", "램프"], ["az ajtó", "문"], ["a kanapé", "소파"]].forEach(([x, xk], xi) => DIR.forEach(([d, ko, st], di) => {
            items.push(choice(`Tedd a táskát ${x} ___!`, `가방을 ${xk} ${ko} 둬!`, d, uniq([st, ...others(DIR.map((z) => z[0]), d, 2)]), `'어디로?'(움직임) → <b>${d}</b> (어디에? 는 ${st})`));
    }));
    // 인칭형
    const PF = { előtt: ["előttem", "előtted", "előtte", "előttünk", "előttetek", "előttük"], mögött: ["mögöttem", "mögötted", "mögötte", "mögöttünk", "mögöttetek", "mögöttük"], mellett: ["mellettem", "melletted", "mellette", "mellettünk", "mellettetek", "mellettük"], alatt: ["alattam", "alattad", "alatta", "alattunk", "alattatok", "alattuk"], nélkül: ["nélkülem", "nélküled", "nélküle", "nélkülünk", "nélkületek", "nélkülük"] };
    const PKO = ["나", "너", "그", "우리", "너희", "그들"];
    Object.entries(PF).forEach(([pp, f]) => f.forEach((r, k) => {
      if (pp === "alatt") return;
      const nk = pp === "nélkül";
      const ko = PP.find((x) => x[0] === pp)[1].replace(/ \(.*\)/, "");
      items.push(choice(nk ? `Nem megyek el ___. (${PKO[k]} 없이)` : `Ki ül ___? (${PKO[k]} ${ko})`, nk ? `${PKO[k]} 없이는 안 가.` : `누가 ${PKO[k]} ${ko} 앉아 있어?`, r, [pp + " " + ["én", "te", "ő", "mi", "ti", "ők"][k], ...persWrong(f, k)].slice(0, 4), `후치사 + 인칭 어미: <b>${r}</b> (${pp} ${["én", "te", "ő", "mi", "ti", "ők"][k]} ✗)`));
    }));
    add("hu-nevutok", take(items, 140));
  }
})();
