// Enhance the visible expertise grid with a one-time entrance on intersection.
(function () {
    "use strict";
    if (typeof window.IntersectionObserver !== "function" ||
        typeof window.matchMedia !== "function" ||
        !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;

    var cards = document.querySelectorAll("#my-expertise .ts-item");
    var observer = new window.IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting || entry.intersectionRatio < .15) return;
            var index = Array.prototype.indexOf.call(cards, entry.target);
            entry.target.style.setProperty("--expertise-enter-delay", (index * 100) + "ms");
            entry.target.classList.add("expertise-enter");
            observer.unobserve(entry.target);
        });
    }, { threshold: .15 });

    cards.forEach(function (card) { observer.observe(card); });
})();

// Motion & Depth 06: pointer offset independent of scroll-linked transform.
(function () {
    "use strict";
    var hero = document.getElementById("ts-hero");
    if (!hero || !window.matchMedia || !window.CSS || !CSS.supports("translate", "1px 1px")) return;
    var image = hero.querySelector(".ts-background-image");
    if (!image) return;
    var media = window.matchMedia("(min-width: 992px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    var frame = 0, x = 0, y = 0;
    function reset() {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        image.style.removeProperty("translate");
        image.style.removeProperty("scale");
    }
    hero.addEventListener("pointermove", function (event) {
        if (!media.matches || event.pointerType !== "mouse") return;
        var rect = hero.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        x = Math.max(-8, Math.min(8, (event.clientX - rect.left - rect.width / 2) / rect.width * 16));
        y = Math.max(-5, Math.min(5, (event.clientY - rect.top - rect.height / 2) / rect.height * 10));
        if (!frame) frame = window.requestAnimationFrame(function () {
            frame = 0;
            if (!media.matches) return reset();
            image.style.scale = "1.025";
            image.style.translate = x.toFixed(2) + "px " + y.toFixed(2) + "px";
        });
    }, { passive: true });
    hero.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    if (media.addEventListener) media.addEventListener("change", reset);
    else if (media.addListener) media.addListener(reset);
})();
