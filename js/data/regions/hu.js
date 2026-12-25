/* 지역별 헝가리어 — 트란실바니아 · 슬로바키아 남부 · 세게드 */
(function () {
  const R = (key, m, t) => REGION(key, Object.assign({ lc: "hu", std: "🇭🇺", stdName: "부다페스트", lang: "hu-HU" }, m), t);
  R("r-erd", { area: true, flag: "🏰", name: "트란실바니아 헝가리어", where: "트란실바니아", bg: "#E3F4EA", tag: "Szervusz! 세케이 사람들의 말", card: "Pityóka, murok! 에르데이의 단어·표현·대화", note: "옛말이 많이 남아 있어서 정겹게 들려요!" }, `
w a pityóka|a krumpli|감자|음식|Főzök pityókát.|감자를 삶아요.
w a murok|a sárgarépa|당근|음식|Kell murok a levesbe.|수프에 당근이 필요해요.
w a fuszulyka|a bab|콩|음식|Fuszulykaleves lesz ebédre.|점심은 콩 수프예요.
w a málé|a kukorica / a kukoricakenyér|옥수수, 옥수수빵|음식|Friss a málé.|옥수수빵이 갓 구워졌어요.
w a puliszka|a kukoricakása|옥수수죽|음식|Puliszka juhtúróval.|양젖 치즈를 곁들인 옥수수죽.
w a csorba|a savanyú leves|시큼한 수프|음식|Kérek egy csorbát.|시큼한 수프 하나 주세요.
w a kürtőskalács|a kürtőskalács|굴뚝빵 · 이곳이 고향!|음식|Meleg a kürtőskalács!|굴뚝빵이 따끈해요!
w a fehérnép|a nők|여자들|사람|A fehérnép énekel.|여자들이 노래해요.
w a kóstoló|a disznóvágás utáni ajándék|맛보라고 나눠 주는 음식|생활|Hoztam egy kis kóstolót.|맛 좀 보라고 가져왔어요.
w a buletin|a személyi igazolvány|신분증 · 루마니아어에서|생활|Itt a buletinem.|제 신분증 여기 있어요.
w a blokk|a panelház|아파트 건물|생활|A blokkban lakunk.|우리는 아파트에 살아요.
w a góbé|a székely ember|세케이 사람 · 재치꾼|사람|Igazi góbé!|진짜 재치꾼이네!
w elé|ki|앞으로, 나와서|기본|Gyere elé!|이리 나와!
p Szervusz!|Szia!|안녕!|한 사람에게 · 여럿에게는 Szervusztok
p Adjon Isten!|Jó napot!|안녕하세요!|마을에서 옛날식 인사
p Fogadj Isten!|Jó napot! · válasz|안녕하세요! · 대답|Adjon Isten의 대답
p Isten hozott!|Üdvözöllek!|잘 왔어요!|손님을 맞을 때
p Hogy s mint?|Hogy vagy?|어떻게 지내?|인사할 때
p Jól van, no.|Jól van, rendben.|그래, 알았어.|동의할 때
p Egyél még, no!|Egyél még!|더 먹어, 응?|손님에게 권할 때
p Isten áldjon!|Viszlát!|잘 가요!|헤어질 때
d 🥔|세케이 마을 민박집에서
t Adjon Isten! Isten hozott!|안녕하세요! 잘 왔어요!
m Fogadj Isten! Köszönöm szépen.|안녕하세요! 정말 고맙습니다.
t Hogy s mint? Éhes vagy?|잘 지내요? 배고파요?
m Igen, nagyon. Mi van ebédre?|네, 아주요. 점심은 뭐예요?
t Fuszulykaleves és pityóka.|콩 수프와 감자예요.
m Az finom! Én segítek főzni.|맛있겠어요! 요리 도와드릴게요.
t Ülj le, no! Te vendég vagy.|앉아요, 응? 손님이잖아요.
m Jól van, no. Köszönöm!|네, 알겠어요. 고맙습니다!
g ① 말끝의 no|재촉하거나 달랠 때 <b>no</b>를 붙여요.
e Gyere, no!|Gyere már!|이리 와, 응?
e Jól van, no.|Jól van.|알았어, 알았어
g ② 옛 과거 -a, -e|옛이야기와 마을 말에 옛 과거형이 남아 있어요.
e monda|mondta|말했다
e méne|ment|갔다
g ③ 루마니아어에서 온 말|관공서와 장보기 말에 많아요.
e a buletin|a személyi|신분증
e a motorina|a gázolaj|경유
`);
  R("r-felv", { flag: "🇸🇰", name: "슬로바키아 헝가리어", where: "슬로바키아", bg: "#E1EFFB", tag: "Kérek egy párkit! 두 나라 말 사이", card: "Szia! 코마르노의 단어·표현·대화", note: "슬로바키아어에서 온 말이 섞여 있어요!" }, `
w a horcsica|a mustár|겨자|음식|Horcsicát is kérek.|겨자도 주세요.
w a párki|a virsli / a hot dog|소시지, 핫도그|음식|Kérek egy párkit.|핫도그 하나 주세요.
w a nanuk|a jégkrém|막대 아이스크림|음식|Veszek egy nanukot.|아이스크림 하나 살게요.
w a kofola|a kóla|코폴라 · 약초 콜라|음식|Egy nagy kofolát!|코폴라 큰 거 하나요!
w a szirup|a szörp|시럽 음료|음식|Málnaszirup vízzel.|물에 탄 산딸기 시럽.
w a brindza|a juhtúró|양젖 치즈|음식|Galuska brindzával.|양젖 치즈 뇨키.
w a tyepláki|a melegítő|운동복|생활|Vedd fel a tyeplákit!|운동복 입어!
w a zsuvi|a rágógumi|껌|음식|Van zsuvid?|껌 있어?
w az obcsánszki|a személyi igazolvány|신분증|생활|Hol az obcsánszkim?|내 신분증 어디 있지?
w a panelák|a panelház|아파트 건물|생활|Panelákban lakom.|나는 아파트에 살아.
w a szeszternicska|a nővér · kórházban|간호사|사람|Kedves a szeszternicska.|간호사가 친절해요.
w a vlak|a vonat|기차|교통|Megy a vlak Pozsonyba.|기차가 브라티슬라바로 가요.
p Ahoj!|Szia!|안녕!|친구끼리 · 슬로바키아어
p Csau!|Szia!|안녕!|만날 때도 헤어질 때도
p Jól van, dobre.|Jól van.|그래, 좋아.|동의할 때
p Mennyibe kerül euróban?|Mennyibe kerül?|유로로 얼마예요?|가게에서
p Beszél magyarul?|Beszél magyarul?|헝가리어 하세요?|가게나 관공서에서
p Kérek egy párkit horcsicával.|Kérek egy hot dogot mustárral.|겨자 넣은 핫도그 하나 주세요.|간식 가게에서
p Magyarul is lehet?|Magyarul is lehet?|헝가리어로 해도 되나요?|두 말을 쓰는 동네에서
p Jó utat!|Jó utat!|잘 다녀와요!|떠나는 사람에게
d 🌭|코마르노 간식 가게에서
t Dobrý deň! Tessék?|안녕하세요! 뭐 드릴까요?
m Jó napot! Beszél magyarul?|안녕하세요! 헝가리어 하세요?
t Persze! Mit adhatok?|그럼요! 뭐 드릴까요?
m Kérek egy párkit horcsicával.|겨자 넣은 핫도그 하나 주세요.
t Valamit inni? Van hideg kofola.|마실 것도요? 시원한 코폴라 있어요.
m Jó, egy kicsit kérek. Mennyi lesz?|좋아요, 작은 걸로요. 얼마예요?
t Három euró ötven.|삼 유로 오십 센트예요.
m Tessék. Köszönöm, csau!|여기요. 고마워요, 안녕!
g ① 슬로바키아 말에 헝가리 말끝|낱말은 빌려도 끝은 헝가리어로 바뀌어요.
e párki → párkit|virslit|핫도그를
e panelák → panelákban|panelházban|아파트에서
g ② 도시 이름이 두 개|표지판에 두 이름이 같이 있어요.
e Pozsony|Bratislava|브라티슬라바
e Kassa|Košice|코시체
`);
  R("r-sze", { area: true, flag: "🌶️", name: "세게드 헝가리어", where: "세게드", bg: "#FCE8E1", tag: "Szögedi ö-zés! e가 ö로 바뀌는 말", card: "Embör, gyere! 세게드의 단어·표현·대화", note: "표준말을 알면 금방 알아들을 수 있어요!" }, `
w az embör|az ember|사람|기본|Jó embör.|좋은 사람이야.
w a kinyér|a kenyér|빵|음식|Friss a kinyér.|빵이 갓 구워졌어.
w mögy|megy|가다|기본|Haza mögy.|그는 집에 가.
w Szöged|Szeged|세게드 · 도시|생활|Szögedön lakom.|나는 세게드에 살아.
w öszik|eszik|먹다|음식|Halat öszik.|그는 생선을 먹어.
w a halászlé|a halászlé|할라슬레 · 매운 생선 수프|음식|A szögedi halászlé a legjobb.|세게드 할라슬레가 최고야.
w a paprika|a paprika|파프리카 · 세게드 특산|음식|Csípős a paprika.|파프리카가 매워.
w a tarhonya|a tarhonya|터르호녀 · 알갱이 파스타|음식|Hús tarhonyával.|터르호녀를 곁들인 고기.
w a szalámi|a téliszalámi|세게드 살라미|음식|Kérök szalámit.|살라미 주세요.
w a papucs|a papucs|세게드 슬리퍼 · 수놓은 신|생활|Szép a szögedi papucs.|세게드 슬리퍼가 예뻐.
p Hogy vagy, embör?|Hogy vagy?|잘 지내, 친구?|편한 사이에
p Gyere be, öszünk!|Gyere be, eszünk!|들어와, 밥 먹자!|손님을 부를 때
p Kérök szépen.|Kérek szépen.|부탁해요.|정중하게 부탁할 때
p Mönnyünk!|Menjünk!|가자!|출발할 때
p Szögedi vagyok.|Szegedi vagyok.|저는 세게드 사람이에요.|소개할 때
p Jó röggelt!|Jó reggelt!|좋은 아침이에요!|아침 인사
p Mögvan!|Megvan!|찾았다, 됐다!|찾거나 끝냈을 때
p Ögyél még!|Egyél még!|더 먹어!|음식을 권할 때
d 🐟|티서 강가 식당에서
t Jó napot! Mit kér, embör?|안녕하세요! 뭐 드릴까요?
m Egy halászlét kérök szépen.|할라슬레 하나 부탁해요.
t Csípősen szereti?|맵게 좋아하세요?
m Igen, sok paprikával!|네, 파프리카 많이요!
t Kinyeret is adok hozzá.|빵도 같이 드릴게요.
m Köszönöm. Ez igazi szögedi étel?|고마워요. 이게 진짜 세게드 음식이죠?
t Az ám! Jó étvágyat!|그럼요! 맛있게 드세요!
m Nagyon finom, mög köll kóstolni!|정말 맛있어요, 꼭 먹어 봐야 해요!
g ① 짧은 e가 ö로|표준어의 짧은 <b>e</b> 가운데 많은 소리가 <b>ö</b>가 돼요.
e embör|ember|사람
e mögy|megy|가다
e röggel|reggel|아침
g ② 모든 e가 바뀌지는 않아요|한 낱말에 e가 그대로 남기도 해요.
e gyerök|gyerek|아이
e tehén|tehén|소
`);
})();
/* ===== 단어 더 ===== */
REGION_MORE("r-erd", `
a padlizsánkrém|a padlizsánkrém|가지 크림 · 빵에 발라 먹어요|음식|Kenyér padlizsánkrémmel.|가지 크림 바른 빵.
a zakuszka|a sült zöldségkrém|자쿠스카 · 구운 채소 스프레드|음식|Télire zakuszkát teszünk el.|겨울에 먹을 자쿠스카를 만들어 둬요.
a miccs|a fűszeres húsrudacska|미치 · 숯불 고기 완자|음식|Kérek öt miccset.|미치 다섯 개 주세요.
az ordás palacsinta|a túrós palacsinta|양젖 치즈 팬케이크|음식|Ordás palacsinta van.|치즈 팬케이크가 있어요.
az orda|a juhtejből készült lágy sajt|오르더 · 부드러운 양젖 치즈|음식|Friss az orda.|오르더가 신선해요.
a tokány|a szaftos húsétel|토카니 · 고기 스튜|음식|Tokány puliszkával.|옥수수죽을 곁들인 토카니.
az áfonya|az áfonya|블루베리|음식|Áfonyát szedünk az erdőn.|숲에서 블루베리를 따요.
a szekér|a kocsi · lóval|말 수레|교통|Szekérrel megyünk.|말 수레를 타고 가요.
a maxitaxi|a kisbusz|합승 미니버스|교통|Jön a maxitaxi.|미니버스가 와요.
a székely kapu|a faragott fakapu|세케이 문 · 조각한 나무 대문|생활|Szép a székely kapu.|세케이 문이 아름다워요.
a kaláka|a közös segítség|품앗이|생활|Kalákában építünk házat.|품앗이로 집을 지어요.
az esztena|a pásztorszállás|산속 양치기 집|생활|Az esztenán sajt készül.|양치기 집에서 치즈를 만들어요.
a medve|a medve|곰 · 이곳 숲에 많아요|생활|Medve jár a faluban.|마을에 곰이 돌아다녀요.
a leányka|a kislány|여자아이|사람|A leányka táncol.|여자아이가 춤춰요.
a legény|a fiatalember|청년|사람|Ügyes legény.|솜씨 좋은 청년이에요.
`);
REGION_MORE("r-felv", `
a sztrapacska|a krumplinokedli káposztával|스트러퍼치커 · 양배추 감자 뇨키|음식|Sztrapacska szalonnával.|베이컨 넣은 스트러퍼치커.
a lángos|a lángos|랑고시 · 튀긴 빵|음식|Sajtos lángost kérek.|치즈 랑고시 주세요.
a lokse|a krumplis lepény|록셰 · 감자 전병|음식|Libamáj és lokse.|거위 간과 록셰.
a treska|a majonézes halsaláta|트레스커 · 생선 마요 샐러드|음식|Kiflit veszek és treskát.|빵이랑 트레스커를 살게요.
a horalka|a nápolyi|호럴커 · 땅콩 웨이퍼|음식|Horalkát viszek a túrára.|등산에 웨이퍼를 가져가요.
a kifli|a kifli|키플리 · 초승달 빵|음식|Két kiflit kérek.|키플리 두 개 주세요.
a Duna|a Duna|도나우강 · 국경의 강|생활|A Duna két part között folyik.|도나우강이 두 기슭 사이를 흘러요.
az alapiskola|az általános iskola|초·중학교|생활|Magyar alapiskolába jár.|헝가리어 초등학교에 다녀요.
a falunap|a falunap|마을 잔치|생활|Szombaton falunap lesz.|토요일에 마을 잔치가 있어요.
az euró|a forint|유로 · 여기는 유로를 써요|생활|Öt euró lesz.|오 유로예요.
`);
REGION_MORE("r-sze", `
a gyerök|a gyerek|아이|사람|Alszik a gyerök.|아이가 자고 있어.
röggel|reggel|아침에|기본|Röggel kávét iszok.|아침에 커피를 마셔.
löhet|lehet|될 수 있다|기본|Löhet, hogy esik.|비가 올지도 몰라.
köll|kell|필요하다|기본|Köll még só.|소금이 더 필요해.
lösz|lesz|~일 것이다|기본|Jó lösz!|좋을 거야!
föst|fest|칠하다|기본|Képet föst.|그림을 그려.
tögnap|tegnap|어제|기본|Tögnap itt vót.|어제 여기 있었어.
vót|volt|있었다, ~였다|기본|Jó vót a leves.|수프가 맛있었어.
a Tisza|a Tisza|티서강|생활|A Tisza partján ülünk.|티서 강가에 앉아 있어.
a ponty|a ponty|잉어|음식|Friss a ponty.|잉어가 싱싱해.
a harcsa|a harcsa|메기|음식|Harcsát is teszünk bele.|메기도 넣어.
a bogrács|a bogrács|야외 냄비|생활|Bográcsban fő a halászlé.|야외 냄비에 할라슬레가 끓어.
a Dóm tér|a Dóm tér|돔 광장 · 여름 공연장|생활|A Dóm téren játszanak.|돔 광장에서 공연해.
a napfény|a napfény|햇빛 · 세게드의 별명은 햇빛의 도시|생활|Szöged a napfény városa.|세게드는 햇빛의 도시야.
`);
