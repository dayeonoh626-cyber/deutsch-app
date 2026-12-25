/* 덴마크어 문법 문제 은행 — grammar*.js 의 bank 항목 + 표로 만드는 추가 문제 */
(function () {
  const { add, choice, write, take, uniq } = window.GG;
  const extra = {};
  const put = (id, ...q) => (extra[id] = extra[id] || []).push(...q);
  const oth = (a, k) => uniq(a.filter((x) => x !== a[k]));

  /* 명사: 하나 | 그 | 여럿 | 그 ~들 | 뜻 (앞에 * = et) */
  const N = `bog bogen bøger bøgerne 책;kat katten katte kattene 고양이;stol stolen stole stolene 의자;lampe lampen lamper lamperne 램프;skole skolen skoler skolerne 학교;taske tasken tasker taskerne 가방;dag dagen dage dagene 날;ven vennen venner vennerne 친구;gade gaden gader gaderne 거리;fest festen fester festerne 파티;kop koppen kopper kopperne 컵;by byen byer byerne 도시;nat natten nætter nætterne 밤;fugl fuglen fugle fuglene 새;hund hunden hunde hundene 개;cykel cyklen cykler cyklerne 자전거;*bord bordet borde bordene 식탁;*brev brevet breve brevene 편지;*ord ordet ord ordene 단어;*dyr dyret dyr dyrene 동물;*billede billedet billeder billederne 사진;*køkken køkkenet køkkener køkkenerne 부엌;*træ træet træer træerne 나무;*glas glasset glas glassene 유리잔;*æg ægget æg æggene 달걀;*sprog sproget sprog sprogene 언어`.split(";").map((r) => { const e = r[0] === "*", f = r.replace("*", "").split(" "); return { g: e ? "et" : "en", f: f.slice(0, 4), ko: f[4] }; });
  N.forEach(({ g, f, ko }, i) => {
    put("da-enet", choice(`___ ${f[0]}`, `${ko} 하나`, g, [g === "en" ? "et" : "en", "den", "de"], `<b>${g}</b> ${f[0]}`));
    put("da-definite", i % 2 ? write(`${g} ${f[0]} → ___`, `그 ${ko}`, f[1], `<b>${f[1]}</b>`) : choice(`${g} ${f[0]} → 그 ${ko}`, `그 ${ko}`, f[1], oth(f, 1), `<b>${f[1]}</b>`));
    put("da-plural", write(`${g} ${f[0]} → to ___`, `${ko} 둘`, f[2], `to <b>${f[2]}</b>`), choice(`${f[2]} → 그 ${ko}들`, `그 ${ko}들`, f[3], oth(f, 3), `<b>${f[3]}</b>`));
  });

  /* 동사: 원형 현재 뜻 */
  "drikke drikker 마시다;skrive skriver 쓰다;løbe løber 달리다;give giver 주다;finde finder 찾다;vente venter 기다리다;betale betaler 돈을 내다;rejse rejser 여행하다;svømme svømmer 수영하다;gøre gør 하다;være er ~이다;have har 가지다;vide ved 알다;få får 받다;stå står 서 있다;synge synger 노래하다".split(";").forEach((r) => {
    const [a, b, ...k] = r.split(" "), ko = k.join(" ");
    put("da-present", write(`${a} → jeg ___`, ko, b, `jeg <b>${b}</b>`), choice(`${a} → vi ___`, ko, b, uniq([a, a + "s", a + "t"]), `주어와 상관없이 <b>${b}</b>`));
  });

  /* 형용사: en et 여럿 뜻 */
  "stor stort store 큰;rød rødt røde 빨간;gul gult gule 노란;grøn grønt grønne 초록;ny nyt nye 새로운;gammel gammelt gamle 오래된;lang langt lange 긴;kort kort korte 짧은;dyr dyrt dyre 비싼;billig billigt billige 싼;smuk smukt smukke 아름다운;hvid hvidt hvide 흰;sort sort sorte 검은;grim grimt grimme 못생긴".split(";").forEach((r) => {
    const [a, b, c, ko] = r.split(" ");
    if (a !== b) put("da-adj", choice(`en ___ bil`, `${ko} 차`, a, [b, c], `en → <b>${a}</b>`), write(`et ___ hus (${a})`, `${ko} 집`, b, `et → <b>${b}</b>`));
    put("da-adj", choice(`to ___ biler`, `${ko} 차 두 대`, c, uniq([a, b, a + "er"]), `여럿 → <b>${c}</b>`));
  });

  window.GRAMMAR.filter((l) => l.bank).forEach((l) => {
    const own = l.bank.map((x) => (x.t === "w" ? write(x.q, x.ko, x.a, x.e) : choice(x.q, x.ko, x.o[x.a], x.o.filter((o, i) => i !== x.a), x.e)));
    add(l.id, take(own.concat(extra[l.id] || []), 80));
    delete l.bank;
  });
})();
