// Константний ідентифікатор ключа для збереження стану колірної схеми в localStorage
const THEME_KEY = 'portfolioTheme';

// Функція синхронізації семантичних атрибутів доступності керівної кнопки зі станом теми
function updateThemeButton(button, theme) {
    const isDark = theme === 'dark';
    // Встановлення логічного стану натискання для екранних читанок
    button.setAttribute('aria-pressed', String(isDark));
    // Динамічне оновлення текстового опису дії залежно від поточної теми
    button.setAttribute('aria-label', isDark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему');
    // Оновлення стандартної спливаючої підказки браузера
    button.title = isDark ? 'Світла тема' : 'Темна тема';
}

// Головна функція ініціалізації підсистеми колірних режимів
export function initTheme() {
    const themeButton = document.getElementById('themeToggle');
    const body = document.body;

    // Запобігання виникненню помилок у разі відсутності елемента в DOM-дереві
    if (!themeButton) {
        return;
    }

    // Зчитування попереднього вибору користувача або призначення базового значення
    const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
    
    // Атомарне налаштування відповідних класів на кореневому елементі body
    body.classList.toggle('dark-theme', savedTheme === 'dark');
    body.classList.toggle('light-theme', savedTheme !== 'dark');
    
    // Приведення інтерфейсу кнопки у відповідність до завантаженої теми
    updateThemeButton(themeButton, savedTheme);

    // Реєстрація обробника події кліку для інверсії поточного стану
    themeButton.addEventListener('click', () => {
        // Визначення наступного стану колірної схеми на основі наявності класу темної теми
        const nextTheme = body.classList.contains('dark-theme') ? 'light' : 'dark';

        // Перемикання класів відображення
        body.classList.toggle('dark-theme', nextTheme === 'dark');
        body.classList.toggle('light-theme', nextTheme === 'light');
        
        // Фіксація нового стану у довготривалому сховищі браузера
        localStorage.setItem(THEME_KEY, nextTheme);
        
        // Актуалізація семантичних атрибутів кнопки
        updateThemeButton(themeButton, nextTheme);
    });
}