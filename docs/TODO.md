# TODO (keep this list current: tick items off and add new requests)

## Now
- [ ] Audio loudness:
  - Run `node tools/dev/normalize.mjs de|fr|hu`.
  - Re-measure with `loud.mjs`.
  - Retune `TARGET_RMS` in `js/speech.js` so the runtime gain stays close to 1.
  - Then commit the audio.
- [ ] `meKo`: turn plain "-다" meanings into polite "-요" forms.
  - Examples: 있다→있어요, 하다→해요, 았다→았어요, 이다→이에요, 춥다→추워요.
  - For the 라고 branch, add 예요/이에요 depending on the final consonant (batchim).
- [ ] Run `tools/dev/lessontest.py` and `vtest.py` for de, fr and hu. Commit and push after the fish_key check.

## Vocabulary (at least 7,500 per language, A1–C1)
- [ ] zh to B1. Register zh in `lang.js` and `sw.js`, then add grammar, situations and feed (follow the 가벼운학습지 CHINESE books).
- [ ] ja to B1 (follow the 가벼운학습지 JAPANESE books; `js/data/ja/` exists).
- [ ] fr to C1, at least 7,500 words (now 1,881).
- [ ] hu: B2 and C1 content, plus words up to 7,500 (now 1,714).
- [ ] de: 5,575 now, needs to reach 7,500.
- [ ] Then es (Spain plus 🇲🇽), ru, ar.

## Older open requests
- [ ] Feed: real current trends and issues, refreshed weekly; TTS for post bodies and comments; photo credits.
- [ ] 회화: a "listen and choose the meaning" exercise.
- [ ] iPad-specific layout.
- [ ] Sync isn't working properly. Investigate it, and look at the "app resets after leaving" report.
- [ ] Chat mic is unreliable. The listen rewrite is done; verify it on a device.
- [ ] Fish `gen all` for sentences that are still missing audio (check that every word and sentence has a file).
- [ ] Better overall layout polish.
- [ ] FLUX local setup (see the side project in HISTORY.md).
