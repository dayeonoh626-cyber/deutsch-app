/* 폴란드어 문법 문제 은행 — A1 (grammar.js 레슨 10개) */
(function () {
  const { add, choice, write, take, cap, uniq } = window.GG;
  const N = 60;
  const F = (s) => s.split(" ");
  const oth = (forms, k) => uniq(forms.filter((f, i) => i !== k && f !== forms[k]));
  const both = (a) => uniq([a, cap(a)]);

  /* 발음·철자: [빈칸 단어, 정답, 오답, 뜻, 해설] */
  add("pl-alphabet", take([
    ["___yżka", "ł", "l w u", "숟가락", "ł = 영어 w 소리"], ["___ino", "w", "ł v b", "와인", "w = v 소리"],
    ["___afa", "sz", "cz rz ch", "옷장", "sh 소리 = sz"], ["___arny", "cz", "sz ch c", "검은", "ch(추) 소리 = cz"], ["___eka", "rz", "sz cz r", "강", "zh 소리 = rz"],
    ["___ona", "ż", "z sz ź", "아내", "zh 소리 = ż"], ["___łopiec", "ch", "cz sz h", "소년", "흐 소리 = ch"], ["dw___rzec", "o", "ó u a", "기차역", "여기는 '오' 소리"],
    ["st___ł", "ó", "o ą e", "식탁", "ó = 우 소리"], ["ogr___d", "ó", "o ę a", "정원", "ó = 우 소리"], ["m___ż", "ą", "ę o a", "남편", "옹 소리 = ą"],
    ["z___b", "ą", "ę o e", "이, 치아", "옴 소리 = ą"], ["dzi___kuję", "ę", "ą e y", "고맙습니다", "엥 소리 = ę"], ["pi___ć", "ę", "ą e a", "다섯", "엥 소리 = ę"],
    ["___roda", "ś", "sz s ź", "수요일", "부드러운 시 = ś"], ["mi___o", "ł", "l w j", "반갑게", "ł = w 소리"], ["ko___", "ń", "n m ł", "말(馬)", "부드러운 니 = ń"],
    ["ma___o", "sł", "sl zł szł", "버터", "masło"], ["___leb", "ch", "h k cz", "빵", "chleb은 ch로 써요"], ["___erbata", "h", "ch g k", "차", "herbata는 h로 써요"],
    ["jab___ko", "ł", "l w u", "사과", "jabłko"], ["kobi___ta", "e", "ę a y", "여자", "kobieta"], ["cze___ć", "ś", "sz s ż", "안녕", "cześć"],
    ["ksi___żka", "ą", "ę o a", "책", "książka"], ["___ółty", "ż", "rz z ź", "노란", "żółty는 ż로 써요"], ["mo___e", "rz", "ż sz r", "바다", "morze는 rz로 써요"],
    ["___ycie", "ż", "rz sz z", "삶", "życie는 ż로 써요"], ["l___to", "a", "ą e o", "여름", "lato"],
  ].filter((x) => x[2]).map(([q, a, w, ko, e]) => choice(q, ko, a, F(w), e)), N));

  /* 인칭: [주어, 뜻, 칸] 칸 = ja ty on my wy oni */
  const PS = [["Ja", "나는", 0], ["Ty", "너는", 1], ["On", "그는", 2], ["Ewa", "에바는", 2], ["Pani Nowak", "노박 씨는", 2], ["My", "우리는", 3], ["Wy", "너희는", 4], ["Oni", "그들은", 5], ["Dzieci", "아이들은", 5]];
  const conj = (rows) => rows.flatMap(([inf, forms, tail, ko], r) => PS.map(([p, pk, k], i) => {
    const f = F(forms), q = `${p} ___ ${tail}.`, e = `${p} → <b>${f[k]}</b>`;
    return (r + i) % 3 === 2 ? write(q + ` (${inf})`, `${pk} ${ko}.`, f[k], e) : choice(q, `${pk} ${ko}.`, f[k], oth(f, k), e);
  }));
  const BYC = "jestem jesteś jest jesteśmy jesteście są";
  add("pl-byc", take(conj([["być", BYC, "w domu", "집에 있어요"], ["być", BYC, "z Korei", "한국에서 왔어요"], ["być", BYC, "w pracy", "직장에 있어요"], ["być", BYC, "w Krakowie", "크라쿠프에 있어요"], ["być", BYC, "tutaj", "여기 있어요"], ["być", BYC, "na lotnisku", "공항에 있어요"], ["być", BYC, "w szkole", "학교에 있어요"]]), N));
  const am = (s) => ["m", "sz", "", "my", "cie"].map((x) => s + x).concat(s + "ją").join(" ");
  const uj = (s) => ["uję", "ujesz", "uje", "ujemy", "ujecie", "ują"].map((x) => s + x).join(" ");
  add("pl-present", take(conj([
    ["mieszkać", am("mieszka"), "w Warszawie", "바르샤바에 살아요"], ["czytać", am("czyta"), "książkę", "책을 읽어요"], ["grać", am("gra"), "w tenisa", "테니스를 쳐요"], ["czekać", am("czeka"), "na autobus", "버스를 기다려요"],
    ["słuchać", am("słucha"), "muzyki", "음악을 들어요"], ["mieć", "mam masz ma mamy macie mają", "nowy telefon", "새 휴대폰이 있어요"], ["robić", "robię robisz robi robimy robicie robią", "obiad", "점심을 만들어요"],
    ["lubić", "lubię lubisz lubi lubimy lubicie lubią", "polskie jedzenie", "폴란드 음식을 좋아해요"], ["mówić", "mówię mówisz mówi mówimy mówicie mówią", "po polsku", "폴란드어를 해요"], ["uczyć się", "uczę uczysz uczy uczymy uczycie uczą", "się polskiego", "폴란드어를 배워요"],
    ["pracować", uj("prac"), "w biurze", "사무실에서 일해요"], ["kupować", uj("kup"), "chleb", "빵을 사요"], ["gotować", uj("got"), "zupę", "수프를 끓여요"], ["pić", "piję pijesz pije pijemy pijecie piją", "kawę", "커피를 마셔요"],
    ["chcieć", "chcę chcesz chce chcemy chcecie chcą", "iść do kina", "영화관에 가고 싶어요"], ["móc", "mogę możesz może możemy możecie mogą", "poczekać", "기다릴 수 있어요"], ["iść", "idę idziesz idzie idziemy idziecie idą", "do domu", "집에 가요"],
    ["jechać", "jadę jedziesz jedzie jedziemy jedziecie jadą", "do Gdańska", "그단스크에 가요"], ["jeść", "jem jesz je jemy jecie jedzą", "śniadanie", "아침을 먹어요"], ["pisać", "piszę piszesz pisze piszemy piszecie piszą", "list", "편지를 써요"],
  ]), 120));

  /* 명사: [주격, 성(m 남성·사물 / a 남성·사람동물 / f / n), 대격, 생격, 조격, 뜻] */
  const W = `kawa f kawę kawy kawą 커피|herbata f herbatę herbaty herbatą 차|woda f wodę wody wodą 물|zupa f zupę zupy zupą 수프|książka f książkę książki książką 책|torba f torbę torby torbą 가방|mapa f mapę mapy mapą 지도|gazeta f gazetę gazety gazetą 신문|siostra f siostrę siostry siostrą 자매|córka f córkę córki córką 딸|lampa f lampę lampy lampą 램프|kurtka f kurtkę kurtki kurtką 점퍼
brat a brata brata bratem 남자 형제|kot a kota kota kotem 고양이|pies a psa psa psem 개|syn a syna syna synem 아들|sąsiad a sąsiada sąsiada sąsiadem 이웃|nauczyciel a nauczyciela nauczyciela nauczycielem 선생님
dom m dom domu domem 집|ser m ser sera serem 치즈|chleb m chleb chleba chlebem 빵|samochód m samochód samochodu samochodem 자동차|rower m rower roweru rowerem 자전거|telefon m telefon telefonu telefonem 휴대폰|bilet m bilet biletu biletem 표|sweter m sweter swetra swetrem 스웨터
piwo n piwo piwa piwem 맥주|mleko n mleko mleka mlekiem 우유|jabłko n jabłko jabłka jabłkiem 사과|okno n okno okna oknem 창문|zdjęcie n zdjęcie zdjęcia zdjęciem 사진|krzesło n krzesło krzesła krzesłem 의자|mieszkanie n mieszkanie mieszkania mieszkaniem 집, 아파트|masło n masło masła masłem 버터`
    .split(/[|\n]/).map((r) => { const x = r.trim().split(" "); return { n: x[0], g: x[1], acc: x[2], gen: x[3], ins: x[4], ko: x.slice(5).join(" ") }; });
  const G = { m: 0, a: 0, f: 1, n: 2 }, GN = ["남성", "여성", "중성"], DEM = ["ten", "ta", "to"], MY = ["mój", "moja", "moje"], YOUR = ["twój", "twoja", "twoje"];
  add("pl-gender", take(W.flatMap((w) => {
    const g = G[w.g];
    return [choice(`___ ${w.n}`, `이 ${w.ko}`, DEM[g], oth(DEM, g), `${w.n}: ${GN[g]} → <b>${DEM[g]}</b>`), choice(`To jest ___ ${w.n}.`, `이건 나의 것이에요: ${w.ko}`, MY[g], oth(MY, g), `${GN[g]} → <b>${MY[g]}</b>`), write(`Gdzie jest ___ ${w.n}? (twój)`, `네 것은 어디 있어? (${w.ko})`, YOUR[g], `${GN[g]} → <b>${YOUR[g]}</b>`)];
  }), 90));
  const ADJ = [["dobry", "dobra", "dobre", "좋은"], ["nowy", "nowa", "nowe", "새로운"], ["duży", "duża", "duże", "큰"], ["mały", "mała", "małe", "작은"], ["drogi", "droga", "drogie", "비싼"], ["stary", "stara", "stare", "오래된"], ["czerwony", "czerwona", "czerwone", "빨간"], ["ładny", "ładna", "ładne", "예쁜"]];
  const things = W.filter((w) => w.g !== "a" && !/woda|mleko|chleb|masło|ser$/.test(w.n));
  add("pl-adj", take(things.flatMap((w, i) => [0, 3, 5].map((d, j) => {
    const a = ADJ[(i + d) % 8], g = G[w.g], e = `${w.n}: ${GN[g]} → <b>${a[g]}</b>`;
    return j === 2 ? write(`To jest ___ ${w.n}. (${a[0]})`, `(${a[3]}) ${w.ko}`, a[g], e) : choice(`To jest ___ ${w.n}.`, `(${a[3]}) ${w.ko}`, a[g], oth(a.slice(0, 3), g), e);
  })), 80));

  /* 격 문제: 다른 격 형태를 오답으로 */
  const cas = (w, key, q, ko, e, wr) => {
    const r = w[key], wrong = uniq([w.n, w.acc, w.gen, w.ins].filter((x) => x !== r));
    return wr ? write(`${q} (${w.n})`, ko, r, e) : choice(q, ko, r, wrong, e);
  };
  add("pl-acc", take(W.flatMap((w, i) => {
    const e = `${w.n} → 대격 <b>${w.acc}</b>`;
    return [cas(w, "acc", "Mam ___.", `있어요: ${w.ko}`, e, i % 2), cas(w, "acc", "Widzę ___.", `보여요: ${w.ko}`, e, 0), ...(w.g === "a" ? [cas(w, "acc", "Czekam na ___.", `기다려요: ${w.ko}`, e, 0)] : [cas(w, "acc", "Kupuję ___.", `사요: ${w.ko}`, e, i % 2 === 0)])];
  }), 90));
  add("pl-gen", take(W.flatMap((w, i) => {
    const e = `${w.n} → 생격 <b>${w.gen}</b>`;
    return [cas(w, "gen", "Nie mam ___.", `없어요: ${w.ko}`, e, i % 2), cas(w, "gen", "Tu nie ma ___.", `여기에는 없어요: ${w.ko}`, e, 0), cas(w, "gen", "Szukam ___.", `찾고 있어요: ${w.ko}`, e + " (szukać + 생격)", i % 2 === 0)];
  }).concat([["Jadę do ___.", "Warszawy", "Warszawa Warszawę Warszawą", "바르샤바에 가요."], ["Jadę do ___.", "Gdańska", "Gdańsk Gdańskiem Gdańsku", "그단스크에 가요."], ["Wracam z ___.", "pracy", "praca pracę pracą", "직장에서 돌아와요."], ["Idę do ___.", "szkoły", "szkoła szkołę szkołą", "학교에 가요."], ["Idę do ___.", "kina", "kino kinem kinie", "영화관에 가요."], ["butelka ___", "wina", "wino winem winie", "와인 한 병"], ["Kawa bez ___.", "cukru", "cukier cukrem cukrze", "설탕 없는 커피."]].map(([q, a, w, ko]) => choice(q, ko, a, F(w), `생격 → <b>${a}</b>`))), 90));
  const food = W.filter((w) => /^(kawa|herbata|zupa|ser|mleko|masło|jabłko|woda)$/.test(w.n)), who = W.filter((w) => w.g === "a" || /siostra|córka/.test(w.n)), ride = W.filter((w) => /samochód|rower/.test(w.n));
  const job = [["student", "studentem", "studenta", "대학생"], ["lekarz", "lekarzem", "lekarza", "의사"], ["kucharz", "kucharzem", "kucharza", "요리사"], ["nauczyciel", "nauczycielem", "nauczyciela", "선생님"], ["Polak", "Polakiem", "Polaka", "폴란드 사람"], ["Koreańczyk", "Koreańczykiem", "Koreańczyka", "한국 사람"], ["inżynier", "inżynierem", "inżyniera", "엔지니어"], ["kierowca", "kierowcą", "kierowcę", "운전기사"], ["artysta", "artystą", "artystę", "예술가"]];
  const jobF = [["studentka", "studentką", "studentkę", "대학생"], ["lekarka", "lekarką", "lekarkę", "의사"], ["nauczycielka", "nauczycielką", "nauczycielkę", "선생님"], ["Polka", "Polką", "Polkę", "폴란드 사람"], ["Koreanka", "Koreanką", "Koreankę", "한국 사람"], ["pielęgniarka", "pielęgniarką", "pielęgniarkę", "간호사"]];
  add("pl-instr", take([
    ...food.map((w) => cas(w, "ins", "Lubię chleb z ___.", `빵에 곁들여 좋아해요: ${w.ko}`, `z(함께) + 조격 → <b>${w.ins}</b>`, 0)).slice(3, 6),
    ...who.flatMap((w, i) => [cas(w, "ins", "Idę na spacer z ___.", `함께 산책해요: ${w.ko}`, `z(함께) + 조격 → <b>${w.ins}</b>`, i % 2), cas(w, "ins", "Rozmawiam z ___.", `이야기해요: ${w.ko}`, `z + 조격 → <b>${w.ins}</b>`, 0)]),
    ...ride.map((w) => cas(w, "ins", "Jadę do pracy ___.", `타고 출근해요: ${w.ko}`, `교통수단 → 조격 <b>${w.ins}</b>`, 0)),
    ...job.flatMap(([n, a, g, ko]) => [choice("On jest ___.", `그는 ${ko}예요.`.replace("사람예요", "사람이에요").replace("생예요", "생이에요").replace("님예요", "님이에요"), a, [n, g], `być + 조격 → <b>${a}</b>`), write(`Mój brat jest ___. (${n})`, `제 형제의 직업·국적: ${ko}`, a, `być + 조격 → <b>${a}</b>`)]),
    ...jobF.flatMap(([n, a, g, ko]) => [choice("Ona jest ___.", `그녀의 직업·국적: ${ko}`, a, [n, g], `여성 조격 -ą → <b>${a}</b>`), write(`Moja mama jest ___. (${n})`, `어머니의 직업·국적: ${ko}`, a, `여성 조격 -ą → <b>${a}</b>`)]),
  ], 70));

  add("pl-question", take([
    ["___ jest toaleta? — Tam.", "Gdzie", "화장실이 어디예요?"], ["___ masz urodziny? — W maju.", "Kiedy", "생일이 언제야?"], ["___ to jest? — To moja mama.", "Kto", "이분은 누구예요?"],
    ["___ to jest? — To jest polska zupa.", "Co", "이게 뭐예요?"], ["___ płaczesz? — Bo jestem smutny.", "Dlaczego", "왜 울어?"], ["___ kosztuje ten sweter? — Sto złotych.", "Ile", "이 스웨터 얼마예요?"], ["___ masz lat? — Dwadzieścia.", "Ile", "몇 살이야?"],
    ["___ masz na imię? — Mina.", "Jak", "이름이 뭐야?"], ["___ pan jest? — Z Korei.", "Skąd", "어디에서 오셨어요?"], ["___ wraca Adam? — O ósmej.", "Kiedy", "아담은 언제 돌아와요?"], ["___ pracujesz? — W banku.", "Gdzie", "어디에서 일해?"],
    ["___ mówi po koreańsku? — Mina.", "Kto", "누가 한국어를 해요?"], ["___ robisz? — Czytam.", "Co", "뭐 해?"], ["___ się czujesz? — Dobrze.", "Jak", "기분이 어때?"], ["___ nie idziesz do pracy? — Bo jestem chora.", "Dlaczego", "왜 출근 안 해?"],
    ["___ masz czas? — Tak, mam.", "Czy", "시간 있어?"], ["___ lubisz kawę? — Nie, wolę herbatę.", "Czy", "커피 좋아해?"], ["___ jest pani Nowak? — Tak, to ja.", "Czy", "노박 씨이신가요?"],
  ].filter((x) => x[1]).flatMap(([q, a, ko], i) => { const e = `<b>${a}</b>`; const o = ["Gdzie", "Kiedy", "Kto", "Co", "Dlaczego", "Ile", "Jak", "Skąd", "Czy"].filter((x) => x !== a); const w = [o[i % 8], o[(i + 3) % 8], o[(i + 5) % 8]]; return i % 4 === 3 ? [write(q, ko, both(a.toLowerCase()), e)] : [choice(q, ko, a, w, e)]; })
    .concat([["Nikt", "아무도 안 와요.", "___ nie idzie."], ["Nic", "아무것도 안 먹어요.", "___ nie jem."], ["Nigdy", "절대 고기를 안 먹어요.", "___ nie jem mięsa."]].map(([a, ko, q]) => choice(q, ko, a, ["Nikt", "Nic", "Nigdy", "Nie"].filter((x) => x !== a), `<b>${a}</b> + nie (이중 부정)`)))
    .concat([["Rozumiem.", "Nie rozumiem.", "이해가 안 돼요."], ["Mam czas.", "Nie mam czasu.", "시간이 없어요."], ["Piję kawę.", "Nie piję kawy.", "커피를 안 마셔요."], ["Jestem głodny.", "Nie jestem głodny.", "배 안 고파요."], ["On pracuje.", "On nie pracuje.", "그는 일을 안 해요."]].map(([p, n, ko]) => write(`${p} → 부정문: ___`, ko, [n, n.replace(".", "")], `<b>${n}</b>`))), N));

  /* 숫자: 1 / 2–4 / 5+ */
  const CNT = [["kot", "koty", "kotów", "고양이", 0], ["dom", "domy", "domów", "집", 0], ["bilet", "bilety", "biletów", "표", 0], ["telefon", "telefony", "telefonów", "휴대폰", 0], ["złoty", "złote", "złotych", "즈워티", 0], ["kawa", "kawy", "kaw", "커피", 1], ["książka", "książki", "książek", "책", 1], ["herbata", "herbaty", "herbat", "차", 1], ["torba", "torby", "toreb", "가방", 1], ["piwo", "piwa", "piw", "맥주", 2], ["jabłko", "jabłka", "jabłek", "사과", 2], ["okno", "okna", "okien", "창문", 2]];
  const HR = [["pierwsza", "pierwszej", "1시"], ["druga", "drugiej", "2시"], ["trzecia", "trzeciej", "3시"], ["czwarta", "czwartej", "4시"], ["piąta", "piątej", "5시"], ["szósta", "szóstej", "6시"], ["siódma", "siódmej", "7시"], ["ósma", "ósmej", "8시"], ["dziewiąta", "dziewiątej", "9시"], ["dziesiąta", "dziesiątej", "10시"]];
  add("pl-numbers", take([
    ...CNT.flatMap(([a, b, c, ko, g], i) => [
      choice(`${["trzy", "cztery"][i % 2]} ___`, `${[3, 4][i % 2]} · ${ko}`, b, [a, c], `2–4 → <b>${b}</b>`), choice(`${["pięć", "sześć", "siedem", "dziesięć"][i % 4]} ___`, `${[5, 6, 7, 10][i % 4]} · ${ko}`, c, [a, b], `5 이상 → <b>${c}</b>`),
      write(`osiem ___ (${a})`, `8 · ${ko}`, c, `5 이상 → 복수 생격 <b>${c}</b>`), choice(`___ ${b}`, `2 · ${ko}`, g === 1 ? "dwie" : "dwa", [g === 1 ? "dwa" : "dwie", "drugi"], `${g === 1 ? "여성 → <b>dwie</b>" : "남성·중성 → <b>dwa</b>"}`),
      choice(`___ ${a}`, `1 · ${ko}`, ["jeden", "jedna", "jedno"][g], ["jeden", "jedna", "jedno"].filter((x, k) => k !== g), `<b>${["jeden", "jedna", "jedno"][g]}</b> ${a}`)]),
    ...HR.flatMap(([a, b, ko], i) => [choice("Jest ___.", `${ko}예요.`, a, [b, HR[(i + 3) % 10][0], HR[(i + 6) % 10][0]], `${ko} → <b>${a}</b>`), choice("Spotkajmy się o ___.", `${ko}에 만나자.`, b, [a, HR[(i + 2) % 10][1], HR[(i + 5) % 10][1]], `o + -ej → <b>${b}</b>`)]),
  ], 80));
})();
