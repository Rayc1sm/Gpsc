# File changes in the reorganisation

Every page used to be called `index.html` inside its own folder, so 24 files shared one name. Pages now have unique names and sit at the project root or in `pages/`.

| Old location | New file |
|---|---|
| destinations/index.html | destinations.html |
| destinations/turkey, cyprus, greece/index.html | pages/study-turkey.html, study-cyprus.html, study-greece.html |
| work-abroad/index.html | work-abroad.html |
| work-abroad/turkey, canada, cyprus, dubai, united-kingdom, malaysia/index.html | pages/work-turkey.html, work-canada.html, work-cyprus.html, work-dubai.html, work-united-kingdom.html, work-malaysia.html |
| work-abroad/job-opportunities, application-process/index.html | pages/work-job-opportunities.html, pages/work-application-process.html |
| about, admissions, contact, faq, how-it-works, scholarships, services, student-stories, privacy-policy, terms-and-conditions /index.html | the same names with .html at the root (about.html and so on) |
| css/styles.css | css/main.css |
| config/site.js | config/site-config.js |
| assets/images/turkey.webp, cyprus.webp, greece.webp, students.webp, og-image.png | turkey-istanbul-mosque-skyline.webp, cyprus-coastal-old-town.webp, greece-neoclassical-university-building.webp, students-modern-campus.webp, og-share-image.png |
| assets/logos/favicon-*.png, apple-touch-icon.png, icon-*.png | assets/icons/ (same names) |
| tools/build.py | tools/build.py (now writes the new file names) plus new tools/links.py |

Removed: the 24 per-page folders, the old zip files, and the unused older logo files. No accommodation.html or applications.html exists because the project has no such pages (accommodation is covered on services.html and the application forms are on contact.html and pages/work-application-process.html).
