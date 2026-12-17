/* 오프라인 지원 서비스 워커
   - 앱 파일은 캐시에서 바로 띄우고(빠름), 뒤에서 새 버전을 받아 다음 실행 때 반영해요.
   - AI 요청(POST)과 다른 사이트 API 호출은 건드리지 않아요.
   새 버전을 올릴 때 CACHE 이름의 숫자를 올리면 옛 캐시가 정리돼요. */
const CACHE = "baerli-v148";
const CORE = [
  "./", "index.html", "manifest.webmanifest", "css/style.css",
  "js/lang.js", "js/config.js", "js/mascots.js", "js/speech.js", "js/ai.js", "js/categories.js", "js/sync.js", "js/feed-words.js", "js/reels.js", "js/feed.js", "js/kana.js", "js/letters.js", "js/games-block.js", "js/games-bubble.js", "js/games-match3.js", "js/games.js", "js/data/reels/de.js", "js/data/reels/fr.js", "js/data/reels/hu.js", "js/data/reels/zh.js", "js/data/reels/ja.js", "js/data/feed/de.js", "js/data/feed/fr.js", "js/data/feed/hu.js", "js/data/feed/zh.js", "js/data/feed/de-real.js", "js/data/feed/fr-real.js", "js/data/feed/hu-real.js", "js/data/feed/zh-real.js", "js/data/feed/ja.js", "js/data/ar/grammar-a2.js", "js/data/ru/vocab-a2.js", "js/data/ru/grammar-a2.js", "js/data/es/vocab-a2.js", "js/data/es/grammar-a2.js", "js/data/ru/vocab-a1.js", "js/data/ru/vocab-a1-2.js", "js/data/ru/vocab.js", "js/data/ru/grammar.js", "js/data/ru/situations.js", "js/data/ru/situations-alts.js", "js/data/feed/ru.js", "js/data/ar/vocab-a1.js", "js/data/ar/vocab-a1-2.js", "js/data/ar/vocab.js", "js/data/ar/grammar.js", "js/data/ar/situations.js", "js/data/ar/situations-alts.js", "js/data/feed/ar.js", "js/data/es/vocab-a1.js", "js/data/es/vocab-a1-2.js", "js/data/es/vocab.js", "js/data/es/grammar.js", "js/data/es/situations.js", "js/data/es/situations-alts.js", "js/data/feed/es.js", "js/app.js",
  "js/data/vocab-a1.js", "js/data/vocab-a2.js", "js/data/vocab-b1.js", "js/data/vocab-b2.js", "js/data/vocab-art.js", "js/data/vocab-c1.js", "js/data/vocab-a1-2.js", "js/data/vocab-a2-2.js", "js/data/vocab-b1-2.js", "js/data/vocab-b2-2.js", "js/data/vocab-c1-2.js", "js/data/vocab-a1-3.js", "js/data/vocab-a2-3.js", "js/data/vocab-b1-3.js", "js/data/vocab-b2-3.js", "js/data/vocab-c1-3.js", "js/data/vocab-c1-5.js", "js/data/vocab-c1-4.js", "js/data/vocab-c1-6.js", "js/data/vocab-a1-5.js", "js/data/vocab-b2-4.js", "js/data/vocab-life.js", "js/data/vocab-a1-4.js", "js/data/vocab-world.js", "js/data/vocab-verbs-1.js", "js/data/vocab-verbs-2.js", "js/data/vocab-adj.js", "js/data/vocab-nouns-1.js", "js/data/vocab-c1-verbs.js", "js/data/vocab-c1-nouns.js", "js/data/vocab-idioms.js", "js/data/vocab-nouns-2.js", "js/data/vocab-nouns-3.js", "js/data/vocab-adv.js", "js/data/vocab-topics-1.js", "js/data/vocab-culture.js", "js/data/vocab-society.js", "js/data/vocab-things.js", "js/data/vocab-c1-acad.js", "js/data/vocab-food-nature.js", "js/data/vocab-jobs-hobby.js", "js/data/vocab-c1-verbs-2.js", "js/data/vocab-c1-adj.js", "js/data/vocab-work-it.js", "js/data/vocab-colloquial.js", "js/data/vocab-germany-life.js", "js/data/vocab-abstract.js", "js/data/vocab-verbs-3.js", "js/data/vocab-c1-nouns-2.js", "js/data/vocab-home-verbs.js", "js/data/vocab-life-2.js", "js/data/vocab-adv-char.js", "js/data/vocab-domains.js", "js/data/vocab-slang-culture.js", "js/data/vocab-basics.js", "js/data/vocab.js",
  "js/data/grammar.js", "js/data/grammar-more.js", "js/data/grammar-b2.js", "js/data/grammar-c1.js", "js/data/grammar-c1-2.js", "js/data/gg-core.js", "js/data/gg-a.js", "js/data/gg-b1.js", "js/data/gg-b2.js", "js/data/gg-c1.js", "js/data/austria.js", "js/data/swiss.js",
  "js/data/situations.js", "js/data/situations-more.js", "js/data/situations-c1.js", "js/data/situations-life.js", "js/data/situations-food.js", "js/data/situations-freelance.js", "js/data/situations-interior.js", "js/data/situations-workshop.js", "js/data/situations-secondhand.js", "js/data/situations-variants.js", "js/data/situations-alts-1.js", "js/data/situations-alts-2.js", "js/data/situations-alts-3.js", "js/data/situations-alts-4.js", "js/data/dialogues.js",
  "js/data/fr/vocab-a1.js", "js/data/fr/vocab-a2.js", "js/data/fr/vocab-b1.js", "js/data/fr/vocab-b1-2.js", "js/data/fr/vocab-b2.js", "js/data/fr/vocab-b2-2.js", "js/data/fr/vocab-c1.js", "js/data/fr/vocab-c1-2.js", "js/data/fr/vocab-art.js", "js/data/fr/vocab-slang-culture.js", "js/data/fr/vocab-basics.js", "js/data/fr/vocab-a1-2.js", "js/data/fr/vocab-a2-3.js", "js/data/fr/vocab-a2-4.js", "js/data/fr/vocab-b1-3.js", "js/data/fr/vocab-b1-4.js", "js/data/fr/vocab-b2-3.js", "js/data/fr/vocab-b2-4.js", "js/data/fr/vocab-c1-3.js", "js/data/fr/vocab-c1-4.js", "js/data/fr/vocab-c1-5.js", "js/data/fr/vocab-a2b1-5.js", "js/data/fr/vocab-b2c1-6.js", "js/data/fr/vocab-a1-3.js", "js/data/fr/vocab-a2-6.js", "js/data/fr/vocab-c1-6.js", "js/data/fr/vocab-b1-6.js", "js/data/fr/vocab-b2-5.js", "js/data/fr/vocab.js", "js/data/fr/grammar.js", "js/data/fr/grammar-a1-2.js", "js/data/fr/grammar-a2.js", "js/data/fr/grammar-a2-2.js", "js/data/fr/grammar-b1.js", "js/data/fr/grammar-b2.js", "js/data/fr/grammar-c1.js", "js/data/fr/gg.js", "js/data/fr/gg-a1-2.js", "js/data/fr/gg-a2.js", "js/data/fr/gg-a2-2.js", "js/data/fr/gg-b1.js", "js/data/fr/gg-b2.js", "js/data/fr/gg-c1.js", "js/data/fr/situations.js", "js/data/fr/situations-extra.js", "js/data/fr/situations-alts.js", "js/data/fr/belgique.js", "js/data/fr/suisse.js", "js/data/fr/quebec.js", "js/data/hu/vocab-a1.js", "js/data/hu/vocab-a1-2.js", "js/data/hu/vocab-a2-2.js", "js/data/hu/vocab-a2.js", "js/data/hu/vocab-b1-2.js", "js/data/hu/vocab-b1-3.js", "js/data/hu/vocab-b1-4.js", "js/data/hu/vocab-b1-5.js", "js/data/hu/vocab-b1.js", "js/data/hu/vocab-b2.js", "js/data/hu/vocab-b2-2.js", "js/data/hu/vocab-a2-3.js", "js/data/hu/vocab-c1.js", "js/data/hu/vocab-c1-2.js", "js/data/hu/vocab-b2-3.js", "js/data/hu/vocab-a1-3.js", "js/data/hu/vocab-b1-6.js", "js/data/hu/vocab-c1-3.js", "js/data/hu/vocab-slang-culture.js", "js/data/hu/vocab-basics.js", "js/data/hu/vocab.js", "js/data/hu/grammar.js", "js/data/hu/grammar-a2.js", "js/data/hu/grammar-b1.js", "js/data/hu/grammar-b2.js", "js/data/hu/grammar-c1.js", "js/data/hu/gg.js", "js/data/hu/gg-a2.js", "js/data/hu/gg-b1.js", "js/data/hu/gg-b2.js", "js/data/hu/situations.js", "js/data/hu/situations-a2.js", "js/data/hu/situations-b1.js", "js/data/hu/situations-extra.js", "js/data/hu/situations-alts.js", "js/data/zh/vocab-a1.js", "js/data/zh/vocab-a1-2.js", "js/data/zh/vocab-a1-3.js", "js/data/zh/vocab-a1-4.js", "js/data/zh/vocab-a2.js", "js/data/zh/vocab-a2-2.js", "js/data/zh/vocab-a2-3.js", "js/data/zh/vocab-b1.js", "js/data/zh/vocab-b1-2.js", "js/data/zh/vocab-b1-3.js", "js/data/zh/vocab-b1-4.js", "js/data/zh/vocab-b1-5.js", "js/data/zh/vocab-b2.js", "js/data/zh/vocab.js", "js/data/zh/grammar.js", "js/data/zh/grammar-a2.js", "js/data/zh/grammar-b1.js", "js/data/zh/grammar-b2.js", "js/data/zh/situations.js", "js/data/zh/situations-a2b1.js", "js/data/zh/situations-alts.js",
  "js/data/zh/taiwan.js",
  "js/data/zh/hongkong.js",
  "js/data/zh/singapore.js", "js/data/ja/vocab-a1.js", "js/data/ja/vocab-a1-2.js", "js/data/ja/vocab-a1-3.js", "js/data/ja/vocab.js", "js/data/ja/grammar.js", "js/data/ja/situations.js", "js/data/ja/vocab-a2.js", "js/data/ja/vocab-a2-2.js", "js/data/ja/vocab-a2-3.js", "js/data/ja/vocab-b1.js", "js/data/ja/vocab-b1-2.js", "js/data/ja/vocab-b1-3.js", "js/data/ja/vocab-b1-4.js", "js/data/ja/grammar-a2.js", "js/data/ja/grammar-b1.js", "js/data/ja/vocab-b2.js", "js/data/ja/vocab-b2-2.js", "js/data/ja/vocab-b2-3.js", "js/data/ja/grammar-b2.js", "js/data/ja/vocab-c1.js", "js/data/ja/vocab-c1-2.js", "js/data/ja/vocab-c1-3.js", "js/data/ja/vocab-c1-4.js", "js/data/ja/vocab-a2-4.js", "js/data/ja/vocab-b1-5.js", "js/data/ja/vocab-b2-4.js", "js/data/ja/vocab-c1-5.js", "js/data/ja/grammar-c1.js", "js/data/ja/situations-a2b1.js", "js/data/ja/situations-alts.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png",
];
const CDN = ["cdn.jsdelivr.net", "www.gstatic.com", "esm.sh", "fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && !k.startsWith("fish-")).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin && !CDN.includes(url.hostname)) return;
  // 음성 파일(mp3)은 브라우저가 직접 받게 둬요 (Range 요청·iPhone 재생 호환)
  if (sameOrigin && url.pathname.includes("/audio/") && url.pathname.endsWith(".mp3")) return;
  // 앱 코드·데이터: 네트워크 우선(새 버전 바로 반영), 느리거나 오프라인이면 캐시. 글꼴 등 CDN: 캐시 우선.
  e.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: sameOrigin });
      const network = fetch(req, sameOrigin ? { cache: "no-cache" } : undefined)
        .then((res) => { if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone()); return res; });
      if (!sameOrigin) return cached || network.catch(() => cached);
      if (!cached) return network;
      return Promise.race([network.catch(() => cached), new Promise((r) => setTimeout(() => r(cached), 3500))]);
    })
  );
});
