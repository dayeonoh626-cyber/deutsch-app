import subprocess, sys, time
from playwright.sync_api import sync_playwright
SH = "C:/Users/dayeon/Mallang/tools/dev/out/shots/big_"
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8772"], cwd="C:/Users/dayeon/Mallang", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.2); errors = []
B = "http://localhost:8772/"
try:
  with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome")
    for lang in ["de", "hu"]:
      ctx = b.new_context(viewport={"width": 400, "height": 860})
      ctx.add_init_script("localStorage.setItem('mallang-lang','%s')" % lang)
      pg = ctx.new_page()
      pg.on("pageerror", lambda e: errors.append(lang + " PAGEERR " + str(e)))
      pg.goto(B + "#/"); pg.wait_for_timeout(1000)
      if lang == "de": pg.screenshot(path=SH + "home.png", full_page=True)
      print(lang, "steps:", pg.locator(".dl-step").count(), "done:", pg.locator(".dl-step.done").count())
      # learn -> quiz
      pg.goto(B + "#/daily/learn"); pg.wait_for_timeout(400)
      for i in range(25):
        if not pg.locator("#lNext").count(): break
        pg.click("#lNext"); pg.wait_for_timeout(60)
      pg.wait_for_timeout(400); print(lang, "after learn hash:", pg.evaluate("location.hash"))
      n = 0
      while pg.locator(".opt").count() and n < 30:
        pg.click(".opt >> nth=0"); pg.wait_for_timeout(40); pg.click(".feedback.show .btn"); pg.wait_for_timeout(40); n += 1
      print(lang, "quiz n", n)
      pg.goto(B + "#/daily/grammar"); pg.wait_for_timeout(500)
      m = 0
      while m < 25 and (pg.locator(".opt").count() or pg.locator("#qAnswer input").count()):
        if pg.locator(".opt").count(): pg.click(".opt >> nth=0")
        else: pg.fill("#qAnswer input", "x"); pg.keyboard.press("Enter")
        pg.wait_for_timeout(60)
        if pg.locator(".feedback.show .btn").count(): pg.click(".feedback.show .btn")
        pg.wait_for_timeout(60); m += 1
      pg.goto(B + "#/"); pg.wait_for_timeout(600)
      print(lang, "done after:", pg.locator(".dl-step.done").count())
      if lang == "de": pg.screenshot(path=SH + "home2.png", full_page=True)
      for h in ["#/study", "#/grammar", "#/regions", "#/convo", "#/talk"]:
        pg.goto(B + h); pg.wait_for_timeout(400)
        print(lang, h, "->", pg.evaluate("location.hash"), "subtabs:", pg.locator(".subtabs a").count(), "active:", pg.locator(".tabbar a.active").get_attribute("data-tab"))
      pg.goto(B + "#/vocab"); pg.wait_for_timeout(500)
      pg.click("#catPills button >> nth=0"); pg.wait_for_timeout(200)
      print(lang, pg.inner_text("#catDesc"))
      if lang == "de": pg.locator("#catCard").screenshot(path=SH + "cat.png")
      pg.click("#catCard .mode-btn >> nth=0"); pg.wait_for_timeout(400)
      print(lang, "cat-all quiz:", pg.evaluate("location.hash"), pg.locator(".opt").count())
      pg.goto(B + "#/feed"); pg.wait_for_timeout(1200)
      print(lang, "stories:", pg.locator("#fStories button").count(), "posts:", pg.locator(".f-post").count())
      pg.click("#fStories button >> nth=0"); pg.wait_for_timeout(600)
      if lang == "de": pg.screenshot(path=SH + "story.png")
      pg.mouse.click(350, 300); pg.wait_for_timeout(300)
      print(lang, "story bars full:", pg.locator(".sv-bars span.full").count())
      pg.click(".sv-open"); pg.wait_for_timeout(400)
      print(lang, "story closed:", pg.locator("#fStory").count() == 0)
      ctx.close()
finally:
  srv.terminate()
print("ERRORS:", errors)
