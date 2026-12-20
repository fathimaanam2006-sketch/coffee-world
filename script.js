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
  const formStatus = document.querySelector('#form-status');
  const submitButton = customerForm.querySelector('.form-submit');
  const formData = new FormData(customerForm);

  formStatus.textContent = 'Sending your message…';
  submitButton.disabled = true;

  fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData })
    .then(async (response) => {
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send your message right now.');
      }
      customerForm.reset();
      formStatus.textContent = 'Thank you! Your message has been sent to Coffee World.';
    })
    .catch((error) => {
      formStatus.textContent = `${error.message} Please try again or email fathimaanam2006@gmail.com.`;
    })
    .finally(() => {
      submitButton.disabled = false;
    });
});
