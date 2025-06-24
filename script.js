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
function createParallaxEffect() {
  document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
    
    const main = document.getElementById('main');
    main.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });
}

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
  createParallaxEffect();
});

window.addEventListener('DOMContentLoaded', () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');

    const topButtons = document.querySelector('.top-buttons');
    topButtons.innerHTML = '';

    if (isLoggedIn === 'true') {
        // Пользователь вошёл → показываем "Мой кабинет"
        const profileButton = document.createElement('a');
        profileButton.href = 'profile.html';
        profileButton.className = 'button';
        profileButton.textContent = 'Мой кабинет';
        topButtons.appendChild(profileButton);
    } else {
        // Пользователь не вошёл → показываем "Регистрация / Вход"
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
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const nickname = localStorage.getItem('nickname');

    if (isLoggedIn === 'true') {
        const menuDiv = document.getElementById('menu');
        
        // Убираем старые кнопки, вставляем только "Мой профиль"
        menuDiv.innerHTML = '<a href="profile.html" class="button">Мой профиль (' + nickname + ')</a>';
    }
    // ЕСЛИ НЕ ЗАЛОГИНЕН — НИЧЕГО НЕ ДЕЛАЕМ → ОСТАНУТСЯ твои кнопки "Войти" и "Зарегистрироваться" из HTML!
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    document.body.classList.add('scrolled');
  } else {
    document.body.classList.remove('scrolled');
  }
});

