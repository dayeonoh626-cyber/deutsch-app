# Deutsch mit Bärli 🐻

곰돌이 Bärli와 함께하는 독일어 공부 웹앱. 설치나 빌드 없이 GitHub Pages에 올리면 바로 쓸 수 있어요.

## 기능

| 메뉴 | 내용 |
|---|---|
| 📚 단어 | A1~C1 레벨별 + 🎨 미술·공예 전문 단어 (총 2,100개 이상, 계속 추가 중 · 모두 예문·해석 포함) · 뜻 고르기 / 단어 고르기 / 듣고 고르기 · 30문제 레벨 테스트 · 오답노트 · 단어장 |
| ✏️ 문법 | A1~B2 32개 레슨(설명 + 표 + 듣기 예문, '작품 설명·비평 표현' 포함) · 연습 문제 183개(객관식/직접 쓰기)와 해설 |
| ☕ 실생활 | 생활 16개 + 미술·공예 현장 7개 상황, 상황마다 대화 3개(총 69개) · 핵심 단어 표시 · 상대방과 주고받는 대화 연습 · 표현 따라 쓰기 · 받아쓰기 · AI 역할극 |
| 💬 AI 채팅 | Gemini(무료, Firebase) 또는 Claude와 독일어로 대화 · 틀린 문장은 고친 문장과 틀린 이유(한국어)를 함께 보여 줌 · 레벨(A1~B2) 조절 |

- **듣기**: 브라우저 음성 읽기(TTS). 보통 속도와 🐢 천천히 듣기를 지원해요.
- **말하기**: 브라우저 음성 인식(Chrome·Edge·Safari). 음성 인식이 안 되는 환경에서는 자동으로 타이핑 입력으로 바뀌어요.
- 학습 기록(XP, 연속 학습일, 외운 단어 등)은 각자 브라우저에 저장돼요.

## GitHub Pages에 올리기

1. GitHub에서 새 저장소를 만들어요 (예: `deutsch-app`).
2. 이 폴더의 파일을 모두 올려요.
   ```bash
   git init
   git add .
   git commit -m "Deutsch mit Bärli"
   git branch -M main
   git remote add origin https://github.com/<내아이디>/deutsch-app.git
   git push -u origin main
   ```
3. 저장소 → **Settings → Pages** → Source: `Deploy from a branch`, Branch: `main` / `(root)` → Save
4. 1~2분 뒤 `https://<내아이디>.github.io/deutsch-app/` 주소로 접속할 수 있어요. 이 링크를 공유하면 돼요.

> 음성 인식(마이크)은 https에서만 동작해요. GitHub Pages는 https라서 괜찮아요.
> 로컬에서 테스트할 때는 `python -m http.server 8000` 후 `http://localhost:8000` 으로 열어 주세요.

## 📱 휴대폰에 앱으로 설치하기

GitHub Pages 주소(https)로 접속한 뒤 홈 화면에 추가하면 앱처럼 쓸 수 있어요 (PWA).

- **안드로이드 (Chrome)**: 오른쪽 위 ⋮ 메뉴 → **앱 설치** 또는 **홈 화면에 추가**
- **아이폰·아이패드 (Safari)**: 아래쪽 공유 버튼(□↑) → **홈 화면에 추가**
- **PC (Chrome·Edge)**: 주소창 오른쪽 설치 아이콘(⊕)

앱 ⚙️ 설정 맨 위에도 설치 방법(안드로이드·PC는 설치 버튼)이 나와요. 한 번 열면 단어·문법·회화는 오프라인에서도 돼요.
> 아이폰 홈 화면 앱에서는 마이크(음성 인식)가 안 될 수 있어요. 그때는 타이핑으로 연습하거나 Safari에서 열어 주세요.

## 💬 AI 채팅 연결

설정 → **AI 채팅 연결**에서 둘 중 하나를 골라요.

### ✨ Gemini 무료 (Firebase AI Logic), 추천
1. [console.firebase.google.com](https://console.firebase.google.com/)에서 프로젝트를 만들어요.
2. **AI 서비스 → AI Logic → 시작하기** → **Gemini Developer API**를 골라요 (결제 등록 없이 무료).
3. 웹 앱(`</>`)을 등록하고 `const firebaseConfig = {...}`를 복사해요.
4. 앱 설정의 **Firebase 설정값** 칸에 붙여 넣고 저장해요. 모든 기기에서 바로 쓰려면 `js/config.js`의 `firebase: null` 자리에 그 객체를 넣어도 돼요.
5. **App Check**: 설정 중 자동으로 켜질 수 있어요. 혼자 쓸 거면 적용(enforcement)을 끄고, 아니면 reCAPTCHA v3 사이트 키를 만들어 설정(또는 `config.js`의 `recaptchaSiteKey`)에 넣어요.

Firebase 설정값은 비밀번호가 아니라 공개 저장소에 올려도 괜찮은 값이에요. 무료 한도를 넘으면 잠시 뒤에 다시 쓸 수 있어요.

### 🧠 Claude (API 키, 유료)
[console.anthropic.com](https://console.anthropic.com/settings/keys)에서 키를 발급받아 설정에 넣어요. 키는 그 브라우저에만 저장되고, 사용량만큼 키 주인에게 요금이 청구돼요. **키를 저장소 코드에 넣지 마세요.**

## 🎙️ 자연스러운 음성 (Fish Audio, 무료 모델)

문장 음성을 Fish Audio 무료 모델(`s3-pro-free`)로 **미리 mp3로 만들어** `audio/de/`에 넣어 두면, 앱이 그 음성으로 읽어요. 없는 문장(AI 채팅 답변 등)은 기기 음성으로 읽어요.

- 목소리: 대화 상대·단어 = **Ben**, 내 모범 답안·표현·예문 = **5.28达人** (`tools/fish_voice.json`)
- API 키는 프로젝트 폴더의 `.fish_key` 파일에 넣어요 (`.gitignore` 처리돼서 GitHub에 안 올라가요)
- `node tools/fish_tts.mjs sample` → 두 목소리 샘플 / `node tools/fish_tts.mjs gen talk` → 실생활 회화 음성 생성 / `gen vocab`, `gen grammar`
- 무료 모델은 사용량 제한이 있어서 중간에 멈추면 나중에 다시 실행하면 이어서 만들어요

## 내용 추가하기

- 단어: `js/data/vocab-*.js` — `["독일어", "뜻", "예문", "예문 해석"]` 한 줄씩 **맨 끝에** 추가 (중간에 넣으면 학습 기록이 어긋나요). 새 파일은 `VOCAB_ADD.push(["레벨", [...]])` 형식이고 이미 있는 단어는 자동으로 빠져요
- 문법: `js/data/grammar*.js` — 레슨 객체 추가 (설명 sections + 연습 exercises), 순서는 `grammar-b2.js` 맨 아래 목록에서 정해요
- 실생활 회화: `js/data/situations*.js` — 상황 객체 추가 (phrases, dialogue, roleplay). `category: "art"`면 미술·공예 현장에 표시돼요

## 파일 구조

```
index.html          화면 틀 · 하단 탭
css/style.css       디자인
js/app.js           화면 · 퀴즈 · 대화 연습 · 채팅 로직
js/speech.js        듣기(TTS) · 말하기(음성 인식) · 답안 비교
js/ai.js            AI 연동 (Gemini · Claude, 교정 + 대답)
js/config.js        Firebase 설정값 (공개돼도 되는 값만)
manifest.webmanifest, sw.js, icons/   휴대폰 앱 설치(PWA) · 오프라인
js/data/*.js        단어 · 문법 · 상황 데이터
```
