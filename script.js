// Проверка статуса входа
document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const authButtons = document.getElementById("auth-buttons");
  const userInfo = document.getElementById("user-info");
  const userName = document.getElementById("user-name");
  const logoutButton = document.getElementById("logout-button");

  if (user) {
    if (authButtons) authButtons.style.display = "none";
    if (userInfo) userInfo.style.display = "flex";
    if (userName) userName.textContent = user.nickname || "Пользователь";
  }

  if (logoutButton) {
    logoutButton.addEventListener("click", () => {
      localStorage.removeItem("loggedInUser");
      location.reload();
    });
  }
});



if (typeof window.createParallaxEffect !== 'function') {
  window.createParallaxEffect = function(){ /* noop: чтобы не падало */ };
}

/* А вызовы делай безопасно: */
const hero = document.querySelector('.hero');
if (hero) createParallaxEffect(hero, 10);


// Функция для создания частиц фона
function createParticles() {
  const particlesContainer = document.querySelector('.animated-bg');
  const numberOfParticles = 20;
  
  for (let i = 0; i < numberOfParticles; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Случайные размеры и позиции
    const size = Math.random() * 10 + 5;
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    const delay = Math.random() * 5;
    const duration = Math.random() * 10 + 10;
    
    // Применяем стили
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${posX}%`;
    particle.style.top = `${posY}%`;
    particle.style.opacity = Math.random() * 0.5 + 0.1;
    particle.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;
    
    particlesContainer.appendChild(particle);
  }
}

// Функция для создания эффекта свечения, следующего за курсором
function createGlowEffect() {
  const wrapper = document.getElementById('wrapper');
  const glow = document.createElement('div');
  glow.classList.add('cursor-glow');
  glow.style.position = 'fixed';
  glow.style.width = '150px';
  glow.style.height = '150px';
  glow.style.borderRadius = '50%';
  glow.style.background = 'radial-gradient(circle, rgba(176, 148, 255, 0.15) 0%, rgba(15, 15, 26, 0) 70%)';
  glow.style.pointerEvents = 'none';
  glow.style.transform = 'translate(-50%, -50%)';
  glow.style.zIndex = '-1';
  
  document.body.appendChild(glow);
  
  document.addEventListener('mousemove', (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  });
}

// Функция для анимации кнопок
function animateButtons() {
  const buttons = document.querySelectorAll('.buttons.style3 li a');
  
  buttons.forEach(button => {
    button.addEventListener('mouseenter', () => {
      button.style.transform = 'scale(1.05)';
    });
    
    button.addEventListener('mouseleave', () => {
      button.style.transform = 'scale(1)';
    });
  });
}

// Функция для создания эффекта параллакса
//function createParallaxEffect() {
  //document.addEventListener('mousemove', (e) => {
    //const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
    //const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
    
    //const main = document.getElementById('main');
    //main.style.transform = `translate(${moveX}px, ${moveY}px)`;
  //});
//}



// Инициализация всех эффектов при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
  // Создаем контейнер для анимированного фона
  const animatedBg = document.createElement('div');
  animatedBg.classList.add('animated-bg');
  document.body.appendChild(animatedBg);
  
  // Создаем эффекты свечения
  const glow1 = document.createElement('div');
  glow1.classList.add('glow');
  document.body.appendChild(glow1);
  
  const glow2 = document.createElement('div');
  glow2.classList.add('glow');
  document.body.appendChild(glow2);
  
  // Инициализируем все эффекты
  createParticles();
  createGlowEffect();
  animateButtons();
});

window.addEventListener('DOMContentLoaded', () => {
  const topButtons = document.querySelector('.top-buttons');
  if (!topButtons) return; // ← нет блока — просто выходим

  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  topButtons.innerHTML = '';

  if (isLoggedIn) {
    const profileButton = document.createElement('a');
    profileButton.href = 'profile.html';
    profileButton.className = 'button';
    profileButton.textContent = 'Мой кабинет';
    topButtons.appendChild(profileButton);
  } else {
    const registerButton = document.createElement('a');
    registerButton.href = 'register.html';
    registerButton.className = 'button';
    registerButton.textContent = 'Зарегистрироваться';
    topButtons.appendChild(registerButton);

    const loginButton = document.createElement('a');
    loginButton.href = 'login.html';
    loginButton.className = 'button';
    loginButton.textContent = 'Войти';
    topButtons.appendChild(loginButton);
  }
});


window.addEventListener('DOMContentLoaded', () => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const nickname = localStorage.getItem('nickname');

  const loginButtons = document.getElementById('menu');
  const userBlock = document.getElementById('user-info');
  const userName = document.getElementById('user-name');
  const logoutBtn = document.getElementById('logout-btn');

  if (isLoggedIn) {
    // Показываем блок с именем и аватаркой
    loginButtons.style.display = 'none';
    userBlock.style.display = 'flex';
    userName.textContent = nickname || 'Пользователь';

    // Обработка выхода
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('nickname');

      userBlock.style.display = 'none';
      loginButtons.style.display = 'flex';

      // Перезагрузка страницы или переход на главную
      window.location.href = 'index.html';
    });
  } else {
    // Не залогинен — показать кнопки Войти / Зарегистрироваться
    loginButtons.style.display = 'flex';
    userBlock.style.display = 'none';
  }
});



window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    document.body.classList.add('scrolled');
  } else {
    document.body.classList.remove('scrolled');
  }
});

// Плавный скролл вверх
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Показ кнопки при скролле
window.addEventListener('scroll', () => {
  const button = document.querySelector('.scroll-to-top');
  if (window.scrollY > 300) {
    button.classList.add('show');
  } else {
    button.classList.remove('show');
  }
});

// Анимация появления блоков при скролле
function revealOnScroll() {
  const elements = document.querySelectorAll('.reveal');
  const windowHeight = window.innerHeight;
  elements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 150;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);


// === Выход из аккаунта ===
const logoutBtn = document.getElementById('logout-btn');

if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    // Удаляем данные из localStorage
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('nickname');


    const menuDiv = document.getElementById('menu');
    menuDiv.innerHTML = `
    <a href="login.html" class="nav-button">Войти</a>
    <a href="register.html" class="nav-button">Зарегистрироваться</a>
    `;

    // Прячем ник и кнопку выхода
    document.querySelectorAll('.user-info').forEach(el => el.style.display = 'none');
    // Перенаправляем на главную
    window.location.href = 'index.html';
  });
}




// ===== DRH: лента победителей (демо-данные) =====
(function(){
  const list = document.getElementById('winnersTickerList');
  if (!list) return;

  const winners = [
    { n:'ShadowFiend1337', p:'1 час тренировки' },
    { n:'InvokerLord',     p:'скидка 50% на разбор' },
    { n:'PudgeSensei',     p:'250 DR-Coins' },
    { n:'LinaFlame',       p:'видео-курс “MMR 8k”' },
    { n:'AxeCarry',        p:'персональный план' },
  ];

  // дублируем для бесшовной прокрутки
  const items = winners.concat(winners);
  list.innerHTML = items
    .map(i => `<li>🔥 <strong>${i.n}</strong> выиграл(а) <em>${i.p}</em></li>`)
    .join('');
})();



// ===== DRH: Лента победителей — JS-маркиза =====
(function winnersTicker() {
  const wrap = document.getElementById('winnersTicker');
  const list = document.getElementById('winnersTickerList');
  if (!wrap || !list) return;

  const data = [
    {n:'ShadowFiend1337', p:'1 час тренировки'},
    {n:'InvokerLord',     p:'скидка 50% на разбор'},
    {n:'PudgeSensei',     p:'250 DR-Coins'},
    {n:'LinaFlame',       p:'видео-курс “MMR 8k”'},
    {n:'AxeCarry',        p:'персональный план'},
  ];

  function renderItems(arr){ return arr.map(i=>`<li>🔥 <strong>${i.n}</strong> выиграл(а) <em>${i.p}</em></li>`).join(''); }

  // наполняем минимум на 2 ширины контейнера
  function fillTrack() {
    list.innerHTML = '';
    let buf = [...data];
    list.innerHTML = renderItems(buf);
    while (list.scrollWidth < wrap.clientWidth * 2) {
      buf = buf.concat(data);
      list.innerHTML = renderItems(buf);
    }
  }

  let x = 0, speed = 0.6, rafId = null;
  function tick() {
    x -= speed;
    // когда уехали на ширину одного набора — “зацикливаем”
    if (-x >= list.scrollWidth / 2) x = 0;
    list.style.transform = `translateX(${x}px)`;
    rafId = requestAnimationFrame(tick);
  }

  function start(){ cancelAnimationFrame(rafId); fillTrack(); x = 0; tick(); }
  start();

  // пауза при скрытии вкладки + адаптация при ресайзе
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(rafId); else tick();
  });
  let rto;
  window.addEventListener('resize', () => { clearTimeout(rto); rto = setTimeout(start, 200); });
})();



// ===== DRH: логин (по name, без id) =====
(function(){
  const form = document.getElementById('loginForm');
  if (!form) return;

  const msg = document.getElementById('loginMsg');

  form.addEventListener('submit', async (e) => {
    e.preventDefault(); // без перезагрузки

    const login = form.elements['login']?.value.trim();
    const password = form.elements['password']?.value.trim();
    if (!login || !password) {
      if (msg){ msg.hidden=false; msg.className='drh-msg drh-msg--err'; msg.textContent='Заполни логин и пароль'; }
      return;
    }

    try {
      const res = await fetch('/login', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ username: login, password })
      });
      const data = await res.json();

      if (msg) msg.hidden = false;

      if (res.ok) {
        if (msg){ msg.className='drh-msg drh-msg--ok'; msg.textContent='Успешный вход'; }

        // 🔹 Используем единый формат localStorage
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('nickname', data.username ?? login);

        setTimeout(()=> location.href = '/index.html', 600);
      } else {
        if (msg){ msg.className='drh-msg drh-msg--err'; msg.textContent = data?.message || 'Неверные данные'; }
      }
    } catch {
      if (msg){ msg.hidden=false; msg.className='drh-msg drh-msg--err'; msg.textContent='Сеть недоступна'; }
    }
  });
})();

