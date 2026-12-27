/* 헝가리어 문법 문제 은행 — B2 */
(function () {
  const G = window.GG;
  const { add, choice, write, take, cap, others, uniq } = G;
  const PRO = ["én", "te", "ő", "mi", "ti", "ők"];
  const WHO_SUBJ = ["나는", "너는", "그는", "우리는", "너희는", "그들은"];
  const WHO_GA = ["내가", "네가", "그가", "우리가", "너희가", "그들이"];
  const nb = (arr, r) => uniq(arr).filter((x) => x && x !== r);
  const art = (w) => (/^[aáeéiíoóöőuúüű]/i.test(w) ? "az" : "a");

  /* ===== 조건법 과거 (olvastam volna) ===== */
  {
    const items = [];
    const IDO = ["időm", "időd", "ideje", "időnk", "időtök", "idejük"];
    G.PAST.filter((v) => G.INF[v[0]] && !["van", "tud", "lakik"].includes(v[0])).forEach((v, i) => {
      const f = G.pastInd(v), c = G.cond(G.INF[v[0]], v[3]), ko = v[5].replace(/다$/, "을 텐데");
      for (let j = 0; j < 3; j++) {
        const k = (i + j * 2) % 6;
        items.push(choice(`Ha lett volna ${IDO[k]}, ___ volna ${v[4]}.`, `시간이 있었다면 ${WHO_SUBJ[k]} ${ko}.`, f[k], nb([c[k], f[(k + 1) % 6], f[(k + 3) % 6]], f[k]), `지난 일의 가정 → 과거형 + <b>volna</b>: ${f[k]} volna`));
      }
      if (i % 2 === 0) {
        const k = i % 6;
        items.push(write(`Ha nem lettem volna beteg, ${PRO[k]} is ___ volna ${v[4]}. (${v[0]})`, `내가 아프지 않았다면 ${WHO_SUBJ[k].replace(/는$/, "도").replace("나도", "나도")} ${ko}.`, f[k], `<b>${f[k]}</b> volna`));
      }
    });
    [
      ["Ha tudtam volna, ___ volna.", "알았더라면 말했을 텐데.", "szóltam", ["szólnék", "szólok", "szóltál"]],
      ["Bárcsak ott ___ volna!", "거기 있었더라면 좋았을 텐데!", "lettem", ["lennék", "vagyok", "leszek"]],
      ["Jobb lett volna, ha korábban ___ volna.", "더 일찍 출발했으면 좋았을 텐데.", "indultunk", ["indulnánk", "indulunk", "induljunk"]],
      ["Ha nem esett volna az eső, ___ volna a strandra.", "비가 안 왔더라면 해변에 갔을 텐데.", "mentünk", ["mennénk", "megyünk", "menjünk"]],
      ["Szívesen ___ volna, de nem volt időm.", "기꺼이 갔을 텐데 시간이 없었어.", "mentem", ["mennék", "megyek", "menjek"]],
      ["Meg ___ volna mondanod!", "말해 줬어야지!", "kellett", ["kell", "kellene", "kelljen"]],
      ["Nem ___ volna ennyit enned.", "그렇게 많이 먹지 말았어야 했어.", "kellett", ["kell", "kellene", "kelljen"]],
      ["Nélküled nem ___ volna.", "네가 없었다면 성공하지 못했을 거야.", "sikerült", ["sikerülne", "sikerül", "sikerüljön"]],
      ["Ha ___ volna, felhívtalak volna.", "알았더라면 너한테 전화했을 거야.", "tudtam", ["tudnám", "tudom", "tudjam"]],
      ["Ha nem ___ volna el, elértük volna a vonatot.", "늦지 않았다면 기차를 탔을 텐데.", "késtünk", ["késnénk", "késünk", "késsünk"]],
      ["Ha te ___ volna a helyemben, mit csináltál volna?", "네가 내 입장이었다면 뭘 했겠어?", "lettél", ["lennél", "vagy", "leszel"]],
      ["Ha többet tanultál volna, ___ volna a vizsgán.", "공부를 더 했더라면 시험에 붙었을 텐데.", "átmentél", ["átmennél", "átmész", "átmenj"]],
      ["Ha nem szóltál volna, el is ___ volna.", "네가 말 안 했으면 잊어버렸을 거야.", "felejtettem", ["felejteném", "felejtem", "felejtsem"]],
      ["Ha korábban kelek, nem ___ el. (구어: kelek = keltem volna)", "더 일찍 일어났으면 안 늦었을 텐데.", "késem", ["késnék", "késtem", "késsek"]],
    ].forEach(([q, ko, r, w], i) => {
      items.push(choice(q, ko, r, w, i === 13 ? "구어에서는 <b>ha + 현재형</b>으로 과거 가정을 말하기도 해요" : `과거 사실과 반대 → <b>과거형 + volna</b>: ${r} volna`));
      items.push(write(q, ko, r, `<b>${r}</b>`));
    });
    add("hu-felt-mult", take(items, 140));
  }

  /* ===== -va / -ve 부사 분사 ===== */
  {
    const items = [];
    // [문장, 뜻, 정답, 원형, 동사원형]
    const S = [
      ["A bolt vasárnap ___ van.", "가게는 일요일에 닫혀 있어.", "zárva", "zár", "zárni"], ["Az ajtó ___ van.", "문이 열려 있어.", "nyitva", "nyit", "nyitni"],
      ["A számla már ki van ___.", "계산서는 이미 지불됐어.", "fizetve", "fizet", "fizetni"], ["Az asztal le van ___.", "테이블이 예약돼 있어.", "foglalva", "foglal", "foglalni"],
      ["A lakás ki van ___.", "집이 청소돼 있어.", "takarítva", "takarít", "takarítani"], ["A telefonom ki van ___.", "내 폰은 꺼져 있어.", "kapcsolva", "kapcsol", "kapcsolni"],
      ["A levél már meg van ___.", "편지는 이미 다 써 놨어.", "írva", "ír", "írni"], ["A vacsora el van ___.", "저녁은 다 준비돼 있어.", "készítve", "készít", "készíteni"],
      ["Az autó meg van ___.", "차는 수리가 끝났어.", "javítva", "javít", "javítani"], ["Ez a ház már el van ___.", "이 집은 이미 팔렸어.", "adva", "ad", "adni"],
      ["Minden el van ___.", "모든 게 처리돼 있어.", "intézve", "intéz", "intézni"], ["Az ablak be van ___.", "창문이 닫혀 있어.", "csukva", "csuk", "csukni"],
      ["A neve fel van ___ a listára.", "그의 이름이 명단에 적혀 있어.", "írva", "ír", "írni"], ["A bőrönd már be van ___.", "여행 가방은 이미 다 싸 놨어.", "csomagolva", "csomagol", "csomagolni"],
      ["A ruhák ki vannak ___.", "빨래가 널려 있어.", "terítve", "terít", "teríteni"], ["Az út le van ___.", "길이 통제돼 있어.", "zárva", "zár", "zárni"],
      ["A jegyek már meg vannak ___.", "표는 이미 사 뒀어.", "véve", "vesz", "venni"], ["A virágok meg vannak ___.", "꽃에 물을 줬어.", "locsolva", "locsol", "locsolni"],
      ["A bor be van ___ a hűtőbe.", "와인은 냉장고에 넣어 놨어.", "téve", "tesz", "tenni"], ["A szoba ki van ___.", "방은 페인트칠이 돼 있어.", "festve", "fest", "festeni"],
      ["A fájl el van ___.", "파일은 저장돼 있어.", "mentve", "ment", "menteni"], ["A kutya meg van ___.", "개는 묶여 있어.", "kötve", "köt", "kötni"],
      ["A pénz el van ___.", "돈은 숨겨 놨어.", "dugva", "dug", "dugni"], ["Az ebéd meg van ___.", "점심은 요리해 놨어.", "főzve", "főz", "főzni"],
      ["Az ing ki van ___.", "셔츠는 다려져 있어.", "vasalva", "vasal", "vasalni"], ["A kenyér fel van ___.", "빵은 썰어 놨어.", "vágva", "vág", "vágni"],
      ["Az ágy be van ___.", "침대가 정리돼 있어.", "vetve", "vet", "vetni"], ["A tévé be van ___.", "TV가 켜져 있어.", "kapcsolva", "kapcsol", "kapcsolni"],
      ["A program le van ___.", "프로그램은 다운로드돼 있어.", "töltve", "tölt", "tölteni"], ["A ház fel van ___.", "집은 리모델링돼 있어.", "újítva", "újít", "újítani"],
      // 방식
      ["___ ettünk, mert nem volt szék.", "의자가 없어서 서서 먹었어.", "Állva", "Áll", "Állni"], ["___ olvas az ágyban.", "그는 침대에 누워서 책을 읽어.", "Fekve", "Fekszik", "Feküdni"],
      ["___ dolgozom egész nap.", "하루 종일 앉아서 일해.", "Ülve", "Ül", "Ülni"], ["___ jött be a szobába.", "그는 미소 지으며 방에 들어왔다.", "Mosolyogva", "Mosolyog", "Mosolyogni"],
      ["___ mesélte el, mi történt.", "그녀는 울면서 무슨 일이 있었는지 얘기했다.", "Sírva", "Sír", "Sírni"], ["___ reggeliztem, mert késésben voltam.", "늦어서 허겁지겁 아침을 먹었어.", "Sietve", "Siet", "Sietni"],
      ["___ érkezett az állomásra.", "그는 뛰어서 역에 도착했다.", "Futva", "Fut", "Futni"], ["___ válaszolt a kérdésre.", "그는 웃으며 질문에 대답했다.", "Nevetve", "Nevet", "Nevetni"],
      ["___ főzött a konyhában.", "그는 노래하면서 부엌에서 요리했다.", "Énekelve", "Énekel", "Énekelni"], ["___ szólt hozzánk.", "그는 소리치며 우리에게 말했다.", "Kiabálva", "Kiabál", "Kiabálni"],
      ["___ hallgatta a híreket.", "그는 깜짝 놀라 뉴스를 들었다.", "Megdöbbenve", "Megdöbben", "Megdöbbenni"], ["___ ült a sarokban.", "그는 뿌루퉁해서 구석에 앉아 있었다.", "Duzzogva", "Duzzog", "Duzzogni"],
      ["Az üzlet ___ van ebédidőben.", "가게는 점심시간에 닫혀 있어.", "bezárva", "bezár", "bezárni"], ["A határidő ___ van.", "마감이 정해져 있어.", "kitűzve", "kitűz", "kitűzni"],
    ];
    S.forEach(([q, ko, r, base, inf]) => {
      const wrongH = /va$/i.test(r) ? r.replace(/va$/, "ve") : r.replace(/ve$/, "va");
      items.push(choice(q, ko, r, nb([base, inf, wrongH], r), /^[A-ZÁÉÍÓÖŐÚÜŰ]/.test(r) ? `'~하면서, ~한 채로' (방식) → <b>-va/-ve</b>: ${r}` : `'~된 상태다' → 접두사 + <b>van</b> + 동사<b>-va/-ve</b>: ${r}`));
      items.push(write(q.replace("___", `___ (${base.toLowerCase()})`), ko, r, `<b>${r}</b>`));
    });
    [["Még nincs ___ a számla.", "계산서는 아직 지불 안 됐어.", "kifizetve", "ki van fizetve"], ["A szoba még nincs ___.", "방은 아직 청소 안 됐어.", "kitakarítva", "ki van takarítva"],
     ["A levél még nincs ___.", "편지는 아직 안 썼어.", "megírva", "meg van írva"], ["Az autó még nincs ___.", "차는 아직 수리 안 됐어.", "megjavítva", "meg van javítva"],
     ["A bőrönd még nincs ___.", "가방은 아직 안 쌌어.", "becsomagolva", "be van csomagolva"], ["Az asztal nincs ___.", "테이블은 예약 안 돼 있어.", "lefoglalva", "le van foglalva"],
     ["A tévé nincs ___.", "TV는 꺼져 있어. (켜져 있지 않아)", "bekapcsolva", "be van kapcsolva"], ["A jegyek még nincsenek ___.", "표는 아직 안 샀어.", "megvéve", "meg vannak véve"]].forEach(([q, ko, r, pos]) => {
      items.push(choice(q, ko, r, nb([r.replace(/^(ki|meg|be|le)/, ""), r.replace(/va$|ve$/, "ni"), r.replace(/va$|ve$/, "tt")], r), `부정(nincs)에서는 접두사가 다시 붙어요: ${pos} → nincs <b>${r}</b>`));
      items.push(write(q, ko, r, `<b>${r}</b>`));
    });
    add("hu-va", take(items, 140));
  }

  /* ===== 분사 (-ó/-ő, -t/-tt, -andó, -ható, -hatatlan) ===== */
  {
    const items = [];
    const L = [
      ["Az ___ diák a könyvtárban ül.", "책 읽는 학생이 도서관에 앉아 있어.", "olvasó", ["olvasott", "olvas", "olvasva"], "현재 분사 <b>-ó/-ő</b> = '~하는'"],
      ["A levelet ___ lány a húgom.", "편지를 쓰는 여자애가 내 여동생이야.", "író", ["írt", "ír", "írva"], "현재 분사 <b>-ó/-ő</b>"],
      ["Ne ébreszd fel az ___ babát!", "자는 아기 깨우지 마!", "alvó", ["aludt", "alszik", "alva"], "alszik → <b>alvó</b>"],
      ["A ___ gyerek éhes.", "우는 아이는 배가 고파.", "síró", ["sírt", "sír", "sírva"], "<b>-ó</b>"],
      ["A ___ emberek a teraszon ülnek.", "웃는 사람들이 테라스에 앉아 있어.", "nevető", ["nevetett", "nevet", "nevetve"], "<b>-ő</b>"],
      ["A ___ nők száma nő.", "일하는 여성의 수가 늘고 있어.", "dolgozó", ["dolgozott", "dolgozik", "dolgozva"], "-ik 동사도 <b>-ó/-ő</b>: dolgozó"],
      ["A ___ héten szabadságon leszek.", "다음 주에 휴가야.", "jövő", ["jött", "jön", "jöve"], "jön → <b>jövő</b> (다가오는 = 다음)"],
      ["A ___ héten beteg voltam.", "지난주에 아팠어.", "múlt", ["múló", "múlik", "múlva"], "múlik → <b>múlt</b> (지난)"],
      ["A ___ vízbe tedd a tésztát!", "끓는 물에 파스타를 넣어!", "forró", ["forrt", "forr", "forrva"], "forr → <b>forró</b>"],
      ["A ___ eladó nagyon kedves volt.", "웃는 얼굴의 판매원이 아주 친절했어.", "mosolygó", ["mosolygott", "mosolyog", "mosolyogva"], "<b>-ó</b>"],
      ["Az ablak mellett ___ férfi a főnököm.", "창가에 앉아 있는 남자가 내 상사야.", "ülő", ["ült", "ül", "ülve"], "<b>-ő</b>"],
      ["A sarkon ___ lány Anna.", "모퉁이에 서 있는 여자애가 안나야.", "álló", ["állt", "áll", "állva"], "<b>-ó</b>"],
      ["A magyarul ___ turista meglepett.", "헝가리어를 하는 관광객에게 놀랐어.", "beszélő", ["beszélt", "beszél", "beszélve"], "<b>-ő</b>"],
      ["Ez egy sokat ___ könyv.", "이건 많이 읽힌 책이야.", "olvasott", ["olvasó", "olvas", "olvasva"], "과거 분사 <b>-t/-tt</b> = '~된, ~한'"],
      ["A kézzel ___ levél szép.", "손으로 쓴 편지가 예뻐.", "írt", ["író", "ír", "írva"], "과거 분사 <b>-t</b>"],
      ["A tegnap ___ cipő szorít.", "어제 산 신발이 꽉 껴.", "vett", ["vevő", "vesz", "véve"], "vesz → <b>vett</b>"],
      ["A tegnap ___ film jó volt.", "어제 본 영화 좋았어.", "látott", ["látó", "lát", "látva"], "<b>-ott</b>"],
      ["Ne nyúlj a ___ pohárhoz!", "깨진 컵 만지지 마!", "törött", ["törő", "tör", "törve"], "<b>törött</b> (깨진)"],
      ["A ___ tojás egészséges.", "삶은 달걀은 건강에 좋아.", "főtt", ["főzött", "főző", "főzve"], "főz → 형용사로는 <b>főtt</b>"],
      ["___ krumplit kérek.", "감자튀김 주세요.", "Sült", ["Sütő", "Sül", "Sütve"], "sül → <b>sült</b>"],
      ["___ zöldséget vettem.", "냉동 채소를 샀어.", "Fagyasztott", ["Fagyasztó", "Fagyaszt", "Fagyasztva"], "<b>-ott</b>"],
      ["A ___ paprika magyar étel.", "속을 채운 파프리카는 헝가리 요리야.", "töltött", ["töltő", "tölt", "töltve"], "<b>-ött</b>"],
      ["___ autót vettem.", "중고차를 샀어.", "Használt", ["Használó", "Használ", "Használva"], "<b>használt</b> = 중고의"],
      ["A ___ ablakon bejön a hideg.", "열린 창문으로 찬 바람이 들어와.", "nyitott", ["nyitó", "nyit", "nyitva"], "명사 앞에는 분사 <b>nyitott</b> (nyitva는 van과 함께)"],
      ["___ térben tilos dohányozni.", "실내(밀폐된 공간)에서는 흡연 금지야.", "Zárt", ["Záró", "Zár", "Zárva"], "명사 앞 → <b>zárt</b>"],
      ["Ő egy ___ színész.", "그는 잘 알려진 배우야.", "ismert", ["ismerő", "ismer", "ismerve"], "<b>ismert</b>"],
      ["A ___ polgármester beszédet mondott.", "선출된 시장이 연설을 했다.", "megválasztott", ["megválasztó", "megválaszt", "megválasztva"], "<b>-ott</b>"],
      ["___ haja van.", "그는 머리를 염색했어.", "Festett", ["Festő", "Fest", "Festve"], "<b>-ett</b>"],
      ["Kérek egy zacskó ___ mogyorót.", "소금 친 땅콩 한 봉지 주세요.", "sózott", ["sózó", "sóz", "sózva"], "<b>-ott</b>"],
      ["Egy ___ történetet mesélt.", "그는 잊혀진 이야기를 들려줬다.", "elfelejtett", ["elfelejtő", "elfelejt", "elfelejtve"], "<b>-ett</b>"],
      ["Ez az ___ feladatok listája.", "이게 해야 할 일 목록이야.", "elvégzendő", ["elvégzett", "elvégző", "elvégezve"], "미래 분사 <b>-andó/-endő</b> = '~해야 할'"],
      ["Mennyi a ___ összeg?", "지불할 금액이 얼마예요?", "fizetendő", ["fizetett", "fizető", "fizetve"], "<b>-endő</b>"],
      ["Ez egy ___ probléma.", "이건 해결해야 할 문제야.", "megoldandó", ["megoldott", "megoldó", "megoldva"], "<b>-andó</b>"],
      ["Itt vannak az ___ könyvek.", "여기 읽어야 할 책들이 있어.", "olvasandó", ["olvasott", "olvasó", "olvasva"], "<b>-andó</b>"],
      ["A ___ szavakat írd fel!", "외워야 할 단어들을 적어!", "megtanulandó", ["megtanult", "megtanuló", "megtanulva"], "<b>-andó</b>"],
      ["Ez a víz ___?", "이 물 마실 수 있어?", "iható", ["ivott", "ivó", "ihat"], "'~할 수 있는' → <b>-ható/-hető</b>"],
      ["A hegy innen is ___.", "산이 여기서도 보여.", "látható", ["látott", "látó", "láthat"], "<b>-ható</b>"],
      ["Ez a gomba ___?", "이 버섯 먹을 수 있어?", "ehető", ["evett", "evő", "ehet"], "<b>-hető</b>"],
      ["Ez a termék minden boltban ___.", "이 제품은 모든 가게에서 살 수 있어.", "kapható", ["kapott", "kapó", "kaphat"], "<b>kapható</b> = 판매 중"],
      ["A kézírása alig ___.", "그의 글씨는 거의 읽을 수가 없어.", "olvasható", ["olvasott", "olvasó", "olvashat"], "<b>-ható</b>"],
      ["Ez a cipő még ___?", "이 신발 아직 고칠 수 있어?", "javítható", ["javított", "javító", "javíthat"], "<b>-ható</b>"],
      ["Az ajánlat csak ma ___.", "이 제안은 오늘만 유효해 (이용 가능해).", "érvényes", ["érvényesíthető", "érvény", "érvényben"], "<b>érvényes</b>"],
      ["Ez ___! Nem hiszem el.", "말도 안 돼! 못 믿겠어.", "hihetetlen", ["hihető", "hitt", "hívő"], "'~할 수 없는' → <b>-hatatlan/-hetetlen</b>"],
      ["Ez a viselkedés ___.", "이런 행동은 받아들일 수 없어.", "elfogadhatatlan", ["elfogadható", "elfogadott", "elfogadó"], "<b>-hatatlan</b>"],
      ["___ élmény volt.", "잊을 수 없는 경험이었어.", "Felejthetetlen", ["Felejthető", "Felejtett", "Felejtő"], "<b>-hetetlen</b>"],
      ["A kézírása teljesen ___.", "그의 글씨는 완전히 알아볼 수 없어.", "olvashatatlan", ["olvasható", "olvasott", "olvasó"], "<b>-hatatlan</b>"],
      ["Ez az étel ___.", "이 음식은 먹을 수가 없어.", "ehetetlen", ["ehető", "evett", "evő"], "<b>-hetetlen</b>"],
      ["Számomra ___, miért tette.", "그가 왜 그랬는지 이해가 안 돼.", "érthetetlen", ["érthető", "értett", "értő"], "<b>-hetetlen</b>"],
      ["Régen ___ volt, hogy telefonon fizessünk.", "예전엔 휴대폰으로 결제하는 건 상상도 못 했어.", "elképzelhetetlen", ["elképzelhető", "elképzelt", "elképzelő"], "<b>-hetetlen</b>"],
      ["A hiba ___.", "그 실수는 용서할 수 없어.", "megbocsáthatatlan", ["megbocsátható", "megbocsátott", "megbocsátó"], "<b>-hatatlan</b>"],
    ];
    L.forEach(([q, ko, r, w, e]) => {
      items.push(choice(q, ko, r, w, `${e}: <b>${r}</b>`));
      items.push(write(q, ko, r, `<b>${r}</b>`));
    });
    add("hu-melleknevi", take(items, 120));
  }

  /* ===== 사역 (-tat/-tet, -at/-et) ===== */
  {
    const items = [];
    // [사역 어간, 뒷모음?, 원동사, 목적어, 뜻 (나는 ~)]
    const V = [["csináltat", 1, "csinál", "egy új kulcsot", "새 열쇠를 맞춰"], ["varrat", 1, "varr", "egy ruhát", "옷을 맞춰 (재봉사에게)"], ["vágat", 1, "vág", "hajat", "머리를 잘라 (미용실에서)"],
      ["festet", 0, "fest", "egy szobát", "방 하나를 칠하게 해 (업자에게)"], ["építtet", 0, "épít", "egy házat", "집을 지어 (업자에게 맡겨서)"], ["javíttat", 1, "javít", "egy órát", "시계를 수리 맡겨"], ["tisztíttat", 1, "tisztít", "egy kabátot", "코트를 세탁소에 맡겨"]];
    const BASEP = { csinál: ["csinálok", "csinálsz", "csinál", "csinálunk", "csináltok", "csinálnak"], varr: ["varrok", "varrsz", "varr", "varrunk", "varrtok", "varrnak"], vág: ["vágok", "vágsz", "vág", "vágunk", "vágtok", "vágnak"], fest: ["festek", "festesz", "fest", "festünk", "festetek", "festenek"], épít: ["építek", "építesz", "épít", "építünk", "építetek", "építenek"], javít: ["javítok", "javítasz", "javít", "javítunk", "javítotok", "javítanak"], tisztít: ["tisztítok", "tisztítasz", "tisztít", "tisztítunk", "tisztítotok", "tisztítanak"] };
    V.forEach(([c, b, base, obj, ko], i) => {
      const f = b ? [c + "ok", c + "sz", c, c + "unk", c + "tok", c + "nak"] : [c + "ek", c + "sz", c, c + "ünk", c + "tek", c + "nek"];
      for (let k = 0; k < 6; k++) {
        items.push(choice(`${cap(PRO[k])} ___ ${obj}.`, `${WHO_SUBJ[k]} ${ko.replace(/줘$|줘 /, (m) => m)}${/[가-힣]\)$|\)$/.test(ko) ? "" : ""}.`.replace(/\.\.$/, "."), f[k], nb([BASEP[base][k], f[(k + 1) % 6], f[(k + 2) % 6]], f[k]), `남에게 시키다 → <b>-tat/-tet</b>: ${base} → ${c} → <b>${f[k]}</b>`));
      }
      const k = (i * 5) % 6;
      items.push(write(`${cap(PRO[k])} ___ ${obj}. (${base} → 사역)`, `${WHO_SUBJ[k]} ${ko}.`, f[k], `<b>${f[k]}</b>`));
    });
    [
      ["___ az autómat a szervizben.", "정비소에 차 수리를 맡겼어.", "Megjavíttattam", ["Megjavítottam", "Megjavíttatom", "Megjavíttattad"]],
      ["Tegnap ___ a hajamat.", "어제 머리를 잘랐어 (미용실에서).", "levágattam", ["levágtam", "levágatom", "levágattad"]],
      ["Holnap ___ a szobát.", "내일 방 칠을 맡길 거야.", "kifestetem", ["kifestem", "kifestettem", "kifesteted"]],
      ["Hol ___ ezt a ruhát?", "이 옷 어디서 맞췄어?", "varrattad", ["varrtad", "varrattam", "varratod"]],
      ["A főnök ___ velem a jelentést.", "상사가 나한테 보고서를 다시 쓰게 했어.", "újraíratta", ["újraírta", "újraírattam", "újraíratja"]],
      ["Anya ___ a gyerekkel a szobáját.", "엄마가 아이에게 방을 치우게 했어.", "kitakaríttatta", ["kitakarította", "kitakaríttattam", "kitakarítja"]],
      ["Ne ___ sokáig!", "오래 기다리게 하지 마!", "várass", ["várj", "vársz", "várat"]],
      ["Bocsánat, hogy ___.", "기다리게 해서 미안해.", "megvárattalak", ["megvártalak", "megvárattam", "vártál"]],
      ["A pincér egy órát ___ minket.", "웨이터가 우리를 한 시간이나 기다리게 했어.", "váratott", ["várt", "várattam", "várat"]],
      ["___ kezet a gyerekkel!", "아이 손 씻겨!", "Mosass", ["Moss", "Mosol", "Mosat"]],
      ["___ meg a kutyát!", "개 밥 줘! (먹게 해)", "Etesd", ["Edd", "Eszed", "Etet"]],
      ["___ meg a lovakat!", "말에게 물 먹여!", "Itasd", ["Idd", "Iszod", "Itat"]],
      ["Ki ___ ezt a palotát?", "누가 이 궁전을 지었어 (짓게 했어)?", "építtette", ["építette", "építtettem", "építteti"]],
      ["___ egy tortát a születésnapomra.", "생일 케이크를 주문 제작했어.", "Csináltattam", ["Csináltam", "Csináltatok", "Csináltattál"]],
      ["A film ___ engem.", "그 영화가 날 울렸어.", "megríkatott", ["megsírt", "megríkattam", "sírt"]],
      ["Ez a vicc mindenkit ___.", "이 농담에 모두가 웃었어 (웃게 했어).", "megnevettetett", ["megnevetett", "nevetett", "megnevettettem"]],
      ["Ki ___ veled ezt?", "누가 너한테 이걸 시켰어?", "csináltatta", ["csinálta", "csináltattam", "csináltatja"]],
      ["Tavaly ___ a lakást.", "작년에 집 리모델링을 맡겼어 (우리).", "felújíttattuk", ["felújítottuk", "felújíttatjuk", "felújíttattam"]],
      ["___ a kabátomat.", "코트를 세탁소에 맡겼어.", "Kitisztíttattam", ["Kitisztítottam", "Kitisztíttatom", "Kitisztíttattad"]],
      ["___ kell a fékeket.", "브레이크를 점검받아야 해.", "Ellenőriztetni", ["Ellenőrizni", "Ellenőrizteti", "Ellenőriztet"]],
      ["___ a dokumentumot.", "서류를 번역 맡겼어.", "Lefordíttattam", ["Lefordítottam", "Lefordíttatom", "Lefordíttattuk"]],
      ["A szüleim minden nap ___ velem.", "부모님은 매일 나에게 연습을 시키셨어.", "gyakoroltattak", ["gyakoroltak", "gyakoroltattam", "gyakoroltatnak"]],
      ["A tanár ___ velünk egy esszét.", "선생님이 우리에게 에세이를 쓰게 하셨어.", "íratott", ["írt", "írattam", "írat"]],
      ["___ a gyerekkel minden este!", "매일 저녁 아이에게 책을 읽혀!", "Olvastass", ["Olvass", "Olvasol", "Olvastat"]],
      ["Az edző sokat ___ minket.", "코치가 우리를 많이 뛰게 했어.", "futtatott", ["futott", "futtattam", "futtat"]],
    ].forEach(([q, ko, r, w]) => {
      items.push(choice(q, ko, r, w, `사역(시키다·맡기다) → <b>${r}</b>`));
      items.push(write(q, ko, r, `<b>${r}</b>`));
    });
    [["Megjavíttattam az órát ___.", "시계를 시계방 주인에게 고치게 했어.", "az órással", ["az órásnak", "az órást", "az óráshoz"]], ["Levágattam a hajam ___.", "미용사에게 머리를 잘랐어.", "a fodrásszal", ["a fodrásznak", "a fodrászt", "a fodrászhoz"]],
     ["Anya megcsináltatta a házit ___.", "엄마가 페테르에게 숙제를 하게 했어.", "Péterrel", ["Péternek", "Pétert", "Péterhez"]], ["A tanár felolvastatta a szöveget ___.", "선생님이 나에게 글을 소리 내어 읽게 했어.", "velem", ["nekem", "engem", "hozzám"]],
     ["Kifestettük a lakást ___.", "페인트공에게 집을 칠하게 했어.", "egy festővel", ["egy festőnek", "egy festőt", "egy festőhöz"]], ["Lefordíttattam a levelet ___.", "번역가에게 편지를 번역하게 했어.", "egy fordítóval", ["egy fordítónak", "egy fordítót", "egy fordítóhoz"]]].forEach(([q, ko, r, w]) => {
      items.push(choice(q, ko, r, w, "시키는 상대(행위자)는 <b>-val/-vel</b>"));
    });
    add("hu-muvelteto", take(items, 130));
  }

  /* ===== 타동사 ↔ 자동사 (nyit / nyílik) ===== */
  {
    const items = [];
    // [문장, 뜻, 정답, 오답들, 원형 힌트, 자동사?]
    const L = [
      ["Az időjárás gyorsan ___.", "날씨가 빨리 변해.", "változik", ["változtat", "változtatja", "változtatnak"], "változik", 1], ["A cég ___ a szabályokon.", "회사가 규칙을 바꿨어.", "változtatott", ["változott", "változik", "változtak"], "változtat", 0],
      ["Új híd ___ a Dunán.", "다뉴브 강에 새 다리가 지어지고 있어.", "épül", ["épít", "építi", "építenek"], "épül", 1], ["A város új hidat ___.", "시가 새 다리를 짓고 있어.", "épít", ["épül", "épülnek", "épülő"], "épít", 0],
      ["Az idő végre ___.", "날씨가 드디어 좋아지고 있어.", "javul", ["javít", "javítja", "javítanak"], "javul", 1], ["Ki ___ meg a biciklimet?", "누가 내 자전거 고쳤어?", "javította", ["javult", "javul", "javultak"], "javít", 0],
      ["Anya vacsorát ___.", "엄마가 저녁을 만들어.", "készít", ["készül", "készülnek", "készülő"], "készít", 0], ["Fél óra múlva ___ el a vacsora.", "30분 뒤에 저녁이 다 돼.", "készül", ["készít", "készíti", "készítenek"], "készül", 1],
      ["A pohár ___.", "컵이 깨졌어.", "eltört", ["eltörte", "eltörtem", "eltöri"], "eltörik", 1], ["Péter ___ a poharat.", "페테르가 컵을 깼어.", "eltörte", ["eltört", "eltörik", "eltörtek"], "eltör", 0],
      ["A film nyolckor ___.", "영화는 8시에 시작해.", "kezdődik", ["kezd", "kezdi", "kezdenek"], "kezdődik", 1], ["Mikor ___ az új munkát?", "새 일은 언제 시작해?", "kezded", ["kezdődik", "kezdődnek", "kezdődő"], "kezd", 0],
      ["___ a meccs.", "경기가 끝났어.", "Befejeződött", ["Befejezte", "Befejeztem", "Befejez"], "befejeződik", 1], ["___ a munkát.", "(나는) 일을 끝냈어.", "Befejeztem", ["Befejeződtem", "Befejeződött", "Befejeződik"], "befejez", 0],
      ["___ az árak.", "물가가 오르고 있어.", "Emelkednek", ["Emelnek", "Emelik", "Emel"], "emelkedik", 1], ["A boltok ___ az árakat.", "가게들이 가격을 올려.", "emelik", ["emelkednek", "emelkedik", "emelkedő"], "emel", 0],
      ["Az árak ___.", "가격이 내려가고 있어.", "csökkennek", ["csökkentik", "csökkentenek", "csökkent"], "csökken", 1], ["A kormány ___ az adókat.", "정부가 세금을 낮춘다.", "csökkenti", ["csökken", "csökkennek", "csökkenő"], "csökkent", 0],
      ["A gyerekek gyorsan ___.", "아이들은 빨리 자라.", "nőnek", ["növelnek", "növelik", "növel"], "nő", 1], ["A cég ___ a fizetéseket.", "회사가 급여를 올린다.", "növeli", ["nő", "nőnek", "növő"], "növel", 0],
      ["Ne ___!", "움직이지 마!", "mozogj", ["mozgass", "mozgasd", "mozgat"], "mozog", 1], ["___ a lábadat!", "다리를 움직여!", "Mozgasd", ["Mozogj", "Mozog", "Mozgó"], "mozgat", 0],
      ["A Föld a Nap körül ___.", "지구는 태양 주위를 돈다.", "forog", ["forgat", "forgatja", "forgatnak"], "forog", 1], ["Filmet ___ Budapesten.", "부다페스트에서 영화를 찍고 있어.", "forgatnak", ["forognak", "forog", "forgó"], "forgat", 0],
      ["___ jobbra!", "오른쪽으로 돌아!", "Fordulj", ["Fordíts", "Fordítsd", "Fordít"], "fordul", 1], ["___ meg a palacsintát!", "팬케이크를 뒤집어!", "Fordítsd", ["Fordulj", "Fordul", "Forduló"], "fordít", 0],
      ["A konyhában ___ a szemét.", "부엌에 쓰레기가 쌓이고 있어.", "gyűlik", ["gyűjt", "gyűjti", "gyűjtenek"], "gyűlik", 1], ["Bélyeget ___.", "(나는) 우표를 모아.", "gyűjtök", ["gyűlök", "gyűlik", "gyűjtöm"], "gyűjt", 0],
      ["___ az idő.", "날씨가 따뜻해지고 있어.", "Melegszik", ["Melegít", "Melegíti", "Melegítenek"], "melegszik", 1], ["___ a levest.", "(내가) 수프를 데울게.", "Megmelegítem", ["Megmelegszem", "Megmelegszik", "Megmelegít"], "megmelegít", 0],
      ["A ruha a napon ___.", "빨래가 햇볕에 마르고 있어.", "szárad", ["szárít", "szárítja", "szárítanak"], "szárad", 1], ["Hajat ___.", "(나는) 머리를 말려.", "szárítok", ["száradok", "szárad", "szárítom"], "szárít", 0],
      ["Hatkor ___.", "(나는) 6시에 깨.", "ébredek", ["ébresztek", "ébreszt", "ébresztem"], "ébred", 1], ["___ fel hétkor!", "7시에 깨워 줘!", "Ébressz", ["Ébredj", "Ébred", "Ébreszt"], "ébreszt", 0],
      ["Nagyon ___.", "(나) 엄청 놀랐어.", "megijedtem", ["megijesztettem", "megijesztett", "megijesztem"], "megijed", 1], ["Ne ___ meg!", "놀라게 하지 마!", "ijessz", ["ijedj", "ijed", "ijeszt"], "ijeszt", 0],
      ["___ a hó.", "눈이 녹고 있어.", "Olvad", ["Olvaszt", "Olvasztja", "Olvasztunk"], "olvad", 1], ["___ fel a vajat!", "버터를 녹여!", "Olvaszd", ["Olvadj", "Olvad", "Olvaszt"], "olvaszt", 0],
      ["Ki ___ téged magyarra?", "누가 너한테 헝가리어를 가르쳐?", "tanít", ["tanul", "tanulsz", "tanulja"], "tanít", 0], ["Én egy nyelviskolában ___.", "나는 어학원에서 배워.", "tanulok", ["tanítok", "tanít", "tanítom"], "tanul", 1],
      ["Az ajtó magától ___.", "문이 저절로 열렸어.", "kinyílt", ["kinyitotta", "kinyitott", "kinyit"], "kinyílik", 1], ["Ki ___ ki az ablakot?", "누가 창문 열었어?", "nyitotta", ["nyílt", "nyílik", "nyíltak"], "nyit", 0],
      ["A seb lassan ___.", "상처가 천천히 낫는다.", "gyógyul", ["gyógyít", "gyógyítja", "gyógyítanak"], "gyógyul", 1], ["Az orvos ___ a betegeket.", "의사는 환자를 치료한다.", "gyógyítja", ["gyógyul", "gyógyulnak", "gyógyuló"], "gyógyít", 0],
      ["A könyv jövőre ___ meg.", "책은 내년에 나와.", "jelenik", ["jelentet", "jelenteti", "jelentetnek"], "megjelenik", 1], ["A kiadó jövőre ___ meg a könyvet.", "출판사가 내년에 책을 낸다.", "jelenteti", ["jelenik", "jelennek", "jelenő"], "megjelentet", 0],
      ["A múzeum a belvárosban ___.", "박물관은 시내에 있어.", "található", ["talál", "találja", "találnak"], "található", 1], ["Nem ___ a kulcsomat.", "(나) 열쇠를 못 찾겠어.", "találom", ["található", "találkozom", "találódik"], "talál", 0],
    ];
    L.forEach(([q, ko, r, w, hint, intr]) => {
      items.push(choice(q, ko, r, w, intr ? `주어가 스스로 그렇게 되는 것(자동사) → <b>${hint}</b>` : `누군가 무엇을 그렇게 만드는 것(타동사, 목적어 있음) → <b>${hint}</b>`));
      items.push(write(q.replace("___", `___ (${hint})`), ko, r, `<b>${r}</b>`));
    });
    [["változik", "változtat"], ["épül", "épít"], ["javul", "javít"], ["nő", "növel"], ["csökken", "csökkent"], ["olvad", "olvaszt"], ["szárad", "szárít"], ["ébred", "ébreszt"], ["forog", "forgat"], ["mozog", "mozgat"], ["nyílik", "nyit"], ["gyógyul", "gyógyít"], ["fordul", "fordít"], ["emelkedik", "emel"], ["kezdődik", "kezd"]].forEach(([intr, tr], i) => {
      if (i % 2) items.push(choice("Melyik ige tárgyatlan? (스스로 ~되다)", `${intr} / ${tr}`, intr, [tr], "자동사(목적어 없음)는 보통 <b>-ul/-ül, -ik, -ódik/-ődik, -ad/-ed</b>로 끝나요"));
      else items.push(choice("Melyik ige tárgyas? (~을 ~하게 만들다)", `${intr} / ${tr}`, tr, [intr], "타동사(목적어 있음)는 보통 <b>-ít, -tat/-tet, -aszt/-eszt</b>로 끝나요"));
    });
    add("hu-tranzitiv", take(items, 130));
  }

  /* ===== 어순·초점·접두사 분리 ===== */
  {
    const items = [];
    // [맞는 문장, 틀린 문장들, 뜻, (쓰기 문제), (쓰기 답)]
    const L = [
      ["Nem írom meg a levelet.", ["Nem megírom a levelet.", "Megírom nem a levelet."], "편지 안 쓸 거야.", "Nem ___ meg a levelet. (ír, én)", "írom"],
      ["Meg kell írnom a levelet.", ["Kell megírnom a levelet.", "Megírnom a levelet kell."], "편지를 써야 해.", "Meg kell ___ a levelet. (ír, én)", "írnom"],
      ["Péter ment el, nem Anna.", ["Péter elment, nem Anna.", "Elment Péter, nem Anna."], "간 건 안나가 아니라 페테르야.", "Péter ___ el, nem Anna. (megy, 과거)", "ment"],
      ["Mikor jössz haza?", ["Mikor hazajössz?", "Hazajössz mikor?"], "언제 집에 와?", "Mikor ___ haza? (jön, te)", "jössz"],
      ["Ki nyitotta ki az ablakot?", ["Ki kinyitotta az ablakot?", "Kinyitotta ki az ablakot?"], "누가 창문 열었어?", "Ki ___ ki az ablakot? (nyit, 과거)", "nyitotta"],
      ["Meg fogom csinálni.", ["Fogom megcsinálni.", "Megcsinálni fogom."], "내가 해낼 거야.", "Meg ___ csinálni. (fog, én)", "fogom"],
      ["Nem akarok elmenni.", ["Nem el akarok menni.", "Nem akarok el menni."], "가고 싶지 않아.", "Nem akarok ___. (elmegy)", "elmenni"],
      ["El akarok menni.", ["Akarok elmenni.", "Elmenni akarok."], "가고 싶어.", "El ___ menni. (akar, én)", "akarok"],
      ["Ne nyisd ki az ablakot!", ["Ne kinyisd az ablakot!", "Kinyisd ne az ablakot!"], "창문 열지 마!", "Ne ___ ki az ablakot! (nyit, te)", "nyisd"],
      ["Nyisd ki az ablakot!", ["Kinyisd az ablakot!", "Ki nyisd az ablakot!"], "창문 열어!", "___ ki az ablakot! (nyit, te)", "Nyisd"],
      ["Csak Anna jött el.", ["Csak Anna eljött.", "Csak eljött Anna."], "안나만 왔어.", "Csak Anna ___ el. (jön, 과거)", "jött"],
      ["Én is elmegyek.", ["Én is megyek el.", "Én is el megyek."], "나도 갈게.", "Én is ___. (elmegy, én)", "elmegyek"],
      ["Még nem olvastam el.", ["Még nem elolvastam.", "Még elolvastam nem."], "아직 다 안 읽었어.", "Még nem ___ el. (olvas, 과거, 정)", "olvastam"],
      ["Már elolvastam.", ["Már olvastam el.", "Elolvastam már el."], "벌써 다 읽었어.", "Már ___. (elolvas, 과거, 정)", "elolvastam"],
      ["Senki sem jött el.", ["Senki sem eljött.", "Senki nem eljött."], "아무도 안 왔어.", "Senki sem ___ el. (jön, 과거)", "jött"],
      ["Soha nem megyek vissza.", ["Soha nem visszamegyek.", "Soha vissza nem megyek el."], "다시는 안 돌아가.", "Soha nem ___ vissza. (megy, én)", "megyek"],
      ["Fel kell kelnem.", ["Kell felkelnem.", "Felkelnem kell fel."], "일어나야 해.", "Fel kell ___. (kel, én)", "kelnem"],
      ["Ki kell fizetnem a számlát.", ["Kell kifizetnem a számlát.", "Kifizetnem kell a számlát ki."], "계산서를 내야 해.", "Ki kell ___ a számlát. (fizet, én)", "fizetnem"],
      ["Nem kell eljönnöd.", ["Nem el kell jönnöd.", "Nem kell jönnöd el el."], "안 와도 돼.", "Nem kell ___. (eljön, te)", "eljönnöd"],
      ["Miért nem hívtál fel?", ["Miért nem felhívtál?", "Miért felhívtál nem?"], "왜 전화 안 했어?", "Miért nem ___ fel? (hív, te, 과거)", "hívtál"],
      ["Hol szállunk le?", ["Hol leszállunk?", "Leszállunk hol?"], "어디서 내려?", "Hol ___ le? (száll, mi)", "szállunk"],
      ["Melyik busszal mész haza?", ["Melyik busszal hazamész?", "Hazamész melyik busszal?"], "어느 버스로 집에 가?", "Melyik busszal ___ haza? (megy, te)", "mész"],
      ["A barátom hívott fel, nem a főnököm.", ["A barátom felhívott, nem a főnököm.", "Felhívott a barátom fel, nem a főnököm."], "전화한 건 상사가 아니라 친구야.", "A barátom ___ fel, nem a főnököm. (hív, 과거)", "hívott"],
      ["Meg tudod csinálni?", ["Tudod megcsinálni?", "Megcsinálni tudod meg?"], "할 수 있겠어?", "Meg ___ csinálni? (tud, te, 정)", "tudod"],
      ["Nem tudom megcsinálni.", ["Nem meg tudom csinálni.", "Megcsinálni nem tudom meg."], "못 하겠어.", "Nem ___ megcsinálni. (tud, én, 정)", "tudom"],
      ["Ki ment be?", ["Ki bement?", "Bement ki?"], "누가 들어갔어?", "Ki ___ be? (megy, 과거)", "ment"],
      ["Ne felejtsd el!", ["Ne elfelejtsd!", "Elfelejtsd ne!"], "잊지 마!", "Ne ___ el! (felejt, te, 정)", "felejtsd"],
      ["Csak holnap jövök vissza.", ["Csak holnap visszajövök.", "Csak visszajövök holnap."], "내일에야 돌아와.", "Csak holnap ___ vissza. (jön, én)", "jövök"],
      ["Mindjárt visszajövök.", ["Mindjárt jövök vissza vissza.", "Vissza mindjárt jövök."], "금방 돌아올게.", "Mindjárt ___. (visszajön, én)", "visszajövök"],
      ["Végre megérkeztünk!", ["Végre érkeztünk meg!", "Megérkeztünk végre meg!"], "드디어 도착했어!", "Végre ___! (megérkezik, mi, 과거)", "megérkeztünk"],
      ["Nem érkeztünk meg időben.", ["Nem megérkeztünk időben.", "Megérkeztünk nem időben."], "제때 도착하지 못했어.", "Nem ___ meg időben. (érkezik, mi, 과거)", "érkeztünk"],
      ["Péter is el fog jönni.", ["Péter is fog eljönni.", "Péter is eljönni fog."], "페테르도 올 거야.", "Péter is el ___ jönni. (fog)", "fog"],
      ["Nem fogok elmenni.", ["Nem el fogok menni.", "Nem fogok el menni el."], "안 갈 거야.", "Nem ___ elmenni. (fog, én)", "fogok"],
      ["Ki hozta el a tortát?", ["Ki elhozta a tortát?", "Elhozta ki a tortát?"], "누가 케이크 가져왔어?", "Ki ___ el a tortát? (hoz, 과거, 정)", "hozta"],
      ["Anna hozta el a tortát.", ["Anna elhozta a tortát el.", "Anna el a tortát hozta."], "케이크를 가져온 건 안나야.", "Anna ___ el a tortát. (hoz, 과거, 정)", "hozta"],
      ["Hova mentek el nyaralni?", ["Hova elmentek nyaralni?", "Elmentek hova nyaralni?"], "휴가 어디로 갔어?", "Hova ___ el nyaralni? (megy, ők, 과거)", "mentek"],
      ["Tegnap moziba mentünk.", ["Tegnap mentünk el moziba el.", "Moziba tegnap el mentünk."], "어제 영화관에 갔어.", "Tegnap moziba ___. (megy, mi, 과거)", "mentünk"],
      ["Nem szeretnék elkésni.", ["Nem el szeretnék késni.", "Nem szeretnék késni el el."], "늦고 싶지 않아.", "Nem szeretnék ___. (elkésik)", "elkésni"],
      ["Mikor indul el a vonat?", ["Mikor elindul a vonat?", "Elindul mikor a vonat?"], "기차 언제 출발해?", "Mikor ___ el a vonat? (indul)", "indul"],
      ["Mindig én mosogatok el.", ["Mindig én elmosogatok.", "Mindig elmosogatok én el."], "설거지는 늘 내가 해.", "Mindig én ___ el. (mosogat, én)", "mosogatok"],
    ];
    L.forEach(([r, w, ko, wq, wa]) => {
      items.push(choice("___", ko, r, w, "접두사(meg, el, ki, be …)는 <b>부정어·의문사·초점</b> 뒤에서 동사 뒤로 떨어지고, <b>kell·akar·fog·tud</b> 같은 조동사 앞으로 나와요"));
      items.push(write(wq, ko, wa, `<b>${r}</b>`));
    });
    [["Ki jött el? – ___ jött el.", "누가 왔어? – 안나가 왔어.", "Anna", ["Eljött", "Anna el", "Jött Anna"]], ["Mit vettél meg? – ___ vettem meg.", "뭘 샀어? – 가방을 샀어.", "A táskát", ["Megvettem", "Meg a táskát", "Vettem"]],
     ["Hova mész? – ___ megyek.", "어디 가? – 집에 가.", "Haza", ["Hazamegyek", "Megyek", "Haza el"]], ["Mikor érkeztél meg? – ___ érkeztem meg.", "언제 도착했어? – 어제 도착했어.", "Tegnap", ["Megérkeztem", "Meg tegnap", "Érkeztem"]],
     ["Kivel beszéltél? – ___ beszéltem.", "누구랑 얘기했어? – 페테르랑 얘기했어.", "Péterrel", ["Beszéltem", "Péter", "Péternek"]], ["Elmentél? – Igen, ___.", "갔어? – 응, 갔어.", "elmentem", ["mentem el", "el", "mentem"]],
     ["Megírtad? – Nem, még nem ___ meg.", "다 썼어? – 아니, 아직 안 썼어.", "írtam", ["megírtam", "meg", "írom"]], ["Kinyitottad az ajtót? – Igen, ___.", "문 열었어? – 응, 열었어.", "kinyitottam", ["nyitottam ki", "ki", "nyitottam"]],
     ["Ki hívott fel? – ___ hívott fel.", "누가 전화했어? – 엄마가 전화했어.", "Anya", ["Felhívott", "Anya fel", "Hívott"]], ["Mit főztél meg? – ___ főztem meg.", "뭘 요리했어? – 수프를 했어.", "A levest", ["Megfőztem", "Meg a levest", "Főztem"]],
     ["Mikor indulsz el? – ___ indulok el.", "언제 출발해? – 8시에 출발해.", "Nyolckor", ["Elindulok", "El nyolckor", "Indulok"]], ["Hova költöztök el? – ___ költözünk el.", "어디로 이사 가? – 세게드로 가.", "Szegedre", ["Elköltözünk", "El Szegedre", "Költözünk"]],
     ["Bejöttél? – Igen, ___.", "들어왔어? – 응, 들어왔어.", "bejöttem", ["jöttem be", "be", "jöttem"]], ["Megetted? – Nem, nem ___ meg.", "다 먹었어? – 아니, 안 먹었어.", "ettem", ["megettem", "meg", "eszem"]],
     ["Ki takarított ki? – ___ takarított ki.", "누가 청소했어? – 페테르가 했어.", "Péter", ["Kitakarított", "Péter ki", "Takarított"]], ["Mit vettél fel? – ___ vettem fel.", "뭘 입었어? – 코트를 입었어.", "A kabátot", ["Felvettem", "Fel a kabátot", "Vettem"]],
     ["Hányra jössz haza? – ___ jövök haza.", "몇 시까지 집에 와? – 6시까지 와.", "Hatra", ["Hazajövök", "Haza hatra", "Jövök"]], ["Elolvastad? – Igen, ___.", "다 읽었어? – 응, 다 읽었어.", "elolvastam", ["olvastam el", "el", "olvastam"]],
     ["Kinek adtad oda? – ___ adtam oda.", "누구한테 줬어? – 안나한테 줬어.", "Annának", ["Odaadtam", "Oda Annának", "Adtam"]], ["Megérkeztek? – Nem, még nem ___ meg.", "그들 도착했어? – 아니, 아직.", "érkeztek", ["megérkeztek", "meg", "érkeznek"]]].forEach(([q, ko, r, w]) => {
      items.push(choice(q, ko, r, w, "의문사에 대한 답(초점)은 <b>동사 바로 앞</b>에, 접두사는 동사 뒤로"));
    });
    add("hu-szorend", take(items, 130));
  }

  /* ===== 양보·복합 접속사 ===== */
  {
    const items = [];
    const L = [
      ["___ esett az eső, kirándulni mentünk.", "비가 왔지만 소풍을 갔어.", "Bár"], ["Fáradt voltam, ___ elmentem a buliba.", "피곤했는데도 파티에 갔어.", "mégis"],
      ["___, hogy beteg volt, bejött dolgozni.", "아팠는데도 그는 일하러 왔다.", "Annak ellenére"], ["Nem jött el, ___ megígérte.", "약속했는데도 그는 오지 않았다.", "pedig"],
      ["Úgy viselkedik, ___ ő lenne a főnök.", "그는 자기가 상사인 것처럼 행동해.", "mintha"], ["Úgy néz ki, ___ esni fog.", "비가 올 것 같아.", "mintha"],
      ["___ tanult volna, tévét nézett.", "그는 공부하는 대신 TV를 봤다.", "Ahelyett, hogy"], ["Elment, ___ elköszönt volna.", "그는 인사도 없이 떠났다.", "anélkül, hogy"],
      ["Holnap megyünk, ___ esik az eső.", "비만 안 오면 내일 갈 거야.", "hacsak nem"], ["Segítek, ___ te is segítesz nekem.", "너도 날 도와준다면 도와줄게.", "feltéve, hogy"],
      ["___ drága, ___ olcsó, megveszem.", "비싸든 싸든 살 거야.", "Akár … akár"], ["___ többet gyakorolsz, ___ jobban beszélsz.", "연습할수록 더 잘하게 돼.", "Minél … annál"],
      ["___ angolul, ___ németül is beszél.", "그는 영어뿐 아니라 독일어도 해.", "Nemcsak … hanem"], ["___ kávét, ___ teát nem iszom.", "커피도 차도 안 마셔.", "Se … se"],
      ["___ most jössz, ___ itt maradsz.", "지금 오든가 아니면 여기 있든가 해.", "Vagy … vagy"], ["Korán keltem, ___ elérjem a vonatot.", "기차를 타려고 일찍 일어났어.", "azért, hogy"],
      ["Elkéstem, ___ nem kaptam helyet.", "늦어서 자리를 못 잡았어.", "úgyhogy"], ["___ esik, otthon maradunk.", "비가 오니까 집에 있자.", "Mivel"],
      ["Péter szereti a hegyeket, ___ Anna a tengert.", "페테르는 산을 좋아하는 반면 안나는 바다를 좋아해.", "míg"], ["___ kérdésed van, hívj fel!", "질문이 있으면 전화해.", "Amennyiben"],
      ["___ megérkezem, felhívlak.", "도착하자마자 전화할게.", "Mihelyt"], ["___ hazaértem, már mindenki aludt.", "내가 집에 도착했을 때는 이미 다들 자고 있었어.", "Mire"],
      ["___ te főzöl, én megterítek.", "네가 요리하는 동안 나는 상 차릴게.", "Amíg"], ["___ elmész, zárd be az ajtót!", "나가기 전에 문 잠가!", "Mielőtt"],
      ["___ megvacsoráztunk, sétálni mentünk.", "저녁을 먹은 후에 산책하러 갔어.", "Miután"], ["___ mondtam, holnap nem érek rá.", "말했듯이 내일은 시간이 없어.", "Ahogy"],
      ["___ fáradt vagy, pihenj!", "피곤하면 쉬어.", "Ha"], ["Nem tudom, ___ eljön-e.", "그가 올지 모르겠어.", "hogy"],
      ["Siess, ___ lekésed a buszt!", "서둘러, 안 그러면 버스 놓쳐!", "különben"], ["Drága volt, ___ nagyon jó.", "비쌌지만 아주 좋았어.", "viszont"],
      ["Nem Budapesten, ___ Debrecenben lakik.", "그는 부다페스트가 아니라 데브레첸에 살아.", "hanem"], ["Jó a film, ___ kiváló!", "영화 좋아, 아니 훌륭해!", "sőt"],
      ["Esett, ___ fújt a szél is.", "비가 왔고 게다가 바람도 불었어.", "ráadásul"], ["___ sok a munka, nem panaszkodom.", "일이 많긴 하지만 불평 안 해.", "Habár"],
      ["___ ő a legfiatalabb, ő a legokosabb.", "그는 가장 어리지만 가장 똑똑해.", "Noha"], ["Attól függetlenül, ___ mit mondasz, elmegyek.", "네가 뭐라고 하든 난 갈 거야.", "hogy"],
      ["Még dolgozott, ___ már késő volt.", "늦었는데도 그는 아직 일하고 있었다.", "pedig"], ["Úgy beszél magyarul, ___ itt született volna.", "그는 여기서 태어난 것처럼 헝가리어를 해.", "mintha"],
      ["Inkább gyalog megyek, ___ buszra várjak.", "버스를 기다리느니 걸어갈래.", "mint hogy"], ["Megcsinálom, ___ egész éjjel kell dolgoznom.", "밤새 일해야 하더라도 해낼 거야.", "még ha"],
      ["___ nem szólsz, nem tudhatom.", "네가 말하지 않으면 난 알 수 없어.", "Ha"], ["___ egyszer is, de el akarok menni Japánba.", "한 번이라도 좋으니 일본에 가 보고 싶어.", "Ha csak"],
      ["Bevásároltam, ___ nem kell boltba menned.", "장 봐 왔으니까 너는 가게 안 가도 돼.", "úgyhogy"], ["Nem mentem el, ___ beteg voltam.", "아파서 안 갔어.", "mert"],
      ["Anna sokat olvas, ___ a bátyja inkább filmeket néz.", "안나는 책을 많이 읽는 반면 오빠는 주로 영화를 봐.", "míg"], ["___ elkezdtük, be is fejezzük.", "시작했으니 끝도 내자.", "Ha már"],
    ];
    // 뜻이 같은 말이 틀린 보기로 나오면 다른 말로 바꿔요
    const SYN = [["bár", "habár", "noha", "még ha"], ["mégis", "viszont", "de", "pedig", "és"], ["mivel", "mert", "ha már", "miután", "mihelyt", "ha", "amennyiben", "ahogy", "amíg", "mire"], ["feltéve, hogy", "ha", "amennyiben", "ha csak", "mert", "mivel"], ["úgyhogy", "ezért", "és"], ["ráadásul", "és", "sőt", "viszont"], ["azért, hogy", "hogy"], ["míg", "és", "viszont", "de", "pedig", "amíg"]];
    const noSyn = (w, r) => {
      const R = r.toLowerCase(), bad = new Set(SYN.filter((g) => g.includes(R)).flat());
      const spare = ["különben", "mint hogy", "anélkül, hogy", "hanem"].filter((x) => x !== R && !w.some((y) => y.toLowerCase() === x));
      return w.map((x) => (bad.has(x.toLowerCase()) ? spare.shift() || x : x));
    };
    const POOL = uniq(L.map((x) => x[2]).concat(["mert", "és", "de"]));
    L.forEach(([q, ko, r]) => {
      const qq = /…/.test(r) ? q.replace("___", "___").replace(/___(.*?)___/, "___$1…") : q;
      const w = /…/.test(r) ? others(POOL.filter((x) => /…/.test(x)), r, 3) : noSyn(others(POOL.filter((x) => !/…/.test(x)), r, 3), r);
      items.push(choice(/…/.test(r) ? q.replace(/___(.*?), ___/, "___$1, …") : q, ko, r, w, `뜻에 맞는 접속 표현: <b>${r}</b>`));
      if (!/…/.test(r)) items.push(write(q, ko, r, `<b>${r}</b>`));
    });
    [["Bár fáradt vagyok, ___ elmegyek.", "피곤하지만 그래도 갈게.", "mégis", "bár … mégis (짝)"], ["Úgy tesz, mintha nem ___ meg.", "그는 못 들은 척해.", "hallotta volna", "mintha + <b>조건법(과거)</b>"],
     ["Úgy néz rám, mintha ___ valamit.", "그는 내가 뭘 잘못한 것처럼 날 쳐다봐.", "elrontottam volna", "mintha + <b>조건법 과거</b>"], ["Elment anélkül, hogy ___.", "그는 계산도 안 하고 가 버렸어.", "fizetett volna", "anélkül, hogy + <b>조건법</b>"],
     ["Ahelyett, hogy ___, csak panaszkodik.", "그는 일하는 대신 불평만 해.", "dolgozna", "ahelyett, hogy + <b>조건법</b>"], ["Minél korábban indulunk, annál ___ érünk oda.", "일찍 출발할수록 더 빨리 도착해.", "hamarabb", "minél … annál + <b>비교급</b>"],
     ["Minél többet eszel, annál ___ leszel.", "많이 먹을수록 살이 쪄.", "kövérebb", "minél … annál + <b>비교급</b>"], ["Nemcsak okos, ___ kedves is.", "그는 똑똑할 뿐 아니라 친절하기도 해.", "hanem", "nemcsak … hanem … is"]].forEach(([q, ko, r, e]) => {
      const w = { "mégis": ["pedig", "hanem", "mert"], "hallotta volna": ["hallotta", "hallja", "hallaná"], "elrontottam volna": ["elrontottam", "elrontom", "elrontanám"], "fizetett volna": ["fizetett", "fizet", "fizessen"], "dolgozna": ["dolgozik", "dolgozott", "dolgozzon"], "hamarabb": ["hamar", "legkorábban", "korán"], "kövérebb": ["kövér", "legkövérebb", "kövéren"], "hanem": ["de", "mégis", "pedig"] }[r];
      items.push(choice(q, ko, r, w, e));
      items.push(write(q, ko, r, e));
    });
    add("hu-kotoszok", take(items, 120));
  }

  /* ===== 반복·순간 동사 (-gat/-get, -an/-en) ===== */
  {
    const items = [];
    const V = [["olvasgat", 1, "olvas", "esténként a teraszon", "저녁마다 테라스에서 이것저것 읽곤 해"], ["nézeget", 0, "néz", "régi fényképeket", "옛날 사진들을 이리저리 들여다봐"],
      ["írogat", 1, "ír", "verseket", "시를 끄적거려"], ["iszogat", 1, "iszik", "egy kis bort", "와인을 홀짝홀짝 마셔"], ["sétálgat", 1, "sétál", "a parkban", "공원을 슬슬 산책해"], ["kérdezget", 0, "kérdez", "mindenfélét", "이것저것 자꾸 물어봐"]];
    V.forEach(([c, b, base, rest, ko], i) => {
      const f = b ? [c + "ok", c + "sz", c, c + "unk", c + "tok", c + "nak"] : [c + "ek", c + "sz", c, c + "ünk", c + "tek", c + "nek"];
      for (let k = 0; k < 6; k++) items.push(choice(`${cap(PRO[k])} ${rest} ___.`, `${WHO_SUBJ[k]} ${ko}.`, f[k], nb([G.present(base, undefined, /s$|z$/.test(base.replace(/ik$/, "")) ? "S" : "")[k], f[(k + 1) % 6], f[(k + 3) % 6]], f[k]), `가볍게·여러 번 → <b>-gat/-get</b>: ${base} → ${c}`));
      const k = (i * 5 + 1) % 6;
      items.push(write(`${cap(PRO[k])} ${rest} ___. (${base} → -gat/-get)`, `${WHO_SUBJ[k]} ${ko}.`, f[k], `<b>${f[k]}</b>`));
    });
    [
      ["olvas", "olvasgat", "Nyáron a strandon ___ (3인칭).", "그는 여름에 해변에서 이것저것 읽곤 해."], ["néz", "nézeget", "A kirakatokat ___.", "그는 쇼윈도를 이리저리 구경해."], ["ír", "írogat", "Néha ___ a naplójába.", "그는 가끔 일기장에 끄적거려."],
      ["iszik", "iszogat", "A barátaival ___ a kocsmában.", "그는 친구들과 술집에서 한잔씩 해."], ["sétál", "sétálgat", "Vasárnap a Duna-parton ___.", "그는 일요일에 다뉴브 강변을 거닐어."], ["kérdez", "kérdezget", "A gyerek folyton ___.", "아이가 계속 이것저것 물어봐."],
      ["beszél", "beszélget", "A barátnőjével ___ telefonon.", "그녀는 친구와 전화로 수다를 떨어."], ["dolgozik", "dolgozgat", "Nyugdíjasként még ___ a kertben.", "그는 은퇴 후에도 정원에서 소일 삼아 일해."], ["főz", "főzöget", "Hétvégén szívesen ___.", "그는 주말에 즐겨 이것저것 요리해."],
      ["énekel", "énekelget", "Főzés közben ___.", "그는 요리하면서 흥얼흥얼 노래해."], ["eszik", "eszeget", "Tévénézés közben ___.", "그는 TV를 보면서 이것저것 집어 먹어."], ["olvas", "olvasgat", "Az ágyban ___ elalvás előtt.", "그는 자기 전에 침대에서 책을 뒤적여."],
      ["ugrik", "ugrál", "A gyerekek az ágyon ___.", "아이들이 침대 위에서 방방 뛰어."], ["dob", "dobál", "Ne ___ a köveket!", "돌 던지지 마! (여러 번)"], ["rúg", "rugdos", "A ló ___.", "말이 자꾸 발길질을 해."],
      ["vág", "vagdos", "A fiú ___ a papírt.", "남자애가 종이를 이리저리 잘라."], ["harap", "harapdál", "Ne ___ a körmödet!", "손톱 물어뜯지 마!"], ["lő", "lövöldöz", "A filmben folyton ___.", "그 영화에서는 계속 총을 쏴대."],
      ["kiabál", "kiált", "Hirtelen ___ egyet.", "그는 갑자기 한 번 소리친다."], ["köhög", "köhint", "Halkan ___.", "그는 살짝 기침을 한 번 했다."], ["kopog", "koppant", "Valami ___ az ablakon.", "뭔가 창문에 톡 부딪혔어."],
      ["villog", "villan", "Az égen ___ egy fény.", "하늘에서 빛이 번쩍했어."], ["csilingel", "csilingel", "A kis harang ___.", "작은 종이 딸랑딸랑 울려."], ["nevet", "nevetgél", "A lányok a sarokban ___.", "여자애들이 구석에서 킥킥 웃고 있어."],
      ["mosolyog", "mosolyog", "A baba rám ___.", "아기가 나를 보고 방긋 웃어."],
      ["takarít", "takarítgat", "Szombaton egész nap ___.", "그는 토요일 내내 이것저것 치워."], ["játszik", "játszadozik", "A cica a labdával ___.", "고양이가 공을 가지고 놀아."],
      ["fut", "futkos", "A gyerekek az udvaron ___.", "아이들이 마당에서 이리저리 뛰어다녀."], ["szúr", "szurkál", "A tűvel ___ a ruhát.", "그는 바늘로 옷을 콕콕 찔러."],
      ["ül", "üldögél", "A nagypapa a padon ___.", "할아버지가 벤치에 앉아 계셔."], ["álmodik", "álmodozik", "Egész nap csak ___.", "그는 하루 종일 공상만 해."],
      ["kacsint", "kacsint", "", ""], ["sóhajt", "sóhajtozik", "Egész este ___.", "그는 저녁 내내 한숨을 쉬어."],
    ].forEach(([base, r, q, ko], i) => {
      if (base === r) return;
      const freq = /gat$|get$|gál$|gél$|dos$|dál$|döz$|ál$/.test(r);
      items.push(choice(q.replace(/ \(3인칭\)/, ""), ko, r, nb([base.replace(/ik$/, "") === base ? base : base, base + (freq ? "ott" : "gat"), r.replace(/gat$/, "get").replace(/get$/, "gat")], r), freq ? `가볍게·반복해서 → <b>${r}</b> (← ${base})` : `한 번·순간적으로 → <b>${r}</b> (← ${base})`));
      items.push(write(q.replace(/ \(3인칭\)/, "").replace("___", `___ (${base})`), ko, r, `<b>${r}</b>`));
    });
    add("hu-gyakorito", take(items, 120));
  }

  /* ===== 앞 문장을 가리키는 az (Arra gondoltam, hogy …) ===== */
  {
    const items = [];
    const L = [
      ["gondol", "-ra", "___ gondoltam, hogy elmegyünk moziba.", "영화 보러 가면 어떨까 생각했어.", "Arra"], ["beszél", "-ról", "___ beszéltünk, hogy hova utazzunk.", "어디로 여행 갈지 이야기했어.", "Arról"],
      ["örül", "-nak", "___ örülök, hogy itt vagy.", "네가 여기 있어서 기뻐.", "Annak"], ["fél", "-tól", "___ félek, hogy elkések.", "늦을까 봐 걱정이야.", "Attól"],
      ["emlékszik", "-ra", "Nem emlékszem ___, hogy ezt mondtam volna.", "내가 그런 말을 한 기억이 없어.", "arra"], ["büszke", "-ra", "Büszke vagyok ___, hogy megcsináltad.", "네가 해낸 게 자랑스러워.", "arra"],
      ["számít", "-ra", "Nem számítottam ___, hogy ilyen drága lesz.", "이렇게 비쌀 줄은 예상 못 했어.", "arra"], ["függ", "-tól", "___ függ, hogy lesz-e időm.", "시간이 있을지에 달렸어.", "Attól"],
      ["kíváncsi", "-ra", "Kíváncsi vagyok ___, mit mond.", "그가 뭐라고 할지 궁금해.", "arra"], ["meggyőződik", "-ról", "Meggyőződtem ___, hogy igazad van.", "네 말이 맞다는 걸 확인했어.", "arról"],
      ["hozzászokik", "-hoz", "Hozzászoktam ___, hogy korán kelek.", "일찍 일어나는 데 익숙해졌어.", "ahhoz"], ["ragaszkodik", "-hoz", "Ragaszkodom ___, hogy én fizessek.", "내가 내겠다고 고집할게.", "ahhoz"],
      ["biztos", "-ban", "Biztos vagyok ___, hogy eljön.", "그가 올 거라고 확신해.", "abban"], ["hisz", "-ben", "Hiszek ___, hogy minden rendben lesz.", "다 잘될 거라고 믿어.", "abban"],
      ["bízik", "-ban", "Bízom ___, hogy sikerül.", "잘될 거라고 믿어.", "abban"], ["kételkedik", "-ban", "Kételkedem ___, hogy igazat mond.", "그가 사실을 말하는지 의심스러워.", "abban"],
      ["segít", "-ban", "Segítesz ___, hogy megtaláljam?", "그걸 찾는 거 도와줄래?", "abban"], ["elégedett", "-val", "Elégedett vagyok ___, ahogy dolgozol.", "네가 일하는 방식에 만족해.", "azzal"],
      ["foglalkozik", "-val", "___ foglalkozom, hogy angolt tanítok.", "나는 영어 가르치는 일을 해.", "Azzal"], ["kezd", "-val", "___ kezdte, hogy bemutatkozott.", "그는 자기소개로 시작했다.", "Azzal"],
      ["felelős", "-ért", "Te vagy felelős ___, hogy minden kész legyen.", "모든 게 준비되도록 하는 건 네 책임이야.", "azért"], ["hálás", "-ért", "Hálás vagyok ___, hogy segítettél.", "도와줘서 고마워.", "azért"],
      ["aggódik", "-ért/miatt", "Aggódom ___, hogy nem ér haza időben.", "그가 제때 집에 못 올까 봐 걱정돼.", "amiatt"], ["panaszkodik", "-ra", "___ panaszkodik, hogy sok a munka.", "그는 일이 많다고 불평해.", "Arra"],
      ["tiltakozik", "ellen", "Tiltakoztak ___, hogy bezárják az iskolát.", "그들은 학교 폐쇄에 항의했다.", "az ellen"], ["ügyel", "-ra", "Ügyelj ___, hogy ne késs el!", "늦지 않도록 조심해!", "arra"],
      ["múlik", "-on", "___ múlik, hogy elfogadják-e.", "받아들여질지가 거기 달렸어.", "Azon"], ["gondolkodik", "-n", "___ gondolkodom, hogy elköltözöm.", "이사 갈까 고민 중이야.", "Azon"],
      ["csodálkozik", "-n", "___ csodálkozom, hogy még nem jött.", "그가 아직 안 온 게 이상해.", "Azon"], ["nevet", "-n", "___ nevettünk, hogy elesett.", "그가 넘어진 걸 보고 웃었어.", "Azon"],
      ["meglepődik", "-n", "Meglepődtem ___, hogy ilyen jól beszél magyarul.", "그가 헝가리어를 이렇게 잘해서 놀랐어.", "azon"], ["dühös", "-ra", "Dühös vagyok ___, hogy hazudott.", "그가 거짓말해서 화나.", "arra"],
      ["mond", "-t", "___ mondta, hogy holnap jön.", "그는 내일 온다고 했어.", "Azt"], ["tud", "-t", "Nem tudtam ___, hogy beteg vagy.", "네가 아픈 줄 몰랐어.", "azt"],
      ["akar", "-t", "___ akarom, hogy boldog legyél.", "네가 행복하기를 바라.", "Azt"], ["javasol", "-t", "___ javaslom, hogy pihenj.", "쉬는 게 좋겠어.", "Azt"],
      ["vágyik", "-ra", "___ vágyom, hogy világot lássak.", "세상을 보고 싶어.", "Arra"], ["szégyelli", "-t", "Szégyellem ___, hogy elfelejtettem.", "잊어버려서 부끄러워.", "azt"],
      ["kérdez", "-t", "___ kérdezte, hogy ráérek-e.", "그는 내가 시간 되는지 물었어.", "Azt"], ["tart", "-tól", "___ tartok, hogy esni fog.", "비가 올까 봐 걱정이야.", "Attól"],
    ];
    const POOL = ["arra", "arról", "annak", "attól", "abban", "azzal", "azért", "ahhoz", "azon", "azt", "amiatt", "az ellen"];
    L.forEach(([v, c, q, ko, r]) => {
      const low = r.toLowerCase(), w = others(POOL, low, 3).map((x) => (r[0] === r[0].toUpperCase() ? cap(x) : x));
      items.push(choice(q, ko, r, w, `${v}는 <b>${c}</b>와 함께 써요 → hogy 절을 가리키는 <b>${r}</b>`));
      items.push(write(q, ko, r, `${v} + ${c} → <b>${r}</b>`));
    });
    [["Gondolok ___. (a nyaralás)", "휴가 생각을 하고 있어.", "a nyaralásra", ["a nyaralásról", "a nyaralásnak", "a nyaralást"]], ["Félek ___. (a kutya)", "그 개가 무서워.", "a kutyától", ["a kutyának", "a kutyára", "a kutyát"]],
     ["Örülök ___. (az ajándék)", "선물 받아서 기뻐.", "az ajándéknak", ["az ajándékra", "az ajándéktól", "az ajándékot"]], ["Beszéltünk ___. (a film)", "그 영화에 대해 얘기했어.", "a filmről", ["a filmre", "a filmnek", "a filmet"]],
     ["Emlékszel ___? (a nyár)", "그 여름 기억나?", "a nyárra", ["a nyárról", "a nyárnak", "a nyarat"]], ["Bízom ___. (te)", "널 믿어.", "benned", ["rád", "neked", "téged"]],
     ["Vigyázz ___! (a gyerekek)", "아이들 잘 봐!", "a gyerekekre", ["a gyerekeknek", "a gyerekektől", "a gyerekeket"]], ["Hozzászoktam ___. (a hideg)", "추위에 익숙해졌어.", "a hideghez", ["a hidegre", "a hidegnek", "a hideget"]],
     ["Foglalkozom ___. (a probléma)", "그 문제를 다루고 있어.", "a problémával", ["a problémára", "a problémának", "a problémát"]], ["Függ ___. (az időjárás)", "날씨에 달렸어.", "az időjárástól", ["az időjárásra", "az időjárásnak", "az időjárást"]],
     ["Kíváncsi vagyok ___. (a válasz)", "답이 궁금해.", "a válaszra", ["a válaszról", "a válasznak", "a választ"]], ["Gondolkodom ___. (a kérdés)", "그 질문에 대해 생각 중이야.", "a kérdésen", ["a kérdésre", "a kérdésnek", "a kérdést"]],
     ["Hiszek ___. (Isten)", "신을 믿어.", "Istenben", ["Istenre", "Istennek", "Istent"]], ["Büszke vagyok ___. (a fiam)", "아들이 자랑스러워.", "a fiamra", ["a fiamról", "a fiamnak", "a fiamat"]],
     ["Elégedett vagy ___? (az eredmény)", "결과에 만족해?", "az eredménnyel", ["az eredményre", "az eredménynek", "az eredményt"]], ["Csodálkozom ___. (a viselkedése)", "그의 행동이 놀라워.", "a viselkedésén", ["a viselkedésére", "a viselkedésének", "a viselkedését"]],
     ["Tiltakozom ___. (a döntés)", "그 결정에 항의해.", "a döntés ellen", ["a döntésre", "a döntésnek", "a döntést"]], ["Számíthatok ___? (te)", "너를 믿어도 될까?", "rád", ["benned", "neked", "téged"]],
     ["Vágyom ___. (egy kis nyugalom)", "약간의 평온이 그리워.", "egy kis nyugalomra", ["egy kis nyugalomról", "egy kis nyugalomnak", "egy kis nyugalmat"]], ["Aggódom ___. (a nagymamám)", "할머니가 걱정돼.", "a nagymamámért", ["a nagymamámra", "a nagymamámnak", "a nagymamámat"]]].forEach(([q, ko, r, w]) => {
      items.push(choice(q, ko, r, w, `동사마다 정해진 격: <b>${r}</b>`));
    });
    add("hu-utalo", take(items, 130));
  }

  /* ===== 명사화 (a lakás felújítása, az érkezésem után) ===== */
  {
    const items = [];
    const N = [["indulás", 1, "출발하기", "출발한"], ["érkezés", 0, "도착하기", "도착한"], ["költözés", 0, "이사하기", "이사한"], ["utazás", 1, "여행 가기", "여행 간"], ["születés", 0, "태어나기", "태어난"],
      ["hazaérkezés", 0, "집에 도착하기", "집에 도착한"], ["tanulás", 1, "공부하기", "공부한"], ["edzés", 0, "운동하기", "운동한"], ["vacsorázás", 1, "저녁 먹기", "저녁 먹은"], ["házasodás", 1, "결혼하기", "결혼한"], ["vizsgázás", 1, "시험 보기", "시험 본"]];
    N.forEach(([n, b, kb, ka], i) => {
      const f = b ? [n + "om", n + "od", n + "a", n + "unk", n + "otok", n + "uk"] : [n + "em", n + "ed", n + "e", n + "ünk", n + "etek", n + "ük"];
      for (let k = 0; k < 6; k++) {
        const before = (i + k) % 2 === 0;
        items.push(choice(before ? `${cap(art(n))} ___ előtt még beszélnünk kell.` : `${cap(art(n))} ___ után minden megváltozott.`, before ? `${WHO_GA[k]} ${kb} 전에 이야기를 좀 해야 해.` : `${WHO_GA[k]} ${ka} 후에 모든 게 달라졌어.`, f[k], nb([n, f[(k + 1) % 6], f[(k + 2) % 6]], f[k]), `동사 대신 <b>-ás/-és 명사 + 소유 어미</b> (누가 했는지): <b>${f[k]}</b>`));
      }
      const k = (i * 5) % 6;
      items.push(write(`${cap(art(n))} ___ óta sokat változtam. (${n}, ${PRO[k]})`, `${WHO_GA[k]} ${ka} 이후로 나는 많이 변했어.`, f[k], `<b>${f[k]}</b>`));
    });
    [["A lakás ___ két hónapig tartott.", "집 리모델링은 두 달 걸렸어.", "felújítása", "felújít"], ["A vonat ___ tíz percet késik.", "기차 출발이 10분 늦어져.", "indulása", "indul"],
     ["A szabályok ___ kötelező.", "규칙 준수는 의무야.", "betartása", "betart"], ["A probléma ___ nem egyszerű.", "그 문제를 해결하는 건 간단하지 않아.", "megoldása", "megold"],
     ["A könyv ___ két évig tartott.", "그 책을 쓰는 데 2년 걸렸어.", "megírása", "megír"], ["A gyerekek ___ sok időt igényel.", "아이 키우는 데 시간이 많이 들어.", "nevelése", "nevel"],
     ["A hír ___ után mindenki hallgatott.", "그 소식이 발표된 후 모두 말이 없었어.", "bejelentése", "bejelent"], ["A szerződés ___ előtt olvasd el!", "계약서에 서명하기 전에 읽어 봐!", "aláírása", "aláír"],
     ["A ház ___ sok pénzbe került.", "집 짓는 데 돈이 많이 들었어.", "építése", "épít"], ["Egy nyelv ___ türelmet igényel.", "언어를 배우는 데는 인내가 필요해.", "megtanulása", "megtanul"],
     ["A film ___ közben elaludtam.", "영화 보는 도중에 잠들었어.", "nézése", "néz"], ["Az autó ___ drága volt.", "차 수리비가 비쌌어.", "javítása", "javít"],
     ["A levél ___ után megnyugodtam.", "편지가 도착한 후 마음이 놓였어.", "megérkezése", "megérkezik"], ["A csomag ___ ingyenes.", "소포 배송은 무료야.", "kiszállítása", "kiszállít"],
     ["A jegyek ___ online történik.", "표 예매는 온라인으로 해.", "foglalása", "foglal"], ["Az étel ___ egy órát vesz igénybe.", "음식 준비에 한 시간이 걸려.", "elkészítése", "elkészít"]].forEach(([q, ko, r, v]) => {
      const base = r.replace(/(a|e)$/, "");
      items.push(choice(q, ko, r, [base, r + "t", v], `'(무엇)을 ~하기' → 대상 + <b>-ás/-és + 소유 어미</b>: ${r}`));
      items.push(write(q.replace("___", `___ (${v})`), ko, r, `<b>${r}</b>`));
    });
    add("hu-nominal", take(items, 120));
  }
})();
