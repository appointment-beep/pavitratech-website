/* PavitraTech Global Static Scripts */
document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const toggle = document.querySelector(".pt-nav-toggle");
  const nav = document.querySelector(".pt-nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Initialize AOS if loaded
  if (window.AOS && typeof window.AOS.init === "function") {
    window.AOS.init({ duration: 800, once: true });
  }

  // Pre-select service if ?topic= query param is present
  const params = new URLSearchParams(window.location.search);
  const topic = params.get("topic");
  if (topic) {
    const select = document.querySelector('select[name="service"]');
    if (select) {
      for (const opt of select.options) {
        if (opt.text.toLowerCase().includes(topic.toLowerCase())) {
          opt.selected = true;
          break;
        }
      }
    }
  }

  // Client-side form submission with email/WhatsApp fallback
  document.querySelectorAll(".pt-form").forEach(form => {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const status = form.querySelector(".pt-form-status");
      const data = new FormData(form);
      const name = data.get("name") || "Friend";
      const email = data.get("email") || "";
      const subject = encodeURIComponent(`[${form.dataset.formName || "Website Inquiry"}] from ${name}`);
      const bodyLines = [];
      for (const [k, v] of data.entries()) {
        bodyLines.push(`${k}: ${v}`);
      }
      const mailto = `mailto:grow@pavitratech.com?subject=${subject}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
      if (status) {
        status.innerHTML = `Thank you, <strong>${String(name).replace(/</g, "&lt;")}</strong>! Your details are ready. <a href="${mailto}" style="color:#00ffe0;text-decoration:underline;">Click here to send via email</a> or <a href="https://wa.me/917091731922" target="_blank" rel="noopener" style="color:#a0ffce;text-decoration:underline;">chat on WhatsApp</a>.`;
      }
      form.reset();
    });
  });
});
