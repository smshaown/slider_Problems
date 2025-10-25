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
04. Smooth Scrolling
05. Swiper Slider
------------------------------------------------------------------*/

(function ($) {
    "use strict";

    /*===========================================
      = On Load Function =
    =============================================*/
    $(window).on("load", function () {
        magicCursor();
        smoothScrolling();
    });

    /*===========================================
      = Data Attributes =
    =============================================*/
    $("[data-bg-img]").each(function () {
        $(this).css("background-image", "url(" + $(this).attr("data-bg-img") + ")");
    });

    $("[data-border-color]").each(function () {
        $(this).css("border-color", $(this).attr("data-border-color"));
    });

    $("[data-bg-color]").each(function () {
        $(this).css("background-color", $(this).attr("data-bg-color"));
    });

    $("[data-color]").each(function () {
        $(this).css("color", $(this).attr("data-color"));
    });

    $("[data-circle-bar]").each(function () {
        $(this).css("background", $(this).attr("data-circle-bar"));
    });

    $("[data-top], [data-left], [data-right], [data-bottom]").each(function () {
        const cssProps = {};
        if ($(this).attr("data-top")) cssProps.top = $(this).attr("data-top");
        if ($(this).attr("data-left")) cssProps.left = $(this).attr("data-left");
        if ($(this).attr("data-right")) cssProps.right = $(this).attr("data-right");
        if ($(this).attr("data-bottom")) cssProps.bottom = $(this).attr("data-bottom");
        $(this).css(cssProps);
    });

    $("[data-width], [data-height]").each(function () {
        const cssProps = {};
        if ($(this).attr("data-width")) cssProps.width = $(this).attr("data-width");
        if ($(this).attr("data-height")) cssProps.height = $(this).attr("data-height");
        $(this).css(cssProps);
    });

    /*===========================================
      = Option Dropdown =
    =============================================*/
    $(".option-toggle-btn").click(function (e) {
        e.preventDefault();
        $(this).siblings(".options-dropdown-list").slideToggle(300);
        $(this).parent().siblings().find(".options-dropdown-list").slideUp(300);
        $(this).toggleClass("active");
        $(this).parent().siblings().find(".option-toggle-btn").removeClass("active");
    });

    $(document).click(function (e) {
        if (!$(e.target).closest(".mt-header-top__options-lang, .mt-header-top__options-currency").length) {
            $(".options-dropdown-list").slideUp(300);
            $(".option-toggle-btn").removeClass("active");
        }
    });

    /*===========================================
      = Product Card Image Hover Change =
    =============================================*/
    $(document).ready(function () {
        $(".mt-product-card__color img").on("mouseenter", function () {
            var $this = $(this);
            var $card = $this.closest(".mt-product-card");
            var $mainImage = $card.find(".mt-img-main");

            $mainImage.attr("src", $this.attr("src"));
            $card.find(".mt-product-card__color").removeClass("is-active");
            $this.closest(".mt-product-card__color").addClass("is-active");
        });
    });

    /*===========================================
      = Product Tabs Animation =
    =============================================*/
    $(document).ready(function () {
        const $links = $(".mt-product-tabs a");
        const $contents = $(".mt-tab-content");
        const $animation = $(".mt-animation");
        let activeIndex = $links.index($(".mt-product-tabs a.active"));

        function moveAnimation(index) {
            const $current = $links.eq(index);
            const left = $current.position().left;
            const width = $current.outerWidth();
            $animation.css({
                width: width + "px",
                left: left + "px",
            });
        }

        $links.each(function (index) {
            $(this).on("click", function () {
                $contents.removeClass("active");
                $links.removeClass("active");
                $("#" + $(this).data("tab")).addClass("active");
                $(this).addClass("active");
                activeIndex = index;
                moveAnimation(index);
            });

            $(this).on("mouseenter", function () {
                moveAnimation(index);
            });

            $(this).on("mouseleave", function () {
                moveAnimation(activeIndex);
            });
        });

        moveAnimation(activeIndex);
    });

    /*===========================================
      = Video Toggle Button =
    =============================================*/
    $(".mt-video-toggle").on("click", function () {
        var $btn = $(this);
        var $video = $btn.closest(".mt-hotspot-product__image-wrapper").find("video").get(0);
        var $icon = $btn.find(".mt-video-icon");

        if ($video.paused) {
            $video.play();
            $icon.removeClass("fa-play").addClass("fa-pause");
            $btn.removeClass("paused");
        } else {
            $video.pause();
            $icon.removeClass("fa-pause").addClass("fa-play");
            $btn.addClass("paused");
        }
    });

    /*===========================================
  =         Magic Cursor         =
  =============================================*/
    function magicCursor() {
        $("body").append('<div class="magic-cursor"></div>');

        var cursor = $(".magic-cursor");

        $(window).on("mousemove", function (e) {
            cursor.css({
                transform: "translate(" + (e.clientX - 15) + "px," + (e.clientY - 15) + "px)",
                visibility: "visible",
            });
        });

        $("a, button, .theme-button, .scroll-top, .acc-btn").on("mouseenter", function () {
            cursor.addClass("cursor-grow");
        });

        $("a, button, .theme-button, .scroll-top, .acc-btn").on("mouseleave", function () {
            cursor.removeClass("cursor-grow");
        });
    }

    $(document).ready(function () {
        magicCursor();
    });




    /*===========================================
      = Scroll To Top (with Water Fill Animation) =
    =============================================*/

    $(document).ready(function () {
        const $scrollToTop = $(".scrollToTop");
        const $water = $(".water");

        $(window).on("scroll", function () {
            const scrollTop = $(window).scrollTop();
            const docHeight = $(document).height();
            const winHeight = $(window).height();
            const scrollPercent = (scrollTop / (docHeight - winHeight)) * 100;

            if (scrollTop > 200) {
                $scrollToTop.addClass("show");
            } else {
                $scrollToTop.removeClass("show");
            }

            const waterTranslateY = 100 - scrollPercent;
            $water.css("transform", "translateY(" + waterTranslateY + "%)");
        });

        $scrollToTop.on("click", function (e) {
            e.preventDefault();
            $("html, body").animate({ scrollTop: 0 }, 800, "swing");
        });
    });

    /*===========================================
      = Swiper Sliders =
    =============================================*/

    // Banner Slider
    const progressCircle = document.querySelector(".autoplay-progress svg");
    const progressContent = document.querySelector(".autoplay-progress span");

    var swiper = new Swiper(".mt-grid-banner-acitve", {
        loop: true,
        spaceBetween: 30,
        centeredSlides: false,
        autoplay: {
            delay: 2000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: ".mt-arrow-next",
            prevEl: ".mt-arrow-prev",
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
    });

    // Blog Slider
    var swiper = new Swiper(".mtblog-slider-active", {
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

    $(".mtblog-slider-acitve").mouseenter(function () {
        swiper.autoplay.stop();
    });

    $(".mtblog-slider-acitve").mouseleave(function () {
        swiper.autoplay.start();
    });

    // Brand Slider
    var swiper = new Swiper(".mt-brand-active", {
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

    $(".mt-brand-active").mouseenter(function () {
        swiper.autoplay.stop();
    });

    $(".mt-brand-active").mouseleave(function () {
        swiper.autoplay.start();
    });

})(jQuery);
