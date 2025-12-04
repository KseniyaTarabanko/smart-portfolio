// Данные ваших 6 проектов с новыми категориями и технологиями
const projectsData = [
    {
        id: 1,
        title: "Игра-платформер",
        category: "Игры",
        description: "Разработка 2D платформера с механиками прыжков, сбором предметов и уникальным визуальным стилем.",
        tech: ["C++", "Unity", "Photoshop"],
        level: "intermediate",
        icon: "fas fa-gamepad",
        page: "project1.html"
    },
    {
        id: 2,
        title: "Фирменный стиль компании",
        category: "Фирменный стиль",
        description: "Разработка полного фирменного стиля для IT-компании: логотип, цвета, шрифты и бренд-бук.",
        tech: ["Illustrator", "Figma", "UI/UX"],
        level: "intermediate",
        icon: "fas fa-palette",
        page: "project2.html"
    },
    {
        id: 3,
        title: "Интернет-магазин",
        category: "Веб-дизайн",
        description: "Создание современного интернет-магазина с адаптивным дизайном, корзиной и удобным интерфейсом.",
        tech: ["HTML/CSS", "JavaScript", "Figma"],
        level: "intermediate",
        icon: "fas fa-shopping-cart",
        page: "project3.html"
    },
    {
        id: 4,
        title: "Календарь событий",
        category: "Фирменный стиль",
        description: "Дизайн и верстка интерактивного календаря для планирования мероприятий с интеграцией Google Calendar.",
        tech: ["Figma", "UI Design", "JavaScript"],
        level: "beginner",
        icon: "fas fa-calendar-alt",
        page: "project4.html"
    },
    {
        id: 5,
        title: "Логотипы для брендов",
        category: "Фирменный стиль",
        description: "Разработка уникальных логотипов для различных компаний с адаптацией под разные носители.",
        tech: ["Illustrator", "Figma", "UI Design"],
        level: "beginner",
        icon: "fas fa-pen-nib",
        page: "project5.html"
    },
    {
        id: 6,
        title: "Разработка 3D объектов",
        category: "Фирменный стиль",
        description: "Создание 3D-моделей персонажей и объектов для игр с текстурированием и анимацией.",
        tech: ["Blender", "Substance Painter", "3D Modeling"],
        level: "advanced",
        icon: "fas fa-cube",
        page: "project6.html"
    }
];

// Уникальные категории (3 категории) и технологии
const allCategories = ["Фирменный стиль", "Веб-дизайн", "Игры"];
const allTechnologies = [...new Set(projectsData.flatMap(p => p.tech))];
const allLevels = ["beginner", "intermediate", "advanced"];
const levelLabels = {
    beginner: "Начинающий",
    intermediate: "Средний",
    advanced: "Продвинутый"
};

// Состояние фильтров
let activeFilters = {
    category: [],
    tech: [],
    level: []
};

// Элементы DOM
const categoryFilterContainer = document.getElementById('category-filter');
const techFilterContainer = document.getElementById('tech-filter');
const projectsContainer = document.getElementById('projects-container');
const visibleCountElement = document.getElementById('visible-count');
const totalCountElement = document.getElementById('total-count');
const noProjectsMessage = document.getElementById('no-projects-message');
const resetFiltersBtn = document.getElementById('reset-filters');
const autoSaveToggle = document.getElementById('auto-save');
const saveStatusElement = document.getElementById('save-status');
const activeFiltersCountElement = document.getElementById('active-filters-count');
const clearStorageBtn = document.getElementById('clear-storage');

// Инициализация
function init() {
    loadFiltersFromStorage();
    renderFilterTags();
    renderProjects();
    setupEventListeners();
    updateUI();
}

// Загрузка фильтров из LocalStorage
function loadFiltersFromStorage() {
    const saved = localStorage.getItem('portfolioFilters');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            activeFilters = {
                category: parsed.category || [],
                tech: parsed.tech || [],
                level: parsed.level || []
            };
            showSaveStatus("Фильтры загружены", "success");
        } catch (e) {
            console.error("Ошибка загрузки фильтров:", e);
        }
    }
}

// Сохранение фильтров в LocalStorage
function saveFiltersToStorage() {
    if (!autoSaveToggle.checked) return;
    
    localStorage.setItem('portfolioFilters', JSON.stringify(activeFilters));
    showSaveStatus("Сохранено в LocalStorage", "success");
}

// Отображение статуса сохранения
function showSaveStatus(message, type) {
    saveStatusElement.textContent = message;
    saveStatusElement.style.background = type === "success" ? "#DCFCE7" : "#FEE2E2";
    saveStatusElement.style.color = type === "success" ? "#166534" : "#991B1B";
    saveStatusElement.style.borderColor = type === "success" ? "#BBF7D0" : "#FECACA";
    
    setTimeout(() => {
        saveStatusElement.textContent = "Фильтры сохранены";
        saveStatusElement.style.background = "#DCFCE7";
        saveStatusElement.style.color = "#166534";
        saveStatusElement.style.borderColor = "#BBF7D0";
    }, 2000);
}

