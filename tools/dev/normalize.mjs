// 녹음 파일 음량을 모두 같은 크기(-18 LUFS)로 맞춰요: node normalize.mjs <lang>
// loud-<lang>.json(측정값)을 읽어서 1dB 넘게 차이 나는 파일만 다시 만들어요. 봉우리는 리미터로 눌러 찢어지지 않게.
import { readFileSync, writeFileSync, renameSync, mkdirSync, existsSync, unlinkSync } from "fs";
import { execFile } from "child_process";
const lang = process.argv[2];
const TARGET = -18;
const dir = `C:/Users/dayeon/Mallang/audio/${lang}/`;
const tmp = `C:/Users/dayeon/Mallang/tools/dev/out/norm-${lang}/`;
if (!existsSync(tmp)) mkdirSync(tmp);
const meas = JSON.parse(readFileSync(`C:/Users/dayeon/Mallang/tools/dev/loud-${lang}.json`, "utf8"));
const doneF = `C:/Users/dayeon/Mallang/tools/dev/out/norm-done-${lang}.json`;
const done = existsSync(doneF) ? JSON.parse(readFileSync(doneF, "utf8")) : {};
const jobs = Object.entries(meas).filter(([f, [I]]) => I != null && I > -70 && Math.abs(TARGET - I) >= 1 && !done[f]);
console.log(lang, "to fix", jobs.length, "of", Object.keys(meas).length);
const run = (f, gain) => new Promise((ok) => {
  execFile("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-i", dir + f, "-af", `volume=${gain.toFixed(2)}dB,alimiter=limit=0.85:attack=3:release=60:level=false`, "-ar", "44100", "-ac", "1", "-b:a", "64k", tmp + f], (e) => {
    if (e) return ok(false);
    try { renameSync(tmp + f, dir + f); } catch (er) { try { unlinkSync(tmp + f); } catch (x) {} return ok(false); }
    ok(true);
  });
});
let i = 0, n = 0, bad = 0;
async function worker() {
  while (i < jobs.length) {
    const [f, [I]] = jobs[i++];
    const ok = await run(f, TARGET - I);
    if (ok) done[f] = 1; else bad++;
    if (++n % 500 === 0) { writeFileSync(doneF, JSON.stringify(done)); console.log(n, "/", jobs.length); }
  }
}
await Promise.all(Array.from({ length: 10 }, worker));
writeFileSync(doneF, JSON.stringify(done));
console.log(lang, "fixed", n - bad, "failed", bad);
