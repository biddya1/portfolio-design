// 1. Footer year
document.getElementById('y').textContent = new Date().getFullYear();

// 2. Mobile menu
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
document.addEventListener('click', e => {
  if (!e.target.closest('.site-header')) setMenu(false);
});

// 3. Header shadow and reading-progress bar
const header = document.querySelector('.site-header');
const progress = document.getElementById('progress');
function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 10);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = max > 0 ? (window.scrollY / max) * 100 + '%' : '0';
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// 4. Highlight the menu link of the section being read
const links = [...navLinks.querySelectorAll('a[href^="#"]')];
const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => io.observe(s));
}

// 5. Certificate viewer (without JavaScript the links still open the image)
const box = document.getElementById('lightbox');
const boxImg = box.querySelector('img');
function closeBox() { box.classList.remove('open'); boxImg.src = ''; }
document.querySelectorAll('.certs a, a.cert-link').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    boxImg.src = a.getAttribute('href');
    boxImg.alt = 'Certificate, full size';
    box.classList.add('open');
  });
});
box.addEventListener('click', e => { if (e.target !== boxImg) closeBox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBox(); });
