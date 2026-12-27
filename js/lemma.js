/* 문장 속 낱말 → 사전에 실린 꼴 후보 (독·프·스·헝·러). Lemma.of(낱말, 언어) = 앞에 있을수록 먼저 찾아볼 꼴.
   "" 만 있으면 힌트를 내지 않아요 (관사, ~이다 같은 아주 흔한 말). */
window.Lemma = (function () {
  const IRR = {
    de: `bin bist ist sind seid war warst waren wart gewesen sein:
hat hast habe habt haben hatte hatten hattest gehabt:
ein eine einen einem eines einer der die das den dem des im am zum zur ins vom beim:
geht gehst ging gingen gegangen:gehen|fuhr fuhren gefahren fährt fährst:fahren|stand standen gestanden steht:stehen|saß saßen gesessen sitzt:sitzen|kam kamen gekommen kommt:kommen
nahm nahmen genommen nimmt nimmst:nehmen|gab gaben gegeben gibt gibst:geben|sah sahen gesehen sieht siehst:sehen|aß aßen gegessen isst:essen|trank tranken getrunken:trinken|las lasen gelesen liest:lesen
schrieb schrieben geschrieben:schreiben|sprach sprachen gesprochen spricht:sprechen|fand fanden gefunden:finden|blieb blieben geblieben:bleiben|ließ ließen gelassen lässt:lassen|lief liefen gelaufen läuft:laufen|hielt hielten gehalten hält:halten
schlief schliefen geschlafen schläft:schlafen|fiel fielen gefallen fällt:fallen|gefiel gefielen gefällt:gefallen|trug trugen getragen trägt:tragen|wusste wussten gewusst:wissen|dachte dachten gedacht:denken|brachte brachten gebracht:bringen
kannte kannten gekannt:kennen|wurde wurden geworden wird wirst:werden|konnte konnten kann kannst:können|musste mussten muss musst:müssen|wollte wollten will willst:wollen|sollte sollten soll:sollen|durfte durften darf darfst:dürfen|mochte mochten mag magst:mögen
sang sangen gesungen:singen|begann begannen begonnen:beginnen|half halfen geholfen hilft:helfen|traf trafen getroffen trifft:treffen|vergaß vergaßen vergessen vergisst:vergessen|verlor verloren:verlieren|schien schienen:scheinen|lag lagen gelegen:liegen
zog zogen gezogen:ziehen|stieg stiegen gestiegen:steigen|rief riefen gerufen:rufen|bot boten geboten:bieten|gewann gewannen gewonnen:gewinnen|zerbrach zerbrochen:zerbrechen|gebacken:backen|gesetzt setzte setzten:setzen|macht machte machten gemacht:machen|kocht kochte gekocht:kochen|neue neuen neuer neues neuem:neu|meine meinen meiner meines meinem:mein|deine deinen deiner deines deinem:dein|ihre ihren ihrer ihres ihrem ihr:|erste ersten erster erstes erstem:erste`,
    fr: `suis es est sommes êtes sont étais était étions étiez étaient été fut serai sera serait soit être:
ai as a avons avez ont avais avait avions aviez avaient eu aura aurait avoir:
un une le la les l' de du des au aux d' en et à qu' que qui j' je tu il elle on nous vous ils elles ce c' s' se n' ne m' me t' te y là:
vais vas va allons allez vont allé allée allés allées allais allait allaient ira irai:aller|fais fait font faisais faisait faisaient faite faire:faire|peux peut peuvent pu pouvais pouvait pouvons:pouvoir|veux veut veulent voulu voulais voulait voulons:vouloir
dois doit doivent dû devais devait devons:devoir|sais sait savent su savais savait:savoir|vois voit voient vu vus vue voyais voyait:voir|viens vient viennent venu venue venait:venir|prends prend prennent pris prise prenait prenons:prendre|dis dit disent disait disaient:dire
mets met mettent mis mise mettait:mettre|bois boit boivent bu buvons buvait:boire|lis lit lisent lu lisait:lire|écris écrit écrivent écrivait écrite:écrire|dors dort dorment dormi dormait:dormir|sors sort sortent sorti sortie:sortir|pars part partent parti partie partait:partir
tiens tient tiennent tenu:tenir|crois croit croient cru:croire|connais connaît connu connaissait:connaître|reçois reçoit reçu:recevoir|ouvre ouvert ouverte ouvrait:ouvrir|offre offert offerte:offrir|ris rit rient ri riait:rire|reviens revient revenu:revenir
deviens devient devenu devenait:devenir|apprends apprend appris:apprendre|comprends comprend compris:comprendre|attends attend attendu:attendre|perds perd perdu:perdre|réponds répond répondu:répondre|achète achètent:acheter|appelle appellent:appeler|plaît plaisent plu:plaire
yeux:œil|belle bel belles beaux:beau|nouvelle nouvel nouvelles nouveaux:nouveau|vieille vieil vieilles:vieux|bonne bonnes bons:bon|blanche blanches:blanc|longue longues:long|fermé fermée fermait:fermer|goûté:goûter|arrêté arrêtée:arrêter`,
    es: `soy eres es somos sois son era eras eran éramos fui fue fueron sido será ser:
he has ha hemos habéis han había habían hubo haber hay:
un una el la los las lo le les de del al a y que se me te nos en:
estoy estás está estamos están estaba estaban estuvo estuve:estar|tengo tienes tiene tienen tenía tenían tuvo tuve tuvimos:tener|voy vas va vamos van iba iban ido:ir|hago hace hacen hizo hice hacía hecho hicimos:hacer|puedo puedes puede pueden pudo pude podía podían:poder
quiero quieres quiere quieren quería quise:querer|digo dice dicen dijo dije decía dicho dijeron:decir|vengo viene vienen vino venía:venir|pongo pone ponen puso puse ponía puesto:poner|salgo sale salen salía salían:salir|sé sabe saben sabía supo:saber|veo ve ven vi vio visto veía:ver
doy da dan dio di dado daba:dar|traigo trae traen trajo:traer|duermo duerme duermen durmió dormí:dormir|juego juega juegan:jugar|pienso piensa piensan:pensar|empieza empezó empiezan empecé:empezar|vuelvo vuelve vuelven volví vuelto volveré:volver|encuentro encuentra encuentran:encontrar
pido pide piden pidió:pedir|sigo sigue siguen siguió:seguir|siento siente sienten sintió:sentir|cuento cuenta cuentan:contar|llueve:llover|leo lee leen leyó leí:leer|cojo cogí cogió:coger|muero muere murió:morir|rompió roto rompe:romper|cayó caen cae caí:caer|enciendo encendí enciende:encender|senté sienta sentó:sentarse|río ríe reímos rio:reír|escrito escrita escritas:escribir|abierto abierta:abrir|creo cree creen creía creí:creer|mango:|recuperé:`,
    hu: `a az egy és van vannak volt voltak voltam vagyok vagy vagyunk lenni ez ezt azt:
eszem eszel eszik eszünk ettem evett ettünk esznek:eszik|iszom iszol iszunk ittam ivott ittunk isznak:iszik|megyek mész megy megyünk mennek mentem ment mentünk:megy|jövök jön jönnek jöttem jött jöttünk:jön|veszek vesz vettem vett vettünk venni:vesz|viszek visz vittem vitt:visz
teszek tesz tettem tett tegyek:tesz|hiszem hisz hitt:hisz|alszom aludt aludtam:alszik|fekszem feküdt:fekszik|tudom tudok tudta tudtam:tud|lovat:ló|halat halak:hal|tavat tavak:tó|havat:hó|levest levesek:leves|kezem keze kezét:kéz|szemem szeme:szem|nevem neve:név|sajtot:sajt|elmentünk elmentem elment:elmegy|elvettem elvette:elvesz|fogja észre:|szóltam szólt szóltak:szól|megvettem:megvesz`,
    ru: `я ты он она оно мы вы они и в на с у к о а но не что это был была было были есть будет будут быть его её их мне мой моя моё мои меня нас вас нам:
иду идёт идём идут шёл шла шли идти:идти|еду едет едем едут ехал ехала:ехать|ем ест едим едят ел ела ели:есть|пью пьёт пьём пьют пил пила пили:пить|говорю:говорить|смотрю смотрит смотрят:смотреть|цветы цветов цветам цветами цветах:цветок|могу может можем могут мог могла могли:мочь|хочу хочет хотим хотят хотел хотела:хотеть|сплю спит спят спал спала:спать|живу живёт живут жил жила жили:жить
пришёл пришла пришли придёт приду:прийти|нашёл нашла нашли найду:найти|взял взяла взяли возьму возьмёт:взять|дал дала дали дам даст:дать|купил купила куплю купит:купить|пишу пишет пишут:писать|люблю любит любят любил:любить|вижу видит видят видел видела:видеть|сижу сидит сидят сидел:сидеть
стою стоит стоят стоял стояла:стоять|пошёл пошла пошли пойду пойдём:пойти|ушёл ушла ушли:уйти|вышел вышла вышли:выйти|сел села сели:сесть|встаю встаёт встал:вставать|люди людей людям людьми:человек|дети детей детям:ребёнок|лучше:хороший|друзья друзей друзьями:друг|моюсь мою моет:мыть|пеку пекла испекла:печь`,
  };
  const V = (ends, to) => [ends.split(" ").sort((a, b) => b.length - a.length), to.split(" ").map((x) => (x === "-" ? "" : x))];
  // [낱말 끝들, 대신 붙여 볼 사전꼴 끝들] — 위에서부터 차례로
  const RULE = {
    de: [V("test ten tet te st et t e", "en eln ern n"), V("es er en em e s n", "- e"), V("ere eren erer eres er ste sten ster", "- e")],
    fr: [V("s x es", "-"), V("ées ée és é er ez e es ent ons ais ait aient ai a èrent era erai", "er"), V("it is i ie issent issait issons", "ir"), V("aux", "al au"), V("e", "-"), V("trice euse", "teur eur")],
    es: [V("es s", "-"), V("o as a amos áis an é aste ó aron aba abas aban ábamos ado ada ados adas ando aré ará en", "ar arse"), V("o es e emos en í iste ió imos ieron ía ías ían íamos ido ida idos idas iendo eré erá", "er erse ir irse"), V("a as os", "o"), V("ces", "z")],
    hu: [V("ban ben ból ből ról ről tól től nak nek hoz hez höz val vel ra re ba be nál nél ért ig kor on en ön n t ot at et öt ok ek ak ök k m om em öm am d od ed öd ad ja je a e i unk ünk nk uk ük juk jük ott ett ött tt tam tem ta te tak tek tünk tunk sz ol el öl ünk ni", "- ik")],
    ru: [V("ю ешь ет ем ете ют л ла ло ли", "ть"), V("ишь ит им ите ят ат ил ила или", "ить еть ать"), V("юсь ется ются лся лась лись", "ться"), V("ого его ому ему ым им ом ем ая яя ую юю ое ее ые ие ых их ыми ими ой ей", "ый ий ой"), V("ами ями ах ях ам ям ов ев ей ой ою ом ем ём у ю а я ы и е ь", "- а я ь й о е"), V("у ю", "ить еть ать")],
  };
  const map = {};
  Object.keys(IRR).forEach((l) => { const m = (map[l] = new Map()); IRR[l].split(/[|\n]/).forEach((x) => { const [f, to] = x.split(":"); f.trim().split(/\s+/).forEach((k) => m.set(k, to || "")); }); });
  function of(tok, l) {
    const t = tok.toLowerCase().replace(/’/g, "'"), m = map[l];
    if (!m) return null;
    if (m.has(t)) return [m.get(t)];
    const out = [t], min = l === "hu" || l === "ru" ? 3 : 2, add = (x) => { if (x.length >= min && !out.includes(x)) out.push(x); };
    const stems = (s0) => RULE[l].forEach(([ends, to]) => ends.forEach((e) => {
      if (!s0.endsWith(e) || s0.length - e.length < min) return;
      const s = s0.slice(0, -e.length);
      to.forEach((x) => add(s + x));
      if (l === "hu") { if (/[áé]$/.test(s)) add(s.replace(/á$/, "a").replace(/é$/, "e")); if (/(ás|és)$/.test(s)) add(s); }
      if (l === "de" && to[0] === "") { const u = s.replace(/äu/g, "au").replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u"); if (u !== s) add(u); }
    }));
    if (l === "de" && /^ge.{3,}(t|en)$/.test(t)) stems(t.slice(2).replace(/en$/, "t"));
    if (l === "de") { const p = t.match(/^(auf|ab|an|aus|ein|mit|zu|vor|nach|weg|zurück|los|her|hin|um)ge(.{3,})t$/); if (p) { add(p[1] + p[2] + "en"); add(p[1] + p[2].replace(/e$/, "") + "en"); } }
    stems(t);
    return out;
  }
  return { of };
})();
