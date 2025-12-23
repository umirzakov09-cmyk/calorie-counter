// Основные константы и настройки
const APP = {
    name: 'CalorieMaster',
    version: '1.0.0',
    isDarkMode: false,
    userSettings: {
        dailyCalories: 2000,
        proteinGoal: 90,
        carbsGoal: 250,
        fatGoal: 67,
        waterGoal: 2.5
    },
    diary: {
        breakfast: [],
        lunch: [],
        dinner: [],
        snacks: []
    },
    waterIntake: 1000
};

// База данных продуктов (упрощенная версия с 50 продуктами для теста)
const FOOD_DATABASE = [
    // Фрукты (1-10)
    { id: 1, name: "Яблоко", category: "fruits", calories: 52, protein: 0.3, fat: 0.2, carbs: 14, favorite: false },
    { id: 2, name: "Банан", category: "fruits", calories: 89, protein: 1.1, fat: 0.3, carbs: 23, favorite: false },
    { id: 3, name: "Апельсин", category: "fruits", calories: 47, protein: 0.9, fat: 0.1, carbs: 12, favorite: false },
    { id: 4, name: "Груша", category: "fruits", calories: 57, protein: 0.4, fat: 0.1, carbs: 15, favorite: false },
    { id: 5, name: "Киви", category: "fruits", calories: 61, protein: 1.1, fat: 0.5, carbs: 15, favorite: false },
    
    // Овощи (11-20)
    { id: 11, name: "Помидор", category: "vegetables", calories: 18, protein: 0.9, fat: 0.2, carbs: 4, favorite: false },
    { id: 12, name: "Огурец", category: "vegetables", calories: 15, protein: 0.7, fat: 0.1, carbs: 3, favorite: false },
    { id: 13, name: "Морковь", category: "vegetables", calories: 41, protein: 0.9, fat: 0.2, carbs: 10, favorite: false },
    { id: 14, name: "Картофель", category: "vegetables", calories: 77, protein: 2, fat: 0.1, carbs: 17, favorite: false },
    { id: 15, name: "Капуста", category: "vegetables", calories: 25, protein: 1.3, fat: 0.1, carbs: 6, favorite: false },
    
    // Мясо и птица (21-30)
    { id: 21, name: "Куриная грудка", category: "meat", calories: 165, protein: 31, fat: 3.6, carbs: 0, favorite: false },
    { id: 22, name: "Говядина", category: "meat", calories: 250, protein: 26, fat: 15, carbs: 0, favorite: false },
    { id: 23, name: "Свинина", category: "meat", calories: 242, protein: 25, fat: 14, carbs: 0, favorite: false },
    { id: 24, name: "Индейка", category: "meat", calories: 189, protein: 29, fat: 7, carbs: 0, favorite: false },
    { id: 25, name: "Баранина", category: "meat", calories: 294, protein: 25, fat: 21, carbs: 0, favorite: false },
    
    // Рыба (31-40)
    { id: 31, name: "Лосось", category: "fish", calories: 208, protein: 22, fat: 13, carbs: 0, favorite: false },
    { id: 32, name: "Тунец", category: "fish", calories: 184, protein: 30, fat: 6, carbs: 0, favorite: false },
    { id: 33, name: "Треска", category: "fish", calories: 82, protein: 18, fat: 0.7, carbs: 0, favorite: false },
    { id: 34, name: "Креветки", category: "fish", calories: 99, protein: 24, fat: 0.3, carbs: 0.2, favorite: false },
    { id: 35, name: "Сельдь", category: "fish", calories: 158, protein: 18, fat: 9, carbs: 0, favorite: false },
    
    // Молочные (41-50)
    { id: 41, name: "Молоко", category: "dairy", calories: 60, protein: 3.2, fat: 3.2, carbs: 4.7, favorite: false },
    { id: 42, name: "Творог", category: "dairy", calories: 121, protein: 17.2, fat: 5, carbs: 1.8, favorite: false },
    { id: 43, name: "Сыр", category: "dairy", calories: 350, protein: 26, fat: 27, carbs: 0, favorite: false },
    { id: 44, name: "Йогурт", category: "dairy", calories: 60, protein: 4.3, fat: 3.2, carbs: 4.7, favorite: false },
    { id: 45, name: "Кефир", category: "dairy", calories: 53, protein: 2.9, fat: 2.5, carbs: 4, favorite: false },
    
    // Крупы (51-60)
    { id: 51, name: "Гречка", category: "grains", calories: 343, protein: 13, fat: 3.4, carbs: 72, favorite: false },
    { id: 52, name: "Рис", category: "grains", calories: 344, protein: 6.7, fat: 0.7, carbs: 79, favorite: false },
    { id: 53, name: "Овсянка", category: "grains", calories: 366, protein: 12, fat: 7, carbs: 69, favorite: false },
    { id: 54, name: "Макароны", category: "grains", calories: 371, protein: 13, fat: 1.5, carbs: 75, favorite: false },
    { id: 55, name: "Хлеб", category: "grains", calories: 265, protein: 9, fat: 3.2, carbs: 49, favorite: false },
    
    // Орехи (61-70)
    { id: 61, name: "Грецкие орехи", category: "nuts", calories: 654, protein: 15.2, fat: 65.2, carbs: 13.7, favorite: false },
    { id: 62, name: "Миндаль", category: "nuts", calories: 609, protein: 18.6, fat: 54, carbs: 13, favorite: false },
    { id: 63, name: "Арахис", category: "nuts", calories: 567, protein: 26, fat: 49, carbs: 16, favorite: false },
    { id: 64, name: "Фундук", category: "nuts", calories: 651, protein: 15, fat: 61.5, carbs: 9.4, favorite: false },
    
    // Напитки (71-80)
    { id: 71, name: "Вода", category: "beverages", calories: 0, protein: 0, fat: 0, carbs: 0, favorite: false },
    { id: 72, name: "Сок яблочный", category: "beverages", calories: 46, protein: 0.1, fat: 0.1, carbs: 11.3, favorite: false },
    { id: 73, name: "Кофе", category: "beverages", calories: 0, protein: 0, fat: 0, carbs: 0, favorite: false },
    { id: 74, name: "Чай", category: "beverages", calories: 0, protein: 0, fat: 0, carbs: 0, favorite: false },
    
    // Сладости (81-90)
    { id: 81, name: "Шоколад", category: "snacks", calories: 550, protein: 7, fat: 35, carbs: 55, favorite: false },
    { id: 82, name: "Печенье", category: "snacks", calories: 450, protein: 6, fat: 18, carbs: 68, favorite: false },
    { id: 83, name: "Мороженое", category: "snacks", calories: 227, protein: 3.2, fat: 15, carbs: 20, favorite: false },
    { id: 84, name: "Мед", category: "snacks", calories: 304, protein: 0.3, fat: 0, carbs: 82, favorite: false },
    
    // Яйца и другие (91-100)
    { id: 91, name: "Яйцо", category: "eggs", calories: 155, protein: 13, fat: 11, carbs: 1.1, favorite: false },
    { id: 92, name: "Масло оливковое", category: "oils", calories: 884, protein: 0, fat: 100, carbs: 0, favorite: false },
    { id: 93, name: "Авокадо", category: "vegetables", calories: 160, protein: 2, fat: 15, carbs: 9, favorite: false },
    { id: 94, name: "Тофу", category: "meat", calories: 76, protein: 8, fat: 4.8, carbs: 1.9, favorite: false },
    { id: 95, name: "Изюм", category: "fruits", calories: 299, protein: 3.1, fat: 0.5, carbs: 79, favorite: false }
];

