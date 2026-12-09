/* DWIIRA - gallery: one card per project, style chips swap the "after" image */
const PROJECTS = [
  {
    id: "LR-001",
    category: "living",
    folder: "portfolio/Living-rooms/LR-001",
    original: "LR-001-original.jpe",
    styles: {
      moroccan: "LR-001-moroccan.png",
      japandi: "LR-001-japandi.png",
      luxury: "LR-001-luxury.png",
      minimalism: "LR-001-Minimalism.png",
      scandinavian: "LR-001-scandinavian.png"
    }
  },
  {id: "BR-001",
    category: "bedroom",
    folder: "portfolio/Bedrooms/BR-001",
    original: "Capture d'écran 2026-07-03 235007.png",
    styles: {
      moroccan: "Capture d'écran 2026-07-10 203613.png",}}
  // Add new projects below.
];

function renderFilters() {
  const box = document.querySelector(".filters");
  if (!box) return;
  const cats = ["all", ...new Set(PROJECTS.map(p => p.category))];
  box.innerHTML = cats.map((c, i) =>
    `<button type="button" data-f="${c}" aria-pressed="${i === 0}" data-i18n="filter.${c}">${c}</button>`
  ).join("");
  box.addEventListener("click", e => {
    const btn = e.target.closest("button[data-f]");
    if (!btn) return;
    box.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === btn));
    document.querySelectorAll(".card").forEach(card => {
      card.classList.toggle("hide", btn.dataset.f !== "all" && card.dataset.t !== btn.dataset.f);
    });
  });
}

function renderGallery() {
  const grid = document.querySelector("#gallery-grid");
  if (!grid) return;

  grid.innerHTML = PROJECTS.map(p => {
    const styles = Object.keys(p.styles);
    const first = styles[0];
    return `
      <article class="card" data-t="${p.category}" data-project="${p.id}">
        <div class="cmp"
             data-original="${p.folder}/${p.original}"
             data-staged="${p.folder}/${p.styles[first]}"></div>
        <h3 data-i18n="room.${p.category}"></h3>
        <div class="chips" role="group" data-i18n-aria="style.aria">
          ${styles.map((s, i) =>
            `<button type="button" class="chip" data-style="${s}" aria-pressed="${i === 0}" data-i18n="style.${s}">${s}</button>`
          ).join("")}
        </div>
      </article>`;
  }).join("");

  grid.addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    const card = chip.closest(".card");
    const project = PROJECTS.find(p => p.id === card.dataset.project);
    card.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === chip));
    card.querySelector(".after-photo").src = `${project.folder}/${project.styles[chip.dataset.style]}`;
  });

  initializeSliders(grid);
}

document.addEventListener("DOMContentLoaded", () => {
  renderFilters();
  renderGallery();
  if (window.applyI18n) window.applyI18n(document);
});
