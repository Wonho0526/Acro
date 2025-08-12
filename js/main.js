// gnb
$(".depth2").hide()

$(".gnb li").hover(function () {
    $(this).find(".depth2").stop().fadeToggle()
});

// mgnb
$(".btn_ham").click(function () {
    $(".dim").fadeIn();
    $(".mgnb_wrap").animate({ "right": "0" }, 500);
});
$(".mgnb_close").click(function () {
    $(".dim").fadeOut();
    $(".mgnb_wrap").animate({ "right": "-100%" }, 500);
});


//search
$(".btn_search").click(function () {
    $(".search").fadeIn();
});
$(".search_close").click(function () {
    $(".search").fadeOut();
});


const visual_list = new Swiper(".visual_list", {
    effect: "fade",
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    pagination: {
        el: ".swiper-pagination",
        type: "fraction",
    },
});


//info
const info_list = new Swiper(".info_list", {
    slidesPerView: 1,
    breakpoints: {
        700: {
            slidesPerView: 2,
        },
        1200: {
            slidesPerView: 3,
        },
    },
    centeredSlides: true,
    navigation: {
        nextEl: ".info-next",
        prevEl: ".info-prev",
    },
    loop: true,

});


//about
const about_txt_list = new Swiper(".about_txt_list", {
    effect: "fade",
    fadeEffect: { // 배경이 투명할 경우 세부 옵션 추가
        crossFade: true
    },
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    }
});

const about_img_list = new Swiper(".about_img_list", {
    pagination: {
        el: ".swiper-pagination",
        type: "bullets",
    },
});

// 슬라이드 연결
about_txt_list.controller.control = about_img_list
about_img_list.controller.control = about_txt_list

//gallery
$(".gallery ul li").click(function () {
    $(this).addClass("active").siblings().removeClass("active");
});


