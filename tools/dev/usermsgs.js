// 대화 기록(jsonl)에서 사용자가 직접 쓴 메시지만 뽑아요: node usermsgs.js a.jsonl b.jsonl
const fs = require("fs");
for (const f of process.argv.slice(2)) for (const line of fs.readFileSync(f, "utf8").split("\n")) {
  let o; try { o = JSON.parse(line); } catch (e) { continue; }
  if (o.type !== "user" || !o.message || o.isMeta) continue;
  let c = o.message.content; if (Array.isArray(c)) c = c.filter((x) => x.type === "text").map((x) => x.text).join("\n");
  if (!c || typeof c !== "string" || /^<(command|local-command|system|task)/.test(c.trim()) || /^This session is being continued/.test(c)) continue;
  console.log("### " + (o.timestamp || "").slice(0, 16) + "\n" + c.trim() + "\n");
}