// Отрисовка тегов фильтров
function renderFilterTags() {
    // Категории (3 категории)
    categoryFilterContainer.innerHTML = '';
    allCategories.forEach(category => {
        const tag = document.createElement('div');
        tag.className = `filter-tag ${activeFilters.category.includes(category) ? 'active' : ''}`;
        tag.textContent = category;
        tag.dataset.category = category;
        categoryFilterContainer.appendChild(tag);
    });

    // Технологии
    techFilterContainer.innerHTML = '';
    allTechnologies.forEach(tech => {
        const tag = document.createElement('div');
        tag.className = `filter-tag ${activeFilters.tech.includes(tech) ? 'active' : ''}`;
        tag.textContent = tech;
        tag.dataset.tech = tech;
        techFilterContainer.appendChild(tag);
    });
}

// Отрисовка проектов
function renderProjects() {
    projectsContainer.innerHTML = '';
    let visibleCount = 0;

    projectsData.forEach(project => {
        // Проверка фильтров
        const matchesCategory = activeFilters.category.length === 0 || 
                               activeFilters.category.includes(project.category);
        const matchesTech = activeFilters.tech.length === 0 || 
                           activeFilters.tech.some(tech => project.tech.includes(tech));
        const matchesLevel = activeFilters.level.length === 0 || 
                            activeFilters.level.includes(project.level);

        if (matchesCategory && matchesTech && matchesLevel) {
            visibleCount++;
            const projectCard = createProjectCard(project);
            projectsContainer.appendChild(projectCard);
        }
    });

    // Обновление счетчиков
    visibleCountElement.textContent = visibleCount;
    totalCountElement.textContent = projectsData.length;

    // Показать/скрыть сообщение "нет проектов"
    if (visibleCount === 0) {
        noProjectsMessage.style.display = 'block';
    } else {
        noProjectsMessage.style.display = 'none';
    }
}

// Создание карточки проекта
function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card fade-in';
    card.dataset.category = project.category;
    card.dataset.level = project.level;
    card.dataset.tech = project.tech.join(',');
    
    // Градиенты по категориям
    const gradients = {
        "Фирменный стиль": 'linear-gradient(135deg, #5B21B6 0%, #7C3AED 100%)',
        "Веб-дизайн": 'linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)',
        "Игры": 'linear-gradient(135deg, #3730A3 0%, #6366F1 100%)'
    };
    
    const gradient = gradients[project.category] || 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%)';
    
    card.innerHTML = `
        <div class="project-header" style="background: ${gradient}">
            <div class="project-category">${project.category}</div>
            <div class="project-title">${project.title}</div>
        </div>
        <div class="project-content">
            <p class="project-description">${project.description}</p>
            <div class="project-tech">
                ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
            <a href="${project.page}" class="project-link">
                <span>Посмотреть проект</span>
                <i class="fas fa-arrow-right"></i>
            </a>
        </div>
    `;
    
    return card;
}

// Обновление UI
function updateUI() {
    // Обновление счетчика активных фильтров
    const activeCount = activeFilters.category.length + activeFilters.tech.length + activeFilters.level.length;
    activeFiltersCountElement.textContent = activeCount;
    
    // Обновление классов тегов
    document.querySelectorAll('.filter-tag[data-category]').forEach(tag => {
        const category = tag.dataset.category;
        tag.classList.toggle('active', activeFilters.category.includes(category));
    });
    
    document.querySelectorAll('.filter-tag[data-tech]').forEach(tag => {
        const tech = tag.dataset.tech;
        tag.classList.toggle('active', activeFilters.tech.includes(tech));
    });
    
    // Перерисовка проектов
    renderProjects();
    
    // Сохранение (если автосохранение включено)
    saveFiltersToStorage();
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Фильтрация по категориям
    categoryFilterContainer.addEventListener('click', (e) => {
        const tag = e.target.closest('.filter-tag[data-category]');
        if (!tag) return;
        
        const category = tag.dataset.category;
        const index = activeFilters.category.indexOf(category);
        
        if (index === -1) {
            activeFilters.category.push(category);
        } else {
            activeFilters.category.splice(index, 1);
        }
        
        updateUI();
    });

    // Фильтрация по технологиям
    techFilterContainer.addEventListener('click', (e) => {
        const tag = e.target.closest('.filter-tag[data-tech]');
        if (!tag) return;
        
        const tech = tag.dataset.tech;
        const index = activeFilters.tech.indexOf(tech);
        
        if (index === -1) {
            activeFilters.tech.push(tech);
        } else {
            activeFilters.tech.splice(index, 1);
        }
        
        updateUI();
    });

    // Сброс фильтров
    resetFiltersBtn.addEventListener('click', () => {
        activeFilters = { category: [], tech: [], level: [] };
        updateUI();
        showSaveStatus("Фильтры сброшены", "info");
    });

    // Очистка LocalStorage
    clearStorageBtn.addEventListener('click', () => {
        localStorage.removeItem('portfolioFilters');
        activeFilters = { category: [], tech: [], level: [] };
        updateUI();
        showSaveStatus("LocalStorage очищен", "info");
    });

    // Переключение автосохранения
    autoSaveToggle.addEventListener('change', () => {
        if (autoSaveToggle.checked) {
            saveFiltersToStorage();
            showSaveStatus("Автосохранение включено", "success");
        } else {
            showSaveStatus("Автосохранение выключено", "info");
        }
    });
}

// Запуск приложения
document.addEventListener('DOMContentLoaded', init);