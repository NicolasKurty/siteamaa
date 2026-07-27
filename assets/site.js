// ===== Sticky header shadow =====
const header = document.querySelector('.site-header');
if (header) {
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
}

// ===== Mobile menu =====
const burger = document.querySelector('.burger');
const mobile = document.querySelector('.mobile-menu');
if (burger && mobile) burger.addEventListener('click', () => mobile.classList.toggle('open'));

// ===== Hero carousel =====
(function () {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const slides = [...hero.querySelectorAll('.slide')];
  const dots = [...hero.querySelectorAll('.hero-dots button')];
  const bar = hero.querySelector('.hero-progress');
  let i = 0, timer = null, raf = null, start = 0;
  const DUR = 6000;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('active', k === i));
    dots.forEach((d, k) => d.classList.toggle('active', k === i));
    restart();
  }
  function tickBar(ts) {
    if (!start) start = ts;
    const p = Math.min((ts - start) / DUR, 1);
    if (bar) bar.style.width = (p * 100) + '%';
    if (p < 1) raf = requestAnimationFrame(tickBar);
  }
  function restart() {
    clearTimeout(timer); cancelAnimationFrame(raf); start = 0;
    if (bar) bar.style.width = '0%';
    if (prefersReduced) return;
    timer = setTimeout(() => show(i + 1), DUR);
    raf = requestAnimationFrame(tickBar);
  }
  hero.querySelector('.next')?.addEventListener('click', () => show(i + 1));
  hero.querySelector('.prev')?.addEventListener('click', () => show(i - 1));
  dots.forEach((d, k) => d.addEventListener('click', () => show(k)));
  hero.addEventListener('mouseenter', () => { clearTimeout(timer); cancelAnimationFrame(raf); });
  hero.addEventListener('mouseleave', restart);
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') show(i + 1);
    if (e.key === 'ArrowLeft') show(i - 1);
  });
  // swipe
  let sx = 0;
  hero.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
  hero.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1);
  }, { passive: true });
  show(0);
})();

// ===== Áreas: carrossel compacto (mobile scroll) =====
(function () {
  const track = document.querySelector('.area-track');
  if (!track) return;
  const prev = document.querySelector('.carousel-nav .cprev');
  const next = document.querySelector('.carousel-nav .cnext');
  const step = () => Math.min(track.clientWidth * 0.8, 640);
  prev?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
})();

// ===== Áreas de atuação tabs =====
(function () {
  const tabs = document.querySelectorAll('.tabs button');
  const panes = document.querySelectorAll('.area-pane');
  if (!tabs.length) return;
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.remove('active'));
    panes.forEach(p => p.classList.remove('active'));
    t.classList.add('active');
    document.getElementById(t.dataset.target)?.classList.add('active');
  }));
})();
