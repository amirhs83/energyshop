(() => {
  const products = [];
  const seen = new Set();
  document.querySelectorAll('.amazing-product--card, .smart-product--card, .related-product-container .card, .single-product-slider .card, .column-product-container .card, .sm-product-list-type-1, .story-product, .swiper-related-product-slider .card, .product-card').forEach(el => {
    const titleEl = el.querySelector('.product-title, .card-title, h3, h2, [class*="title"]');
    const title = (titleEl?.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 150);
    const link = el.querySelector('a[href*="product"], a[href*="/p"], a');
    const href = link ? link.getAttribute('href') : null;
    if (!title || seen.has(title)) return;
    seen.add(title);
    const img = el.querySelector('img');
    const priceEls = Array.from(el.querySelectorAll('[class*="price"]')).map(p => ({ cls: String(p.className).slice(0, 60), text: (p.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60) }));
    const discountEl = el.querySelector('[class*="discount"], [class*="off"]');
    const avail = el.querySelector('[class*="unavailable"], [class*="stock"]');
    products.push({
      title, url: href,
      image: img ? (img.currentSrc || img.src) : null,
      imageNatural: img ? { w: img.naturalWidth, h: img.naturalHeight } : null,
      prices: priceEls,
      discountText: discountEl ? (discountEl.textContent || '').trim().slice(0, 30) : null,
      availabilityText: avail ? (avail.textContent || '').trim().slice(0, 60) : null,
      cardClass: String(el.className).slice(0, 80),
    });
  });

  const categories = [];
  const catSeen = new Set();
  document.querySelectorAll('.swiper-categories-slider .swiper-slide, .categories-slider img, [class*="category-item"]').forEach(el => {
    const img = el.querySelector('img') || (el.tagName === 'IMG' ? el : null);
    const text = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60);
    const key = text + (img ? (img.currentSrc || img.src) : '');
    if (catSeen.has(key)) return;
    catSeen.add(key);
    const linkEl = el.closest('a') || el.querySelector('a');
    categories.push({ text, src: img ? (img.currentSrc || img.src) : null, href: linkEl ? linkEl.getAttribute('href') : null, cls: String(el.className).slice(0, 60) });
  });

  const banners = Array.from(document.querySelectorAll('.banner-middle-2th img, .banner-middle-1th img, .top-banner-section img')).map(img => ({
    src: img.currentSrc || img.src,
    natural: { w: img.naturalWidth, h: img.naturalHeight },
    rendered: { w: Math.round(img.getBoundingClientRect().width), h: Math.round(img.getBoundingClientRect().height) },
    alt: img.alt || null,
    parentHref: img.closest('a') ? img.closest('a').getAttribute('href') : null,
  })).filter(b => b.src);

  const brands = Array.from(document.querySelectorAll('.swiper-brands-slider img')).slice(0, 40).map(img => ({
    src: img.currentSrc || img.src,
    alt: img.alt || null,
    natural: { w: img.naturalWidth, h: img.naturalHeight },
    rendered: { w: Math.round(img.getBoundingClientRect().width), h: Math.round(img.getBoundingClientRect().height) },
    href: img.closest('a') ? img.closest('a').getAttribute('href') : null,
  })).filter(b => b.src);

  const stories = Array.from(document.querySelectorAll('.swiper-stories-slider .swiper-slide')).slice(0, 30).map(el => {
    const img = el.querySelector('img');
    return { text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60), src: img ? (img.currentSrc || img.src) : null, href: el.closest('a') ? el.closest('a').getAttribute('href') : null };
  }).filter(s => s.text || s.src);

  const blogs = Array.from(document.querySelectorAll('.blog-article-image-box-container [class*="article"], .blog-article-image-box-container .swiper-slide')).slice(0, 16).map(el => ({
    text: (el.querySelector('h3, h2, [class*="title"]')?.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 140),
    img: el.querySelector('img') ? (el.querySelector('img').currentSrc || el.querySelector('img').src) : null,
    href: el.querySelector('a') ? el.querySelector('a').getAttribute('href') : null,
  })).filter(b => b.text || b.img);

  const nav = Array.from(document.querySelectorAll('.page-header .navbar a, .page-header nav a, .page-header ul.menu a')).slice(0, 40).map(a => ({
    text: (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 50),
    href: a.getAttribute('href'),
  })).filter(n => n.text);

  const footerLinks = Array.from(document.querySelectorAll('footer a')).slice(0, 60).map(a => ({
    text: (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60),
    href: a.getAttribute('href'),
  })).filter(f => f.text);

  return JSON.stringify({ products, categories, banners, brands, stories, blogs, nav, footerLinks });
})()
