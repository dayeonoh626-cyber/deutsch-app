/* 🔄 이메일 로그인 + 기기 간 동기화 (Firebase Auth 이메일/비밀번호 + 메일 인증 → Firestore users/{uid})
   - 메일 인증을 끝낸 계정만 동기화돼요 (Firestore 규칙도 email_verified 확인)
   - 언어별 학습 기록(localStorage 저장소)을 통째로 올리고, 더 새로운 쪽으로 맞춰요
   - 처음 연결하는 기기는 두 기록을 합쳐요(외운 단어·XP 등 잃지 않게)
   - 무료: Firebase Spark 요금제 (Auth + Firestore 무료 한도 안) */
window.Sync = (function () {
  const FLAG = "mallang-sync-on", AT = "mallang-sync-at", PENDING = "mallang-sync-pending", SEEN = "mallang-sync-seen";
  const lsGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  let F = null, user = null, busy = null, timer = null, lastSync = 0, listeners = [];

  function storeKeys() {
    const info = (window.LANG && window.LANG.INFO) || window.LANG_INFO || {};
    const keys = Object.values(info).map((x) => x && x.store).filter(Boolean);
    return [...new Set([...(keys.length ? keys : ["deutsch-app-v1", "mallang-fr-v1", "mallang-hu-v1"]), "deutsch-app-v1", "mallang-fr-v1", "mallang-hu-v1"])];
  }
  const emit = () => listeners.forEach((f) => { try { f(); } catch (e) {} });

  async function fb() {
    if (F) return F;
    const g = await AI.firebaseApp();
    const [authM, fsM] = await Promise.all([import(g.base + "firebase-auth.js"), import(g.base + "firebase-firestore.js")]);
    const auth = authM.getAuth(g.app);
    auth.languageCode = "ko";
    const db = fsM.getFirestore(g.app);
    F = { authM, fsM, auth, db };
    authM.onAuthStateChanged(auth, (u) => {
      user = u;
      if (u && u.emailVerified) { localStorage.setItem(FLAG, "1"); sync().catch(() => {}); }
      emit();
    });
    return F;
  }

  /* ---------- 합치기 (처음 연결할 때만) ---------- */
  function mergeVal(a, b) {
    if (a === undefined) return b;
    if (b === undefined) return a;
    if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
    if (typeof a === "boolean" && typeof b === "boolean") return a || b;
    if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
      const o = {};
      new Set([...Object.keys(a), ...Object.keys(b)]).forEach((k) => (o[k] = mergeVal(a[k], b[k])));
      return o;
    }
    return a; // 문자열·배열 등: 이 기기 값 유지
  }
  function mergeStore(localStr, remoteStr) {
    try {
      const l = JSON.parse(localStr), r = JSON.parse(remoteStr), m = mergeVal(l, r);
      // 연속 학습일: 더 최근 날짜 쪽을 따라요
      if (l.streak && r.streak) m.streak = (r.streak.last || "") > (l.streak.last || "") ? r.streak : (l.streak.last === r.streak.last ? { last: l.streak.last, count: Math.max(l.streak.count, r.streak.count) } : l.streak);
      if (l.today && r.today) m.today = (r.today.date || "") > (l.today.date || "") ? r.today : l.today.date === r.today.date ? { date: l.today.date, xp: Math.max(l.today.xp, r.today.xp) } : l.today;
      return JSON.stringify(m);
    } catch (e) { return localStr; }
  }
  // 채팅 기록은 용량이 커서 올리지 않아요
  const slim = (str) => { try { const o = JSON.parse(str); delete o.chat; return JSON.stringify(o); } catch (e) { return str; } };
  const keepChat = (remote, local) => { try { const r = JSON.parse(remote), l = JSON.parse(local || "{}"); if (l.chat) r.chat = l.chat; return JSON.stringify(r); } catch (e) { return remote; } };

  /* ---------- 동기화 ---------- */
  async function sync() {
    if (busy) return busy;
    busy = (async () => {
      const f = await fb();
      if (!user || !user.emailVerified) return;
      const ref = f.fsM.doc(f.db, "users", user.uid);
      const snap = await f.fsM.getDoc(ref);
      const remote = (snap.exists() && snap.data().stores) || {};
      const at = lsGet(AT, {}), pending = lsGet(PENDING, {}), seen = lsGet(SEEN, {});
      const up = {};
      let changedCurrent = false;
      const cur = window.LANG && window.LANG.store;
      for (const k of storeKeys()) {
        const local = localStorage.getItem(k), r = remote[k];
        if (!r && local) { up[k] = { v: slim(local), at: at[k] || Date.now() }; continue; }
        if (!r) continue;
        if (!local) { localStorage.setItem(k, r.v); at[k] = r.at; if (k === cur) changedCurrent = true; continue; }
        if (!at[k]) { // 이 기기에서 처음 연결: 합치기
          const m = mergeStore(local, r.v);
          localStorage.setItem(k, keepChat(m, local)); const t = Date.now();
          at[k] = t; up[k] = { v: slim(m), at: t };
          if (k === cur && m !== local) changedCurrent = true;
          continue;
        }
        const remoteMoved = r.at !== seen[k]; // 마지막 동기화 뒤에 다른 기기가 올렸는지
        if (pending[k] && remoteMoved) { // 양쪽 다 바뀜: 버리지 말고 합쳐요
          const m = mergeStore(local, r.v), t = Math.max(Date.now(), r.at + 1);
          localStorage.setItem(k, keepChat(m, local)); at[k] = t; up[k] = { v: slim(m), at: t };
          if (k === cur && m !== local) changedCurrent = true;
          continue;
        }
        if (pending[k]) { const t = Math.max(at[k] || 0, r.at + 1); up[k] = { v: slim(local), at: t }; continue; }
        if (remoteMoved && r.at > (seen[k] || 0)) { localStorage.setItem(k, keepChat(r.v, local)); at[k] = r.at; seen[k] = r.at; if (k === cur) changedCurrent = true; }
      }
      if (Object.keys(up).length) {
        await f.fsM.setDoc(ref, { stores: up, email: user.email, updated: f.fsM.serverTimestamp() }, { merge: true });
        Object.entries(up).forEach(([k, x]) => { at[k] = x.at; seen[k] = x.at; });
      }
      Object.keys(remote).forEach((k) => { if (!up[k] && remote[k] && seen[k] === undefined) seen[k] = remote[k].at; });
      // 올리는 동안 새로 저장된 것은 다음 번에 올라가게 남겨 둬요
      const p2 = lsGet(PENDING, {}); Object.keys(pending).forEach((k) => { if (!(at[k] < (lsGet(AT, {})[k] || 0))) delete p2[k]; });
      lsSet(AT, Object.assign(lsGet(AT, {}), at)); lsSet(PENDING, p2); lsSet(SEEN, seen);
      lastSync = Date.now(); emit();
      // 화면을 새로 고치지 않고, 앱이 들고 있는 기록을 방금 받은 것으로 바꿔요 (낡은 기록으로 덮어쓰기 방지)
      if (changedCurrent) window.dispatchEvent(new CustomEvent("mallang-synced", { detail: cur }));
    })().finally(() => { busy = null; });
    return busy;
  }

  // 앱이 저장할 때마다 불러요 → 4초 모아서 올리기
  function dirty(key) {
    if (!localStorage.getItem(FLAG)) return;
    const at = lsGet(AT, {}), p = lsGet(PENDING, {});
    at[key] = Date.now(); p[key] = 1; lsSet(AT, at); lsSet(PENDING, p);
    clearTimeout(timer);
    timer = setTimeout(() => sync().catch(() => {}), 4000);
  }
  document.addEventListener("visibilitychange", () => {
    if (!localStorage.getItem(FLAG)) return;
    if (document.visibilityState === "hidden" && Object.keys(lsGet(PENDING, {})).length) { clearTimeout(timer); sync().catch(() => {}); }
    if (document.visibilityState === "visible" && Date.now() - lastSync > 60000) sync().catch(() => {});
  });
  function init() { if (localStorage.getItem(FLAG)) fb().catch((e) => console.warn("[sync]", e)); }

  /* ---------- 오류 메시지 ---------- */
  function msg(e) {
    const c = String((e && e.code) || e && e.message || e);
    const M = {
      "auth/invalid-email": "이메일 형식이 맞지 않아요.",
      "auth/missing-password": "비밀번호를 입력해 주세요.",
      "auth/weak-password": "비밀번호는 6자 이상으로 해 주세요.",
      "auth/email-already-in-use": "이미 가입된 이메일이에요. '로그인'을 눌러 주세요.",
      "auth/invalid-credential": "이메일 또는 비밀번호가 맞지 않아요.",
      "auth/wrong-password": "비밀번호가 맞지 않아요.",
      "auth/user-not-found": "가입되지 않은 이메일이에요. '회원가입'을 눌러 주세요.",
      "auth/too-many-requests": "시도가 너무 많아요. 잠시 후 다시 해 주세요.",
      "auth/operation-not-allowed": "Firebase 콘솔에서 '이메일/비밀번호' 로그인이 아직 꺼져 있어요.",
      "auth/unauthorized-domain": "이 주소가 Firebase 승인 도메인에 없어요.",
      "auth/network-request-failed": "인터넷 연결을 확인해 주세요.",
      "permission-denied": "동기화 권한이 없어요. 메일 인증을 끝냈는지, Firestore 규칙을 확인해 주세요.",
    };
    for (const k in M) if (c.includes(k)) return M[k];
    if (/firestore|database.*not.*exist|NOT_FOUND/i.test(c)) return "Firestore 데이터베이스가 아직 없어요. 콘솔에서 만들어 주세요.";
    return "오류가 났어요: " + c.slice(0, 120);
  }

  /* ---------- 설정 화면 카드 ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function mount(el, toast) {
    let off = false;
    const draw = () => {
      if (off || !document.body.contains(el)) return;
      if (!F) {
        el.innerHTML = `<div class="card stack">
          <div style="font-weight:800">🔄 다른 기기와 동기화</div>
          <p class="small muted" style="margin:0">이메일로 로그인하면 폰·PC 어디서든 외운 단어·XP·연속 학습일이 똑같이 이어져요.</p>
          <button class="btn btn-block" id="syStart">이메일로 로그인 / 가입</button></div>`;
        el.querySelector("#syStart").onclick = () => { el.querySelector("#syStart").textContent = "불러오는 중…"; fb().then(draw, (e) => { toast(msg(e)); draw(); }); };
        return;
      }
      if (!user) {
        el.innerHTML = `<div class="card stack">
          <div style="font-weight:800">🔄 이메일로 로그인</div>
          <input class="input" id="syEmail" type="email" placeholder="이메일" autocomplete="email" />
          <input class="input" id="syPw" type="password" placeholder="비밀번호 (6자 이상)" autocomplete="current-password" />
          <div class="grid-2"><button class="btn" id="syIn">로그인</button><button class="btn btn-ghost" id="syUp">회원가입</button></div>
          <button class="small muted" id="syReset" style="background:none;border:0;cursor:pointer;text-decoration:underline">비밀번호를 잊었어요</button>
          <p class="small muted" style="margin:0">가입하면 인증 메일이 가요. 메일 속 링크를 눌러야 동기화가 시작돼요.</p></div>`;
        const em = () => el.querySelector("#syEmail").value.trim(), pw = () => el.querySelector("#syPw").value;
        el.querySelector("#syIn").onclick = () => F.authM.signInWithEmailAndPassword(F.auth, em(), pw()).then(() => toast("로그인했어요"), (e) => toast(msg(e)));
        el.querySelector("#syUp").onclick = () => F.authM.createUserWithEmailAndPassword(F.auth, em(), pw())
          .then((c) => F.authM.sendEmailVerification(c.user)).then(() => toast("인증 메일을 보냈어요 📧"), (e) => toast(msg(e)));
        el.querySelector("#syReset").onclick = () => em() ? F.authM.sendPasswordResetEmail(F.auth, em()).then(() => toast("비밀번호 재설정 메일을 보냈어요"), (e) => toast(msg(e))) : toast("이메일을 먼저 입력해 주세요");
        return;
      }
      if (!user.emailVerified) {
        el.innerHTML = `<div class="card stack">
          <div style="font-weight:800">📧 메일 인증이 필요해요</div>
          <p class="small" style="margin:0"><b>${esc(user.email)}</b> 메일함(스팸함도!)에서 인증 링크를 눌러 주세요.</p>
          <button class="btn btn-block" id="syCheck">인증 완료했어요</button>
          <div class="grid-2"><button class="btn btn-ghost btn-sm" id="syResend">메일 다시 보내기</button><button class="btn btn-ghost btn-sm" id="syOut">로그아웃</button></div></div>`;
        el.querySelector("#syCheck").onclick = () => user.reload().then(() => { user = F.auth.currentUser; if (user.emailVerified) { localStorage.setItem(FLAG, "1"); user.getIdToken(true).then(() => sync()).then(() => toast("✅ 인증 완료! 동기화했어요"), (e) => toast(msg(e))); } else toast("아직 인증 전이에요. 메일 링크를 눌러 주세요"); draw(); });
        el.querySelector("#syResend").onclick = () => F.authM.sendEmailVerification(user).then(() => toast("다시 보냈어요 📧"), (e) => toast(msg(e)));
        el.querySelector("#syOut").onclick = () => F.authM.signOut(F.auth);
        return;
      }
      el.innerHTML = `<div class="card stack">
        <div class="row-between"><div style="font-weight:800">✅ 동기화 켜짐</div><span class="chip">${esc(user.email)}</span></div>
        <p class="small muted" style="margin:0">${lastSync ? "마지막 동기화: " + new Date(lastSync).toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" }) : "동기화 준비 중…"} · 공부하면 자동으로 올라가요</p>
        <div class="grid-2"><button class="btn btn-sm" id="syNow">지금 동기화</button><button class="btn btn-ghost btn-sm" id="syOut">로그아웃</button></div></div>`;
      el.querySelector("#syNow").onclick = () => sync().then(() => toast("동기화했어요 🔄"), (e) => toast(msg(e)));
      el.querySelector("#syOut").onclick = () => { localStorage.removeItem(FLAG); localStorage.removeItem(AT); F.authM.signOut(F.auth).then(() => toast("로그아웃했어요 (이 기기 기록은 그대로예요)")); };
    };
    listeners.push(draw);
    draw();
    return () => { off = true; listeners = listeners.filter((f) => f !== draw); };
  }

  return { init, dirty, sync, mount };
})();
Sync.init();
