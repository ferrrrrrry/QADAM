
// Reel video play
function playReel(btn) {
  const video = btn.closest('.reel-video-wrap').querySelector('.reel-video');
  video.play();
  btn.classList.add('hidden');
}

// Catalog expand
const catalogHiddenCards = document.querySelectorAll('#catalogGrid .catalog-hidden');
function expandCatalog() {
  const btn = document.getElementById('catalogExpandBtn');
  const isOpen = btn.dataset.open === '1';
  if (!isOpen) {
    catalogHiddenCards.forEach(el => el.classList.remove('catalog-hidden'));
    btn.innerHTML = 'Свернуть каталог <span>↑</span>';
    btn.dataset.open = '1';
  } else {
    catalogHiddenCards.forEach(el => el.classList.add('catalog-hidden'));
    btn.innerHTML = 'Раскрыть каталог <span>↓</span>';
    btn.dataset.open = '0';
  }
}

// Burger menu
function toggleMenu() {
  const burger = document.getElementById('burger');
  const menu = document.getElementById('mobileMenu');
  burger.classList.toggle('open');
  menu.classList.toggle('open');
  document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
}

// FAQ toggle
function toggleFaq(el) {
  const item = el.parentElement;
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// Catalog filter
function filterCards(btn, cat) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.product-card').forEach(card => {
    if (cat === 'all' || card.dataset.cat === cat) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

// Calculator
function calcCost() {
  const area = parseFloat(document.getElementById('calcArea').value);
  const thick = parseInt(document.getElementById('calcThick').value);
  if (!area || area <= 0) { document.getElementById('calcResult').innerHTML = 'Введите площадь'; return; }
  const rates = { 40: 3800, 60: 4900, 80: 6500 };
  const perSqm = rates[thick] || 4900;
  const total = Math.round(area * perSqm);
  const formatted = total.toLocaleString('ru-RU');
  document.getElementById('calcResult').innerHTML = `от <span>${formatted} ₸</span>`;
}