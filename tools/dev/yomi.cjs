/* 중국어 병음 · 일본어 읽기 만들기: node tools/dev/yomi.cjs zh|ja NPM폴더 [check]
   NPM폴더에 pinyin-pro, kuromoji, @node-rs/jieba 를 받아 두고 실행해요 (앱에는 결과 파일만 들어가요: js/data/<언어>/yomi.js).
   check: 단어장에 적힌 읽기와 예문 속 읽기가 다른 곳을 보여 줘요 */
const fs = require("fs"), vm = require("vm"), path = require("path");
const [, , LG, NPM, MODE] = process.argv, R = path.join(__dirname, "../..") + "/";
const w = { console, setTimeout, localStorage: { getItem: () => null }, navigator: {}, location: { hash: "" }, document: { documentElement: { dataset: {} }, write() {} } }; w.window = w; vm.createContext(w);
const src = fs.readFileSync(R + "js/lang.js", "utf8"), m = src.match(new RegExp(`\\n    ${LG}: (\\[[^\\]]*\\])`));
JSON.parse(m[1].replace(/,\s*\]/, "]")).forEach((f) => { try { vm.runInContext(fs.readFileSync(R + "js/data/" + f, "utf8"), w); } catch (e) { console.log("못 읽음", f, e.message.slice(0, 80)); } });
const POLY = {};
const HAN = /[一-鿿々〆ヶ]/;
const words = Object.values(w.VOCAB).flat().filter((x) => x.py && x.de);
const T = new Set(), add = (t) => { if (typeof t === "string" && HAN.test(t) && t.length < 260) T.add(t); };
words.forEach((x) => add(x.ex));
(w.SITUATIONS || []).forEach((s) => { s.phrases.forEach((p) => add(p[0])); s.dialogues.forEach((d) => d.lines.forEach((l) => { add(l.de); add(l.model); (l.alts || l.also || []).forEach && (l.alts || l.also || []).forEach(add); })); });
(w.GRAMMAR || []).forEach((g) => (g.sections || []).forEach((s) => (s.examples || []).concat((s.wrong || []).map((x) => [x[1]])).forEach((e) => { if (!/^[a-zāáǎàēéěèīíǐìōóǒòūúǔùü]|^[ぁ-んァ-ー]+[ ぁ-んァ-ー]* ·/i.test(e[1] || "")) add(e[0]); })));
(w.READS || w.READINGS || []).forEach((r) => (r.s || []).forEach(add));
const hash = (t) => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };

