# Mallang (말랑): agent guide

Mallang is a language-learning PWA: vanilla JS, no build step, served by GitHub Pages.
- Live: https://dayeonoh626-cyber.github.io/deutsch-app/
- Remote: `origin` = github.com/dayeonoh626-cyber/deutsch-app (branch `main`, Pages from root).
- The repo folder moved from `C:\Users\dayeon\deutsch-app` to `C:\Users\dayeon\Mallang` on 2026-12-07. The old folder is a stale copy; work only here.
- Always reply to the user in **Korean**, warmly and briefly. The user isn't a developer: say what changed on screen, not in code.

Read before working: `docs/TODO.md` (what to do next), `docs/HISTORY.md` (everything done and decided so far), `docs/COMMITS.md` (commit log).

## Hard rules (the user's, non-negotiable)
1. **Never spend money.** Free tiers only: GitHub Pages, Firebase Spark (Gemini free), and Fish Audio `s3-pro-free`. Ask before using any service that could bill.
2. **Never commit secrets.** That means `.fish_key` (gitignored), the Claude API key, the reCAPTCHA secret, `.env` and service-account JSON. Before **every** push:
   - `git ls-files | grep -c fish_key` must print `0`.
   - `git diff --cached` must not contain any key.
3. The repo stays **public**. Don't suggest making it private: free GitHub Pages would stop.
4. Textbooks in `C:\Users\dayeon\Desktop\Study\가벼운학습지\<LANG>` are copyrighted. Follow their curriculum and topics, but write original sentences. The scans have no text layer; OCR them with Windows OCR via `tools/dev/ocr.ps1`.
5. Feed content must never name private people and must never be vulgar.
6. **No `pip install` for the project.**
   - Exception: the ComfyUI-portable pip under `C:\AI`.
   - ffmpeg (winget) and Playwright are already installed.
7. Commit and push after each finished batch, once it's verified, using the push check in rule 2.
   - The user asked (2026-12-24) for finished, verified work to go to `main` automatically, without asking each time.
   - Keep filling content level after level in one go (2026-12-25). Don't stop after each level to wait for "계속".
8. Be frugal with tokens, but everything must actually work. Test with Playwright before you say it's done.
9. **Never put the user's instructions into the app as copy.** (2026-12-24) No text such as "누적 랜덤", "할 때마다 새 문제", "연습용이라 기록은 남지 않아요". Screens carry short labels only; don't explain how a feature was specified.
10. **Keep type small, titles included.** (2026-12-24) Page titles ≤20px, the study word ≤24–26px, scores ≤36px. The caps sit in the last block of `css/style.css`.

