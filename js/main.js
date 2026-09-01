(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 100);
    };
    spinner();
    
    // Initiate WOW.js animation
    if (typeof WOW !== 'undefined') {
        new WOW().init();
    }

    // Sticky Navbar shadow on scroll
    $(window).scroll(function () {
        if ($(this).scrollTop() > 50) {
            $('.navbar.sticky-top').addClass('shadow');
        } else {
            $('.navbar.sticky-top').removeClass('shadow');
        }
    });
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('fast');
        } else {
            $('.back-to-top').fadeOut('fast');
        }
    });
    
    $('.back-to-top').click(function (e) {
        e.preventDefault();
        $('html, body').animate({scrollTop: 0}, 800, 'easeInOutExpo');
        return false;
    });

    // Facts counter
    if ($('[data-toggle="counter-up"]').length > 0 && typeof $.fn.counterUp !== 'undefined') {
        $('[data-toggle="counter-up"]').counterUp({
            delay: 10,
            time: 1500
        });
    }

    // Smooth scrolling for navigation links
    $('.navbar-nav a[href^="#"], .hero-section a[href^="#"], .footer a[href^="#"]').on('click', function (e) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            e.preventDefault();
            var navHeight = $('.navbar').outerHeight() || 70;
            $('html, body').stop().animate({
                scrollTop: target.offset().top - navHeight + 10
            }, 600);
            
            // Close mobile menu if open
            if ($('#navbarCollapse').hasClass('show')) {
                $('.navbar-toggler').click();
            }
        }
    });

})(jQuery);
