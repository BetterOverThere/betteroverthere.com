(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var sticker = document.querySelector(".home-tagline");
  var main = document.querySelector("main");
  var footer = document.querySelector("footer");
  if (!sticker || !main || !footer) return;

  var REVEAL_PX = 180;
  var scrollDriven = false;
  try {
    scrollDriven = window.CSS && CSS.supports("animation-timeline: scroll(root)");
  } catch (e) {}

  var ticking = false;
  var revealEnd = REVEAL_PX;

  function clampRange() {
    var maxScroll = Math.max(0, (root.scrollHeight || 0) - window.innerHeight);
    revealEnd = Math.max(1, Math.min(REVEAL_PX, maxScroll || REVEAL_PX));
    if (!scrollDriven) return;
    var range = "0px " + revealEnd + "px";
    sticker.style.animationRange = range;
    main.style.animationRange = range;
    footer.style.animationRange = range;
  }

  function progress() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (y < 0) y = 0;
    if (y > revealEnd) y = revealEnd;
    return y / revealEnd;
  }

  function paint() {
    ticking = false;
    if (scrollDriven || reduce.matches || !root.classList.contains("tagline-scroll")) return;
    var p = progress();
    var hidden = 1 - p;
    sticker.style.transform = "translate3d(0, calc((-100% - 0.85rem) * " + hidden + "), 0)";
    var shift = "translate3d(0, calc(-1 * var(--sticker-shift) * " + hidden + "), 0)";
    main.style.transform = shift;
    footer.style.transform = shift;
  }

  function onScroll() {
    if (scrollDriven || ticking) return;
    ticking = true;
    window.requestAnimationFrame(paint);
  }

  function clearInline() {
    sticker.style.transform = "";
    sticker.style.animationRange = "";
    main.style.transform = "";
    main.style.animationRange = "";
    footer.style.transform = "";
    footer.style.animationRange = "";
  }

  function syncMode() {
    if (reduce.matches) {
      root.classList.remove("tagline-scroll");
      clearInline();
      return;
    }
    root.classList.add("tagline-scroll");
    clampRange();
    paint();
  }

  syncMode();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () {
    if (reduce.matches) return;
    clampRange();
    paint();
  });
  window.addEventListener("load", function () {
    if (reduce.matches) return;
    clampRange();
    paint();
  });
  if (typeof reduce.addEventListener === "function") {
    reduce.addEventListener("change", syncMode);
  } else if (typeof reduce.addListener === "function") {
    reduce.addListener(syncMode);
  }
})();
