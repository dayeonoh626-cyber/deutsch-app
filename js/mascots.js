/* 언어 친구들 — 나라별 상징 동물 캐릭터 (SVG, 외부 이미지 없음) */
(function () {
  const INK = "#2B2420";

  // 공통 얼굴: 눈·볼·입. mood = happy | wow | sad
  function face(cx, ey, gap, my, mood, o = {}) {
    const r = o.eye || 5.2, ink = o.ink || INK, blush = o.blush || "#FF9A8B";
    const L = cx - gap, R = cx + gap;
    let eyes;
    if (o.closed && mood === "happy") {
      eyes = `<path d="M${L - 4.5} ${ey + 1}q4.5 -5 9 0M${R - 4.5} ${ey + 1}q4.5 -5 9 0" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`;
    } else {
      const rr = mood === "wow" ? r + 0.8 : r;
      eyes = [L, R].map((x) => `<circle cx="${x}" cy="${ey}" r="${rr}" fill="${ink}"/><circle cx="${x + 1.7}" cy="${ey - 1.8}" r="${rr * 0.36}" fill="#fff"/><circle cx="${x - 1.4}" cy="${ey + 1.6}" r="${rr * 0.16}" fill="#fff"/>`).join("");
      if (mood === "sad") eyes += `<path d="M${L - 5} ${ey - 6}l7 -3M${R + 5} ${ey - 6}l-7 -3" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>`;
    }
    const cheeks = o.noBlush ? "" : `<ellipse cx="${L - 3}" cy="${ey + 8}" rx="4.6" ry="2.8" fill="${blush}" opacity=".75"/><ellipse cx="${R + 3}" cy="${ey + 8}" rx="4.6" ry="2.8" fill="${blush}" opacity=".75"/>`;
    let mouth = "";
    if (my != null) {
      if (mood === "wow") mouth = `<ellipse cx="${cx}" cy="${my + 1}" rx="3.2" ry="3.8" fill="${ink}"/><ellipse cx="${cx}" cy="${my + 2.4}" rx="1.9" ry="1.5" fill="#FF7B7B"/>`;
      else if (mood === "sad") mouth = `<path d="M${cx - 4} ${my + 2.5}q4 -4 8 0" fill="none" stroke="${ink}" stroke-width="2.3" stroke-linecap="round"/>`;
      else mouth = `<path d="M${cx - 4.5} ${my}q2.25 3.2 4.5 0q2.25 3.2 4.5 0" fill="none" stroke="${ink}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    return eyes + cheeks + mouth;
  }

  const DRAW = {
    // 🦅 독일 · 독수리 Adli — 똑똑하고 논리적 (동그란 안경)
    eagle(m) {
      return `
        <path d="M20 58 6 66l14 4zM80 58l14 8-14 4z" fill="#6B4430"/>
        <ellipse cx="50" cy="60" rx="34" ry="32" fill="#8A5A3D"/>
        <ellipse cx="50" cy="74" rx="18" ry="14" fill="#B98A66" opacity=".55"/>
        <path d="M18 50c0-20 14-34 32-34s32 14 32 34c0 6-6 9-14 9H32c-8 0-14-3-14-9z" fill="#FFFDF7"/>
        <path d="M44 17c1-6 5-9 8-10-1 3 0 5 2 7 2-3 5-4 8-4-3 3-3 6-3 8z" fill="#FFFDF7"/>
        <path d="M44 51c0-4 3-6 6-6s6 2 6 6c0 3-2 6-6 9-1-3-6-5-6-9z" fill="#F5B027"/>
        <path d="M50 60c-1-2-3-3-5-3" fill="none" stroke="#D88C10" stroke-width="1.4" stroke-linecap="round"/>
        ${face(50, 39, 12, null, m)}
        <g fill="none" stroke="${INK}" stroke-width="2"><circle cx="38" cy="39" r="8.2"/><circle cx="62" cy="39" r="8.2"/><path d="M46.2 38.5q3.8 -2.6 7.6 0"/></g>
        <path d="M40 86h6M54 86h6" stroke="#F5B027" stroke-width="5" stroke-linecap="round"/>`;
    },
    // 🐓 프랑스 · 수탉 Coco — 세련되고 자신감 (줄무늬 스카프)
    rooster(m) {
      return `
        <path d="M78 52c10-8 16-4 14 4-4-2-7 0-10 4 6-1 9 3 6 8-4-3-8-2-11 0z" fill="#2F6FB3"/>
        <ellipse cx="50" cy="58" rx="32" ry="33" fill="#FFF8EC"/>
        <path d="M38 22c-3-9 4-14 9-9 1-8 11-8 11 0 6-5 13 1 8 9z" fill="#E8463A"/>
        <path d="M44 52l7-5 7 5-7 4z" fill="#F5B027"/>
        <path d="M51 56c-3 2-4 8-1 11 4-2 5-8 1-11z" fill="#E8463A"/>
        ${face(51, 41, 11, null, m, { closed: true })}
        <path d="M24 70q26 12 54 0v8q-27 12-54 0z" fill="#fff"/>
        <path d="M24 70q26 12 54 0v3q-27 12-54 0z" fill="#2F6FB3"/><path d="M24 76q26 12 54 0v2.5q-27 12-54 0z" fill="#E8463A"/>
        <path d="M66 77l6 14 6-3-5-12z" fill="#2F6FB3"/>
        <path d="M42 91h6M54 91h6" stroke="#F5B027" stroke-width="4.5" stroke-linecap="round"/>`;
    },
    // 🐂 스페인 · 황소 Toro — 열정적이고 활발 (빨간 반다나)
    bull(m) {
      return `
        <path d="M22 34C12 32 7 24 8 14c6 8 12 10 20 10zM78 34c10-2 15-10 14-20-6 8-12 10-20 10z" fill="#FFE8C2"/>
        <ellipse cx="17" cy="44" rx="10" ry="6" transform="rotate(-20 17 44)" fill="#B85E33"/>
        <ellipse cx="83" cy="44" rx="10" ry="6" transform="rotate(20 83 44)" fill="#B85E33"/>
        <ellipse cx="50" cy="54" rx="32" ry="33" fill="#C96B3B"/>
        <path d="M44 24c2-5 10-5 12 0-3-1-6-1-6 3 0-4-3-4-6-3z" fill="#7A3A1E"/>
        <ellipse cx="50" cy="66" rx="19" ry="13" fill="#F6B5A0"/>
        <ellipse cx="43" cy="66" rx="3" ry="4" fill="#B5604D"/><ellipse cx="57" cy="66" rx="3" ry="4" fill="#B5604D"/>
        ${face(50, 46, 13, 74, m, { blush: "#FF7A6A" })}
        <path d="M26 80q24 12 48 0l-4 9q-20 8-40 0z" fill="#E23B3B"/>
        <circle cx="38" cy="86" r="1.4" fill="#fff"/><circle cx="50" cy="88" r="1.4" fill="#fff"/><circle cx="62" cy="86" r="1.4" fill="#fff"/>`;
    },
    // 🐄 헝가리 · 회색소 Szürki — 듬직하고 다정함 (리라 모양 긴 뿔, 꽃 자수 목도리)
    greycattle(m) {
      return `
        <path d="M26 36C14 34 6 26 6 12c3 6 8 9 14 10 4 1 8 4 10 9zM74 36c12-2 20-10 20-24-3 6-8 9-14 10-4 1-8 4-10 9z" fill="#F3E6CF"/>
        <path d="M6 12c0-3 1-5 2-6M94 12c0-3-1-5-2-6" stroke="#3A332C" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="17" cy="46" rx="10" ry="6" transform="rotate(-18 17 46)" fill="#A9A49C"/>
        <ellipse cx="83" cy="46" rx="10" ry="6" transform="rotate(18 83 46)" fill="#A9A49C"/>
        <ellipse cx="50" cy="55" rx="32" ry="33" fill="#C9C5BE"/>
        <path d="M40 26c3-6 17-6 20 0-4-2-7-1-10 3-3-4-6-5-10-3z" fill="#8F8A82"/>
        <ellipse cx="50" cy="67" rx="19" ry="13" fill="#5F5953"/>
        <ellipse cx="43" cy="67" rx="3" ry="4" fill="#2B2420"/><ellipse cx="57" cy="67" rx="3" ry="4" fill="#2B2420"/>
        ${face(50, 47, 13, null, m, { blush: "#F2A7A0" })}
        ${m === "wow" ? `<ellipse cx="50" cy="75" rx="3" ry="3.4" fill="#EDE6DB"/>` : m === "sad" ? `<path d="M46 77q4 -3.5 8 0" fill="none" stroke="#EDE6DB" stroke-width="2.2" stroke-linecap="round"/>` : `<path d="M45.5 75q2.25 3 4.5 0q2.25 3 4.5 0" fill="none" stroke="#EDE6DB" stroke-width="2.2" stroke-linecap="round"/>`}
        <path d="M26 82q24 11 48 0l-3 8q-21 8-42 0z" fill="#FFFFFF"/>
        <circle cx="38" cy="87" r="2.4" fill="#D7263D"/><circle cx="50" cy="89" r="2.4" fill="#2E7D4F"/><circle cx="62" cy="87" r="2.4" fill="#D7263D"/>`;
    },
    // 🐼 중국 · 판다 Bao — 친근하고 느긋 (대나무 잎)
    panda(m) {
      return `
        <circle cx="24" cy="26" r="11" fill="${INK}"/><circle cx="76" cy="26" r="11" fill="${INK}"/>
        <ellipse cx="50" cy="56" rx="35" ry="33" fill="#FFFFFF"/>
        <ellipse cx="37" cy="50" rx="9" ry="11" transform="rotate(25 37 50)" fill="${INK}"/>
        <ellipse cx="63" cy="50" rx="9" ry="11" transform="rotate(-25 63 50)" fill="${INK}"/>
        ${[38, 62].map((x) => `<circle cx="${x}" cy="50" r="${m === "wow" ? 5.2 : 4.4}" fill="#fff"/><circle cx="${x + 0.6}" cy="50.6" r="${m === "wow" ? 3 : 2.6}" fill="${INK}"/><circle cx="${x + 1.6}" cy="49" r="1" fill="#fff"/>`).join("")}
        ${m === "sad" ? `<path d="M30 41l7 -3M70 41l-7 -3" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>` : ""}
        <ellipse cx="31" cy="64" rx="4.6" ry="2.8" fill="#FFB0B8" opacity=".8"/><ellipse cx="69" cy="64" rx="4.6" ry="2.8" fill="#FFB0B8" opacity=".8"/>
        <ellipse cx="50" cy="61" rx="4.5" ry="3.2" fill="${INK}"/>
        ${face(50, -99, 0, 66, m, { noBlush: true }).replace(/<circle[^>]*cy="-99"[^>]*\/>/g, "").replace(/<path d="M-?[\d.]+ -10[^>]*\/>/g, "")}
        <path d="M66 22c6-10 16-12 22-10-4 6-12 12-22 10z" fill="#7BC46A"/><path d="M66 22l18-8" stroke="#4E9A43" stroke-width="1.4"/>`;
    },
    // 🕊️ 일본 · 두루미 Tsuru — 차분하고 섬세 (빨간 정수리)
    crane(m) {
      return `
        <path d="M22 66c-12 2-16 12-14 18 6-6 12-6 18-6z" fill="${INK}"/>
        <ellipse cx="50" cy="60" rx="31" ry="31" fill="#FFFFFF"/>
        <path d="M26 80c8 8 40 8 48 0-8 4-40 4-48 0z" fill="#E9EEF3"/>
        <circle cx="50" cy="31" r="7.5" fill="#E8463A"/>
        <path d="M30 66q8 10 20 6" fill="none" stroke="#C9D3DD" stroke-width="2" stroke-linecap="round"/>
        <path d="M45 54l5 9 5-9q-5-2-10 0z" fill="#C8A060"/>
        ${face(50, 47, 11, null, m, { closed: true, eye: 4.6 })}
        <path d="M43 90v4M57 90v4" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
    },
    // 🐻 러시아 · 곰 Misha — 씩씩하고 따뜻함 (빨간 털모자)
    // 🫎 스웨덴 · 무스(älg) Bosse — 느긋하고 다정함 (노랑·파랑 목도리)
    moose(m) {
      return `
        <path d="M34 28C22 28 14 24 9 14c-3 8-1 15 4 19-4 0-7-1-9-3 1 9 9 14 28 11zM66 28c12 0 20-4 25-14 3 8 1 15-4 19 4 0 7-1 9-3-1 9-9 14-28 11z" fill="#E2C49A"/>
        <ellipse cx="22" cy="48" rx="8" ry="4.4" transform="rotate(14 22 48)" fill="#7A5237"/><ellipse cx="78" cy="48" rx="8" ry="4.4" transform="rotate(-14 78 48)" fill="#7A5237"/>
        <path d="M50 24c17 0 26 11 26 27 0 12-3 34-26 34S24 63 24 51c0-16 9-27 26-27z" fill="#96694A"/>
        <path d="M43 26q7-8 14 0l-3 7h-8z" fill="#7A5237"/>
        <ellipse cx="50" cy="69" rx="21" ry="15" fill="#C9A27E"/>
        <ellipse cx="42" cy="63.5" rx="2.4" ry="1.8" fill="#2B2420"/><ellipse cx="58" cy="63.5" rx="2.4" ry="1.8" fill="#2B2420"/>
        <path d="M26 82c13 8 35 8 48 0l1 7c-14 8-36 8-50 0z" fill="#2A66B0"/><path d="M61 87l9-2 3 11-9 1z" fill="#F4C430"/>
        ${face(50, 49, 12, 72, m)}`;
    },
    bear(m) {
      return `
        <circle cx="25" cy="34" r="11" fill="#9A6A45"/><circle cx="75" cy="34" r="11" fill="#9A6A45"/>
        <circle cx="25" cy="34" r="5.5" fill="#D9A77E"/><circle cx="75" cy="34" r="5.5" fill="#D9A77E"/>
        <ellipse cx="50" cy="58" rx="34" ry="32" fill="#A8744C"/>
        <path d="M22 40c4-16 16-24 28-24s24 8 28 24c-8-4-18-6-28-6s-20 2-28 6z" fill="#D8453A"/>
        <path d="M20 40c8-5 19-7 30-7s22 2 30 7l-2 6c-8-4-18-6-28-6s-20 2-28 6z" fill="#FFF6EA"/>
        <circle cx="50" cy="15" r="5" fill="#FFF6EA"/>
        <ellipse cx="50" cy="68" rx="14" ry="10.5" fill="#E9C3A0"/>
        <ellipse cx="50" cy="63" rx="5" ry="3.6" fill="#2B2420"/>
        ${face(50, 54, 12, 69, m)}`;
    },
    // 🦬 폴란드 · 들소(żubr) Żubrek — 순하고 듬직함 (빨간 목도리)
    bison(m) {
      return `
        <path d="M20 36c-9-3-12-12-8-20 3 7 9 11 17 12z" fill="#EFE3CC"/><path d="M80 36c9-3 12-12 8-20-3 7-9 11-17 12z" fill="#EFE3CC"/>
        <ellipse cx="17" cy="45" rx="8" ry="4.6" transform="rotate(20 17 45)" fill="#6B4630"/><ellipse cx="83" cy="45" rx="8" ry="4.6" transform="rotate(-20 83 45)" fill="#6B4630"/>
        <ellipse cx="50" cy="57" rx="33" ry="33" fill="#8A5D3F"/>
        <path d="M20 47c0-20 13-30 30-30s30 10 30 30c-4-5-8-6-11-4-3-5-8-6-11-2-2-5-14-5-16 0-3-4-8-3-11 2-3-2-7-1-11 4z" fill="#5A3A27"/>
        <ellipse cx="50" cy="70" rx="17" ry="12" fill="#D9B796"/>
        <path d="M43 67q1.6 2.2 3.2 0M53.8 67q1.6 2.2 3.2 0" fill="none" stroke="#2B2420" stroke-width="2" stroke-linecap="round"/>
        <path d="M24 80c14 9 38 9 52 0l1 7c-15 9-39 9-54 0z" fill="#D8344A"/><path d="M62 87l9-2 3 12-9 1z" fill="#D8344A"/>
        ${face(50, 54, 12, 75, m)}`;
    },
    // 🦢 덴마크 · 백조(svane) Svend — 포근하고 여유로움 (빨간 목도리에 흰 십자)
    swan(m) {
      return `
        <path d="M47 21q-2-9 5-12 0 5 3 7 1-4 5-5-1 7-5 11z" fill="#fff"/>
        <ellipse cx="50" cy="51" rx="29" ry="31" fill="#fff"/><path d="M23 63c-9 3-12 12-8 20 6-1 11-5 14-10zM77 63c9 3 12 12 8 20-6-1-11-5-14-10z" fill="#F1EEF0"/>
        <path d="M43 57q7-6 14 0l5 7q-12 9-24 0z" fill="#F2913D"/><path d="M42 57q8-9 16 0-3-2-8-2t-8 2z" fill="#2B2420"/>
        <path d="M25 76c14 9 36 9 50 0l1 8c-15 9-37 9-52 0z" fill="#D0263C"/><path d="M61 82l10-2 3 13-10 1z" fill="#D0263C"/><path d="M63.5 86l9-1M66 81.500l1.500 12" stroke="#fff" stroke-width="2"/>
        ${face(50, 47, 13, null, m)}${m === "wow" ? '<ellipse cx="50" cy="71" rx="3" ry="2.600" fill="#2B2420"/>' : ""}`;
    },
    // 🐱 튀르키예 · 고양이 Pamuk — 새침하지만 다정함
    vancat(m) {
      return `
        <path d="M24 38L22 13 42 24zM76 38L78 13 58 24z" fill="#fff"/><path d="M27 31l-1-11 9 6zM73 31l1-11-9 6z" fill="#FFC9C0"/>
        <ellipse cx="50" cy="52" rx="31" ry="30" fill="#fff"/><path d="M38 23q12-6 24 0l-6 11q-6-3-12 0z" fill="#E9A15B"/>
        <circle cx="37" cy="48" r="8" fill="#7CC7E8"/><circle cx="63" cy="48" r="8" fill="#F2B84B"/>
        <path d="M47 57h6l-3 4z" fill="#F08A7C"/><path d="M50 61q-4 5-8 2M50 61q4 5 8 2" fill="none" stroke="#2B2420" stroke-width="2" stroke-linecap="round"/>
        <path d="M24 77c15 9 37 9 52 0l1 8c-16 9-38 9-54 0z" fill="#D8343F"/><circle cx="50" cy="86" r="6" fill="#2E66B8"/><circle cx="50" cy="86" r="3.600" fill="#fff"/><circle cx="50" cy="86" r="1.800" fill="#2B2420"/>
        ${face(50, 48, 13, null, m)}`;
    },
    // 🦧 인도네시아 · 오랑우탄 Budi — 느긋하고 잘 웃음
    orangutan(m) {
      return `
        <path d="M50 14c-26 0-37 20-35 42 1 18 15 30 35 30s34-12 35-30c2-22-9-42-35-42z" fill="#C8622E"/><path d="M42 16q3-8 8-5 5-3 8 5z" fill="#C8622E"/>
        <ellipse cx="25" cy="54" rx="10" ry="16" fill="#8A5A45"/><ellipse cx="75" cy="54" rx="10" ry="16" fill="#8A5A45"/>
        <ellipse cx="50" cy="48" rx="23" ry="18" fill="#F0C6A4"/><ellipse cx="50" cy="65" rx="19" ry="14" fill="#F7D9BF"/><circle cx="47" cy="59" r="1.500" fill="#6B4433"/><circle cx="53" cy="59" r="1.500" fill="#6B4433"/>
        ${face(50, 46, 11, 67, m)}`;
    },
    // 🦒 탄자니아·케냐 · 기린 Twiga — 밝고 넉살 좋음
    giraffe(m) {
      return `
        <path d="M37 24L35 9M63 24l2-15" stroke="#B9783A" stroke-width="4" stroke-linecap="round"/><circle cx="35" cy="9" r="4.500" fill="#6B4433"/><circle cx="65" cy="9" r="4.500" fill="#6B4433"/>
        <ellipse cx="20" cy="37" rx="10" ry="6" transform="rotate(20 20 37)" fill="#F3BF55"/><ellipse cx="80" cy="37" rx="10" ry="6" transform="rotate(-20 80 37)" fill="#F3BF55"/>
        <path d="M50 18c-19 0-28 13-27 30 1 24 11 40 27 40s26-16 27-40c1-17-8-30-27-30z" fill="#F8CC66"/>
        <path d="M44 21l10-1 3 8-8 4-7-4zM27 42l5-4 3 7-6 5zM73 42l-5-4-3 7 6 5z" fill="#C98438"/>
        <ellipse cx="50" cy="71" rx="20" ry="16" fill="#FFE9BC"/><ellipse cx="44" cy="66" rx="2" ry="1.500" fill="#8A5A2B"/><ellipse cx="56" cy="66" rx="2" ry="1.500" fill="#8A5A2B"/>
        ${face(50, 48, 14, 73, m)}`;
    },
    // 🐃 베트남 · 물소 Nghé — 성실하고 수줍음
    buffalo(m) {
      return `
        <path d="M27 34C10 32 6 20 12 10c3 9 11 13 21 15zM73 34c17-2 21-14 15-24-3 9-11 13-21 15z" fill="#D9CDB8"/>
        <ellipse cx="19" cy="46" rx="10" ry="6" transform="rotate(14 19 46)" fill="#5E626E"/><ellipse cx="81" cy="46" rx="10" ry="6" transform="rotate(-14 81 46)" fill="#5E626E"/>
        <path d="M50 22c-20 0-28 13-27 29 1 22 11 36 27 36s26-14 27-36c1-16-7-29-27-29z" fill="#7B808E"/>
        <path d="M24 28L50 8l26 20q-26 10-52 0z" fill="#EBCB86"/><path d="M24 28q26 10 52 0" fill="none" stroke="#C9A35A" stroke-width="2"/>
        <ellipse cx="50" cy="71" rx="21" ry="15" fill="#C9C3C6"/><ellipse cx="43" cy="66" rx="2.600" ry="2" fill="#5E626E"/><ellipse cx="57" cy="66" rx="2.600" ry="2" fill="#5E626E"/>
        ${face(50, 49, 14, 73, m)}`;
    },
    // 🦌 핀란드 · 순록 Poju — 조용하지만 듬직함
    reindeer(m) {
      return `
        <path d="M37 26C30 20 26 14 27 5M30 15q-8 0-10-8M63 26c7-6 11-12 10-21M70 15q8 0 10-8" fill="none" stroke="#9A6F4A" stroke-width="4.500" stroke-linecap="round"/>
        <ellipse cx="20" cy="42" rx="10" ry="6" transform="rotate(16 20 42)" fill="#A97C58"/><ellipse cx="80" cy="42" rx="10" ry="6" transform="rotate(-16 80 42)" fill="#A97C58"/>
        <path d="M50 21c-20 0-28 13-27 29 1 21 11 35 27 35s26-14 27-35c1-16-7-29-27-29z" fill="#B98A64"/>
        <ellipse cx="50" cy="68" rx="19" ry="15" fill="#F2E3D2"/><ellipse cx="50" cy="61" rx="5" ry="3.600" fill="#3A2B26"/>
        <path d="M25 78c14 9 36 9 50 0l1 8c-15 9-37 9-52 0z" fill="#2E66B8"/><path d="M36 82.500v8M31 87h45" stroke="#fff" stroke-width="2.400"/>
        ${face(50, 48, 14, 70, m)}`;
    },
    // 🐯 인도 · 호랑이 Sheru — 호기심 많고 씩씩함
    tiger(m) {
      return `
        <circle cx="25" cy="27" r="10" fill="#EE9A3A"/><circle cx="75" cy="27" r="10" fill="#EE9A3A"/><circle cx="25" cy="27" r="5" fill="#FFD9C2"/><circle cx="75" cy="27" r="5" fill="#FFD9C2"/>
        <ellipse cx="50" cy="52" rx="32" ry="31" fill="#F6A945"/>
        <path d="M50 21v13M42 23l2 9M58 23l-2 9M19 47l10 2M19 57l10-1M81 47l-10 2M81 57l-10-1" stroke="#3A2B26" stroke-width="3.400" stroke-linecap="round"/>
        <ellipse cx="50" cy="66" rx="17" ry="12" fill="#FFF3E2"/><path d="M46 60h8l-4 5z" fill="#D9655B"/>
        ${face(50, 49, 13, 69, m)}`;
    },
    // 🐘 태국 · 코끼리 Chang — 온화하고 웃음이 많음
    elephant(m) {
      return `
        <ellipse cx="18" cy="48" rx="16" ry="21" fill="#8F9DB8"/><ellipse cx="82" cy="48" rx="16" ry="21" fill="#8F9DB8"/><ellipse cx="19" cy="49" rx="9.500" ry="14" fill="#F3C3C6"/><ellipse cx="81" cy="49" rx="9.500" ry="14" fill="#F3C3C6"/>
        <path d="M50 17c-19 0-27 14-26 30 1 17 11 28 26 28s25-11 26-28c1-16-7-30-26-30z" fill="#A9B6CE"/>
        <path d="M43 56q-1 22 3 30 4 6 9 2 4-4-1-6 2-10 3-26z" fill="#98A6C1"/><path d="M45 66h10M45.500 73h8" stroke="#8291AD" stroke-width="1.800" stroke-linecap="round"/>
        <path d="M34 22q16-10 32 0l-3 7q-13-7-26 0z" fill="#F2B84B"/><circle cx="50" cy="20" r="3" fill="#D8343F"/>
        ${face(50, 47, 13, null, m)}`;
    },
    // 🦚 타밀나두·스리랑카 · 공작새 Mayil — 우아하고 춤을 좋아함
    peacock(m) {
      return `
        <path d="M50 92C10 86 2 48 14 24 26 12 40 8 50 8s24 4 36 16c12 24 4 62-36 68z" fill="#2E8B74"/>
        <g fill="#F2C24F"><circle cx="17" cy="44" r="6"/><circle cx="25" cy="25" r="6"/><circle cx="41" cy="15" r="6"/><circle cx="59" cy="15" r="6"/><circle cx="75" cy="25" r="6"/><circle cx="83" cy="44" r="6"/></g><g fill="#1F5FA8"><circle cx="17" cy="44" r="3"/><circle cx="25" cy="25" r="3"/><circle cx="41" cy="15" r="3"/><circle cx="59" cy="15" r="3"/><circle cx="75" cy="25" r="3"/><circle cx="83" cy="44" r="3"/></g>
        <path d="M50 32c-17 0-24 12-24 26 0 18 9 32 24 32s24-14 24-32c0-14-7-26-24-26z" fill="#2F78C4"/><path d="M50 33v-8M45 34l-3-7M55 34l3-7" stroke="#2F78C4" stroke-width="2.400" stroke-linecap="round"/>
        <circle cx="50" cy="24" r="2.600" fill="#F2C24F"/><circle cx="41.500" cy="26" r="2.600" fill="#F2C24F"/><circle cx="58.500" cy="26" r="2.600" fill="#F2C24F"/>
        <circle cx="39" cy="55" r="8" fill="#fff"/><circle cx="61" cy="55" r="8" fill="#fff"/><path d="M44 63q6-4 12 0l-6 9z" fill="#F2A33C"/>
        ${face(50, 55, 11, null, m)}`;
    },
    // 🐮 네덜란드 · 젖소 Bloem — 솔직하고 느긋함
    cow(m) {
      return `
        <path d="M27 24q-12-8-9-17 9 3 14 13zM73 24q12-8 9-17-9 3-14 13z" fill="#E9DCC0"/>
        <ellipse cx="15" cy="37" rx="12" ry="7" fill="#33363F" transform="rotate(-14 15 37)"/><ellipse cx="85" cy="37" rx="12" ry="7" fill="#F4F1EC" stroke="#D9D3CA" transform="rotate(14 85 37)"/>
        <path d="M50 17c-20 0-29 13-28 32 1 20 11 34 28 34s27-14 28-34c1-19-8-32-28-32z" fill="#FBF9F5"/>
        <path d="M50 17c-20 0-29 13-28 32 0 5 1 9 2 12 12 2 20-6 19-19-1-9 3-16 7-25z" fill="#33363F"/><circle cx="39" cy="46" r="7" fill="#FBF9F5"/>
        <ellipse cx="50" cy="69" rx="23" ry="14" fill="#F4B9B4"/><ellipse cx="42" cy="65" rx="2.400" ry="3" fill="#B9736F"/><ellipse cx="58" cy="65" rx="2.400" ry="3" fill="#B9736F"/>
        ${face(50, 46, 11, null, m)}`;
    },
    // 🦎 온 세계 · 카멜레온 Verdo — 누구와도 잘 어울림
    chameleon(m) {
      return `
        <path d="M28 34C30 14 44 6 58 9c14 3 20 14 17 27z" fill="#4E9E4A"/><path d="M34 28l5-9M45 21l4-9M57 20l4-8" stroke="#3E8540" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="50" cy="56" rx="33" ry="27" fill="#6DBB5E"/><path d="M24 66q26 20 52 0-6 17-26 17T24 66z" fill="#A9DB8E"/>
        <circle cx="33" cy="46" r="13" fill="#8FCF78"/><circle cx="67" cy="46" r="13" fill="#8FCF78"/><circle cx="33" cy="46" r="8" fill="#FBFDF6"/><circle cx="67" cy="46" r="8" fill="#FBFDF6"/>
        <path d="M50 20l2.500 5 5.500.8-4 3.900 1 5.500-5-2.600-5 2.600 1-5.500-4-3.900 5.500-.8z" fill="#F3D65B"/>
        ${face(50, 46, 17, 66, m)}`;
    },
    // 🐺 고대 로마 · 늑대 Remus — 의젓하고 의리 있음
    wolf(m) {
      return `
        <path d="M21 42l1-32 20 17zM79 42l-1-32-20 17z" fill="#7C8494"/><path d="M26 34l1-15 10 10zM74 34l-1-15-10 10z" fill="#E9C6C2"/>
        <path d="M50 22c-21 0-34 14-32 32 2 17 15 28 32 32 17-4 30-15 32-32 2-18-11-32-32-32z" fill="#939BAB"/>
        <path d="M50 50c-9-8-24-5-31 5 3 15 15 26 31 31 16-5 28-16 31-31-7-10-22-13-31-5z" fill="#F3F1EE"/>
        <path d="M44 63h12l-6 7z" fill="#33363F"/>
        <path d="M27 24q23-14 46 0" stroke="#5E9A52" fill="none" stroke-width="3" stroke-linecap="round"/><g fill="#6FAE5F"><ellipse cx="32" cy="20" rx="5" ry="2.600" transform="rotate(-40 32 20)"/><ellipse cx="42" cy="16" rx="5" ry="2.600" transform="rotate(-20 42 16)"/><ellipse cx="58" cy="16" rx="5" ry="2.600" transform="rotate(20 58 16)"/><ellipse cx="68" cy="20" rx="5" ry="2.600" transform="rotate(40 68 20)"/></g>
        ${face(50, 48, 14, 71, m)}`;
    },
    // 🦉 고대 그리스 · 부엉이 Glauka — 지혜롭고 질문이 많음
    owl(m) {
      return `
        <path d="M20 34L18 10l18 11zM80 34l2-24-18 11z" fill="#8A6A4C"/>
        <path d="M50 16c-24 0-34 16-34 37s13 35 34 35 34-14 34-35-10-37-34-37z" fill="#A98560"/><path d="M50 58c-13 0-20 8-20 17 5 8 12 13 20 13s15-5 20-13c0-9-7-17-20-17z" fill="#F0E0C6"/>
        <path d="M40 70l3 4 3-4M54 70l3 4 3-4M47 78l3 4 3-4" stroke="#B99A74" stroke-width="2" stroke-linecap="round"/>
        <circle cx="34" cy="44" r="15" fill="#F7EBD6"/><circle cx="66" cy="44" r="15" fill="#F7EBD6"/><circle cx="34" cy="44" r="9.500" fill="#F2C24F"/><circle cx="66" cy="44" r="9.500" fill="#F2C24F"/>
        <path d="M45 52h10l-5 9z" fill="#E08A3C"/>
        ${face(50, 44, 16, null, m)}`;
    },
    // 🐑 나바호 네이션 · 추로양 Dibé — 포근하고 든든함
    sheep(m) {
      return `
        <path d="M22 42C6 40 4 20 18 18c9-1 12 9 6 13M78 42c16-2 18-22 4-24-9-1-12 9-6 13" stroke="#B79B78" stroke-width="7" stroke-linecap="round" fill="none"/>
        <g fill="#F4EBDD"><circle cx="50" cy="24" r="15"/><circle cx="33" cy="30" r="13"/><circle cx="67" cy="30" r="13"/><circle cx="25" cy="46" r="12"/><circle cx="75" cy="46" r="12"/><circle cx="28" cy="64" r="12"/><circle cx="72" cy="64" r="12"/><circle cx="50" cy="78" r="13"/><circle cx="37" cy="75" r="12"/><circle cx="63" cy="75" r="12"/></g>
        <path d="M50 32c-14 0-20 9-19 22 1 14 9 24 19 24s18-10 19-24c1-13-5-22-19-22z" fill="#6E5647"/><path d="M36 33q14-11 28 0-5 7-14 6-9 1-14-6z" fill="#F4EBDD"/>
        <path d="M46 62h8l-4 4z" fill="#3A2B26"/>
        ${face(50, 51, 9, 68, m)}`;
    },
    // 🥝 뉴질랜드 · 키위새 Kiri — 수줍지만 호기심 많음
    kiwi(m) {
      return `
        <path d="M50 17c-23 0-34 16-34 36s13 34 34 34 34-14 34-34-11-36-34-36z" fill="#8B6A4F"/>
        <path d="M30 28l-3-7M40 21l-2-7M50 19v-8M60 21l2-7M70 28l3-7" stroke="#7A5B42" stroke-width="3" stroke-linecap="round"/><path d="M26 66l4 6M36 76l3 5M74 66l-4 6M64 76l-3 5M50 79v6" stroke="#7A5B42" stroke-width="2.600" stroke-linecap="round"/>
        <ellipse cx="50" cy="51" rx="26" ry="19" fill="#B08C6C"/><path d="M46 55h8l-2 28q-2 5-4 0z" fill="#EBD9B8"/>
        <path d="M74 20q8-8 14-2-2 9-14 8z" fill="#5E9A52"/>
        ${face(50, 48, 13, null, m)}`;
    },
    // 🦩 아이티 · 홍학 Solèy — 흥이 많고 따뜻함
    flamingo(m) {
      return `
        <path d="M43 10q7-9 14 0 8-3 7 6-7 7-14 6-8 1-14-6 0-9 7-6z" fill="#F0808A"/>
        <path d="M50 18c-20 0-31 14-31 33s13 35 31 35 31-16 31-35-11-33-31-33z" fill="#F799A2"/><path d="M20 56q-10 8-6 22 10-1 15-10zM80 56q10 8 6 22-10-1-15-10z" fill="#EE7A86"/>
        <circle cx="35" cy="45" r="10" fill="#FFE4E4"/><circle cx="65" cy="45" r="10" fill="#FFE4E4"/>
        <path d="M39 57q11-7 22 0 2 12-11 21-13-9-11-21z" fill="#FFF0E2"/><path d="M43 69q7 4 14 0-2 5-7 9-5-4-7-9z" fill="#33363F"/>
        ${face(50, 45, 15, null, m)}`;
    },
    // 🐐 조지아 · 산염소 Gio — 씩씩하고 손님을 좋아함
    goat(m) {
      return `
        <path d="M35 28C26 16 18 14 10 20c4-14 20-18 32 2zM65 28c9-12 17-14 25-8-4-14-20-18-32 2z" fill="#6E5A48"/>
        <ellipse cx="16" cy="44" rx="12" ry="6" fill="#B58C66" transform="rotate(16 16 44)"/><ellipse cx="84" cy="44" rx="12" ry="6" fill="#B58C66" transform="rotate(-16 84 44)"/>
        <path d="M50 20c-18 0-26 13-25 30 1 18 12 31 25 31s24-13 25-31c1-17-7-30-25-30z" fill="#C79D74"/><path d="M50 20c-5 0-7 14-6 28l-9 14c1 12 8 19 15 19s14-7 15-19l-9-14c1-14-1-28-6-28z" fill="#F5E9D8"/>
        <path d="M44 80q6 15 12 0z" fill="#E4D2B8"/><path d="M45 61h10l-5 5z" fill="#5B463A"/>
        ${face(50, 46, 13, 68, m)}`;
    },
    // 🦌 고대 인도 · 꽃사슴 Mrigi — 차분하고 마음이 맑음
    deer(m) {
      return `
        <path d="M37 24q-3-14-14-18M31 14l-9 3M63 24q3-14 14-18M69 14l9 3" stroke="#8A6242" stroke-width="4" stroke-linecap="round" fill="none"/>
        <ellipse cx="17" cy="38" rx="14" ry="7.500" fill="#C98A56" transform="rotate(18 17 38)"/><ellipse cx="83" cy="38" rx="14" ry="7.500" fill="#C98A56" transform="rotate(-18 83 38)"/><ellipse cx="18" cy="38" rx="8" ry="4" fill="#F6D9C6" transform="rotate(18 18 38)"/><ellipse cx="82" cy="38" rx="8" ry="4" fill="#F6D9C6" transform="rotate(-18 82 38)"/>
        <path d="M50 20c-19 0-28 13-27 30 1 19 12 33 27 33s26-14 27-33c1-17-8-30-27-30z" fill="#D99A63"/><ellipse cx="50" cy="69" rx="17" ry="13" fill="#FBEBDC"/>
        <g fill="#FBEBDC"><circle cx="42" cy="30" r="2.400"/><circle cx="58" cy="30" r="2.400"/><circle cx="50" cy="26" r="2.400"/></g><path d="M50 32c4 2 4 6 0 9-4-3-4-7 0-9z" fill="#E77FA5"/>
        <path d="M45 61h10l-5 5z" fill="#4A332A"/>
        ${face(50, 50, 14, 69, m)}`;
    },
    // 🐬 방글라데시·서벵골 · 강돌고래 Shushuk — 수다를 좋아하고 정이 많음
    dolphin(m) {
      return `
        <path d="M44 24Q46 6 62 5q-5 9 0 20z" fill="#5B8FAF"/><path d="M18 58Q4 60 5 76q12 0 19-9zM82 58q14 2 13 18-12 0-19-9z" fill="#5B8FAF"/>
        <path d="M50 18c-23 0-33 15-33 34s13 34 33 34 33-15 33-34-10-34-33-34z" fill="#7DB0CC"/><path d="M50 54c-15 0-26 7-28 15 6 11 16 17 28 17s22-6 28-17c-2-8-13-15-28-15z" fill="#EAF4F8"/>
        <path d="M38 58q12-7 24 0l-8 18q-4 5-8 0z" fill="#9CC5DA"/><path d="M44 65q6 4 12 0" stroke="#4F7F9C" stroke-width="2" stroke-linecap="round"/>
        ${face(50, 48, 16, null, m)}`;
    },
    // 🐆 이란 · 아시아치타 Yuz — 빠르지만 예의 바름
    cheetah(m) {
      return `
        <circle cx="24" cy="27" r="9.500" fill="#DDA94E"/><circle cx="76" cy="27" r="9.500" fill="#DDA94E"/><circle cx="24" cy="28" r="5" fill="#5A4232"/><circle cx="76" cy="28" r="5" fill="#5A4232"/>
        <ellipse cx="50" cy="52" rx="32" ry="31" fill="#EFC06A"/><ellipse cx="50" cy="67" rx="17" ry="12" fill="#FFF6E4"/>
        <g fill="#5A4232"><circle cx="42" cy="28" r="2.300"/><circle cx="50" cy="25" r="2.300"/><circle cx="58" cy="28" r="2.300"/><circle cx="46" cy="34" r="2"/><circle cx="54" cy="34" r="2"/><circle cx="24" cy="46" r="2.300"/><circle cx="22" cy="55" r="2.300"/><circle cx="26" cy="63" r="2.300"/><circle cx="76" cy="46" r="2.300"/><circle cx="78" cy="55" r="2.300"/><circle cx="74" cy="63" r="2.300"/></g>
        <path d="M41 51q-1 9-5 15M59 51q1 9 5 15" stroke="#5A4232" stroke-width="2.800" stroke-linecap="round" fill="none"/><path d="M45 60h10l-5 5z" fill="#5A4232"/>
        ${face(50, 47, 14, 68, m)}`;
    },
    // 🦔 에스토니아 · 고슴도치 Siim — 조용하지만 속은 따뜻함
    hedgehog(m) {
      return `
        <path d="M50 10l6 9 9-6 3 10 11-2-1 11 11 2-5 10 9 6-8 8 6 9-10 5 1 11H18l1-11-10-5 6-9-8-8 9-6-5-10 11-2-1-11 11 2 3-10 9 6z" fill="#7B5B47"/>
        <circle cx="27" cy="38" r="7" fill="#C99C78"/><circle cx="73" cy="38" r="7" fill="#C99C78"/>
        <path d="M50 30c-18 0-28 12-27 28 1 18 12 30 27 30s26-12 27-30c1-16-9-28-27-28z" fill="#F0D8BC"/>
        <ellipse cx="50" cy="63" rx="5" ry="4" fill="#33363F"/>
        ${face(50, 52, 13, 71, m)}`;
    },
    // 🐲 웨일스 · 빨간 용 Dewi — 노래를 사랑하는 용감함
    dragon(m) {
      return `
        <path d="M30 30L20 8l20 14zM70 30l10-22-20 14z" fill="#F0D9A8"/>
        <path d="M18 50L4 42l5 16-5 14 16-6zM82 50l14-8-5 16 5 14-16-6z" fill="#A93A34"/>
        <path d="M50 16l5 8h-10zM50 18c-22 0-33 14-33 34 0 21 14 35 33 35s33-14 33-35c0-20-11-34-33-34z" fill="#D9534A"/>
        <path d="M44 20l6-10 6 10z" fill="#A93A34"/>
        <path d="M50 56c-14 0-23 6-23 15 3 9 12 16 23 16s20-7 23-16c0-9-9-15-23-15z" fill="#F6C9B4"/>
        <ellipse cx="43" cy="64" rx="2.200" ry="2.800" fill="#A93A34"/><ellipse cx="57" cy="64" rx="2.200" ry="2.800" fill="#A93A34"/>
        ${face(50, 46, 14, 71, m)}`;
    },
    // 🦓 남아프리카 공화국 · 얼룩말 Dube — 리듬을 잘 타고 다정함
    zebra(m) {
      return `
        <path d="M27 34L22 10l16 12zM73 34l5-24-16 12z" fill="#33363F"/><path d="M29 29l-2-11 8 6zM71 29l2-11-8 6z" fill="#F1C9BE"/>
        <path d="M42 22q8-18 16 0z" fill="#33363F"/>
        <path d="M50 18c-20 0-28 14-27 32 1 22 11 38 27 38s26-16 27-38c1-18-7-32-27-32z" fill="#FBF9F5"/>
        <path d="M46 19h8l-4 17zM33 24l9 13-14-6zM67 24l-9 13 14-6zM23 44l11 5-11 3zM77 44l-11 5 11 3zM25 59l10 0-8 6zM75 59l-10 0 8 6z" fill="#33363F"/>
        <path d="M50 62c-11 0-18 5-18 12 2 9 9 14 18 14s16-5 18-14c0-7-7-12-18-12z" fill="#4A4D58"/><ellipse cx="44" cy="69" rx="2" ry="2.600" fill="#22252D"/><ellipse cx="56" cy="69" rx="2" ry="2.600" fill="#22252D"/>
        ${face(50, 50, 12, null, m)}`;
    },
    // 🐆 카자흐스탄 · 눈표범 Barys — 손님 대접에 진심
    snowleopard(m) {
      return `
        <circle cx="26" cy="27" r="11" fill="#AEB4BF"/><circle cx="74" cy="27" r="11" fill="#AEB4BF"/><circle cx="26" cy="28" r="6" fill="#F1D3CD"/><circle cx="74" cy="28" r="6" fill="#F1D3CD"/>
        <path d="M50 17c-23 0-34 14-34 34 0 22 14 36 34 36s34-14 34-36c0-20-11-34-34-34z" fill="#E6E9EE"/>
        <g fill="none" stroke="#7D8492" stroke-width="2.600" stroke-linecap="round"><path d="M44 24a4 4 0 1 0 4 4M58 22a4 4 0 1 1-4 5M33 31a3.500 3.500 0 1 0 4 3M67 31a3.500 3.500 0 1 1-4 3M22 52a3 3 0 1 0 3 3M78 52a3 3 0 1 1-3 3M27 68a3 3 0 1 0 3 2M73 68a3 3 0 1 1-3 2"/></g>
        <ellipse cx="50" cy="68" rx="17" ry="12" fill="#FDFCFA"/><path d="M45 61h10l-5 6z" fill="#D98A86"/>
        ${face(50, 48, 14, 72, m)}`;
    },
    // 🐐 파키스탄 · 마르코르염소 Shan — 시를 좋아하는 낭만파
    markhor(m) {
      return `
        <path d="M38 28C30 24 40 18 32 13s4-7-4-11M62 28c8-4-2-10 6-15s-4-7 4-11" stroke="#7A5C44" stroke-width="7" stroke-linecap="round" fill="none"/>
        <ellipse cx="17" cy="43" rx="12" ry="6" fill="#B98A62" transform="rotate(18 17 43)"/><ellipse cx="83" cy="43" rx="12" ry="6" fill="#B98A62" transform="rotate(-18 83 43)"/>
        <path d="M50 22c-20 0-29 12-28 29 1 19 11 31 28 31s27-12 28-31c1-17-8-29-28-29z" fill="#D3A67B"/>
        <path d="M36 74q4 22 14 24 10-2 14-24z" fill="#F3E8D8"/><ellipse cx="50" cy="66" rx="18" ry="13" fill="#F3E8D8"/><path d="M45 59h10l-5 6z" fill="#5A4334"/>
        ${face(50, 46, 14, 69, m)}`;
    },
    // 🐢 나이지리아 · 꾀돌이 거북 Ìjàpá — 옛이야기 속 꾀돌이
    tortoise(m) {
      return `
        <ellipse cx="50" cy="44" rx="42" ry="34" fill="#7C9A4C"/><path d="M50 12l13 10-5 14H42l-5-14zM18 32l14-6 6 12-9 12-16-3zM82 32l-14-6-6 12 9 12 16-3z" fill="#5E7A36"/>
        <path d="M50 34c-20 0-29 11-28 26 1 17 12 28 28 28s27-11 28-28c1-15-8-26-28-26z" fill="#C6D88B"/>
        <ellipse cx="30" cy="66" rx="5" ry="3.500" fill="#F2B8A0"/><ellipse cx="70" cy="66" rx="5" ry="3.500" fill="#F2B8A0"/>
        ${face(50, 56, 14, 71, m)}`;
    },
    // 🐻‍❄️ 그린란드 · 북극곰 Nanu — 느긋하고 든든함
    polarbear(m) {
      return `
        <circle cx="25" cy="26" r="11" fill="#E9EEF4"/><circle cx="75" cy="26" r="11" fill="#E9EEF4"/><circle cx="25" cy="27" r="6" fill="#C9D4E0"/><circle cx="75" cy="27" r="6" fill="#C9D4E0"/>
        <path d="M50 16c-23 0-34 15-34 35 0 22 14 35 34 35s34-13 34-35c0-20-11-35-34-35z" fill="#FDFDFD" stroke="#D5DEE8" stroke-width="1.500"/>
        <ellipse cx="50" cy="66" rx="17" ry="13" fill="#EEF2F6"/><ellipse cx="50" cy="60" rx="6" ry="4.500" fill="#33363F"/>
        ${face(50, 46, 15, 71, m)}`;
    },
    // 🦊 이탈리아 · 여우 Volpino — 먹는 얘기만 하면 신남
    fox(m) {
      return `
        <path d="M22 46L18 12l24 16zM78 46l4-34-24 16z" fill="#D9713A"/><path d="M25 34l-2-14 12 9zM75 34l2-14-12 9z" fill="#4A3A34"/>
        <path d="M50 24c-21 0-32 13-32 28 0 18 18 34 32 34s32-16 32-34c0-15-11-28-32-28z" fill="#EC8A4C"/>
        <path d="M18 54c10-2 22 4 32 16 10-12 22-18 32-16-2 17-19 32-32 32S20 71 18 54z" fill="#FFF7EE"/>
        <ellipse cx="50" cy="69" rx="5" ry="4" fill="#33363F"/>
        ${face(50, 50, 14, 76, m)}`;
    },
    // 🐱 포르투갈 · 스라소니 Lino — 바다를 보며 생각에 잠김
    lynx(m) {
      return `
        <path d="M24 40L16 8l24 18zM76 40l8-32-24 18z" fill="#C99355"/><path d="M16 8l-1-6 5 9zM84 8l1-6-5 9z" fill="#33363F"/><path d="M25 31l-4-14 11 9zM75 31l4-14-11 9z" fill="#F3DCC0"/>
        <path d="M20 56L10 78l18-4zM80 56l10 22-18-4z" fill="#F3E4CE"/>
        <path d="M50 22c-21 0-31 13-31 30 0 20 13 34 31 34s31-14 31-34c0-17-10-30-31-30z" fill="#DDAA6C"/>
        <g fill="#7A5432"><circle cx="40" cy="31" r="2.200"/><circle cx="50" cy="28" r="2.200"/><circle cx="60" cy="31" r="2.200"/><circle cx="45" cy="37" r="1.800"/><circle cx="55" cy="37" r="1.800"/><circle cx="26" cy="62" r="1.800"/><circle cx="74" cy="62" r="1.800"/></g>
        <ellipse cx="50" cy="69" rx="16" ry="12" fill="#FFF7EC"/><path d="M45 62h10l-5 6z" fill="#B9645C"/>
        ${face(50, 50, 14, 72, m)}`;
    },
    // 🐧 노르웨이 · 바다오리 Lunde — 비가 와도 산책은 필수
    puffin(m) {
      return `
        <path d="M50 12c-23 0-34 16-34 38 0 24 14 40 34 40s34-16 34-40c0-22-11-38-34-38z" fill="#2F3440"/>
        <path d="M17 52C4 60 6 76 14 82c4-8 6-14 8-18zM83 52c13 8 11 24 3 30-4-8-6-14-8-18z" fill="#262A34"/>
        <ellipse cx="50" cy="78" rx="21" ry="12" fill="#FBFAF7"/>
        <path d="M50 28c-6-6-26-4-27 14-1 14 10 22 27 22s28-8 27-22c-1-18-21-20-27-14z" fill="#FBFAF7"/>
        <path d="M38 53q12-9 24 0-3 15-12 17-9-2-12-17z" fill="#F07A3C"/><path d="M38 53q12-9 24 0-12 5-24 0z" fill="#4D6A8F"/><path d="M44 62q6 3 12 0" stroke="#C9552A" stroke-width="2" fill="none" stroke-linecap="round"/>
        ${face(50, 43, 14, null, m)}`;
    },
    // 🫏 그리스 · 당나귀 Fistiki — 느긋하고 고집 있는 섬 친구
    donkey(m) {
      return `
        <path d="M33 40C24 28 22 10 27 4c8 4 14 18 14 32zM67 40c9-12 11-30 6-36-8 4-14 18-14 32z" fill="#8E8F9B"/><path d="M34 34c-5-8-6-18-4-23 4 4 7 13 8 21zM66 34c5-8 6-18 4-23-4 4-7 13-8 21z" fill="#EFC9C0"/>
        <path d="M50 26c-18 0-27 12-26 28 1 22 12 36 26 36s25-14 26-36c1-16-8-28-26-28z" fill="#A3A4B0"/>
        <path d="M42 28q2-12 8-14 6 2 8 14-4 8-8 9-4-1-8-9z" fill="#5C5D6A"/>
        <ellipse cx="50" cy="75" rx="21" ry="15" fill="#F6F1EA"/><ellipse cx="43" cy="71" rx="2.200" ry="3" fill="#5C5D6A"/><ellipse cx="57" cy="71" rx="2.200" ry="3" fill="#5C5D6A"/>
        ${face(50, 50, 14, 79, m)}`;
    },
    // 🦙 페루 · 알파카 Paqucha — 폭신하고 사이좋게
    alpaca(m) {
      return `
        <path d="M34 26L29 6l14 14zM66 26l5-20-14 14z" fill="#E9D6BF"/>
        <path d="M50 10c-9 0-13 5-14 9-9 0-14 7-13 14-7 4-8 13-4 19-5 7-2 16 5 19 1 9 9 15 26 15s25-6 26-15c7-3 10-12 5-19 4-6 3-15-4-19 1-7-4-14-13-14-1-4-5-9-14-9z" fill="#FBF3E8"/>
        <path d="M50 34c-14 0-21 9-20 21 1 14 9 23 20 23s19-9 20-23c1-12-6-21-20-21z" fill="#EBD3B6"/>
        <path d="M36 32q14-9 28 0-4-14-14-14t-14 14z" fill="#FFFDF9"/>
        <ellipse cx="50" cy="67" rx="11" ry="8" fill="#FFF8EE"/><path d="M46 62h8l-4 4z" fill="#7A5645"/>
        <path d="M27 82q23 12 46 0l2 7q-25 13-50 0z" fill="#D8443F"/><path d="M34 88l3-4 3 5zM48 91l3-5 3 5zM62 88l3-4 3 4z" fill="#F5C542"/>
        ${face(50, 52, 12, 70, m)}`;
    },
    // 🌴 말레이시아 · 맥 Tompok — 간식 앞에서 "Boleh!"
    tapir(m) {
      return `
        <ellipse cx="25" cy="27" rx="10" ry="12" fill="#2F323B"/><ellipse cx="75" cy="27" rx="10" ry="12" fill="#2F323B"/><path d="M17 22q8-9 16 0" stroke="#FBFAF7" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M67 22q8-9 16 0" stroke="#FBFAF7" stroke-width="3.500" fill="none" stroke-linecap="round"/>
        <path d="M50 18c-22 0-32 15-32 33 0 22 14 37 32 37s32-15 32-37c0-18-10-33-32-33z" fill="#3A3D47"/>
        <path d="M22 70c4 11 15 18 28 18s24-7 28-18c-8 5-17 7-28 7s-20-2-28-7z" fill="#FBFAF7"/>
        <path d="M41 52q9-8 18 0 4 14 1 24-4 7-10 7t-10-7q-3-10 1-24z" fill="#565A67"/><ellipse cx="46" cy="77" rx="1.900" ry="2.600" fill="#23252C"/><ellipse cx="54" cy="77" rx="1.900" ry="2.600" fill="#23252C"/>
        <circle cx="35" cy="48" r="7" fill="#FBFAF7"/><circle cx="65" cy="48" r="7" fill="#FBFAF7"/>
        ${face(50, 48, 15, null, m)}`;
    },
    // 🌿 마다가스카르 · 여우원숭이 Gidro — 햇볕 쬐기가 취미
    lemur(m) {
      return `
        <circle cx="25" cy="27" r="12" fill="#A9ADB8"/><circle cx="75" cy="27" r="12" fill="#A9ADB8"/><circle cx="25" cy="28" r="7" fill="#FBFAF7"/><circle cx="75" cy="28" r="7" fill="#FBFAF7"/>
        <path d="M50 16c-21 0-33 15-33 34 0 21 14 36 33 36s33-15 33-36c0-19-12-34-33-34z" fill="#A9ADB8"/>
        <path d="M50 38c-7-8-25-7-26 10-1 20 12 33 26 33s27-13 26-33c-1-17-19-18-26-10z" fill="#FBFAF7"/>
        <ellipse cx="36" cy="50" rx="10" ry="11" fill="#33363F"/><ellipse cx="64" cy="50" rx="10" ry="11" fill="#33363F"/><circle cx="36" cy="50" r="6.500" fill="#F2B23E"/><circle cx="64" cy="50" r="6.500" fill="#F2B23E"/>
        <ellipse cx="50" cy="68" rx="7" ry="5" fill="#33363F"/>
        ${face(50, 50, 14, 76, m)}`;
    },
    // 🦁 북아프리카 · 바르바리사자 Izem — 아틀라스산의 낮잠꾸러기
    lion(m) {
      return `
        <path d="M50 6l9 7 11-3 5 10 11 3 0 12 8 8-5 10 4 11-9 7-1 12-11 2-7 9-15-3-15 3-7-9-11-2-1-12-9-7 4-11-5-10 8-8 0-12 11-3 5-10 11 3z" fill="#A9622C"/>
        <circle cx="28" cy="31" r="8" fill="#EDB868"/><circle cx="72" cy="31" r="8" fill="#EDB868"/><circle cx="28" cy="31" r="4" fill="#C97F44"/><circle cx="72" cy="31" r="4" fill="#C97F44"/>
        <path d="M50 26c-18 0-27 12-27 26 0 17 12 28 27 28s27-11 27-28c0-14-9-26-27-26z" fill="#F2C47B"/>
        <ellipse cx="50" cy="66" rx="14" ry="10" fill="#FFF4DF"/><path d="M44 59h12l-6 6z" fill="#5B3A29"/>
        ${face(50, 50, 13, 70, m)}`;
    },
    // 🏔️ 티베트 · 야크 Yakpo — 버터차를 좋아하는 털북숭이
    yak(m) {
      return `
        <path d="M24 34C10 32 6 20 10 8c5 10 12 14 22 16zM76 34c14-2 18-14 14-26-5 10-12 14-22 16z" fill="#E9DCC4"/>
        <path d="M20 42L8 50q8 6 15 2zM80 42l12 8q-8 6-15 2z" fill="#4A3A35"/>
        <path d="M50 18c-21 0-31 14-31 32 0 15 3 28 9 37l4-6 4 9 5-6 4 8 5-7 5 7 4-8 5 6 4-9 4 6c6-9 9-22 9-37 0-18-10-32-31-32z" fill="#5B4740"/>
        <path d="M30 34q4-20 20-20t20 20q-5-4-9-1-3-6-11-2-8-4-11 2-4-3-9 1z" fill="#40312C"/>
        <ellipse cx="50" cy="69" rx="17" ry="12" fill="#EAD9C6"/><ellipse cx="44" cy="66" rx="2.200" ry="2.800" fill="#40312C"/><ellipse cx="56" cy="66" rx="2.200" ry="2.800" fill="#40312C"/>
        <circle cx="36" cy="48" r="7" fill="#FBF6EE"/><circle cx="64" cy="48" r="7" fill="#FBF6EE"/>
        ${face(50, 48, 14, 73, m)}`;
    },
    // 🐉 부탄 · 타킨 Dorji — 행복을 모으는 산친구
    takin(m) {
      return `
        <path d="M44 24C36 12 22 10 14 20c8 0 12 6 14 14 6 0 12-3 16-10zM56 24c8-12 22-14 30-4-8 0-12 6-14 14-6 0-12-3-16-10z" fill="#4B4038"/>
        <path d="M22 44L9 46q4 10 15 9zM78 44l13 2q-4 10-15 9z" fill="#A87B45"/>
        <path d="M50 22c-19 0-28 13-28 30 0 21 12 37 28 37s28-16 28-37c0-17-9-30-28-30z" fill="#D9A85C"/>
        <path d="M50 44c-10 0-15 9-15 21 0 14 6 22 15 22s15-8 15-22c0-12-5-21-15-21z" fill="#5A4636"/>
        <ellipse cx="50" cy="75" rx="13" ry="10" fill="#76604C"/><ellipse cx="45" cy="72" rx="2" ry="2.600" fill="#2F261F"/><ellipse cx="55" cy="72" rx="2" ry="2.600" fill="#2F261F"/>
        ${face(50, 48, 18, 78, m)}`;
    },
    // 🐴 몽골 · 몽골말 Moril — 바람보다 먼저 초원을 달림
    horse(m) {
      return `
        <path d="M30 28L26 6l17 13zM70 28l4-22-17 13z" fill="#C08A55"/><path d="M31 24l-2-12 9 7zM69 24l2-12-9 7z" fill="#F0D3B4"/>
        <path d="M50 18c-19 0-28 14-27 31 1 23 12 43 27 43s26-20 27-43c1-17-8-31-27-31z" fill="#D29C63"/>
        <path d="M50 4c-9 2-15 9-16 19 5-3 7-1 9 5 2-5 5-5 7 2 2-7 5-7 7-2 2-6 4-8 9-5C65 13 59 6 50 4z" fill="#4A352B"/>
        <path d="M46 34h8l2 30H44z" fill="#FBF1E3"/>
        <ellipse cx="50" cy="76" rx="18" ry="14" fill="#F3DEC4"/><ellipse cx="43" cy="72" rx="2.400" ry="3.200" fill="#5B4235"/><ellipse cx="57" cy="72" rx="2.400" ry="3.200" fill="#5B4235"/>
        ${face(50, 49, 16, 81, m)}`;
    },
    // 🕌 우즈베키스탄 · 황새 Laylak — 파란 지붕 위에 집 짓기
    stork(m) {
      return `
        <path d="M50 14c-20 0-31 14-31 32 0 22 14 38 31 38s31-16 31-38c0-18-11-32-31-32z" fill="#FBFAF7"/>
        <path d="M44 15q2-10 9-12-1 6 1 9 4-4 8-3-5 4-6 9z" fill="#E4E2DC"/>
        <path d="M20 60C8 62 6 76 14 84c8-1 14-6 17-12zM80 60c12 2 14 16 6 24-8-1-14-6-17-12z" fill="#2F323B"/>
        <ellipse cx="36" cy="44" rx="9" ry="8" fill="#33363F"/><ellipse cx="64" cy="44" rx="9" ry="8" fill="#33363F"/>
        <path d="M42 54h16l-8 42z" fill="#E2573C"/><path d="M50 54v36" stroke="#B53F29" stroke-width="1.800"/>
        ${face(50, 44, 14, null, m)}`;
    },
    // 🕊️ 이스라엘 · 후투티 Duchi — 멋진 머리 깃이 자랑
    hoopoe(m) {
      return `
        <g stroke="#E0935A" stroke-width="8" stroke-linecap="round"><path d="M50 30V9M41 31L33 11M59 31l8-20M33 36L19 20M67 36l14-16"/></g>
        <g fill="#2F323B"><circle cx="50" cy="7" r="4.500"/><circle cx="32" cy="9" r="4.500"/><circle cx="68" cy="9" r="4.500"/><circle cx="17" cy="18" r="4.500"/><circle cx="83" cy="18" r="4.500"/></g>
        <path d="M50 26c-19 0-29 13-29 29 0 19 13 33 29 33s29-14 29-33c0-16-10-29-29-29z" fill="#E9A56E"/>
        <path d="M25 72q25 14 50 0-7 16-25 16T25 72z" fill="#FBFAF7"/>
        <path d="M45 56h10l-5 26z" fill="#4A3F3A"/>
        ${face(50, 50, 13, null, m)}`;
    },
    // 🍈 위구르 · 토끼 Toshqan — 멜론이라면 어디든 깡충
    hare(m) {
      return `
        <path d="M37 38C27 28 24 10 30 2c9 4 15 18 15 32zM63 38c10-10 13-28 7-36-9 4-15 18-15 32z" fill="#C9A980"/><path d="M38 32c-6-7-8-17-6-24 5 4 9 13 9 23zM62 32c6-7 8-17 6-24-5 4-9 13-9 23z" fill="#F3CFC4"/>
        <path d="M50 30c-20 0-31 13-31 29 0 18 14 30 31 30s31-12 31-30c0-16-11-29-31-29z" fill="#D8BB94"/>
        <ellipse cx="50" cy="73" rx="18" ry="13" fill="#FBF6EC"/><path d="M46 65h8l-4 4.500z" fill="#B9645C"/>
        <path d="M30 71l-14-3M30 75l-13 2M70 71l14-3M70 75l13 2" stroke="#8A6F50" stroke-width="1.600" stroke-linecap="round"/>
        ${face(50, 57, 14, 74, m)}`;
    },
    // 🦎 카탈루냐 · 도롱뇽 Nil — 햇볕 쬐며 반짝이는 걸 좋아함
    salamander(m) {
      return `
        <path d="M76 74c14 2 18-8 12-15-3-3-8-1-7 3" fill="none" stroke="#3E9BB0" stroke-width="7" stroke-linecap="round"/>
        <path d="M22 76l-8 8M78 78l7 8M30 84l-3 8M70 84l3 8" stroke="#3E9BB0" stroke-width="7" stroke-linecap="round"/>
        <ellipse cx="50" cy="55" rx="35" ry="32" fill="#4FB3C6"/>
        <g stroke="#FBF7EA" stroke-width="1.400" stroke-linejoin="round"><path d="M35 27l9-4 3 8-8 4z" fill="#F2B632"/><path d="M45 23l10-1 1 9-8 1z" fill="#E8663C"/><path d="M57 22l9 5-5 8-5-4z" fill="#F7D25A"/><path d="M27 34l7-6 5 7-7 6z" fill="#2F6FB3"/><path d="M67 28l7 7-6 6-6-6z" fill="#7CC36A"/><path d="M42 34l7-1 2 6-6 2z" fill="#7CC36A"/><path d="M52 33l7 2-3 5-5-1z" fill="#2F6FB3"/></g>
        <path d="M22 65q28 22 56 0-6 22-28 22T22 65z" fill="#FBEBC4"/>
        ${face(50, 53, 17, 69, m)}`;
    },
    // 🦭 아이슬란드 · 물범 Kópur — 온천물에 둥둥 떠 있는 걸 좋아함
    seal(m) {
      return `
        <path d="M22 80q-10-6-14 4 8 6 18 2M78 80q10-6 14 4-8 6-18 2" fill="#7F93A6"/>
        <ellipse cx="50" cy="55" rx="36" ry="35" fill="#A9BACA"/>
        <g fill="#8497AA"><circle cx="34" cy="30" r="3"/><circle cx="46" cy="25" r="2.500"/><circle cx="60" cy="27" r="3.500"/><circle cx="70" cy="36" r="2.500"/></g>
        <ellipse cx="50" cy="68" rx="19" ry="14" fill="#EEF3F7"/><ellipse cx="50" cy="60" rx="5" ry="3.500" fill="#3A4653"/>
        <path d="M34 66l-14-3M34 70l-14 2M66 66l14-3M66 70l14 2" stroke="#6E8193" stroke-width="1.500" stroke-linecap="round"/>
        ${face(50, 50, 16, 70, m)}`;
    },
    // 🐒 필리핀 · 안경원숭이 Kiko — 큰 눈으로 밤하늘 보는 걸 좋아함
    tarsier(m) {
      return `
        <path d="M74 74q18 2 14-16" fill="none" stroke="#A9794B" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="20" cy="34" rx="12" ry="14" fill="#B98A5A"/><ellipse cx="80" cy="34" rx="12" ry="14" fill="#B98A5A"/><ellipse cx="20" cy="35" rx="7" ry="9" fill="#F0C9A8"/><ellipse cx="80" cy="35" rx="7" ry="9" fill="#F0C9A8"/>
        <ellipse cx="50" cy="55" rx="35" ry="34" fill="#C99A68"/>
        <circle cx="34" cy="50" r="14.500" fill="#FFF3DC"/><circle cx="66" cy="50" r="14.500" fill="#FFF3DC"/>
        <ellipse cx="50" cy="72" rx="13" ry="9" fill="#F3D9B8"/><ellipse cx="50" cy="64" rx="3.500" ry="2.500" fill="#5B3B22"/>
        ${face(50, 50, 16, 71, m)}`;
    },
    // 🐝 우크라이나 · 꿀벌 Medok — 해바라기밭을 날아다니는 걸 좋아함
    bee(m) {
      return `
        <path d="M36 22Q30 8 22 10M64 22Q70 8 78 10" fill="none" stroke="#4A3524" stroke-width="3" stroke-linecap="round"/><circle cx="22" cy="10" r="4" fill="#4A3524"/><circle cx="78" cy="10" r="4" fill="#4A3524"/>
        <ellipse cx="14" cy="50" rx="12" ry="18" fill="#D9EEF8" transform="rotate(-18 14 50)"/><ellipse cx="86" cy="50" rx="12" ry="18" fill="#D9EEF8" transform="rotate(18 86 50)"/>
        <ellipse cx="50" cy="56" rx="34" ry="34" fill="#F7C53B"/>
        <path d="M31 28q19-12 38 0l5 6q-24-10-48 0z" fill="#4A3524"/><path d="M19 70q31 12 62 0l-5 8q-26 9-52 0z" fill="#4A3524"/><path d="M34 85q16 7 32 0l-7 4q-9 2-18 0z" fill="#4A3524"/>
        ${face(50, 50, 16, 61, m)}`;
    },
    // 🐏 아르메니아 · 산양 Aro — 살구나무 그늘에서 쉬는 걸 좋아함
    mouflon(m) {
      return `
        <path d="M34 28C16 10 2 26 8 44c4 10 14 10 16 2 1-6-5-8-8-4M66 28c18-18 32-2 26 16-4 10-14 10-16 2-1-6 5-8 8-4" fill="none" stroke="#B58A5C" stroke-width="9" stroke-linecap="round"/>
        <path d="M22 54l-12 6 13 5zM78 54l12 6-13 5z" fill="#A5653A"/>
        <ellipse cx="50" cy="57" rx="31" ry="34" fill="#C47C48"/>
        <path d="M38 27q12-10 24 0l-5 9q-7 4-14 0z" fill="#8E5530"/><ellipse cx="50" cy="74" rx="17" ry="14" fill="#F6E3CC"/><ellipse cx="50" cy="66" rx="5" ry="3.500" fill="#4B2F1E"/>
        ${face(50, 53, 15, 74, m)}`;
    },
    // 🦌 자바섬 · 쥐사슴 Kancil — 꾀로 위기를 벗어나는 걸 좋아함
    mousedeer(m) {
      return `
        <ellipse cx="18" cy="30" rx="9" ry="17" fill="#A8683C" transform="rotate(-32 18 30)"/><ellipse cx="82" cy="30" rx="9" ry="17" fill="#A8683C" transform="rotate(32 82 30)"/><ellipse cx="19" cy="31" rx="4.500" ry="11" fill="#F2C7A6" transform="rotate(-32 19 31)"/><ellipse cx="81" cy="31" rx="4.500" ry="11" fill="#F2C7A6" transform="rotate(32 81 31)"/>
        <path d="M50 20C74 20 84 38 80 56 77 74 64 90 50 90S23 74 20 56C16 38 26 20 50 20z" fill="#BF7C4A"/>
        <path d="M50 20q8 12 4 28h-8q-4-16 4-28z" fill="#8A5230"/><path d="M34 70q16-14 32 0-4 18-16 18T34 70z" fill="#FBEFE0"/><ellipse cx="50" cy="66" rx="5.500" ry="4" fill="#3E281A"/>
        <path d="M43 84l-2 8M57 84l2 8" stroke="#FFF9EF" stroke-width="3" stroke-linecap="round"/>
        ${face(50, 52, 18, 73, m)}`;
    },
    // 🐋 아이누모시르 · 범고래 Repun — 먼바다 이야기 들려주는 걸 좋아함
    orca(m) {
      return `
        <path d="M44 24Q46 4 60 2q-2 12 4 24z" fill="#2B3440"/>
        <path d="M16 66Q2 68 4 82q12 2 20-6zM84 66q14 2 12 16-12 2-20-6z" fill="#2B3440"/>
        <ellipse cx="50" cy="55" rx="36" ry="35" fill="#35404D"/>
        <ellipse cx="30" cy="40" rx="8" ry="5" fill="#fff" transform="rotate(-24 30 40)"/><ellipse cx="70" cy="40" rx="8" ry="5" fill="#fff" transform="rotate(24 70 40)"/>
        <path d="M20 62q30-16 60 0-6 27-30 27T20 62z" fill="#F7FAFC"/>
        <circle cx="33" cy="54" r="7" fill="#F7FAFC"/><circle cx="67" cy="54" r="7" fill="#F7FAFC"/>
        ${face(50, 54, 17, 71, m)}`;
    },
    // 🕊️ 아람 · 비둘기 Yawna — 오래된 편지를 나르는 걸 좋아함
    dove(m) {
      return `
        <path d="M18 60Q0 52 4 34q16 2 24 16zM82 60q18-8 14-26-16 2-24 16z" fill="#DCE3EA"/>
        <path d="M46 22q-4-12 4-14 0 6 6 6-2 6-6 8z" fill="#EDF1F5"/>
        <ellipse cx="50" cy="56" rx="34" ry="35" fill="#F7F9FB" stroke="#D3DBE3" stroke-width="1.500"/>
        <path d="M43 60h14l-7 9z" fill="#E8955A"/><circle cx="28" cy="64" r="4" fill="#F8D3CE"/><circle cx="72" cy="64" r="4" fill="#F8D3CE"/>
        <path d="M66 82q10-2 18-10" fill="none" stroke="#7E9A55" stroke-width="2.500" stroke-linecap="round"/><g fill="#93B168"><ellipse cx="73" cy="76" rx="5" ry="2.500" transform="rotate(20 73 76)"/><ellipse cx="80" cy="80" rx="5" ry="2.500" transform="rotate(10 80 80)"/><ellipse cx="83" cy="70" rx="5" ry="2.500" transform="rotate(-60 83 70)"/></g>
        ${face(50, 51, 16, 72, m)}`;
    },
    // 🐪 아랍 · 낙타 Jamal — 느긋하고 지혜로움 (모래빛 터번)
    camel(m) {
      return `
        <ellipse cx="22" cy="44" rx="7" ry="4.5" transform="rotate(-30 22 44)" fill="#C99A5E"/>
        <ellipse cx="78" cy="44" rx="7" ry="4.5" transform="rotate(30 78 44)" fill="#C99A5E"/>
        <ellipse cx="50" cy="56" rx="30" ry="32" fill="#DDB27A"/>
        <path d="M24 38c2-14 13-22 26-22s24 8 26 22c-8-3-17-5-26-5s-18 2-26 5z" fill="#FFF8EC"/>
        <path d="M24 38c8-3 17-5 26-5s18 2 26 5l-1 5c-8-3-16-4-25-4s-17 1-25 4z" fill="#2E9E6B"/>
        <ellipse cx="50" cy="72" rx="17" ry="12" fill="#EBCB9C"/>
        <path d="M44 70q1.5 2 3 0M53 70q1.5 2 3 0" fill="none" stroke="#2B2420" stroke-width="1.8" stroke-linecap="round"/>
        ${face(50, 54, 12, 77, m, { closed: true })}
        <path d="M43 89v4M57 89v4" stroke="#B88449" stroke-width="4" stroke-linecap="round"/>`;
    },
  };

  // 언어 순서 = 확장 로드맵 순서 (독일어 → 프랑스어 → 헝가리어 → 중국어 → 스페인어 → 일본어 → 러시아어 → 아랍어)
  const LIST = [
    { id: "eagle", code: "de", tts: "de-DE", native: "Deutsch", name: "Adli", ko: "아들리", animal: "독수리", flag: "🇩🇪", country: "독일", lang: "독일어", trait: "똑똑하고 논리적", bg: "#FCE9D6", hello: "Hallo! Ich bin Adli." },
    { id: "rooster", code: "fr", tts: "fr-FR", native: "Français", name: "Coco", ko: "코코", animal: "수탉", flag: "🇫🇷", country: "프랑스", lang: "프랑스어", trait: "세련되고 자신감 있음", bg: "#E2ECF8", hello: "Bonjour ! Je suis Coco." },
    { id: "greycattle", code: "hu", tts: "hu-HU", native: "Magyar", name: "Szürki", ko: "쉬르키", animal: "회색소", flag: "🇭🇺", country: "헝가리", lang: "헝가리어", trait: "듬직하고 다정함", bg: "#ECEAE4", hello: "Szia! Szürki vagyok." },
    { id: "crane", code: "ja", tts: "ja-JP", native: "日本語", name: "Tsuru", ko: "츠루", animal: "두루미", flag: "🇯🇵", country: "일본", lang: "일본어", trait: "차분하고 섬세함", bg: "#F3EEF8", hello: "こんにちは！ツルです。" },
    { id: "panda", code: "zh", tts: "zh-CN", native: "中文", name: "Bao", ko: "바오", animal: "판다", flag: "🇨🇳", country: "중국", lang: "중국어", trait: "친근하고 느긋함", bg: "#E5F3E0", hello: "你好！我是包包。" },
    { id: "bull", code: "es", tts: "es-ES", native: "Español", name: "Toro", ko: "토로", animal: "황소", flag: "🇪🇸", country: "스페인", lang: "스페인어", trait: "열정적이고 활발함", bg: "#FCE3DC", hello: "¡Hola! Soy Toro." },
    { id: "bear", code: "ru", tts: "ru-RU", native: "Русский", name: "Misha", ko: "미샤", animal: "곰", flag: "🇷🇺", country: "러시아", lang: "러시아어", trait: "씩씩하고 따뜻함", bg: "#F6E4DA", hello: "Привет! Я Миша." },
    { id: "moose", more: true, code: "sv", tts: "sv-SE", native: "Svenska", name: "Bosse", ko: "보세", animal: "무스", flag: "🇸🇪", country: "스웨덴", lang: "스웨덴어", trait: "느긋하고 다정함", bg: "#E1ECF7", hello: "Hej! Jag heter Bosse." },
    { id: "bison", more: true, code: "pl", tts: "pl-PL", native: "Polski", name: "Żubrek", ko: "주브레크", animal: "들소", flag: "🇵🇱", country: "폴란드", lang: "폴란드어", trait: "순하고 듬직함", bg: "#F9E3E4", hello: "Cześć! Jestem Żubrek." },
    { id: "camel", code: "ar", tts: "ar-SA", native: "العربية", name: "Jamal", ko: "자말", animal: "낙타", flag: "🇸🇦", country: "아랍", lang: "아랍어", trait: "느긋하고 지혜로움", bg: "#F8EEDC", hello: "مرحبا! أنا جمال." },
    { id: "dove", more: true, code: "arc", tts: "syr-SY", native: "ܐܪܡܝܐ", name: "Yawna", ko: "야우나", animal: "비둘기", flag: "🕊️", country: "아람", lang: "아람어", trait: "오래된 편지를 나르는 걸 좋아함", bg: "#EAE6DA", hello: "ܫܠܡܐ! ܫܡܝ ܝܘܢܐ." },
    { id: "orca", more: true, code: "ain", tts: "ain-JP", native: "Aynu itak", name: "Repun", ko: "레푼", animal: "범고래", flag: "🐋", country: "아이누모시르", lang: "아이누어", trait: "먼바다 이야기 들려주는 걸 좋아함", bg: "#D8E6F2", hello: "Irankarapte! Kuani Repun ku=ne." },
    { id: "mousedeer", more: true, code: "jv", tts: "jv-ID", native: "Basa Jawa", name: "Kancil", ko: "칸칠", animal: "쥐사슴", flag: "🦌", country: "자바섬", lang: "자바어", trait: "꾀로 위기를 벗어나는 걸 좋아함", bg: "#EFE3D0", hello: "Halo! Aku Kancil." },
    { id: "mouflon", more: true, code: "hy", tts: "hy-AM", native: "Հայերեն", name: "Aro", ko: "아로", animal: "산양", flag: "🐏", country: "아르메니아", lang: "아르메니아어", trait: "살구나무 그늘에서 쉬는 걸 좋아함", bg: "#FBE6D2", hello: "Բարև։ Ես Արոն եմ։" },
    { id: "bee", more: true, code: "uk", tts: "uk-UA", native: "Українська", name: "Medok", ko: "메도크", animal: "꿀벌", flag: "🐝", country: "우크라이나", lang: "우크라이나어", trait: "해바라기밭을 날아다니는 걸 좋아함", bg: "#FFF3C9", hello: "Привіт! Я Медок." },
    { id: "tarsier", more: true, code: "tl", tts: "fil-PH", native: "Tagalog", name: "Kiko", ko: "키코", animal: "안경원숭이", flag: "🐒", country: "필리핀", lang: "타갈로그어", trait: "큰 눈으로 밤하늘 보는 걸 좋아함", bg: "#F6EBD3", hello: "Kumusta! Ako si Kiko." },
    { id: "seal", more: true, code: "is", tts: "is-IS", native: "Íslenska", name: "Kópur", ko: "코푸르", animal: "물범", flag: "🦭", country: "아이슬란드", lang: "아이슬란드어", trait: "온천물에 둥둥 떠 있는 걸 좋아함", bg: "#DCEBF5", hello: "Halló! Ég heiti Kópur." },
    { id: "salamander", more: true, code: "ca", tts: "ca-ES", native: "Català", name: "Nil", ko: "닐", animal: "도롱뇽", flag: "🦎", country: "카탈루냐", lang: "카탈루냐어", trait: "햇볕 쬐며 반짝이는 걸 좋아함", bg: "#E1F1F4", hello: "Hola! Sóc en Nil." },
    { id: "hare", more: true, code: "ug", tts: "ug-CN", native: "ئۇيغۇرچە", name: "Toshqan", ko: "토시칸", animal: "토끼", flag: "🍈", country: "위구르", lang: "위구르어", trait: "멜론이라면 어디든 깡충", bg: "#F3EAD9", hello: "ياخشىمۇسىز! مەن توشقان." },
    { id: "hoopoe", more: true, code: "he", tts: "he-IL", native: "עברית", name: "Duchi", ko: "두치", animal: "후투티", flag: "🇮🇱", country: "이스라엘", lang: "히브리어", trait: "멋진 머리 깃이 자랑", bg: "#FBE9D8", hello: "שלום! אני דוכי." },
    { id: "stork", more: true, code: "uz", tts: "uz-UZ", native: "Oʻzbekcha", name: "Laylak", ko: "라이락", animal: "황새", flag: "🇺🇿", country: "우즈베키스탄", lang: "우즈베크어", trait: "파란 지붕 위에 집 짓기", bg: "#DDEFF4", hello: "Salom! Men Laylakman." },
    { id: "horse", more: true, code: "mn", tts: "mn-MN", native: "Монгол", name: "Moril", ko: "모릴", animal: "몽골말", flag: "🇲🇳", country: "몽골", lang: "몽골어", trait: "바람보다 먼저 초원을 달림", bg: "#E4F0DC", hello: "Сайн байна уу! Би Морил." },
    { id: "takin", more: true, code: "dz", tts: "dz-BT", native: "རྫོང་ཁ", name: "Dorji", ko: "도르지", animal: "타킨", flag: "🇧🇹", country: "부탄", lang: "종카어", trait: "행복을 모으는 산친구", bg: "#FFF0D2", hello: "ཀུ་ཟུ་བཟང་པོ་ལགས།" },
    { id: "yak", more: true, code: "bo", tts: "bo-CN", native: "བོད་སྐད", name: "Yakpo", ko: "약포", animal: "야크", flag: "🏔️", country: "티베트", lang: "티베트어", trait: "버터차를 좋아하는 털북숭이", bg: "#E3EBF7", hello: "བཀྲ་ཤིས་བདེ་ལེགས།" },
    { id: "lion", more: true, code: "shi", tts: "shi-MA", native: "Tacelḥit", name: "Izem", ko: "이젬", animal: "바르바리사자", flag: "🇲🇦", country: "모로코", lang: "베르베르어", trait: "아틀라스산의 낮잠꾸러기", bg: "#FBEBD0", hello: "Azul! Nkki giɣ Izem." },
    { id: "lemur", more: true, code: "mg", tts: "mg-MG", native: "Malagasy", name: "Gidro", ko: "기드로", animal: "여우원숭이", flag: "🇲🇬", country: "마다가스카르", lang: "말라가시어", trait: "햇볕 쬐기가 취미", bg: "#E3F2EE", hello: "Salama! Gidro no anarako." },
    { id: "tapir", more: true, code: "ms", tts: "ms-MY", native: "Bahasa Melayu", name: "Tompok", ko: "톰폭", animal: "맥", flag: "🇲🇾", country: "말레이시아", lang: "말레이어", trait: "간식 앞에서 \"Boleh!\"", bg: "#E4F0E0", hello: "Helo! Nama saya Tompok." },
    { id: "alpaca", more: true, code: "qu", tts: "qu-PE", native: "Runasimi", name: "Paqucha", ko: "파쿠차", animal: "알파카", flag: "🇵🇪", country: "페루", lang: "케추아어", trait: "폭신하고 사이좋게", bg: "#F9E7E1", hello: "Allinllachu! Ñuqaqa Paqucha kani." },
    { id: "donkey", more: true, code: "el", tts: "el-GR", native: "Ελληνικά", name: "Fistiki", ko: "피스티키", animal: "당나귀", flag: "🇬🇷", country: "그리스", lang: "그리스어", trait: "느긋하고 고집 있는 섬 친구", bg: "#DDEBF8", hello: "Γεια σου! Είμαι ο Φιστίκι." },
    { id: "puffin", more: true, code: "no", tts: "nb-NO", native: "Norsk", name: "Lunde", ko: "룬데", animal: "바다오리", flag: "🇳🇴", country: "노르웨이", lang: "노르웨이어", trait: "비가 와도 산책은 필수", bg: "#E0ECF8", hello: "Hei! Jeg er Lunde." },
    { id: "lynx", more: true, code: "pt", tts: "pt-PT", native: "Português", name: "Lino", ko: "리누", animal: "스라소니", flag: "🇵🇹", country: "포르투갈", lang: "포르투갈어", trait: "바다를 보며 생각에 잠김", bg: "#E3F1EA", hello: "Olá! Eu sou o Lino." },
    { id: "fox", more: true, code: "it", tts: "it-IT", native: "Italiano", name: "Volpino", ko: "볼피노", animal: "여우", flag: "🇮🇹", country: "이탈리아", lang: "이탈리아어", trait: "먹는 얘기만 하면 신남", bg: "#FBE8DC", hello: "Ciao! Sono Volpino." },
    { id: "polarbear", more: true, code: "kl", tts: "kl", native: "Kalaallisut", name: "Nanu", ko: "나누", animal: "북극곰", flag: "🇬🇱", country: "그린란드", lang: "그린란드어", trait: "느긋하고 든든함", bg: "#DCEBF7", hello: "Aluu! Uanga Nanu." },
    { id: "tortoise", more: true, code: "yo", tts: "yo-NG", native: "Yorùbá", name: "Ìjàpá", ko: "이자파", animal: "꾀돌이 거북", flag: "🇳🇬", country: "나이지리아", lang: "요루바어", trait: "옛이야기 속 꾀돌이", bg: "#EAF2D8", hello: "Báwo ni! Orúkọ mi ni Ìjàpá." },
    { id: "markhor", more: true, code: "ur", tts: "ur-PK", native: "اردو", name: "Shan", ko: "샨", animal: "마르코르염소", flag: "🇵🇰", country: "파키스탄", lang: "우르두어", trait: "시를 좋아하는 낭만파", bg: "#E2F2E6", hello: "السلام علیکم! میں شان ہوں۔" },
    { id: "snowleopard", more: true, code: "kk", tts: "kk-KZ", native: "Қазақша", name: "Barys", ko: "바리스", animal: "눈표범", flag: "🇰🇿", country: "카자흐스탄", lang: "카자흐어", trait: "손님 대접에 진심", bg: "#DDF1F3", hello: "Сәлем! Мен Барыспын." },
    { id: "zebra", more: true, code: "zu", tts: "zu-ZA", native: "isiZulu", name: "Dube", ko: "두베", animal: "얼룩말", flag: "🇿🇦", country: "남아프리카 공화국", lang: "줄루어", trait: "리듬을 잘 타고 다정함", bg: "#FCEBD3", hello: "Sawubona! NginguDube." },
    { id: "dragon", more: true, code: "cy", tts: "cy-GB", native: "Cymraeg", name: "Dewi", ko: "데위", animal: "빨간 용", flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿", country: "웨일스", lang: "웨일스어", trait: "노래를 사랑하는 용감함", bg: "#E5F3E4", hello: "Shwmae! Dewi dw i." },
    { id: "hedgehog", more: true, code: "et", tts: "et-EE", native: "Eesti", name: "Siim", ko: "시임", animal: "고슴도치", flag: "🇪🇪", country: "에스토니아", lang: "에스토니아어", trait: "조용하지만 속은 따뜻함", bg: "#E1EFF9", hello: "Tere! Mina olen Siim." },
    { id: "cheetah", more: true, code: "fa", tts: "fa-IR", native: "فارسی", name: "Yuz", ko: "유즈", animal: "아시아치타", flag: "🇮🇷", country: "이란", lang: "페르시아어", trait: "빠르지만 예의 바름", bg: "#FBF0D5", hello: "سلام! من یوز هستم." },
    { id: "dolphin", more: true, code: "bn", tts: "bn-BD", native: "বাংলা", name: "Shushuk", ko: "슈슈크", animal: "강돌고래", flag: "🇧🇩", country: "방글라데시·서벵골", lang: "벵골어", trait: "수다를 좋아하고 정이 많음", bg: "#DDEFF6", hello: "নমস্কার! আমি শুশুক।" },
    { id: "deer", more: true, code: "sa", tts: "hi-IN", native: "संस्कृतम्", name: "Mrigi", ko: "므리기", animal: "꽃사슴", flag: "🪷", country: "고대 인도", lang: "산스크리트어", trait: "차분하고 마음이 맑음", bg: "#F6E9F1", hello: "नमस्ते! अहं मृगी।" },
    { id: "goat", more: true, code: "ka", tts: "ka-GE", native: "ქართული", name: "Gio", ko: "기오", animal: "산염소", flag: "🇬🇪", country: "조지아", lang: "조지아어", trait: "씩씩하고 손님을 좋아함", bg: "#EFE9E0", hello: "გამარჯობა! მე გიო ვარ." },
    { id: "flamingo", more: true, code: "ht", tts: "fr-FR", native: "Kreyòl ayisyen", name: "Solèy", ko: "솔레이", animal: "홍학", flag: "🇭🇹", country: "아이티", lang: "아이티 크레올어", trait: "흥이 많고 따뜻함", bg: "#FDE3E4", hello: "Bonjou! Mwen rele Solèy." },
    { id: "kiwi", more: true, code: "mi", tts: "mi-NZ", native: "te reo Māori", name: "Kiri", ko: "키리", animal: "키위새", flag: "🇳🇿", country: "뉴질랜드", lang: "마오리어", trait: "수줍지만 호기심 많음", bg: "#E2F1E8", hello: "Kia ora! Ko Kiri ahau." },
    { id: "sheep", more: true, code: "nv", tts: "nv", native: "Diné bizaad", name: "Dibé", ko: "디베", animal: "추로양", flag: "🏜️", country: "나바호 네이션", lang: "나바호어", trait: "포근하고 든든함", bg: "#FBE9DC", hello: "Yáʼátʼééh! Shí éí Dibé yinishyé." },
    { id: "owl", more: true, code: "grc", tts: "el-GR", native: "Ἑλληνική", name: "Glauka", ko: "글라우카", animal: "부엉이", flag: "🏺", country: "고대 그리스", lang: "고대 그리스어", trait: "지혜롭고 질문이 많음", bg: "#E6EEF7", hello: "χαῖρε! ἐγὼ Γλαῦκά εἰμι." },
    { id: "wolf", more: true, code: "la", tts: "it-IT", native: "Latina", name: "Remus", ko: "레무스", animal: "늑대", flag: "🏛️", country: "고대 로마", lang: "라틴어", trait: "의젓하고 의리 있음", bg: "#ECE8F4", hello: "Salve! Ego sum Remus." },
    { id: "chameleon", more: true, code: "eo", tts: "eo", native: "Esperanto", name: "Verdo", ko: "베르도", animal: "카멜레온", flag: "🟩", country: "온 세계", lang: "에스페란토", trait: "누구와도 잘 어울림", bg: "#E4F4DF", hello: "Saluton! Mi estas Verdo." },
    { id: "cow", more: true, code: "nl", tts: "nl-NL", native: "Nederlands", name: "Bloem", ko: "블룸", animal: "젖소", flag: "🇳🇱", country: "네덜란드", lang: "네덜란드어", trait: "솔직하고 느긋함", bg: "#E3F0FA", hello: "Hallo! Ik ben Bloem." },
    { id: "peacock", more: true, code: "ta", tts: "ta-IN", native: "தமிழ்", name: "Mayil", ko: "마일", animal: "공작새", flag: "🇮🇳", country: "타밀나두·스리랑카", lang: "타밀어", trait: "우아하고 춤을 좋아함", bg: "#DDF0EE", hello: "வணக்கம்! நான் மயில்." },
    { id: "elephant", more: true, code: "th", tts: "th-TH", native: "ไทย", name: "Chang", ko: "창", animal: "코끼리", flag: "🇹🇭", country: "태국", lang: "태국어", trait: "온화하고 웃음이 많음", bg: "#E6E8F7", hello: "สวัสดีครับ! ผมชื่อช้าง" },
    { id: "tiger", more: true, code: "hi", tts: "hi-IN", native: "हिन्दी", name: "Sheru", ko: "셰루", animal: "호랑이", flag: "🇮🇳", country: "인도", lang: "힌디어", trait: "호기심 많고 씩씩함", bg: "#FFE9CF", hello: "नमस्ते! मैं शेरू हूँ।" },
    { id: "reindeer", more: true, code: "fi", tts: "fi-FI", native: "Suomi", name: "Poju", ko: "포유", animal: "순록", flag: "🇫🇮", country: "핀란드", lang: "핀란드어", trait: "조용하지만 듬직함", bg: "#E0EBF7", hello: "Moi! Olen Poju." },
    { id: "buffalo", more: true, code: "vi", tts: "vi-VN", native: "Tiếng Việt", name: "Nghé", ko: "응애", animal: "물소", flag: "🇻🇳", country: "베트남", lang: "베트남어", trait: "성실하고 수줍음", bg: "#E3F0DC", hello: "Xin chào! Mình là Nghé." },
    { id: "giraffe", more: true, code: "sw", tts: "sw-KE", native: "Kiswahili", name: "Twiga", ko: "트위가", animal: "기린", flag: "🇹🇿", country: "탄자니아·케냐", lang: "스와힐리어", trait: "밝고 넉살 좋음", bg: "#FFF0CC", hello: "Jambo! Mimi ni Twiga." },
    { id: "orangutan", more: true, code: "id", tts: "id-ID", native: "Bahasa Indonesia", name: "Budi", ko: "부디", animal: "오랑우탄", flag: "🇮🇩", country: "인도네시아", lang: "인도네시아어", trait: "느긋하고 잘 웃음", bg: "#FBE6D6", hello: "Halo! Aku Budi." },
    { id: "vancat", more: true, code: "tr", tts: "tr-TR", native: "Türkçe", name: "Pamuk", ko: "파묵", animal: "고양이", flag: "🇹🇷", country: "튀르키예", lang: "터키어", trait: "새침하지만 다정함", bg: "#DDEFF3", hello: "Merhaba! Ben Pamuk." },
    { id: "swan", more: true, code: "da", tts: "da-DK", native: "Dansk", name: "Svend", ko: "스벤", animal: "백조", flag: "🇩🇰", country: "덴마크", lang: "덴마크어", trait: "포근하고 여유로움", bg: "#FBE4E4", hello: "Hej! Jeg hedder Svend." },
  ];

  // 그림마다 [중심 x, 중심 y, 크기] — tools/dev/mascotfit.js 가 재서 넣어요
  const FIT = {"eagle":[49.8,53,0.98],"rooster":[52.7,52.9,0.97],"bull":[49.8,47.8,0.81],"greycattle":[49.7,46,0.73],"bear":[49.7,50.5,1.04],"panda":[52,47.2,0.9],"crane":[44.7,61,1.04],"camel":[49.8,54,1.04],"fox":[49.8,46,0.94],"lynx":[49.7,46.6,0.79],"salamander":[50.6,61.4,0.94],"donkey":[49.8,46.5,0.92],"cow":[50,42,0.89],"moose":[49.8,50.2,0.81],"swan":[50,55.4,0.97],"puffin":[49.7,54.3,0.95],"seal":[49.8,60.8,0.9],"reindeer":[49.8,48,0.83],"hedgehog":[49.7,52.5,1.02],"bison":[49.9,52.5,0.85],"bee":[49.8,48.4,0.86],"dragon":[49.7,50.1,0.87],"goat":[49.7,42.6,0.95],"mouflon":[49.7,46,0.85],"vancat":[49.8,50.5,0.95],"hoopoe":[49.8,44.6,0.94],"cheetah":[49.8,45.6,1.04],"snowleopard":[49.7,47.3,1.04],"stork":[49.8,51.3,0.93],"hare":[49.8,47.9,0.9],"horse":[49.8,46.5,0.96],"markhor":[49.7,47,0.84],"tiger":[49.7,45.5,1.04],"dolphin":[49.8,52.6,0.89],"yak":[49.8,44.8,0.81],"takin":[49.8,47.1,0.98],"peacock":[49.8,48.3,1.03],"elephant":[49.8,47.8,0.94],"buffalo":[49.8,42.6,0.88],"orangutan":[49.7,48.9,1.04],"tapir":[49.8,47.3,1.02],"mousedeer":[49.8,46.3,0.85],"tarsier":[50.3,49.8,0.95],"orca":[49.8,54.5,0.84],"lion":[49.8,51,0.99],"giraffe":[49.8,46.4,1],"zebra":[49.7,46.5,0.97],"tortoise":[49.7,46.2,1.04],"lemur":[49.7,45.5,1.02],"polarbear":[49.7,46.3,1.02],"sheep":[49.7,45,0.89],"flamingo":[49.8,50.2,1],"alpaca":[49.8,50.4,0.92],"kiwi":[53.2,48.5,0.97],"wolf":[49.8,45.2,0.99],"owl":[49.7,46,0.92],"dove":[50,51,0.88],"deer":[49.7,40.9,0.88],"chameleon":[50.1,46.5,1.04]};
  function svg(id = "eagle", mood = "happy", bg) {
    const d = DRAW[id] || DRAW.eagle;
    const f = FIT[id] || [50, 50, 0.9];
    const back = bg ? `<circle cx="50" cy="50" r="49" fill="${bg}"/>` : "";
    return `<svg viewBox="0 0 100 100" aria-hidden="true">${back}<g transform="translate(50 50) scale(${f[2]}) translate(${-f[0]} ${-f[1]})">${d(mood)}</g></svg>`;
  }

  // 메뉴 순서: 주요 언어는 유럽 → 아시아 → 중동, 세계 한 바퀴는 지역별
  const ORDER = "de fr es hu ru zh ja ar".split(" ");
  const REGIONS = [["유럽", "it pt ca el nl sv da no is fi et pl uk cy ka hy"], ["아시아", "tr he fa kk uz ug mn ur hi bn bo dz ta th vi id ms jv tl ain"], ["아프리카", "shi sw zu yo mg"], ["아메리카·오세아니아", "kl nv ht qu mi"], ["옛말과 만든 말", "la grc arc sa eo"]].map(([name, c]) => ({ name, codes: c.split(" ") }));
  REGIONS.forEach((r) => ORDER.push(...r.codes));
  const rank = (c) => { const i = ORDER.indexOf(c.code); return i < 0 ? 999 : i; };
  LIST.sort((a, b) => rank(a) - rank(b));

  window.Mascots = { REGIONS, svg, LIST, get: (id) => LIST.find((x) => x.id === id) || LIST[0], byCode: (c) => LIST.find((x) => x.code === c), READY: ["de"], current: "eagle" };
})();
