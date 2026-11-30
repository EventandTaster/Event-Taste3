// ============================================
//  Event-Taste — script.js
//  Слайдер, мобильное меню, плавные эффекты
// ============================================

// ---------- 1. Слайдер на первом экране ----------

const slides = document.querySelectorAll('.hero-slide');
const dotsBox = document.getElementById('heroDots');
let current = 0;
let timer; // сюда положим автопереключение

// Создаём точки-переключатели под слайдером
slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', 'Слайд ' + (i + 1));
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => {
    show(i);
    restartTimer(); // после ручного клика сбрасываем отсчёт
  });
  dotsBox.appendChild(dot);
});

function show(i) {
  slides[current].classList.remove('active');
  dotsBox.children[current].classList.remove('active');

  current = i;

  slides[current].classList.add('active');
  dotsBox.children[current].classList.add('active');
}

// Автопрокрутка: каждые 5 секунд — следующий слайд
function startTimer() {
  timer = setInterval(() => show((current + 1) % slides.length), 5000);
}
function restartTimer() {
  clearInterval(timer);
  startTimer();
}
startTimer();

// ---------- 2. Мобильное меню (бургер) ----------

const burger = document.getElementById('burger');
const sidebar = document.getElementById('sidebar');

burger.addEventListener('click', () => sidebar.classList.toggle('open'));

// После клика по любой ссылке — панель закрывается
// (чтобы на телефоне меню не висело открытым)
sidebar.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => sidebar.classList.remove('open'))
);

// ---------- 3. Закрытие панели кликом мимо неё ----------

document.addEventListener('click', (e) => {
  const clickedInsideSidebar = sidebar.contains(e.target);
  const clickedBurger = burger.contains(e.target);
  if (!clickedInsideSidebar && !clickedBurger && sidebar.classList.contains('open')) {
    sidebar.classList.remove('open');
  }
});

// ---------- 4. Плавное появление секций при прокрутке ----------

// Находим все секции и наблюдаем за ними
const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 }); // сработает, когда секция видна на 15%

sections.forEach(section => observer.observe(section));