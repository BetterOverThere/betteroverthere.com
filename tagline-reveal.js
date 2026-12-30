(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var sticker = document.querySelector(".home-tagline");
  if (!sticker) return;

  var SHOW_AT = 28;
  var HIDE_AT = 6;
  var revealed = false;
  var ticking = false;

  function setRevealed(next) {
    if (revealed === next) return;
    revealed = next;
    root.classList.toggle("tagline-revealed", revealed);
  }

  function update() {
    ticking = false;
    if (!root.classList.contains("tagline-scroll") || reduce.matches) return;
    var y = window.scrollY || window.pageYOffset || 0;
    if (y < 0) y = 0;
    if (!revealed && y >= SHOW_AT) setRevealed(true);
    else if (revealed && y <= HIDE_AT) setRevealed(false);
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }

  function syncMode() {
    if (reduce.matches) {
      root.classList.remove("tagline-scroll");
      root.classList.remove("tagline-revealed");
      revealed = false;
      return;
    }
    root.classList.add("tagline-scroll");
    update();
  }

  syncMode();
  window.addEventListener("scroll", onScroll, { passive: true });
  if (typeof reduce.addEventListener === "function") {
    reduce.addEventListener("change", syncMode);
  } else if (typeof reduce.addListener === "function") {
    reduce.addListener(syncMode);
  }
})();