function zh() {
  const ZFIX = fs.readFileSync(__dirname + "/yomi-zh.txt", "utf8").trim().split("\n").filter((l) => l[0] !== "#").map((l) => l.split("|"));
  const { pinyin, customPinyin } = require(path.resolve(NPM, "node_modules/pinyin-pro"));
  const voc = new Map(); words.forEach((x) => { if (/^[一-鿿]{2,}$/.test(x.de) && !voc.has(x.de)) voc.set(x.de, x.py.replace(/\s*[·/(（].*$/, "").trim()); });
  // 낱말 나누기는 jieba. 긴 덩어리는 단어장 낱말로, 숫자와 세는 말은 따로 나눠요
  const { Jieba } = require(path.resolve(NPM, "node_modules/@node-rs/jieba")), { dict } = require(path.resolve(NPM, "node_modules/@node-rs/jieba/dict"));
  const jb = Jieba.withDict(dict), NUM = /^([一二两三四五六七八九十百千万半几]+)([个点号岁天年月次本张件条块口位杯瓶双只家间层楼遍趟场部辆把片名句篇首封份顿群堆种股套栋台支根朵盒袋包碗分元米度页行步眼声阵局回])$/;
  voc.delete("的话");
  const known = new Set([...voc.keys(), ...Object.values(w.VOCAB).flat().map((x) => x.de).filter((x) => /^[一-鿿]{2,}$/.test(x))]);
  const SUF = /[会馆感间员家者性化们式力学店机器车节品费金室场院厅楼站证表单号线面人子儿头率度权法版国语文书业界级期量型族气味费奖]$/;
  const parts = (x) => {
    const n0 = x.length;
    if ((known.has(x) && x !== "的话") || n0 < 2) return [x];
    if (x === "一教就会" || x === "的话") return [...x];
    if (/^[上下这]周[一二三四五六日]$/.test(x)) return [x[0], x.slice(1)];
    if (x.startsWith("一起") && n0 === 3) return ["一起", x[2]];
    if (/^.不(清楚|舒服)$/.test(x)) return [x[0], "不", x.slice(2)];
    const n = x.match(NUM); if (n) return [n[1], n[2]];
    if (x[0] === "地" && !/^地[上下方区铁图址板毯震球点位理带面道主狱中势段]/.test(x)) return ["地", ...parts(x.slice(1))];
    if (n0 >= 3 && x.endsWith("地") && !/[在的据生民源集居游胜墓林绿草沼盆耕高场工营基住目垃属领圣各]地$/.test(x)) return [...parts(x.slice(0, -1)), "地"];
    if (n0 < 3) return [x];
    if (n0 === 3) return known.has(x.slice(1)) && !known.has(x.slice(0, 2)) ? [x[0], x.slice(1)] : known.has(x.slice(0, 2)) && !SUF.test(x) ? [x.slice(0, 2), x[2]] : [x];
    if (n0 === 4 && /关系|朋友|东西|清楚|舒服|商量|事情|麻烦|困难|态度|意思/.test(x)) return [x.slice(0, 2), x.slice(2)];
    if (known.has(x.slice(1))) return [x[0], x.slice(1)];
    for (let i = n0 - 1; i >= 2; i--) if (known.has(x.slice(0, i))) { const r = parts(x.slice(i)); if (r.every((y) => known.has(y) || y.length === 1)) return [x.slice(0, i), ...r]; }
    // 남은 긴 덩어리: 백분율, 시간, 그리고 둘씩 나눌 수 있는 네 글자
    if (/^百分之/.test(x)) return ["百分之", x.slice(3)];
    const mt = x.match(/^([一二三四五六七八九十百千万两半几多]+)(分钟|公里|年代|多个|多年|多万|万元|亿元|小时)$/); if (mt) return [mt[1], mt[2]];
    const one1 = (y) => known.has(y) || (jb.cut(y, false).length === 1 && !/[的了着过在是不很把被就都也又]/.test(y));
    if (n0 >= 4 && one1(x.slice(0, 2)) && one1(x.slice(2))) return [x.slice(0, 2), ...parts(x.slice(2))];
    return [x];
  };
  const cut0 = (t) => jb.cut(t, false).flatMap((x) => (x === "才能" && !/(的|有|[种项份艺术学乐挥现露])才能/.test(t) ? ["才", "能"] : /^(.)[不一]\1$/.test(x) ? [...x] : [x]));
  const seg = { segment: (t) => cut0(t).flatMap(parts).map((segment) => ({ segment })) };
  const PU = { "，": ",", "。": ".", "！": "!", "？": "?", "、": ",", "：": ":", "；": ";", "“": "“", "”": "”", "（": "(", "）": ")" };
  return (t) => {
    const py = pinyin(t, { type: "array", nonZh: "spaced", toneSandhi: false }), ch = [...t];
    if (py.length !== ch.length) return null;
    const solo = new Set(); { let q = 0; for (const x of seg.segment(t)) { const n = [...x.segment].length; if (n === 1) solo.add(q); q += n; } }
    ch.forEach((c, i) => {
      const a = ch[i - 1] || "", b = ch[i + 1] || "";
      if (c === "得" && !/[获取难所值赢心]/.test(a) && b !== "到" && b !== "意" && b !== "罪") py[i] = /[我你他她们您还就都也总只必可又人咱真，。]/.test(a) || !a ? (/[很多了]/.test(b) ? "de" : "děi") : "de";
      const one = solo.has(i), z = (re, x = a) => re.test(x);
      if (c === "地" && one && b && HAN.test(b) && !z(/[在把拖扫满一两整洗擦种块片耕到的]/)) py[i] = "de";
      if (c === "还" && z(/[车书钱款清给贷房债完]/, b)) py[i] = "huán";
      if (c === "长" && z(/[满成出大高胖]/, b) && !z(/[很太多最更]/)) py[i] = "zhǎng";
      if (c === "重" && a === "查") py[i] = "chóng";
      if (c === "着" && a === "睡") py[i] = "zháo"; if (c === "着" && a === "围") py[i] = "zhe";
      if (c === "只") py[i] = z(/[几两这那哪一三四五六七八九十百千每半]/) ? "zhī" : "zhǐ";
      if (c === "空" && z(/[有没抽得]/) && !z(/[气间调壳]/, b)) py[i] = "kòng";
      if (c === "行" && z(/[十六]/) && z(/[吗，]/, b)) py[i] = "xíng";
      if (c === "干" && (z(/[过什活吗嘛掉劲]/, b) || z(/[起业想能敢]/))) py[i] = "gàn";
      if (c === "种" && one) py[i] = z(/[一两几三四五多百千各这那哪某每有此种]/) || b === "种" ? "zhǒng" : "zhòng";
      if (c === "相" && z(/[张照洋真]/)) py[i] = "xiàng";
      if (c === "转" && b === "得") py[i] = "zhuàn";
      if (c === "量" && z(/[汇单程电流产销数质容用走饭酒力音能重]/) && b !== "压") py[i] = "liàng";
      if (c === "数" && (z(/[你会我来]/) || a === "一") && z(/[一树数。，！？到清着]/, b)) py[i] = "shǔ";
      if (c === "处" && one && z(/[在于以得]/, b) && !z(/[好用坏益长短之共难妙]/)) py[i] = "chǔ";
      if (c === "得" && b === "知") py[i] = "dé";
      if (c === "为" && (z(/[成作认称视变评改分译列选拔设定命尊誉转化沦降升颇尤钱解划级亏扭广甚最极较更稍略大小]/) || (a === "期" && z(/[几一二三四五六七八九十半两]/, b)) || z(/[主止难生期由准例首]/, b))) py[i] = "wéi";
      if (c === "了" && (a === "不" || (a === "得" && z(/[，。！？吗]/, b) && i > 1))) py[i] = "liǎo";
      if (c === "了" && ((a === "了" && !/^没完$/.test(t.slice(i - 3, i - 1))) || (/[事却]/.test(b) && !z(/[衍草]/)) || t.slice(i - 2, i) === "记得")) py[i] = "le";
      if (c === "应" && (one || z(/[双不中本]/)) && !/[用付邀聘对急届试变酬有求]/.test(b)) py[i] = "yīng";
      if (c === "着" && (t.slice(i - 1, i + 3) === "戴着眼镜" || t.slice(i - 1, i + 3) === "对着手机")) py[i] = "zhe";
      if (c === "为" && (t.slice(i - 2, i) === "确诊" || /聘任[他她我你]$/.test(t.slice(0, i)))) py[i] = "wéi";
      if (c === "倒" && one) py[i] = z(/[时班下闭买卖]/, b) || z(/[墙摔跌绊推打晕拉]/) || b === "向" ? "dǎo" : "dào";
      if (c === "看" && a === "好") py[i] = "kàn"; if (c === "觉" && a === "着") py[i] = "jiào"; if (c === "系" && a === "请") py[i] = "jì";
      if (c === "教" && one) py[i] = "jiāo";
      if (c === "系" && (z(/[好上着鞋领紧]/, b) || b === "安")) py[i] = "jì";
      if (c === "背" && z(/[着包书]/, b)) py[i] = "bēi";
      if (c === "假" && z(/[天个次的]/) && !HAN.test(b)) py[i] = "jià";
      if (c === "觉" && (z(/[个好一了懒午睡]/))) py[i] = "jiào";
      if (MODE === "poly" && one && "倒弹教背系假觉降应兴挑露冲切曾朝看担传累称划供为空论中间正把解结和".includes(c)) (POLY[c + ":" + py[i]] = POLY[c + ":" + py[i]] || new Set()).add(a + c + b);
      if (c === "长" && (b === "得" || b === "一") && !/[很太多]/.test(a)) py[i] = "zhǎng";
      if (c === "血" && /[流出]/.test(a + (ch[i - 2] || "") + (ch[i - 3] || "") + (ch[i - 4] || ""))) py[i] = "xiě"; if (c === "朝" && (b === "露" || a === "一")) py[i] = "zhāo"; if (c === "着" && b === "头" && a === "不") py[i] = "zháo"; if (c === "谁") py[i] = "shéi"; if (c === "大" && b === "都" && /[是会在能要有喜很]/.test(ch[i + 2] || "")) py[i + 1] = "dōu";
      if (c === "的" && (a === "标" || (a === "目" && /[项题数节栏科账书曲剧面盲醒夺]/.test(ch[i - 2] || "")))) py[i] = "de"; if (c === "的" && a === "打" && /[这那是]/.test(b)) py[i] = "de"; if (c === "磅" && b === "礴") py[i] = "páng"; if (c === "一" && HAN.test(b) && !(/[周期]/.test(a) && !/[次片圈年刊]/.test(b)) && !/[月日号、二三四五六七八九十]/.test(b) && !/[十第二三四五六七八九百]/.test(a)) { /* 단어장과 같이 원래 성조 대신 바뀐 성조 */ const n = py[i + 1] || ""; py[i] = /[àèìòùǜ]/.test(n) ? "yí" : /[āáǎēéěīíǐōóǒūúǔǖǘǚ]/.test(n) ? "yì" : py[i]; }
      if (c === "不") { const n = py[i + 1] || ""; py[i] = HAN.test(b) && /[àèìòùǜ]/.test(n) ? "bú" : "bù"; }
    });
    { let q = 0; for (const x of seg.segment(t)) { const g = [...x.segment]; if (g.length === 3 && !voc.has(x.segment)) for (const o of [0, 1]) { const v = voc.get(g.slice(o, o + 2).join("")); if (v && /^[a-züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+$/.test(v)) { const last = py[q + o + 1].normalize("NFD").replace(/[\u0300\u0301\u0304\u030c]/g, "").normalize("NFC"); if (v.endsWith(last) && !/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(last)) py[q + o + 1] = last; break; } } q += g.length; } }
    // 낱말로 묶기: 단어장에 있는 말을 먼저
    const cut = []; let i = 0;
    for (const s of seg.segment(t)) { let q = [...s.segment]; if (i > 0 && cut.length && cut.at(-1).e > i) { i += q.length; continue; } cut.push({ s: i, e: i + q.length }); i += q.length; }
    const at = new Map(); for (let k = 0; k < ch.length; k++) { for (let n = Math.min(6, ch.length - k); n > 1; n--) { const x = ch.slice(k, k + n).join(""); const ok = !(x === "才能" && cut.some((c) => c.s === k + 1)) && cut.some((c) => c.s === k) && cut.some((c) => c.e === k + n); if (voc.has(x) && ok) { at.set(k, [n, voc.get(x)]); k += n - 1; break; } } }
    let out = ""; const push = (x) => { out += (out && !/[ “(《]$/.test(out) ? " " : "") + x; };
    for (let k = 0; k < ch.length;) {
      if (at.has(k)) { const [n, p] = at.get(k); push(p); k += n; continue; }
      if (MODE === "poly" && "还为空倒重教转当种数应量调行干着觉处差发好相似降折系难切假卷背便乐强更落尽藏长得地了会少中分间正传弹曾朝冲看把担号荷和将结解禁卡壳可累露论没磨模宁漂片铺屈曲散扇舍省石宿提挑帖通同吐弯位血咽要饮晕扎涨载占挣只炸钻作".includes(ch[k])) { const key = ch[k] + "=" + py[k]; (POLY[key] = POLY[key] || new Set()).add((ch[k - 1] || "") + ch[k] + (ch[k + 1] || "")); }
      if (!HAN.test(ch[k])) { let x = ""; while (k < ch.length && !HAN.test(ch[k])) x += ch[k++]; x = [...x].map((c) => PU[c] || c).join(""); if (/^[,.!?:;”)]/.test(x)) out += x; else push(x.trim()); continue; }
      const c = cut.find((c) => c.s <= k && c.e > k); let e = c ? c.e : k + 1, x = ""; while (k < e && HAN.test(ch[k]) && !at.has(k)) { const p = py[k]; if (ch[k] === "儿" && k && /[点玩事花味会块哪那这活孩画鸟字趟空圈头地劲份门口面样边伴尖件根条把本词曲歌馆腿罐瓶]/.test(ch[k - 1]) && !/[童歌园科]/.test(ch[k + 1] || "")) { if (x) x += "r"; else out += "r"; k++; continue; } x += (x && /^[aeoāáǎàēéěèōóǒò]/.test(p) ? "'" : "") + p; k++; } push(x);
    }
    out = out.replace(/\s+([,.!?:;”)])/g, "$1").replace(/([,!?:;.])(?=[^\s”).,!?0-9])/g, "$1 ").replace(/——|—/g, " — ").replace(/\s+/g, " ").trim();
    ZFIX.forEach(([k, x, y]) => { if (t.includes(k)) out = out.replace(x, y).replace(x[0].toLowerCase() + x.slice(1), y[0].toLowerCase() + y.slice(1)); });
    return out.replace(/《 /g, "《").replace(/ (?=[》…])/g, "").replace(/(^“?|[.!?]”? “?|: ?“|《)([a-zāáǎàēéěèīíǐìōóǒòūúǔùǹ])/g, (z, a, b) => a + b.toUpperCase());
  };
}

