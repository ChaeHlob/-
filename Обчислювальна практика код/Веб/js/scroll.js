// Функція ініціалізації асинхронного спостереження за координатами елементів інтерфейсу
export function initScrollAnimations() {
    // Селекція всіх елементів, що підлягають динамічній анімації появи
    const fadeElements = document.querySelectorAll('.fade-element');

    // Перевірка підтримки асинхронного інтерфейсу поточним клієнтським браузером
    if (!('IntersectionObserver' in window)) {
        // Фолбек-сценарій: негайна активація видимості елементів для збереження доступності інформації
        fadeElements.forEach((element) => element.classList.add('visible'));
        return;
    }

    // Створення екземпляра спостерігача з визначенням функції зворотного виклику (callback)
    const observer = new IntersectionObserver((entries, currentObserver) => {
        // Ітерація по масиву об'єктів перетину, які змінили свій стан
        entries.forEach((entry) => {
            // Перевірка логічного прапорця входження елемента у межі видимості екрана
            if (entry.isIntersecting) {
                // Додавання класу, що запускає анімаційний перехід, описаний у файлі стилів
                entry.target.classList.add('visible');
                // Припинення подальшого моніторингу об'єкта задля вивільнення системних ресурсів
                currentObserver.unobserve(entry.target);
            }
        });
    }, {
        // Критерій спрацювання тригера: 18% площі об'єкта повинно з'явитися у полі зору
        threshold: 0.18,
        // Корекція нижньої межі спостереження для попередження передчасної появи елементів
        rootMargin: '0px 0px -40px 0px'
    });

    // Реєстрація кожного знайденого DOM-компонента у черзі спостереження створеного об'єкта
    fadeElements.forEach((element) => observer.observe(element));
}


