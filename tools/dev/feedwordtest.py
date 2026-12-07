# 피드 단어 누르면 뜻: PYTHONIOENCODING=utf-8 python tools/dev/feedwordtest.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8776"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    for lang in ["de", "fr", "hu"]:
        pg.goto("http://localhost:8776/"); pg.evaluate(f"localStorage.setItem('mallang-lang','{lang}')"); pg.goto(f"http://localhost:8776/?l={lang}#/feed"); pg.wait_for_timeout(1800)
        n = pg.evaluate("document.querySelectorAll('.f-post .f-cap .w').length")
        bad = pg.evaluate(r"""() => [...document.querySelectorAll('.f-cap .w')].filter(w => /amp|quot|#39/.test(w.textContent) && !/[a-z]{5}/.test(w.textContent)).length""")
        ht = pg.evaluate("document.querySelectorAll('.f-cap .ht .w, .f-cap mark .w').length")
        # 단어장에 있는 단어 하나 찾아서 누르기
        found = None
        for i in range(min(n, 80)):
            pg.evaluate(f"document.querySelectorAll('.f-post .f-cap .w')[{i}].click()")
            txt = pg.evaluate("(document.querySelector('#fPop .f-pop-card') || {}).innerText || ''")
            if "단어장 " in txt:
                found = (pg.evaluate(f"document.querySelectorAll('.f-post .f-cap .w')[{i}].textContent"), txt.split("\n")[:3]); break
        pg.screenshot(path=f"{ROOT}/tools/dev/out/s_feedword_{lang}.png")
        if pg.query_selector("#fPop"): pg.click("#fPopX")
        print(lang, "words", n, "| entity-junk", bad, "| inside hashtag/mark", ht, "| hit", found)
    # 헷갈리는 짧은 말 확인 (fr)
    pg.goto("http://localhost:8776/"); pg.evaluate("localStorage.setItem('mallang-lang','fr')"); pg.goto("http://localhost:8776/?l=fr#/feed"); pg.wait_for_timeout(1800)
    for w in ["c’est", "est", "a", "les"]:
        r = pg.evaluate(r"""(w) => { const el = [...document.querySelectorAll('.f-post .w')].find(x => x.textContent.toLowerCase() === w); if (!el) return null; el.click(); return document.querySelector('#fPop .f-pop-card').innerText.split(String.fromCharCode(10)).slice(0,3); }""", w)
        print("fr", w, "->", r)
    print("ERRS", errs); b.close()
srv.terminate()
