"""Logical page ids -> real file names, plus relative-link rewriting.
build.py writes pages using logical ids (the keys of FILES); convert() turns every link
into a correct relative path for the page's real location, so links work in VS Code
Live Server, from a file:// open, and on GitHub Pages sub-paths."""
import posixpath, re
FILES = {
 "": "index.html",
 "destinations/": "destinations.html", "services/": "services.html", "about/": "about.html", "contact/": "contact.html",
 "faq/": "faq.html", "how-it-works/": "how-it-works.html", "scholarships/": "scholarships.html", "admissions/": "admissions.html",
 "student-stories/": "student-stories.html", "privacy-policy/": "privacy-policy.html", "terms-and-conditions/": "terms-and-conditions.html",
 "work-abroad/": "work-abroad.html",
 "destinations/turkey/": "pages/study-turkey.html", "destinations/cyprus/": "pages/study-cyprus.html", "destinations/greece/": "pages/study-greece.html",
 "work-abroad/turkey/": "pages/work-turkey.html", "work-abroad/canada/": "pages/work-canada.html", "work-abroad/cyprus/": "pages/work-cyprus.html",
 "work-abroad/dubai/": "pages/work-dubai.html", "work-abroad/united-kingdom/": "pages/work-united-kingdom.html", "work-abroad/malaysia/": "pages/work-malaysia.html",
 "work-abroad/job-opportunities/": "pages/work-job-opportunities.html", "work-abroad/application-process/": "pages/work-application-process.html",
}
ASSETS = {  # old path -> new path (only for files that moved or were renamed)
 "css/styles.css": "css/main.css", "config/site.js": "config/site-config.js",
 "assets/images/turkey.webp": "assets/images/turkey-istanbul-mosque-skyline.webp", "assets/images/cyprus.webp": "assets/images/cyprus-coastal-old-town.webp",
 "assets/images/greece.webp": "assets/images/greece-neoclassical-university-building.webp", "assets/images/students.webp": "assets/images/students-modern-campus.webp",
 "assets/images/og-image.png": "assets/images/og-share-image.png",
 **{f"assets/logos/{n}": f"assets/icons/{n}" for n in ("favicon-32.png","favicon-64.png","apple-touch-icon.png","icon-192.png","icon-512.png")},
}
def U(key):
    f = FILES[key]; return "" if f == "index.html" else f
def convert(html, key):
    here = posixpath.dirname("/" + FILES[key]) or "/"; base = "/" + key
    def fix(m):
        attr, url = m.group(1), m.group(2)
        if url == "" or re.match(r"^(https?:|//|mailto:|tel:|data:|javascript:|#)", url): return m.group(0)
        path, _, frag = url.partition("#")
        rel = posixpath.normpath(posixpath.join(base, path)).lstrip("/"); rel = "" if rel == "." else rel
        target = FILES[""] if rel == "" else FILES[rel + "/"] if rel + "/" in FILES else ASSETS.get(rel, rel)
        return f'{attr}="{posixpath.relpath("/" + target, here)}' + ("#" + frag if frag else "") + '"'
    return re.sub(r'\b(href|src)="([^"]*)"', fix, html)
