const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const header = document.querySelector('.site-header');
const backToTop = document.querySelector('.back-to-top');
const faqItems = document.querySelectorAll('.faq-item');
const form = document.querySelector('.contact-form');
const counters = document.querySelectorAll('.counter');
const sliderTrack = document.querySelector('.slide-track');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');
let currentSlide = 0;
let sliderInterval;

// Mobile navigation toggle and close behavior.
if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.site-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 20);
  backToTop?.classList.toggle('show', window.scrollY > 500);
});

// Animate counters when they enter the viewport.
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      const value = entry.target.dataset.value;
      if (value) {
        let count = 0;
        const target = Number(value);
        const duration = 1400;
        const stepTime = Math.max(20, Math.floor(duration / target));
        const timer = setInterval(() => {
          count += 1;
          entry.target.textContent = `${count}${entry.target.dataset.suffix || ''}`;
          if (count >= target) {
            clearInterval(timer);
            entry.target.textContent = `${target}${entry.target.dataset.suffix || ''}`;
          }
        }, stepTime);
      }
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

counters.forEach((counter) => observer.observe(counter));

// Testimonial slider logic.
function showSlide(index) {
  if (!sliderTrack) return;
  currentSlide = (index + slides.length) % slides.length;
  sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function startSlider() {
  if (!sliderTrack || slides.length < 2) return;
  clearInterval(sliderInterval);
  sliderInterval = setInterval(() => showSlide(currentSlide + 1), 5000);
}

prevBtn?.addEventListener('click', () => {
  showSlide(currentSlide - 1);
  startSlider();
});

nextBtn?.addEventListener('click', () => {
  showSlide(currentSlide + 1);
  startSlider();
});

startSlider();

// FAQ accordion behavior.
faqItems.forEach((item) => {
  const button = item.querySelector('.faq-question');
  button?.addEventListener('click', () => {
    const isOpen = item.classList.contains('active');
    faqItems.forEach((entry) => entry.classList.remove('active'));
    if (!isOpen) item.classList.add('active');
  });
});

// Contact form validation.
if (form) {
  const nameField = form.querySelector('input[name="name"]');
  const phoneField = form.querySelector('input[name="phone"]');
  const emailField = form.querySelector('input[name="email"]');
  const messageField = form.querySelector('textarea[name="message"]');
  const errorBox = form.querySelector('.form-error');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const errors = [];

    if (!nameField?.value.trim()) errors.push('Informe seu nome.');
    if (!phoneField?.value.trim()) errors.push('Informe seu telefone.');
    if (!emailField?.value.trim() || !emailField.value.includes('@')) errors.push('Informe um e-mail válido.');
    if (!messageField?.value.trim()) errors.push('Escreva sua mensagem.');

    if (errors.length) {
      errorBox.textContent = errors.join(' ');
      return;
    }

    errorBox.textContent = 'Mensagem enviada com sucesso!';
    form.reset();
  });
}

backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();
