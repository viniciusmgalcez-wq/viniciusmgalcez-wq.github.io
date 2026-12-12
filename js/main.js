/* ===== Portfolio — Vinicius Sales Galcez ===== */
(function () {
  "use strict";

  /* ---- ano no footer ---- */
  var yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- barra de progresso de scroll ---- */
  var progressFill = document.getElementById("progress-fill");
  var nav = document.getElementById("nav");

  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (progressFill) progressFill.style.width = pct + "%";
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- menu mobile ---- */
  var toggle = document.getElementById("nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- reveal on scroll (IntersectionObserver) ---- */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---- contadores animados (disparam ao entrar na tela) ---- */
  var counters = document.querySelectorAll(".stat-num");

  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduceMotion) {
      el.textContent = target + suffix;
      return;
    }
    var duration = 1200;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3); /* easeOutCubic */
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window && !reduceMotion) {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) { counterObserver.observe(el); });
  } else {
    counters.forEach(animateCounter);
  }

  /* ---- efeito de digitação no hero ---- */
  var typedEl = document.getElementById("typed");
  if (typedEl) {
    var phrases = [
      "Vinicius Sales Galcez",
      "sistemas + automação",
      "IA aplicada a operações",
      "Zabbix → AIOps"
    ];
    if (reduceMotion) {
      typedEl.textContent = phrases[0];
    } else {
      var phraseIdx = 0;
      var charIdx = 0;
      var deleting = false;

      function type() {
        var phrase = phrases[phraseIdx];
        charIdx += deleting ? -1 : 1;
        typedEl.textContent = phrase.slice(0, charIdx);

        var delay = deleting ? 40 : 85;
        if (!deleting && charIdx === phrase.length) {
          delay = 2000; /* pausa no fim da frase */
          deleting = true;
        } else if (deleting && charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          delay = 400;
        }
        setTimeout(type, delay);
      }
      setTimeout(type, 500);
    }
  }

  /* ---- scrollspy: destaca seção ativa no menu ---- */
  var navAnchors = document.querySelectorAll(".nav-links a[data-section]");
  var sections = [];
  navAnchors.forEach(function (a) {
    var sec = document.getElementById(a.getAttribute("data-section"));
    if (sec) sections.push({ link: a, el: sec });
  });

  if ("IntersectionObserver" in window && sections.length) {
    var spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            navAnchors.forEach(function (a) { a.classList.remove("active"); });
            var match = sections.find(function (s) { return s.el === entry.target; });
            if (match) match.link.classList.add("active");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { spyObserver.observe(s.el); });
  }
})();
