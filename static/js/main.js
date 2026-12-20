/* Portfolio interactions: mobile nav, scroll spy, reveal animations, print. */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var doc = document;
  var header = doc.querySelector(".site-header");
  var toggle = doc.querySelector(".nav-toggle");
  var links = doc.getElementById("nav-links");

  /* ----- Mobile navigation ----- */
  function closeNav() {
    if (!toggle || !links) return;
    toggle.setAttribute("aria-expanded", "false");
    links.classList.remove("open");
  }

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var isOpen = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    links.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });

    doc.addEventListener("click", function (event) {
      if (!links.classList.contains("open")) return;
      if (!event.target.closest("#nav-links") && !event.target.closest(".nav-toggle")) closeNav();
    });
  }

  /* ----- Sticky header shadow ----- */
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ----- Footer year ----- */
  var year = doc.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ----- Print button on the resume page ----- */
  var printButton = doc.getElementById("print-resume");
  if (printButton) {
    printButton.addEventListener("click", function () {
      window.print();
    });
  }

  /* ----- Reveal on scroll ----- */
  var revealTargets = doc.querySelectorAll(
    ".section-head, .panel, .card, .resume-cta, .resume-preview"
  );
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var target = entry.target;
            target.classList.add("visible");
            observer.unobserve(target);
            /* Remove animation classes afterwards so hover transforms work again. */
            window.setTimeout(function () {
              target.classList.remove("reveal", "visible");
            }, 650);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.05 }
    );

    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }

  /* ----- Scroll spy for in-page navigation ----- */
  var navLinks = links ? Array.prototype.slice.call(links.querySelectorAll('a[href^="#"]')) : [];
  if (!navLinks.length) return;

  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href").slice(1);
      return doc.getElementById(id);
    })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      var match = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", match);
      if (match) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (section) {
      spy.observe(section);
    });
  }
})();
