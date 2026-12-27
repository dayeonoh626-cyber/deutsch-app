/* 헝가리어 문법 문제 은행 — 모음조화·격 어미·동사 활용 엔진 + 레슨별 문제 생성기 (A1)
   GG.pool[레슨 id] = [{t:"c", q, ko, o, a, e} | {t:"w", q, ko, a:[…], e}] */
window.GG = (function () {
  const pool = {};
  const add = (id, items) => { (pool[id] = pool[id] || []).push(...items); };
  let seed = 7171;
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
  function josa(word, a, b) { const c = word.charCodeAt(word.length - 1); if (c < 0xac00 || c > 0xd7a3) return word + b; return word + ((c - 0xac00) % 28 ? a : b); }

  /* ---------- 모음조화 ---------- */
  // b = 후설(a á o ó u ú), f = 전설 평순(e é i í), r = 전설 원순(ö ő ü ű)
  function harm(w) {
    w = w.toLowerCase();
    const vs = w.match(/[aáoóuúeéiíöőüű]/g) || ["e"];
    const last = vs[vs.length - 1];
    if (/[aáoóuú]/.test(last)) return "b";
    if (/[öőüű]/.test(last)) return "r";
    if (last === "e") return "f";
    return /[aáoóuú]/.test(w) ? "b" : "f"; // é·i·í 는 중립: 앞에 후설 모음이 있으면 후설 (kávé, papír, mozi)
  }
  const H = (w, b, f, r) => { const h = harm(w); return h === "b" ? b : h === "r" && r ? r : f; };
  const len = (w) => w.replace(/a$/, "á").replace(/e$/, "é"); // 어미 앞에서 a → á, e → é
  const endsV = (w) => /[aáeéiíoóöőuúüű]$/.test(w);
  const ban = (w) => len(w) + H(w, "ban", "ben");
  const ba = (w) => len(w) + H(w, "ba", "be");
  const bol = (w) => len(w) + H(w, "ból", "ből");
  const on = (w) => (endsV(w) ? len(w) + "n" : w + H(w, "on", "en", "ön"));
  const ra = (w) => len(w) + H(w, "ra", "re");
  const rol = (w) => len(w) + H(w, "ról", "ről");
  const nal = (w) => len(w) + H(w, "nál", "nél");
  const hoz = (w) => len(w) + H(w, "hoz", "hez", "höz");
  const tol = (w) => len(w) + H(w, "tól", "től");
  const nak = (w) => len(w) + H(w, "nak", "nek");
  // -val/-vel: 모음 뒤 v, 자음 뒤에는 그 자음을 겹쳐요 (busz → busszal)
  function val(w) {
    const a = H(w, "al", "el");
    if (endsV(w)) return len(w) + "v" + a;
    const di = /(dzs|sz|zs|cs|gy|ny|ty|ly)$/.exec(w);
    if (di) { const d = di[1]; return w.slice(0, -d.length) + d[0] + d + a; }
    if (w.length > 1 && w.slice(-1) === w.slice(-2, -1)) return w + a;
    return w + w.slice(-1) + a;
  }

  /* ---------- 인칭 ---------- */
  const P = [
    { hu: "én", ko: "나는", k: 0 }, { hu: "te", ko: "너는", k: 1 }, { hu: "ő", ko: "그는", k: 2 },
    { hu: "mi", ko: "우리는", k: 3 }, { hu: "ti", ko: "너희는", k: 4 }, { hu: "ők", ko: "그들은", k: 5 },
    { hu: "Ön", ko: "당신은", k: 2, pol: 1 }, { hu: "Önök", ko: "여러분은", k: 5, pol: 1 },
  ];
  const P6 = P.slice(0, 6);

  /* ---------- 동사 활용 ---------- */
  // [3인칭 단수(ik 동사는 -ik 포함), 모음조화(없으면 자동), 표시] — S: 치찰음(s·sz·z) 어간 → 2인칭 -ol/-el/-öl, L: 연결모음 (tanít → tanítasz)
  const IRR = {
    van: ["vagyok", "vagy", "van", "vagyunk", "vagytok", "vannak"],
    megy: ["megyek", "mész", "megy", "megyünk", "mentek", "mennek"],
    "jön": ["jövök", "jössz", "jön", "jövünk", "jöttök", "jönnek"],
    eszik: ["eszem", "eszel", "eszik", "eszünk", "esztek", "esznek"],
    iszik: ["iszom", "iszol", "iszik", "iszunk", "isztok", "isznak"],
    alszik: ["alszom", "alszol", "alszik", "alszunk", "alszotok", "alszanak"],
  };
  const IRR_DEF = {
    eszik: ["eszem", "eszed", "eszi", "esszük", "eszitek", "eszik"],
    iszik: ["iszom", "iszod", "issza", "isszuk", "isszátok", "isszák"],
  };
  function present(v, h, fl = "") {
    if (IRR[v]) return IRR[v];
    const ik = /ik$/.test(v), st = ik ? v.slice(0, -2) : v;
    h = h || harm(st);
    const S = fl.includes("S"), L = fl.includes("L");
    const o = (b, f, r) => (h === "b" ? b : h === "r" ? r : f);
    return [
      st + (ik ? o("om", "em", "öm") : o("ok", "ek", "ök")),
      st + (S ? o("ol", "el", "öl") : L ? o("asz", "esz", "esz") : "sz"),
      ik ? v : st,
      st + o("unk", "ünk", "ünk"),
      st + (L ? o("otok", "etek", "ötök") : o("tok", "tek", "tök")),
      st + (L ? o("anak", "enek", "enek") : o("nak", "nek", "nek")),
    ];
  }
  // j 동화: s+j → ss, sz+j → ssz, z+j → zz
  function jx(st, rest) {
    if (/sz$/.test(st)) return st.slice(0, -2) + "ssz" + rest;
    if (/[^csz]s$|^s$/.test(st) || (/s$/.test(st) && !/(sz|zs|cs)$/.test(st))) return st + "s" + rest;
    if (/z$/.test(st) && !/(sz|zs)$/.test(st)) return st + "z" + rest;
    return st + "j" + rest;
  }
  function definite(v, h) {
    if (IRR_DEF[v]) return IRR_DEF[v];
    const st = v.replace(/ik$/, "");
    h = h || harm(st);
    if (h === "b") return [st + "om", st + "od", jx(st, "a"), jx(st, "uk"), jx(st, "átok"), jx(st, "ák")];
    const r = h === "r";
    return [st + (r ? "öm" : "em"), st + (r ? "öd" : "ed"), st + "i", jx(st, "ük"), st + "itek", st + "ik"];
  }

  // 동사 + 목적어/보어 + 한국어 (현재)
  const VB = [
    ["olvas", "", "S", "egy könyvet", "책을 읽는다"], ["tanul", "", "", "magyarul", "헝가리어를 공부한다"], ["beszél", "", "", "magyarul", "헝가리어로 말한다"],
    ["vár", "", "", "a buszra", "버스를 기다린다"], ["lát", "", "", "egy madarat", "새 한 마리를 본다"], ["néz", "", "S", "tévét", "텔레비전을 본다"],
    ["kér", "", "", "egy kávét", "커피 한 잔을 달라고 한다"], ["ír", "b", "", "egy levelet", "편지를 쓴다"], ["főz", "", "S", "vacsorát", "저녁을 요리한다"],
    ["ül", "", "", "a kertben", "정원에 앉아 있다"], ["tud", "", "", "úszni", "수영할 줄 안다"], ["szeret", "", "", "táncolni", "춤추는 걸 좋아한다"],
    ["keres", "", "S", "egy lakást", "집을 구한다"], ["hallgat", "", "", "zenét", "음악을 듣는다"], ["vásárol", "", "", "a piacon", "시장에서 장을 본다"],
    ["takarít", "", "L", "otthon", "집에서 청소한다"], ["segít", "", "L", "a szomszédnak", "이웃을 돕는다"], ["fizet", "", "", "kártyával", "카드로 계산한다"],
    ["fut", "", "", "a parkban", "공원에서 달린다"], ["kap", "", "", "egy ajándékot", "선물을 받는다"], ["küld", "", "L", "egy e-mailt", "이메일을 보낸다"],
    ["ért", "", "L", "egy kicsit", "조금 알아듣는다"], ["tanít", "", "L", "angolt", "영어를 가르친다"], ["énekel", "", "", "egy dalt", "노래를 부른다"],
    ["táncol", "", "", "a buliban", "파티에서 춤춘다"], ["rajzol", "", "", "egy képet", "그림을 그린다"], ["fest", "", "L", "egy képet", "물감으로 그림을 그린다"],
    ["csinál", "", "", "házi feladatot", "숙제를 한다"], ["mos", "", "S", "kezet", "손을 씻는다"], ["hoz", "", "S", "virágot", "꽃을 가져온다"],
    ["vesz", "", "S", "kenyeret", "빵을 산다"], ["ebédel", "", "", "a menzán", "구내식당에서 점심을 먹는다"],
  ];
  const VIK = [
    ["lakik", "", "", "Budapesten", "부다페스트에 산다"], ["dolgozik", "", "S", "egy irodában", "사무실에서 일한다"], ["reggelizik", "", "S", "otthon", "집에서 아침을 먹는다"],
    ["utazik", "", "S", "Bécsbe", "빈으로 여행 간다"], ["játszik", "", "SL", "a parkban", "공원에서 논다"], ["úszik", "", "S", "a Balatonban", "발라톤 호수에서 수영한다"],
    ["öltözik", "", "S", "gyorsan", "빨리 옷을 입는다"], ["vacsorázik", "", "S", "egy étteremben", "식당에서 저녁을 먹는다"], ["találkozik", "", "S", "Annával", "안나와 만난다"],
    ["eszik", "", "", "egy almát", "사과를 먹는다"], ["iszik", "", "", "egy teát", "차를 마신다"], ["alszik", "", "", "nyolc órát", "여덟 시간 잔다"],
    ["megy", "", "", "a boltba", "가게에 간다"], ["jön", "", "", "a moziba", "영화관에 온다"],
  ];
  const conj = ([v, h, fl]) => present(v, h || undefined, fl);
  const persWrong = (forms, k) => forms.filter((_, i) => i !== k);
  const PRON = ["én", "te", "ő", "mi", "ti", "ők"];

  /* ===== lenni (van) ===== */
  {
    const V = IRR.van;
    const NOUN = [["diák", "diákok", "학생"], ["tanár", "tanárok", "선생님"], ["orvos", "orvosok", "의사"], ["mérnök", "mérnökök", "엔지니어"], ["szakács", "szakácsok", "요리사"], ["művész", "művészek", "예술가"], ["eladó", "eladók", "판매원"], ["pincér", "pincérek", "웨이터"],
      ["koreai", "koreaiak", "한국인"], ["magyar", "magyarok", "헝가리인"], ["német", "németek", "독일인"], ["francia", "franciák", "프랑스인"], ["japán", "japánok", "일본인"], ["kínai", "kínaiak", "중국인"], ["angol", "angolok", "영국인"], ["osztrák", "osztrákok", "오스트리아인"]];
    const STATE = [["fáradt", "fáradtak", "피곤하다"], ["éhes", "éhesek", "배고프다"], ["boldog", "boldogok", "행복하다"], ["beteg", "betegek", "아프다"], ["szomjas", "szomjasak", "목마르다"], ["otthon", "otthon", "집에 있다"], ["itt", "itt", "여기 있다"], ["a parkban", "a parkban", "공원에 있다"], ["Budapesten", "Budapesten", "부다페스트에 있다"]];
    const items = [];
    NOUN.forEach(([sg, pl, ko], i) => P.forEach((p, pi) => {
      if ((i + pi) % 2) return;
      const plural = p.k >= 3, nn = plural ? pl : sg;
      const r = p.k === 2 || p.k === 5 ? "–" : V[p.k];
      const ex = r === "–" ? `3인칭(${p.hu})이 '~이다'일 때는 동사를 <b>쓰지 않아요</b>: ${cap(p.hu)} ${nn}.` : `lenni: ${p.hu} → <b>${V[p.k]}</b>`;
      items.push(choice(`${cap(p.hu)} ${nn} ___.`, `${p.ko} ${josa(ko, "이다", "다")}.`, r, ["–", ...V].filter((x) => x !== r && x !== "van" || r === "–" && x === "van"), ex));
    }));
    STATE.forEach(([sg, pl, ko], i) => P.forEach((p, pi) => {
      if ((i + pi) % 2 === 1) return;
      const plural = p.k >= 3, st = plural ? pl : sg, isAdj = sg !== pl;
      const r = isAdj && (p.k === 2 || p.k === 5) ? "–" : V[p.k];
      const ex = r === "–" ? `3인칭 + 형용사(상태) → 동사 없이: ${cap(p.hu)} ${st}.` : !isAdj && (p.k === 2 || p.k === 5) ? `장소(있다)는 3인칭이라도 <b>${V[p.k]}</b>를 써요` : `lenni: ${p.hu} → <b>${V[p.k]}</b>`;
      items.push(choice(`${cap(p.hu)} ${st} ___.`, `${p.ko} ${ko}.`, r, uniq(["–", "van", "vannak", ...V]).filter((x) => x !== r), ex));
    }));
    P6.forEach((p) => {
      if (p.k === 2 || p.k === 5) return;
      items.push(write(`${cap(p.hu)} koreai ___.`, `${p.ko} 한국인이다.`, V[p.k], `lenni: ${p.hu} → <b>${V[p.k]}</b>`));
      items.push(write(`${cap(p.hu)} otthon ___.`, `${p.ko} 집에 있다.`, V[p.k], `lenni: ${p.hu} → <b>${V[p.k]}</b>`));
      items.push(write(`___ fáradt vagy${["ok", "", "", "unk", "tok"][p.k]}? (주어)`.replace("vagy?", "vagy?"), `${p.ko} 피곤해?`, p.hu, `${V[p.k]} → 주어는 <b>${p.hu}</b>`));
    });
    [["Péter", "péter"], ["Anna", "anna"], ["A tanár", "선생님"], ["Mari", "마리"]].forEach(([s], i) => {
      items.push(choice(`${s} a könyvtárban ___.`, `${s === "A tanár" ? "선생님은" : s + "는"} 도서관에 있다.`, "van", ["vannak", "–", "vagy"], "장소에 '있다' → 3인칭이라도 <b>van</b>"));
      items.push(choice(`${s} nagyon kedves ___.`, `${s === "A tanár" ? "선생님은" : s + "는"} 아주 친절하다.`, "–", ["van", "vannak", "vagy"], "3인칭 + 형용사 → 동사 <b>없음</b>"));
    });
    add("hu-van", take(items, 140));
  }

  /* ===== 현재형 (부정 활용) ===== */
  {
    const items = [];
    VB.forEach((v, i) => {
      const f = conj(v);
      P.forEach((p, pi) => {
        if ((i + pi) % 3 === 2) return;
        items.push(choice(`${cap(p.hu)} ___ ${v[3]}.`, `${p.ko} ${v[4]}.`, f[p.k], persWrong(f, p.k), `${v[0]}: ${p.hu} → <b>${f[p.k]}</b>${p.pol ? " (Ön/Önök 은 3인칭 형태)" : ""}`));
      });
      const p = P6[i % 6];
      items.push(write(`${cap(p.hu)} ___ ${v[3]}. (${v[0]})`, `${p.ko} ${v[4]}.`, f[p.k], `${v[0]}: ${p.hu} → <b>${f[p.k]}</b>`));
    });
    add("hu-present", take(items, 160));
  }

  /* ===== -ik 동사 · 불규칙 동사 ===== */
  {
    const items = [];
    VIK.forEach((v, i) => {
      const f = conj(v);
      P.forEach((p, pi) => {
        const wr = persWrong(f, p.k);
        if (p.k === 0 && /ik$/.test(v[0]) && !IRR[v[0]]) wr.unshift(f[0].replace(/(om|em|öm)$/, (m) => ({ om: "ok", em: "ek", "öm": "ök" })[m]));
        items.push(choice(`${cap(p.hu)} ___ ${v[3]}.`, `${p.ko} ${v[4]}.`, f[p.k], wr, `${v[0]}: ${p.hu} → <b>${f[p.k]}</b>${p.k === 0 && /ik$/.test(v[0]) ? " (-ik 동사 1인칭 → -om/-em/-öm)" : ""}`));
      });
      const p = P6[(i + 2) % 6];
      items.push(write(`${cap(p.hu)} ___ ${v[3]}. (${v[0]})`, `${p.ko} ${v[4]}.`, f[p.k], `${v[0]}: ${p.hu} → <b>${f[p.k]}</b>`));
    });
    add("hu-ik", take(items, 130));
  }

  /* ===== 명사 데이터 ===== */
  // [단어, 뜻, 목적격, 복수]
  const N = [
    ["könyv", "책", "könyvet", "könyvek"], ["ház", "집", "házat", "házak"], ["alma", "사과", "almát", "almák"], ["kutya", "개", "kutyát", "kutyák"],
    ["macska", "고양이", "macskát", "macskák"], ["asztal", "책상", "asztalt", "asztalok"], ["szék", "의자", "széket", "székek"], ["autó", "자동차", "autót", "autók"],
    ["táska", "가방", "táskát", "táskák"], ["toll", "펜", "tollat", "tollak"], ["ceruza", "연필", "ceruzát", "ceruzák"], ["virág", "꽃", "virágot", "virágok"],
    ["kenyér", "빵", "kenyeret", "kenyerek"], ["kávé", "커피", "kávét", "kávék"], ["tea", "차", "teát", "teák"], ["levél", "편지", "levelet", "levelek"],
    ["szoba", "방", "szobát", "szobák"], ["ablak", "창문", "ablakot", "ablakok"], ["ajtó", "문", "ajtót", "ajtók"], ["telefon", "전화기", "telefont", "telefonok"],
    ["film", "영화", "filmet", "filmek"], ["kép", "그림", "képet", "képek"], ["barát", "친구", "barátot", "barátok"], ["gyerek", "아이", "gyereket", "gyerekek"],
    ["tanár", "선생님", "tanárt", "tanárok"], ["diák", "학생", "diákot", "diákok"], ["orvos", "의사", "orvost", "orvosok"], ["lány", "여자아이", "lányt", "lányok"],
    ["fiú", "남자아이", "fiút", "fiúk"], ["óra", "시계", "órát", "órák"], ["újság", "신문", "újságot", "újságok"], ["bicikli", "자전거", "biciklit", "biciklik"],
    ["cipő", "신발", "cipőt", "cipők"], ["ing", "셔츠", "inget", "ingek"], ["szótár", "사전", "szótárt", "szótárak"], ["tojás", "달걀", "tojást", "tojások"],
    ["sajt", "치즈", "sajtot", "sajtok"], ["bor", "와인", "bort", "borok"], ["sör", "맥주", "sört", "sörök"], ["víz", "물", "vizet", "vizek"],
    ["tükör", "거울", "tükröt", "tükrök"], ["bőrönd", "여행 가방", "bőröndöt", "bőröndök"], ["gyümölcs", "과일", "gyümölcsöt", "gyümölcsök"], ["zöldség", "채소", "zöldséget", "zöldségek"],
    ["kulcs", "열쇠", "kulcsot", "kulcsok"], ["füzet", "공책", "füzetet", "füzetek"], ["térkép", "지도", "térképet", "térképek"], ["jegy", "표", "jegyet", "jegyek"],
    ["bolt", "가게", "boltot", "boltok"], ["kert", "정원", "kertet", "kertek"], ["lakás", "아파트", "lakást", "lakások"], ["madár", "새", "madarat", "madarak"],
  ].map(([hu, ko, acc, pl]) => ({ hu, ko, acc, pl }));
  const PEOPLE = ["barát", "gyerek", "tanár", "diák", "orvos", "lány", "fiú", "testvér", "nő", "férfi", "ember", "szomszéd", "vendég"], ANIMAL = ["kutya", "macska", "madár", "hal", "ló"];
  const PLACES = ["ház", "szoba", "ablak", "ajtó", "bolt", "kert", "lakás", "étterem", "iskola", "város", "utca", "park", "szálloda", "múzeum", "busz", "vonat", "autó", "bicikli", "asztal", "szék", "híd", "fa", "film"];
  const FOOD = ["alma", "kenyér", "tojás", "sajt", "gyümölcs"];
  const THING = (n) => ![...PEOPLE, ...ANIMAL, ...PLACES].includes(n.hu); // 달라고 하거나 책상에 둘 수 있는 것
  const cnt = (n) => (PEOPLE.includes(n.hu) ? "명" : ANIMAL.includes(n.hu) ? "마리" : "개");
  const accWrong = (n) => uniq([n.hu, n.hu + "t", n.hu + "at", n.hu + "et", n.hu + "ot", n.hu + "öt", len(n.hu) + "t"]).filter((x) => x !== n.acc);
  const plWrong = (n) => uniq([n.hu + "k", n.hu + "ok", n.hu + "ek", n.hu + "ak", n.hu + "ök", len(n.hu) + "k"]).filter((x) => x !== n.pl);

  /* ===== 목적격 -t ===== */
  {
    const items = [];
    const FR = [["Kérek egy ___.", "~ 하나 주세요."], ["Látok egy ___.", "~이 보인다."], ["Veszek egy ___.", "~을 하나 산다."], ["Keresek egy ___.", "~을 찾고 있다."], ["Van egy ___?", ""]];
    N.forEach((n, i) => {
      const fi = !THING(n) ? 1 : i % 4, [q] = FR[fi]; // 사람·동물·장소는 "보인다"로
      const kk = { 0: `${n.ko} 하나 주세요.`, 1: `${josa(n.ko, "이", "가")} 보인다.`, 2: `${josa(n.ko, "을", "를")} 하나 산다.`, 3: `${josa(n.ko, "을", "를")} 찾고 있다.` }[fi];
      items.push(choice(q, kk, n.acc, accWrong(n), `목적어 → <b>-t</b>: ${n.hu} → <b>${n.acc}</b>${/[ae]$/.test(n.hu) ? " (a/e로 끝나면 á/é로 길어져요)" : n.acc.length > n.hu.length + 1 ? " (연결 모음이 들어가요)" : ""}`));
      items.push(choice(`Szeretem a ___.`.replace("a ___", /^[aáeéiíoóöőuúüű]/.test(n.hu) ? "az ___" : "a ___"), `나는 그 ${josa(n.ko, "을", "를")} 좋아한다.`, n.acc, accWrong(n), `${n.hu} → <b>${n.acc}</b>`));
      if (i % 2 === 0 && THING(n)) items.push(write(`Kérem ${/^[aáeéiíoóöőuúüű]/.test(n.hu) ? "az" : "a"} ___! (${n.hu})`, `그 ${josa(n.ko, "을", "를")} 주세요!`, n.acc, `${n.hu} → <b>${n.acc}</b>`));
    });
    // 이 문장에 목적격이 필요한가?
    [["Ez egy ___.", "이건 ~이다.", 0], ["Hol van a ___?", "~은 어디 있어?", 0], ["Nem látom a ___.", "~이 안 보인다.", 1], ["Itt van egy ___.", "여기 ~이 있다.", 0], ["Megeszem a ___.", "~을 먹어 치운다.", 1]].forEach(([q, k, acc], fi) => {
      (fi === 4 ? N.filter((n) => FOOD.includes(n.hu)) : N.filter((_, i) => i % 5 === fi)).slice(0, 4).forEach((n) => {
        const r = acc ? n.acc : n.hu;
        const art = /^[aáeéiíoóöőuúüű]/.test(n.hu) ? "az" : "a";
        items.push(choice(q.replace("a ___", art + " ___"), k.replace("~은", josa(n.ko, "은", "는")).replace("~이", josa(n.ko, "이", "가")).replace("~을", josa(n.ko, "을", "를")).replace("~", n.ko), r, [acc ? n.hu : n.acc, ...accWrong(n)], acc ? `목적어 → <b>${n.acc}</b>` : `주어·보어는 <b>-t 없이</b>: ${n.hu}`));
      });
    });
    add("hu-acc", take(items, 150));
  }

  /* ===== 복수 -k ===== */
  {
    const items = [];
    N.forEach((n, i) => {
      const art = /^[aáeéiíoóöőuúüű]/.test(n.hu) ? "Az" : "A";
      items.push(choice(`Ezek ___.`, `${PEOPLE.includes(n.hu) ? "이 사람들은" : "이것들은"} ${n.ko}들이다.`, n.pl, plWrong(n), `복수 → <b>-k</b>: ${n.hu} → <b>${n.pl}</b>`));
      items.push(choice(`Hol vannak ${art.toLowerCase()} ___?`, `${n.ko}들은 어디 있어?`, n.pl, plWrong(n), `${n.hu} → <b>${n.pl}</b> (주어가 복수 → 동사도 vannak)`));
      if (i % 2) items.push(write(`${art} ___ ${THING(n) ? "az asztalon" : "itt"} vannak. (${n.hu})`, `${n.ko}들은 ${THING(n) ? "책상 위에" : "여기"} 있다.`, n.pl, `${n.hu} → <b>${n.pl}</b>`));
    });
    // 술어 형용사도 복수
    const ADJ = [["nagy", "nagyok", "크다"], ["kicsi", "kicsik", "작다"], ["szép", "szépek", "예쁘다"], ["új", "újak", "새것이다"], ["régi", "régiek", "오래됐다"], ["drága", "drágák", "비싸다"], ["olcsó", "olcsók", "싸다"], ["piros", "pirosak", "빨갛다"],
      ["fehér", "fehérek", "하얗다"], ["fekete", "feketék", "까맣다"], ["jó", "jók", "좋다"], ["rossz", "rosszak", "나쁘다"], ["magas", "magasak", "키가 크다"], ["fiatal", "fiatalok", "젊다"], ["okos", "okosak", "똑똑하다"], ["kedves", "kedvesek", "친절하다"],
      ["fáradt", "fáradtak", "피곤하다"], ["éhes", "éhesek", "배고프다"], ["meleg", "melegek", "따뜻하다"], ["hideg", "hidegek", "차갑다"], ["finom", "finomak", "맛있다"], ["érdekes", "érdekesek", "재미있다"], ["gyors", "gyorsak", "빠르다"], ["tiszta", "tiszták", "깨끗하다"]];
    const ATT = { "크다": "큰", "작다": "작은", "예쁘다": "예쁜", "새것이다": "새", "오래됐다": "오래된", "비싸다": "비싼", "싸다": "싼", "빨갛다": "빨간", "하얗다": "하얀", "까맣다": "까만", "좋다": "좋은", "나쁘다": "나쁜", "키가 크다": "키가 큰", "젊다": "젊은", "똑똑하다": "똑똑한", "친절하다": "친절한", "피곤하다": "피곤한", "배고프다": "배고픈", "따뜻하다": "따뜻한", "차갑다": "차가운", "맛있다": "맛있는", "재미있다": "재미있는", "빠르다": "빠른", "깨끗하다": "깨끗한" };
    ADJ.forEach(([sg, pl, ko], i) => {
      const fit = /^(magas|fiatal|okos|kedves|fáradt)$/.test(sg) ? (x) => PEOPLE.includes(x.hu) : sg === "éhes" ? (x) => PEOPLE.includes(x.hu) || ANIMAL.includes(x.hu) : /^(finom|meleg|hideg)$/.test(sg) ? (x) => FOOD.includes(x.hu) : sg === "gyors" ? (x) => ["busz", "vonat", "autó", "bicikli"].includes(x.hu) : sg === "érdekes" ? (x) => ["könyv", "film", "múzeum", "város", "újság", "levél"].includes(x.hu) : (x) => THING(x) && !FOOD.includes(x.hu);
      const NF = N.filter(fit), n = NF[(i * 3) % NF.length], art = /^[aáeéiíoóöőuúüű]/.test(n.hu) ? "Az" : "A";
      items.push(choice(`${art} ${n.pl} ___.`, `${n.ko}들이 ${ko}.`, pl, uniq([sg, sg + "k", sg + "ek", sg + "ak", sg + "ok"]).filter((x) => x !== pl), `주어가 복수면 술어 형용사도 복수: <b>${pl}</b>`));
      items.push(choice(`Ezek ___ ${n.pl}.`, `${PEOPLE.includes(n.hu) ? "이들은" : "이것들은"} ${ATT[ko]} ${n.ko}들이다.`, sg, [pl, sg + "ek", sg + "ak"].filter((x) => x !== sg), `명사 <b>앞</b> 형용사는 바뀌지 않아요: <b>${sg}</b> ${n.pl}`));
    });
    add("hu-plural", take(items, 150));
  }

  /* ===== 장소: 어디에? (hol?) ===== */
  // [단어, 뜻, 유형] 유형 b: -ban/-ben (안), o: -n/-on/-en/-ön (위·도시·특정 장소)
  const PLACE = [
    ["iskola", "학교", "b"], ["bolt", "가게", "b"], ["könyvtár", "도서관", "b"], ["múzeum", "박물관", "b"], ["kórház", "병원", "b"], ["étterem", "식당", "b"],
    ["kávézó", "카페", "b"], ["szálloda", "호텔", "b"], ["park", "공원", "b"], ["mozi", "영화관", "b"], ["bank", "은행", "b"], ["konyha", "부엌", "b"],
    ["fürdőszoba", "욕실", "b"], ["kert", "정원", "b"], ["iroda", "사무실", "b"], ["színház", "극장", "b"], ["uszoda", "수영장", "b"], ["templom", "교회", "b"],
    ["egyetem", "대학교", "o"], ["posta", "우체국", "o"], ["pályaudvar", "기차역", "o"], ["állomás", "역", "o"], ["piac", "시장", "o"], ["repülőtér", "공항", "o"],
    ["strand", "야외 수영장", "o"], ["koncert", "콘서트", "o"], ["utca", "거리", "o"], ["emelet", "위층", "o"], ["munkahely", "직장", "o"],
  ].map(([hu, ko, t]) => ({ hu, ko, t }));
  const CITY = [
    ["Budapest", "부다페스트", "o"], ["Szeged", "세게드", "o"], ["Magyarország", "헝가리", "o"], ["Korea", "한국", "b"], ["Szöul", "서울", "b"], ["Bécs", "빈", "b"],
    ["Párizs", "파리", "b"], ["Debrecen", "데브레첸", "b"], ["Németország", "독일", "b"], ["Japán", "일본", "b"], ["Kína", "중국", "b"], ["Anglia", "영국", "b"],
  ].map(([hu, ko, t]) => ({ hu, ko, t }));
  const hol = (p) => (p.t === "o" ? on(p.hu) : ban(p.hu));
  const hova = (p) => (p.t === "o" ? ra(p.hu) : ba(p.hu));
  const honnan = (p) => (p.t === "o" ? rol(p.hu) : bol(p.hu));
  const caseSet = (p) => uniq([ban(p.hu), on(p.hu), ba(p.hu), ra(p.hu), bol(p.hu), rol(p.hu), nal(p.hu)]);
  const art = (w) => (/^[aáeéiíoóöőuúüű]/i.test(w) ? "az" : "a");

  {
    const items = [];
    const LAK = present("lakik"), DOLG = present("dolgozik", "", "S"), V = IRR.van;
    PLACE.forEach((p, i) => {
      const r = hol(p), pr = P6[i % 6];
      const fr = [[`${cap(pr.hu)} ${art(p.hu)} ___ ${V[pr.k]}.`, `${pr.ko} ${p.ko}에 있다.`], [`${cap(pr.hu)} ${art(p.hu)} ___ ${DOLG[pr.k]}.`, `${pr.ko} ${p.ko}에서 일한다.`], [`Mit csinálsz ${art(p.hu)} ___?`, `${p.ko}에서 뭐 해?`]][i % 3];
      items.push(choice(fr[0], fr[1], r, caseSet(p).filter((x) => x !== r), p.t === "o" ? `${p.hu}는 <b>-n/-on/-en/-ön</b>을 쓰는 장소예요 → <b>${r}</b>` : `안에 → <b>-ban/-ben</b> (모음조화) → <b>${r}</b>`));
      items.push(choice(`Hol van ${art(p.hu)} ${p.hu === "emelet" ? "harmadik emelet" : p.hu}? – ${cap(art(p.hu))} ___ vagyok.`.replace(/Hol van .*? – /, `Hol vagy? – `), `어디야? – ${p.ko}에 있어.`, r, caseSet(p).filter((x) => x !== r), `hol?(어디에) → <b>${r}</b>`));
      if (i % 2 === 0) items.push(write(`Várlak ${art(p.hu)} ___. (${p.hu})`, `${p.ko}에서 기다릴게.`, r, `<b>${r}</b>`));
    });
    CITY.forEach((c, i) => {
      const r = hol(c);
      P6.forEach((pr, pi) => {
        if ((i + pi) % 2) return;
        items.push(choice(`${cap(pr.hu)} ___ ${LAK[pr.k]}.`, `${pr.ko} ${c.ko}에 산다.`, r, caseSet(c).filter((x) => x !== r), c.t === "o" ? `헝가리 도시 대부분과 Magyarország → <b>-n/-on/-en</b>: <b>${r}</b>` : `외국 나라·도시 → <b>-ban/-ben</b>: <b>${r}</b>`));
      });
      items.push(write(`${cap(c.hu === "Magyarország" ? "Mi" : "Én")} ___ ${c.hu === "Magyarország" ? "lakunk" : "lakom"}. (${c.hu})`, `${c.hu === "Magyarország" ? "우리는" : "나는"} ${c.ko}에 산다.`, r, `<b>${r}</b>`));
    });
    // -nál/-nél (~ 옆에, ~ 집에)
    [["ablak", "창문 옆에 앉아 있다", "ülök"], ["ajtó", "문 옆에서 기다린다", "várok"], ["pénztár", "계산대에서 계산한다", "fizetek"], ["orvos", "병원(의사한테)에 있다", "vagyok"], ["fodrász", "미용실에 있다", "vagyok"], ["Anna", "안나네 집에 있다", "vagyok"], ["Péter", "페테르네 집에서 잔다", "alszom"], ["bejárat", "입구에서 기다린다", "várok"]].forEach(([w, ko, vb]) => {
      const r = nal(w), name = /^[A-Z]/.test(w);
      items.push(choice(`${name ? "" : cap(art(w)) + " "}___ ${vb}.`.replace(/^___/, "___"), `나는 ${ko}.`, r, uniq([ban(w), on(w), r, hoz(w), ra(w)]).filter((x) => x !== r), `~ 옆에 / ~의 집에 → <b>-nál/-nél</b>: <b>${r}</b>`));
    });
    add("hu-hol", take(items, 150));
  }

  /* ===== 방향: 어디로? 어디에서? ===== */
  {
    const items = [];
    const MEGY = IRR.megy, JON = IRR["jön"];
    [...PLACE, ...CITY].forEach((p, i) => {
      const a = /^[A-Z]/.test(p.hu) ? "" : art(p.hu) + " ";
      const pr = P6[i % 6], pr2 = P6[(i + 3) % 6];
      const to = hova(p), from = honnan(p);
      items.push(choice(`${cap(pr.hu)} ${a}___ ${MEGY[pr.k]}.`, `${pr.ko} ${p.ko}에 간다.`, to, caseSet(p).filter((x) => x !== to), `hova?(어디로) → ${p.t === "o" ? "<b>-ra/-re</b>" : "<b>-ba/-be</b>"}: <b>${to}</b>`));
      items.push(choice(`${cap(pr2.hu)} ${a}___ ${JON[pr2.k]}.`, `${pr2.ko} ${p.ko}에서 온다.`, from, caseSet(p).filter((x) => x !== from), `honnan?(어디에서) → ${p.t === "o" ? "<b>-ról/-ről</b>" : "<b>-ból/-ből</b>"}: <b>${from}</b>`));
      if (i % 3 === 0) items.push(write(`Holnap ${a}___ megyek. (${p.hu}, 어디로)`, `내일 ${p.ko}에 간다.`, to, `<b>${to}</b>`));
      if (i % 3 === 1) items.push(write(`${a ? cap(a) : ""}___ jövök. (${p.hu}, 어디에서)`.replace(/^___/, "___"), `${p.ko}에서 오는 길이야.`, from, `<b>${from}</b>`));
    });
    // 사람한테 / 사람한테서
    [["orvos", "의사"], ["fodrász", "미용사"], ["tanár", "선생님"], ["Anna", "안나"], ["Péter", "페테르"], ["nagymama", "할머니"]].forEach(([w, ko]) => {
      const a = /^[A-Z]/.test(w) ? "" : art(w) + " ";
      items.push(choice(`${cap(a)}___ megyek.`.replace(/^___/, "___"), `${ko}한테 간다.`, hoz(w), uniq([hoz(w), nal(w), tol(w), ba(w), ra(w)]).filter((x) => x !== hoz(w)), `사람에게(로) → <b>-hoz/-hez/-höz</b>: <b>${hoz(w)}</b>`));
      items.push(choice(`${cap(a)}___ jövök.`.replace(/^___/, "___"), `${ko}한테서 오는 길이야.`, tol(w), uniq([tol(w), nal(w), hoz(w), bol(w), rol(w)]).filter((x) => x !== tol(w)), `사람에게서 → <b>-tól/-től</b>: <b>${tol(w)}</b>`));
    });
    add("hu-hova", take(items, 150));
  }

  /* ===== 숫자 ===== */
  const ONES = ["", "egy", "kettő", "három", "négy", "öt", "hat", "hét", "nyolc", "kilenc"];
  const TENS = ["", "tíz", "húsz", "harminc", "negyven", "ötven", "hatvan", "hetven", "nyolcvan", "kilencven"];
  const TPRE = ["", "tizen", "huszon", "harminc", "negyven", "ötven", "hatvan", "hetven", "nyolcvan", "kilencven"];
  function num(n) {
    if (n === 100) return "száz";
    const t = Math.floor(n / 10), o = n % 10;
    if (!o) return TENS[t];
    return (t ? TPRE[t] : "") + ONES[o];
  }
  {
    const items = [];
    const ns = uniq([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 25, 28, 30, 33, 37, 40, 44, 46, 50, 52, 59, 60, 61, 68, 70, 75, 77, 80, 83, 88, 90, 92, 99, 100]);
    ns.forEach((n, i) => {
      const r = num(n);
      const wr = uniq([n < 99 && !(n % 10) ? num(n + 1) : n === 100 ? "egyszáz" : null, n > 10 && n < 20 ? "tíz" + ONES[n % 10] : n > 20 && n < 30 ? "húsz" + ONES[n % 10] : null, num(Math.min(100, n + 10)), num(Math.max(1, n - 1)), n % 10 ? (TENS[Math.floor(n / 10)] || "") + ONES[n % 10] : null].filter(Boolean)).filter((x) => x !== r);
      items.push(choice(`${n} = ___`, `숫자 ${n}`, r, wr, `${n > 10 && n < 30 && n % 10 ? "11~19는 <b>tizen-</b>, 21~29는 <b>huszon-</b> + 일의 자리" : "10 단위 + 일의 자리를 붙여 한 단어로"}: <b>${r}</b>`));
      if (i % 2) items.push(write(`${n} = ___ (헝가리어로)`, `숫자 ${n}`, r, `<b>${r}</b>`));
    });
    // 수사 뒤에는 단수!
    N.forEach((n, i) => {
      const k = [2, 3, 4, 5, 6, 10, 20][i % 7], w = k === 2 ? "két" : num(k);
      items.push(choice(`Itt van ${w} ___.`, `여기 ${n.ko} ${k}${cnt(n)}${cnt(n) === "개" || cnt(n) === "마리" ? "가" : "이"} 있다.`, n.hu, [n.pl, n.acc, n.hu + "k"].filter((x) => x !== n.hu), `숫자 뒤의 명사는 <b>단수</b>: ${w} <b>${n.hu}</b> (${n.pl} ✗)`));
      if (i % 3 === 0 && !["víz", "kávé", "tea", "bor", "sör", "tej", "pénz"].includes(n.hu)) items.push(choice(`Hány ___ van itt?`, `여기 ${n.ko} 몇 ${cnt(n)} 있어?`, n.hu, [n.pl, n.acc].filter((x) => x !== n.hu), `hány(몇) 뒤에도 <b>단수</b>: hány <b>${n.hu}</b>`));
    });
    // két vs kettő
    [["Kérek ___ kávét.", "커피 두 잔 주세요.", "két"], ["– Hány alma van? – ___.", "사과 몇 개 있어? – 두 개.", "kettő"], ["___ jegyet kérek.", "표 두 장 주세요.", "Két"], ["Egy, ___, három!", "하나, 둘, 셋!", "kettő"], ["___ testvérem van.", "나는 형제가 둘 있다.", "Két"], ["A szoba száma ___.", "방 번호는 2번이다.", "kettő"]].forEach(([q, ko, r]) => {
      items.push(choice(q, ko, r, r === r.toLowerCase() ? (r === "két" ? ["kettő", "ketten", "kettes"] : ["két", "ketten", "kettes"]) : r === "Két" ? ["Kettő", "Ketten", "Kettes"] : ["Kettő"], r.toLowerCase() === "két" ? "명사 <b>앞</b>에서는 <b>két</b>" : "혼자 쓸 때는 <b>kettő</b>"));
    });
    add("hu-szamok", take(items, 140));
  }

  /* ===== 부정·의문 ===== */
  {
    const items = [];
    const V = IRR.van;
    // nem / nincs / nincsenek
    const LOC = ["otthon", "itt", "az irodában", "a parkban", "a boltban", "Budapesten", "az iskolában", "a konyhában"];
    const LOCK = ["집에", "여기에", "사무실에", "공원에", "가게에", "부다페스트에", "학교에", "부엌에"];
    const SUBJ3 = [["Péter", "페테르는", 0], ["Anna", "안나는", 0], ["A tanár", "선생님은", 0], ["A kulcs", "열쇠는", 0], ["A gyerekek", "아이들은", 1], ["A barátaim", "내 친구들은", 1], ["Ők", "그들은", 1], ["Ő", "그는", 0]];
    SUBJ3.forEach(([s, ko, pl], i) => LOC.forEach((l, li) => {
      if ((i + li) % 3) return;
      const r = pl ? "nincsenek" : "nincs";
      items.push(choice(`${s} ___ ${l}.`, `${ko} ${LOCK[li]} 없다.`, r, ["nem", "nem van", pl ? "nincs" : "nincsenek"], `3인칭 '~에 없다' → nem van ✗ → <b>${r}</b>`));
    }));
    P6.forEach((p) => {
      if (p.k === 2 || p.k === 5) return;
      LOC.slice(0, 4).forEach((l, li) => items.push(choice(`${cap(p.hu)} ___ ${l}.`, `${p.ko} ${LOCK[li]} 없다.`, `nem ${V[p.k]}`, ["nincs", "nincsenek", `${V[p.k]} nem`], `1·2인칭은 <b>nem + ${V[p.k]}</b> (nincs는 3인칭만)`)));
    });
    [["orvos", "의사가"], ["magyar", "헝가리인이"], ["tanár", "선생님이"], ["fáradt", "피곤하지"], ["éhes", "배고프지"], ["diák", "학생이"]].forEach(([w, ko]) => {
      items.push(choice(`Péter ___ ${w}.`, `페테르는 ${ko} 않다.`.replace("가 않다", "가 아니다").replace("이 않다", "이 아니다"), "nem", ["nincs", "nincsenek", "nem van"], `'~이 아니다'(3인칭 + 명사·형용사) → <b>nem</b> (동사 없음)`));
    });
    [["Nincs", "pénzem", "돈이 없어."], ["Nincs", "időm", "시간이 없어."], ["Nincs", "kenyér", "빵이 없다."], ["Nincs", "baj", "괜찮아(문제없어)."], ["Nincsenek", "itt a gyerekek", "아이들이 여기 없다."]].forEach(([r, rest, ko]) => {
      items.push(choice(`___ ${rest}.`, ko, r, ["Nem", "Nem van", r === "Nincs" ? "Nincsenek" : "Nincs"], `'없다' → <b>${r}</b>`));
    });
    // 동사 부정: nem 은 동사 바로 앞
    const NEG = (k) => (/줄 안다$/.test(k) ? k.replace(/안다$/, "모른다") : /[^가-힣]?산다$/.test(k) ? k.replace(/산다$/, "살지 않는다") : /만든다$/.test(k) ? k.replace(/만든다$/, "만들지 않는다") : /는다$/.test(k) ? k.replace(/는다$/, "지 않는다") : k.replace(/([가-힣])다$/, (m, c) => ((c.charCodeAt(0) - 44032) % 28 === 4 ? String.fromCharCode(c.charCodeAt(0) - 4) : c) + "지 않는다"));
    VB.slice(0, 18).forEach((v, i) => {
      const f = conj(v), p = P6[i % 6];
      items.push(choice(`${cap(p.hu)} ___ ${v[3]}.`, `${p.ko} ${NEG(v[4])}.`, `nem ${f[p.k]}`, [`${f[p.k]} nem`, `nincs ${f[p.k]}`, `ne ${f[p.k]}`], "부정 → <b>nem</b>을 동사 <b>바로 앞</b>에"));
    });
    // 의문사
    const QW = [
      ["Hol", "어디에", [["laksz? – Budapesten.", "어디 살아? – 부다페스트에."], ["van a posta? – Ott.", "우체국 어디 있어요? – 저기요."], ["dolgozol? – Egy bankban.", "어디서 일해? – 은행에서."], ["vagy? – Otthon.", "어디야? – 집이야."]]],
      ["Hova", "어디로", [["mész? – A boltba.", "어디 가? – 가게에."], ["utazol nyáron? – Olaszországba.", "여름에 어디로 여행 가? – 이탈리아로."], ["megyünk ma este? – Moziba.", "오늘 저녁에 어디 가? – 영화관에."]]],
      ["Honnan", "어디에서", [["jössz? – Koreából.", "어디서 왔어? – 한국에서."], ["jön a busz? – A pályaudvarról.", "버스는 어디서 와요? – 기차역에서요."], ["tudod? – Az újságból.", "어디서 알았어? – 신문에서."]]],
      ["Mi", "무엇", [["ez? – Egy könyv.", "이게 뭐야? – 책이야."], ["a neved? – Mina.", "이름이 뭐야? – 미나."], ["az? – Egy múzeum.", "저게 뭐예요? – 박물관이에요."]]],
      ["Ki", "누구", [["ez? – A tanárom.", "이 사람 누구야? – 우리 선생님."], ["az a lány? – Anna.", "저 여자애 누구야? – 안나."], ["jön ma? – Péter.", "오늘 누가 와? – 페테르."]]],
      ["Mikor", "언제", [["jössz? – Holnap.", "언제 와? – 내일."], ["kezdődik a film? – Nyolckor.", "영화 언제 시작해? – 8시에."], ["van a koncert? – Szombaton.", "콘서트 언제야? – 토요일에."]]],
      ["Hány", "몇", [["éves vagy? – Huszonöt.", "몇 살이야? – 스물다섯."], ["alma van? – Három.", "사과 몇 개 있어? – 세 개."], ["óra van? – Kettő.", "몇 시야? – 2시."]]],
      ["Mennyibe", "얼마", [["kerül? – Ezer forint.", "얼마예요? – 1000포린트요."], ["kerül a jegy? – Négyszázötven forint.", "표 얼마예요? – 450포린트요."]]],
      ["Hogy", "어떻게", [["vagy? – Jól, köszönöm.", "어떻게 지내? – 잘 지내, 고마워."], ["mondják magyarul? – Köszönöm.", "헝가리어로 어떻게 말해? – Köszönöm."]]],
      ["Miért", "왜", [["tanulsz magyarul? – Mert szeretem.", "왜 헝가리어 배워? – 좋아서."], ["vagy fáradt? – Mert sokat dolgozom.", "왜 피곤해? – 일을 많이 해서."]]],
      ["Mit", "무엇을", [["csinálsz? – Olvasok.", "뭐 해? – 책 읽어."], ["kérsz? – Egy teát.", "뭐 줄까? – 차 한 잔."], ["eszel? – Gulyást.", "뭐 먹어? – 굴라시."]]],
      ["Kivel", "누구와", [["mész? – Annával.", "누구랑 가? – 안나랑."]]],
      ["Milyen", "어떤", [["az idő? – Szép.", "날씨 어때? – 좋아."], ["a lakás? – Kicsi, de szép.", "집은 어때? – 작지만 예뻐."]]],
    ];
    const ALLQ = QW.map((x) => x[0]);
    QW.forEach(([w, ko, list]) => list.forEach(([rest, k]) => {
      items.push(choice(`___ ${rest}`, k, w, others(ALLQ, w, 3), `${ko} → <b>${w}</b>`));
      items.push(write(`___ ${rest}`, k, w, `<b>${w}</b>`));
    }));
    add("hu-kerdes", take(items, 150));
  }

  /* ===== 정동사 활용 (látok / látom) ===== */
  {
    const items = [];
    // [동사, 모음조화, 표시, 정목적어, 부정목적어, 뜻(정), 뜻(부정)]
    const DV = [
      ["olvas", "", "S", "a könyvet", "egy könyvet", "그 책을 읽는다", "책을 읽는다"], ["lát", "", "", "a hegyet", "egy hegyet", "그 산을 본다", "산 하나를 본다"],
      ["néz", "", "S", "a filmet", "egy filmet", "그 영화를 본다", "영화 한 편을 본다"], ["kér", "", "", "a számlát", "egy kávét", "계산서를 달라고 한다", "커피 한 잔을 달라고 한다"],
      ["ír", "b", "", "a levelet", "egy levelet", "그 편지를 쓴다", "편지를 쓴다"], ["szeret", "", "", "Annát", "a csokoládét".replace("a csokoládét", "csokoládét"), "안나를 사랑한다", "초콜릿을 좋아한다"],
      ["keres", "", "S", "a kulcsot", "egy lakást", "그 열쇠를 찾는다", "집을 구한다"], ["hallgat", "", "", "ezt a dalt", "zenét", "이 노래를 듣는다", "음악을 듣는다"],
      ["vesz", "", "S", "ezt a táskát", "egy táskát", "이 가방을 산다", "가방을 하나 산다"], ["csinál", "", "", "a házi feladatot", "valamit", "그 숙제를 한다", "뭔가를 한다"],
      ["tud", "", "", "a választ", "egy jó éttermet", "답을 안다", "좋은 식당을 하나 안다"], ["vár", "", "", "Pétert", "valakit", "페테르를 기다린다", "누군가를 기다린다"],
      ["hoz", "", "S", "a bort", "egy üveg bort", "그 와인을 가져온다", "와인 한 병을 가져온다"], ["küld", "", "L", "a képeket", "egy képet", "그 사진들을 보낸다", "사진 한 장을 보낸다"],
      ["fest", "", "L", "a kerítést", "egy képet", "그 울타리를 칠한다", "그림을 그린다"], ["tanít", "", "L", "a gyerekeket", "angolt", "그 아이들을 가르친다", "영어를 가르친다"],
      ["fizet", "", "", "a vacsorát", "ötezer forintot", "저녁값을 낸다", "5천 포린트를 낸다"], ["mos", "", "S", "az autót", "kezet", "그 차를 세차한다", "손을 씻는다"],
      ["főz", "", "S", "a levest", "levest", "그 수프를 끓인다", "수프를 끓인다"], ["eszik", "", "", "a tortát", "egy almát", "그 케이크를 먹는다", "사과 하나를 먹는다"],
      ["iszik", "", "", "a kávét", "egy kávét", "그 커피를 마신다", "커피 한 잔을 마신다"], ["ért", "", "L", "a kérdést", "mindent".replace("mindent", "egy kicsit"), "그 질문을 이해한다", "조금 알아듣는다"],
    ];
    DV.forEach(([v, h, fl, dobj, iobj, kd, ki], i) => {
      const ind = present(v, h || undefined, fl), def = definite(v, h || undefined);
      P6.forEach((p, pi) => {
        if ((i + pi) % 2 === 0) items.push(choice(`${cap(p.hu)} ___ ${dobj}.`, `${p.ko} ${kd}.`, def[p.k], [ind[p.k], ...persWrong(def, p.k)], `정해진 목적어(a/az ~, 고유명사, ez/az ~) → <b>정활용</b>: <b>${def[p.k]}</b>`));
        else items.push(choice(`${cap(p.hu)} ___ ${iobj}.`, `${p.ko} ${ki}.`, ind[p.k], [def[p.k], ...persWrong(ind, p.k)], `정해지지 않은 목적어(egy ~, 관사 없음) → <b>부정활용</b>: <b>${ind[p.k]}</b>`));
      });
      const p = P6[i % 6];
      items.push(write(`${cap(p.hu)} ___ ${dobj}. (${v})`, `${p.ko} ${kd}.`, def[p.k], `정활용: <b>${def[p.k]}</b>`));
    });
    // -lak/-lek: 나 → 너
    [["lát", "látlak", "látok", "너를 본다"], ["szeret", "szeretlek", "szeretem", "너를 사랑해"], ["vár", "várlak", "várom", "너를 기다릴게"], ["hív", "hívlak", "hívom", "너한테 전화할게"], ["kér", "kérlek", "kérem", "너에게 부탁해"], ["ért", "értelek", "értem", "네 말 이해해"], ["keres", "kereslek", "keresem", "너를 찾고 있어"], ["hall", "hallak", "hallom", "네 말 들려"]].forEach(([v, r, w, ko]) => {
      items.push(choice(`(Én) ___ (téged).`, `(나는) ${ko}.`, r, [w, r.replace(/l(ak|ek)$/, "ok"), v + "lek" === r ? v + "lak" : v + "lek"].filter((x) => x !== r), `'나 → 너' 는 특별 어미 <b>-lak/-lek</b>: <b>${r}</b>`));
    });
    add("hu-definite", take(items, 150));
  }

  return { pool, add, choice, write, take, cap, shuffle, others, josa, uniq, harm, H, len, endsV, ban, ba, bol, on, ra, rol, nal, hoz, tol, nak, val, P, P6, PRON, present, definite, IRR, VB, VIK, N, PLACE, CITY, hol, hova, honnan, num, art };
})();
