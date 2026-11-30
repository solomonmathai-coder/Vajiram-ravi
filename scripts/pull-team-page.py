"""Copy one page of the team site as it is deployed (github.com/abhishekps-web/vajiram-ravi, main, on
vajiram-ravi.abhishek-ps.workers.dev) into public/, as the homepage was (public/index.html, README "The homepage"):
- the page's HTML -> public/<out>; "/_next/" -> "/team-home/" (our own Next.js reserves /_next/; the runtime's
  "/_next/image" and "/_next/static/immutable" checks stay)
- its scripts and their chunks -> public/team-home/static/ (added to the ones there: the homepage's stay)
- the stylesheets it links from /css/ -> public/css/
- every /assets/ file the page, its scripts and its styles name -> public/assets/ (only the missing or changed ones are written)
Nothing of ours is added to the page. The team repository is never written to.

  python scripts/pull-team-page.py /courses public/courses/index.html
  python scripts/pull-team-page.py / public/index.html
"""
import os, re, sys, urllib.error, urllib.request

SITE = "https://vajiram-ravi.abhishek-ps.workers.dev"
OUT_STATIC = "public/team-home/static"
UA = {"User-Agent": "Mozilla/5.0 (site-copy)"}
PAGE, OUT_HTML = sys.argv[1], sys.argv[2]


def get(path):
    with urllib.request.urlopen(urllib.request.Request(SITE + path, headers=UA), timeout=60) as r:
        return r.read()


def swap(s):
    s = s.replace("/_next/image", "\0IMG\0").replace("/_next/static/immutable", "\0IMM\0")
    s = s.replace("/_next/", "/team-home/")
    return s.replace("\0IMG\0", "/_next/image").replace("\0IMM\0", "/_next/static/immutable")


ASSET = re.compile(r"/?(assets/[A-Za-z0-9_./%-]+\.(?:webp|png|jpe?g|svg|gif|avif|mp4|webm|woff2?|ttf|otf|ico|json))")
STATIC = re.compile(r"(?:/_next/)?(static/(?:chunks|media)/[A-Za-z0-9_.~-]+\.(?:js|css|woff2?|ttf|svg|png|webp|jpg))")
CSS = re.compile(r"""["'(]/(css/[A-Za-z0-9_.-]+\.css)""")

html = get(PAGE).decode("utf-8")
files, assets, seen = {}, set(), set()
todo = [html]
while todo:
    text = todo.pop()
    found = [("static", m.group(1)) for m in STATIC.finditer(text)] + [("css", m.group(1)) for m in CSS.finditer(text)]
    assets.update(m.group(1) for m in ASSET.finditer(text))
    for kind, p in found:
        if p in seen:
            continue
        seen.add(p)
        try:
            data = get("/_next/" + p if kind == "static" else "/" + p)
        except urllib.error.HTTPError as e:
            print("missing", kind, p, e.code)
            continue
        files[p] = data
        if p.endswith((".js", ".css")):
            todo.append(data.decode("utf-8", "replace"))

os.makedirs(os.path.dirname(OUT_HTML), exist_ok=True)
open(OUT_HTML, "w", encoding="utf-8", newline="").write(swap(html))
print("page:", PAGE, "->", OUT_HTML)

new = 0
for p, data in files.items():
    dest = os.path.join(OUT_STATIC, p[len("static/"):]) if p.startswith("static/") else os.path.join("public", p)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    if p.endswith((".js", ".css")):
        data = swap(data.decode("utf-8")).encode("utf-8")
    if not os.path.exists(dest) or open(dest, "rb").read() != data:
        new += 1
    open(dest, "wb").write(data)
print("scripts and styles:", len(files), "| new or changed:", new, "| sheets:", sorted(p for p in files if p.startswith("css/")))

added = changed = same = 0
missing = []
for a in sorted(assets):
    dest = os.path.join("public", a)
    try:
        data = get("/" + a)
    except urllib.error.HTTPError as e:
        missing.append((a, e.code))
        continue
    if os.path.exists(dest):
        if open(dest, "rb").read() == data:
            same += 1
            continue
        changed += 1
    else:
        added += 1
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    open(dest, "wb").write(data)
print("assets named:", len(assets), "added:", added, "changed:", changed, "unchanged:", same, "missing:", missing[:20])
