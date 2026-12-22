#!/usr/bin/env python3
"""Fails if an App Store link or Smart App Banner is missing its provider token (pt) or campaign (ct).

    python3 tools/check_store_links.py

See "Tracking App Store downloads" in README.md.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PT = "129691778"
LINK = f"https://apps.apple.com/app/id6835725737?pt={PT}&amp;ct=<name>&amp;mt=8"
BANNER = f"app-id=6835725737, affiliate-data=pt={PT}&amp;ct=web_banner&amp;mt=8"
SCRIPT = '<script src="/store-links.js" defer></script>'

UNTRACKED = {"privacy.html"}  # its links stay plain, so downloads from it aren't counted
LINKS_ONLY = {"invite.html"}  # no banner, and its links always count as web_invite
TEMPLATE = "blog/post-template.html"

LINK_PATTERN = re.compile(re.escape(LINK).replace("<name>", "(.+)"))
CT = re.compile(r"[a-z0-9_]{1,30}")  # Apple's limit is 30 characters


def problems_in(name, html):
    for href in re.findall(r'href="([^"]*apps\.apple\.com[^"]*)"', html):
        link = LINK_PATTERN.fullmatch(href)
        if not link:
            yield f"link should be {LINK}, is {href}"
        elif not CT.fullmatch(link[1]) and (name, link[1]) != (TEMPLATE, "web_blog_{{short name}}"):
            yield f"ct should be 1-30 of a-z, 0-9 and _, is {link[1]}"
    if name in LINKS_ONLY:
        return
    banners = re.findall(r'<meta name="apple-itunes-app" content="([^"]*)"', html)
    if banners != [BANNER]:
        yield f"Smart App Banner should be {BANNER}, is {banners}"
    if SCRIPT not in html:
        yield f"missing {SCRIPT}"


failed = False
for path in sorted(ROOT.rglob("*.html")):
    page = path.relative_to(ROOT).as_posix()
    if page in UNTRACKED:
        continue
    for problem in problems_in(page, path.read_text(encoding="utf-8")):
        print(f"FAIL {page}: {problem}")
        failed = True
if failed:
    sys.exit(1)
print("OK: every App Store link and banner has its pt and ct")
