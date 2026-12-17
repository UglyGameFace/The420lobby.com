/* The 420 Lobby — Motion animation layer (motion@11.18.2, pinned).
   Layered ON TOP of script.js: the existing EFFECTS toggle,
   prefers-reduced-motion and Save-Data gating stay in charge. If the
   Motion library fails to load, or effects are off, this file does
   nothing and the page renders fully visible and static — no content
   is ever hidden waiting on this layer. */
(function () {
  "use strict";
  var M = window.Motion;
  if (!M || typeof M.animate !== "function") return;
  var root = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  if (reduced.matches || saveData) return;

  var animate = M.animate;
  var stagger = typeof M.stagger === "function" ? M.stagger : function (d) { return d; };
  var controls = [];
  var started = false;

  function track(control) { if (control) controls.push(control); return control; }
  function fxOn() { return !root.classList.contains("fx-off"); }

  function clearLayer() {
    controls.forEach(function (c) { if (c && typeof c.cancel === "function") c.cancel(); });
    controls = [];
    document.querySelectorAll(".reveal, .entrance").forEach(function (el) {
      el.style.removeProperty("opacity");
      el.style.removeProperty("transform");
    });
    started = false;
  }

  function reveal(el, delay) {
    if (el.dataset.motionRevealed) return;
    el.dataset.motionRevealed = "1";
    track(animate(el, { opacity: [0, 1], y: [28, 0] },
      { duration: 0.85, delay: delay || 0, easing: [0.16, 0.75, 0.2, 1] }));
  }

  function start() {
    if (started || !fxOn()) return;
    started = true;
    root.classList.add("motion-on");

    /* Hero entrance: staggered rise, transform only. Hero text is never
       faded in: the site rule (styles.css keeps .entrance at opacity 1 and
       tests/browser-smoke.mjs asserts it) is that hero copy is readable
       immediately, so the entrance moves position, never opacity. */
    var entrance = document.querySelectorAll(".hero .entrance");
    if (entrance.length) {
      track(animate(entrance, { y: [34, 0] },
        { duration: 0.9, delay: stagger(0.13, { startDelay: 0.08 }), easing: [0.16, 0.75, 0.2, 1] }));
    }

    /* Scroll reveals for everything script.js marks .reveal. Elements are
       only set transparent once Motion is live and about to observe them,
       and a 4.5s safety reveals anything still pending. */
    var pending = [];
    document.querySelectorAll(".reveal").forEach(function (el) {
      if (el.closest(".hero")) return;
      el.style.opacity = "0";
      pending.push(el);
      var done = function () {
        el.style.removeProperty("opacity");
        reveal(el, 0);
      };
      if (typeof M.inView === "function") {
        M.inView(el, done, { amount: 0.18 });
      } else if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) { io.disconnect(); done(); }
          });
        }, { threshold: 0.18 });
        io.observe(el);
      } else {
        done();
      }
    });
    setTimeout(function () {
      pending.forEach(function (el) {
        if (!el.dataset.motionRevealed) {
          el.style.removeProperty("opacity");
          el.dataset.motionRevealed = "1";
        }
      });
    }, 4500);

    /* Stagger groups: traits row and manifesto rows slide in together. */
    [[".traits", "span"], [".proof-rows", "span"]].forEach(function (pair) {
      var parent = document.querySelector(pair[0]);
      if (!parent) return;
      var kids = parent.querySelectorAll(pair[1]);
      if (!kids.length) return;
      var fire = function () {
        track(animate(kids, { opacity: [0, 1], x: [-24, 0] },
          { duration: 0.6, delay: stagger(0.12, { startDelay: 0.05 }), easing: [0.16, 0.75, 0.2, 1] }));
      };
      if (typeof M.inView === "function") M.inView(parent, fire, { amount: 0.3 });
      else fire();
    });

    /* Spring hover / press on CTAs and experience cards (fine pointers). */
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      var spring = { type: "spring", stiffness: 320, damping: 21 };
      document.querySelectorAll(".cta-primary").forEach(function (el) {
        el.addEventListener("pointerenter", function () { if (fxOn()) track(animate(el, { scale: 1.035, y: -3 }, spring)); });
        el.addEventListener("pointerleave", function () { track(animate(el, { scale: 1, y: 0 }, spring)); });
        el.addEventListener("pointerdown", function () { if (fxOn()) track(animate(el, { scale: 0.97 }, { type: "spring", stiffness: 600, damping: 22 })); });
      });
      document.querySelectorAll(".experience-card").forEach(function (card) {
        /* Lift only, no scale: a resting pointer would otherwise leave the
           card zoomed 1.5%, and the four cards' media panels must keep
           matching geometry (asserted in tests/browser-smoke.mjs). */
        card.addEventListener("pointerenter", function () { if (fxOn()) track(animate(card, { y: -5 }, spring)); });
        card.addEventListener("pointerleave", function () { track(animate(card, { y: 0 }, spring)); });
      });
    }

    /* Loops: nug drift, smoke wisps, arcade pulse, join moon/fog. */
    var nug = document.querySelector(".hero-nug");
    if (nug) track(animate(nug, { y: [0, -16, 0], rotate: [0, 5, 0] },
      { duration: 8, repeat: Infinity, easing: "easeInOut" }));
    document.querySelectorAll(".hero-wisp").forEach(function (el, i) {
      track(animate(el, { y: [0, -42, -76], x: [0, 8, -6], opacity: [0.28, 0.6, 0.3], scale: [0.9, 1.08, 1.28] },
        { duration: 7 + i * 1.5, repeat: Infinity, easing: "easeInOut", delay: i * -2.4 }));
    });
    var trail = document.querySelector(".hero-smoke-trail");
    if (trail) track(animate(trail, { x: [0, 20, 0], y: [0, -14, 0] },
      { duration: 13, repeat: Infinity, easing: "easeInOut" }));
    document.querySelectorAll(".machine-live-dot, .arcade-pulse, .spark-live-dot").forEach(function (el, i) {
      track(animate(el, { scale: [1, 1.45, 1], opacity: [1, 0.55, 1] },
        { duration: 1.8, repeat: Infinity, easing: "easeInOut", delay: i * -0.6 }));
    });
    var moon = document.querySelector(".join-moon");
    if (moon) track(animate(moon, { y: [0, -14, 0], x: [0, -8, 0] },
      { duration: 9, repeat: Infinity, easing: "easeInOut" }));
    var fog = document.querySelector(".join-fog");
    if (fog) track(animate(fog, { x: [0, 26, 0], opacity: [0.75, 1, 0.75] },
      { duration: 11, repeat: Infinity, easing: "easeInOut" }));
  }

  /* EFFECTS toggle integration: script.js owns the fx-off class. When it
     appears, cancel everything and clear inline states; when it lifts,
     re-run the layer. */
  new MutationObserver(function () {
    if (!fxOn()) clearLayer();
    else start();
  }).observe(root, { attributes: true, attributeFilter: ["class"] });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
