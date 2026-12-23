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
            var $active = $(this).find(".active");

            $this.width( $this.find(".active").outerWidth() );
            $this.height( $this.find(".active").outerHeight() );

            setTimeout(function(){
                $("#ts-hero .ts-bubble-border").addClass("in");
                setInterval(function(){
                    $this.find(".active").addClass("out");
                    setTimeout(function(){
                        var $next = $active.next().length ? $active.next() : $this.find(".ts-title-rotate span:first");
                        $active.removeClass("active out");
                        $this.width($next.outerWidth());
                        $this.height($next.outerHeight());
                        $active = $next;
                        $active.addClass("active");

                    }, 1100);
                }, 3000);
            }, 500);

        });
    });



    $(".ts-title-rotate span").each(function(){
        //alert( $(this).width() );
    });

	$('.navbar-nav .nav-link').on('click', function(){
		$('.navbar-collapse').collapse('hide');
	});

    $(".progress").each(function(){
        var $this = $(this);
        $this.find(".ts-progress-value").text( $this.attr("data-progress-width") );
        $this.isInViewport(function(status) {
            if (status === "entered") {
                $this.find(".progress-bar").width( $this.attr("data-progress-width") );
                $this.find(".ts-progress-value").css("left", $this.attr("data-progress-width"));
            }
        });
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
            $('html, body').animate({
                scrollTop: target.offset().top
            }, 1000, function() {
                var $target = $(target);
                $target.focus();
                if ($target.is(":focus")) {
                    return false;
                } else {
                    $target.attr('tabindex','-1');
                    $target.focus();
                }
            });
        }
    }
});
