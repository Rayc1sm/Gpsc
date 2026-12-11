#!/usr/bin/env python3
"""Replace the placeholder (or current) domain everywhere: python3 tools/set_domain.py https://www.yoursite.com"""
import os, re, sys
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
if len(sys.argv) != 2 or not re.match(r"^https://[a-z0-9.-]+$", sys.argv[1]):
    sys.exit("Usage: python3 tools/set_domain.py https://www.yoursite.com   (https, no trailing slash)")
new = sys.argv[1]
build = os.path.join(root, "tools", "build.py")
old = re.search(r'DOMAIN = "([^"]+)"', open(build).read()).group(1)
n = 0
for d, _, fs in os.walk(root):
    if ".git" in d.split(os.sep): continue
    for f in fs:
        if f.endswith((".html", ".xml", ".txt", ".py", ".webmanifest")):
            p = os.path.join(d, f); t = open(p, encoding="utf-8").read()
            if old in t: open(p, "w", encoding="utf-8").write(t.replace(old, new)); n += 1
print(f"Replaced {old} with {new} in {n} files. Now run: python3 tools/build.py")
