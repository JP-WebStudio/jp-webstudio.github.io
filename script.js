
if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
    const elementy = document.querySelectorAll(
        ".karta, .projekt, #o-mnie"
    );

    const obserwator = new IntersectionObserver(
        (wpisy) => {
            wpisy.forEach((wpis) => {
                if (wpis.isIntersecting) {
                    wpis.target.classList.add("widoczny");
                    obserwator.unobserve(wpis.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    elementy.forEach((element) => {
        element.classList.add("animacja");
        obserwator.observe(element);
    });
}
// ANIMACJE PODCZAS PRZEWIJANIA

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    document.querySelectorAll(
    "section h2, .faq-lista details, .projekt, .karta, .pakiet"
    ).forEach((element) => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
}