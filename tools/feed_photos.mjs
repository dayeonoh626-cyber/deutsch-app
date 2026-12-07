// 피드 사진: AI 그림 대신 인터넷의 예쁜 실사 사진 (Openverse · 무료 · 키 없음)
// 저작권: 상업적 이용·수정이 허락된 CC 사진만 (CC0 · CC BY · CC BY-SA) → 사진마다 작가·라이선스를 표시해요.
// node tools/feed_photos.mjs           → 아직 실사로 안 바꾼 것만
// node tools/feed_photos.mjs bike_lane_city  → 그 사진만 다시
import fs from "node:fs";
import path from "node:path";
import { IMAGES } from "./feed_images.mjs";

const OUT = path.resolve("feed/img");
const CRED = path.join(OUT, "credits.json");
const credits = fs.existsSync(CRED) ? JSON.parse(fs.readFileSync(CRED, "utf8")) : {};
const only = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const STOP = /\b(cinematic|photo|photography|aesthetic|style|blurred|like a|minimal|background|flash|close-up|closeup|top view|overhead|shot|scene|at night|night)\b/gi;

// 설명만으로는 잘 안 나오는 것들은 검색어를 직접
const Q = {
  brain_neon: "neon lights city", therapy_couch: "cozy living room sofa", hourglass: "hourglass", galaxy: "milky way stars",
  phone_drama: "smartphone hand coffee", tabloid_magazines: "magazines newsstand", red_carpet: "red carpet", tv_dark_room: "cozy movie night",
  crime_tape: "city street night lights", period_castle: "castle interior", monday_alarm: "alarm clock morning", burnout_night: "laptop desk night lamp",
  messy_room: "cozy bedroom", breakup_icecream: "ice cream cone", love_letter: "love letter", dating_app: "couple coffee date",
  anime_style_city: "sunset city skyline", octopus: "octopus", deep_sea: "coral reef", crow_city: "crow bird", owl_night: "owl",
};
function queries(key, desc) {
  const first = desc.split(",")[0].replace(STOP, " ").replace(/\b(a|an|the|with|of|in|on|and|at|from|for|like)\b/gi, " ").replace(/\s+/g, " ").trim();
  const w = first.split(" ");
  return [Q[key], first, w.slice(0, 3).join(" "), w.slice(0, 2).join(" "), key.replace(/_/g, " ")].filter((x, i, a) => x && a.indexOf(x) === i);
}
async function search(q) {
  const u = "https://api.openverse.org/v1/images/?" + new URLSearchParams({ q, license_type: "commercial,modification", page_size: "20", mature: "false" });
  const r = await fetch(u, { headers: { "User-Agent": "mallang-feed-photos/1.0" } });
  if (r.status === 429) { console.log("rate limit, waiting 70s"); await sleep(70000); return search(q); }
  if (!r.ok) return [];
  const j = await r.json();
  return (j.results || []).filter((x) => x.width >= 600 && x.height >= 450 && x.width / x.height < 2.2 && x.height / x.width < 1.6 && /^(by|by-sa|cc0|pdm)$/.test(x.license));
}
function imgUrl(x) {
  if (/staticflickr\.com/.test(x.url)) return x.url.replace(/(_[a-z])?\.jpg$/, "_z.jpg"); // 플리커 640px
  return x.thumbnail; // Openverse 썸네일 (작게)
}
let n = 0;
for (const [key, desc] of Object.entries(IMAGES)) {
  if (only.length ? !only.includes(key) : credits[key]) continue;
  let done = false;
  for (const q of queries(key, desc)) {
    const res = await search(q);
    await sleep(1500);
    for (const x of res.slice(0, 6)) {
      try {
        const r = await fetch(imgUrl(x), { headers: { "User-Agent": "mallang-feed-photos/1.0" } });
        const ct = r.headers.get("content-type") || "";
        if (!r.ok || !/image\/(jpeg|jpg|png|webp)/.test(ct)) continue;
        const buf = Buffer.from(await r.arrayBuffer());
        if (buf.length < 25000) continue; // 너무 작은(깨진) 파일 건너뛰기
        fs.writeFileSync(path.join(OUT, key + ".jpg"), buf);
        credits[key] = { by: x.creator || "unknown", lic: (x.license === "pdm" ? "Public Domain" : "CC " + x.license.toUpperCase() + " " + (x.license_version || "")).trim(), src: x.foreign_landing_url, title: x.title || "", q };
        fs.writeFileSync(CRED, JSON.stringify(credits, null, 1));
        console.log(++n, key, "←", q, "|", credits[key].by, credits[key].lic);
        done = true;
        break;
      } catch (e) {}
    }
    if (done) break;
  }
  if (!done) console.log("MISS", key);
  await sleep(1200);
}
console.log("done", n);
