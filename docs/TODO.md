# TODO (keep this list current: tick items off and add new requests)


## 밤샘 작업 (2026-12-27 베를린 06:30까지, 사용자 요청)
- [x] C2 단계 만들기: 단어 1차, 문법 4과, 회화 4상황, 읽기 3편 (주요 8개 언어)
- [x] C2 단어 늘리기: 언어마다 274–393개 (ar만 300개 미만)
- [x] C2 문법 9과·회화 12개·읽기 11편 (`c2/`)
- [x] 세계 한 바퀴 51개 언어 화면 점검: 넘침 없음
- [x] C2 최종: 문법 11과(fr 10)·회화 21개·읽기 19편, 읽기 75편, 생활 회화 17묶음 (v442). 밤샘 작업 끝.
- [ ] 단어 뜻·회화·문법 해석 뽑아 읽고 고치기 (계속)
- [ ] 화면 다듬기 (계속)
## Now (2026-12-24)
- [ ] 다음 후보: 화면(UX) 계속 다듬기(사용자 요청 2026-12-26).
- [ ] 약속한 것: 단어 해석 더 읽고 고치기, 나머지 언어 B2·C1 단어 추가.
- 목표(사용자 요청): 모든 언어를 C1까지 → 그다음 스웨덴어(sv) 새로 추가. 끝난 언어(단어 7,500+, C1 문법): de fr hu zh es ja ru ar pl. "세계 한 바퀴" 11개 언어(sv pl da tr id sw hi vi fi th ta)는 가볍게 코스(`js/data/fun/`)까지 끝남: 더 채우라고 하기 전에는 늘리지 않기. 남은 일: PC에서 녹음(ar B2·C1, sv·pl·da 전체, 새 8개 언어), 이 묶음의 릴스, 매주 피드 소식(다음 2027-01-01쯤).
- [x] 아랍어 B2: 단어 1,303 · 문법 10과.
- [x] 아랍어 C1: 단어 1,506 · 문법 10과 (전체 6,564).
- [x] 아랍어 7,534단어 완료. C1 회화는 8개 언어 모두 됨(js/data/c1talk/). PC에서 C1 회화 녹음하기.
- [x] 폴란드어 A1~C1 채움(7,521단어, 문법 50과, 회화 상황 32개). 목표 완료. 릴스와 실제 게시물(pl-real.js)은 비어 있음.
- [ ] 스웨덴어(sv): A1~C1 완료(6,117단어). 녹음(PC)·릴스·실제 게시물도 비어 있음.
- [ ] Fish 음성 녹음(.fish_key 있는 PC에서): 폴란드어 전체(목소리 정하기: tools/fish_voice.json, js/speech.js FISH_VOICES), 아랍어 B2. 사용자 요청으로 그 전엔 소리를 빼 둠(speech.js `can`): 녹음 후 폴란드어는 lang.js의 `mute: true`를 지우고, 아랍어 B2는 manifest에 들어가면 저절로 켜짐.
- [x] Audio loudness:
  - Run `node tools/dev/normalize.mjs de|fr|hu`.
  - Re-measure with `loud.mjs`.
  - Retune `TARGET_RMS` in `js/speech.js` so the runtime gain stays close to 1.
  - Then commit the audio.
- [x] `meKo`: turn plain "-다" meanings into polite "-요" forms.
  - Examples: 있다→있어요, 하다→해요, 았다→았어요, 이다→이에요, 춥다→추워요.
  - For the 라고 branch, add 예요/이에요 depending on the final consonant (batchim).
- [x] Run `tools/dev/lessontest.py` and `vtest.py` for de, fr and hu. Commit and push after the fish_key check.

