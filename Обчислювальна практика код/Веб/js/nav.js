// Головна функція конфігурації інтерактивної навігаційної панелі сторінки
export function initNav() {
    const menuButton = document.getElementById('mobileMenuBtn');
    const navList = document.getElementById('navList');

    // Перевірка наявності цільових вузлів для запобігання виняткових ситуацій у скрипті
    if (!menuButton || !navList) {
        return;
    }

    // Інкапсульована функція переведення навігаційної панелі у закритий стан
    const closeMenu = () => {
        // Видалення активного класу, що ініціює візуальне приховування панелі через CSS
        navList.classList.remove('is-open');
        // Оновлення стану доступності елемента керування для скрінрідерів
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Відкрити меню');
    };

    // Обробник події кліку на кнопку перемикання стану мобільного меню
    menuButton.addEventListener('click', () => {
        // Тоглінг класу видимості та збереження результуючого логічного стану
        const isOpen = navList.classList.toggle('is-open');
        // Повідомлення допоміжних технологій про зміну стану розгорнутості меню
        menuButton.setAttribute('aria-expanded', String(isOpen));
        // Динамічна зміна мовного супроводу залежно від фази інтерфейсу
        menuButton.setAttribute('aria-label', isOpen ? 'Закрити меню' : 'Відкрити меню');
    });

    // Патерн делегування подій на рівні всього контейнера списку посилань
    navList.addEventListener('click', (event) => {
        // Перевірка, чи є безпосередній елемент ініціації події посиланням типу анкор
        if (event.target.tagName === 'A') {
            // Закриття меню після здійснення кліку для забезпечення плавної якірної прокрутки
            closeMenu();
        }
    });

    // Глобальний слухач клавіатурного введення для обробки сценаріїв доступності
    document.addEventListener('keydown', (event) => {
        // Перехоплення натискання клавіші Escape для швидкого згортання інтерфейсних оверлеїв
        if (event.key === 'Escape') {
            closeMenu();
        }
    });
}

