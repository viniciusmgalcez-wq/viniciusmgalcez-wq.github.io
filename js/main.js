/* ===== Portfolio — Vinicius Sales Galcez ===== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- ano no footer ---- */
  var yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- barra de progresso + nav + back-to-top ---- */
  var progressFill = document.getElementById("progress-fill");
  var nav = document.getElementById("nav");
  var backTop = document.getElementById("back-top");

  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (progressFill) progressFill.style.width = pct + "%";
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 10);
    if (backTop) backTop.classList.toggle("show", window.scrollY > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backTop) {
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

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

  /* ---- glow que segue o cursor ---- */
  var glow = document.getElementById("cursor-glow");
  if (glow && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    var gx = window.innerWidth / 2, gy = window.innerHeight / 2;
    var tx = gx, ty = gy;
    document.body.classList.add("cursor-active");
    window.addEventListener("mousemove", function (e) {
      tx = e.clientX; ty = e.clientY;
    }, { passive: true });
    (function glowLoop() {
      gx += (tx - gx) * 0.08;
      gy += (ty - gy) * 0.08;
      glow.style.transform = "translate(" + (gx - 170) + "px," + (gy - 170) + "px)";
      requestAnimationFrame(glowLoop);
    })();
  }

  /* ---- tilt 3D na foto ---- */
  var photo = document.getElementById("hero-photo");
  if (photo && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    var wrap = photo.parentElement;
    wrap.addEventListener("mousemove", function (e) {
      var r = photo.getBoundingClientRect();
      var rx = ((e.clientY - r.top) / r.height - 0.5) * -14;
      var ry = ((e.clientX - r.left) / r.width - 0.5) * 14;
      photo.style.transform = "perspective(700px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) scale(1.04)";
    });
    wrap.addEventListener("mouseleave", function () {
      photo.style.transform = "perspective(700px) rotateX(0) rotateY(0) scale(1)";
    });
  }

  /* ---- spotlight nos cards de projeto ---- */
  document.querySelectorAll(".project-card").forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* ---- parallax das orbs e do conteúdo do hero ---- */
  var orbA = document.querySelector(".orb-a");
  var orbB = document.querySelector(".orb-b");
  var heroInner = document.querySelector(".hero-inner");
  if (!reduceMotion) {
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      if (y > window.innerHeight * 1.2) return;
      if (orbA) orbA.style.marginTop = y * 0.18 + "px";
      if (orbB) orbB.style.marginTop = y * -0.12 + "px";
      if (heroInner) {
        heroInner.style.transform = "translateY(" + y * 0.16 + "px)";
        heroInner.style.opacity = String(Math.max(0, 1 - y / (window.innerHeight * 0.85)));
      }
    }, { passive: true });
  }

  /* ---- reveal on scroll ---- */
  var revealEls = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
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

  /* ---- contadores animados ---- */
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
      var eased = 1 - Math.pow(1 - p, 3);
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

  /* ---- linha da timeline preenche conforme o scroll ---- */
  var timeline = document.getElementById("timeline");
  var timelineFill = document.getElementById("timeline-fill");
  if (timeline && timelineFill && !reduceMotion) {
    window.addEventListener("scroll", function () {
      var r = timeline.getBoundingClientRect();
      var vh = window.innerHeight;
      var total = r.height + vh * 0.4;
      var passed = Math.min(Math.max(vh * 0.75 - r.top, 0), total);
      timelineFill.style.height = (passed / total) * 100 + "%";
    }, { passive: true });
  } else if (timelineFill) {
    timelineFill.style.height = "100%";
  }

  /* ---- efeito de digitação no hero ---- */
  var typedEl = document.getElementById("typed");
  if (typedEl) {
    var phrases = [
      "Vinicius Sales Galcez",
      "redes + automação",
      "Zabbix → AIOps",
      "IA aplicada a operações"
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
          delay = 2000;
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

  /* ---- scrollspy ---- */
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
