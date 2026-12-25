(function () {
  /* Videos: nothing downloads until it is near the screen, and it pauses when it leaves.
     The poster stays if autoplay is blocked or the visitor prefers reduced motion. */
  var videos = [].slice.call(document.querySelectorAll('video'));
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function play(v) {
    v.muted = true; /* iOS needs the property, not only the attribute */
    var p = v.play();
    if (p) p.catch(function () {});
  }
  if (videos.length && !still && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        e.target.inView = e.isIntersecting;
        if (e.isIntersecting) play(e.target); else e.target.pause();
      });
    }, { rootMargin: '100px 0px' });
    videos.forEach(function (v) { io.observe(v); });
    /* Low Power Mode blocks autoplay until the first touch */
    addEventListener('pointerdown', function () {
      videos.forEach(function (v) { if (v.inView && v.paused) play(v); });
    }, { once: true, passive: true });
  }

  /* Copy email */
  var copy = document.querySelector('[data-copy]');
  if (copy && navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener('click', function () {
      navigator.clipboard.writeText(copy.dataset.copy).then(function () {
        copy.textContent = 'Email copied';
        setTimeout(function () { copy.textContent = 'Copy email'; }, 2000);
      });
    });
  }

  /* Work index: the page takes the colour of the project under the pointer */
  document.querySelectorAll('.index a').forEach(function (a) {
    function on() { document.body.style.setProperty('--tint', a.dataset.tint); }
    function off() { document.body.style.removeProperty('--tint'); }
    if (!matchMedia('(hover: hover)').matches) return;
    a.addEventListener('mouseenter', on); a.addEventListener('focus', on);
    a.addEventListener('mouseleave', off); a.addEventListener('blur', off);
  });
})();