// Глобальные переменные
let currentSelectedFood = null;
let currentMeal = 'breakfast';

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log('Инициализация приложения...');
    
    // Устанавливаем текущую дату
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const now = new Date();
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        dateElement.textContent = now.toLocaleDateString('ru-RU', options);
    }
    
    // Загружаем данные из localStorage
    loadFromLocalStorage();
    
    // Рендерим базу продуктов
    renderFoodDatabase(FOOD_DATABASE);
    
    // Обновляем отображение дневника
    updateDiaryDisplay();
    
    // Обновляем дашборд
    updateDashboard();
    
    // Настраиваем обработчики событий
    setupEventListeners();
    
    // Показываем приветственное уведомление
    setTimeout(() => {
        showNotification('Добро пожаловать в CalorieMaster!', 'success');
    }, 1000);
    
    console.log('Приложение инициализировано');
});

// Настройка обработчиков событий
function setupEventListeners() {
    console.log('Настройка обработчиков событий...');
    
    // Мобильное меню
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Кнопки добавления продуктов
    document.querySelectorAll('.add-food-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            currentMeal = this.getAttribute('data-meal') || 'breakfast';
            console.log('Выбран прием пищи:', currentMeal);
            openFoodModal();
        });
    });
    
    // Быстрое добавление
    const quickAddBtn = document.getElementById('quick-add-btn');
    if (quickAddBtn) {
        quickAddBtn.addEventListener('click', function() {
            console.log('Быстрое добавление');
            // Для демо - добавим яблоко в завтрак
            const apple = FOOD_DATABASE.find(f => f.name === "Яблоко");
            if (apple) {
                addFoodToDiaryDirect(apple, 100, 'breakfast');
            }
        });
    }
    
    // Добавление приема пищи
    const addMealBtn = document.getElementById('add-meal-btn');
    if (addMealBtn) {
        addMealBtn.addEventListener('click', function() {
            openFoodModal();
        });
    }
    
    // Поиск продуктов
    const searchInput = document.getElementById('food-search');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            filterFoodDatabase(searchTerm);
        });
    }
    
    // Фильтр по категориям
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function() {
            filterFoodDatabase();
        });
    }
    
    // Управление водой
    document.querySelectorAll('.water-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const amount = parseInt(this.getAttribute('data-amount')) || 250;
            addWater(amount);
        });
    });
    
    // Кнопка прокрутки наверх
    const scrollBtn = document.getElementById('scroll-to-top');
    if (scrollBtn) {
        scrollBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollBtn.classList.add('show');
            } else {
                scrollBtn.classList.remove('show');
            }
        });
    }
    
    // Навигация по дням
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('Навигация по дням (в разработке)', 'info');
        });
    });
    
    // Кнопка уведомлений
    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', function() {
            showNotification('У вас 3 новых уведомления', 'info');
        });
    }
    
    // Кнопка темы (добавим ее динамически)
    createThemeToggleButton();
    
    // Модальные окна
    setupModalListeners();
    
    console.log('Обработчики событий настроены');
}

