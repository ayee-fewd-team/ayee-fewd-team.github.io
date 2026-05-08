$(document).ready(function () {
    //Open Modal
    $('.about-block').click(function(){
        var targetModal = $(this).data('target');
        $(targetModal).show();
    });
    //Close Modal
    $('.close-btn').click(function() {
        $(this).closest('.modal').hide();
    });
    //Close on Overlay
    $('.modal').click(function(e) {
        // If the target of the click is the modal itself, not a child element
        if (e.target === this) {
            $(this).hide();
        }
    });

    //Accordion
    $('.accordion-header').click(function() {
        if ($(this).next('.accordion-content').is(':visible')) {
            $(this).next('.accordion-content').slideUp();
        } else {
            $('.accordion-content').slideUp();
            $(this).next('.accordion-content').slideDown();
        }
    });

    //Back to Top Button
    $(window).scroll(function() {
        if ($(this).scrollTop() >  200) {
            $('#backToTopBtn').fadeIn();
        } else {
            $('#backToTopBtn').fadeOut();
        }
    });

    // $('#backToTopBtn').click(function() {
    //     $('html, body').animate({ scrollTop: 0 });
    // })
});