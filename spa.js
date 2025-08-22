// Функция для загрузки страницы по имени (например, 'profile')
function loadPage(pageName) {
  fetch(`/pages/${pageName}.html`) // подгружаем файл из папки pages
    .then(res => {
      if (!res.ok) throw new Error('Страница не найдена');
      return res.text();
    })
    .then(html => {
      document.getElementById("main").innerHTML = html;
      window.scrollTo(0, 0); // скролл вверх
    })
    .catch(err => {
      document.getElementById("main").innerHTML = "<p>Ошибка загрузки страницы.</p>";
    });
}

// Клик по ссылкам с data-link
document.addEventListener('click', function(e) {
  if (e.target.matches('[data-link]')) {
    e.preventDefault(); // запрещаем обычный переход
    const page = e.target.getAttribute('data-link');
    loadPage(page); // загружаем
    history.pushState(null, '', `#${page}`); // меняем URL
  }
});

// При загрузке страницы — проверяем, есть ли #hash
window.addEventListener('DOMContentLoaded', () => {
  const hash = location.hash.replace('#', '') || 'home'; // по умолчанию главная
  loadPage(hash);
});
