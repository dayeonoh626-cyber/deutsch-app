/* 프랑스어 문법 문제 은행 — C1 */
(function () {
  const G = window.GG;
  const { add, choice, write, take, cap, josa, uniq, shuffle, P, sv, vowel, present, pp, auxOf, agree, imparfait, futur, conditionnel, subjonctif, IRR, PHR, N } = G;
  const { bat, stem, aeo, rel, KOSUBJ, STATE, pcF, ps } = G.KO;
  const curated = (items, list) => list.forEach(([q, a, w, ko, e]) => items.push(choice(q, ko, a, w, e)));
  const qsub = (p) => (p.fr === "je" ? "que je" : vowel(p.fr) ? "qu'" + p.fr : "que " + p.fr);

  /* ===== 접속법 반과거·대과거 (읽기용) ===== */
  {
    const items = [];
    const isub = (v) => { const s = ps(v)[0]; return s.endsWith("a") ? s.slice(0, -1) + "ât" : s.replace(/([iu])(n?t)$/, (m, a, b) => (a === "i" ? "î" : "û") + b); };
    G.KO.isub = isub;
    PHR.forEach(([v, c, k1, k2], i) => {
      const f = isub(v), s3 = ps(v)[0];
      items.push(choice(`Il fallait qu'il ___ ${c}.`, `그는 ${aeo(k2)}야 했다. (문어체)`, f, uniq([s3, imparfait(v)[2], subjonctif(v)[2]]).filter((x) => x !== f), `접속법 반과거 = 단순과거 il ${s3} → <b>${f}</b> (^ + t)`));
      items.push(choice(`« … bien qu'il ${f} ${c}. » — ${f} 의 동사원형은?`, `그가 ${k2.replace(/다$/, "지만")}…`, v, uniq([PHR[(i + 5) % PHR.length][0], PHR[(i + 9) % PHR.length][0], PHR[(i + 13) % PHR.length][0]]).filter((x) => x !== v), `${f} = <b>${v}</b> 의 접속법 반과거 (오늘날 말로는 qu'il ${subjonctif(v)[2]})`));
      items.push(choice(`Je voulais qu'il ___ ${c}. (고전 문어체)`, `나는 그가 ${stem(v, k1)}기를 원했다.`, f, uniq([subjonctif(v)[2], imparfait(v)[2], s3]).filter((x) => x !== f), `과거 주절 + 문어체 → <b>접속법 반과거</b> (구어: ${subjonctif(v)[2]})`));
    });
    curated(items, [
      ["Bien qu'il ___ malade, il travaillait.", "fût", ["fut", "soit été", "était"], "그는 아팠지만 일했다. (문어)", "être → <b>fût</b> (fut 는 단순과거)"],
      ["Quoiqu'elle ___ raison, personne ne l'écoutait.", "eût", ["eut", "ait eu", "avait"], "그녀가 옳았지만 아무도 듣지 않았다. (문어)", "avoir → <b>eût</b>"],
      ["J'___ aimé vous voir.", "eusse", ["eus", "aie", "eussé"], "뵙고 싶었습니다. (아주 격식)", "조건법 과거 제2형 j'<b>eusse</b> aimé = j'aurais aimé"],
      ["Il ___ fallu partir plus tôt.", "eût", ["eut", "ait", "aurait eu"], "더 일찍 떠났어야 했다. (문어)", "il <b>eût</b> fallu = il aurait fallu"],
      ["Bien qu'il ___ parti, nous l'attendions.", "fût", ["fut", "eût", "soit"], "그가 떠났는데도 우리는 그를 기다렸다. (문어)", "접속법 대과거 = <b>fût</b> + 과거분사"],
      ["Qu'il ___ ou non, la décision était prise.", "vînt", ["vint", "vienne été", "venait"], "그가 오든 말든 결정은 내려져 있었다. (문어)", "venir → <b>vînt</b>"],
      ["« Il eût été préférable… » = ?", "Il aurait été préférable", ["Il avait été préférable", "Il eut été préférable", "Il a été préférable"], "~하는 게 나았을 것이다", "eût été = 조건법 과거 aurait été"],
      ["Il était impossible qu'elle ___ la vérité.", "sût", ["sut", "sache été", "savait"], "그녀가 진실을 알 리 없었다. (문어)", "savoir → <b>sût</b>"],
      ["Je craignais qu'il ne ___ trop tard.", "fût", ["fut", "fusse", "été"], "너무 늦을까 봐 걱정했다. (문어)", "<b>fût</b> (il)"],
      ["Il fallait que nous ___.", "partissions", ["partîmes", "partions été", "partâmes"], "우리는 떠나야 했다. (문어)", "nous 접속법 반과거 → <b>partissions</b> (드물게 쓰여요)"],
    ]);
    add("fr-subj-imparfait", take(items, 110));
  }

  /* ===== 허사 ne 와 ne 단독 ===== */
  {
    const items = [];
    PHR.filter(([v]) => !STATE.has(v)).forEach(([v, c, k1, k2, k3], i) => {
      const p = [P[2], P[3], P[4], P[7], P[8], P[6]][i % 6], S = subjonctif(v)[p.k];
      const kka = k3.replace(/ 것이다$/, "까 봐");
      const neP = vowel(S) ? "n'" : "ne ";
      const LG = ["attendre", "rester", "dormir", "parler", "regarder", "jouer"].includes(v), tr = v === "rentrer" ? "" : LG ? " trop longtemps" : " trop tard", KJ = KOSUBJ[p.ko] + (v === "rentrer" ? "" : LG ? " 너무 오래" : " 너무 늦게");
      items.push(choice(`Je crains ${qsub(p)} ${neP}___ ${c}${tr}.`.replace("que il", "qu'il"), `${KJ} ${kka} 걱정이다.`, S, uniq([present(v)[p.k], futur(v)[p.k], conditionnel(v)[p.k]]).filter((x) => x !== S), "craindre que + (허사 ne) + <b>접속법</b> — ne 는 부정이 아니에요!"));
      items.push(choice(`Je crains ${qsub(p)} ___ ${S} ${c}${tr}.`, `${KJ} ${kka} 걱정이다.`, neP.trim(), uniq([`${neP.trim()} pas`, "pas", "n'en"].concat(vowel(S) ? [] : ["n'"])).filter((x) => x !== neP.trim()), "두려움 뒤 허사 <b>ne</b> (뜻은 긍정). 'ne … pas' 를 쓰면 '안 할까 봐'가 돼요"));
      items.push(choice(`Appelle-moi avant ${qsub(p)} ${neP}___ ${c}.`.replace("que il", "qu'il").replace(/^Appelle(?=.* vous )/, "Appelez"), `${KOSUBJ[p.ko]} ${stem(v, k1)}기 전에 나한테 전화해.`, S, uniq([present(v)[p.k], futur(v)[p.k], v]).filter((x) => x !== S), "avant que + (ne) + <b>접속법</b>"));
    });
    curated(items, [
      ["C'est plus difficile que je ___ pensais.", "ne le", ["le", "ne", "ne pas le"], "생각보다 더 어렵다.", "비교 + que + 허사 <b>ne</b> (le 는 앞 내용을 받음)"],
      ["Il est moins grand qu'il ___ paraît.", "ne le", ["le ne", "le", "n'en"], "그는 보기보다 작다.", "비교 뒤 허사 <b>ne</b>"],
      ["Je ne ___ que vous remercier.", "saurais", ["sais pas", "saurai", "sache"], "감사하다는 말밖에 드릴 수 없습니다.", "je ne saurais = 할 수 없다 (pas 없이, 격식)"],
      ["Je n'___ le lui dire.", "ose", ["ose pas de", "osé", "oser"], "그에게 감히 말하지 못하겠다.", "oser / pouvoir / savoir / cesser 는 <b>pas 없이</b> ne 만으로 부정 가능"],
      ["Il ne ___ de pleuvoir depuis hier.", "cesse", ["cesse pas", "cessé", "cesser"], "어제부터 비가 그치지 않는다.", "ne cesser de = 끊임없이 ~하다"],
      ["Je ne peux ___ accepter.", "—", [], "", ""],
      ["Évitez qu'il ___ se blesse.", "ne", ["ne pas", "pas", "n'en"], "그가 다치지 않도록 하세요.", "éviter que + 허사 <b>ne</b> + 접속법"],
      ["À moins qu'il ___ pleuve, nous sortirons.", "ne", ["ne pas", "pas", "n'y"], "비가 오지 않는 한 나갈 거야.", "à moins que + 허사 ne"],
      ["Si je ___ me trompe, c'est elle.", "ne", ["ne pas", "pas", "n'en"], "내가 틀리지 않았다면, 그녀야.", "si je ne me trompe = 제가 틀리지 않았다면 (pas 생략)"],
      ["Il y a longtemps que je ne l'___ vu.", "ai", ["ai pas", "avais pas", "eus"], "그를 못 본 지 오래다.", "il y a … que + ne (pas 생략 가능)"],
      ["Que ne le disiez-vous ___ !", "plus tôt", ["pas plus tôt", "pas", "rien"], "왜 진작 말하지 않았어요!", "que ne … = 왜 ~하지 않았나 (문어)"],
      ["Je ne sais ___ faire.", "que", ["pas que", "quoi pas", "qu'en"], "어떻게 해야 할지 모르겠다.", "ne savoir que faire = 뭘 해야 할지 모르다"],
    ].filter((x) => x[1] !== "—"));
    add("fr-ne-expletif", take(items, 130));
  }

  /* ===== 주어 도치 (Peut-être viendra-t-il) ===== */
  {
    const items = [];
    const inv = (form, pr) => form + (/[ae]$/.test(form) && /^(il|elle|on)$/.test(pr) ? "-t-" : "-") + pr;
    const PRS = [[P[3], "il"], [P[4], "elle"], [P[7], "ils"], [P[8], "elles"]];
    PHR.forEach(([v, c, k1, k2, k3], i) => {
      const [p, pr] = PRS[i % 4], F = futur(v)[p.k], Pr = present(v)[p.k];
      const r1 = inv(F, pr);
      items.push(choice(`Peut-être ___ ${c}.`, `어쩌면 ${p.ko} ${k3}.`, r1, uniq([`${pr} ${F}`.replace(/^/, ""), `${F}-${pr}`, `${F} ${pr}`, `${F}-t-${pr}`]).filter((x) => x !== r1 && x !== `${pr} ${F}`).slice(0, 2).concat([`${pr}-${F}`]), "문장 앞 <b>peut-être</b> → 주어 도치 (모음 뒤 il/elle 엔 -t-)"));
      const r2 = inv(Pr, pr);
      items.push(choice(`Sans doute ___ ${c}.`, `아마 ${p.ko} ${k1}.`, r2, uniq([`${Pr}-${pr}`, `${Pr}-t-${pr}`, `${pr}-${Pr}`, `${Pr} ${pr}`]).filter((x) => x !== r2), "문장 앞 <b>sans doute</b> → 도치 (구어: Il … sans doute)"));
      if (i % 2 === 0) items.push(write(`Peut-être ___ ${c}. (${v}, ${pr}, 미래)`, `어쩌면 ${p.ko} ${k3}.`, r1, `<b>${r1}</b>`));
      if (i % 3 === 0 && !/^(parler|étudier|habiter|aimer)$/.test(v)) {
        const aux = IRR[auxOf(v) === "être" ? "être" : "avoir"], ai = imparfait(auxOf(v))[p.k], part = auxOf(v) === "être" ? agree(pp(v), p) : pp(v);
        items.push(choice(`À peine ___ ${part} ${c} qu'il s'est mis à pleuvoir.`, `${p.ko.replace(/는$/, "가").replace(/은$/, "이")} ${PHR[i][5].replace(/곤 했다$|았었다$|했었다$/, (m) => (m === "했었다" ? "하" : m === "았었다" ? "" : "")).trim()}자마자 비가 오기 시작했다.`, inv(ai, pr), [`${pr} ${ai}`, `${ai} ${pr}`, inv(aux.p[p.k], pr)], "<b>à peine</b> + 도치 + que = ~하자마자"));
      }
    });
    curated(items, [
      ["« Je viendrai », ___.", "dit-il", ["il dit", "dit il", "dit-t-il"], "\"갈게\"라고 그가 말했다.", "인용 뒤 → 도치 <b>dit-il</b>"],
      ["« Pourquoi ? » ___ -elle.", "demanda", ["demande-t", "demandait-t", "a demandé"], "\"왜?\" 그녀가 물었다.", "demanda-t-elle → 빈칸 <b>demanda</b> (-t- 다음에)"],
      ["Aussi ___ partir tôt.", "faut-il", ["il faut", "faut il", "il faut-il"], "그러니 일찍 떠나야 한다.", "문장 앞 aussi(그러므로) → 도치"],
      ["Ainsi ___ fin à la guerre.", "prit", ["il prit", "prit-elle", "prend"], "그렇게 전쟁이 끝났다.", "ainsi + 명사 주어 도치 (문어): Ainsi prit fin…"],
      ["Encore ___ que tu sois d'accord.", "faut-il", ["il faut", "faut il", "il faut-il"], "그래도 네가 동의해야 하지.", "encore faut-il que = 그래도 ~해야 한다"],
      ["Où ___ tes parents ?", "habitent", ["habitent-ils", "ils habitent", "est-ce qu'habitent"], "네 부모님은 어디 사셔?", "명사 주어 단순 도치: Où habitent tes parents ?"],
      ["Ton frère ___ ?", "vient-il", ["vient-t-il", "il vient", "vient il"], "네 오빠 와?", "명사 주어 + 복합 도치: Ton frère vient-il ?"],
      ["Que ___ ?", "dit-elle", ["elle dit", "dit-t-elle", "dite-elle"], "그녀가 뭐라고 해?", "dit 는 t 로 끝남 → -t- 불필요"],
      ["Tel ___ mon avis.", "est", ["est-il", "il est", "sont"], "이것이 내 의견이다.", "tel + être + 주어 (도치)"],
      ["Rares ___ les gens qui disent la vérité.", "sont", ["sont-ils", "ils sont", "est"], "진실을 말하는 사람은 드물다.", "형용사 앞세우기 + 도치 (문어)"],
    ]);
    add("fr-inversion", take(items, 130));
  }

  /* ===== 절대분사구 (Le travail terminé, …) ===== */
  {
    const items = [];
    // [명사구, 성, 복수, 과거분사 기본형, 한국어 (~이 끝나자), 주절 fr, 주절 ko]
    const A = [
      ["Le travail", "m", 0, "terminé", "일이 끝나자", "nous sommes sortis", "우리는 나갔다"], ["La nuit", "f", 0, "tombé", "밤이 되자", "les rues se sont vidées", "거리가 텅 비었다"],
      ["Les valises", "f", 1, "fait", "짐을 다 싸고 나서", "nous avons appelé un taxi", "택시를 불렀다"], ["Le repas", "m", 0, "fini", "식사가 끝나자", "ils ont pris un café", "그들은 커피를 마셨다"],
      ["Les enfants", "m", 1, "couché", "아이들이 잠들자", "les parents ont regardé un film", "부모는 영화를 봤다"], ["La porte", "f", 0, "fermé", "문이 닫히자", "le silence est revenu", "다시 조용해졌다"],
      ["Les vacances", "f", 1, "fini", "휴가가 끝나자", "chacun est rentré chez soi", "각자 집으로 돌아갔다"], ["Le contrat", "m", 0, "signé", "계약서에 서명하자", "ils se sont serré la main", "그들은 악수했다"],
      ["La décision", "f", 0, "pris", "결정이 내려지자", "personne n'a protesté", "아무도 항의하지 않았다"], ["Les invités", "m", 1, "parti", "손님들이 떠나자", "nous avons rangé", "우리는 정리했다"],
      ["Le soleil", "m", 0, "levé", "해가 뜨자", "les oiseaux ont chanté", "새들이 노래했다"], ["La lettre", "f", 0, "écrit", "편지를 다 쓰고", "elle l'a postée", "그녀는 그것을 부쳤다"],
      ["Les courses", "f", 1, "fait", "장을 보고 나서", "elle a préparé le dîner", "그녀는 저녁을 준비했다"], ["Le film", "m", 0, "terminé", "영화가 끝나자", "les lumières se sont rallumées", "불이 다시 켜졌다"],
      ["La réunion", "f", 0, "fini", "회의가 끝나자", "tout le monde est parti", "모두 떠났다"], ["Les examens", "m", 1, "passé", "시험이 끝나자", "les étudiants ont fait la fête", "학생들은 파티를 했다"],
      ["La neige", "f", 0, "fondu", "눈이 녹자", "les fleurs sont apparues", "꽃이 피어났다"], ["Le tableau", "m", 0, "vendu", "그림이 팔리자", "l'artiste a fêté ça", "화가는 축하했다"],
      ["Les portes", "f", 1, "ouvert", "문이 열리자", "la foule est entrée", "군중이 들어갔다"], ["La pluie", "f", 0, "arrêté", "비가 그치자", "nous sommes repartis", "우리는 다시 출발했다"],
      ["Les explications", "f", 1, "donné", "설명이 끝나자", "les élèves ont commencé", "학생들이 시작했다"], ["Le gâteau", "m", 0, "cuit", "케이크가 다 구워지자", "on l'a sorti du four", "오븐에서 꺼냈다"],
      ["La maison", "f", 0, "vendu", "집이 팔리자", "ils ont déménagé", "그들은 이사했다"], ["Les billets", "m", 1, "acheté", "표를 사고 나서", "nous sommes allés dîner", "우리는 저녁 먹으러 갔다"],
      ["La fête", "f", 0, "terminé", "파티가 끝나자", "nous avons tout nettoyé", "우리는 다 치웠다"], ["Les lumières", "f", 1, "éteint", "불이 꺼지자", "le spectacle a commencé", "공연이 시작됐다"],
      ["Le dîner", "m", 0, "servi", "저녁이 차려지자", "on s'est mis à table", "식탁에 앉았다"], ["La glace", "f", 0, "brisé", "어색함이 깨지자", "on a parlé pendant des heures", "몇 시간 동안 이야기했다"],
    ];
    const IRRF = { fait: ["fait", "faite", "faits", "faites"], pris: ["pris", "prise", "pris", "prises"], "écrit": ["écrit", "écrite", "écrits", "écrites"], ouvert: ["ouvert", "ouverte", "ouverts", "ouvertes"], cuit: ["cuit", "cuite", "cuits", "cuites"], "éteint": ["éteint", "éteinte", "éteints", "éteintes"] };
    const form = (b, g, pl) => (IRRF[b] ? IRRF[b][(g === "f" ? 1 : 0) + (pl ? 2 : 0)] : b + (g === "f" ? "e" : "") + (pl ? "s" : ""));
    A.forEach(([np, g, pl, b, ko, main, mk]) => {
      const r = form(b, g, pl);
      const wr = uniq([form(b, "m", 0), form(b, "f", 0), form(b, "m", 1), form(b, "f", 1)]).filter((x) => x !== r);
      items.push(choice(`${np} ___, ${main}.`, `${ko} ${mk}.`, r, wr, `절대분사구: 과거분사는 <b>앞의 명사</b>(${np})에 일치 → ${r}`));
      items.push(choice(`Une fois ${np.charAt(0).toLowerCase() + np.slice(1)} ___, ${main}.`, `${ko} ${mk}.`, r, wr, `une fois + 명사 + 과거분사 (명사에 일치) → <b>${r}</b>`));
      items.push(write(`${np} ___ (${b}), ${main}.`, `${ko} ${mk}.`, r, `<b>${r}</b>`));
      items.push(choice(`${main.charAt(0).toUpperCase() + main.slice(1)}, ${np.charAt(0).toLowerCase() + np.slice(1)} ___.`.replace(/^(.)/, (m) => m), `${ko} ${mk}.`, r, wr, `절대분사구는 문장 뒤에도 와요 → <b>${r}</b>`));
    });
    curated(items, [
      ["___ la porte, il est sorti.", "Ayant fermé", ["La porte fermée", "Fermé", "Ayant fermée"], "문을 닫고 그는 나갔다.", "주어(il)가 직접 한 일 → <b>ayant</b> + 과거분사"],
      ["Dieu ___, il a survécu.", "merci", ["merçi", "merci à", "remercié"], "다행히도 그는 살아남았다.", "숙어 Dieu merci"],
      ["Toute réflexion ___, je refuse.", "faite", ["fait", "faites", "faire"], "곰곰이 생각해 보니, 거절할래.", "숙어 toute réflexion faite"],
      ["Tout bien ___, c'est une bonne idée.", "considéré", ["considérée", "considérer", "considérant"], "모든 걸 고려하면 좋은 생각이다.", "숙어 tout bien considéré"],
      ["Le temps ___, nous avons fait une randonnée.", "aidant", ["aidé", "aidée", "aider"], "날씨도 도와줘서 하이킹을 했다.", "현재분사 절대구: le temps aidant"],
      ["Cela ___, je comprends ta colère.", "dit", ["dite", "disant", "dire"], "그렇긴 하지만, 네 분노는 이해해.", "숙어 cela dit / ceci dit"],
    ]);
    add("fr-participe-absolu", take(items, 120));
  }

  /* ===== 격식 양보 (quel que soit · où que · quoi que) ===== */
  {
    const items = [];
    const NN = [["le prix", "m", 0, "가격이 얼마든"], ["la météo", "f", 0, "날씨가 어떻든"], ["les problèmes", "m", 1, "문제가 무엇이든"], ["les difficultés", "f", 1, "어려움이 무엇이든"], ["le résultat", "m", 0, "결과가 어떻든"], ["la raison", "f", 0, "이유가 무엇이든"], ["ta décision", "f", 0, "네 결정이 무엇이든"], ["l'heure", "f", 0, "몇 시든"], ["ton âge", "m", 0, "네 나이가 몇이든"], ["les risques", "m", 1, "위험이 어떻든"], ["la distance", "f", 0, "거리가 얼마든"], ["tes choix", "m", 1, "네 선택이 무엇이든"], ["le temps qu'il faudra", "m", 0, "시간이 얼마나 걸리든"], ["les conséquences", "f", 1, "결과가 어떻든"], ["ton opinion", "f", 0, "네 의견이 무엇이든"], ["le jour", "m", 0, "어느 날이든"], ["la saison", "f", 0, "계절이 언제든"], ["les obstacles", "m", 1, "장애물이 무엇이든"], ["le climat", "m", 0, "기후가 어떻든"], ["ses défauts", "m", 1, "그의 단점이 무엇이든"], ["la solution choisie", "f", 0, "어떤 해결책을 고르든"], ["les critiques", "f", 1, "비판이 어떻든"], ["le salaire", "m", 0, "월급이 얼마든"], ["leur réponse", "f", 0, "그들의 대답이 무엇이든"], ["les circonstances", "f", 1, "상황이 어떻든"], ["le pays", "m", 0, "어느 나라든"]];
    NN.forEach(([n, g, pl, ko]) => {
      const q = "quel" + (g === "f" ? "le" : "") + (pl ? "s" : ""), s = pl ? "soient" : "soit", r = cap(`${q} que ${s}`);
      const wr = uniq([cap(`quel que ${s}`), cap(`quelle que ${s}`), cap(`quels que ${s}`), cap(`quelles que ${s}`), cap(`${q} que ${pl ? "soit" : "soient"}`), cap(`quelque ${s}`)]).filter((x) => x !== r);
      items.push(choice(`___ ${n}, je ne changerai pas d'avis.`, `${ko} 나는 생각을 바꾸지 않을 거야.`, r, shuffle(wr).slice(0, 3), `quel que soit: quel 은 명사(${n})에 성·수 일치, soit 도 수 일치 → <b>${r.toLowerCase()}</b>`));
      items.push(write(`___ ${n}, je continuerai. (quel que soit 를 일치시켜)`, `${ko} 나는 계속할 거야.`, [r, r.toLowerCase()], `<b>${r}</b>`));
    });
    P.forEach((p) => {
      const ai = subjonctif("aller")[p.k], fa = subjonctif("faire")[p.k], so = subjonctif("être")[p.k];
      const qu = (w) => (p.fr === "je" ? (w === "où" ? "où que j'" : `${w} que je`) : vowel(p.fr) ? `${w} qu'${p.fr}` : `${w} que ${p.fr}`);
      const V = p.fr === "vous", sp = p.fr === "je" ? "" : " ";
      items.push(write(`${cap(qu("où"))}${sp}___, je penserai à ${V ? "vous" : "toi"}. (aller)`, `${KOSUBJ[p.ko]} 어디에 가든 ${V ? "너희를" : "너를"} 생각할게.`, ai, `où que + 접속법 → <b>${ai}</b>`));
      items.push(write(`${cap(qu("quoi"))} ___, ce sera bien. (faire)`, `${KOSUBJ[p.ko]} 무엇을 하든 괜찮을 거야.`, fa, `quoi que + 접속법 → <b>${fa}</b>`));
      items.push(choice(`${cap(qu("où"))}${sp}___, je penserai à ${V ? "vous" : "toi"}.`, `${KOSUBJ[p.ko]} 어디에 가든 ${V ? "너희를" : "너를"} 생각할게.`, ai, uniq([present("aller")[p.k], futur("aller")[p.k], imparfait("aller")[p.k]]).filter((x) => x !== ai), "où que + <b>접속법</b> = 어디에 ~하든"));
      items.push(choice(`${cap(qu("quoi"))} ___, ${p.fr === "je" ? "on m'aimera" : V ? "je vous aimerai" : "je t'aimerai"} toujours.`, `${KOSUBJ[p.ko]} 무엇을 하든 나는 ${V ? "너희를" : "너를"} 늘 사랑할 거야.`.replace(/^내가 무엇을 하든 나는 너를/, "내가 무엇을 하든 사람들은 나를"), fa, uniq([present("faire")[p.k], futur("faire")[p.k], conditionnel("faire")[p.k]]).filter((x) => x !== fa), "quoi que (두 단어) + 접속법 = 무엇을 ~하든 / quoique (한 단어) = bien que"));
      items.push(choice(`${cap(qu("qui"))} ___, ${p.fr === "je" ? "tu dois" : p.fr + " " + present("devoir")[p.k]} respecter les règles.`.replace(/^Qui que je ___/, "Qui que tu ___"), `${p.fr === "je" ? "네가" : KOSUBJ[p.ko]} 누구든 규칙을 지켜야 한다.`, p.fr === "je" ? subjonctif("être")[1] : so, [present("être")[p.fr === "je" ? 1 : p.k], futur("être")[p.fr === "je" ? 1 : p.k], "est"], "qui que + être 접속법 = 누구든"));
    });
    curated(items, [
      ["___ il fasse, il échoue.", "Quoi qu'", ["Quoiqu'", "Quel qu'", "Qui qu'"], "그가 무엇을 하든 실패한다.", "무엇을 ~하든 → <b>quoi que</b> (두 단어)"],
      ["___ il soit fatigué, il travaille.", "Quoiqu'", ["Quoi qu'", "Quel qu'", "Où qu'"], "그는 피곤하지만 일한다.", "= bien que → <b>quoiqu'</b> (한 단어)"],
      ["___ riches qu'ils soient, ils ne sont pas heureux.", "Si", ["Quelque", "Quel", "Tant"], "아무리 부자여도 그들은 행복하지 않다.", "si + 형용사 + que + 접속법"],
      ["___ efforts que tu fasses, tu n'y arriveras pas seul.", "Quelques", ["Quels que", "Si", "Quelque"], "아무리 노력해도 혼자서는 못 해낼 거야.", "quelque(s) + 명사 + que = 아무리 많은 ~라도 (명사에 일치)"],
      ["Tout intelligent qu'il ___, il s'est trompé.", "est", ["soit", "sera", "serait"], "그는 똑똑하긴 하지만 틀렸다.", "tout … que + <b>직설법</b>(전통) — 접속법도 허용"],
      ["Pour peu qu'il ___ beau, nous irons à la plage.", "fasse", ["fait", "fera", "ferait"], "날씨가 조금만 좋아도 해변에 갈 거야.", "pour peu que + 접속법"],
      ["Quand bien même il ___, je ne le croirais pas.", "insisterait", ["insiste", "insistât", "insistera"], "그가 고집하더라도 나는 믿지 않을 거야.", "quand bien même + <b>조건법</b>"],
      ["Il a beau dire, il ___ tort.", "a", ["ait", "aurait", "eût"], "그가 뭐라 하든 그가 틀렸다.", "avoir beau 주절은 직설법"],
      ["___ soient tes raisons, c'est non.", "Quelles que", ["Quelque", "Quels que", "Quelle que"], "네 이유가 뭐든, 안 돼.", "raisons(f.pl) → <b>quelles que</b>"],
      ["Aussi étrange que cela ___, c'est vrai.", "paraisse", ["paraît", "paraîtra", "paraissait"], "이상하게 들리겠지만 사실이다.", "aussi + 형용사 + que + 접속법"],
    ]);
    add("fr-concession-soutenue", take(items, 120));
  }

  /* ===== 격식 연결어 ===== */
  {
    const items = [];
    // [이유, 정상 결과, 반대 결과, 한국어 원인→결과, 한국어 대립, 덧붙일 이유, 한국어 덧붙임]
    const R = [
      ["Les loyers ont fortement augmenté", "de nombreuses familles quittent le centre", "la demande reste forte", "월세가 크게 올라 많은 가족이 시내를 떠난다", "월세가 크게 올랐지만 수요는 여전히 높다"],
      ["Le projet manque de financement", "il a été suspendu", "l'équipe reste optimiste", "프로젝트가 자금이 부족해 중단되었다", "프로젝트는 자금이 부족하지만 팀은 낙관적이다"],
      ["Les résultats sont encourageants", "l'étude sera prolongée", "certaines questions restent ouvertes", "결과가 고무적이어서 연구가 연장될 것이다", "결과가 고무적이지만 몇몇 질문은 여전히 남아 있다"],
      ["Le musée attire de plus en plus de visiteurs", "ses horaires ont été élargis", "ses recettes diminuent", "미술관 방문객이 늘어 운영 시간이 늘어났다", "미술관 방문객은 늘지만 수입은 줄고 있다"],
      ["La réforme a été mal expliquée", "elle a suscité de vives critiques", "elle a été adoptée", "개혁안이 제대로 설명되지 않아 거센 비판을 받았다", "개혁안이 제대로 설명되지 않았지만 통과되었다"],
      ["Les transports publics sont saturés", "la ville développe les pistes cyclables", "la plupart des habitants les utilisent", "대중교통이 포화 상태라 시가 자전거 도로를 늘린다", "대중교통이 포화 상태지만 대부분의 주민이 이용한다"],
      ["Le climat se réchauffe", "les vendanges commencent plus tôt", "certains refusent encore d'agir", "기후가 따뜻해져 포도 수확이 더 일찍 시작된다", "기후가 따뜻해지는데도 일부는 여전히 행동을 거부한다"],
      ["L'entreprise a perdu des clients", "elle doit revoir sa stratégie", "elle continue d'embaucher", "회사가 고객을 잃어 전략을 재검토해야 한다", "회사는 고객을 잃었지만 계속 채용하고 있다"],
      ["Le texte est ambigu", "il se prête à plusieurs interprétations", "les juges l'ont appliqué strictement", "텍스트가 모호해서 여러 해석이 가능하다", "텍스트가 모호하지만 판사들은 엄격하게 적용했다"],
      ["Les données sont incomplètes", "les conclusions restent provisoires", "les chercheurs ont publié leurs résultats", "자료가 불완전해서 결론은 잠정적이다", "자료가 불완전하지만 연구진은 결과를 발표했다"],
      ["L'artiste refuse toute interview", "son œuvre reste mystérieuse", "sa popularité ne cesse de croître", "작가가 인터뷰를 모두 거절해서 작품은 신비로운 채로 남아 있다", "작가가 인터뷰를 거절하는데도 인기는 계속 높아진다"],
      ["Le budget a été réduit", "certains services vont fermer", "la qualité des soins n'a pas baissé", "예산이 줄어 일부 서비스가 문을 닫는다", "예산이 줄었지만 진료의 질은 떨어지지 않았다"],
      ["Le nombre d'étudiants étrangers augmente", "les universités proposent plus de cours en anglais", "les logements restent rares", "외국인 학생이 늘어 대학이 영어 강의를 늘린다", "외국인 학생이 늘지만 숙소는 여전히 부족하다"],
      ["La population vieillit", "les besoins en soins augmentent", "le nombre de médecins diminue", "인구가 고령화되어 돌봄 수요가 늘어난다", "인구는 고령화되는데 의사 수는 줄고 있다"],
    ];
    const CONS = ["Par conséquent", "Dès lors", "En conséquence", "De ce fait"], OPP = ["Néanmoins", "Toutefois", "Cependant", "Malgré tout"];
    R.forEach(([r, s, x, kc, kx], i) => {
      const c = CONS[i % 4], o = OPP[i % 4].replace(",", "");
      items.push(choice(`${r}. ___, ${s}.`, `${kc}.`, c, ["Néanmoins", "En revanche", "Or"], `결과 → <b>${c}</b>`));
      items.push(choice(`${r}. ___, ${x}.`, `${kx}.`, o, ["Par conséquent", "Dès lors", "D'ailleurs"], `기대와 반대 → <b>${o}</b>`));
      items.push(choice(`${cap(s)}, ___ ${r.charAt(0).toLowerCase() + r.slice(1)}.`, `${kc}.`, "d'autant plus que", ["bien que", "afin que", "quand bien même"], "이유를 더 강하게 → <b>d'autant plus que</b> + 직설법 (~이니 더욱)"));
      items.push(write(`${r}. ___, ${s}. (그 결과, P…)`, `${kc}.`, ["Par conséquent", "par conséquent"], "<b>Par conséquent</b>"));
      items.push(write(`${r}. ___, ${x}. (그럼에도, N…)`, `${kx}.`, ["Néanmoins", "néanmoins"], "<b>Néanmoins</b>"));
      items.push(choice(`___ ${r.charAt(0).toLowerCase() + r.slice(1)}, ${s}.`, `${kc}.`, "Étant donné que", ["Bien que", "Pour que", "Quoique"], "이유 (격식) → <b>étant donné que</b> + 직설법"));
    });
    curated(items, [
      ["Tous les hommes sont mortels. ___, Socrate est un homme.", "Or", ["Donc", "Car", "Ainsi"], "모든 인간은 죽는다. 그런데 소크라테스는 인간이다.", "논증의 두 번째 전제 → <b>Or</b> (그런데)"],
      ["Il n'est pas venu ; ___, je m'y attendais.", "d'ailleurs", ["or", "dès lors", "toutefois"], "그는 안 왔어. 사실 예상했어.", "덧붙임 → <b>d'ailleurs</b>"],
      ["___ de moyens, le projet a été abandonné.", "Faute", ["Grâce", "Malgré", "Quant"], "자금이 없어 프로젝트는 포기됐다.", "<b>faute de</b> + 명사 = ~이 없어서"],
      ["___ de la situation, nous reportons la réunion.", "Compte tenu", ["En dépit", "Au lieu", "Faute"], "상황을 고려해 회의를 연기합니다.", "<b>compte tenu de</b> = ~을 고려하여"],
      ["___ des difficultés, ils ont réussi.", "En dépit", ["Compte tenu", "Grâce", "Faute"], "어려움에도 불구하고 그들은 성공했다.", "<b>en dépit de</b> = malgré (격식)"],
      ["Il a menti. ___ je ne lui fais plus confiance.", "Aussi", ["Pourtant", "Or", "Toutefois"], "그는 거짓말을 했다. 그래서 더는 그를 믿지 않는다.", "문두 aussi = 그래서 (뒤는 원래 도치: Aussi ne lui fais-je plus…)"],
      ["Ce n'est pas un échec ; ___, c'est une étape.", "bien au contraire", ["en revanche", "par conséquent", "or"], "이건 실패가 아니다, 오히려 하나의 단계다.", "오히려 → <b>bien au contraire</b>"],
      ["___ que les prix augmentent, les salaires stagnent.", "Tandis", ["Pendant", "Bien", "Dès"], "물가는 오르는 반면 월급은 제자리다.", "대조 → <b>tandis que</b>"],
      ["___ qu'on le sache, il est déjà parti.", "Avant même", ["Bien", "Pour", "Dès"], "우리가 알기도 전에 그는 이미 떠났다.", "avant même que + 접속법"],
      ["Le dossier est complet. ___, nous pouvons commencer.", "Dès lors", ["Néanmoins", "Or", "Pourtant"], "서류가 다 갖춰졌다. 그러니 시작할 수 있다.", "<b>dès lors</b> = 그러므로, 그때부터"],
      ["Elle parle cinq langues, ___ le coréen.", "dont", ["parmi", "y compris que", "notamment que"], "그녀는 한국어를 포함해 5개 국어를 한다.", "~을 포함해 → <b>dont</b>"],
      ["Il est compétent ; ___, il manque d'expérience.", "en revanche", ["par conséquent", "dès lors", "d'ailleurs"], "그는 유능하다. 반면 경험이 부족하다.", "대조 → <b>en revanche</b>"],
      ["___, je tiens à vous remercier.", "Tout d'abord", ["Enfin bref", "Or", "Dès lors"], "우선, 감사의 말씀을 드리고 싶습니다.", "연설 시작 → <b>Tout d'abord</b>"],
      ["___, je dirais que le bilan est positif.", "En somme", ["Or", "Pourtant", "D'ailleurs"], "요컨대 결산은 긍정적이라고 말하겠습니다.", "요약 → <b>en somme</b> (bref, en conclusion)"],
      ["Il ne suffit pas de parler ; ___ faut-il agir.", "encore", ["aussi", "or", "ainsi"], "말하는 것만으론 부족하다. 행동도 해야 한다.", "<b>encore faut-il</b> = 그래도 ~해야 한다"],
      ["Il travaille bien, ___ qu'il est souvent absent.", "si ce n'est", ["même si", "bien", "à moins"], "자주 빠진다는 것만 빼면 그는 일을 잘한다.", "<b>si ce n'est que</b> = ~라는 점만 빼면"],
      ["Cette solution est ___ simple qu'efficace.", "aussi", ["autant", "si bien", "tant"], "이 해결책은 간단하면서도 효과적이다.", "aussi … qu' … = ~하면서 동시에 ~한"],
      ["Je l'aide, ___ il me le demande.", "pour peu qu'", ["quoique", "faute qu'", "jusqu'à ce que"], "그가 조금이라도 부탁하면 도와준다.", "pour peu que + 접속법"],
      ["___ qu'il a signé, il ne peut plus reculer.", "Dès lors", ["Pour peu", "Quoique", "Bien"], "서명한 이상 그는 더 물러설 수 없다.", "<b>dès lors que</b> = ~한 이상"],
      ["Il a accepté, non ___ hésitation.", "sans", ["pas", "avec", "malgré"], "그는 망설임 없이는 아니지만 수락했다.", "non sans + 명사 = ~이 없지 않게"],
      ["Elle a réussi, ___ de son talent.", "preuve", ["grâce", "faute", "en dépit"], "그녀가 성공했다, 재능이 있다는 증거다.", "명사구 덧붙임 → <b>preuve de</b>"],
      ["___ il en soit, nous devons décider.", "Quoi qu'", ["Quoiqu'", "Bien qu'", "Pour qu'"], "어쨌든 우리는 결정해야 한다.", "숙어 <b>quoi qu'il en soit</b> = 어쨌든"],
      ["Il est malade ; ___ ne viendra-t-il pas.", "sans doute", ["pourtant", "toutefois", "or"], "그는 아프다. 아마 오지 않을 것이다.", "문두 sans doute + 도치"],
      ["Le prix, ___ élevé, reste raisonnable.", "quoique", ["quoi que", "bien", "même"], "가격이 높긴 하지만 합리적이다.", "quoique + 형용사 (동사 생략)"],
      ["Il a raison, ___ en partie.", "du moins", ["au moins que", "or", "dès lors"], "그가 옳다, 적어도 부분적으로는.", "<b>du moins</b> = 적어도 (앞 말을 제한)"],
      ["___ la crise, le secteur se porte bien.", "Hormis", ["Hors que", "Sauf que", "Excepté que"], "위기를 제외하면 이 분야는 좋다.", "<b>hormis</b> + 명사 = ~을 제외하고"],
      ["Il ne travaille ___ par nécessité.", "que", ["sauf", "seulement que", "rien"], "그는 오직 필요해서 일한다.", "ne … que = ~만"],
      ["C'est une belle réussite, ___ encourageante.", "d'autant plus", ["quoique", "pourtant", "or"], "멋진 성공이다, 그만큼 더 고무적이다.", "d'autant plus + 형용사"],
      ["Quand bien même tu aurais raison, je ne ___ pas.", "céderais", ["cède", "céderai", "cédasse"], "네가 옳다 해도 나는 굽히지 않을 거야.", "quand bien même → 조건법"],
      ["___ ce qui précède, la demande est rejetée.", "Vu", ["Hormis", "Faute", "Quant"], "앞서 말한 것을 고려하여 요청은 거절됩니다.", "<b>vu</b> + 명사 = ~을 고려하여 (행정 문체)"],
    ]);
    add("fr-connecteurs-soutenus", take(items, 130));
  }

  /* ===== 명사화 ===== */
  {
    const items = [];
    const NM = [
      ["décider", "la décision", "결정"], ["réagir", "la réaction", "반응"], ["construire", "la construction", "건설"], ["produire", "la production", "생산"], ["augmenter", "l'augmentation", "증가"],
      ["diminuer", "la diminution", "감소"], ["réduire", "la réduction", "축소"], ["créer", "la création", "창작"], ["organiser", "l'organisation", "조직"], ["protéger", "la protection", "보호"],
      ["développer", "le développement", "발전"], ["changer", "le changement", "변화"], ["lancer", "le lancement", "출시"], ["licencier", "le licenciement", "해고"], ["recruter", "le recrutement", "채용"],
      ["financer", "le financement", "자금 조달"], ["remplacer", "le remplacement", "교체"], ["déménager", "le déménagement", "이사"], ["arriver", "l'arrivée", "도착"], ["partir", "le départ", "출발"],
      ["entrer", "l'entrée", "입장"], ["sortir", "la sortie", "출구, 개봉"], ["visiter", "la visite", "방문"], ["chuter", "la chute", "하락"], ["hausser", "la hausse", "상승"],
      ["baisser", "la baisse", "하락"], ["vendre", "la vente", "판매"], ["acheter", "l'achat", "구매"], ["choisir", "le choix", "선택"], ["refuser", "le refus", "거절"],
      ["accepter", "l'acceptation", "수락"], ["accueillir", "l'accueil", "환영, 접수"], ["essayer", "l'essai", "시도"], ["découvrir", "la découverte", "발견"], ["perdre", "la perte", "손실"],
      ["mourir", "la mort", "죽음"], ["naître", "la naissance", "탄생"], ["vivre", "la vie", "삶"], ["grandir", "la croissance", "성장"], ["réussir", "la réussite", "성공"],
      ["échouer", "l'échec", "실패"], ["analyser", "l'analyse", "분석"], ["comparer", "la comparaison", "비교"], ["expliquer", "l'explication", "설명"], ["répondre", "la réponse", "대답"],
      ["demander", "la demande", "요청, 수요"], ["proposer", "la proposition", "제안"], ["discuter", "la discussion", "토론"], ["négocier", "la négociation", "협상"], ["signer", "la signature", "서명"],
      ["publier", "la publication", "출판"], ["traduire", "la traduction", "번역"], ["interdire", "l'interdiction", "금지"], ["autoriser", "l'autorisation", "허가"], ["fermer", "la fermeture", "폐쇄"],
      ["ouvrir", "l'ouverture", "개장"], ["couvrir", "la couverture", "덮개, 보도"], ["peindre", "la peinture", "그림"], ["sculpter", "la sculpture", "조각"], ["lire", "la lecture", "독서"],
      ["écrire", "l'écriture", "글쓰기"], ["nettoyer", "le nettoyage", "청소"], ["laver", "le lavage", "세탁"], ["atterrir", "l'atterrissage", "착륙"], ["apprendre", "l'apprentissage", "학습"],
      ["mélanger", "le mélange", "혼합"], ["partager", "le partage", "공유"], ["payer", "le paiement", "지불"], ["se marier", "le mariage", "결혼"], ["divorcer", "le divorce", "이혼"],
      ["voyager", "le voyage", "여행"], ["travailler", "le travail", "일"], ["rêver", "le rêve", "꿈"], ["craindre", "la crainte", "두려움"], ["espérer", "l'espoir", "희망"],
      ["douter", "le doute", "의심"], ["croire", "la croyance", "믿음"], ["savoir", "le savoir", "지식"], ["vouloir", "la volonté", "의지"], ["pouvoir", "le pouvoir", "권력"],
      ["juger", "le jugement", "판단"], ["agir", "l'action", "행동"], ["investir", "l'investissement", "투자"], ["s'engager", "l'engagement", "참여"], ["manifester", "la manifestation", "시위"],
    ];
    const SUF = ["ment", "tion", "age", "ure"];
    NM.forEach(([v, n, ko], i) => {
      const bare = n.replace(/^(la |le |l')/, "");
      const g = n.startsWith("la ") ? "f" : n.startsWith("le ") ? "m" : (/(tion|sion|ée|ure|ise|ance|ence|té|ie|lyse|ve)$/.test(bare) ? "f" : "m");
      const root = v.replace(/^se |^s'/, "").replace(/(er|ir|re)$/, "");
      const fakes = SUF.map((s) => (s === "tion" || s === "ure" ? "la " : "le ") + (vowel(root) ? "" : "") + root + (s === "tion" ? "ation" : s === "ment" ? "ement" : s)).map((x) => x.replace(/^(le|la) ([aeiouéh])/, "l'$2")).filter((x) => x.replace(/^(la |le |l')/, "") !== bare);
      const wrongArt = vowel(bare) ? null : (g === "f" ? "le " : "la ") + bare;
      const opts = uniq([wrongArt].concat(fakes)).filter(Boolean).slice(0, 3);
      items.push(choice(`${v} → ___`, `${ko}`, n, opts, `${v} 의 명사형 → <b>${n}</b>${vowel(bare) ? ` (${g === "f" ? "여성" : "남성"})` : ""}`));
      if (i % 2 === 0) items.push(write(`${v} → ${n.startsWith("l'") ? "l'" : n.split(" ")[0] + " "}___`, ko, bare, `<b>${n}</b>`));
    });
    curated(items, [
      ["Le gouvernement a décidé. → ___ du gouvernement", "La décision", ["Le décidement", "La décidation", "Le décision"], "정부의 결정", "décider → <b>la décision</b>"],
      ["Les prix ont augmenté. → ___ des prix", "L'augmentation", ["L'augmentement", "La augmentation", "L'augment"], "가격 상승", "augmenter → <b>l'augmentation</b>"],
      ["Le musée ouvrira en mai. → ___ du musée en mai", "L'ouverture", ["L'ouvrement", "L'ouvrage", "La ouverte"], "5월 미술관 개관", "ouvrir → <b>l'ouverture</b>"],
      ["L'usine ferme. → ___ de l'usine", "La fermeture", ["Le fermement", "La fermation", "Le fermage"], "공장 폐쇄", "fermer → <b>la fermeture</b>"],
      ["Le train est arrivé. → ___ du train", "L'arrivée", ["L'arrivement", "L'arrivage", "L'arrivation"], "기차 도착", "arriver → <b>l'arrivée</b>"],
      ["On a découvert un tableau. → ___ d'un tableau", "La découverte", ["Le découvrement", "La découvration", "Le découvert"], "그림 한 점의 발견", "découvrir → <b>la découverte</b>"],
      ["Les ventes ont chuté. → ___ des ventes", "La chute", ["Le chutement", "La chutation", "Le chutage"], "판매 급락", "chuter → <b>la chute</b>"],
      ["Il est important de ___ (protéger) l'environnement. → La ___ de l'environnement", "protection", ["protègement", "protectage", "protéjure"], "환경 보호", "protéger → <b>la protection</b>"],
      ["Elle est partie brusquement. → Son ___ brusque", "départ", ["partement", "partie", "partage"], "그녀의 갑작스러운 출발", "partir → <b>le départ</b>"],
      ["Ils ont refusé l'offre. → Leur ___ de l'offre", "refus", ["refusement", "refusation", "refusage"], "그들의 제안 거절", "refuser → <b>le refus</b>"],
    ]);
    add("fr-nominalisation", take(items, 140));
  }

  /* ===== 관용 표현 ===== */
  {
    const items = [];
    // [표현 (빈칸 단어를 {} 로), 빈칸 정답, 오답, 뜻]
    const ID = [
      ["avoir un poil dans la {}", "main", ["tête", "poche", "bouche"], "아주 게으르다"], ["coûter les yeux de la {}", "tête", ["main", "vie", "bouche"], "엄청 비싸다"],
      ["poser un {}", "lapin", ["chat", "canard", "pied"], "바람맞히다"], ["avoir le cafard", "cafard", ["chat", "lapin", "canard"], "울적하다"],
      ["tomber dans les {}", "pommes", ["poires", "pommes de terre", "prunes"], "기절하다"], ["raconter des {}", "salades", ["tomates", "carottes", "soupes"], "거짓말·허튼소리를 하다"],
      ["avoir la {} qui se décolle", "—", [], ""], ["mettre la main à la {}", "pâte", ["poche", "tête", "porte"], "직접 일에 나서다"],
      ["avoir d'autres chats à {}", "fouetter", ["nourrir", "caresser", "chercher"], "더 중요한 일이 있다"], ["donner sa langue au {}", "chat", ["chien", "lapin", "loup"], "(수수께끼를) 포기하다"],
      ["il pleut des {}", "cordes", ["chats", "seaux", "pierres"], "비가 억수같이 온다"], ["avoir la tête dans les {}", "nuages", ["étoiles", "mains", "pommes"], "공상에 잠기다"],
      ["casser les {} à quelqu'un", "pieds", ["mains", "dents", "bras"], "~를 귀찮게 하다"], ["mettre les pieds dans le {}", "plat", ["sac", "lit", "verre"], "눈치 없이 말하다"],
      ["avoir le {} sur la main", "cœur", ["pied", "nez", "doigt"], "인심이 후하다"], ["avoir un {} dans la gorge", "chat", ["chien", "lapin", "poisson"], "목이 잠기다"],
      ["être une {} de terre", "—", [], ""], ["faire la {} au nez", "—", [], ""],
      ["prendre ses jambes à son {}", "cou", ["dos", "bras", "ventre"], "줄행랑치다"], ["avoir les dents {}", "longues", ["blanches", "courtes", "pointues"], "야심이 크다"],
      ["en faire tout un {}", "fromage", ["gâteau", "plat", "repas"], "별일 아닌 걸 크게 만들다"], ["c'est la fin des {}", "haricots", ["carottes", "pommes", "tomates"], "이제 끝장이다"],
      ["avoir du pain sur la {}", "planche", ["table", "tête", "main"], "할 일이 산더미다"], ["mettre de l'eau dans son {}", "vin", ["café", "verre", "lait"], "주장을 누그러뜨리다"],
      ["tourner autour du {}", "pot", ["plat", "pain", "arbre"], "빙빙 돌려 말하다"], ["avoir la {} au ventre", "peur", ["faim", "boule", "main"], "겁에 질리다"],
      ["avoir une {} de cheval", "fièvre", ["tête", "force", "faim"], "고열이 나다"], ["être au bout du {}", "rouleau", ["fil", "monde", "chemin"], "기진맥진하다"],
      ["mettre la charrue avant les {}", "bœufs", ["chevaux", "vaches", "roues"], "순서를 뒤바꾸다"], ["chercher midi à quatorze {}", "heures", ["minutes", "jours", "ans"], "쓸데없이 일을 어렵게 만들다"],
      ["avoir le {} fendu jusqu'aux oreilles", "—", [], ""], ["boire comme un {}", "trou", ["poisson", "seau", "puits"], "술을 엄청 마시다"],
      ["dormir comme un {}", "loir", ["chat", "bébé", "ours"], "곯아떨어지다"], ["être têtu comme une {}", "mule", ["vache", "chèvre", "pierre"], "고집이 세다"],
      ["s'entendre comme chien et {}", "chat", ["loup", "renard", "lapin"], "견원지간이다"], ["être sage comme une {}", "image", ["fleur", "photo", "statue"], "아주 얌전하다"],
      ["avoir une mémoire d'{}", "éléphant", ["oiseau", "ours", "âne"], "기억력이 아주 좋다"], ["revenir à ses {}", "moutons", ["vaches", "chèvres", "poules"], "본론으로 돌아가다"],
      ["quand les poules auront des {}", "dents", ["ailes", "plumes", "pattes"], "절대 그럴 일 없다"], ["avoir la chair de {}", "poule", ["canard", "poulet", "chat"], "소름이 돋다"],
      ["être un {} froid", "—", [], ""], ["appeler un chat un {}", "chat", ["chien", "lapin", "tigre"], "있는 그대로 말하다"],
      ["avoir un {} de foudre", "coup", ["éclair", "feu", "trait"], "첫눈에 반하다"], ["passer l'{}", "arme à gauche", ["arme à droite", "épée", "âme"], "죽다 (구어)"],
      ["faire d'une pierre deux {}", "coups", ["oiseaux", "pierres", "fois"], "일석이조"], ["avoir le vent en {}", "poupe", ["face", "voile", "dos"], "순풍을 타다, 잘나가다"],
      ["jeter l'{} par les fenêtres", "argent", ["eau", "or", "assiette"], "돈을 펑펑 쓰다"], ["ne pas être dans son {}", "assiette", ["lit", "bol", "verre"], "컨디션이 안 좋다"],
      ["avoir la {} fine", "—", [], ""], ["ce n'est pas la mer à {}", "boire", ["voir", "traverser", "vider"], "그리 어려운 일이 아니다"],
      ["se serrer la {}", "ceinture", ["main", "cravate", "veste"], "허리띠를 졸라매다"], ["avoir le bras {}", "long", ["court", "fort", "droit"], "인맥이 넓다, 영향력이 있다"],
      ["prendre la {}", "mouche", ["porte", "fuite", "main"], "발끈하다"], ["voir la vie en {}", "rose", ["bleu", "rouge", "blanc"], "세상을 낙관적으로 보다"],
      ["avoir un {} à fouetter", "—", [], ""], ["rire jaune", "jaune", ["vert", "rouge", "noir"], "억지웃음을 짓다"],
      ["être vert de {}", "rage", ["peur", "honte", "faim"], "몹시 화가 나다"], ["faire la {} blanche", "nuit", ["journée", "soirée", "page"], "밤을 새우다"],
      ["avoir une peur {}", "bleue", ["rouge", "noire", "verte"], "몹시 겁에 질리다"], ["broyer du {}", "noir", ["blanc", "gris", "rouge"], "우울해하다"],
      ["c'est du {} chinois", "chinois", ["grec", "latin", "russe"], "전혀 이해할 수 없다"], ["poser des questions à la {}", "—", [], ""],
      ["sauter du coq à l'{}", "âne", ["oie", "ours", "aigle"], "횡설수설 화제를 바꾸다"], ["tirer les {}", "vers du nez", ["cheveux", "oreilles", "pieds"], "캐묻다"],
    ].filter((x) => x[1] !== "—");
    ID.forEach(([ex, a, w, ko], i) => {
      const full = ex.replace("{}", a);
      if (ex.includes("{}")) items.push(choice(ex.replace("{}", "___"), ko, a, w, `<b>${full}</b> = ${ko}`));
      const others = shuffle(ID.filter((x) => x !== ID[i])).slice(0, 3).map((x) => x[3]);
      items.push(choice(`« ${full} » 의 뜻은?`, "", ko, others, `<b>${full}</b> = ${ko}`));
    });
    add("fr-expressions", take(items, 130));
  }

  /* ===== 대명동사 과거분사 일치 ===== */
  {
    const items = [];
    const SE = ["me", "me", "t'", "s'", "s'", "nous", "vous", "s'", "s'"];
    const SE2 = ["me", "me", "te", "se", "se", "nous", "vous", "se", "se"];
    const ETRE = IRR["être"].p;
    // [과거분사, 뒤 말, 일치?, 한국어, 설명]
    const V = [
      ["levé", "tôt", 1, "일찍 일어났다", "se lever: se 가 직접목적 → 주어에 <b>일치</b>"],
      ["promené", "au parc", 1, "공원을 산책했다", "se promener → <b>일치</b>"],
      ["lavé", "les mains", 0, "손을 씻었다", "les mains 가 직접목적, se 는 간접 → <b>일치 안 함</b>"],
      ["coupé", "le doigt", 0, "손가락을 베었다", "le doigt 가 직접목적 → <b>일치 안 함</b>"],
      ["brossé", "les dents", 0, "이를 닦았다", "les dents 가 직접목적 → <b>일치 안 함</b>"],
      ["souvenu", "de ce jour", 1, "그날을 기억했다", "본질적 대명동사(se souvenir) → <b>일치</b>"],
      ["endormi", "devant la télé", 1, "TV 앞에서 잠들었다", "s'endormir → <b>일치</b>"],
      ["habillé", "rapidement", 1, "빨리 옷을 입었다", "s'habiller → <b>일치</b>"],
      ["trompé", "de route", 1, "길을 잘못 들었다", "se tromper → <b>일치</b>"],
      ["rendu compte", "de son erreur", 0, "실수를 깨달았다", "se rendre compte: compte 가 직접목적 → <b>일치 안 함</b>"],
      ["inquiété", "pour rien", 1, "괜히 걱정했다", "s'inquiéter → <b>일치</b>"],
      ["assis", "au premier rang", 1, "첫 줄에 앉았다", "s'asseoir → <b>일치</b>"],
    ];
    const RECI = [
      ["parlé", "pendant des heures", 0, "몇 시간 동안 이야기했다", "parler <b>à</b> qn → se 는 간접목적 → <b>일치 안 함</b>"],
      ["téléphoné", "hier soir", 0, "어젯밤 서로 전화했다", "téléphoner à → <b>일치 안 함</b>"],
      ["écrit", "pendant des années", 0, "몇 년간 편지를 주고받았다", "écrire à → <b>일치 안 함</b>"],
      ["rencontré", "à Paris", 1, "파리에서 만났다", "rencontrer qn (직접) → <b>일치</b>"],
      ["disputé", "pour un rien", 1, "별것 아닌 일로 다퉜다", "se disputer → <b>일치</b>"],
      ["souri", "timidement", 0, "수줍게 미소 지었다", "sourire à → <b>일치 안 함</b>"],
      ["embrassé", "sur le quai", 1, "플랫폼에서 키스했다", "embrasser qn → <b>일치</b>"],
      ["succédé", "à la tête du pays", 0, "차례로 나라를 이끌었다", "succéder à → <b>일치 안 함</b>"],
    ];
    const form = (b, p) => (b === "assis" ? (p.g === "f" ? (p.pl ? "assises" : "assise") : "assis") : agree(b, p));
    P.forEach((p, j) => {
      V.forEach(([b, rest, ag, ko, e], i) => {
        if ((i + j) % 3 === 2) return;
        const word = b.split(" ")[0], tail = b.split(" ").slice(1).join(" ");
        const right = ag ? form(word, p) : word;
        const opts = uniq([word, form(word, { g: "f" }), form(word, { g: "m", pl: 1 }), form(word, { g: "f", pl: 1 })]).filter((x) => x !== right);
        const se = /^[aeiouéh]/.test(ETRE[p.k]) ? SE[j] : SE2[j] + " ";
        items.push(choice(`${cap(p.fr)} ${se}${ETRE[p.k]} ___${tail ? " " + tail : ""} ${rest}.`.replace(/ +/g, " "), `${p.ko} ${ko}.`, right, opts.slice(0, 3), e));
      });
    });
    [P[5], P[7], P[8], P[6]].forEach((p, j) => RECI.forEach(([b, rest, ag, ko, e], i) => {
      if ((i + j) % 2 && j > 1) return;
      const right = ag ? agree(b, p) : b;
      const opts = uniq([b, agree(b, { g: "f" }), agree(b, { g: "m", pl: 1 }), agree(b, { g: "f", pl: 1 })]).filter((x) => x !== right);
      const se = p.fr === "nous" ? "nous" : p.fr === "vous" ? "vous" : "se";
      items.push(choice(`${cap(p.fr)} ${se} ${IRR["être"].p[p.k]} ___ ${rest}.`, `${p.ko} ${ko}.`, right, opts.slice(0, 3), e));
    }));
    curated(items, [
      ["Les heures qu'il a ___ ont été utiles.", "dormi", ["dormies", "dormis", "dormie"], "그가 잔 시간들은 유익했다.", "dormir 는 자동사(heures 는 기간) → <b>일치 안 함</b>"],
      ["Les efforts qu'il a ___ !", "fallu", ["fallus", "fallues", "fallue"], "들어간 노력들이란!", "비인칭 falloir → <b>일치 안 함</b>"],
      ["La chanson que j'ai entendu ___", "chanter", ["chantée", "chanté", "chantés"], "내가 (누가) 부르는 걸 들은 노래", "노래가 '부르는' 주체가 아님 → 동사원형"],
      ["La chanteuse que j'ai ___ chanter", "entendue", ["entendu", "entendus", "entendre"], "내가 노래하는 걸 들은 여가수", "chanteuse 가 노래하는 주체 → 지각동사 분사 <b>일치</b> (전통 규칙)"],
      ["Les pommes ? J'en ai ___ trois.", "mangé", ["mangées", "mangés", "mangée"], "사과? 세 개 먹었어.", "en 앞에서는 <b>일치 안 함</b>"],
      ["Quelle robe as-tu ___ ?", "choisie", ["choisi", "choisis", "choisies"], "어떤 원피스 골랐어?", "직접목적(robe)이 앞에 → <b>일치</b>"],
      ["Les vingt euros que ce livre m'a ___", "coûté", ["coûtés", "coûtée", "coûtées"], "이 책에 든 20유로", "가격·기간 보충어 → <b>일치 안 함</b>"],
      ["Elles se sont ___ de partir.", "dépêchées", ["dépêché", "dépêchés", "dépêchée"], "그녀들은 서둘러 떠났다.", "se dépêcher → 일치"],
      ["Ils se sont ___ des cadeaux.", "offert", ["offerts", "offertes", "offerte"], "그들은 서로 선물을 주고받았다.", "des cadeaux 가 직접목적(뒤) → <b>일치 안 함</b>"],
      ["Les cadeaux qu'ils se sont ___", "offerts", ["offert", "offertes", "offerte"], "그들이 서로 주고받은 선물들", "직접목적(cadeaux)이 앞 → <b>일치</b>"],
      ["Elle s'est ___ belle pour la fête.", "faite", ["fait", "faits", "faites"], "그녀는 파티를 위해 예쁘게 꾸몄다.", "se faire belle → 일치"],
      ["Elle s'est fait ___ les cheveux.", "couper", ["coupé", "coupée", "coupés"], "그녀는 머리를 잘랐다(미용실에서).", "se faire + 동사원형 → fait 불변"],
    ]);
    add("fr-accord-pronominaux", take(items, 140));
  }
  // 여성형 표시는 성 일치가 보이는 문제에만 남겨요
  Object.values(GG.pool).forEach((list) => {
    const seen = new Set(list.map((e) => e.t + e.q + "|" + e.ko));
    for (let i = list.length - 1; i >= 0; i--) {
      const e = list[i]; if (!/나\(여\)/.test(e.ko || "")) continue;
      const full = e.q.replace("___", e.t === "c" ? e.o[e.a] : e.a[0]);
      if (/\b(suis|étais|serai|serais|sois|fusse|être|étant)\b|m'être/.test(full) && !/\b(jeune|malade|timide|triste|calme|libre|en) ?/.test(full)) { e.ko = e.ko.replace(/나\(여\)/, "나 · 여자 · "); e.ko = e.ko.replace(/나 · 여자 · (는|가)/, "나는").replace(/\.?$/, ". · 말하는 사람은 여자"); continue; }
      const ko = e.ko.replace(/나\(여\)는/, "나는"), k = e.t + e.q + "|" + ko;
      if (seen.has(k)) list.splice(i, 1); else { seen.add(k); e.ko = ko; }
    }
  });
})();
