document.addEventListener('DOMContentLoaded', () => {
    // 1. Переключение тёмной темы с сохранением в localStorage
    const themeBtn = document.querySelector('#theme-toggle');
    if (localStorage.getItem('site-theme') === 'dark') {
        document.body.classList.add('dark-theme');
    }
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            const isDark = document.body.classList.contains('dark-theme');
            localStorage.setItem('site-theme', isDark ? 'dark' : 'light');
            themeBtn.textContent = isDark ? 'Светлая тема' : 'Тёмная тема';
        });
    }

    // 2. Цифровые часы в подвале
    const clockEl = document.querySelector('#footer-clock');
    if (clockEl) {
        const updateClock = () => {
            clockEl.textContent = new Date().toLocaleTimeString('ru-RU');
        };
        updateClock();
        setInterval(updateClock, 1000);
    }

    // 3. Анимация появления секций при прокрутке (Intersection Observer API)
    const sections = document.querySelectorAll('main section');
    if ('IntersectionObserver' in window && sections.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });
        sections.forEach((sec) => {
            sec.classList.add('reveal');
            observer.observe(sec);
        });
    }

    // 4. Главная страница: кнопка приветствия и валидация формы обратной связи
    const greetBtn = document.querySelector('#greet-btn');
    if (greetBtn) {
        greetBtn.addEventListener('click', () => {
            alert('Добро пожаловать на портал мониторинга СПС «Альт Инфраструктура»!');
        });
    }

    const feedbackForm = document.querySelector('main form');
    if (feedbackForm && document.querySelector('#greet-btn')) {
        feedbackForm.addEventListener('submit', (event) => {
            const emailInput = feedbackForm.querySelector('input[type="email"]');
            const textInput = feedbackForm.querySelector('textarea');
            const errors = feedbackForm.querySelectorAll('.error-msg');
            let valid = true;

            errors.forEach((el) => (el.textContent = ''));

            if (emailInput && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
                if (errors[0]) errors[0].textContent = 'Введите корректный адрес электронной почты';
                valid = false;
            }
            if (textInput && textInput.value.trim().length < 5) {
                if (errors[1]) errors[1].textContent = 'Текст сообщения должен содержать не менее 5 символов';
                valid = false;
            }
            if (!valid) event.preventDefault();
        });
    }

    // 5. Страница «Обо мне»: показать/скрыть подробности
    const toggleBioBtn = document.querySelector('#toggle-bio-btn');
    const bioDetails = document.querySelector('#bio-details');
    if (toggleBioBtn && bioDetails) {
        toggleBioBtn.addEventListener('click', () => {
            bioDetails.classList.toggle('hidden');
        });
    }

    // 6. Страница «Друзья»: динамическое добавление друга в список
    const addFriendBtn = document.querySelector('#add-friend-btn');
    const friendInput = document.querySelector('#new-friend-input');
    const friendsList = document.querySelector('.friends-flex');
    if (addFriendBtn && friendInput && friendsList) {
        addFriendBtn.addEventListener('click', () => {
            const name = friendInput.value.trim();
            if (!name) return;
            const li = document.createElement('li');
            li.textContent = name;
            friendsList.appendChild(li);
            friendInput.value = '';
        });
    }

    // 7. Страница «Увлечения»: слайдер, To-Do список (localStorage) и карта с меткой
    const galleryImg = document.querySelector('#gallery-main');
    if (galleryImg) {
        const images = ['assets/hobby1.png', 'assets/hobby2.png', 'assets/hobby3.png'];
        let currentIdx = 0;
        document.querySelector('#prev-slide')?.addEventListener('click', () => {
            currentIdx = (currentIdx - 1 + images.length) % images.length;
            galleryImg.src = images[currentIdx];
        });
        document.querySelector('#next-slide')?.addEventListener('click', () => {
            currentIdx = (currentIdx + 1) % images.length;
            galleryImg.src = images[currentIdx];
        });
    }

    const todoList = document.querySelector('#todo-list');
    const todoInput = document.querySelector('#todo-input');
    const todoAddBtn = document.querySelector('#todo-add');
    if (todoList && todoInput && todoAddBtn) {
        let tasks = JSON.parse(localStorage.getItem('user-todos') || '[]');
        const renderTodos = () => {
            todoList.innerHTML = '';
            tasks.forEach((task, index) => {
                const li = document.createElement('li');
                li.textContent = task.text + ' ';
                if (task.done) li.classList.add('todo-done');
                li.addEventListener('click', () => {
                    tasks[index].done = !tasks[index].done;
                    saveTodos();
                });
                const delBtn = document.createElement('button');
                delBtn.type = 'button';
                delBtn.textContent = '×';
                delBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    tasks.splice(index, 1);
                    saveTodos();
                });
                li.appendChild(delBtn);
                todoList.appendChild(li);
            });
        };
        const saveTodos = () => {
            localStorage.setItem('user-todos', JSON.stringify(tasks));
            renderTodos();
        };
        todoAddBtn.addEventListener('click', () => {
            const text = todoInput.value.trim();
            if (!text) return;
            tasks.push({ text, done: false });
            todoInput.value = '';
            saveTodos();
        });
        renderTodos();
    }

    const mapArea = document.querySelector('#interactive-map');
    const mapPin = document.querySelector('#map-pin');
    const mapCoords = document.querySelector('#map-coords');
    if (mapArea && mapPin && mapCoords) {
        mapArea.addEventListener('click', (e) => {
            const rect = mapArea.getBoundingClientRect();
            const x = Math.round(e.clientX - rect.left);
            const y = Math.round(e.clientY - rect.top);
            mapPin.style.left = `${x}px`;
            mapPin.style.top = `${y}px`;
            mapCoords.textContent = `Координаты метки: X = ${x}px, Y = ${y}px`;
        });
    }

    // 8. Страница «Группа»: переключение расписания и поиск по таблице
    const toggleSchedBtn = document.querySelector('#toggle-schedule-btn');
    const groupTable = document.querySelector('main table');
    if (toggleSchedBtn && groupTable) {
        toggleSchedBtn.addEventListener('click', () => {
            const hidden = groupTable.classList.toggle('hidden');
            toggleSchedBtn.textContent = hidden ? 'Показать расписание' : 'Скрыть расписание';
        });
    }

    const searchInput = document.querySelector('#table-search');
    if (searchInput && groupTable) {
        searchInput.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase().trim();
            groupTable.querySelectorAll('tbody tr').forEach((row) => {
                row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
            });
        });
    }

    // 9. Страница «Мониторинг СПС» (sps.html): слои архитектуры + фильтрация + localStorage
    const toggleInfraBtn = document.querySelector('#toggle-infra-btn');
    const nodesLayer = document.querySelector('.layer-nodes');
    if (toggleInfraBtn && nodesLayer) {
        if (localStorage.getItem('sps-hide-nodes') === 'true') {
            nodesLayer.classList.add('hidden');
        }
        toggleInfraBtn.addEventListener('click', () => {
            const isHidden = nodesLayer.classList.toggle('hidden');
            localStorage.setItem('sps-hide-nodes', isHidden);
        });
    }

    const compFilter = document.querySelector('#component-filter');
    if (compFilter) {
        compFilter.addEventListener('change', () => {
            const val = compFilter.value;
            document.querySelectorAll('table tbody tr[data-type]').forEach((row) => {
                row.style.display = (val === 'all' || row.dataset.type === val) ? '' : 'none';
            });
        });
    }
});
