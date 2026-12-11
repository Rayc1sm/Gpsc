# Global Pathways Student Connect (GPSC) website

Static website (HTML, CSS and vanilla JavaScript) for GPSC: Study Abroad (Turkey, Cyprus, Greece) and Work Abroad (Turkey, Canada, Cyprus, Dubai, United Kingdom, Malaysia). Nothing needs installing to view or publish it.

## Folder structure
```
globalpathways-student-connect/
├── index.html                      Home page (hand-written)
├── about.html  services.html  destinations.html  work-abroad.html
├── scholarships.html  admissions.html  how-it-works.html  faq.html
├── contact.html  student-stories.html  privacy-policy.html  terms-and-conditions.html
├── 404.html  robots.txt  sitemap.xml  site.webmanifest
├── pages/
│   ├── study-turkey.html  study-cyprus.html  study-greece.html
│   └── work-turkey.html  work-canada.html  work-cyprus.html  work-dubai.html
│       work-united-kingdom.html  work-malaysia.html
│       work-job-opportunities.html  work-application-process.html
├── css/main.css                    All styles and the colour tokens
├── js/main.js                      Navigation, dropdowns, destination tabs, animations, logo intro, WhatsApp links
├── js/forms.js                     Both enquiry forms (they open WhatsApp with the details filled in)
├── config/site-config.js           ALL contact details: WhatsApp, Instagram, email, Facebook, Analytics ID
├── assets/logos  assets/icons  assets/images
├── tools/build.py  links.py  set_domain.py
├── docs/IMAGE-CREDITS.md  docs/FILE-CHANGES.md
└── .github/workflows/deploy.yml  .vscode/  .gitignore  .editorconfig  .nojekyll  _headers
```
Every file name is unique. All links are relative, so the site works when opened from VS Code Live Server, from the file system, and from a GitHub Pages address.

## Open in VS Code
1. Extract the ZIP and use File, Open Folder to open `globalpathways-student-connect`.
2. Accept the recommended extension (Live Server), then right-click `index.html` and choose **Open with Live Server**.
Alternative without VS Code: run `python3 -m http.server 8000` in the folder and open http://localhost:8000.

## Editing
- `index.html` is edited by hand. Its navigation and footer are refreshed by the build script.
- All other pages are generated. Change their text in `tools/build.py` (and page names in `tools/links.py`), then run `python3 tools/build.py`. Do not hand-edit generated pages: the next build overwrites them. Python 3 is the only requirement, and only for these tools.
- Contact details live in `config/site-config.js`. Colours are the tokens at the top of `css/main.css`.

## Domain
The production domain is `https://globalpathwaystudentsconnect.online/`. Canonical URLs, Open Graph URLs, structured data, the sitemap and robots.txt are configured for this domain. The root `CNAME` file is set to `globalpathwaystudentsconnect.online`. If the domain changes, run `python3 tools/set_domain.py https://new-domain.example` and review the generated files before deployment.

## Publish to GitHub
1. In VS Code: Source Control, Initialize Repository, commit. Then Publish Branch to a new GitHub repository (branch `main`).
2. On GitHub: Settings, Pages, Source: **GitHub Actions**. The included workflow deploys on each push to `main` and leaves out `tools/`, `docs/` and the Markdown files.
3. Custom domain: add it under Settings, Pages, set the DNS records GitHub shows, then do the Domain step above.
Notes: `404.html` links to `/`, which is correct on a custom domain only. `_headers` works on Netlify or Cloudflare Pages, not GitHub Pages.

## Still needs your input
- **Business email and Facebook page URL:** empty in `config/site-config.js`, so those links stay hidden. Confirm the Instagram handle.
- **Photos:** replace the Turkey and Cyprus images and confirm licences (see `docs/IMAGE-CREDITS.md`).
- **Forms:** they open WhatsApp and store nothing. Saving applications or CV uploads needs a backend that is not set up.
- **Google:** Search Console verification tag (commented in `index.html`), your Analytics `G-` ID in `config/site-config.js`, and a Business Profile. Add a cookie banner before enabling Analytics for EU visitors.
- **Legal and facts:** have the privacy policy and terms reviewed by a lawyer, and check all immigration information against official government sources.
