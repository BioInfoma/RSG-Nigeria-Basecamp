(function () {
  var cfg = window.SITE_CONFIG || {};

  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Fill links from config
  document.querySelectorAll("[data-link]").forEach(function (el) {
    var key = el.getAttribute("data-link");
    var url = cfg[key];
    if (key === "registration" && cfg.registrationOpen === false) url = "";
    if (url) {
      el.setAttribute("href", url);
      if (/^https?:/.test(url)) { el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener"); }
    } else {
      el.removeAttribute("href");
      el.setAttribute("aria-disabled", "true");
      el.style.opacity = ".55";
      el.style.cursor = "not-allowed";
      var soon = el.getAttribute("data-soon");
      if (key === "registration") soon = cfg.registrationOpen === false ? "Registration closed" : "Registration link coming soon";
      if (soon) el.textContent = soon;
    }
  });

  document.querySelectorAll("[data-text]").forEach(function (el) {
    var v = cfg[el.getAttribute("data-text")];
    if (v) el.textContent = v;
  });

  document.querySelectorAll("[data-mailto]").forEach(function (el) {
    if (cfg.email) { el.href = "mailto:" + cfg.email; el.textContent = cfg.email; }
  });

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
