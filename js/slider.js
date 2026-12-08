
document.querySelectorAll(".cmp").forEach(el => {
    const i = +el.dataset.room;
    el.innerHTML = room(i, false) + `<div class="aft" style="position:absolute;inset:0;clip-path:inset(0 0 0 50%)">${room(i, true)}</div>` +
        `<span class="lab b" data-i18n="slider.before">BEFORE</span><span class="lab a" data-i18n="slider.after">AFTER</span><div class="line"><span class="knob">&harr;</span></div>` +
        `<input type="range" min="0" max="100" value="50" data-i18n-aria="slider.aria" aria-label="Compare empty room with virtually staged room">`;
    const aft = el.querySelector(".aft"), line = el.querySelector(".line"), inp = el.querySelector("input");
    // after layer is revealed from the divider to the right edge
    inp.addEventListener("input", () => {
        aft.style.clipPath = `inset(0 0 0 ${inp.value}%)`; line.style.left = inp.value + "%";
        inp.setAttribute("aria-valuetext", window.t("slider.visible").replace("{n}", 100 - inp.value));
    });
});
document.querySelectorAll(".filters button").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach(x => x.setAttribute("aria-pressed", x === b));
    document.querySelectorAll(".card").forEach(c => c.classList.toggle("hide", b.dataset.f !== "all" && c.dataset.t !== b.dataset.f));
}));