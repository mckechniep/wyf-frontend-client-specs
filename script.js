// Mobile menu toggle
const menuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');

menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('active');
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuBtn.classList.remove('active');
    mobileMenu.classList.remove('open');
  });
});

// Scroll-triggered fade-in for sections
const fadeElements = document.querySelectorAll(
  '.mission-heading, .mission-body, .mission-bold, .mission-closing, .fasts-heading, .fasts-sub, .cta-heading, .cta-sub, .cta-form'
);

fadeElements.forEach(el => el.classList.add('fade-in'));

const cards = document.querySelectorAll('.fast-card');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

fadeElements.forEach(el => observer.observe(el));

cards.forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.1}s`;
  observer.observe(card);
});

// Sign-up form
function handleSignup(e) {
  e.preventDefault();
  const input = e.target.querySelector('.cta-input');
  const success = document.getElementById('ctaSuccess');
  if (input.value) {
    success.classList.add('visible');
    input.value = '';
    setTimeout(() => success.classList.remove('visible'), 4000);
  }
}
