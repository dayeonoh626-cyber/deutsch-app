/* 스웨덴어 문법 문제 은행 — grammar*.js 의 bank 항목 + 표로 만드는 A1 추가 문제 */
(function () {
  const { add, choice, write, take, uniq } = window.GG;
  const extra = {};
  const put = (id, ...q) => (extra[id] = extra[id] || []).push(...q);
  const oth = (a, k) => uniq(a.filter((x) => x !== a[k]));

  /* 명사: 하나 | 그 | 여럿 | 그 ~들 | 뜻 (앞에 * = ett) */
  const N = `bok boken böcker böckerna 책;katt katten katter katterna 고양이;stol stolen stolar stolarna 의자;lampa lampan lampor lamporna 램프;skola skolan skolor skolorna 학교;väska väskan väskor väskorna 가방;dag dagen dagar dagarna 날;vän vännen vänner vännerna 친구;gata gatan gator gatorna 거리;fest festen fester festerna 파티;tröja tröjan tröjor tröjorna 스웨터;kopp koppen koppar kopparna 잔;stad staden städer städerna 도시;natt natten nätter nätterna 밤;fågel fågeln fåglar fåglarna 새;*bord bordet bord borden 식탁;*brev brevet brev breven 편지;*ord ordet ord orden 단어;*djur djuret djur djuren 동물;*foto fotot foton fotona 사진;*kök köket kök köken 부엌;*träd trädet träd träden 나무;*glas glaset glas glasen 유리잔;*ägg ägget ägg äggen 달걀;*språk språket språk språken 언어`.split(";").map((r) => { const e = r[0] === "*", f = r.replace("*", "").split(" "); return { g: e ? "ett" : "en", f: f.slice(0, 4), ko: f[4] }; });
  const Jo = (ko) => ((ko.charCodeAt(ko.length - 1) - 44032) % 28 ? "은" : "는");
  N.forEach(({ g, f, ko }, i) => {
    put("sv-enett", choice(`___ ${f[0]}`, `${ko} 하나`, g, [g === "en" ? "ett" : "en", "den", "de"], `<b>${g}</b> ${f[0]}`));
    put("sv-definite", i % 2 ? write(`${g} ${f[0]} → ___`, `그 ${ko}`, f[1], `<b>${f[1]}</b>`) : choice(`‘그 ${ko}’${Jo(ko)}?`, `${g} ${f[0]}`, f[1], uniq([f[0], f[2], f[3]].filter((x) => x !== f[1])), `<b>${f[1]}</b>`));
    put("sv-plural", i % 2 ? choice(`tre ___`, `${ko} (셋)`, f[2], uniq([f[1], f[3], f[0]].filter((x) => x !== f[2])), `${f[0]} → <b>${f[2]}</b>`) : write(`‘그 ${ko}들’: ___`, `${f[2]}`, f[3], `<b>${f[3]}</b>`));
  });

  /* 동사: 원형 현재 | 나머지 | 뜻 */
  const V = [["prata pratar", "med mamma", "엄마와 이야기해요"], ["titta tittar", "på tv", "TV를 봐요"], ["leka leker", "i parken", "공원에서 놀아요"], ["köpa köper", "blommor", "꽃을 사요"], ["dricka dricker", "te", "차를 마셔요"], ["äta äter", "glass", "아이스크림을 먹어요"], ["städa städar", "köket", "부엌을 청소해요"], ["ringa ringer", "mormor", "외할머니께 전화해요"], ["öppna öppnar", "fönstret", "창문을 열어요"], ["springa springer", "snabbt", "빨리 달려요"], ["resa reser", "till Norge", "노르웨이로 여행해요"], ["baka bakar", "bullar", "빵을 구워요"], ["sjunga sjunger", "en låt", "노래를 불러요"], ["studera studerar", "svenska", "스웨덴어를 공부해요"], ["se ser", "en älg", "무스를 봐요"]];
  const P = [["Jag", "jag", "저는"], ["Hon", "hon", "그녀는"], ["Vi", "vi", "우리는"], ["De", "de", "그들은"], ["Erik", "Erik", "에리크는"]];
  const TI = [["Idag", "오늘"], ["Ibland", "가끔"], ["Nu", "지금"], ["På lördag", "토요일에"], ["Imorgon", "내일"]];
  V.forEach(([f, t, ko], i) => {
    const [inf, pr] = f.split(" "), [S, s, sk] = P[i % 5], [S2, s2, sk2] = P[(i + 2) % 5], [T, tk] = TI[i % 5];
    put("sv-present", write(`${S} ___ ${t}. (${inf})`, `${sk} ${ko}.`, pr, `${inf} → <b>${pr}</b>`), choice(`${S2} ___ ${t}.`, `${sk2} ${ko}.`, pr, uniq([inf, inf.slice(0, -1) + (pr.endsWith("ar") ? "er" : "ar"), inf + "s"].filter((x) => x !== pr)), `누구든 <b>${pr}</b>`));
    put("sv-order", choice(`${T} ___ ${t}.`, `${tk} ${sk} ${ko}.`, `${pr} ${s}`, [`${s} ${pr}`, `${inf} ${s}`, `${s} ${inf}`], "동사가 두 번째 자리"));
    put("sv-inte", choice(`${S} vill ___ ${t}.`, `${sk} ~하고 싶어 해요 · ${inf}`, inf, uniq([pr, `att ${inf}`, `${inf}s`]), "vill + 원형"), choice(`${S2} ___ ${t}.`, `${ko} → 부정`, `${pr} inte`, [`inte ${pr}`, `${inf} inte`, `${pr} ingen`], "동사 + <b>inte</b>"));
  });

  /* 형용사: en ett 여럿 뜻 */
  "stor stort stora 큰;fin fint fina 예쁜;gammal gammalt gamla 오래된;vit vitt vita 하얀;svart svart svarta 검은;varm varmt varma 따뜻한;vacker vackert vackra 아름다운;billig billigt billiga 싼;grön grönt gröna 초록색".split(";").forEach((r, i) => {
    const [a, b, c, ko] = r.split(" "), all = [a, b, c];
    if (a !== b) put("sv-adj", choice(`en ___ bil`, `${ko} 차`, a, oth(all, 0).concat(c + "r"), `en → <b>${a}</b>`), write(`ett ___ hus (${a})`, `${ko} 집`, b, `ett → <b>${b}</b>`));
    put("sv-adj", choice(`två ___ bilar`, `${ko} 차 두 대`, c, uniq([a, b, c + "r", b + "e"].filter((x) => x !== c)).slice(0, 3), `여럿 → <b>${c}</b>`));
  });

  "ett tolv;två ett;tre två;fyra tre;fem fyra;sex fem;sju sex;åtta sju;nio åtta;tio nio;elva tio;tolv elva".split(";").forEach((r, i) => {
    const [h, p] = r.split(" "), n = i + 1, q = n === 1 ? 12 : n - 1;
    put("sv-prep", choice(`halv ${h}`, "몇 시?", `${q}시 반`, [`${n}시 반`, `${n}시`, `${q}시`], `halv ${h} = <b>${q}시 반</b>`), write(`Klockan är ___.`, `${n}시예요.`, h, `<b>${h}</b>`));
  });

  window.GRAMMAR.filter((l) => l.bank).forEach((l) => {
    const own = l.bank.map((x) => (x.t === "w" ? write(x.q, x.ko, x.a, x.e) : choice(x.q, x.ko, x.o[x.a], x.o.filter((o, i) => i !== x.a), x.e)));
    add(l.id, take(own.concat(extra[l.id] || []), 80));
    delete l.bank;
  });
})();
