// <!-- start header icon search -->

// Open search bar
document.querySelector('.tp-search-toggle').addEventListener('click', function() {
    document.querySelector('.tpsearchbar').classList.add('tp-searchbar-opened');
    document.querySelector('.search-body-overlay').classList.add('opened');
});

// Close search bar
document.querySelector('.tpsearchbar-close').addEventListener('click', function() {
    document.querySelector('.tpsearchbar').classList.remove('tp-searchbar-opened');
    document.querySelector('.search-body-overlay').classList.remove('opened');
});

// Close search bar when clicking outside
document.querySelector('.search-body-overlay').addEventListener('click', function() {
    document.querySelector('.tpsearchbar').classList.remove('tp-searchbar-opened');
    this.classList.remove('opened');
});


//------------------------------------------------------------------------------------------------------------------



// <!-- start header icon cart -->

// Open cart
$(".tp-cart-toggle").on("click", function () {
    $(".tp-cart-info-area").addClass("tp-sidebar-opened");
    $(".cartbody-overlay").addClass("opened");
});

// Close cart
$(".tpcart-close").on("click", function () {
    $(".tp-cart-info-area").removeClass("tp-sidebar-opened");
    $(".cartbody-overlay").removeClass("opened");
});
// Close cart when clicking outside
$(".cartbody-overlay").on("click", function () {
    $(".tp-cart-info-area").removeClass("tp-sidebar-opened");
    $(".cartbody-overlay").removeClass("opened");
});


//------------------------------------------------------------------------------------------------------------------


// <!-- start Mobile Navbar -->

// Open Navbar
$(".tp-menu-toggle").on("click", function () {
    $(".tpsideinfo").addClass("tp-sidebar-opened"); // إظهار القائمة
    $(".body-overlay").addClass("opened"); // تفعيل الـ Overlay
});

// Close Navbar
$(".tpsideinfo-close").on("click", function () {
    $(".tpsideinfo").removeClass("tp-sidebar-opened"); // إخفاء القائمة
    $(".body-overlay").removeClass("opened"); // إخفاء الـ Overlay
});

// Close Navbar when clicking outside
$(".body-overlay").on("click", function () {
    $(".tpsideinfo").removeClass("tp-sidebar-opened");
    $(".body-overlay").removeClass("opened");
});


//------------------------------------------------------------------------------------------------------------------


// <!-- start - to top - -->

$(document).ready(function () {
    // إظهار وإخفاء زر العودة للأعلى عند التمرير
    $(window).on("scroll", function () {
        if ($(this).scrollTop() > 300) { // إظهار الزر عند النزول لأسفل الصفحة أكثر من 300 بكسل
            $(".scroll-top").fadeIn();
        } else {
            $(".scroll-top").fadeOut();
        }
    });

    // عند الضغط على زر العودة للأعلى
    $(".scroll-top").on("click", function () {
        $("html, body").animate({ scrollTop: 0 }, 800); 
    });
});


//------------------------------------------------------------------------------------------------------------------