// Создание кнопки переключения темы
function createThemeToggleButton() {
    const themeBtn = document.createElement('button');
    themeBtn.id = 'theme-toggle';
    themeBtn.className = 'theme-toggle-btn';
    themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
    themeBtn.title = 'Переключить тему';
    
    themeBtn.addEventListener('click', toggleDarkMode);
    
    // Проверяем сохраненную тему
    const savedTheme = localStorage.getItem('caloriemaster-theme');
    if (savedTheme === 'dark') {
        APP.isDarkMode = true;
        applyDarkMode();
        themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    // Добавляем кнопку в навигацию
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.appendChild(themeBtn);
    }
}

// Настройка модальных окон
function setupModalListeners() {
    // Модальное окно добавления продукта
    const foodModal = document.getElementById('food-modal');
    const closeModalBtns = document.querySelectorAll('.close-modal');
    const confirmAddBtn = document.getElementById('confirm-add-food');
    
    // Закрытие модального окна
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            foodModal.style.display = 'none';
        });
    });
    
    // Закрытие по клику вне окна
    window.addEventListener('click', function(e) {
        if (e.target === foodModal) {
            foodModal.style.display = 'none';
        }
    });
    
    // Подтверждение добавления
    if (confirmAddBtn) {
        confirmAddBtn.addEventListener('click', addFoodToDiary);
    }
    
    // Управление количеством
    const quantityInput = document.getElementById('food-quantity');
    const minusBtn = document.querySelector('.quantity-btn.minus');
    const plusBtn = document.querySelector('.quantity-btn.plus');
    
    if (minusBtn && quantityInput) {
        minusBtn.addEventListener('click', function() {
            quantityInput.value = Math.max(1, parseInt(quantityInput.value) - 10);
            updateNutritionPreview();
        });
    }
    
    if (plusBtn && quantityInput) {
        plusBtn.addEventListener('click', function() {
            quantityInput.value = parseInt(quantityInput.value) + 10;
            updateNutritionPreview();
        });
    }
    
    if (quantityInput) {
        quantityInput.addEventListener('input', updateNutritionPreview);
    }
    
    // Быстрые кнопки количества
    document.querySelectorAll('.quick-amount').forEach(btn => {
        btn.addEventListener('click', function() {
            if (quantityInput) {
                quantityInput.value = this.getAttribute('data-amount');
                updateNutritionPreview();
            }
        });
    });
}

