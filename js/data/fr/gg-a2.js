/* 프랑스어 문법 문제 은행 — A2 (fr/gg.js 의 활용 엔진을 그대로 써요) */
(function () {
  const G = window.GG;
  const { add, choice, write, take, cap, others, josa, uniq, P, sv, vowel, present, pp, auxOf, agree, imparfait, futur, conditionnel, IRR, PHR, MASS, partArt } = G;
  // 빈칸 앞 주어: je + 모음 → j'
  const pre = (p, form) => (p.fr === "je" && vowel(form) ? "j'" : p.fr + " ");
  const AV = IRR.avoir.p, ET = IRR["être"].p;
  const pcStr = (inf, p) => (auxOf(inf) === "être" ? sv(p, ET[p.k] + " " + agree(pp(inf), p)) : sv(p, AV[p.k] + " " + pp(inf)));
  const pcWrongAux = (inf, p) => (auxOf(inf) === "être" ? sv(p, AV[p.k] + " " + pp(inf)) : sv(p, ET[p.k] + " " + agree(pp(inf), p)));

  /* ===== passé composé ===== */
  {
    const items = [];
    const STATE = new Set(["aimer", "habiter"]); // '어제 ~했다'와 어울리지 않는 상태 동사
    PHR.filter(([v]) => !STATE.has(v)).forEach(([v, c, , k2], i) => {
      [P[i % 9], P[(i + 3) % 9], P[(i + 6) % 9]].forEach((p, j) => {
        const right = pcStr(v, p), aux = auxOf(v);
        const wr = [pcWrongAux(v, p), sv(p, present(v)[p.k]), sv(p, (aux === "être" ? ET : AV)[p.k] + " " + v)];
        if (aux === "être" && agree(pp(v), p) !== pp(v)) wr.unshift(sv(p, ET[p.k] + " " + pp(v)));
        const ex = aux === "être" ? `${v}는 <b>être</b>와 함께 써요 → 과거분사를 주어에 맞춰요: <b>${agree(pp(v), p)}</b>` : `avoir + 과거분사: ${v} → <b>${pp(v)}</b>`;
        if (j < 2) items.push(choice(`Hier, ___ ${c}.`, `어제 ${p.ko} ${k2}.`, right, wr.slice(0, 3), ex));
        else {
          const a = (aux === "être" ? ET : AV)[p.k];
          items.push(write(`Hier, ${pre(p, a)}${a} ___ ${c}. (${v})`, `어제 ${p.ko} ${k2}.`, aux === "être" ? agree(pp(v), p) : pp(v), ex));
        }
      });
      // 조동사 고르기
      const p = P[(i + 1) % 9];
      if (p.fr !== "je") {
        const a = auxOf(v) === "être" ? ET[p.k] : AV[p.k];
        items.push(choice(`Hier, ${p.fr} ___ ${auxOf(v) === "être" ? agree(pp(v), p) : pp(v)} ${c}.`, `어제 ${p.ko} ${k2}.`, a, [auxOf(v) === "être" ? AV[p.k] : ET[p.k], (auxOf(v) === "être" ? ET : AV)[(p.k + 2) % 6]], auxOf(v) === "être" ? `이동·변화 동사 ${v} → <b>être</b>` : `대부분의 동사 → <b>avoir</b>`));
      }
    });
    [["Je n'___ pas mangé.", "ai", ["suis", "as", "a"], "나는 안 먹었다.", "부정: ne + <b>조동사</b> + pas + 과거분사"],
     ["Elle n'est pas ___.", "venue", ["venu", "venir", "viens"], "그녀는 안 왔다.", "être 동사 → 여성 주어면 <b>-e</b>"],
     ["Nous ne sommes pas ___ hier.", "sortis", ["sorti", "sortir", "sortons"], "우리는 어제 나가지 않았다.", "nous(복수) → <b>-s</b>"],
     ["Ils ___ pris le train.", "ont", ["sont", "avons", "a"], "그들은 기차를 탔다.", "prendre는 avoir → <b>ont</b>"],
     ["Tu as ___ ce livre ?", "lu", ["lis", "lire", "lit"], "너 이 책 읽었어?", "lire → <b>lu</b>"],
     ["J'ai ___ une lettre.", "écrit", ["écrire", "écris", "écrite"], "나는 편지를 썼다.", "écrire → <b>écrit</b>"],
     ["Vous avez ___ le film ?", "vu", ["voir", "vous", "vois"], "영화 봤어요?", "voir → <b>vu</b>"],
     ["Il a ___ du sport.", "fait", ["faire", "fais", "faite"], "그는 운동을 했다.", "faire → <b>fait</b>"],
     ["Elles sont ___ à la gare.", "arrivées", ["arrivé", "arrivés", "arrivée"], "그녀들은 역에 도착했다.", "elles → <b>-es</b>"],
     ["Marie est ___ en 1998.", "née", ["né", "nés", "naît"], "마리는 1998년에 태어났다.", "naître → <b>né</b>, 여성 → née"],
     ["On a ___ un café.", "bu", ["bois", "boire", "but"], "우리는 커피를 마셨다.", "boire → <b>bu</b>"],
     ["J'ai ___ attendre.", "dû", ["du", "doit", "devoir"], "나는 기다려야 했다.", "devoir → <b>dû</b>"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-passe-compose", take(items, 150));
  }

  /* ===== imparfait ===== */
  {
    const items = [];
    PHR.forEach(([v, c, , , , k4], i) => {
      [P[i % 9], P[(i + 4) % 9], P[(i + 7) % 9]].forEach((p, j) => {
        const f = imparfait(v)[p.k];
        if (j < 2) items.push(choice(`Avant, ___ souvent ${c}.`, `예전에 ${p.ko} 자주 ${k4}.`, sv(p, f), [pcStr(v, p), sv(p, present(v)[p.k]), sv(p, imparfait(v)[(p.k + 3) % 6])], `반복된 과거 습관 → 반과거: 어간(nous ${present(v)[3]} → ${present(v)[3].replace(/ons$/, "")}) + <b>${f.slice(-4).replace(/^[^aiy]*/, "")}</b>`));
        else items.push(write(`À cette époque, ${pre(p, f)}___ ${c}. (${v})`, `그 시절 ${p.ko} ${k4}.`, f, `반과거: ${p.fr} → <b>${f}</b>`));
      });
    });
    const ETI = imparfait("être"), AVI = imparfait("avoir");
    [["Il ___ beau.", "faisait", ["a fait", "fait", "fera"], "날씨가 좋았다.", "날씨 묘사 → 반과거"],
     ["C'___ super !", "était", ["a été", "est", "sera"], "정말 좋았어!", "과거의 느낌·묘사 → <b>était</b>"],
     ["J'___ dix ans.", "avais", ["ai eu", "étais", "avait"], "나는 열 살이었다.", "나이 → avoir 반과거"],
     ["Il y ___ beaucoup de monde.", "avait", ["était", "a eu", "avais"], "사람이 많았다.", "il y a → il y <b>avait</b>"],
     ["Nous ___ très fatigués.", "étions", ["avions", "étiez", "sommes été"], "우리는 아주 피곤했다.", "être 반과거 어간 <b>ét-</b>"],
     ["Vous ___ à Lyon ?", "habitiez", ["habitez", "habitiiez", "habitaient"], "너희 리옹에 살았니?", "vous → <b>-iez</b>"],
     ["Ils ___ toujours en retard.", "étaient", ["avaient", "été", "étions"], "그들은 늘 늦었다.", "ils → <b>-aient</b>"],
     ["Tu ___ peur ?", "avais", ["étais", "avait", "as eu"], "너 무서웠어?", "avoir peur → tu <b>avais</b>"],
     ["Nous ___ des crêpes.", "mangions", ["mangeions", "mangeons", "mangeais"], "우리는 크레프를 먹곤 했다.", "nous mange-ons 이지만 -ions 앞에서 e 가 빠져요: <b>mangions</b>"],
     ["Je ___ le piano.", "commençais", ["commencais", "commençions", "commence"], "나는 피아노를 시작하던 참이었다.", "a 앞에서 c → <b>ç</b>"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    P.forEach((p) => items.push(write(`Ce jour-là, ${pre(p, ETI[p.k])}___ content${p.g === "f" ? "e" : ""}${p.pl ? "s" : ""}. (être)`, `그날 ${p.ko} 기뻤다.`, ETI[p.k], `être 반과거: <b>${ETI[p.k]}</b>`)));
    P.forEach((p) => items.push(write(`À l'époque, ${pre(p, AVI[p.k])}___ un chat. (avoir)`, `그 시절 ${p.ko} 고양이를 키웠다.`, AVI[p.k], `avoir 반과거: <b>${AVI[p.k]}</b>`)));
    add("fr-imparfait", take(items, 150));
  }

  /* ===== passé composé vs imparfait ===== */
  {
    // 배경(…하고 있었다)에 쓸 동사구의 한국어 진행형: '본다' → '보고 있었다'
    const prog = (k) => {
      if (/는다$/.test(k)) return k.slice(0, -2) + "고 있었다";
      const c = k.charCodeAt(k.length - 2);
      if (c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 === 4) return k.slice(0, -2) + String.fromCharCode(c - 4) + "고 있었다";
      return k.replace(/다$/, "고 있었다");
    };
    const BG = new Set(["travailler", "regarder", "écouter", "manger", "cuisiner", "attendre", "faire", "lire", "écrire", "dormir", "dessiner", "jouer", "étudier", "boire", "parler"]);
    const EV = [
      ["le téléphone", "a sonné", "sonnait", "sonne", "전화가 울렸을 때"], ["Paul", "est arrivé", "arrivait", "arrive", "폴이 도착했을 때"],
      ["ma mère", "a appelé", "appelait", "appelle", "엄마가 전화했을 때"], ["il", "a commencé à pleuvoir", "commençait à pleuvoir", "commence à pleuvoir", "비가 오기 시작했을 때"],
      ["le bus", "est parti", "partait", "part", "버스가 떠났을 때"], ["mon ami", "a frappé à la porte", "frappait à la porte", "frappe à la porte", "친구가 문을 두드렸을 때"],
      ["la lumière", "s'est éteinte", "s'éteignait", "s'éteint", "불이 꺼졌을 때"],
    ];
    const items = [];
    PHR.filter(([v]) => BG.has(v)).forEach(([v, c, k1, k2, , k4], i) => {
      const ev = EV[i % EV.length], ev2 = EV[(i + 3) % EV.length];
      const p = P[i % 9], q = P[(i + 5) % 9], r = P[(i + 2) % 9];
      const f = imparfait(v)[p.k];
      items.push(choice(`___ ${c} quand ${ev[0]} ${ev[1]}.`, `${ev[4]} ${p.ko} ${prog(k1)}.`, sv(p, f), [pcStr(v, p), sv(p, present(v)[p.k]), sv(p, futur(v)[p.k])], "진행 중이던 배경(…하고 있었다) → <b>반과거</b>, 끼어든 사건 → 복합과거"));
      items.push(choice(cap(`${sv(q, imparfait(v)[q.k])} ${c} quand ${ev2[0]} ___.`), `${ev2[4]} ${q.ko} ${prog(k1)}.`, ev2[1], [ev2[2], ev2[3]], "갑자기 일어난 한 번의 사건 → <b>복합과거</b>"));
      items.push(write(`Hier soir, ${pre(r, imparfait(v)[r.k])}___ ${c} quand ${ev[0]} ${ev[1]}. (${v})`, `어젯밤 ${ev[4]} ${r.ko} ${prog(k1)}.`, imparfait(v)[r.k], `배경 → 반과거 <b>${imparfait(v)[r.k]}</b>`));
    });
    PHR.forEach(([v, c, , k2, , k4], i) => {
      const p = P[(i + 1) % 9], q = P[(i + 6) % 9];
      if (!["aimer", "habiter"].includes(v)) items.push(choice(`Hier, ___ ${c}.`, `어제 ${p.ko} ${k2}.`, pcStr(v, p), [sv(p, imparfait(v)[p.k]), sv(p, present(v)[p.k])], "'어제' 한 번 끝난 일 → <b>복합과거</b>"));
      items.push(choice(`Avant, ___ ${c} tous les week-ends.`, `예전에 ${q.ko} 주말마다 ${k4}.`, sv(q, imparfait(v)[q.k]), [pcStr(v, q), sv(q, present(v)[q.k])], "'예전에는 ~마다' 반복된 습관 → <b>반과거</b>"));
    });
    add("fr-pc-imparfait", take(items, 150));
  }

  /* ===== pronoms COD / COI ===== */
  {
    const items = [];
    // [tu, je, vous, nous, 질문 한국어, 대답 한국어, 목적어들 [프랑스어, 대명사, 한국어]]
    const COD = [
      ["regardes", "regarde", "regardez", "regardons", "보니", "봐", [["le film", "le", "그 영화"], ["la série", "la", "그 드라마"], ["les photos", "les", "그 사진들"]]],
      ["prends", "prends", "prenez", "prenons", "타니", "타", [["le bus", "le", "버스"], ["la voiture", "la", "차"], ["le métro", "le", "지하철"]]],
      ["cherches", "cherche", "cherchez", "cherchons", "찾니", "찾아", [["le sac", "le", "그 가방"], ["la clé", "la", "열쇠"], ["les lunettes", "les", "안경"]]],
      ["lis", "lis", "lisez", "lisons", "읽니", "읽어", [["le journal", "le", "신문"], ["la lettre", "la", "그 편지"], ["les messages", "les", "메시지들"]]],
      ["finis", "finis", "finissez", "finissons", "끝내니", "끝내", [["le travail", "le", "그 일"], ["la soupe", "la", "수프"], ["les devoirs", "les", "숙제"]]],
      ["vends", "vends", "vendez", "vendons", "파니", "팔아", [["le vélo", "le", "자전거"], ["la maison", "la", "집"], ["les tableaux", "les", "그림들"]]],
      ["portes", "porte", "portez", "portons", "입니", "입어", [["le manteau", "le", "코트"], ["la robe", "la", "그 원피스"], ["les bottes", "les", "부츠"]]],
      ["connais", "connais", "connaissez", "connaissons", "아니", "알아", [["Paul", "le", "폴"], ["Marie", "la", "마리"], ["les voisins", "les", "이웃들"]]],
      ["prépares", "prépare", "préparez", "préparons", "준비하니", "준비해", [["le dîner", "le", "저녁"], ["la salade", "la", "샐러드"], ["les valises", "les", "여행 가방"]]],
      ["fais", "fais", "faites", "faisons", "하니", "해", [["le ménage", "le", "청소"], ["la cuisine", "la", "요리"], ["les courses", "les", "장보기"]]],
      ["vois", "vois", "voyez", "voyons", "보니", "봐", [["la tour Eiffel", "la", "에펠탑"], ["le bateau", "le", "배"], ["les étoiles", "les", "별들"]]],
    ];
    const CODO = ["le", "la", "les", "lui", "leur"];
    COD.forEach(([tu, je, vo, no, kq, ka, objs], i) => objs.forEach(([o, pr, ko], j) => {
      items.push(choice(`— Tu ${tu} ${o} ? — Oui, je ___ ${je}.`, `— ${ko} ${kq}? — 응, ${ka}.`, pr, others(CODO, pr, 3), `${o} = 직접목적어(을/를) → <b>${pr}</b>, 동사 앞에 놓아요`));
      if ((i + j) % 2 === 0) items.push(choice(`— Vous ${vo} ${o} ? — Non, nous ne ___ ${no} pas.`, `— ${ko} ${kq}? — 아니, 우리는 안 ${ka}.`, pr, others(CODO, pr, 3), `부정문: ne + <b>${pr}</b> + 동사 + pas`));
      else items.push(write(`— Tu ${tu} ${o} ? — Oui, je ___ ${je}.`, `— ${ko} ${kq}? — 응, ${ka}.`, pr, `${o} → <b>${pr}</b>`));
    }));
    // [tu, je, 뒤에 붙는 말, 질문 한국어, 대답 한국어]
    const COI = [
      ["téléphones", "téléphone", "", "전화하니", "전화해"], ["parles", "parle", "", "이야기하니", "이야기해"], ["écris", "écris", "", "편지 쓰니", "편지 써"],
      ["réponds", "réponds", "", "답장하니", "답장해"], ["donnes le livre", "donne le livre", "", "그 책 주니", "그 책 줘"],
      ["offres des fleurs", "offre des fleurs", "", "꽃 선물하니", "꽃 선물해"], ["envoies un message", "envoie un message", "", "메시지 보내니", "메시지 보내"], ["dis bonjour", "dis bonjour", "", "인사하니", "인사해"],
    ];
    const WHO = [["à Marie", "lui", "마리에게"], ["à Paul", "lui", "폴에게"], ["à tes parents", "leur", "부모님께"], ["à tes amis", "leur", "친구들에게"], ["au professeur", "lui", "선생님께"], ["aux voisins", "leur", "이웃들에게"]];
    COI.forEach(([tu, je, , kq, ka], i) => WHO.forEach(([w, pr, ko], j) => {
      const [v, ...rest] = je.split(" ");
      const aft = rest.length ? " " + rest.join(" ") : "";
      const [tv, ...trest] = tu.split(" ");
      items.push(choice(`— Tu ${tv}${trest.length ? " " + trest.join(" ") : ""} ${w} ? — Oui, je ___ ${v}${aft}.`, `— ${ko} ${kq}? — 응, ${ka}.`, pr, ["lui", "leur", "le", "la", "les"].filter((x) => x !== pr).slice(0, 3), `à + 사람 = 간접목적어(~에게) → 한 명 <b>lui</b>, 여러 명 <b>leur</b> (남녀 구분 없음)`));
    }));
    [["Tu ___ appelles ce soir ? (나에게)", "m'", ["me", "te", "t'"], "오늘 저녁에 나한테 전화할 거야?", "모음 앞 me → <b>m'</b>"],
     ["Je ___ aime. (너를)", "t'", ["te", "m'", "l'"], "너를 사랑해.", "모음 앞 te → <b>t'</b>"],
     ["Il ___ invite à dîner. (우리를)", "nous", ["vous", "les", "leur"], "그가 우리를 저녁에 초대한다.", "우리를 → <b>nous</b>"],
     ["Je ___ remercie ! (당신께)", "vous", ["nous", "leur", "lui"], "감사합니다!", "당신을/에게 → <b>vous</b>"],
     ["Tu ___ donnes ton numéro ? (나에게)", "me", ["te", "lui", "m'"], "번호 줄래?", "나에게 → <b>me</b>"],
     ["Ce livre, je ___ ai lu.", "l'", ["le", "la", "lui"], "이 책, 나 읽었어.", "모음 앞 le/la → <b>l'</b>"],
     ["Ces chaussures, je ___ adore !", "les", ["l'", "leur", "le"], "이 신발 너무 좋아!", "복수 → <b>les</b> (모음 앞에서도 그대로)"],
     ["Ta sœur ? Je ___ ai vue hier.", "l'", ["la", "lui", "le"], "네 여동생? 어제 봤어.", "la + 모음 → <b>l'</b>"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-pronoms", take(items, 150));
  }

  /* ===== verbes pronominaux ===== */
  {
    const RP = ["me", "te", "se", "nous", "vous", "se"];
    const rp = (k, form) => (k !== 3 && k !== 4 && vowel(form) ? RP[k][0] + "'" + form : RP[k] + " " + form);
    // [원형, 현재 6칸, 과거분사, 현재 뒤말, 현재 한국어, 과거 뒤말, 과거 한국어]
    const V = [
      ["se lever", ["lève", "lèves", "lève", "levons", "levez", "lèvent"], "levé", "à sept heures", "7시에 일어난다", "tôt", "일찍 일어났다"],
      ["se coucher", ["couche", "couches", "couche", "couchons", "couchez", "couchent"], "couché", "tard", "늦게 잔다", "à minuit", "자정에 잤다"],
      ["se laver", ["lave", "laves", "lave", "lavons", "lavez", "lavent"], "lavé", "le soir", "저녁에 씻는다", "vite", "빨리 씻었다"],
      ["s'habiller", ["habille", "habilles", "habille", "habillons", "habillez", "habillent"], "habillé", "vite", "빨리 옷을 입는다", "en noir", "검은 옷을 입었다"],
      ["se reposer", ["repose", "reposes", "repose", "reposons", "reposez", "reposent"], "reposé", "le dimanche", "일요일마다 쉰다", "toute la journée", "하루 종일 쉬었다"],
      ["se promener", ["promène", "promènes", "promène", "promenons", "promenez", "promènent"], "promené", "dans le parc", "공원을 산책한다", "au bord de la Seine", "센강 변을 산책했다"],
      ["se réveiller", ["réveille", "réveilles", "réveille", "réveillons", "réveillez", "réveillent"], "réveillé", "tôt", "일찍 깬다", "à six heures", "6시에 깼다"],
      ["se dépêcher", ["dépêche", "dépêches", "dépêche", "dépêchons", "dépêchez", "dépêchent"], "dépêché", "le matin", "아침마다 서두른다", "pour prendre le train", "기차를 타려고 서둘렀다"],
      ["s'amuser", ["amuse", "amuses", "amuse", "amusons", "amusez", "amusent"], "amusé", "à la fête", "파티에서 즐겁게 논다", "à la fête", "파티에서 즐겁게 놀았다"],
      ["se préparer", ["prépare", "prépares", "prépare", "préparons", "préparez", "préparent"], "préparé", "pour sortir", "나갈 준비를 한다", "pour l'examen", "시험 준비를 했다"],
      ["se maquiller", ["maquille", "maquilles", "maquille", "maquillons", "maquillez", "maquillent"], "maquillé", "le matin", "아침에 화장한다", "pour la soirée", "파티를 위해 화장했다"],
      ["s'intéresser", ["intéresse", "intéresses", "intéresse", "intéressons", "intéressez", "intéressent"], "intéressé", "à l'art", "미술에 관심이 있다", "à la peinture", "그림에 관심을 가졌다"],
    ];
    const items = [];
    V.forEach(([inf, f, part, c1, k1, c2, k2], i) => {
      P.forEach((p, j) => {
        if ((i + j) % 3 === 0) {
          const right = rp(p.k, f[p.k]);
          items.push(choice(cap(`${p.fr} ___ ${c1}.`), `${p.ko} ${k1}.`, right, [f[p.k], rp((p.k + 2) % 6, f[p.k]), rp((p.k + 1) % 6, f[(p.k + 1) % 6])], `${inf}: 주어와 같은 사람을 가리키는 대명사 → ${p.fr} <b>${RP[p.k]}</b>${vowel(f[p.k]) && p.k !== 3 && p.k !== 4 ? " (모음 앞 → " + RP[p.k][0] + "')" : ""}`));
        }
        if ((i + j) % 3 === 1) {
          const aux = ET[p.k], right = rp(p.k, aux) + " " + agree(part, p);
          const wr = [rp(p.k, AV[p.k]) + " " + part, rp(p.k, f[p.k])];
          if (agree(part, p) !== part) wr.unshift(rp(p.k, aux) + " " + part);
          items.push(choice(cap(`Hier, ${p.fr} ___ ${c2}.`), `어제 ${p.ko} ${k2}.`, right, wr.slice(0, 3), `대명동사의 복합과거는 항상 <b>être</b> + 주어에 맞춘 과거분사 → <b>${right}</b>`));
        }
        if ((i + j) % 3 === 2 && !vowel(f[p.k])) items.push(write(cap(`${p.fr} ___ ${f[p.k]} ${c1}. (${inf})`), `${p.ko} ${k1}.`, RP[p.k], `${p.fr} → <b>${RP[p.k]}</b>`));
      });
    });
    [["Comment tu ___ ?", "t'appelles", ["te appelles", "s'appelle", "appelles"], "너 이름이 뭐야?", "s'appeler: tu → <b>t'appelles</b>"],
     ["Je ___ Mina.", "m'appelle", ["me appelle", "m'appelles", "appelle"], "내 이름은 미나야.", "je → <b>m'appelle</b>"],
     ["___ ! On va être en retard !", "Dépêche-toi", ["Te dépêche", "Dépêche-te", "Dépêches-toi"], "서둘러! 늦겠어!", "명령문에서는 동사 뒤에 <b>-toi</b>"],
     ["Asseyez-___, s'il vous plaît.", "vous", ["toi", "nous", "se"], "앉으세요.", "vous 명령 → <b>-vous</b>"],
     ["Je ne ___ pas tôt le dimanche.", "me lève", ["lève me", "me lèves", "lève"], "나는 일요일에 일찍 안 일어난다.", "부정: ne + <b>대명사 + 동사</b> + pas"],
     ["Nous allons ___ demain.", "nous reposer", ["se reposer", "reposer", "nous reposons"], "우리는 내일 쉴 거야.", "원형에서도 대명사는 주어에 맞춰요: <b>nous reposer</b>"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-pronominaux", take(items, 150));
  }

  /* ===== futur simple ===== */
  {
    const items = [];
    const EXTRA = [["être", "en vacances", "휴가 중일 것이다"], ["avoir", "le temps", "시간이 있을 것이다"], ["pouvoir", "venir", "올 수 있을 것이다"], ["devoir", "travailler", "일해야 할 것이다"], ["savoir", "la réponse", "답을 알 것이다"], ["vouloir", "un café", "커피를 원할 것이다"], ["voir", "la mer", "바다를 볼 것이다"], ["faire", "un gâteau", "케이크를 만들 것이다"], ["aller", "en Italie", "이탈리아에 갈 것이다"], ["venir", "avec nous", "우리와 함께 올 것이다"]];
    const ALL = PHR.map(([v, c, , , k3]) => [v, c, k3]).concat(EXTRA);
    ALL.forEach(([v, c, k3], i) => {
      [P[i % 9], P[(i + 5) % 9], P[(i + 2) % 9]].forEach((p, j) => {
        const f = futur(v)[p.k];
        if (j === 2) items.push(choice(`Bientôt, ___ ${c}.`, `곧 ${p.ko} ${k3}.`, sv(p, f), [sv(p, conditionnel(v)[p.k]), sv(p, present(v)[p.k]), pcStr(v, p)], `단순미래 <b>${f}</b> (조건법 -ais/-ait 과 헷갈리지 않기)`));
        else if (j === 0) items.push(choice(`L'année prochaine, ___ ${c}.`, `내년에 ${p.ko} ${k3}.`, sv(p, f), [sv(p, present(v)[p.k]), sv(p, imparfait(v)[p.k]), sv(p, futur(v)[(p.k + 1) % 6])], `단순미래 = ${IRR[v] && IRR[v].fut ? `불규칙 어간 <b>${IRR[v].fut}-</b>` : "원형" + (/re$/.test(v) ? "(-e 빼고)" : "")} + -ai/-as/-a/-ons/-ez/-ont → <b>${f}</b>`));
        else items.push(write(`Un jour, ${pre(p, f)}___ ${c}. (${v})`, `언젠가 ${p.ko} ${k3}.`, f, `${p.fr} → <b>${f}</b>`));
      });
    });
    [["S'il pleut demain, nous ___ à la maison.", "resterons", ["restons", "resterions", "restions"], "내일 비가 오면 우리는 집에 있을 것이다.", "Si + 현재, <b>미래</b>"],
     ["Si tu ___ le temps, tu viendras ?", "as", ["auras", "avais", "aurais"], "시간 있으면 올 거야?", "si 뒤에는 미래를 쓰지 않고 <b>현재</b>"],
     ["Quand je ___ grand, je serai peintre.", "serai", ["suis", "serais", "étais"], "크면 화가가 될 거야.", "quand + 미래 사건 → 프랑스어는 quand 뒤에도 <b>미래</b>"],
     ["Demain, il ___ beau.", "fera", ["fait", "faira", "ferait"], "내일 날씨가 좋을 것이다.", "faire → 어간 <b>fer-</b>"],
     ["Nous ___ à Nice en juillet.", "irons", ["allerons", "irions", "allons"], "우리는 7월에 니스에 갈 것이다.", "aller → 어간 <b>ir-</b>"],
     ["Tu ___ la réponse demain.", "auras", ["avras", "aurais", "as"], "내일 답을 받을 거야.", "avoir → 어간 <b>aur-</b>"],
     ["Vous ___ venir ?", "pourrez", ["pouvrez", "pourriez", "pouvez"], "오실 수 있을 거예요?", "pouvoir → 어간 <b>pourr-</b>"],
     ["Je t'___ ce soir.", "appellerai", ["appelerai", "appelle", "appellerais"], "오늘 저녁에 전화할게.", "appeler → <b>appeller-</b> (l 두 개)"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-futur", take(items, 150));
  }

  /* ===== comparatif / superlatif ===== */
  {
    const ADJ = {
      grand: [["grand", "grande", "grands", "grandes"], "크다"], petit: [["petit", "petite", "petits", "petites"], "작다"],
      jeune: [["jeune", "jeune", "jeunes", "jeunes"], "젊다"], fort: [["fort", "forte", "forts", "fortes"], "힘이 세다"],
      vieux: [["vieux", "vieille", "vieux", "vieilles"], "나이가 많다"], rapide: [["rapide", "rapide", "rapides", "rapides"], "빠르다"],
      cher: [["cher", "chère", "chers", "chères"], "비싸다"], calme: [["calme", "calme", "calmes", "calmes"], "조용하다"],
      beau: [["beau", "belle", "beaux", "belles"], "아름답다"], intéressant: [["intéressant", "intéressante", "intéressants", "intéressantes"], "흥미롭다"],
    };
    // [주어, 성, 복수, 한국어, 비교 대상, 한국어, 형용사들, 최상급 범위, 한국어]
    const S = [
      ["Paul", "m", 0, "폴", "Marie", "마리", ["grand", "jeune", "fort", "petit"], "de la classe", "반에서"],
      ["Marie", "f", 0, "마리", "Paul", "폴", ["grand", "jeune", "fort", "petit"], "de la famille", "가족 중에서"],
      ["Mon frère", "m", 0, "우리 형", "moi", "나", ["grand", "vieux", "fort"], "de la famille", "가족 중에서"],
      ["Ma grand-mère", "f", 0, "우리 할머니", "mon grand-père", "할아버지", ["vieux", "petit", "fort"], "du village", "마을에서"],
      ["Le train", "m", 0, "기차", "la voiture", "자동차", ["rapide", "cher"], "d'Europe", "유럽에서"],
      ["La voiture", "f", 0, "자동차", "le vélo", "자전거", ["rapide", "cher"], "du magasin", "가게에서"],
      ["Ce quartier", "m", 0, "이 동네", "le centre-ville", "시내", ["calme", "beau", "cher"], "de Paris", "파리에서"],
      ["Cette ville", "f", 0, "이 도시", "Paris", "파리", ["calme", "petit", "beau"], "de France", "프랑스에서"],
      ["Ces livres", "m", 1, "이 책들", "ces films", "이 영화들", ["intéressant", "cher"], "de la librairie", "서점에서"],
      ["Ces robes", "f", 1, "이 원피스들", "ces chemises", "이 셔츠들", ["beau", "cher"], "de la boutique", "가게에서"],
      ["Cette exposition", "f", 0, "이 전시", "le film", "그 영화", ["intéressant"], "de l'année", "올해"],
      ["Ce tableau", "m", 0, "이 그림", "l'autre", "다른 그림", ["beau", "cher", "grand"], "du musée", "미술관에서"],
    ];
    const items = [];
    const CMP = [["plus", "보다 더", "더 → <b>plus</b> + 형용사 + que"], ["moins", "보다 덜", "덜 → <b>moins</b> + 형용사 + que"], ["aussi", "만큼", "~만큼 → <b>aussi</b> + 형용사 + que"]];
    S.forEach(([s, g, pl, sko, t, tko, adjs, dom, domKo], si) => adjs.forEach((a, ai) => {
      const [forms, ako] = ADJ[a], form = forms[(g === "f" ? 1 : 0) + (pl ? 2 : 0)], est = pl ? "sont" : "est";
      const [c, cko, ce] = CMP[(si + ai) % 3];
      const ko = `${josa(sko, "은", "는")} ${cko === "만큼" ? `${tko}만큼` : `${tko}보다 ${cko.slice(-1)}`} ${ako}.`;
      items.push(choice(`${s} ${est} ___ ${form} que ${t}.`, ko, c, ["plus", "moins", "aussi", "autant"].filter((x) => x !== c), ce));
      items.push(choice(`${s} ${est} ${c} ___ que ${t}.`, ko, form, uniq(forms).filter((x) => x !== form), `${s}는 ${g === "f" ? "여성" : "남성"}${pl ? " 복수" : ""} → 형용사도 맞춰요: <b>${form}</b>`));
      const la = pl ? "les" : g === "f" ? "la" : "le";
      if (ai % 2 === 0) items.push(choice(`${s} ${est} ___ plus ${form} ${dom}.`, `${josa(sko, "이", "가")} ${domKo} 가장 ${ako}.`, la, ["le", "la", "les", "plus"].filter((x) => x !== la), `최상급 = <b>${la}</b> plus + 형용사 (주어의 성·수에 맞춰요)`));
      else items.push(write(`${s} ${est} ___ ${form} que ${t}.`, ko, c, ce));
    }));
    [["Ce gâteau est ___ que l'autre.", "meilleur", ["plus bon", "mieux", "meilleure"], "이 케이크가 다른 것보다 맛있다.", "bon의 비교급은 <b>meilleur</b> (plus bon ✗)"],
     ["Cette pizza est ___ que la tienne.", "meilleure", ["meilleur", "plus bonne", "mieux"], "이 피자가 네 것보다 맛있다.", "여성 → <b>meilleure</b>"],
     ["Il parle français ___ que moi.", "mieux", ["meilleur", "plus bien", "bien"], "그는 나보다 프랑스어를 잘한다.", "bien(부사)의 비교급은 <b>mieux</b>"],
     ["C'est le ___ restaurant du quartier.", "meilleur", ["plus bon", "mieux", "meilleure"], "동네 최고의 식당이야.", "최상급: le <b>meilleur</b>"],
     ["C'est la ___ idée !", "meilleure", ["meilleur", "plus bonne", "mieux"], "최고의 생각이야!", "idée(f) → la <b>meilleure</b>"],
     ["J'ai ___ de livres que toi.", "plus", ["plus des", "autant", "aussi"], "나는 너보다 책이 많다.", "명사 비교: <b>plus de</b> + 명사 + que"],
     ["Il a ___ d'argent que moi.", "autant", ["aussi", "autant de", "plus des"], "그는 나만큼 돈이 있다.", "명사의 동등 비교: <b>autant de</b> (aussi ✗)"],
     ["Elle travaille ___ que son frère.", "autant", ["aussi", "autant de", "meilleur"], "그녀는 오빠만큼 일한다.", "동사의 동등 비교: <b>autant</b>"],
     ["C'est ___ musée le plus visité du monde.", "le", ["la", "les", "plus"], "세계에서 가장 많이 방문하는 미술관이다.", "musée(m) → <b>le</b>"],
     ["Paris est la ville la plus ___ de France.", "grande", ["grand", "grands", "grandes"], "파리는 프랑스에서 가장 큰 도시다.", "ville(f) → <b>grande</b>"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-comparatif", take(items, 140));
  }

  /* ===== y / en ===== */
  {
    const items = [];
    // y: à/en/chez + 장소
    const PLACES = [["à Paris", "파리에"], ["au cinéma", "영화관에"], ["à la plage", "해변에"], ["au musée", "미술관에"], ["chez Paul", "폴네 집에"], ["en France", "프랑스에"], ["à la boulangerie", "빵집에"], ["au marché", "시장에"], ["à la piscine", "수영장에"], ["au bureau", "사무실에"]];
    const YV = [["vas", "vais", "allons", "가니", "가", "가"], ["restes", "reste", "restons", "있니", "있어", "있어"], ["habites", "habite", "habitons", "사니", "살아", "살아"], ["travailles", "travaille", "travaillons", "일하니", "일해", "일해"]];
    PLACES.forEach(([pl, plko], i) => YV.forEach(([tu, je, no, kq, ka], j) => {
      if (j === 2 && !/Paris|France|chez/.test(pl)) return; // 사는 곳
      if (j === 3 && !/Paris|France|musée|bureau|boulangerie|marché/.test(pl)) return; // 일하는 곳
      const pk = j === 3 ? plko.replace(/에$/, "에서") : plko;
      items.push(choice(`— Tu ${tu} ${pl} ? — Oui, ___.`, `— ${pk} ${kq}? — 응, 거기서 ${ka}.`.replace("거기서 가", "거기 가").replace("거기서 있어", "거기 있어").replace("거기서 살아", "거기 살아"), `j'y ${je}`, [`j'en ${je}`, `je le ${je}`, `je ${je} y`], "장소(à/en/chez + 장소) → <b>y</b>, 동사 앞에: <b>j'y</b> " + je));
      items.push(choice(`— Vous ${tu === "vas" ? "allez" : tu.replace(/s$/, "z").replace(/es$/, "ez")} ${pl} ? — Non, ___.`, `— ${pk} ${kq}? — 아니, 우리는 거기${j === 3 ? "서 일 안 해" : " 안 " + ka}.`, `nous n'y ${no} pas`, [`nous n'en ${no} pas`, `nous ne ${no} pas y`, `nous n'y pas ${no}`], "부정: ne + <b>y</b> + 동사 + pas → n'y … pas"));
    }));
    // en: 부분관사 + 음식/음료
    const DRINK = new Set(["eau", "lait", "café", "jus d'orange", "thé"]);
    const NOEAT = new Set(["argent", "sucre", "huile"]);
    const EV = { boire: ["bois", "bois", "마시니", "마셔"], manger: ["manges", "mange", "먹니", "먹어"], acheter: ["achètes", "achète", "사니", "사"], vouloir: ["veux", "veux", "원하니", "원해"] };
    MASS.forEach((n, i) => {
      const verbs = n.fr === "argent" ? ["vouloir"] : NOEAT.has(n.fr) ? ["acheter", "vouloir"] : DRINK.has(n.fr) ? ["boire", "acheter", "vouloir"] : ["manger", "acheter", "vouloir"];
      verbs.forEach((v, j) => {
        const [tu, je, kq, ka] = EV[v], art = partArt(n);
        if ((i + j) % 3 === 0) items.push(write(`— Tu ${tu} ${art}${n.fr} ? — Oui, j'___ ${je}.`, `— ${n.ko} ${kq}? — 응, ${ka}.`, "en", `du/de la/des + 명사 → <b>en</b>`));
        else if ((i + j) % 3 === 1) items.push(choice(`— Tu ${tu} ${art}${n.fr} ? — Oui, ___.`, `— ${n.ko} ${kq}? — 응, ${ka}.`, `j'en ${je}`, [`j'y ${je}`, `je ${je} en`, `je ${n.g === "f" ? "la" : "le"} ${je}`], `부분관사(${art.trim()}) + 명사 → <b>en</b>`));
        else items.push(choice(`— Tu ${tu} ${art}${n.fr} ? — Non, ___.`, `— ${n.ko} ${kq}? — 아니, 안 ${ka}.`, `je n'en ${je} pas`, [`je n'y ${je} pas`, `je ne ${je} pas en`, `je n'en pas ${je}`], "부정: ne + <b>en</b> + 동사 + pas"));
      });
    });
    // en + 수량
    [["frères", "형제", "deux", "두 명"], ["enfants", "아이", "trois", "세 명"], ["chats", "고양이", "un", "한 마리"], ["sœurs", "자매", "une", "한 명"], ["valises", "가방", "deux", "두 개"], ["stylos", "펜", "quatre", "네 개"], ["photos", "사진", "beaucoup", "많이"], ["amis", "친구", "beaucoup", "많이"]].forEach(([fr, ko, num, nko]) => {
      const tail = num === "beaucoup" ? "beaucoup" : num;
      items.push(choice(`— Tu as des ${fr} ? — Oui, j'___ ai ${tail}.`, `— ${ko} 있어? — 응, ${nko} 있어.`, "en", ["y", "les", "leur"], `수량을 말할 때도 <b>en</b> + 동사 + 숫자 (명사는 빼요)`));
    });
    [["Je pense à mon voyage. → J'___ pense.", "y", ["en", "lui", "le"], "나는 여행 생각을 한다. → 그것을 생각한다.", "penser à + 사물 → <b>y</b>"],
     ["Il parle de son travail. → Il ___ parle.", "en", ["y", "lui", "le"], "그는 자기 일 얘기를 한다.", "parler de + 사물 → <b>en</b>"],
     ["Tu viens de la gare ? — Oui, j'___ viens.", "en", ["y", "la", "le"], "역에서 오는 길이야? — 응.", "venir de + 장소 → <b>en</b>"],
     ["On ___ va !", "y", ["en", "le", "lui"], "가자!", "자주 쓰는 표현: On <b>y</b> va !"],
     ["Il y ___ a trois.", "en", ["y", "le", "les"], "세 개 있어.", "il y <b>en</b> a + 숫자"],
     ["Je m'___ occupe.", "en", ["y", "le", "lui"], "내가 그거 맡을게.", "s'occuper de → <b>en</b>"],
    ].forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
    add("fr-y-en", take(items, 140));
  }
})();
