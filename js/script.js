document.addEventListener('DOMContentLoaded', () => {

  const year = new Date().getFullYear();
  document.querySelectorAll('[id^="year"]').forEach(el => el.textContent = year);

  document.querySelectorAll('.nav-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const navList = document.getElementById('nav-list');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      navList?.classList.toggle('nav-open', !expanded);
    });
  });

 
  document.querySelectorAll('.has-dropdown > a').forEach(link => {
    link.addEventListener('click', e => {
      if(window.innerWidth <= 760) {  
        e.preventDefault();           
        link.parentElement.classList.toggle('open'); 
      }
    });
  });

  const form = document.getElementById('contactForm');
  if (form) {
    const formMsg = document.getElementById('formMsg');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const { name, contact, message } = form;
      if (![name, contact, message].every(input => input.value.trim())) {
        showMessage(formMsg, 'Please complete all fields.', 'crimson');
        return;
      }
      showMessage(formMsg, 'Thanks — your message has been sent. We will contact you soon.', 'green');
      form.reset();
      setTimeout(() => formMsg.textContent = '', 6000);
    });
  }

  function showMessage(element, text, color) {
    element.textContent = text;
    element.style.color = color;
  }

  
  document.querySelectorAll('nav a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.hash);
      if(target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});

function requestQuoteCard(button) {
  const card = button.closest('.product-card');
  const name = card?.dataset.name || 'product';
  const phoneIntl = '2347037177566';
  const message = `Hello IYKVEL, I'm interested in the ${name}. Please send price, Royal Castle Wall Tile 40x40. Can you give me more details?`;
  window.open(`https://wa.me/${phoneIntl}?text=${encodeURIComponent(message)}`, '_blank');
}
