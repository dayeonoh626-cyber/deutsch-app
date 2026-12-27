/* 프랑스어 문법 문제 은행 — A1 추가 (가벼운학습지 A1 2·7·8·11~13주차 범위) */
(function () {
  const G = window.GG;
  const { add, choice, write, take, cap, others, josa, uniq, P, vowel, present, IRR, PHR, N } = G;

  /* ===== 나라 이름 앞 전치사 · 국적 (2주차) ===== */
  {
    // [나라, 성(m/f/pl), 한국어, 국적 남성, 국적 여성]
    const C = [
      ["France", "f", "프랑스", "français", "française"], ["Corée", "f", "한국", "coréen", "coréenne"], ["Japon", "m", "일본", "japonais", "japonaise"],
      ["Chine", "f", "중국", "chinois", "chinoise"], ["Allemagne", "f", "독일", "allemand", "allemande"], ["Espagne", "f", "스페인", "espagnol", "espagnole"],
      ["Italie", "f", "이탈리아", "italien", "italienne"], ["Canada", "m", "캐나다", "canadien", "canadienne"], ["États-Unis", "pl", "미국", "américain", "américaine"],
      ["Brésil", "m", "브라질", "brésilien", "brésilienne"], ["Mexique", "m", "멕시코", "mexicain", "mexicaine"], ["Angleterre", "f", "영국", "anglais", "anglaise"],
      ["Portugal", "m", "포르투갈", "portugais", "portugaise"], ["Hongrie", "f", "헝가리", "hongrois", "hongroise"], ["Russie", "f", "러시아", "russe", "russe"],
      ["Belgique", "f", "벨기에", "belge", "belge"], ["Suisse", "f", "스위스", "suisse", "suisse"], ["Vietnam", "m", "베트남", "vietnamien", "vietnamienne"],
      ["Maroc", "m", "모로코", "marocain", "marocaine"], ["Pays-Bas", "pl", "네덜란드", "néerlandais", "néerlandaise"], ["Iran", "m", "이란", "iranien", "iranienne"],
    ];
    const CITY = [["Paris", "파리"], ["Séoul", "서울"], ["Tokyo", "도쿄"], ["Londres", "런던"], ["Rome", "로마"], ["Berlin", "베를린"], ["Budapest", "부다페스트"], ["Lyon", "리옹"]];
    const vw = (w) => vowel(w) && !/^Hongr/.test(w); // Hongrie 는 h 유음: de Hongrie
    const to = (c) => (c[1] === "pl" ? "aux" : c[1] === "f" || vw(c[0]) ? "en" : "au");
    const from = (c) => (c[1] === "pl" ? "des" : c[1] === "f" ? (vw(c[0]) ? "d'" : "de") : vw(c[0]) ? "d'" : "du");
    const why = (c) => (c[1] === "pl" ? "복수 나라 → <b>aux</b>" : c[1] === "f" ? "여성 나라(-e로 끝남) → <b>en</b>" : vw(c[0]) ? "모음으로 시작하는 남성 나라 → <b>en</b>" : "남성 나라 → <b>au</b>");
    const items = [];
    C.forEach((c, i) => {
      const t = to(c);
      items.push(choice(`J'habite ___ ${c[0]}.`, `나는 ${c[2]}에 산다.`, t, ["en", "au", "aux", "à"].filter((x) => x !== t), why(c)));
      items.push(choice(`Cet été, nous allons ___ ${c[0]}.`, `이번 여름에 우리는 ${c[2]}에 간다.`, t, ["en", "au", "aux", "à"].filter((x) => x !== t), why(c)));
      const f = from(c);
      items.push(choice(`Il vient ___${f.endsWith("'") ? "" : " "}${c[0]}.`, `그는 ${c[2]}에서 왔다.`, f, ["de", "d'", "du", "des"].filter((x) => x !== f), `~에서 오다: 여성 → de, 남성 → du, 복수 → des, 모음 앞 → d' → <b>${f}</b>`));
      const p = [P[3], P[4], P[7], P[8]][i % 4];
      const nat = p.g === "f" ? c[4] : c[3], natPl = p.pl ? (/s$/.test(nat) ? nat : nat + "s") : nat;
      const est = p.pl ? "sont" : "est";
      items.push(choice(`${cap(p.fr)} ${est} ___.`, `${p.ko} ${c[2]} 사람이다.`, natPl, uniq([c[3], c[4], c[3] + (/s$/.test(c[3]) ? "" : "s"), c[4] + "s"]).filter((x) => x !== natPl).slice(0, 3), `국적은 주어의 성·수에 맞춰요 (소문자): <b>${natPl}</b>`));
      if (i % 2 === 0) items.push(write(`Je travaille ___ ${c[0]}.`, `나는 ${c[2]}에서 일한다.`, t, why(c)));
    });
    CITY.forEach(([ci, ko]) => {
      items.push(choice(`Je suis ___ ${ci}.`, `나는 ${ko}에 있다.`, "à", ["en", "au", "aux"], "도시 이름 앞 → 항상 <b>à</b>"));
      items.push(write(`Elle habite ___ ${ci}.`, `그녀는 ${ko}에 산다.`, "à", "도시 → <b>à</b>"));
    });
    [["Tu es ___ ?", "coréenne", ["coréen", "Coréenne", "coréens"], "너 한국 여자야?", "국적 형용사는 <b>소문자</b>, 여성 -enne"],
     ["Les ___ aiment le fromage.", "Français", ["français", "Française", "France"], "프랑스 사람들은 치즈를 좋아한다.", "사람을 가리키는 명사는 <b>대문자</b>: les Français"],
     ["Je parle ___.", "français", ["Français", "française", "France"], "나는 프랑스어를 한다.", "언어 이름은 <b>소문자 남성</b>: le français"],
     ["Il est ___ Japon.", "au", ["en", "à", "du"], "그는 일본에 있다.", "Japon(m) → <b>au</b>"],
     ["Nous rentrons ___ Corée demain.", "en", ["au", "à la", "à"], "우리는 내일 한국에 돌아간다.", "Corée(f) → <b>en</b>"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-pays", take(items, 130));
  }

  /* ===== 강세형 인칭대명사 (7주차) ===== */
  {
    const T = [["moi", "나", "je"], ["toi", "너", "tu"], ["lui", "그", "il"], ["elle", "그녀", "elle"], ["nous", "우리", "nous"], ["vous", "당신", "vous"], ["eux", "그들", "ils"], ["elles", "그녀들", "elles"]];
    const OBJ = { moi: "me", toi: "te", lui: "le", elle: "la", nous: "nous", vous: "vous", eux: "les", elles: "les" };
    // [문장, 한국어(%=대상), 뺄 대명사]
    const S = [
      ["Ce cadeau est pour ___.", (k) => `이 선물은 ${josa(k, "을", "를")} 위한 거야.`, []],
      ["Ce soir, je dîne chez ___.", (k) => `오늘 저녁 나는 ${k}네 집에서 먹는다.`, ["moi"]],
      ["Tu viens avec ___ ?", (k) => `${josa(k, "이랑", "랑")} 같이 갈래?`, ["toi", "vous"]],
      ["On part sans ___ ?", (k) => `${k} 없이 떠날까?`, ["nous"]],
      ["Je m'assois devant ___.", (k) => `나는 ${k === "너" ? "네" : k} 앞에 앉는다.`, ["moi"]],
      ["Je pense souvent à ___.", (k) => `나는 자주 ${josa(k, "을", "를")} 생각한다.`, ["moi"]],
      ["Ce sac est à ___.", (k) => `이 가방은 ${{ 나: "내", 너: "네", 그: "그 사람" }[k] || k} 거야.`, []],
      ["Paul est assis derrière ___.", (k) => `폴은 ${{ 나: "내", 너: "네" }[k] || k} 뒤에 앉아 있다.`, ["lui"]],
      ["— Qui est là ? — C'est ___ !", (k) => `— 누구세요? — ${josa(k, "이야", "야")}!`, []],
    ];
    const items = [];
    S.forEach(([q, ko, skip], si) => T.forEach(([t, k, subj], ti) => {
      if (skip.includes(t)) return;
      if ((si + ti) % 2 === 0) items.push(write(q, ko(k) + ` (${k})`, t, `전치사·c'est·que 뒤에는 강세형 → <b>${t}</b>`));
      items.push(choice(q, ko(k), t, uniq([subj, OBJ[t]]).filter((x) => x !== t).concat(others(T.map((x) => x[0]), t, 2)).slice(0, 3), `전치사(avec, pour, chez…)·c'est·que 뒤에는 강세형 → <b>${t}</b> (${subj} ✗)`));
    }));
    [["J'adore le café. — ___ !", "Moi aussi", ["Moi non plus", "Je aussi", "Moi non"], "나 커피 정말 좋아해. — 나도!", "긍정에 '나도' → <b>Moi aussi</b>"],
     ["Je n'aime pas le froid. — ___ !", "Moi non plus", ["Moi aussi", "Je non plus", "Moi pas aussi"], "추운 거 싫어. — 나도!", "부정에 '나도 (안 해)' → <b>Moi non plus</b>"],
     ["___, je préfère le thé.", "Moi", ["Je", "Me", "Mon"], "나는 말이야, 차가 더 좋아.", "주어를 강조할 때 문장 앞에 강세형 → <b>Moi</b>, je …"],
     ["___, il est français et elle, elle est belge.", "Lui", ["Il", "Le", "Son"], "그는 프랑스인이고 그녀는 벨기에인이다.", "강조 → <b>Lui</b>, il …"],
     ["Et ___ ? Tu vas bien ?", "toi", ["tu", "te", "ton"], "너는? 잘 지내?", "'너는?' → Et <b>toi</b> ?"],
     ["Je suis fatiguée. — Et ___, Paul ?", "toi", ["tu", "lui", "vous"], "나 피곤해. — 폴, 너는?", "Et <b>toi</b> ?"],
     ["Ils habitent chez ___ parents. — Non, chez ___ !", "eux", ["ils", "leur", "les"], "걔들 부모님 집에 살아? — 아니, 자기들 집에!", "그들(남성/혼성) 강세형 → <b>eux</b>"],
     ["— Qui veut un café ? — ___ !", "Moi", ["Je", "Me", "Mon"], "— 커피 마실 사람? — 나!", "한 단어 대답 → <b>Moi</b> !"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-toniques", take(items, 130));
  }

  /* ===== 지시형용사 ce · cet · cette · ces (8주차) ===== */
  {
    const dem = (n) => (n.g === "f" ? "cette" : n.v ? "cet" : "ce");
    const why = (n) => (n.g === "f" ? `${n.fr}(f) → <b>cette</b>` : n.v ? `모음으로 시작하는 남성 명사 → <b>cet</b>` : `${n.fr}(m) → <b>ce</b>`);
    const items = [];
    const THING = new Set(["livre", "voiture", "sac", "chaise", "clé", "stylo", "fleur", "cadeau", "vélo", "téléphone", "photo", "tableau", "robe", "manteau", "chemise", "ordinateur", "table"]);
    N.filter((n) => !["heure", "idée"].includes(n.fr)).forEach((n, i) => {
      const d = dem(n);
      items.push(choice(`Regarde ___ ${n.fr} !`, `이 ${n.ko} 좀 봐!`, d, ["ce", "cet", "cette", "ces"].filter((x) => x !== d), why(n)));
      items.push(choice(`Tu aimes ___ ${n.pl} ?`, `이 ${n.ko}들 마음에 들어?`, "ces", ["ce", "cet", "cette"], "복수 → 남녀 상관없이 <b>ces</b>"));
      if (!THING.has(n.fr)) items.push(choice(`J'aime beaucoup ___ ${n.fr}.`, `나는 이 ${josa(n.ko, "이", "가")} 정말 좋다.`, d, ["ce", "cet", "cette", "ces"].filter((x) => x !== d), why(n)));
      else if (i % 2 === 0) items.push(write(`Je voudrais ___ ${n.fr}-ci, s'il vous plaît.`, `이 ${n.ko.replace(/(.)$/, (c) => { const j = (c.charCodeAt(0) - 0xac00) % 28; return c + (j && j !== 8 ? "으로" : "로"); })} 주세요.`, d, why(n)));
      else items.push(choice(`___ ${n.fr} est à qui ?`, `이 ${n.ko} 누구 거야?`, cap(d), ["Ce", "Cet", "Cette", "Ces"].filter((x) => x !== cap(d)), why(n)));
    });
    [["___ matin, j'ai cours.", "Ce", ["Cet", "Cette", "Ces"], "오늘 아침에 수업이 있다.", "ce matin = 오늘 아침"],
     ["Je suis libre ___ après-midi.", "cet", ["ce", "cette", "ces"], "오늘 오후에 시간 있어.", "après-midi(m, 모음) → <b>cet</b>"],
     ["___ semaine, je travaille beaucoup.", "Cette", ["Ce", "Cet", "Ces"], "이번 주에 일을 많이 한다.", "semaine(f) → <b>cette</b>"],
     ["On part en vacances ___ été.", "cet", ["ce", "cette", "ces"], "이번 여름에 휴가 간다.", "été(m, 모음) → <b>cet</b>"],
     ["___ année, j'apprends le français.", "Cette", ["Cet", "Ce", "Ces"], "올해 나는 프랑스어를 배운다.", "année(f) → <b>cette</b>"],
     ["Je préfère ce pull-ci à ce pull-___.", "là", ["ci", "ici", "là-bas"], "저 스웨터보다 이 스웨터가 더 좋다.", "가까운 것 -ci, 먼 것 <b>-là</b>"],
     ["___ soir, on va au cinéma ?", "Ce", ["Cette", "Cet", "Ces"], "오늘 저녁 영화 보러 갈까?", "soir(m) → <b>ce</b>"],
     ["___ jours-ci, il fait froid.", "Ces", ["Ce", "Cet", "Cette"], "요즘 춥다.", "ces jours-ci = 요즘"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-demonstratifs", take(items, 140));
  }

  /* ===== il y a · 위치 전치사 (8주차) ===== */
  {
    // [정관사 형태, 부정관사 형태, 한국어]
    const TH = [["Le chat", "un chat", "고양이"], ["Le livre", "un livre", "책"], ["Les clés", "des clés", "열쇠"], ["Le téléphone", "un téléphone", "전화기"], ["La tasse", "une tasse", "컵"], ["Le sac", "un sac", "가방"], ["Les chaussures", "des chaussures", "신발"], ["La lampe", "une lampe", "램프"], ["Le chien", "un chien", "개"]];
    // [명사, 관사, 한국어, 가능한 전치사]
    const PL = [["table", "la", "탁자", "sur sous devant derrière à_côté_de"], ["lit", "le", "침대", "sur sous devant à_côté_de"], ["chaise", "la", "의자", "sur sous devant derrière à_côté_de"], ["canapé", "le", "소파", "sur sous devant derrière à_côté_de"],
      ["fenêtre", "la", "창문", "devant à_côté_de"], ["porte", "la", "문", "devant derrière à_côté_de en_face_de"], ["armoire", "l'", "옷장", "dans sur devant à_côté_de en_face_de"], ["bureau", "le", "책상", "sur sous devant à_côté_de"], ["boîte", "la", "상자", "dans sur à_côté_de"]];
    const PK = { sur: "위에", sous: "아래에", devant: "앞에", derrière: "뒤에", dans: "안에", "à côté de": "옆에", "en face de": "맞은편에" };
    const art = (a, n) => (a === "l'" ? "l'" + n : a + " " + n);
    const deArt = (a) => (a === "le" ? "du" : a === "la" ? "de la" : "de l'");
    const items = [];
    TH.forEach(([def, ind, tk], i) => PL.forEach(([n, a, nk, preps], j) => {
      const ps = preps.split(" ").map((x) => x.replace(/_/g, " "));
      const pr = ps[(i + j) % ps.length], pl = (/^Les/.test(def) ? "sont" : "est");
      if (/de$/.test(pr)) {
        const base = pr.replace(/ de$/, ""), da = deArt(a);
        items.push(choice(`${def} ${pl} ${base} ___ ${n}.`, `${josa(tk, "이", "가")} ${nk} ${PK[pr]} 있다.`, da, ["du", "de la", "de l'", "des"].filter((x) => x !== da), `de + le → <b>du</b>, de + la / l' 는 그대로`));
      } else {
        items.push(choice(`${def} ${pl} ___ ${art(a, n)}.`, `${josa(tk, "이", "가")} ${nk} ${PK[pr]} 있다.`, pr, others(["sur", "sous", "devant", "derrière", "dans"], pr, 3), `${PK[pr].replace("에", "")} → <b>${pr}</b>`));
      }
      if ((i + j) % 4 === 0) items.push(choice(`___ ${ind} ${ps[0]} ${art(a, n)}.`, `${nk} ${PK[ps[0]]} ${josa(tk, "이", "가")} 있다.`, "Il y a", ["Il est", "C'est", "Il a"], "'~에 ~이 있다' → <b>Il y a</b> + 명사 (단수·복수 모두)"));
      if ((i + j) % 4 === 2) items.push(write(`Il y a ${ind} ___ ${art(a, n)}. (${PK[ps[0]]})`, `${nk} ${PK[ps[0]]} ${josa(tk, "이", "가")} 있다.`, ps[0], `${PK[ps[0]]} → <b>${ps[0]}</b>`));
    }));
    [["Il n'y a pas ___ lait dans le frigo.", "de", ["du", "le", "des"], "냉장고에 우유가 없다.", "부정 il n'y a pas + <b>de</b>"],
     ["Qu'est-ce qu'il y ___ dans ton sac ?", "a", ["est", "ont", "as"], "네 가방에 뭐가 있어?", "il y <b>a</b> (항상 단수)"],
     ["Il y ___ beaucoup de monde.", "a", ["ont", "sont", "est"], "사람이 많다.", "복수 명사여도 il y <b>a</b>"],
     ["La pharmacie est ___ face de la poste.", "en", ["à", "au", "de"], "약국은 우체국 맞은편에 있다.", "<b>en face de</b> = 맞은편에"],
     ["Le café est à côté ___ hôtel.", "de l'", ["du", "de la", "des"], "카페는 호텔 옆에 있다.", "hôtel(모음) → <b>de l'</b>"],
     ["La gare est loin ___ ici ?", "d'", ["de", "du", "des"], "역이 여기서 멀어요?", "loin de + ici → <b>d'</b>ici"],
     ["Il y a un parc près ___ musée.", "du", ["de", "de la", "des"], "미술관 근처에 공원이 있다.", "de + le → <b>du</b>"],
     ["Où ___ les toilettes, s'il vous plaît ?", "sont", ["est", "a", "y a"], "화장실이 어디예요?", "les toilettes(복수) → <b>sont</b>"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-lieu", take(items, 140));
  }

  /* ===== 양 표현 (7·13주차) ===== */
  {
    const items = [];
    const ADV = [["beaucoup de", "많다", "많이"], ["trop de", "너무 많다", "너무 많이"], ["peu de", "거의 없다", "조금만"], ["assez de", "충분하다", "충분히"]];
    const NOUNS = [["amis", "친구가"], ["livres", "책이"], ["travail", "일이"], ["argent", "돈이"], ["temps", "시간이"], ["touristes", "관광객이"], ["problèmes", "문제가"], ["patience", "인내심이"], ["devoirs", "숙제가"], ["vêtements", "옷이"], ["idées", "아이디어가"], ["énergie", "에너지가"]];
    NOUNS.forEach(([n, nk], i) => ADV.forEach(([adv, ak], j) => {
      if ((i + j) % 2) return;
      const de = vowel(n) ? adv.replace(/de$/, "d'") : adv;
      const sp = vowel(n) ? "" : " ";
      const subj = n === "touristes" ? "Il y a" : "J'ai";
      const kos = n === "touristes" ? `관광객이 ${ak}.` : `나는 ${nk} ${ak}.`;
      items.push(choice(`${subj} ___${sp}${n}.`, kos, de, ADV.map(([a]) => (vowel(n) ? a.replace(/de$/, "d'") : a)).filter((x) => x !== de), `${ak} → <b>${adv}</b> (뒤에 관사 없이)`));
      items.push(choice(`${subj} ${adv.replace(/ de$/, "")} ___${sp}${n}.`, kos, vowel(n) ? "d'" : "de", vowel(n) ? ["de", "des", "du"] : ["des", "du", "d'"], `양 표현 뒤에는 관사 없이 <b>de</b>${vowel(n) ? " (모음 앞 d')" : ""}`));
    }));
    // [용기, 한국어, 어울리는 것들 [프랑스어, 한국어]]
    const CONT = [
      ["une bouteille", "한 병", [["eau", "물"], ["lait", "우유"], ["vin", "와인"], ["huile", "기름"], ["jus d'orange", "오렌지 주스"]]],
      ["un verre", "한 잔", [["eau", "물"], ["vin", "와인"], ["lait", "우유"], ["jus de pomme", "사과 주스"]]],
      ["une tasse", "한 잔", [["café", "커피"], ["thé", "차"], ["chocolat chaud", "핫초코"]]],
      ["un kilo", "1킬로", [["tomates", "토마토"], ["pommes", "사과"], ["pommes de terre", "감자"], ["riz", "쌀"], ["oranges", "오렌지"], ["carottes", "당근"]]],
      ["un morceau", "한 조각", [["pain", "빵"], ["fromage", "치즈"], ["gâteau", "케이크"]]],
      ["une tranche", "한 장(얇은 조각)", [["jambon", "햄"], ["pain", "빵"]]],
      ["un paquet", "한 봉지", [["pâtes", "파스타"], ["biscuits", "과자"], ["café", "커피"]]],
      ["une douzaine", "한 다스(12개)", [["œufs", "달걀"]]],
      ["une boîte", "한 상자", [["chocolats", "초콜릿"], ["thé", "차"]]],
    ];
    CONT.forEach(([c, ck, list]) => list.forEach(([f, fk], i) => {
      const de = vowel(f) ? "d'" : "de";
      items.push(choice(`Je voudrais ${c} ___${vowel(f) ? "" : " "}${f}, s'il vous plaît.`, `${fk} ${ck} 주세요.`, de, de === "d'" ? ["de", "des", "du"] : ["du", "des", "de la"], `양 + <b>${de}</b> + 명사 (관사 없음)`));
      if (i % 2 === 0) items.push(choice(`Je voudrais ___ ${de === "d'" ? "d'" : "de "}${f}.`, `${fk} ${ck} 주세요.`, c, others(CONT.map((x) => x[0]), c, 3), `${ck} → <b>${c}</b>`));
    }));
    [["Je voudrais un peu ___ sucre.", "de", ["du", "des", "le"], "설탕 조금 주세요.", "un peu + <b>de</b>"],
     ["Il y a trop ___ monde ici.", "de", ["du", "des", "le"], "여기 사람이 너무 많다.", "trop + <b>de</b>"],
     ["Je mange ___ légumes.", "beaucoup de", ["beaucoup des", "beaucoup", "très de"], "나는 채소를 많이 먹는다.", "많이 + 명사 → <b>beaucoup de</b>"],
     ["Il travaille ___.", "beaucoup", ["beaucoup de", "très", "trop de"], "그는 일을 많이 한다.", "동사 뒤 → <b>beaucoup</b> (de 없이)"],
     ["Elle est ___ fatiguée.", "très", ["beaucoup", "beaucoup de", "trop de"], "그녀는 아주 피곤하다.", "형용사 앞 → <b>très</b> (beaucoup ✗)"],
     ["Combien ___ frères as-tu ?", "de", ["des", "du", "d'"], "형제가 몇 명이야?", "combien + <b>de</b> + 명사"],
     ["Je n'ai plus ___ argent.", "d'", ["de l'", "des", "du"], "돈이 더 없다.", "부정 + 모음 → <b>d'</b>"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-quantite", take(items, 140));
  }

  /* ===== devoir · vouloir · pouvoir · il faut · venir de (11~13주차) ===== */
  {
    const MOD = {
      devoir: [IRR.devoir.p, "해야 한다"], vouloir: [IRR.vouloir.p, "고 싶다"], pouvoir: [IRR.pouvoir.p, "수 있다"],
    };
    const STEM_FIX = { habiter: "파리에 살", vendre: "그림을 팔" };
    // 한국어 바꾸기: '본다' → 보 (원형 어간), '봤다' → 봐 (아/어 형)
    const stem = (v, k) => {
      if (STEM_FIX[v]) return STEM_FIX[v];
      if (/는다$/.test(k)) return k.slice(0, -2);
      const c = k.charCodeAt(k.length - 2);
      if (c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 === 4) return k.slice(0, -2) + String.fromCharCode(c - 4);
      return k.replace(/다$/, "");
    };
    const aeo = (k2) => { const c = k2.charCodeAt(k2.length - 2); return (c - 0xac00) % 28 === 20 ? k2.slice(0, -2) + String.fromCharCode(c - 20) : k2.replace(/다$/, ""); };
    const koOf = (m, v, k1, k2, k3) => (m === "vouloir" ? stem(v, k1) + "고 싶다" : m === "devoir" ? aeo(k2) + "야 한다" : k3.replace(/것이다$/, "수 있다"));
    const items = [];
    const VENIR = IRR.venir.p;
    PHR.filter(([v]) => !["aimer", "aller", "venir"].includes(v)).forEach(([v, c, k1, k2, k3], i) => {
      const p = P[i % 9], q = P[(i + 4) % 9], m = ["devoir", "vouloir", "pouvoir"][i % 3], m2 = ["devoir", "vouloir", "pouvoir"][(i + 1) % 3];
      const [forms] = MOD[m];
      items.push(choice(cap(`${p.fr} ___ ${v} ${c}.`), `${p.ko} ${koOf(m, v, k1, k2, k3)}.`, forms[p.k], [forms[(p.k + 1) % 6], forms[(p.k + 3) % 6], MOD[m2][0][p.k]].filter((x) => x !== forms[p.k]), `${m}: ${p.fr} → <b>${forms[p.k]}</b>, 뒤에는 동사원형`));
      items.push(choice(cap(`${q.fr} ${MOD[m2][0][q.k]} ___ ${c}.`), `${q.ko} ${koOf(m2, v, k1, k2, k3)}.`, v, [present(v)[q.k], G.pp(v), present(v)[(q.k + 3) % 6]].filter((x) => x !== v), `${m2} 뒤에는 <b>동사원형</b> → ${v}`));
      const r = P[(i + 2) % 9], vd = `${VENIR[r.k]} ${vowel(v) ? "d'" : "de "}${v}`;
      items.push(choice(cap(`${r.fr} ___ ${c}.`), `${r.ko} 방금 ${k2}.`, vd, [`${IRR.aller.p[r.k]} ${v}`, `${VENIR[r.k]} ${v}`, `${VENIR[(r.k + 1) % 6]} ${vowel(v) ? "d'" : "de "}${v}`], `'방금 ~했다' = <b>venir de</b> + 원형 (근접과거)`));
      if (i % 2 === 0) items.push(write(cap(`${p.fr} ___ ${v} ${c}. (pouvoir)`), `${p.ko} ${koOf("pouvoir", v, k1, k2, k3)}.`, MOD.pouvoir[0][p.k], `pouvoir: ${p.fr} → <b>${MOD.pouvoir[0][p.k]}</b>`));
    });
    [["___ réserver avant de venir.", "Il faut", ["Il doit", "Il fait", "On faut"], "오기 전에 예약해야 한다.", "'(누구든) ~해야 한다' → <b>Il faut</b> + 원형"],
     ["Il ___ du temps pour apprendre une langue.", "faut", ["fait", "doit", "est"], "언어를 배우려면 시간이 필요하다.", "il faut + 명사 = ~이 필요하다"],
     ["Il ne faut pas ___ ici.", "fumer", ["fume", "fumé", "fumez"], "여기서 담배 피우면 안 된다.", "il ne faut pas + 원형 = ~하면 안 된다"],
     ["Je ___ d'arriver à Paris.", "viens", ["vais", "suis", "viendrai"], "나 방금 파리에 도착했어.", "venir de = 방금 ~했다"],
     ["Elle vient ___ partir.", "de", ["à", "du", "pour"], "그녀는 방금 떠났다.", "venir <b>de</b> + 원형"],
     ["Vous ___ m'aider, s'il vous plaît ?", "pouvez", ["voulez", "devez", "pouvoir"], "좀 도와주실 수 있어요?", "공손한 부탁 → Vous <b>pouvez</b> … ?"],
     ["Je ___ un café, s'il vous plaît.", "voudrais", ["veux", "voulais", "voudrai"], "커피 한 잔 주세요.", "가게에서는 veux 보다 공손한 <b>voudrais</b>"],
     ["On ___ prendre des photos ?", "peut", ["peux", "pouvons", "pouvoir"], "사진 찍어도 돼요?", "on → 3인칭 단수 <b>peut</b>"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-modaux", take(items, 150));
  }
})();
