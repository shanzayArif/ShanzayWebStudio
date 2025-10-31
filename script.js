// script.js - smooth scroll + reveal animations + playful micro-interactions

// smooth scroll to contact
function scrollToContact() {
  document.querySelector('#contact').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// reveal sections on scroll
function revealOnScroll() {
  const sections = document.querySelectorAll('section');
  const trigger = window.innerHeight * 0.85;
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < trigger) {
      sec.style.opacity = '1';
      sec.style.transform = 'translateY(0)';
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', () => {
  // small startup animation delay
  setTimeout(() => { revealOnScroll(); }, 180);
});

// tiny button wobble on hover (adds fun)
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mouseenter', () => btn.style.transform = 'translateY(-3px) scale(1.02)');
  btn.addEventListener('mouseleave', () => btn.style.transform = '');
});


