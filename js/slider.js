
function initializeSliders() {

    document.querySelectorAll(".cmp").forEach(el => {

        const original = el.dataset.original;
        const staged = el.dataset.staged;
        const style = el.dataset.style;

        el.innerHTML = `
            <img
                class="room-photo before-photo"
                src="${original}"
                alt="Original empty room"
                loading="lazy"
                draggable="false"
            >

            <div class="aft">
                <img
                    class="room-photo after-photo"
                    src="${staged}"
                    alt="Virtually staged room - ${style}"
                    loading="lazy"
                    draggable="false"
                >
            </div>

            <span class="lab b" data-i18n="slider.before"></span>
            <span class="lab a" data-i18n="slider.after"></span>

            <div class="line">
                <span class="knob">&harr;</span>
            </div>

            <input
                type="range"
                min="0"
                max="100"
                value="50"
                aria-label="Compare original and staged room"
            >
        `;

        const aft = el.querySelector(".aft");
        const line = el.querySelector(".line");
        const inp = el.querySelector("input");


        inp.addEventListener("input", () => {

            const isRTL = document.documentElement.dir === "rtl";

            const value = Number(inp.value);

            if (isRTL) {
                // Arabic: reveal the staged image from the left
                aft.style.clipPath = `inset(0 ${value}% 0 0)`;
                line.style.left = (100 - value) + "%";
            } else {
                // English / French: reveal the staged image from the right
                aft.style.clipPath = `inset(0 0 0 ${value}%)`;
                line.style.left = value + "%";
            }

            if (typeof window.t === "function") {
                inp.setAttribute(
                    "aria-valuetext",
                    window.t("slider.visible")
                        .replace("{n}", 100 - value)
                );
            }
        });

    });
    if (typeof window.setLanguage === "function") {
    window.setLanguage(window.currentLang);
}
}
