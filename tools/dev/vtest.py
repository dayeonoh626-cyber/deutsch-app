import subprocess, sys, time
from playwright.sync_api import sync_playwright
SP = "C:/Users/dayeon/Mallang/tools/dev/out/"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8775"], cwd="C:/Users/dayeon/Mallang", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
lang = sys.argv[1] if len(sys.argv) > 1 else "fr"
U = "http://localhost:8775/"
try:
  with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome")
    pg = b.new_page(viewport={"width": 390, "height": 844}, has_touch=True)
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U); pg.wait_for_timeout(600)
    pg.evaluate(f"localStorage.setItem('mallang-lang','{lang}')")
    pg.goto(U + "?l=" + lang + "#/vocab"); pg.wait_for_timeout(1200)
    pg.screenshot(path=SP + "v_home.png", full_page=True)
    pg.click("#vTab button[data-t=cat]"); pg.wait_for_timeout(300)
    print("TILES", pg.evaluate("[...document.querySelectorAll('.cat-tile b')].map(x=>x.textContent).join(', ')"))
    print("CATLV exists:", bool(pg.query_selector("#catLv")))
    pg.screenshot(path=SP + "v_cat.png", full_page=True)
    # 숫자 주제 → 퀴즈
    pg.click(".cat-tile[data-k='cat-num']"); pg.wait_for_timeout(200)
    print("DESC", pg.inner_text("#vDesc"))
    pg.click("#vModes .mode-btn[data-m=meaning]"); pg.wait_for_timeout(800)
    print("COUNT", pg.inner_text(".quiz-top .count"))
    # 일부러 틀리기 → 5문제 뒤 다시 나오는지
    first = pg.evaluate("document.querySelector('.q-word').textContent")
    wrong = pg.evaluate("(()=>{const o=[...document.querySelectorAll('.opt')];return o.findIndex(x=>true)})()")
    pg.evaluate("""(()=>{ /* 오답 고르기 */ })()""")
    opts = pg.query_selector_all(".opt")
    # 정답이 아닌 보기 고르기: 눌러보고 correct 아니면 OK
    pg.click(".opt >> nth=0"); pg.wait_for_timeout(200)
    ok = pg.evaluate("document.querySelector('.opt.wrong')===null")
    print("first", first, "ok?", ok, "COUNT", pg.inner_text(".quiz-top .count"))
    words = [first]
    for k in range(7):
      pg.click(".feedback.show button.btn-block"); pg.wait_for_timeout(250)
      words.append(pg.evaluate("document.querySelector('.q-word')?.textContent"))
      pg.click(".opt >> nth=1"); pg.wait_for_timeout(150)
    print("SEQ", words, "COUNT", pg.inner_text(".quiz-top .count"))
    # 단어장
    pg.goto(U + "#/vocab/list"); pg.wait_for_timeout(800)
    print("DICT", pg.inner_text("#dInfo"))
    pg.click("#dView button[data-v=cat]"); pg.wait_for_timeout(300)
    print("DICT cat", pg.inner_text("#dInfo"))
    pg.screenshot(path=SP + "v_dict_cat.png")
    pg.click("#dView button[data-v=level]"); pg.wait_for_timeout(300)
    print("DICT lv", pg.inner_text("#dInfo"))
    # 회화 내 차례 뜻
    pg.goto(U + "#/talk"); pg.wait_for_timeout(800)
    href = pg.evaluate("[...document.querySelectorAll('a')].map(a=>a.getAttribute('href')).find(h=>h&&/^#\\/talk\\/[a-z]/.test(h))")
    print("TALK href", href)
    # 저장 목록
    pg.evaluate("(()=>{})()")
    pg.goto(U + "#/vocab/saved"); pg.wait_for_timeout(500)
    print("SAVED", pg.inner_text(".page-head p"))
    # 맨 아래 잘림: 홈 맨 아래로
    pg.goto(U + "#/"); pg.wait_for_timeout(900)
    pg.evaluate("window.scrollTo(0, document.body.scrollHeight)"); pg.wait_for_timeout(300)
    info = pg.evaluate("""(()=>{const tb=document.querySelector('.tabbar').getBoundingClientRect();const v=document.querySelector('#view');const kids=[...v.querySelectorAll('.card,a,.ls-quick > *')].filter(e=>e.offsetParent);const last=kids.reduce((m,e)=>Math.max(m,e.getBoundingClientRect().bottom),0);return {tabTop:tb.top,lastBottom:last,inner:innerHeight}})()""")
    print("BOTTOM", info)
    pg.screenshot(path=SP + "home_bottom.png")
    print("ERRS", errs)
    b.close()
finally:
  srv.terminate()
