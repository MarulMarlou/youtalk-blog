document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.header__burger');
  const nav = document.querySelector('.header__nav');
  
  burger.addEventListener('click', () => {
    const isExpanded = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', !isExpanded);
    nav.style.display = isExpanded ? 'none' : 'block';
    
    // Анимация бургера
    burger.classList.toggle('burger--active');
  });
  
  // Закрытие меню при клике вне области
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !burger.contains(e.target)) {
      burger.setAttribute('aria-expanded', 'false');
      nav.style.display = 'none';
      burger.classList.remove('burger--active');
    }
  });
});