const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  mainNav.classList.toggle('is-open', !isOpen);
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    mainNav.classList.remove('is-open');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const customerForm = document.querySelector('#customer-form');

customerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(customerForm);
  const subject = `Coffee World message from ${formData.get('name')}`;
  const body = [
    `Customer name: ${formData.get('name')}`,
    `Phone number: ${formData.get('phone')}`,
    '',
    'Message:',
    formData.get('message'),
  ].join('\n');
  const emailLink = `mailto:fathimaanam2006@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = emailLink;
});
