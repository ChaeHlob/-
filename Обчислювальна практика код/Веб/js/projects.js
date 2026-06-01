// Головний модуль управління станом та подіями інтерактивної модальної системи галереї проєктів
export function initProjectModal() {
    // Ініціалізація посилань на ключові DOM-вузли модального вікна та колекції карток
    const modal = document.getElementById('projectModal');
    const modalTitle = document.getElementById('projectModalTitle');
    const modalIntro = document.getElementById('projectModalIntro');
    const modalDescription = document.getElementById('projectModalDescription');
    const cards = document.querySelectorAll('.project-card');
    const closeButtons = document.querySelectorAll('[data-modal-close]');
    
    // Локальна змінна стану для відстеження картки, над якою наразі знаходиться курсор миші (Hover State)
    let hoveredCard = null;

    // Захисний блок: припинення виконання скрипту в разі відсутності необхідних елементів у DOM-дереві
    if (!modal || !modalTitle || !modalIntro || !modalDescription) {
        return;
    }

    // Внутрішня процедура парсингу даних картки та візуалізації модального вікна
    const openModal = (card) => {
        // Екстракція текстового контенту з використанням опціонального ланцюжка (Optional Chaining)
        const title = card.querySelector('h3')?.textContent || 'Проєкт';
        const intro = card.querySelector('p')?.textContent || '';
        // Очищення службових префіксів в описі за допомогою регулярного виразу
        const details = card.querySelector('.project-details')?.textContent.replace(/^\s*[^:]+:\s*/, '').trim() || '';

        // Асинхронне динамічне оновлення текстових вузлів модального вікна
        modalTitle.textContent = title;
        modalIntro.textContent = intro;
        modalDescription.textContent = details;
        
        // Модифікація класів та ARIA-атрибутів для активації відображення контейнера
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        // Блокування вертикального скролінгу головної сторінки під час активного модального режиму
        document.body.classList.add('modal-open');
    };

    // Процедура деактивації модального вікна та повернення інтерфейсу до вихідного стану
    const closeModal = () => {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        // Відновлення можливості стандартного вільного прокручування документа
        document.body.classList.remove('modal-open');
    };

    // Циклічна прив'язка обробників подій та налаштування доступності для кожної картки проєкту
    cards.forEach((card) => {
        const projectTitle = card.querySelector('h3')?.textContent || '';

        // Явне визначення семантичної ролі інтерактивного елемента для екранних читанок
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Відкрити опис проєкту ${projectTitle}`);

        // Підключення обробника стандартного кліку миші для активації модального вікна
        card.addEventListener('click', () => openModal(card));

        // Реєстрація події наведення курсора: збереження посилання на поточний активний DOM-вузол
        card.addEventListener('mouseenter', () => {
            hoveredCard = card;
        });

        // Обробка відведення курсора: атомарне очищення змінної стану для запобігання хибним спрацюванням
        card.addEventListener('mouseleave', () => {
            if (hoveredCard === card) {
                hoveredCard = null;
            }
        });

        // Локальний обробник клавіатурного введення безпосередньо на самій картці (при активному фокусі)
        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                // Переривання спливання події (Event Bubbling) для уникнення конфліктів із глобальним слухачем
                event.stopPropagation();
                openModal(card);
            }
        });
    });

    // Реєстрація подій закриття на відповідних елементах управління (кнопка-хрестик, фоновий оверлей)
    closeButtons.forEach((button) => {
        button.addEventListener('click', closeModal);
    });

    // Глобальний моніторинг клавіатурних подій на рівні всього документа
    document.addEventListener('keydown', (event) => {
        // Перехоплення клавіші Escape для забезпечення швидкого виходу з відкритого модального вікна
        if (event.key === 'Escape' && modal.classList.contains('is-open')) {
            closeModal();
        }

        // Гібридний патерн взаємодії (Hover + Enter): відкриття вікна картки, на яку наведено курсор, без фокусування
        if (event.key === 'Enter' && hoveredCard && !modal.classList.contains('is-open')) {
            event.preventDefault();
            openModal(hoveredCard);
        }
    });
}