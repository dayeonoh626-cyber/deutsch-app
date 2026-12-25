/* 지역별 독일어 — 바이에른 · 베를린 · 함부르크 · 쾰른 (오스트리아·스위스는 austria.js, swiss.js) */
(function () {
  const R = (key, m, t) => REGION(key, Object.assign({ lc: "de", std: "🇩🇪", stdName: "독일", lang: "de-DE" }, m), t);
  R("r-by", { area: true, flag: "🥨", name: "바이에른 독일어", where: "바이에른", bg: "#E1EFFB", tag: "Servus! 뮌헨과 알프스의 말", card: "Griaß di! 뮌헨의 단어·표현·대화", note: "오스트리아 말과 많이 닮았어요!" }, `
w die Semmel|das Brötchen|작은 빵|음식|Zwei Semmeln, bittschön.|작은 빵 두 개 주세요.
w die Brezn|die Brezel|브레첼|음식|A Brezn zum Bier.|맥주에 브레첼 하나.
w die Maß|ein Liter Bier|맥주 일 리터|음식|A Maß, bitte!|맥주 일 리터요!
w der Obazda|der angemachte Käse|오바츠다 · 양념한 치즈|음식|Obazda schmeckt guad.|오바츠다 맛있어.
w das Hendl|das Hähnchen|통닭구이|음식|A halbs Hendl, bitte.|통닭 반 마리요.
w der Bua|der Junge|남자아이|사람|Der Bua is brav.|그 남자아이는 착해.
w das Madl|das Mädchen|여자아이|사람|Des Madl lacht.|그 여자아이가 웃어.
w fesch|schick|멋진, 예쁜|기본|Du schaust fesch aus!|너 멋져 보인다!
w narrisch|verrückt|미친 듯한|기본|Bist du narrisch?|너 제정신이야?
w die Gaudi|der Spaß|재미, 신나는 일|생활|Des war a Gaudi!|정말 신났어!
w das Dirndl|das Trachtenkleid|디른들 · 전통 원피스|생활|A neus Dirndl für die Wiesn.|옥토버페스트에 입을 새 디른들.
w die Wiesn|das Oktoberfest|옥토버페스트|생활|Gemma auf d'Wiesn!|옥토버페스트 가자!
w i|ich|나|기본|I mog di.|나는 네가 좋아.
w net|nicht|안|기본|Des is net schlimm.|그거 별일 아니야.
w a bisserl|ein bisschen|조금|기본|Nur a bisserl.|조금만.
p Griaß di!|Hallo!|안녕!|만났을 때 · 여러 명에게는 Griaß eich
p Servus!|Hallo! / Tschüss!|안녕! / 잘 가!|만날 때도 헤어질 때도
p Pfiat di!|Tschüss!|잘 가!|헤어질 때
p Wia geht's da?|Wie geht's dir?|잘 지내?|인사할 때
p Passt scho.|Ist schon gut.|괜찮아, 됐어.|거스름돈을 안 받을 때도
p An Guadn!|Guten Appetit!|맛있게 드세요!|먹기 전에
p I mog di.|Ich mag dich.|네가 좋아.|좋아한다고 말할 때
p Vergelt's Gott!|Vielen Dank!|정말 고맙습니다!|정중한 감사
p Ja mei.|Tja, so ist das.|뭐, 그런 거지.|어쩔 수 없을 때
d 🍺|뮌헨 비어가든에서
t Griaß di! Is da no frei?|안녕! 여기 자리 비었어?
m Ja, freilich. Setz di her!|응, 물론이지. 앉아!
t Dank schee. Was trinkst du?|고마워. 뭐 마셔?
m A Radler. Und du?|라들러. 너는?
t I nimm a Maß. Magst a Brezn?|나는 맥주 일 리터. 브레첼 먹을래?
m Gern, aber nur a bisserl.|좋아, 조금만.
t Passt scho. An Guadn!|좋지. 맛있게 먹어!
m Prost! Des is a Gaudi!|건배! 신난다!
g ① ich → i, nicht → net|자주 쓰는 말이 짧아져요.
e I woaß net.|Ich weiß nicht.|몰라
e I kimm glei.|Ich komme gleich.|곧 갈게
g ② ein → a|관사가 한 소리로 줄어요.
e a Bier|ein Bier|맥주 한 잔
e a Madl|ein Mädchen|여자아이 하나
g ③ 작게 말할 때 -erl|<b>-chen</b> 대신 <b>-erl</b>이나 <b>-l</b>을 붙여요.
e das Stückerl|das Stückchen|작은 조각
e das Hunderl|das Hündchen|강아지
`);
  R("r-bln", { area: true, flag: "🐻", name: "베를린 독일어", where: "베를린", bg: "#FBE3E3", tag: "Icke, dette, kieke mal! 툭툭 던지는 말", card: "Na, allet jut? 베를린의 단어·표현·대화", note: "무뚝뚝해 보여도 정이 있는 말투예요!" }, `
w icke / ick|ich|나|기본|Ick bin Berlina.|나는 베를린 사람이야.
w dit|das|그것, 이것|기본|Wat is'n dit?|이게 뭐야?
w wat|was|무엇|기본|Wat willste?|뭐 원해?
w jut|gut|좋은|기본|Allet jut!|다 좋아!
w keen|kein|~없는|기본|Ick hab keene Zeit.|나 시간 없어.
w uff|auf|위에|기본|Uff'm Tisch.|탁자 위에.
w die Schrippe|das Brötchen|작은 빵|음식|Zwee Schrippen, bitte.|작은 빵 두 개요.
w der Pfannkuchen|der Berliner · Krapfen|잼 든 도넛|음식|Een Pfannkuchen mit Marmelade.|잼 도넛 하나요.
w die Bulette|die Frikadelle|고기 완자|음식|Bulette mit Senf.|겨자 곁들인 고기 완자요.
w die Stulle|das belegte Brot|샌드위치, 빵 한 쪽|음식|Ick nehm 'ne Stulle mit.|샌드위치 하나 챙겨 가.
w der Kiez|das Viertel|우리 동네|생활|Dit is mein Kiez.|여기가 우리 동네야.
w der Späti|der Spätkauf|밤늦게까지 여는 가게|생활|Holste wat vom Späti?|슈페티에서 뭐 좀 사 올래?
w die Molle|das Glas Bier|맥주 한 잔|음식|Eene Molle, bitte.|맥주 한 잔이요.
w schnieke|schick|멋진, 말쑥한|기본|Du siehst schnieke aus.|너 멋져 보인다.
w kieken|gucken|보다|기본|Kiek ma!|봐 봐!
p Na, allet jut?|Na, alles gut?|어, 잘 지내?|친구끼리 인사
p Kiek ma eena an!|Sieh mal einer an!|이것 좀 보게!|놀라거나 감탄할 때
p Da kannste nich meckern.|Das ist wirklich gut.|흠잡을 데가 없네.|베를린식 최고의 칭찬
p Ditte is ja 'n Ding!|Das ist ja unglaublich!|이거 대단한데!|놀랐을 때
p Mach ma halblang!|Übertreib nicht!|적당히 해!|과장하는 사람에게
p Wat kost'n dit?|Was kostet das?|이거 얼마예요?|가게에서
p Jenau!|Genau!|맞아!|동의할 때
p Tschüssikowski!|Tschüss!|안녕, 잘 가!|장난스럽게 헤어질 때
d 🌙|크로이츠베르크 슈페티에서
t Na, wat darf's sein?|자, 뭐 드려요?
m Na! Zwee Club-Mate, bitte.|안녕하세요! 클럽 마테 두 병이요.
t Kalt oder aus'm Regal?|찬 거요, 선반에 있는 거요?
m Kalt. Habta ooch Schrippen?|찬 거요. 작은 빵도 있어요?
t Nee, um die Zeit nich mehr.|아뇨, 이 시간엔 없어요.
m Jut. Wat kost'n dit?|좋아요. 얼마예요?
t Fünf Euro. Pfand is dabei.|오 유로요. 병 보증금 포함이에요.
m Kann man nich meckern. Tschüss!|좋네요. 안녕히 계세요!
g ① g가 j로|낱말 앞의 <b>g</b>를 <b>j</b>처럼 읽어요.
e janz jut|ganz gut|꽤 좋은
e jestern|gestern|어제
g ② ei → ee, au → oo|모음이 길어져요.
e keene Ahnung|keine Ahnung|몰라
e ick ooch|ich auch|나도
g ③ s가 t로|<b>das, was, alles</b>의 끝이 t로 바뀌어요.
e wat|was|무엇
e allet|alles|모두
`);
  R("r-hh", { area: true, flag: "⚓", name: "함부르크 독일어", where: "함부르크", bg: "#E3ECFB", tag: "Moin! 항구 도시의 짧고 시원한 말", card: "Moin Moin! 함부르크의 단어·표현·대화", note: "말수는 적어도 뜻은 분명해요!" }, `
w moin|hallo|안녕 · 하루 종일|기본|Moin, wie geht's?|안녕, 잘 지내?
w das Fischbrötchen|das Brötchen mit Fisch|생선 샌드위치|음식|Ein Fischbrötchen mit Matjes.|청어 샌드위치 하나요.
w das Franzbrötchen|die Zimtschnecke|프란츠브뢰트헨 · 계피 빵|음식|Kaffee und Franzbrötchen, bitte.|커피와 계피 빵이요.
w das Rundstück|das Brötchen|작은 빵|음식|Zwei Rundstücke, bitte.|작은 빵 두 개요.
w das Alsterwasser|das Radler|맥주와 레모네이드|음식|Ein Alster, bitte.|알스터 한 잔이요.
w der Labskaus|der Eintopf aus Rindfleisch und Kartoffeln|랍스카우스 · 선원들의 고기 감자 요리|음식|Labskaus mit Spiegelei.|달걀프라이 얹은 랍스카우스.
w schnacken|sich unterhalten|수다 떨다|기본|Wir schnacken nachher.|이따 얘기하자.
w lütt|klein|작은|기본|Der Lütte schläft.|꼬마가 자.
w die Deern|das Mädchen|여자아이, 아가씨|사람|Na, mien Deern?|안녕, 아가씨?
w der Buttje|der kleine Junge|꼬마 녀석|사람|Der Buttje spielt am Hafen.|꼬마가 항구에서 놀아.
w das Schietwetter|das schlechte Wetter|궂은 날씨|생활|Schietwetter, aber egal.|날씨 궂지만 상관없어.
w der Friesennerz|die gelbe Regenjacke|노란 비옷|생활|Zieh den Friesennerz an!|노란 비옷 입어!
w dröge|trocken / langweilig|건조한, 지루한|기본|Der Film war dröge.|영화가 지루했어.
w plietsch|klug|똘똘한|기본|Du bist ja plietsch!|너 똘똘하구나!
p Moin!|Hallo! / Guten Tag!|안녕하세요!|아침이든 밤이든
p Tschüss, ne?|Tschüss!|잘 가, 응?|헤어질 때
p Da nich für.|Keine Ursache.|별말씀을요.|고맙다는 말에
p Jo.|Ja.|응.|짧게 대답할 때
p Wat mutt, dat mutt.|Was sein muss, muss sein.|할 건 해야지.|하기 싫어도 해야 할 때
p Sutje, sutje!|Immer mit der Ruhe!|천천히, 천천히!|서두르는 사람에게
p Nu mal Butter bei die Fische!|Komm zur Sache!|본론을 말해 봐!|돌려 말하는 사람에게
p Kann man machen.|Das ist eine gute Idee.|괜찮은데.|북쪽식 찬성
d 🐟|함부르크 어시장에서
t Moin! Wat darf's sein?|안녕하세요! 뭐 드려요?
m Moin! Ein Fischbrötchen mit Matjes, bitte.|안녕하세요! 청어 샌드위치 하나요.
t Mit Zwiebeln?|양파 넣어요?
m Jo, gern.|네, 좋아요.
t Schietwetter heute, ne?|오늘 날씨 궂네요, 그렇죠?
m Stimmt, aber ich hab 'nen Friesennerz.|맞아요, 그래도 노란 비옷이 있어요.
t Plietsch! Macht vier Euro.|똘똘하네! 사 유로예요.
m Danke! — Da nich für, ne?|고마워요! "별말씀을", 이렇게 말하죠?
g ① 말끝의 ne?|<b>nicht wahr?</b>를 줄여 맞장구를 구해요.
e Schön hier, ne?|Schön hier, nicht wahr?|여기 좋지?
g ② s-t, s-p를 그대로|나이 든 분들은 '슈트' 대신 <b>스트</b>로 읽어요.
e spitzer Stein · 스피처 스타인|spitzer Stein · 슈피처 슈타인|뾰족한 돌
g ③ 저지 독일어에서 온 말|옛 북쪽 말 <b>Platt</b>이 섞여 있어요.
e dat|das|그것
e lütt|klein|작은
`);
  R("r-kln", { area: true, flag: "🎭", name: "쾰른 독일어", where: "쾰른", bg: "#FDE2E2", tag: "Alaaf! 카니발의 도시", card: "Et hätt noch immer jot jejange! 쾰른의 단어·표현·대화", note: "쾰슈는 말 이름이자 맥주 이름이에요!" }, `
w dat|das|그것|기본|Dat is lecker.|그거 맛있어.
w jot|gut|좋은|기본|Alles jot?|다 좋아?
w et|es|그것이|기본|Et rähnt.|비가 와.
w kölsch|kölnisch|쾰른의, 쾰슈 말|기본|Mir spreche Kölsch.|우리는 쾰슈를 써요.
w das Kölsch|das helle Kölner Bier|쾰슈 맥주 · 작은 잔|음식|Noch e Kölsch, bitte!|쾰슈 한 잔 더요!
w der Köbes|der Kellner im Brauhaus|양조장 식당 종업원|사람|Der Köbes bringt noch eins.|종업원이 한 잔 더 가져와요.
w das Röggelchen|das Roggenbrötchen|호밀 빵|음식|Röggelche met Kies.|호밀 빵에 치즈요.
w der halve Hahn|das Roggenbrötchen mit Käse|반쪽 수탉. 사실은 치즈 빵!|음식|Ein halver Hahn, bitte.|할버 한 하나요.
w Himmel un Ääd|Kartoffeln mit Apfelmus und Blutwurst|하늘과 땅 · 사과와 감자 요리|음식|Ich nehme Himmel un Ääd.|저는 하늘과 땅으로 할게요.
w die Kamelle|die Bonbons|사탕 · 카니발 때 던져요|생활|Kamelle! Kamelle!|사탕! 사탕!
w das Bützchen|das Küsschen|가벼운 뽀뽀|생활|E Bützche op de Back.|볼에 뽀뽀 한 번.
w der Jeck|der Karnevalsnarr|카니발 광대, 별난 사람|사람|Jeder Jeck is anders.|별난 사람도 다 제각각이야.
w das Veedel|das Viertel|우리 동네|생활|Dat is mie Veedel.|여기가 우리 동네야.
w die Pänz|die Kinder|아이들|사람|De Pänz spille drusse.|아이들이 밖에서 놀아.
p Kölle Alaaf!|Hoch lebe Köln!|쾰른 만세!|카니발 구호
p Et es wie et es.|Es ist, wie es ist.|다 그런 거지.|쾰른 십계명 첫째
p Et kütt wie et kütt.|Es kommt, wie es kommt.|올 일은 오게 돼 있어.|걱정하는 친구에게
p Et hätt noch immer jot jejange.|Es ist noch immer gut gegangen.|늘 잘 풀렸잖아.|마음 놓으라고 할 때
p Drink doch ene met!|Trink doch einen mit!|한잔 같이해요!|혼자 온 사람에게
p Tschö!|Tschüss!|안녕!|헤어질 때
p Wat wellste maache?|Was willst du machen?|어쩌겠어?|어쩔 수 없을 때
p Maach et jot!|Mach's gut!|잘 지내!|헤어질 때
d 🍻|쾰른 양조장 식당에서
t Tach! E Kölsch?|안녕하세요! 쾰슈 한 잔?
m Ja, bitte. Und einen halven Hahn.|네. 할버 한도 하나요.
t Dat is ävver kein Hähnchen, ne?|그거 닭고기 아닌 거 알죠?
m Ich weiß, Käse! Dat is lecker.|알아요, 치즈죠! 맛있어요.
t Jot! Biste zum Karneval he?|좋아요! 카니발 보러 왔어요?
m Ja! Ich möchte Kamelle fangen.|네! 사탕 받고 싶어요.
t Dann rof laut: Alaaf!|그럼 크게 외쳐요: 알라프!
m Kölle Alaaf!|쾰른 만세!
g ① g가 j로|낱말 앞의 <b>g</b>가 <b>j</b>로 바뀌어요.
e jot|gut|좋은
e jonn|gehen|가다
g ② -chen 대신 -che|작은 것을 말할 때 n이 빠져요.
e e Bützche|ein Küsschen|뽀뽀
g ③ 하는 중이에요: am|<b>am + 동사</b>로 지금 하는 일을 말해요.
e Ich bin am Kochen.|Ich koche gerade.|요리하는 중이야
e Et is am rähne.|Es regnet gerade.|비가 오는 중이야
`);
})();
/* ===== 단어 더 ===== */
REGION_MORE("r-by", `
die Weißwurst|die weiße Kalbswurst|흰 소시지|음식|Weißwurst mit süßem Senf.|달콤한 겨자 곁들인 흰 소시지.
der Radi|der Rettich|무|음식|Radi zum Bier.|맥주에 무 안주.
der Leberkas|der Fleischkäse|레버케제 · 구운 고기 반죽|음식|A Leberkassemmel, bitte.|레버케제 샌드위치 하나요.
das Reherl|der Pfifferling|꾀꼬리버섯|음식|Reherl mit Knödel.|경단 곁들인 꾀꼬리버섯.
der Erdapfel|die Kartoffel|감자|음식|Erdäpfel aus'm Garten.|텃밭에서 난 감자.
der Topfen|der Quark|부드러운 생치즈|음식|A Topfenstrudel, bitte.|치즈 슈트루델 하나요.
die Lederhosn|die Lederhose|가죽 반바지|생활|Er tragt a Lederhosn.|그는 가죽 바지를 입었어.
das Haferl|der Becher|머그잔|생활|A Haferl Kaffee.|커피 한 잔.
der Spezi|der gute Freund|단짝 친구|사람|Des is mei Spezi.|얘는 내 단짝이야.
heid|heute|오늘|기본|Heid is schee.|오늘 날씨 좋다.
moang|morgen|내일|기본|Bis moang!|내일 봐!
schee|schön|예쁜, 좋은|기본|Mei, is des schee!|와, 예쁘다!
kloa|klein|작은|기본|A kloans Bier.|작은 맥주 하나.
gscheid|klug, richtig|똑똑한, 제대로|기본|Iss gscheid!|제대로 먹어!
dahoam|daheim|집에|기본|I bin dahoam.|나 집이야.
ratschen|plaudern|수다 떨다|기본|Mia ratschen a bisserl.|우리 수다 좀 떨게.
`);
REGION_MORE("r-bln", `
die Currywurst|die Bratwurst mit Currysoße|커리부어스트|음식|Eene Currywurst mit Pommes.|커리부어스트랑 감자튀김이요.
dit Eisbein|das gekochte Schweinebein|아이스바인 · 삶은 돼지 다리|음식|Eisbein mit Sauerkraut.|양배추 절임 곁들인 아이스바인.
die Berliner Weiße|das Weißbier mit Sirup|베를리너 바이세 · 시럽 맥주|음식|Rot oder jrün?|빨간 시럽, 초록 시럽?
die Jöre|das Kind, das freche Mädchen|말괄량이, 꼬마|사람|So 'ne freche Jöre!|정말 말괄량이네!
der Kumpel|der Freund|친구|사람|Dit is mein Kumpel.|얘는 내 친구야.
die Olle / der Olle|die Partnerin / der Partner|우리 집사람, 바깥양반|사람|Meene Olle kocht jut.|우리 집사람 요리 잘해.
die Öffis|Bus und Bahn|대중교통|교통|Nimm lieber die Öffis.|대중교통이 나아.
der Ring|die Ringbahn|순환 전철|교통|Mit'm Ring sind's zehn Minuten.|순환선으로 십 분이야.
die Laube|das Gartenhäuschen|텃밭 오두막|생활|Wochenende in der Laube.|주말은 텃밭 오두막에서.
der Hinterhof|der Hof hinter dem Haus|뒷마당|생활|Dit Café is im Hinterhof.|그 카페는 뒷마당에 있어.
die Schnauze|der Mund|입, 말투|생활|Berliner Schnauze, aber Herz.|말투는 거칠어도 마음은 따뜻해.
loofen|laufen|걷다, 뛰다|기본|Wir loofen nach Hause.|우리는 집에 걸어가.
koofen|kaufen|사다|기본|Ick koof mir 'n Eis.|나 아이스크림 살래.
kleen|klein|작은|기본|Meine kleene Schwester.|내 여동생.
knorke|toll|끝내주는 · 옛말|기본|Dit is knorke!|끝내준다!
nüscht|nichts|아무것도|기본|Ick weeß nüscht.|난 아무것도 몰라.
`);
REGION_MORE("r-hh", `
die Scholle|der Plattfisch|가자미|음식|Scholle mit Speck.|베이컨 곁들인 가자미.
der Matjes|der junge Hering|절인 청어|음식|Matjes mit Zwiebeln.|양파 곁들인 청어.
der Krabbensalat|der Salat mit Nordseekrabben|북해 새우 샐러드|음식|Krabbensalat auf Brot.|빵에 얹은 새우 샐러드.
der Grünkohl|der Winterkohl|그륀콜 · 겨울 케일 요리|음식|Grünkohl mit Wurst.|소시지 곁들인 그륀콜.
die Rote Grütze|das Beerendessert|빨간 베리 디저트|음식|Rote Grütze mit Sahne.|크림 얹은 베리 디저트.
der Pharisäer|der Kaffee mit Rum und Sahne|럼 크림 커피|음식|Einen Pharisäer, bitte.|럼 크림 커피 한 잔이요.
der Hafen|der Hafen|항구|생활|Wir gehen an den Hafen.|항구로 가자.
der Deich|der Damm am Meer|바닷가 둑|생활|Schafe stehen auf dem Deich.|둑 위에 양들이 있어.
die Barkasse|das kleine Hafenboot|항구 유람선|교통|Die Barkasse fährt um drei.|유람선은 세 시에 떠나.
die Buddel|die Flasche|병|생활|Eine Buddel Wasser.|물 한 병.
der Schietkram|der Mist, der Ärger|성가신 일|생활|So 'n Schietkram!|에이, 성가셔!
der Fischmarkt|der Fischmarkt|일요일 어시장|생활|Um fünf auf den Fischmarkt!|다섯 시에 어시장으로!
de Jung|der Junge|남자아이, 녀석|사람|Na, mien Jung?|안녕, 녀석?
klönen|plaudern|수다 떨다|기본|Wir klönen bei Tee.|차 마시며 수다 떨어.
kieken|gucken|보다|기본|Kiek mal, ein Schiff!|봐, 배야!
büschen|ein bisschen|조금|기본|Büschen kalt heute.|오늘 좀 춥네.
sabbeln|viel reden|떠들다|기본|Der sabbelt den ganzen Tag.|쟤는 온종일 떠들어.
`);
REGION_MORE("r-kln", `
der Rievkooche|der Kartoffelpuffer|감자전|음식|Rievkooche met Apfelmus.|사과 소스 곁들인 감자전.
der Sauerbraten|der marinierte Rinderbraten|자우어브라텐 · 새콤한 소고기|음식|Sauerbraten mit Rosinen.|건포도 넣은 자우어브라텐.
de Flönz|die Blutwurst|쾰른식 피순대|음식|Flönz met Zwiebele.|양파 곁들인 피순대.
der Berliner|der Krapfen|잼 도넛 · 카니발 간식|음식|Zu Karneval gibt's Berliner.|카니발에는 잼 도넛을 먹어.
die Strüßjer|die Blumensträußchen|꽃다발 · 카니발 때 나눠 줘요|생활|Strüßjer für die Damen!|숙녀분들께 꽃다발!
der Zoch|der Karnevalszug|카니발 행렬|생활|D'r Zoch kütt!|행렬이 온다!
der Rosenmontag|der Karnevalsmontag|장미의 월요일 · 카니발 절정|생활|Rosenmontag haben wir frei.|장미의 월요일은 쉬는 날이야.
der Dom|der Kölner Dom|쾰른 대성당|생활|Der Dom ist unser Zuhause.|대성당은 우리의 고향이야.
der Rhing|der Rhein|라인강|생활|Mer jonn am Rhing spaziere.|라인강을 산책하자.
et Büdche|der Kiosk|동네 매점|생활|Ich jonn nohm Büdche.|매점 다녀올게.
et Mädche|das Mädchen|여자아이|사람|Et Mädche laach.|여자아이가 웃어.
der Jung|der Junge|남자아이|사람|Der Jung es sechs.|그 남자아이는 여섯 살이야.
lecker|lecker, hübsch|맛있는, 예쁜|기본|E lecker Kölsch!|맛있는 쾰슈!
kütt|kommt|오다|기본|Wä kütt met?|누가 같이 가?
hück|heute|오늘|기본|Hück es schön Wedder.|오늘 날씨 좋다.
morje|morgen|내일, 아침|기본|Bes morje!|내일 봐!
klaafe|plaudern|수다 떨다|기본|Mer klaafe e bessche.|우리 수다 좀 떨어.
`);
