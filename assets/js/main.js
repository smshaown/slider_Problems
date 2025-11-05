/*-----------------------------------------------------------------

Template Name: Mohasagor - IT Solutions HTML5 Template
Author: Mohasagor
Author URI: 
Version: 1.0.0
Description: Mohasagor - IT Solutions HTML5 Template

-------------------------------------------------------------------
JS TABLE OF CONTENTS
-------------------------------------------------------------------
01. Preloader
02. Scroll to Top
03. magnificPopup
04. Product Card Hover Cange Imags
05. Product Tabs Hover Animations Colors
06. All Swiper Slider 
------------------------------------------------------------------*/

(function ($) {
    "use strict";

    /*===========================================
        = On Load Function =
      =============================================*/
    // $(window).on("load", function () {
    //     commonJs();
    //     magicCursor();
    // });

    $(document).ready(function () {
        allSlider();
    });



    function allSlider() {
    

        // Blog Slider
        if ($(".mtblog-slider-active")) {
            var blogSwiper = new Swiper(".mtblog-slider-active", {
                slidesPerView: 5,
                spaceBetween: 20,
                loop: true,
                paginationClickable: true,
                autoplay: {
                    delay: 2000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: ".mt-blog-pagination",
                    clickable: true,
                },
                navigation: {
                    nextEl: ".mt-blog-next",
                    prevEl: ".mt-blog-prev",
                },
                breakpoints: {
                    320: { slidesPerView: 1, spaceBetween: 10 },
                    768: { slidesPerView: 2 },
                    992: { slidesPerView: 2 },
                    1028: { slidesPerView: 2 },
                    1200: { slidesPerView: 3 },
                    1400: { slidesPerView: 4 },
                },
            });
            // Mouse hover events
            $(".mtblog-slider-active").mouseenter(function () {
                blogSwiper.autoplay.stop();
            });

            $(".mtblog-slider-active").mouseleave(function () {
                blogSwiper.autoplay.start();
            });
        }

        // Brand Slider 
        if ($(".mt-brand-active").length) {
            var brandSwiper = new Swiper(".mt-brand-active", {
                slidesPerView: 5,
                spaceBetween: 16,
                loop: true,
                autoplay: {
                    delay: 2000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: ".mt-barnd-pagination",
                    clickable: true,
                },
                breakpoints: {
                    320: { slidesPerView: 2, spaceBetween: 10 },
                    768: { slidesPerView: 3 },
                    992: { slidesPerView: 4 },
                    1028: { slidesPerView: 4 },
                    1200: { slidesPerView: 6 },
                    1400: { slidesPerView: 7 },
                },
            });

            // Mouse hover events
            $(".mt-brand-active").mouseenter(function () {
                brandSwiper.autoplay.stop();
            });

            $(".mt-brand-active").mouseleave(function () {
                brandSwiper.autoplay.start();
            });
        }

    }
})(jQuery);
