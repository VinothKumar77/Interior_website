(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    // Initiate the wowjs
    new WOW().init();

    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').addClass('shadow-sm').css('top', '0px');
        } else {
            $('.sticky-top').removeClass('shadow-sm').css('top', '-100px');
        }
    });
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });

    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });

    // Header carousel
    $(".header-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        items: 1,
        dots: true,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ]
    });

    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        center: true,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            }
        }
    });

    // Portfolio isotope and filter
    var portfolioIsotope = $('.portfolio-container').isotope({
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
    });
    $('#portfolio-flters li').on('click', function () {
        $("#portfolio-flters li").removeClass('active');
        $(this).addClass('active');

        portfolioIsotope.isotope({filter: $(this).data('filter')});
    });

    // EmailJS Integration
(function () {
    // Initialize EmailJS with your public key
    emailjs.init("FH7wUVRPQHQaNpZOi"); // Replace with your actual EmailJS public key
})();

// Email sending logic
function sendEmail() {
    // Collect the form data
    const params = {
        name: document.querySelector('input[name="name"]').value,
        email: document.querySelector('input[name="email"]').value,
        mobile: document.querySelector('input[name="mobile"]').value,
        service: document.querySelector('select[name="service"]').value,
        note: document.querySelector('textarea[name="note"]').value,
    };

    // Send the email using the service ID and template ID
    emailjs.send("service_9yqivnt", "template_t7d14zt", params)
        .then((response) => {
            console.log("Email sent successfully:", response.status, response.text);
            alert("Your quote request has been submitted successfully!");
        })
        .catch((error) => {
            console.error("Failed to send email:", error);
            alert("There was an error sending your quote request. Please try again.");
        });
}


    // Attach sendEmail to the Submit button
    document.addEventListener("DOMContentLoaded", function () {
        const submitButton = document.querySelector("#quoteForm button");
        if (submitButton) {
            submitButton.addEventListener("click", function (event) {
                event.preventDefault(); // Prevent default form submission
                sendEmail();
            });
        }
    });

})(jQuery);