// Рендеринг базы данных продуктов
function renderFoodDatabase(products) {
    const databaseGrid = document.getElementById('food-database-grid');
    if (!databaseGrid) {
        console.error('Элемент food-database-grid не найден');
        return;
    }
    
    databaseGrid.innerHTML = '';
    
    if (!products || products.length === 0) {
        databaseGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>Продукты не найдены</h3>
                <p>Попробуйте изменить поисковый запрос</p>
            </div>
        `;
        return;
    }
    
    products.forEach(food => {
        const card = document.createElement('div');
        card.className = 'food-card';
        card.dataset.id = food.id;
        card.dataset.category = food.category;
        
        const categoryNames = {
            'fruits': 'Фрукты',
            'vegetables': 'Овощи',
            'meat': 'Мясо',
            'fish': 'Рыба',
            'dairy': 'Молочные',
            'grains': 'Крупы',
            'nuts': 'Орехи',
            'beverages': 'Напитки',
            'snacks': 'Снеки',
            'eggs': 'Яйца',
            'oils': 'Масла'
        };
        
        card.innerHTML = `
            <div class="food-card-header">
                <div class="food-name">${food.name}</div>
                <div class="food-category">${categoryNames[food.category] || food.category}</div>
            </div>
            <div class="food-info-grid">
                <div class="info-item">
                    <span class="info-value">${food.calories}</span>
                    <span class="info-label">ккал</span>
                </div>
                <div class="info-item">
                    <span class="info-value">${food.protein}</span>
                    <span class="info-label">белки</span>
                </div>
                <div class="info-item">
                    <span class="info-value">${food.fat}</span>
                    <span class="info-label">жиры</span>
                </div>
                <div class="info-item">
                    <span class="info-value">${food.carbs}</span>
                    <span class="info-label">углеводы</span>
                </div>
            </div>
            <div class="food-actions">
                <button class="food-action-btn add-to-diary-btn" data-id="${food.id}">
                    <i class="fas fa-plus"></i>
                    Добавить
                </button>
                <button class="food-action-btn favorite-btn ${food.favorite ? 'active' : ''}" data-id="${food.id}">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        `;
        
        // Обработчики для кнопок
        const addBtn = card.querySelector('.add-to-diary-btn');
        const favoriteBtn = card.querySelector('.favorite-btn');
        
        addBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            selectFoodForAdding(food);
        });
        
        favoriteBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleFavorite(food.id);
        });
        
        // Клик по всей карточке
        card.addEventListener('click', function() {
            selectFoodForAdding(food);
        });
        
        databaseGrid.appendChild(card);
    });
    
    console.log(`Отображено ${products.length} продуктов`);
}

// Фильтрация продуктов
function filterFoodDatabase(searchTerm = '') {
    const categoryFilter = document.getElementById('category-filter');
    const selectedCategory = categoryFilter ? categoryFilter.value : 'all';
    
    let filtered = FOOD_DATABASE;
    
    // Фильтр по категории
    if (selectedCategory !== 'all') {
        filtered = filtered.filter(food => food.category === selectedCategory);
    }
    
    // Фильтр по поиску
    if (searchTerm) {
        filtered = filtered.filter(food => 
            food.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    renderFoodDatabase(filtered);
}

// Выбор продукта для добавления
function selectFoodForAdding(food) {
    console.log('Выбран продукт:', food.name);
    currentSelectedFood = food;
    
    // Обновляем информацию в модальном окне
    const foodName = document.getElementById('selected-food-name');
    const foodCalories = document.getElementById('selected-food-calories');
    
    if (foodName) foodName.textContent = food.name;
    if (foodCalories) foodCalories.textContent = `${food.calories} ккал на 100г`;
    
    // Сбрасываем количество на 100г
    const quantityInput = document.getElementById('food-quantity');
    if (quantityInput) quantityInput.value = 100;
    
    updateNutritionPreview();
    openFoodModal();
}

// Обновление предпросмотра питательности
function updateNutritionPreview() {
    if (!currentSelectedFood) return;
    
    const quantityInput = document.getElementById('food-quantity');
    const quantity = quantityInput ? parseInt(quantityInput.value) || 100 : 100;
    const multiplier = quantity / 100;
    
    const calories = Math.round(currentSelectedFood.calories * multiplier);
    const protein = (currentSelectedFood.protein * multiplier).toFixed(1);
    const fat = (currentSelectedFood.fat * multiplier).toFixed(1);
    const carbs = (currentSelectedFood.carbs * multiplier).toFixed(1);
    
    const calorieEl = document.getElementById('preview-calories');
    const proteinEl = document.getElementById('preview-protein');
    const fatEl = document.getElementById('preview-fat');
    const carbsEl = document.getElementById('preview-carbs');
    
    if (calorieEl) calorieEl.textContent = calories;
    if (proteinEl) proteinEl.textContent = `${protein}г`;
    if (fatEl) fatEl.textContent = `${fat}г`;
    if (carbsEl) carbsEl.textContent = `${carbs}г`;
}

// Открытие модального окна
function openFoodModal() {
    const modal = document.getElementById('food-modal');
    if (modal) {
        modal.style.display = 'flex';
        // Устанавливаем текущий прием пищи в селект
        const mealSelect = document.getElementById('meal-select');
        if (mealSelect) {
            mealSelect.value = currentMeal;
        }
    }
}

// Добавление продукта в дневник
function addFoodToDiary() {
    if (!currentSelectedFood) {
        showNotification('Сначала выберите продукт', 'warning');
        return;
    }
    
    const quantityInput = document.getElementById('food-quantity');
    const mealSelect = document.getElementById('meal-select');
    
    const quantity = quantityInput ? parseInt(quantityInput.value) || 100 : 100;
    const meal = mealSelect ? mealSelect.value : 'breakfast';
    
    addFoodToDiaryDirect(currentSelectedFood, quantity, meal);
    
    // Закрываем модальное окно
    const modal = document.getElementById('food-modal');
    if (modal) modal.style.display = 'none';
    
    currentSelectedFood = null;
}

// Прямое добавление продукта (для быстрого добавления)
function addFoodToDiaryDirect(food, quantity, meal) {
    const foodToAdd = {
        ...food,
        quantity: quantity,
        id: Date.now() + Math.random(), // Уникальный ID
        timestamp: new Date()
    };
    
    APP.diary[meal].push(foodToAdd);
    
    // Обновляем отображение
    updateDiaryDisplay();
    updateDashboard();
    saveToLocalStorage();
    
    showNotification(`${food.name} добавлен в ${getMealName(meal)}`, 'success');
}

// Удаление продукта из дневника
function removeFoodFromDiary(foodId, meal) {
    const index = APP.diary[meal].findIndex(food => food.id === foodId);
    
    if (index !== -1) {
        const removedFood = APP.diary[meal][index];
        APP.diary[meal].splice(index, 1);
        
        updateDiaryDisplay();
        updateDashboard();
        saveToLocalStorage();
        
        showNotification(`${removedFood.name} удален из дневника`, 'info');
    }
}

// Обновление отображения дневника
function updateDiaryDisplay() {
    const meals = ['breakfast', 'lunch', 'dinner', 'snacks'];
    
    meals.forEach(meal => {
        const container = document.getElementById(`${meal}-items`);
        if (!container) return;
        
        container.innerHTML = '';
        
        if (APP.diary[meal].length === 0) {
            container.innerHTML = `
                <div class="empty-meal">
                    <i class="fas fa-utensils"></i>
                    <p>Добавьте продукты к ${getMealName(meal)}</p>
                </div>
            `;
        } else {
            APP.diary[meal].forEach(food => {
                const foodElement = createFoodItemElement(food, meal);
                container.appendChild(foodElement);
            });
        }
        
        // Обновляем калории приема пищи
        updateMealCalories(meal);
    });
}

// Создание элемента продукта в дневнике
function createFoodItemElement(food, meal) {
    const div = document.createElement('div');
    div.className = 'food-item';
    
    const calories = Math.round(food.calories * (food.quantity / 100));
    const protein = (food.protein * (food.quantity / 100)).toFixed(1);
    const carbs = (food.carbs * (food.quantity / 100)).toFixed(1);
    
    div.innerHTML = `
        <div class="food-info">
            <span class="food-name">${food.name}</span>
            <span class="food-quantity">${food.quantity} г</span>
        </div>
        <div class="food-macros">
            <span class="macro">${calories} ккал</span>
            <span class="macro">${protein}г белка</span>
            <span class="macro">${carbs}г углеводов</span>
        </div>
        <button class="delete-food-btn" data-id="${food.id}">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Обработчик удаления
    const deleteBtn = div.querySelector('.delete-food-btn');
    deleteBtn.addEventListener('click', function() {
        removeFoodFromDiary(food.id, meal);
    });
    
    return div;
}

// Обновление калорий приема пищи
function updateMealCalories(meal) {
    const calories = calculateMealCalories(meal);
    const calorieElement = document.querySelector(`[data-meal="${meal}"]`)
        .closest('.meal-card')
        .querySelector('.calorie-count');
    
    if (calorieElement) {
        calorieElement.textContent = `${calories} ккал`;
    }
}

// Расчет калорий приема пищи
function calculateMealCalories(meal) {
    return APP.diary[meal].reduce((total, food) => {
        return total + Math.round(food.calories * (food.quantity / 100));
    }, 0);
}

// Получение названия приема пищи
function getMealName(meal) {
    const names = {
        'breakfast': 'Завтрак',
        'lunch': 'Обед',
        'dinner': 'Ужин',
        'snacks': 'Перекусы'
    };
    return names[meal] || meal;
}

// Обновление панели управления
function updateDashboard() {
    const totals = calculateTotals();
    
    // Калории
    const currentCalories = document.getElementById('current-calories');
    const remainingCalories = document.getElementById('remaining-calories');
    
    if (currentCalories) {
        currentCalories.textContent = totals.calories;
    }
    
    if (remainingCalories) {
        const remaining = APP.userSettings.dailyCalories - totals.calories;
        remainingCalories.textContent = `${Math.max(0, remaining)} осталось`;
    }
    
    // Прогресс калорий
    updateCalorieProgress(totals.calories);
    
    // Макронутриенты
    updateMacroProgress(totals);
    
    // Вода
    updateWaterTracker();
}

// Расчет общих значений
function calculateTotals() {
    const totals = {
        calories: 0,
        protein: 0,
        fat: 0,
        carbs: 0
    };
    
    Object.values(APP.diary).forEach(meal => {
        meal.forEach(food => {
            const multiplier = food.quantity / 100;
            totals.calories += food.calories * multiplier;
            totals.protein += food.protein * multiplier;
            totals.fat += food.fat * multiplier;
            totals.carbs += food.carbs * multiplier;
        });
    });
    
    // Округляем
    totals.calories = Math.round(totals.calories);
    totals.protein = Math.round(totals.protein * 10) / 10;
    totals.fat = Math.round(totals.fat * 10) / 10;
    totals.carbs = Math.round(totals.carbs * 10) / 10;
    
    return totals;
}

// Обновление прогресс-бара калорий
function updateCalorieProgress(currentCalories) {
    const percentage = (currentCalories / APP.userSettings.dailyCalories) * 100;
    const circle = document.querySelector('.progress-bar');
    
    if (circle) {
        const radius = 45;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (Math.min(percentage, 100) / 100) * circumference;
        
        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        circle.style.strokeDashoffset = offset;
        
        // Текст процентов
        const progressText = document.querySelector('.progress-text');
        if (progressText) {
            progressText.textContent = `${Math.min(Math.round(percentage), 100)}%`;
        }
    }
}

// Обновление прогресса макронутриентов
function updateMacroProgress(totals) {
    const macros = [
        { type: 'protein', element: document.querySelector('.protein .progress-bar') },
        { type: 'carbs', element: document.querySelector('.carbs .progress-bar') },
        { type: 'fat', element: document.querySelector('.fat .progress-bar') }
    ];
    
    macros.forEach(macro => {
        if (macro.element) {
            const goal = APP.userSettings[`${macro.type}Goal`];
            const current = totals[macro.type];
            const percentage = Math.min((current / goal) * 100, 100);
            
            macro.element.style.width = `${percentage}%`;
            
            // Обновляем текст
            const valueElement = document.querySelector(`.${macro.type} .macro-value`);
            if (valueElement) {
                valueElement.textContent = `${current}г / ${goal}г`;
            }
        }
    });
}

// Управление водой
function addWater(amount) {
    APP.waterIntake += amount;
    
    // Проверяем превышение цели
    if (APP.waterIntake > APP.userSettings.waterGoal * 1000) {
        APP.waterIntake = APP.userSettings.waterGoal * 1000;
        showNotification('Достигнута дневная норма воды!', 'success');
    }
    
    updateWaterTracker();
    saveToLocalStorage();
    
    showNotification(`Добавлено ${amount}мл воды`, 'info');
}

// Обновление трекера воды
function updateWaterTracker() {
    const waterFill = document.getElementById('water-fill');
    const waterValue = document.querySelector('.water-value');
    
    if (waterFill) {
        const percentage = (APP.waterIntake / (APP.userSettings.waterGoal * 1000)) * 100;
        waterFill.style.height = `${Math.min(percentage, 100)}%`;
    }
    
    if (waterValue) {
        waterValue.textContent = `${(APP.waterIntake / 1000).toFixed(1)}л`;
    }
}

// Переключение избранного
function toggleFavorite(foodId) {
    const food = FOOD_DATABASE.find(f => f.id === foodId);
    if (food) {
        food.favorite = !food.favorite;
        
        // Обновляем отображение
        filterFoodDatabase(document.getElementById('food-search')?.value || '');
        saveToLocalStorage();
        
        showNotification(
            food.favorite ? 'Добавлено в избранное' : 'Удалено из избранного',
            'success'
        );
    }
}

// Темная тема
function toggleDarkMode() {
    APP.isDarkMode = !APP.isDarkMode;
    
    if (APP.isDarkMode) {
        applyDarkMode();
        localStorage.setItem('caloriemaster-theme', 'dark');
    } else {
        removeDarkMode();
        localStorage.setItem('caloriemaster-theme', 'light');
    }
    
    // Обновляем иконку
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.innerHTML = APP.isDarkMode 
            ? '<i class="fas fa-sun"></i>' 
            : '<i class="fas fa-moon"></i>';
    }
}

