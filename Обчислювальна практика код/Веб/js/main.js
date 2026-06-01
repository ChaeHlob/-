import { initTheme } from './theme.js';
import { initNav } from './nav.js';
import { initScrollAnimations } from './scroll.js';
import { initForm } from './form.js';
import { initProjectModal } from './projects.js';

// Очікування повного завантаження структури документа для безпечного виклику модулів
document.addEventListener('DOMContentLoaded', () => {
    initTheme();          // Ініціалізація підсистеми візуальних тем
    initNav();            // Конфігурація навігаційного інтерфейсу
    initScrollAnimations(); // Запуск асинхронних анімацій скролінгу
    initForm();           // Підключення логіки валідації та збереження форми
    initProjectModal();   // Активація модальних вікон галереї проєктів
});




