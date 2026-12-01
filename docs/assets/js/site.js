/* Shared behaviour for every page: theme toggle, carousel, scroll reveal, on-page TOC. */
(function () {
  var root = document.documentElement;
  root.classList.add("js");

  /* Theme toggle */
  var toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    var syncLabel = function () {
      var dark = root.getAttribute("data-theme") !== "light";
      toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    };
    syncLabel();
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      syncLabel();
    });
  }

  /* Carousel (homepage) */
  var track = document.getElementById("gallery-track");
  if (track) {
    var slides = track.children;
    var count = document.getElementById("gallery-count");
    var i = 0;
    var go = function (n) {
      i = (n + slides.length) % slides.length;
      track.style.transform = "translateX(" + (-100 * i) + "%)";
      for (var k = 0; k < slides.length; k++) {
        if (k === i) slides[k].removeAttribute("aria-hidden");
        else slides[k].setAttribute("aria-hidden", "true");
      }
      if (count) count.textContent = (i + 1) + " / " + slides.length;
    };
    document.querySelectorAll(".gallery-controls button").forEach(function (b) {
      b.addEventListener("click", function () { go(i + Number(b.dataset.dir)); });
    });
  }

  /* Reveal on scroll */
  var items = document.querySelectorAll(".reveal");
  var revealAll = function () { items.forEach(function (el) { el.classList.add("in"); }); };
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    revealAll();
  }
  /* Safety net: never leave content hidden if the observer does not fire. */
  setTimeout(revealAll, 2500);

  /* Case-study table of contents: highlight the section being read */
  var tocLinks = document.querySelectorAll(".toc a[href^='#']");
  if (tocLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    tocLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        tocLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
        var link = byId[e.target.id];
        if (link) link.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    Object.keys(byId).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) spy.observe(s);
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();

/* Design-system board: local light/dark switch */
(function () {
  document.querySelectorAll(".ds").forEach(function (board) {
    var buttons = board.querySelectorAll("[data-ds-mode]");
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        board.setAttribute("data-mode", b.getAttribute("data-ds-mode"));
        buttons.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      });
    });
  });
})();
