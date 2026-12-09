
document.addEventListener("DOMContentLoaded", () => {

    const section = document.getElementById("services");
    const canvas = document.getElementById("services-dust");

    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    // Reveal section when it enters the viewport
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    section.classList.add("go");
                    observer.unobserve(section);
                }
            });
        }, { threshold: 0.15 });

        observer.observe(section);

    } else {
        section.classList.add("go");
    }

    // Card interaction
    if (finePointer && !reducedMotion) {

        section.querySelectorAll(".services-card").forEach(card => {

            card.addEventListener("pointermove", event => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                card.style.setProperty("--mx", `${x}px`);
                card.style.setProperty("--my", `${y}px`);

                const rotateX = ((y / rect.height) - 0.5) * -6;
                const rotateY = ((x / rect.width) - 0.5) * 6;

                card.style.transform =
                    `perspective(800px)
           rotateX(${rotateX}deg)
           rotateY(${rotateY}deg)
           translateY(-6px)`;
            });

            card.addEventListener("pointerleave", () => {
                card.style.transform = "";
            });

        });
    }

    // Floating golden dust
    const particles = [];
    const particleCount = 56;

    let width = 0;
    let height = 0;
    let animationId = null;

    function resizeCanvas() {

        const rect = section.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = rect.width;
        height = rect.height;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    for (let i = 0; i < particleCount; i++) {

        particles.push({
            x: Math.random(),
            y: Math.random(),
            r: Math.random() * 2.4 + 0.8,
            speed: Math.random() * 0.00015 + 0.00005,
            phase: Math.random() * Math.PI * 2
        });

    }

    function drawDust(time) {

        ctx.clearRect(0, 0, width, height);

        particles.forEach(particle => {

            particle.y -= particle.speed * 16;

            if (particle.y < -0.02) {
                particle.y = 1.02;
                particle.x = Math.random();
            }

            const alpha =
                0.4 + 0.5 * Math.abs(
                    Math.sin(time * 0.0012 + particle.phase)
                );

            const x =
                particle.x * width +
                Math.sin(time * 0.0004 + particle.phase) * 14;

            const y = particle.y * height;

            ctx.beginPath();
            ctx.arc(x, y, particle.r, 0, Math.PI * 2);

            ctx.fillStyle = `rgba(230, 202, 153, ${alpha})`; 
            ctx.fill();

        });

    }

    function animate(time) {

        if (document.hidden) {
            animationId = null;
            return;
        }

        drawDust(time);
        animationId = requestAnimationFrame(animate);
    }

    function startDust() {
        if (!reducedMotion && !animationId && !document.hidden) {
            animationId = requestAnimationFrame(animate);
        }
    }

    function stopDust() {
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
    }

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {
            stopDust();
        } else {
            startDust();
        }

    });

    startDust();

});
