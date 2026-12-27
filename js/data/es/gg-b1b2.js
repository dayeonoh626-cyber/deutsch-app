/* 스페인어 문법 문제 은행 — B1·B2 */
(function () {
  const G = window.GG;
  const { add, choice, write, take, uniq, josa } = G;
  const nb = (arr, r) => uniq(arr).filter((x) => x && x !== r);
  const sp = (s) => s.split(" ");
  const cur = (list) => list.map(([q, a, w, ko, e]) => (Array.isArray(w) ? choice(q, ko, a, w, e) : write(q, ko, a, w)));
  // cur 항목: [q, 정답, 오답배열, ko, e]  → choice / [q, 정답(문자열·배열), e, ko] 는 아래 wr 로
  const wr = (list) => list.map(([q, a, ko, e]) => write(q, ko, a, e));

  /* ---------- 동사 변화 ---------- */
  function reg(inf, o) {
    const c = inf.slice(-2), st = inf.slice(0, -2);
    const A = c === "ar";
    const pr = A ? ["o", "as", "a", "amos", "áis", "an"] : c === "er" ? ["o", "es", "e", "emos", "éis", "en"] : ["o", "es", "e", "imos", "ís", "en"];
    const ps = A ? ["e", "es", "e", "emos", "éis", "en"] : ["a", "as", "a", "amos", "áis", "an"];
    const pf = A ? ["é", "aste", "ó", "amos", "asteis", "aron"] : ["í", "iste", "ió", "imos", "isteis", "ieron"];
    const im = A ? ["aba", "abas", "aba", "ábamos", "abais", "aban"] : ["ía", "ías", "ía", "íamos", "íais", "ían"];
    const v = { inf, pr: pr.map((e) => st + e), ps: ps.map((e) => st + e), pf: pf.map((e) => st + e), im: im.map((e) => st + e), fu: inf, pp: st + (A ? "ado" : "ido"), ger: st + (A ? "ando" : "iendo") };
    Object.keys(o || {}).forEach((k) => (v[k] = ["pr", "ps", "pf", "im"].includes(k) ? sp(o[k]) : o[k]));
    v.imp = v.imp || v.pr[2];
    return v;
  }
  const V = {};
  [
    ["hablar"], ["comer"], ["vivir"], ["trabajar"], ["estudiar"], ["comprar"], ["llamar"], ["terminar"],
    ["llegar", { ps: "llegue llegues llegue lleguemos lleguéis lleguen", pf: "llegué llegaste llegó llegamos llegasteis llegaron" }],
    ["escribir", { pp: "escrito" }], ["abrir", { pp: "abierto" }],
    ["leer", { pf: "leí leíste leyó leímos leísteis leyeron", pp: "leído", ger: "leyendo" }],
    ["venir", { pr: "vengo vienes viene venimos venís vienen", ps: "venga vengas venga vengamos vengáis vengan", pf: "vine viniste vino vinimos vinisteis vinieron", fu: "vendr", ger: "viniendo", imp: "ven" }],
    ["tener", { pr: "tengo tienes tiene tenemos tenéis tienen", ps: "tenga tengas tenga tengamos tengáis tengan", pf: "tuve tuviste tuvo tuvimos tuvisteis tuvieron", fu: "tendr", imp: "ten" }],
    ["hacer", { pr: "hago haces hace hacemos hacéis hacen", ps: "haga hagas haga hagamos hagáis hagan", pf: "hice hiciste hizo hicimos hicisteis hicieron", fu: "har", pp: "hecho", imp: "haz" }],
    ["salir", { pr: "salgo sales sale salimos salís salen", ps: "salga salgas salga salgamos salgáis salgan", fu: "saldr", imp: "sal" }],
    ["decir", { pr: "digo dices dice decimos decís dicen", ps: "diga digas diga digamos digáis digan", pf: "dije dijiste dijo dijimos dijisteis dijeron", fu: "dir", pp: "dicho", ger: "diciendo", imp: "di" }],
    ["poner", { pr: "pongo pones pone ponemos ponéis ponen", ps: "ponga pongas ponga pongamos pongáis pongan", pf: "puse pusiste puso pusimos pusisteis pusieron", fu: "pondr", pp: "puesto", imp: "pon" }],
    ["estar", { pr: "estoy estás está estamos estáis están", ps: "esté estés esté estemos estéis estén", pf: "estuve estuviste estuvo estuvimos estuvisteis estuvieron" }],
    ["ir", { pr: "voy vas va vamos vais van", ps: "vaya vayas vaya vayamos vayáis vayan", pf: "fui fuiste fue fuimos fuisteis fueron", im: "iba ibas iba íbamos ibais iban", ger: "yendo", imp: "ve" }],
    ["saber", { pr: "sé sabes sabe sabemos sabéis saben", ps: "sepa sepas sepa sepamos sepáis sepan", pf: "supe supiste supo supimos supisteis supieron", fu: "sabr" }],
    ["volver", { pr: "vuelvo vuelves vuelve volvemos volvéis vuelven", ps: "vuelva vuelvas vuelva volvamos volváis vuelvan", pp: "vuelto" }],
    ["dormir", { pr: "duermo duermes duerme dormimos dormís duermen", ps: "duerma duermas duerma durmamos durmáis duerman", pf: "dormí dormiste durmió dormimos dormisteis durmieron", ger: "durmiendo" }],
    ["pedir", { pr: "pido pides pide pedimos pedís piden", ps: "pida pidas pida pidamos pidáis pidan", pf: "pedí pediste pidió pedimos pedisteis pidieron", ger: "pidiendo" }],
    ["empezar", { pr: "empiezo empiezas empieza empezamos empezáis empiezan", ps: "empiece empieces empiece empecemos empecéis empiecen", pf: "empecé empezaste empezó empezamos empezasteis empezaron" }],
    ["encontrar", { pr: "encuentro encuentras encuentra encontramos encontráis encuentran", ps: "encuentre encuentres encuentre encontremos encontréis encuentren" }],
    ["ver", { pr: "veo ves ve vemos veis ven", ps: "vea veas vea veamos veáis vean", pf: "vi viste vio vimos visteis vieron", im: "veía veías veía veíamos veíais veían", pp: "visto" }],
    ["traer", { pr: "traigo traes trae traemos traéis traen", ps: "traiga traigas traiga traigamos traigáis traigan", pf: "traje trajiste trajo trajimos trajisteis trajeron", pp: "traído", ger: "trayendo" }],
  ].forEach(([inf, o]) => (V[inf] = reg(inf, o)));

  const ACC = { a: "á", e: "é" };
  const isub = (v) => { const s = v.pf[5].slice(0, -3), n = s.slice(0, -1) + ACC[s.slice(-1)]; return [s + "ra", s + "ras", s + "ra", n + "ramos", s + "rais", s + "ran"]; };
  const isubSe = (v) => { const s = v.pf[5].slice(0, -3), n = s.slice(0, -1) + ACC[s.slice(-1)]; return [s + "se", s + "ses", s + "se", n + "semos", s + "seis", s + "sen"]; };
  const fut = (v) => ["é", "ás", "á", "emos", "éis", "án"].map((e) => v.fu + e);
  const cond = (v) => ["ía", "ías", "ía", "íamos", "íais", "ían"].map((e) => v.fu + e);
  const HABER = { pr: sp("he has ha hemos habéis han"), im: sp("había habías había habíamos habíais habían"), ps: sp("haya hayas haya hayamos hayáis hayan"), is: sp("hubiera hubieras hubiera hubiéramos hubierais hubieran"), ise: sp("hubiese hubieses hubiese hubiésemos hubieseis hubiesen"), fu: sp("habré habrás habrá habremos habréis habrán"), co: sp("habría habrías habría habríamos habríais habrían") };
  const comp = (aux, v, k) => HABER[aux][k] + " " + v.pp;

  /* ---------- 한국어 도우미 ---------- */
  const jong = (s) => { const c = s.charCodeAt(s.length - 1); return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : -1; };
  const addJ = (s, j) => s.slice(0, -1) + String.fromCharCode(s.charCodeAt(s.length - 1) + j);
  const eul = (st) => { const j = jong(st); return j === 0 ? addJ(st, 8) : j === 8 ? st : st + "을"; }; // 할 / 살 / 먹을
  const myeon = (st) => { const j = jong(st); return j === 0 || j === 8 ? st + "면" : st + "으면"; };
  const nda = (st, adj) => { if (adj) return st + "다"; const j = jong(st); return j === 0 ? addJ(st, 4) + "다" : j === 8 ? addJ(st, -4) + "다" : st + "는다"; };
  const rago = (st) => { const j = jong(st); return j === 0 || j === 8 ? st + "라고" : st + "으라고"; };
  const kpx = (kp, tail) => kp.replace(/어$/, tail); // 했어 → 했 + tail

  /* 인칭: es, 주격(가), 주제(는), 인칭 번호 */
  const P = [
    { es: "yo", ga: "내가", nun: "나는", k: 0 }, { es: "tú", ga: "네가", nun: "너는", k: 1 }, { es: "Luis", ga: "루이스가", nun: "루이스는", k: 2 },
    { es: "nosotros", ga: "우리가", nun: "우리는", k: 3 }, { es: "vosotros", ga: "너희가", nun: "너희는", k: 4 }, { es: "mis padres", ga: "우리 부모님이", nun: "우리 부모님은", k: 5 },
  ];
  const P3 = [P[2], { es: "los niños", ga: "아이들이", nun: "아이들은", k: 5 }, { es: "Marta", ga: "마르타가", nun: "마르타는", k: 2 }, { es: "tus amigos", ga: "네 친구들이", nun: "네 친구들은", k: 5 }];
  const capS = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* 동사구: [동사, 뒤에 오는 말, 한국어 어간, 한국어 과거(반말), 형용사형?, 태그]
     태그 p = 한 번에 끝나는 일(어제·이미·~했을 때에 씀) */
  const VP = [
    ["hablar", "con el jefe", "사장님과 이야기하", "사장님과 이야기했어", 0, "p"],
    ["comer", "en casa", "집에서 밥을 먹", "집에서 밥을 먹었어", 0, "p"],
    ["vivir", "cerca de aquí", "이 근처에 살", "이 근처에 살았어", 0, ""],
    ["llegar", "a tiempo", "제시간에 도착하", "제시간에 도착했어", 0, "p"],
    ["trabajar", "menos", "일을 덜 하", "일을 덜 했어", 0, ""],
    ["estudiar", "más", "공부를 더 하", "공부를 더 했어", 0, ""],
    ["escribir", "el informe", "보고서를 쓰", "보고서를 썼어", 0, "p"],
    ["leer", "el libro", "그 책을 읽", "그 책을 읽었어", 0, "p"],
    ["venir", "a la fiesta", "파티에 오", "파티에 왔어", 0, "p"],
    ["tener", "paciencia", "인내심을 가지", "인내심을 가졌어", 0, ""],
    ["hacer", "los deberes", "숙제를 하", "숙제를 했어", 0, "p"],
    ["salir", "temprano", "일찍 나가", "일찍 나갔어", 0, "p"],
    ["decir", "la verdad", "진실을 말하", "진실을 말했어", 0, "p"],
    ["estar", "en casa", "집에 있", "집에 있었어", 1, ""],
    ["ir", "al médico", "병원에 가", "병원에 갔어", 0, "p"],
    ["saber", "la respuesta", "답을 알", "답을 알았어", 0, ""],
    ["volver", "a casa", "집에 돌아오", "집에 돌아왔어", 0, "p"],
    ["dormir", "bien", "잘 자", "잘 잤어", 0, ""],
    ["pedir", "ayuda", "도움을 청하", "도움을 청했어", 0, "p"],
    ["empezar", "el curso", "강좌를 시작하", "강좌를 시작했어", 0, "p"],
    ["encontrar", "trabajo", "일자리를 찾", "일자리를 찾았어", 0, "p"],
    ["ver", "la película", "그 영화를 보", "그 영화를 봤어", 0, "p"],
    ["traer", "el postre", "디저트를 가져오", "디저트를 가져왔어", 0, "p"],
    ["poner", "la mesa", "상을 차리", "상을 차렸어", 0, "p"],
    ["comprar", "las entradas", "표를 사", "표를 샀어", 0, "p"],
    ["llamar", "a la abuela", "할머니께 전화하", "할머니께 전화했어", 0, "p"],
    ["terminar", "el proyecto", "프로젝트를 끝내", "프로젝트를 끝냈어", 0, "p"],
    ["abrir", "la ventana", "창문을 열", "창문을 열었어", 0, "p"],
  ].map(([v, c, ko, kp, adj, tag]) => ({ v: V[v], c, ko, kp, adj, tag }));
  const PUN = VP.filter((x) => x.tag === "p");
  const per = (list, i, step) => list[(i * (step || 1)) % list.length];

  /* =================== B1 =================== */

  /* ===== 접속법 현재 ===== */
  {
    const items = [];
    VP.forEach((x, i) => {
      const v = x.v;
      for (let j = 0; j < 2; j++) {
        const p = per(P, i + j * 3);
        const r = v.ps[p.k];
        items.push(choice(`Carmen quiere que ${p.es} ___ ${x.c}.`, `카르멘은 ${p.ga} ${x.ko}기를 바라.`, r, nb([v.pr[p.k], fut(v)[p.k], v.inf, v.im[p.k]], r).slice(0, 3), `querer que + 주어가 다름 → 접속법 <b>${r}</b>`));
      }
      const q = per(P, i + 1);
      items.push(choice(`Ojalá ${q.es} ___ ${x.c}.`, `${q.ga} ${myeon(x.ko)} 좋겠다.`, v.ps[q.k], nb([v.pr[q.k], fut(v)[q.k], v.inf], v.ps[q.k]), `ojalá + 접속법 <b>${v.ps[q.k]}</b>`));
      const w = P[1 + (i % 5)];
      items.push(write(`Espero que ${w.es} ___ ${x.c}. (${v.inf})`, `${w.ga} ${x.ko}기를 바라.`, v.ps[w.k], `esperar que → 접속법 <b>${v.ps[w.k]}</b>`));
    });
    items.push(...cur([
      ["Quiero ___ contigo esta tarde.", "hablar", ["que hable", "hable", "que hablo"], "오늘 오후에 너랑 이야기하고 싶어.", "주어가 같으면 <b>원형</b>: quiero hablar"],
      ["Quiero que tú ___ conmigo.", "hables", ["hablar", "hablas", "hablarás"], "네가 나랑 이야기했으면 좋겠어.", "주어가 다르면 que + 접속법"],
      ["Es importante que ___ agua durante el día.", "bebáis", ["bebéis", "beber", "beberéis"], "너희는 낮 동안 물을 마시는 게 중요해.", "es importante que + 접속법"],
      ["Es necesario que el paquete ___ antes del lunes.", "llegue", ["llega", "llegará", "llegar"], "소포가 월요일 전에 도착해야 해요.", "es necesario que + 접속법 <b>llegue</b>"],
      ["Te lo explico para que lo ___.", "entiendas", ["entiendes", "entender", "entenderás"], "네가 이해하도록 설명해 줄게.", "para que + 접속법"],
      ["Ojalá no ___ mañana.", "llueva", ["llueve", "lloverá", "llover"], "내일 비가 안 오면 좋겠다.", "llover → <b>llueva</b>"],
      ["Espero que te ___ el regalo.", "guste", ["gusta", "gustará", "gustar"], "선물이 마음에 들었으면 좋겠어.", "gustar → <b>guste</b>"],
      ["Prefiero que no ___ tarde.", "volváis", ["volvéis", "volver", "volveréis"], "너희가 늦게 안 돌아왔으면 해.", "volver → vuelva, nosotros/vosotros 는 <b>volváis</b>"],
      ["Mi madre quiere que ___ médico.", "sea", ["es", "ser", "será"], "엄마는 내가 의사가 되길 바라셔.", "ser → <b>sea</b>"],
      ["Necesito que me ___ un favor.", "hagas", ["haces", "hacer", "harás"], "네가 부탁 하나 들어줬으면 해.", "hacer → hago → <b>hagas</b>"],
      ["Les pido que ___ más despacio.", "conduzcan", ["conducen", "conducir", "conducirán"], "천천히 운전해 달라고 부탁드려요.", "conducir → conduzco → <b>conduzcan</b>"],
      ["Es mejor que no ___ nada a nadie.", "digas", ["dices", "decir", "dirás"], "아무한테도 말 안 하는 게 좋겠어.", "decir → digo → <b>digas</b>"],
      ["Me alegro de que ___ aquí.", "estés", ["estás", "estar", "estarás"], "네가 여기 있어서 기뻐.", "감정 + que → 접속법 <b>estés</b>"],
      ["Siento que no ___ venir.", "puedas", ["puedes", "poder", "podrás"], "네가 못 와서 아쉬워.", "poder → <b>puedas</b>"],
      ["Queremos que nuestros hijos ___ felices.", "sean", ["son", "ser", "serán"], "우리는 아이들이 행복하길 바라요.", "ser → <b>sean</b>"],
      ["Es importante ___ bien.", "dormir", ["que duermas", "duermas", "que dormir"], "잘 자는 게 중요해.", "일반적인 말이면 <b>원형</b>"],
      ["¡Que ___ buen viaje!", "tengas", ["tienes", "tener", "tendrás"], "즐거운 여행 되길!", "인사 que + 접속법: ¡Que tengas…!"],
      ["Ojalá ___ todos a la boda.", "vayamos", ["vamos", "iremos", "ir"], "우리 모두 결혼식에 갈 수 있으면 좋겠다.", "ir → <b>vayamos</b>"],
    ]));
    items.push(...wr([
      ["¡Que te ___ bien! (ir)", ["vaya"], "잘 되길 바라!", "ir → <b>vaya</b>"],
      ["Espero que ___ la respuesta pronto. (saber, vosotros)", ["sepáis"], "너희가 곧 답을 알게 되길 바라.", "saber → <b>sepáis</b>"],
      ["No quiero que me ___ dinero. (dar, tú)", ["des"], "나한테 돈 주지 마.", "dar → <b>des</b>"],
      ["Ojalá ___ sol el fin de semana. (hacer)", ["haga"], "주말에 해가 났으면 좋겠다.", "hacer → <b>haga</b>"],
    ]));
    add("es-subjuntivo", take(items, 58));
  }

  /* ===== creo que / no creo que ===== */
  {
    const items = [];
    VP.forEach((x, i) => {
      const v = x.v, p = per(P, i + 2), q = per(P, i + 4);
      if (p.k !== 0) items.push(choice(`Creo que ${p.es} ___ ${x.c}.`, `${p.ga} ${nda(x.ko, x.adj)}고 생각해.`, v.pr[p.k], nb([v.ps[p.k], v.inf, isub(v)[p.k]], v.pr[p.k]), `creo que (확신) → <b>직설법</b>`));
      if (q.k !== 0) items.push(choice(`No creo que ${q.es} ___ ${x.c}.`, `${q.ga} ${nda(x.ko, x.adj)}고 생각하지 않아.`, v.ps[q.k], nb([v.pr[q.k], fut(v)[q.k], v.inf], v.ps[q.k]), `no creo que (의심) → <b>접속법</b>`));
      const r = per(P3, i);
      if (i % 2) items.push(choice(`Está claro que ${r.es} ___ ${x.c}.`, `${r.ga} ${nda(x.ko, x.adj)}는 건 분명해.`, v.pr[r.k], nb([v.ps[r.k], v.inf, isub(v)[r.k]], v.pr[r.k]), `está claro que → 직설법`));
      else items.push(choice(`Dudo que ${r.es} ___ ${x.c}.`, `${r.ga} ${eul(x.ko)}지 의문이야.`, v.ps[r.k], nb([v.pr[r.k], v.inf, fut(v)[r.k]], v.ps[r.k]), `dudar que → 접속법`));
      if (i % 3 === 0) items.push(write(`No pienso que ${r.es} ___ ${x.c}. (${v.inf})`, `${r.ga} ${nda(x.ko, x.adj)}고 생각하지 않아.`, v.ps[r.k], `no pienso que → 접속법 <b>${v.ps[r.k]}</b>`));
    });
    items.push(...cur([
      ["Creo que Ana ___ razón.", "tiene", ["tenga", "tener", "tuviera"], "아나 말이 맞는 것 같아.", "creo que → 직설법"],
      ["No creo que Ana ___ razón.", "tenga", ["tiene", "tendrá", "tener"], "아나 말이 맞는 것 같지 않아.", "no creo que → 접속법"],
      ["Es verdad que el museo ___ los lunes.", "cierra", ["cierre", "cerrar", "cerrara"], "그 박물관이 월요일에 문 닫는 건 사실이야.", "es verdad que → 직설법"],
      ["No es verdad que el museo ___ los lunes.", "cierre", ["cierra", "cerrará", "cerrar"], "그 박물관이 월요일에 문 닫는다는 건 사실이 아니야.", "no es verdad que → 접속법"],
      ["Es posible que ___ esta noche.", "nieve", ["nieva", "nevar", "nevará"], "오늘 밤에 눈이 올지도 몰라.", "es posible que → 접속법"],
      ["Es obvio que ___ cansado.", "estás", ["estés", "estar", "estuvieras"], "너 피곤한 게 뻔해.", "es obvio que → 직설법"],
      ["Me parece que el tren ___ retraso.", "lleva", ["lleve", "llevar", "llevara"], "기차가 늦는 것 같아.", "me parece que → 직설법"],
      ["No me parece que ___ una buena idea.", "sea", ["es", "será", "ser"], "좋은 생각 같지 않아.", "no me parece que → 접속법"],
      ["¿Crees que ___ a llover?", "va", ["vaya", "ir", "fuera"], "비가 올 것 같아?", "의문문 ¿crees que…? 는 보통 직설법"],
      ["Estoy seguro de que lo ___.", "conseguirás", ["consigas", "conseguir", "consiguieras"], "넌 분명히 해낼 거야.", "estar seguro de que → 직설법"],
      ["No estoy seguro de que lo ___.", "sepan", ["saben", "sabrán", "saber"], "그들이 그걸 아는지 확신이 없어.", "no estoy seguro de que → 접속법"],
      ["Puede que ___ un poco tarde.", "llegue", ["llego", "llegaré", "llegar"], "내가 조금 늦을지도 몰라.", "puede que → 접속법"],
      ["Quizás ___ mañana, no lo sé.", "venga", ["viene", "venir", "vino"], "어쩌면 그가 내일 올지도 몰라, 잘 모르겠어.", "quizás + 의심이 강하면 접속법"],
      ["Pienso que esta ciudad ___ preciosa.", "es", ["sea", "ser", "fuera"], "이 도시는 정말 아름다운 것 같아.", "pienso que → 직설법"],
      ["No niego que el plan ___ interesante.", "es", ["era", "ser", "habría sido"], "그 계획이 흥미롭다는 건 부정하지 않아.", "no negar que (인정) → 직설법도 가능, 여기서는 <b>es</b>"],
    ]));
    add("es-creer-subj", take(items, 55));
  }

  /* ===== 부정 명령과 대명사 ===== */
  {
    const items = [];
    const NEG = [
      ["hablar", "tan alto", "그렇게 크게 말하"], ["comer", "tanto dulce", "단 걸 그렇게 많이 먹"], ["llegar", "tarde", "늦"], ["salir", "sin abrigo", "외투 없이 나가"],
      ["decir", "mentiras", "거짓말하"], ["hacer", "ruido", "시끄럽게 하"], ["ir", "por ese camino", "그 길로 가"], ["poner", "los pies en el sofá", "소파에 발을 올리"],
      ["tener", "miedo", "겁먹"], ["volver", "tarde", "늦게 돌아오"], ["dormir", "en el sofá", "소파에서 자"], ["trabajar", "hasta tan tarde", "그렇게 늦게까지 일하"],
      ["comprar", "más ropa", "옷을 더 사"], ["ver", "la tele hasta tarde", "늦게까지 TV를 보"], ["abrir", "la puerta", "문을 열"], ["empezar", "sin mí", "나 없이 시작하"],
      ["pedir", "más pizza", "피자를 더 시키"], ["traer", "el perro", "개를 데려오"], ["estudiar", "con la música alta", "음악을 크게 틀고 공부하"], ["escribir", "en la pared", "벽에 낙서하"],
    ];
    const WHO = [["tú", 1, (k) => `${k}지 마.`], ["vosotros", 4, (k) => `너희 ${k}지 마.`], ["usted", 2, (k) => `${k}지 마세요.`], ["ustedes", 5, (k) => `여러분, ${k}지 마세요.`]];
    NEG.forEach(([inf, c, ko], i) => {
      const v = V[inf];
      [0, 1].forEach((j) => {
        const [who, k, kf] = WHO[(i + j * 2) % 4];
        const r = v.ps[k];
        const wrong = k === 1 ? [v.imp, v.pr[1], v.inf] : k === 4 ? [inf.slice(0, -1) + "d", v.pr[4], v.inf] : [v.pr[k], v.inf, v.ps[1]];
        items.push(choice(`No ___ ${c}. (${who})`, kf(ko), r, nb(wrong, r), `부정 명령은 접속법: no <b>${r}</b>`));
      });
      if (i % 2 === 0) { const [who, k, kf] = WHO[i % 4]; items.push(write(`No ___ ${c}. (${inf}, ${who})`, kf(ko), v.ps[k], `no + 접속법 <b>${v.ps[k]}</b>`)); }
    });
    items.push(...cur([
      ["No ___ digas a nadie.", "se lo", ["lo se", "le lo", "díselo"], "아무한테도 그거 말하지 마.", "부정 명령: 대명사는 동사 <b>앞</b>, le+lo → se lo"],
      ["___ a nadie.", "No se lo digas", ["No díselo", "No digas se lo", "No se lo dices"], "아무한테도 말하지 마.", "no + 대명사 + 접속법"],
      ["¡Siénta___!", "te", ["se", "os", "me"], "앉아!", "tú 긍정 명령: 대명사는 뒤에 붙여요"],
      ["No ___ sientes ahí, está mojado.", "te", ["se", "os", "lo"], "거기 앉지 마, 젖었어.", "부정 명령: no te sientes"],
      ["Chicos, ¡___ ya!", "sentaos", ["sentados", "sentaros", "os sentad"], "얘들아, 이제 앉아!", "vosotros 재귀 긍정 명령: sentad + os → <b>sentaos</b> (d 탈락)"],
      ["¡No ___ preocupéis!", "os", ["se", "te", "nos"], "너희 걱정하지 마!", "vosotros 부정: no os preocupéis"],
      ["Dame el libro. → No ___ des.", "me lo", ["lo me", "me le", "dámelo"], "책 줘. → 나한테 주지 마.", "간접 + 직접 순서: me lo"],
      ["Cómpralo. → No ___ compres.", "lo", ["le", "la", "cómpralo"], "그거 사. → 그거 사지 마.", "부정 명령에서 대명사는 앞으로"],
      ["¡No ___ toques, que quema!", "lo", ["le", "se", "los"], "만지지 마, 뜨거워! (el plato)", "el plato → lo"],
      ["Señora, no ___ preocupe.", "se", ["te", "os", "le"], "부인, 걱정하지 마세요.", "usted: no se preocupe"],
      ["¡___ las manos antes de comer!", "Lávate", ["Te lava", "Lávete", "Te laves"], "밥 먹기 전에 손 씻어!", "긍정 명령 + te"],
      ["¡No te ___ las manos con ese jabón!", "laves", ["lavas", "lava", "lávate"], "그 비누로 손 씻지 마!", "부정 명령 → 접속법 laves"],
      ["¡No ___ eso, por favor!", "hagas", ["haz", "haces", "hacer"], "제발 그러지 마!", "hacer: 긍정 haz / 부정 no hagas"],
      ["¡___ aquí ahora mismo!", "Ven", ["Vengas", "Vienes", "Venga tú"], "지금 당장 이리 와!", "venir 의 tú 긍정 명령 → ven"],
      ["¡No ___ todavía!", "te vayas", ["vete", "te vas", "vayas te"], "아직 가지 마!", "irse: vete / no te vayas"],
      ["Las llaves, ¡no ___ olvides!", "las", ["les", "los", "la"], "열쇠, 잊지 마!", "las llaves → las"],
    ]));
    items.push(...wr([
      ["¡No me ___! (mentir, tú)", ["mientas"], "나한테 거짓말하지 마!", "mentir → <b>mientas</b>"],
      ["No ___ nervioso. (ponerse, tú)", ["te pongas"], "긴장하지 마.", "no + te + pongas"],
      ["¡___ la verdad! (decir, tú)", ["Di", "di"], "진실을 말해!", "decir 긍정 명령 → di"],
      ["___ aquí, por favor. (sentarse, usted)", ["Siéntese", "siéntese"], "여기 앉으세요.", "usted 긍정 명령 + se: siéntese"],
    ]));
    add("es-imperativo-neg", take(items, 56));
  }

  /* ===== 과거 이야기하기 (pretérito / imperfecto) ===== */
  {
    const items = [];
    const WHILE = ["hablar", "comer", "escribir", "leer", "hacer", "ver", "poner", "llamar"];
    const HAB = ["hablar", "comer", "llegar", "hacer", "llamar", "salir"];
    VP.forEach((x, i) => {
      const v = x.v, name = v.inf;
      if (WHILE.includes(name)) [0, 3].forEach((j) => {
        const p = per(P, i + j);
        items.push(choice(`Mientras ${p.es} ___ ${x.c}, sonó el teléfono.`, `${p.ga} ${x.ko}고 있을 때 전화가 울렸어.`, v.im[p.k], nb([v.pf[p.k], v.pr[p.k], fut(v)[p.k]], v.im[p.k]), `배경(진행 중이던 일) → 불완료 <b>${v.im[p.k]}</b>`));
      });
      if (HAB.includes(name)) [1, 4].forEach((j) => {
        const p = per(P, i + j);
        items.push(choice(`Antes ${p.es} ___ ${x.c} todos los días.`, `예전에는 ${p.ga} 매일 ${x.ko}곤 했어.`, v.im[p.k], nb([v.pf[p.k], v.pr[p.k], v.ps[p.k]], v.im[p.k]), `과거의 습관 → 불완료`));
      });
      if (x.tag === "p") {
        const p = per(P, i + 2);
        items.push(choice(`Ayer ${p.es} ___ ${x.c}.`, `어제 ${p.nun} ${x.kp}.`, v.pf[p.k], nb([v.im[p.k], v.pr[p.k], fut(v)[p.k]], v.pf[p.k]), `끝난 한 번의 일 → 단순과거 <b>${v.pf[p.k]}</b>`));
        if (i % 2) items.push(write(`El sábado pasado ${p.es} ___ ${x.c}. (${name})`, `지난 토요일에 ${p.nun} ${x.kp}.`, v.pf[p.k], `단순과거 <b>${v.pf[p.k]}</b>`));
      }
    });
    items.push(...cur([
      ["___ las diez cuando llegamos.", "Eran", ["Fueron", "Son", "Serán"], "우리가 도착했을 때 10시였어.", "시각·배경 → 불완료"],
      ["De pequeña, ___ el pelo largo.", "tenía", ["tuve", "tengo", "tendría"], "어렸을 때 나는 머리가 길었어.", "과거의 모습 → 불완료"],
      ["Hacía sol y de repente ___ a llover.", "empezó", ["empezaba", "empieza", "empiece"], "해가 났는데 갑자기 비가 오기 시작했어.", "de repente + 단순과거"],
      ["La casa ___ grande y tenía un jardín.", "era", ["fue", "es", "sea"], "그 집은 컸고 정원이 있었어.", "묘사 → 불완료"],
      ["Ayer ___ tres horas en el tren.", "estuve", ["estaba", "estoy", "estaré"], "어제 기차에서 세 시간 있었어.", "정해진 기간 → 단순과거"],
      ["Cuando ___ a casa, mi hermano dormía.", "llegué", ["llegaba", "llego", "llegue"], "내가 집에 왔을 때 동생은 자고 있었어.", "끼어든 사건 → 단순과거"],
      ["Mientras yo cocinaba, mi novio ___ la mesa.", "ponía", ["puso", "pone", "ponga"], "내가 요리하는 동안 남자친구는 상을 차리고 있었어.", "동시에 진행된 두 일 → 둘 다 불완료"],
      ["El año pasado ___ a México dos veces.", "fuimos", ["íbamos", "vamos", "iremos"], "작년에 우리는 멕시코에 두 번 갔어.", "횟수가 정해짐 → 단순과거"],
      ["Siempre ___ al parque los domingos.", "íbamos", ["fuimos", "vamos", "fuéramos"], "우리는 일요일마다 늘 공원에 갔어.", "습관 → 불완료"],
      ["No ___ ir a la fiesta porque estaba enfermo.", "pude", ["podía", "puedo", "pueda"], "아파서 파티에 못 갔어.", "실제로 못 간 일 → 단순과거 pude"],
      ["Mi abuelo ___ en un pueblo pequeño.", "vivía", ["vivió", "vive", "viviría"], "할아버지는 작은 마을에 사셨어. (배경)", "배경 설명 → 불완료"],
      ["Aquella noche ___ mucho frío.", "hacía", ["hizo", "hace", "haga"], "그날 밤은 무척 추웠어. (배경)", "날씨 배경 → 불완료"],
      ["En 2015 ___ mi primera novela.", "publiqué", ["publicaba", "publico", "publique"], "2015년에 첫 소설을 냈어.", "특정 시점의 사건 → 단순과거 (c → qu)"],
      ["Estaba leyendo cuando ___ la luz.", "se fue", ["se iba", "se va", "se vaya"], "책을 읽고 있는데 전기가 나갔어.", "끼어든 사건 → 단순과거"],
    ]));
    add("es-narracion", take(items, 56));
  }

  /* ===== 과거완료 ===== */
  {
    const items = [];
    PUN.forEach((x, i) => {
      const v = x.v;
      [0, 3].forEach((j) => {
        const p = per(P, i + j);
        if (p.k === 2) return;
        const r = comp("im", v, p.k);
        items.push(choice(`Cuando Marta llegó, ${p.es} ya ___ ${x.c}.`, `마르타가 도착했을 때 ${p.nun} 이미 ${kpx(x.kp, "었어")}.`, r, nb([comp("pr", v, p.k), v.pf[p.k], comp("co", v, p.k)], r), `과거보다 더 먼저 → <b>había + 과거분사</b>`));
      });
      const p = per(P, i + 1);
      items.push(write(`Antes de las ocho, ${p.es} ya ___ ${x.c}. (${v.inf})`, `8시 전에 ${p.nun} 이미 ${kpx(x.kp, "었어")}.`, comp("im", v, p.k), `<b>${comp("im", v, p.k)}</b>`));
    });
    items.push(...cur([
      ["Nunca ___ el mar antes de aquel viaje.", "había visto", ["he visto", "vi", "habría visto"], "그 여행 전까지 바다를 본 적이 없었어.", "ver → visto"],
      ["Cuando llegamos al cine, la película ya ___.", "había empezado", ["ha empezado", "empezaba", "haya empezado"], "영화관에 도착했을 때 영화는 이미 시작했었어.", "과거의 과거 → había empezado"],
      ["Me dijo que ya ___ la carta.", "había escrito", ["había escribido", "ha escrito", "escribía"], "그는 이미 편지를 썼다고 했어.", "escribir → escrito"],
      ["Cuando volví, alguien ___ la ventana.", "había roto", ["había rompido", "ha roto", "rompía"], "돌아왔을 때 누군가 창문을 깨 놓았어.", "romper → roto"],
      ["No sabía que ___ en Japón.", "habías vivido", ["has vivido", "habrías vivido", "vivirás"], "네가 일본에 살았던 줄 몰랐어.", "había + vivido"],
      ["El examen fue fácil porque ___ mucho.", "habíamos estudiado", ["hemos estudiado", "habíamos estudiando", "estudiaremos"], "공부를 많이 해 둬서 시험이 쉬웠어.", "먼저 한 일 → habíamos estudiado"],
      ["Ya ___ cuando sonó el despertador.", "me había despertado", ["me he despertado", "había me despertado", "me despertaré"], "알람이 울렸을 때 난 이미 깨 있었어.", "재귀대명사는 había 앞"],
      ["Cuando llegó la policía, el ladrón ya ___.", "se había escapado", ["había se escapado", "se ha escapado", "se escapará"], "경찰이 왔을 때 도둑은 이미 달아났어.", "se + había + 과거분사"],
      ["¿___ alguna vez paella antes de venir a España?", "Habías probado", ["Has probado", "Probabas", "Habrás probado"], "스페인에 오기 전에 빠에야를 먹어 본 적 있었어?", "과거 시점까지의 경험"],
      ["Los niños estaban cansados porque no ___ bien.", "habían dormido", ["han dormido", "habían durmiendo", "dormirán"], "아이들은 잘 못 자서 피곤했어.", "dormir → dormido"],
    ]));
    items.push(...wr([
      ["Cuando llegué, ellos ya ___ la cena. (hacer)", ["habían hecho"], "내가 도착했을 때 그들은 이미 저녁을 만들어 놓았어.", "hacer → hecho"],
      ["Nos contó que ___ el premio. (ganar, ella)", ["había ganado"], "그녀는 상을 탔다고 우리에게 말했어.", "había ganado"],
      ["Me di cuenta de que ___ las llaves. (perder, yo)", ["había perdido"], "열쇠를 잃어버렸다는 걸 깨달았어.", "había perdido"],
      ["Cuando abrimos la puerta, el gato ya ___. (salir)", ["había salido"], "문을 열었을 때 고양이는 이미 나가 있었어.", "había salido"],
    ]));
    add("es-pluscuam", take(items, 55));
  }

  /* ===== 미래형과 가정형 ===== */
  {
    const items = [];
    const FUTSET = VP.filter((x) => !["vivir", "saber", "estar", "tener"].includes(x.v.inf));
    FUTSET.forEach((x, i) => {
      const v = x.v, p = per(P, i), q = per(P, i + 3);
      items.push(choice(`Mañana ${p.es} ___ ${x.c}.`, `내일 ${p.nun} ${eul(x.ko)} 거야.`, fut(v)[p.k], nb([cond(v)[p.k], v.ps[p.k], v.pf[p.k]], fut(v)[p.k]), `미래형: ${v.fu}- + 어미 → <b>${fut(v)[p.k]}</b>`));
      items.push(choice(`Con más tiempo, ${q.es} ___ ${x.c}.`, `시간이 더 있으면 ${q.nun} ${eul(x.ko)} 텐데.`, cond(v)[q.k], nb([fut(v)[q.k], isub(v)[q.k], v.im[q.k]], cond(v)[q.k]), `가정·바람 → 가정형(조건법) <b>${cond(v)[q.k]}</b>`));
      if (i % 2 === 0) items.push(write(`El año que viene ${q.es} ___ ${x.c}. (${v.inf})`, `내년에 ${q.nun} ${eul(x.ko)} 거야.`, fut(v)[q.k], `<b>${fut(v)[q.k]}</b>`));
    });
    items.push(...cur([
      ["¿Dónde está Pablo? — No sé, ___ en el trabajo.", "estará", ["estaría", "esté", "estuvo"], "파블로 어디 있어? — 몰라, 직장에 있겠지.", "현재에 대한 추측 → 미래형"],
      ["¿Qué hora es? — ___ las diez.", "Serán", ["Serían", "Sean", "Fueron"], "몇 시야? — 열 시쯤 됐을 거야.", "현재의 추측 → serán"],
      ["Anoche Lucía no vino; ___ cansada.", "estaría", ["estará", "esté", "estaba siendo"], "어젯밤 루시아가 안 왔어. 피곤했나 봐.", "과거의 추측 → 가정형"],
      ["Me ___ viajar por Perú algún día.", "gustaría", ["gustará", "guste", "gustaba"], "언젠가 페루를 여행하고 싶어요.", "정중한 바람 → me gustaría"],
      ["¿___ cerrar la ventana, por favor?", "Podrías", ["Podrás", "Puedas", "Pudiste"], "창문 좀 닫아 줄 수 있어?", "정중한 부탁 → podrías"],
      ["Yo en tu lugar no ___ nada.", "diría", ["diré", "diga", "decía"], "내가 너라면 아무 말도 안 할 거야.", "decir → dir- → diría"],
      ["Te prometo que lo ___ mañana.", "haré", ["haría", "haga", "hacía"], "내일 할게, 약속해.", "hacer → har- → haré"],
      ["Este fin de semana ___ salir con vosotros.", "podré", ["podría", "pueda", "poderé"], "이번 주말엔 너희랑 나갈 수 있을 거야.", "poder → podr-"],
      ["Si quieres, ___ a buscarte.", "vendré", ["vendría", "venga", "veniré"], "원하면 데리러 올게.", "venir → vendr-"],
      ["¿Cuántos años ___ el profesor? — Tendrá unos cincuenta.", "tendrá", ["tendría", "tenga", "tenía"], "선생님 몇 살일까? — 쉰 살쯤 됐을 거야.", "추측 → tendrá"],
      ["Deberías ___ más agua.", "beber", ["bebas", "bebes", "beberías"], "물을 더 마셔야 할 것 같아.", "deberías + 원형 (조언)"],
      ["Nunca ___ que fuera tan difícil.", "habría pensado", ["habré pensado", "haya pensado", "pensaré"], "그렇게 어려울 줄은 생각도 못 했을 거야.", "조건법 완료"],
      ["Dijo que ___ a las ocho.", "llegaría", ["llegará", "llegue", "llegara"], "그는 8시에 도착할 거라고 했어.", "과거에서 본 미래 → 가정형"],
    ]));
    items.push(...wr([
      ["Mañana ___ sol. (hacer)", ["hará"], "내일은 해가 날 거야.", "hacer → <b>hará</b>"],
      ["¿Me ___ la sal, por favor? (pasar, tú, 조건법)", ["pasarías"], "소금 좀 건네줄래?", "정중한 부탁 → pasarías"],
      ["Nosotros ___ a las siete. (salir, 미래)", ["saldremos"], "우리는 7시에 나갈 거야.", "salir → saldr-"],
      ["¿Qué ___ tú en mi lugar? (hacer, 조건법)", ["harías"], "네가 내 입장이라면 어떻게 하겠어?", "hacer → har- → harías"],
    ]));
    add("es-futuro-cond", take(items, 58));
  }

  /* ===== 관계사 ===== */
  {
    const items = cur([
      ["El libro ___ me prestaste es buenísimo.", "que", ["quien", "donde", "cuyo"], "네가 빌려준 책 정말 좋아.", "사물 → que"],
      ["La chica ___ vive arriba es pintora.", "que", ["quien", "la que", "cual"], "위층에 사는 여자는 화가야.", "주어 역할 → que (쉼표 없으면 quien 안 써요)"],
      ["Mi tía, ___ vive en Bilbao, viene mañana.", "que", ["la cual que", "donde", "cuya"], "빌바오에 사는 우리 이모가 내일 와.", "쉼표 안 → que / quien"],
      ["Es la ciudad ___ nací.", "donde", ["que", "quien", "cual"], "내가 태어난 도시예요.", "장소 → donde (= en la que)"],
      ["Es la ciudad en ___ nací.", "la que", ["que la", "donde", "quien"], "내가 태어난 도시예요.", "전치사 + la que"],
      ["Esa es la amiga con ___ viajé a Perú.", "la que", ["que", "donde", "cuya"], "저 사람이 내가 페루에 같이 간 친구야.", "전치사 뒤 → la que / quien"],
      ["Ese es el chico con ___ salí ayer.", "quien", ["que", "cual", "cuyo"], "저 남자애가 내가 어제 같이 놀러 나간 애야.", "사람 + 전치사 → quien 도 가능"],
      ["No entiendo ___ dices.", "lo que", ["que", "el que", "cual"], "네 말을 이해 못 하겠어.", "'~하는 것' → lo que"],
      ["___ más me gusta es la playa.", "Lo que", ["Que", "El cual", "Cual"], "내가 제일 좋아하는 건 해변이야.", "lo que = ~인 것"],
      ["El chico ___ padre es médico es mi vecino.", "cuyo", ["cuya", "que", "quien"], "아버지가 의사인 그 남자애는 내 이웃이야.", "소유 → cuyo + 뒤 명사(padre)에 일치"],
      ["La escritora, ___ novelas leí, viene a Madrid.", "cuyas", ["cuyos", "cuya", "que"], "내가 소설을 읽은 그 작가가 마드리드에 와.", "cuyas novelas (여성 복수)"],
      ["Es el motivo por ___ me fui.", "el que", ["que", "lo que", "quien"], "그게 내가 떠난 이유야.", "por el que (= por el cual)"],
      ["La empresa para ___ trabajo es pequeña.", "la que", ["que", "la cual que", "quien"], "내가 일하는 회사는 작아요.", "para la que"],
      ["Los amigos de ___ te hablé llegan hoy.", "los que", ["que", "lo que", "cuyos"], "내가 말했던 친구들이 오늘 와.", "de los que"],
      ["La mesa sobre ___ dejé las llaves está en la cocina.", "la cual", ["cual", "que", "quien"], "열쇠를 올려 둔 탁자는 부엌에 있어.", "전치사 + la cual / la que"],
      ["___ quiera venir, que venga.", "Quien", ["Que", "Lo que", "Cual"], "오고 싶은 사람은 와.", "Quien = ~하는 사람"],
      ["Haz ___ quieras.", "lo que", ["que", "el que", "cual"], "하고 싶은 대로 해.", "lo que + 접속법 (아무거나)"],
      ["Busco un piso ___ tenga terraza.", "que", ["donde que", "quien", "cuyo"], "테라스 있는 집을 찾고 있어요.", "아직 모르는 것 → que + 접속법"],
      ["Busco un piso que ___ terraza.", "tenga", ["tiene", "tendrá", "tener"], "테라스 있는 집을 찾고 있어요. (아직 못 찾음)", "있을지 모르는 대상 → 접속법"],
      ["Vivo en un piso que ___ terraza.", "tiene", ["tenga", "tuviera", "tener"], "나는 테라스 있는 집에 살아.", "실제로 있는 대상 → 직설법"],
      ["¿Conoces a alguien que ___ alemán?", "hable", ["habla", "hablará", "hablar"], "독일어 하는 사람 알아?", "있는지 모르는 사람 → 접속법"],
      ["Tengo un amigo que ___ alemán.", "habla", ["hable", "hablara", "hablar"], "나는 독일어 하는 친구가 있어.", "실제 인물 → 직설법"],
      ["No hay nadie que ___ la respuesta.", "sepa", ["sabe", "sabrá", "saber"], "답을 아는 사람이 아무도 없어.", "nadie que → 접속법"],
      ["El día ___ nos conocimos llovía.", "en que", ["donde", "cual", "quien"], "우리가 처음 만난 날 비가 왔어.", "때 → (en) que"],
      ["Este es el bar ___ siempre quedamos.", "donde", ["que", "quien", "cuyo"], "여기가 우리가 늘 만나는 바야.", "장소 → donde"],
      ["Me regaló un reloj, ___ me encantó.", "lo que", ["que", "el que", "cuyo"], "그가 시계를 선물해 줬는데, 그게 정말 좋았어.", "앞 문장 전체 → lo que (= lo cual)"],
      ["Llegó tarde, ___ molestó a todos.", "lo cual", ["el cual", "cual", "quien"], "그가 늦게 왔는데, 그게 모두를 짜증 나게 했어.", "앞 문장 전체 → lo cual"],
      ["Las personas ___ trabajan aquí son muy amables.", "que", ["quienes que", "cuyas", "donde"], "여기서 일하는 사람들은 아주 친절해요.", "주어 역할 → que"],
      ["Mis primos, ___ viven en Chile, me escriben a menudo.", "quienes", ["quien", "cuyos", "lo que"], "칠레에 사는 내 사촌들은 자주 편지를 보내.", "쉼표 안, 사람 복수 → quienes"],
      ["El profesor al ___ pregunté no lo sabía.", "que", ["quien", "cual que", "cuyo"], "내가 물어본 선생님은 그걸 몰랐어.", "a + el que → al que"],
      ["Es la razón por la ___ estudio español.", "que", ["cual que", "quien", "donde"], "그게 내가 스페인어를 공부하는 이유야.", "por la que"],
      ["Ese es el pintor ___ cuadros vimos ayer.", "cuyos", ["cuyas", "que sus", "quien"], "어제 우리가 그림을 본 화가가 저 사람이야.", "cuyos cuadros"],
      ["Esta es la canción ___ te hablé.", "de la que", ["que", "la que", "donde"], "이게 내가 말했던 노래야.", "hablar de → de la que"],
      ["Lo siento por ___ pasó ayer.", "lo que", ["que", "el que", "cual"], "어제 일은 미안해.", "lo que pasó = 일어난 일"],
      ["El hotel ___ nos alojamos era precioso.", "en el que", ["que", "el que", "quien"], "우리가 묵은 호텔은 정말 예뻤어.", "alojarse en → en el que"],
      ["Las llaves ___ buscabas estaban en tu bolso.", "que", ["las que que", "donde", "cuyas"], "네가 찾던 열쇠는 네 가방 안에 있었어.", "목적어 → que"],
      ["Puedes invitar a ___ quieras.", "quien", ["que", "lo que", "cual"], "원하는 사람 아무나 초대해도 돼.", "사람 → quien"],
      ["Esa es la puerta ___ da al jardín.", "que", ["donde", "quien", "cuya"], "그게 정원으로 통하는 문이야.", "주어 역할 → que"],
    ]);
    items.push(...wr([
      ["La película ___ vimos anoche era muy larga.", ["que"], "어젯밤 본 영화는 아주 길었어.", "que"],
      ["No sé ___ quieres decir.", ["lo que"], "네가 무슨 말을 하려는지 모르겠어.", "lo que"],
      ["El barrio ___ crecí ha cambiado mucho.", ["donde", "en el que", "en que"], "내가 자란 동네는 많이 변했어.", "donde / en el que"],
      ["La mujer ___ coche está aparcado ahí es mi jefa.", ["cuyo"], "저기 차를 세워 둔 여자가 내 상사야.", "cuyo coche"],
      ["El amigo con ___ comparto piso es de Cuba.", ["quien", "el que", "el cual"], "같이 집을 쓰는 친구는 쿠바 사람이야.", "con quien / con el que"],
      ["Todo ___ dijiste era verdad.", ["lo que"], "네가 말한 건 다 사실이었어.", "todo lo que"],
    ]));
    add("es-relativos", take(items, 50));
  }

  /* ===== por / para 더 알기 ===== */
  {
    const items = cur([
      ["Este cuadro fue pintado ___ Frida Kahlo.", "por", ["para", "de", "con"], "이 그림은 프리다 칼로가 그렸어요.", "수동태의 행위자 → por"],
      ["Llévate el paraguas ___ si acaso.", "por", ["para", "en", "a"], "혹시 모르니까 우산 가져가.", "por si acaso = 혹시 모르니까"],
      ["___ ser extranjero, habla muy bien.", "Para", ["Por", "De", "En"], "외국인치고 말을 아주 잘해.", "para + ~치고는"],
      ["___ mí, esta es la mejor opción.", "Para", ["Por", "A", "Con"], "내 생각엔 이게 최선이야.", "para mí = 내 생각에"],
      ["Gracias ___ todo.", "por", ["para", "de", "a"], "모든 것에 고마워.", "감사의 이유 → por"],
      ["Estudio ___ ser enfermera.", "para", ["por", "a", "de"], "간호사가 되려고 공부해요.", "목적 → para"],
      ["Lo hice ___ ti, porque me lo pediste.", "por", ["para", "a", "con"], "네가 부탁해서 너 때문에 한 거야.", "원인·대신 → por"],
      ["Este regalo es ___ ti.", "para", ["por", "a", "de"], "이 선물은 너를 위한 거야.", "받는 사람 → para"],
      ["El informe tiene que estar listo ___ el viernes.", "para", ["por", "hasta", "en"], "보고서는 금요일까지 끝나 있어야 해요.", "기한 → para"],
      ["Paseamos ___ el centro toda la tarde.", "por", ["para", "a", "hasta"], "오후 내내 시내를 거닐었어.", "장소를 통과·돌아다님 → por"],
      ["Salimos ___ Valencia mañana temprano.", "para", ["por", "en", "de"], "내일 일찍 발렌시아로 떠나요.", "목적지 방향 → para"],
      ["Te cambio mi bici ___ tu patinete.", "por", ["para", "con", "a"], "내 자전거랑 네 킥보드랑 바꾸자.", "교환 → por"],
      ["Compré el sofá ___ 200 euros.", "por", ["para", "de", "en"], "소파를 200유로에 샀어.", "가격 → por"],
      ["Te llamo ___ teléfono esta noche.", "por", ["para", "en", "con"], "오늘 밤에 전화할게.", "수단 → por"],
      ["___ lo general, cenamos a las nueve.", "Por", ["Para", "En", "De"], "보통 우리는 9시에 저녁을 먹어.", "por lo general = 대체로"],
      ["Todavía está todo ___ hacer.", "por", ["para", "a", "de"], "아직 다 해야 할 일이야.", "estar por + 원형 = 아직 안 된"],
      ["Trabaja tres días ___ semana.", "por", ["para", "a la", "en"], "그는 일주일에 3일 일해.", "빈도 → por semana"],
      ["El tren pasa ___ Zaragoza.", "por", ["para", "a", "en"], "그 기차는 사라고사를 지나가.", "경유 → por"],
      ["¿___ qué sirve este botón?", "Para", ["Por", "De", "A"], "이 버튼은 뭐에 쓰는 거야?", "용도 → para qué"],
      ["¿___ qué no viniste?", "Por", ["Para", "De", "A"], "왜 안 왔어?", "이유 → por qué"],
      ["No hay clase ___ la huelga.", "por", ["para", "de", "con"], "파업 때문에 수업이 없어요.", "원인 → por"],
      ["Me quedé en casa ___ descansar.", "para", ["por", "de", "a"], "쉬려고 집에 있었어.", "목적 → para"],
      ["Hablé con ella ___ dos horas.", "durante", ["para", "en", "a"], "그녀와 두 시간 동안 이야기했어.", "기간 → durante (por 도 가능)"],
      ["Voy a Sevilla ___ unos días.", "por", ["de", "a", "en"], "며칠 동안 세비야에 가.", "대략의 기간 → por / para 둘 다 쓰지만 여기서는 por"],
      ["___ fin llegó el verano.", "Por", ["Para", "En", "A"], "드디어 여름이 왔어.", "por fin = 드디어"],
      ["La ventana fue rota ___ el viento.", "por", ["para", "de", "con"], "창문이 바람에 깨졌어.", "원인·행위자 → por"],
      ["___ un niño de cinco años, lee muy bien.", "Para", ["Por", "Como", "De"], "다섯 살 아이치고 책을 아주 잘 읽어.", "para + 기준"],
      ["Lo dejamos ___ mañana.", "para", ["por", "a", "en"], "그건 내일로 미루자.", "미래의 시점 → para"],
      ["Muchas gracias ___ venir.", "por", ["para", "de", "a"], "와 줘서 정말 고마워.", "gracias por + 원형"],
      ["Vamos ___ aquí, es más corto.", "por", ["para", "de", "a"], "이쪽으로 가자, 더 가까워.", "길·경로 → por aquí"],
      ["Esta taza es ___ café.", "para", ["por", "con", "a"], "이 컵은 커피용이야.", "용도 → para"],
      ["Fui a la farmacia ___ aspirinas.", "por", ["para", "de", "a"], "약국에 아스피린 사러 갔어.", "ir por + 물건 = ~을 가지러"],
      ["Este tren va ___ Bilbao.", "para", ["por", "de", "en"], "이 기차는 빌바오행이에요.", "목적지 → para"],
      ["Lo cambié ___ uno más grande.", "por", ["para", "con", "a"], "더 큰 걸로 바꿨어.", "교환 → por"],
      ["___ ahora, todo va bien.", "Por", ["Para", "En", "A"], "지금으로서는 다 괜찮아.", "por ahora = 당분간은"],
      ["Necesito un vestido ___ la boda.", "para", ["por", "de", "a"], "결혼식에 입을 드레스가 필요해.", "용도·행사 → para"],
      ["Me preocupo mucho ___ mi hermano.", "por", ["para", "de", "con"], "남동생이 많이 걱정돼.", "preocuparse por"],
      ["___ suerte, no llovió.", "Por", ["Para", "De", "Con"], "다행히 비가 안 왔어.", "por suerte = 다행히"],
      ["___ cierto, ¿has visto a Laura?", "Por", ["Para", "De", "En"], "그건 그렇고, 라우라 봤어?", "por cierto = 그건 그렇고"],
    ]);
    items.push(...wr([
      ["Tengo que terminar esto ___ mañana.", ["para"], "이거 내일까지 끝내야 해.", "기한 → para"],
      ["Gracias ___ tu ayuda.", ["por"], "도와줘서 고마워.", "gracias por"],
      ["Ahorro dinero ___ viajar.", ["para"], "여행하려고 돈을 모아.", "목적 → para"],
      ["La novela fue escrita ___ una autora joven.", ["por"], "그 소설은 젊은 작가가 썼어요.", "행위자 → por"],
      ["Mandé las fotos ___ correo.", ["por"], "사진을 메일로 보냈어.", "수단 → por"],
      ["___ mí, el café sin azúcar.", ["Para", "para"], "나는 설탕 없는 커피로 할게.", "para mí"],
    ]));
    add("es-por-para-2", take(items, 50));
  }

  /* ===== 무인칭 se 와 수동 se ===== */
  {
    const items = [];
    const VERBS = {
      vender: ["vende", "venden", "팔아요"], alquilar: ["alquila", "alquilan", "세놓아요"], reparar: ["repara", "reparan", "수리해요"],
      necesitar: ["necesita", "necesitan", "구해요"], buscar: ["busca", "buscan", "찾고 있어요"], hablar: ["habla", "hablan", "써요"],
    };
    const PLACES = [["Aquí", "여기서는"], ["En esta tienda", "이 가게에서는"], ["En el barrio", "이 동네에서는"]];
    const NOUNS = [
      ["vender", "pisos", 1, "아파트"], ["vender", "pan", 0, "빵"], ["vender", "bicicletas", 1, "자전거"], ["vender", "ropa de segunda mano", 0, "중고 옷"], ["vender", "zapatos", 1, "신발"], ["vender", "un coche", 0, "차 한 대"],
      ["alquilar", "habitaciones", 1, "방"], ["alquilar", "un piso", 0, "아파트 한 채"], ["alquilar", "bicicletas", 1, "자전거"], ["alquilar", "coches", 1, "차"],
      ["reparar", "ordenadores", 1, "컴퓨터"], ["reparar", "relojes", 1, "시계"], ["reparar", "ropa", 0, "옷"], ["reparar", "móviles", 1, "휴대폰"],
      ["necesitar", "camareros", 1, "웨이터"], ["necesitar", "una cocinera", 0, "요리사"], ["necesitar", "un profesor de inglés", 0, "영어 선생님"], ["necesitar", "voluntarios", 1, "자원봉사자"],
      ["buscar", "un compañero de piso", 0, "룸메이트"], ["buscar", "dependientas", 1, "판매 직원"],
      ["hablar", "inglés", 0, "영어"], ["hablar", "varios idiomas", 1, "여러 언어"],
    ];
    NOUNS.forEach(([vb, n, pl, ko], i) => {
      const [s, p, kov] = VERBS[vb], [pl0, plko] = PLACES[i % 3];
      const r = pl ? p : s, w = pl ? s : p;
      const kos = vb === "necesitar" ? `${ko} 구해요.` : `${plko} ${josa(ko, "을", "를")} ${kov}.`;
      const q = vb === "necesitar" ? `Se ___ ${n}.` : `${pl0} se ___ ${n}.`;
      items.push(choice(q, kos, r, [w, vb, vb.replace(/(a|e)r$/, "$1mos")], `수동 se: 동사는 뒤 명사(${n})에 맞춰 ${pl ? "복수" : "단수"} → <b>${r}</b>`));
      if (i % 2) items.push(write(q + ` (${vb})`, kos, r, `<b>se ${r}</b> ${n}`));
    });
    items.push(...cur([
      ["En España ___ cena bastante tarde.", "se", ["le", "lo", "nos"], "스페인에서는 저녁을 꽤 늦게 먹어요.", "무인칭 se + 3인칭 단수"],
      ["¿___ puede pagar con tarjeta?", "Se", ["Le", "Lo", "Te"], "카드로 결제할 수 있나요?", "se puede = (일반적으로) ~할 수 있다"],
      ["Aquí no se ___ fumar.", "puede", ["pueden", "puedo", "poder"], "여기서는 담배 피우면 안 돼요.", "se + 원형 앞에서는 단수 puede"],
      ["¿Cómo se ___ \"gracias\" en coreano?", "dice", ["dicen", "dices", "decir"], "한국어로 '그라시아스'를 어떻게 말해요?", "무인칭 se dice"],
      ["Se ___ mucho en esta empresa.", "trabaja", ["trabajan", "trabajas", "trabajar"], "이 회사에서는 일을 많이 해요.", "목적어 없음 → 단수"],
      ["En este restaurante se ___ muy bien.", "come", ["comen", "comes", "comer"], "이 식당은 음식이 아주 맛있어요.", "se come bien = 잘 먹을 수 있다"],
      ["Se ___ a los ganadores el lunes.", "anunciará", ["anunciarán", "anunciaremos", "anunciar"], "우승자는 월요일에 발표됩니다.", "a + 사람 → 무인칭, 동사는 단수"],
      ["Se ___ las clases por la nieve.", "suspendieron", ["suspendió", "suspendimos", "suspender"], "눈 때문에 수업이 취소됐어요.", "las clases (복수) → suspendieron"],
      ["¿Dónde se ___ los billetes?", "compran", ["compra", "compramos", "comprar"], "표는 어디서 사요?", "los billetes → compran"],
      ["Se ___ que va a nevar.", "dice", ["dicen", "dices", "decimos"], "눈이 올 거라고들 해요.", "se dice que = ~라고들 한다"],
      ["En verano se ___ mucho helado.", "toma", ["toman", "tomas", "tomar"], "여름엔 아이스크림을 많이 먹어요.", "helado (단수) → toma"],
      ["Desde aquí se ___ las montañas.", "ven", ["ve", "vemos", "ver"], "여기서는 산들이 보여요.", "las montañas → ven"],
      ["Se ___ aparcar aquí.", "prohíbe", ["prohíben", "prohíbo", "prohibir"], "여기 주차 금지예요.", "se + 원형(aparcar) → 단수"],
      ["¿Cómo se ___ a la estación?", "va", ["van", "vas", "ir"], "역까지 어떻게 가요?", "무인칭 se va"],
    ]));
    add("es-se-impersonal", take(items, 50));
  }

  /* ===== 비교 표현 더 알기 ===== */
  {
    const items = [];
    const NUM = [["cien libros", "책이 백 권"], ["tres hermanos", "형제가 셋"], ["mil seguidores", "팔로워가 천 명"], ["veinte plantas", "화분이 스무 개"], ["dos coches", "차가 두 대"]];
    const WHO = [["Mi abuela", "우리 할머니는"], ["Pedro", "페드로는"], ["Mi vecina", "우리 옆집 사람은"]];
    NUM.forEach(([n, ko], i) => {
      const [w, wk] = WHO[i % 3];
      items.push(choice(`${w} tiene más ___ ${n}.`, `${wk} ${ko} 넘게 있어.`, "de", ["que", "de lo que", "como"], "숫자 앞 → <b>más de</b>"));
      items.push(choice(`${w} no tiene más ___ ${n}.`, `${wk} ${ko}밖에 없어.`, "que", ["de", "como", "del"], "no… más que + 숫자 = ~밖에 없다"));
      items.push(choice(`${w} tiene menos ___ ${n}.`, `${wk} ${ko}도 안 돼.`, "de", ["que", "como", "de lo que"], "숫자 앞 → menos de"));
    });
    items.push(...cur([
      ["Mi hermano es más alto ___ yo.", "que", ["de", "como", "de lo que"], "우리 형은 나보다 키가 커.", "사람 비교 → que"],
      ["El examen fue más fácil ___ pensaba.", "de lo que", ["que", "de", "como"], "시험이 생각보다 쉬웠어.", "절과 비교 → de lo que"],
      ["La película es mejor ___ esperaba.", "de lo que", ["que", "de", "del que"], "영화가 기대보다 좋아.", "de lo que + 동사"],
      ["Gasta más dinero ___ gana.", "del que", ["que", "de lo que", "de"], "그는 버는 것보다 돈을 더 써.", "명사(dinero) 비교 → del que"],
      ["Hay más gente ___ creíamos.", "de la que", ["que", "de lo que", "del que"], "생각보다 사람이 많아.", "gente (여성) → de la que"],
      ["___ más estudias, más aprendes.", "Cuanto", ["Mientras", "Tanto", "Como"], "공부할수록 더 많이 배워.", "cuanto más…, más…"],
      ["Cuanto más duermo, ___ cansado estoy.", "más", ["tanto", "mucho", "muy"], "자면 잘수록 더 피곤해.", "cuanto más…, más…"],
      ["Cuanto antes, ___.", "mejor", ["más bien", "más bueno", "bueno"], "빠를수록 좋아.", "cuanto antes, mejor"],
      ["Este café está ___.", "riquísimo", ["ricísimo", "muy riquísimo", "más rico"], "이 커피 정말 맛있어.", "rico → ri<b>qu</b>ísimo"],
      ["El viaje fue ___.", "larguísimo", ["largísimo", "muy larguísimo", "más largo"], "여행이 엄청 길었어.", "largo → lar<b>gu</b>ísimo"],
      ["Esta es ___ película del año.", "la mejor", ["la más buena", "mejor", "la más mejor"], "이게 올해 최고의 영화야.", "bueno → mejor → la mejor"],
      ["Es el chico ___ simpático de la clase.", "más", ["muy", "tan", "mejor"], "반에서 제일 친절한 남자애야.", "최상급: el más + 형용사 + de"],
      ["Es la ciudad más bonita ___ mundo.", "del", ["que el", "en el", "de lo"], "세상에서 가장 아름다운 도시야.", "최상급 범위 → de (del)"],
      ["Mi hermana es ___ que yo.", "mayor", ["más mayor", "más grande de", "mayor de"], "언니가 나보다 나이가 많아.", "나이 → mayor"],
      ["Este piso es ___ que el otro.", "peor", ["más malo de", "más peor", "peor de"], "이 집이 저 집보다 별로야.", "malo → peor"],
      ["Habla español ___ bien como tú.", "tan", ["tanto", "más", "muy"], "그는 너만큼 스페인어를 잘해.", "tan + 부사 + como"],
      ["No tengo ___ paciencia como tú.", "tanta", ["tanto", "tan", "tantas"], "난 너만큼 인내심이 없어.", "tanto + 명사에 일치: tanta paciencia"],
      ["Trabaja ___ como su padre.", "tanto", ["tan", "tanta", "más"], "그는 아버지만큼 일을 많이 해.", "동사 + tanto como"],
      ["Es ___ caro de lo que dicen.", "menos", ["menor", "tan", "tanto"], "사람들 말보다 덜 비싸.", "menos + 형용사 + de lo que"],
      ["Es ___ inteligente como su madre.", "tan", ["tanto", "tanta", "más"], "그는 엄마만큼 똑똑해.", "tan + 형용사 + como"],
      ["Llegó ___ tarde de lo normal.", "más", ["mucho", "tan", "tanto"], "평소보다 늦게 왔어.", "más… de lo normal"],
      ["Es la peor comida ___ he probado.", "que", ["de la que", "de", "como"], "내가 먹어 본 최악의 음식이야.", "최상급 + que + 절"],
    ]));
    items.push(...wr([
      ["Este piso es ___. (caro → 아주)", ["carísimo"], "이 집은 엄청 비싸요.", "caro → carísimo"],
      ["La sopa está ___. (rica → 아주)", ["riquísima"], "수프가 정말 맛있어.", "rica → riquísima"],
      ["El ejercicio es ___. (fácil → 아주)", ["facilísimo"], "그 문제는 아주 쉬워.", "fácil → facilísimo"],
      ["Estamos ___. (cansados → 아주)", ["cansadísimos"], "우리 완전 지쳤어.", "cansados → cansadísimos"],
      ["La película es ___. (buena → 아주)", ["buenísima"], "영화가 정말 좋아.", "buena → buenísima"],
      ["El examen fue más difícil ___ esperaba.", ["de lo que"], "시험이 예상보다 어려웠어.", "de lo que"],
      ["Tengo menos ___ diez euros.", ["de"], "10유로도 없어.", "숫자 앞 → de"],
      ["Mi casa es tan grande ___ la tuya.", ["como"], "우리 집은 너희 집만큼 커.", "tan… como"],
    ]));
    add("es-compar-2", take(items, 50));
  }

  /* =================== B2 =================== */

  /* ===== 접속법 과거 ===== */
  {
    const items = [];
    VP.forEach((x, i) => {
      const v = x.v, I = isub(v), S = isubSe(v);
      const p = per(P, i), q = P[1 + (i % 5)], r = per(P, i + 2);
      items.push(choice(`Carmen quería que ${p.es} ___ ${x.c}.`, `카르멘은 ${p.ga} ${x.ko}기를 바랐어.`, I[p.k], nb([v.ps[p.k], v.im[p.k], cond(v)[p.k]], I[p.k]), `주절이 과거 → 접속법 과거 <b>${I[p.k]}</b>`));
      items.push(choice(`Me encantaría que ${q.es} ___ ${x.c}.`, `${q.ga} ${nda(x.ko, x.adj)}면 정말 좋겠어.`, I[q.k], nb([v.ps[q.k], v.im[q.k], cond(v)[q.k]], I[q.k]), `조건법(encantaría) + que → 접속법 과거`));
      if (i % 2 === 0) items.push(choice(`Si ${r.es} ___ ${x.c}, todo sería más fácil.`, `${r.ga} ${nda(x.ko, x.adj)}면 모든 게 더 쉬울 텐데.`, I[r.k], nb([v.pr[r.k], v.ps[r.k], cond(v)[r.k]], I[r.k]), `현재와 반대 가정 → si + 접속법 과거`));
      else items.push(write(`Ojalá ${r.es} ___ ${x.c}. (${v.inf}, 접속법 과거)`, `${r.ga} ${nda(x.ko, x.adj)}면 좋을 텐데.`, [I[r.k], S[r.k]], `<b>${I[r.k]}</b> (${S[r.k]})`));
    });
    items.push(...cur([
      ["Si ___ tú, no lo haría.", "fuera", ["sería", "sea", "era"], "내가 너라면 안 할 거야.", "ser → fuera"],
      ["Me pidió que le ___ un favor.", "hiciera", ["haga", "haría", "hacía"], "그가 나에게 부탁을 들어 달라고 했어.", "hacer → hicieron → hiciera"],
      ["Habla como si lo ___ todo.", "supiera", ["sabe", "sepa", "sabría"], "그는 다 아는 것처럼 말해.", "como si + 항상 접속법 과거"],
      ["No era necesario que ___.", "vinieras", ["vengas", "vendrías", "venías"], "네가 올 필요는 없었어.", "과거 주절 → vinieras"],
      ["Quisiera ___ con el director.", "hablar", ["hablara", "hable", "hablaría"], "부장님과 이야기하고 싶은데요.", "quisiera + 원형 = 정중한 바람"],
      ["Les dije que no ___ tarde.", "llegaran", ["lleguen", "llegarían", "llegaban"], "그들에게 늦지 말라고 했어.", "decir (명령 전달) + que + 접속법 과거"],
      ["Ojalá ___ más vacaciones.", "tuviéramos", ["tuvieramos", "tendríamos", "teníamos"], "휴가가 더 많으면 좋을 텐데.", "nosotros형은 강세: tuviéramos"],
      ["Buscaba a alguien que ___ chino.", "hablara", ["habla", "hable", "hablaría"], "중국어 하는 사람을 찾고 있었어.", "과거 + 미지의 대상 → 접속법 과거"],
      ["Me sorprendió que no ___ nadie.", "hubiera", ["haya", "había", "habría"], "아무도 없어서 놀랐어.", "haber → hubiera"],
      ["Te lo expliqué para que lo ___.", "entendieras", ["entiendas", "entenderías", "entendías"], "네가 이해하라고 설명해 줬잖아.", "과거 + para que → 접속법 과거"],
      ["Era importante que todos ___ allí.", "estuvieran", ["estén", "estarían", "estaban"], "모두가 거기 있는 게 중요했어.", "estar → estuvieran"],
      ["Me gustaría que me ___ más a menudo.", "llamaras", ["llames", "llamarías", "llamabas"], "네가 나한테 더 자주 전화해 주면 좋겠어.", "me gustaría que + 접속법 과거"],
    ]));
    items.push(...wr([
      ["Si ___ dinero, viajaría por el mundo. (tener, yo)", ["tuviera", "tuviese"], "돈이 있다면 세계 여행을 할 텐데.", "tener → tuviera"],
      ["Me pidieron que ___ temprano. (ir, yo)", ["fuera", "fuese"], "일찍 가 달라고 했어.", "ir → fuera"],
      ["Ojalá ___ la verdad. (decir, ellos)", ["dijeran", "dijesen"], "그들이 진실을 말한다면 좋을 텐데.", "decir → dijeran"],
    ]));
    add("es-b2-subj-imperf", take(items, 60));
  }

  /* ===== 조건문 1·2·3형 ===== */
  {
    const items = [];
    VP.forEach((x, i) => {
      const v = x.v, I = isub(v);
      const p = per(P, i), q = per(P, i + 2), r = per(P, i + 4);
      items.push(choice(`Si ${p.es} ___ ${x.c}, todo irá bien.`, `${p.ga} ${myeon(x.ko)} 다 잘될 거야.`, v.pr[p.k], nb([v.ps[p.k], fut(v)[p.k], I[p.k]], v.pr[p.k]), `1형 (실현 가능): si + <b>직설법 현재</b> (si 뒤에 미래·접속법 현재 ✗)`));
      items.push(choice(`Si ${q.es} ___ ${x.c}, todo iría mejor.`, `${q.ga} ${nda(x.ko, x.adj)}면 다 더 잘될 텐데.`, I[q.k], nb([v.pr[q.k], cond(v)[q.k], v.ps[q.k]], I[q.k]), `2형 (현재 반대): si + <b>접속법 과거</b>`));
      if (x.tag === "p") {
        const h = comp("is", v, r.k);
        items.push(choice(`Si ${r.es} ___ ${x.c}, todo habría salido mejor.`, `${r.ga} ${kpx(x.kp, "더라면")} 모든 게 더 잘됐을 텐데.`, h, nb([comp("co", v, r.k), comp("im", v, r.k), I[r.k]], h), `3형 (과거 반대): si + <b>hubiera + 과거분사</b>`));
        if (i % 2) items.push(write(`Si ${r.es} ___ ${x.c}, no estaríamos así. (${v.inf}, 3형)`, `${r.ga} ${kpx(x.kp, "더라면")} 우리가 이러고 있지 않을 텐데.`, [h, comp("ise", v, r.k)], `<b>${h}</b>`));
      }
    });
    items.push(...cur([
      ["Si me ayudas, lo ___ hoy.", "terminaremos", ["terminaríamos", "terminemos", "habríamos terminado"], "네가 도와주면 오늘 끝낼 거야.", "1형 결과 → 미래"],
      ["Si tuviera coche, te ___ a casa.", "llevaría", ["llevaré", "lleve", "habría llevado"], "차가 있으면 집에 데려다줄 텐데.", "2형 결과 → 조건법"],
      ["Si hubieras venido, te ___.", "habrías divertido", ["divertirías", "divertirás", "hubieras divertido"], "왔더라면 재밌었을 텐데.", "3형 결과 → habría + 과거분사"],
      ["Si hace buen tiempo, ___ a la playa.", "vamos", ["iríamos", "fuéramos", "habíamos ido"], "날씨 좋으면 해변에 가자.", "1형: 결과에 현재도 가능"],
      ["Si tienes tiempo, ___.", "llámame", ["me llamarías", "me llamaras", "llamarme"], "시간 있으면 전화해.", "1형 결과에 명령도 가능 → llámame"],
      ["Si ___ más cuidado, no habría pasado nada.", "hubiéramos tenido", ["habríamos tenido", "tuviéramos tenido", "tendríamos"], "더 조심했더라면 아무 일도 없었을 텐데.", "3형 si절"],
      ["Si no ___ tan tarde, saldría contigo.", "fuera", ["sería", "es", "sea"], "너무 늦지 않았으면 너랑 나갈 텐데.", "2형: si + fuera"],
      ["Si hubiera estudiado medicina, ahora ___ médica.", "sería", ["habría sido", "fuera", "seré"], "의대를 갔더라면 지금 의사일 텐데.", "혼합형: 과거 조건 → 현재 결과(sería)"],
      ["De ___ sabido, no habría venido.", "haber", ["haya", "hubiera", "habría"], "알았더라면 안 왔을 거야.", "de + haber + 과거분사 = si hubiera…"],
      ["Si llueve, el partido ___.", "se suspenderá", ["se suspendería", "se suspenda", "se suspendiera"], "비가 오면 경기는 취소될 거야.", "1형 → 미래"],
      ["Si yo ___ en tu lugar, aceptaría el trabajo.", "estuviera", ["estaría", "esté", "estoy"], "내가 너라면 그 일을 받아들일 거야.", "2형 si절"],
      ["¿Qué harías si ___ la lotería?", "ganaras", ["ganarías", "ganes", "ganabas"], "복권에 당첨되면 뭐 할 거야?", "2형 si절"],
    ]));
    add("es-b2-condicionales", take(items, 60));
  }

  /* ===== 접속법 현재완료 ===== */
  {
    const items = [];
    PUN.forEach((x, i) => {
      const v = x.v, p = P[1 + (i % 5)], q = per(P, i + 2), r = P[1 + ((i + 3) % 5)];
      const a = comp("ps", v, p.k), b = comp("ps", v, q.k), c = comp("ps", v, r.k);
      items.push(choice(`Espero que ${p.es} ya ___ ${x.c}.`, `${p.ga} 이미 ${kpx(x.kp, "기를")} 바라.`, a, nb([comp("pr", v, p.k), comp("is", v, p.k), comp("im", v, p.k)], a), `esperar que + 이미 끝났을 일 → <b>haya + 과거분사</b>`));
      items.push(choice(`Es posible que ${q.es} ya ___ ${x.c}.`, `${q.ga} 이미 ${kpx(x.kp, "을지도")} 몰라.`, b, nb([comp("pr", v, q.k), comp("fu", v, q.k), comp("im", v, q.k)], b), `es posible que → <b>${b}</b>`));
      if (i % 2) items.push(write(`Me alegro de que ${r.es} ___ ${x.c}. (${v.inf})`, `${r.ga} ${kpx(x.kp, "다니")} 기뻐.`, c, `감정 + que → <b>${c}</b>`));
    });
    items.push(...cur([
      ["Espero que te ___ bien el viaje.", "haya ido", ["ha ido", "hubiera ido", "habrá ido"], "여행 잘 다녀왔기를 바라.", "ir → haya ido"],
      ["No creo que lo ___ a propósito.", "haya hecho", ["ha hecho", "haya hacido", "habrá hecho"], "그가 일부러 그런 것 같진 않아.", "hacer → hecho"],
      ["Es raro que Ana no ___ todavía.", "haya llamado", ["ha llamado", "llamó", "había llamado"], "아나가 아직 전화 안 한 게 이상해.", "es raro que → 접속법"],
      ["Me alegro de que ___ el examen.", "hayas aprobado", ["has aprobado", "hayas aprobada", "aprobaste"], "시험 붙었다니 기뻐.", "감정 + 완료 → hayas aprobado"],
      ["Cuando ___ terminado, avísame.", "hayas", ["has", "habrás", "hubieras"], "다 끝나면 알려 줘.", "cuando + 미래의 완료 → hayas terminado"],
      ["Es una pena que no ___ venir.", "hayáis podido", ["habéis podido", "hayáis podiendo", "pudisteis"], "너희가 못 왔다니 아쉬워.", "es una pena que → 접속법"],
      ["Dudo que ___ la carta todavía.", "hayan recibido", ["han recibido", "recibieron", "habían recibido"], "그들이 아직 편지를 받았을 것 같지 않아.", "dudar que → 접속법"],
      ["No hay nadie que ___ ese libro.", "haya leído", ["ha leído", "había leído", "haya leyendo"], "그 책을 읽은 사람이 아무도 없어.", "nadie que → 접속법"],
      ["Siento que ___ que esperar tanto.", "hayas tenido", ["has tenido", "tengas tenido", "habrás tenido"], "그렇게 오래 기다리게 해서 미안해.", "sentir que → 접속법"],
      ["Quizás ya ___ el tren.", "haya salido", ["ha saliendo", "habría salir", "haya salir"], "어쩌면 기차가 이미 떠났을지도 몰라.", "quizás + 접속법 완료"],
    ]));
    items.push(...wr([
      ["Espero que ___ bien. (dormir, tú)", ["hayas dormido"], "잘 잤기를 바라.", "hayas dormido"],
      ["Me molesta que nadie me lo ___. (decir)", ["haya dicho"], "아무도 나한테 말 안 해 준 게 짜증 나.", "decir → dicho"],
      ["Ojalá ___ a tiempo. (llegar, ellos)", ["hayan llegado"], "그들이 제때 도착했으면 좋겠다.", "hayan llegado"],
    ]));
    add("es-b2-subj-perf", take(items, 55));
  }

  /* ===== 시간절의 접속법 ===== */
  {
    const items = [];
    VP.filter((x) => !["vivir", "tener", "trabajar", "estudiar"].includes(x.v.inf)).forEach((x, i) => {
      const v = x.v, p = per(P3, i), q = per(P3, i + 1), r = per(P3, i + 2);
      items.push(choice(`Avísame cuando ${p.es} ___ ${x.c}.`, `${p.ga} ${myeon(x.ko)} 알려 줘.`, v.ps[p.k], nb([v.pr[p.k], fut(v)[p.k], v.im[p.k]], v.ps[p.k]), `cuando + 앞으로의 일 → <b>접속법</b> (미래형 ✗)`));
      if (i % 2 === 0) items.push(choice(`Cuando ${q.es} ___ ${x.c}, todo va mejor.`, `${q.ga} ${myeon(x.ko)} 늘 모든 게 더 잘 돼.`, v.pr[q.k], nb([v.ps[q.k], fut(v)[q.k], isub(v)[q.k]], v.pr[q.k]), `cuando + 반복되는 일 → <b>직설법</b>`));
      else items.push(choice(`Antes de que ${q.es} ___ ${x.c}, tenemos que hablar.`, `${q.ga} ${x.ko}기 전에 우리 얘기 좀 해야 해.`, v.ps[q.k], nb([v.pr[q.k], v.inf, fut(v)[q.k]], v.ps[q.k]), `antes de que + 항상 접속법`));
      if (x.tag === "p") {
        if (i % 2) items.push(choice(`Cuando ${r.es} ___ ${x.c}, todos se alegraron.`, `${r.ga} ${kpx(x.kp, "을 때")} 모두 기뻐했어.`, v.pf[r.k], nb([v.ps[r.k], fut(v)[r.k], isub(v)[r.k]], v.pf[r.k]), `이미 일어난 일 → <b>직설법 과거</b>`));
        else items.push(write(`En cuanto ${r.es} ___ ${x.c}, nos vamos. (${v.inf})`, `${r.ga} ${x.ko}자마자 우리 출발하자.`, v.ps[r.k], `en cuanto + 미래 → <b>${v.ps[r.k]}</b>`));
      }
    });
    items.push(...cur([
      ["Te llamo en cuanto ___ a casa.", "llegue", ["llego", "llegaré", "llegara"], "집에 도착하자마자 전화할게.", "en cuanto + 미래 → 접속법"],
      ["Siempre me llama cuando ___ a casa.", "llega", ["llegue", "llegará", "llegara"], "그는 집에 오면 늘 나한테 전화해.", "습관 → 직설법"],
      ["Me fui antes de que ___ la película.", "terminara", ["termine", "terminó", "terminaría"], "영화가 끝나기 전에 나왔어.", "과거 → antes de que + 접속법 과거"],
      ["Me iré después de ___.", "cenar", ["que ceno", "cene", "cenaré"], "저녁 먹고 갈게.", "주어가 같으면 después de + 원형"],
      ["Me iré después de que ___ los niños.", "cenen", ["cenan", "cenarán", "cenar"], "아이들이 저녁을 먹은 뒤에 갈게.", "주어 다름 + 미래 → 접속법"],
      ["Hasta que no ___ la verdad, no me iré.", "me digas", ["me dices", "me dirás", "decirme"], "진실을 말해 주기 전엔 안 갈 거야.", "hasta que + 미래 → 접속법"],
      ["Esperamos hasta que ___ la lluvia.", "paró", ["pare", "parará", "parara"], "비가 그칠 때까지 기다렸어.", "과거의 사실 → 직설법"],
      ["Mientras ___ en esta casa, harás lo que yo diga.", "vivas", ["vives", "vivirás", "vivías"], "이 집에 사는 동안은 내 말대로 해.", "mientras + 미래(~하는 한) → 접속법"],
      ["Cuando ___ mayor, quiero ser astronauta.", "sea", ["soy", "seré", "sería"], "커서 우주비행사가 되고 싶어.", "cuando + 미래 → sea"],
      ["Cuando ___ niño, quería ser astronauta.", "era", ["sea", "fuera", "seré"], "어렸을 때 우주비행사가 되고 싶었어.", "과거 → 직설법 era"],
      ["Tan pronto como ___ algo, te lo diré.", "sepa", ["sé", "sabré", "supiera"], "뭔가 알게 되면 바로 말해 줄게.", "tan pronto como + 미래 → 접속법"],
      ["Desde que ___ a Madrid, estoy más contenta.", "vine", ["venga", "vendré", "viniera"], "마드리드에 온 뒤로 더 행복해.", "desde que + 과거 사실 → 직설법"],
    ]));
    add("es-b2-temporales", take(items, 58));
  }

  /* ===== 양보절 aunque ===== */
  {
    const items = [];
    const IND = ["comer", "llegar", "trabajar", "estudiar", "hacer", "salir", "decir", "tener", "dormir", "volver", "llamar", "poner", "pedir"];
    VP.forEach((x, i) => {
      const v = x.v, p = per(P3, i), q = per(P, i + 1);
      items.push(choice(`Aunque ${q.es} ___ ${x.c}, no cambiará nada.`, `${q.ga} ${x.ko}더라도 아무것도 바뀌지 않을 거야.`, v.ps[q.k], nb([v.pr[q.k], fut(v)[q.k], v.im[q.k]], v.ps[q.k]), `가정·상관없음 (~하더라도) → <b>접속법</b>`));
      if (IND.includes(v.inf)) {
        items.push(choice(`Aunque ${p.es} ___ ${x.c}, nadie lo nota.`, `${p.ga} ${x.ko}지만 아무도 몰라.`, v.pr[p.k], nb([v.ps[p.k], fut(v)[p.k], isub(v)[p.k]], v.pr[p.k]), `사실로 인정 (~하지만) → <b>직설법</b>`));
        items.push(write(`Aunque ${p.es} ___ ${x.c}, seguiremos igual. (${v.inf}, ~하더라도)`, `${p.ga} ${x.ko}더라도 우리는 그대로 할 거야.`, v.ps[p.k], `<b>${v.ps[p.k]}</b>`));
      }
    });
    items.push(...cur([
      ["Aunque ___ mucho, no está cansado.", "trabaja", ["trabaje", "trabajará", "trabajara"], "그는 일을 많이 하지만 피곤해하지 않아.", "사실 → 직설법"],
      ["Aunque ___ mañana, iremos de excursión.", "llueva", ["llueve", "lloverá", "llover"], "내일 비가 오더라도 소풍 갈 거야.", "아직 모르는 일 → 접속법"],
      ["Aunque ___ millonario, no me casaría con él.", "fuera", ["es", "sea", "sería"], "그가 백만장자라 해도 결혼 안 할 거야.", "비현실 가정 → 접속법 과거"],
      ["___ estar cansada, fue a clase.", "A pesar de", ["Aunque", "Sin embargo", "Por eso"], "피곤했는데도 수업에 갔어.", "a pesar de + 원형"],
      ["A pesar de que ___ frío, salimos.", "hacía", ["haga", "hará", "hiciera"], "추웠는데도 우리는 나갔어.", "a pesar de que + 사실 → 직설법"],
      ["Estudia mucho; ___, suspende a menudo.", "sin embargo", ["aunque", "a pesar de", "porque"], "공부를 많이 해. 그런데도 자주 떨어져.", "sin embargo = 그런데도"],
      ["Por mucho que ___, no lo entiendo.", "lo intente", ["lo intento", "lo intentaré", "intentarlo"], "아무리 해 봐도 이해가 안 돼.", "por mucho que + 접속법"],
      ["Por más que ___, no te creerá.", "insistas", ["insistes", "insistirás", "insistir"], "네가 아무리 우겨도 그는 안 믿을 거야.", "por más que + 접속법"],
      ["Aun ___ cansado, terminó el trabajo.", "estando", ["estar", "esté", "estado"], "피곤한데도 그는 일을 끝냈어.", "aun + 현재분사 = ~인데도"],
      ["Aunque me lo ___, no lo creería.", "juraras", ["juras", "jures", "jurarías"], "네가 맹세한다 해도 안 믿을 거야.", "비현실 → 접속법 과거"],
      ["Aunque ___ de Madrid, nunca ha visto el Prado.", "es", ["sea", "fuera", "será"], "그는 마드리드 출신인데도 프라도 미술관을 본 적이 없어.", "사실 → 직설법"],
      ["Iré aunque no me ___.", "inviten", ["invitan", "invitarán", "invitar"], "초대 안 해도 갈 거야.", "상관없음 → 접속법"],
    ]));
    add("es-b2-aunque", take(items, 58));
  }

  /* ===== 간접화법 ===== */
  {
    const items = [];
    const IMPOK = ["hablar", "comer", "llegar", "trabajar", "estudiar", "escribir", "leer", "venir", "tener", "hacer", "salir", "decir", "ir", "volver", "dormir", "pedir", "ver", "traer", "poner", "comprar", "llamar", "terminar", "abrir"];
    VP.forEach((x, i) => {
      const v = x.v, I = isub(v);
      const pick = i % 4;
      if (pick === 0 || !x.tag) {
        items.push(choice(`Luis: «${capS(v.pr[0])} ${x.c}.» → Luis dijo que ___ ${x.c}.`, `루이스는 ${nda(x.ko, x.adj)}고 말했어.`, v.im[2], nb([v.pr[2], v.im[0], v.ps[2]], v.im[2]), `현재 → 과거 보고: 현재형 → <b>불완료 과거</b>`));
      }
      if (pick === 1 || pick === 3) {
        items.push(choice(`Luis: «${capS(fut(v)[0])} ${x.c}.» → Luis dijo que ___ ${x.c}.`, `루이스는 ${eul(x.ko)} 거라고 말했어.`, cond(v)[2], nb([fut(v)[2], I[2], v.im[2]], cond(v)[2]), `미래형 → <b>조건법</b>`));
      }
      if (x.tag === "p") {
        const h = comp("im", v, 2);
        items.push(choice(`Luis: «Ayer ${v.pf[0]} ${x.c}.» → Luis dijo que el día anterior ___ ${x.c}.`, `루이스는 전날 ${kpx(x.kp, "다고")} 말했어.`, h, nb([comp("pr", v, 2), v.pf[0], comp("co", v, 2)], h), `단순과거 → <b>과거완료</b> (había + 과거분사)`));
      }
      if (IMPOK.includes(v.inf)) {
        const imp = v.imp;
        items.push(choice(`Ana me dijo: «¡${capS(imp)} ${x.c}!» → Ana me pidió que ___ ${x.c}.`, `아나는 나에게 ${rago(x.ko)} 했어.`, I[0], nb([v.ps[0], v.im[0], cond(v)[0]], I[0]), `과거의 부탁·명령 → que + <b>접속법 과거</b>`));
        if (i % 3 === 0) items.push(write(`Mi madre nos dijo que ___ ${x.c}. (${v.inf}, 명령 전달)`, `엄마는 우리에게 ${rago(x.ko)} 하셨어.`, [I[3], isubSe(v)[3]], `<b>${I[3]}</b>`));
      }
    });
    items.push(...cur([
      ["«Estoy cansada.» → Dijo que ___ cansada.", "estaba", ["está", "estuviera", "esté"], "그녀는 피곤하다고 했어.", "está → estaba"],
      ["«He perdido el móvil.» → Dijo que ___ el móvil.", "había perdido", ["ha perdido", "perdía", "haya perdido"], "그는 휴대폰을 잃어버렸다고 했어.", "현재완료 → 과거완료"],
      ["«Vuelvo mañana.» → Dijo que volvía ___.", "al día siguiente", ["mañana mismo", "ayer", "el día anterior"], "그는 다음 날 돌아온다고 했어.", "mañana → al día siguiente"],
      ["«Vivo aquí.» → Dijo que vivía ___.", "allí", ["aquí mismo", "acá", "este"], "그는 거기 산다고 했어.", "aquí → allí"],
      ["«¿Tienes hambre?» → Me preguntó ___ tenía hambre.", "si", ["que", "qué", "como"], "그는 나한테 배고프냐고 물었어.", "예/아니오 질문 → si"],
      ["«¿Dónde vives?» → Me preguntó ___ vivía.", "dónde", ["si", "que", "donde que"], "그는 나한테 어디 사는지 물었어.", "의문사는 그대로 (강세 유지)"],
      ["«Ven a las ocho.» → Me dijo que ___ a las ocho.", "fuera", ["vaya", "iba", "ven"], "그는 나한테 8시에 오라고 했어. (장소가 바뀜)", "venir → (화자 입장 바뀌면) ir → fuera"],
      ["«No toquéis nada.» → Nos pidió que no ___ nada.", "tocáramos", ["toquemos", "tocábamos", "tocaríamos"], "그는 우리에게 아무것도 만지지 말라고 했어.", "과거 부탁 → 접속법 과거"],
      ["«Este libro es mío.» → Dijo que ___ libro era suyo.", "ese", ["este", "esto", "aquel mío"], "그는 그 책이 자기 거라고 했어.", "este → ese/aquel"],
      ["Me dice que ___ mañana. (현재 보고)", "vendrá", ["vendría", "viniera", "venía"], "그는 내일 온다고 해.", "보고 동사가 현재면 시제 그대로"],
    ]));
    add("es-b2-estilo-ind", take(items, 58));
  }

  /* ===== 수동태 ===== */
  {
    const items = [];
    const PAS = [
      ["El puente", "m", 0, "construido", "construir", "en 1890", "그 다리는 1890년에 지어졌어요."],
      ["La novela", "f", 0, "escrito", "escribir", "por una autora joven", "그 소설은 젊은 작가가 썼어요."],
      ["Los cuadros", "m", 1, "pintado", "pintar", "por el mismo artista", "그 그림들은 같은 화가가 그렸어요."],
      ["Las cartas", "f", 1, "enviado", "enviar", "ayer", "편지들은 어제 발송됐어요."],
      ["El ladrón", "m", 0, "detenido", "detener", "por la policía", "도둑은 경찰에게 체포됐어요."],
      ["La ley", "f", 0, "aprobado", "aprobar", "por el Parlamento", "그 법은 의회에서 통과됐어요."],
      ["Los premios", "m", 1, "entregado", "entregar", "por la alcaldesa", "상은 시장님이 수여했어요."],
      ["Las casas", "f", 1, "destruido", "destruir", "por el terremoto", "집들은 지진으로 무너졌어요."],
      ["El museo", "m", 0, "inaugurado", "inaugurar", "en 2010", "그 박물관은 2010년에 개관했어요."],
      ["La canción", "f", 0, "compuesto", "componer", "por dos hermanos", "그 노래는 두 형제가 만들었어요."],
      ["Los documentos", "m", 1, "firmado", "firmar", "por los dos directores", "서류는 두 대표가 서명했어요."],
      ["Las fotos", "f", 1, "hecho", "hacer", "por mi hermana", "사진들은 우리 언니가 찍었어요."],
      ["El edificio", "m", 0, "diseñado", "diseñar", "por un arquitecto famoso", "그 건물은 유명한 건축가가 설계했어요."],
      ["La reunión", "f", 0, "cancelado", "cancelar", "a última hora", "회의는 막판에 취소됐어요."],
      ["Los ganadores", "m", 1, "elegido", "elegir", "por el público", "우승자들은 관객이 뽑았어요."],
      ["Las ventanas", "f", 1, "abierto", "abrir", "por el portero", "창문들은 관리인이 열었어요."],
      ["El libro", "m", 0, "traducido", "traducir", "a veinte idiomas", "그 책은 20개 언어로 번역됐어요."],
      ["La película", "f", 0, "rodado", "rodar", "en Granada", "그 영화는 그라나다에서 촬영됐어요."],
      ["Los platos", "m", 1, "preparado", "preparar", "por el chef", "요리들은 셰프가 준비했어요."],
      ["Las entradas", "f", 1, "vendido", "vender", "en una hora", "표는 한 시간 만에 팔렸어요."],
      ["El acuerdo", "m", 0, "roto", "romper", "por una de las partes", "합의는 한쪽이 깼어요."],
      ["La noticia", "f", 0, "descubierto", "descubrir", "por un periodista", "그 소식은 한 기자가 밝혀냈어요."],
    ];
    const ag = (pp, g, n) => pp.slice(0, -1) + (g === "f" ? "a" : "o") + (n ? "s" : "");
    PAS.forEach(([s, g, n, pp, inf, c, ko], i) => {
      const r = ag(pp, g, n), aux = n ? "fueron" : "fue";
      const all = [ag(pp, "m", 0), ag(pp, "f", 0), ag(pp, "m", 1), ag(pp, "f", 1)];
      items.push(choice(`${s} ${aux} ___ ${c}.`, ko, r, nb(all, r), `ser + 과거분사, 주어(${s.toLowerCase()})에 성·수 일치 → <b>${r}</b>`));
      items.push(choice(`${s} ___ ${ag(pp, g, n)} ${c}.`, ko, aux, nb(n ? ["fue", "fueron", "estuvieron", "habían"] : ["fueron", "fue", "estuvo", "había"], aux).slice(0, 3), `수동태 → ser (${n ? "복수 fueron" : "단수 fue"})`));
      if (i % 2) items.push(write(`${s} ${aux} ___ ${c}. (${inf})`, ko, r, `<b>${r}</b>`));
    });
    items.push(...cur([
      ["La tienda ya ___ cerrada cuando llegamos.", "estaba", ["era", "fue", "había"], "우리가 도착했을 때 가게는 이미 닫혀 있었어.", "결과 상태 → estar + 과거분사"],
      ["La tienda ___ cerrada por la policía.", "fue", ["estuvo", "estaba", "había"], "가게는 경찰에 의해 폐쇄됐어.", "행위(by~) → ser + 과거분사"],
      ["Las ventanas ___ abiertas todo el día.", "están", ["son", "fueron", "han"], "창문은 하루 종일 열려 있어.", "상태 → estar"],
      ["En esta tienda ___ venden libros antiguos.", "se", ["son", "están", "le"], "이 가게는 고서를 팔아요.", "일상 회화에서는 수동 se 가 더 자연스러워요"],
      ["El cuadro ___ restaurado el año pasado.", "fue", ["está", "estaba", "es siendo"], "그 그림은 작년에 복원됐어요.", "과거의 행위 → fue"],
      ["La cena ya ___ preparada.", "está", ["es", "fue", "ha"], "저녁 준비 다 됐어.", "결과 상태 → está"],
      ["El ganador ___ anunciado mañana.", "será", ["estará", "es", "fue"], "우승자는 내일 발표될 거예요.", "미래 수동 → será + 과거분사"],
      ["Los resultados todavía no ___ publicados.", "han sido", ["han estado", "son", "fueron sido"], "결과는 아직 발표되지 않았어요.", "현재완료 수동 → han sido"],
    ]));
    add("es-b2-pasiva", take(items, 58));
  }

  /* ===== 동사 우언법 ===== */
  {
    const items = [];
    const PP = [{ es: "yo", nun: "나는", k: 0 }, { es: "tú", nun: "너는", k: 1 }, { es: "Marta", nun: "마르타는", k: 2 }, { es: "nosotros", nun: "우리는", k: 3 }, { es: "vosotros", nun: "너희는", k: 4 }, { es: "mis primos", nun: "내 사촌들은", k: 5 }];
    const LLEVAR = sp("llevo llevas lleva llevamos lleváis llevan"), SEGUIR = sp("sigo sigues sigue seguimos seguís siguen");
    const ACT = [
      ["estudiar", "estudiando", "español", "스페인어를 공부하", ["dos años", "2년"]], ["vivir", "viviendo", "en Sevilla", "세비야에 살", ["tres años", "3년"]],
      ["trabajar", "trabajando", "aquí", "여기서 일하", ["seis meses", "6개월"]], ["esperar", "esperando", "el autobús", "버스를 기다리", ["veinte minutos", "20분"]],
      ["hacer", "haciendo", "yoga", "요가를 하", ["un año", "1년"]], ["tocar", "tocando", "la guitarra", "기타를 치", ["diez años", "10년"]],
      ["buscar", "buscando", "piso", "집을 구하", ["dos meses", "두 달"]], ["leer", "leyendo", "esta novela", "이 소설을 읽", ["una semana", "일주일"]],
    ];
    ACT.forEach(([inf, ger, c, ko, [t, tk]], i) => {
      [0, 3].forEach((j) => {
        const p = PP[(i + j) % 6];
        items.push(choice(`${capS(p.es)} ${LLEVAR[p.k]} ${t} ___ ${c}.`, `${p.nun} ${tk}째 ${ko}고 있어.`, ger, [inf, "a " + inf, "de " + inf], `llevar + 기간 + <b>현재분사</b> = ~째 ~하고 있다`));
      });
      const q = PP[(i + 1) % 6];
      items.push(choice(`${capS(q.es)} ${SEGUIR[q.k]} ___ ${c}.`, `${q.nun} 아직도 ${ko}고 있어.`, ger, [inf, "a " + inf, "de " + inf], `seguir + 현재분사 = 계속 ~하다`));
      items.push(write(`${capS(q.es)} ${LLEVAR[q.k]} ${t} ___ ${c}. (${inf})`, `${q.nun} ${tk}째 ${ko}고 있어.`, ger, `<b>${ger}</b>`));
    });
    const ACT2 = [
      ["estudiar español", "스페인어를 공부하", "스페인어를 공부했어"], ["leer este libro", "이 책을 읽", "이 책을 읽었어"], ["hacer yoga", "요가를 하", "요가를 했어"],
      ["ver esa serie", "그 드라마를 보", "그 드라마를 봤어"], ["tocar la guitarra", "기타를 치", "기타를 쳤어"], ["comer carne", "고기를 먹", "고기를 먹었어"], ["escribir poemas", "시를 쓰", "시를 썼어"],
    ];
    const AUX = { acabar: sp("acabo acabas acaba acabamos acabáis acaban"), volver: sp("volví volviste volvió volvimos volvisteis volvieron"), dejar: sp("dejé dejaste dejó dejamos dejasteis dejaron"), empezar: sp("empecé empezaste empezó empezamos empezasteis empezaron") };
    const KO = { acabar: (p, x) => `${p.nun} 방금 ${x[2]}.`, volver: (p, x) => `${p.nun} 다시 ${x[2]}.`, dejar: (p, x) => `${p.nun} ${x[1]}는 걸 그만뒀어.`, empezar: (p, x) => `${p.nun} ${x[1]}기 시작했어.` };
    const PREP = { acabar: "de", volver: "a", dejar: "de", empezar: "a" };
    ACT2.forEach((x, i) => {
      ["acabar", "volver", "dejar", "empezar"].forEach((a, j) => {
        if ((i + j) % 2) return;
        const p = PP[(i + j) % 6];
        const opt = (b) => AUX[b][p.k] + " " + PREP[b];
        items.push(choice(`${capS(p.es)} ___ ${x[0]}.`, KO[a](p, x), opt(a), ["acabar", "volver", "dejar", "empezar"].map(opt), `${a} ${PREP[a]} + 원형`));
      });
    });
    items.push(...cur([
      ["Acabo ___ llegar a casa.", "de", ["a", "por", "en"], "방금 집에 도착했어.", "acabar de + 원형 = 방금 ~했다"],
      ["Mañana vuelvo ___ intentarlo.", "a", ["de", "en", "por"], "내일 다시 해 볼게.", "volver a + 원형 = 다시 ~하다"],
      ["He dejado ___ fumar.", "de", ["a", "por", "en"], "담배를 끊었어.", "dejar de + 원형 = 그만두다"],
      ["De repente se puso ___ llorar.", "a", ["de", "en", "por"], "갑자기 울기 시작했어.", "ponerse a + 원형 = (갑자기) ~하기 시작하다"],
      ["Tienes ___ descansar más.", "que", ["de", "a", "por"], "너는 더 쉬어야 해.", "tener que + 원형"],
      ["Hay ___ reservar mesa antes.", "que", ["de", "a", "por"], "미리 자리를 예약해야 해요.", "hay que + 원형 (일반적 의무)"],
      ["Debe ___ estar en casa; hay luz.", "de", ["a", "que", "por"], "집에 있는 게 틀림없어, 불이 켜져 있어.", "deber de + 원형 = 추측"],
      ["Voy ___ llamarla ahora mismo.", "a", ["de", "que", "por"], "지금 바로 그녀에게 전화할게.", "ir a + 원형 = ~할 거다"],
      ["Estoy ___ la cena, ¿me ayudas?", "preparando", ["preparar", "preparado", "a preparar"], "저녁 준비하고 있어, 도와줄래?", "estar + 현재분사"],
      ["Sigue ___ en la misma empresa.", "trabajando", ["trabajar", "a trabajar", "de trabajar"], "그는 아직도 같은 회사에 다녀.", "seguir + 현재분사"],
      ["Llevamos una hora ___ el tren.", "esperando", ["esperar", "esperado", "a esperar"], "우리 기차를 한 시간째 기다리고 있어.", "llevar + 현재분사"],
      ["Llevo sin ___ café una semana.", "tomar", ["tomando", "tomado", "tomo"], "일주일째 커피를 안 마시고 있어.", "llevar sin + 원형 = ~째 ~하지 않고 있다"],
      ["Poco a poco fue ___ el español.", "aprendiendo", ["aprender", "aprendido", "a aprender"], "조금씩 스페인어를 익혀 갔어.", "ir + 현재분사 = 점점 ~해 가다"],
      ["Al final acabó ___ en Barcelona.", "viviendo", ["vivir", "de vivir", "a vivir"], "결국 바르셀로나에 살게 됐어.", "acabar + 현재분사 = 결국 ~하게 되다"],
      ["Suelo ___ temprano.", "levantarme", ["levantándome", "me levantar", "de levantarme"], "나는 보통 일찍 일어나.", "soler + 원형 = 보통 ~하다"],
      ["Está a punto ___ empezar.", "de", ["a", "por", "que"], "막 시작하려는 참이야.", "estar a punto de + 원형"],
    ]));
    add("es-b2-perifrasis", take(items, 58));
  }

  /* ===== ser 와 estar 심화 ===== */
  {
    const items = cur([
      ["Mi hermano ___ muy listo, saca buenas notas.", "es", ["está", "ha", "tiene"], "우리 형은 머리가 좋아, 성적이 좋아.", "ser listo = 똑똑하다"],
      ["¿___ listos? Nos vamos ya.", "Estáis", ["Sois", "Habéis", "Tenéis"], "준비됐어? 이제 가자.", "estar listo = 준비되다"],
      ["Este pastel ___ riquísimo.", "está", ["es", "tiene", "hay"], "이 케이크 정말 맛있다.", "맛 → estar rico"],
      ["Su familia ___ muy rica.", "es", ["está", "tiene", "hay"], "그의 집안은 아주 부자야.", "ser rico = 부자이다"],
      ["Este chico ___ muy aburrido, nunca habla.", "es", ["está", "tiene", "hace"], "이 남자애는 너무 지루해, 말을 안 해.", "ser aburrido = 지루한 사람"],
      ["Hoy ___ aburrida, no tengo nada que hacer.", "estoy", ["soy", "tengo", "hago"], "오늘 심심해, 할 게 없어.", "estar aburrido = 심심하다"],
      ["Ten cuidado, ese perro ___ malo.", "es", ["está", "tiene", "hace"], "조심해, 그 개는 사나워.", "ser malo = 나쁘다/사납다"],
      ["No vino a clase porque ___ malo.", "estaba", ["era", "tenía", "fue"], "아파서 수업에 안 왔어.", "estar malo = 아프다"],
      ["Las manzanas todavía ___ verdes.", "están", ["son", "tienen", "hay"], "사과가 아직 덜 익었어.", "estar verde = 덜 익다"],
      ["Mi coche ___ verde.", "es", ["está", "tiene", "hay"], "내 차는 초록색이야.", "색 → ser"],
      ["La fiesta ___ en casa de Lucía.", "es", ["está", "hay", "tiene"], "파티는 루시아 집에서 열려.", "행사의 장소 → ser"],
      ["Lucía ___ en casa.", "está", ["es", "hay", "tiene"], "루시아는 집에 있어.", "사람·물건의 위치 → estar"],
      ["El concierto ___ a las nueve.", "es", ["está", "hay", "tiene"], "콘서트는 9시야.", "행사 시간 → ser"],
      ["¡Qué guapa ___ hoy!", "estás", ["eres", "tienes", "haces"], "오늘 진짜 예쁘다!", "오늘의 모습 → estar"],
      ["Mi abuela ___ muy joven para su edad.", "está", ["es", "tiene", "hace"], "할머니는 나이에 비해 아주 젊어 보이셔.", "보이는 상태 → estar"],
      ["El agua ___ fría, no te bañes.", "está", ["es", "tiene", "hace"], "물이 차가워, 들어가지 마.", "지금 상태 → estar"],
      ["La nieve ___ fría.", "es", ["está", "tiene", "hace"], "눈은 차가워.", "본질적 성질 → ser"],
      ["___ claro que tienes razón.", "Está", ["Es", "Hay", "Tiene"], "네 말이 맞는 건 분명해.", "está claro que"],
      ["___ importante llegar a tiempo.", "Es", ["Está", "Hay", "Tiene"], "제시간에 도착하는 게 중요해.", "es importante + 원형"],
      ["La puerta ___ abierta.", "está", ["es", "hay", "tiene"], "문이 열려 있어.", "결과 상태 → estar + 과거분사"],
      ["Mi padre ___ de viaje esta semana.", "está", ["es", "hay", "va"], "아빠는 이번 주에 출장 중이셔.", "estar de viaje"],
      ["Mi tía ___ de camarera este verano.", "está", ["es", "hace", "tiene"], "이모는 이번 여름에 웨이트리스로 일해.", "estar de + 직업 = 임시로 일하다"],
      ["Mi tía ___ abogada.", "es", ["está", "hace", "tiene"], "이모는 변호사야.", "직업 → ser"],
      ["Ya ___ las once, vámonos.", "son", ["están", "hay", "es"], "벌써 11시야, 가자.", "시각 → ser"],
      ["___ a 15 de mayo.", "Estamos", ["Somos", "Hay", "Son"], "오늘은 5월 15일이에요.", "estamos a + 날짜"],
      ["El pescado ___ a 12 euros el kilo.", "está", ["es", "hay", "tiene"], "생선은 킬로에 12유로예요. (요즘 시세)", "변하는 가격 → estar a"],
      ["¿Cuánto ___? — Son 20 euros.", "es", ["está", "hay", "tiene"], "얼마예요? — 20유로예요.", "총액 → ser"],
      ["Este libro ___ de mi abuelo.", "era", ["estaba", "había", "tenía"], "이 책은 할아버지 거였어.", "소유 → ser de"],
      ["La mesa ___ de madera.", "es", ["está", "hay", "tiene"], "그 탁자는 나무로 만들어졌어.", "재료 → ser de"],
      ["Ana ___ muy delgada últimamente.", "está", ["es", "tiene", "hace"], "아나는 요즘 많이 말랐어.", "변화된 상태 → estar"],
      ["Todavía ___ vivo el abuelo de Pepe.", "está", ["es", "tiene", "hay"], "페페의 할아버지는 아직 살아 계셔.", "vivo / muerto → estar"],
      ["Ese niño ___ muy vivo, lo entiende todo.", "es", ["está", "tiene", "hace"], "그 아이는 아주 영리해, 다 알아들어.", "ser vivo = 눈치 빠르다"],
      ["___ muy orgullosa de ti.", "Estoy", ["Soy", "Tengo", "Hago"], "네가 정말 자랑스러워.", "estar orgulloso de = 자랑스러워하다"],
      ["Es buena persona, pero ___ muy orgulloso.", "es", ["está", "tiene", "hace"], "좋은 사람이지만 자존심이 너무 세.", "ser orgulloso = 거만하다"],
      ["Mi jefe ___ muy atento con todos.", "es", ["está", "tiene", "hace"], "우리 상사는 모두에게 아주 친절해.", "ser atento = 배려심 있다"],
      ["Los alumnos ___ muy atentos en clase.", "están", ["son", "tienen", "hacen"], "학생들이 수업에 아주 집중하고 있어.", "estar atento = 집중하다"],
      ["El museo ___ cerrado los lunes.", "está", ["es", "hay", "tiene"], "박물관은 월요일에 닫혀 있어.", "상태 → estar cerrado"],
      ["La reunión ___ en la sala 3.", "es", ["está", "hay", "tiene"], "회의는 3번 회의실에서 해요.", "행사 장소 → ser"],
      ["¿De dónde ___ tus padres?", "son", ["están", "hay", "tienen"], "부모님은 어디 출신이셔?", "출신 → ser de"],
      ["Hoy ___ de mal humor.", "estoy", ["soy", "tengo", "hago"], "오늘 기분이 안 좋아.", "estar de mal humor"],
      ["La sopa ___ sosa, le falta sal.", "está", ["es", "tiene", "hay"], "수프가 싱거워, 소금이 부족해.", "맛 → estar"],
    ]);
    items.push(...wr([
      ["Este gazpacho ___ buenísimo. (맛)", ["está"], "이 가스파초 정말 맛있다.", "맛 → está"],
      ["Mi abuelo ___ médico. (직업)", ["era", "es"], "할아버지는 의사셨어.", "직업 → ser"],
      ["La boda ___ en una iglesia antigua. (행사 장소)", ["es", "será", "fue"], "결혼식은 오래된 성당에서 열려.", "행사 → ser"],
      ["Las llaves ___ en el cajón.", ["están"], "열쇠는 서랍 안에 있어.", "위치 → estar"],
      ["Mi hermana ___ embarazada.", ["está"], "언니가 임신했어.", "상태 → estar"],
      ["Este ejercicio ___ fácil.", ["es"], "이 문제는 쉬워.", "성질 → ser"],
    ]));
    add("es-b2-ser-estar", take(items, 50));
  }

  /* ===== 대명사 겹쳐 쓰기 ===== */
  {
    const items = [];
    const OBJ = [["el libro", "lo", "책"], ["la carta", "la", "편지"], ["los billetes", "los", "표"], ["las llaves", "las", "열쇠"], ["el paquete", "lo", "소포"], ["la foto", "la", "사진"], ["los apuntes", "los", "필기 노트"], ["las fotos", "las", "사진들"]];
    OBJ.forEach(([o, p, ko], i) => {
      const ok = josa(ko, "을", "를");
      items.push(choice(`¿Le das ${o} a Ana? — Sí, ahora ___ doy.`, `아나한테 ${ok} 줄 거야? — 응, 지금 줄게.`, `se ${p}`, [`le ${p}`, `${p} le`, `se le`], `le + ${p} → <b>se ${p}</b> (le 가 se 로 바뀌어요)`));
      items.push(choice(`¿Me prestas ${o}? — Claro, ___ presto.`, `${ok} 빌려줄래? — 그럼, 빌려줄게.`, `te ${p}`, [`me ${p}`, `${p} te`, `se ${p}`], `간접(te) + 직접(${p}) 순서`));
      items.push(choice(`¿Les has enviado ${o} a tus padres? — Sí, ya ___ he enviado.`, `부모님께 ${ok} 보냈어? — 응, 벌써 보내 드렸어.`, `se ${p}`, [`les ${p}`, `se les`, `${p} les`], `les + ${p} → <b>se ${p}</b>`));
      items.push(choice(`¿Nos traes ${o}? — Sí, ahora ___ traigo.`, `우리한테 ${ok} 가져다줄래? — 응, 지금 가져다줄게.`, `os ${p}`, [`nos ${p}`, `${p} os`, `se ${p}`], `너희에게 → os ${p}`));
      items.push(write(`¿Me devuelves ${o}? — Sí, mañana ___ devuelvo.`, `${ok} 돌려줄래? — 응, 내일 돌려줄게.`, `te ${p}`, `te ${p}`));
    });
    const plain = (w) => w.replace(/[áéíóú]/g, (m) => "aeiou"["áéíóú".indexOf(m)]);
    const IMP = [["dar", "Dá", "줘"], ["traer", "Tráe", "가져다줘"], ["pasar", "Pása", "건네줘"], ["enseñar", "Enséña", "보여 줘"], ["devolver", "Devuélve", "돌려줘"]];
    IMP.forEach(([inf, b, kv], i) => {
      const [o, p, ko] = OBJ[i], [o2, p2, ko2] = OBJ[(i + 3) % OBJ.length];
      items.push(write(`___ ahora. (${inf}, tú → a mí, ${o})`, `그 ${ko} 지금 나한테 ${kv}.`, [b + "me" + p, (b + "me" + p).toLowerCase()], `명령형 + me + ${p}, 강세 표시 → <b>${b}me${p}</b>`));
      items.push(choice(`¿${capS(o2)}? ___, por favor.`, `${ko2}? 그 사람한테 ${kv}, 부탁이야.`, b + "se" + p2, [b + "le" + p2, plain(b) + "se" + p2, "Se " + p2 + " " + plain(b).toLowerCase()], `le + ${p2} → se ${p2}, 동사 뒤에 붙이고 강세 → <b>${b}se${p2}</b>`));
    });
    items.push(...cur([
      ["No ___ digas a nadie.", "se lo", ["le lo", "lo se", "díselo"], "아무한테도 말하지 마.", "부정 명령 → 앞에, le lo → se lo"],
      ["Quiero ___. (regalar, a ella, el libro)", "regalárselo", ["regalarselo", "regalárlelo", "se lo regalar"], "그녀에게 그 책을 선물하고 싶어.", "원형 뒤에 붙이면 강세: regalárselo"],
      ["___ voy a explicar otra vez.", "Te lo", ["Lo te", "Te le", "Se te"], "다시 설명해 줄게.", "ir a + 원형: 앞에 둘 수 있어요 (te lo voy a…)"],
      ["Voy a ___ otra vez.", "explicártelo", ["explicartelo", "explicarlote", "te lo explicar"], "다시 설명해 줄게.", "뒤에 붙이면 강세: explicártelo"],
      ["Estoy ___ ahora. (escribir, a él, la carta)", "escribiéndosela", ["escribiendosela", "escribiéndolela", "se la escribiendo"], "지금 그에게 편지 쓰고 있어.", "현재분사 + se + la, 강세"],
      ["¿El café? Ya ___ he tomado.", "me lo", ["lo me", "me le", "se lo"], "커피? 벌써 마셨어.", "강조의 me + lo"],
      ["A Juan ___ vi ayer en el metro.", "lo", ["le", "la", "se"], "후안은 어제 지하철에서 봤어.", "직접목적어 남성 → lo (스페인에서는 le 도 허용: 레이스모)"],
      ["A María ___ vi ayer en el metro.", "la", ["le", "lo", "se"], "마리아는 어제 지하철에서 봤어.", "직접목적어 여성 → la (le 로 바꾸면 ✗)"],
      ["A mis padres ___ escribo cada semana.", "les", ["los", "las", "se"], "부모님께 매주 편지를 써.", "간접목적어 → les"],
      ["¿Las fotos? Mándame___ por correo.", "las", ["les", "los", "la"], "사진? 메일로 보내 줘.", "las fotos → las"],
      ["¿A quién le diste las llaves? — ___ di a Pedro.", "Se las", ["Le las", "Las le", "Se los"], "열쇠 누구한테 줬어? — 페드로한테 줬어.", "le + las → se las"],
      ["No ___ lo compres a ellos.", "se", ["les", "los", "le"], "그들에게 그거 사 주지 마.", "les + lo → se lo"],
    ]));
    add("es-b2-pron-dobles", take(items, 55));
  }
})();
