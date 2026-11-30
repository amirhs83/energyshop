(() => {
  // sticky behavior test
  const header = document.querySelector('.header-two');
  const before = { y: +header.getBoundingClientRect().y.toFixed(1), h: +header.getBoundingClientRect().height.toFixed(1), cls: String(header.className) };
  const results = { before, scrollTests: [] };
  const positions = [400, 900, 1500, 2500];
  let i = 0;
  const doScroll = () => {
    if (i >= positions.length) {
      window.scrollTo(0, 0);
      return JSON.stringify(results);
    }
    window.scrollTo(0, positions[i]);
    setTimeout(() => {
      const cs = getComputedStyle(header);
      const floating = document.querySelector('.support-floating-button');
      results.scrollTests.push({
        scrollTo: positions[i],
        afterY: +header.getBoundingClientRect().y.toFixed(1),
        h: +header.getBoundingClientRect().height.toFixed(1),
        position: cs.position, top: cs.top, zIndex: cs.zIndex, cls: String(header.className),
        floatingBtnVisible: floating ? +floating.getBoundingClientRect().y.toFixed(1) : null,
      });
      i++;
      doScroll();
    }, 700);
  };
  doScroll();
})()
