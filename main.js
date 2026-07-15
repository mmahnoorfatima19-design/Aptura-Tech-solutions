// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  toggle.setAttribute('aria-expanded', isOpen);
});

// Close nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
  });
});

// Subscribe form feedback
document.querySelector('.subscribe-form').addEventListener('submit', e => {
  e.preventDefault();
  const input = e.target.querySelector('input');
  if (input.value) {
    input.value = '';
    input.placeholder = 'You\'re in. Welcome to the community.';
    setTimeout(() => { input.placeholder = 'your@email.com'; }, 3000);
  }
});
