$(function (params) {
   $(document).scroll(function (params) {
      const $nav = $("#main-nav-bar");
      $nav.toggleClass("scrolled", $(this).scrollTop() > $nav.heiht());
   });
});

/*
setInterval(() => {
   carouselItems++;
   const items = document.querySelector('.carousel-item .active');
   
   items.classList.remove('carousel-item');

   if (carouselItems > carousle-item.length) {
      carousel-inner[0].classList.add('carousel-item');
      carouselItems = 1;
   } else {
      items.nextElementSibling.classList.add('carousel-item');
   }
}, 1000);
*/