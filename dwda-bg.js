// Background logo DWDA DEV: lapisan dekoratif di belakang konten
// dengan parallax ringan saat scroll. Tidak mengganggu klik.
(function () {
  var bg = document.createElement('div');
  bg.className = 'dwda-bg';
  bg.setAttribute('aria-hidden', 'true');
  var img = document.createElement('img');
  img.src = 'DWDA-DEV-logo-pro.webp';
  img.alt = '';
  img.decoding = 'async';
  bg.appendChild(img);
  document.body.prepend(bg);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ticking = false;
  function parallax() {
    ticking = false;
    var shift = Math.min(window.scrollY * 0.06, 60);
    bg.style.transform = 'translateY(' + shift + 'px)';
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(parallax); }
  }, { passive: true });
  parallax();
})();