## Languages and goals
- Order: de → fr → hu → zh → es → ja → ru → ar → pl → sv. When one is finished, start the next without asking.
- **Extra languages** (user, 2026-12-25): sv, pl, da, tr, id, sw, hi, vi, fi, th, ta, la, eo, grc, nv, mi, ht (Haitian Creole), ka, sa, bn, fa, nl, et, cy, zu, kk, ur, yo, kl, it, pt (Portugal), no (Bokmål), el (modern Greek), qu (Southern Quechua, for Peru), ms, mg, shi (Tashelhit; the user's "베르베르" means Morocco, not Algeria), bo, dz, mn, uz, he, ug, ca (Catalan), is, uk, hy (Armenian), tl (Tagalog), jv (Javanese), ain (Ainu), arc (Aramaic, taught as Classical Syriac) sit together under one menu entry, "세계 한 바퀴" (`more: true` in `js/mascots.js`), not as separate tabs.
  - **All of them stay at the same level: one "가볍게" course only** (level `FUN`, `js/data/fun/<lang>.js`): first phrases, slang and idioms, art and crafts, history and culture, AI and digital words, 3–4 easy grammar lessons, 6 short conversations. Light, casual learning; not serious study and not absurd humor. No 7,500 target. At least 15 daily lessons per language (user, 2026-12-25): 5–8 new words each, `WPL` in `js/app.js`; new words go at the end of `FUN_VOCAB`.
  - `FUN_PLUS(code, 7 lines, {price,…})` at the end of a language file (format in `fun/core.js`) adds the same 4 conversations (market, way, restaurant, inn) and 3 grammar lessons (`-f-q6`, `-f-n10`, `-f-when`). 43 languages have it; nv, kl, qu, shi, bo, dz, ain, arc do not (not certain enough).
  - `FUN_READS` at the end of those 43 files = 5 very short readings (title + 5 sentences; Korean and questions in `fun/core.js`).
  - The old A1–C1 data of sv/pl/da and tr A1 is still in `js/data/<lang>/` but unregistered on purpose. Don't re-register it unless the user asks.
  - Format: `fun/core.js`. `{읽기}` after a text = romanization (hi th ta grc ka sa bn fa kk ur el bo dz mn he ug uk hy arc). grc, nv, kl, qu, shi, bo, dz, ain and arc pass their own situations to `FUN_TALK`. Navajo has only 3 situations, limited to phrases that are certain.
- A language counts as "ready" when it has a key in `FILES` in `js/lang.js`. `Mascots.READY` is legacy.
- Mascots: Bärli (de), Coco (fr), Szürki (hu), Bao (zh), Toro (es), Tsuru (ja), Misha the bear (ru), Jamal the camel (ar), Żubrek the bison (pl), Bosse the moose (sv), Svend the swan (da), Pamuk the cat (tr), Budi the orangutan (id), Twiga the giraffe (sw), Nghé the buffalo (vi), Poju the reindeer (fi), Sheru the tiger (hi), Chang the elephant (th), Mayil the peacock (ta), Remus the wolf (la), Verdo the chameleon (eo), Glauka the owl (grc), Dibé the sheep (nv), Kiri the kiwi (mi), Solèy the flamingo (ht), Gio the goat (ka), Mrigi the deer (sa), Shushuk the river dolphin (bn), Yuz the cheetah (fa), Bloem the cow (nl), Siim the hedgehog (et), Dewi the dragon (cy), Dube the zebra (zu), Barys the snow leopard (kk), Shan the markhor (ur), Ìjàpá the tortoise (yo), Nanu the polar bear (kl), Volpino the fox (it), Lino the lynx (pt), Lunde the puffin (no), Fistiki the donkey (el), Paqucha the alpaca (qu), Tompok the tapir (ms), Gidro the lemur (mg), Izem the lion (shi), Yakpo the yak (bo), Dorji the takin (dz), Moril the horse (mn), Laylak the stork (uz), Duchi the hoopoe (he), Toshqan the hare (ug), Nil the salamander (ca), Kópur the seal (is), Medok the bee (uk), Aro the mouflon (hy), Kiko the tarsier (tl), Kancil the mouse-deer (jv), Repun the orca (ain), Yawna the dove (arc).
  - After adding a mascot run `node tools/dev/mascotfit.js` (centres every drawing in its circle). Menu order and regions: `ORDER` / `REGIONS` in `js/mascots.js`. No flags in "세계 한 바퀴" (user).
- Regional tabs:
  - de: 🇦🇹 / 🇨🇭.
  - fr: 🇧🇪 / 🇨🇭 romande / 🇨🇦 Québec.
  - es: Spain is the default, plus 🇲🇽 Mexico.
  - More (user, 2026-12-25), one file per main language in `js/data/regions/<lang>.js` (line format in `core.js`, keys `r-…`): ar 5, es 5, fr 3, de 4, hu 3, ru 4, ja 6, zh 5. `mute: true` hides sound (Arabic dialects, Shanghainese).
  - Countries and regions are listed separately ("나라별" / "지역별"; `area: true` = region). **No brackets of any kind** in these tabs' names, meanings or notes (user, 2026-12-25): use " · " or rewrite.
- **Vocabulary target: at least 7,500 words per language across A1–C1** (deduped; SLANG/CULT/ART lists don't count).
  - Per-level floor: A1 650 · A2 750 · B1 1000 · B2 1300 · C1 1500.
  - Current order of work: zh and ja to B1 first, then fr to C1, then hu, and so on.
- Count words with `node tools/dev/catcount.js <lang>`.
- Brand: the "Mallang" logo is two square speech bubbles, a white outline and terracotta `#C4532F`, on black `#17181C`.

## Layout
```
index.html, sw.js (cache name baerli-vNN: bump on every asset change), manifest.webmanifest
css/style.css               all styles; newer rules are appended at the end
js/app.js                   router and every screen (vocab, grammar, talk, chat, daily, feed, settings)
js/lang.js                  FILES[lang] = data files loaded in order; also the language menu
js/speech.js                TTS playback, loudness gain, iOS audio unlock, mic
js/kana.js, js/kanatype.js  Japanese kana/romaji conversion; typing practice screen (#/kana/type)
js/lemma.js                 word form in a sentence → dictionary form (de fr es hu ru); used by wordsIn in app.js; Arabic: AR_FIX / arWord
js/categories.js            WORD_CATS topics {id,name,ex,re,pre} and catsOf(w)
js/games-quick.js           short word games for every language (pair, ox, line); best scores in S.quick
js/reels.js                 feed default screen: real YouTube Shorts (official youtube-nocookie embed) + 💬 learning sheet
js/data/c2/                 C2 level (2026-12-26): core.js = talk + reading skeletons (core2–14 = later talk sets with <lang>2–14.js, read2–13 = later readings with <lang>r2–r13.js, <lang>g2–g4.js = more grammar), <lang>.js = grammar (NATIVE_GRAM, 5th field C2) + C2_TALK + C2_READ. Words: <lang>/vocab-c2-N.js. Before adding words to any lower level check they are not already in C2 (ids would shift)
js/data/life/, native/, c1talk/   shared conversation skeletons (core.js) + one file per main language
                            life/core2.js + life/<lang>2.js = second set (ids y-…), core3.js + <lang>3.js = third (z-…), core4.js + <lang>4.js = fourth (w-…), core5.js (v-…), core6.js (u-…, C1), core7.js (t-…, A2·B1), core8.js (s-…, B2·C1), core9.js (s-…, A1·A2), core10.js (q-…, A2–B2), core11.js (p-…, C1), core12.js (o-…, A1·C1), core13.js (n-…, A2·B1), core14.js (m-…, A1·B1·B2), core15.js (l-…, A1·A2·B1·B2), core16.js (k-…, A1·C1), core17.js (j-…, A2·B1·B2), core18.js (i-…, A1·A2·B1·C1), core19.js (h-…, A1–B2), core20.js (g-…, A1–B2), core21.js (e-…, A1–B2), core22.js (b-…, A1·A2·C1), core24.js (c-…, A1–B2), core25.js (d-…, A1–B2), core26.js (a-…, A1–B2), core27.js (aa-…, A1·A2·C1), core28.js (ab-…, A1·B1·C1), core29.js (ac-…, A2·B1·B2), core30.js (ad-…, A1·A2·B1·C1), core31.js (ae-…, A1·A2·B2; next set af-…), core23.js (f-…, A1–B2; a new letter must also be added to the Arabic hush list in js/speech.js); ggplus/<lang>.js, more-<lang>.js = extra grammar questions (format in ggplus/core.js)
js/data/gramx/<lang>.js      more grammar lessons (NATIVE_GRAM format, 5th field = level); <lang>-basic.js = A1/A2, <lang>-mid.js = B1/B2; ggplus/c2-<lang>.js = extra C2 questions (c2b-<lang>.js = second set)
js/data/gramdeep/<lang>*.js  detailed explanations appended to existing grammar lessons (format in core.js: h p x t r ! and n = wrong | right | why). A new grammar lesson needs a block here too
js/data/read/               short graded readings (#/read): core.js = Korean + questions (first option is correct), <lang>.js = one sentence per line
                            core2–27.js + <lang>2–27.js = later sets (READ_FILL2–27; ids must be unique across all sets). Next set: READ_ADD(R, txt) in a new coreN.js
js/data/reels/<lang>.js     FEED_REELS: {id, yt, ch, lvl, topic, t, ko, q, w, x, g; optional s,e = clip seconds for long Shorts} written from each video's captions (zh adds pinyin)
js/feed.js, js/sync.js (Firebase), js/ai.js (Gemini/Claude chat), js/mascots.js, js/config.js
js/data/*.js                German data; js/data/<lang>/*.js for other languages
audio/<lang>/<fnv1a>.mp3    pre-generated Fish TTS: 44.1 kHz mono 64 kbps; the SW doesn't cache it
tools/fish_tts.mjs          generates audio (key in .fish_key); voices in tools/fish_voice.json
tools/feed_images.mjs, feed_photos.mjs   feed images
tools/dev/yomi.cjs          readings for zh/ja sentences → js/data/{zh,ja}/yomi.js. Run `node tools/dev/yomi.cjs zh|ja <folder with pinyin-pro + kuromoji + @node-rs/jieba>` after adding zh/ja text (add `check` to compare with the word list); fixes go in yomi-ja.txt
tools/dev/yt.mjs            list a channel's Shorts, pull captions, check embeddable (no key)
tools/dev/                  test and measurement scripts (see below); outputs go to tools/dev/out/ (gitignored)
```

## Data conventions (breaking these corrupts user progress)
- Wrong word hints under sentences: fix in `js/app.js` with `HINT_FIX` (de fr es hu ru), `HINT_PAIR` (세계 한 바퀴: word → [previous word, next word, whole sentence] regex that hides it), `AR_FIX` (ar), `HINT_SKIP` (zh ja, by neighbouring text).
- Word IDs depend on position: `L.id + "-" + i`. **Only append new words**, never insert or reorder.
  - German: `VOCAB_ADD.push(...)` in a file loaded *before* `vocab.js`.
  - fr/hu and others: `VOCAB_MORE.X = (VOCAB_MORE.X||[]).concat([...])` in a file loaded before `<lang>/vocab.js`.
  - Deduplicate against existing words by lowercase headword.
- Every new data file must be registered in **both** `js/lang.js` `FILES[lang]` **and** `sw.js`. Then bump the SW cache version.
- Categories: `catsOf` matches `raw` parts against `ex`, `re` against the joined parts, and `pre` against each part. A first part made only of digits means num. Watch for substring false positives in Korean: "열" matched 열(fever), and "상하" matched 예상하다.

## Editing conventions
- Files use **CRLF** line endings. Patch scripts read the file, normalize to LF, apply the patch, and write it back with CRLF.
- Write any non-trivial script to a file with the Write tool. Avoid complex heredocs.
- In JS `String.replace`, avoid `$$` in the replacement string.
- Python Playwright tests: set `PYTHONIOENCODING=utf-8` and use raw strings `r"""..."""` for any JS that contains a regex.

## Testing
- Each test starts its own `python -m http.server` on its own port (8772–8776) with `cwd=C:/Users/dayeon/Mallang`.
- `tools/dev/lessontest.py`: smoke test across the screens, per language.
- `tools/dev/vtest.py`: vocab, dictionary and topic tests.
- `tools/dev/bigtest.py`: screenshots.
- `tools/dev/reelstest.py`: reels (swipe, one iframe, learning sheet, posts tab), port 8774.
- `node tools/dev/uiaudit.js PORT LANG name:w:h:touch[:kbHeight] ...`: finds overflow, clipping, overlaps, tiny buttons and inputs hidden by the keyboard, on every screen. Run it after any layout change (320 px phone, landscape phone, iPad, PC).
- Run them with `PYTHONIOENCODING=utf-8 python tools/dev/<x>.py`.
- Audio levels:
  - Measure with `node tools/dev/loud.mjs <lang>`, which writes `loud-<lang>.json` (`[LUFS, peak]` per file).
  - Fix with `node tools/dev/normalize.mjs <lang>`, which aims for −18 LUFS with a limiter.
- Claude can't listen to audio, only measure it. Say so honestly.

## Review, mistakes, listening (js/app.js)
- `S.srs[id] = dueDay*10 + stage`: 1/2/3 = recheck after 3/7/16 days, `GRAD` = done, 0 = daily until it leaves `S.wrong`. At most 200 a day (`S.dueCnt = day*1000 + n`). Keep these as single numbers: sync keeps the larger one.
- Review, the lesson's review step and 오답노트 use typed questions (`typeQuestion`, one-letter slip = one more try).
- Review is ONE list of 50 words (user, 2026-12-28: no split into "어려운 단어" / "복습", lots of repetition): home card → `dueQuiz` / `reviewWords` (wrong → due → fresh → known; resumable via `mallang-rev-<lang>`), lesson review → `reviewFill`.
- `runQuiz({redo: [], rep: 3})`: a wrong word comes back after 3, then 8, then 8 more questions until recalled 3 times (every other time without the example); score and `srsMark` use the first answer only; the queue is saved as `[id, left]`.
- No "나만의 기억법" / mnemonic box (user hated it). Memory features must be real retrieval practice, no time-of-day conditions.
- Accents are spelling (user, 2026-12-28): in `ACC` languages a typed `e` for `é` is not accepted (`accBad`, `accMark`, `ACC_TIP`; one more try, then wrong). `ae` = `ä` stays right; spoken answers are not checked. Every accented letter in the data needs a key in `SPECIAL_KEYS`.
- 오늘의 레슨 is shown as five parts (`LESSON_PARTS`: 단어 · 문법 · 회화 · 작문 · 복습) over the seven `LESSON_STEPS`; home = the level card (`.ls-hero` with the A1–C2 tabs and bar; the user wants this card kept as it is, 2026-12-29) + the five rows, start button on the current row. Keep it calm: no extra cards, no quizzes slipped in between steps.
- Lesson words: 5 learned → quiz at once (+3 earlier ones), four rounds (`wordRound`, `D.wst` only grows). Missed words (`D.miss`) lead the next quiz, 작문 and 복습; today's words are mixed into the review.
- `keepKeyboard` in js/app.js: ★ / 🔖 / 🔊 / 힌트 taps must never close the keyboard; add new such buttons to its `SOFT` list.
- Tablet note = `note.html`: the app in an iframe on the left, a blank Apple Pencil canvas on the right (nothing is saved). Button `#noteBtn` shows only on touch screens ≥700px.
- A wrong word question shows `renderCopy` (write the word once while seeing it, or skip) in every non-quiet `runQuiz` (user, 2026-12-27).
- `S.mist` = 내 실수 노트 (`#/mist`): saved from AI corrections in 작문 and chat, fixed again after 3 and 7 days, up to 5 in each lesson's 작문. `n: 9` = deleted by the user (keep the key, or sync brings it back).
- `findBox` / `findBind(items, text, row)` = 찾기 field above the 회화 and 읽기 lists (30+ items); searches every level.
- `earRun` = 🎧 듣기 (`#/hear` and the lesson's listen step): 섀도잉 / 받아쓰기 per sentence. Hidden where `Speech.mute`.

## Speech internals (js/speech.js)
- Playback gain comes from gated RMS (|v| > 0.02), measured with OfflineAudioContext, with `TARGET_RMS 0.08` clamped to [0.35, 3].
  - It's applied as a Web Audio gain node.
  - For `<audio>`, `volume = elVolume*min(1, g*0.8)`.
  - iOS ignores `.volume`.
- `webAudioOK = AC && (mix || !isIOS || !!navigator.audioSession)`.
- A shared `player` element is woken on the first touch so that delayed auto-read works on iOS.
- `elDone` resolves plays that get interrupted.

## Recurring duties
- **Feed trends are refreshed weekly.** Each feed file `js/data/feed/<lang>.js` ends with a block headed `/* ===== 이번 주 실제 이슈 (YYYY년 MM월 N주) */`.
  - At the start of a session, if that block is more than 7 days old, research the real current news for each language's country (WebSearch).
  - Replace the block with 3–5 posts: topic `news`, light and apolitical, no private people.
  - Use only facts the sources back up, and keep the existing images in `feed/img/`.
- **Reels** (`js/data/reels/<lang>.js`): explanations must come from the video's real captions (`node tools/dev/yt.mjs subs <id> <lang>`), and every id must pass `yt.mjs check`. Only append new reels with new ids.
