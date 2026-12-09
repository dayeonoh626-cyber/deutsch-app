// YouTube helper for the reels feed (no API key, free).
//   node tools/dev/yt.mjs list <channelId> [max]   -> recent uploads that are Shorts (id, title)
//   node tools/dev/yt.mjs subs <videoId> [lang]    -> caption text (manual first, then auto)
//   node tools/dev/yt.mjs check <videoId...>       -> embeddable? title, channel (oEmbed)
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36";
const CK = "SOCS=CAI; CONSENT=YES+1";
const [cmd, ...args] = process.argv.slice(2);

async function isShort(id) {
  const r = await fetch("https://www.youtube.com/shorts/" + id, { method: "HEAD", redirect: "manual", headers: { "User-Agent": UA, Cookie: CK } });
  return r.status === 200;
}
async function list(ch, max = 15) {
  const x = await (await fetch("https://www.youtube.com/feeds/videos.xml?playlist_id=UUSH" + ch.slice(2), { headers: { "User-Agent": UA } })).text();
  const items = [...x.matchAll(/<entry>[\s\S]*?<yt:videoId>([^<]+)<\/yt:videoId>[\s\S]*?<title>([^<]+)<\/title>[\s\S]*?<published>([^<]+)/g)];
  console.log("channel:", (x.match(/<title>([^<]+)<\/title>/) || [])[1]);
  for (const m of items.slice(0, +max)) console.log("SHORT", m[1], m[3].slice(0, 10), m[2]);
}
async function subs(id, lang) {
  const body = { context: { client: { clientName: "ANDROID", clientVersion: "20.10.38", androidSdkVersion: 30, hl: "en" } }, videoId: id };
  const r = await fetch("https://www.youtube.com/youtubei/v1/player?prettyPrint=false", {
    method: "POST", headers: { "Content-Type": "application/json", "User-Agent": "com.google.android.youtube/20.10.38 (Linux; U; Android 11) gzip" }, body: JSON.stringify(body),
  });
  const j = await r.json();
  const tr = j.captions?.playerCaptionsTracklistRenderer?.captionTracks || [];
  console.log("title:", j.videoDetails?.title, "| len", j.videoDetails?.lengthSeconds, "s | tracks:", tr.map((t) => t.languageCode + (t.kind === "asr" ? "(auto)" : "")).join(","));
  const pick = tr.find((t) => (!lang || t.languageCode.startsWith(lang)) && t.kind !== "asr") || tr.find((t) => !lang || t.languageCode.startsWith(lang)) || tr[0];
  if (!pick) return console.log("NO CAPTIONS");
  const xml = await (await fetch(pick.baseUrl, { headers: { "User-Agent": UA } })).text();
  const dec = (s) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  // 각 줄 앞에 시작 초 [12s] (구간 자르기용). <text start=초> 또는 <p t=밀리초>
  const lines = [...xml.matchAll(/<(text|p)([^>]*)>([\s\S]*?)<\/(?:text|p)>/g)].map((m) => {
    const t = m[1] === "p" ? +((m[2].match(/\bt="(\d+)"/) || [])[1] || 0) / 1000 : +((m[2].match(/\bstart="([\d.]+)"/) || [])[1] || 0);
    const x = dec(m[3]).replace(/\s+/g, " ").trim();
    return x && `[${Math.floor(t)}s] ${x}`;
  }).filter(Boolean);
  console.log(`[${pick.languageCode}${pick.kind === "asr" ? " auto" : ""}]\n` + lines.join("\n"));
}
async function handle(h) {
  const x = await (await fetch("https://www.youtube.com/" + h, { headers: { "User-Agent": UA, Cookie: CK } })).text();
  console.log(h, (x.match(/"externalId":"(UC[^"]+)"/) || x.match(/channel_id=(UC[w-]+)/) || [])[1] || "?");
}
async function check(ids) {
  for (const id of ids) {
    const r = await fetch(`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}`);
    if (!r.ok) { console.log(id, "NOT EMBEDDABLE", r.status); continue; }
    const j = await r.json();
    console.log(id, "OK", j.author_name, "|", j.title);
  }
}
if (cmd === "list") await list(args[0], args[1]);
else if (cmd === "subs") await subs(args[0], args[1]);
else if (cmd === "handle") { for (const h of args) await handle(h); }
else if (cmd === "check") await check(args);
else console.log("usage: list <channelId> [max] | subs <videoId> [lang] | check <ids...>");
