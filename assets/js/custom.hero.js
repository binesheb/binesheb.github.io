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

    document.querySelectorAll('.navbar a[href="#my-foundations"], .navbar a[href="#testimonials"]').forEach(function(link) {
        link.parentNode.removeChild(link);
    });
})();
