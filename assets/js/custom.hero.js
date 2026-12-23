(function(){
    "use strict";
    var hero = document.getElementsByClassName("ts-full-screen");
    if (hero.length) hero[0].style.height = window.innerHeight + "px";

    var social = document.querySelectorAll(".ts-social-icons a");
    var urls = ["https://github.com/binesheb", "https://www.instagram.com/binesheb/"];
    social.forEach(function(link, index) {
        if (index < urls.length) {
            link.href = urls[index];
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        } else {
            link.style.display = "none";
        }
    });

    var contactLink = document.querySelector('#about-me a[href="#contact"]');
    if (contactLink) contactLink.href = "#form-contact";
})();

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