function applyDarkMode() {
    document.body.classList.add('dark-mode');
    
    // Основные цвета
    document.documentElement.style.setProperty('--light', '#1a1a1a');
    document.documentElement.style.setProperty('--light-gray', '#2d2d2d');
    document.documentElement.style.setProperty('--gray', '#666');
        document.documentElement.style.setProperty('--dark-gray', '#999');
    document.documentElement.style.setProperty('--dark', '#ffffff');
    
    // Обновляем фон элементов
    document.querySelectorAll('.stat-card, .meal-card, .food-card, .modal-content').forEach(card => {
        card.style.backgroundColor = '#2d2d2d';
        card.style.color = '#ffffff';
    });
    
    // Обновляем навигацию
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.style.backgroundColor = '#1a1a1a';
    }
}

function removeDarkMode() {
    document.body.classList.remove('dark-mode');
    
    // Восстанавливаем стандартные цвета
    document.documentElement.style.setProperty('--light', '#f8f9fa');
    document.documentElement.style.setProperty('--light-gray', '#e9ecef');
    document.documentElement.style.setProperty('--gray', '#adb5bd');
    document.documentElement.style.setProperty('--dark-gray', '#495057');
    document.documentElement.style.setProperty('--dark', '#212529');
    
    // Восстанавливаем фон элементов
    document.querySelectorAll('.stat-card, .meal-card, .food-card, .modal-content').forEach(card => {
        card.style.backgroundColor = '';
        card.style.color = '';
    });
    
    // Восстанавливаем навигацию
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.style.backgroundColor = '';
    }
}

