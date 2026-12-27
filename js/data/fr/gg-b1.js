/* 프랑스어 문법 문제 은행 — B1 (가벼운학습지 B1 36~51주차 범위) */
(function () {
  const G = window.GG;
  const { add, choice, write, take, cap, others, josa, uniq, shuffle, P, sv, vowel, present, pp, auxOf, agree, imparfait, futur, conditionnel, subjonctif, IRR, PHR, N, MASS } = G;

  /* ---------- 한국어 도우미 (B2·C1 파일도 G.KO 로 같이 써요) ---------- */
  const bat = (ch) => (ch.charCodeAt(0) - 0xac00) % 28; // 받침 번호 (0 없음, 8 ㄹ, 20 ㅆ)
  const STEM_FIX = { habiter: "파리에 살", vendre: "그림을 팔", "écouter": "음악을 듣" };
  const stem = (v, k) => {
    if (STEM_FIX[v]) return STEM_FIX[v];
    if (/는다$/.test(k)) return k.slice(0, -2);
    const c = k.charCodeAt(k.length - 2);
    if (c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 === 4) return k.slice(0, -2) + String.fromCharCode(c - 4);
    return k.replace(/다$/, "");
  };
  const aeo = (k2) => { const c = k2.charCodeAt(k2.length - 2); return (c - 0xac00) % 28 === 20 ? k2.slice(0, -2) + String.fromCharCode(c - 20) : k2.replace(/다$/, ""); };
  // 관형형 현재: 하 → 하는, 살 → 사는, 듣 → 듣는
  const rel = (st) => { const c = st[st.length - 1]; return bat(c) === 8 ? st.slice(0, -1) + String.fromCharCode(c.charCodeAt(0) - 8) + "는" : st + "는"; };
  // 명령 인용: 하 → 하라고, 살 → 살라고, 듣 → 들으라고, 먹 → 먹으라고
  const DIEUT = { "음악을 듣": "음악을 들으" };
  const rago = (st) => { if (DIEUT[st]) return DIEUT[st] + "라고"; const b = bat(st[st.length - 1]); return b === 0 || b === 8 ? st + "라고" : st + "으라고"; };
  const tende = (k3) => k3.replace(/것이다$/, "텐데"); // 할 것이다 → 할 텐데
  const KOSUBJ = { "나는": "내가", "나(여)는": "내가", "너는": "네가", "그는": "그가", "그녀는": "그녀가", "우리는": "우리가", "너희는": "너희가", "그들은": "그들이", "그녀들은": "그녀들이" };
  const STATE = new Set(["aimer", "habiter"]);
  const ne = (form) => (vowel(form) ? "n'" : "ne ");
  const que = (w) => (vowel(w) ? "qu'" : "que ");
  const de = (w) => (vowel(w) ? "d'" : "de ");
  const pqp = (v, p) => { const aux = auxOf(v) === "être" ? imparfait("être") : imparfait("avoir"); return aux[p.k] + " " + (auxOf(v) === "être" ? agree(pp(v), p) : pp(v)); };
  const condPasse = (v, p) => { const aux = auxOf(v) === "être" ? conditionnel("être") : conditionnel("avoir"); return aux[p.k] + " " + (auxOf(v) === "être" ? agree(pp(v), p) : pp(v)); };
  const pcF = (v, p) => { const aux = auxOf(v) === "être" ? IRR["être"].p : IRR.avoir.p; return aux[p.k] + " " + (auxOf(v) === "être" ? agree(pp(v), p) : pp(v)); };
  G.KO = { bat, stem, aeo, rel, rago, tende, KOSUBJ, STATE, ne, que, de, pqp, condPasse, pcF };
  const curated = (items, list) => list.forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));

  /* ===== 36주차 · 관사를 쓰지 않는 경우 ===== */
  {
    const items = [];
    const JOBS = [["médecin", "médecin", "의사"], ["professeur", "professeure", "선생님"], ["étudiant", "étudiante", "학생"], ["avocat", "avocate", "변호사"], ["infirmier", "infirmière", "간호사"], ["ingénieur", "ingénieure", "엔지니어"], ["artiste", "artiste", "예술가"], ["cuisinier", "cuisinière", "요리사"], ["journaliste", "journaliste", "기자"], ["vendeur", "vendeuse", "판매원"], ["peintre", "peintre", "화가"], ["architecte", "architecte", "건축가"], ["serveur", "serveuse", "종업원"], ["photographe", "photographe", "사진작가"]];
    const PP = [P[0], P[1], P[3], P[4], P[7], P[8]];
    JOBS.forEach(([m, f, ko], i) => {
      PP.forEach((p, j) => {
        let job = p.g === "f" ? f : m; if (p.pl) job += "s";
        const be = sv(p, IRR["être"].p[p.k]);
        const art = p.pl ? "des" : p.g === "f" ? "une" : "un";
        if ((i + j) % 2 === 0) items.push(choice("___", `${p.ko} ${ko}${josa(ko, "이다", "다").slice(ko.length)}.`, cap(`${be} ${job}.`), [cap(`${be} ${art} ${job}.`), cap(`${be} ${p.pl ? "les" : p.g === "f" ? "la" : "le"} ${job}.`), cap(`${be} de ${job}.`)], `être + 직업 → <b>관사 없이</b>: ${be} ${job}`));
        else if (!p.pl) items.push(choice("___", `그 사람은 ${josa(ko, "이에요", "예요")}. (C'est로)`, `C'est ${p.g === "f" ? "une" : "un"} ${p.g === "f" ? f : m}.`, [`C'est ${p.g === "f" ? f : m}.`, `C'est de ${m}.`, `Il est un ${m}.`], `<b>c'est</b> 뒤에는 관사가 필요해요 → C'est ${p.g === "f" ? "une" : "un"} ${p.g === "f" ? f : m}`));
      });
      items.push(write(`Mon frère est ___. (${ko})`, `우리 형은 ${josa(ko, "이에요", "예요")}.`, m, `être + 직업은 관사 없이 → <b>${m}</b>`));
    });
    const QTY = [["beaucoup", "이 많다", "가 많다"], ["un peu", "이 조금 있다", "가 조금 있다"], ["assez", "이 충분하다", "가 충분하다"], ["trop", "이 너무 많다", "가 너무 많다"], ["plus", "이 더 있다", "가 더 있다"]];
    MASS.forEach((n, i) => {
      const [q, a, b] = QTY[i % QTY.length], d = n.v ? "d'" : "de";
      items.push(choice(`Il y a ${q} ___${n.v ? "" : " "}${n.fr}.`.replace("___ ", "___ ").replace(/___(?=[a-zé])/, "___"), `${n.ko}${josa(n.ko, a, b).slice(n.ko.length)}.`, d, n.v ? ["de l'", "des", "du"] : ["du", "de la", "des"], `수량 표현(${q}) 뒤에는 <b>de / d'</b> 만: ${q} ${d}${n.v ? "" : " "}${n.fr}`));
      if (i % 2 === 0) items.push(choice(`Je ne mange pas ___${n.v ? "" : " "}${n.fr}.`, `나는 ${josa(n.ko, "을", "를")} 안 먹는다.`, d, n.v ? ["de l'", "l'", "des"] : [n.g === "m" ? "du" : "de la", "le", "des"], `부정문에서 부분관사 → <b>de / d'</b>`));
    });
    curated(items, [
      ["Un café ___ sucre, s'il vous plaît.", "sans", ["sans le", "sans du", "avec"], "설탕 없는 커피 한 잔 주세요.", "sans + 명사(관사 없음) → <b>sans sucre</b>"],
      ["Je t'aide ___ plaisir !", "avec", ["avec le", "avec du", "pour"], "기꺼이 도와줄게!", "avec plaisir (관사 없음)"],
      ["Il parle ___ colère.", "avec", ["avec la", "en la", "de la"], "그는 화가 나서 말한다.", "avec + 추상명사 → <b>avec colère</b>"],
      ["J'ai acheté une table ___ bois.", "en", ["de la", "du", "en le"], "나무 탁자를 샀다.", "재료: <b>en bois</b>"],
      ["C'est un sac ___ cuir.", "en", ["du", "de la", "à"], "가죽 가방이다.", "재료: <b>en cuir</b> (de cuir 도 가능)"],
      ["Une tasse ___ thé, s'il vous plaît.", "de", ["du", "le", "à"], "차 한 잔 주세요.", "용기 + <b>de</b> + 명사 (관사 없음)"],
      ["Je voudrais un kilo ___ pommes.", "de", ["des", "les", "du"], "사과 1킬로 주세요.", "un kilo <b>de</b> pommes"],
      ["Elle est professeur ___ français.", "de", ["du", "le", "en"], "그녀는 프랑스어 선생님이다.", "professeur <b>de</b> français"],
      ["Je ne bois ni ___ ni thé.", "café", ["le café", "du café", "de café"], "나는 커피도 차도 안 마신다.", "ni … ni … 뒤 관사 생략"],
      ["Nous partons ___ été.", "en", ["à l'", "dans l'", "au"], "우리는 여름에 떠난다.", "계절: <b>en été</b> (봄만 au printemps)"],
      ["Il est né ___ mars.", "en", ["au", "le", "à"], "그는 3월에 태어났다.", "달: <b>en mars</b>"],
      ["Elle est ___.", "française", ["une française", "la française", "de France"], "그녀는 프랑스인이다.", "être + 국적(형용사) → 관사 없이 소문자"],
      ["J'ai ___ faim !", "très", ["une", "la", "de la"], "배가 너무 고파!", "avoir faim 은 관사 없는 숙어"],
      ["Elle a ___ mal à la tête.", "très", ["un", "le", "du"], "그녀는 머리가 많이 아프다.", "avoir mal (관사 없음)"],
      ["Il a ___ besoin d'aide.", "vraiment", ["un", "le", "du"], "그는 정말 도움이 필요하다.", "avoir besoin de (관사 없음)"],
      ["Paris, capitale ___ France", "de la", ["du", "de", "à la"], "프랑스의 수도 파리", "동격 명사(capitale)는 관사 없이"],
      ["J'ai rendez-vous ___ dentiste.", "chez le", ["chez", "à dentiste", "au le"], "치과 예약이 있다.", "chez + 사람 → chez le dentiste (여기선 관사 필요!)"],
      ["Elle a de ___ yeux.", "beaux", ["des beaux", "les beaux", "belles"], "그녀는 눈이 예쁘다.", "복수 형용사 + 명사 앞 → des → <b>de</b> beaux yeux"],
    ]);
    add("fr-sans-article", take(items, 140));
  }

  /* ===== 37주차 · 비교급·최상급 ===== */
  {
    const items = [];
    const ADJ = [ // [m, f, mpl, fpl, 한국어 관형, 명사 앞?]
      ["grand", "grande", "grands", "grandes", "큰", 1], ["petit", "petite", "petits", "petites", "작은", 1], ["beau", "belle", "beaux", "belles", "아름다운", 1], ["joli", "jolie", "jolis", "jolies", "예쁜", 1],
      ["intéressant", "intéressante", "intéressants", "intéressantes", "흥미로운", 0], ["cher", "chère", "chers", "chères", "비싼", 0], ["ancien", "ancienne", "anciens", "anciennes", "오래된", 0],
      ["moderne", "moderne", "modernes", "modernes", "현대적인", 0], ["célèbre", "célèbre", "célèbres", "célèbres", "유명한", 0], ["calme", "calme", "calmes", "calmes", "조용한", 0],
    ];
    const NOUNS = N.filter((n) => ["livre", "maison", "musée", "église", "appartement", "chambre", "jardin", "tableau", "film", "chanson", "rue", "quartier", "robe", "hôtel", "ville"].includes(n.fr));
    const CTX = { maison: ["du quartier", "동네에서"], musée: ["de la ville", "도시에서"], église: ["de la ville", "도시에서"], appartement: ["de l'immeuble", "건물에서"], jardin: ["du quartier", "동네에서"], rue: ["de la ville", "도시에서"], quartier: ["de la ville", "도시에서"], hôtel: ["de la ville", "도시에서"], ville: ["de France", "프랑스에서"], chambre: ["de l'hôtel", "호텔에서"], livre: ["de l'année", "올해"], film: ["de l'année", "올해"], chanson: ["de l'année", "올해"], tableau: ["du musée", "미술관에서"], robe: ["du magasin", "가게에서"] };
    const OK = { livre: ["intéressant", "célèbre", "beau", "cher", "ancien"], film: ["intéressant", "célèbre", "beau"], chanson: ["célèbre", "belle", "jolie", "beau", "joli"], tableau: ["beau", "grand", "petit", "célèbre", "cher", "ancien", "joli", "moderne"], robe: ["beau", "joli", "cher", "moderne", "petit"] };
    const PLACE = ["calme", "grand", "petit", "beau", "joli", "cher", "ancien", "moderne", "célèbre"];
    NOUNS.forEach((n, i) => {
      ADJ.forEach((a, j) => {
        const okl = OK[n.fr] || PLACE.concat(["musée", "quartier"].includes(n.fr) ? ["intéressant"] : []);
        if (!okl.includes(a[0])) return;
        if ((i + j) % 3 === 0) return;
        const pl = (i + j) % 3 === 0, art = pl ? "les" : n.g === "f" ? "la" : "le";
        const adj = a[(n.g === "f" ? 1 : 0) + (pl ? 2 : 0)], nn = pl ? n.pl : n.fr;
        const before = a[5] && !(a[0] === "beau" && n.v);
        const right = before ? `${art} plus ${adj} ${nn}` : `${n.v && !pl ? "l'" : art + " "}${nn} ${art} plus ${adj}`;
        const wr = before ? [`${art} ${nn} plus ${adj}`, `${art} plus ${a[(n.g === "f" ? 0 : 1) + (pl ? 2 : 0)]} ${nn}`, `${pl ? "le" : art} plus ${adj} ${n.v && !pl ? "l'" + nn : nn}`.replace("le plus " + adj + " ", "plus " + adj + " ")]
          : [`${n.v && !pl ? "l'" : art + " "}${nn} plus ${adj}`, `${art} plus ${adj} ${nn}`, `${n.v && !pl ? "l'" : art + " "}${nn} ${art} plus ${a[(n.g === "f" ? 0 : 1) + (pl ? 2 : 0)]}`];
        const ko = `${CTX[n.fr][1]} 가장 ${a[4]} ${n.ko}${pl ? "들" : ""}`;
        items.push(choice(`C'est ___ ${CTX[n.fr][0]}.`.replace("C'est", pl ? "Ce sont" : "C'est"), `${ko}이에요.`.replace(/(.)이에요/, (m, c) => (bat(c) ? c + "이에요" : c + "예요")), right, wr, before ? `명사 앞 형용사(${a[0]}) → <b>${art} plus ${adj}</b> + 명사` : `명사 뒤 형용사 → 명사 + <b>${art} plus ${adj}</b> (관사 두 번)`));
      });
    });
    [["Paul", "Marie", "grand", "폴", "마리", "키가 크다"], ["Ce livre", "ce film", "intéressant", "이 책", "이 영화", "흥미롭다"], ["Le train", "l'avion", "lent", "기차", "비행기", "느리다"], ["Ma sœur", "mon frère", "jeune", "언니", "오빠", "어리다"], ["Cette robe", "cette jupe", "chère", "이 원피스", "이 치마", "비싸다"], ["Le café", "le thé", "fort", "커피", "차", "진하다"], ["Lyon", "Paris", "calme", "리옹", "파리", "조용하다"], ["Mon chat", "ton chien", "gentil", "내 고양이", "네 강아지", "순하다"]].forEach(([a, x, adj, ak, xk, ko]) => {
      const A = josa(ak, "은", "는");
      items.push(choice(`${a} est ___ ${adj} que ${x}.`, `${A} ${xk}보다 더 ${ko}.`, "plus", ["moins", "aussi", "très"], "~보다 더 → <b>plus</b> … que"));
      items.push(choice(`${a} est ___ ${adj} que ${x}.`, `${A} ${xk}만큼 ${ko}.`, "aussi", ["plus", "moins", "autant"], "~만큼 → <b>aussi</b> … que"));
      items.push(choice(`${a} est ___ ${adj} que ${x}.`, `${A} ${xk}보다 덜 ${ko}.`, "moins", ["plus", "aussi", "pas"], "~보다 덜 → <b>moins</b> … que"));
    });
    curated(items, [
      ["Ce gâteau est ___ que l'autre.", "meilleur", ["plus bon", "mieux", "plus meilleur"], "이 케이크가 다른 것보다 더 맛있다.", "bon 의 비교급 → <b>meilleur</b> (plus bon ✗)"],
      ["Cette tarte est ___ que celle d'hier.", "meilleure", ["meilleur", "mieux", "plus bonne"], "이 타르트가 어제 것보다 맛있다.", "tarte(f) → <b>meilleure</b>"],
      ["Elle chante ___ que moi.", "mieux", ["meilleur", "plus bien", "meilleure"], "그녀는 나보다 노래를 잘한다.", "부사 bien 의 비교급 → <b>mieux</b>"],
      ["C'est ___ restaurant de la ville.", "le meilleur", ["le plus bon", "le mieux", "meilleur"], "도시 최고의 식당이다.", "최상급 → <b>le meilleur</b>"],
      ["C'est elle qui danse ___.", "le mieux", ["la mieux", "le meilleur", "la meilleure"], "춤은 그녀가 제일 잘 춘다.", "부사 최상급은 항상 <b>le mieux</b>"],
      ["Le temps est ___ qu'hier.", "pire", ["plus mal", "pis", "moins bon que"], "날씨가 어제보다 더 나쁘다.", "mauvais 의 비교급 → <b>pire</b> (plus mauvais 도 가능)"],
      ["J'ai ___ livres que toi.", "plus de", ["plus", "plus des", "autant"], "나는 너보다 책이 많다.", "명사 비교 → <b>plus de</b> + 명사"],
      ["Elle travaille ___ que son frère.", "autant", ["aussi", "autant de", "tant"], "그녀는 오빠만큼 일한다.", "동사 비교(같은 정도) → <b>autant</b>"],
      ["Il y a ___ monde qu'hier.", "autant de", ["aussi", "aussi de", "autant"], "어제만큼 사람이 많다.", "명사 동등 비교 → <b>autant de</b>"],
      ["C'est le film ___ intéressant que j'aie vu.", "le plus", ["plus", "la plus", "très"], "내가 본 영화 중 가장 흥미로운 영화다.", "명사 뒤 최상급 → 명사 + <b>le plus</b> + 형용사"],
      ["C'est la ___ chose de ma vie.", "plus belle", ["plus beau", "meilleure belle", "belle plus"], "내 인생에서 가장 아름다운 일이다.", "chose(f) → la plus <b>belle</b> chose"],
      ["Il court ___ vite ___ moi.", "plus / que", ["plus / de", "le plus / que", "plus / comme"], "그는 나보다 빨리 달린다.", "부사 비교: <b>plus</b> vite <b>que</b>"],
    ]);
    add("fr-superlatif", take(items, 130));
  }

  /* ===== 38주차 · 부정형용사 (chaque, tout, plusieurs, quelques, aucun…) ===== */
  {
    const items = [];
    const CNT = { ami: "명", chat: "마리" };
    const THINGS = N.filter((n) => ["livre", "chat", "sac", "chaise", "ordinateur", "clé", "stylo", "fleur", "cadeau", "vélo", "téléphone", "photo", "tableau", "robe", "manteau", "chemise", "voiture", "ami", "chanson", "film"].includes(n.fr));
    THINGS.forEach((n, i) => {
      const c = CNT[n.fr] || "개", f = n.g === "f";
      const ko1 = josa(n.ko, "이", "가");
      if (!["chanson", "film"].includes(n.fr)) {
        items.push(choice(`J'ai ___ ${n.pl}.`, `나는 ${ko1} 여러 ${c} 있다.`, "plusieurs", ["chaque", f ? "toutes" : "tous", f ? "aucune" : "aucun"], "'여러' → <b>plusieurs</b> (성 변화 없음, 복수)"));
        items.push(choice(`Je n'ai ${f ? "___" : "___"} ${n.fr}.`, `나는 ${ko1} 하나도 없다.`, f ? "aucune" : "aucun", [f ? "aucun" : "aucune", "pas", "plusieurs"], `'하나도 ~않다' → ne … <b>${f ? "aucune" : "aucun"}</b> (${n.fr} ${f ? "여성" : "남성"} 단수)`));
        items.push(choice(`J'ai acheté ___ ${n.pl}.`, `나는 ${n.ko}을(를) 몇 ${c} 샀다.`.replace(`${n.ko}을(를)`, josa(n.ko, "을", "를")), "quelques", ["quelque", "chaque", "certain"], "'몇몇' → <b>quelques</b> + 복수"));
      }
      items.push(choice(`___ ${n.fr} est différent${f ? "e" : ""}.`, `${n.ko}마다 다 다르다.`, "Chaque", [f ? "Toute" : "Tout", "Plusieurs", "Quelques"], "'각각의, ~마다' → <b>chaque</b> + 단수"));
      items.push(choice(`J'aime ___ les ${n.pl}.`, `나는 모든 ${josa(n.ko, "을", "를")} 좋아한다.`, f ? "toutes" : "tous", [f ? "tous" : "toutes", "tout", "chaque"], `'모든' → tout + les + 복수, ${n.fr}(${f ? "f" : "m"}) → <b>${f ? "toutes" : "tous"}</b>`));
      if (i % 2 === 0) items.push(write(`J'ai lu ___ ${n.fr === "livre" ? "livre" : "page"} de ce livre. (각각의)`.replace("page", "page"), "나는 이 책의 각 페이지를 읽었다.", "chaque", "<b>chaque</b> + 단수"));
    });
    curated(items, [
      ["Il a plu ___ la journée.", "toute", ["tout", "toutes", "tous"], "하루 종일 비가 왔다.", "journée(f) 단수 → <b>toute</b> la journée"],
      ["J'ai travaillé ___ le week-end.", "tout", ["toute", "tous", "chaque"], "주말 내내 일했다.", "week-end(m) → <b>tout</b> le week-end"],
      ["___ le monde est là.", "Tout", ["Tous", "Toute", "Chaque"], "모두 왔다.", "tout le monde = 모든 사람 (단수 취급)"],
      ["Je vais à la piscine ___ les jours.", "tous", ["toutes", "tout", "chaque"], "나는 매일 수영장에 간다.", "<b>tous les jours</b> = 매일"],
      ["Je l'appelle ___ semaine.", "chaque", ["toute", "toutes", "tous les"], "나는 매주 그에게 전화한다.", "<b>chaque</b> semaine = 매주"],
      ["Il n'a ___ idée.", "aucune", ["aucun", "pas", "nulle"], "그는 전혀 모른다.", "idée(f) → <b>aucune</b> idée"],
      ["___ personnes ne sont pas d'accord.", "Certaines", ["Certains", "Chaque", "Aucunes"], "어떤 사람들은 동의하지 않는다.", "personne(f) → <b>certaines</b>"],
      ["J'ai le ___ sac que toi !", "même", ["mêmes", "autre", "pareil"], "너랑 같은 가방이네!", "같은 → <b>le même</b>"],
      ["Tu veux un ___ café ?", "autre", ["autres", "même", "plusieurs"], "커피 한 잔 더 / 다른 커피 할래?", "또 하나, 다른 → <b>un autre</b>"],
      ["Prends ___ quel livre, ils sont tous bien.", "n'importe", ["quelque", "chaque", "aucun"], "아무 책이나 가져가, 다 좋아.", "아무 ~이나 → <b>n'importe quel</b>"],
      ["Il y a ___ temps, j'habitais à Lyon.", "quelque", ["quelques", "certain", "plusieurs"], "얼마 전에 나는 리옹에 살았다.", "quelque temps (단수) = 얼마 동안"],
      ["___ les deux sont venus.", "Tous", ["Tout", "Toutes", "Chaque"], "둘 다 왔다.", "tous les deux = 둘 다"],
      ["Elles sont ___ contentes.", "toutes", ["tout", "tous", "toute"], "그녀들은 모두 기뻐한다.", "여성 복수 → <b>toutes</b>"],
      ["Il a mangé ___ le gâteau !", "tout", ["toute", "tous", "chaque"], "그가 케이크를 다 먹었어!", "gâteau(m) 단수 → <b>tout</b> le gâteau"],
      ["___ élève a un livre.", "Chaque", ["Tous", "Toute", "Quelques"], "학생마다 책이 한 권씩 있다.", "chaque + 단수 명사"],
    ]);
    add("fr-indef-adj", take(items, 130));
  }

  /* ===== 39주차 · 부정대명사 (quelqu'un, personne, rien, chacun…) ===== */
  {
    const items = [];
    PHR.forEach(([v, c, k1], i) => {
      const f3 = present(v)[2], st = stem(v, k1);
      items.push(choice(`___ ${ne(f3)}${f3} ${c}.`, `아무도 ${st}지 않는다.`, "Personne", ["Rien", "Quelqu'un", "Chacun"], `'아무도 ~않다' → <b>Personne ne</b> + 동사`));
      if (i % 2 === 0) items.push(choice(`___ ${f3} ${c}.`, `누군가 ${k1}.`, "Quelqu'un", ["Personne", "Quelque chose", "Rien"], `'누군가' → <b>quelqu'un</b> (사람)`));
      else if (!STATE.has(v)) items.push(choice(`___ ${f3} ${c}.`, `각자 ${k1}.`, "Chacun", ["Chaque", "Tout", "Personne"], `'각자' → <b>chacun</b> (대명사) / chaque 는 형용사`));
      if (i % 3 === 0) items.push(choice(`Il ${ne(present(v)[2]).trim()}${vowel(f3) ? "" : " "}${f3} ___ ${c}.`.replace("Il n'", "Il n'").replace("Il ne ", "Il ne "), `그는 절대 ${st}지 않는다.`, "jamais", ["rien", "personne", "plus"], "ne … <b>jamais</b> = 절대 ~않다"));
    });
    curated(items, [
      ["Je ne vois ___.", "personne", ["rien", "quelqu'un", "aucun"], "아무도 안 보인다.", "사람 → ne … <b>personne</b>"],
      ["Je ne vois ___.", "rien", ["personne", "quelque chose", "aucun"], "아무것도 안 보인다.", "사물 → ne … <b>rien</b>"],
      ["Tu veux ___ ?", "quelque chose", ["rien", "personne", "quelqu'un chose"], "뭐 좀 줄까?", "무언가 → <b>quelque chose</b>"],
      ["Il y a ___ à la porte.", "quelqu'un", ["personne", "quelque chose", "chacun"], "문에 누가 왔어.", "누군가 → <b>quelqu'un</b>"],
      ["___ ne s'est passé.", "Rien", ["Personne", "Aucun", "Quelque chose"], "아무 일도 없었다.", "주어 자리 → <b>Rien ne</b>"],
      ["Je n'ai ___ fait aujourd'hui.", "rien", ["personne", "pas rien", "aucun"], "오늘 아무것도 안 했다.", "복합과거: n'ai <b>rien</b> fait (rien 은 조동사 뒤)"],
      ["Je n'ai vu ___.", "personne", ["rien personne", "aucun", "quelqu'un"], "아무도 못 봤다.", "복합과거: n'ai vu <b>personne</b> (personne 는 분사 뒤)"],
      ["J'ai acheté des pommes ; ___ sont pourries.", "certaines", ["certains", "chacune", "aucunes"], "사과를 샀는데 몇 개는 썩었다.", "pomme(f) → <b>certaines</b>"],
      ["Mes amis ? ___ est venu.", "Aucun", ["Aucune", "Personne n'", "Chacun ne"], "내 친구들? 한 명도 안 왔어.", "ne 생략 주의: Aucun <b>n'</b>est venu 가 정석 → 여기선 Aucun"],
      ["___ a ses goûts.", "Chacun", ["Chaque", "Tout", "Quelqu'un"], "사람마다 취향이 있다.", "<b>Chacun</b> a ses goûts."],
      ["Ces livres ? J'en ai lu ___.", "plusieurs", ["quelques", "chaque", "aucun"], "이 책들? 여러 권 읽었어.", "대명사 → <b>plusieurs</b> (quelques 는 형용사, 대명사는 quelques-uns)"],
      ["J'ai lu ___ de ses romans.", "quelques-uns", ["quelques", "quelque", "certain"], "그의 소설 몇 권을 읽었다.", "대명사 '몇몇' → <b>quelques-uns</b>"],
      ["Tu peux t'asseoir ___.", "n'importe où", ["n'importe qui", "nulle part", "quelque chose"], "아무 데나 앉아도 돼.", "아무 데나 → <b>n'importe où</b>"],
      ["Ne parle pas à ___ !", "n'importe qui", ["n'importe quoi", "quelqu'un", "personne"], "아무한테나 말하지 마!", "아무나 → <b>n'importe qui</b>"],
      ["Il dit ___ !", "n'importe quoi", ["n'importe qui", "rien", "personne"], "그는 아무 말이나 한다!", "아무거나, 헛소리 → <b>n'importe quoi</b>"],
      ["J'ai perdu mes clés, elles sont ___.", "quelque part", ["nulle part", "partout", "n'importe qui"], "열쇠를 잃어버렸어, 어딘가 있을 거야.", "어딘가 → <b>quelque part</b>"],
      ["Je ne les trouve ___.", "nulle part", ["quelque part", "partout", "rien"], "어디에서도 찾을 수 없다.", "어디에도 → ne … <b>nulle part</b>"],
      ["Il y a des fleurs ___.", "partout", ["nulle part", "quelque part", "tout"], "곳곳에 꽃이 있다.", "어디에나 → <b>partout</b>"],
      ["Ils sont ___ partis.", "tous", ["tout", "chacun", "toutes"], "그들은 모두 떠났다.", "주어 강조 → <b>tous</b> (s 발음)"],
      ["Rien de ___ !", "nouveau", ["nouvelle", "neuf", "nouveaux"], "새로운 거 없어!", "rien/quelque chose + <b>de</b> + 남성 형용사"],
      ["Quelque chose ___ intéressant", "d'", ["de l'", "du", "un"], "뭔가 흥미로운 것", "quelque chose <b>d'</b>intéressant"],
      ["Je n'ai besoin de ___.", "rien", ["personne rien", "aucun", "quelque chose"], "아무것도 필요 없어.", "ne … <b>rien</b>"],
    ]);
    add("fr-indef-pron", take(items, 130));
  }

  /* ===== 40주차 · 수동태 ===== */
  {
    const items = [];
    const PPX = { construire: "construit", offrir: "offert", traduire: "traduit", "découvrir": "découvert", envoyer: "envoyé", peindre: "peint" };
    const ppx = (v) => PPX[v] || pp(v);
    // [주어(관사 포함), 성, 복수, 동사, 행위자 fr, 행위자 ko, 한국어 명사, 한국어 동사 [현재, 과거, 미래]]
    const S = [
      ["La lettre", "f", 0, "écrire", "Marie", "마리", "편지", ["쓴다", "썼다", "쓸 것이다"]],
      ["Le journal", "m", 0, "lire", "mon père", "아버지", "신문", ["읽는다", "읽었다", "읽을 것이다"]],
      ["Le portrait", "m", 0, "peindre", "l'artiste", "그 화가", "초상화", ["그린다", "그렸다", "그릴 것이다"]],
      ["Les tableaux", "m", 1, "vendre", "la galerie", "그 갤러리", "그림들", ["판다", "팔았다", "팔 것이다"]],
      ["La maison", "f", 0, "construire", "mon grand-père", "할아버지", "집", ["짓는다", "지었다", "지을 것이다"]],
      ["Les invitations", "f", 1, "envoyer", "Léa", "레아", "초대장들", ["보낸다", "보냈다", "보낼 것이다"]],
      ["Le dîner", "m", 0, "préparer", "le chef", "셰프", "저녁 식사", ["준비한다", "준비했다", "준비할 것이다"]],
      ["La voiture", "f", 0, "réparer", "le mécanicien", "정비사", "차", ["고친다", "고쳤다", "고칠 것이다"]],
      ["Le livre", "m", 0, "traduire", "une étudiante", "한 학생", "책", ["번역한다", "번역했다", "번역할 것이다"]],
      ["Les fenêtres", "f", 1, "ouvrir", "le gardien", "관리인", "창문들", ["연다", "열었다", "열 것이다"]],
      ["Le concert", "m", 0, "organiser", "la mairie", "시청", "콘서트", ["주최한다", "주최했다", "주최할 것이다"]],
      ["La salle", "f", 0, "nettoyer", "les étudiants", "학생들", "강의실", ["청소한다", "청소했다", "청소할 것이다"]],
      ["Les gâteaux", "m", 1, "faire", "ma sœur", "언니", "케이크들", ["만든다", "만들었다", "만들 것이다"]],
      ["La chanson", "f", 0, "chanter", "une chanteuse célèbre", "유명한 가수", "노래", ["부른다", "불렀다", "부를 것이다"]],
      ["Le musée", "m", 0, "visiter", "des milliers de touristes", "수천 명의 관광객", "미술관", ["방문한다", "방문했다", "방문할 것이다"]],
      ["Les fleurs", "f", 1, "offrir", "mon ami", "내 친구", "꽃들", ["선물한다", "선물했다", "선물할 것이다"]],
      ["La fête", "f", 0, "annuler", "le directeur", "교장", "파티", ["취소한다", "취소했다", "취소할 것이다"]],
      ["Le voleur", "m", 0, "arrêter", "la police", "경찰", "도둑", ["체포한다", "체포했다", "체포할 것이다"]],
      ["Les résultats", "m", 1, "publier", "le ministère", "정부 부처", "결과", ["발표한다", "발표했다", "발표할 것이다"]],
      ["L'Amérique", "f", 0, "découvrir", "les Européens", "유럽인들", "아메리카", ["발견한다", "발견했다", "발견할 것이다"]],
    ];
    S.forEach(([s, g, pl, v, ag, agKo, nk, kv], i) => {
      const part = agree(ppx(v), { g, pl });
      const T = [["est", "sont", 0, "현재"], ["a été", "ont été", 1, "복합과거"], ["sera", "seront", 2, "미래"]];
      T.forEach(([a1, a2, ti, tn], j) => {
        const aux = pl ? a2 : a1, right = `${aux} ${part}`;
        const wrong = uniq([`${aux} ${ppx(v)}`, `${pl ? a1 : a2} ${part}`, `${ti === 1 ? (pl ? "ont" : "a") : aux.split(" ")[0]} ${ti === 1 ? ppx(v) : v}`, `${aux} ${agree(ppx(v), { g: g === "f" ? "m" : "f", pl })}`]).filter((x) => x !== right);
        const ko = `${josa(agKo, "이", "가")} ${josa(nk, "을", "를")} ${kv[ti]} → 수동태(${tn})`;
        items.push(choice(`${s} ___ par ${ag}.`, ko, right, wrong, `수동태 = être + 과거분사, 주어(${s}, ${g === "f" ? "여성" : "남성"}${pl ? " 복수" : ""})에 일치 → <b>${right}</b>`));
        if ((i + j) % 3 === 2) items.push(write(`${s} ___ par ${ag}. (${v}, ${tn})`, ko, right, `수동태 ${tn}: <b>${right}</b>`));
      });
      if (i % 2 === 0) items.push(choice(`___ par ${ag}.`, `${josa(agKo, "이", "가")} ${josa(nk, "을", "를")} ${kv[1]}. (수동태로)`, `${s} ${pl ? "ont" : "a"} été ${part}`, [`${s} ${pl ? "sont" : "est"} ${ppx(v)}`.replace(/\b(est|sont) (.*)$/, `$1 ${ppx(v)}`), `${s} ${pl ? "ont" : "a"} ${ppx(v)}`, `${s} ${pl ? "étaient" : "était"} ${ppx(v)}`], "과거 수동태 = avoir été + 과거분사(일치)"));
    });
    curated(items, [
      ["Elle est aimée ___ tout le monde.", "de", ["par", "à", "avec"], "그녀는 모두에게 사랑받는다.", "감정·상태 동사(aimer, connaître…) → <b>de</b>"],
      ["La montagne est couverte ___ neige.", "de", ["par", "avec", "en"], "산이 눈으로 덮여 있다.", "상태 묘사 → <b>de</b>"],
      ["Ce chanteur est connu ___ tous les jeunes.", "de", ["par", "à", "pour"], "이 가수는 모든 젊은이가 안다.", "connu <b>de</b>"],
      ["___ parle français ici.", "On", ["Il", "Ça", "Nous"], "여기서는 프랑스어를 쓴다.", "행위자를 말하지 않을 때 <b>on</b> 능동문이 더 자연스러워요"],
      ["Il s'est fait ___ par un chien.", "mordre", ["mordu", "mordant", "mord"], "그는 개한테 물렸다.", "se faire + <b>동사원형</b> = ~당하다"],
      ["Ce plat ___ froid.", "se mange", ["est mangé", "mange", "se mangent"], "이 요리는 차갑게 먹는다.", "대명동사 수동 의미: <b>se mange</b>"],
      ["Les portes ___ à 9 heures.", "s'ouvrent", ["s'ouvre", "ouvrent", "sont ouvert"], "문은 9시에 열린다.", "대명동사 수동 → <b>s'ouvrent</b>"],
      ["Ce tableau a été peint ___ Monet.", "par", ["de", "à", "avec"], "이 그림은 모네가 그렸다.", "행위자 → <b>par</b>"],
      ["Les enfants sont accompagnés ___ leurs parents.", "de", ["à", "pour", "en"], "아이들은 부모와 동반한다.", "accompagné <b>de</b> (par 도 가능)"],
      ["Cette église ___ au XIIe siècle.", "a été construite", ["a construit", "est construit", "a été construit"], "이 성당은 12세기에 지어졌다.", "église(f) → a été construit<b>e</b>"],
      ["Les lettres ___ demain.", "seront envoyées", ["seront envoyés", "sera envoyées", "vont envoyer"], "편지는 내일 발송될 것이다.", "미래 수동 → seront envoy<b>ées</b>"],
      ["Le pont a été ___ en 1900.", "construit", ["construite", "construits", "construire"], "다리는 1900년에 지어졌다.", "pont(m) → <b>construit</b>"],
    ]);
    add("fr-passif", take(items, 130));
  }

  /* ===== 40주차 · 현재분사 ===== */
  {
    const items = [];
    const pres = (v) => (v === "être" ? "étant" : v === "avoir" ? "ayant" : v === "savoir" ? "sachant" : (IRR[v] && IRR[v].imp ? IRR[v].imp : present(v)[3].replace(/ons$/, "")) + "ant");
    PHR.filter(([v]) => !["rester"].includes(v)).forEach(([v, c, k1], i) => {
      const pa = pres(v), st = stem(v, k1);
      items.push(choice(`Je cherche quelqu'un ___ ${c}.`, `나는 ${rel(st)} 사람을 찾고 있다.`, pa, uniq([pp(v), present(v)[2], "en " + pa, v]).filter((x) => x !== pa), `현재분사 = nous 어간 + <b>-ant</b> (= qui ${present(v)[2]})`));
      if (!STATE.has(v)) items.push(choice(`J'ai vu Marie ___ ${c}.`, `마리가 ${rel(st)} 걸 봤다.`, pa, uniq([pp(v), present(v)[2], v + "s"]).filter((x) => x !== pa), `지각동사 + 목적어 + <b>현재분사</b>(또는 동사원형)`));
      if (i % 2 === 0) items.push(write(`${v} → ___ (현재분사)`, `${rel(st)}`, pa, `nous ${present(v)[3]} → <b>${pa}</b>`));
      else items.push(choice(`Les personnes ___ ${c} sont nombreuses.`, `${rel(st)} 사람이 많다.`, pa, [pa + "s", pp(v) + "s", present(v)[5]], `현재분사는 <b>성·수 변화 없음</b> → ${pa}`));
    });
    curated(items, [
      ["___ malade, il est resté au lit.", "Étant", ["Ayant", "En étant", "Été"], "아파서 그는 누워 있었다.", "être → <b>étant</b> (이유)"],
      ["___ faim, les enfants ont tout mangé.", "Ayant", ["Étant", "Avant", "Eu"], "배가 고파서 아이들이 다 먹었다.", "avoir → <b>ayant</b>"],
      ["Ne ___ pas quoi dire, elle est partie.", "sachant", ["savant", "sait", "su"], "무슨 말을 해야 할지 몰라 그녀는 떠났다.", "savoir → <b>sachant</b> (불규칙)"],
      ["Je l'ai vu ___ du magasin.", "sortant", ["sorti", "sortir", "sortent"], "그가 가게에서 나오는 걸 봤다.", "sortir → <b>sortant</b>"],
      ["Il écoute de la musique ___ travaillant.", "en", ["à", "pour", "par"], "그는 일하면서 음악을 듣는다.", "동시 동작 = 제롱디프 <b>en</b> + 현재분사"],
      ["Un enfant ___ beaucoup apprend vite.", "lisant", ["lu", "lisé", "lit"], "책을 많이 읽는 아이는 빨리 배운다.", "lire → nous lisons → <b>lisant</b>"],
      ["Elle a une voix ___.", "charmante", ["charmant", "charmants", "charmer"], "그녀는 매력적인 목소리를 가졌다.", "형용사로 쓰이면 일치 (동형용사) → <b>charmante</b>"],
      ["Les étudiants ___ l'examen peuvent partir.", "ayant fini", ["étant fini", "finissant", "finis"], "시험을 끝낸 학생들은 나가도 된다.", "완료 현재분사 = <b>ayant</b> + 과거분사"],
      ["nous faisons → ___", "faisant", ["fesant", "faitant", "fait"], "하는", "faire → <b>faisant</b> (발음 [fəzɑ̃])"],
      ["nous commençons → ___", "commençant", ["commencant", "commencé", "commencent"], "시작하는", "ç 유지 → <b>commençant</b>"],
      ["nous mangeons → ___", "mangeant", ["mangant", "mangé", "mangeont"], "먹는", "e 유지 → <b>mangeant</b>"],
    ]);
    add("fr-part-present", take(items, 120));
  }

  /* ===== 42주차 · 접속사 (원인·결과·대립) ===== */
  {
    const items = [];
    // [이유 fr, 결과 fr, 반대 결과 fr, 한국어 원인→결과, 한국어 대립]
    const R = [
      ["je suis fatigué", "je me couche tôt", "je sors ce soir", "피곤해서 일찍 잔다", "피곤하지만 오늘 밤 나간다"],
      ["la boulangerie est fermée", "j'achète du pain au supermarché", "il y a du monde devant", "빵집이 닫아서 슈퍼에서 빵을 산다", "빵집이 닫았는데 앞에 사람이 많다"],
      ["le film est long", "nous prenons du pop-corn", "personne ne s'ennuie", "영화가 길어서 팝콘을 산다", "영화가 긴데도 아무도 지루해하지 않는다"],
      ["mon frère est malade", "il reste à la maison", "il va au travail", "형이 아파서 집에 있다", "형이 아픈데도 출근한다"],
      ["le musée est gratuit le dimanche", "nous y allons ce dimanche", "il n'y a pas beaucoup de visiteurs", "미술관이 일요일엔 무료라서 이번 일요일에 간다", "미술관이 일요일엔 무료인데 관람객이 많지 않다"],
      ["tu parles bien français", "tu peux travailler à Paris", "tu ne veux pas vivre en France", "너는 프랑스어를 잘해서 파리에서 일할 수 있다", "너는 프랑스어를 잘하지만 프랑스에 살고 싶어 하지 않는다"],
      ["nous avons faim", "nous allons au restaurant", "nous ne mangeons rien", "우리는 배가 고파서 식당에 간다", "우리는 배가 고픈데도 아무것도 안 먹는다"],
      ["le train est en retard", "je prends un taxi", "j'arrive à l'heure", "기차가 늦어서 택시를 탄다", "기차가 늦었는데도 제시간에 도착한다"],
      ["la robe est chère", "je ne l'achète pas", "je l'achète", "원피스가 비싸서 안 산다", "원피스가 비싸지만 산다"],
      ["ma sœur adore peindre", "elle va aux Beaux-Arts", "elle n'a pas de pinceaux", "언니는 그림 그리기를 아주 좋아해서 미대에 간다", "언니는 그림 그리기를 아주 좋아하지만 붓이 없다"],
      ["le temps est mauvais", "nous restons à l'intérieur", "nous faisons une promenade", "날씨가 나빠서 실내에 머문다", "날씨가 나쁜데도 산책을 한다"],
      ["ce quartier est calme", "beaucoup de familles habitent ici", "il est près du centre", "이 동네는 조용해서 가족이 많이 산다", "이 동네는 조용한데 시내와 가깝다"],
      ["je n'ai pas d'argent", "je ne pars pas en vacances", "je vais au concert", "돈이 없어서 휴가를 못 간다", "돈이 없지만 콘서트에 간다"],
      ["Marie travaille beaucoup", "elle réussit", "elle n'est jamais fatiguée", "마리는 일을 많이 해서 성공한다", "마리는 일을 많이 하는데도 절대 지치지 않는다"],
      ["la salle est petite", "nous réservons à l'avance", "elle est très agréable", "강당이 작아서 미리 예약한다", "강당이 작지만 아주 쾌적하다"],
      ["les billets sont chers", "nous regardons le match à la télé", "le stade est plein", "표가 비싸서 경기를 TV로 본다", "표가 비싼데도 경기장이 꽉 찼다"],
    ];
    // 뒤 문장이 먼저 올 때는 이름을 앞으로: "Elle réussit parce que Marie…" → "Marie réussit parce qu'elle…"
    const swap = (a, r) => { const m = a.match(/^(elle|il) (.+)/), n = r.match(/^(ma sœur|Marie|ce quartier|la salle) (.+)/); return m && n ? [n[1] + " " + m[2], m[1] + " " + n[2], m[1]] : [a, r, ""]; };
    R.forEach(([r, s, x, kc, kx], i) => {
      const [s1, r1, w1] = swap(s, r), [x1, r2, w2] = swap(x, r), el = (w) => w ? "qu'" : "que", si = w2 === "il" ? "même s'" : "même si";
      items.push(choice(`${cap(s1)} ___ ${r1}.`, `${kc}.`, "parce " + el(w1), ["donc", "pourtant", "alors " + el(w1)], "결과 + <b>parce que</b> + 이유"));
      items.push(choice(`${cap(r)}, ___ ${s}.`, `${kc}.`, "donc", ["parce que", "pourtant", "car"], "이유 + <b>donc</b> + 결과 (그래서)"));
      items.push(choice(`___ ${r}, ${s}.`, `${kc}.`, "Comme", ["Parce que", "Donc", "Pourtant"], "문장 맨 앞에서 이유 → <b>Comme</b> (parce que 는 앞에 못 와요)"));
      items.push(choice(`${cap(r)}, ___ ${x}.`, `${kx}.`, "pourtant", ["donc", "parce que", "comme"], "기대와 반대 → <b>pourtant</b> (그런데도)"));
      items.push(choice(`___ ${r}, ${x}.`, `${kx}.`, "Même si", ["Parce que", "Comme", "Puisque"], "~이라도, ~이지만 → <b>Même si</b> + 직설법"));
      items.push(choice(`${cap(x1)} ___ ${r2}.`, `${kx}.`, si, ["parce " + el(w2), "comme", "donc"], "대립 → <b>même si</b>"));
      if (i % 2 === 0) items.push(write(`${cap(s1)} ___ ${r1}. (왜냐하면)`, `${kc}.`, ["parce " + el(w1), "car"], "<b>parce que</b> (또는 car)"));
      else items.push(choice(`${cap(r)}, ___ ${s}.`, `${kc}.`, "c'est pourquoi", ["c'est parce que", "pourtant", "bien que"], "그래서, 그렇기 때문에 → <b>c'est pourquoi</b>"));
    });
    curated(items, [
      ["Je reste chez moi ___ la pluie.", "à cause de", ["parce que", "grâce à", "car"], "비 때문에 집에 있다.", "명사 앞 (부정적 원인) → <b>à cause de</b>"],
      ["J'ai réussi ___ ton aide.", "grâce à", ["à cause de", "parce que", "pour"], "네 도움 덕분에 성공했다.", "명사 앞 (좋은 원인) → <b>grâce à</b>"],
      ["___ tu es là, aide-moi !", "Puisque", ["Pourtant", "Donc", "Alors que"], "너 여기 있으니까 좀 도와줘!", "상대도 아는 이유 → <b>Puisque</b>"],
      ["Il lit ___ elle regarde la télé.", "pendant qu'", ["parce qu'", "donc", "car"], "그녀가 TV를 보는 동안 그는 책을 읽는다.", "동시 → <b>pendant que</b>"],
      ["Il fait chaud à Séoul ___ il fait froid à Paris.", "alors qu'", ["parce qu'", "donc", "puisqu'"], "파리는 추운데 서울은 덥다.", "대조 → <b>alors que</b>"],
      ["___, je me lève. Ensuite, je me douche.", "D'abord", ["Enfin", "Donc", "Pourtant"], "먼저 일어난다. 그다음 샤워한다.", "순서: <b>d'abord</b> → ensuite → enfin"],
      ["Il est gentil. ___, il est un peu timide.", "Par contre", ["Donc", "Parce que", "En effet"], "그는 친절하다. 반면에 좀 수줍다.", "반면에 → <b>par contre</b> (en revanche)"],
      ["Je suis content : ___, j'ai réussi mon examen.", "en effet", ["pourtant", "par contre", "au contraire"], "기뻐: 사실 시험에 붙었거든.", "앞 말을 뒷받침 → <b>en effet</b>"],
      ["Je viendrai, ___ il pleut.", "sauf s'", ["parce qu'", "donc", "alors qu'"], "비가 오지 않으면 갈게.", "~가 아니면 → <b>sauf si</b>"],
      ["Il n'est pas riche, ___, il est pauvre.", "au contraire", ["par contre", "donc", "en plus"], "그는 부자가 아니다, 오히려 가난하다.", "오히려 → <b>au contraire</b>"],
      ["Ce restaurant est bon et, ___, il n'est pas cher.", "en plus", ["pourtant", "donc", "par contre"], "이 식당은 맛있고 게다가 비싸지도 않다.", "게다가 → <b>en plus</b> (de plus)"],
      ["Prends un parapluie, ___ tu vas être mouillé.", "sinon", ["donc", "pourtant", "car"], "우산 가져가, 안 그러면 젖을 거야.", "그렇지 않으면 → <b>sinon</b>"],
      ["Il est parti tôt ___ il avait un rendez-vous.", "car", ["donc", "pourtant", "comme"], "그는 약속이 있어서 일찍 떠났다.", "문어체 '왜냐하면' → <b>car</b> (문장 중간에만)"],
      ["___ elle était fatiguée, elle a continué.", "Même si", ["Parce qu'", "Comme", "Donc"], "피곤했지만 그녀는 계속했다.", "~라도, ~이지만 → <b>même si</b> + 직설법"],
      ["Il a tellement mangé ___ il est malade.", "qu'", ["si", "donc", "car"], "그는 너무 많이 먹어서 아프다.", "tellement … <b>que</b> = 너무 ~해서"],
      ["Il pleuvait. ___, le match a été annulé.", "Par conséquent", ["Pourtant", "Car", "Par contre"], "비가 왔다. 그 결과 경기가 취소됐다.", "그 결과 → <b>par conséquent</b>"],
    ]);
    add("fr-connecteurs", take(items, 130));
  }

  /* ===== 43주차 · 전치사 (동사 + à/de, 시간 전치사) ===== */
  {
    const items = [];
    // [동사원형, 전치사 (à/de/"" ), 한국어 만드는 함수]
    const V = [
      ["décider", "de", (st) => `${st}기로 한다`], ["essayer", "de", (st, a) => `${a} 보려고 한다`], ["commencer", "à", (st) => `${st}기 시작한다`],
      ["arrêter", "de", (st) => `${st}는 걸 그만둔다`], ["oublier", "de", (st) => `${st}는 걸 잊는다`], ["apprendre", "à", (st) => `${st}는 법을 배운다`],
      ["continuer", "à", (st) => `계속 ${st}ㄴ다`], ["réussir", "à", (st) => `${st}는 데 성공한다`], ["refuser", "de", (st) => `${st}기를 거부한다`],
      ["rêver", "de", (st) => `${st}는 꿈을 꾼다`], ["hésiter", "à", (st) => `${st}기를 망설인다`], ["vouloir", "", (st) => `${st}고 싶다`],
      ["aimer", "", (st) => `${st}는 걸 좋아한다`], ["pouvoir", "", (st) => `${st}ㄹ 수 있다`], ["devoir", "", (st) => `${st}야 한다`],
    ];
    const ESS = ["essaie", "essaies", "essaie", "essayons", "essayez", "essaient"];
    const conj = (v) => (v === "essayer" ? ESS : present(v));
    PHR.filter(([v]) => !STATE.has(v) && !["venir", "rentrer", "arriver"].includes(v)).forEach(([inf, c, k1, k2], i) => {
      const st = stem(inf, k1), a = aeo(k2);
      for (let t = 0; t < 2; t++) {
        const [vb, pr, mk] = V[(i * 2 + t) % V.length];
        if (vb === "aimer") continue;
        const p = P[(i + t * 4) % P.length], f = conj(vb)[p.k];
        let ko = mk(st, a);
        if (vb === "continuer") ko = `계속 ${k1}`;
        if (vb === "pouvoir") ko = `${st}${bat(st[st.length - 1]) === 0 ? "ㄹ" : "을"} 수 있다`.replace(/(.)ㄹ 수/, (m, ch) => String.fromCharCode(ch.charCodeAt(0) + 8) + " 수");
        if (vb === "devoir") ko = `${a}야 한다`;
        if (vb === "commencer" && /^(je|il|elle|on)$/.test(p.fr)) {}
        const prep = pr === "de" ? de(inf) : pr === "à" ? "à " : "";
        const right = cap(sv(p, f)) + " " + prep + inf;
        const wrongP = ["de", "à", ""].filter((x) => x !== pr).map((x) => cap(sv(p, f)) + " " + (x === "de" ? (/^(continuer|commencer)$/.test(vb) ? "en " : de(inf)) /* continuer de 도 맞는 말 */ : x === "à" ? "à " : "") + inf);
        items.push(choice(`___ ${c}.`, `${p.ko} ${ko}.`, right, wrongP.concat([cap(sv(p, f)) + " pour " + inf]), pr ? `<b>${vb} ${pr}</b> + 동사원형` : `<b>${vb}</b> + 동사원형 (전치사 없음)`));
      }
    });
    const NUM = [["deux", 2], ["trois", 3], ["cinq", 5], ["dix", 10]];
    const UNIT = [["jours", "일"], ["semaines", "주"], ["mois", "개월"], ["ans", "년"]];
    NUM.forEach(([n, d], i) => UNIT.forEach(([u, uk], j) => {
      const x = `${n} ${u}`, k = `${d}${uk}`, pick = (i + j) % 5;
      if (pick === 0) items.push(choice(`J'habite ici ___ ${x}.`, `여기 산 지 ${k}째다.`, "depuis", ["pendant", "il y a", "dans"], "지금까지 계속 → <b>depuis</b> + 기간 (현재형)"));
      if (pick === 1) items.push(choice(`J'ai habité à Lyon ___ ${x}.`, `리옹에 ${k} 동안 살았다.`, "pendant", ["depuis", "il y a", "dans"], "끝난 기간 → <b>pendant</b>"));
      if (pick === 2) items.push(choice(`Je suis arrivé ___ ${x}.`, `${k} 전에 도착했다.`, "il y a", ["depuis", "dans", "pendant"], "~전에 → <b>il y a</b>"));
      if (pick === 3) items.push(choice(`Je pars ___ ${x}.`, `${k} 후에 떠난다.`, "dans", ["il y a", "en", "depuis"], "(지금부터) ~후에 → <b>dans</b>"));
      if (pick === 4) items.push(choice(`J'ai appris le français ___ ${x}.`, `${k} 만에 프랑스어를 배웠다.`, "en", ["dans", "pendant", "depuis"], "걸린 시간 → <b>en</b>"));
      items.push(write(`Je ne l'ai pas vu ___ ${x}. (~째)`, `그를 못 본 지 ${k}째다.`, "depuis", "<b>depuis</b> + 기간"));
    }));
    const TR = [["en", "voiture", "차로"], ["en", "train", "기차로"], ["en", "avion", "비행기로"], ["en", "bus", "버스로"], ["en", "métro", "지하철로"], ["en", "taxi", "택시로"], ["à", "pied", "걸어서"], ["à", "vélo", "자전거로"], ["à", "moto", "오토바이로"], ["à", "cheval", "말을 타고"]];
    TR.forEach(([pr, t, k], i) => items.push(choice(`Je vais au travail ___ ${t}.`, `나는 ${k} 출근한다.`, pr, pr === "en" ? ["à", "par", "avec"] : ["en", "par", "sur"], pr === "en" ? "안에 타는 교통수단 → <b>en</b>" : "올라타는 것·걸어서 → <b>à</b>")));
    curated(items, [
      ["Je pense ___ toi.", "à", ["de", "sur", "pour"], "네 생각을 해.", "penser <b>à</b> qn"],
      ["Qu'est-ce que tu penses ___ ce film ?", "de", ["à", "sur", "pour"], "이 영화 어떻게 생각해?", "의견 → penser <b>de</b>"],
      ["J'ai besoin ___ repos.", "de", ["du", "à", "pour"], "휴식이 필요해.", "avoir besoin <b>de</b>"],
      ["Elle s'intéresse ___ l'art.", "à", ["de", "pour", "en"], "그녀는 미술에 관심이 있다.", "s'intéresser <b>à</b>"],
      ["Ça dépend ___ temps.", "du", ["de le", "au", "à"], "날씨에 달렸어.", "dépendre de + le → <b>du</b>"],
      ["Il joue ___ piano.", "du", ["au", "de", "à"], "그는 피아노를 친다.", "악기 → jouer <b>de</b> (de + le = du)"],
      ["Il joue ___ tennis.", "au", ["du", "de", "en"], "그는 테니스를 친다.", "운동·게임 → jouer <b>à</b> (à + le = au)"],
      ["Je me souviens ___ ce jour.", "de", ["à", "sur", "du"], "그날을 기억해.", "se souvenir <b>de</b>"],
      ["Il a demandé ___ son père de l'aider.", "à", ["de", "pour", "chez"], "그는 아버지에게 도와 달라고 했다.", "demander <b>à</b> qn <b>de</b> faire"],
      ["Je te remercie ___ ton aide.", "pour", ["à", "par", "avec"], "도와줘서 고마워.", "remercier qn <b>pour</b> + 명사 (de + 동사원형)"],
      ["Le livre est ___ la table.", "sur", ["sous", "dans", "à"], "책은 탁자 위에 있다.", "위 → <b>sur</b>"],
      ["Le musée est ___ la gare.", "en face de", ["en face", "à face de", "devant de"], "미술관은 역 맞은편에 있다.", "맞은편 → <b>en face de</b>"],
      ["J'habite ___ de l'école.", "près", ["proche", "à côté", "loin"], "나는 학교 근처에 산다.", "가까이 → <b>près de</b>"],
      ["Je suis ___ mes parents ce week-end.", "chez", ["à", "avec chez", "en"], "이번 주말엔 부모님 댁에 있어.", "사람의 집 → <b>chez</b>"],
      ["Je vais ___ coiffeur.", "chez le", ["au", "à le", "chez"], "미용실에 간다.", "사람(직업) → <b>chez le</b> coiffeur"],
      ["Le cours commence ___ 9 heures.", "à", ["en", "dans", "pour"], "수업은 9시에 시작한다.", "시각 → <b>à</b>"],
      ["Je suis né ___ 1998.", "en", ["à", "dans", "au"], "나는 1998년에 태어났다.", "연도 → <b>en</b>"],
      ["On se voit ___ lundi ?", "—", ["le", "au", "en"], "월요일에 볼까?", "요일 하나 → 관사 없이 lundi (매주 → le lundi)"],
    ].filter((x) => x[1] !== "—"));
    add("fr-prepositions", take(items, 140));
  }

  /* ===== 44주차 · 복합 관계대명사 lequel ===== */
  {
    const items = [];
    const LQ = { m: "lequel", f: "laquelle", mp: "lesquels", fp: "lesquelles" };
    const A = { m: "auquel", f: "à laquelle", mp: "auxquels", fp: "auxquelles" };
    const D = { m: "duquel", f: "de laquelle", mp: "desquels", fp: "desquelles" };
    const key = (g, pl) => g + (pl ? "p" : "");
    // [전치사 틀, 형태 표, 명사들 [fr, 성, 한국어, 복수 fr], 문장 뒤, 한국어 틀]
    const F = [
      ["sur", LQ, [["table", "f", "탁자", "tables"], ["bureau", "m", "책상", "bureaux"], ["chaise", "f", "의자", "chaises"]], "j'ai posé mes clés", (k) => `내가 열쇠를 올려놓은 ${k}`],
      ["avec", LQ, [["stylo", "m", "펜", "stylos"], ["pinceau", "m", "붓", "pinceaux"], ["ordinateur", "m", "컴퓨터", "ordinateurs"]], "je travaille", (k) => `내가 일할 때 쓰는 ${k}`],
      ["pour", LQ, [["entreprise", "f", "회사", "entreprises"], ["association", "f", "협회", "associations"], ["projet", "m", "프로젝트", "projets"]], "je travaille", (k) => `내가 일하는 ${k}`],
      ["dans", LQ, [["boîte", "f", "상자", "boîtes"], ["tiroir", "m", "서랍", "tiroirs"], ["sac", "m", "가방", "sacs"]], "j'ai mis les photos", (k) => `내가 사진을 넣은 ${k}`],
      ["sans", LQ, [["carte", "f", "지도", "cartes"], ["passeport", "m", "여권", "passeports"], ["clé", "f", "열쇠", "clés"]], "je ne peux pas partir", (k) => `그게 없으면 내가 떠날 수 없는 ${k}`],
      ["", A, [["projet", "m", "프로젝트", "projets"], ["question", "f", "질문", "questions"], ["problème", "m", "문제", "problèmes"]], "je pense", (k) => `내가 생각하고 있는 ${k}`],
      ["", A, [["concours", "m", "대회", "concours"], ["réunion", "f", "회의", "réunions"], ["exposition", "f", "전시회", "expositions"]], "j'ai participé", (k) => `내가 참가한 ${k}`],
      ["grâce", A, [["ami", "m", "친구", "amis"], ["professeure", "f", "선생님", "professeures"], ["conseil", "m", "조언", "conseils"]], "j'ai réussi", (k) => `덕분에 내가 성공한 ${k}`],
      ["en face", D, [["immeuble", "m", "건물", "immeubles"], ["poste", "f", "우체국", "postes"], ["magasin", "m", "가게", "magasins"]], "on s'est rencontrés", (k) => `맞은편에서 우리가 만났던 ${k}`],
      ["près", D, [["parc", "m", "공원", "parcs"], ["gare", "f", "역", "gares"], ["musée", "m", "미술관", "musées"]], "j'habite", (k) => `내가 사는 곳 근처의 ${k}`],
      ["à côté", D, [["café", "m", "카페", "cafés"], ["église", "f", "성당", "églises"], ["boulangerie", "f", "빵집", "boulangeries"]], "il y a une pharmacie", (k) => `옆에 약국이 있는 ${k}`],
    ];
    F.forEach(([pre, T, nouns, rest, ko], fi) => nouns.forEach(([n, g, k, npl], ni) => [0, 1].forEach((pl) => {

      const rel = T[key(g, pl)], art = pl ? "les" : vowel(n) ? "l'" : g === "f" ? "la" : "le";
      const nn = pl ? npl : n, head = `C'est ${art}${art.endsWith("'") ? "" : " "}${nn}`.replace("C'est les", "Ce sont les");
      const blank = pre && T !== LQ ? `${pre} ___` : pre ? `${pre} ___` : "___";
      const wrongs = uniq(Object.values(T).filter((x) => x !== rel).concat(T === LQ ? ["qui", "que"] : T === A ? ["dont", "lequel", "que"] : ["dont", "où"])).slice(0, 5);
      if (!pl) items.push(write(`${head} ${blank} ${rest}.`, `${ko(k)}${bat(k[k.length - 1]) ? "이야" : "야"}.`, pre ? rel : rel, `<b>${pre ? pre + " " : ""}${rel}</b>`));
      items.push(choice(`${head} ${blank} ${rest}.`, josa(ko(k + (pl ? "들" : "")), "이야", "야") + ".", rel, shuffle(wrongs).slice(0, 3), `${pre ? pre + " + " : T === A ? "à + " : ""}lequel, ${n}(${g === "f" ? "여성" : "남성"}${pl ? " 복수" : ""}) → <b>${pre ? pre + " " : ""}${rel}</b>`));
    })));
    curated(items, [
      ["C'est l'ami avec ___ je voyage.", "qui", ["lequel", "que", "dont"], "같이 여행하는 친구야.", "사람 + 전치사 → <b>qui</b> 가 더 자연스러워요 (avec lequel 도 가능)"],
      ["La raison pour ___ je suis venu est simple.", "laquelle", ["lequel", "qui", "quoi"], "내가 온 이유는 간단하다.", "raison(f) → pour <b>laquelle</b>"],
      ["C'est le livre ___ je t'ai parlé.", "dont", ["duquel", "lequel", "que"], "내가 너한테 말했던 책이야.", "parler de → 단순한 de 는 <b>dont</b>"],
      ["Le parc au milieu ___ il y a un lac", "duquel", ["dont", "de lequel", "lequel"], "가운데 호수가 있는 공원", "au milieu de + lequel → <b>duquel</b> (dont ✗)"],
      ["Les amis grâce ___ j'ai trouvé ce travail", "auxquels", ["à qui", "auquel", "dont"], "덕분에 이 일을 구한 친구들", "grâce à + lesquels → <b>auxquels</b> (grâce à qui 도 가능)"],
      ["La ville ___ je suis né", "où", ["laquelle", "dans lequel", "dont"], "내가 태어난 도시", "장소 → <b>où</b> 가 가장 자연스러워요"],
      ["___ de ces gâteaux tu préfères ?", "Lequel", ["Laquelle", "Quel", "Dont"], "이 케이크들 중 어느 게 좋아?", "의문대명사 → <b>Lequel</b>"],
      ["Voici la lettre à ___ je dois répondre.", "laquelle", ["lequel", "qui", "quoi"], "이게 내가 답장해야 하는 편지야.", "répondre à + lettre(f) → <b>à laquelle</b>"],
    ]);
    add("fr-relatifs-composes", take(items, 120));
  }

  /* ===== 46~47주차 · 조건법 과거와 si 가정 ===== */
  {
    const items = [];
    PHR.forEach(([v, c, k1, k2, k3], i) => {
      const p = P[i % P.length], p2 = P[(i + 4) % P.length];
      const IN = ["rester", "travailler", "dormir", "regarder", "lire", "cuisiner", "étudier", "écouter"].includes(v), W = IN ? "mauvais" : "beau", WK = IN ? "나쁘" : "좋으"; // 집에서 하는 일은 날씨가 나쁠 때
      const TM = !IN && !["visiter", "jouer", "dessiner", "partir", "aller", "sortir", "faire", "voyager", "courir", "marcher", "se promener", "venir"].includes(v); // 날씨와 상관없는 일은 시간 이야기로
      const cp = condPasse(v, p), cpres = conditionnel(v)[p.k], fu = futur(v)[p.k], pq = pqp(v, p);
      const opts3 = [sv(p, cpres), sv(p, pq), sv(p, futur(v)[p.k])];
      items.push(choice(`S'il ${TM ? "y avait eu assez de temps" : `avait fait ${W}`}, ___ ${c}.`, `${TM ? "시간이 넉넉했" : IN ? "날씨가 나빴" : "날씨가 좋았"}다면 ${p.ko} ${k2.replace(/다$/, "을 텐데")}.`, sv(p, cp), opts3, `Si + 대과거 → <b>조건법 과거</b> (${auxOf(v) === "être" ? "être" : "avoir"} 조건법 + 과거분사)`));
      if (!STATE.has(v)) items.push(choice(`S'il ${TM ? "y avait assez de temps" : `faisait ${W}`}, ___ ${c}.`, `${TM ? "시간이 넉넉하" : `날씨가 ${WK}`}면 ${p2.ko} ${tende(k3)}.`, sv(p2, conditionnel(v)[p2.k]), [sv(p2, futur(v)[p2.k]), sv(p2, condPasse(v, p2)), sv(p2, imparfait(v)[p2.k])], "Si + 반과거 → <b>조건법 현재</b> (현재 사실 반대·상상)"));
      if (i % 2 === 0) items.push(choice(`S'il ${TM ? "y a assez de temps" : `fait ${W}`}, ___ ${c}.`, `${TM ? "시간이 넉넉하" : `날씨가 ${WK}`}면 ${p.ko} ${k3}.`, sv(p, fu), [sv(p, cpres), sv(p, cp), sv(p, present(v)[p.k] + "ait")].slice(0, 3), "Si + 현재 → <b>단순미래</b> (실제 가능한 조건)"));
      // 후회: aurais dû
      const dev = conditionnel("avoir")[p2.k];
      items.push(choice(`___ ${c}.`, `${p2.ko} ${aeo(k2)}야 했는데.`, cap(sv(p2, dev)) + " dû " + v, [cap(sv(p2, conditionnel("devoir")[p2.k])) + " " + v, cap(sv(p2, imparfait("avoir")[p2.k])) + " dû " + v, cap(sv(p2, dev)) + " " + pp(v)], "후회 '~했어야 했는데' → <b>avoir 조건법 + dû + 동사원형</b>"));
      if (i % 3 === 0) items.push(write(`S'il ${TM ? "y avait eu assez de temps" : `avait fait ${W}`}, ${p.fr === "je" && vowel(conditionnel(auxOf(v))[0]) ? "j'" : p.fr + " "}___ ${c}. (${v})`, `${TM ? "시간이 넉넉했" : IN ? "날씨가 나빴" : "날씨가 좋았"}다면 ${p.ko} ${k2.replace(/다$/, "을 텐데")}.`, cp, `조건법 과거 → <b>${cp}</b>`));
    });
    P.forEach((p) => {
      const pq = imparfait("avoir")[p.k] + " eu";
      items.push(choice(`Si ${p.fr === "je" ? "j'" : p.fr + " "}___ le temps, ${p.fr === "je" ? "j'" : p.fr + " "}${conditionnel("avoir")[p.k]} voyagé.`.replace(/^Si il/, "S'il").replace(/^Si ils/, "S'ils"), `${p.ko} 시간이 있었다면 여행했을 텐데.`, pq, [conditionnel("avoir")[p.k] + " eu", IRR.avoir.p[p.k] + " eu", imparfait("avoir")[p.k]], "과거 사실 반대 조건 → si + <b>대과거</b>"));
    });
    add("fr-cond-passe", take(items, 140));
  }

  /* ===== 48~49주차 · 접속법 현재 ===== */
  {
    const items = [];
    PHR.forEach(([v, c, k1, k2], i) => {
      const st = stem(v, k1), a = aeo(k2), S = subjonctif(v), Pr = present(v);
      P.forEach((p, j) => {
        if ((i + j) % 4 !== 0 || STATE.has(v)) return;
        const r = S[p.k], wr = uniq([Pr[p.k], futur(v)[p.k], imparfait(v)[p.k], v]).filter((x) => x !== r);
        items.push(choice(`Il faut ${que(p.fr === "je" ? "je" : p.fr)}${p.fr === "je" && vowel(r) ? "j'" : p.fr + " "}___ ${c}.`.replace("que je j'", "que j'").replace("qu'il il ", "qu'il ").replace("qu'elle elle ", "qu'elle ").replace("qu'ils ils ", "qu'ils ").replace("qu'elles elles ", "qu'elles "), `${p.ko} ${a}야 한다.`, r, wr, `il faut que + <b>접속법</b>: ${p.fr} → ${r}`));
      });
      const p = P[(i + 2) % P.length];
      if (p.fr !== "je" && !STATE.has(v)) items.push(choice(`Je veux ${que(p.fr)}${p.fr} ___ ${c}.`.replace(/qu'(il|elle|ils|elles) \1/, "qu'$1"), `나는 ${KOSUBJ[p.ko]} ${st}기를 원한다.`, S[p.k], uniq([Pr[p.k], futur(v)[p.k], v + "r"].filter((x) => x !== S[p.k])), `vouloir que + <b>접속법</b>`));
      const q = P[(i + 5) % P.length];
      if (i % 2 === 0 && q.fr !== "je") items.push(choice(`Je suis content${q.g === "f" ? "e" : ""} ${que(q.fr)}${q.fr} ___ ${c}.`.replace(/qu'(il|elle|ils|elles) \1/, "qu'$1").replace("content ", "content "), `${KOSUBJ[q.ko]} ${a}서 기쁘다.`, S[q.k], uniq([Pr[q.k], futur(v)[q.k], imparfait(v)[q.k]]).filter((x) => x !== S[q.k]), "감정 + que → <b>접속법</b>"));
      if (i % 3 === 1) items.push(write(`Il faut que tu ___ ${c}. (${v})`, `너는 ${a}야 한다.`, S[1], `접속법 tu → <b>${S[1]}</b>`));
    });
    const IRRV = ["faire", "aller", "être", "avoir", "pouvoir", "savoir", "vouloir", "prendre", "venir", "boire", "voir"];
    IRRV.forEach((v, i) => {
      const p = P[(i * 2 + 2) % P.length];
      if (p.fr === "je") return;
      const s = subjonctif(v)[p.k], ind = present(v)[p.k];
      if (s === ind) return;
      items.push(choice(`Je pense ${que(p.fr)}${p.fr} ___ raison.`.replace(/qu'(il|elle|ils|elles) \1/, "qu'$1").replace("raison", v === "avoir" ? "raison" : "là"), "", ind, [s], ""));
      items.pop();
      items.push(choice(`Je ne crois pas ${que(p.fr)}${p.fr} ___ venir.`.replace(/qu'(il|elle|ils|elles) \1/, "qu'$1"), `나는 ${KOSUBJ[p.ko]} 올 수 있다고 생각하지 않는다.`, subjonctif("pouvoir")[p.k], [present("pouvoir")[p.k], futur("pouvoir")[p.k], conditionnel("pouvoir")[p.k]], "부정 + 생각·믿음 동사 → <b>접속법</b>"));
    });
    curated(items, [
      ["Je pense qu'il ___ raison.", "a", ["ait", "aie", "avait eu"], "나는 그가 옳다고 생각한다.", "긍정 penser que → <b>직설법</b>"],
      ["Je ne pense pas qu'il ___ raison.", "ait", ["a", "aura", "avait"], "나는 그가 옳다고 생각하지 않는다.", "부정 penser que → <b>접속법</b>"],
      ["Je suis sûr qu'elle ___ là.", "est", ["soit", "sera été", "être"], "그녀가 거기 있다고 확신해.", "확신 → <b>직설법</b>"],
      ["Je doute qu'elle ___ là.", "soit", ["est", "sera", "était"], "그녀가 거기 있을지 의심스럽다.", "의심 → <b>접속법</b>"],
      ["Je te prête ma voiture pour que tu ___ partir.", "puisses", ["peux", "pourras", "pouvais"], "네가 떠날 수 있도록 차를 빌려줄게.", "pour que + <b>접속법</b>"],
      ["Rentre avant qu'il ___ nuit.", "fasse", ["fait", "fera", "faisait"], "밤이 되기 전에 들어와.", "avant que + <b>접속법</b>"],
      ["Bien qu'il ___ tard, je travaille encore.", "soit", ["est", "sera", "était"], "늦었지만 아직 일한다.", "bien que + <b>접속법</b>"],
      ["Il est important que vous ___ à l'heure.", "soyez", ["êtes", "serez", "soyiez"], "제시간에 오는 게 중요해요.", "il est important que + <b>접속법</b>"],
      ["Je souhaite que tu ___ heureux.", "sois", ["es", "seras", "soit"], "네가 행복하길 바라.", "souhaiter que + <b>접속법</b>"],
      ["J'espère que tu ___ heureux.", "seras", ["sois", "soit", "serais été"], "네가 행복하길 바라.", "espérer que 는 예외로 <b>직설법</b>!"],
      ["C'est dommage qu'elle ne ___ pas venir.", "puisse", ["peut", "pourra", "pouvoir"], "그녀가 못 온다니 아쉽다.", "c'est dommage que + <b>접속법</b>"],
      ["Il faut que nous ___ ce soir.", "partions", ["partons", "partirons", "partiez"], "우리는 오늘 밤 떠나야 한다.", "nous 접속법 = 반과거형과 같은 모양 → <b>partions</b>"],
      ["J'ai peur qu'il ___ trop tard.", "soit", ["est", "sera", "était"], "너무 늦을까 봐 걱정이다.", "두려움 → <b>접속법</b>"],
      ["Il faut que je ___ la vérité.", "sache", ["sais", "saurai", "sachiez"], "나는 진실을 알아야 한다.", "savoir 접속법 → <b>sache</b>"],
      ["Il faut que tu ___ ce livre.", "lises", ["lis", "liras", "lisais"], "너는 이 책을 읽어야 한다.", "lire → ils lisent → <b>lises</b>"],
    ]);
    add("fr-subjonctif", take(items, 150));
  }

  /* ===== 50~51주차 · 간접화법 ===== */
  {
    const items = [];
    const SP = [{ fr: "Il", ko: "그는", p: P[3] }, { fr: "Elle", ko: "그녀는", p: P[4] }];
    PHR.forEach(([v, c, k1, k2, k3], i) => {
      const S = SP[i % 2], p = S.p, f3 = present(v)[2], st = stem(v, k1);
      const je = sv(P[S.fr === "Elle" ? 1 : 0], present(v)[0]);
      const sub = S.fr === "Il" ? "il" : "elle";
      items.push(choice(`${S.fr} dit : « ${cap(je)} ${c}. » → ${S.fr} dit qu'${sub} ___ ${c}.`, `${S.ko} ${k1}고 말한다.`, f3, uniq([imparfait(v)[2], present(v)[0], futur(v)[2]]).filter((x) => x !== f3), "전달 동사가 현재 → 시제 그대로, 인칭만 바꿔요"));
      items.push(choice(`${S.fr} a dit qu'${sub} ___ ${c}.`, `${S.ko} (지금) ${k1}고 말했다.`, imparfait(v)[2], uniq([f3, pqp(v, p), conditionnel(v)[2]]).filter((x) => x !== imparfait(v)[2]), "과거 전달: 현재 → <b>반과거</b>"));
      if (i % 2 === 0) items.push(choice(`${S.fr} a dit qu'${sub} ___ ${c}.`, `${S.ko} ${k3.replace(/것이다$/, "거라고")} 말했다.`, conditionnel(v)[2], uniq([futur(v)[2], imparfait(v)[2], pqp(v, p)]).filter((x) => x !== conditionnel(v)[2]), "과거 전달: 미래 → <b>조건법 현재</b>"));
      else items.push(choice(`${S.fr} a dit qu'${sub} ___ ${c}.`, `${S.ko} ${k2}고 말했다.`, pqp(v, p), uniq([pcF(v, p), imparfait(v)[2], conditionnel(v)[2]]).filter((x) => x !== pqp(v, p)), "과거 전달: 복합과거 → <b>대과거</b>"));
      if (!STATE.has(v)) items.push(choice(`« ${cap(v === "aller" ? "va" : present(v)[1].replace(/es$/, "e"))} ${c} ! » → ${S.fr} me dit ___ ${c}.`.replace(/« (\S+) /, (m, x) => `« ${x} `), `${S.ko} 나에게 ${rago(st)} 한다.`, de(v) + v, ["que " + present(v)[1], "à " + v, "qu'" + v], "명령문 → <b>de + 동사원형</b>"));
      if (i % 3 === 0) items.push(choice(`« Tu ${present(v)[1]} ${c} ? » → ${S.fr} me demande ___ je ${present(v)[0]} ${c}.`.replace(/je (?=[aeiouéèêh])/, "j'"), `${S.ko} 나에게 ${st}는지 묻는다.`.replace(/(.)는지/, (m, ch) => (bat(ch) === 8 ? String.fromCharCode(ch.charCodeAt(0) - 8) + "는지" : ch + "는지")), "si", ["que", "ce que", "qu'est-ce que"], "예/아니요 질문 → <b>si</b>"));
    });
    curated(items, [
      ["« Qu'est-ce que tu fais ? » → Il me demande ___ je fais.", "ce que", ["qu'est-ce que", "si", "que"], "그는 내가 뭘 하는지 묻는다.", "qu'est-ce que → <b>ce que</b>"],
      ["« Qu'est-ce qui se passe ? » → Il demande ___ se passe.", "ce qui", ["qu'est-ce qui", "ce que", "si"], "그는 무슨 일인지 묻는다.", "qu'est-ce qui → <b>ce qui</b>"],
      ["« Où vas-tu ? » → Elle me demande ___ je vais.", "où", ["si", "ce que", "que"], "그녀는 내가 어디 가는지 묻는다.", "의문사는 그대로 → <b>où</b>"],
      ["« Je viendrai demain. » → Il a dit qu'il viendrait ___.", "le lendemain", ["demain", "hier", "la veille"], "그는 다음 날 오겠다고 말했다.", "과거 전달: demain → <b>le lendemain</b>"],
      ["« Je suis parti hier. » → Il a dit qu'il était parti ___.", "la veille", ["hier", "le lendemain", "avant-hier"], "그는 전날 떠났다고 말했다.", "과거 전달: hier → <b>la veille</b>"],
      ["« Je suis ici. » → Il a dit qu'il était ___.", "là", ["ici", "là-bas", "y"], "그는 거기 있다고 말했다.", "ici → <b>là</b>"],
      ["« J'aime ce livre. » → Elle a dit qu'elle aimait ___ livre.", "ce", ["cet", "le", "son"], "그녀는 그 책이 좋다고 했다.", "지시형용사 ce 는 그대로 (또는 ce livre-là)"],
      ["« Aujourd'hui, il pleut. » → Il a dit que ___, il pleuvait.", "ce jour-là", ["aujourd'hui", "hier", "le lendemain"], "그는 그날 비가 온다고 말했다.", "aujourd'hui → <b>ce jour-là</b>"],
      ["« Ne pars pas ! » → Il m'a dit ___ partir.", "de ne pas", ["ne pas de", "de pas", "que ne"], "그는 나에게 떠나지 말라고 했다.", "부정 명령 → <b>de ne pas</b> + 동사원형"],
      ["« Vous êtes prêts ? » → Il demande ___ nous sommes prêts.", "si", ["que", "ce que", "s'il"], "그는 우리가 준비됐는지 묻는다.", "예/아니요 질문 → <b>si</b>"],
      ["« Est-ce qu'il viendra ? » → Je me demande ___ viendra.", "s'il", ["si il", "qu'il", "ce qu'il"], "그가 올지 궁금하다.", "si + il → <b>s'il</b>"],
    ]);
    add("fr-discours-indirect", take(items, 140));
  }
})();
