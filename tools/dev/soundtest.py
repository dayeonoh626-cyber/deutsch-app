# 소리 복구 테스트: 오디오 엔진이 멈춘 상태/앱 나갔다 오기를 흉내 내고, 재생이 끝까지 되는지 봐요
import subprocess, sys, time
from playwright.sync_api import sync_playwright
PORT = 8786
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT)], cwd="C:/Users/dayeon/Mallang", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
errs = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        pg = b.new_page(viewport={"width": 390, "height": 844})
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(f"http://localhost:{PORT}/#/")
        pg.evaluate("localStorage.setItem('mallang-lang','de'); localStorage.setItem('deutsch-app-mix2','on')")
        pg.goto(f"http://localhost:{PORT}/#/"); pg.wait_for_timeout(1500)
        pg.mouse.click(200, 400)
        W1 = pg.evaluate("VOCAB.A1[3].de"); print("word", W1)
        t = r"""async (txt) => { const t0 = performance.now(); const r = await Promise.race([Speech.speak(txt).then(() => "ok"), new Promise((ok) => setTimeout(() => ok("HUNG"), 8000))]); return r + " " + Math.round(performance.now() - t0); }"""
        print("normal ms", pg.evaluate(t, W1))
        # 1) 엔진 시계를 멈춘 상태 흉내: AudioContext.currentTime을 고정
        pg.evaluate(r"""() => { const P = (window.AudioContext||window.webkitAudioContext).prototype; Object.defineProperty(P, 'currentTime', { get() { return 0; }, configurable: true }); }""")
        print("frozen-clock ms (falls back to <audio>)", pg.evaluate(t, W1))
        # 2) 앱 나갔다 오기
        pg.evaluate(r"""() => { Object.defineProperty(document, 'hidden', { get: () => true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); Object.defineProperty(document, 'hidden', { get: () => false, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }""")
        print("after background ms", pg.evaluate(t, W1))
        b.close()
finally:
    srv.kill()
print("ERRS", errs)
