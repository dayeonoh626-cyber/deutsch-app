/* 줄바꿈 정돈: 일본어·중국어 문장은 말마디 사이에서만 줄이 바뀌게 <wbr> 를 넣어요.
   (한국어와 띄어쓰기가 있는 언어는 css 의 word-break: keep-all 이 낱말 단위로 바꿔 줘요) */
(function () {
  const code = () => (window.LANG && LANG.code) || "";
  const CJK = /[ぁ-ヿ一-鿿々]/, OPEN = /[「『（(〈《【“‘]/, CLOSE = /[」』）)〉》】”’、。，．！？!?…；：;:]/;
  const type = (c) => (/[ぁ-ゟ]/.test(c) ? "H" : /[一-鿿々〇]/.test(c) ? "K" : /[ァ-ヿ]/.test(c) ? "T" : /[A-Za-z0-9０-９]/.test(c) ? "A" : "P");
  const segs = {};
  const words = (s, l) => { // 낱말 경계 위치들 (브라우저가 못 하면 null)
    if (!(window.Intl && Intl.Segmenter)) return null;
    segs[l] = segs[l] || new Intl.Segmenter(l, { granularity: "word" });
    return [...segs[l].segment(s)].map((x) => x);
  };
  function points(s, l) { // 줄을 바꿔도 되는 자리
    const out = [], ws = words(s, l), at = ws && new Map(ws.map((x) => [x.index, x.segment]));
    for (let i = 1; i < s.length; i++) {
      const p = s[i - 1], c = s[i];
      if (CLOSE.test(c) || OPEN.test(p) || /\s/.test(c) || /\s/.test(p) || /[ーぁぃぅぇぉっゃゅょァィゥェォッャュョ]/.test(c)) continue;
      if (CLOSE.test(p) || OPEN.test(c)) { out.push(i); continue; }
      if (!CJK.test(p) && !CJK.test(c)) continue;
      if (at && !at.has(i)) continue;
      if (l === "zh") { if (!/^[的了吗吧呢啊过着们地得么]$/.test(at ? at.get(i) : c)) out.push(i); continue; }
      const tp = type(p), tc = type(c);
      const hon = (k) => /[おご]/.test(s[k]) && s[k + 1] && type(s[k + 1]) === "K" && (k === 0 || type(s[k - 1]) !== "K");
      if (tc === "H") { if (tp !== "K" && hon(i)) out.push(i); else if (tp === "H" && at && at.get(i).length >= 3) out.push(i); continue; }
      if (tp === "H" && !hon(i - 1)) out.push(i);
    }
    return out;
  }
  const SKIP = "script,style,textarea,input,svg,.q-word,.tile,.fk,.kt-card,.kt-cand,.kc-cell,.ty-hint,.rd-t,.no-lb";
  // 프랑스어처럼 띄어 쓴 ? ! : ; » 와 줄표(–)가 줄 맨 앞에 혼자 떨어지지 않게
  function glue(root) {
    if (!root || root.nodeType !== 1 || root.closest("script,style,textarea,input,svg")) return;
    const t = document.createTreeWalker(root, 4); let n;
    while ((n = t.nextNode())) {
      if (/\S [?!:;»–—]|« /.test(n.data) && !n.parentElement.closest("script,style,textarea,option,svg")) n.data = n.data.replace(/(\S) (?=[?!:;»–—])/g, "$1\u00a0").replace(/« /g, "«\u00a0");
    }
  }
  function run(root) {
    const l = code(); if (!root) return;
    if (root.nodeType === 3) root = root.parentElement;
    if (l !== "ja" && l !== "zh") return glue(root);
    if (!root || root.nodeType !== 1 || root.closest(SKIP)) return;
    while (root.parentElement && root !== document.body && getComputedStyle(root).display === "inline") root = root.parentElement; // 늘 문단 전체를 봐요 (일부만 보면 끝없이 다시 돌아요)
    const t = document.createTreeWalker(root, 4), blocks = new Map(); let n;
    while ((n = t.nextNode())) {
      if (n.length < 1 || !n.parentElement) continue;
      let b = n.parentElement;
      while (b.parentElement && getComputedStyle(b).display === "inline") b = b.parentElement;
      if (!blocks.has(b)) blocks.set(b, []);
      blocks.get(b).push(n);
    }
    blocks.forEach((ns, b) => {
      const s = ns.map((x) => x.data).join("");
      if (b._lb === s || s.length < 6 || !CJK.test(s) || b.closest(SKIP)) return;
      b._lb = s;
      const ps = points(s, l); let end = s.length;
      for (let k = ns.length - 1; k >= 0; k--) {
        const x = ns[k], st = end - x.length; end = st;
        ps.filter((p) => p > st && p < st + x.length).reverse().forEach((p) => { const r = x.splitText(p - st); r.before(document.createElement("wbr")); });
        if (st > 0 && ps.includes(st) && !(x.previousSibling && x.previousSibling.nodeName === "WBR")) x.before(document.createElement("wbr"));
      }
    });
  }
  window.LineBreak = { run, points };
})();
