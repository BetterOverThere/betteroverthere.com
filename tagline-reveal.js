(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var sticker = document.querySelector(".home-tagline");
  var slot = document.querySelector(".tagline-reveal");
  if (!sticker || !slot) return;

  var REVEAL_PX = 140;
  var ticking = false;

  function enabled() {
    return root.classList.contains("tagline-scroll") && !reduce.matches;
  }

  function measure() {
    var height = sticker.getBoundingClientRect().height;
    var gap = parseFloat(getComputedStyle(root).fontSize) * 0.85;
    root.style.setProperty("--reveal-distance", height + gap + "px");
  }

  function update() {
    ticking = false;
    if (!enabled()) return;
    var y = window.scrollY || window.pageYOffset || 0;
    if (y < 0) y = 0;
    var progress = y >= REVEAL_PX ? 1 : y / REVEAL_PX;
    root.style.setProperty("--reveal", String(progress));
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  function syncMode() {
    if (reduce.matches) {
      root.classList.remove("tagline-scroll");
      root.style.removeProperty("--reveal");
      root.style.removeProperty("--reveal-distance");
      return;
    }
    root.classList.add("tagline-scroll");
    measure();
    update();
  }

  syncMode();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () {
    if (!enabled()) return;
    measure();
    update();
  });
  window.addEventListener("load", function () {
    if (!enabled()) return;
    measure();
    update();
  });
  var stickerImg = sticker.querySelector("img");
  if (stickerImg) {
    stickerImg.addEventListener("load", function () {
      if (!enabled()) return;
      measure();
      update();
    });
  }
  if (typeof reduce.addEventListener === "function") {
    reduce.addEventListener("change", syncMode);
  } else if (typeof reduce.addListener === "function") {
    reduce.addListener(syncMode);
  }
})();
