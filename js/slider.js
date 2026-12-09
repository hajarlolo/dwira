function initializeSliders(root) {
  (root || document).querySelectorAll(".cmp").forEach(function (el) {
    el.innerHTML =
      '<img class="room-photo before-photo" src="' + el.dataset.original + '" data-i18n-alt="slider.altBefore" alt="" loading="lazy" draggable="false">' +
      '<div class="aft"><img class="room-photo after-photo" src="' + el.dataset.staged + '" data-i18n-alt="slider.altAfter" alt="" loading="lazy" draggable="false"></div>' +
      '<span class="lab b" data-i18n="slider.before"></span>' +
      '<span class="lab a" data-i18n="slider.after"></span>' +
      '<div class="line"><span class="knob">&harr;</span></div>' +
      '<input type="range" min="0" max="100" value="50" data-i18n-aria="slider.input" aria-label="Compare original and staged room">';

    var aft = el.querySelector(".aft"), line = el.querySelector(".line"), inp = el.querySelector("input");
    // The comparison is always LTR (see .cmp { direction: ltr }), so labels stay on the right sides.
    inp.addEventListener("input", function () {
      var v = Number(inp.value);
      aft.style.clipPath = "inset(0 0 0 " + v + "%)";
      line.style.left = v + "%";
      if (window.t) inp.setAttribute("aria-valuetext", window.t("slider.visible").replace("{n}", 100 - v));
    });
  });
  if (window.applyI18n) window.applyI18n(root || document);
}
