// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Mobile nav toggle =====
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

navToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== Active nav link on scroll =====
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const setActiveLink = () => {
  let currentId = '';
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom >= 120) {
      currentId = section.id;
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
};
window.addEventListener('scroll', setActiveLink, { passive: true });
setActiveLink();

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

// ===== Contact form validation =====
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

const fields = {
  name: { input: document.getElementById('name'), error: document.getElementById('nameError') },
  email: { input: document.getElementById('email'), error: document.getElementById('emailError') },
  message: { input: document.getElementById('message'), error: document.getElementById('messageError') },
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(key) {
  const { input, error } = fields[key];
  const value = input.value.trim();
  let message = '';

  if (!value) {
    message = 'This field is required.';
  } else if (key === 'email' && !emailPattern.test(value)) {
    message = 'Enter a valid email address.';
  } else if (key === 'message' && value.length < 10) {
    message = 'Message should be at least 10 characters.';
  }

  error.textContent = message;
  input.closest('.field').classList.toggle('invalid', Boolean(message));
  return !message;
}

Object.keys(fields).forEach(key => {
  fields[key].input.addEventListener('blur', () => validateField(key));
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const results = Object.keys(fields).map(validateField);
  const isValid = results.every(Boolean);

  if (!isValid) {
    formStatus.textContent = 'Please fix the errors above.';
    formStatus.style.color = '#c0432c';
    return;
  }

  // No backend wired up yet — replace this with a real submission
  // (e.g. fetch() to your API, Formspree, EmailJS, etc.)
  formStatus.textContent = 'Message ready to send — connect a backend or service to deliver i';
  formStatus.style.color = '';
  form.reset();
});
