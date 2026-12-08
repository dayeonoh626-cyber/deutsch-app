# 단어장 따라 쓰기·탭 순서·레슨 완료 상자: PYTHONIOENCODING=utf-8 python tools/dev/dicttrace.py
import subprocess, sys, time
from playwright.sync_api import sync_playwright
ROOT = "C:/Users/dayeon/Mallang"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8773"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
U = "http://localhost:8773/"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(**p.devices["iPhone 13"]); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "#/"); pg.wait_for_timeout(1200)
    # 단어장: 레벨별 탭에 특별 단어장이 없어야
    pg.goto(U + "#/vocab/list"); pg.wait_for_timeout(800)
    pg.click("#dView [data-v=level]"); pg.wait_for_timeout(300)
    print("level pills:", pg.evaluate("[...document.querySelectorAll('[data-l]')].map(b=>b.textContent).join(' ')"))
    pg.click("#dView [data-v=cat]"); pg.wait_for_timeout(300)
    print("cat pills:", pg.evaluate("[...document.querySelectorAll('[data-c]')].slice(0,5).map(b=>b.textContent).join(' / ')"))
    # 단어 테스트 주제별 타일
    pg.goto(U + "#/vocab"); pg.wait_for_timeout(600)
    pg.click("#vTab [data-t=cat]"); pg.wait_for_timeout(300)
    print("cat tiles:", pg.evaluate("[...document.querySelectorAll('.cat-tile b')].slice(0,5).map(b=>b.textContent).join(' / ')"))
    pg.click("#vTab [data-t=level]"); pg.wait_for_timeout(300)
    print("level chips:", pg.evaluate("[...document.querySelectorAll('.v-chips button b')].map(b=>b.textContent).join(' ')"))
    # 따라 쓰기: 목록 → 두 번째 단어의 ✍️
    pg.goto(U + "#/vocab/list"); pg.wait_for_timeout(600)
    pg.click("#dView [data-v=abc]"); pg.wait_for_timeout(400)
    pg.locator("[data-trace]").nth(1).click(); pg.wait_for_timeout(800)
    print("hash:", pg.evaluate("location.hash"), "|", pg.inner_text("#view")[:120].replace("\n", " | "))
    w = pg.inner_text(".cp-de")
    pg.fill("#cpIn input, #cpIn textarea", w); pg.keyboard.press("Enter"); pg.wait_for_timeout(1200)
    print("after correct:", pg.inner_text(".count"), pg.inner_text(".cp-de"))
    pg.screenshot(path=ROOT + "/tools/dev/out/trace.png")
    pg.click(".quiz-top .x"); pg.wait_for_timeout(600)
    print("exit ->", pg.evaluate("location.hash"))
    # 중국어: 병음으로도 OK
    pg.evaluate("localStorage.setItem('mallang-lang','zh')"); pg.goto(U + "#/vocab/list"); pg.reload(); pg.wait_for_timeout(1500)
    pg.click("#dTrace"); pg.wait_for_timeout(800)
    ph = pg.get_attribute("#cpIn input, #cpIn textarea", "placeholder"); print("zh placeholder:", ph)
    py = ph.split("(")[-1].split("도 OK")[0]
    pg.fill("#cpIn input, #cpIn textarea", py); pg.keyboard.press("Enter"); pg.wait_for_timeout(1200)
    print("zh after pinyin:", pg.inner_text(".count"))
    # 레슨 완료 상자
    pg.evaluate("localStorage.setItem('mallang-lang','de')"); pg.goto(U + "#/"); pg.reload(); pg.wait_for_timeout(1200)
    pg.evaluate("""() => { const k='deutsch-app-v1'; const s=JSON.parse(localStorage.getItem(k)); s.lesson.done={learn:1,quiz:1,grammar:1,talk:1,listen:1,review:1}; localStorage.setItem(k, JSON.stringify(s)); }""")
    pg.goto(U + "?f=1#/daily/finish"); pg.wait_for_timeout(1500)
    print("finish:", pg.evaluate("location.hash"), pg.inner_text("#view")[:80].replace("\n", " | "))
    pg.screenshot(path=ROOT + "/tools/dev/out/gift1.png")
    for _ in range(3): pg.click("#gift"); pg.wait_for_timeout(400)
    pg.wait_for_timeout(800); pg.screenshot(path=ROOT + "/tools/dev/out/gift2.png")
    print("ERRS", errs); b.close()
srv.terminate()
