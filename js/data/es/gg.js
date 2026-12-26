/* 스페인어 문법 문제 은행 — A1·A2 (grammar.js · grammar-a2.js 레슨 20개) */
(function () {
  const G = window.GG;
  const { add, choice, write, take, cap, josa, uniq, shuffle } = G;
  const C = (items, list) => list.forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
  const W = (items, list) => list.forEach(([q, a, ko, e]) => items.push(write(q, ko, a, e)));
  const N = 55;
  const oth = (forms, k) => uniq(forms.filter((f, i) => i !== k && f !== forms[k]));

  /* 인칭 (k = 동사 활용 칸 0~5) */
  const PS = [
    { es: "yo", ko: "나는", k: 0 }, { es: "tú", ko: "너는", k: 1 }, { es: "él", ko: "그는", k: 2 }, { es: "ella", ko: "그녀는", k: 2 },
    { es: "usted", ko: "당신은", k: 2 }, { es: "nosotros", ko: "우리는", k: 3 }, { es: "vosotros", ko: "너희는", k: 4 },
    { es: "ellos", ko: "그들은", k: 5 }, { es: "ellas", ko: "그녀들은", k: 5 }, { es: "ustedes", ko: "여러분은", k: 5 },
  ];
  const SER = ["soy", "eres", "es", "somos", "sois", "son"];
  const ESTAR = ["estoy", "estás", "está", "estamos", "estáis", "están"];
  const HABER = ["he", "has", "ha", "hemos", "habéis", "han"];
  const IR = ["voy", "vas", "va", "vamos", "vais", "van"];

  /* 규칙동사: 원형, 뒤에 오는 말, 한국어 [현재, 과거, 진행, 습관] */
  const END = {
    pres: { ar: ["o", "as", "a", "amos", "áis", "an"], er: ["o", "es", "e", "emos", "éis", "en"], ir: ["o", "es", "e", "imos", "ís", "en"] },
    pret: { ar: ["é", "aste", "ó", "amos", "asteis", "aron"], er: ["í", "iste", "ió", "imos", "isteis", "ieron"], ir: ["í", "iste", "ió", "imos", "isteis", "ieron"] },
    impf: { ar: ["aba", "abas", "aba", "ábamos", "abais", "aban"], er: ["ía", "ías", "ía", "íamos", "íais", "ían"], ir: ["ía", "ías", "ía", "íamos", "íais", "ían"] },
  };
  const conj = (inf, t) => END[t][inf.slice(-2)].map((e) => inf.slice(0, -2) + e);
  const ger = (inf) => inf.slice(0, -2) + (inf.endsWith("ar") ? "ando" : "iendo");
  const part = (v) => v.pp || v.inf.slice(0, -2) + (v.inf.endsWith("ar") ? "ado" : "ido");
  const RV = [
    ["hablar", "español", "스페인어를 한다", "스페인어를 했다", "스페인어를 하고 있다", "스페인어를 하곤 했다"],
    ["trabajar", "en una oficina", "사무실에서 일한다", "사무실에서 일했다", "사무실에서 일하고 있다", "사무실에서 일하곤 했다"],
    ["estudiar", "inglés", "영어를 공부한다", "영어를 공부했다", "영어를 공부하고 있다", "영어를 공부하곤 했다"],
    ["cocinar", "la cena", "저녁을 요리한다", "저녁을 요리했다", "저녁을 요리하고 있다", "저녁을 요리하곤 했다"],
    ["escuchar", "música", "음악을 듣는다", "음악을 들었다", "음악을 듣고 있다", "음악을 듣곤 했다"],
    ["comprar", "pan", "빵을 산다", "빵을 샀다", "빵을 사고 있다", "빵을 사곤 했다"],
    ["bailar", "salsa", "살사를 춘다", "살사를 췄다", "살사를 추고 있다", "살사를 추곤 했다"],
    ["tomar", "un café", "커피를 마신다", "커피를 마셨다", "커피를 마시고 있다", "커피를 마시곤 했다"],
    ["caminar", "por el parque", "공원을 걷는다", "공원을 걸었다", "공원을 걷고 있다", "공원을 걷곤 했다"],
    ["mirar", "la televisión", "텔레비전을 본다", "텔레비전을 봤다", "텔레비전을 보고 있다", "텔레비전을 보곤 했다"],
    ["viajar", "en tren", "기차로 여행한다", "기차로 여행했다", "기차로 여행하고 있다", "기차로 여행하곤 했다"],
    ["nadar", "en el mar", "바다에서 수영한다", "바다에서 수영했다", "바다에서 수영하고 있다", "바다에서 수영하곤 했다"],
    ["limpiar", "la casa", "집을 청소한다", "집을 청소했다", "집을 청소하고 있다", "집을 청소하곤 했다"],
    ["comer", "paella", "빠에야를 먹는다", "빠에야를 먹었다", "빠에야를 먹고 있다", "빠에야를 먹곤 했다"],
    ["beber", "agua", "물을 마신다", "물을 마셨다", "물을 마시고 있다", "물을 마시곤 했다"],
    ["aprender", "alemán", "독일어를 배운다", "독일어를 배웠다", "독일어를 배우고 있다", "독일어를 배우곤 했다"],
    ["vender", "fruta", "과일을 판다", "과일을 팔았다", "과일을 팔고 있다", "과일을 팔곤 했다"],
    ["correr", "en el parque", "공원에서 달린다", "공원에서 달렸다", "공원에서 달리고 있다", "공원에서 달리곤 했다"],
    ["vivir", "en Madrid", "마드리드에 산다", "마드리드에 살았다", "마드리드에 살고 있다", "마드리드에 살았다", { noPerf: 1 }],
    ["escribir", "una carta", "편지를 쓴다", "편지를 썼다", "편지를 쓰고 있다", "편지를 쓰곤 했다", { pp: "escrito" }],
    ["abrir", "la ventana", "창문을 연다", "창문을 열었다", "창문을 열고 있다", "창문을 열곤 했다", { pp: "abierto" }],
    ["subir", "la montaña", "산에 오른다", "산에 올랐다", "산에 오르고 있다", "산에 오르곤 했다"],
    ["compartir", "piso", "집을 같이 쓴다", "집을 같이 썼다", "집을 같이 쓰고 있다", "집을 같이 쓰곤 했다", { noPerf: 1 }],
  ].map(([inf, obj, k0, k1, k2, k3, o]) => Object.assign({ inf, obj, ko: [k0, k1, k2, k3] }, o || {}));

  /* ===== A1 · 발음과 알파벳·강세 ===== */
  {
    const items = [];
    C(items, [
      ["Espa___a", "ñ", ["n", "ni", "gn"], "스페인", "'냐' 소리는 <b>ñ</b>"],
      ["ma___ana", "ñ", ["n", "ni", "ll"], "내일 ('마냐나')", "<b>ñ</b>: mañana"],
      ["ni___o", "ñ", ["n", "ll", "y"], "남자아이 ('니뇨')", "<b>ñ</b>: niño"],
      ["a___o", "ñ", ["n", "ni", "ll"], "해, 년 ('아뇨')", "<b>ñ</b>: año (ano 는 전혀 다른 말!)"],
      ["___ermano", "h", ["j", "g", "e"], "형제 ('에르마노')", "소리 없는 <b>h</b>: hermano"],
      ["___oy", "h", ["j", "o", "g"], "오늘 ('오이')", "소리 없는 <b>h</b>: hoy"],
      ["___ablar", "h", ["j", "a", "g"], "말하다 ('아블라르')", "소리 없는 <b>h</b>: hablar"],
      ["___ospital", "h", ["j", "o", "g"], "병원 ('오스피탈')", "소리 없는 <b>h</b>: hospital"],
      ["___ugo", "j", ["h", "g", "y"], "주스 ('후고')", "목에서 긁는 ㅎ 소리 → <b>j</b>: jugo (스페인은 zumo)"],
      ["___oven", "j", ["h", "y", "ll"], "젊은 ('호벤')", "<b>j</b>: joven"],
      ["___ente", "g", ["j", "h", "gu"], "사람들 ('헨테')", "e·i 앞의 g 는 ㅎ 소리: <b>gente</b>"],
      ["___ato", "g", ["j", "h", "gu"], "고양이 ('가토')", "a·o·u 앞의 g 는 ㄱ 소리: <b>gato</b>"],
      ["___itarra", "gu", ["g", "j", "h"], "기타 ('기타라')", "'기' 소리는 <b>gui</b> (u 는 읽지 않음)"],
      ["___erra", "gu", ["g", "j", "ge"], "전쟁 ('게라')", "'게' 소리는 <b>gue</b>"],
      ["___ave", "ll", ["l", "j", "ñ"], "열쇠 ('야베')", "'야' 소리 → <b>ll</b>: llave"],
      ["ca___e", "ll", ["l", "ñ", "j"], "거리 ('까예')", "<b>ll</b>: calle"],
      ["po___o", "ll", ["l", "ñ", "j"], "닭고기 ('뽀요')", "<b>ll</b>: pollo"],
      ["___ueso", "q", ["c", "k", "g"], "치즈 ('케소')", "'케' 소리는 <b>que</b>"],
      ["pe___eño", "qu", ["c", "k", "qü"], "작은 ('뻬께뇨')", "'께' 소리는 <b>que</b>: pequeño"],
      ["___asa", "c", ["q", "k", "z"], "집 ('까사')", "a·o·u 앞에서는 <b>c</b>: casa"],
      ["___ien", "c", ["s", "q", "k"], "백 ('씨엔/θ이엔')", "ce·ci 의 c: <b>cien</b>"],
      ["___apato", "z", ["s", "c", "ss"], "신발 ('사파토/θ아파토')", "za·zo·zu 는 <b>z</b>: zapato"],
      ["pe___o", "rr", ["r", "l", "ll"], "개 ('뻬ㄹ로')", "모음 사이 굴리는 소리 → <b>rr</b>: perro"],
      ["pe___o", "r", ["rr", "l", "ll"], "하지만 ('뻬로')", "모음 사이 한 번 튕기는 소리 → <b>r</b>: pero"],
      ["gu___a", "err", ["er", "el", "ell"], "전쟁", "guerra: 굴리는 <b>rr</b>"],
      ["ca___o", "rr", ["r", "l", "ll"], "자동차 (중남미 'carro')", "굴리는 소리 → <b>rr</b>"],
      ["___o", "y", ["ll", "j", "i"], "나 ('요')", "<b>y</b>: yo"],
      ["___Qué tal?", "¿", ["?", "¡", "!"], "잘 지내?", "질문은 앞에 <b>¿</b>"],
      ["___Qué bonito!", "¡", ["¿", "!", "?"], "정말 예쁘다!", "감탄문은 앞에 <b>¡</b>"],
    ]);
    /* 맞는 철자 고르기 */
    [
      ["café", ["cafe", "cáfe", "cafè"], "커피", "마지막 음절 강세, 모음으로 끝남 → 표시 필요"],
      ["árbol", ["arbol", "arból", "àrbol"], "나무", "자음 l 로 끝나는데 앞 음절 강세 → <b>á</b>"],
      ["canción", ["cancion", "cánción", "canciòn"], "노래", "-ión 단어는 <b>ó</b>"],
      ["lápiz", ["lapiz", "lapíz", "làpiz"], "연필", "z 로 끝나는데 앞 음절 강세 → <b>á</b>"],
      ["fácil", ["facil", "facíl", "fàcil"], "쉬운", "l 로 끝나는데 앞 음절 강세 → <b>á</b>"],
      ["música", ["musica", "musíca", "musicá"], "음악", "끝에서 세 번째 음절 강세는 항상 표시"],
      ["teléfono", ["telefono", "telefóno", "téléfono"], "전화", "끝에서 세 번째 음절 → <b>é</b>"],
      ["también", ["tambien", "támbien", "tambièn"], "~도", "n 으로 끝나는데 마지막 음절 강세 → <b>é</b>"],
      ["inglés", ["ingles", "íngles", "inglès"], "영어", "s 로 끝나는데 마지막 음절 강세 → <b>é</b>"],
      ["sábado", ["sabado", "sabádo", "sabadó"], "토요일", "끝에서 세 번째 음절 → <b>á</b>"],
      ["miércoles", ["miercoles", "miercóles", "miércolés"], "수요일", "끝에서 세 번째 음절 → <b>é</b>"],
      ["número", ["numero", "numéro", "numeró"], "번호", "끝에서 세 번째 음절 → <b>ú</b>"],
      ["médico", ["medico", "medíco", "medicó"], "의사", "끝에서 세 번째 음절 → <b>é</b>"],
      ["autobús", ["autobus", "autóbus", "áutobus"], "버스", "s 로 끝나는데 마지막 음절 강세 → <b>ú</b>"],
      ["película", ["pelicula", "pelícúla", "peliculá"], "영화", "끝에서 세 번째 음절 → <b>í</b>"],
      ["casa", ["cása", "casá", "càsa"], "집", "모음으로 끝나고 끝에서 두 번째 강세 → 표시 없음"],
      ["Madrid", ["Madríd", "Mádrid", "Madrìd"], "마드리드", "d 로 끝나고 마지막 음절 강세 → 규칙대로, 표시 없음"],
      ["hablan", ["hablán", "háblan", "hablàn"], "그들은 말한다", "n 으로 끝나고 끝에서 두 번째 강세 → 표시 없음"],
      ["ciudad", ["ciudád", "ciúdad", "cíudad"], "도시", "d 로 끝나고 마지막 음절 강세 → 표시 없음"],
      ["joven", ["jóven", "jovén", "jovèn"], "젊은", "n 으로 끝나고 끝에서 두 번째 강세 → 표시 없음"],
      ["japonés", ["japones", "japónes", "jápones"], "일본어", "s 로 끝나는데 마지막 음절 강세 → <b>é</b>"],
      ["difícil", ["dificil", "díficil", "dificíl"], "어려운", "l 로 끝나는데 앞 음절 강세 → <b>í</b>"],
      ["examen", ["exámen", "examén", "éxamen"], "시험", "n 으로 끝나고 끝에서 두 번째 강세 → 표시 없음"],
      ["profesor", ["profésor", "profesór", "prófesor"], "선생님", "r 로 끝나고 마지막 음절 강세 → 표시 없음"],
    ].forEach(([r, w, ko, e]) => items.push(choice(`맞는 철자는? (${ko})`, ko, r, w, e)));
    W(items, [
      ["Me ___amo Lucía.", ["ll"], "내 이름은 루시아야.", "'야' 소리 → <b>ll</b>: me llamo"],
      ["___ola, ¿qué tal?", ["H", "h"], "안녕, 잘 지내?", "hola 의 h 는 읽지 않아요."],
      ["___Dónde está el baño?", ["¿"], "화장실이 어디예요?", "질문 앞에 <b>¿</b>"],
      ["Un caf___, por favor.", ["é"], "커피 한 잔 주세요.", "café: 끝 음절 강세 표시"],
      ["Espa___a", ["ñ"], "스페인", "<b>ñ</b>"],
      ["___Hola!", ["¡"], "안녕!", "감탄 앞에 <b>¡</b>"],
      ["¿Qu___ hora es?", ["é"], "몇 시예요?", "의문사 qué 에 강세 부호"],
      ["¿D___nde vives?", ["ó"], "어디 살아?", "의문사 dónde 에 강세 부호"],
      ["ingl___s", ["é"], "영어", "inglés"],
      ["___ueso", ["q"], "치즈", "que = '케'"],
    ]);
    add("es-pron", take(items, N));
  }

  /* ===== A1 · 명사의 성·관사·복수 ===== */
  {
    const items = [];
    const NOUNS = [
      ["libro", "m", "책"], ["casa", "f", "집"], ["mesa", "f", "탁자"], ["perro", "m", "개"], ["gato", "m", "고양이"], ["silla", "f", "의자"],
      ["ciudad", "f", "도시"], ["canción", "f", "노래"], ["universidad", "f", "대학교"], ["estación", "f", "역"], ["verdad", "f", "진실"],
      ["día", "m", "날"], ["mano", "f", "손"], ["mapa", "m", "지도"], ["problema", "m", "문제"], ["idioma", "m", "언어"], ["foto", "f", "사진"],
      ["moto", "f", "오토바이"], ["coche", "m", "자동차"], ["noche", "f", "밤"], ["leche", "f", "우유"], ["hotel", "m", "호텔"], ["flor", "f", "꽃"],
      ["árbol", "m", "나무"], ["lápiz", "m", "연필"], ["clase", "f", "수업"], ["tren", "m", "기차"], ["calle", "f", "거리"], ["sofá", "m", "소파"],
      ["tema", "m", "주제"], ["radio", "f", "라디오"], ["planeta", "m", "행성"],
    ];
    const NOTE = { día: "예외: -a 지만 남성", mano: "예외: -o 지만 여성", mapa: "예외: -a 지만 남성", problema: "-ma 로 끝나는 그리스어 계열은 남성", idioma: "-ma 계열은 남성", tema: "-ma 계열은 남성", planeta: "예외: 남성", foto: "fotografía 의 줄임말이라 여성", moto: "motocicleta 의 줄임말이라 여성", radio: "radiodifusión 의 줄임말이라 여성", canción: "-ción 은 여성", ciudad: "-dad 는 여성", universidad: "-dad 는 여성", estación: "-ción 은 여성", verdad: "-dad 는 여성" };
    NOUNS.forEach(([n, g, ko], i) => {
      const m = g === "m", note = NOTE[n] ? ` (${NOTE[n]})` : "";
      if (i % 2 === 0) items.push(choice(`___ ${n}`, `그 ${ko}`, m ? "el" : "la", m ? ["la", "los", "las"] : ["el", "los", "las"], `${m ? "남성" : "여성"} 명사 → <b>${m ? "el" : "la"}</b>${note}`));
      else items.push(choice(`Es ___ ${n}.`, `이건 ${josa(ko, "이다", "다")}.`, m ? "un" : "una", m ? ["una", "unos", "el"] : ["un", "unas", "la"], `${m ? "남성" : "여성"} 명사 → <b>${m ? "un" : "una"}</b>${note}`));
    });
    const PL = [["casa", "casas", "f", "집"], ["ciudad", "ciudades", "f", "도시"], ["lápiz", "lápices", "m", "연필"], ["profesor", "profesores", "m", "선생님"],
      ["canción", "canciones", "f", "노래"], ["luz", "luces", "f", "불빛"], ["papel", "papeles", "m", "종이"], ["mes", "meses", "m", "달"], ["tren", "trenes", "m", "기차"],
      ["color", "colores", "m", "색"], ["libro", "libros", "m", "책"], ["coche", "coches", "m", "자동차"], ["pez", "peces", "m", "물고기"], ["hotel", "hoteles", "m", "호텔"],
      ["flor", "flores", "f", "꽃"], ["estación", "estaciones", "f", "역"], ["día", "días", "m", "날"], ["mano", "manos", "f", "손"]];
    PL.forEach(([s, p, g, ko], i) => {
      const art = g === "m" ? "los" : "las";
      const wrong = [s + "s", s + "es", p.replace(/es$/, "s"), s, s + "ses"].filter((x) => x !== p);
      if (i % 2 === 0) items.push(write(`${s} → ___ (복수)`, `${ko}들`, p, `${/z$/.test(s) ? "z → c + es" : /[aeiouáéíóú]$/.test(s) ? "모음으로 끝나면 -s" : "자음으로 끝나면 -es"}${/ión$/.test(s) ? " (강세 부호는 빠져요)" : ""} → <b>${p}</b>`));
      else items.push(choice(`${art} ___`, `그 ${ko}들`, p, uniq(wrong), `${/z$/.test(s) ? "z → c + es" : /[aeiouáéíóú]$/.test(s) ? "모음 뒤 -s" : "자음 뒤 -es"} → <b>${p}</b>`));
    });
    C(items, [
      ["___ agua está fría.", "El", ["La", "Los", "Una"], "물이 차갑다.", "강세 있는 a 로 시작하는 여성 명사 → 단수에서 <b>el</b> agua"],
      ["Tengo ___ amigos en Madrid.", "unos", ["unas", "un", "los"], "나는 마드리드에 친구가 몇 명 있다.", "남성 복수 '몇몇' → <b>unos</b>"],
      ["Compro ___ manzanas.", "unas", ["unos", "una", "un"], "사과를 몇 개 산다.", "여성 복수 '몇몇' → <b>unas</b>"],
      ["___ problemas son difíciles.", "Los", ["Las", "El", "Unas"], "그 문제들은 어렵다.", "problema 는 남성 → <b>los</b>"],
      ["___ fotos son bonitas.", "Las", ["Los", "La", "Unos"], "그 사진들이 예쁘다.", "foto 는 여성 → <b>las</b>"],
      ["Hay dos ___ en la clase.", "chicas", ["chica", "chicaes", "chicos"], "교실에 여자아이가 두 명 있다.", "모음 뒤 -s: <b>chicas</b>"],
      ["Los ___ son en junio.", "exámenes", ["examenes", "exámens", "examens"], "시험은 6월에 있다.", "examen → <b>exámenes</b> (강세 위치 유지 위해 부호 추가)"],
    ]);
    add("es-gender", take(items, N));
  }

  /* ===== A1 · ser · 주어 인칭대명사 ===== */
  {
    const items = [];
    const PRED = [["de Corea", "한국 출신이다"], ["de Seúl", "서울 출신이다"], ["de México", "멕시코 출신이다"], ["de Argentina", "아르헨티나 출신이다"],
      ["de Japón", "일본 출신이다"], ["muy inteligente", "아주 똑똑하다", "muy inteligentes"], ["alegre", "명랑하다", "alegres"], ["puntual", "시간을 잘 지킨다", "puntuales"]];
    PS.forEach((p, i) => {
      [PRED[i % PRED.length], PRED[(i + 3) % PRED.length], PRED[(i + 5) % PRED.length]].forEach(([pr, ko, pl], j) => {
        const x = p.k >= 3 && pl ? pl : pr;
        if (j < 2) items.push(choice(`${cap(p.es)} ___ ${x}.`, `${p.ko} ${ko}.`, SER[p.k], [...oth(SER, p.k), ESTAR[p.k]].slice(0, 6), `${p.es} → <b>${SER[p.k]}</b>`));
        else items.push(write(`${cap(p.es)} ___ ${x}. (ser)`, `${p.ko} ${ko}.`, SER[p.k], `${p.es} → <b>${SER[p.k]}</b>`));
      });
    });
    const SUBJ = [["Yo", 0, "나는"], ["Tú", 1, "너는"], ["Él", 2, "그는"], ["Nosotros", 3, "우리는"], ["Vosotros", 4, "너희는"], ["Ellos", 5, "그들은"]];
    SUBJ.forEach(([s, k, ko]) => {
      [["estudiantes", "학생이다", "estudiante"], ["de Seúl", "서울 출신이다"], ["amigos", "친구다", "amigo"]].forEach(([pl, kk, sg]) => {
        const x = k >= 3 || !sg ? pl : k === 0 || k === 1 || k === 2 ? sg : pl;
        if (sg && k < 3) return;
        items.push(choice(`___ ${SER[k]} ${x}.`, `${ko} ${kk}.`, s, SUBJ.filter((o) => o[1] !== k).map((o) => o[0]), `${SER[k]} 에 맞는 주어 → <b>${s}</b>`));
      });
      items.push(choice(`___ ${SER[k]} de Seúl.`, `${ko} 서울 출신이다.`, s, SUBJ.filter((o) => o[1] !== k).map((o) => o[0]), `${SER[k]} 에 맞는 주어 → <b>${s}</b>`));
    });
    C(items, [
      ["¿De dónde ___?", "eres", ["es", "soy", "estás"], "너 어디 출신이야?", "tú → <b>eres</b>"],
      ["¿De dónde ___ usted?", "es", ["eres", "está", "son"], "어디 출신이세요?", "usted 는 3인칭 형태 → <b>es</b>"],
      ["Ana ___ profesora.", "es", ["está", "son", "eres"], "아나는 선생님이다.", "직업 → ser, 3인칭 단수 <b>es</b>"],
      ["Mi madre es ___.", "enfermera", ["una enfermera", "la enfermera", "de enfermera"], "우리 엄마는 간호사다.", "ser + 직업 → 관사 없이"],
      ["Somos ___.", "coreanos", ["coreano", "coreana", "los coreanos"], "우리는 한국인이다.", "복수 주어 → <b>coreanos</b>"],
      ["Ustedes ___ muy amables.", "son", ["sois", "es", "están"], "여러분은 정말 친절하시네요.", "ustedes 는 3인칭 복수 형태 → <b>son</b>"],
      ["___ es mi amiga Laura.", "Ella", ["Él", "Yo", "Tú"], "이쪽은 내 친구 라우라야.", "amiga(여성) → <b>Ella</b>"],
      ["Carlos y yo ___ hermanos.", "somos", ["son", "sois", "es"], "카를로스와 나는 형제다.", "Carlos y yo = nosotros → <b>somos</b>"],
      ["Tú y Marta ___ de Valencia.", "sois", ["son", "somos", "es"], "너랑 마르타는 발렌시아 출신이다.", "tú y Marta = vosotros → <b>sois</b> (스페인)"],
      ["Hoy ___ lunes.", "es", ["está", "son", "hay"], "오늘은 월요일이다.", "요일 → ser: <b>es</b>"],
      ["El reloj ___ de oro.", "es", ["está", "son", "tiene"], "그 시계는 금으로 되어 있다.", "재료 → ser de"],
      ["Las llaves ___ de Pablo.", "son", ["están", "es", "sois"], "그 열쇠들은 파블로 거다.", "소유 → ser de, 복수 <b>son</b>"],
    ]);
    add("es-ser", take(items, N));
  }

  /* ===== A1 · estar 와 ser · hay ===== */
  {
    const items = [];
    const LOC = [["en casa", "집에 있다"], ["en la oficina", "사무실에 있다"], ["en Madrid", "마드리드에 있다"], ["bien", "잘 지낸다"], ["en el parque", "공원에 있다"], ["de vacaciones", "휴가 중이다"]];
    PS.forEach((p, i) => {
      [LOC[i % LOC.length], LOC[(i + 2) % LOC.length]].forEach(([x, ko], j) => {
        if (j === 0) items.push(choice(`${cap(p.es)} ___ ${x}.`, `${p.ko} ${ko}.`, ESTAR[p.k], [...oth(ESTAR, p.k), SER[p.k]], `위치·상태 → estar, ${p.es} → <b>${ESTAR[p.k]}</b>`));
        else items.push(write(`${cap(p.es)} ___ ${x}. (estar)`, `${p.ko} ${ko}.`, ESTAR[p.k], `${p.es} → <b>${ESTAR[p.k]}</b>`));
      });
    });
    C(items, [
      ["Estoy ___ hoy.", "cansada", ["cansado de", "cansadas", "cansar"], "(여자가) 나 오늘 피곤해.", "말하는 사람이 여성 → <b>cansada</b>"],
      ["Mis padres ___ en Busan.", "están", ["son", "hay", "estamos"], "부모님은 부산에 계신다.", "위치 → estar"],
      ["Madrid ___ en el centro de España.", "está", ["es", "hay", "son"], "마드리드는 스페인 중앙에 있다.", "위치 → <b>está</b>"],
      ["Mi hermana ___ muy alta.", "es", ["está", "hay", "son"], "우리 언니는 키가 아주 크다.", "변하지 않는 특징 → ser"],
      ["La sopa ___ fría.", "está", ["es", "hay", "estoy"], "수프가 식었다.", "지금 상태 → estar"],
      ["El café ___ caliente, ¡cuidado!", "está", ["es", "hay", "son"], "커피 뜨거워, 조심해!", "지금 상태 → estar"],
      ["¿Cómo ___?", "estás", ["eres", "es", "hay"], "어떻게 지내?", "안부 → estar"],
      ["Juan ___ médico.", "es", ["está", "hay", "estás"], "후안은 의사다.", "직업 → ser"],
      ["___ un banco en esta calle.", "Hay", ["Está", "Es", "Están"], "이 거리에 은행이 하나 있다.", "존재 + un → <b>hay</b>"],
      ["El banco ___ en esta calle.", "está", ["hay", "es", "están"], "그 은행은 이 거리에 있다.", "정해진 것(el)의 위치 → <b>está</b>"],
      ["___ muchos turistas en verano.", "Hay", ["Están", "Son", "Es"], "여름엔 관광객이 많다.", "복수도 <b>hay</b>"],
      ["¿___ un supermercado cerca?", "Hay", ["Está", "Es", "Estar"], "근처에 슈퍼마켓 있어요?", "존재를 물을 때 → hay"],
      ["¿Dónde ___ el supermercado?", "está", ["hay", "es", "están"], "그 슈퍼마켓은 어디 있어요?", "el 이 붙은 것의 위치 → está"],
      ["Las llaves ___ en la mesa.", "están", ["hay", "son", "está"], "열쇠들은 탁자 위에 있다.", "las llaves (정해진 것) → <b>están</b>"],
      ["En la mesa ___ dos llaves.", "hay", ["están", "son", "es"], "탁자 위에 열쇠가 두 개 있다.", "숫자 + 명사 → <b>hay</b>"],
      ["Pedro ___ aburrido: no hay nada que hacer.", "está", ["es", "hay", "son"], "페드로는 지루해하고 있다: 할 게 없거든.", "지금 지루해함 → estar"],
      ["Esta película ___ aburrida.", "es", ["está", "hay", "son"], "이 영화는 지루하다.", "영화의 성격 → ser"],
      ["Nosotros ___ contentos con el piso.", "estamos", ["somos", "hay", "están"], "우리는 그 집에 만족한다.", "기분 → estar"],
      ["La puerta ___ abierta.", "está", ["es", "hay", "son"], "문이 열려 있다.", "상태 → estar"],
      ["No ___ leche en la nevera.", "hay", ["está", "es", "están"], "냉장고에 우유가 없다.", "존재(부정) → hay"],
      ["La fiesta ___ en mi casa.", "es", ["está", "hay", "son"], "파티는 우리 집에서 열린다.", "행사가 열리는 곳 → ser"],
      ["Mi abuela ___ enferma.", "está", ["es", "hay", "son"], "할머니가 편찮으시다.", "건강 상태 → estar"],
      ["Mis amigos ___ simpáticos.", "son", ["están", "hay", "es"], "내 친구들은 다정하다.", "성격 → ser"],
      ["___ las nueve.", "Son", ["Están", "Hay", "Es"], "9시다.", "시간 → ser (복수 <b>son</b>)"],
    ]);
    add("es-estar", take(items, N));
  }

  /* ===== A1 · 규칙동사 현재형 ===== */
  {
    const items = [];
    RV.forEach((v, i) => {
      const f = conj(v.inf, "pres");
      [PS[i % PS.length], PS[(i + 4) % PS.length], PS[(i + 7) % PS.length]].forEach((p, j) => {
        const q = `${cap(p.es)} ___ ${v.obj}. (${v.inf})`, ko = `${p.ko} ${v.ko[0]}.`;
        if (j === 2) items.push(write(q, ko, f[p.k], `${p.es} → <b>${f[p.k]}</b>`));
        else items.push(choice(q, ko, f[p.k], shuffle(oth(f, p.k)).concat(v.inf), `-${v.inf.slice(-2)} 동사, ${p.es} → <b>${f[p.k]}</b>`));
      });
    });
    C(items, [
      ["¿___ inglés? — Sí, un poco.", "Hablas", ["Habla", "Hablo", "Hablar"], "너 영어 해? — 응, 조금.", "tú → <b>hablas</b>"],
      ["Mi padre ___ el periódico.", "lee", ["lea", "lees", "leo"], "아빠는 신문을 읽는다.", "leer, 3인칭 → <b>lee</b>"],
      ["Los niños ___ en el jardín.", "juegan", ["juegen", "jugan", "juega"], "아이들이 정원에서 논다.", "jugar 는 u→ue: <b>juegan</b>"],
      ["Mi hermano y yo ___ juntos.", "estudiamos", ["estudian", "estudiáis", "estudio"], "동생과 나는 같이 공부한다.", "~와 나 = nosotros → <b>estudiamos</b>"],
      ["¿Dónde ___ ustedes?", "viven", ["vivís", "vive", "vivimos"], "여러분은 어디 사세요?", "ustedes → <b>viven</b>"],
      ["Siempre ___ (yo) el autobús.", "tomo", ["toma", "tomas", "tomé"], "나는 늘 버스를 탄다.", "yo → <b>tomo</b>"],
      ["Mi amiga ___ en un hospital.", "trabaja", ["trabajo", "trabajan", "trabajas"], "내 친구는 병원에서 일한다.", "3인칭 단수 → <b>trabaja</b>"],
      ["Vosotros ___ mucho café.", "bebéis", ["beben", "bebes", "bebemos"], "너희는 커피를 많이 마신다.", "vosotros → <b>bebéis</b>"],
      ["Ellos no ___ la pregunta.", "comprenden", ["comprende", "comprendéis", "comprendan"], "그들은 질문을 이해하지 못한다.", "ellos → <b>comprenden</b>"],
      ["Mañana ___ (nosotros) la tienda a las diez.", "abrimos", ["abremos", "abren", "abrís"], "내일 우리는 10시에 가게를 연다.", "-ir 동사 nosotros → <b>-imos</b>"],
    ]);
    add("es-present", take(items, N));
  }

  /* ===== A1 · 자주 쓰는 불규칙동사 ===== */
  {
    const items = [];
    const IRV = {
      tener: ["tengo", "tienes", "tiene", "tenemos", "tenéis", "tienen"],
      ir: IR,
      hacer: ["hago", "haces", "hace", "hacemos", "hacéis", "hacen"],
      querer: ["quiero", "quieres", "quiere", "queremos", "queréis", "quieren"],
      poder: ["puedo", "puedes", "puede", "podemos", "podéis", "pueden"],
    };
    const FAKE = { tener: ["teno", "tenes", "tene", "tenen"], hacer: ["haco", "haco", "haco", "haco"], querer: ["quero", "queres", "quere", "queren"], poder: ["podo", "podes", "pode", "poden"], ir: ["iro", "ies", "ie", "ien"] };
    const fakeOf = (v, k) => FAKE[v][[0, 1, 2, 3, 3, 3][k] === 3 ? 3 : k] || FAKE[v][0];
    const FR = [
      ["tener", "dos hermanos", "형제가 두 명 있다"], ["tener", "hambre", "배가 고프다"], ["tener", "frío", "춥다"],
      ["ir", "a la playa", "해변에 간다"], ["ir", "al cine", "영화관에 간다"], ["ir", "a clase en metro", "지하철로 수업에 간다"],
      ["hacer", "los deberes", "숙제를 한다"], ["hacer", "deporte", "운동을 한다"], ["hacer", "una tarta", "케이크를 만든다"],
      ["querer", "un café", "커피를 원한다"], ["querer", "viajar a Perú", "페루로 여행 가고 싶다"], ["querer", "aprender a cocinar", "요리를 배우고 싶다"],
      ["poder", "venir mañana", "내일 올 수 있다"], ["poder", "nadar bien", "수영을 잘 할 수 있다"], ["poder", "ayudar", "도울 수 있다"],
    ];
    FR.forEach(([v, x, ko], i) => {
      const f = IRV[v];
      [PS[(i * 3) % PS.length], PS[(i * 3 + 5) % PS.length], PS[(i * 3 + 8) % PS.length]].forEach((p, j) => {
        const q = `${cap(p.es)} ___ ${x}. (${v})`, kk = `${p.ko} ${ko}.`;
        const fk = p.k === 3 || p.k === 4 ? null : fakeOf(v, p.k);
        if (j === 2) items.push(write(q, kk, f[p.k], `${v}, ${p.es} → <b>${f[p.k]}</b>`));
        else items.push(choice(q, kk, f[p.k], shuffle(oth(f, p.k)).slice(0, 2).concat(fk ? [fk] : [v]), `${v}, ${p.es} → <b>${f[p.k]}</b>${fk && v !== "ir" && v !== "hacer" && v !== "tener" ? " (어간 변화!)" : ""}`));
      });
    });
    C(items, [
      ["Tengo veinte ___.", "años", ["año", "anos", "edad"], "나는 스무 살이다.", "나이 → tener + 숫자 + <b>años</b>"],
      ["Hoy ___ calor.", "hace", ["hay", "es", "tiene"], "오늘은 덥다.", "날씨 → <b>hace</b> calor"],
      ["En invierno ___ mucho frío.", "hace", ["es", "tiene", "está"], "겨울엔 아주 춥다.", "날씨 → hace frío"],
      ["Voy ___ supermercado.", "al", ["a el", "a la", "en el"], "슈퍼마켓에 간다.", "a + el = <b>al</b>"],
      ["Vamos ___ playa.", "a la", ["al", "en la", "a"], "해변에 가자.", "a + la → <b>a la</b>"],
      ["¿___ abrir la ventana? — Sí, claro.", "Puedo", ["Podo", "Puedes abrir", "Pueda"], "창문 열어도 돼? — 그럼.", "yo → <b>puedo</b>"],
      ["¿Qué ___ hacer esta noche?", "quieres", ["queres", "quiere", "quiero"], "오늘 밤에 뭐 하고 싶어?", "tú → <b>quieres</b>"],
      ["Nosotros ___ ir en coche.", "podemos", ["puedemos", "pueden", "podéis"], "우리는 차로 갈 수 있다.", "nosotros 는 어간이 안 바뀜 → <b>podemos</b>"],
      ["Vosotros ___ mucha suerte.", "tenéis", ["tienéis", "tienen", "tenemos"], "너희는 운이 아주 좋다.", "vosotros → <b>tenéis</b>"],
      ["¿Qué ___ tus padres los domingos?", "hacen", ["hace", "hacéis", "hagan"], "너희 부모님은 일요일에 뭐 하셔?", "ellos → <b>hacen</b>"],
      ["Ana ___ sed.", "tiene", ["es", "está", "hace"], "아나는 목이 마르다.", "tener sed"],
    ]);
    add("es-irregular", take(items, N));
  }

  /* ===== A1 · 형용사 성·수 일치·위치 ===== */
  {
    const items = [];
    const NN = [["coche", "m", "차"], ["casa", "f", "집"], ["libros", "mp", "책들"], ["flores", "fp", "꽃들"], ["bolso", "m", "가방"], ["camisa", "f", "셔츠"],
      ["zapatos", "mp", "신발"], ["sillas", "fp", "의자들"], ["vestido", "m", "원피스"], ["mesa", "f", "탁자"], ["platos", "mp", "접시들"], ["ventanas", "fp", "창문들"]];
    const AD = [["bonito", "예쁜", "예쁘다"], ["pequeño", "작은", "작다"], ["nuevo", "새", "새것이다"], ["rojo", "빨간", "빨갛다"], ["blanco", "하얀", "하얗다"],
      ["grande", "큰", "크다"], ["azul", "파란", "파랗다"], ["verde", "초록색", "초록색이다"], ["caro", "비싼", "비싸다"], ["barato", "싼", "싸다"]];
    const forms = (a) => /o$/.test(a) ? [a, a.slice(0, -1) + "a", a + "s", a.slice(0, -1) + "as"] : /e$/.test(a) ? [a, a, a + "s", a + "s"] : [a, a, a + "es", a + "es"];
    const fakes = (a) => /o$/.test(a) ? [] : /e$/.test(a) ? [a.slice(0, -1) + "a", a.slice(0, -1) + "os"] : [a + "a", a + "os", a + "s"];
    const idx = { m: 0, f: 1, mp: 2, fp: 3 };
    NN.forEach(([n, g, ko], i) => {
      [AD[i % AD.length], AD[(i + 4) % AD.length], AD[(i + 7) % AD.length]].forEach(([a, att, pred], j) => {
        const fs = forms(a), r = fs[idx[g]], wr = uniq([...fs, ...fakes(a)]).filter((x) => x !== r);
        const pl = g.endsWith("p"), art = { m: "el", f: "la", mp: "los", fp: "las" }[g], ind = { m: "un", f: "una", mp: "unos", fp: "unas" }[g];
        const gk = { m: "남성 단수", f: "여성 단수", mp: "남성 복수", fp: "여성 복수" }[g];
        if (j === 0) items.push(choice(`${cap(art)} ${n} ${pl ? "son" : "es"} ___. (${a})`, `그 ${josa(ko, "은", "는")} ${pred}.`, r, wr, `${n}: ${gk} → <b>${r}</b>`));
        else if (j === 1) items.push(choice(`Quiero ${ind} ${n} ___.`, `나는 ${att} ${josa(ko, "을", "를")} 원한다.`, r, wr, `${gk} 명사 뒤 → <b>${r}</b>`));
        else items.push(write(`${cap(art)} ${n} ${pl ? "son" : "es"} ___. (${a})`, `그 ${josa(ko, "은", "는")} ${pred}.`, r, `${gk} → <b>${r}</b>`));
      });
    });
    C(items, [
      ["Es un ___ amigo.", "buen", ["bueno", "buena", "buenos"], "좋은 친구야.", "남성 단수 명사 앞 bueno → <b>buen</b>"],
      ["Es una ___ amiga.", "buena", ["buen", "bueno", "buenas"], "좋은 친구(여)야.", "여성 명사 앞은 그대로 <b>buena</b>"],
      ["Hoy es un ___ día.", "mal", ["malo", "mala", "males"], "오늘은 운 나쁜 날이야.", "남성 단수 명사 앞 malo → <b>mal</b>"],
      ["Barcelona es una ___ ciudad.", "gran", ["grande", "granda", "grandes"], "바르셀로나는 멋진 도시다.", "명사 앞 grande → <b>gran</b> (위대한·멋진)"],
      ["Mi profesora es ___.", "española", ["español", "españolo", "españoles"], "우리 선생님은 스페인 사람이다.", "국적 형용사 여성은 -a: <b>española</b>"],
      ["Ellas son ___.", "alemanas", ["alemanes", "alemán", "alemana"], "그녀들은 독일인이다.", "alemán → 여성 복수 <b>alemanas</b>"],
      ["Mi amiga es ___.", "japonesa", ["japonés", "japonesas", "japones"], "내 친구(여)는 일본인이다.", "japonés → <b>japonesa</b> (강세 부호 빠짐)"],
      ["Los chicos son muy ___.", "altos", ["alto", "altas", "alta"], "그 남자애들은 키가 아주 크다.", "남성 복수 → <b>altos</b>"],
      ["Mis hermanas son ___.", "simpáticas", ["simpáticos", "simpática", "simpático"], "내 자매들은 다정하다.", "여성 복수 → <b>simpáticas</b>"],
      ["Tengo ___ tiempo.", "mucho", ["mucha", "muchos", "muchas"], "나는 시간이 많다.", "수량 형용사는 앞, tiempo 남성 단수 → <b>mucho</b>"],
      ["Hay ___ personas aquí.", "muchas", ["muchos", "mucha", "mucho"], "여기 사람이 많다.", "personas 여성 복수 → <b>muchas</b>"],
      ["Es mi ___ día en Madrid.", "primer", ["primero", "primera", "primeros"], "마드리드에서의 첫날이다.", "남성 단수 명사 앞 primero → <b>primer</b>"],
      ["맞는 문장은?", "Tengo un coche rojo.", ["Tengo un rojo coche.", "Tengo una coche roja.", "Tengo un coche roja."], "나는 빨간 차가 있다.", "색 형용사는 명사 뒤, 성 일치"],
      ["맞는 문장은?", "Las camisas son caras.", ["Las camisas son caros.", "Las camisas es caras.", "La camisas son caras."], "그 셔츠들은 비싸다.", "여성 복수 일치"],
      ["El examen es ___.", "fácil", ["fácila", "fáciles", "fácilo"], "시험이 쉽다.", "자음으로 끝나는 형용사는 남녀 같음"],
      ["Los ejercicios son ___.", "fáciles", ["fácils", "fácil", "fácilos"], "연습 문제들이 쉽다.", "자음 뒤 복수 -es → <b>fáciles</b>"],
    ]);
    add("es-adj", take(items, N));
  }

  /* ===== A1 · 의문사·부정문 ===== */
  {
    const items = [];
    /* 오답은 그 자리에 넣으면 정말 틀리는 것만 */
    [
      ["¿___ te llamas?", "Cómo", "이름이 뭐야?", ["Qué", "Cuál", "Quién"]], ["¿___ vives?", "Dónde", "어디 살아?", ["Qué", "Cuál", "Quién"]],
      ["¿___ es tu cumpleaños?", "Cuándo", "생일이 언제야?", ["Dónde", "Qué", "Cuánto"]], ["¿___ estudias español?", "Por qué", "왜 스페인어를 공부해?", ["Porque", "Por qué no", "Cuál"]],
      ["¿___ cuesta este libro?", "Cuánto", "이 책 얼마예요?", ["Cuántos", "Cuál", "Qué tanto de"]], ["¿___ es tu número de teléfono?", "Cuál", "전화번호가 뭐야?", ["Cuánto", "Quién", "Dónde"]],
      ["¿___ es ese chico?", "Quién", "저 남자애는 누구야?", ["Quiénes", "Cuánto", "Cuándo"]], ["¿___ son esas chicas?", "Quiénes", "저 여자애들은 누구야?", ["Quién", "Cuál", "Dónde"]],
      ["¿___ quieres beber? — Un zumo.", "Qué", "뭐 마실래? — 주스.", ["Quién", "Dónde", "Cuándo"]], ["¿___ hermanos tienes?", "Cuántos", "형제가 몇 명이야?", ["Cuántas", "Cuánto", "Cuál"]],
      ["¿___ hermanas tienes?", "Cuántas", "자매가 몇 명이야?", ["Cuántos", "Cuánta", "Qué tantos"]], ["¿___ agua bebes al día?", "Cuánta", "하루에 물을 얼마나 마셔?", ["Cuánto", "Cuántas", "Cuántos"]],
      ["¿___ eres? — De Corea.", "De dónde", "어디 출신이야? — 한국.", ["Dónde", "Adónde", "Cuál"]], ["¿___ vas este fin de semana? — A la playa.", "Adónde", "이번 주말에 어디 가? — 해변에.", ["De dónde", "Quién", "Cuál"]],
      ["¿___ estás? — Bien, gracias.", "Cómo", "어떻게 지내? — 잘 지내, 고마워.", ["Qué", "Cuál", "Quién"]], ["¿___ hora es?", "Qué", "몇 시야?", ["Cuál", "Cuánta", "Cómo"]],
      ["¿___ empieza la clase? — A las nueve.", "Cuándo", "수업이 언제 시작해? — 9시에.", ["Dónde", "Quién", "Cuál"]], ["¿___ está el museo? — En la plaza.", "Dónde", "박물관이 어디 있어요? — 광장에요.", ["Adónde", "Cuál", "Quién"]],
      ["¿___ prefieres, el rojo o el azul?", "Cuál", "빨간 거랑 파란 거 중 어느 게 좋아?", ["Quién", "Dónde", "Cuándo"]], ["¿___ haces aquí?", "Qué", "여기서 뭐 해?", ["Quién", "Cuál", "Cuántos"]],
      ["¿___ años tienes?", "Cuántos", "몇 살이야?", ["Cuántas", "Cuánto", "Qué tanto"]], ["¿___ no vienes? — Porque estoy enfermo.", "Por qué", "왜 안 와? — 아파서.", ["Porque", "Para qué no", "Cuál"]],
      ["¿Con ___ vives? — Con mi hermana.", "quién", "누구랑 살아? — 언니랑.", ["qué", "cuál", "dónde"]], ["¿___ personas hay en tu familia?", "Cuántas", "가족이 몇 명이야?", ["Cuántos", "Cuánta", "Qué tantos"]],
    ].forEach(([q, a, ko, wr], i) => {
      if (i % 4 === 3) items.push(write(q, ko, [a, a.toLowerCase()], `→ <b>${a}</b>`));
      else items.push(choice(q, ko, a, wr, `→ <b>${a}</b>`));
    });
    C(items, [
      ["___ hablo alemán.", "No", ["Nada", "Ni", "Nunca no"], "나는 독일어를 못 한다.", "동사 앞에 <b>no</b>"],
      ["No como ___ carne.", "nunca", ["no", "nadie", "nada de"], "나는 고기를 절대 안 먹는다.", "no + 동사 + <b>nunca</b> (이중 부정)"],
      ["___ como carne.", "Nunca", ["No nunca", "Nada", "Nadie"], "나는 고기를 절대 안 먹는다.", "nunca 가 동사 앞이면 no 없이"],
      ["No hay ___ en la nevera.", "nada", ["nadie", "algo", "nunca"], "냉장고에 아무것도 없다.", "사물 → <b>nada</b>"],
      ["No hay ___ en la oficina.", "nadie", ["nada", "alguien", "ninguno"], "사무실에 아무도 없다.", "사람 → <b>nadie</b>"],
      ["___ viene a la fiesta.", "Nadie", ["Nada", "No nadie", "Nunca"], "아무도 파티에 안 온다.", "nadie 가 동사 앞이면 no 없이"],
      ["맞는 문장은?", "No quiero nada.", ["Quiero nada.", "No quiero algo.", "Nada no quiero."], "아무것도 원하지 않아.", "no + 동사 + nada"],
      ["맞는 문장은?", "Nunca bebo café.", ["No nunca bebo café.", "Bebo nunca café.", "Nunca no bebo café."], "나는 커피를 절대 안 마신다.", "nunca 가 앞이면 no 생략"],
      ["맞는 문장은?", "¿Dónde vives?", ["¿Donde vives?", "Dónde vives?", "¿Dónde vives"], "어디 살아?", "의문사 강세 + ¿ … ?"],
      ["¿Hablas francés? — No, no ___ francés.", "hablo", ["hablas", "habla", "hablar"], "프랑스어 해? — 아니, 못 해.", "대답은 yo → <b>hablo</b>"],
      ["¿Quieres algo? — No, no quiero ___.", "nada", ["algo", "nadie", "nunca"], "뭐 필요해? — 아니, 아무것도.", "<b>nada</b>"],
      ["___ de mis amigos habla chino.", "Ninguno", ["Nadie", "Nada", "No ninguno"], "내 친구들 중 아무도 중국어를 못 한다.", "~중 아무도 → <b>ninguno</b> de"],
      ["No tengo ___ pregunta.", "ninguna", ["ningún", "nada", "nadie"], "질문이 하나도 없다.", "여성 명사 앞 → <b>ninguna</b>"],
      ["No hay ___ problema.", "ningún", ["ninguno", "ninguna", "nada"], "아무 문제 없다.", "남성 단수 명사 앞 → <b>ningún</b>"],
      ["Tampoco me gusta. → 뜻은?", "나도 그거 안 좋아해.", ["나도 그거 좋아해.", "나는 그거 정말 좋아해.", "아직 안 좋아해."], "Tampoco me gusta.", "부정문의 '~도' → <b>tampoco</b>"],
      ["A mí no me gusta. — A mí ___.", "tampoco", ["también", "nunca", "nada"], "나는 그거 싫어. — 나도.", "부정에 동의 → <b>tampoco</b>"],
      ["A mí me gusta. — A mí ___.", "también", ["tampoco", "nunca", "nadie"], "나는 그거 좋아. — 나도.", "긍정에 동의 → <b>también</b>"],
      ["¿Hay alguien en casa? — No, no hay ___.", "nadie", ["nada", "alguien", "ninguna"], "집에 누구 있어? — 아니, 아무도 없어.", "<b>nadie</b>"],
    ]);
    W(items, [
      ["Yo ___ fumo. (부정)", "no", "나는 담배를 안 피운다.", "동사 앞에 <b>no</b>"],
      ["No veo a ___. (아무도)", "nadie", "아무도 안 보인다.", "<b>nadie</b>"],
      ["Ellos ___ llegan tarde. (절대)", "nunca", "그들은 절대 늦지 않는다.", "<b>nunca</b>"],
    ]);
    add("es-question", take(items, N));
  }

  /* ===== A1 · gustar · encantar ===== */
  {
    const items = [];
    const WHO = [["A mí", "me", "나는"], ["A ti", "te", "너는"], ["A él", "le", "그는"], ["A ella", "le", "그녀는"], ["A usted", "le", "당신은"], ["A nosotros", "nos", "우리는"],
      ["A vosotros", "os", "너희는"], ["A ellos", "les", "그들은"], ["A Ana", "le", "아나는"], ["A mis padres", "les", "우리 부모님은"]];
    const PR = ["me", "te", "le", "nos", "os", "les"];
    const TH = [["el café", "커피", 0], ["los gatos", "고양이", 1], ["bailar", "춤추는 것", 0], ["las fresas", "딸기", 1], ["la música clásica", "클래식 음악", 0],
      ["los perros", "개", 1], ["viajar", "여행하는 것", 0], ["las películas de miedo", "공포 영화", 1], ["el fútbol", "축구", 0], ["los libros de historia", "역사책", 1],
      ["cocinar", "요리하는 것", 0], ["el chocolate", "초콜릿", 0], ["las playas tranquilas", "조용한 해변", 1], ["leer", "책 읽는 것", 0], ["los tacos", "타코", 1]];
    TH.forEach(([t, ko, pl], i) => {
      const [aw, pr, kw] = WHO[i % WHO.length], [aw2, pr2, kw2] = WHO[(i + 5) % WHO.length];
      const kp = { me: "나는", te: "너는", le: "그는", nos: "우리는", os: "너희는", les: "그들은" }[pr2], g = pl ? "gustan" : "gusta", e = pl ? "encantan" : "encanta";
      const sub = josa(ko, "을", "를");
      items.push(choice(`${aw} ___ ${g} ${t}.`, `${kw} ${sub} 좋아한다.`, pr, PR.filter((x) => x !== pr), `${aw.toLowerCase()} → <b>${pr}</b>`));
      items.push(choice(`${cap(pr2)} ___ ${t}.`, `${kp} ${sub} 좋아한다.`, g, [pl ? "gusta" : "gustan", "gusto", "gustas"], pl ? "좋아하는 대상이 복수 → <b>gustan</b>" : t.includes(" ") ? "대상이 단수 → <b>gusta</b>" : "동사원형 → <b>gusta</b>"));
      items.push(choice(`${aw} ${pr} ___ ${t}.`, `${kw} ${sub} 아주 좋아한다.`, e, [pl ? "encanta" : "encantan", "encanto", "gusto"], `encantar 도 gustar 처럼 → <b>${e}</b>`));
      if (i % 2 === 0) items.push(write(`No ${PR[i % 6]} ___ ${t}. (gustar)`, `${["나는", "너는", "그는", "우리는", "너희는", "그들은"][i % 6]} ${sub} 좋아하지 않는다.`, g, `${pl ? "복수" : "단수/동사원형"} → <b>${g}</b>`));
    });
    C(items, [
      ["A mí me gusta, ¿y a ___?", "ti", ["tú", "te", "tí"], "나는 좋아, 너는?", "전치사 a 뒤에는 <b>ti</b> (강세 없음)"],
      ["___ gusta mucho el té.", "Me", ["Yo", "Mi", "A mí"], "나는 차를 아주 좋아한다.", "간접목적 대명사 <b>me</b>"],
      ["맞는 문장은?", "Me gustan los perros.", ["Yo gusto los perros.", "Me gusta los perros.", "Me gustan el perro."], "나는 개를 좋아한다.", "대상이 복수 → gustan"],
      ["맞는 문장은?", "A Pedro le gusta nadar.", ["Pedro gusta nadar.", "A Pedro gusta nadar.", "A Pedro le gustan nadar."], "페드로는 수영을 좋아한다.", "a + 사람 + le + gusta"],
      ["A mis hermanos ___ encanta jugar al fútbol.", "les", ["le", "los", "se"], "우리 형제들은 축구를 아주 좋아한다.", "복수 사람 → <b>les</b>"],
      ["¿Te gusta el ruido? — No, no me ___ nada.", "gusta", ["gustan", "gusto", "gustas"], "소음 좋아해? — 아니, 전혀.", "el ruido 단수 → gusta"],
      ["A nosotros ___ gustan las montañas.", "nos", ["nosotros", "os", "les"], "우리는 산을 좋아한다.", "<b>nos</b>"],
    ]);
    add("es-gustar", take(items, N));
  }

  /* ===== A1 · ir a + 동사원형 · 시간 ===== */
  {
    const items = [];
    const ACT = [["estudiar español", "스페인어를 공부할 거다"], ["comer paella", "빠에야를 먹을 거다"], ["viajar a México", "멕시코로 여행할 거다"], ["ver una película", "영화를 볼 거다"],
      ["salir con amigos", "친구들과 놀러 나갈 거다"], ["comprar un coche", "차를 살 거다"], ["jugar al tenis", "테니스를 칠 거다"], ["descansar", "쉴 거다"],
      ["limpiar la casa", "집을 청소할 거다"], ["cocinar para la familia", "가족을 위해 요리할 거다"]];
    const WHEN = [["mañana", "내일"], ["esta tarde", "오늘 오후에"], ["el fin de semana", "주말에"], ["esta noche", "오늘 밤에"]];
    ACT.forEach(([a, ko], i) => {
      [PS[i % PS.length], PS[(i + 3) % PS.length], PS[(i + 6) % PS.length]].forEach((p, j) => {
        const [w, wk] = WHEN[(i + j) % WHEN.length], r = `${IR[p.k]} a`;
        const q = `${cap(p.es)} ___ ${a} ${w}.`, kk = `${p.ko} ${wk} ${ko}.`;
        if (j === 2) items.push(write(q, kk, r, `ir 의 ${p.es} 형 + a → <b>${r}</b>`));
        else items.push(choice(q, kk, r, [IR[p.k], ...shuffle(oth(IR, p.k)).slice(0, 2).map((x) => x + " a"), `${IR[p.k]} de`], `ir(${p.es}) + <b>a</b> + 동사원형`));
      });
    });
    const T = [["Es la una.", "1시다."], ["Son las dos.", "2시다."], ["Son las tres y media.", "3시 반이다."], ["Son las cinco y cuarto.", "5시 15분이다."],
      ["Son las ocho menos cuarto.", "8시 15분 전이다."], ["Es la una y diez.", "1시 10분이다."], ["Son las doce.", "12시다."], ["Son las nueve y veinte.", "9시 20분이다."],
      ["Son las once menos diez.", "11시 10분 전이다."], ["Es la una y media.", "1시 반이다."]];
    T.forEach(([s, ko], i) => {
      const one = s.startsWith("Es la una");
      const wr = one ? [s.replace("Es la una", "Son las una"), s.replace("Es la una", "Es el uno"), s.replace("Es la una", "Son la una")] :
        [s.replace("Son las", "Es las"), s.replace("Son las", "Son los"), s.replace("Son las", "Es la")];
      if (/media|cuarto/.test(s)) wr.push(s.replace(/y media/, "y mitad").replace(/menos cuarto/, "y cuarto menos").replace(/y cuarto/, "y quince minutos de"));
      items.push(choice("맞는 시간 표현은?", ko, s, wr, one ? "1시는 단수 <b>Es la una</b>" : "2시부터는 복수 <b>Son las</b>"));
    });
    C(items, [
      ["La clase es ___ nueve.", "a las", ["en las", "a la", "las"], "수업은 9시에 있다.", "'~시에' → <b>a las</b>"],
      ["Comemos ___ una.", "a la", ["a las", "en la", "la"], "우리는 1시에 점심을 먹는다.", "1시에 → <b>a la</b> una"],
      ["¿Qué ___ es? — Son las seis.", "hora", ["horas", "tiempo", "vez"], "몇 시야? — 6시야.", "¿Qué <b>hora</b> es?"],
      ["Creo que ___ a llover.", "va", ["van", "voy", "vas"], "비가 올 것 같다.", "날씨(3인칭 단수) → <b>va a</b> llover"],
      ["¿Qué ___ a hacer el sábado?", "vas", ["vais a", "va a", "ir"], "토요일에 뭐 할 거야?", "tú → <b>vas</b> a"],
    ]);
    W(items, [
      ["Son las cuatro y ___. (4시 반)", "media", "4시 반이다.", "30분 → <b>y media</b>"],
      ["Son las diez menos ___. (10시 15분 전)", "cuarto", "10시 15분 전이다.", "15분 전 → <b>menos cuarto</b>"],
      ["___ la una y cinco.", ["Es", "es"], "1시 5분이다.", "1시는 단수 → <b>Es</b>"],
    ]);
    add("es-ir-a", take(items, N));
  }

  /* ===== A2 · 재귀동사 ===== */
  {
    const items = [];
    const REF = ["me", "te", "se", "nos", "os", "se"];
    const RF = [
      ["levantarse", null, "a las siete", "7시에 일어난다"], ["ducharse", null, "por la mañana", "아침에 샤워한다"], ["lavarse", null, "las manos", "손을 씻는다"],
      ["peinarse", null, "rápido", "빨리 머리를 빗는다"], ["quedarse", null, "en casa", "집에 머문다"], ["prepararse", null, "para el examen", "시험 준비를 한다"],
      ["despertarse", ["despierto", "despiertas", "despierta", "despertamos", "despertáis", "despiertan"], "temprano", "일찍 잠이 깬다"],
      ["acostarse", ["acuesto", "acuestas", "acuesta", "acostamos", "acostáis", "acuestan"], "a medianoche", "자정에 잠자리에 든다"],
      ["vestirse", ["visto", "vistes", "viste", "vestimos", "vestís", "visten"], "muy rápido", "아주 빨리 옷을 입는다"],
      ["sentarse", ["siento", "sientas", "sienta", "sentamos", "sentáis", "sientan"], "aquí", "여기 앉는다"],
      ["cepillarse", null, "los dientes", "이를 닦는다"], ["relajarse", null, "con música", "음악을 들으며 쉰다"],
    ];
    RF.forEach(([inf, irr, x, ko], i) => {
      const f = irr || conj(inf.slice(0, -2), "pres");
      [PS[i % PS.length], PS[(i + 4) % PS.length], PS[(i + 7) % PS.length]].forEach((p, j) => {
        const kk = `${p.ko} ${ko}.`;
        if (j === 0) items.push(choice(`${cap(p.es)} ___ ${f[p.k]} ${x}.`, kk, REF[p.k], ["me", "te", "se", "nos", "os"].filter((r) => r !== REF[p.k]), `${p.es} → 재귀대명사 <b>${REF[p.k]}</b>`));
        else if (j === 1) items.push(choice(`${cap(p.es)} ___ ${x}. (${inf})`, kk, `${REF[p.k]} ${f[p.k]}`, [`${REF[(p.k + 1) % 6] === REF[p.k] ? "me" : REF[(p.k + 1) % 6]} ${f[p.k]}`, f[p.k], `${REF[p.k]} ${f[(p.k + 2) % 6]}`, `se ${inf.slice(0, -2)}`].filter((w) => w !== `${REF[p.k]} ${f[p.k]}`), `${REF[p.k]} + ${f[p.k]}${irr ? " (어간 변화)" : ""}`));
        else items.push(write(`${cap(p.es)} ___ ${x}. (${inf})`, kk, `${REF[p.k]} ${f[p.k]}`, `<b>${REF[p.k]} ${f[p.k]}</b>`));
      });
    });
    C(items, [
      ["¿Cómo ___ llamas?", "te", ["se", "me", "tu"], "이름이 뭐야?", "tú → <b>te</b> llamas"],
      ["Mi hermana ___ llama Carmen.", "se", ["te", "me", "la"], "우리 언니 이름은 카르멘이야.", "3인칭 → <b>se</b>"],
      ["Me lavo ___ manos.", "las", ["mis", "mi", "unas"], "손을 씻는다.", "몸의 부위에는 정관사 → <b>las</b> manos"],
      ["Voy a ___ ahora.", "ducharme", ["ducharse", "duchar", "me duchar"], "지금 샤워할 거야.", "동사원형 끝에 붙여요 → <b>ducharme</b>"],
      ["___ voy a duchar ahora.", "Me", ["Te", "Se", "Yo me"], "지금 샤워할 거야.", "대명사를 앞에 둘 수도 있어요: <b>Me</b> voy a duchar"],
      ["Tenemos que ___ temprano.", "levantarnos", ["levantarse", "nos levantar", "levantamos"], "우리는 일찍 일어나야 한다.", "nosotros → <b>levantarnos</b>"],
      ["맞는 문장은?", "Me levanto a las seis.", ["Yo levanto a las seis.", "Me levanta a las seis.", "Levanto me a las seis."], "나는 6시에 일어난다.", "재귀대명사 + 활용형"],
      ["맞는 문장은?", "Los niños se acuestan pronto.", ["Los niños se acostan pronto.", "Los niños nos acuestan pronto.", "Los niños acuestan pronto."], "아이들은 일찍 잔다.", "acostarse: o → ue, se"],
      ["¿Por qué no ___ sientas aquí?", "te", ["se", "me", "tú"], "여기 앉지 그래?", "tú → <b>te</b> sientas"],
    ]);
    add("es-reflexive", take(items, N));
  }

  /* ===== A2 · 단순과거 (규칙) ===== */
  {
    const items = [];
    const WH = [["Ayer", "어제"], ["Anoche", "어젯밤"], ["El lunes pasado", "지난 월요일에"], ["En 2020", "2020년에"], ["La semana pasada", "지난주에"]];
    RV.filter((v) => v.inf !== "vivir").forEach((v, i) => {
      const f = conj(v.inf, "pret"), pr = conj(v.inf, "pres");
      [PS[i % PS.length], PS[(i + 3) % PS.length], PS[(i + 6) % PS.length]].forEach((p, j) => {
        const [w, wk] = WH[(i + j) % WH.length];
        const q = `${w} ${p.es} ___ ${v.obj}. (${v.inf})`, ko = `${wk} ${p.ko} ${v.ko[1]}.`;
        const wr = uniq([pr[p.k], ...shuffle(oth(f, p.k))]).filter((x) => x !== f[p.k]);
        if (p.k === 0 || p.k === 2) wr.unshift(f[p.k].normalize("NFD").replace(/́/g, ""));
        if (j === 2) items.push(write(q, ko, f[p.k], `${p.es} → <b>${f[p.k]}</b>`));
        else items.push(choice(q, ko, f[p.k], wr, `${p.es} 의 단순과거 → <b>${f[p.k]}</b>${p.k === 0 || p.k === 2 ? " (강세 부호!)" : ""}`));
      });
    });
    C(items, [
      ["Ayer ___ (yo) tarde al trabajo.", "llegué", ["llegé", "llegó", "llego"], "어제 나는 회사에 늦었다.", "-gar → yo 형 <b>-gué</b>"],
      ["Anoche ___ (yo) mis llaves por todas partes.", "busqué", ["buscé", "buscó", "busco"], "어젯밤 나는 열쇠를 사방에서 찾았다.", "-car → yo 형 <b>-qué</b>"],
      ["El lunes ___ (yo) un curso de yoga.", "empecé", ["empezé", "empezó", "empiezo"], "월요일에 나는 요가 수업을 시작했다.", "-zar → yo 형 <b>-cé</b>"],
      ["Ayer ___ (yo) la cuenta.", "pagué", ["pagé", "pagó", "pago"], "어제 내가 계산했다.", "-gar → <b>-gué</b>"],
      ["Mi abuelo ___ en Sevilla muchos años.", "vivió", ["vivo", "vivía", "vive"], "할아버지는 세비야에서 여러 해 사셨다.", "끝난 기간 → 단순과거 <b>vivió</b>"],
      ["En 2019 mis padres ___ en Chile.", "vivieron", ["vivían", "viven", "vivió"], "2019년에 부모님은 칠레에 사셨다.", "ellos → <b>vivieron</b>"],
      ["Ayer Pablo ___ el periódico.", "leyó", ["leió", "leó", "lee"], "어제 파블로는 신문을 읽었다.", "leer: 모음 사이 i → y: <b>leyó</b>"],
      ["맞는 문장은?", "Ayer hablé con mi madre.", ["Ayer hablo con mi madre.", "Ayer hablaste con mi madre yo.", "Ayer habló yo con mi madre."], "어제 엄마랑 이야기했다.", "yo → hablé"],
      ["Hablo ≠ habló: '그가 말했다'는?", "habló", ["hablo", "hablé", "hablá"], "그가 말했다", "3인칭 과거는 끝에 강세 <b>habló</b>"],
    ]);
    add("es-preterito", take(items, N));
  }

  /* ===== A2 · 단순과거 (불규칙) ===== */
  {
    const items = [];
    const PI = {
      ir: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
      tener: ["tuve", "tuviste", "tuvo", "tuvimos", "tuvisteis", "tuvieron"],
      hacer: ["hice", "hiciste", "hizo", "hicimos", "hicisteis", "hicieron"],
      estar: ["estuve", "estuviste", "estuvo", "estuvimos", "estuvisteis", "estuvieron"],
      poder: ["pude", "pudiste", "pudo", "pudimos", "pudisteis", "pudieron"],
      poner: ["puse", "pusiste", "puso", "pusimos", "pusisteis", "pusieron"],
      venir: ["vine", "viniste", "vino", "vinimos", "vinisteis", "vinieron"],
      decir: ["dije", "dijiste", "dijo", "dijimos", "dijisteis", "dijeron"],
      saber: ["supe", "supiste", "supo", "supimos", "supisteis", "supieron"],
    };
    const PRES = { ir: IR, tener: ["tengo", "tienes", "tiene", "tenemos", "tenéis", "tienen"], hacer: ["hago", "haces", "hace", "hacemos", "hacéis", "hacen"], estar: ESTAR,
      poder: ["puedo", "puedes", "puede", "podemos", "podéis", "pueden"], poner: ["pongo", "pones", "pone", "ponemos", "ponéis", "ponen"], venir: ["vengo", "vienes", "viene", "venimos", "venís", "vienen"],
      decir: ["digo", "dices", "dice", "decimos", "decís", "dicen"], saber: ["sé", "sabes", "sabe", "sabemos", "sabéis", "saben"] };
    const FAKE = { tener: ["tuvé", "tenió", "tení"], hacer: ["hací", "hició", "hicé"], estar: ["estuvé", "estó", "estuvió"], poder: ["pudé", "podió", "podí"],
      poner: ["pusé", "ponió", "poní"], venir: ["viné", "venió", "vení"], decir: ["dijé", "decieron", "dijieron"], saber: ["supé", "sabió", "sabí"], ir: ["fuí", "ié", "iró"] };
    const FR = [
      ["ir", "a Madrid el verano pasado", "지난여름 마드리드에 갔다"], ["ir", "al médico ayer", "어제 병원에 갔다"],
      ["tener", "un examen ayer", "어제 시험이 있었다"], ["tener", "mucha suerte", "운이 아주 좋았다"],
      ["hacer", "los deberes anoche", "어젯밤 숙제를 했다"], ["hacer", "una fiesta el sábado", "토요일에 파티를 열었다"],
      ["estar", "en casa todo el día", "하루 종일 집에 있었다"], ["estar", "en Perú dos semanas", "페루에 2주 있었다"],
      ["poder", "terminar el trabajo", "일을 끝낼 수 있었다"], ["poner", "la mesa", "상을 차렸다"],
      ["venir", "a la fiesta", "파티에 왔다"], ["decir", "la verdad", "진실을 말했다"], ["saber", "la noticia ayer", "어제 그 소식을 알게 됐다"],
    ];
    FR.forEach(([v, x, ko], i) => {
      const f = PI[v];
      [PS[(i * 2) % PS.length], PS[(i * 2 + 5) % PS.length], PS[(i * 2 + 7) % PS.length]].forEach((p, j) => {
        const q = `${cap(p.es)} ___ ${x}. (${v})`, kk = `${p.ko} ${ko}.`;
        const wr = uniq([PRES[v][p.k], ...(p.k === 0 || p.k === 2 ? [FAKE[v][p.k === 0 ? 0 : 1]] : []), ...shuffle(oth(f, p.k))]).filter((w) => w !== f[p.k]);
        if (j === 2) items.push(write(q, kk, f[p.k], `${v} 과거, ${p.es} → <b>${f[p.k]}</b>`));
        else items.push(choice(q, kk, f[p.k], wr.slice(0, 4), `${v} 과거, ${p.es} → <b>${f[p.k]}</b> (불규칙은 강세 부호 없음)`));
      });
    });
    C(items, [
      ["El concierto ___ increíble.", "fue", ["estuvo de", "era fue", "fui"], "콘서트는 굉장했다.", "ser 의 과거 3인칭 → <b>fue</b>"],
      ["Ayer ___ un día muy largo.", "fue", ["fui", "estuvo", "hizo"], "어제는 아주 긴 하루였다.", "ser → <b>fue</b>"],
      ["El año pasado ___ mucho calor.", "hizo", ["hació", "hice", "fue"], "작년엔 아주 더웠다.", "날씨 hacer → <b>hizo</b>"],
      ["Mis amigos me ___ la verdad.", "dijeron", ["dijieron", "decieron", "dicieron"], "친구들이 나에게 진실을 말했다.", "decir 의 ellos → <b>dijeron</b> (i 없음)"],
      ["¿Qué ___ (tú) el domingo?", "hiciste", ["haciste", "hizo", "hicistes"], "일요일에 뭐 했어?", "tú → <b>hiciste</b>"],
      ["맞는 문장은?", "Ayer tuve que trabajar.", ["Ayer tuvé que trabajar.", "Ayer tení que trabajar.", "Ayer tuvo que trabajar yo."], "어제 일해야 했다.", "tuve (강세 부호 없음)"],
      ["Fui a Madrid. → 여기서 fui 는?", "ir (갔다)", ["ser (~였다)", "estar (있었다)", "hacer (했다)"], "마드리드에 갔다.", "a + 장소 → ir"],
      ["Fue un día bonito. → 여기서 fue 는?", "ser (~였다)", ["ir (갔다)", "estar (있었다)", "hacer (했다)"], "멋진 하루였다.", "ser 와 ir 의 과거는 같아요. 문맥으로!"],
    ]);
    add("es-preterito-irr", take(items, N));
  }

  /* ===== A2 · 불완료과거와 단순과거 ===== */
  {
    const items = [];
    RV.forEach((v, i) => {
      const f = conj(v.inf, "impf"), pt = conj(v.inf, "pret");
      [PS[i % PS.length], PS[(i + 5) % PS.length]].forEach((p, j) => {
        const q = `Antes ${p.es} ___ ${v.obj}${v.inf === "vivir" || v.inf === "compartir" ? "" : " a menudo"}. (${v.inf})`, ko = `예전에 ${p.ko} ${v.ko[3]}.`;
        const wr = uniq([...(v.noPerf ? [] : [pt[p.k]]), ...shuffle(oth(f, p.k)), conj(v.inf, "pres")[p.k]]).filter((x) => x !== f[p.k]);
        if ((i + j) % 3 === 2) items.push(write(q, ko, f[p.k], `습관·반복 → 불완료과거 <b>${f[p.k]}</b>`));
        else items.push(choice(q, ko, f[p.k], wr, `과거의 습관 → 불완료과거 <b>${f[p.k]}</b>`));
      });
    });
    const IMP = { ser: ["era", "eras", "era", "éramos", "erais", "eran"], ir: ["iba", "ibas", "iba", "íbamos", "ibais", "iban"], ver: ["veía", "veías", "veía", "veíamos", "veíais", "veían"] };
    [["ser", "muy tímido", "아주 수줍음이 많았다", "muy tímidos"], ["ir", "al colegio a pie", "걸어서 학교에 다녔다"], ["ver", "dibujos animados", "만화를 보곤 했다"]].forEach(([v, x, ko, xp]) => {
      [PS[0], PS[2], PS[5], PS[7], PS[1]].forEach((p, j) => {
        const f = IMP[v], xx = p.k >= 3 && xp ? xp : x;
        const q = `De niño, ${p.es} ___ ${xx}. (${v})`.replace("De niño, nosotros", "De niños, nosotros").replace("De niño, ellos", "De niños, ellos");
        if (j === 4) items.push(write(q, `어렸을 때 ${p.ko} ${ko}.`, f[p.k], `${v} 의 불완료과거 → <b>${f[p.k]}</b>`));
        else items.push(choice(q, `어렸을 때 ${p.ko} ${ko}.`, f[p.k], oth(f, p.k).concat(v === "ser" ? ["fue", "eraba"] : v === "ir" ? ["fue", "iba a"] : ["vio", "vía"]), `불규칙 ${v} → <b>${f[p.k]}</b>`));
      });
    });
    C(items, [
      ["___ un libro cuando sonó el teléfono.", "Leía", ["Leí", "Leo", "Leyó"], "전화가 울렸을 때 나는 책을 읽고 있었다.", "진행 중이던 배경 → 불완료 <b>leía</b>"],
      ["Leía un libro cuando ___ el teléfono.", "sonó", ["sonaba", "suena", "sonó a"], "책을 읽고 있는데 전화가 울렸다.", "갑자기 일어난 일 → 단순과거 <b>sonó</b>"],
      ["___ sol y hacía calor.", "Hacía", ["Hizo", "Hace", "Hacíamos"], "해가 났고 더웠다.", "날씨 묘사(배경) → <b>hacía</b>"],
      ["De repente ___ a llover.", "empezó", ["empezaba", "empieza", "empecé"], "갑자기 비가 오기 시작했다.", "de repente → 단순과거"],
      ["Ayer ___ (yo) una hora en la piscina.", "nadé", ["nadaba", "nado", "nadó"], "어제 나는 수영장에서 한 시간 수영했다.", "정해진 한 번 → 단순과거"],
      ["Antes ___ (yo) todos los días.", "nadaba", ["nadé", "nado", "nadó"], "예전에 나는 매일 수영했다.", "반복 → 불완료"],
      ["Cuando era pequeña, ___ en un pueblo.", "vivía", ["viví", "vivo", "vivió"], "어렸을 때 나는 시골 마을에 살았다.", "어린 시절 배경 → 불완료"],
      ["El viaje ___ genial.", "fue", ["era", "iba", "estaba"], "여행은 정말 좋았다.", "끝난 일에 대한 평가 → 단순과거 <b>fue</b>"],
      ["Mi abuela ___ muy alta y tenía el pelo blanco.", "era", ["fue", "estuvo", "es"], "할머니는 키가 크고 머리가 하얬다.", "과거의 묘사 → <b>era</b>"],
      ["Mientras yo cocinaba, mi hermano ___ la tele.", "veía", ["vio", "ve", "vía"], "내가 요리하는 동안 동생은 TV를 보고 있었다.", "mientras + 동시 진행 → 불완료"],
      ["Eran las diez cuando ___ (nosotros) a casa.", "llegamos", ["llegábamos", "llegaron", "llegué"], "우리가 집에 도착했을 때 10시였다.", "도착(사건) → 단순과거"],
      ["Siempre ___ (nosotros) a la playa en agosto.", "íbamos", ["fuimos", "ibamos", "vamos"], "우리는 8월이면 늘 해변에 갔다.", "siempre (반복) → <b>íbamos</b> (강세 부호)"],
    ]);
    add("es-imperfecto", take(items, N));
  }

  /* ===== A2 · 현재완료 ===== */
  {
    const items = [];
    const WH = [["Hoy", "오늘"], ["Esta mañana", "오늘 아침에"], ["Esta semana", "이번 주에"], ["Este año", "올해"]];
    RV.filter((v) => !v.noPerf).forEach((v, i) => {
      const pp = part(v), pt = conj(v.inf, "pret");
      [PS[i % PS.length], PS[(i + 4) % PS.length], PS[(i + 8) % PS.length]].forEach((p, j) => {
        const [w, wk] = WH[(i + j) % WH.length], r = `${HABER[p.k]} ${pp}`;
        const q = `${w} ${p.es} ___ ${v.obj}. (${v.inf})`, ko = `${wk} ${p.ko} ${v.ko[1]}.`;
        const wr = [`${HABER[(p.k + 1) % 6]} ${pp}`, `${HABER[p.k]} ${ger(v.inf)}`, `${ESTAR[p.k]} ${pp}`, `${SER[p.k]} ${pp}`];
        if (v.pp) wr.unshift(`${HABER[p.k]} ${v.inf.slice(0, -2)}ido`);
        if (j === 2) items.push(write(q, ko, r, `haber(${HABER[p.k]}) + 과거분사 <b>${pp}</b>`));
        else items.push(choice(q, ko, r, wr, `haber + 과거분사 → <b>${r}</b>${v.pp ? " (불규칙 분사)" : ""}`));
      });
    });
    const IRP = [["hacer", "hecho", "los deberes", "숙제를 했다"], ["ver", "visto", "esa película", "그 영화를 봤다"], ["decir", "dicho", "nada", "아무 말도 안 했다", 1],
      ["volver", "vuelto", "a casa", "집에 돌아왔다"], ["poner", "puesto", "la mesa", "상을 차렸다"], ["romper", "roto", "un vaso", "컵을 깼다"], ["escribir", "escrito", "un correo", "이메일을 썼다"], ["abrir", "abierto", "la tienda", "가게 문을 열었다"]];
    const FK = { hacer: "hacido", ver: "veído", decir: "decido", volver: "volvido", poner: "ponido", romper: "rompido", escribir: "escribido", abrir: "abrido" };
    IRP.forEach(([v, pp, x, ko, neg], i) => {
      [PS[(i + 1) % PS.length], PS[(i + 6) % PS.length]].forEach((p, j) => {
        const q = `${cap(p.es)} ${neg ? "todavía no" : "ya"} ___ ${x}. (${v})`, r = `${HABER[p.k]} ${pp}`;
        const kk = `${p.ko} ${neg ? "아직" : "벌써"} ${ko}.`;
        if (j === 1) items.push(write(q, kk, r, `${v} → 불규칙 분사 <b>${pp}</b>`));
        else items.push(choice(q, kk, r, [`${HABER[p.k]} ${FK[v]}`, `${HABER[(p.k + 2) % 6]} ${pp}`, `${ESTAR[p.k]} ${pp}`], `${v} → <b>${pp}</b>`));
      });
    });
    C(items, [
      ["¿___ estado alguna vez en México?", "Has", ["Has sido", "Hay", "Habías"], "멕시코에 가 본 적 있어?", "경험 → 현재완료 <b>has</b> estado"],
      ["Nunca ___ (yo) sushi.", "he comido", ["comí nunca", "he comiendo", "ha comido"], "나는 초밥을 먹어 본 적이 없다.", "nunca + 현재완료"],
      ["맞는 문장은?", "Ya he terminado.", ["He ya terminado.", "Ya ha terminando.", "Ya he terminada."], "벌써 끝냈어.", "haber 와 분사 사이엔 아무것도 넣지 않아요"],
      ["맞는 문장은?", "Todavía no hemos comido.", ["Todavía no hemos comidos.", "No hemos todavía comido.", "Todavía no estamos comido."], "우리는 아직 밥을 안 먹었다.", "분사는 형태가 안 바뀌어요"],
      ["Esta mañana ___ (yo) muy temprano.", "me he levantado", ["he me levantado", "me ha levantado", "me levantado"], "오늘 아침 나는 아주 일찍 일어났다.", "재귀대명사는 haber 앞"],
      ["Mis padres ___ un coche nuevo este año.", "han comprado", ["has comprado", "hemos comprado", "han comprados"], "부모님이 올해 새 차를 사셨다.", "ellos → <b>han</b>"],
      ["¿Qué ___ (vosotros) hoy?", "habéis hecho", ["habéis hacido", "han hecho", "habéis hecha"], "너희 오늘 뭐 했어?", "vosotros → habéis + hecho"],
    ]);
    add("es-perfecto", take(items, N));
  }

  /* ===== A2 · 목적격 대명사 ===== */
  {
    const items = [];
    const DO = [["el libro", "lo", "그 책"], ["la carta", "la", "그 편지"], ["los zapatos", "los", "그 신발"], ["las llaves", "las", "그 열쇠"], ["el pan", "lo", "빵"],
      ["la cámara", "la", "그 카메라"], ["los billetes", "los", "그 표"], ["las fotos", "las", "그 사진들"], ["el coche", "lo", "그 차"], ["la sopa", "la", "그 수프"]];
    const VB = [["tengo", "가지고 있다"], ["compro", "산다"], ["busco", "찾는다"], ["necesito", "필요하다"]];
    DO.forEach(([n, pr, ko], i) => {
      const [v, vk] = VB[i % VB.length];
      items.push(choice(`¿${cap(n)}? ___ ${v} yo.`, `${ko}? 내가 ${vk}.`.replace("내가 필요하다", "나한테 필요하다"), pr, ["lo", "la", "los", "las", "le"].filter((x) => x !== pr), `${n} → <b>${pr}</b>`));
      items.push(write(`¿Tienes ${n}? — Sí, ___ tengo.`, `${ko} 있어? — 응, 있어.`, pr, `${n} → <b>${pr}</b>`));
    });
    const IO = [["a mi madre", "le", "엄마에게"], ["a mis amigos", "les", "친구들에게"], ["a ti", "te", "너에게"], ["a nosotros", "nos", "우리에게"], ["a vosotros", "os", "너희에게"], ["a Carlos", "le", "카를로스에게"], ["a mí", "me", "나에게"], ["a las niñas", "les", "여자아이들에게"]];
    IO.forEach(([a, pr, ko], i) => {
      const [v, vk, sub] = [["escribo", "편지를 쓴다", "yo"], ["regalo un libro", "책을 선물한다", "yo"], ["explica la lección", "수업 내용을 설명한다", "la profesora"], ["manda flores", "꽃을 보낸다", "Luis"]][i % 4];
      const S = sub === "yo" ? "" : cap(sub) + " ";
      const kS = sub === "yo" ? "나는" : sub === "Luis" ? "루이스는" : "선생님은";
      items.push(choice(`${S}___ ${v} ${a}.`, `${kS} ${ko} ${vk}.`, S ? pr : cap(pr), (S ? ["le", "les", "lo", "la", "me", "te", "nos"] : ["Le", "Les", "Lo", "La", "Me", "Te", "Nos"]).filter((x) => x.toLowerCase() !== pr), `간접 목적(~에게) ${a} → <b>${pr}</b>`));
    });
    C(items, [
      ["¿El regalo? ___ doy a Juan.", "Se lo", ["Le lo", "Lo le", "Se le"], "선물? 그거 후안한테 줄 거야.", "le + lo → <b>se lo</b>"],
      ["¿Las flores? ___ compro a mi madre.", "Se las", ["Le las", "Las le", "Se los"], "꽃? 엄마한테 사 드릴 거야.", "le + las → <b>se las</b>"],
      ["¿Me das la sal? — Sí, ahora ___ doy.", "te la", ["la te", "se la", "te lo"], "소금 줄래? — 응, 지금 줄게.", "간접(te) → 직접(la) 순서"],
      ["¿Me dejas tu bici? — Sí, ___ dejo.", "te la", ["se la", "la te", "te le"], "자전거 빌려줄래? — 응, 빌려줄게.", "te + la"],
      ["Voy a ___ mañana. (그 책을 사다)", "comprarlo", ["lo comprar", "comprarle", "comprárlo"], "내일 그거 살 거야.", "동사원형 끝에 붙여요: <b>comprarlo</b>"],
      ["¿Las llaves? ___, por favor.", "Dámelas", ["Me las da", "Dalasme", "Dame las"], "열쇠? 나한테 줘.", "긍정 명령 끝에 me + las: <b>dámelas</b>"],
      ["¿Conoces a Marta? — Sí, ___ conozco.", "la", ["le", "lo", "se"], "마르타 알아? — 응, 알아.", "사람 직접 목적어(여) → <b>la</b>"],
      ["¿Ves a los niños? — No, no ___ veo.", "los", ["les", "las", "lo"], "아이들 보여? — 아니, 안 보여.", "직접 목적어 남성 복수 → <b>los</b>"],
      ["A mi abuela ___ escribo cada semana.", "le", ["la", "lo", "se"], "할머니께 매주 편지를 쓴다.", "~에게 → 간접 <b>le</b>"],
      ["맞는 문장은?", "Te lo explico.", ["Lo te explico.", "Te le explico.", "Explico te lo."], "그거 설명해 줄게.", "간접 → 직접 순서, 동사 앞"],
      ["맞는 문장은?", "Se lo digo a Ana.", ["Le lo digo a Ana.", "Lo le digo a Ana.", "Se la digo a Ana lo."], "아나에게 그걸 말한다.", "le lo → se lo"],
      ["¿Me ayudas? — Sí, claro, ___ ayudo.", "te", ["me", "le", "lo"], "도와줄래? — 응, 물론 도와줄게.", "너를 → <b>te</b>"],
      ["¿Nos esperas? — Sí, ___ espero aquí.", "os", ["nos", "les", "los"], "우리 기다려 줄래? — 응, 여기서 기다릴게.", "너희를 → <b>os</b>"],
      ["Mi madre ___ llama todos los días.", "me", ["mi", "yo", "se"], "엄마는 매일 나에게 전화한다.", "나를/나에게 → <b>me</b>"],
      ["¿La película? Quiero ___ esta noche.", "verla", ["la ver", "verlo", "verle"], "그 영화? 오늘 밤에 보고 싶어.", "동사원형 끝에 붙여요 → <b>verla</b>"],
      ["¿El pastel? ___ estoy haciendo ahora.", "Lo", ["Le", "La", "Se"], "케이크? 지금 만들고 있어.", "el pastel → <b>lo</b> (estar 앞에 둘 수 있어요)"],
      ["¿Las cartas? Ya ___ he enviado.", "las", ["les", "los", "la"], "편지들? 벌써 보냈어.", "las cartas → <b>las</b>, haber 앞"],
      ["¿Has visto mi móvil? — Sí, ___ he visto en la cocina.", "lo", ["le", "la", "los"], "내 휴대폰 봤어? — 응, 부엌에서 봤어.", "el móvil → <b>lo</b>"],
    ]);
    add("es-objpron", take(items, N));
  }

  /* ===== A2 · 비교급·최상급 ===== */
  {
    const items = [];
    const CMP = [
      ["Madrid", "Toledo", "grande", "마드리드", "톨레도", "크다"], ["El autobús", "el tren", "rápido", "버스", "기차", "빠르다"], ["Mi hermana", "yo", "alta", "우리 언니", "나", "키가 크다"],
      ["Este libro", "ese", "interesante", "이 책", "그 책", "재미있다"], ["El té", "el café", "caro", "차", "커피", "비싸다"], ["Las montañas", "las playas", "tranquilas", "산", "해변", "조용하다"],
      ["Ana", "Luis", "simpática", "아나", "루이스", "다정하다"], ["Mi perro", "tu gato", "inteligente", "내 개", "네 고양이", "똑똑하다"],
      ["Valencia", "Málaga", "bonita", "발렌시아", "말라가", "예쁘다"], ["Este examen", "el otro", "difícil", "이 시험", "다른 시험", "어렵다"],
      ["El taxi", "el metro", "barato", "택시", "지하철", "싸다"], ["Mi abuelo", "mi padre", "alto", "우리 할아버지", "우리 아빠", "키가 크다"],
    ];
    CMP.forEach(([a, b, adj, ak, bk, kk], i) => {
      const v = a.startsWith("Las ") ? "son" : "es", kind = i % 3, A = josa(ak, "은", "는");
      if (kind === 0) {
        items.push(choice(`${a} ${v} ___ ${adj} que ${b}.`, `${A} ${bk}보다 더 ${kk}.`, "más", ["tan", "menos", "muy"], "~보다 더 → <b>más</b> … que"));
        items.push(write(`${a} ${v} más ${adj} ___ ${b}.`, `${A} ${bk}보다 더 ${kk}.`, "que", "más … <b>que</b>"));
      } else if (kind === 1) {
        items.push(choice(`${a} ${v} ___ ${adj} que ${b}.`, `${A} ${bk}보다 덜 ${kk}.`, "menos", ["más", "tan", "muy"], "~보다 덜 → <b>menos</b> … que"));
        items.push(choice(`${a} ${v} menos ${adj} ___ ${b}.`, `${A} ${bk}보다 덜 ${kk}.`, "que", ["como", "de", "tan"], "menos … <b>que</b>"));
      } else {
        items.push(choice(`${a} ${v} tan ${adj} ___ ${b}.`, `${A} ${bk}만큼 ${kk}.`, "como", ["que", "de", "más"], "tan … <b>como</b> (~만큼)"));
        items.push(choice(`${a} ${v} ___ ${adj} como ${b}.`, `${A} ${bk}만큼 ${kk}.`, "tan", ["tanto", "más", "muy"], "형용사 앞 → <b>tan</b> … como"));
      }
    });
    C(items, [
      ["Este café es ___ que el de ayer.", "mejor", ["más bueno", "más mejor", "buenísimo"], "이 커피가 어제 것보다 낫다.", "bueno 의 비교급 → <b>mejor</b>"],
      ["Hoy estoy ___ que ayer.", "peor", ["más malo", "más peor", "mal"], "오늘은 어제보다 몸이 더 안 좋다.", "mal 의 비교급 → <b>peor</b>"],
      ["Mi hermano es ___ que yo.", "mayor", ["más mayor", "más grande de", "mejor"], "형은 나보다 나이가 많다.", "나이 많음 → <b>mayor</b>"],
      ["Ana es ___ que Luis.", "menor", ["más menor", "menos", "peor"], "아나는 루이스보다 어리다.", "나이 적음 → <b>menor</b>"],
      ["Es la ciudad más bonita ___ España.", "de", ["que", "en", "como"], "스페인에서 가장 예쁜 도시다.", "최상급 범위 → <b>de</b>"],
      ["Es ___ restaurante de la ciudad.", "el mejor", ["el más bueno", "el más mejor", "mejor"], "이 도시 최고의 식당이다.", "최상급 → <b>el mejor</b>"],
      ["Marta es ___ alumna de la clase.", "la más trabajadora", ["la más trabajador", "más trabajadora", "la trabajadora más que"], "마르타는 반에서 가장 성실한 학생이다.", "la + más + 형용사(여성)"],
      ["Estos zapatos son ___ más caros de la tienda.", "los", ["las", "el", "más"], "이 신발이 가게에서 가장 비싸다.", "남성 복수 → <b>los</b> más"],
      ["La paella está ___. (rico, 아주)", "riquísima", ["riquisima", "ricísima", "muy riquísima"], "빠에야가 정말 맛있다.", "rico → <b>riquísima</b> (c → qu)"],
      ["Tu novio es ___. (guapo, 아주)", "guapísimo", ["guapisimo", "muy guapísimo", "guapoísimo"], "네 남자친구 정말 잘생겼다.", "guapo → <b>guapísimo</b>"],
      ["Tengo ___ libros como tú.", "tantos", ["tan", "tanto", "tantas"], "나는 너만큼 책이 많다.", "명사 libros(남성 복수) → <b>tantos</b>"],
      ["No tengo ___ paciencia como tú.", "tanta", ["tan", "tanto", "tantas"], "나는 너만큼 참을성이 없다.", "paciencia(여성 단수) → <b>tanta</b>"],
      ["Trabajo ___ como mi padre.", "tanto", ["tan", "tanta", "más"], "나는 아빠만큼 일한다.", "동사 뒤 → <b>tanto</b> como"],
      ["맞는 문장은?", "Juan es más alto que Pedro.", ["Juan es más alto como Pedro.", "Juan es tan alto que Pedro.", "Juan es más alto de Pedro."], "후안은 페드로보다 키가 크다.", "más … que"],
      ["Mi casa es ___ grande como la tuya.", "tan", ["tanto", "tanta", "más"], "우리 집은 너희 집만큼 크다.", "형용사 앞 → <b>tan</b>"],
      ["Hay ___ gente como ayer.", "tanta", ["tan", "tanto", "tantas"], "어제만큼 사람이 많다.", "gente(여성 단수) → <b>tanta</b>"],
      ["Esta es la peor película ___ año.", "del", ["que el", "en el", "como el"], "올해 최악의 영화다.", "최상급 범위 de + el → <b>del</b>"],
      ["Luis canta ___ que yo.", "mejor", ["más bien", "más bueno", "bueno"], "루이스는 나보다 노래를 잘한다.", "bien 의 비교급 → <b>mejor</b>"],
      ["Es el chico más alto ___ la clase.", "de", ["que", "en", "como"], "반에서 가장 키가 큰 남자애다.", "최상급 + <b>de</b>"],
      ["Este ejercicio es ___. (fácil, 아주)", "facilísimo", ["fácilísimo", "muy facilísimo", "facilisimo"], "이 연습 문제는 아주 쉽다.", "fácil → <b>facilísimo</b> (원래 강세 부호는 빠져요)"],
      ["Este hotel es ___ caro que el otro.", "menos", ["tan", "más bien", "poco"], "이 호텔은 다른 곳보다 덜 비싸다.", "~보다 덜 → <b>menos</b>"],
    ]);
    add("es-compar", take(items, N));
  }

  /* ===== A2 · 현재진행형 ===== */
  {
    const items = [];
    RV.filter((v) => v.inf !== "vivir" && v.inf !== "compartir").forEach((v, i) => {
      const g = ger(v.inf);
      [PS[i % PS.length], PS[(i + 3) % PS.length], PS[(i + 7) % PS.length]].forEach((p, j) => {
        const r = `${ESTAR[p.k]} ${g}`, q = `Ahora ${p.es} ___ ${v.obj}. (${v.inf})`, ko = `지금 ${p.ko} ${v.ko[2]}.`;
        if (j === 2) items.push(write(q, ko, r, `estar + 현재분사 → <b>${r}</b>`));
        else items.push(choice(q, ko, r, [`${ESTAR[p.k]} ${v.inf}`, `${ESTAR[p.k]} ${part(v)}`, `${SER[p.k]} ${g}`, `${ESTAR[(p.k + 1) % 6]} ${g}`], `estar(${ESTAR[p.k]}) + <b>${g}</b>`));
      });
    });
    const IG = [["leer", "leyendo", "leiendo", "un libro", "책을 읽고 있다"], ["dormir", "durmiendo", "dormiendo", "la siesta", "낮잠을 자고 있다"], ["pedir", "pidiendo", "pediendo", "la cuenta", "계산서를 달라고 하고 있다"],
      ["decir", "diciendo", "deciendo", "la verdad", "진실을 말하고 있다"], ["oír", "oyendo", "oiendo", "la radio", "라디오를 듣고 있다"], ["traer", "trayendo", "traiendo", "las bebidas", "음료를 가져오고 있다"],
      ["servir", "sirviendo", "serviendo", "la comida", "음식을 내오고 있다"], ["construir", "construyendo", "construiendo", "una casa", "집을 짓고 있다"]];
    IG.forEach(([v, g, fk, x, ko], i) => {
      [PS[(i * 2) % PS.length], PS[(i * 2 + 5) % PS.length]].forEach((p, j) => {
        const r = `${ESTAR[p.k]} ${g}`, q = `${cap(p.es)} ___ ${x}. (${v})`, kk = `${p.ko} ${ko}.`;
        if (j === 1) items.push(write(q, kk, r, `${v} → 불규칙 분사 <b>${g}</b>`));
        else items.push(choice(q, kk, r, [`${ESTAR[p.k]} ${fk}`, `${ESTAR[p.k]} ${v}`, `${SER[p.k]} ${g}`], `${v} → <b>${g}</b>`));
      });
    });
    C(items, [
      ["¿Qué ___ haciendo?", "estás", ["eres", "estas", "está a"], "뭐 하고 있어?", "tú → <b>estás</b> haciendo"],
      ["___ duchando. ¡Espera!", "Me estoy", ["Estoy me", "Me soy", "Estoy"], "나 샤워 중이야. 기다려!", "대명사는 estar 앞에: <b>Me estoy</b> duchando"],
      ["Estoy ___. (ducharse)", "duchándome", ["duchandome", "duchándose", "me duchando"], "샤워하고 있어.", "분사 끝에 붙이면 강세 부호 추가: <b>duchándome</b>"],
      ["Los niños están ___ en el parque. (jugar)", "jugando", ["juegando", "jugiendo", "juegan"], "아이들이 공원에서 놀고 있다.", "jugar → <b>jugando</b>"],
      ["¿Adónde vas? — Estoy ___ al banco. (ir)", "yendo", ["iendo", "ido", "voy"], "어디 가? — 은행에 가는 중이야.", "ir → <b>yendo</b>"],
      ["맞는 문장은?", "Está lloviendo mucho.", ["Es lloviendo mucho.", "Está llueviendo mucho.", "Está llover mucho."], "비가 많이 오고 있다.", "llover → lloviendo"],
      ["Ahora mismo mis padres ___ la cena.", "están preparando", ["son preparando", "están preparado", "está preparando"], "지금 부모님이 저녁을 준비하고 계신다.", "ellos → <b>están</b> + preparando"],
    ]);
    add("es-progresivo", take(items, N));
  }

  /* ===== A2 · 긍정 명령 (tú · usted) ===== */
  {
    const items = [];
    const IMV = [
      ["hablar", "habla", "hable", "más despacio", "더 천천히 말해", "더 천천히 말씀하세요"],
      ["comer", "come", "coma", "más fruta", "과일 더 먹어", "과일을 더 드세요"],
      ["escribir", "escribe", "escriba", "aquí", "여기에 써", "여기에 쓰세요"],
      ["abrir", "abre", "abra", "la puerta", "문 열어", "문을 열어 주세요"],
      ["tomar", "toma", "tome", "un café", "커피 한 잔 마셔", "커피 한 잔 드세요"],
      ["leer", "lee", "lea", "este texto", "이 글 읽어", "이 글을 읽으세요"],
      ["esperar", "espera", "espere", "un momento", "잠깐 기다려", "잠시만 기다리세요"],
      ["mirar", "mira", "mire", "esto", "이거 봐", "이걸 보세요"],
      ["venir", "ven", "venga", "aquí", "이리 와", "이리 오세요"],
      ["hacer", "haz", "haga", "los ejercicios", "연습 문제 풀어", "연습 문제를 푸세요"],
      ["decir", "di", "diga", "la verdad", "진실을 말해", "진실을 말씀하세요"],
      ["ir", "ve", "vaya", "a la derecha", "오른쪽으로 가", "오른쪽으로 가세요"],
      ["poner", "pon", "ponga", "la mesa", "상 차려", "상을 차려 주세요"],
      ["salir", "sal", "salga", "por aquí", "이쪽으로 나가", "이쪽으로 나가세요"],
      ["tener", "ten", "tenga", "cuidado", "조심해", "조심하세요"],
      ["cerrar", "cierra", "cierre", "la ventana", "창문 닫아", "창문을 닫아 주세요"],
      ["volver", "vuelve", "vuelva", "pronto", "빨리 돌아와", "빨리 돌아오세요"],
      ["traer", "trae", "traiga", "la cuenta", "계산서 가져와", "계산서 가져다주세요"],
    ];
    const PRT = { hablar: "hablas", comer: "comes", escribir: "escribes", abrir: "abres", tomar: "tomas", leer: "lees", esperar: "esperas", mirar: "miras", venir: "vienes",
      hacer: "haces", decir: "dices", ir: "vas", poner: "pones", salir: "sales", tener: "tienes", cerrar: "cierras", volver: "vuelves", traer: "traes" };
    IMV.forEach(([v, t, u, x, kt, ku], i) => {
      const irr = !t.match(/[ae]$/) || ["cierra", "vuelve"].includes(t);
      items.push(choice(`(tú) ___ ${x}, por favor.`, `(친구에게) ${kt}.`, cap(t), [cap(u), cap(PRT[v]), cap(v)].filter((w) => w !== cap(t)), irr ? `불규칙 tú 명령 → <b>${t}</b>` : `tú 명령 = 현재 él형 → <b>${t}</b>`));
      items.push(choice(`(usted) ___ ${x}, por favor.`, `(손님에게) ${ku}.`, cap(u), [cap(t), cap(PRT[v]), cap(v)].filter((w) => w !== cap(u)), `usted 명령 → <b>${u}</b>`));
      if (i % 2 === 0) items.push(write(`(tú, ${v}) ___ ${x}.`, `${kt}.`, [t, cap(t)], `→ <b>${t}</b>`));
      else items.push(write(`(usted, ${v}) ___ ${x}.`, `${ku}.`, [u, cap(u)], `→ <b>${u}</b>`));
    });
    C(items, [
      ["(usted) ___, por favor. (sentarse)", "Siéntese", ["Se siente", "Siéntase", "Siéntate"], "앉으세요.", "긍정 명령 끝에 se → <b>siéntese</b>"],
      ["(tú) ___. (sentarse)", "Siéntate", ["Te sienta", "Siéntese", "Sientate"], "앉아.", "tú → <b>siéntate</b> (강세 부호)"],
      ["(teléfono) ___, ¿en qué puedo ayudarle?", "Dígame", ["Dime", "Me diga", "Dígalo"], "(전화) 여보세요, 무엇을 도와드릴까요?", "usted + me → <b>dígame</b>"],
      ["___ esta noche. (llamar, tú + me)", "Llámame", ["Me llama", "Llamame", "Llámeme"], "오늘 밤에 전화해.", "tú 명령 + me → <b>llámame</b>"],
      ["___ ya, que es tarde. (levantarse, tú)", "Levántate", ["Te levanta", "Levántese", "Levantate"], "이제 일어나, 늦었어.", "<b>levántate</b>"],
      ["Niño, ___ bueno.", "sé", ["se", "es", "sea"], "얘야, 착하게 굴어.", "ser 의 tú 명령 → <b>sé</b>"],
      ["Señora, ___ paciencia, por favor.", "tenga", ["ten", "tiene", "tenía"], "부인, 조금만 참아 주세요.", "tener → usted <b>tenga</b>"],
    ]);
    add("es-imperativo", take(items, N));
  }

  /* ===== A2 · por 와 para ===== */
  {
    const items = [];
    [
      ["Estudio ___ aprender.", "para", "배우려고 공부한다.", "목적 + 동사원형 → para"],
      ["Este regalo es ___ ti.", "para", "이 선물은 너를 위한 거야.", "받는 사람 → para"],
      ["Salgo ___ Barcelona mañana.", "para", "내일 바르셀로나로 떠난다.", "목적지 → para"],
      ["Lo necesito ___ el lunes.", "para", "월요일까지 그게 필요해.", "기한 → para"],
      ["___ mí, es fácil.", "Para", "내가 보기엔 쉬워.", "의견 → para mí"],
      ["Gracias ___ tu ayuda.", "por", "도와줘서 고마워.", "gracias por"],
      ["Paseamos ___ el parque.", "por", "우리는 공원을 산책한다.", "지나가는 곳 → por"],
      ["Trabajo ___ la tarde.", "por", "나는 오후에 일한다.", "막연한 때 → por la tarde"],
      ["Hablamos ___ teléfono.", "por", "우리는 전화로 이야기한다.", "수단 → por"],
      ["Lo compré ___ diez euros.", "por", "10유로에 샀다.", "가격 → por"],
      ["Ahorro ___ viajar.", "para", "여행하려고 돈을 모은다.", "목적 → para"],
      ["No salimos ___ la lluvia.", "por", "비 때문에 안 나갔다.", "원인 → por"],
      ["Este tren va ___ Sevilla.", "para", "이 기차는 세비야행이다.", "목적지 → para"],
      ["Viví en Lima ___ tres años.", "por", "리마에 3년 동안 살았다.", "기간 → por (생략도 가능)"],
      ["Necesito gafas ___ leer.", "para", "책 읽으려면 안경이 필요해.", "용도 → para"],
      ["El tren pasa ___ Zaragoza.", "por", "기차가 사라고사를 지나간다.", "경유 → por"],
      ["___ favor, ¿me ayudas?", "Por", "부탁인데, 도와줄래?", "por favor"],
      ["Llovió mucho; ___ eso no fuimos.", "por", "비가 많이 와서 안 갔다.", "por eso = 그래서"],
      ["Me gustan las frutas, ___ ejemplo, las fresas.", "por", "과일을 좋아해, 예를 들면 딸기.", "por ejemplo"],
      ["Este vaso es ___ el agua.", "para", "이 컵은 물 마시는 용이다.", "용도 → para"],
      ["Te mando las fotos ___ correo.", "por", "사진을 메일로 보낼게.", "수단 → por"],
      ["Voy al mercado ___ comprar fruta.", "para", "과일 사러 시장에 간다.", "목적 → para"],
      ["Te cambio mi bocadillo ___ tu manzana.", "por", "내 샌드위치를 네 사과랑 바꿔 줄게.", "교환 → por"],
      ["Trabaja ___ una empresa alemana.", "para", "그는 독일 회사에서(를 위해) 일한다.", "고용주 → para"],
      ["Estoy aquí ___ ayudarte.", "para", "너를 도우려고 여기 있어.", "목적 → para"],
      ["Muchas gracias ___ venir.", "por", "와 줘서 정말 고마워.", "gracias por + 동사원형"],
      ["Llamo ___ la mañana, ¿vale?", "por", "아침에 전화할게, 알았지?", "막연한 때 → por la mañana"],
      ["Los deberes son ___ mañana.", "para", "숙제는 내일까지다.", "기한 → para"],
      ["El autobús pasa ___ delante de mi casa.", "por", "버스가 우리 집 앞을 지나간다.", "경로 → por"],
      ["Es muy alto ___ su edad.", "para", "나이에 비해 키가 아주 크다.", "기준 비교 → para"],
      ["Me preocupo ___ ti.", "por", "네가 걱정돼.", "preocuparse por"],
      ["Hay una carta ___ usted.", "para", "당신에게 온 편지가 있어요.", "받는 사람 → para"],
      ["Entramos ___ la puerta de atrás.", "por", "우리는 뒷문으로 들어갔다.", "통과 → por"],
      ["Corro todos los días ___ estar en forma.", "para", "건강을 유지하려고 매일 달린다.", "목적 → para"],
      ["Me dieron un premio ___ mi trabajo.", "por", "내 작업 덕분에 상을 받았다.", "원인·이유 → por"],
      ["Una mesa ___ dos, por favor.", "para", "2인용 테이블 부탁해요.", "용도·대상 → para"],
      ["Viajamos ___ toda Europa.", "por", "우리는 유럽 곳곳을 여행했다.", "범위·경로 → por"],
      ["¿___ qué estudias español? — Para trabajar en México.", "Para", "무엇 때문에(무엇을 위해) 스페인어를 공부해? — 멕시코에서 일하려고.", "목적을 물음 → ¿para qué?"],
      ["¿___ qué no viniste? — Porque estaba enfermo.", "Por", "왜 안 왔어? — 아팠거든.", "이유를 물음 → ¿por qué?"],
    ].forEach(([q, a, ko, e], i) => {
      const other = /^p/.test(a) ? (a === "para" ? "por" : "para") : a === "Para" ? "Por" : "Para";
      if (i % 4 === 3) items.push(write(q, ko, [a, a.toLowerCase(), cap(a)], `→ <b>${a}</b> (${e})`));
      else items.push(choice(q, ko, a, [other], `→ <b>${a}</b> (${e})`));
    });
    C(items, [
      ["맞는 문장은?", "Gracias por el regalo.", ["Gracias para el regalo.", "Gracias de el regalo.", "Gracias por la regalo."], "선물 고마워.", "gracias por"],
      ["맞는 문장은?", "Salimos para Madrid a las ocho.", ["Salimos por Madrid a las ocho para.", "Salimos de para Madrid a las ocho.", "Salimos para a Madrid a las ocho."], "우리는 8시에 마드리드로 떠난다.", "목적지 → para"],
      ["맞는 문장은?", "Estudio para ser médico.", ["Estudio por ser médico.", "Estudio para soy médico.", "Estudio para un médico ser."], "의사가 되려고 공부한다.", "목적 → para + 동사원형"],
    ]);
    add("es-por-para", take(items, N));
  }
})();
