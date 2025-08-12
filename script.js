document.getElementById('year').textContent = new Date().getFullYear();

const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
if (toggle && nav){
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

// Basic client-side validation feedback
for (const form of document.querySelectorAll('form')){
  form.addEventListener('submit', (e) => {
    if (!form.checkValidity()){
      e.preventDefault();
      alert('Please fill in the required fields.');
    }
  });
}
