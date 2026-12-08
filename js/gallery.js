
/* =========================================
   DWIIRA - GALLERY PROJECT REGISTRY
========================================= */

const PROJECTS = [
    {
        id: "LR-001",
        category: "living",
        name: "Living Room 001",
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

    // Add new projects below.
];


/* =========================================
   CATEGORY LABELS
========================================= */

const CATEGORIES = {
    living: "Living room",
    bedroom: "Bedroom",
    kitchen: "Kitchen",
    bathroom: "Bathroom",
    studio: "Studio"
};


/* =========================================
   GENERATE GALLERY CARDS
========================================= */

function renderGallery() {
    const grid = document.querySelector("#gallery-grid");

    if (!grid) return;

    const cards = PROJECTS.flatMap(project => {
        return Object.entries(project.styles).map(([style, image]) => {

            const originalPath =
                `${project.folder}/${project.original}`;

            const stagedPath =
                `${project.folder}/${image}`;

            const title =
                `${style.charAt(0).toUpperCase() + style.slice(1)} ${CATEGORIES[project.category]}`;

            return `
                <article class="card" data-t="${project.category}">

                    <div class="cmp"
                        data-original="${originalPath}"
                        data-staged="${stagedPath}"
                        data-room="${project.id}"
                        data-style="${style}">
                    </div>

                    <h3>${title}</h3>

                    <div class="meta">
                        <span class="tag o">
                            ${CATEGORIES[project.category]}
                        </span>

                        <span class="tag l">
                            ${style.charAt(0).toUpperCase() + style.slice(1)}
                        </span>
                    </div>

                </article>
            `;
        });
    });

    grid.innerHTML = cards.join("");

    initializeSliders();
}


/* =========================================
   GALLERY FILTERS
========================================= */

function initializeFilters() {
    document.querySelectorAll(".filters button").forEach(button => {

        button.addEventListener("click", () => {

            const category = button.dataset.f;

            document.querySelectorAll(".filters button").forEach(b => {
                b.setAttribute("aria-pressed", b === button);
            });

            document.querySelectorAll(".card").forEach(card => {
                card.classList.toggle(
                    "hide",
                    category !== "all" &&
                    card.dataset.t !== category
                );
            });

        });

    });
}


/* =========================================
   INITIALIZE GALLERY
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    renderGallery();
    initializeFilters();
});
