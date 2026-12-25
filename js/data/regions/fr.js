/* 나라·지역별 프랑스어 — 코트디부아르 · 세네갈 · 남프랑스 (벨기에·스위스·퀘벡은 fr/) */
(function () {
  const R = (key, m, t) => REGION(key, Object.assign({ lc: "fr", std: "🇫🇷", stdName: "프랑스" }, m), t);
  R("r-ci", { flag: "🇨🇮", name: "코트디부아르 프랑스어", where: "코트디부아르", lang: "fr-CI", bg: "#FCE8D8", tag: "On dit quoi? 아비장 거리의 말, 누시", card: "On est ensemble! 아비장의 단어·표현·대화", note: "누시(nouchi)라는 거리 말이 많이 섞여요!" }, `
w la go|la fille / la copine|여자아이, 여자 친구|사람|C'est ma go.|내 여자 친구야.
w le gars|le garçon / le copain|남자아이, 친구|사람|Mon gars, viens voir.|친구야, 와서 봐.
w la tantie|la dame|아주머니 (다정하게)|사람|Bonjour tantie !|안녕하세요, 아주머니!
w le vieux père|l'aîné respecté|형님 (존중하는 말)|사람|Merci, vieux père.|고마워요, 형님.
w le maquis|le petit restaurant en plein air|마키 (야외 동네 식당)|음식|On mange au maquis ce soir.|오늘 저녁은 마키에서 먹자.
w l'attiéké|la semoule de manioc|아티에케 (카사바로 만든 쿠스쿠스)|음식|Attiéké poisson, s'il vous plaît.|생선 아티에케 주세요.
w l'alloco|les bananes plantains frites|알로코 (튀긴 바나나)|음식|J'adore l'alloco.|나는 알로코를 정말 좋아해.
w le garba|l'attiéké au thon frit|가르바 (참치 튀김 아티에케)|음식|Un garba bien pimenté.|아주 매운 가르바 하나요.
w le gbaka|le minibus|그바카 (작은 버스)|교통|Le gbaka est plein.|그바카가 꽉 찼어.
w le woro-woro|le taxi collectif|합승 택시|교통|On prend un woro-woro.|합승 택시 타자.
w s'enjailler|s'amuser|신나게 놀다|생활|On va s'enjailler ce soir.|오늘 밤 신나게 놀 거야.
w le môgô|le gars / la personne|녀석, 사람|사람|Ce môgô est gentil.|그 녀석 착해.
w yako|courage, désolé|힘내세요, 안됐어요|말투|Yako, ça va aller.|힘내요, 괜찮아질 거예요.
p On dit quoi ?|Quoi de neuf ?|별일 없어?|친구끼리 인사
p On est ensemble.|À bientôt, je suis avec toi.|또 봐, 우리는 함께야.|헤어질 때나 응원할 때
p Y a pas de souci.|Pas de problème.|문제없어.|부탁을 들어줄 때
p Yako !|Courage ! / Désolé !|힘내요!|아프거나 슬픈 사람에게
p Bonne arrivée !|Bienvenue !|잘 왔어요!|손님을 맞을 때
p C'est comment ?|Comment ça va ?|어때, 잘 지내?|인사할 때
p Faut venir manger !|Viens manger avec nous !|와서 같이 먹어요!|먹다가 아는 사람을 보면
p Pardon, faut diminuer.|Baissez le prix, s'il vous plaît.|좀 깎아 주세요.|시장에서
d 🍌|아비장 마키에서
t Bonne arrivée ! C'est comment ?|잘 왔어요! 잘 지내요?
m Ça va bien, tantie. Et vous ?|잘 지내요, 아주머니. 아주머니는요?
t Ça va. Tu manges quoi ?|잘 지내지. 뭐 먹을래?
m Un attiéké poisson, s'il vous plaît.|생선 아티에케 하나 주세요.
t Avec piment ?|고추 넣어?
m Un peu seulement. Et de l'alloco aussi.|조금만요. 알로코도요.
t Y a pas de souci. Assieds-toi.|문제없지. 앉아요.
m Merci. On est ensemble !|고맙습니다. 최고예요!
g ① 관사가 가끔 빠져요|편하게 말할 때 <b>le, la</b>를 자주 생략해요.
e Je veux attiéké.|Je veux de l'attiéké.|아티에케 먹고 싶어
e Il a gagné travail.|Il a trouvé un travail.|그는 일자리를 구했어
g ② faut = ~해요, ~하세요|부탁이나 명령을 <b>faut</b>로 부드럽게 말해요.
e Faut venir.|Viens, s'il te plaît.|이리 와요
e Faut pas t'inquiéter.|Ne t'inquiète pas.|걱정하지 마
g ③ 말끝의 là, dêh|말맛을 살리는 짧은 말이에요.
e C'est bon dêh !|C'est vraiment bon !|진짜 맛있다!
e Le gars-là|Ce garçon|그 애
`);
  R("r-sn", { flag: "🇸🇳", name: "세네갈 프랑스어", where: "세네갈", lang: "fr-SN", bg: "#E3F4EA", tag: "Teranga! 월로프어와 섞어 쓰는 말", card: "Nanga def? 다카르의 단어·표현·대화", note: "인사와 감탄은 월로프어로 자주 해요!" }, `
w la teranga|l'hospitalité|손님맞이, 환대 (월로프어)|생활|Le Sénégal, pays de la teranga.|환대의 나라 세네갈.
w le thiéboudienne|le riz au poisson|체부젠 (생선 밥)|음식|Le thiéboudienne est prêt.|체부젠이 다 됐어요.
w le yassa|le poulet aux oignons et au citron|야사 (양파 레몬 닭고기)|음식|Un yassa poulet, s'il vous plaît.|닭고기 야사 주세요.
w le bissap|le jus d'hibiscus|비삽 (히비스커스 음료)|음식|Un verre de bissap bien frais.|시원한 비삽 한 잔이요.
w l'attaya|le thé à la menthe|아타야 (세 번 우려 마시는 차)|음식|On prend l'attaya après le repas.|밥 먹고 나서 아타야를 마셔요.
w le car rapide|le minibus coloré|알록달록한 작은 버스|교통|Le car rapide passe ici.|작은 버스가 여기를 지나가요.
w la dibiterie|la grillade de rue|양고기 구이집|음식|On va à la dibiterie ?|고기 구이집 갈까?
w l'essencerie|la station-service|주유소|교통|L'essencerie est fermée.|주유소가 닫았어요.
w le boubou|la grande robe traditionnelle|부부 (품이 넓은 전통 옷)|생활|Ton boubou est magnifique.|네 부부 정말 멋지다.
w le toubab|l'Européen|유럽 사람 (월로프어)|사람|Les enfants crient « toubab ! »|아이들이 "투밥!" 하고 불러요.
w le talibé|l'élève d'école coranique|쿠란 학교 학생|사람|C'est un ancien talibé.|그는 예전에 쿠란 학교 학생이었어요.
w la tabaski|la fête du mouton|타바스키 (양을 나누는 명절)|생활|Bonne fête de Tabaski !|즐거운 타바스키 보내세요!
w waaw|oui|네 (월로프어)|말투|Waaw, c'est ça.|네, 맞아요.
w déédéét|non|아니요 (월로프어)|말투|Déédéét, merci.|아니요, 괜찮아요.
p Nanga def ?|Comment vas-tu ?|잘 지내요?|월로프어 인사
p Maa ngi fi.|Je vais bien.|잘 지내요 (나 여기 있어요).|nanga def의 대답
p Jërëjëf !|Merci !|고마워요!|월로프어 감사
p Salamaléikoum !|Bonjour !|안녕하세요!|들어가며 인사할 때
p Kaay lekk !|Viens manger !|와서 먹어요!|식사에 초대할 때
p Ba beneen !|À la prochaine !|다음에 봐요!|헤어질 때
p Ça va, la famille ?|Comment va ta famille ?|가족들도 잘 지내요?|인사 다음에 꼭 물어요
p Inch'Allah.|Si tout va bien.|그렇게 되길요.|계획을 말할 때
d 🍚|다카르 친구 집에서
t Salamaléikoum ! Nanga def ?|안녕하세요! 잘 지내요?
m Maa ngi fi, merci. Et la famille ?|잘 지내요, 고마워요. 가족들은요?
t Tout le monde va bien. Kaay lekk !|모두 잘 지내요. 와서 먹어요!
m Ça sent bon ! C'est quoi ?|냄새 좋네요! 뭐예요?
t Du thiéboudienne. On mange tous ensemble.|체부젠이에요. 다 같이 먹어요.
m C'est délicieux ! Jërëjëf !|정말 맛있어요! 고마워요!
t Après, on prend l'attaya.|이따가 아타야도 마셔요.
m Avec plaisir. Vive la teranga !|좋아요. 세네갈의 환대 최고예요!
g ① 월로프어와 섞어요|인사, 감사, 감탄은 월로프어로 하고 내용은 프랑스어로 해요.
e Waaw, d'accord.|Oui, d'accord.|네, 좋아요
e Jërëjëf, à demain.|Merci, à demain.|고마워요, 내일 봐요
g ② 인사가 길어요|바로 용건을 말하지 않고 건강, 가족, 일을 차례로 물어요.
e Et la santé ?|Tu vas bien ?|건강은요?
e Et le travail ?|Le travail se passe bien ?|일은 잘돼요?
g ③ r을 굴려요|프랑스 목소리 r 대신 혀끝을 굴려요.
e merci [메르시]|merci [메흐시]|고마워요
`);
  R("r-mrs", { flag: "🌻", name: "남프랑스 말 (마르세유)", where: "남프랑스", lang: "fr-FR", bg: "#FDF3CF", tag: "Peuchère! 햇볕 같은 남쪽 말", card: "Oh fan! 마르세유의 단어·표현·대화", stdName: "파리", note: "끝소리까지 또박또박 읽어서 듣기 편해요!" }, `
w le pitchoun / la pitchoune|le petit enfant|꼬마, 아이|사람|Viens là, pitchoun !|이리 온, 꼬마야!
w le minot|l'enfant|아이|사람|Les minots jouent au ballon.|아이들이 공놀이를 해.
w le cagnard|le soleil brûlant|쨍쨍한 햇볕|생활|Quel cagnard aujourd'hui !|오늘 햇볕 정말 뜨겁다!
w la chocolatine|le pain au chocolat|초콜릿 빵 (남서쪽 말)|음식|Deux chocolatines, s'il vous plaît.|초콜릿 빵 두 개요.
w le pastaga|le pastis|파스티스 (아니스 술)|음식|On boit un pastaga ?|파스티스 한잔할까?
w l'aïoli|la mayonnaise à l'ail|아이올리 (마늘 소스)|음식|Le vendredi, c'est aïoli.|금요일은 아이올리 먹는 날이야.
w la poche|le sac en plastique|비닐봉지 (남서쪽 말)|생활|Vous voulez une poche ?|봉지 드릴까요?
w le mistral|le vent du nord|미스트랄 (차가운 북풍)|생활|Le mistral souffle fort.|미스트랄이 세게 불어.
w s'escagasser|se fatiguer|애쓰다, 지치다|기본|T'escagasse pas !|너무 애쓰지 마!
w emboucaner|embêter / sentir mauvais|귀찮게 하다, 냄새나다|기본|Arrête de m'emboucaner.|나 좀 그만 귀찮게 해.
w fada|un peu fou|좀 별난, 엉뚱한|기본|Il est fada, celui-là !|쟤 참 엉뚱하다!
w dégun|personne|아무도|기본|Il y a dégun.|아무도 없어.
w la pétanque|les boules|페탕크 (쇠공 놀이)|생활|On fait une pétanque ?|페탕크 한판 할까?
p Peuchère !|Le pauvre !|아이고, 안됐다!|안쓰러울 때
p Oh fan !|Oh là là !|세상에!|놀랐을 때
p Té, vé !|Tiens, regarde !|어, 저것 봐!|눈에 띄는 게 있을 때
p Boudu !|Mon Dieu !|어머나!|놀랐을 때 (툴루즈)
p C'est tarpin bon !|C'est très bon !|진짜 맛있다!|마르세유식 '아주'
p On craint dégun !|On n'a peur de personne !|우린 아무도 안 무서워!|마르세유 사람들의 구호
p Adieu !|Salut !|안녕!|남서쪽에서는 만날 때도 써요
p Zou, on y va !|Allez, on y va !|자, 가자!|출발할 때
d 🌊|마르세유 항구에서
t Oh, Mina ! Quel cagnard, hein ?|어, 미나! 햇볕 진짜 뜨겁지?
m Oh fan, oui ! On cherche un peu d'ombre ?|세상에, 그러게! 그늘 좀 찾을까?
t Zou, à la terrasse là-bas.|자, 저기 테라스로 가자.
m Il y a dégun, parfait !|아무도 없네, 딱 좋다!
t Tu veux goûter l'aïoli ?|아이올리 먹어 볼래?
m Avec plaisir. Hmm, c'est tarpin bon !|좋아. 음, 진짜 맛있다!
t Après, on fait une pétanque ?|이따가 페탕크 할까?
m Oui ! Mais je joue mal, peuchère !|응! 근데 나 못해, 어쩌지!
g ① 끝의 e도 읽어요|파리에서는 안 읽는 <b>e</b>를 살짝 붙여 읽어요.
e une rose [윈느 로즈]|une rose [윈 호즈]|장미 한 송이
g ② 콧소리에 ㅇ 받침|<b>in, on</b> 뒤에 ㅇ 소리가 들려요.
e demain [드멩]|demain [드맹 (콧소리)]|내일
e le pain [르 펭]|le pain [르 팽 (콧소리)]|빵
g ③ tarpin = 아주|<b>très</b> 자리에 넣어요.
e Il fait tarpin chaud.|Il fait très chaud.|아주 더워
`);
})();
