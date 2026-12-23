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

                $this.width($active.outerWidth());
                $this.height($active.outerHeight());

                entranceTimer = setTimeout(function(){
                    $this.addClass("hero-rotation-ready in");
                    rotationTimer = setInterval(function(){
                        $active.addClass("out");
                        transitionTimer = setTimeout(function(){
                            var $next = $active.next().length ? $active.next() : $titles.first();
                            $active.removeClass("active out");
                            $this.width($next.outerWidth());
                            $this.height($next.outerHeight());
                            $active = $next.addClass("active");
                        }, 1100);
                    }, 3000);
                }, 500);
            }

            syncMotion();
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

	$('.navbar-nav .nav-link').on('click', function(){
		$('.navbar-collapse').collapse('hide');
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
                var $target = $(target);
                $target.focus();
                if (!$target.is(":focus")) {
                    $target.attr('tabindex','-1');
                    $target.focus();
                }
            }

            var reduceMotion = typeof window.matchMedia === "function" &&
                window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            var $scroll = $('html, body');
            if (reduceMotion) {
                $scroll.stop(true, false).scrollTop(target.offset().top);
                focusTarget();
            } else {
                $scroll.animate({ scrollTop: target.offset().top }, 1000, focusTarget);
            }
        }
    }
});
