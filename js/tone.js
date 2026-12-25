/* 말투(반말·존댓말) 알아내기: 문장의 호칭·어미를 보고, 확실할 때만 표시해요.
   Tone.of(언어, 문장, 해석) → "반말" | "존댓말" | "tú" | "" */
window.Tone = (function () {
  const w = (list) => new RegExp("(^|[^\\p{L}])(" + list + ")(?![\\p{L}])", "iu");
  const R = {
    de: [w("du|dich|dir|dein|deine|deinen|deinem|deiner|deines"), /(?<=[\p{L},] )(Sie|Ihnen|Ihr|Ihre|Ihren|Ihrem|Ihrer)(?!\p{L})/u],
    fr: [w("tu|toi|te|ton|ta|tes|t[’'](?=[aeiouyéêh])"), w("vous|votre|vos")],
    es: [w("tú|ti|contigo|te|tu|tus"), w("usted|ustedes")],
    hu: [w("te|téged|neked|veled|tőled|hozzád|rád|nálad"), w("ön|önt|önnek|önnel|önök|önöknek")],
    zh: [null, /您/],
    ja: [/(だよ|だね|じゃん|[うくすつぬむるただい]よ|[るたい]ね|かな|んだ|てよ)[。！？!?…]*$/, /(です|ます|ません|ました|でした|ください|ましょう|でしょう)(か|ね|よ|が|から)*[。！？!?…]*$/],
    ru: [w("ты|тебя|тебе|тобой|твой|твоя|твоё|твои|твою|твоего|твоей"), w("вы|вас|вам|вами|ваш|ваша|ваше|ваши|вашу|вашего|вашей")],
    pl: [w("ty|cię|ciebie|tobie|tobą|twój|twoja|twoje|twoją|twojego|twojej"), w("pan|pani|panu|pana|panem|panią|państwo|państwa|państwu")],
  };
  // 한국어 해석의 끝말: 1 존댓말, -1 반말, 0 모름 (여러 문장이 섞이면 0)
  const ko = (s) => {
    let p = 0, b = 0;
    String(s || "").replace(/\([^)]*\)/g, "").split(/[.!?…~\n]+/).map((x) => x.replace(/["'“”‘’\s]+$/g, "")).filter(Boolean).forEach((x) => {
      if (/(요|니다|니까|시오|죠)$/.test(x)) p++;
      else if (/(야|어|아|해|지|자|냐|니|래|게|네|거든|잖아|가|봐|줘|돼|와|려|라|걸|까)$/.test(x)) b++;
    });
    return p && !b ? 1 : b && !p ? -1 : 0;
  };
  const of = (lang, t, k) => {
    const r = R[lang];
    if (!r || !t) return "";
    const s = lang === "fr" ? t.replace(/rendez-vous/gi, "") : t;
    const inf = !!r[0] && r[0].test(s), form = r[1].test(s), h = ko(k);
    if (inf === form) return "";
    if (form) return h >= 0 && (h > 0 || lang === "ja") ? "존댓말" : "";
    if (h > 0) return lang === "es" ? "tú" : ""; // 스페인은 처음 만난 사이에도 tú
    return h < 0 ? "반말" : "";
  };
  // 대화 전체: 한 가지면 그 말투, 둘 다 나오면 "섞임"
  const all = (lang, lines) => {
    const s = new Set(lines.map((l) => of(lang, l.de, l.ko)).filter(Boolean));
    return s.size === 1 ? [...s][0] : s.has("존댓말") && s.size > 1 ? "섞임" : s.has("반말") ? "반말" : "";
  };
  const chip = (t) => (t && t !== "섞임" ? `<span class="tone ${t === "존댓말" ? "hi" : ""}">${t}</span>` : "");
  return { of, all, chip };
})();
