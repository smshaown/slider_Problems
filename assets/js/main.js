(function ($) {
    "use strict"; 

    // data bg img 
    $("[data-bg-img]").each(function () {
        $(this).css("background-image", "url(" + $(this).attr("data-bg-img") + ")")
    })

    // data border color
    $("[data-border-color]").each(function () {
        $(this).css("border-color", $(this).attr("data-border-color"))
    })

    // data bg color
    $("[data-bg-color]").each(function () {
        $(this).css("background-color", $(this).attr("data-bg-color"))
    })

    // data bg color
    $("[data-color]").each(function () {
        $(this).css("color", $(this).attr("data-color"))
    })

    // data circle bar
    $("[data-circle-bar]").each(function () {
        $(this).css("background", $(this).attr("data-circle-bar"))
    })


    // $('.popup-image').magnificPopup({
    //     type: 'image'
       
    // });

    // $('.popup-video').magnificPopup({
    //     type: 'iframe'      
    // });


    // Option Dropdown functionality
    $('.option-toggle-btn').click(function(e){
        e.preventDefault();

        // dropdown toggle
        $(this).siblings('.options-dropdown-list').slideToggle(300);
        
        // dropdown close
        $(this).parent().siblings().find('.options-dropdown-list').slideUp(300);

        // arrow rotate
        $(this).toggleClass('active');
        $(this).parent().siblings().find('.option-toggle-btn').removeClass('active');
    });

    $(document).click(function(e) {
        if (!$(e.target).closest('.mit-header-top__options-lang, .mit-header-top__options-currency').length) {
            $('.options-dropdown-list').slideUp(300);
            $('.option-toggle-btn').removeClass('active');
        }
    });




})(jQuery);