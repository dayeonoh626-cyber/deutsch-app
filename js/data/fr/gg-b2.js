/* 프랑스어 문법 문제 은행 — B2 */
(function () {
  const G = window.GG;
  const { add, choice, write, take, cap, josa, uniq, shuffle, P, sv, vowel, present, pp, auxOf, agree, imparfait, futur, conditionnel, subjonctif, IRR, PHR, N, MASS, defArt } = G;
  const { bat, stem, aeo, rel, tende, KOSUBJ, STATE, ne, que, de, pqp, condPasse, pcF } = G.KO;
  const curated = (items, list) => list.forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
  const qsub = (p) => (vowel(p.fr) ? "qu'" + p.fr : "que " + p.fr); // que tu / qu'il
  const subjPasse = (v, p) => { const aux = auxOf(v) === "être" ? subjonctif("être") : subjonctif("avoir"); return aux[p.k] + " " + (auxOf(v) === "être" ? agree(pp(v), p) : pp(v)); };
  const svq = (p, form) => (p.fr === "je" && vowel(form) ? "j'" + form : p.fr + " " + form);
  const que2 = (p, form) => (p.fr === "je" ? (vowel(form) ? "que j'" : "que je ") : qsub(p) + " ");
  G.KO.subjPasse = subjPasse;

  /* ===== 접속법 과거 ===== */
  {
    const items = [];
    PHR.forEach(([v, c, k1, k2], i) => {
      P.forEach((p, j) => {
        if ((i + j) % 3 !== 0 || p.fr === "je") return;
        const r = subjPasse(v, p), aux = r.split(" ")[0];
        const wr = uniq([pcF(v, p), subjonctif(v)[p.k], pqp(v, p), (auxOf(v) === "être" ? subjonctif("avoir")[p.k] : subjonctif("être")[p.k]) + " " + pp(v)]).filter((x) => x !== r);
        const kind = (i + j) % 2;
        if (kind === 0) items.push(choice(`Je suis content${(i % 2) ? "e" : ""} ${que2(p, r)}___ ${c}.`, `${KOSUBJ[p.ko]} ${k2.replace(/다$/, "다니")} 기쁘다.`, r, wr, `감정 + que, 이미 끝난 일 → <b>접속법 과거</b> (${aux} + 과거분사)`));
        else items.push(choice(`Je doute ${que2(p, r)}___ ${c}.`, `${KOSUBJ[p.ko]} ${k2.replace(/다$/, "는지")} 의심스럽다.`, r, wr, `의심 + 과거의 일 → <b>접속법 과거</b>`));
        if ((i + j) % 6 === 0) items.push(write(`Je suis content ${que2(p, r)}___ ${c}. (${v})`, `${KOSUBJ[p.ko]} ${k2.replace(/다$/, "다니")} 기쁘다.`, r, `접속법 과거 → <b>${r}</b>`));
      });
    });
    curated(items, [
      ["Je regrette que tu ne ___ pas venu.", "sois", ["es", "aies", "seras"], "네가 안 와서 아쉽다.", "venir → être 조동사 → <b>sois</b> venu"],
      ["Bien qu'elle ___ beaucoup travaillé, elle a échoué.", "ait", ["a", "soit", "avait"], "그녀는 열심히 일했지만 실패했다.", "bien que + <b>접속법 과거</b>"],
      ["C'est le plus beau film que j'___ jamais vu.", "aie", ["ai", "avais", "aurais"], "내가 본 영화 중 가장 아름다운 영화다.", "최상급 + que → 접속법이 자주 와요: j'<b>aie</b> vu"],
      ["Il faut que tu ___ fini avant midi.", "aies", ["as", "auras", "avais"], "정오 전에 끝내 놓아야 해.", "미래의 완료 → <b>접속법 과거</b>"],
      ["Je suis triste qu'ils ___ partis.", "soient", ["sont", "aient", "soit"], "그들이 떠나서 슬프다.", "partir → être, 복수 → <b>soient</b> partis"],
      ["Je ne crois pas qu'elle ___ compris.", "ait", ["a", "est", "aie"], "그녀가 이해했다고 생각하지 않는다.", "부정 + croire → 접속법 과거 <b>ait</b> compris"],
      ["Attends que j'___ terminé.", "aie", ["ai", "aurai", "avais"], "내가 끝낼 때까지 기다려.", "attendre que + 접속법: j'<b>aie</b> terminé"],
      ["Il est possible qu'il ___ oublié.", "ait", ["a", "aura", "avait"], "그가 잊어버렸을 수도 있다.", "가능성 → 접속법"],
    ]);
    add("fr-subj-passe", take(items, 130));
  }

  /* ===== 양보 (bien que · même si · malgré · avoir beau) ===== */
  {
    const items = [];
    // [être + 형용사 (m,f,mpl,fpl), 한국어 형용사(평서), 한국어 ~지만, 명사(malgré), 주절 fr 3인칭 형태 함수, 주절 한국어]
    const C = [
      [["fatigué", "fatiguée", "fatigués", "fatiguées"], "아무리 피곤해도", "피곤하지만", "la fatigue", "continuer à travailler", "계속 일한다", "피곤함에도 불구하고"],
      [["malade", "malade", "malades", "malades"], "아무리 아파도", "아프지만", "la maladie", "aller au bureau", "사무실에 간다", "병에도 불구하고"],
      [["occupé", "occupée", "occupés", "occupées"], "아무리 바빠도", "바쁘지만", "le travail", "prendre le temps de lire", "책 읽을 시간을 낸다", "일이 많은데도"],
      [["riche", "riche", "riches", "riches"], "아무리 부자여도", "부자지만", "l'argent", "vivre simplement", "검소하게 산다", "돈이 많은데도"],
      [["jeune", "jeune", "jeunes", "jeunes"], "아무리 어려도", "어리지만", "l'âge", "parler trois langues", "3개 국어를 한다", "나이에도 불구하고"],
      [["timide", "timide", "timides", "timides"], "아무리 수줍어도", "수줍지만", "la timidité", "chanter sur scène", "무대에서 노래한다", "수줍음에도 불구하고"],
      [["en retard", "en retard", "en retard", "en retard"], "아무리 늦었어도", "늦었지만", "le retard", "prendre un café", "커피를 마신다", "늦었는데도"],
      [["inquiet", "inquiète", "inquiets", "inquiètes"], "아무리 걱정돼도", "걱정되지만", "l'inquiétude", "rester calme", "침착함을 잃지 않는다", "걱정에도 불구하고"],
    ];
    const MAIN = { "continuer à travailler": ["continue", "continues", "continue", "continuons", "continuez", "continuent", " à travailler"], "aller au bureau": ["vais", "vas", "va", "allons", "allez", "vont", " au bureau"], "prendre le temps de lire": ["prends", "prends", "prend", "prenons", "prenez", "prennent", " le temps de lire"], "vivre simplement": ["vis", "vis", "vit", "vivons", "vivez", "vivent", " simplement"], "parler trois langues": ["parle", "parles", "parle", "parlons", "parlez", "parlent", " trois langues"], "chanter sur scène": ["chante", "chantes", "chante", "chantons", "chantez", "chantent", " sur scène"], "prendre un café": ["prends", "prends", "prend", "prenons", "prenez", "prennent", " un café"], "rester calme": ["reste", "restes", "reste", "restons", "restez", "restent", " calme"] };
    const E = IRR["être"];
    C.forEach(([adj, ka, kj, noun, main, km, kn], i) => {
      P.forEach((p, j) => [0, 2].forEach((off) => {
        const a = adj[(p.pl ? 2 : 0) + (p.g === "f" ? 1 : 0)], M = MAIN[main], mv = sv(p, M[p.k]) + M[6];
        const subj = p.fr === "je" ? "je" : p.fr, qq = p.fr === "je" ? "que je" : qsub(p);
        const pick = (i * 3 + j + off) % 5;
        if (pick === 0) items.push(choice(`Bien ${qq} ___ ${a}, ${mv}.`, `${p.ko} ${kj} ${km}.`, E.sub[p.k], [E.p[p.k], futur("être")[p.k], imparfait("être")[p.k]], "bien que + <b>접속법</b>"));
        if (pick === 1) items.push(choice(`Même si ${subj} ___ ${a}, ${mv}.`.replace("Même si il", "Même s'il").replace("Même si ils", "Même s'ils"), `${p.ko} ${kj} ${km}.`, E.p[p.k], [E.sub[p.k], conditionnel("être")[p.k], futur("être")[p.k]], "même si + <b>직설법</b> (접속법 ✗)"));
        if (pick === 2) items.push(choice(`___ ${noun}, ${mv}.`, `${kn} ${p.ko} ${km}.`, "Malgré", ["Bien que", "Même si", "Grâce à"], "명사 앞 → <b>malgré</b> + 명사"));
        if (pick === 3) items.push(choice(`${cap(sv(p, IRR.avoir.p[p.k]))} beau être ${a}, ${mv}.`.replace(/^(.)/, (m) => m).replace(`${cap(sv(p, IRR.avoir.p[p.k]))} beau`, "___ beau"), `${p.ko} ${ka} ${km}.`, cap(sv(p, IRR.avoir.p[p.k])), [cap(sv(p, E.p[p.k])), cap(sv(p, IRR.faire.p[p.k])), cap(sv(p, subjonctif("avoir")[p.k]))], "<b>avoir beau</b> + 동사원형 = 아무리 ~해도"));
        if (pick === 4) items.push(write(`Bien ${qq} ___ ${a}, ${mv}. (être)`, `${p.ko} ${kj} ${km}.`, E.sub[p.k], `bien que + 접속법 → <b>${E.sub[p.k]}</b>`));
      }));
    });
    curated(items, [
      ["Quoiqu'il ___ tard, je vais l'appeler.", "soit", ["est", "sera", "était"], "늦었지만 그에게 전화할 거야.", "quoique = bien que → <b>접속법</b>"],
      ["Il pleut. Nous sortons ___.", "quand même", ["malgré", "bien que", "même si"], "비가 온다. 그래도 우리는 나간다.", "그래도 → <b>quand même</b>"],
      ["Il est très gentil ; ___, je ne lui fais pas confiance.", "cependant", ["donc", "car", "ainsi"], "그는 아주 친절하다. 하지만 나는 그를 믿지 않는다.", "글에서 '그러나' → <b>cependant</b>"],
      ["___ ses efforts, il n'a pas réussi.", "Malgré", ["Bien que", "Même si", "Grâce à"], "노력했음에도 그는 성공하지 못했다.", "<b>malgré</b> + 명사"],
      ["Tout en ___ très riche, il vit simplement.", "étant", ["être", "est", "soit"], "그는 아주 부자이면서도 검소하게 산다.", "tout en + 현재분사 = ~이면서도"],
      ["Elle sourit ___ elle soit triste.", "bien qu'", ["même si", "malgré", "alors"], "그녀는 슬프지만 웃는다.", "soit(접속법) → <b>bien qu'</b>"],
      ["J'ai ___ chercher, je ne trouve pas mes clés.", "beau", ["bien", "bon", "beaucoup"], "아무리 찾아도 열쇠가 안 보인다.", "avoir <b>beau</b> + 동사원형"],
      ["Il fait froid ___ il y a du soleil.", "alors qu'", ["bien qu'", "malgré", "pour qu'"], "해가 났는데도 춥다.", "대조 → alors que + 직설법"],
      ["___ difficile que ce soit, je vais essayer.", "Si", ["Même", "Bien", "Malgré"], "아무리 어려워도 해 볼 거야.", "si + 형용사 + que + 접속법 = 아무리 ~해도"],
      ["Il est venu, ___ il était malade.", "même s'", ["bien qu'", "malgré", "pourtant"], "아팠는데도 그는 왔다.", "était(직설법) → <b>même si</b>"],
    ]);
    const cal = (x) => (typeof x === "string" ? x.replace(/(restons|restez|restent) calme(?!s)/g, "$1 calmes") : x);
    items.forEach((it) => { it.q = cal(it.q); if (it.o) it.o = it.o.map(cal); if (Array.isArray(it.a)) it.a = it.a.map(cal); if (it.say) it.say = cal(it.say); });
    add("fr-concession", take(items, 130));
  }

  /* ===== 목적 · 결과 ===== */
  {
    const items = [];
    PHR.filter(([v]) => !STATE.has(v)).forEach(([v, c, k1, k2], i) => {
      const st = stem(v, k1), p = [P[2], P[4], P[6], P[7], P[3]][i % 5];
      const S = subjonctif(v)[p.k];
      items.push(choice(`Je fais tout pour ${que2(p, S)}___ ${c}.`.replace("pour que il", "pour qu'il"), `${KOSUBJ[p.ko]} ${st}도록 나는 뭐든지 한다.`, S, uniq([present(v)[p.k], futur(v)[p.k], v]).filter((x) => x !== S), "주어가 다르면 pour que + <b>접속법</b>"));
      items.push(choice(`Je fais tout ___ ${c}.`, `나는 ${st}기 위해 뭐든지 한다.`, "pour " + v, ["pour que je " + subjonctif(v)[0], "pour " + present(v)[0], "pour que " + v], "주어가 같으면 pour + <b>동사원형</b>"));
      if (i % 2 === 0) items.push(choice(`Je parle doucement afin ${que2(p, S)}___ ${c}.`.replace("afin que il", "afin qu'il"), `${KOSUBJ[p.ko]} ${st}도록 나는 조용히 말한다.`, S, uniq([present(v)[p.k], conditionnel(v)[p.k], v]).filter((x) => x !== S), "afin que = pour que → <b>접속법</b>"));
    });
    curated(items, [
      ["Il a beaucoup neigé, ___ les routes sont fermées.", "si bien que", ["pour que", "afin que", "bien que"], "눈이 많이 와서 도로가 막혔다.", "결과 → <b>si bien que</b> + 직설법"],
      ["Il a parlé fort, de sorte que tout le monde l'___.", "a entendu", ["ait entendu", "entende", "entendrait"], "그가 크게 말해서 모두가 들었다.", "결과(실제 일어난 일) → de sorte que + <b>직설법</b>"],
      ["Parle fort, de sorte que tout le monde t'___.", "entende", ["entend", "entendra", "a entendu"], "모두가 들을 수 있게 크게 말해.", "목적 → de sorte que + <b>접속법</b>"],
      ["Il était ___ fatigué qu'il s'est endormi.", "si", ["tant", "trop", "assez"], "그는 너무 피곤해서 잠들었다.", "si + 형용사 + que = 너무 ~해서"],
      ["Il a ___ travaillé qu'il est épuisé.", "tellement", ["si", "trop", "très"], "그는 너무 일을 많이 해서 녹초다.", "동사 + <b>tellement</b> … que"],
      ["Elle a ___ d'amis qu'elle ne s'ennuie jamais.", "tant", ["si", "trop", "très"], "그녀는 친구가 너무 많아서 절대 심심하지 않다.", "<b>tant de</b> + 명사 + que"],
      ["Il est trop jeune ___ conduire.", "pour", ["que", "afin", "de"], "그는 운전하기엔 너무 어리다.", "trop … <b>pour</b> + 동사원형"],
      ["Il est assez grand ___ comprendre.", "pour", ["que", "de", "à"], "그는 이해할 만큼 컸다.", "assez … <b>pour</b>"],
      ["Je pars tôt de peur ___ rater le train.", "de", ["que", "à", "pour"], "기차를 놓칠까 봐 일찍 떠난다.", "주어 같으면 de peur <b>de</b> + 동사원형"],
      ["Je pars tôt de peur que le train ne ___.", "parte", ["part", "partira", "partir"], "기차가 떠날까 봐 일찍 나선다.", "de peur que (ne) + <b>접속법</b>"],
      ["Il pleuvait ; ___, nous sommes restés à l'intérieur.", "par conséquent", ["pourtant", "car", "afin"], "비가 와서 결국 실내에 있었다.", "그 결과 → <b>par conséquent</b>"],
      ["La route est glissante, ___ ralentis !", "alors", ["pourtant", "bien que", "pour que"], "길이 미끄러우니까 속도 줄여!", "그러니까 → <b>alors</b>"],
      ["Il a trop mangé, ___ il a mal au ventre.", "d'où", ["d'ailleurs", "puisque", "car"], "너무 먹었다, 그래서 배가 아프다.", "그 결과(명사·문장) → <b>d'où</b> (그래서)"],
      ["J'ai ouvert la fenêtre ___ faire entrer l'air.", "pour", ["pour que", "afin que", "de sorte"], "공기가 들어오게 창문을 열었다.", "pour + 동사원형"],
      ["Je t'écris ___ tu saches la vérité.", "pour que", ["pour", "afin de", "si bien que"], "네가 진실을 알도록 편지를 쓴다.", "saches(접속법) → <b>pour que</b>"],
      ["Il a crié si fort ___ tout le monde s'est retourné.", "que", ["pour que", "afin que", "dont"], "그가 너무 크게 소리쳐서 모두 돌아봤다.", "si + 부사 + <b>que</b>"],
      ["J'ai pris un taxi ___ ne pas être en retard.", "pour", ["pour que", "de sorte que", "si bien que"], "늦지 않으려고 택시를 탔다.", "pour + ne pas + 동사원형"],
      ["Elle a économisé ___ pouvoir voyager.", "afin de", ["afin que", "pour que", "si bien que"], "그녀는 여행할 수 있으려고 저축했다.", "<b>afin de</b> + 동사원형"],
    ]);
    add("fr-but-consequence", take(items, 130));
  }

  /* ===== 가정·조건 (au cas où · à condition que · à moins que) ===== */
  {
    const items = [];
    PHR.filter(([v]) => !STATE.has(v)).forEach(([v, c, k1, k2, k3], i) => {
      const st = stem(v, k1), p = [P[2], P[3], P[4], P[6], P[7], P[8]][i % 6];
      const S = subjonctif(v)[p.k], C = conditionnel(v)[p.k];
      items.push(choice(`C'est d'accord, à condition ${que2(p, S)}___ ${c}.`, `${KOSUBJ[p.ko]} ${k1}면 괜찮아.`, S, uniq([present(v)[p.k], C, futur(v)[p.k]]).filter((x) => x !== S), "à condition que + <b>접속법</b>"));
      items.push(choice(`Appelle-moi au cas où ${svq(p, "___").replace(/^j'___/, "je ___")} ${c}.`.replace(/^Appelle(?=.* vous )/, "Appelez"), `${KOSUBJ[p.ko]} ${k3.replace(/것이다$/, "경우에는")} 나한테 전화해.`, C, uniq([S, futur(v)[p.k], present(v)[p.k]]).filter((x) => x !== C), "au cas où + <b>조건법</b>"));
      if (i % 2 === 0) items.push(choice(`Je sortirai, à moins ${que2(p, S)}___ ${c}.`, `${KOSUBJ[p.ko]} ${st}지 않는다면 나는 나갈 거야.`.replace("않는다면", "않는다면"), S, uniq([present(v)[p.k], C, futur(v)[p.k]]).filter((x) => x !== S), "à moins que + <b>접속법</b> (~하지 않는 한)"));
      if (i % 3 === 1) items.push(write(`C'est d'accord, à condition ${que2(p, S)}___ ${c}. (${v})`, `${KOSUBJ[p.ko]} ${k1}면 괜찮아.`, S, `à condition que + 접속법 → <b>${S}</b>`));
    });
    curated(items, [
      ["Prends un parapluie au cas où il ___.", "pleuvrait", ["pleuve", "pleut", "pleuvra"], "비가 올 경우를 대비해 우산 가져가.", "au cas où + <b>조건법</b>"],
      ["___ d'urgence, appelez le 112.", "En cas", ["Au cas", "À condition", "Si"], "긴급 상황에는 112로 전화하세요.", "en cas de + 명사"],
      ["Tu peux sortir à condition ___ rentrer avant minuit.", "de", ["que", "à", "pour"], "자정 전에 들어온다면 나가도 돼.", "주어 같으면 à condition <b>de</b> + 동사원형"],
      ["Si jamais tu ___ Paul, dis-lui bonjour.", "vois", ["voies", "verrais", "voyais"], "혹시 폴을 보면 안부 전해 줘.", "si jamais + 직설법"],
      ["Pourvu qu'il ___ beau demain !", "fasse", ["fait", "fera", "ferait"], "내일 날씨가 좋기만 하면 좋겠다!", "pourvu que + <b>접속법</b> (제발 ~하기를)"],
      ["Dépêche-toi, ___ tu vas rater le train.", "sinon", ["si", "à moins", "pourvu"], "서둘러, 안 그러면 기차 놓쳐.", "그렇지 않으면 → <b>sinon</b>"],
      ["Avec un peu de chance, nous ___ gagner.", "pourrions", ["puissions", "pouvons été", "pourrons été"], "운이 좋으면 이길 수도 있을 텐데.", "가정 표현 + <b>조건법</b>"],
      ["Supposons qu'il ___ raison.", "ait", ["a", "aurait", "avait"], "그가 옳다고 가정해 보자.", "supposons que + 접속법"],
      ["À ta place, je ___ ce travail.", "prendrais", ["prendrai", "prenne", "prends"], "내가 너라면 그 일을 잡겠어.", "à ta place + <b>조건법</b>"],
      ["Même si tu ___, je ne te croirais pas.", "insistais", ["insistes", "insisterais", "insistes été"], "네가 고집해도 난 안 믿을 거야.", "même si + 반과거 → 조건법"],
      ["Je resterai à moins que tu ne ___ partir.", "veuilles", ["veux", "voudras", "voudrais"], "네가 떠나고 싶지 않는 한 남을게.", "à moins que (ne) + 접속법"],
    ]);
    add("fr-hypothese", take(items, 130));
  }

  /* ===== 강조 구문 (C'est … qui / que, ce qui … c'est) ===== */
  {
    const items = [];
    const TON = ["moi", "moi", "toi", "lui", "elle", "nous", "vous", "eux", "elles"];
    const TK = ["나", "나", "너", "그", "그녀", "우리", "너희", "그들", "그녀들"];
    /* 과거 관형형: 사→산, 읽→읽은, 듣→들은, 만들→만든 */
    const relP = (st) => { const h = st.slice(0, -1), c = st.slice(-1), b = (c.charCodeAt(0) - 44032) % 28; return b === 0 ? h + String.fromCharCode(c.charCodeAt(0) + 4) : c === "듣" ? h + "들은" : b === 8 ? h + String.fromCharCode(c.charCodeAt(0) - 4) : c === "있" ? h + "있던" : st + "은"; };
    PHR.forEach(([v, c, k1, k2], i) => {
      P.forEach((p, j) => {
        if ((i + j) % 3) return;
        const t = TON[j], ce = p.pl && (j >= 7) ? "Ce sont" : "C'est", f = present(v)[p.k];
        const wr = uniq([present(v)[2], present(v)[0], present(v)[5], present(v)[3]]).filter((x) => x !== f);
        const ko = `${rel(stem(v, k1))} 건 바로 ${josa(TK[j], "이야", "야")}.`;
        items.push(choice(`${ce} ${t} qui ___ ${c}.`, ko, f, wr, `C'est + 강세형 + qui → 동사는 <b>${t}</b>에 맞춰요 (${p.fr} ${f})`));
        if ((i + j) % 2 === 0) items.push(choice(`${ce} ${t} qui ${pcF(v, p).replace(/^(\S+) /, "___ ")} ${c}.`, `${relP(stem(v, k1))} 건 바로 ${josa(TK[j], "이야", "야")}.`, pcF(v, p).split(" ")[0], uniq([IRR.avoir.p[2], IRR["être"].p[2], IRR.avoir.p[p.k], IRR["être"].p[p.k]]).filter((x) => x !== pcF(v, p).split(" ")[0]), `복합과거 조동사도 <b>${t}</b>에 맞춰요`));
      });
    });
    const TOP = [["la musique", "음악"], ["le chocolat", "초콜릿"], ["les voyages", "여행"], ["la peinture", "그림"], ["le calme", "고요함"], ["les gens", "사람들"], ["le cinéma", "영화"], ["la mer", "바다"]];
    TOP.forEach(([t, k]) => {
      items.push(choice(`___ j'aime, c'est ${t}.`, `내가 좋아하는 건 ${josa(k, "이야", "야")}.`, "Ce que", ["Ce qui", "Ce dont", "Qu'est-ce que"], "aimer 의 목적어 → <b>Ce que</b>"));
      items.push(choice(`___ me plaît, c'est ${t}.`, `내 마음에 드는 건 ${josa(k, "이야", "야")}.`, "Ce qui", ["Ce que", "Ce dont", "Qui"], "plaire 의 주어 → <b>Ce qui</b>"));
      items.push(choice(`___ j'ai besoin, c'est ${t}.`, `내게 필요한 건 ${josa(k, "이야", "야")}.`, "Ce dont", ["Ce que", "Ce qui", "Dont"], "avoir besoin <b>de</b> → <b>Ce dont</b>"));
    });
    curated(items, [
      ["C'est à toi ___ je parle !", "que", ["qui", "dont", "à qui"], "내가 말하는 건 너한테야!", "C'est + 전치사구 + <b>que</b>"],
      ["C'est en 1998 ___ je suis née.", "que", ["qui", "où", "quand"], "내가 태어난 건 1998년이야.", "시간 강조도 <b>que</b>"],
      ["C'est Marie ___ a gagné.", "qui", ["que", "qu'", "dont"], "이긴 건 마리야.", "주어 강조 → <b>qui</b>"],
      ["C'est ce livre ___ je cherchais.", "que", ["qui", "dont", "ce que"], "내가 찾던 건 이 책이야.", "목적어 강조 → <b>que</b>"],
      ["Moi, ___, j'adore le jazz.", "je", ["moi", "me", "j'"], "나는 말이지, 재즈를 아주 좋아해.", "강세형으로 주어 강조: Moi, je…"],
      ["Le jazz, je ___ adore !", "l'", ["le", "en", "y"], "재즈, 나 그거 정말 좋아해!", "앞으로 뺀 명사를 대명사로 다시 받기: je <b>l'</b>adore"],
      ["Ce qui est important, ___ la santé.", "c'est", ["ce sont", "est", "il est"], "중요한 건 건강이다.", "Ce qui …, <b>c'est</b> …"],
      ["Ce sont mes parents ___ m'ont aidée.", "qui", ["que", "qu'", "dont"], "나를 도와준 건 부모님이야.", "복수 강조 → Ce sont … <b>qui</b>"],
      ["C'est de ce film ___ je t'ai parlé.", "que", ["dont", "qui", "duquel"], "내가 말한 건 이 영화에 대해서야.", "전치사(de)가 앞에 나왔으니 <b>que</b> (dont ✗)"],
    ]);
    add("fr-mise-en-relief", take(items, 140));
  }

  /* ===== ce qui · ce que · ce dont · ce à quoi ===== */
  {
    const items = [];
    // [동사구 (tu 형태 만드는 함수), 종류, 한국어]
    const V = [
      ["as besoin", "dont", "필요한 것"], ["as envie", "dont", "원하는 것"], ["te souviens", "dont", "기억나는 것"], ["rêves", "dont", "꿈꾸는 것"], ["as peur", "dont", "무서운 것"], ["parles", "dont", "말하는 것"],
      ["penses", "à quoi", "생각하는 것"], ["t'intéresses", "à quoi", "관심 있는 것"], ["t'attends", "à quoi", "기대하는 것"],
      ["veux", "que", "원하는 것"], ["préfères", "que", "더 좋아하는 것"], ["comprends", "que", "이해하는 것"], ["cherches", "que", "찾는 것"], ["fais", "que", "하는 것"],
      ["te plaît", "qui", "네 마음에 드는 것"], ["t'intéresse", "qui", "네가 흥미로워하는 것"], ["te fait peur", "qui", "너를 무섭게 하는 것"], ["se passe", "qui", "일어나는 일"],
    ];
    const FR = ["Dis-moi", "Explique-moi", "Je ne sais pas", "Je me demande"];
    V.forEach(([vp, kind, ko], i) => FR.forEach((f, j) => {
      const right = kind === "à quoi" ? "ce à quoi" : "ce " + kind;
      const ww = ["ce que", "ce qui", "ce dont", "ce à quoi"].filter((x) => x !== right);
      const subj = kind === "qui" ? "" : "tu ";
      const q = `${f} ___ ${subj}${vp}.`.replace("ce que tu", "ce que tu");
      const kos = { "Dis-moi": "말해 줘", "Explique-moi": "설명해 줘", "Je ne sais pas": "모르겠어", "Je me demande": "궁금해" }[f];
      const kk = kind === "qui" ? ko : `네가 ${ko}`;
      items.push(choice(q, `${josa(kk, "이 뭔지", "가 뭔지")} ${kos}.`.replace(/것이 뭔지|것가 뭔지/, "게 뭔지").replace("일이 뭔지", "일이 뭔지"), right, ww, kind === "dont" ? "<b>de</b> 로 이어지는 동사 → <b>ce dont</b>" : kind === "à quoi" ? "<b>à</b> 로 이어지는 동사 → <b>ce à quoi</b>" : kind === "que" ? "목적어 → <b>ce que</b>" : "주어 → <b>ce qui</b>"));
    }));
    const DEV = [["avoir besoin", "J'ai besoin", "내가 필요한"], ["parler", "Je t'ai parlé", "내가 너한테 말했던"], ["rêver", "J'ai toujours rêvé", "내가 늘 꿈꾸던"], ["se souvenir", "Je me souviens", "내가 기억하는"]];
    N.filter((n) => ["livre", "maison", "voiture", "ordinateur", "photo", "film", "chanson", "tableau", "robe", "vélo", "appartement", "jardin"].includes(n.fr)).forEach((n, i) => {
      const [, d, k] = DEV[i % DEV.length];
      const art = n.v ? "l'" : n.g === "f" ? "la " : "le ";
      items.push(choice(`C'est ${art}${n.fr} ___ ${d.charAt(0).toLowerCase() + d.slice(1)}.`.replace("dont j'", "dont j'").replace(/___ je/, "___ je").replace(/___ j'/, "___ j'"), `${k} ${josa(n.ko, "이야", "야")}.`, "dont", ["que", "qui", "duquel"], "de 동사(avoir besoin de, parler de…) → <b>dont</b>"));
      items.push(write(`Voilà ${art}${n.fr} ___ je t'ai parlé.`, `이게 내가 말했던 ${josa(n.ko, "이야", "야")}.`, "dont", "parler de → <b>dont</b>"));
    });
    curated(items, [
      ["Le jour ___ je suis arrivée, il pleuvait.", "où", ["quand", "que", "dont"], "내가 도착한 날 비가 왔다.", "시간을 가리키는 관계사 → <b>où</b> (quand ✗)"],
      ["Tout ___ brille n'est pas or.", "ce qui", ["ce que", "qui", "que"], "반짝인다고 다 금은 아니다.", "tout + <b>ce qui</b> (주어)"],
      ["Fais tout ___ tu veux.", "ce que", ["ce qui", "que", "dont"], "하고 싶은 거 다 해.", "tout + <b>ce que</b> (목적어)"],
      ["Il n'a pas compris, ___ m'étonne.", "ce qui", ["ce que", "qui", "dont"], "그가 이해하지 못했는데, 그게 놀랍다.", "앞 문장 전체가 주어 → <b>ce qui</b>"],
      ["L'amie ___ je t'ai présenté le frère", "dont", ["que", "de qui", "duquel"], "내가 너에게 그 오빠를 소개했던 친구", "소유(~의) → <b>dont</b>"],
      ["C'est une femme ___ tout le monde admire.", "que", ["qui", "dont", "à qui"], "모두가 존경하는 여성이다.", "admirer(직접목적) → <b>que</b>"],
      ["C'est ___ je pensais !", "ce à quoi", ["ce que", "ce dont", "à quoi"], "내가 생각하던 게 바로 그거야!", "penser à → <b>ce à quoi</b>"],
      ["Il y a des choses ___ on ne parle pas.", "dont", ["que", "qui", "à quoi"], "말하지 않는 것들이 있다.", "parler de → <b>dont</b>"],
    ]);
    add("fr-relatifs-ce", take(items, 120));
  }

  /* ===== 단순과거 (읽기용) ===== */
  {
    const items = [];
    const PS = { "être": ["fut", "furent"], avoir: ["eut", "eurent"], faire: ["fit", "firent"], prendre: ["prit", "prirent"], apprendre: ["apprit", "apprirent"], comprendre: ["comprit", "comprirent"], venir: ["vint", "vinrent"], voir: ["vit", "virent"], mettre: ["mit", "mirent"], dire: ["dit", "dirent"], lire: ["lut", "lurent"], boire: ["but", "burent"], pouvoir: ["put", "purent"], vouloir: ["voulut", "voulurent"], savoir: ["sut", "surent"], devoir: ["dut", "durent"], "écrire": ["écrivit", "écrivirent"], "naître": ["naquit", "naquirent"], mourir: ["mourut", "moururent"], vivre: ["vécut", "vécurent"], "connaître": ["connut", "connurent"], courir: ["courut", "coururent"], recevoir: ["reçut", "reçurent"], peindre: ["peignit", "peignirent"], ouvrir: ["ouvrit", "ouvrirent"] };
    const ps = (v) => {
      if (PS[v]) return PS[v];
      if (/er$/.test(v)) { const s = v.slice(0, -2); return [(s.endsWith("g") ? s + "e" : s.endsWith("c") ? s.slice(0, -1) + "ç" : s) + "a", s + "èrent"]; }
      const s = v.slice(0, -2); return [s + "it", s + "irent"];
    };
    G.KO.ps = ps;
    PHR.forEach(([v, c, k1, k2], i) => {
      const [s3, p3] = ps(v);
      items.push(choice(`Ce jour-là, il ___ ${c}.`, `그날 그는 ${k2}. (소설 속 과거)`, s3, uniq([p3, pcF(v, P[3]), imparfait(v)[2], present(v)[2]]).filter((x) => x !== s3).slice(0, 3), `단순과거 3인칭 단수 → <b>${s3}</b> (= ${pcF(v, P[3])})`));
      items.push(choice(`Ce soir-là, ils ___ ${c}.`, `그날 밤 그들은 ${k2}.`, p3, uniq([s3, pcF(v, P[7]), imparfait(v)[5]]).filter((x) => x !== p3), `단순과거 3인칭 복수 → <b>${p3}</b>`));
      items.push(choice(`« Il ${s3} ${c}. » — ${s3} 의 동사원형은?`, `그는 ${k2}.`, v, uniq([PHR[(i + 3) % PHR.length][0], PHR[(i + 7) % PHR.length][0], PHR[(i + 11) % PHR.length][0]]).filter((x) => x !== v), `${s3} = <b>${v}</b> 의 단순과거`));
    });
    Object.entries(PS).slice(0, 12).forEach(([v, [s3]]) => items.push(write(`${v} → il ___ (단순과거)`, "", s3, `<b>${s3}</b>`)));
    curated(items, [
      ["Victor Hugo ___ en 1802.", "naquit", ["naissa", "naît", "naquis"], "빅토르 위고는 1802년에 태어났다.", "naître → <b>naquit</b>"],
      ["Le roi ___ en 1715.", "mourut", ["moura", "mourit", "meurt"], "왕은 1715년에 죽었다.", "mourir → <b>mourut</b>"],
      ["Soudain, la porte s'___.", "ouvrit", ["ouvra", "ouvrut", "ouvre"], "갑자기 문이 열렸다.", "ouvrir → <b>ouvrit</b>"],
      ["Ils ___ heureux et eurent beaucoup d'enfants.", "vécurent", ["vivèrent", "vivirent", "vécut"], "그들은 행복하게 살았고 아이를 많이 낳았다.", "동화의 마지막 문장! vivre → <b>vécurent</b>"],
      ["Il était une fois une princesse qui ___ dans un château.", "vivait", ["vécut", "vit", "vivra"], "옛날 옛적에 성에 사는 공주가 있었다.", "배경 묘사는 <b>반과거</b>, 사건은 단순과거"],
      ["Elle se leva, prit son manteau et ___.", "sortit", ["sortait", "sorta", "est sortie"], "그녀는 일어나 코트를 들고 나갔다.", "연속 사건 → 단순과거 <b>sortit</b>"],
      ["Nous ___ la nouvelle le lendemain.", "apprîmes", ["apprimes", "apprenâmes", "apprit"], "우리는 다음 날 그 소식을 알았다.", "nous 단순과거 → -<b>îmes</b> (드물게 쓰여요)"],
    ]);
    add("fr-passe-simple", take(items, 130));
  }

  /* ===== 부정법 과거 · 완료 분사 (après avoir fait, ayant fini) ===== */
  {
    const items = [];
    const REF = ["me", "me", "te", "se", "se", "nous", "vous", "se", "se"];
    const RES = ["repose", "repose", "reposes", "repose", "repose", "reposons", "reposez", "reposent", "reposent"];
    PHR.filter(([v]) => !["habiter", "aimer", "rester", "dormir", "rentrer"].includes(v)).forEach(([v, c, k1], i0) => [0, 1].forEach((h) => {
      const i = i0 + h * 4, p = P[(i0 + h * 4) % P.length], st = stem(v, k1);
      const aux = auxOf(v) === "être" ? "être" : "avoir", part = aux === "être" ? agree(pp(v), p) : pp(v);
      const right = `${aux} ${part}`;
      const main = `${p.fr} ${REF[j(p)]}${RES[j(p)]}`.replace(/(me|te|se) (?=[aeiouh])/, (m, x) => x[0] + "'");
      function j(pp) { return P.indexOf(pp); }
      const wr = uniq([`${aux === "être" ? "avoir" : "être"} ${part}`, `${aux} ${v}`, aux === "être" ? `être ${pp(v)}${p.g === "f" ? "" : "e"}` : `avoir ${pp(v)}${/s$/.test(pp(v)) ? "e" : "s"}`, `${aux === "être" ? "étant" : "ayant"} ${part}`]).filter((x) => x !== right);
      items.push(choice(`Après ___ ${c}, ${main.replace(/^(\S+) (\S+)$/, "$1 $2").replace(/^(\w+) (\w+)$/, "$1 $2")}.`.replace(/\b(me|te|se|nous|vous)(re|r)/, "$1 $2").replace(/ (me|te|se|nous|vous) ?(repos)/, " $1 $2"), `${p.ko} ${st}고 나서 쉰다.`, right, wr, `après + <b>부정법 과거</b> (${aux} + 과거분사${aux === "être" ? ", 주어에 일치" : ""})`));
      const ay = `${aux === "être" ? "Étant" : "Ayant"} ${part}`;
      if (i % 2 === 0) items.push(choice(`___ ${c}, ${main}.`.replace(/(me|te|se|nous|vous)(repos)/, "$1 $2"), `${p.ko} ${st}고 나서 쉰다.`, ay, [`${aux === "être" ? "Ayant" : "Étant"} ${part}`, `En ${pp(v)}`, `${aux === "être" ? "Étant" : "Ayant"} ${v}`], `완료 분사 → <b>${aux === "être" ? "étant" : "ayant"}</b> + 과거분사`));
      if (i % 3 === 1) items.push(write(`Après ___ ${c}, ${main}. (${v})`.replace(/(me|te|se|nous|vous)(repos)/, "$1 $2"), `${p.ko} ${st}고 나서 쉰다.`, right, `<b>${right}</b>`));
    }));
    curated(items, [
      ["Il est parti sans ___ au revoir.", "dire", ["dit", "avoir dire", "disant"], "그는 인사도 없이 떠났다.", "sans + 동사원형"],
      ["Il est parti sans avoir ___.", "payé", ["payer", "payant", "payée"], "그는 돈도 안 내고 떠났다.", "sans + <b>부정법 과거</b>"],
      ["Je te remercie de m'___ aidée.", "avoir", ["être", "ayant", "a"], "도와줘서 고마워.", "remercier de + <b>avoir</b> + 과거분사"],
      ["Elle regrette d'___ partie si tôt.", "être", ["avoir", "étant", "est"], "그녀는 그렇게 일찍 떠난 걸 후회한다.", "partir → <b>être</b> partie"],
      ["Après s'être ___, elle est sortie.", "habillée", ["habillé", "habiller", "habillées"], "그녀는 옷을 입고 나서 나갔다.", "대명동사 → être, 주어(elle)에 일치"],
      ["Je suis content d'avoir ___ ce film.", "vu", ["voir", "vue", "voyant"], "이 영화를 봐서 기쁘다.", "avoir + <b>vu</b>"],
      ["___ fini mes devoirs, je suis allée au cinéma.", "Ayant", ["Étant", "Avoir", "Après"], "숙제를 끝내고 영화관에 갔다.", "<b>Ayant</b> + 과거분사"],
      ["Une fois ___, ils ont dîné.", "arrivés", ["arrivé", "arriver", "arrivant"], "도착하자마자 그들은 저녁을 먹었다.", "une fois + 과거분사 (주어에 일치)"],
    ]);
    add("fr-infinitif-passe", take(items, 130));
  }

  /* ===== 사역 faire · laisser ===== */
  {
    const items = [];
    // [동사원형, 목적어, 목적어 한국어, 한국어 현재, 한국어 과거, 대명사, 과거분사]
    const SV = [
      ["réparer", "ma voiture", "내 차", "차를 수리 맡긴다", "차를 수리 맡겼다", "la", "réparé"], ["nettoyer", "le tapis", "카펫", "카펫 세탁을 맡긴다", "카펫 세탁을 맡겼다", "le", "nettoyé"],
      ["construire", "une maison", "집", "집을 짓는다(업체에 맡겨)", "집을 지었다(업체에 맡겨)", "la", "construit"], ["livrer", "les courses", "장 본 것", "장 본 것을 배달시킨다", "장 본 것을 배달시켰다", "les", "livré"],
      ["faire", "un gâteau", "케이크", "케이크를 주문 제작한다", "케이크를 주문 제작했다", "le", "fait"], ["traduire", "le document", "문서", "문서 번역을 맡긴다", "문서 번역을 맡겼다", "le", "traduit"],
      ["peindre", "la cuisine", "부엌", "부엌 페인트칠을 맡긴다", "부엌 페인트칠을 맡겼다", "la", "peint"], ["installer", "internet", "인터넷", "인터넷 설치를 받는다", "인터넷 설치를 받았다", "l'", "installé"],
      ["changer", "les pneus", "타이어", "타이어를 교체 맡긴다", "타이어를 교체 맡겼다", "les", "changé"], ["imprimer", "les photos", "사진", "사진 인화를 맡긴다", "사진 인화를 맡겼다", "les", "imprimé"],
      ["venir", "le médecin", "의사", "의사를 부른다", "의사를 불렀다", "le", "venu"],
    ];
    SV.forEach(([inf, obj, ok, kp, kpast, pro, ppx], i) => {
      P.forEach((p, j) => {
        const F = IRR.faire.p[p.k], A = IRR.avoir.p[p.k];
        if ((i + j) % 2 === 0) items.push(choice(`${cap(p.fr)} ___ ${obj}.`, `${p.ko} ${kp}.`, `${F} ${inf}`, [`${F} ${ppx}`, `${A} ${inf}`, `${F} à ${inf}`], "남에게 시킬 때 → <b>faire</b> + 동사원형"));
        else items.push(choice(`${cap(p.fr === "je" ? "j'" : p.fr + " ")}___ ${obj}.`.replace("J'___", "J'___"), `${p.ko} ${kpast}.`, `${A} fait ${inf}`, [`${A} ${ppx}`, `${A} faite ${inf}`, `${IRR["être"].p[p.k]} fait ${inf}`], "복합과거: avoir + <b>fait</b> + 동사원형 (fait 는 일치 안 함)"));
      });
      items.push(choice(`— Et ${obj} ? — Je ___ fais ${inf} demain.`, `— ${ok}${bat(ok[ok.length - 1]) ? "은" : "는"}? — 내일 맡길 거야.`.replace("의사는? — 내일 맡길 거야", "의사는? — 내일 부를 거야"), pro, ["lui", "y", "en"].concat(pro === "les" ? ["la"] : ["les"]).slice(0, 3), "목적어 대명사는 <b>faire 앞</b>에: je " + pro + (pro.endsWith("'") ? "" : " ") + "fais " + inf));
      items.push(write(`Je ___ ${inf} ${obj}. (faire, 현재)`, `나는 ${kp}.`, "fais", "<b>fais</b> + 동사원형"));
    });
    const SE = ["me", "me", "te", "se", "se", "nous", "vous", "se", "se"];
    P.forEach((p, j) => {
      const F = IRR.faire.p[p.k];
      items.push(choice(`${cap(p.fr)} ___ les cheveux.`, `${p.ko} 미용실에서 머리를 자른다.`, `${SE[j]} ${F} couper`, [`${SE[j]} ${F} coupé`, `${F} couper`, `${SE[j]} coupe`], "남이 내 머리를 잘라 줄 때 → <b>se faire</b> + 동사원형"));
    });
    curated(items, [
      ["Le film m'a fait ___.", "pleurer", ["pleuré", "pleure", "pleurant"], "영화가 나를 울렸다.", "faire + 동사원형 = ~하게 만들다"],
      ["Laisse-moi ___ !", "parler", ["parle", "parlé", "de parler"], "내가 말하게 해 줘!", "<b>laisser</b> + 동사원형 = ~하게 두다"],
      ["Elle a laissé les enfants ___ dans le jardin.", "jouer", ["jouent", "joué", "à jouer"], "그녀는 아이들을 정원에서 놀게 두었다.", "laisser + 동사원형"],
      ["Je me suis fait ___ mon portefeuille.", "voler", ["volé", "volée", "vol"], "지갑을 도둑맞았다.", "se faire + 동사원형 = ~당하다"],
      ["Ne me fais pas ___ !", "rire", ["ris", "ri", "rire de"], "웃기지 마!", "faire rire = 웃기다"],
      ["Il fait ___ ses devoirs à son fils.", "faire", ["fait", "à faire", "de faire"], "그는 아들에게 숙제를 시킨다.", "faire faire = ~하게 시키다"],
      ["Elle s'est fait ___ une robe.", "faire", ["faite", "fait", "fais"], "그녀는 원피스를 맞췄다.", "se faire faire = 맞추다"],
      ["J'ai fait ___ le médecin.", "venir", ["venu", "viens", "venue"], "의사를 불렀다.", "faire venir = 부르다"],
      ["Les photos ? Je les ai fait ___.", "imprimer", ["imprimées", "imprimé", "imprimés"], "사진? 인화 맡겼어.", "faire + 동사원형 앞의 fait 는 <b>일치 없음</b>"],
    ]);
    add("fr-faire-causatif", take(items, 130));
  }

  /* ===== y · en · 강세형 (penser à / parler de) ===== */
  {
    const items = [];
    // [tu 동사, 사물 목적어, 사물 질문 ko, 긍정 답, 부정 답, 사람 목적어, 사람 답, 사람 질문 ko]
    const V = [
      ["Tu penses", "à ton examen", "시험 생각해?", "j'y pense", "je n'y pense pas", "à ta mère", "je pense à elle", "엄마 생각해?"],
      ["Tu t'intéresses", "à la politique", "정치에 관심 있어?", "je m'y intéresse", "je ne m'y intéresse pas", "à cet artiste", "je m'intéresse à lui", "이 예술가에 관심 있어?"],
      ["Tu fais attention", "à tes affaires", "네 물건 신경 써?", "j'y fais attention", "je n'y fais pas attention", "à ton petit frère", "je fais attention à lui", "남동생 신경 써?"],
      ["Tu t'habitues", "à la vie à Paris", "파리 생활에 익숙해지고 있어?", "je m'y habitue", "je ne m'y habitue pas", "à ton nouveau patron", "je m'habitue à lui", "새 사장님한테 익숙해지고 있어?"],
      ["Tu tiens", "à cette bague", "이 반지 아껴?", "j'y tiens", "je n'y tiens pas", "à tes amis", "je tiens à eux", "친구들 아껴?"],
      ["Tu réfléchis", "à ma proposition", "내 제안 생각해 보고 있어?", "j'y réfléchis", "je n'y réfléchis pas", "à ton avenir avec Paul", "j'y réfléchis", "폴과의 미래를 생각해 보고 있어?"],
      ["Tu crois", "à cette histoire", "이 이야기 믿어?", "j'y crois", "je n'y crois pas", "en Dieu", "je crois en lui", "신을 믿어?"],
      ["Tu parles", "de ton voyage", "여행 얘기해?", "j'en parle", "je n'en parle pas", "de ton frère", "je parle de lui", "형 얘기해?"],
      ["Tu t'occupes", "du jardin", "정원 돌봐?", "je m'en occupe", "je ne m'en occupe pas", "de ta grand-mère", "je m'occupe d'elle", "할머니 돌봐?"],
      ["Tu te souviens", "de ce voyage", "그 여행 기억해?", "je m'en souviens", "je ne m'en souviens pas", "de Paul", "je me souviens de lui", "폴 기억해?"],
      ["Tu as besoin", "de ce livre", "이 책 필요해?", "j'en ai besoin", "je n'en ai pas besoin", "de tes amis", "j'ai besoin d'eux", "친구들이 필요해?"],
      ["Tu as peur", "des orages", "천둥 번개 무서워?", "j'en ai peur", "je n'en ai pas peur", "de ce chien", "j'ai peur de lui", "이 개 무서워?"],
      ["Tu es fière", "de ton travail", "네 작품이 자랑스러워?", "j'en suis fière", "je n'en suis pas fière", "de ta fille", "je suis fière d'elle", "딸이 자랑스러워?"],
      ["Tu rêves", "de ce voyage", "그 여행을 꿈꿔?", "j'en rêve", "je n'en rêve pas", "de ton ex", "je rêve de lui", "전 남친 꿈 꿔?"],
      ["Tu te moques", "de mon accent", "내 억양 놀리는 거야?", "je m'en moque", "je ne m'en moque pas", "de ta sœur", "je me moque d'elle", "언니 놀리는 거야?"],
      ["Tu t'approches", "de la fenêtre", "창문 쪽으로 가?", "je m'en approche", "je ne m'en approche pas", "de ce garçon", "je m'approche de lui", "그 남자애한테 다가가?"],
    ];
    const swap = (x) => (x.includes("y ") || x.includes("'y") ? x.replace(/\by\b/, "en").replace("'y ", "'en ") : x.replace(/\ben\b/, "y").replace("'en ", "'y "));
    V.forEach(([tq, th, tko, ans, neg, pers, pans, pko]) => {
      const prep = th.startsWith("à") ? "à" : "de", pro = prep === "à" ? "y" : "en";
      const persWrong = pans.replace(/(à|de|d') ?(lui|elle|eux)/, (m, a, t) => (prep === "à" ? "lui " : "le "));
      items.push(choice(`— ${tq} ${th} ? — Oui, ___.`, `— ${tko} — 응.`, ans, uniq([swap(ans), pans, ans.replace(/ y | en |'y |'en /, (m) => (m.startsWith("'") ? "e " : " ")).replace(/^j'e /, "je ")]).filter((x) => x !== ans && x), `사물 + <b>${prep}</b> → <b>${pro}</b> (동사 앞)`));
      if (!pans.includes(" y ") && !pans.includes("j'y")) items.push(choice(`— ${tq} ${pers} ? — Oui, ___.`, `— ${pko} — 응.`, pans, uniq([ans, swap(ans)]).filter((x) => x !== pans), `사람 → ${prep} + <b>강세형</b> (y/en 대신)`));
      items.push(choice(`— ${tq} ${th} ? — Non, ___.`, `— ${tko} — 아니.`, neg, uniq([swap(neg), neg.replace(/^je n'(y|en) /, "je ne $1 ").replace(/^je ne m'(y|en) /, "je ne me $1 "), neg.replace(" pas", "").replace(/(\S+)$/, "pas $1")]).filter((x) => x !== neg), "부정: ne + <b>" + pro + "</b> + 동사 + pas"));
      items.push(write(`— ${tq} ${th} ? — Oui, ___. (대명사로)`, `— ${tko} — 응.`, ans, `<b>${ans}</b>`));
      if (!pans.includes("j'y")) items.push(write(`— ${tq} ${pers} ? — Oui, ___. (강세형으로)`, `— ${pko} — 응.`, pans, `사람 → <b>${pans}</b>`));
    });
    curated(items, [
      ["— Tu penses à tes vacances ? — Oui, j'___ pense souvent.", "y", ["en", "lui", "le"], "휴가 생각해? 응, 자주 해.", "penser à + 사물 → <b>y</b>"],
      ["— Tu as des frères ? — Oui, j'___ ai deux.", "en", ["y", "les", "leur"], "형제 있어? 응, 둘 있어.", "숫자와 함께 → <b>en</b>"],
      ["— Tu téléphones à Marie ? — Oui, je ___ téléphone.", "lui", ["y", "à elle", "la"], "마리한테 전화해? 응.", "téléphoner à qn → 간접목적 <b>lui</b> (penser à 와 달라요!)"],
      ["— Tu penses à Marie ? — Oui, je pense ___.", "à elle", ["lui", "y", "la"], "마리 생각해? 응.", "penser à + 사람 → <b>à elle</b> (lui ✗)"],
      ["— Tu es allé à Rome ? — Oui, j'___ suis allé l'an dernier.", "y", ["en", "le", "lui"], "로마에 가 봤어? 응, 작년에.", "장소 → <b>y</b>"],
      ["— Tu reviens de Rome ? — Oui, j'___ reviens.", "en", ["y", "le", "lui"], "로마에서 돌아오는 길이야? 응.", "de + 장소 → <b>en</b>"],
      ["Je m'___ fiche !", "en", ["y", "le", "lui"], "알 게 뭐야!", "s'en ficher = 신경 안 쓰다 (숙어)"],
      ["Je n'___ peux rien.", "y", ["en", "le", "lui"], "나도 어쩔 수 없어.", "n'y pouvoir rien (숙어)"],
      ["On ___ va ?", "y", ["en", "le", "s'en"], "가자?", "on y va = 가자"],
      ["Allez, je m'___ vais !", "en", ["y", "le", "lui"], "자, 나 간다!", "s'en aller = 떠나다"],
      ["— Tu as pensé à acheter du pain ? — Oui, j'___ ai pensé.", "y", ["en", "le", "lui"], "빵 사는 거 기억했어? 응.", "복합과거: 대명사는 조동사 앞 → j'<b>y</b> ai pensé"],
      ["— Tu as parlé de ce problème ? — Oui, j'___ ai parlé.", "en", ["y", "le", "lui"], "그 문제 얘기했어? 응.", "j'<b>en</b> ai parlé"],
      ["C'est une bonne idée. Penses-___ !", "y", ["en", "le", "lui"], "좋은 생각이야. 생각해 봐!", "긍정 명령: Penses-<b>y</b> (s 추가)"],
      ["Ce problème ? N'___ pense plus !", "y", ["en", "le", "lui"], "그 문제? 이제 생각하지 마!", "부정 명령: N'<b>y</b> pense plus"],
      ["Tu as des fraises ? Donne-m'___ deux.", "en", ["y", "les", "le"], "딸기 있어? 두 개 줘.", "Donne-m'<b>en</b> (moi + en → m'en)"],
      ["Tes clés ? Je ne m'___ souviens plus.", "en", ["y", "les", "le"], "네 열쇠? 더는 기억이 안 나.", "se souvenir de → <b>en</b>"],
      ["— Il s'intéresse à l'art ? — Oui, il s'___ intéresse beaucoup.", "y", ["en", "le", "lui"], "그는 미술에 관심 있어? 응, 많이.", "s'intéresser à → <b>y</b>"],
      ["— Tu as besoin de ta voiture ? — Non, je n'___ ai pas besoin.", "en", ["y", "la", "lui"], "차 필요해? 아니, 필요 없어.", "avoir besoin de → <b>en</b>"],
      ["— Elle se souvient de ses grands-parents ? — Oui, elle se souvient ___.", "d'eux", ["en", "les", "leur"], "그녀는 조부모님을 기억해? 응.", "사람 → de + <b>eux</b>"],
      ["— Vous pensez à vos enfants ? — Oui, nous pensons ___.", "à eux", ["y", "leur", "les"], "아이들 생각하세요? 네.", "penser à + 사람 → <b>à eux</b>"],
      ["Il y a du gâteau ; tu ___ veux ?", "en", ["y", "le", "la"], "케이크 있는데 먹을래?", "부분관사 du → <b>en</b>"],
      ["Le cinéma ? On ___ va ce soir.", "y", ["en", "le", "lui"], "영화관? 오늘 밤 가자.", "장소 → <b>y</b>"],
    ]);
    add("fr-y-en-avance", take(items, 120));
  }
})();
