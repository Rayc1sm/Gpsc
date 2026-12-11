(() => {
  const S = window.SITE;
  document.querySelectorAll("form[data-wa-form]").forEach(f => {
    const st = f.querySelector(".fstatus");
    f.addEventListener("submit", e => {
      e.preventDefault();
      const d = new FormData(f);
      if (d.get("website")) return;                       // honeypot: bots fill this
      if (!f.checkValidity()) { st.textContent = "Please complete the required fields and tick the consent box."; f.reportValidity(); return; }
      const lines = [];
      f.querySelectorAll("input[name],select[name],textarea[name]").forEach(el => {
        if (el.name === "website" || el.name === "consent") return;
        const l = el.closest("label"), lab = l ? l.childNodes[0].textContent.replace(/\s*\*$/, "").trim() : el.name;
        lines.push(lab + ": " + ((el.value || "").trim() || "-"));
      });
      const text = f.dataset.intro.replace("{dest}", d.get("destination") || "my chosen country") + "\n\n" + lines.join("\n");
      window.open("https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      st.textContent = "WhatsApp has opened with your details. Press send there to submit your enquiry. Nothing has been saved on this website.";
    });
  });
})();