// Уведомления
function showNotification(message, type = 'info') {
    const container = document.getElementById('notifications-container');
    if (!container) return;
    
    const notificationId = 'notif-' + Date.now();
    const typeIcons = {
        'success': 'fas fa-check-circle',
        'warning': 'fas fa-exclamation-triangle',
        'danger': 'fas fa-times-circle',
        'info': 'fas fa-info-circle'
    };
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.id = notificationId;
    
    notification.innerHTML = `
        <div class="notification-icon">
            <i class="${typeIcons[type] || 'fas fa-info-circle'}"></i>
        </div>
        <div class="notification-content">
            <div class="notification-title">${getNotificationTitle(type)}</div>
            <div class="notification-message">${message}</div>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    container.appendChild(notification);
    
    // Обработчик закрытия
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        removeNotification(notificationId);
    });
    
    // Автоматическое удаление
    setTimeout(() => {
        removeNotification(notificationId);
    }, 5000);
    
    // Обновляем счетчик уведомлений
    updateNotificationCount();
}

function getNotificationTitle(type) {
    const titles = {
        'success': 'Успешно!',
        'warning': 'Внимание!',
        'danger': 'Ошибка!',
        'info': 'Информация'
    };
    return titles[type] || 'Уведомление';
}

function removeNotification(id) {
    const notification = document.getElementById(id);
    if (notification) {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100px)';
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
                updateNotificationCount();
            }
        }, 300);
    }
}

function updateNotificationCount() {
    const countElement = document.querySelector('.notification-count');
    const notifications = document.querySelectorAll('.notification');
    
    if (countElement) {
        const count = notifications.length;
        countElement.textContent = count;
        countElement.style.display = count > 0 ? 'flex' : 'none';
    }
}

// LocalStorage
function saveToLocalStorage() {
    try {
        // Сохраняем дневник
        localStorage.setItem('caloriemaster-diary', JSON.stringify(APP.diary));
        
        // Сохраняем воду
        localStorage.setItem('caloriemaster-water', APP.waterIntake.toString());
        
        // Сохраняем избранное
        const favorites = FOOD_DATABASE.filter(f => f.favorite).map(f => f.id);
        localStorage.setItem('caloriemaster-favorites', JSON.stringify(favorites));
        
        // Сохраняем тему
        localStorage.setItem('caloriemaster-theme', APP.isDarkMode ? 'dark' : 'light');
        
        console.log('Данные сохранены в localStorage');
    } catch (error) {
        console.error('Ошибка сохранения в localStorage:', error);
    }
}

function loadFromLocalStorage() {
    try {
        // Загружаем дневник
        const savedDiary = localStorage.getItem('caloriemaster-diary');
        if (savedDiary) {
            const parsedDiary = JSON.parse(savedDiary);
            Object.keys(APP.diary).forEach(meal => {
                if (parsedDiary[meal]) {
                    APP.diary[meal] = parsedDiary[meal];
                }
            });
            console.log('Дневник загружен из localStorage');
        }
        
        // Загружаем воду
        const savedWater = localStorage.getItem('caloriemaster-water');
        if (savedWater) {
            APP.waterIntake = parseInt(savedWater) || 1000;
            console.log('Данные о воде загружены:', APP.waterIntake);
        }
        
        // Загружаем избранное
        const savedFavorites = localStorage.getItem('caloriemaster-favorites');
        if (savedFavorites) {
            const favoriteIds = JSON.parse(savedFavorites);
            FOOD_DATABASE.forEach(food => {
                food.favorite = favoriteIds.includes(food.id);
            });
            console.log('Избранное загружено');
        }
        
        // Загружаем тему
        const savedTheme = localStorage.getItem('caloriemaster-theme');
        if (savedTheme === 'dark') {
            APP.isDarkMode = true;
            applyDarkMode();
        }
        
    } catch (error) {
        console.error('Ошибка загрузки из localStorage:', error);
    }
}

// Вспомогательные функции
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Экспортируем основные функции для отладки
window.CalorieMaster = {
    APP,
    FOOD_DATABASE,
    addFoodToDiaryDirect,
    removeFoodFromDiary,
    showNotification,
    toggleDarkMode,
    addWater,
    updateDashboard,
    updateDiaryDisplay,
    filterFoodDatabase
};

console.log('CalorieMaster загружен. Используйте window.CalorieMaster для отладки');