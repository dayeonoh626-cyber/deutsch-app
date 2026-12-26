/* 헝가리어 문법 문제 은행 — B1 */
(function () {
  const G = window.GG;
  const { add, choice, write, take, cap, others, uniq, josa, P, P6 } = G;
  const PRO = ["én", "te", "ő", "mi", "ti", "ők"];
  const WHO_SUBJ = ["나는", "너는", "그는", "우리는", "너희는", "그들은"];
  const nb = (arr, r) => uniq(arr).filter((x) => x && x !== r);

  // 현재형 (치찰음·연결모음 표시 포함)
  const FL = {};
  G.VB.concat(G.VIK).forEach((r) => (FL[r[0]] = [r[1], r[2]]));
  Object.assign(FL, { mos: ["", "S"], hoz: ["", "S"], fényképez: ["", "S"], kérdez: ["", "S"], dohányzik: ["", "S"], vigyáz: ["", "S"], segít: ["", "L"], küld: ["", "L"], fest: ["", "L"], takarít: ["", "L"], vesz: ["", "S"], tesz: ["", "S"], visz: ["", "S"], hív: ["b", ""], ír: ["b", ""] });
  const pres = (v) => G.present(v, (FL[v] || [])[0] || undefined, (FL[v] || [])[1] || "");

  /* ---------- 명령형 ---------- */
  function imp(st, h) {
    const b = h === "b";
    return [st + (b ? "ak" : "ek"), st, st + (b ? "on" : h === "r" ? "ön" : "en"), st + (b ? "unk" : "ünk"), st + (b ? "atok" : "etek"), st + (b ? "anak" : "enek")];
  }
  G.imp = imp;
  const IMP_IRR = {
    "jön": ["jöjjek", "gyere", "jöjjön", "jöjjünk", "gyertek", "jöjjenek"], van: ["legyek", "légy", "legyen", "legyünk", "legyetek", "legyenek"],
    eszik: ["egyek", "egyél", "egyen", "együnk", "egyetek", "egyenek"], iszik: ["igyak", "igyál", "igyon", "igyunk", "igyatok", "igyanak"],
    vesz: ["vegyek", "vegyél", "vegyen", "vegyünk", "vegyetek", "vegyenek"], tesz: ["tegyek", "tegyél", "tegyen", "tegyünk", "tegyetek", "tegyenek"],
    visz: ["vigyek", "vigyél", "vigyen", "vigyünk", "vigyetek", "vigyenek"],
  };
  G.IMP_IRR = IMP_IRR;

  /* ===== 명령형 ===== */
  {
    // [동사, 명령 어간, 모음, 나머지, te 뜻, mi 뜻, Ön 뜻, 부정 나머지, 부정 뜻]
    const V = [
      ["olvas", "olvass", "b", "egy kicsit", "좀 읽어!", "좀 읽자!", "좀 읽으세요!", "most", "지금은 읽지 마!"],
      ["tanul", "tanulj", "b", "többet", "공부 더 해!", "공부 더 하자!", "공부 더 하세요!", "éjjel", "밤에 공부하지 마!"],
      ["beszél", "beszélj", "f", "lassabban", "좀 더 천천히 말해!", "좀 더 천천히 말하자!", "좀 더 천천히 말씀하세요!", "ilyen hangosan", "그렇게 크게 말하지 마!"],
      ["vár", "várj", "b", "itt", "여기서 기다려!", "여기서 기다리자!", "여기서 기다리세요!", "rám", "나 기다리지 마!"],
      ["néz", "nézz", "f", "ide", "여기 봐!", "여기 보자!", "여기 보세요!", "oda", "거기 보지 마!"],
      ["kér", "kérj", "f", "segítséget", "도움을 청해!", "도움을 청하자!", "도움을 청하세요!", "többet", "더 달라고 하지 마!"],
      ["ír", "írj", "b", "egy e-mailt", "이메일 하나 써!", "이메일 하나 쓰자!", "이메일 하나 쓰세요!", "ceruzával", "연필로 쓰지 마!"],
      ["főz", "főzz", "r", "valamit", "뭐 좀 요리해!", "뭐 좀 요리하자!", "뭐 좀 요리하세요!", "ma", "오늘은 요리하지 마!"],
      ["ül", "ülj", "r", "le", "앉아!", "앉자!", "앉으세요!", "ott", "거기 앉지 마!"],
      ["keres", "keress", "f", "egy jobb munkát", "더 좋은 일자리를 찾아!", "더 좋은 일자리를 찾자!", "더 좋은 일자리를 찾으세요!", "tovább", "더 이상 찾지 마!"],
      ["hallgat", "hallgass", "b", "zenét", "음악 들어!", "음악 듣자!", "음악 들으세요!", "ilyen hangos zenét", "그렇게 시끄러운 음악 듣지 마!"],
      ["takarít", "takaríts", "b", "egy kicsit", "청소 좀 해!", "청소 좀 하자!", "청소 좀 하세요!", "most", "지금 청소하지 마!"],
      ["segít", "segíts", "f", "neki", "그를 도와줘!", "그를 돕자!", "그를 도와주세요!", "neki", "그를 돕지 마!"],
      ["fizet", "fizess", "f", "kártyával", "카드로 내!", "카드로 내자!", "카드로 내세요!", "készpénzzel", "현금으로 내지 마!"],
      ["küld", "küldj", "r", "egy üzenetet", "메시지 하나 보내!", "메시지 하나 보내자!", "메시지 하나 보내세요!", "több üzenetet", "메시지 더 보내지 마!"],
      ["csinál", "csinálj", "b", "valamit", "뭐라도 해!", "뭐라도 하자!", "뭐라도 하세요!", "semmit", "아무것도 하지 마!"],
      ["hoz", "hozz", "b", "vizet", "물 가져와!", "물 가져오자!", "물 가져오세요!", "semmit", "아무것도 가져오지 마!"],
      ["siet", "siess", "f", "", "서둘러!", "서두르자!", "서두르세요!", "", "서두르지 마!"],
      ["pihen", "pihenj", "f", "egy kicsit", "좀 쉬어!", "좀 쉬자!", "좀 쉬세요!", "", ""],
      ["dolgozik", "dolgozz", "b", "keményen", "열심히 일해!", "열심히 일하자!", "열심히 일하세요!", "ilyen sokat", "그렇게 많이 일하지 마!"],
      ["játszik", "játssz", "b", "kint", "밖에서 놀아!", "밖에서 놀자!", "밖에서 노세요!", "az utcán", "길에서 놀지 마!"],
      ["megy", "menj", "f", "haza", "집에 가!", "집에 가자!", "집에 가세요!", "egyedül", "혼자 가지 마!"],
      ["alszik", "aludj", "b", "jól", "푹 자!", "푹 자자!", "푹 주무세요!", "a kanapén", "소파에서 자지 마!"],
      ["táncol", "táncolj", "b", "egyet", "한 곡 춰!", "한 곡 추자!", "한 곡 추세요!", "", ""],
      ["vigyáz", "vigyázz", "b", "a gyerekre", "아이 잘 봐!", "아이 잘 보자!", "아이 잘 봐 주세요!", "", ""],
      ["fut", "fuss", "b", "gyorsabban", "더 빨리 뛰어!", "더 빨리 뛰자!", "더 빨리 뛰세요!", "a folyosón", "복도에서 뛰지 마!"],
      ["telefonál", "telefonálj", "b", "anyának", "엄마한테 전화해!", "엄마한테 전화하자!", "어머니께 전화하세요!", "éjjel", "밤에 전화하지 마!"],
      ["hív", "hívj", "b", "taxit", "택시 불러!", "택시 부르자!", "택시 부르세요!", "most", "지금 부르지 마!"],
    ];
    const items = [];
    V.forEach(([v, st, h, rest, kTe, kMi, kOn, nr, kNe], i) => {
      const f = imp(st, h), p = pres(v), tail = rest ? " " + rest : "";
      items.push(choice(`___${tail}!`, kTe, cap(f[1]), nb([cap(p[1]), cap(p[2]), cap(f[0])], cap(f[1])), `te에게 하는 명령 → <b>${f[1]}</b>`));
      items.push(choice(`Kérem, ___${tail}!`, kOn, f[2], nb([f[1], p[2], f[3]], f[2]), `존댓말(Ön)에게는 3인칭 명령형: <b>${f[2]}</b>`));
      items.push(choice(`___${tail}!`, kMi, cap(f[3]), nb([cap(p[3]), cap(f[4]), cap(f[0])], cap(f[3])), `'~하자' → mi 명령형 <b>${f[3]}</b>`));
      if (i % 2) items.push(write(`___${tail}! (${v}, te)`, kTe, cap(f[1]), `<b>${f[1]}</b>`));
      else items.push(write(`___${tail}! (${v}, ti)`, kTe.replace(/!$/, "! (너희에게)"), cap(f[4]), `ti 명령형 <b>${f[4]}</b>`));
      if (kNe) items.push(choice(`Ne ___${nr ? " " + nr : ""}!`, kNe, f[1], nb([p[1], f[0], f[2]], f[1]), `부정 명령: <b>ne</b> + 명령형 (${f[1]})`));
    });
    // 정해진 목적어 → 정활용 명령
    [["olvasd", "olvass", "olvasod", "el a levelet", "그 편지 읽어 봐!"], ["tanuld", "tanulj", "tanulod", "meg a szavakat", "그 단어들 외워!"], ["nézd", "nézz", "nézed", "meg ezt a képet", "이 그림 좀 봐!"],
     ["kérd", "kérj", "kéred", "a számlát", "계산서 달라고 해!"], ["írd", "írj", "írod", "ide a neved", "여기 네 이름 써!"], ["főzd", "főzz", "főzöd", "meg a levest", "수프 끓여!"],
     ["keresd", "keress", "keresed", "meg a kulcsot", "열쇠 찾아 봐!"], ["hallgasd", "hallgass", "hallgatod", "meg ezt a dalt", "이 노래 들어 봐!"], ["fizesd", "fizess", "fizeted", "ki a számlát", "계산해!"],
     ["küldd", "küldj", "küldöd", "el a képeket", "그 사진들 보내!"], ["csináld", "csinálj", "csinálod", "meg a házi feladatot", "숙제 해!"], ["hozd", "hozz", "hozod", "ide a táskámat", "내 가방 이리 가져와!"],
     ["mosd", "moss", "mosod", "meg a kezed", "손 씻어!"], ["hívd", "hívj", "hívod", "fel a nagymamát", "할머니께 전화 드려!"], ["várd", "várj", "várod", "meg a buszt", "버스 기다려!"], ["vedd", "vegyél", "veszed", "fel a kabátod", "코트 입어!"],
     ["tedd", "tegyél", "teszed", "le a telefont", "전화기 내려놔!"], ["vidd", "vigyél", "viszed", "ki a szemetet", "쓰레기 내다 버려!"], ["edd", "egyél", "eszed", "meg a levest", "수프 다 먹어!"], ["idd", "igyál", "iszod", "meg a teát", "차 다 마셔!"]].forEach(([r, ind, prs, rest, ko]) => {
      items.push(choice(`___ ${rest}!`, ko, cap(r), [cap(ind), cap(prs)], `정해진 목적어(a/az, 소유) → 정활용 명령 <b>${r}</b>`));
    });
    // 불규칙
    const IRRK = {
      "jön": ["ide", "이리 와!", "be", "들어오세요!", "holnap is", "내일도 오자!", "jössz"], van: ["türelmes", "참을성을 가져!", "szíves", "(부탁) 친절을 베풀어 주세요!", "barátok", "우리 친구 하자!", "vagy"],
      eszik: ["valamit", "뭐 좀 먹어!", "még egy kicsit", "좀 더 드세요!", "pizzát", "피자 먹자!", "eszel"], iszik: ["vizet", "물 마셔!", "egy kávét", "커피 한 잔 드세요!", "egy sört", "맥주 한잔하자!", "iszol"],
      vesz: ["kenyeret", "빵 사!", "egyet", "하나 가져가세요!", "jegyet", "표 사자!", "veszel"], tesz: ["valamit félre", "뭐라도 따로 챙겨 둬!", "ide valamit", "여기 뭐 좀 놓아 주세요!", "rendet", "정리하자!", "teszel"],
      visz: ["esernyőt", "우산 가져가!", "kabátot", "코트 가져가세요!", "bort", "와인 가져가자!", "viszel"],
    };
    Object.entries(IMP_IRR).forEach(([v, f]) => {
      const [r1, k1, r2, k2, r3, k3, p2] = IRRK[v];
      items.push(choice(`___ ${r1}!`, k1, cap(f[1]), [cap(p2), cap(f[0]), cap(f[2])], `${v}의 명령형은 불규칙: <b>${f[1]}</b>`));
      if (v === "van") items.push(choice(`___ szíves!`, k2, "Legyen", ["Légy", "Van", "Legyünk"], "Ön → <b>Legyen</b> szíves (부탁할 때 쓰는 공손한 말)"));
      else items.push(choice(`Kérem, ___ ${r2}!`, k2, f[2], [f[1], f[0], f[3]], `Ön → <b>${f[2]}</b>`));
      items.push(choice(`___ ${r3}!`, k3, cap(f[3]), [cap(f[4]), cap(f[0]), cap(f[1])], `mi 명령형 <b>${f[3]}</b>`));
      items.push(write(`___ ${r1}! (${v}, te)`, k1, cap(f[1]), `<b>${f[1]}</b>`));
    });
    [["___ siess!", "서두르지 마!"], ["___ félj!", "무서워하지 마!"], ["___ felejtsd el!", "잊지 마!"], ["___ aggódj!", "걱정하지 마!"], ["___ nyúlj hozzá!", "만지지 마!"], ["___ késs el!", "늦지 마!"]].forEach(([q, ko]) => items.push(choice(q, ko, "Ne", ["Nem", "Nincs", "Se"], "명령의 부정은 <b>ne</b> (nem ✗)")));
    add("hu-felszolito", take(items, 160));
  }

  /* ===== hogy + 명령형 (접속법) ===== */
  {
    const items = [];
    const V = [
      ["olvas", "olvass", "b", "többet", "더 많이 읽기", "더 많이 읽는"], ["tanul", "tanulj", "b", "magyarul", "헝가리어를 배우기", "헝가리어를 배우는"], ["beszél", "beszélj", "f", "lassabban", "더 천천히 말하기", "더 천천히 말하는"],
      ["vár", "várj", "b", "egy kicsit", "조금 기다리기", "조금 기다리는"], ["segít", "segíts", "f", "a szomszédnak", "이웃을 돕기", "이웃을 돕는"], ["fizet", "fizess", "f", "időben", "제때 돈을 내기", "제때 돈을 내는"],
      ["pihen", "pihenj", "f", "többet", "더 많이 쉬기", "더 많이 쉬는"], ["siet", "siess", "f", "", "서두르기", "서두르는"], ["dolgozik", "dolgozz", "b", "kevesebbet", "덜 일하기", "덜 일하는"],
      ["megy", "menj", "f", "orvoshoz", "병원에 가기", "병원에 가는"], ["alszik", "aludj", "b", "többet", "더 많이 자기", "더 많이 자는"], ["takarít", "takaríts", "b", "rendszeresen", "규칙적으로 청소하기", "규칙적으로 청소하는"],
      ["főz", "főzz", "r", "otthon", "집에서 요리하기", "집에서 요리하는"], ["hív", "hívj", "b", "orvost", "의사를 부르기", "의사를 부르는"], ["telefonál", "telefonálj", "b", "a nagymamának", "할머니께 전화하기", "할머니께 전화하는"],
      ["ír", "írj", "b", "egy listát", "목록을 쓰기", "목록을 쓰는"], ["keres", "keress", "f", "új lakást", "새 집을 구하기", "새 집을 구하는"], ["fut", "fuss", "b", "minden reggel", "매일 아침 뛰기", "매일 아침 뛰는"],
      ["hallgat", "hallgass", "b", "az orvosra", "의사 말을 듣기", "의사 말을 듣는"], ["vigyáz", "vigyázz", "b", "a gyerekekre", "아이들을 돌보기", "아이들을 돌보는"], ["iszik", "", "", "több vizet", "물을 더 마시기", "물을 더 마시는"],
      ["eszik", "", "", "egészségesebben", "더 건강하게 먹기", "더 건강하게 먹는"],
    ];
    const WHO = ["", "네가", "그가", "우리가", "너희가", "그들이"];
    const MAIN = [
      ["Azt akarom, hogy", (w, g) => `나는 ${w} ${g}를 원해.`], ["Fontos, hogy", (w, g, n) => `${w} ${n} 게 중요해.`],
      ["Az orvos azt tanácsolja, hogy", (w, g, n) => `의사는 ${w} ${n} 게 좋다고 조언해.`], ["Anya azt szeretné, hogy", (w, g) => `엄마는 ${w} ${g}를 바라셔.`],
      ["Azt javaslom, hogy", (w, g, n) => `${w} ${n} 게 좋겠어. (제안)`],
    ];
    V.forEach(([v, st, h, rest, gi, neun], i) => {
      const f = IMP_IRR[v] || imp(st, h), p = pres(v), tail = rest ? " " + rest : "";
      for (let j = 0; j < 4; j++) {
        const k = 1 + ((i + j * 2) % 5), [m, kf] = MAIN[(i + j) % MAIN.length];
        items.push(choice(`${m} ${PRO[k]} ___${tail}.`, kf(WHO[k], gi, neun), f[k], nb([p[k], f[(k % 5) + 1], f[0]], f[k]), `바람·요구·중요함 + <b>hogy</b> → 명령형(접속법): <b>${f[k]}</b>`));
      }
      const k = 1 + (i % 5), [m, kf] = MAIN[(i + 2) % MAIN.length];
      items.push(write(`${m} ${PRO[k]} ___${tail}. (${v})`, kf(WHO[k], gi, neun), f[k], `<b>${f[k]}</b>`));
    });
    [
      ["Tudom, hogy Anna ___ magyarul.", "안나가 헝가리어를 공부한다는 걸 알아.", "tanul", ["tanuljon", "tanulj"], "사실을 안다 → <b>직설법</b>"],
      ["Azt akarom, hogy Anna ___ magyarul.", "안나가 헝가리어를 공부하길 원해.", "tanuljon", ["tanul", "tanulj"], "바람 → <b>명령형</b>"],
      ["Látom, hogy Péter sokat ___.", "페테르가 일을 많이 하는 게 보여.", "dolgozik", ["dolgozzon", "dolgozz"], "사실 → <b>직설법</b>"],
      ["Azt kérem, hogy Péter kevesebbet ___.", "페테르가 일을 덜 하길 부탁해.", "dolgozzon", ["dolgozik", "dolgozz"], "요청 → <b>명령형</b>"],
      ["Mondd meg neki, hogy ___ haza!", "그에게 집에 오라고 전해!", "jöjjön", ["jön", "gyere"], "전달하는 명령 → <b>명령형</b>"],
      ["Azt mondta, hogy holnap ___.", "그는 내일 온다고 했어.", "jön", ["jöjjön", "gyere"], "전달하는 사실 → <b>직설법</b>"],
      ["Siess, hogy ___ a vonatot!", "기차를 탈 수 있게 서둘러!", "elérd", ["eléred", "érd el"], "목적(~하도록) → <b>명령형</b>"],
      ["Beszélj hangosabban, hogy mindenki ___!", "모두 들을 수 있게 크게 말해!", "halljon", ["hall", "hallj"], "목적 → <b>명령형</b>"],
      ["Hallom, hogy jól ___ magyarul.", "너 헝가리어 잘한다고 들었어.", "beszélsz", ["beszélj", "beszéljen"], "들은 사실 → <b>직설법</b>"],
      ["Fontos, hogy időben ___.", "네가 제때 도착하는 게 중요해.", "érkezz", ["érkezel", "érkezik"], "중요함 → <b>명령형</b>"],
      ["Örülök, hogy itt ___.", "네가 여기 있어서 기뻐.", "vagy", ["légy", "legyen"], "기쁜 사실 → <b>직설법</b>"],
      ["Megkértem, hogy ___ nekem.", "그에게 도와 달라고 부탁했어.", "segítsen", ["segít", "segíts"], "부탁 → <b>명령형</b>"],
      ["Azért jöttem, hogy ___ veled.", "너랑 이야기하려고 왔어.", "beszéljek", ["beszélek", "beszélj"], "목적 → <b>명령형</b>"],
      ["Úgy tudom, hogy Mari Debrecenben ___.", "내가 알기로 마리는 데브레첸에 살아.", "lakik", ["lakjon", "lakj"], "아는 사실 → <b>직설법</b>"],
      ["Az a cél, hogy mindenki ___ a szabályt.", "모두가 규칙을 이해하는 게 목표야.", "értse", ["érti", "értsd"], "목표 → <b>명령형(정활용)</b>"],
      ["Mondtam a gyerekeknek, hogy ___ csendben.", "아이들한테 조용히 하라고 했어.", "legyenek", ["vannak", "legyetek"], "전달하는 명령 → <b>명령형</b>"],
    ].forEach(([q, ko, r, w, e]) => {
      items.push(choice(q, ko, r, w, e));
      items.push(write(q, ko, r, e));
    });
    add("hu-hogy", take(items, 130));
  }

  /* ===== 조건법 ===== */
  {
    const items = [];
    const cond = (inf, h) => { const s = inf.slice(0, -1); return h === "b" ? [s + "ék", s + "ál", s + "a", s + "ánk", s + "átok", s + "ának"] : [s + "ék", s + "él", s + "e", s + "énk", s + "étek", s + "ének"]; };
    G.cond = cond;
    const VS = [["olvas", "olvasni", "b", "더 많이 읽을 텐데", "többet"], ["tanul", "tanulni", "b", "헝가리어를 배울 텐데", "magyarul"], ["utazik", "utazni", "b", "일본으로 여행 갈 텐데", "Japánba"],
      ["megy", "menni", "f", "영화관에 갈 텐데", "moziba"], ["jön", "jönni", "f", "파티에 올 텐데", "a buliba"], ["vesz", "venni", "f", "새 차를 살 텐데", "egy új autót"],
      ["eszik", "enni", "f", "식당에서 먹을 텐데", "étteremben"], ["iszik", "inni", "b", "커피 한 잔 마실 텐데", "egy kávét"], ["van", "lenni", "f", "집에 있을 텐데", "otthon"],
      ["lakik", "lakni", "b", "바닷가에 살 텐데", "a tengerparton"], ["dolgozik", "dolgozni", "b", "덜 일할 텐데", "kevesebbet"], ["segít", "segíteni", "f", "이웃을 도울 텐데", "a szomszédnak"],
      ["fest", "festeni", "f", "매일 그림을 그릴 텐데", "minden nap"], ["főz", "főzni", "f", "저녁을 요리할 텐데", "vacsorát"], ["alszik", "aludni", "b", "더 오래 잘 텐데", "tovább"],
      ["pihen", "pihenni", "f", "더 많이 쉴 텐데", "többet"], ["vásárol", "vásárolni", "b", "시장에서 장을 볼 텐데", "a piacon"], ["táncol", "táncolni", "b", "밤새 춤출 텐데", "egész éjjel"]];
    const IDO = ["időm", "időd", "ideje", "időnk", "időtök", "idejük"];
    VS.forEach(([v, inf, h, ko, rest], i) => {
      const f = cond(inf, h), p = pres(v);
      for (let k = 0; k < 6; k++) {
        items.push(choice(`Ha lenne ${IDO[k]}, ${PRO[k]} ___ ${rest}.`, `시간이 있다면 ${WHO_SUBJ[k]} ${ko}.`, f[k], nb([p[k], f[(k + 1) % 6], f[(k + 5) % 6]], f[k]), `조건법 = 동사원형에서 -ni를 떼고 <b>-na/-ne</b> + 인칭: <b>${f[k]}</b>`));
      }
      const k = i % 6;
      items.push(write(`Ha nem esne az eső, ${PRO[k]} ___ ${rest}. (${v})`, `비가 안 오면 ${WHO_SUBJ[k]} ${ko}.`, f[k], `<b>${f[k]}</b>`));
    });
    [["___ segíteni?", "도와주실 수 있으세요?", "Tudna", ["Tud", "Tudnék", "Tudnál"]], ["___ egy kávét.", "커피 한 잔 주시겠어요?", "Kérnék", ["Kérek", "Kérne", "Kérnél"]],
     ["___ becsukni az ablakot?", "창문 좀 닫아 주시겠어요?", "Tudná", ["Tudja", "Tudnám", "Tudnád"]], ["Mit ___ inni?", "뭘 드시겠어요?", "szeretne", ["szeret", "szeretnék", "szeretnél"]],
     ["___ adni egy tollat?", "(너) 펜 좀 줄 수 있어?", "Tudnál", ["Tudsz", "Tudna", "Tudnék"]], ["___ itt leülni?", "여기 앉아도 될까요?", "Leülhetnék", ["Leülhetek", "Leülhetne", "Leülnék"]],
     ["Ha ___ pénzem, vennék egy házat.", "돈이 있으면 집을 살 텐데.", "lenne", ["van", "lennék", "lesz"]], ["Ha gazdag ___, sokat utaznék.", "부자라면 여행을 많이 할 텐데.", "lennék", ["lenne", "vagyok", "lennél"]],
     ["Ha ráérnél, ___ velem moziba?", "시간 되면 나랑 영화 보러 갈래?", "eljönnél", ["eljössz", "eljönnék", "eljönne"]], ["Mit ___ a helyemben?", "네가 내 입장이라면 뭘 하겠어?", "tennél", ["teszel", "tennék", "tenne"]],
     ["Ha tudnám a címét, ___ neki.", "주소를 알면 그에게 편지를 쓸 텐데.", "írnék", ["írok", "írnál", "írna"]], ["Ha nem lennék fáradt, ___ veled.", "피곤하지 않으면 너랑 갈 텐데.", "mennék", ["megyek", "mennél", "menne"]],
    ].forEach(([q, ko, r, w]) => items.push(choice(q, ko, r, w, `가정·공손한 부탁 → <b>조건법</b>: ${r}`)));
    add("hu-feltetel", take(items, 140));
  }

  /* ===== 관계사 ===== */
  {
    const items = [];
    const R = [
      ["Az a lány, ___ ott áll, a húgom.", "저기 서 있는 여자애가 내 여동생이야.", "aki"], ["Ez az a könyv, ___ olvastam.", "이게 내가 읽은 그 책이야.", "amit"], ["Az a férfi, ___ tegnap láttunk, színész.", "어제 우리가 본 그 남자는 배우야.", "akit"],
      ["Ez az a ház, ___ születtem.", "이게 내가 태어난 집이야.", "ahol"], ["Ez az a város, ___ költözni akarok.", "여기가 내가 이사 가고 싶은 도시야.", "ahová"], ["Ez az a falu, ___ jövök.", "여기가 내가 온 마을이야.", "ahonnan"],
      ["Emlékszel a napra, ___ megismerkedtünk?", "우리가 처음 만난 날 기억나?", "amikor"], ["A barátom, ___ kölcsönadtam a biciklimet, nem hozta vissza.", "내가 자전거를 빌려준 친구가 돌려주지 않았어.", "akinek"], ["Az a kolléga, ___ dolgozom, nagyon kedves.", "나랑 같이 일하는 동료는 아주 친절해.", "akivel"],
      ["A film, ___ beszéltünk, nagyon jó.", "우리가 얘기했던 그 영화 정말 좋아.", "amiről"], ["A doboz, ___ a kulcs van, az asztalon van.", "열쇠가 든 상자는 책상 위에 있어.", "amiben"], ["Az ember, ___ beszéltél, a főnököm.", "네가 얘기한 그 사람이 내 상사야.", "akiről"],
      ["Minden, ___ mondtál, igaz.", "네가 한 말은 다 사실이야.", "amit"], ["Aki korán kel, ___ aranyat lel.", "일찍 일어나는 사람이 금을 줍는다. (속담)", "az"], ["Az, ___ történt, szörnyű.", "일어난 일은 끔찍해.", "ami"],
      ["Keresek valakit, ___ beszél koreaiul.", "한국어 하는 사람을 찾고 있어요.", "aki"], ["Van valami, ___ el kell mondanom.", "꼭 말해야 할 게 있어.", "amit"], ["Ott van az étterem, ___ tegnap ettünk.", "저기가 어제 우리가 먹은 식당이야.", "ahol"],
      ["A lány, ___ virágot vettem, nem jött el.", "내가 꽃을 사 준 여자애는 오지 않았어.", "akinek"], ["A cég, ___ dolgozom, Budapesten van.", "내가 일하는 회사는 부다페스트에 있어.", "ahol"], ["A tanár, ___ a legtöbbet tanultam, nyugdíjba ment.", "내가 가장 많이 배운 선생님은 은퇴하셨어.", "akitől"],
      ["A busz, ___ várok, késik.", "내가 기다리는 버스가 늦어.", "amire"], ["A barátom, ___ várok, késik.", "내가 기다리는 친구가 늦어.", "akire"], ["Ez az a toll, ___ írok.", "이게 내가 쓰는 펜이야. (이걸로 쓴다)", "amivel"],
      ["A szomszéd, ___ a kutyája mindig ugat, elköltözött.", "개가 늘 짖던 그 이웃은 이사 갔어.", "akinek"], ["A kiállítás, ___ voltunk, ingyenes volt.", "우리가 갔던 전시회는 무료였어.", "ahol"], ["Mondd el, ___ gondolsz!", "무슨 생각 하는지 말해 봐!", "amire"],
      ["Nem tudom, ___ ez a lány.", "이 여자애가 누군지 모르겠어.", "ki"], ["Nem tudom, ___ lakik.", "그가 어디 사는지 몰라.", "hol"], ["Kérdezd meg, ___ jön!", "언제 오는지 물어봐!", "mikor"],
      ["A két kabát közül ___ tetszik jobban?", "두 코트 중 어느 게 더 마음에 들어?", "melyik"], ["Az emberek, ___ itt laknak, kedvesek.", "여기 사는 사람들은 친절해.", "akik"], ["A könyvek, ___ vettem, drágák voltak.", "내가 산 책들은 비쌌어.", "amiket"],
      ["Azok a diákok, ___ segítettem, átmentek a vizsgán.", "내가 도와준 학생들은 시험에 붙었어.", "akiknek"], ["Ez az a pillanat, ___ vártam.", "이게 내가 기다리던 순간이야.", "amire"], ["A múzeum, ___ most megyünk, új.", "우리가 지금 가는 박물관은 새로 생겼어.", "ahová"],
      ["Az a lány, ___ beszélgettél, Mari.", "네가 이야기 나눈 여자애는 마리야.", "akivel"], ["A kép, ___ a falon lóg, régi.", "벽에 걸린 그림은 오래됐어.", "ami"], ["Ez az a dal, ___ mindig sírok.", "이게 들을 때마다 우는 노래야.", "amin"],
      ["A lány, ___ szeretek, Anna.", "내가 좋아하는 여자애는 안나야.", "akit"], ["Van itt valaki, ___ tud segíteni?", "도와줄 수 있는 사람 있어요?", "aki"], ["Ez az a bolt, ___ a kenyeret veszem.", "여기가 내가 빵 사는 가게야.", "ahol"],
      ["A szálloda, ___ megszálltunk, a belvárosban volt.", "우리가 묵은 호텔은 시내에 있었어.", "ahol"], ["Az autó, ___ jöttünk, a bátyámé.", "우리가 타고 온 차는 우리 형 거야.", "amivel"], ["Ez a szék, ___ ülsz, nagyon régi.", "네가 앉아 있는 이 의자는 아주 오래됐어.", "amin"],
      ["A lány, ___ írtam, nem válaszolt.", "내가 편지를 쓴 여자애는 답하지 않았어.", "akinek"], ["A barátaim, ___ nyaraltam, Szegeden laknak.", "같이 휴가 간 친구들은 세게드에 살아.", "akikkel"], ["Abban az évben, ___ születtem, nagy hó volt.", "내가 태어난 해에는 눈이 많이 왔어.", "amikor"],
      ["Azt csinálom, ___ akarok.", "나는 하고 싶은 걸 해.", "amit"], ["Ez az a park, ___ először találkoztunk.", "여기가 우리가 처음 만난 공원이야.", "ahol"], ["A gyerekek, ___ a parkban játszanak, hangosak.", "공원에서 노는 아이들이 시끄러워.", "akik"],
      ["Mindenki, ___ itt van, magyar.", "여기 있는 사람은 모두 헝가리인이야.", "aki"], ["Az a nő, ___ a pénztárcáját megtaláltam, nagyon hálás volt.", "내가 지갑을 찾아 준 그 여자는 아주 고마워했어.", "akinek"],
    ];
    const ALL = uniq(R.map((x) => x[2]).concat(["akihez", "amiből"]));
    const AK = ALL.filter((x) => /^aki/.test(x)), AM = ALL.filter((x) => /^ami/.test(x)), PL = ["ahol", "ahová", "ahonnan", "amikor"], Q = ["ki", "hol", "mikor", "melyik", "mi", "hova"];
    R.forEach(([q, ko, r]) => {
      const fam = /^aki/.test(r) ? AK : /^ami/.test(r) ? AM : /^ah|amikor/.test(r) ? PL.concat(["ami", "amit"]) : r === "az" ? ["aki", "akit", "azt"] : Q;
      const kind = /^aki/.test(r) ? "사람 → <b>aki</b>-" : /^ami/.test(r) ? "사물·일 → <b>ami</b>-" : /^ah/.test(r) ? "장소 → <b>ahol/ahová/ahonnan</b>" : r === "amikor" ? "때 → <b>amikor</b>" : r === "az" ? "Aki …, az … (~하는 사람은 그 사람이)" : "간접의문 → 의문사 그대로";
      items.push(choice(q, ko, r, others(fam, r, 3), `${kind}, 관계절 안의 역할(격)에 맞춰: <b>${r}</b>`));
      items.push(write(q, ko, r, `<b>${r}</b>`));
    });
    add("hu-vonatkozo", take(items, 140));
  }

  /* ===== 소유 구문 (Anna könyve) · 여러 개 소유 ===== */
  {
    const items = [];
    const OWN = [["Péter", "페테르"], ["Anna", "안나"], ["a tanár", "선생님"], ["a szomszéd", "이웃"], ["a lány", "그 여자애"], ["Mari", "마리"]];
    G.POSS.forEach((n, i) => {
      const [o, ok] = OWN[i % OWN.length], kc = n.ko.replace(/\(.*?\)/, "");
      items.push(choice(`${cap(o)} ___ itt van.`, `${ok}의 ${josa(kc, "은", "는")} 여기 있어.`, n.f[2], [n.hu, n.f[0], n.f[1]], `'A의 B' → A + B<b>-a/-e/-ja/-je</b>: ${o} <b>${n.f[2]}</b>`));
      if (i % 2) items.push(write(`Hol van ${o} ___? (${n.hu})`, `${ok}의 ${kc} 어디 있어?`, n.f[2], `<b>${n.f[2]}</b>`));
    });
    [["Ennek a háznak", "Ez a ház", "Ebben a házban", "az ablaka", "이 집의 창문은 멋져.", "szép"], ["Annak a lánynak", "Az a lány", "Azzal a lánnyal", "a neve", "저 여자애 이름은 마리야.", "Mari"],
     ["A barátomnak", "A barátom", "A barátommal", "a kutyája", "내 친구의 개는 엄청 커.", "hatalmas"], ["Ennek a városnak", "Ez a város", "Ebben a városban", "a története", "이 도시의 역사는 길어.", "hosszú"],
     ["A testvéremnek", "A testvérem", "A testvéremmel", "a lakása", "내 형제의 집은 넓어.", "tágas"], ["Annak a filmnek", "Az a film", "Abban a filmben", "a vége", "그 영화의 결말은 슬퍼.", "szomorú"]].forEach(([own, w1, w2, thing, ko, adj]) => {
      items.push(choice(`___ ${thing} ${adj}.`, ko, own, [w1, w2], `소유자 앞에 지시어나 소유 어미가 있으면 소유자에 <b>-nak/-nek</b>, 소유물 앞엔 a/az: ${own} ${thing}`));
    });
    const PLW = [["könyv", "könyvei", "책들"], ["ház", "házai", "집들"], ["barát", "barátai", "친구들"], ["testvér", "testvérei", "형제들"], ["gyerek", "gyerekei", "아이들"], ["kulcs", "kulcsai", "열쇠들"],
      ["cipő", "cipői", "신발들"], ["táska", "táskái", "가방들"], ["kép", "képei", "사진들"], ["szoba", "szobái", "방들"], ["ruha", "ruhái", "옷들"], ["virág", "virágai", "꽃들"]];
    const OK = ["내", "네", "그의", "우리", "너희", "그들의"];
    PLW.forEach(([w, base, ko], i) => {
      const b = G.harm(w) === "b";
      const f = [base + "m", base + "d", base, base + "nk", base + (b ? "tok" : "tek"), base + "k"];
      const sg = G.POSS.find((x) => x.hu === w);
      for (let k = 0; k < 6; k++) {
        if ((i + k) % 2) continue;
        items.push(choice(`Hol vannak a ___?`, `${OK[k]} ${ko} 어디 있어?`, f[k], nb([sg ? sg.f[k] : w + "ok", f[(k + 1) % 6], f[(k + 3) % 6]], f[k]), `소유물이 여럿 → <b>-i-</b> + 인칭: <b>${f[k]}</b>`));
      }
      items.push(write(`Ezek a ___. (${w}, 내 것 여러 개)`, `이건 내 ${ko}이야.`, f[0], `<b>${f[0]}</b>`));
    });
    [["Ez a toll ___.", "이 펜은 페테르 거야.", "Péteré", ["Péter", "Péternek"]], ["Kié ez a táska? – ___.", "이 가방 누구 거야? – 안나 거.", "Annáé", ["Anna", "Annának"]],
     ["Ez a kutya a ___.", "이 개는 이웃집 개야.", "szomszédé", ["szomszéd", "szomszédnak"]], ["A piros autó a ___.", "빨간 차는 선생님 거야.", "tanáré", ["tanár", "tanárnak"]],
     ["Ez a kabát ___.", "이 코트는 마리 거야.", "Marié", ["Mari", "Marinak"]], ["A kék bicikli a ___.", "파란 자전거는 우리 형 거야.", "bátyámé", ["bátyám", "bátyámnak"]],
     ["Ezek a könyvek a ___.", "이 책들은 도서관 거야.", "könyvtáré", ["könyvtár", "könyvtárnak"]], ["Szabad ez a hely? – Nem, a ___.", "이 자리 비었어요? – 아뇨, 제 친구 자리예요.", "barátomé", ["barátom", "barátomnak"]]].forEach(([q, ko, r, w]) => {
      items.push(choice(q, ko, r, w, "'~의 것' → <b>-é</b> (a/e는 á/é로 길어짐)"));
    });
    add("hu-birtokos", take(items, 130));
  }

  /* ===== 인칭대명사의 격 ===== */
  {
    const items = [];
    const POS = (s) => ["나" + s[0], "너" + s[0], "그" + s[0], "우리" + s[0], "너희" + s[0], "그들" + (s[1] || s[0])];
    const C = {
      acc: ["engem", "téged", "őt", "minket", "titeket", "őket"], dat: ["nekem", "neked", "neki", "nekünk", "nektek", "nekik"], tol: ["tőlem", "tőled", "tőle", "tőlünk", "tőletek", "tőlük"],
      hoz: ["hozzám", "hozzád", "hozzá", "hozzánk", "hozzátok", "hozzájuk"], nal: ["nálam", "nálad", "nála", "nálunk", "nálatok", "náluk"], rol: ["rólam", "rólad", "róla", "rólunk", "rólatok", "róluk"],
      ra: ["rám", "rád", "rá", "ránk", "rátok", "rájuk"], ban: ["bennem", "benned", "benne", "bennünk", "bennetek", "bennük"], ert: ["értem", "érted", "érte", "értünk", "értetek", "értük"],
      val: ["velem", "veled", "vele", "velünk", "veletek", "velük"],
    };
    const NEAR = { acc: ["ra", "dat"], dat: ["hoz", "acc"], tol: ["rol", "nal"], hoz: ["nal", "dat"], nal: ["hoz", "tol"], rol: ["tol", "ra"], ra: ["acc", "rol"], ban: ["acc", "val"], ert: ["acc", "dat"], val: ["dat", "nal"] };
    const OBJ = ["를", "을"], DAT = ["에게"], WITH = ["와", "과"];
    const F = [
      ["acc", "Péter szereti ___.", (k) => `페테르는 ${POS(OBJ)[k]} 사랑해.`], ["acc", "Ki hívott ___?", (k) => `누가 ${POS(OBJ)[k]} 불렀어?`],
      ["dat", "Anna ad ___ egy könyvet.", (k) => `안나가 ${POS(DAT)[k]} 책을 줘.`], ["dat", "Mit hozott ___ Péter?", (k) => `페테르가 ${POS(DAT)[k]} 뭘 가져왔어?`],
      ["tol", "Péter kapott ___ egy levelet.", (k) => `페테르는 ${POS(["에게서"])[k]} 편지를 받았어.`], ["hoz", "Holnap Anna jön ___.", (k) => `내일 안나가 ${POS(["한테"])[k]} 와.`],
      ["nal", "A kulcs ___ van.", (k) => `열쇠는 ${POS(["한테"])[k]} 있어.`], ["nal", "Ma este ___ alszik Anna.", (k) => `오늘 밤 안나는 ${["내", "네", "그의", "우리", "너희", "그들"][k]} 집에서 자.`],
      ["rol", "Mit mondott ___?", (k) => `${POS(["에 대해"])[k]} 뭐라고 했어?`], ["rol", "Ez a könyv ___ szól.", (k) => `이 책은 ${POS(["에 관한"])[k]} 이야기야.`],
      ["ra", "Péter ___ vár.", (k) => `페테르는 ${POS(OBJ)[k]} 기다려.`], ["ban", "Anna bízik ___.", (k) => `안나는 ${POS(OBJ)[k]} 믿어.`], ["ert", "A barátom aggódik ___.", (k) => `내 친구는 ${POS(OBJ)[k]} 걱정해.`],
      ["val", "Anna moziba megy ___.", (k) => `안나는 ${POS(WITH)[k]} 영화관에 가.`], ["val", "Péter szívesen beszélget ___.", (k) => `페테르는 ${POS(WITH)[k]} 이야기 나누는 걸 좋아해.`],
    ];
    F.forEach(([c, q, kf], fi) => C[c].forEach((r, k) => {
      const ko = kf(k), [n1, n2] = NEAR[c];
      items.push(choice(q, ko, r, nb([C[n1][k], C[n2][k], C[c][(k + 1) % 6]], r), `${["나", "너", "그", "우리", "너희", "그들"][k]} + 이 격 → <b>${r}</b>`));
      if ((k + fi) % 3 === 0) items.push(write(q, ko, r, `<b>${r}</b>`));
    }));
    add("hu-szemelyes", take(items, 130));
  }

  /* ===== -hat / -het (해도 된다, ~할 수 있다) ===== */
  {
    const items = [];
    const V = [["olvas", "olvas", 1, "itt", "여기서 책을 읽어"], ["fényképez", "fényképez", 0, "a múzeumban", "박물관에서 사진을 찍어"], ["megy", "me", 0, "haza", "집에 가"],
      ["jön", "jö", 0, "holnap", "내일 와"], ["eszik", "e", 0, "valamit", "뭘 좀 먹어"], ["iszik", "i", 1, "egy pohár vizet", "물 한 잔 마셔"], ["ül", "ül", 0, "ide", "여기 앉아"],
      ["fizet", "fizet", 0, "kártyával", "카드로 계산해"], ["beszél", "beszél", 0, "angolul", "영어로 말해"], ["kérdez", "kérdez", 0, "valamit", "뭐 하나 물어봐"], ["használ", "használ", 1, "telefont", "전화기를 써"],
      ["marad", "marad", 1, "még egy kicsit", "좀 더 있어"], ["vesz", "ve", 0, "egyet", "하나 가져가"], ["alszik", "alud", 1, "itt", "여기서 자"], ["dohányzik", "dohányoz", 1, "kint", "밖에서 담배 피워"],
      ["parkol", "parkol", 1, "itt", "여기 주차해"], ["úszik", "úsz", 1, "a tóban", "호수에서 수영해"], ["játszik", "játsz", 1, "a kertben", "정원에서 놀아"], ["néz", "néz", 0, "tévét", "텔레비전을 봐"],
      ["telefonál", "telefonál", 1, "innen", "여기서 전화해"], ["főz", "főz", 0, "a konyhában", "부엌에서 요리해"], ["pihen", "pihen", 0, "itt", "여기서 쉬어"]];
    V.forEach(([v, st, b, rest, ko], i) => {
      const h = b ? "hat" : "het";
      const f = [st + h + (b ? "ok" : "ek"), st + h + "sz", st + h, st + h + (b ? "unk" : "ünk"), st + h + (b ? "tok" : "tek"), st + h + (b ? "nak" : "nek")];
      const p = pres(v);
      P.forEach((pp, pi) => {
        if ((i + pi) % 2) return;
        items.push(choice(`${cap(pp.hu)} ___ ${rest}.`, `${pp.ko} ${ko}도 돼${pp.pol ? "요" : ""}.`, f[pp.k], nb([p[pp.k], f[(pp.k + 1) % 6], f[(pp.k + 2) % 6]], f[pp.k]), `허락·가능 → 어간 + <b>-hat/-het</b> + 인칭: <b>${f[pp.k]}</b>${st !== v.replace(/ik$/, "") ? " (어간 불규칙)" : ""}`));
      });
      items.push(choice(`___ ${rest}?`, `(제가) ${ko}도 될까요?`, cap(f[0]), [cap(f[1]), cap(f[2]), cap(p[0])], `'~해도 될까요?' → <b>${f[0]}</b>?`));
      const k = (i * 5) % 6;
      items.push(write(`${cap(PRO[k])} ___ ${rest}. (${v} + -hat/-het)`, `${WHO_SUBJ[k]} ${ko}도 돼.`, f[k], `<b>${f[k]}</b>`));
    });
    add("hu-hat", take(items, 130));
  }

  /* ===== 동사원형 인칭형 (mennem kell) ===== */
  {
    const items = [];
    const pinf = (inf, h) => { const s = inf.slice(0, -1); return h === "b" ? [s + "om", s + "od", s + "ia", s + "unk", s + "otok", s + "iuk"] : h === "r" ? [s + "öm", s + "öd", s + "ie", s + "ünk", s + "ötök", s + "iük"] : [s + "em", s + "ed", s + "ie", s + "ünk", s + "etek", s + "iük"]; };
    G.pinf = pinf;
    const V = [["menni", "f", "가야 해", "haza", "집에"], ["dolgozni", "b", "일해야 해", "holnap", "내일"], ["tanulni", "b", "공부해야 해", "ma este", "오늘 저녁에"], ["olvasni", "b", "읽어야 해", "egy könyvet", "책 한 권을"],
      ["vásárolni", "b", "장 봐야 해", "még", "아직"], ["takarítani", "b", "청소해야 해", "otthon", "집에서"], ["főzni", "r", "요리해야 해", "vacsorát", "저녁을"], ["várni", "b", "기다려야 해", "egy kicsit", "조금"],
      ["fizetni", "f", "돈을 내야 해", "készpénzzel", "현금으로"], ["indulni", "b", "출발해야 해", "nyolckor", "8시에"], ["pihenni", "f", "쉬어야 해", "többet", "더 많이"], ["sietni", "f", "서둘러야 해", "", ""],
      ["telefonálni", "b", "전화해야 해", "anyának", "엄마한테"], ["aludni", "b", "자야 해", "korán", "일찍"], ["enni", "f", "먹어야 해", "valamit", "뭘 좀"], ["inni", "b", "마셔야 해", "sok vizet", "물을 많이"]];
    V.forEach(([inf, h, ko, rest, rk], i) => {
      const f = pinf(inf, h);
      P6.forEach((p) => {
        items.push(choice(`${cap(G.DAT[p.k])} ${rest ? rest + " " : ""}___ kell.`, `${p.ko} ${rk ? rk + " " : ""}${ko}.`, f[p.k], nb([inf, f[(p.k + 1) % 6], f[(p.k + 4) % 6]], f[p.k]), `'(누가) ~해야 한다' → 동사원형 + 인칭 어미 + kell: <b>${f[p.k]}</b> kell`));
      });
      const k = i % 6;
      items.push(write(`${rest ? cap(rest) + " " : ""}___ kell. (${inf}, ${PRO[k]})`, `${WHO_SUBJ[k]} ${rk ? rk + " " : ""}${ko}.`, f[k], `<b>${f[k]}</b>`));
    });
    [["Nem kell ___.", "(너) 안 와도 돼.", "jönnöd", ["jönni", "jössz", "jönnie"]], ["Sikerült ___ a vizsgát.", "(나) 시험에 합격했어.", "letennem", ["letenni", "leteszem", "letenned"]],
     ["Érdemes ___ ezt a filmet.", "(너) 이 영화 볼 만해.", "megnézned", ["megnézni", "megnézed", "megnéznem"]], ["Szabad itt ___?", "(제가) 여기 앉아도 될까요?", "leülnöm", ["leülni", "leülök", "leülnie"]]].forEach(([q, ko, r, w]) => items.push(choice(q, ko, r, w, `kell·sikerül·érdemes·szabad + 동사원형 인칭형: <b>${r}</b>`)));
    add("hu-inf", take(items, 130));
  }

  /* ===== -ig · -ért · -ként · -ul ===== */
  {
    const items = [];
    const L = [
      ["___ dolgozom.", "월요일까지 일해.", "Hétfőig", ["Hétfőn", "Hétfőre", "Hétfőtől"], "ig"], ["___ várok rád.", "5시까지 기다릴게.", "Ötig", ["Ötkor", "Ötre", "Öttől"], "ig"],
      ["___ maradunk.", "내일까지 머물러.", "Holnapig", ["Holnap", "Holnaptól", "Holnapban"], "ig"], ["Menj el a ___, aztán fordulj jobbra!", "모퉁이까지 가서 오른쪽으로 돌아!", "sarokig", ["sarokban", "sarokra", "saroktól"], "ig"],
      ["Ez a vonat ___ megy.", "이 기차는 세게드까지 가.", "Szegedig", ["Szegeden", "Szegedről", "Szegedben"], "ig"], ["___ kész leszek.", "금요일까지 끝낼게.", "Péntekig", ["Pénteken", "Péntektől", "Péntekkel"], "ig"],
      ["___ táncoltunk.", "자정까지 춤췄어.", "Éjfélig", ["Éjfélkor", "Éjféltől", "Éjfélre"], "ig"], ["___ maradsz?", "언제까지 있을 거야?", "Meddig", ["Mikor", "Hova", "Honnan"], "ig"],
      ["Reggeltől ___ esett az eső.", "아침부터 저녁까지 비가 왔어.", "estig", ["este", "estére", "estétől"], "ig"], ["A bolt kilenctől ___ van nyitva.", "가게는 9시부터 5시까지 열어.", "ötig", ["ötkor", "öttől", "ötre"], "ig"],
      ["Budapesttől ___ három óra vonattal.", "부다페스트에서 빈까지 기차로 세 시간이야.", "Bécsig", ["Bécsbe", "Bécsben", "Bécsből"], "ig"], ["Számolj ___!", "열까지 세!", "tízig", ["tízre", "tízet", "tízkor"], "ig"],
      ["___ itt leszek.", "크리스마스까지 여기 있을게.", "Karácsonyig", ["Karácsonykor", "Karácsonytól", "Karácsonyban"], "ig"], ["___ tanultam.", "새벽까지 공부했어.", "Hajnalig", ["Hajnalban", "Hajnaltól", "Hajnalra"], "ig"],
      ["Elmegyek ___ a boltba.", "빵 사러 가게에 갈게.", "kenyérért", ["kenyérhez", "kenyérnek", "kenyérre"], "ért"], ["Leugrom ___.", "우유 사러 잠깐 다녀올게.", "tejért", ["tejhez", "tejnek", "tejre"], "ért"],
      ["Négykor megyek a ___ az óvodába.", "4시에 유치원에 아이 데리러 가.", "gyerekért", ["gyerekhez", "gyereknek", "gyerekkel"], "ért"], ["___ vetted ezt a kabátot?", "이 코트 얼마에 샀어?", "Mennyiért", ["Mennyit", "Mennyire", "Mennyiben"], "ért"],
      ["Húszezer ___ vettem.", "2만 포린트에 샀어.", "forintért", ["forintot", "forintra", "forinttal"], "ért"], ["Bocsánat a ___!", "늦어서 미안해!", "késésért", ["késésnek", "késéstől", "késéssel"], "ért"],
      ["Hálás vagyok a ___.", "도와줘서 고마워.", "segítségért", ["segítségnek", "segítséget", "segítséggel"], "ért"], ["Mindent megteszek a ___.", "가족을 위해 뭐든 할 거야.", "családomért", ["családomnak", "családommal", "családomhoz"], "ért"],
      ["Ne aggódj ___!", "내 걱정은 하지 마!", "értem", ["nekem", "velem", "engem"], "ért"], ["___ jöttél?", "왜 왔어? (무엇 때문에)", "Miért", ["Mikor", "Hova", "Honnan"], "ért"],
      ["Kiállok a ___.", "나는 내 친구들 편에 설 거야.", "barátaimért", ["barátaimnak", "barátaimmal", "barátaimhoz"], "ért"], ["Elmentem a ___ a postára.", "소포 찾으러 우체국에 갔어.", "csomagért", ["csomagnak", "csomaghoz", "csomaggal"], "ért"],
      ["Csöngettek, megyek a ___.", "초인종 울렸네, 피자 받으러 갈게.", "pizzáért", ["pizzának", "pizzához", "pizzával"], "ért"], ["Ezt ingyen adják vagy ___?", "이거 공짜야, 아니면 돈 내야 해?", "pénzért", ["pénzzel", "pénznek", "pénzre"], "ért"],
      ["___ dolgozom egy kórházban.", "나는 병원에서 간호사로 일해.", "Ápolóként", ["Ápolónak", "Ápolóval", "Ápolóul"], "ként"], ["___ mondom ezt neked.", "친구로서 이 말 하는 거야.", "Barátként", ["Barátnak", "Baráttal", "Barátul"], "ként"],
      ["___ már voltam itt.", "관광객으로 여기 와 본 적 있어.", "Turistaként", ["Turistának", "Turistával", "Turistául"], "ként"], ["___ segítek a menhelyen.", "보호소에서 자원봉사자로 도와.", "Önkéntesként", ["Önkéntesnek", "Önkéntessel", "Önkéntesül"], "ként"],
      ["___ ez nehéz döntés.", "부모로서 이건 어려운 결정이야.", "Szülőként", ["Szülőnek", "Szülővel", "Szülőül"], "ként"], ["Nyáron ___ dolgoztam.", "여름에 웨이터로 일했어.", "pincérként", ["pincérnek", "pincérrel", "pincérül"], "ként"],
      ["___ érkezett hozzánk.", "그는 손님으로 우리에게 왔어.", "Vendégként", ["Vendégnek", "Vendéggel", "Vendégben"], "ként"], ["___ is dolgozik.", "그는 번역가로도 일해.", "Fordítóként", ["Fordítónak", "Fordítóval", "Fordítóul"], "ként"],
      ["___ sokat úsztam.", "어릴 때(아이로서) 수영을 많이 했어.", "Gyerekként", ["Gyereknek", "Gyerekkel", "Gyerekül"], "ként"], ["___ dolgozik egy iskolában.", "그는 학교에서 교사로 일해.", "Tanárként", ["Tanárnak", "Tanárral", "Tanárul"], "ként"],
    ];
    L.forEach(([q, ko, r, w, s]) => {
      items.push(choice(q, ko, r, w, { ig: "'~까지' (시간·장소) → <b>-ig</b> (모음조화 없음)", "ért": "'~을 가지러 / ~을 위해 / ~ 값에 / ~ 때문에' → <b>-ért</b>", "ként": "'~로서, ~로' → <b>-ként</b>" }[s]));
      items.push(write(q, ko, r, `<b>${r}</b>`));
    });
    [["magyar", "magyarul", "헝가리어"], ["angol", "angolul", "영어"], ["német", "németül", "독일어"], ["francia", "franciául", "프랑스어"], ["koreai", "koreaiul", "한국어"], ["japán", "japánul", "일본어"],
     ["kínai", "kínaiul", "중국어"], ["spanyol", "spanyolul", "스페인어"], ["orosz", "oroszul", "러시아어"], ["olasz", "olaszul", "이탈리아어"], ["török", "törökül", "터키어"]].forEach(([w, r, ko]) => {
      items.push(choice(`Tudsz ___?`, `${ko} 할 줄 알아?`, r, [w, w + "ként", r.endsWith("ül") ? r.slice(0, -2) + "ul" : r.slice(0, -2) + "ül"], "'~어로' → <b>-ul/-ül</b>"));
      items.push(write(`Hogy mondják ezt ___? (${w})`, `이걸 ${ko}로 어떻게 말해?`, r, `<b>${r}</b>`));
    });
    [["Hétfő___ kész leszek.", "월요일까지 끝낼게.", "ig"], ["Elmegyek kenyér___.", "빵 사러 갈게.", "ért"], ["Tanár___ dolgozik.", "그는 선생님으로 일해.", "ként"], ["Beszélsz magyar___?", "헝가리어 해?", "ul"],
     ["Öt___ várlak.", "5시까지 기다릴게.", "ig"], ["Mennyi___ adod?", "얼마에 팔 거야?", "ért"], ["Pénz___ dolgozom.", "돈 벌려고 일해.", "ért"], ["Barát___ mondom.", "친구로서 하는 말이야.", "ként"]].forEach(([q, ko, r]) => items.push(choice(q, ko, r, others(["ig", "ért", "ként", "ul"], r, 3), `<b>-${r}</b>`)));
    add("hu-ig", take(items, 130));
  }

  /* ===== 파생 어미 (-s, -i, -ság/-ség, -ás/-és, -ó/-ő, -talan) ===== */
  {
    const items = [];
    const S = [["só", "sós", "Ez a leves túl ___.", "이 수프는 너무 짜."], ["cukor", "cukros", "Kérek egy ___ teát.", "설탕 넣은 차 주세요."], ["sajt", "sajtos", "Kérek egy ___ pogácsát.", "치즈 포가차 하나 주세요."],
      ["tej", "tejes", "Szeretem a ___ kávét.", "우유 들어간 커피를 좋아해."], ["eső", "esős", "Ma ___ idő van.", "오늘은 비가 오는 날씨야."], ["felhő", "felhős", "Az ég ___.", "하늘이 흐려."],
      ["nap", "napos", "Holnap ___ idő lesz.", "내일은 화창할 거야."], ["szél", "szeles", "Ma nagyon ___ az idő.", "오늘 바람이 많이 불어."], ["hó", "havas", "A hegyek ___.", "산들이 눈으로 덮여 있어."],
      ["homok", "homokos", "Ez egy ___ strand.", "여기는 모래사장 해변이야."], ["virág", "virágos", "Vettem egy ___ ruhát.", "꽃무늬 원피스를 샀어."], ["csoki", "csokis", "Kérek egy ___ fagyit.", "초콜릿 아이스크림 하나 주세요."],
      ["hegy", "hegyes", "Ez egy ___ vidék.", "여기는 산이 많은 지역이야."], ["sár", "sáros", "A cipőm ___.", "내 신발이 진흙투성이야."], ["szemüveg", "szemüveges", "Az a ___ fiú a bátyám.", "저 안경 쓴 남자애가 우리 형이야."]];
    S.forEach(([n, r, q, ko]) => {
      const b = G.harm(n) === "b";
      items.push(choice(q, ko, r, nb([n + "i", n + (b ? "talan" : "telen"), n], r), `'~이 있는, ~가 든' → <b>-s</b> (-os/-es/-ös/-as): <b>${r}</b>`));
      items.push(write(q.replace("___", `___ (${n})`), ko, r, `<b>${r}</b>`));
    });
    const I = [["Budapest", "budapesti", "A ___ villamos sárga.", "부다페스트 트램은 노란색이야."], ["Szeged", "szegedi", "A ___ halászlé híres.", "세게드 생선 수프는 유명해."], ["ma", "mai", "Olvastad a ___ újságot?", "오늘 신문 읽었어?"],
      ["tegnap", "tegnapi", "A ___ buli nagyon jó volt.", "어제 파티 정말 좋았어."], ["holnap", "holnapi", "Mi a ___ program?", "내일 일정이 뭐야?"], ["nyár", "nyári", "Mikor kezdődik a ___ szünet?", "여름방학은 언제 시작해?"],
      ["tél", "téli", "Vettem egy ___ kabátot.", "겨울 코트를 샀어."], ["reggel", "reggeli", "A ___ kávé a legjobb.", "아침 커피가 최고야."], ["este", "esti", "Megnézzük az ___ híreket.", "저녁 뉴스 보자."],
      ["város", "városi", "A ___ élet zajos.", "도시 생활은 시끄러워."], ["falu", "falusi", "Szeretem a ___ életet.", "시골 생활이 좋아."], ["Korea", "koreai", "Szereted a ___ ételeket?", "한국 음식 좋아해?"]];
    I.forEach(([n, r, q, ko]) => {
      const l = n.toLowerCase();
      items.push(choice(q, ko, r, nb([l, l + "s", G.ban(l)], r), `장소·시간 → 형용사 <b>-i</b>: <b>${r}</b> (도시 이름도 소문자로)`));
    });
    const SAG = [["szép", "szépség", "A ___ nem minden.", "아름다움이 전부는 아니야."], ["boldog", "boldogság", "Mi a ___ titka?", "행복의 비결은 뭐야?"], ["barát", "barátság", "A ___ fontosabb, mint a pénz.", "우정이 돈보다 중요해."],
      ["szabad", "szabadság", "A ___ mindennél fontosabb.", "자유는 무엇보다 중요해."], ["igaz", "igazság", "Ez az ___.", "그게 진실이야."], ["nehéz", "nehézség", "Nem volt semmi ___.", "아무 어려움도 없었어."],
      ["gazdag", "gazdagság", "A ___ nem tesz boldoggá.", "부유함이 행복하게 해 주지는 않아."], ["szegény", "szegénység", "A ___ nagy probléma.", "가난은 큰 문제야."], ["sebes", "sebesség", "Mekkora a ___?", "속도가 얼마야?"],
      ["tiszta", "tisztaság", "A konyhában fontos a ___.", "주방에서는 청결이 중요해."], ["fáradt", "fáradtság", "A ___ miatt korán lefeküdtem.", "피곤해서 일찍 잤어."]];
    SAG.forEach(([a, r, q, ko]) => {
      const b = G.harm(a) === "b";
      items.push(choice(q, ko, r, nb([a, a + (b ? "ás" : "és"), a + (b ? "ség" : "ság")], r), `형용사·명사 → 추상명사 <b>-ság/-ség</b>: <b>${r}</b>`));
    });
    const az = (w) => (/^[aáeéiíoóöőuúüű]/i.test(w) ? "az" : "a");
    [["olvas", "olvasás", "독서"], ["úszik", "úszás", "수영"], ["főz", "főzés", "요리"], ["fest", "festés", "그림 그리기"], ["utazik", "utazás", "여행"], ["fut", "futás", "달리기"], ["kirándul", "kirándulás", "하이킹"]].forEach(([v, r, ko]) => {
      const st = v.replace(/ik$/, ""), b = G.harm(st) === "b";
      items.push(choice(`A kedvenc hobbim ${az(r)} ___.`, `내 취미는 ${ko}야.`, r, nb([st + (b ? "ó" : "ő"), st, st + (b ? "és" : "ás")], r), `동사 → 행위 명사 <b>-ás/-és</b>: <b>${r}</b>`));
      items.push(write(`A kedvenc hobbim ${az(r)} ___. (${v})`, `내 취미는 ${ko}야.`, r, `<b>${r}</b>`));
    });
    [["tanul", "tanulás", "A ___ sok időt igényel.", "공부는 시간이 많이 걸려."], ["takarít", "takarítás", "A ___ szombaton van.", "청소는 토요일에 해."], ["fizet", "fizetés", "Mikor jön a ___?", "월급은 언제 들어와?"],
     ["foglal", "foglalás", "A ___ megerősítve.", "예약이 확정됐어."], ["érkezik", "érkezés", "Az ___ ideje tíz óra.", "도착 시간은 10시야."], ["indul", "indulás", "Az ___ ideje nyolc óra.", "출발 시간은 8시야."],
     ["épít", "építés", "Az ___ két évig tartott.", "건설은 2년 걸렸어."], ["vásárol", "vásárlás", "A ___ fáraszt.", "쇼핑은 피곤해."]].forEach(([v, r, q, ko]) => {
      const st = v.replace(/ik$/, ""), b = G.harm(st) === "b";
      items.push(choice(q, ko, r, nb([st + (b ? "ó" : "ő"), st, v === "vásárol" ? "vásárolás" : st + (b ? "és" : "ás")], r), `동사 → 행위 명사 <b>-ás/-és</b>: <b>${r}</b>${v === "vásárol" ? " (o가 빠짐)" : ""}`));
      items.push(write(q.replace("___", `___ (${v})`), ko, r, `<b>${r}</b>`));
    });
    [["ír", "író", "Ő egy híres ___.", "그는 유명한 작가야."], ["fest", "festő", "A nagyapám ___ volt.", "우리 할아버지는 화가셨어."], ["elad", "eladó", "Az ___ nagyon kedves volt.", "판매원이 아주 친절했어."],
     ["fordít", "fordító", "Ő ___ egy könyvkiadónál.", "그는 출판사 번역가야."], ["vezet", "vezető", "Ő egy jó ___.", "그는 좋은 리더야."], ["fut", "futó", "Ő egy gyors ___.", "그는 빠른 달리기 선수야."],
     ["tanít", "tanító", "Az anyám ___ egy általános iskolában.", "엄마는 초등학교 선생님이야."], ["takarít", "takarító", "A ___ minden reggel jön.", "청소부는 매일 아침 와."], ["dolgozik", "dolgozó", "A gyár ___i sztrájkolnak.", "공장 근로자들이 파업 중이야."],
     ["utazik", "utazó", "Ő egy igazi ___.", "그는 진정한 여행가야."], ["hallgat", "hallgató", "Ő egyetemi ___.", "그는 대학생이야."], ["olvas", "olvasó", "Ő egy lelkes ___.", "그는 열성적인 독자야."], ["néz", "néző", "A ___k tapsoltak.", "관객들이 박수를 쳤어."]].forEach(([v, r, q, ko]) => {
      const st = v.replace(/ik$/, ""), b = G.harm(st) === "b";
      items.push(choice(q, ko, r, nb([st + (b ? "ás" : "és"), st, st + (b ? "ő" : "ó")], r), `동사 → '~하는 사람' <b>-ó/-ő</b>: <b>${r}</b>`));
      items.push(write(q.replace("___", `___ (${v})`), ko, r, `<b>${r}</b>`));
    });
    [["Ez a leves ___.", "이 수프는 싱거워.", "sótlan", ["sós", "sói", "sóság"]], ["Ez a paradicsom ___.", "이 토마토는 맛이 없어.", "ízetlen", ["ízes", "ízi", "ízség"]],
     ["Kérek egy ___ kólát.", "무설탕 콜라 하나 주세요.", "cukormentes", ["cukros", "cukori", "cukorság"]], ["Most teljesen ___ vagyok.", "지금 완전 빈털터리야.", "pénztelen", ["pénzes", "pénzi", "pénzség"]],
     ["Ne légy ilyen ___!", "그렇게 무정하게 굴지 마!", "szívtelen", ["szíves", "szívi", "szívség"]], ["A helyzet ___.", "상황이 절망적이야.", "reménytelen", ["reményes", "reményi", "reménység"]],
     ["Péter most ___.", "페테르는 지금 실직 상태야.", "munkanélküli", ["munkás", "munkai", "munkaság"]], ["A dolgozatod ___.", "네 시험지는 실수 하나 없어.", "hibátlan", ["hibás", "hibai", "hibaság"]]].forEach(([q, ko, r, w]) => {
      items.push(choice(q, ko, r, w, `'~이 없는' → <b>-talan/-telen</b> (-tlan/-tlen), <b>-mentes</b>, <b>-nélküli</b>`));
    });
    add("hu-kepzok", take(items, 130));
  }
})();
