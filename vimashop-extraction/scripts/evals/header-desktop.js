(() => {
  const det = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
    return { cls: String(el.className).slice(0, 120), rect: { x: +r.x.toFixed(1), y: +(r.y + window.scrollY).toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }, cs: { display: cs.display, position: cs.position, backgroundColor: cs.backgroundColor, boxShadow: cs.boxShadow, padding: cs.padding, borderRadius: cs.borderRadius, height: cs.height, top: cs.top, zIndex: cs.zIndex, color: cs.color, fontSize: cs.fontSize } };
  };
  const header = document.querySelector('.header-two');
  const pageHeader = document.querySelector('.page-header');
  const topBanner = document.querySelector('.top-banner-section');
  const logo = pageHeader ? pageHeader.querySelector('img') : null;
  const search = pageHeader ? (pageHeader.querySelector('input[type="text"], input[type="search"], .search-input, input') || null) : null;
  const navLinks = pageHeader ? Array.from(pageHeader.querySelectorAll('nav a, ul a')).slice(0, 30).map(a => ({ text: (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40), href: a.getAttribute('href'), cls: String(a.className).slice(0, 60), fontSize: getComputedStyle(a).fontSize, fontWeight: getComputedStyle(a).fontWeight })) : [];
  const icons = pageHeader ? Array.from(pageHeader.querySelectorAll('a[href*="cart"], a[href*="login"], a[href*="profile"], a[href*="compare"], a[href*="favorite"], a[href*="auth"]')).slice(0, 12).map(a => ({ cls: String(a.className).slice(0, 60), href: a.getAttribute('href'), text: (a.textContent || '').trim().slice(0, 30), rect: (() => { const r = a.getBoundingClientRect(); return { w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; })() })) : [];
  const cartBadge = pageHeader ? pageHeader.querySelector('[class*="badge"], [class*="count"], [class*="cart-count"]') : null;
  const allImgs = pageHeader ? Array.from(pageHeader.querySelectorAll('img')).map(img => ({ src: img.currentSrc || img.src, alt: img.alt, w: +img.getBoundingClientRect().width.toFixed(1), h: +img.getBoundingClientRect().height.toFixed(1) })) : [];
  const allIconsEls = pageHeader ? Array.from(pageHeader.querySelectorAll('i[class*="ri-"], svg')).slice(0, 24).map(el => ({ tag: el.tagName.toLowerCase(), cls: el.tagName === 'I' ? String(el.className) : (el.getAttribute('class') || ''), text: (el.textContent || '').trim().slice(0, 24) })) : [];
  return JSON.stringify({
    headerRoot: det(header),
    topBanner: topBanner ? { ...det(topBanner), text: (topBanner.textContent || '').trim().slice(0, 150), links: Array.from(topBanner.querySelectorAll('a')).map(a => ({ href: a.getAttribute('href'), text: (a.textContent || '').trim().slice(0, 80) })), images: Array.from(topBanner.querySelectorAll('img')).map(i => ({ src: i.currentSrc || i.src, w: +i.getBoundingClientRect().width.toFixed(1), h: +i.getBoundingClientRect().height.toFixed(1) })) } : null,
    pageHeader: det(pageHeader),
    logo: logo ? { src: logo.currentSrc || logo.src, natural: { w: logo.naturalWidth, h: logo.naturalHeight }, rendered: { w: +logo.getBoundingClientRect().width.toFixed(1), h: +logo.getBoundingClientRect().height.toFixed(1) } } : null,
    search: search ? { cls: String(search.className).slice(0, 100), placeholder: search.getAttribute('placeholder'), rect: (() => { const r = search.getBoundingClientRect(); return { w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; })(), fontSize: getComputedStyle(search).fontSize, borderRadius: getComputedStyle(search).borderRadius, backgroundColor: getComputedStyle(search).backgroundColor, border: getComputedStyle(search).border, color: getComputedStyle(search).color } : null,
    navLinks, icons, headerImages: allImgs, headerIcons: allIconsEls,
    cartBadge: cartBadge ? { text: (cartBadge.textContent || '').trim().slice(0, 20), cls: String(cartBadge.className).slice(0, 60), bg: getComputedStyle(cartBadge).backgroundColor, color: getComputedStyle(cartBadge).color } : null,
  });
})()
