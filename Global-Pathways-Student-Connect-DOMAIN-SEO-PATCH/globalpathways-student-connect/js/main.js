(() => {
  const S = window.SITE, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const waUrl = t => "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(t);
  const ext = a => { a.target = "_blank"; a.rel = "noopener noreferrer"; };

  // Contact links, all driven by config/site-config.js
  $$("[data-wa]").forEach(a => { a.href = waUrl(a.dataset.work ? "Hello Global Pathways Student Connect. I would like guidance on working abroad" + (a.dataset.work === "abroad" ? "" : " in " + a.dataset.work) + ". Please explain the application process." : a.dataset.dest ? "Hello Global Pathways Student Connect. I would like assistance with studying in " + a.dataset.dest + ". Please guide me through the application process." : "Hello Global Pathways Student Connect. I would like to start my study abroad application."); ext(a); });
  $$("[data-mail]").forEach(a => { if (!S.email) { (a.closest("li") || a).hidden = true; return; } a.href = "mailto:" + S.email; if (a.hasAttribute("data-show")) a.textContent = S.email; });
  $$("[data-phone]").forEach(a => { a.href = "tel:+" + S.whatsapp; a.textContent = S.phoneDisplay; });
  $$("[data-tel]").forEach(a => a.href = "tel:+" + S.whatsapp);
  [["data-ig", S.instagram], ["data-fb", S.facebook]].forEach(([k, u]) => $$("[" + k + "]").forEach(a => {
    if (u) { a.href = u; ext(a); } else (a.closest("li") || a).hidden = true;
  }));

  // Line icons (consistent 24px set)
  const P = {
    wa: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-1.9-1.300-2.300-2.300l.8-1-1-2z"/>',
    ig: '<rect x="2.500" y="2.500" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.200"/><circle cx="17.600" cy="6.400" r=".6"/>',
    fb: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    tel: '<path d="M22 16.920v3a2 2 0 0 1-2.180 2 19.790 19.790 0 0 1-8.630-3.070 19.500 19.500 0 0 1-6-6A19.790 19.790 0 0 1 2.120 4.180 2 2 0 0 1 4.110 2h3a2 2 0 0 1 2 1.720c.130.960.360 1.900.700 2.810a2 2 0 0 1-.450 2.110L8.090 9.910a16 16 0 0 0 6 6l1.270-1.270a2 2 0 0 1 2.110-.450c.910.340 1.850.570 2.810.700A2 2 0 0 1 22 16.920z"/>'
  };
  $$("[data-i]").forEach(e => e.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[e.dataset.i] + "</svg>");

  // Dropdown menus
  const closeDD = () => $$(".dd.open").forEach(x => { x.classList.remove("open"); $(".ddb", x).setAttribute("aria-expanded", "false"); });
  $$(".dd").forEach(d => $(".ddb", d).addEventListener("click", e => { e.stopPropagation(); const o = !d.classList.contains("open"); closeDD(); d.classList.toggle("open", o); e.currentTarget.setAttribute("aria-expanded", o); }));
  document.addEventListener("click", e => { if (!e.target.closest(".dd")) closeDD(); });
  // Mobile menu
  const btn = $(".menu-btn"), nav = $("#nav");
  const close = () => { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); };
  btn.addEventListener("click", () => btn.setAttribute("aria-expanded", nav.classList.toggle("open")));
  nav.addEventListener("click", e => { if (e.target.closest("a")) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { close(); closeDD(); } });

  // Destination tabs with fade transition
  const D = {
    turkey: ["Turkey: research universities and programmes with our team, with support from application to arrival. Fees, deadlines and entry requirements vary by institution. Contact our admissions team for the latest requirements.", "Mosque skyline at sunset in Turkey"],
    cyprus: ["Cyprus: guidance on universities, intakes and accommodation. Fees, deadlines and entry requirements vary by institution. Contact our admissions team for the latest requirements.", "Coastal old town and harbour in Cyprus"],
    greece: ["Greece: guidance on universities, intakes and student visa preparation. Fees, deadlines and entry requirements vary by institution. Contact our admissions team for the latest requirements.", "Neoclassical university building and fountain in Greece"]
  };
  let cur = "turkey";
  const IMG = { turkey: "turkey-istanbul-mosque-skyline", cyprus: "cyprus-coastal-old-town", greece: "greece-neoclassical-university-building" };
  $$(".dest-tabs button").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.d === cur) return;
    cur = b.dataset.d;
    $$(".dest-tabs button").forEach(x => x.setAttribute("aria-pressed", x === b));
    const fig = $(".dest-fig"), p = $("#dest-panel"), im = $("#dest-img");
    const apply = () => { p.textContent = D[cur][0]; im.alt = D[cur][1]; im.src = "assets/images/" + IMG[cur] + ".webp"; $("#dest-wa").href = waUrl("Hello Global Pathways Student Connect. I would like assistance with studying in " + b.textContent + ". Please guide me through the application process."); };
    if (calm) return apply();
    fig.classList.add("swap"); p.classList.add("swap");
    setTimeout(() => {
      apply();
      const show = () => { fig.classList.remove("swap"); p.classList.remove("swap"); };
      im.onload = im.onerror = show; setTimeout(show, 700);
    }, 220);
  }));

  // Entrance animation and active nav
  if (!calm && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
    $$("main section .wrap").forEach(w => { w.classList.add("reveal"); io.observe(w); });
  }
  if ("IntersectionObserver" in window) {
    const links = $$('nav a[href^="#"]');
    const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(l => l.getAttribute("href") === "#" + e.target.id ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current")); }), { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(s => so.observe(s));
  }

  // Google Analytics 4: only loads once you add your real ID in config/site-config.js
  if (/^G-[A-Z0-9]+$/.test(S.ga4Id || "")) {
    const s = document.createElement("script"); s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + S.ga4Id; document.head.append(s);
    window.dataLayer = window.dataLayer || []; const gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date()); gtag("config", S.ga4Id);
  }

  // Logo reveal: once per session, skipped for reduced motion
  const intro = $("#intro"); if (!intro) return;
  const done = () => { intro.remove(); document.body.classList.remove("loading"); };
  if (calm || sessionStorage.getItem("gpsc-intro")) return done();
  sessionStorage.setItem("gpsc-intro", "1");
  requestAnimationFrame(() => intro.classList.add("play"));
  setTimeout(() => intro.classList.add("leave"), 2100);
  setTimeout(done, 2900);
  intro.addEventListener("click", done);
})();
