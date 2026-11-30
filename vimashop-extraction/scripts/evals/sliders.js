(() => {
  const out = [];
  document.querySelectorAll('.swiper-container, .swiper').forEach((sw, i) => {
    const slides = sw.querySelectorAll('.swiper-slide');
    const params = sw.swiper ? sw.swiper.params : null;
    const r = sw.getBoundingClientRect();
    let gap = null;
    if (slides.length > 1) {
      gap = +(slides[1].getBoundingClientRect().x - (slides[0].getBoundingClientRect().x + slides[0].getBoundingClientRect().width)).toFixed(1);
      if (params && params.spaceBetween) gap = params.spaceBetween;
    }
    out.push({
      index: i,
      cls: String(sw.className).slice(0, 90),
      rect: { w: +r.width.toFixed(1), h: +r.height.toFixed(1) },
      slideCount: slides.length,
      slideWidth: slides[0] ? +slides[0].getBoundingClientRect().width.toFixed(1) : null,
      slideGap: gap,
      hasPagination: !!sw.querySelector('.swiper-pagination'),
      paginationCls: sw.querySelector('.swiper-pagination') ? String(sw.querySelector('.swiper-pagination').className).slice(0, 60) : null,
      hasNavNext: !!sw.querySelector('.swiper-button-next'),
      hasNavPrev: !!sw.querySelector('.swiper-button-prev'),
      hasScrollbar: !!sw.querySelector('.swiper-scrollbar'),
      libraryParams: params ? {
        slidesPerView: params.slidesPerView, spaceBetween: params.spaceBetween, loop: params.loop,
        autoplay: params.autoplay ? { delay: params.autoplay.delay, disableOnInteraction: params.autoplay.disableOnInteraction } : null,
        speed: params.speed, direction: params.direction, effect: params.effect,
        breakpoints: params.breakpoints || null, freeMode: !!params.freeMode,
        rtl: params.rtl, grabCursor: !!params.grabCursor,
      } : null,
    });
  });
  return JSON.stringify(out);
})()
