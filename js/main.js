// Menú móvil
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));

// Horario: minutos de apertura/cierre por día de la semana (0 = domingo)
const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const schedule = {
  0: [['8:30', '15:00']],
  1: [['6:00', '15:00'], ['16:30', '19:00']],
  2: [['6:00', '15:00'], ['16:30', '19:00']],
  3: [['6:00', '15:00'], ['16:30', '19:00']],
  4: [['6:00', '19:00']],
  5: [['6:00', '19:00']],
  6: []
};

const now = new Date();
const day = now.getDay();
const minutes = now.getHours() * 60 + now.getMinutes();
const isOpen = schedule[day].some(([a, b]) => minutes >= toMin(a) && minutes < toMin(b));

const badge = document.getElementById('openBadge');
badge.textContent = isOpen ? '🟢 Abierto ahora' : '🔴 Cerrado ahora';
badge.classList.add(isOpen ? 'on' : 'off');
document.querySelector(`#hours tr[data-day="${day}"]`)?.classList.add('today');

document.getElementById('year').textContent = now.getFullYear();

// Animación de aparición al hacer scroll
const targets = document.querySelectorAll('.card, .deal, .ph, .rating, .hours, .map');
targets.forEach(el => el.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  targets.forEach(el => io.observe(el));
} else {
  targets.forEach(el => el.classList.add('in'));
}

// Galería: ver fotos ampliadas
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const photos = [...document.querySelectorAll('.gallery img')];
let current = 0;
function showPhoto(i) {
  current = (i + photos.length) % photos.length;
  lbImg.src = photos[current].src;
  lbImg.alt = photos[current].alt;
}
function openLb(i) { showPhoto(i); lb.hidden = false; document.body.style.overflow = 'hidden'; }
function closeLb() { lb.hidden = true; document.body.style.overflow = ''; }
photos.forEach((img, i) => {
  img.tabIndex = 0;
  img.addEventListener('click', () => openLb(i));
  img.addEventListener('keydown', e => { if (e.key === 'Enter') openLb(i); });
});
lb.querySelector('.lb-close').addEventListener('click', closeLb);
lb.querySelector('.lb-prev').addEventListener('click', e => { e.stopPropagation(); showPhoto(current - 1); });
lb.querySelector('.lb-next').addEventListener('click', e => { e.stopPropagation(); showPhoto(current + 1); });
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') showPhoto(current - 1);
  if (e.key === 'ArrowRight') showPhoto(current + 1);
});
