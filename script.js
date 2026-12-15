/* ==========================================================================
   1. Navigation (Menü auf Tablet und Smartphone)
   ========================================================================== */

const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

function closeMenu() {
  siteNav?.classList.remove('is-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  siteNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && siteNav.classList.contains('is-open')) {
      closeMenu();
      menuToggle.focus();
    }
  });
}

/* ==========================================================================
   2. Projekt-Slider
   ========================================================================== */

const slides = [...document.querySelectorAll('.project-slide')];
const dots = [...document.querySelectorAll('.dot')];
let currentSlide = 0;

function showSlide(index) {
  if (slides.length === 0) return;

  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, i) => {
    slide.classList.toggle('is-active', i === currentSlide);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle('is-active', i === currentSlide);
    dot.setAttribute('aria-current', i === currentSlide ? 'true' : 'false');
  });
}

document.querySelector('.prev')?.addEventListener('click', () => showSlide(currentSlide - 1));
document.querySelector('.next')?.addEventListener('click', () => showSlide(currentSlide + 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));

showSlide(0);

/* ==========================================================================
   3. Kontaktformular (Platzhalter, sendet noch nichts)
   ========================================================================== */

document.querySelector('.contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = event.currentTarget.querySelector('.form-status');
  if (status) {
    status.textContent = 'Danke – deine Nachricht ist vorbereitet. Verbinde das Formular noch mit deinem Maildienst.';
  }
});