function ja(tok) {
  const hira = (x) => x.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
  // 손으로 정한 읽기: 글자|읽기
  const FIX = new Map(fs.existsSync(__dirname + "/yomi-ja.txt") ? fs.readFileSync(__dirname + "/yomi-ja.txt", "utf8").trim().split("\n").filter((l) => l && l[0] !== "#").map((l) => l.split("|")) : []);
  const voc = new Map(), bad = new Set();
  words.forEach((x) => { const p = hira(x.py.trim()); if (!HAN.test(x.de) || !/^[ぁ-んー]+$/.test(p)) return; if (voc.has(x.de) && voc.get(x.de) !== p) bad.add(x.de); else voc.set(x.de, p); });
  bad.forEach((b) => voc.delete(b)); ["一日", "中", "人", "方", "後", "上", "間", "分", "時", "前", "大家"].forEach((b) => voc.delete(b)); FIX.forEach((v, k) => voc.set(k, v));
  const D = "一二三四五六七八九十百千", kana = (x) => hira(x);
  // 세는 말: 앞 숫자의 마지막 글자에 따라 소리가 바뀌어요
  const CNT = { 人: ["にん", "n"], 時: ["じ", "j"], 時間: ["じかん", "j"], 分: ["ふん", "f"], 分間: ["ふんかん", "f"], 本: ["ほん", "h"], 杯: ["はい", "h"], 匹: ["ひき", "h"], 泊: ["はく", "f"], 階: ["かい", "k"], 回: ["かい", "k"], 個: ["こ", "k"], 軒: ["けん", "k"], 件: ["けん", "k"], か月: ["かげつ", "k"], ヶ月: ["かげつ", "k"], ヵ月: ["かげつ", "k"], か国: ["かこく", "k"], カ国: ["かこく", "k"], 歳: ["さい", "s"], 冊: ["さつ", "s"], 足: ["そく", "s"], 週間: ["しゅうかん", "s"], 種類: ["しゅるい", "s"], 点: ["てん", "s"], 頭: ["とう", "s"], 通: ["つう", "s"], 着: ["ちゃく", "s"], 月: ["がつ", "g"], 年: ["ねん", "y"], 年間: ["ねんかん", "y"], 百: ["ひゃく", "b"], 千: ["せん", "t"], 円: ["えん", "y"], 日: ["にち", "d"], 日間: ["にちかん", "d"], 番: ["ばん", ""], 枚: ["まい", ""], 台: ["だい", ""], 度: ["ど", ""], 名: ["めい", ""], 万: ["まん", ""], 倍: ["ばい", ""], 号: ["ごう", ""], 割: ["わり", ""], 章: ["しょう", "s"], 節: ["せつ", "s"], 話: ["わ", ""], 色: ["しょく", "s"], 世紀: ["せいき", "s"], 位: ["い", ""], 名様: ["めいさま", ""], 羽: ["わ", ""], 条: ["じょう", ""], 曲: ["きょく", "k"], 票: ["ひょう", "h"], 周年: ["しゅうねん", "s"], 泊目: ["はくめ", "f"], 秒: ["びょう", ""], 皿: ["さら", ""], 畳: ["じょう", ""] };
  const N = { 一: "いち", 二: "に", 三: "さん", 四: "よん", 五: "ご", 六: "ろく", 七: "なな", 八: "はち", 九: "きゅう", 十: "じゅう", 〇: "れい" }, Q = { 一: "いっ", 六: "ろっ", 八: "はっ", 十: "じゅっ", 百: "ひゃっ" };
  const num = (x) => { let o = ""; const a = [...x]; for (let i = 0; i < a.length; i++) { const c = a[i], p = a[i - 1]; if (c === "百") o = p && N[p] && p !== "十" ? o + ({ 三: "びゃく", 六: "ぴゃく", 八: "ぴゃく" }[p] || "ひゃく") : o + "ひゃく"; else if (c === "千") o = o + (p === "三" ? "ぜん" : "せん"); else if (c === "万") o += "まん"; else if (c === "億") o += "おく"; else if ((c === "六" || c === "八") && a[i + 1] === "百") o += Q[c]; else if (c === "八" && a[i + 1] === "千") o += "はっ"; else if (N[c]) o += N[c]; else return null; } return o; };
  const count = (n, c) => {
    const w = n + c; if (voc.has(w)) return voc.get(w);
    const dn = n.slice(-1), pre = num(n), C = CNT[c]; if (!pre || !C) return null; let [r, k] = C, head = pre; const cut = pre.slice(0, pre.length - (N[dn] || "").length);
    if (k === "n") { if (dn === "四") head = cut + "よ"; if (dn === "七" && n.length === 1) head = "なな"; }
    if (k === "j" || k === "g" || k === "y" || k === "d") { if (dn === "四" && k !== "d") head = cut + (k === "g" ? "し" : "よ"); if (dn === "七" && (k === "j" || k === "g")) head = cut + "しち"; if (dn === "九" && (k === "j" || k === "g")) head = cut + "く"; if (c === "円" && dn === "四") head = cut + "よ"; }
    if (k === "d" && c === "日間" && voc.has(n + "日") && n !== "一") return voc.get(n + "日") + "かん";
    if (/[khsf]/.test(k) && Q[dn]) { if (!(k === "s" && (dn === "六" || dn === "百"))) head = pre.slice(0, pre.length - (N[dn] || "ひゃく").length) + Q[dn]; }
    if (k === "h" || k === "f") { const v = r[0], P = { ほ: "ぽ", は: "ぱ", ひ: "ぴ", ふ: "ぷ" }, B = { ほ: "ぼ", は: "ば", ひ: "び", ふ: "ぷ" }; if (Q[dn]) r = P[v] + r.slice(1); else if (dn === "三") r = (k === "f" ? P[v] : B[v]) + r.slice(1); else if (dn === "四" && c.startsWith("分")) r = "ぷ" + r.slice(1); }
    if (c === "階" && dn === "三") r = "がい"; if (c === "軒" && dn === "三") r = "げん";
    return head + r;
  };
  const FORCE = [...FIX.keys()].filter((k) => FIX.get(k)[0] === "!"); FORCE.forEach((k) => { FIX.set(k, FIX.get(k).slice(1)); voc.set(k, FIX.get(k)); });
  const read = (t) => {
    const fw = FORCE.find((k) => t.includes(k) && t !== k);
    if (fw) { const at = t.indexOf(fw), A = t.slice(0, at), B = t.slice(at + fw.length), x = A ? read(A) : "", y = B ? read(B) : ""; return x === null || y === null ? null : ((x ? x + (/[「『（]$/.test(x) ? "" : " ") : "") + FIX.get(fw) + (/^[ぁ-ん、。！？」]/.test(B) ? "" : " ") + y).trim(); }
    const tk = []; let p0 = 0; tok.tokenize(t).forEach((k) => { tk.push({ s: k.surface_form, a: p0, b: p0 + k.surface_form.length, k }); p0 += k.surface_form.length; });
    const A = new Set(tk.map((x) => x.a)), B = new Set(tk.map((x) => x.b)), units = [];
    for (let i = 0; i < t.length;) {
      // 숫자 + 세는 말
      const m = t.slice(i).match(/^([一二三四五六七八九十百千万]+)(時間|分間|週間|年間|日間|か月|ヶ月|ヵ月|か国|カ国|種類|世紀|周年|名様|[^\x00-\x7F])?/);
      if (m && A.has(i) && !(i && /[第同統唯万]/.test(t[i - 1]) && false)) {
        let done = null;
        for (let n = Math.min(9, t.length - i); n > 1 && !done; n--) { const x = t.slice(i, i + n); if (voc.has(x) && B.has(i + n) && x.length > (m[1] + (m[2] || "")).length) done = [x, voc.get(x)]; }
        if (!done && t.startsWith("一日", i)) { const mon = t[i - 1] === "月"; if (!/日中/.test(t.slice(i + 1, i + 3)) || mon) done = ["一日", mon ? "ついたち" : "いちにち"]; else done = ["一日中", "いちにちじゅう"]; }
        if (!done && t.startsWith("つ", i + m[1].length) && m[1].length === 1 && voc.has(m[1] + "つ")) done = [m[1] + "つ", voc.get(m[1] + "つ")];
        if (!done && m[2] && count(m[1], m[2])) done = [m[1] + m[2], count(m[1], m[2])];
        if (!done && m[1].length === 1 && tk.find((x) => x.a === i).b > i + 1) done = null; // '一緒' 같은 낱말은 아래에서
        else if (!done && num(m[1]) && B.has(i + m[1].length)) done = [m[1], num(m[1])];
        if (done) { units.push({ s: done[0], r: done[1], pos: "名詞", d: "数", head: true }); i += done[0].length; const nx = tk.find((x) => x.a < i && x.b > i); if (nx) { const rest = t.slice(i, nx.b); units.push({ s: rest, r: voc.get(rest) || [...rest].map((c) => ({ 生: "せい", 半: "はん", 目: "め", 前: "まえ", 後: "ご", 代: "だい", 回: "かい", 線: "せん", 戦: "せん", 中: "ちゅう", 間: "かん", 分: "ぶん", 度: "ど", 色: "しょく" })[c] || (HAN.test(c) ? "!" : c)).join(""), pos: "x", d: "", head: false }); i = nx.b; } continue; }
      }
      // 단어장에 있는 말 (낱말 경계가 맞을 때, 긴 것부터)
      const here = tk.find((x) => x.a === i); let hit = null;
      if (here) for (let n = Math.min(10, t.length - i); n > here.s.length && !hit; n--) { const x = t.slice(i, i + n); if (voc.has(x) && B.has(i + n)) hit = x; }
      if (hit) { units.push({ s: hit, r: voc.get(hit), pos: "名詞", d: "一般", head: here.k.pos_detail_1 !== "接尾", v: true }); i += hit.length; continue; }
      const k = here.k, sf = here.s, pv = tk[tk.indexOf(here) - 1], nxt = tk[tk.indexOf(here) + 1]; let r = sf;
      if (HAN.test(sf)) {
        const kr = k.reading ? hira(k.reading) : "", suf = k.pos_detail_1 === "接尾" || (sf.length === 1 && pv && pv.k.pos === "名詞" && k.pos === "名詞" && HAN.test(pv.s));
        r = (!suf && voc.get(sf)) || FIX.get(sf) || kr;
        const b = k.basic_form, bp = voc.get(b);
        if (bp && sf !== b && /^(動詞|形容詞)$/.test(k.pos) && !/カ変|サ変/.test(k.conjugated_type || "")) { const stem = b.match(/^.*[一-鿿々]/)[0], oku = b.slice(stem.length); if (bp.endsWith(oku) && sf.startsWith(stem)) r = bp.slice(0, bp.length - oku.length) + sf.slice(stem.length); }
        if (/^行っ/.test(sf)) r = (pv && pv.s === "を" ? "おこなっ" : "いっ") + sf.slice(2);
        if (sf === "行わ" || sf === "行い" || sf === "行う" || sf === "行え") r = "おこな" + sf.slice(1);
        if (sf === "何") r = nxt && (/^[だでとのな]/.test(nxt.s) && nxt.s !== "でも" || (nxt.k.pos_detail_1 === "接尾" && nxt.s !== "か")) ? "なん" : "なに";
        if (sf === "方") r = pv && /^(の|た|い|る|な|う|く|す|つ|ぬ|む|ぶ|ない|がる)$/.test(pv.s.slice(-1)) ? "ほう" : "かた";
        if (/^[、。]$/.test(sf)) r = sf;
        if (sf.length === 1 && !r) r = null;
      }
      if (MODE === "poly" && r && HAN.test(sf)) { const st = sf.match(/^[^ぁ-ん]*/)[0]; if (st.length === 1) { const key = st + "=" + r.slice(0, r.length - (sf.length - 1)); ((POLY[key] = POLY[key] || new Set())).add((pv ? pv.s.slice(-2) : "") + sf + (nxt ? nxt.s.slice(0, 1) : "")); } } if (sf === "雨") r = "あめ";
      if (sf === "後" && pv && /^(た|だ|の)$/.test(pv.s)) r = "あと";
      if (/^開[いかきくけこ]/.test(sf) && ((pv && pv.s === "を" && !(nxt && sf === "開け")) || /^開か/.test(sf))) r = (/^開け/.test(sf) ? "あけ" + sf.slice(2) : "ひら" + sf.slice(1));
      if (/^下り/.test(sf) && nxt && /^(て|た|る|ると|ま)/.test(nxt.s)) r = "お" + sf.slice(1); if (sf === "下りる") r = "おりる";
      if (sf === "方" && pv && /^(あの|この|その)$/.test(pv.s) && nxt && /^[はにをと]/.test(nxt.s)) r = "かた";
      if (sf === "間" && pv && /^(の|る|た|い)$/.test(pv.s) && !/(床|束|つか|いつ|あ)の$/.test(t.slice(0, i))) r = "あいだ";
      if (sf === "年" && nxt && /^[に二]/.test(nxt.s) && !(pv && pv.s === "の")) r = "ねん";
      units.push({ s: sf, r, pos: k.pos, d: k.pos_detail_1, base: k.basic_form }); i = here.b;
    }
    let out = "", prev = null;
    for (const u of units) {
      if (u.r === null || u.r === "" || u.r.includes("!") || HAN.test(u.r)) return null;
      const sym = u.pos === "記号" || /^[、。！？「」『』・…ー〜（）\s!?,.：:]+$/.test(u.s);
      let head = u.head !== undefined ? u.head : !sym && (["接頭詞", "連体詞", "副詞", "接続詞", "感動詞"].includes(u.pos) || (u.pos === "名詞" && u.d !== "接尾" && u.d !== "非自立") || (["動詞", "形容詞"].includes(u.pos) && u.d === "自立"));
      if (prev && head && (prev.pos === "接頭詞" || (u.base === "する" && prev.pos === "名詞") || (u.pos === "名詞" && prev.pos === "名詞" && u.s.length === 1 && HAN.test(u.s) && !prev.head))) head = false;
      if (head && out && !/[ 「『（]$/.test(out)) out += " ";
      out += u.r; prev = u;
    }
    return out.replace(/([、。！？])\s*/g, "$1 ").replace(/\s+([、。！？」』）])/g, "$1").replace(/\s+/g, " ").trim();
  };
  return read;
}
const run = (f) => {
  const strip = (x) => x.toLowerCase().normalize("NFD").replace(/[\s'’\-.,!?]/g, "");
  let miss = 0, n = 0, no = 0; const out = [];
  for (const t of T) { const y = f(t); if (!y) { no++; if (MODE && no < 200) console.log("없음", t); continue; } out.push(hash(t) + " " + y); }
  if (MODE) {
    const bad = {};
    words.forEach((x) => { if (!HAN.test(x.de) || !x.ex || !x.ex.includes(x.de)) return; const y = f(x.ex); if (!y) return; n++; const h = (z) => (LG === "ja" ? z.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60)) : z), a = h(strip(y)), b = h(strip(x.py)); if (!a.includes(b)) { const tl = (z) => z.replace(/[\u0300-\u036f]/g, ""); miss++; if (LG === "ja" || !tl(a).includes(tl(b))) (bad[x.de + "=" + x.py] = bad[x.de + "=" + x.py] || []).push(y); } });
    console.log("검사", n, "다름", miss, "글자부터 다름", Object.keys(bad).length); console.log(Object.entries(bad).slice(0, 150).map(([k, v]) => k + " → " + v[0].slice(0, 60)).join("\n"));
  } else { fs.writeFileSync(R + `js/data/${LG}/yomi.js`, `/* 자동으로 만든 문장 읽기 (tools/dev/yomi.cjs) — 손으로 고치지 마세요 */\nwindow.YOMI = \`\n${out.join("\n").replace(/[`\\]/g, "")}\n\`;\n`); }
  console.log(LG, "문장", T.size, "읽기", out.length, "없음", no);
  if (MODE === "poly") { const g = {}; Object.keys(POLY).forEach((k) => (g[k[0]] = g[k[0]] || []).push(k)); Object.values(g).filter((a) => a.length > 1 || a[0][1] === ":").forEach((a) => { a.sort((x, y) => POLY[y].size - POLY[x].size); a.forEach((k) => console.log("@" + k, POLY[k].size, [...POLY[k]].slice(0, 400).join(" "))); }); }
  if (MODE === "dump") T.forEach((t) => console.log(t + "\t" + f(t)));
  if (MODE === "sample") { const a = [...T]; for (let i = 0; i < 60; i++) { const t = a[(i * 7919 + 13) % a.length]; console.log(t, "|", f(t)); } }
};
if (LG === "zh") run(zh()); else require(path.resolve(NPM, "node_modules/kuromoji")).builder({ dicPath: path.resolve(NPM, "node_modules/kuromoji/dict") }).build((e, t) => { if (e) throw e; run(ja(t)); });
