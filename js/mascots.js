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

  function svg(id = "eagle", mood = "happy", bg) {
    const d = DRAW[id] || DRAW.eagle;
    const back = bg ? `<circle cx="50" cy="52" r="48" fill="${bg}"/>` : "";
    return `<svg viewBox="0 0 100 100" aria-hidden="true">${back}<g transform="translate(50 52) scale(.92) translate(-50 -52)">${d(mood)}</g></svg>`;
  }

  window.Mascots = { svg, LIST, get: (id) => LIST.find((x) => x.id === id) || LIST[0], byCode: (c) => LIST.find((x) => x.code === c), READY: ["de"], current: "eagle" };
})();
