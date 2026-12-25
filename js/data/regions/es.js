/* 나라별 스페인어 — 아르헨티나 · 콜롬비아 · 칠레 · 페루 · 쿠바 (멕시코는 es/mexico.js) */
(function () {
  const R = (key, m, t) => REGION(key, Object.assign({ lc: "es", std: "🇪🇸", stdName: "스페인" }, m), t);
  R("r-arg", { flag: "🇦🇷", name: "아르헨티나 스페인어", where: "아르헨티나", lang: "es-AR", bg: "#E1EFFB", tag: "¡Che! tú 대신 vos를 쓰는 말", card: "¿Todo bien, che? 부에노스아이레스의 단어·표현·대화", note: "우루과이에서도 거의 같은 말을 써요!" }, `
w vos|tú|너|기본|¿Y vos cómo te llamás?|너는 이름이 뭐야?
w el colectivo / el bondi|el autobús|버스|교통|El bondi no viene más.|버스가 도무지 안 와.
w el subte|el metro|지하철|교통|Vamos en subte.|지하철로 가자.
w la heladera|el frigorífico / la nevera|냉장고|생활|Poné la leche en la heladera.|우유는 냉장고에 넣어.
w la remera|la camiseta|티셔츠|생활|Me compré una remera blanca.|흰 티셔츠 하나 샀어.
w la pollera|la falda|치마|생활|Qué linda pollera.|치마 예쁘다.
w la plata|el dinero|돈|생활|No tengo plata.|나 돈 없어.
w el laburo|el trabajo|일, 직장|생활|Salgo del laburo a las seis.|여섯 시에 퇴근해.
w el departamento|el piso|아파트|생활|Vive en un departamento chico.|그는 작은 아파트에 살아.
w la palta|el aguacate|아보카도|음식|Una tostada con palta.|아보카도 토스트 하나요.
w la frutilla|la fresa|딸기|음식|Helado de frutilla, por favor.|딸기 아이스크림 주세요.
w la medialuna|el cruasán|메디아루나 (작고 달콤한 크루아상)|음식|Un café con dos medialunas.|커피랑 메디아루나 두 개요.
w la birra|la cerveza|맥주|음식|¿Tomamos una birra?|맥주 한잔할까?
w el pibe / la piba|el chico / la chica|아이, 젊은이|사람|Ese pibe juega bien.|저 애 잘한다.
w lindo|bonito|예쁜|기본|Qué lindo día.|날씨 참 좋다.
p ¡Che!|¡Oye!|야, 있잖아!|친구를 부르거나 말을 걸 때
p ¿Qué hacés?|¿Qué tal?|안녕, 뭐 해?|친구끼리 인사
p ¡Dale!|¡Vale!|좋아, 그래!|동의할 때 가장 많이 써요
p ¡Qué copado!|¡Qué guay!|멋지다!|마음에 들 때
p Está bárbaro.|Está genial.|아주 좋아.|칭찬할 때
p Ni idea.|Ni idea.|전혀 몰라.|모를 때
p ¿Tomamos unos mates?|¿Quedamos un rato?|마테차 마실래?|같이 쉬자고 할 때
p ¡Buenísimo!|¡Estupendo!|정말 잘됐다!|약속이 정해졌을 때
p Chau, nos vemos.|Adiós, hasta luego.|안녕, 또 봐.|헤어질 때
d 🧉|팔레르모 공원에서
t ¡Che, Mina! ¿Qué hacés?|야, 미나! 안녕!
m ¡Hola! Todo bien, ¿y vos?|안녕! 잘 지내, 너는?
t Todo tranqui. ¿Querés un mate?|평온해. 마테차 마실래?
m Dale. ¿Es muy amargo?|좋아. 많이 써?
t Un poco. Si querés, le pongo azúcar.|조금. 원하면 설탕 넣어 줄게.
m Así está bárbaro.|이대로 아주 좋아.
t ¿Venís el sábado al asado?|토요일 아사도 파티에 올래?
m ¡Buenísimo! Yo llevo las medialunas.|좋지! 내가 메디아루나 가져갈게.
g ① tú 대신 vos|동사 끝에 힘을 주고, -ar는 <b>-ás</b>, -er는 <b>-és</b>, -ir는 <b>-ís</b>가 돼요.
e vos hablás|tú hablas|너는 말해
e vos tenés|tú tienes|너는 가지고 있어
e vos sos|tú eres|너는 ~이야
g ② 명령도 달라요|동사원형에서 r을 빼고 끝에 힘을 주세요.
e Vení acá.|Ven aquí.|이리 와
e Mirá.|Mira.|봐
g ③ ll과 y는 '슈'|부에노스아이레스에서는 <b>ll, y</b>를 '슈'처럼 읽어요.
e yo [쇼]|yo [요]|나
e lluvia [슈비아]|lluvia [유비아]|비
`);
  R("r-co", { flag: "🇨🇴", name: "콜롬비아 스페인어", where: "콜롬비아", lang: "es-CO", bg: "#FDF3CF", tag: "¡Qué chévere! 또박또박 듣기 좋은 말", card: "¿Quiubo, parce? 보고타·메데인의 단어·표현·대화", note: "보고타 발음은 또렷해서 듣기 편해요!" }, `
w el tinto|el café solo|블랙커피 (스페인에선 레드와인)|음식|¿Me regala un tinto?|블랙커피 한 잔 주시겠어요?
w la arepa|la arepa|아레파 (옥수수빵)|음식|Arepa con queso, por favor.|치즈 아레파 주세요.
w el banano|el plátano|바나나|음식|Compré tres bananos.|바나나 세 개 샀어.
w la gaseosa|el refresco|탄산음료|음식|Una gaseosa bien fría.|아주 시원한 탄산음료 하나요.
w chévere|guay|멋진, 좋은|기본|¡Qué plan tan chévere!|정말 멋진 계획이다!
w el parcero / el parce|el colega|친구|사람|Él es mi parcero.|얘는 내 친구야.
w el pelado / la pelada|el chaval / la chavala|아이, 젊은이|사람|Los pelados juegan fútbol.|아이들이 축구를 해.
w el celular|el móvil|휴대폰|생활|Se me perdió el celular.|휴대폰을 잃어버렸어.
w el computador|el ordenador|컴퓨터|생활|Mi computador está lento.|내 컴퓨터가 느려.
w el carro|el coche|자동차|교통|Vamos en mi carro.|내 차로 가자.
w la buseta|el autobús pequeño|작은 버스|교통|La buseta pasa por acá.|작은 버스가 여기를 지나가.
w el trancón|el atasco|교통 체증|교통|Hay mucho trancón.|길이 많이 막혀.
w el apartamento|el piso|아파트|생활|Busco apartamento en Bogotá.|보고타에서 아파트를 구해요.
w rumbear|salir de fiesta|놀러 나가 춤추다|생활|El sábado vamos a rumbear.|토요일에 춤추러 가자.
p ¿Quiubo?|¿Qué tal?|안녕, 별일 없어?|친구끼리 인사
p ¡Qué chévere!|¡Qué guay!|정말 멋지다!|좋을 때
p ¿Me regala la cuenta?|¿Me trae la cuenta?|계산서 주시겠어요?|주문할 때 regalar를 써요
p Con mucho gusto.|De nada.|천만에요, 기꺼이요.|고맙다는 말에
p ¡Listo!|¡Vale!|좋아, 알았어!|확인할 때
p Qué pena con usted.|Perdone.|죄송해요.|예의 있게 사과할 때
p A la orden.|¿En qué puedo ayudarle?|무엇을 도와드릴까요?|가게에서
p ¡Hágale!|¡Venga!|그래, 해 봐요!|권하거나 동의할 때
d ☕|보고타 카페에서
t Buenas, a la orden.|안녕하세요, 무엇을 드릴까요?
m Buenas. ¿Me regala un tinto?|안녕하세요. 블랙커피 한 잔 주시겠어요?
t Claro que sí. ¿Algo de comer?|그럼요. 드실 것도요?
m Una arepa con queso, por favor.|치즈 아레파 하나 부탁해요.
t Listo. ¿Para llevar o para acá?|알겠습니다. 가져가세요, 여기서 드세요?
m Para acá. ¡Qué chévere este lugar!|여기서요. 여기 정말 멋지네요!
t Muchas gracias. Ya se lo traigo.|감사합니다. 금방 가져다드릴게요.
m Gracias, muy amable.|고마워요, 친절하시네요.
g ① 친한 사이에도 usted|보고타에서는 친구나 가족에게도 <b>usted</b>를 자주 써요.
e ¿Usted qué va a hacer?|¿Tú qué vas a hacer?|너 뭐 할 거야?
e Venga, parce.|Ven, colega.|이리 와, 친구
g ② -ito 대신 -ico|t로 끝나는 말에는 <b>-ico</b>를 붙여요.
e un momentico|un momentito|잠깐만
e un ratico|un ratito|잠시
g ③ vosotros 대신 ustedes|라틴아메리카 전체가 그래요.
e ¿Ustedes vienen?|¿Venís vosotros?|너희 와?
`);
  R("r-cl", { flag: "🇨🇱", name: "칠레 스페인어", where: "칠레", lang: "es-CL", bg: "#FBE3E3", tag: "¿Cachái? 빠르고 재미있는 말", card: "¿Cómo estái, po? 산티아고의 단어·표현·대화", note: "말이 빠르고 끝소리가 사라져서 처음엔 어려워요!" }, `
w cachar|entender|알아듣다, 이해하다|기본|No caché nada.|하나도 못 알아들었어.
w al tiro|ahora mismo|바로, 당장|기본|Vuelvo al tiro.|바로 돌아올게.
w fome|aburrido|지루한|기본|La película estuvo fome.|영화가 지루했어.
w bacán|guay|멋진|기본|Tu casa es bacán.|너희 집 멋지다.
w la polola / el pololo|la novia / el novio|여자·남자 친구|사람|Ella es mi polola.|이쪽은 내 여자 친구야.
w la guagua|el bebé|아기|사람|La guagua está durmiendo.|아기가 자고 있어.
w la palta|el aguacate|아보카도|음식|Un completo con palta.|아보카도 핫도그 하나요.
w el completo|el perrito caliente|콤플레토 (아보카도 핫도그)|음식|¿Comamos un completo?|콤플레토 먹을까?
w la once|la merienda|온세 (저녁 대신 먹는 차와 빵)|음식|Te invito a tomar once.|온세 먹으러 와.
w la micro|el autobús|버스|교통|La micro va llena.|버스가 꽉 찼어.
w la polera|la camiseta|티셔츠|생활|Me gusta tu polera.|네 티셔츠 예쁘다.
w la pega|el trabajo|일, 직장|생활|Tengo mucha pega.|일이 많아.
w la luca|mil pesos|천 페소|생활|Cuesta cinco lucas.|오천 페소야.
w el carrete|la fiesta|파티|생활|El carrete es en mi casa.|파티는 우리 집에서 해.
p ¿Cachái?|¿Entiendes?|알겠어?|말끝에 확인할 때
p Sí, po.|Sí, claro.|응, 그럼.|po는 pues의 줄임말이에요
p ¿Cómo estái?|¿Cómo estás?|잘 지내?|친구끼리 인사
p ¡Qué bacán!|¡Qué guay!|멋지다!|좋을 때
p Ya, po.|Venga, vale.|그래, 좋아.|동의하거나 재촉할 때
p ¿Qué onda?|¿Qué tal?|무슨 일이야?|친구에게
p Me da lata.|Me da pereza.|귀찮아.|하기 싫을 때
p Altiro voy.|Ahora mismo voy.|바로 갈게.|서두를 때
d 🌭|산티아고에서 친구와
t ¡Hola! ¿Cómo estái?|안녕! 잘 지내?
m Bien, po. ¿Y tú?|그럼, 잘 지내. 너는?
t Cansado, tengo mucha pega.|피곤해, 일이 많아.
m Qué lata. ¿Vamos por un completo?|힘들겠다. 콤플레토 먹으러 갈까?
t ¡Ya, po! Hay uno bacán acá cerca.|좋지! 근처에 멋진 데가 있어.
m ¿Queda lejos? No caché dónde.|멀어? 어딘지 못 알아들었어.
t No, al ladito. ¿Cachái el metro?|아니, 바로 옆이야. 지하철역 알지?
m ¡Ah, sí, po! Vamos al tiro.|아, 알지! 바로 가자.
g ① 끝이 -ái, -ís로|친구끼리 <b>tú</b>의 동사 끝이 바뀌어요.
e ¿Cómo estái?|¿Cómo estás?|잘 지내?
e ¿Qué querís?|¿Qué quieres?|뭐 원해?
g ② 말끝의 po|<b>pues</b>가 줄어서 말끝에 붙어요. 뜻은 '그럼, ~지'예요.
e No, po.|Que no.|아니라니까
e Vamos, po.|Venga, vamos.|가자, 응?
g ③ s가 사라져요|낱말 끝의 <b>s</b>를 거의 말하지 않아요.
e los niños [로 니뇨]|los niños [로스 니뇨스]|아이들
e gracias [그라시아]|gracias [그라씨아스]|고마워요
`);
  R("r-pe", { flag: "🇵🇪", name: "페루 스페인어", where: "페루", lang: "es-PE", bg: "#FCE8E1", tag: "케추아어가 스며든 리마의 말", card: "¡Habla, causa! 리마·쿠스코의 단어·표현·대화", note: "발음이 또렷해서 알아듣기 쉬운 편이에요!" }, `
w chévere|guay|멋진|기본|¡Qué chévere tu casa!|너희 집 멋지다!
w la chamba|el trabajo|일, 직장|생활|Voy a la chamba.|일하러 가.
w el causa / el pata|el colega|친구|사람|Es mi causa del colegio.|학교 때 친구야.
w la palta|el aguacate|아보카도 (케추아어에서)|음식|Pan con palta.|아보카도 빵이요.
w el choclo|el maíz|옥수수 (케추아어에서)|음식|Choclo con queso.|치즈 곁들인 옥수수요.
w el ceviche|el ceviche|세비체 (라임에 절인 생선)|음식|El ceviche se come al mediodía.|세비체는 점심에 먹어요.
w la chicha morada|el refresco de maíz morado|치차 모라다 (보라색 옥수수 음료)|음식|Una chicha morada, por favor.|치차 모라다 하나요.
w el chifa|el restaurante chino|페루식 중국집|음식|Hoy cenamos en el chifa.|오늘은 중국집에서 저녁 먹자.
w la combi|la furgoneta de pasajeros|승합 버스|교통|La combi para en la esquina.|승합 버스는 모퉁이에 서요.
w la chompa|el jersey|스웨터|생활|Ponte la chompa, hace frío.|스웨터 입어, 추워.
w la vereda|la acera|보도, 인도|생활|Camina por la vereda.|인도로 걸어.
w la cancha|el maíz tostado|볶은 옥수수|음식|Trae cancha para picar.|집어 먹게 볶은 옥수수 가져와.
w la yapa|el extra gratis|덤 (케추아어에서)|생활|¿Me da mi yapa, casera?|아주머니, 덤 좀 주세요!
w el casero / la casera|el tendero / la clienta|단골 (주인도 손님도)|사람|¡Pase, casera!|어서 오세요, 단골손님!
p ¡Habla, causa!|¿Qué tal, colega?|안녕, 친구!|친구끼리 인사
p ¡Ya, pe!|¡Venga, vale!|그래, 좋아!|pe는 pues의 줄임말이에요
p ¿Me da mi yapa?|¿Me da un poco más?|덤 좀 주세요.|시장에서
p ¡Qué rico!|¡Qué bueno!|맛있다!|먹을 때
p Al toque.|Ahora mismo.|바로, 금방.|빨리 하겠다고 할 때
p ¡Qué bacán!|¡Qué guay!|멋지다!|좋을 때
p Provecho.|Que aproveche.|맛있게 드세요.|식사하는 사람에게
p ¿Cuánto está, casera?|¿Cuánto cuesta?|얼마예요, 아주머니?|시장에서
d 🥑|쿠스코 시장에서
t ¡Pase, casera! ¿Qué va a llevar?|어서 오세요! 뭐 사실래요?
m Buenos días. ¿Cuánto están las paltas?|안녕하세요. 아보카도 얼마예요?
t Seis soles el kilo. Están ricas.|일 킬로에 육 솔이에요. 맛있어요.
m Deme un kilo, por favor.|일 킬로 주세요.
t Aquí tiene. ¿También choclo?|여기요. 옥수수도 드려요?
m Sí, dos. ¿Y mi yapa?|네, 두 개요. 덤은요?
t ¡Ya, pe! Una palta más para usted.|좋아요! 아보카도 하나 더요.
m ¡Qué chévere! Gracias, casera.|멋져요! 고마워요, 아주머니.
g ① 말끝의 pe, pues|부드럽게 강조하는 말이에요.
e Vamos, pe.|Venga, vamos.|가자, 응?
e Claro, pues.|Claro que sí.|당연하지
g ② 케추아어에서 온 말|산에서 온 말이 부엌에 많아요.
e la papa|la patata|감자
e el choclo|el maíz|옥수수
g ③ 작게, 다정하게 -ito|부탁할 때 자주 붙여요.
e un ratito nomás|solo un momento|잠깐만요
e ahorita vengo|ahora vengo|금방 올게요
`);
  R("r-cu", { flag: "🇨🇺", name: "쿠바 스페인어", where: "쿠바", lang: "es-CU", bg: "#E3ECFB", tag: "¿Qué bolá? 리듬을 타는 아바나의 말", card: "¡Asere! 아바나의 단어·표현·대화", note: "푸에르토리코·도미니카 말과 발음이 비슷해요!" }, `
w la guagua|el autobús|버스 (칠레에선 '아기'!)|교통|La guagua viene llena.|버스가 꽉 차서 와.
w el asere|el colega|친구|사람|Asere, ven acá.|친구야, 이리 와.
w la fruta bomba|la papaya|파파야|음식|Jugo de fruta bomba.|파파야 주스요.
w el congrí|el arroz con frijoles|콩그리 (콩밥)|음식|Pollo con congrí.|닭고기와 콩밥이요.
w la malanga|la malanga|말랑가 (토란 비슷한 뿌리)|음식|Frituras de malanga.|말랑가 튀김이요.
w el mojito|el mojito|모히토 (민트 칵테일)|음식|Dos mojitos, por favor.|모히토 두 잔이요.
w la paladar|el restaurante familiar|집에서 하는 작은 식당|음식|Cenamos en una paladar.|작은 가정 식당에서 저녁 먹었어.
w el almendrón|el coche antiguo|아몬드 차 (오래된 미국 차 택시)|교통|Cogimos un almendrón.|옛날 차 택시를 탔어.
w la máquina|el coche|자동차|교통|Llegó en máquina.|그는 차로 왔어.
w el pulóver|la camiseta|티셔츠|생활|Este pulóver es de algodón.|이 티셔츠는 면이야.
w el malecón|el paseo marítimo|바닷가 방파제 길|생활|Nos vemos en el malecón.|말레콘에서 만나.
w el fula|el dólar|달러|생활|Cuesta diez fulas.|십 달러야.
w la jeva / el jevo|la novia / el novio|여자·남자 친구|사람|Vino con su jeva.|여자 친구랑 왔어.
w fajarse|pelearse|싸우다|기본|Los perros se fajaron.|개들이 싸웠어.
p ¿Qué bolá, asere?|¿Qué tal, colega?|안녕, 친구! 별일 없어?|친구끼리 인사
p ¡Qué rico!|¡Qué bueno!|좋다, 맛있다!|음식에도 날씨에도
p No es fácil.|La vida es dura.|쉽지 않지.|힘든 이야기에 맞장구
p ¡Dale!|¡Venga!|좋아, 가자!|동의하거나 재촉할 때
p Mi amor|Cariño|자기, 손님|가게에서도 다정하게 불러요
p ¡Ñó!|¡Vaya!|우와, 세상에!|놀랐을 때
p Estoy en talla.|Estoy bien.|나 아주 좋아.|잘 지낸다고 할 때
p ¿Último?|¿Quién es el último?|줄 끝이 누구예요?|줄을 설 때
d 🚕|아바나의 옛날 택시
t ¡Dime, mi amor! ¿A dónde vas?|어서 와요! 어디 가요?
m Al malecón, por favor. ¿Cuánto es?|말레콘이요. 얼마예요?
t Para ti, barato. Sube.|손님한테는 싸게요. 타요.
m ¡Qué linda máquina! ¿Es muy vieja?|차가 정말 예뻐요! 많이 오래됐어요?
t Es del cincuenta y cinco.|오십오년식이에요.
m ¡Ñó! ¿Y funciona bien?|우와! 잘 굴러가요?
t No es fácil, pero camina.|쉽지는 않지만 잘 가요.
m ¡Dale, vamos!|좋아요, 가요!
g ① r이 l처럼|낱말 끝의 <b>r</b>이 l처럼 들려요.
e amor [아몰]|amor [아모르]|사랑
e puerta [푸엘타]|puerta [푸에르타]|문
g ② tú가 앞에|질문할 때 <b>tú</b>를 동사 앞에 두어요.
e ¿Qué tú quieres?|¿Qué quieres (tú)?|너 뭐 원해?
e ¿Cómo tú estás?|¿Cómo estás (tú)?|너 어떻게 지내?
g ③ s가 숨소리로|끝의 <b>s</b>가 약한 ㅎ처럼 돼요.
e más [마ㅎ]|más [마스]|더
e estás [에ㅎ타]|estás [에스타스]|너는 ~이다
`);
})();
