// 두 기기 동기화 모의 테스트: node tools/dev/synctest.js
const fs = require("fs"), vm = require("vm");
const src = fs.readFileSync(__dirname + "/../../js/sync.js", "utf8").replace(/^Sync\.init\(\);?\s*$/m, "");
const cloud = {}; let clock = 1000;
function device(name) {
  const store = {}; const ls = { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => (store[k] = String(v)), removeItem: (k) => delete store[k] };
  const events = [];
  const user = { uid: "u1", email: "x", emailVerified: true };
  const fsM = { getFirestore: () => ({}), doc: () => "ref", getDoc: async () => ({ exists: () => true, data: () => ({ stores: JSON.parse(JSON.stringify(cloud)) }) }), setDoc: async (r, d) => Object.assign(cloud, JSON.parse(JSON.stringify(d.stores))), serverTimestamp: () => 0 };
  const authM = { getAuth: () => ({}), onAuthStateChanged: (a, cb) => setTimeout(() => cb(user)) };
  const win = { LANG: { INFO: { de: { store: "S" } }, store: "S" }, dispatchEvent: (e) => events.push(e.type), AI: { firebaseApp: async () => ({ base: "", app: {} }) } };
  const ctx = { window: win, localStorage: ls, sessionStorage: ls, document: { addEventListener() {}, visibilityState: "visible" }, AI: win.AI, console, setTimeout, clearTimeout, CustomEvent: class { constructor(t) { this.type = t; } }, Date: { now: () => ++clock }, JSON, Object, Math, Set, Promise };
  ctx.import = null; vm.createContext(ctx);
  const code = src.replace(/import\(g\.base \+ "firebase-auth\.js"\)/, "Promise.resolve(__authM)").replace(/import\(g\.base \+ "firebase-firestore\.js"\)/, "Promise.resolve(__fsM)");
  ctx.__authM = authM; ctx.__fsM = fsM; ctx.location = { reload() { throw new Error("reload!"); } };
  vm.runInContext(code + ";this.Sync=window.Sync;", ctx);
  ls.setItem("mallang-sync-on", "1");
  return { name, ls, events, Sync: ctx.Sync, get: () => JSON.parse(store.S || "{}"), set(o) { store.S = JSON.stringify(o); ctx.Sync.dirty("S"); } };
}
(async () => {
  const A = device("A"), B = device("B");
  const tick = () => new Promise((r) => setTimeout(r, 5)); const go = async (d) => { await d.Sync.sync(); await tick(); await d.Sync.sync(); };
  A.set({ xp: 10, words: { a: 1 } }); await go(A);
  await go(B); console.log("B got A:", JSON.stringify(B.get()));
  A.set({ xp: 20, words: { a: 1, b: 1 } }); B.set({ xp: 15, words: { a: 1, c: 1 } });
  await go(A); await go(B); await go(A);
  console.log("A:", JSON.stringify(A.get()), "B:", JSON.stringify(B.get()), "cloud:", cloud.S && cloud.S.v);
  console.log("events B", B.events, "A", A.events);
  const ok = A.get().xp === 20 && B.get().words.b && B.get().words.c && A.get().words.c;
  console.log(ok ? "PASS" : "FAIL");
})().catch((e) => console.log("ERR", e));
