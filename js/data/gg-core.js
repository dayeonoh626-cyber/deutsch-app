/* 문법 문제 은행 생성기 — 공통 데이터와 도우미
   레슨마다 규칙(동사 변화, 명사의 성, 격 어미…)으로 문제를 100개 이상 만들어서 GG.pool[레슨 id] 에 넣어요.
   연습할 때는 이 문제 은행 + 레슨에 직접 쓴 문제 중에서 랜덤으로 뽑아요.
   문제 형식은 레슨 문제와 같아요: {t:"c", q, ko, o:[보기], a:정답번호, e:해설} / {t:"w", q, ko, a:[정답들], e} */
window.GG = (function () {
  const pool = {};
  /* 해석 다듬기: 와(과) 같은 표기 정리, "이것은 탁자이다" → "탁자다", 너·너희에게는 반말로 */
  const bat = (c) => { const x = c.charCodeAt(0) - 0xac00; return x >= 0 && x < 11172 && x % 28 > 0; };
  const JO = { "와(과)": ["과", "와"], "과(와)": ["과", "와"], "을(를)": ["을", "를"], "를(을)": ["을", "를"], "은(는)": ["은", "는"], "는(은)": ["은", "는"], "이(가)": ["이", "가"], "가(이)": ["이", "가"] };
  function tidy(ko) {
    if (!ko) return ko;
    let t = String(ko).replace(/([가-힣])(와\(과\)|과\(와\)|[을를은는이가]\([을를은는이가]\))/g, (m, c, j) => (JO[j] ? c + JO[j][bat(c) ? 0 : 1] : m));
    t = t.replace(/^(이것은 .*?)([가-힣])이다\.$/, (m, a, c) => a + c + (bat(c) ? "이다." : "다."));
    if (/^(너|너희)(\([남여]\))?는 [^—?]*요\.( \(.*\))?$/.test(t)) t = t.replace(/이에요\./, "이야.").replace(/예요\./, "야.").replace(/요\./, ".");
    return t;
  }
  const add = (id, items) => { (pool[id] = pool[id] || []).push(...items.map((x) => (x.ko ? Object.assign(x, { ko: tidy(x.ko) }) : x))); };

  /* 섞기 (문제 만들 때는 고정 시드로 매번 같은 문제 은행이 되게) */
  let seed = 12345;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const uniq = (a) => [...new Set(a)];

  /* 보기 문제: 정답 + 오답들 → 섞인 보기와 정답 위치 */
  function choice(q, ko, right, wrongs, e) {
    const opts = shuffle(uniq([right, ...wrongs.filter((w) => w !== right)]).slice(0, 4));
    if (!opts.includes(right)) opts[0] = right;
    return { t: "c", q, ko, o: opts, a: opts.indexOf(right), e };
  }
  const write = (q, ko, answers, e) => ({ t: "w", q, ko, a: Array.isArray(answers) ? answers : [answers], e });
  /* 같은 q 는 하나만 */
  function dedupe(items) {
    const seen = new Set();
    return items.filter((x) => { const k = x.q + "|" + (x.ko || "") + "|" + x.t; if (seen.has(k)) return false; seen.add(k); return true; });
  }
  /* n개 이하로 고르게 뽑기 */
  const take = (items, n) => shuffle(dedupe(items)).slice(0, n);

  /* 한국어 조사: 받침 있으면 a, 없으면 b */
  function josa(word, a, b) {
    const c = word.charCodeAt(word.length - 1);
    if (c < 0xac00 || c > 0xd7a3) return word + b;
    return word + ((c - 0xac00) % 28 ? a : b);
  }

  /* 인칭 */
  const P = [
    { de: "ich", ko: "나는", k: 0 }, { de: "du", ko: "너는", k: 1 }, { de: "er", ko: "그는", k: 2 }, { de: "Lena", ko: "레나는", k: 2 },
    { de: "wir", ko: "우리는", k: 3 }, { de: "ihr", ko: "너희는", k: 4 }, { de: "die Kinder", ko: "아이들은", k: 5, pl: true }, { de: "Sie", ko: "당신은", k: 5 },
  ];
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- 동사 ----------
     inf, ko(해라체), 불규칙 현재 du/er, 과거 어간, 과거분사, 조동사(h/s) */
  const V = {};
  function verb(inf, o) { V[inf] = Object.assign({ inf }, o); }
  [
    ["machen", { pc: "gemacht" }], ["wohnen", { pc: "gewohnt" }], ["lernen", { pc: "gelernt" }], ["spielen", { pc: "gespielt" }],
    ["kaufen", { pc: "gekauft" }], ["kochen", { pc: "gekocht" }], ["hören", { pc: "gehört" }], ["tanzen", { pc: "getanzt" }],
    ["arbeiten", { pc: "gearbeitet" }], ["warten", { pc: "gewartet" }], ["reisen", { pc: "gereist", aux: "s" }], ["malen", { pc: "gemalt" }],
    ["fragen", { pc: "gefragt" }], ["sagen", { pc: "gesagt" }], ["suchen", { pc: "gesucht" }], ["brauchen", { pc: "gebraucht" }],
    ["zeichnen", { pc: "gezeichnet" }], ["öffnen", { pc: "geöffnet" }], ["putzen", { pc: "geputzt" }], ["besuchen", { pc: "besucht" }],
    ["bezahlen", { pc: "bezahlt" }], ["erzählen", { pc: "erzählt" }], ["studieren", { pc: "studiert" }], ["telefonieren", { pc: "telefoniert" }],
    ["fotografieren", { pc: "fotografiert" }], ["lachen", { pc: "gelacht" }], ["zeigen", { pc: "gezeigt" }], ["schenken", { pc: "geschenkt" }],
    ["antworten", { pc: "geantwortet" }], ["baden", { pc: "gebadet" }], ["wandern", { pc: "gewandert", aux: "s" }], ["regnen", { pc: "geregnet" }],
    ["gehen", { pc: "gegangen", aux: "s", pt: "ging" }], ["kommen", { pc: "gekommen", aux: "s", pt: "kam" }],
    ["schwimmen", { pc: "geschwommen", aux: "s", pt: "schwamm" }], ["trinken", { pc: "getrunken", pt: "trank" }],
    ["singen", { pc: "gesungen", pt: "sang" }], ["schreiben", { pc: "geschrieben", pt: "schrieb" }],
    ["bleiben", { pc: "geblieben", aux: "s", pt: "blieb" }], ["fliegen", { pc: "geflogen", aux: "s", pt: "flog" }],
    ["finden", { pc: "gefunden", pt: "fand" }], ["kennen", { pc: "gekannt", pt: "kannte" }], ["denken", { pc: "gedacht", pt: "dachte" }],
    ["bringen", { pc: "gebracht", pt: "brachte" }], ["rufen", { pc: "gerufen", pt: "rief" }], ["sitzen", { pc: "gesessen", pt: "saß" }],
    ["stehen", { pc: "gestanden", pt: "stand" }], ["liegen", { pc: "gelegen", pt: "lag" }], ["verstehen", { pc: "verstanden", pt: "verstand" }],
    ["beginnen", { pc: "begonnen", pt: "begann" }], ["vergessen", { pc: "vergessen", du: "vergisst", er: "vergisst", pt: "vergaß" }],
    ["fahren", { pc: "gefahren", aux: "s", du: "fährst", er: "fährt", pt: "fuhr" }], ["schlafen", { pc: "geschlafen", du: "schläfst", er: "schläft", pt: "schlief" }],
    ["essen", { pc: "gegessen", du: "isst", er: "isst", pt: "aß" }], ["lesen", { pc: "gelesen", du: "liest", er: "liest", pt: "las" }],
    ["sehen", { pc: "gesehen", du: "siehst", er: "sieht", pt: "sah" }], ["sprechen", { pc: "gesprochen", du: "sprichst", er: "spricht", pt: "sprach" }],
    ["nehmen", { pc: "genommen", du: "nimmst", er: "nimmt", pt: "nahm" }], ["geben", { pc: "gegeben", du: "gibst", er: "gibt", pt: "gab" }],
    ["helfen", { pc: "geholfen", du: "hilfst", er: "hilft", pt: "half" }], ["treffen", { pc: "getroffen", du: "triffst", er: "trifft", pt: "traf" }],
    ["laufen", { pc: "gelaufen", aux: "s", du: "läufst", er: "läuft", pt: "lief" }], ["tragen", { pc: "getragen", du: "trägst", er: "trägt", pt: "trug" }],
    ["waschen", { pc: "gewaschen", du: "wäschst", er: "wäscht", pt: "wusch" }], ["fallen", { pc: "gefallen", aux: "s", du: "fällst", er: "fällt", pt: "fiel" }],
    ["werden", { pc: "geworden", aux: "s", du: "wirst", er: "wird", pt: "wurde" }], ["wissen", { pc: "gewusst", ich: "weiß", du: "weißt", er: "weiß", pt: "wusste" }],
  ].forEach(([inf, o]) => verb(inf, o));
  V.sein = { inf: "sein", forms: ["bin", "bist", "ist", "sind", "seid", "sind"], pc: "gewesen", aux: "s", ptf: ["war", "warst", "war", "waren", "wart", "waren"] };
  V.haben = { inf: "haben", forms: ["habe", "hast", "hat", "haben", "habt", "haben"], pc: "gehabt", ptf: ["hatte", "hattest", "hatte", "hatten", "hattet", "hatten"] };

  /* 현재형 6개 (ich du er wir ihr sie) */
  function present(inf) {
    const v = V[inf] || { inf };
    if (v.forms) return v.forms;
    const stem = inf.replace(/e?n$/, "");
    const tStem = (/([dt]|[^aeiouäöülrhmn][mn]|chn)$/.test(stem)) && !/(lm|rn|rm)$/.test(stem); // arbeit-, öffn-, zeichn-, regn-
    const sStem = /(s|ß|z|x)$/.test(stem);
    const du = v.du || stem + (tStem ? "est" : sStem ? "t" : "st");
    const er = v.er || stem + (tStem ? "et" : "t");
    const ihr = stem + (tStem ? "et" : "t");
    const wir = /eln$|ern$/.test(inf) ? inf : inf;
    const ich = v.ich || (/eln$/.test(inf) ? stem.replace(/el$/, "le") : stem + "e");
    return [ich, du, er, wir, ihr, wir];
  }
  /* 과거형 6개 */
  function preterite(inf) {
    const v = V[inf] || { inf };
    if (v.ptf) return v.ptf;
    let base = v.pt;
    if (!base) {
      const stem = inf.replace(/e?n$/, "");
      base = stem + (/([dt]|[^aeiouäöülrhmn][mn]|chn)$/.test(stem) && !/(lm|rn|rm)$/.test(stem) ? "ete" : "te");
    }
    const strong = !/te$/.test(base);
    if (strong) {
      const du = base + (/(s|ß|z|x|d|t)$/.test(base) ? "est" : "st");
      const pl = base + (/e$/.test(base) ? "n" : "en");
      const ihr = base + (/[dt]$/.test(base) ? "et" : "t");
      return [base, du, base, pl, ihr, pl];
    }
    return [base, base + "st", base, base + "n", base + "t", base + "n"];
  }
  const aux = (inf) => ((V[inf] || {}).aux === "s" ? "sein" : "haben");

  /* ---------- 명사 (단수, 성, 한국어) — n-변화·복수 전용 명사는 넣지 않았어요 ---------- */
  const N = [];
  function nouns(g, list) { list.split(";").forEach((p) => { const [de, ko, gen] = p.split(":"); N.push({ g, de, ko, gen: gen || null }); }); }
  nouns("m", "Tisch:탁자:Tisches;Stuhl:의자:Stuhls;Apfel:사과:Apfels;Kuchen:케이크:Kuchens;Hund:개:Hundes;Computer:컴퓨터:Computers;Schlüssel:열쇠:Schlüssels;Mantel:코트:Mantels;Film:영화:Films;Brief:편지:Briefes;Kaffee:커피:Kaffees;Tee:홍차:Tees;Zug:기차:Zuges;Bus:버스:Busses;Ball:공:Balls;Garten:정원:Gartens;Schrank:장롱:Schranks;Kühlschrank:냉장고:Kühlschranks;Pullover:스웨터:Pullovers;Hut:모자:Hutes;Teller:접시:Tellers;Löffel:숟가락:Löffels;Fernseher:텔레비전:Fernsehers;Koffer:여행 가방:Koffers;Bleistift:연필:Bleistifts;Rucksack:배낭:Rucksacks;Pinsel:붓:Pinsels;Spiegel:거울:Spiegels;Teppich:카펫:Teppichs;Park:공원:Parks;Laptop:노트북:Laptops;Kuli:볼펜:Kulis;Salat:샐러드:Salats;Wagen:자동차:Wagens");
  nouns("f", "Tasche:가방;Lampe:램프;Katze:고양이;Blume:꽃;Uhr:시계;Jacke:재킷;Hose:바지;Zeitung:신문;Wohnung:집;Tür:문;Brille:안경;Banane:바나나;Suppe:수프;Pizza:피자;Tasse:컵;Flasche:병;Gitarre:기타;Kamera:카메라;Zeitschrift:잡지;Kirche:교회;Schule:학교;Straße:거리;Brücke:다리;Vase:꽃병;Skulptur:조각;Leinwand:캔버스;Bank:벤치;Wand:벽;Küche:부엌;Tomate:토마토;Mappe:파일;Kette:목걸이;Rechnung:계산서;Ausstellung:전시회");
  nouns("n", "Buch:책:Buches;Auto:자동차:Autos;Haus:집:Hauses;Bild:그림:Bildes;Fahrrad:자전거:Fahrrads;Handy:휴대폰:Handys;Bett:침대:Bettes;Fenster:창문:Fensters;Glas:유리잔:Glases;Brot:빵:Brotes;Ei:달걀:Eies;Kleid:원피스:Kleides;Hemd:셔츠:Hemdes;Sofa:소파:Sofas;Zimmer:방:Zimmers;Geschenk:선물:Geschenkes;Foto:사진:Fotos;Messer:칼:Messers;Regal:선반:Regals;Radio:라디오:Radios;Klavier:피아노:Klaviers;Heft:공책:Heftes;Wörterbuch:사전:Wörterbuchs;Paket:소포:Pakets;Ticket:티켓:Tickets;Museum:박물관:Museums;Atelier:작업실:Ateliers;Café:카페:Cafés;Hotel:호텔:Hotels;Kino:영화관:Kinos;Restaurant:식당:Restaurants;Sandwich:샌드위치:Sandwiches;Plakat:포스터:Plakats");
  const NM = N.filter((n) => n.g === "m"), NF = N.filter((n) => n.g === "f"), NN = N.filter((n) => n.g === "n");
  /* 사람 (3격 받는 대상) */
  const PEOPLE = [
    ["m", "Vater", "아버지"], ["f", "Mutter", "어머니"], ["m", "Bruder", "남동생"], ["f", "Schwester", "여동생"], ["n", "Kind", "아이"],
    ["m", "Freund", "친구"], ["f", "Freundin", "친구"], ["m", "Lehrer", "선생님"], ["f", "Lehrerin", "선생님"], ["m", "Chef", "사장님"],
    ["f", "Chefin", "사장님"], ["n", "Mädchen", "소녀"], ["f", "Oma", "할머니"], ["m", "Opa", "할아버지"], ["m", "Mann", "그 남자"],
    ["f", "Frau", "그 여자"], ["m", "Arzt", "의사"], ["f", "Ärztin", "의사"], ["m", "Professor", "교수님"], ["f", "Nachbarin", "이웃"],
  ].map(([g, de, ko]) => ({ g, de, ko }));

  /* 관사표 */
  const ART = {
    def: { nom: { m: "der", f: "die", n: "das", p: "die" }, akk: { m: "den", f: "die", n: "das", p: "die" }, dat: { m: "dem", f: "der", n: "dem", p: "den" }, gen: { m: "des", f: "der", n: "des", p: "der" } },
    ind: { nom: { m: "ein", f: "eine", n: "ein" }, akk: { m: "einen", f: "eine", n: "ein" }, dat: { m: "einem", f: "einer", n: "einem" }, gen: { m: "eines", f: "einer", n: "eines" } },
  };
  const ALL_DEF = ["der", "die", "das", "den", "dem", "des"];
  const ALL_IND = ["ein", "eine", "einen", "einem", "einer", "eines"];
  const CASEKO = { nom: "1격", akk: "4격", dat: "3격", gen: "2격" };
  const GENKO = { m: "남성", f: "여성", n: "중성", p: "복수" };

  return { pool, add, rnd, shuffle, pick, uniq, choice, write, dedupe, take, josa, P, cap, V, present, preterite, aux, N, NM, NF, NN, PEOPLE, ART, ALL_DEF, ALL_IND, CASEKO, GENKO };
})();
