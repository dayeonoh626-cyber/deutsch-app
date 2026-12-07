// 녹음 파일들의 실제 크기(LUFS)를 재요: node loud.mjs <lang> [표본수] → loud-<lang>.json
import { readdirSync, writeFileSync, existsSync, readFileSync } from "fs";
import { execFile } from "child_process";
const lang = process.argv[2] || "de";
const n = +(process.argv[3] || 0);
const dir = `C:/Users/dayeon/Mallang/audio/${lang}/`;
let files = readdirSync(dir).filter((f) => f.endsWith(".mp3"));
if (n) files = files.sort(() => Math.random() - 0.5).slice(0, n);
const outF = `loud-${lang}${n ? "-sample" : ""}.json`;
const res = existsSync(outF) && !n ? JSON.parse(readFileSync(outF, "utf8")) : {};
files = files.filter((f) => !(f in res));
const measure = (f) => new Promise((ok) => {
  execFile("ffmpeg", ["-hide_banner", "-nostats", "-i", dir + f, "-af", "ebur128=peak=true", "-f", "null", "-"], { maxBuffer: 1 << 24 }, (e, so, se) => {
    const I = se.match(/I:\s+(-?[\d.]+) LUFS/g), P = se.match(/Peak:\s+(-?[\d.]+) dBFS/g);
    const last = (a) => (a ? parseFloat(a[a.length - 1].split(":")[1]) : null);
    ok([f, last(I), last(P)]);
  });
});
let i = 0, done = 0;
const t0 = Date.now();
async function worker() {
  while (i < files.length) {
    const f = files[i++];
    const [k, I, P] = await measure(f);
    res[k] = [I, P];
    if (++done % 500 === 0) { writeFileSync(outF, JSON.stringify(res)); console.log(done, "/", files.length, Math.round((Date.now() - t0) / 1000) + "s"); }
  }
}
await Promise.all(Array.from({ length: 10 }, worker));
writeFileSync(outF, JSON.stringify(res));
const v = Object.values(res).map((x) => x[0]).filter((x) => x != null && x > -70).sort((a, b) => a - b);
const q = (p) => v[Math.floor(p * (v.length - 1))];
console.log(lang, "files", v.length, "min", q(0), "p5", q(0.05), "p25", q(0.25), "median", q(0.5), "p75", q(0.75), "p95", q(0.95), "max", q(1));