## Right now (handoff 2026-12-07 late; user feedback from phone)
- [x] Remove "오늘 레슨 N개 끝! 이어서 해요" line on home.
- [x] Black bar at top = hidden toast peeking → toast fully hidden (opacity/visibility).
- [x] Rounded frame while typing ("레이아웃 미쳤니", grammar too): body got class `typing`, which matched the chat bubble `.typing` style → renamed to `kb-typing`.
- [x] Quiz screens: header line above progress bar (`.q-crumb`: what you are doing + 🔥 streak), via MutationObserver in app.js.
- [x] 단어장 card: blue gradient removed → white card in app tone.
- [ ] 따라쓰기 input "too high": CSS `body.in-quiz.kb-typing .view > div:has(.answer-box){margin-top:auto}` should pin it right above the keyboard — NOT yet verified (Playwright could not find the input inside #lIn; check what element answerInput renders, then screenshot with focus).
- [ ] Ask the user for a screenshot if 문법 layout still looks wrong after the kb-typing fix.
- [ ] Missing Fish audio (~1,400 de/fr/hu) generation was interrupted: rerun `node tools/fish_tts.mjs gen all --lang de|fr|hu` (skips existing), then commit audio.
- [ ] zh: A1 is 532/650 (js/data/zh/vocab-a1-3.js added, NOT registered in lang.js yet).

## Vocabulary (at least 7,500 per language, A1–C1)
- [ ] zh to B1 (A1 done: 668 words in vocab-a1..a1-4; A2 done: 773 words in vocab-a2..a2-3; B1 done: 1001 words in vocab-b1..b1-5. NEXT for zh: grammar (A1-B1), situations, feed, then register in lang.js + sw.js, dedupe against all A1/A2 files). zh OPENED 2026-12-08 at user request (vocab A1-B1, grammar A1 10 lessons, 6 A1 situations, 10 feed posts). Still to add: grammar A2/B1, situations A2/B1, feed weekly news block, Fish audio for zh: done 2026-12-08
- [ ] ja to B1 (follow the 가벼운학습지 JAPANESE books; `js/data/ja/` exists).
- [ ] fr to C1, at least 7,500 words (now 1,881).
- [ ] hu: B2 and C1 content, plus words up to 7,500 (now 1,714).
- [ ] de: 5,575 now, needs to reach 7,500.
- [ ] Then es (Spain plus 🇲🇽), ru, ar.

## Reels (2026-12-08)
- [x] Feed opens on reels (real Shorts) with a 💬 learning sheet; de/fr/hu/zh 12 each.
- [ ] Check on a real iPhone: autoplay, tap to unmute, swipe feel.
- [ ] Add more reels over time (RSS lists only the latest 15 Shorts per channel; find more channels), and reels for ja/es/ru/ar when those open.

## Older open requests
- [x] Feed: real current trends and issues, refreshed weekly; TTS for post bodies and comments; photo credits.
- [x] 회화: a "listen and choose the meaning" exercise.
- [x] iPad-specific layout.
- [x] Sync isn't working properly. Investigate it, and look at the "app resets after leaving" report.
- [ ] Chat mic is unreliable. The listen rewrite is done; verify it on a device.
- [ ] Fish `gen all` for sentences that are still missing audio (check that every word and sentence has a file).
- [ ] Better overall layout polish. (Pass 1 done 2026-12-07: hero label/title overlap, story avatars, duplicate page titles under subtabs, compact streak chip, 4:5 feed photos. Next: chat, grammar detail, settings.)
- [ ] FLUX local setup (see the side project in HISTORY.md).

## Done 2026-12-07 (Mallang session 1)
- Audio: all de/fr/hu files are at -18 LUFS (spread was 23 dB, now about ±0.5 dB). TARGET_RMS is 0.168. fish_tts.mjs auto-normalizes new files.
- meKo polite forms; a 회화 "듣고 뜻" tab; iPad layout (≥768px); sync merges both devices (tools/dev/synctest.js); feed photo credits plus 🔊 on comments; first weekly trend block; the quiz screen is pinned while typing.
- Still unverified on a real device: the chat mic, and the iOS keyboard pinning.

## Done 2026-12-24
- [x] Save sentences (🔖) everywhere a sentence appears; louder playback with a slider that really changes loudness.
- [ ] Verify on the user's phone: loudness at 5–10, 🐢 slow playback quality (WSOLA), silent mode.
- **2026-12-25 사용자 요청**: 스웨덴어를 C1까지 끝낸 다음 de·fr·ja·zh·hu 를 원어민처럼 말할 수 있는 수준으로 더 발전시키기 (관용구, 구어체, 뉘앙스, C1 이상 회화·문법).
- **사용자 요청**: 스페인어(es)도 원어민 수준으로 (de·fr·ja·zh·hu 와 함께). 순서: 회화(완료) → 슬랭·문화 단어 → 말투·뉘앙스 문법.
- "세계 한 바퀴" 22개 언어는 모두 가볍게 코스로 완성(2026-12-25). 예전 sv·pl·da·tr 단계별 목표는 더 이상 하지 않음. 남은 일: 녹음(PC), 원어민 확인(특히 nv·mi·sa·grc).
