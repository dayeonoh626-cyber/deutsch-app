import subprocess, sys, time
from playwright.sync_api import sync_playwright
SP="C:/Users/dayeon/Mallang/tools/dev/out/"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8774"], cwd="C:/Users/dayeon/Mallang", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2)
lang = sys.argv[1] if len(sys.argv) > 1 else "de"
try:
  with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome"); pg = b.new_page(viewport={"width":400,"height":860}, has_touch=True)
    errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto("http://localhost:8774/"); pg.wait_for_timeout(800)
    pg.evaluate(f"localStorage.setItem('mallang-lang','{lang}')")
    pg.goto("http://localhost:8774/?l="+lang+"#/"); pg.wait_for_timeout(1500)
    print("CHIP", pg.inner_text("#streakChip"))
    print(pg.inner_text("#view")[:400].replace("\n"," | "))
    pg.screenshot(path=SP+"home_"+lang+".png", full_page=True)
    # learn: type words
    pg.goto("http://localhost:8774/#/daily/learn"); pg.wait_for_timeout(800)
    for k in range(20):
      w = pg.evaluate("document.querySelector('.q-word').firstChild.textContent")
      typed = pg.evaluate("(w)=>w.replace(/\s*\(.*?\)\s*/g,' ').trim()", w)
      pg.fill("#lIn input", typed); pg.keyboard.press("Enter"); pg.wait_for_timeout(900)
    print("after learn", pg.evaluate("location.hash"))
    # quiz: answer all
    def answer_all():
      for k in range(60):
        if not pg.query_selector(".opt"): break
        pg.click(".opt >> nth=0"); pg.wait_for_timeout(150)
        if k==0: print("NOTES", pg.evaluate("[...document.querySelectorAll('.opt-note')].map(x=>x.textContent).join(',')"))
        pg.click(".feedback.show button.btn-block"); pg.wait_for_timeout(200)
    answer_all()
    print("quiz result:", pg.inner_text("#view")[:120].replace("\n"," | "))
    pg.click("a.btn >> nth=0"); pg.wait_for_timeout(700); print("->", pg.evaluate("location.hash"))
    # grammar (퀴즈 전 설명 카드가 있으면 넘어가요)
    if pg.query_selector("#giGo"):
      print("grammar intro sections:", len(pg.query_selector_all(".gi-sec")))
      pg.click("#giGo"); pg.wait_for_timeout(500)
      n = 0
      while pg.query_selector(".cp-de") and n < 10:
        t = pg.inner_text(".cp-de"); pg.fill("#cpIn input", t); pg.keyboard.press("Enter"); pg.wait_for_timeout(900); n += 1
      print("grammar copy done:", n)
    for k in range(40):
      if pg.query_selector(".opt"): pg.click(".opt >> nth=0")
      elif pg.query_selector("#qAnswer input"): pg.fill("#qAnswer input","x"); pg.keyboard.press("Enter")
      else: break
      pg.wait_for_timeout(150); pg.click(".feedback.show button.btn-block"); pg.wait_for_timeout(200)
    print("grammar res:", pg.inner_text("#view")[:80].replace("\n"," | "))
    pg.click("a.btn >> nth=0"); pg.wait_for_timeout(700); print("->", pg.evaluate("location.hash"))
    for part in range(2):
      if not pg.query_selector("#toCopy"): break
      print("talk part", pg.inner_text(".quiz-top .count"))
      pg.click("#toCopy"); pg.wait_for_timeout(600)
      for k in range(40):
        if not pg.query_selector(".cp-de"): break
        t = pg.inner_text(".cp-de"); pg.fill("#cpIn input", t); pg.keyboard.press("Enter"); pg.wait_for_timeout(900)
    print("after talk", pg.evaluate("location.hash"))
    pg.click("#qSkip"); pg.wait_for_timeout(700); print("after skip", pg.evaluate("location.hash"))
    if "review" in pg.evaluate("location.hash"):
      answer_all(); pg.click("a.btn >> nth=0"); pg.wait_for_timeout(700)
    print("finish?", pg.evaluate("location.hash"))
    pg.click("#gift"); pg.wait_for_timeout(800)
    print(pg.inner_text("#view")[:200].replace("\n"," | "))
    pg.screenshot(path=SP+"gift_"+lang+".png")
    pg.goto("http://localhost:8774/#/"); pg.wait_for_timeout(800)
    print("home2", pg.inner_text(".ls-unit")[:100].replace("\n"," | "), "CHIP", pg.inner_text("#streakChip"))
    # vocab
    pg.goto("http://localhost:8774/#/vocab"); pg.wait_for_timeout(800)
    for t in ["level","cum","cat","special"]:
      if pg.query_selector(f"#vTab button[data-t={t}]"):
        pg.click(f"#vTab button[data-t={t}]"); pg.wait_for_timeout(200); print(t, pg.inner_text("#vDesc")[:60])
    pg.screenshot(path=SP+"vocab_"+lang+".png", full_page=True)
    pg.click("#vTab button[data-t=level]"); pg.click("#vModes .mode-btn >> nth=0"); pg.wait_for_timeout(600)
    for k in range(3): pg.click(".opt >> nth=0"); pg.wait_for_timeout(150); pg.click(".feedback.show button.btn-block"); pg.wait_for_timeout(150)
    pg.goto("http://localhost:8774/#/vocab"); pg.wait_for_timeout(500)
    print("resume label", pg.inner_text("#vModes .mode-btn >> nth=0"))
    pg.click("#vModes .mode-btn >> nth=0"); pg.wait_for_timeout(500); print("count", pg.inner_text(".count"))
    # talk phrases auto advance
    sid = pg.evaluate("SITUATIONS[0].id")
    pg.goto(f"http://localhost:8774/#/talk/{sid}/phrases"); pg.wait_for_timeout(600)
    pg.click(".phrase .toggle >> nth=0"); t = pg.inner_text(".phrase .de >> nth=0")
    pg.fill(".phrase.open input", t); pg.keyboard.press("Enter"); pg.wait_for_timeout(1200)
    print("open idx", pg.evaluate("[...document.querySelectorAll('.phrase')].findIndex(x=>x.classList.contains('open'))"))
    pg.goto(f"http://localhost:8774/#/talk/{sid}/dialog/0"); pg.wait_for_timeout(600); pg.click("#copyMine"); pg.wait_for_timeout(400); print("copy dlg", pg.inner_text(".q-label"))
    pg.goto("http://localhost:8774/#/feed"); pg.wait_for_timeout(1500); print("ptr", bool(pg.query_selector("#fPtr")))
    print("ERRS", errs)
finally: srv.terminate()
