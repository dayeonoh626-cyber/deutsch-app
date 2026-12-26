/* 프랑스어 문법 문제 은행 — 동사 활용 엔진 + 레슨별 문제 생성기
   GG.pool[레슨 id] = [{t:"c", q, ko, o, a, e} | {t:"w", q, ko, a:[…], e}] */
window.GG = (function () {
  const pool = {};
  const add = (id, items) => { (pool[id] = pool[id] || []).push(...items); };
  let seed = 4242;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = (a) => [...new Set(a)];
  function choice(q, ko, right, wrongs, e) {
    const opts = shuffle(uniq([right, ...wrongs.filter((w) => w && w !== right)]).slice(0, 4));
    if (!opts.includes(right)) opts[0] = right;
    return { t: "c", q, ko, o: opts, a: opts.indexOf(right), e };
  }
  const write = (q, ko, answers, e) => ({ t: "w", q, ko, a: Array.isArray(answers) ? answers : [answers], e });
  function dedupe(items) { const seen = new Set(); return items.filter((x) => { const k = x.q + "|" + (x.ko || "") + "|" + x.t; if (seen.has(k)) return false; seen.add(k); return true; }); }
  const take = (items, n) => shuffle(dedupe(items)).slice(0, n);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const others = (all, right, n = 3) => shuffle(uniq(all).filter((x) => x !== right)).slice(0, n);
  // 한국어 조사: 받침 있으면 a, 없으면 b
  function josa(word, a, b) { const c = word.charCodeAt(word.length - 1); if (c < 0xac00 || c > 0xd7a3) return word + b; return word + ((c - 0xac00) % 28 ? a : b); }
  // 한국어 평서문 → 반말 의문문: 일한다 → 일하니?, 먹는다 → 먹니?, 산다 → 사니?
  function koQ(t) {
    if (/는다$/.test(t)) return t.slice(0, -2) + "니?";
    const c = t.charCodeAt(t.length - 2);
    if (/다$/.test(t) && c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 === 4) return t.slice(0, -2) + String.fromCharCode(c - 4) + "니?";
    return t.replace(/다$/, "니?");
  }
  const VOW = /^[aeiouyàâäéèêëîïôöùûüœh]/i;
  const ASP = /^(haut|hibou|héros|hasard|honte|huit|homard|hamburger|hall|hockey)/i; // h 유음 (엘리지옹 안 함)
  const vowel = (w) => VOW.test(w) && !ASP.test(w);

  /* ---------- 인칭 ---------- */
  // k: 활용 칸(je tu il nous vous ils), g: 성, pl: 복수
  const P = [
    { fr: "je", ko: "나는", k: 0, g: "m" }, { fr: "je", ko: "나(여)는", k: 0, g: "f" }, { fr: "tu", ko: "너는", k: 1, g: "m" },
    { fr: "il", ko: "그는", k: 2, g: "m" }, { fr: "elle", ko: "그녀는", k: 2, g: "f" }, { fr: "nous", ko: "우리는", k: 3, g: "m", pl: 1 },
    { fr: "vous", ko: "너희는", k: 4, g: "m", pl: 1 }, { fr: "ils", ko: "그들은", k: 5, g: "m", pl: 1 }, { fr: "elles", ko: "그녀들은", k: 5, g: "f", pl: 1 },
  ];
  // 주어 + 동사 (je → j' 엘리지옹)
  const sv = (p, form) => (p.fr === "je" && vowel(form) ? "j'" + form : p.fr + " " + form);

  /* ---------- 동사 활용 ---------- */
  const IRR = {
    "être": { p: ["suis", "es", "est", "sommes", "êtes", "sont"], pp: "été", imp: "ét", fut: "ser", sub: ["sois", "sois", "soit", "soyons", "soyez", "soient"] },
    avoir: { p: ["ai", "as", "a", "avons", "avez", "ont"], pp: "eu", fut: "aur", sub: ["aie", "aies", "ait", "ayons", "ayez", "aient"] },
    aller: { p: ["vais", "vas", "va", "allons", "allez", "vont"], pp: "allé", aux: "e", fut: "ir", sub: ["aille", "ailles", "aille", "allions", "alliez", "aillent"] },
    faire: { p: ["fais", "fais", "fait", "faisons", "faites", "font"], pp: "fait", fut: "fer", sub: ["fasse", "fasses", "fasse", "fassions", "fassiez", "fassent"] },
    prendre: { p: ["prends", "prends", "prend", "prenons", "prenez", "prennent"], pp: "pris" },
    apprendre: { p: ["apprends", "apprends", "apprend", "apprenons", "apprenez", "apprennent"], pp: "appris" },
    comprendre: { p: ["comprends", "comprends", "comprend", "comprenons", "comprenez", "comprennent"], pp: "compris" },
    venir: { p: ["viens", "viens", "vient", "venons", "venez", "viennent"], pp: "venu", aux: "e", fut: "viendr" },
    pouvoir: { p: ["peux", "peux", "peut", "pouvons", "pouvez", "peuvent"], pp: "pu", fut: "pourr", sub: ["puisse", "puisses", "puisse", "puissions", "puissiez", "puissent"] },
    vouloir: { p: ["veux", "veux", "veut", "voulons", "voulez", "veulent"], pp: "voulu", fut: "voudr", sub: ["veuille", "veuilles", "veuille", "voulions", "vouliez", "veuillent"] },
    savoir: { p: ["sais", "sais", "sait", "savons", "savez", "savent"], pp: "su", fut: "saur", sub: ["sache", "saches", "sache", "sachions", "sachiez", "sachent"] },
    devoir: { p: ["dois", "dois", "doit", "devons", "devez", "doivent"], pp: "dû", fut: "devr" },
    dire: { p: ["dis", "dis", "dit", "disons", "dites", "disent"], pp: "dit" },
    voir: { p: ["vois", "vois", "voit", "voyons", "voyez", "voient"], pp: "vu", fut: "verr" },
    mettre: { p: ["mets", "mets", "met", "mettons", "mettez", "mettent"], pp: "mis" },
    sortir: { p: ["sors", "sors", "sort", "sortons", "sortez", "sortent"], pp: "sorti", aux: "e" },
    partir: { p: ["pars", "pars", "part", "partons", "partez", "partent"], pp: "parti", aux: "e" },
    dormir: { p: ["dors", "dors", "dort", "dormons", "dormez", "dorment"], pp: "dormi" },
    boire: { p: ["bois", "bois", "boit", "buvons", "buvez", "boivent"], pp: "bu" },
    lire: { p: ["lis", "lis", "lit", "lisons", "lisez", "lisent"], pp: "lu" },
    "écrire": { p: ["écris", "écris", "écrit", "écrivons", "écrivez", "écrivent"], pp: "écrit" },
    "connaître": { p: ["connais", "connais", "connaît", "connaissons", "connaissez", "connaissent"], pp: "connu" },
    ouvrir: { p: ["ouvre", "ouvres", "ouvre", "ouvrons", "ouvrez", "ouvrent"], pp: "ouvert" },
    manger: { p: ["mange", "manges", "mange", "mangeons", "mangez", "mangent"], pp: "mangé" },
    commencer: { p: ["commence", "commences", "commence", "commençons", "commencez", "commencent"], pp: "commencé" },
    acheter: { p: ["achète", "achètes", "achète", "achetons", "achetez", "achètent"], pp: "acheté", fut: "achèter" },
    appeler: { p: ["appelle", "appelles", "appelle", "appelons", "appelez", "appellent"], pp: "appelé", fut: "appeller" },
    "préférer": { p: ["préfère", "préfères", "préfère", "préférons", "préférez", "préfèrent"], pp: "préféré" },
    peindre: { p: ["peins", "peins", "peint", "peignons", "peignez", "peignent"], pp: "peint" },
    vivre: { p: ["vis", "vis", "vit", "vivons", "vivez", "vivent"], pp: "vécu" },
    mourir: { p: ["meurs", "meurs", "meurt", "mourons", "mourez", "meurent"], pp: "mort", aux: "e", fut: "mourr" },
    naître: { p: ["nais", "nais", "naît", "naissons", "naissez", "naissent"], pp: "né", aux: "e" },
    recevoir: { p: ["reçois", "reçois", "reçoit", "recevons", "recevez", "reçoivent"], pp: "reçu", fut: "recevr" },
    courir: { p: ["cours", "cours", "court", "courons", "courez", "courent"], pp: "couru", fut: "courr" },
  };
  const ETRE_V = new Set(["aller", "venir", "partir", "sortir", "arriver", "rentrer", "rester", "tomber", "entrer", "monter", "descendre", "naître", "mourir", "retourner", "devenir", "revenir"]);
  function present(inf) {
    if (IRR[inf]) return IRR[inf].p;
    if (/er$/.test(inf)) { const s = inf.slice(0, -2); return [s + "e", s + "es", s + "e", s + "ons", s + "ez", s + "ent"]; }
    if (/ir$/.test(inf)) { const s = inf.slice(0, -2); return [s + "is", s + "is", s + "it", s + "issons", s + "issez", s + "issent"]; }
    const s = inf.slice(0, -2); return [s + "s", s + "s", s, s + "ons", s + "ez", s + "ent"]; // -re
  }
  function pp(inf) {
    if (IRR[inf]) return IRR[inf].pp;
    if (/er$/.test(inf)) return inf.slice(0, -2) + "é";
    if (/ir$/.test(inf)) return inf.slice(0, -2) + "i";
    return inf.slice(0, -2) + "u";
  }
  const auxOf = (inf) => (ETRE_V.has(inf) ? "être" : "avoir");
  const nousStem = (inf) => (IRR[inf] && IRR[inf].imp) || present(inf)[3].replace(/ons$/, "");
  const fixNV = (st) => st.replace(/ç$/, "c").replace(/ge$/, "g"); // nous/vous 어간: commenç → commenc, mange → mang
  function imparfait(inf) {
    const st = nousStem(inf), st2 = fixNV(st);
    return [st + "ais", st + "ais", st + "ait", st2 + "ions", st2 + "iez", st + "aient"];
  }
  const futStem = (inf) => (IRR[inf] && IRR[inf].fut) || (/re$/.test(inf) ? inf.slice(0, -1) : inf);
  function futur(inf) { const s = futStem(inf); return [s + "ai", s + "as", s + "a", s + "ons", s + "ez", s + "ont"]; }
  function conditionnel(inf) { const s = futStem(inf); return [s + "ais", s + "ais", s + "ait", s + "ions", s + "iez", s + "aient"]; }
  function subjonctif(inf) {
    if (IRR[inf] && IRR[inf].sub) return IRR[inf].sub;
    const s1 = present(inf)[5].replace(/ent$/, ""), s2 = fixNV(nousStem(inf));
    return [s1 + "e", s1 + "es", s1 + "e", s2 + "ions", s2 + "iez", s1 + "ent"];
  }
  // 복합과거: [조동사 형태, 과거분사(일치 포함)]
  function agree(part, p) { let x = part; if (p.g === "f") x += "e"; if (p.pl && !/s$/.test(x)) x += "s"; return x; }
  function pc(inf, p) {
    const aux = auxOf(inf), a = (aux === "être" ? IRR["être"] : IRR.avoir).p[p.k];
    return [a, aux === "être" ? agree(pp(inf), p) : pp(inf)];
  }

  /* ---------- 동사구 (한국어: 현재, 과거, 미래, 과거 습관) ---------- */
  const PHR = [
    ["parler", "français", "프랑스어를 한다", "프랑스어를 했다", "프랑스어를 할 것이다", "프랑스어를 하곤 했다"],
    ["habiter", "à Paris", "파리에 산다", "파리에 살았다", "파리에 살 것이다", "파리에 살았었다"],
    ["travailler", "à la maison", "집에서 일한다", "집에서 일했다", "집에서 일할 것이다", "집에서 일하곤 했다"],
    ["regarder", "un film", "영화를 본다", "영화를 봤다", "영화를 볼 것이다", "영화를 보곤 했다"],
    ["écouter", "de la musique", "음악을 듣는다", "음악을 들었다", "음악을 들을 것이다", "음악을 듣곤 했다"],
    ["manger", "une pizza", "피자를 먹는다", "피자를 먹었다", "피자를 먹을 것이다", "피자를 먹곤 했다"],
    ["acheter", "du pain", "빵을 산다", "빵을 샀다", "빵을 살 것이다", "빵을 사곤 했다"],
    ["aimer", "le chocolat", "초콜릿을 좋아한다", "초콜릿을 좋아했다", "초콜릿을 좋아할 것이다", "초콜릿을 좋아했었다"],
    ["cuisiner", "des pâtes", "파스타를 요리한다", "파스타를 요리했다", "파스타를 요리할 것이다", "파스타를 요리하곤 했다"],
    ["finir", "le travail", "일을 끝낸다", "일을 끝냈다", "일을 끝낼 것이다", "일을 끝내곤 했다"],
    ["choisir", "un dessert", "디저트를 고른다", "디저트를 골랐다", "디저트를 고를 것이다", "디저트를 고르곤 했다"],
    ["attendre", "le bus", "버스를 기다린다", "버스를 기다렸다", "버스를 기다릴 것이다", "버스를 기다리곤 했다"],
    ["répondre", "au message", "메시지에 답한다", "메시지에 답했다", "메시지에 답할 것이다", "메시지에 답하곤 했다"],
    ["faire", "du sport", "운동을 한다", "운동을 했다", "운동을 할 것이다", "운동을 하곤 했다"],
    ["prendre", "le métro", "지하철을 탄다", "지하철을 탔다", "지하철을 탈 것이다", "지하철을 타곤 했다"],
    ["boire", "du thé", "차를 마신다", "차를 마셨다", "차를 마실 것이다", "차를 마시곤 했다"],
    ["lire", "le journal", "신문을 읽는다", "신문을 읽었다", "신문을 읽을 것이다", "신문을 읽곤 했다"],
    ["écrire", "une lettre", "편지를 쓴다", "편지를 썼다", "편지를 쓸 것이다", "편지를 쓰곤 했다"],
    ["voir", "la tour Eiffel", "에펠탑을 본다", "에펠탑을 봤다", "에펠탑을 볼 것이다", "에펠탑을 보곤 했다"],
    ["dormir", "dans le train", "기차에서 잔다", "기차에서 잤다", "기차에서 잘 것이다", "기차에서 자곤 했다"],
    ["aller", "au musée", "미술관에 간다", "미술관에 갔다", "미술관에 갈 것이다", "미술관에 가곤 했다"],
    ["venir", "à la fête", "파티에 온다", "파티에 왔다", "파티에 올 것이다", "파티에 오곤 했다"],
    ["partir", "en vacances", "휴가를 떠난다", "휴가를 떠났다", "휴가를 떠날 것이다", "휴가를 떠나곤 했다"],
    ["arriver", "à la gare", "역에 도착한다", "역에 도착했다", "역에 도착할 것이다", "역에 도착하곤 했다"],
    ["rentrer", "tard", "늦게 집에 온다", "늦게 집에 왔다", "늦게 집에 올 것이다", "늦게 집에 오곤 했다"],
    ["sortir", "avec des amis", "친구들과 놀러 나간다", "친구들과 놀러 나갔다", "친구들과 놀러 나갈 것이다", "친구들과 놀러 나가곤 했다"],
    ["rester", "à la maison", "집에 머문다", "집에 있었다", "집에 있을 것이다", "집에 있곤 했다"],
    ["dessiner", "un portrait", "초상화를 그린다", "초상화를 그렸다", "초상화를 그릴 것이다", "초상화를 그리곤 했다"],
    ["visiter", "le Louvre", "루브르를 방문한다", "루브르를 방문했다", "루브르를 방문할 것이다", "루브르를 방문하곤 했다"],
    ["jouer", "du piano", "피아노를 친다", "피아노를 쳤다", "피아노를 칠 것이다", "피아노를 치곤 했다"],
    ["étudier", "l'art", "미술을 공부한다", "미술을 공부했다", "미술을 공부할 것이다", "미술을 공부하곤 했다"],
    ["mettre", "un manteau", "코트를 입는다", "코트를 입었다", "코트를 입을 것이다", "코트를 입곤 했다"],
    ["commencer", "le cours", "수업을 시작한다", "수업을 시작했다", "수업을 시작할 것이다", "수업을 시작하곤 했다"],
    ["appeler", "le médecin", "의사를 부른다", "의사를 불렀다", "의사를 부를 것이다", "의사를 부르곤 했다"],
    ["vendre", "des tableaux", "그림을 판다", "그림을 팔았다", "그림을 팔 것이다", "그림을 팔곤 했다"],
  ];
  const REG = new Set(["parler", "habiter", "travailler", "regarder", "écouter", "manger", "acheter", "aimer", "cuisiner", "finir", "choisir", "attendre", "répondre", "dessiner", "visiter", "jouer", "étudier", "commencer", "appeler", "vendre", "arriver", "rentrer", "rester"]);

  /* ---------- 명사 ---------- */
  // [명사, 성(m/f), 한국어, 복수(없으면 +s)]
  const N = [
    ["livre", "m", "책"], ["table", "f", "탁자"], ["chat", "m", "고양이"], ["maison", "f", "집"], ["école", "f", "학교"], ["hôtel", "m", "호텔"],
    ["ami", "m", "친구"], ["voiture", "f", "자동차"], ["sac", "m", "가방"], ["chaise", "f", "의자"], ["fenêtre", "f", "창문"], ["porte", "f", "문"],
    ["ordinateur", "m", "컴퓨터"], ["clé", "f", "열쇠"], ["stylo", "m", "펜"], ["fleur", "f", "꽃"], ["cadeau", "m", "선물", "cadeaux"], ["ville", "f", "도시"],
    ["rue", "f", "거리"], ["gare", "f", "역"], ["musée", "m", "미술관"], ["église", "f", "성당"], ["appartement", "m", "아파트"], ["chambre", "f", "방"],
    ["jardin", "m", "정원"], ["vélo", "m", "자전거"], ["téléphone", "m", "전화기"], ["photo", "f", "사진"], ["film", "m", "영화"], ["chanson", "f", "노래"],
    ["tableau", "m", "그림", "tableaux"], ["idée", "f", "생각"], ["arbre", "m", "나무"], ["île", "f", "섬"], ["homme", "m", "남자"], ["heure", "f", "시간"],
    ["robe", "f", "원피스"], ["manteau", "m", "코트", "manteaux"], ["chemise", "f", "셔츠"], ["quartier", "m", "동네"],
  ].map(([fr, g, ko, pl]) => ({ fr, g, ko, pl: pl || fr + "s", v: vowel(fr) }));
  const MASS = [["pain", "m", "빵"], ["eau", "f", "물"], ["fromage", "m", "치즈"], ["viande", "f", "고기"], ["lait", "m", "우유"], ["salade", "f", "샐러드"], ["beurre", "m", "버터"], ["soupe", "f", "수프"], ["café", "m", "커피"], ["confiture", "f", "잼"], ["riz", "m", "밥"], ["huile", "f", "기름"], ["sucre", "m", "설탕"], ["chocolat", "m", "초콜릿"], ["glace", "f", "아이스크림"], ["jus d'orange", "m", "오렌지 주스"], ["argent", "m", "돈"], ["thé", "m", "차"]]
    .map(([fr, g, ko]) => ({ fr, g, ko, v: vowel(fr) }));
  const defArt = (n) => (n.v ? "l'" : n.g === "m" ? "le " : "la ");
  const partArt = (n) => (n.v ? "de l'" : n.g === "m" ? "du " : "de la ");

  /* ===== etre-avoir ===== */
  {
    const ETRE = [
      [["fatigué", "fatiguée", "fatigués", "fatiguées"], "피곤하다"], [["coréen", "coréenne", "coréens", "coréennes"], "한국인이다"],
      [["étudiant", "étudiante", "étudiants", "étudiantes"], "학생이다"], [["content", "contente", "contents", "contentes"], "기쁘다"],
      [["en retard"], "늦었다"], [["à Paris"], "파리에 있다"], [["malade", "malade", "malades", "malades"], "아프다"],
      [["prêt", "prête", "prêts", "prêtes"], "준비됐다"], [["à la maison"], "집에 있다"], [["en vacances"], "휴가 중이다"],
    ];
    const AVOIR = [["faim", "배가 고프다"], ["soif", "목이 마르다"], ["froid", "춥다"], ["chaud", "덥다"], ["sommeil", "졸리다"], ["raison", "옳다"], ["vingt ans", "스무 살이다"], ["un chat", "고양이가 있다"], ["une voiture", "차가 있다"], ["rendez-vous", "약속이 있다"], ["peur", "무섭다"], ["mal à la tête", "머리가 아프다"]];
    const form = (f, p) => (f.length === 1 ? f[0] : f[(p.pl ? 2 : 0) + (p.g === "f" ? 1 : 0)]);
    const items = [];
    P.forEach((p, pi) => {
      const E = IRR["être"].p, A = IRR.avoir.p;
      ETRE.forEach(([f, ko], i) => {
        const c = form(f, p), r = E[p.k];
        if ((pi + i) % 2 === 0) items.push(choice(cap(`${p.fr} ___ ${c}.`), `${p.ko} ${ko}.`, r, others(E, r, 2).concat([A[p.k]]), `être: ${p.fr} → <b>${r}</b>`));
        else items.push(choice(`___ ${c}.`, `${p.ko} ${ko}.`, cap(sv(p, r)), [cap(sv(p, A[p.k])), cap(sv(p, E[(p.k + 2) % 6])), cap(p.fr + " " + E[(p.k + 1) % 6])], `‘~이다/~하다(상태)’ → <b>être</b>`));
        if (i % 3 === pi % 3) items.push(write(cap(`${p.fr} ___ ${c}.`), `${p.ko} ${ko}. (être)`, r, `être: ${p.fr} → <b>${r}</b>`));
      });
      AVOIR.forEach(([c, ko], i) => {
        const r = A[p.k];
        if ((pi + i) % 2 === 0) items.push(choice(`___ ${c}.`, `${p.ko} ${ko}.`, cap(sv(p, r)), [cap(sv(p, E[p.k])), cap(sv(p, A[(p.k + 1) % 6])), cap(p.fr === "je" ? "je " + r : sv(p, A[(p.k + 3) % 6]))], `${/faim|soif|froid|chaud|sommeil|raison|peur|mal|ans/.test(c) ? "프랑스어는 배고픔·나이·추위 같은 상태를 <b>avoir</b>로 말해요" : "가지고 있다 → avoir"} · ${p.fr} → <b>${sv(p, r)}</b>`));
        else items.push(choice(cap(`${p.fr === "je" ? "j'" : p.fr + " "}___ ${c}.`), `${p.ko} ${ko}.`, r, others(A, r, 3), `avoir: ${p.fr} → <b>${r}</b>`));
        if (i % 4 === pi % 4) items.push(write(`${cap(p.fr === "je" ? "j'" : p.fr + " ")}___ ${c}.`, `${p.ko} ${ko}. (avoir)`, r, `avoir: ${p.fr} → <b>${r}</b>`));
      });
    });
    add("fr-etre-avoir", take(items, 160));
  }

  /* ===== articles ===== */
  {
    const items = [];
    N.forEach((n) => {
      const d = defArt(n).trim(), ind = n.g === "m" ? "un" : "une";
      items.push(choice(`___${n.v ? "" : " "}${n.fr} est là.`.replace("___ ", "___ "), josa(n.ko, "이", "가") + " 저기 있다. (그 ~)", cap(d), ["Le", "La", "L'", "Les"].filter((x) => x !== cap(d)), n.v ? `모음·무음 h로 시작 → <b>l'</b>` : `${n.g === "m" ? "남성" : "여성"} 명사 → <b>${d}</b>`));
      items.push(choice(`C'est ___ ${n.fr}.`, `이건 ${josa(n.ko, "이야", "야")}. (하나)`, ind, ["un", "une", "des", "le"].filter((x) => x !== ind), `${n.fr}: ${n.g === "m" ? "남성 → un" : "여성 → une"}`));
      items.push(choice(`___ ${n.pl} sont là.`, `그 ${n.ko}들이 저기 있다.`, "Les", ["Des", "Le", "La"], "정해진 것 + 복수 → <b>les</b>"));
      items.push(choice(`Il y a ___ ${n.pl} ici.`, `여기 ${n.ko}들이 있다.`, "des", ["les", "de", "un"], "정해지지 않은 것 + 복수 → <b>des</b>"));
      items.push(write(`___ ${n.fr} (정관사)`, `그 ${n.ko}`, [d === "l'" ? "l'" : d], `${n.v ? "모음 앞 → l'" : n.g === "m" ? "남성 → le" : "여성 → la"}`));
    });
    MASS.forEach((m) => {
      const a = partArt(m).trim();
      items.push(choice(`Je voudrais ___${m.v ? "" : " "}${m.fr}.`.replace("___ ", "___ "), `${m.ko} 좀 주세요.`, a, ["du", "de la", "de l'", "des"].filter((x) => x !== a), `셀 수 없는 것의 '약간' → 부분관사 · ${m.v ? "모음 앞 → de l'" : m.g === "m" ? "남성 → du" : "여성 → de la"}`));
      items.push(choice(`Je ne veux pas ___${m.v ? "" : " "}${m.fr}.`, `${josa(m.ko, "은", "는")} 원하지 않아요.`, m.v ? "d'" : "de", [m.v ? "de l'" : a, "pas", m.v ? "de" : "d'"], "부정문에서 부분관사·un/une/des → <b>de (d')</b>"));
      items.push(choice(`J'aime ___${m.v ? "" : " "}${m.fr}.`, `나는 ${josa(m.ko, "을", "를")} 좋아한다. (일반적으로)`, defArt(m).trim(), [a, "un", "des"], "좋아하다·싫어하다 + <b>정관사</b> (그것 전반)"));
    });
    add("fr-articles", take(items.map((x) => (x.q = x.q.replace("___  ", "___ "), x)), 170));
  }

  /* ===== present (-er · -ir · -re) ===== */
  {
    const items = [];
    PHR.filter(([v]) => REG.has(v)).forEach(([v, c, k1], i) => {
      const F = present(v);
      P.forEach((p, pi) => {
        const r = F[p.k];
        if ((i + pi) % 3 !== 2) items.push(choice(cap(`${p.fr === "je" && vowel(r) ? "j'" : p.fr + " "}___ ${c}.`), `${p.ko} ${k1}.`, r, others(F, r), `${v}: ${p.fr} → <b>${r}</b>`));
        else items.push(write(cap(`${p.fr === "je" && vowel(r) ? "j'" : p.fr + " "}___ ${c}. (${v})`), `${p.ko} ${k1}.`, r, `${v}: ${p.fr} → <b>${r}</b>`));
      });
    });
    add("fr-present", take(items, 170));
  }

  /* ===== negation ===== */
  {
    const items = [];
    PHR.forEach(([v, c, k1], i) => {
      const F = present(v);
      P.filter((_, pi) => (pi + i) % 3 === 0).forEach((p) => {
        const f = F[p.k], ne = vowel(f) ? "n'" : "ne ";
        const right = `${ne}${f} pas`;
        items.push(choice(cap(`${p.fr} ___ ${c}.`), `‘${p.ko} ${k1}’의 부정 (~하지 않는다)`, right, [`${f} ne pas`, `ne pas ${f}`, vowel(f) ? `ne ${f} pas` : `${f} pas`], `ne + 동사 + pas${vowel(f) ? " · 모음 앞 ne → <b>n'</b>" : ""}`));
      });
    });
    const PD = [["une voiture", "차"], ["un chat", "고양이"], ["des frères", "형제"], ["du temps", "시간"], ["de l'argent", "돈"], ["un ordinateur", "컴퓨터"], ["des enfants", "아이"], ["de la chance", "운"], ["un jardin", "정원"], ["des amis ici", "여기 친구"]];
    P.forEach((p, pi) => PD.forEach(([np, ko], i) => {
      if ((pi + i) % 2) return;
      const rest = np.replace(/^(une|un|des|du|de la|de l')\s?/, ""), d = vowel(rest) ? "d'" : "de ";
      const a = IRR.avoir.p[p.k];
      items.push(choice(cap(`${p.fr === "je" ? "je n'" : p.fr + " n'"}${a} pas ___${rest}.`).replace("___", "___ ").replace("___  ", "___ "), `${p.ko} ${josa(ko, "이", "가")} 없다.`, d.trim(), [np.split(" ")[0] === "de" ? "de la" : np.split(" ")[0], d === "d'" ? "de" : "d'", "des"].filter((x) => x !== d.trim()), "부정문: un/une/des/du/de la → <b>de (d')</b>"));
    }));
    const NG = [["pas", "~하지 않는다"], ["jamais", "절대 ~하지 않는다"], ["plus", "더 이상 ~하지 않는다"]];
    PHR.slice(0, 20).forEach(([v, c, k1], i) => {
      const [w, ko] = NG[i % 3], p = P[(i * 2) % P.length], f = present(v)[p.k], ne = vowel(f) ? "n'" : "ne ";
      items.push(choice(cap(`${p.fr} ${ne}${f} ___ ${c}.`).replace(/(un|une|des|du|de la) /, (m) => (/^(un|une|des|du|de la) $/.test(m) ? "de " : m)), `‘${p.ko} ${k1}’ → ${ko}`, w, NG.map((x) => x[0]).concat(["rien"]), `ne … <b>${w}</b> = ${ko}`));
    });
    add("fr-negation", take(items, 140));
  }

  /* ===== adjectifs ===== */
  {
    // [남성, 여성, 남성 복수, 여성 복수, 한국어 관형형, 앞(1)/뒤(0)]
    const A = [
      ["grand", "grande", "grands", "grandes", "큰", 1], ["petit", "petite", "petits", "petites", "작은", 1], ["joli", "jolie", "jolis", "jolies", "예쁜", 1],
      ["beau", "belle", "beaux", "belles", "아름다운", 1], ["nouveau", "nouvelle", "nouveaux", "nouvelles", "새로운", 1], ["vieux", "vieille", "vieux", "vieilles", "오래된", 1],
      ["bon", "bonne", "bons", "bonnes", "좋은", 1], ["noir", "noire", "noirs", "noires", "검은", 0], ["blanc", "blanche", "blancs", "blanches", "흰", 0],
      ["vert", "verte", "verts", "vertes", "초록색", 0], ["bleu", "bleue", "bleus", "bleues", "파란", 0], ["rouge", "rouge", "rouges", "rouges", "빨간", 0],
      ["français", "française", "français", "françaises", "프랑스", 0], ["intéressant", "intéressante", "intéressants", "intéressantes", "흥미로운", 0],
      ["cher", "chère", "chers", "chères", "비싼", 0], ["moderne", "moderne", "modernes", "modernes", "현대적인", 0],
    ];
    const OBJ = N.filter((n) => !n.v && !["chat", "homme", "heure", "idée"].includes(n.fr));
    const items = [];
    OBJ.forEach((n, i) => {
      for (let j = 0; j < 4; j++) {
        const a = A[(i * 3 + j * 5) % A.length], [m, f, mp, fp, ko, before] = a;
        const sg = n.g === "m" ? m : f, pl = n.g === "m" ? mp : fp, un = n.g === "m" ? "un" : "une";
        const sgPhrase = before ? `${un} ${sg} ${n.fr}` : `${un} ${n.fr} ${sg}`;
        const posE = before ? "짧고 자주 쓰는 형용사(beau, grand, petit, bon, nouveau, vieux, joli)는 <b>명사 앞</b>" : "대부분의 형용사(색깔·국적 등)는 <b>명사 뒤</b>";
        if (new Set([m, f, mp, fp]).size >= 3) items.push(choice(before ? `C'est ${un} ___ ${n.fr}.` : `C'est ${un} ${n.fr} ___.`, `${ko} ${josa(n.ko, "이야", "야")}.`, sg, [m, f, mp, fp].filter((x) => x !== sg), `${n.fr}는 ${n.g === "m" ? "남성" : "여성"} 단수 → <b>${sg}</b>`));
        items.push(choice(`이 뜻에 맞는 것은?`, `${ko} ${n.ko}`, sgPhrase, [before ? `${un} ${n.fr} ${sg}` : `${un} ${sg} ${n.fr}`, before ? `${un} ${n.g === "m" ? f : m} ${n.fr}` : `${un} ${n.fr} ${n.g === "m" ? f : m}`, `${n.g === "m" ? "une" : "un"} ${before ? sg + " " + n.fr : n.fr + " " + sg}`], posE));
        if (j % 2 === 0) items.push(choice(before ? `Ce sont des ___ ${n.pl}.` : `Ce sont des ${n.pl} ___.`, `${ko} ${n.ko}들이야.`, pl, uniq([m, f, mp, fp, sg]).filter((x) => x !== pl).concat([pl + "s"]).slice(0, 3), `${n.g === "m" ? "남성" : "여성"} 복수 → <b>${pl}</b>`));
        if (j === 3) items.push(write(before ? `C'est ${un} ___ ${n.fr}. (${m})` : `C'est ${un} ${n.fr} ___. (${m})`, `${ko} ${josa(n.ko, "이야", "야")}.`, sg, `<b>${sg}</b>`));
      }
    });
    // bel · nouvel · vieil (모음 앞 남성)
    [["un ___ homme", "beau", "bel", "잘생긴 남자"], ["un ___ appartement", "nouveau", "nouvel", "새 아파트"], ["un ___ hôtel", "vieux", "vieil", "오래된 호텔"], ["un ___ ami", "vieux", "vieil", "오랜 친구"], ["un ___ arbre", "beau", "bel", "아름다운 나무"], ["un ___ ordinateur", "nouveau", "nouvel", "새 컴퓨터"]].forEach(([q, m, sp, ko]) => {
      items.push(choice(q, ko, sp, [m, m === "beau" ? "belle" : m === "nouveau" ? "nouvelle" : "vieille", m + "x"].filter((x) => x !== sp), `모음 앞 남성 단수: beau → bel, nouveau → nouvel, vieux → vieil`));
    });
    add("fr-adjectifs", take(items, 150));
  }

  /* ===== questions ===== */
  {
    const items = [];
    // quel / quelle / quels / quelles
    N.forEach((n, i) => {
      const sg = n.g === "m" ? "quel" : "quelle", pl = n.g === "m" ? "quels" : "quelles";
      items.push(choice(`___ ${n.fr} tu préfères ?`, `어떤 ${josa(n.ko, "을", "를")} 더 좋아해?`, cap(sg), ["Quel", "Quelle", "Quels", "Quelles"].filter((x) => x !== cap(sg)), `${n.g === "m" ? "남성" : "여성"} 단수 → <b>${sg}</b>`));
      if (i % 2 === 0) items.push(choice(`___ ${n.pl} tu préfères ?`, `어떤 ${n.ko}들을 더 좋아해?`, cap(pl), ["Quel", "Quelle", "Quels", "Quelles"].filter((x) => x !== cap(pl)), `${n.g === "m" ? "남성" : "여성"} 복수 → <b>${pl}</b>`));
    });
    // 의문사
    const QW = [
      ["___ habites-tu ? — J'habite à Lyon.", "어디 살아? — 리옹에 살아.", "Où"], ["___ tu t'appelles ? — Je m'appelle Léa.", "이름이 뭐야? — 레아야.", "Comment"],
      ["___ arrives-tu ? — Demain matin.", "언제 도착해? — 내일 아침에.", "Quand"], ["___ tu ris ? — Parce que c'est drôle.", "왜 웃어? — 웃기니까.", "Pourquoi"],
      ["___ est-ce ? — C'est mon frère.", "누구야? — 우리 형이야.", "Qui"], ["___ ça coûte ? — Dix euros.", "얼마야? — 10유로.", "Combien"],
      ["___ est-ce que tu fais ? — Je dessine.", "뭐 해? — 그림 그려.", "Qu'"], ["___ vas-tu ? — Je vais à la gare.", "어디 가? — 역에 가.", "Où"],
      ["___ ça va ? — Très bien, merci.", "어떻게 지내? — 아주 잘 지내, 고마워.", "Comment"], ["___ commence le film ? — À vingt heures.", "영화 언제 시작해? — 저녁 8시에.", "Quand"],
      ["___ apprends-tu le français ? — Pour étudier à Paris.", "왜 프랑스어 배워? — 파리에서 공부하려고.", "Pourquoi"], ["___ vient ce soir ? — Paul et Marie.", "오늘 저녁에 누가 와? — 폴이랑 마리.", "Qui"],
      ["___ de frères as-tu ? — Deux.", "형제가 몇 명이야? — 둘.", "Combien"], ["___ est la gare, s'il vous plaît ?", "역이 어디예요?", "Où"],
      ["___ dit-on « merci » en coréen ?", "한국어로 ‘merci’를 어떻게 말해?", "Comment"], ["___ fait-il, ton père ? — Il est médecin.", "너희 아버지 뭐 하셔? — 의사셔.", "Que"],
    ];
    const QWS = ["Où", "Comment", "Quand", "Pourquoi", "Qui", "Combien", "Que", "Qu'"];
    QW.forEach(([q, ko, a]) => {
      items.push(choice(q, ko, a, QWS.filter((x) => x !== a && !(a === "Qu'" && x === "Que") && !(a === "Que" && x === "Qu'")), `<b>${a}</b>`));
      items.push(write(q, ko, a === "Qu'" ? ["Qu'"] : [a], `<b>${a}</b>`));
    });
    // 도치 의문문
    PHR.filter(([v]) => REG.has(v)).forEach(([v, c, k1], i) => {
      const F = present(v);
      [P[2], P[3], P[4], P[6]].forEach((p, j) => {
        if ((i + j) % 2) return;
        const f = F[p.k], t = /[ae]$/.test(f) && (p.fr === "il" || p.fr === "elle") ? "-t-" : "-";
        const right = `${cap(f)}${t}${p.fr} ${c} ?`;
        items.push(choice("도치 의문문으로 맞는 것은?", `${p.ko === "우리는" ? "우리가 " + koQ(k1).replace(/니\?$/, "는 거야?") : p.ko + " " + koQ(k1)}`, right, [`${cap(f)}-${p.fr} ${c} ?`, `${cap(p.fr)} ${f}${t}${p.fr} ${c} ?`, `${cap(f)} ${p.fr} ${c} ?`].filter((x) => x !== right), t === "-t-" ? "동사가 모음으로 끝나고 il/elle이 오면 사이에 <b>-t-</b>" : "동사-주어를 <b>-</b>로 이어요"));
      });
    });
    // est-ce que / est-ce qu'
    P.forEach((p, pi) => PHR.slice(0, 12).forEach(([v, c, k1], i) => {
      if ((pi + i) % 4) return;
      const f = present(v)[p.k], q = vowel(p.fr) ? "Est-ce qu'" : "Est-ce que";
      items.push(choice(`___ ${sv(p, f)} ${c} ?`.replace("___ ", "___ "), `${p.k === 3 ? "우리가 " + koQ(k1).replace(/니\?$/, "는 거야?") : p.k === 0 ? "내가 " + koQ(k1).replace(/니\?$/, "는 거야?") : p.ko + " " + koQ(k1)}`, q, [q === "Est-ce qu'" ? "Est-ce que" : "Est-ce qu'", "Qu'est-ce que", "Est-que"], `예/아니요 질문 → est-ce que${vowel(p.fr) ? " · 모음 앞 → <b>est-ce qu'</b>" : ""}`));
    }));
    add("fr-questions", take(items.map((x) => (x.q = x.q.replace(/Qu'\s/, "Qu'"), x)), 150));
  }

  /* ===== aller · 전치사 à · 근접미래 ===== */
  {
    const PL = [["musée", "m", "미술관"], ["gare", "f", "역"], ["école", "f", "학교"], ["cinéma", "m", "영화관"], ["banque", "f", "은행"], ["hôpital", "m", "병원"], ["marché", "m", "시장"], ["plage", "f", "해변"], ["parc", "m", "공원"], ["poste", "f", "우체국"], ["université", "f", "대학교"], ["restaurant", "m", "식당"], ["boulangerie", "f", "빵집"], ["hôtel", "m", "호텔"], ["supermarché", "m", "슈퍼마켓"], ["piscine", "f", "수영장"], ["travail", "m", "직장"], ["pharmacie", "f", "약국"], ["toilettes", "p", "화장실"], ["États-Unis", "p", "미국"]]
      .map(([fr, g, ko]) => ({ fr, g, ko, v: vowel(fr) }));
    const aArt = (n) => (n.g === "p" ? "aux" : n.v ? "à l'" : n.g === "m" ? "au" : "à la");
    const items = [];
    const AL = IRR.aller.p;
    PL.forEach((n, i) => {
      const p = P[i % P.length], a = aArt(n), r = AL[p.k];
      items.push(choice(cap(`${p.fr} ${r} ___${n.v && n.g !== "p" ? "" : " "}${n.fr}.`), `${p.ko} ${josa(n.ko, "에", "에")} 간다.`, a, ["au", "à la", "à l'", "aux"].filter((x) => x !== a), `à + le → <b>au</b>, à + les → <b>aux</b>, à la / à l' 은 그대로`));
      const p2 = P[(i + 4) % P.length];
      items.push(choice(cap(`${p2.fr} ___ ${a}${a.endsWith("'") ? "" : " "}${n.fr}.`), `${p2.ko} ${n.ko}에 간다.`, AL[p2.k], others(AL, AL[p2.k]), `aller: ${p2.fr} → <b>${AL[p2.k]}</b>`));
      if (i % 2 === 0) items.push(write(cap(`${p2.fr} va ___${n.v && n.g !== "p" ? "" : " "}${n.fr}.`.replace(`${p2.fr} va`, `${p2.fr} ${AL[p2.k]}`)), `${p2.ko} ${n.ko}에 간다.`, a, `<b>${a}</b> ${n.fr}`));
    });
    P.forEach((p) => items.push(write(cap(`${p.fr} ___ à Paris.`), `${p.ko} 파리에 간다.`, AL[p.k], `aller: ${p.fr} → <b>${AL[p.k]}</b>`)));
    // 근접미래
    PHR.forEach(([v, c, , , k3], i) => {
      const p = P[i % P.length], r = `${AL[p.k]} ${v}`;
      items.push(choice(cap(`Demain, ${p.fr} ___ ${c}.`), `내일 ${p.ko} ${k3}. (곧 할 일)`, r, [`${AL[p.k]} ${present(v)[p.k]}`, `${AL[(p.k + 1) % 6]} ${v}`, `${p.k === 0 ? "va" : "vais"} ${v}`], `근접미래 = <b>aller</b> 현재형 + <b>동사원형</b>`));
      if (i % 3 === 0) items.push(write(cap(`Ce soir, ${p.fr} ${AL[p.k]} ___ ${c}. (${v})`), `오늘 저녁 ${p.ko} ${k3}.`, v, "aller 뒤에는 <b>동사원형</b>"));
    });
    add("fr-aller", take(items, 140));
  }

  /* ===== possessifs ===== */
  {
    const OW = [["mon", "ma", "mes", "내"], ["ton", "ta", "tes", "네"], ["son", "sa", "ses", "그(그녀)의"], ["notre", "notre", "nos", "우리"], ["votre", "votre", "vos", "당신(너희)의"], ["leur", "leur", "leurs", "그들의"]];
    const items = [];
    OW.forEach(([m, f, pl, ko], oi) => N.forEach((n, i) => {
      if ((oi + i) % 2) return;
      const sg = n.g === "m" || n.v ? m : f;
      const allF = ["mon", "ma", "mes", "ton", "ta", "tes", "son", "sa", "ses", "notre", "nos", "votre", "vos", "leur", "leurs"];
      const same = uniq([m, f, pl]);
      items.push(choice(`C'est ___ ${n.fr}.`, `이건 ${ko} ${josa(n.ko, "이야", "야")}.`, sg, (same.length > 1 ? same.filter((x) => x !== sg) : []).concat(others(allF, sg, 3)).slice(0, 3), n.v && n.g === "f" && oi < 3 ? `모음으로 시작하는 여성 명사 앞에서는 ma/ta/sa 대신 <b>${m}</b>` : `${n.fr}는 ${n.g === "m" ? "남성" : "여성"} → <b>${sg}</b> (소유자가 아니라 명사의 성을 따라요)`));
      if (i % 3 === 0) items.push(choice(`Ce sont ___ ${n.pl}.`, `이건 ${ko} ${n.ko}들이야.`, pl, uniq([m, f]).concat(others(allF, pl, 2)).filter((x) => x !== pl).slice(0, 3), `복수 → <b>${pl}</b>`));
    }));
    // son/sa 는 소유자 성과 무관
    [["Paul aime ___ voiture.", "sa", "폴은 자기 차를 좋아한다."], ["Marie cherche ___ sac.", "son", "마리는 자기 가방을 찾는다."], ["Léa appelle ___ frère.", "son", "레아는 자기 형제에게 전화한다."], ["Tom parle avec ___ mère.", "sa", "톰은 자기 엄마와 이야기한다."], ["Elle adore ___ école.", "son", "그녀는 자기 학교를 아주 좋아한다."], ["Il range ___ chambre.", "sa", "그는 자기 방을 정리한다."]].forEach(([q, a, ko]) => {
      items.push(choice(q, ko, a, ["son", "sa", "ses", "leur"].filter((x) => x !== a), "son/sa는 <b>소유되는 명사</b>의 성을 따라요 (소유자의 성과 무관)"));
    });
    add("fr-possessifs", take(items, 140));
  }

  return { pool, add, choice, write, take, cap, shuffle, others, josa, uniq, P, sv, vowel, present, pp, auxOf, pc, agree, imparfait, futur, conditionnel, subjonctif, IRR, PHR, REG, N, MASS, defArt, partArt };
})();
