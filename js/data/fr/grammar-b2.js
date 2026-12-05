/* 프랑스어 문법 레슨 — B2 */
window.GRAMMAR = (window.GRAMMAR || []).concat([
  {
    id: "fr-subj-passe", level: "B2", emoji: "⏮️", title: "접속법 과거", sub: "Je suis content que tu sois venu",
    sections: [
      { h: "만드는 법", p: ["<b>avoir / être 의 접속법</b> + 과거분사. 복합과거와 조동사 선택이 같아요."],
        table: { head: ["avoir", "être"], rows: [["que j'aie fini", "que je sois parti(e)"], ["que tu aies fini", "que tu sois parti(e)"], ["qu'il ait fini", "qu'elle soit partie"], ["que nous ayons fini", "que nous soyons parti(e)s"], ["que vous ayez fini", "que vous soyez parti(e)(s)"], ["qu'ils aient fini", "qu'elles soient parties"]] } },
      { h: "언제 쓰나", p: ["접속법이 필요한 문장에서, 종속절의 일이 <b>주절보다 먼저 끝났을 때</b>."],
        examples: [["Je suis content que tu viennes.", "네가 와서(올 거라서) 기뻐. — 동시·미래"], ["Je suis content que tu sois venu.", "네가 와 줘서 기뻐. — 이미 끝남"], ["Bien qu'il ait beaucoup travaillé, il a échoué.", "열심히 일했는데도 실패했다."]],
        tip: "최상급 + que 뒤에도 자주 써요: C'est le meilleur film que j'aie vu." },
    ],
    exercises: [
      { t: "c", q: "Je regrette qu'elle ne ___ pas venue.", ko: "그녀가 안 와서 아쉽다.", o: ["soit", "ait", "est", "sera"], a: 0, e: "venir → <b>soit</b> venue" },
      { t: "c", q: "Il est possible qu'ils ___ oublié.", ko: "그들이 잊었을 수도 있다.", o: ["aient", "ont", "soient", "avaient"], a: 0, e: "<b>aient</b> oublié" },
      { t: "w", q: "Bien que j'___ fini, je reste ici.", ko: "다 끝냈지만 여기 남아 있다.", a: ["aie"], e: "j'<b>aie</b> fini" },
    ],
  },
  {
    id: "fr-concession", level: "B2", emoji: "🤝", title: "양보 표현", sub: "bien que · même si · malgré · avoir beau",
    sections: [
      { h: "모양에 따라 고르기", table: { head: ["표현", "뒤에 오는 것", "예"], rows: [["bien que / quoique", "접속법", "Bien qu'il soit tard, …"], ["même si", "직설법", "Même s'il est tard, …"], ["malgré", "명사", "Malgré la pluie, …"], ["avoir beau", "동사원형", "J'ai beau chercher, …"], ["tout en", "현재분사", "Tout en étant riche, …"], ["pourtant · cependant · quand même", "문장 연결", "…, il sort quand même."]] } },
      { h: "avoir beau", p: ["<b>avoir beau + 동사원형</b> = 아무리 ~해도 (결과는 기대와 반대). avoir 만 주어에 맞춰 활용해요."],
        examples: [["J'ai beau dormir, je suis toujours fatiguée.", "아무리 자도 늘 피곤하다."], ["Il a beau être riche, il n'est pas heureux.", "그는 아무리 부자여도 행복하지 않다."]] },
      { h: "si … que + 접속법", p: ["<b>si / aussi + 형용사 + que + 접속법</b> = 아무리 ~하더라도 (격식)"],
        examples: [["Si difficile que ce soit, je réussirai.", "아무리 어렵더라도 해낼 거야."]] },
    ],
    exercises: [
      { t: "c", q: "___ la pluie, nous sommes sortis.", ko: "비에도 불구하고 우리는 나갔다.", o: ["Malgré", "Bien que", "Même si", "Pourtant"], a: 0, e: "명사 → <b>malgré</b>" },
      { t: "c", q: "Même s'il ___ malade, il viendra.", ko: "그는 아파도 올 거야.", o: ["est", "soit", "serait", "sera"], a: 0, e: "même si + <b>직설법</b>" },
      { t: "w", q: "Nous avons ___ essayer, ça ne marche pas.", ko: "아무리 해 봐도 안 된다.", a: ["beau"], e: "avoir <b>beau</b>" },
    ],
  },
  {
    id: "fr-but-consequence", level: "B2", emoji: "🎯", title: "목적과 결과", sub: "pour que · afin de · si bien que · tellement … que",
    sections: [
      { h: "목적 (~하도록, ~하기 위해)", table: { head: ["주어가 같을 때", "주어가 다를 때 (+ 접속법)"], rows: [["pour + 동사원형", "pour que"], ["afin de + 동사원형", "afin que"], ["de peur de + 동사원형", "de peur que (ne)"], ["de manière à + 동사원형", "de manière que / de sorte que"]] },
        examples: [["Je travaille pour gagner ma vie.", "먹고살려고 일한다."], ["Je t'explique pour que tu comprennes.", "네가 이해하도록 설명할게."]] },
      { h: "결과 (그래서, 너무 ~해서)", table: { head: ["표현", "예"], rows: [["si bien que / de sorte que + 직설법", "Il a plu, si bien que le match a été annulé."], ["si + 형용사/부사 + que", "Il est si gentil que tout le monde l'aime."], ["tellement + 동사/형용사 + que", "J'ai tellement ri que j'ai pleuré."], ["tant de / tellement de + 명사 + que", "Il y a tant de monde qu'on ne bouge plus."], ["trop … pour / assez … pour", "Il est trop tard pour partir."], ["donc · alors · par conséquent · d'où", "D'où mon retard."]] },
        tip: "de sorte que: 결과(실제 일어남) → 직설법 / 목적(원하는 것) → 접속법" },
    ],
    exercises: [
      { t: "c", q: "Parle plus fort pour qu'on t'___.", ko: "다들 들을 수 있게 더 크게 말해.", o: ["entende", "entend", "entendra", "entendre"], a: 0, e: "pour que + <b>접속법</b>" },
      { t: "c", q: "Il était ___ fatigué qu'il s'est endormi.", ko: "그는 너무 피곤해서 잠들었다.", o: ["si", "tant", "trop", "assez"], a: 0, e: "<b>si</b> + 형용사 + que" },
      { t: "w", q: "Je suis venue ___ de te voir. (~하기 위해, a…)", ko: "너를 보려고 왔어.", a: ["afin"], e: "<b>afin de</b>" },
    ],
  },
  {
    id: "fr-hypothese", level: "B2", emoji: "🎲", title: "가정과 조건", sub: "au cas où · à condition que · à moins que · pourvu que",
    sections: [
      { h: "표현별 동사 모양", table: { head: ["표현", "뜻", "뒤에"], rows: [["si", "~라면", "직설법 (si 가정문 규칙)"], ["au cas où", "~할 경우에 대비해", "조건법"], ["à condition que", "~라는 조건으로", "접속법"], ["à moins que (ne)", "~하지 않는 한", "접속법"], ["pourvu que", "~하기만 하면, 제발 ~하기를", "접속법"], ["en cas de", "~의 경우", "명사"], ["à condition de", "~한다면 (주어 같음)", "동사원형"], ["sinon", "그렇지 않으면", "문장"]] },
        examples: [["Prends ma clé au cas où je serais en retard.", "내가 늦을 경우를 대비해 열쇠 가져가."], ["Je t'aide à condition que tu m'aides aussi.", "너도 나를 도와준다면 도와줄게."], ["Pourvu qu'il fasse beau !", "제발 날씨가 좋기를!"]] },
      { h: "조건법으로 가정하기", p: ["<b>à ta place, avec, sans, en cas de</b> 같은 표현 뒤 주절에 조건법을 써요."],
        examples: [["À ta place, je refuserais.", "내가 너라면 거절할 거야."], ["Sans toi, je serais perdue.", "네가 없으면 난 길을 잃을 거야."]] },
    ],
    exercises: [
      { t: "c", q: "Je prends un pull au cas où il ___ froid.", ko: "추울 경우를 대비해 스웨터를 챙긴다.", o: ["ferait", "fasse", "fait", "fera"], a: 0, e: "au cas où + <b>조건법</b>" },
      { t: "c", q: "Je viendrai à moins qu'il ne ___.", ko: "비가 오지 않는 한 갈게.", o: ["pleuve", "pleut", "pleuvra", "pleuvrait"], a: 0, e: "à moins que + <b>접속법</b>" },
      { t: "w", q: "Pourvu qu'elle ___ là ! (être)", ko: "제발 그녀가 거기 있기를!", a: ["soit"], e: "pourvu que + <b>soit</b>" },
    ],
  },
  {
    id: "fr-mise-en-relief", level: "B2", emoji: "🔦", title: "강조 구문", sub: "C'est moi qui… · Ce que j'aime, c'est…",
    sections: [
      { h: "C'est … qui / que", p: ["강조하고 싶은 말을 <b>c'est</b> 와 <b>qui/que</b> 사이에 넣어요. 주어면 <b>qui</b>, 그 밖(목적어·시간·장소·전치사구)이면 <b>que</b>.", "<b>qui</b> 뒤 동사는 강조된 말에 맞춰요: C'est <b>moi</b> qui <b>suis</b> là. C'est <b>nous</b> qui <b>avons</b> gagné."],
        examples: [["C'est Marie qui a peint ce tableau.", "이 그림을 그린 건 마리야."], ["C'est ce tableau que Marie a peint.", "마리가 그린 건 이 그림이야."], ["C'est à Paris que je l'ai rencontré.", "그를 만난 건 파리에서야."]] },
      { h: "Ce qui / Ce que / Ce dont …, c'est …", table: { head: ["앞부분", "역할", "예"], rows: [["Ce qui", "주어", "Ce qui me plaît, c'est le calme."], ["Ce que", "목적어", "Ce que j'aime, c'est la mer."], ["Ce dont", "de + 동사", "Ce dont j'ai besoin, c'est de repos."], ["Ce à quoi", "à + 동사", "Ce à quoi je pense, c'est l'avenir."]] } },
      { h: "말할 때의 강조", p: ["강세형을 앞에 두거나, 명사를 앞뒤로 빼고 대명사로 다시 받아요."],
        examples: [["Moi, je n'aime pas ça.", "나는 그거 싫어."], ["Ce film, je l'ai adoré !", "그 영화, 나 완전 좋았어!"], ["Il est beau, ton manteau.", "멋지다, 네 코트."]] },
    ],
    exercises: [
      { t: "c", q: "C'est nous qui ___ raison.", ko: "옳은 건 우리야.", o: ["avons", "ont", "a", "avez"], a: 0, e: "nous → <b>avons</b>" },
      { t: "c", q: "___ m'énerve, c'est le bruit.", ko: "나를 짜증 나게 하는 건 소음이야.", o: ["Ce qui", "Ce que", "Ce dont", "Qu'est-ce qui"], a: 0, e: "énerver 의 주어 → <b>Ce qui</b>" },
      { t: "w", q: "C'est en mai ___ nous partons.", ko: "우리가 떠나는 건 5월이야.", a: ["que"], e: "시간 강조 → <b>que</b>" },
    ],
  },
  {
    id: "fr-relatifs-ce", level: "B2", emoji: "🧩", title: "ce qui · ce que · ce dont · ce à quoi", sub: "Dis-moi ce dont tu as besoin",
    sections: [
      { h: "선행사 없는 관계사", p: ["'~하는 것'을 말할 때 <b>ce</b> + 관계사를 써요. 뒤 동사가 무엇을 필요로 하는지 보고 골라요."],
        table: { head: ["관계사", "뒤 동사", "예"], rows: [["ce qui", "주어가 필요", "Ce qui compte, c'est toi."], ["ce que", "직접목적어", "Je sais ce que tu veux."], ["ce dont", "de + 명사", "Dis-moi ce dont tu as besoin."], ["ce à quoi", "à + 명사", "Ce à quoi je pense est simple."]] },
        tip: "앞 문장 전체를 받을 때도: Il a menti, <b>ce qui</b> m'a choqué. (그런데 그게 충격이었다)" },
      { h: "dont 다시 보기", p: ["<b>de</b> 로 이어지는 동사·형용사·명사 보충어를 받아요: parler de, avoir besoin de, se souvenir de, être fier de, la mère <b>de</b>…", "시간을 가리킬 때는 <b>où</b>: le jour <b>où</b> je suis né (quand ✗)."],
        examples: [["Le livre dont je parle", "내가 말하는 책"], ["Une amie dont le frère est acteur", "오빠가 배우인 친구"]] },
    ],
    exercises: [
      { t: "c", q: "Je ne comprends pas ___ tu dis.", ko: "네가 하는 말을 모르겠어.", o: ["ce que", "ce qui", "ce dont", "que"], a: 0, e: "dire 의 목적어 → <b>ce que</b>" },
      { t: "c", q: "C'est ___ je rêve depuis longtemps.", ko: "그게 내가 오랫동안 꿈꿔 온 거야.", o: ["ce dont", "ce que", "ce à quoi", "dont"], a: 0, e: "rêver de → <b>ce dont</b>" },
      { t: "w", q: "Dis-moi ___ qui ne va pas.", ko: "뭐가 문제인지 말해 봐.", a: ["ce"], e: "<b>ce</b> qui" },
    ],
  },
  {
    id: "fr-passe-simple", level: "B2", emoji: "📜", title: "단순과거 (읽기용)", sub: "il parla · il fit · ils vinrent",
    sections: [
      { h: "어디에 쓰나", p: ["소설·동화·역사 서술에 쓰는 <b>문어체 과거</b>예요. 말할 때는 복합과거를 써요. 그래서 3인칭 형태를 <b>알아보는 것</b>이 가장 중요해요.", "이야기 속 배경·묘사는 반과거, 하나하나의 사건은 단순과거."] },
      { h: "어미", table: { head: ["", "-er (parler)", "-ir/-re (finir)", "-u 형 (vouloir)"], rows: [["il / elle", "parla", "finit", "voulut"], ["ils / elles", "parlèrent", "finirent", "voulurent"], ["je", "parlai", "finis", "voulus"], ["nous", "parlâmes", "finîmes", "voulûmes"]] } },
      { h: "꼭 알아야 할 불규칙", table: { head: ["원형", "il", "ils"], rows: [["être", "fut", "furent"], ["avoir", "eut", "eurent"], ["faire", "fit", "firent"], ["venir", "vint", "vinrent"], ["prendre", "prit", "prirent"], ["voir", "vit", "virent"], ["naître", "naquit", "naquirent"], ["mourir", "mourut", "moururent"], ["vivre", "vécut", "vécurent"]] },
        examples: [["Il était une fois un roi qui avait trois filles.", "옛날에 딸 셋을 둔 왕이 있었다."], ["Un jour, il partit et ne revint jamais.", "어느 날 그는 떠나서 다시 돌아오지 않았다."]] },
    ],
    exercises: [
      { t: "c", q: "« Elle fit un gâteau. » fit 의 원형은?", ko: "그녀는 케이크를 만들었다.", o: ["faire", "finir", "fixer", "fuir"], a: 0, e: "fit = <b>faire</b>" },
      { t: "c", q: "Ils ___ à Paris en 1920.", ko: "그들은 1920년에 파리에 왔다.", o: ["vinrent", "vint", "venèrent", "vénirent"], a: 0, e: "venir → <b>vinrent</b>" },
      { t: "w", q: "parler → il ___ (단순과거)", ko: "그는 말했다", a: ["parla"], e: "<b>parla</b>" },
    ],
  },
  {
    id: "fr-infinitif-passe", level: "B2", emoji: "✅", title: "부정법 과거와 완료 분사", sub: "après avoir mangé · étant arrivée",
    sections: [
      { h: "après + 부정법 과거", p: ["'~하고 나서'는 <b>après + avoir/être + 과거분사</b>. 주절과 주어가 같아야 해요. être 동사는 주어에 일치."],
        examples: [["Après avoir dîné, nous sommes sortis.", "저녁을 먹고 나서 우리는 나갔다."], ["Après être rentrée, elle s'est couchée.", "집에 돌아온 후 그녀는 잤다."], ["Après s'être levé, il a pris un café.", "일어나서 그는 커피를 마셨다."]] },
      { h: "그 밖의 쓰임", p: ["<b>sans avoir</b> + 과거분사: ~하지도 않고", "remercier / regretter / être content <b>d'avoir</b> + 과거분사", "<b>Ayant / Étant</b> + 과거분사: ~하고 나서, ~했기 때문에 (글에서)"],
        examples: [["Merci de m'avoir écoutée.", "들어줘서 고마워."], ["Ayant raté le train, il a pris un taxi.", "기차를 놓쳐서 그는 택시를 탔다."]] },
    ],
    exercises: [
      { t: "c", q: "Après ___ la lettre, il l'a envoyée.", ko: "편지를 쓴 후 그는 그것을 보냈다.", o: ["avoir écrit", "être écrit", "avoir écrire", "ayant écrit"], a: 0, e: "après + <b>avoir écrit</b>" },
      { t: "c", q: "Après être ___, elles ont dîné.", ko: "도착하고 나서 그녀들은 저녁을 먹었다.", o: ["arrivées", "arrivé", "arriver", "arrivés"], a: 0, e: "여성 복수 → <b>arrivées</b>" },
      { t: "w", q: "Il est parti sans ___ payé.", ko: "그는 돈도 안 내고 떠났다.", a: ["avoir"], e: "sans <b>avoir</b> payé" },
    ],
  },
  {
    id: "fr-faire-causatif", level: "B2", emoji: "🛠️", title: "사역 faire · laisser", sub: "Je fais réparer ma voiture",
    sections: [
      { h: "faire + 동사원형", p: ["다른 사람에게 <b>시키거나 맡길 때</b> 써요. 직접 하는 게 아니에요!", "Je répare ma voiture. = 내가 직접 고친다 / Je <b>fais réparer</b> ma voiture. = 정비소에 맡긴다."],
        examples: [["Elle fait construire une maison.", "그녀는 집을 짓는다(업체에 맡겨)."], ["Ce film m'a fait pleurer.", "이 영화가 나를 울렸다."], ["J'ai fait venir le médecin.", "의사를 불렀다."]] },
      { h: "se faire + 동사원형", p: ["자기 몸·물건에 남이 해 주는 일, 또는 당하는 일."],
        examples: [["Je me fais couper les cheveux.", "(미용실에서) 머리를 자른다."], ["Il s'est fait voler son vélo.", "그는 자전거를 도둑맞았다."]] },
      { h: "대명사와 일치", p: ["목적어 대명사는 <b>faire 앞</b>에: Je <b>la</b> fais réparer.", "faire + 동사원형의 과거분사 <b>fait 는 절대 일치하지 않아요</b>: Les photos, je les ai fait imprimer.", "<b>laisser</b> + 동사원형 = ~하게 두다: Laisse-moi parler !"] },
    ],
    exercises: [
      { t: "c", q: "Nous ___ notre appartement.", ko: "우리는 아파트 페인트칠을 맡긴다.", o: ["faisons peindre", "peignons", "faisons peint", "avons peindre"], a: 0, e: "<b>faire + 동사원형</b>" },
      { t: "c", q: "La robe ? Je l'ai ___ faire.", ko: "원피스? 맞췄어.", o: ["fait", "faite", "faits", "faire"], a: 0, e: "사역의 fait 는 일치 없음" },
      { t: "w", q: "Ne me ___ pas attendre ! (faire, tu 명령)", ko: "나를 기다리게 하지 마!", a: ["fais"], e: "Ne me <b>fais</b> pas attendre" },
    ],
  },
  {
    id: "fr-y-en-avance", level: "B2", emoji: "🔁", title: "y · en vs 강세형", sub: "J'y pense / Je pense à elle",
    sections: [
      { h: "사물은 y / en, 사람은 강세형", p: ["<b>à + 사물</b> → y, <b>de + 사물</b> → en.", "하지만 penser à, s'intéresser à, parler de, se souvenir de, avoir peur de… 처럼 사람을 받는 경우엔 <b>전치사 + 강세형</b>(lui, elle, eux, elles)을 그대로 써요."],
        table: { head: ["질문", "사물", "사람"], rows: [["Tu penses à … ?", "J'y pense.", "Je pense à elle."], ["Tu parles de … ?", "J'en parle.", "Je parle de lui."], ["Tu t'occupes de … ?", "Je m'en occupe.", "Je m'occupe d'eux."], ["Tu t'intéresses à … ?", "Je m'y intéresse.", "Je m'intéresse à lui."]] },
        tip: "téléphoner à, parler à, écrire à 처럼 '~에게'인 동사는 간접목적 lui/leur: Je <b>lui</b> téléphone." },
      { h: "위치와 숙어", p: ["복합과거: 조동사 앞 (J'y ai pensé). 긍정 명령: 동사 뒤 (Penses-y ! Vas-y !).", "숙어: on y va (가자), je m'en vais (갈게), je m'en fiche (상관없어), je n'y peux rien (어쩔 수 없어), ça y est (됐다)"] },
    ],
    exercises: [
      { t: "c", q: "— Tu te souviens de ton grand-père ? — Oui, je me souviens ___.", ko: "할아버지 기억나? 응.", o: ["de lui", "en", "y", "le"], a: 0, e: "사람 → de + <b>lui</b>" },
      { t: "c", q: "— Tu t'habitues au froid ? — Oui, je m'___ habitue.", ko: "추위에 익숙해지고 있어? 응.", o: ["y", "en", "le", "lui"], a: 0, e: "à + 사물 → <b>y</b>" },
      { t: "w", q: "— Tu as peur des chiens ? — Non, je n'___ ai pas peur.", ko: "개 무서워? 아니.", a: ["en"], e: "de + 사물 → <b>en</b>" },
    ],
  },
]);
