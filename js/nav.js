/* Mobile menu + WhatsApp links (edit the number below) */
(function () {
  var WA_NUMBER = "212750292446"; // international format, no + or spaces
  var nav = document.querySelector("nav");
  var btn = document.querySelector(".menu-btn");

  function updateWA() {
    var msg = window.t ? window.t("wa.msg") : "";
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      a.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
      a.target = "_blank"; a.rel = "noopener";
    });
  }
  updateWA();
  document.addEventListener("langchange", updateWA);

  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
    nav.querySelectorAll("ul a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false");
      });
    });
  }
})();
