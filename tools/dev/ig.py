# Instagram helper for real feed posts (official embed only, no login, free)
#   python tools/dev/ig.py list <user> [n]     -> recent post shortcodes of a public account (from its profile embed)
#   python tools/dev/ig.py cap <code...>       -> checks the post embed loads; prints author + caption text
# Run with PYTHONIOENCODING=utf-8. Go slowly: a few accounts per run.
import sys, re, json, html
from playwright.sync_api import sync_playwright
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36"
cmd, args = sys.argv[1], sys.argv[2:]
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(user_agent=UA)
    if cmd == "list":
        n = int(args[1]) if len(args) > 1 else 12
        pg.goto(f"https://www.instagram.com/{args[0]}/embed/", timeout=30000); pg.wait_for_timeout(3000)
        h = pg.content().replace('\\"', '"').replace("\\/", "/")
        print(args[0], list(dict.fromkeys(re.findall(r'"shortcode":"([A-Za-z0-9_-]{6,})"', h)))[:n])
    elif cmd == "cap":
        for code in args:
            try:
                pg.goto(f"https://www.instagram.com/p/{code}/embed/captioned/", timeout=30000); pg.wait_for_timeout(2500)
                user = pg.evaluate("(document.querySelector('.UsernameText, .Username')||{}).textContent||''")
                cap = pg.evaluate("(document.querySelector('.Caption')||{}).innerText||''")
                media = pg.evaluate("!!document.querySelector('.EmbeddedMediaImage, video, .EmbeddedMedia')")
                print(json.dumps({"code": code, "ok": bool(user) and media, "user": user.strip(), "caption": re.sub(r"\s+", " ", cap).strip()[:900]}, ensure_ascii=False))
            except Exception as e:
                print(json.dumps({"code": code, "ok": False, "err": str(e)[:80]}))
    b.close()
