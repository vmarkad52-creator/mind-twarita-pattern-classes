const nav = document.getElementById('nav');
const menuToggle = document.getElementById('menuToggle');
const langToggle = document.getElementById('langToggle');
let currentLang = 'en';

menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';
  document.querySelectorAll('[data-en][data-mr]').forEach(el => {
    el.textContent = el.dataset[lang];
  });
  langToggle.textContent = lang === 'en' ? 'मराठी' : 'English';
}
langToggle.addEventListener('click', () => setLanguage(currentLang === 'en' ? 'mr' : 'en'));

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('enquiryForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('visitorName').value.trim();
  const course = document.getElementById('visitorCourse').value;
  const message = document.getElementById('visitorMessage').value.trim();
  const text = `Hello Mind Twarita Pattern Classes,%0AName: ${encodeURIComponent(name)}%0ACourse: ${encodeURIComponent(course)}%0AEnquiry: ${encodeURIComponent(message || 'Please share course and admission details.')}`;
  window.open(`https://wa.me/919960813818?text=${text}`, '_blank', 'noopener');
});
