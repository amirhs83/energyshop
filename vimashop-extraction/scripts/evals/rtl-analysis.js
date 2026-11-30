(() => {
  const r2 = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return { x: +r.x.toFixed(1), w: +r.width.toFixed(1) }; };
  // text alignment behaviors
  const probes = {};
  const title = document.querySelector('.product-title, .card-title');
  const price = document.querySelector('.product-price-now, [class*="price"]');
  probes.htmlDir = document.documentElement.dir || getComputedStyle(document.documentElement).direction;
  probes.bodyDir = getComputedStyle(document.body).direction;
  probes.htmlLang = document.documentElement.lang;
  // direction inheritance check on key components
  probes.headerDir = getComputedStyle(document.querySelector('.page-header') || document.body).direction;
  const sampleCard = document.querySelector('.related-product-container .card');
  probes.cardDir = sampleCard ? getComputedStyle(sampleCard).direction : null;
  probes.cardTextAlign = sampleCard ? getComputedStyle(sampleCard).textAlign : null;
  probes.titleAlign = title ? getComputedStyle(title).textAlign : null;
  probes.titleDir = title ? getComputedStyle(title).direction : null;
  probes.priceAlign = price ? getComputedStyle(price).textAlign : null;
  probes.priceDir = price ? getComputedStyle(price).direction : null;
  probes.priceUnicodeBidi = price ? getComputedStyle(price).unicodeBidi : null;
  probes.priceText = price ? (price.textContent || '').trim().slice(0, 50) : null;
  // logical properties usage sample
  const anyEl = document.querySelector('.amazing-product--card');
  probes.cardPaddingLogical = anyEl ? getComputedStyle(anyEl).padding : null;
  // arrow icon directions (carousel buttons)
  const nextBtn = document.querySelector('.swiper-button-next i, .swiper-button-next');
  const prevBtn = document.querySelector('.swiper-button-prev i, .swiper-button-prev');
  probes.nextBtnIcon = nextBtn ? (nextBtn.className && String(nextBtn.className).slice(0, 50)) : null;
  probes.prevBtnIcon = prevBtn ? (prevBtn.className && String(prevBtn.className).slice(0, 50)) : null;
  // swiper RTL param
  const sw = document.querySelector('.swiper-main-slider');
  probes.mainSliderRtl = sw && sw.swiper ? sw.swiper.params.rtl : null;
  probes.mainSliderDir = sw ? getComputedStyle(sw).direction : null;
  // numeric rendering
  const priceEl = Array.from(document.querySelectorAll('[class*="price"]')).find(p => /\d/.test(p.textContent || ''));
  if (priceEl) {
    const txt = (priceEl.textContent || '').trim().slice(0, 80);
    probes.samplePriceText = txt;
    probes.hasPersianDigits = /[۰-۹]/.test(txt);
    probes.hasLatinDigits = /[0-9]/.test(txt);
    probes.thousandSep = txt.includes(',') ? 'comma' : (txt.includes('،') ? 'persian-comma' : 'other');
  }
  // mixed content sample
  const brandName = Array.from(document.querySelectorAll('.swiper-brands-slider img')).slice(0, 3).map(b => b.alt);
  probes.brandAlts = brandName;
  // section order left/right positions (RTL sanity)
  probes.firstCardX = r2(document.querySelector('.related-product-container .card'));
  probes.headerContainerX = r2(document.querySelector('.page-header .container'));
  return JSON.stringify(probes);
})()
