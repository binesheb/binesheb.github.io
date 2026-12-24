////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// jQuery
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

$(document).ready(function($) {
    "use strict";

    $(".ts-bubble-border").each(function () {
        var $this = $(this);
        $this.prepend("<i></i><i></i><i></i><i></i><i></i>");
    });

    $("#ts-content .ts-bubble-border, #ts-footer .ts-bubble-border").each(function () {
        var $this = $(this);
        $this.isInViewport(function(status) {
            if (status === "entered") {
                $this.addClass("in");
            }
            else if (status === "leaved") {
                $this.removeClass("in");
            }
        });
    });

    $("body").imagesLoaded( function() {
        $("body").addClass("loading-done");
        $("#ts-hero .ts-bubble-border").each(function(){
            var $this = $(this);
            var $titles = $this.find(".ts-title-rotate span");
            var $active = $titles.first();
            var motion = typeof window.matchMedia === "function"
                ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
            var entranceTimer, rotationTimer, transitionTimer;

            function measureActiveTitle() {
                if (motion && motion.matches) return;
                var available = $this.parent().width();
                if (!available || !$active.length) return;
                $this[0].style.setProperty("--hero-title-max-width", available + "px");
                $this.width(Math.min(available, Math.ceil($active.outerWidth())));
                $this.height(Math.ceil($active.outerHeight()));
            }

            function syncMotion() {
                clearTimeout(entranceTimer);
                clearInterval(rotationTimer);
                clearTimeout(transitionTimer);
                $titles.removeClass("active out");
                $active = $titles.first().addClass("active");
                $this.removeClass("in hero-rotation-ready");

                if (motion && motion.matches) {
                    $this.css({ width: "", height: "" }).addClass("in");
                    return;
                }

                measureActiveTitle();

                entranceTimer = setTimeout(function(){
                    $this.addClass("hero-rotation-ready in");
                    measureActiveTitle();
                    rotationTimer = setInterval(function(){
                        $active.addClass("out");
                        transitionTimer = setTimeout(function(){
                            var $next = $active.next().length ? $active.next() : $titles.first();
                            $active.removeClass("active out");
                            $active = $next.addClass("active");
                            measureActiveTitle();
                        }, 1100);
                    }, 3000);
                }, 500);
            }

            syncMotion();
            window.addEventListener("resize", measureActiveTitle);
            if (motion) {
                if (typeof motion.addEventListener === "function") {
                    motion.addEventListener("change", syncMotion);
                } else if (typeof motion.addListener === "function") {
                    motion.addListener(syncMotion);
                }
            }
        });
    });



    $(".ts-title-rotate span").each(function(){
        //alert( $(this).width() );
    });

    // Bootstrap 5 collapse API: close the expanded mobile menu after navigation.
    $('.navbar-nav a.ts-scroll').on('click', function(){
        var menu = document.getElementById('navbarNavAltMarkup');
        if (!menu || !window.bootstrap || !window.bootstrap.Collapse) return;
        var collapse = window.bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });
        if (menu.classList.contains('show')) {
            collapse.hide();
        } else if (menu.classList.contains('collapsing') &&
                   document.querySelector('[aria-controls="navbarNavAltMarkup"][aria-expanded="true"]')) {
            // Bootstrap ignores hide() during its opening transition.
            menu.addEventListener('shown.bs.collapse', function () {
                collapse.hide();
            }, { once: true });
        }
    });

// On SCROLL actions

    $(window).on("scroll", function(){
        if ( $(window).scrollTop() >= $(window).height() ) {
            $(".navbar").addClass("in");
        }
        else {
            $(".navbar").removeClass("in");
        }
    });

});

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Functions
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Set Hero height

function heroHeight(){
    $(".ts-full-screen").height( $(window).height() );
}

// Keep anchor targets clear of the fixed navigation and its projecting logo.
function updateAnchorOffset() {
    var nav = document.querySelector(".navbar.fixed-top");
    if (!nav) return 0;

    var navBox = nav.getBoundingClientRect();
    var bottom = navBox.bottom;
    var toggle = nav.querySelector(".navbar-toggler");
    var brand = nav.querySelector(".navbar-brand");

    // On mobile, use the collapsed row height even during the menu's closing animation.
    if (toggle && window.getComputedStyle(toggle).display !== "none") {
        var toggleStyle = window.getComputedStyle(toggle);
        var navStyle = window.getComputedStyle(nav);
        bottom = navBox.top + toggle.getBoundingClientRect().height +
            (parseFloat(toggleStyle.marginTop) || 0) +
            (parseFloat(toggleStyle.marginBottom) || 0) +
            (parseFloat(navStyle.paddingTop) || 0) +
            (parseFloat(navStyle.paddingBottom) || 0);
        if (brand) bottom += brand.getBoundingClientRect().height / 2;
    } else if (brand) {
        bottom = Math.max(bottom, brand.getBoundingClientRect().bottom);
    }

    var offset = Math.max(0, Math.ceil(bottom) + 12);
    document.documentElement.style.setProperty("--section-scroll-offset", offset + "px");
    return offset;
}

updateAnchorOffset();
window.addEventListener("resize", updateAnchorOffset);
if (typeof window.ResizeObserver === "function") {
    var nav = document.querySelector(".navbar.fixed-top");
    if (nav) new window.ResizeObserver(updateAnchorOffset).observe(nav);
}

// Smooth Scroll

$(".ts-scroll").on("click", function(event) {
    if (
        location.pathname.replace(/^\//, '') === this.pathname.replace(/^\//, '')
        &&
        location.hostname === this.hostname
    ) {
        var target = $(this.hash);
        target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
        if (target.length) {
            event.preventDefault();
            function focusTarget() {
                var element = target[0];
                element.focus({ preventScroll: true });
                if (document.activeElement !== element) {
                    target.attr('tabindex', '-1');
                    element.focus({ preventScroll: true });
                }
            }

            var destination = Math.max(0, target.offset().top - updateAnchorOffset());

            var reduceMotion = typeof window.matchMedia === "function" &&
                window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            var $scroll = $('html, body');
            if (reduceMotion) {
                $scroll.stop(true, false).scrollTop(destination);
                focusTarget();
            } else {
                $scroll.animate({ scrollTop: destination }, 1000, focusTarget);
            }
        }
    }
});

// CR-077: progressive portfolio filtering; all cards remain visible without JavaScript.
(function () {
    var controls = document.getElementById('project-filters');
    var grid = document.getElementById('project-grid');
    var status = document.getElementById('project-filter-status');
    if (!controls || !grid || !status) return;
    var buttons = Array.from(controls.querySelectorAll('[data-project-filter]'));
    var cards = Array.from(grid.querySelectorAll('[data-project-category]'));
    if (!buttons.length || !cards.length) return;
    function applyFilter(category) {
        var count = 0;
        cards.forEach(function (card) {
            var visible = category === 'all' || card.dataset.projectCategory === category;
            card.classList.toggle('d-none', !visible);
            if (visible) count++;
        });
        buttons.forEach(function (button) {
            var active = button.dataset.projectFilter === category;
            button.setAttribute('aria-pressed', String(active));
            button.classList.toggle('btn-dark', active);
            button.classList.toggle('btn-outline-dark', !active);
        });
        status.textContent = 'Showing ' + count + ' of ' + cards.length + ' projects';
    }
    buttons.forEach(function (button) {
        button.addEventListener('click', function () { applyFilter(button.dataset.projectFilter); });
    });
    applyFilter('all');
    controls.classList.remove('d-none');
})();
